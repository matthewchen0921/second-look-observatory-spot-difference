// scenes-a.js — plates I and II: the aurora observatory and the oasis
// caravan. Each painter takes `twin`: false paints the original plate,
// true paints the twin with its planted differences. Everything else —
// seeded stars included — is identical, so the hunt stays fair.

import {
  sky, rect, roundRect, circ, ellipse, tri, poly, line, ring, star,
  label, glow, cat, bookRow,
} from "./art.js";
import { scatter } from "./rng.js";

export function paintObservatory(ctx, twin, seed) {
  sky(ctx, [[0, "#0d1430"], [0.55, "#1b2a52"], [1, "#2c3a63"]]);
  for (const s of scatter(seed + 11, 90, 8, 8, 544, 210)) {
    circ(ctx, s.x, s.y, s.r, s.tw > 0.8 ? "#ffe9a8" : "#dfe8ff");
  }
  // Aurora ribbons.
  for (const [off, colour] of [[0, "rgba(72,230,170,0.20)"], [26, "rgba(90,180,255,0.16)"], [52, "rgba(180,120,255,0.12)"]]) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(0, 60 + off);
    ctx.bezierCurveTo(150, 10 + off, 330, 120 + off, 560, 40 + off);
    ctx.lineTo(560, 84 + off);
    ctx.bezierCurveTo(330, 160 + off, 150, 54 + off, 0, 104 + off);
    ctx.closePath();
    ctx.fill();
  }
  // Constellation: the twin gains a sixth star.
  const cons = [[96, 66], [132, 48], [168, 74], [196, 52], [228, 84]];
  for (let i = 0; i < cons.length - 1; i += 1) {
    line(ctx, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], "rgba(200,220,255,0.5)", 1.5);
  }
  for (const [x, y] of cons) star(ctx, x, y, 6, "#fff3c4", 4);
  if (twin) star(ctx, 258, 62, 7, "#fff3c4", 4); // DIFFERENCE: extra star
  // Moon: crescent on the original, full on the twin.
  glow(ctx, 472, 72, 62, "rgba(255,240,190,0.30)");
  circ(ctx, 472, 72, 27, "#f7e7b4");
  if (!twin) circ(ctx, 486, 63, 23, "#16224a"); // DIFFERENCE: moon phase
  circ(ctx, 462, 82, 4, "rgba(190,170,110,0.5)");
  // Snowy ridge and observatory dome.
  poly(ctx, [[0, 300], [90, 252], [190, 292], [300, 246], [420, 290], [560, 258], [560, 420], [0, 420]], "#26335c");
  poly(ctx, [[0, 330], [140, 296], [300, 326], [440, 300], [560, 324], [560, 420], [0, 420]], "#1c2747");
  rect(ctx, 196, 196, 168, 150, "#3a466e");
  rect(ctx, 196, 196, 168, 14, "#4a5a8a");
  ctx.fillStyle = "#54679c";
  ctx.beginPath();
  ctx.arc(280, 198, 86, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  rect(ctx, 268, 104, 24, 96, "#141c38"); // dome slit
  // Beacon: amber on the original, red on the twin.
  glow(ctx, 280, 100, 34, twin ? "rgba(255,90,90,0.45)" : "rgba(255,200,90,0.45)");
  circ(ctx, 280, 100, 7, twin ? "#ff5a5a" : "#ffc85a"); // DIFFERENCE: beacon colour
  // Telescope leaning out of the slit.
  ctx.save();
  ctx.translate(300, 214);
  ctx.rotate(-0.62);
  roundRect(ctx, -14, -118, 28, 118, 8, "#8a5a34");
  roundRect(ctx, -14, -118, 28, 20, 8, "#c98f4e");
  circ(ctx, 0, -108, 9, "#bfe3ff");
  // Star emblem on the tube: present only on the original.
  if (!twin) star(ctx, 0, -58, 10, "#f2c14e"); // DIFFERENCE: missing emblem
  ctx.restore();
  line(ctx, 300, 214, 262, 300, "#5a4632", 7);
  line(ctx, 300, 214, 338, 300, "#5a4632", 7);
  line(ctx, 300, 214, 300, 306, "#5a4632", 7);
  // Warm windows.
  for (const [x, y] of [[222, 238], [316, 238], [222, 292], [316, 292]]) {
    roundRect(ctx, x, y, 26, 34, 10, "#ffd98a");
    line(ctx, x + 13, y, x + 13, y + 34, "#3a466e", 3);
  }
  // Star chart pinned by the door: ringed planet loses its ring.
  roundRect(ctx, 58, 222, 76, 96, 4, "#efe3c2");
  circ(ctx, 96, 258, 17, "#7a6fd0");
  if (!twin) { // DIFFERENCE: planet ring
    ctx.strokeStyle = "#c98f4e";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(96, 258, 30, 9, -0.35, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (const s of scatter(seed + 23, 16, 66, 230, 60, 80)) circ(ctx, s.x, s.y, 1.6, "#5a6a9a");
  label(ctx, "PLATE I", 96, 304, 11, "#5a4a2a");
  // Gauge on the wall: needle points elsewhere on the twin.
  circ(ctx, 452, 222, 24, "#efe3c2");
  ring(ctx, 452, 222, 24, "#8a5a34", 4);
  const ang = twin ? -2.2 : -0.7; // DIFFERENCE: gauge needle
  line(ctx, 452, 222, 452 + Math.cos(ang) * 17, 222 + Math.sin(ang) * 17, "#c0392b", 3.5);
  circ(ctx, 452, 222, 3.5, "#333");
  // Desk with books and a mug; the top book changes colour.
  rect(ctx, 96, 356, 150, 10, "#6b4a2c");
  rect(ctx, 106, 366, 10, 40, "#54391f");
  rect(ctx, 226, 366, 10, 40, "#54391f");
  bookRow(ctx, 108, 356, 5, ["#b84a4a", "#4a7ab8", "#4ab87a", "#b88a4a", twin ? "#7a4ab8" : "#d0d6e4"]);
  // DIFFERENCE above: last book recoloured on the twin.
  roundRect(ctx, 196, 330, 22, 26, 4, "#e5484d");
  ctx.strokeStyle = "#e5484d";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(222, 343, 8, -1.2, 1.2);
  ctx.stroke();
  // Owl on a perch: eyes open, or winking on the twin.
  line(ctx, 420, 338, 492, 338, "#6b4a2c", 6);
  rect(ctx, 452, 338, 8, 68, "#54391f");
  ellipse(ctx, 456, 306, 24, 30, "#8a6a4a");
  ellipse(ctx, 456, 314, 15, 20, "#d9c2a0");
  circ(ctx, 447, 292, 8, "#fff");
  circ(ctx, 465, 292, 8, "#fff");
  circ(ctx, 447, 292, 3.6, "#1c1c22");
  if (twin) line(ctx, 459, 292, 471, 292, "#1c1c22", 3); // DIFFERENCE: owl winks
  else circ(ctx, 465, 292, 3.6, "#1c1c22");
  tri(ctx, 452, 300, 460, 300, 456, 307, "#e8a33d");
  // Snow ground sparkle and a path of lanterns.
  for (const s of scatter(seed + 37, 60, 6, 356, 548, 58)) circ(ctx, s.x, s.y, s.r, "rgba(220,232,255,0.8)");
  for (const x of [392, 500]) {
    rect(ctx, x, 368, 5, 34, "#2e3448");
    glow(ctx, x + 2, 362, 30, "rgba(255,214,120,0.35)");
    circ(ctx, x + 2, 362, 7, "#ffd98a");
  }
  // The observatory cat supervises both plates identically.
  cat(ctx, 330, 392, 0.85, "#3a3f52", { collar: "#e5484d" });
}

export function paintOasis(ctx, twin, seed) {
  sky(ctx, [[0, "#f7b267"], [0.45, "#f4845f"], [0.75, "#c65d7b"], [1, "#7a4a6e"]]);
  glow(ctx, 448, 92, 90, "rgba(255,220,150,0.55)");
  circ(ctx, 448, 92, 36, "#ffe3a3");
  for (const s of scatter(seed + 41, 26, 10, 10, 300, 90)) circ(ctx, s.x, s.y, 1.6, "rgba(255,255,255,0.75)");
  // Distant dunes.
  poly(ctx, [[0, 268], [140, 214], [300, 258], [440, 222], [560, 256], [560, 420], [0, 420]], "#d98a5a");
  poly(ctx, [[0, 318], [180, 278], [360, 312], [560, 286], [560, 420], [0, 420]], "#c4744a");
  // Pool.
  ellipse(ctx, 150, 372, 128, 34, "#3d8fa8");
  ellipse(ctx, 150, 366, 112, 27, "#57b8cc");
  for (const s of scatter(seed + 43, 22, 60, 348, 180, 36)) {
    line(ctx, s.x, s.y, s.x + 16, s.y, "rgba(255,255,255,0.55)", 2);
  }
  // Palms. The left palm carries coconuts; the twin drops one.
  function palm(x, y, h, lean) {
    ctx.strokeStyle = "#7a5230";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h);
    ctx.stroke();
    const tx = x + lean;
    const ty = y - h;
    for (let i = 0; i < 7; i += 1) {
      const a = -Math.PI * 0.95 + i * 0.42;
      ctx.strokeStyle = i % 2 ? "#3e8a52" : "#4da866";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * 44, ty + Math.sin(a) * 30 - 14,
        tx + Math.cos(a) * 72, ty + Math.sin(a) * 44 + 18);
      ctx.stroke();
    }
    return [tx, ty];
  }
  const [px, py] = palm(96, 356, 196, 34);
  circ(ctx, px - 10, py + 12, 8, "#6b4a2c");
  circ(ctx, px + 8, py + 14, 8, "#7a5636");
  if (!twin) circ(ctx, px - 1, py + 22, 8, "#5f4026"); // DIFFERENCE: missing coconut
  palm(508, 344, 150, -30);
  palm(452, 360, 108, 22);
  // Tent with a flag: triangle on the original, swallowtail on the twin.
  poly(ctx, [[356, 348], [432, 238], [508, 348]], "#e8dcc0");
  poly(ctx, [[398, 348], [432, 282], [466, 348]], "#4a3a52");
  line(ctx, 356, 348, 432, 238, "#b8a888", 4);
  line(ctx, 508, 348, 432, 238, "#b8a888", 4);
  rect(ctx, 430, 196, 4, 44, "#6b4a2c");
  if (twin) poly(ctx, [[434, 198], [468, 206], [456, 212], [468, 220], [434, 226]], "#e5484d");
  else tri(ctx, 434, 198, 470, 212, 434, 226, "#e5484d"); // DIFFERENCE: flag shape
  // Camel resting by the pool; its saddle blanket is re-dyed.
  ellipse(ctx, 292, 330, 62, 30, "#c99a63");
  ellipse(ctx, 276, 302, 26, 20, "#c99a63");
  ellipse(ctx, 316, 304, 22, 17, "#bd8f58");
  ctx.strokeStyle = "#c99a63";
  ctx.lineWidth = 17;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(238, 322);
  ctx.quadraticCurveTo(212, 286, 222, 256);
  ctx.stroke();
  ellipse(ctx, 228, 250, 19, 12, "#c99a63", -0.4);
  circ(ctx, 222, 246, 3, "#2a2018");
  tri(ctx, 238, 238, 244, 224, 248, 240, "#bd8f58");
  rect(ctx, 252, 348, 13, 34, "#bd8f58");
  rect(ctx, 326, 348, 13, 34, "#bd8f58");
  roundRect(ctx, 258, 288, 66, 30, 6, twin ? "#3d8fa8" : "#b83a5e"); // DIFFERENCE: blanket
  for (let i = 0; i < 4; i += 1) {
    star(ctx, 272 + i * 15, 303, 5, "#ffe9a8", 4);
  }
  // Signpost: the twin's board points the other way and re-letters.
  rect(ctx, 66, 282, 7, 72, "#6b4a2c");
  roundRect(ctx, 34, 268, 76, 24, 4, "#8a6238");
  label(ctx, twin ? "WELLS" : "OASIS", 72, 281, 14, "#ffe9c9"); // DIFFERENCE: sign text
  // Clay jars, one stripe changes.
  function jar(x, y, stripe) {
    ellipse(ctx, x, y, 19, 24, "#b8643c");
    rect(ctx, x - 8, y - 32, 16, 12, "#a55732");
    rect(ctx, x - 19, y - 4, 38, 7, stripe);
  }
  jar(196, 384, twin ? "#3d8fa8" : "#f2c14e"); // DIFFERENCE: jar stripe
  jar(238, 392, "#7a4a6e");
  // Hanging lantern between palms: warm, or green on the twin.
  line(ctx, 474, 268, 474, 292, "#4a3a2a", 3);
  glow(ctx, 474, 306, 36, twin ? "rgba(120,255,170,0.4)" : "rgba(255,200,90,0.45)");
  roundRect(ctx, 462, 292, 24, 30, 8, twin ? "#57cc8a" : "#ffc85a"); // DIFFERENCE: lantern
  // Cactus with a flower that vanishes on the twin.
  roundRect(ctx, 24, 316, 22, 74, 11, "#3e8a52");
  roundRect(ctx, 8, 338, 14, 34, 7, "#357a47");
  roundRect(ctx, 46, 330, 14, 40, 7, "#357a47");
  if (!twin) { // DIFFERENCE: cactus flower
    for (let i = 0; i < 5; i += 1) {
      circ(ctx, 35 + Math.cos(i * 1.256) * 7, 310 + Math.sin(i * 1.256) * 7, 5, "#ff8fb3");
    }
    circ(ctx, 35, 310, 4, "#ffe3a3");
  }
  // Duck on the pool: scarf appears on the twin.
  ellipse(ctx, 118, 362, 20, 12, "#f4f1e6");
  circ(ctx, 134, 350, 9, "#f4f1e6");
  tri(ctx, 141, 350, 154, 354, 141, 358, "#e8a33d");
  circ(ctx, 136, 348, 2, "#222");
  ellipse(ctx, 114, 360, 11, 7, "#ddd6c2", -0.3);
  if (twin) rect(ctx, 126, 354, 14, 6, "#e5484d"); // DIFFERENCE: duck scarf
  // Woven rug with a missing diamond.
  poly(ctx, [[330, 392], [430, 392], [452, 416], [312, 416]], "#8a3a5e");
  for (let i = 0; i < 4; i += 1) {
    if (twin && i === 2) continue; // DIFFERENCE: rug diamond
    const x = 348 + i * 26;
    poly(ctx, [[x, 396], [x + 9, 404], [x, 412], [x - 9, 404]], "#f2c14e");
  }
  cat(ctx, 520, 392, 0.8, "#e8e2d2", {});
}
