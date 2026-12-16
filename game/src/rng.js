// rng.js — deterministic decoration. A seeded generator paints the same
// stars, snow and fireflies on both twin plates, so only the planted
// differences ever disagree. ?seed= reseeds it; screenshots pin a seed.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededRange(seed, count, lo, hi) {
  const next = mulberry32(seed);
  const out = [];
  for (let i = 0; i < count; i += 1) out.push(lo + next() * (hi - lo));
  return out;
}

// Scatter points inside a box, identical for a given seed on both panels.
export function scatter(seed, count, x, y, w, h) {
  const next = mulberry32(seed);
  const pts = [];
  for (let i = 0; i < count; i += 1) {
    pts.push({ x: x + next() * w, y: y + next() * h, r: 0.6 + next() * 1.9, tw: next() });
  }
  return pts;
}

// The default seed is the competition date, so first paint is stable.
export function pickSeedFromUrl(search) {
  const params = new URLSearchParams(search || "");
  const raw = Number(params.get("seed"));
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 20261216;
}
