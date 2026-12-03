// 旅途中：打卡记录、时间轴推算、剩余时间动态重排

import { evaluatePlan, orderByProximity } from './planner.js';

// 打卡时的心情选项
export const MOODS = ['一般', '不错', '惊喜'];

// 每天从几点开始玩、景点之间留多少交通时间
const DEFAULT_START_HOUR = 9;
const TRANSFER_HOURS = 0.5;

// 小时数 → "09:30"
export function toClock(hour) {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${String(h % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// 生成某一天的行程时间轴：几点到、几点走
export function buildTimeline(spots, { startHour = DEFAULT_START_HOUR } = {}) {
  let cursor = startHour;
  return spots.map((spot, i) => {
    if (i > 0) cursor += TRANSFER_HOURS;
    const arrive = cursor;
    const leave = cursor + spot.hours;
    cursor = leave;
    return {
      spot,
      arrive,
      leave,
      arriveText: toClock(arrive),
      leaveText: toClock(leave)
    };
  });
}

// 汇总整个行程的进行状态
export function calcStats({ plan, dayGroups, records, days, hoursPerDay }) {
  const total = plan ? plan.selected.length : 0;
  const doneIds = Object.keys(records || {}).filter(id => (records[id] || {}).done !== false);
  const done = plan ? plan.selected.filter(s => doneIds.includes(s.id)).length : 0;

  const playedHours = plan
    ? plan.selected.filter(s => doneIds.includes(s.id)).reduce((sum, s) => sum + s.hours, 0)
    : 0;
  const plannedHours = plan ? plan.selected.reduce((sum, s) => sum + s.hours, 0) : 0;

  let cost = 0;
  Object.values(records || {}).forEach(r => {
    const n = Number(r && r.cost);
    if (Number.isFinite(n)) cost += n;
  });

  const budgetHours = (days || 1) * (hoursPerDay || 8);

  return {
    total,
    done,
    pct: total ? Math.round(done / total * 100) : 0,
    playedHours: Math.round(playedHours * 10) / 10,
    plannedHours: Math.round(plannedHours * 10) / 10,
    cost: Math.round(cost * 10) / 10,
    remainingHours: Math.max(0, Math.round((budgetHours - playedHours) * 10) / 10),
    budgetHours
  };
}

// 剩余行程重排：在给定时间内，挑出"最不满意的人也还能接受"的一组未打卡景点
// 规模小时穷举求精确解，规模大时退化为贪心
export function replanRemaining({ remainingSpots, remainingHours, people, maxSpots = 6 }) {
  const list = (remainingSpots || []).filter(Boolean);
  if (!list.length) {
    return { selected: [], evaluation: null, dropped: [], exhausted: true, method: 'none' };
  }

  const limit = Math.max(0.5, Number(remainingHours) || 0);

  const fitnessOf = subset => {
    const hours = subset.reduce((s, x) => s + x.hours, 0);
    if (hours > limit + 1e-6) return null;
    const ev = evaluatePlan(subset, people, null);
    // 时间利用率：排得太空浪费假期，排得太满没留缓冲，分段计分
    const utilization = limit > 0 ? hours / limit : 1;
    const utilBonus = utilization >= 0.75 ? 6 : utilization >= 0.55 ? 2 : -8;
    return { ev, hours, utilization, score: ev.fitness + utilBonus };
  };

  let best = null;
  let method = 'enumeration';

  if (list.length <= 14) {
    const n = list.length;
    const totalCombos = (1 << n) - 1;
    for (let mask = 1; mask <= totalCombos; mask++) {
      const subset = [];
      for (let i = 0; i < n; i++) if (mask & (1 << i)) subset.push(list[i]);
      if (subset.length > maxSpots) continue;
      const scored = fitnessOf(subset);
      if (!scored) continue;
      if (!best || scored.score > best.score) {
        best = { ...scored, subset };
      }
    }
  } else {
    method = 'greedy';
    // 贪心：按"平均兴趣 + 必去加成"从高到低尝试塞入，塞不下就跳过
    const ranked = list.slice().sort((a, b) => {
      const avg = spot => people.reduce((s, p) => s + (p.interests[spot.cat] || 0) + (p.musts.includes(spot.id) ? 3 : 0), 0) / people.length;
      return avg(b) - avg(a);
    });
    const chosen = [];
    let hours = 0;
    for (const spot of ranked) {
      if (chosen.length >= maxSpots) break;
      if (hours + spot.hours <= limit) {
        chosen.push(spot);
        hours += spot.hours;
      }
    }
    if (chosen.length) {
      const ev = evaluatePlan(chosen, people, null);
      best = { ev, hours, score: ev.fitness, subset: chosen };
    }
  }

  if (!best) {
    return { selected: [], evaluation: null, dropped: list.slice(), exhausted: false, method };
  }

  const selected = orderByProximity(best.subset);
  const selectedIds = new Set(selected.map(s => s.id));
  const dropped = list.filter(s => !selectedIds.has(s.id));

  return {
    selected,
    evaluation: best.ev,
    hours: Math.round(best.hours * 10) / 10,
    dropped,
    exhausted: false,
    method
  };
}

// 把记录对象规范化：兼容早期只存 id 数组的版本
export function normalizeRecords(trip) {
  const records = {};
  if (trip && trip.checkinRecords && typeof trip.checkinRecords === 'object') {
    Object.entries(trip.checkinRecords).forEach(([id, rec]) => {
      records[id] = { done: true, cost: '', mood: '', note: '', at: '', ...rec, done: true };
    });
    return records;
  }
  // 旧版：trip.checkins 是 id 数组
  (trip && Array.isArray(trip.checkins) ? trip.checkins : []).forEach(id => {
    records[id] = { done: true, cost: '', mood: '', note: '', at: '' };
  });
  return records;
}
