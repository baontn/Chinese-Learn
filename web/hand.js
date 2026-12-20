'use strict';
// Handwriting simulation: draws a character the way a person writes it with a pen
// (pressure-varying line, slight wobble, natural pauses) and offers a free-draw pad.
// Stroke data: medians/strokes in the 1024-unit Make Me a Hanzi space (y axis points up, baseline 900).
window.Hand = (() => {
  const SIZE = 260;
  let cv, ctx, dpr, data, seed;
  let ghost = true, mode = 'idle'; // idle | sim | free
  let token = 0, raf = 0;
  let paths = [];      // simulated strokes: [{pts:[{x,y,w}], len}]
  let user = [];       // free-draw strokes: [[{x,y,w}]]
  let simDone = 0, simProgress = 0, penTip = null;
  let listeners = null;

  const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

  // ---- build smooth, slightly wobbly pen paths from the medians ----
  function catmull(p, n) {
    const out = [];
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([
          0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
        ]);
      }
    }
    out.push(p[p.length - 1]);
    return out;
  }
  function build() {
    const r = rng(seed);
    const tilt = (r() - 0.5) * 0.05; // whole character leans a little, like real handwriting
    const s = SIZE / 1024;
    paths = data.medians.map((m) => {
      const base = m.length > 1 ? m : [m[0], [m[0][0] + 1, m[0][1]]];
      const sm = catmull(base, 8);
      const phase = r() * 6.28, amp = 3 + r() * 4, freq = 0.012 + r() * 0.01;
      let acc = 0;
      const pts = sm.map((q, i) => {
        if (i) acc += Math.hypot(q[0] - sm[i - 1][0], q[1] - sm[i - 1][1]);
        return { q, acc };
      });
      const total = acc || 1;
      const prev = pts.map((o, i) => {
        const a = sm[Math.max(0, i - 1)], b = sm[Math.min(sm.length - 1, i + 1)];
        const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
        const off = amp * Math.sin(o.acc * freq + phase) * Math.min(1, o.acc / 60, (total - o.acc) / 60 + 0.2);
        let x = o.q[0] + (-dy / L) * off, y = o.q[1] + (dx / L) * off;
        x += (y - 450) * tilt; // slant
        const t = o.acc / total;
        // pen pressure: light touch-down, full in the middle, lifting off at the end
        const press = t < 0.1 ? 0.55 + 4.5 * t : t > 0.72 ? 1 - 0.75 * ((t - 0.72) / 0.28) : 1;
        return { x: x * s, y: (900 - y) * s, w: 33 * s * press, d: o.acc * s };
      });
      return { pts: prev, len: total * s };
    });
  }

  // ---- drawing ----
  function clear() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, SIZE, SIZE);
    if (ghost) {
      ctx.save();
      ctx.scale(SIZE / 1024, SIZE / 1024);
      ctx.translate(0, 900);
      ctx.scale(1, -1);
      ctx.fillStyle = 'rgba(120,110,100,.16)';
      for (const d of data.strokes) ctx.fill(new Path2D(d));
      ctx.restore();
    }
  }
  function inkStroke(pts, upTo) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 1; i < pts.length; i++) {
      if (upTo !== undefined && pts[i - 1].d > upTo) break;
      const a = pts[i - 1];
      let b = pts[i];
      if (upTo !== undefined && b.d > upTo) { // cut the last segment where the pen is now
        const f = (upTo - a.d) / (b.d - a.d || 1);
        b = { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, w: a.w + (b.w - a.w) * f };
        penTip = b;
      }
      ctx.lineWidth = Math.max(1.2, (a.w + b.w) / 2);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }
  const INK = '#1d3a8a';
  function render() {
    clear();
    ctx.strokeStyle = INK;
    penTip = null;
    if (mode === 'sim' || (mode === 'idle' && simDone)) {
      for (let i = 0; i < simDone && i < paths.length; i++) inkStroke(paths[i].pts);
      if (mode === 'sim' && simDone < paths.length) inkStroke(paths[simDone].pts, simProgress);
    }
    ctx.strokeStyle = INK;
    for (const st of user) drawUser(st);
    if (penTip) {
      ctx.save();
      ctx.fillStyle = 'rgba(192,57,43,.9)';
      ctx.beginPath(); ctx.arc(penTip.x, penTip.y, 3.5, 0, 6.3); ctx.fill();
      ctx.restore();
    }
  }
  function drawUser(st) {
    if (!st.length) return;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (st.length === 1) { ctx.beginPath(); ctx.arc(st[0].x, st[0].y, st[0].w / 2, 0, 6.3); ctx.fillStyle = INK; ctx.fill(); return; }
    for (let i = 1; i < st.length; i++) {
      ctx.lineWidth = (st[i - 1].w + st[i].w) / 2;
      const m0 = i > 1 ? { x: (st[i - 2].x + st[i - 1].x) / 2, y: (st[i - 2].y + st[i - 1].y) / 2 } : st[0];
      const m1 = { x: (st[i - 1].x + st[i].x) / 2, y: (st[i - 1].y + st[i].y) / 2 };
      ctx.beginPath(); ctx.moveTo(m0.x, m0.y); ctx.quadraticCurveTo(st[i - 1].x, st[i - 1].y, m1.x, m1.y); ctx.stroke();
    }
  }

  // ---- simulation ----
  function stop() { token++; cancelAnimationFrame(raf); }
  function play(onEnd) {
    stop();
    mode = 'sim'; simDone = 0; simProgress = 0; user = [];
    const my = token;
    let strokeIdx = 0, t0 = performance.now(), pause = 0;
    const speed = 0.32; // canvas px per ms: unhurried, readable pace
    function frame(now) {
      if (my !== token) return;
      const dt = Math.min(50, now - t0); t0 = now;
      if (pause > 0) pause -= dt;
      else {
        simProgress += dt * speed * (0.75 + 0.5 * Math.sin(strokeIdx * 1.7 + simProgress / 40)); // pace varies a little
        if (strokeIdx < paths.length && simProgress >= paths[strokeIdx].len) {
          strokeIdx++; simDone = strokeIdx; simProgress = 0;
          pause = 200 + (strokeIdx % 3) * 60; // pen lifts between strokes
        }
      }
      render();
      if (strokeIdx >= paths.length) { mode = 'idle'; render(); if (onEnd) onEnd(); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }

  // ---- free drawing ----
  function pos(e) {
    const r = cv.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE };
  }
  function down(e) {
    if (mode !== 'free') return;
    e.preventDefault();
    cv.setPointerCapture(e.pointerId);
    const p = pos(e);
    user.push([{ ...p, w: width(e, 0) }]);
    render();
  }
  function move(e) {
    if (mode !== 'free' || !user.length || e.buttons === 0) return;
    e.preventDefault();
    const st = user[user.length - 1];
    const p = pos(e), last = st[st.length - 1];
    const sp = Math.hypot(p.x - last.x, p.y - last.y);
    if (sp < 1.2) return;
    st.push({ ...p, w: width(e, sp, last.w) });
    render();
  }
  function width(e, speed, prev) {
    // pen pressure when available, otherwise faster = thinner (like a real pen)
    const target = e.pointerType === 'pen' && e.pressure ? 2 + e.pressure * 6 : Math.max(2.6, 7.5 - speed * 0.35);
    return prev ? prev * 0.6 + target * 0.4 : target;
  }
  function up(e) { try { cv.releasePointerCapture(e.pointerId); } catch (_) { /* not captured */ } if (listeners) listeners.onStroke(user.length); }

  // ---- public ----
  function init(canvas, strokeData, char) {
    stop();
    cv = canvas; data = strokeData; seed = char.codePointAt(0);
    dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.width = SIZE * dpr; cv.height = SIZE * dpr;
    cv.style.width = SIZE + 'px'; cv.style.height = SIZE + 'px';
    ctx = cv.getContext('2d');
    mode = 'idle'; user = []; simDone = 0; simProgress = 0;
    cv.onpointerdown = down; cv.onpointermove = move; cv.onpointerup = up; cv.onpointercancel = up;
    build();
    render();
  }
  return {
    init, play,
    setGhost(v) { ghost = v; if (cv) render(); },
    get ghost() { return ghost; },
    free(on) { stop(); mode = on ? 'free' : 'idle'; if (on) { simDone = 0; } if (cv) { cv.style.cursor = on ? 'crosshair' : 'default'; render(); } },
    clearUser() { stop(); user = []; simDone = 0; mode = mode === 'free' ? 'free' : 'idle'; if (cv) render(); },
    undo() { user.pop(); render(); },
    onStroke(fn) { listeners = { onStroke: fn }; },
    stop() { stop(); if (mode === 'sim') mode = 'idle'; },
  };
})();
