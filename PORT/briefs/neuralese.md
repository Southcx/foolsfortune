# Neuralese: the language, its scripts and everything needed to draw it

Espada's, 2026-12-02, for the port to Godot and C#. This file covers neuralese in full: the language (from `docs/NEURALESE.md`) and
its three scripts (from `docs/LORE.md`, "The neuralese script", and `docs/plans/OVERLAY.md` 10.5b to 10.5e). Section 9 holds every
line of code that spells or draws it.

**No image or font assets are involved.** Every glyph is drawn procedurally onto a 2D canvas from a word's spelling: the running hand,
the Comb, the numerals and the macro runes alike. To port the rendering, port the five modules in section 9 onto Godot's
`CanvasItem.draw_*` or an `Image`. The only outside dependency is the System's title face (Cinzel), and only for the seal's fallback
when a name cannot be spelled.

The root, particle, compound, title, phrase, colour and number tables in sections 3 to 5 are generated from
`src/npc/neuraleseroots.js` and `src/npc/neuralese.js`. They are also exported as `PORT/data/npc/neuraleseroots.json`, so load
from that file rather than retyping. When this file and the JS disagree, the JS is right.

**Contents**
1. What it is, and where it appears
2. The language: sounds, syllables, grammar, numbers
3. The roots, particles and feelings
4. Worked words: compounds, titles, the phrasebook, colours, numbers
5. The game's first 22 words: the lexicon, the ostraca, the stelae
6. The scripts: the running hand, the Comb, the macro runes
7. The numerals and where they are worn
8. Rules for the port
9. The code: spelling, the running hand, the Comb and the seal face, the worn numerals, the runes

---

## 1. What it is, and where it appears

Neuralese is the language that minds are told what to do in. It calls itself **LOGA-NUSA**, mind-speech. NUSA means both "mind" and
"island" (Greek *nous*, mind; Old Javanese *nusa*, island), so in neuralese an Island of Ego and a mind are the same word.

- **In the world:** the ancients of the town that was wrote it on their pots, to tell the slip what to do. That is why the slip
  jellies answer it.
- **In play:** reprogramming a stunned creature with the Veritome means composing a macro, which is a command phrase such as STIL-LON
  (a long stillness).

**Ruled by South:**
- The language: 2026-10-17, "we can expand neuralese as an actual language, -- Toki Pona comes to mind for reference".
- The running hand is final: 2026-10-18, "Don't change a thing about it, it's perfect". It is never redrawn unless South asks.
- The numerals: 2026-10-29.

**Where it is drawn** (each file calls the code in section 9):

| where | script | file |
|---|---|---|
| the title placard (the title written, then combed into English) | running hand | `vfx/titleplacard.js` |
| a creature's tag (a line not yet read, churning) | running hand | `vfx/creaturetags.js` |
| the Assay's window (??? as a scrambled line) | running hand | `ui/assaywindow.js` |
| the margins, gutters and texture layer, streaming | running hand | `vfx/duelview/fxkit.js` (the chant), `vfx/shapes/textures.js` |
| the Seal Book's dates, the Sight's hours, the Lachrimeter's scale | numerals (running hand) | `ui/sealbooklook.js`, `vfx/sight.js`, `vfx/lachrimetertube.js` |
| every die, the Arcana's second index, a shell's TYPE tag, posts and gates | numerals | `vfx/bazaarfaces.js`, `ui/readingtable.js`, `vfx/psyguncylindermodel.js`, `world/basement/basement.js`, `vfx/racewaylooks.js`, `world/well/wellkit.js` |
| your seal (the hanko), its imprint on a cradle, the seal picker | the Comb | `vfx/sealface.js`, `vfx/sealimprint.js`, `ui/sealpicker.js`, `vfx/pneukajar/look.js` |
| a cradle's own number | numerals in the Comb | `vfx/cradlelook.js` |
| the Comb's hex code (a share code as a honeycomb) | the Comb | `ui/combcode.js` |
| a macro in the Veritome's composer, the ostraca's carvings | the macro runes | `tools/veritome/mind/composer.js`, `reprogram.js`, `vfx/ostracon.js` |

**Learning it in the game:** the game never explains neuralese. It only pairs words with what they do:
- the **Crib Sheet** knack puts the English beside each word you have glossed;
- an **ostracon** (a potsherd) carries one word beside a picture of it;
- a **stele** carries three new words in a sentence;
- a **realm name** is the name you give your garden;
- a **Function** is a word you saw a mind do.

**The lessons:** eleven lessons, the dictionary, a workbench and flashcards, built from these same files by
`docs/neuralese/build-lessons.mjs` with the template `docs/neuralese/lessons.html`.

## 2. The language

**Prior art:** Toki Pona (Sonja Lang, 2001). About 120 broad roots can say nearly anything when they are combined: *jan pona*, "good
person", is a friend. Neuralese takes four things from it: few roots, wide senses, the head before its modifiers, and a handful of
particles.

**Where it differs:**
- A macro is a deed said as one hyphenated phrase, so the hyphen marks a phrase.
- The copula is a gap between phrases, not a word.
- The roots come from East and West both: Greek, Latin, Sanskrit, Japanese and English.

**What it teaches without saying so:**
- compounding;
- which root came from which tongue, which is a little etymology of English.

### 2.1 Sounds and spelling
- **Consonants:**
  - p b f v m: the lips. B was added 2026-10-23, the voiced stop beside d and g.
  - t d s z sh th n l r: the tongue tip.
  - k g h: the back of the mouth.
- **Vowels:** a e i o u.
- **Diphthongs:** AI and OY.
- **Single sounds written with two letters:** sh and th. X is written k·s.
- **The syllable** is (C)(C)V(C).
  - It may open on two consonants: a stop or fricative followed by l or r (GR, KL, PL), or s followed by a stop (ST, SK). H never
    opens a cluster.
  - It may close on one consonant.
- **Syllable cuts take the longest onset allowed:** DIP·SA, AS·TRA, MI·KRA. `neuralesespelling.js` makes each cut and refuses a
  word the rules cannot spell.
- **Stress** falls on a root's first syllable. A hyphenated phrase is said as one breath.

### 2.2 The grammar (rules 1 to 12, ruled 2026-10-17)
Words never change form. There is no plural, no tense and no gender.

1. **A phrase is its head, then its modifiers, joined by hyphens.**
   - STIL-LON: a long stillness.
   - KERA-ATMA: the Pneuka Jar.
   - Each modifier changes everything before it.
   - Any root can be a thing, a deed or a quality, depending only on where it stands.
2. **A sentence is two phrases side by side: who, then what.** A space separates phrases and a hyphen joins one.
   - HEMA LON: home is long.
   - IO SIVA: I drink.
   - HOMA-VADA KERA-ATMA: the Courier is the Pneuka Jar.
3. **NI marks what the deed is done to.** IO SIVA NI UDA: I drink water.
4. **A setting ends with TE.** NIKTA TE, IO LUNO: at night, I rest. A one-word setting may drop its TE: DIPSA SIVA, "thirst: drink".
5. **A command is a deed alone, or O and a deed:** SIVA, or O SIVA. A macro is a command. **A call** puts O after a name: AMI O,
   VENA, "kin, come".
6. **Prepositions are roots at the head of a phrase, after the deed:**
   - TOPA: at, in;
   - VADA: to, for;
   - SHAI: from, away;
   - KITH: with, among;
   - MANU: by means of;
   - OMO: like, as.

   IO LUNO TOPA-HEMA: I rest at home.
7. **Not** is VOYD after what it denies: IO SIVA-VOYD, I do not drink.
8. **Questions:**
   - KE stands where the unknown would: TU KE?, what are you?
   - A yes-or-no question offers both: TU SIVA VE SIVA-VOYD?
   - **Yes** is SI. **No** is VOYD.
9. **TA** joins two who do, or two things done to: IO TA TU KITH, you and I, together. **VE** offers a choice.
10. **SU regroups.** HEMA-SU-HOMA-MEGA is "the home of the great one"; HEMA-HOMA-MEGA is "a great people-home".
11. **Numbers** are modifiers made of sums, read biggest first: PENTA-DUO is seven, and EMO-PENTA-DUO is the seven feelings.
12. **A name from outside** follows a root that says what it names: HOMA-RAKU, the person Raku. A name the orthography cannot spell
    is bent until it can (rule 22).

### 2.3 More grammar (rules 13 to 22, 2026-10-23)
13. **Possession is a modifier.**
    - HEMA-IO: my home.
    - KERA-TU: your jar.
    - A longer owner takes SU: HEMA-SU-HOMA-RAKU, Raku's home.
14. **This and that.** KO is the near one (this, here, now); ONO is the far one (that, there, it). KO KE?: what is this?
15. **Wanting, being able, beginning.** A root of want or power heads its phrase, and the deed modifies it:
    - IO POTHA-SIVA: I want to drink.
    - TU DUNA-VADA: you can go.
    - ONO ARKA-KANTA: it starts to sing.
    - ONO KLUZA-KANTA: it stops singing.
16. **When, if, because.** A setting (TE) is a when or an if. **Because** is ARKA at the head of a phrase: IO LUNO ARKA-NIKTA, I rest
    because of the night.
17. **Time.** There is no tense; a setting gives the time when it matters:
    - KRONA-PALA TE: before.
    - KRONA-KO TE: now.
    - KRONA-TALO TE: later.
18. **But** is SED, opening a sentence. **And** between sentences is only the full stop.
19. **More and less** is said by contrast: HEMA-IO MEGA. HEMA-TU MIKRA. My home is bigger than yours.
20. **Numbers past a hand.**
    - DEKA is ten.
    - Sums read biggest first: DEKA-PENTA-DUO is seventeen.
    - Past fifty, a speaker says MULTA.
21. **Colours** are IRIS and the thing that wears the colour (section 4).
22. **Names from outside, bent** (`bendName`):
    - Letter swaps:
      - c becomes k, or s before e, i and y;
      - ch becomes k before r or l, and sh otherwise;
      - j becomes z;
      - q and qu become k;
      - w becomes v;
      - x becomes ks, or z at the start;
      - y becomes i;
      - ph becomes f;
      - ng before a consonant becomes n.
    - Dropped: gh, and an h after another consonant. Doubled letters become one.
    - A cluster the rules refuse is opened with **a**, the inherent vowel, which the running hand does not write.
    - Examples: Wanda is VANDA, Calissa KALISA, Christopher KRISTOFER, Strength SATRENATH.

### 2.4 Saying numbers
- Speech counts the Roman way, by adding: VOYD 0, UNA 1, DUO 2, PENTA 5 (the open hand, Roman V), DEKA 10 (Roman X).
- To fifty, a number is said as its sum.
- Past fifty, the folk say MULTA. The System reads a long number digit by digit with a pause between, as a ledger is read aloud: 128
  is "UNA, DUO, PENTA-DUO-UNA". This is `saidOf`.
- The written form is in section 7.

## 3. The roots, particles and feelings

127 roots and 8 particles (`ROOTS`, `PARTICLES`). The first sense is the gloss. Syllables are cut by `syllables`.

| root | syllables | senses | from |
|---|---|---|---|
| STIL | STIL | still, stop, calm, motionless | English still |
| EZA | E·ZA | ease, gentle, soft, comfortable | English ease |
| HUSA | HU·SA | hush, quiet, silence, whisper | English hush |
| MELU | ME·LU | melt, soften, dissolve, turn liquid | English melt |
| SIVA | SI·VA | drink, sip, take in, liquid | English sip; Latin sorbere |
| LUNO | LU·NO | rest, sleep, lie down | Latin luna: the moon, when things rest |
| GRAV | GRAV | forage, seek, search, dig | English grub, grave (to dig) |
| PEXA | PEK·SA | fish, catch from water | Latin piscis; Italian pesca |
| KITH | KITH | huddle, together, with, among, a group | English kith |
| ROMI | RO·MI | play, game, fun | English romp |
| SHAI | SHAI | flee, away, from, avoid | English shy |
| HEMA | HE·MA | home, house, shelter, inside | Old English ham; German Heim |
| MOR | MOR | mourn, grief, loss, death | Latin mors, death; English mourn |
| FETA | FE·TA | fetch, bring, carry | English fetch |
| TALO | TA·LO | follow, after, behind | English tail |
| AMI | A·MI | kin, friend, love, belong with | French ami; Latin amicus |
| RIVA | RI·VA | rival, fight, against, compete | Latin rivalis: those who share a stream |
| DIPSA | DIP·SA | thirst, lack, need | Greek dipsa, thirst |
| GULA | GU·LA | hunger, appetite, crave | Latin gula, the throat |
| VOYD | VOYD | forget, empty, nothing, not, zero | English void |
| LON | LON | long, far, lasting | English long |
| DEO | DE·O | deep, below, under, within | English deep |
| IO | I·O | I, me, we | Italian io |
| TU | TU | you | Latin tu |
| ONO | O·NO | it, that, they, the one there | Japanese ano, sono: that |
| HOMA | HO·MA | person, someone, people, the folk | Latin homo; Esperanto homo |
| ATMA | AT·MA | self, soul, breath, the Vessoul | Sanskrit atman, breath and self |
| PAIDA | PAI·DA | child, young one, small one | Greek pais, paidos |
| NUSA | NU·SA | mind, thought, to think, an island | Greek nous, mind; Old Javanese nusa, island: a mind is an island |
| EMO | E·MO | feeling, emotion, mood | Latin emovere, to stir out; the Emocean |
| MIRA | MI·RA | wonder, awe, marvel | Latin mirari, to wonder |
| HILA | HI·LA | mirth, cheer, laughter | Latin hilaris |
| POTHA | PO·THA | desire, longing, want | Greek pothos, longing |
| FURA | FU·RA | fury, anger, rage | Latin furor |
| FELA | FE·LA | gall, bitter, sour, disgust | Latin fel, gall |
| PAVA | PA·VA | dread, fear, terror | Latin pavor, dread |
| SHIRA | SHI·RA | know, understand, learn | Japanese shiru, to know |
| MAIA | MAI·A | illusion, dream, false, mirage | Sanskrit maya, illusion |
| VERA | VE·RA | true, real, so | Latin verus; the Veritome |
| SOMA | SO·MA | body, vessel, flesh, shape of a creature | Greek soma |
| KAPA | KA·PA | head, top, chief, leader | Latin caput |
| KORA | KO·RA | heart, middle, centre | Latin cor; Japanese kokoro |
| MANU | MA·NU | hand, hold, use, by means of | Latin manus (the King's name, Manus) |
| VIDA | VI·DA | see, look, eye, sight | Latin videre |
| KIKA | KI·KA | hear, listen, ear | Japanese kiku, to listen |
| STOMA | STO·MA | mouth, opening, to speak aloud | Greek stoma |
| PEDA | PE·DA | foot, leg, walk | Latin pes, pedis |
| LAKRI | LA·KRI | tear, Lachryma | Latin lacrima |
| MARI | MA·RI | sea, the Emocean, wide water | Latin mare, maria |
| UDA | U·DA | water | Sanskrit udan; Greek hydor |
| REA | RE·A | flow, stream, river, current | Greek rheo, to flow |
| PLUVA | PLU·VA | rain, fall from the sky | Latin pluvia |
| TERA | TE·RA | ground, land, earth, floor | Latin terra |
| KLAI | KLAI | clay, to shape, pottery | English clay |
| SUNA | SU·NA | sand, dust, grain, the Dunes | Japanese suna, sand |
| LITHA | LI·THA | stone, hard, crystal | Greek lithos |
| OROS | O·ROS | mountain, hill, high ground | Greek oros |
| KAVA | KA·VA | hole, hollow, cave, a Well | Latin cavus, hollow |
| PIRO | PI·RO | fire, heat, burn, the kiln's fire | Greek pyr |
| HELI | HE·LI | sun, daytime | Greek helios |
| SELE | SE·LE | moon | Greek selene |
| NIKTA | NIK·TA | night, dark hours | Greek nyx, nyktos |
| ASTRA | AS·TRA | star, above the sky, the Astral | Latin astrum; Greek astron |
| SORA | SO·RA | sky, above, up, high | Japanese sora, sky |
| VENTA | VEN·TA | wind, air, weather, blow | Latin ventus |
| HIKA | HI·KA | light, bright, shine | Japanese hikari |
| SKOTA | SKO·TA | dark, shadow, hidden, the Umbral | Greek skotos |
| FRIGA | FRI·GA | cold, frost, ice | Latin frigus |
| FLORA | FLO·RA | plant, flower, leaf | Latin flos, floris |
| DENDRA | DEN·DRA | tree, wood | Greek dendron |
| THERA | THE·RA | beast, animal, creature | Greek ther, a wild beast |
| TORI | TO·RI | bird, flyer | Japanese tori |
| ZOE | ZO·E | life, live, alive | Greek zoe |
| KERA | KE·RA | pot, jar, vessel, container, the Pneuka Jar | Greek keramos, pottery |
| INKA | IN·KA | seal, stamp, signature | Japanese inkan, a seal |
| NOMA | NO·MA | name, call by name | Latin nomen |
| LOGA | LO·GA | word, speech, language, say | Greek logos |
| SEMA | SE·MA | sign, symbol, glyph, meaning | Greek sema, a sign |
| GRAFA | GRA·FA | write, draw, paint, mark, picture | Greek graphein |
| TOMA | TO·MA | book, page, record | English tome; Greek tomos, a cut |
| KANTA | KAN·TA | song, music, sing | Latin cantare |
| IRIS | I·RIS | colour, hue, rainbow | Greek iris |
| HODA | HO·DA | path, way, road, method | Greek hodos |
| PORTA | POR·TA | door, gate, threshold | Latin porta |
| MURA | MU·RA | wall, barrier, edge | Latin murus |
| NAVA | NA·VA | boat, ship, sail | Latin navis |
| TEKNA | TEK·NA | make, build, craft, tool, machine | Greek techne |
| SEKA | SE·KA | cut, blade, sword | Latin secare |
| RESA | RE·SA | thing, object, stuff | Latin res |
| MONA | MO·NA | money, a cube, price, worth | Latin moneta |
| FORMA | FOR·MA | shape, form, outline | Latin forma |
| TOPA | TO·PA | place, where; at, in | Greek topos |
| KRONA | KRO·NA | time, when, a while | Greek chronos |
| VADA | VA·DA | go, move; to, toward, for | Latin vadere |
| VENA | VE·NA | come, arrive, return | Latin venire |
| EDA | E·DA | eat, food | Latin edere |
| DONA | DO·NA | give, gift, offer | Latin donare |
| PRENA | PRE·NA | take, grab, catch | French prendre |
| TENA | TE·NA | have, hold, keep | Latin tenere |
| PATA | PA·TA | open, begin to show | Latin patere, to lie open |
| KLUZA | KLU·ZA | close, shut, end | Latin clausus |
| KRAKA | KRA·KA | break, crack, shatter | English crack |
| MENDA | MEN·DA | mend, heal, make whole | English mend |
| META | ME·TA | change, become, turn into | Greek meta |
| KRESA | KRE·SA | grow, rise, increase | Latin crescere |
| AIDA | AI·DA | help, aid | English aid |
| PONO | PO·NO | work, effort, task | Greek ponos, toil |
| ARKA | AR·KA | begin, first, origin, cause | Greek arche |
| KALO | KA·LO | good, fine, beautiful, well | Greek kalos |
| MALA | MA·LA | bad, wrong, harmful | Latin malus |
| MEGA | ME·GA | big, great, important | Greek megas |
| MIKRA | MI·KRA | small, little, few | Greek mikros |
| NEA | NE·A | new, fresh, young | Greek neos |
| PALA | PA·LA | old, ancient, before | Greek palaios |
| FORTA | FOR·TA | strong, power, hard to move | Latin fortis |
| TAKA | TA·KA | fast, quick | Greek tachys |
| OMO | O·MO | same, alike, like, as | Greek homos |
| ALI | A·LI | other, different, else | Latin alius |
| SI | SI | yes, so, agreed | Latin sic; Italian si |
| UNA | U·NA | one, alone, a single | Latin una |
| DUO | DU·O | two, a pair | Latin duo |
| PENTA | PEN·TA | five, a hand of | Greek pente |
| MULTA | MUL·TA | many, much, a lot | Latin multus |
| OMNI | OM·NI | all, every, whole | Latin omnis |
| KO | KO | this, here, now, the near one | Japanese ko-: kore, koko, kono (this, here); ONO's near twin |
| DUNA | DU·NA | can, able, may, power to | Greek dynamis, power (dynamo, dynamite) |
| DEKA | DE·KA | ten, two hands of | Greek deka (decade) |

**Particles**

| particle | role | use |
|---|---|---|
| NI | object | marks what the deed is done to: IO SIVA NI UDA, I drink water |
| TE | context | ends a setting: NIKTA TE, IO LUNO, at night, I rest |
| O | address | before a deed, a command (O SIVA, drink); after a name, a call (AMI O, kin) |
| KE | question | stands where the unknown would: TU KE? what are you? |
| SU | regroup | of: the modifiers after it modify as one, HEMA-SU-HOMA-MEGA, the home of the great one |
| TA | and | joins two who do, or two that are done to: IO TA TU KITH, you and I, together |
| VE | or | between two choices; a yes-or-no question is SIVA VE SIVA-VOYD? |
| SED | but | opens a sentence that turns against the last: IO SIVA. SED UDA VOYD. I drink. But there is no water. |

**The seven feelings**, in display order: MIRA (Wonder), HILA (Mirth), POTHA (Desire), FURA (Fury), FELA (Gall), MOR (Grief), PAVA (Dread).

## 4. Worked words

**Compounds** (`COMPOUNDS`)

| neuralese | English |
|---|---|
| LOGA-NUSA | neuralese, as it calls itself: mind-speech |
| MARI-EMO | the Emocean: the sea of feeling |
| NUSA-ATMA | an Island of Ego: an island of self (NUSA alone is mind and island both) |
| LITHA-LAKRI | Lachrymite: tear-stone |
| LAKRI-EMO-VOYD | crude: Lachryma with no feeling |
| THERA-NUSA | a Figment: a beast of the mind |
| THERA-MARI | an Egregore: a beast of the sea |
| KERA-ATMA | the Pneuka Jar: the jar of breath |
| HOMA-VADA | the Courier: the one who goes |
| HEMA-MENDA | a Shrine: the house of mending |
| HEMA-PIRO | a kiln: the fire-house |
| TOPA-KERA | a cradle: the jar's place |
| INKA-NOMA | your seal: the name-seal |
| TOMA-VERA | the Veritome: the true book |
| KLUZA-KORA | the Lockheart: the shut heart |
| AMI-OMO | a sibling: kin alike |
| EMO-PENTA-DUO | the seven feelings |

**Titles** (`TITLES`): each achievement title in neuralese, written on the title placard

| title | neuralese | read |
|---|---|---|
| Adept | HOMA-SHIRA-MEGA | one of great knowing |
| Alchemist | HOMA-META | one who changes |
| Angler | HOMA-PEXA | one who fishes |
| Annihilator | HOMA-KRAKA-OMNI | one who breaks all |
| Cartographer | HOMA-GRAFA-TERA | one who draws the land |
| Clapperjar Bane | MOR-SU-KERA-HOMA | death of the pot-folk |
| Completionist | HOMA-OMNI | one of everything |
| Curator | HOMA-TENA-RESA | keeper of things |
| Demiurge | HOMA-TEKNA-MEGA | the great maker |
| Devout | HOMA-DONA-MULTA | one who gives much |
| Drowned King | KAPA-UDA-DEO | the chief deep in the water |
| Epigrapher | HOMA-SHIRA-SEMA | knower of signs |
| Hierophant of Spores | KAPA-SU-FLORA-SKOTA | chief of the plants of the dark |
| Hoarder | HOMA-TENA-MONA | keeper of cubes |
| Jellybane | MOR-SU-THERA-MELU | death of the melting beasts (slip jellies) |
| Lamplighter | HOMA-HIKA | one of light |
| Landslide | TERA-REA | the ground flowing |
| Lifer | HOMA-KRONA-LON | one of the long time |
| Mycologist | HOMA-SHIRA-SU-FLORA-SKOTA | knower of the plants of the dark |
| Naturalist | HOMA-SHIRA-PEXA | knower of fish |
| Refired | SOMA-PIRO-PENTA-UNA | a body fired six times |
| Ringrunner | HOMA-VADA-TAKA | one who goes fast |
| Sandsailor | HOMA-NAVA-SUNA | one who sails the sand |
| Shatterer | HOMA-KRAKA | one who breaks |
| Siege Breaker | HOMA-KRAKA-MURA | breaker of walls |
| Silo Warden | HOMA-TENA-PORTA | keeper of the gate |
| Slipmonger | HOMA-THERA-MELU | one of the melting beasts |
| Spring Cleaner | HOMA-HEMA-NEA | one who makes the home new |
| Stormrider | HOMA-VENTA-MEGA | one of the great wind |
| The World | NUSA-OMNI | every island; the whole mind |
| Wayfarer | HOMA-HODA-LON | one of the long road |
| Wonderworker | HOMA-TEKNA-MIRA | maker of wonder |
| the Fool Who Read the World | PAIDA-SHIRA-SU-NUSA-OMNI | the knowing child of the whole world |
| the Naturalist | HOMA-SHIRA-ZOE | knower of life |
| the Unrejected | HOMA-AMI-SU-NUSA | one kin to the island |

**The phrasebook** (`PHRASES`)

| neuralese | English |
|---|---|
| VENA-KALO | hello; welcome (a good coming) |
| VADA-KALO | goodbye (a good going) |
| HELI-KALO | good day |
| NIKTA-KALO | good night |
| TU KALO | thank you (you are good) |
| IO KRAKA | sorry (I broke it) |
| SI | yes |
| VOYD | no |
| NOMA-IO X | my name is X (my name: X) |
| NOMA-TU KE? | what is your name? |
| IO SHIRA | I understand (I know) |
| IO SHIRA-VOYD | I do not understand |
| O LOGA-TAKA-VOYD | please speak slowly (speak, not fast) |
| KO KE? | what is this? |
| IO POTHA-SIVA | I want to drink (I am a drinking want) |
| TU DUNA-VADA | you can go |
| AMI O, VENA | friend, come here |
| KRONA-KO TE, IO LUNO | now, I rest |

**Colours** (`COLOURS`): red IRIS-PIRO, yellow IRIS-HELI, green IRIS-FLORA, blue IRIS-MARI, brown IRIS-KLAI, white IRIS-HIKA, black IRIS-SKOTA, grey IRIS-SUNA, purple IRIS-NIKTA, gold IRIS-HELI-HIKA.

**Numbers 1 to 20** (`numberOf`): 1 UNA, 2 DUO, 3 DUO-UNA, 4 DUO-DUO, 5 PENTA, 6 PENTA-UNA, 7 PENTA-DUO, 8 PENTA-DUO-UNA, 9 PENTA-DUO-DUO, 10 DEKA, 11 DEKA-UNA, 12 DEKA-DUO, 13 DEKA-DUO-UNA, 14 DEKA-DUO-DUO, 15 DEKA-PENTA, 16 DEKA-PENTA-UNA, 17 DEKA-PENTA-DUO, 18 DEKA-PENTA-DUO-UNA, 19 DEKA-PENTA-DUO-DUO, 20 DEKA-DEKA.

## 5. The game's first 22 words

These are the Functions the Veritome's macros are built from, and the words of the ostraca and stelae (`npc/neuralese.js`). A gloss is learned three ways: a Function seen in use, a word in your realm's name, or an ostracon found. Without the Crib Sheet a word stands bare.

| word | gloss | as a place | the ostracon's picture |
|---|---|---|---|
| STIL | still | stillness | a jelly upright, its motion lines stopped |
| EZA | ease | ease | a jelly lying open beside a figure |
| HUSA | hush | hush | a jelly curled up under a crescent moon |
| MELU | melt | melting | a jelly spread flat as a puddle |
| SIVA | drink | drink | a jelly drinking at a pool |
| LUNO | rest | rest | a jelly lying in shade |
| GRAV | forage | foraging | a jelly nosing the sand |
| PEXA | fish | fishing | a jelly in the shallows, a fish caught |
| KITH | huddle | kin | three jellies huddled together |
| ROMI | play | play | two jellies bouncing |
| SHAI | flee | flight | a jelly running from a raised hand |
| HEMA | home | home | a jelly going in at a doorway |
| MOR | mourn | grief | a jelly bowed over a burst one |
| FETA | fetch | fetching | a jelly carrying a bauble to a figure |
| TALO | follow | following | a jelly behind a walking figure |
| AMI | kin | kin to you | a jelly and a figure the same shape, side by side |
| RIVA | rival | rivalry | two jellies butting heads |
| DIPSA | thirst | thirst | a jelly with its mouth open at a dry pool |
| GULA | hunger | hunger | a jelly with its mouth open at an empty bowl |
| VOYD | forget | forgetting | a figure fading out of a jelly's eye |
| LON (modifier) | long | long | a long line of footprints |
| DEO (modifier) | deep | deep | a jelly sinking deep into water |

**The stelae** (`STELE_TEXT`): each holds three words no ostracon does, inside a sentence that teaches them by context.

- `stele.sealed`: **DIPSA SIVA. GULA GRAV. VOYD STIL.** Thirst: drink. Hunger: forage. To forget: be still.
- `stele.ring`: **AMI KITH. HEMA LON. MOR DEO.** Kin huddle. Home is long. Grief runs deep.

The log says the sentence bare and glosses only its new words: "You read the stele: AMI KITH. HEMA LON. MOR DEO. New words: AMI (kin), LON (long), DEO (deep)."

## 6. The scripts

Neuralese has three ways of being written. All three are drawn from the same spelling (`cellsOf`).

- **The running hand** is the reading script.
- **The Comb** is the stamp script: a barcode etched onto things, and your seal.
- **The macro runes** are an older pixel shorthand, still used by the Veritome's composer and the ostraca's carvings.

**Meant to be read, a glyph is drawn at 2x:** a cell is two reading lines tall at the 480-line present. At 1x it is texture.

### 6.1 The features every glyph shows (`cellsOf`)
One syllable is one glyph unit: the running hand's block, the Comb's cell. Each consonant is drawn from three features.

| feature | values | Comb (a hex cell) | running hand (an abugida) |
|---|---|---|---|
| **place** | lips (p b f v m) · tip (t d s z sh th n l r) · back (k g h) | the edge: left, middle or right of the half | where the pad sits: left foot, top, right foot |
| **manner** | stop · fricative · nasal · liquid | the stroke: plain line; one tick; doubled line; curve | the body: straight stem; notched stem; doubled stem; Tamil bowl |
| fricative's mark | tick (f v s z h) · ticks (sh) · cross (th) | one tick, two ticks, a cross | one notch, two notches, a crossing |
| liquid's mark | in (l) · out (r) | the curve bows inward / outward | the bowl opens in / out |
| **voiced** | b d g v z m n l r | a dot inside, on a voiced stop or fricative only | a filled pad (a via); voiceless is an open ring |
| **onset / coda** | before / after the vowel | top half / bottom half of the cell | the letter / a letter with the pulli (a bar across its pad) |
| **cluster** | GR, ST, ... | the second consonant a shorter parallel stroke just inside its edge | the second letter stacked under the first, small, on a rail |
| **vowel** | a · i · u · e · o | a the centre dot; i to the upper-left corner, u upper-right, e left, o right | a unwritten (inherent); i above, u below, e before, o after |
| diphthong | AI, OY | two spokes in order | two marks |

**The letters by feature** (`CONSONANTS` in section 9.1):

| letter | place | manner | voiced | mark |
|---|---|---|---|---|
| p | lips | stop | | |
| b | lips | stop | yes | |
| f | lips | fricative | | tick |
| v | lips | fricative | yes | tick |
| m | lips | nasal | yes | |
| t | tip | stop | | |
| d | tip | stop | yes | |
| s | tip | fricative | | tick |
| z | tip | fricative | yes | tick |
| sh | tip | fricative | | ticks |
| th | tip | fricative | | cross |
| n | tip | nasal | yes | |
| l | tip | liquid | yes | in |
| r | tip | liquid | yes | out |
| k | back | stop | | |
| g | back | stop | yes | |
| h | back | fricative | | tick |

### 6.2 The running hand (the reading script; South: final, 2026-10-18)
- **South's brief:**
  - Thai and Tamil, "a combo of the two";
  - Goetic seals and semiconductor chip design as motifs;
  - East meets West, retrofuture.

  We draw our own glyphs in that hand, **never real Thai or Tamil letters**, which would read as broken words to the people who
  write them.
- **It is an abugida:** one consonant letter a syllable, with its vowel as a mark placed round it. **a** is inherent and unwritten.
  A syllable with no consonant is drawn on a small diamond carrier.
- **Every letter starts at a pad:** the head loop a Thai letter begins with, the small circle a Goetic seal's line ends in, and the
  pad a chip's trace lands on. Voiced is a filled pad.
- **The line is a bus:**
  - Words hang from one baseline, as a chip's parts hang from a rail.
  - A phrase never breaks the bus.
  - A **modifier** hangs on a lower bus half a row below (`ROW2` = 12 hand units), joined by a lead from the head's end.
  - **A break between phrases** is a gap with a terminal bar on each side.
  - **A sentence closes** on the Comb's six-spoke star.
- **Colours by role** (`COL`):
  - body, lead and pad: `#d9cff5`;
  - a fricative's or liquid's mark: `#5fe0c8`;
  - a voiced pad: `#6fd0ff`;
  - the coda's bar: `#ff7a5c`;
  - vowels and the star: `#f2c94c`;
  - the bus: `#9a86e0`.

  Or use one ink for all, as the placard and tags do (white, then tinted).
- **Size:** a scale of 1.8 reads at 14 px; the stroke width is scale × 0.8.
- **Prior art:**
  - Devanagari's shirorekha and the Thai and Tamil abugidas: the hanging headline, taken as the bus;
  - the printed circuit's trace, terminal and via;
  - Hangul's featural letters;
  - Toki Pona's head-first phrases.
- **Streaming:** in the margins and gutters it runs horizontally, turned 90 degrees in a gutter.
- **On the title placard,** the title is written in the hand, then a flow field recombs it into English.

### 6.3 The Comb (the stamp script; South, 2026-10-17: "I don't think the hexascript is the right vibe for neuralese", so the hex cells moved from running text to stamps)
- **The cell:** one flat-topped hexagon is one syllable.
  - Its border belongs to the lattice; the strokes sit just inside it.
  - The top half is the onset, the bottom half the coda.
  - Each half has three edges, read like a face in profile looking left: lips on the left edge, tongue tip in the middle, the back
    of the mouth on the right.
- **The vowel** is a spoke from the centre to a corner, or a centre dot for **a**:
  - i to the upper-left corner, u to the upper-right;
  - e to the left corner, o to the right.
- **A word** is its cells in a short honeycomb chain, zigzagging by column, read left to right. X is a k closing one cell and an s
  opening the next.
- **A modifier** hangs half a cell below, in the next row. **A word break** is one empty cell. **A sentence ends** on the star, a cell
  with all six spokes.
- **The name:** a honeycomb holds it, the ancients wrote on wax tablets made of honeycomb wax, and a comb's teeth are its strokes.
- **Prior art:**
  - Hangul: the letters draw the mouth, and syllables pack into blocks;
  - Tunic: one rune a syllable;
  - Fez;
  - Arrival's logograms.
- **What it teaches:** SIVA and SHAI share a tick on the middle edge of their first cell, so a reader who sees both learns *s*. The
  lesson is phonetics.
- **The seal face** (`drawSealFace`) is the Pneuka Jar's base, drawn as a chip die laid out like a Goetic seal:
  - your name in the Comb at its heart;
  - the Goetic ring round it, with Manhattan traces out to the ring, each ending in a ring-dot;
  - 40 bond pads round the rim, whose widths are your name's barcode (FNV-1a and xorshift: `bitsOf`);
  - four fiducials;
  - the border, in one of four hanko outlines: round, square, oval or gourd;
  - relief (shubun) or intaglio (hakubun).

  A name the orthography cannot spell is drawn in plain capitals in the Goetic ring instead, so a seal is never blank.

### 6.4 The macro runes (the Veritome's pixel shorthand)
- Every **Latin letter** is one stroke between two neighbouring points of a 3 × 3 lattice, set in an 11 × 11 pixel frame.
- A word's rune is all its letters' strokes at once, so words that share letters share strokes.
- Each rune has a dark halo a pixel wide.
- Colours: `#d2c3f4` on `#563889`, the mind's indigo.
- Drawn at 1x and scaled by whole numbers.
- **The letter-to-stroke map** is `pairs[(i * 7) % pairs.length]` for the i-th letter of A..Z, over the 20 neighbour pairs.
- **Prior art:** Tunic's runes, Gallifreyan, the D'ni of Riven, the Futhark's straight strokes.
- **Older than the running hand:** this script spells by Latin letter, not by `cellsOf`. Keep it only where the composer and the
  ostraca use it.

## 7. The numerals (South, 2026-10-29: "a representation of numbers as well")
- **Writing is positional, in base ten, and each digit is drawn as its spoken sum**, so a digit's marks are read in the order they
  are counted.
- Speech keeps its Roman soul and writing takes India's place value.
- The pun is the point: a digit is a finger (Latin *digitus*), and the bar is the whole hand.

| digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| marks | ring | dot | pair | pair, dot | pair, pair | bar | bar, dot | bar, pair | bar, pair, dot | bar, pair, pair |
| said | VOYD | UNA | DUO | DUO-UNA | DUO-DUO | PENTA | PENTA-UNA | PENTA-DUO | PENTA-DUO-UNA | PENTA-DUO-DUO |

- **The marks:**
  - a bar is PENTA;
  - a pair (two dots joined by a short trace) is DUO;
  - a lone dot is UNA;
  - an open ring, a pad with nothing on it, is VOYD.

  Read a digit's marks top to bottom and you have said it: the bar nearest the line, then the pairs, then the dot.
- **A number** is its digits left to right, the biggest place first: one, two, eight is 128.
- **In the running hand:**
  - each digit hangs from the bus on its own pin, so a number looks like a chip with its legs counting;
  - zero is a ring wider than a pad, hung on a short lead;
  - a number used as a modifier hangs on its head's lower bus: EMO with 7 under it is the seven feelings.
- **In the Comb:** a digit fills a cell with a **doubled border**, so it is never read as a syllable. Its bar is the cell's waist,
  its pairs and dot sit below, and zero is a ring at the centre.
- **Prior art:**
  - the Maya's bar and dot;
  - the Kaktovik numerals, whose strokes show their value;
  - Roman V as the open hand;
  - zero and place value from India through the Arabic world.

  Considered and set aside: the Cistercian numerals, because they would teach a second counting nobody speaks.
- **Where they are worn** (the rule: neuralese numerals are worn on things, and Arabic numerals are said beside them wherever a
  player acts on the number, so no player has to read neuralese to play):
  - every die: the stones' seven, the palm die, the flee's d20, Raku's house set. The bus marks which way up a face reads, so a 6 and
    a 9 never trade places;
  - the Sight's hour ring;
  - the Lachrimeter's scale plate;
  - a Major Arcana's second index;
  - a caster shell's TYPE tag;
  - the course's stations, the Raceway's gates, the Great Dunemaw's floors;
  - in the Comb: the Seal Book's imprints, and every cradle's own number on its gold collar (`CRADLE_NUMBERS`, `vfx/cradlelook.js`).
    The first digit is where the cradle was cut and the second its order there.
- **Prior art for wearing them:** mahjong's character suit, learned at the table without a lesson, and clock faces in Roman numerals.

## 8. Rules for the port
- **The spelling is the single source.** Port `neuralesespelling.js` first and test it against the JS. Every glyph is drawn from
  `cellsOf` and `numeralOf`, never from a hand-made table.
- **The running hand is final.** Port its geometry number for number: the stem heights, `PR` 1.25, `LW` 7, `ROW2` 12, the vowel
  marks, the bus and the star.
- **Never real Thai, Tamil or Hangul letters.**
- **Readable neuralese is drawn at 2x; at 1x it is texture.** Readable neuralese at 1x is a bug.
- **Arabic beside the numeral wherever a player acts on the number.**
- **An aberrant's secret is never written, in neuralese or English.**
- **New words are built from the roots by the grammar.** A new root is Espada's to propose and South's to rule, and it must pass
  `cellsOf`.
- **Still open for South:** whether the folk speak a line of neuralese in the dialogue box, and where a player may write it besides
  `/realmname`.

## 9. The code

These are the five modules that spell and draw neuralese, reproduced verbatim from `src/` at the web edition's last build (v434). Each depends only on the one before it, plus three.js for the world decals and `bakedCanvasTexture` (a canvas baked once into a texture) in 9.4. The root data module is not reproduced here; its tables are in sections 3 and 4, and in `PORT/data/npc/neuraleseroots.json`. Its one function is:

```js
function numberOf(n) {
  n = Math.floor(Math.abs(n)); if (n === 0) return 'VOYD';
  const out = [];
  for (const [v, w] of [[10, 'DEKA'], [5, 'PENTA'], [2, 'DUO'], [1, 'UNA']]) while (n >= v) { out.push(w); n -= v; }
  return out.join('-');
}
```

### 9.1 The spelling: syllables, cells, bent names, numerals (`src/npc/neuralesespelling.js`)

```js
// ---------------------------------------------------------------------------------------
// NEURALESE, THE SPELLING: any neuralese word cut into its syllables, each syllable into the parts its letters are drawn from, by
// Espada's orthography (docs/LORE.md, "The neuralese script"; docs/NEURALESE.md). One answer serves both hands: the running hand
// (a consonant letter, its vowel marks round it) and the Comb (a hex cell, onset above, coda below). The glyphs are Calissa's; this
// says only what each glyph must show, so a drawn word spells a real one.
//
// Prior art: Hangul's featural letters (place and manner drawn), the Brahmi abugidas' syllable (a consonant carrying its vowel), and
// the maximal-onset rule of syllabification (a consonant run splits so the next syllable starts with the longest onset allowed).
//
//   syllables('DIPSA') -> ['DIP', 'SA']
//   cellsOf('STIL') -> [{ text, onset: [{ c, place, manner, voiced }], vowels: ['i'], coda: null | { c, place, manner, voiced } }]
//   Places: lips | tip | back. Manners: stop | fricative | nasal | liquid (a fricative's mark: tick | ticks | cross; a liquid's: in | out).
//   Vowels: a (inherent, unwritten in the running hand) | i (above) | u (below) | e (before) | o (after). Throws on a word the
//   orthography cannot spell, so a bad root is caught where it is written.
//   bendName('Wanda') -> 'VANDA'   (a name from outside bent until it spells, as loanwords are: NEURALESE.md 2, rule 12; 2a, names)
//   numeralOf(128) -> [{ digit: 1, bar: false, pairs: 0, dot: true, said: 'UNA' }, { digit: 2, ... pairs: 1 }, { digit: 8, bar: true,
//     pairs: 1, dot: true, said: 'PENTA-DUO-UNA' }]   (a number written: base ten, each digit its spoken sum drawn; NEURALESE.md 2b, rule 23)
//   saidOf(n) -> how it is read aloud: its sum to fifty (numberOf), past fifty digit by digit, each digit its sum, a pause between
// ---------------------------------------------------------------------------------------

import { numberOf } from './neuraleseroots.js';

const CONSONANTS = {
  p: { place: 'lips', manner: 'stop', voiced: false },
  b: { place: 'lips', manner: 'stop', voiced: true }, // (2026-10-23: the voiced stop at the lips, beside d and g; both hands draw it from its features)
  f: { place: 'lips', manner: 'fricative', voiced: false, mark: 'tick' },
  v: { place: 'lips', manner: 'fricative', voiced: true, mark: 'tick' },
  m: { place: 'lips', manner: 'nasal', voiced: true },
  t: { place: 'tip', manner: 'stop', voiced: false },
  d: { place: 'tip', manner: 'stop', voiced: true },
  s: { place: 'tip', manner: 'fricative', voiced: false, mark: 'tick' },
  z: { place: 'tip', manner: 'fricative', voiced: true, mark: 'tick' },
  sh: { place: 'tip', manner: 'fricative', voiced: false, mark: 'ticks' },
  th: { place: 'tip', manner: 'fricative', voiced: false, mark: 'cross' },
  n: { place: 'tip', manner: 'nasal', voiced: true },
  l: { place: 'tip', manner: 'liquid', voiced: true, mark: 'in' },
  r: { place: 'tip', manner: 'liquid', voiced: true, mark: 'out' },
  k: { place: 'back', manner: 'stop', voiced: false },
  g: { place: 'back', manner: 'stop', voiced: true },
  h: { place: 'back', manner: 'fricative', voiced: false, mark: 'tick' },
};
const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);
const DIPHTHONGS = { ai: ['a', 'i'], oy: ['o', 'i'] };

// an onset of two: a stop or fricative and a liquid (GRAV, KLAI, PLUVA), or s and a stop (STIL, SKOTA)
function onsetOk(cs) {
  if (cs.length <= 1) return true;
  if (cs.length > 2) return false;
  const [a, b] = cs.map((c) => CONSONANTS[c]);
  if (b.manner === 'liquid' && (a.manner === 'stop' || a.manner === 'fricative') && cs[0] !== 'h') return true;
  return cs[0] === 's' && b.manner === 'stop';
}

// letters to units: { c } for a consonant (sh, th as one; x as k and s), { v: [...] } for a vowel or diphthong
function units(word) {
  const w = String(word).toLowerCase();
  const out = [];
  for (let i = 0; i < w.length;) {
    const two = w.slice(i, i + 2);
    if (DIPHTHONGS[two]) { out.push({ v: DIPHTHONGS[two], text: two }); i += 2; continue; }
    if (two === 'sh' || two === 'th') { out.push({ c: two }); i += 2; continue; }
    const ch = w[i];
    if (ch === 'x') { out.push({ c: 'k' }, { c: 's' }); i += 1; continue; }
    if (VOWELS.has(ch)) { out.push({ v: [ch], text: ch }); i += 1; continue; }
    if (CONSONANTS[ch]) { out.push({ c: ch }); i += 1; continue; }
    throw new Error(`neuralese: "${word}" has a letter the orthography lacks (${ch})`);
  }
  return out;
}

const letterOf = (c) => (c ? { c, ...CONSONANTS[c] } : null);

// the word as syllables: { onset: [c], vowels: [v], coda: c | null }
function parse(word) {
  const us = units(word);
  const sylls = [];
  let run = [];
  for (const u of us) {
    if (u.c) { run.push(u.c); continue; }
    if (!sylls.length) {
      if (!onsetOk(run)) throw new Error(`neuralese: "${word}" cannot begin with ${run.join('')}`);
      sylls.push({ onset: run, vowels: u.v, coda: null });
    } else {
      // maximal onset: the longest allowed tail of the run starts this syllable; the rest (at most one) closes the last
      let k = Math.min(run.length, 2);
      while (k > 0 && !onsetOk(run.slice(run.length - k))) k--;
      const coda = run.slice(0, run.length - k);
      if (coda.length > 1) throw new Error(`neuralese: "${word}" has ${coda.join('')} where one consonant may close a syllable`);
      sylls[sylls.length - 1].coda = coda[0] ?? null;
      sylls.push({ onset: run.slice(run.length - k), vowels: u.v, coda: null });
    }
    run = [];
  }
  if (!sylls.length) throw new Error(`neuralese: "${word}" has no vowel`);
  if (run.length > 1) throw new Error(`neuralese: "${word}" ends on ${run.join('')}, where one consonant may close a syllable`);
  sylls[sylls.length - 1].coda = run[0] ?? null;
  return sylls;
}

const textOf = (s) => (s.onset.join('') + (s.vowels.join('') === 'oi' ? 'oy' : s.vowels.join('')) + (s.coda ?? '')).toUpperCase();

export const syllables = (word) => parse(word).map(textOf);

export const cellsOf = (word) => parse(word).map((s) => ({
  text: textOf(s),
  onset: s.onset.map(letterOf),
  vowels: s.vowels,
  coda: letterOf(s.coda),
}));

// a name from outside, bent until the orthography can spell it (docs/NEURALESE.md 2a): the missing letters swapped for the nearest
// (c k or s, ch k or sh, j z, q and qu k, w v, x ks (z first), y i, ph f, gh and a lone h after a consonant dropped, ng n), doubled letters made one, and a cluster the
// rules refuse opened with a: the inherent vowel, unwritten in the running hand, so the bent name still looks as close as the hand allows
// (Japanese loanwords open theirs with u: Christmas, kurisumasu).
const runOk = (run, at) => at === 'start' ? onsetOk(run) : at === 'end' ? run.length <= 1
  : (() => { let k = Math.min(run.length, 2); while (k > 0 && !onsetOk(run.slice(run.length - k))) k--; return run.length - k <= 1; })();
export function bendName(name) {
  let w = String(name).toLowerCase().replace(/[^a-z]/g, '');
  w = w.replace(/^x/, 'z').replace(/x/g, 'ks').replace(/gh/g, '').replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/ch(?=[rl])/g, 'k').replace(/ch/g, 'sh').replace(/qu/g, 'k')
    .replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/q/g, 'k').replace(/j/g, 'z').replace(/w/g, 'v').replace(/y/g, 'i')
    .replace(/ng(?![aeiou])/g, 'n').replace(/([^aeioust])h/g, '$1').replace(/([a-z])\1+/g, '$1');
  if (!w) return '';
  if (!/[aeiou]/.test(w)) w += 'a';
  for (let tries = 0; tries < 12; tries++) {
    try { parse(w); return w.toUpperCase(); } catch { /* open the first cluster the rules refuse */ }
    const us = units(w), out = []; let run = [], fixed = false, at = 'start';
    const flush = () => {
      if (!fixed && run.length && !runOk(run, at)) {
        fixed = true;
        if (at === 'end') out.push(...run.slice(0, -1), 'a', run[run.length - 1]); else out.push(run[0], 'a', ...run.slice(1));
      } else out.push(...run);
      run = [];
    };
    for (const u of us) { if (u.c) { run.push(u.c); continue; } flush(); at = 'mid'; out.push(u.text); }
    at = 'end'; flush();
    w = out.join('');
  }
  return w.toUpperCase();
}

// a number written (NEURALESE.md 2b, rule 23; South, 2026-10-29): positional in base ten, the biggest digit first, each digit drawn as
// its spoken sum so the marks are read as they are counted: a bar for PENTA, a pair of dots joined for DUO, a lone dot for UNA, an open
// ring for VOYD (zero). Nine is PENTA-DUO-DUO: a bar, two pairs. Both hands draw from this (the running hand on pins from the bus, the
// Comb in doubled cells); the drawing is Calissa's. Prior art: the Maya's bar and dot, the Kaktovik numerals, Roman V as the open hand.
export function numeralOf(n) {
  n = Math.floor(Math.abs(Number(n) || 0));
  return String(n).split('').map((ch) => {
    const d = +ch, ones = d % 5;
    return { digit: d, bar: d >= 5, pairs: ones >> 1, dot: (ones & 1) === 1, zero: d === 0, said: numberOf(d) };
  });
}

// how a number is read aloud: to fifty its sum, as the folk count (numberOf); past fifty, as the System reads what it wrote, digit by
// digit with a pause between, the way a long number is read off a ledger: 128 is "UNA, DUO, PENTA-DUO-UNA"
export const saidOf = (n) => {
  n = Math.floor(Math.abs(Number(n) || 0));
  return n <= 50 ? numberOf(n) : numeralOf(n).map((d) => d.said).join(', ');
};
```

### 9.2 The running hand (`src/ui/runninghand.js`)

```js
// ---------------------------------------------------------------------------------------
// THE RUNNING HAND: neuralese drawn in its reading script (docs/plans/OVERLAY.md 10.5b, 10.5c, 10.5e; Espada's orthography in
// docs/LORE.md, "The neuralese script"). Final: the owner, 2026-10-18, "Don't change a thing about it, it's perfect." This is round six's
// generator (Calissa's mock, overlay/r6-script) ported line for line: never refire it without the owner asking.
//
// What is drawn: each syllable a block (a consonant letter, its vowel marks round it: i above, u below, e before, o after, a unwritten
// over a carrier when there is no consonant), the letters joined along the bus, the line every letter hangs from. A phrase (a head and
// its modifiers, written with hyphens) never breaks the bus; a modifier hangs on a lower bus half a row below, joined to its head by a
// lead from the head's end; a gap with a terminal bar each side is a break between phrases; a sentence closes on the six-spoke star.
// Colours by role (the body, the lead, the pad, a fricative's or liquid's mark, the voiced pad, the coda's bar, the vowels, the bus,
// the star), or one ink for all.
//
// Prior art: Devanagari's shirorekha and the Thai and Tamil abugidas (the hanging headline that joins a word's letters, taken whole as
// the bus); the printed circuit's trace, terminal and via (a word break is a broken trace with its two terminations; a voiced pad a
// filled via); Hangul's featural letters (place and manner drawn); Toki Pona's head-first phrases (via Espada's NEURALESE.md).
//
// A number (Espada's numerals, NEURALESE.md 2b; numeralOf): each digit hung from the bus on its own short pin, its spoken sum read
// down it: a bar (PENTA) nearest the bus, then a pair (DUO: two dots joined by a trace) for each two, then a lone dot (UNA); zero (VOYD)
// an open ring wider than any pad and hung by no stem, so a digit is never read as a letter. A number alone has its own bus; as a
// modifier ({ num, mod: true }) it hangs on its head's lower bus. Added 2026-10-29 (South asked for numbers); the letters are untouched.
//
//   runningHand(ctx, words, { x, y, scale, ink, lw, joined, end, glow, blur }) -> { width, height, x0, y0, x1, y1, lw, words }
//     words: [{ cells, mod? } | { num, mod? }]   cells from cellsOf (npc/neuralesespelling.js); num: a whole number; mod: a modifier of the head before it
//     x, y: where the bus begins (its left end, its height) in ctx's units; scale: units a hand unit (1.8 reads at 14 px)
//     ink: a colour or gradient for every stroke, or { role: colour } over the hand's own colours (COL); lw: stroke width (scale * 0.8)
//     joined: true (default) lays the bus, its terminals and leads; false the letters alone. end: the star closes the line.
//     ctx null: measures only. The bounds are the strokes' centrelines (add lw / 2 for the ink's edge); words: each word's x0, x1, row.
// ---------------------------------------------------------------------------------------
import { numeralOf } from '../npc/neuralesespelling.js';

const D2R = Math.PI / 180;
// the ruled language -> the hand's letters (place, manner, voiced): m, n, l, r are voiced, so their pads are filled. A cell's letter
// carries its whole consonant record (cellsOf spreads the spelling's table into it), so the hand's table is filled as letters are met.
const HAND_CONS = {};
function learn(k) {
  const key = k.c.toUpperCase(); if (HAND_CONS[key]) return key;
  const pl = k.place === 'lips' ? 'L' : k.place === 'back' ? 'B' : 'T';
  const m = k.manner === 'stop' ? 'stop' : k.manner === 'nasal' ? 'nasal' : k.manner === 'liquid' ? (k.mark === 'in' ? 'l' : 'r') : (k.mark === 'tick' ? 'fric' : k.mark === 'ticks' ? 'sh' : 'th');
  HAND_CONS[key] = { pl, m, v: k.voiced ? 1 : 0 }; return key;
}
const toSyl = (cell) => ({ on: cell.onset.map(learn), v: cell.vowels.map((v) => v.toUpperCase()), co: cell.coda ? [learn(cell.coda)] : [], text: cell.text });

// ---- the letters (round five's generator, Espada's rules: running-hand.md)
const PR = 1.25, LW = 7;
const pt = (a, r, c) => [c.x + r * Math.cos(a * D2R), c.y + r * Math.sin(a * D2R)];
function arc(a0, a1, r, c) { const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) / 7)), o = []; for (let i = 0; i <= n; i++) o.push(pt(a0 + (a1 - a0) * i / n, r, c)); return o; }
function stemOf(m, sx, yTop, yBot, d, path) {
  const mid = (yTop + yBot) / 2, notch = (y) => [[sx, y + 1.3], [sx + d * 1.1, y + 0.4], [sx + d * 1.1, y - 0.4], [sx, y - 1.3]];
  const pts = [[sx, yBot]], marks = [];
  if (m === 'fric') { const n = notch(mid); pts.push(...n); marks.push(n); }
  if (m === 'sh') { const a = notch(mid + 1.6), b = notch(mid - 1.6); pts.push(...a, ...b); marks.push(a, b); }
  pts.push([sx, yTop]); path(pts); marks.forEach((n) => path(n, 'mark'));
  if (m === 'th') path([[sx - 1.6, mid + 1.6], [sx + 1.6, mid - 1.6]], 'mark');
  return mid;
}
function letter(c, coda) {
  const C = HAND_CONS[c], P = [], m = C.m;
  const path = (pts, role = 'body') => P.push({ t: 'path', pts, role, ph: c });
  let px, py, bottom;
  if (C.pl === 'L' || C.pl === 'B') {
    const L = C.pl === 'L', sx = L ? 1.5 : 5.5, tx = L ? 5.5 : 1.5, d = L ? -1 : 1; px = sx; py = 12; bottom = py + PR;
    path([[3.5, 0], [3.5, 1.5]], 'lead');
    path([[tx, 6.2], ...(L ? arc(360, 180, 2, { x: 3.5, y: 3.5 }) : arc(180, 360, 2, { x: 3.5, y: 3.5 }))]);
    stemOf(m, sx, 3.5, py - PR, d, path);
    if (m === 'nasal') path([[L ? 2.95 : 4.05, 4.9], [L ? 2.95 : 4.05, py + 0.2]], 'mark');
  } else {
    px = 3.5; py = 1.9; path([[3.5, 0], [3.5, py - PR]], 'lead');
    if (m === 'l') { path([[3.5, py + PR], [0.9, py + PR + 2.6], ...arc(180, 0, 2.6, { x: 3.5, y: py + PR + 2.6 })], 'mark'); bottom = py + PR + 5.2; }
    else if (m === 'r') { path([[3.5, py + PR], [3.5, 5.2]], 'body'); path([[0.9, 10], ...arc(180, 360, 2.6, { x: 3.5, y: 7.8 }), [6.1, 10]], 'mark'); bottom = 10; }
    else {
      stemOf(m, 3.5, py + PR, 10.5, -1, path); path(arc(180, 0, 1.2, { x: 4.7, y: 10.5 })); bottom = 11.7;
      if (m === 'nasal') path([[2.05, 3.9], [2.05, 10.5]], 'mark');
    }
  }
  P.push(C.v ? { t: 'dot', x: px, y: py, r: PR, role: 'voice', ph: c, pad: 1 } : { t: 'ring', x: px, y: py, r: PR, role: 'pad', ph: c, pad: 1 });
  if (coda) path([[px - PR - 0.9, py], [px + PR + 0.9, py]], 'coda');
  return { w: LW, prims: P, bottom, pad: [px, py] };
}
function tf(prims, dx, dy, sc) {
  return prims.map((p) => {
    const q = { ...p };
    if (p.pts) q.pts = p.pts.map(([x, y]) => [dx + x * sc, dy + y * sc]);
    else { q.x = dx + p.x * sc; q.y = dy + p.y * sc; if (p.r) q.r = p.r * sc; if (p.s) q.s = p.s * sc; }
    return q;
  });
}
const V = (o) => ({ role: 'vowel', ...o });
const SQ = 1.15;
const VM = {
  I: (x) => [V({ t: 'path', pts: [[x, 0], [x, -1.4], [x - 1.3, -2.7]] }), V({ t: 'pad', x: x - 1.7, y: -3.1, s: SQ })],
  A: (x) => [V({ t: 'path', pts: [[x, 0], [x, -2.4]] }), V({ t: 'pad', x, y: -3.1, s: SQ })],
  U: (x, y) => [V({ t: 'path', pts: [[x - 1.4, y], [x + 0.3, y], [x + 1.4, y + 1.1]] }), V({ t: 'pad', x: x + 1.8, y: y + 1.5, s: SQ })],
  E: (x) => [V({ t: 'path', pts: [[x + 1, 0], [x + 1, 6.4], [x, 7.4]] }), V({ t: 'pad', x: x - 0.4, y: 7.8, s: SQ })],
  O: (x) => [V({ t: 'path', pts: [[x + 0.9, 0], [x + 0.9, 6.4], [x + 1.9, 7.4]] }), V({ t: 'pad', x: x + 2.3, y: 7.8, s: SQ })],
};
function block(syl) {
  const P = [], has = (v) => syl.v.includes(v), push = (a) => P.push(...a); let x = 0, bottom = 6, xc;
  if (has('E')) { push(VM.E(x + 0.5)); x += 3; }
  if (!syl.on.length) {
    xc = x + 2.2; push([{ t: 'path', pts: [[xc, 0], [xc, 3.6]], role: 'lead' }, { t: 'path', pts: [[xc, 3.6], [xc + 1.5, 5.1], [xc, 6.6], [xc - 1.5, 5.1], [xc, 3.6]], role: 'body' }]);
    bottom = 6.6; x += 4.4;
  } else {
    const L = letter(syl.on[0]); push(tf(L.prims, x, 0, 1)); xc = x + 3.5; bottom = L.bottom;
    if (syl.on[1]) {
      const k = 0.55, sx = x + (LW - LW * k) / 2, sy = bottom + 1.1, S = letter(syl.on[1]); P.push({ t: 'path', pts: [[sx - 0.2, sy], [sx + LW * k + 0.2, sy]], role: 'rail' });
      push(tf(S.prims, sx, sy, k)); bottom = sy + S.bottom * k;
    }
    x += LW;
  }
  const di = syl.v.length > 1;
  if (has('A') && di) push(VM.A(xc + 1.3));
  if (has('I')) push(VM.I(di && has('A') ? xc - 0.3 : xc));
  if (has('U')) push(VM.U(xc, bottom + 1.2));
  if (has('O')) { push(VM.O(x)); x += 3.4; }
  for (const c of syl.co) { x += 0.6; push(tf(letter(c, 1).prims, x, 0, 1)); x += LW; }
  return { w: x, prims: P, bottom };
}
// a word's glyphs with no bus of its own (the line lays the bus)
function glyphWord(cells) {
  const P = []; let x = 0;
  for (const cell of cells) { const b = block(toSyl(cell)); P.push(...tf(b.prims, x, 0, 1)); x += b.w + 1.1; }
  return { prims: P, w: x - 1.1 };
}
// a number's digits, each on its pin from the bus (x from 0, the bus at y 0)
const DW = 5;
function glyphNumber(n) {
  const P = [], body = (pts) => P.push({ t: 'path', pts, role: 'body' }), dot = (x, y, r = 0.45) => P.push({ t: 'dot', x, y, r, role: 'voice' });
  numeralOf(n).forEach((d, i) => {
    const cx = i * (DW + 1.1) + DW / 2; let y = 2.6;
    if (d.zero) { P.push({ t: 'path', pts: [[cx, 0], [cx, 1.6]], role: 'lead' }, { t: 'ring', x: cx, y: 3.8, r: 2.2, role: 'body' }); return; } // (VOYD: wider than a pad, touching its pin)
    P.push({ t: 'path', pts: [[cx, 0], [cx, d.bar ? y : y + 0.9]], role: 'lead' });
    if (d.bar) { body([[cx - DW / 2, y], [cx + DW / 2, y]]); y += 2.3; } else y += 0.9; // (PENTA: the bar across the pin's foot)
    for (let k = 0; k < d.pairs; k++) { body([[cx - 1.7, y], [cx + 1.7, y]]); dot(cx - 1.7, y); dot(cx + 1.7, y); y += 2.3; } // (DUO: two dots joined)
    if (d.dot) dot(cx, y, 0.6); // (UNA)
  });
  return { prims: P, w: numeralOf(n).length * (DW + 1.1) - 1.1 };
}
const glyphOf = (w) => (w.num != null ? glyphNumber(w.num) : glyphWord(w.cells));
const tick = (x, y) => ({ t: 'path', pts: [[x, y - 0.9], [x, y + 0.9]], role: 'rail' });
const ROW2 = 12; // a modifier hangs on a lower bus, half a row below (as in the Comb)

/* the line: phrases (head, then its modifiers) on the bus; the bus unbroken through a phrase, broken between phrases (a terminal
   bar each side), the line closed by the star hung from its own stub when `end` */
function layout(words, end) {
  const phrases = [];
  for (const w of words) { if (!w?.cells?.length && w?.num == null) continue; if (w.mod && phrases.length) phrases[phrases.length - 1].push(w); else phrases.push([w]); }
  const P = [], out = []; let x = 1;
  phrases.forEach((ph, pi) => {
    const H = glyphOf(ph[0]); P.push(...tf(H.prims, x, 0, 1)); const hEnd = x + H.w;
    P.push({ t: 'path', pts: [[x - 1, 0], [hEnd + (ph.length > 1 ? 0 : 0.2), 0]], role: 'rail' }, tick(x - 1, 0));
    out.push({ x0: x, x1: hEnd, row: 0, index: words.indexOf(ph[0]) });
    let stop = x + H.w;
    if (ph.length > 1) {
      const lx = hEnd; P.push({ t: 'path', pts: [[lx, 0], [lx, ROW2 - 2.4], [lx + 2.4, ROW2]], role: 'rail' });
      let mx = Math.max(lx + 3.4, x + 0.8), last = mx;
      for (const m of ph.slice(1)) { const G = glyphOf(m); P.push(...tf(G.prims, mx, ROW2, 1)); out.push({ x0: mx, x1: mx + G.w, row: 1, index: words.indexOf(m) }); last = mx + G.w; mx += G.w + 1.6; }
      P.push({ t: 'path', pts: [[lx + 2.4, ROW2], [last + 0.2, ROW2]], role: 'rail' }, tick(last + 0.2, ROW2)); stop = Math.max(stop, mx - 1.6);
    } else P.push(tick(hEnd + 0.2, 0));
    if (end && pi === phrases.length - 1) {
      const sx = stop + 3.6, sy = 5;
      P.push({ t: 'path', pts: [[sx - 1.8, 0], [sx + 1.8, 0]], role: 'rail' }, tick(sx - 1.8, 0), tick(sx + 1.8, 0), { t: 'path', pts: [[sx, 0], [sx, sy - 3.3]], role: 'rail' }, { t: 'ring', x: sx, y: sy, r: 3.3, role: 'star' });
      for (let k = 0; k < 6; k++) { const a = (k * 60 - 90) * D2R; P.push({ t: 'path', pts: [[sx + Math.cos(a) * 1.1, sy + Math.sin(a) * 1.1], [sx + Math.cos(a) * 3.3, sy + Math.sin(a) * 3.3]], role: 'star' }); }
      x = sx + 3.3;
    } else x = stop + 4.6;
  });
  return { prims: P, words: out, w: x };
}
function bounds(P) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const e = (x, y, r = 0) => { a = Math.min(a, x - r); b = Math.min(b, y - r); c = Math.max(c, x + r); d = Math.max(d, y + r); };
  for (const p of P) { if (p.pts) p.pts.forEach((q) => e(q[0], q[1])); else e(p.x, p.y, p.r || p.s || 0); }
  return P.length ? { x0: a, y0: b, x1: c, y1: d } : { x0: 0, y0: 0, x1: 0, y1: 0 };
}
export const COL = { body: '#d9cff5', lead: '#d9cff5', pad: '#d9cff5', mark: '#5fe0c8', voice: '#6fd0ff', coda: '#ff7a5c', vowel: '#f2c94c', rail: '#9a86e0', star: '#f2c94c' };
function draw(ctx, P, ox, oy, s, o = {}) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const lw = o.lw ?? Math.max(1, s * 0.8);
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.blur || 8; }
  for (const p of P) {
    const col = o.mono || (o.col && o.col[p.role]) || COL[p.role]; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw;
    if (p.t === 'path') { ctx.beginPath(); p.pts.forEach(([x, y], i) => (i ? ctx.lineTo(ox + x * s, oy + y * s) : ctx.moveTo(ox + x * s, oy + y * s))); ctx.stroke(); }
    else if (p.t === 'ring') { ctx.beginPath(); ctx.arc(ox + p.x * s, oy + p.y * s, Math.max(0.6, p.r * s), 0, 7); ctx.stroke(); }
    else if (p.t === 'dot') { ctx.beginPath(); ctx.arc(ox + p.x * s, oy + p.y * s, Math.max(0.7, p.r * s + lw / 2), 0, 7); ctx.fill(); }
    else if (p.t === 'pad') { const h = Math.max(0.75, p.s * s / 2); ctx.fillRect(ox + p.x * s - h, oy + p.y * s - h, h * 2, h * 2); }
  }
  ctx.restore();
}

export function runningHand(ctx, words, opts = {}) {
  const { x = 0, y = 0, scale: s = 1.8, joined = true, end = false } = opts;
  const L = layout(words || [], end), prims = joined ? L.prims : L.prims.filter((p) => p.role !== 'rail');
  const lw = opts.lw ?? Math.max(1, s * 0.8);
  if (ctx) {
    const ink = opts.ink, o = { lw, glow: opts.glow, blur: opts.blur };
    if (ink && typeof ink === 'object' && !(typeof CanvasGradient !== 'undefined' && ink instanceof CanvasGradient) && !(typeof CanvasPattern !== 'undefined' && ink instanceof CanvasPattern)) o.col = ink;
    else if (ink) o.mono = ink;
    draw(ctx, prims, x, y, s, o);
  }
  const b = bounds(prims);
  return { width: (b.x1 - b.x0) * s, height: (b.y1 - b.y0) * s, x0: x + b.x0 * s, y0: y + b.y0 * s, x1: x + b.x1 * s, y1: y + b.y1 * s, lw,
    words: L.words.map((w) => ({ index: w.index, row: w.row, x0: x + w.x0 * s, x1: x + w.x1 * s, y: y + (w.row ? ROW2 * s : 0) })) };
}
```

### 9.3 The Comb and the seal face (`src/vfx/sealface.js`)

```js
// ---------------------------------------------------------------------------------------
// THE SEAL FACE: your seal drawn (docs/plans/HANKO.md 5; OVERLAY.md 10.5c): the Pneuka Jar's base as a chip die laid out like a
// Goetic seal. Your name in the Comb at its heart (a hex cell a syllable, from cellsOf: Espada's orthography), the Goetic ring round
// it, Manhattan traces from the cells' corners out to that ring, each ending in a ring-dot, the bond pads round the rim (their widths
// are your name's barcode), four fiducials, and the border in the seal's outline. One drawing behind every imprint, the Jar's carving
// and the seal picker: always right-reading (a carving mirrors it itself).
//
// The outline (round, square, oval, gourd: the four common hanko shapes) bends the border, the pads and the Goetic ring; the carving
// says whether the marks stand in ink (relief, shubun) or are cut out of a field of it (intaglio, hakubun). A name the orthography cannot
// spell is drawn in plain capitals in the Goetic ring instead, so a seal is never blank (`{ spelled: false }` says so).
//
// Prior art: round five's Jar seal face (Calissa's mock, overlay/r5-jar: the die, the pads, the traces, the Goetic ticks) and round six's
// gate (overlay/r6-gate: the same face burned into a cradle); the Comb's glyph generator (overlay/r4-comb-core: the cell, the edges by
// place, the strokes by manner, the vowel spokes) driven by the game's spelling; the hanko's maru-in, kaku-in, oval and hyōtan-in, and
// its shubun and hakubun; the Goetic seals' outer ring of marks; a chip die's bond pads, fiducials and routing.
//
//   drawSealFace(ctx, seal, { size, ink, lit }) -> { spelled, cells }
//     seal: { name, outline, carving } (world/cradles.js); null or a name '' draws the face with no name
//     size: px of the square it fills from ctx's origin (256)   ink: any canvas colour ('#6fa596')   lit: true glows (the burn's beat)
//   drawCombNumber(ctx, n, { x, y, size, ink }) -> { width, height }   a number in the Comb (Espada's numerals, NEURALESE.md 2b): a digit
//     a cell with a doubled border (never a syllable), the bar its waist, the pairs and the dot below it, zero a ring at its centre;
//     the cells zigzag as a word's do. x, y: the first cell's centre; size: a cell's width in px. For a count etched (an id, a number).
// ---------------------------------------------------------------------------------------
import { cellsOf, numeralOf } from '../npc/neuralesespelling.js';
import { FONT } from '../ui/theme.js';

// ---- the Comb (OVERLAY.md 15.5, ported to cellsOf's cells): a cell's radius is N steps of the triangular sub-lattice
const S3 = Math.sqrt(3), ROW = S3 / 2, N = 8;
const ROT = { on: { L: -60, M: 0, B: 60 }, co: { L: -120, M: 180, B: 120 } }; // (the edge's turn from the onset's middle edge, degrees)
const SPOKE = { I: [-0.5, -ROW], U: [0.5, -ROW], E: [-1, 0], O: [1, 0] };
const hexV = (k) => [N * Math.cos(k * Math.PI / 3), N * Math.sin(k * Math.PI / 3)];
const rot = (p, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), n = Math.sin(a); return [p[0] * c - p[1] * n, p[0] * n + p[1] * c]; };
const fr = (u, d) => [u, -d * ROW];
/** A letter of cellsOf as the Comb's: its edge (place) and stroke (manner); the voice dot only on a voiced stop or fricative. */
function comb(k) {
  const pl = k.place === 'lips' ? 'L' : k.place === 'back' ? 'B' : 'M';
  const m = k.manner === 'stop' ? 'stop' : k.manner === 'nasal' ? 'nasal' : k.manner === 'liquid' ? (k.mark === 'in' ? 'l' : 'r') : k.mark === 'ticks' ? 'sh' : k.mark === 'cross' ? 'th' : 'fric';
  return { pl, m, v: k.voiced && (m === 'stop' || m === 'fric') };
}
// a manner's strokes in the top edge's frame: u along the edge, d rows in from the centre (the wall is row N)
function consShape(m, o, hl) {
  const L = [[[-hl, o], [hl, o]]];
  if (m === 'fric') return [...L, [[0, o], [0.5, o + 1]]];
  if (m === 'sh') return [...L, [[-1, o], [-1.5, o + 1]], [[1, o], [1.5, o + 1]]];
  if (m === 'th') return [...L, [[0.5, o + 1], [-0.5, o - 1]], [[-0.5, o + 1], [0.5, o - 1]]];
  if (m === 'nasal') return [...L, [[-hl + 0.5, o - 1], [hl - 0.5, o - 1]]];
  if (m === 'l') return [[[-hl, o], [-hl + 0.5, o - 1], [hl - 0.5, o - 1], [hl, o]]];
  if (m === 'r') return [[[-hl, o], [-hl + 0.5, o + 1], [hl - 0.5, o + 1], [hl, o]]];
  return L;
}
/** One cell's strokes (polylines) and dots, in cell units round its centre. */
function cellMarks(cell) {
  const polys = [], dots = [];
  const put = (k, slot, inner) => {
    const C = comb(k), th = ROT[slot][C.pl], o = inner ? 4 : 6, hl = inner ? 1 : 2;
    for (const pl of consShape(C.m, o, hl)) polys.push(pl.map(([u, d]) => rot(fr(u, d), th)));
    if (C.v) dots.push([...rot(fr(0, o - 2), th), 0.42]);
  };
  cell.onset.forEach((k, i) => put(k, 'on', i > 0));
  if (cell.coda) put(cell.coda, 'co', false);
  for (const v of cell.vowels.map((x) => x.toUpperCase())) {
    if (v === 'A') dots.push([0, 0, 0.55]);
    else { const d = SPOKE[v]; polys.push([[d[0], d[1]], [d[0] * 3, d[1] * 3]]); }
  }
  return { polys, dots };
}
/** The word on the honeycomb: cells zigzag by column (r4-comb-core's layout, one word, no breaks). */
function layOut(cells) {
  const items = cells.map((c, col) => ({ cell: c, x: col * 1.5 * N, y: (col % 2) * S3 * N / 2 }));
  const xs = items.map((i) => i.x), ys = items.map((i) => i.y);
  return { items, x0: Math.min(...xs) - N, x1: Math.max(...xs) + N, y0: Math.min(...ys) - S3 * N / 2, y1: Math.max(...ys) + S3 * N / 2 };
}

// ---- the outlines: each a star-shaped border round the face's centre (units of R, the face's radius), and the Goetic ring inside it
const ell = (a, b) => (t) => (a * b) / Math.hypot(b * Math.cos(t), a * Math.sin(t));
const squircle = (k, p) => (t) => k * Math.pow(Math.pow(Math.abs(Math.cos(t)), p) + Math.pow(Math.abs(Math.sin(t)), p), -1 / p);
/** The far edge of a union of circles along the ray at t from the origin (a gourd: its two lobes). */
const lobes = (cs) => (t) => {
  const dx = Math.cos(t), dy = Math.sin(t); let best = 0;
  for (const [cx, cy, r] of cs) { const b = dx * cx + dy * cy, d = b * b - (cx * cx + cy * cy - r * r); if (d >= 0) best = Math.max(best, b + Math.sqrt(d)); }
  return best;
};
const OUTLINES = {
  round: { f: () => 1, ring: { cx: 0, cy: 0, g: () => 0.68 } },
  oval: { f: ell(0.8, 1), ring: { cx: 0, cy: 0, g: (t) => 0.68 * ell(0.8, 1)(t) } },
  square: { f: squircle(0.9, 5), ring: { cx: 0, cy: 0, g: (t) => 0.7 * squircle(0.9, 5)(t) } },
  gourd: { f: lobes([[0, -0.5, 0.42], [0, 0.2, 0.74]]), pads: [0.8, 0.9], ring: { cx: 0, cy: 0.22, g: () => 0.46 }, crown: { cx: 0, cy: -0.5, r: 0.2 } },
};

function bitsOf(str, n) { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } const o = []; let s = h >>> 0 || 1; for (let i = 0; i < n; i++) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; o.push(((s >>> 0) % 1000) < 500); } return o; }

/** Your seal's face, drawn right-reading into the square [0, size] of ctx. */
export function drawSealFace(ctx, seal, { size = 256, ink = '#6fa596', lit = false } = {}) {
  const name = String(seal?.name || '').toUpperCase(), shape = OUTLINES[seal?.outline] || OUTLINES.round, intaglio = seal?.carving === 'intaglio';
  let cells = null;
  try { cells = name ? cellsOf(name) : []; } catch { cells = null; } // (a name the orthography cannot spell: its letters, plainly)
  if (!ctx) return { spelled: !!cells, cells };
  const S = size, R = S * 0.47;
  const P = (t, k, o = shape) => [Math.cos(t) * k * R * o.f(t), Math.sin(t) * k * R * o.f(t)];
  const ringPt = (t, k = 1) => { const r = shape.ring; return [r.cx * R + Math.cos(t) * k * R * r.g(t), r.cy * R + Math.sin(t) * k * R * r.g(t)]; };
  const outline = (k, fn = P) => { ctx.beginPath(); for (let i = 0; i <= 96; i++) { const p = fn(i / 96 * Math.PI * 2, k); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.closePath(); };
  const marks = (col) => {
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // the border
    ctx.lineWidth = S * 0.02; outline(0.93); ctx.stroke();
    // the bond pads round the rim (their widths: the name's barcode), skipping where a fiducial sits
    const bits = bitsOf(name || 'SEAL', 40), [p0, p1] = shape.pads || [0.75, 0.86];
    for (let i = 0; i < 40; i++) {
      if (i % 10 === 0) continue;
      const a = i / 40 * Math.PI * 2, w = bits[i] ? S * 0.026 : S * 0.011, f = shape.f(a);
      ctx.save(); ctx.rotate(a); ctx.fillRect(R * p0 * f, -w / 2, R * (p1 - p0) * f, w); ctx.restore();
    }
    // four fiducials, a cross in a square
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2, [fx, fy] = P(a, (p0 + p1) / 2), f = S * 0.02;
      ctx.save(); ctx.translate(fx, fy); ctx.rotate(a); ctx.lineWidth = S * 0.008; ctx.strokeRect(-f, -f, 2 * f, 2 * f);
      ctx.beginPath(); ctx.moveTo(-f * 1.5, 0); ctx.lineTo(f * 1.5, 0); ctx.moveTo(0, -f * 1.5); ctx.lineTo(0, f * 1.5); ctx.stroke(); ctx.restore();
    }
    // the Goetic ring, and its four ticks out towards the pads, each with a small ring
    ctx.lineWidth = S * 0.011; outline(1, ringPt); ctx.stroke();
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + k * Math.PI / 2, [ax, ay] = ringPt(a), out = (p0 - 0.01) * shape.f(a) * R, ox = Math.cos(a) * out, oy = Math.sin(a) * out;
      ctx.lineWidth = S * 0.008; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ox, oy); ctx.stroke();
      ctx.beginPath(); ctx.arc(ox - Math.cos(a) * S * 0.012, oy - Math.sin(a) * S * 0.012, S * 0.01, 0, 7); ctx.stroke();
    }
    if (shape.crown) { // (the gourd's upper lobe: a small Goetic ring and its cross)
      const c = shape.crown, cx = c.cx * R, cy = c.cy * R, r = c.r * R; ctx.lineWidth = S * 0.009;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.25, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - r * 0.7, cy); ctx.lineTo(cx + r * 0.7, cy); ctx.moveTo(cx, cy - r * 0.7); ctx.lineTo(cx, cy + r * 0.7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + r); ctx.lineTo(...ringPt(-Math.PI / 2)); ctx.stroke();
    }
    if (cells && cells.length) comb_();
    else if (!cells) plain();
  };
  // the name in the Comb, fitted to the Goetic ring, and its traces out to it
  const comb_ = () => {
    const lay = layOut(cells), r = shape.ring, ax = R * r.g(0), ay = R * r.g(Math.PI / 2);
    const s = Math.min(ax * 1.3 / (lay.x1 - lay.x0), ay * 1.2 / (lay.y1 - lay.y0)), ox = r.cx * R - (lay.x0 + lay.x1) / 2 * s, oy = r.cy * R - (lay.y0 + lay.y1) / 2 * s;
    for (const it of lay.items) {
      const cx = ox + it.x * s, cy = oy + it.y * s;
      ctx.lineWidth = s * 0.95; ctx.beginPath();
      for (let k = 0; k <= 6; k++) { const v = hexV(k); k ? ctx.lineTo(cx + v[0] * s, cy + v[1] * s) : ctx.moveTo(cx + v[0] * s, cy + v[1] * s); }
      ctx.stroke();
      const m = cellMarks(it.cell); ctx.lineWidth = s * 1.25;
      for (const pl of m.polys) { ctx.beginPath(); pl.forEach(([x, y], i) => (i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s))); ctx.stroke(); }
      for (const [x, y] of m.dots) { ctx.beginPath(); ctx.arc(cx + x * s, cy + y * s, s * 0.85, 0, 7); ctx.fill(); }
    }
    // Manhattan traces from the cells' outer corners to the Goetic ring, each ending in a ring-dot
    const inRing = (x, y) => { const dx = x - r.cx * R, dy = y - r.cy * R, t = Math.atan2(dy, dx); return Math.hypot(dx, dy) < R * r.g(t); };
    const hit = (x, y, dx, dy) => { let a = 0, b = S; while (inRing(x + dx * a, y + dy * a) && a < S) a += S * 0.01; b = a; a = Math.max(0, a - S * 0.01); for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (inRing(x + dx * m, y + dy * m)) a = m; else b = m; } return [x + dx * a, y + dy * a]; };
    const ringDot = (px, py) => { ctx.lineWidth = S * 0.008; ctx.beginPath(); ctx.arc(px, py, S * 0.016, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(px, py, S * 0.006, 0, 7); ctx.fill(); };
    const route = (pts) => { ctx.lineWidth = S * 0.009; ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.stroke(); ringDot(...pts[pts.length - 1]); };
    const hv = (it, k) => [ox + (it.x + hexV(k)[0]) * s, oy + (it.y + hexV(k)[1]) * s];
    const first = lay.items[0], last = lay.items[lay.items.length - 1];
    let p = hv(first, 3); route([p, hit(p[0], p[1], -1, 0)]);
    p = hv(last, 0); route([p, hit(p[0], p[1], 1, 0)]);
    for (const it of lay.items) {
      const up = hv(it, 4), dn = hv(it, 1), ux = up[0] - s * 2.5, uy = up[1] - s * 2.5, dx = dn[0] + s * 2.5, dy = dn[1] + s * 2.5;
      route([up, [up[0], uy], [ux, uy], hit(ux, uy, 0, -1)]);
      route([dn, [dn[0], dy], [dx, dy], hit(dx, dy, 0, 1)]);
    }
  };
  // a name the Comb cannot spell: its letters, plain capitals in the System's title face, in the Goetic ring
  const plain = () => {
    const r = shape.ring, w = R * r.g(0) * 1.5;
    ctx.font = `600 ${Math.round(S * 0.13)}px ${FONT.title}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const m = ctx.measureText(name).width, k = m > w ? w / m : 1;
    ctx.save(); ctx.translate(r.cx * R, r.cy * R); ctx.scale(k, k); ctx.fillText(name, 0, S * 0.005); ctx.restore();
  };

  ctx.save(); ctx.translate(S / 2, S / 2);
  if (intaglio) { // (hakubun: a field of ink inside the border, every mark cut out of it)
    const off = document.createElement('canvas'); off.width = off.height = S; const o = off.getContext('2d'), keep = ctx;
    o.translate(S / 2, S / 2); ctx = o; ctx.fillStyle = ink; outline(0.95); ctx.fill();
    ctx.globalCompositeOperation = 'destination-out'; marks('#000'); ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = S * 0.02; ctx.strokeStyle = ink; outline(0.93); ctx.stroke();
    ctx = keep;
    if (lit) { ctx.save(); ctx.shadowColor = ink; ctx.shadowBlur = S * 0.04; ctx.drawImage(off, -S / 2, -S / 2); ctx.restore(); }
    ctx.drawImage(off, -S / 2, -S / 2);
  } else if (lit) { // (shubun, burning: the glow, the colour, then a hot core over it: round six's burn)
    ctx.save(); ctx.shadowColor = ink; ctx.shadowBlur = S * 0.035; marks(ink); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.85; marks(hot(ink)); ctx.restore();
  } else marks(ink);
  ctx.restore();
  return { spelled: !!cells, cells };
}

/** A number in the Comb: a digit a doubled cell (OVERLAY.md 15.5's honeycomb, the word's zigzag). */
export function drawCombNumber(ctx, n, { x = 0, y = 0, size = 32, ink = '#6fa596' } = {}) {
  const ds = numeralOf(n), s = size / (2 * N), items = layOut(ds);
  if (ctx) {
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const hex = (cx, cy, k) => { ctx.beginPath(); for (let i = 0; i <= 6; i++) { const v = hexV(i); i ? ctx.lineTo(cx + v[0] * k * s, cy + v[1] * k * s) : ctx.moveTo(cx + v[0] * k * s, cy + v[1] * k * s); } ctx.stroke(); };
    const line = (cx, cy, a, b) => { ctx.beginPath(); ctx.moveTo(cx + a[0] * s, cy + a[1] * s); ctx.lineTo(cx + b[0] * s, cy + b[1] * s); ctx.stroke(); };
    const dot = (cx, cy, u, v, r) => { ctx.beginPath(); ctx.arc(cx + u * s, cy + v * s, r * s, 0, 7); ctx.fill(); };
    items.items.forEach((it, i) => {
      const d = ds[i], cx = x + it.x * s, cy = y + it.y * s; ctx.lineWidth = s * 0.8; hex(cx, cy, 1); hex(cx, cy, 0.8); // (the doubled border)
      ctx.lineWidth = s * 1.2;
      if (d.zero) { ctx.beginPath(); ctx.arc(cx, cy, s * 2.6, 0, 7); ctx.stroke(); return; } // (VOYD: a ring at the centre)
      let v = 1.9;
      if (d.bar) line(cx, cy, [-4, 0], [4, 0]); else v = 0.6; // (PENTA: the waist)
      for (let k = 0; k < d.pairs; k++, v += 2.1) { line(cx, cy, [-2, v], [2, v]); dot(cx, cy, -2, v, 0.8); dot(cx, cy, 2, v, 0.8); } // (DUO)
      if (d.dot) dot(cx, cy, 0, v, 0.95); // (UNA)
    });
    ctx.restore();
  }
  return { width: (items.x1 - items.x0) * s, height: (items.y1 - items.y0) * s };
}

/** A colour lifted most of the way to white (the burn's core). */
function hot(ink) {
  const c = document.createElement('canvas').getContext('2d'); c.fillStyle = ink; const h = c.fillStyle; // (any CSS colour, as #rrggbb)
  if (!/^#[0-9a-f]{6}$/i.test(h)) return '#ffffff';
  const n = parseInt(h.slice(1), 16), mix = (v) => Math.round(v + (255 - v) * 0.7);
  return `rgb(${mix(n >> 16)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
}
```

### 9.4 The numerals worn (`src/vfx/wornnumerals.js`)

```js
// ---------------------------------------------------------------------------------------
// THE NUMERALS WORN: a neuralese numeral fitted into a box on a thing's own canvas (South's ruling via Espada, 2026-10-29; LORE.md,
// "The numerals"; docs/handoffs/calissa/2026-10-29-from-espada-numerals-on-things.md). Things wear neuralese numerals; wherever a player
// acts on the number, its Arabic readout is said beside it by the thing's own UI (this module draws only the numeral).
//
// Two hands, one fitting: the running hand (ui/runninghand.js: each digit hung on its pin from the bus) and the Comb
// (vfx/sealface.js drawCombNumber: a doubled hex cell a digit, for a count etched or stamped). Each is measured with ctx null, then
// centred in the box and scaled to fit it (numeralAt in vfx/bazaarfaces.js, the dice's, was the first and now calls this).
// `even: true` (the default) scales every number by the tallest digit (9 hangs lowest), so a ring or a row of them shares one size and
// one bus line; `even: false` fits each number's own ink (a die face, alone in its cell).
//
// Prior art: the clock face that wears Roman numerals over a time everyone reads; mahjong's character suit (learned at the table).
//
//   numeralFit(ctx, n, { x, y, w, h, ink, lw, even, max }) -> { k, width, height }   the running hand centred on (x, y) in w x h;
//     k the hand's scale (max caps it, 3.2), lw a stroke width (k * 0.75, never under 1.1)
//   combFit(ctx, n, { x, y, w, h, ink }) -> { size, width, height }   the Comb centred on (x, y) in w x h
//   ctx null measures only.
//   numeralDecals(items, { hand, ink, back, cell, aspect, name }) -> THREE.Mesh   numbers on things in the world (a post, a gate's
//     pillar, a floor), one draw however many: every quad merged, its numbers in one baked atlas (a cell a number, drawn once).
//     items: [{ n, pos, normal, up?, size }] (pos the quad's middle, normal the way it faces, up where its bus points: world Y when
//     not given; size its height in metres, its width size x aspect); hand 'running' (default) or 'comb'; ink the numeral's colour;
//     back a plate's colour under it (none: the numeral alone, cut out). The mesh's userData.dispose() lets its geometry and atlas go
//     (a holder's own traverse that disposes geometry and material takes the atlas with the material).
// ---------------------------------------------------------------------------------------
import * as THREE from 'three';
import { runningHand } from '../ui/runninghand.js';
import { drawCombNumber } from './sealface.js';
import { bakedCanvasTexture } from '../render/bakedcanvas.js';

const measure = (n) => runningHand(null, [{ num: n }], { scale: 1 });
let TALL = 0;
/** The tallest a digit hangs below the bus, and where the ink starts above it (every digit 0 .. 9). */
function tall() {
  if (!TALL) for (let d = 0; d <= 9; d++) { const m = measure(d); TALL = Math.max(TALL, m.y1); }
  return TALL;
}

export function numeralFit(ctx, n, { x = 0, y = 0, w = 32, h = 32, ink = '#e8b84a', lw, even = true, max = 3.2 } = {}) {
  const m = measure(n), mw = Math.max(1, m.x1 - m.x0);
  const y0 = m.y0, y1 = even ? tall() : m.y1, mh = Math.max(1, y1 - y0), k = Math.min(w / mw, h / mh, max);
  if (ctx) runningHand(ctx, [{ num: n }], { x: x - (m.x0 + mw / 2) * k, y: y - (y0 + mh / 2) * k, scale: k, ink, lw: lw ?? Math.max(1.1, k * 0.75) });
  return { k, width: mw * k, height: mh * k };
}

export function combFit(ctx, n, { x = 0, y = 0, w = 32, h = 32, ink = '#e8b84a' } = {}) {
  const one = drawCombNumber(null, n, { size: 1 }), size = Math.min(w / one.width, h / one.height);
  const W = one.width * size, H = one.height * size;
  // (drawCombNumber's x, y is the first cell's centre: half a cell in from the left, half a hex's height down from the top)
  if (ctx) drawCombNumber(ctx, n, { x: x - W / 2 + size / 2, y: y - H / 2 + size * Math.sqrt(3) / 4, size, ink });
  return { size, width: W, height: H };
}

const _r = new THREE.Vector3(), _u = new THREE.Vector3(), _n = new THREE.Vector3();
export function numeralDecals(items, { hand = 'running', ink = '#e8b84a', back = null, cell = 96, aspect = 1.4, name = 'numerals' } = {}) {
  const ns = [...new Set(items.map((it) => it.n))], cols = Math.ceil(Math.sqrt(ns.length)), rows = Math.ceil(ns.length / cols);
  const cw = Math.round(cell * aspect), ch = cell, W = cols * cw, H = rows * ch, at = new Map(ns.map((n, i) => [n, i]));
  const map = bakedCanvasTexture((g) => {
    g.clearRect(0, 0, W, H);
    ns.forEach((n, i) => {
      const x = (i % cols) * cw, y = Math.floor(i / cols) * ch;
      if (back) { g.fillStyle = back; g.fillRect(x + ch * 0.04, y + ch * 0.04, cw - ch * 0.08, ch * 0.92); }
      const o = { x: x + cw / 2, y: y + ch / 2, w: cw * 0.8, h: ch * 0.72, ink };
      if (hand === 'comb') combFit(g, n, o); else numeralFit(g, n, { ...o, lw: ch * 0.07, max: 99 });
    });
  }, W, H);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const pos = new Float32Array(items.length * 12), uv = new Float32Array(items.length * 8), idx = [];
  items.forEach((it, k) => {
    _n.copy(it.normal).normalize(); _u.copy(it.up || THREE.Object3D.DEFAULT_UP); _u.addScaledVector(_n, -_u.dot(_n));
    if (_u.lengthSq() < 1e-8) _u.set(0, 0, -1).addScaledVector(_n, _n.z); // (a floor's with no up given: its bus toward -z)
    _u.normalize();
    _r.crossVectors(_u, _n); const hh = it.size / 2, hw = (it.size * aspect) / 2, i = at.get(it.n), c = i % cols, r = Math.floor(i / cols);
    const u0 = c / cols, u1 = (c + 1) / cols, v1 = 1 - r / rows, v0 = 1 - (r + 1) / rows;
    [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, 1, u0, v1]].forEach(([a, b, U, V], j) => {
      pos.set([it.pos.x + _r.x * a * hw + _u.x * b * hh, it.pos.y + _r.y * a * hw + _u.y * b * hh, it.pos.z + _r.z * a * hw + _u.z * b * hh], k * 12 + j * 3);
      uv.set([U, V], k * 8 + j * 2);
    });
    idx.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3);
  });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  geo.computeBoundingSphere();
  const mat = new THREE.MeshBasicMaterial({ name: `${name}-numerals`, map, transparent: true, alphaTest: 0.05, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); // (one pass: a flat decal has no back to order, and a double-sided transparent material is two programs otherwise: the casebook's rule 93)
  const mesh = new THREE.Mesh(geo, mat); mesh.name = name; mesh.renderOrder = 2;
  mat.addEventListener('dispose', () => map.dispose()); // (the atlas goes with its material, however its holder lets go of it)
  mesh.userData.dispose = () => { geo.dispose(); mat.dispose(); };
  return mesh;
}
```

### 9.5 The macro runes (`src/tools/veritome/mind/runes.js`)

```js
// ---------------------------------------------------------------------------------------
// RUNES: how neuralese is written. Every letter is a stroke between two of the nine points of a three-by-three lattice, and a word's rune
// is all its letters' strokes drawn at once, so a word has one glyph, always the same, and words that share letters share strokes (SIVA
// and VOYD meet in the V). Drawn as pixel art at 1x (11 x 11, a pixel line between the points) in the mind's indigo, for the pixel kit to
// scale by a whole number (ui/pixel.js).
//
// Prior art: Tunic's runes (a language made of strokes on one fixed lattice, learned by seeing it used), the Gallifreyan circles and the
// D'ni of Riven (a constructed script that looks like it means something because it is regular), and the Futhark's straight strokes (cut
// in wood: no curves).
//
//   runeCanvas(word, { ink, glow }) -> canvas (11 x 11)        runeStrip(words) -> canvas (the runes in a row, a pixel apart)
//   runeStrokes(word) -> [[[x0, y0], [x1, y1]], ...]             the word's strokes in the 11 x 11 frame (the ostraca cut these: vfx/ostracon.js)
// ---------------------------------------------------------------------------------------
const P = [[1, 1], [5, 1], [9, 1], [1, 5], [5, 5], [9, 5], [1, 9], [5, 9], [9, 9]];
// a stroke for each letter: two of the nine points (chosen so that no two letters share a stroke)
const STROKES = (() => {
  const pairs = [];
  for (let a = 0; a < 9; a++) for (let b = a + 1; b < 9; b++) {
    const [ax, ay] = P[a], [bx, by] = P[b];
    if (Math.abs(ax - bx) <= 4 && Math.abs(ay - by) <= 4) pairs.push([a, b]); // (neighbours only: short strokes read better)
  }
  const out = {};
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch, i) => { out[ch] = pairs[(i * 7) % pairs.length]; });
  return out;
})();

function line(g, x0, y0, x1, y1) {
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  for (;;) {
    g.fillRect(x0, y0, 1, 1);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}

/** A word's strokes as pairs of lattice points in the 11 x 11 pixel frame: what runeCanvas draws, for a hand that draws it at another size. */
export function runeStrokes(word) {
  return [...String(word).toUpperCase()].map((ch) => STROKES[ch]).filter(Boolean).map(([a, b]) => [P[a], P[b]]);
}

export function runeCanvas(word, { ink = '#d2c3f4', glow = '#563889' } = {}) {
  const c = document.createElement('canvas'); c.width = 11; c.height = 11;
  const g = c.getContext('2d');
  const strokes = [...String(word).toUpperCase()].map((ch) => STROKES[ch]).filter(Boolean);
  // a dark halo a pixel round the strokes, then the strokes
  g.fillStyle = glow;
  for (const [a, b] of strokes) for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) line(g, P[a][0] + ox, P[a][1] + oy, P[b][0] + ox, P[b][1] + oy);
  g.fillStyle = ink;
  for (const [a, b] of strokes) line(g, P[a][0], P[a][1], P[b][0], P[b][1]);
  return c;
}

export function runeStrip(words, o) {
  const list = words.filter(Boolean);
  const c = document.createElement('canvas'); c.width = Math.max(1, list.length * 12 - 1); c.height = 11;
  const g = c.getContext('2d');
  list.forEach((w, i) => g.drawImage(runeCanvas(w, o), i * 12, 0));
  return c;
}
```
