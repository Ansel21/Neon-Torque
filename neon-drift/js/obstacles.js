const obstacles = [];

function spawnObstacle(playerZ) {
  const [bodyColor, glowColor] =
    OBSTACLE_COLORS[Math.floor(Math.random() * OBSTACLE_COLORS.length)];

  const car = buildCar(bodyColor, glowColor);
  const laneX = (Math.random() - 0.5) * 6;

  car.position.set(laneX, 0, playerZ - 60 - Math.random() * 30);
  car.rotation.y = Math.PI; // face toward player
  car.userData.speed = 0.04 + Math.random() * 0.06;

  scene.add(car);
  obstacles.push(car);
}

function updateObstacles(dt, playerZ, roadSpeed, obstacleTimer, speed) {
  // Spawn logic
  const spawnInterval = Math.max(0.6, 2 - speed * 3);
  let newTimer = obstacleTimer + dt;

  if (newTimer > spawnInterval && obstacles.length < MAX_OBSTACLES) {
    spawnObstacle(playerZ);
    newTimer = 0;
  }

  // Move & prune
  for (let i = obstacles.length - 1; i >= 0; i--) {
    const obs = obstacles[i];
    obs.userData.wheels?.forEach(w => { w.rotation.x -= obs.userData.speed * 3; });
    obs.position.z += roadSpeed + obs.userData.speed;

    if (obs.position.z > playerZ + 15) {
      scene.remove(obs);
      obstacles.splice(i, 1);
    }
  }

  return newTimer;
}

function checkCollision(playerCar) {
  for (const obs of obstacles) {
    const dx = Math.abs(obs.position.x - playerCar.position.x);
    const dz = Math.abs(obs.position.z - playerCar.position.z);
    if (dx < 1.2 && dz < 2.5) return true;
  }
  return false;
}

function clearObstacles() {
  obstacles.forEach(o => scene.remove(o));
  obstacles.length = 0;
}
