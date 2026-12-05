// End to end: a host, two friends, a snowman bot and a TV. Real flicks, swipes and rubs.
import { createRequire } from "node:module";
const require = createRequire("/opt/npm-tools/node_modules/");
const { chromium } = require("playwright");
const B = process.env.BASE || "http://localhost:8899";
const browser = await chromium.launch();
const errors = [];
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const mk = async (name, vp = { width: 390, height: 844 }) => {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, hasTouch: true });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (["error", "warning"].includes(m.type()) && !/409/.test(m.text())) errors.push(name + ": " + m.text()); });
  page.on("pageerror", (e) => errors.push(name + " PAGEERROR: " + e.message));
  return page;
};
const shot = (p, n, full = false) => p.screenshot({ path: "/tmp/sb/" + n + ".png", fullPage: full });

const host = await mk("Sam");
await host.goto(B + "/");
await shot(host, "landing", true);
await host.fill("#name", "Sam");
await host.click("#mkgo");
await host.waitForURL(/\/play\//);
await host.waitForFunction(() => S && S.phase === "lobby");
const code = await host.evaluate(() => S.code);
const id = await host.evaluate(() => S.id);
ok(/^[A-Z]{4}$/.test(code), "host gets a 4-letter code: " + code);
ok(await host.isDisabled("#start"), "can't start alone");

const tv = await mk("TV", { width: 1280, height: 720 });
await tv.goto(B + "/tv");
await tv.fill("#code", code);
await tv.click("button[type=submit]");
await tv.waitForURL(/\/tv\//);

const friends = [];
for (const n of ["Alex", "Mia"]) {
  const p = await mk(n);
  await p.goto(B + "/");
  await p.fill("#code", code.toLowerCase());
  await p.click("#join button[type=submit]");
  await p.waitForURL(/\/j\//);
  await p.fill("#name", n);
  await p.click("#go");
  await p.waitForURL(/\/play\//);
  await p.waitForFunction(() => S && S.players.length >= 2);
  friends.push(p);
}
const [tunde, mia] = friends;
await host.click("#bot");
await host.waitForFunction(() => S.players.length === 4);
ok(true, "two friends and a snowman bot are in");
await tv.waitForFunction(() => document.querySelectorAll(".pl").length === 4);
ok(true, "the TV shows all 4 players");
await shot(host, "lobby", true);
await shot(tv, "tv-lobby");
ok(await mia.isHidden("#startcard"), "only the host can start");

await host.click("#start");
await host.waitForFunction(() => S.phase === "play", null, { timeout: 8000 });
ok(true, "countdown then the round starts");
const ids = await host.evaluate(() => Object.fromEntries(S.players.map((p) => [p.name, p.id])));

// Sam flicks a snowball at Alex; Alex swipes it away.
const flick = async (page, targetName) => {
  const t = await page.locator(`.tg[data-id='${ids[targetName]}']`).boundingBox();
  const b = await page.locator("#ball").boundingBox();
  const sx = b.x + b.width / 2, sy = b.y + b.height / 2;
  await page.mouse.move(sx, sy);
  await page.mouse.down();
  const tx = t.x + t.width / 2, ty = t.y + t.height / 2;
  for (let i = 1; i <= 4; i++) await page.mouse.move(sx + ((tx - sx) * i) / 8, sy + ((ty - sy) * i) / 8);
  await page.mouse.up();
};
await flick(host, "Alex");
await tunde.waitForSelector("#inc:not([hidden])", { timeout: 3000 });
ok(true, "Alex's phone sees the snowball coming");
await tunde.waitForTimeout(250);
await shot(tunde, "incoming");
await tunde.mouse.move(120, 400); await tunde.mouse.down(); await tunde.mouse.move(200, 400); await tunde.mouse.move(300, 400); await tunde.mouse.up();
await tunde.waitForFunction((tid) => S.players.find((p) => p.id === tid).dodges === 1, ids.Alex, { timeout: 3000 });
ok(true, "Alex's swipe dodges it (+1)");

// Sam throws at Mia; Mia doesn't move and gets frozen.
await host.waitForTimeout(1000);
await host.click(`.tg[data-id='${ids.Mia}']`);
await mia.waitForSelector("#frost:not([hidden])", { timeout: 4000 });
ok(true, "Mia is too slow and her screen freezes");
await shot(mia, "frozen");
const hostScore = await host.evaluate((a) => S.players.find((p) => p.id === a).score, ids.Sam);
ok(hostScore >= 2, "Sam scores 2 for the hit");
// Mia can't throw while frozen
const r = await mia.evaluate((x) => fetch("/api/rooms/" + x.id + "/throw", { method: "POST", headers: { "content-type": "application/json", "x-pid": PID, "x-token": TOK }, body: JSON.stringify({ to: x.to }) }).then((r) => r.status), { id, to: ids.Sam });
ok(r === 409, "a frozen player can't throw");
await mia.waitForTimeout(1300);
for (let k = 0; k < 4; k++) { await mia.mouse.move(40, 150 + k * 150); await mia.mouse.down(); await mia.mouse.move(350, 200 + k * 150, { steps: 6 }); await mia.mouse.move(40, 250 + k * 150, { steps: 6 }); await mia.mouse.up(); }
await mia.waitForSelector("#frost", { state: "hidden", timeout: 5000 });
ok(true, "rubbing the ice thaws Mia");

// The bot fights back
await host.waitForFunction(() => S.players.some((p) => p.bot && p.hits + p.taken + p.dodges > 0) || S.players.filter((p) => !p.bot).some((p) => p.taken > 1), null, { timeout: 15000 }).catch(() => {});
const botActive = await host.evaluate(() => S.players.some((p) => p.bot && (p.hits + p.dodges + p.taken) > 0));
ok(botActive, "the snowman bot throws and dodges on its own");
await shot(tv, "tv-fight");
await shot(host, "phone-fight");

await host.waitForFunction(() => S.phase === "end", null, { timeout: 40000 });
ok(true, "round ends on the server's clock");
await host.waitForTimeout(600);
await shot(host, "results", true);
await shot(tv, "tv-results");
const ranking = await mia.evaluate(() => S.results.ranking.length);
ok(ranking === 4, "everyone gets a ranking");
ok(await mia.isHidden("#again"), "only the host can start another round");
await host.click("#again");
await mia.waitForFunction(() => S.phase === "countdown" || S.phase === "play");
ok(true, "Play again starts a fresh round for everyone");

ok(errors.length === 0, "no console errors" + (errors.length ? ": " + errors.slice(0, 5).join(" | ") : ""));
await browser.close();
