'use strict';
/* =========================================================
   Simulasi Ujian — logika aplikasi
   Data soal ada di soal.js (const EXAMS).
   ========================================================= */

const LET = 'ABCDE';
const $ = s => document.querySelector(s);
const app = $('#app'), dlg = $('#dlg'), live = $('#live');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Util ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Format teks soal: paragraf kode (berakhiran ; } ] ?>) tampil di kotak monospace, sisanya teks biasa */
const qfmt = s => String(s).split('\n\n').map(p => /(;|\}|\]|\?>)\s*$/.test(p)
  ? `<pre class="code"><code>${esc(p)}</code></pre>` : `<p class="qp">${esc(p)}</p>`).join('');
const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
const say = m => { live.textContent = ''; setTimeout(() => live.textContent = m, 50); };
const store = {
  get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k){ try { localStorage.removeItem(k); } catch {} }
};
const K = {
  sesi: id => `simujian:sesi:${id}`,
  terbaik: id => `simujian:terbaik:${id}`,
  pref: 'simujian:pref',
  tema: 'simujian:tema'
};

/* ---------- Ikon ---------- */
const ic = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  back:  ic('<path d="M15 18l-6-6 6-6"/>'),
  fwd:   ic('<path d="M9 18l6-6-6-6"/>'),
  clock: ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>'),
  flag:  ic('<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>'),
  list:  ic('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
  check: ic('<path d="M20 6L9 17l-5-5"/>'),
  x:     ic('<path d="M18 6L6 18M6 6l12 12"/>'),
  sun:   ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon:  ic('<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>'),
  redo:  ic('<path d="M3 12a9 9 0 019-9 9.7 9.7 0 016.7 2.7L21 8M21 3v5h-5M21 12a9 9 0 01-9 9 9.7 9.7 0 01-6.7-2.7L3 16M3 21v-5h5"/>'),
  home:  ic('<path d="M3 10l9-7 9 7v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>'),
  save:  ic('<path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>'),
  kbd:   ic('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>'),
  pad:   ic('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>'),
  mark:  ic('<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><path d="M9 14l2 2 4-4"/>')
};

/* Motif garis lintasan lari (dekorasi kartu utama) */
const LANES = `<svg class="lanes" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
  <path d="M-20 300 C 120 300, 280 230, 430 20"/>
  <path d="M-20 270 C 110 270, 262 206, 410 0"/>
  <path d="M-20 240 C 100 240, 244 182, 390 -20"/>
  <path d="M-20 330 C 130 330, 298 254, 450 40"/>
  <path class="dash" d="M-20 285 C 115 285, 271 218, 420 10"/></svg>`;

/* ---------- Tema ---------- */
const themeIcon = () => document.documentElement.dataset.theme === 'dark' ? I.sun : I.moon;
function setTheme(t, save){
  document.documentElement.dataset.theme = t;
  const m = document.querySelector('meta[name=theme-color]');
  if (m) m.content = t === 'dark' ? '#0A1310' : '#EBF1EE';
  if (save) store.set(K.tema, t);
  document.querySelectorAll('[data-a=tema]').forEach(b => b.innerHTML = themeIcon());
}
setTheme(document.documentElement.dataset.theme || 'light', false);
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', e => {
  if (!store.get(K.tema)) setTheme(e.matches ? 'dark' : 'light', false);
});

/* ---------- State ---------- */
let S = null; // sesi ujian aktif
const getPref = id => {
  const m = document.querySelector(`input[name="mode-${id}"]:checked`);
  const sh = document.getElementById('shuf-' + id);
  if (m) return { mode: m.value, shuffle: !!(sh && sh.checked) };
  return Object.assign({ mode: 'ujian', shuffle: false }, store.get(K.pref) || {});
};

/* =========================================================
   BERANDA
   ========================================================= */
function topbar(inner){
  return `<header class="bar"><div class="bar-in">
    <div class="brand"><span class="brand-mark">${I.mark}</span>Simulasi Ujian</div>
    <div class="grow"></div>${inner}</div></header>`;
}

function home(){
  stopTimer(); if (S) S.live = false;
  if (dlg.open) dlg.close();
  document.title = 'Simulasi Ujian';
  const pref = getPref('x');
  app.innerHTML = topbar(`<button class="ib" data-a="tema" aria-label="Ganti tema terang atau gelap">${themeIcon()}</button>`) + `
  <main class="page">
    <section class="intro">
      <h1>Latihan ujian, tanpa tegang.</h1>
      <p>Kerjakan soal dengan timer dan nilai otomatis. Jawabanmu tersimpan di perangkat ini, jadi aman kalau halaman tertutup.</p>
    </section>
    <div class="exams">
      ${EXAMS.map(e => examCard(e, pref)).join('')}
      <aside class="tips" aria-label="Tips">
        <h2>Biar makin nyaman</h2>
        <div class="tip"><span class="ico">${I.save}</span><div><h3>Progres tersimpan otomatis</h3><p>Keluar kapan saja, lanjutkan dari beranda. Timer tetap berjalan seperti ujian sungguhan.</p></div></div>
        <div class="tip"><span class="ico">${I.flag}</span><div><h3>Tandai soal ragu-ragu</h3><p>Tekan tombol bendera di soal, lalu periksa lagi sebelum mengirim.</p></div></div>
        <div class="tip"><span class="ico">${I.kbd}</span><div><h3>Pintasan keyboard</h3><p>A–E memilih jawaban, tombol panah pindah soal, F menandai ragu-ragu.</p></div></div>
      </aside>
    </div>
  </main>`;
}

function examCard(e, pref){
  const saved = store.get(K.sesi(e.id));
  const live = saved && saved.endAt > Date.now() ? saved : null;
  if (saved && !live) store.del(K.sesi(e.id));
  const best = store.get(K.terbaik(e.id));
  const chips = e.sub.split('•').map(s => `<li>${esc(s.trim())}</li>`).join('');
  let resume = '';
  if (live){
    const done = live.ans.filter(a => a !== null).length;
    const left = Math.ceil((live.endAt - Date.now()) / 1000);
    resume = `<div class="resume"><div><b>Ujian belum selesai</b><small>${done} dari ${e.q.length} soal terjawab · sisa waktu ${fmt(left)}</small></div>
      <button class="btn pri" data-a="resume" data-id="${e.id}">Lanjutkan ujian</button></div>`;
  }
  return `<article class="hero">${LANES}
    <div><h2>${esc(e.title)}</h2></div>
    <ul class="meta">${chips}</ul>
    ${resume}
    <div class="setup">
      <div class="seg" role="radiogroup" aria-label="Mode pengerjaan">
        <label><input type="radio" name="mode-${e.id}" value="ujian" ${pref.mode === 'ujian' ? 'checked' : ''}><span>Mode ujian</span></label>
        <label><input type="radio" name="mode-${e.id}" value="latihan" ${pref.mode === 'latihan' ? 'checked' : ''}><span>Mode latihan</span></label>
      </div>
      <p class="mode-hint" id="hint-${e.id}"></p>
      <label class="switch"><span>Acak urutan soal</span><input type="checkbox" id="shuf-${e.id}" ${pref.shuffle ? 'checked' : ''}><span class="sw"></span></label>
    </div>
    <button class="btn pri block" data-a="start" data-id="${e.id}">${live ? 'Mulai ulang dari awal' : 'Mulai ujian'}</button>
    ${best ? `<div class="best">Skor terbaikmu <b>${best.score}</b> · ${best.date}</div>` : ''}
  </article>`;
}

/* Petunjuk mode */
document.addEventListener('change', e => {
  if (e.target.name && e.target.name.startsWith('mode-')) hintMode(e.target.name.slice(5));
  if ((e.target.name && e.target.name.startsWith('mode-')) || (e.target.id && e.target.id.startsWith('shuf-'))){
    const id = (e.target.name || e.target.id).replace(/^(mode|shuf)-/, '');
    store.set(K.pref, getPref(id));
  }
});
function hintMode(id){
  const h = document.getElementById('hint-' + id); if (!h) return;
  h.textContent = getPref(id).mode === 'latihan'
    ? 'Kunci jawaban langsung muncul setelah kamu memilih.'
    : 'Kunci jawaban baru terlihat setelah ujian selesai.';
}
new MutationObserver(() => EXAMS.forEach(e => hintMode(e.id))).observe(app, { childList: true });

/* =========================================================
   MULAI / LANJUT
   ========================================================= */
function begin(id, resume){
  const ex = EXAMS.find(e => e.id === id); if (!ex) return;
  const n = ex.q.length;
  const saved = resume ? store.get(K.sesi(id)) : null;
  if (saved && saved.endAt > Date.now()){
    S = { ex, order: saved.order, ans: saved.ans, flags: saved.flags, cur: saved.cur,
          startedAt: saved.startedAt, endAt: saved.endAt, mode: saved.mode };
  } else {
    const p = getPref(id); store.set(K.pref, p);
    let order = [...Array(n).keys()];
    if (p.shuffle) for (let i = n - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const now = Date.now();
    S = { ex, order, ans: Array(n).fill(null), flags: Array(n).fill(false), cur: 0,
          startedAt: now, endAt: now + ex.minutes * 60000, mode: p.mode };
  }
  S.qs = S.order.map(i => ex.q[i]);
  S.filter = 'all'; S.live = true; S.w5 = false; S.w1 = false;
  save();
  renderExam();
  stopTimer(); S.timer = setInterval(tick, 1000); tick();
}

function save(){
  if (!S) return;
  store.set(K.sesi(S.ex.id), { order: S.order, ans: S.ans, flags: S.flags, cur: S.cur,
    startedAt: S.startedAt, endAt: S.endAt, mode: S.mode });
}
function stopTimer(){ if (S && S.timer){ clearInterval(S.timer); S.timer = null; } }

function tick(){
  if (!S || !S.live) return;
  const left = Math.max(0, Math.ceil((S.endAt - Date.now()) / 1000));
  const t = $('#t');
  if (t){
    t.textContent = fmt(left);
    const p = t.closest('.timer');
    p.classList.toggle('warn', left <= 300 && left > 60);
    p.classList.toggle('danger', left <= 60);
  }
  if (left <= 300 && left > 60 && !S.w5){ S.w5 = true; say('Sisa waktu lima menit.'); }
  if (left <= 60 && !S.w1){ S.w1 = true; say('Sisa waktu satu menit.'); }
  if (left <= 0) finish(true);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

/* =========================================================
   LAYAR UJIAN
   ========================================================= */
function renderExam(){
  document.title = S.ex.title + ' — Simulasi Ujian';
  app.innerHTML = `
  <header class="bar"><div class="bar-in">
    <button class="ib" data-a="exit" aria-label="Keluar dari ujian">${I.back}</button>
    <div class="bar-title"><strong>${esc(S.ex.title)}</strong><span id="count"></span></div>
    <div class="timer" role="timer" aria-label="Sisa waktu">${I.clock}<span id="t">${fmt(Math.max(0, Math.ceil((S.endAt - Date.now()) / 1000)))}</span></div>
  </div></header>
  <div class="layout">
    <main class="main">
      <div class="prog">
        <div class="prog-top"><span id="ptxt"></span><span id="pmode"></span></div>
        <div class="track" role="progressbar" aria-label="Soal terjawab" aria-valuemin="0" aria-valuemax="${S.qs.length}"><div class="fill" id="pfill"></div></div>
      </div>
      <nav class="strip" id="strip" aria-label="Navigasi soal"></nav>
      <article class="qcard" id="qcard"></article>
      <div class="actions" id="actions"></div>
    </main>
    <aside class="panel" aria-label="Daftar soal">
      <h2>Daftar soal</h2>
      <div class="grid" id="pgrid"></div>
      <div class="legend"><span><i class="c"></i>Sekarang</span><span><i class="a"></i>Terjawab</span><span><i></i>Kosong</span><span><i class="f"></i>Ragu-ragu</span></div>
      <button class="btn pri block" data-a="send">Kirim jawaban</button>
    </aside>
  </div>`;
  renderQ(); renderNav();
}

const answered = () => S.ans.filter(a => a !== null).length;

function chipsHTML(){
  return S.qs.map((_, i) => {
    const st = (S.ans[i] !== null ? 'jawaban terisi' : 'belum dijawab') + (S.flags[i] ? ', ditandai ragu-ragu' : '');
    return `<button class="chip ${S.ans[i] !== null ? 'ans' : ''} ${S.flags[i] ? 'flag' : ''} ${i === S.cur ? 'cur' : ''}" data-a="go" data-i="${i}" aria-label="Soal ${i + 1}, ${st}" ${i === S.cur ? 'aria-current="step"' : ''}>${i + 1}</button>`;
  }).join('');
}

function renderNav(){
  const n = S.qs.length, d = answered();
  $('#count').textContent = `Soal ${S.cur + 1} dari ${n}`;
  $('#ptxt').innerHTML = `<b>${d}</b> dari ${n} terjawab`;
  $('#pmode').textContent = S.mode === 'latihan' ? 'Mode latihan' : 'Mode ujian';
  const pf = $('#pfill'); pf.style.width = (d / n * 100) + '%';
  pf.parentElement.setAttribute('aria-valuenow', d);
  const strip = $('#strip');
  strip.innerHTML = chipsHTML() + `<button class="more" data-a="all" aria-label="Lihat semua soal">${I.list}Semua</button>`;
  const c = strip.querySelector('.cur');
  if (c) strip.scrollTo({ left: c.offsetLeft - strip.clientWidth / 2 + c.offsetWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
  $('#pgrid').innerHTML = chipsHTML();
  const last = S.cur === n - 1;
  $('#actions').innerHTML = `
    <button class="btn" data-a="prev" ${S.cur === 0 ? 'disabled' : ''}>${I.back}Kembali</button>
    ${last
      ? `<button class="btn pri next" data-a="send">Selesai ${I.check}</button>`
      : `<button class="btn pri next" data-a="next">Berikutnya ${I.fwd}</button>`}`;
}

function renderQ(){
  const q = S.qs[S.cur], a = S.ans[S.cur], practice = S.mode === 'latihan', shown = practice && a !== null;
  const opts = q[1].map((o, i) => {
    let cls = '';
    if (shown){ if (i === q[2]) cls = 'right'; else if (i === a) cls = 'wrong'; }
    return `<button class="opt ${cls}" role="radio" aria-checked="${a === i}" data-a="pick" data-i="${i}" ${shown ? 'disabled' : ''}>
      <span class="ltr">${LET[i]}</span><span class="tx">${esc(o)}</span></button>`;
  }).join('');
  const fb = shown ? (a === q[2]
    ? `<div class="fb ok" role="status">${I.check}<div>Jawabanmu benar.</div></div>`
    : `<div class="fb no" role="status">${I.x}<div>Belum tepat. <span>Jawaban yang benar: <b>${LET[q[2]]}. ${esc(q[1][q[2]])}</b></span></div></div>`) : '';
  $('#qcard').innerHTML = `
    <div class="qhead">
      <div class="qno">Soal <b>${S.cur + 1}</b> / ${S.qs.length}</div>
      <button class="flagbtn" data-a="flag" aria-pressed="${!!S.flags[S.cur]}">${I.flag}Ragu-ragu</button>
    </div>
    <div class="qt" id="qt">${qfmt(q[0])}</div>
    <div class="opts" role="radiogroup" aria-labelledby="qt">${opts}</div>${fb}`;
}

function go(i){
  if (!S || i < 0 || i >= S.qs.length) return;
  S.cur = i; if (dlg.open) dlg.close(); save(); renderQ(); renderNav();
  scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
}
function pick(i){
  if (S.mode === 'latihan' && S.ans[S.cur] !== null) return;
  S.ans[S.cur] = i; save(); renderQ(); renderNav();
}
function flag(){
  S.flags[S.cur] = !S.flags[S.cur]; save(); renderQ(); renderNav();
  say(S.flags[S.cur] ? 'Soal ditandai ragu-ragu' : 'Tanda ragu-ragu dilepas');
}

/* ---------- Dialog ---------- */
function openD(html){ dlg.innerHTML = `<div class="dialog">${html}</div>`; if (!dlg.open) dlg.showModal(); }

function dAll(){
  const n = S.qs.length, d = answered(), f = S.flags.filter(Boolean).length;
  openD(`<h2>Semua soal</h2><p>${d} terjawab · ${n - d} kosong${f ? ` · ${f} ragu-ragu` : ''}</p>
    <div class="grid">${chipsHTML()}</div>
    <div class="btns"><button class="btn" data-a="close">Tutup</button></div>`);
}
function dExit(){
  openD(`<h2>Keluar dari ujian?</h2>
    <p>Jawabanmu tersimpan, tapi waktu tetap berjalan. Kamu bisa melanjutkan dari beranda selama waktunya belum habis.</p>
    <div class="btns">
      <button class="btn pri" data-a="saveexit">Simpan dan keluar</button>
      <button class="btn" data-a="close">Lanjut mengerjakan</button>
      <button class="btn danger-t" data-a="discard">Hapus progres dan keluar</button>
    </div>`);
}
function dSend(){
  const n = S.qs.length, d = answered(), blank = n - d, f = S.flags.filter(Boolean).length;
  const first = S.ans.findIndex(a => a === null);
  const warn = blank || f
    ? `Masih ada ${[blank ? blank + ' soal kosong' : '', f ? f + ' soal ragu-ragu' : ''].filter(Boolean).join(' dan ')}. Kamu tidak bisa mengubah jawaban setelah dikirim.`
    : 'Semua soal sudah dijawab. Kamu tidak bisa mengubah jawaban setelah dikirim.';
  openD(`<h2>Kirim semua jawaban?</h2><p>${warn}</p>
    <div class="stats">
      <div class="stat"><b>${d}</b><span>Terjawab</span></div>
      <div class="stat"><b>${blank}</b><span>Kosong</span></div>
      <div class="stat"><b>${f}</b><span>Ragu-ragu</span></div>
    </div>
    <div class="btns">
      <button class="btn pri" data-a="finish">Kirim jawaban</button>
      ${blank ? `<button class="btn" data-a="go" data-i="${first}">Periksa soal kosong</button>` : `<button class="btn" data-a="close">Periksa lagi</button>`}
    </div>`);
}

/* =========================================================
   HASIL
   ========================================================= */
function finish(auto){
  if (!S) return;
  stopTimer(); S.live = false; if (dlg.open) dlg.close();
  const n = S.qs.length;
  const rows = S.qs.map((q, i) => ({ q, i, a: S.ans[i], ok: S.ans[i] === q[2], blank: S.ans[i] === null, flag: S.flags[i] }));
  const right = rows.filter(r => r.ok).length, blank = rows.filter(r => r.blank).length, wrong = n - right - blank;
  const sc = Math.round(right / n * 100);
  const used = Math.max(0, Math.round((Math.min(Date.now(), S.endAt) - S.startedAt) / 1000));
  S.rows = rows; S.score = sc; S.counts = { right, wrong, blank, flag: S.flags.filter(Boolean).length };
  store.del(K.sesi(S.ex.id));
  const prev = store.get(K.terbaik(S.ex.id));
  const isBest = !prev || sc > prev.score;
  if (isBest) store.set(K.terbaik(S.ex.id), { score: sc, date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) });

  const verdict = sc >= 85 ? 'Luar biasa!' : sc >= 70 ? 'Bagus, pertahankan.' : sc >= 50 ? 'Sudah cukup, bisa lebih baik.' : 'Perlu belajar lagi.';
  const hint = sc >= 70 ? 'Kamu menguasai sebagian besar materi.' : 'Periksa pembahasan di bawah, lalu coba lagi.';
  document.title = `Hasil ${sc} — ${S.ex.title}`;
  app.innerHTML = topbar(`<button class="ib" data-a="home" aria-label="Ke beranda">${I.home}</button><button class="ib" data-a="tema" aria-label="Ganti tema terang atau gelap">${themeIcon()}</button>`) + `
  <main class="result">
    <section class="score-card" aria-labelledby="rt">${LANES}
      <h1 id="rt">${esc(S.ex.title)}</h1>
      <div class="ring ${sc < 50 ? 'low' : ''}" role="img" aria-label="Nilai ${sc} dari 100">
        <svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" id="rfg" cx="60" cy="60" r="52"/></svg>
        <div class="num" id="rnum">${reduced ? sc : 0}</div>
      </div>
      <div class="verdict">${verdict}</div>
      <p class="sub">${auto ? 'Waktu habis, jawaban dikirim otomatis. ' : ''}${hint}${isBest && prev ? ' Ini skor terbaikmu.' : ''}</p>
      <div class="tiles">
        <div class="tile"><b>${right}</b><span>Benar</span></div>
        <div class="tile"><b>${wrong}</b><span>Salah</span></div>
        <div class="tile"><b>${blank}</b><span>Kosong</span></div>
        <div class="tile"><b>${fmt(used)}</b><span>Waktu</span></div>
      </div>
    </section>
    <div class="res-actions">
      <button class="btn pri" data-a="again">${I.redo}Ulangi ujian</button>
      <button class="btn" data-a="home">${I.home}Beranda</button>
    </div>
    <section aria-labelledby="rvt">
      <div class="rv-head"><h2 id="rvt">Pembahasan jawaban</h2></div>
      <div class="filters" id="filters"></div>
      <div id="rvlist"></div>
    </section>
  </main>`;
  renderReview();
  scrollTo(0, 0);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $('#rfg').style.strokeDashoffset = 327 * (1 - sc / 100);
    if (reduced) return;
    const num = $('#rnum'), t0 = performance.now();
    (function step(t){
      const p = Math.min(1, (t - t0) / 1100);
      num.textContent = Math.round(sc * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }));
}

function renderReview(){
  const c = S.counts, all = S.rows.length;
  const F = [['all', 'Semua', all], ['wrong', 'Salah', c.wrong], ['blank', 'Kosong', c.blank], ['right', 'Benar', c.right], ['flag', 'Ragu-ragu', c.flag]];
  $('#filters').innerHTML = F.map(([k, l, n]) => `<button class="fchip" data-a="filter" data-f="${k}" aria-pressed="${S.filter === k}">${l}<small>${n}</small></button>`).join('');
  const list = S.rows.filter(r =>
    S.filter === 'all' ? true : S.filter === 'right' ? r.ok : S.filter === 'blank' ? r.blank :
    S.filter === 'wrong' ? (!r.ok && !r.blank) : r.flag);
  $('#rvlist').innerHTML = list.length ? list.map(r => {
    const st = r.ok ? ['ok', 'Benar'] : r.blank ? ['nul', 'Tidak dijawab'] : ['no', 'Salah'];
    return `<article class="rv ${r.ok ? 'ok' : r.blank ? 'nul' : ''}">
      <div class="rv-top">Soal ${r.i + 1}<span class="badge ${st[0]}">${st[1]}</span>${r.flag ? `<span class="badge nul">Ragu-ragu</span>` : ''}</div>
      <div class="qt">${qfmt(r.q[0])}</div>
      ${r.q[1].map((o, k) => {
        const key = k === r.q[2], mine = k === r.a && !key;
        return `<div class="ro ${key ? 'key' : mine ? 'mine' : ''}"><span class="l">${LET[k]}</span><span>${esc(o)}</span>
          <span class="tag">${key ? (k === r.a ? 'Jawabanmu · Kunci' : 'Kunci') : mine ? 'Jawabanmu' : ''}</span></div>`;
      }).join('')}
    </article>`;
  }).join('') : `<div class="empty">Tidak ada soal di kategori ini.</div>`;
}

/* =========================================================
   EVENT
   ========================================================= */
const ACT = {
  tema: () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true),
  start: b => begin(b.dataset.id, false),
  resume: b => begin(b.dataset.id, true),
  again: () => begin(S.ex.id, false),
  home, close: () => dlg.close(),
  exit: dExit, send: dSend, all: dAll, finish: () => finish(false),
  saveexit: () => { save(); home(); },
  discard: () => { store.del(K.sesi(S.ex.id)); stopTimer(); S.live = false; home(); },
  go: b => go(+b.dataset.i),
  prev: () => go(S.cur - 1),
  next: () => go(S.cur + 1),
  pick: b => pick(+b.dataset.i),
  flag,
  filter: b => { S.filter = b.dataset.f; renderReview(); }
};
function onClick(e){
  const b = e.target.closest('[data-a]');
  if (b && ACT[b.dataset.a]) ACT[b.dataset.a](b);
}
app.addEventListener('click', onClick);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); else onClick(e); });

document.addEventListener('keydown', e => {
  if (!S || !S.live || dlg.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.closest && e.target.closest('input')) return;
  const k = e.key.toLowerCase(), opt = 'abcde'.indexOf(k) >= 0 ? 'abcde'.indexOf(k) : '12345'.indexOf(k);
  if (k.length === 1 && opt >= 0 && opt < S.qs[S.cur][1].length) pick(opt);
  else if (k === 'arrowright') go(S.cur + 1);
  else if (k === 'arrowleft') go(S.cur - 1);
  else if (k === 'f') flag();
  else return;
  e.preventDefault();
});

home();
