# Fool's Fortune: the visual language (Calissa's, compiled)

Everything I wrote down about how Fool's Fortune looks and why, gathered into one file for the port. It compiles:
- `docs/ART.md` (the art bible), `docs/VFX.md`, `docs/plans/OVERLAY.md` (sections 2 to 5, 7 and the style bible, 10);
- the look rules in `docs/plans/CLARITY.md`, `CASINO-CLARITY.md`, `REGISTERS.md`, `HANKO.md`, `VERITOMES.md`, `PHOTO-MODE.md` and `KEY-POSES.md`;
- `docs/ref/DUEL-SHOW.md` and `docs/ref/VFX-PRIOR-ART.md`;
- the docs cut at the sunset, read from git history (`git show 9951d5f~1:<path>`): `docs/plans/art/VFX-LIBRARY.md`, `texture-budget.md`, `map-board-v1.md`, `docs/plans/research/RENDER-INVENTORY.md`, `UI-AUDIT.md`, `PAINTING.md`, and the 2026-10-08 placeholder audit;
- the constants the look lives in, read from the JS reference (`src/`), with their files.

The detailed sources stay where they are; this file is the map and the rules. Where two sources disagree, the later dated ruling wins and the clash is listed in section 16. Where a rule names a JS file, the C# port should name its counterpart with the glossary's word.

**Contents**
1. [The look in one breath](#1-the-look-in-one-breath)
2. [The frame: the PS2 present](#2-the-frame-the-ps2-present)
3. [What a colour means](#3-what-a-colour-means)
4. [The palettes, as numbers](#4-the-palettes-as-numbers)
5. [The precepts: what each kind of thing looks like](#5-the-precepts-what-each-kind-of-thing-looks-like)
6. [Materials: Lachryma, liquids, glazes and the made world](#6-materials-lachryma-liquids-glazes-and-the-made-world)
7. [Registers and islands' dresses](#7-registers-and-islands-dresses)
8. [Type](#8-type)
9. [The overlay: the System's sight](#9-the-overlay-the-systems-sight)
10. [Clarity: cards, icons, keywords, show then say](#10-clarity-cards-icons-keywords-show-then-say)
11. [Neuralese on things: the running hand, the Comb, numerals, seals](#11-neuralese-on-things-the-running-hand-the-comb-numerals-seals)
12. [Effects: the grammar](#12-effects-the-grammar)
13. [Motion and animation](#13-motion-and-animation)
14. [Places and what each keeps](#14-places-and-what-each-keeps)
15. [Comfort, aliasing and textures](#15-comfort-aliasing-and-textures)
16. [Open, unbuilt and inconsistent](#16-open-unbuilt-and-inconsistent)
17. [Prior art index](#17-prior-art-index)

---

## 1. The look in one breath

**The System's sight is black labradorite light laid over a world of clay; it writes in dots, it is summoned, and one thing at a time is
huge.** (OVERLAY.md 10.) Dennō Coil's glasses over Persona 5's nerve: the world warm and solid, the overlay cold line and moving type, and
**the two never trade materials**.

**The art teaches**: an ornate box round things that are true (real glazes as they really fire, real stones with their real optics).
Cohesion is the cup's wall; inside it, push. (ART.md.)

The three materials of meaning, each with one language, never borrowing (ART.md precepts 1 to 3):

| material | what it is | how it is drawn |
| --- | --- | --- |
| **Clay** | the made world: the island, the folk, the pots | solid, warm, outlined; the cel ramp, an ink outline, the terracotta palette |
| **Lachryma** | feeling as substance: what you hold | matter, never line; near-black with an oil film's thin-film sheen; amount shown as volume, fill, brightness |
| **Labradorite** | the Mind: what the System knows | black stone drawn in lines; the schiller walking along them |

The grammar under them (OVERLAY.md 1): **matter counts what you have; line shows what you know; a crack is damage, drawn on matter only.**

The house laws that bind the look (CLAUDE.md, DESIGN.md 22):
- The PS2 target: 480 lines upscaled, smooth shading, one sun shadow, a cel ramp, outlines.
- **The UI is never stock.**
- The log is the only narration; **world marks carry no words**; one toast (a title's placard) and a quest's splash.
- **Gold means won.**
- **Base change bad, modifiers good**: a change to the look of a base thing comes as a modifier with a source you can see.
- **Ambition first, cost after**: built to the target, measured, cut only from a measurement (South, 2026-10-15).
- **Each art pass adds a layer**: a placeholder is replaced by something richer, never its twin; the target is this file, never what exists.
- **Look at it as a human, at full resolution** (South, 2026-10-27): "would this make sense to a human?" A probe's numbers are not a look.
- **What a change makes obsolete goes in the same change**: two of one thing on screen is a bug; old UI is "retired, not hidden".
- Desktop only, mouse and keyboard (South, 2026-11-15). The phone and touch looks below are history.

---

## 2. The frame: the PS2 present

The target is the sixth console generation (PS2, GameCube): Level-5's manner (Dark Cloud 2, Rogue Galaxy), with Wind Waker, ICO, Okami
and FFX for the ramp and the glow. Sources: `render/present.js`, `render/toon.js`, `render/glow.js`, `render/outline.js`,
`core/config.js`; RENDER-INVENTORY.md.

| piece | value | port note |
| --- | --- | --- |
| internal resolution | **480 lines** (853 x 480 at 16:9), whatever the window | a SubViewport at 480 lines |
| upscale | bilinear (`'pixel'` nearest is the other choice) | the UI is drawn over it at full resolution and stays sharp |
| shading | smooth (Gouraud); soup geometry creased at 50 degrees | |
| the cel ramp | direct light through two steps: `t = 0.3*smoothstep(0, 0.14, x) + 0.7*smoothstep(0.3, 0.48, x)`, then `mix(x, t, toon)` in place of N·L; the fill (ambient, hemisphere) untouched | a light function in a shared `.gdshaderinc`; it applied to every lit material, so matte Standard and Lambert looked the same |
| the rim | opt-in a material (the Courier, clapperjars, the god hand, the Veritome): `smoothstep(0.64, 0.86, fresnel) * mix(warm (1, .88, .74), film, 0.55)`, emissive so it reads in shadow | the film is a cosine palette (`0.55 + 0.45*cos(6.2832*(fr*1.6 + (0, .33, .67)))`) |
| the outline | inverted back-face hulls along a smoothed normal, `0.006` world units, colour `0x1c0d08` | an inverted-hull pass |
| the sun shadow | **one**, PCF 1024², ortho ±17 m in the workshop, ±32 m following the Courier in 4 m steps in the Dunes; casters under 6 cm trimmed | |
| the glow | the PS2 bloom: HDR scene, soft-knee bright pass, 1/2, 1/4, 1/8 blurred, `c += (tA*0.6 + tB*0.55) * glow`, glow 0.45; a 4x4 average and a soft threshold so small moving highlights never sparkle | WorldEnvironment glow |
| the grade | shadows lean to Lachryma's indigo (`+ grade*(1-l)² * (-0.016, -0.006, 0.042)`), light to the kiln's warmth (`* mix(1, (1.035, 1, 0.95), grade*smoothstep(0.45, 1, l))`), grade 1: "the one-hue workshop has a cool and a warm in it" | a grade pass |
| exposure, sun, fog | 1.2, 3.2, 0.018 (the Dunes lerp their own) | |
| MSAA | 4x on the scene | |
| light budget | eight point lights at a time, lent | a soft budget in Godot |
| sky | painted (the owner's paintings and mine), on a dome; no real-time reflections; glossy things read a filtered copy | |
| screen passes, on demand only | frame accumulation (the vessel's shatter), lensing, the time grade, the aberrant wipe, the glitch, heat haze | |
| the overlay's scene | its own camera and light, drawn after the glow and grade at 480 lines so it pixelates as the world does (OVERLAY.md 15.2) | |

**What may bend for a weaker machine and what may not** (RENDER-INVENTORY, a proposal): steps in the order that costs the least look:
resolution, then MSAA, then the shadow's rate and filter, then outline distance, then far plane and LOD, then particle caps. 480 lines is the
look; a lower tier may go under it, High never does. A change that recompiles a program is never taken in play without a seam.

---

## 3. What a colour means

ART.md 1, with OVERLAY.md 4 and 10.4.

- **Feeling rides lightness, saturation and warmth, not hue** (Valdez & Mehrabian 1994; Jonauskaite et al. 2020): calm is low saturation,
  a fight's marks are bright, a death drains to grey.
- **Hue means what the world teaches, and keeps it**:
  - labradorite and the film = **the Mind** (reticles, wireframes, the System's type);
  - gold and violet = **Lachryma**;
  - warm clay = **the made world**;
  - gold = **won**;
  - each damage type owns one colour and one motif.
- **Real materials carry authenticity**: a glaze as it fires, a gem as it behaves.
- **Never colour alone.** Every distinction that matters also differs in **shape and lightness**, so it reads without colour vision and
  at 480 lines. Equipped carries a tick and its word, locked a padlock and its opening line, a seat a shape, a compared number a solid
  arrow (better) or a hollow one (worse).
- **Sound agrees with colour** (Spence 2011, with Wanda): high and short for light and small, low and long for dark and heavy.
- **Heat is a place on the schiller**: copper near and now, blue far and safe (`labradorite(0.93)` to `labradorite(0.3)`).
- **A screen holds at most three colours at once besides the world** (OVERLAY.md 10.4): the System's (line and type), the island's dress
  (the frame's material), the player's window colour (the dress's glaze).

**The families never cross** (ART.md, domainlook.js, CASINO-CLARITY 3, DUEL-SHOW 2):

| family | where it may appear | never |
| --- | --- | --- |
| the seven feelings | the saturated wheel: weather, paint, gems, a feeling's effects | on a domain's look |
| the seven domains | kiln glazes, chosen off the feelings' hues | as a feeling |
| suits | **only on a card's face**, beside the suit's symbol | on a seat's things |
| seats | **only on a seat's things**: rim, tokens, chips, plate, dice tray; each with a shape | on a card's face |
| the sides of a duel | whose a thing is: yours lapis, the aberrant's cinnabar; the feeling rides inside the side's colour | swapped for the feeling |
| gold | a reward, a title, a rarity, kintsugi, a medal, a rank won; the icons' and keywords' accent ("a rule you can use") | on a passive mark, on the overlay's readouts |
| the film | Lachryma's own iridescence: rims, gems, the acting piece, a top tier, a wild Major, the lit side of you in a duel | as a fixed single hue |

**The damage types** (ART.md 2; `damage.<type>`, and its status `aura.<status>` wears the same):

| type | line | colour | motif | status |
| --- | --- | --- | --- | --- |
| Impact | lawful, physical | bone and gold | facets thrown straight, a square flash | |
| Ego | lawful, mental | lapis | a hex lattice that opens and holds | doubt |
| Influence | neutral, social | rose, warm gold | slow ripples, drifting petals | charm |
| Illusion | chaotic, perceptual | labradorite | curls that turn, glints that never hold | blind |
| Delirium | chaotic, entropic | ink, violet-green | smoke up, drips down, bubbles | confusion |

Lawful is straight, crystalline, still; chaotic curls, flows, never rests. **A weather wears its feeling's damage type** (section 14).
Sacred geometry is grammar: hexagons are the lawful mind, spirals the chaotic; the owner's wife's circles (`circle_lotus`,
`circle_swirl`) are layered and counter-turning.

---

## 4. The palettes, as numbers

Copied from the JS; hex as written there.

### 4.1 The world: monochrome terracotta (`PALETTE`, `core/config.js`)

"One hue, many values." The island's lore palette: oxblood, brick, terracotta, cream; Lachryma "black, oily, ultraviolet, iridescent: it
pops against terracotta and paper".

| name | hex | name | hex |
| --- | --- | --- | --- |
| outline | `0x1c0d08` | mid | `0xb4603f` |
| deep | `0x3b1c13` | pot | `0xc46a45` |
| dark | `0x5a2b1d` | potLight | `0xd98a62` |
| floor | `0x6f3726` | pale | `0xe8ab86` |
| wall | `0x8c4a33` | cream | `0xf3c9a8` |
| wood | `0x9c5236` | glow | `0xffb27a` |
| fracture | `0xe79b75` | hot | `0xffe0c0` |

### 4.2 The seven feelings (`COLOR`, `progress/weather.js`)

Shown always most positive to most negative: Wonder, Mirth, Desire, Fury, Gall, Grief, Dread.

| feeling | hex | damage type | paint motif | motion |
| --- | --- | --- | --- | --- |
| Wonder | `#5ec8e0` | Ego | frost | slow, rising, hushed |
| Mirth | `#f2c84a` | Impact | dots | bouncy, popping |
| Desire | `#ff7a4a` | Influence | ripples | pulled inward, a heartbeat |
| Fury | `#c80018` | Impact | cracks | fast, outward, jagged |
| Gall | `#8a5ac8` | Ego | curds | viscous, dripping, corroding |
| Grief | `#8fb0ff` | Illusion | streaks | slow, falling, sinking |
| Dread | `#3f6a4a` | Delirium | marbling | creeping, contracting, dark |

Two at once is **an agate**: the stronger is what happens, the weaker its colour; opposites cancel (a pool of two opposites is fair water,
milky as nacre). Two in one pool are wedged along the marbling, never blended.

### 4.3 The film and labradorite

- **The film** (the oil film; `FILM`, `ui/brineframe.js`; `OXIDATION`, `vfx/oxidation.js`): four stops walked round a loop,
  violet `#4c0fb3`, teal `#0a8cbf`, gold `#f2b82e`, magenta `#d91a80`; never stuck on one hue. **featTint**: the film's hue shift every feat of the
  Courier's power wears (the blink's afterimage, the slam ring, the jets, every shockwave). **schillerInk**: a mark's ink with the film
  flashing through it.
- **Labradorite** (`vfx/labradorite.js`): a cyclic seven-stop palette the blues take three of, sRGB floats:

  | i | stop | rgb |
  | --- | --- | --- |
  | 0 | violet (the ultraviolet edge) | 0.40 0.22 0.82 |
  | 1 | ultramarine | 0.22 0.30 0.95 |
  | 2 | labradorite blue | 0.14 0.50 0.98 |
  | 3 | peacock | 0.10 0.70 0.86 |
  | 4 | green | 0.22 0.78 0.55 |
  | 5 | gold | 0.92 0.76 0.32 |
  | 6 | copper | 0.88 0.46 0.26 |

  The ink is `#0d0b13` (linear 0.0024, 0.0019, 0.0045). The phase is `dot(worldPos, (0.071, 0.103, 0.057)) + 0.42*dot(viewDir, (0.55, 0.62,
  -0.56)) + t*0.018`: slow across space, quicker with the view's angle, **drifting at one constant rate**. Lines soften 0.62 toward pale
  ultraviolet `(0.60, 0.58, 0.98)`. The lock's gold is the same line material's `uGold`.
- **The slip schiller** (`SLIP_SCHILLER`): a faint labradorite flash of Lachryma under every slip body's clay, at a grazing look and where it
  runs wet; one shared uniform ("All Slip is now a form of Lachryma", 2026-10-09).
- **Lachryma you hold** (OVERLAY.md 10.4): tint `#7fdcff`, schiller `#a48cf2`, deep `#2e1a52`.
- **Gold** (`GOLD`): `#ffd36a`; the world's gold for the radar `#d4a53c`; kintsugi on paper `#e7b94c`.

### 4.4 The domains: kiln glazes (`DOMAIN_LOOK`, `ui/domainlook.js`)

A domain's identity is **its colour and its sign** (REGISTERS 4.8); Anagami dresses it as a kiln-glaze tile with a museum label, other
islands wear the same colour their own way. Never a feeling's hue.

| domain | glaze | body | accent |
| --- | --- | --- | --- |
| Ouranurgy | Ru celadon, crackled | `#9cc3b8` | |
| Manifestation | fire-flashed shino, pinholes | `#e8d6c0` | orange flash `#d9814a` |
| Divination | yohen tenmoku, starred | `#1a1418` | `#b9b4e8`, edge `#7a6fc4` |
| Psychokinesis | oxblood (sang de boeuf), pale at the rim | `#8e1f1f` | |
| Possession | Jun, milky blue with a purple splash | `#7d93c4` | `#8a4f9e` |
| Alteration | flambé, copper red into blue | `#a8324a` | `#4a5fa8` |
| Spellscription | cobalt underglaze on white porcelain | `#2a4fa0` | ground `#f2efe6` |

The radar's ground is bisque `#c9a882`; The World (every domain capped) is gold.

### 4.5 Suits, seats, sides, notes, dice

- **Suits at Raku's tables** (`SUIT_COLOURS`, card faces only; a four-colour deck): Cups blue `#3b82f6` ♥, Swords green `#3fb950` ♠,
  Pentacles yellow `#f5c542` ♦, Wands red `#e5484d` ♣.
- **Suits as elements** (`SUIT_LOOK`, `vfx/readingview.js`; the reading view, card backs, class arts' ramps): Wands fire `#ff6a2a`, Cups
  water `#3fa8d8`, Swords air `#cfd8ff`, Pentacles earth and gold `#e0b040`. A wild Major wears the film. (Two suit sets: section 16.)
- **Seats** (`SEAT_COLOURS`, board-game convention, each with its shape): Red `#e5484d` ●, Yellow `#f5c542` ▲, Green `#3fb950` ■, Blue
  `#3b82f6` ◆, Purple `#a371f7` ★, Pink `#f472b6` ♥, Black `#2b2b33` ⬢, White `#f2f2f2` ○. Seat 0 is you, Red, red-rimmed and schiller-lit;
  Raku is Black at every table, Clink Yellow, Celadon Green, Crock Blue.
- **The sides of a duel** (`SIDE`, `vfx/duelview/fxkit.js`; South, 2026-10-29: "player blue-coded while enemies are red coded"):

  | side | base | light | deep | rim |
  | --- | --- | --- | --- | --- |
  | you: lapis, a cobalt glaze, lit with the film's cyan | `0x2f6fd6` | `0x9ee6ff` | `0x0e1c40` | `0x6fb8ff` |
  | the aberrant: cinnabar, a red lacquer, lit with ember | `0xc8352a` | `0xffa060` | `0x30080a` | `0xff5a40` |

  The aberrant's bands pull its feeling 35% toward cinnabar, its push meter 45%. Reason: on an earthy clay world under a prismatic film, a
  Gall or Dread aberrant read no hotter than you. Kept as they were: the gems' feeling colours, gold for reward, a domain's glaze for its
  power (your Miracle stays cobalt inside a lapis rim).
- **A note has one colour everywhere** (`DEGREE_COLOR`, `tools/crucibelle/songs.js`): gold `0xffd76a` the root, rose `0xff9ad5`, green
  `0x9be36a`, blue `0x7fb2ff`, violet `0xb49be6`; the bell's vents, the rhythm lanes, a crystal's frets, the recital's rings, the songbook's tines.
- **Dice ink** (`DIE_INK`): d4 Wands, d6 Pentacles, d8 Swords, d10 Cups, d12 the zodiac's (the film's schiller, walked), d20 gold, d% none.

### 4.6 The window colour (`THEMES`, `ui/theme.js`)

The player's own colour for every window, tag and toast: the glaze of the frame's matter (the island's dress), never a fixed tenmoku
(OVERLAY.md 15.3). South's favourites: verdigris and oxblood ("more options was really nice").

| id | fill top | fill bottom | light | mid | dark | selection |
| --- | --- | --- | --- | --- | --- | --- |
| kiln (default) | 104,50,32 | 34,15,9 | `#f1d2b0` | `#b3735a` | `#1c0d08` | 196,106,69 |
| oxblood | 118,30,34 | 36,7,11 | `#f3d3ae` | `#a5534a` | `#160506` | 200,70,70 |
| midnight | 46,62,150 | 9,13,48 | `#eef1ff` | `#8796d6` | `#05071c` | 110,130,230 |
| verdigris | 32,96,88 | 7,28,28 | `#e2f3e6` | `#6fa596` | `#031210` | 80,170,150 |
| umber | 70,60,52 | 18,15,13 | `#efe4d2` | `#9c8a74` | `#0c0a08` | 170,140,100 |

The style bible adds tenmoku, celadon, shino and lapis (not built). The window colour also inks your seal, burns the System's hanko on the
placard and tints the quest splash's sunburst.

### 4.7 Paper and ink (the map, the Seal Book: `ui/mapdress/ink.js`, `ui/sealbooklook.js`)

Washi `#ece0c4` (shade `#d9c7a3`, edge `#b89c74`), sumi `#2a1810`, sepia 132,82,44 (deep 78,44,22), gold fleck `#e0b04a`, kintsugi
`#e7b94c`, bisque `#d6bf9c` (dark `#b49a76`), vermilion `#c23a22`, you `#b8321e`, salt `#efe6d2`. The Seal Book: sumi `#1f1611`, vermilion
`#d64834`, washi `#f3ead8`, brass `#b8913f`.

### 4.8 The pixel kit (`ui/pixel.js`)

Icons drawn at 1x on a fixed twelve-step grey ramp and recoloured by palette swap, scaled by whole numbers only, never smoothed.
- greys: 20, 46, 53, 59, 67, 78, 86, 102, 133, 179, 196, 233
- clay: `#1c0d08` `#2a120b` `#3b1c13` `#45211a` `#4f271e` `#5a2b1d` `#6f3726` `#8c4a33` `#b4603f` `#e8ab86` `#f3c9a8` `#fff1dc`
- mind ("the indigo of a mind"): `#0a0612` `#170f2a` `#211638` `#271a42` `#2f1f4f` `#38255d` `#432c6e` `#563889` `#7650b8` `#b49be6` `#d2c3f4` `#f6f0ff`
- gold: `#1c0d08` `#3a2208` `#4a2c0a` `#55340c` `#62400f` `#704b12` `#7f5816` `#9c701e` `#c9962c` `#f2cc5a` `#ffe08a` `#fff6d0`

---

## 5. The precepts: what each kind of thing looks like

ART.md 7 (code cites them as "docs/ART.md, precept N").

1. **Clay is solid, warm and outlined**: the world, the folk, the pots. The cel ramp, an ink outline, the terracotta palette; built
   surfaces are one modest tiling texture times a palette colour, a room glaze over it where a potter would put one. Clay squashes,
   wobbles, settles, breaks into shards; it never glows except where it holds Lachryma or a kiln's heat.
2. **Lachryma is matter, never line.** How much is shown first by volume, fill and brightness (the tube, the beads, the rim, the filigree lit
   with its load, the bottles draining). A number may stand beside it, never in it.
3. **The Mind is black labradorite, drawn in lines**: lines are the schiller, softly rainbow toward pale ultraviolet, additive, a pixel wide
   at 480 lines; surfaces are ink with the schiller rising at the turn. A wireframe bursts in once, then holds or turns at a constant rate;
   nothing blinks at a variable rate; low-poly on purpose (under ~40 segments). After Vagrant Story's sphere, Parasite Eve's dome,
   Gearbolt's closing frames, Rez's lock squares, ZoE's ring radar.
4. **Gold is yours**: a reward, an achievement, a rarity, kintsugi. Kept off passive marks and off the overlay.
5. **Reach is a volume on the body; state is a frame on the target**: a dome round the Courier, a closing frame or glyph on the thing.
6. **Magnitude is hue, size and closure first**: a ring's radius, a frame closing, an arc's fill, cool (far, safe) to hot (near, now). A
   world mark carries no numeral; the number goes on its tag or in a System window, in the System's type, and rolls when it changes.
7. **Words live in the System's surfaces**: a tag, a System window, the Book, the title placard, Raku's tables, the log, the dialogue box;
   never stock. A world mark stays punctuation: a glyph, a chevron, a frame, a bar.
8. **Comfort**: large wire volumes are low alpha, depth-tested, shown only while choosing; nothing large changes brightness at a variable
   rate; motion is things actually moving.
9. **Motion is exaggerated, whimsical, grounded** (South: Monster Hunter's way): section 13.

Two more that every piece obeys:
- **Every number that matters has two avenues or more** (South, 2026-10-15, the Lachrymato Bottles draining as well as the Lachrimeter):
  the body or the world, the overlay, a sound, and the log when it changes.
- **The world's marks are diegetic where they can be.** Whatever can be said with a mark on the thing (a ring on the ground, a glow on a
  weak point, the resist ward) is not said in text.

---

## 6. Materials: Lachryma, liquids, glazes and the made world

### 6.1 Lachryma (ART.md 3; LORE.md 8)

- **Liquid** is near-black with the oil film's thin-film sheen. **Crude is not water**: no white foam, never water-blue.
- **The oxidation clock** (one clock for a bauble and a slick): fresh cream (a bauble just out of the clay) through amber, oxidising to crude
  near-black with the film from 7 to 22 real seconds, into the ground by 40.5. A slick enters at crude: black and glossy with the film only
  at its rim and at a grazing look, then thinning (bands come up, the hue walks), a pale sheen, soaked away (thinned at 0.3, sheen at 0.72,
  gone at 1).
- **Solid** (Lachrymite) is **bismuth**: stepped hoppers, oxide colours face by face (`vfx/bismuth.js`). Cubes are coins of it.
- **Mental** is labradorite.
- How much you hold is shown as matter, never a digit.

### 6.2 Liquids (`vfx/liquid.js`; packs baked from the owner's noise photographs)

- **Water paints its floor**: ripples, caustics, depth colour, Fresnel short of a mirror, sparkle welcome. **Water is never plastic**
  (South, 2026-10-08): its highlight broad and soft, its gloss varying in slow patches, the rings bending the light and never whitening,
  nothing glinting in one even coat.
- **Lachryma is ink** with the film in its cells and veins.
- **The caustics** are a Voronoi cell texture in two layers: curved threads swelling into knots where three cells meet; the second layer a
  little apart in a cooler, more saturated hue and fainter, so the line is white where they meet and splits into colour where they part
  (a real caustic's dispersion); the marbling bends the net so it writhes; a slow wash keeps it from tiling.
- Liquids may shimmer (water and Lachryma above all); nothing else does.
- Prior art: Sunshine's crossed waves, Portal 2's flow maps, Sea of Thieves' crest glow.

### 6.3 The glazes on the vessel (`courier/vessel/glazes.js`, patterns `vfx/finish.js`)

- Start: terracotta, bisque, shino. Achievements: celadon, tenmoku, raku, oribe, oxblood, jun, nuka, copper lustre, Lachryma black.
  Medals: hare's fur, oil spot, guan, kinrande, ru, yohen tenmoku. Shop: natural ash, kaki, ame, cobalt, majolica, salt glaze.
- Each rare glaze carries its **kiln pattern** drawn as the real one forms, fading as its cells shrink below two pixels (no shimmer at range).
- The kiln also sets gems with their real optics (a stone's mineral: amethyst's zoning, onyx's bands, labradorite's schiller, tiger's eye's
  line...), hair finishes, skin tones (IVORY .. EBONY, the undertone lit through thin edges) and nineteen skin patterns.
- **JELLY-CROWN** (pattern 7, the dip): a slip-green celadon `0x8ab894` dipped to the chest, stopping in the urn crown's broken lip, thick
  along the lip and crawled apart above it (kairagi), the jelly's wet slip `0x7a5434` below. Nothing in it glows: a lit crackle on the vessel
  reads as its cracks. After Ru and Longquan, the Ido bowls.
- **EYE CUP** (pattern 6, the eye): Attic black-figure in the ware's colours (red clay `0xc8643a`, black `0x1c1410`, added white and red),
  an eye on every part, staring. After the Attic eye-cups (c. 540 to 500 BC: Exekias).
- **The worth of a look** follows the folk's tiers (LORE.md 8): earthenware terracotta, bisque, shino; stoneware ash, kaki, salt, ame, nuka,
  majolica, tenmoku; porcelain cobalt, oribe, hare's fur, celadon, raku, copper lustre; the Court guan, Ru, jun, kinrande; the Prince's own
  porcelain skin, yohen tenmoku, oil spot, oxblood, Lachryma black.
- **Achievements show on the body as kintsugi** (LORE.md 6). A vessel's crack is per region and in its base material's way: clay cracks,
  glass crazes, nacre chips.

### 6.4 The room glazes (`vfx/roomglazes.js`, the room glaze atlas in `vfx/surfaces.js`)

**The building is fired clay, a potter's building.** Downstairs the making, upstairs the showing, the hub the measuring. Terracotta stays
the ground everywhere; a glaze goes only where a potter would put it, a few to a room, never a rainbow.

| where | room glaze |
| --- | --- |
| the kiln domes, the mouth's lintel | natural ash (Bizen's goma where thin, Shigaraki's green bidoro pooled) on firebrick |
| the chimneys | firebrick, bare |
| the ground floor's ware | bisque and terracotta (waiting for its glaze firing) |
| the gallery's plinths | majolica white; the haniwa, dogu and Jōmon pots stay bare on white, as a museum shows them |
| the showroom's stand | tenmoku (Jian), rust only as specks |
| the showroom's ware | celadon, white porcelain, tenmoku bowls, shino with one oribe, one sang de boeuf vase at the top (the building's one red glaze, as rare as the real one) |
| the hub's walls | salt glaze on grey stoneware brick (a Victorian works' glazed brick): a grey box in the red course, a landmark |
| the Index's pedestal | celadon (Longquan); Pip in bisque beside it |

How it is drawn: the clay body's pattern first, then the glaze from one 128 x 128 atlas, a metre a tile, mipmapped: **R** the pooling,
**G** the runs (6 to 12 cm, thin to a bead), **B** the orange peel, **A** the specks. A glaze pools thick in floor-facing faces and recesses
(mortar, grout), runs thin over what stands proud; a clear glaze shows the body through it, an opaque one hides it; its gloss is the glass's
own; its sheen is the room's light. **No crawl**: the finest mark is 4 texels (3 cm, three pixels at 4 m at 480 lines); where a glaze stops
is a fixed band of its cover, never one widened by `fwidth()`; on a curved face the atlas is read on three axes and blended by the normal.
Not drawn, and why: crackle (a net a texel wide would crawl), slip-trailed lines, hare's fur on a slab (it reads as wood grain).

Proposed for later rooms: the movement lab buff bisque and ochre; the mill iron-red, soot and ember; the siege black basalt, raku white and
oxblood; the circuits porcelain with blue underglaze and cobalt.

### 6.5 The made world, things and forms

- **The world is thrown and fired**: lathe forms, slips, glazes, kiln marks. The tools are instruments with a silhouette and a stance.
- **The Vessoul's forms are one hand's work**: the sloop is the Pneuka Jar on its side; the garden is inside the Jar.
- **Skirts**: a model on the ground declares its foot, so no hard line shows where it stands.
- **The owner's paintings and models are the source of truth** (the placeholder audit): the Courier, the painted sky, the spell circles, the
  maker's pixel art, the Lantern Wisp, the god hand and the Pneuka Jar, the clapperjars' grey painting (tinted by each jar's colour). The
  Courier's model is not to change.
- The folk (LORE.md): fragments of Kaolin, finer the artistry the finer the shape, unisex by construction; their tier is their firing
  (earthenware clapperjars < stoneware < porcelain < the Court). Saggar celadon with an oxblood headscarf; Raku crackled raku, copper lustre,
  a fez; Grog tenmoku and a straw hat; Pip raw bisque and a cap ("not yet glazed"); Strawman sewn straw, "the one mind on the island sewn
  rather than fired"; Letty Marque nacre. The Prince's headpiece is crown, top hat and kiln chimney at once, drip glaze under its rim.
- **Strawman's family** is its own register: burlap, straw, Pip's button eyes and stitching, the red and cream target rings.
- The sentinel is a shield-bearer haniwa risen out of the sand, a calm light in its hollow eyes.

### 6.6 The Spirit Garden (Dual Hearts' pastel air; `vfx/garden/`)

- Pastel air tinted by your draught, a cloud sea below, toy planetoids; a feature wears its feeling's colour; a form is its element plus a
  halo (Law) or horns (Chaos).
- **The grounds the hand paints wear their phase, not their feeling**: moss jade cushions, ash pale over embers, loam ochre clods, slate
  silver-blue cleft, silt blue-black crazed; the feeling only the accent (dew, embers, a gleam in a crack). Ground first, mood second.
  Borders height-blended, never a smear.
- **The water is the feeling, outright**: Lachryma in its canon colour, dark where light goes in and glowing from inside as it deepens; the
  film in its veins and at its meniscus; still water lies level and glows evenly by day; wet ground darkens and glosses for 20 real seconds.
- **The rain is your draught**: thin streaks toward the sky's pale, each falling to its own planetoid's heart.
- **The plants are toys** (chunky moss cushions, herb rosettes, reeds with a cattail), lit by up-turned normals like the ground, shrinking
  away past 18 m. **A cascade is a ribbon** frayed white at the edges.
- **The trees are grown, not built**: a crown of leaf clumps lit as one soft round mass, never leaf green but **labradorite** (dark stone
  walking ultramarine, blue, peacock, green as you go round it), edged and veined in gold, on plum-dark bark.
- **A seed grows into one idea** at every size: clay wheel-thrown, crystal faceted and split into a geode, coral a reef, bowl a tea bowl,
  ring a porcelain donut, bone sandstone with Lachrymite fossils; what it was fed is a tint in patches, second.
- **The press**: the soul colour is its only bright thing, never written. The bath is neutral (Albers): black Lachryma over a dished clay
  floor. Every colour on it is `wheelColour` (Oklab) and self-lit through `selfLit` (the tone curve and grade undone), so a tile shows its
  glaze exactly. **The surround is grey while you judge**. **Everything that answers is physical**: a firing is a hit-stop, a burning glass,
  a white kiln heat cooling to crazing; a refusal a crawl, a break's glint or a gutter, never a flash or a word.

---

## 7. Registers and islands' dresses

**The registers** (REGISTERS.md, South 2026-10-13: "Fool's Fortune is much, much bigger than just Anagami Island"): a thing is named and
dressed from the register of widest reach.

| register | motifs |
| --- | --- |
| Psyche (universal) | Jung, alchemy, feelings, weather, myth, tarot |
| System (cyber, meta) | .hack, data, glitch, neuralese, the ledger, the System's voice |
| the vessel (carried) | a made body with a format and a base material (clay first; glass, nacre... earned); its words material-neutral (crack, shatter, made whole) |
| island-local | Anagami clay, kiln, slip; Margarite pearl, lamp oil, the King's marque; Entropolis glass, amethyst; the Emocean the sea and sailing |

"Nothing in Anagami's own register changes. The clay stays exactly where it belongs: on Anagami." A material is "a base shader and a crack
pattern". The Heavenly Kiln's dressing follows your base material (kiln for clay, furnace for glass).

**An island's dress** (Espada's names, ruled 2026-10-16; OVERLAY.md 15.4): the overlay's material on an island, changed under the seam on
arrival, a hero moment (South: "Very very resonant with the idea that you're in a foreign environment that changes you. (Very Kingdom Hearts
2!)"). Ruled: **"the window colour is the colour, the island the material."**

| dress | island | material, ornament, motif |
| --- | --- | --- |
| **Clay** | Anagami | glazed clay, kiln marks, cord-marked (Jōmon) bands, kintsugi gold in the joins |
| **Nacre** | Margarite | mother-of-pearl, lamp brass, the King's marque stamped as a hallmark; Ryukyuan raden |
| **Glass** | Entropolis | etched glass, amethyst, frost geometry |
| **Brine** | the Emocean | rope, tar, salt crust, sailors' knots, Lachryma spray beading on the frame; silvered driftwood and Stockholm tar |

The Clay dress in code (`clayDress`, `ui/goalswindow.js`): base gradient `#7a4630` to `#4e2a1c`, grog speckle (cream `rgba(255,236,214,.18)`
on a 4 x 5 dot lattice, dark `rgba(40,20,10,.35)` on 6 x 7), the window colour fired in at 0.22 to 0.3, a rope band `#a8664a` / `#5c3020`
at 62 degrees, a tab `#5c3424` to `#36190f`. The Brine frame (`ui/brineframe.js`): the window colour as a tarred glaze, a salt crust of two
still dot lattices, a twisted-rope band `#cbb27c` / `#6e5630` at 118 degrees, a tarred tab `#2a221b` to `#120e0b`.

**Instrument skins** are a preference like the window colour: the instruments' housing worn as one set (brass and glass stock; bone and
amber, jade and gold, obsidian and silver, blue and white, raku, coral reef, clockwork, overgrown, mimic), never the readout.

---

## 8. Type

OVERLAY.md 10.2 and 15.1 (South: "We're aiming for a mixture of cyber and fantasy"): **a name is carved, a count is computed, a line is
read.** No other face, with two older ones kept below.

| slot | face | size at the 480-line present (whole dots) | use |
| --- | --- | --- | --- |
| names | **Cinzel** (Cinzel Decorative for decorative caps) | 14 to 36 px; the placard up to 72 | window headings, places, titles, lore names, the Major Arcana: the fantasy; tracked uppercase in tabs (`.14` to `.2em`) |
| counts | **Jersey 15**, tabular figures | hero 36 to 72; a row's 14 | every number, rank letter, blow readout, row label: the cyber |
| reading | **DotGothic16** (the System's type: ".hack's fake desktop, the PS2's debug and memory-card screens") | 14, never 12, 16 or 18 | every line of words: tags, rows, the log |
| lore | IM Fell English (italic), "the Veritome's handwriting" | | lore and hints, **on hover only** |
| windows' own text | M PLUS Rounded 1c ("the rounded gothic of the era's Japanese menus": Kingdom Hearts, Wind Waker, Dark Cloud 2) | | the older windows (theme.js) |

- **Every count that can change rolls**: an odometer a digit (0.4 s, 50 ms stagger, an overshoot), a slot reel for a word.
- Text on whole pixels, unsmoothed; an ink outline one dot wide where it crosses the world.
- **Labels may tilt (3 to 12 degrees, Persona 5's); numbers never tilt.**
- **The dot**: one dot of the present is `innerHeight / 480` CSS px; every UI size is whole dots.
- All faces SIL OFL, bundled.

---

## 9. The overlay: the System's sight

OVERLAY.md, the direction of 2026-10-15 (it replaced "no words, no numbers"). South: ".hack//IMOQ, digimon world, persona 5? That sort of
maximalist but also diegetic, representing a cyber-psychic world overlaid on a physical one. The HUD is supposed to more like mixed reality
or augmented reality Watchdogs-like." "If there's something I've noticed about good JRPGs, the UI is never 'stock'."

**The style**: a diegetic augmented-reality interface (an FUI), maximalist, moving type, a strict hierarchy: the Vessoul's psychic sight
drawn as the System's operating system. The fiction already holds it: the System is the isekai's System; the Veritome's memory is the Book;
Lachryma has a signature everywhere, and the overlay is what the Courier sees of it, as Dennō Coil's glasses see the city's cyber layer.

### 9.1 The rules

1. **The overlay reads what is; the log says what happened.** Words and numbers allowed (a name, a count, a price, a rolling score) in the
   System's type; never narration.
2. **It sits on the thing it is about, or opens in the air before you.** A readout is a tag pinned to its thing; a sheet is a window
   summoned in front of the Courier with the world behind. Nothing is a flat page under a veil when it could stand in the world.
3. **Maximal, with a strict hierarchy, three layers**:
   - **the hero**: one thing at a time, huge, moving (a claim, a title, the pool when low), 36 to 72 px in the names or counts face;
   - **the readout**: labels and numbers near their things, 14 px (a key number 14 to 27);
   - **the texture**: data rain, hex grids, scanlines, glyph margins, running code, 8 to 14 px at 20 to 45% opacity, dense, alive and
     **carrying no meaning**, never over a word or in the hero's box. If the hero is unclear, the texture is cut, never the hero.
   - Detail by gaze: far a dot, mid a name, focus the full tag; a tag keeps its screen size and fades past 30 m.
4. **Two avenues or more for every number that matters** (section 5).
5. **Nothing is stock.** Banned, with what replaces each (10.7):

   | banned | instead |
   | --- | --- |
   | the dark see-through rounded rectangle | the island's matter glazed in the window colour, chamfered and folded corners, keylines |
   | a browser font (Trebuchet, Segoe, Georgia, monospace, serif) | the type slots |
   | a plain table | `LABEL ······ value` rows, a hairline and a glyph between sections |
   | a drop-shadowed card | a keyline and the glaze pooling at the edge |
   | a web button (a pill, a bevel, a hover tint) | a slot in the frame: the key in a bracket square, the schiller lit when chosen |
   | appearing (a display or opacity snap) | an entrance |

6. **Motion is meaning**: a number rolls, a window opens and closes as an act, the texture moves on its own. Comfort holds: nothing
   flashes for attention; nothing large changes brightness at a variable rate.
7. **One toast: a title** (South, 2026-10-15: "reserved for achievements of serious note, like something that awards a title"). The one
   other pop-up is a quest's splash (South, 2026-10-31).
8. **Gold means won.**
9. **Ma** (間): a beat of stillness before every hero moment.
10. **Every overlay piece is a made object** (clay, brass, glass, paper, lacquer) with labradorite light inside; what cannot be an object
    stays a line. **Two influences a surface, never five.** **3D is the warm direction** (South, 2026-10-17): frames and gauges as lit
    meshes in the overlay's own scene, icons as small turning models.

### 9.2 The frame (a System window)

- **Matter**: the window colour fired as the island's dress, opaque (92% or more), the glaze pooling lighter at its edges. Never a
  see-through navy slab.
- **Line**: labradorite, a 1-dot outer keyline and a 1-dot inner one 2 dots in, walking the schiller; chamfered 45 degrees on two opposite
  corners (top-left, bottom-right), one corner folded (Dennō Coil's), a corner glyph in the others (a knot in Brine).
- **Header**: a tab standing off the top edge, cut on a diagonal, its name in the names face (`SYSTEM // STATUS`), a strip beneath with the
  path (`VESSOUL ▸ THE COURIER`), the game hour, the close key.
- **Sections**: a hairline and a glyph; rows `LABEL ······ value`; tabs are binder tabs of clay on the window's side. A hex mesh behind rows
  at 5% alpha, 12 px cells, still.
- **Entrance** (0.15 to 0.35 real s): a point, a line at the summoning hand, the frame unfolds, the body scans in top to bottom (a bright
  band), the header lands last. **Exit**: the reverse in two thirds the time. Threads of the schiller run from the bracelet to the window's
  corners while it is open.
- Windows are the player's own, seen by no one else (South, 2026-10-16).

### 9.3 The marks (sections 2 and 3)

| mark | job | geometry | material |
| --- | --- | --- | --- |
| ring | a gauge round its object | a flat annulus at the foot, a band between two frame lines | the band Lachryma (yours) or labradorite (the Mind's reading); the frame labradorite |
| arc | a direction or a share | a segment outside the ring | labradorite, hue by heat |
| bead | one charge, one act ready | a glass pearl | Lachryma filled = a charge; empty glass = spent |
| bracket | attention: this one | two or four corner ticks, 28 to 40 px at any distance | labradorite |
| seam | damage | a jagged pale line in a dark wedge | the clay's cream, on matter only |

Lines 1 to 1.6 px, never under 1. A ground ring is the footprint x1.25 (at least 0.6 m), its band 14% of the radius, at least 24 px on
screen, fading past 30 m. Beads at most four: past four a count becomes a fill.

**The states** (each eases; one pulse on a change of state, never while it holds): empty (frame only, inside at 18%, drains 0.25 s),
filling (from one end, eased 0.12 s), ready (whole, a white glint top-left, one pulse 0.35 s), open (closed, ticks turning one turn in 6 s, a
bright head running round), refusing or immune (frame dashed, fill 40%; a refusal at the moment of use is the ward glyph), gone (fades 0.6
s; a creature's 2 s after its value last changed).

**The target mark** (South, 2026-11-22: the lock, the tags and the chevron one mark): one prism of black labradorite (two nested inverted
pentagonal pyramids) in states: USABLE, the interact chevron, rainbow-edged; LOCKED, larger, gold-edged, its inner turning faster, its five
side edges run on past the point as spikes that close round the locked thing; READ, small and dim over a creature wearing a tag, the tag
hung from it on a thread. A world mark: no words.

**World marks** (no words, no numerals): a glyph pop, the target mark, the letterbox, the fish portrait, a Figment attack telegraph, a ring,
a bead, a bracket, a frame, a bar. A wall hides a creature's marks as it hides the creature. A glyph pop is drawn a metre or more nearer the
camera, shrunk to the same size.

### 9.4 Tags, familiarity and the Veritome's sight

- **A tag** is a readout pinned to its thing on a leader line (one bend), in the System's type. A creature's is **the scan** (South,
  2026-10-18: "I'm drawn more towards C"): the creature's silhouette sampled into a pixel sprite in a CRT lozenge, readout lines beside it,
  the sigil-eye as its lens; an ofuda slip, black labradorite edged in the schiller, the lock's gold on the locked one. Shown only at the
  lock-on and in the Veritome's raised lens. **What the lock reads** depends on the tool in the hands (none bare-handed or with the
  Sondelass; every line with the Veritome).
- **Familiarity** (South, 2026-10-16: "The granularity of information you have on something is directly proportional to your experience
  with said thing"):

  | level | name | health | a blow's readout |
  | --- | --- | --- | --- |
  | 0 | UNKNOWN | ??? | a hit flash and cracks only |
  | 1 | GLIMPSED | a bar in quarters | its size: graze (< 1/10), wound, maul (> 1/3) |
  | 2 | OBSERVED | eighths | the leading figure (~10, ~200) |
  | 3 | STUDIED | the bar | the number; build-ups named |
  | 4 | UNDERSTOOD | the numbers (34/60) | the number and its reason (13 x2, weak to Ego) |

  A blow's readout rises off the thing in the System's type, sized by its mark (a maul is the hero for a beat), gone in under a real second.
  The tag grows a pip a level. **A scrambled line is still a line**: the tag's shape is the same at every level; a line not known is the
  running hand churning in hard light, a line held by a plate but not appraised is **latent** (still, in the window colour, with a plate's
  corner mark), and appraisal decrypts it (a hero moment).
- **The Veritome's sight is where an enemy's feelings are read** (South, 2026-11-23): every look on a creature beyond its body (a lasting
  status's aura, the stun's stars, type tells, glyph pops, panic, temper, the agate, a data bug's aura, the stun build, the flinch's tint) is
  drawn only through the raised lens. In the plain world a creature answers with its body and its existing animations; VFX there only for a
  persistent status. A sight is a convenience, never a key, **drawn over the viewfinder, never as a full-screen filter that hides the
  world** (the lesson of Batman's detective mode, which players never turned off).
- **The Flash** (OVERLAY.md 5; South: "Remember, Fatal Frame and Pokemon Snap"): the meter lives where you aim from. Through the lens the
  capture circle is the Flash's; a photograph's quality is four ink corner brackets closing on the parchment's inner edge; a shutter chance
  lifts the margin 25% toward white over 0.08 s, once.
- **The safari lens**: a safari camera over the viewfinder (a leather cover, a knurled brass bezel, instruments engraved and inked gold), the
  focus ring hunting then locking gold, a six-bladed leaf shutter, a plate's print with its stars stamped one by one.

### 9.5 The instruments

All on the right edge (the log owns the left): the Sight above, the Lachrimeter below.
- **The Sight** (top-right): compass, barometer and clock in one, a brass astrolabe's face; its needle to the waypoint (Jack Sparrow's
  compass: it spins when uncalibrated), the weather's liquid in its globe roiling with the Dissonance Level, a wadokei hour ring (unequal
  hours, sliding plates), the Dissonance arc riding a clay yoke, the place plate.
- **The Lachrimeter** (bottom-right): a thermometer. The bulb and the lit column are the pool; a tenmoku scale plate with neuralese numerals;
  a VFD count; the held stretch (what a cap holds off) crazed above a cracked clay seal; the expansion chamber where it brims; the
  Lachrymato Bottles' valve; the Blink's pearls on a brass rail (combat only); the cubes' balance in a Nixie window on the plinth.
- **The spiritual link**: one thread of the film from the bulb to whichever tool UI is in hand; a spend runs down it as a bead.
- **Each tool's own UI** is drawn as held in the right hand, the edge inboard: the psygun's cylinder (its shape its chamber count; a
  quincunx for seven; "flex on satisfying animation when it comes to cycling the chambers"); the Sondelass's guard (the form growing out of
  it, the lure ring of seven feelings, an unawakened feeling a dark seat); the Soul Brush's desk (a brush rest of seven glazed peaks); the
  Lockheart's reliquary (the coffin on its chain, Possibilikeys and their break chances); the Crucibelle's songbook (a Maelzel's metronome
  whose rod lands on the bell's beats, ten kalimba tines in their notes' colours, a song as neumes). **The wheel turns what the tool holds;
  what it costs shows on the Lachrimeter.**
- **The wire compass** (the Dreamvane's): every line keylined in the opposite tone, the ink taken from what is behind it (pale on a dark sky,
  dark on a bright one).
- Prior art: VFD and Nixie tubes (a warm valve glow, the rolling stack), the wadokei, the astrolabe, the Antikythera mechanism, Polynesian
  stick charts, Dead Space's RIG, Metroid Prime's visor, Ratchet & Clank's quick-select.

### 9.6 The texture layer

- **Neuralese alive** in the margins, the screen's edges and the log's gutter: a hexagonal cellular automaton (B2/S34) or Lenia, 8 to 12% of
  cells alive, gliders the idle chatter, a generation every 0.15 to 0.3 real s, each cell easing 0.15 s (never a strobe); a word condenses
  into a still life; a curl-noise flow field combs motes into a glyph for big moments.
- Ruler ticks round a focused tag (a tick every 4 px, a major every 5th, moving only when its thing moves); a barcode strip and hex ids
  (`0x5LJ-0217`) at a window's foot; scanlines on the log (1 line in 3 at 6%) and the entrance's band.
- Neuralese meant to be read is drawn at 2x (a cell two reading lines tall); at 1x it is texture only (South, 2026-10-17). **No borrowed
  script appears anywhere** (the katakana placeholder is gone).

### 9.7 The log: the System's terminal

South, 2026-10-16: "Full send on the reskin." A terminal, not a chat box: the reading face; each line typed a character at a time (a whole
line about 0.15 real s); a block cursor at the `>` prompt; scanlines and a faint phosphor bloom; a channel is a prompt glyph and a colour at
the line's head; a dim stamp a line in game hours; texture in the margins, never over a word; a hero line (an achievement, an art, a title)
printed bigger and glitching in. The System's voice: section 10.4.

### 9.8 The pop-ups

- **The title placard**: a Jōmon clay placard handed down from the light by the System, heavy, flame-rimmed, cord-marked, baroque, "never
  cartoonish" (South rejected the first toast as childish: "an ancient Jōmon clay baroque placard of achievement straight from God (the
  System)"). Its title is written in the running hand, then a curl-noise flow field **combs** it into the English title, cut rough in Cinzel
  and gilded; the System's hanko burned in the window colour. The ware climbs with the achievement tier: earthenware with one lug (Easy),
  stoneware with fire flash (Medium), porcelain with cobalt lines (Hard), celadon (Elite), raku crackle with copper flash (Master), a full
  cockscomb slab with a kintsugi seam lit from inside (Grandmaster). Each island's dress swaps the matter (Clay; Nacre with brass and raden;
  Glass acid-etched with amethyst; Brine driftwood and tar) and keeps the tier's shape. Beats in real s: descent 0.4, contact 2.8, writing
  3.6 to 5.0, comb 5.4, English 6.5 to 7.4, settle 8.0, hanko 8.4, out 11.0. A standing gets none.
- **The quest splash**: EVENT! slammed over the window colour's sunburst with the quest's name on a clay ribbon (Tomba!'s), or QUEST
  COMPLETE! in gold with gold flecks (RuneScape's scroll); held, then flown to the left edge where the quest journal takes over. Both wait out
  a live moment.

### 9.9 Windows in the Clay dress, and others in their own

- The goals window and the quest journal stand at the left edge one under another; a quest's state in RuneScape's three colours as glazes
  (iron red NOT STARTED, Seto yellow IN PROGRESS, Oribe green COMPLETE) **and a shape** (an open ring, a ring half filled, a full disc with a
  check cut out).
- The Assay's window is the isekai status sheet: a row an aptitude, ??? as a scrambled line until enough readings.
- **The map** (map-board-v1, 2026-10-25): sumi on washi. Three tiers: sensed a dry hatch, charted a sepia wash, understood a full wash
  flecked with gold; walls a dark stroke with a lit lip. The island level as glazed Clay-dress tiles in the window colour, the area you are in
  lit with its keyline walking the schiller, a whole area rimmed in kintsugi gold, an unvisited neighbour cracked bisque with ???. One
  needle, never two (the Sight's). A place's name shows only once charted (Hollow Knight). The area's page: a checklist `LABEL ······ N of M`,
  blank slots until found, one hero number. Each done square of the open sea stamped with your seal in vermilion.
- **The Seal Book**: a goshuinchō, an island's pages one concertina of washi behind a cover in its dress; the place's seal and your imprint
  pressed in vermilion, its name brushed down the right edge, the date in neuralese numerals at the foot; a page not yet sealed blank, its
  cradle's number pressed blind.
- **Entropy Tactics** wears a look of its own, never the house's (South, 2026-11-06): a void, an oasis, the board's tiles, Rider-Waite-Smith
  scans moved by soft regions, a tilt-shift while seated.

---

## 10. Clarity: cards, icons, keywords, show then say

CLARITY.md (South, 2026-10-08: "None of those entries tells me jack diddly about what they do mechanically").

### 10.1 The two-second test

A first-time player looks at any choice for two seconds and can say what it does, how to use it, and what it costs and how often. "If any
answer needs a paragraph, the UI has failed, not the player." **The UI says what a thing does, in the words other games already taught the
player**: a **label** (a genre word: Grapple, Bomb) on the face, the **lore name** (the hook, the toll) only in the detail.

### 10.2 The choice card (`ui/choicecard.js`)

One order on every card, so the eye learns where to look once:
1. **icon** (pixel art at 1x, scaled by whole numbers);
2. **label**, big;
3. **one line of effect**, verb first, at most 8 words, numbers in colour;
4. **stat chips**: small icons with numbers, never prose (range m, angle °, cost, charges ×3, cooldown in real seconds, duration);
5. **the key** ([1], [LMB], or "passive");
6. **state**: equipped (a tick and its word), ready, locked (a padlock and what opens it).

The lore, in the lore face, on hover only. **Compare** arrows on what would change. **The slot row**: a loadout as a bar (Gradius).

### 10.3 The icons and keywords (`ui/icons/`, `ui/keywords.js`)

- **The icons are enamel in a wire** (cloisonné): only the light shape is drawn, bevelled from the top left, keylined in the darkest grey, so
  they read on every window colour and on a pale ground; 16 px at 2 px a pixel (8 px chips at 1). **Each is a picture of what the thing
  DOES** (the Grapple's grapnel, the Bomb's bell ringing out), never the tool ashore. A state is a palette swap, never a redraw.
- **The keywords** (bold with their icon wherever they appear, explained on hover; gold): Absorb (a mouth over a dot), Parry (a crossed
  blade flash), Bomb (a ring burst), Lock-on (a bracket reticle), Weak point (a cracked eye), Stun (stars), Energy (the pool's drop),
  Cooldown (a clock wedge), Charges (pips), Hull (a cracked plank), Fuel (the bottle), Passive (a ring); and the melee loadout's Stagger,
  Knockback, Launch, Guard break.

### 10.4 Show it, then say it

- **Preview in the world** (Into the Breach): a mount's reach drawn on the crude round the moored hull before it is a word, at its size at
  sea, one at a time, its motion saying which way it works (a spray's arcs out, a vacuum's in), in the mount's colour, its lines screen-space
  (never under 1.5 px), hidden by what stands in front, breathing at one slow rate, no word or number. A garden feature's footprint likewise.
- **A demo loop**: a card held 0.5 s plays a two-second loop of the thing in use (Mega Man's weapon-get).
- **Diegetic first**, then a visual chooser (cards in a row, a radial wheel for 4 to 8, a slot bar), then a list of cards, then text rows only
  for long reference.
- **The System's voice** (South, 2026-10-31 and 11-01): old instruction booklets (Super Mario Bros. 3, A Link to the Past, Super Metroid,
  FFVII, Ocarina of Time). A status line, thing first ("Psygun swapped to Main."), or an instruction, imperative then result ("Press F at the
  Shrine to rest."). Never "I" or "we"; "!" only for a real reward; plain words first.

### 10.5 Raku's tables (CASINO-CLARITY.md)

South, 2026-10-15: "I can't reliably tell how I'm supposed to play ANY of the games." The bar: a nine-year-old works a game out in two
minutes. The look: **"the Lachryma labradorite, all-out"**; "every element readily identifiable, colour-coded, and sized by its importance".
**Clear is not plain**: hierarchy from size, motion and colour, never from omission. Legal pieces lit in the schiller; the suggestion marked
in gold, never forced; previews on every choice (Monster Train); a size ladder a game, the largest first.
- **The count-up** (Balatro): a total rolls, never jumps; a big score counted in its parts, BASE × MULT, each reason lit in turn, a `x`
  slammed bigger, the boxes multiplied into the total on a slot reel from the right. Tier 1 a chime; tier 2 the cloth's sigil flares; tier 3
  **the hall's all-out**: the whole bazaar's neon goes labradorite, the screen shakes in proportion, the number held big before it banks.
- The bazaar hall is the Gold Saucer on clay.

---

## 11. Neuralese on things: the running hand, the Comb, numerals, seals

LORE.md, NEURALESE.md, OVERLAY.md 15.5 and 15.6, HANKO.md.

- **The running hand** (the reading script; `ui/runninghand.js`): an abugida in a Thai-and-Tamil hand (South, 2026-10-17: "a combo of the
  two"), strokes built like Goetic seals and chip layouts: "East Meets West retrofuture". Our own glyphs, never real Thai or Tamil (they would
  read as broken words). Letters hang from a continuous baseline, **the bus**; each starts at a pad (filled: voiced, open: voiceless); place is
  where the pad sits, manner is the body (stop a straight stem, fricative notched, nasal doubled, liquid a Tamil bowl); vowels sit round the
  letter (i above, u below, e before, o after); a coda a bar across the pad; a modifier on a lower bus half a row down; a word break a gap with
  a terminal bar each side; **the six-spoke star** closes a sentence. Final (South, 2026-10-18): **"Don't change a thing about it, it's
  perfect."** In a gutter it runs turned 90 degrees.
- **The Comb** (the stamp script; `vfx/sealface.js`): a featural script on flat-topped hex cells (Hangul's principle: the letters draw the
  mouth; Tunic, Fez, Arrival). A cell a syllable: the top half the onset, the bottom the coda; the edge is the place (left lips, middle tongue
  tip, right the back of the mouth), the stroke the manner, a dot the voice, a vowel a spoke from the centre. It lives on as **an etched
  barcode on things and the hanko**, never as the reading hand.
- **A numeral**: positional, base ten, each digit its spoken sum drawn: **a bar = 5, two dots joined = 2, a dot = 1, an open ring = 0**, each
  on its own pin from the bus like a chip's legs (Maya bar and dot, Kaktovik). In the Comb, a doubled-border cell.
- **The numerals worn**, in the thing's own ink: the dice (a short bus says which way up, so 6 and 9 never trade), the Sight's hours, the
  Lachrimeter's scale plate, a Major's second index, a caster shell's TYPE tag, course stations, Raceway gates, the Great Dunemaw's pools,
  cradle numbers on their gold collars. **Arabic beside them only where a player acts on the number.**
- **Your seal** (the Pneuka Jar's base; HANKO.md, South: "Recarving your seal would be like making a new account"): chosen once at the
  title, as a ceremony: a name of 2 to 3 syllables in the Comb, an outline (round, square, oval, gourd), a carving (relief, shubun; or
  intaglio, hakubun); inked in the window colour. The face is a chip die laid out as a Goetic seal: the name at the heart, a Goetic ring,
  Manhattan traces ending in ring-dots, bond pads round the rim whose widths are the name's barcode, four fiducials.
- **Sealing** at a cradle is a hero moment, the same beat always ("a ceremony you learn to love, never a load screen"): the body folds into
  the Jar, the Jar drops in and turns, the seal stamps your imprint into the cradle in your window colour, and the thing wakes wearing it;
  unsealed, the imprint stays **dim** ("you have been here"). In a mech, neuralese in the running hand lights across every plate out from the
  cradle, the eyes last. **A cradle's look**: an octagonal clay well, a gold collar, four tines, lit in the window colour while sealed, its own
  number in the Comb by the collar.

---

## 12. Effects: the grammar

South: the game's vibe lives in the VFX seen all the time ("30% impact, 70% VFX"); the Lockheart's opening is the gold standard, pushed until
almost garish. Directing must stay cheap.

### 12.1 Names in the code, looks in the data (VFX.md)

- Code never builds particles, meshes, lights or shakes; it says **what happened**, by name, and where (`vfx.play('hit.blunt.clay', { pos,
  dir, normal, tint, power })`). Names fall back (`hit.slash.crystal` → `hit.slash` → `hit`): nothing ever plays nothing. Families inherit.
  `power` scales one effect from a tap to a full blow. `docs/VFX-CATALOGUE.md` lists them all. In Godot: one scene an effect, played by name
  from an `Fx` autoload.
- **Layers are small primitives**, each with its own clock: sprites (16 shapes in one atlas), mesh, decal, **shape**, caster, light, flash,
  shake, hitstop, smear, glyph, sound (Wanda's), fx.
- **The shape layer** (one program): an effect shape (ring, band, dome, sphere, cone, disc, quad, beam, spiral, crescent, pillar, wave,
  spikes) with a tiling **pattern** scrolled over it (noise, cells, streaks, ripple, cracks, dots, marble, frost, curds, rays, stars, script,
  or the caller's feeling's motif), a **mask** and a **flow** (UV wobble), **eroded** through its noise as it dies, coloured from a **ramp**
  row (a feeling, a domain, a suit, wild, film, gold, ember, white, ink; or the caller's) that slides down so it cools and clears; a fresnel
  `rim`; additive or alpha-over.
- **The additive back-cover**: an additive layer also covers a share of what is behind it (`back`, 0.5), because on the Dunes' noon sand pure
  light clips to white and loses its hue.
- **Budgets** (token buckets a second of combat) for particles, flash, shake and hitstop: a busy fight thins out instead of washing white; a
  cinematic is outside them. Hitstop 0.06 s a blow from a bucket of 0.2 s refilling 0.22 s a second (Sakurai's ceiling is the lesson).

### 12.2 The layering law (VFX-LIBRARY.md 1.1, every effect, no exceptions)

| layer | job | reads at | values |
| --- | --- | --- | --- |
| **primary** | the hero shape: what happened, its silhouette | the first 0.1 s, "from across the room" | brightest, a hot core |
| **secondary** | how it moved, where it went | the next 0.3 s | mid; quicker, never brighter |
| **tertiary** | what it leaves in the air | the last second | low, soft, slow |

- **Anticipation** 0.05 to 0.25 s (things drawn in, a ring closing); **impact** about 0.1 s of white core (one frame alone does not read at
  480 lines); **follow-through**: the shape erodes through its noise, **never a plain fade**, its ramp cooling; **dissipation**: tertiary
  motes drift and go. A held effect loops its follow-through and stops with an eased fade.
- **Gradient transparency everywhere**: no hard edge, no flat-alpha disc. **UV scrolling** wherever a shape lives past 0.2 s, the main
  pattern along the motion, the mask against it or slower. No flicker, no strobe. Screen weight only where earned.
- Riot's ranking holds: primary is gameplay, secondary readability, tertiary theme; **readability beats theme**. Importance by size,
  saturation and opacity; avoid 0% and 100% value or saturation.

### 12.3 What the hit says (VFX.md)

Stars and a ring: it landed. Streaks: how hard and which way. A puff: soft. Shards and glints: brittle. **Gold** sparks: a weak point or a
critical. **Labradorite**: the Mind (stun, reprogram). A **grey puff, no star**: it did nothing. A **ward ring**: refused. A kill adds a pop of
the creature's own colour. Every blow plays `hit.<tool>.<material>[.kill]` (clay, crystal, jelly, wood, stone, metal). A damage type's look
is laid over the hit. **A blow's feel** by weight class (light, heavy, launcher, finisher): the spark arc along the blade, a ring in the type's
colour, the ribbon's flare, a camera kick, the struck body's flinch. **A smear frame** only on a finisher's contact: two display frames of a
solid fan, hot white at the leading edge into the type's colour. **A trump's flash** (a small star in the type's colour over a cracked-glass
star) and **a resist's deflect** (a dull grey deflect and the resist mark), through a Veritome's sight.

### 12.4 Domains are a grammar; feelings are a skin; suits colour the class arts

**A domain is form and motion** (what the act does), in its glaze, told from the others by shape and motion alone:

| domain | act | primary | secondary | tertiary |
| --- | --- | --- | --- | --- |
| Ouranurgy | the sky's: called down, opened, turned | a pillar falling onto a ground ring | an armillary of thin rings at two tilts; a portal's eye | star motes falling slow, a cool column of mist |
| Manifestation | what was not, made | spikes and a cone rising and crystallising (erosion run backward: it grows in) | shards drawn in then set; an orange flash where it fires | dust settling, glowing grains |
| Divination | seeing | a lens: a thin ring out flat, a sonar sweep, an iris opening | scan lines climbing, star spots blinking out | violet-silver specks hanging |
| Psychokinesis | the push and the lift | a wave wall or a shockwave ring, front bright, back dragging | lifted debris orbiting, a flow-warped band | a dust curtain, a pale rim ring |
| Possession | reaching in | tethers from caster into target, a spiral drawn in | a shell closing over the target, a collar ring | purple haze breathing, motes drawn in |
| Alteration | what is, turned | a band sweeping up a body or across ground, its ramp running red to blue | crescents turning, flakes changing colour as they fall | a shimmer left where it passed |
| Spellscription | written | strokes written in the air, a circle drawn on the ground | a band of script at chest height, a seal stamped | ink motes, a faint written ring |

**A feeling is a skin** (palette, motif, motion character: section 4.2): Wonder grows crystal needles at the edge and diamond dust that
outlives the burst; Mirth pops in steps ("dots with a graphic edge, not confetti"), squash and stretch on small parts; Desire contracts and
swells twice; Fury races cracks and throws embers hard; Gall drips, splats and corrodes (alpha-over bile); Grief runs streaks down like rain
on glass, "the longest tertiary in the library"; Dread is alpha-over ink smoke that **closes in rather than out** ("the light goes"), and
needs one bright source to be read at all. **A feeling's skin may colour and move every layer, but never blur the domain's silhouette.**

**A class art is a domain's grammar in its suit's colour**, weighed by its rank (Riot's ladder): a Page small and quick; a Knight a clear
strike; a Queen held, defensive, soft, low saturation and opacity; a King and a zodiac Major game changers with earned screen weight; the
World the ultimate. **A reaction is its class's action quietened, never a new effect**, all on one shared base (`art.react`, Final Fantasy
Tactics' reaction flash: a quick vertical ring and the suit's pip rising, 0.4 s). The suit's colour also rides the swing trails while a class
is read (Chrono Cross). **Never two looks of one thing.**

A domain's level-up below 70 is **a spark of insight** (a pinprick at the brow, a thin ring in its glaze); a milestone the full grammar twice,
swelling; the summit a third time, bigger.

### 12.5 The duel's show (DUEL-SHOW.md)

South, 2026-10-29: "Get very JRPG with it. Campy"; "simple textures, radial cylinders with scrolling UVs and alpha blending ... the classic
cheap retro look". Pokemon Stadium's moves (a few small textures on cylinders, discs and washes), Budokai's power-up column, Fire Emblem's
phase bands, Persona 5's and Super Robot Wars' cut-ins (a slanted slab, the face live in a strip, the name slammed, speed lines), Street
Fighter's VS, Puyo Puyo's chain stamps. **Each half is its actor's**: yours the clay's machinery (an armillary of clay rings with neuralese
inside, kiln-coil pillars breathing kintsugi gold, orbiting sherds); the slip jelly's sandfalls; the Lantern Wisp's briars and lanterns.
Nothing new compiles in a duel. Read front to back: the board's beat and the band (primary), the aura and the body acting (secondary), the
chant and the set pieces (tertiary). A puzzle duel is drawn alone, its own instance, no body over the board.

### 12.6 Moments that keep their rules (ART.md 5)

- **The glitch** (South: "lean into it"): an event's pulse with an end (the FOE showing itself, an ultimate, a mind rewritten), stepped at 6
  to 10 a second, under the WCAG flash line, off by a setting. **Never ambient, never decoration.**
- **The data drain**: polygons streaming into the bracelet, unlit, so it reads on white sand and in the dark (.hack's). **The crackle
  break** (Protect Break): a stunned Figment's glaze shell crazing and bursting just before it.
- **An aberrant** is drawn as its data showing through: its surface in the Comb's hex cells flipping to its opposite colour, a scan climbing
  it, vertices snapped on a beat, six shards orbiting. **A shiny** wears its colours inverted.
- **The catch**: one look for the Jar and the coffin, a mouth drinking a mind.
- **The body is the telegraph** (the Great Slip Jelly's bowl): one shape a cast; stone is ammunition; the slip ripples where it will rise,
  never a painted ring.
- **Cinematics are data**: segments of tracks (camera keys in the anchors' frame, fx, bars, time, mood, sound), so a sequence plays the same
  anywhere and the camera stays out of walls.

---

## 13. Motion and animation

ART.md 7 (precept 9), 10; KEY-POSES.md; the House Animation rules.

- **Exaggerated, whimsical, grounded** (Monster Hunter's way):
  - **a silhouette per tool**, its idle stance known across a room;
  - **captured motion, pushed**: UAL and CMU clips, their swing from their own average exaggerated 1.3 to 1.5 times, a pose laid over, the
    capture's weight and timing kept;
  - **clear poses, clean arcs**: one strong line through body and tool; no limb through the face or body;
  - **anticipation and follow-through**, time-warped onto the game's own beats (a move's timings are its feel and never change).
- **An existing clip for every movement** wherever practicable; author one only when none fits. **IK is a light correction** (a foot on a
  surface, a hand on a handle), never a whole pose. Every posed joint passes the joint limits last.
- **Judge a tool's poses with every other tool off**, from the front and the side.
- **Key poses** (South, 2026-10-31: "strong key poses and multi-frame hold poses rather than just IK and pose blending"; "better suited to an
  LLM's ability to parse still frames"): a key pose is a still that can be judged like a screenshot and laid on a contact sheet; timing is
  table numbers (hold, snap in 60 Hz frames). Smash's lead-in, held impact, recovery; Guilty Gear Xrd's stepped keys over a full-rate world;
  Spider-Verse's twos for the clumsy, ones for the skilled. The capsule, camera, effects, cloth and anything gameplay reads always run at full
  rate. (South, 2026-11-15, on the world's moveset: stepped keys "read laggy and choppy", so the world blends continuously and the Arena keeps
  its keys.)
- **Hitstop**: both bodies freeze at the hit (Melee's `floor(d/3+3)` frames, capped 20); the drawn body shakes, never the capsule; the victim
  shaken along the cut, squashed, knocked a hand's breadth and sprung home.
- **The core movement is the gold standard**: techs and arts never change it; a mode's look over it (the drawn run, the drawn slide, the
  combat recital's knee slide) is a pose laid over, its capsule and timing the core's.
- Locomotion notes kept from the reference (ART.md 10): the gait shares one phase; strides lengthen before cadence rises; planted feet lock;
  no one-shot over a stop or a reversal (South, 2026-10-11, the half turn: "it's slow and breaks flow"); **the prowl** holds the head half
  still (South: "a lion prowling. Note that felines have a very still head", then "a little TOO still. Can we split the difference"); the
  cutlass's en garde rests on the centre line, turned like a fencer; idle A plays 4 to 5 times as often as a B.
- The Courier's face: the next try wants **much bigger pupils**, sleepy reads well, no shadow rim round a changed eye; the owner makes the
  atlas.

---

## 14. Places and what each keeps

- **The weather** (an open place only): **a weather wears its feeling's damage type**: Mirth a sunshower and a rainbow (gold); Wonder diamond
  dust, halo and sun dogs, aurora by night; Desire amber-rose dust (no heat shimmer, ever); Grief long silver rain; Dread a bruise haze and far
  bolts (never a screen flash); Gall **the miasma** (violet fog greyed toward bile in the hollows, flies, a curdled film on still water, a
  bruise at the horizon); Fury **the hail** (white stones that bounce once and lie melting, pocks on water, a grey-green overcast with a red
  edge). Each is known by what it does before its colour. At strength 1, **the heavy look**: Wonder's aurora filling the sky, Mirth's
  confetti of light under a double bow, Desire's rippling dust storm, Grief's rain in sheets, Dread's sky pressing down, Fury's close forked
  bolts, Gall's risen miasma. An awakening borrows it as **the flood** round the Courier, indoors too, and the body answers with a feeling's
  clip.
- **The skies**: the owner's paintings, and mine for each feeling (watercolour or oil on the whole sphere), faded in by the weather's
  strength. **The eye**: every sky painting's top rows are an iris and a pupil round the zenith (the owner's convention: the eye is the window
  to the soul). **The night** lives in the dome: our own stars, soft Gaussians never under a pixel, each its temperature on the Planckian
  locus (lognormal round 6300 K) and brightness on a power law, turning once a game day; meteors; a moon phasing over 8 game days; the house's
  constellations (the Fool near the pole, the twelve zodiac Majors on a belt), their lines fading in only while the camera holds still looking
  up; each feeling's own night over it (Wonder's aurora, Mirth's fireflies of starlight, Desire's rose-gold haze and slow comet, Fury's heat
  lightning as a soft swell never a strobe, Gall's green airglow, Grief's overcast with one wandering break, Dread's stars going out in a slow
  wave and back).
- **The crossing**: the sea is ink; **everything you can shoot carries the one warm or pale thing on it**; parryable things wear only the
  Lachryma outline. The Mind's furniture is wire in the stone's blues over dark glass and black labradorite slabs; gold kept for a ring you
  threaded; the shoal's eye is the one lens and is never bent by the storm. The storm warp bends the world, never the danger.
- **Gold marks a part you can hit** on a boss or a rail foe (`0xffd36a` on its edges while hittable, dark while sealed, thrown off into voxels
  when broken), the crackle net opening over it as it is hurt.
- **The Raceway**: a race day in the clay and gold of the park; edge strings of beads flowing the race's way; clapperjar spectators.
- **The Dunes** live: dust devils, the Dunes' mirage of inverted sky at noon, geodes glowing at night in the air's feeling, fulgurite where
  Fury's lightning fell.
- **Strawman's Well** is Pip's toy theatre: a Pollock's paper theatre at giant scale, lit from the footlights, Noh and kabuki flats,
  kurogo in black on their slides.
- **The mechs** (South, 2026-11-02: "a Medabots part swapping thing"): porcelain over an umber core cut by real grooves, earth tones, gold
  balls in ivory cups so any part fits any socket, labradorite only on pauldrons, crests and lenses; the frame's plates in the Courier's body
  glaze when a Jar is in it, bisque when empty.

---

## 15. Comfort, aliasing and textures

- **No aliasing crawl**: nothing flickers across the screen because of a bug. Liquids may shimmer (water and Lachryma above all). Motion
  should come from things actually moving.
- **Nothing shimmers at a variable rate**: the schiller drifts at one constant rate; a wireframe bursts in once then holds or turns
  steadily; nothing large changes brightness at a variable rate; one pulse on a change of state, never while it holds.
- **Under two pixels a pattern fades** (a kiln pattern's cells, an eye's lines); **the finest mark on a built surface is 4 texels**; no
  `fwidth()`-widened edges; a fine net (crackle) is not drawn where it would crawl.
- **Lines are screen-space and never under a pixel** (1 to 1.6 px marks; 1.5 px with a pixel of soft edge for previews), keylined in the
  opposite tone where they cross a busy ground.
- **Textures are sized to the 480-line present** (texture-budget, 2026-10-25; South: "We can live with low resolution!"): a feeling's sky
  1024 x 512 (the owner's paintings' size); a wall 200 texels a metre; the house deck's cards painted at 1x in their 64 x 104 frame; effect
  meshes' textures 256. **Mipmaps are never dropped** on minified instruments (they would crawl). **Never halved**: the urn crown's
  one-pixel crack mask, the liquids' packs, the filigree, the Jar's paint, the stones' atlas (the flee's d20 would read soft).
- **The UI's own pixel art** at 1x, palette-swapped, scaled by whole numbers; the integer scale is `round(innerHeight * dpr / 540)` clamped
  1 to 5.
- **The desk's look is never cut for a weaker machine** (South, 2026-10-26): a cut that lowers a look goes behind a lower tier only.

---

## 16. Open, unbuilt and inconsistent

Said plainly so the port does not inherit a guess.

**Not built in the web edition** (targets, not records):
- The Glass dress (Entropolis) anywhere but the placard and a card back; Nacre only on the placard, the Seal Book and a card back. Area cards
  and other surfaces fall back to Clay.
- The window colours tenmoku, celadon, shino and lapis (the style bible's; only five themes exist).
- The room glazes for the movement lab, the mill, the siege and the circuits (proposed).
- The Courier's face atlas (rolled back; the owner makes it).
- 3D frames as real meshes for every window (the instruments and placard are; most windows are still HTML).

**Where the code and the rules disagree** (fix toward the rule in the port):
- `ui/theme.js`'s older window frame is a nine-slice with `border-radius` 9px, a drop shadow (`0 10px 30px`) and M PLUS Rounded: the very
  "rounded rectangle" and "drop-shadowed card" the banned list names. The Brine frame and the Clay dress are the rule's frame.
- The score ceremony and Raku's table HUD set Trebuchet MS / Segoe UI, both on the banned list.
- Two suit palettes: the tables' four-colour deck (Cups blue, Swords green, Pentacles yellow, Wands red) and the reading view's elements
  (Wands fire orange, Cups water blue, Swords air pale, Pentacles earth gold). They are kept apart (card faces at the tables; class arts,
  backs and the reading view elsewhere), but one suit has two colours: name which in each port surface.
- `GOLD` `#ffd36a` is redeclared locally in several UI files; one constant in the port.

**Superseded on purpose** (the latest ruling stands):
- The neuralese reading hand was the hex Comb until 2026-10-17; it is now the running hand, and the Comb is the stamp script.
- "No words, no numbers" on the overlay (2026-10-06) gave way to the overlay's words and numbers (2026-10-15); it still holds for the ring and
  every world mark.
- The creature tag's barcode and paper slip (v7) gave way to the scan (v8, 2026-10-18).
- A Shrine gate has **one** cradle, the threshold's (South, 2026-10-19); older notes say two.
- The Crucibelle's pendulum on the wire compass gave way to its songbook (South, 2026-11-23); the wire compass is the Dreamvane's only.
- Status looks on enemies moved into the Veritome's sight (South, 2026-11-23).
- The world's moveset blends continuously; stepped key poses stay in the Arena only (South, 2026-11-15).

**Not verified by me before the sunset**: the songbook's feedback and whammy drawn live; a world-view shot of an enemy with its looks moved
into the lens; the standing recital pose's left elbow (flagged by the pose audit, likely older).

**Reference boards** that existed (`git show 9951d5f~1:docs/plans/art/`): aberrant look, area cards and wipe, card backs, Courier skins,
decor sets, egregores, environment features, feeling nights and skies, flourishes, instrument skins, the map board, phone windows, Pneuka Jar
looks and seal, sail cloth, skiff hulls and trims, stone minerals, texture cuts, tool skins, touch layout, weather fx. The style bible's
mock-up board: https://claude.ai/artifact/WM69qe38CSnLAJsjLJ5NCo.

---

## 17. Prior art index

Credit is a museum label: game, studio, year where known. Each entry: what it gave the look.

- **The frame**: PS2 and GameCube; Level-5 (Dark Cloud 2, Rogue Galaxy); The Wind Waker, Okami (painted surfaces, a few broad colours, the
  light doing the rest); ICO, FFX (the glow).
- **The overlay**: Dennō Coil (Mitsuo Iso, 2007; the reference to hand everyone); Log Horizon's spatial menus; the isekai status window;
  Hunter × Hunter's Greed Island ("Book!"); .hack//IMOQ (the UI is the fiction; the data drain); Watch Dogs' profiler; Persona 5 (kinetic
  type, one thing at a time huge); Digimon World, The World Ends With You; Fagerholt and Lorentzon, *Beyond the HUD* (2009); Serial
  Experiments Lain, Ghost in the Shell (1995), Paprika (the System's mood); ofuda, omikuji; haniwa and dogū (the System's emissaries).
- **The instruments**: the wadokei, the astrolabe, the Antikythera mechanism, Polynesian stick charts, VFD and Nixie tubes, Jack Sparrow's
  compass, Dead Space's RIG, Metroid Prime's visor, Ratchet & Clank's quick-select, Zone of the Enders' ring radar.
- **The Mind's line**: Vagrant Story's sphere, Parasite Eve's dome, Elemental Gearbolt's frames, Rez's lock squares.
- **Materials**: the glazes' own history (Ru, Longquan, Jian, Mino, Jingdezhen, Bizen, Shigaraki, Ido bowls, Attic eye-cups); labradorite,
  bismuth; Sunshine's waves, Portal 2's flow maps, Sea of Thieves' crests; Splatoon's ink (a crisp edge, a bright flat body, a gloss
  highlight); de Blob; Okami's ink pots and scroll map.
- **Clarity**: Hades' boon cards, Slay the Spire's keywords and intents, Into the Breach's preview, BotW's rune screens, Mega Man's weapon-get
  demo, Gradius' power-up bar, Monster Hunter's compare arrows, Balatro's count-up, Monster Train's preview, online poker clients' four-colour
  deck, the Xbox and Game Accessibility Guidelines; instruction booklets of Super Mario Bros. 3, A Link to the Past, Super Metroid, FFVII,
  Ocarina of Time; Hollow Knight's charting, FFXII's exits and region map, Outer Wilds' graph, Spyro's totals, Xenoblade's blanks.
- **Effects** (the obscure Square Enix catalogue first, VFX-PRIOR-ART.md): Chrono Cross (colour on the trail), Vagrant Story (the wire dome,
  numbers at the part), Treasure of the Rudras (root and modifiers), Parasite Eve, Xenogears, Valkyrie Profile, Secret of Mana and Legend of
  Mana (Ishii, Takai), Brave Fencer Musashi, FFCC, FFXII (target lines, Effect-Chan), FFX, Kingdom Hearts (Drive, the world-skinned command
  menu), TWEWY, NieR, Einhänder, Bahamut Lagoon, Terranigma (palette cycling), Dragon Quest (families by rung), FFVII Remake (Takai: "an
  effect needs a reason"), FFXIV (Ishii: one base colour a job), FFXV (procedural light); Riot's VFX style guide (Jin Yang, 2017; Kevin
  Leroy), Diablo III and IV, Battlefront II, Divinity: Original Sin 2; Niagara, VFX Graph, FFXIV's `.avfx`.
- **The duel's show**: Pokemon Stadium, Dragon Ball Budokai, Fire Emblem's phases, Persona 5's All-Out Attack, Super Robot Wars, Street
  Fighter's VS, Puyo Puyo, FF summon circles.
- **Motion**: Monster Hunter; Smash Melee and Brawl (hitlag, Sakurai's columns); Guilty Gear Xrd (Arc System Works, GDC 2015); Spider-Verse;
  Skullgirls; Overgrowth (David Rosen, GDC 2014); Mega Man Battle Network's jack-in (sealing).
- **Seals and script**: Japanese seal culture (jitsuin, shubun, hakubun, goshuinchō); Hangul, Tunic, Fez, Arrival's logograms; Thai and Tamil
  hands, Goetic seals, chip layouts, sak yant; Maya and Kaktovik numerals; Conway's Life, Bert Chan's Lenia, Tyler Hobbs' flow fields.
