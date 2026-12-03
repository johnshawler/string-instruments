// Slide 9 "Strings are the orchestra’s biggest team" -- Biggest Team.
// Five rows of empty seats, one per string section, with a score board and a pie chart behind them. The players
// pop into their seats and the board flips to 60; the biggest section (1st violins) stands and cheers; the pie
// fills to just over half.
BELL.game({
  slide: 9,
  word: 'TEAM',
  title: 'Biggest Team',
  from: 'Strings are the orchestra’s biggest team',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'How many string players are in a typical large symphony orchestra?', options: [{ id: '16', label: '16' }, { id: '30', label: '30' }, { id: '60', label: '60' }, { id: '120', label: '120' }], answer: '60', explain: 'A typical large symphony orchestra has about 60 string players.' },
    { id: 'q2', kind: 'choose', prompt: 'Which section has the most players? Tap its row.', options: [{ id: 'v1', label: '1st violins' }, { id: 'v2', label: '2nd violins' }, { id: 'va', label: 'Violas' }, { id: 'vc', label: 'Cellos' }, { id: 'db', label: 'Double basses' }], answer: 'v1', pick: 'row', explain: 'The 1st violins are the biggest section: 16 players in a common setup.' },
    { id: 'q3', kind: 'choose', prompt: 'The strings are often more than … of all the musicians on stage.', options: [{ id: 'tenth', label: 'A tenth' }, { id: 'quarter', label: 'A quarter' }, { id: 'half', label: 'Half' }], answer: 'half', explain: 'The strings are often more than half of all the musicians on stage.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // the riser
    W.put(sg, W.loft(W.ring(3.7, 2.0, 0.3, 8), [...W.lip(0.04, 0.12), [0, 0, Math.PI / 2]]), [W.paint(PAL.wood), W.paint('#c08a5a')], [0.15, 0, 0.35]);
    const IDS = ['v1', 'v2', 'va', 'vc', 'db'], N = { v1: 16, v2: 14, va: 12, vc: 10, db: 8 }, NAMES = { v1: '1ST VIOLINS', v2: '2ND VIOLINS', va: 'VIOLAS', vc: 'CELLOS', db: 'DOUBLE BASSES' };
    const COL = { v1: PAL.mustard, v2: '#e6b860', va: PAL.violin, vc: '#8f4a1a', db: PAL.velvet }, RZ = (i) => -0.45 + i * 0.4, X0 = -0.55, DX = 0.13, Y = 0.12;
    const chairGeo = K.roundedBox(0.09, 0.05, 0.09, 0.02, 3), headGeo = new THREE.SphereGeometry(0.05, 12, 10), bodyGeo = new THREE.CylinderGeometry(0.035, 0.05, 0.1, 12);
    const rows = IDS.map((id, i) => {
      const g = W.group(sg, [0, Y, RZ(i)]), n = N[id];
      const chairs = new THREE.InstancedMesh(chairGeo, W.paint(PAL.dark), n), bodies = new THREE.InstancedMesh(bodyGeo, W.paint(COL[id]), n), heads = new THREE.InstancedMesh(headGeo, W.paint(PAL.skin), n);
      for (const m of [chairs, bodies, heads]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); }
      for (let j = 0; j < n; j++) K.place(chairs, j, [X0 + j * DX, 0.025, 0], null, 1);
      chairs.instanceMatrix.needsUpdate = true;
      const label = W.plaque(g, NAMES[id], 0.98, 0.24, [-1.25, 0.1, 0.02], { k: 0.6 }); label.rotation.x = -0.55;
      W.pickable(W.hitbox(g, 3.2, 0.45, 0.38, [0.0, 0.15, 0]), 'row:' + id);
      return { id, g, n, bodies, heads };
    });
    // the score board (back right) and the pie chart (back left)
    const board = W.group(sg, [1.45, 0, -0.95]);
    W.cyl(board, 0.03, 0.03, 0.8, PAL.slate, [-0.35, 0.4, 0]); W.cyl(board, 0.03, 0.03, 0.8, PAL.slate, [0.35, 0.4, 0]);
    const flip = W.group(board, [0, 1.05, 0]);
    W.plaque(flip, '?', 0.95, 0.5, [0, 0, 0], { bg: PAL.cream, fg: '#7d8996', k: 0.7 });
    const back = W.plaque(flip, '60', 0.95, 0.5, [0, 0, -0.07], { bg: PAL.accent, fg: '#fff6e6', k: 0.75 }); back.rotation.set(Math.PI, 0, 0);
    const pie = W.group(sg, [-1.5, 0, -0.95]);
    W.cyl(pie, 0.03, 0.03, 0.7, PAL.slate, [0, 0.35, -0.02]);
    const face = W.group(pie, [0, 1.05, 0]);
    W.put(face, new THREE.CylinderGeometry(0.42, 0.42, 0.05, 40), PAL.cream, [0, 0, 0], [Math.PI / 2, 0, 0]);
    const SL = 12, slices = Array.from({ length: SL }, (_, i) => { const m = W.put(face, new THREE.CircleGeometry(0.39, 8, Math.PI / 2 - (i + 1) * 2 * Math.PI / SL, 2 * Math.PI / SL), W.paint(PAL.accent), [0, 0, 0.03], null, false); m.visible = false; return m; });
    const halfTag = W.group(pie, [0, 0.45, 0.06]); W.plaque(halfTag, 'MORE THAN HALF', 0.95, 0.22, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.58 });
    const _c = new THREE.Color();

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      // q1: the players pop into their seats, front to back, and the board flips to 60
      const t1 = a1 ? a1.t + (a1.ok ? 0.1 : 0.5) : Infinity;
      rows.forEach((r, i) => {
        r.g.scale.setScalar(1 + 0.03 * W.hover('row:' + r.id));
        const wrong = a2 && !a2.ok && a2.value === r.id;
        r.g.rotation.z = wrong ? W.wobble(t, a2.t, 0.05) : 0;
        const cheer = a2 && r.id === 'v1' ? a2.t + (a2.ok ? 0.1 : 0.5) : Infinity;
        for (let j = 0; j < r.n; j++) {
          const tj = t1 + 0.05 * j + 0.12 * (IDS.length - 1 - i), s = t < tj ? 0 : K.spring(t - tj, 3, 0.5);
          const hop = t > cheer ? Math.abs(Math.sin((t - cheer) * 9 + j * 0.6)) * 0.07 * Math.exp(-(t - cheer) * 1.2) : 0;
          K.place(r.bodies, j, [X0 + j * DX, 0.1 + hop, 0], null, Math.max(1e-4, s));
          K.place(r.heads, j, [X0 + j * DX, 0.19 + hop, 0], null, Math.max(1e-4, s));
        }
        r.bodies.instanceMatrix.needsUpdate = true; r.heads.instanceMatrix.needsUpdate = true;
      });
      flip.rotation.x = a1 ? Math.PI * K.spring(t - t1 - 0.9, 2.0, 0.5) : 0;
      board.rotation.z = a1 && !a1.ok ? W.wobble(t, a1.t, 0.08) : 0;
      // q3: the pie fills to just over half (7 of 12 slices)
      const t3 = a3 ? a3.t + (a3.ok ? 0.1 : 0.5) : Infinity;
      slices.forEach((m, i) => { m.visible = i < 7 && t > t3 + i * 0.12; });
      face.rotation.z = a3 && !a3.ok ? W.wobble(t, a3.t, 0.12) : 0;
      const pop = a3 ? K.spring(t - t3 - 1.0, 2.2, 0.5) : 0; halfTag.visible = pop > 0.01; halfTag.scale.setScalar(Math.max(0.01, pop));
    };
  },

  sound(k, q, a) {
    const d = a.ok ? 0 : 0.4;
    if (!a.ok) { k.play('buzz', a.t, { gain: 0.3, dur: 0.2 }); k.play('tock', a.t, { gain: 0.3, f: 360 }); }
    if (q.id === 'q1') { for (let i = 0; i < 10; i++) k.play('pop', a.t + 0.1 + d + i * 0.1, { gain: 0.15, f: 500 + i * 30 }); k.play('swish', a.t + 1.0 + d, { gain: 0.35 }); k.play('tock', a.t + 1.25 + d, { gain: 0.4, f: 640 }); ['G3', 'D4', 'B4', 'G5'].forEach((n) => k.tone(a.t + 1.3 + d, { f: n, type: 'sawtooth', dur: 1.2, gain: 0.03, a: 0.1, hold: 0.7, filter: 'lowpass', f2: 1400, verb: 0.35 })); }
    if (q.id === 'q2') { k.play('sparkle', a.t + 0.1 + d, { gain: 0.6 }); k.noise(a.t + 0.15 + d, { dur: 1.0, color: 'pink', filter: 'bandpass', f: 1500, q: 0.6, gain: 0.08, a: 0.1 }); }
    if (q.id === 'q3') { for (let i = 0; i < 7; i++) k.play('tick', a.t + 0.1 + d + i * 0.12, { gain: 0.3 }); k.play('pop', a.t + 1.1 + d, { gain: 0.35 }); k.play('ding', a.t + 1.2 + d, { gain: 0.3, f: 'C7' }); }
  },
});
