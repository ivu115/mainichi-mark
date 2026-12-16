// 毎日マーク — 答えは端末にすぐ保存し、GitHub の非公開リポジトリ study-data に1日1ファイルで同期する
// 保存名はすべて mm: で始める（同じアドレスで公開しているほかのアプリのデータには触らない）
const APP_VERSION = '2026-12-17d';  // 公開するたびに sw.js の CACHE と一緒に上げる
const PRE = 'mm:';
const LABEL = { vocab: '単語', p5: 'Part 5', long: '長文', gengo: '言語', higengo: '非言語' };
const COURSE = { toeic: 'TOEIC', spi: 'SPI' };

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(PRE + k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(PRE + k, JSON.stringify(v));
const today = () => dateStr(new Date());

const BY_ID = {};
for (const q of QUESTIONS.vocab) BY_ID[q.id] = q;
for (const q of QUESTIONS.p5) BY_ID[q.id] = q;
for (const q of [...QUESTIONS.gengo, ...QUESTIONS.higengo]) BY_ID[q.id] = { ...q, spi: true };
for (const l of QUESTIONS.long) l.qs.forEach((q, i) => { BY_ID[q.id] = { ...q, long: l, no: i + 1 }; });

const DEFAULTS = { owner: 'ivu115', repo: 'study-data', branch: 'main', token: '', exam: '2027-01-16' };
let settings = { ...DEFAULTS, ...load('settings', {}) };
let days = {};
for (const k of Object.keys(localStorage)) if (/^mm:day:\d{4}-\d{2}-\d{2}$/.test(k)) { const d = load(k.slice(3), null); if (d) days[d.date] = norm(d); }

let tab = 'home';
let quiz = null;  // { day, queue: [id], i, pick, checked, ms, since }
let syncError = '', syncing = null;

function todayDay() {
  const day = days[today()] || newDay(QUESTIONS, days, today());
  // SPIがない版で始めた日には、SPIの分を足す
  day.spi ??= buildSet(QUESTIONS, days, today(), 'spi');
  return day;
}
function keep(day) {
  day.updatedAt = new Date().toISOString();
  days[day.date] = day;
  save('day:' + day.date, day);
}
// 今日の分に入りきらなかった、期限の来た復習
function leftReviews(course) {
  const set = new Set(items(todayDay(), course).map(s => s.id));
  return reviews(days).filter(r => courseOf(r.id) === course && r.due <= today() && !set.has(r.id) && BY_ID[r.id]);
}

// ---------- GitHub 同期（study-data の log/日付.json） ----------

const b64 = s => { let b = ''; new TextEncoder().encode(s).forEach(x => b += String.fromCharCode(x)); return btoa(b); };
const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g, '')), c => c.charCodeAt(0)));
const REASON = { 401: 'トークンが正しくないか、期限が切れています', 403: 'トークンに書き込みの権限がありません（Contents を Read and write に）', 404: 'リポジトリが見つかりません' };

async function gh(path, opts = {}) {
  let res;
  try {
    res = await fetch(`https://api.github.com/repos/${settings.owner}/${settings.repo}${path}`, {
      ...opts, cache: 'no-store',
      headers: { Authorization: `Bearer ${settings.token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    });
  } catch { throw new Error('通信できませんでした'); }
  if (!res.ok && res.status !== 404 && res.status !== 409 && res.status !== 422) throw new Error(REASON[res.status] || `GitHub ${res.status}`);
  return res;
}
const filePath = date => `/contents/log/${date}.json`;
async function getDay(date) {
  const res = await gh(`${filePath(date)}?ref=${encodeURIComponent(settings.branch)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const j = await res.json();
  return { sha: j.sha, day: norm(JSON.parse(unb64(j.content))) };
}
// 相手側の記録と合わせてから書く。ほぼ同時に書かれていたら、もう一度合わせ直す
async function syncDay(date) {
  for (let n = 0; n < 3; n++) {
    const remote = await getDay(date);
    const merged = mergeDay(days[date], remote?.day);
    if (!days[date] || !sameDay(merged, days[date])) adopt(merged);
    let sha = remote?.sha;
    if (!remote || !sameDay(merged, remote.day)) {
      const body = { message: `log: ${date}`, content: b64(JSON.stringify(merged, null, 1) + '\n'), branch: settings.branch };
      if (sha) body.sha = sha;
      const res = await gh(filePath(date), { method: 'PUT', body: JSON.stringify(body) });
      if (res.status === 409 || res.status === 422) continue;
      if (!res.ok) throw new Error(REASON[res.status] || `GitHub ${res.status}`);
      sha = (await res.json()).content.sha;
    }
    const marks = load('sync', {});
    marks[date] = { sha, at: merged.updatedAt };
    save('sync', marks);
    return;
  }
  throw new Error('同時に書き込みがありました。もう一度お試しください');
}
// 解いている途中の日は、quiz が持っている記録の中身を差し替える
function adopt(day) {
  days[day.date] = day;
  save('day:' + day.date, day);
  if (quiz && quiz.day.date === day.date) quiz.day = day;
}
const waiting = () => { const m = load('sync', {}); return Object.values(days).filter(d => m[d.date]?.at !== d.updatedAt).map(d => d.date); };

function sync() {
  if (!settings.token) return Promise.resolve();
  if (syncing) return syncing.then(() => waiting().length && !syncError ? sync() : undefined);
  syncing = (async () => {
    syncError = '';
    const res = await gh(`/contents/log?ref=${encodeURIComponent(settings.branch)}`);
    const marks = load('sync', {});
    const changed = res.ok ? (await res.json()).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f.name) && marks[f.name.slice(0, 10)]?.sha !== f.sha).map(f => f.name.slice(0, 10)) : [];
    for (const date of new Set([...changed, ...waiting()])) await syncDay(date);
  })().catch(e => { syncError = e.message; }).finally(() => { syncing = null; redraw(); });
  redraw();
  return syncing;
}
// 解いている最中と、設定を入力している最中は描き直さない
const redraw = () => { if (!quiz && tab !== 'settings') draw(); };
function syncText() {
  if (!settings.token) return '記録はこの端末だけに保存しています';
  if (syncing) return '同期中…';
  if (syncError) return '同期できていません：' + syncError;
  return waiting().length ? 'まだ同期していない記録があります' : 'GitHubに同期済み';
}

// ---------- 画面 ----------

const oval = c => `<i class="o ${c}"></i>`;
const line = (name, states) => `<div class="row"><span>${name}</span><div class="ovals" role="img" aria-label="${states.length}問中${states.filter(Boolean).length}問済み">${states.map(x => oval(x ? 'on' : '')).join('')}</div></div>`;
const bar = (name, s) => s.n ? `<div class="rate"><span>${name}</span><div class="track"><b style="width:${s.ok / s.n * 100}%"></b></div><span>${s.ok} / ${s.n}</span></div>` : '';
const time = ms => { const s = Math.round(ms / 1000); return s < 60 ? `${s}秒` : `${Math.floor(s / 60)}分${s % 60}秒`; };
const md = s => `${+s.slice(5, 7)}月${+s.slice(8)}日`;
const PACE = { vocab: 8, p5: 25, long: 45, gengo: 35, higengo: 100 };  // 残り時間の目安（1問あたりの秒数）

function title(id) {
  const q = BY_ID[id];
  if (!q) return id;
  if (q.w) return q.w;
  if (q.long) return `Part ${q.long.part}　${q.tag}`;
  if (q.spi) { const t = q.q.split('\n').slice(/^(（|意味が通る)/.test(q.q) ? 1 : 0)[0]; return t.length > 40 ? t.slice(0, 40) + '…' : t; }
  return q.q.replace('-------', `[${q.c[q.a]}]`);
}
const kindOf = id => { const q = BY_ID[id]; return !q ? '' : q.w ? q.c[q.a] : q.long ? q.long.kind : q.spi ? `SPI ${LABEL[typeOf(id)]}　${q.tag}` : q.tag; };
const extraButton = (course, cls, name) => { const n = leftReviews(course).length; return n && isDone(todayDay(), course) ? `<button class="${cls}" data-do="extra" data-course="${course}">${name || `残りの復習を解く`}（${n}問）</button>` : ''; };
// 今日の画面の、TOEICとSPIの枠
function sheet(day, course, name, rows) {
  const set = core(day, course), left = set.filter(s => !day.answers[s.id]), done = isDone(day, course), s = score(day, course);
  const states = f => set.filter(x => BY_ID[x.id] && f(BY_ID[x.id], typeOf(x.id))).map(x => !!day.answers[x.id]);
  const mins = Math.max(1, Math.round(left.reduce((t, x) => t + PACE[typeOf(x.id)], 0) / 60));
  return `<section class="sheet"><header>${name}<span>${done ? `${s.ok} / ${s.n}問 正解` : `あと${left.length}問、約${mins}分`}</span></header>
    ${rows.map(([name, f]) => [name, states(f)]).filter(([, s]) => s.length).map(([name, s]) => line(name, s)).join('')}
    ${done ? `<button class="ghost" data-do="result" data-course="${course}">今日の結果を見る</button>${extraButton(course, 'ghost')}` : `<button class="${course === 'spi' && !isDone(day) ? 'ghost' : 'go'}" data-do="start" data-course="${course}">${left.length < set.length ? '続きから解く' : course === 'spi' ? 'SPIを解く' : '解き始める'}</button>`}
  </section>`;
}

const V = {
  home() {
    const day = todayDay();
    const d = new Date(), monday = addDays(today(), -((d.getDay() + 6) % 7)), n = dayDiff(today(), settings.exam);
    const rows = [[LABEL.vocab, (q, t) => t === 'vocab'], [LABEL.p5, (q, t) => t === 'p5'], ...[6, 7].map(p => [`Part ${p}`, q => q.long?.part === p])];
    return `<div class="top"><h2>${md(today())}<br>${'日月火水木金土'[d.getDay()]}曜日</h2>${n >= 0 ? `<div class="exam">${md(settings.exam)}のTOEIC${n ? `まで<br><b>${n}日</b>` : '<br><b>今日</b>'}</div>` : ''}</div>
      <div class="week">${[0, 1, 2, 3, 4, 5, 6].map(i => { const k = addDays(monday, i), x = days[k]; return `<span class="${k === today() ? 'now' : ''}">${'月火水木金土日'[i]}${oval(x && allDone(x) ? 'on' : x && Object.keys(x.answers).length ? 'half' : '')}</span>`; }).join('')}</div>
      ${sheet(day, 'toeic', '朝のTOEIC', rows)}
      ${sheet(day, 'spi', 'SPI', ['gengo', 'higengo'].map(k => [LABEL[k], (q, t) => t === k]))}
      <p class="sub ${syncError ? 'warn' : ''}" style="margin-bottom:0">${esc(syncText())}</p>`;
  },
  review() {
    const list = reviews(days).filter(r => BY_ID[r.id]), day = todayDay(), mixed = new Set([...day.set, ...day.spi].map(s => s.id));
    if (!list.length) return '<h2>復習</h2><p class="sub">まだありません。間違えた問題がここにたまり、1日後、3日後、7日後にもう一度出ます。</p>';
    const when = r => r.due <= today() ? (mixed.has(r.id) ? '今日の分に入っています' : '今日') : `${md(r.due)}に出ます`;
    return `<h2>復習</h2><p class="sub">${list.length}問たまっています。期限が来ると、その日の問題に混ざって出ます。</p>
      ${Object.entries(COURSE).map(([c, t]) => extraButton(c, 'go', `今日の${t}の復習を解く`)).join('')}
      ${list.map(r => `<div class="item">${esc(title(r.id))}<small>${esc(kindOf(r.id))}　${when(r)}</small></div>`).join('')}`;
  },
  record() {
    const list = Object.values(days).filter(d => Object.keys(d.answers).length).sort((a, b) => b.date.localeCompare(a.date));
    if (!list.length) return '<h2>記録</h2><p class="sub">まだありません。解いた日の正解数と時間がここに残ります。</p>';
    const odd = list.flatMap(d => Object.keys(d.flags).filter(id => flagged(d, id)).map(id => [d.date, id]));
    const sum = list.reduce((t, d) => t + score(d).n, 0);
    return `<h2>記録</h2><p class="sub">${list.length}日で${sum}問解きました</p>${list.map(d => { const s = score(d); return `<div class="item">${md(d.date)}　${Object.entries(COURSE).map(([c, t]) => [t, score(d, c)]).filter(([, x]) => x.n).map(([t, x]) => `${t} ${x.ok} / ${x.n}`).join('、')}<small>${time(s.ms)}${allDone(d) ? '' : '　途中まで'}</small></div>`; }).join('')}
      ${odd.length ? `<h3 class="part">おかしいと報告した問題</h3>${odd.map(([date, id]) => `<div class="item odd"><div>${esc(title(id))}<small>${md(date)}</small></div><button class="undo" data-unflag="${id}" data-date="${date}">取り消す</button></div>`).join('')}` : ''}`;
  },
  settings() {
    return `<h2>設定</h2>
      <label>TOEICの受験日<input type="date" id="exam" value="${esc(settings.exam)}"></label>
      <h3 class="part">記録の同期</h3><p class="sub" style="margin-bottom:0">${esc(syncText())}</p>
      <label>GitHubのユーザー名<input id="owner" value="${esc(settings.owner)}" autocapitalize="off" autocomplete="off" spellcheck="false"></label>
      <label>記録用リポジトリ<input id="repo" value="${esc(settings.repo)}" autocapitalize="off" autocomplete="off" spellcheck="false"></label>
      <label>アクセストークン<input id="token" type="password" value="${esc(settings.token)}" autocomplete="off"></label>
      <button class="go" data-do="settings">保存して同期する</button>
      <h3 class="part">問題について</h3>
      <p class="sub">問題、正解、解説はClaudeが作ったものです。TOEICの出題形式は公式の案内に合わせています。SPIの公式サイトは出題内容を公開していないため、分野は就活サイトの一覧を参考にしています。<br><a href="https://www.iibc-global.org/toeic/test/lr/about/format.html" target="_blank" rel="noopener">TOEICの問題形式（IIBC公式）</a><br><a href="https://reashu.com/coverage-of-spi/" target="_blank" rel="noopener">SPIの出題分野（就活の教科書）</a></p>
      <p class="sub">TOEICはETSの登録商標です。SPIはリクルートマネジメントソリューションズの検査です。このアプリはどの会社とも関係ありません。<br>アプリの版：${APP_VERSION}</p>`;
  },
  result() {
    const c = shownCourse, day = days[shownDate] || todayDay(), s = score(day, c), miss = items(day, c).filter(x => day.answers[x.id] && !day.answers[x.id].ok);
    return `<h2>${isDone(day, c) ? `今日の${COURSE[c]}、終わり` : 'ここまでの結果'}</h2><div class="score">${s.ok}<small> / ${s.n}問</small></div><p class="sub">かかった時間 ${time(s.ms)}</p>
      ${(c === 'spi' ? ['gengo', 'higengo'] : ['vocab', 'p5', 'long']).map(t => bar(LABEL[t], score(day, t))).join('')}
      ${miss.length ? `<h3 class="part">間違えた${miss.length}問</h3><p class="sub" style="margin-bottom:0">明日もう一度出ます</p>${miss.map(x => `<div class="item">${esc(title(x.id))}<small>${esc(kindOf(x.id))}</small></div>`).join('')}` : s.n ? '<p>全問正解です。</p>' : ''}
      ${extraButton(c, 'ghost')}
      <button class="go" data-tab="home">今日の画面に戻る</button>`;
  },
};

function docHTML(q) {
  const t = esc(q.long.text);
  return `<div class="doc" lang="en">${q.long.part === 6 ? t.replace(/\[([1-4])\]/g, (_, n) => `<span class="blank ${+n === q.no ? 'now' : ''}">${n}</span>`) : t}</div>`;
}
function quizHTML() {
  const id = quiz.queue[quiz.i], q = BY_ID[id], { pick, checked } = quiz, ok = pick === q.a;
  const again = trail(days).some(h => h.id === id && h.date < quiz.day.date);
  const kind = q.spi ? `SPI ${LABEL[typeOf(id)]}　${q.tag}` : q.w ? '単語　意味を選ぶ' : q.long ? `Part ${q.long.part}　${q.long.kind}` : 'Part 5　短文穴埋め';
  const table = q.table ? `<table class="fig">${q.table.map((r, i) => `<tr>${r.map((x, k) => i && k ? `<td>${esc(x)}</td>` : `<th>${esc(x)}</th>`).join('')}</tr>`).join('')}</table>` : '';
  const body = q.spi ? `${table}<p class="q spi">${esc(q.q)}</p>` : q.w ? `<p class="word" lang="en">${esc(q.w)}</p><p class="eg" lang="en">${esc(q.en)}</p>`
    : q.long ? docHTML(q) + `<p class="q" lang="${q.long.part === 6 ? 'ja' : 'en'}">${q.long.part === 6 ? `${q.no} に入るものを選んでください` : esc(q.q)}</p>`
    : `<p class="q" lang="en">${esc(q.q)}</p>`;
  return `<div class="bar"><button data-do="quit" aria-label="中断して今日の画面に戻る">×</button><div class="track"><b style="width:${(quiz.i + (checked ? 1 : 0)) / quiz.queue.length * 100}%"></b></div><span>${quiz.i + 1} / ${quiz.queue.length}</span></div>
    <p class="kind">${kind}${again ? '　復習' : ''}</p>${body}
    <div ${q.w || q.spi ? '' : 'lang="en"'}>${q.c.map((c, i) => `<button class="choice ${checked && i === q.a ? 'hit' : ''}" data-pick="${i}" aria-pressed="${pick === i}" ${checked ? 'disabled' : ''}><span class="o ${pick === i ? 'on' : ''}">${q.spi ? i + 1 : 'ABCD'[i]}</span><span>${esc(c)}</span>${checked && i === q.a ? '<em lang="ja">正解</em>' : checked && pick === i ? '<em lang="ja">選んだ答え</em>' : ''}</button>`).join('')}</div>
    ${checked ? `<div class="why" id="why"><div class="head"><h3>${ok ? '正解' : '不正解'}</h3><button class="flag" data-do="flag">${flagged(quiz.day, id) ? '報告を取り消す' : 'この問題はおかしい'}</button></div>${q.why ? `<p class="steps">${esc(q.why)}</p>` : ''}${q.jp ? `<p>${esc(q.jp)}</p>` : ''}${q.tag ? `<p class="sub">分野：${esc(q.tag)}</p>` : ''}${ok ? '' : '<p class="again">明日もう一度出ます</p>'}</div>` : ''}
    <div class="foot">${checked ? `<button class="go" data-do="next">${quiz.i + 1 < quiz.queue.length ? '次の問題へ' : '結果を見る'}</button>` : `<button class="go" data-do="check" ${pick == null ? 'disabled' : ''}>答え合わせ</button>`}</div>`;
}

function draw(move) {
  document.body.classList.toggle('quiz', !!quiz);
  const app = $('#app');
  app.innerHTML = quiz ? quizHTML() : V[tab]();
  if (move) { app.classList.remove('move'); void app.offsetWidth; app.classList.add('move'); scrollTo(0, 0); } else app.classList.remove('move');
  $('#nav').innerHTML = [['home', '今日'], ['review', '復習'], ['record', '記録'], ['settings', '設定']].map(([k, t]) => `<button data-tab="${k}" ${k === tab || (k === 'home' && tab === 'result') ? 'aria-current="page"' : ''}>${t}</button>`).join('');
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 3000); }

// ---------- 操作 ----------

// 画面を見ている時間だけを数える（1問5分まで）
const clock = { run() { if (quiz && !quiz.checked && !document.hidden) quiz.since = Date.now(); }, stop() { if (quiz?.since) { quiz.ms += Date.now() - quiz.since; quiz.since = 0; } } };
function begin(day, queue) {
  if (!queue.length) return;
  quiz = { day, queue, i: 0, pick: null, checked: false, ms: 0, since: 0 };
  clock.run(); draw(true);
}
let shownCourse = 'toeic';
let shownDate = today();  // 結果を出す日（日付が変わる前に始めた分にも対応）
function leave(to) { shownDate = quiz.day.date; shownCourse = courseOf(quiz.queue[0]); quiz = null; tab = to; draw(true); sync(); }

function setFlag(day, id, on) { day.flags[id] = { on, at: new Date().toISOString() }; keep(day); }

const DO = {
  start({ course }) { const day = todayDay(); begin(day, items(day, course).filter(s => !day.answers[s.id] && BY_ID[s.id]).map(s => s.id)); },
  extra({ course }) {
    const day = todayDay(), ids = leftReviews(course).map(r => r.id);
    items(day, course).push(...ids.map(id => ({ id, x: 1 })));
    begin(day, items(day, course).filter(s => !day.answers[s.id]).map(s => s.id));
  },
  result({ course }) { shownCourse = course; shownDate = today(); tab = 'result'; draw(true); },
  check() {
    clock.stop();
    const id = quiz.queue[quiz.i], q = BY_ID[id];
    quiz.checked = true;
    quiz.checkedAt = Date.now();
    quiz.day.answers[id] = { pick: quiz.pick, ok: quiz.pick === q.a, ms: Math.min(quiz.ms, 300000), at: new Date().toISOString() };
    keep(quiz.day);
    draw();
    const h = $('#why').getBoundingClientRect(), foot = $('.foot').offsetHeight;
    if (h.bottom > innerHeight - foot) scrollBy({ top: Math.min(h.bottom - innerHeight + foot + 8, h.top - 80) });
  },
  next() {
    // 「答え合わせ」と同じ場所なので、続けて2回押しても解説を飛ばさない
    if (Date.now() - quiz.checkedAt < 500) return;
    if (quiz.i + 1 >= quiz.queue.length) return leave('result');
    const same = setOf(quiz.queue[quiz.i]) === setOf(quiz.queue[quiz.i + 1]);
    Object.assign(quiz, { i: quiz.i + 1, pick: null, checked: false, ms: 0, since: 0 });
    clock.run(); draw(true);
    // 長文の2問目からは、本文ではなく設問の位置から始める
    if (same && BY_ID[quiz.queue[quiz.i]].long.part === 7) $('.q').scrollIntoView({ block: 'center' });
  },
  quit() { leave('home'); },
  flag() {
    const id = quiz.queue[quiz.i], y = scrollY;
    setFlag(quiz.day, id, !flagged(quiz.day, id)); draw(); scrollTo(0, y);
    toast(flagged(quiz.day, id) ? '記録しました。次に問題を足すときに見直します' : '取り消しました');
  },
  async settings() {
    const v = id => $('#' + id).value.trim(), old = settings;
    settings = { ...settings, owner: v('owner'), repo: v('repo'), token: v('token'), exam: v('exam') || DEFAULTS.exam };
    save('settings', settings);
    if (old.owner !== settings.owner || old.repo !== settings.repo) save('sync', {});
    if (!settings.token) { draw(); return toast('保存しました'); }
    // リポジトリが見えない場合も一覧は404になるので、先に確かめる
    try { const r = await gh(''); if (r.status === 404) throw new Error(REASON[404]); } catch (e) { syncError = e.message; draw(); return toast('同期できませんでした'); }
    await sync();
    if (tab === 'settings') draw();
    toast(syncError ? '同期できませんでした' : '同期しました');
  },
};

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  if (b.dataset.tab) { tab = b.dataset.tab; draw(true); }
  else if (b.dataset.pick) { const y = scrollY; quiz.pick = +b.dataset.pick; draw(); scrollTo(0, y); }
  else if (b.dataset.unflag) { const y = scrollY; setFlag(days[b.dataset.date], b.dataset.unflag, false); draw(); scrollTo(0, y); toast('取り消しました'); sync(); }
  else if (b.dataset.do) DO[b.dataset.do](b.dataset);
});

// 画面を離れるときに同期し、戻ったときは日付と新しい版を確かめる
let shown = today();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { clock.stop(); sync(); return; }
  clock.run();
  if (!quiz && tab !== 'settings') { if (shown !== today()) tab = 'home'; draw(); }
  shown = today();
  if (!quiz) sync();
  navigator.serviceWorker?.getRegistration().then(r => r?.update()).catch(() => {});
});
addEventListener('online', () => sync());

if ('serviceWorker' in navigator) {
  const had = !!navigator.serviceWorker.controller;
  let fresh = false;
  // 問題を解いている最中は読み込み直さない
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !fresh) { fresh = true; if (!quiz && tab !== 'settings') location.reload(); } });
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
navigator.storage?.persist?.().catch(() => {});

draw();
sync();
