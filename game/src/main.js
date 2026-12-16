// main.js — game state and input. Owns the hunt: marking differences on
// either plate, wrong-click penalties, hints, streaks, grades, the
// keyboard cursor, and ?shot= staging for the maker's screenshots.

import { LEVELS, gradeFor } from "./levels.js";
import { drawGame, PANELS, UI, VIEW_W, VIEW_H } from "./render.js";
import { ChimeBox } from "./audio.js";
import { pickSeedFromUrl } from "./rng.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");
const chimes = new ChimeBox();
const params = new URLSearchParams(location.search);

const state = {
  mode: "title",
  levelIdx: 0,
  seed: pickSeedFromUrl(location.search),
  found: new Set(),
  foundOrder: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsUsed: 0,
  timeLeft: LEVELS[0].seconds,
  hintIdx: -1,
  hintUntil: 0,
  message: "",
  messageUntil: 0,
  grades: [null, null, null, null, null],
  lastGrade: "S",
  best: Number(localStorage.getItem("second-look-best") || 0),
  lens: false,
  mouse: { x: 0, y: 0, panel: 0, inside: false },
  cursor: { panel: 0, x: 280, y: 210, visible: false },
  wrongMarks: [],
  particles: [],
};

function say(text) {
  statusEl.textContent = text;
}

function flash(text, now, ms = 3200) {
  state.message = text;
  state.messageUntil = now + ms;
  say(text);
}

function startLevel(idx, keepScore) {
  state.levelIdx = idx;
  state.found = new Set();
  state.foundOrder = [];
  state.streak = 0;
  state.mistakes = 0;
  state.hintsUsed = 0;
  state.timeLeft = LEVELS[idx].seconds;
  state.hintIdx = -1;
  state.wrongMarks = [];
  state.particles = [];
  if (!keepScore) state.score = 0;
  state.mode = "play";
  flash(`${LEVELS[idx].title}: ${LEVELS[idx].diffs.length} differences to find.`, performance.now());
}

function burst(panelIdx, d, now) {
  const panel = PANELS[panelIdx];
  for (let i = 0; i < 14; i += 1) {
    const a = (i / 14) * Math.PI * 2;
    state.particles.push({
      x: panel.x + d.x, y: panel.y + d.y,
      vx: Math.cos(a) * 1.6, vy: Math.sin(a) * 1.6, at: now,
    });
  }
}

function mark(panelIdx, localX, localY, now) {
  if (state.mode !== "play") return;
  const level = LEVELS[state.levelIdx];
  let hit = -1;
  let hitDist = Infinity;
  level.diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - localX, d.y - localY);
    if (dist <= d.r + 10 && dist < hitDist) { hit = i; hitDist = dist; }
  });
  if (hit >= 0 && state.found.has(hit)) {
    flash("Already ringed — that lie confessed.", now, 1600);
    return;
  }
  if (hit >= 0) {
    state.found.add(hit);
    state.foundOrder.push(hit);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 150 + (state.streak - 1) * 25;
    state.score += gained;
    if (state.hintIdx === hit) state.hintIdx = -1;
    chimes.found(state.streak - 1);
    burst(panelIdx, level.diffs[hit], now);
    const remaining = level.diffs.length - state.found.size;
    flash(`✓ ${level.diffs[hit].name}  +${gained} · ${remaining} remaining`, now);
    if (remaining === 0) clearLevel(now);
    return;
  }
  state.mistakes += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.score = Math.max(0, state.score - 50);
  state.wrongMarks.push({ panel: panelIdx, x: localX, y: localY, at: now });
  chimes.wrong();
  flash("✗ No difference there — −5s, streak broken.", now, 2200);
  if (state.timeLeft <= 0) state.mode = "timeup";
}

function clearLevel(now) {
  const level = LEVELS[state.levelIdx];
  state.score += Math.ceil(state.timeLeft) * 5;
  state.lastGrade = gradeFor(level, state.timeLeft, state.mistakes, state.hintsUsed);
  state.grades[state.levelIdx] = state.lastGrade;
  if (state.score > state.best) {
    state.best = state.score;
    localStorage.setItem("second-look-best", String(state.best));
  }
  state.mode = state.levelIdx === LEVELS.length - 1 ? "final" : "cleared";
  chimes.cleared();
  say(`Plate reconciled. Grade ${state.lastGrade}. Score ${state.score}.`);
}

function useHint(now) {
  if (state.mode !== "play") return;
  const level = LEVELS[state.levelIdx];
  const unfound = level.diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!unfound.length) return;
  state.hintIdx = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = now + 6000;
  state.hintsUsed += 1;
  state.timeLeft = Math.max(0, state.timeLeft - 15);
  state.score = Math.max(0, state.score - 100);
  chimes.hint();
  flash(`💡 ${level.diffs[state.hintIdx].hint} (−15s)`, now, 6000);
  if (state.timeLeft <= 0) state.mode = "timeup";
}

function inRect(x, y, rect) {
  return x >= rect[0] && x <= rect[0] + rect[2] && y >= rect[1] && y <= rect[1] + rect[3];
}

function toView(event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * VIEW_W,
    y: ((event.clientY - box.top) / box.height) * VIEW_H,
  };
}

canvas.addEventListener("pointermove", (event) => {
  const { x, y } = toView(event);
  state.mouse.x = x;
  state.mouse.y = y;
  state.mouse.inside = PANELS.some((p, i) => {
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
      state.mouse.panel = i;
      return true;
    }
    return false;
  });
});

canvas.addEventListener("pointerdown", (event) => {
  chimes.wake();
  const { x, y } = toView(event);
  const now = performance.now();
  if (state.mode === "title") {
    if (inRect(x, y, UI.play)) { chimes.click(); startLevel(0, false); }
    else if (inRect(x, y, UI.help)) { chimes.click(); state.mode = "help"; }
    return;
  }
  if (state.mode === "help" || state.mode === "pause") {
    if (inRect(x, y, UI.resume)) { chimes.click(); state.mode = state.mode === "help" ? "title" : "play"; }
    return;
  }
  if (state.mode === "cleared") {
    if (inRect(x, y, UI.next)) { chimes.click(); startLevel(state.levelIdx + 1, true); }
    return;
  }
  if (state.mode === "final") {
    if (inRect(x, y, UI.again)) { chimes.click(); state.grades = [null, null, null, null, null]; startLevel(0, false); }
    return;
  }
  if (state.mode === "timeup") {
    if (inRect(x, y, UI.next)) { chimes.click(); startLevel(state.levelIdx, true); }
    return;
  }
  if (inRect(x, y, UI.hint)) { useHint(now); return; }
  if (inRect(x, y, UI.lens)) { state.lens = !state.lens; chimes.click(); return; }
  if (inRect(x, y, UI.pause)) { state.mode = "pause"; chimes.click(); return; }
  if (inRect(x, y, UI.menu)) { state.mode = "title"; chimes.click(); return; }
  PANELS.forEach((panel, i) => {
    if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
      state.cursor.visible = false;
      mark(i, x - panel.x, y - panel.y, now);
    }
  });
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const now = performance.now();
  chimes.wake();
  if (key === "tab") {
    event.preventDefault();
    state.cursor.panel = 1 - state.cursor.panel;
    state.cursor.visible = true;
    return;
  }
  const step = event.shiftKey ? 28 : 13;
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  };
  if (moves[key] && state.mode === "play") {
    event.preventDefault();
    state.cursor.visible = true;
    state.cursor.x = Math.min(552, Math.max(8, state.cursor.x + moves[key][0]));
    state.cursor.y = Math.min(412, Math.max(8, state.cursor.y + moves[key][1]));
    return;
  }
  if ((key === "enter" || key === " ") && state.mode === "play") {
    event.preventDefault();
    state.cursor.visible = true;
    mark(state.cursor.panel, state.cursor.x, state.cursor.y, now);
  } else if (key === "enter" && state.mode === "title") startLevel(0, false);
  else if (key === "h") useHint(now);
  else if (key === "z") state.lens = !state.lens;
  else if (key === "p" || key === "escape") {
    if (state.mode === "play") state.mode = "pause";
    else if (state.mode === "pause") state.mode = "play";
  } else if (key === "m") flash(chimes.toggleMute() ? "Muted." : "Sound on.", now, 1400);
});

// ?shot= staging: real gameplay states for the maker's screenshots —
// several differences ringed, several still unfound, counter visible.
function stageShot(name) {
  const shots = {
    cover: { level: 0, found: [0, 2, 4], score: 475, streak: 3, time: 196 },
    oasis: { level: 1, found: [2, 3, 6, 8], score: 1450, streak: 4, time: 171 },
    station: { level: 2, found: [0, 1, 4], score: 2300, streak: 3, time: 158 },
    library: { level: 4, found: [0, 2, 6, 8], score: 3900, streak: 4, time: 121 },
  };
  const shot = shots[name];
  if (!shot) return false;
  startLevel(shot.level, true);
  state.found = new Set(shot.found);
  state.foundOrder = [...shot.found];
  state.score = shot.score;
  state.streak = shot.streak;
  state.timeLeft = shot.time;
  state.message = "";
  state.messageUntil = 0;
  if (name === "station") {
    state.lens = true;
    state.mouse = { x: PANELS[1].x + 300, y: PANELS[1].y + 100, panel: 1, inside: true };
  }
  return true;
}
if (!stageShot(params.get("shot"))) say("Second Look Observatory. Press Enter or Open the plates.");

// Test hooks for headless play-testing (read-only state + mark by index).
window.__secondLook = { state, startLevel, mark, useHint, LEVELS };

// The clock only runs during play; staged screenshots hold still.
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (state.mode === "play" && !params.get("shot")) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.mode = "timeup";
      say("Time's up.");
    }
  }
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 1000);
  state.particles = state.particles.filter((p) => now - p.at < 800);
  drawGame(ctx, state, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
