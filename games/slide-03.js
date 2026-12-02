// Slide 3 "Every string instrument has the 3 S’s" -- The Instrument Workshop.
// A luthier's cottage with a workbench in front: a neck and a stretched string wait for their sound box. The right
// sound box always lands under the string (a wrong part flies in first and topples off), the tools that can START a
// string hop onto the bench, and the shop sign flips to show the scientists' name for the family.
BELL.game({
  slide: 3,
  word: 'THE 3 S’S',
  title: 'The Instrument Workshop',
  from: 'Every string instrument has the 3 S’s',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Every string instrument needs a String, a Start and a… ?', options: [{ id: 'box', label: 'A sound box' }, { id: 'drum', label: 'A drumhead' }, { id: 'bell', label: 'A brass bell' }, { id: 'reed', label: 'A reed' }], answer: 'box', explain: 'The third S is the Sound box: a hollow body that makes the sound louder.' },
    { id: 'q2', kind: 'pick', count: 3, prompt: 'Pick the 3 things that can START a string vibrating.', options: [
      { id: 'bow', label: 'A bow' }, { id: 'whistle', label: 'A whistle' }, { id: 'pick', label: 'A pick' },
      { id: 'fan', label: 'A fan' }, { id: 'hammer', label: 'A hammer' }, { id: 'mouth', label: 'A mouthpiece' }],
      answer: ['bow', 'pick', 'hammer'], pick: 'tool', explain: 'A bow, a finger, a pick or a hammer can start a string vibrating.' },
    { id: 'q3', kind: 'choose', prompt: 'Scientists call string instruments… (from the Greek words for “string” and “sound”)', options: [{ id: 'chord', label: 'Chordophones' }, { id: 'aero', label: 'Aerophones' }, { id: 'membrano', label: 'Membranophones' }, { id: 'idio', label: 'Idiophones' }], answer: 'chord', explain: 'Scientists call string instruments chordophones.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // the cottage
    W.plinth(sg, 2.9, 1.4, [0, 0, -0.65]);
    W.box(sg, 2.6, 0.95, 1.1, PAL.cream, [0, 0.6, -0.65], 0.08);
    W.put(sg, W.gable(2.95, 0.62, 1.35), PAL.brick, [0, 1.06, -0.65]);
    const front = -0.09;
    const doorway = W.lampPaint(PAL.dark, '#ffca7a'); W.decal(sg, 0.46, 0.66, 0.05, doorway, [0, 0.45, front + 0.012]);
    const door = W.group(sg, [-0.23, 0.45, front + 0.03]); W.box(door, 0.46, 0.66, 0.05, PAL.wood, [0.23, 0, 0], 0.025); W.put(door, new THREE.SphereGeometry(0.03, 10, 8), PAL.gold, [0.4, 0, 0.03]);
    const wins = [W.windowPane(sg, 0.48, 0.36, [-0.85, 0.66, front]), W.windowPane(sg, 0.48, 0.36, [0.85, 0.66, front])];
    W.cyl(sg, 0.12, 0.14, 0.7, PAL.stone[2], [0.95, 1.4, -0.95]); W.cyl(sg, 0.15, 0.15, 0.06, PAL.cream, [0.95, 1.76, -0.95]);
    W.chimney([0.95, 1.82, -0.95], { size: 0.2, rise: 1.0, drift: 0.25 });
    // the shop sign over the door: a blank board that flips to the answer
    const signA = W.group(sg, [0, 1.06, front + 0.06]), signFlip = W.group(signA);
    W.plaque(signFlip, '? ? ?', 1.5, 0.28, [0, 0, 0], { bg: PAL.cream, fg: '#7d8996', k: 0.62 });
    const signB = W.plaque(signFlip, 'CHORDOPHONES', 1.5, 0.28, [0, 0, -0.07], { bg: PAL.accent, fg: '#fff6e6', k: 0.6 });
    signB.rotation.set(Math.PI, 0, 0);     // upside down at the back: it reads right once the sign flips over

    // the workbench and the instrument on it: a neck and a string, waiting for a sound box
    const BX = 0.55, BZ = 0.3, TOP = 0.56;
    const bench = W.group(sg, [BX, 0, BZ]);
    W.box(bench, 1.9, 0.08, 0.56, PAL.kraft, [0, TOP - 0.04, 0], 0.03);
    for (const x of [-0.85, 0.85]) for (const z of [-0.22, 0.22]) W.box(bench, 0.07, TOP - 0.08, 0.07, '#a87d50', [x, (TOP - 0.08) / 2, z], 0.02);
    W.box(bench, 1.3, 0.05, 0.12, PAL.wood, [-0.25, TOP + 0.12, 0], 0.02);          // the neck, resting on a block
    W.box(bench, 0.12, 0.12, 0.14, '#a87d50', [-0.8, TOP + 0.05, 0], 0.02);
    W.box(bench, 0.16, 0.05, 0.16, PAL.dark, [-0.92, TOP + 0.13, 0], 0.02);          // the peg head
    const string = W.group(bench, [0.05, TOP + 0.16, 0]);
    W.cyl(string, 0.011, 0.011, 1.85, PAL.chrome, [0, 0, 0], [0, 0, Math.PI / 2], 8);
    const slot = [BX + 0.55, TOP, BZ];
    const soundbox = W.group(sg);
    W.box(soundbox, 0.62, 0.22, 0.42, PAL.violin, [0, 0.11, 0], 0.08);
    W.put(soundbox, new THREE.CircleGeometry(0.07, 24), PAL.dark, [0, 0.222, 0], [-Math.PI / 2, 0, 0], false);
    const holeRing = W.put(soundbox, new THREE.RingGeometry(0.07, 0.085, 24), PAL.gold, [0, 0.223, 0], [-Math.PI / 2, 0, 0], false);
    // the wrong parts that can fly in
    const wrongs = {
      drum: (() => { const g = W.group(sg); W.cyl(g, 0.2, 0.2, 0.16, PAL.cream, [0, 0.08, 0]); W.put(g, new THREE.TorusGeometry(0.2, 0.025, 8, 24), PAL.velvet, [0, 0.16, 0], [Math.PI / 2, 0, 0]); return g; })(),
      bell: (() => { const g = W.group(sg); W.put(g, new THREE.CylinderGeometry(0.04, 0.22, 0.3, 24, 1, true), new THREE.MeshStandardMaterial({ color: PAL.gold, roughness: 0.4, side: THREE.DoubleSide }), [0, 0.15, 0]); return g; })(),
      reed: (() => { const g = W.group(sg); W.box(g, 0.08, 0.02, 0.4, '#e8cf8a', [0, 0.02, 0], 0.01); W.box(g, 0.1, 0.04, 0.1, PAL.gold, [0, 0.03, 0.12], 0.01); return g; })(),
    };
    Object.values(wrongs).forEach((g) => { g.visible = false; });

    // the six tools on little stands along the front
    const IDS = ['bow', 'whistle', 'pick', 'fan', 'hammer', 'mouth'], TX = (i) => -1.9 + i * 0.76, TZ = 1.05;
    const tools = IDS.map((id, i) => {
      const g = W.group(sg, [TX(i), 0, TZ]), inner = W.group(g);
      W.cyl(sg, 0.24, 0.26, 0.06, PAL.slate, [TX(i), 0.03, TZ], null, 24);      // the stand stays put
      if (id === 'bow') { W.box(inner, 0.62, 0.035, 0.035, PAL.wood, [0, 0.24, 0], 0.012); W.box(inner, 0.56, 0.012, 0.03, '#f4f1ea', [0, 0.2, 0], 0.005); W.box(inner, 0.07, 0.07, 0.05, PAL.dark, [-0.27, 0.21, 0], 0.015); }
      if (id === 'pick') W.put(inner, W.prism([[-0.13, 0.1], [0.13, 0.1], [0, -0.13]], [0.06, 0.06, 0.05], 0.04, 0.012), PAL.sky, [0, 0.26, 0]);
      if (id === 'hammer') { W.box(inner, 0.04, 0.36, 0.04, PAL.wood, [0, 0.22, 0], 0.012); W.box(inner, 0.2, 0.12, 0.1, '#eadfca', [0, 0.42, 0], 0.05); }
      if (id === 'whistle') { W.box(inner, 0.26, 0.12, 0.12, PAL.chrome, [0.04, 0.18, 0], 0.04); W.cyl(inner, 0.08, 0.08, 0.12, PAL.chrome, [0.12, 0.18, 0], [Math.PI / 2, 0, 0]); }
      if (id === 'fan') { W.put(inner, new THREE.CircleGeometry(0.26, 24, 0, Math.PI), new THREE.MeshStandardMaterial({ color: PAL.rose, roughness: 0.8, side: THREE.DoubleSide }), [0, 0.12, 0]); W.cyl(inner, 0.02, 0.02, 0.14, PAL.wood, [0, 0.08, 0]); }
      if (id === 'mouth') { W.put(inner, new THREE.CylinderGeometry(0.03, 0.1, 0.12, 20, 1, true), new THREE.MeshStandardMaterial({ color: PAL.gold, roughness: 0.4, side: THREE.DoubleSide }), [0, 0.3, 0]); W.cyl(inner, 0.03, 0.03, 0.22, PAL.gold, [0, 0.14, 0]); }
      W.pickable(W.hitbox(g, 0.66, 0.8, 0.66, [0, 0.35, 0]), 'tool:' + id);
      return { id, g, inner, home: [TX(i), TZ] };
    });
    const RIGHT = this.questions[1].answer;
    const BENCH = { bow: [BX - 0.6, BZ + 0.15], pick: [BX - 0.2, BZ + 0.17], hammer: [BX + 0.15, BZ + 0.17] };
    const DOOR = [0, 0.3, 0.1];

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q2') || [];
      // q1: the sound box (after a wrong part, if one was chosen)
      let vib = 0, open = 0;
      Object.entries(wrongs).forEach(([id, g]) => {
        g.visible = false; if (!a1 || a1.value !== id || t < a1.t) return;
        const u = t - a1.t; if (u > 1.1) return;
        g.visible = true; const h = W.hop(t, a1.t, 0.5, [DOOR[0], DOOR[2]], [slot[0], slot[2]], 0.7), fall = K.seg(t, a1.t + 0.75, a1.t + 1.05);
        g.position.set(h[0] + fall * 0.5, slot[1] + h[1] - fall * 0.6, h[2] + fall * 0.4); g.rotation.set(fall * 1.6, 0, W.wobble(t, a1.t + 0.5, 0.35));
        open = Math.max(open, W.bump(t, a1.t - 0.1, 0.5));
      });
      if (a1 && t >= a1.t) {
        const t0 = a1.t + (a1.ok ? 0 : 1.05), h = t < t0 ? null : W.hop(t, t0, 0.6, [DOOR[0], DOOR[2]], [slot[0], slot[2]], 0.6);
        soundbox.visible = !!h; if (h) soundbox.position.set(h[0], slot[1] + h[1] + h[3], h[2]);
        open = Math.max(open, W.bump(t, t0 - 0.1, 0.55));
        const v = t - t0 - 0.65; if (v > 0) vib = Math.max(vib, Math.exp(-v * 2.5));
        holeRing.material = W.paint(PAL.gold, 0.4);
      } else soundbox.visible = false;
      // q2: the tools
      tools.forEach((tl, i) => {
        tl.inner.rotation.set(0, 0, 0); tl.g.scale.setScalar(1 + 0.08 * W.hover('tool:' + tl.id));
        const chosen = a2 ? a2.value.includes(tl.id) : draft.includes(tl.id), belongs = RIGHT.includes(tl.id);
        if (!a2 || t < a2.t) { tl.g.position.set(tl.home[0], 0.06 + (chosen ? 0.12 + 0.03 * Math.sin(t * 5 + i) : 0), tl.home[1]); return; }
        const t0 = a2.t + (chosen ? 0 : 1.6) + i * 0.22;
        if (belongs) {
          const to = BENCH[tl.id], h = t < t0 ? [tl.home[0], 0.06 + (chosen ? 0.12 : 0), tl.home[1], 0] : W.hop(t, t0, 0.55, tl.home, to, 0.8);
          const up = t < t0 ? 0 : K.seg(t, t0, t0 + 0.55);
          tl.g.position.set(h[0], h[1] + up * (TOP - 0.05), h[2]);
          if (t > t0 + 0.6) vib = Math.max(vib, Math.exp(-(t - t0 - 0.6) * 3) * 0.8);
        } else if (chosen) {
          const h = W.hop(t, t0, 0.32, tl.home, tl.home, 0.3), fall = K.seg(t, t0 + 0.34, t0 + 0.6, K.ease.outBounce);
          tl.g.position.set(tl.home[0], 0.06 + h[1], tl.home[1]); tl.inner.rotation.x = fall * 1.2; tl.inner.rotation.z = W.wobble(t, t0 + 0.6, 0.25);
        } else tl.g.position.set(tl.home[0], 0.06, tl.home[1]);
      });
      string.scale.set(1, 1 + 2.5 * vib * Math.abs(Math.sin(t * 60)), 1 + 2.5 * vib * Math.abs(Math.cos(t * 55)));
      door.rotation.y = 1.6 * open; doorway.emissiveIntensity = 1.2 * open;
      // q3: the sign flips to the family's science name
      signFlip.rotation.x = a3 ? Math.PI * K.spring(t - a3.t - (a3.ok ? 0.3 : 0.7), 2.0, 0.5) : 0;
      signA.rotation.z = a3 && !a3.ok ? W.wobble(t, a3.t, 0.12) : 0;
      const dusk = W.dusk(t); wins.forEach((m) => { m.emissiveIntensity = 0.5 + 2.2 * dusk; });
    };
  },

  sound(k, q, a) {
    const pluck = (t, f, g = 0.2) => { k.tone(t, { f, type: 'triangle', dur: 1.4, gain: g, a: 0.003, verb: 0.3 }); k.tone(t, { f: k.hz(f) * 2, type: 'sine', dur: 0.6, gain: g * 0.3, a: 0.003 }); };
    if (q.id === 'q1') {
      const t0 = a.t + (a.ok ? 0 : 1.05);
      if (!a.ok) { k.play('whoosh', a.t, { gain: 0.3, dur: 0.4 }); k.play('tock', a.t + 0.5, { gain: 0.4, f: 420 }); k.play('buzz', a.t + 0.55, { gain: 0.3, dur: 0.2 }); k.play('thud', a.t + 1.0, { gain: 0.35, f: 150 }); }
      k.play('whoosh', t0, { gain: 0.3, dur: 0.5 }); k.play('tock', t0 + 0.6, { gain: 0.5, f: 300 }); pluck(t0 + 0.7, 'G3', 0.22);
    }
    if (q.id === 'q2') {
      const ids = ['bow', 'whistle', 'pick', 'fan', 'hammer', 'mouth'], notes = { bow: 'D4', pick: 'G4', hammer: 'B4' };
      ids.forEach((id, i) => {
        const chosen = a.value.includes(id), belongs = q.answer.includes(id), t0 = a.t + (chosen ? 0 : 1.6) + i * 0.22;
        if (belongs) {
          k.play('swish', t0, { gain: 0.25 }); k.play('tock', t0 + 0.55, { gain: 0.35, f: 560 });
          if (id === 'bow') k.tone(t0 + 0.6, { f: notes.bow, type: 'sawtooth', dur: 1.0, gain: 0.05, a: 0.15, hold: 0.6, filter: 'lowpass', f2: 1400, verb: 0.3 });
          else if (id === 'hammer') { k.play('tock', t0 + 0.6, { gain: 0.3, f: 900 }); pluck(t0 + 0.6, notes.hammer, 0.16); }
          else pluck(t0 + 0.6, notes[id], 0.18);
        } else if (chosen) { k.play('jump', t0, { gain: 0.25 }); k.play('thud', t0 + 0.45, { gain: 0.35, f: 160 }); k.play('buzz', t0 + 0.5, { gain: 0.25, dur: 0.18 }); }
      });
    }
    if (q.id === 'q3') { const d = a.ok ? 0 : 0.4; if (!a.ok) { k.play('buzz', a.t, { gain: 0.3, dur: 0.2 }); k.play('tock', a.t, { gain: 0.3, f: 380 }); } k.play('swish', a.t + 0.3 + d, { gain: 0.4 }); k.play('tock', a.t + 0.55 + d, { gain: 0.4, f: 640 }); k.play('ding', a.t + 0.8 + d, { gain: 0.35, f: 'G6' }); }
  },
});
