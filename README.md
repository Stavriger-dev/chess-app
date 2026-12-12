# chess-app

Face-to-face chess for one phone lying flat between two players.

## Running it

Serve the folder over HTTP — the evaluation bar runs Stockfish in a Web Worker,
which browsers won't start from a `file://` page. For example:

    python3 -m http.server 8000

then open http://localhost:8000. Any static host (GitHub Pages, Netlify, …) works;
no special headers are needed.

## Hints

During a game, the player to move can tap **Hint** to see Stockfish's best move as
a green arrow. It works with the evaluation bar off, and disappears once a move is
made. Tap again to hide it.

## Saved games

Every finished game (checkmate, draw, resignation, agreed draw) is saved on the
device, up to 200 games. **Menu → Saved games** shows them as cards with a mini
board of each game's current position and an × to remove one (with Undo). Open one
to step through
it move by move, with the evaluation bar and best-move arrow, or explore from any
position.

An unfinished game is saved automatically when you leave it: the ← button in each
player's corner (or Options → Main menu), New game, Restart position, Play from
Explorer, or Resume of another game. You can also save at any
time with **Options → Save game**. It shows in Saved games as
"Unfinished" with a **Resume** button; saving again, or finishing it later, updates
the same entry.

## Install and offline play

The site is a progressive web app. On Android (Chrome), **Menu → Install app** adds
it to the home screen; on iPhone/iPad, open it in Safari and use **Share → Add to
Home Screen**. It then opens full-screen and works without internet, engine
included.

`sw.js` caches every file. The page itself is fetched fresh whenever there is a
connection, so updates appear by themselves; when the engine, font or icons change,
bump `VERSION` in `sw.js` so installed copies download the new files.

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
