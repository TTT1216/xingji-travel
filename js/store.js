// 本地存储：旅行档案、记忆照片、衣橱单品、自定义目的地
//
// 为什么要有三层：
//   1. IndexedDB —— 首选，容量大，能存照片。
//   2. localStorage —— 某些环境（直接双击 index.html 打开file://、预览内嵌窗口）
//      会以 "access to the Indexed Database API is denied in this context" 直接拒绝
//      IndexedDB。这时自动降级到 localStorage，功能不变，数据照样留在本机。
//   3. 内存 —— 连 localStorage 都被禁（无痕模式 / 严格沙箱）时，至少让"保存"能成功，
//      只在本次会话有效，页面上会提示用户换一个正常窗口打开。
//
// 对外仍然只暴露 trips / memories / wardrobe / customCities 四组方法，调用方无需改动。

const DB_NAME = 'xingji-travel-db';
const DB_VERSION = 2;
const LS_PREFIX = 'xingji-store:';

const STORES = ['trips', 'memories', 'wardrobe', 'cities'];
const KEY_FIELD = { trips: 'id', memories: 'id', wardrobe: 'id', cities: 'key' };

let idbPromise = null;
let mode = null;                  // 'indexeddb' | 'local' | 'memory'
const memory = {};
STORES.forEach(name => { memory[name] = new Map(); });

// ---------- 一、IndexedDB ----------
function openDB() {
  if (idbPromise) return idbPromise;
  idbPromise = new Promise((resolve, reject) => {
    let request;
    try {
      if (typeof indexedDB === 'undefined' || !indexedDB) {
        throw new Error('这个环境没有 IndexedDB');
      }
      // 被沙箱/文件协议禁用的场景，open() 是"同步"抛错的，必须 try 住
      request = indexedDB.open(DB_NAME, DB_VERSION);
    } catch (err) {
      reject(err);
      return;
    }
    request.onupgradeneeded = event => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('trips')) {
        db.createObjectStore('trips', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('memories')) {
        const store = db.createObjectStore('memories', { keyPath: 'id' });
        store.createIndex('tripId', 'tripId', { unique: false });
        store.createIndex('date', 'date', { unique: false });
      }
      if (!db.objectStoreNames.contains('wardrobe')) {
        db.createObjectStore('wardrobe', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('cities')) {
        db.createObjectStore('cities', { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB 打开失败'));
    request.onblocked = () => reject(new Error('IndexedDB 被其他标签页占用'));
  });
  // 失败不要缓存，下次调用还能重试
  idbPromise.catch(() => { idbPromise = null; });
  return idbPromise;
}

function withTimeout(promise, ms, label) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(label || '操作超时')), ms);
    promise.then(
      value => { clearTimeout(timer); resolve(value); },
      err => { clearTimeout(timer); reject(err); }
    );
  });
}

function idbTx(storeName, txMode, handler) {
  return openDB().then(db => new Promise((resolve, reject) => {
    let transaction;
    try {
      transaction = db.transaction(storeName, txMode);
    } catch (err) {
      reject(err);
      return;
    }
    const store = transaction.objectStore(storeName);
    let request;
    try {
      request = handler(store);
    } catch (err) {
      reject(err);
      return;
    }
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('读写失败'));
  }));
}

// ---------- 二、localStorage ----------
function probeLocalStorage() {
  try {
    const key = `${LS_PREFIX}__probe__`;
    localStorage.setItem(key, '1');
    localStorage.removeItem(key);
    return true;
  } catch (err) {
    return false;
  }
}

function localKey(storeName, id) {
  return `${LS_PREFIX}${storeName}:${id}`;
}

function localAll(storeName) {
  const out = [];
  const prefix = `${LS_PREFIX}${storeName}:`;
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || key.indexOf(prefix) !== 0) continue;
      try {
        const value = JSON.parse(localStorage.getItem(key));
        if (value && typeof value === 'object') out.push(value);
      } catch (err) {
        console.warn('[存储] 跳过一条读不懂的本地记录', key);
      }
    }
  } catch (err) {
    console.warn('[存储] 读取 localStorage 失败', err);
  }
  return out;
}

// ---------- 三、选一层可用的后端 ----------
function resolveMode() {
  if (mode) return Promise.resolve(mode);
  return withTimeout(openDB(), 2000, 'IndexedDB 打开超时')
    .then(() => { mode = 'indexeddb'; })
    .catch(err => {
      console.warn('[存储] IndexedDB 不可用，改用 localStorage：', (err && err.message) || err);
      mode = probeLocalStorage() ? 'local' : 'memory';
      if (mode === 'memory') {
        console.warn('[存储] localStorage 也被禁用，本次数据只存在内存里');
      }
    })
    .then(() => mode);
}

// 之前用 localStorage 存过、后来换回正常环境时，把数据补进 IndexedDB（只在 IDB 该表为空时做，避免"删了又复活"）
async function migrateLocalToIdb() {
  if (!probeLocalStorage()) return;
  for (const name of STORES) {
    const items = localAll(name);
    if (!items.length) continue;
    let existing = [];
    try {
      existing = await idbTx(name, 'readonly', s => s.getAll());
    } catch (err) {
      continue;
    }
    if (existing && existing.length) continue;
    for (const item of items) {
      const key = item[KEY_FIELD[name]];
      if (!key) continue;
      try {
        await idbTx(name, 'readwrite', s => s.put(item));
      } catch (err) {
        console.warn('[存储] 迁移到 IndexedDB 失败', name, err);
      }
    }
  }
}

// ---------- 四、统一的读写门面 ----------
async function getAll(storeName) {
  const m = await resolveMode();
  if (m === 'indexeddb') return idbTx(storeName, 'readonly', s => s.getAll());
  if (m === 'local') return localAll(storeName);
  return Array.from(memory[storeName].values());
}

async function getOne(storeName, id) {
  const m = await resolveMode();
  if (m === 'indexeddb') return idbTx(storeName, 'readonly', s => s.get(id));
  if (m === 'local') {
    const raw = localStorage.getItem(localKey(storeName, id));
    return raw ? JSON.parse(raw) : undefined;
  }
  return memory[storeName].get(id);
}

async function putOne(storeName, value) {
  const m = await resolveMode();
  const key = value && value[KEY_FIELD[storeName]];
  if (!key) throw new Error(`保存失败：缺少 ${KEY_FIELD[storeName]} 字段`);
  if (m === 'indexeddb') return idbTx(storeName, 'readwrite', s => s.put(value));
  if (m === 'local') {
    try {
      localStorage.setItem(localKey(storeName, key), JSON.stringify(value));
      return key;
    } catch (err) {
      // 常见于照片太大撑爆 5MB 配额：这一条先放内存，保证当前页面能继续用
      memory[storeName].set(key, value);
      console.warn('[存储] localStorage 写入失败，本条改存内存', err);
      throw new Error('本地存储空间不足（照片可能太大），这条记录只在本次会话里有效');
    }
  }
  memory[storeName].set(key, value);
  return key;
}

async function removeOne(storeName, id) {
  const m = await resolveMode();
  if (m === 'indexeddb') return idbTx(storeName, 'readwrite', s => s.delete(id));
  if (m === 'local') {
    try { localStorage.removeItem(localKey(storeName, id)); } catch (err) { /* 忽略 */ }
    return undefined;
  }
  memory[storeName].delete(id);
  return undefined;
}

// ---------- 五、对外 API ----------
export const trips = {
  all: () => getAll('trips'),
  get: id => getOne('trips', id),
  save: trip => putOne('trips', trip),
  remove: id => removeOne('trips', id)
};

export const memories = {
  all: () => getAll('memories'),
  byTrip: async tripId => (await getAll('memories')).filter(m => m && m.tripId === tripId),
  save: memoryItem => putOne('memories', memoryItem),
  remove: id => removeOne('memories', id)
};

export const wardrobe = {
  all: () => getAll('wardrobe'),
  save: item => putOne('wardrobe', item),
  remove: id => removeOne('wardrobe', id)
};

// 用户自定义目的地（与内置城市一起出现在下拉菜单）
export const customCities = {
  all: () => getAll('cities'),
  get: key => getOne('cities', key),
  save: city => putOne('cities', city),
  remove: key => removeOne('cities', key)
};

// 存储状态，供页面提示用：indexeddb / local / memory
export async function storageMode() {
  const m = await resolveMode();
  if (m === 'indexeddb') await migrateLocalToIdb();
  return m;
}

export function uid(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
