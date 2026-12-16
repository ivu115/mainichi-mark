// 出題・復習・記録の計算だけを置く（画面と通信は app.js）。test.mjs からも使う
// 1日分の記録: { date, set: [{ id, x? }], answers: { id: { pick, ok, ms, at } }, flags: { id: { on, at } }, updatedAt, spi?: [{ id, x? }] }
//   set はTOEIC、spi はSPIの問題。spi は2026-12-16の途中から（それより前の日にはない）
//   x: その日の分が終わった後に、追加で解いた復習
const COUNT = { vocab: 10, p5: 10, gengo: 3, higengo: 3 };
const REVIEW_MAX = { vocab: 4, p5: 4, long: 2, gengo: 1, higengo: 1 };  // 1日に混ぜる復習の上限
const HARD = 0.7;  // 新しい問題のうち、難しめ（lv 2）から出す割合
const SPI_FROM = '2026-12-17';  // この日から、TOEICとSPIの両方を解いた日を「終わり」とする
const GAP = [1, 2, 4];  // 間違えた日から 1日後、3日後、7日後になる間隔

const pad = n => String(n).padStart(2, '0');
const dateStr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function addDays(s, n) {
  const [y, m, d] = s.split('-').map(Number);
  return dateStr(new Date(y, m - 1, d + n));
}
const dayDiff = (a, b) => Math.round((Date.parse(b + 'T00:00Z') - Date.parse(a + 'T00:00Z')) / 86400000);
const typeOf = id => ({ v: 'vocab', p: 'p5', l: 'long', g: 'gengo', n: 'higengo' })[id[0]];
const courseOf = id => 'gn'.includes(id[0]) ? 'spi' : 'toeic';
const items = (day, course) => (course === 'spi' ? day.spi : day.set) || [];
const setOf = id => id.split('-')[0];  // 長文の設問 l001-2 → 長文 l001

// days: { 日付: 記録 }。日付順に { id, date, ok } を並べる
function trail(days) {
  return Object.keys(days).sort().flatMap(date =>
    Object.entries(days[date].answers).map(([id, a]) => ({ id, date, ok: a.ok })));
}

// 復習待ちの問題。間違えると最初から、復習で3回続けて正解すると終わり
function reviews(days) {
  const s = {};
  for (const { id, date, ok } of trail(days)) {
    if (!ok) s[id] = { id, step: 0, due: addDays(date, GAP[0]) };
    else if (s[id]) {
      const step = s[id].step + 1;
      if (step >= GAP.length) delete s[id];
      else s[id] = { id, step, due: addDays(date, GAP[step]) };
    }
  }
  return Object.values(s).sort((a, b) => a.due.localeCompare(b.due) || a.id.localeCompare(b.id));
}

// その日の問題を決める。その日より前の記録だけから決まるので、どの端末でも同じになる
function buildSet(Q, days, date, course = 'toeic') {
  const past = Object.fromEntries(Object.entries(days).filter(([d]) => d < date));
  const last = {};
  for (const h of trail(past)) last[h.id] = h.date;
  const known = new Set([...Q.vocab, ...Q.p5, ...Q.long.flatMap(l => l.qs), ...Q.gengo, ...Q.higengo].map(q => q.id));
  const waiting = reviews(past).filter(r => known.has(r.id));
  const due = waiting.filter(r => r.due <= date);
  const busy = new Set(waiting.map(r => r.id));
  const oldest = (a, b) => last[a].localeCompare(last[b]) || a.localeCompare(b);

  const pick = type => {
    const ids = due.filter(r => typeOf(r.id) === type).slice(0, REVIEW_MAX[type]).map(r => r.id);
    const all = Q[type].map(q => q.id), room = COUNT[type] - ids.length;
    const unseen = Q[type].filter(q => !last[q.id]);
    const hard = unseen.filter(q => q.lv === 2).map(q => q.id), normal = unseen.filter(q => q.lv !== 2).map(q => q.id);
    // どちらかが足りなくなったら、残っているほうで埋める
    const n = Math.max(Math.round(room * HARD), room - normal.length);
    const fresh = [...hard.slice(0, n), ...normal, ...hard.slice(n)];
    // 新しい問題がなくなったら、解いてから日がたったものに戻る
    const again = all.filter(id => last[id] && !busy.has(id)).sort(oldest);
    return [...ids, ...[...fresh, ...again].slice(0, room)];
  };

  if (course === 'spi') return [...pick('gengo'), ...pick('higengo')].map(id => ({ id }));

  const longDue = due.filter(r => typeOf(r.id) === 'long');
  const back = longDue.filter(r => setOf(r.id) === setOf(longDue[0].id)).slice(0, REVIEW_MAX.long).map(r => r.id);
  // Part 6 と Part 7 を1題ずつ。途中までの長文、難しめ、残りの順に出す
  const next = part => {
    const list = Q.long.filter(l => l.part === part), started = l => l.qs.some(q => last[q.id]);
    const open = list.filter(l => l.qs.some(q => !last[q.id])).sort((a, b) => started(b) - started(a) || b.lv - a.lv || a.id.localeCompare(b.id))[0];
    if (open) return open.qs.filter(q => !last[q.id]).map(q => q.id);
    const rest = list.filter(l => !l.qs.some(q => busy.has(q.id))).sort((a, b) => oldest(a.qs[0].id, b.qs[0].id))[0];
    return rest ? rest.qs.map(q => q.id) : [];
  };
  return [...pick('vocab'), ...pick('p5'), ...back, ...next(6), ...next(7)].map(id => ({ id }));
}

const newDay = (Q, days, date) => ({ date, set: buildSet(Q, days, date), answers: {}, flags: {}, updatedAt: '', spi: buildSet(Q, days, date, 'spi') });
// 「おかしい」の報告は、最初の版では番号の配列だった。取り消しを残せる形にそろえる
const norm = day => Array.isArray(day.flags) ? { ...day, flags: Object.fromEntries(day.flags.map(id => [id, { on: true, at: '' }])) } : day;
const flagged = (day, id) => !!day.flags[id]?.on;
const core = (day, course) => items(day, course).filter(s => !s.x);
const isDone = (day, course) => core(day, course).length > 0 && core(day, course).every(s => day.answers[s.id]);
const allDone = day => isDone(day) && (day.date < SPI_FROM || isDone(day, 'spi'));
// part: 'toeic'、'spi'、または問題の種類。省くとその日の全部
function score(day, part) {
  const a = [...items(day), ...items(day, 'spi')].filter(s => !part || courseOf(s.id) === part || typeOf(s.id) === part).map(s => day.answers[s.id]).filter(Boolean);
  return { n: a.length, ok: a.filter(x => x.ok).length, ms: a.reduce((t, x) => t + x.ms, 0) };
}

// 2つの端末の記録を合わせる。同じ問題は先に答えたほうを残す
function mergeDay(a, b) {
  if (!a || !b) return a || b;
  const flags = { ...a.flags };
  for (const [id, f] of Object.entries(b.flags)) if (!flags[id] || f.at > flags[id].at) flags[id] = f;
  const answers = { ...a.answers };
  for (const [id, x] of Object.entries(b.answers)) if (!answers[id] || x.at < answers[id].at) answers[id] = x;
  const count = d => Object.keys(d.answers).length;
  const [first, second] = count(b) > count(a) ? [b, a] : [a, b];
  const join = (p, q) => {
    if (!p || !q) return p || q;
    const set = [...p];
    for (const s of q) if (answers[s.id] && !set.some(t => t.id === s.id)) set.push({ ...s, x: 1 });
    return set;
  };
  const day = { date: a.date, set: join(first.set, second.set), answers, flags, updatedAt: a.updatedAt > b.updatedAt ? a.updatedAt : b.updatedAt }, spi = join(first.spi, second.spi);
  return spi ? { ...day, spi } : day;
}
const sameDay = (a, b) => {
  const key = d => JSON.stringify([d.set, Object.entries(d.answers).sort(([x], [y]) => x.localeCompare(y)).map(([id, x]) => [id, x.pick, x.ok, x.ms, x.at]), Object.entries(d.flags).sort(([x], [y]) => x.localeCompare(y)).map(([id, f]) => [id, f.on, f.at]), d.spi]);
  return key(a) === key(b);
};

if (typeof module !== 'undefined') module.exports = { dateStr, addDays, dayDiff, typeOf, courseOf, items, setOf, reviews, buildSet, newDay, core, isDone, allDone, score, mergeDay, sameDay, norm, flagged };
