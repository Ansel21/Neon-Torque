const roadMat  = new THREE.MeshStandardMaterial({ color: 0x111118, roughness: 0.9 });
const lineMat  = new THREE.MeshStandardMaterial({ color: 0xffff00, emissive: 0xffff00, emissiveIntensity: 0.6 });
const edgeMat  = new THREE.MeshStandardMaterial({ color: 0xff2d6a, emissive: 0xff2d6a, emissiveIntensity: 1.2 });

const roadSegments = [];

function makeSegment(z) {
  const group = new THREE.Group();

  // Road surface
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(ROAD_WIDTH, SEGMENT_LEN),
    roadMat
  );
  road.rotation.x = -Math.PI / 2;
  group.add(road);

  // Centre dashes
  for (let i = -2; i <= 2; i++) {
    const dash = new THREE.Mesh(
      new THREE.PlaneGeometry(0.2, 2),
      lineMat
    );
    dash.rotation.x = -Math.PI / 2;
    dash.position.set(0, 0.01, i * 5);
    group.add(dash);
  }

  // Edge glow strips
  [-ROAD_WIDTH / 2, ROAD_WIDTH / 2].forEach(ex => {
    const edge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.15, SEGMENT_LEN),
      edgeMat
    );
    edge.rotation.x = -Math.PI / 2;
    edge.position.set(ex, 0.01, 0);
    group.add(edge);
  });

  group.position.z = z;
  scene.add(group);
  return group;
}

function initRoad() {
  for (let i = 0; i < NUM_SEGMENTS; i++) {
    roadSegments.push(makeSegment(-i * SEGMENT_LEN));
  }
}

function updateRoad(speed) {
  roadSegments.forEach(seg => {
    seg.position.z += speed;
    if (seg.position.z > 20) {
      seg.position.z -= NUM_SEGMENTS * SEGMENT_LEN;
    }
  });
}

initRoad();
