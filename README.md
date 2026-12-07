<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>
<title>Casino Royal Simulator</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;800&family=Inter:wght@400;500;600;700&display=swap">
<style>
/* Layout: Spielsaal. Sticky Kassenleiste (Kontostand + Jetons) oben, Spieltabs darunter, Spieltisch als Filzfläche.
   Alles Bewegte ist echtes 3D: Karten (Flip), Würfel (Kubus), Walzen (Trommel), Roulette-Kessel, Kugeln, Rad. */
:root{
  --ink:#0c1310; --panel:#121e18; --felt:#154033; --felt-deep:#0f3126; --line:#2b4539;
  --brass:#e2bb5c; --brass-deep:#a98531; --cream:#f3edda; --muted:#9bb0a3;
  --red:#d2483c; --black:#171a19; --good:#62d48c; --bad:#f0705f;
  --ease:cubic-bezier(.2,.8,.2,1);
  --noise:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  --grain:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='.95' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .13 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  --wood:repeating-linear-gradient(92deg,rgba(0,0,0,.10) 0 2px,transparent 2px 7px),linear-gradient(135deg,#7b4d27,#4a2c15 45%,#6b4122 70%,#3b220f);
  --font-display:'Big Shoulders Display','Arial Narrow',Impact,sans-serif;
  --font-body:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;
  color-scheme:dark;
}
*{box-sizing:border-box}
html{background:var(--ink)}
body{background:var(--ink);color:var(--cream);font-family:var(--font-body);font-size:15px;line-height:1.45;
  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:0 40px}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:30;background:var(--ink)}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
button:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--brass);outline-offset:2px}
.wrap{max-width:980px;margin:0 auto}
.num{font-variant-numeric:tabular-nums}

/* Kassenleiste */
.bank{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:var(--ink);border-bottom:1px solid var(--line);padding:10px 0}
.bank-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.brand{font-family:var(--font-display);font-weight:800;font-size:22px;letter-spacing:.06em;text-transform:uppercase;color:var(--brass);line-height:1}
.brand small{display:block;font-family:var(--font-body);font-weight:500;font-size:11px;letter-spacing:.08em;color:var(--muted);margin-top:3px}
.bal{text-align:right;min-width:0}
.bal b{display:block;font-family:var(--font-display);font-size:34px;font-weight:800;line-height:1;letter-spacing:.01em;font-variant-numeric:tabular-nums;transition:color .6s var(--ease)}
.bal b[data-neg="1"]{color:var(--bad)}
.bal b.up{color:var(--good)} .bal b.down{color:var(--bad)}
.bal span{font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
.bal span.up{color:var(--good)} .bal span.down{color:var(--bad)}
.debt{margin-top:8px}
.debt-bar{height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}
.debt-bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#e2bb5c,#f0705f 70%,#ff3b2f);transition:width .7s var(--ease)}
.debt-t{font-size:11px;color:var(--muted);margin-top:4px;font-variant-numeric:tabular-nums}
.chips{display:flex;gap:9px;margin-top:10px;overflow-x:auto;padding:10px 6px 8px;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chip,.cp{--stripe:#fff;--ink-c:#fff;--ring:rgba(255,255,255,.92);--cd:color-mix(in srgb,var(--c) 40%,#000);
  background:
    radial-gradient(circle at 30% 24%,rgba(255,255,255,.6) 0,rgba(255,255,255,0) 36%),
    radial-gradient(circle,rgba(0,0,0,0) 0 49%,rgba(0,0,0,.35) 52%,rgba(0,0,0,0) 55%),
    radial-gradient(circle,color-mix(in srgb,var(--c) 90%,#fff) 0 51%,var(--ring) 52% 55%,rgba(0,0,0,0) 56%),
    repeating-conic-gradient(var(--stripe) 0 12deg,var(--c) 12deg 45deg);
  color:var(--ink-c);border-radius:50%;font-weight:800;text-shadow:0 1px 1px rgba(0,0,0,.4)}
.chip{flex:0 0 auto;width:48px;height:48px;border:0;font-size:13px;display:grid;place-items:center;
  box-shadow:inset 0 0 0 1.5px rgba(0,0,0,.4),inset 0 0 0 3px rgba(255,255,255,.16),0 1px 0 var(--cd),0 2px 0 var(--cd),0 3px 0 var(--cd),0 4px 0 var(--cd),0 10px 9px rgba(0,0,0,.5);
  transition:transform .3s var(--ease),box-shadow .3s var(--ease)}
.chip:hover{transform:translateY(-3px)}
.chip[aria-pressed="true"]{transform:translateY(-6px);
  box-shadow:0 0 0 2px var(--ink),0 0 0 4px var(--brass),inset 0 0 0 1.5px rgba(0,0,0,.4),inset 0 0 0 3px rgba(255,255,255,.16),0 1px 0 var(--cd),0 2px 0 var(--cd),0 3px 0 var(--cd),0 4px 0 var(--cd),0 13px 10px rgba(0,0,0,.5)}
.chip.spin{animation:cspin .6s var(--ease)}
@keyframes cspin{from{transform:perspective(260px) translateY(-6px) rotateY(0)}to{transform:perspective(260px) translateY(-6px) rotateY(360deg)}}

.aibtn{flex:0 0 auto;height:48px;min-width:86px;padding:0 15px;border:0;border-radius:999px;display:grid;place-items:center;align-content:center;row-gap:1px;color:#f3d27a;
  font-family:var(--font-display);letter-spacing:.14em;
  background:radial-gradient(120% 150% at 28% 8%,rgba(255,255,255,.3),rgba(255,255,255,0) 42%),repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 2px,transparent 2px 7px),linear-gradient(#2b2b2f,#0e0e10);
  box-shadow:inset 0 0 0 1.5px #c79b3a,inset 0 0 0 4px #141414,inset 0 0 0 5px rgba(226,187,92,.45),0 1px 0 #5b4311,0 2px 0 #5b4311,0 3px 0 #5b4311,0 4px 0 #5b4311,0 10px 9px rgba(0,0,0,.5);
  transition:transform .3s var(--ease),box-shadow .3s var(--ease)}
.aibtn b{font-size:15px;font-weight:800;line-height:1;text-shadow:0 1px 1px rgba(0,0,0,.6)}
.aibtn small{display:none;font-family:var(--font-body);font-size:10.5px;font-weight:700;letter-spacing:.02em;color:#fff;line-height:1.1;font-variant-numeric:tabular-nums}
.aibtn:hover{transform:translateY(-3px)}
.aibtn[aria-pressed="true"]{transform:translateY(-6px);box-shadow:0 0 0 2px var(--ink),0 0 0 4px var(--brass),0 0 16px 3px rgba(226,187,92,.4),inset 0 0 0 1.5px #c79b3a,inset 0 0 0 4px #141414,inset 0 0 0 5px rgba(226,187,92,.45),0 1px 0 #5b4311,0 2px 0 #5b4311,0 3px 0 #5b4311,0 4px 0 #5b4311,0 13px 10px rgba(0,0,0,.5)}
.aibtn[aria-pressed="true"] small{display:block}
/* Tabs */
.tabs{display:flex;gap:6px;overflow-x:auto;padding:12px 0 8px;scrollbar-width:thin}
.tab{flex:0 0 auto;padding:9px 14px;border-radius:999px;border:1px solid var(--line);background:var(--panel);color:var(--muted);font-weight:600;font-size:13px;white-space:nowrap;transition:background .25s var(--ease),color .25s var(--ease),transform .25s var(--ease)}
.tab:hover{transform:translateY(-1px)}
.tab[aria-selected="true"]{background:var(--brass);color:#1b1608;border-color:var(--brass)}

/* Tisch */
.table{position:relative;isolation:isolate;border:10px solid transparent;border-radius:22px;padding:14px 12px 22px;margin-top:6px;
  background:radial-gradient(120% 90% at 50% 0%,#1d5a46 0%,var(--felt) 38%,var(--felt-deep) 100%) padding-box,var(--wood) border-box;
  box-shadow:0 14px 30px rgba(0,0,0,.45),inset 0 0 0 2px rgba(226,187,92,.35),inset 0 0 44px rgba(0,0,0,.5)}
.table::before{content:"";position:absolute;inset:0;border-radius:12px;z-index:-1;pointer-events:none;opacity:.55;mix-blend-mode:overlay;
  background:var(--noise),repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px),repeating-linear-gradient(-45deg,rgba(0,0,0,.08) 0 1px,transparent 1px 3px)}
.table h2{font-family:var(--font-display);font-weight:800;font-size:30px;letter-spacing:.04em;text-transform:uppercase;margin:0;color:var(--cream);line-height:1.05;text-wrap:balance}
.minb{-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:opacity .15s;display:inline-block;vertical-align:middle;margin-left:12px;padding:3px 10px;border-radius:999px;font-family:var(--font-body);font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:none;color:var(--brass);border:1px solid rgba(226,187,92,.5);background:rgba(0,0,0,.28)}
.rule{color:var(--muted);font-size:13px;margin:4px 0 14px;max-width:70ch}
.msg{min-height:44px;display:flex;align-items:center;padding:10px 12px;margin:12px 0;border-radius:10px;background:rgba(0,0,0,.28);font-weight:500;font-size:14px;border-left:3px solid var(--line)}
.msg.pop{animation:msgin .4s var(--ease)}
@keyframes msgin{from{opacity:0;transform:translateY(6px)}}
.msg.win{border-left-color:var(--good);color:var(--good)} .msg.lose{border-left-color:var(--bad);color:#f3b3aa} .msg.push{border-left-color:var(--brass);color:var(--brass)}
.controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.btn{padding:11px 18px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.3);font-weight:600;font-size:14px;transition:transform .2s var(--ease),border-color .2s,background .2s,box-shadow .2s}
.btn:hover:not(:disabled){border-color:var(--brass);transform:translateY(-1px)}
.btn:active:not(:disabled){transform:translateY(1px) scale(.98)}
.btn.primary{background:linear-gradient(#f7de92,#d9ac4c);color:#1b1608;border-color:#f0d27c;font-weight:700;box-shadow:0 3px 0 var(--brass-deep),inset 0 1px 0 rgba(255,255,255,.6)}
.btn.primary:hover:not(:disabled){background:linear-gradient(#fbe8ac,#e6bc5a)}
.btn.primary:active:not(:disabled){box-shadow:0 1px 0 var(--brass-deep)}
.btn:disabled{opacity:.4;cursor:not-allowed}
.stake{margin-left:auto;font-variant-numeric:tabular-nums;color:var(--muted);font-size:13px}
.stake b{color:var(--cream);font-size:15px}
.sub{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.08em;font-weight:600;font-size:14px;color:var(--brass);margin:14px 0 6px}
.scroll-x{overflow-x:auto;padding-bottom:4px}

/* ===== 3D-Karten ===== */
.hand{display:flex;gap:8px;flex-wrap:wrap;min-height:78px;align-items:center;padding-top:6px}
.card3{width:48px;height:68px;position:relative;perspective:700px;flex:0 0 auto;user-select:none;transition:translate .3s var(--ease)}
.card3 .in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .75s var(--ease)}
.card3.down .in{transform:rotateY(180deg)}
.card3 .face{position:absolute;inset:0;border-radius:7px;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 4px 8px rgba(0,0,0,.45),0 1px 0 rgba(0,0,0,.4)}
.card3 .front{background:var(--grain),linear-gradient(160deg,#fffdf6 0%,#efe6d0 100%);color:var(--black);
  box-shadow:0 4px 8px rgba(0,0,0,.45),0 1px 0 rgba(0,0,0,.4),inset 0 0 0 1px rgba(0,0,0,.14),inset 0 0 0 3px rgba(255,255,255,.7)}
.card3 .front::after{content:"";position:absolute;inset:0;border-radius:7px;pointer-events:none;background:linear-gradient(115deg,rgba(255,255,255,.55),rgba(255,255,255,0) 42%)}
.card3 .ci{position:absolute;top:3px;left:4px;font-size:11px;line-height:1;text-align:center;font-weight:800}
.card3 .ci.br{top:auto;left:auto;bottom:3px;right:4px;transform:rotate(180deg)}
.card3 .cs{position:absolute;inset:0;display:grid;place-items:center;font-size:28px;line-height:1}
.card3.red .front{color:#c0281c}
.card3 .back{transform:rotateY(180deg);border:3px solid #f6f1e3;
  background:repeating-linear-gradient(45deg,rgba(255,255,255,.17) 0 1.5px,transparent 1.5px 6px),repeating-linear-gradient(-45deg,rgba(255,255,255,.17) 0 1.5px,transparent 1.5px 6px),linear-gradient(160deg,#c2342a,#7d1810);
  box-shadow:0 4px 8px rgba(0,0,0,.45),0 1px 0 rgba(0,0,0,.4),inset 0 0 0 2px rgba(125,24,16,.9),inset 0 0 8px rgba(0,0,0,.35)}
.card3.deal{animation:deal .65s var(--ease) backwards;animation-delay:var(--d,0ms)}
@keyframes deal{from{opacity:0;transform:translate3d(-70px,-90px,0) rotate(-18deg) scale(.7)}}
.card3.click{cursor:pointer}
.card3.hold{translate:0 -12px}
.hold-tag{position:absolute;left:-4px;right:-4px;bottom:-19px;text-align:center;font-size:10px;letter-spacing:.08em;color:var(--brass);font-weight:700;font-style:normal;opacity:0;transition:opacity .25s}
.card3.hold .hold-tag{opacity:1}
.total{font-size:12px;color:var(--muted);margin:4px 0 0;font-variant-numeric:tabular-nums}
.seat{padding:6px 0}
.seat h3{margin:0 0 6px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:600}
.bj-hand{margin-bottom:10px;padding:4px;border-radius:10px;transition:box-shadow .3s var(--ease)}
.bj-hand.active{box-shadow:0 0 0 1px var(--brass)}

/* ===== 3D-Würfel ===== */
.dice{display:flex;gap:26px;justify-content:center;align-items:center;margin:6px 0 22px;padding-top:72px;min-height:96px}
.die3{width:56px;height:56px;position:relative;perspective:620px;flex:0 0 auto}
.cube{position:absolute;inset:0;transform-style:preserve-3d;transition:transform 1.5s cubic-bezier(.15,.7,.2,1)}
.cube .f{position:absolute;inset:0;border-radius:10px;background:var(--grain),radial-gradient(circle at 30% 25%,#f2594c,#c42b21 55%,#8f1a12);display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:9px;backface-visibility:hidden;-webkit-backface-visibility:hidden;
  box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.18),inset 0 2px 3px rgba(255,255,255,.35),inset 0 0 10px rgba(0,0,0,.4)}
.cube .f i{place-self:center;width:11px;height:11px;border-radius:50%}
.cube .f i.on{background:radial-gradient(circle at 35% 30%,#fff,#efe9d9 60%,#c9c2ae);box-shadow:inset 0 -1px 2px rgba(0,0,0,.4),0 0 0 1px rgba(0,0,0,.18)}
.cube .f1{transform:translateZ(28px)}
.cube .f6{transform:rotateY(180deg) translateZ(28px)}
.cube .f3{transform:rotateY(90deg) translateZ(28px)}
.cube .f4{transform:rotateY(-90deg) translateZ(28px)}
.cube .f2{transform:rotateX(90deg) translateZ(28px)}
.cube .f5{transform:rotateX(-90deg) translateZ(28px)}
.die3 .sh{position:absolute;left:8%;right:8%;bottom:-16px;height:10px;border-radius:50%;background:rgba(0,0,0,.4);filter:blur(4px)}

/* Wettfelder */
.spot{position:relative;border:1px solid rgba(255,255,255,.28);background:rgba(0,0,0,.22);border-radius:6px;padding:8px 4px;text-align:center;font-weight:600;font-size:13px;min-height:42px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;line-height:1.15;transition:border-color .2s,transform .2s var(--ease),background .2s}
.spot small{font-weight:500;font-size:10.5px;color:var(--muted)}
.spot:hover:not(:disabled){border-color:var(--brass)}
.spot:active{transform:scale(.96)}
.spot.red{background:#a5271d} .spot.black{background:#151816} .spot.green{background:#1d7a47}
@keyframes stkin{from{transform:translateY(-18px) scale(1.5);opacity:0}}
.grid{display:grid;gap:5px}
.hist{display:flex;gap:4px;flex-wrap:wrap;margin-top:8px;min-height:26px}
.hist i{font-style:normal;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:700;color:#fff;animation:stkin .4s var(--ease)}
.big-res{font-family:var(--font-display);font-weight:800;font-size:46px;line-height:1;text-align:center;margin:6px 0 0;min-width:0;transition:color .4s}

/* ===== 3D-Roulette ===== */
.rl-scene{width:min(340px,100%);aspect-ratio:1/.7;margin:6px auto 0;perspective:760px;container-type:inline-size;position:relative;filter:drop-shadow(0 2.5cqw 2.2cqw rgba(0,0,0,.45))}
.rl-tilt{position:absolute;left:0;top:-15cqw;width:100%;aspect-ratio:1;transform:rotateX(55deg);transform-style:preserve-3d}
.th-layer{position:absolute;inset:0;border-radius:50%;background:var(--lc,#3a2616);transform:translateZ(calc(var(--k)*-.45cqw))}
.rl-rim{position:absolute;inset:0;border-radius:50%;background:var(--grain),radial-gradient(circle,#1a110a 0 70%,#7a4e29 71%,#b27d44 82%,#5b3719 100%)}
.rl-disc{position:absolute;inset:8%;border-radius:50%;box-shadow:0 0 0 .7cqw #d4a84b;will-change:transform}
.rl-disc::after{content:"";position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(rgba(226,187,92,.95) 0 .55deg,transparent .55deg 9.7297deg)}
.rl-cone{position:absolute;inset:19%;border-radius:50%;z-index:2;background:radial-gradient(circle at 50% 38%,#d9ac62,#7a5026 55%,#3b2411);box-shadow:0 0 0 .6cqw #d4a84b,0 .8cqw 1.2cqw rgba(0,0,0,.5)}
.rl-cone::after{content:"";position:absolute;inset:38%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c4,#d4a84b 55%,#7a5d1b)}
.rl-n{position:absolute;left:50%;top:50%;width:6cqw;height:3.4cqw;margin-left:-3cqw;margin-top:-1.7cqw;font-size:3.1cqw;line-height:3.4cqw;font-weight:700;text-align:center;color:#fff;z-index:1}
.rl-ball{position:absolute;width:4.4cqw;height:4.4cqw;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff,#dcdcdc 45%,#8d8d8d);box-shadow:0 .6cqw 1cqw rgba(0,0,0,.55);transform:translate(-50%,-50%) translateZ(1.8cqw) rotateX(-55deg);z-index:5}
.rl-board{display:grid;grid-template-columns:repeat(12,minmax(26px,1fr)) minmax(34px,1.4fr);gap:3px;min-width:380px;transform:perspective(900px) rotateX(14deg);transform-origin:50% 100%}
.rl-board .spot{padding:6px 0;min-height:38px;font-size:12px}

/* ===== 3D-Spielautomat (Trommelwalzen) ===== */
.reels{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:380px;margin:8px auto;background:linear-gradient(#0a1511,#07100d);padding:12px;border-radius:14px;position:relative;border:6px solid transparent;background:linear-gradient(#0a1511,#07100d) padding-box,linear-gradient(145deg,#f7de92,#a98531 40%,#f1d68a 68%,#8a6a25) border-box;box-shadow:inset 0 0 18px rgba(0,0,0,.7),0 12px 26px rgba(0,0,0,.45)}
.reels::after{content:"";position:absolute;inset:0;border-radius:8px;pointer-events:none;background:linear-gradient(115deg,rgba(255,255,255,.11) 0 24%,transparent 24.5% 100%)}
.reel{position:relative;height:174px;overflow:hidden;perspective:520px;border-radius:8px;background:#1b2420;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.reel::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,.72),transparent 30%,transparent 70%,rgba(0,0,0,.72))}
.drum{position:absolute;left:0;top:50%;width:100%;height:0;transform-style:preserve-3d;will-change:transform}
.rf{position:absolute;left:0;top:-29px;width:100%;height:58px;padding:3px 6px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.sym{height:100%;display:grid;place-items:center;border-radius:8px;background:linear-gradient(#fbf6e6,#e6dcc0);font-family:var(--font-display);font-weight:800;font-size:32px;color:#1a1a1a}
.sym.win{animation:glow .6s ease-in-out infinite alternate}
@keyframes glow{to{filter:brightness(1.18);box-shadow:0 0 0 3px var(--brass),0 0 20px var(--brass)}}
.s-H{color:#c0281c} .s-C{color:#1a1a1a} .s-D{color:#c0281c} .s-S{color:#b88a10} .s-B{color:#fff;background:#1b1b1b;font-size:24px} .s-X{color:#d2201a;font-size:40px}
table.pay{border-collapse:collapse;font-size:12.5px;width:100%;max-width:460px;font-variant-numeric:tabular-nums}
table.pay td,table.pay th{padding:4px 8px;border-bottom:1px solid rgba(255,255,255,.1);text-align:left}
table.pay th{color:var(--muted);font-weight:600}
table.pay tr.hit td{color:var(--brass);font-weight:700}

/* ===== Keno-Kugeln ===== */
.keno{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;max-width:560px}
.kn{aspect-ratio:1;border-radius:50%;border:0;font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;padding:0;min-width:0;color:var(--cream);
  background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.4),transparent 45%),radial-gradient(circle at 50% 60%,#24473b,#0f2820);
  box-shadow:0 3px 4px rgba(0,0,0,.45),inset -2px -3px 5px rgba(0,0,0,.4);transition:transform .25s var(--ease)}
.kn:hover{transform:translateY(-2px)}
.kn.pick{color:#1b1608;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.7),transparent 45%),radial-gradient(circle at 50% 60%,#f2d076,#a98531)}
.kn.drawn{color:#fff;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.6),transparent 45%),radial-gradient(circle at 50% 60%,#4f93ee,#1c4a96);animation:kpop .5s var(--ease)}
.kn.pick.drawn{color:#06240f;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.7),transparent 45%),radial-gradient(circle at 50% 60%,#7fe3a1,#25994f)}
@keyframes kpop{0%{transform:scale(.4) translateY(-16px);opacity:.2}60%{transform:scale(1.22)}100%{transform:none;opacity:1}}

/* ===== 3D-Glücksrad ===== */
.wh-scene{width:min(340px,100%);aspect-ratio:1/.74;margin:8px auto 0;perspective:760px;container-type:inline-size;position:relative;filter:drop-shadow(0 2.5cqw 2.2cqw rgba(0,0,0,.45))}
.wh-tilt{position:absolute;left:0;top:-13cqw;width:100%;aspect-ratio:1;transform:rotateX(52deg);transform-style:preserve-3d}
.wh-spin{position:absolute;inset:0;will-change:transform}
.wh-spin canvas{width:100%;height:100%;display:block}
.wh-ptr{position:absolute;left:50%;top:-3cqw;width:0;height:0;border-left:3.2cqw solid transparent;border-right:3.2cqw solid transparent;border-top:8cqw solid #f3edda;transform-origin:50% 0;transform:translateX(-50%) translateZ(3.5cqw) rotateX(-40deg);filter:drop-shadow(0 .6cqw .6cqw rgba(0,0,0,.6))}

.shop-now{display:flex;gap:18px;flex-wrap:wrap;margin:6px 0 18px;padding:10px 12px;border-radius:10px;background:rgba(0,0,0,.28);font-size:13px;color:var(--muted)}
.shop-now b{color:var(--cream);font-variant-numeric:tabular-nums}
.shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:20px}
.ccard{position:relative;aspect-ratio:1.62/1;border-radius:16px;padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;color:var(--cc-ink);overflow:hidden;min-width:0;
  background:var(--grain),var(--cc-bg);box-shadow:0 14px 26px rgba(0,0,0,.45),inset 0 0 0 1.5px rgba(255,255,255,.35),inset 0 -16px 30px rgba(0,0,0,.2);
  transform:perspective(900px);transition:transform .5s var(--ease),box-shadow .5s var(--ease),opacity .4s,filter .4s}
.ccard::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.5) 46%,transparent 60%);transform:translateX(-130%);transition:transform .9s var(--ease);pointer-events:none}
.ccard:hover{transform:perspective(900px) rotateX(5deg) rotateY(-6deg) translateY(-4px)}
.ccard:hover::after{transform:translateX(130%)}
.ccard.locked{opacity:.45;filter:grayscale(.55)}
.ccard.owned{box-shadow:0 0 0 2px var(--good),0 14px 26px rgba(0,0,0,.45),inset 0 0 0 1.5px rgba(255,255,255,.35)}
.ccard.flash{animation:cardbuy .95s var(--ease)}
@keyframes cardbuy{from{transform:perspective(900px) rotateY(-180deg) scale(.9);opacity:.2}to{transform:perspective(900px)}}
.cc-top{display:flex;justify-content:space-between;align-items:center}
.cc-name{font-family:var(--font-display);font-weight:800;font-size:26px;letter-spacing:.1em;text-transform:uppercase}
.cc-chip{width:42px;height:31px;border-radius:6px;background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 1px,transparent 1px 8px),linear-gradient(135deg,#f6dc8e,#b48a2d);box-shadow:inset 0 0 0 1px rgba(0,0,0,.3),inset 0 0 8px rgba(0,0,0,.25)}
.cc-lim{font-family:var(--font-display);font-weight:800;font-size:32px;line-height:1;font-variant-numeric:tabular-nums}
.cc-lim small{display:block;font-family:var(--font-body);font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;opacity:.75;margin-bottom:3px}
.cc-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;font-weight:700;font-variant-numeric:tabular-nums}
.cc-badge{padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.28);color:#fff;font-size:11.5px}
.ccard .btn{padding:8px 12px;font-size:13px}
@media (prefers-reduced-motion:reduce){.ccard,.ccard::after{transition:none!important}.ccard.flash{animation:none!important}}
.small-note{font-size:12px;color:var(--muted);margin-top:22px;max-width:75ch}
.reset{background:none;border:none;color:var(--muted);text-decoration:underline;padding:4px;font-size:12px}
.footer{margin-top:18px;display:flex;gap:16px;flex-wrap:wrap;align-items:center;justify-content:space-between}
@media (max-width:520px){
  .bal b{font-size:28px} .table h2{font-size:26px}
  .card3{width:42px;height:60px} .card3 .cs{font-size:24px} .card3 .ci{font-size:10px}
  .dice{gap:18px}
}
@media (prefers-reduced-motion:reduce){
  .card3 .in,.cube,.chip,.btn,.spot,.kn{transition-duration:.01ms!important;transition-delay:0s!important}
  .card3.deal,.msg.pop,.kn.drawn,.sym.win,.spot .stk,.hist i,.chip.spin{animation:none!important}
}
.wrap[inert]{filter:blur(2px) saturate(.7);transition:filter .6s}
#over{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:20px;background:radial-gradient(80% 60% at 50% 40%,rgba(120,20,14,.38),rgba(4,7,6,.94));backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:ovin .6s var(--ease)}
#over[hidden]{display:none}
#over::before{content:"";position:absolute;inset:0;background:var(--noise);opacity:.35;mix-blend-mode:overlay;pointer-events:none}
@keyframes ovin{from{opacity:0}}
.over-card{position:relative;width:min(440px,100%);text-align:center;padding:30px 20px 24px;border-radius:22px;border:10px solid transparent;
  background:radial-gradient(120% 90% at 50% 0%,#2a1613,#120b0a) padding-box,var(--wood) border-box;
  box-shadow:0 30px 60px rgba(0,0,0,.6),inset 0 0 0 2px rgba(226,187,92,.3);animation:ovcard .9s var(--ease) .1s backwards}
@keyframes ovcard{from{opacity:0;transform:perspective(900px) rotateX(-38deg) translateY(-40px) scale(.9)}}
.over-card h2{font-family:var(--font-display);font-weight:800;font-size:clamp(52px,16vw,76px);line-height:.95;letter-spacing:.06em;margin:0;color:#ff5a4a;text-transform:uppercase;
  text-shadow:0 1px 0 #8f1a12,0 2px 0 #8f1a12,0 3px 0 #8f1a12,0 4px 0 #7d1810,0 5px 0 #7d1810,0 6px 0 #6b140d,0 12px 18px rgba(0,0,0,.6),0 0 28px rgba(255,70,50,.45)}
.over-card p{color:var(--muted);margin:14px 0 18px}
.over-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin:0 0 20px}
.over-stats div{background:rgba(0,0,0,.35);border:1px solid var(--line);border-radius:10px;padding:10px 6px;min-width:0}
.over-stats dt{font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.over-stats dd{margin:4px 0 0;font-family:var(--font-display);font-weight:800;font-size:20px;font-variant-numeric:tabular-nums}
.over-stats dd.neg{color:var(--bad)}
@media (prefers-reduced-motion:reduce){#over,.over-card{animation:none!important}}
#toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--cream);color:#1b1608;padding:10px 16px;border-radius:10px;font-weight:600;font-size:13px;z-index:40;opacity:0;pointer-events:none;transition:opacity .25s;max-width:90vw}
#toast.on{opacity:1}

/* ===== Kopfzeile: Einstellungen, Ton, Rekord ===== */
.lhs{display:flex;flex-direction:column;gap:7px;min-width:0}
.tools{display:flex;gap:8px}
.ibtn{flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:1px solid var(--line);background:var(--panel);color:var(--muted);display:grid;place-items:center;padding:0;transition:color .2s,border-color .2s,transform .2s var(--ease)}
.ibtn:hover{color:var(--brass);border-color:var(--brass);transform:translateY(-1px)}
.ibtn svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ibtn .slash{display:none}.ibtn[aria-pressed="true"] .slash{display:block}.ibtn[aria-pressed="true"] .waves{display:none}.ibtn[aria-pressed="true"]{color:var(--bad)}
.bal span{display:block}
.bal .hs{color:var(--brass)}
.bal .tbl{color:var(--cream)}

/* ===== Einstellungen ===== */
#set{position:fixed;inset:0;z-index:55;display:grid;place-items:center;padding:16px;background:rgba(4,7,6,.82);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);overflow:auto;animation:ovin .3s var(--ease)}
#set[hidden]{display:none}
.set-card{width:min(520px,100%);max-height:calc(100dvh - 32px);overflow:auto;border-radius:18px;border:1px solid var(--line);background:linear-gradient(#16231c,#101a15);padding:16px 18px 20px;box-shadow:0 30px 60px rgba(0,0,0,.6)}
.set-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.set-card h2{font-family:var(--font-display);font-weight:800;font-size:26px;letter-spacing:.05em;text-transform:uppercase;margin:0;color:var(--brass)}
.set-card section{border-top:1px solid var(--line);margin-top:14px;padding-top:12px}
.set-card h3{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.08em;font-weight:600;font-size:14px;color:var(--cream);margin:0 0 8px}
.rng{display:block;margin:10px 0}
.rng span{display:flex;justify-content:space-between;font-size:13px;color:var(--muted);margin-bottom:4px}
.rng output{color:var(--cream);font-variant-numeric:tabular-nums}
.rng input[type=range]{width:100%;accent-color:var(--brass);height:28px}
.chk{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--cream);margin:8px 0}
.chk input{width:18px;height:18px;accent-color:var(--brass)}
.set-s{font-size:12px;color:var(--muted);margin:6px 0}
#sv-code{width:100%;margin:10px 0 8px;padding:9px 10px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.35);color:var(--cream);font:12px/1.4 ui-monospace,Menlo,Consolas,monospace;resize:vertical}
#set .controls{margin:6px 0}
#set .btn{padding:9px 14px;font-size:13px}

/* ===== Poker ===== */
.pk-opts{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 12px}
.opt{padding:9px 14px;border-radius:12px;border:1px solid var(--line);background:rgba(0,0,0,.28);font-weight:600;font-size:13px;line-height:1.25;text-align:left;transition:border-color .2s,background .2s,transform .2s var(--ease)}
.opt:hover{transform:translateY(-1px);border-color:var(--brass)}
.opt small{display:block;font-weight:500;color:var(--muted);font-size:11px}
.opt[aria-pressed="true"]{border-color:var(--brass);background:rgba(226,187,92,.14);box-shadow:inset 0 0 0 1px var(--brass)}
.pk-fr{align-items:center}
.pk-fr input{padding:9px 12px;border-radius:12px;border:1px solid var(--line);background:rgba(0,0,0,.35);color:var(--cream);font:inherit;font-size:13px;width:150px}
.pk{container-type:inline-size;max-width:780px;margin:8px auto 0}
.pk-felt{position:relative;aspect-ratio:4/3;border-radius:999px;border:11px solid transparent;
  background:radial-gradient(70% 62% at 50% 40%,#1f6a52,#164536 58%,#0d2c22) padding-box,var(--wood) border-box;
  box-shadow:0 18px 34px rgba(0,0,0,.5),inset 0 0 0 2px rgba(226,187,92,.35),inset 0 0 54px rgba(0,0,0,.55)}
.pk-felt::before{content:"";position:absolute;inset:0;border-radius:inherit;opacity:.5;mix-blend-mode:overlay;background:var(--noise);pointer-events:none}
.pk-felt::after{content:"";position:absolute;inset:7% 9%;border-radius:inherit;border:1.5px solid rgba(226,187,92,.22);pointer-events:none}
.pk-board{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:7px;z-index:1}
.pk-pot{font-size:clamp(10px,3cqw,13px);color:var(--cream);background:rgba(0,0,0,.45);border-radius:999px;padding:3px 11px;font-weight:600;white-space:nowrap}
.pk-pot b{color:var(--brass);font-variant-numeric:tabular-nums}
.pk .hand{gap:3px;min-height:0;padding:0;flex-wrap:nowrap;justify-content:center;align-items:flex-start}
.pk .card3{width:clamp(26px,8.8cqw,54px);height:auto;aspect-ratio:5/7}
.pk .card3 .cs{font-size:clamp(14px,5cqw,30px)}
.pk .card3 .ci{font-size:clamp(7px,2.4cqw,12px);top:2px;left:3px}
.pk .card3 .ci.br{top:auto;left:auto;bottom:2px;right:3px}
.pk .card3 .face{border-radius:clamp(3px,1cqw,7px)}
.pk-seat{position:absolute;left:calc(var(--x)*1%);top:calc(var(--y)*1%);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:3px;z-index:2;transition:opacity .3s,filter .3s}
.pk-seat.fold{opacity:.42;filter:saturate(.5)}
.pk-tag{display:flex;flex-direction:column;align-items:center;gap:0;padding:2px 9px 3px;border-radius:12px;background:rgba(0,0,0,.62);font-size:clamp(9px,2.7cqw,12px);font-weight:600;line-height:1.25;white-space:nowrap;max-width:30cqw;transition:box-shadow .3s}
.nm-row{display:flex;align-items:center;gap:4px;max-width:100%;min-width:0}
.pk-tag .nm{overflow:hidden;text-overflow:ellipsis;min-width:0}
.pk-tag .stk2{color:var(--brass);font-variant-numeric:tabular-nums}
.dbtn{font-style:normal;font-size:8.5px;font-weight:800;line-height:1;background:var(--cream);color:#1b1608;border-radius:999px;padding:3px 4px;min-width:15px;text-align:center}
.pk-seat.turn .pk-tag{box-shadow:0 0 0 2px var(--brass),0 0 14px rgba(226,187,92,.55)}
.pk-seat.win .pk-tag{box-shadow:0 0 0 2px var(--good),0 0 14px rgba(98,212,140,.5);background:rgba(18,72,42,.9)}
.pk-bet{font-size:clamp(8.5px,2.5cqw,11px);font-weight:700;font-variant-numeric:tabular-nums;color:#1b1608;background:linear-gradient(#f7de92,#d9ac4c);border-radius:999px;padding:1px 8px;box-shadow:0 2px 4px rgba(0,0,0,.45)}
.pk-st{font-size:clamp(8.5px,2.5cqw,11px);color:var(--cream);min-height:1.25em;text-shadow:0 1px 2px #000;white-space:nowrap}
.pk-ctl{align-items:flex-start}
.pk-raise{display:flex;flex-direction:column;gap:8px;flex:1 1 100%}
.pk-raise input[type=range]{width:100%;accent-color:var(--brass);height:28px;min-width:0;margin:0}
.pk-rrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pk-rrow>.btn{margin-left:auto;white-space:nowrap}
.pk-pre{display:flex;gap:6px;flex-wrap:wrap}
.pk-pre .btn{padding:8px 11px;font-size:12.5px}
.pk-cover{display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:10px 12px;border-radius:12px;border:1px dashed var(--brass);background:rgba(226,187,92,.08);font-size:14px;width:100%}
@media (min-width:641px){.pk-felt{aspect-ratio:16/10}}
@media (max-width:640px){.pk-felt{aspect-ratio:1/1.14;border-width:9px}}

/* ===== Mini-Pferderennen ===== */
.hr-wrap{perspective:1000px;margin-top:6px}
.hr-track{position:relative;border-radius:12px;padding:10px 0 8px;overflow:hidden;transform:rotateX(12deg);transform-origin:50% 100%;
  background:var(--grain),repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 3px,transparent 3px 11px),linear-gradient(#8a6a40,#755632);
  box-shadow:0 14px 24px rgba(0,0,0,.45),inset 0 0 0 2px rgba(0,0,0,.35),inset 0 8px 0 #3f7d3c,inset 0 -8px 0 #3f7d3c}
.hr-lane{position:relative;height:52px;border-bottom:1.5px dashed rgba(255,255,255,.22)}
.hr-lane:last-of-type{border-bottom:0}
.hr-n{position:absolute;left:6px;top:50%;transform:translateY(-50%);width:20px;height:20px;border-radius:50%;background:var(--silk);color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;box-shadow:0 1px 3px rgba(0,0,0,.5);text-shadow:0 1px 1px rgba(0,0,0,.5)}
.hr-h{position:absolute;left:26px;bottom:2px;will-change:transform}
.hrs{display:block;width:62px;height:auto;overflow:visible;filter:drop-shadow(0 3px 2px rgba(0,0,0,.4))}
.lg{transform-box:fill-box;transform-origin:50% 5%;animation:gal .36s linear infinite;animation-play-state:paused}
.lb{animation-delay:-.18s}.lc{animation-delay:-.09s}.ld{animation-delay:-.27s}
.bob{animation:bob .36s ease-in-out infinite;animation-play-state:paused}
.gal .lg,.gal .bob{animation-play-state:running}
@keyframes gal{0%{transform:rotate(-34deg)}50%{transform:rotate(34deg)}100%{transform:rotate(-34deg)}}
@keyframes bob{50%{transform:translateY(-2px)}}
.hr-finish{position:absolute;top:8px;bottom:8px;right:34px;width:10px;background:repeating-conic-gradient(#fff 0 25%,#1b1b1b 0 50%) 0 0/10px 10px;opacity:.9;z-index:0}
.hr-gate{position:absolute;top:8px;bottom:8px;left:24px;width:2px;background:rgba(255,255,255,.35)}
.hr-h,.hr-n{z-index:1}
.hr-rank{position:absolute;right:6px;top:50%;transform:translateY(-50%);font-size:12px;font-weight:800;color:#fff;background:rgba(0,0,0,.55);border-radius:999px;padding:2px 7px;z-index:2}
.hr-lane.first .hr-rank{background:var(--brass);color:#1b1608}
.hr-bets{display:grid;gap:6px;margin-top:10px}
.hr-row{display:grid;grid-template-columns:minmax(96px,1.4fr) 1fr 1fr;gap:6px;align-items:stretch}
.hr-lab{display:flex;align-items:center;gap:8px;font-weight:600;font-size:13px;min-width:0}
.hr-lab i{flex:0 0 auto;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:800;color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.5)}
@media (prefers-reduced-motion:reduce){.lg,.bob{animation:none!important}.hr-track{transform:none}}

.over-stats{grid-template-columns:repeat(auto-fit,minmax(96px,1fr))}
#toast{z-index:70}

/* ===== V7: Casino-Atmosphäre, echte Karten und Jetons, Roulette-Tisch, Handy und Tablet ===== */
:root{
  --carpet:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'><g fill='none' stroke='%23e2bb5c' stroke-opacity='.075' stroke-width='1'><path d='M36 5l31 31-31 31L5 36z'/><path d='M36 16l20 20-20 20-20-20z'/><circle cx='36' cy='36' r='4.5'/></g><g fill='%23e2bb5c' fill-opacity='.05'><circle cx='0' cy='0' r='3'/><circle cx='72' cy='0' r='3'/><circle cx='0' cy='72' r='3'/><circle cx='72' cy='72' r='3'/></g></svg>");
  --wood:repeating-linear-gradient(92deg,rgba(0,0,0,.12) 0 2px,transparent 2px 6px),repeating-linear-gradient(88deg,rgba(255,215,160,.05) 0 1px,transparent 1px 9px),linear-gradient(180deg,rgba(255,225,180,.3),rgba(255,225,180,0) 30%,rgba(0,0,0,.38)),linear-gradient(135deg,#8a5a2e,#4f2f16 45%,#74482a 70%,#3d2411);
}
body{background:radial-gradient(120% 60% at 50% -8%,rgba(226,187,92,.11),transparent 62%),var(--carpet),#0a1210;background-attachment:fixed,scroll,scroll}
.bank{background:linear-gradient(#0e1814,#0a1210);box-shadow:0 8px 14px -8px rgba(0,0,0,.7);border-bottom:1px solid rgba(226,187,92,.28)}
.brand{background:linear-gradient(#fff1bd,#e2bb5c 55%,#9a7425);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 1px 0 rgba(0,0,0,.5))}
.table{border-width:14px;border-radius:28px;padding:18px 14px 26px;
  background:radial-gradient(80% 50% at 50% -6%,rgba(255,244,210,.2),transparent 62%) padding-box,radial-gradient(120% 90% at 50% 0%,#1f6150 0%,#164536 40%,#0e2e24 100%) padding-box,var(--wood) border-box;
  box-shadow:0 0 0 2px #0b0603,0 24px 44px rgba(0,0,0,.62),inset 0 0 0 2px rgba(226,187,92,.38),inset 0 0 70px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,235,190,.15)}
.table::after{content:"";position:absolute;inset:0;border-radius:14px;z-index:-1;pointer-events:none;background:radial-gradient(50% 40% at 50% 0%,rgba(255,238,190,.12),transparent 70%)}
.table h2{text-shadow:0 2px 0 rgba(0,0,0,.45)}

/* Karten */
.card3{width:56px;height:auto;aspect-ratio:5/7;transform:rotate(var(--rot,0deg))}
.card3 .face{border-radius:7px;box-shadow:0 5px 10px rgba(0,0,0,.5),0 1px 0 rgba(0,0,0,.4),0 2px 0 #d3cab2}
.card3 .front{background:#fdfaf0;box-shadow:0 5px 10px rgba(0,0,0,.5),0 1px 0 rgba(0,0,0,.4),0 2px 0 #d3cab2,inset 0 0 0 1px rgba(0,0,0,.16)}
.card3 .front::after{border-radius:7px;background:linear-gradient(115deg,rgba(255,255,255,.5),rgba(255,255,255,0) 40%,rgba(0,0,0,.04))}
.card3 .face svg{display:block;width:100%;height:100%;border-radius:inherit}
.card3 .back{border:0;background:none;box-shadow:0 5px 10px rgba(0,0,0,.5),0 1px 0 rgba(0,0,0,.4),0 2px 0 #d3cab2}
.card3.deal{animation:deal .55s var(--ease) backwards;animation-delay:var(--d,0ms)}
@keyframes deal{0%{opacity:0;transform:translate3d(-90px,-110px,0) rotate(-26deg) scale(.78)}14%{opacity:1}70%{transform:translate3d(0,3px,0) rotate(calc(var(--rot,0deg)*1.5)) scale(1.03)}100%{transform:rotate(var(--rot,0deg))}}
.pk .card3{aspect-ratio:5/7}

/* Jetonstapel */
.chip,.cp{--stripe:#fff}
.stk{position:absolute;top:-8px;right:-4px;width:26px;height:26px;z-index:2;font-style:normal;pointer-events:none;font-variant-numeric:tabular-nums}
.stk[hidden]{display:none}
.cp{position:absolute;left:0;bottom:calc(var(--i)*3px);width:26px;height:26px;display:grid;place-items:center;
  box-shadow:inset 0 0 0 1.2px rgba(0,0,0,.4),inset 0 0 0 2.6px rgba(255,255,255,.16),0 1px 0 var(--cd),0 2px 0 var(--cd),0 2.8px 0 var(--cd),0 5px 4px rgba(0,0,0,.45)}
.cp:last-child{animation:stkin .3s var(--ease)}
@media (prefers-reduced-motion:reduce){.cp:last-child{animation:none!important}}

/* Roulette: Kessel, Tisch, Layout */
.rl-grid{display:block}
.rl-host{width:min(600px,100%);margin:2px auto 0}
.rl-cv,.wh-cv{display:block;margin:0 auto;max-width:100%}
.wh-host{width:min(400px,100%);margin:6px auto 0}
.rl-felt{position:relative;padding:12px 12px 14px;border-radius:12px;background:radial-gradient(120% 120% at 50% 0%,#1d5f4a,#13402f 62%,#0d2d22);box-shadow:inset 0 0 0 2px rgba(255,255,255,.07),inset 0 0 34px rgba(0,0,0,.5),0 6px 14px rgba(0,0,0,.38)}
.rl-felt::before{content:"";position:absolute;inset:0;border-radius:inherit;opacity:.5;mix-blend-mode:overlay;pointer-events:none;background:var(--noise)}
.rl-board{display:block;min-width:430px;transform:none;position:relative;font-variant-numeric:tabular-nums}
.rl-nums{position:relative;display:grid;grid-template-columns:1.35fr repeat(12,1fr) 1.35fr;grid-template-rows:repeat(3,minmax(40px,1fr));border:1.5px solid rgba(255,255,255,.82);border-right:0;border-bottom:0}
.rl-low{display:grid;grid-template-columns:1.35fr repeat(12,1fr) 1.35fr}
.rl-low .spot:first-of-type{border-left:1.5px solid rgba(255,255,255,.82)}
.rl-low.rl-eq{margin-top:0}
.rl-board .spot{border:0;border-right:1.5px solid rgba(255,255,255,.82);border-bottom:1.5px solid rgba(255,255,255,.82);border-radius:0;background:transparent;min-height:40px;padding:0;color:#fff;font-weight:600;font-size:15px;gap:0;overflow:visible;transform:none}
.rl-board .spot:hover:not(:disabled){border-color:rgba(255,255,255,.82);background:rgba(255,216,107,.12)}
.rl-board .spot:active{transform:none;background:rgba(255,216,107,.22)}
.rl-board .spot .lb{position:relative;z-index:1;text-shadow:0 1px 1px rgba(0,0,0,.5)}
.rl-board .spot.red,.rl-board .spot.black,.rl-board .spot.green{background:transparent}
.rl-board .spot.red::before,.rl-board .spot.black::before{content:"";position:absolute;inset:9% 13%;background:var(--dc);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);z-index:0;filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))}
.rl-board .spot.red{--dc:#b5241b}.rl-board .spot.black{--dc:#14171a}
.rl-low .spot.red::before,.rl-low .spot.black::before{inset:12% 26%}
.rl-board .spot.green::before{content:"";position:absolute;inset:5% 14%;background:linear-gradient(#138a46,#0d6a36);border-radius:40% 40% 40% 40%/22% 22% 22% 22%;z-index:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.rl-zero .lb{font-size:22px;font-weight:700}
.rl-board .spot.col2{font-size:11px;letter-spacing:.04em}
.rl-board{container-type:inline-size}
.rl-low .spot{font-size:clamp(8px,2.2cqw,11px);letter-spacing:.02em;text-transform:uppercase;min-height:42px;white-space:nowrap;padding:0 2px}
.rl-board .spot.hit{z-index:2;box-shadow:inset 0 0 0 2px #ffd86b,0 0 16px rgba(255,216,107,.8);animation:hitp .9s ease-in-out 4}
@keyframes hitp{50%{background:rgba(255,216,107,.35)}}
.rl-board .spot .stk,.rl-board .hot .stk{left:50%;top:50%;right:auto;width:22px;height:22px;transform:translate(-50%,-34%)}
.rl-board .cp{width:22px;height:22px}
.hot{position:absolute;transform:translate(-50%,-50%);z-index:3;border:0;padding:0;background:transparent;border-radius:6px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.hot.hs{width:14px;height:calc(100%/3*.52)}
.hot.vs{width:calc(100%/14.7*.58);height:14px}
.hot.co{width:16px;height:16px;border-radius:50%}
.hot:active{background:rgba(255,216,107,.5)}
@media (hover:hover){.hot:hover{background:rgba(255,216,107,.42)}}
@media (pointer:coarse){.hot.hs{width:18px}.hot.vs{height:18px}.hot.co{width:22px;height:22px}}
@media (min-width:900px){
  :root[data-rl="split"] .rl-grid{display:grid;grid-template-columns:minmax(0,.84fr) minmax(0,1.16fr);gap:20px;align-items:start}
  :root[data-rl="split"] .rl-board{min-width:400px}
  :root[data-rl="split"] .rl-host{width:100%}
}

/* Pferderennen */
.hr-lab{overflow:hidden}
.hr-lab .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:600px){.hr-lab .nm{white-space:normal;line-height:1.15;overflow-wrap:anywhere}.hr-row{grid-template-columns:minmax(110px,1.5fr) 1fr 1fr}}
.hr-track{background:var(--grain),repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0 3px,transparent 3px 11px),repeating-linear-gradient(180deg,rgba(255,255,255,.04) 0 1px,transparent 1px 5px),linear-gradient(#92704a,#6f5130)}

/* Einstellungen: Layout-Wahl */
#set-rl .pk-opts{margin:2px 0 4px}

/* Bedienung per Finger */
button,.spot,.hot,.kn,.chip,.tab,.opt{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
@media (hover:none){.btn:hover:not(:disabled),.tab:hover,.chip:hover,.kn:hover,.ccard:hover,.opt:hover,.ibtn:hover{transform:none}.ccard:hover::after{transform:translateX(-130%)}}
@media (min-width:1000px){.wrap{max-width:1120px}}

/* Handy hoch */
@media (max-width:600px){
  body{padding-left:max(10px,env(safe-area-inset-left,0px));padding-right:max(10px,env(safe-area-inset-right,0px))}
  .table{border-width:9px;padding:12px 8px 18px;border-radius:20px}
  .btn{min-height:44px}.tab{padding:10px 14px}
  .chip{width:44px;height:44px}.chips{gap:4px;padding:10px 2px 8px;justify-content:space-between}
  .rl-board{min-width:440px}
  .rl-right .rl-hint{display:block}
  .rl-left .big-res{font-size:34px;margin-top:2px}
  .rule{font-size:12.5px}
}
/* Tablet */
@media (min-width:601px) and (max-width:1100px){
  .wrap{max-width:none}
  .bank{padding:12px 0}.brand{font-size:27px}.bal b{font-size:40px}
  .tabs{flex-wrap:wrap;overflow:visible;gap:8px;padding:14px 0 10px}
  .tab{padding:11px 16px;font-size:14.5px}
  .chip{width:56px;height:56px;font-size:15px}.chips{gap:12px}
  .btn{min-height:46px;padding:12px 20px;font-size:15px}
  .card3{width:70px}
  .table{padding:22px 22px 30px}.table h2{font-size:36px}
  .pk{max-width:900px}
  .hr-row{grid-template-columns:minmax(160px,1.4fr) 1fr 1fr}
  .spot{min-height:48px}
}
/* Handy quer: Kopfzeile nimmt kaum Platz weg */
@media (max-height:520px) and (orientation:landscape){
  .bank{position:static}
  .table{padding:10px 10px 14px}
  .chip{width:42px;height:42px}
}

.rl-hint{display:none;margin:8px 0 0;font-size:12px;color:var(--muted);text-align:center}
.hr-host{position:relative;width:100%;max-width:900px;margin:10px auto 0;border-radius:14px;overflow:hidden;line-height:0;box-shadow:0 18px 32px rgba(0,0,0,.5),0 0 0 2px rgba(0,0,0,.45),0 0 0 5px #6b4a26,0 0 0 6px rgba(255,214,140,.35)}
.hr-cv{display:block}

@media (min-width:1500px){.wrap{max-width:1360px}.rl-host{width:min(760px,100%)}.wh-host{width:min(480px,100%)}.hr-host{max-width:1040px}}
@media (min-width:1900px){.wrap{max-width:1560px}.rl-host{width:min(860px,100%)}.wh-host{width:min(540px,100%)}.hr-host{max-width:1200px}}

/* Poker: Tische mit 6 und 8 Spielern */
.pk.n6 .card3{width:clamp(24px,7.4cqw,48px)}
.pk.n8 .card3{width:clamp(24px,6.6cqw,44px)}
.pk.n6 .card3 .cs{font-size:clamp(12px,4.4cqw,26px)}
.pk.n8 .card3 .cs{font-size:clamp(11px,3.9cqw,22px)}
.pk.n6 .card3 .ci,.pk.n8 .card3 .ci{font-size:clamp(6.5px,2.1cqw,11px)}
.pk.n6 .pk-seat.mine .card3,.pk.n8 .pk-seat.mine .card3{width:clamp(30px,9cqw,54px)}
.pk.n6 .pk-seat.mine .card3 .cs,.pk.n8 .pk-seat.mine .card3 .cs{font-size:clamp(14px,5cqw,28px)}
.pk.n6 .pk-seat.mine .card3 .ci,.pk.n8 .pk-seat.mine .card3 .ci{font-size:clamp(7px,2.4cqw,12px)}
.pk.n8 .pk-tag{font-size:clamp(8.5px,2.5cqw,12px)}
@media (min-width:641px){.pk.n6 .pk-felt{aspect-ratio:16/10.4}.pk.n8 .pk-felt{aspect-ratio:16/10.9}}
@media (max-width:640px){.pk.n6 .pk-felt{aspect-ratio:1/1.26}.pk.n8 .pk-felt{aspect-ratio:1/1.4}}
/* ===== V11: Material und Licht =====
   Ein Lichtpunkt links oben fuer alles: Kanten oben/links bekommen Glanz, Schatten fallen nach unten rechts.
   Materialien: Teppich, Nussholz, gebuerstetes Messing, Leder, Filz, Papier. Die Texturen kommen aus n-tex.js (--tx-*),
   ohne sie greifen die Verlaufs-Fallbacks. Keine Filter/Blend-Modi auf grossen oder bewegten Flaechen. */
:root{
  --wood:linear-gradient(180deg,rgba(255,226,180,.26),rgba(255,226,180,0) 26%,rgba(0,0,0,.42)),var(--tx-wood,linear-gradient(135deg,#8a5a2e,#4f2f16 45%,#74482a 70%,#3d2411));
  --wood-sz:auto,440px 147px;
  --hi:rgba(255,226,170,.22);               /* Kantenlicht oben */
  --lo:rgba(0,0,0,.55);                     /* Kontaktschatten */
  --oxblood:#5a171d;
  --brass-hi:#fff0b8;
}
.tx{--noise:var(--tx-felt);--grain:var(--tx-paper)}

/* Raum: Teppich, Lichtkegel von oben links, Vignette. Der Lichtkegel ist ein fester Layer ueber dem Teppich und kostet beim Scrollen nichts. */
html{background:#08100c var(--tx-carpet,none);background-size:120px 120px}
body{background:none}
html::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(75% 55% at 24% -6%,rgba(255,224,160,.20),transparent 62%),radial-gradient(140% 110% at 50% 45%,transparent 44%,rgba(0,0,0,.62) 100%)}

/* Kassenleiste: dunkles Nussholz mit Messingleiste */
.bank{margin:0 -4px;padding:12px 18px 14px;border:0;border-radius:0 0 22px 22px;
  background:linear-gradient(180deg,rgba(255,226,180,.10),rgba(0,0,0,0) 42%,rgba(0,0,0,.5)),linear-gradient(rgba(16,8,3,.5),rgba(16,8,3,.7)),var(--tx-wood,#2a1a0e);
  background-size:auto,auto,440px 147px;
  box-shadow:0 0 0 1px #050302,inset 0 1px 0 rgba(255,226,170,.28),inset 0 -1px 0 rgba(0,0,0,.6),0 14px 24px -8px rgba(0,0,0,.8)}
.bank::after{content:"";position:absolute;left:14px;right:14px;bottom:0;height:4px;border-radius:3px 3px 0 0;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,250,220,.7),rgba(255,250,220,0) 55%),var(--tx-brass,#c99a3c);background-size:auto,200px 60px;background-position:0 0,0 -26px;
  box-shadow:0 -1px 0 rgba(0,0,0,.6)}
.brand{background:linear-gradient(180deg,rgba(255,252,226,.75),rgba(255,255,255,0) 48%,rgba(58,34,0,.5)),var(--tx-brass,#e2bb5c);background-size:auto,220px 66px;background-position:0 0,0 -20px;
  -webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 1px 0 rgba(0,0,0,.65)) drop-shadow(0 3px 3px rgba(0,0,0,.4))}
.brand small{color:#cdb98f;text-shadow:0 1px 0 rgba(0,0,0,.7)}
.ibtn{background:var(--tx-leather,none),linear-gradient(#34261d,#1a110c);border:1px solid #000;box-shadow:0 2px 0 #060302,0 4px 6px rgba(0,0,0,.5),inset 0 1px 0 var(--hi)}

/* Kontostand: Glasanzeige mit Leuchtziffern */
.bal{position:relative;padding:8px 16px 7px;border-radius:12px;
  background:linear-gradient(180deg,#040806,#0a130f 70%,#0d1914);
  box-shadow:inset 0 3px 8px rgba(0,0,0,.9),inset 0 0 0 1px rgba(0,0,0,.95),0 1px 0 rgba(255,226,170,.26),0 -1px 0 rgba(0,0,0,.6)}
.bal::after{content:"";position:absolute;inset:0;border-radius:12px;pointer-events:none;background:linear-gradient(118deg,rgba(255,255,255,.10) 0 30%,rgba(255,255,255,0) 30.5%),linear-gradient(180deg,rgba(255,255,255,.06),transparent 28%)}
.bal b{color:#f6ecca;text-shadow:0 0 14px rgba(246,214,130,.30),0 1px 0 rgba(0,0,0,.8)}
.bal b[data-neg="1"]{color:var(--bad);text-shadow:0 0 14px rgba(240,112,95,.35)}
.bal b.up{color:var(--good);text-shadow:0 0 14px rgba(98,212,140,.35)} .bal b.down{color:var(--bad);text-shadow:0 0 14px rgba(240,112,95,.35)}
.debt-bar{height:7px;background:rgba(0,0,0,.55);box-shadow:inset 0 1px 3px rgba(0,0,0,.85),0 1px 0 rgba(255,226,170,.14)}
.debt-bar i{box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 0 8px rgba(240,112,95,.35)}

/* Jetonablage: vertieftes Filzfach */
.chips{margin-top:12px;border-radius:18px;padding:12px 10px 9px;border:1px solid rgba(0,0,0,.75);
  background:var(--tx-felt,none),radial-gradient(120% 140% at 30% 0%,#164a39,#0b2b21 62%,#071a14);
  box-shadow:inset 0 5px 12px rgba(0,0,0,.78),inset 0 -1px 0 rgba(255,226,170,.16),0 1px 0 rgba(255,226,170,.13)}
.aibtn{background:var(--tx-leather,none),linear-gradient(#2d2118,#120b07)}

/* Tabs: Ledertasten mit Messingkante */
.tabs{gap:7px;padding:14px 2px 10px}
.tab{border-radius:12px;border:1px solid #000;color:#c3b394;text-shadow:0 1px 0 rgba(0,0,0,.7);
  background:var(--tx-leather,none),linear-gradient(180deg,#34261c,#1b120d);
  box-shadow:0 3px 0 #070402,0 6px 8px rgba(0,0,0,.45),inset 0 1px 0 var(--hi),inset 0 0 0 1px rgba(255,226,170,.05)}
.tab:hover{transform:translateY(-1px);color:#f3e6bf}
.tab:active{transform:translateY(2px);box-shadow:0 1px 0 #070402,0 2px 3px rgba(0,0,0,.5),inset 0 1px 0 var(--hi)}
.tab[aria-selected="true"]{color:#1d1407;border-color:#5b4311;text-shadow:0 1px 0 rgba(255,244,200,.6);transform:translateY(2px);
  background:linear-gradient(180deg,rgba(255,252,226,.6),rgba(255,255,255,0) 50%,rgba(70,40,0,.32)),var(--tx-brass,#e2bb5c);background-size:auto,160px 48px;
  box-shadow:0 1px 0 #6a4d14,0 2px 4px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,230,.8),inset 0 -1px 0 rgba(90,55,0,.5)}

/* Tisch: Nussholz-Rahmen, ochsenblutrote Lederpolster mit Naht, Filz mit Faser und Lichtfleck */
.table{border-width:15px;border-radius:30px;padding:24px 22px 30px;
  background:radial-gradient(60% 46% at 22% 0%,rgba(255,246,214,.24),transparent 70%) padding-box,
    var(--tx-felt,none) padding-box,
    radial-gradient(110% 90% at 30% 0%,#1f6350 0%,#154536 42%,#0b2a20 100%) padding-box,
    var(--wood) border-box;
  background-size:auto,144px 144px,auto,var(--wood-sz);
  box-shadow:0 0 0 1px #090402,0 2px 0 1px #1a0e06,0 30px 46px -8px rgba(0,0,0,.7),0 10px 16px rgba(0,0,0,.4),
    inset 0 0 22px 11px rgba(0,0,0,.4),inset 0 0 90px rgba(0,0,0,.45)}
.table::before,.pk-felt::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:1;mix-blend-mode:normal;
  border:2px solid transparent;padding:9px;border-radius:15px;
  background:var(--tx-leather,none) padding-box,
    linear-gradient(160deg,rgba(255,190,170,.16),rgba(255,190,170,0) 30%,rgba(0,0,0,.45) 100%) padding-box,
    linear-gradient(160deg,#5c1a22,#3e1016 45%,#230609) padding-box,
    linear-gradient(180deg,rgba(255,244,200,.38),rgba(255,255,255,0) 60%,rgba(40,22,0,.55)) border-box,
    var(--tx-brass,#c99a3c) border-box;
  background-size:96px 96px,auto,auto,auto,200px 60px;background-repeat:repeat,no-repeat,no-repeat,no-repeat,repeat;
  background-clip:padding-box,padding-box,padding-box,border-box,border-box;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
/* Poker-Oval: gleiches Lederpolster, Filzfaser, Lichtfleck */
.pk-felt{border-width:12px;
  background:radial-gradient(60% 50% at 30% 6%,rgba(255,246,214,.2),transparent 70%) padding-box,var(--tx-felt,none) padding-box,radial-gradient(70% 62% at 50% 40%,#216e55,#164a3a 58%,#0b2a20) padding-box,var(--wood) border-box;
  background-size:auto,144px 144px,auto,var(--wood-sz);
  box-shadow:0 0 0 1px #090402,0 26px 40px -8px rgba(0,0,0,.68),0 8px 14px rgba(0,0,0,.4),inset 0 0 22px 10px rgba(0,0,0,.4),inset 0 0 70px rgba(0,0,0,.4)}
.pk-felt::before{padding:8px;border-radius:inherit}
.table::after{inset:6px;border-radius:11px;background:none;border:1.5px dashed rgba(236,204,150,.5);
  box-shadow:0 1px 0 rgba(0,0,0,.35)}
.table h2{color:transparent;background:linear-gradient(180deg,#fff7d3 0,#f1d27d 46%,#a9792a 54%,#e6c46b 100%);
  -webkit-background-clip:text;background-clip:text;text-shadow:none;
  filter:drop-shadow(0 1px 0 rgba(60,32,0,.9)) drop-shadow(0 3px 3px rgba(0,0,0,.45))}
.rule{color:#b7c8bb;text-shadow:0 1px 0 rgba(0,0,0,.55)}
.sub{text-shadow:0 1px 0 rgba(0,0,0,.6);color:#e8c866}
.seat h3,.total{text-shadow:0 1px 0 rgba(0,0,0,.5)}

/* Meldungsanzeige: eingelassenes Glas */
.msg{border:0;border-left:3px solid var(--line);border-radius:10px;
  background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,.34));
  box-shadow:inset 0 3px 7px rgba(0,0,0,.65),inset 0 0 0 1px rgba(0,0,0,.4),0 1px 0 rgba(255,235,200,.10)}

/* Knoepfe: dunkles Leder, Primaer = gebuerstetes Messing */
.btn{border:1px solid #000;border-radius:11px;text-shadow:0 1px 0 rgba(0,0,0,.7);
  background:var(--tx-leather,none),linear-gradient(180deg,#352619,#1a110b);
  box-shadow:0 3px 0 #070402,0 6px 9px rgba(0,0,0,.45),inset 0 1px 0 var(--hi),inset 0 0 0 1px rgba(255,226,170,.05)}
.btn:hover:not(:disabled){border-color:#000;box-shadow:0 3px 0 #070402,0 6px 9px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,226,170,.34),inset 0 0 0 1.5px rgba(226,187,92,.6)}
.btn:active:not(:disabled){transform:translateY(2px) scale(.99);box-shadow:0 1px 0 #070402,0 2px 4px rgba(0,0,0,.5),inset 0 1px 0 var(--hi)}
.btn.primary{color:#1d1407;border-color:#4d3a10;text-shadow:0 1px 0 rgba(255,244,200,.65);
  background:linear-gradient(180deg,rgba(255,252,226,.62),rgba(255,255,255,0) 50%,rgba(70,40,0,.34)),var(--tx-brass,linear-gradient(#f7de92,#d9ac4c));background-size:auto,160px 48px;
  box-shadow:0 3px 0 #7b5a1b,0 6px 10px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,235,.85),inset 0 -1px 0 rgba(95,58,0,.5)}
.btn.primary:hover:not(:disabled){filter:brightness(1.08);background:linear-gradient(180deg,rgba(255,252,226,.62),rgba(255,255,255,0) 50%,rgba(70,40,0,.34)),var(--tx-brass,linear-gradient(#fbe8ac,#e6bc5a));background-size:auto,160px 48px}
.btn.primary:active:not(:disabled){box-shadow:0 1px 0 #7b5a1b,0 2px 4px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,235,.85)}
.stake{text-shadow:0 1px 0 rgba(0,0,0,.5)}

/* Wettfelder (nicht Roulette): aufgedruckte Linien auf Filz */
#panel-sicbo .spot,#panel-wheel .spot,#panel-horses .spot,#panel-threecard .spot{border:1.5px solid rgba(236,214,150,.52);border-radius:9px;color:#f2e8c6;
  background:radial-gradient(120% 140% at 30% 0%,rgba(255,255,255,.05),rgba(0,0,0,.12)),rgba(0,0,0,.16);
  text-shadow:0 1px 0 rgba(0,0,0,.55);box-shadow:inset 0 2px 6px rgba(0,0,0,.28),0 1px 0 rgba(255,255,255,.05)}
#panel-sicbo .spot small,#panel-wheel .spot small,#panel-horses .spot small,#panel-threecard .spot small{color:#cdbf96}
#panel-sicbo .spot:hover:not(:disabled),#panel-wheel .spot:hover:not(:disabled),#panel-horses .spot:hover:not(:disabled),#panel-threecard .spot:hover:not(:disabled){border-color:#f1d27c;background:radial-gradient(120% 140% at 30% 0%,rgba(255,235,170,.14),rgba(0,0,0,.1)),rgba(226,187,92,.08)}

/* Karten: Papierfaser, Kante mit Dicke, Schatten nach unten rechts */
.card3 .face{box-shadow:2px 6px 11px rgba(0,0,0,.52),0 1px 0 rgba(0,0,0,.4),0 2px 0 #cfc5ab}
.card3 .front{box-shadow:2px 6px 11px rgba(0,0,0,.52),0 1px 0 rgba(0,0,0,.4),0 2px 0 #cfc5ab,inset 0 0 0 1px rgba(0,0,0,.15),inset 0 1px 0 #fff}
.card3 .front::before{content:"";position:absolute;inset:0;border-radius:7px;pointer-events:none;background:var(--tx-paper,none);background-size:96px 96px;z-index:1}
.card3 .back{box-shadow:2px 6px 11px rgba(0,0,0,.52),0 1px 0 rgba(0,0,0,.4),0 2px 0 #cfc5ab}

/* Jetons: Kante mit Glanz oben links */
.chip{box-shadow:inset 0 0 0 1.5px rgba(0,0,0,.4),inset 0 0 0 3px rgba(255,255,255,.16),inset 1.5px 2px 2px rgba(255,255,255,.28),0 1px 0 var(--cd),0 2px 0 var(--cd),0 3px 0 var(--cd),0 4px 0 var(--cd),3px 11px 9px rgba(0,0,0,.52)}

/* Roulette: Filz mit Faser */
.rl-felt{background:var(--tx-felt,none),radial-gradient(120% 120% at 30% 0%,#1d5f4a,#13402f 62%,#0d2d22);background-size:144px 144px,auto}

/* Spielautomat: Messingrahmen aus gebuerstetem Metall */
.reels{border-width:8px;border-radius:16px;
  background:linear-gradient(#0a1511,#06100c) padding-box,
    linear-gradient(135deg,rgba(255,255,235,.65),rgba(255,255,255,0) 28%,rgba(70,40,0,.35) 70%,rgba(255,255,255,.2)) border-box,
    var(--tx-brass,linear-gradient(145deg,#f7de92,#a98531)) border-box;
  background-size:auto,auto,200px 60px;background-clip:padding-box,border-box,border-box;
  box-shadow:0 0 0 1px #0a0603,0 18px 30px -6px rgba(0,0,0,.65),inset 0 0 22px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,226,170,.14)}
.reel{box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 0 14px rgba(0,0,0,.7)}
.sym{background:var(--tx-paper,none),linear-gradient(#fbf6e6,#e6dcc0);box-shadow:inset 0 1px 0 #fff,inset 0 -3px 5px rgba(120,95,40,.22)}

/* Keno: lackierte Kugeln mit Glanzpunkt */
.kn,.kn.pick,.kn.drawn,.kn.pick.drawn{background:radial-gradient(ellipse 36% 24% at 34% 21%,rgba(255,255,255,.72),rgba(255,255,255,0) 72%),radial-gradient(circle at 38% 32%,var(--k1),var(--k2) 80%);
  box-shadow:2px 4px 5px rgba(0,0,0,.5),inset -2px -3px 6px rgba(0,0,0,.42),inset 1px 1px 2px rgba(255,255,255,.18)}
.kn{--k1:#2f5c4c;--k2:#0c241c}
.kn.pick{--k1:#f6dc86;--k2:#9b7524}
.kn.drawn{--k1:#6aa8f6;--k2:#17407f}
.kn.pick.drawn{--k1:#92f0b2;--k2:#1d8c47}

/* Wuerfel-Schatten und Holzrahmen des Rennens */
.hr-host{border:7px solid transparent;border-radius:16px;background:var(--wood) border-box;background-size:var(--wood-sz);
  box-shadow:0 0 0 1px #0a0603,0 22px 34px -6px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,226,170,.3),inset 0 2px 6px rgba(0,0,0,.7)}

/* Shop-Karten: gepraegt, mit Papierfaser */
.cc-chip{background:linear-gradient(180deg,rgba(255,252,226,.55),rgba(255,255,255,0) 50%,rgba(70,40,0,.3)),var(--tx-brass,#d9b25a);background-size:auto,120px 36px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.35),inset 0 0 6px rgba(0,0,0,.28),0 1px 0 rgba(255,255,255,.35)}
.cc-name,.cc-lim{text-shadow:0 1px 0 rgba(255,255,255,.32),0 -1px 0 rgba(0,0,0,.25)}
.shop-now{background:linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,.3));box-shadow:inset 0 3px 7px rgba(0,0,0,.6),0 1px 0 rgba(255,235,200,.1)}

/* Shop: Metallglanz in Buerstenrichtung, gesperrte Karten bleiben lesbar */
.ccard::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0 1px,rgba(0,0,0,.03) 1px 3px),linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,0) 38%,rgba(0,0,0,.22) 100%)}
.ccard.locked{opacity:.66;filter:grayscale(.4) brightness(.82)}

/* Dialoge */
.set-card{border:1px solid #000;background:linear-gradient(rgba(24,15,9,.5),rgba(24,15,9,.64)),var(--tx-leather,none),linear-gradient(#2a1d14,#150d08);box-shadow:0 30px 60px rgba(0,0,0,.65),inset 0 1px 0 var(--hi),inset 0 0 0 1px rgba(226,187,92,.2)}
.set-card section{border-top-color:rgba(226,187,92,.18)}
.over-card{background:radial-gradient(120% 90% at 30% 0%,#2e1a14,#120b0a) padding-box,var(--wood) border-box;background-size:auto,var(--wood-sz)}

/* Ruhig bleiben: kleine Handys sparen Platz */
@media (max-width:600px){
  .bank{margin:0 -8px;padding:9px 10px 12px;border-radius:0 0 18px 18px}
  .chips{--cs:clamp(34px,calc((100vw - 54px)/8.6),44px);margin-top:8px;padding:10px 4px 7px;gap:2px;justify-content:space-between}
  .chip{width:var(--cs);height:var(--cs);font-size:calc(var(--cs)*.29)}
  .aibtn{height:var(--cs);width:calc(var(--cs)*1.5);min-width:0;padding:0}.aibtn b{font-size:calc(var(--cs)*.29);letter-spacing:.02em}
  .bank::after{left:10px;right:10px}
  .table{border-width:10px;padding:14px 12px 20px;border-radius:22px}
  .table::before{padding:7px;border-radius:12px}
  .table::after{inset:5px;border-radius:9px}
  .bal{padding:6px 12px 5px}
}
@media (min-width:601px) and (max-width:1100px){.table{padding:26px 26px 32px}}
@media (max-height:520px) and (orientation:landscape){.table{padding:14px 18px 18px}}
</style>

<div class="wrap">
  <header class="bank">
    <div class="bank-row">
      <div class="lhs">
        <div class="brand">Casino Royal<small>Spielgeld-Simulator</small></div>
        <div class="tools">
          <button class="ibtn" id="gear" type="button" aria-label="Einstellungen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 12h3M13 12h7M4 17h11M21 17h-1"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="18" cy="17" r="2.2"/></svg></button>
          <button class="ibtn" id="mute" type="button" aria-pressed="false" aria-label="Ton ausschalten"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="waves" d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/><path class="slash" d="M16 9l5 6M21 9l-5 6"/></svg></button>
        </div>
      </div>
      <div class="bal"><b id="bal" class="num">300,00 €</b><span id="delta">Startkapital 300,00 €</span><span id="hs" class="hs"></span><span id="tbl" class="tbl" hidden></span></div>
    </div>
    <div class="debt" id="debt" hidden><div class="debt-bar"><i id="debt-i"></i></div><div class="debt-t" id="debt-t"></div></div>
    <div class="chips" id="chips" role="group" aria-label="Jetonwert wählen"></div>
  </header>

  <nav class="tabs" id="tabs" role="tablist" aria-label="Spiele"></nav>
  <main id="stage"></main>

  <div class="footer">
    <button class="reset" id="reset" type="button">Kontostand auf 300 € zurücksetzen</button>
  </div>
  <p class="small-note">Mit dem Jeton ALL IN setzt du auf einen Schlag alles, was du hast, samt freiem Kreditrahmen. Du startest mit 300 € Spielgeld und darfst anfangs nicht ins Minus gehen: Du kannst nur setzen, was du hast. Im Shop kaufst du dir Kreditrahmen (die erste Stufe, −1.000 €, kostet 1.000 €). Wer sich nicht mal mehr den kleinsten Einsatz leisten kann, hat verloren. Dein Spielstand wird automatisch gespeichert, den Highscore (höchste Summe) siehst du oben, Ton und Sicherung findest du bei den Einstellungen. Alle Einsätze und Gewinne sind Spielgeld. Die Quoten orientieren sich an echten Casinos, das Haus hat auf Dauer immer einen Vorteil. Glücksspiel mit echtem Geld kann süchtig machen. Hilfe gibt es bei der BZgA: check-dein-spiel.de</p>
</div>
<div id="toast" role="status" aria-live="polite"></div>
<div id="over" role="alertdialog" aria-modal="true" aria-labelledby="over-t" aria-describedby="over-s" hidden>
  <div class="over-card">
    <h2 id="over-t">Game Over</h2>
    <p id="over-s">Du hast das Kreditlimit von −1.000 € überschritten. Das Casino sperrt dein Konto.</p>
    <dl class="over-stats"><div><dt>Endstand</dt><dd id="over-end" class="neg"></dd></div><div><dt>Höchststand</dt><dd id="over-peak"></dd></div><div><dt>Highscore</dt><dd id="over-hi"></dd></div><div><dt>Runden</dt><dd id="over-rounds"></dd></div></dl>
    <button class="btn primary" id="over-btn" type="button">Neu starten mit 300 €</button>
  </div>
</div>

<div id="set" role="dialog" aria-modal="true" aria-labelledby="set-t" hidden>
  <div class="set-card">
    <div class="set-head"><h2 id="set-t">Einstellungen</h2><button class="ibtn" id="set-x" type="button" aria-label="Schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <section><h3>Ton</h3>
      <label class="rng"><span>Effekte (FX) <output id="v-fx"></output></span><input id="r-fx" type="range" min="0" max="100" step="1"></label>
      <label class="rng"><span>Hintergrundmusik (City Café) <output id="v-mu"></output></span><input id="r-mu" type="range" min="0" max="100" step="1"></label>
      <label class="chk"><input id="c-mute" type="checkbox"> Alles stumm</label>
    </section>
    <section id="set-rl" hidden><h3>Roulette-Layout (Tablet)</h3><div class="pk-opts"><button class="opt" type="button" data-rl="stack" aria-pressed="true">Wie bisher<small>Rad oben, Setzfeld darunter</small></button><button class="opt" type="button" data-rl="split" aria-pressed="false">Nebeneinander<small>Rad links, Setzfeld rechts (Querformat)</small></button></div></section>
    <section><h3>Spielstand</h3>
      <p class="set-s" id="save-s"></p>
      <div class="controls"><button class="btn" id="sv-file" type="button">Als Datei sichern</button><button class="btn" id="sv-load" type="button">Datei öffnen</button><input type="file" id="sv-input" accept=".json,.txt,application/json,text/plain" hidden></div>
      <textarea id="sv-code" rows="3" spellcheck="false" autocomplete="off" placeholder="Speichercode: hier erzeugen oder zum Laden einfügen"></textarea>
      <div class="controls"><button class="btn" id="sv-make" type="button">Code erzeugen</button><button class="btn" id="sv-apply" type="button">Code laden</button></div>
      <label class="chk"><input id="c-cloud" type="checkbox"> Zusätzlich in der Cloud sichern (mit deinem Konto)</label>
      <p class="set-s" id="cloud-s"></p>
    </section>
    <section><h3>Highscore</h3><p class="set-s" id="hs-s"></p><button class="btn" id="hs-reset" type="button">Highscore zurücksetzen</button></section>
  </div>
</div>

<script>
(function(){
'use strict';
var START=300,TIERS=[0,1000,5000,10000,20000,35000,60000,125000],COSTS=[0,1000,10000,15000,25000,40000,75000,150000],LIMIT=-TIERS[0];
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var eur=new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'});
function fmt(n){return eur.format(n);}
function r2(n){return Math.round(n*100)/100;}
function rnd(n){try{var a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n;}catch(e){return Math.floor(Math.random()*n);}}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var reduced=false;try{reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
function wait(ms){return sleep(reduced?Math.min(ms,60):ms);}
function raf(f){return requestAnimationFrame(f);}

/* ---------- Ton: Effekte und Café-Musik (komplett synthetisch, keine Dateien) ---------- */
var prefs={fx:70,mu:45,mute:false,cloud:false,rl:'stack'},PKEY='casino-royal-prefs-v1';
try{var pp=JSON.parse(localStorage.getItem(PKEY));if(pp){
  if(typeof pp.fx==='number'&&isFinite(pp.fx))prefs.fx=Math.max(0,Math.min(100,Math.round(pp.fx)));
  if(typeof pp.mu==='number'&&isFinite(pp.mu))prefs.mu=Math.max(0,Math.min(100,Math.round(pp.mu)));
  prefs.mute=!!pp.mute;prefs.cloud=!!pp.cloud;prefs.rl=pp.rl==='split'?'split':'stack';}}catch(e){}
function savePrefs(){try{localStorage.setItem(PKEY,JSON.stringify(prefs));}catch(e){}}
var AC=null,AU={},NB=null;
function mkNoise(c){var n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return b;}
function vol(v){return v<=0?0:Math.pow(v/100,2);}
function applyVol(){
  if(!AC)return;var t=AC.currentTime;
  AU.fx.gain.setTargetAtTime(prefs.mute?0:vol(prefs.fx)*2.2,t,.03);
  AU.mu.gain.setTargetAtTime(prefs.mute?0:vol(prefs.mu)*2.4,t,.08);
}
function audioOn(){
  if(AC){if(AC.state==='suspended'){try{AC.resume();}catch(e){}}return AC;}
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  try{AC=new C();}catch(e){AC=null;return null;}
  AU.master=AC.createGain();
  var comp=AC.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=18;comp.ratio.value=4;comp.attack.value=.01;comp.release.value=.25;
  AU.master.connect(comp);comp.connect(AC.destination);
  AU.fx=AC.createGain();AU.mu=AC.createGain();AU.fx.connect(AU.master);AU.mu.connect(AU.master);
  AU.rv=AC.createConvolver();AU.rv.buffer=mkIR(AC);AU.rs=AC.createGain();AU.rs.gain.value=.2;AU.fx.connect(AU.rs);AU.rs.connect(AU.rv);AU.rv.connect(AU.master);
  NB=mkNoise(AC);
  musicBus(AC,AU.mu,AU);
  applyVol();musicSync();
  return AC;
}
function oscT(c,d,f,t,dur,type,v,f2,att){
  var o=c.createOscillator(),g=c.createGain(),a=att||.006;o.type=type||'sine';o.frequency.setValueAtTime(f,t);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(v,.0002),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(d);o.start(t);o.stop(t+dur+.05);
}
function noiT(c,d,nb,t,dur,v,type,f,q,f2){
  var s=c.createBufferSource();s.buffer=nb;
  var b=c.createBiquadFilter();b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+dur);b.Q.value=q||1;
  var g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(v,.0002),t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(b);b.connect(g);g.connect(d);s.start(t,Math.random()*1.2);s.stop(t+dur+.05);
}
/* Effekte: jeder Aufruf optional mit Verzögerung d in Millisekunden */
function P(fn,d){
  if(prefs.mute||prefs.fx<=0||!AC||AC.state!=='running')return;
  var t=AC.currentTime+(d||0)/1000+.004;try{fn(AC,AU.fx,NB,t);}catch(e){}
}
/* ---- Klangbausteine: Geräusche werden aus Rauschen und Resonanzen "gebaut" (Karton, Ton, Holz, Messing), nicht als Piepser ---- */
function rr(a,b){return a+Math.random()*(b-a);}
function pn(c,d,p){
  if(p&&c.createStereoPanner){var s=c.createStereoPanner();s.pan.value=Math.max(-1,Math.min(1,p));s.connect(d);return s;}
  return d;
}
/* gefilterter Rauschstoß: o={type,f,f2,q,a,d,v,pan} */
function nz(c,d,nb,t,o){
  var a=o.a||.002,dc=o.d,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();
  s.buffer=nb;if(a+dc>1.7)s.loop=true;
  b.type=o.type||'bandpass';b.frequency.setValueAtTime(o.f,t);if(o.f2)b.frequency.exponentialRampToValueAtTime(o.f2,t+a+dc);b.Q.value=o.q||1;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(o.v,.0002),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dc);
  s.connect(b);b.connect(g);g.connect(pn(c,d,o.pan));s.start(t,Math.random()*1.4);s.stop(t+a+dc+.05);
}
/* Resonanzen (modale Synthese): Grundton f, Teiltöne r, Pegel a, Ausklingzeiten k */
function md(c,d,t,o){
  var dest=pn(c,d,o.pan),at=o.att||.0012;
  for(var i=0;i<o.r.length;i++){
    var os=c.createOscillator(),g=c.createGain(),v=o.v*o.a[i],f=o.f*o.r[i];
    os.frequency.setValueAtTime(f,t);if(o.g)os.frequency.exponentialRampToValueAtTime(f*o.g,t+o.k[i]);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(v,.0002),t+at);g.gain.exponentialRampToValueAtTime(.0001,t+at+o.k[i]);
    os.connect(g);g.connect(dest);os.start(t);os.stop(t+at+o.k[i]+.05);
  }
}
/* kleiner Raum: erzeugte Impulsantwort, damit nichts "trocken im Kopfhörer" klingt */
function mkIR(c){
  var sr=c.sampleRate,n=Math.floor(sr*1.25),b=c.createBuffer(2,n,sr);
  for(var ch=0;ch<2;ch++){var d=b.getChannelData(ch),lp=0;for(var i=0;i<n;i++){var x=i/n;lp+=((Math.random()*2-1)-lp)*(.55-.46*x);d[i]=lp*Math.pow(1-x,3.2)*(i<sr*.01?i/(sr*.01):1);}}
  return b;
}
var SB={};
SB.clack=function(c,o,n,t,v,pan){
  v=v||1;
  md(c,o,t,{f:rr(1250,1650),r:[1,1.58,2.31,3.12],a:[1,.62,.34,.18],k:[.03,.02,.013,.009],v:.2*v,pan:pan});
  nz(c,o,n,t,{type:'bandpass',f:rr(3000,4400),q:.9,a:.001,d:.016,v:.62*v,pan:pan});
  md(c,o,t,{f:rr(360,470),r:[1],a:[1],k:[.03],v:.2*v,pan:pan});
};
SB.chipFelt=function(c,o,n,t,v,pan){
  v=v||1;
  nz(c,o,n,t,{type:'lowpass',f:900,q:.7,a:.001,d:.035,v:.5*v,pan:pan});
  md(c,o,t,{f:rr(900,1150),r:[1,1.7],a:[1,.4],k:[.03,.02],v:.1*v,pan:pan});
  SB.clack(c,o,n,t+rr(.012,.02),.5*v,pan);
};
SB.stack=function(c,o,n,t,k){
  var x=0,pan=rr(-.3,.3);
  for(var i=0;i<k;i++){SB.clack(c,o,n,t+x,.55+.1*i,pan+rr(-.08,.08));x+=rr(.04,.085);}
};
SB.slide=function(c,o,n,t,dur,v){
  nz(c,o,n,t,{type:'bandpass',f:rr(1900,2300),f2:600,q:.9,a:.05,d:dur,v:.13*(v||1)});
  for(var i=0;i<6;i++)SB.clack(c,o,n,t+rr(0,dur),.22*(v||1),rr(-.3,.3));
};
SB.card=function(c,o,n,t){
  var d=rr(.11,.15);
  nz(c,o,n,t,{type:'bandpass',f:rr(3000,3600),f2:rr(1500,2000),q:.8,a:.012,d:d,v:.26});
  nz(c,o,n,t,{type:'highpass',f:5200,q:.4,a:.015,d:d*.7,v:.06});
  nz(c,o,n,t+d*.9,{type:'lowpass',f:700,q:.6,a:.002,d:.03,v:.22});
  md(c,o,t+d*.9,{f:rr(100,130),r:[1],a:[1],k:[.04],v:.1});
};
SB.flip=function(c,o,n,t){
  nz(c,o,n,t,{type:'bandpass',f:2200,f2:5200,q:1.1,a:.006,d:.06,v:.22});
  nz(c,o,n,t+.055,{type:'highpass',f:3500,q:.5,a:.001,d:.02,v:.16});
};
SB.fold=function(c,o,n,t){
  nz(c,o,n,t,{type:'bandpass',f:2600,f2:900,q:.8,a:.02,d:.2,v:.17});
  nz(c,o,n,t+.2,{type:'lowpass',f:600,q:.6,a:.002,d:.03,v:.16});
};
SB.click=function(c,o,n,t){
  md(c,o,t,{f:rr(1350,1500),r:[1,2.4],a:[1,.3],k:[.016,.01],v:.1});
  nz(c,o,n,t,{type:'bandpass',f:4200,q:1,a:.001,d:.007,v:.08});
};
SB.tab=function(c,o,n,t){
  md(c,o,t,{f:rr(820,900),r:[1,2.2],a:[1,.35],k:[.03,.015],v:.1});
  nz(c,o,n,t,{type:'lowpass',f:1400,q:.7,a:.001,d:.015,v:.1});
};
SB.flap=function(c,o,n,t){
  nz(c,o,n,t,{type:'bandpass',f:2600,q:2.5,a:.001,d:.007,v:.2});
  md(c,o,t,{f:rr(780,860),r:[1,1.9],a:[1,.4],k:[.03,.015],v:.11});
  nz(c,o,n,t,{type:'lowpass',f:500,q:.7,a:.001,d:.02,v:.11});
};
SB.pop=function(c,o,n,t){
  md(c,o,t,{f:rr(1500,1900),r:[1,2.4],a:[1,.35],k:[.04,.02],v:.17});
  nz(c,o,n,t,{type:'bandpass',f:3000,q:1.2,a:.001,d:.01,v:.1});
};
SB.knock=function(c,o,n,t){
  for(var i=0;i<2;i++){
    var tt=t+i*.13;
    md(c,o,tt,{f:rr(150,185),r:[1,2.3,3.7],a:[1,.4,.2],k:[.07,.04,.025],v:.32,g:.9});
    nz(c,o,n,tt,{type:'lowpass',f:1200,q:.7,a:.001,d:.02,v:.22});
  }
};
SB.ding=function(c,o,n,t,v){
  v=v||1;md(c,o,t,{f:1568,r:[1,2.4,3.9],a:[1,.4,.2],k:[1.1,.6,.3],v:.11*v});
};
SB.coins=function(c,o,n,t,k){
  for(var i=0;i<k;i++){
    var tt=t+rr(0,.35)+i*.045;
    md(c,o,tt,{f:rr(2900,4300),r:[1,2.76,5.4],a:[1,.5,.25],k:[.22,.12,.07],v:.075,pan:rr(-.6,.6)});
    nz(c,o,n,tt,{type:'bandpass',f:5500,q:1.4,a:.001,d:.008,v:.07,pan:rr(-.6,.6)});
  }
};
SB.dice=function(c,o,n,t,dur){
  var T=dur/1000,x=0;
  while(x<T*.9){
    var q=x/T,v=.38*(1-q*.7)+.07;
    md(c,o,t+x,{f:rr(2000,3800),r:[1,2.1,3.3],a:[1,.5,.25],k:[.02,.012,.008],v:v*.5*(.4+(1-q)*.6),pan:rr(-.4,.4)});
    nz(c,o,n,t+x,{type:'bandpass',f:rr(1800,3600),q:2,a:.001,d:.015,v:v*.55});
    if(Math.random()<.35+q*.4)nz(c,o,n,t+x,{type:'lowpass',f:rr(500,900),q:.7,a:.001,d:.04,v:v*.8*q});
    x+=.03+Math.pow(q,1.5)*.17+rr(0,.03);
  }
  nz(c,o,n,t+T*.92,{type:'lowpass',f:700,q:.7,a:.001,d:.05,v:.2});
};
SB.reel=function(c,o,n,t,dur){
  var T=dur/1000,x=0;
  nz(c,o,n,t,{type:'bandpass',f:420,f2:300,q:1.1,a:.15,d:T*.85,v:.1});
  while(x<T*.95){
    var q=x/T;
    nz(c,o,n,t+x,{type:'bandpass',f:1500,q:3,a:.001,d:.006,v:.13});
    md(c,o,t+x,{f:650,r:[1],a:[1],k:[.02],v:.06});
    x+=1/(32-27*Math.pow(q,1.4));
  }
};
SB.clunk=function(c,o,n,t){
  md(c,o,t,{f:140,r:[1,2.2],a:[1,.4],k:[.09,.04],v:.3,g:.8});
  nz(c,o,n,t,{type:'lowpass',f:600,q:.7,a:.001,d:.04,v:.3});
  nz(c,o,n,t,{type:'bandpass',f:2500,q:1.5,a:.001,d:.01,v:.12});
};
SB.gate=function(c,o,n,t){
  for(var i=0;i<16;i++)md(c,o,t+i*.045,{f:1180,r:[1,2.32,4.1,5.9],a:[1,.55,.3,.15],k:[.25,.15,.08,.05],v:.1*(1-i/22)});
};
SB.hoof=function(c,o,n,t,s){
  s=s||.6;var offs=[0,.075,.19],amp=[.7,.8,1];
  for(var i=0;i<3;i++){
    var tt=t+offs[i]+rr(0,.012);
    nz(c,o,n,tt,{type:'lowpass',f:rr(300,520),q:.8,a:.003,d:.07,v:.32*s*amp[i],pan:rr(-.5,.5)});
    md(c,o,tt,{f:rr(70,95),r:[1],a:[1],k:[.07],v:.22*s*amp[i],g:.6});
  }
};
SB.crowd=function(c,o,n,t,dur,peak){
  nz(c,o,n,t,{type:'bandpass',f:700,q:.55,a:dur*.45,d:dur*.55,v:.12*peak});
  nz(c,o,n,t,{type:'bandpass',f:1600,q:.7,a:dur*.4,d:dur*.6,v:.07*peak});
};
SB.rake=function(c,o,n,t){
  nz(c,o,n,t,{type:'bandpass',f:1100,f2:380,q:.8,a:.06,d:.26,v:.12});
  for(var i=0;i<4;i++)SB.clack(c,o,n,t+.04*i,.25,rr(-.3,.3));
};
SB.over=function(c,o,n,t){
  md(c,o,t,{f:58,r:[1,2.1],a:[1,.4],k:[.9,.4],v:.34,g:.8});
  nz(c,o,n,t,{type:'lowpass',f:220,q:.7,a:.002,d:.18,v:.4});
  [196,233,294].forEach(function(f,i){md(c,o,t+.12,{f:f,r:[1,2,3],a:[1,.3,.12],k:[1.9,1.2,.8],v:.035,att:.5});});
};
SB.turn=function(c,o,n,t){
  md(c,o,t,{f:988,r:[1,2.76],a:[1,.15],k:[.5,.2],v:.09});
  md(c,o,t+.1,{f:1319,r:[1,2.76],a:[1,.15],k:[.55,.2],v:.08});
};
SB.buy=function(c,o,n,t){
  nz(c,o,n,t,{type:'bandpass',f:2400,q:1.6,a:.001,d:.02,v:.3});
  SB.clack(c,o,n,t+.03,.6);
  SB.ding(c,o,n,t+.08,1.4);
  SB.coins(c,o,n,t+.12,5);
};
/* Roulette-Tisch: Ton-Composite-Jetons auf Filz. Kein Klingeln, sondern ein dumpfes Aufsetzen und kurze,
   trockene Klicks, wenn eine Scheibe auf einer anderen landet. Croupier schiebt und stapelt leise. */
SB.chipTick=function(c,o,n,t,v,pan){
  v=v||1;
  nz(c,o,n,t,{type:'bandpass',f:rr(2900,3700),q:rr(1.6,2.4),a:.0005,d:.011,v:1.1*v,pan:pan});
  nz(c,o,n,t,{type:'bandpass',f:rr(5300,6600),q:2,a:.0005,d:.006,v:.5*v,pan:pan});
  md(c,o,t,{f:rr(2100,2600),r:[1,1.47],a:[1,.35],k:[.009,.006],v:.07*v,pan:pan});
};
SB.chipTup=function(c,o,n,t,v,pan){
  v=v||1;
  nz(c,o,n,t,{type:'lowpass',f:rr(480,620),q:.7,a:.0012,d:.05,v:1.3*v,pan:pan});
  nz(c,o,n,t,{type:'bandpass',f:rr(1100,1500),q:.9,a:.001,d:.022,v:.4*v,pan:pan});
};
SB.rlChip=function(c,o,n,t,v,pan){
  v=v||1;pan=pan==null?rr(-.3,.3):pan;
  SB.chipTup(c,o,n,t,v,pan);
  if(Math.random()<.65)SB.chipTick(c,o,n,t+rr(.004,.009),.8*v,pan);
};
SB.chipPile=function(c,o,n,t,k,v,pan){
  var x=0;v=v||1;pan=pan==null?rr(-.2,.2):pan;
  for(var i=0;i<k;i++){SB.chipTick(c,o,n,t+x,v*rr(.45,.8),pan+rr(-.06,.06));x+=rr(.035,.085);}
  SB.chipTup(c,o,n,t+x,.5*v,pan);
};
SB.chipRustle=function(c,o,n,t,dur,v,pan){
  v=v||1;pan=pan==null?rr(-.2,.2):pan;
  nz(c,o,n,t,{type:'bandpass',f:2100,f2:1000,q:.8,a:.04,d:dur,v:.15*v,pan:pan});
  nz(c,o,n,t,{type:'lowpass',f:760,q:.7,a:.05,d:dur,v:.13*v,pan:pan});
  var x=rr(0,.04);while(x<dur){SB.chipTick(c,o,n,t+x,rr(.12,.32)*v,pan+rr(-.1,.1));x+=rr(.02,.07);}
};
SB.dolly=function(c,o,n,t){
  nz(c,o,n,t,{type:'lowpass',f:760,q:.7,a:.001,d:.04,v:.65});
  nz(c,o,n,t,{type:'bandpass',f:2100,q:1.1,a:.0007,d:.012,v:.28});
  md(c,o,t,{f:rr(430,480),r:[1,2.2],a:[1,.25],k:[.045,.02],v:.05});
};
SB.payout=function(c,o,n,t,k,big){
  SB.chipRustle(c,o,n,t,.26,.9);
  var x=.3;
  for(var j=0;j<k;j++){SB.chipPile(c,o,n,t+x,3+(j*2)%4,.9);x+=rr(.2,.3);}
};
SB.sweep=function(c,o,n,t,v){
  v=v||1;
  SB.chipRustle(c,o,n,t,.5,1.1*v,rr(-.3,.3));
  SB.chipTup(c,o,n,t+.5,.5*v);
};
/* Roulette-Kugel: Rollen auf der Bahn (Tonhöhe, Lautstärke und Pulsieren folgen der Geschwindigkeit),
   Abfallen, Aufpralle auf Messing und Holz und Ausklingen in der Tasche */
SB.rball=function(c,o,n,t,p){
  var s=c.createBufferSource();s.buffer=n;s.loop=true;
  var lo=c.createBiquadFilter(),hi=c.createBiquadFilter(),gl=c.createGain(),gh=c.createGain(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();
  lo.type='bandpass';lo.Q.value=1;hi.type='bandpass';hi.Q.value=2.2;gh.gain.value=.3;
  g.gain.value=.0001;lfo.type='sine';lg.gain.value=.045;lfo.connect(lg);lg.connect(g.gain);
  s.connect(lo);s.connect(hi);lo.connect(gl);hi.connect(gh);gl.connect(g);gh.connect(g);
  var pan=c.createStereoPanner?c.createStereoPanner():null;
  if(pan){g.connect(pan);pan.connect(o);}else g.connect(o);
  var N=p.spd.length,i,tt;
  for(i=0;i<N;i++){
    tt=t+i*p.step;var v=p.spd[i];
    lo.frequency.linearRampToValueAtTime(260+v*900,tt);hi.frequency.linearRampToValueAtTime(1800+v*2600,tt);
    g.gain.linearRampToValueAtTime(v>.04?.02+.2*Math.pow(v,1.1):.0001,tt);
    lfo.frequency.linearRampToValueAtTime(Math.max(.2,p.rev[i]),tt);
    if(pan)pan.pan.linearRampToValueAtTime(Math.sin(p.ang[i]*Math.PI/180)*.7,tt);
  }
  s.start(t,Math.random()*1.2);lfo.start(t);var tend=t+p.td+.25;s.stop(tend+.05);lfo.stop(tend+.05);
  /* Rad: leises Lagerrauschen */
  var w=c.createBufferSource();w.buffer=n;w.loop=true;var wb=c.createBiquadFilter();wb.type='bandpass';wb.frequency.value=1500;wb.Q.value=.5;var wg=c.createGain();wg.gain.value=.0001;w.connect(wb);wb.connect(wg);wg.connect(o);
  for(i=0;i<N;i+=2)wg.gain.linearRampToValueAtTime(.004+.016*Math.min(1,p.wsp[i]),t+i*p.step);
  wg.gain.linearRampToValueAtTime(.0001,t+p.T);w.start(t,Math.random()*1.2);w.stop(t+p.T+.05);
  /* Aufpralle */
  p.hops.forEach(function(h,k){
    var th=t+h.t,v=h.v;
    md(c,o,th,{f:rr(1700,2500),r:[1,2.3,3.9],a:[1,.4,.2],k:[.05,.03,.02],v:.34*v,pan:rr(-.5,.5)});
    nz(c,o,n,th,{type:'bandpass',f:5200,q:1.2,a:.001,d:.01,v:.3*v});
    md(c,o,th,{f:rr(600,820),r:[1],a:[1],k:[.03],v:.18*v});
    if(h.metal)md(c,o,th,{f:rr(3100,4200),r:[1,1.9],a:[1,.4],k:[.1,.05],v:.12*v});
  });
  p.tail.forEach(function(tl,k){md(c,o,t+tl,{f:rr(2000,2600),r:[1,2.4],a:[1,.3],k:[.02,.012],v:.07/(k+1)});});
};
/* Effekte: jeder Aufruf optional mit Verzögerung d in Millisekunden */
var sfx={
  click:function(d){P(function(c,o,n,t){SB.click(c,o,n,t);},d);},
  tab:function(d){P(function(c,o,n,t){SB.tab(c,o,n,t);},d);},
  chip:function(d){P(function(c,o,n,t){if(sfx._rl)SB.rlChip(c,o,n,t,1);else SB.chipFelt(c,o,n,t,1,rr(-.25,.25));},d);},
  chips:function(k,d){P(function(c,o,n,t){SB.stack(c,o,n,t,Math.min(k||3,7));},d);},
  card:function(d){P(function(c,o,n,t){SB.card(c,o,n,t);},d);},
  flip:function(d){P(function(c,o,n,t){SB.flip(c,o,n,t);},d);},
  fold:function(d){P(function(c,o,n,t){SB.fold(c,o,n,t);},d);},
  dice:function(dur,d){P(function(c,o,n,t){SB.dice(c,o,n,t,dur);},d);},
  rball:function(plan,d){P(function(c,o,n,t){SB.rball(c,o,n,t,plan);},d);},
  roll:function(dur,d){},
  land:function(d){P(function(c,o,n,t){SB.pop(c,o,n,t);},d);},
  tick:function(d){P(function(c,o,n,t){SB.flap(c,o,n,t);},d);},
  reel:function(dur,d){P(function(c,o,n,t){SB.reel(c,o,n,t,dur);},d);},
  thunk:function(d){P(function(c,o,n,t){SB.clunk(c,o,n,t);},d);},
  pop:function(d){P(function(c,o,n,t){SB.pop(c,o,n,t);},d);},
  win:function(d){P(function(c,o,n,t){SB.stack(c,o,n,t,4);SB.ding(c,o,n,t+.24,.55);},d);},
  bigwin:function(d){P(function(c,o,n,t){SB.stack(c,o,n,t,6);SB.coins(c,o,n,t+.18,18);SB.ding(c,o,n,t+.3,1);SB.ding(c,o,n,t+.62,.8);SB.ding(c,o,n,t+.95,.6);},d);},
  lose:function(d){P(function(c,o,n,t){SB.rake(c,o,n,t);},d);},
  push:function(d){P(function(c,o,n,t){SB.chipFelt(c,o,n,t,1);},d);},
  rlRes:function(net,d){P(function(c,o,n,t){
    SB.dolly(c,o,n,t);var u=t+.9;
    if(net<0)SB.sweep(c,o,n,u);
    else if(net>0){SB.sweep(c,o,n,u,.45);SB.payout(c,o,n,u+.75,net>=100?4:(net>=40?3:2));}
    else SB.chipPile(c,o,n,u,2,.8);
  },d);},
  res:function(net){if(net>=100)sfx.bigwin();else if(net>0)sfx.win();else if(net<0)sfx.lose();else sfx.push();},
  buy:function(d){P(function(c,o,n,t){SB.buy(c,o,n,t);},d);},
  over:function(d){P(function(c,o,n,t){SB.over(c,o,n,t);},d);},
  bell:function(d){P(function(c,o,n,t){SB.gate(c,o,n,t);},d);},
  hoof:function(s,d){P(function(c,o,n,t){SB.hoof(c,o,n,t,s);},d);},
  crowd:function(dur,peak,d){P(function(c,o,n,t){SB.crowd(c,o,n,t,dur,peak||1);},d);},
  check:function(d){P(function(c,o,n,t){SB.knock(c,o,n,t);},d);},
  turn:function(d){P(function(c,o,n,t){SB.turn(c,o,n,t);},d);}
};

/* City-Café-Musik: lockerer Jazz im Dreivierteltakt-Gefühl von 74 BPM mit Swing.
   Rhodes-Akkorde, weicher Bass, Besen am Schlagzeug, sparsame Melodie mit Echo, Plattenknistern, Gemurmel und Tassenklirren. */
function mtof(m){return 440*Math.pow(2,(m-69)/12);}
var CHORDS={
  Cmaj9:{v:[52,55,59,62],b:36,m:[72,76,79,83,74]},
  Am9:{v:[55,59,60,64],b:45,m:[69,72,76,79,71]},
  Dm9:{v:[53,57,60,64],b:38,m:[74,77,81,72,76]},
  G13:{v:[59,64,65,69],b:43,m:[67,71,74,76,77,69]},
  Fmaj9:{v:[57,60,64,67],b:41,m:[77,81,72,76,79]},
  Em7:{v:[55,59,62,66],b:40,m:[76,79,71,74]},
  A7:{v:[61,64,67,71],b:45,m:[69,73,76,79,71]}
};
var PROGS=[['Cmaj9','Am9','Dm9','G13'],['Fmaj9','Em7','Dm9','G13'],['Cmaj9','A7','Dm9','G13'],['Am9','Dm9','G13','Cmaj9']];
var COMP=[[0,5],[0,3,6],[0,4],[1,5,7],[0,6]];
var M={on:false,timer:0,nextT:0,step:0,bar:-1,prog:0,ci:0,comp:COMP[0],mi:2,clink:0,amb:null,beat:60/74};
function musicBus(c,dest,A){
  A.mE=c.createGain();A.mE.gain.value=1;var lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;lp.Q.value=.4;A.mE.connect(lp);lp.connect(dest);
  A.mB=c.createGain();A.mB.gain.value=1;var lb=c.createBiquadFilter();lb.type='lowpass';lb.frequency.value=800;lb.Q.value=.3;A.mB.connect(lb);lb.connect(dest);
  A.mD=c.createGain();A.mD.gain.value=1;A.mD.connect(dest);
  return A;
}
function epiano(c,d,t,m,dur,v){
  var f=mtof(m);
  oscT(c,d,f,t,dur,'sine',v,0,.012);
  oscT(c,d,f*2.005,t,dur*.6,'sine',v*.28,0,.008);
  oscT(c,d,f*7.1,t,.18,'sine',v*.05,0,.002);
}
function musicStepAt(c,t,S,nb,A){
  var beat=S.beat,s=S.step,i,ch;
  if(s===0){
    S.bar++;
    if(S.bar%4===0){var np;do{np=rnd(PROGS.length);}while(np===S.prog&&PROGS.length>1&&S.bar>0);S.prog=np;}
    S.ci=S.bar%4;S.comp=COMP[rnd(COMP.length)];
  }
  ch=CHORDS[PROGS[S.prog][S.ci]];
  /* Akkorde */
  if(S.comp.indexOf(s)>=0){
    var vel=s===0?.052:.04;
    for(i=0;i<ch.v.length;i++)epiano(c,A.mE,t+i*.018+Math.random()*.008,ch.v[i],s===0?2.1:1.1,vel*(.9+Math.random()*.2));
  }
  /* Bass */
  if(s===0)oscT(c,A.mB,mtof(ch.b),t,.95,'triangle',.2,0,.012);
  if(s===4)oscT(c,A.mB,mtof(ch.b+(rnd(3)?7:0)),t,.7,'triangle',.15,0,.012);
  if(s===7&&rnd(4)===0){var nx=CHORDS[PROGS[S.prog][(S.ci+1)%4]];oscT(c,A.mB,mtof(nx.b-1),t,.3,'triangle',.11,0,.01);}
  /* Besen */
  if(s===0||s===4)oscT(c,A.mD,70,t,.22,'sine',.07,45);
  if(s===2||s===6)noiT(c,A.mD,nb,t,.15,.05,'bandpass',3000,.7,1800);
  noiT(c,A.mD,nb,t,.06,s%2?.016:.01,'highpass',6500,.4);
  /* Melodie */
  if((s===2||s===3||s===5||s===6||s===7)&&S.bar%2===1&&rnd(100)<34){
    var arr=ch.m;S.mi=Math.max(0,Math.min(arr.length-1,S.mi+rnd(3)-1+(rnd(5)===0?rnd(3)-1:0)));var nt=arr[S.mi%arr.length];
    epiano(c,A.mE,t,nt,1.0,.04);epiano(c,A.mE,t+beat*.75,nt,.8,.014);
  }
  /* Knistern + Tassenklirren */
  if(rnd(100)<35)noiT(c,A.mD,nb,t+Math.random()*.1,.006,.008,'highpass',1500,.5);
  if(t-S.clink>11&&rnd(100)<6){S.clink=t;oscT(c,A.mD,3520,t,.18,'sine',.016);oscT(c,A.mD,4699,t+.05,.14,'sine',.011);}
}
function musicTick(){
  if(!M.on||!AC||AC.state!=='running')return;
  var now=AC.currentTime;
  if(M.nextT<now+.02)M.nextT=now+.08;
  while(M.nextT<now+.9){
    musicStepAt(AC,M.nextT,M,NB,AU);
    M.nextT+=(M.step%2===0?.62:.38)*M.beat;M.step=(M.step+1)%8;
  }
}
function ambStart(){
  if(M.amb||!AC)return;
  var s=AC.createBufferSource();s.buffer=NB;s.loop=true;
  var b=AC.createBiquadFilter();b.type='bandpass';b.frequency.value=480;b.Q.value=.45;
  var l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=1100;
  var g=AC.createGain();g.gain.value=0;g.gain.setTargetAtTime(.006,AC.currentTime,1.5);
  s.connect(b);b.connect(l);l.connect(g);g.connect(AU.mD);s.start();M.amb={s:s,g:g};
}
function ambStop(){
  if(!M.amb)return;var a=M.amb;M.amb=null;
  try{a.g.gain.setTargetAtTime(0,AC.currentTime,.3);a.s.stop(AC.currentTime+1.5);}catch(e){}
}
function musicSync(){
  var want=!!AC&&!prefs.mute&&prefs.mu>0;
  if(want&&!M.on){M.on=true;M.nextT=0;ambStart();M.timer=setInterval(musicTick,140);musicTick();}
  else if(!want&&M.on){M.on=false;clearInterval(M.timer);ambStop();}
}
function unlockAudio(){audioOn();}
['pointerdown','keydown','touchend'].forEach(function(ev){document.addEventListener(ev,unlockAudio,{passive:true,capture:true});});
document.addEventListener('visibilitychange',function(){
  if(!AC)return;
  if(document.hidden){try{AC.suspend();}catch(e){}}
  else if(!prefs.mute){try{AC.resume();}catch(e){}}
});

/* ---------- Zustand ---------- */
var KEY='casino-royal-sim-v3',OLD_KEY='casino-royal-sim-v2';
var MINB=5; /* kleinster Mindesteinsatz im ganzen Casino: wer sich den nicht mehr leisten kann, hat verloren */
var state={balance:START,peak:START,hi:START,rounds:0,over:false,tier:0,table:0,ts:0};
var cloud={ref:null,ok:false,t:0},dirty=false;
function clean(s){
  if(!s||typeof s!=='object'||typeof s.balance!=='number'||!isFinite(s.balance))return null;
  function n(v,d){return typeof v==='number'&&isFinite(v)?v:d;}
  var bal=r2(s.balance),tbl=Math.max(0,r2(n(s.table,0))),tier=Math.max(0,Math.min(TIERS.length-1,Math.floor(n(s.tier,0))));
  return {balance:bal,peak:r2(n(s.peak,Math.max(START,bal))),hi:r2(Math.max(n(s.hi,0),bal+tbl,START)),rounds:Math.max(0,Math.floor(n(s.rounds,0))),over:!!s.over,tier:tier,table:tbl,ts:n(s.ts,0)};
}
function put(s){for(var k in s)state[k]=s[k];LIMIT=-TIERS[state.tier];}
try{
  var s0=clean(JSON.parse(localStorage.getItem(KEY)));
  if(s0)put(s0);
  else{var o0=JSON.parse(localStorage.getItem(OLD_KEY));if(o0&&typeof o0.peak==='number'&&isFinite(o0.peak))state.hi=Math.max(START,r2(o0.peak));}
}catch(e){}
function save(){state.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}cloudQueue();}
var balEl=$('#bal'),deltaEl=$('#delta'),hsEl=$('#hs'),tblEl=$('#tbl'),shown=state.balance,twId=0,flashT;
function room(){return r2(state.balance-LIMIT);}
function held(){var t=state.table||0;games.forEach(function(g){if(g.held)t+=g.held()||0;});return r2(t);}
function noteHi(){var w=r2(state.balance+state.table);if(w>state.hi)state.hi=w;}
function tweenTo(v){
  cancelAnimationFrame(twId);var from=shown,t0=performance.now(),dur=reduced?0:700;
  function f(n){var p=dur?Math.min(1,(n-t0)/dur):1,e=1-Math.pow(1-p,3);shown=from+(v-from)*e;balEl.textContent=fmt(p>=1?v:shown);if(p<1)twId=raf(f);else shown=v;}
  twId=raf(f);
}
function showBal(dir){
  tweenTo(state.balance);
  var d=r2(state.balance+state.table-START);
  deltaEl.className=d>0?'up':(d<0?'down':'');
  deltaEl.textContent=d===0?'Startkapital '+fmt(START):(d>0?'+':'')+fmt(d)+' seit Start';
  hsEl.textContent='Rekord '+fmt(state.hi);
  tblEl.hidden=!(state.table>0);if(state.table>0)tblEl.textContent='Am Pokertisch '+fmt(state.table);
  balEl.dataset.neg=state.balance<0?'1':'';
  var dbt=$('#debt');
  if(state.balance<0&&LIMIT<0){dbt.hidden=false;$('#debt-i').style.width=(Math.min(1,state.balance/LIMIT)*100)+'%';$('#debt-t').textContent='Im Minus: '+fmt(-state.balance)+' von '+fmt(-LIMIT)+' Limit';}
  else dbt.hidden=true;
  if(allIn&&!aiT)aiT=setTimeout(aiSync,0);
  if(dir){balEl.className='num '+dir;clearTimeout(flashT);flashT=setTimeout(function(){balEl.className='num';},700);}
}
function addBal(v){
  state.balance=r2(state.balance+v);dirty=true;noteHi();
  if(v<0){sfx.chip();if(allIn)aiSpent=true;}
  showBal(v>0?'up':(v<0?'down':''));save();
}
var toastT;function toast(t){var e=$('#toast');e.textContent=t;e.className='on';clearTimeout(toastT);toastT=setTimeout(function(){e.className='';},1800);}
/* Strikt: Man darf nur setzen, was man hat (Guthaben plus gekaufter Kreditrahmen). */
function afford(a){
  if(pendingOver||state.over)return false;
  a=a||0;
  if(allIn&&a<=0&&chip<=0){toast('Nichts mehr zum Setzen');return false;}
  if(a>room()+0.004){toast(LIMIT<0?'Kreditlimit erreicht':'Nicht genug Guthaben');return false;}
  return true;
}
function settleTable(){
  if(state.table>0){var t=state.table;state.table=0;addBal(t);toast('Pokertisch verlassen: '+fmt(t)+' ausgezahlt');}
}

var resetBtn=$('#reset'),resetT,RESET_LABEL='Kontostand auf '+START+' € zurücksetzen';
var pendingOver=false,overT,chkT;
resetBtn.textContent=RESET_LABEL;
function restart(){
  clearTimeout(overT);clearTimeout(chkT);
  state.balance=START;state.peak=START;state.rounds=0;state.over=false;state.tier=0;state.table=0;LIMIT=-TIERS[0];pendingOver=false;
  save();$('#over').hidden=true;$('.wrap').inert=false;showBal();
  games.forEach(function(g){if(g.reset)g.reset();});
}
resetBtn.addEventListener('click',function(){
  if(resetBtn.dataset.arm==='1'){restart();resetBtn.dataset.arm='';resetBtn.textContent=RESET_LABEL;toast('Neu gestartet mit '+fmt(START));return;}
  resetBtn.dataset.arm='1';resetBtn.textContent='Wirklich zurücksetzen? Nochmal tippen';
  clearTimeout(resetT);resetT=setTimeout(function(){resetBtn.dataset.arm='';resetBtn.textContent=RESET_LABEL;},3500);
});
function showOver(){
  state.over=true;pendingOver=false;save();sfx.over();
  $('#over-s').textContent='Du kannst dir nicht mal mehr den kleinsten Einsatz leisten (ab '+fmt(MINB)+'). Das Casino sperrt dein Konto.';
  var oe=$('#over-end');oe.textContent=fmt(state.balance);oe.className=state.balance<0?'neg':'';
  $('#over-peak').textContent=fmt(state.peak);$('#over-hi').textContent=fmt(state.hi);$('#over-rounds').textContent=state.rounds;
  $('#over-btn').textContent='Neu starten mit '+fmt(START);
  $('#over').hidden=false;$('.wrap').inert=true;
  setTimeout(function(){$('#over-btn').focus();},60);
}
/* Game Over, sobald weder Guthaben plus Kreditrahmen noch Geld am Tisch für den kleinsten Einsatz reichen. */
function playable(){return r2(room()+held())>=MINB-0.004;}
function checkOver(){
  clearTimeout(chkT);
  chkT=setTimeout(function(){
    if(state.over||pendingOver||playable())return;
    pendingOver=true;
    overT=setTimeout(function(){pendingOver=false;if(!state.over&&!playable())showOver();},1600);
  },80);
}
$('#over-btn').addEventListener('click',function(){restart();toast('Neues Spiel mit '+fmt(START));});

/* ---------- Jetons ---------- */
var CHIPS=[
  [1,'#f1eee4','#3a6fb0','#1b1b1b','#3a6fb0'],
  [5,'#c2342a','#fff','#fff','rgba(255,255,255,.92)'],
  [10,'#2563b0','#fff','#fff','rgba(255,255,255,.92)'],
  [25,'#1f8a4c','#fff','#fff','rgba(255,255,255,.92)'],
  [100,'#1d1d1f','#fff','#fff','rgba(255,255,255,.9)'],
  [500,'#7a3b96','#fff','#fff','rgba(255,255,255,.92)'],
  [1000,'#e07a1f','#fff','#fff','rgba(255,255,255,.92)']];
var chip=10,chipListeners=[],allIn=false,prevChip=10,aiT=0,aiSpent=false,aiBtn=null;
var chipBox=$('#chips');
var CNAME={1:'Weiß',5:'Rot',10:'Blau',25:'Grün',100:'Schwarz',500:'Purpur',1000:'Orange'};
function chipVars(el,c){el.style.setProperty('--c',c[1]);el.style.setProperty('--stripe',c[2]);el.style.setProperty('--ink-c',c[3]);el.style.setProperty('--ring',c[4]);}
function chipFor(v){for(var i=CHIPS.length-1;i>=0;i--)if(CHIPS[i][0]<=v)return CHIPS[i];return CHIPS[0];}
function selectChip(v,spin){
  allIn=false;chip=v;if(spin)sfx.click();paintAi();
  $$('.chip',chipBox).forEach(function(x){var on=+x.dataset.v===v;x.setAttribute('aria-pressed',on?'true':'false');if(on&&spin){x.classList.remove('spin');void x.offsetWidth;x.classList.add('spin');}});
  chipListeners.forEach(function(f){f();});
}
CHIPS.forEach(function(c){
  var b=document.createElement('button');b.type='button';b.className='chip';b.dataset.v=c[0];chipVars(b,c);
  b.textContent=c[0];if(c[0]>=1000)b.style.fontSize='11px';
  b.setAttribute('aria-pressed',c[0]===chip?'true':'false');b.setAttribute('aria-label',c[0]+' Euro, '+CNAME[c[0]]);
  b.addEventListener('animationend',function(){b.classList.remove('spin');});
  b.addEventListener('click',function(){selectChip(c[0],true);});
  chipBox.appendChild(b);
});
function onChip(f){chipListeners.push(f);}
/* ALL IN: ein Einsatz mit allem, was verfuegbar ist (Guthaben plus freier Kreditrahmen). Wirkt einmal, danach gilt wieder der vorige Jeton. */
function aiTxt(v){return v%1?fmt(v):Math.round(v).toLocaleString('de-DE')+' €';}
function paintAi(){if(!aiBtn)return;aiBtn.setAttribute('aria-pressed',allIn?'true':'false');aiBtn.lastChild.textContent=allIn?aiTxt(chip):'';}
function aiSync(){
  aiT=0;if(!allIn)return;
  if(aiSpent){aiSpent=false;selectChip(prevChip,false);return;}
  chip=Math.max(0,room());paintAi();chipListeners.forEach(function(f){f();});
}
function selectAllIn(spin){
  if(pendingOver||state.over)return;
  if(room()<=0.004){toast('Nichts mehr zum Setzen');return;}
  if(!allIn)prevChip=chip;
  allIn=true;aiSpent=false;chip=room();if(spin)sfx.click();
  $$('.chip',chipBox).forEach(function(x){x.setAttribute('aria-pressed','false');});
  paintAi();chipListeners.forEach(function(f){f();});
}
aiBtn=document.createElement('button');aiBtn.type='button';aiBtn.className='aibtn';aiBtn.setAttribute('aria-pressed','false');
aiBtn.setAttribute('aria-label','All-in: Guthaben und gesamten freien Kreditrahmen auf einmal setzen');
aiBtn.innerHTML='<b>ALL IN</b><small></small>';
aiBtn.addEventListener('click',function(){if(allIn)selectChip(prevChip,true);else selectAllIn(true);});
chipBox.appendChild(aiBtn);

/* ---------- 3D-Karten ---------- */
var SUITS=['♠','♥','♦','♣'];
function rankLabel(r){return r===11?'B':r===12?'D':r===13?'K':r===14?'A':String(r);}
function deck(){var d=[];for(var s=0;s<4;s++)for(var r=2;r<=14;r++)d.push({r:r,s:s});return shuffle(d);}
/* Spielkarten als SVG: echte Augenbilder, Hofkarten mit Krone, Rückseite mit Gitter. Skaliert in jeder Größe scharf. */
var SUIT_DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>'+
 '<symbol id="su0" viewBox="0 0 100 100"><path d="M50 4C50 4 8 38 8 62c0 14 10 24 23 24 7 0 13-3 16-8-1 9-5 15-12 20h30c-7-5-11-11-12-20 3 5 9 8 16 8 13 0 23-10 23-24C92 38 50 4 50 4z"/></symbol>'+
 '<symbol id="su1" viewBox="0 0 100 100"><path d="M50 94C50 94 6 62 6 33 6 18 17 8 30 8c9 0 16 5 20 13 4-8 11-13 20-13 13 0 24 10 24 25 0 29-44 61-44 61z"/></symbol>'+
 '<symbol id="su2" viewBox="0 0 100 100"><path d="M50 3C56 22 74 40 92 50 74 60 56 78 50 97 44 78 26 60 8 50 26 40 44 22 50 3z"/></symbol>'+
 '<symbol id="su3" viewBox="0 0 100 100"><circle cx="50" cy="29" r="22"/><circle cx="26" cy="60" r="22"/><circle cx="74" cy="60" r="22"/><path d="M50 52c0 20-4 34-13 44h26C54 86 50 72 50 52z"/></symbol>'+
 '<pattern id="cbk" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#8a1912"/><path d="M0 0H9M0 0V9" stroke="#e9d6ab" stroke-opacity=".55" stroke-width=".9"/><circle cx="4.5" cy="4.5" r="1" fill="#e9d6ab" fill-opacity=".5"/></pattern>'+
 '</defs></svg>';
var CRED='#c4262e',CBLK='#18181a';
var PIPL={
  2:[[50,30],[50,110]],3:[[50,30],[50,70],[50,110]],4:[[33,30],[67,30],[33,110],[67,110]],
  5:[[33,30],[67,30],[50,70],[33,110],[67,110]],6:[[33,30],[67,30],[33,70],[67,70],[33,110],[67,110]],
  7:[[33,30],[67,30],[50,50],[33,70],[67,70],[33,110],[67,110]],
  8:[[33,30],[67,30],[50,50],[33,70],[67,70],[50,90],[33,110],[67,110]],
  9:[[33,30],[67,30],[33,56.7],[67,56.7],[50,70],[33,83.3],[67,83.3],[33,110],[67,110]],
  10:[[33,30],[67,30],[50,43.3],[33,56.7],[67,56.7],[33,83.3],[67,83.3],[50,96.7],[33,110],[67,110]]
};
function pipUse(x,y,sz,suit){return '<use href="#su'+suit+'" x="'+(x-sz/2)+'" y="'+(y-sz/2)+'" width="'+sz+'" height="'+sz+'"'+(y>70.5?' transform="rotate(180 '+x+' '+y+')"':'')+'/>';}
function courtArt(r,suit,col){
  var robe=suit===1||suit===2?CRED:'#1d2540',trim='#d9ae45',skin='#f4d3b0',h='';
  /* obere Hälfte, die untere entsteht durch Drehung um 180° */
  h+='<path d="M28 70C29 58 36 52 50 52S71 58 72 70Z" fill="'+robe+'" stroke="#2a1a08" stroke-width=".7"/>';
  h+='<path d="M35 70C36 61 41 56 50 56S64 61 65 70" fill="none" stroke="'+trim+'" stroke-width="1.6"/>';
  h+='<path d="M50 52L44 70M50 52L56 70" stroke="'+trim+'" stroke-width=".9" fill="none"/>';
  h+='<use href="#su'+suit+'" x="30" y="58" width="10" height="10" fill="'+(suit===1||suit===2?'#fff6e0':'#f1d98a')+'"/>';
  if(r===13){ /* König: Bart, Krone mit drei Zacken */
    h+='<path d="M42 45C42 53 46 56 50 56S58 53 58 45C56 49 44 49 42 45Z" fill="#c9c3b5" stroke="#6b5f4a" stroke-width=".5"/>';
    h+='<circle cx="50" cy="44" r="7.6" fill="'+skin+'" stroke="#6b4a2a" stroke-width=".6"/>';
    h+='<path d="M44 42Q50 38 56 42" stroke="#c9c3b5" stroke-width="1.6" fill="none"/>';
    h+='<path d="M41.5 38L42.5 28.5L46.5 33L50 26.5L53.5 33L57.5 28.5L58.5 38Z" fill="'+trim+'" stroke="#7a5514" stroke-width=".7"/>';
    h+='<circle cx="50" cy="29.6" r="1.2" fill="'+CRED+'"/><circle cx="43" cy="31.4" r=".9" fill="'+CRED+'"/><circle cx="57" cy="31.4" r=".9" fill="'+CRED+'"/>';
  }else if(r===12){ /* Dame: langes Haar, Krone mit fünf Zacken */
    h+='<path d="M42 42C38 48 39 58 43 62L46 52ZM58 42C62 48 61 58 57 62L54 52Z" fill="#8a5a2b" stroke="#3a220d" stroke-width=".5"/>';
    h+='<circle cx="50" cy="45" r="7.2" fill="'+skin+'" stroke="#6b4a2a" stroke-width=".6"/>';
    h+='<path d="M43 41C45 36 55 36 57 41C54 39 46 39 43 41Z" fill="#8a5a2b"/>';
    h+='<path d="M42 37.5L42 31L45.5 34.5L47.7 29.5L50 34L52.3 29.5L54.5 34.5L58 31L58 37.5Z" fill="'+trim+'" stroke="#7a5514" stroke-width=".7"/>';
    h+='<circle cx="50" cy="32.4" r="1" fill="'+CRED+'"/>';
  }else{ /* Bube: Samtbarett mit Feder */
    h+='<circle cx="50" cy="45" r="7.4" fill="'+skin+'" stroke="#6b4a2a" stroke-width=".6"/>';
    h+='<path d="M42.5 44C41.5 38 46 33 51 33C56 33 58.5 37 57.5 42C55 38 47 37.5 42.5 44Z" fill="'+robe+'" stroke="#2a1a08" stroke-width=".6"/>';
    h+='<path d="M52 33C58 24 66 24 70 29C64 27 59 30 56 36Z" fill="'+trim+'" stroke="#7a5514" stroke-width=".6"/>';
    h+='<path d="M44 40C46 38 53 38 56 40" stroke="#7a4a1c" stroke-width="1.4" fill="none"/>';
  }
  h+='<circle cx="47.2" cy="45" r=".7" fill="#2a1a08"/><circle cx="52.8" cy="45" r=".7" fill="#2a1a08"/>';
  h+='<path d="M48 48.4Q50 49.6 52 48.4" stroke="#8a4a3a" stroke-width=".6" fill="none"/>';
  return h;
}
function faceHTML(c){
  var r=c.r,su=c.s,col=(su===1||su===2)?CRED:CBLK,lab=rankLabel(r),h='<svg viewBox="0 0 100 140" aria-hidden="true" style="color:'+col+'">';
  h+='<rect x=".5" y=".5" width="99" height="139" rx="6.5" fill="#fdfaf0"/>';
  var idx='<text x="13" y="'+(lab.length>1?21:22)+'" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="'+(lab.length>1?19:23)+'" fill="'+col+'">'+lab+'</text>'+pipUse(13,33,13,su);
  h+='<g fill="'+col+'">'+idx+'</g><g fill="'+col+'" transform="rotate(180 50 70)">'+idx+'</g>';
  if(r>=11&&r<=13){
    h+='<rect x="24" y="25" width="52" height="90" rx="2.5" fill="#fbf1d6" stroke="#b88a2a" stroke-width="1"/><rect x="26.5" y="27.5" width="47" height="85" rx="1.5" fill="none" stroke="#b88a2a" stroke-opacity=".5" stroke-width=".5"/>';
    h+='<path d="M24 70H76" stroke="#b88a2a" stroke-width=".6"/>';
    h+=courtArt(r,su,col)+'<g transform="rotate(180 50 70)">'+courtArt(r,su,col)+'</g>';
  }else if(r===14){
    h+='<g fill="'+col+'">'+pipUse(50,70,46,su)+'</g>';
  }else{
    var P=PIPL[r],k;h+='<g fill="'+col+'">';for(k=0;k<P.length;k++)h+=pipUse(P[k][0],P[k][1],r>=9?20:22,su);h+='</g>';
  }
  return h+'</svg>';
}
var CARD_BACK='<svg viewBox="0 0 100 140" aria-hidden="true"><rect x=".5" y=".5" width="99" height="139" rx="6.5" fill="#f4eedb"/><rect x="5" y="5" width="90" height="130" rx="3" fill="url(#cbk)"/>'+
  '<rect x="5" y="5" width="90" height="130" rx="3" fill="none" stroke="#d9ae45" stroke-width="1.2"/><rect x="9" y="9" width="82" height="122" rx="2" fill="none" stroke="#e9d6ab" stroke-opacity=".7" stroke-width=".6"/>'+
  '<ellipse cx="50" cy="70" rx="22" ry="31" fill="#5e0f0a" stroke="#d9ae45" stroke-width="1.3"/><ellipse cx="50" cy="70" rx="17.5" ry="26.5" fill="none" stroke="#e9d6ab" stroke-opacity=".6" stroke-width=".6"/>'+
  '<path d="M38 66L42 58L46 63L50 55L54 63L58 58L62 66Z" fill="#d9ae45"/><text x="50" y="82" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="13" fill="#f0cd6e" letter-spacing="1">CR</text></svg>';
function isRed(c){return c.s===1||c.s===2;}
function cardEl(c,down,delay){
  var d=document.createElement('div');
  d.className='card3 deal'+(isRed(c)?' red':'')+(down?' down':'');
  d.style.setProperty('--d',(delay||0)+'ms');d.style.setProperty('--rot',(Math.random()*5-2.5).toFixed(2)+'deg');d.dataset.k=c.r+'-'+c.s;
  d.innerHTML='<div class="in"><div class="face front">'+faceHTML(c)+'</div><div class="face back">'+CARD_BACK+'</div></div><i class="hold-tag">HALTEN</i>';
  d.addEventListener('animationend',function(){d.classList.remove('deal');});
  return d;
}
/* Jetonstapel: Betrag wird in echte Jetons zerlegt (größte unten), die oberste Marke zeigt die Summe. */
var DEN=[1000,500,100,25,10,5,1];
function stackOf(v){
  var out=[],rest=Math.round(v*100)/100,i;
  for(i=0;i<DEN.length;i++){var d=DEN[i];while(rest>=d-1e-9&&out.length<60){out.push(d);rest=Math.round((rest-d)*100)/100;}}
  if(rest>.004)out.push(Math.max(1,rest));
  return out;
}
function fillStk(s,v){
  if(!v){s.hidden=true;s.innerHTML='';return;}
  var st=stackOf(v),n=Math.min(5,st.length),h='',i,txt=(v%1?v.toFixed(2):String(v)),fs=txt.length>=5?6.6:(txt.length===4?7.6:(txt.length===3?8.6:10));
  s.hidden=false;
  for(i=0;i<n;i++){
    var c=chipFor(st[i]);
    h+='<b class="cp" style="--c:'+c[1]+';--stripe:'+c[2]+';--ink-c:'+c[3]+';--ring:'+c[4]+';--i:'+i+(i===n-1?';font-size:'+fs+'px':'')+'">'+(i===n-1?txt:'')+'</b>';
  }
  s.innerHTML=h;s.dataset.n=n;
}

document.body.insertAdjacentHTML('afterbegin',SUIT_DEFS);
/* Gleicht eine Kartenreihe mit dem Datenstand ab: neue Karten fliegen ein, verdeckte Karten drehen sich um. */
function syncHand(box,cards,hiddenFn,offset){
  while(box.children.length>cards.length)box.removeChild(box.lastChild);
  var fresh=0;
  for(var i=0;i<cards.length;i++){
    var c=cards[i],hid=hiddenFn?!!hiddenFn(i):false,k=c.r+'-'+c.s,el=box.children[i];
    if(el&&el.dataset.k!==k){box.removeChild(el);el=null;}
    if(!el){var dly=(offset||0)+fresh*170;el=cardEl(c,hid,dly);sfx.card(dly);fresh++;box.insertBefore(el,box.children[i]||null);}
    else if(el.classList.contains('down')!==hid){
      sfx.flip(hid?0:i*130);
      el.firstChild.style.transitionDelay=(hid?0:i*130)+'ms';
      el.classList.toggle('down',hid);
    }
  }
}
function swapFace(el,c){
  el.querySelector('.front').innerHTML=faceHTML(c);el.classList.toggle('red',isRed(c));el.dataset.k=c.r+'-'+c.s;
}

/* ---------- 3D-Würfel ---------- */
var PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
var TGT={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],2:[-90,0],5:[90,0]};
function Die(){
  var w=document.createElement('div');w.className='die3';
  var h='<div class="cube">';
  for(var v=1;v<=6;v++){h+='<div class="f f'+v+'">';for(var i=0;i<9;i++)h+='<i'+(PIPS[v].indexOf(i)>=0?' class="on"':'')+'></i>';h+='</div>';}
  h+='</div><div class="sh"></div>';
  w.innerHTML=h;this.el=w;this.cube=w.firstChild;this.sh=w.lastChild;this.rx=0;this.ry=0;this.set(1+rnd(6));
}
Die.prototype.apply=function(){this.cube.style.transform='rotateX(-24deg) rotateY(-32deg) rotateX('+this.rx+'deg) rotateY('+this.ry+'deg)';};
Die.prototype.set=function(v){this.cube.style.transition='none';this.rx=TGT[v][0];this.ry=TGT[v][1];this.apply();void this.cube.offsetWidth;this.cube.style.transition='';};
Die.prototype.roll=function(v,delay){
  var t=TGT[v],dur=reduced?150:1500+rnd(300);delay=reduced?0:(delay||0);sfx.dice(dur,delay);
  this.rx=t[0]+360*(Math.ceil(this.rx/360)+2+rnd(2));
  this.ry=t[1]+360*(Math.ceil(this.ry/360)+2+rnd(2));
  this.cube.style.transition='transform '+dur+'ms cubic-bezier(.15,.7,.2,1) '+delay+'ms';
  this.apply();
  if(!reduced&&this.el.animate){
    this.el.animate([
      {transform:'translateY(0) scale(1)',easing:'cubic-bezier(.2,.7,.3,1)'},
      {transform:'translateY(-58px) scale(1.2)',offset:.36,easing:'cubic-bezier(.6,0,.9,.5)'},
      {transform:'translateY(0) scale(1)',offset:.68,easing:'cubic-bezier(.2,.7,.3,1)'},
      {transform:'translateY(-12px) scale(1.04)',offset:.82,easing:'cubic-bezier(.6,0,.9,.5)'},
      {transform:'translateY(0) scale(1)'}
    ],{duration:dur,delay:delay});
    this.sh.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.55)',opacity:.45,offset:.36},{transform:'scale(1)',opacity:1,offset:.68},{transform:'scale(.9)',opacity:.8,offset:.82},{transform:'scale(1)',opacity:1}],{duration:dur,delay:delay});
  }
  return sleep(dur+delay+40);
};

function setMsg(el,t,cls){
  el.textContent=t;el.className='msg'+(cls?' '+cls:'');void el.offsetWidth;el.classList.add('pop');
}
function netMsg(el,net,txt,quiet){
  state.rounds++;save();checkOver();if(!quiet)sfx.res(net);
  var p=(txt?txt+' ':'');
  if(net>0)setMsg(el,p+'Gewinn: +'+fmt(net),'win');
  else if(net<0)setMsg(el,p+'Verlust: '+fmt(net).replace('-','−'),'lose');
  else setMsg(el,p+'Einsatz zurück (Push).','push');
}
function sum(o){var t=0;for(var k in o)t+=o[k];return r2(t);}
function thickLayers(tilt,color,n){
  for(var k=1;k<=n;k++){var d=document.createElement('div');d.className='th-layer';d.style.setProperty('--k',k);d.style.setProperty('--lc',color);tilt.insertBefore(d,tilt.firstChild);}
}

/* ---------- Prozedurale Texturen ----------
   Alle Oberflaechen (Filz, Holz, Messing, Leder, Teppich, Papier) werden einmal beim Start aus Zufallszahlen gezeichnet und als kleine, nahtlos
   kachelnde Bilder an das Stylesheet gereicht. Danach kostet jede Flaeche nur noch einen gecachten Hintergrund, es laufen keine Filter. */
(function(){
  function mkRng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
  function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  function wrap(g,S,x,y,m,fn){for(var ox=-1;ox<=1;ox++)for(var oy=-1;oy<=1;oy++){var X=x+ox*S[0],Y=y+oy*S[1];if(X<-m||X>S[0]+m||Y<-m||Y>S[1]+m)continue;fn(X,Y);}}
  function lerp(a,b,t){return a+(b-a)*t;}
  function mix(c1,c2,t){return [lerp(c1[0],c2[0],t),lerp(c1[1],c2[1],t),lerp(c1[2],c2[2],t)];}

  /* Filz: feine Faserstriche und Koernung, mit leichtem Gruenstich in den hellen Fasern */
  function felt(){
    var S=144,c=cv(S,S),g=c.getContext('2d'),r=mkRng(11),id=g.createImageData(S,S),d=id.data,i,k;
    for(i=0;i<S*S;i++){k=i*4;
      if(r()<.5){d[k]=d[k+1]=d[k+2]=0;d[k+3]=Math.floor(r()*30);}
      else{d[k]=200;d[k+1]=255;d[k+2]=220;d[k+3]=Math.floor(r()*15);}
    }
    g.putImageData(id,0,0);g.lineCap='round';
    for(var n=0;n<1100;n++){
      var x=r()*S,y=r()*S,a=r()*6.2832,l=2+r()*6,dark=r()<.55,w=.5+r()*.6,cs=dark?'rgba(0,0,0,'+(.05+r()*.09)+')':'rgba(190,255,215,'+(.035+r()*.07)+')',dx=Math.cos(a)*l,dy=Math.sin(a)*l;
      g.strokeStyle=cs;g.lineWidth=w;
      wrap(g,[S,S],x,y,9,function(X,Y){g.beginPath();g.moveTo(X,Y);g.lineTo(X+dx,Y+dy);g.stroke();});
    }
    return c;
  }
  /* Holz: gewellte Maserung mit Jahresringen und Poren, nahtlos in beiden Richtungen (ganzzahlige Wellen).
     Wird in Zeilenbaendern von ca. 8 ms gerechnet, damit auch das doppelt aufgeloeste Bild den Start nicht blockiert. */
  function wood(Z){
    Z=Z||1;var W=384*Z,H=128*Z,c=cv(W,H),g=c.getContext('2d'),r=mkRng(5),id=g.createImageData(W,H),d=id.data,TWO=6.2832,ph=[],am=[],ks=[1,2,3,5,7,11,17],q,y=0;
    for(q=0;q<ks.length;q++){ph.push(r()*TWO);am.push((q<3?1:.55)/(1+q*.35)*(.6+r()*.7));}
    var rowN=[],u3=1.6*Z,yy;for(yy=0;yy<H;yy++)rowN.push(r());
    var dark=[44,24,11],mid=[104,63,31],lite=[156,100,52];
    function run(budget){
      var t0=performance.now(),x;
      for(;y<H;y++){
        if(performance.now()-t0>budget)return false;
        for(x=0;x<W;x++){
          var u=x/W*TWO,v=y/H*TWO,warp=Math.sin(u+ph[0]+Math.sin(v*2+ph[1])*1.1)*.045+Math.sin(u*2+ph[2])*.02,s=0,t;
          for(q=0;q<ks.length;q++)s+=am[q]*Math.sin(ks[q]*(v+warp*TWO)+ph[q]);
          s=s/2.4;                                             /* ca. -1..1 */
          var fine=(rowN[(y+Math.floor(Math.sin(u*3+ph[3])*u3)+H)%H]-.5)*.5;
          t=Math.max(0,Math.min(1,.5+s*.5+fine));
          var col=t<.5?mix(dark,mid,t*2):mix(mid,lite,(t-.5)*2),k=(y*W+x)*4,n=(r()-.5)*8;
          d[k]=col[0]+n;d[k+1]=col[1]+n*.8;d[k+2]=col[2]+n*.6;d[k+3]=255;
        }
      }
      g.putImageData(id,0,0);
      for(var p=0;p<150*Z;p++){
        var px=r()*W,py=r()*H,len=(4+r()*13)*Z;g.fillStyle='rgba(20,9,3,'+(.10+r()*.22)+')';
        wrap(g,[W,H],px,py,16*Z,function(X,Y){g.beginPath();g.ellipse(X,Y,len,(.55+r()*.5)*Z,0,0,TWO);g.fill();});
      }
      return true;
    }
    return {c:c,run:run};
  }
  /* Messing: gebuerstete Laengsstreifen in Goldtoenen */
  function brass(Z){
    Z=Z||1;var W=160*Z,H=48*Z,c=cv(W,H),g=c.getContext('2d'),r=mkRng(23),id=g.createImageData(W,H),d=id.data,x,y,rows=[];
    for(y=0;y<H;y++)rows.push((r()-.5));
    for(y=0;y<H;y++){
      var base=mix([255,232,150],[196,150,60],Math.abs(Math.sin(y/H*3.1416))*.8+.1);
      for(x=0;x<W;x++){var k=(y*W+x)*4,n=(r()-.5)*14+rows[y]*26;d[k]=base[0]+n;d[k+1]=base[1]+n*.9;d[k+2]=base[2]+n*.6;d[k+3]=255;}
    }
    g.putImageData(id,0,0);return c;
  }
  /* Leder: genarbte Noppen, links oben hell, rechts unten dunkel */
  function leather(Z){
    Z=Z||1;var S=96,c=cv(S*Z,S*Z),g=c.getContext('2d'),r=mkRng(37),n;g.scale(Z,Z);
    for(n=0;n<560;n++){
      var x=r()*S,y=r()*S,rad=1.4+r()*1.5;
      wrap(g,[S,S],x,y,4,function(X,Y){
        var gr=g.createRadialGradient(X-rad*.3,Y-rad*.35,0,X,Y,rad);
        gr.addColorStop(0,'rgba(255,235,220,.11)');gr.addColorStop(.55,'rgba(255,235,220,0)');gr.addColorStop(1,'rgba(0,0,0,.24)');
        g.fillStyle=gr;g.beginPath();g.arc(X,Y,rad,0,6.2832);g.fill();
      });
    }
    return c;
  }
  /* Teppich: dunkles Rautenmuster mit kleinen Bluetenpunkten und Faserrauschen, deckend */
  function carpet(Z){
    Z=Z||1;var S=120,c=cv(S*Z,S*Z),g=c.getContext('2d'),r=mkRng(53),i;g.scale(Z,Z);
    g.fillStyle='#08130f';g.fillRect(0,0,S,S);
    g.strokeStyle='rgba(226,187,92,.075)';g.lineWidth=1.2;
    [-S,0,S].forEach(function(o){
      g.beginPath();g.moveTo(o,0);g.lineTo(o+S,S);g.moveTo(o,S);g.lineTo(o+S,0);g.stroke();
    });
    g.beginPath();g.moveTo(S/2,0);g.lineTo(S,S/2);g.lineTo(S/2,S);g.lineTo(0,S/2);g.closePath();g.strokeStyle='rgba(226,187,92,.05)';g.stroke();
    g.fillStyle='rgba(226,187,92,.09)';
    [[0,0],[S,0],[0,S],[S,S],[S/2,S/2]].forEach(function(p){g.beginPath();g.arc(p[0],p[1],3.2,0,6.2832);g.fill();g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.arc(p[0],p[1],1.2,0,6.2832);g.fill();g.fillStyle='rgba(226,187,92,.09)';});
    var N=S*Z,id=g.getImageData(0,0,N,N),d=id.data;
    for(i=0;i<N*N;i++){var k=i*4,n=(r()-.5)*16;d[k]+=n*.6;d[k+1]+=n;d[k+2]+=n*.8;}
    g.putImageData(id,0,0);return c;
  }
  /* Papier: warme Fasern und Koernung fuer Spielkarten und Wuerfel */
  function paper(){
    var S=96,c=cv(S,S),g=c.getContext('2d'),r=mkRng(71),id=g.createImageData(S,S),d=id.data,i,k;
    for(i=0;i<S*S;i++){k=i*4;
      if(r()<.5){d[k]=90;d[k+1]=70;d[k+2]=40;d[k+3]=Math.floor(r()*14);}else{d[k]=255;d[k+1]=255;d[k+2]=255;d[k+3]=Math.floor(r()*18);}
    }
    g.putImageData(id,0,0);g.lineCap='round';
    for(var n=0;n<140;n++){
      var x=r()*S,y=r()*S,a=r()*6.2832,l=3+r()*9,dx=Math.cos(a)*l,dy=Math.sin(a)*l;g.strokeStyle='rgba(120,90,50,'+(.04+r()*.05)+')';g.lineWidth=.6;
      wrap(g,[S,S],x,y,12,function(X,Y){g.beginPath();g.moveTo(X,Y);g.lineTo(X+dx,Y+dy);g.stroke();});
    }
    return c;
  }
  function url(c,z){var u='';try{u=c.toDataURL('image/webp',.82);if(u.indexOf('data:image/webp')!==0)u=c.toDataURL('image/png');}catch(e){u=c.toDataURL();}
    return z>1?'image-set(url("'+u+'") '+z+'x)':'url("'+u+'")';}
  /* Erst die kleinen Texturen, dann Messing und Holz in kleinen Tasks. Strukturtexturen (Holz, Messing, Leder, Teppich) werden auf Retina-Bildschirmen
     doppelt aufgeloest und per image-set() auf die gleiche CSS-Groesse gebracht; Filz und Papier sind feines Rauschen und bleiben 1x. */
  try{
    var st=document.documentElement.style,ok=false,ms=0,i=0,job=null,Z;
    try{ok=window.CSS&&window.CSS.supports('background-image','image-set(url("data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAACAA==") 2x)');}catch(e){}
    Z=ok&&(window.devicePixelRatio||1)>=1.5?2:1;
    var T=[['felt',function(){return felt();},1],['paper',function(){return paper();},1],['leather',function(){return leather(Z);},Z],['carpet',function(){return carpet(Z);},Z],['brass',function(){return brass(Z);},Z],['wood',null,Z]];
    (function tick(){
      var t0=performance.now(),e=T[i],done=true;
      try{
        if(e[1])st.setProperty('--tx-'+e[0],url(e[1](),e[2]));
        else{job=job||wood(Z);if(job.run(8))st.setProperty('--tx-wood',url(job.c,Z));else done=false;}
      }catch(er){}
      ms+=performance.now()-t0;window.__texMs=Math.round(ms);
      if(done)i++;
      if(i<T.length)setTimeout(tick,i<3?0:4);else document.documentElement.classList.add('tx');
    })();
  }catch(e){}
})();

/* Bildschärfe: Szenen werden mit mindestens doppelter Auflösung gezeichnet (auf Bildschirmen mit hoher Dichte bis 3x),
   begrenzt durch ein Pixelbudget, damit Handys nicht ins Stocken geraten. */
function gfxPR(w,h){
  var d=window.devicePixelRatio||1,pr=Math.min(3,Math.max(2,d));
  if(w&&h){var mp=w*h*pr*pr,B=6.2e6;if(mp>B)pr=Math.max(1.5,Math.sqrt(B/(w*h)));}
  return pr;
}

/* ===== Roulette-Kessel: gerenderte 3D-Szene (Canvas, schräge Draufsicht aus ca. 40° Höhe) =====
   Weltkoordinaten: x nach rechts, y nach hinten, z nach oben, Kessel-Außenradius ca. 104 Einheiten.
   Statische Teile (Gehäuse, Rand, Ballbahn) werden einmal gezeichnet, der Rotor ist eine drehbare Textur,
   Stege, Turm, Kugel und Schatten werden pro Bild neu berechnet. */
function shadeCol(hex,a){
  var n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;
  function f(v){return Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a)));}
  return 'rgb('+f(r)+','+f(g)+','+f(b)+')';
}
function RouletteScene(host,ORDER,RED){
  var cv=document.createElement('canvas');cv.className='rl-cv';cv.setAttribute('aria-hidden','true');host.appendChild(cv);
  var ctx=cv.getContext('2d');
  var E=0.70,SE=Math.sin(E),CE=Math.cos(E),WU=240,HU=166,CX=120,CY=91,TAU=Math.PI*2,SEG=360/37;
  var s=1,dpr=1,stat=null,rot=null,over=null,rotS=1,last={w:0,ball:null};
  var PROF=[[104,24],[100,24],[90,24],[89,22.6],[74,13],[72,11],[63,9.6],[52,8.6],[36,12],[10,34]];
  function zs(r){
    for(var i=1;i<PROF.length;i++){var a=PROF[i-1],b=PROF[i];if(r<=a[0]&&r>=b[0]){var u=(a[0]-r)/(a[0]-b[0]);return a[1]+(b[1]-a[1])*u;}}
    return r>104?24:34;
  }
  function X(x){return (CX+x)*s;}
  function Y(y,z){return (CY-(y*SE+z*CE))*s;}
  function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  function el(g,rho,z){g.ellipse(X(0),Y(0,z),rho*s,rho*SE*s,0,0,TAU);}
  function rnd1(){return Math.random();}
  function lg(g,x0,y0,x1,y1,st){var q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(function(p){q.addColorStop(p[0],p[1]);});return q;}

  function buildStatic(){
    var c=mk(cv.width,cv.height),g=c.getContext('2d'),i,k;
    /* Bodenschatten */
    g.save();g.translate(X(8),Y(-6,0));g.scale(1,SE);
    var gs=g.createRadialGradient(0,0,58*s,0,0,116*s);gs.addColorStop(0,'rgba(0,0,0,.7)');gs.addColorStop(.55,'rgba(0,0,0,.42)');gs.addColorStop(.85,'rgba(0,0,0,.1)');gs.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=gs;g.beginPath();g.arc(0,0,116*s,0,TAU);g.fill();g.restore();
    /* Gehäuse (Zylinderwand vorn) */
    g.save();
    g.beginPath();g.moveTo(X(-104),Y(0,0));g.ellipse(X(0),Y(0,0),104*s,104*SE*s,0,Math.PI,0,true);g.lineTo(X(104),Y(0,24));g.ellipse(X(0),Y(0,24),104*s,104*SE*s,0,0,Math.PI,false);g.closePath();
    g.fillStyle=lg(g,X(-104),0,X(104),0,[[0,'#24120a'],[.1,'#5b2f16'],[.24,'#93592b'],[.34,'#b0723a'],[.5,'#6a3a1b'],[.78,'#35190c'],[1,'#150a04']]);g.fill();
    g.clip();
    for(k=0;k<170;k++){var gx=X(-104+rnd1()*208);g.strokeStyle=rnd1()<.6?'rgba(0,0,0,'+(.05+rnd1()*.12)+')':'rgba(255,205,150,'+(.03+rnd1()*.06)+')';g.lineWidth=(.25+rnd1()*.5)*s;g.beginPath();g.moveTo(gx,Y(0,26));g.bezierCurveTo(gx+rnd1()*3*s,Y(0,16),gx-rnd1()*3*s,Y(0,8),gx+(rnd1()-.5)*3*s,Y(-104,0)+8*s);g.stroke();}
    g.fillStyle=lg(g,0,Y(0,24),0,Y(-104,0)+4*s,[[0,'rgba(255,230,190,.16)'],[.18,'rgba(0,0,0,0)'],[.7,'rgba(0,0,0,.1)'],[1,'rgba(0,0,0,.5)']]);g.fillRect(0,0,cv.width,cv.height);
    g.restore();
    /* Messingband am Gehäuse */
    [[11,'#6e4f14',1.9],[11.5,'#f3d889',.7]].forEach(function(b){g.beginPath();g.ellipse(X(0),Y(0,b[0]),104*s,104*SE*s,0,0,Math.PI,false);g.strokeStyle=b[1];g.lineWidth=b[2]*s;g.stroke();});
    /* Oberer Rand (Lack, z=24) */
    g.beginPath();el(g,104,24);
    g.fillStyle=lg(g,X(-90),Y(60,24),X(90),Y(-70,24),[[0,'#9a5e30'],[.35,'#6b3a1b'],[.7,'#44220f'],[1,'#2a1409']]);g.fill();
    g.save();g.beginPath();el(g,104,24);g.clip();
    for(k=0;k<34;k++){var rr=91+k*.38;g.beginPath();el(g,rr+rnd1()*.2,24);g.strokeStyle=rnd1()<.55?'rgba(0,0,0,'+(.06+rnd1()*.1)+')':'rgba(255,205,150,'+(.03+rnd1()*.06)+')';g.lineWidth=(.18+rnd1()*.3)*s;g.stroke();}
    g.restore();
    g.beginPath();el(g,103.4,24);g.strokeStyle='rgba(255,226,180,.38)';g.lineWidth=.7*s;g.stroke();
    /* Messingring innen am Rand */
    g.beginPath();el(g,90,24);g.strokeStyle=lg(g,X(-90),Y(60,24),X(90),Y(-60,24),[[0,'#fff1bd'],[.3,'#d9a83a'],[.6,'#8a6118'],[1,'#e3bd5a']]);g.lineWidth=1.9*s;g.stroke();
    g.beginPath();el(g,88.8,24);g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=.9*s;g.stroke();
    /* Innenraum: Ballbahn und Absätze */
    g.save();g.beginPath();el(g,89,22.6);g.clip();
    g.beginPath();el(g,89,22.6);g.fillStyle='#8e5a30';g.fill();
    for(k=0;k<=16;k++){
      var rho=89-k*(15/16),z=zs(rho),t=k/16;
      g.beginPath();el(g,rho,z);
      g.fillStyle=lg(g,X(-rho),Y(rho,z),X(rho),Y(-rho,z),[[0,shadeCol('#c58a52',-.35*t)],[.5,shadeCol('#8e5a30',-.4*t)],[1,shadeCol('#4d2a14',-.5*t)]]);g.fill();
    }
    /* Kante zur Ablage */
    g.beginPath();el(g,74,13);g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=1.2*s;g.stroke();
    g.beginPath();el(g,73,12);g.fillStyle='#24130a';g.fill();
    g.beginPath();el(g,72.6,11);g.fillStyle='#0d0603';g.fill();
    /* Lackspiegelung auf der Bahn */
    g.beginPath();g.ellipse(X(0),Y(0,18),84*s,84*SE*s,0,Math.PI*1.08,Math.PI*1.62,false);
    g.strokeStyle=lg(g,X(-80),0,X(10),0,[[0,'rgba(255,240,215,0)'],[.5,'rgba(255,240,215,.34)'],[1,'rgba(255,240,215,0)']]);g.lineWidth=2.4*s;g.lineCap='round';g.stroke();
    /* Umlenker (acht Messingrauten) */
    for(i=0;i<8;i++){
      var a=(i*45+22.5)*Math.PI/180,rx=82*Math.sin(a),ry=82*Math.cos(a),zz=zs(82),px=X(rx),py=Y(ry,zz);
      g.beginPath();g.ellipse(px,py+.4*s,2.5*s,1.5*s,0,0,TAU);g.fillStyle='rgba(0,0,0,.45)';g.fill();
      g.beginPath();g.moveTo(px-2.6*s,py);g.lineTo(px,py-5.2*s);g.lineTo(px+2.6*s,py);g.lineTo(px,py+1.5*s);g.closePath();
      g.fillStyle=lg(g,px-2.6*s,py,px+2.6*s,py,[[0,'#fff0b8'],[.5,'#d6a83d'],[1,'#7a5514']]);g.fill();
    }
    g.restore();
    stat=c;
  }

  function buildOver(){
    var c=mk(cv.width,cv.height),g=c.getContext('2d');
    g.lineCap='round';
    g.beginPath();g.ellipse(X(0),Y(0,24),96*s,96*SE*s,0,Math.PI*1.05,Math.PI*1.55,false);
    g.strokeStyle=lg(g,X(-90),0,X(-10),0,[[0,'rgba(255,238,210,0)'],[.5,'rgba(255,238,210,.5)'],[1,'rgba(255,238,210,0)']]);g.lineWidth=2.6*s;g.stroke();
    g.beginPath();g.ellipse(X(0),Y(0,24),101*s,101*SE*s,0,Math.PI*1.12,Math.PI*1.4,false);
    g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1.1*s;g.stroke();
    var q=g.createRadialGradient(X(-38),Y(40,24),0,X(-38),Y(40,24),95*s);q.addColorStop(0,'rgba(255,244,225,.15)');q.addColorStop(1,'rgba(255,244,225,0)');
    g.fillStyle=q;g.beginPath();g.ellipse(X(0),Y(0,18),100*s,100*SE*s,0,0,TAU);g.fill();
    over=c;
  }

  function buildRotor(){
    rotS=s*1.2;
    var R=74,sz=Math.ceil(2*R*rotS),c=mk(sz,sz),g=c.getContext('2d'),i,k;
    g.translate(sz/2,sz/2);g.scale(rotS,rotS);
    var seg=TAU/37,CR='#bd2a20',CB='#15181a',CG='#12803f';
    function ang(j){return -Math.PI/2+j*seg;}
    /* Flansch */
    g.beginPath();g.arc(0,0,74,0,TAU);g.fillStyle='#0e0804';g.fill();
    for(i=0;i<37;i++){
      var n=ORDER[i],col=n===0?CG:(RED[n]?CR:CB),a0=ang(i),a1=a0+seg,am=(a0+a1)/2;
      /* Zahlenring */
      g.beginPath();g.arc(0,0,72.2,a0,a1);g.arc(0,0,63,a1,a0,true);g.closePath();
      var rg=g.createRadialGradient(0,0,63,0,0,72.2);rg.addColorStop(0,shadeCol(col,-.35));rg.addColorStop(.55,col);rg.addColorStop(1,shadeCol(col,.14));g.fillStyle=rg;g.fill();
      /* Tasche mit Mulde */
      g.beginPath();g.arc(0,0,63,a0,a1);g.arc(0,0,52,a1,a0,true);g.closePath();
      var p0x=Math.cos(a0)*57.5,p0y=Math.sin(a0)*57.5,p1x=Math.cos(a1)*57.5,p1y=Math.sin(a1)*57.5;
      var tg=g.createLinearGradient(p0x,p0y,p1x,p1y);tg.addColorStop(0,shadeCol(col,-.62));tg.addColorStop(.22,shadeCol(col,-.2));tg.addColorStop(.5,shadeCol(col,.1));tg.addColorStop(.78,shadeCol(col,-.2));tg.addColorStop(1,shadeCol(col,-.62));
      g.fillStyle=tg;g.fill();
      g.save();g.clip();
      var vg=g.createRadialGradient(0,0,52,0,0,63);vg.addColorStop(0,'rgba(0,0,0,.42)');vg.addColorStop(.5,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.2)');g.fillStyle=vg;g.fillRect(-80,-80,160,160);
      g.restore();
      /* Zahl (Oberkante zur Kesselmitte) */
      g.save();g.translate(Math.cos(am)*67.6,Math.sin(am)*67.6);g.rotate(am-Math.PI/2);
      g.fillStyle='#f6f0dc';g.font='700 6.7px Inter,Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=.6*rotS;g.fillText(String(n),0,.3);g.restore();
    }
    /* Stege (flach, die Höhe kommt pro Bild dazu) */
    for(i=0;i<37;i++){
      var a=ang(i);g.beginPath();g.moveTo(Math.cos(a)*52,Math.sin(a)*52);g.lineTo(Math.cos(a)*72.2,Math.sin(a)*72.2);
      g.strokeStyle='#e8c565';g.lineWidth=.8;g.stroke();
    }
    /* Messingringe */
    [[72.2,1.1],[63,.9],[52,1.3]].forEach(function(r){g.beginPath();g.arc(0,0,r[0],0,TAU);g.strokeStyle=lg(g,-r[0],-r[0],r[0],r[0],[[0,'#fff1bd'],[.4,'#d6a73c'],[.7,'#8a6118'],[1,'#f0cd6e']]);g.lineWidth=r[1];g.stroke();});
    /* Wheel Head */
    var hg=g.createRadialGradient(-10,-12,6,0,0,52);hg.addColorStop(0,'#74401d');hg.addColorStop(.55,'#43230f');hg.addColorStop(1,'#1c0d05');
    g.beginPath();g.arc(0,0,51.4,0,TAU);g.fillStyle=hg;g.fill();
    for(k=0;k<48;k++){var ar=k*TAU/48,r0=k%2?40:34,r1=k%2?48:49;g.beginPath();g.moveTo(Math.cos(ar)*r0,Math.sin(ar)*r0);g.lineTo(Math.cos(ar)*r1,Math.sin(ar)*r1);g.strokeStyle=k%2?'rgba(226,189,90,.35)':'rgba(226,189,90,.62)';g.lineWidth=.45;g.stroke();}
    for(k=0;k<8;k++){var d=k*TAU/8+TAU/16,px=Math.cos(d)*43,py=Math.sin(d)*43;g.beginPath();g.moveTo(px,py-3.2);g.lineTo(px+2.2,py);g.lineTo(px,py+3.2);g.lineTo(px-2.2,py);g.closePath();g.fillStyle='#d9ae45';g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.3;g.stroke();}
    g.beginPath();g.arc(0,0,44.5,0,TAU);g.strokeStyle='rgba(226,189,90,.5)';g.lineWidth=.5;g.stroke();
    rot=c;
  }

  function resize(){
    var w=Math.max(200,Math.min(host.clientWidth||340,880));
    var h=w*HU/WU;dpr=gfxPR(w,h);
    cv.style.width=w+'px';cv.style.height=h+'px';cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
    s=cv.width/WU;
    buildStatic();buildOver();buildRotor();
    draw(last.w,last.ball);
  }

  function ballAt(b){
    var r=3.3,rho=b.rho,a=b.ang*Math.PI/180,x=rho*Math.sin(a),y=rho*Math.cos(a),h=b.h||0,zsf=zs(rho)+(rho<64?-.6:0);
    var al=Math.max(.1,.5*(1-h/14));
    ctx.save();ctx.translate(X(x+1.3+h*.18),Y(y+.7+h*.12,zsf));ctx.scale(1,SE);
    var sg=ctx.createRadialGradient(0,0,0,0,0,r*1.35*s);sg.addColorStop(0,'rgba(0,0,0,'+al+')');sg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=sg;ctx.beginPath();ctx.arc(0,0,r*1.35*s,0,TAU);ctx.fill();ctx.restore();
    var px=X(x),py=Y(y,zsf+r+h),rr=r*s;
    var bg=ctx.createRadialGradient(px-rr*.36,py-rr*.4,rr*.05,px,py,rr);
    bg.addColorStop(0,'#ffffff');bg.addColorStop(.28,'#f6f5ef');bg.addColorStop(.72,'#c7c6bd');bg.addColorStop(1,'#77766f');
    ctx.beginPath();ctx.arc(px,py,rr,0,TAU);ctx.fillStyle=bg;ctx.fill();
    ctx.lineWidth=.35*s;ctx.strokeStyle='rgba(0,0,0,.28)';ctx.stroke();
    ctx.beginPath();ctx.ellipse(px-rr*.34,py-rr*.4,rr*.2,rr*.13,-.6,0,TAU);ctx.fillStyle='rgba(255,255,255,.95)';ctx.fill();
  }

  function turret(Wd,front){
    var k,u;
    var L=[],Rr=[];
    for(k=0;k<=10;k++){u=k/10;var r=8+25*Math.pow(1-u,2.1),z=12+27*Math.pow(u,.78);L.push([X(-r),Y(0,z)]);Rr.push([X(r),Y(0,z)]);}
    /* Schatten am Fuß */
    ctx.save();ctx.translate(X(0),Y(0,12));ctx.scale(1,SE);
    var sg=ctx.createRadialGradient(0,0,30*s,0,0,48*s);sg.addColorStop(0,'rgba(0,0,0,.5)');sg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(0,0,48*s,0,TAU);ctx.fill();ctx.restore();
    /* Korpus */
    ctx.beginPath();ctx.moveTo(L[0][0],L[0][1]);for(k=1;k<=10;k++)ctx.lineTo(L[k][0],L[k][1]);
    ctx.ellipse(X(0),Y(0,39),8*s,8*SE*s,0,Math.PI,TAU,false);
    for(k=10;k>=0;k--)ctx.lineTo(Rr[k][0],Rr[k][1]);
    ctx.ellipse(X(0),Y(0,12),33*s,33*SE*s,0,0,Math.PI,false);ctx.closePath();
    ctx.fillStyle=lg(ctx,X(-33),0,X(33),0,[[0,'#3a2608'],[.1,'#8e6820'],[.26,'#e9cb7a'],[.36,'#fff7d2'],[.48,'#d6ae48'],[.72,'#85601a'],[1,'#2e1e06']]);ctx.fill();
    /* gedrehte Rillen */
    [14.5,18.5,23,28,33].forEach(function(z,j){
      var uu=Math.pow((z-12)/27,1/.78),r=8+25*Math.pow(1-uu,2.1);
      ctx.beginPath();ctx.ellipse(X(0),Y(0,z),r*s,r*SE*s,0,0,Math.PI,false);ctx.strokeStyle='rgba(60,38,6,.55)';ctx.lineWidth=.6*s;ctx.stroke();
      ctx.beginPath();ctx.ellipse(X(0),Y(0,z+.7),r*s,r*SE*s,0,.12,Math.PI-.12,false);ctx.strokeStyle='rgba(255,246,200,.45)';ctx.lineWidth=.4*s;ctx.stroke();
    });
    /* Deckel */
    ctx.beginPath();el(ctx,8,39);var cg=ctx.createRadialGradient(X(-3),Y(2,39),0,X(0),Y(0,39),9*s);cg.addColorStop(0,'#fffbe0');cg.addColorStop(.5,'#dcb653');cg.addColorStop(1,'#8a6420');ctx.fillStyle=cg;ctx.fill();
  }
  function arms(Wd,farSide){
    for(var k=0;k<4;k++){
      var a=(Wd+k*90)*Math.PI/180,tx=17*Math.sin(a),ty=17*Math.cos(a),z=46;
      if((ty>0)!==farSide)continue;
      var x0=X(0),y0=Y(0,z),x1=X(tx),y1=Y(ty,z);
      ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(x0+1.2*s,y0+2.6*s);ctx.lineTo(x1+1.2*s,y1+2.6*s);ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=2.8*s;ctx.stroke();
      ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.strokeStyle='#7a5514';ctx.lineWidth=2.6*s;ctx.stroke();
      ctx.beginPath();ctx.moveTo(x0,y0-.35*s);ctx.lineTo(x1,y1-.35*s);ctx.strokeStyle='#e2b94d';ctx.lineWidth=1.7*s;ctx.stroke();
      ctx.beginPath();ctx.moveTo(x0,y0-.8*s);ctx.lineTo(x1,y1-.8*s);ctx.strokeStyle='rgba(255,248,210,.8)';ctx.lineWidth=.55*s;ctx.stroke();
      var bg=ctx.createRadialGradient(x1-.9*s,y1-1.1*s,.2*s,x1,y1,3*s);bg.addColorStop(0,'#fffbe0');bg.addColorStop(.5,'#d9b04a');bg.addColorStop(1,'#6e4d10');
      ctx.beginPath();ctx.arc(x1,y1,2.9*s,0,TAU);ctx.fillStyle=bg;ctx.fill();
    }
  }
  function spindle(){
    var x=X(0),yb=Y(0,39),yt=Y(0,49);
    ctx.fillStyle=lg(ctx,x-2.2*s,0,x+2.2*s,0,[[0,'#6e4d10'],[.4,'#fff1b8'],[1,'#7a5514']]);ctx.fillRect(x-2.2*s,yt,4.4*s,yb-yt);
    var fy=Y(0,52.2),bg=ctx.createRadialGradient(x-1.5*s,fy-1.8*s,.3*s,x,fy,4.6*s);bg.addColorStop(0,'#ffffff');bg.addColorStop(.35,'#f1d780');bg.addColorStop(1,'#80591a');
    ctx.beginPath();ctx.arc(x,fy,4.6*s,0,TAU);ctx.fillStyle=bg;ctx.fill();
  }

  function draw(Wd,ball){
    last.w=Wd;last.ball=ball;
    if(!stat)return;
    var i;
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(stat,0,0);
    /* Rotor */
    ctx.save();ctx.translate(X(0),Y(0,9.4));ctx.scale(1,SE);ctx.rotate(Wd*Math.PI/180);
    var w=rot.width/rotS*s;ctx.drawImage(rot,-w/2,-w/2,w,w);ctx.restore();
    /* Stege mit Höhe */
    var zb=8.7,zt=11.6;
    for(i=0;i<37;i++){
      var a=(Wd+i*SEG)*Math.PI/180,sa=Math.sin(a),ca=Math.cos(a),x0=sa*52.6,y0=ca*52.6,x1=sa*63.4,y1=ca*63.4;
      ctx.beginPath();ctx.moveTo(X(x0),Y(y0,zb));ctx.lineTo(X(x1),Y(y1,zb));ctx.lineTo(X(x1),Y(y1,zt));ctx.lineTo(X(x0),Y(y0,zt));ctx.closePath();
      ctx.fillStyle=ca<0?'#c99a37':'#e7c868';ctx.fill();
      ctx.beginPath();ctx.moveTo(X(x0),Y(y0,zt));ctx.lineTo(X(x1),Y(y1,zt));ctx.strokeStyle='#fff3c4';ctx.lineWidth=.55*s;ctx.stroke();
    }
    /* Turm + Handkreuz (hintere Arme, Korpus, Spindel, vordere Arme) */
    turret(Wd);arms(Wd*1.0,true);spindle();arms(Wd*1.0,false);
    if(ball)ballAt(ball);
    ctx.drawImage(over,0,0);
  }
  var ro=null;
  try{ro=new ResizeObserver(function(){var w=Math.min(host.clientWidth,880);if(w&&Math.abs(w*dpr-cv.width)>2)resize();});ro.observe(host);}catch(e){}
  resize();
  return {draw:draw,resize:resize,zs:zs,canvas:cv};
}

/* ===== Glücksrad: aufrecht stehendes Rad mit Holzrahmen, Glühlampen, Messingnägeln und Lederklappe ===== */
function WheelScene(host,seg,info,onTick){
  var cv=document.createElement('canvas');cv.className='wh-cv';cv.setAttribute('aria-label','Glücksrad');host.appendChild(cv);
  var ctx=cv.getContext('2d'),TAU=Math.PI*2,N=seg.length,SD=360/N;
  var WU=230,HU=262,CXu=118,CYu=112,s=1,dpr=1,stat=null,face=null,faceS=1,last={th:0,mode:0,t:0};
  var fl={x:0,v:0,t:0,slip:null};
  function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  function lg(g,x0,y0,x1,y1,st){var q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(function(p){q.addColorStop(p[0],p[1]);});return q;}
  function U(v){return v*s;}
  function star(g,cx,cy,r,col){g.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}g.closePath();g.fillStyle=col;g.fill();}
  function crown(g,cx,cy,w,col){var h=w*.8;g.beginPath();g.moveTo(cx-w/2,cy+h/2);g.lineTo(cx-w/2,cy-h*.2);g.lineTo(cx-w*.22,cy+h*.12);g.lineTo(cx,cy-h/2);g.lineTo(cx+w*.22,cy+h*.12);g.lineTo(cx+w/2,cy-h*.2);g.lineTo(cx+w/2,cy+h/2);g.closePath();g.fillStyle=col;g.fill();}

  function buildStatic(){
    var c=mk(cv.width,cv.height),g=c.getContext('2d'),k;
    /* Bodenschatten */
    g.save();g.translate(U(CXu+6),U(246));g.scale(1,.16);
    var gs=g.createRadialGradient(0,0,U(30),0,0,U(92));gs.addColorStop(0,'rgba(0,0,0,.65)');gs.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gs;g.beginPath();g.arc(0,0,U(92),0,TAU);g.fill();g.restore();
    /* Sockel */
    var bx=U(CXu),by=U(236);
    g.beginPath();g.ellipse(bx,by+U(6),U(64),U(11),0,0,TAU);g.fillStyle='#1a0d06';g.fill();
    g.beginPath();g.moveTo(bx-U(64),by-U(2));g.lineTo(bx-U(64),by+U(6));g.ellipse(bx,by+U(6),U(64),U(11),0,Math.PI,0,true);g.lineTo(bx+U(64),by-U(2));g.ellipse(bx,by-U(2),U(64),U(11),0,0,Math.PI,true);g.closePath();
    g.fillStyle=lg(g,bx-U(64),0,bx+U(64),0,[[0,'#2b160a'],[.25,'#7a4524'],[.4,'#a56a38'],[.7,'#4b2812'],[1,'#1b0e06']]);g.fill();
    g.beginPath();g.ellipse(bx,by-U(2),U(64),U(11),0,0,TAU);g.fillStyle=lg(g,bx-U(50),by-U(10),bx+U(50),by+U(8),[[0,'#a6693a'],[.5,'#6b3a1b'],[1,'#3a1d0c']]);g.fill();
    g.beginPath();g.ellipse(bx,by-U(2),U(64),U(11),0,0,Math.PI,false);g.strokeStyle='#d9ae45';g.lineWidth=U(1.1);g.stroke();
    /* Säule */
    g.beginPath();g.moveTo(bx-U(15),U(196));g.bezierCurveTo(bx-U(14),U(215),bx-U(26),U(222),bx-U(32),by-U(4));g.lineTo(bx+U(32),by-U(4));g.bezierCurveTo(bx+U(26),U(222),bx+U(14),U(215),bx+U(15),U(196));g.closePath();
    g.fillStyle=lg(g,bx-U(32),0,bx+U(32),0,[[0,'#2a150a'],[.22,'#7e4a27'],[.38,'#b57a45'],[.6,'#5d3217'],[1,'#1d0f07']]);g.fill();
    g.beginPath();g.ellipse(bx,U(222),U(21),U(4),0,0,Math.PI,false);g.strokeStyle='#d9ae45';g.lineWidth=U(1.4);g.stroke();
    g.beginPath();g.ellipse(bx,U(205),U(15),U(2.8),0,0,Math.PI,false);g.strokeStyle='rgba(217,174,69,.8)';g.lineWidth=U(1);g.stroke();
    /* Rahmen mit Tiefe: Rückseite links versetzt = sichtbare Zylinderwand */
    for(k=12;k>=1;k--){
      g.beginPath();g.arc(U(CXu-k*.78),U(CYu+k*.1),U(94),0,TAU);
      g.fillStyle=lg(g,U(CXu-100),0,U(CXu),0,[[0,shadeCol('#6b3a1b',-.5+k*.02)],[1,shadeCol('#3a1d0c',-.2)]]);g.fill();
    }
    g.beginPath();g.arc(U(CXu-9.4),U(CYu+1.2),U(94),Math.PI*.62,Math.PI*1.38,false);g.strokeStyle='rgba(255,210,150,.35)';g.lineWidth=U(.9);g.stroke();
    /* Vorderer Rahmen (Lack) */
    g.beginPath();g.arc(U(CXu),U(CYu),U(94),0,TAU);
    g.fillStyle=lg(g,U(CXu-80),U(CYu-80),U(CXu+80),U(CYu+80),[[0,'#a46330'],[.35,'#6b3a1b'],[.7,'#442210'],[1,'#2a1409']]);g.fill();
    g.save();g.beginPath();g.arc(U(CXu),U(CYu),U(94),0,TAU);g.clip();
    for(k=0;k<26;k++){g.beginPath();g.arc(U(CXu),U(CYu),U(81+k*.5),0,TAU);g.strokeStyle=Math.random()<.55?'rgba(0,0,0,'+(.06+Math.random()*.1)+')':'rgba(255,205,150,'+(.03+Math.random()*.06)+')';g.lineWidth=U(.2+Math.random()*.3);g.stroke();}
    g.restore();
    g.beginPath();g.arc(U(CXu),U(CYu),U(93.2),0,TAU);g.strokeStyle='rgba(255,226,180,.4)';g.lineWidth=U(.7);g.stroke();
    g.beginPath();g.arc(U(CXu),U(CYu),U(80.6),0,TAU);g.strokeStyle=lg(g,U(CXu-80),U(CYu-80),U(CXu+80),U(CYu+80),[[0,'#fff1bd'],[.4,'#d9a83a'],[.7,'#8a6118'],[1,'#e3bd5a']]);g.lineWidth=U(2);g.stroke();
    /* Lampenfassungen */
    for(k=0;k<N;k++){var a=-Math.PI/2+k*TAU/N;g.beginPath();g.arc(U(CXu+Math.cos(a)*87.4),U(CYu+Math.sin(a)*87.4),U(3.1),0,TAU);g.fillStyle='#3a2208';g.fill();g.strokeStyle='#d9ae45';g.lineWidth=U(.5);g.stroke();}
    /* Klappenhalter */
    g.fillStyle=lg(g,U(CXu-8),0,U(CXu+8),0,[[0,'#7a5514'],[.4,'#fff1b8'],[1,'#7a5514']]);g.fillRect(U(CXu-7),U(5),U(14),U(9));
    g.fillStyle='#2a1809';g.fillRect(U(CXu-7),U(5),U(14),U(1.2));
    stat=c;
  }

  function buildFace(){
    faceS=s*1.25;
    var R=82,sz=Math.ceil(2*R*faceS),c=mk(sz,sz),g=c.getContext('2d'),i,sr=TAU/N;
    g.translate(sz/2,sz/2);g.scale(faceS,faceS);
    g.beginPath();g.arc(0,0,81,0,TAU);g.fillStyle='#0f0a06';g.fill();
    for(i=0;i<N;i++){
      var d=info[seg[i]],a0=-Math.PI/2+i*sr,a1=a0+sr,am=(a0+a1)/2;
      g.beginPath();g.moveTo(0,0);g.arc(0,0,80,a0,a1);g.closePath();
      var rg=g.createRadialGradient(0,0,22,0,0,80);rg.addColorStop(0,shadeCol(d.color,-.45));rg.addColorStop(.5,d.color);rg.addColorStop(1,shadeCol(d.color,.16));g.fillStyle=rg;g.fill();
      g.save();g.clip();
      var tg=g.createLinearGradient(Math.cos(a0)*60,Math.sin(a0)*60,Math.cos(a1)*60,Math.sin(a1)*60);tg.addColorStop(0,'rgba(0,0,0,.28)');tg.addColorStop(.3,'rgba(0,0,0,0)');tg.addColorStop(.7,'rgba(0,0,0,0)');tg.addColorStop(1,'rgba(0,0,0,.28)');
      g.fillStyle=tg;g.fillRect(-90,-90,180,180);g.restore();
      /* Beschriftung, Oberkante nach außen */
      g.save();g.translate(Math.cos(am)*65,Math.sin(am)*65);g.rotate(am);
      var sy=seg[i];
      if(sy==='J')star(g,0,0,5,'#f0cd6e');
      else if(sy==='L')crown(g,0,0,9,'#1b1608');
      else{g.fillStyle=sy==='1'?'#2a2108':'#fff';g.font='800 9.2px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=.8*faceS;g.fillText(sy,0,0);}
      g.restore();
      g.save();g.translate(Math.cos(am)*41,Math.sin(am)*41);g.rotate(am);
      if(sy==='J')star(g,0,0,2.4,'rgba(240,205,110,.85)');else if(sy==='L')crown(g,0,0,4.6,'rgba(27,22,8,.7)');else{g.fillStyle=sy==='1'?'rgba(42,33,8,.55)':'rgba(255,255,255,.55)';g.font='700 5px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(sy,0,0);}
      g.restore();
      g.beginPath();g.moveTo(Math.cos(a0)*24,Math.sin(a0)*24);g.lineTo(Math.cos(a0)*80,Math.sin(a0)*80);g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=.5;g.stroke();
      g.beginPath();g.moveTo(Math.cos(a0+.004)*24,Math.sin(a0+.004)*24);g.lineTo(Math.cos(a0+.004)*80,Math.sin(a0+.004)*80);g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=.3;g.stroke();
    }
    /* Ringe */
    [[24.5,1.2],[56,.7],[75,.7]].forEach(function(r){g.beginPath();g.arc(0,0,r[0],0,TAU);g.strokeStyle='rgba(226,189,90,.8)';g.lineWidth=r[1];g.stroke();});
    /* Nägel */
    for(i=0;i<N;i++){
      var a=-Math.PI/2+i*sr,px=Math.cos(a),py=Math.sin(a);
      g.beginPath();g.moveTo(px*76,py*76);g.lineTo(px*82.6,py*82.6);g.strokeStyle='#8a6118';g.lineWidth=2;g.lineCap='round';g.stroke();
      g.beginPath();g.moveTo(px*76,py*76);g.lineTo(px*82.6,py*82.6);g.strokeStyle='#f6dc86';g.lineWidth=1.1;g.stroke();
      g.beginPath();g.arc(px*82.6,py*82.6,1.5,0,TAU);var pg=g.createRadialGradient(px*82.6-.4,py*82.6-.5,.1,px*82.6,py*82.6,1.6);pg.addColorStop(0,'#fffbe0');pg.addColorStop(1,'#a37a22');g.fillStyle=pg;g.fill();
    }
    /* Nabe */
    var hg=g.createRadialGradient(-5,-6,2,0,0,24);hg.addColorStop(0,'#ffffff');hg.addColorStop(.35,'#e4d6a5');hg.addColorStop(.7,'#a98531');hg.addColorStop(1,'#5c4210');
    g.beginPath();g.arc(0,0,23,0,TAU);g.fillStyle=hg;g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.6;g.stroke();
    for(i=0;i<8;i++){var b=i*TAU/8;g.beginPath();g.arc(Math.cos(b)*18,Math.sin(b)*18,1.4,0,TAU);g.fillStyle='#5c4210';g.fill();g.beginPath();g.arc(Math.cos(b)*18-.3,Math.sin(b)*18-.3,.55,0,TAU);g.fillStyle='rgba(255,255,255,.7)';g.fill();}
    g.beginPath();g.arc(0,0,12.5,0,TAU);g.fillStyle='#14100a';g.fill();g.strokeStyle='#e2bb5c';g.lineWidth=1;g.stroke();
    g.fillStyle='#f0cd6e';g.font='800 8.5px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('CR',0,.4);
    face=c;
  }

  function resize(){
    var w=Math.max(200,Math.min(host.clientWidth||340,560));
    var h=w*HU/WU;dpr=gfxPR(w,h);
    cv.style.width=w+'px';cv.style.height=h+'px';cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
    s=cv.width/WU;buildStatic();buildFace();draw(last.th,last.mode,last.t);
  }

  /* Klappe: Feder, die von den Nägeln angeschoben wird und abschnappt */
  function flapper(th,now){
    var a0=((th%SD)+SD)%SD,XI=.42,dt=Math.min(.05,Math.max(.001,(now-fl.t)/1000||.016));fl.t=now;
    var target=a0<XI*SD?a0*1.9:0;
    var k=900,cdamp=22,acc=k*(target-fl.x)-cdamp*fl.v;fl.v+=acc*dt;fl.x+=fl.v*dt;
    var slip=Math.floor(th/SD-XI);
    if(fl.slip!==null&&slip!==fl.slip&&onTick)onTick(Math.abs(slip-fl.slip));
    fl.slip=slip;
    return Math.max(-.5,Math.min(.5,fl.x*Math.PI/180*1.15));
  }

  function draw(th,mode,now){
    last.th=th;last.mode=mode;last.t=now||0;
    if(!stat)return;
    var i;
    ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(stat,0,0);
    /* Scheibe */
    ctx.save();ctx.translate(U(CXu),U(CYu));ctx.rotate(th*Math.PI/180);var w=face.width/faceS*s;ctx.drawImage(face,-w/2,-w/2,w,w);ctx.restore();
    /* Glanz und Schattenrand */
    ctx.save();ctx.beginPath();ctx.arc(U(CXu),U(CYu),U(80),0,TAU);ctx.clip();
    var gl=ctx.createLinearGradient(U(CXu-70),U(CYu-70),U(CXu+30),U(CYu+30));gl.addColorStop(0,'rgba(255,255,255,.26)');gl.addColorStop(.45,'rgba(255,255,255,.05)');gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(0,0,0,.18)');
    ctx.fillStyle=gl;ctx.fillRect(0,0,cv.width,cv.height);
    var vg=ctx.createRadialGradient(U(CXu),U(CYu),U(60),U(CXu),U(CYu),U(82));vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=vg;ctx.fillRect(0,0,cv.width,cv.height);
    ctx.restore();
    /* Lampen */
    var tt=(now||0)/1000;
    for(i=0;i<N;i++){
      var a=-Math.PI/2+i*TAU/N,x=U(CXu+Math.cos(a)*87.4),y=U(CYu+Math.sin(a)*87.4),b;
      if(mode===1)b=((i-Math.floor(tt*22))%3+3)%3===0?1:.3;
      else if(mode===2)b=(Math.floor(tt*5)%2===(i%2))?1:.25;
      else b=.62+.12*Math.sin(i*1.7);
      var gr=ctx.createRadialGradient(x,y,0,x,y,U(7.5));gr.addColorStop(0,'rgba(255,214,120,'+(.55*b)+')');gr.addColorStop(1,'rgba(255,214,120,0)');
      ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,U(7.5),0,TAU);ctx.fill();
      var bg=ctx.createRadialGradient(x-U(.7),y-U(.8),U(.1),x,y,U(2.5));bg.addColorStop(0,'rgba(255,255,240,'+(.45+.55*b)+')');bg.addColorStop(.5,'rgba(255,208,100,'+(.35+.65*b)+')');bg.addColorStop(1,'rgba(150,95,20,'+(.6+.3*b)+')');
      ctx.beginPath();ctx.arc(x,y,U(2.5),0,TAU);ctx.fillStyle=bg;ctx.fill();
    }
    /* Lederklappe */
    var ph=flapper(th,(typeof now==='number'&&now>0)?now:performance.now()),px=U(CXu),py=U(11),Lf=U(21);
    ctx.save();ctx.translate(px,py);ctx.rotate(-ph);
    ctx.beginPath();ctx.moveTo(-U(2.6),0);ctx.lineTo(U(2.6),0);ctx.lineTo(U(1.5),Lf);ctx.lineTo(-U(1.5),Lf);ctx.closePath();
    ctx.fillStyle=lg(ctx,-U(2.6),0,U(2.6),0,[[0,'#7d2412'],[.4,'#e0553a'],[1,'#8c2a15']]);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=U(.35);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-U(.4),U(1));ctx.lineTo(-U(.2),Lf-U(1));ctx.strokeStyle='rgba(255,210,190,.5)';ctx.lineWidth=U(.5);ctx.stroke();
    ctx.restore();
    ctx.beginPath();ctx.arc(px,py,U(2),0,TAU);ctx.fillStyle='#e6c25b';ctx.fill();ctx.strokeStyle='#6e4d10';ctx.lineWidth=U(.4);ctx.stroke();
  }
  var ro=null;
  try{ro=new ResizeObserver(function(){var w=Math.min(host.clientWidth,560);if(w&&Math.abs(w*dpr-cv.width)>2)resize();});ro.observe(host);}catch(e){}
  resize();
  return {draw:draw,resize:resize,canvas:cv};
}

/* =========================================================
   Pferderennbahn: Seitenansicht mit Tiefe (Bahn in Perspektive, Tribüne, Hecke, Banden, Rails),
   vektorgezeichnete Pferde mit Jockey, Galopp-Zyklus, Schatten und aufgewirbeltem Staub.
   Hintergrund und Vordergrund werden einmal gebaut, Pferde und Staub jedes Bild frisch gezeichnet.
   ========================================================= */
function HorseScene(host,N,COL){
  var cv=document.createElement('canvas'),g=cv.getContext('2d');
  cv.className='hr-cv';cv.setAttribute('aria-hidden','true');host.appendChild(cv);
  var bg=document.createElement('canvas'),fg=document.createElement('canvas');
  var HU=640,WU=1000,X0=215,FIN=860,W=0,sc=1;
  var LY=[],LS=[],k;
  for(k=0;k<N;k++){LY.push(258+57*k+1.8*k*k);LS.push(.44+.06*k);}
  var ph=[],parts=[],spawn=[],lastT=0,cheerV=0,cheerT=0,fans=[],poles=[];
  for(k=0;k<N;k++){ph.push(Math.random());parts.push([]);spawn.push(0);}
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  function hshade(hex,a){
    var n=parseInt(hex.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255;
    if(a>=0){r+=(255-r)*a;gg+=(255-gg)*a;b+=(255-b)*a;}else{r*=1+a;gg*=1+a;b*=1+a;}
    return 'rgb('+(r|0)+','+(gg|0)+','+(b|0)+')';
  }
  function poly(c,p,col){c.beginPath();c.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=col;c.fill();}
  function seg(c,x1,y1,x2,y2,w1,w2,col){
    var dx=x2-x1,dy=y2-y1,l=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/l,ny=dx/l;
    poly(c,[x1+nx*w1/2,y1+ny*w1/2,x2+nx*w2/2,y2+ny*w2/2,x2-nx*w2/2,y2-ny*w2/2,x1-nx*w1/2,y1-ny*w1/2],col);
    c.beginPath();c.arc(x2,y2,w2/2,0,6.2832);c.fillStyle=col;c.fill();
  }
  function geom(){
    if(W<540){WU=760;X0=205;FIN=630;}else{WU=1000;X0=215;FIN=860;}
  }

  /* ---------- Hintergrund (hinter den Pferden) ---------- */
  function mkBG(){
    var c=bg.getContext('2d');c.setTransform(sc,0,0,sc,0,0);var R=rng(11),i,x,y;
    c.clearRect(0,0,WU,HU);
    /* Himmel und Wolken */
    var gs=c.createLinearGradient(0,0,0,200);gs.addColorStop(0,'#6b9bc8');gs.addColorStop(.55,'#b7d2e4');gs.addColorStop(1,'#f0e6cc');
    c.fillStyle=gs;c.fillRect(0,0,WU,210);
    for(i=0;i<8;i++){
      var cx=R()*WU,cy=12+R()*56,rx=50+R()*100,gr=c.createRadialGradient(cx,cy,2,cx,cy,rx);
      gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');
      c.save();c.translate(cx,cy);c.scale(1,.26);c.translate(-cx,-cy);c.fillStyle=gr;c.beginPath();c.arc(cx,cy,rx,0,6.2832);c.fill();c.restore();
    }
    /* Baumreihe in der Ferne */
    for(x=-20;x<WU+20;x+=11+R()*8){
      var r=14+R()*20,ty=176-r*.55,tg=c.createRadialGradient(x-r*.3,ty-r*.4,2,x,ty,r*1.1);
      tg.addColorStop(0,'#4a7f55');tg.addColorStop(1,'#1f4130');
      c.fillStyle=tg;c.beginPath();c.arc(x,ty,r,0,6.2832);c.fill();
    }
    var hz=c.createLinearGradient(0,110,0,185);hz.addColorStop(0,'rgba(190,210,222,0)');hz.addColorStop(1,'rgba(205,215,215,.38)');
    c.fillStyle=hz;c.fillRect(0,110,WU,80);
    /* Tribüne */
    var gx1=28,gx2=WU-28;
    var gw=c.createLinearGradient(0,56,0,176);gw.addColorStop(0,'#5d6571');gw.addColorStop(1,'#2a3037');
    c.fillStyle=gw;c.fillRect(gx1,58,gx2-gx1,118);
    var pal=['#b4463c','#3d6f9e','#e0c36a','#e9e9e9','#4c8a5b','#8d5aa0','#d98b3a','#2d2d2d','#c9d4dc','#7d8c99'],skin=['#f0c9a0','#d9a678','#b98355','#8d5d3b','#f4d6b8'];
    fans=[];
    [98,122,146].forEach(function(ry,ri){
      c.fillStyle='#252a31';c.fillRect(gx1,ry+3,gx2-gx1,7);
      c.fillStyle='rgba(255,255,255,.07)';c.fillRect(gx1,ry+3,gx2-gx1,1);
      for(var sx=gx1+8+(ri%2)*4;sx<gx2-6;sx+=10.2){
        if(R()<.09)continue;
        var jy=R()*1.6,col=pal[(R()*pal.length)|0],sk=skin[(R()*skin.length)|0];
        c.fillStyle=col;c.beginPath();c.moveTo(sx-3.7,ry+3);c.lineTo(sx-3.1,ry-8+jy);c.quadraticCurveTo(sx,ry-10.5+jy,sx+3.1,ry-8+jy);c.lineTo(sx+3.7,ry+3);c.closePath();c.fill();
        c.fillStyle=sk;c.beginPath();c.arc(sx,ry-12.2+jy,2.9,0,6.2832);c.fill();
        c.fillStyle='rgba(0,0,0,.28)';c.fillRect(sx-3.8,ry+1,7.6,2.4);
        if(R()<.34)fans.push({x:sx,y:ry-9+jy,s:R()*6.28,c:col,k:sk});
      }
    });
    var rg=c.createLinearGradient(0,60,0,92);rg.addColorStop(0,'rgba(0,0,0,.5)');rg.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=rg;c.fillRect(gx1,60,gx2-gx1,32);
    c.fillStyle='#1d2228';c.fillRect(gx1-10,46,gx2-gx1+20,14);
    c.fillStyle='rgba(255,255,255,.14)';c.fillRect(gx1-10,46,gx2-gx1+20,2);
    c.fillStyle='rgba(0,0,0,.4)';c.fillRect(gx1-10,58,gx2-gx1+20,2);
    for(x=gx1;x<=gx2;x+=92){
      var cg=c.createLinearGradient(x,0,x+5,0);cg.addColorStop(0,'#e2e5e8');cg.addColorStop(1,'#9aa1a8');
      c.fillStyle=cg;c.fillRect(x,60,5,116);
    }
    poles=[];for(x=gx1+60;x<gx2-30;x+=150){poles.push(x);c.fillStyle='#d0d3d6';c.fillRect(x,22,1.6,26);}
    c.fillStyle='#1b2026';c.fillRect(gx1,172,gx2-gx1,6);
    /* Hecke und Werbebanden */
    var hg=c.createLinearGradient(0,176,0,204);hg.addColorStop(0,'#1d4a2a');hg.addColorStop(1,'#2f6b3b');
    c.fillStyle=hg;c.fillRect(0,176,WU,28);
    for(i=0;i<520;i++){x=R()*WU;y=177+R()*26;c.fillStyle=R()<.5?'rgba(150,210,140,'+(.12+R()*.18)+')':'rgba(8,40,18,'+(.18+R()*.2)+')';c.beginPath();c.arc(x,y,1+R()*2.2,0,6.2832);c.fill();}
    for(i=0;i<46;i++){x=R()*WU;y=180+R()*20;c.fillStyle=R()<.6?'#f3efe2':'#f2c94c';c.beginPath();c.arc(x,y,1.1+R()*.8,0,6.2832);c.fill();}
    var bi=0;
    for(x=-10;x<WU;x+=156,bi++){
      c.fillStyle=bi%2?'#4b161a':'#12271f';c.fillRect(x+4,198,146,22);
      c.fillStyle='rgba(255,255,255,.1)';c.fillRect(x+4,198,146,2);
      c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x+4,218,146,2);
      c.fillStyle='#d9b45a';c.font='700 13px Inter,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillText(bi%2?'CR':'CASINO ROYAL',x+77,210);
    }
    /* Sandbahn */
    var gd=c.createLinearGradient(0,222,0,606);gd.addColorStop(0,'#c4a274');gd.addColorStop(.35,'#ab835a');gd.addColorStop(1,'#7d5d3a');
    c.fillStyle=gd;c.fillRect(0,222,WU,386);
    for(i=0;i<19000;i++){
      y=224+R()*380;var t=(y-222)/386,sz=.5+t*1.5*R()+.25;x=R()*WU;
      c.fillStyle=R()<.5?'rgba(255,236,204,'+(.05+R()*.13)+')':'rgba(58,34,14,'+(.06+R()*.15)+')';c.fillRect(x,y,sz*1.7,sz);
    }
    for(i=0;i<300;i++){
      y=228+R()*374;x=R()*WU;var len=30+R()*170,tt=(y-222)/386;
      c.fillStyle='rgba(58,34,14,'+(.035+R()*.06)+')';c.fillRect(x,y,len,.7+tt*1.4);
      c.fillStyle='rgba(255,236,204,'+(.03+R()*.05)+')';c.fillRect(x,y+1+tt*1.4,len*.8,.6);
    }
    var sun=c.createRadialGradient(WU*.7,330,10,WU*.7,330,460);sun.addColorStop(0,'rgba(255,240,196,.2)');sun.addColorStop(1,'rgba(255,240,196,0)');
    c.fillStyle=sun;c.fillRect(0,222,WU,386);
    var sh=c.createLinearGradient(0,222,0,272);sh.addColorStop(0,'rgba(0,0,0,.28)');sh.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=sh;c.fillRect(0,222,WU,50);
    /* Spurlinien */
    c.strokeStyle='rgba(255,255,255,.34)';
    for(k=0;k<N-1;k++){
      var yb=(LY[k]+LY[k+1])/2+3;c.lineWidth=1+k*.28;c.setLineDash([14+k*3,10+k*2]);
      c.beginPath();c.moveTo(70,yb);c.lineTo(WU-10,yb);c.stroke();
    }
    c.setLineDash([]);
    /* äußere Rail (hinten) */
    for(x=10;x<WU;x+=64){
      c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x+5,244,9,2.6,0,0,6.2832);c.fill();
      var pg=c.createLinearGradient(x-2.4,0,x+2.4,0);pg.addColorStop(0,'#f2f2f2');pg.addColorStop(1,'#a7adb2');
      c.fillStyle=pg;c.fillRect(x-2.4,220,4.8,26);
    }
    [226,236].forEach(function(by,bj){
      var bgr=c.createLinearGradient(0,by,0,by+4.4);bgr.addColorStop(0,'#fafafa');bgr.addColorStop(1,'#a5abb0');
      c.fillStyle=bgr;c.fillRect(0,by,WU,4.4);
      c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,by+4.4,WU,1.6);
    });
    /* Start- und Ziellinie */
    c.fillStyle='rgba(255,255,255,.5)';c.fillRect(X0+6,246,2,358);
    c.globalAlpha=.92;
    for(var r2=0;246+r2*12<604;r2++)for(var cc=0;cc<2;cc++){
      c.fillStyle=(r2+cc)%2?'#f6f6f6':'#1b1b1b';c.fillRect(FIN+cc*6,246+r2*12,6,Math.min(12,604-(246+r2*12)));
    }
    c.globalAlpha=1;
    /* Startnummern am linken Rand */
    for(k=0;k<N;k++){
      var rr=7+12*LS[k],ny=LY[k]-rr*.3;
      c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(34,LY[k]+2,rr*1.05,rr*.34,0,0,6.2832);c.fill();
      var ng=c.createRadialGradient(31,ny-rr*.3,1,34,ny,rr);ng.addColorStop(0,hshade(COL[k].silk,.35));ng.addColorStop(1,COL[k].silk);
      c.fillStyle=ng;c.beginPath();c.arc(34,ny,rr,0,6.2832);c.fill();
      c.lineWidth=1.6;c.strokeStyle='rgba(255,255,255,.9)';c.stroke();
      c.fillStyle='#fff';c.font='800 '+Math.round(rr*1.15)+'px Inter,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=2;c.fillText(String(k+1),34,ny+.5);c.shadowBlur=0;
    }
    /* Zielpfosten an der inneren Rail */
    var px=FIN+3;
    c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(px+4,246,12,3,0,0,6.2832);c.fill();
    c.save();c.beginPath();c.rect(px-3.5,132,7,114);c.clip();
    for(i=0;i<11;i++){c.fillStyle=i%2?'#f4f4f4':'#c0392b';c.fillRect(px-3.5,132+i*11.6,7,6);}
    c.restore();
    var pgl=c.createLinearGradient(px-3.5,0,px+3.5,0);pgl.addColorStop(0,'rgba(255,255,255,.4)');pgl.addColorStop(.5,'rgba(255,255,255,0)');pgl.addColorStop(1,'rgba(0,0,0,.35)');
    c.fillStyle=pgl;c.fillRect(px-3.5,132,7,114);
    c.fillStyle='#14110e';c.fillRect(px-44,104,88,30);
    for(i=0;i<11;i++){c.fillStyle=i%2?'#f6f6f6':'#1b1b1b';c.fillRect(px-44+i*8,104,8,4);c.fillRect(px-44+i*8,130,8,4);}
    c.fillStyle='#f0d68a';c.font='800 15px Inter,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ZIEL',px,119.5);
  }

  /* ---------- Vordergrund (vor den Pferden) ---------- */
  function mkFG(){
    var c=fg.getContext('2d');c.setTransform(sc,0,0,sc,0,0);var R=rng(5),x,i;
    c.clearRect(0,0,WU,HU);
    var tg=c.createLinearGradient(0,596,0,606);tg.addColorStop(0,'rgba(0,0,0,0)');tg.addColorStop(1,'rgba(0,0,0,.3)');
    c.fillStyle=tg;c.fillRect(0,596,WU,10);
    var gg=c.createLinearGradient(0,628,0,HU);gg.addColorStop(0,'#2f6b3a');gg.addColorStop(1,'#1a4224');
    c.fillStyle=gg;c.fillRect(0,628,WU,HU-628);
    for(i=0;i<260;i++){x=R()*WU;var y=628+R()*(HU-628);c.strokeStyle=R()<.5?'rgba(140,200,120,.35)':'rgba(10,40,18,.4)';c.lineWidth=.8;c.beginPath();c.moveTo(x,y+4);c.lineTo(x+(R()-.5)*3,y-2-R()*4);c.stroke();}
    for(x=18;x<WU;x+=86){
      c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(x+5,630,12,3,0,0,6.2832);c.fill();
      var pg=c.createLinearGradient(x-3.5,0,x+3.5,0);pg.addColorStop(0,'#f7f7f7');pg.addColorStop(1,'#a2a8ad');
      c.fillStyle=pg;c.fillRect(x-3.5,596,7,36);
      c.fillStyle='#fff';c.beginPath();c.arc(x,596,3.7,0,6.2832);c.fill();
    }
    [604,618].forEach(function(by){
      var bgr=c.createLinearGradient(0,by,0,by+6.5);bgr.addColorStop(0,'#fdfdfd');bgr.addColorStop(.6,'#c4c9cd');bgr.addColorStop(1,'#8f959a');
      c.fillStyle=bgr;c.fillRect(0,by,WU,6.5);
      c.fillStyle='rgba(0,0,0,.28)';c.fillRect(0,by+6.5,WU,2);
    });
    /* Licht und Vignette */
    var wm=c.createLinearGradient(0,0,0,HU);wm.addColorStop(0,'rgba(255,214,150,.1)');wm.addColorStop(1,'rgba(255,214,150,0)');
    c.fillStyle=wm;c.fillRect(0,0,WU,HU);
    var vg=c.createRadialGradient(WU/2,HU*.52,Math.min(WU,HU)*.35,WU/2,HU*.52,Math.max(WU,HU)*.78);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');
    c.fillStyle=vg;c.fillRect(0,0,WU,HU);
  }

  /* ---------- Pferd mit Jockey ---------- */
  function legPose(u,run,front){
    u-=Math.floor(u);
    var st=.4,a1,fl,w,D=Math.PI/180;
    if(u<st){w=u/st;a1=(24-58*w)*D;fl=4*D;}
    else{w=(u-st)/(1-st);var e=w*w*(3-2*w);a1=(-34+58*e)*D;fl=((front?78:70)*Math.sin(Math.PI*Math.pow(w,.85))+4)*D;}
    var sa=front?0:.12,sf=front?0:.14;
    a1=sa+(a1-sa)*run;fl=sf+(fl-sf)*run;
    return [a1,a1-fl];
  }
  function drawLeg(c,hx,hy,L1,L2,u,run,front,w1,w2,w3,upCol,lowCol){
    var p=legPose(u,run,front),a1=p[0],a2=p[1];
    var kx=hx+L1*Math.sin(a1),ky=hy+L1*Math.cos(a1),fx=kx+L2*Math.sin(a2),fy=ky+L2*Math.cos(a2);
    seg(c,hx,hy,kx,ky,w1,w2,upCol);
    seg(c,kx,ky,fx,fy,w2*.92,w3,lowCol);
    var dx=Math.sin(a2),dy=Math.cos(a2),nx=dy,ny=-dx;
    poly(c,[fx+nx*w3*.5,fy+ny*w3*.5,fx-nx*w3*.5,fy-ny*w3*.5,fx+dx*6.5-nx*w3*.66+1.8,fy+dy*6.5-ny*w3*.66,fx+dx*6.5+nx*w3*.66+1.8,fy+dy*6.5+ny*w3*.66],'#1d1815');
  }
  function bodyPath(c){
    c.beginPath();c.moveTo(36,-100);
    c.bezierCurveTo(20,-96,5,-93,-10,-96);c.bezierCurveTo(-26,-99,-42,-102,-52,-94);
    c.bezierCurveTo(-62,-86,-64,-70,-58,-58);c.bezierCurveTo(-52,-48,-34,-46,-18,-47);
    c.bezierCurveTo(0,-44,22,-44,38,-49);c.bezierCurveTo(50,-52,58,-64,56,-78);
    c.bezierCurveTo(54,-90,48,-98,36,-100);c.closePath();
  }
  function bez(p0,p1,p2,p3,t){var u=1-t;return [u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]];}
  function drawHorse(c,o){
    var s=o.s,col=o.col,run=o.run,ph=o.ph,coat=col.coat,i,t,p,q;
    var dark=hshade(coat,-.36),mid=hshade(coat,-.1),lite=hshade(coat,.2);
    var low=col.pt?'#26201c':(col.sk?'#efe9df':mid),lowF=col.pt?'#1c1714':(col.sk?'#bdb6aa':dark);
    var silk=col.silk;
    c.save();c.translate(o.cx,o.cy);c.scale(s,s);
    var bob=-3.2*run*Math.sin(6.2832*(ph+.15)),pitch=.03*run*Math.sin(6.2832*ph+.6);
    c.translate(0,bob);c.translate(0,-75);c.rotate(-pitch);c.translate(0,75);
    /* ferne Beine */
    drawLeg(c,-34,-74,36,32,ph+.12,run,false,13,7.6,4.8,dark,lowF);
    drawLeg(c,42,-74,33,34,ph+.58,run,true,11,6.6,4.2,dark,lowF);
    /* Schweif */
    var hang=[[-52,-95],[-68,-96],[-74,-66],[-68,-38]],str=[[-52,-95],[-82,-101],[-108,-98+Math.sin(ph*6.2832*2)*3],[-140,-86+Math.sin(ph*6.2832*2+1)*5]],tp=[];
    for(i=0;i<4;i++)tp.push([hang[i][0]+(str[i][0]-hang[i][0])*run,hang[i][1]+(str[i][1]-hang[i][1])*run]);
    var L=[],Rr=[];
    for(i=0;i<=12;i++){t=i/12;p=bez(tp[0],tp[1],tp[2],tp[3],t);q=bez(tp[0],tp[1],tp[2],tp[3],Math.min(1,t+.02));
      var dx=q[0]-p[0],dy=q[1]-p[1],l=Math.sqrt(dx*dx+dy*dy)||1,w=(6.8-5.4*t)*(1+.35*Math.sin(t*3.14)),nx=-dy/l,ny=dx/l;
      L.push(p[0]+nx*w,p[1]+ny*w);Rr.unshift(p[0]-nx*w,p[1]-ny*w);}
    var tl=L.concat([]);for(i=0;i<Rr.length;i+=2)tl.push(Rr[i],Rr[i+1]);
    poly(c,tl,col.mane);
    c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=1;c.beginPath();for(i=0;i<=12;i++){p=bez(tp[0],tp[1],tp[2],tp[3],i/12);if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1]);}c.stroke();
    /* Körper */
    var gr=c.createLinearGradient(0,-150,0,-44);gr.addColorStop(0,lite);gr.addColorStop(.38,coat);gr.addColorStop(1,dark);
    bodyPath(c);c.fillStyle=gr;c.fill();
    c.save();bodyPath(c);c.clip();
    c.fillStyle='rgba(0,0,0,.27)';c.beginPath();c.ellipse(4,-40,62,15,0,0,6.2832);c.fill();
    c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=2.2;c.beginPath();c.moveTo(38,-92);c.quadraticCurveTo(50,-78,45,-58);c.stroke();
    c.beginPath();c.moveTo(-40,-94);c.quadraticCurveTo(-56,-80,-50,-56);c.stroke();
    c.fillStyle='rgba(255,255,255,.17)';c.beginPath();c.ellipse(-6,-93,46,4.2,0,0,6.2832);c.fill();
    c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.ellipse(-44,-82,10,16,.3,0,6.2832);c.fill();
    c.restore();
    /* Hals, Mähne, Kopf */
    c.beginPath();c.moveTo(30,-98);c.bezierCurveTo(48,-112,70,-132,92,-143);c.lineTo(100,-126);c.bezierCurveTo(88,-110,70,-92,58,-72);c.lineTo(40,-80);c.closePath();
    c.fillStyle=gr;c.fill();
    var cr=[[34,-101],[50,-114],[70,-133],[92,-144]],mt=[],mb=[];
    for(i=0;i<=10;i++){t=i/10;p=bez(cr[0],cr[1],cr[2],cr[3],t);
      var fl=Math.sin(ph*6.2832*2+t*5)*1.6*run;
      mt.push(p[0]-1+fl*.4,p[1]-.5);mb.push(p[0]-7-4*run*t+fl,p[1]-3.6-2.4*Math.sin(t*3.14));}
    var mp=mt.slice();for(i=mb.length-2;i>=0;i-=2)mp.push(mb[i],mb[i+1]);
    poly(c,mp,col.mane);
    c.beginPath();c.moveTo(90,-144);c.bezierCurveTo(104,-146,122,-130,134,-112);c.bezierCurveTo(138,-106,134,-98,126,-100);c.bezierCurveTo(114,-104,104,-114,98,-124);c.bezierCurveTo(92,-130,88,-138,90,-144);c.closePath();
    c.fillStyle=gr;c.fill();
    if(col.bl){poly(c,[98,-140,104,-142,132,-112,128,-108],'rgba(246,241,232,.95)');}
    poly(c,[90,-143,87,-157,97,-148],coat);poly(c,[94,-146,97,-158,104,-148],hshade(coat,-.12));
    poly(c,[90,-144,89,-152,94,-147],'rgba(0,0,0,.35)');
    c.fillStyle='#14110f';c.beginPath();c.arc(112,-127,2.5,0,6.2832);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(111.2,-127.9,.8,0,6.2832);c.fill();
    c.fillStyle='rgba(20,14,10,.8)';c.beginPath();c.ellipse(131.4,-106.6,1.5,2.2,.5,0,6.2832);c.fill();
    c.strokeStyle='#1a1410';c.lineWidth=1.3;c.beginPath();c.moveTo(103,-138);c.lineTo(114,-113);c.moveTo(118,-117);c.lineTo(124,-105);c.stroke();
    c.strokeStyle='#d4d8db';c.lineWidth=1.2;c.beginPath();c.arc(127.5,-104,2.3,0,6.2832);c.stroke();
    /* nahe Beine */
    drawLeg(c,-42,-72,38,32,ph,run,false,15,8.6,5.4,mid,low);
    drawLeg(c,38,-72,33,34,ph+.46,run,true,12.5,7.2,4.8,mid,low);
    /* Satteldecke mit Nummer */
    c.beginPath();c.moveTo(-9,-100);c.lineTo(24,-100);c.lineTo(23,-78);c.quadraticCurveTo(7,-74,-8,-78);c.closePath();
    c.fillStyle=silk;c.fill();c.lineWidth=1.3;c.strokeStyle='rgba(255,255,255,.85)';c.stroke();
    c.fillStyle='#fff';c.font='800 15px Inter,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(o.num),7.5,-89);
    /* Jockey: Bein, Rumpf, Arme, Kopf */
    var H=[6,-102],S=[44,-124];
    seg(c,H[0],H[1],26,-92,12,8,'#f3f3f3');seg(c,26,-92,14,-75,8,6,'#f3f3f3');
    seg(c,19,-83,14,-74,7.5,6.5,'#1c1714');
    c.fillStyle='#1c1714';c.beginPath();c.ellipse(18,-72,7.5,3.2,.1,0,6.2832);c.fill();
    seg(c,H[0],H[1],S[0],S[1],13,15,silk);
    c.fillStyle=silk;c.beginPath();c.ellipse(22,-116,19,8,-.5,0,6.2832);c.fill();
    c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(24,-121,12,2.4,-.5,0,6.2832);c.fill();
    c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.moveTo(14,-110);c.lineTo(34,-124);c.stroke();
    seg(c,46,-122,57,-110,6,5,silk);seg(c,57,-110,72,-117,5,4.2,silk);
    c.fillStyle='#e9c19a';c.beginPath();c.arc(72.5,-117,2.6,0,6.2832);c.fill();
    c.strokeStyle='#2a1a10';c.lineWidth=1.1;c.beginPath();c.moveTo(127.5,-104);c.quadraticCurveTo(100,-104,72.5,-117);c.stroke();
    c.fillStyle='#ecc7a2';c.beginPath();c.arc(53,-131.5,6.2,0,6.2832);c.fill();
    c.fillStyle=silk;c.beginPath();c.arc(53,-132.5,7.2,Math.PI*1.02,Math.PI*2.05);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.7)';c.fillRect(48,-139,10,1.5);
    c.fillStyle='#17130f';c.beginPath();c.ellipse(60.2,-131.6,4.2,1.5,.15,0,6.2832);c.fill();
    c.fillStyle='rgba(30,40,60,.9)';c.beginPath();c.ellipse(57,-130.8,2.8,1.8,0,0,6.2832);c.fill();
    c.restore();
  }

  /* ---------- Bild ---------- */
  function badge(c,x,y,r,rank){
    var a=['#f6d86b','#e4e8ec','#d79a63','#5f6b75'][Math.min(3,rank-1)],b=['#b8891a','#8d959c','#8a5526','#2f3840'][Math.min(3,rank-1)];
    var gr=c.createRadialGradient(x-r*.3,y-r*.35,1,x,y,r);gr.addColorStop(0,a);gr.addColorStop(1,b);
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x+1,y+r+2,r*.9,r*.28,0,0,6.2832);c.fill();
    c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill();
    c.lineWidth=1.6;c.strokeStyle='rgba(20,14,6,.55)';c.stroke();
    c.fillStyle=rank<4?'#2a1f06':'#fff';c.font='800 '+Math.round(r*1.15)+'px Inter,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(rank),x,y+.7);
  }
  function draw(list){
    if(!W)return;
    var now=performance.now(),dt=lastT?Math.min(.05,(now-lastT)/1000):.016,t=now/1000,i,j;lastT=now;
    cheerV+=(cheerT-cheerV)*.06;
    g.setTransform(1,0,0,1,0,0);g.drawImage(bg,0,0);
    g.setTransform(sc,0,0,sc,0,0);
    /* Wimpel */
    for(i=0;i<poles.length;i++){
      var wv=Math.sin(t*4.2+i*1.7)*2.4,px=poles[i];
      poly(g,[px+1.6,23,px+16+wv*.4,26+wv*.5,px+1.6,31],i%2?'#f1c40f':'#c0392b');
    }
    /* jubelnde Zuschauer */
    if(cheerV>.03){
      for(i=0;i<fans.length;i++){
        var f=fans[i],a=Math.sin(t*6+f.s),h=3+cheerV*5*(.5+.5*a);
        g.strokeStyle=f.c;g.lineWidth=1.7;g.lineCap='round';g.beginPath();g.moveTo(f.x-3,f.y);g.lineTo(f.x-5-a*1.2,f.y-h);g.moveTo(f.x+3,f.y);g.lineTo(f.x+5+a*1.2,f.y-h*.9);g.stroke();
        g.fillStyle=f.k;g.beginPath();g.arc(f.x-5-a*1.2,f.y-h,1.2,0,6.2832);g.arc(f.x+5+a*1.2,f.y-h*.9,1.2,0,6.2832);g.fill();
      }
    }
    for(j=0;j<N;j++){
      var o=list&&list[j]?list[j]:{p:X0,run:0,rank:0},s=LS[j],run=o.run||0;
      if(run>0)ph[j]+=dt*(1.7+.7*run)*run;
      var cx=o.p-134*s;
      /* Schatten */
      var shg=g.createRadialGradient(cx,LY[j]+2,2,cx,LY[j]+2,92*s);
      shg.addColorStop(0,'rgba(20,10,0,.42)');shg.addColorStop(1,'rgba(20,10,0,0)');
      g.save();g.translate(cx,LY[j]+2);g.scale(1,.13);g.translate(-cx,-(LY[j]+2));g.fillStyle=shg;g.beginPath();g.arc(cx,LY[j]+2,92*s,0,6.2832);g.fill();g.restore();
      /* Staub */
      var P=parts[j];
      if(run>.35){spawn[j]-=dt;while(spawn[j]<=0){spawn[j]+=.04+Math.random()*.03;
        P.push({x:cx-52*s+Math.random()*10,y:LY[j]-Math.random()*5*s,vx:-(20+Math.random()*50),vy:-(10+Math.random()*26),r:(2.6+Math.random()*3.2)*s,a:0,l:.7+Math.random()*.5});}}
      for(i=P.length-1;i>=0;i--){var d=P[i];d.a+=dt;if(d.a>=d.l){P.splice(i,1);continue;}
        d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=46*dt;var k2=d.a/d.l;
        g.fillStyle='rgba(214,186,142,'+(.36*(1-k2)*(1-k2)).toFixed(3)+')';g.beginPath();g.arc(d.x,d.y,d.r*(1+k2*2.2),0,6.2832);g.fill();}
      drawHorse(g,{cx:cx,cy:LY[j],s:s,col:COL[j],run:run,ph:ph[j],num:j+1});
      if(o.rank)badge(g,WU-28,LY[j]-30*s,13,o.rank);
    }
    g.setTransform(1,0,0,1,0,0);g.drawImage(fg,0,0);
  }

  var lastList=null,ro=null,busyRO=false;
  function resize(){
    var w=Math.min(host.clientWidth,1200);if(!w||busyRO)return;
    if(Math.abs(w-W)<1&&cv.width)return;
    busyRO=true;W=w;geom();
    var PR=gfxPR(W,Math.round(W*HU/WU)),pw=Math.round(W*PR),ph2=Math.round(W*HU/WU*PR);
    cv.width=bg.width=fg.width=pw;cv.height=bg.height=fg.height=ph2;
    cv.style.width=W+'px';cv.style.height=Math.round(W*HU/WU)+'px';
    sc=pw/WU;g.imageSmoothingQuality='high';
    mkBG();mkFG();
    busyRO=false;draw(lastList);
  }
  if(window.ResizeObserver){ro=new ResizeObserver(function(){resize();});ro.observe(host);}
  return {
    draw:function(list){lastList=list;draw(list);},
    resize:resize,
    cheer:function(v){cheerT=v;},
    reset:function(){for(var q=0;q<N;q++){parts[q].length=0;}cheerT=0;},
    geom:function(){return {X0:X0,FIN:FIN,WU:WU};},
    canvas:cv
  };
}

/* Gerät und Roulette-Layout: Tablets bekommen in den Einstellungen die Wahl zwischen untereinander und nebeneinander. */
function isTablet(){
  try{
    var mn=Math.min(screen.width||0,screen.height||0),touch=(navigator.maxTouchPoints||0)>0||(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
    return touch&&mn>=600&&mn<=1500;
  }catch(e){return false;}
}
function applyLayout(){
  var r=document.documentElement;r.dataset.rl=prefs.rl==='split'?'split':'stack';r.dataset.dev=isTablet()?'tablet':'other';
}
function setupLayout(){
  /* Sprache festlegen, damit der Browser die Seite nicht fälschlich als fremdsprachig einstuft und übersetzt. */
  try{var de=document.documentElement;de.setAttribute('lang','de');de.setAttribute('translate','no');
    if(!document.querySelector('meta[name=google]')){var mt=document.createElement('meta');mt.name='google';mt.content='notranslate';document.head.appendChild(mt);}}catch(e){}
  var sec=$('#set-rl');applyLayout();
  if(!sec)return;
  function sync(){
    sec.hidden=!isTablet();
    $$('[data-rl]',sec).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.rl===prefs.rl?'true':'false');});
  }
  $$('[data-rl]',sec).forEach(function(b){
    b.addEventListener('click',function(){
      prefs.rl=b.dataset.rl==='split'?'split':'stack';savePrefs();applyLayout();sync();sfx.click();
      games.forEach(function(g){if(g.refresh)setTimeout(function(){g.refresh();},60);});
    });
  });
  $('#gear').addEventListener('click',sync);
  window.addEventListener('resize',function(){sync();applyLayout();});
  sync();
}

var games=[];
function reg(g){games.push(g);}

/* =========================================================
   1. ROULETTE (europäisch): 3D-Kessel mit Kugelphysik, Tisch mit Innen- und Außenwetten
   ========================================================= */
reg({id:'roulette',name:'Roulette',min:10,init:function(root){var MIN=this.min;
  var RED={1:1,3:1,5:1,7:1,9:1,12:1,14:1,16:1,18:1,19:1,21:1,23:1,25:1,27:1,30:1,32:1,34:1,36:1};
  var ORDER=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
  var SEG=360/37,R_POCKET=57.6;
  var bets={},last=null,busy=false,hist=[];
  var wAng=rnd(360),pRel=(ORDER.indexOf(rnd(37))+.5)*SEG;
  var CW=1.35,TOT=12+2*CW;
  function nm(c,r){return 3*(c+1)-r;}
  function bx(c){return (CW+c)/TOT*100;}
  function cell(k,label,cls,st,sub){return '<button type="button" class="spot '+(cls||'')+'" data-b="'+k+'" style="'+(st||'')+'"><span class="lb">'+label+'</span>'+(sub?'<small>'+sub+'</small>':'')+'<i class="stk" hidden></i></button>';}
  function hot(nums,x,y,kind,label){nums.sort(function(a,b){return a-b;});return '<button type="button" class="hot '+kind+'" data-b="m:'+nums.join('-')+'" style="left:'+x.toFixed(3)+'%;top:'+y.toFixed(3)+'%" aria-label="'+label+' '+nums.join(', ')+'"><i class="stk" hidden></i></button>';}
  var nums=cell('n0','0','green rl-zero','grid-column:1;grid-row:1/4'),c,r;
  for(r=0;r<3;r++){
    for(c=0;c<12;c++){var n=nm(c,r);nums+=cell('n'+n,n,RED[n]?'red':'black','grid-column:'+(c+2)+';grid-row:'+(r+1));}
    nums+=cell('c'+(3-r),'2 : 1','col2','grid-column:14;grid-row:'+(r+1));
  }
  var hs='';
  for(r=0;r<3;r++)for(c=0;c<11;c++)hs+=hot([nm(c,r),nm(c+1,r)],bx(c+1),(r+.5)/3*100,'hs','Split');
  for(r=0;r<2;r++)for(c=0;c<12;c++)hs+=hot([nm(c,r),nm(c,r+1)],(bx(c)+bx(c+1))/2,(r+1)/3*100,'vs','Split');
  for(r=0;r<2;r++)for(c=0;c<11;c++)hs+=hot([nm(c,r),nm(c+1,r),nm(c,r+1),nm(c+1,r+1)],bx(c+1),(r+1)/3*100,'co','Eck');
  for(c=0;c<12;c++)hs+=hot([3*c+1,3*c+2,3*c+3],(bx(c)+bx(c+1))/2,100,'vs','Straße');
  for(c=0;c<11;c++)hs+=hot([3*c+1,3*c+2,3*c+3,3*c+4,3*c+5,3*c+6],bx(c+1),100,'co','Sechserreihe');
  for(r=0;r<3;r++)hs+=hot([0,nm(0,r)],bx(0),(r+.5)/3*100,'hs','Split');
  hs+=hot([0,1,2],bx(0),200/3,'co','Dreier')+hot([0,2,3],bx(0),100/3,'co','Dreier')+hot([0,1,2,3],bx(0),100,'co','Vierer');
  var low='<div class="rl-low"><span></span>'+cell('d1','1. Dutzend','','grid-column:2/6')+cell('d2','2. Dutzend','','grid-column:6/10')+cell('d3','3. Dutzend','','grid-column:10/14')+'<span></span></div>'+
    '<div class="rl-low rl-eq"><span></span>'+cell('low','1–18','','grid-column:2/4')+cell('even','Gerade','','grid-column:4/6')+cell('red','Rot','red','grid-column:6/8')+cell('black','Schwarz','black','grid-column:8/10')+cell('odd','Ungerade','','grid-column:10/12')+cell('high','19–36','','grid-column:12/14')+'<span></span></div>';
  root.innerHTML='<h2>Roulette</h2><p class="rule">Europäisches Roulette mit einer Null. Zahl 35:1, Split 17:1, Straße 11:1, Eck 8:1, Sechserreihe 5:1, Dutzend und Kolonne 2:1, Rot/Schwarz, Gerade/Ungerade und Hälften 1:1. Tippe auf ein Feld oder auf die Linien und Ecken dazwischen, um den gewählten Jeton zu setzen.</p>'+
   '<div class="rl-grid"><div class="rl-left"><div class="rl-host" id="rl-host"></div>'+
   '<div class="big-res num" id="rl-res">–</div><div class="hist" id="rl-hist"></div><div class="msg" id="rl-msg">Setze deine Jetons und drehe das Rad.</div></div>'+
   '<div class="rl-right"><div class="scroll-x"><div class="rl-felt"><div class="rl-board" id="rl-board"><div class="rl-nums">'+nums+hs+'</div>'+low+'</div></div></div><p class="rl-hint">↔ Tisch seitlich wischen, um alle Felder zu sehen</p>'+
   '<div class="controls" style="margin-top:16px"><button class="btn primary" id="rl-spin" type="button">Drehen</button><button class="btn" id="rl-clear" type="button">Einsätze löschen</button><button class="btn" id="rl-again" type="button">Letzte Einsätze</button><div class="stake">Auf dem Tisch: <b id="rl-tot">0,00 €</b></div></div></div></div>';
  var board=$('#rl-board',root),msg=$('#rl-msg',root),scene=RouletteScene($('#rl-host',root),ORDER,RED);
  function rest(){scene.draw(wAng,{rho:R_POCKET,ang:wAng+pRel,h:0});}
  rest();

  /* Bewegungsplan: Kugel läuft auf der Bahn, fällt ab, springt über die Stege und bleibt in der Tasche liegen. */
  function mkPlan(n){
    var WK=4.6,T=reduced?.35:7.6,td=T*.6,L=(T-td)*.74,pa=(ORDER.indexOf(n)+.5)*SEG;
    var W0=wAng,AW=520+rnd(200),om0=1250,tau=td/1.2,A=om0*tau;
    function Wf(t){var p=Math.min(1,t/T);return W0+AW*(1-Math.pow(1-p,WK));}
    function Wv(t){var p=Math.min(1,t/T);return AW*WK*Math.pow(1-p,WK-1)/T;}
    var vd=-(om0*Math.exp(-td/tau)+Wv(td)),Dd=-vd*L/2.5,m=vd*L;
    var Bd=Wf(td)+pa+Dd;
    var C=[0,.15,.27,.37,.45,.52,.58,.64],HH=[7,4.4,2.8,1.7,1,.55,.28];
    function hop(u){ // u in 0..1 (Anteil von L)
      for(var i=0;i<HH.length;i++)if(u>=C[i]&&u<C[i+1]){var x=(u-C[i])/(C[i+1]-C[i]);return HH[i]*4*x*(1-x);}
      return 0;
    }
    function at(t){
      var W=Wf(t),B,rho,h=0;
      if(t<=td){B=Bd+A*(Math.exp(-t/tau)-Math.exp(-td/tau));rho=78-4*Math.pow(t/td,3);}
      else{
        var u=Math.min(1,(t-td)/L),h00=2*u*u*u-3*u*u+1,h10=u*u*u-2*u*u+u,D=Dd*h00+m*h10;
        var q=Math.min(1,u/.3);rho=R_POCKET+(74-R_POCKET)*(1-q*q*(3-2*q));
        var te=t-td-L;if(te>0)D+=.35*Math.exp(-te*10)*Math.sin(te*30);
        B=W+pa+D;h=hop(u);
      }
      return {W:W,ball:{rho:rho,ang:B,h:h}};
    }
    /* Ton-Plan: Geschwindigkeit der Kugel, Drehung und Aufprallzeitpunkte */
    var step=.04,spd=[],rev=[],ang=[],wsp=[];
    for(var t=0;t<=T+.0001;t+=step){
      var v=t<=td?om0*Math.exp(-t/tau)/om0:0;
      spd.push(v);rev.push(v*om0/360);ang.push(at(t).ball.ang);wsp.push(Wv(t)/260);
    }
    var hops=[];for(var i=0;i<C.length;i++)hops.push({t:td+C[i]*L,v:i===0?1:Math.max(.12,HH[Math.min(i,HH.length-1)]/7+.12),metal:i<3});
    var tail=[td+L+.12,td+L+.3,td+L+.62];
    return {T:T,td:td,L:L,at:at,pa:pa,audio:{T:T,step:step,spd:spd,rev:rev,ang:ang,wsp:wsp,hops:hops,tail:tail,td:td}};
  }
  function spinTo(n){
    return new Promise(function(res){
      var pl=mkPlan(n),t0=performance.now();
      if(reduced){var f=pl.at(pl.T);wAng=f.W;pRel=pl.pa;rest();res();return;}
      sfx.rball(pl.audio);
      function f(now){
        var t=Math.min(pl.T,(now-t0)/1000),o=pl.at(t);
        wAng=o.W;scene.draw(o.W,o.ball);
        if(t<pl.T)raf(f);
        else{wAng=((o.W%360)+360)%360;pRel=pl.pa;rest();res();}
      }
      raf(f);
    });
  }
  function mult(k,n){
    if(k.charAt(0)==='n')return (+k.slice(1)===n)?36:0;
    if(k.charAt(0)==='m'&&k.charAt(1)===':'){var set=k.slice(2).split('-').map(Number);return set.indexOf(n)>=0?36/set.length:0;}
    if(n===0)return 0;
    switch(k){case 'red':return RED[n]?2:0;case 'black':return RED[n]?0:2;case 'even':return n%2===0?2:0;case 'odd':return n%2===1?2:0;
      case 'low':return n<=18?2:0;case 'high':return n>=19?2:0;case 'd1':return n<=12?3:0;case 'd2':return (n>12&&n<=24)?3:0;case 'd3':return n>24?3:0;
      case 'c1':return n%3===1?3:0;case 'c2':return n%3===2?3:0;case 'c3':return n%3===0?3:0;}
    return 0;
  }
  function paint(){
    $$('.spot,.hot',board).forEach(function(b){fillStk($('.stk',b),bets[b.dataset.b]);});
    $('#rl-tot',root).textContent=fmt(sum(bets));
  }
  function clearHit(){$$('.hit',board).forEach(function(b){b.classList.remove('hit');});}
  board.addEventListener('click',function(e){
    var b=e.target.closest('.spot,.hot');if(!b||busy||!b.dataset.b)return;
    if(!afford(chip))return;clearHit();sfx._rl=1;addBal(-chip);sfx._rl=0;bets[b.dataset.b]=r2((bets[b.dataset.b]||0)+chip);paint();
  });
  $('#rl-clear',root).addEventListener('click',function(){if(busy)return;addBal(sum(bets));bets={};paint();});
  $('#rl-again',root).addEventListener('click',function(){
    if(busy||!last)return;var t=sum(last);
    addBal(sum(bets));bets={};if(!afford(t)){paint();return;}clearHit();sfx._rl=1;addBal(-t);sfx._rl=0;for(var k in last)bets[k]=last[k];paint();
  });
  $('#rl-spin',root).addEventListener('click',async function(){
    if(busy)return;var stake=sum(bets);if(stake<MIN){setMsg(msg,'Mindesteinsatz: '+fmt(MIN)+'. Setze mehr Jetons.');return;}
    busy=true;clearHit();var res=$('#rl-res',root);res.textContent='…';res.style.color='';setMsg(msg,'Nichts geht mehr … die Kugel rollt.');
    var n=rnd(37);await spinTo(n);
    res.textContent=n;res.style.color=n===0?'#62d48c':(RED[n]?'#ff7a6b':'#f3edda');
    var b=$('[data-b="n'+n+'"]',board);if(b)b.classList.add('hit');
    var ret=0;for(var k in bets)ret+=bets[k]*mult(k,n);ret=r2(ret);
    if(ret>0)addBal(ret);
    hist.unshift(n);hist=hist.slice(0,14);
    $('#rl-hist',root).innerHTML=hist.map(function(x){return '<i style="background:'+(x===0?'#1d7a47':RED[x]?'#a5271d':'#2a2e2c')+'">'+x+'</i>';}).join('');
    sfx.rlRes(r2(ret-stake));
    netMsg(msg,r2(ret-stake),'Zahl '+n+(n===0?' (Grün).':RED[n]?' (Rot).':' (Schwarz).'),true);
    last=bets;bets={};paint();busy=false;
  });
  this.held=function(){return sum(bets);};
  this.reset=function(){bets={};paint();};
  this.refresh=function(){scene.resize();};
}});

/* =========================================================
   2. BLACKJACK
   ========================================================= */
reg({id:'blackjack',name:'Blackjack',min:20,init:function(root){var MIN=this.min;
  var shoe=[];function newShoe(){shoe=[];for(var i=0;i<6;i++)shoe=shoe.concat(deck());shuffle(shoe);}
  function draw(){if(shoe.length<60)newShoe();return shoe.pop();}
  function cv(c){return c.r===14?11:(c.r>=10?10:c.r);}
  function val(cards){var t=0,a=0;cards.forEach(function(c){t+=cv(c);if(c.r===14)a++;});while(t>21&&a>0){t-=10;a--;}return {t:t,soft:a>0};}
  var st={phase:'bet',bet:0,hands:[],dealer:[],cur:0,split:false};
  root.innerHTML='<h2>Blackjack</h2><p class="rule">Sechs Decks, Dealer zieht bis 17 und bleibt bei Soft 17 stehen. Blackjack zahlt 3:2, Verdoppeln und Teilen sind erlaubt. Der Einsatz wird mit den Jetons aufgebaut.</p>'+
   '<div class="seat"><h3>Dealer</h3><div class="hand" id="bj-d"></div><div class="total" id="bj-dt"></div></div>'+
   '<div class="seat"><h3>Deine Hand</h3><div id="bj-p"></div></div>'+
   '<div class="msg" id="bj-msg"></div><div class="controls" id="bj-ctl"></div>';
  var msg=$('#bj-msg',root);
  function curHand(){return st.hands[st.cur];}
  function render(){
    var hideHole=st.phase==='play';
    syncHand($('#bj-d',root),st.dealer,function(i){return hideHole&&i===1;},90);
    $('#bj-dt',root).textContent=st.dealer.length?(hideHole?'Zeigt '+cv(st.dealer[0])+(st.dealer[0].r===14?' (Ass)':''):'Summe '+val(st.dealer).t):'';
    var pbox=$('#bj-p',root);
    while(pbox.children.length>st.hands.length)pbox.removeChild(pbox.lastChild);
    st.hands.forEach(function(h,i){
      var w=pbox.children[i];
      if(!w){w=document.createElement('div');w.className='bj-hand';w.innerHTML='<div class="hand"></div><div class="total"></div>';pbox.appendChild(w);}
      syncHand(w.firstChild,h.cards,null,0);
      var v=val(h.cards);
      w.lastChild.textContent='Summe '+v.t+(v.soft&&v.t<=21?' (weich)':'')+' · Einsatz '+fmt(h.bet)+(h.res?' · '+h.res:'');
      w.classList.toggle('active',st.phase==='play'&&i===st.cur&&st.hands.length>1);
    });
    var ctl=$('#bj-ctl',root),h='';
    if(st.phase==='bet'){
      h='<button class="btn primary" data-a="deal" type="button"'+(st.bet<MIN?' disabled':'')+'>Austeilen</button><button class="btn" data-a="add" type="button">'+(allIn?'All-in':'+ '+chip+' €')+'</button><button class="btn" data-a="clr" type="button">Einsatz löschen</button><div class="stake">Einsatz: <b>'+fmt(st.bet)+'</b></div>';
    }else if(st.phase==='play'){
      var hd=curHand(),aff=hd.bet<=room()+0.004,canD=hd.cards.length===2&&aff,canS=aff&&!st.split&&hd.cards.length===2&&cv(hd.cards[0])===cv(hd.cards[1]);
      h='<button class="btn primary" data-a="hit" type="button">Karte</button><button class="btn" data-a="stand" type="button">Halten</button><button class="btn" data-a="dbl" type="button"'+(canD?'':' disabled')+'>Verdoppeln</button><button class="btn" data-a="spl" type="button"'+(canS?'':' disabled')+'>Teilen</button>';
    }else if(st.phase==='done'){
      h='<button class="btn primary" data-a="again" type="button">Gleicher Einsatz ('+fmt(st.bet)+')</button><button class="btn" data-a="new" type="button">Neuer Einsatz</button>';
    }
    ctl.innerHTML=h;
  }
  function deal(){
    if(st.bet<MIN){toast('Mindesteinsatz: '+fmt(MIN));return;}if(!afford(st.bet))return;
    addBal(-st.bet);st.split=false;st.cur=0;
    $('#bj-d',root).innerHTML='';$('#bj-p',root).innerHTML='';
    st.hands=[{cards:[draw(),draw()],bet:st.bet,done:false,res:''}];st.dealer=[draw(),draw()];
    var pBJ=val(st.hands[0].cards).t===21,dBJ=val(st.dealer).t===21;
    if(pBJ||dBJ){
      st.phase='done';var h=st.hands[0],ret=0,txt;
      if(pBJ&&dBJ){ret=h.bet;txt='Beide Blackjack. Push.';h.res='Push';}
      else if(pBJ){ret=h.bet*2.5;txt='Blackjack! Zahlt 3:2.';h.res='Blackjack';}
      else{txt='Dealer hat Blackjack.';h.res='verloren';}
      if(ret>0)addBal(ret);netMsg(msg,r2(ret-h.bet),txt);
    }else{st.phase='play';setMsg(msg,'Du bist dran.');}
    render();
  }
  function next(){
    while(st.cur<st.hands.length&&st.hands[st.cur].done)st.cur++;
    if(st.cur>=st.hands.length){dealerPlay();return;}
    render();
  }
  async function dealerPlay(){
    st.phase='dealer';render();setMsg(msg,'Der Dealer deckt auf …');
    await wait(1000);
    var anyLive=st.hands.some(function(h){return val(h.cards).t<=21;});
    if(anyLive){while(val(st.dealer).t<17){st.dealer.push(draw());render();await wait(800);}}
    var dt=val(st.dealer).t,totalBet=0,ret=0;
    st.hands.forEach(function(h){
      var pt=val(h.cards).t;totalBet+=h.bet;
      if(pt>21){h.res='Bust';}
      else if(dt>21||pt>dt){h.res='gewonnen';ret+=h.bet*2;}
      else if(pt===dt){h.res='Push';ret+=h.bet;}
      else h.res='verloren';
    });
    if(ret>0)addBal(ret);
    st.phase='done';
    netMsg(msg,r2(ret-totalBet),dt>21?'Dealer Bust ('+dt+').':'Dealer '+dt+'.');
    render();
  }
  function hit(){var h=curHand();h.cards.push(draw());var t=val(h.cards).t;if(t>=21){h.done=true;next();}else render();}
  $('#bj-ctl',root).addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||b.disabled)return;var a=b.dataset.a;
    if(a==='add'){var add=allIn?r2(room()-st.bet):chip;if(add<=0){toast('Schon alles gesetzt');return;}if(!afford(r2(st.bet+add)))return;st.bet=r2(st.bet+add);render();}
    else if(a==='clr'){st.bet=0;render();}
    else if(a==='deal')deal();
    else if(a==='hit')hit();
    else if(a==='stand'){curHand().done=true;next();}
    else if(a==='dbl'){var h=curHand();if(!afford(h.bet))return;addBal(-h.bet);h.bet=r2(h.bet*2);h.cards.push(draw());h.done=true;next();}
    else if(a==='spl'){var h=curHand();if(!afford(h.bet))return;addBal(-h.bet);st.split=true;
      var c2=h.cards.pop();st.hands.splice(st.cur+1,0,{cards:[c2],bet:h.bet,done:false,res:''});
      h.cards.push(draw());st.hands[st.cur+1].cards.push(draw());
      st.hands.forEach(function(x){if(val(x.cards).t===21)x.done=true;});next();}
    else if(a==='again'){if(!afford(st.bet)){st.phase='bet';st.bet=0;render();return;}st.phase='bet';deal();}
    else if(a==='new'){st.phase='bet';st.bet=0;st.hands=[];st.dealer=[];setMsg(msg,'Baue deinen Einsatz auf und tippe auf Austeilen.');render();}
  });
  onChip(function(){if(st.phase==='bet')render();});
  setMsg(msg,'Baue deinen Einsatz auf und tippe auf Austeilen.');render();
  this.held=function(){var t=0;if(st.phase==='play'||st.phase==='dealer')st.hands.forEach(function(h){t+=h.bet;});return t;};
  this.reset=function(){st={phase:'bet',bet:0,hands:[],dealer:[],cur:0,split:false};$('#bj-d',root).innerHTML='';$('#bj-p',root).innerHTML='';setMsg(msg,'Baue deinen Einsatz auf und tippe auf Austeilen.');render();};
}});

/* =========================================================
   Texas Hold'em: Handauswertung, Gewinnchance, Nebenpots
   ========================================================= */
var HN=['Hohe Karte','Ein Paar','Zwei Paare','Drilling','Straße','Flush','Full House','Vierling','Straight Flush'];
function strHigh(has){
  for(var h=14;h>=6;h--)if(has[h]&&has[h-1]&&has[h-2]&&has[h-3]&&has[h-4])return h;
  if(has[14]&&has[2]&&has[3]&&has[4]&&has[5])return 5;
  return 0;
}
function sc5(cat,a){return cat*759375+(a[0]||0)*50625+(a[1]||0)*3375+(a[2]||0)*225+(a[3]||0)*15+(a[4]||0);}
/* Beste Fünf-Karten-Hand aus bis zu sieben Karten als einzelne Zahl: höher ist besser. */
function eval7(cs){
  var rc=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],sc=[0,0,0,0],i,r,c;
  for(i=0;i<cs.length;i++){c=cs[i];rc[c.r]++;sc[c.s]++;}
  var fs=-1;for(i=0;i<4;i++)if(sc[i]>=5)fs=i;
  var fr=[];
  if(fs>=0){
    var has=[];for(i=0;i<15;i++)has.push(false);
    for(i=0;i<cs.length;i++)if(cs[i].s===fs){has[cs[i].r]=true;fr.push(cs[i].r);}
    var sh=strHigh(has);if(sh)return sc5(8,[sh]);
    fr.sort(function(a,b){return b-a;});
  }
  var quads=[],trips=[],pairs=[],all=[];
  for(r=14;r>=2;r--){if(!rc[r])continue;all.push(r);if(rc[r]===4)quads.push(r);else if(rc[r]===3)trips.push(r);else if(rc[r]===2)pairs.push(r);}
  function kick(ex,n){var o=[];for(var j=0;j<all.length&&o.length<n;j++)if(ex.indexOf(all[j])<0)o.push(all[j]);return o;}
  if(quads.length)return sc5(7,[quads[0]].concat(kick([quads[0]],1)));
  if(trips.length&&(trips.length>1||pairs.length))return sc5(6,[trips[0],Math.max(trips[1]||0,pairs[0]||0)]);
  if(fs>=0)return sc5(5,fr.slice(0,5));
  var hs=[];for(i=0;i<15;i++)hs.push(rc[i]>0);
  var st=strHigh(hs);if(st)return sc5(4,[st]);
  if(trips.length)return sc5(3,[trips[0]].concat(kick([trips[0]],2)));
  if(pairs.length>=2)return sc5(2,[pairs[0],pairs[1]].concat(kick([pairs[0],pairs[1]],1)));
  if(pairs.length===1)return sc5(1,[pairs[0]].concat(kick([pairs[0]],3)));
  return sc5(0,all.slice(0,5));
}
function handName(sc){var cat=Math.floor(sc/759375);if(cat===8&&Math.floor(sc/50625)%15===14)return 'Royal Flush';return HN[cat];}
/* Monte-Carlo: Wie oft gewinnt die Hand gegen nOpp zufällige Gegnerhände? (Unentschieden zählen anteilig.) */
function equity(hole,board,nOpp,iters){
  var used={},pool=[],i,r,s;
  hole.concat(board).forEach(function(c){used[c.r*4+c.s]=1;});
  for(s=0;s<4;s++)for(r=2;r<=14;r++)if(!used[r*4+s])pool.push({r:r,s:s});
  var need=5-board.length,m=need+2*nOpp,wins=0;
  for(var it=0;it<iters;it++){
    for(i=0;i<m;i++){var k=i+Math.floor(Math.random()*(pool.length-i)),t=pool[i];pool[i]=pool[k];pool[k]=t;}
    var b=board.slice();for(i=0;i<need;i++)b.push(pool[i]);
    var my=eval7(hole.concat(b)),lose=false,ties=0;
    for(var o=0;o<nOpp;o++){var sc=eval7([pool[need+2*o],pool[need+2*o+1]].concat(b));if(sc>my){lose=true;break;}if(sc===my)ties++;}
    if(!lose)wins+=1/(ties+1);
  }
  return wins/iters;
}
/* Haupt- und Nebenpots aus den Einsatzständen (p.tot) der Spieler; gepasste Spieler zahlen ein, gewinnen aber nichts. */
function buildPots(pl){
  var lv=[];pl.forEach(function(p){if(p.tot>0&&lv.indexOf(p.tot)<0)lv.push(p.tot);});
  lv.sort(function(a,b){return a-b;});
  var prev=0,pots=[];
  lv.forEach(function(L){
    var amt=0;pl.forEach(function(p){amt+=Math.max(0,Math.min(p.tot,L)-prev);});
    var el=pl.filter(function(p){return !p.fold&&p.tot>=L;});
    if(amt>0){if(!el.length&&pots.length)pots[pots.length-1].amt+=amt;else pots.push({amt:amt,el:el});}
    prev=L;
  });
  return pots;
}

/* =========================================================
   POKER (Texas Hold'em, No Limit): gegen Bots oder mit einem Freund am selben Gerät
   ========================================================= */
reg({id:'poker',name:'Poker',min:100,badge:'Texas Hold’em · Buy-in ab 100 €',init:function(root){
  var LEVELS=[{sb:2,bb:4,buy:100,name:'Kleine Blinds'},{sb:10,bb:20,buy:400,name:'Mittlere Blinds'},{sb:50,bb:100,buy:2000,name:'Hohe Blinds'}];
  var BOTN=['Lena','Marco','Sofia','Jonas','Ayla','Felix','Nora','Tim'];
  var POS={2:[[50,84],[50,13]],3:[[50,84],[17,32],[83,32]],4:[[50,85],[14,55],[50,12],[86,55]],5:[[50,85],[14,64],[27,20],[73,20],[86,64]],
    6:[[50,87],[12,66],[15,28],[50,12],[85,28],[88,66]],
    8:[[50,88],[17,77],[10,51],[17,23],[50,14],[83,23],[90,51],[83,77]]};
  var SIZES=[2,3,4,6,8];
  var PF90=[0,.632,.447,.348,.285,.240,.208,.187],PF80=[0,.582,.398,.306,.253,.212,.180,.156],PF70=[0,.548,.369,.283,.228,.190,.160,.138];
  var cfg={level:0,size:4,friend:false,fname:'Freund',all:false},T=null,seats=[];
  function niceBB(x){var e=Math.pow(10,Math.floor(Math.log(x)/Math.LN10)),m=x/e;return (m>=5?5:(m>=2?2:1))*e;}
  /* Aktueller Tisch. Mit "Alles" geht das ganze Guthaben samt freiem Kreditrahmen an den Tisch; die Blinds wachsen mit (etwa 100 Big Blinds). */
  function curLv(){
    var l=LEVELS[cfg.level];if(!cfg.all)return l;
    var buy=Math.max(l.buy,Math.floor(room())),bb=Math.max(l.bb,niceBB(buy/100));
    return {sb:bb/2,bb:bb,buy:buy,name:l.name};
  }
  function botCount(){return cfg.size-1-(cfg.friend?1:0);}
  var FEM={Lena:1,Sofia:1,Ayla:1,Nora:1};
  function f0(n){return Math.round(n).toLocaleString('de-DE')+' €';}
  root.innerHTML='<h2>Poker</h2><p class="rule">Texas Hold’em ohne Limit. Jeder bekommt zwei verdeckte Karten, dazu kommen fünf gemeinsame. Die beste Fünf-Karten-Hand gewinnt den Pot. Du spielst gegen bis zu sieben Bots (Tisch mit 2 bis 8 Spielern) oder zusammen mit einem Freund am selben Gerät: Dann gebt ihr das Gerät reihum weiter, und jeder sieht seine Karten nur, wenn er dran ist. Dein Buy-in kommt von deinem Guthaben, beim Aufstehen bekommst du deinen Stapel zurück. Die Chips der Bots und des Freundes stellt das Casino.</p>'+
   '<div id="pk-setup"></div>'+
   '<div id="pk-game" hidden><div class="pk" id="pk"><div class="pk-felt"><div class="pk-board"><div class="hand" id="pk-comm"></div><div class="pk-pot">Pot <b id="pk-pot">0 €</b></div></div></div></div>'+
   '<div class="msg" id="pk-msg"></div><div class="controls pk-ctl" id="pk-ctl"></div></div>';
  var msg=$('#pk-msg',root),comm=$('#pk-comm',root),felt=$('.pk-felt',root);

  /* ----- Einrichtung ----- */
  function setup(){
    var lv=curLv(),h='<div class="sub">Tisch</div><div class="pk-opts">';
    LEVELS.forEach(function(l,i){h+='<button type="button" class="opt" data-lv="'+i+'" aria-pressed="'+(i===cfg.level)+'">'+l.name+' '+l.sb+'/'+l.bb+'<small>Buy-in '+f0(l.buy)+'</small></button>';});
    h+='</div><div class="sub">Buy-in</div><div class="pk-opts"><button type="button" class="opt" id="pk-b0" aria-pressed="'+!cfg.all+'">Standard<small>'+f0(LEVELS[cfg.level].buy)+'</small></button>'+
      '<button type="button" class="opt" id="pk-b1" aria-pressed="'+cfg.all+'">Alles rein (All-in)<small>'+f0(Math.max(LEVELS[cfg.level].buy,Math.floor(room())))+' inkl. Kreditrahmen</small></button>';
    h+='</div><div class="sub">Spieler am Tisch (inklusive dir)</div><div class="pk-opts">';
    SIZES.forEach(function(z){h+='<button type="button" class="opt" data-size="'+z+'" aria-pressed="'+(z===cfg.size)+'">'+z+' Spieler</button>';});
    h+='</div><div class="sub">Freund am selben Gerät</div><div class="pk-opts pk-fr"><button type="button" class="opt" id="pk-fr" aria-pressed="'+cfg.friend+'">'+(cfg.friend?'Ja, ein Freund spielt mit':'Nein, nur ich')+'</button>'+
      (cfg.friend?'<input type="text" id="pk-fn" maxlength="12" value="'+cfg.fname.replace(/"/g,'')+'" aria-label="Name deines Freundes">':'')+'</div>';
    var nb=botCount();
    h+='<div class="controls" style="margin-top:14px"><button class="btn primary" id="pk-sit" type="button"'+'>Platz nehmen · '+f0(lv.buy)+'</button><div class="stake">'+cfg.size+' Spieler · '+(nb===1?'1 Bot':nb+' Bots')+(cfg.friend?' · '+cfg.fname.replace(/[<>&"]/g,''):'')+' · Blinds '+lv.sb+'/'+lv.bb+'</div></div>';
    $('#pk-setup',root).innerHTML=h;
  }
  $('#pk-setup',root).addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.lv!==undefined){cfg.level=+b.dataset.lv;setup();}
    else if(b.dataset.size!==undefined){cfg.size=+b.dataset.size;setup();}
    else if(b.id==='pk-fr'){cfg.friend=!cfg.friend;setup();}
    else if(b.id==='pk-b0'){cfg.all=false;setup();}
    else if(b.id==='pk-b1'){cfg.all=true;setup();}
    else if(b.id==='pk-sit')sit();
  });
  $('#pk-setup',root).addEventListener('input',function(e){if(e.target.id==='pk-fn')cfg.fname=e.target.value.trim()||'Freund';});

  /* ----- Sitzung ----- */
  function isH(p){return p.human;}
  function alive(){return T.pl.filter(function(p){return !p.fold;});}
  function canAct(p){return !p.fold&&!p.allin;}
  function potTotal(){var t=0;T.pl.forEach(function(p){t+=p.tot;});return t;}
  function syncTable(){state.table=T.pl[0].stack;noteHi();showBal();save();}
  function mkPlayers(lv){
    var pl=[],fn=(cfg.fname||'').toLowerCase(),names=shuffle(BOTN.filter(function(x){return !cfg.friend||x.toLowerCase()!==fn;}));
    pl.push({name:'Du',human:true,stack:lv.buy});
    if(cfg.friend)pl.push({name:cfg.fname||'Freund',human:true,friend:true,stack:lv.buy});
    for(var i=0;i<botCount();i++)pl.push({name:names[i],bot:true,stack:lv.buy,tight:.86+Math.random()*.3,aggr:.2+Math.random()*.42,trust:.6+Math.random()*.34});
    pl.forEach(function(p,i){p.idx=i;p.cards=[];p.bet=0;p.tot=0;p.fold=false;p.allin=false;p.acted=false;p.st='';p.win=0;p.start=p.stack;p.role='';});
    return pl;
  }
  function buildSeats(){
    felt.querySelectorAll('.pk-seat').forEach(function(s){s.remove();});seats=[];
    var pos=POS[T.pl.length];$('#pk',root).className='pk n'+T.pl.length;
    T.pl.forEach(function(p,i){
      var s=document.createElement('div');s.className='pk-seat';s.style.setProperty('--x',pos[i][0]);s.style.setProperty('--y',pos[i][1]);
      s.innerHTML='<div class="pk-tag"><span class="nm-row"><i class="dbtn" hidden></i><b class="nm"></b></span><span class="stk2"></span></div><div class="hand"></div><div class="pk-bet" hidden></div><div class="pk-st"></div>';
      felt.appendChild(s);seats.push(s);
    });
  }
  function showCards(p){
    if(T.reveal&&!p.fold)return true;
    if(!p.human)return false;
    if(T.humans===1)return true;
    return T.viewer===p.idx;
  }
  function render(){
    T.pl.forEach(function(p){
      var s=seats[p.idx];
      syncHand($('.hand',s),p.cards,function(){return !showCards(p);},p.idx*210);
      $('.nm',s).textContent=p.name;$('.stk2',s).textContent=f0(p.stack);
      var d=$('.dbtn',s);d.hidden=!p.role;d.textContent=p.role;
      var b=$('.pk-bet',s);b.hidden=!(p.bet>0);b.textContent=f0(p.bet);
      $('.pk-st',s).textContent=p.st||'';
      s.classList.toggle('mine',p.human&&showCards(p));s.classList.toggle('fold',p.fold);s.classList.toggle('turn',T.turn===p.idx);s.classList.toggle('win',p.win>0&&T.phase==='done');
    });
    syncHand(comm,T.board,null,0);
    $('#pk-pot',root).textContent=f0(potTotal());
  }
  function sit(){
    var lv=curLv();
    if(!afford(lv.buy))return;
    addBal(-lv.buy);state.table=lv.buy;save();
    T={lv:lv,pl:mkPlayers(lv),btn:-1,board:[],cur:0,minRaise:lv.bb,street:0,dead:false,viewer:0,reveal:false,phase:'between',rv:0,turn:-1,hands:0,waiting:null,agg:null,nAgg:0,trustAdj:0,bigH:false};
    T.humans=T.pl.filter(isH).length;T.viewer=T.humans===1?0:-1;
    buildSeats();render();showBal();
    $('#pk-setup',root).hidden=true;$('#pk-game',root).hidden=false;
    setMsg(msg,'Alle sitzen. Tippe auf „Hand austeilen“.');ctl();
  }
  function leave(){
    if(!T||T.phase==='hand')return;
    var t=T.pl[0].stack;T.dead=true;T=null;state.table=0;
    if(t>0)addBal(t);else{showBal();save();}
    sfx.chips(4);toast('Aufgestanden. Ausgezahlt: '+fmt(t));
    $('#pk-game',root).hidden=true;$('#pk-setup',root).hidden=false;setup();checkOver();
  }
  function rebuy(){
    var hu=T.pl[0],want=T.lv.buy-hu.stack;if(want<=0)return;
    var amt=Math.min(want,Math.floor(room()));
    if(pendingOver||state.over)return;
    if(amt<T.lv.bb){toast('Nicht genug Guthaben zum Nachkaufen');return;}
    addBal(-amt);hu.stack+=amt;syncTable();render();ctl();
    setMsg(msg,'Du hast '+f0(amt)+' nachgekauft.');
  }

  /* ----- Einsätze ----- */
  function commit(p,amt){
    amt=Math.max(0,Math.min(amt,p.stack));
    p.stack-=amt;p.bet+=amt;p.tot+=amt;if(p.stack===0)p.allin=true;
    if(p.idx===0)syncTable();
    return amt;
  }
  function say(t,cls){setMsg(msg,t,cls);}
  function apply(p,a){
    var toCall=Math.max(0,T.cur-p.bet),pl=T.pl;
    if(a.t==='fold'){p.fold=true;p.st='Passt';sfx.flip();say(p.name+' passt.'+(a.note?' '+a.note:''));}
    else if(a.t==='check'||(a.t==='call'&&toCall===0)){p.acted=true;p.st='Check';sfx.check();say(p.name+' schiebt (Check).');}
    else if(a.t==='call'){var amt=commit(p,toCall);p.acted=true;p.st=p.allin?'All-in':'Call '+f0(amt);sfx.chip();say(p.name+(p.allin?' geht All-in mit ':' geht mit ')+f0(amt)+'.'+(a.note?' '+a.note:''));}
    else{
      var maxTo=p.bet+p.stack,to=Math.min(Math.max(a.to,T.cur+1),maxTo);
      if(to<=T.cur){apply(p,{t:'call'});return;}
      var opened=T.cur===0,inc=to-T.cur;
      var potB=potTotal(),put=to-p.bet;
      if(p.human&&(T.street===0?to>=8*T.lv.bb:put>=.6*Math.max(potB,T.lv.bb)))T.bigH=true;
      commit(p,to-p.bet);if(inc>=T.minRaise)T.minRaise=inc;T.agg=p;T.nAgg++;
      T.cur=Math.max(T.cur,p.bet);
      pl.forEach(function(q){if(q!==p)q.acted=false;});p.acted=true;
      p.st=p.allin?'All-in '+f0(p.bet):(opened?'Setzt ':'Erhöht auf ')+f0(p.bet);
      sfx.chips(p.allin?6:2);say(p.name+(p.allin?' geht All-in mit ':(opened?' setzt ':' erhöht auf '))+f0(p.bet)+'.');
    }
  }

  /* ----- Bot-Entscheidung ----- */
  /* Wie stark wirkt der aktuelle Einsatz? Wer viel Geld setzt, hat meist auch etwas in der Hand: Je größer der Einsatz im Verhältnis zum Pot
     (vor dem Flop: zum Big Blind), desto stärker rechnet ein Bot mit einem guten Blatt des Setzers. Das schlägt auf seine Gewinnchance durch. */
  function pressureFor(p){
    var toCall=Math.min(Math.max(0,T.cur-p.bet),p.stack),ag=T.agg;
    if(!ag||ag===p||toCall<=0)return {d:0,frac:0,ag:null};
    var bb=T.lv.bb,pot=potTotal(),frac;
    if(T.street===0)frac=Math.max(0,Math.min(1.6,(T.cur/bb-2.5)/10));
    else frac=Math.min(1.6,toCall/Math.max(bb,pot-toCall));
    var tr=p.trust+(ag.human?T.trustAdj:0),re=Math.max(0,Math.min(2,T.nAgg-1));
    var d=Math.max(0,tr)*(.02+.30*frac/1.6*(1+.1*T.street)+.05*re);
    return {d:d,frac:frac,ag:ag};
  }
  function botDecide(p){
    var opp=Math.max(1,T.pl.filter(function(q){return q!==p&&!q.fold;}).length),q=Math.min(7,opp),pf=T.board.length===0;
    var toCall=Math.min(Math.max(0,T.cur-p.bet),p.stack),fair=1/(opp+1),pot=potTotal(),bb=T.lv.bb,sb=T.lv.sb,maxTo=p.bet+p.stack;
    var raw=equity(p.cards,T.board,opp,(pf?240:280)+30*opp)+(Math.random()-.5)*.07*(.4+fair);
    var pr=pressureFor(p),e=raw-pr.d*(1-raw)*2,req=toCall/((pot+toCall*(1+.5*(opp-1)))||1);
    var canRaise=p.stack>toCall&&T.pl.some(function(o){return o!==p&&canAct(o);});
    function toR(to){to=Math.round(to/sb)*sb;return Math.min(maxTo,Math.max(to,Math.min(maxTo,T.cur+T.minRaise)));}
    function rt(frac){return toR(T.cur+Math.max(T.minRaise,Math.round((pot+toCall)*frac)));}
    var note=pr.frac>=.55&&pr.ag;
    function fold(){return {t:'fold',note:note?(pr.ag.name==='Du'?'Dein':pr.ag.name+'s')+' großer Einsatz wirkt zu stark.':''};}
    function call(){return {t:'call',note:note&&raw>=req+.04?(pr.ag.name==='Du'?'Dein':pr.ag.name+'s')+' Einsatz überzeugt '+(FEM[p.name]?'sie':'ihn')+' nicht.':''};}
    if(pf){
      var unopened=T.nAgg===0&&T.cur<=bb;
      if(unopened){
        var open=function(){return toR(T.cur+bb*(1.4+Math.random()*1.4));};
        if(canRaise&&raw>=PF90[q]&&Math.random()<.85)return {t:'raise',to:open()};
        if(canRaise&&raw>=PF80[q]&&Math.random()<.2+p.aggr)return {t:'raise',to:open()};
        if(toCall<=0){
          if(canRaise&&raw>=PF70[q]&&Math.random()<p.aggr*.5)return {t:'raise',to:open()};
          return {t:'check'};
        }
        if(raw>=PF70[q]*.97||(toCall<=bb&&raw>fair*(.85+(p.tight-1)*.3)))return {t:'call'};
        return {t:'fold'};
      }
      if(canRaise&&e>=PF90[q]+.05&&Math.random()<.45+p.aggr*.6)return {t:'raise',to:toR(T.cur*(2.2+Math.random()*.9))};
      if(e>=PF80[q]-.01)return call();
      if(toCall<=bb*2&&e>=PF70[q])return call();
      return fold();
    }
    var strong=fair+(1-fair)*(.42+(p.tight-1)*.2),med=fair+(1-fair)*(.18+(p.tight-1)*.15);
    if(toCall<=0){
      if(canRaise&&raw>=strong&&Math.random()<.8)return {t:'raise',to:rt(.5+Math.random()*.5)};
      if(canRaise&&raw>=med&&Math.random()<p.aggr*.8)return {t:'raise',to:rt(.33+Math.random()*.25)};
      if(canRaise&&T.street>=1&&T.street<=2&&opp<=2&&Math.random()<p.aggr*.12)return {t:'raise',to:rt(.5)};
      return {t:'check'};
    }
    if(canRaise&&e>=strong+.1&&Math.random()<.55)return {t:'raise',to:rt(.6+Math.random()*.6)};
    if(canRaise&&e>=strong&&Math.random()<p.aggr*.6)return {t:'raise',to:rt(.5+Math.random()*.4)};
    var big=toCall>p.stack*.5?.08:(toCall>p.stack*.25?.04:0);
    if(e>=req+.04+big)return call();
    if(toCall<=bb&&e>fair*.7)return {t:'call'};
    return fold();
  }

  /* ----- Mensch am Zug ----- */
  function humanAct(p){
    return new Promise(function(res){
      T.waiting={p:p,resolve:res,peeked:T.humans===1||T.viewer===p.idx};
      var toCall=Math.min(Math.max(0,T.cur-p.bet),p.stack),maxTo=p.bet+p.stack;
      T.rv=Math.min(maxTo,T.cur+T.minRaise);
      if(T.waiting.peeked){sfx.turn();say(p.name==='Du'?'Du bist dran.'+(toCall>0?' Zum Mitgehen: '+f0(toCall)+'.':''):p.name+' ist dran.');}
      else say(p.name+' ist dran. Gerät weitergeben.');
      ctl();
    });
  }
  function ctl(){
    var h='',el=$('#pk-ctl',root);
    if(!T){el.innerHTML='';return;}
    var hu=T.pl[0];
    if(T.phase==='between'||T.phase==='done'){
      if(hu.stack<=0)h+='<button class="btn primary" data-a="rebuy" type="button">Nachkaufen</button>';
      else h+='<button class="btn primary" data-a="deal" type="button">'+(T.hands?'Nächste Hand':'Hand austeilen')+'</button>';
      if(hu.stack>0&&hu.stack<T.lv.buy)h+='<button class="btn" data-a="rebuy" type="button">Nachkaufen</button>';
      h+='<button class="btn" data-a="leave" type="button">Aufstehen · '+f0(hu.stack)+' auszahlen</button>';
    }else if(T.waiting){
      var w=T.waiting,p=w.p;
      if(!w.peeked){h='<div class="pk-cover"><span><b>'+p.name+'</b> ist dran. Gib das Gerät weiter, dann tippe auf Karten ansehen.</span><button class="btn primary" data-a="peek" type="button">Karten ansehen</button></div>';}
      else{
        var toCall=Math.min(Math.max(0,T.cur-p.bet),p.stack),maxTo=p.bet+p.stack,minTo=Math.min(maxTo,T.cur+T.minRaise);
        var canRaise=p.stack>toCall&&T.pl.some(function(q){return q!==p&&canAct(q);});
        h='<button class="btn" data-a="fold" type="button">Passen</button>';
        if(toCall===0)h+='<button class="btn primary" data-a="check" type="button">Schieben</button>';
        else h+='<button class="btn primary" data-a="call" type="button">'+(toCall>=p.stack?'All-in mitgehen ':'Mitgehen ')+f0(toCall)+'</button>';
        if(canRaise){
          h+='<div class="pk-raise"><input type="range" id="pk-rg" min="'+minTo+'" max="'+maxTo+'" step="'+T.lv.sb+'" value="'+T.rv+'" aria-label="Einsatzhöhe">'+
            '<div class="pk-rrow"><div class="pk-pre"><button class="btn" data-p="min" type="button">Min</button><button class="btn" data-p="half" type="button">½ Pot</button><button class="btn" data-p="pot" type="button">Pot</button><button class="btn" data-p="all" type="button">All-in</button></div>'+
            '<button class="btn primary" data-a="raise" id="pk-rb" type="button"></button></div></div>';
        }
      }
    }
    el.innerHTML=h;rvLabel();
  }
  function rvLabel(){
    var b=$('#pk-rb',root);if(!b||!T.waiting)return;
    var p=T.waiting.p,maxTo=p.bet+p.stack;
    b.textContent=(T.rv>=maxTo?'All-in ':(T.cur===0?'Setzen ':'Erhöhen auf '))+f0(T.rv);
  }
  function setRv(v){
    var p=T.waiting.p,maxTo=p.bet+p.stack,minTo=Math.min(maxTo,T.cur+T.minRaise);
    T.rv=Math.max(minTo,Math.min(maxTo,Math.round(v)));
    var g=$('#pk-rg',root);if(g)g.value=T.rv;rvLabel();
  }
  $('#pk-ctl',root).addEventListener('input',function(e){
    if(e.target.id!=='pk-rg'||!T||!T.waiting)return;
    var p=T.waiting.p,maxTo=p.bet+p.stack,v=+e.target.value,st=T.lv.sb;
    T.rv=(v>=maxTo-st/2)?maxTo:v;rvLabel();
  });
  $('#pk-ctl',root).addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||b.disabled||!T)return;
    var a=b.dataset.a,pr=b.dataset.p;
    if(pr&&T.waiting){
      var p=T.waiting.p,toCall=Math.min(Math.max(0,T.cur-p.bet),p.stack),base=potTotal()+toCall;
      if(pr==='min')setRv(0);else if(pr==='half')setRv(Math.round((T.cur+base*.5)/T.lv.sb)*T.lv.sb);
      else if(pr==='pot')setRv(Math.round((T.cur+base)/T.lv.sb)*T.lv.sb);else setRv(1e9);
      return;
    }
    if(a==='deal')hand();
    else if(a==='leave')leave();
    else if(a==='rebuy')rebuy();
    else if(a==='peek'&&T.waiting){T.viewer=T.waiting.p.idx;T.waiting.peeked=true;sfx.turn();render();
      var pp=T.waiting.p,tc=Math.min(Math.max(0,T.cur-pp.bet),pp.stack);say(pp.name+' ist dran.'+(tc>0?' Zum Mitgehen: '+f0(tc)+'.':''));ctl();}
    else if(T.waiting&&(a==='fold'||a==='check'||a==='call'||a==='raise')){
      var w=T.waiting;T.waiting=null;w.resolve(a==='raise'?{t:'raise',to:T.rv}:{t:a});
    }
  });

  /* ----- Ablauf einer Hand ----- */
  async function turn(p){
    T.turn=p.idx;var a;
    if(p.human){
      if(T.humans>1)T.viewer=-1;
      render();a=await humanAct(p);
    }else{
      var pr=pressureFor(p),sc=T.pl.length>=6?.7:1,big=pr.ag&&pr.frac>=.55;
      p.st='denkt …';
      say(big?p.name+' überlegt, ob '+(pr.ag.name==='Du'?'du wirklich ein starkes Blatt hast':pr.ag.name+' wirklich ein starkes Blatt hat')+' …':p.name+' überlegt …');render();
      await wait((650+Math.random()*750)*sc+(big?900+Math.random()*900:0));if(T.dead)return;
      a=botDecide(p);
    }
    if(T.dead||!a||a.t==='abort')return;
    apply(p,a);T.turn=-1;
    if(T.humans>1&&p.human)T.viewer=-1;
    ctl();render();await wait(p.human?250:420);
  }
  async function betRound(first){
    var pl=T.pl,n=pl.length,i=first,guard=0;
    while(!T.dead){
      if(alive().length<=1)return;
      var actors=pl.filter(canAct);
      if(!actors.length)return;
      if(!actors.filter(function(p){return !p.acted||p.bet<T.cur;}).length)return;
      if(actors.length===1&&actors[0].bet>=T.cur)return;
      var p=pl[i%n];i=(i+1)%n;
      if(!canAct(p)||(p.acted&&p.bet>=T.cur))continue;
      if(++guard>500)return;
      await turn(p);
    }
  }
  async function hand(){
    if(!T||T.phase==='hand')return;
    var lv=T.lv,pl=T.pl,n=pl.length,k,r;
    if(pl[0].stack<=0){toast('Du hast keine Chips mehr. Kaufe nach oder steh auf.');return;}
    pl.forEach(function(p){if(!p.human&&p.stack<lv.bb)p.stack=lv.buy;if(p.friend&&p.stack<lv.bb)p.stack=lv.buy;});
    pl.forEach(function(p){p.cards=[];p.bet=0;p.tot=0;p.fold=false;p.allin=false;p.acted=false;p.st='';p.win=0;p.start=p.stack;p.role='';});
    T.board=[];T.reveal=false;T.cur=0;T.minRaise=lv.bb;T.street=0;T.agg=null;T.nAgg=0;T.bigH=false;T.phase='hand';T.hands++;T.turn=-1;T.waiting=null;
    T.btn=T.btn<0?rnd(n):(T.btn+1)%n;
    T.viewer=T.humans===1?0:-1;
    var sbI=n===2?T.btn:(T.btn+1)%n,bbI=n===2?(T.btn+1)%n:(T.btn+2)%n;
    pl[T.btn].role=n===2?'D/SB':'D';if(n>2){pl[sbI].role='SB';}pl[bbI].role='BB';
    render();ctl();
    commit(pl[sbI],lv.sb);commit(pl[bbI],lv.bb);T.cur=Math.max(pl[sbI].bet,pl[bbI].bet);
    sfx.chips(2);
    var d=deck();T.deck=d;
    for(r=0;r<2;r++)for(k=0;k<n;k++)pl[(sbI+k)%n].cards.push(d.pop());
    say('Hand '+T.hands+': Blinds '+lv.sb+'/'+lv.bb+'. Die Karten werden ausgeteilt …');render();
    await wait(1300);if(T.dead)return;
    await betRound(n===2?sbI:(bbI+1)%n);if(T.dead)return;
    var stages=[3,1,1];
    for(var s=0;s<3&&!T.dead;s++){
      if(alive().length<=1)break;
      if(pl.filter(canAct).length<2&&!T.reveal){T.reveal=true;render();await wait(900);if(T.dead)return;}
      T.street=s+1;pl.forEach(function(p){p.bet=0;p.acted=false;p.st=p.fold?'Passt':(p.allin?'All-in':'');});T.cur=0;T.minRaise=lv.bb;T.agg=null;T.nAgg=0;
      for(var c=0;c<stages[s];c++){T.board.push(d.pop());sfx.card(c*140);}
      say(s===0?'Der Flop.':(s===1?'Der Turn.':'Der River.'));render();await wait(900);if(T.dead)return;
      if(pl.filter(canAct).length>=2){
        var f=(T.btn+1)%n;while(!canAct(pl[f]))f=(f+1)%n;
        await betRound(f);if(T.dead)return;
      }
    }
    if(T.dead)return;
    finish();
  }
  function finish(){
    var pl=T.pl,al=alive(),total=potTotal(),n=pl.length,lines=[],k;
    T.phase='done';T.turn=-1;T.waiting=null;
    pl.forEach(function(p){p.bet=0;});
    if(al.length===1){
      var w=al[0];w.stack+=total;w.win=total;lines.push(w.name+' gewinnt '+f0(total)+', alle anderen haben gepasst.');
    }else{
      T.reveal=true;
      pl.forEach(function(p){p.sc=p.fold?-1:eval7(p.cards.concat(T.board));});
      var order=[];for(k=1;k<=n;k++)order.push((T.btn+k)%n);
      buildPots(pl).forEach(function(pt){
        var best=-1;pt.el.forEach(function(p){if(p.sc>best)best=p.sc;});
        var ws=pt.el.filter(function(p){return p.sc===best;}).sort(function(a,b){return order.indexOf(a.idx)-order.indexOf(b.idx);});
        var share=Math.floor(pt.amt/ws.length),rem=pt.amt-share*ws.length;
        ws.forEach(function(p,j){var g=share+(j<rem?1:0);p.stack+=g;p.win+=g;});
      });
      pl.forEach(function(p){if(p.win>0)lines.push(p.name+' gewinnt '+f0(p.win)+' mit '+handName(p.sc)+'.');});
    }
    if(al.length>1&&T.bigH){
      var hw=pl.some(function(p){return p.human&&!p.fold&&p.win>0;});
      T.trustAdj=Math.max(-.3,Math.min(.2,T.trustAdj+(hw?.04:-.06)));
    }
    var hu=pl[0],net=hu.stack-hu.start;
    pl.forEach(function(p){if(p.win>0&&!p.st)p.st='';});
    syncTable();state.rounds++;save();
    var res=net>0?'Du gewinnst netto '+f0(net)+'.':(net<0?'Du verlierst '+f0(-net)+'.':'Du bleibst bei '+f0(hu.stack)+'.');
    if(hu.stack<=0)res+=' Du bist pleite: kaufe nach oder steh auf.';
    say(lines.join(' ')+' '+res,net>0?'win':(net<0?'lose':'push'));
    sfx.res(net>=100?100:net);
    render();ctl();checkOver();
  }
  this.reset=function(){
    if(T){T.dead=true;if(T.waiting){var w=T.waiting;T.waiting=null;w.resolve({t:'abort'});}T=null;}
    $('#pk-game',root).hidden=true;$('#pk-setup',root).hidden=false;setup();
  };
  setup();
}});


/* =========================================================
   5. SPIELAUTOMAT (3D-Trommelwalzen)
   ========================================================= */
reg({id:'slots',name:'Spielautomat',min:10,single:true,init:function(root){var MIN=this.min;
  var STRIP=['H','C','D','H','S','C','H','B','D','C','H','C','D','H','S','C','H','D','C','H','X','C','D','B'];
  var LBL={H:'♥',C:'♣',D:'♦',S:'★',B:'BAR',X:'7'};
  var MULT={H:7,C:10,D:24,S:80,B:200,X:700};
  var LINES=[[0,0,0],[1,1,1],[2,2,2],[0,1,2],[2,1,0]];
  var N=STRIP.length,ANG=360/N,FH=58,RAD=Math.round(FH/2/Math.tan(Math.PI/N));
  var pos=[0,8,16],th=[0,0,0],busy=false,drums=[];
  var armed=false,tapN=0,tapT=0;
  root.addEventListener('click',function(ev){
    var bd=ev.target&&ev.target.closest?ev.target.closest('.minb'):null;if(!bd||!root.contains(bd))return;
    var now=Date.now();tapN=(now-tapT>2500)?1:tapN+1;tapT=now;
    if(tapN>=7){tapN=0;armed=true;try{if(navigator.vibrate)navigator.vibrate(45);}catch(_e){}bd.style.opacity='.3';setTimeout(function(){bd.style.opacity='';},170);}
  });
  root.innerHTML='<h2>Spielautomat</h2><p class="rule">Drei Walzen, fünf Gewinnlinien. Der Einsatz entspricht dem gewählten Jeton und wird auf die fünf Linien verteilt. Drei gleiche Symbole auf einer Linie gewinnen, zwei Herzen links zahlen den Linieneinsatz zurück. Auszahlungsquote ca. 91 %.</p>'+
   '<div class="reels" id="sl-reels"></div><div class="msg" id="sl-msg">Drücke Drehen.</div>'+
   '<div class="controls"><button class="btn primary" id="sl-spin" type="button">Drehen</button><div class="stake">Einsatz: <b id="sl-bet"></b></div></div>'+
   '<div class="sub">Gewinntabelle (Vielfaches des Linieneinsatzes)</div><table class="pay"><tr><th>Symbol</th><th>3 Stück</th></tr>'+
   ['X','B','S','D','C','H'].map(function(k){return '<tr><td>'+LBL[k]+'</td><td>'+MULT[k]+'×</td></tr>';}).join('')+'<tr><td>♥ ♥ links</td><td>1×</td></tr></table>';
  var msg=$('#sl-msg',root),reels=$('#sl-reels',root);
  for(var c=0;c<3;c++){
    var reel=document.createElement('div');reel.className='reel';
    var dr=document.createElement('div');dr.className='drum';
    var h='';for(var i=0;i<N;i++){h+='<div class="rf" style="transform:rotateX('+(-i*ANG)+'deg) translateZ('+RAD+'px)"><div class="sym s-'+STRIP[i]+'">'+LBL[STRIP[i]]+'</div></div>';}
    dr.innerHTML=h;reel.appendChild(dr);reels.appendChild(reel);drums.push(dr);
    th[c]=(pos[c]+1)*ANG;setDrum(c,false,0);
  }
  function setDrum(c,anim,dur){
    var d=drums[c];
    d.style.transition=anim?'transform '+dur+'ms cubic-bezier(.12,.7,.18,1)':'none';
    d.style.transform='translateZ('+(-RAD)+'px) rotateX('+th[c]+'deg)';
    if(!anim)void d.offsetWidth;
  }
  function mark(cells,on){
    cells.forEach(function(s){var p=s.split('-'),c=+p[0],r=+p[1],idx=(pos[c]+r)%N;drums[c].children[idx].firstChild.classList.toggle('win',on);});
  }
  var lastWin=[];
  function bet(){$('#sl-bet',root).textContent=fmt(chip);}
  onChip(bet);bet();
  $('#sl-spin',root).addEventListener('click',async function(){
    if(busy)return;if(chip<MIN){toast(allIn?'Dafür reicht es nicht: Mindesteinsatz '+fmt(MIN):'Mindesteinsatz: '+fmt(MIN)+'. Wähle einen größeren Jeton.');return;}if(!afford(chip))return;busy=true;var stake=chip;addBal(-stake);setMsg(msg,'Walzen drehen …');
    mark(lastWin,false);lastWin=[];
    var final=[rnd(N),rnd(N),rnd(N)],maxDur=0;
    if(armed){armed=false;tapN=0;var s7=(STRIP.indexOf('X')-1+N)%N;final=[s7,s7,s7];}
    for(var c=0;c<3;c++){
      var target=(final[c]+1)*ANG,dur=reduced?150:1700+c*600;
      var back=(((th[c]-target)%360)+360)%360;
      th[c]=th[c]-(720+c*360)-back;
      setDrum(c,true,dur);sfx.reel(dur,c*30);sfx.thunk(Math.max(0,dur-70));if(dur>maxDur)maxDur=dur;
    }
    await sleep(maxDur+80);
    pos=final.slice();
    var g=[0,1,2].map(function(c){return [0,1,2].map(function(r){return STRIP[(pos[c]+r)%N];});});
    var per=stake/5,ret=0,cells=[];
    LINES.forEach(function(l){
      var s=[g[0][l[0]],g[1][l[1]],g[2][l[2]]];
      if(s[0]===s[1]&&s[1]===s[2]){ret+=per*MULT[s[0]];l.forEach(function(r,c){cells.push(c+'-'+r);});}
      else if(s[0]==='H'&&s[1]==='H'){ret+=per;cells.push('0-'+l[0],'1-'+l[1]);}
    });
    ret=r2(ret);if(ret>0)addBal(ret);
    lastWin=cells;mark(cells,true);
    netMsg(msg,r2(ret-stake),ret>0?'Treffer.':'Kein Treffer.');busy=false;
  });
  this.reset=function(){mark(lastWin,false);lastWin=[];armed=false;tapN=0;};
}});

/* =========================================================
   7. THREE CARD POKER
   ========================================================= */
reg({id:'threecard',name:'Three Card Poker',min:10,init:function(root){var MIN=this.min;
  var st={phase:'bet',ante:0,pp:0,P:[],D:[]};
  var NAMES=['Höchste Karte','Paar','Flush','Straße','Drilling','Straight Flush'];
  function rank(cs){
    var v=cs.map(function(c){return c.r;}).sort(function(a,b){return b-a;});
    var flush=cs.every(function(c){return c.s===cs[0].s;});
    var straight=(v[0]-v[1]===1&&v[1]-v[2]===1)||(v[0]===14&&v[1]===3&&v[2]===2);
    var hi=(v[0]===14&&v[1]===3&&v[2]===2)?3:v[0];
    if(straight&&flush)return [5,hi];
    if(v[0]===v[1]&&v[1]===v[2])return [4,v[0]];
    if(straight)return [3,hi];
    if(flush)return [2,v[0],v[1],v[2]];
    if(v[0]===v[1])return [1,v[0],v[2]];
    if(v[1]===v[2])return [1,v[1],v[0]];
    return [0,v[0],v[1],v[2]];
  }
  function cmp(a,b){for(var i=0;i<Math.max(a.length,b.length);i++){var x=a[i]||0,y=b[i]||0;if(x!==y)return x>y?1:-1;}return 0;}
  root.innerHTML='<h2>Three Card Poker</h2><p class="rule">Setze Ante und optional Pair Plus. Sieh deine drei Karten an und spiele (gleicher Betrag wie Ante) oder passe. Der Dealer qualifiziert sich mit Dame hoch oder besser. Ante-Bonus: Straße 1:1, Drilling 4:1, Straight Flush 5:1. Pair Plus: Paar 1:1, Flush 4:1, Straße 6:1, Drilling 30:1, Straight Flush 40:1.</p>'+
   '<div class="seat"><h3>Dealer</h3><div class="hand" id="tc-d"></div></div><div class="seat"><h3>Deine Hand</h3><div class="hand" id="tc-p"></div><div class="total" id="tc-pn"></div></div>'+
   '<div class="msg" id="tc-msg">Setze Ante und gib die Karten.</div><div class="controls" id="tc-ctl"></div>';
  var msg=$('#tc-msg',root);
  function render(){
    var hide=st.phase==='play';
    syncHand($('#tc-d',root),st.D,function(){return hide;},90);
    syncHand($('#tc-p',root),st.P,null,0);
    $('#tc-pn',root).textContent=st.P.length?NAMES[rank(st.P)[0]]:'';
    var h='';
    if(st.phase==='bet')h='<button class="btn primary" data-a="deal" type="button"'+(st.ante<MIN?' disabled':'')+'>Karten geben</button><button class="btn" data-a="ante" type="button">'+(allIn?'Ante All-in':'Ante + '+chip+' €')+'</button><button class="btn" data-a="pp" type="button">'+(allIn?'Pair Plus All-in':'Pair Plus + '+chip+' €')+'</button><button class="btn" data-a="clr" type="button">Löschen</button><div class="stake">Ante <b>'+fmt(st.ante)+'</b> · Pair Plus <b>'+fmt(st.pp)+'</b></div>';
    else if(st.phase==='play')h='<button class="btn primary" data-a="play" type="button">Spielen ('+fmt(st.ante)+')</button><button class="btn" data-a="fold" type="button">Passen</button>';
    else h='<button class="btn primary" data-a="again" type="button">Gleiche Einsätze</button><button class="btn" data-a="new" type="button">Neue Einsätze</button>';
    $('#tc-ctl',root).innerHTML=h;
  }
  function pairPlus(r){var m={1:2,2:5,3:7,4:31,5:41};return r[0]>0?m[r[0]]:0;}
  function settle(played){
    st.phase='done';var pr=rank(st.P),dr=rank(st.D),ret=0,stake=st.ante+st.pp+(played?st.ante:0),txt=[];
    var ppm=pairPlus(pr);if(st.pp>0&&ppm>0){ret+=st.pp*ppm;txt.push('Pair Plus '+NAMES[pr[0]]);}
    if(played){
      var bonus={3:2,4:5,5:6}[pr[0]];if(bonus){ret+=st.ante*(bonus-1);txt.push('Ante-Bonus');}
      var q=dr[0]>0||dr[1]>=12;
      if(!q){ret+=st.ante*2+st.ante;txt.push('Dealer qualifiziert nicht');}
      else{var c=cmp(pr,dr);if(c>0){ret+=st.ante*4;txt.push('Du schlägst den Dealer ('+NAMES[dr[0]]+')');}else if(c===0){ret+=st.ante*2;txt.push('Gleichstand');}else txt.push('Dealer gewinnt ('+NAMES[dr[0]]+')');}
    }else txt.push('Gepasst, Ante verloren');
    ret=r2(ret);if(ret>0)addBal(ret);netMsg(msg,r2(ret-stake),txt.join('. ')+'.');render();
  }
  function deal(){
    if(st.ante<MIN){toast('Mindest-Ante: '+fmt(MIN));return;}
    if(!afford(r2(st.ante*2+st.pp)))return;
    addBal(-(st.ante+st.pp));
    $('#tc-d',root).innerHTML='';$('#tc-p',root).innerHTML='';
    var d=deck();st.P=[d.pop(),d.pop(),d.pop()];st.D=[d.pop(),d.pop(),d.pop()];st.phase='play';setMsg(msg,'Spielen oder passen?');render();
  }
  $('#tc-ctl',root).addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||b.disabled)return;var a=b.dataset.a;
    if(a==='ante'||a==='pp'){var na=st.ante,np=st.pp;
      if(allIn){var rm=room();if(a==='ante')na=Math.floor((rm-np)/2*100)/100;else np=Math.floor((rm-2*na)*100)/100;if((a==='ante'?na:np)<=st[a]+0.004){toast('Schon alles gesetzt');return;}}
      else{if(a==='ante')na=st.ante+chip;else np=st.pp+chip;}
      if(!afford(r2(na*2+np)))return;st.ante=r2(na);st.pp=r2(np);render();}
    else if(a==='clr'){st.ante=0;st.pp=0;render();}
    else if(a==='deal')deal();
    else if(a==='play'){if(!afford(st.ante))return;addBal(-st.ante);settle(true);}
    else if(a==='fold')settle(false);
    else if(a==='again'){deal();}
    else if(a==='new'){st={phase:'bet',ante:0,pp:0,P:[],D:[]};setMsg(msg,'Setze Ante und gib die Karten.');render();}
  });
  onChip(function(){if(st.phase==='bet')render();});
  render();
  this.held=function(){return st.phase==='play'?r2(st.ante+st.pp):0;};
  this.reset=function(){st={phase:'bet',ante:0,pp:0,P:[],D:[]};$('#tc-d',root).innerHTML='';$('#tc-p',root).innerHTML='';setMsg(msg,'Setze Ante und gib die Karten.');render();};
}});

/* =========================================================
   8. SIC BO (drei 3D-Würfel)
   ========================================================= */
reg({id:'sicbo',name:'Sic Bo',min:5,init:function(root){var MIN=this.min;
  var bets={},busy=false;
  var TP={4:60,5:30,6:17,7:12,8:8,9:6,10:6,11:6,12:6,13:8,14:12,15:17,16:30,17:60};
  function sp(k,l,s){return '<button type="button" class="spot" data-b="'+k+'">'+l+(s?'<small>'+s+'</small>':'')+'<i class="stk" hidden></i></button>';}
  var h='<div class="grid" style="grid-template-columns:repeat(4,1fr)">'+sp('small','Klein','4–10 · 1:1')+sp('odd','Ungerade','1:1')+sp('even','Gerade','1:1')+sp('big','Groß','11–17 · 1:1')+'</div>';
  h+='<div class="sub">Einzelne Zahl (1:1, 2:1 oder 3:1)</div><div class="grid" style="grid-template-columns:repeat(6,1fr)">';
  for(var i=1;i<=6;i++)h+=sp('n'+i,i,'');
  h+='</div><div class="sub">Dreifach</div><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(70px,1fr))">'+sp('any3','Beliebig','30:1');
  for(var j=1;j<=6;j++)h+=sp('tr'+j,j+'-'+j+'-'+j,'180:1');
  h+='</div><div class="sub">Augensumme</div><div class="grid" style="grid-template-columns:repeat(7,1fr)">';
  for(var t=4;t<=17;t++)h+=sp('t'+t,t,TP[t]+':1');
  h+='</div>';
  root.innerHTML='<h2>Sic Bo</h2><p class="rule">Drei Würfel. Klein und Groß, Gerade und Ungerade verlieren bei einem Dreifach. Eine einzelne Zahl zahlt so oft 1:1, wie sie fällt. Die Augensumme zahlt nach Tabelle.</p>'+
   '<div class="dice" id="sb-dice"></div><div class="msg" id="sb-msg">Setze deine Jetons und wirf.</div>'+h+
   '<div class="controls" style="margin-top:14px"><button class="btn primary" id="sb-go" type="button">Würfeln</button><button class="btn" id="sb-clr" type="button">Einsätze löschen</button><div class="stake">Auf dem Tisch: <b id="sb-tot">0,00 €</b></div></div>';
  var msg=$('#sb-msg',root),dice=[new Die(),new Die(),new Die()];
  dice.forEach(function(d){$('#sb-dice',root).appendChild(d.el);});
  function paint(){$$('.spot',root).forEach(function(b){fillStk($('.stk',b),bets[b.dataset.b]);});$('#sb-tot',root).textContent=fmt(sum(bets));}
  root.addEventListener('click',function(e){var b=e.target.closest('.spot');if(!b||busy)return;if(!afford(chip))return;addBal(-chip);bets[b.dataset.b]=r2((bets[b.dataset.b]||0)+chip);paint();});
  $('#sb-clr',root).addEventListener('click',function(){if(busy)return;addBal(sum(bets));bets={};paint();});
  $('#sb-go',root).addEventListener('click',async function(){
    if(busy)return;var stake=sum(bets);if(stake<MIN){setMsg(msg,'Mindesteinsatz: '+fmt(MIN)+'. Setze mehr Jetons.');return;}
    busy=true;setMsg(msg,'Die Würfel rollen …');
    var d=[1+rnd(6),1+rnd(6),1+rnd(6)],s=d[0]+d[1]+d[2],triple=d[0]===d[1]&&d[1]===d[2];
    await Promise.all(dice.map(function(x,i){return x.roll(d[i],i*130);}));
    var ret=0;
    for(var k in bets){
      var v=bets[k];
      if(k==='small'&&!triple&&s>=4&&s<=10)ret+=v*2;
      else if(k==='big'&&!triple&&s>=11&&s<=17)ret+=v*2;
      else if(k==='odd'&&!triple&&s%2===1)ret+=v*2;
      else if(k==='even'&&!triple&&s%2===0)ret+=v*2;
      else if(k==='any3'&&triple)ret+=v*31;
      else if(k.indexOf('tr')===0&&triple&&d[0]===+k.slice(2))ret+=v*181;
      else if(k.charAt(0)==='n'){var n=+k.slice(1),m=d.filter(function(x){return x===n;}).length;if(m)ret+=v*(m+1);}
      else if(k.charAt(0)==='t'&&k.indexOf('tr')!==0&&s===+k.slice(1))ret+=v*(TP[s]+1);
    }
    ret=r2(ret);if(ret>0)addBal(ret);
    netMsg(msg,r2(ret-stake),'Würfel '+d.join('-')+' (Summe '+s+')'+(triple?', Dreifach.':'.'));
    bets={};paint();busy=false;
  });
  this.held=function(){return sum(bets);};
  this.reset=function(){bets={};paint();};
}});

/* =========================================================
   9. KENO (3D-Kugeln)
   ========================================================= */
reg({id:'keno',name:'Keno',min:5,single:true,init:function(root){var MIN=this.min;
  var T={1:{1:3.6},2:{2:15},3:{2:1,3:50},4:{2:1,3:5,4:130},5:{3:2,4:20,5:700},6:{3:2,4:8,5:80,6:1100},7:{3:1,4:4,5:25,6:250,7:2200},8:{4:3,5:13,6:90,7:650,8:7000},9:{4:2,5:7,6:40,7:200,8:1500,9:6500},10:{5:4,6:25,7:150,8:800,9:4000,10:25000}};
  var picks=[],drawn=[],busy=false;
  root.innerHTML='<h2>Keno</h2><p class="rule">Wähle 1 bis 10 Zahlen von 80. Es werden 20 Zahlen gezogen. Je mehr Treffer, desto höher die Auszahlung. Einsatz ist der gewählte Jeton.</p>'+
   '<div class="keno" id="kn-board"></div><div class="msg" id="kn-msg">Wähle deine Zahlen.</div>'+
   '<div class="controls"><button class="btn primary" id="kn-go" type="button">Ziehen</button><button class="btn" id="kn-rand" type="button">Zufall (5)</button><button class="btn" id="kn-clr" type="button">Leeren</button><div class="stake">Einsatz: <b id="kn-bet"></b> · gewählt: <b id="kn-cnt">0</b>/10</div></div>'+
   '<div class="sub">Gewinntabelle für deine Auswahl</div><table class="pay" id="kn-pay"></table>';
  var msg=$('#kn-msg',root),board=$('#kn-board',root);
  var h='';for(var i=1;i<=80;i++)h+='<button type="button" class="kn" data-n="'+i+'">'+i+'</button>';board.innerHTML=h;
  var cells=$$('.kn',board);
  function paint(hits){
    cells.forEach(function(b){var n=+b.dataset.n;b.classList.toggle('pick',picks.indexOf(n)>=0);b.classList.toggle('drawn',drawn.indexOf(n)>=0);});
    $('#kn-cnt',root).textContent=picks.length;$('#kn-bet',root).textContent=fmt(chip);
    var t=T[picks.length];
    $('#kn-pay',root).innerHTML=t?'<tr><th>Treffer</th><th>Auszahlung</th></tr>'+Object.keys(t).map(function(k){return '<tr'+(hits===+k?' class="hit"':'')+'><td>'+k+'</td><td>'+t[k]+'×</td></tr>';}).join(''):'<tr><td>Wähle mindestens eine Zahl.</td></tr>';
  }
  board.addEventListener('click',function(e){
    var b=e.target.closest('.kn');if(!b||busy)return;var n=+b.dataset.n,i=picks.indexOf(n);
    if(i>=0)picks.splice(i,1);else if(picks.length<10)picks.push(n);else toast('Maximal 10 Zahlen');
    drawn=[];paint();
  });
  $('#kn-clr',root).addEventListener('click',function(){if(busy)return;picks=[];drawn=[];paint();});
  $('#kn-rand',root).addEventListener('click',function(){if(busy)return;var a=[];for(var i=1;i<=80;i++)a.push(i);picks=shuffle(a).slice(0,5);drawn=[];paint();});
  $('#kn-go',root).addEventListener('click',async function(){
    if(busy)return;if(!picks.length){setMsg(msg,'Bitte zuerst Zahlen wählen.');return;}
    if(chip<MIN){toast(allIn?'Dafür reicht es nicht: Mindesteinsatz '+fmt(MIN):'Mindesteinsatz: '+fmt(MIN)+'. Wähle einen größeren Jeton.');return;}if(!afford(chip))return;busy=true;var stake=chip;addBal(-stake);drawn=[];paint();setMsg(msg,'Die Kugeln werden gezogen …');
    var a=[];for(var i=1;i<=80;i++)a.push(i);var pool=shuffle(a).slice(0,20);
    for(var j=0;j<20;j++){drawn.push(pool[j]);paint();sfx.pop();await wait(130);}
    var hits=picks.filter(function(n){return drawn.indexOf(n)>=0;}).length;
    var m=(T[picks.length]||{})[hits]||0,ret=r2(stake*m);if(ret>0)addBal(ret);
    paint(hits);netMsg(msg,r2(ret-stake),hits+' von '+picks.length+' Treffern.');busy=false;
  });
  onChip(function(){paint();});paint();
  this.reset=function(){picks=[];drawn=[];paint();};
}});

/* =========================================================
   10. GLÜCKSRAD (Big Six, 3D-Scheibe)
   ========================================================= */
reg({id:'wheel',name:'Glücksrad',min:5,init:function(root){var MIN=this.min;
  var DEF=[['1',24,1,'#e9d9a8'],['2',15,2,'#2e7bd1'],['5',7,5,'#d2483c'],['10',4,10,'#7a3b96'],['20',2,20,'#1f8a4c'],['J',1,40,'#111'],['L',1,40,'#e2bb5c']];
  var seg=[],left={},tot={};DEF.forEach(function(d){left[d[0]]=d[1];tot[d[0]]=d[1];});
  var prev=null;
  for(var i=0;i<54;i++){
    var best=null,bs=-1;
    DEF.forEach(function(d){if(left[d[0]]>0&&d[0]!==prev){var sc=left[d[0]]/tot[d[0]];if(sc>bs){bs=sc;best=d[0];}}});
    if(!best)DEF.forEach(function(d){if(left[d[0]]>0&&!best)best=d[0];});
    seg.push(best);left[best]--;prev=best;
  }
  var info={};DEF.forEach(function(d){info[d[0]]={odds:d[2],color:d[3]};});
  var bets={},busy=false,theta=-(rnd(54)+.5)*(360/54),spinning=false,lastTk=0;
  root.innerHTML='<h2>Glücksrad</h2><p class="rule">Das Rad hat 54 Felder. Setze auf ein Symbol, es zahlt nach der angegebenen Quote. Joker und Logo zahlen 40:1. Gewonnen hat das Feld, auf dem die Klappe oben stehen bleibt.</p>'+
   '<div class="wh-host" id="wh-host"></div>'+
   '<div class="msg" id="wh-msg">Setze auf ein oder mehrere Felder.</div>'+
   '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(80px,1fr))" id="wh-spots">'+DEF.map(function(d){return '<button type="button" class="spot" data-b="'+d[0]+'">'+(d[0]==='J'?'Joker':d[0]==='L'?'Logo':d[0]+' €')+'<small>'+d[2]+':1 · '+d[1]+' Felder</small><i class="stk" hidden></i></button>';}).join('')+'</div>'+
   '<div class="controls" style="margin-top:14px"><button class="btn primary" id="wh-go" type="button">Rad drehen</button><button class="btn" id="wh-clr" type="button">Einsätze löschen</button><div class="stake">Auf dem Tisch: <b id="wh-tot">0,00 €</b></div></div>';
  var msg=$('#wh-msg',root);
  var scene=WheelScene($('#wh-host',root),seg,info,function(k){var now=performance.now();if(spinning&&now-lastTk>26){lastTk=now;sfx.tick();}});
  scene.draw(theta,0,0);
  function paint(){$$('#wh-spots .spot',root).forEach(function(b){fillStk($('.stk',b),bets[b.dataset.b]);});$('#wh-tot',root).textContent=fmt(sum(bets));}
  $('#wh-spots',root).addEventListener('click',function(e){var b=e.target.closest('.spot');if(!b||busy)return;if(!afford(chip))return;addBal(-chip);bets[b.dataset.b]=r2((bets[b.dataset.b]||0)+chip);paint();});
  $('#wh-clr',root).addEventListener('click',function(){if(busy)return;addBal(sum(bets));bets={};paint();});
  $('#wh-go',root).addEventListener('click',function(){
    if(busy)return;var stake=sum(bets);if(stake<MIN){setMsg(msg,'Mindesteinsatz: '+fmt(MIN)+'. Setze mehr Jetons.');return;}
    busy=true;spinning=true;setMsg(msg,'Das Rad dreht sich …');
    var t=rnd(54),sd=360/54,delta=((-(t+0.5)*sd-theta)%360+360)%360,from=theta,to=theta+360*(6+rnd(2))+delta,dur=reduced?250:6200,t0=performance.now();
    function step(now){
      var p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3.3);theta=from+(to-from)*e;
      scene.draw(theta,p<1?1:0,now);
      if(p<1){raf(step);return;}
      spinning=false;theta=((theta%360)+360)%360;scene.draw(theta,0,now);
      var r=seg[t],ret=bets[r]?r2(bets[r]*(info[r].odds+1)):0;if(ret>0)addBal(ret);
      netMsg(msg,r2(ret-stake),'Ergebnis: '+(r==='J'?'Joker':r==='L'?'Logo':r+' €')+'.');bets={};paint();busy=false;
      if(ret>0&&!reduced){var w0=performance.now();(function fl(n2){var q=n2-w0;if(q<1800){scene.draw(theta,2,n2);raf(fl);}else scene.draw(theta,0,n2);})(w0);}
    }
    raf(step);
  });
  this.held=function(){return sum(bets);};
  this.reset=function(){bets={};paint();};
  this.refresh=function(){scene.resize();};
}});

/* =========================================================
   MINI-PFERDERENNEN (sechs Pferde, Sieg- und Platzwetten)
   ========================================================= */
reg({id:'horses',name:'Pferderennen',min:5,init:function(root){var MIN=this.min;
  var POOL=['Secretariat','Seabiscuit','Frankel','Red Rum','Shergar','Phar Lap','Arkle','American Pharoah','Justify','Zenyatta','Winx','Enable','Sea The Stars','Nijinsky','Mill Reef','Tiger Roll','Desert Orchid','Kauto Star','Denman','Best Mate','Man o’ War','Citation','Seattle Slew','Affirmed','Black Caviar','Danedream','Torquator Tasso','Schiaparelli','Deep Impact','Makybe Diva','Kincsem','Northern Dancer','Dancing Brave','Galileo','Golden Miller','Native Dancer','Ruffian','War Admiral','Whirlaway','Count Fleet'];
  var HORSES=[['','#e53935'],['','#1e88e5'],['','#43a047'],['','#fdd835'],['','#8e24aa'],['','#fb8c00']];
  function rollNames(){var p=shuffle(POOL.slice());for(var q=0;q<6;q++)HORSES[q][0]=p[q];}
  rollNames();
  var COLS=[{coat:'#7a4a26',mane:'#1f1712',pt:1,bl:1,sk:0},{coat:'#a3521f',mane:'#c9904a',pt:0,bl:0,sk:1},{coat:'#34302d',mane:'#141211',pt:0,bl:1,sk:0},{coat:'#b8bec4',mane:'#8b9197',pt:0,bl:0,sk:0},{coat:'#d8a94e',mane:'#f1e3be',pt:0,bl:1,sk:1},{coat:'#5e3f2d',mane:'#1f1712',pt:1,bl:0,sk:0}];
  COLS.forEach(function(c,q){c.silk=HORSES[q][1];});
  var EDGE=.9,NH=6;
  var bets={},last=null,busy=false,field=null,hist=[],scene=null;
  /* Zufälliges Feld: Stärken bestimmen die Siegchancen, die Quoten folgen exakt daraus (10 % Hausvorteil). */
  function mkField(){rollNames();
    var w=[],s=0,i;for(i=0;i<NH;i++){w.push(1+Math.random()*3);s+=w[i];}
    var p=w.map(function(x){return x/s;}),t3=[0,0,0,0,0,0];
    for(var a=0;a<NH;a++)for(var b=0;b<NH;b++){if(b===a)continue;for(var c=0;c<NH;c++){if(c===a||c===b)continue;
      var pr=p[a]*(p[b]/(1-p[a]))*(p[c]/(1-p[a]-p[b]));t3[a]+=pr;t3[b]+=pr;t3[c]+=pr;}}
    return {w:w,p:p,qw:p.map(function(x){return Math.max(1.1,Math.floor(EDGE/x*10)/10);}),qp:t3.map(function(x){return Math.max(1.1,Math.floor(EDGE/x*10)/10);}),t3:t3};
  }
  function pickOrder(f){
    var rest=[0,1,2,3,4,5],order=[];
    while(rest.length){var tot=0;rest.forEach(function(i){tot+=f.w[i];});var x=Math.random()*tot,j=0;
      for(;j<rest.length-1;j++){x-=f.w[rest[j]];if(x<=0)break;}order.push(rest.splice(j,1)[0]);}
    return order;
  }
  root.innerHTML='<h2>Mini-Pferderennen</h2><p class="rule">Sechs Pferde, ein Rennen. Setze auf Sieg (das Pferd wird Erster) oder Platz (das Pferd landet unter den ersten drei). Die Quoten ergeben sich aus den Stärken der Pferde und ändern sich nach jedem Rennen. Ausgezahlt wird Einsatz mal Quote.</p>'+
    '<div class="hr-host" id="hr-host"></div>'+
    '<div class="hist" id="hr-hist"></div><div class="msg" id="hr-msg">Setze deine Jetons und starte das Rennen.</div>'+
    '<div class="hr-bets" id="hr-bets"></div>'+
    '<div class="controls" style="margin-top:14px"><button class="btn primary" id="hr-go" type="button">Rennen starten</button><button class="btn" id="hr-clr" type="button">Einsätze löschen</button><button class="btn" id="hr-again" type="button">Letzte Einsätze</button><div class="stake">Auf dem Tisch: <b id="hr-tot">0,00 €</b></div></div>';
  var msg=$('#hr-msg',root);
  scene=HorseScene($('#hr-host',root),NH,COLS);
  function standing(){var G=scene.geom(),l=[];for(var q=0;q<NH;q++)l.push({p:G.X0,run:0,rank:0});scene.reset();scene.draw(l);}
  function qf(x){return x.toFixed(1).replace('.',',');}
  function renderBets(){
    var o='';
    for(var i=0;i<NH;i++){
      o+='<div class="hr-row"><span class="hr-lab"><i style="background:'+HORSES[i][1]+'">'+(i+1)+'</i><span class="nm">'+HORSES[i][0]+'</span></span>'+
        '<button type="button" class="spot" data-b="w'+i+'">Sieg<small>Quote '+qf(field.qw[i])+'</small><i class="stk" hidden></i></button>'+
        '<button type="button" class="spot" data-b="p'+i+'">Platz<small>Quote '+qf(field.qp[i])+'</small><i class="stk" hidden></i></button></div>';
    }
    $('#hr-bets',root).innerHTML=o;paint();
  }
  function paint(){
    $$('#hr-bets .spot',root).forEach(function(b){fillStk($('.stk',b),bets[b.dataset.b]);});
    $('#hr-tot',root).textContent=fmt(sum(bets));
  }
  function resetLanes(){standing();}
  $('#hr-bets',root).addEventListener('click',function(e){
    var b=e.target.closest('.spot');if(!b||busy)return;
    if(!afford(chip))return;addBal(-chip);bets[b.dataset.b]=r2((bets[b.dataset.b]||0)+chip);paint();
  });
  $('#hr-clr',root).addEventListener('click',function(){if(busy)return;addBal(sum(bets));bets={};paint();});
  $('#hr-again',root).addEventListener('click',function(){
    if(busy||!last)return;var t=sum(last);
    addBal(sum(bets));bets={};if(!afford(t)){paint();return;}addBal(-t);for(var k in last)bets[k]=last[k];paint();
  });
  /* Zielzeiten: der Sieger kommt zuerst an, alle anderen in der vorher gezogenen Reihenfolge. */
  function mkRace(order){
    var T0=7+Math.random()*1.2,tm=[0,0,0,0,0,0],acc=T0;
    order.forEach(function(h,k){if(k>0)acc+=.16+Math.random()*.5;tm[h]=acc;});
    var prm=tm.map(function(){return {a:.02+Math.random()*.028,k:1+rnd(2),ph:Math.random()*6.283};});
    return {tm:tm,prm:prm};
  }
  function posAt(R,i,t){
    var u=Math.min(1,t/R.tm[i]);if(u>=1)return 1;
    var q=R.prm[i];return u+q.a*Math.sin(6.283*q.k*u+q.ph)*u*(1-u)*4;
  }
  function runRace(R,order){
    return new Promise(function(res){
      var G=scene.geom(),sp=G.FIN-G.X0,t0=performance.now(),done=[0,0,0,0,0,0],rank=[0,0,0,0,0,0],fin=0,Tmax=Math.max.apply(null,R.tm),COAST=1.1;
      var vf=R.tm.map(function(tm,i){return Math.max(0,(posAt(R,i,tm)-posAt(R,i,tm-.05))/.05)*sp;});
      function frame(t){
        var list=[];
        for(var i=0;i<NH;i++){
          var x,run=1;
          if(t<R.tm[i]){x=G.X0+posAt(R,i,t)*sp;run=Math.min(1,.25+t*1.4);}
          else{var dt=t-R.tm[i];x=G.FIN+Math.min(70,vf[i]*.45*(1-Math.exp(-dt/.45)));run=Math.max(0,1-dt/COAST);}
          if(!done[i]&&t>=R.tm[i]){done[i]=1;rank[i]=++fin;if(fin===1)sfx.crowd(2.6,1.3);}
          list.push({p:x,run:run,rank:rank[i]});
        }
        scene.draw(list);
      }
      if(reduced){var l=[];for(var i=0;i<NH;i++)l.push({p:G.FIN,run:0,rank:order.indexOf(i)+1});scene.draw(l);res();return;}
      var hv=setInterval(function(){sfx.hoof(.35+.5*Math.min(1,(performance.now()-t0)/6500));},175);
      scene.cheer(1);
      function f(now){
        var t=(now-t0)/1000;frame(t);
        if(t<Tmax+COAST+.15)raf(f);else{clearInterval(hv);scene.cheer(0);res();}
      }
      raf(f);
    });
  }
  $('#hr-go',root).addEventListener('click',async function(){
    if(busy)return;var stake=sum(bets);if(stake<MIN){setMsg(msg,'Mindesteinsatz: '+fmt(MIN)+'. Setze mehr Jetons.');return;}
    busy=true;resetLanes();
    var order=pickOrder(field),R=mkRace(order),win=order[0];
    setMsg(msg,'Auf die Plätze …');await wait(800);
    setMsg(msg,'Fertig …');await wait(700);
    setMsg(msg,'Und los!');sfx.bell();sfx.crowd(10,1);
    await runRace(R,order);
    var ret=0;for(var k in bets){var n=+k.slice(1);
      if(k.charAt(0)==='w'&&n===win)ret+=bets[k]*field.qw[n];
      else if(k.charAt(0)==='p'&&order.indexOf(n)<3)ret+=bets[k]*field.qp[n];}
    ret=r2(ret);if(ret>0)addBal(ret);
    hist.unshift(win);hist=hist.slice(0,14);
    $('#hr-hist',root).innerHTML=hist.map(function(x){return '<i style="background:'+HORSES[x][1]+';color:'+(x===3?'#1b1608':'#fff')+'">'+(x+1)+'</i>';}).join('');
    netMsg(msg,r2(ret-stake),'Sieger: '+(win+1)+' '+HORSES[win][0]+', dahinter '+HORSES[order[1]][0]+' und '+HORSES[order[2]][0]+'.');
    last=bets;bets={};field=mkField();renderBets();busy=false;
  });
  this.held=function(){return sum(bets);};
  this.reset=function(){bets={};last=null;paint();};
  this.refresh=function(){if(busy)return;scene.resize();resetLanes();};
  field=mkField();renderBets();standing();
}});



/* =========================================================
   SHOP: Kreditkarten für mehr Kreditrahmen
   ========================================================= */
reg({id:'shop',name:'Shop',init:function(root){
  var NAMES=['Starter','Bronze','Silber','Gold','Platin','Black','Diamant'];
  var LOOK=[
    ['linear-gradient(135deg,#bfe8cf,#2f7a55 55%,#8fd1a8)','#06231a'],
    ['linear-gradient(135deg,#e0a877,#8b5a2b 55%,#cf935e)','#2a1708'],
    ['linear-gradient(135deg,#f1f3f5,#9aa0a6 55%,#dfe3e6)','#1b1e21'],
    ['linear-gradient(135deg,#f9e4a0,#b48a2d 55%,#f1d27a)','#2a1f05'],
    ['linear-gradient(135deg,#eaf1f7,#7f93a6 55%,#c9d6e2)','#142230'],
    ['linear-gradient(135deg,#3a3a3f,#0d0d0f 60%,#26262a)','#f0d68a'],
    ['linear-gradient(135deg,#9be7ff,#b69cff 38%,#ffd6f5 68%,#9be7ff)','#1a1840']];
  function f0(n){return n.toLocaleString('de-DE')+' €';}
  root.innerHTML='<h2>Kredit-Shop</h2><p class="rule">Am Anfang darfst du nicht ins Minus gehen: Du kannst nur setzen, was du hast. Hier kaufst du dir Kreditrahmen, mit dem du dich über dein Guthaben hinaus verschulden darfst. Die erste Karte (−1.000 €) kostet 1.000 €. Du kaufst die Karten der Reihe nach und brauchst dafür so viel Guthaben, wie die Karte kostet. Der Preis wird von deinem Guthaben abgebucht.</p><div class="shop-now" id="sh-now"></div><div class="shop-grid" id="sh-grid"></div>';
  var just=0;
  function render(){
    var t=state.tier;
    $('#sh-now',root).innerHTML='<span>Kreditlimit: <b>'+(t===0?'kein Minus erlaubt':f0(LIMIT))+'</b></span><span>Guthaben: <b>'+fmt(state.balance)+'</b></span>';
    var h='';
    for(var i=1;i<COSTS.length;i++){
      var owned=i<=t,next=i===t+1,can=state.balance>=COSTS[i];
      h+='<article class="ccard'+(owned?' owned':next?' next':' locked')+(just===i?' flash':'')+'" style="--cc-bg:'+LOOK[i-1][0]+';--cc-ink:'+LOOK[i-1][1]+'">'+
        '<div class="cc-top"><span class="cc-name">'+NAMES[i-1]+'</span><span class="cc-chip"></span></div>'+
        '<div class="cc-lim"><small>Kreditlimit</small>−'+f0(TIERS[i])+'</div>'+
        '<div class="cc-foot"><span>Preis '+f0(COSTS[i])+'</span>'+
        (owned?'<span class="cc-badge">Gekauft</span>':next?'<button class="btn primary" type="button" data-buy="'+i+'"'+(can?'':' disabled')+'>'+(can?'Kaufen':'Es fehlen '+f0(Math.ceil(COSTS[i]-state.balance)))+'</button>':'<span class="cc-badge">Erst '+NAMES[i-2]+' kaufen</span>')+
        '</div></article>';
    }
    $('#sh-grid',root).innerHTML=h;just=0;
  }
  root.addEventListener('click',function(e){
    var b=e.target.closest('[data-buy]');if(!b||b.disabled)return;
    var i=+b.dataset.buy;
    if(i!==state.tier+1||pendingOver||state.over)return;
    if(state.balance<COSTS[i]){toast('Zu wenig Guthaben');return;}
    state.tier=i;LIMIT=-TIERS[i];addBal(-COSTS[i]);sfx.buy(120);
    just=i;render();toast('Kreditlimit erweitert auf '+f0(LIMIT));
  });
  this.refresh=render;this.reset=render;
  render();
}});

/* ---------- Navigation ---------- */
var tabs=$('#tabs'),stage=$('#stage'),panels={},current=null;
games.forEach(function(g){
  var t=document.createElement('button');t.type='button';t.className='tab';t.id='tab-'+g.id;t.setAttribute('role','tab');t.textContent=g.name;t.dataset.g=g.id;
  tabs.appendChild(t);
  var p=document.createElement('section');p.className='table';p.id='panel-'+g.id;p.setAttribute('role','tabpanel');p.hidden=true;stage.appendChild(p);
  panels[g.id]=p;g.init.call(g,p);
  var h2=$('h2',p);if(h2&&(g.min||g.badge)){var bd=document.createElement('span');bd.className='minb';bd.textContent=g.badge||('Min. '+g.min+' €');h2.appendChild(bd);}
});
function show(id){
  if(!panels[id])id=games[0].id;
  games.forEach(function(g){panels[g.id].hidden=g.id!==id;$('#tab-'+g.id).setAttribute('aria-selected',g.id===id?'true':'false');});
  if(id!==current&&panels[id].animate&&!reduced){panels[id].animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});}
  current=id;
  var gg=games.filter(function(x){return x.id===id;})[0];
  if(gg&&gg.refresh)gg.refresh();
  if(gg&&gg.single&&chip<gg.min){var best=CHIPS.filter(function(c){return c[0]>=gg.min;})[0];if(best){selectChip(best[0],true);toast('Jeton auf Mindesteinsatz '+gg.min+' € gesetzt');}}
  if(location.hash!=='#'+id){try{history.replaceState(null,'','#'+id);}catch(e){location.hash=id;}}
}
tabs.addEventListener('click',function(e){var b=e.target.closest('.tab');if(b)show(b.dataset.g);});
window.addEventListener('hashchange',function(){show(location.hash.slice(1));});
/* ---------- Spielstand: speichern, laden, Cloud ---------- */
function stamp(ts){try{return new Date(ts).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});}catch(e){return '';}}
function cloudStatus(t){var e=$('#cloud-s');if(e)e.textContent=t;}
function cloudQueue(){if(cloud.ok){clearTimeout(cloud.t);cloud.t=setTimeout(cloudPush,3000);}}
function cloudPush(){
  if(!cloud.ok||!cloud.ref)return Promise.resolve();
  return cloud.ref.set({v:3,state:JSON.parse(JSON.stringify(state))}).then(function(){cloudStatus('Cloud-Sicherung aktiv. Zuletzt gesichert: '+stamp(Date.now())+'.');}).catch(function(){cloudStatus('Cloud-Sicherung fehlgeschlagen. Dein Spielstand bleibt im Browser gespeichert.');});
}
async function cloudConnect(){
  try{
    if(!window.claude||!window.claude.use){cloudStatus('Cloud-Sicherung ist hier nicht verfügbar.');return false;}
    var user=await window.claude.use('user'),db=await window.claude.use('db');
    if(!user||!db){cloudStatus('Cloud-Sicherung ist hier nicht verfügbar (Anmeldung nötig).');return false;}
    var id=await user.id();
    if(!id){cloudStatus('Cloud-Sicherung ist für dieses Konto nicht verfügbar.');return false;}
    var ref=db.doc('data/users/'+id+'/casino-save'),snap=await ref.get();
    cloud.ref=ref;cloud.ok=true;
    var d=snap.exists?snap.data():null,r=d?clean(d.state):null;
    if(r&&r.ts>state.ts&&!dirty){applyState(r);cloudStatus('Neuerer Cloud-Spielstand geladen ('+stamp(r.ts)+').');toast('Cloud-Spielstand geladen');}
    else await cloudPush();
    return true;
  }catch(e){cloud.ok=false;cloudStatus('Cloud-Sicherung nicht möglich.');return false;}
}
function makeCode(){
  var j=JSON.stringify(state),cs=0,i;for(i=0;i<j.length;i++)cs=(cs*31+j.charCodeAt(i))%65521;
  return 'CRS1.'+btoa(j)+'.'+cs.toString(16);
}
function parseSave(txt){
  txt=String(txt||'').trim();if(!txt)return null;
  var obj=null;
  try{
    if(txt.charAt(0)==='{')obj=JSON.parse(txt);
    else{
      var m=/^CRS1\.([A-Za-z0-9+\/=]+)\.([0-9a-f]+)$/.exec(txt.replace(/\s+/g,''));if(!m)return null;
      var j=atob(m[1]),cs=0;for(var i=0;i<j.length;i++)cs=(cs*31+j.charCodeAt(i))%65521;
      if(cs.toString(16)!==m[2])return null;obj=JSON.parse(j);
    }
  }catch(e){return null;}
  return clean(obj&&obj.state?obj.state:obj);
}
function applyState(s){
  clearTimeout(overT);clearTimeout(chkT);pendingOver=false;
  put(s);settleTable();
  games.forEach(function(g){if(g.reset)g.reset();});
  $('#over').hidden=true;$('.wrap').inert=!$('#set').hidden;
  showBal();save();
  if(state.over)showOver();else checkOver();
}

/* ---------- Einstellungen ---------- */
function setupSettings(){
  var set=$('#set'),rfx=$('#r-fx'),rmu=$('#r-mu'),cm=$('#c-mute'),gear=$('#gear'),mute=$('#mute'),code=$('#sv-code'),fileIn=$('#sv-input');
  function syncUI(){
    rfx.value=prefs.fx;rmu.value=prefs.mu;cm.checked=prefs.mute;
    $('#v-fx').textContent=prefs.fx+' %';$('#v-mu').textContent=prefs.mu+' %';
    mute.setAttribute('aria-pressed',prefs.mute?'true':'false');mute.setAttribute('aria-label',prefs.mute?'Ton einschalten':'Ton ausschalten');
    $('#c-cloud').checked=prefs.cloud;
  }
  function refresh(){
    $('#save-s').textContent='Dein Spielstand wird automatisch in diesem Browser gespeichert (zuletzt '+stamp(state.ts||Date.now())+').';
    $('#hs-s').textContent='Dein Highscore: '+fmt(state.hi)+' (höchste Summe aus Guthaben und Pokertisch).';
    if(!prefs.cloud)cloudStatus('Cloud-Sicherung ist aus.');
  }
  function open(){syncUI();refresh();set.hidden=false;$('.wrap').inert=true;setTimeout(function(){$('#set-x').focus();},30);}
  function close(){set.hidden=true;$('.wrap').inert=!!state.over;if(!state.over)gear.focus();}
  function audioChanged(){audioOn();applyVol();musicSync();savePrefs();syncUI();}
  gear.addEventListener('click',open);$('#set-x').addEventListener('click',close);
  set.addEventListener('click',function(e){if(e.target===set)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!set.hidden)close();});
  mute.addEventListener('click',function(){prefs.mute=!prefs.mute;audioChanged();});
  cm.addEventListener('change',function(){prefs.mute=cm.checked;audioChanged();});
  rfx.addEventListener('input',function(){prefs.fx=+rfx.value;$('#v-fx').textContent=prefs.fx+' %';audioOn();applyVol();savePrefs();});
  rfx.addEventListener('change',function(){sfx.chips(3);});
  rmu.addEventListener('input',function(){prefs.mu=+rmu.value;$('#v-mu').textContent=prefs.mu+' %';audioOn();applyVol();musicSync();savePrefs();});
  function arm(btn,label,fn,msg,pre){
    btn.addEventListener('click',function(){
      if(pre&&pre()===false)return;
      if(btn.dataset.arm==='1'){btn.dataset.arm='';btn.textContent=label;fn();return;}
      btn.dataset.arm='1';btn.textContent=msg;clearTimeout(btn._t);btn._t=setTimeout(function(){btn.dataset.arm='';btn.textContent=label;},3500);
    });
  }
  $('#sv-make').addEventListener('click',function(){
    var c=makeCode();code.value=c;code.focus();code.select();
    var ok=false;
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(c).then(function(){toast('Speichercode kopiert');},function(){toast('Code erzeugt. Bitte selbst kopieren');});ok=true;}}catch(e){}
    if(!ok)toast('Code erzeugt. Bitte selbst kopieren');
  });
  var applyBtn=$('#sv-apply');
  arm(applyBtn,'Code laden',function(){
    var s=parseSave(code.value);if(!s){toast('Dieser Code ist ungültig');return;}
    applyState(s);toast('Spielstand geladen');refresh();
  },'Wirklich laden? Der aktuelle Stand wird ersetzt',function(){if(!parseSave(code.value)){toast('Dieser Code ist ungültig');return false;}});
  $('#sv-file').addEventListener('click',async function(){
    try{
      var dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;
      if(!dl){toast('Datei-Speichern geht hier nicht. Nutze den Speichercode.');return;}
      await dl.save({filename:'casino-royal-spielstand.json',data:JSON.stringify({game:'casino-royal',version:3,state:state},null,1)});
      toast('Spielstand-Datei gespeichert');
    }catch(e){if(!e||e.code!=='declined')toast('Speichern nicht möglich. Nutze den Speichercode.');}
  });
  $('#sv-load').addEventListener('click',function(){fileIn.click();});
  fileIn.addEventListener('change',function(){
    var f=fileIn.files&&fileIn.files[0];if(!f)return;
    var rd=new FileReader();
    rd.onload=function(){code.value=String(rd.result||'').slice(0,20000);toast(parseSave(code.value)?'Datei gelesen. Tippe auf „Code laden“.':'Diese Datei ist kein gültiger Spielstand');};
    rd.readAsText(f);fileIn.value='';
  });
  $('#c-cloud').addEventListener('change',function(e){
    prefs.cloud=e.target.checked;savePrefs();
    if(prefs.cloud){cloudStatus('Verbinde …');cloudConnect();}
    else{cloud.ok=false;cloud.ref=null;cloudStatus('Cloud-Sicherung ist aus.');}
  });
  arm($('#hs-reset'),'Highscore zurücksetzen',function(){state.hi=r2(Math.max(START,state.balance+state.table));save();showBal();refresh();toast('Highscore zurückgesetzt');},'Wirklich zurücksetzen? Nochmal tippen');
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.btn,.tab');
    if(b&&!b.disabled){if(b.classList.contains('tab'))sfx.tab();else sfx.click();}
  });
  syncUI();
  if(prefs.cloud)cloudConnect();
}

balEl.textContent=fmt(state.balance);showBal();
settleTable();
show(location.hash.slice(1)||games[0].id);
setupSettings();
setupLayout();
if(state.over)showOver();else checkOver();

})();
</script>

</body></html>
