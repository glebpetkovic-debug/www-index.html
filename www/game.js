* { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-user-select: none; }
html, body { width: 100%; height: 100%; overflow: hidden; background: #06080c; color: #eef2f7; font-family: system-ui, -apple-system, sans-serif; }
canvas { display: block; width: 100%; height: 100%; touch-action: none; }

.hud { position: fixed; top: 10px; left: 10px; right: 10px; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; z-index: 6; pointer-events: none; }
.col { display: flex; flex-direction: column; gap: 6px; }
.pill { background: rgba(11, 16, 25, 0.84); border: 1px solid rgba(255,255,255,0.12); border-radius: 13px; padding: 7px 11px; font-size: 12px; box-shadow: 0 6px 18px rgba(0,0,0,0.45); }
.pill b { color: #7ce38b; } .pill.warn b { color: #fbbf24; } .pill.danger b { color: #f87171; }

.bars { display: flex; flex-direction: column; gap: 4px; margin-top: 5px; width: 136px; }
.bar { height: 7px; background: rgba(255,255,255,0.12); border-radius: 99px; overflow: hidden; }
.bar > i { display: block; height: 100%; transition: width 0.08s linear; }
.hp-fill { background: linear-gradient(90deg, #ef4444, #fb7185); }
.st-fill { background: linear-gradient(90deg, #38bdf8, #4ade80); }
.bt-fill { background: linear-gradient(90deg, #f59e0b, #fde047); }

.top-actions { display: flex; gap: 6px; pointer-events: auto; }
.icon-btn { background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(255,255,255,0.16); color: #e2e8f0; border-radius: 11px; padding: 7px 10px; font-size: 12px; font-weight: 700; }
#radar { width: 96px; height: 96px; border-radius: 14px; background: rgba(8, 12, 19, 0.9); border: 1px solid rgba(255,255,255,0.16); align-self: flex-end; }

.controls { position: fixed; right: 16px; bottom: 20px; display: flex; flex-direction: column; gap: 9px; z-index: 7; }
.round-btn { width: 72px; height: 72px; border-radius: 50%; border: 2px solid rgba(74, 222, 128, 0.65); background: radial-gradient(circle at 30% 30%, rgba(74,222,128,0.34), rgba(15,23,42,0.92)); color: #ecfdf5; font-weight: 800; font-size: 11px; display: flex; align-items: center; justify-content: center; text-align: center; touch-action: none; }
.round-btn.small { width: 56px; height: 56px; align-self: flex-end; border-color: rgba(251,191,36,0.65); background: radial-gradient(circle at 30% 30%, rgba(251,191,36,0.3), rgba(15,23,42,0.92)); }
.round-btn.pulse { border-color: rgba(56,189,248,0.75); background: radial-gradient(circle at 30% 30%, rgba(56,189,248,0.35), rgba(15,23,42,0.92)); }
.round-btn.active { transform: scale(0.92); filter: brightness(1.25); }

.toast { position: fixed; left: 50%; top: 122px; transform: translateX(-50%); background: rgba(15, 23, 42, 0.94); border: 1px solid rgba(124,227,139,0.5); color: #dcfce7; padding: 7px 14px; border-radius: 99px; font-size: 12px; font-weight: 700; z-index: 9; opacity: 0; transition: opacity 0.25s ease; pointer-events: none; white-space: nowrap; }
.toast.show { opacity: 1; }

.overlay { position: fixed; inset: 0; background: radial-gradient(circle at center, rgba(17,24,39,0.95), rgba(5,7,11,0.99)); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px; text-align: center; z-index: 20; overflow-y: auto; }
.overlay.hidden { display: none; }
.title { font-size: 29px; font-weight: 900; letter-spacing: 0.05em; background: linear-gradient(135deg, #f8fafc, #4ade80); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px; }
.sub { max-width: 400px; color: #94a3b8; font-size: 13px; line-height: 1.5; margin-bottom: 14px; }
.btn-main { background: linear-gradient(135deg, #22c55e, #15803d); color: #052e16; border: 0; border-radius: 15px; padding: 13px 28px; font-size: 15px; font-weight: 900; }

.upgrades { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; width: 100%; max-width: 400px; margin-top: 14px; }
.upg { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; padding: 9px 7px; font-size: 11px; color: #cbd5e1; }
.upg b { display: block; color: #fde047; font-size: 12px; margin-bottom: 2px; }
.meta { margin-top: 10px; font-size: 12px; color: #94a3b8; }
.log { margin-top: 8px; font-size: 11px; color: #7dd3fc; max-width: 390px; }
