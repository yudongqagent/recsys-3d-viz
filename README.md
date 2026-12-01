# RecSys 3D — See what your recommender is doing

A GitHub Pages site that demonstrates **3D visualization of a recommendation
system in production**. It starts from a working demo app, shows what the
system recommends, then opens up the pipeline as an interactive 3D flow
diagram — with real data, measured latency and debug checks at every stage.

Live site: **https://yudongqagent.github.io/recsys-3d-viz/**

## What you see

The whole page is one full-screen 3D scene, Apple-homepage style. Scrolling
is the story: the camera flies along the pipeline and each stage expands as
you reach it, then collapses as you leave. Almost no text on the page — stage
names, one-liners and live counts live inside the scene as floating labels.

1. **Scroll the story** — 8 chapters: overview → Ingestion → Feature Store →
   Candidate Generation → Ranking → Re-ranking → Serving → the Top 10 the
   user gets, as 3D cards. Dots at the bottom jump between chapters.
2. **Trace one request** — a big glowing orb travels the whole pipeline with
   the camera following it; each stage lights up and shows its real in/out
   counts and measured latency as the orb passes.
3. **Dive in** — click any 3D stage (or the Dive button) to fly close and open
   the only detail card on the page: in/out, measured ms, sample rows, what
   was dropped, and debug checks.
4. **Switch users** — 8 personas in the bottom bar; the pipeline recomputes
   live from their rating histories.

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
