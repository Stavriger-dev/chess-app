# chess-app

Face-to-face chess for one phone lying flat between two players.

## Running it

Serve the folder over HTTP — the evaluation bar runs Stockfish in a Web Worker,
which browsers won't start from a `file://` page. For example:

    python3 -m http.server 8000

then open http://localhost:8000. Any static host (GitHub Pages, Netlify, …) works;
no special headers are needed.

## Sounds and haptics

Moves play short sounds made with Web Audio (move, capture, castle, promotion,
check, and a chime when the game ends), also when stepping forward in a replay.
They follow the phone's silent switch and can be turned off in Settings. Moves
also vibrate on Android; on iPhone a system haptic tick is attempted (iOS 18+),
which iOS may not allow — **Settings → Test vibration** checks it.

## Playing the computer

**Menu → Play the computer**: choose a level (Beginner, Casual, Club, Strong, Expert,
Master) and your colour (White, Black or Random). The computer is a second Stockfish
instance limited by its Skill Level and search depth; Master thinks 1.5 s a move at
full strength. You sit at the bottom (the board turns when you play Black). Undo
takes back your move and the computer's reply. Bot games are saved and resumed like
any other.

## Hints

During a game, the player to move can tap **Hint** to see Stockfish's best move as
a green arrow. It works with the evaluation bar off, and disappears once a move is
made. Tap again to hide it.

## Saved games

Every finished game (checkmate, draw, resignation, agreed draw) is saved on the
device, up to 200 games. **Menu → Saved games** shows them as cards with a mini
board of each game's current position and an × to remove one (with Undo). Open one to step
through
it move by move, with the evaluation bar and best-move arrow, or explore from any
position.

An unfinished game is saved automatically when you leave it: **Options → Save &
exit to menu**, New game, Restart position, Play from Explorer, or Resume of
another game. You can also save at any
time with **Options → Save game**. It shows in Saved games as
"Unfinished" with a **Resume** button; saving again, or finishing it later, updates
the same entry.

## Install and offline play

The site is a progressive web app. On Android (Chrome), **Menu → Install app** adds
it to the home screen; on iPhone/iPad, open it in Safari and use **Share → Add to
Home Screen**. It then opens full-screen and works without internet, engine
included.

`sw.js` caches every file. **On every release, change `RELEASE` in `sw.js`**: installed
copies check for updates when opened or brought back to the screen, and reload into
the new version at a quiet moment (just opened, or on the menu — never mid-game).
When the engine, font or icons change, also bump `VERSION` so they are downloaded
again.

## Evaluation bar

Turn it on with the round button beside each player's panel (next to the bar), or in **Settings → Evaluation bar**. It uses Stockfish 19 (lite,
single-threaded WASM build from [stockfish.js](https://github.com/nmrugg/stockfish.js)),
bundled in `engine/`. It works in games and in Explorer, where a green arrow also shows the engine's best move for the side to move.

## Licence

Face-to-face chess is free software: you can redistribute it and/or modify it
under the terms of the GNU General Public License, version 3 or (at your option)
any later version. It comes with no warranty. See [`LICENSE`](LICENSE).

Bundled third-party files:

- `engine/` — Stockfish 19 via [stockfish.js](https://github.com/nmrugg/stockfish.js),
  GPL-3.0 (`engine/COPYING.txt`).
- `fonts/` — Sora, SIL Open Font License 1.1 (`fonts/OFL.txt`).
