// Slide 7 "Cremona, Italy: the violin’s hometown" -- Cremona Workshops.
// A little Italian street with three violin shops. The right maker's shop lights up and sends an old violin to the
// display stand, where a 1500s card pops up; the shelf of Stradivari violins gets its ≈ 650 card; and at the little
// auction the gavel bangs and the price board flips to $15.9M.
BELL.game({
  slide: 7,
  word: 'CREMONA',
  title: 'Cremona Workshops',
  from: 'Cremona, Italy: the violin’s hometown',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Whose workshop in Cremona made some of the oldest violins that still exist? Tap the shop.', options: [{ id: 'amati', label: 'Andrea Amati' }, { id: 'strad', label: 'Antonio Stradivari' }, { id: 'crist', label: 'Bartolomeo Cristofori' }], answer: 'amati', pick: 'shop', explain: 'In the 1500s, Andrea Amati’s workshop in Cremona made some of the oldest violins that still exist.' },
    { id: 'q2', kind: 'choose', prompt: 'About how many instruments made by Antonio Stradivari survive?', options: [{ id: '65', label: 'About 65' }, { id: '650', label: 'About 650' }, { id: '6500', label: 'About 6,500' }, { id: '65000', label: 'About 65,000' }], answer: '650', explain: 'About 650 Stradivari instruments survive, and many are still played today.' },
    { id: 'q3', kind: 'choose', prompt: 'In 2011, how much was paid for the “Lady Blunt” Stradivarius violin?', options: [{ id: '159k', label: '$159 thousand' }, { id: '1.59m', label: '$1.59 million' }, { id: '15.9m', label: '$15.9 million' }, { id: '159m', label: '$159 million' }], answer: '15.9m', explain: 'In 2011 the “Lady Blunt” Stradivarius sold for $15.9 million.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    const fiddle = (parent, s, color = PAL.violin) => {
      const g = W.group(parent); g.scale.setScalar(s);
      W.put(g, new THREE.SphereGeometry(1, 18, 14), color, [0, 0.2, 0]).scale.set(0.1, 0.15, 0.045);
      W.put(g, new THREE.SphereGeometry(1, 18, 14), color, [0, 0.06, 0]).scale.set(0.12, 0.1, 0.045);
      W.box(g, 0.03, 0.24, 0.03, PAL.ebony, [0, 0.36, 0.02], 0.01); W.put(g, new THREE.SphereGeometry(0.03, 10, 8), color, [0, 0.49, 0.02]);
      return g;
    };
    // the street: three workshops
    W.plinth(sg, 3.7, 1.35, [0, 0, -0.75]);
    const IDS = ['amati', 'strad', 'crist'], NAMES = { amati: 'AMATI', strad: 'STRADIVARI', crist: 'CRISTOFORI' }, SX = [-1.2, 0, 1.2], WALL = ['#f0d9b5', '#e9c9a1', '#f3e3c7'];
    const shops = IDS.map((id, i) => {
      const g = W.group(sg, [SX[i], 0, -0.78]), inner = W.group(g);
      W.box(inner, 1.08, 0.95, 0.8, WALL[i], [0, 0.55, 0], 0.07);
      W.put(inner, W.gable(1.22, 0.36, 0.95), PAL.brick, [0, 1.02, 0]);
      const win = W.lampPaint(PAL.glass, '#ffd28a'); W.decal(inner, 0.36, 0.44, 0.17, win, [-0.22, 0.48, 0.405]);
      W.box(inner, 0.42, 0.06, 0.1, PAL.cream, [-0.22, 0.24, 0.43], 0.02);
      W.decal(inner, 0.26, 0.48, 0.12, PAL.wood, [0.25, 0.4, 0.405]);
      W.plaque(inner, NAMES[id], 0.92, 0.2, [0, 0.86, 0.43], { bg: PAL.cream, fg: PAL.dark, k: 0.6 });
      W.pickable(W.hitbox(g, 1.1, 1.3, 0.9, [0, 0.65, 0.1]), 'shop:' + id);
      return { id, g, inner, win };
    });
    // the display stand for the oldest violin, with its date card
    const stand = W.group(sg, [0, 0, 0.55]);
    W.cyl(stand, 0.24, 0.28, 0.08, PAL.slate, [0, 0.04, 0], null, 24); W.cyl(stand, 0.04, 0.04, 0.42, PAL.gold, [0, 0.29, 0]); W.cyl(stand, 0.18, 0.18, 0.04, PAL.velvet, [0, 0.5, 0], null, 24);
    const oldViolin = fiddle(sg, 1.15, PAL.wood); oldViolin.visible = false;
    const dateCard = W.group(sg, [0.48, 0.55, 0.62]); W.plaque(dateCard, '1500s', 0.5, 0.22, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.62 });
    // the shelf of Stradivari violins, and its count card
    const shelf = W.group(sg, [-1.55, 0, 0.75]);
    W.box(shelf, 1.0, 0.05, 0.3, PAL.kraft, [0, 0.3, 0], 0.02); W.box(shelf, 1.0, 0.05, 0.3, PAL.kraft, [0, 0.66, 0], 0.02);
    for (const x of [-0.47, 0.47]) W.box(shelf, 0.05, 0.72, 0.3, '#a87d50', [x, 0.36, 0], 0.02);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const v = fiddle(shelf, 0.55); v.position.set(-0.33 + i * 0.22, 0.33 + r * 0.36, 0.02); }
    const countCard = W.group(sg, [-1.55, 1.0, 0.8]), countFlip = W.group(countCard);
    W.plaque(countFlip, '?', 0.62, 0.26, [0, 0, 0], { bg: PAL.cream, fg: '#7d8996', k: 0.62 });
    const cb = W.plaque(countFlip, '≈ 650', 0.62, 0.26, [0, 0, -0.07], { bg: PAL.accent, fg: '#fff6e6', k: 0.62 }); cb.rotation.set(Math.PI, 0, 0);
    // the auction: a podium, the auctioneer with a gavel, a violin on velvet, and the price board
    const auc = W.group(sg, [1.45, 0, 0.72]);
    W.box(auc, 0.42, 0.5, 0.3, PAL.wood, [-0.35, 0.25, 0], 0.04);
    const seller = W.peg(auc, PAL.dark, 'hair', 0.9); seller.position.set(-0.35, 0.02, -0.28);
    const gavel = W.group(auc, [-0.22, 0.56, 0.05]); W.box(gavel, 0.03, 0.03, 0.2, PAL.wood, [0, 0, 0.08], 0.01); W.box(gavel, 0.1, 0.06, 0.06, PAL.wood, [0, 0, 0.18], 0.02);
    W.cyl(auc, 0.2, 0.22, 0.32, PAL.velvet, [0.3, 0.16, 0], null, 20);
    const prize = fiddle(auc, 0.9); prize.position.set(0.3, 0.33, 0); prize.rotation.x = -0.2;
    const board = W.group(sg, [1.5, 1.22, 0.62]), boardFlip = W.group(board);
    W.cyl(sg, 0.025, 0.025, 1.1, PAL.slate, [1.5, 0.55, 0.55]);
    W.plaque(boardFlip, '$ ? ? ?', 0.8, 0.3, [0, 0, 0], { bg: PAL.cream, fg: '#7d8996', k: 0.6 });
    const bb = W.plaque(boardFlip, '$15.9M', 0.8, 0.3, [0, 0, -0.07], { bg: PAL.accent, fg: '#fff6e6', k: 0.62 }); bb.rotation.set(Math.PI, 0, 0);

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), dusk = W.dusk(t);
      // q1: the right shop lights up and its violin hops to the stand
      shops.forEach((s) => {
        s.g.scale.setScalar(1 + 0.04 * W.hover('shop:' + s.id));
        s.inner.rotation.z = a1 && !a1.ok && a1.value === s.id ? W.wobble(t, a1.t, 0.1) : 0;
        s.win.emissiveIntensity = (s.id === 'amati' && a1 ? 2.4 * W.blink(t, a1.t + (a1.ok ? 0.1 : 0.6)) : 0) + 0.4 + 1.8 * dusk;
      });
      if (a1 && t > a1.t + (a1.ok ? 0.2 : 0.7)) {
        const t0 = a1.t + (a1.ok ? 0.2 : 0.7), h = W.hop(t, t0, 0.7, [-1.42, -0.3], [0, 0.55], 0.9);
        oldViolin.visible = true; oldViolin.position.set(h[0], (t < t0 + 0.7 ? 0.5 * K.seg(t, t0, t0 + 0.7) : 0.52) + h[1], h[2]); oldViolin.rotation.y = (1 - K.seg(t, t0, t0 + 0.7)) * 6;
        const pop = K.spring(t - t0 - 0.8, 2.2, 0.5); dateCard.visible = pop > 0.01; dateCard.scale.setScalar(Math.max(0.01, pop));
      } else { oldViolin.visible = false; dateCard.visible = false; }
      // q2: the shelf's card flips to ≈ 650
      countFlip.rotation.x = a2 ? Math.PI * K.spring(t - a2.t - (a2.ok ? 0.2 : 0.6), 2.0, 0.5) : 0;
      countCard.rotation.z = a2 && !a2.ok ? W.wobble(t, a2.t, 0.15) : 0;
      // q3: the gavel bangs three times and the price board flips to $15.9M
      let bang = 0; if (a3) for (let j = 0; j < 3; j++) bang = Math.max(bang, W.bump(t, a3.t + 0.2 + j * 0.3, 0.2));
      gavel.rotation.x = -0.9 * bang;
      boardFlip.rotation.x = a3 ? Math.PI * K.spring(t - a3.t - 1.1, 2.0, 0.5) : 0;
      board.rotation.z = a3 && !a3.ok ? W.wobble(t, a3.t, 0.12) : 0;
    };
  },

  sound(k, q, a) {
    const bad = () => { if (!a.ok) { k.play('buzz', a.t, { gain: 0.3, dur: 0.2 }); k.play('tock', a.t, { gain: 0.3, f: 360 }); } };
    bad();
    if (q.id === 'q1') { const t0 = a.t + (a.ok ? 0.2 : 0.7); k.play('click', t0, { gain: 0.3 }); k.play('swish', t0 + 0.1, { gain: 0.3 }); k.play('tock', t0 + 0.7, { gain: 0.4, f: 540 }); ['G4', 'D5', 'B5'].forEach((n, i) => k.tone(t0 + 0.8 + i * 0.12, { f: n, type: 'sawtooth', dur: 0.7, gain: 0.04, a: 0.08, hold: 0.4, filter: 'lowpass', f2: 1600, verb: 0.3 })); k.play('pop', t0 + 0.8, { gain: 0.3 }); }
    if (q.id === 'q2') { const t0 = a.t + (a.ok ? 0.2 : 0.6); k.play('swish', t0, { gain: 0.4 }); k.play('tock', t0 + 0.25, { gain: 0.4, f: 640 }); k.play('ding', t0 + 0.45, { gain: 0.3, f: 'E6' }); }
    if (q.id === 'q3') { for (let j = 0; j < 3; j++) k.play('tock', a.t + 0.3 + j * 0.3, { gain: 0.55, f: 300 }); k.play('swish', a.t + 1.1, { gain: 0.4 }); k.play('success', a.t + 1.4, { gain: 0.3 }); }
  },
});
