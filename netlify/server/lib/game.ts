// The referee. Every throw, dodge, hit and freeze is decided here, on one long-running server,
// so all phones and the TV agree on what happened, and nobody can cheat from their browser.
import { randomInt } from "node:crypto";
import { publish, subscribe, listeners } from "./hub.ts";
import { allow, blocked, record } from "./limits.ts";
import { HttpError, b64url, sha, safeEqual, json, readJson } from "./util.ts";

const SEC = 1000;
export const FLIGHT = 1100; // ms a snowball spends in the air
export const WINDOW = 1100; // ms the target has to swipe after it lands
export const ROUND = Number(process.env.SB_ROUND_MS) || 90 * SEC;
export const COUNTDOWN = 3 * SEC;
export const COOLDOWN = 1300; // ms between your throws
export const MIN_FROZEN = 1200; // you can't rub the frost off faster than this
export const MAX_FROZEN = 5000; // the frost melts by itself after this
export const MAX_PLAYERS = 12;
export const MAX_BOTS = 4;
export const LIVES = 3;

const COLORS = ["#E8433A", "#2E8BFF", "#FFB020", "#19B37B", "#A65BFF", "#FF6FA8", "#13B5C8", "#F97316", "#6B7DFF", "#84CC16", "#E11D48", "#0EA5E9"];
const BOT_NAMES = ["Frosty", "Sleet", "Flurry", "Biscuit", "Pebble", "Icicle"];
const CODE_CH = "BCDFGHJKLMNPQRSTVWXZ"; // consonants only: no accidental words, no 0/O or 1/I

type Player = {
  id: string; name: string; color: string; bot: boolean; tokenHash: string;
  score: number; hits: number; dodges: number; taken: number; throws: number;
  lives: number; outAt: number; // 0 while still in the fight
  frozenAt: number; // 0 when not frozen
  lastThrow: number; joinedAt: number;
};
type Ball = { id: string; from: string; to: string; at: number; land: number; deadline: number; done: boolean };
type Room = {
  id: string; code: string; hostId: string; players: Player[]; balls: Map<string, Ball>;
  phase: "lobby" | "countdown" | "play" | "end"; startsAt: number; endsAt: number; round: number;
  timers: Set<ReturnType<typeof setTimeout>>; lastActive: number; createdAt: number; results?: any;
};

const rooms = new Map<string, Room>();
const byCode = new Map<string, string>();

function later(r: Room, ms: number, fn: () => void) {
  const t = setTimeout(() => {
    r.timers.delete(t);
    try { fn(); } catch (e) { console.error("timer", e); }
  }, ms);
  r.timers.add(t);
}

// Rooms live in memory: a game is a party, not a record to keep. Idle rooms are cleaned up.
setInterval(() => {
  const cut = Date.now() - 2 * 3600 * SEC;
  for (const r of rooms.values()) if (r.lastActive < cut) {
    r.timers.forEach(clearTimeout);
    rooms.delete(r.id);
    byCode.delete(r.code);
  }
}, 600 * SEC).unref?.();

export const roomCount = () => rooms.size;

function newCode(): string {
  for (let i = 0; i < 50; i++) {
    let c = "";
    for (let k = 0; k < 4; k++) c += CODE_CH[randomInt(CODE_CH.length)];
    if (!byCode.has(c)) return c;
  }
  throw new HttpError(503, "Too many games right now. Try again in a minute.");
}

export function normCode(s: string): string | null {
  const c = String(s || "").toUpperCase().replace(/[^A-Z]/g, "");
  if (c.length !== 4) return null;
  for (const ch of c) if (!CODE_CH.includes(ch)) return null;
  return c;
}

const INVISIBLE = /[\u0000-\u001F\u007F-\u009F​-‏‪-‮⁠-⁩﻿]/g;
const LINKISH = /(https?:\/\/|www\.|\.(com|net|org|io|app|xyz|ru|ly|me)\b)/i;
function cleanName(v: unknown): string {
  if (typeof v !== "string") throw new HttpError(400, "Add your name.");
  const s = v.normalize("NFC").replace(INVISIBLE, "").replace(/\s+/g, " ").trim();
  if (!s) throw new HttpError(400, "Add your name.");
  if ([...s].length > 16) throw new HttpError(400, "Keep your name under 16 characters.");
  if (LINKISH.test(s)) throw new HttpError(400, "Names can't be web addresses.");
  return s;
}

function addPlayer(r: Room, name: string, bot = false) {
  if (r.players.length >= MAX_PLAYERS) throw new HttpError(409, "This game is full (" + MAX_PLAYERS + " players).");
  if (r.players.some((p) => p.name.toLowerCase() === name.toLowerCase())) throw new HttpError(409, "Someone here already uses that name. Add an initial.");
  const used = new Set(r.players.map((p) => p.color));
  const color = COLORS.find((c) => !used.has(c)) || COLORS[r.players.length % COLORS.length];
  const token = b64url(24);
  const p: Player = { id: b64url(8), name, color, bot, tokenHash: sha(token), lives: LIVES, outAt: 0, score: 0, hits: 0, dodges: 0, taken: 0, throws: 0, frozenAt: 0, lastThrow: 0, joinedAt: Date.now() };
  r.players.push(p);
  return { p, token };
}

const pub = (p: Player) => ({ id: p.id, name: p.name, color: p.color, bot: p.bot, score: p.score, hits: p.hits, dodges: p.dodges, taken: p.taken, frozen: !!p.frozenAt, lives: p.lives, out: !!p.outAt });

function view(r: Room) {
  return {
    id: r.id, code: r.code, hostId: r.hostId, phase: r.phase, startsAt: r.startsAt, endsAt: r.endsAt, round: r.round,
    now: Date.now(), players: r.players.map(pub), results: r.results || null,
    flight: FLIGHT, window: WINDOW, cooldown: COOLDOWN,
    balls: [...r.balls.values()].filter((b) => !b.done).map((b) => ({ id: b.id, from: b.from, to: b.to, land: b.land, deadline: b.deadline })),
  };
}

const send = (r: Room, ev: string, data: unknown) => publish("r:" + r.id, ev, data);
const sendState = (r: Room) => send(r, "state", view(r));

function me(r: Room, req: Request): Player {
  const pid = req.headers.get("x-pid") || "";
  const t = req.headers.get("x-token") || "";
  const p = r.players.find((x) => x.id === pid && !x.bot);
  if (!p || t.length < 10 || t.length > 100 || !safeEqual(sha(t), p.tokenHash)) throw new HttpError(403, "Join the game from your own phone first.");
  return p;
}

/* ---------------- the rules ---------------- */

function throwBall(r: Room, from: Player, to: Player): Ball {
  const now = Date.now();
  if (r.phase !== "play") throw new HttpError(409, "Wait for the round to start.");
  if (from.id === to.id) throw new HttpError(400, "You can't hit yourself. Well, you can, but not here.");
  if (from.outAt) throw new HttpError(409, "You're out this round. Watch the rest!");
  if (to.outAt) throw new HttpError(409, to.name + " is already out.");
  if (from.frozenAt) throw new HttpError(409, "You're frozen! Rub the frost off first.");
  if (now - from.lastThrow < COOLDOWN) throw new HttpError(429, "Making a new snowball…");
  if (to.frozenAt) throw new HttpError(409, to.name + " is already frozen. Pick someone else.");
  const incoming = [...r.balls.values()].filter((b) => !b.done && b.to === to.id).length;
  // One snowball at a time per person, so you can actually see it coming.
  if (incoming >= 1) throw new HttpError(409, to.name + " already has a snowball on the way.");
  from.lastThrow = now;
  from.throws++;
  const b: Ball = { id: b64url(6), from: from.id, to: to.id, at: now, land: now + FLIGHT, deadline: now + FLIGHT + WINDOW, done: false };
  r.balls.set(b.id, b);
  r.lastActive = now;
  send(r, "throw", { id: b.id, from: from.id, to: to.id, land: b.land, deadline: b.deadline, now });
  // If no swipe arrives in time, it's a hit. The server's clock decides, not anyone's phone.
  later(r, b.deadline - now + 60, () => resolve(r, b, false));
  if (to.bot) botDodge(r, b, to);
  return b;
}

function resolve(r: Room, b: Ball, dodged: boolean) {
  if (b.done) return;
  b.done = true;
  r.balls.delete(b.id);
  const from = r.players.find((p) => p.id === b.from);
  const to = r.players.find((p) => p.id === b.to);
  if (!from || !to || r.phase !== "play") return;
  if (dodged) {
    to.dodges++;
    to.score += 1;
    send(r, "dodge", { id: b.id, from: from.id, to: to.id });
  } else if (to.frozenAt) {
    send(r, "miss", { id: b.id, from: from.id, to: to.id });
  } else {
    from.hits++;
    from.score += 2;
    to.taken++;
    to.lives = Math.max(0, to.lives - 1);
    if (to.lives === 0) {
      // Out of lives: they become a snowman and watch. Last one standing wins.
      to.outAt = Date.now();
      to.frozenAt = 0;
      send(r, "hit", { id: b.id, from: from.id, to: to.id, out: true });
      send(r, "out", { id: to.id, by: from.id });
      const alive = r.players.filter((p) => !p.outAt);
      if (alive.length <= 1) {
        const round = r.round;
        later(r, 1400, () => { if (r.round === round && r.phase === "play") finish(r); });
      }
      sendState(r);
      return;
    }
    to.frozenAt = Date.now();
    // Any other snowball already flying at a frozen player just bounces off.
    for (const o of r.balls.values()) if (o.to === to.id && !o.done) later(r, 0, () => resolve(r, o, false));
    send(r, "hit", { id: b.id, from: from.id, to: to.id });
    const at = to.frozenAt;
    later(r, MAX_FROZEN, () => { if (to.frozenAt === at) thaw(r, to); });
    if (to.bot) later(r, MIN_FROZEN + 400 + randomInt(1200), () => { if (to.frozenAt === at) thaw(r, to); });
  }
  sendState(r);
}

function thaw(r: Room, p: Player) {
  if (!p.frozenAt || p.outAt) return;
  p.frozenAt = 0;
  send(r, "thaw", { id: p.id });
  sendState(r);
}

/* ---------------- snowman bots: so you can play even on your own ---------------- */

function botDodge(r: Room, b: Ball, bot: Player) {
  // Bots are good, not perfect: about half the time they're too slow.
  if (randomInt(100) < 42) later(r, FLIGHT + 250 + randomInt(700), () => { if (!b.done && !bot.frozenAt) resolve(r, b, true); });
}

function botLoop(r: Room, bot: Player, round: number) {
  later(r, 2600 + randomInt(3200), () => {
    if (r.phase !== "play" || r.round !== round || !r.players.includes(bot) || bot.outAt) return;
    if (!bot.frozenAt && Date.now() - bot.lastThrow >= COOLDOWN) {
      // Bots like to aim at people more than at other bots.
      const pool = r.players.filter((p) => p.id !== bot.id && !p.frozenAt && !p.outAt);
      const humans = pool.filter((p) => !p.bot);
      const odds = r.players.filter((p) => !p.bot).length === 1 ? 45 : 70;
      const list = humans.length && randomInt(100) < odds ? humans : pool;
      if (list.length) {
        try { throwBall(r, bot, list[randomInt(list.length)]); } catch {}
      }
    }
    botLoop(r, bot, round);
  });
}

/* ---------------- rounds ---------------- */

function start(r: Room) {
  const now = Date.now();
  r.timers.forEach(clearTimeout);
  r.timers.clear();
  r.balls.clear();
  r.round++;
  r.results = undefined;
  for (const p of r.players) Object.assign(p, { score: 0, hits: 0, dodges: 0, taken: 0, throws: 0, frozenAt: 0, lastThrow: 0, lives: LIVES, outAt: 0 });
  r.phase = "countdown";
  r.startsAt = now + COUNTDOWN;
  r.endsAt = r.startsAt + ROUND;
  sendState(r);
  const round = r.round;
  later(r, COUNTDOWN, () => {
    if (r.round !== round) return;
    r.phase = "play";
    sendState(r);
    r.players.filter((p) => p.bot).forEach((b) => botLoop(r, b, round));
  });
  later(r, COUNTDOWN + ROUND, () => {
    if (r.round !== round) return;
    finish(r);
  });
}

function finish(r: Room) {
  r.phase = "end";
  for (const b of r.balls.values()) b.done = true;
  r.balls.clear();
  r.players.forEach((p) => (p.frozenAt = 0));
  // Still standing beats knocked out; among the knocked out, lasting longer is better.
  const ranked = [...r.players].sort((a, b) => (a.outAt ? 1 : 0) - (b.outAt ? 1 : 0) || (b.outAt || 0) - (a.outAt || 0) || b.lives - a.lives || b.score - a.score || b.hits - a.hits);
  const best = (k: keyof Player, min = 1) => {
    const top = [...r.players].sort((a, b) => (b[k] as number) - (a[k] as number))[0];
    return top && (top[k] as number) >= min ? { id: top.id, n: top[k] } : null;
  };
  r.results = {
    ranking: ranked.map((p) => p.id),
    awards: {
      sharpshooter: best("hits"),
      untouchable: best("dodges"),
      snowman: best("taken"),
    },
  };
  send(r, "end", r.results);
  sendState(r);
}

/* ---------------- http ---------------- */

type Ctx = { req: Request; path: string; method: string; ip: string };
const ROOM = "([A-Za-z0-9_-]{8,16})";

export async function gameRoute({ req, path, method, ip }: Ctx): Promise<Response | null> {
  let m: RegExpMatchArray | null;

  if (method === "POST" && path === "/api/rooms") {
    if (!allow("mk:" + ip, 20, 3600 * SEC)) throw new HttpError(429, "That's a lot of games. Try again in a little while.");
    if (rooms.size > 2000) throw new HttpError(503, "Too many games right now. Try again in a minute.");
    const body = await readJson(req);
    const name = cleanName(body.name);
    const r: Room = { id: b64url(9), code: newCode(), hostId: "", players: [], balls: new Map(), phase: "lobby", startsAt: 0, endsAt: 0, round: 0, timers: new Set(), lastActive: Date.now(), createdAt: Date.now() };
    const { p, token } = addPlayer(r, name);
    r.hostId = p.id;
    const bots = Math.min(MAX_BOTS, Math.max(0, Number(body.bots) | 0));
    for (let i = 0; i < bots; i++) addPlayer(r, BOT_NAMES[i], true);
    rooms.set(r.id, r);
    byCode.set(r.code, r.id);
    return json({ id: r.id, code: r.code, pid: p.id, token }, 201);
  }

  if (method === "POST" && path === "/api/join") {
    if (blocked("bad:" + ip, 15, 600 * SEC) || !allow("join:" + ip, 60, 3600 * SEC)) throw new HttpError(429, "Too many tries. Wait a few minutes.");
    const raw = await readJson(req);
    const code = normCode(raw.code);
    const r = code ? rooms.get(byCode.get(code) || "") : undefined;
    if (!r) {
      record("bad:" + ip);
      throw new HttpError(404, "No game with that code. Check the 4 letters on the host's screen.");
    }
    const { p, token } = addPlayer(r, cleanName(raw.name));
    r.lastActive = Date.now();
    send(r, "joined", { id: p.id, name: p.name });
    sendState(r);
    return json({ id: r.id, pid: p.id, token }, 201);
  }

  if (method === "GET" && (m = path.match(/^\/api\/code\/([A-Za-z]{4})$/))) {
    if (blocked("bad:" + ip, 15, 600 * SEC)) throw new HttpError(429, "Too many tries. Wait a few minutes.");
    const code = normCode(m[1]);
    const r = code ? rooms.get(byCode.get(code) || "") : undefined;
    if (!r) {
      record("bad:" + ip);
      throw new HttpError(404, "No game with that code.");
    }
    return json({ ok: true, id: r.id, players: r.players.length, phase: r.phase });
  }

  if (!(m = path.match(new RegExp("^/api/rooms/" + ROOM + "/(events|start|throw|dodge|thaw|bot|kick)$")))) return null;
  const r = rooms.get(m[1]);
  if (!r) throw new HttpError(404, "This game has ended. Start a new one.");
  const action = m[2];

  if (action === "events" && method === "GET") {
    if (!allow("ev:" + ip, 120, 600 * SEC)) throw new HttpError(429, "Too many connections.");
    if (listeners("r:" + r.id) > 60) throw new HttpError(429, "Too many screens on this game.");
    return subscribe("r:" + r.id, req, { event: "state", data: view(r) });
  }
  if (method !== "POST") throw new HttpError(405, "Not allowed.");
  const p = me(r, req);
  r.lastActive = Date.now();

  if (action === "start") {
    if (p.id !== r.hostId) throw new HttpError(403, "Only the host can start the round.");
    if (r.phase === "countdown" || r.phase === "play") throw new HttpError(409, "A round is already on.");
    if (r.players.length < 2) throw new HttpError(409, "You need at least 2 players. Invite someone or add a snowman bot.");
    start(r);
    return json({ ok: true });
  }
  if (action === "bot") {
    if (p.id !== r.hostId) throw new HttpError(403, "Only the host can add bots.");
    if (r.phase === "countdown" || r.phase === "play") throw new HttpError(409, "Add bots between rounds.");
    if (r.players.filter((x) => x.bot).length >= MAX_BOTS) throw new HttpError(409, "That's enough snowmen.");
    const name = BOT_NAMES.find((n) => !r.players.some((x) => x.name === n)) || "Snowy";
    addPlayer(r, name, true);
    sendState(r);
    return json({ ok: true });
  }
  if (action === "kick") {
    if (p.id !== r.hostId) throw new HttpError(403, "Only the host can remove players.");
    if (r.phase === "countdown" || r.phase === "play") throw new HttpError(409, "Remove players between rounds.");
    const kid = (await readJson(req)).id;
    const t = r.players.find((x) => x.id === kid && x.id !== r.hostId);
    if (!t) throw new HttpError(404, "That player isn't here.");
    r.players = r.players.filter((x) => x !== t);
    send(r, "kicked", { id: t.id });
    sendState(r);
    return json({ ok: true });
  }
  if (action === "throw") {
    if (!allow("throw:" + p.id, 120, 60 * SEC)) throw new HttpError(429, "Your arm needs a rest.");
    const tid = (await readJson(req)).to;
    const to = r.players.find((x) => x.id === tid);
    if (!to) throw new HttpError(404, "That player isn't in the game.");
    const b = throwBall(r, p, to);
    return json({ id: b.id, land: b.land });
  }
  if (action === "dodge") {
    if (!allow("dodge:" + p.id, 240, 60 * SEC)) throw new HttpError(429, "Slow down.");
    const now = Date.now();
    const id = (await readJson(req)).id;
    const b = r.balls.get(id);
    // A dodge only counts for a snowball aimed at you, once you could see it coming, and before it's too late.
    if (!b || b.done || b.to !== p.id) return json({ ok: false, why: "gone" });
    if (p.frozenAt) return json({ ok: false, why: "frozen" });
    if (now < b.at + 350) return json({ ok: false, why: "early" });
    if (now > b.deadline + 150) return json({ ok: false, why: "late" });
    resolve(r, b, true);
    return json({ ok: true });
  }
  if (action === "thaw") {
    if (!p.frozenAt) return json({ ok: true });
    if (Date.now() - p.frozenAt < MIN_FROZEN) throw new HttpError(409, "Keep rubbing!");
    thaw(r, p);
    return json({ ok: true });
  }
  return null;
}
