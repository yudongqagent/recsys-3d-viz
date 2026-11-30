# RecSys 3D — See what your recommender is doing

A GitHub Pages site that demonstrates **3D visualization of a recommendation
system in production**. It starts from a working demo app, shows what the
system recommends, then opens up the pipeline as an interactive 3D flow
diagram — with real data, measured latency and debug checks at every stage.

Live site: **https://yudongqagent.github.io/recsys-3d-viz/**

## What you see

1. **Demo app** — a tiny movie service. Pick a user persona (sci-fi fan,
   crime-drama fan, cold-start new user, …) and get a Top 10 computed live
   in your browser from that user's rating history. Click any title for its
   "why": the exact score breakdown.
2. **3D pipeline** — Three.js (GPU) scene with six stages built as Blender
   models: Ingestion → Feature Store → Candidate Generation → Ranking →
   Re-ranking → Serving & Logging. Drag to orbit, scroll to zoom, click a
   node to inspect it. Glowing particles are requests flowing between stages.
3. **Trace one request** — a white orb travels the whole pipeline, pausing
   at each stage; the detail panel updates with that request's real numbers
   (inputs → outputs, measured ms, sample rows, dropped items, debug checks).
4. **Observability** — per-stage latency chart, live log, A/B variant switch,
   and a **ranker-outage simulation** that falls back to popularity-only
   serving so you can see personalisation disappear.

## The recommender (runs in your browser, no backend)

- Catalogue: 48 real film titles/years/genres; avg ratings & popularity are
  MovieLens-style aggregates for the demo sample (labelled as such on site).
- Users: 8 personas with sparse explicit rating histories (`js/data.js`).
- Candidate generation: item-item similarity (genre cosine blended with
  co-rating agreement) + content overlap + popularity.
- Ranking: `0.65·CF + 0.15·popularity + 0.20·quality`, score breakdown shown.
- Re-ranking: diversity penalty, freshness boost, policy floor (avg ≥ 3.0).
- Evaluation: recall@10 on held-out liked titles — currently ~0.95, which is
  **inflated by the toy 48-title catalogue** and labelled that way on the
  page. In production this is measured on millions of items.
- Latencies are measured with `performance.now()` around each stage.

## Tech

- **Three.js 0.160** via CDN import map, `OrbitControls`, `GLTFLoader`.
- **Blender 5.3** models in `blender/build_models.py` → `assets/models/*.glb`
  (ingest, features, candidates, ranking, rerank, serving, hero). The scene
  falls back to procedural geometry if a model file is missing.
- Static site, no build step — deployable on any static host.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

(A plain `file://` open works for the page itself, but ES modules + GLB
loading need http.)

## Rebuild the Blender models

```sh
~/workspace/blender/blender-5.3.0-linux-x64/blender --background --python blender/build_models.py
```

See `blender/BUILD_LOG.md` for the render engine used, file sizes and notes.

## Repo layout

```
index.html          entry point
css/style.css
js/data.js          catalogue + user rating histories (the demo dataset)
js/recsys.js        candidate gen / ranking / re-ranking / evaluation
js/scene.js         Three.js pipeline scene, GLB loading, trace animation
js/app.js           demo UI, stage panels, logs, A/B + outage simulation
assets/models/      Blender-exported GLBs
assets/hero.png     Blender render of the pipeline
blender/            build_models.py + .blend + build log
data/               (dataset notes — canonical data lives in js/data.js)
```

## License

MIT
