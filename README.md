# Snake Game (Minimal JavaScript)

A minimal implementation of the classic Snake game using an HTML `<canvas>` and vanilla JavaScript.

Files:
- `index.html` — game UI and canvas
- `style.css` — simple styling
- `game.js` — game logic (movement, food, collision, scoring)

How to run:
- Open `index.html` in your browser (double-click or use `open index.html` on macOS).

Recommended (serve over a local server):
```bash
# using Python 3
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Controls:
- Arrow keys or WASD to move
- `Space` to pause/resume
- `Restart` button to restart the game

Notes & ideas to extend:
- Add walls that kill the snake instead of wrapping
- Increase speed over time
- Add obstacles, power-ups, or a high-score persistence using `localStorage`
- Add touch controls for mobile devices
