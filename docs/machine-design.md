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
  (large, bright, with a glow trail) travels the line over 21 s with a
  2.5 s dwell at each module, the camera frames the batch centre, and each
  disc visibly changes state — the feature tag FLIES IN from the crane and
  clips on over ~1 s during the rack dwell, the score tab STAMPS ON with a
  white flash during the Ranking dwell, then it settles into a crate slot
  at Serving with the crate open on arrival. The actions are animated, not
  pre-attached: a ~15px square that is already there teaches nothing.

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
- **Form:** three GLASS input pipes (CF / Content / Popular) pour candidate
  discs into a wide OPEN basin — no lid, so the pipes pour in visibly. A
  merge gate funnels them into one stream. A counter gauge reads the count
  dropping (48 → 33) from the basin's SIDE, where it cannot hide the gate.
- **Mechanism visible:** the three pipes are transparent (0.35) so the
  discs pouring inside them are seen; the basin glass is pale and thin
  (0.18), and the merged pool is a TALL glowing column (0.5 high) whose
  side reads from the front camera — a thin horizontal pool seen edge-on
  is invisible. Swirling discs show through the column wall. An open
  merge RAMP in front of the basin carries large glowing gate discs
  (radius 0.3) visibly cycling down it onto the belt, and an open overflow
  trough carries the excess away into a drain box — a demo disc loops
  down it every ~3 s, so the drain is always seen in motion.
- **Open up:** the basin is already open; dive flies in close to the pool,
  the ramp gate and the overflow trough.
- **Viewer should conclude:** "three sources pour in, one shortlist comes
  out, the rest drains away."

### 4. Ranking — the Sorting Scale
- **Form:** the belt passes under a scanning arch. A big analog gauge
  needle swings to each disc's real score; a large high-contrast stamp
  prints the score on a tag on the disc; past the arch the stream re-sorts
  itself onto STEPPED lanes — the best ride a raised rail bridge (+0.45,
  with supports), mid stays on the belt, the slowest run in a lowered side
  trough (−0.2, beside the belt: the belt is solid, so a trough cannot run
  through it). Tall emissive divider rails (0.28 high, emissive 1.6)
  separate the lanes; the bridge is a thick 0.16 slab with a bright
  emissive front edge, and the trough has tall 0.16 glowing yellow lips and
  a mid-grey floor — the round-3 rails (0.18, emissive 0.9) read as thin
  bars and the trough vanished against the dark floor, so a browser tester
  mistook the Candidate pipes for the lanes.
  The chapter camera is reframed to centre the lane stretch (target x≈6.5),
  not just the arch. Ranking removes nothing (33 in, 33 out); the cut
  happens later, at Re-ranking.
- **Mechanism visible:** scanner arch + gauge + telescoping stamp piston
  (the head is never a floating cube) + LARGE score tabs (1.1 wide, thick
  bright border, tilted up — every scored disc carries one) + stepped-lane
  re-sort with a decisive speed split (1.6× / 1.0× / 0.5×). Height
  separation reads from the front camera; a Z split foreshortens to ~0.28
  units on screen while discs are ~0.55 wide, so three Z lanes collapse
  into one visible file. Inside the arch, the scoring formula is a physical
  balance beam with three brass weights: 0.65 CF, 0.15 popularity, 0.20
  quality, lit by an interior light when the cover opens.
- **Open up:** the arch cover opens to show the balance beam and weights.
- **Viewer should conclude:** "every candidate is measured and stamped;
  the best pull ahead on a high rail, the slowest drop into a trough;
  nothing is removed here."

### 5. Re-ranking — the Arranging Carousel
- **Form:** a rotating carousel with 10 slots under an open RING lid
  (annulus, inner radius 1.15): from the 28° chapter camera a solid lid
  hides the whole platform; through the ring's hole the platform stays
  visible at rest. Discs arrive in ranked order; the carousel turns and
  spacing arms swap slots so no two same-genre discs sit adjacent
  (diversity). A freshness spring pushes newer discs forward. A policy
  floor bar (minimum-height bar) rejects discs below it.
- **Mechanism visible:** carousel rotation; the rotation PAUSES during each
  swap so the exchange is readable, and the swap always happens at the
  FRONT — the two discs rise 1.7 (clearing the ring plane by 0.88 world
  units at rest, 1.14 expanded — a full disc-height above the lid) along a
  thick bright arc (0.12 tube, y=1.45) over a SLOW 3 s, every ~6 s (3 s
  rotate + 3 s swap, 50% duty). Two glowing posts flank the front slot so
  the eye is already there when the pair rises. Four of the ten slots hold
  short grey discs below the bar (not two), so a drop comes roughly every
  ~10 s of sim time. The floor bar at the front rim with a big kicker
  paddle (0.8 s swing) visibly flicks short discs off down an open discard
  chute into a BIG grounded bin (1.1 wide, on a plinth down to the floor,
  bright emissive interior, tall thick pink rim); the fall is GOLD (a pink
  disc on the pink chute was camouflaged), slides the whole open trough
  over 2 s, and lands inside the bin. A gold disc is always staged on the
  chute, so the drop mechanism is visible even between drops. A freshness
  spring pulses.
  **Coordinate-space lesson (round 4):** the fall disc used to be a child
  of the scene with hand-written "world" chute endpoints — but the module
  group scales 1.3x and lifts +0.45 on chapter expansion, so those numbers
  were module-local values masquerading as world coords, and the fall dived
  into the platform and behind the bin, invisible. NEVER hand-write world
  coords for anything inside a scaled/lifted module group: the fall disc
  is now a child of the module group, its path is module-local throughout,
  and the chute endpoints are derived from the chute's own transform
  (`chuteGroup.localToWorld` → `m.group.worldToLocal`) at build time.
- **Open up:** the ring lid lifts to show the slots, swap arms and floor bar.
- **Viewer should conclude:** "the order is rearranged for variety and
  freshness, and anything below the bar is dropped."

### 6. Serving — the Dispatch Dock
- **Form:** a packing station. The top-10 discs are placed into a delivery
  crate in order; the crate is stamped "served in X ms" and sent down a
  dispatch chute toward the viewer (the recommendations). No separate timer
  dial — the latency already lives in the stage pill, one pill per chapter.
  The return pipe leaves from here back to Ingestion.
- **Mechanism visible:** crate packing in a SHALLOW open crate — walls
  only 0.45 high, the 10 discs sit on a packing riser and their tops clear
  the rim by 0.30 at rest, and the front wall is a VISIBLE wooden
  drawbridge permanently folded down facing the chapter camera, so the
  packed crate reads as heaped with goods from the settled view (the old
  0.85 walls buried the discs below the rim, visible only through
  0.28-opacity glass; and the round-3 folded GLASS front wall was invisible,
  so the crate front read as a solid brown wall — the riser face). The
  riser is narrower than the crate (1.2 vs 2.0), so the front corners stay
  open. There is NO crate lid: the discs protrude, so a lid would rest on
  them and the stamp head would pass through it. The stamp presses on a
  1.5 s beat with a 1.02-unit stroke (rest 2.4, press 1.38), travelling
  visibly down ONTO the top disc on a telescoping piston under a taller
  frame; a big gold disc loops down the dispatch chute in one continuous
  2.5 s slide (no static hold, no fade mid-chute), and a green token loops
  up the return pipe, so both flows are seen in motion.
- **Open up:** the crate is already open (no lid, front wall down); dive
  flies in close while the stamp keeps pressing on its 1.5 s beat.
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
- Trace: 21 s with a 2.5 s dwell at each module, stage counter,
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

## Round 4 (2026-12-03, ?v=17) — the fall path was in the wrong coordinate space
- Ground truth before this round: a dense 1 s screenshot burst proved the
  loop runs live (rotation, stamp, chute disc, belt all move), and a Node
  harness running the real scene.js proved swaps/drops fire in code — so
  the missing swap/drop were real geometry bugs, not sampling artifacts.
- Re-ranking: the fall disc is now a module-group child with a
  module-local path whose endpoints come from the chute's own transform;
  gold staged + fall discs (pink-on-pink was camouflage); bin rebuilt
  bigger (1.1), grounded on a plinth, bright emissive interior, tall thick
  rim; swap 3 s / lift 1.7 / every ~6 s with glowing exchange-slot posts;
  4 short discs instead of 2, so drops come ~2x as often.
- Ranking: divider rails 0.28 high at emissive 1.6, bridge slab 0.16 with
  a bright emissive front edge, trough lips 0.16 glowing yellow, mid-grey
  trough floor.
- Serving: front wall is an opaque wooden drawbridge (the folded glass
  panel was invisible); riser narrowed to 1.2; stamp beat 2 s → 1.5 s.
- Smoke: 43/43 assertions in /tmp/smoke/smoke4.mjs, run in BOTH the rest
  state and the expanded (chapter-settled) state — the fall disc's world
  position tracks the chute's true world line with 0.000 deviation, swaps
  clear the ring by 0.88 (rest) / 1.14 (expanded) world units, every fall
  ends inside the bin footprint. Lesson: never hand-write world coords
  for objects inside a scaled/lifted group — derive them from the
  transform, and assert world-space behaviour in both rest and expanded
  states, because the harness at rest cannot see expansion bugs.
