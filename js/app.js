// 主应用：串联四个阶段、状态管理、渲染与交互

import { CITIES, CITY_REGIONS, CITY_PINYIN, REGION_CLIMATE, CATEGORY_LABEL, CATEGORY_COLOR, INTERESTS, STYLE_TAGS, STYLE_GROUPS, SCENE_LABEL, SEASONS, registerCity, unregisterCity, blankCity, blankSpot, blankFood } from './data.js';
import { solveMultiCityPlan, solveMultiCityMajority, splitDays, normalizeStops, orderSpotsByCity, totalTransferHours, MAX_STOPS } from './planner.js';
import { recommendOutfit, recommendFood, explainSpotForPeople, TASTE_GROUPS, DIET_AVOID } from './recommend.js';
import { extractFromText, guessClimate, guessCategory, guessPosition, CAT_HOURS } from './extract.js';
import { buildTimeline, calcStats, replanRemaining, normalizeRecords, MOODS, toClock } from './ontrip.js';
import { trips, memories, wardrobe, customCities, storageMode, uid } from './store.js';

const $ = id => document.getElementById(id);

// 打卡花费/备注采用防抖保存，避免每敲一个字就写一次库
let ontripSaveTimer = null;

const state = {
  trips: [],
  currentTrip: null,
  // 行程链：一趟旅程可以连走多座城 [{ cityKey, days }]
  stops: [],
  people: [],
  plan: null,
  majority: null,
  // 打卡记录：{ [spotId]: { done, cost, mood, note, at } }
  checkinRecords: {},
  notes: [],
  ontripDay: 0,
  styles: ['文艺'],
  tastes: ['咸鲜家常', '小吃'],
  avoidTags: [],
  memories: [],
  wardrobe: [],
  editingCity: null,
  // 从下拉里点「新建目的地」时置为 true：保存后直接把新城加进行程，不用再找按钮
  pendingAddCity: false,
  // 用户手动改过区域之后，就别再按城市名自动覆盖了
  regionTouched: false,
  extracted: { spots: [], foods: [] }
};

// ---------- 工具 ----------
function readFileAsDataURL(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

// ---------- 旅行档案 ----------
// 目的地选择器：一个可搜索的下拉。
// 原来是一个原生 <select> + 一个「加入行程」按钮，自建城市还得滚到面板底部去找另一个按钮，
// 用户会直接认为"自定义没用"。现在搜索、点一下加入、现场新建都在同一个下拉里。
function citySearchText(key, city) {
  return [
    CITY_PINYIN[key] || '',
    city.name,
    city.region || '',
    city.slogan || '',
    (city.scenes || []).join(' ')
  ].join(' ').toLowerCase();
}

// 名称/拼音/区域算"准命中"，口号和行程场景算"沾边"，后者排后面
function matchCityKeys(query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return Object.keys(CITIES);
  const strict = [], loose = [];
  Object.keys(CITIES).forEach(key => {
    const city = CITIES[key];
    const head = [CITY_PINYIN[key] || '', city.name, city.region || ''].join(' ').toLowerCase();
    if (head.includes(q)) strict.push(key);
    else if (citySearchText(key, city).includes(q)) loose.push(key);
  });
  return [...strict, ...loose];
}

function cityOptionHTML(key, inChain) {
  const city = CITIES[key];
  return `<button type="button" class="combo-item${inChain ? ' is-in' : ''}" role="option" data-key="${escHtml(key)}">
    <span class="ci-name">${escHtml(city.name)}${city.custom ? '<em>自建</em>' : ''}</span>
    <span class="ci-meta">${escHtml(city.slogan || city.region || '')} · ${city.spots.length} 个景点${inChain ? ' · 已在行程里' : ''}</span>
  </button>`;
}

function renderCityOptions(query = '') {
  const box = $('cityOptions');
  if (!box) return;
  const typed = String(query || '').trim();
  const keys = matchCityKeys(typed);
  const inChain = key => state.stops.some(s => s.cityKey === key);
  let html = '';
  // 空结果时，把"新建"直接摆在结果区里 —— 别再让用户去底部找那个小入口
  let inlineCreate = false;

  if (!keys.length) {
    inlineCreate = !!typed;
    html += `<div class="combo-empty">
      <div class="ce-title">内置目的地里没有「${escHtml(typed)}」</div>
      ${inlineCreate ? `<button type="button" class="combo-item combo-create is-lg" data-create="1">＋ 现在就新建「${escHtml(typed)}」</button>
      <div class="ce-sub">只写一个城市名就能加进行程，景点可以之后再补</div>` : ''}
    </div>`;
  } else if (typed) {
    // 搜索时平铺，命中顺序就是相关度；不搜索时按区域分组，方便逛
    html += keys.map(key => cityOptionHTML(key, inChain(key))).join('');
  } else {
    [...new Set([...CITY_REGIONS, '海外', '其他'])].forEach(region => {
      const items = keys.filter(key => (CITIES[key].region || '其他') === region);
      if (!items.length) return;
      html += `<div class="combo-group">${escHtml(region)}${region === '其他' ? ' · 自己建的' : ''}</div>`;
      html += items.map(key => cityOptionHTML(key, inChain(key))).join('');
    });
  }

  const customCount = Object.keys(CITIES).filter(key => CITIES[key].custom).length;
  const exact = Object.values(CITIES).some(city => city.name === typed);
  const createLabel = typed && !exact ? `＋ 新建目的地「${typed}」` : '＋ 新建自定义目的地';
  // 输入的名字正好是已有城市：不给"新建"（会造出重复条目），改说清楚怎么加入
  const createSlot = inlineCreate
    ? ''
    : (exact && typed
      ? `<div class="combo-note">「${escHtml(typed)}」已经在上面了，点它就能加入行程</div>`
      : `<button type="button" class="combo-item combo-create" data-create="1">${escHtml(createLabel)}</button>`);
  html += `<div class="combo-foot">
      ${createSlot}
      <button type="button" class="combo-item combo-manage" data-manage="1">管理已建的目的地${customCount ? `（${customCount}）` : ''}</button>
    </div>`;

  box.innerHTML = html;
}

function openCityCombo(keepQuery) {
  renderCityOptions(keepQuery ? $('citySearch').value : '');
  const box = $('cityOptions');
  box.hidden = false;
  $('cityCombo').classList.add('is-open');
  $('citySearch').setAttribute('aria-expanded', 'true');
  // 下方空间不够就往上展开（手机上尤其明显，否则列表直接被视口切掉）
  const rect = $('citySearch').getBoundingClientRect();
  const below = window.innerHeight - rect.bottom;
  box.classList.toggle('is-up', below < 300 && rect.top > below);
}

function closeCityCombo() {
  const box = $('cityOptions');
  if (!box || box.hidden) return;
  box.hidden = true;
  $('cityCombo').classList.remove('is-open');
  $('citySearch').setAttribute('aria-expanded', 'false');
  box.querySelectorAll('.is-cursor').forEach(el => el.classList.remove('is-cursor'));
}

// 输入框里显示当前看中的城市，同时更新下方那行说明
function setCityPick(key) {
  const city = CITIES[key];
  if (!city) return;
  $('citySearch').value = city.name;
  if ($('cityHint')) {
    $('cityHint').textContent = `${city.name} · ${city.spots.length} 个景点 · ${city.slogan || ''}`;
  }
}

async function pickCityFromCombo(key) {
  if (!CITIES[key]) return;
  closeCityCombo();
  setCityPick(key);
  await addCityToChain(key);
}

function renderCitySelect() {
  if ($('cityHint')) {
    $('cityHint').textContent = `${Object.keys(CITIES).length} 个目的地 · 覆盖 ${CITY_REGIONS.length} 个区域 · 最多连走 ${MAX_STOPS} 城`;
  }
  if ($('cityOptions') && !$('cityOptions').hidden) renderCityOptions($('citySearch').value);
}

// ---------- 行程链：一趟旅程串起多座城市 ----------

function stopDays() {
  return state.stops.reduce((s, x) => s + x.days, 0);
}

function primaryCityKey() {
  return (state.stops[0] && state.stops[0].cityKey) || 'hangzhou';
}

function ensureStops() {
  const list = normalizeStops(Array.isArray(state.stops) ? state.stops : []);
  state.stops = list.length ? list : [{ cityKey: 'hangzhou', days: 2 }];
  return state.stops;
}

function renderCityChain() {
  ensureStops();
  const total = stopDays();
  $('daysInput').value = total;

  $('cityChain').innerHTML = state.stops.map((stop, i) => {
    const city = CITIES[stop.cityKey];
    if (!city) return '';
    return `<div class="city-stop" data-idx="${i}" data-key="${escHtml(stop.cityKey)}">
      ${i > 0
        ? `<button class="cs-index" type="button" data-up="${i}" title="点一下，把这座城市往前挪一位">${i + 1}</button>`
        : `<span class="cs-index">1</span>`}
      <div class="cs-main">
        <div class="cs-name">${escHtml(city.name)}<em>${escHtml(city.region || '')}</em></div>
        <div class="cs-meta">${city.spots.length} 个景点 · 分配 ${stop.days} 天</div>
      </div>
      <div class="cs-days">
        <button type="button" data-days="-1" title="减少一天">−</button>
        <b>${stop.days}</b>
        <button type="button" data-days="1" title="增加一天">+</button>
      </div>
      ${state.stops.length > 1 ? `<button class="cs-del" type="button" data-del="${i}" title="移出行程">×</button>` : ''}
    </div>`;
  }).join('') || '<div class="chain-empty">还没有目的地，从上面的下拉里选一座加入。</div>';

  const legs = Math.max(0, state.stops.length - 1);
  const transfer = totalTransferHours(state.stops);
  const playable = Math.max(0, total * (Number($('hoursInput').value) || 8) - transfer);
  // 相邻城市群（广州↔顺德）只算 1 小时，否则"约 3 小时"会显得很离谱
  const legText = state.stops.length === 2
    ? `${CITIES[state.stops[0].cityKey].name} → ${CITIES[state.stops[1].cityKey].name} 约 ${transfer} 小时`
    : `${legs} 段跨城交通约 ${transfer} 小时`;
  $('chainSummary').className = 'chain-summary';
  $('chainSummary').innerHTML = state.stops.length > 1
    ? `全程 <b>${total} 天</b> · ${legText} · 可游玩约 <b>${Math.round(playable)} 小时</b><br>
       点城市序号可把它往前挪，顺序就是路线顺序；规划时会先给每座城留足景点，再在剩余时间里按公平度取舍。`
    : `单城行程 <b>${total} 天</b>。点下面的 <b>＋ 添加城市</b>，可以像"广州 + 顺德"这样连着走。`;
}

// 把总天数均分给各城（余数补给靠前的城市）
function redistributeDays(total) {
  const days = splitDays(total, state.stops.length);
  state.stops.forEach((stop, i) => { stop.days = days[i]; });
}

// 行程链上的关键反馈（已加过 / 满了 / 加成功）：必须看得见，不能只是 10px 灰字
function setChainHint(msg, tone) {
  const el = $('cityHint');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('is-warn', 'is-ok');
  if (tone === 'warn' || tone === 'ok') el.classList.add(tone === 'warn' ? 'is-warn' : 'is-ok');
  clearTimeout(setChainHint._t);
  if (tone) setChainHint._t = setTimeout(() => {
    el.classList.remove('is-warn', 'is-ok');
    renderCitySelect();
  }, 4200);
}

async function addCityToChain(cityKey) {
  if (!CITIES[cityKey]) return false;
  if (state.stops.some(s => s.cityKey === cityKey)) {
    setChainHint(`「${CITIES[cityKey].name}」已经在行程里了，不用重复添加`, 'warn');
    return false;
  }
  if (state.stops.length >= MAX_STOPS) {
    setChainHint(`已经连了 ${MAX_STOPS} 座城（上限）：先点某座城的 × 移出一座，再加新的`, 'warn');
    return false;
  }
  state.stops.push({ cityKey, days: 2 });
  resetPlanForStops();
  renderCityChain();
  renderClimate();
  renderPeople();
  renderPrepCities();
  await saveTrip();
  return true;
}

// 调整顺序：点序号往前挪一位，路线顺序也跟着变
function moveStopUp(idx) {
  if (idx <= 0 || idx >= state.stops.length) return;
  const list = state.stops;
  [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
  resetPlanForStops();
  renderCityChain();
  renderClimate();
  renderPeople();
  renderPrepCities();
  saveTrip();
}

function removeStopAt(idx) {
  if (state.stops.length <= 1) return;
  state.stops.splice(idx, 1);
  resetPlanForStops();
  renderCityChain();
  renderClimate();
  renderPeople();
  renderPrepCities();
  saveTrip();
}

function stepStopDays(idx, delta) {
  const stop = state.stops[idx];
  if (!stop) return;
  const next = Math.max(1, Math.min(7, stop.days + delta));
  if (next === stop.days) return;
  stop.days = next;
  resetPlanForStops();
  renderCityChain();
  saveTrip();
}

// 目的地变了，旧行程里的景点 ID 可能已经不属于这趟旅程
function resetPlanForStops() {
  state.plan = null;
  state.majority = null;
  state.checkinRecords = {};
  state.ontripDay = 0;
  renderCurrentPlan();
  renderOntrip();
  updateMemorySpotOptions();
}


// ---------- 自定义目的地编辑器 ----------
function escHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}

async function loadCustomCities() {
  const list = await customCities.all();
  list.forEach(city => registerCity(city.key, city));
  return list;
}

function setEditorStatus(text, isError) {
  $('cityEditorStatus').textContent = text;
  $('cityEditorStatus').style.color = isError ? '#b4534a' : '';
}

function renderCustomCityList() {
  const list = $('customCityList');
  const keys = Object.keys(CITIES).filter(k => CITIES[k].custom);
  list.innerHTML = keys.length
    ? keys.map(key => `
        <div class="city-item ${key === state.editingCity ? 'is-active' : ''}" data-key="${escHtml(key)}">
          <span>${escHtml(CITIES[key].name)} <span class="count-badge">${CITIES[key].spots.length}</span></span>
          <span class="city-del" data-del="${escHtml(key)}" title="删除">×</span>
        </div>`).join('')
    : '<div class="empty-side">还没有自定义目的地。点「新建目的地」开始，或从内置城市复制一份模板。</div>';
  $('templateCitySelect').innerHTML = Object.entries(CITIES)
    .filter(([, c]) => !c.custom)
    .map(([key, c]) => `<option value="${key}">${escHtml(c.name)}</option>`)
    .join('');
}

function spotRowHTML(spot) {
  const cats = Object.entries(CATEGORY_LABEL)
    .map(([key, label]) => `<option value="${key}" ${key === spot.cat ? 'selected' : ''}>${label}</option>`).join('');
  // 坐标不再让人手填：普通用户根本不知道"路线图 X/Y"该写什么。
  // 存进 dataset，保存时按景点数量自动铺开，路线图照样不重叠。
  const hasXY = spot.x !== undefined && spot.y !== undefined;
  return `<div class="editor-row spot-row" data-id="${escHtml(spot.id || '')}"
      data-x="${hasXY ? Number(spot.x) : ''}" data-y="${hasXY ? Number(spot.y) : ''}">
    <div class="row-top">
      <input class="s-name" type="text" value="${escHtml(spot.name)}" placeholder="景点名称">
      <select class="s-cat"${spot.autoCat ? ' data-auto="1"' : ' data-manual="1"'}>${cats}</select>
      <input class="s-hours" type="number" min="0.5" max="8" step="0.5" value="${Number(spot.hours) || 2}" title="建议游玩小时">
      <button class="row-del" type="button" title="移除">×</button>
    </div>
    <div class="row-bottom"><input class="s-desc" type="text" value="${escHtml(spot.desc)}" placeholder="一句话描述（可不填）"></div>
  </div>`;
}

function foodRowHTML(food) {
  return `<div class="editor-row food-row">
    <div class="row-top">
      <input class="f-name" type="text" value="${escHtml(food.name)}" placeholder="美食名称">
      <input class="f-tags" type="text" value="${escHtml((food.tags || []).join(','))}" placeholder="标签，逗号分隔">
      <input class="f-price" type="text" value="${escHtml(food.price)}" placeholder="价格">
      <button class="row-del" type="button" title="移除">×</button>
    </div>
    <div class="row-bottom"><input class="f-desc" type="text" value="${escHtml(food.desc)}" placeholder="一句话描述"></div>
  </div>`;
}

function updateEditorCounts() {
  $('spotCount').textContent = $('spotEditorList').querySelectorAll('.editor-row').length;
  $('foodCount').textContent = $('foodEditorList').querySelectorAll('.editor-row').length;
}

// 空列表时给一句"下一步该做什么"，而不是留一片空白让用户以为坏了
function renderEditorEmptyStates() {
  const spotBox = $('spotEditorList'), foodBox = $('foodEditorList');
  if (!spotBox.querySelector('.editor-row')) {
    spotBox.innerHTML = `<div class="editor-empty">
      <b>景点可以先空着</b>
      <span>知道景点名就一行一个（或逗号隔开）粘到上面那个框里，直接点保存会自动认出来。</span>
      <span class="editor-empty-tip">不知道也没关系——<b>空着保存照样能把城市加进行程</b>，行程按"自由活动"排，之后随时回来补。</span>
    </div>`;
  }
  if (!foodBox.querySelector('.editor-row')) {
    foodBox.innerHTML = `<div class="editor-empty">
      <b>还没有美食</b>
      <span>美食只影响第二阶段的美食推荐，可以留空；想填就加一条，或从攻略里提取。</span>
    </div>`;
  }
}

function clearEditorEmpty(kind) {
  const box = kind === 'food' ? $('foodEditorList') : $('spotEditorList');
  const placeholder = box.querySelector('.editor-empty');
  if (placeholder) placeholder.remove();
}

function loadCityDataIntoEditor(city, key) {
  state.editingCity = key || null;
  $('ceName').value = city.name || '';
  $('ceRegion').value = city.region || '华东';
  $('ceSlogan').value = city.slogan || '';
  $('ceScenes').value = (city.scenes || []).join(',');
  const climate = city.climate || {};
  $('ceSpring').value = climate.spring || '';
  $('ceSummer').value = climate.summer || '';
  $('ceAutumn').value = climate.autumn || '';
  $('ceWinter').value = climate.winter || '';
  $('spotEditorList').innerHTML = (city.spots || []).map(spotRowHTML).join('');
  $('foodEditorList').innerHTML = (city.foods || []).map(foodRowHTML).join('');
  $('deleteCityBtn').hidden = !(key && city.custom);
  $('extractResult').innerHTML = '';
  $('extractInfo').textContent = '';
  $('addExtractedBtn').hidden = true;
  renderEditorEmptyStates();
  updateEditorCounts();
  renderCustomCityList();
}

function openCityEditor(key, presetName, opts = {}) {
  // 弹窗一开就把下拉收起来：否则列表还留在 DOM 里，遮罩和它的层级一交错，
  // 点击就可能落到列表上而不是弹窗按钮上——"点了没反应"的一个真实来源。
  closeCityCombo();
  hideEditorAlert();
  $('cityEditor').hidden = false;
  $('ceRegion').innerHTML = [...new Set([...CITY_REGIONS, '海外', '其他'])].map(r => `<option value="${escHtml(r)}">${escHtml(r)}</option>`).join('');
  state.pendingAddCity = !!opts.addToChain;
  state.regionTouched = false;
  // 短屏幕上弹窗内部会滚动，上次滚到哪儿就停在哪儿，城市名那一栏会跑到视口外
  const body = $('cityEditor').querySelector('.editor-body');
  if (body) body.scrollTop = 0;
  if (key && CITIES[key] && CITIES[key].custom) {
    loadCityDataIntoEditor(CITIES[key], key);
    setEditorStatus(`正在编辑「${CITIES[key].name}」`);
  } else {
    loadCityDataIntoEditor(blankCity('', ''), null);
    // 下拉里已经打过城市名了，就别让人再输一遍
    if (presetName) {
      $('ceName').value = presetName;
      const region = guessRegion(presetName);
      if (region) $('ceRegion').value = region;
      setEditorStatus(`新建「${presetName}」：写个城市名就能保存；景点有就粘进来，没有也能加`);
    } else {
      setEditorStatus('新建目的地：只有城市名是必填的，景点可以先空着');
    }
  }
  if ($('ceName').focus) $('ceName').focus();
  if ($('saveCityBtn')) {
    $('saveCityBtn').textContent = state.pendingAddCity ? '保存并加入行程' : '保存目的地';
  }
}

// 城市名 → 区域 的粗猜，只为把气候默认值落在合理区间；猜不到就用华东
// 国外城市单独归到「海外」：不然"巴黎"会被塞进华东，气候和穿搭都说不通
const OVERSEAS_HINTS = ['巴黎', '伦敦', '纽约', '东京', '京都', '大阪', '北海道', '冲绳', '首尔', '釜山', '济州', '曼谷', '清迈', '普吉', '芭提雅', '新加坡', '吉隆坡', '巴厘岛', '雅加达', '悉尼', '墨尔本', '奥克兰', '温哥华', '多伦多', '洛杉矶', '旧金山', '西雅图', '芝加哥', '波士顿', '拉斯维加斯', '夏威夷', '迪拜', '伊斯坦布尔', '罗马', '米兰', '威尼斯', '佛罗伦萨', '巴塞罗那', '马德里', '里斯本', '阿姆斯特丹', '柏林', '慕尼黑', '维也纳', '布拉格', '苏黎世', '日内瓦', '斯德哥尔摩', '哥本哈根', '赫尔辛基', '莫斯科', '圣彼得堡', '开罗', '开普敦', '里约', '圣保罗', '布宜诺斯艾利斯', '墨西哥城', '河内', '胡志明', '金边', '仰光', '加德满都', '马尔代夫', '关岛', '塞班'];

const REGION_CITY_HINTS = [
  ['华南', ['广东', '广州', '深圳', '珠海', '佛山', '东莞', '中山', '惠州', '汕头', '潮州', '揭阳', '江门', '湛江', '肇庆', '顺德', '清远', '韶关', '广西', '南宁', '桂林', '柳州', '北海', '海南', '海口', '三亚', '琼海', '万宁']],
  ['西南', ['四川', '成都', '绵阳', '乐山', '宜宾', '重庆', '云南', '昆明', '大理', '丽江', '西双版纳', '香格里拉', '腾冲', '贵州', '贵阳', '遵义', '西藏', '拉萨', '林芝', '日喀则']],
  ['西北', ['陕西', '西安', '咸阳', '宝鸡', '延安', '甘肃', '兰州', '敦煌', '张掖', '嘉峪关', '宁夏', '银川', '青海', '西宁', '新疆', '乌鲁木齐', '喀什', '吐鲁番', '伊犁']],
  ['华北', ['北京', '天津', '河北', '石家庄', '承德', '秦皇岛', '山西', '太原', '大同', '平遥', '内蒙古', '呼和浩特', '鄂尔多斯', '包头']],
  ['华中', ['河南', '郑州', '洛阳', '开封', '湖北', '武汉', '宜昌', '恩施', '湖南', '长沙', '张家界', '凤凰', '岳阳']],
  ['华东', ['上海', '江苏', '南京', '苏州', '无锡', '常州', '扬州', '镇江', '南通', '徐州', '浙江', '杭州', '宁波', '温州', '绍兴', '嘉兴', '湖州', '金华', '台州', '丽水', '舟山', '安徽', '合肥', '黄山', '芜湖', '福建', '福州', '厦门', '泉州', '漳州', '莆田', '宁德', '龙岩', '三明', '南平', '江西', '南昌', '九江', '景德镇', '上饶', '赣州', '山东', '济南', '青岛', '烟台', '威海', '潍坊', '淄博', '临沂', '济宁', '泰安', '日照']]
];

function guessRegion(name) {
  const n = String(name || '').trim();
  if (n.length < 2) return '';
  if (OVERSEAS_HINTS.some(w => n.includes(w) || w.includes(n))) return '海外';
  for (const [region, words] of REGION_CITY_HINTS) {
    if (words.some(w => n.includes(w) || w.includes(n))) return region;
  }
  // 纯外文名（Paris / Tokyo / New York）也归到海外
  if (/^[A-Za-z][A-Za-z\s.'’-]*$/.test(n)) return '海外';
  return '';
}

function closeCityEditor() {
  $('cityEditor').hidden = true;
}

// 保存结果必须"贴脸"：之前只写在页脚的一行小字上，
// 用户点了保存、页面没动、提示在视线外，感受就是"点了没反应"。
function showEditorAlert(msg, tone = 'error') {
  const el = $('editorAlert');
  if (!el) return;
  el.textContent = msg;
  el.className = 'editor-alert' + (tone === 'ok' ? ' is-ok' : tone === 'warn' ? ' is-warn' : ' is-error');
  el.hidden = false;
}

function hideEditorAlert() {
  const el = $('editorAlert');
  if (!el) return;
  el.hidden = true;
  el.textContent = '';
}

// 城市名为空（或输入法还没上屏）时，把人的视线拉回第一个输入框
function flagMissingName(msg) {
  const body = $('cityEditor').querySelector('.editor-body');
  if (body) body.scrollTop = 0;
  const input = $('ceName');
  input.classList.add('is-invalid');
  setTimeout(() => input.classList.remove('is-invalid'), 2400);
  if (input.focus) input.focus();
  showEditorAlert(msg || '还没有城市名：在第一栏写一个名字，比如「泉州」，就能保存', 'error');
  setEditorStatus('请填写城市名称', true);
}

// 新加入的城市在行程链上闪一下，用户能确认"真的加上了"
function flashStop(cityKey) {
  const list = $('cityChain');
  if (!list) return;
  const el = list.querySelector(`.city-stop[data-key="${cityKey}"]`);
  if (!el) return;
  el.classList.add('is-new');
  if (el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => el.classList.remove('is-new'), 2200);
}

// 景点类别太集中时给一句提醒：全是"人文古迹"的话，公平算法就没有取舍空间了
function categorySpreadHint() {
  const sels = [...$('spotEditorList').querySelectorAll('.s-cat')];
  if (sels.length < 4) return '';
  const tally = {};
  sels.forEach(sel => { tally[sel.value] = (tally[sel.value] || 0) + 1; });
  const [topCat, topN] = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
  if (topN / sels.length < 0.6) return '';
  return `。但 ${topN}/${sels.length} 个都归到「${CATEGORY_LABEL[topCat]}」，公平规划就没得取舍了，建议点下拉改两个类别`;
}

// 把景点均匀摆在一个椭圆上，作为示意图坐标（不是真实地理坐标）
function circleCoord(i, n) {
  if (n <= 1) return { x: 50, y: 46 };
  const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
  return {
    x: Math.round(50 + Math.cos(ang) * 30),
    y: Math.round(46 + Math.sin(ang) * 27)
  };
}

function collectEditorCity() {
  const name = $('ceName').value.trim();
  if (!name) { flagMissingName(); return null; }
  const slug = name.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '').toLowerCase();
  const key = state.editingCity || `u-${slug}-${Date.now().toString(36)}`;

  const rows = [...$('spotEditorList').querySelectorAll('.editor-row')]
    .filter(row => row.querySelector('.s-name').value.trim());
  // 导入的数据自带坐标就沿用；手写的没有坐标，按数量在圆周上铺开，路线图不会挤成一团
  const allHaveXY = rows.length > 0 &&
    rows.every(row => row.dataset.x !== '' && row.dataset.y !== '');

  const spots = rows.map((row, i) => {
    const auto = circleCoord(i, rows.length);
    return {
      id: row.dataset.id || blankSpot(key).id,
      name: row.querySelector('.s-name').value.trim(),
      cat: row.querySelector('.s-cat').value,
      hours: Number(row.querySelector('.s-hours').value) || 2,
      x: allHaveXY ? Number(row.dataset.x) : auto.x,
      y: allHaveXY ? Number(row.dataset.y) : auto.y,
      desc: row.querySelector('.s-desc').value.trim()
    };
  });

  const foods = [...$('foodEditorList').querySelectorAll('.editor-row')].map(row => ({
    name: row.querySelector('.f-name').value.trim(),
    tags: row.querySelector('.f-tags').value.split(/[,，]/).map(t => t.trim()).filter(Boolean),
    price: row.querySelector('.f-price').value.trim() || '¥15-40',
    desc: row.querySelector('.f-desc').value.trim()
  })).filter(f => f.name);

  const regionClimate = REGION_CLIMATE[$('ceRegion').value] || REGION_CLIMATE['华东'];

  return {
    key, name,
    region: $('ceRegion').value,
    slogan: $('ceSlogan').value.trim() || '一座值得慢慢走的城市',
    custom: true,
    // 气候可以整个不填：按所选区域套一份默认值，第二阶段的穿搭推荐照样能算
    climate: {
      spring: $('ceSpring').value.trim() || regionClimate.spring,
      summer: $('ceSummer').value.trim() || regionClimate.summer,
      autumn: $('ceAutumn').value.trim() || regionClimate.autumn,
      winter: $('ceWinter').value.trim() || regionClimate.winter
    },
    scenes: $('ceScenes').value.split(/[,，]/).map(s => s.trim()).filter(Boolean),
    spots, foods
  };
}

// 把"一次粘一批"的文本变成景点行，返回新增数量。
// 保存前也会调用它——粘了名字却没点「生成景点」的人不该被一句"还差 N 个景点"拦住。
function addSpotsFromBatch({ quiet = false } = {}) {
  const raw = $('spotBatch').value || '';
  const names = raw.split(/[\n\r,，、;；|]+/).map(t => t.trim()).filter(Boolean);
  if (!names.length) return 0;
  const exists = new Set([...$('spotEditorList').querySelectorAll('.s-name')]
    .map(i => i.value.trim()).filter(Boolean));
  let added = 0, skipped = 0;
  names.slice(0, 12).forEach(name => {
    if (exists.has(name)) { skipped++; return; }
    const cat = guessCategory(name);
    const spot = blankSpot(state.editingCity || 'u');
    spot.name = name;
    spot.cat = cat;
    spot.hours = CAT_HOURS[cat] || 2;
    spot.autoCat = true;
    spot.desc = '';
    delete spot.x; delete spot.y; // 交给保存时按数量自动铺开
    clearEditorEmpty('spot');
    $('spotEditorList').insertAdjacentHTML('beforeend', spotRowHTML(spot));
    exists.add(name);
    added++;
  });
  $('spotBatch').value = '';
  updateEditorCounts();
  if (!quiet || added || skipped) {
    setEditorStatus(added
      ? `已加入 ${added} 个景点${skipped ? `，跳过 ${skipped} 个重复` : ''}；类别和时长按名字猜的，可以再改${categorySpreadHint()}`
      : '这些景点都已经在列表里了');
  }
  return added;
}

async function saveEditorCity() {
  const btn = $('saveCityBtn');
  if (btn && btn.disabled) return; // 连点两下不要存两遍

  // 批量框里还有没"生成"的名字 —— 先自动认一遍，再谈够不够
  if (($('spotBatch').value || '').trim()) addSpotsFromBatch({ quiet: true });

  hideEditorAlert();
  const city = collectEditorCity();
  if (!city) return; // collectEditorCity 里已经把提示贴到眼前了
  // 景点不是必填项。用户要加的是"世界上的任何一座城市"，
  // 没去过、说不上来有哪些景点都很正常 —— 不该被这一步拦在门外。
  // 空景点时城市规划会按"自由活动"占位，之后随时可以回来补。
  if (!city.scenes.length) city.scenes = ['城市漫步', '寻味当地'];

  const wasPending = state.pendingAddCity;
  const inChain = state.stops.some(s => s.cityKey === city.key);
  const shouldAdd = wasPending && !inChain;

  // 新建却撞上同名城市（内置或以前自建过的）：别再存一份重复的
  const sameName = Object.keys(CITIES).find(k => k !== city.key && CITIES[k].name === city.name);
  if (!state.editingCity && sameName) {
    const dupName = CITIES[sameName].name;
    closeCityEditor();
    if (!state.stops.some(s => s.cityKey === sameName)) {
      await addCityToChain(sameName);
      setCityPick(sameName);
      flashStop(sameName);
      setChainHint(`「${dupName}」已经有了，直接加进行程，不用再建一份`, 'ok');
    } else {
      setChainHint(`「${dupName}」已经在行程里了`, 'warn');
    }
    return;
  }

  // 行程满了就别等"关窗之后"才说加不进去
  if (shouldAdd && state.stops.length >= MAX_STOPS) {
    showEditorAlert(`最多连走 ${MAX_STOPS} 座城：先在上面的行程里点某座城的 × 移出一座，再回来保存`, 'error');
    setEditorStatus(`行程已满（${MAX_STOPS} 座），先移出一座`, true);
    return;
  }

  const label = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '正在保存…'; }

  try {
    // 修改已有城市时，若景点变动则清空旧行程，避免引用已删除的景点 ID
    if (inChain) {
      state.plan = null;
      state.majority = null;
      state.checkinRecords = {};
      state.ontripDay = 0;
    }
    await customCities.save(city);
    registerCity(city.key, city);
    state.editingCity = city.key;
    renderCitySelect();
    renderCustomCityList();
    $('deleteCityBtn').hidden = false;

    state.pendingAddCity = false;
    if (state.currentTrip) {
      if (inChain) {
        renderCityChain();
        renderClimate();
        renderPeople();
        renderPrepCities();
      }
      await saveTrip();
      renderCurrentPlan();
      renderOntrip();
    }

    const emptySpots = city.spots.length === 0;
    if (shouldAdd) {
      // 加没加成，以 addCityToChain 的返回值为准 —— 之前这里不管成没成都说"已加进行程"，
      // 用户看到"加好了"、链里却没有，只会更懵。
      const added = await addCityToChain(city.key);
      if (!added) {
        showEditorAlert('没能加入行程：请看看行程链旁边的提示（可能已满或已存在）', 'error');
        setEditorStatus('没能加入行程', true);
        return;
      }
      closeCityEditor();
      setCityPick(city.key);
      flashStop(city.key);
      setChainHint(emptySpots
        ? `已把「${city.name}」加进行程：景点先空着，行程会按"自由活动"排；想补景点就再点它一次`
        : `已把「${city.name}」加进行程，接着加下一座，或直接生成行程`, 'ok');
      return;
    }

    setEditorStatus(inChain
      ? (emptySpots
        ? `已保存「${city.name}」：现在还没有景点，行程按"自由活动"排，随时可以回来补`
        : `已保存「${city.name}」，行程已按新景点重置，重新生成一次即可`)
      : `已保存「${city.name}」，在上面的搜索框里选它就能加进行程`);
    showEditorAlert(`已保存「${city.name}」${inChain ? '，行程已重置' : ''}`, 'ok');
  } catch (err) {
    // 之前这里没有任何兜底：一旦 IndexedDB 写入失败，promise 直接 reject，
    // 弹窗不关也不报错 —— 用户看到的就是"点了保存没反应"。
    console.error('保存目的地失败', err);
    const reason = (err && (err.message || err.name)) || '未知错误';
    showEditorAlert(`保存失败：${reason}。本页已自动尝试 IndexedDB → localStorage 两种存储；`
      + '如果都被浏览器禁用（无痕/严格隐私模式），换一个普通窗口打开就能正常保存', 'error');
    setEditorStatus('保存失败，请看上方提示', true);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = label || '保存目的地'; }
  }
}

async function deleteEditorCity() {
  const key = state.editingCity;
  if (!key || !CITIES[key] || !CITIES[key].custom) return;
  if (!confirm(`确定删除目的地「${CITIES[key].name}」吗？`)) return;
  await customCities.remove(key);
  unregisterCity(key);
  renderCitySelect();
  const idx = state.stops.findIndex(s => s.cityKey === key);
  if (idx >= 0) {
    if (state.stops.length > 1) state.stops.splice(idx, 1);
    else state.stops[0] = { cityKey: 'hangzhou', days: state.stops[0].days };
    resetPlanForStops();
  }
  setCityPick(primaryCityKey());
  renderCityChain();
  renderClimate();
  renderPeople();
  renderPrepCities();
  loadCityDataIntoEditor(blankCity('', ''), null);
  await saveTrip();
  setEditorStatus('目的地已删除');
}

function runExtract() {
  const text = $('extractText').value;
  const result = extractFromText(text);
  state.extracted = result;
  $('extractInfo').textContent = `识别到 ${result.spots.length} 个景点、${result.foods.length} 道美食`;
  const items = [
    ...result.spots.map((s, i) => `<label class="extract-item"><input type="checkbox" data-kind="spot" data-index="${i}" checked>${escHtml(s.name)}<span class="ex-kind">${CATEGORY_LABEL[s.cat]}</span></label>`),
    ...result.foods.map((f, i) => `<label class="extract-item"><input type="checkbox" data-kind="food" data-index="${i}" checked>${escHtml(f.name)}<span class="ex-kind">美食</span></label>`)
  ];
  $('extractResult').innerHTML = items.join('') || '<div class="empty-side">没有识别到候选，试试粘贴更具体的游记。</div>';
  $('addExtractedBtn').hidden = !items.length;
}

function addExtracted() {
  const checked = [...$('extractResult').querySelectorAll('input:checked')];
  let spotN = 0, foodN = 0;
  clearEditorEmpty('spot');
  clearEditorEmpty('food');
  checked.forEach(input => {
    if (input.dataset.kind === 'spot') {
      const s = state.extracted.spots[Number(input.dataset.index)];
      if (s) { $('spotEditorList').insertAdjacentHTML('beforeend', spotRowHTML({ ...s, id: blankSpot('u').id })); spotN++; }
    } else {
      const f = state.extracted.foods[Number(input.dataset.index)];
      if (f) { $('foodEditorList').insertAdjacentHTML('beforeend', foodRowHTML(f)); foodN++; }
    }
  });
  updateEditorCounts();
  $('extractResult').innerHTML = '';
  $('addExtractedBtn').hidden = true;
  setEditorStatus(`已加入 ${spotN} 个景点、${foodN} 道美食，记得保存`);
}

function exportCityJSON() {
  const city = collectEditorCity();
  if (!city) return;
  const blob = new Blob([JSON.stringify(city, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${city.name || 'destination'}.json`;
  a.click();
  URL.revokeObjectURL(url);
  setEditorStatus('已导出 JSON 文件');
}

async function importCityJSON(file) {
  try {
    const data = JSON.parse(await file.text());
    if (!data.name || !Array.isArray(data.spots) || !Array.isArray(data.foods)) {
      throw new Error('缺少 name / spots / foods 字段');
    }
    const normalized = {
      ...data,
      key: null,
      custom: true,
      spots: data.spots.map(s => ({ ...s, id: blankSpot('u').id }))
    };
    loadCityDataIntoEditor(normalized, null);
    setEditorStatus(`已导入「${data.name}」，检查后点保存`);
  } catch (err) {
    setEditorStatus(`导入失败：${err.message}`, true);
  }
}

async function loadTrips() {
  state.trips = await trips.all();
  if (!state.trips.length) {
    const trip = {
      id: uid('trip'),
      name: '我的第一次旅行',
      stops: [{ cityKey: 'hangzhou', days: 2 }],
      cityKey: 'hangzhou',
      days: 2,
      createdAt: new Date().toISOString()
    };
    await trips.save(trip);
    state.trips = [trip];
  }
  renderTripSelect();
  await selectTrip(state.trips[0].id);
}

function renderTripSelect() {
  $('tripSelect').innerHTML = state.trips
    .map(t => `<option value="${t.id}">${t.name}</option>`)
    .join('');
  if (state.currentTrip) $('tripSelect').value = state.currentTrip.id;
}

// 兼容旧数据：早期旅程只有 cityKey + days，这里补成单城行程链
function tripStops(trip) {
  const list = normalizeStops(trip && trip.stops);
  if (list.length) return list;
  return [{
    cityKey: (trip && trip.cityKey && CITIES[trip.cityKey]) ? trip.cityKey : 'hangzhou',
    days: Math.max(1, Math.min(7, Number(trip && trip.days) || 2))
  }];
}

async function selectTrip(id) {
  const trip = state.trips.find(t => t.id === id);
  if (!trip) return;
  state.currentTrip = trip;
  state.stops = tripStops(trip);
  $('tripSelect').value = id;
  setCityPick(primaryCityKey());
  $('hoursInput').value = Number(trip.hoursPerDay) || 8;

  state.people = (Array.isArray(trip.people) && trip.people.length) ? trip.people : defaultPeople(state.stops);
  state.plan = trip.plan || null;
  state.majority = trip.majority || null;
  state.checkinRecords = normalizeRecords(trip);
  state.notes = Array.isArray(trip.notes) ? trip.notes.slice() : [];
  state.ontripDay = Math.min(Number(trip.ontripDay) || 0, Math.max(0, (state.plan?.dayGroups?.length || 1) - 1));
  state.memories = await memories.byTrip(id);
  state.wardrobe = await wardrobe.all();

  renderCityChain();
  renderClimate();
  renderPeople();
  renderCurrentPlan();
  renderOntrip();
  renderWardrobeGrid();
  renderMemoryTimeline();
  updateMemorySpotOptions();
  renderPrepCities();
}

function defaultPeople(stops) {
  const pool = [];
  (stops || []).forEach(stop => {
    const city = CITIES[stop.cityKey];
    if (city) city.spots.forEach(spot => pool.push({ ...spot, cityKey: stop.cityKey }));
  });
  const pick = ids => ids.filter(id => id && pool.some(s => s.id === id));
  const at = i => (pool[i] || pool[0] || {}).id;
  return [
    { name: '小A', interests: { nature: 9, culture: 2, food: 5, shopping: 1, photo: 6, night: 1, history: 2 }, musts: pick([at(0), at(2)]) },
    { name: '小B', interests: { nature: 1, culture: 9, food: 6, shopping: 3, photo: 5, night: 2, history: 9 }, musts: pick([at(1), at(11)]) },
    { name: '小C', interests: { nature: 5, culture: 3, food: 9, shopping: 8, photo: 7, night: 8, history: 2 }, musts: pick([at(3), at(9)]) }
  ];
}

async function saveTrip() {
  if (!state.currentTrip) return;
  Object.assign(state.currentTrip, {
    cityKey: primaryCityKey(),
    stops: state.stops,
    days: stopDays(),
    hoursPerDay: Number($('hoursInput').value) || 8,
    people: state.people,
    plan: state.plan,
    majority: state.majority,
    checkinRecords: state.checkinRecords,
    notes: state.notes,
    ontripDay: state.ontripDay
  });
  await trips.save(state.currentTrip);
}


// ---------- 阶段一：规划 ----------
function renderClimate() {
  ensureStops();
  $('climateBox').innerHTML = state.stops.map(stop => {
    const city = CITIES[stop.cityKey];
    if (!city) return '';
    return `<div class="climate-city"><strong>${escHtml(city.name)}</strong> · 当地 ${stop.days} 天<br>` +
      SEASONS.map(s => `${s.label}：${city.climate[s.id]}`).join('<br>') + '</div>';
  }).join('');
  renderMustChips();
}

function renderPeople() {
  ensureStops();
  const groups = state.stops
    .map(stop => ({ key: stop.cityKey, city: CITIES[stop.cityKey] }))
    .filter(g => g.city && Array.isArray(g.city.spots));
  const multi = groups.length > 1;

  $('peopleCount').textContent = state.people.length;
  $('peopleList').innerHTML = state.people.map((person, pi) => `
    <div class="person-card" data-index="${pi}">
      <div class="person-head">
        <input type="text" class="person-name" value="${person.name}" data-index="${pi}" placeholder="同行者名字">
        <button class="btn-danger remove-person" data-index="${pi}" type="button">删除</button>
      </div>
      <div class="interest-grid">
        ${INTERESTS.map(cat => `
          <div class="interest-item">
            <span>${CATEGORY_LABEL[cat]}</span>
            <input type="number" min="0" max="10" value="${person.interests[cat] || 0}" class="interest-input" data-index="${pi}" data-cat="${cat}">
          </div>`).join('')}
      </div>
      <div class="must-row">
        ${groups.map(g => `${multi ? `<div class="must-city-label">${escHtml(g.city.name)}</div>` : ''}
          ${g.city.spots.map(s => `
            <button type="button" class="must-chip ${person.musts.includes(s.id) ? 'is-on' : ''}"
              data-index="${pi}" data-spot="${s.id}">${escHtml(s.name)}</button>`).join('')}`).join('')}
      </div>
    </div>`).join('');
}


function renderMustChips() {
  // 由 renderPeople 统一处理
}

function collectPeople() {
  const people = [];
  document.querySelectorAll('.person-card').forEach(card => {
    const pi = Number(card.dataset.index);
    const name = card.querySelector('.person-name').value.trim() || `同行者${pi + 1}`;
    const interests = {};
    card.querySelectorAll('.interest-input').forEach(input => {
      interests[input.dataset.cat] = Math.max(0, Math.min(10, Number(input.value) || 0));
    });
    const musts = [...card.querySelectorAll('.must-chip.is-on')].map(b => b.dataset.spot);
    people.push({ name, interests, musts });
  });
  return people;
}

function renderCurrentPlan() {
  if (!state.plan) {
    $('fairSummary').textContent = '等待生成';
    $('fairSummary').className = 'tag';
    $('fairCompare').innerHTML = '<div class="empty-state">设置同行者偏好后点击「生成公平行程」，查看两种方案的公平性对比。</div>';
    $('routeMap').innerHTML = '<div class="empty-state">路线图将在生成行程后显示。</div>';
    $('dayPlan').innerHTML = '';
    updateMemorySpotOptions();
    return;
  }

  const fair = state.plan.evaluation;
  const maj = state.majority ? state.majority.evaluation : null;

  $('fairSummary').textContent = `最低满意度 ${fair.minSat} 分`;
  $('fairSummary').className = 'tag tag-green';

  const cityLine = plan => (plan.cityPlans || [])
    .map(c => `${c.cityName} ${c.spots.length} 点/${c.hours}h`).join(' · ');

  const compareCard = (title, sub, evalResult, cssClass, extra) => `
    <div class="compare-card ${cssClass}">
      <h4>${title}</h4>
      <div class="sub">${sub}</div>
      ${evalResult.satisfactions.map((score, i) => `
        <div class="sat-row">
          <span class="sat-name">${state.people[i]?.name || `P${i + 1}`}</span>
          <span class="sat-bar"><i style="width:${score}%"></i></span>
          <span class="sat-val">${score}</span>
        </div>`).join('')}
      <div class="compare-foot">最低 <strong>${evalResult.minSat}</strong> · 平均 ${evalResult.avgSat} · 差距 ${evalResult.spread}</div>
      ${extra ? `<div class="compare-foot compare-city">${extra}</div>` : ''}
    </div>`;

  $('fairCompare').innerHTML =
    compareCard('公平协商方案', '优先照顾最不满意的人', fair, 'fair', cityLine(state.plan)) +
    (maj ? compareCard('多数决方案', '仅按平均偏好排序', maj, 'majority', state.majority.cityPlans ? cityLine(state.majority) : '') : '');

  $('routeMap').innerHTML = renderRoutePanels(state.plan, state.checkinRecords);
  $('dayPlan').innerHTML = state.plan.dayGroups.map((group, di) => {
    const meta = state.plan.dayMeta && state.plan.dayMeta[di];
    const cityTag = meta
      ? `<span class="day-city-tag">${escHtml(meta.cityName)} · 当地第 ${meta.dayInCity} 天</span>`
      : '';
    return `
    <div class="day-block">
      <h4>Day ${di + 1} ${cityTag} · ${group.reduce((s, spot) => s + spot.hours, 0)} 小时</h4>
      ${group.length ? group.map((spot, si) => {
        const explains = explainSpotForPeople(spot, state.people);
        const best = explains.length ? explains.sort((a, b) => b.score - a.score)[0] : null;
        return `<div class="spot-item">
          <span class="spot-dot">${si + 1}</span>
          <div><span class="spot-name">${escHtml(spot.name)}</span> <span class="spot-meta">${CATEGORY_LABEL[spot.cat]} · ${spot.hours}h${meta ? ` · ${spot.cityName}` : ''}</span>
          <div class="spot-why">${spot.desc}${best ? ` · 最契合${best.name}（${best.score}分）` : ''}</div></div>
        </div>`;
      }).join('') : '<div class="hint-text" style="margin:0">这天留白，可以自由活动或用来赶路。</div>'}
    </div>`;
  }).join('');

  updateMemorySpotOptions();
}

// 多城路线：先给一条行程链，再一城一张手绘图
function renderRoutePanels(plan, records) {
  const cityPlans = plan.cityPlans || [{
    cityKey: primaryCityKey(),
    cityName: CITIES[primaryCityKey()]?.name || '',
    days: stopDays(),
    spots: plan.selected || []
  }];
  const strip = cityPlans.map((c, i) =>
    `<span class="cs-city"><b>${i + 1}</b> ${escHtml(c.cityName)}<span class="dt">${c.days} 天</span></span>`
  ).join('<span class="cs-arrow">→</span>');
  const panels = cityPlans.map(c => renderRoutePanel(c, records)).join('');
  return `<div class="chain-strip">${strip}<span class="cs-total">${plan.selected.length} 个地点 · 计划 ${plan.totalHours || plan.selected.reduce((s, x) => s + x.hours, 0)} 小时</span></div>
    <div class="route-panels">${panels}</div>`;
}

function renderRoutePanel(cityPlan, records) {
  const spots = cityPlan.spots || [];
  const w = 320, h = 190, pad = 24;
  const done = id => !!(records && records[id] && records[id].done);
  const px = s => pad + s.x / 100 * (w - pad * 2);
  const py = s => pad + s.y / 100 * (h - pad * 2);
  const path = spots.map((s, i) => `${i === 0 ? 'M' : 'L'} ${px(s).toFixed(1)} ${py(s).toFixed(1)}`).join(' ');
  const head = `<div class="route-panel-head"><b>${escHtml(cityPlan.cityName)}</b><span>${spots.length} 个地点</span></div>`;

  if (!spots.length) {
    return `<div class="route-panel">${head}<div class="hint-text" style="padding:8px 6px;margin:0">这座城市没有被排进景点。</div></div>`;
  }

  // 图上的编号对应下方文字清单，避免小图里标签互相压住
  const legend = `<div class="route-legend">${spots.map((s, i) =>
    `<span class="${done(s.id) ? 'is-done' : ''}"><i>${i + 1}</i>${escHtml(s.name)}</span>`).join('')}</div>`;

  return `<div class="route-panel">${head}
    <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escHtml(cityPlan.cityName)}手账风路线示意图">
      <rect x="0" y="0" width="${w}" height="${h}" fill="#fdfaf3" rx="8"/>
      <g stroke="#e9e0cd" stroke-width="1">
        ${[48, 96, 144].map(y => `<line x1="10" y1="${y}" x2="${w - 10}" y2="${y}"/>`).join('')}
        ${[80, 160, 240].map(x => `<line x1="${x}" y1="10" x2="${x}" y2="${h - 10}"/>`).join('')}
      </g>
      <path d="${path}" fill="none" stroke="#b5563f" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
      ${spots.map((s, i) => {
        const isDone = done(s.id);
        return `<g>
          <circle cx="${px(s)}" cy="${py(s)}" r="12" fill="${isDone ? '#5b8068' : '#fff'}" stroke="${isDone ? '#5b8068' : CATEGORY_COLOR[s.cat]}" stroke-width="2.2"/>
          <text x="${px(s)}" y="${py(s) + 3.8}" text-anchor="middle" font-size="10" font-weight="700" fill="${isDone ? '#fff' : CATEGORY_COLOR[s.cat]}">${isDone ? '✓' : i + 1}</text>
        </g>`;
      }).join('')}
    </svg>
    ${legend}
  </div>`;
}

// ---------- 阶段二：推荐 ----------
function renderStyleChips() {
  $('styleChips').innerHTML = STYLE_GROUPS.map(group => `
    <div class="chip-group">
      <div class="chip-group-label">${group.label}</div>
      <div class="chips">
        ${group.tags.map(tag => {
          const order = state.styles.indexOf(tag);
          const on = order >= 0;
          return `<button type="button" class="chip ${on ? 'is-on' : ''}" data-tag="${tag}" data-order="${order}">${tag}${on && order === 0 ? '<i class="chip-main">主</i>' : ''}</button>`;
        }).join('')}
      </div>
    </div>`).join('');
}

function renderTasteChips() {
  $('tasteChips').innerHTML = TASTE_GROUPS.map(group => `
    <div class="chip-group">
      <div class="chip-group-label">${group.label}<span class="group-hint">${group.hint || ''}</span></div>
      <div class="chips">
        ${group.options.map(opt => `
          <button type="button" class="chip ${state.tastes.includes(opt.tag) ? 'is-on' : ''}"
            data-tag="${opt.tag}" title="${opt.desc || ''}">${opt.tag}</button>`).join('')}
      </div>
    </div>`).join('');
}

function renderAvoidChips() {
  $('avoidChips').innerHTML = DIET_AVOID.map(item => `
    <button type="button" class="chip chip-warn ${state.avoidTags.includes(item.tag) ? 'is-on' : ''}"
      data-tag="${item.tag}">${item.tag}</button>`).join('');
}

function renderWardrobeGrid() {
  $('wardrobeGrid').innerHTML = state.wardrobe.map(item => `
    <div class="wardrobe-item">
      ${item.image ? `<img src="${item.image}" alt="${item.name}">` : '<div class="oc-placeholder">衣</div>'}
      <div class="wi-name">${item.name}</div>
      <div class="wi-meta">${SCENE_LABEL[item.scene] || '通用'}</div>
      <button class="btn-danger remove-wardrobe" data-id="${item.id}" type="button">×</button>
    </div>`).join('') || '<p class="hint-text">衣橱还是空的，上传几件常穿的衣服吧。</p>';
}

function renderPrepCities() {
  ensureStops();
  const current = $('prepCitySelect').value;
  $('prepCitySelect').innerHTML = state.stops.map(stop => {
    const city = CITIES[stop.cityKey];
    return city ? `<option value="${stop.cityKey}">${escHtml(city.name)}（${stop.days} 天）</option>` : '';
  }).join('');
  $('prepCitySelect').value = state.stops.some(s => s.cityKey === current) ? current : primaryCityKey();
}

function runRecommend() {
  ensureStops();
  const cityKey = $('prepCitySelect').value || primaryCityKey();
  const season = $('seasonSelect').value;
  const city = CITIES[cityKey];
  if (!city) return;
  const scenes = city.scenes;
  const styles = state.styles.length ? state.styles : ['休闲'];

  const outfit = recommendOutfit({ cityKey, season, scenes, styles, wardrobe: state.wardrobe });
  const food = recommendFood({ cityKey, tasteTags: state.tastes, avoidTags: state.avoidTags, scenes });

  $('outfitClimate').textContent = `${city.name} · ${outfit.climate} · 行程场景：${scenes.slice(0, 2).join('、')}`;
  $('outfitSceneTag').textContent = outfit.sceneText ? `场景：${outfit.sceneText}` : '按气候推荐';

  $('outfitResult').innerHTML = outfit.items.map(item => `
    <div class="outfit-card">
      ${item.image ? `<img src="${item.image}" alt="${item.name}">` : `<div class="oc-placeholder">${item.slotLabel}</div>`}
      <div class="oc-slot">${item.slotLabel}</div>
      <div class="oc-name">${item.name}</div>
      <div class="oc-tags">${(item.styles || []).slice(0, 2).map(s => `<span>${s}</span>`).join('')}</div>
      <div class="oc-source">${item.source === '我的衣橱' ? '来自我的衣橱' : '建议添置 · ' + item.color}</div>
    </div>`).join('');

  $('outfitNotes').innerHTML = `
    <div class="notes-title">搭配说明</div>
    <ul class="notes-list">${outfit.notes.map(n => `<li>${n}</li>`).join('')}</ul>`;

  $('foodHint').textContent = food.sparse
    ? `忌口下仅 ${food.available} 道可选`
    : (state.tastes.length ? `${state.tastes.length} 项口味偏好已应用` : '按地方特色推荐');
  $('foodResult').innerHTML = food.items.map(item => `
    <div class="food-item">
      <div class="food-main">
        <div class="food-name">${item.name}</div>
        <div class="food-desc">${item.desc}</div>
        <div class="food-meta">
          ${item.tags.map(t => `<span class="food-tag ${item.hitTags && item.hitTags.includes(t) ? 'is-hit' : ''}">${t}</span>`).join('')}
        </div>
        <div class="food-reason">${item.reason}</div>
      </div>
      <div class="food-price">${item.price}</div>
    </div>`).join('') || '<div class="empty-state">当前忌口条件下没有合适的菜品，试着放宽一项。</div>';

  renderPackingList(season, styles);
}

// 跨城打包清单：把每座城的推荐合并去重，标注"哪座城需要"
const SLOT_ORDER = ['上装', '下装', '外套', '鞋履', '配饰'];

function renderPackingList(season, styles) {
  const perCity = state.stops.map(stop => {
    const city = CITIES[stop.cityKey];
    if (!city) return null;
    const outfit = recommendOutfit({ cityKey: stop.cityKey, season, scenes: city.scenes, styles, wardrobe: state.wardrobe });
    return { name: city.name, climate: outfit.climate, items: outfit.items };
  }).filter(Boolean);

  const merged = new Map();
  perCity.forEach(cityPlan => {
    cityPlan.items.forEach(item => {
      const key = `${item.slotLabel}|${item.name}`;
      if (!merged.has(key)) {
        merged.set(key, { name: item.name, slotLabel: item.slotLabel, cities: [], source: item.source });
      }
      const rec = merged.get(key);
      if (!rec.cities.includes(cityPlan.name)) rec.cities.push(cityPlan.name);
    });
  });

  const total = merged.size;
  $('packingTag').textContent = perCity.length > 1 ? `${perCity.length} 城合并 · ${total} 件` : `${total} 件`;

  const groups = SLOT_ORDER.map(slot => {
    const items = [...merged.values()].filter(x => x.slotLabel === slot);
    if (!items.length) return '';
    return `<div class="packing-group">
      <h5>${slot}<span>${items.length} 件</span></h5>
      <div class="packing-items">
        ${items.map(item => {
          const tagText = perCity.length > 1
            ? (item.cities.length === perCity.length ? '全程' : item.cities.join('·'))
            : '';
          return `<span class="packing-item">${escHtml(item.name)}${tagText ? `<em>${escHtml(tagText)}</em>` : ''}</span>`;
        }).join('')}
      </div>
    </div>`;
  }).join('');

  const climates = [...new Set(perCity.map(c => c.climate))];
  const climateNote = perCity.length > 1
    ? `<div class="chain-summary">${perCity.map(c => `<b>${escHtml(c.name)}</b> ${escHtml(c.climate)}`).join(' ｜ ')}
        ${climates.length > 1 ? '<br>各城气候不同，优先带"能一层层加"的衣服：薄内搭 + 一件外套，比带两套厚衣服更省行李。' : '<br>几座城气候接近，同一套衣服可以穿完全程。'}</div>`
    : '';

  $('packingList').innerHTML = climateNote + (groups || '<div class="empty-state">还没有可打包的单品。</div>');
}


// ---------- 阶段三：旅途中 ----------
function currentDaySpots() {
  if (!state.plan || !Array.isArray(state.plan.dayGroups)) return [];
  return state.plan.dayGroups[state.ontripDay] || [];
}

function isChecked(id) {
  return !!(state.checkinRecords[id] && state.checkinRecords[id].done);
}

function renderOntrip() {
  const plan = state.plan;
  const hasPlan = !!(plan && Array.isArray(plan.selected) && plan.selected.length);

  $('ontripEmpty').hidden = hasPlan;
  if (!hasPlan) {
    $('dayTabs').innerHTML = '';
    $('nextStop').innerHTML = '';
    $('checkinList').innerHTML = '';
    $('ontripStats').innerHTML = '<div class="empty-state">生成行程后这里会显示打卡进度、花费与剩余时间。</div>';
    $('ontripTimeline').innerHTML = '<div class="empty-state">生成行程后显示。</div>';
    $('ontripRoute').innerHTML = '<div class="empty-state">生成行程后显示。</div>';
    $('replanResult').innerHTML = '';
    renderNotes();
    return;
  }

  renderOntripStats();
  renderDayTabs();
  renderNextStop();
  renderCheckins();
  renderTimeline();
  renderNotes();
  $('ontripRoute').innerHTML = renderRoutePanels(plan, state.checkinRecords);
}

function renderOntripStats() {
  const st = calcStats({
    plan: state.plan,
    dayGroups: state.plan.dayGroups,
    records: state.checkinRecords,
    days: Number($('daysInput').value) || 2,
    hoursPerDay: Number($('hoursInput').value) || 8
  });

  $('ontripStats').innerHTML = `
    <div class="stat-card">
      <div class="stat-label">打卡进度</div>
      <div class="stat-value">${st.done}<span class="stat-unit">/ ${st.total}</span></div>
      <div class="stat-bar"><i style="width:${st.pct}%"></i></div>
    </div>
    <div class="stat-card">
      <div class="stat-label">已游玩时长</div>
      <div class="stat-value">${st.playedHours}<span class="stat-unit">小时</span></div>
      <div class="stat-sub">计划共 ${st.plannedHours} 小时</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">已记录花费</div>
      <div class="stat-value">¥${st.cost}</div>
      <div class="stat-sub">打卡时填写即自动累计</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">剩余可用时间</div>
      <div class="stat-value">${st.remainingHours}<span class="stat-unit">小时</span></div>
      <div class="stat-sub">总预算 ${st.budgetHours} 小时</div>
    </div>`;
}

function renderDayTabs() {
  const groups = state.plan.dayGroups || [];
  const meta = state.plan.dayMeta || [];
  $('dayTabs').innerHTML = groups.map((group, i) => {
    const doneN = group.filter(s => isChecked(s.id)).length;
    const cityName = meta[i] ? meta[i].cityName : '';
    const multi = (state.plan.cityPlans || []).length > 1;
    return `<button class="day-tab ${i === state.ontripDay ? 'is-active' : ''}" data-day="${i}" type="button">
      ${multi && cityName ? `<span class="dt-city">${escHtml(cityName)}</span>` : ''}
      <b>第 ${i + 1} 天</b>
      <span>${doneN}/${group.length} 已打卡</span>
    </button>`;
  }).join('');
  const cur = groups[state.ontripDay] || [];
  const curMeta = meta[state.ontripDay];
  $('dayTag').textContent = curMeta
    ? `第 ${state.ontripDay + 1} 天 · ${curMeta.cityName}（当地第 ${curMeta.dayInCity} 天） · ${cur.length} 个地点`
    : `第 ${state.ontripDay + 1} 天 · ${cur.length} 个地点`;
}

function renderNextStop() {
  const spots = currentDaySpots();
  const idx = spots.findIndex(s => !isChecked(s.id));
  if (!spots.length) {
    $('nextStop').innerHTML = '<div class="next-stop is-done"><div class="ns-badge">空</div><div class="ns-body"><div class="ns-name">这一天没有安排</div><p class="ns-desc">换个日期看看，或者用右侧「重排剩余行程」补上几个点。</p></div></div>';
    return;
  }
  if (idx < 0) {
    $('nextStop').innerHTML = `<div class="next-stop is-done">
      <div class="ns-badge">✓</div>
      <div class="ns-body">
        <div class="ns-name">这一天的点全部打卡完成</div>
        <p class="ns-desc">去「旅行后」把照片和文字装进胶囊，这趟就算走完整了。</p>
      </div>
    </div>`;
    return;
  }

  const next = spots[idx];
  const timeline = buildTimeline(spots)[idx];
  $('nextStop').innerHTML = `
    <div class="next-stop">
      <div class="ns-badge">下一站</div>
      <div class="ns-body">
        <div class="ns-name">${next.name}</div>
        <div class="ns-meta">${CATEGORY_LABEL[next.cat]} · 建议停留 ${next.hours} 小时 · 预计 ${timeline.arriveText} 到</div>
        <p class="ns-desc">${next.desc || ''}</p>
      </div>
      <button class="btn btn-primary btn-sm ns-btn" data-checkin="${next.id}" type="button">到此一游</button>
    </div>`;
}

function renderCheckins() {
  const spots = currentDaySpots();
  if (!spots.length) {
    $('checkinList').innerHTML = '';
    return;
  }
  $('checkinList').innerHTML = spots.map((spot, i) => {
    const rec = state.checkinRecords[spot.id] || {};
    const done = !!rec.done;
    return `
      <div class="checkin-item ${done ? 'done' : ''}" data-id="${spot.id}">
        <button class="ci-check" type="button" data-checkin="${spot.id}" aria-label="打卡"></button>
        <div class="ci-body">
          <div class="ci-title">
            <span class="ci-index">${i + 1}</span>
            <span class="ci-name">${spot.name}</span>
            <span class="ci-cat">${CATEGORY_LABEL[spot.cat]}</span>
            <span class="ci-hours">${spot.hours}h</span>
          </div>
          <div class="ci-desc">${spot.desc || ''}</div>
          ${done ? `
            <div class="ci-record">
              <label class="ci-field">花费 ¥
                <input class="ci-cost" type="number" min="0" step="1" data-id="${spot.id}" placeholder="0" value="${rec.cost === '' || rec.cost == null ? '' : escHtml(String(rec.cost))}">
              </label>
              <div class="ci-moods">
                ${MOODS.map(m => `<button class="mood-chip ${rec.mood === m ? 'is-on' : ''}" data-mood="${m}" data-id="${spot.id}" type="button">${m}</button>`).join('')}
              </div>
              <input class="ci-note" type="text" data-id="${spot.id}" placeholder="一句话回忆，如：风很大，但很好看" value="${escHtml(rec.note || '')}">
            </div>` : ''}
        </div>
      </div>`;
  }).join('');
}

function renderTimeline() {
  const spots = currentDaySpots();
  if (!spots.length) {
    $('ontripTimeline').innerHTML = '<div class="empty-state">这一天没有安排。</div>';
    return;
  }
  const items = buildTimeline(spots);
  $('ontripTimeline').innerHTML = items.map(t => `
    <div class="tl-item ${isChecked(t.spot.id) ? 'done' : ''}">
      <div class="tl-time">${t.arriveText}<span>${t.leaveText}</span></div>
      <div class="tl-dot"></div>
      <div class="tl-body">
        <div class="tl-name">${t.spot.name}</div>
        <div class="tl-meta">${CATEGORY_LABEL[t.spot.cat]} · ${t.spot.hours}h</div>
      </div>
    </div>`).join('');
}

function renderNotes() {
  $('noteCount').textContent = state.notes.length;
  if (!state.notes.length) {
    $('noteList').innerHTML = '<p class="hint-text">还没有记录。路上想到什么就写一句。</p>';
    return;
  }
  $('noteList').innerHTML = state.notes.slice().reverse().map(n => `
    <div class="note-item">
      <div class="note-head">
        <span>${n.clock || ''}</span>
        <button class="note-del" data-id="${n.id}" type="button" title="删除">×</button>
      </div>
      <p>${escHtml(n.text)}</p>
    </div>`).join('');
}

async function runReplan() {
  const hours = Number($('remainHours').value) || 4;
  const curMeta = state.plan.dayMeta && state.plan.dayMeta[state.ontripDay];
  const unchecked = (state.plan.selected || []).filter(s => !isChecked(s.id));
  // 人不可能同时在两座城：优先只重排"当下这座城"的剩余景点
  const sameCity = curMeta ? unchecked.filter(s => s.cityKey === curMeta.cityKey) : [];
  const remain = sameCity.length ? sameCity : unchecked;
  if (!remain.length) {
    $('replanResult').innerHTML = '<div class="empty-state">所有地点都打卡了，没有可重排的行程。</div>';
    return;
  }

  // 已经玩过的必去点不该在"剩余半天"里再罚一次分，只保留还没去的必去项
  const peopleForRemain = state.people.map(p => ({
    ...p,
    musts: (p.musts || []).filter(id => remain.some(s => s.id === id))
  }));

  const r = replanRemaining({
    remainingSpots: remain,
    remainingHours: hours,
    people: peopleForRemain
  });

  if (!r.selected.length) {
    $('replanResult').innerHTML = `<div class="empty-state">${hours} 小时内排不下任何一个剩余地点，试着放宽时长。</div>`;
    return;
  }

  const beforeHours = remain.reduce((s, x) => s + x.hours, 0);
  const beforeEval = state.plan.evaluation;
  const ordered = orderSpotsByCity(r.selected);

  $('replanResult').innerHTML = `
    <div class="replan-card">
      <div class="rp-head">按 ${hours} 小时重排的结果${curMeta ? ` · 只在${escHtml(curMeta.cityName)}的剩余地点里挑` : ''}</div>
      <ol class="rp-list">
        ${ordered.map(s => `<li><span>${escHtml(s.name)}</span><em>${s.hours}h</em></li>`).join('')}
      </ol>
      <div class="rp-stat">
        <span>总时长 <b>${r.hours}h</b></span>
        <span>最低满意度 <b>${r.evaluation.minSat}</b></span>
        <span>成员差距 <b>${r.evaluation.spread}</b></span>
      </div>
      ${r.dropped.length ? `<div class="rp-drop">本次先放下：${r.dropped.map(s => s.name).join('、')}</div>` : '<div class="rp-drop">剩余地点都能排进去。</div>'}
      <div class="rp-note">原剩余 ${remain.length} 个地点共 ${Math.round(beforeHours * 10) / 10} 小时，全天方案最低满意度 ${beforeEval.minSat}。算法在时间上限内重新搜索，优先保证"最不满意的人也过得去"。</div>
    </div>`;
}

// ---------- 阶段四：记忆胶囊 ----------
function updateMemorySpotOptions() {
  const spots = state.plan ? state.plan.selected : [];
  if (!spots.length) {
    $('memorySpot').innerHTML = '<option value="">（暂无关联地点）</option>';
    return;
  }
  if ((state.plan.cityPlans || []).length <= 1) {
    $('memorySpot').innerHTML = spots.map(s => `<option value="${s.id}">${escHtml(s.name)}</option>`).join('');
    return;
  }
  $('memorySpot').innerHTML = (state.plan.cityPlans || []).map(c => `
    <optgroup label="${escHtml(c.cityName)}">
      ${c.spots.map(s => `<option value="${s.id}">${escHtml(s.name)}</option>`).join('')}
    </optgroup>`).join('');
}

function renderMemoryTimeline() {
  if (!state.memories.length) {
    $('memoryTimeline').innerHTML = '<div class="empty-state memory-empty">还没有记忆。上传一张照片，把这一刻装进胶囊。</div>';
    return;
  }
  const sorted = state.memories.slice().sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  $('memoryTimeline').innerHTML = sorted.map(m => `
    <div class="memory-card">
      ${m.image ? `<img src="${m.image}" alt="${m.caption}">` : ''}
      <div class="mc-body">
        <div class="mc-caption">${m.caption || '一段没有文字的记忆'}</div>
        <div class="mc-meta"><span>${m.date || ''}</span><span>${m.spotName || ''}</span></div>
      </div>
    </div>`).join('');
}

function renderJournal() {
  const trip = state.currentTrip;
  ensureStops();
  const cityNames = state.stops.map(s => CITIES[s.cityKey]?.name).filter(Boolean).join(' · ');
  const spotCount = state.plan ? state.plan.selected.length : 0;
  $('journalContent').innerHTML = `
    <div class="journal-header">
      <h3>${escHtml(trip.name)} · 旅行手账</h3>
      <p>${escHtml(cityNames)} · ${stopDays()} 天 · ${spotCount} 个地点 · ${new Date().toLocaleDateString('zh-CN')}</p>
    </div>
    <div class="journal-grid">
      ${state.memories.length
        ? state.memories.map(m => `
          <div class="journal-photo">
            ${m.image ? `<img src="${m.image}" alt="${escHtml(m.caption || '')}">` : ''}
            <p>${escHtml(m.caption || '')}<br><span style="color:#9b9386">${escHtml(m.date || '')} ${escHtml(m.spotName || '')}</span></p>
          </div>`).join('')
        : '<p style="grid-column:1/-1;text-align:center;color:#9b9386">还没有照片可以放进手账。</p>'}
    </div>`;
  $('journalPanel').style.display = 'block';
  if ($('journalPanel').scrollIntoView) {
    $('journalPanel').scrollIntoView({ behavior: 'smooth' });
  }
}

// ---------- 事件绑定 ----------
function bindEvents() {
  // ---- 自定义目的地编辑器 ----
  $('closeCityEditor').addEventListener('click', closeCityEditor);
  $('cityEditor').addEventListener('click', e => {
    if (e.target === $('cityEditor')) closeCityEditor();
  });
  $('newCityBtn').addEventListener('click', () => {
    state.pendingAddCity = true;
    state.regionTouched = false;
    loadCityDataIntoEditor(blankCity('', ''), null);
    $('saveCityBtn').textContent = '保存并加入行程';
    setEditorStatus('新建目的地：填好名字、粘几个景点名就够了');
    const body = $('cityEditor').querySelector('.editor-body');
    if (body) body.scrollTop = 0;
    if ($('ceName').focus) $('ceName').focus();
  });
  $('copyTemplateBtn').addEventListener('click', () => {
    const key = $('templateCitySelect').value;
    const src = CITIES[key];
    if (!src) return;
    const copy = JSON.parse(JSON.stringify(src));
    copy.name = src.name + '（副本）';
    loadCityDataIntoEditor(copy, null);
    setEditorStatus(`已复制「${src.name}」的景点与美食，可自由修改`);
  });
  $('ceRegion').addEventListener('change', () => {
    const fields = ['ceSpring', 'ceSummer', 'ceAutumn', 'ceWinter'];
    if (fields.every(id => !$(id).value.trim() || $(id).value.trim() === '待填写')) {
      const climate = guessClimate($('ceRegion').value);
      fields.forEach(id => { $(id).value = climate[id.replace('ce', '').toLowerCase()]; });
      setEditorStatus('已按区域填入参考气候，可手动修改');
    }
  });
  $('customCityList').addEventListener('click', e => {
    const del = e.target.dataset.del;
    if (del) {
      state.editingCity = del;
      deleteEditorCity();
      return;
    }
    const item = e.target.closest('.city-item');
    if (item && CITIES[item.dataset.key]) loadCityDataIntoEditor(CITIES[item.dataset.key], item.dataset.key);
  });
  $('addSpotBtn').addEventListener('click', () => {
    const spot = blankSpot(state.editingCity || 'u');
    spot.name = '';
    clearEditorEmpty('spot');
    $('spotEditorList').insertAdjacentHTML('beforeend', spotRowHTML(spot));
    updateEditorCounts();
    const rows = $('spotEditorList').querySelectorAll('.editor-row');
    const last = rows[rows.length - 1];
    if (last && last.querySelector('.s-name')) last.querySelector('.s-name').focus();
  });
  $('addFoodBtn').addEventListener('click', () => {
    clearEditorEmpty('food');
    $('foodEditorList').insertAdjacentHTML('beforeend', foodRowHTML(blankFood()));
    updateEditorCounts();
  });

  // 一次粘一批景点名：一行一个，或用逗号/顿号/分号分隔
  $('spotBatchBtn').addEventListener('click', () => {
    if (!addSpotsFromBatch()) {
      setEditorStatus('先把景点名粘到上面的框里，一行一个就行', true);
      $('spotBatch').focus();
    }
  });

  // 粘完不打字也会自动认出来：省掉"还要再点一下生成景点"这一步，
  // 之前用户就是粘了名字没点按钮，然后被页脚一句"还差 2 个景点"拦在门外。
  // 只在粘贴、失焦、保存这三处触发，不在打字过程中抢跑（否则输入法打到一半就被切成行）。
  // 这里不加"已经有行就跳过"的判断：往已有的列表里补景点同样要认，重名在函数里会去重。
  $('spotBatch').addEventListener('paste', () => {
    setTimeout(() => addSpotsFromBatch({ quiet: true }), 60);
  });
  $('spotBatch').addEventListener('blur', () => {
    addSpotsFromBatch({ quiet: true });
  });

  // 输入城市名时顺手猜区域（用户自己改过就不再覆盖）
  $('ceName').addEventListener('input', () => {
    if (state.regionTouched) return;
    const region = guessRegion($('ceName').value);
    if (region) $('ceRegion').value = region;
  });
  $('ceRegion').addEventListener('change', () => { state.regionTouched = true; });

  // 输入景点名时自动补类别与建议时长；用户自己改过就不再覆盖
  $('spotEditorList').addEventListener('input', e => {
    const nameInput = e.target.closest('.s-name');
    if (!nameInput) return;
    const row = nameInput.closest('.editor-row');
    const sel = row.querySelector('.s-cat');
    const hoursInput = row.querySelector('.s-hours');
    if (sel && sel.dataset.manual !== '1') sel.value = guessCategory(nameInput.value.trim());
    if (hoursInput && hoursInput.dataset.manual !== '1') {
      hoursInput.value = CAT_HOURS[sel ? sel.value : 'culture'] || 2;
    }
  });
  $('spotEditorList').addEventListener('change', e => {
    if (e.target.classList.contains('s-cat')) {
      e.target.dataset.manual = '1';
      const hoursInput = e.target.closest('.editor-row').querySelector('.s-hours');
      if (hoursInput && hoursInput.dataset.manual !== '1') {
        hoursInput.value = CAT_HOURS[e.target.value] || 2;
      }
    }
    if (e.target.classList.contains('s-hours')) e.target.dataset.manual = '1';
  });
  $('spotEditorList').addEventListener('click', e => {
    if (e.target.classList.contains('row-del')) {
      e.target.closest('.editor-row').remove();
      renderEditorEmptyStates();
      updateEditorCounts();
    }
  });
  $('foodEditorList').addEventListener('click', e => {
    if (e.target.classList.contains('row-del')) {
      e.target.closest('.editor-row').remove();
      renderEditorEmptyStates();
      updateEditorCounts();
    }
  });
  $('extractBtn').addEventListener('click', runExtract);
  $('addExtractedBtn').addEventListener('click', addExtracted);
  $('saveCityBtn').addEventListener('click', saveEditorCity);
  $('deleteCityBtn').addEventListener('click', deleteEditorCity);
  $('exportCityBtn').addEventListener('click', exportCityJSON);
  $('importCityBtn').addEventListener('click', () => $('importCityFile').click());
  $('importCityFile').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (file) await importCityJSON(file);
    e.target.value = '';
  });

  document.querySelectorAll('.stage-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.stage-tab').forEach(t => t.classList.toggle('is-active', t === tab));
      document.querySelectorAll('.stage').forEach(s => s.classList.toggle('is-active', s.id === `stage-${tab.dataset.stage}`));
    });
  });

  $('newTripBtn').addEventListener('click', async () => {
    const name = prompt('给这段旅程起个名字：', `我的第${state.trips.length + 1}次旅行`);
    if (!name) return;
    const trip = {
      id: uid('trip'),
      name,
      stops: [{ cityKey: 'hangzhou', days: 2 }],
      cityKey: 'hangzhou',
      days: 2,
      createdAt: new Date().toISOString()
    };
    await trips.save(trip);
    state.trips.push(trip);
    renderTripSelect();
    await selectTrip(trip.id);
  });

  $('tripSelect').addEventListener('change', e => selectTrip(e.target.value));

  // ---- 目的地组合框：搜索 / 点一下加入 / 现场新建 ----
  const citySearch = $('citySearch');
  // 点选项时别让输入框先失焦，否则下拉会先关掉、click 落空
  $('cityOptions').addEventListener('mousedown', e => e.preventDefault());
  // 框里如果还留着"上一座城的名字"（城市库里查得到），再次展开就清掉，
  // 免得出现"框里写着巴黎、下面列着全部城市"这种对不上的画面；
  // 用户自己敲了一半的搜索词则保留，展开后继续按它过滤。
  const clearIfPicked = () => {
    const v = citySearch.value.trim();
    if (v && Object.values(CITIES).some(c => c.name === v)) citySearch.value = '';
  };
  citySearch.addEventListener('focus', () => {
    clearIfPicked();
    openCityCombo(true);
  });
  // 选完一座城列表就收起来了，但焦点还在输入框里，再点一次不会再触发 focus——
  // 所以单独补一个 click：列表关着就重新展开，否则用户会以为"点不动了"
  citySearch.addEventListener('click', () => {
    if ($('cityOptions').hidden) {
      clearIfPicked();
      openCityCombo(true);
    }
  });
  citySearch.addEventListener('input', () => {
    openCityCombo(true);
  });
  citySearch.addEventListener('keydown', e => {
    const box = $('cityOptions');
    const items = [...box.querySelectorAll('.combo-item[data-key]')];
    const cursor = box.querySelector('.combo-item.is-cursor');
    if (e.key === 'Escape') { closeCityCombo(); citySearch.blur(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (box.hidden) { openCityCombo(false); return; }
      if (!items.length) return;
      let idx = cursor ? items.indexOf(cursor) : -1;
      idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach(el => el.classList.remove('is-cursor'));
      items[idx].classList.add('is-cursor');
      items[idx].scrollIntoView({ block: 'nearest' });
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const typed = citySearch.value.trim();
      if (cursor) { pickCityFromCombo(cursor.dataset.key); return; }
      const exact = Object.keys(CITIES).find(key => CITIES[key].name === typed);
      if (exact) { pickCityFromCombo(exact); return; }
      if (items.length) { pickCityFromCombo(items[0].dataset.key); return; }
      if (typed) openCityEditor(null, typed, { addToChain: true });
    }
  });
  $('citySearchToggle').addEventListener('click', () => {
    if ($('cityOptions').hidden) { citySearch.focus(); openCityCombo(false); }
    else closeCityCombo();
  });
  // 行程链下面的「＋ 添加城市」：给一个叫"添加"的按钮，别指望大家猜到要往搜索框里打字
  if ($('addStopBtn')) {
    $('addStopBtn').addEventListener('click', e => {
      // 不挡住冒泡的话，刚展开就被 document 上的"点外部收起"逻辑关掉
      e.stopPropagation();
      citySearch.value = '';
      citySearch.focus();
      openCityCombo(false);
      citySearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  $('cityOptions').addEventListener('click', e => {
    const item = e.target.closest('.combo-item');
    if (!item) return;
    if (item.dataset.create) { openCityEditor(null, citySearch.value.trim(), { addToChain: true }); return; }
    if (item.dataset.manage) { openCityEditor(null); return; }
    if (item.dataset.key) pickCityFromCombo(item.dataset.key);
  });
  document.addEventListener('click', e => {
    if (!$('cityCombo').contains(e.target)) closeCityCombo();
  });

  $('cityChain').addEventListener('click', e => {
    const del = e.target.closest('[data-del]');
    if (del) { removeStopAt(Number(del.dataset.del)); return; }
    const up = e.target.closest('[data-up]');
    if (up) { moveStopUp(Number(up.dataset.up)); return; }
    const step = e.target.closest('[data-days]');
    if (step) {
      const row = step.closest('.city-stop');
      stepStopDays(Number(row.dataset.idx), Number(step.dataset.days));
    }
  });

  // 总天数：手动改总数时在各城间均分
  $('daysInput').addEventListener('change', async () => {
    ensureStops();
    const total = Math.max(1, Math.min(14, Number($('daysInput').value) || 1));
    const fixed = Math.max(state.stops.length, total);
    $('daysInput').value = fixed;
    redistributeDays(fixed);
    resetPlanForStops();
    renderCityChain();
    renderClimate();
    await saveTrip();
  });

  $('hoursInput').addEventListener('change', async () => {
    renderCityChain();
    renderOntripStats();
    await saveTrip();
  });

  $('prepCitySelect').addEventListener('change', () => {
    if ($('outfitResult').children.length) runRecommend();
  });

  $('addPersonBtn').addEventListener('click', () => {
    state.people.push({
      name: `同行者${state.people.length + 1}`,
      interests: Object.fromEntries(INTERESTS.map(c => [c, 5])),
      musts: []
    });
    renderPeople();
  });

  $('peopleList').addEventListener('click', e => {
    if (e.target.classList.contains('remove-person')) {
      const i = Number(e.target.dataset.index);
      state.people.splice(i, 1);
      renderPeople();
      return;
    }
    if (e.target.classList.contains('must-chip')) {
      const pi = Number(e.target.dataset.index);
      const spot = e.target.dataset.spot;
      const musts = state.people[pi].musts;
      const idx = musts.indexOf(spot);
      if (idx >= 0) musts.splice(idx, 1); else musts.push(spot);
      e.target.classList.toggle('is-on');
      state.people = collectPeople();
      saveTrip();
    }
  });

  $('planBtn').addEventListener('click', async () => {
    state.people = collectPeople();
    ensureStops();
    const stops = state.stops.map(s => ({ cityKey: s.cityKey, days: s.days }));
    const maxHoursPerDay = Math.max(4, Math.min(12, Number($('hoursInput').value) || 8));
    $('fairSummary').textContent = '算法计算中…';
    setTimeout(async () => {
      const plan = solveMultiCityPlan({ stops, people: state.people, maxHoursPerDay });
      if (!plan) {
        $('fairSummary').textContent = '无法生成';
        $('fairCompare').innerHTML = '<div class="empty-state">至少需要一座目的地和一位同行者。</div>';
        return;
      }
      state.plan = plan;
      state.majority = solveMultiCityMajority({ stops, people: state.people, maxHoursPerDay });
      state.checkinRecords = {};
      state.ontripDay = 0;
      await saveTrip();
      renderCurrentPlan();
      renderOntrip();
      updateMemorySpotOptions();
    }, 30);
  });

  $('styleChips').addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const tag = btn.dataset.tag;
    const i = state.styles.indexOf(tag);
    if (i >= 0) state.styles.splice(i, 1);
    else if (state.styles.length < 3) state.styles.push(tag);
    renderStyleChips();
  });

  $('tasteChips').addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const tag = btn.dataset.tag;
    const i = state.tastes.indexOf(tag);
    if (i >= 0) state.tastes.splice(i, 1); else state.tastes.push(tag);
    renderTasteChips();
  });

  $('avoidChips').addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const tag = btn.dataset.tag;
    const i = state.avoidTags.indexOf(tag);
    if (i >= 0) state.avoidTags.splice(i, 1); else state.avoidTags.push(tag);
    renderAvoidChips();
  });

  $('addWardrobeBtn').addEventListener('click', async () => {
    const name = $('wardrobeName').value.trim();
    if (!name) { alert('请填写单品名称'); return; }
    const file = $('wardrobeImage').files[0];
    const item = {
      id: uid('cloth'),
      name,
      slot: $('wardrobeSlot').value,
      warmth: Number($('wardrobeWarmth').value) || 2,
      scene: $('wardrobeScene').value,
      styles: state.styles.length ? state.styles.slice(0, 2) : ['休闲'],
      color: '自定义',
      image: file ? await readFileAsDataURL(file) : null
    };
    await wardrobe.save(item);
    state.wardrobe.push(item);
    $('wardrobeName').value = '';
    $('wardrobeImage').value = '';
    renderWardrobeGrid();
  });

  $('wardrobeGrid').addEventListener('click', async e => {
    if (!e.target.classList.contains('remove-wardrobe')) return;
    const id = e.target.dataset.id;
    await wardrobe.remove(id);
    state.wardrobe = state.wardrobe.filter(item => item.id !== id);
    renderWardrobeGrid();
  });

  $('recommendBtn').addEventListener('click', runRecommend);

  // 打卡：点圆圈或「到此一游」都能切换
  const toggleCheckin = async id => {
    if (!id) return;
    if (isChecked(id)) {
      delete state.checkinRecords[id];
    } else {
      state.checkinRecords[id] = { done: true, cost: '', mood: '', note: '', at: new Date().toISOString() };
    }
    await saveTrip();
    renderOntrip();
  };

  $('checkinList').addEventListener('click', async e => {
    const hit = e.target.closest('[data-checkin]');
    if (hit) {
      await toggleCheckin(hit.dataset.checkin);
      return;
    }
    const mood = e.target.closest('.mood-chip');
    if (mood) {
      const id = mood.dataset.id;
      const rec = state.checkinRecords[id] || { done: true };
      rec.mood = rec.mood === mood.dataset.mood ? '' : mood.dataset.mood;
      state.checkinRecords[id] = rec;
      await saveTrip();
      renderCheckins();
    }
  });

  // 花费与备注在输入时保存，不打断打字
  $('checkinList').addEventListener('input', async e => {
    const el = e.target;
    const id = el.dataset.id;
    if (!id) return;
    if (!el.classList.contains('ci-cost') && !el.classList.contains('ci-note')) return;
    const rec = state.checkinRecords[id] || { done: true };
    if (el.classList.contains('ci-cost')) rec.cost = el.value;
    else rec.note = el.value;
    state.checkinRecords[id] = rec;
    clearTimeout(ontripSaveTimer);
    ontripSaveTimer = setTimeout(() => saveTrip(), 400);
    renderOntripStats();
  });

  $('nextStop').addEventListener('click', async e => {
    const hit = e.target.closest('[data-checkin]');
    if (hit) await toggleCheckin(hit.dataset.checkin);
  });

  $('dayTabs').addEventListener('click', async e => {
    const tab = e.target.closest('.day-tab');
    if (!tab) return;
    state.ontripDay = Number(tab.dataset.day) || 0;
    await saveTrip();
    renderDayTabs();
    renderNextStop();
    renderCheckins();
    renderTimeline();
  });

  $('addNoteBtn').addEventListener('click', async () => {
    const text = $('noteInput').value.trim();
    if (!text) return;
    const now = new Date();
    state.notes.push({
      id: uid('note'),
      text,
      clock: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      at: now.toISOString()
    });
    $('noteInput').value = '';
    await saveTrip();
    renderNotes();
  });

  $('noteInput').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      $('addNoteBtn').click();
    }
  });

  $('noteList').addEventListener('click', async e => {
    const del = e.target.closest('.note-del');
    if (!del) return;
    state.notes = state.notes.filter(n => n.id !== del.dataset.id);
    await saveTrip();
    renderNotes();
  });

  $('remainHours').addEventListener('input', () => {
    $('remainHoursValue').textContent = `${$('remainHours').value} 小时`;
  });

  $('replanBtn').addEventListener('click', runReplan);

  $('closeGuideBtn').addEventListener('click', () => {
    $('guideStrip').hidden = true;
  });

  $('addMemoryBtn').addEventListener('click', async () => {
    const files = [...$('memoryImage').files];
    if (!files.length) { alert('请先选择照片'); return; }
    const spotId = $('memorySpot').value;
    const spot = state.plan?.selected.find(s => s.id === spotId);
    for (const file of files) {
      const memory = {
        id: uid('mem'),
        tripId: state.currentTrip.id,
        image: await readFileAsDataURL(file),
        caption: $('memoryCaption').value.trim(),
        spotId,
        spotName: spot ? spot.name : '',
        date: $('memoryDate').value || new Date().toISOString().slice(0, 10)
      };
      await memories.save(memory);
      state.memories.push(memory);
    }
    $('memoryImage').value = '';
    $('memoryCaption').value = '';
    renderMemoryTimeline();
  });

  $('exportJournalBtn').addEventListener('click', renderJournal);
  $('closeJournalBtn').addEventListener('click', () => {
    $('journalPanel').style.display = 'none';
  });
}

// ---------- 启动 ----------
async function init() {
  try { await loadCustomCities(); } catch (err) { console.warn('自定义目的地加载失败', err); }
  renderCitySelect();
  renderStyleChips();
  renderTasteChips();
  renderAvoidChips();
  bindEvents();
  $('memoryDate').value = new Date().toISOString().slice(0, 10);
  $('remainHoursValue').textContent = `${$('remainHours').value} 小时`;
  await loadTrips();
  noteStorageMode();
}

// ---------- 存储降级提示 ----------
// 有些窗口（沙箱预览、无痕模式）会直接禁掉 IndexedDB，报
// "access to the Indexed Database API is denied in this context"。
// store.js 里已经自动降级到 localStorage / 内存，这里只负责把状态说清楚，
// 别让用户以为"保存失败"是自己的操作问题。
const STORAGE_LABEL = { indexeddb: 'IndexedDB', local: 'localStorage', memory: '仅本次会话' };

async function noteStorageMode() {
  let mode = 'unknown';
  try { mode = await storageMode(); } catch (err) { mode = 'unknown'; }
  document.documentElement.dataset.storage = mode;
  const tag = $('storageTag');
  if (!tag) return;
  tag.textContent = `存储 ${STORAGE_LABEL[mode] || mode}`;
  tag.title = mode === 'indexeddb'
    ? '记录存在浏览器的 IndexedDB 里，关掉页面也不会丢'
    : (mode === 'local'
      ? '这个环境禁用了 IndexedDB，已自动改用 localStorage，数据同样留在本机'
      : '这个环境禁用了网页存储，记录只在当前页面有效，刷新会清空');
  tag.classList.toggle('is-warn', mode === 'memory');
  if (mode === 'memory') showStorageBanner();
}

function showStorageBanner() {
  if (document.getElementById('storageBanner')) return;
  const target = /^https?:$/.test(location.protocol)
    ? `${location.origin}${location.pathname}`
    : 'http://127.0.0.1:8123/index.html';
  const bar = document.createElement('div');
  bar.id = 'storageBanner';
  bar.className = 'stale-banner storage-banner';
  bar.innerHTML = '<b>这个窗口不允许网页保存数据</b>：功能都能点，但刷新后会清空。'
    + '换成普通浏览器窗口打开 <code></code> 就能长期保存。'
    + '<div class="storage-banner-actions">'
    + '<button type="button" id="storageBannerOpen">在新窗口打开</button>'
    + '<button type="button" id="storageBannerClose" class="ghost">知道了</button>'
    + '</div>';
  bar.querySelector('code').textContent = target;
  document.body.appendChild(bar);

  bar.querySelector('#storageBannerClose').addEventListener('click', () => bar.remove());
  bar.querySelector('#storageBannerOpen').addEventListener('click', () => {
    // 沙箱 iframe 里弹窗可能被拦（返回 null）：那就把网址复制到剪贴板，让用户自己粘
    let win = null;
    try { win = window.open(target, '_blank', 'noopener'); } catch (err) { win = null; }
    if (win) return;
    if (navigator.clipboard) navigator.clipboard.writeText(target).catch(() => {});
    const tip = document.createElement('span');
    tip.className = 'storage-banner-tip';
    tip.textContent = '弹窗被拦了，网址已经复制，粘贴到浏览器地址栏即可';
    if (!bar.querySelector('.storage-banner-tip')) bar.appendChild(tip);
  });
}

// ---------- 版本自证 ----------
// 页脚显示构建时间：如果用户看到的不是这一次的构建时间，说明浏览器还在用旧缓存，
// 那么"改了没反应"就不是功能问题，按一次 Ctrl+F5 就好。
function renderBuildTag() {
  const el = $('buildTag');
  if (el && typeof BUILD_TAG !== 'undefined') el.textContent = `构建 ${BUILD_TAG}`;
  if (!/^https?:$/.test(location.protocol)) return;
  // 沙箱 iframe 里文档的 origin 是 "null"（注意 location.origin 仍会显示网址的源），
  // 这时候去 fetch 只会被 CORS 挡下来，控制台刷一屏红字
  if (typeof window.origin === 'string' && window.origin === 'null') return;
  fetch(location.pathname || 'index.html', { cache: 'no-store' })
    .then(r => r.text())
    .then(txt => {
      const tag = document.querySelector('script[src*="app.bundle.js"]');
      const curV = ((tag && tag.getAttribute('src')) || '').match(/v=([\w-]+)/);
      const diskV = txt.match(/app\.bundle\.js\?v=([\w-]+)/);
      if (curV && diskV && curV[1] !== diskV[1]) showStaleBanner();
    })
    .catch(() => { /* file:// 下读不到就跳过 */ });
}

function showStaleBanner() {
  if (document.getElementById('staleBanner')) return;
  const bar = document.createElement('div');
  bar.id = 'staleBanner';
  bar.className = 'stale-banner';
  bar.innerHTML = '<b>这个标签页用的是旧文件</b>：我刚改了代码。'
    + '<button type="button" id="staleReload">刷新到最新版</button>';
  document.body.appendChild(bar);
  bar.querySelector('#staleReload').addEventListener('click', () => location.reload());
}

init().then(() => {
  document.documentElement.dataset.boot = 'ok';
  renderBuildTag();
}).catch(err => {
  console.error('初始化失败', err);
  document.documentElement.dataset.boot = 'fail';
  $('fairCompare').innerHTML = `<div class="empty-state">初始化失败：${err.message}</div>`;
});
