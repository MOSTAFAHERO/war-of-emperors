import * as E from './engine.js';

const CSS = `
.woe-root{position:relative;height:640px;width:100%;background:#1b5f8f;border-radius:16px;overflow:hidden;color:#eaf0fa;direction:rtl;user-select:none;-webkit-user-select:none;font-size:14px;line-height:1.35;touch-action:manipulation}
.woe-root *{box-sizing:border-box}
.woe-hud{position:absolute;top:0;left:0;right:0;height:62px;padding:6px 10px;background:linear-gradient(#0f2140,#0a1630);border-bottom:2px solid #c9a24a;box-shadow:0 2px 0 #5a4520;z-index:5}
.woe-hud-r1{display:flex;gap:10px;align-items:center;justify-content:space-between;font-weight:700;font-size:14px;white-space:nowrap}
.woe-hud-r1 small{font-weight:400;color:#9fb3d1;font-size:11px;margin-inline-start:3px}
.woe-hud-r2{display:flex;gap:6px;align-items:center;margin-top:5px;font-size:11px;color:#9fb3d1}
.woe-chip{background:#223a5e;color:#dfe8f7;border:0;border-radius:10px;padding:4px 8px;font-size:12px;font-family:inherit;cursor:pointer;min-height:26px}
.woe-chip.on{background:#f5c542;color:#2a2100;font-weight:700}
.woe-xp{flex:1;height:6px;background:#223a5e;border-radius:4px;overflow:hidden}
.woe-xp i{display:block;height:100%;background:#7cc4ff}
.woe-canvas{position:absolute;top:62px;left:0;width:100%;height:calc(100% - 118px);touch-action:none;display:block;direction:ltr}
.woe-zoom{position:absolute;left:8px;top:72px;display:flex;flex-direction:column;gap:6px;z-index:4;direction:ltr}
.woe-zoom button{width:40px;height:40px;border-radius:20px;border:2px solid #c9a24a;background:rgba(10,22,48,.92);color:#fff;font-size:18px;cursor:pointer}
.woe-tabs{position:absolute;bottom:0;left:0;right:0;height:56px;display:flex;background:linear-gradient(#0f2140,#0a1630);border-top:2px solid #c9a24a;z-index:6}
.woe-tab{flex:1;border:0;background:transparent;color:#9fb3d1;font-family:inherit;font-size:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;position:relative}
.woe-tab b{font-size:18px;font-weight:400}
.woe-tab.on{color:#f5c542}
.woe-badge{position:absolute;top:4px;inset-inline-start:calc(50% + 8px);background:#e0524f;color:#fff;border-radius:9px;min-width:18px;height:18px;font-size:11px;line-height:18px;text-align:center;padding:0 4px}
.woe-sheet,.woe-panel{scrollbar-width:none}.woe-sheet::-webkit-scrollbar,.woe-panel::-webkit-scrollbar{display:none}.woe-sheet{position:absolute;bottom:56px;left:0;right:0;max-height:66%;overflow-y:auto;background:#0e1d38;border:2px solid #c9a24a;border-bottom:0;border-radius:18px 18px 0 0;padding:12px 14px 16px;z-index:7;box-shadow:0 -6px 20px rgba(0,0,0,.45);-webkit-overflow-scrolling:touch}
.woe-panel{position:absolute;top:62px;bottom:56px;left:0;right:0;overflow-y:auto;background:#0b1830;padding:12px 14px 20px;z-index:6;-webkit-overflow-scrolling:touch}
.woe-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.woe-h h3{margin:0;font-size:17px}
.woe-x{border:0;background:#223a5e;color:#fff;width:32px;height:32px;border-radius:16px;font-size:16px;cursor:pointer}
.woe-dot{display:inline-block;width:12px;height:12px;border-radius:6px;margin-inline-end:6px;vertical-align:-1px}
.woe-rows{border-top:1px solid #27415f;margin:6px 0}
.woe-row{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid #1d3350}
.woe-row span{color:#a9bbd6}
.woe-row b{text-align:left;direction:ltr;font-variant-numeric:tabular-nums}
.woe-row em{display:block;font-style:normal;color:#7f95b6;font-size:11px}
.woe-btn{border:1px solid #fff2b0;border-radius:12px;padding:10px 14px;background:linear-gradient(#ffd75e,#e0a920);color:#2a2100;font-weight:700;font-family:inherit;font-size:14px;cursor:pointer;min-height:42px}
.woe-btn.sec{background:#223a5e;color:#e6eefb;font-weight:500}
.woe-btn.red{background:#e0524f;color:#fff}
.woe-btn[disabled]{opacity:.45;cursor:default}
.woe-btn.full{width:100%;margin-top:8px}
.woe-pcts{display:flex;gap:6px;margin:8px 0}
.woe-pcts .woe-chip{flex:1;min-height:38px;font-size:14px}
.woe-sel{width:100%;background:#1b3250;color:#fff;border:1px solid #2d4a70;border-radius:10px;padding:9px;font-family:inherit;font-size:14px}
.woe-prev{background:#0d1a2d;border-radius:12px;padding:10px;margin:8px 0;font-size:13px}
.woe-prev.win{border:1px solid #3e9a63}
.woe-prev.lose{border:1px solid #c04b49}
.woe-prev.unk{border:1px dashed #4a6285;color:#a9bbd6}
.woe-toast{position:absolute;top:70px;left:50%;transform:translateX(-50%);background:#f5c542;color:#2a2100;padding:8px 14px;border-radius:14px;font-weight:700;z-index:20;max-width:90%;text-align:center;pointer-events:none;box-shadow:0 4px 12px rgba(0,0,0,.4)}
.woe-hint{position:absolute;top:70px;left:56px;right:10px;background:rgba(20,38,64,.94);border:1px solid #f5c542;border-radius:12px;padding:8px 10px;z-index:3;font-size:13px;pointer-events:none}
.woe-card{border:1px solid #3a4f73;background:#132641;border-radius:14px;padding:11px;margin-bottom:10px}
.woe-card h4{margin:0 0 4px;font-size:15px}
.woe-muted{color:#8da3c4;font-size:12px}
.woe-sk{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #1d3350}
.woe-sk>div{flex:1}
.woe-sk b{font-size:15px}
.woe-plus{width:42px;height:42px;border-radius:21px;border:0;background:#f5c542;color:#2a2100;font-size:22px;font-weight:700;cursor:pointer}
.woe-plus[disabled]{background:#2b415f;color:#7f95b6}
.woe-rep{border-inline-start:4px solid #4a6285;padding:6px 10px;margin-bottom:8px;background:#142843;border-radius:8px}
.woe-rep.win{border-color:#3e9a63}.woe-rep.lose{border-color:#c04b49}
.woe-rep div{color:#a9bbd6;font-size:12px}
.woe-rad{position:absolute;z-index:9;width:0;height:0}
.woe-rad>*{position:absolute;transform:translate(-50%,-50%)}
.woe-plq{top:-78px;left:0;background:linear-gradient(#1a2f57,#0d1a35);border:2px solid #c9a24a;border-radius:10px;padding:4px 14px;text-align:center;white-space:nowrap;font-weight:700;font-size:14px;box-shadow:0 4px 10px rgba(0,0,0,.5)}
.woe-plq small{display:block;font-weight:400;font-size:11px;color:#9fb3d1}
.woe-rb{width:58px;height:58px;border-radius:29px;border:3px solid #c9a24a;background:radial-gradient(#27477e,#0e1d3a);color:#fff;font-family:inherit;font-size:11px;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.5);padding:0}
.woe-rb b{font-size:19px;font-weight:400}
.woe-rb[disabled]{opacity:.4;filter:grayscale(1);cursor:default}
.woe-modal{position:absolute;inset:70px 10px 66px 10px;z-index:12;background:linear-gradient(#10224a,#0a1630);border:2px solid #c9a24a;border-radius:16px;padding:14px;overflow-y:auto;box-shadow:0 8px 30px rgba(0,0,0,.7)}
.woe-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
.woe-grid div{background:#132641;border:1px solid #2d4a70;border-radius:10px;padding:8px;text-align:center}
.woe-grid b{display:block;font-size:17px;direction:ltr}
.woe-grid span{font-size:11px;color:#9fb3d1}
.woe-tl{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #1d3350;cursor:pointer}
`;

const fmt = (n) => Math.round(n).toLocaleString('en-US');
const fmt1 = (n) => (Math.round(n * 10) / 10).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmt2 = (n) => (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (x) => Math.round(x * 1000) / 10 + '%';
const NEUTRAL = '#8b93a1';
const PLAYER = '#f5c542';

export function startGame(root) {
    const style = document.createElement('style');
    style.textContent = CSS;
    root.appendChild(style);
    root.classList.add('woe-root');
    root.innerHTML += `
    <div class="woe-hud"><div class="woe-hud-r1"><span id="woe-gold"></span><span id="woe-troops"></span><span id="woe-lvl"></span></div>
    <div class="woe-hud-r2"><span>السرعة</span><button class="woe-chip" data-act="speed:1">×1</button><button class="woe-chip" data-act="speed:10">×10</button><button class="woe-chip" data-act="speed:60">×60</button><div class="woe-xp"><i id="woe-xpbar"></i></div><button class="woe-chip" data-act="newgame" id="woe-new">لعبة جديدة</button></div></div>
    <canvas class="woe-canvas" id="woe-cv"></canvas>
    <div class="woe-zoom"><button data-act="zin">+</button><button data-act="zout">−</button><button data-act="fit" style="font-size:12px">كله</button></div>
    <div id="woe-hint" class="woe-hint"></div>
    <div id="woe-panel" class="woe-panel" hidden></div>
    <div id="woe-sheet" class="woe-sheet" hidden></div>
    <div class="woe-tabs">
      <button class="woe-tab on" data-act="tab:map"><b>⌖</b>خريطة</button>
      <button class="woe-tab" data-act="mycastle"><b>♜</b>قلعتي</button>
      <button class="woe-tab" data-act="tab:gather"><b>⇉</b>تجميع</button>
      <button class="woe-tab" data-act="tab:skills"><b>✦</b>مهارات<span class="woe-badge" id="woe-skb" hidden></span></button>
      <button class="woe-tab" data-act="tab:ally"><b>⚑</b>تحالف</button>
      <button class="woe-tab" data-act="tab:rep"><b>☰</b>حركة<span class="woe-badge" id="woe-repb" hidden></span></button>
    </div>`;
    const $ = (id) => root.querySelector('#' + id);
    const cv = $('woe-cv');
    const ctx = cv.getContext('2d');
    const sheetEl = $('woe-sheet'), panelEl = $('woe-panel'), hintEl = $('woe-hint');

    let S = null;
    const ui = { lastSeq: 0, tab: 'map', sel: null, from: null, pct: 0.8, scout: {}, seenReports: 0, firstMarch: false, myIdx: 0, confirmNew: false, hintId: null };
    const KEY = 'woe-save-v1';
    function newGame() { S = E.createWorld(7); ui.sel = null; ui.scout = {}; ui.seenReports = 0; ui.firstMarch = false; ui.confirmNew = false; }
    function load() {
        try {
            const raw = window.localStorage.getItem(KEY);
            if (!raw) return false;
            const d = JSON.parse(raw);
            S = d.S;
            const off = Math.min((Date.now() - d.savedAt) / 1000, 24 * 3600);
            E.tick(S, Math.max(0, off));
            return true;
        } catch (e) { return false; }
    }
    function save() { try { window.localStorage.setItem(KEY, JSON.stringify({ S, savedAt: Date.now() })); } catch (e) { /* storage blocked in the preview viewer */ } }
    if (!load()) newGame();

    // ---------- map view ----------
    const view = { x: 0, y: 0, s: 1 };
    const T = 0.62; // camera tilt: vertical squash of the ground plane (2.5D)
    let cw = 0, ch = 0, dpr = 1, fitS = 1;
    function resize() {
        dpr = Math.min(2, window.devicePixelRatio || 1);
        const r = cv.getBoundingClientRect();
        cw = r.width; ch = r.height;
        cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
        const old = fitS;
        fitS = Math.min(cw / E.WORLD.w, ch / (E.WORLD.h * T));
        if (!view.init) { fitView(); view.init = true; const me = E.ownedCities(S)[0]; if (me) centerOn(me.x + 120, me.y - 90, 2.1); } else if (old) { view.s *= fitS / old; clampView(); }
    }
    function fitView() { view.s = fitS; view.x = (E.WORLD.w - cw / view.s) / 2; view.y = (E.WORLD.h - ch / (view.s * T)) / 2; }
    function clampView() {
        view.s = Math.max(fitS * 0.95, Math.min(fitS * 9, view.s));
        const vw = cw / view.s, vh = ch / (view.s * T);
        const mx = 60, my = 60;
        if (vw >= E.WORLD.w + 2 * mx) view.x = (E.WORLD.w - vw) / 2; else view.x = Math.max(-mx, Math.min(E.WORLD.w + mx - vw, view.x));
        if (vh >= E.WORLD.h + 2 * my) view.y = (E.WORLD.h - vh) / 2; else view.y = Math.max(-my, Math.min(E.WORLD.h + my - vh, view.y));
    }
    function zoomAt(f, sx, sy) {
        const wx = view.x + sx / view.s, wy = view.y + sy / (view.s * T);
        view.s *= f; view.s = Math.max(fitS * 0.95, Math.min(fitS * 9, view.s));
        view.x = wx - sx / view.s; view.y = wy - sy / (view.s * T); clampView();
    }
    function centerOn(x, y, zoom) {
        if (zoom) view.s = Math.max(view.s, fitS * zoom);
        view.x = x - cw / view.s / 2; view.y = y - ch / (view.s * T) / 2 - 40 / (view.s * T); clampView();
    }
    const toScreen = (x, y) => [(x - view.x) * view.s, (y - view.y) * view.s * T];

    // background (prerendered once): smooth painted terrain
    const bg = document.createElement('canvas');
    const BGS = 0.8;
    bg.width = Math.round(E.WORLD.w * BGS); bg.height = Math.round(E.WORLD.h * BGS);
    (function drawBg() {
        const g = bg.getContext('2d');
        const W = bg.width, H = bg.height;
        const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
        const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return (hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u) * (1 - v) + (hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u) * v; };
        const fbm = (x, y) => vn(x, y) * 0.55 + vn(x * 2.1, y * 2.1) * 0.3 + vn(x * 4.3, y * 4.3) * 0.15;
        const img = g.createImageData(W, H); const d = img.data;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            const nx = x / W, ny = y / H;
            const e = fbm(nx * 5, ny * 3.5) - 0.34 * (Math.pow(Math.abs(nx - 0.5) * 2, 2.6) + Math.pow(Math.abs(ny - 0.5) * 2, 2.6));
            let r, gg, bl;
            if (e < 0.3) { const k = Math.max(0, (e - 0.1) / 0.2); r = 16 + 30 * k; gg = 90 + 80 * k; bl = 140 + 60 * k; }
            else if (e < 0.34) { r = 226; gg = 214; bl = 160; }
            else {
                const m = fbm(nx * 9 + 7, ny * 6 + 3), k = fbm(nx * 22, ny * 15);
                r = 118 + 40 * m + 16 * k; gg = 160 + 36 * m - 8 * k; bl = 52 + 20 * m;
                if (e > 0.62) { r -= 38; gg -= 28; bl -= 6; }
                const p = fbm(nx * 14 + 40, ny * 10 + 9); if (p > 0.64) { r = 214; gg = 184; bl = 128; }
            }
            const i = (y * W + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = bl; d[i + 3] = 255;
        }
        g.putImageData(img, 0, 0);
        // trees
        let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        for (let i = 0; i < 1400; i++) {
            const x = rnd() * W, y = rnd() * H; const px = img.data[((y | 0) * W + (x | 0)) * 4];
            if (px < 100 || px > 200 || img.data[((y | 0) * W + (x | 0)) * 4 + 2] > 120) continue;
            const s = 4 + rnd() * 4;
            g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(x + 2, y + s * 0.8, s, s * 0.4, 0, 0, 7); g.fill();
            g.fillStyle = rnd() < 0.5 ? '#3d8a3c' : '#4a9c42'; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
            g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.arc(x - s * 0.3, y - s * 0.3, s * 0.45, 0, 7); g.fill();
        }
    })();

    // ---------- helpers ----------
    const colorOf = (owner) => {
        if (owner === 'player') return PLAYER;
        const al = E.allianceOfOwner(S, owner);
        return al ? E.allianceInfo(al).color : NEUTRAL;
    };
    const templeColor = (t) => (t.alliance ? E.allianceInfo(t.alliance).color : '#5b6577');
    function allTargets() {
        const out = [];
        S.cities.forEach((c) => out.push({ kind: 'city', obj: c }));
        S.temples.forEach((t) => out.push({ kind: 'temple', obj: t }));
        return out;
    }
    function markerR() { return 11 * Math.min(1.8, Math.pow(Math.max(0.5, view.s / fitS), 0.35)); }

    function toast(msg) {
        const old = root.querySelector('.woe-toast'); if (old) old.remove();
        const d = document.createElement('div'); d.className = 'woe-toast'; d.textContent = msg; root.appendChild(d);
        setTimeout(() => d.remove(), 2600);
    }

    // ---------- drawing ----------
    function draw(now) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#1b5f8f'; ctx.fillRect(0, 0, cw, ch);
        ctx.imageSmoothingEnabled = true; ctx.drawImage(bg, 0, 0, bg.width, bg.height, -view.x * view.s, -view.y * view.s * T, E.WORLD.w * view.s, E.WORLD.h * view.s * T);
        horizon();
        const r = markerR();
        const selIds = new Set(ui.multi || []);
        // territory border
        ctx.strokeStyle = '#4aa3ff'; ctx.lineWidth = 2.5; ctx.setLineDash([2, 6]); ctx.lineCap = 'round';
        for (const c of S.cities) if (c.owner === 'player') { const [x, y] = toScreen(c.x, c.y); ctx.beginPath(); ctx.ellipse(x, y, 70 * view.s, 70 * view.s * T, 0, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(74,163,255,.10)'; ctx.fill(); }
        ctx.setLineDash([]);
        // marches
        for (const m of S.marches) {
            const [x0, y0] = toScreen(m.x0, m.y0), [x1, y1] = toScreen(m.x1, m.y1);
            const col = colorOf(m.owner);
            ctx.strokeStyle = m.owner === 'player' ? '#ffffff' : col; ctx.globalAlpha = m.kind === 'transfer' ? 0.6 : 0.85; ctx.lineWidth = m.kind === 'transfer' ? 1.8 : 2.5;
            ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
            const p = Math.max(0, Math.min(1, (S.t - m.depart) / (m.arrive - m.depart)));
            const px = x0 + (x1 - x0) * p, py = y0 + (y1 - y0) * p;
            ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(px - 6, py - 14); ctx.lineTo(px + 6, py - 14); ctx.lineTo(px + 6, py - 4); ctx.lineTo(px, py); ctx.lineTo(px - 6, py - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + 5); ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'center';
            ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.lineWidth = 3; ctx.strokeText(fmt(m.troops), px, py - 18); ctx.fillText(fmt(m.troops), px, py - 18);
        }
        ctx.globalAlpha = 1;
        // temples
        for (const t of S.temples) {
            const [x, y] = toScreen(t.x, t.y);
            if (x < -30 || y < -30 || x > cw + 30 || y > ch + 30) continue;
            const q = r * 1.0;
            ctx.fillStyle = templeColor(t); ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(x, y - q); ctx.lineTo(x + q, y); ctx.lineTo(x, y + q); ctx.lineTo(x - q, y); ctx.closePath(); ctx.fill(); ctx.stroke();
            icon(t.type, x, y, q * 0.55);
            if (ui.sel && ui.sel.kind === 'temple' && ui.sel.id === t.id) ring(x, y, q + 7, now);
        }
        // cities: tower sprite + pennant banner with level and troops
        for (const c of S.cities) {
            const [x, y] = toScreen(c.x, c.y);
            if (x < -40 || y < -50 || x > cw + 40 || y > ch + 40) continue;
            const k = (r / 11) * (0.82 + 0.36 * Math.max(0, Math.min(1, y / ch))), col = c.owner === 'player' ? '#2f6fe0' : c.owner === 'neutral' ? '#8a2f2f' : colorOf(c.owner);
            const sel = selIds.has(c.id);
            ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x + 5 * k, y + 8 * k, 19 * k, 6 * k, 0, 0, 7); ctx.fill();
            if (c.owner === 'neutral') {
                ctx.fillStyle = '#2a2523'; ctx.beginPath(); ctx.moveTo(x - 11 * k, y + 7 * k); ctx.lineTo(x - 4 * k, y - 10 * k); ctx.lineTo(x, y - 6 * k); ctx.lineTo(x + 4 * k, y - 13 * k); ctx.lineTo(x + 11 * k, y + 7 * k); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#d2551f'; ctx.fillRect(x - 3 * k, y - 1 * k, 2 * k, 3 * k); ctx.fillRect(x + 2 * k, y + 2 * k, 2 * k, 2 * k);
            } else {
                ctx.fillStyle = '#c9c2b4'; ctx.fillRect(x - 10 * k, y - 4 * k, 20 * k, 11 * k);
                ctx.fillStyle = '#a89f8e'; for (let i = 0; i < 4; i++) ctx.fillRect(x - 10 * k + i * 5.5 * k, y - 7 * k, 3.5 * k, 3.5 * k);
                ctx.fillStyle = '#d8d1c3'; ctx.fillRect(x - 4 * k, y - 11 * k, 8 * k, 18 * k);
                ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 5.5 * k, y - 11 * k); ctx.lineTo(x, y - 18 * k); ctx.lineTo(x + 5.5 * k, y - 11 * k); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#4a3a28'; ctx.fillRect(x - 2 * k, y + 1 * k, 4 * k, 6 * k);
                ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x + 1 * k, y - 4 * k, 9 * k, 11 * k); ctx.fillRect(x + 0.5 * k, y - 11 * k, 3.5 * k, 18 * k);
                ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(x - 10 * k, y - 4 * k, 2 * k, 11 * k);
            }
            const bx = x, by = y - 20 * k, bw = 17 * k, bh = 20 * k;
            const mother = c.id === 'player-1';
            ctx.fillStyle = col; ctx.strokeStyle = sel ? '#ffe066' : '#0b1b33'; ctx.lineWidth = sel ? 3 : 1.5;
            ctx.beginPath(); ctx.moveTo(bx - bw / 2, by - bh / 2); ctx.lineTo(bx + bw / 2, by - bh / 2); ctx.lineTo(bx + bw / 2, by + bh / 4); ctx.lineTo(bx, by + bh / 2); ctx.lineTo(bx - bw / 2, by + bh / 4); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = '700 ' + Math.round(11 * k) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(String(c.level), bx, by - 1 * k);
            if (mother) {
                const sx = bx - bw / 2 - 8 * k, sy = by - 2 * k;
                ctx.fillStyle = '#7fd1ff'; ctx.strokeStyle = '#0b3a5c'; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.moveTo(sx - 6 * k, sy - 6 * k); ctx.lineTo(sx + 6 * k, sy - 6 * k); ctx.lineTo(sx + 6 * k, sy + 1 * k); ctx.lineTo(sx, sy + 8 * k); ctx.lineTo(sx - 6 * k, sy + 1 * k); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            if (mother) {
                const cy = by - bh / 2 - 7 * k;
                ctx.fillStyle = '#ffd75e'; ctx.strokeStyle = '#7a5a10'; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.moveTo(bx - 8 * k, cy + 6 * k); ctx.lineTo(bx - 9 * k, cy - 3 * k); ctx.lineTo(bx - 4 * k, cy + 1 * k); ctx.lineTo(bx, cy - 6 * k); ctx.lineTo(bx + 4 * k, cy + 1 * k); ctx.lineTo(bx + 9 * k, cy - 3 * k); ctx.lineTo(bx + 8 * k, cy + 6 * k); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            if (c.owner !== 'neutral' && view.s > fitS * 1.1) {
                const t = fmt(c.troops); ctx.font = '700 ' + Math.round(10 * k) + 'px sans-serif';
                const tw = ctx.measureText(t).width + 8;
                ctx.fillStyle = 'rgba(10,25,50,.9)'; ctx.fillRect(bx + bw / 2 + 2, by - 7 * k, tw, 13 * k);
                ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(t, bx + bw / 2 + 6, by - 0.5 * k); ctx.textAlign = 'center';
            }
            if (c.owner !== 'neutral' && c.owner !== 'player' && view.s > fitS * 1.6) {
                ctx.font = '600 10px sans-serif'; ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.75)'; ctx.lineWidth = 3;
                ctx.strokeText(E.ownerName(S, c.owner), x, y + r + 12); ctx.fillText(E.ownerName(S, c.owner), x, y + r + 12);
            }
            if (ui.sel && ui.sel.kind === 'city' && ui.sel.id === c.id) ring(x, y, r + 9, now);
        }
        // tutorial pulse
        if (!ui.firstMarch) {
            if (!ui.hintId) {
                const me = S.cities.find((c) => c.owner === 'player');
                if (me) { const near = S.cities.filter((c) => c.owner === 'neutral').sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0]; ui.hintId = near && near.id; }
            }
            const hc = E.cityOf(S, ui.hintId);
            if (hc && hc.owner === 'neutral') { const [x, y] = toScreen(hc.x, hc.y); ring(x, y, r + 12 + 3 * Math.sin(now / 200), now, '#ffffff'); }
        }
    }
    function horizon() {
        const g1 = ctx.createLinearGradient(0, 0, 0, ch * 0.45);
        g1.addColorStop(0, 'rgba(150,190,230,.55)'); g1.addColorStop(1, 'rgba(150,190,230,0)');
        ctx.fillStyle = g1; ctx.fillRect(0, 0, cw, ch * 0.45);
        const g2 = ctx.createRadialGradient(cw / 2, ch * 0.55, Math.min(cw, ch) * 0.35, cw / 2, ch * 0.55, Math.max(cw, ch) * 0.8);
        g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(5,15,40,.45)');
        ctx.fillStyle = g2; ctx.fillRect(0, 0, cw, ch);
    }
    function icon(type, x, y, k) {
        ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = Math.max(1.6, k * 0.28); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const P = (...a) => { ctx.beginPath(); for (let i = 0; i < a.length; i += 2) { if (i) ctx.lineTo(a[i] * k, a[i + 1] * k); else ctx.moveTo(a[0] * k, a[1] * k); } };
        const shield = () => { P(-1, -1, 1, -1, 1, 0.2, 0, 1.1, -1, 0.2); ctx.closePath(); };
        const dollar = (sz) => { ctx.font = '700 ' + Math.round(k * sz) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$', 0, k * 0.1); };
        if (type === 0) { P(-1, -1, 1, 1); ctx.stroke(); P(1, -1, -1, 1); ctx.stroke(); }
        else if (type === 1) { dollar(2.4); }
        else if (type === 2) { shield(); ctx.stroke(); }
        else if (type === 3) { shield(); ctx.stroke(); dollar(1.4); }
        else if (type === 4) { ctx.beginPath(); ctx.arc(0, 0, k * 0.95, 0.4, 5.2); ctx.stroke(); P(0.6, -1.3, 1.3, -0.7, 0.3, -0.3); ctx.stroke(); }
        else if (type === 5) { [[-0.9, 0.8], [0.9, 0.8], [0, -0.2]].forEach((p) => { ctx.beginPath(); ctx.arc(p[0] * k, p[1] * k - 0.5 * k, k * 0.45, 0, 7); ctx.fill(); }); }
        else if (type === 6) { ctx.beginPath(); ctx.arc(0, 0, k * 1.05, 0, 7); ctx.stroke(); dollar(1.3); }
        else { P(-1.1, -0.9, 0, 0, -1.1, 0.9); ctx.stroke(); P(0.1, -0.9, 1.2, 0, 0.1, 0.9); ctx.stroke(); }
        ctx.restore();
    }
    function ring(x, y, rad, now, col) {
        ctx.strokeStyle = col || '#ffffff'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.ellipse(x, y + 6, rad, rad * 0.55, 0, (now || 0) / 500, (now || 0) / 500 + 6.2); ctx.stroke(); ctx.setLineDash([]);
    }
    function frame(now) { draw(now); requestAnimationFrame(frame); }

    // ---------- input ----------
    const ptrs = new Map();
    let dragMoved = false, startPt = null, lastPinch = 0;
    cv.addEventListener('pointerdown', (e) => {
        cv.setPointerCapture(e.pointerId);
        ptrs.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
        if (ptrs.size === 1) { dragMoved = false; startPt = { x: e.offsetX, y: e.offsetY }; }
        if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; lastPinch = Math.hypot(a.x - b.x, a.y - b.y); dragMoved = true; }
    });
    cv.addEventListener('pointermove', (e) => {
        if (!ptrs.has(e.pointerId)) return;
        const p = ptrs.get(e.pointerId);
        if (ptrs.size === 1) {
            const dx = e.offsetX - p.x, dy = e.offsetY - p.y;
            if (!dragMoved && Math.hypot(e.offsetX - startPt.x, e.offsetY - startPt.y) > 7) dragMoved = true;
            if (dragMoved) { if (radEl) closeRadial(); view.x -= dx / view.s; view.y -= dy / (view.s * T); clampView(); }
            p.x = e.offsetX; p.y = e.offsetY;
        } else if (ptrs.size === 2) {
            p.x = e.offsetX; p.y = e.offsetY;
            const [a, b] = [...ptrs.values()];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (lastPinch > 0) zoomAt(d / lastPinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
            lastPinch = d;
        }
    });
    const endPtr = (e) => {
        const had = ptrs.has(e.pointerId);
        ptrs.delete(e.pointerId);
        if (had && ptrs.size === 0 && !dragMoved && e.type === 'pointerup') tap(e.offsetX, e.offsetY);
        if (ptrs.size < 2) lastPinch = 0;
    };
    cv.addEventListener('pointerup', endPtr); cv.addEventListener('pointercancel', endPtr);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.offsetX, e.offsetY); }, { passive: false });
    function tap(sx, sy) {
        let best = null, bd = 34;
        for (const t of allTargets()) { const [x, y] = toScreen(t.obj.x, t.obj.y - (t.kind === 'city' ? 10 : 0)); const d = Math.hypot(x - sx, y - sy); if (d < bd) { bd = d; best = t; } }
        if (best && best.kind === 'city') showRadial(best.obj.id); else if (best) { closeRadial(); selectTarget(best.kind, best.obj.id); } else { closeRadial(); closeSheet(); }
    }

    // ---------- sheet ----------
    function selectTarget(kind, id) {
        if (radEl) { radEl.remove(); radEl = null; ui.rad = null; }
        ui.sel = { kind, id }; ui.tab = 'map'; panelEl.hidden = true;
        const c = bestSource(); ui.from = c ? c.id : null;
        const o = selObj(); if (o) { const sy = (o.y - view.y) * view.s * T; const want = ch * 0.2; if (sy > ch * 0.34 || sy < 20) { view.y = o.y - want / (view.s * T); clampView(); } }
        renderSheet(); setTabs();
    }
    // ---------- radial city menu ----------
    let radEl = null;
    function closeRadial() { if (radEl) { radEl.remove(); radEl = null; } ui.rad = null; }
    function showRadial(id) {
        closeSheet(); closeRadial(); panelEl.hidden = true; ui.tab = 'map'; setTabs();
        const c = E.cityOf(S, id); if (!c) return;
        ui.rad = id; ui.sel = { kind: 'city', id };
        const want = ch * 0.5; view.y = c.y - want / (view.s * T); clampView();
        const [sx, sy] = toScreen(c.x, c.y - 10); const top = 62 + sy;
        const mine = c.owner === 'player';
        const title = mine ? (c.id === 'player-1' ? 'قلعتك الأم' : 'قلعتك') : c.owner === 'neutral' ? 'مدينة محايدة' : 'قلعة ' + E.ownerName(S, c.owner);
        const al = c.id === 'player-1';
        const canUp = mine && c.level < E.MAX_LEVEL;
        const cost = canUp ? E.upgradeCostFrom(c.level) : 0;
        const btn = (act, ic, label, pos, dis) => `<button class="woe-rb" data-act="${act}" style="left:${pos[0]}px;top:${pos[1]}px" ${dis ? 'disabled' : ''}><b>${ic}</b>${label}</button>`;
        radEl = document.createElement('div'); radEl.className = 'woe-rad'; radEl.style.left = Math.max(110, Math.min(cw - 110, sx)) + 'px'; radEl.style.top = top + 'px';
        radEl.innerHTML = `<div class="woe-plq">${title} · ليفل ${c.level}<small>${c.owner === 'neutral' ? 'حامية ' + fmt(E.LV.garrison[c.level - 1]) : fmt(c.troops) + ' جندي'}</small></div>
        ${btn('rrally', '⚑', 'Rally', [-82, -8], true)}
        ${mine ? btn('rup', '▲', canUp ? fmt(cost) : 'أقصى', [-52, 52], !canUp || S.gold < cost) : btn('rscout', '◎', 'Scout', [-52, 52], c.owner === 'neutral' ? false : false)}
        ${mine ? btn('rsend', '⇉', 'نقل', [82, -8]) : btn('rsend', '⚔', 'هجوم', [82, -8])}
        ${btn('rdetail', '☰', 'تفاصيل', [52, 52])}`;
        root.appendChild(radEl);
    }
    function detailModal(id) {
        const c = E.cityOf(S, id); if (!c) return;
        closeRadial(); closeSheet();
        const m = document.createElement('div'); m.className = 'woe-modal'; m.id = 'woe-modal';
        const mine = c.owner === 'player';
        if (mine) {
            const p = E.prod(S, c);
            m.innerHTML = `<div class="woe-h"><h3>${c.id === 'player-1' ? '♛ قلعتك الأم' : 'قلعتك'} · ليفل ${c.level}</h3><button class="woe-x" data-act="mclose">✕</button></div>
            <div class="woe-grid"><div><b>${fmt(c.troops)}</b><span>الجنود دلوقتي</span></div><div><b>${fmt(E.LV.garrison[c.level - 1])}</b><span>الحامية الثابتة</span></div>
            <div><b>${pct(E.defLevelBonus(c.level) + E.bonus(S, 'player', 'def'))}</b><span>بونص الدفاع</span></div><div><b>${fmt(E.LV.garrison[c.level - 1] + c.troops * (1 + E.defLevelBonus(c.level) + E.bonus(S, 'player', 'def')))}</b><span>إجمالي الدفاع</span></div>
            <div><b>${fmt(p.troopsHr)}</b><span>جندي كل ساعة (${fmt1(p.troopsHr / 60)}/د)</span></div><div><b>${fmt(p.goldHr)}</b><span>ذهب كل ساعة (${fmt1(p.goldHr / 60)}/د)</span></div></div>
            ${c.id === 'player-1' ? '<div class="woe-card">درع دائم: محدش يقدر يهاجم القلعة الأم، والناجين من كل هجوم بيرجعوا لها فوراً.</div>' : ''}
            ${c.level < E.MAX_LEVEL ? `<button class="woe-btn full" data-act="mup:${c.id}" ${S.gold < E.upgradeCostFrom(c.level) ? 'disabled' : ''}>رقّي لليفل ${c.level + 1} · ${fmt(E.upgradeCostFrom(c.level))} ذهب</button>` : ''}`;
        } else {
            const def = E.defenseOf(S, c, 'city'); const sc = ui.scout[c.id];
            m.innerHTML = `<div class="woe-h"><h3>${c.owner === 'neutral' ? 'مدينة محايدة' : 'قلعة ' + E.ownerName(S, c.owner)} · ليفل ${c.level}</h3><button class="woe-x" data-act="mclose">✕</button></div>
            <div class="woe-grid"><div><b>${fmt(def.G)}</b><span>الحامية الثابتة</span></div><div><b>${pct(def.d - 1)}</b><span>بونص الدفاع</span></div>
            <div><b>${c.owner === 'neutral' ? '0' : sc ? fmt(sc.S) : '؟'}</b><span>الجيش المتمركز</span></div><div><b>${E.allianceOfOwner(S, c.owner) ? E.allianceInfo(E.allianceOfOwner(S, c.owner)).name : '—'}</b><span>التحالف</span></div></div>
            <button class="woe-btn full" data-act="mattack:${c.id}">⚔ جهّز الهجوم</button>`;
        }
        root.appendChild(m);
    }
    function closeModal() { const m = root.querySelector('#woe-modal'); if (m) m.remove(); }
    function closeSheet() { ui.sel = null; sheetEl.hidden = true; if (ui.rad) closeRadial(); }
    function bestSource() { return E.ownedCities(S).sort((a, b) => b.troops - a.troops)[0]; }
    const selObj = () => (ui.sel ? (ui.sel.kind === 'city' ? E.cityOf(S, ui.sel.id) : E.templeOf(S, ui.sel.id)) : null);

    function rows(list) { return '<div class="woe-rows">' + list.map((r) => `<div class="woe-row"><div><span>${r[0]}</span>${r[2] ? '<em>' + r[2] + '</em>' : ''}</div><b>${r[1]}</b></div>`).join('') + '</div>'; }

    function castleHtml(c) {
        const p = E.prod(S, c);
        const nextCost = c.level < E.MAX_LEVEL ? E.upgradeCostFrom(c.level) : 0;
        const sb = (base, skill, temple) => `أساس ${fmt(base)}${skill ? ' + ' + fmt(skill) + ' مهارة' : ''}${temple ? ' + ' + fmt(temple) + ' معابد' : ''}`;
        return `<div class="woe-h"><h3><span class="woe-dot" style="background:${PLAYER}"></span>${c.id === 'player-1' ? '♛ ' : ''}قلعتك${c.id === 'player-1' ? ' الأم' : ''} · ليفل ${c.level}</h3><button class="woe-x" data-act="close">✕</button></div>
        ${rows([
            ...(c.id === 'player-1' ? [['درع دائم', 'محمية', 'القلعة الأم محدش يقدر يهاجمها، لا بوتات ولا هجوم جماعي']] : []),
            ['الجنود في القلعة دلوقتي', `<span data-live="troops:${c.id}">${fmt(c.troops)}</span>`],
            ['الحامية الثابتة', fmt(E.LV.garrison[c.level - 1]), 'جنود مش بتتحرك، من الليفل بس'],
            ['بونص الدفاع', pct(E.defLevelBonus(c.level) + E.bonus(S, 'player', 'def')), 'بيتحسب على جيشك اللي حاططه بس'],
            ['جندي كل ساعة', fmt(p.troopsHr), sb(p.troopsBase, p.tSkill, p.tTemple)],
            ['جندي كل دقيقة', fmt1(p.troopsHr / 60), 'الإنتاج بيتراكم كل ثانية: ' + fmt2(p.troopsHr / 3600) + ' في الثانية'],
            ['ذهب كل ساعة', fmt(p.goldHr), sb(p.goldBase, p.gSkill, p.gTemple)],
            ['ذهب كل دقيقة', fmt1(p.goldHr / 60), fmt2(p.goldHr / 3600) + ' في الثانية'],
        ])}
        ${transferHtml(c)}
        ${c.level < E.MAX_LEVEL ? `<button class="woe-btn full" data-act="upgrade" data-live="upg:${c.id}">رقّي لليفل ${c.level + 1} · ${fmt(nextCost)} ذهب</button><div class="woe-muted" style="margin-top:6px">الترقية فورية بالذهب وبتزوّد الحامية والإنتاج.</div>` : '<div class="woe-muted">أقصى ليفل.</div>'}`;
    }

    function transferHtml(c) {
        const others = E.ownedCities(S).filter((x) => x.id !== c.id);
        if (!others.length) return '<div class="woe-muted" style="margin-top:10px">لما يبقى عندك قلعة تانية تقدر تبعت جنود بين قلاعك.</div>';
        if (!others.some((x) => x.id === ui.tfrom)) ui.tfrom = others.sort((a, b) => b.troops - a.troops)[0].id;
        return `<div class="woe-card" style="margin-top:10px"><h4>ابعت جنود لقلعة ${'ليفل ' + c.level}</h4>
        <select class="woe-sel" data-act="tfrom">${others.map((x) => `<option value="${x.id}" ${x.id === ui.tfrom ? 'selected' : ''}>من قلعة ليفل ${x.level} (${fmt(x.troops)} جندي)</option>`).join('')}</select>
        <div class="woe-pcts">${[0.1, 0.5, 0.8, 1].map((p) => `<button class="woe-chip ${ui.pct === p ? 'on' : ''}" data-act="pct:${p}">${Math.round(p * 100)}%</button>`).join('')}</div>
        <button class="woe-btn sec full" data-act="tsend" data-live="tsend:${c.id}">ابعت</button></div>`;
    }
    function enemyHtml(kind, o) {
        const isCity = kind === 'city';
        const def = E.defenseOf(S, o, kind);
        const owner = o.owner;
        const al = isCity ? E.allianceOfOwner(S, owner) : o.alliance;
        const myAl = S.alliance;
        const allied = !!(myAl && al === myAl);
        let title, col;
        if (isCity) { title = owner === 'neutral' ? `مدينة محايدة · ليفل ${o.level}` : `قلعة ${E.ownerName(S, owner)} · ليفل ${o.level}`; col = colorOf(owner); }
        else { const T = E.TEMPLE_TYPES[o.type]; title = `${T.icon} معبد ${T.name}`; col = templeColor(o); }
        const sc = ui.scout[o.id];
        const needScout = !(isCity && owner === 'neutral');
        const known = !needScout || sc;
        const info = [];
        if (isCity) {
            info.push(['الحامية الثابتة', fmt(def.G)]);
            info.push(['بونص الدفاع على الجيش', pct(def.d - 1)]);
            if (owner !== 'neutral') info.push(['التحالف', al ? E.allianceInfo(al).name : 'مفيش']);
        } else {
            const T = E.TEMPLE_TYPES[o.type];
            info.push(['البف', T.name, T.desc]);
            info.push(['الحامية الثابتة', fmt(def.G)]);
            info.push(['مين ماسكه', o.owner ? E.ownerName(S, o.owner) + (al ? ' · ' + E.allianceInfo(al).name : '') : 'مفيش حد']);
            info.push(['بيدّي التحالف', pct(E.STACK[1]) + ' للأول، 30% للتاني، 20% للتالت']);
        }
        if (needScout) info.push(['الجيش المتمركز', sc ? fmt(sc.S) : '؟ (اعمل Scout)', sc ? 'اتشاف قبل ' + Math.round(S.t - sc.t) + ' ثانية' : '']);
        let atk = '';
        if (owner === 'player') atk = '';
        else if (allied) atk = '<div class="woe-prev unk">دي بتاعة تحالفك.</div>';
        else {
            const mine = E.ownedCities(S);
            atk = `${needScout ? `<button class="woe-btn sec full" data-act="scout">Scout (ببلاش)</button>` : ''}
            <div class="woe-muted" style="margin-top:10px">ابعت من</div>
            <select class="woe-sel" data-act="from">${mine.map((c) => `<option value="${c.id}" ${c.id === ui.from ? 'selected' : ''}>قلعة ليفل ${c.level} (${fmt(c.troops)} جندي)</option>`).join('')}</select>
            <div class="woe-pcts">${[0.1, 0.5, 0.8, 1].map((p) => `<button class="woe-chip ${ui.pct === p ? 'on' : ''}" data-act="pct:${p}">${Math.round(p * 100)}%</button>`).join('')}</div>
            <div id="woe-prev" data-live="prev"></div>
            <button class="woe-btn full" data-act="send" data-live="send">ابعت</button>`;
        }
        return `<div class="woe-h"><h3><span class="woe-dot" style="background:${col}"></span>${title}</h3><button class="woe-x" data-act="close">✕</button></div>${rows(info)}${atk}`;
    }

    function renderSheet() {
        const o = selObj();
        if (!o) { sheetEl.hidden = true; return; }
        sheetEl.hidden = false; sheetEl.dataset.owner = o.owner;
        const keepScroll = sheetEl.scrollTop;
        sheetEl.innerHTML = ui.sel.kind === 'city' && o.owner === 'player' ? castleHtml(o) : enemyHtml(ui.sel.kind, o);
        sheetEl.scrollTop = keepScroll;
        updateLive();
    }

    function previewData() {
        const o = selObj(); if (!o || !ui.sel) return null;
        const needScout = !(ui.sel.kind === 'city' && o.owner === 'neutral');
        const sc = ui.scout[o.id];
        if (needScout && !sc) return { unk: true };
        const p = E.preview(S, 'player', ui.from, { kind: ui.sel.kind, id: o.id }, ui.pct, needScout ? sc.S : null);
        return p;
    }
    function updateLive() {
        sheetEl.querySelectorAll('[data-live]').forEach((el) => {
            const k = el.dataset.live;
            if (k.startsWith('tsend:')) {
                const src = E.cityOf(S, ui.tfrom); const secs = E.marchSeconds(S, 'player') / S.gameSpeed;
                const n = src ? Math.floor(src.troops * ui.pct) : 0;
                el.disabled = n < 1;
                el.textContent = `ابعت ${fmt(n)} جندي (${secs >= 119.5 && secs <= 120.5 ? 'دقيقتين' : secs >= 60 ? fmt1(secs / 60) + ' دقيقة' : Math.round(secs) + ' ثانية'})`;
            }
            else if (k.startsWith('troops:')) { const c = E.cityOf(S, k.slice(7)); if (c) el.textContent = fmt(c.troops); }
            else if (k.startsWith('upg:')) {
                const c = E.cityOf(S, k.slice(4)); if (!c) return;
                const cost = E.upgradeCostFrom(c.level); const ok = S.gold >= cost;
                el.disabled = !ok; el.textContent = ok ? `رقّي لليفل ${c.level + 1} · ${fmt(cost)} ذهب` : `ناقصك ${fmt(cost - S.gold)} ذهب للترقية (${fmt(cost)})`;
            } else if (k === 'prev') {
                const p = previewData();
                if (!p) { el.innerHTML = ''; return; }
                if (p.unk) { el.innerHTML = '<div class="woe-prev unk">اعمل Scout الأول عشان تشوف الخسائر المتوقعة.</div>'; return; }
                if (p.A < 1) { el.innerHTML = '<div class="woe-prev unk">مفيش جنود في القلعة دي.</div>'; return; }
                const snap = p.snapshot ? '<div class="woe-muted">حسب آخر Scout</div>' : '';
                el.innerHTML = p.win
                    ? `<div class="woe-prev win">✔ هتكسب · هاجمت بـ${fmt(p.A)}${p.Ae !== p.A ? ' (يتحسبوا ' + fmt(p.Ae) + ')' : ''} ضد دفاع ${fmt(p.De)}<br>هتقع من جيشك ${fmt(p.fallen)}: بيموت ${fmt(p.die)} ويرجع قلعتك الأم فوراً ${fmt(p.back)}<br>بيحتلوا القلعة ${fmt(p.remaining)} · غنيمة تقريباً ${fmt(p.De * (1 + E.bonus(S, 'player', 'plunder')))} ذهب${snap}</div>`
                    : `<div class="woe-prev lose">✖ هتخسر · هاجمت بـ${fmt(p.A)}${p.Ae !== p.A ? ' (يتحسبوا ' + fmt(p.Ae) + ')' : ''} ضد دفاع ${fmt(p.De)}<br>الجيش كله هيقع: بيموت ${fmt(p.die)} ويرجع قلعتك الأم فوراً ${fmt(p.back)}${snap}</div>`;
            } else if (k === 'send') {
                const p = previewData();
                const secs = E.marchSeconds(S, 'player') / S.gameSpeed;
                el.disabled = !p || p.unk ? false : p.A < 1;
                el.textContent = `ابعت الجيش (${p && !p.unk ? fmt(p.A) + ' جندي · ' : ''}${secs >= 119.5 && secs <= 120.5 ? 'دقيقتين' : secs >= 60 ? fmt1(secs / 60) + ' دقيقة' : Math.round(secs) + ' ثانية'})`;
            }
        });
    }

    // ---------- panels ----------
    function setTabs() {
        root.querySelectorAll('.woe-tab').forEach((b) => {
            const a = b.dataset.act;
            b.classList.toggle('on', a === 'tab:' + ui.tab || (ui.tab === 'map' && a === 'tab:map'));
        });
    }
    function openTab(t) {
        ui.tab = t; closeSheet();
        if (t === 'map') { panelEl.hidden = true; }
        else { panelEl.hidden = false; renderPanel(); }
        setTabs();
    }
    let panelSig = '';
    function renderPanel() {
        if (ui.tab === 'skills') panelEl.innerHTML = skillsHtml();
        else if (ui.tab === 'gather') panelEl.innerHTML = gatherHtml();
        else if (ui.tab === 'ally') panelEl.innerHTML = allyHtml();
        else if (ui.tab === 'rep') { if ((ui.rsub || 'out') === 'reports') ui.seenReports = S.reports.length; panelEl.innerHTML = repHtml(); }
        panelSig = sigOf();
    }
    const sigOf = () => (ui.tab === 'gather' ? S.cities.filter((c) => c.owner === 'player').map((c) => c.id + Math.floor(c.troops / 50)).join('') : '') + ui.tab + '|' + S.marches.map((m) => m.id).join(',') + '|' + S.reports.length + '|' + S.points + '|' + S.alliance + '|' + S.temples.map((t) => t.owner).join('');

    function skillsHtml() {
        const nextXp = 100 * S.plevel;
        return `<div class="woe-h"><h3>شجرة المهارات</h3><span class="woe-chip on">${S.points} نقطة</span></div>
        <div class="woe-muted">كل ليفل بتوصله بيديك نقطة. الخبرة من المعارك والترقيات: ${fmt(S.xp)} / ${fmt(nextXp)}</div>
        ${E.SKILLS.map((k) => {
            const n = S.skills[k.key];
            const extra = k.key === 'plunder' ? ` · الغنيمة بتتضاف فوق الأساس: 10,000 ذهب بتبقى ${fmt(10000 * (1 + n * k.per))}` : '';
            return `<div class="woe-sk"><div><b>${k.name}</b> <span class="woe-muted">${n}/${E.SKILL_CAP}</span><div class="woe-muted">${k.desc} · كل نقطة +${pct(k.per)} · دلوقتي +${pct(n * k.per)}${extra}</div></div><button class="woe-plus" data-act="skill:${k.key}" ${S.points < 1 || n >= E.SKILL_CAP ? 'disabled' : ''}>+</button></div>`;
        }).join('')}`;
    }

    function gatherHtml() {
        const mine = E.ownedCities(S);
        if (!ui.multi) ui.multi = [];
        ui.multi = ui.multi.filter((id) => mine.some((c) => c.id === id));
        if (!ui.gdest || !mine.some((c) => c.id === ui.gdest)) ui.gdest = (mine.slice().sort((a, b) => b.level - a.level)[0] || {}).id;
        const srcs = ui.multi.filter((id) => id !== ui.gdest).map((id) => E.cityOf(S, id));
        const tot = srcs.reduce((s, c) => s + Math.floor(c.troops), 0);
        return `<div class="woe-h"><h3>تجميع الجيوش</h3></div>
        <div class="woe-muted">اختار قلاعك اللي عايز تجمع جيوشها، واختار قلعة الوجهة، ودوس مرة واحدة. الجيوش بتتحرك مسيرة دقيقتين وبتدخل الوجهة.</div>
        ${mine.length < 2 ? '<div class="woe-card">لسه عندك قلعة واحدة. خد مدينة تانية الأول.</div>' : `
        <div class="woe-card"><h4>الوجهة</h4><select class="woe-sel" data-act="gdest">${mine.map((c) => `<option value="${c.id}" ${c.id === ui.gdest ? 'selected' : ''}>قلعة ليفل ${c.level} (${fmt(c.troops)} جندي)</option>`).join('')}</select></div>
        <div class="woe-card"><h4>القلاع اللي هتتجمع</h4><button class="woe-chip" data-act="gall">اختار الكل</button><button class="woe-chip" data-act="gnone" style="margin-inline-start:6px">ولا واحدة</button>
        ${mine.filter((c) => c.id !== ui.gdest).map((c) => `<label class="woe-tl" style="cursor:pointer"><input type="checkbox" data-act="gchk" data-id="${c.id}" ${ui.multi.includes(c.id) ? 'checked' : ''} style="width:22px;height:22px"><div style="flex:1">قلعة ليفل ${c.level}<div class="woe-muted">${fmt(c.troops)} جندي</div></div></label>`).join('')}</div>
        <button class="woe-btn full" data-act="gsend" ${srcs.length && tot > 0 ? '' : 'disabled'}>جمّع ${fmt(tot)} جندي من ${srcs.length} قلعة</button>`}`;
    }
    function allyHtml() {
        const mine = S.alliance;
        const buffs = mine ? E.TEMPLE_TYPES.map((t, i) => [t, E.STACK[Math.min(3, E.templeCount(S, mine, i))], E.templeCount(S, mine, i)]).filter((x) => x[2] > 0) : [];
        return `<div class="woe-h"><h3>التحالفات</h3></div>
        <div class="woe-muted">البوتات مقسمة على تلات تحالفات. تقدر تنضم لواحد، وبتشاركهم بفات المعابد اللي بيمسكوها. من غير تحالف مش هتقدر تاخد معبد.</div>
        ${mine ? `<div class="woe-card"><h4>بفات تحالفك دلوقتي</h4>${buffs.length ? buffs.map((b) => `<div>${b[0].icon} ${b[0].name}: +${pct(b[1])} (${b[2]} معبد)${b[0].active ? '' : ' · لسه مش شغال'}</div>`).join('') : '<div class="woe-muted">لسه مفيش معابد.</div>'}</div>` : ''}
        ${E.ALLIANCES.map((a) => {
            const members = S.bots.filter((b) => b.alliance === a.id);
            const castles = S.cities.filter((c) => E.allianceOfOwner(S, c.owner) === a.id).length;
            const temples = S.temples.filter((t) => t.alliance === a.id);
            return `<div class="woe-card" style="border-inline-start:6px solid ${a.color}"><h4>${a.name}${mine === a.id ? ' · تحالفك' : ''}</h4>
            <div class="woe-muted">الأعضاء: ${members.map((b) => b.name).join('، ')}${mine === a.id ? '، إنت' : ''} · ${castles} قلعة · ${temples.length} معبد</div>
            <div>${temples.map((t) => E.TEMPLE_TYPES[t.type].icon).join(' ') || '<span class="woe-muted">من غير معابد</span>'}</div>
            ${mine === a.id ? '<button class="woe-btn sec full" data-act="leave">سيب التحالف</button>' : `<button class="woe-btn full" data-act="join:${a.id}">${mine ? 'انتقل' : 'انضم'} للتحالف</button>`}</div>`;
        }).join('')}
        <div class="woe-h"><h3>المعابد (${S.temples.length})</h3></div>
        ${S.temples.slice().sort((a, b) => a.type - b.type || b.garrison - a.garrison).map((t) => `<div class="woe-tl" data-act="goto:temple:${t.id}"><span style="font-size:20px">${E.TEMPLE_TYPES[t.type].icon}</span><div style="flex:1">${E.TEMPLE_TYPES[t.type].name}<div class="woe-muted">حامية ${fmt(t.garrison)}</div></div><span class="woe-dot" style="background:${templeColor(t)}"></span><span class="woe-muted">${t.alliance ? E.allianceInfo(t.alliance).name : 'فاضي'}</span></div>`).join('')}`;
    }

    function marchLabel(m) {
        if (m.kind === 'transfer') { const tt = E.getTarget(S, m.target); return `نقل ${fmt(m.troops)} جندي ← قلعة ليفل ${tt.level}`; }
        const tg = E.getTarget(S, m.target);
        const name = m.target.kind === 'city' ? (tg.owner === 'neutral' ? 'مدينة ليفل ' + tg.level : 'قلعة ' + E.ownerName(S, tg.owner)) : 'معبد ' + E.TEMPLE_TYPES[tg.type].name;
        return `${m.owner === 'player' ? 'هجومك' : '‹بوت› ' + E.ownerName(S, m.owner)} ${fmt(m.troops)} ← ${name}`;
    }
    function repHtml() {
        const sub = ui.rsub || 'out';
        const mine = S.marches.filter((m) => m.owner === 'player');
        const out = mine.filter((m) => m.kind === 'attack');
        const reinf = mine.filter((m) => m.kind === 'transfer');
        const inc = S.marches.filter((m) => m.owner !== 'player' && m.kind === 'attack' && ((m.target.kind === 'city' && E.cityOf(S, m.target.id).owner === 'player')));
        const chip = (k, n, c) => `<button class="woe-chip ${sub === k ? 'on' : ''}" data-act="rsub:${k}">${n}${c != null ? ' (' + c + ')' : ''}</button>`;
        const list = (arr, empty) => arr.length ? arr.map((m) => `<div class="woe-rep"><b>${marchLabel(m)}</b><div>باقي <span data-live2="${m.id}">${fmtTime(m.arrive - S.t)}</span></div></div>`).join('') : `<div class="woe-muted">${empty}</div>`;
        let body;
        if (sub === 'out') body = list(out, 'مفيش هجمات طالعة.') + `<div class="woe-muted" style="margin-top:8px">${out.length}/${E.MAX_MARCHES} هجوم · ${S.stats.wins} انتصار · ${S.stats.losses} هزيمة</div>`;
        else if (sub === 'in') body = list(inc, 'مفيش هجمات جاية عليك. القلعة الأم محمية بدرع دائم.');
        else if (sub === 'reinf') body = list(reinf, 'مفيش جنود بتتنقل بين قلاعك.');
        else body = S.reports.length ? S.reports.map((r) => `<div class="woe-rep ${r.win === true ? 'win' : r.win === false ? 'lose' : ''}"><b>${r.text}</b>${(r.lines || []).map((l) => `<div>${l}</div>`).join('')}</div>`).join('') : '<div class="woe-muted">لسه مفيش معارك.</div>';
        return `<div class="woe-h"><h3>حركة الجيوش</h3></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${chip('out', 'خارجة', out.length)}${chip('in', 'داخلة', inc.length)}${chip('reinf', 'تعزيزات', reinf.length)}${chip('reports', 'تقارير', S.reports.length)}</div>${body}`;
    }
    const fmtTime = (s) => { s = Math.max(0, Math.ceil(s)); return s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : s + ' ثانية'; };

    // ---------- actions ----------
    root.addEventListener('click', (e) => {
        const el = e.target.closest('[data-act]');
        if (!el || el.tagName === 'SELECT' || el.tagName === 'INPUT') return;
        act(el.dataset.act, el);
    });
    root.addEventListener('change', (e) => {
        const dt = e.target.dataset || {};
        if (dt.act === 'gdest') { ui.gdest = e.target.value; renderPanel(); return; }
        if (dt.act === 'gchk') { ui.multi = (ui.multi || []).filter((i) => i !== dt.id); if (e.target.checked) ui.multi.push(dt.id); renderPanel(); return; } if (e.target.dataset && e.target.dataset.act === 'from') { ui.from = e.target.value; updateLive(); } else if (e.target.dataset && e.target.dataset.act === 'tfrom') { ui.tfrom = e.target.value; updateLive(); } });
    function act(a) {
        const [k, x, y] = a.split(':');
        if (k === 'tab') openTab(x);
        else if (k === 'close') closeSheet();
        else if (k === 'zin') zoomAt(1.5, cw / 2, ch / 2);
        else if (k === 'zout') zoomAt(1 / 1.5, cw / 2, ch / 2);
        else if (k === 'fit') { fitView(); }
        else if (k === 'speed') { S.gameSpeed = Number(x); updateHud(); updateLive(); toast('سرعة اللعبة ×' + x + ' (للتجربة)'); }
        else if (k === 'newgame') {
            if (!ui.confirmNew) { ui.confirmNew = true; $('woe-new').textContent = 'تأكيد؟'; setTimeout(() => { ui.confirmNew = false; $('woe-new').textContent = 'لعبة جديدة'; }, 3000); return; }
            newGame(); $('woe-new').textContent = 'لعبة جديدة'; closeSheet(); openTab('map'); fitView(); toast('بدأت لعبة جديدة');
        }
        else if (k === 'mycastle') {
            const mine = E.ownedCities(S); if (!mine.length) return;
            ui.myIdx = (ui.myIdx + 1) % mine.length; const c = mine[ui.myIdx % mine.length];
            ui.tab = 'map'; panelEl.hidden = true; centerOn(c.x, c.y, 2.2); selectTarget('city', c.id);
        }
        else if (k === 'upgrade') { const r = E.upgrade(S, ui.sel.id); toast(r.ok ? 'اترقت لليفل ' + E.cityOf(S, ui.sel.id).level : r.error); renderSheet(); updateHud(); }
        else if (k === 'scout') {
            const o = selObj(); const d = E.defenseOf(S, o, ui.sel.kind);
            ui.scout[o.id] = { S: d.S, t: S.t }; toast('اتعمل Scout'); renderSheet();
        }
        else if (k === 'pct') { ui.pct = Number(x); renderSheet(); }
        else if (k === 'rsend') { const id = ui.rad; closeRadial(); selectTarget('city', id); }
        else if (k === 'rup') { const id = ui.rad; const r = E.upgrade(S, id); toast(r.ok ? 'اترقت لليفل ' + E.cityOf(S, id).level : r.error); updateHud(); showRadial(id); }
        else if (k === 'rscout') { const c = E.cityOf(S, ui.rad); const d = E.defenseOf(S, c, 'city'); ui.scout[c.id] = { S: d.S, t: S.t }; toast('Scout: ' + (c.owner === 'neutral' ? 'مدينة محايدة، حاميتها ' + fmt(d.G) : 'جيش متمركز ' + fmt(d.S) + '، حامية ' + fmt(d.G))); }
        else if (k === 'rdetail') detailModal(ui.rad);
        else if (k === 'rrally') toast('الـ Rally لسه مش شغال');
        else if (k === 'mclose') closeModal();
        else if (k === 'mup') { const r = E.upgrade(S, x); toast(r.ok ? 'اترقت' : r.error); closeModal(); detailModal(x); updateHud(); }
        else if (k === 'mattack') { closeModal(); selectTarget('city', x); }
        else if (k === 'rsub') { ui.rsub = x; renderPanel(); }
        else if (k === 'gall') { ui.multi = E.ownedCities(S).filter((c) => c.id !== ui.gdest).map((c) => c.id); renderPanel(); }
        else if (k === 'gnone') { ui.multi = []; renderPanel(); }
        else if (k === 'gsend') {
            let n = 0;
            for (const id of ui.multi.filter((i) => i !== ui.gdest)) { const r = E.startMarch(S, 'player', id, { kind: 'city', id: ui.gdest }, 1); if (r.ok) n++; }
            toast(n ? 'جمّعت جيوش ' + n + ' قلاع، هتوصل بعد دقيقتين' : 'مفيش جنود تتجمع'); ui.multi = []; renderPanel(); updateHud();
        }
        else if (k === 'tsend') {
            const r = E.startMarch(S, 'player', ui.tfrom, { kind: 'city', id: ui.sel.id }, ui.pct);
            if (r.ok) { toast('الجنود اتحركوا، هيوصلوا بعد ' + fmtTime(r.march.arrive - S.t)); renderSheet(); updateHud(); }
            else toast(r.error);
        }
        else if (k === 'send') {
            const o = selObj();
            const r = E.startMarch(S, 'player', ui.from, { kind: ui.sel.kind, id: o.id }, ui.pct);
            if (r.ok) { ui.firstMarch = true; toast('الجيش اتحرك، هيوصل بعد ' + fmtTime(r.march.arrive - S.t)); closeSheet(); updateHud(); }
            else toast(r.error);
        }
        else if (k === 'skill') { E.spendSkill(S, x); renderPanel(); updateHud(); }
        else if (k === 'join') { E.joinAlliance(S, x); toast('انضميت لتحالف ' + E.allianceInfo(x).name); renderPanel(); }
        else if (k === 'leave') { E.leaveAlliance(S); toast('سبت التحالف'); renderPanel(); }
        else if (k === 'goto') {
            const t = E.templeOf(S, y); ui.tab = 'map'; panelEl.hidden = true; centerOn(t.x, t.y, 2); selectTarget('temple', t.id);
        }
    }

    // ---------- loop ----------
    function updateHud() {
        const t = E.totals(S);
        $('woe-gold').innerHTML = `<i style="color:#f5c542;font-style:normal">●</i> ${fmt(S.gold)}<small>+${fmt2(t.goldHr / 3600)}/ث · ${fmt(t.goldHr)}/س</small>`;
        $('woe-troops').innerHTML = `☻ ${fmt(t.troops)}<small>+${fmt2(t.troopsHr / 3600)}/ث</small>`;
        $('woe-lvl').innerHTML = `★ ${S.plevel}`;
        $('woe-xpbar').style.width = Math.min(100, (S.xp / (100 * S.plevel)) * 100) + '%';
        root.querySelectorAll('[data-act^="speed:"]').forEach((b) => b.classList.toggle('on', Number(b.dataset.act.split(':')[1]) === S.gameSpeed));
        const kb = $('woe-skb'); kb.hidden = S.points < 1; kb.textContent = S.points;
        const nb = S.reports.length - ui.seenReports; const rb = $('woe-repb'); rb.hidden = nb < 1 || ui.tab === 'rep'; rb.textContent = nb;
        hintEl.hidden = ui.firstMarch || !!ui.sel || ui.tab !== 'map';
        if (!hintEl.hidden) hintEl.innerHTML = 'دوس على المدينة اللي بتنبض (رمادية وصغيرة)، اعمل Scout وابعت جيشك. اسحب بصباعك للتحريك وزوّم بصباعين.';
    }
    let last = Date.now(), lastSave = Date.now();
    function logic() {
        const now = Date.now();
        const dt = Math.min((now - last) / 1000, 3600) * S.gameSpeed;
        last = now;
        E.tick(S, Math.min(dt, 24 * 3600));
        updateHud();
        const top = S.reports[0];
        if (top && top.seq && top.seq !== ui.lastSeq) { if (top.kind === 'battle') toast(top.win ? 'VICTORY ✔ ' + top.text.replace('✔ ', '') : top.text); ui.lastSeq = top.seq; }
        if (!sheetEl.hidden) { if (!selObj()) closeSheet(); else { const o = selObj(); if (ui.sel.kind === 'city' && sheetEl.dataset.owner !== o.owner) { sheetEl.dataset.owner = o.owner; renderSheet(); } updateLive(); } }
        if (!panelEl.hidden) {
            if (sigOf() !== panelSig) renderPanel();
            panelEl.querySelectorAll('[data-live2]').forEach((el) => { const m = S.marches.find((q) => q.id === el.dataset.live2); if (m) el.textContent = fmtTime(m.arrive - S.t); });
        }
        if (now - lastSave > 5000) { lastSave = now; save(); }
    }
    window.addEventListener('resize', resize);
    resize();
    updateHud();
    setInterval(logic, 200);
    requestAnimationFrame(frame);
    // expose for tests
    root.__woe = { get S() { return S; }, E, ui, act, selectTarget, view, centerOn };
}
