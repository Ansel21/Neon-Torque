// ---- Stars ----
const starGeo = new THREE.BufferGeometry();
const starPos = new Float32Array(STAR_COUNT * 3);

for (let i = 0; i < STAR_COUNT; i++) {
  starPos[i * 3]     = (Math.random() - 0.5) * 60;
  starPos[i * 3 + 1] = Math.random() * 30 + 2;
  starPos[i * 3 + 2] = Math.random() * -200;
}

starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(
  starGeo,
  new THREE.PointsMaterial({ color: 0xffffff, size: 0.12 })
);
scene.add(stars);

function updateStars(speed) {
  stars.position.z += speed * 0.3;
  if (stars.position.z > 20) stars.position.z = 0;
}

// ---- Roadside Poles ----
const poles = [];

function makePole(x, z, color) {
  const g = new THREE.Group();

  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 4, 6),
    new THREE.MeshStandardMaterial({ color: 0x222233 })
  );
  post.position.y = 2;
  g.add(post);

  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 8),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 2 })
  );
  orb.position.y = 4.2;
  g.add(orb);

  const light = new THREE.PointLight(color, 1.5, 14);
  light.position.set(0, 4.2, 0);
  g.add(light);

  g.position.set(x, 0, z);
  scene.add(g);
  poles.push(g);
}

function initPoles() {
  for (let i = 0; i < POLE_COUNT; i++) {
    makePole(-6.5, -i * POLE_SPACING, POLE_COLORS[i % 4]);
    makePole( 6.5, -i * POLE_SPACING, POLE_COLORS[(i + 2) % 4]);
  }
}

function updatePoles(speed) {
  poles.forEach(p => {
    p.position.z += speed;
    if (p.position.z > 10) {
      p.position.z -= POLE_COUNT * POLE_SPACING;
    }
  });
}

initPoles();
