# Snowball Fight

A live snowball fight across everyone's phones, for after Christmas dinner.

- **Flick to throw.** Drag the snowball toward someone and let go: a dotted line shows who you're aiming at. Or just tap them.
- **Swipe to dodge.** You see the snowball leave the thrower and fly at you. When it gets close, swipe.
- **Rub off the ice.** Too slow? Your screen freezes over. Rub it clear to get back in.

On your own? Tap **Play now vs 3 snowmen** and you're in a fight in three seconds.

With friends, one person starts a game and gets a 4-letter code. Everyone joins on their phone. Put the game on a TV or laptop (`/tv`) to watch the snowballs fly across the room. Playing alone? Add snowman bots. Everyone has 3 lives. Each hit costs one and freezes your screen until you rub the ice off. Lose all three and you turn into a snowman. Last one standing wins, and there are awards at the end.

Built for **Netlify Unwrapped 2026, week 1 (games)** on **Netlify Server**.

## How it uses Netlify Server

The game needs one long-running server that every phone and the TV stay connected to, which is what Netlify Server is:

- **The server is the referee.** Every throw starts a timer on the server. If the target's swipe doesn't arrive before the snowball's deadline, it's a hit. The server decides, not anyone's phone, so nobody can cheat and every screen agrees.
- **Live to every screen.** Each phone and the TV holds a Server-Sent Events connection. Throws, hits, dodges, freezes and the round clock are pushed to everyone the moment they happen.
- **Bots run on the server.** Snowman bots throw and dodge on their own from server-side timers, so the game works with any number of people.
- **Game state lives in memory.** A round is a party, not a record, so rooms stay in the server's memory and are cleaned up when idle. No database, zero runtime dependencies.

## Safety

Names are plain text and rendered with `textContent`. Strict Content-Security-Policy with a per-request nonce. Each player gets a private token (only its hash is kept). Throw cooldowns, rate limits, blocking after repeated wrong codes, and a 16 KB body cap.

## Run it

```
npm run dev:local     # http://localhost:8888
npm test              # 4 phones + a TV, real flicks, swipes and rubs (Playwright)
npm run attack        # 24 abuse checks
node test/quick.mjs   # one tap into a fight vs snowmen, aim preview
```
