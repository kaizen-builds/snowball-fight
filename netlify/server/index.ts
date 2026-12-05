import type { Context } from "@netlify/server";
import { gameRoute, normCode, roomCount } from "./lib/game.ts";
import { landingPage, joinPage, playPage, tvPage, tvPickPage, messagePage, FAVICON } from "./lib/pages.ts";
import { HttpError, b64url, json, clientIp, secHeaders } from "./lib/util.ts";

const csp = (nonce: string) =>
  `default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; script-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`;

function page(html: string, nonce: string, status = 200) {
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "content-security-policy": csp(nonce), ...secHeaders() } });
}

async function route(req: Request, context: Context): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
  const method = req.method === "HEAD" ? "GET" : req.method;
  const ip = clientIp(req, context);
  const nonce = b64url(16);
  let m: RegExpMatchArray | null;

  if (path === "/favicon.svg") return new Response(FAVICON, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" } });
  if (path === "/robots.txt") return new Response("User-agent: *\nDisallow: /play/\nDisallow: /tv/\nDisallow: /j/\n", { headers: { "content-type": "text/plain" } });
  if (path === "/api/health") return json({ ok: true, server: "netlify-server", games: roomCount() });

  const g = await gameRoute({ req, path, method, ip });
  if (g) return g;

  if (method === "GET" && path === "/") return page(landingPage(nonce), nonce);
  if (method === "GET" && path === "/join") {
    const c = normCode(url.searchParams.get("code") || "");
    if (!c) return page(messagePage(nonce, "That code doesn't look right", "A game code is 4 letters, like BKTW. Check the host's screen and try again."), nonce, 400);
    return new Response(null, { status: 303, headers: { location: "/j/" + c } });
  }
  if (method === "GET" && (m = path.match(/^\/j\/([A-Za-z]{4})$/))) return page(joinPage(nonce, m[1].toUpperCase()), nonce);
  if (method === "GET" && (m = path.match(/^\/play\/([A-Za-z0-9_-]{8,16})$/))) return page(playPage(nonce, m[1]), nonce);
  if (method === "GET" && path === "/tv") return page(tvPickPage(nonce), nonce);
  if (method === "GET" && (m = path.match(/^\/tv\/([A-Za-z0-9_-]{8,16})$/))) return page(tvPage(nonce, m[1]), nonce);

  if (path.startsWith("/api/")) throw new HttpError(404, "Not found.");
  return page(messagePage(nonce, "Nothing here", "This page doesn't exist. Start or join a game from the home page."), nonce, 404);
}

export default async (req: Request, context: Context): Promise<Response> => {
  try {
    return await route(req, context);
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.message }, e.status);
    console.error("snowball error", e);
    return json({ error: "Something went wrong on our side. Try again in a moment." }, 500);
  }
};
