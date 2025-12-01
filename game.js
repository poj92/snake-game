const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');

const SCALE = 20; // size of each grid cell in pixels
const COLS = canvas.width / SCALE;
const ROWS = canvas.height / SCALE;

let snake;
let dir; // current direction {x, y}
let nextDir; // direction queued by user
let food;
let score;
let running = false;
let tickInterval = 120; // ms between ticks
let timer = null;

function reset() {
  const startX = Math.floor(COLS / 2);
  const startY = Math.floor(ROWS / 2);
  snake = [ { x: startX, y: startY }, { x: startX-1, y: startY }, { x: startX-2, y: startY } ];
  dir = { x: 1, y: 0 };
  nextDir = { ...dir };
  food = spawnFood();
  score = 0;
  scoreEl.textContent = score;
  statusEl.textContent = 'Press an arrow key (or WASD) to start';
  running = false;
  clearInterval(timer);
}

function start() {
  if (running) return;
  running = true;
  statusEl.textContent = 'Running — Space to pause';
  timer = setInterval(tick, tickInterval);
}

function pause() {
  running = false;
  clearInterval(timer);
  statusEl.textContent = 'Paused — Space to resume';
}

function togglePause() {
  if (running) pause(); else start();
}

function tick() {
  dir = nextDir; // commit queued direction
  const head = snake[0];
  const newHead = { x: (head.x + dir.x + COLS) % COLS, y: (head.y + dir.y + ROWS) % ROWS };

  if (hitsSelf(newHead)) {
    gameOver();
    return;
  }

  snake.unshift(newHead);

  if (newHead.x === food.x && newHead.y === food.y) {
    score += 1;
    scoreEl.textContent = score;
    food = spawnFood();
    // optional: speed up slightly every 5 points
    // if (score % 5 === 0) changeSpeed(Math.max(40, tickInterval - 8));
  } else {
    snake.pop();
  }

  draw();
}

function changeSpeed(newInterval) {
  tickInterval = newInterval;
  if (running) {
    clearInterval(timer);
    timer = setInterval(tick, tickInterval);
  }
}

function hitsSelf(pos) {
  return snake.some(segment => segment.x === pos.x && segment.y === pos.y);
}

function spawnFood() {
  const occupied = new Set(snake.map(s => `${s.x},${s.y}`));
  let x, y, key;
  do {
    x = Math.floor(Math.random() * COLS);
    y = Math.floor(Math.random() * ROWS);
    key = `${x},${y}`;
  } while (occupied.has(key));
  return { x, y };
}

function draw() {
  // background
  ctx.fillStyle = '#071024';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // food
  ctx.fillStyle = '#f2545b';
  ctx.fillRect(food.x * SCALE + 2, food.y * SCALE + 2, SCALE - 4, SCALE - 4);

  // snake
  for (let i = 0; i < snake.length; i++) {
    const s = snake[i];
    ctx.fillStyle = i === 0 ? '#8ae234' : '#58b368';
    ctx.fillRect(s.x * SCALE + 1, s.y * SCALE + 1, SCALE - 2, SCALE - 2);
  }
}

function gameOver() {
  pause();
  statusEl.textContent = `Game over — Score: ${score}. Click Restart to play again.`;
}

function handleKey(e) {
  const key = e.key;
  // map keys to directions
  const map = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    w: { x: 0, y: -1 },
    s: { x: 0, y: 1 },
    a: { x: -1, y: 0 },
    d: { x: 1, y: 0 },
  };

  if (key === ' ' || key === 'Spacebar') {
    e.preventDefault();
    togglePause();
    return;
  }

  const nd = map[key];
  if (!nd) return;

  // prevent 180-degree reverse
  if (nd.x === -dir.x && nd.y === -dir.y) return;

  nextDir = nd;

  // if not running, start on first directional input
  if (!running) start();
}

restartBtn.addEventListener('click', () => { reset(); start(); });
window.addEventListener('keydown', handleKey);

// initialize
reset();
draw();