// render.js — the observatory frame around the twin plates: the big
// remaining counter, timer/score/streak, found rings on both pictures,
// hint ring, magnifier lens, keyboard cursor and every overlay screen.

import { PANEL_W, PANEL_H, roundRect, circ, ring, label, star } from "./art.js";
import { LEVELS, TOTAL_DIFFS } from "./levels.js";

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANELS = [
  { x: 36, y: 148, w: PANEL_W, h: PANEL_H, name: "ORIGINAL" },
  { x: 684, y: 148, w: PANEL_W, h: PANEL_H, name: "TWIN" },
];
export const UI = {
  play: [490, 556, 300, 58],
  help: [490, 626, 300, 44],
  hint: [36, 596, 150, 48],
  lens: [198, 596, 150, 48],
  pause: [932, 596, 150, 48],
  menu: [1094, 596, 150, 48],
  resume: [490, 380, 300, 56],
  next: [490, 540, 300, 58],
  again: [490, 540, 300, 58],
};

export function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function button(ctx, rect, text, hot) {
  const [x, y, w, h] = rect;
  roundRect(ctx, x, y, w, h, 12, hot ? "#e8a33d" : "#2a3352");
  ctx.strokeStyle = hot ? "#ffe9a8" : "#54679c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.stroke();
  label(ctx, text, x + w / 2, y + h / 2 + 1, 19, hot ? "#2a1c08" : "#e8ecf8");
}

function drawPanel(ctx, state, panel, twin, now) {
  const level = LEVELS[state.levelIdx];
  ctx.save();
  roundRect(ctx, panel.x - 6, panel.y - 6, panel.w + 12, panel.h + 12, 14, "#c9a24e");
  roundRect(ctx, panel.x - 2, panel.y - 2, panel.w + 4, panel.h + 4, 10, "#141a2e");
  ctx.beginPath();
  ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 8);
  ctx.clip();
  ctx.translate(panel.x, panel.y);
  level.paint(ctx, twin, state.seed);
  ctx.restore();
  roundRect(ctx, panel.x + 14, panel.y + 12, 118, 28, 8, "rgba(16,20,38,0.82)");
  label(ctx, panel.name, panel.x + 73, panel.y + 27, 15, "#ffe9a8");
  // Found rings on BOTH pictures, numbered in find order.
  state.foundOrder.forEach((diffIdx, order) => {
    const d = level.diffs[diffIdx];
    const x = panel.x + d.x;
    const y = panel.y + d.y;
    const pulse = 1 + Math.sin(now / 280 + order) * 0.05;
    ring(ctx, x, y, (d.r + 7) * pulse, "#e5484d", 4.5);
    ring(ctx, x, y, (d.r + 7) * pulse, "rgba(255,255,255,0.65)", 1.6);
    circ(ctx, x + d.r + 4, y - d.r - 4, 13, "#e5484d");
    label(ctx, String(order + 1), x + d.r + 4, y - d.r - 3, 15, "#ffffff");
  });
  if (state.hintIdx >= 0 && now < state.hintUntil) {
    const d = level.diffs[state.hintIdx];
    ctx.setLineDash([10, 8]);
    ring(ctx, panel.x + d.x, panel.y + d.y, 74 + Math.sin(now / 160) * 8, "#ffd23d", 4);
    ctx.setLineDash([]);
  }
  for (const mark of state.wrongMarks) {
    if (mark.panel !== (twin ? 1 : 0)) continue;
    const age = (now - mark.at) / 900;
    if (age > 1) continue;
    ctx.globalAlpha = 1 - age;
    const x = panel.x + mark.x;
    const y = panel.y + mark.y;
    ctx.strokeStyle = "#ff5a5a";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

function drawLens(ctx, state) {
  if (!state.lens || !state.mouse.inside) return;
  const panel = PANELS[state.mouse.panel];
  const level = LEVELS[state.levelIdx];
  const lx = state.mouse.x;
  const ly = state.mouse.y;
  ctx.save();
  ctx.beginPath();
  ctx.arc(lx, ly, 88, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(lx, ly);
  ctx.scale(1.9, 1.9);
  ctx.translate(-(lx - panel.x), -(ly - panel.y));
  level.paint(ctx, state.mouse.panel === 1, state.seed);
  ctx.restore();
  ring(ctx, lx, ly, 88, "#c9a24e", 6);
  ring(ctx, lx, ly, 94, "rgba(20,26,46,0.8)", 3);
  label(ctx, "2×", lx + 66, ly - 66, 18, "#ffe9a8");
}

function drawHud(ctx, state, now) {
  const level = LEVELS[state.levelIdx];
  const remaining = level.diffs.length - state.found.size;
  label(ctx, "SECOND LOOK OBSERVATORY", 36, 34, 24, "#f2e3bb", "left");
  label(ctx, level.title, 36, 64, 19, "#aebadd", "left", "normal");
  label(ctx, level.sub, 36, 90, 15, "#7e8ab0", "left", "normal");
  // The remaining counter: huge, centre-top, always visible.
  const pulse = 1 + Math.sin(now / 300) * 0.03;
  ctx.save();
  ctx.translate(640, 58);
  ctx.scale(pulse, pulse);
  roundRect(ctx, -150, -42, 300, 84, 20, remaining === 0 ? "#2e7a4e" : "#e5484d");
  ctx.strokeStyle = "#ffe9a8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-150, -42, 300, 84, 20);
  ctx.stroke();
  label(ctx, `${remaining} REMAINING`, 0, -12, 36, "#ffffff");
  label(ctx, `found ${state.found.size} of ${level.diffs.length} differences`, 0, 20, 16, "#ffe3e3", "center", "normal");
  ctx.restore();
  level.diffs.forEach((d, i) => {
    const x = 640 + (i - (level.diffs.length - 1) / 2) * 30;
    circ(ctx, x, 122, 9, state.found.has(i) ? "#57cc8a" : "#2a3352");
    ring(ctx, x, 122, 9, "#54679c", 2);
    if (state.found.has(i)) label(ctx, "✓", x, 123, 12, "#0e2a1a");
  });
  const urgent = state.timeLeft <= 30 && state.mode === "play";
  label(ctx, `⏱ ${fmtTime(state.timeLeft)}`, 1244, 36, 30, urgent ? "#ff7a7a" : "#f2e3bb", "right");
  label(ctx, `score ${state.score}`, 1244, 68, 19, "#aebadd", "right", "normal");
  label(ctx, state.streak > 1 ? `streak ×${state.streak} 🔥` : `plate ${state.levelIdx + 1} of ${LEVELS.length}`,
    1244, 94, 16, state.streak > 1 ? "#ffb35c" : "#7e8ab0", "right", "normal");
  if (urgent) {
    ctx.fillStyle = `rgba(229,72,77,${0.10 + Math.sin(now / 140) * 0.06})`;
    ctx.fillRect(0, 0, VIEW_W, 8);
  }
}

function drawBottom(ctx, state, now) {
  button(ctx, UI.hint, "💡 Hint (H) −15s", false);
  button(ctx, UI.lens, state.lens ? "🔍 Lens ON (Z)" : "🔍 Lens (Z)", state.lens);
  button(ctx, UI.pause, "⏸ Pause (P)", false);
  button(ctx, UI.menu, "☰ Plates", false);
  if (state.message && now < state.messageUntil) {
    label(ctx, state.message, 640, 620, 21, "#ffe9a8");
  } else {
    label(ctx, "Click either picture where the twin disagrees · wrong click −5s",
      640, 620, 17, "#8e9ac0", "center", "normal");
  }
  label(ctx, "arrows/WASD move the brass cursor · Tab switches picture · Enter marks · M mute",
    640, 686, 15, "#5e6a90", "center", "normal");
  if (state.cursor.visible && state.mode === "play") {
    const panel = PANELS[state.cursor.panel];
    const x = panel.x + state.cursor.x;
    const y = panel.y + state.cursor.y;
    ring(ctx, x, y, 20, "#f2c14e", 3.5);
    circ(ctx, x, y, 3, "#f2c14e");
    for (const [dx, dy] of [[0, -30], [0, 30], [-30, 0], [30, 0]]) circ(ctx, x + dx, y + dy, 3, "#f2c14e");
  }
  for (const p of state.particles) {
    const age = (now - p.at) / 750;
    if (age > 1) continue;
    ctx.globalAlpha = 1 - age;
    star(ctx, p.x + p.vx * age * 60, p.y + p.vy * age * 60 - age * 26, 7 * (1 - age) + 2, "#ffd23d", 4);
    ctx.globalAlpha = 1;
  }
}

function overlayCard(ctx, title, lines) {
  ctx.fillStyle = "rgba(10,13,26,0.72)";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  roundRect(ctx, 390, 110, 500, 500, 22, "#1a2138");
  ctx.strokeStyle = "#c9a24e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(390, 110, 500, 500, 22);
  ctx.stroke();
  label(ctx, title, 640, 166, 35, "#f2e3bb");
  lines.forEach((text, i) => {
    label(ctx, text, 640, 218 + i * 33, 19, "#c6cfe8", "center", "normal");
  });
}

function drawTitle(ctx, state) {
  overlayCard(ctx, "Second Look Observatory", [
    "The Twin Plates — five pairs of pictures,",
    `${TOTAL_DIFFS} small lies hiding between them.`,
    "",
    ...LEVELS.map((level, i) =>
      `${["I", "II", "III", "IV", "V"][i]}  ${level.title.split("· ")[1]} — ${level.diffs.length} differences${state.grades[i] ? `   grade ${state.grades[i]}` : ""}`),
    "",
    state.best > 0 ? `best score ${state.best}` : "Click either picture to mark a find.",
  ]);
  button(ctx, UI.play, "▶  Open the plates", true);
  button(ctx, UI.help, "How to play", false);
}

function drawHelp(ctx) {
  overlayCard(ctx, "How to play", [
    "Two near-identical pictures sit side by side.",
    "Click either one where the twin disagrees.",
    "Found differences ring BOTH pictures, numbered,",
    "and the red counter of how many remain ticks down.",
    "",
    "Wrong click: −5 seconds, streak broken.",
    "Hint (H): rings a region, whispers a clue, −15s.",
    "Lens (Z): a 2× magnifier follows your mouse.",
    "Keyboard: arrows/WASD, Tab, Enter. P pause, M mute.",
    "Clear a plate for its grade, S down to D.",
  ]);
  button(ctx, UI.resume, "Back", true);
}

function drawCleared(ctx, state) {
  const level = LEVELS[state.levelIdx];
  const last = state.levelIdx === LEVELS.length - 1;
  overlayCard(ctx, last ? "All plates reconciled!" : "Plate reconciled!", [
    `${level.title} — all ${level.diffs.length} found.`,
    "",
    `time left  ${fmtTime(state.timeLeft)}      mistakes  ${state.mistakes}`,
    `hints  ${state.hintsUsed}      score  ${state.score}${state.best > 0 ? `      best  ${state.best}` : ""}`,
    "",
    last ? "The archivist is satisfied. Every lie confessed."
      : `Next: ${LEVELS[state.levelIdx + 1].title}`,
  ]);
  circ(ctx, 640, 458, 40, "#c9a24e");
  circ(ctx, 640, 458, 33, "#1a2138");
  label(ctx, state.lastGrade, 640, 460, 44, "#ffd23d");
  button(ctx, last ? UI.again : UI.next, last ? "↻  Play again" : "Next plate ▶", true);
}

// One frame: plates, lens, HUD, bottom bar, then any overlay screen.
export function drawGame(ctx, state, now) {
  ctx.fillStyle = "#10131f";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 70; i += 1) {
    circ(ctx, (i * 173 + 41) % VIEW_W, (i * 97 + 23) % VIEW_H,
      i % 5 === 0 ? 1.8 : 1.1, "rgba(200,214,255,0.35)");
  }
  drawPanel(ctx, state, PANELS[0], false, now);
  drawPanel(ctx, state, PANELS[1], true, now);
  drawLens(ctx, state);
  drawHud(ctx, state, now);
  drawBottom(ctx, state, now);
  if (state.mode === "title") drawTitle(ctx, state);
  else if (state.mode === "help") drawHelp(ctx);
  else if (state.mode === "pause") {
    overlayCard(ctx, "Paused", ["The plates wait. The clock holds its breath."]);
    button(ctx, UI.resume, "▶  Resume", true);
  } else if (state.mode === "cleared" || state.mode === "final") drawCleared(ctx, state);
  else if (state.mode === "timeup") {
    overlayCard(ctx, "Time's up", [
      `${LEVELS[state.levelIdx].diffs.length - state.found.size} differences still hidden.`,
      "The rings show what you found. Try the plate again.",
    ]);
    button(ctx, UI.next, "↻  Retry this plate", true);
  }
}
