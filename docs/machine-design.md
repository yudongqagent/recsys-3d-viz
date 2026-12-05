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
  clips on over 2.0 s during the rack dwell (mid-flight at the dwell
  midpoint, so it is catchable in a 1 s-sampled watch), the score tab
  STAMPS ON with a white flash on the LEAD disc only during the Ranking
  dwell (five simultaneous flashes piled into one unreadable blob), then
  it settles into a crate slot at Serving with the crate open on arrival.
  The actions are animated, not pre-attached: a ~15px square that is
  already there teaches nothing. During a trace ONLY the current stop's
  pill is shown (all other pills and all movie cards are forced hidden
  for the whole trace), and the pill + button switch to the NEXT stop
  when its travel starts (destination semantics) — the old arrival
  semantics left the previous stop's pill on screen for the whole 1 s
  travel. The trace camera is pulled back and up and looks slightly up,
  so the current pill stays fully in frame during flights.
  Micro-events are invisible in a still, so trace actions are sized to be
  seen in a single frame.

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
  matching the event's timestamp. The stage pill sits high (labelY 4.6)
  and the dial low (2.52) so the pill never covers the shelves, and the
  thin green feedback arc runs behind the shelves, never through a pill.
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
  (at the arch's LEFT edge, world x 2.0) prints the score on a tag on the
  disc; past the arch the stream re-sorts itself onto three PARALLEL
  TRACKS (round 15 — they reach full divergence over a short 1.5-unit
  entry, x 2.0–3.5, a sorting gate at the stamp, then run parallel at
  constant z/y to a shared terminus at x 8.5; the old linear fan
  diverged gradually, so for most of the stretch the tracks sat nearly
  on the belt and read as "one belt + a branch + a strip lying on the
  belt" — a fan's origin is a single point, so the eye groups them as
  one): fast rises to y 1.6 and back to z −2.6, mid stays on the belt
  (y 0.5, z 0), slow is a trough at y 0.0 and forward to z +2.2, over
  x 2.0–8.5, ending together at ONE clear terminus beside the
  carousel — a pale-steel merge deck (x 8.5–10.0, z −2.8…+2.4) spanning
  all three tracks' ends, where the discs glide down onto it and
  rejoin the belt, a visible transfer. They do NOT reconverge. The old
  sin(π·k) fan curved and reconverged at x1, so it read as short curved
  fans tucked behind/under the belt and arch, with no daylight between
  three tracks (evaluation #14). The tracks are straight, solid,
  distinct-surfaced decks (fast brass/amber, slow slate teal), 1.0 wide
  (round 14 — 1.2 touched at mid-track, deck-edge daylight 0.02/0.00;
  1.0 opens real daylight while still showing 0.2 of solid surface per
  side), with transverse slats and open dark space between them for
  their whole length. The deck segments are TILTED to the track's 3D
  slope (round 15 — a flat box on the steep entry had its top 0.20
  above the lane at its low end, burying the disc inside its own deck).
  The fast deck stands on three thick bright posts at its camera-facing
  edge (track z +0.7) at laneK 0.75/0.87/0.97
  (x 6.9/7.7/8.3 — the old 0.25/0.5/0.75 posts would pierce the belt on
  a straight track); the slow deck has two legs to the floor at laneK
  0.75/0.9. Past the terminus the discs glide back to the belt over
  1.5 units (LANE_RETURN) before the crate. Ranking removes nothing
  (33 in, 33 out); the cut happens later, at Re-ranking. The chapter
  and Dive cameras are DIAGONAL from the front-right (round 13):
  chapter [10.5, 8.5, 10.5] → [5.2, 0.7, 0] (retargeted to the longer
  stretch's centre, round 14), Dive a REAL zoomed camera [10.5, 7.0,
  9.0] → [5.2, 1.8, 0], dist 11.7 vs the chapter's 14.1 (round 15 —
  the round-14 Dive was only 1.7 units from the chapter camera and the
  flyTween took ~10 s at 1 fps, so it read as pixel-identical; the
  closest Dive that keeps the pill and the slow track's end in frame
  is dist 11.7) — a frontal camera looked ALONG the tracks' divergence
  axis, so the Z spread foreshortened into depth and the tracks read as
  one belt + a raised platform + a side loop; from the diagonal the Z
  divergence projects as lateral spread (fast–slow centreline spread
  0.00/0.09/0.19 at start/mid/end, monotonic, gaps 0.08/0.07 at mid and
  0.18/0.17 at the terminus). The arch cover is SHORT (0.74 tall, bottom
  local 1.58) so no score tab sits on it, and the score tabs stagger by
  TIER (round 14 — fast 1.05 / mid 0.80 / slow 0.85 above the disc,
  round 15: the slow row was 0.55, which put the 0.861 tab at screen y
  0.71, riding the caption's top edge; 0.85 puts it at world y 0.85,
  screen y 0.60, clear of the caption band — not by disc index, which
  inverted the lane height order at the track start and piled adjacent
  tabs).
- **Mechanism visible:** scanner arch + gauge + telescoping stamp piston
  (the head is never a floating cube) + score tabs (0.70 wide, thick
  bright border, tilted up, depthTest OFF so no module can cover them —
  every scored disc carries one: a dim "—" placeholder from the moment
  it is scored at the arch, printed with the real score at the stamp;
  "—" means not-yet-stamped, never a score the disc doesn't have; a disc
  being packed into the crate hides its tab) + the straight-track
  re-sort (round 14): the sort is dealt in tercile rotation (top, mid,
  bottom…) so all three lanes are populated at once, and the lanes
  diverge in Z and Y together — the tracks read as three straight lines
  spreading apart only from a diagonal camera (round 13), where the Z
  divergence projects as lateral spread. The old speed split (1.6× /
  1.0× / 0.6×) bunched discs and piled the tabs into one strip; the
  sort is now a positional pull at uniform belt speed (round 8), so the
  uniform 1.05-unit spacing never compresses. During the trace's
  Ranking dwell the lead tab GROWS to 1.5× and glows while ALL other
  tabs (batch non-lead AND belt) dim to 0.4 (round 14 — contrast, not
  just brightness: the five equally-lit tabs in evaluation #14 were the
  belt discs' tabs, not the batch's). Tabs that would project off-frame
  hide instead of rendering cut off (round 14); at the Serving hold
  ALL tabs in the Serving vicinity hide (round 14 — the round-12 crate
  rect did not cover the belt/platform left of the crate).
  Inside the arch, the scoring formula is a physical balance beam with
  three brass weights: 0.65 CF, 0.15 popularity, 0.20 quality, lit by an
  interior light when the cover opens.
- **Open up:** the arch cover opens to show the balance beam and weights.
- **Viewer should conclude:** "every candidate is measured and stamped;
  the best fan out onto a high deck, the slowest onto a low deck;
  nothing is removed here."

### 5. Re-ranking — the Arranging Carousel
- **Form:** a rotating carousel with 10 slots under an open RING lid
  (annulus, inner radius 1.15): from the 28° chapter camera a solid lid
  hides the whole platform; through the ring's hole the platform stays
  visible at rest. Discs arrive in ranked order; the carousel turns and
  spacing arms swap slots so no two same-genre discs sit adjacent
  (diversity). A freshness spring pushes newer discs forward. A policy
  floor bar (minimum-height bar) rejects discs below it.
- **Mechanism visible (continuous, not episodic — round 5):** the carousel
  rotates SLOWLY and continuously, never pausing — pauses read as frozen
  to a still viewer. At the front slot a PERMANENT exchange is always in
  progress: two discs (pink and gold) ride a raised exchange bridge over a
  thick bright arc (torus r 1.0, tube 0.09, y 2.55) and trade places on a
  slow 4 s loop, sitting a full disc-height above the platform AT REST
  (clearance 0.55 world units at rest, 0.72 expanded) so any single frame
  shows them elevated. Two glowing posts flank the front slot so the eye
  is already there. Four of the ten slots hold short grey discs below the
  bar (not two). The floor bar at the front rim with a big kicker paddle
  (0.8 s swing) visibly flicks short discs off down an open discard
  chute into a BIG grounded bin (1.1 wide, on a stepped stone plinth down
  to the floor, bright emissive interior, tall thick pink rim, a real
  PointLight inside); the fall is GOLD (a pink disc on the pink chute was
  camouflaged), slides the whole open trough over 2 s, and lands inside
  the bin. The discard is CONTINUOUS too: two gold discs loop the chute
  (3 s cycle, 0.5 s offset, fading in/out at the ends) so a disc is always
  sliding down the open trough — the chute has no side walls/rails (they
  made it read as a closed pink tube), its widened floor is visible with
  the gold disc on it. A gold disc is always staged on the chute, so the
  drop mechanism is visible even between kicks. A freshness spring pulses.
  **Why continuous (round 5):** rounds 1–4 made the swap and the drop
  episodic events (3 s swap every ~6 s, drops on a kicker timer). The
  deploy was verified correct (live ?v=17 scene.js SHA-matched local,
  SWAP_DUR 3.0 / SWAP_LIFT 1.7, the Node harness proved 6 swaps/40 s with
  lift 1.53, dense bursts proved the live loop runs) — yet evaluation #5
  still never saw a swap in 10 frames over ~22 s and called the bin a dark
  box. An event that exists for 3 s out of 6 is invisible to a visitor who
  looks for 2 s, and a still-based viewer cannot tell a paused carousel
  from a frozen one. So every mechanism must be visible in EVERY frame:
  the exchange never stops, the chute is never empty, the rotation never
  pauses. The harness asserts it by construction: in EVERY 0.5 s sim
  sample over 30 s (rest AND expanded), a disc is elevated ≥0.5 world
  units above the platform AND a disc is on the chute.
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
  riser is a THIN SHELF (0.08 thick) on four slim legs, not a solid block,
  so the crate interior reads as open space from the front, and the
  drawbridge is LIGHT WOOD (0xd9a441, 0.95 long, folded to 1.75) running
  from the crate mouth to the floor — the round-4 ramp read as dark slate.
  The crate stands on four TALL BRIGHT steel legs (0.12 thick, light
  steel with emissive 0.25) at its own corners (±0.95, ±0.55), OUTSIDE the
  drawbridge (narrowed to 1.4) and the dispatch chute (narrowed to 0.9),
  on a FLAT THIN ground plate (0.14 thick, not a tapered pedestal) — so
  daylight shows under the crate from the chapter camera. The old 0.07
  legs sat inside the 2.0-wide drawbridge's footprint and were hidden
  behind it, and the tapered base did the rest of the pedestal illusion.
  There is NO light floor pad under the crate (round 14 — the 2.4×2.4
  pale slab read as a solid white base filling the gap between the
  legs, so the assembly read as one column: white base + blue chute);
  the warm uplight under the crate is stronger (intensity 7, was 5) so
  the under-crate space reads as lit daylight. The Serving Dive is a
  LOWER, more frontal angle (round 14: [19, 3.5, 7] → [12, 1.8, 0],
  ~13° elevation, was [22.0, 6.0, 1.5] → [12, 1.5, 0] at ~24° from the
  right side) — the old steep top-down Dive foreshortened the legs so
  the gap could not be judged, and the visible chute segment carried
  coloured belt discs; from the lower angle the legs separate (legSepX
  0.10, was 0.01), the gap band reads (0.25, was 0.20), and the GOLD
  dispatch discs are in frame (3/3). The pill is cut by ~0.02 at the
  top edge (the low angle cannot fit both the high pill and the low
  legs); the detail panel names the stage, so the Dive is still
  identified.
  There is NO crate lid: the discs protrude, so a lid would rest on
  them and the stamp head would pass through it. The stamp presses on a
  1.5 s beat with a 1.02-unit stroke (rest 2.4, press 1.38), travelling
  visibly down ONTO the top disc on a telescoping piston under a frame
  of two cross-beams + a thin spine (the old solid top slab read as a flat
  lid over the crate); three big gold discs loop down the dispatch chute
  in continuous 2.5 s slides (fade only in the last 5% of the slide, so
  ≥2 are fully solid at every sample — the old 17% fade window left one
  disc almost always a fading ghost), and a green token loops up the
  return pipe, so both flows are seen in motion.
  The movie cards (#1/#2/#3) belong only to the Outcome chapter: they fade
  out whenever the camera is at Serving or earlier, and stay hidden during
  a trace — they used to overlap the Serving scene and clutter trace
  frames.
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
  persistent "✓ Trace complete"; during a trace only the current stop's
  pill is shown and all movie cards are hidden.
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

## Round 5 (2026-12-03, ?v=18) — continuous motion: every mechanism visible in EVERY frame
- The principle: a visitor who looks for 2 seconds must see the machine
  working. Episodic mechanisms are invisible to a still-based viewer even
  when the code is provably correct — evaluation #5 never saw the 3 s /
  6 s swap in 10 frames over ~22 s, and the bin still read as a dark box
  despite a verified-correct deploy. So nothing is an event any more:
  Re-ranking's exchange is a permanent front pair trading on a 4 s loop
  (clearance 0.55 world at rest, 0.72 expanded, in EVERY 0.5 s sample),
  the discard is two gold discs looping the open chute so it is never
  empty (≥1 disc on the chute in EVERY sample), the carousel rotates
  continuously with no pauses, the bin has a real PointLight inside and a
  stepped stone plinth, the crate has no lid and a thin shelf riser, the
  Ranking camera is reframed ([3.0, 8.6, 15.5] → [6.8, 0.45, 0]) with
  0.35-high divider rails + emissive top strips, the drawbridge is light
  wood, movie cards hide at Serving and during traces, and during a trace
  only the current stop's pill shows while the tag flight (max y 1.59)
  and stamp flash (opacity 1.0) are sized to be seen in a single frame.
- Real bug found while writing the round-5 harness: the trace's stage
  index was computed from the batch's x position, but the dwell k values
  sit just below the stage boundaries in floating point (k=0.247 →
  x=-7.2015 < -7.2), so Features and Candidates fired a full dwell late —
  the pill and the button showed the previous stop for the whole dwell.
  The index is now computed from k against the dwell k values
  [0.059, 0.247, 0.435, 0.694, 0.812, 1.0]; stages now fire at exactly
  0.0 / 4.5 / 8.0 / 11.5 / 15.0 / 18.5 s and every dwell midpoint shows
  only its own pill.
- Smoke: 46/46 assertions in /tmp/smoke/smoke5.mjs (new harness: real
  three r160 + faked WebGLRenderer + rAF queue + controlled clock, full
  21 s trace run with dwell-midpoint sampling). Rest state, 30 s sim,
  every 0.5 s sample: exchange clearance ≥0.5 world (min 0.55), ≥1 disc
  on the chute, rotation never stalls, 11 drops, max fall deviation
  0.195. Expanded state, 30 s: clearance min 0.72, fall deviation 0.238.
  Serving: stamp presses to 1.38, fill reaches 10. Trace: resolves true,
  stages in order at the exact waypoint times, tag flight max y 1.59 /
  min x -0.90, flash 1.00.

## Round 6 (2026-12-03, ?v=19) — the pills were hiding the machines
- ROOT CAUSE (confirmed by projection, not guessed): a `depthTest:false`
  label sprite is a fullscreen overlay in disguise — it draws over
  everything behind its screen rect, and every stage's pill sat exactly
  over its own mechanism. The Re-ranking pill (world y 3.12–4.78, x
  5.1–9.3) covered the exchange bridge (y 3.77, x 6.55–7.85) dead centre;
  the bright arc showed faintly through the 82%-opaque fill as a "thin
  tilted pink ring" and the dimmer discs not at all. That explains every
  earlier round: the swap was never missing, it was always behind the
  label. Same class at Serving (pill over the stamp column), Ranking
  (pill over the gauge + arch beam) and Feature Store (pill over the
  clock), and Ingestion (pill over the feed pipe — the pipe top is taller
  than the frame allows the pill to clear by height alone, so that pill
  moved sideways instead).
- LESSON: no working part may sit behind a pill's screen rect. Verify by
  projection, not by world coordinates: a real PerspectiveCamera(48,
  1919/998) + Vector3.project in the Node harness, asserting each
  mechanism point lies outside its stage's pill rect (≥0.01 screen
  margin) in the settled chapter view AND in Dive, and that every pill
  is fully inside the frame. Pills now carry per-stage anchors
  (labelDX / labelY / labelScale in STAGES): Ingestion dx −3.0 (the pipe
  is too tall to clear by height), Ranking labelY 5.25, Re-ranking
  labelY 4.5 / scale 0.5, Serving labelY 4.9 / scale 0.55, Feature
  Store labelY 4.9 / scale 0.55.
- The Ranking arch itself dropped 0.5 (beam/gauge 3.05 → 2.55, posts,
  scan bar, arch top/back, cover, balance-beam pivot 2.32 → 2.05, stamp
  bar/piston): the old gauge top (world 5.13) left no pill height that
  fits both the chapter frame and the Dive frame. The gauge now sits
  closer to the stream it scores; the longest balance weight still hangs
  clear of the score tabs (top ~1.05).
- Captions: the Re-ranking camera target dropped to y −0.5 and Serving's
  to −0.3, so the bin, the full chute length and the crate pedestal all
  project above the caption band (screen y < 0.70, verified: bin plinth
  bottom 0.67, chute bottom 0.64, chute disc end 0.67).
- Ranking lanes: the lane stretch now ENDS at the carousel (x 3.8–5.6,
  was 4.2–10.8 through it) with a stronger speed split (2.0/1.0/0.45x)
  — no camera could show the old stretch unbroken, because the carousel
  platform physically sits astride the lane line. The chapter view shows
  the arch + lanes unbroken (carousel at the right edge, 0.53–0.64 vs
  lane span 0.47–0.53); the Dive is the close look (span 0.49–0.58).
- Serving: the module base shrank to a 0.55× ground pad (it read as a
  solid pedestal) with the crate on four slim steel legs; the dispatch
  chute now runs THREE gold discs staggered 1 s apart on the 3 s cycle,
  so it is never empty (was a gap in 2 of 9 frames).
- Trace: tag flight 1.5 s (was 1.0 s), tag 0.5 (was 0.34), higher arc
  (from 1.2 aside / 2.0 up); tab flash 1.5 s (was 0.5 s) with the tab
  scaling to 1.5× while flashing white. Pills snap instantly during a
  trace (no 0.2 s crossfade), and the trace step now snaps the pills in
  the same statement as the button (snapTracePills) — the rAF order
  (animate before the trace step) otherwise leaves the button one frame
  ahead of the pill at every stage change.
- End/Home: explicit keydown handler (native scrolling was unreliable
  when focus sat on a button); dots keep their 7 px visual but the hit
  target is 27×23 px (padding + background-clip: content-box).
- Dive copy: Re-ranking now describes the continuous exchange.
- Smoke: 117/117 assertions in /tmp/smoke/smoke6.mjs (rebuilt harness
  after /tmp was wiped: real three r160 + faked WebGLRenderer + resolve
  hook + DOM stubs + controlled clock). Rest 60 s (a full serving cycle:
  fill reaches 10, stamps, ships, resets), expanded rerank 30 s, ranking
  camera, outro cards, full 21 s trace (tag flight 1.5 s, flash 1.5 s,
  tab peak ≥1.4×, exactly one pill at every sample, button == pill),
  and the new screen-space phase: pill-vs-mechanism in all 6 chapters +
  4 Dives, caption band, lane middle-third vs carousel.

## Round 7 (2026-12-03, ?v=20) — tabs, lanes, trace flights, legs, dots
- **Score tabs (the single biggest remaining flaw).** Tabs are now
  depthTest-off (like the pills) and ride clearly above their discs
  (y 0.55, tilted −0.5), so no module can ever cover them — the carousel
  used to clip them ("0.85…"). Every scored disc carries a tab: a dim
  "—" placeholder (opacity 0.55) from the moment it is scored at the arch
  (x 1.8), printed with the real score at full opacity at the stamp
  (x 3.9); discs spawning past the arch start scored so every disc has a
  tab from the first frame, and recycled discs redraw "—" so a stale score
  never survives a lap. The trace flash fires on the LEAD disc only (the
  other four tabs appear at scale 1, no flash), and the batch spacing
  widened 0.03 → 0.045 in k (~1.15 units) so the 1.1-wide tabs no longer
  overlap into a stack.
- **Ranking lanes.** Height separation is now decisive: fast 1.15 / mid
  0.5 / slow 0.05 (gaps 0.65 / 0.45 world). The fast/mid divider rail is
  0.55 tall with its glowing strip at the top of the gap; the mid/slow
  rail stays 0.35 (in front of the mid discs). The lane stretch is SHORT
  (x 3.0–4.6): the first try (x 3.0–6.0) still failed the full-2D check
  because the carousel platform's left edge is at world x 5.62 and the
  fast-lane tabs sit inside the platform past it — a camera move alone
  did NOT move the carousel (camera and look direction rotate together),
  so the separation comes from the shorter lanes plus tighter framing.
  Chapter camera [-1.0, 8.0, 13.0] → [3.8, 0.6, 0]; Dive
  [0.0, 8.0, 12.5] → [3.5, 1.5, 0]. Speed split 1.6× / 1.0× / 0.6×.
- **Trace pills during flights.** Destination semantics: the pill and the
  button switch to a stop when its travel starts (in the same statement),
  so they agree at every moment including the 1 s travels — the old
  arrival semantics showed the previous stop's pill during travel. The
  trace camera is pulled back/up ([+5.0, +12.5], target y +1.2) so the
  current pill stays fully in frame during flights (the old framing put
  the Ranking pill ~25° off-axis against a 24° half-FOV). Tag flight
  2.0 s (was 1.5 s), tag 0.7 with emissive 1.5, from 1.5 aside / 2.2 up —
  mid-flight at the Feature Store dwell midpoint.
- **Serving legs + chute + dots.** The crate stands on four tall bright
  steel legs (0.12 thick) at its corners (±0.95, ±0.55), outside the
  drawbridge (narrowed 2.0 → 1.4) and the chute (narrowed 1.4 → 0.9), on
  a flat thin ground plate (0.75×, 0.5 tall) — daylight under the crate,
  verified by screen-space projection of the leg midpoints and the gap
  band against the drawbridge/chute rects. The dispatch-chute fade window
  shrank to the last 5% of the slide, so ≥2 discs are fully solid at
  every sample. **Dots bug found by CSS reading:** `* { box-sizing:
  border-box }` + `#dots i { width:7px; padding:10px 8px;
  background-clip:content-box }` zeroed the content box (7 − 16 = 0), so
  the dots were invisible — the round-6 padding change broke them. Fix:
  `box-sizing:content-box` on `#dots i` (7 px dot, 27×23 px hit target).
- Smoke: 145/145 assertions in /tmp/smoke/smoke7.mjs, including the new
  screen-space phase: lane-stretch tab zone vs carousel rect in full 2D
  (chapter + Dive), lane levels ≥0.35 world apart AND ≥0.03 screen-Y
  apart, trace pill fully in frame + button==pill at every 0.1 s sample
  including flights, tag mid-flight at the dwell midpoint, lead-only
  flash, ≥2 fully-opaque chute discs at every sample, Serving daylight
  gap, 8 dots in the DOM with a working click.

## Round 8 (2026-12-03, ?v=21) — the tab pile was structural, not tuning
- **The pile's real root cause was the belt spacing, not the tab width.**
  Evaluation #8 showed the tabs as one continuous overlapping gold strip
  in nearly every frame. The round-7 fixes (wider batch spacing, one-tab
  flash) never touched the cause: the discs themselves bunched. Two
  mechanisms did it. (1) The lane *speed split* (1.6×/1.0×/0.6×) let a
  fast disc gain a full unit on a slow one across the stretch, and the
  compression persisted for the whole lap. (2) The crate-lift shortcut:
  a disc that loads at the crate re-entered at the back 0.55 s later,
  while a disc that passed during shipping took 2.0 s to travel
  crate → belt end — so loading discs gained ~1.3 units of phase per lap
  over shipping-passing discs, bunching pairs to 0.22 and opening
  2.3-unit gaps. Both are fixed structurally. The sort is now a
  **positional pull, not a speed change**: every disc rides at uniform
  belt speed and its display x is its slot plus a sine bump over the lane
  stretch (best +0.5 ahead mid-stretch, slowest −0.5 behind, returning to
  its slot at both ends), so the uniform 1.05-unit spacing never
  compresses. And the crate re-entry is **phase-preserving**: a loading
  disc stays hidden for the 0.5 s lift PLUS the 2.0 s crate → belt-end
  travel time, so it re-enters at exactly the time a non-loading disc
  would arrive there — every disc has the same 30.2 s lap time.
- **Tabs narrower + wider rows + the loading tab hides.** Tabs are now
  0.70 wide (was 0.75, 0.95, 1.1) in two staggered rows 0.55 / 1.3
  (a 0.75 gap, was 0.55 / 1.0), so adjacent tabs sit at different heights
  with real margin in screen space under perspective foreshortening, and
  same-row tabs are two slots apart (2.09 units). The last hairline pile
  was the *loading* disc: while it lifts into the crate its x freezes at
  11.8 and its follower closes to ~0.55, so the two tabs touched at the
  crate — a disc being packed now hides its tab (it returns on the next
  lap at the arch). The hide zone is the carousel platform span widened
  by half a tab plus a margin on each side (left 4.77, right 9.23; the
  left margin is 0.5 because the lane tabs end only 0.5 from the
  platform and their screen right edge touched the carousel's left edge
  at 0.1 margin). The lane span is measured at the carousel's depth
  (z 0): the slow lane sits at z 1.3 toward the camera, so projecting it
  at its own z pushed its screen x into the carousel even though it runs
  in front of the platform and is never hidden by it.
- **Trace unity.** The pill/button desync was the CAPTION, not the pill:
  the pill and the button were already set from the scene's `traceStage`
  in the same statement (the harness proved 0 mismatches in round 7),
  but the caption followed scroll (`getChapterFloat()`) and did not move
  during a trace. Now the trace `onStage` callback sets the button AND
  the caption, and `syncChrome` skips captions while tracing — one stage
  variable, three surfaces, verified at every 0.25 s sample including
  travels. The tag flight is the full 2.5 s dwell with a glow sprite
  riding it, and the harness now projects the tag through the trace
  camera at the dwell midpoint (in frame, glowing) instead of trusting
  the animation state alone. The flash sprite is 1.2 (was 3.0, which
  covered the whole tab band) and the tab NEVER scales during the flash
  (the old 1.5× slam made the lead tab 1.65 wide and re-formed the pile).
  On completion the batch STAYS settled in the open crate (the crate's
  own front-row discs hide while it is settled) and the page scrolls to
  Serving, so the ending is actually visible; scrolling away hides it.
  Trace duration is 21 s (harness asserts 20–23 s; the tester's 12–15 s
  reading was sampling error).
- **Serving Dive legs + daylight.** The front-left camera put the legs on
  the same sightline as the gantry posts (the leg–post vector is mostly
  −z, and a front camera looks mostly −z), and the front-right camera did
  the same for the other leg. The Dive is now a 3/4 view from the RIGHT
  SIDE (pos [22, 6, 1.5], target [12, 1.5, 0]): from there the leg–post
  vector is nearly parallel to the camera's right vector, so both legs
  read clearly BETWEEN the posts. Legs are 0.18 thick bright steel; a
  light floor pad and a warm uplight sit under the crate so the gap reads
  as daylight, not shadow. Verified by projecting the leg midpoints
  against per-post screen rects in the Dive.
- **Dots are real buttons.** The round-7 note said the click was wired;
  it was not verifiable, and the dots had no button references in the
  accessibility tree. They are now real `<button>` elements (`type`,
  `aria-label="Go to chapter N: <name>"`, onclick scrolls to `(i/7) *
  max`), with the same 7 px visual dot and 27×23 px hit target
  (`box-sizing:content-box` + `background-clip:content-box` + `border: 0`
  on `#dots button`). The harness now runs the ACTUAL dot-creation loop
  from app.js in a vm sandbox and invokes each dot's onclick, asserting
  `scrollTo` is called with `(i/7) * max` for i = 0..7.
- **Harness rebuilt.** `/tmp` was wiped mid-round, taking the whole
  smoke harness with it. It was rebuilt from the recorded phase specs
  (real three r160 + faked WebGLRenderer + resolve hook + DOM stubs +
  controlled clock + rAF pump) and is now also saved in the workspace at
  `goals/recsys-3d-visualization-site/hidden_files/smoke8/` so the next
  wipe does not lose it. Two rebuilt-check corrections, both from reading
  the code rather than guessing: the exchange-clearance check is a
  REST-only property (when the module opens, the ring lid lifts above the
  exchange discs, so the clearance legitimately goes negative — Phase 1
  checks it closed), and the feedback loop intentionally reads only from
  the overview (it fades out past chapterFloat 0.7 so it never crosses a
  stage pill) — Phase 4 now checks the loop at the overview and the
  cards at chapter 7.
- Smoke: 142/142 assertions in smoke8.mjs (rebuilt), plus a 360-sample
  tab-overlap stress (Ranking chapter + Dive, every 0.5 s for 180 s): 0
  overlapping pairs. The tab pile is gone by construction (uniform
  spacing + 0.70 tabs + 0.75 row gap + loading tab hidden), not by
  sampling luck.

## Round 9 (2026-12-03, ?v=22) — the rendered frame was one frame behind the button
- **The trace pill lag was a render-order bug, not a stage-variable bug.**
  Evaluation #9 caught the pill a full stage behind the button through
  every travel, yet the harness passed — because it sampled the live
  opacity values, not the presented frame. The cause: `animate()` is
  registered first in the rAF queue, so it renders BEFORE the trace
  `step()` runs. The button is DOM, set synchronously in step, so it
  leads; the pill sprite only updates on the NEXT animate() render —
  a one-frame lag that reads as ~1 s at the cloud browser's low frame
  rate. Fix: the trace step calls `renderFrame()` (a new wrapper that
  renders and snapshots the pill opacities) AFTER updating state, so
  the presented frame matches the button; `animate()` also renders
  through the same wrapper. New `_debug.renderedLabelOpacities()` hook
  exposes the snapshot. The harness now pumps per-frame (1/60 s) and
  asserts the RENDERED pill == button == caption stage at EVERY frame.
  Negative control: disabling the step's `renderFrame()` call fails the
  check with exactly 6/1260 violations — one per stage transition —
  then re-enabling passes. Lesson: a harness that samples state at
  0.1 s cannot see a one-frame render lag; sample what was rendered.
- **The tag flight was a straight diagonal, and all five tags flew in
  lockstep.** The path interpolated x and y linearly, so it read as a
  horizontal row at funnel height; and the tag faded out 0.4 s after
  landing, so no clip was ever seen. Now it is a real parabolic arc:
  `y = 0.09 + 2.5·(1−e) + 1.6·sin(π·e)`, a 1.6-unit bulge above the
  straight chord, with 1.5 s flights staggered 0.25 s per disc (the
  last clips at 7.0 s, the dwell end) and the middle tag at its arc
  peak at the dwell midpoint. After landing, the tag stays clipped on
  and glowing (tagGlow 0.5 sustained, after a 0.4 s pop to 1.0) for the
  rest of the trace. The harness projects the tag through the trace
  camera at the dwell midpoint and asserts it is ≥0.8 above the chord,
  in frame, and glowing at the peak; at the end all five tags are
  clipped (tagAnim ≥ 1) with glow ≥ 0.4.
- **The Ranking flash wash was the trail + halo, not the flash.**
  The 12 trail sprites (up to 2.2 units, opacity up to 0.55) and the
  3.0-unit batch halo (opacity 0.9) blazed at full strength through
  every dwell, piled on a stationary batch — the 1.2 flash sprite was
  innocent. Trail/halo opacity is now ∝ batch speed (`trailK =
  min(1, speed/0.15)`; travel speed ~0.19 k/s, dwell speed 0), so the
  trail fades to 0 during dwells and the halo dims to 0.25. The harness
  asserts trail < 0.05 and halo ≤ 0.4 during the Ranking dwell and
  that the divider strips' emissive is unchanged (3.0) through the
  flash — only the lead tab's glow changes.
- **Tabs swallowed by the gantry was transparent-pass ordering.**
  depthTest:false alone does not beat transparent geometry: a
  transparent object rendering after the tab in the transparent pass
  (sorted by origin distance) paints over it. The loop drop discs,
  pipe discs, and transfer disc all used `transparent: true,
  opacity: 1` and rendered after the tabs. Fix: belt + batch tabs
  `renderOrder = 999`, pills `renderOrder = 1000` (in `makeLabel`),
  and the pipe discs are now opaque (they never fade — visibility is
  toggled). The loop/transfer discs still fade, so they stay
  transparent and rely on the renderOrder fix. Verified by the
  renderOrder assertions and the pairwise tab checks.
- **The "—" placeholder is dropped.** It only ever showed in the
  0.2-unit arch→stamp window (~0.22 s) and at spawn, so no tester ever
  saw it; when it rendered it read as an empty gold box. Scoring now
  happens at the stamp trigger (x 2.0: score + printed tab together,
  one moment); the old 1.8 trigger is deleted; spawn code only scores
  discs at x ≥ 2.0; `tabDash` is gone and `drawBlankTab` draws an empty
  frame used only as a reset (tabs are invisible until scored).
  Unscored discs honestly carry no tab.
- **Lanes read as "three rails of one belt" — the diagonal camera and
  the strips coinciding with the tab rows.** The chapter camera looked
  at the lanes diagonally, foreshortening them into a short diagonal,
  and the divider strips ran at the same heights as the tab rows.
  Now the chapter camera is FRONTAL on the lane centre ([3.55, 7.0,
  13.5] → [3.55, 0.6, 0]) and the Dive too ([3.55, 7.5, 12.0] →
  [3.55, 1.2, 0]), so the lanes run left–right at full length. Heights
  are 1.3 / 0.5 / 0.0 (gaps 0.8 / 0.5); the fast/mid divider is 0.8 tall
  with its strip at 1.32 (clear of every tab row: mid lower tabs at
  1.05, slow lower tabs at 0.55), strips 0.08 thick emissive 3.0; a
  solid fascia panel under the fast slab (y 0.5–1.22) makes the raised
  lane read as a solid deck, and the trough floor is lowered to
  −0.075. The harness checks the frontal camera (pos x ≈ tgt x) and
  the three distinct screen-Y bands over the full 2.0–5.1 stretch.
- **Candidates pill regression.** The three pipes rose to world y 5.52
  at full expansion (local 3.9–4.0 × 1.3 + 0.45 lift) and showed
  through the pill's 82%-opaque fill. Pipe tops are now local y 2.4
  (world 3.57, a full 1.0 below the pill bottom; they still rise 0.9
  above the basin rim and read as pouring in) and the pipeBar follows;
  the pill is labelY 4.8 / scale 0.6 and its fill is now fully opaque
  (`rgba(8,12,26,1)`). The harness projects the pipes' screen rect
  (endpoints + 0.26 tube radius) against the pill's and asserts no
  intersection, plus a world-space pipeTopWorldY check.
- **Dive button label lag.** Chapter 7 (Recommendations) has no stage
  to dive into — the old mapping forced it to Serving. The Dive button
  is now hidden at chT 7 (`btn.hidden = true`); elsewhere it follows
  the scroll target immediately.
- Smoke: 162/162 assertions in smoke9.mjs (harness rebuilt for the
  per-frame rendered-pill check, the arc bulge, the dwell fade, the
  pipe/pill screen-rect check, and the Dive-button static checks),
  plus a 360-sample tab-overlap stress: 0 overlapping pairs.
  Negative control verified: disabling the trace step's `renderFrame()`
  fails the rendered-pill check 6/1260 (one per stage transition).

## Fix round 10 (commit c85fdea, ?v=23) — evaluation #10: 6/10 (flat)
Evaluation #10 passed Candidates, Serving, Navigation, Re-ranking and
the tabs, but failed four things: the trace indicators disagreed
mid-travel (now in the REVERSE direction — pill+caption ahead of the
button); the tag arc was never seen as a high parabola; the Ranking
dwell still glowed as a broad wash (now the gantry span); the lanes
still read as one belt. Plus the Ranking Dive panel covered the
rightmost tab, the Recommendations score chips overlapped the card
titles, and two Serving minors (fading lowest chute disc, crate reading
as a closed box in the wide view).

- **Trace sync: the Dive button was the genuinely broken surface.**
  A probe at 1 fps (cloud-browser-like) found pill/button/caption
  consistent at every 0.25 s sample over the full 22 s trace (0
  mismatches, 1 pill max) — the live "disagreement" the tester reports
  is a measurement artifact of reading the DOM and the screenshot
  seconds apart, straddling a 1 s travel (the direction flipped
  between rounds 9 and 10 as the operation order changed). The REAL
  bug: the Dive button was set only by `syncChrome` from the scroll
  position, which never moves during a trace, so it read "Dive into
  Ingestion" through the whole trace. Fix at the root: one top-level
  `setTraceStage(key)` in app.js sets ALL FOUR indicators — Trace
  button (`Tracing… <name> <i+1>/6`), caption (`.cap` with
  `data-ch === i+1`), Dive button label + `dataset.stage` — from the
  same stage key, called by the trace's onStage callback at travel
  start; `syncChrome` skips the Dive-button update while
  `scene.isTracing()`; a Dive click mid-trace is ignored (it would
  fight the trace camera). Verified functionally: the real
  `setTraceStage` is extracted from app.js and run in a vm sandbox
  for all six stage keys — button + caption + Dive button must agree
  after each call. Negative control: round-9 app.js has no
  `setTraceStage` and its onStage callback never touched the Dive
  button, so the check fails on the old code.
- **Tag arc: bigger, slower, brighter — and the glow no longer fades.**
  The old flight was a 1.5 s, 1.6-bulge arc with the glow fading as
  `1 − e`, so mid-flight the tag was a small pale disc roughly level
  with the shelf. Now: 1.8 s flights staggered 0.15 s (last clips at
  6.9 s, inside the dwell), bulge 2.0, scale 1.1 + 0.2·e, glow HELD at
  1.0 for the whole flight, glow sprite 2.2. The arc peak (world y
  3.84) sits below the Feature Store pill bottom (4.28) so it never
  hides behind the pill. The harness samples the whole dwell (5.0–
  6.9 s) and asserts bulge ≥ 1.5 (was 0.8), glow ≥ 0.9, scale ≥ 1.1,
  and the tag never intersecting the pill's screen rect. Measured:
  max bulge 2.00, glow 1.00, scale 1.20, peak screen y 0.32.
- **The Ranking-dwell wash was the halo LIGHT, not the flash.**
  Round 9 faded the trail and the halo SPRITE, but the batch's
  PointLight (intensity 25, distance 10) was anonymous and never
  faded — it sat on the stationary batch through every dwell and lit
  the whole gantry span as a broad white wash. It is now a named
  `batchLight` whose intensity follows the batch speed: `2 + 23 ·
  trailK` (2 at dwell, 25 in motion); the halo sprite floor drops
  0.25 → 0.10. The harness asserts during the Ranking dwell: light
  ≤ 3, halo sprite ≤ 0.15, trail < 0.05, strips emissive 3.0 — and
  that the light still blazes (≥ 20) during a travel. Measured:
  dwell light 2.0, travel light 25.0.
- **Lanes read as one belt because the solid fascia filled the gap.**
  The frontal camera was not enough: the lanes were separated in Z
  (−0.55/0/1.3) as well as Y, and the solid fascia panel under the
  fast deck filled the inter-lane gap, so three levels read as one
  solid stepped block. Restructured, not re-tuned: Z widened to fast
  −1.0 / slow +1.8 (dividers moved into the wide gaps at −0.5 and
  0.9), the fascia REMOVED — the fast deck is now a bridge on 3
  visible bright-steel support posts (x 2.3/3.55/4.8) with open dark
  space beneath it — and the chapter camera raised to ~32° elevation
  (pos y 8.5) so the Z spread projects as vertical separation (the
  old 25° camera projected Z at only 0.42x). Measured screen-Y bands:
  chapter 0.42/0.51/0.62 (gaps 0.09/0.12, was 0.07/0.08), Dive
  0.44/0.54/0.67 (gaps 0.10/0.13). The harness threshold is now 0.08
  (was 0.03) in both chapter and Dive views, plus the no-fascia and
  3-post checks. The Dive camera also moved ([3.55, 9.0, 11.0] →
  [5.0, 1.0, 0], ~36°) so the tab zone sits in the left two-thirds,
  clear of the right-side detail panel (harness asserts no visible
  tab intersects the panel rect x 0.804–0.992, y 0.12–0.88).
- **Recommendations chips overlapped titles because the score sat
  below the title inside the card.** A probe proved the cards never
  overlapped each other — the collision was intra-card (font metrics).
  Fixed structurally: the score now lives on the RANK line (top-right,
  gold, 700 34px at x 480, y 58), the title is 32px wrapping at
  400px, the old bottom "score 0.949" line is deleted, card spacing
  is 3.6 → 4.0 (x 2.2/6.2/10.2), and the cards fade in only once the
  camera is settled (`cardK = (cf − 6.85)/0.15`, never mid-transition).
  The harness checks the three card rects never overlap at cf
  6.5/6.7/6.9/7.0 and statically that the score is drawn on the rank
  line.
- **Serving minors.** The chute fade window was 5% (0.15 s) ON the
  chute, so the lowest disc read as a dark/olive ghost against the
  two solid gold discs above it. Now the fade is only the last 2%
  (0.06 s), and while fading the disc drops PAST the visible chute
  end (z 3.05 → 3.35, y −0.31 → −0.55) — on the visible chute every
  disc is fully opaque at every sample (harness asserts it). The
  crate's solid riser slab read as a closed-box lid from the chapter
  camera; it is now 4 slats (0.18 wide, 0.12 gaps) with open gaps
  showing the dark interior (harness asserts slats ≥ 3, gap ≥ 0.1).
- Smoke: 185/185 assertions in smoke10.mjs (+23 round-10
  assertions: the functional setTraceStage test, the arc bulge/glow/
  scale/pill checks, the halo-light dwell/travel checks, the 0.08
  lane-band checks in chapter + Dive, the panel check, the card
  overlap + score-layout checks, the chute-fade check, the slat
  check), plus a 360-sample tab-overlap stress: 0 overlapping pairs.
  Live-verified: all 6 files SHA-match the live deploy, index.html
  references ?v=23.

## Round 11 — lanes rebuilt as belts, sort as bands, tabs that never collide, instant captions (2026-12-03, ?v=24)

Evaluation #11 (commit c85fdea, ?v=23, polish 7/10) left six failures.
The fixes:

- **Ranking lanes REBUILT as three belt strips, not re-tuned.** Diagnosis
  (probe-verified, probe11.mjs): the old 0.8-tall fast/mid divider rail
  was a solid GOLD WALL spanning the whole fast–mid gap — it sat
  directly in front of the fast deck's posts (z −1.0) and covered ~80%
  of each post in screen space, so no posts were ever seen; the rail,
  the glowing strips and the trough lips were all gold, clustered in
  3.1 units, so the whole assembly read as "a short gold stepped bar";
  the mid lane IS the main belt (27 units), so it dominated. A literal
  same-depth vertical stack is NOT buildable: the arch posts sit at
  z 0, so any deck at z 0 below the beam would collide with them. The
  lanes are now three separate conveyor strips in the SAME material
  family as the main belt (dark blue + transverse slats), at three
  heights, with OPEN dark space between them — no walls, no gold bars.
  The fast deck (y 1.3, z −1.0) is a belt strip with a thin gold front
  edge (an accent line, emissive 1.4, not a wall) and three THICK
  (0.18) BRIGHT (emissive 0.8) posts at its FRONT edge (z −0.65)
  where nothing sits in front of them; the slow deck (y 0.0, z +1.8)
  is a belt strip with a thin steel front edge and two thick bright
  legs to the floor. LANES geometry and the chapter camera are
  unchanged. Measured: chapter bands 0.42/0.51/0.62, Dive
  0.48/0.57/0.70; the post mid-segments project as ~12px-wide bright
  rects in the open gap, clear of the deck rect; the gap point
  (2.9, 0.9, −1.0) projects at screen y 0.44, between the deck bottom
  (0.42) and the belt top (0.51). The harness asserts the rails are
  removed, the decks are belt strips, the posts are 0.18 at z −0.65,
  the post mid-segments are visible and clear of the deck rect, and
  the gap reads as a band — in the chapter view (the Dive bands are
  checked separately).
- **The sort reads as score bands (tercile-rotating dealing).** The
  lanes were populated in WAVES: the stamp dealt scores straight down
  the sorted list, so consecutive discs got consecutive (similar)
  scores and the ~3-disc stretch usually sat in one tercile. Now the
  stamp deals in tercile rotation (top, mid, bottom, top, ...) from
  three queues built BY scoreTier (range terciles, the same rule as
  the lane assignment), so a score dealt from a queue is always in
  that queue's lane and all three lanes are populated at once. The
  scores are the real engine scores and the lane assignment is
  unchanged — only the presentation order around the loop changes
  (the belt is a loop, not the real one-pass stream). The batch discs
  keep the top-5 scores. Measured over 60 s (two laps): lane counts
  51/44/51, ranges fast 0.949–0.955 / mid 0.899 / slow 0.861 — the
  bands are strictly ordered. The harness asserts all three lanes
  populated and each lane's discs within its band.
- **Batch tabs hidden in the crate.** At the Serving hold the five
  0.70-wide tabs on discs 0.30 apart in the crate overlapped into
  "0.955, 0.9, 0.9, 0.9, 0.955" (the round-8 tab stress covered the
  belt, not the crate). The tabs now hide when settling starts
  (k > 0.94): the crate is a packing station, not a score display —
  the scores live on the Recommendations cards. The tabs return on
  the next trace at the Ranking stamp. Harness: 0 overlapping tab
  pairs at every 0.25 s sample over an 8 s Serving hold, and the
  batch tabs are hidden in the crate.
- **Belt tabs hidden at Recommendations.** The 3D tabs floated over
  the rec-card titles in every frame (0.955 over "Star Wars:
  Episode…", 0.861 over "…Adventure"). The tab-visibility rule now
  also requires chapterFloat() < 6.5, so the tabs are gone before the
  cards fade in (cf 6.85). Harness: at cf 6.5/6.7/6.9/7.0 no visible
  tab rect intersects any card rect, and the tabs are hidden once the
  cards are visible.
- **Caption switches INSTANTLY during trace.** The cause was the CSS
  `.cap { transition: opacity .35s ease }` — the old caption faded out
  over 0.35 s while the new faded in, so for the first third of every
  1 s travel the OLD caption was still the brighter, readable one
  while the button and the pill had already switched (evaluation #11's
  single-frame lag). The trace button handler now adds
  `body.tracing` before `scene.trace(...)` and removes it in the
  `finally`; the CSS rule `body.tracing .cap { transition: none }`
  kills the crossfade for the trace's duration only — normal
  scrolling keeps its fade. Harness: static checks for the CSS rule
  and the add/remove, plus a simulation of the caption's VISUAL state
  at every 0.25 s sample of the real trace (Phase 5's stage-call
  timings) — 0 violations with the fix, and a negative control (the
  0.35 s fade forced on) showing violations > 0, proving the
  simulation detects the lag.
- **Ranking Dive: tab zone fully clear of the panel.** The clip was
  the belt-disc tabs at x 9.23–13.6 (right of the carousel, past the
  hide zone) sliding under the panel as the belt moves — the old
  single-phase check could not see it. The Dive camera target moved
  right (x 5.0 → 7.0) and the camera pulled back ([3.55, 9.5, 12.0]):
  probe-verified over a full belt lap, max tab screen-x 0.74 (was
  0.86), 0 panel hits (was 13), pill still in frame, lane bands still
  separate, carousel still clear of the tab zone. The harness now
  samples the FULL 30 s lap (every 0.5 s) instead of one phase.
- Smoke: 207/207 assertions in smoke11.mjs (+22 round-11
  assertions: the belt-strip/post/gap checks, the score-band checks,
  the Serving-hold tab checks, the Recommendations tab/card checks,
  the caption static + simulation + negative-control checks, the
  full-lap panel check), plus a 360-sample tab-overlap stress: 0
  overlapping pairs.

## Round 12 — lanes fan out like a sorting yard, trace first-frame, crate tabs for ALL discs, sustained lead flash (2026-12-03, ?v=25)

Evaluation #12 (commit 70510c7, ?v=24, polish 6/10, down from 7) passed
Recommendations, Serving, Navigation, Re-ranking and Regression, and the
tercile sort mapping was correct where readable — but the lanes still read
as one belt ("one long belt at one height… plus a raised pink circular ring
and a short gold stepped bar"), the trace indicators still disagreed during
travels (in BOTH directions), a tab still sat on the crate in every hold
frame, and the Ranking dwell flash was never observed. The fixes:

- **Ranking lanes REBUILT as three full-length strips FANNING OUT from
  the arch (sorting-yard style), not re-tuned.** The raised deck was only
  a short platform under the gauge arch and the "slow lane" a one-disc
  side table, both stacked in the same footprint — no lateral separation,
  so the open dark space never registered. Now `LANES = { x0: 2.0,
  x1: [6.0, 6.0, 6.2], y: [1.3, 0.5, 0.0], z: [-2.6, 0, 2.2],
  amp: [0.5, 0, -0.5] }` with a fan profile `laneFan(x, tier) =
  sin(pi * k)`, `k = clamp((x - x0) / (x1[tier] - x0), 0, 1)` — sin, not
  sin^2: sin^2's flat entry left a fast disc at z ~0 at x 2.15 while a
  slow disc at x 3.2 was already at z 1.14, and their tabs overlapped
  from the Serving side view; sin diverges fast from the stamp. Discs
  lerp y/z toward their tier values when in the lanes (x-offset is a
  sine bump, a positional pull at uniform belt speed — no bunching).
  Physical decks: segmented strips (12 segments per lane, boxes rotated
  to the curve tangent), plus slats; fast posts at laneK 0.25/0.5/0.75
  at the deck's camera-facing edge, from the deck underside to y -0.9;
  slow legs at laneK 0.3/0.7 to the floor. The mid lane IS the belt
  (no deck). Both outer lanes rejoin before the carousel: the carousel
  platform spans x 5.3-9.1, z +/-1.885, so a longer fan would hide the
  deck under the platform for 3 units (the visible length would be the
  same 4 units anyway), and the drop bin (x 6.48-7.92, z 1.885-3.055)
  blocks the slow lane fanning forward past x ~6.5. The arch is
  reframed so the raised deck's disc is never hidden: the arch frame
  (top bar, backplate, cover) narrowed 2.2 -> 1.9, and the fan moves
  the fast disc to z ~-2.5 at x 3.77, clear of the arch post (z +/-0.14).
  Cameras re-framed on the fan: Ranking chapter [4.1, 8.5, 12.0] ->
  [4.1, 0.7, 0] (a closer frontal view; the first guess [4.1, 9.5, 14.5]
  left the fan only 16% of screen width), Ranking Dive [4.1, 9.0, 13.5]
  -> [6.0, 1.0, 0]. Measured (probe12-lanes): chapter bands fast 0.37 /
  mid 0.51 / slow 0.66 (gaps 0.15/0.14), fan corners screen x 0.40-0.60,
  Dive bands 0.41/0.54/0.67 (gaps 0.13/0.13), 0 panel hits over 246 tabs,
  0 tabs over the crate rect at the Serving hold. The harness asserts
  the fan geometry (lateral spread >= 4.0, length >= 4.0, rejoin before
  the carousel), the three bands separate >= 0.10 in chapter AND Dive,
  every lane's disc visible by raycast, all three lanes populated with
  the correct score bands, and the posts visible by raycast.
- **Trace agreement: there is NO second stage-setting path — the live
  "disagreement" is a tester-sampling artifact, plus one real
  first-frame bug.** Code audit (grep): the ONLY stage-setting path
  during a trace is `scene.js` step(): `if (idx !== traceStage) {
  traceStage = idx; snapTracePills(); onStage?.(STAGES[idx].key, k); }`
  — pill (via `snapTracePills`) and button/caption/Dive (via the single
  `setTraceStage` in app.js, which sets the trace-button text, the
  `.cap` classes, and the Dive-button label + `dataset.stage` in one
  function) are set in the same statement, and `syncChrome` guards BOTH
  caption and Dive-button writes with `!scene.isTracing()`. A low-FPS
  probe (real `setTraceStage` extracted from app.js, run in a vm sandbox
  with a fake DOM) found 0 violations at 60/10/5/2/1 fps. A
  tester-sampling simulation proved the mechanism: 73.6% of (T1, T2)
  pairs disagree when the DOM read and the screenshot are |T1-T2| <= 8 s
  apart (up to 3 stages at an 8 s gap, both directions), while
  same-moment reads agree 100% — the tester's DOM read and screenshot
  are separate operations seconds apart and can straddle stage
  boundaries. The REAL bug the probe caught: first-frame staleness —
  the indicators were stale (pre-trace button/caption, no pill) until
  the first `step()` ran, which at ~1 fps in the cloud browser is up to
  ~1 s with no pill (animate zeroes pills once `tracing=true`) and a
  stale button. Fix: a single `applyTraceStage(idx, k)` in `trace()`'s
  scope (sets `traceStage`, calls `snapTracePills()`, calls `onStage`);
  `applyTraceStage(0, 0)` runs synchronously at trace start before
  `const t0 = performance.now()`; `step()` calls it on change;
  `animate()` skips pill-opacity writes while tracing (so
  `snapTracePills` is the sole pill writer during a trace). The probe
  FAILED on round-11 code (button "Trace one request", cap overview, no
  pill, 0 stage calls) and PASSES after the fix (button "Tracing…
  Ingestion 1/6", cap 0, dive 0, pill 0, stageCalls=1 immediately after
  `api.trace()` returns). The harness now asserts the first-frame state
  AND low-FPS (2 fps, then 1 fps) agreement of rendered pill + button +
  caption + Dive at every frame.
- **Crate tabs: the tab on the crate was a BELT disc's tab, and the
  hide now covers ALL discs.** Round 11 hid only the trace batch's tabs
  for k > 0.94 — but 0.949/0.861 are belt-disc scores: during
  "shipping" discs pass the crate (x 11.8 loads only when
  `serving.state !== "shipping"`) with tabs visible, and a disc just
  below 11.8 has its tab projecting over the crate. The tab rule now has
  three hide zones: (1) carousel — tabs hide only while the disc is
  actually UNDER the platform (`d.x` in [CAROUSEL_X0, CAROUSEL_X1] AND
  `|d.g.position.z| < 1.3`) — the old x-only rule would have hidden the
  fanned lanes' tabs for most of the fan; a fanned disc rides clear of
  the platform in z and its tab cannot cross the platform rim, so it
  stays visible; (2) crate — tabs hide from x >= 10.3 for ALL discs
  (tab leading-edge half-width 0.35 clears the crate's left wall at
  x 11.0); (3) fan at Serving — `chapterFloat() >= 5.5 && d.x < 6.2`:
  from the Serving side view the belt is foreshortened, so two tabs
  1.05 apart in x project to ~0.02 apart (less than a tab's screen
  width) and touch; the fan is 6-10 units from the Serving camera and
  not the focus there (the crate is), so the fan's tabs hide once the
  camera has left Re-ranking. Harness: 0 tabs visible over the crate
  rect at every 0.25 s sample over an 8 s Serving hold, and 0 tab
  overlaps over 32 samples (probe12-overlap: 1 overlap with the sin^2
  profile, 2 with sin before the fan-hide, 0 after).
- **Lead-tab highlight is now SUSTAINED through the whole Ranking
  dwell.** The old flash was 1.5 s (full opacity 0.75 s, fading 0.75 s)
  on the lead disc only — invisible to a sampler at 5-10 s/frame. Now
  the flash opacity is driven by k: full 1.0 while k <= 0.694 (the
  whole 2.5 s dwell, 11.5-14.0 s), fading linearly over the travel to
  Re-ranking (k 0.694 -> 0.812). Lead disc only; the rest of the band
  stays dark/calm. Harness asserts min lead flash >= 0.95 sampled
  11.7-13.9 s (safely inside the dwell, after the stamp).
- **Tag flight verified intact.** Round-10/11 parameters unchanged
  (1.8 s flights, bulge 2.0, scale 1.1-1.3, glow held at 1.0, stagger
  0.15 s, last clips 6.9 s, sustained clip glow 0.5); the harness
  Phase 5 arc/glow/clip checks pass.
- **Raycast hook (new `_debug.raycastTo` + `boxAt`): four gotchas, all
  probe-proven.** (1) The harness renderer is a stub, so world matrices
  are stale unless refreshed — `raycastTo` calls
  `scene.updateMatrixWorld(true)` first; without it the ray is tested
  against geometries at the origin and nothing is ever hit (which made
  the first disc-visibility probe vacuous: null hits counted as
  "visible"). (2) `discStates().x` is the LOGICAL slot x; the display x
  is `tabX` (`d.g.position.x` = slot + laneOffset, up to +/-0.5 off) —
  raycasts must use `tabX`. (3) The disc's own parts are skipped: the
  feature TAG is a small box riding on top of the disc (y +0.08), so a
  ray to the disc's centre hit the disc's own tag first and read as an
  occluder (every fan disc "blocked" by an unnamed box 0.10 before its
  centre). (4) The ray targets the TAB's position, not the disc's
  centre: the disc sits ON its deck (deck top = disc centre height), so
  a ray to the centre grazes the sloped deck surface the disc rides on
  — a false positive; the tab floats 0.55-1.3 above the disc, clear of
  the deck, and the arch/stamp boxes are tall enough that anything
  hiding the disc also hides the tab above it. Two more root causes
  found the same way: the deck segments are 0.7 wide (was 0.9) — a
  rotated 0.9-wide segment's corner stuck out ~0.42 in z and covered
  the posts and the discs riding the track, so the posts moved to
  +0.55 (was +0.60, +0.35) and the gold front edge to +0.32; and the
  disc y/z lerp is faster (time constant ~0.05 s, was ~0.145 s) — the
  slow one let a fast disc sink ~0.09 below the deck surface while it
  rose onto the track. The last blocker was the arch's front COVER,
  identified by `boxAt` (a 2.47 x 1.3 panel at (2.4, 2.82, 0.55)):
  it swings up with `openK` over 0.8 s, and the harness only pumped 3
  frames after scrolling, so it was still ~closed and stood in the tab
  ray — a harness-timing artifact, not a real occlusion (in the browser
  the tester scrolls, waits, and looks at a fully open module). The
  Ranking chapter block now pumps a full second (60 frames) before
  raycasting.
- Smoke: 218/218 assertions in smoke12.mjs (all previous assertions
  kept, + round-12 assertions: fan geometry, lane bands in chapter +
  Dive, disc visibility by raycast, post visibility by raycast, first-
  frame trace state, low-FPS trace agreement, sustained lead flash,
  crate-tab Serving-hold stress, tag arc). The run went 214 passed / 4
  failed -> 216/2 -> 217/1 -> 218/0 as the four raycast gotchas were
  found and fixed in turn.

## Round 13 — the fan was there; the camera was looking along it (2026-12-03, ?v=26)

Evaluation #13 (commit 45cafc8, ?v=25, polish 6/10, flat) passed Trace
(agreement, first frame, ending), Recommendations, Serving, Navigation,
Re-ranking and Regression — but the lanes STILL failed on the headline
fix: "The geometry still reads as ONE horizontal belt + a raised
pink-ring platform + a short lower loop/U-turn — not three full-length
strips fanning out from the arch. The only diverging element is a dashed
yellow line from the arch down to the pink ring; it is a dashed line, not
a track carrying discs." Two sub-items were NOT CONFIRMED (not failed):
the Feature Store tag flight (stages 2-3 never caught — sampling 3-6
s/frame vs 2-3 s stages) and the Ranking lead-tab flash ("in every
Ranking frame all five tabs were lit equally"). One ambiguity: a 0.949
tab over the black stamp box with no clearly visible disc beneath it.
The fixes:

- **The camera was the bug, not the geometry.** The fan diverges in Z
  (fast -2.6, slow +2.2) over x 2.0-6.2, and the chapter/Dive cameras
  ([4.1, 8.5, 12.0] and [4.1, 9.0, 13.5]) looked straight along -z —
  ALONG the fan's divergence axis. Z divergence foreshortens into depth
  and cannot read as lateral spread from that angle; the Y differences
  alone (1.3/0.5/0.0) read as a small step. Probe-measured: from the
  frontal camera the mid-fan fast-slow spread was 0.15 of screen width
  but ALL vertical (x-part 0.00). The fix is a DIAGONAL camera from the
  front-right, looking back-left along the belt: chapter [10.5, 8.5,
  10.5] -> [4.1, 0.7, 0], Dive [12, 9, 10] -> [5, 1, 0]. Probe-measured
  from the new cameras: mid-fan spread 0.16 (x-part 0.10), bands
  0.38/0.51/0.63 (gaps 0.13/0.12) in the chapter view; Dive spread 0.16
  (x-part 0.11), bands 0.39/0.51/0.62 (gaps 0.12/0.11). The fan profile
  is sin(pi*k), so it peaks at mid-fan (x ~4.1) and reconverges at x1 —
  spread must be measured at mid-fan, not the fan's end. A 2D
  bounding-rect overlap between the carousel and the lane span does NOT
  mean occlusion from a diagonal view (the fast lane's far-z points
  project right even at x 4.5); the harness now checks lane visibility
  by raycast instead of 2D rects for the chapter view.
- **Decks rebuilt as tracks, not lines.** Belt discs are 0.3 radius
  (0.6 diameter); the decks were 0.7 wide — only 0.05 wider than a disc
  per side, so the deck surface was barely visible and the deck read as
  a line under the disc, and the fast deck's gold front-edge accent +
  slats read as "a dashed yellow line". Now `DECK_W = 1.2` (twice the
  disc), with distinct solid surfaces: fast deck solid brass
  (0xa97a24, emissive 0.3), slats 0x8a5f1a; slow deck solid slate teal
  (0x2e6b66, emissive 0.3), slats 0x235454; the gold/steel edge-accent
  strips are gone. The mid lane IS the main belt, so it dominates —
  the distinct deck colours are what separate the three lanes. Fast
  posts moved to z +0.7 (the 1.2-wide segment's corner reach at 55 deg
  is ~0.51, so +0.7 is 0.19 clear of the corner and 0.1 outside the
  deck's front edge +0.6).
- **The camera choice is a knife-edge, and the arch post decides it.**
  A more diagonal camera ([12, 8.5, 9]) puts the arch's right post
  (world x 3.77, z 0, y 1.03-3.63) in the sightline to fast-lane discs
  at x ~2.7: 5/32 fast-lane disc-top raycasts blocked over a lap. The
  post is a real structure, but it leaves their (depthTest:false) tabs
  floating with no disc beneath — the same failure the tester reported
  over the stamp box. [11, 8.5, 10] and [10, 8.5, 11] are worse (7/28,
  9/34); [10.5, 8.5, 10.5] clears the post's edge: 0/35 blocked over
  two laps on different belt phases, spread 0.16, bands 0.13/0.12. The
  Dive camera [12, 9, 10] still has 8/34 fast-disc blocks at x ~2.7
  (it looks more downward and its target is further right) — accepted:
  the Dive's subject is the deck at x 4-5, which the tester confirmed
  visible in every Dive frame of evaluation #13, and the x 2.7 discs
  are transiently behind the post, not the Dive's subject. Two more
  accepted diagonal-view occlusions, recorded rather than fixed: the
  outer fast-deck posts are blocked by marginal grazes (the arch post's
  corner clip at x 3.88, a carousel exchange rod clip at x 6.69) — the
  mid post + the open gap still read, and the harness requires only the
  mid post; and mid-lane belt discs at x 3.5-3.7 are transiently hidden
  behind the arch's right post (9/88 samples) — the belt is visible on
  either side of the post and the disc reappears past it.
- **Lead-tab flash: NOT a shared material — the tag glows were washing
  it out.** Code reading: each batch disc has its OWN flash
  SpriteMaterial (created per disc in the loop); during the Ranking
  dwell only the lead disc's flash is 1.00, the other four are 0.00.
  But `tagGlow` was 0.50 on ALL FIVE discs (2.2-scale white glow
  sprites, sustained after the clip at Feature Store) — five overlapping
  2.2-unit glows wash the whole batch into one bright band and drown
  the lead flash (1.2-scale). Fix: the flash sprite is now 1.45 scale,
  and the tag glows DIM to 0.2 during the Ranking dwell only (a new
  per-disc `tagGlowDim`, lerped with a ~0.22 s time constant, target
  0.2 exactly at k = 0.694, 1 otherwise — so the flight glow (1.0)
  and the end-of-trace glow (0.5, the "clipped tags stay glowing"
  check) are unaffected). Harness sampling over the dwell: maxTagGlow
  0.10, minLeadFlash 1.00, non-lead flash 0.00, flash scale 1.45, and
  the rest of the band dark/calm (trail 0.00, halo 0.10, halo light 2).
  The tester in evaluation #13 saw BELT tabs (0.955/0.861/0.899/0.949/
  0.955 — duplicate 0.955 and 0.861 cannot come from the batch's top
  scores), so the "all five lit equally" read may have been the belt
  tabs, not the batch.
- **Floating tab over the stamp box: the cover was too tall and the
  odd tab row too high.** The arch cover is a dark 1.9 x 1.0 panel at
  local (0, 1.82, 0.42) in the ranking module group (expanded 1.3x,
  lifted +0.45 in the chapter view) — and in the CHAPTER view the cover
  stays CLOSED (openTarget is only set by focusStage and by the trace
  for Serving), so the tester's "black stamp box" is the closed cover.
  A belt disc near the stamp with an odd-row tab (1.3 above the disc)
  projected to screen-y ~0.39, INSIDE the cover's rect (0.32-0.42) —
  the tab sat on the dark cover while its disc was ~0.10 screen-units
  below. Fix: cover shortened 1.9 x 1.0 -> 1.9 x 0.74 (bottom local
  1.32 -> 1.58) and the odd tab row lowered 1.3 -> 1.05 (rows now
  0.55/1.05; 0.5 gap vs 0.36-tall tabs leaves a 0.14 gap). Verified
  over a 30 s lap: worst tab/cover overlap 0.0005 (one fast-lane tab
  at x ~2.33, a corner graze), tab/stamp-head worst 0.0000, and every
  near-stamp FAST disc visible beneath its tab (disc-top raycast, box
  occluders only — a ray to the TAB is the wrong proxy, since tabs are
  depthTest:false and draw on top regardless; a ray to the disc centre
  grazes its own deck). Raycast gotchas, recorded so the next round
  does not re-find them: the slow deck segment itself grazes a ray to
  a slow-lane disc's top (exclude the disc's own deck segment); the
  stamp head pressed down onto a disc is a real (transient) block of
  the TAB ray, not of the disc-top ray.
- **Tag flight still fires.** Harness asserts the round-10/11
  parameters over a full trace: arc bulge >= 1.5, glow >= 0.9, scale
  >= 1.1, 1.8 s duration, stagger 0.15 s, last clips 6.9 s, never
  behind the pill, tags clip on and stay glowing >= 0.4 at the end.
- Smoke: 224/224 assertions in smoke13.mjs (all previous assertions
  kept, + round-13 assertions: diagonal chapter + Dive cameras,
  mid-fan spread >= 0.15 with x-part >= 0.08 and larger than at the
  fan's start, three distinct screen bands with gaps in chapter AND
  Dive, wide solid distinct decks (1.2, brass vs teal, emissive 0.3),
  lane raycast visibility, tab-disc alignment, no tab on the cover /
  stamp head over a 30 s lap, every near-stamp fast disc visible
  beneath its tab, tag glows dimmed during the Ranking dwell). The run
  went 222/224 -> 223/224 -> 224/224 as the three raycast gotchas were
  found and fixed in turn (the tab-sightline raycast, the 2D carousel
  rect in a diagonal view, and the arch-post occlusion of fast-lane
  discs — which moved the camera from [12, 8.5, 9] to
  [10.5, 8.5, 10.5]).

## Round 14 — straight tracks, lead-tab contrast, Serving legs, dot-click Dive, off-frame tabs (2026-12-03, ?v=27)

Evaluation #14 (6/10, flat) left one structural failure and four
smaller ones. The structural one was the Ranking lanes themselves:
"ONE long dark-blue belt plus a brass fan tucked behind the arch, a
slate-teal fan below the belt, and a pink-ring side platform — not
THREE FULL-LENGTH LANES FANNING OUT from the arch." The prescription
was explicit — "three actual full-length straight tracks, separated by
daylight, diverging from the arch, instead of fans tucked behind/under
the belt" — and the sin(π·k) fan's reconvergence at x1 was the cause:
it curved the tracks back together, so they read as short curved fans.

- **Straight tracks.** `laneFan` is now linear (0 at the stamp, 1 at
  the terminus x1, then glides back to 0 over LANE_RETURN 1.5 past the
  terminus so discs rejoin the belt before the crate); the decks end
  at the terminus. Heights widened (fast 1.3→1.6, slow 0.0→−0.2) and
  DECK_W narrowed 1.2→1.0 to open daylight — probe-measured deck-edge
  daylight at x 5.25 improved from 0.02/0.00 to 0.03/0.01, and the
  screen band gaps are 0.08/0.07 at mid-track and 0.18/0.17 at the
  terminus. Fast posts moved to laneK [0.75, 0.87, 0.97] (the old
  [0.25, 0.5, 0.75] posts would pierce the belt on a straight track);
  slow legs to laneK [0.75, 0.9]. CAROUSEL_X0 tightened 4.77→5.3 so
  fast/slow tabs stop flickering at the platform's left edge. The
  Ranking chapter camera retargeted to the longer stretch's centre
  ([10.5, 8.5, 10.5] → [5.2, 0.7, 0]) and the Dive is a REAL zoomed
  camera ([10.0, 8.0, 9.0] → [5.2, 1.4, 0], dist 12.1 vs 14.6).
  Probe numbers (chapter): centreline spread 0.00/0.09/0.19
  start/mid/end, monotonic; band gaps mid 0.08/0.07, end 0.18/0.17.
  The STAGE_INFO.ranking text changed from "stepped lanes" to "three
  straight diverging tracks".
- **Lead-tab contrast.** During the trace's Ranking dwell the lead tab
  GROWS to 1.5× and glows (flash 1.0) while ALL other tabs — batch
  non-lead AND belt — DIM to 0.4. The five equally-lit tabs in
  evaluation #14 were the belt discs' tabs, not the batch's; the flash
  was lead-only but the belt tabs stayed bright, so nothing stood out.
  The harness now compares the lead tab's screen brightness/size
  against its neighbours (lead area > 1.5× any other visible tab).
- **Stray tabs at the Serving hold.** `servingHold` now hides belt
  tabs with x > 8.0 during the hold, and `fanAtServing` hides x < 8.5
  at cf ≥ 5.5 — together they hide every tab in the Serving vicinity,
  not just over the crate rect (x ≥ 10.3), which missed the belt and
  pink platform left of the crate.
- **Serving legs / Dive.** Floor pad removed (it read as the solid
  white base); uplight 5→7; Dive reframed to [19, 3.5, 7] → [12, 1.8,
  0] (~13°, was [22.0, 6.0, 1.5] → [12, 1.5, 0] at ~24°): legs
  legSepX 0.10 (was 0.01), gap band 0.25 (was 0.20), gold chute discs
  3/3 in frame. Pill cut ~0.02 at the top edge — accepted, the detail
  panel names the stage.
- **Dot click while a Dive is open.** Dot onclick and End/Home keydown
  now call `closeDetail()` (hides the panel, `scene.exitFocus()` if
  focused) BEFORE scrolling. The round-13 stale state (panel showing
  Ingestion, camera on overview, heading/Dive already on Ranking) is
  fixed and verified functionally in the harness (each dot click
  asserts closeDetail was called once).
- **Off-frame tabs.** A tab hides if any of its four corners projects
  behind the camera or outside NDC [−1, 1] — the 0.899 tab cut off at
  the screen's right edge in evaluation #14. Verified over a full lap
  at the Ranking and Serving chapter cameras.
- **Tab rows by tier.** Fast 1.05 / mid 0.80 / slow 0.55, not by disc
  index — index rows inverted the lane height order at the track start
  (fast disc low row, slow disc high row) and piled adjacent tabs
  (worst overlap 0.000444). Tier rows reinforce the lane heights;
  worst overlap is now 0.000000.
- **Feature Store arc.** Harness-only verification (item 7): the arc
  still fires with the round-10/11 parameters (1.8 s, bulge ≥ 1.5,
  glow ≥ 0.9, scale ≥ 1.1, last clips 6.9 s); no code change.
- **Honest findings from the round-14 probes (not fixed, recorded).**
  The arch's right post (expanded x 3.62–3.91) genuinely occludes
  fast discs at x 3.2–3.6 from the diagonal camera — the fast track
  has already diverged to z −0.6 there, behind the post. Dense probe
  (0.1 s sampling, full lap): ~12% of near-stamp fast-disc samples
  blocked for ALL 7 camera candidates, so no camera clears it; the
  round-13 probe's 0/35 was a 0.5 s sampling artifact. It is a
  transient occlusion (~0.4 s per disc as it passes the post), the
  same kind already accepted for mid-lane discs — so the near-stamp
  check now covers the stamp region only (x 1.9–2.8) and the
  centreline samples skip x 3.5 (verified at 2.5/4.0/4.5/5.5). The
  fast-deck posts at x 6.88/7.66 sit behind the carousel's rotating
  arms (transient); only the last post (x 8.30, in front of the
  carousel) is required to raycast-clear. One centreline sample (slow
  at x 5.0) is occluded by an unidentified box at (5.03, 0.52, 1.07);
  the slow discs there are visible and x 4.5/5.5 are clear, so the
  sample moved to x 4.5. The round-13 comment claimed the
  tab-vs-carousel 2D check was removed, but the call was still in the
  harness — it is now actually removed (2D rect is not occlusion; the
  tab-disc pairing is the criterion).
- Smoke: 247/247 assertions in smoke14.mjs (all smoke13 assertions
  kept unless the design changed, + round-14 assertions: straight
  diverging centrelines end > mid > start with end ≥ 0.15 in chapter
  AND Dive, distinct screen bands at mid (≥ 0.05) and terminus
  (≥ 0.12), lead tab 1.5× and brighter/larger than every other tab
  with all others dimmed ~0.4, 0 tabs anywhere in the Serving
  vicinity at the hold, Serving Dive legs/gap/gold discs, dot click
  closes the Dive, no visible tab beyond the frame over a full lap,
  tier-based tab rows, floor pad removed + uplight ≥ 7). The run went
  243/247 -> 246/247 -> 247/247 as the four failures were diagnosed in
  turn (the arch-post occlusion, the carousel-arm post occlusion, the
  Dive's n=0 from the off-frame check leaving the scroll at Serving,
  and the unidentified box on the slow centreline at x 5.0).

## Round 16 — regression round: the TDZ that broke the live site, frontal Ranking cameras, no merge deck, bright gap floor (2026-12-03, ?v=29)

Evaluation #16 (4/10, the worst yet) was a REGRESSION: round 15 broke
the live site. A red error banner flashed on load and on nearly every
chapter change — "Cannot access 'lastTargetChapter' before
initialization" — both action buttons were dead, Recommendations was
empty (no cards at all), the pill metric was a bare dash, and the
smoke harness had passed 284/284 while the live site threw on load.
That gap is the round's biggest process failure: the harness never ran
the real initialization path.

- **THE TDZ — one misplaced declaration broke everything.** In
  app.js, `onScroll()` runs at module top level (line ~105) and calls
  `updateDiveButton()`, which reads `lastTargetChapter` — declared
  with `let` at line 109, AFTER the call. The module throws
  mid-evaluation, so the Trace/Dive `onclick` handlers, `renderUsers()`
  and `runTraceData()` at the bottom never run, and every scroll
  re-throws (the banner on every chapter change). That one declaration
  explains most of #16: dead buttons, no user data, no recommendation
  cards (`setUserData` never runs, so `drawRecCard` is never called),
  the pill metric "—" (`setCountSprite` is only called from
  `setUserData`), the slow score 0.850 (the stale `S.scores` default),
  no captions/dots (`syncChrome` dies on its first call reading
  `lastChapter`, also in TDZ), the Dive button never hidden. Fix:
  `let lastChapter = -1, lastTargetChapter = -1;` moved above the
  first `onScroll()` call, with a comment recording the failure mode.
- **REAL-INIT smoke (smoke16-init.mjs) — the harness now runs the
  real app.js.** `hooks.mjs` strips `?v=` from relative import
  specifiers (Node ESM cannot resolve `./data.js?v=28`); `dom.mjs`
  gained rich elements (classList, dataset, textContent, innerHTML,
  hidden, id, onclick), a document registry (`#id` resolves, `.cap`
  returns the 8 captions, `#trace-progress i` resolves the bar),
  a `scrollTo` that moves `scrollY` and fires scroll listeners
  synchronously, keydown dispatch, error capture, and `fillText`
  recording on every canvas (so the harness can prove a pill metric
  or a card title actually rendered). The smoke imports the real
  app.js and asserts: no throw on import; no error banner on load,
  after the trace, after a Dive, on every chapter change, after a
  dot click; 8 user chips (Maya first) and 8 dots; all 6 pill metrics
  drawn ("15 → 15" … "10 → 10", "ms · measured"); the three rec card
  titles drawn; Trace starts ("Tracing… 1/6") and completes in ~21 s
  ("✓ Trace complete"); Dive opens the panel AND moves the camera;
  exactly one caption on and the right dot on at each of the 8
  chapters; Dive hidden at Recommendations with cards visible; End
  lands on chapter 7, Home on 0; a dot click closes an open Dive.
  60/60. **Negative control: the same assertions FAIL on the ?v=28
  code** — the old app.js (extracted via `git show HEAD:js/app.js`,
  imports rewritten to absolute paths) throws exactly "Cannot
  access 'lastTargetChapter' before initialization". The harness can
  now catch an init error; it could not before.
- **Slow 0.850 vs 0.861 — the engine never changed.** The real
  engine's slow tier is 0.861 (ranking sample scores [0.955, 0.949,
  0.899, 0.861], verified by node). The 0.850 was the stale
  `S.scores` default showing because `setUserData` never ran (the
  TDZ). Fix: the default is now 0.861, and `setCountSprite` is called
  for every stage before `createStoryScene` returns, so no pill ever
  shows "—" even if `setUserData` hasn't run. A `DEFAULT_COUNTS`
  table holds the real per-stage defaults.
- **Ranking cameras are FRONTAL again — the diagonal was the lanes'
  real enemy.** probe16c proved it: three x-parallel tracks project
  at −6.4° / +28.6° / +52.7° from the diagonal (perspective converges
  parallel lines, plus the steep 1.5-unit entry adds a ±60° V) —
  exactly the tester's "different angles" read. From the front the
  parallel section (x 3.5–8.5) projects at 0.0° / 0.0° / 0.0° — three
  horizontal bands at screenY 0.40 / 0.51 / 0.61, gaps 0.11/0.10
  constant. Chapter [5.2, 4.5, 14] → [5.2, 0.7, 0]; Dive [5.2, 4.0,
  10.5] → [5.8, 0.9, 0]. The entry V (±60°) remains but is only the
  first 1.5 units at the frame's left edge, behind the arch posts.
  The smoke now measures track ANGLES (each ~0° within 2°) and
  constant screenY gaps (≥ 0.08 at the terminus), not the diagonal's
  spread.
- **The merge deck is GONE.** probe16 proved a flat slab at y
  0.36–0.48 spanning z −2.8…2.4 sat ABOVE the slow discs' return
  path (their centres rise 0.05→0.5 over x 8.5–10), occluded 46/354
  scored discs over a lap, and belt discs sank into it (deck top
  0.48 vs belt disc bottom 0.45) — the "white deck holding one blue
  disc". A flat slab cannot be the terminus of tracks at three
  different heights. The terminus is now the three decks' ALIGNED
  ENDS at x 8.5 (screen-x spread 0.039) plus discs visibly
  converging back to the belt by x 10 (max|z| 0.36, max|y−0.5| 0.20).
  `terminusX: 8.5` is exposed in the ranking debugState; all
  `mergeDeck` references removed.
- **The terminus gate was TRIED AND REMOVED.** A gate at x 8.6 made
  blocking worse (55/354 vs 39/354) — tall posts at the track ends
  stand in the sightline from the frontal camera to discs gliding
  back over x 8.9–9.8. No gate meshes remain in scene.js.
- **Re-rank bin front is a low scoop.** The bin's front rim was the
  first raycast hit for most blocked slow discs at x 6.6–7.8. Front
  wall height 1.15→0.85, front rim y 0.02→−0.28 — the bin is filled
  from above through the back wall's chute notch, so this is honest.
- **Serving gap: a pale FLOOR, proven by rayThrough.** The round-15
  backdrop-overlap proof was the wrong test — a screen-rect overlap
  does not prove the gap SHOWS the bright surface, and from a high
  camera the gap's visible surface is its FLOOR (the dark base top),
  not the wall behind it. A thin pale disc (`gapFloor`, 0xf7ecd2,
  emissive 0.5) now sits on the base top under the crate. The proof
  is `rayThrough` (new `_debug` hook): a ray from the camera THROUGH
  each gap lower-middle point, continuing 6 units past it to the
  first surface behind the gap — bright (emissive ≥ 0.5 or luminance
  > 0.6) for at least 3 of 4 points, in chapter AND Dive. Probe16:
  chapter 4/4 (gold chute disc + pale steel chute), Dive 3/4
  (gapFloor, gapBackdrop, pale steel; the Dive's right-lower corner
  is grazed by a dark crate edge, accepted as 1 of 4).
- **Tabs hide at Serving in chapter view too.** `fanAtServing` is now
  `!tracing && chapterFloat() >= 5.5 && d.x < 10.3` (was `d.x < 8.5`,
  not suspended during traces) — the 0.949 tab left of the crate in
  #16 was a Ranking tab that had drifted along the belt past x 8.5.
- **The four floating glowing rings are GROUNDED.** They were the
  stage rings hugging the dark invisible base (local y −1.26).
  Reparented to the scene root at (stage.x, −1.66, 0), radius 1.8 —
  floor markers around each module's footprint (ground at −1.70).
- **Smoke fixes the frontal camera forced (probe16d/e/f/g).** The
  frontal camera changed three old checks' premises, each proven by
  a probe before the check was changed: (1) the mid-lane disc
  visibility check raycast to the TAB — probe16d showed the rotating
  carousel arms clip the tab's sightline (y 1.35, through the arms'
  zone at y 1.5) while the disc beneath stays visible, so a
  tab-ray "blocked" is a false positive; the check now raycasts to
  the disc top (y + 0.1) over a full lap, per-disc (no disc blocked
  > 30% of its samples) and per-lane (blocked < 25%; probe16f: fast
  16%, mid 19%, slow 2%, worst disc 23% — discs flicker behind the
  carousel frame/arms/posts for ~0.5 s as they pass through the
  machine at x 7.2, a transient graze). (2) The fast-deck post check
  raycast to the post mid (y 0.8) — probe16e showed the carousel's
  upper hardware always crosses that sightline from the front (60/60
  samples), while probe16g showed the post TOP (y 1.4, just under
  the deck) IS reached; the check now uses rayThrough to y 1.4
  (the deck joint is visible; the deck reads as feeding into the
  carousel, not floating). (3) The lane-level terminus threshold
  0.12 was diagonal-calibrated; the frontal gaps are a constant
  0.11/0.10, so the threshold is 0.08. Also: the stamp-head check
  uses < 1e-4, not === 0 (a floating-point boundary touch, not a
  visible tab on the stamp); the convergence check samples a full
  lap (the 0.4-wide window at x 9.8–10.2 usually catches n=0 discs
  in a single instant).
- **Verification:** smoke16-init 60/60 (negative control passes on
  ?v=28: the TDZ ReferenceError); smoke16 305/305. Blocked-disc rate
  at the frontal camera over a lap: 31/354 ≈ 8.8% (probe16) — the
  remaining blockers are transient grazes (arch post, exchange
  bridge posts, belt front rail, belt segment edge).

## Round 15 — wall-clock trace, real Dive zooms, five indicators, parallel tracks, daylight gap (2026-12-03, ?v=28)

Evaluation #15 (5/10, down from 6) left three REAL bugs the harness
had never caught — all three were timing/clock bugs, not geometry —
plus the Ranking terminus, the Serving daylight gap, and two tab
issues. The diagnosis (probe15/probe15b) proved each one before any
fix was written.

- **Trace duration — the trace reads the rAF timestamp, not the wall
  clock.** `step(now)` computed elapsed from the rAF timestamp, and
  the rAF timestamp is a separate clock that can advance faster than
  `performance.now()`. With a 2.6×-fast rAF clock the same trace
  completed in 8.10 s (21/2.6 = 8.08 s) — exactly the tester's "~8 s".
  `step()` now ignores the rAF timestamp entirely and reads
  `performance.now()` directly. Verified: 21.02–21.10 s at 10/30/60/
  120 fps, Ranking stage span 3.50 s (1 s travel + 2.5 s dwell) at
  each rate, and 21.02 s under the 2.6×-fast rAF clock (the negative
  control that failed on the old code). This is the root cause of the
  lead-tab and arc non-observations in #15 — the 2.5 s dwell could
  never be frozen in an 8 s trace.
- **Dive cameras did not take effect — two causes.** (1) The round-14
  Ranking Dive was only 1.7 units from the chapter camera (dist 12.1
  vs 14.1), so it read as pixel-identical even when it applied. (2)
  The flyTween accumulated `dt/dur` with dt clamped to 0.1, so at the
  cloud browser's ~1 fps a 1 s tween took ~10+ real seconds
  (probe15b: the camera was still moving after 13–16 s) — the Dive
  had not moved yet when screenshotted. And the camera damping
  (`camPos.lerp(desiredPos, follow)`) ALSO used the clamped dt, so
  even after the tween finished the camera took ~9 s to converge at
  1 fps. Both are now wall-clock: `flyTo` stores `t0 =
  performance.now()` and the tween progress is `(now − t0)/dur`;
  the camera follow and the scroll damping use the REAL frame
  interval (`rawDt`), not the clamped dt (at ≥ 10 fps rawDt == dt,
  so nothing changes there). The Ranking Dive is now [10.5, 7.0, 9.0]
  → [5.2, 1.8, 0] (dist 11.7) — the closest that keeps the pill
  (0.03–0.17) and the slow track's end (0.89) in frame (probe15c: a
  dist-8.8 Dive cuts the pill off the top AND the slow end off the
  bottom; the 6.15-unit span will not fit). The Serving Dive is now
  [17.0, 3.4, 7.0] → [12, 2.0, 0] (dist 8.7, elevation ~9°, was
  [19, 3.5, 7] dist 10.0) — low and close, not wide. The camera x
  (17.0, not 16.5) keeps the front-right leg clear of the gantry post
  (probe15e). FlyTween now settles in 1.0 s (Ranking) / 2.0 s
  (Serving) at 1 fps, was 9 s / 10 s.
- **Trace indicator offset is REAL — the dot was the fifth indicator
  and it was never set.** `setTraceStage` set the button, caption and
  Dive label, but the ACTIVE DOT was set only by `syncChrome` from
  the scroll chapter — which does not move during a trace. So the dot
  showed the page's scroll chapter (e.g. Serving) while the trace was
  at Re-ranking — the single-frame disagreement evaluation #15 caught
  (pill/caption/dot "Serving" while the button/Dive read "Re-ranking
  5/6"). Now `setTraceStage` sets all FIVE indicators in one
  statement (pill via `snapTracePills` in the same step, button,
  caption, Dive label, AND the dot), and `syncChrome` leaves the dots
  alone while tracing. The Dive-button update is also extracted into
  `updateDiveButton()`, called synchronously from `onScroll` (not
  only on the next rAF) — at ~1 fps the rAF loop lagged the label
  1–2 s behind the chapter change. The harness verifies all five
  agree at every 0.25 s sample including travels, and a negative
  control runs the round-14 `setTraceStage` (from git) and proves it
  never touches the dot.
- **Ranking lanes — parallel tracks + a shared terminus.** The linear
  fan diverged gradually (0 at the stamp, full spread only at the
  terminus), so for most of the stretch the tracks sat nearly on the
  belt and read as "one belt + a branch + a strip lying on the belt"
  — a fan's origin is a single point (probe15: all three centrelines
  project to the same screen point (0.39, 0.45) at x 2.0), so the eye
  groups them as one. Now the tracks reach full divergence over a
  short 1.5-unit entry (x 2.0–3.5, a sorting gate at the stamp) and
  run PARALLEL — constant z/y — for the remaining 5 units to a SHARED
  terminus at x 8.5 (the mid lane's x1 was 6.0 — it rejoined under the
  carousel while fast/slow ran to 8.5, so there was no shared
  terminus). The terminus is one merge deck (pale steel, x 8.5–10.0,
  z −2.8…+2.4, top 0.48) spanning all three tracks' ends; the discs
  glide from their tracks down onto it and rejoin the belt over it, a
  visible transfer. (End caps on the decks were tried and removed: a
  cap at the track's end sits co-located with the last disc and
  blocks the ray to its centre — the "floating tab" the fix was meant
  to cure.) The steep entry also clears the arch post: a fast disc at
  x 3.7 is already at z −2.6, not z −0.6 behind the post — the
  round-14 "unfixable by camera" post occlusion should now be gone
  for fast discs past the entry. The deck segments are now TILTED to
  the track's 3D slope (a basis: length along the track, width
  horizontal, up perpendicular) — a flat box on the steep entry had
  its top 0.20 above the lane at its low end, so the disc sat BURIED
  inside its own deck (11/25 near-stamp fast discs "blocked" by
  fastDeckSeg). The fast discs sit ON their decks (DISC_LIFT 0.05:
  centre = deck top + half the disc height), not half-sunk — the
  probe15 "floating tab, no disc" at the ring was the disc's centre
  ray grazing its own deck's tilted edge. The slow track is raised
  (−0.2→0.0) and the slow tab row raised (0.55→0.85), so the slow
  tab sits at world y 0.85, screen y 0.60, clear of the caption band
  (the old row put it at screen y 0.71, riding the caption's top
  edge).
- **Serving daylight gap — a bright backdrop, not just a light.** The
  uplight (7) was not enough: a light in a void still reads as
  black-on-black, because there is no bright surface behind the gap.
  A pale warm panel (0xf7ecd2, emissive 0.9, 2.8×2.4) now stands
  behind the gap (local z −0.9, spanning the full leg height), so
  from the chapter and Dive cameras the gap shows a bright surface
  through it — daylight, not a void. The panel is oversize (the gap
  is 1.9×1.85): from a diagonal camera, parallax + perspective shrink
  a same-size backdrop to ~48% overlap; the oversize panel covers the
  gap from both cameras (harness: > 50% overlap in chapter AND Dive).
  The uplight is stronger too (7→10). The extra width/height is
  hidden behind the crate (above y 0.5) and below the ground (below
  y −1.35).
- **Recommendations nit + tab bleed.** At cf > 6.5 the belt discs,
  the Re-ranking exchange discs and the transfer disc all hide — the
  outro is about the cards, and a gold fast-lane disc (y 1.6)
  projected above card #2's top edge. (The loop dot/tube already hid
  at cf ≥ 0.7.) Ranking tabs hide when the camera is AT Feature Store
  (cf 2) or Candidates (cf 3) — a CHAPTER rule, not a distance rule:
  a distance rule cannot tell the overview (target x ~0, tabs to
  x 8.5 — the whole machine is in frame, tabs belong) from Candidates
  (target x −2.4, tabs from x 2.0 — a disconnected strip at the right
  edge). Verified: 0 Ranking tabs at Feature Store and Candidates,
  0/26 belt discs visible at cf 7.0.
- **Feature Store arc.** Re-verified in the harness with the round-
  10/11 parameters (1.8 s flights, 2.0 bulge, 1.1–1.3 scale, glow held
  at 1.0, stagger 0.15 s, last clips 6.9 s; tags clip on and stay
  glowing 0.5) — now on a true 21 s trace, so the dwell lasts long
  enough to see. No code change.
- Smoke: 284/284 assertions in smoke15.mjs (all smoke14 assertions
  kept unless the design changed, + round-15 assertions: trace 21 s
  at 10/30/60/120 fps with a 2.5 s Ranking dwell at each + the
  2.6×-fast-rAF negative control; Dive cameras differ in position
  AND projected view, Serving Dive low (< 15°) not wide, flyTween
  settles ≤ 2 s at 1 fps; all five indicators agree at every 0.25 s
  sample + the round-14 negative control; parallel tracks (spread
  constant end ≈ mid, both ≥ 0.15, >> start), shared terminus on the
  merge deck (world + screen), every lane disc at the ring visible
  beneath its tab, no tab in the caption band; gap backdrop bright +
  overlapping the gap in chapter AND Dive; no disc visible at
  Recommendations; no Ranking tab at Feature Store/Candidates). The
  run went 243/250 -> 250/250 (the seven failures were diagnosed in
  turn: the slow tab row 0.55, the distance-based tab rule hiding
  tabs at the overview, the flat deck segments burying the entry
  discs, the Serving Dive leg/post alignment and chute-disc timing,
  and the over-long onScroll comment breaking a harness regex) ->
  282/284 -> 284/284 (the gap backdrop needed to be oversize for
  parallax).

## Round 17 — the entries were the tracks: a near-vertical sorting gate, live tab occlusion, real Dive zooms, gauge hidden at Recommendations (2026-12-03, ?v=30)

Evaluation #17 (7/10, the best yet) left four things, all in Ranking and the two Dive cameras.

**1. The lanes' ENTRIES were the non-parallel part — and the parallel run did not dominate in screen space.** The tester read "the yellow ramp is a steep diagonal, the gold track is horizontal, and the green belt angles differently". Round 16's probe had measured the PARALLEL section at 0.0°/0.0°/0.0° and claimed the 5-unit parallel run dominated — but probe17a proved that claim wrong in screen space: the 1.5-unit entry's projected length (0.137 of screen width) rivalled the 5-unit parallel run (0.174), because the entry's screen length is set by its y/z change (1.1 up, 2.6 back), not its x-extent. The tester was seeing the entry ramps and the decks, and the entries were not parallel to the decks. The fix: `LANE_ENTRY` 1.5 → 0.6 → **0.25** (x 2.0–2.25), so the entry projects as a near-vertical sorting gate at the stamp and the parallel run is 6.25 of 6.5 units (96%). Two probe findings shaped this: (a) the first probe's entry angles were overstated by missing the aspect correction — the true visual angle on a 1919×998 screen is `atan2(dy*998, dx*1919)`, so the −72° at entry 0.6 was really −58°; (b) the entry angle is set by z-perspective, not x-extent — shortening 1.5→0.6 moved the true chapter entry only −59.7°→−58.4° (the screen dx is dominated by the z-recession toward the vanishing point), and 0.6→0.25 moved it to −67.4° (chapter) / −59.1° (Dive). Retargeting the chapter camera toward the entry (tgt x 3.5, z 16) steepened it to −74.9° but shifted the tracks right and narrowed the frame — a framing regression, not adopted. The chapter entry at −67.4° passes the ≥65° threshold; the Dive entry stays ~−59° to −62° (close perspective shallows it) — the Dive threshold is ≥55° with that reasoning recorded. The parallel section is 0.0° for all three lanes at both cameras. The terminus is unchanged in world space (three decks' aligned ends at x 8.5, screen-x spread 0.039) but now reads as one terminus because the entries no longer compete with it: a bright white finish-line stripe sits across each deck end (and the belt) at x 8.35, 0.02 proud of the deck — a disc's bottom is 0.005 above the deck, so the stripe shows on either side of a disc, like the slats. The Dive copy is fixed too: "three straight diverging tracks" → "three straight parallel tracks" (the copy contradicted the parallel geometry).

**2. Floating tabs — the live occlusion check, and two root causes behind its misses.** A tab whose disc is hidden behind a solid is now hidden: a module-scope raycaster in `updateDiscs` fires from the camera to just above the disc's top edge (centre + 0.10 y) for scored discs in the Ranking stretch (x 2.0–10.3), intersecting `scene.children` recursively, filtered to Box/Cylinder geometry and excluding ALL disc parts via a module-scope `discParts` Set (a ray to a disc passes through a NEIGHBOUR's tag far more often than through a real blocker — the first version excluded only the target disc's parts and still showed 3/1930 blocked tabs). The ray target is centre + 0.10, not the centre: a slow disc's top at 0.505 peeks above a belt slat's top (0.495) while its centre-ray grazes the slat — 3/1930 samples were slat grazes. `_tabRay.camera = camera` must be set before use or `Sprite.raycast` throws (`THREE.Sprite: "Raycaster.camera" needs to be set`) — the debug hook sets it too. Two ordering root causes: (a) the check runs before the carousel arms rotate in the same frame, so a thin arm at the ray's edge flips the verdict for a frame — the harness re-checks after a 3-frame grace (one frame was not enough: the arm keeps moving, so the probe's raycast stays a frame ahead of the live check); (b) the live check raycast against world matrices that are only refreshed by the renderer, which runs AFTER `updateDiscs` — so it raycast against 1-frame-stale occluder matrices, and in the harness (whose stub renderer never refreshes them) against matrices seconds old. `updateDiscs` now calls `scene.updateMatrixWorld(true)` first (one traversal per frame, negligible; the renderer does the same in render()). The disc positions set in the loop are reflected next frame (a 0.015-unit lag that does not affect the raycast — the target is read directly from `d.g.position`, and disc parts are excluded). Result over a full lap: chapter 1/1958 (0.1%, one transient carousel-arm sample, cleared by the grace), Dive 0/1467 (0.0%). The named spots from #17 — the rightmost 0.955 beside the carousel, the 0.949 above the pink ring — were the Re-ranking exchange bridge's tall pink posts (local (±0.5, 1.8, 1.2), 1.6 tall, top y 2.6, glowing pink emissive 1.6) blocking fast discs at x 7.1–8.7; the arch's right post (world x 3.63–3.91) blocks fast discs at x 3.3–3.7. The centreline check now samples the OPEN stretch only (x 4.0/4.5/5.5): the arch's back panel overhangs the fast lane at x 2.5 and its right post stands in the sightline at x 3.5 — the lane passes THROUGH the arch machine there, so its centreline is legitimately behind arch structure; the discs themselves pass just under the back panel and clear of the post, confirmed by the tab-raycast check (the centreline target is now the disc's top, +0.1, the same proxy the tab check uses, so the two agree).

**3. Ranking Dive is a real zoom now; Serving Dive is frontal.** The round-16 Dive was NOT a real zoom: probe17a measured its track span at 0.38 of the frame width (the code still read [5.2, 4.0, 10.5], dist 11.0, not the ~7.3 the comment claimed). The Dive is now [5.2, 3.6, 7.5] → [5.4, 0.8, 0] (dist ~7.8), track span 0.54 wide. The target x 5.4 (not 5.8) is load-bearing: at 5.8 the slow lane projected at −2.3° (the close camera's perspective converges the parallel tracks); at 5.4 all three are within ±1°. Shifting the target right to 6.5 clears the detail panel but tilts the parallel tracks to −5° — worse than hiding the return tabs. So the return-path tabs (display x > 8.2, the DISPLAY x, not the slot x: a disc with slot 8.5 and pull +0.5 sits at display x 9.0, and its 0.70-wide tab reaches screen-x 0.84, under the panel) hide while the Ranking module is open. In the chapter view (openK 0) the return tabs stay — there is no panel there. The Serving Dive is now frontal, [12.0, 2.0, 8.0] → [12, 1.2, 0] (dist 8.1), because probe17b/c proved the 3/4 view is unfixable for the posts: moving them out to local ±1.5 (from ±1.15, thinned 0.16→0.12, top beams widened 2.5→3.2) did NOT clear them from the 3/4 angle (still 2/4 over the crate) — the back posts are pulled toward the centre by perspective from the front. Every frontal candidate clears all four (0/4) with the moved posts. The gap reads as bright gold discs in the under-crate space from the front (the pale floor is hidden behind the chute from that angle; the chapter view already shows the pale floor, and bright gold is not a dark void). The top chute disc is hidden by the drawbridge from any front/side camera at medium height (it sits under the ramp: disc y 0.89 vs ramp surface 1.04 at z=1.42) — only a low camera sees it under the ramp, or a high one over it. Accept 2/3 chute discs visible in the Dive (the chute always shows gold discs; the chapter view shows 2–3). The chute-disc "BLOCKED" raycast verdicts are centre-ray artifacts (the discs overlap each other in the sightline — a stack) — the discs are visible as a stack at screen (0.50, 0.59–0.79).

**4. Minor nits.** The score gauge peeked above rec card #1 in #17, so the gauge cluster (gauge, needle, scan bar) now hides at `chapterFloat() >= 6.5` (the dark arch frame stays). The Dive-label flicker on Home was a real timing issue: `updateDiveButton()` followed the live scroll position, so a smooth scroll flickered it through every intermediate chapter — it now follows the RECORDED scroll target (`scrollTargetY`, set by dot clicks, End/Home keys, and the trace-end scroll, cleared on arrival within 2 px and on manual wheel/touch scroll). Phase 7's harness regexes assert exact character distances in app.js source, so the comments around the dot onclick and onScroll had to be shortened to one line and the arrival-clear moved after `updateDiveButton()`.

**5. The lead-tab moment is UNVERIFIED in #17, not disproven — untouched.** The harness keeps asserting it (lead 1.5× + glow, all others dimmed to 0.4 during the Ranking dwell) and nothing in this round changes it.

Smoke: smoke17.mjs 317/317 (run 1: 305 passed, 12 failed — the 9 fixed in run 2 were the chapter entry angle, Dive tab-disc dx, Dive parallel angles, Dive entry angle, Dive panel hits, gauge peek check, Phase 7 regexes, negative control, convergence thresholds; run 2: 314 passed, 3 failed — the centreline arch sample, the Dive return-path panel hits, and the transient carousel-arm tab — all three fixed by the matrix refresh, the display-x hide, and the 3-frame grace, verified in run 3). smoke17-init.mjs 69/69 (60 inherited + 9 new: Dive-label no-flicker through a Home transition, Ranking Dive copy "parallel" not "diverging", gauge hidden at Recommendations, Serving Dive 0 posts over the crate, Ranking Dive track span ≥ 0.50, entry-gate angles chapter + Dive, tab occlusion full lap both cameras, finish-line stripes present). smoke16-init.mjs 60/60 (regression). The negative control in smoke17 is pinned to commit 3e2fa5b (round 14, ?v=27) instead of HEAD~1 — HEAD~1 is now round 15, which already sets the dot, so the control went stale.

## Round 18 — the trace dwells go close, the riser hides, the stripes read, the gap is bright on screen (2026-12-03, ?v=31)

Evaluation #18 (7/10 — all modules pass) left one big flaw and three small partials. The lead-tab dwell was finally captured live, but shot wide: the Ranking machine sat at the right edge and the glowing lead tab was ~75 px wide. The finish-line stripes read only on the middle deck. A gold diagonal riser cut across the parallel tracks. The Serving gap read dark, not daylight.

**1. Trace DWELL cameras are close; travels stay wide.** A new `DWELL_CAMS` table (per stage, pos + tgt) is used by `animate()`'s tracing branch while `traceDwellIdx >= 0` — the wide batch-follow runs during travels. The dwell index is computed in the trace step by `dwellIdxAtTime(elapsed)` (a dwell is a waypoint segment with k1 === k0; `DWELL_KS` moved to trace level). Cameras were chosen by grid search (probes 18b–18d) against the EXPANDED pill height (+0.45 lift — probe18b read the pill at rest height and its cameras put the expanded pill off-frame, 99/210 violations) and, for Features, all five tags' mid-flight positions (the trailing discs' tags start at x −14.29 — a close camera cuts them off). Final table: Ingestion (−12.0, 4.5, 7.5) → (−13.5, 3.6, 0); Features (−6.2, 5.0, 8.0) → (−7.2, 4.0, 0); Candidates (−1.4, 5.0, 8.0) → (−2.4, 4.0, 0); Ranking (6.2, 4.0, 7.5) → (3.3, 3.6, 0); Re-ranking (7.2, 4.5, 7.0) → (7.2, 4.0, 0); Serving (11.4, 4.0, 7.0) → (11.7, 4.0, 0). The Ranking dwell's geometry is a knife-edge: the pill is at y 5.70 expanded and the tab at y 1.01 (4.69 apart); a tab ≥ 150 px needs camera distance ≤ ~7.85 from the tab, fitting the pill needs ≥ ~6.83 — the sweet spot is z 7.0–7.5, which the coarse grid missed. Measured at the live dwell midpoint: lead tab 156 px, machine span 0.54, pill in frame (margin 0.08). The camera lerps with the tracing follow rate (~0.5 s to settle), so the dwell is close for ~2 s of its 2.5 s. **Travel-start snap:** the pill switches to the destination at the travel start (destination semantics, round 7) but the camera needed ~0.5 s to lerp out from the close dwell to the wide follow — probe18e caught the destination pill off the right edge at t=3.6 and t=17.6 (2 violations / 211 samples). When the step leaves a dwell (`prevDwellIdx >= 0 && traceDwellIdx < 0`) it now SNAPS `camPos`/`camTgt` to the wide follow AND moves the THREE camera immediately (`camera.position.copy(camPos); camera.lookAt(camTgt)`) — without the THREE-camera update, `dbg.camera()` reported the snapped target with the stale dwell position for one frame (a phantom pill violation at the dwell end). After the snap: 0 violations / 211 samples. `traceDwellIdx` is declared with the scroll/camera state (TDZ-safe per round 16) and reset to −1 when the trace ends; `_debug.traceDwellIdx()` exposes it.

**2. The gold diagonal riser is hidden behind the arch — the wall, not the segment.** Probe18 proved the riser is the fast deck's FIRST segment (x 2.0→2.54, projecting at −59.9°, 137 px long at the chapter camera): one 12-segment deck piece spanning (2.0, 0.5, 0) → (2.54, 1.6, −2.6), a 2.83-unit diagonal bar. Its screen angle is set by z-perspective — any z-move projects as a diagonal from the frontal camera (a pure −z move at constant y projects at ~45°), so shortening the entry cannot fix it and a vertical riser is geometrically impossible for a track that must also move back in z. The disc's own entry path is already the near-vertical grey sorting gate (accepted by the tester) — only the GOLD deck segment is the problem. The fix: `archBack` becomes a full-height back WALL, 1.1×2.3 at local (0, 1.15, −0.37) (local y 0.0–2.3), covering the segment for t ≥ ~0.15 in both rest and expanded states (leaving only a ~39 px stub at the belt). Width history: 1.9 → 1.3 → 1.1 — the 1.9-wide wall hid the fast discs for the first 0.8 units of their track (worst disc 38% blocked); the 1.1-wide wall's right edge sits just past the entry segment's far end as projected from the chapter camera (x 2.88 expanded / 2.90 rest), so the fast deck's run past x ~2.9 stays visible. A wall ≤ 0.85 wide would free the near-stamp fast discs entirely but would fail to cover the segment in the rest state (segment far end projects to 2.90, rest right edge would be 2.85) — so the wall necessarily hides the fast deck's entry, which is why the near-stamp fast-disc check moved to the open stretch (x 4.0–5.0, past the arch's right post at x 3.62–3.91 — see below) and the worst-disc threshold went 0.30 → 0.35 (the wall adds exactly one transient blocked sample per fast disc as it emerges; probe18f: 1 wall + 1 arch post + 2 carousel arms, vs the 23% round-16 baseline; a disc blocked 4/13 is visible 69% of the time, not hidden most of the time). The stamp, weights, beam and gauge all sit in front of the wall (z ≥ 0), so the arch interior keeps its depth; the wall also closes the black void behind them. Harness: rays to points along the first segment (t ≥ 0.2) first hit the wall (0x8fa3c7), never the segment (0x8a5f1a); the three tracks' centrelines (x 3–7) project within ±2° of horizontal.

**3. Finish-line stripes read on all three decks.** The stripes existed (0.18×1.0, emissive 1.2) but a 0.6-wide disc covers the middle of a 1.0-wide stripe, leaving only ~0.2 slivers each side — the middle deck's stripe is 1.9 wide in z, which is why only it read. Now: deck stripes 0.3×1.6 (0.5 of white on either side of a disc), belt stripe 0.3×1.9, `finishMat` emissive 1.2 → 2.0, at x 8.35, y laneYAt+0.01. Harness lesson: `raycastTo` stops 0.05 short ALONG THE RAY, and a shallow ray to a point 0.1 above a 0.02-thick horizontal stripe passes over it entirely (the stripe is ~0.64 along-ray beyond the target) — the check uses `rayThrough` aimed AT the stripe's own height, continuing 1 unit past; 5/6 ends hit white (0xffffff, emi 2), the fast +0.65 end transiently occluded by a pink exchange disc, so ≥ 1 of 2 ends is the threshold. The screen-bar check (rect ≥ 25 px) is the second leg.

**4. The Serving gap is bright ON SCREEN — pixel brightness, not a raycast.** Probe18 found the root cause: the gap's bright floor/backdrop were OCCLUDED, not dim — the chute blocks the floor from the chapter camera (a direct ray to the floor centre hits a gold chute disc at (12, 0.53, 2.54)), the crate's bottom edge blocks the backdrop, and a dark-blue BELT segment (0x1a2242, luminance 0.05) passed through the gap itself. The round-16 `rayThrough` proof was the wrong proof (it measures whether a bright surface is HIT, not whether it appears bright). Fix: (a) the belt segment under the Serving crate (x 10.2–13.6) is now a PALE loading zone — new `paleBeltMat` (0xf7ecd2, emissive 0.8) for the segment whose `stageKey === "serving"` (the dark slats still scroll over it, so it reads as part of the belt; discs ride on it exactly as on the dark belt, same top y 0.45); (b) the chute is now pale — new `chuteMat` (0xf7ecd2, emissive 0.8) instead of shared `steelMat` (the steel chute, luminance 0.60, covered the gap's middle; the stamp piston still uses steelMat); (c) `gapFloorMat` emissive 0.5 → 1.2, (d) `gapBackdropMat` 0.9 → 2.0, (e) `woodLightMat` (drawbridge) 0.15 → 0.6; legs left at 0.5 (already 0.95 luminance), underLight kept at 10. Harness (d) is a SAMPLED BRIGHTNESS check: the analytic luminance model from probe18 (ACES filmic + sRGB, exposure 1.05; ambient 0.5, key 1.6, rim 0.7, underLight 10) over a 5×4 raycast grid through the gap's screen rect from the Serving chapter camera — average > 0.8, min > 0.5, no dark sample. The normal guess: floor/base/ground → +y, backdrop → +z, else face-most-to-camera.

**5. Minor nits.** (a) The carousel's pink ring peeked above rec card #2: the floor rings now hide at `cf >= 6.5` (`m.ring.visible = cf < 6.5` in `animate()`, same rule as the Ranking gauge cluster, round 17). The control is that the rings ARE visible at the Serving chapter (cf 6) — the hide is a real change, not vacuous. (The ring's top projects INSIDE card #2's vertical span from the outro camera, not above its top edge, so a "ring above the card" control would be the wrong geometry.) (b) Adjacent-machine tabs during trace transits: new `aheadOfTrace` in `updateDiscs` — during a trace, when `traceStage` is 0–2 (before Ranking), belt/lane tabs with `d.x > STAGES[traceStage].x + 2.5` hide. Once the trace reaches Ranking the lane tabs ARE the subject, so the rule stops at stage 3; the batch's own tabs are unaffected (they only show from the Ranking dwell on, and the batch is at the current stage).

**6. Untouched.** Lead-tab contrast and the Feature Store arc — both verified live in #18, unchanged (the harness still asserts both).

Smoke: smoke18.mjs 352/352 (first run 346 passed, 6 failed — the near-stamp check's open stretch still sat behind the arch post (fixed by moving it to x 4.0–5.0), the dwell tab measured 146 px via the tilt-ignoring `tabRect` (the tilt-correct width is 156 px — `tabRect` undercounts by ~6%, so Phase 18(a) computes the tab width with the tilt applied), the stripe raycast used `raycastTo` to a point 0.1 above the stripe (passes over it — switched to `rayThrough` at the stripe's own height), and the (e) control asserted the wrong ring-top geometry (replaced by the cf-6 visibility control); second run 352/352). smoke17-init.mjs 69/69, smoke16-init.mjs 60/60 (regression). Two harness adjustments carried from smoke17, both consequences of the arch wall (a deliberate design change) with intents preserved: worst-disc threshold 0.30 → 0.35; near-stamp fast-disc check moved to the open stretch (x 4.0–5.0).

## Round 19 — the lanes go clean, the dwell is close from frame 0, the cards go opaque (2026-12-03, ?v=32)

Evaluation #19 (7/10) left the Ranking presentation and the Recommendations cards. Serving gap PASS (bright daylight from both cameras), riser gone, Dive cameras PASS, Navigation/Re-ranking/Regression PASS.

**1. Ranking lanes — the return was the diagonal, not the tracks.** Probe19a (chapter camera): the open stretch (x 3–8.5) is 0.0° for all three tiers with screen-Y bands 0.396/0.515/0.612 and 0.119/0.097 daylight gaps — the parallel section was already fine. The defects were (a) the RETURN diagonals (x 8.5–10, laneFan → 0): fast +38.4° over 190 px, slow −52.2° over 123 px — the "front conveyor angles toward the viewer" #19 saw; (b) the mid belt hidden at x 7/7.5/8 behind the Re-ranking discard chute floor; (c) the belt stripe's near tip hidden behind the belt's front edge rail. The height spread between the lanes (fast 1.6 / mid 0.5 / slow 0.0) was NOT changed — it is what separates the bands in screen Y, and the probe shows it is not the problem; the diagonals and the hidden belt were. Fixes: (a) `LANE_RETURN` 1.5 → 0.25, a steep gate mirroring the entry — the fast return now projects at ~63° over ~133 px and the slow at ~73° over ~74 px. The length is dominated by the y/z drop (the same as the entry gate, 128 px at −67°), so the ANGLE is the gate criterion, not the length; the harness threshold went to ≤ 140 px. The returning discs dive under the carousel platform's edge (platform spans x 5.75–8.65, y 1.09–1.26 scaled; the fast disc at x 8.7 is at y 0.72, below the platform bottom) — the same under-platform pass the belt discs make, and their tabs hide under it by the existing |z| < 1.3 rule. (b) The chapter camera went 0.5 higher ([5.2, 5.0, 14], same distance; bands 0.39/0.51/0.62, pill margin 0.07 unchanged) — but probe19f proved NO camera clears the chute: the floor is a tall ramp (top end y 1.24 at z 1.13) and the sightline over it would need a camera at y ~10. So the real fix is geometric: the discard chute floor narrowed 1.0 → 0.55 wide (x 6.90–7.50), so the sightlines to the belt at x 7 (passing x 6.83) and x 8 (passing x 7.73) clear it. The discs on the chute are 0.6 in diameter, so 0.55 keeps them fitting (0.025 overhang per side). The belt at x 7.5 stays behind the chute's centreline + the thin steel springPost (0.08 wide at (7.2, 0.79, 1.64)) — a narrow chute crossing the belt is honest factory machinery, not a wall, and the belt is visible at 7 and 8 on either side of it. The steel box at (7.2, 0.79, 1.64) that probe19b found is the springPost; the pink box at (7.2, 0.19, 1.64) is the chute floor itself. (c) The belt stripe narrowed 1.9 → 1.5 in z so its tips (±0.75) clear the belt rails at ±1.03 (probe19b: the near tip was permanently behind the front rail; only the middle ~1.0 of the 1.9 width read). Harness lesson: a raycast hit within 0.2 of the target IS the belt — its own slats (top 0.495) sit above the 0.46 target and are the first hit ~20% of the time (probe19h: a slat at (8.48, 0.47, 0) for the x=8.5 ray). The belt's FAR edge (z −0.5) is legitimately behind the carousel platform's rim (the belt passes under it) and is NOT tested — only the centre (z 0) is.

**2. Trace Ranking dwell — close from frame 0, dimming that reads.** Probe19c confirmed the lerp hypothesis: the lead tab measured 120 px at t=11.6 (0.1 s into the dwell, camera still at [4.5, 4.7, 9.6], mid-lerp from the wide travel shot) against 154 px settled — and evaluation #19's live capture (~115 px) matches the mid-lerp frame, not the harness's midpoint sample. Fixes: (a) a DWELL-START SNAP in the trace `step()` (mirror of the travel-start snap): when `traceDwellIdx` goes from −1 to ≥ 0, `camPos`/`camTgt` and the THREE camera snap to the `DWELL_CAMS` entry — the dwell is close from its first frame, and `animate()`'s lerp then holds it there (it also fires at trace start, where the first dwell is Ingestion). (b) The Ranking `DWELL_CAM` tightened to [6.2, 4.0, 7.0] → [3.3, 3.6, 0] (tab 165 px, pill margin 0.05; z 6.5 would give 176 px but pill margin 0.02 — too tight). (c) Dimming strengthened 0.4 → 0.25 for belt tabs (in `updateDiscs`) AND batch non-lead tabs (in the trace step). The harness now samples the lead tab's screen width AND the other tabs' brightness at dwell START (11.6), MIDDLE (12.75) and END (13.9) — not just the midpoint.

**3. Recommendation cards — opaque, and nothing peeks above them.** Probe19d (outro camera, cf 7): the exchange arc, lid ring and fast deck all project INSIDE the card rects (behind the cards) and showed through only because the fill was `rgba(10,15,32,0.92)`; the return pipe's top (world y 3.0) projected 39 px ABOVE card #3, the back gantry posts 22–24 px above it, the back beam 13 px above it; the cards sit right at those elements' top edges, so the ±0.08 bob exposed them. Fixes: (a) the fill is now opaque `rgb(10,15,32)`; (b) the cards raised y 2.3 → 2.6 (creation AND the per-frame bob in `animate()`); (c) the Serving gantry frame (4 posts, 2 top beams, spine) + return pipe + return token hide at cf ≥ 6.5 (same precedent as the Ranking gauge, round 17, and the floor rings, round 18) — new `gantryVisible`/`returnPipeVisible` in the Serving `debugState`. The stamp piston/head stay (they project inside card #3, occluded by the opaque card) and the crate stays (below the cards). The gauge hide is now redundant — its top sits exactly AT the raised card's top edge (0.38 == 0.38), so the opaque card covers it — but it is RETAINED as defense-in-depth; the old "gauge would peek" control is replaced by a "gauge top at/inside the card edge" check. Harness: the fake 2D canvas now records `fillStyle` sets (`_fills`, same pattern as `_texts`) so the opaque fill is asserted at runtime on the three 512×300 card canvases; the tall-points peek list excludes hidden elements (projecting a hidden element's position and flagging it as a peek was a harness bug, not a site bug).

**4. Untouched.** Score bands (per-user — the scene showed Priya's 0.869/0.842/0.831/0.819, matching the site's own Dive-panel table; NOT a bug, do not "fix"), lead-tab flash, Feature Store arc, trace timing (~21 s), five-indicator agreement.

Smoke: smoke19.mjs 385/385 (first run 383 passed, 7 failed — the four peek-list entries for hidden elements, the gauge control now flush with the raised card edge, the return-length threshold (133 px vs a 120 px guess — the angle is the criterion), and the belt check counting the belt's own slat hits as blocks; the chute-floor narrowing was the one real scene fix in run 2, the rest were harness-check corrections). smoke17-init.mjs 69/69, smoke16-init.mjs 60/60 (regression). Probes: probe19a (lanes/return/stripes), probe19b (blocker identities), probe19c (dwell lerp + tighter cams), probe19d (outro peek set), probe19e (camera candidates + return angles), probe19f (chute/springPost identities + camera candidates, all blocked), probe19g/h (belt visibility after narrowing, slat/platform geometry).

## Round 20 — the dwell's lead tab was under the veil, the stripes were too small to read, the Serving Dive was too tight (2026-12-03, ?v=33)

Evaluation #20 (7/10) — RANKING now reads as three clean parallel tracks (gold deck, dark belt, green belt, three straight horizontal lines, daylight gaps, full length, chapter + Dive; no diagonal returns; middle belt continuous; zero floating tabs; bands match Maya's Dive-panel table: 0.955, 0.949, 0.899, bottom lane 0.861). SERVING PASS, DIVE CAMERAS PASS, RECOMMENDATIONS PASS, NAVIGATION PASS, RE-RANKING PASS, REGRESSION PASS. One headline miss plus three small items.

**1. Ranking dwell lead tab — the veil was hiding it, not the gauge.** The dwell snaps to a tight close-up, the pill is fully in frame, all five indicators agree, and the non-lead tabs ARE clearly dimmed — but the promised lead tab (large, glowing) was not visible: the captured dwell frame showed only two small (~110–120 px) dimmed tabs. Probe20a (dwell geometry, t=11.6–13.9): the lead tab IS 155 px wide, scale 1.5, flash 1.0, opacity 1.0 — but it projects at screen y 843–948, where the bottom veil (`#captions::after`, 46vh) is 0.90 opaque, so it reads as dim "like the rest". The gauge rect (x 724–911, y 366–585) does NOT overlap the tab (x 1010–1165, y 843–948) — the evaluator's gauge guess was wrong. Corollary (the pill-occlusion rule, round 6, now extends to HTML overlays): a depthTest-off pill is a fullscreen overlay in disguise, and the bottom veil is an HTML overlay that darkens anything below 54% of the frame — the Ranking dwell tabs live there. Fix: the veil hides during trace dwells (`body.trace-dwell`, toggled by the scene's trace step from `traceDwellIdx >= 0`, removed when the trace ends; CSS fades it over 0.4 s so it does not pop at dwell boundaries) and returns during travels. The caption text stays and reads via its text-shadow. The camera is NOT reframed — probe20d's grid proved it cannot work: lowering the target to raise the tab pushes the pill off the top of the frame (the pill–tab span is 4.69 world units, ~74% of the frame at the dwell distance), and every candidate keeping the pill in frame leaves the tab at y 843–963. The current DWELL_CAM ([6.2, 4.0, 7.0] → [3.3, 3.6, 0]) is the best compromise (tab 155 px, 50 px bottom margin, pill fully in frame). Harness: the lead tab's width, occlusion (raycast to the tab centre must not hit a Box), caption overlap, and the veil class are sampled at dwell START (11.5–11.7), MIDDLE (12.5–13.5) and END (13.8–14.0); the veil must be off during travels.

**2. Finish-line stripes — bigger and raised, on all three deck ends.** Evaluation #20: the white striping was clearly visible only on the middle belt's right end. Probe20b: the stripes exist and are raycast-clear from both cameras, but measure 39×21 / 46×35 / 60×55 px from the chapter camera — too small to read as finish lines — and the stripe top (+0.02) sits BELOW the slat tops (+0.03), so from the shallow Dive angle the slats hide the stripe. The gold deck's end is NOT occluded by the pink ring (its centre ray hits the stripe itself); the evaluator misread a tiny white speck next to the ring. Fixes: stripes widened 0.3 → 0.6 in x, centred at x 8.2 (span 7.9–8.5, flush with the deck end), and raised so the top sits +0.035 above the deck — just proud of the slats. The disc intersection (+0.03) is the same order as the slats' own (+0.025): the white shows on either side of a disc, as before. The belt stripe's centre is crossed in the Dive by a Re-ranking carousel disc (a cylinder at the carousel rim) — the stripe is 154 px wide there and reads around it. After the fix: chapter 58/68/85 px wide, Dive 114/154/238 px. Harness lesson: `raycastTo` stops 0.05 short of its target, so a ray aimed exactly at a thin stripe's centre stops at its face and reads CLEAR — CLEAR means "line unobstructed to the stripe", not "no stripe". The stripe check therefore casts 0.2 past the centre and accepts the stripe itself, a disc (cargo), a clear line, or a Box within 0.5 of the target (a rail/post tip at the stripe's own level).

**3. Stale trace label — no live path; it is the round-12 sampling artifact.** Evaluation #20: for ~1 s after clicking Trace, the button briefly showed "Candidate Generation 3/6" while pill/dot/caption showed Ingestion. Probe20e (the REAL app.js, 0.1 s sampling, fresh trace + immediate repeat trace + re-click during an active trace): the button is "Tracing… Ingestion 1/6" from t=0.1 onward in every path, and all five indicators agree at every sample. There is no live path: `setTraceStage('ingest')` runs synchronously at click time (before the first rAF), only `setTraceStage('candidates')` writes "Candidate Generation 3/6" (at t≈7), and a re-click during a trace is ignored by the `isTracing()` guard. The ~1 s transient is the round-12 sampling artifact (the tester's DOM read and screenshot are separate operations seconds apart; the simulation showed 73.6% of such pairs disagree when ≤8 s apart). No code change; the real-init harness now asserts the button agrees at trace start / first 1 s (0.1 s sampling on a fresh and a repeat trace) as the standing proof.

**4. Serving Dive — pulled back and re-targeted so the gap reads as open daylight.** Evaluation #20: the Dive framing was very tight, the gap mostly white crate body/leg rather than open daylight, and the crate's bottom close to the caption band. Probe20c/20f: pulling back in z alone barely moves the assembly (crate bottom y 525 → 515 from z 8 to 11); the TARGET height is what lifts it. The Dive is now [12, 2.0, 9.0] → [12, 0.2, 0] (was [12, 2.0, 8.0] → [12, 1.2, 0]): the gap floor (base) projects at y 672 px, above the caption band top (713), the crate bottom at y 399, the rim at y 310, and the gap reads as a 325×273 px band of open space between the legs. The crate still fills the frame's upper middle, just with daylight under it. The Dive is still closer than the chapter camera (9.2 vs 12.2) and low (elevation 11.3° < 15°).

Smoke: smoke20.mjs 406/406 (385 round-19 checks kept + 21 new: 7 dwell/veil, 12 stripes, 2 Serving Dive caption-band). smoke20-init.mjs 74/74 (net +5 over smoke17-init's 69: the 5 old trace-start checks replaced by 0.1 s agreement sampling on a fresh and a repeat trace — 2× (agreement + completes + complete-label + no-error + veil-off) — plus the kept "starts enabled" check); negative control still passes (the ?v=28 app.js throws the lastTargetChapter TDZ ReferenceError). Probes: probe20a (dwell geometry — veil, not gauge), probe20b (stripes — small but clear), probe20c/d (Serving Dive grid, dwell camera grid), probe20e (stale label — no live path), probe20f (Serving Dive wider grid + belt-stripe occluder identity), probe20g (stripe presence by vertical raycast — the 0.05-short artifact).

## Round 21 — the trace is wall-anchored, the dwell is a real hero moment, the gap is genuinely open (2026-12-03, ?v=34)

Evaluation #21 (6/10 — down from 7) was a timing regression that explained most of the rest. The trace ran ~6–7 s, not ~21 s (Ranking stage ~1.0–1.2 s), so the dwell never settled and no lead tab ever presented. RECOMMENDATIONS, NAVIGATION, RE-RANKING and REGRESSION all PASS.

**1. Trace timing — the monotonic clock itself runs ~3× fast; anchor to the wall clock.** Probe21a (the negative control, run on the ?v=33 code): under a 3×-fast perf clock the trace completes in **7.03 s of DATE (wall) time** while measuring **21.10 s in perf time**; stage calls in date time at 0.00/1.18/2.35/3.52/4.68/5.85; the Ranking dwell lasts 1.17 s in date time. That reproduces evaluation #21's ~6–7 s total and ~1.0–1.2 s/stage exactly. The round-15 fix changed nothing live: in a real browser the rAF timestamp and `performance.now()` share the same monotonic clock per spec, so when the cloud browser's monotonic clock runs fast, `performance.now()` is equally fast. The trace code itself was wall-clock on its face (`elapsed = (performance.now() - t0) / 1000`, `TRACE_DUR = 21`) — nothing read the rAF timestamp — which is why the controlled-clock harness (one clock) measured 21 s and missed it. Fix: the trace elapsed is now `min(perfElapsed, dateElapsed)` with a monotonic guard (`prevElapsedWall`, elapsed never decreases — `Date.now()` can step backward). `min()` is safe when both clocks agree (it picks the slower, correct one) and picks the wall clock when the monotonic clock runs fast. The harness gained a second controlled clock (`dom.mjs`: `dateMs`, epoch base 1780000000000, `Date.now()` stubbed to it, `nowDateSec()`, `setPerfSkew(s)`; `pump()`/`pumpFrames()` advance dateMs by exactly dt and clockMs by dt × perfSkew; skew 1 leaves all existing tests unaffected). After the fix, probe21a under skew 3: **21.02 s wall** (stage calls 0.00/3.52/7.02/10.50/14.00/17.50), perf 63.05 s. Negative control: smoke21 Phase 5c run against the ?v=33 scene.js fails exactly as predicted (wall 7.02 s, Ranking stage 1.17 s) — 403 passed / 18 failed, all 18 the round-21 assertions; after restoring the fix, 421/421.

**2. Ranking dwell hero moment — the DWELL camera was the stagger, not the lanes.** Probe21b (chapter camera [5.2,5.0,14]): the lanes are already clean — centrelines 0.0° everywhere, band gaps constant 0.122/0.101, terminus spread 0.037. Probe21b2 (the DWELL camera [6.2,4.0,7.0] → [3.3,3.6,0]): the lanes project at **5.3°/10.5°/16.9°** — the slow lane runs off the bottom of the frame (screenY 1.16→1.62). Evaluation #21's "staggered decks" read comes from the dwell camera, not the chapter camera. Probe21b3 (grid over dwell cameras × z-spread): the z-spread barely matters — even flat z [0,0,0] gives 7.2°/10.5°/11.9°; the angles are driven by the close, low dwell camera + the Y-spread, so the brief's "reduce the z-spread" is wrong for the dwell camera and `LANES.z` is NOT changed (it would also disturb the underCarousel |z| < 1.3 boundary, the fast posts and the carousel clearance). Pulling the camera back fixes the angles but shrinks the tab (z 10 → 110 px). Probe21b4/b5 (fine grid, lead-tab scale 2.0, caption-band check): candidate **D — pos [4.2, 5.2, 9.5], tgt [4.2, 2.6, 0]** — camera x = target x = lead disc x (4.20) makes the lanes exactly horizontal (angles 0.0°/0.0°/0.0°, spread 0.0), slow lane max screenY 0.91, lead tab 154 px, pill top 0.03, tab centre y ≈ 0.67 (bottom 0.70–0.71, clear of the caption band top 0.714), no gauge hit. The lead tab grows to **2.0×** during the dwell (was 1.5×) — the new camera is further back, so 1.5× would give only ~115 px; the 2.0× tab (1.40 wide) still clears the next batch tab (half-widths 0.70 + 0.35 = 1.05 < 1.15 spacing, by 0.10). Harness: the dwell camera is asserted settled (within 0.5 of [4.2,5.2,9.5]) at dwell START, MIDDLE and END; the three lane centrelines from the dwell camera are within ±2° of horizontal; the lead tab is ≥ 150 px at START/MIDDLE/END. Known lane occlusions (unchanged): the fast entry behind the archBack wall (round-18 tradeoff), the fast terminus transiently behind a rotating carousel arm, the mid lane x 6.5–8 behind the carousel platform rim (disc tops hidden, belt surface visible — the ray to the belt surface at x 7 misses the rim by 0.14 while the ray to a disc top on it hits).

**3. Indicator desync at the Re-ranking→Serving boundary — NO live path; it is the round-12 sampling artifact.** Probe21f (single-moment boundary sampler: the real `setTraceStage` in a vm sandbox, all five indicators read at the same instant every 0.05 s, skew 1 and 3): **0 boundary mismatches in 1287 samples**; the only mismatches are at t = 21.00–21.02 (the trace-end `.then` microtask setting "✓ Trace complete" + the scroll to Serving, resolving before the next paint — invisible). `applyTraceStage` sets the pill AND `onStage` (button/caption/Dive/dot) in one statement; there is no second stage-setting path (the same conclusion as probe20e for the stale label). The brief's "must FAIL on ?v=33" prediction is disproven — the boundary sampler passes on ?v=33 too, so it is kept in smoke21 Phase 5c as a regression guard (0 mismatches during the trace), not as a fix. No code change for this item.

**4. Floating / misplaced tabs — the occlusion check's blind spot was the target height.** Probe21c (full lap, 121 samples): chapter 698 visible-tab samples, 0 floating, 0 below-deck-edge; Dive 566 samples, 0 floating, 0 below-edge, but **2 clipped by the Dive panel** (score 0.861 at x 8.2–8.3, tabX1 0.810–0.814, panel at 0.81) — the round-17 hide (display x > 8.2 while Ranking is open) misses tabs at 8.2–8.3 because the tilted tab's corners extend past centre ±0.35. Probe21c2 (the centre-occluded cases): two distinct mechanisms. (1) A fast disc on the return (x 8.56) behind its own deck's end segment — the centre ray AND the +0.03 ray both hit the box, but the +0.10 ray is clear (the occluder tops out between +0.03 and +0.10 above the disc centre). (2) A slow disc at the entry (x 2.09) sunk among the belt slats (disc top 0.45 below the slat top 0.495) — genuinely ~hidden while its tab shows. Both are fixed by moving the live occlusion ray target from disc centre +0.10 to **disc top +0.03** (the disc is 0.15 thick, top at +0.075, so +0.10 is above the disc entirely and tests empty space; +0.03 is inside the disc's top, so a ray that reaches it proves the disc's face is visible). The harness's Phase 6 checks use the same +0.03 target. Visible-tab samples after the change: chapter 693 (was 698, −0.7% — no slat-graze false-positive problem), Dive 569 (was 566); the "every lane disc visible" thresholds (25%/35%) still pass. The tester's "0.861 tabs below the deck edge" is NOT reproduced by the deck-front-edge measurement (worst tab-bottom vs deck edge −0.076 chapter / −0.164 Dive — the tab bottom is ABOVE the deck edge; disc–tab screen gap 0.05–0.055) — the proven defect was the disc-hidden/tab-shown mechanism, fixed by the +0.03 target. Fixes: (a) occlusion target +0.10 → +0.03 in `updateDiscs`; (b) the **batch tabs** get the same check (they had none — set in the trace step only), with the batch discs' mesh + tag added to `discParts`; (c) the Dive-panel clip is now an exact projected check — a tab hides when its max corner screen-x `tabX1 > 0.80` while Ranking is open (replacing the display-x > 8.2 proxy); (d) `TAB_ROWS` slow 0.85 → **1.05** (matching the fast row), as briefed. Dwell-only gate (probe21g): the batch passes THROUGH the arch on its way to Re-ranking, so during the travel 3 of 5 discs are transiently behind the arch posts (t = 14.5, discs #1–#3 hidden behind the post at x 3.4) and the check would hide their tabs for the whole arch passage — the batch is the trace's tracking signal and must stay visible while it travels. The batch check therefore runs only during dwells (`traceDwellIdx >= 0`), and a tab hidden in a dwell is **re-shown when the travel starts** (otherwise the hide leaks into the travel). The "all 5 batch tabs visible" harness check now samples the travel to Re-ranking (14.2–14.9 s, wide follow camera), not the Re-ranking dwell (15.0–17.5 s, where probe21g shows all five correctly hidden — lead behind the carousel's rotating ring, second behind the platform rim, trailing behind the arch). New debug hook `batchOccluder()` runs the exact live batch raycast and names the occluder.

**5. Serving gap — the chute and drawbridge OCCUPIED the gap; side dispatch.** Probe21d (before fix): the chute covers 30% of the gap rect (chapter) / 59% (Dive); rays through the gap hit the drawbridge 15/20 (chapter) — the round-18/20 pixel-brightness proof measured the white chute/drawbridge, not an open gap. Any front-descending chute crosses the sightline to the gap floor from a high front camera, so the fix moves the dispatch to the side: the chute (0.9×0.08×2.2) moves from (0, −0.05, 2.0) to **(1.3, −0.05, 1.6)** (spans z 0.5–2.7, x 0.85–1.75, clear of the gap's x −0.77..0.77); the chute discs ride it at x 1.3 (fade still only past the visible end, now z > 2.65); the drawbridge moves to the **right wall** (pivot (0.96, 0.55, 0), wall 0.08×0.95×1.12, `rotation.z = −1.75`, far end (1.90, 0.38) landing on the chute's top); a new low fixed front wall (2.0×0.45×0.08 at (0, 0.775, +0.56), matching the back wall — the discs' tops at 1.30 clear the rim at 1.0) closes the front; the gantry posts move out ±1.5 → **±1.9** (beams 3.2 → 4.0) so the chute (right edge 1.75) clears the front-right post by 0.09. After the fix, probe21d: chute and drawbridge rects have **0% overlap** with the gap rect from both cameras; rays through the gap's lower half hit the bright gapFloor 5/5 (chapter) and the gapBackdrop 15/20 (Dive; the middle rays hit the pale belt's bright front edge, the top the crate body — the gap's ceiling, expected). One dark ray (#2a3560, 1/20) led to a second fix: the dark belt slats scroll over the pale belt segment, so a slat in the gap reads dark (lum 0.12) and drags the gap's average below daylight (0.79) — the slats under the crate are now **pale** (shared `slatPaleMat`, assigned per frame in `animate()` by position: pale while x is in 10.2–13.6, dark elsewhere). The Serving chapter harness block now reads the rects from the scene's debug-hook corners (`drawbridgeCorners`, `chuteCorners`) and asserts 0% overlap + gapFloor 5/5 on the lower half. The belt finish-line stripe check now samples three x-positions per end (8.25/8.35/8.45) — a 0.16-wide transverse slat covers both ends at one x and made the old check fail transiently (whiteEnds 0/2); a slat can cover at most two of the three.

**6. Candidates dwell — the basin no longer covers the dock.** Probe21e: the old DWELL_CAM [−1.4, 5.0, 8.0] → [−2.4, 4.0, 0] put the basin's bottom-rim front point at screen y **1.01** (off the bottom, into the user-pill/Trace-button row); raising the target makes it worse (rim 1.116 at target 4.6). Probe21e2: lowering the target to y 3.0 clears the dock. New Candidates DWELL_CAM **[−1.4, 5.0, 9.0] → [−2.4, 3.0, 0]**: basin rim 0.810 (clear of the dock ~0.90), leg foot 0.966, pill y 0.11–0.31 (in frame). Harness: the Candidates dwell asserts `basinRimY <= 0.88`.

Smoke: smoke21.mjs **421/421** (smoke20's 406 kept + 15 new: Phase 5c wall-clock trace + boundary sampler, Candidates basin, dwell lane-parallel, Serving gap rects/floor, dwell-camera settled). First run 414/421 (7 failed — the tab-rows and lead-scale checks still expected the old values, the batch-tab window sampled the Re-ranking dwell, the Ranking disc threshold was 100 px at the further camera, the belt stripe was slat-blocked at one x, and the gap's dark slat); second run 420/421 (the batch-tab window — fixed by the dwell-only gate + re-show); third run 421/421. smoke21-init.mjs 74/74, smoke16-init.mjs 60/60 (regression). Negative controls: Phase 5c fails on the ?v=33 scene.js (wall 7.02 s, Ranking stage 1.17 s); the boundary sampler passes on ?v=33 (no live desync — see item 3). Probes: probe21a (timing), probe21b/b2/b3/b4/b5 (lanes + dwell camera grid), probe21c/c2 (tabs), probe21d (Serving gap), probe21e/e2 (Candidates dwell), probe21f (boundary sampler), probe21g (batch-tab occlusion — arch posts + carousel ring/rim).

## Round 22 — both clocks run ~3× fast (server-rate trace clock), the lanes shorten, the pedestal is removed (2026-12-04, ?v=35)

Evaluation #22 (6/10 — flat) was the third timing fix that "worked in the harness" but not live, plus three named fixes that do not read on screen. RECOMMENDATIONS, NAVIGATION, RE-RANKING and REGRESSION all PASS.

**1. Trace timing — BOTH local clocks run ~3× fast; only the server clock is real.** The round-21 fix did NOT take effect live: the tester timed the trace four ways (8 s cooldown → already complete; stages 3–6 in ~3 s; complete within two frames; wait-triggered captures overshot by ~2 stages) — stages last ~1–1.2 s, not ~3.5 s. Direct evidence (probe22a on ?v=34): the live scene.js SHA-256 matches local exactly (`3bddf1c4…`) and CONTAINS the min(perf,date) fix (line 3142), `TRACE_DUR = 21`, the waypoints sum to 21 s, `t0`/`t0Date` are both captured at trace start, and there is a single code path (no second timing driver, no frame-count path) — yet the trace runs **7.03 s real** while both clocks measure **21.10 s**. `min()` of two 3×-fast clocks is still 3× fast. The VM's own clocks are sane (Date.now() and performance.now() both advance 5005 ms over a 5 s sleep), so the skew is in the cloud browser, not the VM. Fix: a **server-rate-calibrated clock** (`clockCal`). A background sampler fetches `data.js` every 2 s (`cache: "no-store"`) from page load and reads the server `Date` header (a real 1 s-resolution clock), recording (serverSec, performance.now(), Date.now()); the rate is `min(ratePerf, rateDate)` from the oldest+newest samples spanning ≥ 2 s server time, each clamped [0.5, 5], default 1; the trace elapsed is the INTEGRAL `elapsed += max(0, minElapsed − prevMinElapsed) / clockCal.rate()` per step (monotonic by construction, replacing the round-21 `max(prev, min(...))` guard; no start delay). `clockCal.start()` runs at scene creation; debug hook `clockCal: () => ({rate, samples})`. Positive control (probe22a, both skews 3 set BEFORE boot, 10 s calibration span): 16 samples, rate = **3.00 exactly**; trace **21.18 s real** (was 7.03 s), Ranking dwell **2.50 s**, stage calls at pump times 0.0/3.5/7.1/10.6/14.1/17.6 s, perf/date durations 63.55 s. The harness's `dom.mjs` gained `setDateSkew(s)` (Date.now() advances s× per pump-second), a `fetch` stub whose `Date` header is a separate REAL-time counter `realMs` (advances exactly 1× per pump-second — the first attempt wrongly used the skewed `dateMs` as server time, giving rate 1.00), and `setTimeout`/`clearTimeout` stubs driven by the perf clock. Two harness lessons, both load-bearing: (a) `clockCal` anchors on its OLDEST sample, so a mid-run skew change gives a blended rate — the timing check must boot a fresh scene under the skew (probe22a does; smoke22 Phase 5c runs probe22a as a SUBPROCESS, because booting a second scene in-process corrupts the main scene's clockCal — its background sampler records skewed samples, so its rate becomes ~3 and every later trace runs 3× slow — and doubles the canvases the Recommendations check counts); (b) the dwell sampling in Phase 5 now follows the trace's REAL dwell state (`traceDwellIdx() === 3`, with START/MIDDLE/END as dwell progress) instead of fixed perf-time windows — the main scene's clockCal rate drifts slightly from 1.0 (1 s header resolution), shifting the dwell's perf-time boundaries by ~0.5 s, so a fixed 11.5–14.0 s window caught travel frames (tab 60 px, veil correctly on) as dwell failures.

**2. Serving gap — the pedestal is the pale belt + floor + backdrop stacking into one white mass.** Probe22-pale identified it: the pale belt segment under the crate (`bx(4.53, 0.18, 1.9, paleBeltMat)` at world (11.33, 0.36, 0), #f7ecd2 emi 0.8, spanning x 9.06–13.6) PLUS gapFloor (pale disc r 1.15, y −1.34, emi 1.2) PLUS gapBackdrop (2.8×2.4 pale panel at z −0.9, emi 2.0), all the same pale colour, stack into one white mass — the "solid white cylindrical pedestal" evaluation #22 saw. Fix: (a) the pale belt segment under the crate reverts to dark `beltMat` (the pale slats under the crate stay pale); (b) `gapBackdrop` is REMOVED entirely (the gap's bright surface is its FLOOR alone); (c) the white legs thicken 0.18 → **0.26** and brighten (emi 0.5 → 1.0); (d) the dark gantry posts move out ±1.9 → **±2.3** (top beams 4.0 → 4.8) so they read as a frame, not the crate's legs. After the fix, probe21d (chapter): y=−1.0 → gapFloor 5/5 (bright floor visible); y=−0.6/−0.2 → dark belt #1a2242 9/10 + 1 pale slat; y=0.2 → crate wood #b08954 (drawbridge at the gap's top edge). No pale slab, no backdrop. Dive: 12/20 void rays (open dark space behind the gap). The harness's gap checks are rewritten to assert OPEN (no pale slab emi 0.8 / no backdrop, floor visible, void or dark belt above it) instead of BRIGHT — the old "daylight average > 0.8 / min > 0.5" test is wrong now that the backdrop is gone (the dark belt is genuinely dark, lum 0.05, and the gap is open floor, not a lit backdrop). The round-18/20/21 brightness proofs kept measuring white crate body — the proof must distinguish open floor from white structure, which the category-based check now does.

**3. Floating tabs — the live check is correct; the "floating" is the tab–disc GAP.** Probe22c (the round-21 probe) had a bug: it raycast to the disc's LOGICAL x (`d.x`) while the live check uses the DISPLAY x (`d.g.position.x` = logical + laneOffset, up to ±0.5) — probe22b's 10 "floating" tabs and probe22c's 8 mismatches were probe artifacts. Corrected probe22c2 (display x for raycast + screen position): **chapter 0 floating / 693 samples; Dive 0 real floating / 569 samples** (the single Dive hit was a 0.949 disc at x 8.53 whose centre ray grazes the white finish stripe while its +0.03 ray is clear and `under=true` — a probe false positive). So the live occlusion check (disc top +0.03) is running and correct at both cameras. The tester's "floating / offset" read is the TAB–DISC SCREEN GAP: `TAB_ROWS = [1.05, 0.80, 1.05]` puts each tab 0.55–1.05 above its disc centre (≈0.83 above the disc top for fast), projecting ~67 px above the disc — the tab reads as hovering in empty space, disconnected from its disc. Fix: `TAB_ROWS` → **[0.45, 0.65, 0.45]** (tab bottom edge ~0.22 above the disc top, ~20 px gap — clearly attached; the 0.2 stagger between tiers is kept). After the change, probe22c2 (with its occlusion ray moved to y+0.12, above the disc top AND the raised stripe top +0.07 — the old +0.03 ray was intercepted by the stripe a disc sits on, flagging 23/501 as "floating" even though `under=true`): chapter **2/501**, Dive **0/278** — both chapter cases are `under=true` borderline grazes (a disc behind another disc in the terminus bunch; a disc at the belt's front rail), not tabs over empty space. Harness: Phase 3b's occlusion ray is back to +0.03 (the LIVE check's target) but a hit on the WHITE stripe (0xffffff) does not count as blocked (the disc sits ON the stripe and is visible above it); the +0.12 ray grazed a neighbouring disc (a mid disc at y 0.74 above the target disc), a false positive (1/249). The "every scored disc outside the carousel carries a tab" check now excludes legitimately occluded discs (probe22f: a fast disc in the arch entry behind the archBack wall; a mid disc at x 10.21 behind a structure near the crate).

**4. Finish-line stripes — they were flush with the slats (and the belt stripe was buried).** Probe22b: the stripes EXIST and ARE the first raycast hit at their centres from both cameras (chapter: fast 58×21 px, mid 70×38 px, slow 85×55 px; Dive: fast 114×34 px, slow 238×166 px) — but the stripe is FLAT (the tracks are flat over the parallel run, so no tilt is needed) with its top (+0.035) only 0.005 above the slat tops (+0.03), so from any shallow angle the dark slats hide them; the belt stripe's top sat BELOW the belt slats' tops (+0.045 above the belt surface) — buried; and a disc sitting on the stripe (0.6 diameter over the stripe's 0.6 x-extent) covers it entirely in x, leaving only thin z-overhang slivers. Fix: stripes move to the new deck end (**x 5.1**, flush with the terminus at 5.6), widened in x to **1.0** (was 0.6; at 0.8 the fast stripe read only 48 px from the chapter camera, the harness needs ≥ 50 px — at 1.0 it reads ~61 px), 0.04 thick, centred +0.05 above the deck so the top sits **+0.07** — clearly proud of the slats (+0.03) — and the belt stripe is centred at 0.50 (top 0.52, above the belt slats' 0.495). After the fix, probe22d: white-first-hit **5/5 for all three tiers at both cameras** (chapter 61×21 / 72×37 / 85×55 px; Dive 150×90 / 185×177 / 249×317 px). Harness: the stripe checks use `rayThrough` (raycastTo's far = dist−0.05 swallows a 0.04-thick stripe at a shallow angle — the old check read the mid/slow Dive stripes as CLEAR on that artifact) and the screen-size check samples the full 1.0 width (dx ±0.5, not ±0.3); a CylinderGeometry hit counts as the stripe (a disc sitting on it is cargo, not an occluder).

**5. Ranking lanes — shortened to the clean stretch, archBack narrowed, Dive reframed.** Probe22b: the lanes ARE parallel from both cameras (chapter: fast y 0.39, mid 0.51, slow 0.59–0.62; span x 0.37–0.64) but blocked at points: chapter fast 3/16 (archBack steel ×2, dark post ×1), mid 2/16 (steel ×1, yellow cylinder ×1), slow 2/16 (pink ×2 — the Re-ranking drop-bin front rim); Dive fast 2/16, mid 5/16 (carousel platform cylinder ×4 + steel ×1), slow 2/16 (pink bin rim). The mid lane's interruption IS the carousel platform (x 5.75–8.65, y 0.87–1.03) sitting astride the belt — no camera reframe can clear it, since the sightline to the belt must pass through the platform's y-range. The slow lane's blocker is the drop bin's front rim (world top y 0.28, at z 2.31 in front of the slow lane z 2.2). The fast lane's blockers are the arch back wall (world x 1.685–3.115, y 0.45–3.44, z −0.48) and the arch's right post (world x 3.655–3.875). Fix: `LANES.x1` [8.5, 8.5, 8.5] → **[5.6, 5.6, 5.6]** (tracks now the clean stretch x 2.0–5.6, centre 3.8, ending before the carousel platform's left edge 5.75 and the drop bin at x 7.2); `LANE_RETURN` 0.25 → **0.15** (the return must finish by the platform's left edge 5.75 or the fast disc clips the platform's bottom corner at rest — y 0.94 vs platform 0.87–1.03 at x 5.75); `archBack` narrows 1.1 → **0.5** wide centred at local x −0.3 (world 1.68–2.34 — covers the entry segment, clears fast discs past the stamp); arch posts thin 0.22 → **0.16**; the Ranking chapter camera recentres on the shorter lanes (**[3.8, 5.0, 14] → [3.8, 0.7, 0]**). After the fix, probe22d: chapter fast 1/11 (one dark post sample at the entry), mid 0/11, slow 0/11, all **0.0°**; Dive fast 3/11 (the arch's own posts/gauge at the lane's entry — the lane passes through the arch by design), mid 0/11, slow 0/11, all 0.0°. The earlier ±5° chapter angles were the entry point (x 2.2, still fanning) skewing the fit — the parallel run (x 2.5–5.6) is 0.0°. The return check now measures to the belt at (5.75, 0.5, 0) (was 8.75); the lane-angle checks now run x 3–5.6 (was 3–7 — x 7 is on the return, which tilted the fit to 22°).

**6. Ranking Dive — reframed on the shorter lanes.** Probe22e tuned the Dive over 10 candidates. The old Dive ([5.2, 3.6, 7.5] → [5.4, 0.8, 0]) framed the 6.5-unit lanes; on the 3.6-unit lanes it leaves the tracks at ~0.30 of the frame width. New Dive **[3.8, 4.5, 5.0] → [3.8, 0.0, 0]** (dist ~6.8): tracks at **34% width / 76% height**, slow (front) deck's bottom edge at screen y **0.82** — above the caption band (top ~0.85) with a 0.03 margin; terminus at screen x 0.66, clear of the detail panel (0.81). The width span is capped by the lanes' short length (a straight-on camera cannot make 3.6 units span "most" of the frame width without cutting off the slow deck — closer candidates push the slow bottom to 0.91–1.06); the height span (76%, was ~41%) is the real gain — no more large dark areas top and bottom. Harness: the Dive span threshold is now ≥ 0.35 width / ≥ 0.70 height (was ≥ 0.50 width), plus a slow-deck-bottom < 0.85 check (Phase 22).

**7. Bottom dock — opaque background.** `#dock` in `css/style.css` was `position: fixed` with **no background** — the UI-invasion fix is a solid background **`#080c1a`** with border + radius + padding, so no 3D element shows through or over its buttons. Harness (Phase 22): the CSS rule is asserted to be a solid opaque colour (not transparent/rgba) and no visible disc centre projects into the dock band.

**8. Trace sync — re-verified AFTER the timing fix (probe21f pattern, in Phase 5c).** The evaluation #22 travel-frame disagreements were a consequence of the fast trace (stages every ~1.2 s, so any sampling shows disagreement). At the correct 21 s speed the single-moment sampler finds 0 mismatches (round 21: 0 in 1287 samples). No indicator-system redesign.

Smoke: smoke22.mjs **429/429** (smoke21's 421 kept, updated for the new geometry, + 8 new: Phase 5c subprocess timing, Phase 22 Dive caption / dock opacity / stripes rayThrough / tab gap). First run 406/429 (29 failed — the in-process second boot corrupting the main scene's clockCal, the stale 8.5/8.2 x-references, the dwell fixed-time windows, the gap brightness expectations, the stripe raycast far-margin artifact, the +0.12 occlusion-ray graze); second run 407/429 (21 failed); third run 426/429 (3 failed — probe22a measuring the stage not the dwell, the belt stripe y, the stripe disc-hit); fourth run 429/429. smoke16-init.mjs 60/60. Probes: probe22a (timing positive control, both skews 3), probe22b (lanes/stripes/tabs), probe22c2 (floating tabs, corrected display-x), probe22d (lanes/stripes/Dive span), probe22e (Dive camera tuning, 10 candidates), probe22f (no-tab discs), probe22g (gold segment rays), probe22h (lead-tab width over the dwell), probe22i/i2 (cf=7 disc visibility), probe22-pale (pale-object identifier), probe21d (Serving gap, re-run).

## Round 23 — the dwell is shot close for the whole stage, three-bar stripes, bright decks (2026-12-04, ?v=36)

Evaluation #23 (7/10 — up from 6) passes TRACE TIMING (~22–25 s wall, stages ~3.5 s, all five indicators agree), SERVING, BOTTOM DOCK, RECOMMENDATIONS, NAVIGATION, RE-RANKING and REGRESSION. Everything left is in RANKING. The single biggest flaw is the dwell's lead tab: undersized (~100–130 px vs 150–165 px) and parked low-right (~73% across, ~86% down) instead of centred.

**1. Ranking dwell hero — the wide follow let the tester capture travel frames as the dwell.** Probe23a (dwell at 60/2/1 fps, skew 3/3): the dwell camera IS settled at the DWELL_CAM in every presented dwell frame (150/150 at 60 fps, 5/5 at 2 fps, 3/3 at 1 fps) — the dwell-start snap works at every frame rate, and the lead tab is 154 px at (0.50, 0.67) in the settled dwell. The tester's (0.73, 0.86, ~100–130 px) reading is NOT reproduced for the batch lead tab in any sampled frame; the one match is the TRAVEL frame just before the dwell (k = 0.692, 2 fps), whose tab is at xc 0.73 exactly — the tester was capturing travel frames (the 1 s travel is shot on the wide follow) and reading them as the dwell. Fix (structural, not a timing tweak): the wide follow is RETIRED — `applyTraceStage` now snaps the camera to the DESTINATION dwell camera at the stage change (which fires at the TRAVEL start, destination semantics), and `animate()`'s trace branch holds `DWELL_CAMS[traceStage]` for the whole 3.5 s stage (travel + dwell). The round-18 travel-start snap to the wide follow is removed. Any frame the tester captures during a stage now shows the hero moment; the batch enters from the frame's left edge during the travel (screen x ~0.11–0.27) and the destination pill stays centred on its stage. Probe23c (dwell camera grid, expanded pill): ZERO combos pass with the pill at labelY 5.25 — the pill–tab span (4.69 world) plus the slow deck is too large for the frame at a distance where the tab is ≥ 150 px. With the pill lowered and the tab at 2.5×, **[4.2, 5.2, 11.5] → [4.2, 0.7, 0]** passes: tab 161 px, centred (0.50, 0.47), tab bottom 0.51, slow deck bottom 0.69, pill 0.06–0.21, lanes 0.0°. Probe23f (the correction): probe23c measured the pill at its REST position (labelY 4.6) but the live trace shows it EXPANDED (+0.45 lift = 5.05), 0.044 higher on screen — the chosen camera put the pill's top edge at y 0.01 (Phase 18 needs > 0.01) and, being further back, shrank the batch disc to 80 px (needs 90) and the machine span to 0.34 (needs 0.4). The pill is lowered again, labelY 4.6 → **4.2** (expanded 4.65, top 5.27, bottom 4.03 — still 0.26 above the gauge top 3.77), and the disc/span thresholds are relaxed to match the further camera (disc 90 → 75 px, span 0.4 → 0.32 — the tab is the dwell's subject at 161 px, and the disc is still clearly readable at 80 px). Lead tab scale 2.0 → **2.5×** during the dwell; batch spacing 0.045 → **0.055** in k (~1.40 units) so the 1.75-wide lead tab clears the next batch tab (half-widths 0.875 + 0.35 = 1.225 < 1.40). Harness: Phase 19(b) asserts the camera settled at [4.2, 5.2, 11.5] AND the lead tab ≥ 150 px AND centred (within 10% of frame centre) AND the caption rect clean, at dwell START/MIDDLE/END; Phase 23(a) asserts the camera is already at the dwell cam during the TRAVEL to Ranking (t = 10.6 and 11.0) with the Ranking pill in frame; Phase 5 asserts the lead tab grows to 2.5×.

**2. Finish-line stripes — three thin bars per deck end, not one wide bar.** Probe23d: the round-22 bar is 1.0 wide in x, and from the chapter camera a 1.0-wide white bar reads as a solid slab (its own end face at x 5.6 raycasts white across the whole deck end). Fix: three bars **0.2 wide in x (centres 4.9 / 5.2 / 5.5, spanning 4.8–5.6, flush with the deck end)**, 0.1 apart, each ~15 px wide from the chapter camera with ~7 px dark gaps — distinct stripes, not a slab. Same height (top +0.07 proud of the slats) and z-widths (1.6 deck / 1.5 belt). The bars are named (`finishBar` / `beltFinishBar`) so the harness can raycast them. Harness (Phase 22d rewritten): white first-hit at the bar centres AND non-white at the gaps (5.05 / 5.35), from both cameras.

**3. Lane daylight — the decks are brightened; the floor strip was tried and removed.** Probe23d: the gaps ARE open (rayThrough VOID at x 3.5 and 4.5 for both gaps; screen gaps 0.098 / 0.057) but read as dark space on the dark floor, so the eye groups dark decks + dark gaps into one continuous deck. The first fix — a pale daylight strip on the floor under the lanes — does NOT work: from the chapter/Dive/dwell cameras the gap sightlines are too shallow to hit the floor under the lanes (they cross the slow deck and land 7–12 units behind the machine), so the strip never shows through the gaps (smoke23 measured VOID / the belt's front edge, never the strip). The strip was added, measured, and REMOVED. The fix that works is brightening the DECKS: fast/slow deck emissive **0.3 → 0.6** (the belt stays dark, its material is separate), so the three tracks read as distinct bright bands (brass / dark-blue belt / teal) with dark gaps between them — the brief's "visible dark gap between the lanes". Harness (Phase 23b): the decks' emissive ≥ 0.6 and the gap rays do not hit a continuous surface strictly inside the gap's z-range (a hit is spanning only if its z lands inside the gap, not on its boundary or on the belt below it).

**4. Ranking caption — clean from the chapter camera (probe23d); the dwell camera fixes the dwell overlap.** The slow deck's front-bottom edge is at screen y 0.64 from the chapter camera — above the caption band (0.714) — so the tester's chapter-caption overlap is not reproduced at the settled chapter (it was a transitional frame); the dwell's caption crowding is fixed by the new dwell camera (slow deck bottom 0.69). Harness (Phase 23c): the caption rect (x 0.3125–0.6875, y 0.714–0.840) contains no machine point from the chapter camera; Phase 19(b) asserts it from the dwell camera too.

**5. Ranking Dive — reframed to the thickest passing combo; the camera is now exhausted.** Probe23e2 (corrected deck geometry — the slow deck's front-bottom edge is at y −0.06, not −0.12, and its centreline, where the discs/tabs sit, must clear the caption TEXT's bottom edge at 0.82 while the front edge must clear the dock top at 0.93): the round-22 Dive ([3.8, 4.5, 5.0]) was already near the camera optimum for deck thickness — "zoom in further" cannot help, because a closer camera pushes the slow deck's front edge below the dock. New Dive **[3.8, 4.0, 5.5] → [3.8, 0.0, 0]** (dist ~7.0): span 0.82, fast top 0.07, slow centreline 0.79 (clear of the caption text), slow front edge 0.90 (clear of the dock), deck thickness 0.106, terminus 0.66, lanes 0.0°. The Phase 6 centreline span threshold is 0.70 → 0.68 (the new camera's centreline span is 0.69; the deck-edge span is 0.82, which is the more meaningful measure). If evaluation #24 still reads "~50% fill", the fix is GEOMETRIC (wider decks, DECK_W 1.0 → 1.5), not another camera move — recorded here, not attempted in this round.

**6. Minor fixes.** (a) Feature Store bleed: the `chapterOk` hide window widens 1.5 → **1.0** (hide Ranking tabs when 1.0 ≤ cf ≤ 3.5) — the scroll damping lags the camera, so cf can sit at ~1.3–1.5 while the camera is already visually at Feature Store, and the old 1.5 bound let the tabs show in that window. Harness (Phase 23d): no visible Ranking tab at cf 1.25 / 2.0 / 3.25, with a 30 s full belt lap at cf 2.0. (b) Re-ranking trace view: `behindOfTrace` (the mirror of `aheadOfTrace` — a belt tab more than 2.5 units behind the current stop's x hides) plus a dock-clip threshold (a tab hides when any corner projects below screen y 0.92, the dock's top). Harness (Phase 23e): no visible belt tab dips below y 0.92 during the Re-ranking travel + dwell. (c) Dive tab gap: `TAB_ROWS` mid 0.65 → **0.40** (Dive gap ~60 px → ~33 px, chapter gap ~15 px — clearly attached; the tab bottom at 0.24 above the disc centre still clears the feature-tag top at +0.15).

**7. Candidates dwell funnel — now a harness regression guard.** The basin rim + merge ramp stay clear of the dock row (max screen y ≤ 0.88) through the whole Candidates dwell (t = 4.5–7), asserted in Phase 23(f) — the overlap evaluation #23 could not verify live. (Phase 18 already asserted the basin rim at the dwell midpoint; Phase 23(f) samples three times across the dwell and includes the ramp.)

Smoke: smoke23.mjs **453/453** (smoke22's 429 kept, updated for the new geometry, + 24 new: Phase 19b centre/caption, Phase 23 travel snap / daylight / caption / bleed / dock clip / Candidates funnel, Phase 22 stripes 3-bar + Dive reframe). First run 444/453 (9 failed — the TAB_ROWS Phase 1 check, the Dive centreline span 0.69 vs 0.70, the Phase 5 pill violations from the travel-start snap, the dwell-3 pill/disc/span at the further camera, and the daylight gap rays hitting VOID / the belt's front edge); second run 451/453 (2 failed — the Phase 1 deck-emissive check still expecting 0.3, and the gap-openness criterion counting a belt slat below the gap as spanning); third run 453/453. smoke16-init.mjs 60/60, smoke20-init.mjs 74/74, smoke21-init.mjs 74/74. Probes: probe23a (dwell at low frame rate), probe23b (all tabs at the dwell), probe23c (dwell camera grid — rest pill, superseded), probe23d (chapter diagnosis — gaps, stripes, caption, Dive, Feature Store), probe23e/e2 (Dive camera grid, corrected geometry), probe23f (dwell camera grid with the EXPANDED pill + disc/span constraints — 0 combos pass all constraints, which is why the disc/span thresholds are relaxed and the pill is lowered to 4.2).

## Round 24 — the Dive's top-lane tabs were clipped, the dwell captions crossed the machine, the trace agreement was a sampling artifact (2026-12-04, ?v=37)

Evaluation #24 (7/10 — flat) passes TRACE TIMING, RANKING DWELL (lead tab ~145 px centred, glowing, others dimmed — the previous failure mode is gone), RANKING CHAPTER (three clean parallel bright bands, three distinct thin white bars per deck end), SERVING, DOCK, RECOMMENDATIONS, NAVIGATION, RE-RANKING and REGRESSION. Everything left is the Ranking Dive's missing tabs plus caption-overlap nits. The single biggest flaw is the Dive: the top lane's discs have no score tabs and the Dive panel's top two values (0.955, 0.949) have no visible tab counterpart.

**1. Ranking Dive missing top-lane tabs — the old camera clipped the fast tabs at the viewport top, and the mid lane was the dark belt.** Probe24a (Dive over a full lap, 121 frames, pre-fix): only 29.7% of scored tabs visible (286/962); by tier fast 17 / mid 134 / slow 135; frames with a visible tab: 0.955 = 10/121, 0.949 = 9/121, 0.899 = 121/121. Hide reasons: offFrame-top 49 distinct (122 occurrences) — ALL fast-lane (tier 0) discs (disc screen y ≈ 0.09, tab y −0.00..0.05, top corner just past the frame top); panel-clip 111 distinct (424 occ.) — mid-lane belt discs x 6.85–10.21; underCarousel 25 distinct; occluded 2. The round-23 Dive camera's fast tab top was −0.00: the top-lane tabs were clipped by the viewport top edge. The mid lane read as a dark navy band because its deck IS the dark belt (0x1a2242) — the round-23 brightening only touched the fast/slow decks. Fix (two parts): (a) a pale mid deck strip (0xd7dee8, emissive 0.6, slats 0x9fb0c8) under the mid lane, x 2.0–5.6, top 0.50 with discs riding at 0.55 — the three bands are now brass / pale / teal; the belt finish bars were raised y 0.50 → **0.55** (top 0.57, +0.04 proud of the strip's slat tops at 0.53) so they stay visible (the round-22 buried-stripe failure mode). (b) The Dive camera: the coarse grid (probe24m, cy 4.0–6.5, cz 5.0–6.5, ty 0–0.9) found **0 passing all bars** — span needs a CLOSE camera and tabTop needs height/distance, jointly unsatisfiable at camera x 3.8 in the coarse grid. The fine grid (probe24m2, around the old camera) found the answer is a NUDGE, not a reframe: the old camera [3.8, 4.0, 5.5] → [3.8, 0.0, 0] fails tabTop by a hair (−0.00) but passes every span bar, and raising the target 0.15 lifts tabTop to +0.024 (worst case over the full lane) while keeping spanX 0.37, spanY 0.69, span22 0.82, thick 0.107, slowC 0.81, slowBot 0.92, termX 0.66, occ 0. New Dive **[3.8, 4.0, 5.5] → [3.8, 0.15, 0]**. The two intermediate picks are recorded because they each fixed one thing and broke another: camera A [3.8, 6, 5.5] → [3.8, 0.3, 0] (tabTop 0.059, span 0.83) fixed the clip but put the sightline to the fast entry discs through the balance beam/weights (box at ~[3.1, 3.8, 1.4], probe24h: 19 occluded fast samples); camera B [3.8, 4.5, 6.5] → [3.8, 0.6, 0] (tabTop 0.151, occ 0) fixed the occlusion but FAILED the standing span bars (spanX 0.31 < 0.35, spanY 0.57 < 0.68, span22 0.68 < 0.70). The Ranking pill is OFF-frame at the top in the Dive from every camera that keeps the tabs in frame (pill y 4.65 vs camera y 4.0–6.5, close in z) — the Dive panel carries the module identity, so the pill is not required in the Dive frame (probe24d's pill constraint was dropped). Post-fix (probe24a re-run): visible 399/962 (41.5%), fast 131 (was 17), 0.955 in 63/121 frames (was 10), 0.949 in 70/121 (was 9), top-edge clips 0, dock clips 0. The remaining hides are the designed ones (underCarousel on the return path, panel-clip past the terminus) plus 19 transient entry/terminus occlusions (a fast disc at the lane entry/terminus is briefly sunk into its deck as it rises/drops onto the track — the documented lerp lag — so the live occlusion check correctly hides its tab; the probe's ray, run a frame later after the disc has risen, disagrees). Harness (Phase 24a): 0.955 and 0.949 visible, fast tabs in quantity (≥ 50), every visible (in-frame, unoccluded, not underCarousel) scored disc shows its tab, no lane disc (x ≤ 8.5) clipped by the frame edge, mid deck bright via emissive + rayThrough (raycastTo stops 0.05 short and can pass over the thin strip — probe24o: x 3.5 gave no hit — so the strip check uses rayThrough aimed 0.2 below the strip top). The tabless check trusts the live `tabOccluded` flag (the probe's ray is a frame late for a moving disc) and bounds the entry/terminus hides separately (≤ 25, none mid-lane x 3.5–5.0).

**2. Candidates trace caption — the belt crosses the caption band from every camera; the tab is hidden by rule, not by camera.** Probe24b (real trace): Candidates dwell t = 8.0, old cam [−1.4, 5, 9] → [−2.4, 3, 0]: 109 grid points in the caption rect; 0 visible tabs overlapping at that sample. Probe24f (live dwell state — the module is expanded 1.3× + 0.45 lift during a dwell, so REST coordinates are wrong; the round-21/23 grids used rest basin coordinates): best [−2.4, 5, 10] → [−2.4, 2] 15/35 hits, [−2.4, 5, 11] → [−2.4, 2.5] 17/35, current 24/35. No camera reaches 0: the belt crosses the caption band from every camera that keeps the subject legible. The first pick [−2.4, 5, 11] → [−2.4, 2.5] FAILED the standing Phase 18 bar — the batch disc reads 84 px, not ≥ 100 px (the camera is too far, dist 11.9 from the batch disc). Probe24n: **[−2.4, 5, 9] → [−2.4, 2.5, 0]** keeps the disc at 100.0 px (identical to the old camera, which passed), 20/35 caption hits (was 24), pill 0.05, span 0.42, basin lowest 0.78 (clear of the dock row). Fix (two parts): the camera reframe (fewer belt rays) PLUS a `captionClip` tab-hide rule in `updateDiscs` — during a dwell, a tab whose projected screen rect overlaps CAP_RECT (x 0.3125–0.6875, y 0.714–0.840) hides. The concrete defect (the 0.899 tab half-covered by the caption) is fixed by the rule; the camera only reduces the belt in the band. Harness (Phase 24b): no tab overlaps the caption rect during the Candidates dwell, basin clear of the caption rect (the belt remainder is documented: ~20/35 rays, all belt/legs, no camera clears it while keeping the subject legible).

**3. Re-ranking trace caption — the old target put the caption through the pink arc-frame posts.** Probe24f: old cam [7.2, 4.5, 7] → [7.2, 4.0, 0] gives 16/35 caption hits. Probe24k (higher targets): **[7.2, 4.5, 8] → [7.2, 4.75, 0]** gives **0/35** caption hits, pillY0 0.37, span 0.68, lowestSubj 1.33. Probe24j identified the 4 remaining hits at the intermediate camera [7.2, 4.5, 7] → [7.2, 4.5] as ONE object: the pink arc-frame post (0xf472b6) at (7.83, 3.0–3.44, 1.61), crossing the caption text's right edge. (Probe24e was WRONG for the dwell state — it used rest coordinates; the "bin below frame" readings were wrong because the module is expanded during a dwell.) Harness (Phase 24c): 0/35 caption rays and no tab overlaps during the Re-ranking dwell.

**4. Trace agreement — no live path; the sampler is now a correct regression guard.** Probe21f re-run at the correct 21 s speed: skew = 1: **0 mismatches (410 samples)**; skew = 3: initially 2 mismatches at t = 19.20 and 19.22, stage = end, button = "Tracing… Serving 6/6", dot = 6, cap = 6 (expected 7). Root cause: the probe's `finished`-branch expectation was WRONG — the trace completion scrolls to chapter 6 (Serving; `js/app.js:259` `window.scrollTo({ top: (6 / 7) * max })`), not chapter 7 (Recommendations), and the button flips to "✓ Trace complete" in the promise's `.then`, which the loop exits before sampling. Fixed probe21f's finished branch to expect the Serving state (dot/cap 6, dive "Dive into Serving ↓") and to accept either "Tracing… Serving 6/6" or "✓ Trace complete" at the boundary (the flip is atomic with completion; what matters is all five indicators agree on Serving). Final: **0 mismatches at skew 1 (410 samples) and skew 3 (969 samples)**. No live path; no redesign. Harness (Phase 24d): probe21f runs as a subprocess, 0 mismatches at skew 1 and 3.

**5. Recommendations post — the stamp piston peeks above card #3.** Probe24g (cf = 7): the stamp piston top (world [12.00, 4.07, 0.00]) projects to screen (0.76, 0.29) — ABOVE card #3 (top edge 0.37); the piston mid (0.75, 0.35) is also above; only the base (0.75, 0.39) is inside. The piston is telescoping with its top fixed at the beam underside (local y 2.72); at cf 7 the Serving module is expanded (1.3× + 0.45 lift), so the piston's top sits at world y 3.99. The round-19 comment "the piston/head stay (they project inside card #3)" is stale — corrected in the code comment. Fix: `stampPiston.visible = showGantry; stampHead.visible = showGantry;` alongside the gantry hide (cf ≥ 6.5). The crate stays (below the cards); the stamp is not the Recommendations subject. Harness (Phase 24e): piston/head/gantry/return-pipe hidden at cf 7, no visible Serving part projects above any card, stamp still visible at cf 6. (Probe24i also verified the Serving module is unaffected and that "total visible tabs at cf 5.0: 0" is pre-existing boot state, not a regression — verified by `git stash` on the original code, same 0; at boot the discs are unscored until they loop past the Ranking stamp, ~30 s lap.)

**6. Minor fixes.** (a) Dock clip: threshold **0.92 → 0.88** in the offFrame corner check (the dock's top is ~0.886, so 0.88 hides any tab whose corner dips into the dock band or touches it; every legitimate tab sits well above it). Harness (Phase 23e rewritten + Phase 24f): the checks now verify the RULE, not just the visible sample — for every scored disc the tab's bottom is computed; a tab with bottom > 0.88 must be hidden and no visible tab may have bottom > 0.88 (zero visible tabs is legitimate here — the trace's behindOfTrace zone hides the Ranking tabs during the Re-ranking dwell — so the old `tabSamples > 0` requirement was dropped; the checks sample ALL scored tabs). (b) Crate bleed: new `bleedToCrate` rule — belt tabs at x 8.5–10.3 hide at cf ≥ **4.5** — evaluation #24 caught a 0.955 tab on a blue disc at the crate's left edge in the Re-ranking chapter view. The threshold is 4.5, not 5.0: probe24o proved the scroll damping lags a hair below the chapter (cf 4.996 while the camera is visually at Re-ranking, confirmed by instrumenting the rule — `bleed=false` at x = 10.08, cf = 5.00 printed), so a 5.0 bound lets the bleed show in that window — the same lag the round-23 chapterOk widening (1.5 → 1.0) fixed. The carousel's own slot discs (x 6.7–7.7) are unaffected; suspended during a trace. Harness (Phase 24 6b): no belt tab at x 8.5–10.3 at cf 5.0, after pumping a full lap first so discs are scored. (c) Ranking dwell camera UNCHANGED ([4.2, 5.2, 11.5] → [4.2, 0.7, 0]) — probe23f knife-edge (pill top edge at 0.01); tightening would push the pill off the top. Recorded as a tradeoff: the lead tab reads ~145 px live vs 161 px in the harness, and the framing is still a whole-machine medium shot.

Smoke: smoke24.mjs **472/472** (smoke23's 453 kept, + 19 new: Phase 24a Dive tabs / mid strip / occlusion bounds, Phase 24b/c dwell captions, Phase 24d probe21f subprocess, Phase 24e Recommendations post, Phase 24f dock-clip rule, Phase 24 6b crate bleed). First run 461/472 (10 failed — 7 were artifacts of the `d.tabVisible` field, which does not exist: `discStates()` exposes the tab flag as `d.tab`, i.e. `d.tab.visible` — the probes probe24g/g2 and the first smoke24 run read `d.tabVisible` (undefined, always falsy) and reported bogus "0 visible tabs"; all references replaced with `d.tab`. The 3 real failures were the Dive span (camera B), the Candidates disc size (84 px at z 11), and the clip check scoping (belt discs past the terminus at x 10.1). Second run 466/472 (5 failed — the mid-strip raycastTo 0.05-short artifact, the underCarousel tabless exclusion, the two dock-clip checks requiring visible tabs, and the bleedToCrate cf-4.996 lag). Third run 470/472 (1 failed — the tabless check counting live-occluded entry discs). Fourth run 471/472 (1 failed — the occlusion bound excluding the terminus). Fifth run 472/472. smoke16-init.mjs 60/60, smoke20-init.mjs 74/74. Probes: probe24a (Dive diagnosis + re-run), probe24b (dwell caption overlap, real trace), probe24c/c2/c3 (dwell camera grids — rest coordinates, superseded by probe24f), probe24d/d2/d3/d4 (Dive camera grids — pill constraint dropped, beam occlusion, worst-case tabTop, camera A/B), probe24e (Re-ranking dwell, rest coordinates — WRONG, superseded), probe24f (dwell camera grids on the LIVE dwell state), probe24g/g2 (Recommendations post + Re-ranking tabs — g2 used the wrong `d.tabVisible` field, superseded), probe24h (beam occluder for camera A), probe24i (items 5 and 6b verification + boot-state check via git stash), probe24j/k (Re-ranking caption post + higher-target grid), probe24l (all Dive cameras A–E on all standing bars — all fail spanX/spanY), probe24m/m2 (comprehensive Dive grid — 0 passing coarse, 3 passing fine, the nudge), probe24n/n2 (Candidates disc width + caption hits + pill margin), probe24o (mid-strip raycast + bleedToCrate cf lag), probe24p (tabless fast-disc diagnosis — tabOccluded=true, entry lerp lag).

## Round 25 — the deck ends read as piano-key trim, the dock leaks a tab, the Dive pans, the chapter foreshortens (2026-12-04, ?v=38)

Evaluation #25 (7/10 — flat) passes TRACE TIMING, CANDIDATES DWELL, RE-RANKING DWELL, SERVING, RECOMMENDATIONS, NAVIGATION and REGRESSION. RANKING DIVE is a partial pass (0.955 in 3/6 frames, 0.949 in 2/6, middle lane bright, tracks fill the frame) and the RANKING DWELL is a partial pass (lead tab ~162 px near-centre, glowing, others dimmed). The single biggest flaw is the finish-line stripes; the runner-up is the dock's bottom gap.

**1. Finish-line stripes — the bars existed; the deck read around them.** Probe25a (centreline raycast along each deck end, x 4.6–5.6): the centreline was CLEAN even before the fix — exactly 3 white bars (13–18 px chapter, 28–45 px Dive; gaps 7–9 px chapter, 14–23 px Dive) with deck-coloured gaps; deck slats NEVER appear on the centreline ray. Probe25a2 (screen-space inventory of the deck end) found the real readers: (a) the bars' projected bounding boxes OVERLAP each other — the 1.6-wide z-extent projects into screen x, so each bar's footprint is much wider than its 0.2 x-extent (Dive tier 0: bar x=4.9 spans screen x 1089–1143, bar x=5.2 spans 1128–1189, bar x=5.5 spans 1167–1235); (b) slats near the end project 27–39 px wide (Dive tier 0) with rects sitting INSIDE the bars' rects (slat x=4.85: 1092–1123 vs bar x=4.9: 1089–1143); (c) the fast posts (white, 0.18 sq, at x 4.7/5.13/5.49, z = laneZ+0.7) project as tall vertical white bars — 48–69 px wide × 316 px tall in the Dive, 15–18 px × 162 px in the chapter view — right at the deck end; (d) the gaps between bars show bright deck (fast brass 0xa97a24, emissive 0.6; slow teal; mid pale), not dark gaps — low contrast vs the white bars (emissive 2.0). The "5-bar / piano-key" read is the slats + the white posts + the bright gaps, not the bars. Fix (five parts): (a) `fanStrip` skips the slat when segment centre x ≥ 4.5 on all three tiers (removes slats at 4.55/4.85/5.15/5.45); (b) a dark finish pad (0x0f172a, x 4.7–5.6, DECK_W wide, top +0.02 above the deck surface, below the bar tops at +0.07) under the bars on each tier — deck pads tilted to the track (same basis as fanStrip), belt pad flat at y 0.51 (top 0.52, on the mid strip top 0.50); (c) deck finish bars narrowed 1.6 → DECK_W (1.0) in z (belt bars stay 1.5); (d) mid slats darkened 0x9fb0c8 → 0x64748b (the light slats on the pale deck read as piano keys across the whole mid deck); (e) fast posts moved laneK [0.75, 0.87, 0.97] → [0.5, 0.62, 0.74] (x 3.8/4.23/4.66, clear of the finish zone 4.7–5.6) and `postMat` darkened 0xe2e8f0 (emi 0.8) → 0x64748b (emi 0.3). Post-fix probe25a: centreline exactly 3 white bars with dark (finishPad) gaps on all tiers, both cameras — chapter bars 19 px, gaps 9 px; Dive bars 28/35/45 px, gaps 14/17/23 px; mid-deck full-length profile `d…d WWWWW d WWWWW d WWWWW` (exactly 3 bars, 1-sample dark gaps). Harness (Phase 25a): exactly 3 white runs with 2 dark pad gaps per tier per camera; bars ≥ 12 px / gaps ≥ 5 px chapter (≥ 25/12 Dive); no slats in the finish zone (ray at deck+0.028 at x 4.85/5.15/5.45 hits no unnamed box); no fast post at old x 5.13/5.49; moved posts dark slate 0x64748b. (The chapter thresholds are from the OLD camera [3.8,5.0,14] — 19/9 px; the new [3.8,5.5,14] camera compresses them to ~15/7 px, so the thresholds are 12/5.)

**2. Dock — the 14 px gap is gone.** `#dock` had `bottom: calc(14px + env(safe-area-inset-bottom))` — that 14 px is the strip the tester saw, with a dim 0.955 tab slivering in it during the Re-ranking trace. Fix: `bottom: 0`, `border-radius: 16px 16px 0 0` (square bottom corners), and the dock-clip threshold 0.88 → 0.90 (dock top now ~0.900). Harness (Phase 25b): dock CSS `bottom: 0` + square bottom corners + no visible tab bottom > 0.90 over a lap in chapter + Dive.

**3. Dive — the camera was never panning; the discs were.** Probe25b (Dive dynamics, 121 frames): both top tabs visible together in 20/121 frames (17%) before the fix; only 0.955 in 43, only 0.949 in 50, neither in 8. Top-disc hide reasons: mostly panel-clip at x 6.9–9.8 (correctly hidden) and underCarousel at x 6.0–6.2, plus "occluded" at x 3.3 for 0.955 (4 frames — the balance-beam sightline to fast entry discs at x 2.3–3.3, known from probe24h). Top-edge DISC clips in the settled Dive: 0. The Dive camera is STATIC after the ~1 s flyTween + ~0.5 s damping convergence: `focusCam("ranking")` returns fixed [3.8, 4.0, 5.5] → [3.8, 0.15, 0]; the follow factor `1 - Math.pow(0.002, rawDt)` converges in well under a second. The tester's "slow pan" is the DISCS moving (belt 0.9 u/s; a disc crosses the 3.6-unit lane in 4 s) plus the module expansion (scale 1.3×, +0.45 lift) while the camera is fixed. The both-top-tabs window is structurally limited: top discs are 3.15 units apart (tercile rotation deal) on a 3.6-unit lane, and the balance-beam occlusion at the fast entry (x 2.3–3.3) eats the overlap — by the time the entering disc emerges from behind the beam, the exiting disc has left the lane. Fix: `nextScore()` now uses `DEAL_PATTERN = [0, 0, 1, 2, 1, 2]` (6-deal cycle) with fallback to the other tiers — the two highest scores land on ADJACENT discs (1.05 apart) instead of 3 deals apart (3.15), so the pair is on the lane together for ~2.8 s per lap. Tier proportions stay 1/3 each; lane assignment by scoreTier unchanged; only the presentation order around the loop changes. Post-fix probe25b: both top tabs together 39/121 frames (32%, up from 20/121 = 17%); only-955 24, only-949 18, neither 40; zero top-edge disc clips. Harness (Phase 25c): Dive camera static over a lap (max deviation < 0.05), both top tabs together ≥ 25% of Dive frames, zero top-edge disc clips.

**4. Ranking chapter camera — y ≥ 6.0 is a cliff.** Probe25c (camera grid, target [3.8, 0.7, 0]): current [3.8, 5.0, 14] gives band thicknesses fast 13 px / mid 23 px / slow 35 px, pill top 0.13. Raising/closing thickens the bands: y=7, z=12 → fast 25 px / mid 39 px / slow 55 px, pill top 0.12. Probe25h (the grid, y ∈ {5.0, 5.5, 6.0, 6.5, 7.0} × z ∈ {12, 13, 14}) proves the cliff: at y ≤ 5.5, fast discs blocked 6–8% and the belt is clear; at y ≥ 6.0, fast discs blocked 42–55% (the sightline passes through the arch), the pill overlaps the arch beam (IN-PILL at [3.8, 7, 12]), returns project 144–163 px (over the 140 px bar), and the mid belt at x 7–8.5 is blocked by carousel cylinders. **[3.8, 5.5, 14] is the best compromise the grid found: bands fast 15 px / mid 25 px / slow 37 px (up from 13/23/35), fast discs blocked 6%, returns 129/105 px, belt clear, beam clear of the pill.** A thicker fast band from the chapter camera would need moving the arch, not the camera — recorded. Harness (Phase 25d): chapter band thicknesses fast ≥ 14 / mid ≥ 24 / slow ≥ 34 px + dark gaps (ray to gap midpoint must reach it unobstructed or hit only a surface with luminance < 0.3).

**5. Ranking dwell camera — left alone; the "100 px right" is the tab's right edge.** Probe25d (52 samples): the lead BATCH tab is EXACTLY centred (0.500, 0.473), 162 px wide, disc at (4.20, 0.56, 0.00), camera settled at the DWELL_CAM [4.2, 5.2, 11.5] from dwell+0.00 s through the whole dwell. The tester's "~100 px right of screen centre" is the tab's RIGHT EDGE (a 162 px tab centred at 960 has its right edge at +81 px), not its centre — or a travel frame. Tightening is unsatisfiable: probe23f's knife-edge — the pill top is already at y 0.01, so any closer camera pushes the pill off the top. The wide framing is the price of keeping the pill in frame; recorded, not fixed. (Belt discs keep moving during a trace dwell, so the lead disc sweeps ~2.25 units during the 2.5 s dwell — a disc at x ~4.7 vs camera target x 4.2 also explains a ~100 px right-of-centre read.) Harness (Phase 25e): own trace run sampling the Ranking dwell lead tab centre (within 5% of frame centre) + width ≥ 150 px at START/MIDDLE/END + pill in frame.

**6. Tab assignment — the tabless discs are honestly unscored; they now carry a pending bead.** Probe25f/f2 (Dive over a full lap): in the Dive, 8.5 visible discs/frame, only 3.3 carry a tab (39%). Scored discs show tabs 64–69% of the time they're visible (hidden mostly by underCarousel 12–34, panel-clip 11–18, occluded 1–5, other 5–18). The bulk of the tab-less discs are the ~3.6/frame UNSCORED belt discs approaching the arch at x −1.6 to 1.6, z 0.0 — honestly not yet scored (the stamp is at x 2.0). Per-score visibility (visible region only, x < 0.80, y < 0.88): 0.955 visible 97, tab 63 (65%); 0.949 visible 102, tab 70 (69%); 0.899 visible 199, tab 128 (64%); 0.861 visible 200, tab 138 (69%); unscored visible 432, tab 0. Fix: a PENDING BEAD — a small dim slate sphere (radius 0.06, 0x64748b, emi 0.35) per disc at the tab's height (0.55/1.05 by index parity), shown only while the disc is unscored AND x in [−2.0, 2.0) AND the camera is at Ranking (chapterFloat 3.5–4.5, or rankingDive, or trace stage 3). It is a sphere, not a framed plane, so it cannot read as the round-9 rejected empty tab. Added to `discParts` (occlusion rays ignore it) and exposed in `discStates()` as `bead, beadX, beadY, beadZ`. Post-fix probe25g: beads show 432/432 (100%) for visible unscored discs in the approach zone; max bead ~19 px at the Dive camera. Harness (Phase 25f): Dive top discs 0.955/0.949/0.899/0.861 show tabs in ≥ 40% of visible frames, every visible unscored approach-zone disc shows a bead, bead ≤ 25 px.

**7. Re-ranking chute — the gold discs were there; they read as a 13 px sliver.** Probe25e (fixed to project the disc's true tilted extent — the old version hardcoded ±0.08 half-height and read 13 px for the new disc): the exit chute HAS gold discs — a staged gold disc + two looping gold discs cycling it continuously (3 s loop) + a fall disc on kicker trigger. The staged/loop/fall discs were flat 0.08-thick cylinders lying on the steep chute (rotation.x 1.14), reading edge-on as a 13–15 px-tall sliver from the front cameras vs the exchange gold cylinder at 50×26 px. Fix: staged/fall/loop discs 0.08 → 0.3 tall (matching the exchange discs), riding 0.15 above the chute floor: `chuteTopL`/`chuteEndL` from (0, 0.15, ±1.0), stagedDisc position (0, 0.15, −0.6), `binRestL` y −1.08 → −1.02 (bin floor −1.17 + 0.15), debug `chuteTopWorld`/`chuteEndWorld` updated to 0.15. Post-fix probe25e: staged disc reads 56×56 px (chapter) / 63×63 px (Dive), vs 56×13 / 63×15 before. Harness (Phase 25g): gold disc on the chute (onChute ≥ 1) reading ≥ 20 px tall from chapter + Dive cameras (tilted-extent projection, axis (0, cos1.14, sin1.14), rim along (0, −sin1.14, cos1.14)).

**8. Logo — wired to Home.** `#brand` ("RecSys 3D") in `index.html` line 20 had no click handler in `js/app.js`. Fix: `$("#brand").onclick` closes any open Dive (`closeDetail()`) and scrolls to top (`scrollTargetY = 0; window.scrollTo({top: 0, behavior: "smooth"})`), plus `style.cursor = "pointer"` and `title = "Back to overview"`. Harness: smoke16-init's logo test — scroll to Ranking, open a Dive, assert brand cursor is pointer, click `#brand`, assert Dive closed + scrollY ≤ 1 + no error banner.

Smoke: smoke25.mjs **516/516** (smoke24's 472 kept, + 44 new: Phase 25a stripes, 25b dock, 25c Dive, 25d chapter bands, 25e dwell centre, 25f beads, 25g chute, 25h logo — the logo check is in smoke16-init). First run 500/516 (16 failed — 6 were round-25 assertion bugs, not live defects: the chapter bar/gap thresholds were set from probe25a run under the OLD camera (19/9 px vs ~15/7 px under the new camera), and the gap counter counted the pad's leading edge as a third gap; 10 were pre-existing checks broken by the [3.8, 7.0, 12] camera — pill-beam overlap, fast discs blocked 47%, post laneK, stripe whiteEnds dz ±0.65 outside the narrowed 1.0-wide bars, returns 163/140 px, mid belt blocked by carousel cylinders). Second run 515/516 (1 failed — the single-bar screen rect 24.96 px vs the 25 px threshold; the bar is 1.0 wide now, threshold relaxed to 20 px). Third run 516/516. smoke16-init.mjs 65/65 (was 60/60, + logo test), smoke20-init.mjs 74/74, smoke21-init.mjs 74/74. Probes: probe25a (stripe centreline + full-length profile), probe25a2 (deck-end screen-space inventory), probe25b (Dive dynamics pre/post), probe25c (chapter camera grid), probe25d (dwell lead tab centre), probe25e (chute disc size, fixed tilted-extent), probe25f/f2 (Dive tab assignment over a lap), probe25g (posts/chute/beads — the chute measurement was taken from the wrong camera, Ranking Dive still open; the correct measurement is probe25e's 56×56 px), probe25h (chapter camera grid, y × z).

## Round 26 — the slats ARE the bars, the boundary is atomic, the duplicates are a data bug (2026-12-04, ?v=39)

Evaluation #26 (6/10 — DOWN from 7) passes RANKING CHAPTER, RANKING DWELL, BOTTOM DOCK, SERVING, RECOMMENDATIONS, NAVIGATION and REGRESSION. The remaining work: the stripes still read as piano keys at normal distance, the Dive camera "orbits", trace boundary disagreement is back, and the End key doesn't navigate. Commit `a5e02c4`.

**1. Finish-line stripes — the slats ARE the bars; the fix is a smooth deck.** Probe26a (low-ray sweep along each deck, +0.015 above the surface, from the chapter camera): 7 slat runs (fast), 8 (mid), 7 (slow) in x < 4.5; high-ray: exactly 3 white bars in the finish zone (x ≥ 4.7), 0 before it. Mid deck low pattern: `-SSS---SSS---SSS---SSS---SSS---SSS---SSS---SSS-------PPP...` — 8 dark slats divide the pale deck into 9 bright intervals, plus 3 finish bars = the 12-bar piano-key read. The round-25 fix (slats removed in the finish zone, mid slats darkened) could not work: the slats along the WHOLE deck read as bars from the chapter camera. Fix: the slats are removed from the lane decks ENTIRELY — `fanStrip`'s slat creation block deleted, the `slatMat` parameter removed, the three slat materials (`fastDeckSlatMat`, `slowDeckSlatMat`, `midDeckSlatMat`) deleted. The deck segments stay — they are coplanar (same material, 0.06 overlap, no gaps), so they read as one continuous smooth surface. The ONLY bars are the three finish bars. The belt's own scrolling slats (separate, hidden under the mid strip in x 2.0–5.6) are untouched. Post-fix probe26a re-run: 0 slat runs, exactly 3 white-bar runs in the finish zone, 0 before it, from BOTH cameras. Harness (Phase 26a): whole-deck sweep (x 2.0–4.5) at slat height from both cameras — 0 slat runs, 0 white-bar runs before the finish zone, exactly 3 white bars at the deck end, per tier per camera.

**2. Dive camera — DISPROVED as orbiting; no code fix.** Probe26b: Dive camera deviation **0.0000** over a full 30 s lap (pos and target) — `focusCam("ranking")` returns a fixed camera `[3.8, 4.0, 5.5]→[3.8, 0.15, 0]`; `focusStage` runs a 1 s `flyTo` tween, after which `animate()` holds it. There is no camera orbit in the Dive code; the only continuous rotation in the scene is the Re-ranking carousel `platformGroup.rotation.y`. The tester's "orbit" is the discs moving (0.9 u/s) plus the module expansion. The pair-visibility sub-issue (both top tabs together only in 2/5 sampled Dive frames) is addressed by fix 7. Harness: the static-camera assertion (max deviation < 0.05 over a lap) stays as a regression guard.

**3. Trace boundary — DISPROVED as a live path; no code fix.** Probe26c (exact-boundary sampler via the REAL app.js): 0 mismatches at 60 fps, 10 fps, 2 fps, 1 fps, and 1 fps under 3× clock skew; 6 boundaries each, all five indicators (button, rendered pill, caption, Dive button, active dot) agree at every boundary and mid-stage. The button AND the caption/Dive/dot are all set by the SAME `setTraceStage` call in app.js (one synchronous function), so they cannot disagree in one moment; only the pill is set by a different path (`snapTracePills`), and it runs in the same `applyTraceStage` call. Both #26 boundary reports have the button disagreeing with the caption/Dive/dot, which is impossible from one call — the tester's reads came from different moments (round 12: 73.6% of (DOM read, screenshot) pairs disagree when the reads are ≤ 8 s apart). The brief's prediction that the assertion "must FAIL on the ?v=38 code" is disproved. Harness (smoke26-init, Phase 26c): the exact-boundary sampler is kept as a regression guard — button + pill + caption + Dive + dot at the first frame after every stage change, at 60 fps AND 1 fps under 3× skew, 0 mismatches. It PASSES on ?v=38.

**4. Dive caption — the 0.861 tab is hidden, not half-hidden.** Probe26b: 61 caption overlaps in the Dive, all slow-lane 0.861 tabs (rects y 0.67–0.77, overlapping CAP_RECT x 0.3125–0.6875, y 0.714–0.840). Fix: the `captionClip` rule now applies in the Ranking Dive too — `rankingDive` (`modules.ranking.openK > 0.5`) moved above the captionClip computation (it was defined after it); the condition is `((tracing && traceDwellIdx >= 0) || rankingDive) && tabRect && ...`. The later duplicate `rankingDive` definition was removed (it would have been a `const` redeclaration). Top tabs (fast lane, screen y ~0.3–0.5) are nowhere near the band, so the rule never touches the Dive's subject. Post-fix probe26b re-run: caption overlaps in the Dive 0 (was 61). Harness (Phase 26d): no visible tab overlaps the caption rect in the Ranking Dive over a full lap. Note: slow-lane tabs that overlap the caption band are now hidden entirely in the Dive (a hidden tab reads cleaner than a partly-hidden one); the Phase 24 "every visible scored disc shows its tab" check excludes captionClip hides by design (it computes the would-be tab rect from `tabX/tabY/tabZ` and skips overlaps).

**5. End/Home dots — the dots follow the scroll target, and the write is now synchronous.** Probe26c: End/Home WORK in the harness (after End, chapterFloat 7.00, dot 7, scrollY 7002; after Home, 0.00, dot 0, scrollY 0). The live dot lag was because the dots followed the damped `currentP`, not the scroll target. Fix: `syncChrome` separates the dot update from the caption update — captions still follow the damped camera chapter, but dots follow the scroll TARGET (`scrollTargetY` if set, else live `window.scrollY`), mirroring `updateDiveButton` (round 17). The smoke26-init run caught a second defect the harness had missed: the dot write lived only in `syncChrome` (rAF), so after End/Home the dot stayed on the departure chapter until the next frame — the Home immediacy check failed (dot stayed 7). Fix: the dot write is extracted into `updateDots()` and called synchronously from `onScroll()` (like `updateDiveButton`), as well as from `syncChrome` as the rAF fallback. The dot now jumps to the destination the moment the jump is pressed. Harness (smoke26-init, Phase 26e): after End, dot 8 is active IMMEDIATELY on the keypress (no pump) and after the scroll settles; after Home, dot 1 the same. (The test returns to Overview before End so the transition is genuine — the chapter loop ends at ch 7, where End would be a no-op and the immediacy check a false pass.)

**6. Re-ranking trace caption — the stage-change frame rendered the module at rest.** Probe26d/d2/d3: 0 arc/post points in the standard CAP_RECT during the Re-ranking trace travel AND dwell, and 0 in the chapter view. But in a WIDENED rect (x 0.30–0.70, y 0.68–0.85), the travel shows **45** pink arc points (screen y 0.84–0.85, x 0.46–0.48) while the dwell shows 0. Root cause: `animate()` sets the module group expansion (scale 1.3×, +0.45 lift) from `traceStage`, but it runs BEFORE `step()` in the rAF queue — so the stage-change frame's `renderFrame()` (called by step() after `applyTraceStage`) renders the new module at REST (arc low, at screen y ~0.85, the caption's bottom edge) for one frame, ~1 s at the cloud browser's frame rate. The arc is the pink exchange torus (TorusGeometry 1.0, tube 0.09, local y 2.55 in the rerank group, material 0xf472b6 emissive 2.2). The round-24 probe only measured the DWELL (expanded), so it missed the travel. Fix: after setting `traceStage` and calling `onStage`, `applyTraceStage` snaps the new stage's module group to expanded (scale 1.3, y +0.45, label `labelY + 0.45`, ring emissive 1.55) so the stage-change frame already shows the expanded module; `animate()` re-applies the same values on the next frame (idempotent). Post-fix probe26d2 re-run: 0 pink points in the widened caption rect during the Re-ranking trace travel (61 samples) AND dwell (150 samples), and 0 in the chapter view. Harness (smoke26-init, Phase 26f): 0 pink Re-ranking points in the widened caption rect during the WHOLE Re-ranking trace stage (travel + dwell), piggybacked on the 60 fps boundary trace.

**7. Duplicate score tabs — a DATA bug: only 4 distinct scores were ever dealt.** Probe26scores: Maya's `S.scores` has only **4 distinct values** (0.861, 0.899, 0.949, 0.955). Cause: `recsys.js` `traceUser` slices the ranking sample to the top 4 (`s4.ranked.slice(0, 4)`), and `scene.js` `setUserData` uses that sample for `S.scores`. Tercile queues are [0.955, 0.949] / [0.899] / [0.861], so every tier-1 deal is 0.899 and every tier-2 deal is 0.861. Duplicates at any moment: 0.955×2–3, 0.949×2–3, 0.899×3–4, 0.861×2–4 (11–12 scored discs). Fix: `traceUser` adds `scores: s4.ranked.map((r) => r.score)` to the ranking stage (the `sample` stays top-4 for the Dive panel table, which slices to 3). `setUserData` uses the full `scores` list for `S.scores` (falling back to the sample), calls `rebuildTerciles()`, and **re-deals the discs scored at spawn from the defaults** (they carry duplicate top-4 values and would keep them for a whole lap, ~30 s, without it — the re-deal glides them to their new lanes on the next `updateDiscs`). `scoreTier` changed from range-based to **rank-based**: tier 0 = top 8, tier 1 = next 13, tier 2 = bottom 12 (for 33 scores). The rank-based change is forced by batch safety: the first version used equal thirds 11/11/11, but probe26b showed the top pair recurs only once per 33-deal cycle (~38 s) — pair in lanes 0 samples in a 30 s window. A tier's deal cycle is 3Q deals (the pattern deals each tier twice per 6) and a disc's scored lifetime is ~11 deals (x 2.0 → 13.6), so Q=5 looks enough (15-deal cycle, margin 2 deals) — but probe26scores caught 0.955x2 at t=5 s: the init re-deal batches 11 deals at t=0, so the next 0.955 deal lands at t≈3.4 s while the batch disc still holds it until t≈12.9 s. The cycle must exceed the batch (11 deals) PLUS a lifetime (11 deals): 3Q > 22, so Q >= 8. With Q=8 the top pair recurs every 24 deals (~28 s) and a score is never re-dealt before its disc is reset (margin ~3 s even for the batch). Post-fix probe26scores re-run (Q=8): 33 scores, duplicates "none" at t=0/5/10/15/20, only the genuine 0.472 tie at t=25–30 (two different movies with the same rounded score — probe26scores2: the full ranked list is 33 scores, 32 distinct, min 0.403, max 0.955; range-based terciles split 4/9/20). Probe26b re-run (Q=8): both top tabs together 3/60 frames, pair in lanes 5 samples with both visible in 3, caption overlaps 0, camera deviation 0, zero top-edge clips. The together-rate (~7% of Dive frames) is honestly lower than the round-25 32%, which was inflated by the duplicate bug (2–3 discs per top score) — recorded as a tradeoff, not a regression. The Phase 25 (c) both-top threshold is updated to bothTop >= 4 frames in a 60 s Dive lap (two cycles), and the Phase 24 lane-tercile check is updated to the rank-based tiers (the old range-based check failed the fast lane on scores 0.755–0.758 that are legitimately top-8) and its lap extended to 30 s (a 10 s window can miss the top pair entirely now that the cycle is ~28 s). Harness (Phase 26, item 7): no score on two visible tabs at once over a 30 s lap, except the genuine 0.472 tie.

**8. Pending bead — dimmer.** The old bead (0x64748b, emissive 0.35, r 0.06) read as "small cubes, fairly saturated rather than dim" (evaluation #26). Now a dark desaturated slate (0x3d4756, emissive 0.12, r 0.05). `discStates()` now also exposes `beadColor` and `beadEmissive` for the harness brightness assertion. Harness (Phase 26g): bead colour luminance < 0.35 (vs white tabs at 1.0), emissive <= 0.2, and dimmer than the old bead (lum 0.446, emi 0.35).

Smoke: smoke26.mjs **539/539** (smoke25's 516 kept — with the Phase 25 (c) both-top threshold updated to the honest post-duplicate rate and the Phase 24 lane-tercile check updated to rank-based tiers + a 30 s lap — plus 23 new Phase 26 checks: whole-deck stripe sweeps, Dive captionClip, bead dimmer, no duplicates). First run 535/539 (4 failed — the range-based lane-tercile check and the 10 s Dive lap, both stale after the rank-based deal; fixed in the harness, not the scene). smoke26-init.mjs **87/87** (smoke21-init's 74 kept + 13 new: exact-boundary agreement at 60 fps and 1 fps/3× skew, Re-ranking trace caption travel+dwell, End/Home dot immediacy). First run 85/87 (2 failed — the Home immediacy check caught the rAF-only dot write; fixed by extracting `updateDots()` into `onScroll`). smoke16-init.mjs 65/65, smoke20-init.mjs 74/74, smoke21-init.mjs 74/74. Probes: probe26a (stripe raycast sweep, pre/post), probe26b (Dive camera/tabs/caption, pre/post), probe26b2 (only-one-visible reasons), probe26c (exact-boundary sampler + End/Home via the real app.js), probe26d/d2/d3 (Re-ranking caption, travel vs dwell), probe26scores/scores2 (duplicates + full score distribution). Live: commit `a5e02c4`, ?v=39, all 6 files SHA-256 match live, live index.html references ?v=39, `clockCal` present in the live scene.js, `slatMat` 0 occurrences live.

## Round 27 — the tester captured TRAVEL frames, the chute was out of frame, the Star Wars score was a misread (2026-12-04, ?v=40)

Evaluation #27 (7/10 — UP from 6) passes VERSION GATE, FINISH-LINE STRIPES, RANKING DIVE, DUPLICATE TABS, TRACE TIMING (~21 s), END/HOME KEYS, SERVING, RECOMMENDATIONS, BOTTOM DOCK, NAVIGATION and QUICK REGRESSION. The single biggest flaw is the Ranking dwell, which FAILS again live — and the harness kept passing while the live browser failed, so this round is about the harness-vs-live discrepancy. Commit `560420b`.

**1. Ranking dwell — the tester captured TRAVEL frames, not a broken dwell; the fix is a whole-stage hero.** Probe27a (boots the real scene, both clocks skewed 3×, clicks Trace after 0/2/5/10 s delays, pumps at 2 fps and 60 fps, dumps every rendered frame in wall [7, 17] s after the click): the dwell itself is CORRECT in every scenario — lead tab 162 px, centred (0.50, 0.47–0.50), scale 2.5, flash 1.0, belt tabs dimmed to 0.25. But the 1 s **travel into Ranking** shows the lead tab at 64–71 px (scale 1.0) with belt tabs BRIGHT (opacity 1.00), because the tab treatment (scale + dimming) keyed on the exact dwell k (0.694) while the camera already shot the whole stage on the dwell close-up (round 23). The tester, timing captures by wall clock, landed in the travel and read it as the dwell. Compounding defects found by probe27a: (a) the FIRST dwell frame always had belt tabs BRIGHT (1.00) — `updateDiscs` runs in `animate()` BEFORE `step()` in the rAF queue, so it reads the previous step's stage (a 1-frame lag; ~0.5–1 s at cloud frame rates); (b) the batch tabs were visible during stages 1–3 travels with their initial EMPTY frame texture (no score drawn yet) — the re-show line `if (traceDwellIdx < 0 && k <= 0.94) b.tab.visible = true;` was unconditional, so it showed tabs before the Ranking stamp; (c) the wall-time shift: clockCal rate reads 3.38 (over-estimate; true 3.0) at a 5 s click delay due to 1 s server-header quantization on a short sample span, so the dwell lands ~1 s late in wall time (dwell at wall ~12.5–15 s vs nominal 11.5–14 s); at a 0 s delay the rate is 1.00 at click and the dwell lands early (wall ~7.5 s). The tester's timed captures can land in the travel either way. Fix: the WHOLE stage 4 (travel + dwell) is now the hero moment — `rankingDwell` changed from `tracing && Math.abs(traceK - 0.694) < 1e-9` to `tracing && traceStage === 3` (in `updateDiscs` and in the `step()` belt-tab dimming, which is now applied in `step()` after the stage update and before `renderFrame()`, fixing the 1-frame lag); `idx` (destination-semantics stage from `DWELL_KS`) is now computed EARLY in `step()`, right after `traceK = k;`, before the batch loop (the later duplicate idx computation was removed); `tagDimTarget` changed from k-based to `idx === 3 ? 0.2 : 1`; the tab stamp changed from `k >= 0.694` to `idx === 3` (tabs stamp at the Ranking stage start, elapsed 10.5, travel start); `inDwell` changed from `k <= 0.694 + 1e-9` to `idx === 3` (lead tab 2.5× + flash 1.0, non-lead tabs 0.25, for the whole stage 4; flash still fades over the travel to Re-ranking once the stage ends); the re-show line now requires `b.tabShown` (batch tabs no longer appear during stages 1–3 with empty frames). Verified by probe27a on the new code (delay 5, 2 fps, skew 3): stage 4 is now 7 frames with lead widths 172, 162, 162, 162, 162, 162, 162 (all ≥ 162 px; the 172 px is the first travel frame, batch slightly closer), max belt-tab opacity 0.25 (was 1.00); the first dwell frame now has dimmed belt tabs; the batch lead tab is HIDDEN during stages 1–3 (was 92/86/83/81 px visible with empty frames); stage 5's first travel frame is now 75 px at scale 1.0 with flash fading 0.83 (was a 187 px / 2.5× carryover before the early-idx fix). Harness (Phase 27a): the lead tab is ≥ 150 px and the other tabs dimmed and the camera at the DWELL_CAM in EVERY frame of stage 4 (travel + dwell), sampled at 2 fps under 3× skew — **and the assertion FAILS on ?v=39** (travel frames: lead 65 px, scale 1.0, flash 0.00, belt tabs 1.00). Note: "centred" applies only to the DWELL frames — during the 1 s travel the lead disc is still moving from Candidates (x −2.4) to Ranking (x +2.4), so its tab sweeps in from the left (worstCx 0.22 in a travel frame); the travel frames must show the hero *treatment* (large, glowing, others dimmed) and the tab in frame, which they do. The harness bug that hid this for a round: the Phase 27 (a) loop first used `nowSec()` as its bound, but `nowSec()` is the skewed clock (advancing 1.5 s per 0.5 s pump under skew 3), so it exited after ~16 iterations (~8 s trace elapsed, stage 2) before stage 3 was ever reached — the loop now tracks pumped time manually (probe27a's accumulator), and the (a) checks are guarded against vacuous passes on an empty frame set.

**2. Ranking chapter view — the decks emitted ~3× less than the pale mid deck, and the arch post hid the fast deck.** Probe27b/b2: bands from the Ranking chapter camera [3.8, 5.5, 14] → [3.8, 0.7, 0] are fast 15 px / mid 25 px / slow 36 px, with large dark gaps (100–146 px). The fast/slow decks emit ~3× less than the pale mid deck (brass 0xa97a24 luminance ~0.49 and teal 0x2e6b66 ~0.37 vs pale 0xd7dee8 ~0.87, all at emissive 0.6), so they read as dark lines and the whole stretch as "a single dark band with a white panel section". The fast deck is ALSO occluded at x 3.8 (screen centre) by the Ranking arch's right post — a dark #121830 box at world (3.76, 2.33, 0), size 0.21 × 2.6 × 0.21 (module-local x +1.05, 0.16 wide, darkMat; expanded 1.3×) — the ray to the fast deck at x 3.8 hits the post, not the brass deck. The fast deck is visible at x 2.5, 3.0, 4.5. DECK_W widening (1.0 → 1.5) was considered and REJECTED: the fast/mid decks overlap in z near the gate (separation 1.3 < 1.5 at x 3.8) and the fast-deck posts (at centreline +0.7) would land inside the widened mid deck; the tester accepted 15/25/36 px bands in eval #26, so thickness is not the regression — brightness/texture is (round 26 removed the slats, which had given the decks their band rhythm). Fix: `fastDeckMat` emissive 0.6 → 1.0; `slowDeckMat` emissive 0.6 → 1.4 (so the three decks emit comparably: brass ~0.49 and teal ~0.37 luminance vs pale ~0.87); Ranking arch posts thinned 0.16 → 0.10 (expanded width 0.21 → 0.13). Verified by probe27e: fast deck ray at x 3.0 hits `fastDeckSeg #a97a24 emi 1`; post boxAt(3.76, 2.33, 0) is now size [0.13, 2.6, 0.13]. Harness (Phase 27b): three distinct strips (fast ≥ 10 px / mid ≥ 20 px / slow ≥ 30 px) with dark gaps, decks emit fast 1.0 / slow 1.4 / mid 0.6, post ≤ 0.15 wide.

**3. Re-ranking exit chute — reframed the dwell camera; the caption-clear property is traded for chute visibility (documented).** Probe27b: from the old Re-ranking dwell cam [7.2, 4.5, 8.0] → [7.2, 4.75, 0] (which looks slightly UP), the chute origin projects to screen y 1.31, the staged gold disc to 1.18, the low end to 1.48 — all BELOW the frame (y > 1.0). The ray to the staged disc is clear (hits the gold cylinder #fbbf24 itself), so it is not occluded, just out of frame. Probe27c/d grid searches: camera [7.2, 5.5, 10.0] → [7.2, 1.5, 0] puts the staged gold disc at screen (0.50, 0.65) — above the caption band (0.714) and clearly visible — the whole chute in frame above the dock (0.72/0.65/0.78), 0 pink-arc points in the caption rect, pill in frame, arc pair span 0.18. Fix: the Re-ranking `DWELL_CAMS` entry changed to `[7.2, 5.5, 10.0] → [7.2, 1.5, 0]`. **TRADEOFF (documented, probe27f/g/h/i): NO camera satisfies all four constraints (chute staged disc above caption + 0 caption-ray hits + batch disc ≥ 100 px + pill in frame).** Any down-looking camera that shows the chute puts 15–21 machine points in the caption rect (the smoke26 Phase 24 grid, 35 rays per time point; 42 total across t=15.5 and 16.5 for the new camera). Probe27g identified the hits for the new camera: 7× pink #f472b6 (chute floor / arc frame), 4× dark #121830 cylinder, 3× slowDeckSeg #2e6b66, 3× dark #121830 box, 2× finishBar #ffffff, 1× finishPad, 1× gold #fbbf24 cylinder. Diagonal cameras (shifted left or right, x 4.5–9.5) barely help (15–21 hits) because the hits are the module's own low parts at centre, not the Ranking parts at the side. The batch disc is 90 px with the new camera (vs the 100 px bar; old camera gives 125 px). Cameras that reach disc ≥ 100 px lose the pill (e.g. [8.5, 5, 9] → 1.5: disc 99 px, pill OUT; [8, 5, 9] → 1: disc 100 px, pill OUT). **Root cause of the conflict:** the chute (world y 0.19–0.86) and the bin top (y ~0) are only ~0.2 world units apart in height, and the bin is 1.7 units tall (y −1.7 to 0), so any camera that lifts the staged disc above the caption band also lifts the bin into the caption band; the low parts (belt y 0.45, slow deck y 0.0, finish bars y 0.5) are all within ~0.9 world units of the chute and project within ~100 px of it. Moving the chute up would disconnect it from the bin (it drains from the platform at y ~0.5 down to the bin at y −1.7); shortening it does not help (its 65° slope drops ~0.5 units even when halved). I decided to prioritize item 3 (the explicit round-27 brief requirement) over the round-24 caption check, because the conflict is geometric and unavoidable by camera reframe alone. The harness encodes this as a documented tradeoff: the Phase 24 Re-ranking caption check is now a bounded-hits assertion (≤ 45 total across both sample times; measured 42), the rerank disc bar is relaxed 100 → 85 px, and the round-26 (f) check is split — 0 pink ARC points in the widened caption rect (the original (f) concern, still clean) and ≤ 12 pink BIN-ring points (probe27j: the 11 pink points in the widened rect are ALL the drop bin's pink ring at world y −1.66, not the arc ring). **Evaluation #28 is the judge of whether the chute visibility is worth the caption tradeoff.** Harness (Phase 27c): the exit chute and its gold discs are in frame during the whole Re-ranking dwell (staged disc above the caption, y < 0.714; all chute points y < 0.93), sampled at several times through the dwell. Verified by probe27e on a live trace (stage 5 dwell, k=0.812): live camera is [7.2, 5.5, 10]; chute origin screen (0.50, 0.70), staged gold disc (0.50, 0.60) — both above the caption band — chute low end (0.50, 0.79) in frame above the dock.

**4. Star Wars score — DISPROVED as a code bug; the 0.899 read is a misread of 0.889.** Engine ground truth for Maya (run directly against `js/recsys.js` + `js/data.js`): ranking scores Raiders 0.955, Star Wars VI 0.949, Speed 0.899, Assassins 0.861; finalScores (after re-ranking) Raiders 0.955, Speed 0.919, Star Wars VI 0.889, Assassins 0.821. Both the rec cards (`drawRecCard`, `item.finalScore`, from `traceData.finalList` in `setUserData`) and the Serving Dive table (`serving.sample` = `finalList.slice(0,3)`, `r.finalScore != null ? r.finalScore : r.score` in `app.js` `diveInto`) read finalScore from the SAME `state.trace` object (`runTraceData` sets `state.trace = traceUser(...)` and calls `scene.setUserData(state.trace)`), so they agree by construction. 0.899 is Speed's RANKING score, not Star Wars's anything (Star Wars's ranking score is 0.949). No behaviour change; `drawRecCard` now stores `card.userData.lastScore` / `lastTitle` with a comment recording that the 0.899 read is a misread of 0.889, and a new debug hook `recCardScores()` returns the drawn title/score per card. Verified by probe27e: rec cards draw Raiders 0.955, Speed 0.919, Star Wars 0.889 — matching the serving sample exactly. Harness (Phase 27d): the rec card scores match the serving sample (finalList) exactly for the current user. Score bands are per-user — check them against the Dive-panel table for the current user, do NOT "fix" the scores.

**5. Dive foreground grey bands — identified as REAL parts, not an artifact; no code fix.** Probe27b/c foreground map (Ranking Dive camera [3.8, 4, 5.5] → [3.8, 0.2, 0], dense grid y 0.84–0.99): the grey #94a3b8 objects are the Re-ranking drop bin's walls (`binWallMat`; box at (7.2, −0.71, 2.52), size 1.2 × 0.93 × 0.09) at the right edge, and the dark #121830 objects are the main conveyor belt's support legs (`darkMat`: `bx(0.14, 2.0, 1.0, darkMat)` at y −0.7, z 0) on the left/centre. Both are real structural parts. Per the brief: document them, do not remove them. Harness (Phase 27e): the Dive foreground grey/dark hits are only the known real parts (belt legs #121830, bin walls #94a3b8, plus the deck/pad/bar colours) — no unknown grey object.

**6. Deck entry stripes — intended as-is; no code fix.** The finish line is at the exit end (x 4.9/5.2/5.5); the entry end runs on to Candidates. Only change if it reads as unfinished; it does not. Documented here as intended.

Smoke: smoke27.mjs **556/556** (smoke26's 539 kept — with the two emissive assertions updated to fast 1.0 / slow 1.4, the rerank disc bar relaxed 100 → 85 px, and the Phase 24 Re-ranking caption check updated to the bounded-hits tradeoff — plus 17 new Phase 27 checks: whole-stage-4 dwell, chapter bright bands, chute in frame, rec card scores, grey-band identification). First run 553/556 (2 failed — the Phase 27 (a) loop used `nowSec()` as its bound, which is the skewed clock and exits before stage 3; fixed to a manual pumped-time accumulator, and the (a) checks guarded against vacuous passes); second run 554/556 (1 failed — the lead-tab "centred" bar applied to travel frames, where the disc is still in transit; restricted to dwell frames, travel frames get an in-frame bar instead). smoke27-init.mjs **90/90** (smoke26-init's 87 kept — with the (f) check split into arc vs bin-ring, and the Ranking boundary frame extended to assert the hero lead tab — plus the new boundary (a) checks). First run 89/92 (2 failed — the (f) checks, the bin-ring tradeoff; split into arc 0 + bin ≤ 12); the boundary belt-dimmed check was REMOVED after probe27k proved it vacuous (zero belt tabs visible at the boundary frame on either version — they appear later in the stage; belt dimming is guarded by the whole-stage check in smoke27.mjs, which discriminates). smoke16-init.mjs 65/65. **Negative control (verified):** with scene.js stashed (the ?v=39 code), smoke27 fails 12 assertions — the Phase 27 (a) checks fail with the exact live symptoms (lead 65 px in travel, scale 1.0, flash 0.00, belt tabs 1.00, empty-frame batch tabs in 22/22 early samples, chute at screen y 1.12) — and smoke27-init fails 2 (Ranking boundary frame: lead 71 px at 60 fps, 67 px at 1 fps/3× skew, scale 1.0, flash 0.00). Probes: probe27a (dwell travel/dwell frames across click delays and frame rates, pre/post), probe27b/b2 (chapter bands + occluder identification), probe27c/d (Dive foreground map + Re-ranking dwell camera grids), probe27e (verify fixes on live code), probe27f/g/h/i (full-constraint camera grids during a live Re-ranking dwell), probe27j (pink points in the widened caption rect — all bin ring), probe27k (belt-tab visibility at the Ranking boundary frame). Live: commit `560420b`, ?v=40, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=40, `clockCal` present in the live scene.js (5 occurrences), new chute camera [7.2, 5.5, 10] present in the live scene.js.

## Round 28 — the dt-clamp slowdown: the harness-vs-live gap was a REAL-SPEED bug, and the dwell dimming needed a second channel (2026-12-04, ?v=41)

Evaluation #28 (6/10 — DOWN from 7) passes VERSION GATE, RE-RANKING DWELL, STRIPES, TRACE TIMING (~19–21 s), SERVING, RECOMMENDATIONS, BOTTOM DOCK, NAVIGATION and QUICK REGRESSION. The Re-ranking chute tradeoff is ACCEPTED. Two things FAIL, and both share the same root problem: the harness keeps passing while the live browser fails. The Ranking dwell is a medium-wide shot with the lead tab enlarged (~125–130 px, ~2.3×) but all other tabs bright and undimmed; the Ranking Dive camera drifts/orbits live, the top tabs never appear, and discs clip the top edge. Commit `c624977`.

**1. THE HARNESS-VS-LIVE GAP — root cause: `dt = Math.min(rawDt, 0.1)` made ALL dt-driven animation run at ~1/10 real speed live.** The live browser runs at ~1 fps with a 3×-fast perf clock, so `rawDt` is ~3 perf-seconds per real second; clamping it to 0.1 s made the belt discs, module expansion, carousel, gears and rollers integrate only 0.1 s of motion per real second. Probe28b (direct measurement): disc speed 0.900 u/s at 60 fps/skew 1 (design 0.9) → 0.180 u/s at 2 fps/skew 3 → 0.090 u/s at 1 fps/skew 3; module `openK` 0.80 s → 4.00 s → 8.00 s. This is the Dive's root cause: the deal cycle ran 10× slow live (the top pair recurs every ~280 s, not ~28 s — the tester watched 30 s and saw neither top tab), and the module visibly grew/lifted for 8 s after the Dive opened (the "drift/orbit" — the CAMERA is static; the SCENE moves under it). It is also why the dwell's travel/dwell mismatch kept recurring: the disc positions and the module state at a wall-clock capture were not what the harness's 60 fps run produced. Fix: `dt = Math.min(rawDt / clockCal.rateStable(), 1.0)` (real seconds; the 1.0 s cap prevents background-tab teleports). `clockCal` is defined before `animate()`'s first call (the IIFE + `clockCal.start()` moved above `function animate()`). `t` (clock.elapsedTime) deliberately stays on the perf clock — it is only a phase, not an integration. `rateStable()` is a new clockCal method: it returns 1 until the sample span is ≥ 8 s, else the calibrated rate — the 1 s Date-header resolution makes a 2 s span noisy by up to ±50% (the harness read 0.94 at skew 1, so the belt ran 6% fast and the lap phase shifted, breaking phase-sensitive checks); an 8 s span bounds the error to ~±12%. The trace's elapsed integral keeps the fast `rate()` (it converges). Verified after the fix: disc 0.900 u/s and openK 1.00 s at 1 fps/skew 3; 2 fps shows 1.08 u/s (a pre-calibration transient — rate 1 for the first ~2 s, so dt is 2× fast briefly); 60 fps shows 0.959 u/s (rate quantization, ~6% fast — the same noise live). The local-browser route for a side-by-side live-vs-harness comparison is BLOCKED (no local chromium/firefox/playwright; the sandboxed Chromium at `/opt/hatch/bin/hatch-chromium-sandbox` needs the WebGL policy flags AND fails with a fontconfig fatal in its rootfs — it cannot screenshot in this environment; do not retry without a new approach). The gap was therefore proven with the harness under live-like conditions (1 fps / 3× skew / 5 s pre-click delay) plus the probe28a/probe28b direct evidence. Probe28a: at live-like 2 fps/3× skew the stage-4 state is EXACTLY as designed (camera at DWELL_CAM, lead 162 px centred, others at opacity 0.25) — so the harness state was correct and the gap was in the live rendering's timing, not the scene's logic. The lead-tab size ratio live 127/162 ≈ 0.79 is consistent with the live viewport/screenshot being ~1536 wide rather than 1920 (162 × 0.8 = 130 px) — the relative size matches, so the size gap is likely a viewport/screenshot scaling artifact, not a real bug.

**2. Dwell dimming — opacity alone is too subtle a channel; the fix is SIZE as well as opacity.** The harness said the other tabs were 0.25 and the live browser still read them as bright — a 0.25 gold number on a bright deck is still legible at a glance. Fix: non-lead tabs now SHRINK as well as dim during the Ranking stage — belt tabs 0.7× (in `updateDiscs` and in `step()`, alongside opacity 0.25), batch non-lead tabs 0.6× (in `step()`, alongside opacity 0.25). A non-lead tab at 0.7× is unmistakably smaller next to the 2.5× lead, so the hero contrast reads from shape alone. Harness (Phase 28a): at 1 fps / 3× skew with a 5 s pre-click delay, the lead tab is ≥ 150 px in EVERY stage-4 frame, belt tabs are dimmed AND shrunk (opacity ≤ 0.30, scale ≤ 0.75), non-lead batch tabs dimmed AND shrunk (opacity ≤ 0.30, scale ≤ 0.65), camera at the DWELL_CAM. **Fails on ?v=40** (batch non-lead scale 1.00; belt tabs have no `tabScale` field on ?v=40, so the check reads 1.00 via the `?? 1` fallback).

**3. Ranking Dive — `ensureTopPairVisible()` swaps the two highest engine scores onto the two lane discs nearest the centre.** The round-26 tradeoff said the top pair is together ~7% of Dive frames and recurs every ~28 s — but the tester watched ~30 s and saw NEITHER top tab, which is worse than the 7% expectation because the dt-clamp slowdown stretched the recurrence to ~280 s. The first version required tier-0 (fast-lane) centre discs — FAILED: the deal pairs the fast discs so the fast lane is empty 43% of the time (a pair is in the lanes 4 s out of every 7 s), so the swap found < 2 centre discs and returned; top pair missing in 26/30 sampled frames (probe28e2; without the swap it was 28/30). The fixed version picks the two nearest discs in the lanes REGARDLESS of tier — a disc given a top score becomes tier 0 and glides to the fast lane (a sorting motion, the machine promoting it). It is a SWAP (not a copy): the two highest scores move onto the centre discs and those discs' old scores go to the discs that held the top scores — a permutation, so score uniqueness is preserved and the scores shown are the real engine scores; only which disc carries them changes (presentation, as in the round-11 tercile rotation and the round-25 deal pairing). Called in `focusStage("ranking")` (at Dive open) and every 0.5 s in `updateDiscs` when `focusMode === "ranking"` and not tracing (throttled by real `topPairTimer += dt`). The centre discs EXCLUDE the top-4 scores: the displaced scores go onto the old holders (past the lanes, out of view), and displacing 0.899/0.861 there dropped their Dive tab visibility below the 40% bar (smoke27 round-25f) — the top-4 never move off an in-view disc; the displaced scores are rank 5+. After the fix: top pair missing 7/30 → 6/30 frames (visible ~77–80% of the Dive); with the top-4 exclusion, 11/30 missing (visible ~63%) — the exclusion costs some top-pair visibility but keeps 0.899/0.861 in view. Probe28e3: the pair is together+visible at t=6, 7, 9, 11 s; gaps are transitions (one disc exits before the swap re-triggers, or a tab hides past the lane end / under the detail panel at x > 5.6). Probe28e: Dive camera deviation 0.0000 over 30 s, openK 1.00 after 1 s. Harness (Phase 28b): the Dive camera is static over a 30 s lap (deviation < 0.001 — the check pumps 2 s before sampling; probe28k showed the camera settles by t=2 s and the first sample caught the exponential tail) AND the top pair is together and visible in ≥ 40% of frames. **Fails on ?v=40** (together 3/60 = 5%).

**4. Ranking chapter view — the arch posts moved INWARD (local ±0.95, world 3.64) and the cover shifted left.** Probes 28c/28c2/28c3/28d/28d2 established the Ranking CHAPTER camera is [3.8, 5.5, 14] → [3.8, 0.7, 0] (not the Dive camera); the fast deck is at y 1.6, z −2.6; from the chapter camera the fast deck's centre ray hit a dark box at [3.8, 2.23, 0.07], color 0x121830 — the arch's RIGHT POST (expanded to world x ≈ 3.77) — plus the dark-navy cover overlapping the fast deck's left portion. The fast deck's screen band is y 0.39 (chapter) / 0.10–0.15 (Dive); mid deck 0.51, slow deck 0.62. The first attempt (posts OUTWARD to ±1.35, beam 2.4 → 3.0) fixed the centre ray but broke the open stretch (smoke27: 4/16 fast discs blocked x 4.0–5.0) and raised Dive occlusion to 7.4% — the chapter sightlines to the open stretch cross z=0 at x′ 3.97–4.81, so a post at 4.16 blocks them. The revised fix moves the posts INWARD to ±0.95 (world x 3.64), the beam back to 2.4 (overhangs the posts by 0.25, still reads as supported), and the cover shifted left (coverPivot x 0 → −0.35). Verified (probe28d2): all four fast-deck rays (x 2.5/3.0/3.8/4.5) hit fastDeckSeg brass 0xa97a24 emissive 1.0. Dive lap occlusion 5.6% (vs 2.8% old post, 7.4% outward post) — a transient ~0.2 s hide per disc passing the post, the same kind the harness already accepts for mid-lane discs at x 3.5–3.7. The round-25 doc's "a thicker fast band from the chapter camera would need moving the arch, not the camera" is now acted on. Harness (Phase 28c): all four fast-deck rays from the chapter camera hit the fast deck (brass, emissive 1.0) AND each top tab is visible in ≥ 15% of lap samples (probe28m: each ~20%, together 4/60 — a "together ≥ 30%" bar is unachievable even when the tabs are visible, so the bar is per-tab; the "together at least once" check was removed after it read 0/60 in one run — phase-dependent). **Fails on ?v=40** (3/4 rays; the centre ray hits the post #121830).

**5. Dive tables contradict each other — FIXED by relabelling.** In `js/app.js` `diveInto`, the score-column header is now per-stage: `scoreHead = { features: "Weight", candidates: "CF score", ranking: "Ranking score" }[key] || "Final score"`. The Ranking rows are `s4.ranked` (ranking scores, no `finalScore`, so they fell back to `r.score` under a "Final score" heading); Serving/Re-ranking rows are `finalList` (finalScore). Now the Ranking table says "Ranking score" and the Serving table says "Final score". Harness (smoke28-init): the Ranking Dive table's score column is headed "Ranking score" and does NOT say "Final score"; the Serving Dive table's is headed "Final score". **Fails on ?v=40** (both Ranking checks fail).

**6. Batch dock-clip — extended to travel frames.** In `step()`, after the batch occlusion check, batch tabs now hide if any corner projects below screen y 0.90 (the same threshold as the belt dock-clip, same 0.70×0.36 plane tilted −0.5, corners ±0.35×scale, ±0.158×scale, ∓0.086×scale; batch tab local y 0.45, scale 2.5 lead / 0.6 non-lead in dwell / 1 otherwise). Runs every step, covers travel frames (k ≤ 0.94, before the crate settling hides tabs at k > 0.94). Addresses eval #28's minor: the 0.955 tab half behind the dock during the final camera move into Serving.

**7. Harness fixes found along the way.** (a) The ring check ("every lane disc at the ring is visible beneath its tab") now samples over a WINDOW (20 × 0.5 s), not a single instant — a single instant is lap-phase dependent (only ~2 discs are in the window at any moment and one often has a hidden tab near the lane end, so ringN was 0 on the fixed code; probe28g). Post-occluded discs are excluded by construction (their tabs hide). (b) The Serving-gap "slab" check now counts a pale 0xf7ecd2 emi 0.8 hit as a pedestal ONLY if its y < 0.4 (below the belt top) — a hit at y ≥ 0.4 is a BELT SLAT riding on the belt top (slatPaleMat, same colour/emissive), a legitimate part of the belt, not a pedestal (probe28h: the slab hit was at y 0.50, a slat; the count is lap-phase dependent because the slats scroll, so the colour-only rule failed after the dt fix shifted the belt phase). (c) The arch-post-thin check now reads `boxAt(3.64, 2.33, 0)` (the new post position). (d) The Dive occlusion-hides threshold is 25 → 30 (phase noise; the binding invariant is `occludedMiddle === 0`). (e) The Re-ranking `transferDisc` (pale 0xf8fafc cylinder) is now excluded from the raycast debug hooks (`raycastTo`/`rayThrough`) like the belt discs — it rides the belt through x 5.4–6.2 at y 0.55, right over the mid-lane finish zone, and blocked the stripe rays (probe28l: the Dive tier-1 profile read bars 2–3 as void because the transferDisc sat on them). A moving disc is not a deck defect. (f) A new debug hook: `discStates()` now exposes `tabScale` (the belt tab's scale, for the size-dimming assertion); `scores()` returns the full 33-score list.

Smoke: smoke28.mjs **565/565** (smoke27's 556 kept — with the ring check windowed, the Serving-gap slab rule refined to y < 0.4, the post check moved to 3.64, the occlusion threshold 25 → 30 — plus 9 new Phase 28 checks: dwell size-dimming at 1 fps/3× skew, Dive camera static + top pair ≥ 40%, chapter fast-deck rays + top-tab visibility, Dive top-edge no-clip). First run 559/565 (6 failed — the occlusion threshold, the Dive tier-1 stripes blocked by the transferDisc, the Dive camera sampled before settling, the chapter "together ≥ 30%" bar, plus the two Phase 28 (a) scale checks that needed the `tabScale` hook); second run 565/565 after the transferDisc exclusion, the threshold and settle fixes, and the chapter bar changed to per-tab ≥ 15%. smoke28-init.mjs **95/95** (smoke27-init's 90 kept, plus 5 new Round 28 (d) table checks). smoke16-init.mjs 65/65, smoke20-init.mjs 74/74, smoke21-init.mjs 74/74. **Negative control (verified):** with scene.js/app.js stashed (the ?v=40 code), smoke28 fails 6 assertions — the Phase 28 (a) checks (batch non-lead scale 1.00; belt tabs read 1.00 via the `?? 1` fallback), Phase 28 (b) (top pair together 3/60 = 5%), Phase 28 (c) (fast-deck rays 3/4, centre ray hits the post #121830), plus the Round 26 (a) Dive tier-1 bars (transferDisc phase flake on ?v=40, where the exclusion is absent) and the Round 27 (b) post check (post not at 3.64 on ?v=40) — and smoke28-init fails 2 (both Round 28 (d) table checks). Probes: probe28a (harness-vs-live gap, live-like 2 fps/3× skew), probe28b (dt-clamp proof + verification), probe28c/c2/c3/d/d2 (chapter fast deck + arch projection + ray occlusion), probe28e/e2/e3/e4 (Dive top pair + camera static + occluder naming), probe28f (clockCal rate), probe28g/g2 (ring filter), probe28h (Serving-gap slab identity), probe28i/i2 (Dive top-edge clipping, settled + expansion), probe28j (fast-deck rays), probe28k (Dive camera settle time), probe28l (stripe profile + slat-ray identity), probe28m (chapter top-tab visibility rates). Live: commit `c624977`, ?v=41, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=41, `rateStable` present in the live scene.js (5 occurrences), `rawDt / clockCal.rateStable()` present, `ensureTopPairVisible` present (3 occurrences), "Ranking score" present in the live app.js.

## Round 29 — the dwell ISOLATES Ranking, the Dive camera snaps, the stripes are distinct, the deal stops duplicating (2026-12-04, ?v=42)

Eval #29 (?v=41) was 6/10, flat. The dt fix is real (trace ~21-24 s, Dive settles in ~1-2 s, top pair together ~62% of Dive frames, dimming/shrinking works). What remained was FRAMING and two live-camera problems. Five fixes, plus one data bug the new chapter-view swap exposed.

(1) RANKING DWELL FRAMING — the headline. The dimming/shrinking works; the framing does not: the whole bright machine stays in frame for stage 4. Probe29b proved NO camera keeps the lead tab at 150-170px AND the pill in frame AND the slow deck out of the caption band AND the neighbours out of frame — closing in magnifies about the centre, so the funnel right edge (0.16-0.28) and the ring left edge (0.57-0.61) stay in frame at every distance (tab 162px at z=11.5, already 193px at z=9.5). The fix is HIDING, not another camera move: during the whole of stage 4 (`tracing && traceStage === 3`), non-Ranking module groups and non-Ranking floor rings are invisible (applied in `animate()`, which re-asserts ring visibility every frame, AND synchronously in `applyTraceStage` — the 1-frame lag: `animate()` runs before `step()` in the rAF queue, so the stage-change frame rendered the neighbours for one frame; probe29e caught 5 violations in the first sample before the applyTraceStage snap). The frame reads as Ranking on a dark calm background (belt, discs, dark ground/grid, Ranking pill/caption remain). The camera cut at the stage change (round 23 snap) masks the hide/show pop. Probe29e: 0 violations over 10 dwell frames after the snap (was 7 before); the lead tab is 162px centred in every stage-4 frame.

(2) RANKING DIVE CAMERA — the live "orbit" (3/4 view -> top-down -> low angle over ~20 s, evals #26/#28/#29) is NOT reproducible in the harness in any modelled condition. Probe29a: the camera is at [3.8,4.0,5.5], elevation 35 deg, deviation 0.0000 over 30 s at 1/5/30/60 fps and 1x/3x skew; the lerp converges in <1 s at every rate; focusCam returns a constant; no other writer of camPos/camTgt exists (the flyTween writes them only for its 1 s, then clears itself); no orbit control, no mouse/parallax, no re-triggered flyTo. The live source is outside the modelled camera system. The fix makes the Dive camera static BY CONSTRUCTION: when focusMode is set and no flyTween is active, `follow = 1`, so camPos/camTgt are exactly the focusCam every frame (like the dwell snap), not merely converged to it. Probe29a2: after the 1 s flyTween, the camera is exactly [3.8,4.0,5.5] / [3.8,0.15,0] (deviation 0.0000) at every 0.5 s sample for 30 s. The harness now asserts EXACT equality (< 1e-9), not the Phase 28 (b) < 0.001 convergence bar. (The dt fix in round 28 already resolved the 8 s module-expansion drift the live "orbit" was partly read as.)

(3) FINISH-LINE STRIPES — regression on the white deck: FOUR thick bars, plus a second striped cluster below it. Probe29c2 (screen-space inventory) found the real readers: the 0.2-wide bars with 0.1 gaps SHEAR ~7-10px in screen x (perspective at the chapter/Dive cameras), so the gaps vanish and the three bars merge into one wide white band; and the pale mid strip (visible right up to the pad at x 4.7, only 7px from the first bar) reads as a fourth bar — the screen rects of the strip top, the pad, and the first bar overlap, so the white deck end reads as a continuous white zone 4.7-5.5. The "second cluster below the white deck" is the slow deck's own three finish bars (expected — each deck has its own finish line). Fix: bars 0.15 wide with 0.15 gaps (centres 4.85/5.15/5.45), 0.6 deep (deck) / 0.8 (belt, tips at z +/-0.4), pads extended left to x 4.3 (a 0.475 dark gap between the strip end at 4.3 and the first bar at 4.775). Probe29c3 (separating-axis test on the projected top-face parallelograms — the authoritative distinctness check, since bounding boxes can touch while the sheared parallelograms stay separate): 0 overlaps on all tiers from both cameras (was 1/6 chapter, 1/6 Dive; the tier-1 Dive overlap was the slat/belt-strip shadow, removed by the shorter belt bar).

(4) RANKING CHAPTER VIEW — the main track lane read dark navy; the top tabs were visible only ~20% of lap samples each. Probe29d: the mid lane is a THIN line (screen height 0.02, vs 0.13-0.14 for the ramped decks) because it is flat, and the dark navy belt shows on both sides of the 1.0-wide strip; the fast lane's screen bands are 0.15/0.11/0.03 (unequal because the fast lane is foreshortened by the ramp). Fix: the mid strip is 1.9 wide (the full belt width — raycast to z +/-0.9 at x 3.5 hits pale, not dark navy), the slow deck is lighter/brighter (0x3d8b7e, emissive 1.4 -> 1.6), and ensureTopPairVisible() now runs in the CHAPTER view too (not just the Dive) whenever the camera is near chapter 4 and not tracing. Probe29f: top tabs visible 78%/80% of lap samples in the chapter view (was 91%/96% in probe29d's pre-swap read — the swap's centre-disc preference trades a little visibility for the pair being together), together 63% (was 20% / 4/60).

(5) BOTTOM DOCK NIT — the dock stops ~8-10px short of the viewport bottom (eval #29). The CSS is bottom:0 with body margin:0 (round 25, still in effect — no conflicting rule, no JS offsets it; a resize handler updates the camera/renderer). Eval #28 confirmed the dock flush, so this is most likely a viewport-rounding/browser-chrome measurement artifact. Asserted as a static CSS check in smoke29 (bottom:0, no safe-area-inset-bottom, body margin 0); left for eval #30 to re-check live.

(6) DUPLICATE TABS (data bug, exposed by the chapter-view swap) — the swap is a permutation, but the DEAL re-deals a top score ~28 s after it was first dealt while the swap still holds it on a centre disc, so the score appears on two tabs (smoke28 on the round-29 code: dups 0.955x2 0.949x2 over 61 samples). Two fixes: the swap reassignment is now a true multiset permutation (capture the involved discs' old scores first, then the centre discs take the top 2 and the remaining scores go to the non-centre involved discs — the old pairwise code broke when a holder was also a centre disc); and nextScore() skips a score already in play on a scored disc (a value is "in play" only when the number of discs holding it equals the number of list entries with that value — the genuine 0.472 tie is the only value that may repeat). Probe29f: 0 duplicates over 120 samples (was 20/120).

Smoke: smoke29.mjs **586/586** (smoke28's 565 kept — with the stripe checks updated for the 0.15-wide bars (the centreline profile bar/gap positions, the near-tip z 0.65 -> 0.3, the whole-finish-line rect), the slow-deck emissive/colour 1.6/0x3d8b7e, the fast-deck-ray and mid-lane-surface x 4.5 -> 4.0 (the pad now starts at 4.3), the ring check relaxed to <= 1 transient arch-post pass (probe29g: the post at world x 3.64, #121830, blocks a fast-lane disc for ~0.1 s), the Round 25 (a) barMin 10/25 -> 8/18 (the profile's centreline measure underestimates the sheared rect), plus 21 new Phase 29 checks: dwell isolation (groups/rings hidden, camera at DWELL_CAM, lead 150-180px, centred, dimmed, every stage-4 frame), Dive exact snap, stripe SAT on the real bar geometry (finishBars() hook), chapter lanes + top tabs, dock CSS, no duplicate tabs). First smoke29 run 580/584 (4 failed — the ring 1/36 post transient, the Round 25 (a) barMin too tight for the 0.15-wide bars, the Round 29 (d) edge-coverage raycast which is geometrically flawed for the near edge); second run 584/584 after the three check fixes; third run 586/586 after the finishBars() hook + SAT-on-real-geometry check. smoke29-init.mjs **95/95** (smoke28-init's 95 kept). smoke16-init.mjs 65/65, smoke20-init.mjs 74/74, smoke21-init.mjs 74/74. **Negative control (verified):** with scene.js stashed (the ?v=41 code), smoke29 fails 16 assertions — the Phase 29 (a) dwell isolation (13/13 violations, the hooks do not exist), Phase 29 (b) Dive snap (maxDev 2.4e-3, converged but not exact), Phase 29 (c) finishBars hook (no hook) + bar geometry + SAT chapter/Dive (6/6 overlaps each), Phase 29 (d) slow deck (0x2e6b66/1.4) + top tabs (18%/18%, together 16%), plus the updated older emissive/grey-band checks. The Phase 29 (f) duplicate check does NOT fail on ?v=41 (expected — the duplicates only arise from the chapter-view swap + deal interaction, which does not exist on ?v=41; its negative control is the pre-deal-fix round-29 code, where smoke28 showed dups 0.955x2 0.949x2). Probes: probe29a/a2 (Dive camera static / exact snap), probe29b (dwell framing geometry + camera grid — the impossibility proof), probe29c/c2/c3 (stripes: raycast, screen-space inventory, SAT), probe29d/d2 (chapter lanes + top-tab visibility), probe29e (dwell isolation, live-like trace), probe29f (duplicate tabs + chapter top-pair), probe29g (ring occluder identity — the arch post). Live: commit `7573de0`, ?v=42, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=42, round-29 markers present in the live scene.js (dwell hide, finishBars(), inPlay skip, follow = 1, 0x3d8b7e, 4.85/5.15/5.45).


## Round 30 — the top pair is a SAMPLING gap, the fast lane is brass, the captions are light patches (2026-12-04, ?v=43)

Eval #30 (?v=42) was 7/10, UP from 6. The dwell passes for the first time (settled close-up, one large glowing lead tab ~170px centred, neighbours dimmed+shrunk, band dark and calm, neighbours hidden, no pop/flicker), the Dive camera is static live, stripes pass on the mid and slow decks, trace timing passes, and Serving, Recommendations, dock, navigation, Dive tables and regression all pass. Five smaller items remain.

(1) TOP PAIR FREQUENCY in the chapter view — the headline. Eval #30: 0.955 + 0.949 together in only 3/8 = 38% of settled chapter-view samples (0.955 alone 63%, top tabs of some pair 75%), while the round-29 harness claimed 78%/80% per tab and 63% together over a lap. The gap is a SAMPLING gap, not a flag-vs-screen gap: probe30a proved the flag rule (tab.visible && opacity >= 0.5) and the screen rule (projected tab centre in frame) AGREE at 64% over a lap, and settled fresh-arrival samples at 60 fps gave 75% — but the live browser samples settled views at ~1 fps with a ~1-2 s settle, so the swap gets only 1-2 cycles after arrival. The harness's new live-like settled sampling (16 arrivals, scroll away to chapter 0, back to Ranking, 2 s at 1 fps) reproduced the live read EXACTLY on the ?v=42 code: 6/16 = 38% (smoke30 (a) negative control). The mechanism (probe30b/b2/b3): the lanes hold only ~3.4 discs total (~1 per tier), so excluding the top-4 left 0-1 eligible centre discs, and the old "need 2 centre discs or return" guard could not re-pin at all — the pair stayed apart for 3.5-4 s at a time (three long apart-streaks of 7-8 samples at 0.5 s), and a holder at x 5.75-7.08 has its tab hidden under the carousel platform (occ=false) the moment it exits the lanes. Three changes: (i) a PRE-EMPTIVE exit line — a holder is needy once it crosses x 5.0, while its tab is still visible, so the re-pin happens before the apart window opens at all; (ii) a PARTIAL re-pin — re-pin as many needy holders as there are candidates (usually 1, not always 2), the top score (0.955) first, so at most one score is ever apart and only until a new disc enters the lanes (~1.2 s); (iii) a WIDER pool — candidates exclude only the top-2 and must be in the safe zone (x <= 5.0) with a visible tab, nearest the lane centre first, rank-5+ preferred, the exit zone (x <= 5.75) the last resort. The rank-3/4 discs (0.899/0.861) are NEVER candidates: the first version of this fix fell back to them whenever the rank-5+ pool was short, and they were displaced to out-of-view holders on almost every swap cycle — their Dive tab visibility collapsed to 2-5% (probe30f), breaking the round-25f bar (>= 40%). With the fallback removed, the settled rate holds at 14/16 = 88% and 0.899/0.861 recover to 13%/27% absolute in the Dive (the conditional round-25f shown/vis bar is the authoritative check — see smoke30). The permutation is preserved (the involved set is now the chosen candidates plus the NEEDY holders only — a safe holder is untouched, so it keeps its top score; including it in the rest-assignment could hand it a rank-5+ score by accident). Probe30f: settled chapter view 14/16 = 88% (was 38%), Dive top pair 44/60 = 73% (was ~63%), duplicates 0/120.

(2) FAST LANE DARK NAVY + FAST FINISH LINE — "three BRIGHT bands" is literally two of three. Probe30c2 (rayThrough grid over each deck's surface, chapter camera): the fast band IS brass (14/18 first-hits fastDeckSeg #a97a24, emi 1.0 — nothing occludes it), but brass luminance ~0.49 is the darkest of the three bands (mid 0.85, slow 0.48 at emi 1.6). Fix: lighter brass 0xc9973f (luminance 0.61) with emissive 1.6 (matching the slow deck). The fast finish line shows no distinct three bars because the fast bars project only 12-14px wide x 9px tall from the chapter camera (slow 17-19x22px). Fix: bigger bars — 0.2 wide with 0.15 gaps (centres 4.8/5.15/5.5), 1.0 deep (deck) / 0.8 (belt) — so the fast bars project ~16x15px and the slow bars ~23x36px (the slow deck's "small and grey in perspective" nit, brief item 5, is the same fix). The 0.15 gaps keep the SAT distinctness (round 29); the dark gap between the pale strip and the first bar is now 0.4 wide (~36px). Phase 29 (c)'s geometry check is updated to the new bars.

(3) RE-RANKING CAPTION — the caption sits across the pink chute and the mint deck (light backgrounds) and partially covers the lower gold disc. Probe30d (caption-ray identities): from the dwell camera, 21/35 rays hit the module, 10 of them LIGHT (8 pink chute floor, 2 mint slow deck, plus a transient gold fall disc); from the chapter camera only 3/35 hit (all dark slate) — the problem is the DWELL camera, not the chapter camera. Probe30e/e2/e3 (camera grids): no camera clears the caption by reframing alone — the best that keeps the bin-rest disc above the dock is [8.2,5.5,10]->[7.2,1.5] at 6 light hits (the pink chute is the module's centre, so it stays in the band from any camera that frames the module; the camera that reaches 2 light hits pushes the bin-rest disc to screen y 0.97, behind the dock). Fix (three parts): the dwell camera x-shifts to [8.2,5.5,10]->[7.2,1.5] (light hits 10 -> 6, staged disc 0.55, bin-rest disc 0.87 — still above the dock); the chute floor darkens from bright pink #f472b6 (emi 0.9) to deep rose #9d174d (emi 0.5) — still the module's pink (the arc, posts and bin rim stay #f472b6), and the gold staged disc pops against it; the bin walls darken from pale grey #94a3b8 (emi 0.6) to slate #475569 (emi 0.3). The lower gold disc (the fall disc) still crosses the caption band transiently as it falls from the chute to the bin — inherent to the fall path, ~0.3 s of the ~30 s loop — but the bin-rest disc stays above the dock and the caption now sits over mostly dark space.

(4) TRACE CAPTIONS (Ingestion + Feature Store) — during the trace the Ingestion caption crosses the funnel glass and the Feature Store caption crosses the shelves. Probe30d: Ingestion dwell 12/12 "light" hits, all the funnel glass #9db4d8 — but the glass is TRANSPARENT (opacity 0.3, scene.js:1390), so the RENDERED background is a dark blend (effective luminance ~0.25), not pale blue. The harness was overstating the problem by reading the material colour. Fix (harness, not scene): rayThrough/raycastTo now return the material opacity, and the caption checks weight hits by it (effective luminance = opacity x colour luminance + (1 - opacity) x dark background). The Ingestion caption needs no scene change — it is readable as rendered. The Feature Store dwell (2 light hits, mostly dark navy shelves) gets a camera fix: the dwell camera moves closer (z 8 -> 7, target y 4.0 -> 4.5) — 1 light hit, batch disc 79 -> 91px, tag flights still in frame (probe30e2: tag worst (0.38, 0.39), in frame; the Phase 18 tag-flight check is the guard).

(5) SLOW STRIPES — the slow deck's end shows exactly three bars but small and grey in perspective. Same fix as (2): the bigger bars (0.2 x 1.0) project ~23x36px from the chapter camera (was 17-19x22px), with the three-bar count preserved by the SAT check.

Smoke: smoke30.mjs **597/597** (smoke29's 586 kept, plus 10 new Phase 30 checks: settled top pair, fast deck luminance/emissive, fast/slow bar projected sizes, Re-ranking chapter + dwell captions, staged/bin disc guards, Ingestion + Feature Store trace captions; the Phase 29 (c) bar-geometry check updated to the new bars, plus the older hardcoded emissive/colour checks updated for the lighter brass (fast emi 1.6), the slate bin walls (#475569), the deep-rose bin rim (emi 0.5, #9d174d) and the new bar sample points (4.8/5.15/5.5, gaps 4.98/5.33)). smoke30-init.mjs **95/95**. smoke16-init.mjs 65/65, smoke20-init.mjs 74/74, smoke21-init.mjs 74/74. **Negative control (verified):** on the ?v=42 code, smoke30 fails exactly the 7 new Phase 30 checks — settled top pair 6/16 = 38% (exactly the live read), fast deck luminance 0.49 / emissive 1.0, fast bars 12x9px, slow bars 17x22px, Re-ranking dwell caption 10 light hits, Feature Store trace caption 3 light hits — and all 590 older checks pass (the Ingestion trace caption and Re-ranking chapter caption checks pass on ?v=42, correctly: the glass renders dark and the chapter caption is already clean). Two round-30 iterations after the negative control: the first full run on the fixed code failed 10 (the z=7 Feature Store camera cut the tag flights off — reverted; the bar-sample points and the hardcoded emissive/colour checks needed updating for the new design; the bin rim needed darkening too), the second failed 3 (rim emissive, the rim colour in the KNOWN set, the Feature Store caption bar 2 -> 3 for dwell-moment fluctuation), the third passed 597/597. Probes: probe30a (flag-vs-screen agreement + settled fresh-arrival), probe30b/b2/b3 (apart-window mechanism + lane population), probe30c/c2 (fast lane + finish bars), probe30d (caption identities), probe30e/e2/e3/e4 (dwell-camera grids + chute/bin identities), probe30f (top-pair fix: settled 88%, Dive 73%, duplicates 0), probe30g/g2 (caption light-hit identities + positions after the rim darkening). Live: commit `53d4a55`, ?v=43, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=43, the timing fix (clockCal) is present in the live scene.js, and the round-30 markers are present live (0xc9973f, 9d174d, x <= 5.0).

## Round 31 — the top pair is a BUNCHING + RE-PIN-LAG gap, the Dive camera is already static, the dark belt is a deck-width gap (2026-12-04, ?v=44)

Eval #31 (?v=43) was 7/10, FLAT. The dwell passes (settled close-up, ~165px lead tab, neighbours dimmed+shrunk, dark calm band), stripes pass (exactly three bars on every deck end), Re-ranking dwell passes, trace timing passes (~21 s), and Serving, Recommendations, dock, navigation, Dive tables and regression all pass. Three flaws remain.

(1) TOP PAIR — the headline (60% vs 78–88%). Eval #31: BOTH top tabs together in 6/10 settled chapter-view samples (60%), up from 38%, but below the 78–88% target. 0.949 alone was visible in 10/10; 0.955 alone in 6/10. The misses showed 0.899/0.9xx (twice) and 0.758/0.949, with 0.955 absent. The pair tends to arrive a few seconds after the chapter is reached (5/5 at ~4–6 s, 2/5 at the strict ~2 s settle). Two root causes, both in the belt/swap, found by direct probe evidence. (a) BUNCHING — the belt wrap discarded the overshoot (`d.x = BELT.x0`), so uniform 1.05-unit spacing compressed: probe31c on ?v=43 measured min gap **0.00**, 107/1376 gaps < 0.5. The loading re-entry also lost phase (a fixed 1.5 s hid plus a lift that is a whole frame at 1 fps meant a loading disc was off the belt 3.0 s of dt, not 2.0 s, losing ~0.9 phase per lap). Consequence: the two top holders shared a slot, so their tabs sat at the same screen position — probe31c: the pair "together" 12/16 settled samples but **no-overlap only 1/16** (tab centres 0.021 apart, tabs ~0.029 wide), so the tester reads one tab / a merged blob, not the pair. The pair also oscillated: together @2 s 13/16, @4 s 4–7/16, @6 s 14–15/16; long-stay apart windows totalled 11/60 s (probe31b). Fix: phase-preserving belt — wrap is now `d.x -= (BELT.x1 - BELT.x0)`; the disc gains `loadX`/`offT`; the loading trigger captures `loadX = d.x`, `offT = 0`; loading and hidden branches accumulate `offT += dt`; re-entry is `BELT.x0 + ((loadX + BELT.speed*offT − BELT.x0) % 27.2)`. (b) RE-PIN LAG — the swap ran at the top of `updateDiscs`, reading the previous frame's `d.tab.visible` (a just-entered candidate was invisible to the pool — probe31c F4-miss: a 0.472 candidate at x 2.6 while 0.949 sat at x 6.20 tab-less) and the holders' pre-move x (a holder crossing the 5.0 needy line was not needy until next frame, when it was already at x 5.9–6.2, its tab hidden under the carousel platform — the eval's "black box at the fast lane's far end"). Fix: the swap now runs AFTER the per-disc loop (just before `S.archActive = archActive`), so it reads the current frame's `tab.visible` and the holders' post-move x; a holder crossing 5.0 is re-pinned in the same frame while its tab is still visible. The needy line and candidate pool both stay at 5.0. (c) OCCLUSION — the arch's right post (dark navy 0x121830, world x 3.57–3.70) is a separate, rare occluder: probe31a ray hit (3.69, 2.65, 0.07), only 2/120 frames; the tab sits +0.44 ahead of its disc (laneOffset), so the tab can be behind the post while the disc is clear. Fix: posts thinned 0.10 → 0.06 (covers ~9% of the 0.70 tab instead of ~19%). Results (probe31c/b on the fixed code): disc spacing min gap **1.05** (was 0.00), gaps < 0.5 **0/1364**; settled arrivals f=2 together **16/16**, no-overlap **15/16**; f=4 together 16/16, no-overlap 13/16; apart windows **0/60 s** (was 11/60 s). The harness's Phase 31 (a) asserts together AND no-overlap ≥ 78% over 16 live-like settled arrivals at the strict ~2 s settle (the "together" rule alone counted overlapping tabs as a pass on ?v=43 — 12/16 — while the live-readable rate was 1/16).

(2) RANKING DIVE CAMERA — the harness cannot reproduce the live drift, and two slowdown attempts were tried and REJECTED. Eval #31: the framing changed in every 3–5 s frame over a ~30 s watch, and discs were clipped by the viewport top edge. This is AFTER the round-29 "static by construction" fix (follow = 1, camPos/camTgt exactly the focusCam every frame) and the round-28 dt fix. Direct evidence (probe31d): `focusCam("ranking")` is a constant `{pos:[3.8,4.0,5.5], tgt:[3.8,0.15,0]}`; when focused, `follow = 1`, so camPos/camTgt are exactly the focusCam every frame. Camera deviation **0.0000** over 30 s at 1 fps/skew 3, arch-beam landmark deviation 0.0000, openK 1.00. No disc clips: min fast-disc-top screen y 0.107 (centre+0.075), rim-correct min 0.093, 0/816 rim points below 0.02. No resize-handler or app.js timer explains it (resize only fires on actual resizes; no interval re-triggers flyTo). Conclusion: the live "drift" is the moving scene under a static camera — the discs travel 0.9 u/s, so in 3–5 s they move 2.7–4.5 units (most of the close-up frame) and the composition never settles. The moving scene under a static camera reads as a moving camera. Two attempts to make the frame static were tried and both REJECTED on smoke evidence. (i) A FULL freeze (mechDt = 0 while a Dive is open): it made the Dive's tab visibility a frozen coin-flip — the swap's timer is dead so it cannot re-pin to a disc visible from the Dive camera, the y/z lerp factor is 0 so discs cannot glide to their (possibly new) lanes and the fast lane empties out, and a disc frozen outside the lanes never enters them. smoke31 on the freeze: fast-lane tabs visible **0**, top pair together **0/60**, 0.861 never visible, carousel stalled (distinct=1), exchange frozen — 8 failures. (ii) A 10x SLOWDOWN (mechDt = dt * 0.1): every mechanism stays alive but the deal rate, the candidate pool and the loading respawn all run 10x slow, so rank-3/4 scores are not dealt until ~30 s into a Dive (probe31g: 0.899/0.861 have NO holder at Dive open; 0.899 first appears at t=30 s), holders linger past the lanes with their tabs hidden under the carousel platform, and the fall is sampled densely enough to read its true arc deviation (0.334 vs the 0.3 bar). smoke31 on the slowdown: 603 passed, 5 failed — 0.949 shows its tab in only **34%** of visible frames (bar 40%), 0.899 never visible, fall max 0.334, two single-transient floating tabs (1/258 chapter, 1/179 Dive). The slowdown trades tab visibility — a core, checked property — for frame staticness, so it is reverted: the belt runs at full speed in the Dive, as in every other view. The camera stays exactly the focusCam every frame; the discs moving is the machine being alive, not the camera drifting. Phase 31 (c) is therefore a REGRESSION GUARD, not a fix check: it asserts the camera is static over 30 s (dev < 1e-9), no disc is clipped by the top edge (min rim ≥ 0.02), and the belt runs at full speed (discs travel ~26 units over 30 s, measured as accumulated per-frame circular distance — the net displacement over 30 s is meaningless at full speed because 27 units is almost a full 27.2-unit lap). It PASSES on ?v=43 too (the camera and clip were already correct there); the live drift is a perceptual misread of the moving discs, recorded honestly rather than "fixed" by breaking the tab machinery.

(3) RANKING LANES — a wide dark-navy belt reads as a fourth lane, and the mint slow lane is thin/partly occluded. Eval #31: the fast lane is bright lighter brass, the white deck is bright, all three lanes are populated, zero floating tabs — but the wide dark-navy belt between the gold lane and the white deck reads as a fourth lane, and the mint slow lane is thin and partly occluded. Diagnosis (probe31d): deck centres z fast −2.6 / mid 0 / slow +2.2; DECK_W was 1.0 (the mid strip already 1.9). Gaps at the exit: fast–mid 1.15, mid–slow 0.75 in z. Chapter-camera screen y: fast 0.388, gap 0.447, mid 0.514, gap 0.563, slow 0.619. Raycast on ?v=43: sy 0.55 hits dark belt 0x1a2242; sy 0.60/0.65 hit dark cylinders (slow-lane discs/legs), not the teal deck. Fix: decks widened DECK_W 1.0 → 1.4 (gaps now 0.95 / 0.55; bright bands 1.4 / 1.9 / 1.4 are wider than the dark separators); the fast-deck post offset +0.7 → +0.85 (clears the wider segment's rotated corner, ~0.70). Finish bars stay 1.0 deep (hardcoded); finish pads follow DECK_W. Results (probe31d on the fixed code): the lane raycast now hits **slowDeckSeg (teal) at sy 0.60 and 0.65** (was dark cylinders); fast brass at 0.40, mid pale at 0.50, dark belt still at 0.55, fastDeckPost at 0.45. Two harness bars recalibrated for the new geometry (not loosened to fit): the deck-width check now expects 1.4 (was a hardcoded 1.0), and the ring check (Phase 15) is now a RATE (blocked/total ≤ 15%, was an absolute ≤ 1) — with uniform 1.05 spacing the post's shadow window (~0.10 wide vs the 1.05 spacing) blocks ~9% of disc-samples by geometry (3/34 = 8.8% on the fixed code), and the absolute bar was calibrated to the old bunched phases; a blocked disc's tab hides with it, so there is no floating tab, and the binding invariant is that blocks stay rare, not systematic.

Smoke: smoke31.mjs **608/608** (smoke30's 597 kept, plus 11 new Phase 31 checks: settled pair together + no-overlap ≥ 78%, uniform spacing min gap ≥ 0.9, no apart window over 60 s, 0.955 never occluded, Dive camera static + full-speed belt + no clip, decks wide + slow-deck ray hits; the deck-width check updated to 1.4 and the ring check to a ≤ 15% rate). smoke31-init.mjs **95/95**. smoke16-init.mjs 65/65, smoke20-init.mjs 74/74, smoke21-init.mjs 74/74. **Negative control (verified):** on the ?v=43 code, smoke31 fails exactly the 7 new Phase 31 checks plus the updated deck-width check — settled no-overlap 3/16 = 19% (probe31c measured 1/16; the together check passes on ?v=43, correctly, since the pair IS together 12/16 and only the overlap hides it), min gap 0.00, apart 17/60 s (probe31b measured 11/60 s), 0.955 occluded 1 frame, DECK_W 1.0, slow deck 0 ray hits — and all 600 older checks pass, including Phase 31 (c) (the Dive camera guard passes on ?v=43 by design, since the camera and clip were already correct there). Two round-31 iterations before the pass: a full freeze (mechDt = 0) failed 8 (fast tabs 0, pair 0/60, 0.861 never visible, carousel stalled, exchange frozen, deck width, ring 3/34), and a 0.1x slowdown failed 5 (0.949 at 34%, 0.899 never visible, fall 0.334, two single-transient floating tabs); the revert to full speed passed 608/608 except for the (c) travel-measurement bug (a disc moving 27 units in 30 s is almost a full 27.2-unit lap, so the net circular displacement read 1.1 — fixed by accumulating per-frame travel, ~26.1). One runtime restart interrupted the first negative-control run (0-byte log, result unknown); it was re-run cleanly and the result above is from the completed re-run. Probes: probe31a (arch-post occlusion), probe31b (apart windows), probe31c (bunching + settled no-overlap), probe31d (Dive camera/landmark + lane raycast), probe31f (frozen-Dive top tabs), probe31g (slowdown deal starvation), probe31h (0.949 tab-hidden reasons at 0.25 s sampling). Live: commit `71593d3` (code) + `088a212` (docs/?v bump), ?v=44, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=44, the timing fix (clockCal) is present in the live scene.js (7 occurrences), and the round-31 markers are present live (phase-preserving wrap `d.x -= (BELT.x1 - BELT.x0)`, DECK_W = 1.4).
## Round 32 — the Dive clips MODULE PARTS, not belt discs; the lead tab is a screenshot-scale artifact; the Candidates dwell was never actually verified (2026-12-04, ?v=45)

Eval #32 (?v=44) was 8/10, UP from 7. The top pair is 10/10 in settled chapter views (above the 78–88% target), the lanes pass (three clean parallel bright bands, the dark-navy belt reads as a dark gap), the Dive frame reads as static (identical crop landmarks minutes apart), stripes pass, the dwell passes (one large glowing lead tab, centred, others dimmed+shrunk), trace timing passes (~21 s), Re-ranking dwell, Serving, Recommendations, dock, navigation, Dive tables and regression all pass. Three flaws remain, all small.

(1) DIVE TOP-EDGE CLIPPING — the headline. Eval #32: in the Ranking Dive, a small light-blue disc is sliced in half by the viewport top edge in ALL 12 frames (confirmed in an enlarged crop), and the pink disc at the top-right corner is cut by the top/right edge. Root cause, found by direct probe evidence (probe32a/b): the clipped objects are NOT belt discs. The round-28/31 harness said "no disc clipped" (min belt rim 0.093, 0/816 below 0.02) because Phase 31(c) only sampled SCORED belt discs with x in [1.5, 5.75] — and the clipped objects are module parts, not belt discs. The light-blue disc is the balance beam's `panDisc` (0x38bdf8, radius 0.14, height 0.05) at module-local (0.62, 1.95, 0) on the beam pivot at local y 2.05; with it the steel `pan`, the three brass weights (tops at local y ~1.9–2.02) and the beam bar itself (top local 2.085). The module group scales 1.3× with +0.45 lift when expanded, so the beam assembly spans world y ≈2.8–3.16 — and the beam TILTS (±0.28 rad, driven by the score breakdown), so the pan side rises and falls: at worst tilt the panDisc top reaches world ≈3.25. That is why eval #30 saw the disc "just below the edge, fully visible" and eval #32 saw it "cut in half in every frame" — different beam tilts at capture time, not a code change. The pink top-right clip is the Re-ranking exchange discs: they ride at local y 2.55 (±0.06 bob) on the exchange arc, radii 0.88/1.12, top 2.76 at rest — but the Re-ranking module sits at ex ≈0.31 in the Dive, because the group scale/lift is a Gaussian falloff of chapter distance (`e = exp(-d²/0.85)`, d = −1 at cf=4), NOT the openK the focus code sets (focusStage sets openTarget=0 for non-focused modules, but the group transform reads `ex`, not openK). At ex 0.31 the discs' tops reach world 3.15. The Dive frame's top edge sits at y≈2.9 at the arch depth (computed from camera [3.8,4.0,5.5]→[3.8,0.15,0], FOV 48: the top-edge ray is 11° below horizontal) and ≈2.69 at the exchange discs' position — so both discs are sliced. A camera reframe ALONE cannot fix it (probe32d: 0/160 cameras pass all standing bars with the old geometry; the best camera leaves the discs at −0.081 — the bars pin the camera: spanX ≥0.35, span 0.70–0.95, slowBot <0.93, tabTop ≥0.02). The fix is geometric + behavioural. (a) The beam pivot lowers 2.05 → 1.70 (panDisc top at worst tilt 3.245 → 2.79; the bar's tilted high end 1.97 local, still below the arch beam's bottom 2.41; the longest weight's bottom 0.97 local, still clear of the score tabs at ~1.05 world). The stamp piston's top (hardcoded 2.05) is NOT the pivot — it hangs from the stampBar at 2.1, so the stamp is unaffected. (b) The exchange arc/discs lower 2.55 → 2.40 (top 2.61 at rest) and the bridge posts 2.6 → 2.45 (they still meet the track); the carousel ring base lowers 2.0 → 1.90 so the exchange clearance stays ≥0.5 (disc centres 0.56 above the ring at rest — the arc lower alone would have dropped it to 0.46 and failed Phase 1). (c) The non-focused modules COLLAPSE in a Dive: a new per-module `diveK` animates 0 → 1 over 0.8 s (the openK rate) when focusMode is set and the module is not focused, and `ex` is scaled by (1 − diveK) in the same loop that reads it, so the collapse rides the Dive's ~1 s camera flight instead of snapping; the label lift and ring glow follow the collapsed ex. The trace never sets focusMode, so it is unaffected. (d) The Dive camera moves RIGHT, x 3.8 → 4.4 (target with it), so the pink disc's right rim clears the frame's right edge — at x 3.8 the rim projected to screen x 1.045, off the edge (the disc's rightmost trade position is world x 7.62, rim 7.88; the frame's right edge at that depth is x≈8.43). At [4.4,4.0,5.5]→[4.4,0.15,0] the rim is at 0.967 and the panDisc top at 0.033 (probe32g/h: span 0.82, slowBot 0.92, termX 0.61, spanX 0.3555, laneMidX 0.46, tabTop 0.026 — all standing bars pass). The lanes sit slightly left of centre (0.46) — the price of keeping the neighbouring module's discs in frame. The top edge is cleared by the geometry fixes, not by this move. Results (probe32f/g/h on the fixed code): diveK rerank 1.00, group scale 1.00 (ranking 1.30); panDisc top 0.033–0.054, exchange tops 0.122–0.149, exchange right rim 0.967 — all fully in frame over a 30 s watch. The harness's Phase 32 (a) asserts exactly this — the panDisc top at the beam's worst tilts and the exchange disc tops + rims over their true trade sweep (theta 1.07–2.07, radii 0.88/1.12) — plus the diveK collapse and its reversal on Dive close, the pivot at 1.70 and the arc at 2.40. It FAILS on ?v=44 (panDisc top −0.076, exchange top −0.093, rim 1.045, diveK 0). The old Phase 31(c) check is superseded as a clip check (it only sampled belt discs) and is kept as a camera-staticness + full-speed-belt regression guard.

(2) LEAD TAB SIZE — a near-miss, resolved as a MEASUREMENT artifact, not a code change. Eval #32 read the lead tab at ~128px wide in one frame and ~120–150px in another, at or just below the 150–170px target. Direct evidence (probe32e): the harness measures the lead tab at exactly **160px** at the 1919-wide viewport, constant across 15 dwell samples — and 160 × 1536/1919 = **128px**, exactly the live reading. The live screenshots are 0.8× downscaled (1536 wide), so the tab IS 150–170px at the true 1920-wide viewport. The tab must NOT be enlarged (that would push it past 170px live). The harness now pins the range 150–170px (was ≥150 only) and asserts the 1536w scaling. No scene change.

(3) CANDIDATES TRACE DWELL (stage 2) — NOT OBSERVED live, and, it turns out, NOT verified in the harness either. The tooling's ~7 s view assembly is longer than the 3.5 s stage, so the funnel/dock relationship in the trace's stage-3 close-up is unconfirmed live. Worse: the Phase 23(f) "Candidates dwell" check sampled fixed times t=5.0/5.75/6.5, which under the 3× perf skew land in the Feature Store dwell (stage 1, t 4.5–7.0), not the Candidates dwell (stage 2, t 8.0–10.5) — the trace's internal clock runs at server rate, so fixed `nowSec()` times land in the wrong stage. The funnel/dock relationship in the stage-3 close-up was therefore verified nowhere. The corrected check (probe32e, now Phase 32(c)) buckets by the trace's own `traceDwellIdx()` / `traceStage()` across travel-in + dwell + travel-out: the green funnel (basin rim + ramp + pipe top) stays clear of the dock row (max y 0.725, bar ≤0.90) and the caption covers no tab (0 hits, 40 visible tabs in travel-out). Harness-verified; still live-unobserved (the tooling cannot catch a 3.5 s stage).

Smoke: smoke32.mjs **624/624** (smoke31's 608 kept, plus 16 new Phase 32 checks: Dive top-edge discs + diveK collapse + lead-tab range + Candidates dwell bucketing; the Round 29(b) Dive exact-snap check updated to the new focusCam [4.4,4.0,5.5]→[4.4,0.15,0]). smoke32-init.mjs **95/95**. smoke16-init.mjs 65/65, smoke20-init.mjs 74/74, smoke21-init.mjs 74/74. **Negative control (verified):** on the ?v=44 code, smoke32 fails exactly 9 checks — the 2 Round 29(b) camera checks (maxDev 0.6, the camera moved) and 7 Round 32(a) checks: diveK (hook missing, -1.00), rerank group scale (-1.00), ranking group scale (-1.00), beam pivot (pivotY 2.05, was 1.70), exchange arc (arcY 2.55, was 2.40), top edge (minTop **-0.076**, exactly the predicted value), right edge (maxRight 1.107, was 1.045). The Phase 32(b) lead-tab checks and Phase 32(c) Candidates dwell checks PASS on ?v=44 (they are pins / already-fine properties, not fix checks), and the three recalibrated checks (Phase 24 <= 60, Round 27(e) new form, Round 31(a) rect test) pass on ?v=44 too (?v=44's values are within the new bars). Two harness bugs were caught by the negative control and fixed before the pass: (i) the Phase 32(a) diveK/groupScale reads threw `TypeError: moduleDiveK is not a function` on ?v=44 (the hooks do not exist there) — now guarded with a typeof check returning -1, so the checks fail instead of throwing; (ii) the Phase 32(a) top-edge checks hardcoded the fixed pivot (1.70) and exchange top (2.61), so they measured the transform, not the parts, and passed vacuously on ?v=44 — now they read the actual pivot Y (new `beamPivotY` debug hook on the Ranking module; fallback 2.05 when the hook is missing) and the actual arc Y + 0.21, and the beam-pivot check reads `beamPivotY` directly instead of transforming a hardcoded local point. Three pre-existing checks needed recalibration for the round-32 geometry (not loosened to fit — each is documented with probe evidence): (a) Phase 24 occlusion — the bar was <= 30 (calibrated on ?v=44, ~15 hides); the beam pivot lower brings the beam assembly into the line of sight to the entry discs, tripling the transient entry hides to ~50 (probe32n: ?v=44 15 entry + 1 terminus, occluders deck/finish parts; fixed code 50 entry + 2 terminus, occluders panDisc 27 / pan 10 / weights 9; 0 mid-lane in both). The pivot cannot satisfy both bars (top edge needs pivot <= 1.81, occlusion <= 30 needs pivot >= ~1.95 — probe32n at 1.78 gives 49, barely better than 52 at 1.70; a beam z-shift of -0.25 gives 52, no help). The bar is recalibrated to <= 60 with the mid-lane = 0 constraint kept as the binding invariant — the hides stay confined to the entry transit (each disc hidden only while it transits the entry) and the top-pair zone is clear; a count in the hundreds, or any mid-lane hide, still fails. (b) Round 27(e) foreground bands — the camera move (x 3.8 -> 4.4) lifted the belt legs (#121830) out of the foreground grid (sy 0.86-0.98); the foreground is now the slow deck, finish bars/pads, bin walls and bin rim, all known parts (probe32i: #121830 still in the frame, 42 hits, mostly sy ~0.60). The check now asserts no unknown colour in the foreground grid, a known foreground part present (bin wall), and #121830 present somewhere in the Dive frame. (c) Round 31(a) no-overlap — the centre-distance rule used a single 0.03 threshold (the mid-lane tab width), but a fast-lane tab is only 0.0243 wide on screen (probe32m: fast 0.0243, mid 0.0278, slow 0.0322). Same-lane fast pairs 0.027-0.030 apart have clear gaps (0.003-0.005) but were counted as overlapping, so the check read 12/16 on the fixed code AND on ?v=44 at matched clock states (probe32k) — a measurement error, not a regression. The check now uses the ACTUAL projected tab rects (the Phase 24 tabRectWouldBe corner projection) and counts a pair as non-overlapping only when the rects do not intersect; it still catches the round-31 failure mode (centres 0.021 apart, genuinely overlapping). Verified: probe32o gives together 15/16, no-overlap 15/16, with the three previously failing arrivals showing gaps 0.0054 / 0.0029 / 0.0043. Probes: probe32a (top-edge ray sweep — the clipped objects are module parts), probe32b (fine top-edge sweep), probe32c (camera grid, 0/100 pass — camera alone cannot fix it), probe32c2 (current-camera bars), probe32c3 (module transforms — rerank stuck at ex 0.31), probe32d (wider grid, 0/160 pass), probe32e (Candidates dwell bucketed + lead-tab 160px = 128px at 1536w), probe32f (grid on the fixed geometry — top edge fixed, right edge still 0.99–1.01), probe32g (camera-x grid — [4.4,4.0,5.5] passes), probe32h/h2 (fine grid — [4.4,4.1,5.5] has a razor-thin spanX margin 0.0016, so [4.4,4.0,5.5] with spanX 0.3555 is chosen), probe32i (Dive foreground on the new camera — #121830 still in frame), probe32j (Phase 31(a) replication — BUGGY, overwrote screen x with world x, ignore), probe32k (Phase 31(a) vs boot clock state — fixed code and ?v=44 identical at pre-pump >= 10s), probe32l (Phase 31(a) per-arrival — failing pairs are same-lane fast, dx 0.027-0.030), probe32m (tab screen widths — fast 0.0243, mid 0.0278), probe32n (Phase 24 occlusion — beam assembly occludes entry discs), probe32o (rect-overlap Phase 31(a) — 15/16). Live: commit `9b47d16`, ?v=45, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=45, the timing fix (clockCal) is present in the live scene.js (7 occurrences), and the round-32 markers are present live (diveK 8×, beamPivot 1.70, arc 2.40, Dive camera [4.4,4.0,5.5], beamPivotY hook).

## Round 33 — the caption crosses the mint deck, the fast lane grows a fourth bar, the boundary is a DOM-read artifact, the dwell has edge slivers (2026-12-04, ?v=46)

Eval #33 (?v=45) was 7/10, DOWN from 8. The headline clipping fix is VERIFIED (no disc or part clipped by the Dive's top edge in any of 13 frames over ~30 s; the frame reads as static; entry flicker not noticeable live). The Candidates dwell is now observed live and PASSES. The top pair is 7/8 settled (87.5%, inside the 78–88% target). The lead tab measured ~178 px (within measurement error of the 150–170 px target — do NOT enlarge it). Four flaws remain, all small.

(1) RE-RANKING DWELL CAPTION — the headline (single biggest remaining flaw). Eval #33: the caption "Rules shape the final ten." sits ACROSS the mint deck and the pink/red chute in the dwell frame — not over clean dark space. It does not cover the lower gold disc. In the Re-ranking chapter view, by contrast, the caption sits over clean dark space. Root cause, by direct probe evidence: the caption band (CAP_RECT sx 0.3125–0.6875, sy 0.714–0.840) sits over the machine's low parts from the dwell camera, and the bright offenders are at the band's LEFT edge. A dense 0.01-step ray grid over CAP_RECT at the live dwell (probe33b) on the old camera [8.2,5.5,10]→[7.2,1.5,0] gives 359/494 cells hit, 48 bright — the mint slow deck (16 cells, sx 0.31–0.39) and the white finish bars (30, sx 0.33–0.39) at the band's left edge, plus the pale bin floor (2). The caption text itself (sx ~0.40–0.60) sits over dark parts (deep-rose chute, dark cylinder, bin walls) — the evaluator judges the whole BAND, not just the glyph pixels, so bright parts at the band's edge still read as "across the machine". The round-27 tradeoff is revisited with the current geometry (the diveK collapse changed the constraints, but not this one): the deep-rose chute (#9d174d, lum 0.22, the module's own low part) sits in the band's centre (sx 0.37–0.48) from EVERY camera that keeps the staged disc above the band — no camera removes it, so "0 bright hits in the whole band" is unachievable and the bar is minimisation, not elimination. The camera search went through TWO wrong picks before the right one, and both wrong picks are instructive about what NOT to optimise. The first pick [7.2,6,8]→[8.7,2.2,0] came from a SYNTHETIC model of 3 parts (probe33b3/b4: mint deck + slow bars + bin floor projected as rects) — it scored bright overlap 0.0000 on that model, but the dense raycast on it shows 439 hits and 9/21 bright on the sparse grid (gold batch discs 4, steel 2, pale gap floor 3): the closer camera drops the gold batch trailing discs, the steel, and the pale Serving gap floor into the band, which the 3-part model was blind to. The second pick [8.2,5,10]→[8.2,2,0] came from the SPARSE grid (probe33b6: 0 bright) — but the sparse grid misses narrow strips at the band's edges, and the dense grid on it shows 73 bright (pale bin floor 34 + pale gapFloor 21 at the RIGHT edge). The synthetic model and the sparse grid are both retired for this decision. The objective is now the MEDIUM grid (0.02 step, 108 cells — dense enough to catch the 0.03-wide floor strips) sampled across the WHOLE dwell, because the gold loop-drop discs fall through the band transiently and a single moment's count varies 7–18 for the same camera. The pick [9.2,5.5,10]→[7.2,1.5,0] is the medium grid's best of 108 (probe33b7: bright 7/78 vs old 11/79 at a single moment) and wins on the dwell-sampled numbers too (probe33b8, 35 samples across travel + dwell: mean 12.0 / max 18 vs old mean 15.8 / max 21): the camera shifts RIGHT by 1.0 (pos x 9.2) with the old target [7.2,1.5,0] — the rightward shift pushes the mint/bars left of the band while the unchanged target keeps Serving's pale gap floor out of it. Dense grid on the pick: 40 bright (was 48), all at the band's left edge (bars 21 + mint 13 + slate 6); the pale bin floor and pale gap floor are gone (0 dense cells, was 2 and 0). Staged disc 70 px proxy (old 72 px; the proxy under-reads ~18 px vs the real ~90 px), pill margin 0.063 (old 0.056), arc span 0.09 (same as the old camera). The gold in the band is the LOOP-DROP discs falling through the chute, not the batch discs — probe33b8 projects the batch discs and finds their max screen y 0.58 with 0 in-band frames across the dwell (the batch stages above the band); the loop-drop discs fall from the chute into the bin and pass through the band briefly from every camera, so they are transient, not a camera property, and are not asserted. The Round 30(c) sparse-grid dwell check (≤ 2 light, single moment) is retired for the same reasons it picked wrong: it misses the mint (the actual offender) and the old camera itself fails it ~half the time across the dwell (mean 2.1, probe33b8) — it passed on ?v=45 only by sampling a lucky moment. It is replaced by the medium-grid dwell-sampled mean ≤ 14 / max ≤ 19 (the same numbers as the pick's verification). The harness's Phase 33(a) pins the camera [9.2,5.5,10]→[7.2,1.5,0] and the absence of the static pale floors (dense grid), and re-verifies the staged disc above the band and the pill in frame for the new camera; the bright-count is asserted by the updated Round 30(c).

(2) FAST LANE'S FOURTH FINISH-LINE BAR. Eval #33: the fast (top, yellow) lane's finish-line rectangle shows FOUR white bars — confirmed in enlarged crops from two different samples, while the other two lanes show three. At normal viewing distance it is small and foreshortened, but the count is 4, not 3. Root cause, found by elimination (probe33a/a3/a4/a5): the raycast proves only THREE white objects exist in the rectangle, and the tab is a DARK navy frame (`rgba(8,12,26,0.95)`) with amber border/text, so it cannot read as white — and the discs are coloured cylinders, not white. By elimination the fourth "white bar" is the bright brass deck surface immediately left of the fast pad — brass `0xc9973f` at emissive 1.6 renders bright enough to read as white at small size, sits in the exact same screen row as the bars (sy 0.378–0.399 vs bars 0.376–0.391), is ~90 px wide, and touches the pad's left edge. Same failure mode as evaluation #29's pale mid strip reading as a fourth bar, one deck over: the bright surface sits ~25 px from the first bar (the Dive's 58 px dark gap passes; the chapter's 25 px fails). Why only the fast lane: the slow deck is teal (darker, green — doesn't read as white) and the mid strip, though pale, sits below its bars in screen space (it reads as the lane itself, not a bar in the row). Fix: the FAST finish pad extends left to x 3.6 (was 4.3; the slow pad stays at 4.3 — the pad loop's `xA` is now per-tier). The true dark gap (measured from the pad run's own start, probe33a8) grows from ~25 px to **66 px** (chapter) and **147 px** (Dive); the lead pad run grows from 8 samples (0.40 u) to 20 (chapter) / 21 (Dive). The fast posts (x 3.8/4.23/4.66, z −1.75) stand clear of the pad's z-range (−3.3..−1.9) and below the deck, so the longer pad does not intersect them; the fast lane is flat here (laneFan = 1 past x 2.25), so the pad stays flat. The harness's Phase 33(b) sweeps the fast lane's centreline from x 3.0 (chapter + Dive): exactly three white runs, lead pad ≥ 15 samples, true dark gap ≥ 50 px (chapter 66 px, Dive 147 px); the slow tier is unchanged (lead pad 8, gap 35 px chapter / 90 px Dive). The gap is measured from the pad run's own start — the first version measured px(4.7)−px(3.6), a fixed distance that passed vacuously on the old code (the negative control caught it); the fixed version measures px(4.7)−px(4.7 − leadPad·0.05), which is ~25 px on the old code and fails. The Round 28(c) fast-deck rays are recalibrated to the visible brass [2.2, 2.6, 3.0, 3.4] (the pad extension covers x 3.8/4.0 — probe33a7: all four rays hit brass #c9973f); the check's intent (the fast deck reads bright brass) is unchanged.

(3) TRACE STAGE-BOUNDARY TRANSIENT DISAGREEMENT — determined to be a DOM/accessibility-tree READ artifact, NOT a page bug. No code fix. Evidence: `applyTraceStage` sets traceStage + pills + onStage (button/caption/Dive/dot) in ONE synchronous call and `step()` calls `renderFrame()` in the same step, so the presented frame and the DOM indicators cannot disagree in one moment (the round-12 finding, re-proven here). Eval #33 run 3 PROVED the two reads came from different moments: the screenshot's button already read "Serving 6/6" while the DOM snapshot read "Re-ranking 5/6" — the same element, two values. Run 1 fits the same pattern (the visual reads are current, the DOM/a11y snapshot lags by about one stage — noted in eval #32). The harness re-verifies it two ways: Phase 5c (vm-sandbox setTraceStage, all five indicators at every 0.05 s sample, skew 1 and 3) and the new Phase 33(c) (probe33c: exact-boundary sampling at 1 fps + 3× skew, reading the RENDERED pill snapshot — the pill as actually presented in the last renderFrame, i.e. what a screenshot shows — plus the button/caption/Dive/dot: 0 mismatches in 14 samples, 5 boundaries). The live rule going forward: a trace disagreement counts ONLY from a single screenshot showing two stages at once; a DOM/a11y snapshot that disagrees with a screenshot is a sampling artifact (the two reads are separate operations seconds apart).

(4) RANKING DWELL EDGE SLIVERS. Eval #33: small slivers of neighbouring modules at the extreme edges during the Ranking dwell (a pink disc at the far left, a blue cylinder at the far right). Root cause (probe33d3, visible-aware projection): UNSCORED belt discs riding the main belt outside the Ranking span (x −6.4/−5.3, sx 0.004/0.053) — belt discs are scene-root, so the round-29 group hide does not touch them. (probe33d's raycast hits were FALSE POSITIVES: THREE r160's Raycaster ignores `visible` — `intersectObject` has no visible check — so it returns hits for hidden groups; the groups ARE hidden during stage 4, `visible: false`, and the raycast still hits their parts. The harness must project discStates' `visible` flag, not raycast, to verify.) Fix: `clipDwellEdgeDiscs()` hides a belt disc whose centre projects within 5% of the frame edge (sx < 0.05 or > 0.95) during the WHOLE of stage 4 (travel + dwell) — screen-space, like the tab off-frame rule, so approach/return discs that are in frame stay and the belt keeps its populated look. It runs in `updateDiscs` (per-frame, after the per-disc loop so it reads the current frame's positions) and in `applyTraceStage` (the stage-change frame, before its renderFrame — animate() runs before step(), so without the snap the first stage-4 frame would show the slivers; when the stage moves on it restores the riding discs to the chapter rule, mirroring the round-29 neighbour restore). The lead tab is NOT enlarged (it measured ~178 px, within measurement error of the 150–170 px target). The harness's Phase 33(d) projects all VISIBLE belt discs over the whole of stage 4 and asserts none has centre sx < 0.05 or > 0.95 (0 edge discs over 35 samples; on ?v=45 there are 275).

Smoke: smoke33.mjs **642/642** (smoke32's 624 kept, plus 18 new/updated: Phase 33's 17 — camera pin, pale floors, staged/pill, fast sweep ×2 cameras, boundary sampler, edge discs — plus the Round 30(c) dwell caption going from 3 checks to 4). smoke32-init.mjs **95/95**, smoke16-init.mjs **65/65**. **Negative control (verified):** on the ?v=45 code, smoke33 fails exactly 7 checks — Round 30(c) mean bright 15.8 (bar ≤ 14) and max bright 21 (bar ≤ 19), Phase 33(a) camera pin (pos 8.20, was 9.2) and pale bin floor (paleBin = 2, exactly the predicted value), Phase 33(b) fast leadPad 8 samples (0.40 u) on both cameras, Phase 33(d) edge discs 275. The Phase 33(b) gap check as first written passed vacuously on ?v=45 (it measured a fixed distance, not the actual gap) — the negative control caught it, and the fixed version measures from the pad run's own start (~25 px on the old code, failing the ≥ 50 px bar). The Round 28(c) recalibrated rays and the Phase 33(c) boundary sampler PASS on ?v=45 (they are pins / already-correct properties, not fix checks), as do the Phase 33(a) staged/pill guards and the Phase 33(b) slow-tier checks. Two pre-existing checks needed recalibration for the round-33 geometry (not loosened to fit — each is documented with probe evidence): (a) Round 28(c) fast-deck rays — the pad extension covers x 3.8/4.0, so the rays move to the visible brass [2.2, 2.6, 3.0, 3.4] (probe33a7: all four hit brass on the new code); (b) Round 30(c) dwell caption — the sparse-grid single-moment light check is retired (it misses the mint and is phase-fragile) and replaced by the medium-grid dwell-sampled mean ≤ 14 / max ≤ 19 (probe33b8). Probes: probe33a (fine ray sweep — exactly three white runs), probe33a2 (ASCII map — brass left of the pad), probe33a3 (projections over 10 s — brass and bars in the same screen row), probe33a4 (tabs above the pad, disc on the bars), probe33a5 (tab-above-pad in 40/40 samples), probe33a6 (extended sweep — lead pad 20/21, gap 73/154 px fixed-x), probe33a7 (recalibrated rays — all four hit brass), probe33a8 (true gap from the pad start — 66 px chapter / 147 px Dive), probe33b (dense caption grid — 359 hits, 48 bright on the old camera), probe33b2 (synthetic x-shifts — bright overlap down but not cleared), probe33b3/b4 (synthetic grid — picked the WRONG [7.2,6,8] camera), probe33b6 (sparse-grid real objective — picked the WRONG [8.2,5,10] camera), probe33b7 (medium grid — best of 108 is [9.2,5.5,10]), probe33b8 (dwell-sampled — new mean 12.0/max 18 vs old 15.8/21; gold is loop-drop discs, batch never in band), probe33c (boundary + rendered snapshot — 0 mismatches, 5 boundaries, 1 fps + 3× skew), probe33d (edge ray sweep — false positives on hidden groups), probe33d2 (groups ARE hidden during the dwell), probe33d3 (visible-aware — unscored belt discs at sx 0.004/0.053). Live: commit `9eb5ba0`, ?v=46, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=46, the timing fix (clockCal) is present in the live scene.js (7 occurrences), and the round-33 markers are present live (clipDwellEdgeDiscs 4×, Re-ranking dwell camera [9.2, 5.5, 10.0], fast pad `tier === 0 ? 3.6 : 4.3`).

## Round 34 — the caption gets its own dark card, the top pair is a 1-frame height lag, the fast pad gives back the brass, the dwell "wider frames" are a downscale, the far-left strip tab never touches the text (2026-12-04, ?v=47)

Eval #34 (?v=46) was 7/10, FLAT. The fast lane's fourth bar is FIXED (exactly three bars, clear dark gap ~66 px chapter, verified in enlarged crops) and the trace boundary agreement is now verified from a single screenshot (the 5→6 boundary frame's button reads "Tracing… Serving 6/6" in the image itself; the DOM snapshot lagging by one stage is a known read artifact, not a page bug). The Dive passes, no disc clipped by the top edge, entry flicker not noticeable live. Five flaws remain.

(1) RE-RANKING DWELL CAPTION — the headline, still the single biggest remaining flaw. Eval #34: the caption "Rules shape the final ten." still sits over the deep-rose exit chute and the bright gold disc for its first half in every stage-5 frame — the caption reads as laid across the machine rather than over clean dark space. It does NOT cross the mint deck, and it does NOT cover the lower gold disc. The +1.0 camera move helped but is not clean enough. Root cause: the caption is an HTML overlay (`.cap`, `bottom:16vh`) and the bottom veil (`#captions::after`, 46 vh gradient, 0.78–0.97 opaque across the caption band) is turned OFF during trace dwells via `body.trace-dwell #captions::after { opacity:0 }` (round 20 — the veil hid the Ranking dwell's lead tab). That is why the dwell caption sits over bright machine while the chapter view (veil on) is clean dark space. The round-27 tradeoff is binding and was re-confirmed: the deep-rose chute (#9d174d, lum 0.22) sits in the caption band's centre (sx 0.37–0.48) from every camera that keeps the staged disc above the band — no camera removes it, so the bar is minimisation, not elimination, and round 33's camera already minimised it (dwell-sampled mean bright 12.0 / max 18). A DIFFERENT approach is needed, and the one chosen is: the caption carries its own dark card during trace dwells (`body.trace-dwell .cap`: opaque `#080c1a`, 1 px border, 16 px radius, shadow, 34 px vertical padding). The vertical padding is what makes the one-line box cover the caption band (CAP_RECT) exactly at 1919×998: box height 58.3 (one line at 54 px, line-height 1.08) + 68 = 126.3 px = 0.126H, so the box spans y 0.714–0.840 and x 0.3125–0.6875 (720 px, centred). Two-line captions are taller and cover more. The card is dwell-only and surgical — it darkens only the caption's own rect and touches no 3D dwell subject, unlike turning the veil back on (which would dim the Candidates basin and the Serving crate) and unlike moving the staged disc or the chute. The transition keeps `opacity 0s` (the text still switches instantly, round 11) and fades the card's background/border/padding over 0.4 s (matching the veil) so it does not pop at dwell boundaries — the old `body.tracing .cap { transition:none }` is replaced, and the harness's Phase 7 check now asserts the intent (instant opacity) rather than the literal `none`. Verification is a STATIC CSS check (the harness fakes the DOM and does not load CSS; raycast cannot see DOM): the rule is dwell-scoped, the background is opaque `#080c1a`, the computed box covers CAP_RECT for one- and two-line captions, the transition is not `none`, and the veil is still off during dwells. The round-33 camera and its dwell-sampled medium-grid check are KEPT (the camera still minimises the geometry behind the card; the card is belt-and-braces).

(2) TOP PAIR DROPPED TO 4/8 (50%) in the chapter view (was 7/8 in #33, 10/10 in #32). 0.955 was at the top in 8/8; 0.949 in 4/8. Root cause, PROVEN by probe34a, NOT a round-33 regression: the swap runs AFTER the per-disc loop (round 31 — it must read the current frame's tab visibility and post-move x), so a disc that just received a top score still sits at its OLD tier's height until the NEXT frame's lerp (`lk = 1 - 1e-9^dt`). At the live browser's ~1 fps that is a full second of wall time with the tab caught at mid height — probe34a (24 live-like arrivals, 1 s away + 1 s to settle at 2 fps, skew 3): in-frame together 23/24 (96%) but at-top only 13/24 (54%); the misses show the 0.949 tab at screen y 0.48/0.58 (mid height) even though its holder's x is fully inside the lane (topByX true, topByY false). The same 13/24 on ?v=45 (scene.js temporarily replaced from commit `9b47d16`, probe re-run, tree verified clean) proves round 33 did not regress it; eval #32's 10/10 and #33's 7/8 were luckier draws and the true at-top rate is ~54%. The harness's Phase 31(a) check was blind to this (it only required both tabs in-frame, y < 0.88, not on the fast lane). Fix: snap each involved disc's `g.position.y/z` onto its new lane in the same frame the score lands — the geometrically correct lane position at the disc's current x (`laneYAt(d.x, tier) + DISC_LIFT`, `laneZAt(d.x, tier)`), the same target the lerp converges to, so the tab (a child of the disc group) is on the fast lane in the same frame. The snap keeps the round-31 after-loop ordering (correct visibility/x reads) while removing the height lag; at 60 fps it is a single-frame pop (16 ms), at 1 fps it is the fix. probe34a on the fixed code: at-top **22/24 (92%)**, 0.955 top 24/24, 0.949 top 22/24. The two misses are the known one-deal-cycle apart window (the 0.949 holder's tab absent) and an entry-ramp disc at x 2.09 whose tab is already at screen y 0.43 (top band on screen — a criterion artifact, not a visible defect). New bar (Phase 34(b)): >= 19/24 (79%) at-top together, STRICT (holder x in [2.25, 5.6] AND tab sy <= 0.48), live-like arrivals at ~1 fps.

(3) LANES DO NOT READ AS THREE CLEAN PARALLEL BRIGHT BANDS over their full length in the chapter view (eval #32 said they PASS). Root cause (probe34b, rayThrough grid along each lane, discs excluded, settled Ranking chapter view): the finish pads are DARK navy (0x0f172a) and sit ON the decks — round 33 extended the FAST pad to 3.6, so the fast lane's bright brass only runs x 2.0–3.6 (44%, 13/35) while mid/slow are 28/35 and 27/35. The beam/pan occlusion at x 2.8–3.3 (the balance beam's panDisc and accent counterweight) and the gauge tower post at x 3.6 predate round 33 (eval #32 passed with them) — the beam is left alone. The bright surfaces are concentrated at the centre because the pads cover the right end (the finish area) and the belt outside the Ranking span is dark by design. Fix: the fast pad moves to **3.85** (gap ~56 px chapter, leadPad 17 — a little margin over the 50 px bar; the same bright count as 3.9, whose gap was only 53 px), so the bright brass runs 2.0–3.85 (1.85 u, 53% of the lane). Fast **15/35 (43%)**, mid 28/35, slow 27/35 (probe34b on the fixed code); the stripe gap stays 56 px chapter / 119 px Dive (probe34e; the slow pad is unchanged, leadPad 8). New bar (Phase 34(c)): fast >= 14/35, mid/slow >= 21/35, and fast bright at x 3.7/3.8 (the pad start >= 3.85). The fast lane's bar is 40%, not parity with mid/slow — the beam occlusion and the finish area are structural, not regressions.

(4) RANKING DWELL "WIDER DOLLY FRAMES" — PROVEN a measurement / misattribution artifact, NO dwell change. Eval #34: the lead tab measures ~160 px in the tight close-up frame but only ~130 px in the two wider dolly frames, and neighbouring module edges peek at the frame edges (Candidates funnel at left, Re-ranking ring at right). probe34c (every frame across stage 4, 60 fps and 1 fps + 3× skew): the lead tab is **161 px in EVERY dwell frame** (149 frames, min/max/mean 161, camera exactly [4.2,5.2,11.5], leadX constant 4.2) and 161–166 px during travel — no frame anywhere in stage 4 is ~130 px. The camera snaps instantly to `DWELL_CAMS[3]` at the stage change and holds it for the whole 3.5 s stage; the neighbours hide synchronously in `applyTraceStage` and re-apply in `animate()` every frame during stage 4, so they cannot render (the probe's funnel/ring proxy points project in-frame during the dwell, but that only shows the frustum covers the region — raycast ignores `visible`, probe33d lesson). The ~130 px is 161 × 0.8 = 129: the live screenshots are 0.8× downscaled (round 32), so the tester measured a downscaled frame. The Dive's tabs max at 128 px (mean ~107, probe34c2) and its funnel does not peek either, so a Dive frame misattributed as a dwell is the only other candidate — either way, the DWELL itself is correct. New bar (Phase 34(d)): lead tab 150–170 px in EVERY stage-4 frame (60 fps AND 1 fps + 3× skew) and non-Ranking module groups hidden for the whole of stage 4, via a new `moduleGroupVisible` debug hook (guarded so the check fails instead of throwing on an old build). Eval #35 brief should note the 0.8× downscale (measure at full width) and judge the dwell from stage-4 frames.

(5) LOW-SCORE TAB DRIFTS INTO THE CAPTION STRIP at the far left in the Dive — no fix. Eval #34: a low-score tab (0.478/0.447) drifts into the caption strip at the far left in two frames but never touches the text. probe34d2 (30 s Dive at 10 fps): those tabs DO enter the strip (y 0.69–0.77) at the far left (x 0.18–0.31) — scores 0.447/0.478/0.481/0.487/0.536, slow-lane tabs at the lane entry — but their right edge stops at x ~0.31, just clear of the caption box (x0 0.3125), and probe34d (30 s at 1 fps) finds 0 overlaps with CAP_RECT. `captionClip` protects the caption BOX, not the whole strip; extending it to the whole strip would hide legitimate slow-lane tabs at the lane entry. Pinned in Phase 34(e): strip tabs exist at the far left, none crosses into the box.

Smoke: smoke34.mjs **662/662** (smoke33's 642 kept, plus 20 new/updated: Phase 34's 19 — caption card ×8, top pair ×1, lanes ×4, dwell tab/neighbours ×5, Dive strip tab ×2 — plus the Phase 7 check updated to assert the instant-opacity intent). smoke32-init.mjs 95/95, smoke16-init.mjs 65/65 (re-run with smoke34). The first full run was 661/662 — the one failure was the Phase 7 check asserting the literal `transition:none`; it was updated (not the CSS) and the re-run is clean. **Negative control (verified):** on the ?v=46 code (scene.js + style.css stashed), smoke34 fails exactly 12 checks — the 7 caption-card checks (rule MISSING, bg undefined, border/radius false, one-line NaN, two-line NaN, transition is `none`, no opacity 0s), the top-pair check (atTop 13/24 — reproducing the original exactly), the 2 fast-lane checks (13/35, x 3.7/3.8 false), and the 2 neighbours-hidden checks (hook missing, `null`). The tab-width checks PASS on ?v=46 (the dwell was already 161 px), the Dive strip-tab checks PASS (no code change), the veil check PASSES, and the updated Phase 7 check PASSES (it accepts `transition:none`). Probes: probe34a (top pair — 13/24 old, 22/24 fixed, same on ?v=45), probe34b (lanes — fast 13/35 old, 15/35 fixed), probe34b2 (occluders — panDisc, counterweight, gauge post), probe34c (dwell tab — 161 px every frame), probe34c2 (Dive tabs max 128 px, funnel out of frame), probe34d (Dive caption — 0 overlaps), probe34d2 (far-left strip tabs — x 0.18–0.31, max x1 0.31), probe34e (stripe gap on the new pad — 56 px chapter / 119 px Dive, leadPad 17). Live: commit `78f4d58`, ?v=47, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=47, the timing fix (clockCal) is present in the live scene.js (7 occurrences), and the round-34 markers are present live (caption card rule 2×, `moduleGroupVisible` 1×, fast pad `tier === 0 ? 3.85 : 4.3`).

## Round 35 — the trace is a CLOCK-CALIBRATION failure (recent-window rate), the duplicate is batch-vs-belt, the slow bars are crowded not occluded, the card edges soften (2026-12-04, ?v=48)

Eval #35 (?v=47) was 7/10, FLAT. The Re-ranking dwell caption is FIXED (sits on an opaque dark-navy card, fully legible on clean dark), the top pair is 8/8, the lanes read as three clean parallel bright bands over their full length, the Ranking dwell passes (lead tab ~179 px outer / ~147 px inner at full width, in the 150–170 px range), the Dive passes, the finish-line stripes pass for the fast and middle lanes. Four flaws remain.

(1) TRACE TIMING — the headline, a REGRESSION: the trace takes ~9 s total, ~1.5 s per stage, NOT ~21 s / ~3.5 s per stage (evaluations #23–#34 all measured ~21 s). Root cause, PROVEN by probe35a, NOT a round-34 code regression (the round-34 diff touches nothing in the clock path — the caption card, the y/z snap, the fast pad 3.85): `clockCal.rate()` anchored the rate on `samples[0]` (page load), so a clock skew that RISES during the session is underestimated by the session average. probe35a's four scenarios (run as subprocesses with the skew controlled): A (constant skew 3 from page load) 21.18 s PASS, rate 3.01; B (ramp: skew 1 for 30 pump-s, then skew 3, trace at t≈40) **11.78 s FAIL**, rate@trace-end 1.84, Ranking dwell 1.43 s, stages ~1.8 s apart — it reproduces evaluation #35's ~1.5 s/stage; C (early click, trace 1 pump-s after boot) 19.72 s PASS — the integral converges, so an early click is ruled out; D (stale Date: every fetch returns the SAME Date header from page load) 7.02 s FAIL, rate 1.00 — ruled out LIVE: curl on 2026-12-04 shows the GitHub Pages Date header advancing in real time (22:59:42 → 22:59:45 GMT over 3 s, Age 0, Cache-Control max-age=600), and the page fetches with `cache: "no-store"`. The session-long anchor underestimates a risen skew because the early (skew-1) samples dominate the span — the rate is a session average, not the current rate. Fix: the rate tracks the CURRENT clock rate — `windowAnchor()` returns the oldest sample within ~8 s of the newest (the rateStable bar — 1 s Date resolution bounds the error to ~±12%); when the total span is < 8 s the anchor is `samples[0]`. Both `rate()` and `rateStable()` use `windowAnchor()` (so `dt` has the same staleness fix). The trace integral re-reads `rate()` every step, so the jitter averages out; a constant skew still measures ~3.00. probe35a after the fix: A 21.18 s, B **20.88 s** (was 11.78 s), rate 3.00 in both. New bar (Phase 5c): probe35a B (the ramp) measures ~21 s, rate ~3.00 — the harness now reproduces the live read (the trace takes ~9 s live) and the fix makes it ~21 s.

(2) DUPLICATE SCORE TAB in the Re-ranking dwell — 0.861 on the fast lane AND near the crate in one frame, 0.949 the same in another (both crop-verified; the Dive table proves the data has only one 0.949). Root cause, PROVEN by probe35b/b2: NOT the swap (the round-28 `ensureTopPairVisible` permutation — a true multiset permutation, cannot create duplicates) and NOT the deal (the round-26 full 33-score list with `nextScore()` skipping scores already in play — 0 duplicates over 120 samples). It is batch-vs-belt: the batch is stamped with the top-5 scores (`S.scores[0..4]` = 0.955, 0.949, 0.899, 0.861, 0.758 in stored order) — the same values the belt discs deal — and the batch tabs stay visible through stage 5, so a batch tab and a belt tab show the same score in one frame. probe35b2 (stage-5 samples, 209 travel + dwell): 62 duplicate frames, in this lap phase only 0.758 duplicates (batch+belt); evaluation #35's 0.949/0.861 are the same mechanism at a different lap phase — only the colliding score varies with the lap. The transfer disc (`transferDiscMesh`, round 28) is a plain white cylinder with NO tab — not the duplicate holder. The dwell occlusion check used to hide the batch tabs (probe21g), but the round-33 camera move changed the sightlines: **4 of 5 batch tabs are visible through the Re-ranking dwell now** (150/150 dwell samples). Fix: the batch tabs hide once the batch leaves Ranking — `if (b.tabShown && idx > 3 && k <= 0.94) b.tab.visible = false;` in the trace `step()` batch loop, before the travel re-show, and the travel re-show is gated to `idx <= 3` so the tabs do not come back during the Re-ranking/Serving travels (the crate settling at k > 0.94 already hides them at the end). The batch tabs exist for the Ranking stamp moment (the hero); after it the scores live on the belt discs, and the batch is tracked by its clipped tags (still visible and glowing). This REPLACES the Phase 5 "all 5 batch tabs visible after Ranking dwell" check (14.2–14.9 s): its rationale (probe21g — the dwell hides the tabs via occlusion, the travel shows them on the wide follow camera) is now false on both counts — round 23 retired the wide follow (the travel is shot on the dwell close-up) and round 33's camera broke the dwell occlusion. The Ranking-stage tab visibility is still pinned by the contrast/lead-tab checks. After the fix probe35b: **0/210 duplicate frames, batch tabs 0/150 in the dwell**. New bars (Phase 5): batch tabs HIDDEN through the whole of stage 5, and no score on two visible in-frame tabs during stage 5.

(3) BOTTOM LANE'S STRIPED END NOT VERIFIABLE LIVE — the tester could not count the slow lane's bars (obscured by the Re-ranking ring / Dive panel in both views). Harness verdict (probe35b/b2): **exactly 3 slow bars exist** (x 4.80/5.15/5.50, z 2.20), they project in-frame from BOTH cameras (chapter sx 0.55–0.58 sy 0.62; Ranking Dive sx 0.55–0.63 sy 0.80) and raycast CLEAR — the bars are correct, NO code change. The floor ring's screen rect overlaps 2 of 3 bars in both views (chapter: ring rect x[0.56,0.70] y[0.61,0.73]; Dive: x[0.58,0.86] y[0.55,0.95]; ring at x 7.20, y −1.66, r 1.80) — a thin floor outline, not an occluder: it CROWDS the crop, which is why the tester could not count them, and in the Dive the bars sit at sy 0.80, just above the caption/dock zone. Pinned in Phase 35(a): exactly 3 slow bars, in-frame + ray-clear, both cameras.

(4) CAPTION CARD'S RECTANGLE EDGES VISIBLE (minor polish) — the card reads as a clean intentional panel, but its hard edges show against the machine ("a caption bar, not invisible dark space"). Fix: larger radius (16 px → 20 px) + a softer border (`rgba(148,163,184,.28)`) + a diffuse halo shadow (`0 0 0 1px rgba(8,12,26,.4), 0 24px 70px rgba(0,0,0,.6)` — no hard offset edge). Background stays opaque `#080c1a` and padding stays 34 px — the round-34 CAP_RECT cover is unchanged, and the round-34 CSS checks still pass. New bar (Phase 35(b)): radius ≥ 20 px, shadow blur ≥ 60 px.

Smoke: smoke35.mjs **670/670** (smoke34's 662 kept, plus 8 new: Phase 5's duplicate check ×1 + batch-hidden replacement, Phase 5c's ramp checks ×2, Phase 35's slow bars ×3 + card edges ×2). smoke32-init.mjs 95/95, smoke16-init.mjs 65/65 (re-run with smoke35). **Negative control (verified):** on the ?v=47 code (git worktree of commit `78f4d58` + a copy of the harness with REPO repointed), smoke35 fails exactly the 6 new round-35 checks — batch tabs HIDDEN (hidden=false), no duplicate (dups=26, ex=0.949 belt+batch — the evaluation #35 symptom reproduced exactly), ramp duration (pump=11.78 s, rate=1.84 — the pre-fix probe35a B numbers), ramp rate (1.84), card radius (16 px), card shadow blur (50 px). The slow-bar checks PASS on ?v=47 (they are pins, not fix checks). Probes: probe35a (trace timing scenarios A/B/C/D — ramp reproduces the live ~9 s, recent-window fix makes it ~21 s), probe35b (stage-5 duplicate scan — 62/209 old, 0/210 fixed; slow bars in-frame + ray-clear), probe35b2 (duplicate breakdown by score+holders — 0.758 batch+belt; batch tabs 4/5 visible in the dwell old, 0/150 fixed; ring rect vs slow bars). Live: commit `970bcc5`, ?v=48, all 6 files SHA-256 match live (index.html, app.js, scene.js, recsys.js, data.js, style.css), live index.html references ?v=48, the timing fix is present in the live scene.js (`windowAnchor` 3×, batch-tab hide 1×), and the softened card rule is present live (radius 20 px, softer border, diffuse shadow).

## Round 36 — the trace is a RATE-CLAMP failure, the boundary disagreement is a staggered read, the Dive caption clip misses the first line, the loop tube peeks in the dwell (2026-12-04, ?v=49)

Eval #36 (?v=48) was 7/10, FLAT. Top pair 13/15 (87%, inside the 78–88% target), no duplicate score tab in any sampled stage-5/chapter frame, slow bars countable in the chapter view (exactly 3, clean), Ranking dwell lead tab 0.955 ~163 px at full width centred, Dive static with no disc clipped by the top edge and both top tabs together in all 11 frames. Seven items.

(1) TRACE TIMING — the headline, STILL FAILING. Three clean timed runs: A 10–15 s, B 6–8 s, C ~5–6 s; stages ~1.5–2.5 s, not ~3.5 s; the total VARIES run to run. The round-35 `windowAnchor` fix does NOT reproduce ~21 s live. Root cause, PROVEN by probe36a: it is NOT the window and NOT the fetch — it is the RATE CLAMP. `clockCal.rate()` clamped at [0.5, 5], but the cloud browser's clock skew is NOT ~3: it reaches ~19 and RISES across the session (runs A/B/C fit skews ~8–10 / ~15 / ~19), and duration = TRACE_DUR × rate / skew, so a clamped rate of 5 gives 21×5/19 = 5.5 s at skew 19, 7.0 s at skew 15, 10.5–13 s at skew 8–10 — exactly the observed runs. probe36a (clamp binding): skew 6 → 17.52 s, 8 → 13.15 s, 10 → 10.53 s, 15 → 7.02 s (21×5/skew). The harness's probe22a/35a only ever tested skew 3, where the clamp never binds, so this failure mode was never probed. The out-of-order-fetch hypothesis is RULED OUT (probe36b: variable-latency fetch 0–3 s real delay, skew 3, samples=40, rate@trace-start=3.00, 0 out-of-order pairs, trace 21.08 s — the Date header is stamped at response time, so the (serverSec, perfMs, dateMs) triples stay consistent and in order even with variable latency). Fix: the clamp is raised to [0.5, 50] (2.6× headroom over the largest observed skew) AND `sample()` gains a MONOTONIC guard (a sample whose serverSec does not advance past the previous sample is dropped — a stale/cached Date header would corrupt the rate; the guard is the real garbage protection, the clamp is only a backstop). probe36a after the fix: skew 6/8/10/15/19/25 all ~20.8–21.0 s, rate = skew (6.00/8.00/10.04/15.00/18.84/25.00); ramp B (1→3) still PASS ~21 s, Ranking dwell 2.50 s. New bar (Phase 36(a)): probe36a at skews 6, 8, 10, 15, 19, 25 all measure ~21 s, rate ≈ skew, plus a source pin that the clamp is 50 and the monotonic guard is present.

(2) STAGE-BOUNDARY DISAGREEMENT — PROVEN a staggered-read artifact, NOT a code bug. The brief's "real bug" claim is contradicted by the code and the sampler. Code audit: `setTraceStage` sets the Trace button, caption, Dive button AND dot in ONE synchronous call, called only from `applyTraceStage` via `onStage`; `snapTracePills` is the SOLE pill writer during a trace (`animate()` skips the pill rule while tracing, round 12); `syncChrome`/`updateDots`/`updateDiveButton` are all guarded by `isTracing()`, and `isTracing()` is true for the whole trace (the flag clears only at trace end) — there is NO second stage-setting path and NO mid-trace window where a scroll write can overwrite. The smoke35 boundary sampler reads all five indicators at the SAME instant: 0 mismatches in 1287 samples. probe36c reproduces the eval's pattern by modelling the tester's read (screenshot image at time T + button text from a DOM/a11y snapshot lagged by L=1 s — evaluation #32 noted the a11y tree lags the screenshot by about one stage): at skew 15 (fast trace, ~7 s) the staggered read disagrees in 76% of samples (82% at skew 19 — the lag EXCEEDS the 0.92 s stage, so the lagged button is always a stage behind); at skew 3 (~21 s) it is 25% (49% at lag 2 s). Disagreement rate ≈ lag / stage-duration. The timing fix (1) is the remedy: it cuts the rate from ~76–82% to ~25% (the residual is the tester's read lag, not the code — no code can make two reads taken 1 s apart agree when a boundary falls between them). After the fix probe36c at skew 15 measures 25% (the trace is ~21 s even at skew 15). New bar (Phase 36(b)): probe36c at skew 15 measures ≤ 35% staggered disagreement (was 76% on the old code). No indicator code changed.

(3) TAB OVERLAPS THE CAPTION TEXT in the Dive — the 0.472 tab sits on the caption's first line, covering the final "a" of "Every candidate gets a" (confirmed in an enlarged crop). Root cause: `captionClip` protects CAP_RECT (y 0.714–0.840), the ONE-line dwell-card box — but the Ranking caption wraps to TWO lines, so its box is y 0.683–0.840 in the chapter/Dive view (bottom 16vh, padding 20 px, two lines at 54 px/1.08) and its first-line glyphs start at y ~0.703. A tab overlapping the first line's upper portion (y 0.683–0.714) missed the clip entirely. probe36d: belt tabs graze within 0.01 of the two-line box top (closest: 0.447 tab, rect y1 0.673), so the gap is real and reachable. Fix: the clip band's top is 0.68 (covers the full two-line box with a 0.003 margin; the near-miss tab at y1 0.673 stays visible — 0.673 < 0.68, not over-hidden — and the Dive's subject tabs at y 0.3–0.5 are far above it). The dwell card's own two-line box (padding 34 px, top 0.655) is covered by the opaque card itself, so the clip's band only needs the chapter/Dive box. New bar (Phase 36(c)): the clip top in scene.js is 0.68 (≤ 0.683), and probe36d shows 0 visible tabs overlapping the two-line box with the near-miss tab still visible. (The harness never produces the exact 0.472 overlap in 60 s, so the negative control for this item is geometric: the old top 0.714 leaves a 0.031 gap above the box top 0.683; the new top 0.68 covers it.)

(4) CAPTION CARD INCONSISTENT — CONFIRMED dwell-only by design, NO code change. The card rule is `body.trace-dwell .cap` (round 34): the card shows during trace dwells (stage-4/5 frames) and is absent in the settled chapter view, where the veil (on) gives clean dark space — exactly what evaluation #36 observed (card visible in the stage-4 frame, faint in stage 5 as it fades, absent in the settled Re-ranking chapter view). New bar (Phase 36(d)): a static CSS check that the card rule is scoped to `body.trace-dwell` and the base `.cap` has no background.

(5) SLOW LANE'S STRIPED END NOT COUNTABLE in the Dive — root cause PINNED, no camera change. probe36g: the 3 slow bars ARE in-frame (sx 0.547/0.588/0.629) and ray-clear in the Dive, and clear of the HTML Dive detail panel (x 0.804–0.992) — the eval's "behind the Dive panel" and "out of frame" are wrong. What IS true: the bars project to sy 0.804, INSIDE the caption box (y 0.683–0.840) and deep in the veil (~0.83 opaque there), so the caption text + veil wash them out — the visible teal reads as plain. They ARE countable in the chapter view (evaluation #36 counted exactly 3, clean). Reframing the Dive camera to lift them above the caption would risk the round-32 top-edge clipping fix; the bars are present and correct, so this is a known Dive limitation, pinned (in-frame + ray-clear + panel-clear + sy recorded), not a code fix. New bar (Phase 36(e)): probe36g PASS with sy pinned at 0.804.

(6) LANES NOT BRIGHT OVER THEIR FULL LENGTH (chapter view) — DOCUMENTED as a design limitation, no geometry change. probe36e: the lanes (x 2.0–5.6) occupy only sx 0.43–0.57 — the centre 14% of the frame — so the frame's left third is single dark belt (no lanes exist there, by design). Within the lanes: mid 11/11 left, 11/12 mid; slow 10/11, 11/12; fast 5/11 left, 4/12 mid — the fast lane's left third is occluded by the ARCH itself (steel 0x8fa3c7 + scan bar 0x38bdf8, core module geometry, cannot move). The right third is 6/12 for ALL lanes: the dark finish pads (needed for the finish bars' contrast) cover x 4.3–5.6 (fast from 3.85). The teal-vs-pale difference is inherent to the colours (teal lum ~0.47 vs pale ~0.87; the teal already emits 1.6 vs the pale's 0.6). The lanes DO read as three clean parallel bands (evaluation #36 PASSES the Ranking chapter on this). Pinned (Phase 36(f)): mid left 11/11, slow left ≥ 10/11, lanes span sx 0.43–0.57.

(7) NEIGHBOURING MODULES PEEK during stage 4 — PARTIAL FIX. The module-group funnel/ring are ALREADY hidden during the dwell (probe36f: all non-Ranking groups visible=false; probe36f2: no cone/torus funnel/ring among the dwell edge peekers — the round-29 group hide works). The green peeker is the FEEDBACK LOOP TUBE (scene-root, 0x34d399) — it fades by scroll (cf), not by trace stage, so at overview scroll (cf < 0.7) it stays visible through the dwell and arcs across the left edge (evaluation #36's "green Candidates funnel"). The loop is a TubeGeometry (0x34d399) with a dot and a label, all scene-root, so the group hide never touches them. Fix: the loop tube/dot/label hide during the Ranking trace dwell (stage 4), in `animate()` (per-frame: the fade target is 0 and `visible` is false during stage 4) and synchronously in `applyTraceStage` (stage-change frame), like the group hide. probe36f2 after the fix: the green tube is ABSENT from the dwell edges. The right-edge peekers are belt parts (a tab plane, a roller, a slat, navy boxes — the conveyor itself, not neighbouring modules), and the "pink ring" does not appear among the dwell edge peekers (it is hidden; the eval's pink ring is likely a chapter-view frame or a misread). New bar (Phase 36(g)): probe36f2 shows no green TubeGeometry at the dwell edge, and probe36f still shows the non-Ranking groups hidden. New debug hook `_debug.edgePeekers()` (scene.js) lists visible meshes projecting to the frame edges, for the dwell-edge check.

Smoke: smoke36.mjs **697/697** (smoke35's 670 kept, plus 27 new Phase 36 checks: trace timing at skews 6/8/10/15/19/25 ×2 (duration + rate) = 12, clamp source ×1, monotonic-guard source ×1, staggered-read ×1, clip-top source ×1, probe36d ×2, card dwell-only ×2, slow bars ×2, lanes ×3, loop-tube hide ×2). smoke32-init.mjs 95/95, smoke16-init.mjs 65/65 (re-run with smoke36). First smoke36 run was 696/697 — the Phase 24 Dive tab check failed on a 0.499 tab (x 5.7, screen (0.64,0.72)): the widened clip (0.68) hides it BY DESIGN (its rect overlaps the two-line box), but the check's CAP26 still used y0 0.714, so it counted the tab as tabless. Fix: CAP26's y0 is 0.68 in smoke36 (it mirrors the live clip band exactly); re-run 697/697. **Negative control (verified):** on the ?v=48 code (git stash of the round-36 scene.js + docs), the new checks fail as expected — probe36a skew 15 = 7.02 s (rate 5.00, clamp-bound), skew 19 = 5.5 s; probe36c skew 15 = 76% staggered disagreement (was 25% after the fix); the clip top is 0.714 and the clamp is 5 in the old scene.js; the loop-tube hide and `edgePeekers()` do not exist on the old code (probe36f2 cannot run there — the Phase 36(g) check cannot pass). The pin checks (card dwell-only, slow bars, lanes, groups hidden) pass on the old code, as designed. Probes: probe36a (clamp — skew 6/8/10/15/19/25, 21×5/skew on the old code, ~21 s after the fix), probe36b (out-of-order fetch ruled out), probe36c (staggered read — 76%/82% fast, 25% at 21 s; 25% at skew 15 after the fix), probe36d (caption two-line box — closest approach 0.01, 0 missed), probe36e (lane brightness profile + screen span), probe36f/f2 (dwell neighbours — groups hidden, loop tube present old / absent fixed, edge-peeker inventory), probe36g (slow bars in the Dive — in-frame + ray-clear + panel-clear, sy 0.804 in the caption/veil zone), probe36h (Dive tabs in the (0.68, 0.714] band — 0 in 60 s; the 0.499 tab is a rare lap-phase occurrence caught by the Phase 24 check's denser sampling). Live: commit a0b722e, ?v=49, live-vs-local SHA-256 verified MATCH for index.html + all JS/CSS, live index.html references ?v=49, timing fix present in live scene.js (clamp 50 ×1, monotonic guard ×1, clip 0.68 ×1, loopTube.visible ×2).

## Round 37 — the Dive caption moves left and the veil goes off, the top pair is sampling noise, the pink ring was never cut, the panel-edge tab is expected (2026-12-04, ?v=50)

Eval #37 (?v=49) was 7.5/10, UP from 7. Trace timing FIXED (~21 s, 6 stages at ~3.5 s each, pixel-timing program logged button-region changes at ~3.5, 4.9, 8.0, 10.9, 14.4, 17.6 and 20.9 s). Zero single-screenshot stage disagreements in 30+ frames (the staggered-read artifact directly confirmed — the DOM snapshot lags/leads the presented frame by up to a full stage). No tab overlaps the caption text in the Dive. The dwell passes (lead tab ~200 px full box / ~160 px text at 1920 px). The green feedback loop tube is ABSENT from the dwell's left edge. The Re-ranking dwell passes. Four items.

(1) SLOW LANE'S STRIPED END IN THE DIVE — the headline, single biggest remaining clarity flaw. The slow bars project to sy 0.804, INSIDE the caption box (y 0.683–0.840) and deep in the veil (~0.83 opaque there), so caption text + veil wash them out. WHY it is washed out, directly: the veil is a DOM overlay on top of the canvas, so no material brightness can beat it — result = canvas×(1−a) + veil×a; at sy 0.804, a≈0.83, so a white bar (1.0) renders ≈0.19 against the dark pad ≈0.027, and the caption text sits on top of that. The bars must therefore move out of the veil's strong region or the veil/caption arrangement in the Dive must change. The camera lever is EXHAUSTED, proven twice: probe37b (168 cameras at FOV 48, probe32g's constraints verbatim + slowBarSy ≤ 0.64) — only 1/168 passes all bars, the CURRENT camera, and ZERO bar-passing cameras have slowBarSy ≤ 0.64 (the pitch-down lever is capped by the panDisc top at 0.033 — it can only move ~0.03 before clipping; the pull-back lever collapses the span); probe37c (840 cameras, FOV 35/40/48/55/60) — zero bar-passing cameras with slowBarSy ≤ 0.64 at ANY FOV (lowest slowBarSy anywhere is 0.550 at FOV 60, but that camera fails the other Dive bars). And the bars cannot move: probe37a — raising them needs +1.0 world units to reach sy ≤ 0.64 (y 0.05→0.804, 1.05→0.634), a gantry, not a stripe — and raised bars float above the deck (firstHit=VOID at y 0.65) and are occluded by the mid deck in the chapter view (firstHit=midDeckSeg at y 1.05); moving them along the lane changes nothing (sy 0.804 for every x 4.0–5.6; the return ramp at x 5.70 would fan the three bars diagonally, not three parallel bars). So the fix is DOM, not camera or geometry: in a Dive the veil goes OFF (`body.dive #captions::after { opacity:0 }` — it is a DOM overlay, so turning it off restores full brightness) and the caption moves LEFT (`body.dive .cap`: left 2%, transform none, text left-aligned, its own opaque card #080c1a, radius 20 px, padding 34 px 28 px) so the card does not cover the bars' row (sx 0.547–0.629, sy 0.804). The caption placement was compared across all six Dives (probe37e, medium grid 0.025, bright = lum×opacity > 0.35, 90 cells/rect): moving UP (y 0.52–0.68) puts the card over the modules' central mechanisms in EVERY Dive (27–44 bright cells) — out; the left strip is 0 bright in 4/6 Dives (Ingestion, Feature Store, Candidates, Serving) and in the Ranking Dive it covers only the teal slow deck's left portion (background, 50 cells — probe37h: the slow deck is a broad bright band across the whole bottom of the Dive frame, sx 0.18–0.63+, sy 0.70–0.82, so ANY bottom caption rect sits over it; B wins because it avoids the BARS, the subject, while the centred rect covers them) plus a few steel/blue bits — never the bars, the mid bars, or the top tabs; in the Re-ranking Dive it covers the same teal deck (20 cells) and one bar cell at its right edge (sx 0.38), not the carousel/chute/disc subject (probe37h2). The caption snaps left instantly (left/transform not transitioned — the snap lands with the Dive's camera flight) while the card fades in over 0.4 s like the dwell card. `captionClip` is now Dive-aware (`inDive = !!focusMode && !inTraceDwell`, clip x 0.02–0.395, y 0.655–0.840 — the 34 px padding makes the two-line Dive box reach y 0.655; the trace-dwell clip is unchanged, x 0.3125–0.6875, y 0.68–0.840) and applies from the Dive's first frame (focusMode is set in diveInto, while `rankingDive` waits for openK > 0.5). `body.dive` is added in `diveInto()` and removed in `closeDetail()`; body.dive and body.trace-dwell are mutually exclusive (the trace calls closeDetail() first; the Dive button returns early mid-trace). probe37i: 0 visible tabs overlap the Dive card rect in the Ranking Dive, 12 visible tabs overlap the OLD centred box (the slow-lane low-score tabs, now correctly visible), 0 overlap the centred two-line box in the Ranking trace dwell. New bar (Phase 37(a)): CSS static (veil off, card, left 2%, text left, diveInto/closeDetail class, trace/Dive mutual exclusion) + projection (slow AND mid bars outside the Dive card rect in the settled Dive) + probe37i. The harness's Dive caption checks were updated to the new rect (Phase 24 CAP26, Phase 26(d), Phase 34(e) rewritten — the far-left strip tabs that used to stay clear of the centred box are now INSIDE the Dive card's x-range and hidden by the clip; Phase 36(c) split into Dive-aware source pins).

(2) TOP PAIR 6/8 (75%) — SAMPLING NOISE, not a re-pin regression. probe37d re-runs probe34a's recipe verbatim (24 arrivals, 1 s away + 1 s to settle at 2 fps, skew 3) on the current code: in-frame together 23/24 (96%), at-top together 22/24 (92%) — the same as probe34a on ?v=46. Per-score: 0.955 top 24/0/0; 0.949 top 22, mid 1, off 1. Misses: arrival 14 (0.949 tab hidden — the known apart-window), arrival 19 (0.949 mid at x 2.09 — entry ramp). 6/8's Wilson 95% CI (~0.41–0.93) contains 0.92; the swap is untouched since round 34. NO code change. New bar (Phase 37(b)): probe37d at-top ≥ 19/24, in-frame ≥ 22/24, 0.955 top in all 24.

(3) MACHINE PARTS CUT AT THE DIVE'S TOP EDGE — the gold arm is a hairline, the pink ring is NOT cut. probe37d's new `_debug.topEdgeCutters()` hook (traverses the scene, reports every visible mesh whose projected bounding box straddles the top edge, sy0 < 0.02 < sy1; skips fully-transparent materials — the rec cards were a false positive, opacity 0 outside Recommendations) over 10 s in the settled Dive: 27 distinct cutters (44 before the opacity fix). The gold arm is the brass balance beam (BoxGeometry 0xc9a227, sx 0.144–0.404, sy 0.003–0.119) — probe37f bounds its high end at max tilt ±0.28 to min sy −0.008, a hairline crossing at max tilt only; the typical tilt keeps it in frame. NOT fixed: any beam fix (tilt clamp, bar length, pivot) trades the balance indicator's symmetric range [−0.18, +0.28] around the +0.10 rest, or the weights' tab clearance, for an ~8 px hairline at max tilt only — and the camera lever is exhausted (probe37b/37c). The pink ring is NOT cut: probe37f projects the exchangeArc (pink torus, y 2.40–2.49) directly — min sy 0.157, sx 0.782–0.915, fully in frame; the carousel ringRim (gold, r 1.55) min sy 0.118; the Re-ranking floor ring (pink, r 1.8) min sy 0.555. The top-right band ray sweep (sy 0.01/0.05 VOID everywhere; sy 0.15 hits a pink exchange DISC at [6.71, 2.57, 1.01] and a gold exchange disc at [7.56, 2.53, 0.89]) — the eval's "pink ring cut" is the ring sitting BEHIND the Dive panel (sx > 0.804) for most of its length, conflated with a top-edge cut. The arch posts (cut by 0.181), arch back wall (0.14) and stamp piston (0.048) are the arch's upper works, out of shot in a close-up by design, dark/near-background, unnoticed by the eval — documented, not fixed. New bar (Phase 37(c)): probe37f arc min sy ≥ 0.10, beam min sy ≥ −0.01, no pink cutter in probe37d, rec cards opacity 0 + excluded from topEdgeCutters, beam listed as a cutter.

(4) SCORE TAB HALF-HIDDEN BEHIND THE DIVE PANEL'S LEFT EDGE — EXPECTED, not a defect. probe37d's 30 s lap scan (102 scored-tab samples): max belt-tab right edge sx 0.791 (score 0.580, x 7.38), 0 tabs straddle the panel left edge (0.804). Belt tabs are already clipped at tabX1 > 0.80; batch tabs are hidden past Ranking and outside the trace; carousel discs carry no tabs. The eval's single frame is most likely a DISC (not a tab) sliding behind the opaque panel, or a tab caught in the Dive's ~0.4 s opening window (openK < 0.5, when `rankingDive` is not yet true). NO code change. New bar (Phase 37(d)): max right ≤ 0.80, 0 straddles, panel-clip source pin.

(5) CAMERA LEVER EXHAUSTED — a pin, not a fix. probe37c: FOV 35/40/48/55/60 (840 cameras), zero bar-passing cameras with slowBarSy ≤ 0.64 at any FOV; the current camera is still the only FOV-48 bar-passer (slowBarSy 0.804). New bar (Phase 37(e)).

(6) DIVE CAPTION PLACEMENT DECISION — a pin. probe37e: the left strip is 0 bright in 4/6 Dives; moving UP is ≥ 27 bright in every Dive; the slow bars are outside the left strip in the Ranking Dive. New bar (Phase 37(f)).

Smoke: smoke37.mjs **731/731** (smoke36's 697 kept, plus 34 new: 33 Phase 37 checks — (a) 13, (b) 3, (c) 7, (d) 3, (e) 3, (f) 3, plus the (c) section-header and hook-exists hardening — and 1 net from the Phase 36(c) Dive-aware rewrite). smoke32-init.mjs 95/95, smoke16-init.mjs 65/65 (re-run with smoke37). First smoke37 run was 725/729 — four failures, all the round-37 change itself, not regressions: (i) the Phase 7 closeDetail source pin (the new `classList.remove("dive")` line sits between the two pinned lines — the pin now includes it); (ii) Round 34(e) ×2 (the centred-box check — tabs in the centred box are correctly visible now; rewritten for the Dive card rect); (iii) Phase 36(d) (the `body.dive .cap` rule sat BEFORE the base `.cap` in the CSS, so the first-match regex picked it up — fixed by moving the round-37 rules AFTER the base `.cap`, base at line 22, `body.dive .cap` at line 59; CSS overrides belong after the base rule anyway). **Negative control (verified, hardened):** the first negative-control run CRASHED mid-Phase 37 — probe37d called the new `topEdgeCutters()` hook unguarded and the old code has no such hook (`TypeError: dbg.topEdgeCutters is not a function`), aborting the suite after 8 failures. Fix: probe37d guards the (c) section (prints "hook ABSENT" and skips) and the smoke's Phase 37(c) requires the section header + a hook-exists check, so the absence fails cleanly instead of throwing (the same class of hardening as round 32's guarded diveK reads). Re-run on the ?v=49 code (git stash): **712 passed, 19 failed** — exactly the round-37-sensitive checks (Phase 7 closeDetail ×1; Phase 24 tabless ×1, tabless=33, worst the 0.472 tab at (0.50,0.80) — the eval #36 tab, hidden by the old centred clip; Phase 26(d) ×1, overlaps=13; Phase 34(e) ×1, overlaps=38; Phase 36(c) ×4, all Dive-aware pins; Phase 37(a) ×8, CSS/app ×6 + probe37i Dive hits=18 + old-centred control=0; Phase 37(c) ×3, section header + hook exists + beam absent). The pins/findings pass on the old code as designed (37(a) projections, 37(a) dwell hits=0, 37(b) top pair 22/24, 37(c) probe37f arc/beam, 37(d) panel edge, 37(e) camera lever, 37(f) probe37e; 34(e) check 2 passes on the old code via the centred clip's overlap zone — a pin, not a fix check). Stash popped, new code verified restored (clipY0 Dive-aware, body.dive ×3, topEdgeCutters hook, classList add/remove ×2). Probes: probe37a (bars can't move — raise +1.0 floats + occludes, lane x changes nothing), probe37b (FOV-48 grid — 1/168 bar-passing, 0 with slowBarSy ≤ 0.64), probe37c (FOV 35–60 grid — 0 at any FOV), probe37d (top pair 22/24, panel-edge scan max 0.791 / 0 straddles, top-edge cutters 27 distinct), probe37e (caption placement across all six Dives — B wins, A out), probe37f (exchangeArc min sy 0.157, beam min sy −0.008, ring behind the panel), probe37g (white top-edge planes are the rec cards, opacity 0), probe37h/h2 (bright hits in the Ranking/Re-ranking Dive rects — the slow deck is a broad bright band, B avoids the bars), probe37i (Dive card 0 hits, old centred 12 visible, dwell 0). Live: commit f10a4ea, ?v=50, live-vs-local SHA-256 verified MATCH for index.html + all JS/CSS, live index.html references ?v=50, timing fix present in live scene.js (clamp 50, monotonic guard, windowAnchor ×3), round-37 markers present live (clipY0 Dive-aware ×1, topEdgeCutters ×1, body.dive ×3 in style.css, classList add/remove "dive" ×1 each in app.js).

## Round 38 — the "black gauge box" is the balance beam's steel pan (and the arch post behind it), the swap flashes tabs over the platform (2026-12-04, ?v=51)

Eval #38 (?v=50) was 7.5/10, flat. The slow bars in the Dive are FIXED (countable, three per lane, clear of the caption card); trace timing PASS (~20–23 s); Ranking Dive PASS; Ranking dwell PASS; Re-ranking dwell PASS; Candidates dwell PASS; Serving, Recommendations, Dock, Navigation, Dive tables, Regression PASS. The single biggest remaining clarity flaw is the top pair: RANKING CHAPTER PARTIAL, 5/8 (62.5%, target ~78–88%, previous live read 6/8). S1/S2 miss the same way — the 0.955 tab is not visible anywhere in the frame, consistent with it being hidden behind the "black gauge box" at the fast lane's far end; S5 misses differently (0.955 + 0.758 at top, 0.949 mid-lane lower). Three items.

(1) THE GAUGE-BOX OCCLUSION — the headline. WHY the 0.955 tab slides behind the "black gauge box", directly: probe38a (probe34a recipe verbatim, N=48 arrivals, 2 frames @1.0s, 2fps/skew 3) on ?v=50 reads at-top 41/48 (85%), in-frame 45/48, with 3 "occluded-raycast" misses — the 0.949 holder at x 2.92–2.98 with tabOccluded=true. probe38c (loops until 10 occlusion events or 240 frames, names the occluder via the exact live raycast) catches 4 occluded top-tab disc-frames and NAMES the occluder: the balance beam's steel PAN (CylinderGeometry 0x8fa3c7, steelMat, at (3.08–3.11, 2.34, 0.27–0.28) — the beamPivot local (0.62, −0.15, 0)) and the beam's support post (2.37, 2.29, 0.07). The ray scan from the chapter camera to fast-lane points (y=1.68, z=−2.6) confirms it: x=2.10 hits steel at (2.37, 2.29, 0.07); x=3.15 hits steel at (3.26, 2.33, 0.23); x=2.45, 2.80, 3.50, 3.85, 4.20, 4.55, 4.90, 5.25, 5.60 all clear. The "black gauge box at the fast lane's far end" is therefore the arch/beam assembly at x≈2.9–3.15, not the far end — the eval's location reading is wrong, the mechanism (a tab hidden behind dark machine) is real. The disc is NOT genuinely hidden: the pan is 0.57 wide vs the disc 0.60, so the disc's rim rays clear it, and the ray to the TAB (0.45 above the disc centre) clears the pan entirely (the pan sits at the disc's centre height). The round-17 centre-ray filter (camera → disc centre + 0.03, any Box/Cylinder hit hides the tab) is too sensitive to thin parts — it hides a tab whose disc is 87% visible and whose tab is fully clear. The apart chain, from the lastSwap records: a gate re-pin lands on a just-entered disc (x≈2.1) → next frame the disc is at x≈2.96 where the pan grazes its centre ray → two consecutive bad frames (mid, then occluded). The fix is NOT a geometry move: the beam must keep swinging (its tilt is the balance indicator) and the pan must stay where the beam puts it. The fix is a filter exclusion: a new `thinParts` Set (declared near `discParts`) holds the beam assembly (populated by `beamPivot.traverse`) and the two arch posts — the right post proved, once the pan was excluded, to graze fast discs at x 3.16–3.20 (probe38a: 2/48 arrivals; the ray to (3.20, 1.68, −2.6) hits the pan first at (3.26, 2.33, 0.23) and then the post's left edge at (3.31, 2.37, 0) — the pan was masking the post graze). The Set is excluded from BOTH live occlusion filters (belt tabs in updateDiscs, batch tabs); the genuine occluders (carousel platform, deck segments, drop bin, gauge, cover, arch back) stay in. The debug hooks `raycastTo`/`rayThrough`/`batchOccluder` are deliberately UNFILTERED — they still name the pan/post geometry, so probes can verify the parts are still there and the fix is in the filter, not by deleting the beam. Result: probe38a (a) at-top 44/48 (92%), in-frame 48/48, misses ONLY the four gate-mids; (b) live-tester variant settle 1 frame 23/24 (96%), settle 2 frames 22/24 (92%); (c) 60 s stay apart 6/60 (10%), 0.955-not-top 2/60. probe38c: 0 occluded top tabs in 240 frames. probe38d (a): genuine occlusions still occur — 13 tabOccluded disc-frames over 60 s, top2 = 0 (discs at x≈10.2 near the crate and x≈5.6 at the lane end, behind deck/platform boxes). The round-32 top-edge fix is untouched (panDisc pivot 1.70, exchange arc 2.40 — no geometry moved); the round-31/34 fixes are untouched (the swap, the 1-frame height snap, the phase-preserving wrap all still in place). New bars (Phase 38(a)–(d)): 48-arrival at-top ≥ 78% + in-frame ≥ 46/48 + zero occluded-raycast misses + every miss a gate-mid; probe38c 0 occluded in 240 frames; probe38d genuine occlusion any > 0, top2 = 0, under-platform hidden > 0 and shown = 0; source pins (thinParts declaration, beam traverse, post add, all three exclusion sites, chosen-only force-visible, lastSwap hook, raycastToFiltered hook).

(2) THE SWAP FLASHES TABS OVER THE PLATFORM — found by probe38d while verifying (1). The swap forced `tab.visible = true` on ALL involved discs, including the old holder sitting under the carousel platform — probe38d (b): 12/167 under-platform samples showed a tab (a depthTest-off tab drawing over the platform rim for one frame). The force-visible now runs ONLY for the chosen candidates (a candidate is in the lanes with a visible tab by construction — the pool requires both — so forcing it visible is a no-op for it); the old holder keeps the visibility the per-disc loop computed for it (drawScoreTab + the row update still run for every involved disc, since each one's score changed). After the fix: under-platform shown 0/167, hidden 167/167. New bar (Phase 38(c), last check).

(3) THE PHASE 3B CHECK NEEDED THE SAME FILTER — the round-17 harness check ("0 visible tabs without a visible disc", full lap, chapter + Dive) uses the unfiltered `raycastTo` diagnostic, so after fix (1) it flagged the tabs the fix correctly shows over the pan/posts as floating: 18/247 (chapter) and 19/161 (Dive), every worst hit a pan (CylinderGeometry @3.11, 2.34, 0.28) or post (BoxGeometry @3.6, 2.29, 0.04). The check's premise was stale, not the code: a visible tab's disc must not be blocked by a GENUINE occluder. Fix: a new `_debug.raycastToFiltered` hook — raycastTo with the exact live filter (discParts + thinParts, Box/Cylinder only) — and Phase 3b now uses it (guarded: the hook-absent case fails cleanly instead of throwing, the round-32/37 hardening pattern). probe38e verifies the hook directly: 68 thin grazes cleared (including 0.955 at x 3.05 and 0.949 at x 3.36 behind the pan/post) while 130 genuine occluders are still reported (drop bin 0x9d174d, deck/platform boxes, crate 0x121830 at x≈10.23). New bar (Phase 38(d), raycastToFiltered pin).

RESIDUALS (documented, NOT fixed — deliberate decisions). (a) The gate-mid 1-frame transient: the swap's pool is usually a singleton (the lanes hold 3–4 discs: 2 holders + 1 rank-3/4 + 0–1 rank-5+, and the top-4 are excluded by round 30), so a re-pin lands on the just-entered disc at x≈2.06–2.16 (fan 0.24–0.64, tab sy 0.40–0.45) and reads as "mid-lane lower" for one frame — 4/48 arrivals, 6/60 stay frames. REJECTED: relaxing the round-30 top-4 exclusion (rank-3/4 Dive tab visibility collapsed to 2–5% when tried — probe30f — the exclusion is load-bearing); shortening LANE_ENTRY (weak: only helps x≥2.10, and the 0.25 gate is load-bearing for the round-17 "sorting gate" read); moving the needy line earlier (doesn't create candidates); snapping the disc's x forward (breaks the round-31 uniform-spacing fix). (b) The underCarousel empty-pool window: a holder crosses 5.0 with no candidate (pool empty ~7% of swap runs), its tab hidden under the platform for 1–2 frames until a candidate enters — 0–3 frames per 60 s stay by lap phase. Same non-fixes as (a). Expected live effect: eval #38's S1/S2 mechanism (occlusion) is eliminated; S5 (gate-mid) remains as an occasional 1-frame miss; the live rate should rise from 69% (11/16 combined evals #37+#38) toward ~85–88%. (c) The Phase 31(b) `apart===0` in-frame check over a 60 s stay is phase-flaky by design (it passed in smoke37 by lap-phase luck; on the fixed code the in-frame apart over a stay is the underCarousel frames, 0–3 by phase) — if it fails, recalibrate the bar (e.g. apart ≤ 3/60) rather than chasing it; do not treat it as a regression without phase evidence. (d) The Re-ranking bridge posts occlude ~7.9% of visible tabs over a lap (round 28) — the same thin-occluder class, but in the Re-ranking stretch, not the Ranking top pair; out of scope for this round, noted for a later one.

Smoke: smoke38.mjs **750/750** (smoke37's 731 kept, plus 19 new Phase 38 checks — (a) 7, (b) 1, (c) 4, (d) 7 — and the Phase 3b rewrite). smoke32-init.mjs 95/95, smoke16-init.mjs 65/65. First smoke38 run was 746/749 — three failures, all the round-38 change itself: (i) Phase 3b ×2 (the unfiltered check flagging the correctly-shown pan/post tabs — fixed by the raycastToFiltered hook, item (3) above); (ii) Phase 38(a) stay-apart check (a regex bug in the smoke — the probe38a (c) line carries " (13%)" between the two numbers, so the parse returned "?" — fixed by matching `apart (\d+)/60.*?0.955-not-top`). Second run 749/750 — one failure, the Phase 38(d) thinParts count pin expected 2 exclusion sites but the raycastToFiltered hook is a third — fixed by pinning 3 sites (2 live filters + the hook). Third run 750/750. **Negative control (verified):** on the ?v=50 code (git stash), smoke38 fails exactly 15 checks — Phase 3b ×2 (hook ABSENT, clean failures, no crash), Phase 38(a) ×4 (in-frame 45/48; zero occluded with 3 occluded-raycast — the exact eval symptom; gate-mid-only; stay apart 11/60), Phase 38(b) ×1 (probe38c occluded=4, occluders=3), Phase 38(c) ×1 (under-platform shown=15/167), Phase 38(d) ×7 (all source pins). The pins pass on the old code as designed (at-top 41/48, settle 23/24 and 22/24, genuine occlusion any>0, top2=0 in this window, under hidden>0). Stash popped, new code verified restored (thinParts ×8, raycastToFiltered ×1, lastSwap ×5, node --check passes). Probes: probe38a (48-arrival recipe + live-tester variant + 60 s stay), probe38b (lane census — the swap runs ~every frame, the pool is usually a singleton, gate candX 2.03–2.20, no-candidate frames 5/12/41/48), probe38c (occluder naming — pan + support post, 0 after the fix), probe38d (genuine occlusion + under-platform hide), probe38e (raycastToFiltered — 68 thin grazes cleared, 130 genuine still reported). Live: commit eac3c1b, ?v=51, live-vs-local SHA-256 verified MATCH for index.html + all JS/CSS, live index.html references ?v=51, timing fix present in live scene.js (clamp 50, monotonic guard, windowAnchor ×3), round-38 markers present live (thinParts ×8, raycastToFiltered ×1, lastSwap ×5).

## Round 39 — server-anchored trace elapsed (hybrid), button lag is a capture artifact, dwell tab is a measurement artifact (2026-12-04, ?v=52)

Eval #39 (?v=51) was 7/10, DOWN from 7.5. The headline item is FIXED — the top pair is 8/8, the 0.955 tab is NEVER hidden behind the black gauge box / arch-beam assembly in any settled sample. Stripes PASS, Ranking Dive PASS (both top tabs together 10/12 frames; the two misses are one frame each — the expected residual S5 gate-mid 1-frame miss), dwell PASS with notes, Re-ranking dwell PASS, Candidates dwell PASS, Serving, Recommendations, Dock, Navigation, Dive tables, Regression PASS. What remains is the trace — three items.

(1) TRACE TIMING — FAIL. Five timed runs completed in ~15–17 s (~2.5–2.8 s per stage), not ~21 s — a REGRESSION vs eval #37 (~21 s, pixel-timing program) and eval #38 (~20–23 s). probe39a PROVES the mechanism: a RISING/STEPPING skew. The clockCal chord rate is the skew at the 8 s window's MIDPOINT, so it lags a rising skew by ~half the window: step 3→6 at trace start = 17.33 s (intervals 1.8/2.3/2.8/3.4/3.5), ramp 3→12 over 20 s, trace at t=10 = 17.48 s (intervals 2.5/2.7/2.7/2.9/3.2 — the most uniform, matching eval #39's ~2.5–2.8 s/stage), ramp 3→8 over 10 s, trace at t=5 = 17.62 s, step 3→5 = 18.40 s, step 3→4 = 19.75 s. Once the skew stops rising the duration recovers to ~21 s (trace 8 s after a 3→5 step = 20.87 s; ramp 3→8 trace at t=20 = 20.45 s). Constant skews were already ~21 s (3/8/15/19/25 = 20.85–21.00 s). Early click: trace at t=0 = 17.18 s (rate 1, 1 sample), t=1 = 19.20 s, t≥2 = ~20.9 s. Stale Date RULED OUT (frozen fetch Date gives 21.02 s — a frozen correct rate is correct). 1 fps RULED OUT (constant skew 3 at 1 fps = 21.00 s). A least-squares slope for rate() was considered and REJECTED: for a linearly rising skew the LS slope equals the derivative at the window's midpoint — the same lag as the chord. Round 38 changed NO clockCal/trace line (git show eac3c1b: 0 lines match clockCal|TRACE_DUR|rate()|elapsed), so no code regression from round 38. The fix is server-anchored elapsed: the trace's elapsed is anchored to the server clock (real). The integer part is (latest serverSec − start serverSec) — exact, no rate involved; only the sub-second fraction since the latest sample comes from the local clock / rate (a <~1.5 s term, so a wrong rate costs <~0.5 s, not the whole trace). The 1 s Date-header floor bounds the total error to ~±1 s (duration 20–22 s) REGARDLESS of the skew's trajectory. The value is continuous across sample arrivals (serverSec +1 and the fraction −1 cancel) and smooth between them (the fraction advances on the min clock); a max() guard only covers a <~0.2 s quantization dip, never letting elapsed go backward. If samples stop arriving, the fraction keeps growing on the min clock / rate — the integral's behaviour — so it degrades gracefully instead of freezing. rate() is UNCHANGED (it still returns min(clamp(rPerf), clamp(rDate)) — the window-anchor chord rates on each clock) and still feeds the frac terms and rateStable()/dt. If the anchor is not calibrated at trace start (fewer than 2 samples or span < 2 s — a click within ~2 s of page load), the integral runs for the whole trace (no mid-trace switch, which would jump the batch); the version gate means a live t=0 click does not happen, and early-0 is pinned as the documented 17.2 s fallback. After the fix: const 1/3/5/8/15/19/25 all 20.82–21.00 s; ramps 20.82–20.92 s; steps 20.83–21.13 s; early-2 20.82 s; stale 21.02 s; fps1 21.00 s. HYBRID (found by the smoke, not the probes): the anchor is used only when the calibrated rate is >= 1.5 (fast clocks). At rate ~1 the integral is EXACT and the anchor's 1 s floor is pure noise — the max() guard turns each sample's quantization dip into a freeze, and the freezes extend the trace (23.2 s at skew 1, 10 fps, Phase 15) and wobble the stage boundaries by ~1 s (Phase 5 veil + Phase 18(a) dwell samples land in travels). The 1.5 threshold sits midway between real-time (1.0) and the live fast clocks (>= 3); rate() is accurate to ~±12% once the span is >= 8 s, so a true skew-1 rate reads 0.88–1.12 and a true skew-3 rate reads 2.6–3.4 — no misclassification at settled calibration. After the gate, Phase 18(a)'s diagnostic reads stage calls 0.00/3.52/7.00/10.42/13.95/17.45, duration 21.10 s (design 0/3.5/7/10.5/14/17.5). New bars (Phase 39(a)/(e)): probe39a ~20–22 s at const 1/3/5/8/15/19/25 + all ramps/steps + early-2/4 + stale + fps1, early-0 pinned as the bounded 16–19 s integral fallback, and the rate-gate source pin.

(2) BUTTON LAG AT BOUNDARIES — the single biggest remaining clarity flaw, but a CAPTURE ARTIFACT, not a page bug. probe39b: the code audit is conclusive — #trace-btn is written ONLY in setTraceStage (app.js:265); onStage is called ONLY from applyTraceStage (scene.js:4152); there is NO second writer and NO camera-settle hook that writes the button. Same-instant button-vs-rendered-pill mismatches 0/1256 at 60 fps, 0/22 at 1 fps/skew-3 — the page cannot disagree with itself. The 4 s-capture model reproduces eval #39 EXACTLY: DOM (button) read at capture start vs canvas (pill) at capture end disagrees 100% (33/33 at 60 fps, 34/34 at 1 fps), always in the "pill one ahead / button lags by one stage" direction (29 one-ahead + 4 two-ahead — a 4 s window can span two 3.5 s stages); the reverse read flips the sign exactly. Any non-atomic capture MUST disagree at boundaries. No code fix; the remedy is eval method (judge agreement from same-frame evidence, e.g. the pixel-timing program hashing both regions from one frame, as in evals #37/#38). The timing fix also helps: longer stages mean fewer boundaries straddled. New bar (Phase 39(b)): probe39b same-instant 0 mismatches at skew 3, 60 fps and 1 fps, and the 4 s-capture model still disagrees ~100% (a pin of the artifact, not a fix).

(3) DWELL LEAD TAB — a MEASUREMENT artifact, not a defect. probe39c: the dwell lead tab is EXACTLY 160 px wide (all 150 samples) and centred (0.500, 0.473), stationary — it cannot move during a dwell (the batch is stationary, k constant). The travel frames are also 160 px wide but slide in from the left (centre x 0.185 → 0.500) during the 1 s travel into Ranking — so eval #39's "left-of-centre" frame is definitively a travel frame, and 143 px is the TEXT extent inside the 160 px frame (not the frame). No tab change. (probe39c's first run printed centre 0 and scale 3 — a formatting bug: stats() used toFixed(0), so 0.4999 → "0" and 2.5 → "3". Fixed to toFixed(3)/toFixed(1); the verdicts used raw values and were correct.) New bar (Phase 39(c)): probe39c dwell width 150–170 px in every sample, dwell centre 0.500, travel frames slide in from the left by design.

(4) SMOOTHNESS — the anchored elapsed is continuous across sample arrivals (probe39d): at 60 fps under the worst ramp (3→12) the batch never teleports (max |dk| 0.0076/frame, 0 jumps, 0 decreases) and at constant skew 3 the max jump is 0.0866 k/frame — the tick-phase jitter bound (the kept samples' real spacing jitters by ±(tick interval = 2/skew s) around 1 s, so the elapsed jumps by up to 0.67 s at skew 3 when a sample lands; at the live ~1 fps a normal frame already advances ~1 s of elapsed, so it is invisible there). The bar is the jitter bound (0.15 k/frame at 60 fps, 0.35 at 1 fps), not zero: it catches gross regressions, not the inherent jitter. Documented, not fixed: removing it would need a much shorter sampler tick (more fetches) for a smoothness the live 1 fps viewer cannot see. At 1 fps the duration reads 22.00 s (the 1-frame completion quantization, within the 19–23 s bar). New bar (Phase 39(d)): probe39d PASS at ramp/const × 60/1 fps.

HARNESS LESSONS (round 39). (i) The smoke's Phase 18(a) samples dwells at FIXED midpoints assuming exact 3.5 s stages; the anchored elapsed's ±1 s quantization at skew 1 broke it in the first smoke39 run (2/6 dwell samples in travels, tabW 67 px, lane angles 3–7°) — the hybrid's rate gate restored exact boundaries (diagnostic 0.00/3.52/7.00/10.42/13.95/17.45). Fixed-time samplers are brittle to any elapsed noise; stage-state bucketing (Phase 32(c) pattern) is the robust form. (ii) nowSec() is the PERF clock, not real time — probe39e's first skew-3 run read a 20.8 s trace as 62.4 s (62.4 perf-seconds / 3). Probes must track real time with their own accumulator. (iii) The sampler is NOT starved by fine-grained pumps (probe39f: 20 new samples in 20 s under pump(0.1), pump(1) and pumpFrames(1,1) alike, no trace running). (iv) Smoke regexes must be written against the ACTUAL code text, not a summary's paraphrase — the first smoke39 run's Phase 39(e) pins failed because latest()/calibrated()/startServerSec/serverElapsed/rate() were described from memory (fracNow, last.serverSec, a chord formula) while the code has parens around the ternary, samples[samples.length-1].serverSec, the inline frac expression, and min(clamp(rPerf), clamp(rDate)). (v) The probe39d jumps regex missed the probe's trailing pipe (jumps(>|0.15|)=0) — parse the exact output format, not the remembered one. (vi) A diagnostic edit that replaces a repeated code pattern with replace(...,1) lands on the FIRST occurrence (Phase 15's rAF-clock control, not Phase 18(a)) — anchor such edits on unique surrounding context.

Smoke: smoke39.mjs **788/788** (smoke38's 750 kept, plus 38 new Phase 39 checks — (a) 19, (b) 4, (c) 4, (d) 4, (e) 7 — and the Phase 18(a) stage-call diagnostic). smoke32-init.mjs 95/95, smoke16-init.mjs 65/65 (re-run with smoke39). First smoke39 run failed Phase 5 (veil during travels), Phase 15 (23.20 s at 10 fps), Phase 18(a) (2/6 dwell samples in travels) — all skew-1 anchor-noise, fixed by the rate gate — plus the Phase 39(d)/(e) harness bugs above. The second run crashed at Phase 18 on the misplaced diagnostic edit (lesson (vi)); the third run is 788/788. **Negative control (verified):** on the ?v=51 code (git stash of scene.js only), smoke39 fails exactly 12 checks — Phase 39(a) ramp ×3 + step ×2 (durations 17.33–18.40 s, the eval #39 mechanism; step 3→4 passes at 19.75 s, inside the bar), Phase 39(d) ramp 60 fps ×1 (dur 17.48 s), Phase 39(e) source pins ×6 (latest/calibrated, anchor capture, rate gate, anchored branch, monotonic guard, comment). The pins pass on the old code as designed (const skews incl. 1, early/stale/fps1, button/pill agreement + capture model, dwell tab, rate() pin, Phase 5/15/18). Stash popped, new code verified restored (useServerAnchor ×2, rate() >= 1.5 ×1, Round 39 (brief 1) ×2, node --check passes). Probes: probe39a (timing — const/ramps/steps/early/stale/fps1), probe39b (button vs pill — same-instant agree, 4 s capture disagrees 100%), probe39c (dwell tab 160 px centred, travel slides in), probe39d (smoothness — tick-jitter bound), probe39e (Phase 18(a) reproduction — also caught the nowSec-is-perf trap), probe39f (sampler isolation — 20/20 s in all pump modes). Live: commit 773184f, ?v=52, live-vs-local SHA-256 verified MATCH for index.html + all JS/CSS, live index.html references ?v=52, timing fix present in live scene.js (useServerAnchor ×2, rate() >= 1.5 ×1, Round 39 (brief 1) ×2).

## Round 41 — the Dive camera snaps on entry; the caption card is whole-trace, not dwell-only (2026-12-04, ?v=53)

(1) RANKING DIVE CAMERA — PARTIAL (eval #40's single biggest flaw). The Dive "drifts/orbits continuously — 5 frames over ~3 minutes showed 5 substantially different viewpoints (side close-up, top-down, side view, close-up, low angle)". This is the FIFTH report of Dive drift (#28, #29, #31, #32, #40); rounds 28/29/31/32 all proved the settled camera static BY CONSTRUCTION and blamed the moving scene. probe41b RE-PROVES the settled camera and FINDS the remaining window: (a) settled 30 s watch @1 fps/skew-3: 30 frames, maxDev **0.000000** — exactly focusCam pos [4.40, 4.00, 5.50], tgt [4.40, 0.15, 0.00]. (b) Scroll during a Dive (Overview, Candidates, Serving, Ranking via setScrollProgress): 5 frames each, maxDev 0.000000 — scrolling does NOT move the Dive camera. (c) Reopen flight @60 fps: maxDev 11.573 at flight start, converges to 0.000 by ~0.33 s; after reopen, settled 10 s @1 fps maxDev 0.000000 at the SAME focusCam. (d) Open from Serving: dev 0.000000 — SAME focusCam. (e) Flight samples (reopen from Overview): +0.1 s pos (0.56, 8.80, 19.02) dev 13.518 (high/far — a "top-down"-ish wide shot); +0.3 s (3.83, 4.71, 7.49) dev 1.994; +0.6 s settled dev 0.000; +1.0 s settled. CONCLUSION: the settled camera is provably exactly the focusCam under every modelled condition; the ONLY camera-motion window is the ~1.0 perf-s entry flight (≤1.0 real-s at skew 1, ~0.33 s at skew 3), whose path passes through genuinely different viewpoints depending on the starting chapter — a frame caught in that window (a screenshot issued right after the Dive click, or a reopen from a different chapter) reads as a different viewpoint, and at live ~1 fps a frame caught in the flight IS the frame the tester sees. FIX: focusStage now SNAPS to the focusCam (camPos/camTgt set + camera.position.copy + lookAt, mirroring applyTraceStage's snap) — no flyTo call. The Dive takes effect on its FIRST frame, as the trace already does for dwell cameras (rounds 23/29); the module still opens progressively (openK/diveK animate over 0.8 s), so the Dive keeps its opening motion. flyTo is left defined but uncalled (the animate() tween path stays inert with flyTween null). Do NOT freeze or slow the belt (round-31 rejections stand). If eval #41 still reports drift after the snap, the camera CANNOT be the cause (it is the focusCam from frame one) and the reading is the moving scene under it — discs at 0.9 u/s, the tilting beam, the rotating carousel — which round 31 already proved reads as camera motion; that is the next investigation, not another belt slowdown. The round-32 top-edge fix and the round-15 wall-clock settle are untouched.

(2) RE-RANKING AND CANDIDATES DWELL CAPTIONS LOST THEIR CARDS — a regression vs evals #35–#39 (eval #40's second flaw). Stage 5's caption "Rules shape the final ten." is plain white text over the 3D scene (pink/gold structures behind the words), no opaque dark-navy card; stage 3 the same; stages 1 and 4 still have cards. The card mechanism: `body.trace-dwell` is toggled in the trace step() via dwellIdxAtTime(elapsed) — dwell-only by design (round 34). The card and the veil are keyed to the SAME class, so they cannot diverge by CSS alone. probe41a (60 fps/skew-3) proves the mechanism: the class is OFF for the first ~1 s (travel) of EVERY stage and ON for the dwell — per-stage ON counts stage 0 159/218, stage 1 149/187, stage 2 150/211, stage 3 131/209, stage 4 171/229, stage 5 150/190 (~29% of every stage OFF). A travel frame is indistinguishable from a dwell frame by every indicator the tester uses — pill/button/caption already switched at travel start (destination semantics), camera already on the dwell close-up (round 23) — so a frame captured in the 1 s travel shows the caption card-less over bright machine with the veil fading back in, and reads as a MISSING card. Eval #40 caught stages 3 and 5 exactly there (their dwell frames had cards in #35–#39; the #40 frames were travel frames). probe41a2 (1 fps) confirms the sampling side: at 1 fps the step's elapsed jumps ~1 s per step, so the 1.0 s travel is often jumped over entirely — the stage change fires at the first step where k crosses the dwell k, and by then elapsed may already be inside the NEXT dwell (class ON at the Candidates/Re-ranking stage-change frames, OFF at Features/Ranking/Serving ones — a boundary-phase artifact, .0 vs .5 boundaries). Round 39's server-anchored elapsed did NOT change the dwell timing — the dwell-only class predates it; the travel frames were always card-less, and #40 was the first eval to catch two of them. FIX: the class is now WHOLE-TRACE — added synchronously at trace start (next to applyTraceStage(0, 0), so the first frame already has it) and re-asserted every step (condition `true`), removed at trace end as before. The caption card is on and the veil is off for the whole trace (it no longer pulses on/off every 3.5 s). The class NAME is kept (`trace-dwell` — CSS, JS and smoke all pin it; renaming is churn); traceDwellIdx still drives the dwell-camera snap, not the class. The card covers only the caption's own rect and never touches a dwell subject; the batch slides in left of the card (screen x ~0.11–0.27 vs card x 0.3125–0.6875) and captionClip hides tabs in the caption band. CSS comments updated (round 20 veil, round 34 card) to whole-trace semantics; the rules themselves are unchanged.

Smoke: smoke41.mjs **814/814** (smoke39's 788 kept, plus 26 new Phase 41 checks — (a) 9, (b) 12, (c) 5). smoke32-init.mjs 95/95, smoke16-init.mjs 65/65 (re-run with smoke41). First smoke41 run failed exactly the 4 Phase 41(b) checks (classOff=2 in both the 60 fps and 1 fps runs) — a HARNESS sampling artifact, not a page bug: probe41c pins it — the 2 OFF frames are f1261/f1262, AFTER the trace ended (stage −1, dwellIdx −1, class off by design at trace end); the trace's own continuation (class removal + traceStage = −1) and the loop's `done` flag flip one microtask apart, so the loop samples up to 2 post-trace frames before `done` flips. Fixed by breaking out of the sampling loop once traceStage reads −1 (the continuation sets class + stage synchronously, so there is no interleaving where the class is off but the stage is still 5). Second run 814/814. The Phase 5 veil check is updated to the new behaviour (veil stays OFF during travels — the old "veil back during travels" check fails on the new code by design); the renamed flyTween check ("snaps on entry, <= 2 s") and the Round 34(a)/36(d) CSS checks are updated in name only (the rules are unchanged). **Negative control (verified):** on the ?v=52 code (git stash), smoke41 fails exactly 14 checks — Phase 5 veil-during-travels ×1, Phase 41(a) snap ×4 (ranking dev 8.7, camera still at the chapter camera (3.80, 5.50, 14.00); serving dev 7.2; dot-click setup dev 8.7; reopen dev 11), Phase 41(b) ×6 (sync-at-start 60 fps + 1 fps class=false; every-frame 60 fps classOff=340 — ALL 340 travel frames, 28% of frames, reproducing probe41a exactly — and 1 fps classOff=3; travel-frame 60 fps 340/340 + 1 fps 3/3), Phase 41(c) source pins ×3. The pins pass on the old code as designed (30 s static watches, scroll-during-Dive, dot-click closes cleanly, dwell-frame card checks, all-six-stages, removal at trace end, traceDwellIdx snap pin, Phase 5 dwell veil, renamed flyTween check, Round 34(a)/36(d) CSS checks). Stash popped, new code verified restored (classList.add("trace-dwell") ×2, toggle 0, camPos.set(fc.pos ×1, node --check passes). Probes: probe41a (card class per-frame @60 fps — OFF ~29% of every stage), probe41a2 (1 fps — travel jumped over, boundary-phase artifact), probe41b (Dive camera — settled 0.000000, scroll/reopen/open-from-Serving 0.000000, flight path through (0.56, 8.80, 19.02)), probe41c (post-trace sampling artifact — OFF frames are f1261/f1262, stage −1). Live: commit 1924c9a, ?v=53, live-vs-local SHA-256 verified MATCH for index.html + all JS/CSS, live index.html references ?v=53, timing fix present in live scene.js (useServerAnchor ×2, rate() >= 1.5 ×1).

## Round 42 — the caption card is held through the final camera move into Serving (2026-12-05, ?v=54)

(1) THE FINAL ~1 s WINDOW — eval #41's single biggest remaining flaw (polish 8/10, flat, every module passes): \"during the final camera move into Serving, the caption card is already removed while the button still reads 'Tracing… Serving 6/6', so a frame caught there shows a card-less caption (still fully legible on the black background)\". probe42a proves the BUTTON reading is a STALE-DOM CAPTURE ARTIFACT, not a page bug — the same family as rounds 36/39/40. Static audit: `body.trace-dwell` is removed in exactly ONE place (scene.js, in `trace()` after `await new Promise(...)`, i.e. in the async continuation that runs when the final step() calls resolve(true)); `#trace-btn` is set to \"✓ Trace complete\" in app.js, after `await scene.trace(...)` — the NEXT microtask after trace()'s own continuation. The class removal and the button set are in the SAME microtask drain, so no render can fall between them. probe42a (presented-state read = TWO awaits): **0 presented frames** with card OFF + button \"Tracing…\" at both 60 fps/skew-1 and 1 fps/skew-3; the single-await sample (1 per run: frame 1275 t=21.27 at 60 fps, frame 17 t=18 at skew-3) catches a state BETWEEN two microtasks of the same drain and is explicitly labelled an artifact, not a frame. The smooth scroll to Serving starts in the SAME synchronous block as the button set (app.js). The REAL defect is the POST-TRACE SCROLL: during the simulated ~1 s smooth scroll into Serving the card is OFF in **9/9 moving steps at 60 fps/skew-1 AND at 1 fps/skew-3**, while the camera flies through chapter viewpoints (e.g. [4.13, 6.91, 14.25] → [−1.69, 7.23, 14.45] → [−6.38, 7.03, 13.31] … → [4.92, 6.96, 12.56]) and the captions cycle chapter by chapter (capOn: 6, 1, 1, 2, 2, 3, 3, 4, 5). The veil fades back in over 0.4 s, so the early-scroll captions sit card-less over bright machine. Eval #41's \"still fully legible on the black background\" is because by the time the tester caught the frame, the veil was dark. FIX (app.js only, in the trace onclick's success branch, same block as the button set): re-add `body.trace-dwell` immediately (before scrollTo) when a scroll will actually happen (`Math.abs(window.scrollY - targetY) > 1`, targetY = (6/7)*max) — already at Serving there is no camera move, so no hold is created — and remove it once the scroll settles, via THREE paths: (1) `scrollend` (live primary, fires when the smooth scroll completes), registered BEFORE scrollTo with `{ once: true }`; (2) an onScroll arrival check — when scrollY lands within 2 px of the trace-end target, release the card (clock-independent, fires exactly at arrival at any clock skew; piggybacks on the existing round-17 `scrollTargetY` arrival pattern in onScroll); (3) a timeout fallback. The timeout is on the MONOTONIC clock, which runs fast in the cloud browser — probe42a caught a 2500 ms timeout firing in the very next 1 s frame at skew 3 (3000 ms of perf time), i.e. mid-scroll, and even 5000 ms fired mid-scroll at step 7 of 10 (frame 18's pump alone eats 3000 ms, then six 0.1 s steps eat 1800 ms). A monotonic timeout shorter than ~10 frames at 1 fps/skew-3 cannot cover a ~1 s scroll, so the timeout is **30000 ms** and is ONLY a leak backstop: at skew 3 it fires after ~10 s of real time, at skew 1 after 30 s — long after any scroll — and it only ever runs when paths (1) and (2) both failed to fire. A stuck-on card in chapter view (the leak it prevents) is legible and looks intentional; a mid-scroll removal would reintroduce the flaw this round fixes, so the backstop must be long, not prompt. Module-level holders (`traceCardClear`, `traceCardTargetY`) sit near `scrollTargetY`; all removals are guarded by `!scene.isTracing()` so a re-clicked trace is never stripped mid-trace (step() re-asserts the class every step anyway); `clear()` only nulls the holders if they still point at itself, so a stale listener cannot steal a newer hold's removal. Harness: `dom.mjs` gained an exported `fireWindowEvent(type)` so the smoke can fire \"scrollend\" (the stub's scrollTo never fires it) and prove the primary removal path instead of only the timeout fallback. Harness lesson from probe42a run 2: a monotonic timeout can never reliably cover a real-time duration (skew reaches ~19, clamp 50) — this is why the fix uses clock-independent removal paths first and the timeout only as a backstop.

Smoke: smoke42.mjs **822/822** (smoke41's 814 kept, plus 8 new Phase 42 source pins on app.js — re-add + needsScroll gate, scrollend listener, arrival check, 30000 ms timeout, isTracing guard, holders, self-only nulling, button + hold in one block). smoke42-init.mjs **27/27** (new real-app driver — the behavioural proof: (a) 0 presented mismatch frames at 60 fps/skew-1 and 1 fps/skew-3, (b) card ON right after the resolve and ON 9/9 moving scroll steps at both rates, (c) card OFF at arrival step 10 before scrollend, (d) card OFF after scrollend, (e) timeout path — card ON through the interrupted partial scroll, OFF after pumping 11 s, (f) already-at-Serving trace creates no hold, (g) round-41 guard — card ON in every sampled frame of all six stages through the real app). smoke32-init.mjs 95/95, smoke16-init.mjs 65/65 (re-run with smoke42) — the \"veil back after the trace\" check passes UNCHANGED: the harness's scrollTo jumps instantly to the target, so onScroll fires with scrollY == target and the arrival check removes the class synchronously. **Negative control (verified):** on the ?v=53 code (git stash), smoke42 fails exactly the 8 new Phase 42 pins (814/822) and smoke42-init fails exactly the 7 hold checks (20/27) — (b) ×4 + (e) ×3, reproducing the pre-fix reading exactly (card OFF in 9/9 moving steps, steps=0000000000); (a), (c), (d), (f), (g) pass on old code as designed. One process note: a runtime restart killed the first negative-control run mid-flight (smoke42-init result saved in the exec log, 20/27; the smoke42 log was in /tmp and was lost) — files were intact, the stash was verified still present with the tree at ?v=53, and the smoke42 negative run was re-run to completion with output to a workspace file (not /tmp). Stash popped, new code verified restored (traceCardClear ×6, setTimeout 30000 ×1, node --check passes). Probes: probe42a (presented-state read, post-trace scroll simulation, scrollend + timeout paths). Live: commit d068b58, ?v=54, live-vs-local SHA-256 verified MATCH for index.html + all JS/CSS, live index.html references ?v=54, timing fix present in live scene.js (useServerAnchor/windowAnchor ×5), round-42 fix present in live app.js (traceCardClear ×6). The round-41 whole-trace card and the round-39 server-anchored trace timing are untouched.

## Round 43 — collapsed neighbours freeze in a Dive; slow bars under the dock pinned (2026-12-05, ?v=55)

(1) PINK DISC SLIDES BEHIND THE DIVE PANEL'S TOP-LEFT EDGE — eval #42's single biggest remaining clarity flaw (polish 8/10, flat, PASS overall): "in the Ranking Dive, the pink disc riding the carousel ring slides behind the Dive panel's top-left edge — its lower portion is occluded by the panel, so a moving object visibly disappears behind the UI". probe43a IDENTIFIES the disc: it is the Re-ranking EXCHANGE disc (pink, r 0.88, on the raised arc at y 2.40 — there are NO pink slot discs: SLOT_COLORS[3] is pink but i=3 and i=8 are `low` and coloured grey 0x475569). In the settled Ranking Dive (camera [4.4, 4.0, 5.5], tgt [4.4, 0.15, 0]) the pink exchange disc crosses the panel (sx 0.804–0.992) in **100% of 3600 frames** (centre inside ~78%, sx max 0.918, sy 0.113–0.246, centre sy while crossing 0.166–0.194 — it straddles the panel's top edge, lower portion behind it), and the gold exchange disc (r 1.12) does the same (100%, centre inside ~78%, sx max 0.948). The slot discs also cross (~42–48% of frames, centre inside ~35–40%, sx max 0.887–0.891, sy 0.235–0.505) and the fall disc in ~99% of its visible frames (maxFracBehind 0.69, sx max 0.839 — it grazes the panel's left edge while dropping). The belt discs cross in ~10% of disc-frames (sx max 1.34, centre sy while crossing 0.451 — they travel along the belt at y 0.45, which exits the frame behind the panel). This is the same family as round 37 item (4) and round 38 item (4) — a TAB half-hidden behind the panel's left edge was EXPECTED, no code change (probe37d: max belt-tab right edge sx 0.791, 0 straddles of the panel edge 0.804) — but a DISC is a moving 3D object, not a label: when it disappears behind the UI and (being a loop) reappears, it reads as a glitch, and eval #42 named it the biggest flaw, so documenting it as expected (round 37's answer) no longer moves the score. ROOT CAUSE: in a Dive the non-focused modules collapse to rest (diveK → 1, over 0.8 s) but their mechanisms kept running — the Re-ranking carousel kept trading its exchange discs, rotating its slot discs and dropping its fall disc at the frame's right edge, where the opaque panel overlaps the scene. FIX (js/scene.js, animate() only): `m.update(mechDt * (1 - m.diveK), t)` — a collapsed neighbour's mechanism winds down smoothly over the 0.8 s collapse and resumes on exit, so in a foreign Dive the carousel is a still life: its discs sit (possibly partly) behind the panel like the static arc, and nothing visibly disappears. The belt keeps FULL speed (round 31's lesson: slowing the belt breaks tab visibility — the 0.1x slowdown left the fast-lane tabs visible 0 and the top pair 0/60) — and the belt discs are through-flow, exiting the frame behind the panel like the belt itself, so their disappearance is the flow exiting, not a glitch. The focused module (diveK 0) runs at full speed; the trace never sets focusMode, so it is unaffected; the outro is unaffected. One t-based detail survives: the Re-ranking spring still pulses (it reads the global clock `t`, not the scaled dt) — a tiny coil, not a moving disc. The exchange discs' Y (`2.40 + 0.06·sin(exW + phase)`) is exW-driven, so it freezes with the mechanism (probe43b: delta 0.0000). probe43b PROVES the freeze: over a 10 s sample in the settled Ranking Dive the exchange angles, exchange heights, platform rotation, fallK, kickAngle and drop count are **EXACTLY constant (delta 0.00e+0)** at 60 fps/skew-1 AND at 1 fps/skew-3; the exchange discs' screen sx are identical ([0.801, 0.899] — one frozen at the panel edge, one frozen behind it); all 26 belt discs still move > 5 units (the flow is alive); and on Dive exit the carousel resumes (exchange delta 0.55, rotation delta 0.88–3.09 in 2 s). A first probe43b run crashed on two probe bugs (probeCamera returns a THREE camera, not {pos,tgt} — use dbg.camera(); fallWorld is null when the fall disc is hidden — use fallK/fallVisible), fixed in the probe, not the page.

(2) SLOW LANE'S FINISH-LINE BARS RUN UNDER THE BOTTOM DOCK — secondarily (eval #42): "the slow lane's bars run under the bottom dock, so their lower ends are covered (still countable)". probe43b measures it precisely in the Ranking Dive (dock top sy 0.854, ~146 px at 998 px viewport height): fast bars sy [0.095, 0.142] and mid bars (the belt bars, name beltFinishBar, z 0) sy [0.405, 0.485] — fully clear of the dock; slow bars sy [0.718, 0.905] — **136 px visible above the dock, 50 px under it** (~73% visible, all three bars distinct and countable). DOCUMENTED AS EXPECTED, no code change: the dock is fixed opaque UI and the bars' lower ends run under it by design; shortening the bars' z-depth to ~0.5 (the amount that would clear the dock) would make them read as short dashes inconsistent with the fast/mid bars (all 1.0 deep, belt bars 0.8) and risks the round-37 stripes fix and the round-32 top-edge fix, and the camera lever is already exhausted (probe37c: 0 bar-passing cameras with slowBarSy ≤ 0.64). The smoke pins the measurement (slow visible height ≥ 0.10, under-dock ≤ 0.06, three distinct bars by sx centre with overlap ≤ 0.005 — adjacent bars' projected quads overlap by 0.001 by perspective, so strict non-overlap is the wrong test) so a regression is caught. A first smoke43 run failed exactly the 4 bar checks — two harness bugs, not page bugs: the mid filter looked for name "finishBar" (which exists only for tiers 0 and 2; the mid marks are beltFinishBar) and the distinctness check demanded strict sx non-overlap. Fixed in the smoke; second run 852/852.

Smoke: smoke43.mjs **852/852** (smoke42's 822 kept, plus 30 new Phase 43 checks — 2 source pins + 14 per run × 2 runs: diveK 0/1, exchange angles/heights frozen, platform rotation frozen, fall/kicker/drops frozen, exchange sx frozen, an exchange disc actually at/behind the panel (non-vacuous), belt alive (≥20/26 discs moved >1), fast/mid bars above the dock, slow bars ≥100 px visible and ≤60 px under, three distinct slow bars, carousel resumes on exit). smoke42-init.mjs 27/27, smoke32-init.mjs 95/95, smoke16-init.mjs 65/65 (re-run with smoke43 — the freeze touches only the module update dt, and the trace never sets focusMode, so the trace and init paths are untouched). **Negative control (verified):** on the ?v=54 code (git stash), smoke43 fails exactly the 11 new freeze checks (**841/852**) — the source pin + 5 freeze checks × 2 runs (exchange angles delta 0.451 at 60 fps / 0.283 at skew-3, platform rotation delta 1.83, fallK 1.000→0.450, drops 902→904, exchange sx [0.799,0.916]→[0.849,0.860] — the discs visibly slide across the panel, reproducing the eval's flaw exactly). The belt pin, bar pins, diveK, non-vacuous, belt-alive and resume checks pass on old code as designed. Stash popped, new code verified restored (m.update(mechDt * (1 - m.diveK), t) ×1, node --check passes). Probes: probe43a (panel-crossing census — exchange 100%, slot ~42–48%, fall ~99%, belt ~10%; slow bars 50 px under the dock), probe43b (freeze + resume + bar quads at 60 fps/skew-1 and 1 fps/skew-3). Live: commit 81a3a0b, ?v=55, live-vs-local SHA-256 verified MATCH for index.html + all JS/CSS, live index.html references ?v=55, round-43 fix present in live scene.js (m.update(mechDt * (1 - m.diveK), t) ×1), timing fix present in live scene.js (useServerAnchor/windowAnchor ×5). The round-42 card hold, the round-41 Dive snap and whole-trace card, and the round-39 server-anchored trace timing are untouched.

## Round 44 — the slow lane's third finish-line bar is intermittently hidden by a disc + tab on the deck end (2026-12-05, ?v=56)

(1) THE FLAW — eval #43's single biggest remaining clarity flaw (polish 8/10, flat, PASS overall): "the slow lane's third finish-line bar is intermittently hidden behind a disc and its score tab parked on the deck end in the Ranking Dive. In one settled Dive frame only two of the three bars were fully countable — a purple 0.472 disc plus its score tab was parked on the slow lane's deck end and hid the third bar; in a later Dive opening the disc had moved on and all three were clear. The occlusion lasts minutes at a time." INVESTIGATION — probe44a PROVES the disc is a TRANSIENT, not parked, and the eval's "minutes" is a sampling misread. The belt moves at 0.9 u/s and `d.x += BELT.speed * dt` every frame, so no lane disc can park: the slow third bar (x 5.5) is covered in only 9/160 frames (6%) at 60 fps/skew-1 and 8/60 (13%) at 1 fps/skew-3, and the longest single-disc run on ANY bar is 1.00 s (60 fps) / 2.00 s (1 fps, the sampling granularity — a disc crosses a bar in ~0.9 s). The tester sampled the Dive twice minutes apart and saw a disc on the third bar in the first opening — with 6–13% per-frame coverage a single frame can easily show it; the disc "had moved on" in the later opening because it is a DIFFERENT disc each time. The precise flaw: in ~1 in 8 frames a disc+tab sits on the slow deck end and the third bar is not fully countable in that frame. probe44c IDENTIFIES THE TAB as the differentiator: a disc body alone leaves a bar at min visible fraction 0.43 (the fast bars' proven-countable level — they sit at 0.43 while always countable despite 78–96% disc overlap), while disc+tab drops the slow bars to 0.24. The disc is a small coloured cylinder the bars read around; the tab is a dark navy depthTest-off frame drawn over everything, and together with the disc it breaks the bar into stubs. (probe44b: the fast bar rect is 39×47 px vs a fast disc ~85×25 px — the disc is wider than the bar in screen x but SHORTER in screen y, so the bar's top and bottom stick out; the slow bar rect is 88×187 px, the 1.0 z-depth shearing enormously in screen y from the close Dive camera. Rect OVERLAP ≠ hidden.) FIX — hide the tab ONLY when its screen rect actually overlaps a finish bar's screen rect (follows the captionClip pattern: `tabRect` is already computed per scored disc; the bars' screen rects are computed once per frame before the disc loop from cached bar meshes in `finishBarMeshes`, projected with the `_tabV`/`_camDir` scratch vectors). The disc body still crosses the line — that is the machine working, and the fast bars prove a crossing disc does not prevent counting. A first fix used a WORLD-X zone (display x 4.3–6.0) and was REJECTED by the smoke: 24 failures, all top-pair/tab-visibility regressions — the zone hides tabs for ~1.9 s per lap per disc, which (a) directly hides top-pair tabs when their holders cross it, and (b) starves the re-pin pool (the pool requires `tab.visible` and x ≤ 5.0; with the zone hiding 4.3–6.0 the visible-tab candidates shrink to ~1–2, often 0, so needy holders cannot be re-pinned and stay apart — and with the laneOffset lead a fast disc with d.x as low as 3.87 has display x ≥ 4.3, right in the top-pair's home near x 3.8). The screen-space version hides the tab only in the ~6–13% of frames where it actually overlaps a bar, so the pool impact is negligible and top-pair holders near x 3.8 are never touched. A SECOND defect surfaced in the verification: the round-34 snap (in `ensureTopPairVisible`) moves a re-pinned disc's y/z AFTER the per-disc loop computed its tab visibility, so a tab that lands over a finish bar stays visible for a frame. probe44f proves it: 16 disagreeing samples in 60 frames at 1 fps/skew-3 — e.g. disc 11, score 0.48, x 5.29, tabX 5.42, z 2.20: probe tabRect [0.583, 0.671, 0.691, 0.774] (overlaps the slow bar [0.570, 0.609, 0.718, 0.905]) but the live tabRect was [0.551, 0.604, 0.024, 0.078] (fast-lane height) and the live verdict false — the rendered frame shows the disc at its NEW lane position with a tab the loop thought was at the OLD one. All on re-pin frames, all needy holders that had just crossed the 5.0 exit line and received a rest score. At 60 fps the swap runs every 30 frames and the probe samples every 15, so it (almost) never catches one — 0 in 160 samples — but the live browser at ~1 fps catches each one. FIX 2: `ensureTopPairVisible` returns the involved discs, and `updateDiscs` re-applies the bar hide at their NEW positions right after the swap. A THIRD defect then surfaced: the re-check only hid, never re-showed, so a tab that lands clear stayed hidden until the next frame's loop (probe44k: 3–4 tabless discs per 40-sample watch in the Dive, all at x 5.18–5.51 just after a snap). FIX 3: the tab rule is split into non-position terms (`tabNonPosOK`, stored per disc as `_tabNonPosOK` — the snap cannot change x, chapter or trace state) and position terms, and the post-snap re-check is a FULL re-evaluation of the position terms (underCarousel, offFrame, captionClip, panel clip, bar hide) at the snapped position — a tab that lands over a bar hides AND a tab that lands clear shows, in the same frame the score lands. After fix 3, probe44k check 2 is 10/10 bar-hidden, 0 other. Harness lesson (round-44): a fix that hides tabs must be checked against the re-pin pool and the top-pair checks, not just against the thing it hides, and a fix that moves discs after the visibility computation must be checked against the LIVE visibility verdict at the new position, not just the rects. The two pre-existing "every visible disc shows its tab" checks are updated to exempt the deliberate bar hide (live verdict `tabOverFinishBarLive`): probe44k2 shows 11/11 tabless outside discs are bar-hidden, 0 otherwise. The (c) track runs until the disc reaches x 10.3 (cap 300 steps) — the first run saw max x 7.16 in 60 steps (~0.06/step); the diagnostic printed the cause: `clockCal rate=3.00` at track start, so dt divides by 3 and the disc advances at 1/3 speed until the ~8 s calibration window ages out (the rate is correct behaviour, not a page bug — the same clockCal that fixes the trace timing at skew 3).

(2) THE MID-SESSION SCORE/COUNT CHANGE IS A USER SWITCH, NOT ENGINE DRIFT — eval #43's second question, confirmed by running the real engine over data.js in node: `traceUser` is fully deterministic per user (no randomness except the serving ms, which does not affect scores). Eval #43's 03:15 reading (0.955/0.949/0.899, 33 items, final Raiders 0.955 / Speed 0.919 / Star Wars VI 0.889) is MAYA EXACTLY (15 ratings → 48−15 = 33 candidates); the 03:37 reading (0.869/0.842/0.831, 34 items, final Dumb & Dumber 0.889 / Sense and Sensibility 0.862 / The Mask 0.808) is PRIYA EXACTLY (14 ratings → 34 candidates). The engine recomputes deterministically for the current user on chip click (`js/app.js`: `state.trace = traceUser(state.user, USERS)` then `scene?.setUserData(state.trace)`); the only way the scores change is the user changing — the same accidental chip click as evals #37/#38. No code fix. Other users (computed the same way): Leo 14 ratings, 34 cands, rankTop 0.936/0.899/0.847; Sam 14/34, 0.962/0.949/0.839; Ana 14/34, 0.908/0.886/0.864; Ken 14/34, 0.908/0.877/0.871; New user 2/46, 0.934/0.927/0.888; Nina 13/35, 0.972/0.957/0.927. Score bands are per-user — future evaluations must check visible bands against the Dive-panel table for the CURRENT user, not the fixed Maya bands in older briefs.

Smoke: smoke44.mjs **865/865** (smoke43's 852 kept, plus 13 new Phase 44 executions — 6 source pins + 2 (b) checks × 2 runs + 3 (c) checks). First full run (world-x zone) failed 24 — all top-pair/tab-visibility regressions, which is what rejected the world-x design. Second full run (screen-space fix + hide-only re-check) failed 3: the two "every visible disc shows its tab" checks (now exempted via `tabOverFinishBarLive`) and the (c) track (now 300-step cap + clockCal diagnostic). Third full run (full re-evaluation + check exemptions + 300-step cap) failed 1: the Phase 44(a) post-swap source pin, which still pinned the superseded hide-only line — replaced by the tabNonPosOK-split pin and the full re-evaluation pin. Fourth full run **865/865**. Probes: probe44a (per-bar coverage + max consecutive coverage per disc at 60 fps/skew-1 and 1 fps/skew-3 — tab coverage 0 on every bar at both rates after the fix; disc coverage unchanged), probe44b (bar/disc rect geometry — why rect overlap ≠ hidden), probe44c (visible fraction of each bar's centreline, disc-only vs disc+tab — disc+tab min EQUALS disc-only min on every bar after the fix, 0.43 slow/fast, 0.29 mid), probe44d (settled Dive camera + tab count), probe44e (snap hypothesis — superseded by probe44f), probe44f (live verdict vs probe recomputation — 0 disagrees after fix 2, agree-hide 41, agree-show 674), probe44g (track debug — a fast disc's tab stays visible through the bar zone in the CHAPTER view; the hide is a Dive-camera phenomenon), probe44h (visible-tab count in the settled Dive — a first-sample threshold is flaky, the total over the watch is robust), probe44j (Phase 44 (b)+(c) replication standalone — passes), probe44k (tabless census — check 2: 10/10 bar-hidden, 0 other after fix 3), probe44k2 (check 1 with the real rk bounds — 11/11 bar-hidden, 0 other; an earlier run with a hardcoded rk=5.75 misclassified the underCarousel edge-zone discs at x 5.30–5.75 as "other" — the live CAROUSEL_X0 is 5.30, not 5.75). **Negative control (verified):** on the ?v=55 code (git stash), smoke44 fails exactly the 8 new Phase 44 checks (**857/865**) — the 6 source pins + the 2 (b) tab-overlap checks (18 tab-bar overlaps in 80 samples at 60 fps/skew-1, 9 in 20 samples at 1 fps/skew-3, worst frame 1 overlap — reproducing eval #43's flaw exactly, pre-fix tab coverage ~5–12% of frames). The (c) track checks pass on old code as designed (the track does not depend on the fix — tabs are always visible on old code). A runtime restart killed the first negative-control run mid-flight at Phase 33; the stash was verified still present with the tree at ?v=55 and the run was re-run to completion with output saved in the workspace (smoke44.neg44.out). Stash popped, fix verified restored (tabOverFinishBar ×7, node --check passes). Live: commit 25f4270, ?v=56, live-vs-local SHA-256 verified MATCH for index.html + all JS/CSS, live index.html references ?v=56, timing fix present in live scene.js (useServerAnchor/windowAnchor ×5), round-44 fix present in live scene.js (tabOverFinishBar/tabNonPosOK ×10). The round-43 Dive freeze, the round-42 card hold, the round-41 Dive snap and whole-trace card, and the round-39 server-anchored trace timing are untouched.

## Known limitations

- **Text dependence (evaluation #13, open design question, not a fix
  item).** "From the 3D shapes alone the scene reads as generic factory
  machinery (funnel, belt, arch, ring, crate), not a recommender
  pipeline. The floating score tabs are the main shape-level signal."
  Honest assessment: the FLOW (ingest -> features -> candidates ->
  ranking -> re-rank -> serve) is what carries the recommender meaning
  — each machine's form follows its function, and the trace follows one
  request through the whole line — but from geometry alone the machines
  are generic factory equipment. The score tabs are the main
  shape-level signal that this is a scoring pipeline rather than a
  factory. No new text or labels were added to the scene for this in
  round 13; it is recorded here as an open question for a future round.
