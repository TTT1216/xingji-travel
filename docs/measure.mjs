// 用当前代码重新测量报告里的所有数字，避免"报告写 63、截图是 62"这种对不上
import { solveMultiCityPlan, solveMultiCityMajority } from 'file:///C:/Users/唐/WorkBuddy/2026-11-25-14-16-03/js/planner.js';
import { CITIES } from 'file:///C:/Users/唐/WorkBuddy/2026-11-25-14-16-03/js/data.js';
import { recommendOutfit } from 'file:///C:/Users/唐/WorkBuddy/2026-11-25-14-16-03/js/recommend.js';

const INTERESTS = {
  A: { nature: 9, culture: 2, food: 5, shopping: 1, photo: 6, night: 1, history: 2 },
  B: { nature: 1, culture: 9, food: 6, shopping: 3, photo: 5, night: 2, history: 9 },
  C: { nature: 5, culture: 3, food: 9, shopping: 8, photo: 7, night: 8, history: 2 }
};

// 与界面 defaultPeople 完全一致的取点方式
function defaultPeople(spots) {
  const at = i => (spots[i] || spots[0]).id;
  return [
    { name: '小A', interests: INTERESTS.A, musts: [at(0), at(2)] },
    { name: '小B', interests: INTERESTS.B, musts: [at(1), at(11)] },
    { name: '小C', interests: INTERESTS.C, musts: [at(3), at(9)] }
  ];
}

const brief = (e) => `min ${e.minSat} avg ${e.meanSat ?? e.mean ?? '?'} gap ${e.spread}`;

function oneCity(key) {
  const spots = CITIES[key].spots;
  const people = defaultPeople(spots);
  const stops = [{ cityKey: key, days: 2 }];
  const f = solveMultiCityPlan({ stops, people, maxHoursPerDay: 8 });
  const m = solveMultiCityMajority({ stops, people, maxHoursPerDay: 8 });
  return { key, name: CITIES[key].name, f: f.evaluation, m: m.evaluation, plan: f, maj: m };
}

console.log('=== 18 城单城对比（UI 默认同行者口径） ===');
let gain = 0, n = 0, wins = 0;
for (const key of Object.keys(CITIES)) {
  const r = oneCity(key);
  const d = r.f.minSat - r.m.minSat;
  gain += d; n++; if (d > 0) wins++;
  console.log(`| ${r.name} | ${r.f.minSat} | ${r.m.minSat} | ${d >= 0 ? '+' : ''}${d} | ${r.f.spread} | ${r.m.spread} |`);
}
console.log(`平均提升 ${(gain / n).toFixed(1)} 分，${wins}/${n} 城公平方案更优`);

const hz = oneCity('hangzhou');
console.log('\n=== 杭州单城（与截图同口径） ===');
console.log('公平', JSON.stringify(hz.f), '景点数', hz.plan.selected.length, '时长', hz.plan.selected.reduce((s, x) => s + x.hours, 0));
console.log('多数', JSON.stringify(hz.m), '景点数', hz.maj.selected.length, '时长', hz.maj.selected.reduce((s, x) => s + x.hours, 0));

function multi(stops, label) {
  const people = defaultPeople(CITIES[stops[0].cityKey].spots);
  const f = solveMultiCityPlan({ stops, people, maxHoursPerDay: 8 });
  const m = solveMultiCityMajority({ stops, people, maxHoursPerDay: 8 });
  console.log(`\n=== ${label} ===`);
  console.log('公平', JSON.stringify(f.evaluation));
  (f.evaluation.satisfactions||[]).forEach((p, i) => console.log(`  小${'ABC'[i]} ${p.name || ''} ${p.satisfaction}`));
  console.log('多数', JSON.stringify(m.evaluation));
  (m.evaluation.satisfactions||[]).forEach((p, i) => console.log(`  小${'ABC'[i]} ${p.name || ''} ${p.satisfaction}`));
  if (f.cityPlans) f.cityPlans.forEach(cp => console.log('  公平分城', cp.cityName, (cp.spots||[]).length, '点', (cp.spots||[]).reduce((s, x) => s + x.hours, 0), 'h'));
  if (m.cityPlans) m.cityPlans.forEach(cp => console.log('  多数分城', cp.cityName, (cp.spots||[]).length, '点', (cp.spots||[]).reduce((s, x) => s + x.hours, 0), 'h'));
}
multi([{ cityKey: 'dali', days: 2 }, { cityKey: 'lijiang', days: 2 }, { cityKey: 'xishuangbanna', days: 2 }], '云南三城 6 天');
multi([{ cityKey: 'guangzhou', days: 2 }, { cityKey: 'shunde', days: 2 }], '广州 + 顺德 4 天');

console.log('\n=== 穿搭（6 组） ===');
const cases = [
  { cityKey: 'hangzhou', season: 'autumn', styles: ['文艺', '日系'] },
  { cityKey: 'lijiang', season: 'winter', styles: ['日系', '复古'] },
  { cityKey: 'sanya', season: 'summer', styles: ['度假', '海边'] },
  { cityKey: 'xian', season: 'spring', styles: ['新中式', '复古'] },
  { cityKey: 'suzhou', season: 'spring', styles: ['新中式'] },
  { cityKey: 'qingdao', season: 'summer', styles: ['运动', '机能'] }
];
for (const c of cases) {
  const r = recommendOutfit({ ...c, scenes: [], wardrobe: [] });
  const pick = slot => {
    const it = (r.items || []).find(x => x.slot === slot);
    return it ? it.name : '-';
  };
  console.log(`| ${CITIES[c.cityKey].name} | ${pick('top')} | ${pick('bottom')} | ${pick('outer')} | ${pick('shoes')} | ${pick('accessory')} |`);
}
