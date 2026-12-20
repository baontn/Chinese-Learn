'use strict';
// Row layout of data/words.json: [word, pinyin, english gloss, score, hsk level, hán việt]
const W = 0, PY = 1, EN = 2, SC = 3, LV = 4, HVW = 5;
const MAX_RELATED = 10;

const $ = (s) => document.querySelector(s);
const state = { words: [], wordMap: new Map(), byChar: new Map(), hv: {}, plain: null, history: [], center: null, selected: null, strokeChar: null };
const HAN = /\p{Script=Han}/u;

// ---------- helpers ----------
const strip = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/ü/g, 'u').toLowerCase();
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const chars = (s) => [...s];
const hex = (c) => c.codePointAt(0).toString(16);
const levelClass = (lv) => (lv >= 1 && lv <= 2 ? 'lv1' : lv <= 4 && lv ? 'lv2' : lv ? 'lv3' : 'lv0');
const levelLabel = (lv) => (lv ? (lv >= 7 ? 'HSK 7-9' : 'HSK ' + lv) : 'ít gặp');

function charHV(c) {
  const r = state.hv[c];
  return r ? r.map((x) => x[0]) : [];
}
function charInfo(c) {
  const row = state.wordMap.get(c);
  return { py: row ? row[PY] : '', en: row ? row[EN] : '', hv: charHV(c), lv: row ? row[LV] : 0 };
}
/** Info for any word, including words not in the dictionary (built from its characters). */
function wordInfo(w) {
  const row = state.wordMap.get(w);
  if (row) {
    const isChar = chars(w).length === 1;
    return {
      w, py: row[PY], en: row[EN], lv: row[LV],
      hv: isChar ? [...new Set(charHV(w))].join(' / ') : row[HVW],
      hvList: isChar ? state.hv[w] || [] : null,
    };
  }
  return {
    w, py: '', en: '', lv: 0,
    hv: chars(w).map((c) => charHV(c)[0] || '?').join(' '), hvList: null, synthetic: true,
  };
}

// ---------- data ----------
async function loadData() {
  const [words, hv] = await Promise.all([fetch('data/words.json').then((r) => r.json()), fetch('data/hanviet.json').then((r) => r.json())]);
  state.words = words;
  state.hv = hv;
  words.forEach((row, i) => {
    state.wordMap.set(row[W], row);
    if (chars(row[W]).length > 1) {
      for (const c of new Set(chars(row[W]))) {
        if (!state.byChar.has(c)) state.byChar.set(c, []);
        state.byChar.get(c).push(i); // words are pre-sorted by score
      }
    }
  });
}

// ---------- related words ----------
function relatedTo(center) {
  const out = [];
  const seen = new Set([center]);
  const add = (i, why) => {
    const row = state.words[i];
    if (seen.has(row[W]) || out.length >= MAX_RELATED) return;
    seen.add(row[W]);
    out.push({ row, why });
  };
  const cs = chars(center);
  if (cs.length > 1) {
    // words that contain the whole word come first
    for (const i of state.byChar.get(cs[0]) || []) if (state.words[i][W].includes(center)) add(i, center);
  }
  // then words sharing each character (round-robin so every character is represented)
  const lists = [...new Set(cs)].map((c) => ({ c, idx: (state.byChar.get(c) || []).slice(0, 60), p: 0 }));
  let progress = true;
  while (out.length < MAX_RELATED && progress) {
    progress = false;
    for (const l of lists) {
      while (l.p < l.idx.length && seen.has(state.words[l.idx[l.p]][W])) l.p++;
      if (l.p < l.idx.length) { add(l.idx[l.p++], l.c); progress = true; }
    }
  }
  return out;
}

// ---------- search ----------
function candidatesFor(raw) {
  const q = strip(raw.trim()).replace(/\s+/g, '');
  if (!q) return [];
  const hits = [];
  for (const row of state.words) {
    const w = row[W];
    const n = chars(w).length;
    const pinyinPlain = strip(row[PY].split(' / ')[0]).replace(/\s+/g, '');
    const allPinyin = row[PY].split(' / ').map((p) => strip(p).replace(/\s+/g, ''));
    const hvPlain = strip(row[HVW] || charHV(w).join('/')).replace(/\s+/g, '');
    const hvAll = n === 1 ? charHV(w).map((x) => strip(x)) : [hvPlain];
    if (allPinyin.includes(q) || hvAll.includes(q) || (n === 1 && pinyinPlain === q)) hits.push(row);
    if (hits.length > 400) break;
  }
  // exact diacritic match first (the learner typed "thông" rather than "thong")
  const exact = raw.trim().toLowerCase();
  hits.sort((a, b) => {
    const ea = charHV(a[W]).includes(exact) || (a[HVW] || '') === exact ? 1 : 0;
    const eb = charHV(b[W]).includes(exact) || (b[HVW] || '') === exact ? 1 : 0;
    return eb - ea || (chars(a[W]).length - chars(b[W]).length) || b[SC] - a[SC];
  });
  return hits.slice(0, 14);
}

function submitQuery(raw) {
  raw = raw.trim();
  if (!raw) return;
  if (HAN.test(raw)) {
    const word = chars(raw).filter((c) => HAN.test(c)).join('');
    hideCandidates();
    go(word, true);
  } else {
    const list = candidatesFor(raw);
    if (!list.length) { showMessage(`Không tìm thấy “${esc(raw)}”. Thử gõ chữ Hán, pinyin (tong) hoặc âm Hán Việt (thông).`); return; }
    if (list.length === 1) { hideCandidates(); go(list[0][W], true); return; }
    showCandidates(raw, list);
  }
}

function showCandidates(raw, list) {
  const box = $('#candidates');
  box.hidden = false;
  box.innerHTML = `<p>Bạn muốn chữ nào? Bấm để xem sơ đồ:</p><div class="chips">${list
    .map((r) => {
      const info = wordInfo(r[W]);
      return `<button class="chip" data-w="${esc(r[W])}"><span class="w">${esc(r[W])}</span><span class="p">${esc(r[PY].split(' / ')[0])}</span><span class="v">${esc(info.hv.split(' / ')[0])}</span></button>`;
    })
    .join('')}</div>`;
  $('#main').hidden = false;
  $('#welcome').hidden = true;
}
function hideCandidates() { $('#candidates').hidden = true; }
function showMessage(html) {
  const box = $('#candidates');
  box.hidden = false;
  box.innerHTML = `<p>${html}</p>`;
  $('#main').hidden = false;
}

// ---------- navigation ----------
function go(word, fresh) {
  if (fresh) state.history = [];
  else if (state.center) state.history.push(state.center);
  state.center = word;
  state.selected = word;
  state.strokeChar = chars(word)[0];
  if (location.hash.slice(1) !== encodeURIComponent(word)) history.replaceState(null, '', '#' + encodeURIComponent(word));
  $('#q').value = word;
  $('#welcome').hidden = true;
  $('#main').hidden = false;
  renderMap();
  renderDetail();
}
function goBack() {
  const prev = state.history.pop();
  if (!prev) return;
  state.center = prev;
  state.selected = prev;
  state.strokeChar = chars(prev)[0];
  history.replaceState(null, '', '#' + encodeURIComponent(prev));
  $('#q').value = prev;
  renderMap();
  renderDetail();
}

// ---------- mind map ----------
function highlight(word, center) {
  const set = new Set(chars(center));
  return chars(word).map((c) => (set.has(c) ? `<span class="hl">${esc(c)}</span>` : esc(c))).join('');
}
function nodeHtml(info, cls, extra, center) {
  const lv = levelClass(info.lv);
  return `<button class="node ${cls} ${lv}" data-w="${esc(info.w)}" aria-label="${esc(info.w)} ${esc(info.py)}">
    <span class="w han">${center ? esc(info.w) : highlight(info.w, state.center)}</span>
    <span class="p">${esc(info.py.split(' / ')[0])}</span>
    <span class="v">${esc(info.hv.split(' / ')[0])}</span>
    ${extra ? `<span class="t">${extra}</span>` : ''}
  </button>`;
}

function renderMap() {
  const c = state.center;
  const rel = relatedTo(c);
  const info = wordInfo(c);
  $('#back').hidden = !state.history.length;
  $('#map-title').innerHTML = rel.length
    ? `${rel.length} từ liên quan nhất với <b class="han">${esc(c)}</b>`
    : `Chưa có từ liên quan nào với <b class="han">${esc(c)}</b>`;
  const map = $('#map');
  if (!rel.length) {
    map.style.height = 'auto';
    map.innerHTML = `<div class="empty">Không tìm thấy từ ghép phổ biến. Hãy xem cách viết ở bên cạnh.</div>`;
    return;
  }
  map.innerHTML =
    `<svg aria-hidden="true"></svg>` +
    nodeHtml(info, 'center', info.lv ? levelLabel(info.lv) : '', true) +
    rel.map((r) => nodeHtml(wordInfo(r.row[W]), '', levelLabel(r.row[LV]), false)).join('');
  layoutMap();
  markSelected();
}

function layoutMap() {
  const map = $('#map');
  const nodes = [...map.querySelectorAll('.node:not(.center)')];
  const center = map.querySelector('.node.center');
  if (!center) return;
  const w = map.clientWidth;
  const n = nodes.length;
  const compact = w < 560;
  let cx, cy, positions;
  if (!compact) {
    const h = Math.round(Math.min(740, Math.max(600, w * 0.98)));
    map.style.height = h + 'px';
    cx = w / 2; cy = h / 2;
    const rx = w / 2 - 80, ry = h / 2 - 66;
    positions = nodes.map((_, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n + Math.PI / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    });
  } else {
    // narrow screens: centre on top, related words in two columns underneath
    const rowH = 124, top = 100;
    const rows = Math.ceil(n / 2);
    map.style.height = top + 100 + rows * rowH + 'px';
    cx = w / 2; cy = top;
    const colX = [w * 0.26, w * 0.74];
    positions = nodes.map((_, i) => [colX[i % 2], top + 150 + Math.floor(i / 2) * rowH]);
  }
  center.style.left = cx + 'px'; center.style.top = cy + 'px';
  nodes.forEach((el, i) => { el.style.left = positions[i][0] + 'px'; el.style.top = positions[i][1] + 'px'; });
  const svg = map.querySelector('svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${map.clientHeight}`);
  svg.innerHTML = positions.map(([x, y]) => {
    const mx = (cx + x) / 2, my = (cy + y) / 2;
    const dx = (y - cy) * 0.18, dy = -(x - cx) * 0.18; // gentle curve
    return `<path d="M${cx},${cy} Q${mx + dx},${my + dy} ${x},${y}"/>`;
  }).join('');
}
function markSelected() {
  document.querySelectorAll('.node').forEach((el) => el.classList.toggle('sel', el.dataset.w === state.selected));
}

// ---------- translation (Vietnamese meaning, best effort, cached) ----------
const viMemo = new Map();
async function translateToVi(text) {
  if (viMemo.has(text)) return viMemo.get(text);
  const key = 'vi1:' + text;
  try { const c = localStorage.getItem(key); if (c) { viMemo.set(text, c); return c; } } catch (_) { /* storage may be blocked */ }
  const attempts = [
    async () => {
      const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=' + encodeURIComponent(text));
      const j = await r.json();
      return j[0].map((s) => s[0]).join('');
    },
    async () => {
      const r = await fetch('https://api.mymemory.translated.net/get?langpair=en|vi&q=' + encodeURIComponent(text));
      const j = await r.json();
      return j.responseData.translatedText;
    },
  ];
  for (const t of attempts) {
    try {
      const out = (await t()).trim();
      if (out) { viMemo.set(text, out); try { localStorage.setItem(key, out); } catch (_) { /* ignore */ } return out; }
    } catch (_) { /* try next */ }
  }
  return null;
}
const cleanEn = (s) => s.replace(/\[[^\]]*\]/g, '').replace(/\s{2,}/g, ' ').trim();

// ---------- detail panel ----------
function renderDetail() {
  const w = state.selected;
  const info = wordInfo(w);
  const cs = chars(w);
  const pys = info.py.split(' / ')[0].split(' ');
  const hvs = (cs.length > 1 ? info.hv : '').split(' ');
  const isCenter = w === state.center;

  const parts = cs.map((c, i) => {
    const ci = charInfo(c);
    const py = cs.length > 1 && pys.length === cs.length ? pys[i] : ci.py.split(' / ')[0];
    const hv = cs.length > 1 && hvs.length === cs.length ? hvs[i] : ci.hv[0] || '';
    return `<button class="part ${c === state.strokeChar ? 'on' : ''}" data-c="${esc(c)}" aria-label="Xem cách viết chữ ${esc(c)}">
      <span class="c han">${esc(c)}</span><span class="p">${esc(py)}</span><span class="v">${esc(hv)}</span></button>`;
  }).join('');

  const readings = info.hvList && info.hvList.length > 1
    ? `<div class="mean-en">Các âm khác: ${info.hvList.map((r) => `<b>${esc(r[0])}</b> (${esc(r[1])})`).join(', ')}</div>` : '';

  $('#detail').innerHTML = `
    <div class="d-head">
      <div class="d-word han">${esc(w)}</div>
      <div class="d-meta">
        <div class="d-pinyin">${esc(info.py.split(' / ').join('  ·  ') || '—')}
          <button class="iconbtn" id="speak" title="Nghe phát âm" aria-label="Nghe phát âm">🔊</button></div>
        <div class="d-hv"><small>Hán Việt:</small> ${esc(info.hv.split(' / ')[0] || '—')}</div>
        ${readings}
        <div class="mean-en">${esc(levelLabel(info.lv))}</div>
      </div>
    </div>

    <div class="d-sec">
      <h3>Nghĩa</h3>
      <p class="mean-vi" id="mean-vi">${info.en ? 'Đang dịch sang tiếng Việt…' : '—'}</p>
      <p class="mean-en" id="mean-en">${esc(cleanEn(info.en))}</p>
    </div>

    ${isCenter ? '' : `<button class="primary" id="expand">Mở rộng sơ đồ từ “${esc(w)}” →</button>`}

    <div class="d-sec">
      <h3>${cs.length > 1 ? 'Ghép từ các chữ' : 'Chữ'} (bấm để xem nét)</h3>
      <div class="parts">${parts}</div>
      ${cs.length === 1 && !isCenter ? '' : ''}
    </div>

    <div class="d-sec">
      <h3>Thứ tự nét viết · <span id="stroke-count"></span></h3>
      <div class="writer-box"><div id="writer"></div></div>
      <div class="writer-btns">
        <button id="w-play">▶ Xem lại</button>
        <button id="w-quiz">✍ Tập viết</button>
        <button id="w-show">Hiện chữ</button>
      </div>
      <p class="quiz-msg" id="quiz-msg"></p>
      <div class="steps" id="steps"></div>
    </div>

    <div class="d-sec">
      <h3>Viết tay thường (như viết bút)</h3>
      <div class="writer-box"><canvas id="hand" class="hand" aria-label="Giấy tập viết tay"></canvas></div>
      <div class="writer-btns">
        <button id="h-play">▶ Xem viết tay</button>
        <button id="h-free">✏️ Tự viết</button>
        <button id="h-ghost" class="on">Chữ mờ: bật</button>
        <button id="h-undo">↶ Hoàn tác</button>
        <button id="h-clear">🗑 Xóa</button>
      </div>
      <p class="quiz-msg" id="hand-msg">Bấm “Xem viết tay” để xem cây bút viết từng nét, hoặc “Tự viết” để tự tập trên giấy.</p>
    </div>`;

  $('#speak').onclick = () => speak(w);
  if ($('#expand')) $('#expand').onclick = () => { go(w, false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.querySelectorAll('.part').forEach((b) => (b.onclick = () => selectStrokeChar(b.dataset.c)));
  $('#w-play').onclick = () => playWriter();
  $('#w-quiz').onclick = () => quizWriter();
  $('#w-show').onclick = () => showWriter();
  $('#h-play').onclick = () => handPlay();
  $('#h-free').onclick = () => handFree();
  $('#h-ghost').onclick = () => { Hand.setGhost(!Hand.ghost); $('#h-ghost').classList.toggle('on', Hand.ghost); $('#h-ghost').textContent = 'Chữ mờ: ' + (Hand.ghost ? 'bật' : 'tắt'); };
  $('#h-undo').onclick = () => Hand.undo();
  $('#h-clear').onclick = () => Hand.clearUser();

  if (info.en) {
    translateToVi(cleanEn(info.en.split(';').slice(0, 2).join(';'))).then((vi) => {
      const el = $('#mean-vi');
      if (!el || state.selected !== w) return;
      el.textContent = vi ? vi : 'Chưa dịch được (cần kết nối mạng) – xem nghĩa tiếng Anh bên dưới.';
      if (!vi) el.className = 'mean-en';
    });
  } else {
    $('#mean-vi').textContent = cs.length > 1 ? 'Từ này chưa có trong từ điển – hãy xem nghĩa từng chữ.' : '—';
  }
  renderStrokes(state.strokeChar);
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN'; u.rate = 0.8;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}

// ---------- stroke order ----------
const strokeCache = new Map();
function loadStroke(c) {
  if (strokeCache.has(c)) return strokeCache.get(c);
  const p = fetch(`data/strokes/${hex(c)}.json`)
    .then((r) => { if (!r.ok) throw new Error('local'); return r.json(); })
    .catch(() => fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(c)}.json`).then((r) => { if (!r.ok) throw new Error('cdn'); return r.json(); }));
  strokeCache.set(c, p);
  p.catch(() => strokeCache.delete(c));
  return p;
}

let writer = null;
function selectStrokeChar(c) {
  state.strokeChar = c;
  document.querySelectorAll('.part').forEach((b) => b.classList.toggle('on', b.dataset.c === c));
  renderStrokes(c);
}
async function renderStrokes(c) {
  const box = $('#writer');
  if (!box) return;
  box.innerHTML = '';
  Hand.stop();
  $('#steps').innerHTML = '';
  $('#quiz-msg').textContent = '';
  setQuizBtn(false);
  writer = null;
  let data;
  try { data = await loadStroke(c); } catch (_) {
    $('#stroke-count').textContent = '';
    $('#quiz-msg').textContent = `Chưa có dữ liệu nét cho chữ “${c}”.`;
    return;
  }
  if (state.strokeChar !== c || !$('#writer')) return;
  $('#stroke-count').textContent = `chữ ${c} · ${data.strokes.length} nét`;
  writer = HanziWriter.create('writer', c, {
    width: 216, height: 216, padding: 12,
    charDataLoader: (_, done) => done(data),
    strokeColor: '#26221f', outlineColor: '#d9d0c6', radicalColor: '#c0392b',
    strokeAnimationSpeed: 1, delayBetweenStrokes: 350, showHintAfterMisses: 2, highlightColor: '#c0392b',
  });
  writer.animateCharacter();
  renderStepStrip(data);
  Hand.init($('#hand'), data, c);
  handFreeOn = false;
  $('#h-free').classList.remove('on');
  $('#h-ghost').classList.toggle('on', Hand.ghost);
  $('#h-ghost').textContent = 'Chữ mờ: ' + (Hand.ghost ? 'bật' : 'tắt');
}
let handFreeOn = false;
function handPlay() {
  handFreeOn = false; $('#h-free').classList.remove('on');
  $('#hand-msg').textContent = 'Nhìn cách đặt bút, kéo nét và nhấc bút…';
  Hand.play(() => { $('#hand-msg').textContent = 'Xong! Bấm “Tự viết” để tự thử, hoặc xem lại.'; });
}
function handFree() {
  handFreeOn = !handFreeOn;
  Hand.free(handFreeOn);
  $('#h-free').classList.toggle('on', handFreeOn);
  $('#hand-msg').textContent = handFreeOn ? 'Dùng chuột hoặc ngón tay viết lên giấy. Bật “Chữ mờ” để viết theo mẫu.' : 'Đã tắt chế độ tự viết.';
}
function renderStepStrip(data) {
  const n = data.strokes.length;
  const all = data.strokes;
  $('#steps').innerHTML = all.map((_, i) => {
    const paths = all.map((d, j) => {
      if (j > i) return `<path d="${d}" fill="#eee"/>`;
      return `<path d="${d}" fill="${j === i ? '#c0392b' : '#26221f'}"/>`;
    }).join('');
    return `<div class="step"><svg viewBox="0 0 1024 1024" role="img" aria-label="Nét ${i + 1}/${n}"><g transform="scale(1,-1) translate(0,-900)">${paths}</g></svg>${i + 1}</div>`;
  }).join('');
}
function setQuizBtn(on) { const b = $('#w-quiz'); if (b) b.classList.toggle('on', on); }
function playWriter() {
  if (!writer) return;
  writer.cancelQuiz(); setQuizBtn(false); $('#quiz-msg').textContent = '';
  writer.hideCharacter().then(() => writer.animateCharacter());
}
function showWriter() { if (writer) { writer.cancelQuiz(); setQuizBtn(false); writer.showCharacter(); $('#quiz-msg').textContent = ''; } }
function quizWriter() {
  if (!writer) return;
  setQuizBtn(true);
  $('#quiz-msg').textContent = 'Dùng chuột hoặc ngón tay viết từng nét theo đúng thứ tự.';
  writer.quiz({
    onMistake: () => { $('#quiz-msg').textContent = 'Chưa đúng, thử lại nhé!'; },
    onCorrectStroke: (d) => { $('#quiz-msg').textContent = `Đúng rồi! Còn ${d.strokesRemaining} nét.`; },
    onComplete: () => { $('#quiz-msg').textContent = '🎉 Hoàn thành! Viết rất tốt.'; setQuizBtn(false); },
  });
}

// ---------- boot ----------
function bindEvents() {
  $('#search').addEventListener('submit', (e) => { e.preventDefault(); submitQuery($('#q').value); $('#q').blur(); });
  $('#candidates').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (b) { hideCandidates(); go(b.dataset.w, true); }
  });
  $('#map').addEventListener('click', (e) => {
    const n = e.target.closest('.node');
    if (!n) return;
    state.selected = n.dataset.w;
    state.strokeChar = chars(n.dataset.w)[0];
    markSelected();
    renderDetail();
    if (window.innerWidth < 960) $('#detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#back').addEventListener('click', goBack);
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => $('#map .node.center') && layoutMap(), 120); });
  window.addEventListener('hashchange', () => {
    const w = decodeURIComponent(location.hash.slice(1));
    if (w && w !== state.center) go(w, true);
  });
  const samples = $('#samples');
  for (const w of ['通', '学', '电', '行', '好', '交通']) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = w; b.className = 'han';
    b.onclick = () => { hideCandidates(); go(w, true); };
    samples.append(b);
  }
}

(async function main() {
  bindEvents();
  $('#welcome').insertAdjacentHTML('beforeend', '<p id="loading" class="muted">Đang tải dữ liệu…</p>');
  try {
    await loadData();
  } catch (e) {
    $('#loading').textContent = 'Không tải được dữ liệu. Hãy mở trang qua máy chủ web (npm start) thay vì mở trực tiếp file.';
    return;
  }
  $('#loading').remove();
  const initial = decodeURIComponent(location.hash.slice(1));
  if (initial) go(initial, true);
})();
