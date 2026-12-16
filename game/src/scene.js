// Fairground painting: one bold silhouette per catalogue object, drawn
// large on a calm three-band backdrop (sky, sea, sand) that is pixel-
// identical on both twins, so every visible change is a real meddle.
function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke();
}
function box(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width;
  ctx.lineCap = "round"; ctx.stroke();
}
const INK = "#17324a", CREAM = "#fff7e0", SAND = "#f6d488";
const PAINTERS = {
  wheel(ctx, c, s) {
    ring(ctx, 0, -s * 0.15, s * 0.82, c, s * 0.14);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const x = Math.cos(a) * s * 0.82, y = -s * 0.15 + Math.sin(a) * s * 0.82;
      line(ctx, 0, -s * 0.15, x, y, INK, s * 0.07);
      circle(ctx, x, y, s * 0.17, i % 2 ? "#f2b705" : "#1d7fd1");
    }
    circle(ctx, 0, -s * 0.15, s * 0.16, CREAM);
    line(ctx, -s * 0.55, s, 0, -s * 0.1, INK, s * 0.13);
    line(ctx, s * 0.55, s, 0, -s * 0.1, INK, s * 0.13);
  },
  carousel(ctx, c, s) {
    tri(ctx, -s, -s * 0.25, s, -s * 0.25, 0, -s * 1.05, c);
    tri(ctx, -s * 0.45, -s * 0.25, s * 0.45, -s * 0.25, 0, -s * 1.05, CREAM);
    circle(ctx, 0, -s * 1.08, s * 0.14, "#e63946");
    box(ctx, -s * 0.08, -s * 0.25, s * 0.16, s * 1.05, INK);
    for (const x of [-0.62, 0, 0.62]) {
      line(ctx, x * s, -s * 0.25, x * s, s * 0.8, INK, s * 0.06);
      ctx.beginPath();
      ctx.ellipse(x * s, s * 0.45, s * 0.3, s * 0.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = x === 0 ? "#e63946" : "#1d7fd1"; ctx.fill();
      circle(ctx, x * s + s * 0.3, s * 0.28, s * 0.13, x === 0 ? "#e63946" : "#1d7fd1");
    }
    box(ctx, -s, s * 0.82, s * 2, s * 0.18, c);
  },
  clock(ctx, c, s) {
    box(ctx, -s * 0.42, -s * 0.55, s * 0.84, s * 1.55, c);
    tri(ctx, -s * 0.58, -s * 0.55, s * 0.58, -s * 0.55, 0, -s * 1.1, "#c21807");
    circle(ctx, 0, -s * 0.12, s * 0.36, CREAM);
    ring(ctx, 0, -s * 0.12, s * 0.36, INK, s * 0.07);
    line(ctx, 0, -s * 0.12, 0, -s * 0.4, INK, s * 0.09);
    line(ctx, 0, -s * 0.12, s * 0.24, -s * 0.02, INK, s * 0.09);
    box(ctx, -s * 0.16, s * 0.45, s * 0.32, s * 0.55, INK);
  },
  lighthouse(ctx, c, s) {
    ctx.beginPath();
    ctx.moveTo(-s * 0.42, s); ctx.lineTo(-s * 0.26, -s * 0.55);
    ctx.lineTo(s * 0.26, -s * 0.55); ctx.lineTo(s * 0.42, s);
    ctx.closePath(); ctx.fillStyle = CREAM; ctx.fill();
    box(ctx, -s * 0.37, s * 0.28, s * 0.74, s * 0.34, c);
    box(ctx, -s * 0.31, -s * 0.32, s * 0.62, s * 0.3, c);
    box(ctx, -s * 0.3, -s * 0.85, s * 0.6, s * 0.3, INK);
    circle(ctx, 0, -s * 0.7, s * 0.15, "#f2b705");
    tri(ctx, -s * 0.42, -s * 0.85, s * 0.42, -s * 0.85, 0, -s * 1.15, c);
  },
  ferry(ctx, c, s) {
    box(ctx, -s * 0.55, -s * 0.45, s * 1.1, s * 0.55, CREAM);
    box(ctx, -s * 0.35, -s * 0.8, s * 0.7, s * 0.38, c);
    for (const x of [-0.35, -0.05, 0.25])
      box(ctx, x * s, -s * 0.32, s * 0.2, s * 0.24, "#2196c9");
    ctx.beginPath();
    ctx.moveTo(-s, s * 0.1); ctx.lineTo(s, s * 0.1);
    ctx.lineTo(s * 0.72, s * 0.72); ctx.lineTo(-s * 0.72, s * 0.72);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    line(ctx, -s, s * 0.88, s, s * 0.88, "#2196c9", s * 0.12);
  },
  tram(ctx, c, s) {
    box(ctx, -s * 0.95, -s * 0.62, s * 1.9, s * 1.05, c);
    box(ctx, -s * 0.95, -s * 0.82, s * 1.9, s * 0.22, INK);
    for (const x of [-0.68, -0.24, 0.2, 0.64])
      box(ctx, x * s - s * 0.14, -s * 0.45, s * 0.28, s * 0.42, CREAM);
    box(ctx, -s * 0.95, s * 0.18, s * 1.9, s * 0.16, "#f2b705");
    circle(ctx, -s * 0.55, s * 0.62, s * 0.2, INK);
    circle(ctx, s * 0.55, s * 0.62, s * 0.2, INK);
    line(ctx, -s, s * 0.85, s, s * 0.85, INK, s * 0.08);
  },
  fountain(ctx, c, s) {
    for (const dx of [-0.55, -0.28, 0, 0.28, 0.55]) {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.55);
      ctx.quadraticCurveTo(dx * s * 1.5, -s * 1.05, dx * s * 1.7, s * 0.25);
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.1; ctx.stroke();
    }
    circle(ctx, 0, -s * 0.62, s * 0.16, c);
    box(ctx, -s * 0.09, -s * 0.55, s * 0.18, s * 0.85, INK);
    ctx.beginPath();
    ctx.ellipse(0, s * 0.5, s * 0.98, s * 0.34, 0, 0, Math.PI);
    ctx.fillStyle = c; ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, s * 0.5, s * 0.98, s * 0.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#bfe8f7"; ctx.fill();
  },
  icecart(ctx, c, s) {
    tri(ctx, -s, -s * 0.35, s, -s * 0.35, 0, -s * 1.05, c);
    tri(ctx, -s * 0.4, -s * 0.35, s * 0.4, -s * 0.35, 0, -s * 1.05, CREAM);
    box(ctx, -s * 0.78, -s * 0.3, s * 1.56, s * 0.85, CREAM);
    box(ctx, -s * 0.78, s * 0.28, s * 1.56, s * 0.27, c);
    tri(ctx, -s * 0.14, s * 0.18, s * 0.14, s * 0.18, 0, -s * 0.22, SAND);
    circle(ctx, 0, -s * 0.28, s * 0.17, "#e63946");
    circle(ctx, -s * 0.5, s * 0.72, s * 0.2, INK);
    circle(ctx, s * 0.5, s * 0.72, s * 0.2, INK);
  },
  tent(ctx, c, s) {
    tri(ctx, -s, s * 0.85, s, s * 0.85, 0, -s * 0.95, c);
    tri(ctx, -s * 0.42, s * 0.85, s * 0.42, s * 0.85, 0, -s * 0.95, CREAM);
    tri(ctx, -s * 0.24, s * 0.85, s * 0.24, s * 0.85, 0, -s * 0.05, INK);
    line(ctx, 0, -s * 0.95, 0, -s * 1.25, INK, s * 0.07);
    tri(ctx, 0, -s * 1.25, s * 0.45, -s * 1.12, 0, -s * 0.98, "#f2b705");
  },
  kite(ctx, c, s) {
    tri(ctx, 0, -s * 1.05, s * 0.72, -s * 0.1, 0, s * 0.55, c);
    tri(ctx, 0, -s * 1.05, -s * 0.72, -s * 0.1, 0, s * 0.55, "#1d7fd1");
    line(ctx, 0, -s * 1.05, 0, s * 0.55, INK, s * 0.05);
    ctx.beginPath(); ctx.moveTo(0, s * 0.55);
    ctx.quadraticCurveTo(s * 0.4, s * 0.9, -s * 0.1, s * 1.15);
    ctx.strokeStyle = INK; ctx.lineWidth = s * 0.05; ctx.stroke();
    for (const [x, y] of [[0.18, 0.78], [0.05, 0.98]])
      tri(ctx, x * s - s * 0.14, y * s, x * s + s * 0.14, y * s,
        x * s, y * s + s * 0.18, "#e63946");
  },
  anchor(ctx, c, s) {
    ring(ctx, 0, -s * 0.82, s * 0.2, c, s * 0.13);
    line(ctx, 0, -s * 0.62, 0, s * 0.75, c, s * 0.18);
    line(ctx, -s * 0.55, -s * 0.35, s * 0.55, -s * 0.35, c, s * 0.15);
    ctx.beginPath();
    ctx.arc(0, s * 0.05, s * 0.78, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.17; ctx.stroke();
    tri(ctx, -s * 0.95, s * 0.32, -s * 0.52, s * 0.28, -s * 0.78, s * 0.72, c);
    tri(ctx, s * 0.95, s * 0.32, s * 0.52, s * 0.28, s * 0.78, s * 0.72, c);
  },
  buoy(ctx, c, s) {
    tri(ctx, -s * 0.5, s * 0.55, s * 0.5, s * 0.55, 0, -s * 0.85, c);
    box(ctx, -s * 0.38, -s * 0.05, s * 0.76, s * 0.26, CREAM);
    circle(ctx, 0, -s * 0.95, s * 0.16, "#f2b705");
    line(ctx, -s * 0.9, s * 0.78, s * 0.9, s * 0.78, "#2196c9", s * 0.14);
    line(ctx, -s * 0.6, s * 1.0, s * 0.6, s * 1.0, "#2196c9", s * 0.1);
  },
  crab(ctx, c, s) {
    ctx.beginPath();
    ctx.ellipse(0, s * 0.15, s * 0.62, s * 0.45, 0, 0, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill();
    for (const side of [-1, 1]) {
      circle(ctx, side * s * 0.82, -s * 0.42, s * 0.3, c);
      tri(ctx, side * s * 0.82, -s * 0.72, side * s * 1.08, -s * 0.95,
        side * s * 0.6, -s * 0.55, CREAM);
      for (let i = 0; i < 3; i++)
        line(ctx, side * s * 0.5, s * (0.3 + i * 0.18),
          side * s * 0.98, s * (0.55 + i * 0.2), c, s * 0.11);
      circle(ctx, side * s * 0.22, -s * 0.32, s * 0.11, INK);
    }
  },
  starfish(ctx, c, s) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.45 : s * 0.98;
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    circle(ctx, 0, 0, s * 0.14, CREAM);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
      circle(ctx, Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55, s * 0.08, CREAM);
    }
  },
  shell(ctx, c, s) {
    for (let i = 4; i >= 0; i--) {
      const r = s * (0.28 + i * 0.17);
      ctx.beginPath();
      ctx.arc(-s * 0.25 + i * s * 0.1, s * 0.3 - i * s * 0.12, r,
        Math.PI * 0.6, Math.PI * 1.95);
      ctx.strokeStyle = i % 2 ? CREAM : c; ctx.lineWidth = s * 0.17; ctx.stroke();
    }
    circle(ctx, -s * 0.3, s * 0.42, s * 0.2, c);
  },
  seahorse(ctx, c, s) {
    ctx.beginPath();
    ctx.moveTo(s * 0.35, -s * 0.95);
    ctx.quadraticCurveTo(-s * 0.45, -s * 0.8, -s * 0.3, -s * 0.1);
    ctx.quadraticCurveTo(-s * 0.15, s * 0.55, s * 0.35, s * 0.62);
    ctx.quadraticCurveTo(s * 0.75, s * 0.7, s * 0.55, s * 1.0);
    ctx.quadraticCurveTo(s * 0.3, s * 1.2, s * 0.05, s * 0.95);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.34; ctx.lineCap = "round";
    ctx.stroke();
    tri(ctx, s * 0.3, -s * 0.95, s * 0.85, -s * 0.8, s * 0.32, -s * 0.62, c);
    tri(ctx, -s * 0.32, -s * 0.25, -s * 0.85, -s * 0.55, -s * 0.55, s * 0.1, "#f2b705");
    circle(ctx, s * 0.28, -s * 0.82, s * 0.09, INK);
  },
  octopus(ctx, c, s) {
    ctx.beginPath();
    ctx.arc(0, -s * 0.15, s * 0.68, Math.PI, 0);
    ctx.lineTo(s * 0.68, s * 0.35); ctx.lineTo(-s * 0.68, s * 0.35);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    for (let i = 0; i < 5; i++) {
      const x = -s * 0.55 + i * s * 0.28;
      ctx.beginPath(); ctx.moveTo(x, s * 0.35);
      ctx.quadraticCurveTo(x + s * 0.16, s * 0.75, x - s * 0.05, s * 0.95);
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.17; ctx.lineCap = "round";
      ctx.stroke();
    }
    circle(ctx, -s * 0.26, -s * 0.28, s * 0.13, CREAM);
    circle(ctx, s * 0.26, -s * 0.28, s * 0.13, CREAM);
    circle(ctx, -s * 0.26, -s * 0.28, s * 0.06, INK);
    circle(ctx, s * 0.26, -s * 0.28, s * 0.06, INK);
  },
  pelican(ctx, c, s) {
    ctx.beginPath();
    ctx.ellipse(-s * 0.1, s * 0.25, s * 0.72, s * 0.45, -0.25, 0, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = s * 0.05; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s * 0.35, s * 0.05);
    ctx.quadraticCurveTo(s * 0.55, -s * 0.7, s * 0.3, -s * 0.85);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.3; ctx.stroke();
    circle(ctx, s * 0.32, -s * 0.88, s * 0.22, c);
    tri(ctx, s * 0.45, -s * 0.95, s * 1.05, -s * 0.62, s * 0.42, -s * 0.68, "#f4841f");
    tri(ctx, -s * 0.55, s * 0.05, -s * 1.0, -s * 0.3, -s * 0.7, s * 0.45, "#2196c9");
    circle(ctx, s * 0.36, -s * 0.92, s * 0.06, INK);
  },
  bicycle(ctx, c, s) {
    ring(ctx, -s * 0.62, s * 0.55, s * 0.36, INK, s * 0.09);
    ring(ctx, s * 0.62, s * 0.55, s * 0.36, INK, s * 0.09);
    line(ctx, -s * 0.62, s * 0.55, -s * 0.1, -s * 0.15, c, s * 0.1);
    line(ctx, -s * 0.1, -s * 0.15, s * 0.62, s * 0.55, c, s * 0.1);
    line(ctx, -s * 0.62, s * 0.55, s * 0.05, s * 0.5, c, s * 0.1);
    line(ctx, s * 0.05, s * 0.5, -s * 0.1, -s * 0.15, c, s * 0.1);
    line(ctx, s * 0.62, s * 0.55, s * 0.45, -s * 0.35, c, s * 0.1);
    line(ctx, -s * 0.32, -s * 0.28, s * 0.08, -s * 0.28, INK, s * 0.11);
    line(ctx, s * 0.3, -s * 0.45, s * 0.62, -s * 0.45, INK, s * 0.09);
  },
  drum(ctx, c, s) {
    box(ctx, -s * 0.72, -s * 0.5, s * 1.44, s * 1.15, c);
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.5, s * 0.72, s * 0.24, 0, 0, Math.PI * 2);
    ctx.fillStyle = CREAM; ctx.fill();
    for (let i = 0; i < 4; i++) {
      const x = -s * 0.72 + i * s * 0.48;
      line(ctx, x, -s * 0.42, x + s * 0.48, s * 0.58, CREAM, s * 0.07);
      line(ctx, x + s * 0.48, -s * 0.42, x, s * 0.58, CREAM, s * 0.07);
    }
    line(ctx, -s * 0.15, -s * 0.62, -s * 0.75, -s * 1.1, INK, s * 0.09);
    line(ctx, s * 0.15, -s * 0.62, s * 0.75, -s * 1.1, INK, s * 0.09);
    circle(ctx, -s * 0.78, -s * 1.13, s * 0.13, "#f2b705");
    circle(ctx, s * 0.78, -s * 1.13, s * 0.13, "#f2b705");
  },
  flagpole(ctx, c, s) {
    line(ctx, -s * 0.35, s * 0.95, -s * 0.35, -s * 1.05, INK, s * 0.1);
    circle(ctx, -s * 0.35, -s * 1.12, s * 0.13, "#f2b705");
    ctx.beginPath();
    ctx.moveTo(-s * 0.35, -s * 1.0);
    ctx.quadraticCurveTo(s * 0.35, -s * 1.2, s * 0.85, -s * 0.82);
    ctx.quadraticCurveTo(s * 0.3, -s * 0.62, -s * 0.35, -s * 0.42);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    box(ctx, -s * 0.62, s * 0.88, s * 0.54, s * 0.14, INK);
  },
  pierlamp(ctx, c, s) {
    line(ctx, 0, s * 0.95, 0, -s * 0.45, INK, s * 0.12);
    tri(ctx, -s * 0.42, -s * 0.62, s * 0.42, -s * 0.62, 0, -s * 1.05, INK);
    box(ctx, -s * 0.3, -s * 0.62, s * 0.6, s * 0.62, c);
    circle(ctx, 0, -s * 0.31, s * 0.17, CREAM);
    box(ctx, -s * 0.34, s * 0.88, s * 0.68, s * 0.14, INK);
    for (const a of [-0.7, 0, 0.7])
      line(ctx, Math.sin(a) * s * 0.55, -s * 0.31 - Math.cos(a) * s * 0.1,
        Math.sin(a) * s * 0.85, -s * 0.31 - Math.cos(a) * s * 0.35, c, s * 0.07);
  },
};
// Draw one object, applying its meddle on the second twin. `sparkles`
// is the miscounted tell: 3 on the honest twin, 6 on the meddled one.
export function drawObject(ctx, cell, x, y, size, meddled) {
  const obj = cell.object;
  const kind = meddled && cell.meddle ? cell.meddle.id : null;
  if (kind === "spirited") {
    ctx.save();
    ctx.setLineDash([6, 5]);
    ring(ctx, x, y, size * 0.72, "rgba(23,50,74,0.35)", 2.5);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  if (kind === "mirrored") ctx.scale(-1, 1);
  if (kind === "resized") ctx.scale(1.34, 1.34);
  if (kind === "tilted") ctx.rotate(0.42);
  if (kind === "shifted") ctx.translate(size * 0.62, -size * 0.3);
  const color = kind === "repainted" ? obj.alt : obj.main;
  PAINTERS[obj.id](ctx, color, size);
  ctx.restore();
  const sparkles = kind === "miscounted" ? 6 : 3;
  for (let i = 0; i < sparkles; i++) {
    const a = -Math.PI / 2 + (i / sparkles) * Math.PI * 2;
    const sx = x + Math.cos(a) * size * 1.18;
    const sy = y + Math.sin(a) * size * 1.18;
    tri(ctx, sx, sy - 5, sx + 4, sy + 4, sx - 4, sy + 4, "#f2b705");
  }
}
// Identical backdrop for both twins: sky, sea, sand, pier boards, sun.
export function drawBackdrop(ctx, x, y, w, h) {
  box(ctx, x, y, w, h * 0.42, "#bfe8f7");
  box(ctx, x, y + h * 0.42, w, h * 0.26, "#57b8d6");
  box(ctx, x, y + h * 0.68, w, h * 0.32, "#f9e2ae");
  // No backdrop sun: a spirited-away cell must read as truly empty.
  ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    const wy = y + h * (0.47 + i * 0.055);
    for (let px = 0; px <= w; px += 16)
      ctx.lineTo(x + px, wy + Math.sin(px / 22 + i) * 2.5);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(146,102,52,0.4)"; ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.68 + (h * 0.32 * i) / 5);
    ctx.lineTo(x + w, y + h * 0.68 + (h * 0.32 * i) / 5);
    ctx.stroke();
  }
}
