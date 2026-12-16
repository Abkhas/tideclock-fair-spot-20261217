# The Tide-Clock Fair — stake 200 on a clean plate, or Captain Gull snatches the last 5

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/tideclock-fair-spot-20261217/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/tideclock-fair-spot-20261217/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**Stake 200 shells on a clean plate — or Captain Gull snatches the
last 5.** A bright noon seaside fair painted twice on every plate.
The fair binds **2,880 plates** — 20 piers × 12 tide days × 12 fair
hours — and Captain Gull re-paints the second twin in **14 places**:
**40,320 differences** across **154 kinds** (22 catalogued fairground
objects × 7 ways he meddles: repainted, spirited away, mirrored,
grown/shrunk, shifted along, miscounted, tilted). The cover counter
is computed from the generator data at runtime and reads
**40,320 / 40,320 DIFFERENCES PROVEN**. Every plate signature is
unique, every meddle family is dealt exactly twice per plate, meddle
centres sit at least 74px apart, and there are zero filler
differences: the sky, sea, sand and pier boards are identical on
both twins, so every visible change is a catalogued, clickable
meddle. Objects are painted large — a 5×4 grid of bold silhouettes
(ferris wheel, carousel, clock tower, lighthouse, tide ferry, pier
tram, fountain, ice-cream cart, striped tent, kite, anchor, buoy,
crab, starfish, shell, seahorse, octopus, pelican, bicycle, drum,
flag pole, pier lamp) with no sky-void and no clutter band.

Every hunt is a priced decision. Before the plate you **stake** 0,
80 or 200 shells: a clean plate (no wrong click, Gull snatches at
most one) refunds the stake doubled and grows your **chain
multiplier** (×1..×4); a sloppy plate forfeits the stake and breaks
the chain. The **forecast card** names tomorrow's meddle family, so
the stake is placed with eyes open. Finds pay 62 shells × streak ×
chain plus the pier bonus; the **tide lens** (70) circles one row,
the **pier crew** (32) names a kind and its row and buys 25 seconds,
the **clock bell** (138) freezes Captain Gull for 40 seconds, and
guessing is free — but a wrong click costs 48 shells, 8 seconds,
the streak and the stake's clean status, so blind guessing is
negative-EV. Captain Gull races his snatch timer and takes
spirited-away kinds first; snatched kinds are struck through in the
fair log. You choose the next pier from the board: Morning Pier
(Gull every 30s), Noon Rush (20s, finds +35%, tools +25%) or Gull
Hour (14s, finds +70%, tools +60%). Kinds bite back: mirrored kinds
pay half without the lens, repainted kinds punish cold guesses
double, shifted kinds move their click ring, resized kinds pay
bonus seconds, miscounted kinds change their sparkle count from 3
to 6. Proving all 154 kinds on the kind chart pays 990 shells back
into the economy.

Every count is derived and audited in code — `node tools/verify.mjs`
regenerates all 2,880 plates and proves 40,320 differences, 154
kinds, 2,880 unique signatures, kind counts 205–301, each family
exactly 5,760 times, minimum spacing 74px and zero fillers:
`plates=2880 differences=40320 kinds=154 perPlate=14` — VERIFY OK.
The kind chart regenerates the real per-kind counts on screen.

Play: serve the folder and open `game/index.html` in desktop Chrome.
Click either twin to name a meddle · W stake · 1 tide lens · 2 pier
crew · 3 clock bell · 4 guess free · B pier board · L kind chart ·
H hunt · N next plate.

MIT licensed. Original art, names and code; no assets, no network.
