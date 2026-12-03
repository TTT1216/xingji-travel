// 智能推荐：穿搭（气候 + 场景 + 风格 + 配色）与美食（口味倾向 + 类型 + 忌口）

import { CITIES, OUTFIT_ITEMS, CATEGORY_LABEL, SCENE_LABEL } from './data.js';

// 季节所需的温暖度基准
const SEASON_WARMTH = {
  spring: 2,
  summer: 0.5,
  autumn: 2.5,
  winter: 4.5
};

// 场景对风格标签的偏好
const SCENE_STYLE = {
  '湖畔漫步': ['文艺', '简约', '温柔'],
  '山林徒步': ['运动', '机能', '休闲'],
  '古街寻味': ['复古', '文艺', '休闲'],
  '文艺打卡': ['文艺', '街头', '温柔'],
  '熊猫萌趣': ['休闲', '运动', '简约'],
  '川西闲逛': ['休闲', '复古', '文艺'],
  '麻辣寻味': ['街头', '休闲'],
  '茶馆摆龙门阵': ['复古', '文艺', '简约'],
  '海岛骑行': ['运动', '海边', '休闲'],
  '文艺街巷': ['文艺', '海边', '简约'],
  '海滨日落': ['海边', '温柔', '文艺'],
  '闽南寻味': ['休闲', '街头', '简约'],
  // 扩展目的地场景
  '皇城中轴': ['复古', '简约', '文艺'],
  '胡同漫游': ['复古', '休闲', '文艺'],
  '艺术打卡': ['文艺', '街头', '简约'],
  '奥运夜景': ['运动', '休闲', '街头'],
  '古都寻迹': ['复古', '新中式', '简约'],
  '城墙骑行': ['运动', '休闲', '复古'],
  '夜市寻味': ['街头', '休闲', '简约'],
  '博物馆深度游': ['文艺', '简约', '通勤'],
  '民国建筑': ['复古', '文艺', '通勤'],
  '秦淮夜游': ['温柔', '文艺', '复古'],
  '博物院巡礼': ['文艺', '简约', '通勤'],
  '梧桐漫步': ['文艺', '温柔', '日系'],
  '园林寻幽': ['文艺', '新中式', '温柔'],
  '水巷慢行': ['文艺', '简约', '温柔'],
  '评曲听茶': ['新中式', '文艺', '简约'],
  '外滩夜色': ['文艺', '复古', '飒爽'],
  '梧桐漫游': ['文艺', '简约', '日系'],
  '博物馆日': ['文艺', '简约', '通勤'],
  '都市购物': ['街头', '简约', '美式'],
  '山城步道': ['运动', '休闲', '街头'],
  '夜景观景': ['街头', '飒爽', '文艺'],
  '轻轨穿楼': ['街头', '文艺', '休闲'],
  '早茶慢食': ['休闲', '简约', '通勤'],
  '骑楼漫步': ['复古', '文艺', '休闲'],
  '珠江夜游': ['温柔', '文艺', '飒爽'],
  '广府文化': ['复古', '文艺', '新中式'],
  '漓江泛舟': ['海边', '文艺', '温柔'],
  '梯田徒步': ['运动', '机能', '复古'],
  '古镇夜色': ['复古', '文艺', '街头'],
  '山水骑行': ['运动', '机能', '海边'],
  '海岛度假': ['海边', '度假', '温柔'],
  '免税购物': ['简约', '街头', '度假'],
  '雨林探秘': ['运动', '机能', '度假'],
  '山水徒步': ['运动', '机能', '文艺'],
  '文博打卡': ['文艺', '复古', '通勤'],
  '湘江夜景': ['街头', '飒爽', '温柔'],
  '古城闲逛': ['复古', '文艺', '休闲'],
  '雪山探秘': ['运动', '机能', '休闲'],
  '纳西寻味': ['街头', '复古', '休闲'],
  '古镇摄影': ['文艺', '复古', '温柔'],
  '海岸漫步': ['海边', '休闲', '温柔'],
  '老城建筑': ['复古', '文艺', '简约'],
  '啤酒寻味': ['街头', '休闲', '美式'],
  '山海徒步': ['运动', '机能', '海边']
};

// 城市气候修正：北方偏冷、华南与热带偏暖，用于微调穿搭的厚度需求
const CITY_WARMTH_ADJ = {
  hangzhou: 0, chengdu: 0.2, xiamen: -0.3,
  beijing: 0.5, xian: 0.3, nanjing: 0, suzhou: 0, shanghai: 0,
  chongqing: 0.2, guangzhou: -0.3, guilin: -0.1, sanya: -0.5,
  changsha: 0, lijiang: 0.3, qingdao: -0.1
};

// 场景名 → 场景类型（可与单品 scene 属性对应）
// 注意按优先级从上往下匹配，先命中"去哪"再命中"做什么"
const SCENE_RULES = [
  { type: 'hike', re: /徒步|爬山|登山|骑行|步道|探秘|探险|梯田|山城/ },
  { type: 'night', re: /夜|灯|星光|日落/ },
  { type: 'beach', re: /海|岛|沙滩|滩涂|海湾|度假/ },
  { type: 'indoor', re: /博物馆|博物院|文博|茶馆|寺|故居|纪念馆|艺术馆|礼堂/ },
  { type: 'photo', re: /拍照|摄影|打卡|建筑|古街|古城|古镇|古巷|城门|园林/ }
];

function sceneTypes(sceneName) {
  const hit = SCENE_RULES.filter(r => r.re.test(sceneName)).map(r => r.type);
  return hit.length ? hit : ['city'];
}

// 中性色与任何颜色都能搭，用于配色协调度计算
const NEUTRAL_COLORS = ['白', '米白', '米', '浅灰', '灰', '深灰', '黑', '卡其', '驼', '奶白', '藏青', '月白', '焦糖', '竹青', '碎花', '印花', '格纹'];

function colorHarmony(a, b) {
  if (!a || !b) return 6;
  if (NEUTRAL_COLORS.includes(a) || NEUTRAL_COLORS.includes(b)) return 9;
  if (a === b) return 8;
  return 5;
}

// 单品综合得分
// 上装/下装主要由风格决定（审美需求），外套/鞋履/配饰更多照顾气候与场景（功能需求）
const SLOT_WEIGHTS = {
  top: { warmth: 0.28, style: 0.58, scene: 0.14 },
  bottom: { warmth: 0.28, style: 0.58, scene: 0.14 },
  outer: { warmth: 0.30, style: 0.32, scene: 0.38 },
  shoes: { warmth: 0.30, style: 0.32, scene: 0.38 },
  accessory: { warmth: 0.25, style: 0.37, scene: 0.38 }
};

function scoreItem(item, ctx) {
  const { needWarmth, styleWeights, needScenes, pairColor, chosenStyles } = ctx;
  const slot = item.slot || ctx.slot;

  const warmthFit = Math.max(0, 10 - Math.abs(item.warmth - needWarmth) * 3.2);

  // 气候是硬约束：穿得太薄会冷、太厚会闷，先保证不难受再谈风格
  let climatePenalty = 0;
  if (item.warmth < needWarmth - 1.5) {
    climatePenalty = (needWarmth - 1.5 - item.warmth) * 6;
  } else if (item.warmth > needWarmth + 2) {
    climatePenalty = (item.warmth - needWarmth - 2) * 5;
  }

  const styles = item.style || item.styles || [];
  // 多标签叠加：同时命中主风格与场景风格的单品更贴合
  let styleHit = 0;
  styles.forEach(s => { styleHit += (styleWeights[s] || 0); });
  const styleFit = Math.min(10, styleHit * 7);

  const scenes = item.scene || [];
  const sceneHit = needScenes.filter(s => scenes.includes(s)).length;
  // 场景只分"能穿 / 合适 / 很合适"三档，避免场景一项压过风格
  const sceneFit = !scenes.length ? 6 : [5, 7.5, 9][Math.min(sceneHit, 2)];

  const w = SLOT_WEIGHTS[slot] || SLOT_WEIGHTS.top;
  let score = warmthFit * w.warmth + styleFit * w.style + sceneFit * w.scene - climatePenalty;

  // 与已选单品风格呼应：整套看起来像一个风格，而不是各买各的
  if (chosenStyles && chosenStyles.length) {
    const overlap = styles.filter(s => chosenStyles.includes(s)).length;
    score += Math.min(6, overlap * 3);
  }

  // 外套、鞋履、配饰额外看与上下装的颜色协调
  if (pairColor && ['outer', 'shoes', 'accessory'].includes(slot)) {
    score = score * 0.85 + colorHarmony(item.color, pairColor) * 1.5;
  }
  return score;
}

// 把用户勾选的风格转成权重：主风格 1.0，次风格依次递减
function buildStyleWeights(styles) {
  const list = styles.filter(Boolean);
  const weights = {};
  if (!list.length) return {};
  list.forEach((s, i) => {
    weights[s] = i === 0 ? 1 : Math.max(0.6, 0.85 - i * 0.12);
  });
  return weights;
}

// 生成穿搭推荐；若用户上传了衣橱单品则优先使用自有衣物
export function recommendOutfit({ cityKey, season, scenes, styles, wardrobe }) {
  const city = CITIES[cityKey];
  const needWarmth = SEASON_WARMTH[season] + (CITY_WARMTH_ADJ[cityKey] || 0);

  const chosenStyles = (styles || []).filter(Boolean);
  const styleWeights = buildStyleWeights(chosenStyles);

  // 场景风格票：前两个场景各贡献一份权重，用户选择再叠加
  const targetStyles = [...new Set([
    ...(SCENE_STYLE[scenes[0]] || ['休闲']),
    ...(SCENE_STYLE[scenes[1]] || []),
    ...chosenStyles
  ])];
  // 场景风格只作为补充票，权重低于用户主动选择的风格
  targetStyles.forEach(s => {
    if (!styleWeights[s]) styleWeights[s] = 0.45;
  });

  const needScenes = [...new Set([...sceneTypes(scenes[0] || ''), ...sceneTypes(scenes[1] || '')])];

  const slots = ['top', 'bottom', 'outer', 'shoes', 'accessory'];
  const slotLabel = { top: '上装', bottom: '下装', outer: '外套', shoes: '鞋履', accessory: '配饰' };
  const picked = {};
  const result = [];
  const pickedStyles = [];

  // 先定上装与下装，再依它们的配色与风格挑外套鞋履配饰
  const order = ['top', 'bottom', 'outer', 'shoes', 'accessory'];

  order.forEach(slot => {
    const pool = (wardrobe || []).filter(item => item.slot === slot);
    const ctx = { needWarmth, styleWeights, needScenes, pairColor: null, chosenStyles: pickedStyles.slice() };
    if (pairColorNeeded(slot)) {
      ctx.pairColor = picked.bottom ? picked.bottom.color : (picked.top ? picked.top.color : null);
    }

    let best;
    let source;

    if (pool.length) {
      const ranked = pool
        .map(item => ({
          item,
          score: scoreItem({
            warmth: Number(item.warmth) || needWarmth,
            styles: item.styles && item.styles.length ? item.styles : targetStyles.slice(0, 2),
            scene: item.scene || needScenes,
            color: item.color,
            slot
          }, ctx)
        }))
        .sort((a, b) => b.score - a.score);
      best = {
        name: ranked[0].item.name,
        color: ranked[0].item.color,
        warmth: ranked[0].item.warmth,
        style: ranked[0].item.styles || [],
        scene: ranked[0].item.scene || [],
        image: ranked[0].item.image
      };
      source = '我的衣橱';
    } else {
      const ranked = OUTFIT_ITEMS[slot]
        .map(item => ({ item, score: scoreItem({ ...item, slot }, ctx) }))
        .sort((a, b) => b.score - a.score);
      best = { ...ranked[0].item, image: null };
      source = '建议添置';
    }

    picked[slot] = best;
    (best.style || []).forEach(s => { if (!pickedStyles.includes(s)) pickedStyles.push(s); });
    result.push({
      slot,
      slotLabel: slotLabel[slot],
      name: best.name,
      color: best.color,
      source,
      image: best.image || null,
      styles: best.style || []
    });
  });

  // 搭配说明：把打分依据翻译成人话
  const notes = buildOutfitNotes({ needWarmth, season, styleWeights, needScenes, picked, cityKey });
  const sceneText = needScenes.map(s => SCENE_LABEL[s] || s).join(' / ');

  return {
    items: result,
    climate: city.climate[season],
    targetStyles,
    needWarmth,
    sceneTypes: needScenes,
    sceneText,
    notes
  };
}

function pairColorNeeded(slot) {
  return ['outer', 'shoes', 'accessory'].includes(slot);
}

function buildOutfitNotes({ needWarmth, season, styleWeights, needScenes, picked, cityKey }) {
  const notes = [];

  const mainStyle = Object.entries(styleWeights).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (mainStyle) {
    notes.push(`整体按「${mainStyle}」为主调搭配，其余单品向这个风格靠拢。`);
  }

  if (needWarmth >= 4) {
    notes.push('目标气温偏低，已按"洋葱式"三层配置：内搭保暖 + 外套挡风，室内脱外套也不尬。');
  } else if (needWarmth <= 1) {
    notes.push('气温偏高，选了透气轻薄的面料，重点在防晒与通风，别穿深色吸热。');
  } else {
    notes.push('温度适中，单层加一件薄外套即可，早晚温差靠外套调节。');
  }

  if (needScenes.includes('hike')) {
    const shoesOk = (picked.shoes?.scene || []).includes('hike');
    if (shoesOk) {
      notes.push('行程含徒步或长时间步行，鞋履优先缓震与防滑，避免新鞋磨脚。');
    } else {
      notes.push(`你选的风格更偏向「${picked.shoes?.name || '平底鞋'}」，但行程有徒步段——建议另备一双运动鞋，到山路再换。`);
    }
  }
  if (needScenes.includes('photo')) {
    notes.push('有拍照场景，配色控制在三个主色以内，画面更干净；亮色配饰可以点睛。');
  }
  if (needScenes.includes('beach')) {
    notes.push('海边风大湿度高，浅色速干材质比棉质更合适，记得带防晒与遮阳。');
  }
  if (needScenes.includes('indoor')) {
    notes.push('会进博物馆、寺庙等室内场馆，外套最好可脱下并方便携带。');
  }

  if (picked.outer && picked.bottom && picked.bottom.color) {
    const h = colorHarmony(picked.outer.color, picked.bottom.color);
    if (h >= 9) {
      notes.push(`外套「${picked.outer.name}」与下装「${picked.bottom.name}」同属中性色系，容错率高、不容易出错。`);
    }
  }

  return notes;
}

// ---------------- 美食推荐 ----------------

// 口味倾向 → 数据标签映射
export const TASTE_GROUPS = [
  {
    id: 'flavor',
    label: '口味倾向',
    hint: '可多选，选得越多推荐越分散',
    options: [
      { tag: '麻辣重口', targets: ['麻辣', '甜辣', '酸辣'], desc: '无辣不欢' },
      { tag: '咸鲜家常', targets: ['咸鲜', '鲜', '鲜香'], desc: '鲜味打底' },
      { tag: '清淡爽口', targets: ['清淡', '清爽', '凉菜'], desc: '少油少盐' },
      { tag: '酸甜开胃', targets: ['酸甜', '甜'], desc: '解腻开胃' },
      { tag: '浓油酱香', targets: ['浓油赤酱'], desc: '重酱下饭' },
      { tag: '甜口甜品', targets: ['甜', '甜品'], desc: '收尾来一口' }
    ]
  },
  {
    id: 'kind',
    label: '想吃类型',
    hint: '决定推荐里主食、小吃、硬菜的搭配比例',
    options: [
      { tag: '小吃', targets: ['小吃'], desc: '边走边吃' },
      { tag: '主食', targets: ['主食', '面食', '早点'], desc: '吃得饱' },
      { tag: '硬菜', targets: ['荤'], desc: '正经一顿' },
      { tag: '凉菜', targets: ['凉菜'], desc: '开胃小碟' },
      { tag: '甜品饮品', targets: ['甜品', '饮品'], desc: '甜口收尾' }
    ]
  }
];

// 忌口：命中即排除
export const DIET_AVOID = [
  { tag: '不吃辣', excludes: ['麻辣', '甜辣', '酸辣'] },
  { tag: '不吃甜', excludes: ['甜', '甜品', '酸甜'] },
  { tag: '不吃荤', excludes: ['荤'] },
  { tag: '不吃生冷', excludes: ['凉菜'] }
];

// 把用户勾选的口味倾向展开成具体标签集合
function expandTastes(tasteTags) {
  const expanded = new Set();
  TASTE_GROUPS.forEach(group => {
    group.options.forEach(opt => {
      if (tasteTags.includes(opt.tag)) opt.targets.forEach(t => expanded.add(t));
    });
  });
  // 兼容直接传入原始标签的情况
  tasteTags.forEach(t => expanded.add(t));
  return expanded;
}

function expandAvoids(avoidTags) {
  const set = new Set();
  (avoidTags || []).forEach(tag => {
    const hit = DIET_AVOID.find(a => a.tag === tag);
    if (hit) hit.excludes.forEach(t => set.add(t));
  });
  return set;
}

// 美食推荐：口味匹配 + 类型多样性 + 忌口过滤
export function recommendFood({ cityKey, tasteTags, avoidTags, scenes }) {
  const city = CITIES[cityKey];
  const wanted = expandTastes(tasteTags || []);
  const avoided = expandAvoids(avoidTags);

  const scored = city.foods
    .filter(food => !food.tags.some(t => avoided.has(t)))
    .map(food => {
      const hitTags = food.tags.filter(t => wanted.has(t));
      const tasteScore = wanted.size ? (hitTags.length / Math.min(food.tags.length, 3)) * 60 : 30;
      // 地方特色：本地主食小吃类给一点基础分
      const localBonus = food.tags.some(t => ['小吃', '主食', '荤'].includes(t)) ? 8 : 0;
      // 市井寻味场景加成
      const sceneBonus = (scenes || []).some(s => s.includes('寻味')) ? 6 : 0;
      return { ...food, score: Math.round(tasteScore + localBonus + sceneBonus), hitTags };
    })
    .sort((a, b) => b.score - a.score);

  // 多样性修正：同类标签最多占两道，避免四条全是主食
  const picked = [];
  const kindCount = {};
  for (const food of scored) {
    const primary = food.tags.find(t => ['主食', '小吃', '荤', '凉菜', '甜品', '面食', '早点', '汤羹', '饮品'].includes(t)) || food.tags[0];
    if ((kindCount[primary] || 0) >= 2 && picked.length < 4) continue;
    kindCount[primary] = (kindCount[primary] || 0) + 1;
    picked.push({ ...food, kind: primary });
    if (picked.length === 4) break;
  }
  // 同类太多导致不足 4 条时，按分数补齐
  if (picked.length < 4) {
    const taken = new Set(picked.map(p => p.name));
    scored.forEach(food => {
      if (picked.length < 4 && !taken.has(food.name)) picked.push({ ...food, kind: food.tags[0] });
    });
  }
  if (!picked.length) picked.push(...scored.slice(0, 4));

  return {
    items: picked.map(item => ({
      ...item,
      reason: buildFoodReason(item, wanted)
    })),
    cityName: city.name,
    tasteTags,
    avoided: [...avoided],
    // 忌口太多导致可选菜很少时，前端给个提示
    sparse: scored.length < 4,
    available: scored.length
  };
}

function buildFoodReason(food, wanted) {
  const hits = food.tags.filter(t => wanted.has(t));
  if (hits.length) return `命中你选的「${hits.join('、')}」`;
  if (food.tags.includes('小吃')) return '当地市井小吃，最有烟火气';
  if (food.tags.includes('荤')) return '本地招牌硬菜，值得正经点一次';
  if (food.tags.includes('主食')) return '本地人的日常主食，管饱';
  return '地方特色，来都来了尝尝';
}

// 计算景点在各人偏好下的"兼顾度"，用于手账中的说明
export function explainSpotForPeople(spot, people) {
  return people.map(person => ({
    name: person.name,
    score: Math.min(100, (person.interests[spot.cat] || 0) * 7 + (person.musts.includes(spot.id) ? 25 : 0)),
    label: CATEGORY_LABEL[spot.cat]
  }));
}
