// ---- Player Car ----
const playerCar = buildCar(0x1133cc, 0x00cfff);
playerCar.position.set(0, 0, 2);
scene.add(playerCar);

// ---- Game State ----
let gameRunning  = false;
let score        = 0;
let bestScore    = 0;
let speed        = INITIAL_SPEED;
let playerX      = 0;
let targetX      = 0;
let obstacleTimer = 0;
let distance     = 0;

// ---- Start / End ----
function startGame() {
  gameRunning   = true;
  score         = 0;
  speed         = INITIAL_SPEED;
  distance      = 0;
  playerX       = 0;
  targetX       = 0;
  obstacleTimer = 0;

  playerCar.position.set(0, 0, 2);
  clearObstacles();
  hideOverlay();
}

function endGame() {
  gameRunning = false;
  if (score > bestScore) bestScore = score;
  showGameOver(score, bestScore);
}

ui.startBtn.addEventListener('click', startGame);

// ---- Animation Loop ----
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();

  if (!gameRunning) {
    renderer.render(scene, camera);
    return;
  }

  // Speed & distance
  const curSpeed = input.boost
    ? Math.min(speed * BOOST_FACTOR, MAX_SPEED)
    : speed;
  speed    = Math.min(speed + SPEED_RAMP, MAX_SPEED);
  distance += curSpeed;
  score    = Math.floor(distance * 5);

  updateHUD(score, curSpeed, MAX_SPEED);

  // Steering — keyboard
  if (input.left)  targetX = Math.max(-4, targetX - 0.08);
  if (input.right) targetX = Math.min( 4, targetX + 0.08);

  // Steering — touch
  if (input.touchDeltaX !== 0) {
    targetX = Math.max(-4, Math.min(4, playerX + input.touchDeltaX * 0.015));
    input.touchDeltaX = 0;
  }

  playerX += (targetX - playerX) * 0.12;
  playerCar.position.x += (playerX - playerCar.position.x) * 0.2;
  playerCar.rotation.z  = (targetX - playerX) * -0.08;

  // Wheel spin
  playerCar.userData.wheels.forEach(w => { w.rotation.x += curSpeed * 5; });

  // World scroll
  updateRoad(curSpeed);
  updatePoles(curSpeed);
  updateStars(curSpeed);

  // Obstacles
  obstacleTimer = updateObstacles(
    dt,
    playerCar.position.z,
    curSpeed,
    obstacleTimer,
    speed
  );

  // Camera follow
  camera.position.x += (playerCar.position.x * 0.3 - camera.position.x) * 0.08;
  camera.position.z  = playerCar.position.z + 12;
  camera.lookAt(playerCar.position.x * 0.2, 1.5, playerCar.position.z - 5);

  // Collision
  if (checkCollision(playerCar)) endGame();

  renderer.render(scene, camera);
}

showStartScreen();
animate();
