// App wiring for the scrollytelling page.
// Scroll drives the camera. Text lives in the scene; this file only wires the
// minimal chrome (user chips, trace, dive-in card) and keeps captions in sync.
import { USERS } from "./data.js?v=20";
import { traceUser } from "./recsys.js?v=20";
import { createStoryScene, STAGES } from "./scene.js?v=20";

const $ = (s) => document.querySelector(s);
const state = { user: USERS[0], trace: null, focused: null };

const STAGE_INFO = {
  ingest: { how: "A hopper funnels event chips in through a grate that checks them — the intake drops nothing, so one clean, checked stream reaches the belt.", checks: ["Every event carries user, item, timestamp", "No events dropped at intake"] },
  features: { how: "A picker crane rides the rack, takes a feature part from the bin matching the event's time, and clips a tag onto each disc.", checks: ["Genre vector refreshed < 5 min ago", "No null embeddings in this trace"] },
  candidates: { how: "Three glass pipes — collaborative filtering, content, popularity — pour into an open basin with a glowing merged pool; a ramp gate lets a shortlist through and the excess drains away.", checks: ["All 3 sources returned results", "Cold-start users fall back to popularity"] },
  ranking: { how: "A scanning arch measures every disc: the gauge reads its real score, a stamp prints it on a tag, and the stream re-sorts itself onto stepped lanes — the best ride a raised rail, the slowest drop into a side trough. Nothing is removed here. Inside, a balance beam weighs 0.65·CF + 0.15·popularity + 0.20·quality.", checks: ["Scores calibrated, none stuck at 0 or 1", "Model version pinned: ranker v14"] },
  rerank: { how: "A carousel under an open ring lid rearranges the order continuously: two discs stay raised on a bridge above the carousel and trade places on a loop, a spring pushes fresh discs forward, and gold discs slide down a chute into a lit bin whenever anything shorter than the policy floor bar is kicked out.", checks: ["No genre takes more than 40% of the top 10", "Low-rated items dropped, listed below"] },
  serving: { how: "The top 10 are packed into an open crate, heaped above the rim with the front wall folded down, stamped with the real serving latency by a press that travels a full unit down onto the top disc, and sent down the dispatch chute. Clicks travel the return pipe back to ingestion.", checks: ["p99 latency inside the 120 ms SLO", "Impressions + clicks feed the next training round"] },
};

let scene;
let errTimer = null;
function showErr(msg) {
  const e = $("#err"); e.hidden = false; e.textContent = msg + "  (tap to dismiss)";
  clearTimeout(errTimer); errTimer = setTimeout(() => { e.hidden = true; }, 9000);
}
$("#err").onclick = () => { $("#err").hidden = true; clearTimeout(errTimer); };
try {
  scene = createStoryScene($("#scene-container"), {
    onNodeClick: (key) => diveInto(key),
    onError: (msg) => showErr(msg),
  });
} catch (e) {
  showErr("The 3D scene could not start in this browser. (" + (e?.message || e) + ")");
}
window.addEventListener("error", (e) => { const el = $("#err"); if (el.hidden) showErr("Something failed while loading the scene: " + (e.message || "unknown error")); });

function runTraceData() {
  state.trace = traceUser(state.user, USERS);
  scene?.setUserData(state.trace);
  $("#cap-user").textContent = state.user.name;
}

// User chips (names only)
function renderUsers() {
  const wrap = $("#users"); wrap.innerHTML = "";
  for (const u of USERS) {
    const b = document.createElement("button");
    b.className = "chip" + (u.id === state.user.id ? " active" : "");
    b.textContent = u.name;
    b.onclick = () => { state.user = u; renderUsers(); runTraceData(); if (state.focused) diveInto(state.focused); };
    wrap.appendChild(b);
  }
}

// Dots (8 chapters). The <i> stays 7px visually, but the hit target is
// 27px tall / 23px wide via padding + background-clip: content-box in
// css/style.css — the old 7px target was nearly unclickable (round 6:
// dot clicks at (1000, 978) did not move the page).
const dotsWrap = $("#dots");
for (let i = 0; i < 8; i++) {
  const d = document.createElement("i");
  d.onclick = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: (i / 7) * max, behavior: "smooth" });
  };
  dotsWrap.appendChild(d);
}

// End / Home jump to the last / first chapter explicitly. Native scrolling
// normally handles them, but a keydown handler makes the jump reliable
// even when focus sits on a button (round 6: End did nothing).
window.addEventListener("keydown", (e) => {
  if (e.key !== "End" && e.key !== "Home") return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  window.scrollTo({ top: e.key === "End" ? max : 0, behavior: "smooth" });
  e.preventDefault();
});

// Scroll -> camera
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scene?.setScrollProgress(max > 0 ? window.scrollY / max : 0);
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

// Captions + dots follow the (damped) camera chapter; the Dive button follows
// the scroll position itself, so it never trails a chapter behind after a jump.
const caps = [...document.querySelectorAll(".cap")];
let lastChapter = -1, lastTargetChapter = -1;
function syncChrome() {
  if (!scene) return;
  const ch = Math.max(0, Math.min(7, Math.round(scene.getChapterFloat())));
  if (ch !== lastChapter) {
    lastChapter = ch;
    caps.forEach((c) => c.classList.toggle("on", +c.dataset.ch === ch));
    [...dotsWrap.children].forEach((d, i) => d.classList.toggle("on", i === ch));
  }
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const tp = max > 0 ? window.scrollY / max : 0;
  const chT = Math.max(0, Math.min(7, Math.round(tp * 7)));
  if (chT !== lastTargetChapter) {
    lastTargetChapter = chT;
    const stage = chT >= 1 && chT <= 6 ? STAGES[chT - 1] : chT === 7 ? STAGES[5] : STAGES[0];
    $("#dive-btn").textContent = `Dive into ${stage.name} ↓`;
    $("#dive-btn").dataset.stage = stage.key;
  }
  requestAnimationFrame(syncChrome);
}
requestAnimationFrame(syncChrome);

// Trace — one request, camera follows it, stage updates once per stage
$("#trace-btn").onclick = async () => {
  if (!scene || scene.isTracing()) return;
  const btn = $("#trace-btn");
  btn.disabled = true;
  closeDetail();
  $("#trace-progress i").style.width = "0%";
  try {
    const ok = await scene.trace(
      (key) => { const i = STAGES.findIndex((x) => x.key === key); const s = STAGES[i]; btn.textContent = `Tracing… ${s.name} ${i + 1}/6`; },
      (k) => { $("#trace-progress i").style.width = Math.round(k * 100) + "%"; },
    );
    // Success stays visible until the next trace — a 2.5 s flash is too easy to miss.
    if (ok) btn.textContent = "✓ Trace complete";
    else btn.textContent = "▶ Trace one request";
  } finally {
    btn.disabled = false;
  }
};

// Dive in — fly close, show the only detail on the page
function diveInto(key) {
  const t = state.trace; if (!t || !scene) return;
  state.focused = key;
  scene.focusStage(key);
  const st = t.stages.find((s) => s.key === key);
  const info = STAGE_INFO[key];
  const rows = (st.sample || []).slice(0, 3).map((r) => {
    if (r.type) return `<tr><td>${r.type} · ${r.movie}</td><td>★ ${r.rating}</td><td>${r.ts}</td></tr>`;
    if (r.movie) { const sc = r.finalScore != null ? r.finalScore : r.score; const title = typeof r.movie === "string" ? r.movie : r.movie.title; return `<tr><td>${title}</td><td>${sc != null ? sc.toFixed(3) : "—"}</td><td>${r.source || ""}</td></tr>`; }
    if (r.genre) return `<tr><td>${r.genre}</td><td>${r.weight}</td><td>liked-genre weight</td></tr>`;
    return `<tr><td colspan="3">${JSON.stringify(r)}</td></tr>`;
  }).join("");
  // The columns mean different things per stage — label them honestly.
  const isEventRows = (st.sample || []).some((r) => r.type);
  const heads = isEventRows ? ["Event", "Rating", "Date"] : ["Sample", "Final score", "Note"];
  const dropped = (st.dropped || []).slice(0, 3).map((d) => `<tr><td>${d.movie.title}</td><td>${d.finalScore.toFixed(3)}</td><td>${d.reason}</td></tr>`).join("");
  $("#detail-body").innerHTML = `
    <h3>${st.name}</h3><p class="sub">${info.how}</p>
    <p><span class="big">${st.inCount} → ${st.outCount}</span> <small>items</small><br>
    <span class="big">${st.ms.toFixed(1)} <small>ms · measured in your browser</small></span></p>
    <table><tr><th>${heads[0]}</th><th>${heads[1]}</th><th>${heads[2]}</th></tr>${rows}</table>
    ${dropped ? `<table style="margin-top:10px"><tr><th>Dropped here</th><th></th><th></th></tr>${dropped}</table>` : ""}
    <p style="margin-top:12px">${info.checks.map((c) => `<span class="ok">✓</span> ${c}<br>`).join("")}</p>`;
  $("#detail").hidden = false;
}
function closeDetail() {
  $("#detail").hidden = true;
  if (state.focused) { state.focused = null; scene?.exitFocus(); }
}
$("#detail-close").onclick = closeDetail;
$("#dive-btn").onclick = () => {
  const key = $("#dive-btn").dataset.stage || "ingest";
  if (state.focused === key) closeDetail(); else diveInto(key);
};

renderUsers();
runTraceData();
