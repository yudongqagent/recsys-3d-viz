// RecSys 3D — scrollytelling scene.
// The whole page is this canvas. Scroll drives the camera along the pipeline;
// each stage expands (exploded view + live numbers) as you reach it and
// collapses as you leave. Trace flies one glowing request through the whole
// story with the camera following it. Dive-in flies close to one stage.
// Defensive: no ctx.roundRect (not on older Safari), no exotic APIs.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export const STAGES = [
  { key: "ingest", name: "Ingestion", line: "Every tap becomes an event", color: 0x38bdf8, css: "#38bdf8", x: -12 },
  { key: "features", name: "Feature Store", line: "Events become features", color: 0xa78bfa, css: "#a78bfa", x: -7.2 },
  { key: "candidates", name: "Candidate Generation", line: "Thousands → one shortlist", color: 0x34d399, css: "#34d399", x: -2.4 },
  { key: "ranking", name: "Ranking", line: "Every candidate gets a score", color: 0xfbbf24, css: "#fbbf24", x: 2.4 },
  { key: "rerank", name: "Re-ranking", line: "Rules shape the final ten", color: 0xf472b6, css: "#f472b6", x: 7.2 },
  { key: "serving", name: "Serving", line: "Served in milliseconds", color: 0xfb7185, css: "#fb7185", x: 12 },
];

// Camera keyframes, one per chapter (0 = overview, 1..6 = stages, 7 = recommendations).
const CHAPTERS = [
  { pos: [0, 9.5, 21], tgt: [0, 0.4, 0] },
  { pos: [-12, 6.0, 10], tgt: [-12, 1.6, 0] },
  { pos: [-7.2, 6.0, 10], tgt: [-7.2, 1.6, 0] },
  { pos: [-2.4, 6.0, 10], tgt: [-2.4, 1.6, 0] },
  { pos: [2.4, 6.0, 10], tgt: [2.4, 1.6, 0] },
  { pos: [7.2, 6.0, 10], tgt: [7.2, 1.6, 0] },
  { pos: [12, 6.0, 10], tgt: [12, 1.6, 0] },
  { pos: [5, 6.8, 14.5], tgt: [5.5, 1.2, 0] },
];

function roundRectPath(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

function textTexture(lines, opts = {}) {
  // lines: [title, sub, meta?] — one frosted-glass pill, hairline neutral border,
  // one small accent dot. Meta (live counts) renders in the accent colour.
  const { titleSize = 44, subSize = 29, metaSize = 27, color = "#eef1fa", subColor = "#9aa7c7", accent = null } = opts;
  const H = lines.length > 2 ? 252 : 200;
  const c = document.createElement("canvas"); c.width = 640; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(8,12,26,0.82)"; roundRectPath(g, 8, 12, 624, H - 24, 24); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.28)"; g.lineWidth = 2; roundRectPath(g, 8, 12, 624, H - 24, 24); g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle";
  const cx = accent ? 338 : 320;
  if (accent) { g.fillStyle = accent; g.beginPath(); g.arc(54, lines.length > 1 ? 76 : H / 2, 11, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = color; g.font = `600 ${titleSize}px system-ui, -apple-system, sans-serif`;
  g.fillText(lines[0], cx, lines.length > 1 ? 76 : H / 2, 540);
  if (lines[1]) { g.fillStyle = subColor; g.font = `400 ${subSize}px system-ui, -apple-system, sans-serif`; g.fillText(lines[1], 320, 132, 580); }
  if (lines[2]) { g.fillStyle = accent || subColor; g.font = `600 ${metaSize}px system-ui, -apple-system, sans-serif`; g.fillText(lines[2], 320, 190, 580); }
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4;
  return tex;
}

function makeLabel(lines, accent, scale = 1) {
  const H = lines.length > 2 ? 252 : 200;
  const w = 5.75 * scale, h = w * (H / 640);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTexture(lines, { accent }), transparent: true, depthWrite: false }));
  sp.scale.set(w, h, 1);
  return sp;
}

function glowTexture() {
  const c = document.createElement("canvas"); c.width = 128; c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)"); grad.addColorStop(0.35, "rgba(125,211,252,0.55)"); grad.addColorStop(1, "rgba(125,211,252,0)");
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function fallbackModel(stage) {
  const grp = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: stage.color, metalness: 0.3, roughness: 0.35, emissive: stage.color, emissiveIntensity: 0.22 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a2242, metalness: 0.5, roughness: 0.5 });
  const add = (geo, y = 0, m = mat) => { const mesh = new THREE.Mesh(geo, m); mesh.position.y = y; mesh.castShadow = true; grp.add(mesh); return mesh; };
  if (stage.key === "ingest") { add(new THREE.ConeGeometry(0.95, 1.4, 28), 0.7).rotation.x = Math.PI; add(new THREE.TorusGeometry(0.95, 0.13, 12, 36), 1.5); }
  else if (stage.key === "features") { [-0.55, 0.05, 0.65].forEach((y) => add(new THREE.CylinderGeometry(0.85, 0.85, 0.5, 28), y, y === 0.05 ? mat : dark)); }
  else if (stage.key === "candidates") { add(new THREE.ConeGeometry(1.0, 1.2, 28), 0.4).rotation.x = Math.PI; add(new THREE.SphereGeometry(0.3, 18, 18), 1.5); }
  else if (stage.key === "ranking") { [0.55, 0.95, 1.35, 1.75].forEach((h, i) => { const b = add(new THREE.BoxGeometry(0.48, h, 0.48), h / 2 - 0.85); b.position.x = -0.78 + i * 0.52; }); }
  else if (stage.key === "rerank") { add(new THREE.TorusGeometry(0.85, 0.15, 12, 36), 0.65).rotation.x = Math.PI / 2; add(new THREE.CylinderGeometry(0.7, 0.7, 0.2, 28), 0.65, dark); add(new THREE.ConeGeometry(0.55, 0.9, 28), -0.45).rotation.x = Math.PI; }
  else { add(new THREE.BoxGeometry(1.55, 1.85, 0.95), 0); [-0.5, 0, 0.5].forEach((y) => { const s = add(new THREE.BoxGeometry(1.15, 0.22, 0.12), y, dark); s.position.z = 0.5; }); add(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 8), 1.35); }
  grp.traverse((o) => { if (o.isMesh) o.userData.stageKey = stage.key; });
  return grp;
}

export function createStoryScene(container, callbacks = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  } catch (e) { callbacks.onError?.("WebGL is not available in this browser, so the 3D scene cannot render. (" + e.message + ")"); throw e; }
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070f);
  scene.fog = new THREE.Fog(0x05070f, 26, 52);
  const camera = new THREE.PerspectiveCamera(48, container.clientWidth / container.clientHeight, 0.1, 200);
  camera.position.set(0, 9.5, 21);
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(6, 14, 9); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -18; key.shadow.camera.right = 18; key.shadow.camera.top = 10; key.shadow.camera.bottom = -6;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x38bdf8, 0.7); rim.position.set(-10, 6, -8); scene.add(rim);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(70, 34), new THREE.MeshStandardMaterial({ color: 0x0b1024, roughness: 0.85, metalness: 0.1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1.7; ground.receiveShadow = true; scene.add(ground);
  const grid = new THREE.GridHelper(70, 70, 0x1d2748, 0x111a33); grid.position.y = -1.68; grid.material.transparent = true; grid.material.opacity = 0.5; scene.add(grid);

  // Stage nodes
  const nodeGroups = {}, nodeMeshes = [], countSprites = {};
  const loader = new GLTFLoader();
  for (const stage of STAGES) {
    const grp = new THREE.Group(); grp.position.set(stage.x, 0, 0);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.55, 0.28, 36), new THREE.MeshStandardMaterial({ color: 0x121830, metalness: 0.4, roughness: 0.45 }));
    base.position.y = -1.42; base.receiveShadow = true; grp.add(base);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.05, 10, 56), new THREE.MeshStandardMaterial({ color: stage.color, emissive: stage.color, emissiveIntensity: 1.0 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = -1.26; grp.add(ring); grp.userData.ring = ring;
    // One label per stage: name + one-liner + live counts in a single pill,
    // so the counts can never overlap the label.
    const label = makeLabel([stage.name, stage.line, "—"], stage.css, 0.73); label.position.y = 3.0; grp.add(label); grp.userData.label = label;
    countSprites[stage.key] = label;
    const model = fallbackModel(stage); grp.add(model); grp.userData.model = model;
    loader.load(`assets/models/${stage.key}.glb`, (gltf) => {
      const m = gltf.scene; m.scale.setScalar(1.05);
      m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.stageKey = stage.key; } });
      grp.remove(model); grp.add(m); grp.userData.model = m;
    }, undefined, () => { /* keep procedural fallback */ });
    grp.userData.stageKey = stage.key;
    scene.add(grp); nodeGroups[stage.key] = grp;
    grp.traverse((o) => { if (o.isMesh) nodeMeshes.push(o); });
  }

  // Flow tubes + particles between stages
  const curves = [];
  for (let i = 0; i < STAGES.length - 1; i++) {
    const a = new THREE.Vector3(STAGES[i].x, 0.1, 0), b = new THREE.Vector3(STAGES[i + 1].x, 0.1, 0);
    const mid = a.clone().lerp(b, 0.5); mid.y = 1.25; mid.z = 0.7;
    const curve = new THREE.CatmullRomCurve3([a, mid, b]); curves.push(curve);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.08, 8), new THREE.MeshStandardMaterial({ color: 0x2a3560, transparent: true, opacity: 0.65, emissive: 0x38bdf8, emissiveIntensity: 0.12 })));
  }
  const PN = 150, pGeo = new THREE.BufferGeometry(), pPos = new Float32Array(PN * 3);
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.24, transparent: true, opacity: 0.95 })));
  const pState = Array.from({ length: PN }, (_, i) => ({ curve: i % curves.length, t: Math.random(), speed: 0.1 + Math.random() * 0.14 }));

  // Feedback loop: serving -> ingest arc over the top
  const loopCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(12, 0.6, -0.5), new THREE.Vector3(6, 5.2, -3.5),
    new THREE.Vector3(-6, 5.2, -3.5), new THREE.Vector3(-12, 0.6, -0.5),
  ]);
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(loopCurve, 48, 0.05, 8), new THREE.MeshStandardMaterial({ color: 0x34d399, transparent: true, opacity: 0.45, emissive: 0x34d399, emissiveIntensity: 0.35 })));
  const loopDot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
  scene.add(loopDot);
  const loopLabel = makeLabel(["Feedback loop", "clicks train the next model"], "#34d399", 0.55);
  loopLabel.position.set(0, 5.3, -3.5); scene.add(loopLabel);

  // Trace orb: big, glowing, with trail
  const glowTex = glowTexture();
  const orb = new THREE.Group();
  const orbCore = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 28), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const orbGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0.95 }));
  orbGlow.scale.set(3.4, 3.4, 1);
  const orbLight = new THREE.PointLight(0xffffff, 60, 14);
  orb.add(orbCore, orbGlow, orbLight); orb.visible = false; scene.add(orb);
  const TRAIL = 42, trailPos = new Float32Array(TRAIL * 3), trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPos, 3));
  const trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.7 }));
  trail.visible = false; scene.add(trail); const trailPts = [];

  // Recommendation cards (3D planes near Serving, shown in the outro chapter)
  const recCards = [];
  for (let i = 0; i < 3; i++) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 300;
    const tex = new THREE.CanvasTexture(c);
    const card = new THREE.Mesh(new THREE.PlaneGeometry(2.95, 1.82), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0 }));
    card.position.set(2.2 + i * 3.6, 2.3, 2.4); card.rotation.y = -0.28;
    card.userData.canvas = c; card.userData.tex = tex;
    scene.add(card); recCards.push(card);
  }
  function drawRecCard(card, rank, item) {
    const g = card.userData.canvas.getContext("2d");
    g.clearRect(0, 0, 512, 300);
    g.fillStyle = "rgba(10,15,32,0.92)"; roundRectPath(g, 4, 4, 504, 292, 28); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.28)"; g.lineWidth = 3; roundRectPath(g, 4, 4, 504, 292, 28); g.stroke();
    g.fillStyle = "#38bdf8"; g.font = "700 34px system-ui, sans-serif"; g.textAlign = "left";
    g.fillText("#" + rank, 32, 58);
    // Word-wrap the title over up to two lines — never cut a word in half.
    g.fillStyle = "#eef1fa"; g.font = "600 36px system-ui, sans-serif";
    const words = item.movie.title.split(" "); const lines = []; let cur = "";
    for (const w of words) { const test = cur ? cur + " " + w : w; if (g.measureText(test).width > 448 && cur) { lines.push(cur); cur = w; } else cur = test; }
    if (cur) lines.push(cur);
    const shown = lines.slice(0, 2);
    if (lines.length > 2) shown[1] = shown[1].replace(/\.?$/, "…");
    shown.forEach((ln, i) => g.fillText(ln, 32, 112 + i * 44));
    g.fillStyle = "#9aa7c7"; g.font = "400 29px system-ui, sans-serif";
    g.fillText(item.movie.year + " · " + item.movie.genres.slice(0, 2).join(", "), 32, 206);
    g.fillStyle = "#eef1fa"; g.font = "700 42px system-ui, sans-serif";
    g.fillText("score " + item.finalScore.toFixed(3), 32, 258);
    card.userData.tex.needsUpdate = true;
  }

  // Scroll + camera state
  let targetP = 0, currentP = 0, focusMode = null, tracing = false, traceStage = -1;
  let flyTween = null; // {fromPos, toPos, fromTgt, toTgt, t, dur, done}
  const camPos = new THREE.Vector3(0, 9.5, 21), camTgt = new THREE.Vector3(0, 0, 0);
  const desiredPos = new THREE.Vector3(), desiredTgt = new THREE.Vector3();
  const clock = new THREE.Clock();

  function chapterFloat() { return currentP * (CHAPTERS.length - 1); }
  function smooth(f) { return f * f * (3 - 2 * f); }

  function setCountSprite(key, text, sub) {
    const sp = countSprites[key]; if (!sp) return;
    const st = STAGES.find((s) => s.key === key);
    sp.material.map?.dispose();
    sp.material.map = textTexture([st.name, st.line, `${text} · ${sub}`], { accent: st.css });
    sp.material.needsUpdate = true;
  }

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.1), t = clock.elapsedTime;
    // Time-based damping (not per-frame): at low frame rates a per-frame lerp
    // stretches every camera move and fade to several seconds.
    currentP += (targetP - currentP) * (1 - Math.pow(0.005, dt));
    const cf = chapterFloat();

    // Desired camera from scroll keyframes (unless focus/trace/fly overrides)
    if (flyTween) {
      flyTween.t += dt / flyTween.dur;
      const k = smooth(Math.min(1, flyTween.t));
      desiredPos.lerpVectors(flyTween.fromPos, flyTween.toPos, k);
      desiredTgt.lerpVectors(flyTween.fromTgt, flyTween.toTgt, k);
      if (flyTween.t >= 1) { const d = flyTween.done; flyTween = null; d?.(); }
    } else if (tracing && orb.visible) {
      desiredPos.set(orb.position.x, orb.position.y + 3.6, orb.position.z + 8.5);
      desiredTgt.copy(orb.position);
    } else if (focusMode) {
      const s = STAGES.find((x) => x.key === focusMode);
      desiredPos.set(s.x, 3.6, 7.2); desiredTgt.set(s.x, 1.2, 0);
    } else {
      const i = Math.min(CHAPTERS.length - 2, Math.floor(cf)), f = smooth(cf - i);
      const A = CHAPTERS[i], B = CHAPTERS[i + 1];
      desiredPos.set(A.pos[0] + (B.pos[0] - A.pos[0]) * f, A.pos[1] + (B.pos[1] - A.pos[1]) * f, A.pos[2] + (B.pos[2] - A.pos[2]) * f);
      desiredTgt.set(A.tgt[0] + (B.tgt[0] - A.tgt[0]) * f, A.tgt[1] + (B.tgt[1] - A.tgt[1]) * f, A.tgt[2] + (B.tgt[2] - A.tgt[2]) * f);
    }
    const follow = flyTween ? 1 - Math.pow(0.0004, dt) : tracing ? 1 - Math.pow(0.0002, dt) : 1 - Math.pow(0.002, dt);
    camPos.lerp(desiredPos, follow); camTgt.lerp(desiredTgt, follow);
    camera.position.copy(camPos); camera.lookAt(camTgt);

    // Expand / collapse per stage + mechanisms
    // During a fast scroll jump the camera is flying — hide every label until
    // it lands, instead of letting pills flash past mid-flight.
    const flying = Math.abs(targetP - currentP) > 0.12;
    STAGES.forEach((s, idx) => {
      const grp = nodeGroups[s.key];
      const d = cf - (idx + 1);
      const e = Math.exp(-(d * d) / 0.85);
      const ex = Math.max(e, s.key === focusMode ? 1 : 0, tracing && STAGES[traceStage]?.key === s.key ? 1 : 0);
      grp.scale.setScalar(1 + 0.3 * ex);
      grp.position.y = 0.45 * ex;
      grp.userData.ring.material.emissiveIntensity = 0.5 + 1.2 * ex;
      // Apple-style: one label at a time, no overlap. A stage's label only
      // appears when the camera is settled at its chapter; mid-transition
      // both neighbours are hidden, so labels can never stack or clip.
      const lab = grp.userData.label;
      if (lab) {
        const dc = Math.abs(cf - (idx + 1));
        const target = flying ? 0 : cf > 6.3 ? Math.max(0, 1 - (cf - 6.3) / 0.4) : dc < 0.35 ? 1 : dc > 0.5 ? 0 : (0.5 - dc) / 0.15;
        lab.material.opacity += (target - lab.material.opacity) * (1 - Math.pow(1e-7, dt));
        // Snap fully off — a 10% ghost lingering behind the finale is worse than a cut.
        if (target === 0 && lab.material.opacity < 0.03) lab.material.opacity = 0;
      }
      const model = grp.userData.model;
      if (model) model.rotation.y += dt * (0.1 + 0.35 * ex);
    });

    // Flow particles
    for (let i = 0; i < PN; i++) {
      const p = pState[i]; p.t += dt * p.speed; if (p.t > 1) { p.t = 0; p.curve = (p.curve + 1) % curves.length; }
      const pos = curves[p.curve].getPoint(p.t); pPos.set([pos.x, pos.y, pos.z], i * 3);
    }
    pGeo.attributes.position.needsUpdate = true;
    loopDot.position.copy(loopCurve.getPoint((t * 0.06) % 1));

    // Rec cards fade in during the outro chapter
    const cardK = Math.max(0, Math.min(1, (cf - 6.3) / 0.5));
    recCards.forEach((card, i) => { card.material.opacity = cardK; card.position.y = 2.3 + Math.sin(t * 0.9 + i * 1.4) * 0.08; });
    // The feedback-loop label only reads from the overview.
    loopLabel.material.opacity += ((cf < 0.7 ? 0.85 : 0) - loopLabel.material.opacity) * (1 - Math.pow(0.001, dt));

    renderer.render(scene, camera);
  }
  animate();
  window.addEventListener("resize", () => { camera.aspect = container.clientWidth / container.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(container.clientWidth, container.clientHeight); });

  // Click a node to dive in
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  renderer.domElement.addEventListener("pointerdown", (e) => {
    const r = renderer.domElement.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(nodeMeshes, false)[0];
    if (!hit) return;
    let o = hit.object; while (o && !o.userData.stageKey) o = o.parent;
    if (o) callbacks.onNodeClick?.(o.userData.stageKey);
  });

  function flyTo(pos, tgt, dur = 1.0, done) {
    flyTween = { fromPos: camPos.clone(), toPos: new THREE.Vector3(...pos), fromTgt: camTgt.clone(), toTgt: new THREE.Vector3(...tgt), t: 0, dur, done };
  }

  async function trace(onStage, onProgress) {
    if (tracing) return;
    tracing = true; traceStage = -1; trailPts.length = 0; trail.visible = true; orb.visible = true;
    const path = [];
    for (let i = 0; i < STAGES.length; i++) {
      path.push(new THREE.Vector3(STAGES[i].x, 0.6, 0.6));
      if (i < STAGES.length - 1) path.push(new THREE.Vector3((STAGES[i].x + STAGES[i + 1].x) / 2, 1.9, 1.1));
    }
    const curve = new THREE.CatmullRomCurve3(path);
    const dur = 12000, t0 = performance.now();
    const completed = await new Promise((resolve) => {
      let k = -1, idx = -1;
      function step(now) {
        try {
          k = Math.min(1, Math.max(0, (now - t0) / dur));
          const pos = curve.getPoint(k);
          orb.position.copy(pos);
          trailPts.push(pos.clone()); if (trailPts.length > TRAIL) trailPts.shift();
          trailPts.forEach((p, i) => trailPos.set([p.x, p.y, p.z], i * 3));
          trailGeo.setDrawRange(0, trailPts.length);
          trailGeo.attributes.position.needsUpdate = true;
          idx = Math.min(STAGES.length - 1, Math.floor(k * STAGES.length));
          if (idx !== traceStage) { traceStage = idx; onStage?.(STAGES[idx].key, k); }
          onProgress?.(k);
          if (k < 1) requestAnimationFrame(step); else resolve(true);
        } catch (err) {
          // Never leave the trace hanging: friendly banner, full stack to the console.
          console.error("Trace error", err);
          callbacks.onError?.("Trace stopped early — please try again. [k=" + k.toFixed(3) + " stage=" + idx + "]");
          resolve(false);
        }
      }
      requestAnimationFrame(step);
    });
    tracing = false; orb.visible = false; trail.visible = false; traceStage = -1;
    return completed;
  }

  return {
    setScrollProgress: (p) => { targetP = Math.max(0, Math.min(1, p)); },
    getChapterFloat: () => chapterFloat(),
    getChapter: () => Math.round(chapterFloat()),
    setCountSprite,
    setUserData: (traceData) => {
      for (const st of traceData.stages) setCountSprite(st.key, `${st.inCount} → ${st.outCount}`, `${st.ms.toFixed(1)} ms · measured`);
      traceData.finalList.slice(0, 3).forEach((f, i) => drawRecCard(recCards[i], i + 1, f));
    },
    trace,
    isTracing: () => tracing,
    focusStage: (key) => { focusMode = key; const s = STAGES.find((x) => x.key === key); flyTo([s.x, 3.6, 7.2], [s.x, 1.2, 0], 1.0); },
    exitFocus: () => { focusMode = null; },
    isFocused: () => !!focusMode,
    scrollToChapter: (ch) => { /* app scrolls the page; camera follows */ void ch; },
  };
}
