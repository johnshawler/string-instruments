// Slide 4 "Shorter, tighter, thinner = higher" -- The Pitch Lab.
// A little conservatory with a pitch tower, a long one-string monochord and four statues on plinths. The rule sends
// the note marker up the tower to HIGH; the monochord's bridge always slides to the middle (half the length, one
// octave up) and the halves ring; the statue of the thinker the slide credits gets its laurel wreath.
BELL.game({
  slide: 4,
  word: 'PITCH',
  title: 'The Pitch Lab',
  from: 'Shorter, tighter, thinner = higher',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Finish the rule: shorter, tighter, thinner = …', options: [{ id: 'higher', label: 'Higher' }, { id: 'lower', label: 'Lower' }, { id: 'louder', label: 'Louder' }, { id: 'softer', label: 'Softer' }], answer: 'higher', explain: 'Shorter, tighter, thinner strings vibrate faster, so they sound higher.' },
    { id: 'q2', kind: 'choose', prompt: 'Cut a string’s vibrating length exactly in half. The note sounds…', options: [{ id: 'up', label: 'One octave higher' }, { id: 'down', label: 'One octave lower' }, { id: 'same', label: 'Exactly the same' }, { id: 'loud', label: 'Twice as loud' }], answer: 'up', explain: 'Half the length = one octave higher.' },
    { id: 'q3', kind: 'choose', prompt: 'Who is credited with discovering this link between string length and pitch? Tap the statue.', options: [{ id: 'pyth', label: 'Pythagoras' }, { id: 'strad', label: 'Stradivari' }, { id: 'crist', label: 'Cristofori' }, { id: 'amati', label: 'Amati' }], answer: 'pyth', pick: 'bust', explain: 'The ancient Greek thinker Pythagoras, about 2,500 years ago.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // the conservatory: a porch of columns under a pediment
    W.plinth(sg, 3.0, 1.45, [0, 0, -0.7]);
    W.box(sg, 2.5, 0.9, 0.85, PAL.cream, [0, 0.57, -0.85], 0.08);
    W.box(sg, 2.8, 0.08, 1.25, PAL.stone[1], [0, 1.06, -0.7], 0.03);
    W.put(sg, W.gable(2.85, 0.48, 1.25), PAL.cream, [0, 1.1, -0.7]);
    for (const x of [-1.15, -0.4, 0.4, 1.15]) W.cyl(sg, 0.07, 0.08, 0.92, '#f4efe4', [x, 0.58, -0.17], null, 16);
    const wins = [W.windowPane(sg, 0.36, 0.42, [-0.78, 0.6, -0.42]), W.windowPane(sg, 0.36, 0.42, [0, 0.6, -0.42]), W.windowPane(sg, 0.36, 0.42, [0.78, 0.6, -0.42])];

    // the pitch tower: a note marker that climbs from LOW to HIGH
    const TX = -2.05, TZ = 0.75;
    W.cyl(sg, 0.22, 0.25, 0.06, PAL.slate, [TX, 0.03, TZ], null, 24); W.box(sg, 0.12, 1.3, 0.08, PAL.cream, [TX, 0.7, TZ], 0.03);
    W.plaque(sg, 'HIGH', 0.5, 0.22, [TX, 1.42, TZ + 0.06], { bg: PAL.mustard, fg: PAL.dark, k: 0.62 });
    W.plaque(sg, 'LOW', 0.5, 0.22, [TX, 0.2, TZ + 0.06], { bg: PAL.cream, fg: PAL.dark, k: 0.62 });
    const marker = W.group(sg, [TX + 0.2, 0.4, TZ + 0.05]);
    W.put(marker, new THREE.SphereGeometry(0.1, 16, 12), PAL.dark).scale.set(1.25, 0.95, 0.8); W.cyl(marker, 0.014, 0.014, 0.32, PAL.dark, [0.1, 0.16, 0]);

    // the monochord: one long string, two fixed bridges and a gold bridge that slides
    const MX = 0.6, MZ = 0.25, MY = 0.42, LEN = 1.8;
    const mono = W.group(sg, [MX, 0, MZ]);
    W.box(mono, 2.05, 0.2, 0.42, PAL.violin, [0, MY - 0.1, 0], 0.06);
    for (const x of [-0.8, 0.8]) W.box(mono, 0.1, MY - 0.2, 0.3, '#a87d50', [x, (MY - 0.2) / 2, 0], 0.02);
    W.put(mono, new THREE.CircleGeometry(0.08, 24), PAL.dark, [0.45, MY + 0.002, -0.06], [-Math.PI / 2, 0, 0], false);
    for (const x of [-LEN / 2, LEN / 2]) W.box(mono, 0.05, 0.08, 0.2, PAL.cream, [x, MY + 0.04, 0], 0.015);
    const bridge = W.group(mono, [-0.55, MY, 0]); W.put(bridge, W.prism([[-0.07, 0], [0.07, 0], [0, 0.11]], [0.02, 0.02, 0.03], 0.22, 0.02), PAL.gold);
    const left = W.group(mono, [0, MY + 0.09, 0]), right = W.group(mono, [0, MY + 0.09, 0]);
    const segL = W.cyl(left, 0.01, 0.01, 1, PAL.chrome, [0, 0, 0], [0, 0, Math.PI / 2], 8), segR = W.cyl(right, 0.01, 0.01, 1, PAL.chrome, [0, 0, 0], [0, 0, Math.PI / 2], 8);
    const half = W.group(sg, [MX, 1.0, MZ]); W.plaque(half, '½', 0.36, 0.36, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.75 });

    // four statues on plinths
    const IDS = ['pyth', 'strad', 'crist', 'amati'], NAMES = { pyth: 'PYTHAGORAS', strad: 'STRADIVARI', crist: 'CRISTOFORI', amati: 'AMATI' }, SX = (i) => -0.95 + i * 1.05, SZ = 1.1;
    const busts = IDS.map((id, i) => {
      const g = W.group(sg, [SX(i), 0, SZ]), inner = W.group(g);
      W.box(inner, 0.42, 0.42, 0.36, PAL.stone[1], [0, 0.21, 0], 0.04);
      W.put(inner, new THREE.CylinderGeometry(0.1, 0.15, 0.16, 16), '#e9e4da', [0, 0.5, 0]);
      W.put(inner, new THREE.SphereGeometry(0.14, 18, 14), '#efeae0', [0, 0.68, 0]);
      if (id === 'pyth') W.put(inner, new THREE.SphereGeometry(0.1, 14, 10), '#e2dccf', [0, 0.6, 0.07]).scale.set(1, 1.1, 0.7);   // a beard
      W.plaque(g, NAMES[id], 0.98, 0.24, [0, 0.21, 0.2], { k: 0.6 });
      const wreath = W.put(g, new THREE.TorusGeometry(0.15, 0.035, 8, 24), PAL.leaf[0], [0, 0.78, 0], [Math.PI / 2, 0, 0]); wreath.visible = false;
      W.pickable(W.hitbox(g, 0.9, 1.0, 0.7, [0, 0.45, 0.05]), 'bust:' + id);
      return { id, g, inner, wreath };
    });

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      // q1: the marker climbs to HIGH
      const up = a1 ? K.seg(t, a1.t + 0.3, a1.t + 1.4, K.ease.inOut) : 0;
      marker.position.y = 0.4 + 0.92 * up + (a1 ? W.wobble(t, a1.t + 1.4, 0.06) : 0);
      marker.rotation.x = a1 && !a1.ok ? W.wobble(t, a1.t, 0.4) : 0;
      marker.rotation.z = 0.2 * Math.sin(Math.PI * up);
      // q2: the bridge slides to the middle; the string's two halves ring
      const slide = a2 ? K.seg(t, a2.t + 0.2, a2.t + 1.0, K.ease.inOut) : 0, bx = -0.55 + 0.55 * slide;
      bridge.position.x = bx;
      const xl = -LEN / 2, xr = LEN / 2;
      segL.scale.set(1, bx - xl, 1); left.position.x = (xl + bx) / 2; segR.scale.set(1, xr - bx, 1); right.position.x = (bx + xr) / 2;
      const ring = a2 ? Math.exp(-Math.max(0, t - a2.t - 1.05) * 2.2) * (t > a2.t + 1.05 ? 1 : 0) : 0;
      left.scale.set(1, 1 + 2.2 * ring * Math.abs(Math.sin(t * 70)), 1 + 2.2 * ring * Math.abs(Math.cos(t * 64)));
      right.scale.set(1, 1 + 2.2 * ring * Math.abs(Math.sin(t * 72)), 1 + 2.2 * ring * Math.abs(Math.cos(t * 66)));
      const pop = a2 ? K.spring(t - a2.t - 1.0, 2.2, 0.5) : 0; half.visible = pop > 0.01; half.scale.setScalar(Math.max(0.01, pop));
      // q3: the right statue gets its wreath; a wrong one wobbles
      busts.forEach((b) => {
        b.g.scale.setScalar(1 + 0.06 * W.hover('bust:' + b.id));
        b.inner.rotation.z = a3 && !a3.ok && a3.value === b.id ? W.wobble(t, a3.t, 0.18) : 0;
        const t0 = a3 ? a3.t + (a3.ok ? 0.2 : 0.8) : Infinity;
        b.wreath.visible = b.id === 'pyth' && t > t0;
        if (b.wreath.visible) { const h = W.hop(t, t0, 0.6, [-0.6, 0.4], [0, 0], 0.9); b.wreath.position.set(h[0], 0.78 + h[1], h[2]); }
        b.inner.position.y = b.id === 'pyth' && t > t0 + 0.6 ? Math.exp(-(t - t0 - 0.6) * 6) * Math.abs(Math.sin((t - t0 - 0.6) * 14)) * 0.06 : 0;
      });
      const dusk = W.dusk(t); wins.forEach((m) => { m.emissiveIntensity = 0.5 + 2.2 * dusk; });
    };
  },

  sound(k, q, a) {
    if (q.id === 'q1') { if (!a.ok) k.play('buzz', a.t, { gain: 0.3, dur: 0.2 }); ['C5', 'E5', 'G5', 'C6'].forEach((n, i) => k.tone(a.t + 0.35 + i * 0.25, { f: n, type: 'triangle', dur: 0.5, gain: 0.12, a: 0.005, verb: 0.25 })); k.play('ding', a.t + 1.4, { gain: 0.3, f: 'C7' }); }
    if (q.id === 'q2') {
      k.noise(a.t + 0.2, { dur: 0.8, filter: 'bandpass', f: 900, q: 2, gain: 0.08, a: 0.1 });
      k.tone(a.t + 0.05, { f: 'G3', type: 'triangle', dur: 0.9, gain: 0.16, a: 0.004, verb: 0.3 });
      k.tone(a.t + 1.05, { f: 'G4', type: 'triangle', dur: 1.4, gain: 0.18, a: 0.004, verb: 0.3 });
      k.play('pop', a.t + 1.0, { gain: 0.3 });
    }
    if (q.id === 'q3') { if (!a.ok) { k.play('buzz', a.t, { gain: 0.3, dur: 0.2 }); k.play('tock', a.t + 0.05, { gain: 0.3, f: 380 }); } const t0 = a.t + (a.ok ? 0.2 : 0.8); k.play('swish', t0, { gain: 0.3 }); k.play('tock', t0 + 0.6, { gain: 0.35, f: 700 }); k.play('sparkle', t0 + 0.65, { gain: 0.6 }); }
  },
});
