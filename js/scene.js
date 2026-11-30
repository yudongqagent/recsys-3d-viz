// Three.js pipeline scene. Loads Blender GLB models when present, falls back to
// procedural geometry so the page works even without the model files.
// Nodes are clickable (raycast) and the trace animation moves one glowing
// request through the whole pipeline, pausing at each stage.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export const STAGES = [
  { key: "ingest", name: "Ingestion", color: 0x38bdf8, x: -10, blurb: "Clicks, views & ratings stream in" },
  { key: "features", name: "Feature Store", color: 0xa78bfa, x: -6, blurb: "User & item features, embeddings" },
  { key: "candidates", name: "Candidate Gen", color: 0x34d399, x: -2, blurb: "Retrieval: 1000s -> shortlist" },
  { key: "ranking", name: "Ranking", color: 0xfbbf24, x: 2, blurb: "Learned ranker scores each item" },
  { key: "rerank", name: "Re-ranking", color: 0xf472b6, x: 6, blurb: "Diversity, freshness & policy rules" },
  { key: "serving", name: "Serving", color: 0xfb7185, x: 10, blurb: "API response + logging & feedback" },
];

function labelSprite(text, color) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(7,11,24,0.85)"; g.beginPath(); g.roundRect(6, 18, 500, 92, 18); g.fill();
  g.strokeStyle = color; g.lineWidth = 4; g.stroke();
  g.fillStyle = "#e8ecf7"; g.font = "bold 44px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 256, 66);
  const tex = new THREE.CanvasTexture(c);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(4.4, 1.1, 1);
  return sp;
}

function fallbackModel(stage) {
  const grp = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: stage.color, metalness: 0.35, roughness: 0.4, emissive: stage.color, emissiveIntensity: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a2242, metalness: 0.5, roughness: 0.5 });
  const add = (geo, y = 0, m = mat) => { const mesh = new THREE.Mesh(geo, m); mesh.position.y = y; grp.add(mesh); return mesh; };
  if (stage.key === "ingest") { add(new THREE.ConeGeometry(0.9, 1.4, 24), 0.6).rotation.x = Math.PI; add(new THREE.TorusGeometry(0.9, 0.12, 12, 32), 1.4); }
  else if (stage.key === "features") { add(new THREE.CylinderGeometry(0.85, 0.85, 0.5, 24), -0.5, dark); add(new THREE.CylinderGeometry(0.85, 0.85, 0.5, 24), 0.1); add(new THREE.CylinderGeometry(0.85, 0.85, 0.5, 24), 0.7); }
  else if (stage.key === "candidates") { add(new THREE.ConeGeometry(1.0, 1.2, 24), 0.4).rotation.x = Math.PI; add(new THREE.SphereGeometry(0.28, 16, 16), 1.4); }
  else if (stage.key === "ranking") { [0.5, 0.9, 1.3, 1.7].forEach((h, i) => { const b = add(new THREE.BoxGeometry(0.45, h, 0.45), h / 2 - 0.8); b.position.x = -0.75 + i * 0.5; }); }
  else if (stage.key === "rerank") { add(new THREE.TorusGeometry(0.85, 0.14, 12, 32), 0.6).rotation.x = Math.PI / 2; add(new THREE.CylinderGeometry(0.7, 0.7, 0.18, 24), 0.6, dark); add(new THREE.ConeGeometry(0.55, 0.9, 24), -0.5).rotation.x = Math.PI; }
  else { add(new THREE.BoxGeometry(1.5, 1.8, 0.9), 0); [-0.5, 0, 0.5].forEach((y) => add(new THREE.BoxGeometry(1.1, 0.22, 0.1), y, dark).position.z = 0.48); add(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 8), 1.3); }
  grp.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.stageKey = stage.key; } });
  return grp;
}

export function createPipelineScene(container, callbacks = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070b18);
  scene.fog = new THREE.Fog(0x070b18, 22, 46);
  const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 200);
  camera.position.set(0, 7.5, 17);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.target.set(0, 0.6, 0); controls.maxPolarAngle = Math.PI * 0.55; controls.minDistance = 6; controls.maxDistance = 34;

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(6, 12, 8); scene.add(key);
  const fill = new THREE.PointLight(0x38bdf8, 30, 40); fill.position.set(-10, 5, 4); scene.add(fill);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({ color: 0x0d1330, roughness: 0.9 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1.6; scene.add(ground);
  scene.add(new THREE.GridHelper(60, 60, 0x232c4d, 0x16203f));

  const nodeGroups = {}; const nodeMeshes = [];
  const loader = new GLTFLoader();
  for (const stage of STAGES) {
    const grp = new THREE.Group(); grp.position.set(stage.x, 0, 0);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.5, 0.25, 32), new THREE.MeshStandardMaterial({ color: 0x121830, metalness: 0.4, roughness: 0.5 }));
    base.position.y = -1.35; grp.add(base);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.05, 10, 48), new THREE.MeshStandardMaterial({ color: stage.color, emissive: stage.color, emissiveIntensity: 0.9 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = -1.2; grp.add(ring);
    const label = labelSprite(stage.name, "#" + stage.color.toString(16).padStart(6, "0")); label.position.y = 2.9; grp.add(label);
    const model = fallbackModel(stage); grp.add(model);
    grp.userData.stageKey = stage.key;
    loader.load(`assets/models/${stage.key}.glb`, (gltf) => {
      const m = gltf.scene; m.scale.setScalar(1.1);
      m.traverse((o) => { if (o.isMesh) o.userData.stageKey = stage.key; });
      grp.remove(model); grp.add(m);
    }, undefined, () => { /* keep procedural fallback */ });
    scene.add(grp); nodeGroups[stage.key] = grp;
    grp.traverse((o) => { if (o.isMesh) nodeMeshes.push(o); });
  }

  // Flow tubes + particles
  const curves = [];
  for (let i = 0; i < STAGES.length - 1; i++) {
    const a = new THREE.Vector3(STAGES[i].x, 0, 0), b = new THREE.Vector3(STAGES[i + 1].x, 0, 0);
    const mid = a.clone().lerp(b, 0.5); mid.y = 1.1; mid.z = 0.6;
    const curve = new THREE.CatmullRomCurve3([a, mid, b]); curves.push(curve);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.09, 8), new THREE.MeshStandardMaterial({ color: 0x2a3560, transparent: true, opacity: 0.7, emissive: 0x38bdf8, emissiveIntensity: 0.15 }));
    scene.add(tube);
  }
  const particleCount = 160;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(particleCount * 3);
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.22, transparent: true, opacity: 0.95 }));
  scene.add(particles);
  const pState = Array.from({ length: particleCount }, (_, i) => ({ curve: i % curves.length, t: Math.random(), speed: 0.12 + Math.random() * 0.15 }));

  // Trace orb
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const orbLight = new THREE.PointLight(0xffffff, 40, 12); orb.add(orbLight); orb.visible = false; scene.add(orb);

  let playing = true, speed = 1, highlighted = null;
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (playing) {
      for (let i = 0; i < particleCount; i++) {
        const p = pState[i]; p.t += dt * p.speed * speed; if (p.t > 1) { p.t = 0; p.curve = (p.curve + 1) % curves.length; }
        const pos = curves[p.curve].getPoint(p.t); pPos.set([pos.x, pos.y, pos.z], i * 3);
      }
      pGeo.attributes.position.needsUpdate = true;
    }
    for (const s of STAGES) { const g = nodeGroups[s.key]; g.children.forEach((c) => { if (c.type === "Group") c.rotation.y += dt * 0.15; }); }
    controls.update(); renderer.render(scene, camera);
  }
  animate();
  window.addEventListener("resize", () => { camera.aspect = container.clientWidth / container.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(container.clientWidth, container.clientHeight); });

  const ray = new THREE.Raycaster(); const mouse = new THREE.Vector2();
  renderer.domElement.addEventListener("pointerdown", (e) => {
    const r = renderer.domElement.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(nodeMeshes, false)[0];
    if (hit) { let o = hit.object; while (o && !o.userData.stageKey) o = o.parent; if (o) callbacks.onNodeClick?.(o.userData.stageKey); }
  });

  function highlight(key) {
    highlighted = key;
    for (const s of STAGES) { const g = nodeGroups[s.key]; g.scale.setScalar(s.key === key ? 1.18 : 1); }
  }
  async function trace(onStep) {
    orb.visible = true; playing = false;
    const path = [];
    for (let i = 0; i < STAGES.length; i++) {
      path.push(new THREE.Vector3(STAGES[i].x, 0.4, 0));
      if (i < STAGES.length - 1) { const mid = new THREE.Vector3((STAGES[i].x + STAGES[i + 1].x) / 2, 1.4, 0.8); path.push(mid); }
    }
    const curve = new THREE.CatmullRomCurve3(path);
    const total = 5200 / Math.max(speed, 0.25);
    const t0 = performance.now();
    await new Promise((resolve) => {
      function step(now) {
        const k = Math.min(1, (now - t0) / total);
        const pos = curve.getPoint(k); orb.position.copy(pos);
        const idx = Math.min(STAGES.length - 1, Math.floor(k * STAGES.length));
        highlight(STAGES[idx].key); onStep?.(STAGES[idx].key, k);
        if (k < 1) requestAnimationFrame(step); else resolve();
      }
      requestAnimationFrame(step);
    });
    orb.visible = false; playing = true; highlight(null);
  }
  return { highlight, trace, setPlaying: (v) => { playing = v; }, setSpeed: (v) => { speed = v; } };
}
