const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');

/* ── RESET ── */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body,#root{height:100%}
body{font-family:'DM Sans',sans-serif;background:#0c0e14;color:#e2e4e9;-webkit-font-smoothing:antialiased;}

/* ── APP FRAME — 680×820 centered on md+, full on sm ── */
.app-frame{
  width:100%;height:100vh;
  display:flex;align-items:center;justify-content:center;
  background:radial-gradient(ellipse at 50% 0%,rgba(74,124,247,.07) 0%,transparent 65%),#0d0f14;
}
@media(max-width:680px){.app-frame{align-items:flex-start}}

/* ── APP SHELL ── */
.app{
  display:flex;flex-direction:column;
  width:100%;max-width:680px;
  height:820px;max-height:820px;
  background:#111319;color:#e2e4e9;
  border-radius:18px;
  border:1px solid rgba(255,255,255,.07);
  overflow:hidden;
  box-shadow:0 28px 90px rgba(0,0,0,.65);
  transition:background .2s,color .2s;
  position:relative;
}
@media(max-width:680px){
  .app{border-radius:0;border:none;max-width:100%;height:100vh;max-height:100vh;}
  .app-frame{background:#111319}
}
.app.light{background:#f4f5f9;color:#181a22}

/* ── TOPBAR ── */
.topbar{height:52px;display:flex;align-items:center;padding:0 14px;gap:8px;border-bottom:1px solid rgba(255,255,255,.08);flex-shrink:0;}
.app.light .topbar{border-color:rgba(0,0,0,.1)}
.topbar-icon{width:42px;height:42px;border:1.5px solid rgba(201,168,76,.4);border-radius:12px;display:flex;align-items:center;justify-content:center;color:#c9a84c;flex-shrink:0;box-shadow:0 0 10px rgba(201,168,76,.18),inset 0 1px 0 rgba(255,255,255,.06);}
.topbar-icon-home{cursor:pointer;transition:all .15s;}
.topbar-icon-home:hover{border-color:rgba(201,168,76,.7);color:#c9a84c;background:rgba(201,168,76,.12);box-shadow:0 0 16px rgba(201,168,76,.3),inset 0 1px 0 rgba(255,255,255,.08);}
.topbar-icon-home:focus-visible{outline:2px solid #c9a84c;outline-offset:2px;}
.app.light .topbar-icon{border-color:rgba(201,168,76,.45);box-shadow:0 0 8px rgba(201,168,76,.12);}
.topbar-title{font-size:13.5px;font-weight:600;color:#d1d5db;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.app.light .topbar-title{color:#181a22}
.app.light{--page-title-color:#181a22}
.topbar-right{display:flex;align-items:center;gap:4px;flex-shrink:0;margin-left:auto;}
.icon-btn{width:32px;height:32px;border:none;border-radius:7px;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#7c8494;transition:background .15s,color .15s;}
.icon-btn:hover:not(:disabled){background:rgba(255,255,255,.08);color:#d1d5db}
.icon-btn:disabled{opacity:.25;cursor:default}
.app.light .icon-btn:hover:not(:disabled){background:rgba(0,0,0,.06);color:#181a22}

/* Mode badge */
.mode-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700;flex-shrink:0;border:none;font-family:inherit;cursor:default;}
.mode-badge.beginner{background:rgba(34,197,94,.15);color:#4ade80}
.mode-badge.advanced{background:rgba(245,158,11,.15);color:#fbbf24}
.mode-badge.pro{background:rgba(239,68,68,.15);color:#f87171}
.mode-badge.clickable{cursor:pointer;transition:filter .15s,transform .15s;}
.mode-badge.clickable:hover{filter:brightness(1.25);transform:scale(1.05)}

/* ── LANDING ── */
.stack-tabs{display:flex;padding:0 18px;border-bottom:1px solid rgba(255,255,255,.08);overflow-x:auto;flex-shrink:0;}
.app.light .stack-tabs{border-color:rgba(0,0,0,.1)}
.stack-tab{padding:10px 16px;border:none;border-bottom:2px solid transparent;background:transparent;color:#6b7280;font-family:inherit;cursor:pointer;margin-bottom:-1px;transition:opacity .15s,border-color .15s;display:flex;align-items:center;justify-content:center;min-width:44px;opacity:.55;}
.stack-tab:hover{opacity:.85;}
.stack-tab.active{border-bottom-color:#4a7cf7;opacity:1;}
.app.light .stack-tab:hover{color:#181a22}
.app.light .stack-tab.active{color:#181a22;border-bottom-color:#3b6af5}
.topics-list{padding:10px 18px;display:flex;flex-direction:column;gap:6px;overflow-y:auto;}
.topic-row{display:flex;align-items:center;padding:13px 15px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:10px;gap:12px;transition:background .15s,border-color .15s;}
.topic-row-info{flex:1;cursor:pointer;}
.topic-row:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.12)}
.app.light .topic-row{background:#fff;border-color:rgba(0,0,0,.09)}.app.light .topic-row-icon-box{background:rgba(0,0,0,.06);border:1px solid rgba(0,0,0,.1);}
.app.light .topic-row:hover{background:#ecedff;border-color:rgba(0,0,0,.15)}
.topic-row-title{font-size:14px;font-weight:600;color:#e2e4e9}
.app.light .topic-row-title{color:#181a22}
.topic-row-meta{display:flex;align-items:center;gap:10px;margin-top:3px;flex-wrap:wrap;}
.topic-row-sub{font-size:12px;color:#6b7280;}
.topic-best{font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:20px;}
.topic-best.good{background:rgba(34,197,94,.15);color:#4ade80}
.topic-best.fair{background:rgba(245,158,11,.15);color:#fbbf24}
.topic-best.low{background:rgba(255,255,255,.07);color:#6b7280}
.topic-xp{font-size:11px;color:#6b7280;display:flex;align-items:center;gap:3px;}
.topic-row-actions{display:flex;align-items:center;gap:4px;flex-shrink:0;}
.topic-row-arrow{color:#4b5563;display:flex;align-items:center;cursor:pointer;}
.history-btn{width:28px;height:28px;border:none;border-radius:6px;background:rgba(255,255,255,.05);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#6b7280;transition:background .15s,color .15s;}
.history-btn:hover{background:rgba(74,124,247,.12);color:#6b92f6}
.app.light .history-btn{background:rgba(0,0,0,.05)}
.xp-bar-wrap{padding:10px 18px 4px;display:flex;align-items:center;gap:10px;flex-shrink:0;}
.xp-bar-label{font-size:11px;font-weight:700;color:#6b7280;white-space:nowrap;}
.xp-bar-bg{flex:1;height:4px;border-radius:3px;background:rgba(255,255,255,.08);}
.app.light .xp-bar-bg{background:rgba(0,0,0,.08)}
.xp-bar-fill{height:100%;border-radius:3px;background:linear-gradient(90deg,#4a7cf7,#c9a84c);transition:width .4s ease;}
.xp-total{font-size:11px;font-weight:700;color:#c9a84c;white-space:nowrap;}
.cs-section{padding:14px 18px 20px;overflow-y:auto;}
.cs-label{font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#4b5563;margin-bottom:10px;}

/* ── POLISHED ICON WRAPPERS ── */
.icon-wrapper{display:flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:14px;position:relative;overflow:hidden;flex-shrink:0;}
.icon-bg{position:absolute;width:100%;height:100%;opacity:.22;filter:blur(8px);}
.icon-wrapper svg{width:26px;height:26px;z-index:2;stroke-width:2;}
.analysis-icon{background-color:#1a73e8;color:#8ab4f8;box-shadow:0 0 18px rgba(26,115,232,.4);}
.flashcard-icon{background-color:#4a7cf7;color:#d8b4fe;box-shadow:0 0 18px rgba(74,124,247,.4);}
.study-icon{background-color:#16a34a;color:#86efac;box-shadow:0 0 18px rgba(22,163,74,.4);}
.projects-icon{background-color:#3d6eea;color:#93c5fd;box-shadow:0 0 18px rgba(74,124,247,.4);}

/* Coming soon cards */
.analyze-card{display:flex;align-items:center;gap:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:14px 16px;margin-bottom:10px;opacity:.8;}
.app.light .analyze-card{background:#fff;border-color:rgba(0,0,0,.09)}
.analyze-text{flex:1}
.analyze-title{font-size:13.5px;font-weight:700;color:#e2e4e9}
.app.light .analyze-title{color:#181a22}
.analyze-desc{font-size:12px;color:#6b7280;margin-top:3px;line-height:1.4}
.cs-badge{font-size:11px;font-weight:700;padding:4px 10px;border-radius:20px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);color:#6b7280;white-space:nowrap;}
.cs-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.cs-card{display:flex;gap:11px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:13px;opacity:.8;}
.app.light .cs-card{background:#fff;border-color:rgba(0,0,0,.09)}
.cs-card-title{font-size:12.5px;font-weight:700;color:#e2e4e9}
.app.light .cs-card-title{color:#181a22}
.cs-card-desc{font-size:11.5px;color:#6b7280;margin-top:3px;line-height:1.4}
.section-title{font-size:14px;font-weight:700;margin:16px 0 8px}

/* ── SETUP ── */
.setup-body{flex:1;padding:22px 20px;display:flex;flex-direction:column;align-items:flex-start;gap:18px;overflow-y:auto;}
.setup-title{font-size:18px;font-weight:700;color:#e2e4e9}
.app.light .setup-title{color:#181a22}
.setup-subtitle{font-size:13px;color:#6b7280;margin-top:-10px}
.setup-section-label{font-size:12px;font-weight:700;color:#9ba3af;letter-spacing:.04em;text-transform:uppercase;}
.setup-card{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:13px 15px;}
.app.light .setup-card{background:#fff;border-color:rgba(0,0,0,.09)}
.setup-card-label{font-size:12px;font-weight:600;color:#9ba3af;margin-bottom:10px}
.range-row{display:flex;align-items:center;gap:12px;margin-bottom:4px;}
.range-val{font-size:22px;font-weight:700;color:#e2e4e9;min-width:28px;text-align:center;}
.app.light .range-val{color:#181a22}
.range-row input[type=range]{flex:1;accent-color:#4a7cf7;}
.range-minmax{display:flex;justify-content:space-between;font-size:11px;color:#4b5563;}
.mode-grid{display:flex;flex-direction:column;gap:7px;width:100%}
.mode-option{display:flex;align-items:center;gap:12px;padding:11px 14px;background:rgba(255,255,255,.04);border:1.5px solid rgba(255,255,255,.07);border-radius:10px;cursor:pointer;text-align:left;transition:all .15s;font-family:inherit;}
.mode-option:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.15)}
.app.light .mode-option{background:#fff;border-color:rgba(0,0,0,.09)}
.mode-option.selected-beginner{border-color:#22c55e;background:rgba(34,197,94,.07)}
.mode-option.selected-advanced{border-color:#f59e0b;background:rgba(245,158,11,.07)}
.mode-option.selected-pro{border-color:#ef4444;background:rgba(239,68,68,.07)}
.mode-option-icon{font-size:18px;flex-shrink:0;display:flex;align-items:center;}
.mode-option-body{flex:1}
.mode-option-label{font-size:13px;font-weight:700;color:#e2e4e9}
.app.light .mode-option-label{color:#181a22}
.mode-option-desc{font-size:11.5px;color:#6b7280;margin-top:2px;line-height:1.4}
.mode-radio{width:16px;height:16px;border-radius:50%;border:2px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.mode-option.selected-beginner .mode-radio{border-color:#22c55e;color:#22c55e}
.mode-option.selected-advanced .mode-radio{border-color:#f59e0b;color:#f59e0b}
.mode-option.selected-pro .mode-radio{border-color:#ef4444;color:#ef4444}
.mode-radio-dot{width:8px;height:8px;border-radius:50%;background:currentColor;display:none;}
.mode-option.selected-beginner .mode-radio-dot,.mode-option.selected-advanced .mode-radio-dot,.mode-option.selected-pro .mode-radio-dot{display:block;}
.timer-pills{display:flex;gap:7px;flex-wrap:wrap;}
.timer-pill{padding:7px 14px;border-radius:20px;border:1.5px solid rgba(255,255,255,.1);background:transparent;font-family:inherit;font-size:12.5px;font-weight:600;color:#6b7280;cursor:pointer;transition:all .15s;}
.timer-pill:hover{border-color:rgba(255,255,255,.25);color:#d1d5db;}
.timer-pill.active{border-color:#4a7cf7;color:#7a9ffd;background:rgba(74,124,247,.1);}
.app.light .timer-pill{border-color:rgba(0,0,0,.12);color:#6b7280;}
.app.light .timer-pill.active{border-color:#3b6af5;color:#3b6af5;background:rgba(59,106,245,.08);}
.kb-info{width:100%;display:flex;align-items:flex-start;gap:8px;padding:10px 14px;background:rgba(74,124,247,.06);border:1px solid rgba(74,124,247,.15);border-radius:10px;}
.kb-info-icon{color:#7a9ffd;flex-shrink:0;margin-top:1px;}
.kb-info-text{font-size:11.5px;color:#9ba3af;line-height:1.5;}
.app.light .kb-info-text{color:#6b7280;}
.kb-key{display:inline-block;padding:1px 5px;border-radius:4px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);font-size:10.5px;font-family:monospace;color:#d1d5db;margin:0 1px;}
.app.light .kb-key{background:rgba(0,0,0,.07);border-color:rgba(0,0,0,.15);color:#374151;}
.btn-primary{width:100%;padding:13px;background:#4a7cf7;color:#fff;border:none;border-radius:10px;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:background .15s,transform .1s;}
.btn-primary:hover{background:#3060d4}
.btn-primary:active{transform:scale(.98)}

/* ── PROGRESS ROW ── */
.prog-row{display:flex;align-items:center;padding:10px 16px;gap:10px;border-bottom:1px solid rgba(255,255,255,.06);flex-shrink:0;}
.app.light .prog-row{border-color:rgba(0,0,0,.08)}
.dashes{flex:1;display:flex;gap:3px}
.dash{flex:1;height:4px;border-radius:3px;background:rgba(255,255,255,.1);transition:background .3s;}
.app.light .dash{background:rgba(0,0,0,.1)}
.dash.filled{background:#22c55e}
.dash.filled-w{background:rgba(239,68,68,.6)}
.dash.skipped{background:#6b7280;opacity:.4}
.dash.current{background:#4a7cf7}
.prog-count{font-size:12px;font-weight:600;color:#6b7280;white-space:nowrap}
.badges{display:flex;gap:5px}
.badge{display:flex;align-items:center;gap:4px;padding:3px 8px 3px 5px;border-radius:20px;font-size:12px;font-weight:700;}
.badge.w{background:#3b0e0e;color:#f87171}
.badge.r{background:#0d2b19;color:#4ade80}
.badge-dot{width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;}
.badge.w .badge-dot{background:#ef4444}
.badge.r .badge-dot{background:#22c55e}

/* ── QUIZ STRIP ── */
.quiz-strip{display:flex;align-items:center;gap:8px;padding:6px 16px;border-bottom:1px solid rgba(255,255,255,.05);flex-shrink:0;min-height:36px;}
.app.light .quiz-strip{border-color:rgba(0,0,0,.06)}
.streak-pill{display:flex;align-items:center;gap:4px;padding:3px 9px;border-radius:20px;font-size:12px;font-weight:700;background:rgba(251,146,60,.12);color:#fb923c;transition:transform .2s;}
.streak-pill.pop{animation:streakpop .35s ease;}
@keyframes streakpop{0%{transform:scale(1)}50%{transform:scale(1.3)}100%{transform:scale(1)}}
.streak-pill.dim{background:rgba(255,255,255,.05);color:#4b5563;}
.xp-session{margin-left:auto;display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:#c9a84c;}
.sound-btn{width:26px;height:26px;border:none;border-radius:6px;background:rgba(255,255,255,.06);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#6b7280;transition:all .15s;}
.sound-btn:hover{background:rgba(255,255,255,.12);color:#d1d5db}
.timer-wrap{position:relative;width:28px;height:28px;flex-shrink:0;}
.timer-svg{position:absolute;inset:0;transform:rotate(-90deg);}
.timer-track{fill:none;stroke:rgba(255,255,255,.08);}
.timer-arc{fill:none;stroke-linecap:round;transition:stroke-dashoffset .9s linear,stroke .5s;}
.timer-num{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#e2e4e9;}
.app.light .timer-num{color:#181a22}

/* ── QUESTION AREA ── */
.q-area{flex:1;padding:20px 20px 14px;width:100%;display:flex;flex-direction:column;overflow-y:auto;}
.q-num-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;}
.q-num{font-size:13px;color:#6b7280;font-weight:600;}
.q-text{font-size:15.5px;font-weight:600;line-height:1.5;margin-bottom:12px}
.hint-btn{display:inline-flex;align-items:center;gap:5px;background:none;border:none;color:#6b7280;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;padding:0;margin-bottom:8px;transition:color .15s;}
.hint-btn:hover:not(:disabled){color:#9ba3af}
.hint-btn:disabled{opacity:.3;cursor:not-allowed;}
.hint-box{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:10px 13px;font-size:13px;color:#9ba3af;line-height:1.5;margin-bottom:12px;}
.app.light .hint-box{background:#eef0ff;border-color:rgba(0,0,0,.09);color:#4b5563}
.timeout-notice{margin-bottom:10px;padding:8px 12px;background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);border-radius:8px;font-size:13px;color:#f87171;}
.options{display:flex;flex-direction:column;gap:6px}
.opt{width:100%;display:flex;align-items:flex-start;gap:11px;padding:11px 13px;background:rgba(255,255,255,.04);border:1.5px solid rgba(255,255,255,.08);border-radius:10px;cursor:pointer;text-align:left;transition:background .15s,border-color .15s;}
.opt:hover:not(:disabled){background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.15)}
.opt:disabled{cursor:default}
.app.light .opt{background:#fff;border-color:rgba(0,0,0,.09)}
.app.light .opt:hover:not(:disabled){background:#f0f2ff;border-color:rgba(0,0,0,.17)}
.opt.correct{background:rgba(34,197,94,.1);border-color:#22c55e}
.opt.wrong{background:rgba(239,68,68,.08);border-color:#ef4444}
.opt.dim{opacity:.4}
.opt.kb-focus{border-color:#4a7cf7;background:rgba(74,124,247,.06)}
.opt-letter{width:24px;height:24px;border-radius:5px;flex-shrink:0;margin-top:1px;display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:700;background:rgba(255,255,255,.09);color:#9ba3af;transition:background .15s,color .15s;}
.opt.correct .opt-letter{background:#22c55e;color:#fff}
.opt.wrong .opt-letter{background:#ef4444;color:#fff}
.opt.kb-focus .opt-letter{background:#4a7cf7;color:#fff}
.app.light .opt-letter{background:rgba(0,0,0,.07);color:#6b7280}
.opt-body{flex:1;min-width:0}
.correct-tag{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:#4ade80;margin-bottom:4px;}
.correct-tag .note{color:#6b7280;font-weight:400}
.opt-text{font-size:13.5px;font-weight:500;color:#e2e4e9;line-height:1.45}
.app.light .opt-text{color:#181a22}
.opt.dim .opt-text{color:#6b7280}
.opt-rationale{margin-top:6px;font-size:12px;line-height:1.5;color:#9ba3af}
.opt.correct .opt-rationale{color:#4ade80}
.opt.wrong .opt-rationale{color:#f87171}
.skip-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
.skip-pill{padding:5px 12px;border-radius:20px;border:1.5px solid rgba(255,255,255,.12);background:transparent;font-family:inherit;font-size:12px;font-weight:600;color:#6b7280;cursor:pointer;transition:all .15s;}
.skip-pill:hover:not(.disabled){border-color:rgba(255,255,255,.3);color:#d1d5db;}
.skip-pill.disabled{opacity:.4;cursor:not-allowed;border-color:rgba(255,255,255,.07);}
.skip-pill.jump{border-color:rgba(255,255,255,.08);font-size:11.5px;}
.app.light .skip-pill{border-color:rgba(0,0,0,.15);color:#6b7280;}
.bookmark-btn{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border:none;border-radius:6px;background:rgba(255,255,255,.05);cursor:pointer;color:#6b7280;transition:all .15s;}
.bookmark-btn:hover{background:rgba(251,191,36,.12);color:#fbbf24}
.bookmark-btn.active{background:rgba(251,191,36,.15);color:#fbbf24}

/* ── QUIZ FOOTER ── */
.q-footer{padding:10px 18px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,.06);flex-shrink:0;gap:10px;}
.app.light .q-footer{border-color:rgba(0,0,0,.08)}
.q-footer-left{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.btn-start-over{display:flex;align-items:center;gap:5px;padding:7px 12px;border:1.5px solid rgba(255,255,255,.1);border-radius:8px;background:transparent;font-family:inherit;font-size:12px;font-weight:600;color:#6b7280;cursor:pointer;transition:all .15s;}
.btn-start-over:hover{border-color:rgba(239,68,68,.5);color:#f87171;}
.app.light .btn-start-over{border-color:rgba(0,0,0,.12);color:#6b7280;}
.hint-count{font-size:11px;font-weight:700;padding:3px 8px;border-radius:20px;background:rgba(245,158,11,.15);color:#fbbf24;}
.hint-count.out{background:rgba(255,255,255,.05);color:#4b5563;}
.btn-next{display:inline-flex;align-items:center;gap:5px;padding:9px 20px;background:#e2e4e9;color:#111318;border:none;border-radius:22px;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:background .15s,transform .1s;}
.btn-next:hover{background:#fff}
.btn-next:active{transform:scale(.97)}
.btn-next:disabled{opacity:.25;cursor:default}
.btn-next.ghost{background:transparent;color:#9ba3af}
.btn-next.ghost:hover{background:transparent;color:#e2e4e9}
.app.light .btn-next{background:#1a1c23;color:#fff}
.app.light .btn-next:hover{background:#2c2f3f}
.app.light .btn-next.ghost{color:#6b7280}

/* ── REVIEW FOOTER ── */
.rev-footer{padding:11px 20px;display:flex;justify-content:flex-end;gap:8px;border-top:1px solid rgba(255,255,255,.06);flex-shrink:0;}
.app.light .rev-footer{border-color:rgba(0,0,0,.08)}

/* ── RESULTS ── */
.results-body{flex:1;padding:20px;width:100%;overflow-y:auto;}
.results-hl{font-size:22px;font-weight:700;margin-bottom:5px}
.results-sub{font-size:13px;color:#6b7280;margin-bottom:16px;display:flex;align-items:center;flex-wrap:wrap;gap:4px;}
.score-cards{display:grid;grid-template-columns:1fr 1fr auto;gap:9px;margin-bottom:14px;}
@media(max-width:480px){.score-cards{grid-template-columns:1fr 1fr}}
.sc{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:13px 15px;}
.app.light .sc{background:#fff;border-color:rgba(0,0,0,.09)}
.sc-label{font-size:12px;color:#9ba3af;margin-bottom:6px}
.sc-value{font-size:24px;font-weight:700;color:#e2e4e9}
.app.light .sc-value{color:#181a22}
.sc-rows{display:flex;flex-direction:column;gap:5px}
.sc-row{display:flex;justify-content:space-between;gap:20px;font-size:12.5px}
.sc-row-lbl{color:#9ba3af}
.sc-row-val{font-weight:700;color:#e2e4e9}
.app.light .sc-row-val{color:#181a22}
.xp-banner{display:flex;align-items:center;gap:14px;background:rgba(201,168,76,.1);border:1px solid rgba(201,168,76,.2);border-radius:12px;padding:13px 15px;margin-bottom:14px;}
.xp-banner-body{flex:1;}
.xp-banner-title{font-size:14px;font-weight:700;color:#93c5fd;}
.xp-banner-sub{font-size:12px;color:#9ba3af;margin-top:2px;}
.xp-banner-amount{font-size:22px;font-weight:700;color:#c9a84c;flex-shrink:0;}
.btn-practice{display:flex;align-items:center;justify-content:space-between;width:100%;padding:13px 15px;background:rgba(251,146,60,.08);border:1px solid rgba(251,146,60,.2);border-radius:12px;cursor:pointer;margin-bottom:12px;transition:background .15s,border-color .15s;font-family:inherit;}
.btn-practice:hover{background:rgba(251,146,60,.13);border-color:rgba(251,146,60,.35);}
.btn-practice-left{display:flex;align-items:center;gap:12px;text-align:left;}
.btn-practice-label{font-size:13.5px;font-weight:700;color:#fb923c;}
.btn-practice-desc{font-size:12px;color:#9ba3af;margin-top:2px;}
.btn-practice-count{font-size:20px;font-weight:700;color:#fb923c;flex-shrink:0;}
.results-footer{padding:11px 18px;display:flex;justify-content:flex-end;align-items:center;gap:16px;border-top:1px solid rgba(255,255,255,.06);flex-shrink:0;}
.app.light .results-footer{border-color:rgba(0,0,0,.08)}
.btn-text{background:none;border:none;font-family:inherit;font-size:13px;font-weight:600;color:#9ba3af;cursor:pointer;transition:color .15s;padding:8px 0;}
.btn-text:hover{color:#e2e4e9}
.app.light .btn-text:hover{color:#181a22}

/* ── MODAL ── */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:600;padding:20px;}
.modal{background:#1c1f28;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:26px 22px;max-width:340px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.6);}
.app.light .modal{background:#fff;border-color:rgba(0,0,0,.12);}
.modal-icon{font-size:30px;margin-bottom:12px;text-align:center;display:flex;justify-content:center;}
.modal-title{font-size:16px;font-weight:700;color:#e2e4e9;margin-bottom:7px;text-align:center;}
.app.light .modal-title{color:#181a22}
.modal-body{font-size:13px;color:#9ba3af;line-height:1.55;text-align:center;margin-bottom:20px;}
.app.light .modal-body{color:#6b7280}
.modal-body strong{color:#e2e4e9;font-weight:700;}
.app.light .modal-body strong{color:#181a22}
.modal-actions{display:flex;gap:9px;}
.modal-actions-col{flex-direction:column;}
.modal-cancel{flex:1;padding:10px;border:1.5px solid rgba(255,255,255,.12);border-radius:9px;background:transparent;font-family:inherit;font-size:13px;font-weight:600;color:#9ba3af;cursor:pointer;transition:all .15s;}
.modal-cancel:hover{border-color:rgba(255,255,255,.25);color:#e2e4e9;}
.app.light .modal-cancel{border-color:rgba(0,0,0,.15);color:#6b7280;}
.modal-abort{width:100%;padding:10px;border:1.5px solid rgba(239,68,68,.3);border-radius:9px;background:rgba(239,68,68,.08);font-family:inherit;font-size:13px;font-weight:600;color:#f87171;cursor:pointer;transition:all .15s;}
.modal-abort:hover{background:rgba(239,68,68,.15);border-color:rgba(239,68,68,.5);}
.modal-confirm{flex:1;padding:10px;border:none;border-radius:9px;background:#ef4444;font-family:inherit;font-size:13px;font-weight:700;color:#fff;cursor:pointer;transition:background .15s;}
.modal-confirm:hover{background:#dc2626;}
.modal-confirm.blue{background:#4a7cf7;}
.modal-confirm.blue:hover{background:#3060d4;}

/* ── CONTINUE MODAL ── */
.continue-modal{
  background:#1c1f28;border:1px solid rgba(255,255,255,.1);
  border-radius:18px;padding:0;max-width:380px;width:100%;
  box-shadow:0 24px 70px rgba(0,0,0,.7);
  overflow:hidden;
}
.app.light .continue-modal{background:#fff;border-color:rgba(0,0,0,.12);}
.cm-header{display:flex;align-items:center;justify-content:space-between;padding:18px 20px 14px;}
.cm-title{font-size:16px;font-weight:700;color:#e2e4e9;}
.app.light .cm-title{color:#181a22}
.cm-close{width:28px;height:28px;border:none;border-radius:7px;background:rgba(255,255,255,.07);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#6b7280;transition:all .15s;}
.cm-close:hover{background:rgba(255,255,255,.12);color:#e2e4e9}
.cm-section{padding:0 20px 16px;}
.cm-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#6b7280;margin-bottom:9px;}
.cm-toggle-row{display:flex;gap:8px;}
.cm-toggle{display:inline-flex;align-items:center;gap:5px;padding:7px 16px;border-radius:24px;border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);font-family:inherit;font-size:13px;font-weight:600;color:#9ba3af;cursor:pointer;transition:all .15s;}
.cm-toggle.active{background:#1c5ec0;border-color:#4a7cf7;color:#fff;}
.cm-toggle:hover:not(.active){border-color:rgba(255,255,255,.25);color:#d1d5db;}
.app.light .cm-toggle{border-color:rgba(0,0,0,.12);color:#6b7280;background:#f4f5f9}
.app.light .cm-toggle.active{background:#3b6af5;border-color:#3b6af5;color:#fff}
.cm-check{font-size:11px;font-weight:800;}
.cm-count-row{display:flex;gap:7px;flex-wrap:wrap;}
.cm-count-pill{padding:7px 16px;border-radius:24px;border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);font-family:inherit;font-size:13px;font-weight:700;color:#9ba3af;cursor:pointer;transition:all .15s;display:inline-flex;align-items:center;gap:5px;}
.cm-count-pill:hover{border-color:rgba(255,255,255,.3);color:#d1d5db;}
.cm-count-pill.active{background:#1c5ec0;border-color:#4a7cf7;color:#fff;}
.app.light .cm-count-pill{border-color:rgba(0,0,0,.12);color:#6b7280;background:#f4f5f9}
.app.light .cm-count-pill.active{background:#3b6af5;border-color:#3b6af5;color:#fff}
.cm-custom-input{background:transparent;border:none;outline:none;font-family:inherit;font-size:13px;font-weight:700;color:#fff;width:28px;text-align:center;}
.cm-count-hint{font-size:11px;color:#4b5563;margin-top:7px;}
.cm-no-more{font-size:12.5px;color:#6b7280;padding:8px 0;}
.cm-diff-row{display:flex;gap:7px;}
.cm-diff-pill{display:inline-flex;align-items:center;gap:5px;padding:7px 14px;border-radius:24px;border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);font-family:inherit;font-size:12.5px;font-weight:600;color:#9ba3af;cursor:pointer;transition:all .15s;}
.cm-diff-pill:hover{border-color:rgba(255,255,255,.25);color:#d1d5db;}
.cm-diff-pill.active-beginner{border-color:#22c55e;background:rgba(34,197,94,.12);color:#4ade80;}
.cm-diff-pill.active-advanced{border-color:#f59e0b;background:rgba(245,158,11,.12);color:#fbbf24;}
.cm-diff-pill.active-pro{border-color:#ef4444;background:rgba(239,68,68,.12);color:#f87171;}
.app.light .cm-diff-pill{border-color:rgba(0,0,0,.12);color:#6b7280;background:#f4f5f9}
.cm-actions{display:flex;gap:10px;padding:14px 20px 18px;border-top:1px solid rgba(255,255,255,.07);}
.app.light .cm-actions{border-color:rgba(0,0,0,.08)}
.cm-finish-btn{flex:0 0 auto;padding:10px 18px;border:1.5px solid rgba(255,255,255,.12);border-radius:22px;background:transparent;font-family:inherit;font-size:13px;font-weight:600;color:#9ba3af;cursor:pointer;transition:all .15s;}
.cm-finish-btn:hover{border-color:rgba(255,255,255,.25);color:#e2e4e9;}
.app.light .cm-finish-btn{border-color:rgba(0,0,0,.15);color:#6b7280}
.cm-confirm-btn{flex:1;padding:10px 18px;border:none;border-radius:22px;background:#4a7cf7;font-family:inherit;font-size:13px;font-weight:700;color:#fff;cursor:pointer;transition:background .15s;}
.cm-confirm-btn:hover{background:#3060d4;}
.cm-confirm-btn:disabled{opacity:.35;cursor:not-allowed;}

/* ── SHARE SHEET ── */
.sheet-overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);backdrop-filter:blur(3px);z-index:200;}
.share-sheet{
  position:fixed;bottom:0;left:0;right:0;
  max-width:680px;margin:0 auto;
  background:#1c1f28;border:1px solid rgba(255,255,255,.1);
  border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom,0px);
  z-index:201;box-shadow:0 -8px 40px rgba(0,0,0,.5);
  animation:sheetUp .22s ease;
}
@keyframes sheetUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
.app.light .share-sheet{background:#fff;border-color:rgba(0,0,0,.1)}
.sheet-handle{width:36px;height:4px;border-radius:2px;background:rgba(255,255,255,.15);margin:12px auto 0;}
.sheet-header{display:flex;align-items:center;justify-content:space-between;padding:12px 18px 10px;}
.sheet-title{font-size:14px;font-weight:700;color:#e2e4e9;}
.app.light .sheet-title{color:#181a22}
.sheet-close{width:28px;height:28px;border:none;border-radius:7px;background:rgba(255,255,255,.07);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#6b7280;transition:all .15s;}
.sheet-close:hover{background:rgba(255,255,255,.12);color:#d1d5db}
.sheet-text-preview{margin:0 18px 14px;padding:9px 13px;background:rgba(255,255,255,.05);border-radius:8px;font-size:12px;color:#9ba3af;line-height:1.4;}
.app.light .sheet-text-preview{background:rgba(0,0,0,.04);color:#6b7280}
.share-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:0 18px 20px;}
@media(max-width:380px){.share-grid{grid-template-columns:repeat(3,1fr)}}
.share-option{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;border-radius:12px;border:1.5px solid rgba(255,255,255,.07);background:var(--opt-bg,rgba(255,255,255,.05));cursor:pointer;transition:all .15s;font-family:inherit;}
.share-option:hover{transform:translateY(-2px);filter:brightness(1.15);}
.share-option-icon{width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;color:var(--opt-color,#9ba3af);}
.share-option-label{font-size:10.5px;font-weight:600;color:#9ba3af;text-align:center;line-height:1.2;}

/* ── PAST ATTEMPTS DRAWER ── */
.drawer-overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);backdrop-filter:blur(3px);z-index:200;}
.drawer{position:fixed;right:0;top:0;bottom:0;width:min(360px,100vw);background:#1c1f28;border-left:1px solid rgba(255,255,255,.1);z-index:201;display:flex;flex-direction:column;box-shadow:-8px 0 40px rgba(0,0,0,.5);animation:drawerIn .2s ease;}
@keyframes drawerIn{from{transform:translateX(100%)}to{transform:translateX(0)}}
.drawer-header{padding:18px 18px 14px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:flex-start;justify-content:space-between;flex-shrink:0;}
.drawer-title{font-size:15px;font-weight:700;color:#e2e4e9}
.drawer-sub{font-size:12px;color:#6b7280;margin-top:2px}
.drawer-close{width:30px;height:30px;border:none;border-radius:7px;background:rgba(255,255,255,.07);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#6b7280;flex-shrink:0;transition:all .15s;}
.drawer-close:hover{background:rgba(255,255,255,.12);color:#d1d5db}
.drawer-body{flex:1;overflow-y:auto;padding:14px 18px;display:flex;flex-direction:column;gap:10px;}
.drawer-empty{text-align:center;color:#6b7280;font-size:13px;padding:40px 0;}
.attempt-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;}
.attempt-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;}
.attempt-badge{font-size:11px;font-weight:700;padding:2px 8px;border-radius:20px;}
.attempt-badge.beginner{background:rgba(34,197,94,.15);color:#4ade80}
.attempt-badge.advanced{background:rgba(245,158,11,.15);color:#fbbf24}
.attempt-badge.pro{background:rgba(239,68,68,.15);color:#f87171}
.attempt-pct{font-size:18px;font-weight:700;}
.attempt-pct.good{color:#4ade80}
.attempt-pct.fair{color:#fbbf24}
.attempt-pct.low{color:#f87171}
.attempt-meta{display:flex;gap:14px;margin-bottom:9px;}
.attempt-stat{display:flex;align-items:center;gap:4px;font-size:11.5px;color:#6b7280;}
.attempt-bar-bg{height:4px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden;}
.attempt-bar-fill{height:100%;border-radius:3px;transition:width .5s ease;}
.attempt-bar-fill.good{background:#22c55e}
.attempt-bar-fill.fair{background:#f59e0b}
.attempt-bar-fill.low{background:#ef4444}

/* ── KB PANEL ── */
.kb-panel{position:absolute;bottom:60px;right:16px;background:#1c1f28;border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:14px 16px;z-index:80;min-width:220px;box-shadow:0 8px 30px rgba(0,0,0,.5);}
.kb-panel.light{background:#fff;border-color:rgba(0,0,0,.12);}
.kb-panel-title{font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#4b5563;margin-bottom:10px;}
.kb-row{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:6px;font-size:12px;}
.kb-row:last-child{margin-bottom:0}
.kb-action{color:#9ba3af;}
.kb-keys{display:flex;gap:3px;}
.kk{display:inline-block;padding:2px 6px;border-radius:4px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.13);font-size:11px;font-family:monospace;color:#d1d5db;}
.kb-fab{position:absolute;bottom:16px;right:16px;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#6b7280;z-index:70;transition:all .15s;backdrop-filter:blur(8px);}
.kb-fab:hover{background:rgba(255,255,255,.12);color:#d1d5db;border-color:rgba(255,255,255,.22);}

/* ── SCROLLBAR ── */
::-webkit-scrollbar{width:4px;height:4px}
::-webkit-scrollbar-track{background:transparent}
.fc-landing-card{display:flex;align-items:center;gap:13px;padding:14px 15px;background:linear-gradient(135deg,rgba(74,124,247,.1),rgba(74,124,247,.08));border:1px solid rgba(74,124,247,.25);border-radius:12px;cursor:pointer;transition:all .18s;margin-top:2px;}
.fc-landing-card:hover{background:linear-gradient(135deg,rgba(74,124,247,.18),rgba(74,124,247,.14));border-color:rgba(74,124,247,.45);transform:translateY(-1px);}
.app.light .fc-landing-card{background:linear-gradient(135deg,rgba(74,124,247,.07),rgba(74,124,247,.05));border-color:rgba(74,124,247,.2);}
.fc-landing-info{flex:1;}
.fc-landing-title{font-size:14px;font-weight:700;color:#e2e4e9;}
.app.light .fc-landing-title{color:#181a22}
.fc-landing-sub{font-size:12px;color:#9ba3af;margin-top:2px;}
.fc-landing-arrow{color:#4a7cf7;flex-shrink:0;}

/* ── SETUP FLASHCARD SHORTCUT ── */
.setup-fc-shortcut{width:100%;display:flex;align-items:center;gap:12px;padding:13px 14px;background:rgba(74,124,247,.08);border:1.5px solid rgba(74,124,247,.22);border-radius:11px;cursor:pointer;font-family:inherit;text-align:left;transition:all .15s;}
.setup-fc-shortcut:hover{background:rgba(74,124,247,.14);border-color:rgba(74,124,247,.38);}
.app.light .setup-fc-shortcut{background:rgba(74,124,247,.05);border-color:rgba(74,124,247,.18);}
.setup-fc-icon{width:34px;height:34px;border-radius:9px;background:rgba(74,124,247,.2);display:flex;align-items:center;justify-content:center;color:#6b92f6;flex-shrink:0;}
.setup-fc-label{font-size:13px;font-weight:700;color:#8ba4f8;}
.setup-fc-sub{font-size:11.5px;color:#9ba3af;margin-top:2px;}
.setup-fc-arrow{font-size:18px;color:#c9a84c;margin-left:auto;flex-shrink:0;}

/* ── RESULTS FLASHCARD SHORTCUT ── */
.btn-flashcard-shortcut{display:flex;align-items:center;justify-content:space-between;width:100%;padding:12px 14px;background:rgba(74,124,247,.08);border:1px solid rgba(74,124,247,.2);border-radius:12px;cursor:pointer;margin-bottom:12px;transition:all .15s;font-family:inherit;}
.btn-flashcard-shortcut:hover{background:rgba(74,124,247,.14);border-color:rgba(74,124,247,.36);}
.bfs-left{display:flex;align-items:center;gap:12px;text-align:left;}
.bfs-icon{width:32px;height:32px;border-radius:8px;background:rgba(74,124,247,.2);display:flex;align-items:center;justify-content:center;color:#6b92f6;flex-shrink:0;}
.bfs-label{font-size:13px;font-weight:700;color:#8ba4f8;}
.bfs-desc{font-size:11.5px;color:#9ba3af;margin-top:2px;}
.bfs-arrow{font-size:16px;color:#c9a84c;flex-shrink:0;}

/* ── FLASHCARD SETUP VIEW ── */
.fc-setup-body{flex:1;overflow-y:auto;padding:18px 18px 24px;display:flex;flex-direction:column;gap:20px;}
.fc-setup-section{display:flex;flex-direction:column;gap:10px;}
.fc-setup-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#6b7280;display:flex;align-items:center;gap:10px;}
.fc-source-list{display:flex;flex-direction:column;gap:6px;}
.fc-source-row{display:flex;align-items:center;gap:12px;padding:12px 14px;background:rgba(255,255,255,.04);border:1.5px solid rgba(255,255,255,.07);border-radius:10px;cursor:pointer;font-family:inherit;text-align:left;transition:all .15s;}
.fc-source-row:hover:not(.disabled){background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.15);}
.fc-source-row.active{border-color:#4a7cf7;background:rgba(74,124,247,.08);}
.fc-source-row.disabled{opacity:.4;cursor:not-allowed;}
.app.light .fc-source-row{background:#fff;border-color:rgba(0,0,0,.09);}
.app.light .fc-source-row.active{border-color:#4a7cf7;background:rgba(74,124,247,.06);}
.fc-source-icon{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}.app.light .fc-source-icon{box-shadow:0 0 0 1.5px rgba(0,0,0,.08);}
.fc-source-info{flex:1;}
.fc-source-name{font-size:13.5px;font-weight:600;color:#e2e4e9;}
.app.light .fc-source-name{color:#181a22}
.fc-source-sub{font-size:12px;color:#6b7280;margin-top:2px;}
.fc-source-check{color:#4a7cf7;flex-shrink:0;}
.fc-mode-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}
.fc-mode-card{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 10px;background:rgba(255,255,255,.04);border:1.5px solid rgba(255,255,255,.08);border-radius:12px;cursor:pointer;font-family:inherit;text-align:center;transition:all .18s;position:relative;overflow:hidden;}
.fc-mode-card:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.15);}
.app.light .fc-mode-card{background:#fff;border-color:rgba(0,0,0,.09);}
.fc-mode-icon{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin-bottom:4px;}
.fc-mode-label{font-size:12.5px;font-weight:700;color:#e2e4e9;}
.app.light .fc-mode-label{color:#181a22}
.fc-mode-desc{font-size:11px;color:#6b7280;line-height:1.35;}
.fc-mode-dot{position:absolute;top:8px;right:8px;width:7px;height:7px;border-radius:50%;}
.fc-setup-cta{display:flex;flex-direction:column;gap:8px;}
.fc-cta-hint{font-size:12px;color:#6b7280;text-align:center;}
.fc-start-btn{display:flex;align-items:center;justify-content:center;}
.fc-start-btn:disabled{opacity:.35;cursor:not-allowed;}
.fc-custom-picker{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:14px;}
.app.light .fc-custom-picker{background:#f9faff;border-color:rgba(0,0,0,.08);}
.fc-topic-select{margin-left:10px;background:#1e2130;border:1px solid rgba(255,255,255,.15);border-radius:6px;color:#e2e4e9;font-family:inherit;font-size:11px;padding:3px 7px;cursor:pointer;color-scheme:dark;}
.fc-topic-select option{background:#1e2130;color:#e2e4e9;}
.app.light .fc-topic-select{background:#fff;border-color:rgba(0,0,0,.12);color:#181a22;color-scheme:light;}
.app.light .fc-topic-select option{background:#fff;color:#181a22;}
.fc-custom-list{max-height:200px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;margin-bottom:10px;}
.fc-custom-item{display:flex;align-items:flex-start;gap:10px;padding:9px 10px;border-radius:8px;border:1px solid transparent;background:rgba(255,255,255,.03);cursor:pointer;font-family:inherit;text-align:left;transition:all .12s;}
.fc-custom-item:hover{background:rgba(255,255,255,.06);}
.fc-custom-item.checked{background:rgba(74,124,247,.08);border-color:rgba(74,124,247,.2);}
.app.light .fc-custom-item{background:#fff;}
.app.light .fc-custom-item.checked{background:rgba(74,124,247,.06);border-color:rgba(74,124,247,.18);}
.fc-custom-cb{width:16px;height:16px;border-radius:4px;border:1.5px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;transition:all .12s;color:#fff;}
.fc-custom-cb.checked{background:#4a7cf7;border-color:#4a7cf7;}
.app.light .fc-custom-cb{border-color:rgba(0,0,0,.2);}
.fc-custom-q{font-size:12.5px;color:#d1d5db;line-height:1.4;}
.app.light .fc-custom-q{color:#374151}
.fc-custom-actions{display:flex;gap:8px;}
.fc-custom-action-btn{padding:5px 12px;border:1px solid rgba(255,255,255,.1);border-radius:20px;background:transparent;font-family:inherit;font-size:11.5px;color:#9ba3af;cursor:pointer;transition:all .12s;}
.fc-custom-action-btn:hover{border-color:rgba(255,255,255,.22);color:#d1d5db;}

/* ── FLASHCARD PLAY VIEW ── */
.fc-progress-wrap{padding:8px 16px 6px;flex-shrink:0;}
.fc-progress-bar{height:4px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden;margin-bottom:7px;}
.app.light .fc-progress-bar{background:rgba(0,0,0,.08);}
.fc-progress-fill{height:100%;border-radius:3px;background:linear-gradient(90deg,#4a7cf7,#c9a84c);transition:width .4s ease;}
.fc-progress-fill.blitz{background:linear-gradient(90deg,#f59e0b,#fbbf24);transition:width .9s linear;}
.fc-progress-meta{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.fc-meta-badge{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;color:#6b7280;}
.fc-topic-tag{margin-left:auto;font-size:11px;font-weight:600;color:#6b7280;background:rgba(255,255,255,.06);padding:2px 8px;border-radius:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:140px;}
.app.light .fc-topic-tag{background:rgba(0,0,0,.06);}

/* Stage */
.fc-stage{flex:1;display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;perspective:1200px;padding:12px 20px;}
.fc-card-scene{position:relative;width:100%;max-width:480px;height:300px;transform-style:preserve-3d;animation:cardEntrance .28s cubic-bezier(.34,1.56,.64,1);}
@keyframes cardEntrance{from{transform:scale(.92) translateY(12px);opacity:0}to{transform:scale(1) translateY(0);opacity:1}}
.fc-card-scene.fly-right{animation:flyRight .32s ease forwards;}
.fc-card-scene.fly-left {animation:flyLeft  .32s ease forwards;}
@keyframes flyRight{to{transform:translateX(120%) rotate(12deg);opacity:0}}
@keyframes flyLeft {to{transform:translateX(-120%) rotate(-12deg);opacity:0}}

/* Ghost stack cards */
.fc-card-ghost{position:absolute;width:100%;max-width:480px;border-radius:18px;left:50%;transform:translateX(-50%);pointer-events:none;}
.fc-ghost-1{height:296px;bottom:-6px;background:rgba(74,124,247,.14);border:1px solid rgba(74,124,247,.18);border-radius:16px;transform:translateX(-50%) scale(.96);}
.fc-ghost-2{height:290px;bottom:-12px;background:rgba(74,124,247,.08);border:1px solid rgba(74,124,247,.1);border-radius:14px;transform:translateX(-50%) scale(.92);}

/* 3D flip card */
.fc-card{width:100%;height:100%;position:relative;transform-style:preserve-3d;transition:transform .52s cubic-bezier(.4,0,.2,1);cursor:pointer;border-radius:18px;}
.fc-card.flipped{transform:rotateY(180deg);}
.fc-card-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:18px;display:flex;flex-direction:column;padding:22px;overflow:hidden;}
.fc-card-front{background:linear-gradient(145deg,#1e2130,#161921);border:1px solid rgba(74,124,247,.25);}
.app.light .fc-card-front{background:linear-gradient(145deg,#ffffff,#f4f5ff);border-color:rgba(74,124,247,.2);}
.fc-card-back{background:linear-gradient(145deg,#0d1f12,#111a14);border:1px solid rgba(34,197,94,.25);transform:rotateY(180deg);}
.app.light .fc-card-back{background:linear-gradient(145deg,#f0fff4,#f4fff6);border-color:rgba(34,197,94,.25);}
.fc-face-label{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:#6b7280;margin-bottom:10px;}
.answer-label{color:#4ade80 !important;}
.fc-face-content{flex:1;font-size:15px;font-weight:600;line-height:1.6;color:#e2e4e9;display:flex;align-items:center;}
.app.light .fc-face-content{color:#181a22}
.answer-content{color:#d1fae5 !important;font-size:16px;}
.app.light .answer-content{color:#14532d !important;}
.fc-rationale{font-size:12px;color:#6b7280;line-height:1.5;border-top:1px solid rgba(255,255,255,.06);padding-top:10px;margin-top:8px;}
.app.light .fc-rationale{color:#4b5563;border-color:rgba(0,0,0,.08);}
.fc-hint-btn{display:inline-flex;align-items:center;gap:5px;background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.2);border-radius:20px;padding:4px 11px;font-family:inherit;font-size:11.5px;font-weight:600;color:#fbbf24;cursor:pointer;margin-top:6px;transition:all .15s;width:fit-content;}
.fc-hint-btn:hover{background:rgba(245,158,11,.2);}
.fc-hint-text{margin-top:8px;padding:8px 12px;background:rgba(245,158,11,.08);border-radius:8px;font-size:12.5px;color:#fcd34d;line-height:1.45;}
.fc-flip-cue{font-size:10.5px;color:rgba(107,114,128,.6);text-align:center;margin-top:auto;padding-top:8px;letter-spacing:.02em;}

/* Swipe hint */
.fc-swipe-hint{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);font-size:11px;color:rgba(107,114,128,.5);white-space:nowrap;pointer-events:none;}

/* Footer */
.fc-footer{display:flex;align-items:center;justify-content:center;gap:10px;padding:10px 20px 8px;border-top:1px solid rgba(255,255,255,.06);flex-shrink:0;}
.app.light .fc-footer{border-color:rgba(0,0,0,.08);}
.fc-action-btn{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:12px;border:none;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;transition:all .15s;max-width:180px;}
.fc-still{background:rgba(239,68,68,.12);color:#f87171;border:1.5px solid rgba(239,68,68,.25);}
.fc-still:hover{background:rgba(239,68,68,.2);border-color:rgba(239,68,68,.4);}
.fc-got{background:rgba(34,197,94,.12);color:#4ade80;border:1.5px solid rgba(34,197,94,.25);}
.fc-got:hover{background:rgba(34,197,94,.2);border-color:rgba(34,197,94,.4);}
.fc-blitz-skip{background:rgba(255,255,255,.06);color:#9ba3af;border:1.5px solid rgba(255,255,255,.1);}
.fc-blitz-skip:hover{background:rgba(255,255,255,.1);}
.fc-blitz-got{background:rgba(34,197,94,.12);color:#4ade80;border:1.5px solid rgba(34,197,94,.25);}
.fc-blitz-got:hover{background:rgba(34,197,94,.2);}
.fc-nav-btn{width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.1);background:rgba(255,255,255,.06);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#9ba3af;transition:all .15s;flex-shrink:0;}
.fc-nav-btn:hover:not(:disabled){background:rgba(255,255,255,.12);color:#e2e4e9;border-color:rgba(255,255,255,.2);}
.fc-nav-btn:disabled{opacity:.25;cursor:default;}
.fc-flip-btn{flex:1;max-width:160px;display:flex;align-items:center;justify-content:center;gap:7px;padding:11px 20px;border-radius:24px;background:rgba(74,124,247,.15);border:1.5px solid rgba(74,124,247,.28);font-family:inherit;font-size:13px;font-weight:700;color:#8ba4f8;cursor:pointer;transition:all .15s;}
.fc-flip-btn:hover{background:rgba(74,124,247,.25);border-color:rgba(74,124,247,.45);}

/* KB hint strip */
.fc-kb-hint{display:flex;align-items:center;justify-content:center;gap:14px;padding:4px 0 8px;flex-shrink:0;}
.fc-kb-hint span{font-size:10.5px;color:rgba(107,114,132,.45);}

/* ── FLASHCARD RESULTS ── */
.fc-results-body{flex:1;overflow-y:auto;padding:24px 20px;}
.fc-results-hero{text-align:center;margin-bottom:22px;}
.fc-results-trophy{display:flex;justify-content:center;margin-bottom:10px;}
.fc-results-hl{font-size:22px;font-weight:700;color:#e2e4e9;margin-bottom:5px;}
.app.light .fc-results-hl{color:#181a22}
.fc-results-sub{font-size:13px;font-weight:700;}
.fc-stats-grid{display:flex;gap:10px;justify-content:center;margin-bottom:18px;}
.fc-stat{flex:1;max-width:130px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:14px;text-align:center;}
.app.light .fc-stat{background:#fff;border-color:rgba(0,0,0,.09);}
.fc-stat-val{font-size:28px;font-weight:700;color:#e2e4e9;margin-bottom:4px;}
.app.light .fc-stat-val{color:#181a22}
.fc-stat-lbl{font-size:11.5px;color:#6b7280;}
.fc-mastery-wrap{margin-bottom:16px;}
.fc-mastery-label{display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;color:#9ba3af;margin-bottom:7px;}
.fc-mastery-track{height:8px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden;}
.app.light .fc-mastery-track{background:rgba(0,0,0,.08);}
.fc-mastery-fill{height:100%;border-radius:4px;transition:width .6s ease;}
.fc-xp-callout{display:flex;align-items:center;gap:10px;background:rgba(201,168,76,.1);border:1px solid rgba(201,168,76,.2);border-radius:10px;padding:11px 14px;margin-bottom:18px;font-size:13px;color:#93c5fd;line-height:1.4;}
.fc-xp-callout strong{color:#e2e4e9;}
.app.light .fc-xp-callout strong{color:#181a22}
.fc-results-actions{display:flex;flex-direction:column;gap:8px;}
.fc-results-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px;border-radius:12px;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;transition:all .15s;}
.fc-results-btn.primary{background:#4a7cf7;border:none;color:#fff;}
.fc-results-btn.primary:hover{background:#2d5cd4;}
.fc-results-btn.secondary{background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.12);color:#d1d5db;}
.fc-results-btn.secondary:hover{background:rgba(255,255,255,.1);}
.fc-results-btn.ghost{background:transparent;border:1.5px solid rgba(255,255,255,.08);color:#6b7280;}
.fc-results-btn.ghost:hover{border-color:rgba(255,255,255,.18);color:#9ba3af;}
.app.light .fc-results-btn.secondary{background:#fff;border-color:rgba(0,0,0,.1);color:#374151;}

/* ── COMINGSOON CARDS — interactive ── */
.analyze-card{display:flex;align-items:center;gap:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:14px 16px;margin-bottom:10px;opacity:.85;font-family:inherit;text-align:left;width:100%;cursor:default;transition:all .15s;}
.analyze-card.clickable{cursor:pointer;opacity:1;}
.analyze-card.clickable:hover{background:rgba(26,115,232,.1);border-color:rgba(26,115,232,.3);transform:translateY(-1px);}
.app.light .analyze-card{background:#fff;border-color:rgba(0,0,0,.09)}
.cs-badge.live{background:rgba(26,115,232,.15);border-color:rgba(26,115,232,.3);color:#60a5fa;}
.cs-card{display:flex;gap:11px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:13px;opacity:.8;font-family:inherit;text-align:left;cursor:default;transition:all .15s;}
.cs-card.clickable{cursor:pointer;opacity:1;}
.cs-card.clickable:hover{background:rgba(74,124,247,.1);border-color:rgba(74,124,247,.3);transform:translateY(-1px);}
.cs-card:disabled{cursor:not-allowed;}
.app.light .cs-card{background:#fff;border-color:rgba(0,0,0,.09)}
.cs-card-live{display:inline-block;margin-left:6px;font-size:9px;font-weight:800;padding:1px 5px;border-radius:10px;background:rgba(74,124,247,.2);color:#8ba4f8;vertical-align:middle;}
.cs-card-live.ai{background:rgba(26,115,232,.2);color:#60a5fa;}

/* ── SETUP SHORTCUTS ── */
.setup-shortcuts{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;}
.setup-shortcut-btn{display:flex;align-items:center;gap:10px;padding:12px 13px;border-radius:11px;border:1.5px solid;font-family:inherit;text-align:left;cursor:pointer;transition:all .15s;}
.setup-shortcut-btn.fc{border-color:rgba(74,124,247,.25);background:rgba(74,124,247,.07);}
.setup-shortcut-btn.fc:hover{background:rgba(74,124,247,.14);border-color:rgba(74,124,247,.4);}
.setup-shortcut-btn.sg{border-color:rgba(22,163,74,.25);background:rgba(22,163,74,.07);}
.setup-shortcut-btn.sg:hover{background:rgba(22,163,74,.14);border-color:rgba(22,163,74,.4);}
.setup-sc-icon{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:rgba(74,124,247,.2);color:#6b92f6;flex-shrink:0;}
.setup-sc-icon.sg{background:rgba(22,163,74,.2);color:#4ade80;}
.setup-sc-label{font-size:12.5px;font-weight:700;color:#e2e4e9;}
.app.light .setup-sc-label{color:#181a22}
.setup-sc-sub{font-size:11px;color:#6b7280;margin-top:1px;}

/* ── API KEY GATE ── */
.akg-modal{background:#1c1f28;border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:26px 22px;max-width:360px;width:100%;box-shadow:0 24px 70px rgba(0,0,0,.7);position:relative;}
.app.light .akg-modal{background:#fff;border-color:rgba(0,0,0,.12);}
.akg-close{position:absolute;top:14px;right:14px;width:28px;height:28px;border:none;border-radius:7px;background:rgba(255,255,255,.07);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#6b7280;}
.akg-close:hover{background:rgba(255,255,255,.12);color:#d1d5db;}
.akg-body{display:flex;flex-direction:column;gap:12px;}
.akg-icon{display:flex;justify-content:center;color:#c9a84c;}
.akg-title{font-size:16px;font-weight:700;color:#e2e4e9;text-align:center;}
.app.light .akg-title{color:#181a22}
.akg-desc{font-size:13px;color:#9ba3af;text-align:center;line-height:1.55;}
.akg-link{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;color:#4a7cf7;text-decoration:none;font-weight:600;align-self:center;}
.akg-link:hover{color:#7a9ffd;}
.akg-input-wrap{display:flex;align-items:center;background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.12);border-radius:9px;overflow:hidden;}
.app.light .akg-input-wrap{background:#f4f5f9;border-color:rgba(0,0,0,.15);}
.akg-input{flex:1;background:transparent;border:none;outline:none;padding:10px 13px;font-family:inherit;font-size:13px;color:#e2e4e9;font-variant-ligatures:none;}
.app.light .akg-input{color:#181a22;}
.akg-eye{width:36px;flex-shrink:0;border:none;background:transparent;cursor:pointer;color:#6b7280;display:flex;align-items:center;justify-content:center;}
.akg-err{font-size:12px;color:#f87171;}
.akg-actions{display:flex;gap:8px;}
.akg-cancel{flex:0 0 auto;padding:10px 16px;border:1.5px solid rgba(255,255,255,.12);border-radius:9px;background:transparent;font-family:inherit;font-size:13px;color:#9ba3af;cursor:pointer;}
.akg-cancel:hover{border-color:rgba(255,255,255,.25);color:#d1d5db;}
.akg-save{flex:1;padding:10px;background:#4a7cf7;border:none;border-radius:9px;font-family:inherit;font-size:13px;font-weight:700;color:#fff;cursor:pointer;transition:background .15s;}
.akg-save:hover{background:#3060d4;}
.akg-save:disabled{opacity:.35;cursor:not-allowed;}
.akg-note{font-size:10.5px;color:#4b5563;text-align:center;line-height:1.45;}
.akg-note code{font-size:10px;background:rgba(255,255,255,.06);padding:1px 4px;border-radius:3px;}

/* ── SHARED AI STATE (loading / error / empty) ── */
.sg-body{flex:1;overflow-y:auto;padding:18px 18px 24px;display:flex;flex-direction:column;gap:16px;}
.sg-empty{display:flex;flex-direction:column;align-items:center;gap:10px;padding:40px 20px;text-align:center;}
.sg-empty-icon{font-size:36px;}
.sg-empty-title{font-size:16px;font-weight:700;color:#e2e4e9;}
.app.light .sg-empty-title{color:#181a22}
.sg-empty-sub{font-size:13px;color:#6b7280;line-height:1.5;}
.sg-loading{display:flex;flex-direction:column;align-items:center;gap:14px;padding:32px 0;}
.sg-spinner{width:36px;height:36px;border-radius:50%;border:3px solid rgba(201,168,76,.2);border-top-color:#c9a84c;animation:spin .8s linear infinite;}
@keyframes spin{to{transform:rotate(360deg)}}
.sg-loading-text{font-size:13px;color:#9ba3af;}
.sg-error{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.2);border-radius:12px;padding:14px 16px;}
.sg-error-title{font-size:13.5px;font-weight:700;color:#f87171;margin-bottom:5px;}
.sg-error-msg{font-size:12.5px;color:#9ba3af;line-height:1.45;margin-bottom:10px;}
.sg-error-actions{display:flex;gap:10px;align-items:center;}
.sg-retry-btn{padding:7px 14px;border-radius:8px;background:rgba(239,68,68,.15);border:1px solid rgba(239,68,68,.25);font-family:inherit;font-size:12.5px;font-weight:700;color:#f87171;cursor:pointer;}
.sg-retry-btn:hover{background:rgba(239,68,68,.22);}
.sg-key-link{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:#9ba3af;background:none;border:none;cursor:pointer;font-family:inherit;}
.sg-key-link:hover{color:#d1d5db;}
.sg-key-banner{display:flex;align-items:center;gap:12px;background:rgba(201,168,76,.08);border:1px solid rgba(201,168,76,.18);border-radius:12px;padding:13px 15px;}
.sg-key-banner-text{flex:1;}
.sg-key-banner-title{font-size:13px;font-weight:700;color:#93c5fd;}
.sg-key-banner-sub{font-size:12px;color:#9ba3af;margin-top:2px;}
.sg-key-btn{padding:7px 14px;border-radius:20px;background:#4a7cf7;border:none;font-family:inherit;font-size:12px;font-weight:700;color:#fff;cursor:pointer;white-space:nowrap;flex-shrink:0;}
.sg-key-btn:hover{background:#3060d4;}

/* ── STRENGTHS VIEW ── */
.sg-section-label{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#6b7280;}
.sg-snapshot{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:14px;}
.app.light .sg-snapshot{background:#f9faff;border-color:rgba(0,0,0,.08);}
.sg-topic-grid{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px;}
.sg-topic-pill{display:flex;align-items:center;gap:6px;padding:5px 11px;background:rgba(255,255,255,.06);border-radius:20px;font-size:12px;}
.sg-topic-name{color:#d1d5db;font-weight:600;}
.app.light .sg-topic-name{color:#374151}
.sg-topic-pct{font-weight:800;}
.sg-topic-trend{display:inline-flex;align-items:center;gap:2px;font-size:10px;font-weight:700;}
.sg-topic-trend.up{color:#4ade80;}
.sg-topic-trend.down{color:#f87171;}
.sg-result{display:flex;flex-direction:column;gap:14px;}
.sg-summary-card{display:flex;align-items:flex-start;gap:10px;background:rgba(201,168,76,.1);border:1px solid rgba(201,168,76,.2);border-radius:12px;padding:14px;}
.sg-summary-text{font-size:13.5px;color:#bfdbfe;line-height:1.55;margin:0;}
.app.light .sg-summary-text{color:#5b21b6;}
.sg-section{display:flex;flex-direction:column;gap:8px;}
.sg-section-header{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;}
.strengths-header{color:#4ade80;}
.growth-header{color:#fb923c;}
.sg-card{border-radius:11px;padding:13px 15px;border:1px solid;}
.sg-strength{background:rgba(34,197,94,.07);border-color:rgba(34,197,94,.2);}
.sg-growth{background:rgba(251,146,60,.07);border-color:rgba(251,146,60,.2);}
.sg-card-topic{font-size:13px;font-weight:700;color:#e2e4e9;margin-bottom:5px;}
.app.light .sg-card-topic{color:#181a22}
.sg-card-insight{font-size:12.5px;color:#9ba3af;line-height:1.5;}
.sg-card-tip{font-size:12px;color:#fbbf24;margin-top:7px;padding:6px 10px;background:rgba(245,158,11,.08);border-radius:7px;line-height:1.4;}
.sg-practice-btn{display:inline-flex;align-items:center;gap:4px;margin-top:9px;padding:5px 12px;border-radius:20px;background:rgba(251,146,60,.12);border:1px solid rgba(251,146,60,.25);font-family:inherit;font-size:11.5px;font-weight:700;color:#fb923c;cursor:pointer;transition:all .15s;}
.sg-practice-btn:hover{background:rgba(251,146,60,.2);}
.sg-next-card{background:rgba(74,124,247,.07);border:1px solid rgba(74,124,247,.18);border-radius:12px;padding:14px;}
.sg-next-label{font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;color:#4a7cf7;margin-bottom:6px;}
.sg-next-text{font-size:13.5px;color:#93c5fd;line-height:1.55;}
.app.light .sg-next-text{color:#1e40af;}
.sg-rerun-row{display:flex;align-items:center;gap:14px;padding-top:4px;}
.sg-rerun-btn{display:inline-flex;align-items:center;gap:7px;padding:8px 16px;border-radius:20px;background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.12);font-family:inherit;font-size:12.5px;font-weight:600;color:#9ba3af;cursor:pointer;transition:all .15s;}
.sg-rerun-btn:hover{background:rgba(255,255,255,.1);color:#d1d5db;}

/* ── STUDY GUIDE VIEW ── */
.sgv-topic-header{padding:12px 18px 0;border-bottom:1px solid rgba(255,255,255,.06);flex-shrink:0;}
.app.light .sgv-topic-header{border-color:rgba(0,0,0,.07);}
.sgv-topic-name{font-size:16px;font-weight:700;color:#e2e4e9;margin-bottom:2px;}
.app.light .sgv-topic-name{color:#181a22}
.sgv-topic-stack{font-size:12px;color:#6b7280;padding-bottom:10px;}
.sgv-toolbar{display:flex;align-items:center;gap:6px;padding:8px 16px;border-bottom:1px solid rgba(255,255,255,.06);flex-shrink:0;flex-wrap:wrap;}
.app.light .sgv-toolbar{border-color:rgba(0,0,0,.07);}
.sgv-tool-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 13px;border-radius:20px;border:1.5px solid rgba(255,255,255,.1);background:rgba(255,255,255,.05);font-family:inherit;font-size:12px;font-weight:600;color:#9ba3af;cursor:pointer;transition:all .15s;}
.sgv-tool-btn:hover:not(:disabled){background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.2);color:#d1d5db;}
.sgv-tool-btn:disabled{opacity:.35;cursor:not-allowed;}
.sgv-tool-btn.accent{background:rgba(74,124,247,.1);border-color:rgba(74,124,247,.25);color:#60a5fa;}
.sgv-tool-btn.accent:hover{background:rgba(74,124,247,.18);}
.app.light .sgv-tool-btn{border-color:rgba(0,0,0,.12);background:#f4f5f9;color:#6b7280;}
.spin{animation:spin .7s linear infinite;}
.sgv-body{flex:1;overflow-y:auto;padding:16px 18px 24px;display:flex;flex-direction:column;gap:12px;}
.sgv-skeleton{display:flex;flex-direction:column;gap:10px;padding:10px 0;}
.sgv-spinner-wrap{display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px 0;}
.sgv-skel-line{height:12px;border-radius:6px;background:rgba(255,255,255,.06);animation:skel 1.4s ease-in-out infinite alternate;}
@keyframes skel{from{opacity:.4}to{opacity:.9}}
/* ── SKELETON LOADING ─────────────────────────────────────────────────────── */
@keyframes skelShimmer {
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
}
.skel-line {
  background: linear-gradient(90deg,
    rgba(255,255,255,.05) 25%,
    rgba(255,255,255,.12) 50%,
    rgba(255,255,255,.05) 75%);
  background-size: 200% 100%;
  animation: skelShimmer 1.6s ease-in-out infinite;
}
.skel-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1.5px solid rgba(255,255,255,.06);
  background: rgba(255,255,255,.015);
  animation: skelShimmer 1.6s ease-in-out infinite;
  background-size: 200% 100%;
}
.skel-badge {
  width: 32px; height: 32px;
  border-radius: 10px;
  flex-shrink: 0;
  background: rgba(255,255,255,.07);
}
.skel-chevron {
  width: 14px; height: 14px;
  border-radius: 4px;
  flex-shrink: 0;
  background: rgba(255,255,255,.07);
}
.skel-stat {
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,.06);
  background: rgba(255,255,255,.015);
  animation: skelShimmer 1.6s ease-in-out infinite;
  background-size: 200% 100%;
}
/* Light mode overrides */
.app.light .skel-line {
  background: linear-gradient(90deg,
    rgba(0,0,0,.05) 25%,
    rgba(0,0,0,.10) 50%,
    rgba(0,0,0,.05) 75%);
  background-size: 200% 100%;
  animation: skelShimmer 1.6s ease-in-out infinite;
}
.app.light .skel-card,
.app.light .skel-stat {
  border-color: rgba(0,0,0,.08);
  background: rgba(0,0,0,.02);
  background-size: 200% 100%;
}
.app.light .skel-badge,
.app.light .skel-chevron {
  background: rgba(0,0,0,.08);
}

.sgv-overview{font-size:14px;color:#d1d5db;line-height:1.65;padding:14px;background:rgba(255,255,255,.04);border-radius:11px;border:1px solid rgba(255,255,255,.07);}
.app.light .sgv-overview{background:#f9faff;border-color:rgba(0,0,0,.08);color:#374151;}
.sgv-section{border:1px solid rgba(255,255,255,.08);border-radius:12px;overflow:hidden;flex-shrink:0;}
.app.light .sgv-section{border-color:rgba(0,0,0,.09);}
.sgv-section-hdr{display:flex;align-items:center;justify-content:space-between;width:100%;padding:11px 15px;background:rgba(255,255,255,.04);border:none;cursor:pointer;font-family:inherit;color:#9ba3af;transition:background .15s;}
.sgv-section-hdr:hover{background:rgba(255,255,255,.07);}
.app.light .sgv-section-hdr{background:#f4f5f9;color:#6b7280;}
.sgv-section-title{font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;}
.sgv-section-body{padding:10px 14px 14px;display:flex;flex-direction:column;gap:10px;}
.sgv-concept{padding:11px 13px;background:rgba(74,124,247,.06);border-left:3px solid rgba(74,124,247,.4);border-radius:0 8px 8px 0;}
.sgv-concept-title{font-size:13px;font-weight:700;color:#93c5fd;margin-bottom:5px;}
.sgv-concept-body{font-size:12.5px;color:#9ba3af;line-height:1.55;}
.app.light .sgv-concept-body{color:#4b5563;}
.sgv-pitfall{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#9ba3af;line-height:1.5;}
.sgv-pitfall-icon{color:#f87171;flex-shrink:0;margin-top:1px;}
.sgv-tip{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#9ba3af;line-height:1.5;}
.sgv-tip-icon{color:#4ade80;font-size:14px;flex-shrink:0;}
.sgv-ref-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;}
@media(max-width:480px){.sgv-ref-grid{grid-template-columns:1fr;}}
.sgv-ref-item{background:rgba(255,255,255,.04);border-radius:8px;padding:9px 12px;}
.app.light .sgv-ref-item{background:#f4f5f9;}
.sgv-ref-label{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;margin-bottom:4px;}
.sgv-ref-value{font-size:12.5px;font-weight:600;color:#e2e4e9;line-height:1.4;}
.app.light .sgv-ref-value{color:#181a22;}

/* ── MODE BADGE WRAP + PICKER POPOVER ── */
.mode-badge-wrap{position:relative;display:flex;align-items:center;}
.mode-picker{
  position:absolute;top:calc(100% + 8px);right:0;
  background:#1c1f28;border:1px solid rgba(255,255,255,.12);
  border-radius:13px;padding:8px 6px;
  min-width:230px;z-index:300;
  box-shadow:0 12px 40px rgba(0,0,0,.6);
  animation:pickerIn .14s ease;
}
@keyframes pickerIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
.app.light .mode-picker{background:#fff;border-color:rgba(0,0,0,.12);box-shadow:0 8px 30px rgba(0,0,0,.15);}
.mode-picker-label{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#4b5563;padding:2px 10px 8px;}
.mode-picker-item{
  display:flex;align-items:center;gap:10px;
  width:100%;padding:9px 10px;border-radius:9px;
  border:1.5px solid transparent;background:transparent;
  font-family:inherit;cursor:pointer;text-align:left;
  transition:background .12s,border-color .12s;
}
.mode-picker-item:hover{background:rgba(255,255,255,.06);}
.app.light .mode-picker-item:hover{background:rgba(0,0,0,.04);}
.mode-picker-item.active{cursor:default;}
.mode-picker-item-body{flex:1;}
.mode-picker-item-label{font-size:13px;font-weight:700;color:#e2e4e9;margin-bottom:2px;}
.app.light .mode-picker-item-label{color:#181a22;}
.mode-picker-item-desc{font-size:11px;color:#6b7280;line-height:1.35;}

/* ── PROJECT IDEAS VIEW ── */
.pi-view{display:flex;flex-direction:column;height:100%;overflow:hidden;}
.pi-header{padding:16px 18px 0;flex-shrink:0;}
.pi-title{font-size:17px;font-weight:700;color:#e2e4e9;margin-bottom:2px;}
.app.light .pi-title{color:#181a22;}
.pi-subtitle{font-size:12px;color:#6b7280;margin-bottom:14px;}
.pi-stack-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:12px;scrollbar-width:none;}
.pi-stack-tabs::-webkit-scrollbar{display:none;}
.pi-stack-tab{display:flex;align-items:center;gap:6px;padding:6px 13px;border-radius:20px;border:1.5px solid rgba(255,255,255,.1);background:transparent;font-family:inherit;font-size:12px;font-weight:600;color:#6b7280;cursor:pointer;white-space:nowrap;transition:all .18s;flex-shrink:0;}
.pi-stack-tab:hover{border-color:rgba(255,255,255,.25);color:#d1d5db;}
.pi-stack-tab.active{color:#fff;border-color:transparent;}
.app.light .pi-stack-tab{color:#6b7280;border-color:rgba(0,0,0,.15);}
.app.light .pi-stack-tab:hover{color:#181a22;}
.app.light .pi-stack-tab.active{color:#fff;}
.pi-level-tabs{display:flex;gap:4px;padding:0 18px 12px;flex-shrink:0;}
.pi-level-tab{padding:5px 14px;border-radius:16px;border:none;background:rgba(255,255,255,.06);font-family:inherit;font-size:12px;font-weight:600;color:#6b7280;cursor:pointer;transition:all .18s;}
.pi-level-tab:hover{background:rgba(255,255,255,.1);color:#d1d5db;}
.pi-level-tab.active{background:rgba(74,124,247,.18);color:#7c9bfe;}
.app.light .pi-level-tab{background:rgba(0,0,0,.06);color:#6b7280;}
.app.light .pi-level-tab.active{background:rgba(74,124,247,.18);color:#4a7cf7;}
.pi-tagline{font-size:12px;color:#6b7280;padding:0 18px 10px;font-style:italic;flex-shrink:0;}
.pi-scroll{flex:1;overflow-y:auto;padding:0 14px 14px;}
.pi-scroll::-webkit-scrollbar{width:4px;}
.pi-scroll::-webkit-scrollbar-thumb{background:rgba(255,255,255,.1);border-radius:2px;}
.pi-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:16px;margin-bottom:10px;cursor:pointer;transition:border-color .18s,background .18s;}
.pi-card:hover{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.07);}
.app.light .pi-card{background:rgba(0,0,0,.03);border-color:rgba(0,0,0,.1);}
.app.light .pi-card:hover{background:rgba(0,0,0,.06);border-color:rgba(0,0,0,.18);}
.pi-card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:8px;}
.pi-card-title{font-size:14px;font-weight:700;color:#e2e4e9;}
.app.light .pi-card-title{color:#181a22;}
.pi-card-meta{display:flex;align-items:center;gap:6px;flex-shrink:0;}
.pi-time{font-size:10px;color:#6b7280;background:rgba(255,255,255,.07);padding:2px 7px;border-radius:8px;white-space:nowrap;}
.app.light .pi-time{background:rgba(0,0,0,.07);}
.pi-diff{display:flex;gap:2px;}
.pi-diff-dot{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.15);}
.pi-diff-dot.filled{background:#4a7cf7;}
.pi-card-desc{font-size:12.5px;color:#9ba3af;line-height:1.55;margin-bottom:10px;}
.app.light .pi-card-desc{color:#4b5563;}
.pi-skills{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;}
.pi-skill{font-size:10.5px;font-weight:600;padding:2px 8px;border-radius:8px;border:1px solid rgba(255,255,255,.12);color:#8b95a5;background:rgba(255,255,255,.04);}
.app.light .pi-skill{border-color:rgba(0,0,0,.12);color:#6b7280;background:rgba(0,0,0,.04);}
.pi-stretch{border-top:1px solid rgba(255,255,255,.07);padding-top:8px;margin-top:2px;}
.app.light .pi-stretch{border-color:rgba(0,0,0,.08);}
.pi-stretch-label{font-size:10px;font-weight:700;color:#fbbf24;letter-spacing:.5px;margin-bottom:3px;}
.pi-stretch-text{font-size:11.5px;color:#9ba3af;line-height:1.4;}
.app.light .pi-stretch-text{color:#4b5563;}
.pi-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;height:200px;color:#4b5563;gap:8px;}
.pi-empty-icon{font-size:32px;}
.pi-empty-text{font-size:13px;}
/* ── OPTIONS DROPDOWN ── */
.active-opt{background:rgba(255,255,255,.1) !important;color:#d1d5db !important;}
.options-dropdown{
  position:absolute;top:calc(100% + 8px);right:0;
  background:#1c1f28;border:1px solid rgba(255,255,255,.1);
  border-radius:11px;padding:5px;min-width:150px;z-index:300;
  box-shadow:0 10px 36px rgba(0,0,0,.55);
  animation:optIn .18s cubic-bezier(.25,.46,.45,.94);
}
@keyframes optIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}
.app.light .options-dropdown{background:#fff;border-color:rgba(0,0,0,.1);box-shadow:0 8px 24px rgba(0,0,0,.12);}
.opt-item{
  display:flex;align-items:center;gap:9px;width:100%;
  padding:9px 11px;border-radius:7px;border:none;
  background:transparent;font-family:inherit;font-size:13px;font-weight:600;
  color:#d1d5db;cursor:pointer;text-align:left;transition:background .12s;
}
.opt-item:hover{background:rgba(255,255,255,.07);}
.app.light .opt-item{color:#374151;}
.app.light .opt-item:hover{background:rgba(0,0,0,.05);}
.opt-divider{height:1px;background:rgba(255,255,255,.07);margin:3px 6px;}
.app.light .opt-divider{background:rgba(0,0,0,.08);}

/* ── HOME VIEW ── */
.home-body{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:0;}
.home-hero{padding:22px 20px 8px;}
.home-greeting{font-size:20px;font-weight:700;color:#e2e4e9;line-height:1.3;}
.app.light .home-greeting{color:#181a22;}
.home-date{font-size:12px;color:#6b7280;margin-top:3px;}
.home-snapshot{display:grid;grid-template-columns:repeat(4,1fr);gap:0;padding:14px 18px 6px;}
.home-snap-item{display:flex;flex-direction:column;align-items:center;gap:3px;}
.home-snap-val{font-size:18px;font-weight:700;color:#e2e4e9;}
.app.light .home-snap-val{color:#181a22;}
.home-snap-label{font-size:10.5px;color:#6b7280;text-align:center;}
.home-snap-divider{width:1px;background:rgba(255,255,255,.07);margin:4px 0;}
.app.light .home-snap-divider{background:rgba(0,0,0,.08);}
.home-section-label{font-size:10.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#4b5563;padding:14px 20px 6px;}
/* Resume card */
.home-resume-card{
  display:flex;align-items:center;justify-content:space-between;
  margin:0 16px;padding:14px 16px;
  background:rgba(201,168,76,.07);border:1px solid rgba(201,168,76,.22);
  border-radius:13px;cursor:pointer;font-family:inherit;text-align:left;
  transition:all .15s;
}
.home-resume-card:hover{background:rgba(201,168,76,.12);border-color:rgba(201,168,76,.38);}
.app.light .home-resume-card{background:rgba(201,168,76,.06);border-color:rgba(201,168,76,.2);}
.home-resume-topic{font-size:14px;font-weight:700;color:#e2e4e9;margin-bottom:6px;}
.app.light .home-resume-topic{color:#181a22;}
.home-resume-meta{display:flex;align-items:center;gap:8px;}
.home-resume-cta{display:flex;align-items:center;gap:4px;font-size:12.5px;font-weight:700;color:#c9a84c;white-space:nowrap;flex-shrink:0;}
/* Empty resume */
.home-empty-resume{
  margin:0 16px;padding:20px 18px;
  background:rgba(255,255,255,.03);border:1px dashed rgba(255,255,255,.1);
  border-radius:13px;text-align:center;
}
.app.light .home-empty-resume{background:rgba(0,0,0,.02);border-color:rgba(0,0,0,.1);}
.home-empty-line{font-size:15px;font-weight:700;color:#e2e4e9;margin-bottom:5px;}
.app.light .home-empty-line{color:#181a22;}
.home-empty-sub{font-size:12.5px;color:#6b7280;margin-bottom:14px;}
.home-empty-cta{padding:9px 20px;border-radius:22px;border:none;background:#c9a84c;color:#111318;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:background .15s;}
.home-empty-cta:hover{background:#e0bc62;}
/* Recommendation card */
.home-rec-card{
  display:flex;align-items:flex-start;gap:12px;
  margin:0 16px;padding:14px 16px;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  border-radius:13px;
}
.app.light .home-rec-card{background:#fff;border-color:rgba(0,0,0,.09);}
.home-rec-dot{width:8px;height:8px;border-radius:50%;background:#c9a84c;flex-shrink:0;margin-top:5px;}
.home-rec-body{flex:1;}
.home-rec-text{font-size:13px;color:#9ba3af;line-height:1.55;margin:0 0 8px;}
.app.light .home-rec-text{color:#4b5563;}
.home-rec-cta{background:none;border:none;font-family:inherit;font-size:12.5px;font-weight:700;color:#c9a84c;cursor:pointer;padding:0;transition:color .15s;}
.home-rec-cta:hover{color:#e0bc62;}
/* Intent tiles */
.home-tiles{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:0 16px;}
.home-tile{
  display:flex;flex-direction:column;align-items:flex-start;gap:5px;
  padding:16px 15px;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  border-radius:13px;cursor:pointer;font-family:inherit;text-align:left;
  transition:all .15s;
}
.home-tile:hover{background:rgba(255,255,255,.07);border-color:rgba(201,168,76,.3);transform:translateY(-1px);}
.app.light .home-tile{background:#fff;border-color:rgba(0,0,0,.09);}
.app.light .home-tile:hover{border-color:rgba(201,168,76,.4);}
.home-tile-icon{margin-bottom:4px;}
.home-tile-label{font-size:13.5px;font-weight:700;color:#e2e4e9;}
.app.light .home-tile-label{color:#181a22;}
.home-tile-sub{font-size:11.5px;color:#6b7280;line-height:1.35;}
/* Section cards */
.home-section-card{display:flex;align-items:center;gap:14px;width:100%;padding:16px 18px;border-radius:16px;text-align:left;cursor:pointer;transition:all .18s;border:1.5px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);}
.home-section-card:hover{background:rgba(255,255,255,.06);transform:translateY(-1px);}
.app.light .home-section-card{background:#fff;border-color:rgba(0,0,0,.08);}
.app.light .home-section-card:hover{background:#f9f9fc;}
.home-section-card-icon{width:46px;height:46px;border-radius:13px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.09);}
.app.light .home-section-card-icon{background:rgba(0,0,0,.04);border-color:rgba(0,0,0,.08);}
.home-section-card-body{flex:1;min-width:0;}
.home-section-card-label{font-size:15px;font-weight:800;color:#e2e4e9;margin-bottom:2px;}
.app.light .home-section-card-label{color:#181a22;}
.home-section-card-desc{font-size:12px;color:#6b7280;}

/* Home tabs */
.home-tabs{display:flex;border-bottom:1px solid rgba(255,255,255,.07);flex-shrink:0;margin-top:2px;}
.app.light .home-tabs{border-bottom-color:rgba(0,0,0,.08);}
.home-tab{flex:1;padding:11px 4px;border:none;background:transparent;cursor:pointer;font-family:inherit;font-size:12.5px;font-weight:500;color:#6b7280;border-bottom:2.5px solid transparent;transition:all .15s;}
.home-tab.active{color:#c9a84c;border-bottom-color:#c9a84c;font-weight:700;}
.app.light .home-tab{color:#9ba3af;}
.app.light .home-tab.active{color:#c9a84c;}

/* ── NAME PROMPT OVERLAY ── */
.np-overlay{
  position:absolute;inset:0;z-index:200;
  display:flex;align-items:center;justify-content:center;
  background:rgba(0,0,0,.25);backdrop-filter:blur(3px);
  padding:20px;
}
.np-card{
  background:#1c1f28;border:1px solid rgba(201,168,76,.2);
  border-radius:18px;padding:28px 24px;max-width:320px;width:100%;
  box-shadow:0 24px 70px rgba(0,0,0,.6);
  display:flex;flex-direction:column;align-items:center;gap:10px;
  animation:npIn .25s cubic-bezier(.34,1.56,.64,1);
}
@keyframes npIn{from{opacity:0;transform:scale(.92) translateY(12px)}to{opacity:1;transform:scale(1) translateY(0)}}
.app.light .np-card{background:#fff;border-color:rgba(201,168,76,.25);}
.np-icon{margin-bottom:4px;}
.np-title{font-size:17px;font-weight:700;color:#e2e4e9;text-align:center;}
.app.light .np-title{color:#181a22;}
.np-sub{font-size:12.5px;color:#6b7280;text-align:center;line-height:1.45;}
.np-input{
  width:100%;background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.12);
  border-radius:9px;padding:10px 13px;font-family:inherit;font-size:14px;
  color:#e2e4e9;outline:none;transition:border-color .15s;margin-top:4px;
}
.np-input:focus{border-color:rgba(201,168,76,.5);}
.app.light .np-input{background:#f4f5f9;border-color:rgba(0,0,0,.15);color:#181a22;}
.np-save-btn{
  width:100%;padding:11px;border:none;border-radius:10px;
  background:#c9a84c;color:#111318;font-family:inherit;font-size:14px;font-weight:700;
  cursor:pointer;transition:background .15s;
}
.np-save-btn:hover:not(:disabled){background:#e0bc62;}
.np-save-btn:disabled{opacity:.35;cursor:not-allowed;}
.np-skip{background:none;border:none;font-family:inherit;font-size:12px;color:#6b7280;cursor:pointer;padding:4px 0;transition:color .15s;}
.np-skip:hover{color:#9ba3af;}

/* ── SETTINGS SHEET ── */
.st-backdrop{
  position:fixed;inset:0;z-index:500;
  background:rgba(0,0,0,.5);backdrop-filter:blur(4px);
}
.st-sheet{
  position:fixed;bottom:0;left:50%;transform:translateX(-50%);
  width:100%;max-width:680px;height:67vh;
  background:#161920;border:1px solid rgba(255,255,255,.1);
  border-radius:18px 18px 0 0;
  box-shadow:0 -12px 50px rgba(0,0,0,.6);
  z-index:501;display:flex;flex-direction:column;
  animation:stSheetUp .22s cubic-bezier(.25,.46,.45,.94);
}
@keyframes stSheetUp{from{transform:translateX(-50%) translateY(100%)}to{transform:translateX(-50%) translateY(0)}}
.app.light .st-sheet{background:#f4f5f9;border-color:rgba(0,0,0,.1);}
.st-handle-wrap{display:flex;justify-content:center;padding:10px 0 4px;}
.st-handle{width:36px;height:4px;border-radius:2px;background:rgba(255,255,255,.15);}
.app.light .st-handle{background:rgba(0,0,0,.15);}
.st-header{display:flex;align-items:center;justify-content:space-between;padding:6px 18px 12px;flex-shrink:0;}
.st-title{font-size:16px;font-weight:700;color:#e2e4e9;}
.app.light .st-title{color:#181a22;}
.st-body{flex:1;overflow-y:auto;padding:0 16px;}
.st-section-label{font-size:10.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#4b5563;padding:12px 2px 6px;}
.st-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:4px 14px;margin-bottom:4px;}
.app.light .st-card{background:#fff;border-color:rgba(0,0,0,.09);}
.st-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;flex-wrap:wrap;}
.st-row-label{font-size:13px;color:#9ba3af;flex-shrink:0;}
.app.light .st-row-label{color:#6b7280;}
.st-row-right{display:flex;align-items:center;flex-wrap:wrap;gap:6px;}
.st-divider{height:1px;background:rgba(255,255,255,.06);}
.app.light .st-divider{background:rgba(0,0,0,.07);}
.st-pills{display:flex;gap:5px;flex-wrap:wrap;}
.st-pill{padding:5px 12px;border-radius:20px;border:1.5px solid rgba(255,255,255,.1);background:transparent;font-family:inherit;font-size:12px;font-weight:600;color:#6b7280;cursor:pointer;transition:all .12s;display:flex;align-items:center;}
.st-pill:hover{border-color:rgba(255,255,255,.22);color:#d1d5db;}
.st-pill.active{border-color:#c9a84c;color:#c9a84c;background:rgba(201,168,76,.08);}
.app.light .st-pill{border-color:rgba(0,0,0,.12);color:#6b7280;}
.app.light .st-pill.active{border-color:#c9a84c;color:#9a7b32;background:rgba(201,168,76,.08);}
.st-input{
  background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.12);
  border-radius:8px;padding:7px 11px;font-family:inherit;font-size:13px;color:#e2e4e9;
  outline:none;transition:border-color .15s;width:130px;
}
.st-input:focus{border-color:rgba(201,168,76,.45);}
.app.light .st-input{background:#f4f5f9;border-color:rgba(0,0,0,.15);color:#181a22;}
.st-save-btn{padding:6px 12px;border-radius:8px;border:none;background:#c9a84c;color:#111318;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;}
.st-save-btn:hover{background:#e0bc62;}
.st-edit-btn{display:flex;align-items:center;gap:5px;background:none;border:none;font-family:inherit;font-size:13px;font-weight:600;color:#e2e4e9;cursor:pointer;padding:0;}
.app.light .st-edit-btn{color:#181a22;}
.st-danger-row{display:flex;align-items:center;width:100%;padding:11px 0;background:none;border:none;font-family:inherit;font-size:13px;font-weight:600;color:#9ba3af;cursor:pointer;text-align:left;transition:color .12s;}
.st-danger-row:hover{color:#d1d5db;}
.st-danger-row.red{color:#f87171;}
.st-danger-row.red:hover{color:#fca5a5;}
.st-meta{font-size:12.5px;color:#6b7280;}

/* ── CUSTOM TOPIC DROPDOWN (flashcard setup) ── */
.fc-custom-dropdown{
  position:absolute;top:calc(100% + 5px);left:0;
  min-width:260px;max-height:260px;overflow-y:auto;
  background:#1c1f28;border:1px solid rgba(255,255,255,.12);
  border-radius:11px;padding:5px;
  box-shadow:0 12px 36px rgba(0,0,0,.55);
  z-index:200;
  animation:optIn .15s ease;
}
.app.light .fc-custom-dropdown{background:#fff;border-color:rgba(0,0,0,.1);}
.fc-custom-drop-item{
  display:flex;align-items:center;gap:8px;width:100%;
  padding:8px 10px;border-radius:7px;border:none;
  background:transparent;font-family:inherit;font-size:12.5px;
  color:#d1d5db;cursor:pointer;text-align:left;transition:background .1s;
}
.fc-custom-drop-item:hover{background:rgba(255,255,255,.07);}
.fc-custom-drop-item.active{background:rgba(201,168,76,.1);color:#c9a84c;}
.app.light .fc-custom-drop-item{color:#374151;}
.app.light .fc-custom-drop-item:hover{background:rgba(0,0,0,.04);}
.app.light .fc-custom-drop-item.active{background:rgba(201,168,76,.08);}
.fc-drop-sep{color:#4b5563;flex-shrink:0;}

/* ── TOPIC ROW STACK LABEL ── */
.topic-stack-label{
  font-size:10px;font-weight:700;text-transform:uppercase;
  letter-spacing:.07em;margin-right:5px;opacity:.9;
  vertical-align:middle;
}

/* ── PLAYER STATS VIEW — LIGHT MODE ── */
.app.light .ps-section{background:#fff;border-color:rgba(0,0,0,.09);}

/* ── SETTINGS SHEET LIGHT MODE POLISH ── */
.app.light .st-backdrop{background:rgba(0,0,0,.25);}
.app.light .st-handle{background:rgba(0,0,0,.15);}
.app.light .st-title{color:#181a22;}
.app.light .st-section-label{color:#9ba3af;}
.app.light .st-row-label{color:#6b7280;}
.app.light .st-meta{color:#6b7280;}
.app.light .st-pill{border-color:rgba(0,0,0,.12);color:#6b7280;}
.app.light .st-pill:hover{border-color:rgba(0,0,0,.2);color:#374151;}
.app.light .st-danger-row{color:#6b7280;}
.app.light .st-danger-row:hover{color:#374151;}
.app.light .st-danger-row.red{color:#dc2626;}

`;
export default css;
