// Slide 5 "Three ways to start the vibration" -- Three Doors.
// A concert hall with four stage doors: BOWED, PLUCKED, STRUCK and BLOWN (the decoy). A harpist and a piano wait out
// front; each always hops through its real door, and a wrong door rattles. A violinist shows pizzicato: she plucks,
// and a PIZZ. card pops up over her head.
BELL.game({
  slide: 5,
  word: 'PLAY IT',
  title: 'Three Doors',
  from: 'Three ways to start the vibration',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'How does the harp start its vibration? Tap its door.', item: { text: 'Harp', swatch: '#d9a441' }, options: [{ id: 'bowed', label: 'Bowed' }, { id: 'plucked', label: 'Plucked' }, { id: 'struck', label: 'Struck' }, { id: 'blown', label: 'Blown' }], answer: 'plucked', pick: 'door', explain: 'The harp is plucked: fingers pull the strings and let them go.' },
    { id: 'q2', kind: 'choose', prompt: 'How does the piano start its vibration? Tap its door.', item: { text: 'Piano', swatch: '#2b2224' }, options: [{ id: 'bowed', label: 'Bowed' }, { id: 'plucked', label: 'Plucked' }, { id: 'struck', label: 'Struck' }, { id: 'blown', label: 'Blown' }], answer: 'struck', pick: 'door', explain: 'The piano is struck: each key moves a felt hammer that hits the strings.' },
    { id: 'q3', kind: 'choose', prompt: 'Violinists pluck too! What do musicians call it? (Italian for “pinched”)', options: [{ id: 'pizz', label: 'Pizzicato' }, { id: 'allegro', label: 'Allegro' }, { id: 'forte', label: 'Forte' }, { id: 'legato', label: 'Legato' }], answer: 'pizz', explain: 'Pizzicato means “pinched”: string players plucking the strings with a finger.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // the hall and its four doors
    W.plinth(sg, 3.75, 1.4, [0, 0, -0.72]);
    W.box(sg, 3.5, 1.1, 1.05, PAL.cream, [0, 0.65, -0.72], 0.08);
    W.box(sg, 3.62, 0.12, 1.16, PAL.velvet, [0, 1.25, -0.72], 0.04);
    W.box(sg, 1.4, 0.32, 0.8, PAL.velvet, [0, 1.42, -0.85], 0.06);
    const front = -0.19, IDS = ['bowed', 'plucked', 'struck', 'blown'], DX = (i) => -1.29 + i * 0.86;
    const doors = IDS.map((id, i) => {
      const x = DX(i), g = W.group(sg, [x, 0, front]);
      const glow = W.lampPaint(PAL.dark, '#ffca7a'); W.decal(g, 0.46, 0.68, 0.05, glow, [0, 0.42, 0.012]);
      const leaf = W.group(g, [-0.23, 0.42, 0.03]); W.box(leaf, 0.46, 0.68, 0.05, PAL.velvet, [0.23, 0, 0], 0.03); W.put(leaf, new THREE.SphereGeometry(0.028, 10, 8), PAL.gold, [0.4, 0, 0.03]);
      const card = W.group(g, [0, 0.95, 0.04]); W.plaque(card, id.toUpperCase(), 0.78, 0.22, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.6 });
      W.pickable(W.hitbox(g, 0.8, 1.15, 0.5, [0, 0.55, 0.2]), 'door:' + id);
      return { id, g, leaf, glow, card };
    });
    // the harpist with her harp
    const harp = W.group(sg, [-1.25, 0, 1.0]);
    W.put(harp, W.prism([[-0.05, 0], [0.1, 0], [0.32, 0.9], [-0.12, 0.98], [-0.18, 0.86]], [0.04, 0.04, 0.08, 0.06, 0.04], 0.06, 0.02), PAL.gold, [0.12, 0, 0]);
    for (let i = 0; i < 6; i++) W.cyl(harp, 0.006, 0.006, 0.22 + i * 0.11, '#fff6e6', [0.12 + 0.02 + i * 0.045, 0.12 + (0.22 + i * 0.11) / 2, 0], null, 6);
    const harpist = W.peg(harp, PAL.velvet, 'bob', 0.95); harpist.position.set(-0.28, 0, 0.05);
    // the piano (it walks on its own)
    const piano = W.group(sg, [0.35, 0, 1.0]), pianoBody = W.group(piano);
    W.box(pianoBody, 0.78, 0.66, 0.34, PAL.ebony, [0, 0.4, 0], 0.05);
    W.box(pianoBody, 0.7, 0.05, 0.16, '#f6f1e6', [0, 0.46, 0.22], 0.015);
    for (let i = 0; i < 5; i++) W.box(pianoBody, 0.04, 0.03, 0.09, PAL.dark, [-0.24 + i * 0.12, 0.49, 0.2], 0.01);
    for (const x of [-0.33, 0.33]) W.box(pianoBody, 0.06, 0.08, 0.3, PAL.ebony, [x, 0.04, 0.05], 0.02);
    // the violinist
    const fiddler = W.group(sg, [2.05, 0, 1.15]), player = W.peg(fiddler, PAL.slate, 'hair', 0.95);
    const fiddle = W.group(fiddler, [0.12, 0.5, 0.12], 0.4); W.put(fiddle, new THREE.SphereGeometry(1, 16, 12), PAL.violin, [0, 0, 0]).scale.set(0.08, 0.12, 0.035); W.box(fiddle, 0.025, 0.2, 0.02, PAL.dark, [0, 0.16, 0.01], 0.008);
    const finger = W.put(fiddler, new THREE.SphereGeometry(0.035, 10, 8), PAL.skin, [0.2, 0.47, 0.18]);
    const pizz = W.group(sg, [2.05, 1.05, 1.15]); W.plaque(pizz, 'PIZZ.', 0.6, 0.26, [0, 0, 0], { bg: PAL.accent, fg: '#fff6e6', k: 0.62 });

    const who = { q1: { g: harp, home: [-1.25, 1.0] }, q2: { g: piano, home: [0.35, 1.0] } };
    const Q = this.questions;
    return (t, A) => {
      const open = IDS.map(() => 0);
      ['q1', 'q2'].forEach((qid) => {
        const a = A(qid), w = who[qid], q = Q.find((x) => x.id === qid), i = IDS.indexOf(q.answer);
        w.g.visible = true; w.g.scale.setScalar(1); w.g.rotation.set(0, 0, 0);
        if (!a || t < a.t) { w.g.position.set(w.home[0], 0.02 * W.active(qid) * Math.abs(Math.sin(t * 4)), w.home[1]); return; }
        const t0 = a.t + 0.25, mid = [(w.home[0] + DX(i)) / 2, 0.45], at = [DX(i), front + 0.25];
        const h = t < t0 + 0.4 ? W.hop(t, t0, 0.4, w.home, mid, 0.35) : W.hop(t, t0 + 0.4, 0.4, mid, at, 0.3);
        const into = K.seg(t, t0 + 0.85, t0 + 1.25);
        w.g.position.set(h[0], h[1], h[2] - into * 0.35); w.g.scale.setScalar(Math.max(0.001, 1 - into)); w.g.visible = into < 1;
        open[i] = Math.max(open[i], W.bump(t, t0 + 0.5, 1.0));
      });
      doors.forEach((d, i) => {
        d.g.scale.setScalar(1 + 0.05 * W.hover('door:' + d.id));
        let wob = 0; ['q1', 'q2'].forEach((qid) => { const a = A(qid); if (a && !a.ok && a.value === d.id) wob += W.wobble(t, a.t, 0.12); });
        d.card.rotation.z = wob * 2; d.leaf.rotation.y = 1.6 * open[i] + Math.abs(wob) * 0.6;
        d.glow.emissiveIntensity = 1.5 * open[i] + 0.8 * W.dusk(t);
      });
      // q3: the violinist plucks and the PIZZ. card pops up
      const a3 = A('q3');
      let pl = 0; if (a3) for (let j = 0; j < 3; j++) pl = Math.max(pl, W.bump(t, a3.t + 0.3 + j * 0.3, 0.18));
      finger.position.set(0.2 - 0.06 * pl, 0.47 + 0.03 * pl, 0.18);
      player.position.y = 0.03 * pl; fiddler.rotation.z = a3 && !a3.ok ? W.wobble(t, a3.t, 0.15) : 0;
      const pop = a3 ? K.spring(t - a3.t - 1.2, 2.2, 0.5) : 0; pizz.visible = pop > 0.01; pizz.scale.setScalar(Math.max(0.01, pop));
    };
  },

  sound(k, q, a) {
    const pluck = (t, f, g = 0.18) => k.tone(t, { f, type: 'triangle', dur: 1.0, gain: g, a: 0.003, verb: 0.3 });
    if (q.id !== 'q3') {
      if (!a.ok) { k.play('buzz', a.t, { gain: 0.3, dur: 0.2 }); k.play('tock', a.t, { gain: 0.3, f: 360 }); }
      const t0 = a.t + 0.25; k.play('jump', t0, { gain: 0.2 }); k.play('tock', t0 + 0.4, { gain: 0.3, f: 520 }); k.play('tock', t0 + 0.8, { gain: 0.3, f: 600 });
      k.play('click', t0 + 0.55, { gain: 0.35 });
      if (q.id === 'q1') ['C5', 'E5', 'G5', 'C6', 'E6'].forEach((n, i) => pluck(t0 + 0.9 + i * 0.06, n, 0.1));
      else { k.play('thud', t0 + 0.9, { gain: 0.25, f: 140 }); ['C4', 'E4', 'G4'].forEach((n) => k.tone(t0 + 0.95, { f: n, type: 'triangle', dur: 1.2, gain: 0.08, a: 0.004, verb: 0.3 })); }
    } else {
      if (!a.ok) k.play('buzz', a.t, { gain: 0.3, dur: 0.2 });
      ['G4', 'D5', 'A5'].forEach((n, i) => pluck(a.t + 0.3 + i * 0.3, n, 0.2));
      k.play('pop', a.t + 1.2, { gain: 0.35 }); k.play('ding', a.t + 1.3, { gain: 0.25, f: 'A6' });
    }
  },
});
