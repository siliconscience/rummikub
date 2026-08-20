const COLORS = ['red', 'red', 'orange', 'orange', 'green', 'green', 'black', 'black'];
const NUMBERS = Array.from({ length: 13 }, (_, i) => i + 1);
const LONG_PRESS_MS = 450;
const MOVE_THRESHOLD = 10;

function buildGrid() {
  const grid = document.getElementById('grid');

  NUMBERS.forEach((n) => {
    const header = document.createElement('div');
    header.className = 'header-cell';
    header.textContent = n;
    grid.appendChild(header);
  });

  COLORS.forEach((color) => {
    NUMBERS.forEach((n) => {
      const tile = document.createElement('div');
      tile.className = `tile ${color}`;
      tile.textContent = n;
      grid.appendChild(tile);
    });
  });
}

function attachPressHandlers(el, { onShortPress, onLongPress }) {
  let timer = null;
  let longPressFired = false;
  let startX = 0;
  let startY = 0;

  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  el.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    longPressFired = false;
    startX = e.clientX;
    startY = e.clientY;
    timer = setTimeout(() => {
      longPressFired = true;
      timer = null;
      onLongPress();
    }, LONG_PRESS_MS);
  });

  el.addEventListener('pointermove', (e) => {
    if (!timer) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > MOVE_THRESHOLD) clearTimer();
  });

  el.addEventListener('pointerup', () => {
    if (timer) {
      clearTimer();
      if (!longPressFired) onShortPress();
    }
    longPressFired = false;
  });

  el.addEventListener('pointerleave', clearTimer);
  el.addEventListener('pointercancel', () => {
    clearTimer();
    longPressFired = false;
  });
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

function attachHandlers() {
  document.querySelectorAll('.tile').forEach((tile) => {
    attachPressHandlers(tile, {
      onShortPress: () => tile.classList.toggle('large'),
      onLongPress: () => tile.classList.toggle('have'),
    });
  });

  const joker = document.getElementById('joker');
  joker.addEventListener('click', () => joker.classList.toggle('circled'));
}

buildGrid();
attachHandlers();
