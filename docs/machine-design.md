# RecSys 3D — Machine Redesign

## The problem with v2
The stages are abstract shapes (funnel, rings, bars, tower) — animated icons.
They decorate the flow; they don't explain it. A viewer who can't read the
labels learns nothing about what each stage DOES.

## The metaphor: a recommendation factory
One production line on a factory floor. Raw material enters at the left,
finished goods leave at the right. The goods are the movies themselves:
small discs (one per title) that physically travel a conveyor through six
machine modules. Each module visibly transforms the goods — what goes in,
what the mechanism does, and what comes out different must all be readable
from the geometry alone, with no text.

Line layout (left → right, x = -12 … 12, conveyor at y ≈ 0.4):
- A continuous conveyor belt runs the whole line, carrying the discs.
- Above the line, a return pipe carries feedback tokens back to the start.
- The trace is no longer an abstract orb: a highlighted 5-disc gold batch
  (large, bright, with a glow trail) travels the line over 18 s with a
  ~1.5 s dwell at each module, the camera frames the batch centre, and each
  disc visibly changes state — a feature tag during the rack dwell, a score
  tab during the Ranking dwell, then it settles into a crate slot at Serving
  with the crate open on arrival.

## Per-module design (form = function)

### 1. Ingestion — the Hopper
- **Form:** a wide funnel hopper on top of the line. Event tokens (small
  chips: green = like, red = dislike, blue = view) rain in from above and
  the funnel narrows them into one orderly stream onto the belt.
- **Mechanism visible:** a grate at the funnel neck checks every token as
  it passes through. The real intake drops nothing (15 in, 15 out), so
  there is no reject stream — the dedup arm sits parked.
- **Open up:** the hopper's front panel swings open on a hinge to reveal
  the grate and the parked dedup arm.
- **Viewer should conclude:** "many messy inputs go in, one clean checked
  stream comes out; nothing is dropped here."

### 2. Feature Store — the Parts Rack
- **Form:** a tall warehouse rack with labeled bins (genre, recency,
  popularity). A picker crane arm travels the rack.
- **Mechanism visible:** as each disc passes, the crane picks a feature
  "part" from the matching bin and clips a colored tag onto the disc.
  A clock dial on the rack shows point-in-time: the arm picks the bin
  matching the event's timestamp.
- **Open up:** the rack door opens to show the bins inside, each with its
  feature name, and the crane's rail.
- **Viewer should conclude:** "each item gets extra information attached
  from storage; the right version is picked by time."

### 3. Candidate Generation — the Three-Way Merge
- **Form:** three input pipes (CF / Content / Popular) pour candidate discs
  into a wide basin. A merge gate funnels them into one stream. A counter
  gauge reads the count dropping (48 → 33).
- **Mechanism visible:** the three pipes dip into a GLASS basin with a
  bright green merged-liquid pool and swirling discs visible from the
  chapter camera; a merge gate at the front-bottom guides the shortlist out
  as one stream (large glowing gate discs cycle down it), and an open
  overflow trough carries the excess away into a drain box — a demo disc
  loops down it every ~3 s, so the drain is always seen in motion.
- **Open up:** the basin cover lifts to show the pipes joining, the pool,
  the merge gate with discs cycling down it, and the overflow trough.
- **Viewer should conclude:** "three sources pour in, one shortlist comes
  out, the rest drains away."

### 4. Ranking — the Sorting Scale
- **Form:** the belt passes under a scanning arch on a 1.9-wide belt. A big
  analog gauge needle swings to each disc's real score; a large
  high-contrast stamp prints the score on a tag on the disc; past the arch
  the stream re-sorts itself into three WIDE lanes with painted dividers —
  the best discs speed ahead at 1.6× in the far lane, the slowest crawl at
  0.5× near. Ranking removes nothing (33 in, 33 out); the cut happens
  later, at Re-ranking.
- **Mechanism visible:** scanner arch + gauge + telescoping stamp piston
  (the head is never a floating cube) + score tabs + speed/lane re-sort.
  Inside the arch, the scoring formula is a physical balance beam with
  three brass weights: 0.65 CF, 0.15 popularity, 0.20 quality, lit by an
  interior light when the cover opens.
- **Open up:** the arch cover opens to show the balance beam and weights.
- **Viewer should conclude:** "every candidate is measured and stamped;
  the best pull ahead; nothing is removed here."

### 5. Re-ranking — the Arranging Carousel
- **Form:** a rotating carousel with 10 slots. Discs arrive in ranked
  order; the carousel turns and spacing arms swap slots so no two
  same-genre discs sit adjacent (diversity). A freshness spring pushes
  newer discs forward. A policy floor bar (minimum-height bar) rejects
  discs below it.
- **Mechanism visible:** carousel rotation; the rotation PAUSES during each
  swap so the exchange is readable, and the swap always happens at the
  FRONT — the two discs rise ~1 unit along a thick bright arc over ~1.5 s.
  The floor bar at the front rim with a kicker paddle visibly flicks short
  discs off down a pink open discard chute into a pink-rimmed bin (a drop
  roughly every ~5 s, bright pink, tumbling); a freshness spring pulses.
- **Open up:** the carousel lid lifts to show the slots, swap arms and
  floor bar.
- **Viewer should conclude:** "the order is rearranged for variety and
  freshness, and anything below the bar is dropped."

### 6. Serving — the Dispatch Dock
- **Form:** a packing station. The top-10 discs are placed into a delivery
  crate in order; the crate is stamped "served in X ms" and sent down a
  dispatch chute toward the viewer (the recommendations). No separate timer
  dial — the latency already lives in the stage pill, one pill per chapter.
  The return pipe leaves from here back to Ingestion.
- **Mechanism visible:** crate packing (glass walls + glass lid, so the
  packed discs are visible from the settled chapter camera too) + stamp
  pressing on a ~1 s cycle whenever the crate is full or open + a big gold
  disc looping down the dispatch chute + a green token looping up the
  return pipe, so both flows are seen in motion.
- **Open up:** the crate lid opens AND the front wall folds down, so the
  10 packed discs are visible; the stamp presses on a ~1 s cycle.
- **Viewer should conclude:** "the finished ten are packed, stamped and
  shipped; clicks flow back to the start."

## The open-up interaction
- Click a module (or Dive button): its front panel / lid animates open
  (hinge swing or lift, ~0.8s), the camera flies in close, the internal
  mechanism is revealed and animates (crane moves, sorter pushes, carousel
  turns), and the detail card appears with live numbers.
- Close: panel closes, camera flies back to the chapter view.
- The mechanism must be visible WHILE closed too (form communicates), and
  the open state must show HOW (mechanism communicates).

## What stays from v2
- 8-chapter scrollytelling, camera flies stage to stage, one caption at a
  time, bottom dock (users, Trace, Dive, dots, progress).
- Data engine (js/recsys.js, js/data.js) unchanged; live measured ms.
- Trace: 18 s with a ~1.5 s dwell at each module, stage counter,
  persistent "✓ Trace complete".
- One 3-line pill per stage, rendered on top of all geometry
  (depthTest off, pulled toward the camera), so no module can cover a pill;
  captions over clear space; time-based damping (dt), not per-frame lerps;
  ?v cache-busting (bump on every deploy).
- The GLB stage models are RETIRED (static icons) — the machine is built
  procedurally in Three.js so parts can move and open. Do not delete the
  GLB files; just stop loading them.

## Clarity evaluation (how we know it works)
For each module, a first-time viewer who cannot read any text must be able
to answer: (1) What goes in? (2) What happens inside? (3) What comes out
different? Test in the browser: show each module closed, then open, and ask
what it does; then trace one disc through the whole line and ask what
changed at each step. Pass = the geometry alone gives the right answer.
Report per-module pass/fail with what the viewer said, not just a score.
