// ---- Renderer ----
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.getElementById('canvas-container').appendChild(renderer.domElement);

// ---- Scene ----
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03000f);
scene.fog = new THREE.Fog(0x03000f, 30, 120);

// ---- Camera ----
const camera = new THREE.PerspectiveCamera(
  65,
  window.innerWidth / window.innerHeight,
  0.1,
  200
);
camera.position.set(0, 5, 12);
camera.lookAt(0, 0, 0);

// ---- Lighting ----
scene.add(new THREE.AmbientLight(0x110022, 2));

const dirLight = new THREE.DirectionalLight(0xffffff, 0.4);
dirLight.position.set(0, 20, 10);
scene.add(dirLight);

// ---- Resize ----
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
