// questions/ の原稿から questions.js を作る。`node build.mjs`、答えを伏せた確認用の一覧は `node build.mjs --blind`
import { readFileSync, writeFileSync } from 'node:fs';
import long from './questions/long.mjs';

const rows = f => readFileSync(new URL(`./questions/${f}`, import.meta.url), 'utf8').split(/\r?\n/).filter(l => l && !l.startsWith('#')).map(l => l.split('|'));
const die = m => { throw new Error(m); };

// 同じ問題はいつも同じ並びになるよう、問題番号から乱数を作る
function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h >>> 15, 1 | h); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function shuffle(list, r) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// 正解を先頭に書いた選択肢を並べ替え、正解の位置を返す
function place(id, choices) {
  if (choices.length !== 4 || new Set(choices).size !== 4) die(`${id}: 選択肢が4つない、または重複`);
  const c = shuffle(choices, rng(id));
  return { c, a: c.indexOf(choices[0]) };
}
// 単語とPart 5は、最初の140問が750点前後、その後が800点台向け
const level = i => i < 140 ? 1 : 2;
const no = (p, i) => p + String(i + 1).padStart(3, '0');

// 意味が近く、誤答にすると正解が割れる語の組
const NEAR = `tentative provisional preliminary prior|rigorous stringent|authorize endorse commend accommodate|supervise oversee coordinate inspect evaluate verify proofread consult
implement commence utilize expedite|exceed surpass|adequate substantial abundant comprehensive|affordable complimentary|accurate valid|modify negotiate coordinate proofread
resign terminate withdraw decline waive dispose|shortage deficit setback|surplus inventory|proceeds revenue dividend surplus refund|warranty estimate invoice lease|applicant candidate attendee
setback obstacle|premises venue headquarters|occasionally rarely barely|subsequently accordingly nevertheless|recruit retain outsource|distribute allocate designate|brochure itinerary agenda questionnaire
tedious lengthy|spacious vacant|diverse versatile comprehensive|relocate postpone|compile assemble enclose|fragile defective|incentive amenity commitment|initially gradually temporarily|promptly simultaneously|vendor patron tenant|appliance amenity
alleviate offset|streamline consolidate facilitate|curtail discontinue relinquish forfeit vacate liquidate deduct|hamper deter disrupt prohibit|bolster foster supplement uphold facilitate|procure garner solicit elicit
initiate embark undergo unveil tackle surmount|disclose unveil concede reiterate stipulate substantiate|mandate stipulate uphold|refurbish rectify|feasible viable plausible competent|redundant superfluous negligible
cumbersome arduous strenuous intricate bulky|indispensable imperative|detrimental vulnerable|notable conspicuous unprecedented reputable exquisite|stagnant sluggish dormant|tangible transparent|impartial lenient|prolonged ongoing
pertinent conducive|seasoned competent reputable|influx fluctuation|liability clause tariff collateral stake infringement|audit overhaul|grievance petition|allowance perk remittance|consensus adherence|outage backlog contingency
initiative endeavor milestone|accolade testimonial|ramification contingency liability|demographics workforce|virtually seemingly reportedly presumably|predominantly solely|markedly consistently|concurrently respectively`
  .split(/[|\n]/).map(g => g.trim().split(' '));
const near = (x, y) => NEAR.some(g => g.includes(x) && g.includes(y));

const vw = rows('vocab.txt');
const vocab = vw.map(([w, pos, mean, en, jp], i) => {
  const id = no('v', i);
  if (!en || !jp) die(`${id}: 列が足りない`);
  // 誤答は同じ140語の組から選ぶ（あとで語を足しても、前の問題が変わらないように）
  const g = Math.floor(i / 140) * 140;
  const pool = vw.slice(g, g + 140).filter(x => x[1] === pos && x[0] !== w && !near(w, x[0]));
  return { id, lv: level(i), w, ...place(id, [mean, ...shuffle(pool, rng(id + 'd')).slice(0, 3).map(x => x[2])]), en, jp };
});
const p5 = rows('part5.txt').map(([q, opts, tag, why, jp], i) => {
  const id = no('p', i);
  if (!jp || !q.includes('-------')) die(`${id}: 列か空所が足りない`);
  // 空所が文頭の問題は、選択肢も大文字で始まる
  return { id, lv: level(i), q, ...place(id, opts.split(';')), tag, why, jp };
});
const sets = long.map((l, i) => {
  const id = no('l', i);
  if (l.part === 6) for (let n = 1; n <= 4; n++) if (!l.text.includes(`[${n}]`)) die(`${id}: 空所[${n}]がない`);
  return { id, lv: l.lv || 1, part: l.part, kind: l.kind, text: l.text, qs: l.qs.map((q, k) => ({ id: `${id}-${k + 1}`, q: q.q, ...place(`${id}-${k + 1}`, q.c), tag: q.tag, why: q.why, jp: q.jp })) };
});

if (process.argv.includes('--blind')) {
  const L = 'ABCD', opt = x => x.c.map((c, i) => `${L[i]}) ${c}`).join('  ');
  console.log(p5.map(x => `${x.id} ${x.q}\n  ${opt(x)}`).join('\n'));
  console.log(sets.flatMap(s => s.qs.map(x => `${x.id} ${x.q}\n  ${opt(x)}`)).join('\n'));
} else if (process.argv.includes('--vocab')) {
  console.log(vocab.map(x => `${x.w}: ${x.c[x.a]} / ${x.c.filter((_, i) => i !== x.a).join('、')}`).join('\n'));
} else {
  const body = { vocab, p5, long: sets };
  writeFileSync(new URL('./questions.js', import.meta.url), `// build.mjs が作るファイル。直接編集しない\nconst QUESTIONS = ${JSON.stringify(body)};\nif (typeof module !== 'undefined') module.exports = QUESTIONS;\n`);
  const all = [...vocab, ...p5, ...sets.flatMap(s => s.qs)], pos = [0, 0, 0, 0];
  all.forEach(x => pos[x.a]++);
  console.log(`単語 ${vocab.length}、Part 5 ${p5.length}、長文 ${sets.length}題 ${sets.reduce((n, s) => n + s.qs.length, 0)}問。正解の位置 A${pos[0]} B${pos[1]} C${pos[2]} D${pos[3]}`);
}
