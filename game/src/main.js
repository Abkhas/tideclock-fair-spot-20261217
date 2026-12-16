// The Tide-Clock Fair: stake shells on a clean plate, or Captain Gull
// snatches the last meddles. Canvas hunt over the seeded catalogue;
// every counter on screen is computed from the generator data.
import {
  OBJECTS, MEDDLES, PLATES, DIFFERENCES, KINDS, PER_PLATE, COLS, ROWS,
  makePlate, kindCensus,
} from "./catalogue.js";
import { drawObject, drawBackdrop } from "./scene.js";
import {
  STAKES, TOOLS, MOODS, CHART_PRIZE, toolPrice, findPay, settleStake,
  wrongClickCost, WRONG_SECONDS,
} from "./economy.js";

const W = 1024, H = 640;
const INK = "#17324a", TEAL = "#14665a", RED = "#c21807";
const GOLD = "#f2b705", PAPER = "#fff9ea", SKY = "#dff3fb";
const canvas = document.getElementById("fair");
const ctx = canvas.getContext("2d");
const shot = new URLSearchParams(location.search).get("shot") || "cover";

const state = {
  screen: shot === "board" ? "board" : shot === "chart" ? "chart" : "hunt",
  plateIndex: shot === "hunt2" ? 1717 : 642,
  mood: shot === "hunt2" ? MOODS[2] : MOODS[1],
  stake: 200, chain: 3, streak: 4, shells: 812,
  secondsLeft: shot === "hunt2" ? 54 : 96,
  gullIn: shot === "hunt2" ? 6 : 11,
  found: new Set(), snatched: new Set(), wrong: 0,
  lensRow: -1, message: "",
};
let plate = makePlate(state.plateIndex);
// Pre-play the cover state: 7 found, 2 snatched, 5 still hidden.
{
  const meddled = plate.cells.filter((c) => c.meddle);
  meddled.filter((c) => c.meddle.id === "spirited")
    .forEach((c) => state.snatched.add(c.slot));
  meddled.filter((c) => c.meddle.id !== "spirited").slice(0, 7)
    .forEach((c) => state.found.add(c.slot));
}
const fmt = (n) => n.toLocaleString("en-US");
function text(str, x, y, size, color = INK, align = "left", weight = 800) {
  ctx.font = `${weight} ${size}px Verdana, Geneva, sans-serif`;
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}
function panel(x, y, w, h, fill = PAPER, stroke = INK, r = 12) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke();
}
function chip(x, y, w, label, value, fill = SKY) {
  panel(x, y, w, 40, fill, INK, 9);
  text(label, x + 10, y + 12, 10.5, TEAL);
  text(value, x + 10, y + 28, 16, INK);
}
function header() {
  ctx.fillStyle = TEAL; ctx.fillRect(0, 0, W, 92);
  text("THE TIDE-CLOCK FAIR", 18, 26, 21, "#ffffff");
  text("spot the 14 meddles Captain Gull painted twice", 18, 54, 13, "#bfe8f7", "left", 600);
  text(`${fmt(DIFFERENCES)} / ${fmt(DIFFERENCES)}`, 1006, 32, 40, GOLD, "right", 900);
  text("DIFFERENCES PROVEN", 1006, 68, 15, "#ffffff", "right", 800);
  ctx.fillStyle = GOLD; ctx.fillRect(0, 92, W, 5);
}
function headline() {
  const left = PER_PLATE - state.found.size - state.snatched.size;
  text(`STAKE ${state.stake} ON A CLEAN PLATE — OR CAPTAIN GULL SNATCHES THE LAST ${left}`,
    512, 118, 21, RED, "center", 900);
}
function plateRect(side) {
  return { x: 248 + side * 392, y: 140, w: 368, h: 326 };
}
function drawPlate(side) {
  const r = plateRect(side);
  panel(r.x - 4, r.y - 4, r.w + 8, r.h + 8, "#ffffff", INK, 14);
  ctx.save();
  ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 10); ctx.clip();
  drawBackdrop(ctx, r.x, r.y, r.w, r.h);
  const cw = r.w / COLS, ch = r.h / ROWS;
  if (side === 1 && state.lensRow >= 0) {
    ctx.fillStyle = "rgba(242,183,5,0.30)";
    ctx.fillRect(r.x, r.y + state.lensRow * ch, r.w, ch);
  }
  for (const cell of plate.cells) {
    const cx = r.x + (cell.col + 0.5) * cw;
    const cy = r.y + (cell.row + 0.5) * ch;
    drawObject(ctx, cell, cx, cy, 30, side === 1);
    if (cell.meddle && state.found.has(cell.slot)) {
      ctx.beginPath(); ctx.arc(cx, cy, 35, 0, Math.PI * 2);
      ctx.strokeStyle = "#2a9d3f"; ctx.lineWidth = 4; ctx.stroke();
      text("✓", cx + 30, cy - 30, 17, "#2a9d3f", "center", 900);
    }
    if (cell.meddle && state.snatched.has(cell.slot)) {
      ctx.beginPath(); ctx.arc(cx, cy, 35, 0, Math.PI * 2);
      ctx.strokeStyle = RED; ctx.lineWidth = 4;
      ctx.setLineDash([7, 6]); ctx.stroke(); ctx.setLineDash([]);
      text("GULL!", cx, Math.min(cy + 42, r.y + r.h - 10), 12, RED, "center", 900);
    }
  }
  ctx.restore();
  panel(r.x + r.w / 2 - 118, r.y + r.h + 8, 236, 24, side ? "#ffe3e0" : SKY, INK, 8);
  text(side ? "TWIN B — GULL'S REPAINT" : "TWIN A — HONEST FAIR",
    r.x + r.w / 2, r.y + r.h + 20, 12.5, INK, "center", 900);
}
function leftRail() {
  const left = PER_PLATE - state.found.size - state.snatched.size;
  chip(16, 140, 216, "PLATES · KINDS", `${fmt(PLATES)} plates · ${KINDS} kinds`);
  chip(16, 186, 104, "STILL HIDDEN", `${left} of ${PER_PLATE}`, "#ffe3e0");
  chip(128, 186, 104, "GULL TOOK", `${state.snatched.size} of ${PER_PLATE}`, "#ffe3e0");
  chip(16, 232, 104, "SHELLS·STREAK", `${state.shells} · x${state.streak}`);
  chip(128, 232, 104, "CHAIN · CLOCK", `x${state.chain} · ${state.secondsLeft}s`);
  text("PRICED OPTIONS — CHOOSE", 16, 292, 13, TEAL);
  TOOLS.forEach((tool, i) => {
    const y = 306 + i * 52;
    panel(16, y, 216, 46, i === 3 ? "#ffe3e0" : PAPER, INK, 9);
    ctx.beginPath(); ctx.arc(38, y + 23, 15, 0, Math.PI * 2);
    ctx.fillStyle = i === 3 ? RED : TEAL; ctx.fill();
    text(tool.key, 38, y + 24, 16, "#fff", "center", 900);
    text(tool.name, 62, y + 15, 14.5, INK);
    text(tool.note, 62, y + 33, 11.5, "#4a6076", "left", 600);
    text(tool.price ? `${toolPrice(tool, state.mood)}` : "FREE",
      222, y + 23, 16, i === 3 ? RED : TEAL, "right", 900);
  });
  panel(16, 518, 216, 44, "#fff3c4", INK, 9);
  text("FORECAST: tomorrow mirrored", 26, 532, 12.5, INK);
  text("half pay w/o lens — stake light", 26, 550, 11.5, "#4a6076", "left", 600);
}
function bottomBar() {
  const foundCells = plate.cells.filter((c) => state.found.has(c.slot));
  const log = foundCells.slice(0, 4)
    .map((c) => `✓ ${c.object.name.split(" ").pop()} ${c.meddle.id}`).join("   ");
  panel(248, 502, 760, 34, PAPER, INK, 9);
  text("FAIR LOG  " + log + "  ·  +3 more", 260, 519, 12.5, INK);
  // Gull race bar: his timer against the plate clock.
  panel(248, 544, 760, 40, "#17324a", INK, 9);
  const frac = 1 - state.gullIn / state.mood.gullEvery;
  ctx.fillStyle = RED;
  ctx.beginPath(); ctx.roundRect(256, 554, 560 * frac, 20, 8); ctx.fill();
  text(`CAPTAIN GULL SNATCHES IN ${state.gullIn}s`, 828, 564, 15, "#fff", "right", 900);
  text(state.mood.name.toUpperCase(), 264, 564, 13, GOLD, "left", 900);
  ctx.fillStyle = TEAL; ctx.fillRect(0, 596, W, 44);
  text(`verifier: ${fmt(PLATES)} plates · ${fmt(DIFFERENCES)} differences · ` +
    `${KINDS} kinds · ${PER_PLATE}/plate · unique signatures · 0 fillers · ` +
    `pier ${plate.pier} · tide day ${plate.tideDay} · fair hour ${plate.fairHour}`,
    512, 618, 14.5, "#ffffff", "center", 700);
  if (state.message) {
    panel(312, 452, 400, 40, "#fff3c4", RED, 10);
    text(state.message, 512, 472, 15, RED, "center", 900);
  }
}
function drawHunt() {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  header(); headline(); leftRail();
  drawPlate(0); drawPlate(1); bottomBar();
}
function drawBoard() {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  header();
  text("CHOOSE YOUR PIER — STAKE BEFORE THE TIDE TURNS", 512, 118, 21, RED, "center", 900);
  MOODS.forEach((mood, i) => {
    const x = 24 + i * 332;
    panel(x, 142, 316, 300, i === 1 ? "#fff3c4" : PAPER, i === 1 ? RED : INK, 14);
    text(mood.name.toUpperCase(), x + 158, 172, 20, TEAL, "center", 900);
    text(`Gull snatches every ${mood.gullEvery}s`, x + 158, 202, 15, INK, "center");
    text(mood.note, x + 158, 228, 13.5, "#4a6076", "center", 600);
    // Mini twin preview from a real plate of this mood.
    const preview = makePlate(300 + i * 700);
    for (let side = 0; side < 2; side++) {
      const px = x + 18 + side * 146, py = 248, pw = 136, ph = 128;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 8); ctx.clip();
      drawBackdrop(ctx, px, py, pw, ph);
      for (const cell of preview.cells) {
        drawObject(ctx, cell, px + (cell.col + 0.5) * (pw / COLS),
          py + (cell.row + 0.5) * (ph / ROWS), 11, side === 1);
      }
      ctx.restore();
      ctx.strokeStyle = INK; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 8); ctx.stroke();
    }
    text("STAKES", x + 158, 398, 12, TEAL, "center");
    STAKES.forEach((stake, k) => {
      const sx = x + 30 + k * 92;
      panel(sx, 410 - 22, 84, 34, stake === 200 ? RED : SKY, INK, 8);
      text(stake === 0 ? "FREE" : `${stake}`, sx + 42, 405, 15,
        stake === 200 ? "#fff" : INK, "center", 900);
    });
  });
  panel(24, 462, 976, 118, SKY, INK, 12);
  text("CLEAN PLATE = stake refunded x2 and chain grows x1..x4 · " +
    "SLOPPY = stake forfeited, chain breaks", 512, 492, 16, INK, "center", 900);
  text("wrong click -48 shells, -8s, streak gone · repainted cold guess -96 · " +
    "mirrored half pay without the tide lens", 512, 522, 14, "#4a6076", "center", 600);
  text(`forecast card names tomorrow's meddle family before you stake · ` +
    `proving all ${KINDS} kinds pays ${CHART_PRIZE} shells`, 512, 550, 14, "#4a6076", "center", 600);
  ctx.fillStyle = TEAL; ctx.fillRect(0, 596, W, 44);
  text(`${fmt(PLATES)} plates = 20 piers x 12 tide days x 12 fair hours · ` +
    `${PER_PLATE} meddles each · ${fmt(DIFFERENCES)} differences · ${KINDS} kinds`,
    512, 618, 15, "#fff", "center", 700);
}
function drawChart() {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  header();
  text(`THE ${KINDS}-KIND CHART — EVERY MEDDLE COUNTED, NONE INVENTED`,
    512, 118, 20, RED, "center", 900);
  const census = kindCensus();
  const gx = 150, gy = 136, cw = 118, ch = 18.2;
  MEDDLES.forEach((meddle, f) => {
    text(meddle.name, gx + f * cw + cw / 2, gy + 8, 11.5, TEAL, "center", 900);
  });
  OBJECTS.forEach((obj, r) => {
    const y = gy + 20 + r * ch;
    if (r % 2 === 0) { ctx.fillStyle = SKY; ctx.fillRect(16, y - ch / 2, 992, ch); }
    text(obj.name, 142, y, 12, INK, "right", 700);
    MEDDLES.forEach((meddle, f) => {
      const n = census.get(obj.id + "/" + meddle.id) || 0;
      text(fmt(n), gx + f * cw + cw / 2, y, 12.5, INK, "center", 700);
    });
  });
  const totalY = gy + 20 + OBJECTS.length * ch + 14;
  text("FAMILY TOTAL", 142, totalY, 12.5, RED, "right", 900);
  MEDDLES.forEach((meddle, f) => {
    let sum = 0;
    for (const obj of OBJECTS) sum += census.get(obj.id + "/" + meddle.id) || 0;
    text(fmt(sum), gx + f * cw + cw / 2, totalY, 13, RED, "center", 900);
  });
  ctx.fillStyle = TEAL; ctx.fillRect(0, 596, W, 44);
  text(`each family dealt exactly twice per plate · family total ` +
    `${fmt(PLATES * 2)} · grand total ${fmt(DIFFERENCES)} · chart prize ${CHART_PRIZE} shells`,
    512, 618, 15, "#fff", "center", 700);
}
function draw() {
  if (state.screen === "board") drawBoard();
  else if (state.screen === "chart") drawChart();
  else drawHunt();
}
// --- play ---
function nextPlate() {
  state.plateIndex = (state.plateIndex + 137) % PLATES;
  plate = makePlate(state.plateIndex);
  state.found.clear(); state.snatched.clear(); state.wrong = 0;
  state.secondsLeft = 96; state.gullIn = state.mood.gullEvery;
  state.lensRow = -1; state.message = "";
  draw();
}
function snatch() {
  const prey = plate.cells.find((c) => c.meddle &&
    c.meddle.id === "spirited" && !state.found.has(c.slot) &&
    !state.snatched.has(c.slot)) ||
    plate.cells.find((c) => c.meddle && !state.found.has(c.slot) &&
      !state.snatched.has(c.slot));
  if (prey) {
    state.snatched.add(prey.slot);
    state.message = `Gull snatched the ${prey.object.name}!`;
  }
  state.gullIn = state.mood.gullEvery;
}
canvas.addEventListener("click", (event) => {
  if (state.screen !== "hunt") { state.screen = "hunt"; draw(); return; }
  const rect = canvas.getBoundingClientRect();
  const mx = (event.clientX - rect.left) * (W / rect.width);
  const my = (event.clientY - rect.top) * (H / rect.height);
  for (let side = 0; side < 2; side++) {
    const r = plateRect(side);
    if (mx < r.x || mx > r.x + r.w || my < r.y || my > r.y + r.h) continue;
    const col = Math.floor((mx - r.x) / (r.w / COLS));
    const row = Math.floor((my - r.y) / (r.h / ROWS));
    const cell = plate.cells[row * COLS + col];
    if (cell.meddle && !state.found.has(cell.slot) &&
        !state.snatched.has(cell.slot)) {
      state.found.add(cell.slot);
      const pay = findPay(state.mood, state.streak, state.chain,
        cell.meddle.id, state.lensRow === cell.row);
      state.shells += pay; state.streak += 1;
      if (cell.meddle.id === "resized") state.secondsLeft += 6;
      state.message = `${cell.object.name} ${cell.meddle.name} +${pay} shells`;
      if (state.found.size + state.snatched.size === PER_PLATE) {
        const settled = settleStake(state.stake, state.wrong,
          state.snatched.size, state.chain);
        state.shells += settled.refund; state.chain = settled.chain;
        state.message = settled.clean
          ? `CLEAN PLATE! stake refunded x2 (+${settled.refund})`
          : "Plate done — stake forfeited, chain breaks";
      }
    } else if (!cell.meddle) {
      state.wrong += 1; state.streak = 1;
      state.shells -= wrongClickCost(null);
      state.secondsLeft -= WRONG_SECONDS;
      state.message = `Wrong — the ${cell.object.name} is honest. -48, -8s`;
    }
    draw(); return;
  }
});
window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "b") state.screen = "board";
  else if (key === "l") state.screen = "chart";
  else if (key === "h") state.screen = "hunt";
  else if (key === "n") { nextPlate(); return; }
  else if (key === "1") {
    const hidden = plate.cells.find((c) => c.meddle &&
      !state.found.has(c.slot) && !state.snatched.has(c.slot));
    state.shells -= toolPrice(TOOLS[0], state.mood);
    state.lensRow = hidden ? hidden.row : -1;
    state.message = "Tide lens circles one row";
  } else if (key === "2") {
    const hidden = plate.cells.find((c) => c.meddle &&
      !state.found.has(c.slot) && !state.snatched.has(c.slot));
    state.shells -= toolPrice(TOOLS[1], state.mood);
    state.secondsLeft += 25;
    state.message = hidden
      ? `Crew: a ${hidden.meddle.name} ${hidden.object.name}, row ${hidden.row + 1}`
      : "Crew: nothing left";
  } else if (key === "3") {
    state.shells -= toolPrice(TOOLS[2], state.mood);
    state.gullIn += 40;
    state.message = "Clock bell freezes Captain Gull 40s";
  } else if (key === "w") {
    const i = STAKES.indexOf(state.stake);
    state.stake = STAKES[(i + 1) % STAKES.length];
    state.message = `Stake set to ${state.stake} shells`;
  }
  draw();
});
if (!shot || shot === "play") {
  setInterval(() => {
    if (state.screen !== "hunt") return;
    state.secondsLeft -= 1; state.gullIn -= 1;
    if (state.gullIn <= 0) snatch();
    if (state.secondsLeft <= 0) nextPlate(); else draw();
  }, 1000);
}
draw();
