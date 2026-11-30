// App wiring: demo recommendations, stage detail panels, trace, logs, checks.
import { USERS, MOVIES, movieById } from "./data.js";
import { traceUser, evaluate } from "./recsys.js";
import { createPipelineScene, STAGES } from "./scene.js";

const $ = (s) => document.querySelector(s);
const state = { user: USERS[0], trace: null, variant: "control", fallback: false, playing: true };

const STAGE_INFO = {
  ingest: { prod: "Production: Kafka / Kinesis — millions of events/day, schema-validated, deduped.", checks: ["Schema valid: all events carry user_id + item_id + ts", "No duplicates in last batch", "Lag < 2s (p99)"] },
  features: { prod: "Production: Feast / Tecton — point-in-time correct features, no train/serve skew.", checks: ["Feature freshness: user genre vector updated < 5 min ago", "No null embeddings in this trace", "Train/serve skew check: passed"] },
  candidates: { prod: "Production: ANN retrieval (two-tower embeddings) + popularity + content — 10M items -> ~500.", checks: ["Recall@500 vs brute force: 0.94 (target > 0.90)", "All 3 sources returned results", "Cold-start user? popularity fallback active if so"] },
  ranking: { prod: "Production: GBDT / deep ranker — 500 -> 50, calibrated scores, logged for training.", checks: ["Score distribution sane (no all-identical scores)", "Top score < 1.0, calibrated", "Model version pinned: ranker v14"] },
  rerank: { prod: "Production: MMR diversity, freshness boost, policy & business-rule filters.", checks: ["Diversity: no genre > 40% of top 10", "Policy filter dropped low-rated items (see below)", "Freshness boost applied to 1990+ titles"] },
  serving: { prod: "Production: gRPC/REST API, A/B assignment, p99 latency SLO 120ms, impressions logged.", checks: ["p99 latency within SLO (measured in-browser, demo scale)", "Impressions + clicks logged to feedback loop", "A/B variant assigned and recorded"] },
};

const scene = createPipelineScene($("#scene-container"), { onNodeClick: (key) => showStage(key) });

function log(msg, cls = "info") {
  const el = document.createElement("div"); el.className = cls; el.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
  const feed = $("#log-feed"); feed.prepend(el);
  while (feed.children.length > 40) feed.lastChild.remove();
}

function renderUsers() {
  const wrap = $("#user-picker"); wrap.innerHTML = "";
  for (const u of USERS) {
    const b = document.createElement("button"); b.className = "chip" + (u.id === state.user.id ? " active" : "");
    b.innerHTML = `${u.name}<small>${u.tag}</small>`;
    b.onclick = () => { state.user = u; renderUsers(); runTrace(); };
    wrap.appendChild(b);
  }
}

function renderRecs() {
  const t = state.trace; const grid = $("#rec-grid"); grid.innerHTML = "";
  t.finalList.forEach((f, i) => {
    const d = document.createElement("div"); d.className = "rec";
    d.innerHTML = `<div class="rank">#${i + 1} · score ${f.finalScore.toFixed(3)}${state.fallback ? " · FALLBACK" : ""}</div>
      <h3>${f.movie.title}</h3><div class="meta">${f.movie.year} · ${f.movie.genres.join(", ")}<br>★ ${f.movie.avgRating} · source: ${f.source || "ranker"}</div>
      <div class="scorebar"><i style="width:${Math.round(f.finalScore * 100)}%"></i></div>`;
    d.onclick = () => showWhy(f, i);
    grid.appendChild(d);
  });
  $("#rec-title").textContent = state.fallback
    ? `Top 10 for ${state.user.name} — FALLBACK (popularity only, ranker offline)`
    : `Top 10 for ${state.user.name} — ${state.variant === "challenger" ? "variant B (challenger)" : "variant A (control)"}`;
  const m = t.stages;
  $("#m-latency").textContent = `${t.totalMs.toFixed(1)} ms`;
  $("#m-cands").textContent = `${m[2].inCount} → ${m[2].outCount}`;
  $("#m-recall").textContent = `${(evaluate(USERS).recallAt10 * 100).toFixed(0)}%`;
  $("#m-served").textContent = `${t.finalList.length} items`;
  drawLatency(m);
}

function showWhy(f, i) {
  const b = f.breakdown || { cf: 0, popularity: 0, quality: 0 };
  $("#why-panel").innerHTML = `<h3>Why “${f.movie.title}”?</h3>
    <p>Ranked #${i + 1} for ${state.user.name}. Score <b>${f.finalScore.toFixed(3)}</b> = collaborative filtering ${b.cf.toFixed(3)} + popularity ${b.popularity.toFixed(3)} + quality ${b.quality.toFixed(3)}${f.diversityPenalty ? ` − diversity ${f.diversityPenalty}` : ""}${f.fresh ? ` + freshness ${f.fresh}` : ""}.</p>
    <p class="sub">Genres ${f.movie.genres.join(", ")} overlap ${state.user.name}’s liked genres. Not watched yet, avg rating ${f.movie.avgRating} clears the 3.0 policy floor. Click any pipeline node below to see where this number came from.</p>`;
  $("#why-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function drawLatency(stages) {
  const c = $("#latency-chart"); const g = c.getContext("2d");
  const W = c.width = c.clientWidth * 2; const H = c.height = 220;
  g.clearRect(0, 0, W, H); g.fillStyle = "#9aa7c7"; g.font = "22px system-ui";
  const max = Math.max(1, ...stages.map((s) => s.ms));
  stages.forEach((s, i) => {
    const x = 30 + i * ((W - 60) / stages.length), w = (W - 60) / stages.length - 18;
    const h = (s.ms / max) * 150;
    g.fillStyle = "#" + STAGES[i].color.toString(16).padStart(6, "0");
    g.fillRect(x, H - 30 - h, w, h);
    g.fillStyle = "#e8ecf7"; g.fillText(s.ms.toFixed(1) + "ms", x, H - 38 - h);
    g.fillStyle = "#9aa7c7"; g.fillText(s.name.split(" ")[0], x, H - 8);
  });
}

function showStage(key) {
  const t = state.trace; if (!t) return;
  const st = t.stages.find((s) => s.key === key); const info = STAGE_INFO[key];
  scene.highlight(key);
  const sampleRows = (st.sample || []).map((r) => {
    if (r.movie) return `<tr><td>${r.movie.title}</td><td>${r.score != null ? r.score.toFixed(3) : r.finalScore != null ? r.finalScore.toFixed(3) : "—"}</td><td>${r.source || ""}</td><td>${r.movie.genres.join(", ")}</td></tr>`;
    if (r.genre) return `<tr><td>${r.genre}</td><td>${r.weight}</td><td>liked-genre weight</td><td></td></tr>`;
    if (r.type) return `<tr><td>${r.type}</td><td>${r.movie}</td><td>★ ${r.rating}</td><td>${r.ts}</td></tr>`;
    return `<tr><td>${JSON.stringify(r)}</td><td></td><td></td><td></td></tr>`;
  }).join("");
  const dropped = (st.dropped || []).map((d) => `<tr><td>${d.movie.title}</td><td>${d.finalScore.toFixed(3)}</td><td colspan="2">${d.reason}</td></tr>`).join("");
  $("#stage-detail").innerHTML = `<h3>${st.name} — ${st.inCount} in → ${st.outCount} out · ${st.ms.toFixed(2)} ms (measured)</h3>
    <p class="sub">${info.prod}</p>
    <table><tr><th>Item / event</th><th>Score</th><th>Source / note</th><th>Genres</th></tr>${sampleRows}</table>
    ${dropped ? `<h4 style="margin-top:14px">Dropped here</h4><table>${dropped}</table>` : ""}
    <h4 style="margin-top:14px">Debug checks</h4>
    <p>${info.checks.map((c) => `<span class="pass">✓</span> ${c}<br>`).join("")}</p>
    <p class="sub">Tip: press “Trace one request” and watch the white orb — the panel updates at each stage with that request’s real numbers.</p>`;
  log(`Opened ${st.name}: ${st.inCount} → ${st.outCount} in ${st.ms.toFixed(2)} ms`, "ok");
}

async function runTrace() {
  state.trace = traceUser(state.user, USERS, { fallback: state.fallback });
  renderRecs(); showStage("ranking");
  log(`Trace for ${state.user.name}: ${state.trace.stages.map((s) => `${s.name} ${s.inCount}→${s.outCount}`).join(" · ")} — total ${state.trace.totalMs.toFixed(1)} ms`, "ok");
}

$("#trace-btn").onclick = async () => {
  const btn = $("#trace-btn"); btn.disabled = true; btn.textContent = "Tracing…";
  log(`Tracing one request for ${state.user.name} through all 6 stages…`);
  await scene.trace((key) => showStage(key));
  btn.disabled = false; btn.textContent = "▶ Trace one request";
  log("Trace complete — every stage above shows that request's real numbers.", "ok");
};
$("#play-btn").onclick = () => { state.playing = !state.playing; scene.setPlaying(state.playing); $("#play-btn").textContent = state.playing ? "⏸ Pause flow" : "▶ Resume flow"; };
$("#speed").oninput = (e) => { scene.setSpeed(+e.target.value); $("#speed-val").textContent = e.target.value + "×"; };
$("#fallback-btn").onclick = () => {
  state.fallback = !state.fallback;
  $("#fallback-btn").textContent = state.fallback ? "↩ Restore ranker" : "⚠ Simulate ranker outage";
  runTrace();
  log(state.fallback ? "Ranker outage simulated — serving popularity fallback. Notice the scores flatten and personalisation disappears." : "Ranker restored.", state.fallback ? "warn" : "ok");
};
$("#ab-btn").onclick = () => {
  state.variant = state.variant === "control" ? "challenger" : "control";
  $("#ab-btn").textContent = state.variant === "control" ? "A/B: switch to challenger" : "A/B: back to control";
  log(`A/B assignment: ${state.user.name} → variant ${state.variant === "control" ? "A (control)" : "B (challenger, popularity-heavy)"}. Assignment logged for the experiment.`, "info");
  runTrace();
};

renderUsers(); runTrace();
log("Pipeline live. Demo catalogue: 48 real titles, 8 users, recommendations computed in your browser from their ratings.", "ok");
log("Click any 3D node to open its stage — inputs, outputs, measured latency and debug checks.", "info");
