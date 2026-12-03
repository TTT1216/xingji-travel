// 公平协商行程规划：多目标优化 + 最大最小公平准则
// 核心思想：不只追求总满意度最高，而是让同行者中"最不满意的人"尽可能满意

import { CITIES } from './data.js';

// 遗传算法参数
const POP_SIZE = 100;
const GENERATIONS = 60;
const MUTATION_RATE = 0.15;
const ELITES = 5;

function mulberry32(seed) {
  return function () {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// 单个同行者对某个景点的满意度 0-100
function personSpotScore(person, spot) {
  const interest = person.interests[spot.cat] || 0; // 0-10
  const mustBonus = person.musts.includes(spot.id) ? 25 : 0;
  return Math.min(100, interest * 7 + mustBonus);
}

// 评估一个行程方案对所有同行者的公平性与总满意度
export function evaluatePlan(selected, people, city) {
  const satisfactions = people.map(person => {
    if (!selected.length) return 0;
    const scores = selected.map(spot => personSpotScore(person, spot));
    const base = scores.reduce((a, b) => a + b, 0) / scores.length;
    // 必去点被满足的比例，额外加权
    const mustHit = person.musts.filter(id => selected.some(s => s.id === id)).length;
    const mustRatio = person.musts.length ? mustHit / person.musts.length : 1;
    return Math.round(base * 0.7 + mustRatio * 30);
  });

  const totalHours = selected.reduce((s, spot) => s + spot.hours, 0);
  const minSat = Math.min(...satisfactions);
  const avgSat = satisfactions.reduce((a, b) => a + b, 0) / satisfactions.length;
  const spread = Math.max(...satisfactions) - minSat;

  return {
    satisfactions,
    minSat,
    avgSat: Math.round(avgSat),
    spread,
    totalHours: Math.round(totalHours * 10) / 10,
    // 适应度：最不满意者优先，其次是平均，惩罚差距过大
    fitness: Math.round(minSat * 0.6 + avgSat * 0.4 - spread * 0.15)
  };
}

// 按位置就近排序（最近邻法），让路线更顺
export function orderByProximity(spots) {
  if (spots.length <= 1) return spots.slice();
  const remaining = spots.slice();
  const ordered = [remaining.shift()];
  while (remaining.length) {
    const last = ordered[ordered.length - 1];
    let bestIdx = 0;
    let bestDist = Infinity;
    remaining.forEach((spot, i) => {
      const dist = Math.hypot(spot.x - last.x, spot.y - last.y);
      if (dist < bestDist) { bestDist = dist; bestIdx = i; }
    });
    ordered.push(remaining.splice(bestIdx, 1)[0]);
  }
  return ordered;
}

// ---------- 多目的地（行程链） ----------
// 一段旅程可以串起多座城市：每座城市分到若干天，
// 规划时既要满足"每座城都排得进去"，也要让所有人对整趟行程满意。

// 跨城交通按"城市群"分档估算，而不是一律 3 小时：
// 广州到顺德坐城际不到 1 小时，一刀切扣 3 小时会白白吃掉半天。
const TRANSFER_SHORT = 1;        // 同城群：城际/地铁半小时级
const TRANSFER_SAME_REGION = 2.5; // 同区域：省内高铁 + 往返车站
const TRANSFER_CROSS_REGION = 3.5; // 跨区域：航班/长途高铁 + 往返机场车站

// 明确属于"同城群"的城市对（无向，键按字母序拼接）
const SHORT_LEG_PAIRS = new Set([
  ['guangzhou', 'shunde'], ['guangzhou', 'shenzhen'], ['guangzhou', 'foshan'],
  ['shanghai', 'suzhou'], ['suzhou', 'hangzhou'], ['shanghai', 'hangzhou'],
  ['nanjing', 'suzhou'], ['chengdu', 'chongqing'], ['xian', 'xianyang']
].map(pair => pair.slice().sort().join('|')));

// 两座城市之间要花多少小时在交通上（首城为 0）
export function transferHoursBetween(fromKey, toKey) {
  if (!fromKey || !toKey || fromKey === toKey) return 0;
  if (SHORT_LEG_PAIRS.has([fromKey, toKey].sort().join('|'))) return TRANSFER_SHORT;
  const from = CITIES[fromKey], to = CITIES[toKey];
  if (!from || !to) return TRANSFER_SAME_REGION;
  return from.region === to.region ? TRANSFER_SAME_REGION : TRANSFER_CROSS_REGION;
}

// 整条行程链的交通总耗时
export function totalTransferHours(stops) {
  const list = Array.isArray(stops) ? stops : [];
  return list.reduce((sum, stop, i) => (i === 0 ? 0 : sum + transferHoursBetween(list[i - 1].cityKey, stop.cityKey)), 0);
}

// 规整目的地链：过滤无效项，天数钳制在 1-7 天
// 一趟旅程最多连几座城。这个上限必须只有一处定义：
// 之前界面上限改到 8、这里却还硬编码 slice(0, 5)，第 6 座城一保存就被静默截掉，
// 界面还提示"已加入行程" —— 用户看到的就是"怎么加都加不进去"。
export const MAX_STOPS = 8;

export function normalizeStops(stops) {
  const list = (Array.isArray(stops) ? stops : [])
    .filter(s => s && CITIES[s.cityKey])
    .map(s => ({ cityKey: s.cityKey, days: Math.max(1, Math.min(7, Math.round(Number(s.days) || 1))) }));
  return list.length ? list.slice(0, MAX_STOPS) : [];
}

// 把景点按所属城市排好，城市之间不比较坐标（跨城直线距离没有意义）
export function orderSpotsByCity(spots) {
  const groups = new Map();
  (spots || []).forEach(spot => {
    const key = spot.cityKey || '_';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(spot);
  });
  const out = [];
  groups.forEach(list => { out.push(...orderByProximity(list)); });
  return out;
}

// 把若干天分配到各城市：先按天数均分，再把余数补给靠前的城市
export function splitDays(totalDays, count) {
  const n = Math.max(1, count);
  const total = Math.max(n, Math.round(Number(totalDays) || n));
  const base = Math.floor(total / n);
  const rest = total - base * n;
  return Array.from({ length: n }, (_, i) => base + (i < rest ? 1 : 0));
}

// 城市还没录入景点时的占位条目：只在本次规划里生效，不写进数据层。
// "先建城、后补景点"是正常用法（想加的是任意一座城市，未必查得到景点清单），
// 这里给它几条自由活动，保证行程、路线图和穿搭都能算出来，而不是直接报错。
function freePlaySpots(city, days) {
  const d = Math.max(1, Number(days) || 2);
  const base = [
    { name: '自由活动 · 老城街区', cat: 'culture', hours: 2.5 },
    { name: '自由活动 · 在地小馆', cat: 'food', hours: 2 },
    { name: '自由活动 · 街头随拍', cat: 'photo', hours: 1.5 },
    { name: '自由活动 · 近郊走走', cat: 'nature', hours: 3 }
  ];
  const take = Math.min(base.length, Math.max(2, Math.round(d) + 1));
  return base.slice(0, take).map((s, i) => ({
    id: `free-${city.key}-${i}`,
    name: s.name,
    cat: s.cat,
    hours: s.hours,
    x: 22 + i * 18,
    y: 34 + (i % 2) * 28,
    desc: `${city.name}还没有录入具体景点，先按自由活动安排；可以在「管理已建的目的地」里补上真实景点`,
    free: true
  }));
}

// 构建每座城市的"可用景点块"：天数决定时长上限与最少/最多景点数
function buildBlocks(stops, maxHoursPerDay) {
  return stops.map((stop, ci) => {
    const city = CITIES[stop.cityKey];
    const transfer = ci > 0 ? transferHoursBetween(stops[ci - 1].cityKey, stop.cityKey) : 0;
    const capHours = Math.max(3, stop.days * maxHoursPerDay - transfer);
    const rawSpots = city.spots.length ? city.spots : freePlaySpots(city, stop.days);
    const spots = rawSpots.map(s => ({
      ...s, cityKey: stop.cityKey, cityName: city.name, cityIndex: ci
    }));
    const n = spots.length;
    // 自定义城市的景点可能只有三四个，这时"下限"不能超过池子里能凑出的总时长
    const poolHours = spots.reduce((s, x) => s + (Number(x.hours) || 2), 0);
    const minCount = Math.min(n, Math.max(1, Math.min(3, Math.round(stop.days * 1.5))));
    const maxCount = Math.min(n, Math.max(minCount, Math.round(capHours / 1.6)));
    return {
      ci, cityKey: stop.cityKey, cityName: city.name, days: stop.days,
      transfer, capHours, spots, n, minCount, maxCount, poolHours
    };
  });
}

// 多数决的排序分：平均兴趣 + "有多少人也标了必去"的群众票
function majorityScore(spot, people) {
  const avg = people.reduce((s, p) => s + (p.interests[spot.cat] || 0), 0) / people.length;
  const votes = people.filter(p => Array.isArray(p.musts) && p.musts.includes(spot.id)).length;
  return avg + votes * 1.2;
}

function groupByDay(blocks, selectedByBlock) {
  const dayGroups = [];
  const dayMeta = [];
  blocks.forEach((block, bi) => {
    const startIdx = dayGroups.length;
    for (let d = 0; d < block.days; d++) {
      dayGroups.push([]);
      dayMeta.push({ cityKey: block.cityKey, cityName: block.cityName, cityIndex: block.ci, dayInCity: d + 1 });
    }
    const hoursArr = new Array(block.days).fill(0);
    (selectedByBlock[bi] || []).forEach(spot => {
      let target = 0;
      for (let d = 1; d < block.days; d++) if (hoursArr[d] < hoursArr[target]) target = d;
      dayGroups[startIdx + target].push(spot);
      hoursArr[target] += spot.hours;
    });
    // 每天内部再按就近顺序整理
    for (let d = 0; d < block.days; d++) {
      dayGroups[startIdx + d] = orderByProximity(dayGroups[startIdx + d]);
    }
  });
  return { dayGroups, dayMeta };
}

// 多城公平规划：遗传算法在"整趟行程"上搜索
export function solveMultiCityPlan({ stops, people, maxHoursPerDay = 8 }) {
  const list = normalizeStops(stops);
  if (!list.length || !people.length) return null;
  const blocks = buildBlocks(list, maxHoursPerDay);
  const offsets = [];
  let totalN = 0;
  blocks.forEach(b => { offsets.push(totalN); totalN += b.n; });

  const totalBudget = list.reduce((s, stop) => s + stop.days * maxHoursPerDay, 0)
    - totalTransferHours(list);

  const rng = mulberry32(20261207 + list.length * 7 + people.length + totalN);
  const POP = 90, GEN = 55, ELITE = 5, MUT = 0.14;

  function blockSelection(genes, bi) {
    const b = blocks[bi];
    return b.spots.filter((_, i) => genes[offsets[bi] + i] === 1);
  }

  function randomGenes() {
    const genes = new Uint8Array(totalN);
    blocks.forEach((b, bi) => {
      const count = b.minCount + Math.floor(rng() * (b.maxCount - b.minCount + 1));
      const idx = [...Array(b.n).keys()].sort(() => rng() - 0.5).slice(0, count);
      idx.forEach(i => { genes[offsets[bi] + i] = 1; });
    });
    return genes;
  }

  // 用"多数决"的结果作为初始个体：公平方案至少不会比它差
  function greedyGenes() {
    const genes = new Uint8Array(totalN);
    blocks.forEach((b, bi) => {
      const ranked = [...Array(b.n).keys()].sort((x, y) => majorityScore(b.spots[y], people) - majorityScore(b.spots[x], people));
      let hours = 0, count = 0;
      for (const idx of ranked) {
        if (count >= b.maxCount) break;
        if (hours + b.spots[idx].hours > b.capHours) continue;
        genes[offsets[bi] + idx] = 1;
        hours += b.spots[idx].hours;
        count++;
      }
    });
    return genes;
  }

  function evaluateGenes(genes) {
    const all = [];
    for (let bi = 0; bi < blocks.length; bi++) {
      const b = blocks[bi];
      const sel = blockSelection(genes, bi);
      if (sel.length < b.minCount || sel.length > b.maxCount) return { fitness: -1000 };
      const hours = sel.reduce((s, x) => s + x.hours, 0);
      if (hours > b.capHours + 0.5) return { fitness: -1000 };
      // 每座城至少要玩够"每天 4.5 小时"，否则等于白跑一趟；
      // 但自定义城市可能一共只有三四个景点，下限不能高于池子里真实存在的总时长
      const minHours = Math.min(b.capHours, b.days * 4.5, b.poolHours);
      if (hours < minHours - 0.5) return { fitness: -1000 };
      all.push(...sel);
    }
    return evaluatePlan(all, people, null);
  }

  let population = Array.from({ length: POP }, randomGenes);
  population[0] = greedyGenes();
  let scored = population.map(genes => ({ genes, result: evaluateGenes(genes) }));
  const convergence = [];

  for (let gen = 0; gen < GEN; gen++) {
    scored.sort((a, b) => b.result.fitness - a.result.fitness);
    convergence.push({
      generation: gen + 1,
      best: Math.round(scored[0].result.fitness),
      avg: Math.round(scored.reduce((s, it) => s + Math.max(it.result.fitness, 0), 0) / POP)
    });

    const next = [];
    for (let i = 0; i < ELITE; i++) next.push(scored[i].genes.slice());
    while (next.length < POP) {
      const pick = () => {
        const tour = Array.from({ length: 3 }, () => scored[Math.floor(rng() * POP)]);
        tour.sort((a, b) => b.result.fitness - a.result.fitness);
        return tour[0].genes;
      };
      const a = pick(), b = pick();
      const child = new Uint8Array(totalN);
      for (let j = 0; j < totalN; j++) {
        child[j] = rng() < 0.5 ? a[j] : b[j];
        if (rng() < MUT) child[j] = child[j] ? 0 : 1;
      }
      next.push(child);
    }
    population = next;
    scored = population.map(genes => ({ genes, result: evaluateGenes(genes) }));
  }

  scored.sort((a, b) => b.result.fitness - a.result.fitness);

  // 收官：单点翻转的局部搜索，保证不会停在"再换一个点就更好"的状态
  let bestGenes = scored[0].genes.slice();
  let bestResult = scored[0].result;
  for (let round = 0; round < 30; round++) {
    let improved = false;
    for (let i = 0; i < totalN; i++) {
      const cand = bestGenes.slice();
      cand[i] = cand[i] ? 0 : 1;
      const res = evaluateGenes(cand);
      if (res.fitness > bestResult.fitness) {
        bestGenes = cand;
        bestResult = res;
        improved = true;
      }
    }
    if (!improved) break;
  }

  // 兜底：若所有个体都被硬约束判死（自定义城市景点太少、总时长凑不满下限等），
  // 早期版本会返回一个只有 fitness 的空壳对象，界面上就是"最低满意度 undefined"。
  // 这里退化为"每城按容量尽量塞"，保证结果永远带完整的评估数据。
  if (typeof bestResult.minSat !== 'number') {
    const genes = new Uint8Array(totalN);
    blocks.forEach(b => {
      const sorted = b.spots.slice().sort((x, y) => x.hours - y.hours);
      let hours = 0;
      sorted.forEach(s => {
        if (hours > 0 && hours + s.hours > b.capHours) return;
        genes[offsets[b.ci] + b.spots.indexOf(s)] = 1;
        hours += s.hours;
      });
    });
    bestGenes = genes;
    bestResult = evaluatePlan(
      blocks.flatMap(b => b.spots.filter((_, i) => genes[offsets[b.ci] + i] === 1)),
      people, null
    );
    bestResult.fallback = true;
  }

  const winner = { genes: bestGenes, result: bestResult };
  const selectedByBlock = blocks.map((_, bi) => orderByProximity(blockSelection(winner.genes, bi)));
  const { dayGroups, dayMeta } = groupByDay(blocks, selectedByBlock);

  const cityPlans = blocks.map((b, bi) => ({
    cityKey: b.cityKey,
    cityName: b.cityName,
    days: b.days,
    spots: selectedByBlock[bi],
    hours: Math.round(selectedByBlock[bi].reduce((s, x) => s + x.hours, 0) * 10) / 10,
    capHours: b.capHours,
    transfer: b.transfer
  }));

  return {
    selected: selectedByBlock.flat(),
    dayGroups,
    dayMeta,
    evaluation: winner.result,
    convergence,
    stops: list,
    cityPlans,
    multi: list.length > 1,
    transferHours: totalTransferHours(list),
    totalHours: Math.round(selectedByBlock.flat().reduce((s, x) => s + x.hours, 0) * 10) / 10,
    cityName: list.map(s => CITIES[s.cityKey].name).join(' · ')
  };
}

// 对照组：多城版本，仍按"平均兴趣"排序，不照顾少数人
export function solveMultiCityMajority({ stops, people, maxHoursPerDay = 8 }) {
  const list = normalizeStops(stops);
  if (!list.length || !people.length) return null;
  const blocks = buildBlocks(list, maxHoursPerDay);

  const selectedByBlock = blocks.map(b => {
    const ranked = b.spots.slice().sort((x, y) => majorityScore(y, people) - majorityScore(x, people));
    const capCount = Math.min(b.maxCount, Math.max(b.minCount, Math.round(b.days * 2.2)));
    const chosen = [];
    let hours = 0;
    for (const spot of ranked) {
      if (chosen.length >= capCount) break;
      if (hours + spot.hours <= b.capHours) { chosen.push(spot); hours += spot.hours; }
    }
    if (!chosen.length && ranked.length) chosen.push(ranked[0]);
    return orderByProximity(chosen);
  });

  const all = selectedByBlock.flat();
  return {
    selected: all,
    evaluation: evaluatePlan(all, people, null),
    cityPlans: blocks.map((b, bi) => ({
      cityKey: b.cityKey,
      cityName: b.cityName,
      days: b.days,
      spots: selectedByBlock[bi],
      hours: Math.round(selectedByBlock[bi].reduce((s, x) => s + x.hours, 0) * 10) / 10
    }))
  };
}

// 遗传算法求解公平行程（单城入口，保留向后兼容）
export function solveFairPlan({ cityKey, people, days, maxHoursPerDay, targetSpots }) {
  const city = CITIES[cityKey];
  const spots = city.spots;
  const n = spots.length;
  // 按"可用时长"反推应该排几个点，避免行程排得太空或太挤
  const hourBudget = days * maxHoursPerDay;
  const minSpots = Math.max(3, Math.min(n, Math.round((hourBudget * 0.6) / 2)));
  const maxSpots = Math.max(minSpots + 1, Math.min(n, Math.round(hourBudget / 1.7)));
  const rng = mulberry32(20261207 + days + people.length);

  function randomIndividual() {
    const genes = new Uint8Array(n);
    const count = minSpots + Math.floor(rng() * (maxSpots - minSpots + 1));
    const indices = [...Array(n).keys()].sort(() => rng() - 0.5).slice(0, count);
    indices.forEach(i => { genes[i] = 1; });
    return genes;
  }

  function decode(genes) {
    const selected = spots.filter((_, i) => genes[i] === 1);
    return orderByProximity(selected);
  }

  function evaluateGenes(genes) {
    const selected = decode(genes);
    if (selected.length < minSpots || selected.length > maxSpots) return { fitness: -1000 };
    const hoursPerDay = selected.reduce((s, spot) => s + spot.hours, 0) / days;
    if (hoursPerDay > maxHoursPerDay + 1) return { fitness: -1000 };
    return evaluatePlan(selected, people, city);
  }

  let population = Array.from({ length: POP_SIZE }, randomIndividual);
  let scored = population.map(genes => ({ genes, result: evaluateGenes(genes) }));
  const convergence = [];

  for (let gen = 0; gen < GENERATIONS; gen++) {
    scored.sort((a, b) => b.result.fitness - a.result.fitness);
    const best = scored[0].result.fitness;
    const avg = scored.reduce((s, item) => s + Math.max(item.result.fitness, 0), 0) / POP_SIZE;
    convergence.push({
      generation: gen + 1,
      best: Math.round(best),
      avg: Math.round(avg)
    });

    const next = [];
    for (let i = 0; i < ELITES; i++) next.push(scored[i].genes.slice());

    while (next.length < POP_SIZE) {
      const tournament = Array.from({ length: 3 }, () => scored[Math.floor(rng() * POP_SIZE)]);
      tournament.sort((a, b) => b.result.fitness - a.result.fitness);
      const a = tournament[0].genes;
      const b = tournament[1].genes;
      const child = new Uint8Array(n);
      for (let j = 0; j < n; j++) {
        child[j] = rng() < 0.5 ? a[j] : b[j];
        if (rng() < MUTATION_RATE) child[j] = child[j] ? 0 : 1;
      }
      next.push(child);
    }
    population = next;
    scored = population.map(genes => ({ genes, result: evaluateGenes(genes) }));
  }

  scored.sort((a, b) => b.result.fitness - a.result.fitness);
  const winner = scored[0];
  const selected = decode(winner.genes);

  // 按天分组：尽量均匀分配时间
  const dayGroups = Array.from({ length: days }, () => []);
  const dayHours = Array(days).fill(0);
  selected.forEach(spot => {
    let target = 0;
    for (let d = 1; d < days; d++) {
      if (dayHours[d] < dayHours[target]) target = d;
    }
    dayGroups[target].push(spot);
    dayHours[target] += spot.hours;
  });

  return {
    selected,
    dayGroups,
    evaluation: winner.result,
    convergence,
    cityName: city.name,
    targetSpots: targetSpots || []
  };
}

// 对照组：简单加权平均（多数决）方案，用于突出公平算法的差异
export function solveMajorityPlan({ cityKey, people, days, maxHoursPerDay }) {
  const city = CITIES[cityKey];
  const avgInterests = {};
  city.spots.forEach(spot => {
    avgInterests[spot.id] = people.reduce((s, p) => s + (p.interests[spot.cat] || 0), 0) / people.length;
  });
  const ranked = city.spots.slice().sort((a, b) => avgInterests[b.id] - avgInterests[a.id]);
  const count = Math.min(ranked.length, Math.max(days * 2, Math.min(days * 4, 8)));
  const selected = orderByProximity(ranked.slice(0, count));
  return {
    selected,
    evaluation: evaluatePlan(selected, people, city)
  };
}
