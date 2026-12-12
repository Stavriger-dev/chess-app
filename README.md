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

## Evaluation bar

Turn it on with the round button beside each player's panel (next to the bar), or in **Settings → Evaluation bar**. It uses Stockfish 19 (lite,
single-threaded WASM build from [stockfish.js](https://github.com/nmrugg/stockfish.js)),
bundled in `engine/`. It works in games and in Explorer, where a green arrow also shows the engine's best move for the side to move.

## Licence note

The Sora font is bundled in `fonts/` under the SIL Open Font License (`fonts/OFL.txt`).

Stockfish is GPL-3.0 (see `engine/COPYING.txt`). Distributing this app with the
engine included means the app must be distributed under GPL-3.0-compatible terms.
