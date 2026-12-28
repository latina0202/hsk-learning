/* HSK 3.0 Level 1 mock tests: exam screen, results and progress. It gets its helpers from app.js and stores everything in S.mock:
   a = attempts {id: {t: test, m: mode, at, ans: 40 letters, sec}}, live = the test being taken now. */
const MOCK = ({ S, esc, two, player, save, local, touch, toast, show, close, render, BY, pref, setPref, hasGrammar }) => {
  const PARTS = [
    ['L1', 'Nghe', '第一部分', 'Nghe cụm từ rồi chọn hình đúng.', '听短语，选择正确图片，每题听两次。'], ['L2', 'Nghe', '第二部分', 'Nghe câu hỏi rồi chọn câu trả lời đúng.', '听问题，选择正确回答，每题听两次。'],
    ['L3', 'Nghe', '第三部分', 'Nghe hội thoại ngắn rồi chọn hình phù hợp nhất, A đến F.', '听对话，选择最匹配的图片，每题听两次。'], ['L4', 'Nghe', '第四部分', 'Nghe một đoạn ngắn và một câu hỏi, rồi chọn đáp án đúng.', '听句子和问题，选择正确答案，每题听两次。'],
    ['R1', 'Đọc', '第一部分', 'Đọc câu rồi chọn hình phù hợp, A đến F.'], ['R2', 'Đọc', '第二部分', 'Chọn câu trả lời cho từng câu hỏi, A đến F.'],
    ['R3', 'Đọc', '第三部分', 'Chọn từ đúng để điền vào chỗ trống, A đến F.'], ['R4', 'Đọc', '第四部分', 'Đọc đoạn ngắn rồi trả lời câu hỏi có dấu ★.']];
  const NAMES = ['Nghe 1: chọn hình', 'Nghe 2: chọn câu trả lời', 'Nghe 3: hội thoại và hình', 'Nghe 4: nghe hiểu', 'Đọc 1: câu và hình', 'Đọc 2: hỏi và đáp', 'Đọc 3: điền từ', 'Đọc 4: đọc hiểu'];
  const TOPIC = { info: 'Thông tin cá nhân', family: 'Gia đình', school: 'Trường học', work: 'Công việc', food: 'Ăn uống', shop: 'Mua sắm', date: 'Ngày tháng', time: 'Thời gian', weather: 'Thời tiết', trans: 'Đi lại', daily: 'Sinh hoạt hằng ngày', health: 'Sức khỏe', place: 'Nơi chốn' };
  /* grammar titles are the ones of the Grammar tab, so a weak point can open its lesson */
  const GRAM = { mw: 'Measure words', he: '和 to join nouns', prog: '在 for actions in progress', jiao: '叫 and 姓 for names', sui: '岁 for age', wh: '什么, 谁 and 哪儿', de: '的 for possession', ji: '几 and 多少', newle: '了 for a new situation', xiang: '想, 要 and 会', qing: '请 and 不要', kuai: '块 for money', zai: '在 for place', date: 'Dates and weekdays', time: 'Time words before the verb', you: '有 and 没有', zenme: '怎么 and 怎么样', dian: '点 and 半 for clock time', shi: '是 to say what something is', ma: '吗 questions', hen: '很 with adjectives', tai: '太…了 and 不太', qu: '去 and 来', thereis: '有 for "there is"', lema: '了吗 to ask if it is done', ba: '吧 for suggestions', le: '了 for completed actions', neng: '能 and 可以', huif: '会 for what will happen', vnv: 'Verb + 不 + verb questions', bu: '不 and 没', ye: '都 and 也', ne: '呢 to ask back', haoma: '好吗, 对吗 and 是吗', yidianr: '有点儿' };
  const INFO = 300, TEST = 2100, AF = 'ABCDEF', $ = s => document.querySelector(s), no2 = n => String(n).padStart(2, '0'), clockText = s => `${no2(Math.floor(Math.max(0, s) / 60))}:${no2(Math.max(0, s) % 60)}`;
  const btn = (act, k, text, cls = '', off = false) => `<button class="btn sm ${cls}" data-act="${act}" data-k="${esc(k)}" ${off ? 'disabled' : ''}>${text}</button>`;

  /* ---------- questions ---------- */
  const cache = {};
  function test(t) {
    if (cache[t]) return cache[t];
    const out = { qs: [], bank: {}, ex: {} };
    const read = (s, n) => s.trim().split('\n').forEach(line => {
      const a = line.split('|'), k = a[0], p = k.slice(0, 2);
      if (/[POB]$/.test(k)) { out.bank[p] = { kind: k[2], items: a[1].split(';'), vi: a[2]?.split(';') || [] }; return; }
      const e = k.endsWith('E'), q = { p, text: a[1], vi: a[2] };
      if (p === 'L1') { q.pics = a[3].split(';'); q.vi = a[2]; q.ans = a[4]; }
      else if (p === 'L2') { q.opts = a[3].split(';'); q.optsVi = a[4].split(';'); q.ans = a[5]; }
      else if (/4/.test(p)) { q.ask = a[3]; q.askVi = a[4]; q.opts = a[5].split(';'); q.optsVi = a[6].split(';'); q.ans = a[7]; }
      else q.ans = a[3];
      if (e) { q.id = `${n}-${k}-1`; out.ex[p] = q; return; }
      [q.g, q.topic, q.why] = a.slice(-3); q.i = out.qs.length; q.id = `${n}-${p}-${q.i % 5 + 1}`; out.qs.push(q);
    });
    read(MOCK_EXAMPLES, 0); read(MOCK_TESTS[t - 1], t); return cache[t] = out;
  }
  const partOf = i => Math.floor(i / 5);

  /* ---------- characters with pinyin above each word, as in the Level 1 paper ---------- */
  const EXTRA = { 说话人: 'shuōhuàrén', 小月: 'Xiǎoyuè', 大明: 'Dàmíng', 小李: 'Xiǎo Lǐ', 小白: 'Xiǎobái', 王: 'Wáng', 杯: 'bēi', 哪国人: 'nǎ guó rén', 只: 'zhī', 打电话: 'dǎ diànhuà', 做饭: 'zuò fàn', 下雨: 'xià yǔ', 没事: 'méi shì', 一下: 'yíxià' };
  const pin = w => EXTRA[w] || (BY().get(w)?.[1] || '').split(' ').reduce((a, b) => a + (a && /^[aeoāáǎàēéěèōóǒò]/i.test(b) ? '’' : '') + b, '');
  const syl = w => EXTRA[w]?.split(' ')[0] || (BY().get(w)?.[1] || '').split(' ')[0];
  const has = { has: w => !!EXTRA[w] || BY().has(w) };
  function words(t) { const out = []; for (let i = 0; i < t.length;) { let n = 5; while (n > 0 && !has.has(t.substr(i, n))) n--; out.push(t.substr(i, n || 1)); i += n || 1; } return out; }
  function rub(t, gap = '') {
    let start = /[，。？！]/.test(t);                                    // a sentence starts with a capital, a word does not
    const ws = words(t), four = w => w && /[àèìòùǜ]/.test(syl(w));            // 不 and 一 are written as they sound, as in the sample paper: bú huì, yí gè, yì běn
    return `<span class="rb" lang="zh">${ws.map((w, i) => {
      if (w === '（') return '<span class="gap">（'; if (w === '）') return `${gap ? rub(gap) : '<i></i>'}）</span>`;
      if (!has.has(w)) { if (/[。？！]/.test(w)) start = true; return w; }
      let p = pin(w); const nx = has.has(ws[i + 1] || '') ? ws[i + 1] : ''; if (w === '不' && four(nx)) p = 'bú'; if (w === '一' && nx && !/[十期第]/.test(ws[i - 1] || '') && !/^[号月十]/.test(nx)) p = four(nx) || nx === '个' ? 'yí' : 'yì'; if (start) { p = p[0].toUpperCase() + p.slice(1); start = false; } return `<ruby>${w}<rt>${p}</rt></ruby>`;
    }).join('')}</span>`;
  }

  /* ---------- recordings: audio/m/0.js has the examples, 1.js to 5.js the tests ---------- */
  const files = {}, loadClips = n => files[n] ||= new Promise(ok => { const e = document.createElement('script'); e.src = `audio/m/${n}.js`; e.onload = () => ok(true); e.onerror = () => { files[n] = null; ok(false); }; document.head.append(e); });
  let playing = '';
  function mark() { document.querySelectorAll('[data-clip]').forEach(b => { const on = b.dataset.clip === playing; b.classList.toggle('on', on); b.querySelector('.lb').textContent = on ? 'Đang phát' : label(b.dataset.clip); b.disabled = !on && used(b.dataset.clip); }); }
  const limited = id => view === 'run' && live()?.m === 'exam' && !id.startsWith('0-');
  const plays = id => live()?.plays?.[id] || 0, used = id => limited(id) && plays(id) >= 2;
  const label = id => limited(id) ? (plays(id) >= 2 ? 'Đã nghe 2 lần' : `Nghe (còn ${2 - plays(id)} lần)`) : 'Nghe';
  const listen = (id, cls = '') => `<button class="btn sm ${cls}" data-act="mplay" data-k="${id}" data-clip="${id}" ${used(id) ? 'disabled' : ''}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg><span class="lb">${label(id)}</span></button>`;
  async function play(id) {
    if (playing === id) { if (!limited(id)) { stop(); } return; }         // an exam recording runs to its end
    if (used(id)) return;
    stop(); playing = id; mark(); const n = +id[0]; await loadClips(n); if (playing !== id) return;
    const src = window.HSK_MOCK?.[id];
    if (!src) { stop(); return toast('Chưa tải được âm thanh. Kiểm tra mạng rồi bấm lại.'); }
    player.src = 'data:audio/mpeg;base64,' + src; player.defaultPlaybackRate = player.playbackRate = !limited(id) && pref.slow ? .75 : 1;
    try { await player.play(); if (limited(id) && live()) { const l = live(); (l.plays ||= {})[id] = plays(id) + 1; put(); } } catch (e) { if (e.name !== 'AbortError') toast('Chưa phát được âm thanh. Bấm lại để thử.'); if (playing === id) stop(); }
  }
  function stop() { if (!playing) return; playing = ''; player.pause(); mark(); }
  player.addEventListener('ended', () => { if (playing) { playing = ''; mark(); } });

  /* ---------- the test being taken ---------- */
  let view = 'hub', shown = '', filter = 'wrong', warned = false;
  const live = () => S.mock.live && !S.mock.live.gone ? S.mock.live : null;
  const put = () => { S.mock.live.t = Date.now(); save(); };
  const left = l => l.m === 'exam' ? Math.ceil((l.end - Date.now()) / 1000) : l.left;
  const answered = l => [...l.ans].filter(c => c !== '-').length;
  function begin(k) {
    const [t, m] = k.split('/'); stop(); warned = false; const exam = m === 'exam';
    S.mock.live = { t: Date.now(), n: +t, m, stage: exam ? 'info' : 'test', end: Date.now() + INFO * 1000, left: TEST, ans: '-'.repeat(40), flag: [], plays: {}, part: 0, no: 'H' + no2(t) + String(Date.now()).slice(-6), name: S.set.name || '' };
    save(); view = 'run'; loadClips(0); loadClips(+t); close(); render(); scrollTo(0, 0);
  }
  function enter() { const l = live(); if (!l) return; const e = $('#mname'); if (e) l.name = e.value.trim().slice(0, 40); l.stage = 'test'; l.end = Date.now() + TEST * 1000; put(); render(); scrollTo(0, 0); }
  function submit(auto) {
    const l = live(); if (!l) return; stop(); const id = Date.now().toString(36);
    (S.mock.a ||= {})[id] = { t: l.n, m: l.m, at: Date.now(), ans: l.ans, sec: Math.min(TEST, TEST - Math.max(0, left(l))) };
    S.mock.live = { t: Date.now(), gone: 1 }; touch(); const here = view === 'run'; close();
    if (here) { view = 'result'; shown = id; filter = 'wrong'; render(); scrollTo(0, 0); } else render();
    if (auto) toast('Hết giờ. Bài đã được nộp.');
  }
  function tick() {
    const l = live(); if (!l) return; const run = view === 'run' && !!$('#mclock');
    if (l.m === 'practice') { if (!run || document.hidden) return; l.left--; if (l.left % 10 === 0) local(); }
    const s = left(l);
    if (s <= 0) { if (l.stage === 'info') { if (run) enter(); else { l.stage = 'test'; l.end += TEST * 1000; put(); if (left(l) <= 0) submit(true); } } else submit(true); return; }
    if (run) { const c = $('#mclock'); c.textContent = clockText(s); c.classList.toggle('bad', l.stage === 'test' && s <= 300); if (l.stage === 'test' && s === 300 && !warned) { warned = true; toast('Còn 5 phút.'); } }
  }
  setInterval(tick, 1000);
  addEventListener('pagehide', () => { if (live()) local(); });

  function choose(k) {
    const l = live(); if (!l) return; const [i, c] = k.split('/'); l.ans = l.ans.slice(0, i) + (l.ans[i] === c ? '-' : c) + l.ans.slice(+i + 1); put();
    document.querySelectorAll(`[data-q="${i}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === l.ans[i])));
    const g = $(`[data-gap="${i}"]`); if (g) { const t = test(l.n), q = t.qs[i], v = l.ans[i]; g.innerHTML = rub(q.text, v === '-' ? '' : t.bank.R3.items[AF.indexOf(v)]); }
    progress();
  }
  function flag(i) { const l = live(); if (!l) return; i = +i; l.flag = l.flag.includes(i) ? l.flag.filter(x => x !== i) : [...l.flag, i]; put(); const on = l.flag.includes(i), b = $(`[data-act=mflag][data-k="${i}"]`); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Đã đánh dấu' : 'Đánh dấu'; progress(); }
  function progress() { const l = live(), n = answered(l); $('#mcount').textContent = `${n}/40 câu đã làm`; $('#mbar i').style.width = n / .4 + '%'; document.querySelectorAll('.mnav [data-act=mgo]').forEach(b => { const i = +b.dataset.k; b.className = cell(l, i); b.setAttribute('aria-label', cellName(l, i)); }); }
  const cell = (l, i) => (l.ans[i] !== '-' ? 'done ' : '') + (l.flag.includes(i) ? 'flag' : ''), cellName = (l, i) => `Câu ${i + 1}, ${l.ans[i] !== '-' ? 'đã làm' : 'chưa làm'}${l.flag.includes(i) ? ', đã đánh dấu' : ''}`;
  function go(i) { const l = live(); if (!l) return; i = +i; stop(); if ($('#player[open]')) close(); if (partOf(i) !== l.part) { l.part = partOf(i); put(); render(); } $('#mq' + i)?.scrollIntoView({ block: 'start' }); $('#mq' + i)?.focus({ preventScroll: true }); }
  function part(p) { const l = live(); if (!l) return; stop(); l.part = +p; put(); render(); scrollTo(0, 0); }
  function ask() {
    const l = live(), miss = [...l.ans].map((c, i) => c === '-' ? i : -1).filter(i => i >= 0), nums = a => `<p class="mnav">${a.map(i => `<button class="${cell(l, i)}" data-act="mgo" data-k="${i}" aria-label="${cellName(l, i)}">${i + 1}</button>`).join('')}</p>`;
    show(`<h2>Nộp bài?</h2><p style="margin-top:12px">Bạn đã làm ${answered(l)}/40 câu. Nộp rồi thì không sửa được nữa.</p>${miss.length ? `<h3>Chưa làm</h3>${nums(miss)}` : ''}${l.flag.length ? `<h3>Đã đánh dấu</h3>${nums([...l.flag].sort((a, b) => a - b))}` : ''}<div class="row two">${btn('close', '', 'Làm tiếp', 'ghost')}${btn('msubmit', '', 'Nộp bài')}</div>`);
  }

  /* ---------- pages ---------- */
  const letters = (i, skip, l) => `<div class="lets">${[...AF].filter(c => c !== skip).map(c => `<button data-act="mpick" data-k="${i}/${c}" data-q="${i}" data-c="${c}" aria-pressed="${l.ans[i] === c}" aria-label="Câu ${i + 1}, chọn ${c}">${c}</button>`).join('')}</div>`;
  const options = (q, l) => `<div class="mopts ${q.pics ? 'mpics' : ''}">${(q.pics || q.opts).map((o, k) => { const c = AF[k]; return `<button data-act="mpick" data-k="${q.i}/${c}" data-q="${q.i}" data-c="${c}" aria-pressed="${l.ans[q.i] === c}" aria-label="Câu ${q.i + 1}, chọn ${c}${q.opts ? ': ' + esc(o) : ''}"><b>${c}</b>${q.pics ? mockPic(o) : rub(o)}</button>`; }).join('')}</div>`;
  const bankView = b => b.kind === 'P' ? `<div class="mbank">${b.items.map((x, i) => `<figure>${mockPic(x)}<figcaption>${AF[i]}</figcaption></figure>`).join('')}</div>` : `<div class="mbank ${b.kind === 'B' ? 'mw6' : 'mtext'}">${b.items.map((x, i) => `<div><b>${AF[i]}</b>${rub(x)}</div>`).join('')}</div>`;
  function example(p, q) {
    const body = p[0] === 'L' ? listen(q.id, 'ghost') : rub(q.text) + (q.ask ? `<p class="star">★ ${rub(q.ask)}</p>` : '');
    const opts = q.pics || q.opts ? `<div class="mopts ${q.pics ? 'mpics' : ''}">${(q.pics || q.opts).map((o, k) => `<div><b>${AF[k]}</b>${q.pics ? mockPic(o) : rub(o)}</div>`).join('')}</div>` : '';
    return `<div class="mex"><p class="small" lang="zh">例如：</p>${body}${opts}<p class="small"><span lang="zh">正确答案：</span><b>${q.ans}</b></p></div>`;
  }
  function question(q, t, l) {
    const p = q.p, on = l.flag.includes(q.i);
    return `<section class="mq" id="mq${q.i}" tabindex="-1" aria-label="Câu ${q.i + 1}"><div class="mqh"><b>${q.i + 1}</b>${p[0] === 'L' ? listen(q.id) : ''}<button class="mflag" data-act="mflag" data-k="${q.i}" aria-pressed="${on}">${on ? 'Đã đánh dấu' : 'Đánh dấu'}</button></div>
      ${p[0] === 'R' ? `<div ${p === 'R3' ? `data-gap="${q.i}"` : ''}>${rub(q.text, p === 'R3' && l.ans[q.i] !== '-' ? t.bank.R3.items[AF.indexOf(l.ans[q.i])] : '')}</div>${q.ask ? `<p class="star">★ ${rub(q.ask)}</p>` : ''}` : ''}
      ${q.pics || q.opts ? options(q, l) : letters(q.i, t.ex[p].ans, l)}</section>`;
  }
  function run() {
    const l = live(), t = test(l.n), exam = l.m === 'exam', top = (r) => `<div class="mtop"><div>${btn('mleave', '', 'Thoát', 'ghost')}<span class="mname">Mock Test ${no2(l.n)}<span class="small">${exam ? 'Thi thật' : 'Luyện tập'}</span></span><time id="mclock" role="timer" aria-label="Thời gian còn lại">${clockText(left(l))}</time>${r}</div>${l.stage === 'test' ? `<span class="bar" id="mbar"><i style="width:${answered(l) / .4}%"></i></span>` : ''}</div>`;
    if (l.stage === 'info') return `<div class="mexam">${top('')}<form id="minfo" class="fr minfo"><h1 class="sub" lang="zh">HSK（一级）</h1><p>Bạn có tối đa 5 phút để điền thông tin. Sau đó là 35 phút làm bài, tổng cộng 40 phút.</p>
      <label>Họ và tên<input id="mname" maxlength="40" autocomplete="name" value="${esc(l.name)}"></label>
      <div class="row small"><span>Số báo danh <b>${esc(l.no)}</b></span><span>Đề <b>${no2(l.n)}</b></span><span>40 câu, 200 điểm</span></div>
      <ul class="pats"><li>Mỗi câu nghe được mở tối đa 2 lần.</li><li>Bấm vào đáp án để chọn, bấm lại để bỏ. Bài được lưu tự động.</li><li>Thoát ra thì đồng hồ vẫn chạy. Hết giờ, bài tự nộp.</li></ul><button class="btn">Vào làm bài</button></form></div>`;
    const [p, kind, name, hint, cn] = PARTS[l.part], qs = t.qs.slice(l.part * 5, l.part * 5 + 5), b = t.bank[p];
    return `<div class="mexam">${top(btn('mask', '', 'Nộp bài'))}
      <div class="mgrid"><div><h1 class="sub"><span lang="zh">${p[0] === 'L' ? '听力' : '阅读'}</span> <span lang="zh">${name}</span></h1><p lang="zh">第 ${l.part * 5 + 1}～${l.part * 5 + 5} 题${cn ? '，' + cn : ''}</p><p class="small mhint">${hint}</p>${p[0] === 'L' && !exam ? `<div>${two('mslow', pref.slow, 'Tốc độ thường', 'Chậm')}</div>` : ''}
        ${example(p, t.ex[p])}${b ? bankView(b) : ''}${qs.map(q => question(q, t, l)).join('')}
        <div class="row two">${btn('mpart', l.part - 1, 'Phần trước', 'ghost', l.part === 0)}${l.part < 7 ? btn('mpart', l.part + 1, 'Phần tiếp') : btn('mask', '', 'Nộp bài')}</div></div>
      <aside class="fr"><p class="small" id="mcount">${answered(l)}/40 câu đã làm</p>${['Nghe', 'Đọc'].map((x, h) => `<div><p class="small">${x}</p><p class="mnav">${Array.from({ length: 20 }, (_, i) => i + h * 20).map(i => `<button class="${cell(l, i)}" data-act="mgo" data-k="${i}" aria-label="${cellName(l, i)}">${i + 1}</button>`).join('')}</p></div>`).join('')}<p class="small mkey"><i class="done"></i>đã làm <i class="flag"></i>đánh dấu</p></aside></div></div>`;
  }

  const right = (a, q) => a.ans[q.i] === q.ans;
  const score = a => { const s = [0, 0]; test(a.t).qs.forEach(q => { if (right(a, q)) s[q.i < 20 ? 0 : 1] += 5; }); return [s[0] + s[1], ...s]; };
  const attempts = () => Object.entries(S.mock.a || {}).filter(([, a]) => MOCK_TESTS[a.t - 1] && a.ans?.length === 40).sort((x, y) => x[1].at - y[1].at);
  const date = ms => new Date(ms).toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric', year: 'numeric' });
  const bar = (v, n) => `<span class="bar"><i style="width:${n ? v / n * 100 : 0}%"></i></span>`;
  const pr = (name, v, n, unit = '') => `<div class="pr"><span>${name}</span><span class="small">${v}/${n}${unit}</span>${bar(v, n)}</div>`;
  const STOP = new Set('的 了 是 我 你 他 她 它 们 我们 你们 他们 她们 在 不 有 这 那 个 吗 很 和 也 都 说话人 王 小月 大明 小李 小白 您 呢 吧 杯 哪国人 一 二 三 四 五 六 七 八 九 十'.split(' '));
  function points(list) {                                                      // what the missed questions have in common
    const g = new Map, w = new Map, tp = new Map, add = (m, k) => k && m.set(k, (m.get(k) || 0) + 1), byN = m => [...m].sort((a, b) => b[1] - a[1]);
    for (const [t, q] of list) { add(g, GRAM[q.g]); add(tp, TOPIC[q.topic]); const c = AF.indexOf(q.ans), b = t.bank[q.p], own = q.opts?.[c] || (b && b.kind !== 'P' ? b.items[c] : ''); new Set(words(q.text.replace(/[男女]：/g, '') + '。' + (q.ask || '') + '。' + own)).forEach(x => has.has(x) && !STOP.has(x) && !/^[\s，。]$/.test(x) && add(w, x)); }
    return { g: byN(g), w: byN(w), t: byN(tp) };
  }
  const gram = ([t, n], unit) => `<div class="r item"><span><b lang="zh-Hans">${esc(t)}</b><span class="small">${unit(n)}</span></span>${hasGrammar(t) ? btn('gram', t, 'Xem lại', 'ghost') : ''}</div>`;
  function reviewItem(a, t, q) {
    const ok = right(a, q), me = a.ans[q.i], b = t.bank[q.p], c = AF.indexOf(q.ans), L = q.p[0] === 'L';
    const pick = (x, cls, k) => `<div class="${cls}"><b>${k}</b>${x}</div>`, cls = k => k === q.ans ? 'yes' : k === me ? 'no' : '';
    let opts;
    if (q.pics) opts = `<div class="mopts mpics">${q.pics.map((o, k) => pick(mockPic(o), cls(AF[k]), AF[k])).join('')}</div>`;
    else if (q.opts) opts = `<div class="mopts">${q.opts.map((o, k) => pick(`<span>${rub(o)}<span class="small">${esc(q.optsVi[k])}</span></span>`, cls(AF[k]), AF[k])).join('')}</div>`;
    else { const item = k => b.kind === 'P' ? mockPic(b.items[k]) : `<span>${rub(b.items[k])}<span class="small">${esc(b.vi[k])}</span></span>`; opts = `<div class="mopts ${b.kind === 'P' ? 'mpics' : ''}">${me !== '-' && !ok ? pick(item(AF.indexOf(me)), 'no', me) : ''}${pick(item(c), 'yes', q.ans)}</div>`; }
    const text = q.p === 'L3' ? q.text.split(';').map(x => `<p><span class="small" lang="zh">${x.slice(0, 2)}</span>${rub(x.slice(2))}</p>`).join('') : `<p>${rub(q.text, q.p === 'R3' ? b.items[c] : '')}</p>`;
    return `<section class="mq"><div class="mqh"><b>${q.i + 1}</b><span class="${ok ? 'ok' : 'bad'}">${ok ? 'Đúng' : me === '-' ? 'Chưa làm' : 'Sai'}</span><span class="small">${me === '-' ? '' : `Bạn chọn ${me}. `}Đáp án đúng: ${q.ans}</span>${L ? listen(q.id, 'ghost') : ''}</div>
      ${text}<p class="small">${esc(q.vi).replace(/;/g, ' ')}</p>${q.ask ? `<p class="star">${L ? '<span class="small" lang="zh">问：</span>' : '★ '}${rub(q.ask)}</p><p class="small">${esc(q.askVi)}</p>` : ''}${opts}<p class="mwhy"><b>Giải thích.</b> ${esc(q.why)}</p></section>`;
  }
  function result() {
    const a = S.mock.a[shown], t = test(a.t), [all, li, re] = score(a), miss = t.qs.filter(q => !right(a, q)), P = points(miss.map(q => [t, q])), list = filter === 'wrong' ? miss : t.qs;
    return `<div class="row mback">${btn('mhub', '', 'Tất cả đề', 'ghost')}${btn('mstart', a.t, 'Làm lại đề này')}</div>
    <div class="bento"><section class="tile s5 teal"><span class="k">Mock Test ${no2(a.t)}</span><div class="num">${all}</div><p>trên 200 điểm, đúng ${40 - miss.length}/40 câu. ${all >= 120 ? 'Đạt' : 'Chưa đạt'} (cần 120).</p><p>${a.m === 'exam' ? 'Thi thật' : 'Luyện tập'}, ${date(a.at)}, làm trong ${clockText(a.sec)}</p></section>
      <section class="tile s7">${pr('Nghe', li, 100, ' điểm')}${pr('Đọc', re, 100, ' điểm')}<div class="mparts">${NAMES.map((n, p) => { const v = t.qs.filter(q => partOf(q.i) === p && right(a, q)).length; return `<span>${n}</span><b class="${v < 3 ? 'bad' : ''}">${v}/5</b>`; }).join('')}</div></section></div>
    ${miss.length ? `<div class="mcols"><section class="rail"><h2 class="gh">Ngữ pháp cần ôn</h2>${P.g.slice(0, 6).map(x => gram(x, n => `Sai ${n} câu`)).join('') || '<p class="in">Không có.</p>'}</section>
      <section class="rail"><h2 class="gh">Từ vựng cần ôn</h2><div class="in"><div class="words">${P.w.slice(0, 12).map(([w]) => `<div>${`<button class="say" data-say="${w}" aria-label="Nghe ${w}"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg></button>`}<span><b lang="zh">${w}</b> <span class="small">${esc(pin(w))}</span></span><span>${esc(BY().get(w)?.[3] || '')}</span></div>`).join('')}</div></div></section></div>` : ''}
    <div class="lvh mrev"><h2>Xem lại bài</h2>${two('mfilter', filter === 'all', `Câu sai (${miss.length})`, 'Tất cả (40)')}</div>${list.map(q => reviewItem(a, t, q)).join('') || '<p class="fr">Bạn làm đúng hết 40 câu.</p>'}`;
  }
  function hub() {
    const all = attempts(), l = live(), sum = MOCK_TESTS.map((_, i) => { const mine = all.filter(([, a]) => a.t === i + 1).map(([id, a]) => ({ id, a, s: score(a) })); return { mine, last: mine.at(-1), best: Math.max(0, ...mine.map(x => x.s[0])) }; });
    const parts = NAMES.map(() => [0, 0]), miss = []; for (const [, a] of all) { const t = test(a.t); for (const q of t.qs) { const p = parts[partOf(q.i)]; p[1]++; if (right(a, q)) p[0]++; else miss.push([t, q]); } }
    const P = points(miss), again = new Map; for (const [, q] of miss) again.set(q.id, (again.get(q.id) || 0) + 1);
    const twice = [...again].filter(x => x[1] > 1), g = P.g.filter(x => x[1] > 1).slice(0, 5), tp = P.t.filter(x => x[1] > 1).slice(0, 3);
    return `<h2 class="mh">HSK 3.0 Level 1 – Mock Test</h2><p class="small mhint">Mỗi đề 40 câu: 20 câu nghe, 20 câu đọc, khoảng 40 phút, 200 điểm, đạt từ 120. Câu hỏi được soạn riêng theo đề mẫu chính thức HSK 3.0 cấp 1.</p>
    ${l ? `<section class="tile s12 next mresume"><div><span class="k">Đang làm</span><h2>Mock Test ${no2(l.n)}</h2><p class="small">${l.m === 'exam' ? 'Thi thật, đồng hồ vẫn đang chạy' : 'Luyện tập'}, ${answered(l)}/40 câu</p></div><div class="row">${btn('mdrop', '', dropping ? 'Bấm lần nữa để bỏ' : 'Bỏ bài này', 'ghost')}${btn('mresume', '', 'Làm tiếp')}</div></section>` : ''}
    <div class="rail">${sum.map((x, i) => `<div class="r item"><span><b>Mock Test ${no2(i + 1)}</b><span class="small">${x.last ? `Lần gần nhất ${x.last.s[0]}, cao nhất ${x.best}, đã làm ${x.mine.length} lần` : 'Chưa làm'}</span></span>${btn('mstart', i + 1, x.last ? 'Làm lại' : 'Vào thi', x.last ? 'ghost' : '', !!l)}</div>`).join('')}</div>
    ${all.length ? `<div class="mcols"><section class="tile"><h3>So sánh 5 đề</h3>${sum.map((x, i) => x.last ? `<div class="mcmp"><b>${no2(i + 1)}</b><div>${pr('Nghe', x.last.s[1], 100)}${pr('Đọc', x.last.s[2], 100)}</div><strong>${x.last.s[0]}</strong></div>` : `<div class="mcmp"><b>${no2(i + 1)}</b><p class="small">Chưa làm</p></div>`).join('')}<p class="small">Điểm của lần làm gần nhất.</p></section>
      <section class="tile"><h3>Điểm yếu</h3>${parts.map((p, i) => [NAMES[i], ...p]).sort((a, b) => a[1] / a[2] - b[1] / b[2]).slice(0, 4).map(([n, v, k]) => pr(n, v, k, ' câu')).join('')}${tp.length ? `<p class="small">Chủ đề hay sai: ${tp.map(([n, k]) => `${n} (${k})`).join(', ')}</p>` : ''}</section></div>
    ${g.length || twice.length ? `<section class="rail mgap"><h2 class="gh">Lỗi lặp lại</h2>${twice.length ? `<p class="mtw small">${twice.length} câu bạn đã sai từ 2 lần: ${twice.slice(0, 8).map(([id]) => { const [t, p, n] = id.split('-'); return `đề ${no2(t)} câu ${PARTS.findIndex(x => x[0] === p) * 5 + +n}`; }).join(', ')}.</p>` : ''}${g.map(x => gram(x, n => `Sai ${n} lần`)).join('')}</section>` : ''}
    <section class="rail mgap"><h2 class="gh">Lịch sử</h2>${[...all].reverse().slice(0, more ? 999 : 5).map(([id, a]) => { const s = score(a); return `<div class="r item"><span><b>Mock Test ${no2(a.t)}: ${s[0]}</b><span class="small">Nghe ${s[1]}, đọc ${s[2]}. ${a.m === 'exam' ? 'Thi thật' : 'Luyện tập'}, ${date(a.at)}</span></span>${btn('mview', id, 'Xem lại', 'ghost')}</div>`; }).join('')}${all.length > 5 && !more ? `<div class="r item">${btn('mmore', '', `Xem tất cả ${all.length} lần`, 'ghost')}</div>` : ''}</section>` : ''}`;
  }
  let dropping = false, more = false;
  const start = t => show(`<div class="top"><button class="btn ghost sm" data-act="close">Close</button></div><h2>Mock Test ${no2(t)}</h2><div class="mmodes"><button data-act="mbegin" data-k="${t}/exam"><b>Thi thật</b><span class="small">40 phút, gồm 5 phút điền thông tin. Mỗi câu nghe tối đa 2 lần. Đồng hồ không dừng.</span></button><button data-act="mbegin" data-k="${t}/practice"><b>Luyện tập</b><span class="small">35 phút làm bài. Nghe lại bao nhiêu lần cũng được, có tốc độ chậm. Thoát ra thì đồng hồ dừng.</span></button></div><p class="small">Cả hai chế độ chỉ hiện đáp án sau khi nộp bài.</p>`);
  const page = () => { if (view === 'run' && !live()) view = 'hub'; if (view === 'result' && !S.mock.a?.[shown]) view = 'hub'; if (live()) { loadClips(0); loadClips(live().n); } return view === 'run' ? run() : view === 'result' ? result() : hub(); };
  return {
    page, enter, running: () => view === 'run' && !!live(), leave: () => { stop(); if (live()) local(); view = 'hub'; dropping = false; }, words, rub, pin, test,
    merge: o => { const m = S.mock; for (const id in o.a || {}) (m.a ||= {})[id] ||= o.a[id]; if (o.live && (o.live.t || 0) > (m.live?.t || 0)) m.live = o.live; },
    actions: { mstart: t => start(+t), mbegin: begin, mresume: () => { view = 'run'; render(); scrollTo(0, 0); }, mdrop: () => { if (!dropping) dropping = true; else { S.mock.live = { t: Date.now(), gone: 1 }; dropping = false; save(); } render(); },
      mleave: () => { stop(); local(); view = 'hub'; dropping = false; render(); scrollTo(0, 0); toast('Bài đã được lưu.'); }, mhub: () => { stop(); view = 'hub'; render(); scrollTo(0, 0); }, mview: id => { view = 'result'; shown = id; filter = 'wrong'; render(); scrollTo(0, 0); },
      mplay: play, mpick: choose, mflag: flag, mgo: go, mpart: part, mask: ask, msubmit: () => submit(false), mfilter: v => { stop(); filter = v ? 'all' : 'wrong'; render(); }, mslow: v => { setPref('slow', !!v); stop(); render(); }, mmore: () => { more = true; render(); } }
  };
};
