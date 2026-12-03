// 攻略文本智能提取：从粘贴的游记中识别景点与美食候选，生成自定义目的地草稿
// 纯前端规则引擎：中文命名模式 + 边界识别 + 停用词过滤 + 类别推断，无需后端与 API Key

const SUFFIXES = {
  nature: ['森林', '草原', '湿地', '瀑布', '温泉', '峡谷', '天池', '竹林', '茶园', '山峰', '海岸', '山', '湖', '海', '岛', '湾', '滩', '溪', '江', '河', '峰', '谷', '峡', '洞', '泉', '堤'],
  culture: ['博物馆', '美术馆', '纪念馆', '艺术馆', '书院', '故居', '古镇', '古城', '园林', '寺庙', '教堂', '老街', '村', '镇', '街', '巷', '寺', '庙', '塔', '楼', '阁', '亭', '园', '苑', '门', '城'],
  history: ['遗址', '宫殿', '王府', '城墙', '石窟', '陵墓', '古城墙', '碑林', '古桥'],
  food: ['夜市', '小吃街', '美食街', '菜市场', '大排档', '茶馆', '餐馆'],
  shopping: ['商圈', '步行街', '商场', '购物街', '免税店', '银泰', '广场'],
  photo: ['观景台', '艺术区', '轻轨站', '索道', '码头', '灯塔', '公园', '大桥', '天桥', '拍照地'],
  night: ['不夜城', '酒吧街', '灯光秀', '夜游', '剧院']
};

const FOOD_SUFFIXES = ['乳扇', '饵丝', '饵块', '糍粑', '凉糕', '米糕', '桃酥', '蛋挞', '蜜饯', '牛肉干', '火锅', '烤肉', '奶茶', '米线', '冰粉', '凉粉', '豆腐', '粽子', '馒头', '烧饼', '油条', '豆浆', '糖水', '双皮奶', '螺蛳粉', '臭豆腐', '小笼包', '生煎', '锅贴', '馄饨', '抄手', '水饺', '饺子', '虾仁', '包子', '面条', '拉面', '拌面', '炒饭', '盖饭', '排骨', '烤鱼', '串串', '烧烤', '香肠', '粉', '面', '饼', '糕', '包', '饺', '汤', '粥', '饭', '馍', '菜', '鸡', '鸭', '鱼', '虾', '蟹'];

// 向前扩展时遇到这些字就停止，避免把"傍晚逛河""绕湖"这类词误当成地名
const BOUNDARY = new Set('了着过往在去来和与及等也都还很太最超从向对把被给让这那其此该每各逛看爬吃坐喝玩拍打绕沿建参推建然后午晚早我你他她它们家个条道座处片场次天日时号点分下上'.split(''));

const SPLITTER = /[，。、；：！？\n\r,;:!?（）()「」《》【】\[\]"'“”]+/;

function allSuffixes(cat) {
  return SUFFIXES[cat].slice().sort((a, b) => b.length - a.length);
}

// 从后缀位置向前扩展专名，遇到虚词/动词即停
function wordBefore(segment, idx, suffixLen, maxLen) {
  let start = idx;
  while (start > 0 && idx - start < maxLen - suffixLen) {
    const prev = segment[start - 1];
    if (!/[\u4e00-\u9fa5]/.test(prev)) break;
    if (BOUNDARY.has(prev)) break;
    // 两字虚词整体判断
    if (start >= 2 && /^(推荐|建议|打卡|拍照|附近|到了|去了|然后|接着)$/.test(segment.slice(start - 2, start))) break;
    start--;
  }
  return segment.slice(start, idx + suffixLen);
}

function findWords(segment, suffixes, maxLen = 10) {
  const found = [];
  const sorted = suffixes.slice().sort((a, b) => b.length - a.length);
  for (const suffix of sorted) {
    let from = 0;
    while (from < segment.length) {
      const idx = segment.indexOf(suffix, from);
      if (idx < 0) break;
      const word = wordBefore(segment, idx, suffix.length, maxLen);
      if (word.length >= 2 && word.length <= maxLen) found.push({ word, suffix });
      from = idx + suffix.length;
    }
  }
  return found;
}

export function guessCategory(word) {
  for (const cat of ['history', 'nature', 'culture', 'food', 'shopping', 'photo', 'night']) {
    if (allSuffixes(cat).some(s => word.endsWith(s))) return cat;
  }
  return 'culture';
}

export const CAT_HOURS = { nature: 3, culture: 2, history: 2, food: 2, shopping: 2, photo: 1.5, night: 2 };

// 用名称字符散列推断示意图坐标，保证同一景点位置稳定
export function guessPosition(word) {
  let h = 0;
  for (let i = 0; i < word.length; i++) h = (h * 31 + word.charCodeAt(i)) >>> 0;
  return { x: 12 + (h % 76), y: 16 + (Math.floor(h / 76) % 68) };
}

function guessFoodTags(name) {
  const tags = [];
  if (/辣|麻|香辣|红油/.test(name)) tags.push('麻辣');
  if (/甜|糖|蜜|奶|冰/.test(name)) tags.push('甜');
  if (/清淡|清汤|原味/.test(name)) tags.push('清淡');
  if (/鲜|生腌|刺身/.test(name)) tags.push('鲜');
  if (/面|粉|米线|馍|饼|饭|粽|馒头|粥/.test(name)) tags.push('主食');
  if (/肉|鸡|鸭|鱼|虾|蟹|羊|牛|排骨|烧烤|火锅/.test(name)) tags.push('荤');
  if (!tags.length) tags.push('小吃');
  return tags;
}

// 长词优先去重：若候选 A 包含候选 B，保留 A
function dedupe(map) {
  const words = [...map.keys()].sort((a, b) => b.length - a.length);
  const kept = [];
  for (const w of words) {
    if (kept.some(k => k.includes(w))) continue;
    kept.push(w);
  }
  return kept;
}

/**
 * 从游记文本中提取景点与美食候选
 * @param {string} text 粘贴的攻略/游记
 * @returns {{spots: Array, foods: Array, sentences: number}}
 */
export function extractFromText(text) {
  if (!text || !text.trim()) return { spots: [], foods: [], sentences: 0 };

  const segments = text.split(SPLITTER).map(s => s.trim()).filter(s => s.length >= 2);
  const spotCounts = new Map();
  const foodCounts = new Map();

  for (const seg of segments) {
    for (const cat of Object.keys(SUFFIXES)) {
      for (const hit of findWords(seg, allSuffixes(cat))) {
        const catOfWord = guessCategory(hit.word);
        const prev = spotCounts.get(hit.word) || { name: hit.word, cat: catOfWord, count: 0 };
        prev.count++;
        spotCounts.set(hit.word, prev);
      }
    }
    for (const hit of findWords(seg, FOOD_SUFFIXES)) {
      const prev = foodCounts.get(hit.word) || { name: hit.word, count: 0 };
      prev.count++;
      foodCounts.set(hit.word, prev);
    }
  }

  const spots = dedupe(spotCounts)
    .map(name => spotCounts.get(name))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh'))
    .map(item => {
      const { x, y } = guessPosition(item.name);
      return {
        name: item.name,
        cat: item.cat,
        hours: CAT_HOURS[item.cat],
        x, y,
        desc: `从攻略文本识别，提及 ${item.count} 次 · 建议补充游玩亮点`,
        hits: item.count
      };
    });

  const foods = dedupe(foodCounts)
    .map(name => foodCounts.get(name))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh'))
    .map(item => ({
      name: item.name,
      tags: guessFoodTags(item.name),
      desc: `从攻略文本识别，提及 ${item.count} 次 · 建议补充口味描述`,
      price: '¥15-40',
      hits: item.count
    }));

  return { spots, foods, sentences: segments.length };
}

// 按区域给出合理的默认气候文案，供新建目的地一键填充
export function guessClimate(region) {
  const templates = {
    '华东': { spring: '温暖湿润 12-23℃', summer: '炎热多雨 26-35℃', autumn: '干爽舒适 15-26℃', winter: '湿冷 1-9℃' },
    '华北': { spring: '干燥多风 8-22℃', summer: '炎热多雨 24-35℃', autumn: '天高气爽 10-24℃', winter: '寒冷干燥 -8-3℃' },
    '华南': { spring: '温暖潮湿 16-25℃', summer: '炎热多雨 27-36℃', autumn: '干爽温暖 20-29℃', winter: '温和 10-19℃' },
    '西南': { spring: '温暖湿润 12-24℃', summer: '闷热多雨 24-34℃', autumn: '凉爽湿润 15-25℃', winter: '阴冷少雪 3-11℃' },
    '西北': { spring: '干燥多风 8-22℃', summer: '炎热干燥 25-37℃', autumn: '凉爽干燥 10-24℃', winter: '寒冷少雪 -8-4℃' },
    '华中': { spring: '温暖多雨 12-24℃', summer: '酷热 26-38℃', autumn: '干爽 15-27℃', winter: '湿冷 2-10℃' }
  };
  return templates[region] || templates['华东'];
}
