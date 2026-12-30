/* HSK 3.0 Level 1 and Level 2 mock tests: exam screen, results and progress. It gets its helpers from app.js and stores everything in S.mock:
   a = attempts {id: {t: test, m: mode, at, ans: one character a question, sec}}, live = the test being taken now. d = exam practice of the word groups {group/skill: {at, ans}}. Tests 1 to 5 are Level 1, 6 to 10 are Level 2. */
const MOCK = ({ S, esc, two, player, save, local, touch, toast, show, close, render, BY, pref, setPref, hasGrammar }) => {
  const PARTS1 = [
    ['L1', 'Nghe', '第一部分', 'Nghe cụm từ rồi chọn hình đúng.', '听短语，选择正确图片，每题听两次。'], ['L2', 'Nghe', '第二部分', 'Nghe câu hỏi rồi chọn câu trả lời đúng.', '听问题，选择正确回答，每题听两次。'],
    ['L3', 'Nghe', '第三部分', 'Nghe hội thoại ngắn rồi chọn hình phù hợp nhất, A đến F.', '听对话，选择最匹配的图片，每题听两次。'], ['L4', 'Nghe', '第四部分', 'Nghe một đoạn ngắn và một câu hỏi, rồi chọn đáp án đúng.', '听句子和问题，选择正确答案，每题听两次。'],
    ['R1', 'Đọc', '第一部分', 'Đọc câu rồi chọn hình phù hợp, A đến F.'], ['R2', 'Đọc', '第二部分', 'Chọn câu trả lời cho từng câu hỏi, A đến F.'],
    ['R3', 'Đọc', '第三部分', 'Chọn từ đúng để điền vào chỗ trống, A đến F.'], ['R4', 'Đọc', '第四部分', 'Đọc đoạn ngắn rồi trả lời câu hỏi có dấu ★.']];
  const PARTS2 = [
    ['L1', 'Nghe', '第一部分', 'Nghe một câu rồi chọn hình đúng.', '听一句话，选择正确图片，每题听两次。'], ['L2', 'Nghe', '第二部分', 'Nghe hội thoại rồi chọn hình phù hợp nhất, A đến F.', '听对话，选择最匹配的图片，每题听两次。'], ['L3', 'Nghe', '第二部分', 'Nghe hội thoại rồi chọn hình phù hợp nhất, A đến E.', '听对话，选择最匹配的图片，每题听两次。'],
    ['L4', 'Nghe', '第三部分', 'Nghe hội thoại ngắn và một câu hỏi, rồi chọn đáp án đúng.', '听对话，选择正确答案，每题听两次。'], ['L5', 'Nghe', '第三部分', 'Nghe hội thoại dài hơn và một câu hỏi, rồi chọn đáp án đúng.', '听对话，选择正确答案，每题听两次。'],
    ['R1', 'Đọc', '第一部分', 'Đọc câu rồi chọn hình phù hợp, A đến F.'], ['R2', 'Đọc', '第二部分', 'Chọn từ đúng để điền vào chỗ trống, A đến F.'], ['R3', 'Đọc', '第三部分', 'Chọn câu đi cùng với mỗi câu dưới đây, A đến F.'], ['R4', 'Đọc', '第三部分', 'Chọn câu đi cùng với mỗi câu dưới đây, A đến E.'], ['R5', 'Đọc', '第四部分', 'Đọc đoạn ngắn rồi trả lời câu hỏi có dấu ★.'],
    ['W1', 'Viết', '第一部分', 'Mỗi từ có một chữ thiếu một bộ phận (khung nét đứt). Chọn bộ phận đúng, A đến F.'], ['W2', 'Viết', '第二部分', 'Viết chữ Hán đúng với pinyin trong ngoặc. Bạn cần bàn phím gõ tiếng Trung (pinyin hoặc viết tay).']];
  const NAMES1 = ['Nghe 1: chọn hình', 'Nghe 2: chọn câu trả lời', 'Nghe 3: hội thoại và hình', 'Nghe 4: nghe hiểu', 'Đọc 1: câu và hình', 'Đọc 2: hỏi và đáp', 'Đọc 3: điền từ', 'Đọc 4: đọc hiểu'];
  const NAMES2 = ['Nghe 1: chọn hình', 'Nghe 2: hội thoại và hình (6–10)', 'Nghe 2: hội thoại và hình (11–15)', 'Nghe 3: hội thoại ngắn', 'Nghe 3: hội thoại dài', 'Đọc 1: câu và hình', 'Đọc 2: điền từ', 'Đọc 3: ghép câu (36–40)', 'Đọc 3: ghép câu (41–45)', 'Đọc 4: đọc hiểu', 'Viết 1: bộ phận của chữ', 'Viết 2: viết chữ'];
  /* secs = the sections: name, Chinese name, first question, number of questions, points a question, seconds. With seconds, each section has its own clock
     and locks when it is handed in or its time is over: listening 17 + 3 minutes to check, reading 25, writing 10. */
  const LV = {
    1: { parts: PARTS1, names: NAMES1, tests: MOCK_TESTS, ex: MOCK_EXAMPLES, exId: 0, n: 40, time: 2100, max: 200, pass: 120, cn: '一', secs: [['Nghe', '听力', 0, 20, 5], ['Đọc', '阅读', 20, 20, 5]], sum: '20 câu nghe, 20 câu đọc, khoảng 40 phút' },
    2: { parts: PARTS2, names: NAMES2, tests: MOCK2_TESTS, ex: MOCK2_EXAMPLES, exId: 20, n: 60, time: 3300, max: 300, pass: 180, cn: '二', secs: [['Nghe', '听力', 0, 25, 4, 1200], ['Đọc', '阅读', 25, 25, 4, 1500], ['Viết', '书写', 50, 10, 10, 600]], sum: '25 câu nghe, 25 câu đọc, 10 câu viết, khoảng 60 phút' }
  };
  const secTime = (L, k) => L.secs[k][5] || L.time, timed = l => !!cfg(l.n).secs[0][5];
  const lvOf = t => t > 5 ? 2 : 1, num = t => (t - 1) % 5 + 1, cfg = t => LV[lvOf(t)], secOf = (L, i) => L.secs.findIndex(x => i < x[2] + x[3]);
  const TOPIC = { info: 'Thông tin cá nhân', family: 'Gia đình', school: 'Trường học', work: 'Công việc', food: 'Ăn uống', shop: 'Mua sắm', date: 'Ngày tháng', time: 'Thời gian', weather: 'Thời tiết', trans: 'Đi lại', daily: 'Sinh hoạt hằng ngày', health: 'Sức khỏe', place: 'Nơi chốn', sport: 'Thể thao và sở thích', travel: 'Du lịch', social: 'Bạn bè' };
  /* grammar titles are the ones of the Grammar tab, so a weak point can open its lesson */
  const GRAM = { mw: 'Measure words', he: '和 to join nouns', prog: '在 for actions in progress', jiao: '叫 and 姓 for names', sui: '岁 for age', wh: '什么, 谁 and 哪儿', de: '的 for possession', ji: '几 and 多少', newle: '了 for a new situation', xiang: '想, 要 and 会', qing: '请 and 不要', kuai: '块 for money', zai: '在 for place', date: 'Dates and weekdays', time: 'Time words before the verb', you: '有 and 没有', zenme: '怎么 and 怎么样', dian: '点 and 半 for clock time', shi: '是 to say what something is', ma: '吗 questions', hen: '很 with adjectives', tai: '太…了 and 不太', qu: '去 and 来', thereis: '有 for "there is"', lema: '了吗 to ask if it is done', ba: '吧 for suggestions', le: '了 for completed actions', neng: '能 and 可以', huif: '会 for what will happen', vnv: 'Verb + 不 + verb questions', bu: '不 and 没', ye: '都 and 也', ne: '呢 to ask back', haoma: '好吗, 对吗 and 是吗', yidianr: '有点儿',
    bi: '比 to compare', biamt: '比 with an amount', bie: '别 to say do not', ci: '次 and 一下 after a verb', de2: '得 to say how well', dede: '的, 地 and 得', di: '第 for order', dir: 'Direction complements', doule: '都…了 for already so late', duo: '多 to ask how much', duoji: '多 and 几 for rough numbers', dur: 'Verb + 了 + length of time', gei: '给 for whom', guo: '过 for experience', hai: '还 for still and also', haishi: '还是 in questions', haishiba: '还是…吧 for the better choice', jiu: '就 for sooner than expected', keneng: '可能 for maybe', kuaiyao: '快要…了', li: '离 and 从…到…', mei: '每…都…', meiyou: '没有…那么…', phrase: 'A phrase + 的 + noun', placezhe: 'Place + verb + 着', rang: '让, 叫 and 请 to get someone to act', result: 'Result complements', shenmede: '什么的 for and so on', shide: '是…的', suiran: '虽然…但是…', topicS: 'A topic, then a detail about it', two: '送 and 给 with two objects', vv: 'Doubling a verb', wang: '往 for direction', yijing: '已经…了', yijiu: '一…就…', yinwei: '因为…所以…', yiqi: '一起 for together', youdian: '有点儿 and 一点儿', zaiafter: '在 after a verb', zaiv: '再 to do it again', zenmeq: '怎么 for how come', zhe: '正在 and 着', zhen: '真 and 不怎么', zui: '更 and 最', aa: 'Doubled adjectives' };
  const INFO = 300, AF = 'ABCDEF', $ = s => document.querySelector(s), no2 = n => String(n).padStart(2, '0'), clockText = s => `${no2(Math.floor(Math.max(0, s) / 60))}:${no2(Math.max(0, s) % 60)}`;
  const btn = (act, k, text, cls = '', off = false) => `<button class="btn sm ${cls}" data-act="${act}" data-k="${esc(k)}" ${off ? 'disabled' : ''}>${text}</button>`;

  /* ---------- questions ---------- */
  const cache = {};
  function test(t) {
    if (cache[t]) return cache[t];
    const out = { qs: [], bank: {}, ex: {} }; read(out, cfg(t).ex, cfg(t).exId, lvOf(t) === 2); read(out, cfg(t).tests[num(t) - 1], t, lvOf(t) === 2); return cache[t] = out;
  }
  function read(out, s, n, L2) {
    const nth = {}; s.trim().split('\n').forEach(line => {
      const a = line.split('|'), k = a[0], p = k.slice(0, 2);
      if (/[POB]$/.test(k)) { out.bank[p] = { kind: k[2], part: p === 'W1', items: a[1].split(';'), vi: a[2]?.split(';') || [] }; return; }
      const e = k.endsWith('E'), q = { p, text: a[1], vi: a[2] };
      if (p === 'L1') { q.pics = a[3].split(';'); q.vi = a[2]; q.ans = a[4]; }
      else if (p === 'L2' && !L2) { q.opts = a[3].split(';'); q.optsVi = a[4].split(';'); q.ans = a[5]; }
      else if (L2 ? /L4|L5|R5/.test(p) : /4/.test(p)) { q.ask = a[3]; q.askVi = a[4]; q.opts = a[5].split(';'); q.optsVi = a[6].split(';'); q.ans = a[7]; }
      else if (p === 'W1') { q.miss = a[3]; q.ans = a[4]; }
      else q.ans = a[3];
      if (e) { q.id = `${n}-${k}-1`; out.ex[p] = q; return; }
      [q.g, q.topic, q.why] = a.slice(-3); q.i = out.qs.length; q.id = `${n}-${p}-${nth[p] = (nth[p] || 0) + 1}`; out.qs.push(q);
    });
  }
  const gapPart = q => q.text.includes('（）') && q.p[0] === 'R';
  const partOf = i => Math.floor(i / 5);

  /* ---------- characters with pinyin above each word, as in the Level 1 paper ---------- */
  const EXTRA = { 妈: 'mā', 爸: 'bà', 说话人: 'shuōhuàrén', 小月: 'Xiǎoyuè', 大明: 'Dàmíng', 小李: 'Xiǎo Lǐ', 小白: 'Xiǎobái', 王: 'Wáng', 杯: 'bēi', 哪国人: 'nǎ guó rén', 只: 'zhī', 打电话: 'dǎ diànhuà', 做饭: 'zuò fàn', 下雨: 'xià yǔ', 没事: 'méi shì', 一下: 'yíxià', 过: 'guo', 没: 'méi', 道: 'dào', 泳: 'yǒng', 画画儿: 'huàhuàr', 有时间: 'yǒu shíjiān', 说的话: 'shuō de huà', 拿不了: 'nábuliǎo', 一楼: 'yī lóu', 早点儿: 'zǎodiǎnr', 点儿: 'diǎnr', 上海: 'Shànghǎi', 北京: 'Běijīng', 王小月: 'Wáng Xiǎoyuè', 小王: 'Xiǎo Wáng', 张: 'Zhāng', 李: 'Lǐ', 美国人: 'Měiguó rén', 中国菜: 'Zhōngguó cài', 高个子: 'gāo gèzi', 爸妈: 'bàmā', 天气: 'tiānqì', 分钟: 'fēnzhōng', 支: 'zhī', 首: 'shǒu', 片: 'piàn', 碗: 'wǎn' };
  const pin = w => EXTRA[w] || (BY().get(w)?.[1] || '').split(' ').reduce((a, b) => a + (a && /^[aeoāáǎàēéěèōóǒò]/i.test(b) ? '’' : '') + b, '');
  const syl = w => EXTRA[w]?.split(' ')[0] || (BY().get(w)?.[1] || '').split(' ')[0];
  const has = { has: w => !!EXTRA[w] || BY().has(w) };
  function words(t) { const out = []; for (let i = 0; i < t.length;) { let n = 5; while (n > 0 && !has.has(t.substr(i, n))) n--; out.push(t.substr(i, n || 1)); i += n || 1; } return out; }
  const lines = (t, gap) => t.split(';').map(x => { const m = /^([男女AB]：)(.*)$/.exec(x); return m ? `<p><span class="small" lang="zh">${m[1]}</span>${rub(m[2], gap)}</p>` : rub(x, gap); }).join('');
  /* the missing character of a sentence: its pinyin stands in the brackets */
  function writeLine(q, shown) {
    const at = q.text.indexOf('（）'), full = q.text.replace('（）', q.ans); let i = 0, start = true;
    return `<span class="rb" lang="zh">${words(full).map(w => {
      const from = i; i += w.length; if (at < from || at >= i) return rub(w).replace(/^<span[^>]*>|<\/span>$/g, '').replace(/<rt>(.)/, (m, c) => { const x = start && w !== '，' ? '<rt>' + c.toUpperCase() : m; start = false; return x; });
      start = false; const p = (EXTRA[w] || BY().get(w)?.[1] || '').split(' '); return [...w].map((c, k) => k === at - from ? `<span class="gap wgap">（<ruby>${shown || '<i></i>'}<rt>${p[k] || ''}</rt></ruby>）</span>` : `<ruby>${c}<rt>${p[k] || ''}</rt></ruby>`).join('');
    }).join('')}</span>`;
  }
  /* a word with one part of a character missing: ⿰ side by side, ⿱ one above the other, ⿺ ⿴ ⿵ one around the other */
  function hole(q, part) {
    const [k, spec] = [+q.miss[0], [...q.miss.slice(1)]], [form, a, b] = spec, p = (BY().get(q.text)?.[1] || words(q.text).map(w => BY().get(w)?.[1] || pin(w)).join(' ')).split(' ');
    const g = (x, y, w, h, c) => c === '_' ? (part ? g2(x, y, w, h, part, 'fill="var(--chip)"') : `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="4" class="dash"/>`) : g2(x, y, w, h, c, 'fill="currentColor"');
    const g2 = (x, y, w, h, c, f) => `<text transform="translate(${x} ${y}) scale(${w / 100} ${h / 100})" x="50" y="87" font-size="96" text-anchor="middle" ${f}>${c}</text>`;
    const box = { '⿰': () => g(4, 6, 38, 88, a) + g(40, 6, 56, 88, b), '⿱': () => g(8, 4, 84, 42, a) + g(8, 44, 84, 52, b), '⿴': () => g(4, 4, 92, 92, a) + g(30, 30, 40, 40, b), '⿵': () => g(4, 4, 92, 92, a) + g(28, 40, 44, 46, b), '⿺': () => (part ? g(4, 4, 92, 92, a) : '<path d="M6 8h22v62h66v24H6z" class="dash"/>') + g(34, 6, 60, 60, b) }[form]();
    return `<span class="wd">${[...q.text].map((c, i) => `<span><span class="small">${p[i] || ''}</span><svg viewBox="0 0 100 100" lang="zh" ${i === k ? `role="img" aria-label="chữ thiếu một bộ phận"` : ''}>${i === k ? (part === q.ans1 && part ? `<text x="50" y="87" font-size="96" text-anchor="middle" fill="var(--chip)">${c}</text>` : box) : `<text x="50" y="87" font-size="96" text-anchor="middle" fill="currentColor">${c}</text>`}</svg></span>`).join('')}</span>`;
  }
  function rub(t, gap = '') {
    let start = /[，。？！]/.test(t);                                    // a sentence starts with a capital, a word does not
    const ws = words(t), four = w => w && /[àèìòùǜ]/.test(syl(w));            // 不 and 一 are written as they sound, as in the sample paper: bú huì, yí gè, yì běn
    return `<span class="rb" lang="zh">${ws.map((w, i) => {
      if (w === '（') return '<span class="gap">（'; if (w === '）') return `${gap ? rub(gap) : '<i></i>'}）</span>`;
      if (!has.has(w)) { if (/[。？！]/.test(w)) start = true; return w; }
      let p = w === '只' && /^[会有是睡对学]/.test(ws[i + 1] || '') ? 'zhǐ' : pin(w); const nx = has.has(ws[i + 1] || '') ? ws[i + 1] : ''; if (w === '不' && four(nx)) p = 'bú'; if (w === '一' && nx && !/[十期第]/.test(ws[i - 1] || '') && !/^[号月十]/.test(nx)) p = four(nx) || nx === '个' ? 'yí' : 'yì'; if (start) { p = p[0].toUpperCase() + p.slice(1); start = false; } return `<ruby>${w}<rt>${p}</rt></ruby>`;
    }).join('').replace(/(<ruby>[^<]*<rt>[^<]*<\/rt><\/ruby>)([，。？！、：]+)/g, '<span class="nb">$1$2</span>')}</span>`;   // a line never starts with a full stop
  }

  /* ---------- recordings: audio/m/0.js and 20.js have the examples of Level 1 and 2, 1.js to 10.js the tests ---------- */
  const files = {}, loadClips = n => files[n] ||= new Promise(ok => { const e = document.createElement('script'); e.src = `audio/m/${n}.js`; e.onload = () => ok(true); e.onerror = () => { files[n] = null; ok(false); }; document.head.append(e); });
  let playing = '';
  function mark() { document.querySelectorAll('[data-clip]').forEach(b => { const on = b.dataset.clip === playing; b.classList.toggle('on', on); b.querySelector('.lb').textContent = on ? 'Đang phát' : label(b.dataset.clip); b.disabled = !on && used(b.dataset.clip); }); }
  const limited = id => view === 'run' && live()?.m === 'exam' && !/^2?0-/.test(id);
  const plays = id => live()?.plays?.[id] || 0, used = id => limited(id) && plays(id) >= 2;
  const label = id => limited(id) ? (plays(id) >= 2 ? 'Đã nghe 2 lần' : `Nghe (còn ${2 - plays(id)} lần)`) : 'Nghe';
  const listen = (id, cls = '') => `<button class="btn sm ${cls}" data-act="mplay" data-k="${id}" data-clip="${id}" ${used(id) ? 'disabled' : ''}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg><span class="lb">${label(id)}</span></button>`;
  async function play(id) {
    if (playing === id) { if (!limited(id)) { stop(); } return; }         // an exam recording runs to its end
    if (used(id)) return;
    stop(); playing = id; mark(); const n = id.split('-')[0]; await loadClips(n); if (playing !== id) return;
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
    const [t, m] = k.split('/'), L = cfg(+t); stop(); warned = false; const exam = m === 'exam';
    S.mock.live = { t: Date.now(), n: +t, m, stage: exam ? 'info' : 'test', end: Date.now() + INFO * 1000, left: secTime(L, 0), sec: 0, used: 0, ans: '-'.repeat(L.n), flag: [], plays: {}, part: 0, no: 'H' + no2(t) + String(Date.now()).slice(-6), name: S.set.name || '' };
    save(); view = 'run'; loadClips(L.exId); loadClips(+t); close(); render(); scrollTo(0, 0);
  }
  function enter() { const l = live(); if (!l) return; const e = $('#mname'); if (e) l.name = e.value.trim().slice(0, 40); l.stage = 'test'; l.end = Date.now() + secTime(cfg(l.n), 0) * 1000; put(); render(); scrollTo(0, 0); }
  const spent = l => { const t = secTime(cfg(l.n), l.sec || 0); return (l.used || 0) + Math.min(t, t - Math.max(0, left(l))); };
  /* the next skill starts at once. from = the moment the last one ended, so an exam left running keeps the real time */
  function advance(from) {
    const l = live(), L = cfg(l.n); stop(); l.used = spent(l); l.sec++; l.end = from + secTime(L, l.sec) * 1000; l.left = secTime(L, l.sec); l.part = partOf(L.secs[l.sec][2]); warned = false; put();
  }
  const lastSec = l => !timed(l) || l.sec === cfg(l.n).secs.length - 1;
  const openSec = (l, i) => !timed(l) || (secOf(cfg(l.n), i) === l.sec && left(l) > 0);
  function next() { const l = live(); if (!l || lastSec(l)) return; const x = cfg(l.n).secs[l.sec][0]; advance(Date.now()); close(); render(); scrollTo(0, 0); toast(`Đã nộp phần ${x}.`); }
  /* a Level 2 test saved before the skills had their own time: go on with the skill it was in */
  function upgrade() { const l = live(); if (!l || !timed(l) || l.sec !== undefined) return; const L = cfg(l.n); l.sec = l.stage === 'test' ? secOf(L, l.part * 5) : 0; l.used = 0; if (l.stage === 'test') { const t = secTime(L, l.sec); l.end = Math.min(l.end, Date.now() + t * 1000); l.left = Math.min(l.left, t); } put(); }
  function submit(auto) {
    const l = live(); if (!l) return; stop(); const id = Date.now().toString(36);
    (S.mock.a ||= {})[id] = { t: l.n, m: l.m, at: Date.now(), ans: l.ans, sec: spent(l) };
    S.mock.live = { t: Date.now(), gone: 1 }; touch(); const here = view === 'run'; close();
    if (here) { view = 'result'; shown = id; filter = 'wrong'; render(); scrollTo(0, 0); } else render();
    if (auto) toast('Hết giờ. Bài đã được nộp.');
  }
  function tick() {
    upgrade(); const l = live(); if (!l) return; const run = view === 'run' && !!$('#mclock');
    if (l.m === 'practice') { if (!run || document.hidden) return; l.left--; if (l.left % 10 === 0) local(); }
    const s = left(l);
    if (s <= 0) { if (l.stage === 'info') { if (run) enter(); else { l.stage = 'test'; l.end += secTime(cfg(l.n), 0) * 1000; put(); } } else if (!lastSec(l)) { const x = cfg(l.n).secs[l.sec][0]; advance(l.m === 'exam' ? l.end : Date.now()); if (run) { close(); render(); scrollTo(0, 0); toast(`Hết giờ phần ${x}. Phần ${x} đã khóa.`); } } else { submit(true); return; } return left(l) <= 0 && l.m === 'exam' ? tick() : undefined; }
    if (run) { const c = $('#mclock'); c.textContent = clockText(s); const w = timed(l) ? 120 : 300; c.classList.toggle('bad', l.stage === 'test' && s <= w); if (l.stage === 'test' && s === w && !warned) { warned = true; toast(`Còn ${w / 60} phút.`); } }
  }
  setInterval(tick, 1000);
  addEventListener('pagehide', () => { if (live()) local(); });

  function choose(k) {
    const l = live(); if (!l) return; const [i, c] = k.split('/'); if (!openSec(l, +i)) return; l.ans = l.ans.slice(0, i) + (l.ans[i] === c ? '-' : c) + l.ans.slice(+i + 1); put();
    document.querySelectorAll(`[data-q="${i}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === l.ans[i])));
    const g = $(`[data-gap="${i}"]`); if (g) { const t = test(l.n), q = t.qs[i], v = l.ans[i], x = v === '-' ? '' : t.bank[q.p].items[AF.indexOf(v)]; g.innerHTML = q.miss ? hole(q, x) : lines(q.text, x); }
    progress();
  }
  /* a written answer: the last Chinese character typed. Letters stay in the box while the keyboard is still composing. */
  function write(e) {
    const f = e.target.closest?.('[data-w]'), l = live(); if (!f || !l || e.isComposing || !openSec(l, +f.dataset.w)) return;
    const c = (f.value.match(/[\u4e00-\u9fff]/g) || []).at(-1) || '', i = +f.dataset.w; if (c && f.value !== c) f.value = c; if (!f.value || c) { l.ans = l.ans.slice(0, i) + (c || '-') + l.ans.slice(i + 1); put(); progress(); }
  }
  document.addEventListener('input', write); document.addEventListener('compositionend', write);
  function flag(i) { const l = live(); if (!l) return; i = +i; if (!openSec(l, i)) return; l.flag = l.flag.includes(i) ? l.flag.filter(x => x !== i) : [...l.flag, i]; put(); const on = l.flag.includes(i), b = $(`[data-act=mflag][data-k="${i}"]`); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Đã đánh dấu' : 'Đánh dấu'; progress(); }
  function progress() { const l = live(), n = answered(l); N = l.ans.length; $('#mcount').textContent = `${n}/${N} câu đã làm`; $('#mbar i').style.width = n / N * 100 + '%'; document.querySelectorAll('.mnav [data-act=mgo]').forEach(b => { const i = +b.dataset.k; b.className = cell(l, i); b.setAttribute('aria-label', cellName(l, i)); }); }
  const cell = (l, i) => (l.ans[i] !== '-' ? 'done ' : '') + (l.flag.includes(i) ? 'flag' : ''), cellName = (l, i) => `Câu ${i + 1}, ${l.ans[i] !== '-' ? 'đã làm' : 'chưa làm'}${l.flag.includes(i) ? ', đã đánh dấu' : ''}`;
  function go(i) { const l = live(); if (!l) return; i = +i; if (!openSec(l, i)) return; stop(); if ($('#player[open]')) close(); if (partOf(i) !== l.part) { l.part = partOf(i); put(); render(); } $('#mq' + i)?.scrollIntoView({ block: 'start' }); $('#mq' + i)?.focus({ preventScroll: true }); }
  function part(p) { const l = live(); if (!l || !openSec(l, p * 5)) return; stop(); l.part = +p; put(); render(); scrollTo(0, 0); }
  function ask() {
    const l = live(), all = lastSec(l), sec = cfg(l.n).secs[l.sec || 0], mine = i => openSec(l, i), miss = [...l.ans].map((c, i) => c === '-' ? i : -1).filter(i => i >= 0 && mine(i)), fl = l.flag.filter(mine), nums = a => `<p class="mnav">${a.map(i => `<button class="${cell(l, i)}" data-act="mgo" data-k="${i}" aria-label="${cellName(l, i)}">${i + 1}</button>`).join('')}</p>`;
    show(`<h2>${all ? 'Nộp bài?' : `Nộp phần ${sec[0]}?`}</h2><p style="margin-top:12px">${timed(l) ? `Phần ${sec[0]}: đã làm ${sec[3] - miss.length}/${sec[3]} câu. ${all ? 'Nộp rồi thì không sửa được nữa.' : `Nộp rồi thì không quay lại phần ${sec[0]} được nữa, và phần ${cfg(l.n).secs[l.sec + 1][0]} bắt đầu tính giờ ngay.`}` : `Bạn đã làm ${answered(l)}/${l.ans.length} câu. Nộp rồi thì không sửa được nữa.`}</p>${miss.length ? `<h3>Chưa làm</h3>${nums(miss)}` : ''}${fl.length ? `<h3>Đã đánh dấu</h3>${nums(fl.sort((a, b) => a - b))}` : ''}<div class="row two">${btn('close', '', 'Làm tiếp', 'ghost')}${all ? btn('msubmit', '', 'Nộp bài') : btn('mnext', '', `Nộp phần ${sec[0]}`)}</div>`);
  }

  /* ---------- pages ---------- */
  const letters = (i, skip, l, n = 6) => `<div class="lets">${[...AF.slice(0, n)].filter(c => c !== skip).map(c => `<button data-act="mpick" data-k="${i}/${c}" data-q="${i}" data-c="${c}" aria-pressed="${l.ans[i] === c}" aria-label="Câu ${i + 1}, chọn ${c}">${c}</button>`).join('')}</div>`;
  const options = (q, l) => `<div class="mopts ${q.pics ? 'mpics' : ''}">${(q.pics || q.opts).map((o, k) => { const c = AF[k]; return `<button data-act="mpick" data-k="${q.i}/${c}" data-q="${q.i}" data-c="${c}" aria-pressed="${l.ans[q.i] === c}" aria-label="Câu ${q.i + 1}, chọn ${c}${q.opts ? ': ' + esc(o) : ''}"><b>${c}</b>${q.pics ? mockPic(o) : rub(o)}</button>`; }).join('')}</div>`;
  const bankView = b => b.kind === 'P' ? `<div class="mbank">${b.items.map((x, i) => `<figure>${mockPic(x)}<figcaption>${AF[i]}</figcaption></figure>`).join('')}</div>` : `<div class="mbank ${b.kind === 'B' ? 'mw6' : 'mtext'}">${b.items.map((x, i) => `<div><b>${AF[i]}</b>${b.part ? `<span class="cp" lang="zh">${x}</span>` : rub(x)}</div>`).join('')}</div>`;
  function example(p, q) {
    const body = p[0] === 'L' ? listen(q.id, 'ghost') : p === 'W1' ? hole(q) : p === 'W2' ? writeLine(q) : lines(q.text) + (q.ask ? `<p class="star">★ ${rub(q.ask)}</p>` : '');
    const opts = q.pics || q.opts ? `<div class="mopts ${q.pics ? 'mpics' : ''}">${(q.pics || q.opts).map((o, k) => `<div><b>${AF[k]}</b>${q.pics ? mockPic(o) : rub(o)}</div>`).join('')}</div>` : '';
    return `<div class="mex"><p class="small" lang="zh">例如：</p>${body}${opts}<p class="small"><span lang="zh">正确答案：</span><b lang="zh">${q.ans}</b></p></div>`;
  }
  function question(q, t, l) {
    const p = q.p, on = l.flag.includes(q.i), b = t.bank[p], picked = b && l.ans[q.i] !== '-' ? b.items[AF.indexOf(l.ans[q.i])] : '';
    return `<section class="mq" id="mq${q.i}" tabindex="-1" aria-label="Câu ${q.i + 1}"><div class="mqh"><b>${q.i + 1}</b>${p[0] === 'L' ? listen(q.id) : ''}<button class="mflag" data-act="mflag" data-k="${q.i}" aria-pressed="${on}">${on ? 'Đã đánh dấu' : 'Đánh dấu'}</button></div>
      ${p === 'W2' ? `<div>${writeLine(q)}</div>` : p[0] !== 'L' ? `<div ${gapPart(q) || q.miss ? `data-gap="${q.i}"` : ''}>${q.miss ? hole(q, picked) : lines(q.text, gapPart(q) ? picked : '')}</div>${q.ask ? `<p class="star">★ ${rub(q.ask)}</p>` : ''}` : ''}
      ${p === 'W2' ? `<input class="wbox" data-w="${q.i}" lang="zh-Hans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${q.i + 1}, viết một chữ Hán" value="${l.ans[q.i] === '-' ? '' : l.ans[q.i]}">` : q.pics || q.opts ? options(q, l) : letters(q.i, t.ex[p]?.ans, l, b.items.length)}</section>`;
  }
  const times = L => L.secs.map(x => `${x[0]} ${x[5] / 60} phút`).join(', ');
  function run() {
    const l = live(), t = test(l.n), L = cfg(l.n), mins = L.time / 60, exam = l.m === 'exam', top = (r) => `<div class="mtop"><div>${btn('mleave', '', 'Thoát', 'ghost')}<span class="mname">Mock Test ${no2(num(l.n))}<span class="small">HSK ${lvOf(l.n)}, ${exam ? 'thi thật' : 'luyện tập'}</span></span><time id="mclock" role="timer" aria-label="Thời gian còn lại">${clockText(left(l))}</time>${r}</div>${l.stage === 'test' ? `<span class="bar" id="mbar"><i style="width:${answered(l) / L.n * 100}%"></i></span>` : ''}</div>`;
    if (l.stage === 'info') return `<div class="mexam">${top('')}<form id="minfo" class="fr minfo"><h1 class="sub" lang="zh">HSK（${L.cn}级）</h1><p>Bạn có tối đa 5 phút để điền thông tin. Sau đó là ${mins} phút làm bài, tổng cộng ${mins + 5} phút.${timed(l) ? ` Mỗi kỹ năng có giờ riêng: ${times(L)}.` : ''}</p>
      <label>Họ và tên<input id="mname" maxlength="40" autocomplete="name" value="${esc(l.name)}"></label>
      <div class="row small"><span>Số báo danh <b>${esc(l.no)}</b></span><span>Đề <b>${no2(num(l.n))}</b></span><span>${L.n} câu, ${L.max} điểm</span></div>
      <ul class="pats"><li>Mỗi câu nghe được mở tối đa 2 lần.</li><li>Bấm vào đáp án để chọn, bấm lại để bỏ. Bài được lưu tự động.</li><li>Thoát ra thì đồng hồ vẫn chạy. ${timed(l) ? 'Hết giờ một kỹ năng thì kỹ năng đó khóa lại, không quay lại được, và kỹ năng tiếp theo bắt đầu.' : 'Hết giờ, bài tự nộp.'}</li></ul><button class="btn">Vào làm bài</button></form></div>`;
    const sec = L.secs[l.sec || 0], hand = lastSec(l) ? 'Nộp bài' : `Nộp phần ${sec[0]}`, open = k => k >= 0 && k < L.parts.length && (!timed(l) || secOf(L, k * 5) === l.sec);
    const [p, kind, name, hint, cn] = L.parts[l.part], qs = t.qs.slice(l.part * 5, l.part * 5 + 5), b = t.bank[p];
    return `<div class="mexam">${top(btn('mask', '', hand))}
      <div class="mgrid"><div><h1 class="sub"><span lang="zh">${L.secs[secOf(L, l.part * 5)][1]}</span> <span lang="zh">${name}</span></h1><p lang="zh">第 ${l.part * 5 + 1}～${l.part * 5 + 5} 题${cn ? '，' + cn : ''}</p><p class="small mhint">${hint}</p>${p[0] === 'L' && !exam ? `<div>${two('mslow', pref.slow, 'Tốc độ thường', 'Chậm')}</div>` : ''}
        ${t.ex[p] ? example(p, t.ex[p]) : ''}${b ? bankView(b) : ''}${qs.map(q => question(q, t, l)).join('')}
        <div class="row two">${btn('mpart', l.part - 1, 'Phần trước', 'ghost', !open(l.part - 1))}${open(l.part + 1) ? btn('mpart', l.part + 1, 'Phần tiếp') : btn('mask', '', hand)}</div></div>
      <aside class="fr"><p class="small" id="mcount">${answered(l)}/${L.n} câu đã làm</p>${L.secs.map(([x, , from, n], h) => `<div><p class="small">${x}${timed(l) ? h < l.sec ? ', đã khóa' : h === l.sec ? ', đang làm' : `, ${secTime(L, h) / 60} phút` : ''}</p><p class="mnav">${Array.from({ length: n }, (_, i) => i + from).map(i => `<button class="${cell(l, i)}" data-act="mgo" data-k="${i}" aria-label="${cellName(l, i)}" ${timed(l) && h !== l.sec ? 'disabled' : ''}>${i + 1}</button>`).join('')}</p></div>`).join('')}<p class="small mkey"><i class="done"></i>đã làm <i class="flag"></i>đánh dấu</p></aside></div></div>`;
  }

  const right = (a, q) => a.ans[q.i] === q.ans;
  const score = a => { const L = cfg(a.t), s = L.secs.map(() => 0); test(a.t).qs.forEach(q => { if (right(a, q)) { const k = secOf(L, q.i); s[k] += L.secs[k][4]; } }); return [s.reduce((x, y) => x + y), ...s]; };   // the paper gives no points a question: each section counts 100
  const attempts = lv => Object.entries(S.mock.a || {}).filter(([, a]) => lvOf(a.t) === lv && a.t > 0 && a.t < 11 && a.ans?.length === LV[lv].n).sort((x, y) => x[1].at - y[1].at);
  const date = ms => new Date(ms).toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric', year: 'numeric' });
  const bar = (v, n) => `<span class="bar"><i style="width:${n ? v / n * 100 : 0}%"></i></span>`;
  const pr = (name, v, n, unit = '') => `<div class="pr"><span>${name}</span><span class="small">${v}/${n}${unit}</span>${bar(v, n)}</div>`;
  const STOP = new Set('的 了 是 我 你 他 她 它 们 我们 你们 他们 她们 在 不 有 这 那 个 吗 很 和 也 都 说话人 王 小月 大明 小李 小白 您 呢 吧 杯 哪国人 一 二 三 四 五 六 七 八 九 十'.split(' '));
  function points(list) {                                                      // what the missed questions have in common
    const g = new Map, w = new Map, tp = new Map, add = (m, k) => k && m.set(k, (m.get(k) || 0) + 1), byN = m => [...m].sort((a, b) => b[1] - a[1]);
    for (const [t, q] of list) { add(g, GRAM[q.g]); add(tp, TOPIC[q.topic]); const c = AF.indexOf(q.ans), b = t.bank[q.p], own = q.opts?.[c] || (b && b.kind !== 'P' && !b.part ? b.items[c] : ''); new Set(words(q.text.replace('（）', q.p === 'W2' ? q.ans : '（）').replace(/[男女AB]：/g, '') + '。' + (q.ask || '') + '。' + own)).forEach(x => has.has(x) && !STOP.has(x) && !/^[\s，。]$/.test(x) && add(w, x)); }
    return { g: byN(g), w: byN(w), t: byN(tp) };
  }
  const gram = ([t, n], unit) => `<div class="r item"><span><b lang="zh-Hans">${esc(t)}</b><span class="small">${unit(n)}</span></span>${hasGrammar(t) ? btn('gram', t, 'Xem lại', 'ghost') : ''}</div>`;
  function reviewItem(a, t, q, no = q.i + 1) {
    const ok = right(a, q), me = a.ans[q.i], b = t.bank[q.p], c = AF.indexOf(q.ans), L = q.p[0] === 'L';
    const pick = (x, cls, k) => `<div class="${cls}"><b>${k}</b>${x}</div>`, cls = k => k === q.ans ? 'yes' : k === me ? 'no' : '';
    let opts;
    if (q.p === 'W2') opts = `<div class="mopts">${me !== '-' && !ok ? pick(`<span class="cp" lang="zh">${esc(me)}</span>`, 'no', 'Bạn viết') : ''}${pick(`<span class="cp" lang="zh">${q.ans}</span>`, 'yes', 'Đáp án')}</div>`;
    else if (q.pics) opts = `<div class="mopts mpics">${q.pics.map((o, k) => pick(mockPic(o), cls(AF[k]), AF[k])).join('')}</div>`;
    else if (q.opts) opts = `<div class="mopts">${q.opts.map((o, k) => pick(`<span>${rub(o)}<span class="small">${esc(q.optsVi[k])}</span></span>`, cls(AF[k]), AF[k])).join('')}</div>`;
    else { const item = k => b.kind === 'P' ? mockPic(b.items[k]) : b.part ? `<span class="cp" lang="zh">${b.items[k]}</span>` : `<span>${rub(b.items[k])}<span class="small">${esc(b.vi[k])}</span></span>`; opts = `<div class="mopts ${b.kind === 'P' ? 'mpics' : ''}">${me !== '-' && !ok ? pick(item(AF.indexOf(me)), 'no', me) : ''}${pick(item(c), 'yes', q.ans)}</div>`; }
    const text = q.p === 'W1' ? hole({ ...q, ans1: b.items[c] }, b.items[c]) : q.p === 'W2' ? `<div>${writeLine(q, q.ans)}</div>` : `<div>${lines(q.text, gapPart(q) ? b.items[c] : '')}</div>`;
    return `<section class="mq"><div class="mqh"><b>${no}</b><span class="${ok ? 'ok' : 'bad'}">${ok ? 'Đúng' : me === '-' ? 'Chưa làm' : 'Sai'}</span><span class="small">${me === '-' ? '' : `Bạn ${q.p === 'W2' ? 'viết' : 'chọn'} ${esc(me)}. `}Đáp án đúng: ${q.ans}</span>${L ? listen(q.id, 'ghost') : ''}</div>
      ${text}<p class="small">${esc(q.vi).replace(/;/g, ' ')}</p>${q.ask ? `<p class="star">${L ? '<span class="small" lang="zh">问：</span>' : '★ '}${rub(q.ask)}</p><p class="small">${esc(q.askVi)}</p>` : ''}${opts}<p class="mwhy"><b>Giải thích.</b> ${esc(q.why)}</p></section>`;
  }
  function result() {
    const a = S.mock.a[shown], t = test(a.t), L = cfg(a.t), [all, ...sc] = score(a), miss = t.qs.filter(q => !right(a, q)), P = points(miss.map(q => [t, q])), list = filter === 'wrong' ? miss : t.qs;
    return `<div class="row mback">${btn('mhub', '', 'Tất cả đề', 'ghost')}${btn('mstart', a.t, 'Làm lại đề này')}</div>
    <div class="bento"><section class="tile s5 teal"><span class="k">HSK ${lvOf(a.t)}, Mock Test ${no2(num(a.t))}</span><div class="num">${all}</div><p>trên ${L.max} điểm, đúng ${L.n - miss.length}/${L.n} câu. ${all >= L.pass ? 'Đạt' : 'Chưa đạt'} (cần ${L.pass}).</p><p>${a.m === 'exam' ? 'Thi thật' : 'Luyện tập'}, ${date(a.at)}, làm trong ${clockText(a.sec)}</p></section>
      <section class="tile s7">${L.secs.map((x, k) => pr(x[0], sc[k], 100, ' điểm')).join('')}<div class="mparts">${L.names.map((n, p) => { const v = t.qs.filter(q => partOf(q.i) === p && right(a, q)).length; return `<span>${n}</span><b class="${v < 3 ? 'bad' : ''}">${v}/5</b>`; }).join('')}</div></section></div>
    ${miss.length ? `<div class="mcols"><section class="rail"><h2 class="gh">Ngữ pháp cần ôn</h2>${P.g.slice(0, 6).map(x => gram(x, n => `Sai ${n} câu`)).join('') || '<p class="in">Không có.</p>'}</section>
      <section class="rail"><h2 class="gh">Từ vựng cần ôn</h2><div class="in"><div class="words">${P.w.slice(0, 12).map(([w]) => `<div>${`<button class="say" data-say="${w}" aria-label="Nghe ${w}"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg></button>`}<span><b lang="zh">${w}</b> <span class="small">${esc(pin(w))}</span></span><span>${esc(BY().get(w)?.[3] || '')}</span></div>`).join('')}</div></div></section></div>` : ''}
    <div class="lvh mrev"><h2>Xem lại bài</h2>${two('mfilter', filter === 'all', `Câu sai (${miss.length})`, `Tất cả (${L.n})`)}</div>${list.map(q => reviewItem(a, t, q)).join('') || '<p class="fr">Bạn làm đúng hết ${L.n} câu.</p>'}`;
  }
  function hub(lv) {
    const L = LV[lv], base = (lv - 1) * 5, all = attempts(lv), l = live(), sum = L.tests.map((_, i) => { const mine = all.filter(([, a]) => a.t === base + i + 1).map(([id, a]) => ({ id, a, s: score(a) })); return { mine, last: mine.at(-1), best: Math.max(0, ...mine.map(x => x.s[0])) }; });
    const parts = L.names.map(() => [0, 0]), miss = []; for (const [, a] of all) { const t = test(a.t); for (const q of t.qs) { const p = parts[partOf(q.i)]; p[1]++; if (right(a, q)) p[0]++; else miss.push([t, q]); } }
    const P = points(miss), again = new Map; for (const [, q] of miss) again.set(q.id, (again.get(q.id) || 0) + 1);
    const twice = [...again].filter(x => x[1] > 1), g = P.g.filter(x => x[1] > 1).slice(0, 5), tp = P.t.filter(x => x[1] > 1).slice(0, 3);
    return `<h2 class="mh">HSK 3.0 Level ${lv} – Mock Test</h2><p class="small mhint">Mỗi đề ${L.n} câu: ${L.sum}, ${L.max} điểm, đạt từ ${L.pass}. Câu hỏi được soạn riêng theo đề mẫu chính thức HSK 3.0 cấp ${lv}.</p>
    ${l ? `<section class="tile s12 next mresume"><div><span class="k">Đang làm</span><h2>HSK ${lvOf(l.n)}, Mock Test ${no2(num(l.n))}</h2><p class="small">${l.m === 'exam' ? 'Thi thật, đồng hồ vẫn đang chạy' : 'Luyện tập'}, ${answered(l)}/${l.ans.length} câu</p></div><div class="row">${btn('mdrop', '', dropping ? 'Bấm lần nữa để bỏ' : 'Bỏ bài này', 'ghost')}${btn('mresume', '', 'Làm tiếp')}</div></section>` : ''}
    <div class="rail">${sum.map((x, i) => `<div class="r item"><span><b>Mock Test ${no2(i + 1)}</b><span class="small">${x.last ? `Lần gần nhất ${x.last.s[0]}, cao nhất ${x.best}, đã làm ${x.mine.length} lần` : 'Chưa làm'}</span></span>${btn('mstart', base + i + 1, x.last ? 'Làm lại' : 'Vào thi', x.last ? 'ghost' : '', !!l)}</div>`).join('')}</div>
    ${all.length ? `<div class="mcols"><section class="tile"><h3>So sánh 5 đề</h3>${sum.map((x, i) => x.last ? `<div class="mcmp"><b>${no2(i + 1)}</b><div>${L.secs.map((y, k) => pr(y[0], x.last.s[k + 1], 100)).join('')}</div><strong>${x.last.s[0]}</strong></div>` : `<div class="mcmp"><b>${no2(i + 1)}</b><p class="small">Chưa làm</p></div>`).join('')}<p class="small">Điểm của lần làm gần nhất.</p></section>
      <section class="tile"><h3>Điểm yếu</h3>${parts.map((p, i) => [L.names[i], ...p]).sort((a, b) => a[1] / a[2] - b[1] / b[2]).slice(0, 4).map(([n, v, k]) => pr(n, v, k, ' câu')).join('')}${tp.length ? `<p class="small">Chủ đề hay sai: ${tp.map(([n, k]) => `${n} (${k})`).join(', ')}</p>` : ''}</section></div>
    ${g.length || twice.length ? `<section class="rail mgap"><h2 class="gh">Lỗi lặp lại</h2>${twice.length ? `<p class="mtw small">${twice.length} câu bạn đã sai từ 2 lần: ${twice.slice(0, 8).map(([id]) => { const [t, p, n] = id.split('-'); return `đề ${no2(num(+t))} câu ${L.parts.findIndex(x => x[0] === p) * 5 + +n}`; }).join(', ')}.</p>` : ''}${g.map(x => gram(x, n => `Sai ${n} lần`)).join('')}</section>` : ''}
    <section class="rail mgap"><h2 class="gh">Lịch sử</h2>${[...all].reverse().slice(0, more ? 999 : 5).map(([id, a]) => { const s = score(a); return `<div class="r item"><span><b>Mock Test ${no2(num(a.t))}: ${s[0]}</b><span class="small">Nghe ${s[1]}, đọc ${s[2]}${lv === 2 ? ', viết ' + s[3] : ''}. ${a.m === 'exam' ? 'Thi thật' : 'Luyện tập'}, ${date(a.at)}</span></span>${btn('mview', id, 'Xem lại', 'ghost')}</div>`; }).join('')}${all.length > 5 && !more ? `<div class="r item">${btn('mmore', '', `Xem tất cả ${all.length} lần`, 'ghost')}</div>` : ''}</section>` : ''}`;
  }
  /* ---------- exam practice of a word group: one skill at a time, checked question by question ---------- */
  const SKILL = { L: 'Nghe', R: 'Đọc', W: 'Viết' }; let dr = null;
  const drill = u => { if (cache[u]) return cache[u]; const out = { qs: [], bank: {}, ex: {} }; read(out, DRILLS[u], u, true); return cache[u] = out; };
  const saved = (u, k) => { const d = S.mock.d?.[u + '/' + k], n = drill(u).qs.filter(q => q.p[0] === k).length; return d?.ans?.length === n ? d : null; };
  const good = (t, k, ans) => t.qs.filter(q => q.p[0] === k).filter((q, i) => ans[i] === q.ans).length;
  function drillRows(u, open) {
    const t = drill(u); return Object.entries(SKILL).map(([k, name]) => { const n = t.qs.filter(q => q.p[0] === k).length, d = saved(u, k), g = d && good(t, k, d.ans);
      return !n ? '' : `<div class="dr"><span><b>${name}</b><span class="small">${d ? `Đúng ${g}/${n} câu` : `${n} câu`}</span></span><span class="row">${d && g < n ? btn('dwrong', u + '/' + k, 'Làm lại câu sai', 'ghost') : ''}${btn('dstart', u + '/' + k, d ? 'Làm lại' : 'Luyện', d ? 'ghost' : '', !open)}</span></div>`; }).join('');
  }
  function dstart(key, wrong) {
    const [u, k] = key.split('/'), t = drill(u), all = t.qs.filter(q => q.p[0] === k), old = saved(u, k), list = wrong && old ? all.filter((q, i) => old.ans[i] !== q.ans) : all;
    stop(); dr = { u, k, t, all, list, at: 0, ans: wrong && old ? old.ans : '-'.repeat(all.length), done: false, seen: list.length }; if (k === 'L') loadClips(u); dshow();
  }
  function dshow(end) {
    const { u, k, t, all, list, at, ans } = dr, bar = `<div class="top"><button class="btn ghost sm" data-act="close">Đóng</button><span style="flex:1"></span><span class="small">${SKILL[k]}, ${end ? 'xong' : `câu ${at + 1}/${list.length}`}</span></div>`;
    if (end) { const g = good(t, k, ans), bad = all.length - g, more = Object.keys(SKILL)[Object.keys(SKILL).indexOf(k) + 1];
      return show(`${bar}<h2>${SKILL[k]}: đúng ${g}/${all.length} câu</h2><p style="margin-top:12px">${bad ? 'Làm lại câu sai để nhớ lâu hơn.' : 'Bạn làm đúng hết phần này.'}</p><div class="row two">${bad ? btn('dwrong', u + '/' + k, `Làm lại ${bad} câu sai`) : ''}${more ? btn('dstart', u + '/' + more, `Luyện ${SKILL[more]}`, bad ? 'ghost' : '') : btn('close', '', 'Xong', bad ? 'ghost' : '')}</div>`); }
    const q = list[at], i = all.indexOf(q), b = t.bank[q.p], L = LV[2], part = L.parts.find(x => x[0] === q.p), l = { ans: '-'.repeat(q.i) + ans[i], flag: [] };
    const hint = part[3].replace(/, A đến F/, ''), body = dr.done ? reviewItem({ ans: l.ans }, t, q, at + 1) + `<div class="row two">${btn('dnext', '', at + 1 < list.length ? 'Câu tiếp' : 'Xem kết quả')}</div>`
      : `<div class="nopy">${b ? bankView(b) : ''}<section class="mq dq">${k === 'L' ? `<div class="mqh">${listen(q.id)}${two('dslow', pref.slow, 'Tốc độ thường', 'Chậm')}</div>` : q.p === 'W2' ? `<div>${writeLine(q)}</div>` : `<div>${q.miss ? hole(q) : lines(q.text)}</div>`}${q.ask && k === 'R' ? `<p class="star">★ ${rub(q.ask)}</p>` : ''}
        ${q.p === 'W2' ? `<input class="wbox" data-dw lang="zh-Hans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Viết một chữ Hán"><div class="row">${btn('dcheck', '', 'Kiểm tra')}</div>` : q.pics || q.opts ? options(q, { ans: '-'.repeat(99) }) : letters(q.i, '', { ans: '-'.repeat(99) }, b.items.length)}</section></div>`;
    show(`${bar}<h2 class="dh">${L.names[L.parts.indexOf(part)].replace(/^.*?: |\s*\(.*\)$/g, '').replace(/^./, c => c.toUpperCase())}</h2><p class="small">${hint}</p>${body}`.replace(/data-act="mpick"/g, 'data-act="dpick"')); dlg().scrollTop = 0;
    if (!dr.done && q.p === 'W2') $('[data-dw]').focus();
  }
  const dlg = () => $('#player');
  function danswer(c) {
    if (!dr || dr.done) return; stop(); const i = dr.all.indexOf(dr.list[dr.at]); dr.ans = dr.ans.slice(0, i) + c + dr.ans.slice(i + 1); dr.done = true; dshow();
    if (dr.at === dr.list.length - 1) { (S.mock.d ||= {})[dr.u + '/' + dr.k] = { at: Date.now(), ans: dr.ans }; touch(); }
  }
  let dropping = false, more = false;
  const start = t => { const L = cfg(t), skills = L.secs[0][5] ? ` Giờ riêng cho từng kỹ năng: ${times(L)}. Hết giờ thì không quay lại được.` : ''; show(`<div class="top"><button class="btn ghost sm" data-act="close">Close</button></div><h2>HSK ${lvOf(t)}, Mock Test ${no2(num(t))}</h2><div class="mmodes"><button data-act="mbegin" data-k="${t}/exam"><b>Thi thật</b><span class="small">${cfg(t).time / 60 + 5} phút, gồm 5 phút điền thông tin. Mỗi câu nghe tối đa 2 lần. Đồng hồ không dừng.${skills}</span></button><button data-act="mbegin" data-k="${t}/practice"><b>Luyện tập</b><span class="small">${cfg(t).time / 60} phút làm bài. Nghe lại bao nhiêu lần cũng được, có tốc độ chậm. Thoát ra thì đồng hồ dừng.${skills}</span></button></div><p class="small">Cả hai chế độ chỉ hiện đáp án sau khi nộp bài.</p>`); };
  const page = (lv = 1) => { upgrade(); if (view === 'run' && !live()) view = 'hub'; if (view === 'result' && !S.mock.a?.[shown]) view = 'hub'; if (live()) { loadClips(cfg(live().n).exId); loadClips(live().n); } return view === 'run' ? run() : view === 'result' ? result() : hub(lv); };
  return {
    page, enter, drillRows, running: () => view === 'run' && !!live(), quiet: () => { stop(); dr = null; }, leave: () => { stop(); if (live()) local(); view = 'hub'; dropping = false; }, words, rub, pin, test,
    merge: o => { const m = S.mock; for (const id in o.a || {}) (m.a ||= {})[id] ||= o.a[id]; for (const k in o.d || {}) if ((o.d[k]?.at || 0) > (m.d?.[k]?.at || 0)) (m.d ||= {})[k] = o.d[k]; if (o.live && (o.live.t || 0) > (m.live?.t || 0)) m.live = o.live; },
    actions: { mstart: t => start(+t), mbegin: begin, mresume: () => { view = 'run'; render(); scrollTo(0, 0); }, mdrop: () => { if (!dropping) dropping = true; else { S.mock.live = { t: Date.now(), gone: 1 }; dropping = false; save(); } render(); },
      mleave: () => { stop(); local(); view = 'hub'; dropping = false; render(); scrollTo(0, 0); toast('Bài đã được lưu.'); }, mhub: () => { stop(); view = 'hub'; render(); scrollTo(0, 0); }, mview: id => { view = 'result'; shown = id; filter = 'wrong'; render(); scrollTo(0, 0); },
      dstart: k => dstart(k), dwrong: k => dstart(k, true), dpick: k => danswer(k.split('/')[1]), dcheck: () => { const c = ($('[data-dw]').value.match(/[\u4e00-\u9fff]/g) || []).at(-1); if (c) danswer(c); else toast('Viết một chữ Hán rồi bấm Kiểm tra.'); }, dnext: () => { stop(); dr.done = false; dshow(++dr.at >= dr.list.length); }, dslow: v => { setPref('slow', !!v); stop(); dshow(); },
      mplay: play, mpick: choose, mflag: flag, mgo: go, mpart: part, mask: ask, msubmit: () => submit(false), mnext: next, mfilter: v => { stop(); filter = v ? 'all' : 'wrong'; render(); }, mslow: v => { setPref('slow', !!v); stop(); render(); }, mmore: () => { more = true; render(); } }
  };
};
