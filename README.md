# chess-app

Face-to-face chess for one phone lying flat between two players.

## Running it

Serve the folder over HTTP — the evaluation bar runs Stockfish in a Web Worker,
which browsers won't start from a `file://` page. For example:

    python3 -m http.server 8000

then open http://localhost:8000. Any static host (GitHub Pages, Netlify, …) works;
no special headers are needed.

## Evaluation bar

Turn it on in **Settings → Evaluation bar**. It uses Stockfish 19 (lite,
single-threaded WASM build from [stockfish.js](https://github.com/nmrugg/stockfish.js)),
bundled in `engine/`. It works in games and in Explorer.

## Licence note

Stockfish is GPL-3.0 (see `engine/COPYING.txt`). Distributing this app with the
engine included means the app must be distributed under GPL-3.0-compatible terms.
