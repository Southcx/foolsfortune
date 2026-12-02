// ---------------------------------------------------------------------------------------
// MECH PART EXPORT: the hangar's mechs (vfx/mechs/partsbody.js MechPartsBody) built headless in Node and written as two glTF binaries,
// one per form: the hero (the masculine frame) and the doll (the feminine frame, Haydee's android). Each file holds:
// Node names use '_' for the path (Godot and the glTF loaders drop '/'): parts_legs_crabLegs, variants_harness_rope.
//   assembled          the default frame (CLAY_FRAME) as the hangar builds it, standing at the origin in its rest pose
//   parts/<slot>/<id>  every part of every slot built in that form (heads, cores, arms with their hands and pauldrons, the four leg
//                      types, boosters, generators, the right hand's weapons (the left is its mirror), back units), each where it sits on the frame, laid out in a grid
//   variants/...       what else the form builds: the greatBlade's six gunblades, the five cradle mounts, the pauldrons, the hip pieces;
//                      the doll's four figures (core and legs) and its fourteen harnesses (the harness's own meshes) and its default helm
// A piece keeps its height over the ground (y 0 the frame's feet) and is centred on its grid cell in x and z, so it reads where it
// would sit; its node's name is its path. Meshes of one material inside a piece are merged; the plumes and the barrier are left out.
// Materials (shared by name across the file): mech-porcelain, mech-core, mech-trim, mech-gold, mech-labradorite, mech-jointshell,
// mech-glow, mech-bore, mech-helm-void; the hangar's glazes (vfx/mechs/mechglaze.js) are laid over these at run time and not exported.
//   node scripts/port/export-mechs.mjs --wearables   -> PORT/assets/mechs/mech_helms_capes.glb (every helm and back piece on each frame)
//   node scripts/port/export-mechs.mjs   -> PORT/assets/mechs/mech_male_hero.glb, mech_female_doll.glb, mech_parts_index.json
// ---------------------------------------------------------------------------------------
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
globalThis.window ??= globalThis;
// the exporter's binary path reads Blobs through a FileReader, which Node lacks
globalThis.FileReader ??= class { readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); }); } readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type || 'application/octet-stream'};base64,${Buffer.from(r).toString('base64')}`; this.onloadend?.(); }); } };

const ROOT = new URL('../../', import.meta.url).pathname, OUT = join(ROOT, 'PORT/assets/mechs');
const THREE = await import('three');
const { GLTFExporter } = await import('three/examples/jsm/exporters/GLTFExporter.js');
const { mergeGeometries, mergeVertices } = await import('three/examples/jsm/utils/BufferGeometryUtils.js');
const { MechPartsBody, FIGURE_IDS, HARNESS_IDS } = await import(join(ROOT, 'src/vfx/mechs/partsbody.js'));
const { PARTS, CLAY_FRAME } = await import(join(ROOT, 'src/progress/mechs/parts.js'));
const { GUNBLADE_IDS } = await import(join(ROOT, 'src/vfx/mechs/parts/gunblades.js'));
const { CRADLE_IDS } = await import(join(ROOT, 'src/vfx/mechs/parts/cradles.js'));
const { PAULDRONS } = await import(join(ROOT, 'src/vfx/mechs/parts/pauldrons.js'));
const { HIPS } = await import(join(ROOT, 'src/vfx/mechs/parts/hips.js'));
const { HELMS, wearHelm } = await import(join(ROOT, 'src/vfx/mechs/helms.js'));
const { CAPES, wearCape } = await import(join(ROOT, 'src/vfx/mechs/capes.js'));

const idsOf = (slot) => Object.entries(PARTS).filter(([, p]) => p.slot === slot).map(([id]) => id);
const SKIP = (o) => [].concat(o.material).some((m) => m.isShaderMaterial || /plume|barrier/.test(m.name || ''));
/** Which named joint a stray (not in `owned`) mesh hangs under. */
const jointOf = (o) => { let p = o.parent; while (p && !/^mech\./.test(p.name)) p = p.parent; return p?.name || ''; };
const STRAY = { core: ['mech.cradle'], head: ['mech.head'], booster: ['mech.booster'], hip: ['mech.pelvis'] };

/** The meshes a slot's look is made of, after a build: what the body owns for it, plus the helm, the cradle's collar and the
 *  boosters' gimbals, which hang on its joints without being owned. */
function meshesOf(B, slots) {
  const owned = new Set(), out = [];
  for (const l of Object.values(B.owned)) for (const m of l) m.traverse((o) => owned.add(o));
  for (const s of slots) for (const m of B.owned[s] || []) m.traverse((o) => { if (o.isMesh && o.visible !== false && !SKIP(o)) out.push(o); });
  const joints = slots.flatMap((s) => STRAY[s] || []);
  if (joints.length) B.group.traverse((o) => { if (o.isMesh && !owned.has(o) && !SKIP(o) && joints.includes(jointOf(o))) out.push(o); });
  return [...new Set(out)];
}

/** A geometry's triangles turned the other way round (after a mirroring transform). */
function flipWinding(g) {
  if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; } return; }
  for (const at of Object.values(g.attributes)) { const a = at.array, n = at.itemSize; for (let i = 0; i < at.count; i += 3) for (let c = 0; c < n; c++) { const t = a[(i + 1) * n + c]; a[(i + 1) * n + c] = a[(i + 2) * n + c]; a[(i + 2) * n + c] = t; } }
}

/** One piece: the meshes baked into the frame's space and merged by material, named `name`. */
function piece(path, meshes, mats) {
  const name = path.replace(/\//g, '_'); // (Godot and the glTF loaders drop '/', ':' and '.' from node names)
  const by = new Map();
  const flat = []; // (an instanced mesh, the drums' ring's drums, unrolled into one copy an instance)
  for (const m of meshes) {
    m.updateWorldMatrix(true, false);
    if (!m.isInstancedMesh) { flat.push([m, m.matrixWorld]); continue; }
    if (/embers/.test(m.name)) continue; // (the flame halo's embers: particles, not a shape)
    const im = new THREE.Matrix4(); for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, im); flat.push([m, new THREE.Matrix4().multiplyMatrices(m.matrixWorld, im)]); }
  }
  for (const [m, mw] of flat) {
    let g = m.geometry.clone().applyMatrix4(mw);
    if (mw.determinant() < 0) flipWinding(g); // (a mirrored side's winding put back)
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    const mat = [].concat(m.material)[0], key = mat.name || mat.type;
    if (!mats.has(key)) { const c = mat.clone(); c.name = key; c.onBeforeCompile = () => {}; mats.set(key, c); }
    const sig = key + '|' + Object.keys(g.attributes).sort().join(',') + '|' + (g.index ? 'i' : 'n');
    (by.get(sig) || by.set(sig, { key, gs: [] }).get(sig)).gs.push(g);
  }
  const grp = new THREE.Group(); grp.name = name; let tris = 0;
  for (const { key, gs } of by.values()) {
    let g = gs.length > 1 ? mergeGeometries(gs, false) : gs[0]; if (!g) continue;
    g = mergeVertices(g, 1e-4); // (the bake's triangle soup welded: one vertex where position, normal and colour agree)
    const mesh = new THREE.Mesh(g, mats.get(key)); mesh.name = `${name}_${key.replace(/^mech-/, '').replace(/-/g, '_')}`; grp.add(mesh);
    tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
  }
  grp.userData.tris = tris; return grp;
}

/** A row of pieces laid along x, each centred on its cell in x and z, its height kept. */
function row(parent, name, z, pieces, gap = 3) {
  const R = new THREE.Group(); R.name = name.replace(/\//g, '_'); parent.add(R); let x = 0;
  for (const p of pieces) {
    const b = new THREE.Box3().setFromObject(p); if (b.isEmpty()) continue;
    const w = b.max.x - b.min.x, cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2;
    for (const m of p.children) m.geometry.translate(x + w / 2 - cx, 0, z - cz);
    R.add(p); x += w + gap;
  }
  return R;
}

async function exportForm(form, file) {
  const mats = new Map(), scene = new THREE.Scene(), index = { form, file, assembled: null, parts: {}, variants: {} };
  const fresh = (setup) => { const B = new MechPartsBody(null, { form }); setup?.(B); B.build({ ...CLAY_FRAME, weaponL: 'fist', weaponR: 'fist' }); B.group.updateMatrixWorld(true); return B; };
  // the default frame, whole
  { const B = fresh(), all = []; B.group.traverse((o) => { if (o.isMesh && !SKIP(o) && o.visible !== false) all.push(o); });
    const p = piece('assembled', all, mats); scene.add(p); index.assembled = { tris: p.userData.tris, height: B.height }; }
  const parts = new THREE.Group(); parts.name = 'parts'; scene.add(parts);
  const variants = new THREE.Group(); variants.name = 'variants'; scene.add(variants);
  let z = 20;
  const SLOTS = [['head', ['head']], ['core', ['core', 'cradle']], ['arms', ['arms', 'handL', 'handR', 'pauldron']], ['legs', ['legs']],
    ['booster', ['booster']], ['generator', ['generator']], ['back', ['back']], ['weapon', ['weaponR', 'handR']]];
  for (const [slot, take] of SLOTS) {
    const ids = idsOf(slot), list = [];
    for (const id of ids) { const B = fresh(); B.equip(slot === 'weapon' ? 'weaponR' : slot, id); B.group.updateMatrixWorld(true); list.push(piece(`parts/${slot}/${id}`, meshesOf(B, take), mats)); }
    row(parts, `parts/${slot}`, z, list); index.parts[slot] = Object.fromEntries(list.map((p) => [p.name.split('_').pop(), p.userData.tris])); z += 16;
  }
  const vrow = (name, ids, setup, take) => {
    const list = ids.map((id) => { const B = fresh((b) => setup(b, id)); B.group.updateMatrixWorld(true); return piece(`variants/${name}/${id}`, meshesOf(B, take), mats); });
    row(variants, `variants/${name}`, z, list); index.variants[name] = Object.fromEntries(list.map((p) => [p.name.split('_').pop(), p.userData.tris])); z += 16;
  };
  { const list = GUNBLADE_IDS.map((id) => { const B = fresh(); B.setGunblade(id); B.equip('weaponR', 'greatBlade'); B.group.updateMatrixWorld(true); return piece(`variants/gunblade/${id}`, meshesOf(B, ['weaponR', 'handR']), mats); });
    row(variants, 'variants/gunblade', z, list); index.variants.gunblade = Object.fromEntries(list.map((p) => [p.name.split('_').pop(), p.userData.tris])); z += 16; }
  vrow('cradle', CRADLE_IDS, (b, id) => { b.cradleId = id; }, ['cradle']);
  vrow('pauldron', Object.keys(PAULDRONS).filter((id) => id !== 'none'), (b, id) => { b.pauldron = id; }, ['pauldron']);
  vrow('hip', Object.keys(HIPS), (b, id) => { b.hipId = id; }, ['hip']);
  if (form === 'doll') {
    vrow('figure', FIGURE_IDS, (b, id) => { b.figure = id; }, ['core', 'legs']);
    // a harness is lines laid over the plates: the meshes every harness build shares (the body) are dropped, so each piece is the
    // harness alone, standing where it is worn on the default figure
    const builds = HARNESS_IDS.map((id) => { const B = fresh((b) => { b.harness = id; }); return { id, meshes: meshesOf(B, ['core', 'legs']) }; });
    const hash = (m) => { m.updateWorldMatrix(true, false); const a = m.geometry.attributes.position.array; let h = a.length; for (let i = 0; i < a.length; i += 7) h = (h * 31 + Math.round(a[i] * 1000)) | 0; return h + ':' + m.matrixWorld.elements.map((e) => e.toFixed(3)).join(','); };
    const seen = new Map(); for (const b of builds) for (const k of new Set(b.meshes.map(hash))) seen.set(k, (seen.get(k) || 0) + 1);
    const list = builds.map((b) => piece(`variants/harness/${b.id}`, b.meshes.filter((m) => seen.get(hash(m)) < builds.length), mats));
    row(variants, 'variants/harness', z, list); index.variants.harness = Object.fromEntries(list.map((p) => [p.name.split('_').pop(), p.userData.tris])); z += 16;
  }
  const glb = await new GLTFExporter().parseAsync(scene, { binary: true, onlyVisible: false });
  writeFileSync(join(OUT, file), Buffer.from(glb));
  index.bytes = glb.byteLength; index.materials = [...mats.keys()];
  return index;
}

/** The wearables (vfx/mechs/helms.js, capes.js), worn by either frame: every helm and every back piece, on the hero and on the doll,
 *  each as only its own meshes, standing where it is worn on that frame's default build. A cape's cloth is stepped STEPS frames first so
 *  it hangs at rest; a helm's plumes are stepped too. One file: helms_<form>_<id>, capes_<form>_<id>. */
async function exportWearables(file) {
  const mats = new Map(), out = new THREE.Scene(), index = { file, helms: {}, capes: {} }, STEPS = 240;
  const wear = (form, put) => {
    const world = new THREE.Scene(), B = new MechPartsBody(null, { form }); world.add(B.group);
    B.build({ ...CLAY_FRAME, weaponL: 'fist', weaponR: 'fist' }); B.group.updateMatrixWorld(true);
    wearHelm(B, null); B.group.updateMatrixWorld(true); // (the doll's default helm off: the frame bare)
    const before = new Set(); world.traverse((o) => before.add(o));
    const h = put(B, world);
    for (let i = 0; i < STEPS; i++) { world.updateMatrixWorld(true); h?.update?.(1 / 60); }
    world.updateMatrixWorld(true);
    const got = []; world.traverse((o) => { if (o.isMesh && !before.has(o) && !SKIP(o) && o.visible !== false) got.push(o); });
    return got;
  };
  let z = 0;
  for (const form of ['hero', 'doll']) {
    const helms = Object.keys(HELMS).map((id) => piece(`helms/${form}/${id}`, wear(form, (B, w) => wearHelm(B, id, w)), mats));
    row(out, `helms/${form}`, z, helms, 1.5); index.helms[form] = Object.fromEntries(helms.map((p) => [p.name.split('_').pop(), p.userData.tris])); z += 10;
  }
  for (const form of ['hero', 'doll']) {
    const capes = Object.keys(CAPES).map((id) => piece(`capes/${form}/${id}`, wear(form, (B, w) => { B.capeId = id; return wearCape(B, id, w); }), mats));
    row(out, `capes/${form}`, z, capes, 4); index.capes[form] = Object.fromEntries(capes.map((p) => [p.name.split('_').pop(), p.userData.tris])); z += 20;
  }
  const glb = await new GLTFExporter().parseAsync(out, { binary: true, onlyVisible: false });
  writeFileSync(join(OUT, file), Buffer.from(glb));
  index.bytes = glb.byteLength; index.materials = [...mats.keys()];
  return index;
}

mkdirSync(OUT, { recursive: true });
if (process.argv.includes('--wearables')) {
  const w = await exportWearables('mech_helms_capes.glb');
  writeFileSync(join(OUT, 'mech_helms_capes_index.json'), JSON.stringify(w, null, 1));
  console.log(w.file, (w.bytes / 1e6).toFixed(1), 'MB', JSON.stringify(w.capes)); process.exit(0);
}
const male = await exportForm('hero', 'mech_male_hero.glb');
const female = await exportForm('doll', 'mech_female_doll.glb');
writeFileSync(join(OUT, 'mech_parts_index.json'), JSON.stringify({ male, female }, null, 1));
for (const f of [male, female]) console.log(f.file, (f.bytes / 1e6).toFixed(1), 'MB', 'assembled tris', f.assembled.tris);
