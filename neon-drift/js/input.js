const keys = {};
let boost = false;
let touchStartX = 0;

// ---- Keyboard ----
document.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'Space') boost = true;
});

document.addEventListener('keyup', e => {
  keys[e.code] = false;
  if (e.code === 'Space') boost = false;
});

// ---- Touch ----
document.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
});

/**
 * Process touch drag and update targetX.
 * Called from the game loop so it has access to the current playerX.
 */
function processTouchMove(playerX) {
  // Handled via event so we store the delta and let game.js apply it.
}

document.addEventListener('touchmove', e => {
  const dx = e.touches[0].clientX - touchStartX;
  // Expose for game loop to pick up
  input.touchDeltaX = dx;
});

/**
 * Shared input state accessed by the game loop.
 */
const input = {
  get left()  { return !!(keys['ArrowLeft']  || keys['KeyA']); },
  get right() { return !!(keys['ArrowRight'] || keys['KeyD']); },
  get boost() { return boost; },
  touchDeltaX: 0,
};
