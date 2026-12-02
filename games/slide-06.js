// Slide 6 "5,000 years of string instruments" -- The Time Museum.
// A little museum with four date posts out front (one is a decoy). Each question lifts an exhibit out of the crate
// and sets it on a post: it always lands on its real date, and a wrong post wobbles.
BELL.game({
  slide: 6,
  word: 'HISTORY',
  title: 'The Time Museum',
  from: '5,000 years of string instruments',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'When does this happen? Tap its post.', item: { text: 'Harps and lyres in ancient Mesopotamia', swatch: '#d9a441' }, options: [{ id: '3000', label: 'c. 3000 BCE' }, { id: '900', label: 'c. 900 CE' }, { id: '1500', label: '1500s' }, { id: '1700', label: 'c. 1700' }], answer: '3000', pick: 'year', explain: 'About 3000 BCE: art from Mesopotamia (modern Iraq) shows harps and lyres.' },
    { id: 'q2', kind: 'choose', prompt: 'When does this happen? Tap its post.', item: { text: 'The violin is born in northern Italy', swatch: '#b5651d' }, options: [{ id: '3000', label: 'c. 3000 BCE' }, { id: '900', label: 'c. 900 CE' }, { id: '1500', label: '1500s' }, { id: '1700', label: 'c. 1700' }], answer: '1500', pick: 'year', explain: 'The 1500s: instrument makers in northern Italy create the violin family.' },
    { id: 'q3', kind: 'choose', prompt: 'When does this happen? Tap its post.', item: { text: 'Cristofori builds the first piano', swatch: '#2b2224' }, options: [{ id: '3000', label: 'c. 3000 BCE' }, { id: '900', label: 'c. 900 CE' }, { id: '1500', label: '1500s' }, { id: '1700', label: 'c. 1700' }], answer: '1700', pick: 'year', explain: 'About 1700: Bartolomeo Cristofori builds the piano in Florence, Italy.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // the museum
    W.plinth(sg, 3.0, 1.45, [0, 0, -0.7]);
    W.box(sg, 2.7, 0.85, 1.05, PAL.stone[1], [0, 0.55, -0.75], 0.08);
    W.put(sg, W.gable(2.95, 0.5, 1.25), PAL.cream, [0, 1.0, -0.72]);
    W.box(sg, 2.95, 0.08, 1.25, PAL.cream, [0, 0.98, -0.72], 0.03);
    for (const x of [-1.2, -0.62, 0.62, 1.2]) W.cyl(sg, 0.065, 0.075, 0.82, '#f4efe4', [x, 0.52, -0.16], null, 16);
    const doorway = W.lampPaint(PAL.dark, '#ffca7a'); W.decal(sg, 0.5, 0.62, 0.05, doorway, [0, 0.43, -0.21]);
    W.plaque(sg, 'MUSEUM', 0.9, 0.2, [0, 0.86, -0.18], { bg: PAL.velvet, fg: '#fff6e6', k: 0.62 });
    // the crate the exhibits come from
    const crate = W.group(sg, [-2.05, 0, 0.1], 0.3);
    W.box(crate, 0.56, 0.3, 0.44, PAL.kraft, [0, 0.15, 0], 0.03); W.box(crate, 0.48, 0.04, 0.36, '#a87d50', [0, 0.29, 0], 0.01);

    const IDS = ['3000', '900', '1500', '1700'], LABEL = { 3000: 'c. 3000 BCE', 900: 'c. 900 CE', 1500: '1500s', 1700: 'c. 1700' }, PX = [-1.5, -0.5, 0.5, 1.5], PZ = 1.0, TOPY = 0.72;
    const posts = IDS.map((y, i) => {
      const g = W.group(sg, [PX[i], 0, PZ]);
      W.cyl(g, 0.17, 0.2, 0.06, PAL.slate, [0, 0.03, 0]); W.cyl(g, 0.05, 0.05, 0.64, PAL.cream, [0, 0.35, 0]);
      W.cyl(g, 0.3, 0.3, 0.06, PAL.slate, [0, TOPY - 0.03, 0], null, 32); W.cyl(g, 0.28, 0.28, 0.065, PAL.cream, [0, TOPY - 0.025, 0], null, 32);
      W.plaque(g, LABEL[y], 0.86, 0.26, [0, 0.36, 0.09], { k: 0.6 });
      W.pickable(W.hitbox(g, 0.85, 1.0, 0.7, [0, 0.48, 0]), 'year:' + y);
      return g;
    });
    // the three exhibits: a lyre, a violin and a little piano
    const lyre = W.group(sg); W.box(lyre, 0.3, 0.1, 0.12, PAL.wood, [0, 0.05, 0], 0.03);
    for (const s of [-1, 1]) W.box(lyre, 0.05, 0.36, 0.05, PAL.gold, [s * 0.13, 0.25, 0], 0.02, [0, 0, -s * 0.15]);
    W.box(lyre, 0.36, 0.04, 0.05, PAL.gold, [0, 0.43, 0], 0.02); for (let i = 0; i < 4; i++) W.cyl(lyre, 0.005, 0.005, 0.32, '#fff6e6', [-0.06 + i * 0.04, 0.26, 0], null, 6);
    const violin = W.group(sg); W.put(violin, new THREE.SphereGeometry(1, 18, 14), PAL.violin, [0, 0.2, 0]).scale.set(0.1, 0.17, 0.05); W.put(violin, new THREE.SphereGeometry(1, 18, 14), PAL.violin, [0, 0.07, 0]).scale.set(0.12, 0.1, 0.05);
    W.box(violin, 0.035, 0.24, 0.03, PAL.dark, [0, 0.38, 0.02], 0.01);
    const pianoM = W.group(sg); W.box(pianoM, 0.4, 0.26, 0.2, PAL.ebony, [0, 0.13, 0], 0.03); W.box(pianoM, 0.36, 0.03, 0.08, '#f6f1e6', [0, 0.16, 0.12], 0.01);
    const items = [lyre, violin, pianoM], Q = this.questions;

    return (t, A) => {
      Q.forEach((q, i) => {
        const a = A(q.id), ex = items[i], post = PX[IDS.indexOf(q.answer)];
        const inCrate = [-2.05 + (i - 1) * 0.12, 0.3 + 0.12 * W.active(q.id), 0.1];
        if (!a || t < a.t) { ex.position.set(inCrate[0], inCrate[1], inCrate[2]); ex.rotation.set(0, 0.3, 0.2 * W.active(q.id) * Math.sin(t * 3)); ex.visible = i === 0 || A(Q[i - 1].id) != null || W.active(q.id) > 0; return; }
        ex.visible = true;
        const u = K.seg(t, a.t, a.t + 0.7, K.ease.inOut), land = t - a.t - 0.7, p = W.mix(inCrate, [post, TOPY + 0.01, PZ], u);
        ex.position.set(p[0], p[1] + Math.sin(Math.PI * u) * 1.1 + (land > 0 ? Math.exp(-land * 10) * Math.abs(Math.sin(land * 18)) * 0.06 : 0), p[2]);
        ex.rotation.set(0, (1 - u) * 6 + 0.25, 0);
      });
      posts.forEach((pg, i) => {
        const wrong = Q.map((q) => A(q.id)).filter((a) => a && !a.ok && a.value === IDS[i]);
        pg.rotation.z = wrong.reduce((s, a) => s + W.wobble(t, a.t, 0.22), 0);
        pg.scale.setScalar(1 + 0.06 * W.hover('year:' + IDS[i]));
      });
      doorway.emissiveIntensity = 0.4 + 1.6 * W.dusk(t);
    };
  },

  sound(k, q, a) {
    if (!a.ok) k.play('buzz', a.t, { gain: 0.3, dur: 0.2 });
    k.play('swish', a.t, { gain: 0.4 });
    k.play('tock', a.t + 0.7, { gain: 0.5, f: 520 });
    k.play('tick', a.t + 0.75, { gain: 0.3 });
    const notes = { q1: ['A4', 'C5', 'E5'], q2: ['G4', 'D5', 'A5'], q3: ['C4', 'E4', 'G4'] }[q.id];
    notes.forEach((n, i) => k.tone(a.t + 0.8 + (q.id === 'q3' ? 0 : i * 0.08), { f: n, type: 'triangle', dur: 1.0, gain: 0.1, a: 0.004, verb: 0.3 }));
  },
});
