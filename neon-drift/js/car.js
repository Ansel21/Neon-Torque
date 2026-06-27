/**
 * Builds a complete car mesh group.
 * @param {number} bodyColor  - Hex color for the car body
 * @param {number} glowColor  - Hex color for the neon underglow & accents
 * @returns {THREE.Group} Car group with userData.wheels[]
 */
function buildCar(bodyColor, glowColor) {
  const g = new THREE.Group();

  const bodyMat   = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.3, metalness: 0.8 });
  const glassMat  = new THREE.MeshStandardMaterial({ color: 0x88ddff, transparent: true, opacity: 0.5, roughness: 0.1 });
  const wheelMat  = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
  const rimMat    = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.9 });
  const accentMat = new THREE.MeshStandardMaterial({ color: glowColor, emissive: glowColor, emissiveIntensity: 2 });

  // Body
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 3.2), bodyMat);
  body.position.y = 0.4;
  g.add(body);

  // Cabin
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 1.6), bodyMat);
  cabin.position.set(0, 0.85, -0.1);
  g.add(cabin);

  // Windshield
  const windshield = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.45), glassMat);
  windshield.position.set(0, 0.9, 0.71);
  windshield.rotation.x = -0.3;
  g.add(windshield);

  // Neon underglow
  const underglow = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.04, 2.8), accentMat);
  underglow.position.y = 0.15;
  g.add(underglow);

  // Headlights
  [-0.55, 0.55].forEach(x => {
    const hl = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, 0.12, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffcc, emissiveIntensity: 3 })
    );
    hl.position.set(x, 0.42, 1.62);
    g.add(hl);

    const pl = new THREE.PointLight(0xffffcc, 2, 12);
    pl.position.set(x, 0.5, 2);
    g.add(pl);
  });

  // Taillights
  [-0.55, 0.55].forEach(x => {
    const tl = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.1, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xff1122, emissive: 0xff0011, emissiveIntensity: 3 })
    );
    tl.position.set(x, 0.42, -1.62);
    g.add(tl);
  });

  // Wheels
  const wheelPositions = [
    [-0.85, 0.22,  1.0],
    [ 0.85, 0.22,  1.0],
    [-0.85, 0.22, -1.0],
    [ 0.85, 0.22, -1.0],
  ];

  const wheels = [];
  wheelPositions.forEach(([wx, wy, wz]) => {
    const wg = new THREE.Group();

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 12), wheelMat);
    tire.rotation.z = Math.PI / 2;
    wg.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.2, 6), rimMat);
    rim.rotation.z = Math.PI / 2;
    wg.add(rim);

    wg.position.set(wx, wy, wz);
    g.add(wg);
    wheels.push(wg);
  });

  g.userData.wheels = wheels;
  return g;
}
