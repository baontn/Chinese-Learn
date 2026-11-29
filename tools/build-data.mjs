// Builds the static data files used by the web app.
//   node tools/build-data.mjs
// Sources: CC-CEDICT (cedict-json), jieba word frequencies, HSK 3.0 lists,
// Unihan kVietnamese (Hán Việt) and Hanzi Writer stroke data (Make Me a Hanzi).
import fs from 'node:fs';
import path from 'node:path';
import { hanvietData } from '../node_modules/hanviet-pinyin-words/src/hanvietData.js';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'web', 'data');
fs.mkdirSync(path.join(out, 'strokes'), { recursive: true });
fs.mkdirSync(path.join(root, 'tools', 'cache'), { recursive: true });

// ---------- inputs ----------
const nm = (p) => path.join(root, 'node_modules', p);
const cedict = JSON.parse(fs.readFileSync(nm('cedict-json/cedict.json'), 'utf8'));
const hskDir = nm('@leonsilicon/hsk3.0');
const strokeDir = nm('hanzi-writer-data');

const jiebaPath = path.join(root, 'tools', 'cache', 'jieba-dict.txt');
if (!fs.existsSync(jiebaPath)) {
  const r = await fetch('https://raw.githubusercontent.com/fxsjy/jieba/master/jieba/dict.txt');
  if (!r.ok) throw new Error('cannot download jieba dict: ' + r.status);
  fs.writeFileSync(jiebaPath, Buffer.from(await r.arrayBuffer()));
}
const freq = new Map();
for (const line of fs.readFileSync(jiebaPath, 'utf8').split('\n')) {
  const [w, f] = line.split(' ');
  if (w && f) freq.set(w, +f);
}

const hsk = new Map(); // word -> level (1..7)
const levels = ['1', '2', '3', '4', '5', '6', '7-9'];
levels.forEach((lv, i) => {
  const list = JSON.parse(fs.readFileSync(path.join(hskDir, `HSK3.0_words_level${lv}.json`), 'utf8'));
  for (const item of list) for (const w of String(item).split('|')) if (!hsk.has(w)) hsk.set(w, i + 1);
});

// ---------- pinyin: numbered -> tone marks ----------
const TONES = {
  a: 'āáǎàa', e: 'ēéěèe', i: 'īíǐìi', o: 'ōóǒòo', u: 'ūúǔùu', ü: 'ǖǘǚǜü',
};
function syllable(s) {
  const m = /^([a-zü:]+?)([1-5])?$/i.exec(s.replace('u:', 'ü').replace('U:', 'Ü'));
  if (!m) return s;
  let [, body, t] = m;
  t = t ? +t : 5;
  if (t === 5) return body;
  const lower = body.toLowerCase();
  let idx = -1;
  if (/[aeo]/.test(lower)) idx = lower.search(/[aeo]/);
  if (lower.includes('ou')) idx = lower.indexOf('o');
  if (idx < 0) idx = Math.max(lower.lastIndexOf('i'), lower.lastIndexOf('u'), lower.lastIndexOf('ü'));
  if (idx < 0) return body;
  const ch = lower[idx];
  const rep = TONES[ch][t - 1];
  return body.slice(0, idx) + (body[idx] === body[idx].toUpperCase() && body[idx] !== ch ? rep.toUpperCase() : rep) + body.slice(idx + 1);
}
const toneMarks = (p) => p.split(' ').map(syllable).join(' ');
const isProper = (p) => /^[A-Z]/.test(p.split(' ')[0]);

// ---------- gloss cleanup ----------
const BAD_GLOSS = /^(surname |variant of|old variant|erhua variant|see |abbr\. for|abbr\. of|used in|also written|Japanese variant|ancient variant|archaic variant|CL:|\(old\)|\(dialect\) variant)/i;
function gloss(list) {
  const g = list
    .map((s) => s.replace(/\s*CL:[^;]*$/, '').trim())
    .filter((s) => s && !BAD_GLOSS.test(s) && !/^\(Cantonese|^\(Tw\)$/.test(s));
  return g.slice(0, 3).join('; ');
}

// ---------- gather entries ----------
const entries = new Map(); // simplified -> {py, gloss}
const simpToTrad = new Map(); // single char simplified -> Set(traditional chars)
const charTrad = new Map(); // simplified char -> traditional char, learned from aligned words

for (const e of cedict) {
  const s = e.simplified;
  const t = e.traditional;
  if ([...s].length === [...t].length) {
    const sa = [...s], ta = [...t];
    for (let i = 0; i < sa.length; i++) {
      if (sa[i] !== ta[i] && /\p{Script=Han}/u.test(sa[i])) {
        if (!charTrad.has(sa[i])) charTrad.set(sa[i], new Set());
        charTrad.get(sa[i]).add(ta[i]);
      }
    }
  }
  if ([...s].length > 4 || !/^\p{Script=Han}+$/u.test(s)) continue;
  const g = gloss(e.english);
  if (!g) continue;
  const prev = entries.get(s);
  const proper = isProper(e.pinyin);
  if (!prev || (prev.proper && !proper)) {
    entries.set(s, { py: [toneMarks(e.pinyin)], raw: e.pinyin, trad: t, gloss: g, proper });
  } else if (!proper && !prev.proper && prev.py.length < 3 && !prev.py.includes(toneMarks(e.pinyin))) {
    // additional reading of the same word (e.g. 行 xíng / háng)
    prev.py.push(toneMarks(e.pinyin));
    if (([...s].length === 1) && prev.gloss.length < 80) prev.gloss += ' | ' + g;
  }
}

// ---------- Hán Việt ----------
// Data: hanviet-pinyin-words (keyed by traditional char + numbered pinyin), so a
// polyphonic character gets the right reading in each word (行 hành / hàng ...).
const numbered = (p) => p.toLowerCase().replace(/u:/g, 'v').split(' ');
function hvSyllable(tradChar, py) {
  const d = hanvietData[tradChar];
  if (!d) return '';
  const pick = (arr) => (arr && arr.length ? arr[0] : '');
  if (d['*']) return pick(d['*']);
  let r = pick(d[py]);
  if (!r && py.endsWith('5')) {
    for (const t of '1234') r = r || pick(d[py.slice(0, -1) + t]);
  }
  if (!r) {
    // fall back to any reading (prefer the first listed)
    for (const k of Object.keys(d)) { r = pick(d[k]); if (r) break; }
  }
  return r;
}
function hvWord(trad, raw) {
  const tc = [...trad], py = numbered(raw);
  if (tc.length !== py.length) return tc.map((c) => hvSyllable(c, '')).join(' ');
  return tc.map((c, i) => hvSyllable(c, py[i])).join(' ');
}

// ---------- choose vocabulary ----------
function score(w, f, lv) {
  const len = [...w].length;
  let s = Math.log(f + 1);
  if (lv) s += 9 - lv; // HSK 1 gets +8 … HSK 7-9 gets +2
  if (len === 4) s -= 2;
  if (len === 3) s -= 0.5;
  return s;
}
const words = [];
const charSet = new Set();
const keep = (w, e, lv, f) => {
  const len = [...w].length;
  words.push([w, e.py.join(' / '), e.gloss, Math.round(score(w, f, lv) * 100) / 100, lv, len === 1 ? '' : hvWord(e.trad, e.raw)]);
  for (const c of w) charSet.add(c);
};
// 1) multi-character words: HSK words or reasonably frequent ones
for (const [w, e] of entries) {
  if ([...w].length === 1) continue;
  const lv = hsk.get(w) ?? 0;
  const f = freq.get(w) ?? 0;
  if (e.proper && !lv) continue;
  if (lv || f >= 300) keep(w, e, lv, f);
}
// 2) single characters that appear in those words (or in HSK) and have stroke data
for (const [w, e] of entries) {
  if ([...w].length !== 1) continue;
  const lv = hsk.get(w) ?? 0;
  if (!charSet.has(w) && !lv) continue;
  if (!fs.existsSync(path.join(strokeDir, `${w}.json`))) continue;
  keep(w, e, lv, freq.get(w) ?? 0);
}
words.sort((a, b) => b[3] - a[3]);
fs.writeFileSync(path.join(out, 'words.json'), JSON.stringify(words));

// ---------- per-character data ----------
// hv[c] = [[hán việt, pinyin], ...] for every reading of the character.
const hv = {};
const allReadings = new Map(); // simplified char -> Map(hv -> pinyin)
for (const e of cedict) {
  if ([...e.simplified].length !== 1 || isProper(e.pinyin)) continue;
  const c = e.simplified;
  if (!charSet.has(c)) continue;
  const r = hvSyllable(e.traditional, numbered(e.pinyin)[0]);
  if (!r) continue;
  if (!allReadings.has(c)) allReadings.set(c, new Map());
  const m = allReadings.get(c);
  if (!m.has(r)) m.set(r, toneMarks(e.pinyin));
}
for (const c of charSet) {
  const m = allReadings.get(c);
  if (m) hv[c] = [...m].slice(0, 4);
}
let strokeCount = 0, missingStroke = [];
for (const c of charSet) {
  const p = path.join(strokeDir, `${c}.json`);
  if (fs.existsSync(p)) {
    const d = JSON.parse(fs.readFileSync(p, 'utf8'));
    fs.writeFileSync(
      path.join(out, 'strokes', `${c.codePointAt(0).toString(16)}.json`),
      JSON.stringify({ strokes: d.strokes, medians: d.medians }),
    );
    strokeCount++;
  } else missingStroke.push(c);
}
fs.writeFileSync(path.join(out, 'hanviet.json'), JSON.stringify(hv));

console.log(`words: ${words.length}, chars: ${charSet.size}, strokes: ${strokeCount}, hanviet: ${Object.keys(hv).length}`);
console.log('chars without strokes:', missingStroke.length, missingStroke.slice(0, 30).join(''));
console.log('chars without hanviet:', [...charSet].filter((c) => !hv[c]).length);
