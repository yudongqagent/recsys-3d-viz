# RecSys 3D Viz — Blender Build Log

Built 2026-11-30 with Blender 5.3.0 (headless, CPU-only VM).
Builder: [blender/build_models.py](blender/build_models.py) (bpy only, no external assets).
Scene file: [blender/recsys_hero.blend](blender/recsys_hero.blend)

## Models (all ~2 units tall, centred at origin, Principled BSDF + emissive accents, bevel ≤ 2 segments)

| File | Stage | Design | Colour | Size |
|---|---|---|---|---|
| `ingest.glb` | 1. Ingest | Inverted cone funnel + glowing ring + pipe + 3 drops | #38bdf8 sky | 156,952 B |
| `features.glb` | 2. Features | 3 stacked database cylinders + glow bands + lid + chip | #a78bfa violet | 134,952 B |
| `candidates.glb` | 3. Candidates | 3 spheres converging into a funnel + outlet + out-sphere | #34d399 green | 122,012 B |
| `ranking.glb` | 4. Ranking | 4 ascending bars on a base, glowing top bar + star | #fbbf24 amber | 35,312 B |
| `rerank.glb` | 5. Re-rank | Sieve disc with 5 real boolean holes + torus ring + funnel | #f472b6 pink | 99,244 B |
| `serving.glb` | 6. Serving | Server rack + 3 glowing front slots + antenna + beacon | #fb7185 rose | 38,820 B |
| `hero.glb` | Hero scene | All six stages in a row (x = −5…+5) on a dark ground plane + connecting tube | mixed | 583,844 B |

Export: `bpy.ops.export_scene.gltf(..., export_format='GLB', use_selection=True)`,
one export per model with only that model's objects selected.
Location: `models/` (script output). An identical copy also exists under
`assets/models/` (placed there by the parallel website build; same files,
same sizes, both verified).

## Hero still

- File: [assets/hero.png](assets/hero.png) — 1600×900, RGBA PNG, 1,402,634 B.
- **Render engine: Cycles, CPU, 32 samples + OpenImageDenoise** (full build + render ≈ 109 s).
- Fallback (deviation from the brief): Eevee (`BLENDER_EEVEE_NEXT`) and
  Workbench both **abort this headless VM with SIGABRT at GPU init**
  (`Couldn't open libEGL.so.1`, `Unable to initialize a Vulkan 1.1 instance`)
  — the crash is uncatchable from Python, so neither engine can run here.
  Cycles CPU is the only renderer that works headless on this machine; at
  32 samples on this simple low-poly scene it stayed fast (~2 min total run).
- Camera: (0, −15, 5.5), 35 mm lens, tracking (0, 0, 0.4); key area light
  400 W + fill 200 W; dark navy world background.
- Fix applied after first render: the first still had all six original
  stage models piled at the origin in the middle of the frame (hero
  duplicates are offset, originals stay at 0,0,0) and the row was cropped
  at both ends. Fixed by hiding the originals from render
  (`hide_render = True`), moving the camera back to y=−15 with a 35 mm
  lens, and moving the connecting tube to the front base (z=−0.65).
  Visually verified: all six stages distinct, in order, fully in frame.

## Verification

- All 7 GLBs: magic bytes `glTF`, version 2, chunk length == file size, each > 5 KB.
- `hero.png`: valid PNG header, 1600×900 RGBA, visually checked.
- Re-ran the full script twice; exports are deterministic (identical sizes).

## Notes / known nits

- In the hero still, the serving rack's 3 glowing slots face +Y (away from
  the camera at −Y), so they are not visible in this still — they are in the
  GLB and visible from the front in Three.js.
- Poly counts are low throughout (primitives, bevel segments ≤ 2,
  torus/sphere segments ≤ 32/24); no subdivision used.
