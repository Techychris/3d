export const meta = {
  id: "vfx-enemy-aura",
  name: "Enemy aura",
  category: "vfx",
  footprint: [2, 2],
  height: 1,
  flying: false
};

// A menacing red aura that wraps a hostile creature: a faint veil that fades upward, tongues of energy that lick up
// around the body, and embers drifting off the top. Built at radius 1 and height 1; the game scales it to each enemy.
// Everything is additive and fades to black, so it glows over the scene without hiding the model.
const TONGUES = 9, EMBERS = 8;

export function build(THREE) {
  const g = new THREE.Group(); g.name = meta.id;
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const red = new THREE.Color(0xff2a48), hot = new THREE.Color(0xff8a70);
  // paints a geometry from `low` at its bottom to black (invisible when additive) at its top
  const fade = (geo, low) => {
    geo.computeBoundingBox();
    const p = geo.attributes.position, y0 = geo.boundingBox.min.y, h = geo.boundingBox.max.y - y0, c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const k = 1 - (p.getY(i) - y0) / h; c[i * 3] = low.r * k; c[i * 3 + 1] = low.g * k; c[i * 3 + 2] = low.b * k; }
    geo.setAttribute("color", new THREE.BufferAttribute(c, 3));
    return geo;
  };

  const veil = new THREE.Mesh(fade(new THREE.CylinderGeometry(0.8, 1.0, 0.55, 18, 1, true).translate(0, 0.275, 0), red.clone().multiplyScalar(0.45)), mat);
  veil.name = "veil"; g.add(veil);

  const tongues = [];
  for (let i = 0; i < TONGUES; i++) {
    const m = new THREE.Mesh(fade(new THREE.ConeGeometry(0.1, 0.75, 4).translate(0, 0.375, 0), i % 4 ? red : hot), mat);
    m.name = "tongue"; g.add(m);
    tongues.push({ m, a: (i / TONGUES) * Math.PI * 2, phase: (i * 0.618) % 1, rate: 0.55 + (i % 4) * 0.12 });
  }
  const embers = [];
  for (let i = 0; i < EMBERS; i++) {
    const m = new THREE.Mesh(fade(new THREE.OctahedronGeometry(0.05, 0), hot), mat);
    m.name = "ember"; g.add(m);
    embers.push({ m, a: (i / EMBERS) * Math.PI * 2 + 0.4, phase: (i * 0.382) % 1, rate: 0.35 + (i % 3) * 0.1 });
  }
  g.userData.parts = { veil, tongues, embers };
  return g;
}

export function update(group, t) {
  const p = group.userData.parts;
  if (!p) return;
  p.veil.rotation.y = t * 0.6;
  p.veil.scale.y = 1 + 0.12 * Math.sin(t * 3.1);
  for (const f of p.tongues) {
    const u = (t * f.rate + f.phase) % 1, a = f.a + t * 0.5 + Math.sin(t * 2 + f.phase * 6) * 0.15; // u: 0 just lit, 1 burnt out
    f.m.position.set(Math.sin(a) * 0.95, u * 0.35, Math.cos(a) * 0.95);
    f.m.scale.set(1 - 0.6 * u, (0.5 + 1.1 * Math.sin(u * Math.PI)) * (1 + 0.15 * Math.sin(t * 9 + f.phase * 20)), 1 - 0.6 * u);
    f.m.rotation.y = a;
    f.m.rotation.x = -0.18; // lean in toward the body
  }
  for (const e of p.embers) {
    const u = (t * e.rate + e.phase) % 1, a = e.a + u * 1.6;
    e.m.position.set(Math.sin(a) * (0.9 - 0.35 * u), 0.3 + u * 1.0, Math.cos(a) * (0.9 - 0.35 * u));
    e.m.scale.setScalar(1.2 - u);
    e.m.rotation.y = t * 3 + e.phase * 6;
  }
}
