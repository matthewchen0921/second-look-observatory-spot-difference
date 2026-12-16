// scenes-b.js — plates III–V: the vintage station, the canopy laboratory
// and the winter library. Same contract as scenes-a.js: `twin` flips only
// the planted differences; seeded decoration is shared by both plates.

import {
  sky, rect, roundRect, circ, ellipse, tri, poly, line, ring, star,
  label, glow, cat, lampPost, bookRow,
} from "./art.js";
import { scatter } from "./rng.js";

export function paintStation(ctx, twin, seed) {
  sky(ctx, [[0, "#f2d5a0"], [0.5, "#e8b478"], [1, "#c98a5e"]]);
  glow(ctx, 84, 70, 76, "rgba(255,230,170,0.6)");
  circ(ctx, 84, 70, 30, "#fff0c0");
  // Station building and canopy roof.
  rect(ctx, 150, 108, 300, 170, "#a85a48");
  for (let r = 0; r < 6; r += 1) {
    for (let c = 0; c < 9; c += 1) {
      rect(ctx, 158 + c * 33 + (r % 2) * 14, 118 + r * 26, 26, 7, "rgba(120,60,44,0.45)");
    }
  }
  poly(ctx, [[128, 112], [300, 62], [472, 112]], "#5a4a5e");
  poly(ctx, [[128, 112], [472, 112], [492, 138], [108, 138]], "#6e5a72");
  for (const x of [140, 240, 360, 460]) rect(ctx, x, 138, 8, 150, "#4a3e50");
  // Clock: the twin runs an hour fast.
  circ(ctx, 300, 100, 27, "#f7efdc");
  ring(ctx, 300, 100, 27, "#4a3e50", 5);
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    circ(ctx, 300 + Math.cos(a) * 21, 100 + Math.sin(a) * 21, 2, "#4a3e50");
  }
  const hourAng = twin ? -Math.PI / 2 + (5 * Math.PI) / 6 : -Math.PI / 2 + (4 * Math.PI) / 6;
  line(ctx, 300, 100, 300 + Math.cos(hourAng) * 13, 100 + Math.sin(hourAng) * 13, "#2a2432", 4.5);
  line(ctx, 300, 100, 300, 82, "#2a2432", 3); // DIFFERENCE: clock hour
  circ(ctx, 300, 100, 3.5, "#c0392b");
  // Arched windows.
  for (const x of [188, 262, 336]) {
    roundRect(ctx, x, 158, 40, 66, 18, "#ffe2a8");
    line(ctx, x + 20, 158, x + 20, 224, "#a85a48", 4);
    line(ctx, x, 192, x + 40, 192, "#a85a48", 4);
  }
  // Platform sign: NORTH becomes SOUTH on the twin.
  roundRect(ctx, 404, 150, 104, 30, 5, "#2e4a5e");
  label(ctx, twin ? "SOUTH" : "NORTH", 456, 166, 19, "#ffe9c9"); // DIFFERENCE: sign
  // The train.
  rect(ctx, 36, 252, 430, 16, "#3a3f52");
  roundRect(ctx, 52, 196, 330, 62, 12, "#2e6e5e");
  roundRect(ctx, 52, 196, 330, 16, 8, "#3d8a76");
  rect(ctx, 382, 214, 74, 44, 6, "#25584c");
  rect(ctx, 404, 176, 20, 42, "#3a3f52");
  // Steam: three puffs, the twin makes a ring of the largest.
  circ(ctx, 414, 158, 13, "rgba(255,255,255,0.85)");
  circ(ctx, 436, 138, 17, "rgba(255,255,255,0.75)");
  if (twin) ring(ctx, 466, 112, 15, "rgba(255,255,255,0.9)", 7); // DIFFERENCE: steam ring
  else circ(ctx, 466, 112, 19, "rgba(255,255,255,0.65)");
  // Carriage windows; one passenger swaps hat for bare head.
  for (let i = 0; i < 5; i += 1) {
    const x = 72 + i * 62;
    roundRect(ctx, x, 216, 42, 34, 6, "#ffe2a8");
    circ(ctx, x + 21, 238, 9, "#e8b48a");
    if (i === 1 && !twin) { // DIFFERENCE: passenger hat
      rect(ctx, x + 8, 224, 26, 5, "#5a3a6e");
      rect(ctx, x + 13, 212, 16, 13, "#6e4a86");
    }
    if (i === 3) {
      rect(ctx, x + 9, 226, 24, 5, "#b83a3a");
      circ(ctx, x + 21, 224, 8, "#c94a4a");
    }
  }
  // Number plate: 7 becomes 1.
  circ(ctx, 322, 240, 15, "#f2c14e");
  label(ctx, twin ? "1" : "7", 322, 241, 19, "#3a2c14"); // DIFFERENCE: number plate
  for (const x of [92, 168, 268, 344, 424]) {
    circ(ctx, x, 278, 15, "#2a2432");
    circ(ctx, x, 278, 6, "#8a8fa8");
  }
  // Platform, tracks, bench with cat, luggage.
  rect(ctx, 0, 292, 560, 128, "#8a7a68");
  rect(ctx, 0, 292, 560, 10, "#a89478");
  for (let x = 8; x < 560; x += 34) rect(ctx, x, 300, 20, 6, "#6e5a44");
  line(ctx, 0, 302, 560, 302, "#c9ccd8", 3);
  // Poster on the wall: star becomes a moon.
  roundRect(ctx, 52, 140, 62, 84, 4, "#2e4a6e");
  if (twin) { // DIFFERENCE: poster emblem
    circ(ctx, 83, 172, 15, "#f7e7b4");
    circ(ctx, 91, 166, 12, "#2e4a6e");
  } else star(ctx, 83, 172, 17, "#f2c14e");
  label(ctx, "RIDE", 83, 204, 14, "#ffe9c9");
  label(ctx, "THE 7:04", 83, 218, 10, "#bcd2ea");
  // Bench and its cat: collar bell colour is not it — the tail lifts.
  rect(ctx, 330, 348, 120, 9, "#6b4a2c");
  rect(ctx, 330, 328, 120, 8, "#7a5636");
  rect(ctx, 338, 357, 9, 30, "#54391f");
  rect(ctx, 434, 357, 9, 30, "#54391f");
  cat(ctx, 392, 334, 0.95, "#e8913d", { tailUp: twin }); // DIFFERENCE: cat tail
  // Suitcases: the top strap changes colour.
  roundRect(ctx, 96, 352, 76, 48, 7, "#8a5a34");
  rect(ctx, 96, 368, 76, 9, twin ? "#3d8fa8" : "#b83a3a"); // DIFFERENCE: suitcase strap
  roundRect(ctx, 116, 320, 54, 34, 6, "#6e7a8a");
  rect(ctx, 138, 320, 9, 34, "#4a5468");
  // Lamp: warm bulb, green on the twin.
  lampPost(ctx, 520, 396, 128, twin ? "#7ae8a8" : "#ffd98a"); // DIFFERENCE: lamp bulb
  // Pigeons.
  for (const [x, y] of [[238, 388], [272, 398], [498, 372]]) {
    ellipse(ctx, x, y, 13, 9, "#8a93a8");
    circ(ctx, x + 11, y - 7, 6, "#6e7a92");
    tri(ctx, x + 16, y - 7, x + 23, y - 5, x + 16, y - 3, "#e8a33d");
    tri(ctx, x - 12, y, x - 24, y - 6, x - 22, y + 5, "#6e7a92");
  }
  for (const s of scatter(seed + 53, 30, 6, 396, 548, 18)) circ(ctx, s.x, s.y, 1.8, "rgba(60,48,36,0.35)");
}

export function paintCanopy(ctx, twin, seed) {
  sky(ctx, [[0, "#bfe8c8"], [0.5, "#7ac492"], [1, "#3e7a52"]]);
  glow(ctx, 496, 62, 80, "rgba(255,246,190,0.55)");
  circ(ctx, 496, 62, 27, "#fff3c4");
  // Layered canopy blobs.
  for (const s of scatter(seed + 59, 46, -20, -16, 600, 150)) {
    circ(ctx, s.x, s.y, 26 + s.tw * 30, s.tw > 0.5 ? "rgba(46,110,66,0.55)" : "rgba(72,150,92,0.5)");
  }
  // Trunks.
  for (const [x, w] of [[58, 30], [262, 38], [486, 30]]) {
    poly(ctx, [[x, 420], [x + 6, 120], [x + w - 6, 120], [x + w, 420]], "#5f4630");
    line(ctx, x + w / 2, 400, x + w / 2 - 4, 160, "rgba(40,28,18,0.4)", 4);
  }
  // Treehouse laboratory.
  rect(ctx, 196, 196, 168, 118, "#a87a4e");
  for (let i = 0; i < 5; i += 1) line(ctx, 196, 220 + i * 22, 364, 220 + i * 22, "rgba(90,60,34,0.5)", 3);
  poly(ctx, [[182, 200], [280, 138], [378, 200]], "#6e8a4a");
  poly(ctx, [[182, 200], [378, 200], [364, 216], [196, 216]], "#5a7440");
  roundRect(ctx, 262, 248, 38, 66, 16, "#4a3421");
  circ(ctx, 292, 282, 3.5, "#f2c14e");
  // Round window with a flask inside: liquid changes colour.
  circ(ctx, 228, 244, 21, "#dff2e2");
  ring(ctx, 228, 244, 21, "#6b4a2c", 5);
  poly(ctx, [[222, 232], [234, 232], [240, 254], [216, 254]], "rgba(255,255,255,0.65)");
  poly(ctx, [[220, 244], [236, 244], [240, 254], [216, 254]], twin ? "#e5484d" : "#3d8fa8");
  // DIFFERENCE above: flask liquid.
  circ(ctx, 328, 244, 21, "#ffe9b8");
  ring(ctx, 328, 244, 21, "#6b4a2c", 5);
  line(ctx, 328, 223, 328, 265, "#6b4a2c", 3);
  line(ctx, 307, 244, 349, 244, "#6b4a2c", 3);
  // Sign: leaf emblem becomes a beetle dot pattern.
  roundRect(ctx, 206, 320, 66, 30, 5, "#5f4630");
  label(ctx, "LAB", 228, 336, 16, "#ffe9c9");
  if (twin) { circ(ctx, 254, 330, 4, "#f2c14e"); circ(ctx, 262, 340, 4, "#f2c14e"); }
  else ellipse(ctx, 258, 335, 9, 5, "#7ac492", -0.6); // DIFFERENCE: sign emblem
  // Rope bridge: one plank is painted blue on the twin.
  for (let i = 0; i < 9; i += 1) {
    const x = 356 + i * 23;
    const y = 330 + Math.sin(i / 8 * Math.PI) * 16;
    rect(ctx, x, y, 19, 8, twin && i === 4 ? "#3d8fa8" : "#8a6238"); // DIFFERENCE: plank
  }
  ctx.strokeStyle = "#6b4a2c";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(352, 318);
  ctx.quadraticCurveTo(448, 352, 548, 314);
  ctx.stroke();
  // Parrot on a branch: wing recolours.
  line(ctx, 84, 196, 196, 172, "#5f4630", 9);
  ellipse(ctx, 140, 150, 20, 30, "#3da86e", 0.25);
  circ(ctx, 152, 120, 15, "#57cc8a");
  tri(ctx, 164, 118, 182, 126, 163, 134, "#e8a33d");
  circ(ctx, 156, 117, 3, "#1c1c22");
  ellipse(ctx, 132, 152, 13, 24, twin ? "#7a4ab8" : "#e5484d", 0.35); // DIFFERENCE: parrot wing
  poly(ctx, [[126, 176], [140, 176], [132, 224]], "#2e7a9e");
  // Hanging firefly jar: glow turns violet.
  line(ctx, 448, 96, 448, 128, "#4a3421", 3);
  glow(ctx, 448, 152, 42, twin ? "rgba(180,120,255,0.45)" : "rgba(255,230,140,0.5)");
  roundRect(ctx, 432, 128, 32, 44, 9, "rgba(255,255,255,0.35)");
  rect(ctx, 438, 120, 20, 10, "#8a6238");
  for (const s of scatter(seed + 61, 9, 438, 136, 20, 28)) {
    circ(ctx, s.x, s.y, 2.6, twin ? "#d8b4ff" : "#ffe98a"); // DIFFERENCE: fireflies
  }
  // Vine flower near the roof: pink, or white on the twin.
  ctx.strokeStyle = "#3e7a52";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(392, 60);
  ctx.quadraticCurveTo(404, 110, 392, 150);
  ctx.stroke();
  for (let i = 0; i < 6; i += 1) {
    circ(ctx, 392 + Math.cos(i * 1.047) * 9, 158 + Math.sin(i * 1.047) * 9, 6.5, twin ? "#ffffff" : "#ff8fb3");
  }
  circ(ctx, 392, 158, 5, "#f2c14e"); // DIFFERENCE: vine flower
  // Butterfly: wing spots vanish.
  ellipse(ctx, 482, 246, 17, 11, "#b88ae8", -0.6);
  ellipse(ctx, 482, 268, 15, 10, "#9a6ed0", 0.6);
  ellipse(ctx, 510, 246, 17, 11, "#b88ae8", 0.6);
  ellipse(ctx, 510, 268, 15, 10, "#9a6ed0", -0.6);
  ellipse(ctx, 496, 257, 4, 14, "#3a2c4a");
  if (!twin) { // DIFFERENCE: butterfly spots
    circ(ctx, 480, 244, 4, "#ffe9a8");
    circ(ctx, 512, 244, 4, "#ffe9a8");
    circ(ctx, 482, 268, 3, "#ffe9a8");
    circ(ctx, 510, 268, 3, "#ffe9a8");
  }
  // Frog on a lily leaf: crown appears on the twin.
  ellipse(ctx, 120, 382, 62, 17, "#4da866");
  ellipse(ctx, 104, 356, 24, 16, "#57b86e");
  circ(ctx, 92, 342, 8, "#57b86e");
  circ(ctx, 112, 342, 8, "#57b86e");
  circ(ctx, 92, 341, 3.4, "#1c1c22");
  circ(ctx, 112, 341, 3.4, "#1c1c22");
  ctx.strokeStyle = "#2e6e42";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(102, 354, 9, 0.25, Math.PI - 0.25);
  ctx.stroke();
  if (twin) poly(ctx, [[94, 334], [98, 322], [103, 332], [108, 322], [112, 334]], "#f2c14e");
  // DIFFERENCE above: frog crown.
  // Mushrooms: spots count changes.
  for (const [x, y, s] of [[516, 386, 1], [540, 398, 0.7], [36, 402, 0.85]]) {
    rect(ctx, x - 5 * s, y - 16 * s, 10 * s, 18 * s, "#f0e6d2");
    ctx.fillStyle = "#c94a4a";
    ctx.beginPath();
    ctx.arc(x, y - 14 * s, 17 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    circ(ctx, x - 7 * s, y - 22 * s, 3 * s, "#fff");
    circ(ctx, x + 6 * s, y - 26 * s, 2.6 * s, "#fff");
    if (!(twin && x === 516)) circ(ctx, x + 1 * s, y - 18 * s, 2.4 * s, "#fff");
    // DIFFERENCE above: mushroom spot (largest cap).
  }
  // Ladder and crates.
  line(ctx, 226, 420, 244, 318, "#6b4a2c", 6);
  line(ctx, 258, 420, 270, 318, "#6b4a2c", 6);
  for (let i = 0; i < 5; i += 1) line(ctx, 232 + i * 2, 398 - i * 20, 262 + i, 398 - i * 20, "#8a6238", 5);
  roundRect(ctx, 300, 378, 44, 38, 4, "#a87a4e");
  line(ctx, 300, 378, 344, 416, "#7a5636", 4);
  line(ctx, 344, 378, 300, 416, "#7a5636", 4);
  for (const s of scatter(seed + 67, 34, 8, 300, 544, 112)) {
    ellipse(ctx, s.x, s.y, 9, 4.5, "rgba(46,110,66,0.5)", s.tw * 2);
  }
}

export function paintLibrary(ctx, twin, seed) {
  sky(ctx, [[0, "#4a3428"], [1, "#33241c"]]);
  // Wallpaper dots.
  for (const s of scatter(seed + 71, 70, 8, 8, 544, 300)) {
    circ(ctx, s.x, s.y, 2, "rgba(230,200,160,0.16)");
  }
  rect(ctx, 0, 352, 560, 68, "#5a4030");
  for (let x = 0; x < 560; x += 56) line(ctx, x, 352, x - 18, 420, "rgba(40,26,18,0.5)", 3);
  // Window with snowman outside: his scarf changes colour.
  roundRect(ctx, 36, 52, 128, 168, 8, "#22304e");
  for (const s of scatter(seed + 73, 40, 44, 60, 112, 120)) circ(ctx, s.x, s.y, s.r, "#eef4ff");
  circ(ctx, 100, 196, 26, "#f4f8ff");
  circ(ctx, 100, 158, 18, "#f4f8ff");
  circ(ctx, 94, 154, 2.6, "#222");
  circ(ctx, 106, 154, 2.6, "#222");
  tri(ctx, 100, 158, 118, 162, 100, 165, "#e8913d");
  rect(ctx, 84, 172, 32, 9, twin ? "#3d8fa8" : "#e5484d"); // DIFFERENCE: snowman scarf
  rect(ctx, 106, 180, 9, 22, twin ? "#3d8fa8" : "#c93a3e");
  line(ctx, 100, 52, 100, 220, "#6b4a2c", 6);
  line(ctx, 36, 136, 164, 136, "#6b4a2c", 6);
  ring(ctx, 100, 136, 64, "#6b4a2c", 7);
  // Garland across the top: one bulb changes colour.
  ctx.strokeStyle = "#3e7a52";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(180, 40);
  ctx.quadraticCurveTo(370, 96, 548, 36);
  ctx.stroke();
  const bulbColours = ["#e5484d", "#f2c14e", "#57cc8a", "#5aa8e8", "#ff8fb3"];
  for (let i = 0; i < 11; i += 1) {
    const t = i / 10;
    const x = 190 + t * 348;
    const y = 44 + Math.sin(t * Math.PI) * 34;
    const colour = twin && i === 5 ? "#ffffff" : bulbColours[i % bulbColours.length];
    glow(ctx, x, y + 8, 17, "rgba(255,220,150,0.30)");
    circ(ctx, x, y + 8, 5.5, colour); // DIFFERENCE: garland bulb (middle)
  }
  // Fireplace: stocking colour swaps.
  rect(ctx, 196, 226, 150, 126, "#7a4a3a");
  for (let r = 0; r < 5; r += 1) {
    for (let c = 0; c < 4; c += 1) rect(ctx, 204 + c * 36 + (r % 2) * 16, 234 + r * 24, 30, 8, "rgba(90,48,36,0.55)");
  }
  rect(ctx, 186, 214, 170, 16, "#6b4a2c");
  poly(ctx, [[232, 352], [232, 276], [271, 256], [310, 276], [310, 352]], "#2a1a12");
  glow(ctx, 271, 318, 62, "rgba(255,150,60,0.45)");
  for (const [x, h, c] of [[252, 44, "#e86a2e"], [271, 58, "#f28c3d"], [290, 40, "#e86a2e"], [271, 34, "#ffd98a"]]) {
    poly(ctx, [[x - 13, 348], [x, 348 - h], [x + 13, 348]], c);
  }
  rect(ctx, 240, 344, 62, 10, "#4a2e1c", );
  // Stockings on the mantel.
  for (const [x, c] of [[216, "#e5484d"], [262, twin ? "#3d8fa8" : "#57cc8a"], [308, "#f2c14e"]]) {
    poly(ctx, [[x, 230], [x + 16, 230], [x + 16, 256], [x + 26, 264], [x + 24, 276], [x + 4, 274], [x, 262]], c);
    rect(ctx, x, 228, 16, 8, "#f4f1e6");
  } // DIFFERENCE: middle stocking
  // Bookshelf: one book is missing on the twin.
  rect(ctx, 384, 108, 150, 244, "#5a4030");
  const palette = ["#b84a4a", "#4a7ab8", "#4ab87a", "#b88a4a", "#7a4ab8", "#c96a8a"];
  for (let shelf = 0; shelf < 3; shelf += 1) {
    const y = 178 + shelf * 66;
    bookRow(ctx, 394, y, 7, palette, twin && shelf === 0 ? 4 : -1);
    rect(ctx, 388, y, 142, 8, "#6b4a2c");
  } // DIFFERENCE: missing book, top shelf
  // Portrait above the shelf: the sitter gains a hat.
  roundRect(ctx, 424, 30, 74, 92, 5, "#c9a24e");
  roundRect(ctx, 432, 38, 58, 76, 4, "#3a4a6e");
  circ(ctx, 461, 72, 17, "#e8b48a");
  poly(ctx, [[438, 114], [448, 90], [474, 90], [484, 114]], "#5a3a6e");
  circ(ctx, 455, 70, 2.4, "#222");
  circ(ctx, 467, 70, 2.4, "#222");
  if (twin) { // DIFFERENCE: portrait hat
    rect(ctx, 440, 52, 42, 6, "#2a2432");
    rect(ctx, 449, 34, 24, 20, "#3a3448");
  }
  // Grandfather clock: pendulum swings to the other side.
  rect(ctx, 352, 196, 44, 156, "#6b4a2c");
  circ(ctx, 374, 222, 17, "#f7efdc");
  ring(ctx, 374, 222, 17, "#4a3421", 4);
  line(ctx, 374, 222, 374, 210, "#2a2432", 3);
  line(ctx, 374, 222, 384, 228, "#2a2432", 3);
  roundRect(ctx, 362, 248, 24, 84, 8, "#3a2a1c");
  const swing = twin ? 10 : -10; // DIFFERENCE: pendulum side
  line(ctx, 374, 252, 374 + swing, 306, "#c9a24e", 3.5);
  circ(ctx, 374 + swing, 312, 8, "#f2c14e");
  // Armchair with cushion: cushion pattern loses its star.
  roundRect(ctx, 52, 292, 104, 76, 18, "#7a3a4e");
  roundRect(ctx, 40, 316, 30, 52, 13, "#8a4660");
  roundRect(ctx, 138, 316, 30, 52, 13, "#8a4660");
  roundRect(ctx, 78, 312, 52, 44, 10, "#e8dcc0");
  if (!twin) star(ctx, 104, 334, 13, "#c94a6e"); // DIFFERENCE: cushion star
  // Side table, teapot and cup: cup colour changes.
  rect(ctx, 196, 336, 74, 9, "#6b4a2c");
  rect(ctx, 204, 345, 9, 44, "#54391f");
  rect(ctx, 254, 345, 9, 44, "#54391f");
  ellipse(ctx, 222, 322, 20, 15, "#3d8fa8");
  tri(ctx, 240, 318, 256, 310, 242, 328, "#3d8fa8");
  circ(ctx, 222, 306, 5, "#2e6e84");
  roundRect(ctx, 248, 322, 18, 14, 4, twin ? "#e5484d" : "#f4f1e6"); // DIFFERENCE: cup
  // Rug and sleeping cat: collar appears on the twin.
  ellipse(ctx, 300, 392, 150, 24, "#8a3a4e");
  ellipse(ctx, 300, 392, 118, 17, "#a84a62");
  cat(ctx, 330, 384, 1.0, "#4a4f66", twin ? { collar: "#f2c14e" } : {});
  // DIFFERENCE above: cat collar.
  // Reading lamp by the armchair.
  lampPost(ctx, 176, 396, 96, "#ffd98a", "#4a3421");
}
