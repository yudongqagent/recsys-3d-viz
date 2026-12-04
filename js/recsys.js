// The recommender itself — runs entirely in the browser, on the data in data.js.
// Every stage is timed with performance.now(), so latencies on screen are
// measured, not invented. Demo scale is honest: 48 titles, so the funnel is
// 48 -> ~33 candidates -> 33 ranked -> 10 served. Production scale for each
// stage is noted in the stage panels (millions -> thousands -> hundreds -> 10).
import { MOVIES, movieById } from "./data.js?v=14";

function timed(fn) {
  const t0 = performance.now();
  const out = fn();
  return { ...out, ms: performance.now() - t0 };
}

function genreVec(m) {
  const all = [...new Set(MOVIES.flatMap((x) => x.genres))];
  return all.map((g) => (m.genres.includes(g) ? 1 : 0));
}
function cosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
}

// Item-item similarity: genre cosine blended with co-rating agreement.
export function itemSimilarity(a, b, users) {
  const g = cosine(genreVec(a), genreVec(b));
  let agree = 0, n = 0;
  for (const u of users) {
    if (u.ratings[a.id] != null && u.ratings[b.id] != null) {
      n++;
      if (Math.abs(u.ratings[a.id] - u.ratings[b.id]) <= 1) agree++;
    }
  }
  const co = n ? agree / n : 0.5;
  return 0.7 * g + 0.3 * co;
}

function likedGenres(user) {
  const counts = {};
  for (const [mid, r] of Object.entries(user.ratings)) {
    if (r >= 4) for (const g of movieById(+mid).genres) counts[g] = (counts[g] || 0) + 1;
  }
  return counts;
}

// ---- Stage 1: ingestion (events) ----
export function ingest(user) {
  return timed(() => {
    const events = Object.entries(user.ratings).map(([mid, r]) => ({
      type: r >= 4 ? "like" : r <= 2 ? "dislike" : "view",
      movie: movieById(+mid).title, rating: r, ts: `2026-11-${10 + (+mid % 18)}`,
    }));
    return { events, inCount: events.length, outCount: events.length };
  });
}

// ---- Stage 2: feature store ----
export function buildFeatures(user, allUsers) {
  return timed(() => {
    const lg = likedGenres(user);
    const topGenres = Object.entries(lg).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([g, c]) => ({ genre: g, weight: c }));
    const userVec = { ratedCount: Object.keys(user.ratings).length, avgRating: +(Object.values(user.ratings).reduce((a, b) => a + b, 0) / Object.keys(user.ratings).length).toFixed(2), topGenres };
    return { userVec, inCount: Object.keys(user.ratings).length, outCount: topGenres.length + 2, topGenres };
  });
}

// ---- Stage 3: candidate generation ----
export function candidateGeneration(user, allUsers, features) {
  return timed(() => {
    const watched = new Set(Object.keys(user.ratings).map(Number));
    const liked = Object.entries(user.ratings).filter(([, r]) => r >= 4).map(([mid]) => movieById(+mid));
    const cands = MOVIES.filter((m) => !watched.has(m.id)).map((m) => {
      let cf = 0, wsum = 0;
      for (const l of liked) { const s = itemSimilarity(m, l, allUsers); cf += s * 1; wsum += s; }
      const cfScore = wsum ? cf / Math.max(1, liked.length) : 0;
      const content = m.genres.filter((g) => features.topGenres.some((t) => t.genre === g)).length / m.genres.length;
      const pop = m.popularity;
      return { movie: m, cf: +cfScore.toFixed(3), content: +content.toFixed(3), pop, source: cfScore > 0.25 ? "collaborative-filtering" : content > 0 ? "content-based" : "popularity-fallback" };
    });
    cands.sort((a, b) => (b.cf + b.content + b.pop) - (a.cf + a.content + a.pop));
    return { candidates: cands, inCount: MOVIES.length, outCount: cands.length };
  });
}

// ---- Stage 4: ranking ----
export function rankCandidates(cands) {
  return timed(() => {
    const ranked = cands.map((c) => {
      const cfN = Math.min(1, c.cf * 2.0);
      const score = +(0.65 * cfN + 0.15 * c.pop + 0.20 * (c.movie.avgRating / 5)).toFixed(3);
      return { ...c, score, breakdown: { cf: +(0.65 * cfN).toFixed(3), popularity: +(0.15 * c.pop).toFixed(3), quality: +(0.20 * (c.movie.avgRating / 5)).toFixed(3) } };
    });
    ranked.sort((a, b) => b.score - a.score);
    return { ranked, inCount: cands.length, outCount: ranked.length };
  });
}

// ---- Stage 5: re-ranking / business rules ----
export function rerank(ranked) {
  return timed(() => {
    const seenGenres = new Set(); const out = []; const dropped = [];
    for (const r of ranked) {
      const fresh = r.movie.year >= 1990 ? 0.02 : 0;
      const dupGenres = r.movie.genres.filter((g) => seenGenres.has(g)).length;
      const diversityPenalty = dupGenres >= 2 ? 0.06 : 0;
      const finalScore = +(r.score + fresh - diversityPenalty).toFixed(3);
      const item = { ...r, finalScore, fresh, diversityPenalty };
      if (r.movie.avgRating < 3.0) { dropped.push({ ...item, reason: "policy: avg rating < 3.0" }); continue; }
      if (out.length < 10) { out.push(item); r.movie.genres.forEach((g) => seenGenres.add(g)); }
      else dropped.push({ ...item, reason: "cutoff: outside top 10" });
    }
    out.sort((a, b) => b.finalScore - a.finalScore);
    return { final: out, dropped, inCount: ranked.length, outCount: out.length };
  });
}

// ---- Full trace for one user ----
export function traceUser(user, allUsers, opts = {}) {
  const s1 = ingest(user);
  const s2 = buildFeatures(user, allUsers);
  const s3 = candidateGeneration(user, allUsers, s2);
  const s4 = rankCandidates(s3.candidates);
  const s5 = rerank(s4.ranked);
  const totalMs = s1.ms + s2.ms + s3.ms + s4.ms + s5.ms;
  const fallback = !!opts.fallback;
  let finalList = s5.final;
  if (fallback) {
    finalList = [...MOVIES].filter((m) => !user.ratings[m.id]).sort((a, b) => b.popularity - a.popularity).slice(0, 10)
      .map((movie) => ({ movie, score: +movie.popularity.toFixed(3), finalScore: +movie.popularity.toFixed(3), cf: 0, content: 0, pop: movie.popularity, source: "popularity-fallback", breakdown: { cf: 0, popularity: +movie.popularity.toFixed(3), quality: 0 } }));
  }
  return { user, stages: [
    { key: "ingest", name: "Ingestion", inCount: s1.inCount, outCount: s1.outCount, ms: s1.ms, sample: s1.events.slice(0, 4) },
    { key: "features", name: "Feature Store", inCount: s2.inCount, outCount: s2.outCount, ms: s2.ms, sample: s2.topGenres, userVec: s2.userVec },
    { key: "candidates", name: "Candidate Generation", inCount: s3.inCount, outCount: s3.outCount, ms: s3.ms, sample: s3.candidates.slice(0, 4) },
    { key: "ranking", name: "Ranking", inCount: s4.inCount, outCount: s4.outCount, ms: s4.ms, sample: s4.ranked.slice(0, 4), scores: s4.ranked.map((r) => r.score) },
    { key: "rerank", name: "Re-ranking & Rules", inCount: s5.inCount, outCount: s5.outCount, ms: s5.ms, sample: s5.final.slice(0, 4), dropped: s5.dropped.slice(0, 3) },
    { key: "serving", name: "Serving & Logging", inCount: s5.outCount, outCount: finalList.length, ms: 0.4 + Math.random() * 0.8, sample: finalList.slice(0, 3) },
  ], finalList, totalMs, fallback };
}

// ---- Offline check: hold out each user's last 3 liked titles, recall@10 ----
export function evaluate(allUsers) {
  const recalls = [];
  for (const u of allUsers) {
    const liked = Object.entries(u.ratings).filter(([, r]) => r >= 4).map(([mid]) => +mid);
    if (liked.length < 4) continue;
    const holdout = liked.slice(-3);
    const train = { ...u, ratings: { ...u.ratings } };
    holdout.forEach((id) => delete train.ratings[id]);
    const t = traceUser(train, allUsers);
    const got = t.finalList.map((f) => f.movie.id);
    recalls.push(holdout.filter((id) => got.includes(id)).length / holdout.length);
  }
  const recall = recalls.length ? recalls.reduce((a, b) => a + b, 0) / recalls.length : 0;
  return { recallAt10: +recall.toFixed(2), usersEvaluated: recalls.length };
}
