# Sailing the Sea

A JavaScript sailing game.

## Play in your web browser

You need Python 3.7 or newer. Everything else is in this repository.

```sh
python3 play_local.py
```

Your browser opens the game. Press Ctrl+C in the terminal to stop it. The first run builds the browser version into `web/`. Later runs start straight away.

**Controls:** Arrow keys sail. M shows the map. R resets the ship. Avoid land, whirlpools and storms.

To build the browser version again, run `make web`. `make play` does the same as `play_local.py`. To use another port, add `--port 9000`.
