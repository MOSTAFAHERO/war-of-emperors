// War of Emperors engine: pure logic, no DOM.
export const MAX_LEVEL = 25;
export const WORLD = { w: 1600, h: 1000 };
export const MARCH_SECONDS = 120;
export const MAX_MARCHES = 10;
export const LV = {
    garrison: [10, 20, 25, 50, 180, 240, 300, 390, 510, 9900, 13050, 17100, 22050, 28800, 49800, 64800, 84000, 109200, 142200, 231000, 300000, 390000, 507000, 659250, 855000],
    troops: [1000, 1500, 2000, 2500, 3100, 3900, 4900, 6100, 7600, 9500, 12000, 15000, 19000, 24000, 30000, 38000, 48000, 60000, 75000, 94000, 120000, 150000, 190000, 240000, 300000],
    gold: [500, 620, 780, 980, 1200, 1500, 1900, 2400, 3000, 3800, 4800, 6000, 7500, 9400, 12000, 15000, 19000, 24000, 30000, 38000, 48000, 60000, 75000, 94000, 120000],
    upgrade: [0, 1600, 2160, 2920, 3920, 5200, 7200, 9600, 13200, 17600, 24000, 32000, 44000, 60000, 80000, 108000, 144000, 196000, 264000, 356000, 480000, 640000, 880000, 1160000, 1600000],
};
export const defLevelBonus = (level) => 0.02 * level;
export const upgradeCostFrom = (level) => LV.upgrade[level];

export const TEMPLE_TYPES = [
    { key: 'atk', name: 'هجوم', icon: '⚔', active: true, desc: 'النسبة بتتحول لجنود في الحساب: بعتت 10,000 ومعاك 20%، يبقى كأنك هاجمت بـ12,000.' },
    { key: 'plunder', name: 'ذهب في الهجوم', icon: '$', active: true, desc: 'زيادة على الذهب اللي بتاخده من كل هجوم.' },
    { key: 'def', name: 'دفاع', icon: '◈', active: true, desc: 'قوة قلاعك لما حد يهاجمها.' },
    { key: 'defGold', name: 'ذهب في الدفاع', icon: '◇', active: false, desc: 'زيادة على الذهب وإنت بتدافع. لسه مش شغال: محدش بيهاجمك في النسخة دي.' },
    { key: 'comp', name: 'تعويض', icon: '↻', active: false, desc: 'لو حد خد قلعتك بترجعلك نسبة من الذهب اللي دفعته فيها. لسه مش شغال: محدش بيهاجمك في النسخة دي.' },
    { key: 'troops', name: 'حجم الجيش', icon: '☻', active: true, desc: 'كل قلعة بتديك جنود أكتر.' },
    { key: 'gold', name: 'دخل الذهب', icon: '✪', active: true, desc: 'كل قلعة بتديك ذهب أكتر.' },
    { key: 'speed', name: 'سرعة المسير', icon: '»', active: true, desc: 'المسيرات بتوصل أسرع.' },
];
export const STACK = [0, 0.4, 0.7, 0.9];
export const SKILLS = [
    { key: 'atk', name: 'هجوم', per: 0.02, desc: 'جيشك بيضرب أقوى' },
    { key: 'gold', name: 'إنتاج الذهب', per: 0.05, desc: 'قلاعك بتطلع ذهب أكتر' },
    { key: 'troops', name: 'إنتاج القوات', per: 0.05, desc: 'قلاعك بتطلع قوات أكتر' },
    { key: 'def', name: 'دفاع', per: 0.02, desc: 'قلاعك بتدافع أحسن' },
    { key: 'speed', name: 'سرعة الجيش', per: 0.02, desc: 'المسيرات بتوصل أسرع' },
    { key: 'plunder', name: 'الغنيمة', per: 0.025, desc: 'زيادة فوق الذهب اللي بتاخده من كل معركة' },
];
export const SKILL_CAP = 20;

export const ALLIANCES = [
    { id: 'A0', name: 'Red Lions', color: '#e0524f' },
    { id: 'A1', name: 'Blue Wolves', color: '#4f8be0' },
    { id: 'A2', name: 'Green Hawks', color: '#52b86a' },
];
const BOT_DEFS = [
    { id: 'B0', name: 'خالد', alliance: 'A0', x: 1330, y: 190, level: 4 },
    { id: 'B1', name: 'ليلى', alliance: 'A0', x: 1000, y: 120, level: 3 },
    { id: 'B2', name: 'عمر', alliance: 'A1', x: 1370, y: 560, level: 4 },
    { id: 'B3', name: 'سارة', alliance: 'A1', x: 1220, y: 850, level: 3 },
    { id: 'B4', name: 'يوسف', alliance: 'A2', x: 560, y: 150, level: 3 },
    { id: 'B5', name: 'نور', alliance: 'A2', x: 820, y: 880, level: 4 },
];
const PLAYER_POS = { x: 230, y: 760 };

function mulberry(a) {
    return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const fl = (n) => Math.floor(n + 1e-9);

export function createWorld(seed = 7) {
    const rnd = mulberry(seed);
    const s = {
        t: 0, nextId: 1, seed, gameSpeed: 1,
        gold: 1000, xp: 0, plevel: 1, points: 3,
        skills: { atk: 0, gold: 0, troops: 0, def: 0, speed: 0, plunder: 0 },
        alliance: null,
        cities: [], temples: [], marches: [], reports: [],
        bots: BOT_DEFS.map((b) => ({ id: b.id, name: b.name, alliance: b.alliance, gold: 0, next: 10 + rnd() * 30 })),
        stats: { wins: 0, losses: 0, captured: 0 },
    };
    const id = () => 'o' + s.nextId++;
    const placed = [];
    const add = (c) => { s.cities.push(c); placed.push(c); return c; };
    add({ id: 'player-1', x: PLAYER_POS.x, y: PLAYER_POS.y, level: 1, owner: 'player', troops: 300, name: 'قلعتك' });
    BOT_DEFS.forEach((b) => add({ id: 'city-' + b.id, x: b.x, y: b.y, level: b.level, owner: b.id, troops: 150 + b.level * 60, name: 'قلعة ' + b.name }));
    const maxD = Math.hypot(WORLD.w, WORLD.h) * 0.85;
    let tries = 0;
    let n = 0;
    while (n < 30 && tries < 5000) {
        tries++;
        const p = { x: 70 + rnd() * (WORLD.w - 140), y: 70 + rnd() * (WORLD.h - 140) };
        if (placed.some((q) => dist(p, q) < 115)) continue;
        const d = dist(p, PLAYER_POS);
        let lvl = 1 + Math.floor((d / maxD) * 24) + Math.round((rnd() - 0.5) * 4);
        lvl = Math.max(1, Math.min(25, lvl));
        if (d < 330) lvl = Math.min(lvl, 1 + Math.floor(rnd() * 3));
        add({ id: id(), x: p.x, y: p.y, level: lvl, owner: 'neutral', troops: 0, name: 'مدينة' });
        n++;
    }
    tries = 0; n = 0;
    const center = { x: WORLD.w / 2, y: WORLD.h / 2 };
    while (n < 24 && tries < 8000) {
        tries++;
        const p = { x: 80 + rnd() * (WORLD.w - 160), y: 80 + rnd() * (WORLD.h - 160) };
        if (placed.some((q) => dist(p, q) < 95)) continue;
        const near = 1 - Math.min(1, dist(p, center) / 800);
        const garrison = Math.round((3000 + near * 27000) / 100) * 100;
        const t = { id: id(), kind: 'temple', x: p.x, y: p.y, type: n % 8, garrison, owner: null, alliance: null, troops: 0, capturedAt: 0 };
        s.temples.push(t); placed.push(t);
        n++;
    }
    return s;
}

export const cityOf = (s, id) => s.cities.find((c) => c.id === id);
export const templeOf = (s, id) => s.temples.find((t) => t.id === id);
export const getTarget = (s, tg) => (tg.kind === 'city' ? cityOf(s, tg.id) : templeOf(s, tg.id));
export const botOf = (s, id) => s.bots.find((b) => b.id === id);
export const allianceOfOwner = (s, owner) => {
    if (owner === 'player') return s.alliance;
    const b = botOf(s, owner);
    return b ? b.alliance : null;
};
export const ownerName = (s, owner) => (owner === 'player' ? 'إنت' : owner === 'neutral' || !owner ? 'محايد' : (botOf(s, owner) || {}).name || '؟');
export const allianceInfo = (id) => ALLIANCES.find((a) => a.id === id);

export function templeCount(s, allianceId, type) {
    return s.temples.filter((t) => t.alliance === allianceId && t.type === type).length;
}
export function templeBuff(s, owner, key) {
    const al = allianceOfOwner(s, owner);
    if (!al) return 0;
    const type = TEMPLE_TYPES.findIndex((t) => t.key === key);
    if (type < 0) return 0;
    return STACK[Math.min(3, templeCount(s, al, type))];
}
export function skillBuff(s, owner, key) {
    if (owner !== 'player') return 0;
    const sk = SKILLS.find((x) => x.key === key);
    return sk ? s.skills[key] * sk.per : 0;
}
export const bonus = (s, owner, key) => templeBuff(s, owner, key) + skillBuff(s, owner, key);

export function prod(s, city) {
    const tb = LV.troops[city.level - 1], gb = LV.gold[city.level - 1];
    const tSkill = skillBuff(s, city.owner, 'troops'), tTemple = templeBuff(s, city.owner, 'troops');
    const gSkill = skillBuff(s, city.owner, 'gold'), gTemple = templeBuff(s, city.owner, 'gold');
    const troopsHr = tb * (1 + tSkill + tTemple), goldHr = gb * (1 + gSkill + gTemple);
    return { troopsBase: tb, goldBase: gb, tSkill: tb * tSkill, tTemple: tb * tTemple, gSkill: gb * gSkill, gTemple: gb * gTemple, troopsHr, goldHr };
}
export function totals(s) {
    let troopsHr = 0, goldHr = 0, troops = 0;
    for (const c of s.cities) if (c.owner === 'player') { const p = prod(s, c); troopsHr += p.troopsHr; goldHr += p.goldHr; troops += c.troops; }
    return { troopsHr, goldHr, troops };
}
export const marchSeconds = (s, owner) => MARCH_SECONDS / (1 + bonus(s, owner, 'speed'));
export const defMult = (s, defOwner, isCity, level) =>
    1 + (isCity ? defLevelBonus(level) : 0) + (defOwner && defOwner !== 'neutral' ? bonus(s, defOwner, 'def') : 0);

// Pure battle math. Winner loses the loser's effective force; of the fallen, 10% die and 90% come back.
export function battle(A, atkM, G, S, d) {
    const Ae = A * atkM, De = G + S * d;
    if (Ae > De) {
        const remaining = (Ae - De) / atkM;
        const fallen = A - remaining;
        const die = Math.round(fallen * 0.1);
        return { win: true, A, Ae, De, remaining: Math.max(1, Math.floor(remaining)), fallen: Math.round(fallen), die, back: Math.round(fallen) - die, G, S, d };
    }
    const die = Math.round(A * 0.1);
    return { win: false, A, Ae, De, remaining: 0, fallen: A, die, back: A - die, G, S, d };
}
export function defenseOf(s, target, kind) {
    if (kind === 'city') {
        const c = target;
        const G = LV.garrison[c.level - 1];
        const S = c.owner === 'neutral' ? 0 : c.troops;
        return { G, S: fl(S), d: defMult(s, c.owner, true, c.level), owner: c.owner };
    }
    return { G: target.garrison, S: fl(target.troops), d: defMult(s, target.owner, false, 0), owner: target.owner };
}
export function preview(s, owner, fromId, tg, pct, snapshotS) {
    const from = cityOf(s, fromId);
    const target = getTarget(s, tg);
    if (!from || !target) return null;
    const A = fl(from.troops * pct);
    const def = defenseOf(s, target, tg.kind);
    const S = snapshotS == null ? def.S : snapshotS;
    return { ...battle(A, 1 + bonus(s, owner, 'atk'), def.G, S, def.d), snapshot: snapshotS != null };
}

function pushReport(s, r) { s.repSeq = (s.repSeq || 0) + 1; s.reports.unshift({ t: s.t, seq: s.repSeq, ...r }); if (s.reports.length > 60) s.reports.length = 60; }
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const targetLabel = (s, tg, target) => (tg.kind === 'city' ? (target.owner === 'neutral' ? 'مدينة محايدة' : 'قلعة ' + ownerName(s, target.owner)) + ' ليفل ' + target.level : 'معبد ' + TEMPLE_TYPES[target.type].name);

export function startMarch(s, owner, fromId, tg, pct) {
    const from = cityOf(s, fromId);
    const target = getTarget(s, tg);
    if (!from || from.owner !== owner || !target) return { ok: false, error: 'القلعة مش موجودة' };
    if (tg.kind === 'city' && target.id === 'player-1' && owner !== 'player') return { ok: false, error: 'القلعة الأم محمية' };
    const transfer = target.owner === owner;
    if (transfer && (tg.kind !== 'city' || target.id === fromId)) return { ok: false, error: 'اختار قلعة تانية' };
    const al = allianceOfOwner(s, owner);
    if (!transfer && al && allianceOfOwner(s, target.owner) === al) return { ok: false, error: 'دي بتاعة حليفك' };
    if ((!transfer && s.marches.filter((m) => m.owner === owner && m.kind === 'attack').length >= MAX_MARCHES)) return { ok: false, error: 'وصلت أقصى عدد مسيرات (10)' };
    if (!transfer && tg.kind === 'temple') {
        if (!al) return { ok: false, error: 'لازم تنضم لتحالف الأول عشان تاخد معبد' };
        if (target.alliance !== al && templeCount(s, al, target.type) >= 3) return { ok: false, error: 'تحالفك ماسك تلات معابد من النوع ده' };
    }
    const troops = fl(from.troops * pct);
    if (troops < 1) return { ok: false, error: 'مفيش جنود كفاية' };
    from.troops -= troops;
    const m = { id: 'm' + s.nextId++, owner, from: fromId, target: tg, troops, depart: s.t, arrive: s.t + marchSeconds(s, owner), kind: transfer ? 'transfer' : 'attack', x0: from.x, y0: from.y, x1: target.x, y1: target.y };
    s.marches.push(m);
    return { ok: true, march: m };
}

// Survivors come back instantly: to the sending castle, or the nearest castle the owner still has.
function sendBack(s, owner, fromPos, toId, troops) {
    if (troops < 1) return;
    const to = owner === 'player' ? cityOf(s, 'player-1') : cityOf(s, toId);
    const home = to && to.owner === owner ? to : s.cities.filter((c) => c.owner === owner).sort((a, b) => dist(a, fromPos) - dist(b, fromPos))[0];
    if (home) home.troops += troops;
}

function xpGain(s, n) {
    s.xp += n;
    while (s.xp >= 100 * s.plevel) { s.xp -= 100 * s.plevel; s.plevel++; s.points++; pushReport(s, { kind: 'news', text: '★ وصلت ليفل ' + s.plevel + ' وخدت نقطة مهارة' }); }
}

function arrive(s, m) {
    if (m.kind === 'return') {
        const c = cityOf(s, m.toCity);
        if (c && c.owner === m.owner) c.troops += m.troops;
        return;
    }
    const target = getTarget(s, m.target);
    const tg = m.target;
    if (m.kind === 'transfer') {
        if (target.owner === m.owner) target.troops += m.troops; else sendBack(s, m.owner, { x: m.x1, y: m.y1 }, m.from, m.troops);
        return;
    }
    const attIsPlayer = m.owner === 'player';
    const label = targetLabel(s, tg, target);
    const fromPos = { x: m.x1, y: m.y1 };
    if (target.owner === m.owner) {
        target.troops += m.troops;
        return;
    }
    const def = defenseOf(s, target, tg.kind);
    const defOwner = target.owner;
    const r = battle(m.troops, 1 + bonus(s, m.owner, 'atk'), def.G, def.S, def.d);
    const aName = ownerName(s, m.owner);
    if (r.win) {
        const gold = r.De * (1 + bonus(s, m.owner, 'plunder'));
        if (m.owner === 'player') s.gold += gold; else { const b = botOf(s, m.owner); if (b) b.gold += gold; }
        if (tg.kind === 'city') {
            target.owner = m.owner; target.troops = r.remaining; target.name = m.owner === 'player' ? 'قلعتك' : 'قلعة ' + aName;
        } else {
            target.owner = m.owner; target.alliance = allianceOfOwner(s, m.owner); target.troops = r.remaining; target.capturedAt = s.t;
        }
        sendBack(s, m.owner, fromPos, m.from, r.back);
        if (attIsPlayer) {
            s.stats.wins++; s.stats.captured++;
            xpGain(s, 25 + (tg.kind === 'city' ? target.level * 15 : 150));
            pushReport(s, { kind: 'battle', win: true, text: '✔ احتليت ' + label, lines: ['بعت ' + fmt(r.A) + ' ضد دفاع ' + fmt(r.De), 'وقعوا من جيشك ' + fmt(r.fallen) + ': مات ' + fmt(r.die) + ' ورجع قلعتك الأم فوراً ' + fmt(r.back), 'بيحتلوا ' + (tg.kind === 'city' ? 'القلعة ' : 'المعبد ') + fmt(r.remaining), 'غنيمة +' + fmt(gold) + ' ذهب'] });
        } else if (defOwner === 'player') {
            pushReport(s, { kind: 'news', text: '⚠ ' + aName + ' خد ' + label + ' منك' });
        } else {
            pushReport(s, { kind: 'news', text: '⚑ ' + aName + ' احتل ' + label });
        }
    } else {
        // defender holds: garrison absorbs first, then stationed troops
        if (tg.kind === 'city' ? target.owner !== 'neutral' : target.owner) {
            const over = r.Ae - def.G;
            if (over > 0) target.troops = Math.max(0, target.troops - over / def.d);
        }
        sendBack(s, m.owner, fromPos, m.from, r.back);
        if (attIsPlayer) {
            s.stats.losses++;
            xpGain(s, 10);
            pushReport(s, { kind: 'battle', win: false, text: '✖ خسرت قدام ' + label, lines: ['بعت ' + fmt(r.A) + ' ضد دفاع ' + fmt(r.De), 'وقع كل الجيش: مات ' + fmt(r.die) + ' ورجع قلعتك الأم فوراً ' + fmt(r.back)] });
        }
    }
}

function botThink(s, bot) {
    const mine = s.cities.filter((c) => c.owner === bot.id);
    if (!mine.length) return;
    const up = mine.slice().sort((a, b) => a.level - b.level).find((c) => c.level < MAX_LEVEL && bot.gold >= LV.upgrade[c.level]);
    if (up) { bot.gold -= LV.upgrade[up.level]; up.level++; }
    if (s.marches.filter((m) => m.owner === bot.id && m.kind === 'attack').length >= 2) return;
    const from = mine.slice().sort((a, b) => b.troops - a.troops)[0];
    const avail = fl(from.troops * 0.8);
    if (avail < 20) return;
    const atkM = 1 + bonus(s, bot.id, 'atk');
    const targeted = new Set(s.marches.filter((m) => m.kind === 'attack').map((m) => m.target.id));
    let best = null, bestScore = -1;
    const consider = (kind, t) => {
        if (targeted.has(t.id) || t.owner === bot.id) return;
        if (kind === 'city' && t.owner !== 'neutral') return;
        if (kind === 'temple') {
            if (t.alliance === bot.alliance) return;
            if (templeCount(s, bot.alliance, t.type) >= 3) return;
        }
        const d = defenseOf(s, t, kind);
        const pool = d.G + d.S * d.d;
        if (avail * atkM < pool * 1.25) return;
        const score = (pool + 200) / (1 + dist(from, t) / 400);
        if (score > bestScore) { bestScore = score; best = { kind, id: t.id }; }
    };
    s.cities.forEach((c) => consider('city', c));
    s.temples.forEach((t) => consider('temple', t));
    if (best) startMarch(s, bot.id, from.id, best, 0.8);
}

export function tick(s, dtSim) {
    let left = dtSim;
    while (left > 1e-9) {
        const dt = Math.min(left, 1);
        left -= dt;
        s.t += dt;
        for (const c of s.cities) {
            if (c.owner === 'neutral') continue;
            const p = prod(s, c);
            c.troops += (p.troopsHr / 3600) * dt;
            if (c.owner === 'player') s.gold += (p.goldHr / 3600) * dt;
            else { const b = botOf(s, c.owner); if (b) b.gold += (p.goldHr / 3600) * dt; }
        }
        if (s.marches.length) {
            const due = s.marches.filter((m) => m.arrive <= s.t);
            if (due.length) {
                s.marches = s.marches.filter((m) => m.arrive > s.t);
                due.forEach((m) => arrive(s, m));
            }
        }
        for (const b of s.bots) {
            if (s.t >= b.next) { botThink(s, b); b.next = s.t + 20 + ((s.nextId * 7 + b.id.charCodeAt(1)) % 30); }
        }
    }
}

export function upgrade(s, cityId) {
    const c = cityOf(s, cityId);
    if (!c || c.owner !== 'player') return { ok: false, error: 'مش قلعتك' };
    if (c.level >= MAX_LEVEL) return { ok: false, error: 'أقصى ليفل' };
    const cost = LV.upgrade[c.level];
    if (s.gold < cost) return { ok: false, error: 'الذهب مش كفاية' };
    s.gold -= cost; c.level++;
    xpGain(s, 20 * c.level);
    return { ok: true };
}
export function spendSkill(s, key) {
    if (s.points < 1 || s.skills[key] >= SKILL_CAP) return false;
    s.points--; s.skills[key]++; return true;
}
export function joinAlliance(s, id) { s.alliance = id; s.temples.forEach((t) => { if (t.owner === 'player') t.alliance = id; }); }
export function leaveAlliance(s) { s.alliance = null; s.temples.forEach((t) => { if (t.owner === 'player') t.alliance = null; }); }
export function ownedCities(s) { return s.cities.filter((c) => c.owner === 'player'); }
