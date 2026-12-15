// node test.mjs
import { createRequire } from 'node:module';
import test from 'node:test';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const Q = require('./questions.js'), L = require('./logic.js');

const all = [...Q.vocab, ...Q.p5, ...Q.long.flatMap(l => l.qs)];
const day = (date, answers) => ({ date, set: Object.keys(answers).map(id => ({ id })), answers: Object.fromEntries(Object.entries(answers).map(([id, ok]) => [id, { pick: 0, ok, ms: 1000, at: date + 'T00:00:00Z' }])), flags: {}, updatedAt: date });
const solve = (d, ok) => { for (const s of d.set) d.answers[s.id] = { pick: 0, ok: ok(s.id), ms: 1000, at: d.date + 'T00:00:00Z' }; };

test('問題の番号と選択肢', () => {
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  for (const q of all) { assert.equal(new Set(q.c).size, 4, q.id); assert.ok(q.a >= 0 && q.a < 4, q.id); }
});

test('1日目は単語10、Part 5 10、長文2題（Part 6とPart 7）', () => {
  const n = t => L.buildSet(Q, {}, '2026-12-17').filter(s => L.typeOf(s.id) === t).length;
  assert.deepEqual([n('vocab'), n('p5')], [10, 10]);
  const parts = new Set(L.buildSet(Q, {}, '2026-12-17').filter(s => s.id[0] === 'l').map(s => L.setOf(s.id)));
  assert.deepEqual([...parts].map(id => Q.long.find(l => l.id === id)).map(l => [l.part, l.lv]), [[6, 2], [7, 2]]);
});

test('新しい問題の7割は難しめ。なくなったら残りで埋める', () => {
  const lv = Object.fromEntries([...Q.vocab, ...Q.p5].map(q => [q.id, q.lv])), days = {};
  for (let i = 0, d = '2026-12-17'; i < 28; i++, d = L.addDays(d, 1)) {
    const x = L.newDay(Q, days, d), v = x.set.filter(s => s.id[0] === 'v');
    assert.equal(v.length, 10, d);
    if (i < 20) assert.equal(v.filter(s => lv[s.id] === 2).length, 7, d);
    assert.ok(v.every(s => !Object.values(days).some(y => y.answers[s.id])), d);
    solve(x, () => true); days[d] = x;
  }
});

test('間違えた問題は1日後、3日後、7日後に出て、終わる', () => {
  const days = { '2026-12-17': day('2026-12-17', { v001: false }) };
  assert.equal(L.reviews(days)[0].due, '2026-12-18');
  days['2026-12-18'] = day('2026-12-18', { v001: true });
  assert.equal(L.reviews(days)[0].due, '2026-12-20');
  days['2026-12-20'] = day('2026-12-20', { v001: true });
  assert.equal(L.reviews(days)[0].due, '2026-12-24');
  days['2026-12-24'] = day('2026-12-24', { v001: true });
  assert.equal(L.reviews(days).length, 0);
});

test('復習でまた間違えると翌日に戻る', () => {
  const days = { '2026-12-17': day('2026-12-17', { p001: false }), '2026-12-18': day('2026-12-18', { p001: true }), '2026-12-20': day('2026-12-20', { p001: false }) };
  assert.deepEqual(L.reviews(days), [{ id: 'p001', step: 0, due: '2026-12-21' }]);
});

test('月と年をまたぐ日付', () => {
  assert.equal(L.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(L.dayDiff('2026-12-17', '2027-01-16'), 30);
});

test('全問正解なら14日間、同じ問題は出ない', () => {
  const days = {}, seen = new Set();
  for (let i = 0, d = '2026-12-17'; i < 14; i++, d = L.addDays(d, 1)) {
    const x = L.newDay(Q, days, d);
    for (const s of x.set) { assert.ok(!seen.has(s.id), s.id); seen.add(s.id); }
    solve(x, () => true); days[d] = x;
  }
  assert.equal([...seen].filter(id => id[0] === 'l').length, Q.long.flatMap(l => l.qs).length);
});

test('6割正解で60日続けても、毎日そろい、重複しない', () => {
  const days = {}; let k = 0;
  for (let i = 0, d = '2026-12-17'; i < 60; i++, d = L.addDays(d, 1)) {
    const x = L.newDay(Q, days, d), ids = x.set.map(s => s.id);
    assert.equal(new Set(ids).size, ids.length, d);
    assert.ok(ids.filter(id => id[0] === 'v').length >= 1 && ids.length <= 31, `${d} ${ids.length}`);
    solve(x, () => (k = (k * 7 + 3) % 101) % 10 < 6); days[d] = x;
  }
});

test('途中でやめた問題は、次の日にまた出る', () => {
  const x = L.newDay(Q, {}, '2026-12-17');
  const [a, b] = x.set.map(s => s.id), c = x.set.find(s => s.id[0] === 'l').id;
  x.answers[a] = { pick: 0, ok: true, ms: 1, at: 'a' };
  const ids = L.buildSet(Q, { '2026-12-17': x }, '2026-12-18').map(s => s.id);
  assert.ok(ids.includes(b) && !ids.includes(a) && ids.includes(c));
});

test('2台の記録を合わせても答えが消えない', () => {
  const a = L.newDay(Q, {}, '2026-12-17'), b = structuredClone(a);
  a.answers.v001 = { pick: 1, ok: true, ms: 1, at: '2' }; a.flags = { v001: { on: true, at: '1' } };
  b.answers.v001 = { pick: 2, ok: false, ms: 1, at: '1' }; b.answers.v002 = { pick: 0, ok: true, ms: 1, at: '3' };
  const m = L.mergeDay(a, b);
  assert.deepEqual([Object.keys(m.answers).length, m.answers.v001.ok, L.flagged(m, 'v001')], [2, false, true]);
  assert.ok(L.sameDay(m, L.mergeDay(b, a)));
});

test('報告の取り消しは、合わせたあとも取り消されたまま', () => {
  const old = L.norm({ ...L.newDay(Q, {}, '2026-12-17'), flags: ['p003'] }), undone = structuredClone(old);
  assert.ok(L.flagged(old, 'p003'));
  undone.flags.p003 = { on: false, at: '2026-12-17T01:00:00Z' };
  assert.ok(!L.flagged(L.mergeDay(old, undone), 'p003') && !L.flagged(L.mergeDay(undone, old), 'p003'));
});
