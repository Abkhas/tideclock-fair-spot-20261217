// The Tide-Clock Fair catalogue: 22 fairground objects, 7 ways Captain
// Gull meddles with the second twin, and the seeded plate generator.
// 20 piers x 12 tide days x 12 fair hours = 2,880 plates; every plate
// hides 14 meddles, so 40,320 differences across 154 kinds.
export const OBJECTS = [
  { id: "wheel",    name: "Ferris wheel",   main: "#e63946", alt: "#1d7fd1" },
  { id: "carousel", name: "Carousel",       main: "#f4841f", alt: "#7b2fbf" },
  { id: "clock",    name: "Clock tower",    main: "#14665a", alt: "#c21807" },
  { id: "lighthouse", name: "Lighthouse",   main: "#e63946", alt: "#f2b705" },
  { id: "ferry",    name: "Tide ferry",     main: "#1d7fd1", alt: "#e63946" },
  { id: "tram",     name: "Pier tram",      main: "#2a9d3f", alt: "#f4841f" },
  { id: "fountain", name: "Fountain",       main: "#2196c9", alt: "#e5639e" },
  { id: "icecart",  name: "Ice-cream cart", main: "#e5639e", alt: "#2a9d3f" },
  { id: "tent",     name: "Striped tent",   main: "#e63946", alt: "#14665a" },
  { id: "kite",     name: "Diamond kite",   main: "#f2b705", alt: "#1d7fd1" },
  { id: "anchor",   name: "Harbour anchor", main: "#26436b", alt: "#c21807" },
  { id: "buoy",     name: "Channel buoy",   main: "#f4841f", alt: "#14665a" },
  { id: "crab",     name: "Crab",           main: "#e4572e", alt: "#7b2fbf" },
  { id: "starfish", name: "Starfish",       main: "#f2a007", alt: "#e5639e" },
  { id: "shell",    name: "Spiral shell",   main: "#e5639e", alt: "#f2b705" },
  { id: "seahorse", name: "Seahorse",       main: "#2a9d8f", alt: "#e63946" },
  { id: "octopus",  name: "Octopus",        main: "#7b2fbf", alt: "#f4841f" },
  { id: "pelican",  name: "Pelican",        main: "#f4f1e6", alt: "#2196c9" },
  { id: "bicycle",  name: "Bicycle",        main: "#14665a", alt: "#e63946" },
  { id: "drum",     name: "Fair drum",      main: "#c21807", alt: "#1d7fd1" },
  { id: "flagpole", name: "Flag pole",      main: "#1d7fd1", alt: "#f2b705" },
  { id: "pierlamp", name: "Pier lamp",      main: "#f2b705", alt: "#2a9d3f" },
];
export const MEDDLES = [
  { id: "repainted", name: "repainted",   rule: "cold guess costs double" },
  { id: "spirited",  name: "spirited away", rule: "Gull snatches these first" },
  { id: "mirrored",  name: "mirrored",    rule: "half pay without the lens" },
  { id: "resized",   name: "grown/shrunk", rule: "find pays +6s" },
  { id: "shifted",   name: "shifted along", rule: "click ring creeps" },
  { id: "miscounted", name: "miscounted", rule: "sparkles 3 become 6" },
  { id: "tilted",    name: "tilted",      rule: "leaning 24 degrees" },
];
export const PIERS = 20, TIDE_DAYS = 12, FAIR_HOURS = 12;
export const PLATES = PIERS * TIDE_DAYS * FAIR_HOURS; // 2,880
export const PER_PLATE = 14;
export const DIFFERENCES = PLATES * PER_PLATE; // 40,320
export const KINDS = OBJECTS.length * MEDDLES.length; // 154
export const COLS = 5, ROWS = 4, SLOTS = COLS * ROWS; // 20 shown
// Deterministic PRNG so every plate regenerates identically anywhere.
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffled(list, rand) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
// One plate: 20 of the 22 objects on the 5x4 fairground grid, 14 of
// them meddled, each meddle family dealt exactly twice per plate.
export function makePlate(index) {
  const rand = rng(0x71dec10c + index * 2654435761);
  const shown = shuffled(OBJECTS.map((_, i) => i), rand).slice(0, SLOTS);
  const slotOrder = shuffled(shown.map((_, i) => i), rand);
  const meddledSlots = slotOrder.slice(0, PER_PLATE);
  const families = shuffled(
    MEDDLES.flatMap((_, f) => [f, f]), rand); // each family twice
  const meddleBySlot = new Map();
  meddledSlots.forEach((slot, k) => meddleBySlot.set(slot, families[k]));
  const cells = shown.map((objIdx, slot) => ({
    slot,
    col: slot % COLS,
    row: Math.floor(slot / COLS),
    object: OBJECTS[objIdx],
    meddle: meddleBySlot.has(slot) ? MEDDLES[meddleBySlot.get(slot)] : null,
  }));
  const signature = cells
    .map((c) => c.object.id + ":" + (c.meddle ? c.meddle.id : "clean"))
    .join("|");
  return {
    index,
    pier: (index % PIERS) + 1,
    tideDay: (Math.floor(index / PIERS) % TIDE_DAYS) + 1,
    fairHour: (Math.floor(index / (PIERS * TIDE_DAYS)) % FAIR_HOURS) + 1,
    cells,
    signature,
  };
}
export function allPlates() {
  return Array.from({ length: PLATES }, (_, i) => makePlate(i));
}
// Per-kind census over the whole fair, for the chart screen.
export function kindCensus() {
  const counts = new Map();
  for (const plate of allPlates()) {
    for (const cell of plate.cells) {
      if (!cell.meddle) continue;
      const key = cell.object.id + "/" + cell.meddle.id;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  return counts;
}
