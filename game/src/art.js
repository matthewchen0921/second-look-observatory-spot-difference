// art.js — painting primitives shared by every twin plate. Scenes are
// drawn in panel-local coordinates (560 x 420) so the same painter can
// fill the left picture, the right picture and the magnifier lens.

export const PANEL_W = 560;
export const PANEL_H = 420;

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function rect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function circ(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour, rot = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width = 2) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function ring(ctx, x, y, r, colour, width = 3) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function star(ctx, x, y, r, colour, points = 5) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const ang = -Math.PI / 2 + (i * Math.PI) / points;
    const px = x + Math.cos(ang) * rad;
    const py = y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function label(ctx, text, x, y, size, colour, align = "center", weight = "bold") {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}

export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function cat(ctx, x, y, scale, fur, opts = {}) {
  // A sitting cat, drawn the same on both plates unless a difference
  // recolours its collar or lifts its tail.
  ellipse(ctx, x, y, 20 * scale, 15 * scale, fur);
  circ(ctx, x - 14 * scale, y - 14 * scale, 11 * scale, fur);
  tri(ctx, x - 24 * scale, y - 20 * scale, x - 20 * scale, y - 32 * scale, x - 13 * scale, y - 22 * scale, fur);
  tri(ctx, x - 12 * scale, y - 23 * scale, x - 6 * scale, y - 33 * scale, x - 3 * scale, y - 20 * scale, fur);
  circ(ctx, x - 17 * scale, y - 15 * scale, 1.8 * scale, "#1c1c22");
  circ(ctx, x - 10 * scale, y - 15 * scale, 1.8 * scale, "#1c1c22");
  const tailLift = opts.tailUp ? -26 : -6;
  ctx.strokeStyle = fur;
  ctx.lineWidth = 6 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 18 * scale, y + 8 * scale);
  ctx.quadraticCurveTo(x + 34 * scale, y + 4 * scale, x + 30 * scale, y + tailLift * scale);
  ctx.stroke();
  if (opts.collar) {
    ctx.strokeStyle = opts.collar;
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.arc(x - 13 * scale, y - 6 * scale, 9 * scale, 0.3, 2.4);
    ctx.stroke();
    circ(ctx, x - 13 * scale, y + 3 * scale, 3 * scale, "#f2c14e");
  }
}

export function lampPost(ctx, x, y, h, bulb, post = "#2e3448") {
  rect(ctx, x - 3, y - h, 6, h, post);
  glow(ctx, x, y - h - 8, 42, "rgba(255,214,120,0.35)");
  circ(ctx, x, y - h - 8, 9, bulb);
  ring(ctx, x, y - h - 8, 11, post, 2.5);
  tri(ctx, x - 14, y - h - 16, x + 14, y - h - 16, x, y - h - 30, post);
}

// A row of book spines; `skip` leaves the gap a missing book makes.
export function bookRow(ctx, x, y, count, seedColours, skip = -1) {
  let bx = x;
  for (let i = 0; i < count; i += 1) {
    const w = 13 + ((i * 7) % 6);
    const h = 44 + ((i * 11) % 14);
    if (i !== skip) {
      rect(ctx, bx, y - h, w, h, seedColours[i % seedColours.length]);
      rect(ctx, bx + 2, y - h + 6, w - 4, 3, "rgba(255,240,200,0.75)");
    }
    bx += w + 3;
  }
  return bx;
}
