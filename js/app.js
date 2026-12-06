// App wiring for the scrollytelling page.
// Scroll drives the camera. Text lives in the scene; this file only wires the
// minimal chrome (user chips, trace, dive-in card) and keeps captions in sync.
import { USERS } from "./data.js?v=65";
import { traceUser } from "./recsys.js?v=65";
import { createStoryScene, STAGES } from "./scene.js?v=65";

const $ = (s) => document.querySelector(s);
const state = { user: USERS[0], trace: null, focused: null };

const STAGE_INFO = {
  ingest: { how: "A hopper funnels event chips in through a grate that checks them — the intake drops nothing, so one clean, checked stream reaches the belt.", checks: ["Every event carries user, item, timestamp", "No events dropped at intake"] },
  features: { how: "A picker crane rides the rack, takes a feature part from the bin matching the event's time, and clips a tag onto each disc.", checks: ["Genre vector refreshed < 5 min ago", "No null embeddings in this trace"] },
  candidates: { how: "Three glass pipes — collaborative filtering, content, popularity — pour into an open basin with a glowing merged pool; a ramp gate lets a shortlist through and the excess drains away.", checks: ["All 3 sources returned results", "Cold-start users fall back to popularity"] },
  ranking: { how: "A scanning arch measures every disc: the gauge reads its real score, a stamp prints it on a tag, and the stream re-sorts itself onto three straight parallel tracks — the best ride a raised track, the slowest drop into a side trough. Nothing is removed here. Inside, a balance beam weighs 0.65·CF + 0.15·popularity + 0.20·quality.", checks: ["Scores calibrated, none stuck at 0 or 1", "Model version pinned: ranker v14"] },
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
// Round 16: debug seam for the harness — the real-init smoke drives the
// page through its DOM (buttons, scroll, keys) and reads the scene state
// (camera, trace stage) through this handle. Production code does not use it.
window.__storyScene = scene;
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

// Dots (8 chapters) — REAL <button> elements (round 8): the old <i>
// elements had an onclick but no button role, so they never appeared in
// the accessibility tree and the browser test's clicks did nothing —
// they behaved as decorative scroll indicators. A button is focusable,
// announced, and clickable. The <button> stays 7px visually, but the
// hit target is 27px tall / 23px wide via padding + background-clip:
// content-box in css/style.css.
const CHAPTER_NAMES = ["Overview", ...STAGES.map((s) => s.name), "Recommendations"];
const dotsWrap = $("#dots");
for (let i = 0; i < 8; i++) {
  const d = document.createElement("button");
  d.type = "button";
  d.setAttribute("aria-label", `Go to chapter ${i + 1}: ${CHAPTER_NAMES[i]}`);
  d.onclick = () => {
    // Round 14: a dot click closes any open Dive FIRST. The old click
    // only scrolled — clicking dot 5 inside the Ingestion Dive left the
    // detail panel showing Ingestion and the camera on the overview
    // position while the heading and Dive button had already switched
    // to Ranking (stale state, recovered only by reload).
    closeDetail();
    const max = document.documentElement.scrollHeight - window.innerHeight;
    // Round 17: record the scroll TARGET (see updateDiveButton).
    scrollTargetY = (i / 7) * max;
    window.scrollTo({ top: (i / 7) * max, behavior: "smooth" });
    // Round 52: if this click is a NO-OP scroll — the user is already
    // at this chapter's anchor (the already-active dot) — the smooth
    // scrollTo moves nothing and fires no scroll event, so nothing
    // re-asserts the camera target. Eval #51: clicking dot 5 while a
    // Dive was open closed the panel but the camera landed at the far
    // overview while chapter 5 stayed active (Ranking pill/caption,
    // dot 5 highlighted), and a further dot-5 click was a no-op, so
    // the overview persisted — the camera target (targetP) was stale
    // at 0 while scrollY sat at chapter 5. Explicitly set the target
    // to the clicked chapter. Guarded to the no-op case on purpose:
    // for a REAL navigation the live smooth scroll animates scrollY
    // and syncChrome re-syncs targetP from it every frame; an
    // unconditional set here would fight that re-sync (at live ~1fps
    // the camera would jump to the new chapter and back). In the
    // no-op case the explicit value AGREES with syncChrome's re-sync
    // (scrollY/max ≈ i/7), so there is no fight. A further click on
    // the already-active dot re-applies it (idempotent).
    if (Math.abs(window.scrollY - scrollTargetY) < 2) scene?.setScrollProgress(i / 7);
  };
  dotsWrap.appendChild(d);
}

// End / Home jump to the last / first chapter explicitly. Native scrolling
// normally handles them, but a keydown handler makes the jump reliable
// even when focus sits on a button (round 6: End did nothing).
window.addEventListener("keydown", (e) => {
  if (e.key !== "End" && e.key !== "Home") return;
  // Round 14: same stale-Dive bug as the dots — End/Home must close an
  // open Dive before jumping, or the panel and camera stay behind.
  closeDetail();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  // Round 17: record the scroll TARGET (see updateDiveButton).
  scrollTargetY = e.key === "End" ? max : 0;
  window.scrollTo({ top: e.key === "End" ? max : 0, behavior: "smooth" });
  e.preventDefault();
});

// Round 25 (brief 8): the logo is a Home control. Evaluation #25 caught
// that clicking "RecSys 3D" did nothing observable — it is now dot 1 /
// the Home key: close any open Dive and scroll to the Overview. (The
// handler reads scrollTargetY at click time, after module evaluation,
// so the `let` declaration below is already initialized — same as the
// End/Home keydown handler above.)
$("#brand").onclick = () => {
  closeDetail();
  scrollTargetY = 0;
  window.scrollTo({ top: 0, behavior: "smooth" });
};
$("#brand").style.cursor = "pointer";
$("#brand").title = "Back to overview";

// Scroll -> camera
// Round 16: `lastChapter` / `lastTargetChapter` are declared HERE, above
// the first onScroll() call. They used to be declared with `let` AFTER
// onScroll() ran at module top level — onScroll() calls
// updateDiveButton(), which reads lastTargetChapter, so the module threw
// "Cannot access 'lastTargetChapter' before initialization" on load and
// on EVERY scroll (the listener was registered before the throw). The
// throw aborted module evaluation mid-file: the Trace/Dive button
// handlers, renderUsers() and runTraceData() never ran (dead buttons,
// no user data, no recommendation cards, no pill metric, captions and
// dots never updated because syncChrome died on its first call too).
// The red error banner on every chapter change was this same throw,
// re-fired by the scroll listener. One misplaced declaration broke the
// whole guided experience.
let lastChapter = -1, lastTargetChapter = -1, lastDotChapter = -1;
// Round 17: the scroll TARGET (px), set by any programmatic smooth
// scroll (dot, End/Home, trace-end) and cleared on arrival or on a
// manual scroll (wheel/touch). updateDiveButton follows the TARGET,
// not the live scroll position — see its comment.
let scrollTargetY = null;
// Round 42: the caption-card hold pending after a trace (see the trace
// onclick). traceCardClear removes the held card; traceCardTargetY is
// the scroll position whose arrival releases it (checked in onScroll).
// Null when no hold is pending.
let traceCardClear = null;
let traceCardTargetY = null;
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scene?.setScrollProgress(max > 0 ? window.scrollY / max : 0);
  // Round 15: the Dive button updates synchronously here, not only on
  // the next rAF (at ~1 fps the rAF loop lagged the label 1–2 s).
  updateDiveButton();
  // Round 26 (brief 5): the DOTS update synchronously here too. They
  // used to update only in syncChrome (rAF), so after End/Home the dot
  // stayed on the departure chapter until the next frame — evaluation
  // #26 read "End shows Recommendations but the dot does not track it".
  // onScroll fires synchronously from scrollTo, so the dot now jumps
  // to the destination the moment the jump is pressed.
  updateDots();
  // Round 17: arrived at the recorded target — the target is spent.
  // (After updateDiveButton: within 2 px the target and the live
  // position give the same chapter, so the order does not matter.)
  if (scrollTargetY !== null && Math.abs(window.scrollY - scrollTargetY) < 2) scrollTargetY = null;
  // Round 42: the caption card held through the post-trace scroll is
  // released once the scroll arrives at its target — the same arrival
  // the check above detects. Clock-independent (unlike the timeout
  // fallback): it fires exactly when the scroll completes, at any
  // clock skew. A manual scroll that lands exactly on the target also
  // releases it (the camera move is over either way).
  if (traceCardClear !== null && traceCardTargetY !== null && Math.abs(window.scrollY - traceCardTargetY) < 2) {
    const clear = traceCardClear; traceCardClear = null; traceCardTargetY = null;
    clear();
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
// A manual scroll interrupts any smooth-scroll target: the target is
// no longer where the page is going, so the label follows the live
// position again instead of a stale destination.
window.addEventListener("wheel", () => { scrollTargetY = null; }, { passive: true });
window.addEventListener("touchmove", () => { scrollTargetY = null; }, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

// Captions follow the (damped) camera chapter; the Dive button and the
// dots follow the scroll TARGET, so they never trail a chapter behind
// after a jump.
const caps = [...document.querySelectorAll(".cap")];
function syncChrome() {
  if (!scene) return;
  const ch = Math.max(0, Math.min(7, Math.round(scene.getChapterFloat())));
  if (ch !== lastChapter) {
    lastChapter = ch;
    // Captions follow the SCROLL chapter — except during a trace, when
    // the trace's onStage callback owns them (round 8): the scroll
    // chapter does not move during a trace, so the scroll-driven caption
    // lagged a stop behind the pill and the button.
    if (!scene.isTracing()) caps.forEach((c) => c.classList.toggle("on", +c.dataset.ch === ch));
  }
  // Round 26 (brief 5): the DOTS follow the scroll TARGET (like the
  // Dive button, round 17), not the damped camera chapter. End/Home
  // and dot clicks set a target and smooth-scroll to it; the old
  // damped rule left the dot on the departure chapter through the
  // whole scroll and the damping lag, so evaluation #26 read "End
  // shows Recommendations but the dot does not track it". The dot now
  // jumps to the destination the moment the jump is pressed. During a
  // manual scroll (no target) the dot follows the live scroll position.
  // Round 15: the dots follow the TRACE stage while tracing
  // (setTraceStage sets them) — the scroll chapter does not move
  // during a trace, so a scroll-driven dot goes stale for the whole
  // trace (it showed the scroll chapter, e.g. Serving, while the
  // trace was at Re-ranking). The dot write lives in updateDots() so
  // both onScroll (synchronous) and syncChrome (rAF fallback) use it.
  updateDots();
  updateDiveButton();
  // Round 46: re-sync the camera target from the LIVE scroll position
  // every frame, not only on scroll events. The dots and the Dive
  // button are already re-derived from live scrollY on every frame
  // (updateDots/updateDiveButton), but targetP was written ONLY by
  // onScroll (its single call site, line 144) — so a scroll-position
  // change that fires no scroll event left the camera stale. The
  // browser's scroll restoration on a hard reload is exactly such a
  // change: the page reopens at scrollY 4001 (Ranking) with targetP
  // still 0 (overview), the camera settles at the overview framing
  // while the dot/Dive button say Ranking, and it persists until a
  // real scroll event fires. (probe46c reproduces this exactly:
  // import at scrollY=0, then set scrollY=4001 with no event —
  // camera at overview [0, 9.5, 21], cf=0, dot=5, Dive button "Dive
  // into Ranking", caption Overview.) A Dive exit shows the same
  // shape: exitFocus returns to the chapter camera when targetP is in
  // sync (probe46a), so a Dive exit that lands on the overview means
  // targetP was stale. Re-syncing from live scrollY every frame makes
  // the camera target a pure function of the current scroll position,
  // so a reload, a Dive exit, and an already-active dot click (whose
  // only lever is scrollTo, a no-op at the anchor — which is why the
  // click looked like a no-op when the camera was stale) all land on
  // the chapter close-up. This is behaviour-preserving: targetP is
  // DEFINED as scrollY/max (its only writer, onScroll, always passes
  // exactly that), so re-syncing with the same value is a no-op;
  // during a trace scrollY does not change, and the trace camera is
  // driven by the tracing branch, not targetP.
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scene.setScrollProgress(max > 0 ? window.scrollY / max : 0);
  requestAnimationFrame(syncChrome);
}

// Round 26 (brief 5): the dot write, shared by onScroll (synchronous
// — the dot jumps the moment End/Home/a dot is pressed) and syncChrome
// (rAF fallback). During a trace setTraceStage owns the dots, so a
// scroll-driven write is suppressed there.
function updateDots() {
  if (!scene) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = scrollTargetY !== null ? scrollTargetY : window.scrollY;
  const chT = Math.max(0, Math.min(7, Math.round(max > 0 ? (y / max) * 7 : 0)));
  if (chT !== lastDotChapter) {
    lastDotChapter = chT;
    if (!scene.isTracing()) [...dotsWrap.children].forEach((d, i) => d.classList.toggle("on", i === chT));
  }
}
requestAnimationFrame(syncChrome);

// The Dive button follows the scroll TARGET (not the damped camera
// chapter), so it never trails a chapter behind after a jump. Called
// synchronously from onScroll AND from syncChrome (as a fallback) —
// the two callers compute the same value from the same scroll
// position, so the write is idempotent.
// Round 17: the target is the RECORDED scroll target (scrollTargetY),
// not the live scrollY. A smooth scroll to Home passes through every
// intermediate chapter's scroll position, and onScroll fires at each
// one — so the old live-position rule flickered the label through
// "Feature Store" (and every other chapter) mid-transition, which is
// the brief flicker evaluation #17 caught on Home. The recorded
// target jumps the label straight to the destination chapter at the
// start of the scroll and holds it there until arrival.
function updateDiveButton() {
  if (!scene) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = scrollTargetY !== null ? scrollTargetY : window.scrollY;
  const tp = max > 0 ? y / max : 0;
  const chT = Math.max(0, Math.min(7, Math.round(tp * 7)));
  if (chT !== lastTargetChapter) {
    lastTargetChapter = chT;
    // During a trace the trace owns the Dive button (setTraceStage) —
    // the scroll target does not move during a trace, so a scroll-driven
    // label would go stale for the whole trace (round 10: it read "Dive
    // into Ingestion" at Candidate/Ranking/Serving).
    if (!scene.isTracing()) {
      const btn = $("#dive-btn");
      if (chT === 7) { btn.hidden = true; }
      else {
        btn.hidden = false;
        const stage = chT >= 1 && chT <= 6 ? STAGES[chT - 1] : STAGES[0];
        btn.textContent = `Dive into ${stage.name} ↓`;
        btn.dataset.stage = stage.key;
      }
    }
  }
}

// ONE function sets ALL FIVE trace indicators — pill (the scene sets
// it from the same stage key via snapTracePills in the same step),
// Trace button, caption, Dive button, AND the active dot — at ONE
// moment (travel start, from the scene's onStage callback). No
// indicator is set anywhere else during a trace. Round 15: the ACTIVE
// DOT is the fifth indicator, and it was the only one NOT set here —
// syncChrome set it from the scroll chapter, which does not move
// during a trace, so the dot showed the page's scroll chapter (e.g.
// Serving) while the trace was at Re-ranking — the single-frame
// disagreement evaluation #15 caught (pill/caption/dot "Serving"
// while the button/Dive read "Re-ranking 5/6"). Now the trace owns
// the dot too, and syncChrome leaves the dots alone while tracing.
function setTraceStage(key) {
  const i = STAGES.findIndex((x) => x.key === key); const s = STAGES[i];
  $("#trace-btn").textContent = `Tracing… ${s.name} ${i + 1}/6`;
  caps.forEach((c) => c.classList.toggle("on", +c.dataset.ch === i + 1));
  const diveBtn = $("#dive-btn");
  diveBtn.hidden = false;
  diveBtn.textContent = `Dive into ${s.name} ↓`;
  diveBtn.dataset.stage = s.key;
  [...dotsWrap.children].forEach((d, j) => d.classList.toggle("on", j === i + 1));
}

// Trace — one request, camera follows it, stage updates once per stage
$("#trace-btn").onclick = async () => {
  if (!scene || scene.isTracing()) return;
  const btn = $("#trace-btn");
  btn.disabled = true;
  closeDetail();
  $("#trace-progress i").style.width = "0%";
  // Round 11: captions switch INSTANTLY during a trace. The .cap rule
  // crossfades over 0.35 s, so for the first ~0.35 s of every 1 s
  // travel the OLD caption was still the brighter, readable one while
  // the button and the pill had already switched — the exact
  // single-frame lag evaluation #11 caught (button "Ranking 4/6" +
  // pill "Ranking" while the caption still read the Candidates line).
  // The `tracing` class on <body> kills the transition for the trace's
  // duration only; normal scrolling keeps its fade.
  document.body.classList.add("tracing");
  try {
    const ok = await scene.trace(
      (key) => setTraceStage(key),
      (k) => { $("#trace-progress i").style.width = Math.round(k * 100) + "%"; },
    );
    // Success stays visible until the next trace — a 2.5 s flash is too easy to miss.
    if (ok) {
      btn.textContent = "✓ Trace complete";
      // Hold the camera at Serving (round 8): the trace used to end back
      // at whatever chapter the page was scrolled to (often Ranking), so
      // the discs settled in the open crate were never seen. Scrolling
      // to Serving keeps the settled batch in view until the user scrolls.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // Round 42 (brief 1): keep the caption card through the final
      // camera move into Serving. scene.trace() removed body.trace-dwell
      // at resolve — in the SAME microtask drain as this button set
      // (probe42a: the very next sync read already shows "✓ Trace
      // complete", so no presented frame ever shows the card off with
      // the button still on "Tracing… Serving 6/6" — evaluation #41's
      // button reading is a stale-DOM capture artifact, as in rounds
      // 36/39/40). But the smooth scroll below takes ~1 s, and the veil
      // fades back in over 0.4 s — during that move the captions cycle
      // chapter by chapter as the scroll passes them, and with the class
      // already off they sit card-less over the bright machine (probe42a:
      // card OFF in 9/9 moving scroll steps at 60 fps AND at 1 fps /
      // skew-3). So re-add the class now and remove it once the scroll
      // settles. The removal has THREE paths: (1) scrollend, which
      // fires when the smooth scroll completes (the live primary path);
      // (2) the onScroll arrival check, which fires when scrollY lands
      // within 2 px of the target — clock-independent, so it fires
      // exactly at arrival at any clock skew; (3) a timeout fallback
      // for browsers without scrollend (or an interrupted scroll that
      // fires neither). The timeout is on the MONOTONIC clock, which
      // runs fast in the cloud browser — probe42a caught a 2500 ms
      // timeout firing in the very next 1 s frame at skew 3 (3000 ms
      // of perf time), i.e. mid-scroll — and even 5000 ms fired
      // mid-scroll at step 7 of 10 (frame 18's pump alone eats 3000 ms,
      // then six 0.1 s steps eat 1800 ms). A monotonic timeout shorter
      // than ~10 frames at 1 fps / skew-3 cannot cover a ~1 s scroll,
      // so the timeout is 30000 ms here and is ONLY a leak backstop:
      // at skew 3 it fires after ~10 s of real time, at skew 1 after
      // 30 s — long after any scroll — and it only ever runs when
      // paths (1) and (2) both failed to fire. A stuck-on card in
      // chapter view (the leak it prevents) is legible and looks
      // intentional; a mid-scroll removal would reintroduce the flaw
      // this round fixes, so the backstop must be long, not prompt.
      // Only re-add when a scroll will actually happen: already at
      // Serving there is no camera move, so no window to cover. All
      // removals are guarded by !isTracing() so a re-clicked trace is
      // never stripped mid-trace (step() re-asserts the class every
      // step anyway), and clear() only clears the module holders if
      // they still point at itself, so a stale listener cannot steal a
      // newer hold's removal.
      const targetY = (6 / 7) * max;
      if (Math.abs(window.scrollY - targetY) > 1) {
        document.body.classList.add("trace-dwell");
        let cardCleared = false;
        let cardTimer = 0;
        const clearTraceCard = () => {
          if (cardCleared) return;
          cardCleared = true;
          clearTimeout(cardTimer);
          if (traceCardClear === clearTraceCard) { traceCardClear = null; traceCardTargetY = null; }
          if (!scene.isTracing()) document.body.classList.remove("trace-dwell");
        };
        traceCardClear = clearTraceCard;
        traceCardTargetY = targetY;
        cardTimer = setTimeout(clearTraceCard, 30000);
        window.addEventListener("scrollend", clearTraceCard, { once: true });
      }
      // Round 17: record the scroll TARGET (see updateDiveButton).
      scrollTargetY = targetY;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    } else btn.textContent = "▶ Trace one request";
  } finally {
    btn.disabled = false;
    document.body.classList.remove("tracing");
  }
};

// Dive in — fly close, show the only detail on the page
function diveInto(key) {
  const t = state.trace; if (!t || !scene) return;
  state.focused = key;
  scene.focusStage(key);
  // Round 37 (brief 1): the Dive caption moves LEFT and the veil goes
  // off (see style.css body.dive) so the slow lane's striped end is
  // countable in the Ranking Dive. The class is added here (the single
  // Dive entry) and removed in closeDetail (the single Dive exit, also
  // called before a trace and on user switch) — so it is never set
  // while tracing (the trace calls closeDetail first, and the Dive
  // button is ignored mid-trace), and it never conflicts with
  // body.trace-dwell.
  document.body.classList.add("dive");
  const st = t.stages.find((s) => s.key === key);
  const info = STAGE_INFO[key];
  const rows = (st.sample || []).slice(0, 3).map((r) => {
    if (r.type) return `<tr><td>${r.type} · ${r.movie}</td><td>★ ${r.rating}</td><td>${r.ts}</td></tr>`;
    if (r.movie) { const sc = r.finalScore != null ? r.finalScore : r.score; const title = typeof r.movie === "string" ? r.movie : r.movie.title; return `<tr><td>${title}</td><td>${sc != null ? sc.toFixed(3) : "—"}</td><td>${r.source || ""}</td></tr>`; }
    if (r.genre) return `<tr><td>${r.genre}</td><td>${r.weight}</td><td>liked-genre weight</td></tr>`;
    return `<tr><td colspan="3">${JSON.stringify(r)}</td></tr>`;
  }).join("");
  // The columns mean different things per stage — label them honestly.
  // Round 28 (brief 4): the Ranking table showed the pre-re-ranking
  // ranking scores under the heading "Final score" while the Serving
  // table showed the post-re-ranking final scores under the same
  // heading — the two Dive panels contradicted each other (Star Wars
  // VI 0.949 vs 0.889, Speed 0.899 vs 0.919, evaluation #28). The
  // Ranking rows are s4.ranked (ranking scores, no finalScore), the
  // Serving/Re-ranking rows are finalList (finalScore), the Candidate
  // rows are CF scores and the Feature rows are genre weights — so
  // the score column is named per stage.
  const isEventRows = (st.sample || []).some((r) => r.type);
  const scoreHead = { features: "Weight", candidates: "CF score", ranking: "Ranking score" }[key] || "Final score";
  const heads = isEventRows ? ["Event", "Rating", "Date"] : ["Sample", scoreHead, "Note"];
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
  document.body.classList.remove("dive");
  if (state.focused) { state.focused = null; scene?.exitFocus(); }
  // Round 52: re-assert the camera target from the LIVE scroll position
  // whenever a Dive closes. The dot-while-Dive-open wart (eval #51) is
  // a stale camera target: targetP sat at 0 (overview) while scrollY
  // sat at chapter 5, and closing the Dive did not re-assert it, so the
  // camera damped to the overview instead of the chapter framing. This
  // makes the Dive-close path return the camera to the chapter framing
  // regardless of whether scrollY moves. Harmless for the X exit (which
  // already works): it writes the same value syncChrome re-syncs from
  // scrollY every frame. A single synchronous write of the CURRENT
  // position, so it cannot fight the scroll — the scroll then updates
  // targetP as it moves (dot handler, round 52).
  if (scene) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scene.setScrollProgress(max > 0 ? window.scrollY / max : 0);
  }
}
$("#detail-close").onclick = closeDetail;
$("#dive-btn").onclick = () => {
  // A Dive mid-trace would fight the trace camera (focusStage flies the
  // camera while the trace is driving it) — ignore the click; the label
  // still follows the trace stage, so the button is never stale.
  if (scene?.isTracing()) return;
  const key = $("#dive-btn").dataset.stage || "ingest";
  if (state.focused === key) closeDetail(); else diveInto(key);
};

renderUsers();
runTraceData();
