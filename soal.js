/* =========================================================
   Simulasi Ujian — tema "Lapangan"
   Hijau lapangan + kuning peluit, dengan motif garis lintasan.
   ========================================================= */

:root{
  --bg:#EBF1EE;
  --surface:#FFFFFF;
  --ink:#0F1F1A;
  --muted:#53665F;
  --line:#D3DFD8;

  --court:#0E6B52;
  --court-d:#0A5441;
  --on-court:#FFFFFF;
  --court-soft:#DCEFE6;
  --court-line:#86C6AB;
  --hero:#0E6B52;

  --whistle:#FFC531;
  --whistle-ink:#3B2A00;
  --whistle-soft:#FFF1C7;

  --ok:#12794A;
  --ok-soft:#DDF1E5;
  --bad:#BE3A2C;
  --bad-soft:#FBE4E0;

  --shadow:0 1px 2px rgba(15,31,26,.06),0 14px 28px -18px rgba(15,31,26,.28);
  --f-head:'Bricolage Grotesque',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;
  --f-body:'Figtree',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;

  --r-chip:10px;
  --r-btn:12px;
  --r-opt:14px;
  --r-card:20px;
  color-scheme:light;
}

:root[data-theme="dark"]{
  --bg:#0A1310;
  --surface:#12201B;
  --ink:#E8F2ED;
  --muted:#93AAA1;
  --line:#243832;

  --court:#42CC9E;
  --court-d:#7EE0BC;
  --on-court:#04271C;
  --court-soft:#143629;
  --court-line:#2C6F57;
  --hero:#0F4234;

  --whistle-ink:#FFE9A8;
  --whistle-soft:#3A2F0C;

  --ok:#52D694;
  --ok-soft:#133528;
  --bad:#FF8173;
  --bad-soft:#3C1E1A;

  --shadow:0 0 0 1px rgba(255,255,255,.02);
  color-scheme:dark;
}

*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-padding-top:84px}
body{
  margin:0;background:var(--bg);color:var(--ink);
  font-family:var(--f-body);font-size:1rem;line-height:1.55;
  -webkit-font-smoothing:antialiased;
  padding-bottom:env(safe-area-inset-bottom,0px);
}
button,input{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none;-webkit-tap-highlight-color:transparent}
button:disabled{cursor:not-allowed}
h1,h2,h3{font-family:var(--f-head);line-height:1.12;letter-spacing:-.015em;margin:0}
p{margin:0}
:focus-visible{outline:3px solid var(--court);outline-offset:2px;border-radius:6px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
svg{display:block;flex:none}
.i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}

/* ---------- Bar atas ---------- */
.bar{
  position:sticky;top:0;z-index:10;
  background:color-mix(in srgb,var(--bg) 88%,transparent);
  -webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  border-bottom:1px solid var(--line);
  padding-top:env(safe-area-inset-top,0px);
}
.bar-in{
  max-width:1080px;margin:0 auto;height:var(--bar-h,60px);padding:0 16px;
  display:flex;align-items:center;gap:12px;
}
.brand{display:flex;align-items:center;gap:10px;font:700 1.05rem var(--f-head);letter-spacing:-.01em}
.brand-mark{width:32px;height:32px;border-radius:10px;background:var(--court);color:var(--on-court);display:grid;place-items:center}
.brand-mark .i{width:18px;height:18px}
.grow{flex:1;min-width:0}
.ib{
  width:44px;height:44px;border-radius:12px;display:grid;place-items:center;
  color:var(--ink);transition:background .15s;
}
.ib:hover{background:var(--court-soft)}
.bar-title{flex:1;min-width:0;line-height:1.2}
.bar-title strong{display:block;font:700 1rem var(--f-head);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar-title span{font-size:.8rem;color:var(--muted)}

.timer{
  display:flex;align-items:center;gap:8px;padding:0 14px;height:40px;border-radius:999px;
  background:var(--surface);border:1.5px solid var(--line);
  font:700 1.05rem var(--f-head);font-variant-numeric:tabular-nums;
}
.timer .i{width:18px;height:18px;color:var(--muted)}
.timer.warn{background:var(--whistle-soft);border-color:var(--whistle);color:var(--whistle-ink)}
.timer.warn .i{color:inherit}
.timer.danger{background:var(--bad-soft);border-color:var(--bad);color:var(--bad)}
.timer.danger .i{color:inherit;animation:beat 1s ease-in-out infinite}
@keyframes beat{50%{transform:scale(1.25)}}

/* ---------- Tombol ---------- */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  min-height:48px;padding:0 22px;border-radius:var(--r-btn);
  background:var(--surface);color:var(--ink);border:1.5px solid var(--line);
  font-weight:700;transition:transform .12s,background .15s,border-color .15s;
}
.btn:hover:not(:disabled){border-color:var(--court)}
.btn:active:not(:disabled){transform:scale(.97)}
.btn:disabled{opacity:.4}
.btn.pri{background:var(--court);border-color:var(--court);color:var(--on-court)}
.btn.pri:hover:not(:disabled){background:var(--court-d);border-color:var(--court-d)}
:root[data-theme="dark"] .btn.pri:hover:not(:disabled){background:var(--court);filter:brightness(1.08)}
.btn.block{width:100%}
.btn.ghost{background:transparent}
.btn.danger-t{border-color:transparent;background:none;color:var(--bad);min-height:44px}

/* ---------- Halaman beranda ---------- */
.page{max-width:1080px;margin:0 auto;padding:20px 16px 48px}
.intro{padding:20px 0 24px;max-width:34rem}
.intro h1{font-size:clamp(2.1rem,7vw,3.4rem);font-weight:800;letter-spacing:-.03em}
.intro p{margin-top:12px;color:var(--muted);font-size:1.05rem;max-width:30rem}

.exams{display:grid;gap:20px}
@media(min-width:760px){.exams{grid-template-columns:repeat(2,1fr)}}

.hero{
  position:relative;overflow:hidden;isolation:isolate;
  background:var(--hero);color:#fff;border-radius:28px;padding:24px 22px 22px;
  display:flex;flex-direction:column;gap:18px;
}
.hero .lanes{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.hero .lanes path{fill:none;stroke:rgba(255,255,255,.16);stroke-width:2}
.hero .lanes path.dash{stroke-dasharray:6 10;stroke:rgba(255,255,255,.22)}
.hero::after{content:'';position:absolute;top:26px;right:24px;width:14px;height:14px;border-radius:50%;background:var(--whistle)}
.hero h2{font-size:clamp(1.55rem,5vw,2rem);font-weight:800;letter-spacing:-.02em;max-width:15ch}
.meta{display:flex;flex-wrap:wrap;gap:8px}
.meta li{
  list-style:none;display:flex;align-items:center;gap:6px;
  background:rgba(255,255,255,.14);border-radius:999px;padding:5px 12px;font-size:.88rem;font-weight:600;
}
.meta{margin:0;padding:0}
.meta .i{width:15px;height:15px}

.setup{display:grid;gap:12px;background:rgba(0,0,0,.2);border-radius:18px;padding:14px}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:rgba(0,0,0,.25);border-radius:12px;padding:4px}
.seg label{position:relative;cursor:pointer}
.seg input{position:absolute;opacity:0;inset:0;cursor:pointer}
.seg span{
  display:block;text-align:center;padding:10px 6px;border-radius:9px;font-weight:700;font-size:.93rem;
  color:rgba(255,255,255,.8);transition:background .15s,color .15s;
}
.seg input:checked+span{background:#fff;color:#0A3F31}
.seg input:focus-visible+span{outline:3px solid var(--whistle);outline-offset:1px}
.mode-hint{font-size:.85rem;color:rgba(255,255,255,.82);margin-top:-2px}
.switch{display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:600;cursor:pointer;min-height:44px}
.switch input{position:absolute;opacity:0}
.switch .sw{
  width:48px;height:28px;border-radius:999px;background:rgba(255,255,255,.28);position:relative;flex:none;transition:background .15s;
}
.switch .sw::after{
  content:'';position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .18s;
}
.switch input:checked+.sw{background:var(--whistle)}
.switch input:checked+.sw::after{transform:translateX(20px)}
.switch input:focus-visible+.sw{outline:3px solid #fff;outline-offset:2px}

.hero .btn{border-color:transparent}
.hero .btn.pri{background:var(--whistle);color:var(--whistle-ink);font-size:1.05rem;min-height:54px}
:root[data-theme="dark"] .hero .btn.pri{color:#2B1F00}
.hero .btn.pri:hover:not(:disabled){background:#FFD25E;border-color:transparent}
.hero .btn.alt{background:rgba(255,255,255,.16);color:#fff}
.hero .btn.alt:hover:not(:disabled){background:rgba(255,255,255,.26)}
.resume{background:#fff;color:#0A3F31;border-radius:16px;padding:14px;display:grid;gap:10px}
.resume b{font-family:var(--f-head);font-size:1.05rem}
.resume small{display:block;color:#476157;font-size:.88rem}
.hero .resume .btn.pri{background:var(--court);color:#fff}
.best{display:flex;align-items:center;gap:8px;font-size:.92rem;color:rgba(255,255,255,.9)}
.best b{color:var(--whistle)}

.tips{display:grid;gap:10px;align-content:start}
.tip{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-card);padding:16px 18px;display:flex;gap:14px}
.tip .ico{flex:none;width:40px;height:40px;border-radius:12px;background:var(--court-soft);color:var(--court-d);display:grid;place-items:center}
:root[data-theme="dark"] .tip .ico{color:var(--court)}
.tip h3{font-size:1rem;margin-bottom:2px}
.tip p{color:var(--muted);font-size:.93rem}
.tips h2{font-size:1.15rem;margin:2px 2px 4px}
@media(min-width:760px){.tips{grid-column:1/-1;grid-template-columns:repeat(3,1fr)}.tips h2{grid-column:1/-1}}

/* ---------- Layar ujian ---------- */
.layout{max-width:1080px;margin:0 auto;padding:16px 16px 0;display:grid;gap:16px;align-items:start}
@media(min-width:920px){.layout{grid-template-columns:minmax(0,1fr) 300px;gap:28px;padding-top:24px}}
.main{min-width:0}

.prog{display:grid;gap:8px;margin-bottom:14px}
.prog-top{display:flex;justify-content:space-between;font-size:.88rem;color:var(--muted);font-weight:600}
.prog-top b{color:var(--ink)}
.track{
  position:relative;height:14px;border-radius:999px;background:var(--surface);border:1.5px solid var(--line);
  background-image:repeating-linear-gradient(90deg,var(--line) 0 8px,transparent 8px 16px);
  background-size:100% 2px;background-repeat:no-repeat;background-position:0 50%;
}
.track .fill{position:absolute;left:0;top:-1.5px;bottom:-1.5px;border-radius:999px;background:var(--court);transition:width .35s ease;min-width:14px}
.track .fill::after{
  content:'';position:absolute;right:-1px;top:50%;width:18px;height:18px;border-radius:50%;
  background:var(--whistle);border:3px solid var(--surface);transform:translate(0,-50%);box-shadow:0 0 0 1.5px var(--court);
}

.strip{
  position:relative;display:flex;gap:8px;overflow-x:auto;padding:6px 4px 10px;margin:0 -4px 8px;
  scrollbar-width:none;scroll-snap-type:x proximity;
}
.strip::-webkit-scrollbar{display:none}
.strip .chip{scroll-snap-align:center}
.strip .more{
  flex:none;height:44px;padding:0 14px;border-radius:var(--r-chip);border:1.5px solid var(--line);background:var(--surface);
  font-weight:700;display:flex;align-items:center;gap:6px;position:sticky;right:0;
}
@media(min-width:920px){.strip{display:none}}

.chip{
  flex:none;min-width:44px;height:44px;border-radius:var(--r-chip);border:1.5px solid var(--line);background:var(--surface);
  font:700 .98rem var(--f-head);color:var(--muted);position:relative;transition:background .15s,border-color .15s;
}
.chip.ans{background:var(--court-soft);border-color:var(--court-line);color:var(--ink)}
.chip.cur{background:var(--court);border-color:var(--court);color:var(--on-court)}
.chip.flag::after{
  content:'';position:absolute;top:-5px;right:-5px;width:14px;height:14px;border-radius:50%;
  background:var(--whistle);border:2.5px solid var(--bg);
}
.dialog .chip.flag::after,.panel .chip.flag::after{border-color:var(--surface)}

.qcard{
  background:var(--surface);border:1px solid var(--line);border-radius:var(--r-card);
  padding:20px 18px;box-shadow:var(--shadow);
}
.qhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}
.qno{font:700 .95rem var(--f-head);color:var(--muted)}
.qno b{color:var(--ink);font-size:1.2rem}
.flagbtn{
  display:flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:999px;
  border:1.5px solid var(--line);font-weight:700;font-size:.9rem;color:var(--muted);transition:background .15s,border-color .15s;
}
.flagbtn[aria-pressed="true"]{background:var(--whistle-soft);border-color:var(--whistle);color:var(--whistle-ink)}
.flagbtn[aria-pressed="true"] .i{fill:var(--whistle)}
.flagbtn .i{width:17px;height:17px}

.qt{font-size:clamp(1.1rem,.98rem + .55vw,1.3rem);font-weight:600;line-height:1.5;max-width:62ch;margin-bottom:20px}

.opts{display:grid;gap:10px}
.opt{
  display:grid;grid-template-columns:36px 1fr;gap:14px;align-items:start;width:100%;text-align:left;
  padding:13px 14px;min-height:56px;border-radius:var(--r-opt);border:1.5px solid var(--line);background:var(--surface);
  line-height:1.45;transition:border-color .15s,background .15s,transform .1s;
}
.opt:hover:not(:disabled){border-color:var(--court)}
.opt:active:not(:disabled){transform:scale(.99)}
.opt .ltr{
  width:36px;height:36px;border-radius:50%;display:grid;place-items:center;
  font:700 .98rem var(--f-head);background:var(--bg);border:1.5px solid var(--line);color:var(--muted);transition:all .15s;
}
.opt .tx{padding-top:5px}
.opt[aria-checked="true"]{border-color:var(--court);background:var(--court-soft)}
.opt[aria-checked="true"] .ltr{background:var(--court);border-color:var(--court);color:var(--on-court)}
.opt.right{border-color:var(--ok);background:var(--ok-soft)}
.opt.right .ltr{background:var(--ok);border-color:var(--ok);color:#fff}
.opt.wrong{border-color:var(--bad);background:var(--bad-soft)}
.opt.wrong .ltr{background:var(--bad);border-color:var(--bad);color:#fff}
.opt:disabled{opacity:1;cursor:default}

.fb{margin-top:14px;padding:12px 14px;border-radius:var(--r-opt);font-weight:600;display:flex;gap:10px;align-items:flex-start}
.fb.ok{background:var(--ok-soft);color:var(--ok)}
.fb.no{background:var(--bad-soft);color:var(--bad)}
.fb .i{margin-top:2px}
.fb span{color:var(--ink);font-weight:500}

.actions{
  position:sticky;bottom:0;z-index:5;display:flex;gap:10px;
  padding:12px 0 calc(12px + env(safe-area-inset-bottom,0px));margin-top:16px;
  background:linear-gradient(to top,var(--bg) 72%,transparent);
}
.actions .btn{min-height:52px}
.actions .next{flex:1}

.panel{
  display:none;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-card);padding:18px;
  position:sticky;top:84px;box-shadow:var(--shadow);
}
@media(min-width:920px){.panel{display:block}}
.panel h2{font-size:1.1rem;margin-bottom:12px}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.grid .chip{width:100%;min-width:0;aspect-ratio:1;height:auto}
.legend{display:flex;flex-wrap:wrap;gap:6px 14px;margin:14px 0;font-size:.82rem;color:var(--muted)}
.legend i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-right:6px;vertical-align:-1px;border:1.5px solid var(--line);background:var(--surface)}
.legend i.a{background:var(--court-soft);border-color:var(--court-line)}
.legend i.c{background:var(--court);border-color:var(--court)}
.legend i.f{background:var(--whistle);border-color:var(--whistle);border-radius:50%}

/* ---------- Dialog ---------- */
dialog{
  border:0;padding:0;background:var(--surface);color:var(--ink);border-radius:24px;
  width:calc(100% - 32px);max-width:440px;max-height:86vh;overflow:auto;box-shadow:0 30px 80px -20px rgba(0,0,0,.5);
}
dialog::backdrop{background:rgba(6,16,12,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
dialog[open]{animation:pop .22s ease-out}
dialog[open]::backdrop{animation:fade .22s ease-out}
@keyframes pop{from{transform:translateY(14px);opacity:0}}
@keyframes fade{from{opacity:0}}
.dialog{padding:24px 22px calc(22px + env(safe-area-inset-bottom,0px))}
.dialog h2{font-size:1.35rem;margin-bottom:8px}
.dialog p{color:var(--muted)}
.dialog .stats{display:flex;gap:8px;margin:16px 0 4px}
.dialog .stat{flex:1;border-radius:14px;background:var(--bg);padding:10px 8px;text-align:center}
.dialog .stat b{display:block;font:800 1.5rem var(--f-head)}
.dialog .stat span{font-size:.8rem;color:var(--muted)}
.dialog .btns{display:grid;gap:10px;margin-top:20px}
.dialog .grid{margin-top:16px}
@media(max-width:640px){
  dialog{margin:auto 0 0;width:100%;max-width:none;border-radius:26px 26px 0 0}
  dialog[open]{animation:sheet .26s cubic-bezier(.2,.8,.2,1)}
  @keyframes sheet{from{transform:translateY(100%)}}
}

/* ---------- Hasil ---------- */
.result{max-width:760px;margin:0 auto;padding:20px 16px 56px}
.score-card{
  position:relative;overflow:hidden;isolation:isolate;background:var(--hero);color:#fff;border-radius:28px;
  padding:26px 20px 22px;text-align:center;
}
.score-card .lanes{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.score-card .lanes path{fill:none;stroke:rgba(255,255,255,.14);stroke-width:2}
.score-card h1{font-size:1.1rem;font-weight:600;opacity:.9;font-family:var(--f-body);letter-spacing:0}
.ring{position:relative;width:176px;height:176px;margin:14px auto 8px}
.ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.ring circle{fill:none;stroke-width:12;stroke-linecap:round}
.ring .bg{stroke:rgba(255,255,255,.18)}
.ring .fg{stroke:var(--whistle);stroke-dasharray:327;stroke-dashoffset:327;transition:stroke-dashoffset 1.1s cubic-bezier(.2,.7,.2,1)}
.ring.low .fg{stroke:#FF9A8B}
.ring .num{position:absolute;inset:0;display:grid;place-items:center;font:800 3.4rem var(--f-head);letter-spacing:-.03em}
.score-card .verdict{font:700 1.35rem var(--f-head)}
.score-card .sub{opacity:.88;margin-top:4px;font-size:.96rem}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:20px}
.tile{background:rgba(0,0,0,.22);border-radius:16px;padding:12px 4px}
.tile b{display:block;font:800 1.4rem var(--f-head)}
.tile span{font-size:.78rem;opacity:.85}
.res-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0 28px}

.rv-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
.rv-head h2{font-size:1.35rem}
.filters{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 10px;margin:0 -2px 6px;scrollbar-width:none}
.filters::-webkit-scrollbar{display:none}
.fchip{
  flex:none;height:40px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line);background:var(--surface);
  font-weight:700;font-size:.9rem;color:var(--muted);display:flex;align-items:center;gap:6px;
}
.fchip small{font-weight:700;opacity:.8}
.fchip[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--bg)}

.rv{background:var(--surface);border:1px solid var(--line);border-left:6px solid var(--bad);border-radius:var(--r-card);padding:16px;margin-bottom:12px}
.rv.ok{border-left-color:var(--ok)}
.rv.nul{border-left-color:var(--whistle)}
.rv-top{display:flex;align-items:center;gap:8px;margin-bottom:8px;font:700 .95rem var(--f-head)}
.badge{padding:3px 10px;border-radius:999px;font:700 .8rem var(--f-body)}
.badge.ok{background:var(--ok-soft);color:var(--ok)}
.badge.no{background:var(--bad-soft);color:var(--bad)}
.badge.nul{background:var(--whistle-soft);color:var(--whistle-ink)}
.rv .qt{font-size:1.02rem;margin-bottom:12px}
.ro{display:grid;grid-template-columns:28px 1fr auto;gap:10px;align-items:start;padding:8px 10px;border-radius:12px;font-size:.95rem;border:1.5px solid transparent}
.ro .l{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:700 .82rem var(--f-head);background:var(--bg);color:var(--muted)}
.ro.key{background:var(--ok-soft);border-color:var(--ok)}
.ro.key .l{background:var(--ok);color:#fff}
.ro.mine{background:var(--bad-soft);border-color:var(--bad)}
.ro.mine .l{background:var(--bad);color:#fff}
.ro .tag{font-size:.75rem;font-weight:700;padding-top:4px;white-space:nowrap}
.ro.key .tag{color:var(--ok)}
.ro.mine .tag{color:var(--bad)}
.empty{text-align:center;color:var(--muted);padding:32px 12px;border:1.5px dashed var(--line);border-radius:var(--r-card)}

.noscript{padding:40px 20px;text-align:center}

@media(max-width:380px){
  .tiles{grid-template-columns:repeat(2,1fr)}
  .timer{padding:0 10px}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}

/* ---------- Teks soal & blok kode ---------- */
.qp{white-space:pre-line}
.qp+.qp{margin-top:12px}
pre.code{
  margin:12px 0;padding:12px 14px;background:var(--bg);border:1px solid var(--line);border-radius:12px;
  overflow-x:auto;white-space:pre;tab-size:4;-webkit-overflow-scrolling:touch;
  font:500 .86rem/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace;color:var(--ink);
}
pre.code code{font:inherit}
