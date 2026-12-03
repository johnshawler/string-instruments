// Slide 8 "Bigger instrument, lower sound" -- The String Section.
// A concert stage with the four orchestra strings standing at their real sizes. The lowest voice always glows and
// hums; a chair slides in and a player sits down at the cello; a measuring post grows beside the double bass to 6 FT.
BELL.game({
  slide: 8,
  word: 'SIZES',
  title: 'The String Section',
  from: 'Bigger instrument, lower sound',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which one has the lowest voice, the foundation? Tap it.', options: [{ id: 'violin', label: 'Violin' }, { id: 'viola', label: 'Viola' }, { id: 'cello', label: 'Cello' }, { id: 'bass', label: 'Double bass' }], answer: 'bass', pick: 'inst', explain: 'The double bass is the biggest, with the lowest voice: the foundation.' },
    { id: 'q2', kind: 'choose', prompt: 'Which one has a warm, low voice and is played seated? Tap it.', options: [{ id: 'violin', label: 'Violin' }, { id: 'viola', label: 'Viola' }, { id: 'cello', label: 'Cello' }, { id: 'bass', label: 'Double bass' }], answer: 'cello', pick: 'inst', explain: 'The cello has a warm, low voice and is played seated.' },
    { id: 'q3', kind: 'choose', prompt: 'About how tall is a double bass?', options: [{ id: '2', label: 'About 2 ft (60 cm)' }, { id: '4', label: 'About 4 ft (1.2 m)' }, { id: '6', label: 'About 6 ft (1.8 m)' }, { id: '10', label: 'About 10 ft (3 m)' }], answer: '6', explain: 'A double bass is about 6 ft (1.8 m) tall, often taller than the person playing it.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // the stage and its curved shell
    W.put(sg, W.loft(W.ring(3.9, 1.9, 0.5, 10), [...W.lip(0.05, 0.22), [0, 0, Math.PI / 2]]), [W.paint(PAL.wood), W.paint('#c08a5a')], [0, 0, -0.35]);
    const shell = W.put(sg, new THREE.CylinderGeometry(1.9, 1.9, 1.0, 40, 1, true, Math.PI - 1.1, 2.2), new THREE.MeshStandardMaterial({ color: PAL.cream, roughness: 0.85, side: THREE.DoubleSide }), [0, 0.72, 0.35]);
    shell.scale.set(1, 1, 0.55);
    const lamps = [-1.2, -0.4, 0.4, 1.2].map((x) => { const m = W.lampPaint('#fff4dd', PAL.lampGlow); W.put(sg, new THREE.SphereGeometry(0.06, 12, 10), m, [x, 1.28, -0.65]); return m; });
    // the four instruments, standing at their real sizes (about 2, 2.3, 4 and 6 ft)
    const fiddle = (parent, h, color) => {
      const g = W.group(parent), s = h / 1.0;
      W.put(g, new THREE.SphereGeometry(1, 20, 16), color, [0, 0.42 * s, 0]).scale.set(0.12 * s, 0.13 * s, 0.05 * s);
      W.put(g, new THREE.SphereGeometry(1, 20, 16), color, [0, 0.22 * s, 0]).scale.set(0.15 * s, 0.14 * s, 0.05 * s);
      W.box(g, 0.035 * s, 0.38 * s, 0.03 * s, PAL.ebony, [0, 0.72 * s, 0.03 * s], 0.01 * s);
      W.put(g, new THREE.SphereGeometry(0.035 * s, 10, 8), color, [0, 0.93 * s, 0.02 * s]);
      W.box(g, 0.1 * s, 0.015 * s, 0.03 * s, PAL.cream, [0, 0.27 * s, 0.05 * s], 0.005);
      W.cyl(g, 0.012 * s, 0.012 * s, 0.08 * s, PAL.chrome, [0, 0.04 * s, 0]);
      return g;
    };
    const IDS = ['violin', 'viola', 'cello', 'bass'], H = { violin: 0.42, viola: 0.5, cello: 0.95, bass: 1.45 }, IX = [-1.5, -0.75, 0.15, 1.2], IZ = 0.45, TOP = 0.22;
    const NAMES = { violin: 'VIOLIN', viola: 'VIOLA', cello: 'CELLO', bass: 'DOUBLE BASS' };
    const insts = IDS.map((id, i) => {
      const g = W.group(sg, [IX[i], TOP, IZ]), inner = W.group(g);
      fiddle(inner, H[id], id === 'violin' ? PAL.violin : id === 'viola' ? '#a55a1e' : id === 'cello' ? '#8f4a1a' : '#743c17');
      W.plaque(sg, NAMES[id], id === 'bass' ? 0.98 : 0.62, 0.24, [IX[i], 0.12, IZ + 0.55], { k: 0.6 });
      W.pickable(W.hitbox(g, 0.62, H[id] + 0.2, 0.6, [0, (H[id] + 0.2) / 2, 0]), 'inst:' + id);
      const glow = W.put(g, new THREE.CircleGeometry(0.32, 32), W.lampPaint(PAL.cream, PAL.lampGlow), [0, 0.005, 0], [-Math.PI / 2, 0, 0], false);
      return { id, g, inner, glow };
    });
    // the cellist and her chair (they slide in from the wings)
    const chair = W.group(sg, [0, TOP, 0]); W.box(chair, 0.3, 0.04, 0.28, PAL.dark, [0, 0.26, 0], 0.02); W.box(chair, 0.3, 0.3, 0.04, PAL.dark, [0, 0.42, -0.13], 0.02);
    for (const x of [-0.12, 0.12]) for (const z of [-0.11, 0.11]) W.cyl(chair, 0.015, 0.015, 0.26, PAL.chrome, [x, 0.13, z]);
    const cellist = W.peg(chair, PAL.slate, 'bob', 0.8); cellist.position.set(0, 0.24, -0.02);
    // the measuring post beside the double bass
    const post = W.group(sg, [1.78, TOP, IZ]);
    const ruler = W.group(post); W.box(ruler, 0.08, 1, 0.04, PAL.mustard, [0, 0.5, 0], 0.01);
    for (let i = 1; i < 6; i++) W.box(ruler, 0.12, 0.012, 0.05, PAL.dark, [0, i / 6, 0], 0.003);
    const tag = W.group(post, [0, 1.6, 0.05]); W.plaque(tag, '6 FT', 0.46, 0.24, [0, 0, 0], { bg: PAL.accent, fg: '#fff6e6', k: 0.62 });

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), dusk = W.dusk(t);
      lamps.forEach((m) => { m.emissiveIntensity = 0.6 + 3 * dusk; });
      insts.forEach((s) => {
        s.g.scale.setScalar(1 + 0.05 * W.hover('inst:' + s.id));
        let wob = 0; ['q1', 'q2'].forEach((q) => { const a = A(q); if (a && !a.ok && a.value === s.id) wob += W.wobble(t, a.t, 0.18); });
        s.inner.rotation.z = wob;
        // q1: the double bass glows and hums
        const on = s.id === 'bass' && a1 ? K.seg(t, a1.t + (a1.ok ? 0.1 : 0.5), a1.t + (a1.ok ? 0.5 : 0.9)) : 0;
        s.glow.material.emissiveIntensity = 2.2 * on; s.glow.visible = on > 0;
        if (s.id === 'bass' && a1) s.inner.position.x = 0.012 * on * Math.sin(t * 50) * Math.exp(-Math.max(0, t - a1.t - 0.6) * 1.5);
      });
      // q2: the chair and the cellist slide in behind the cello
      const cx = IX[2] - 0.05, cz = IZ - 0.34;
      if (a2) { const u = K.seg(t, a2.t + (a2.ok ? 0.1 : 0.5), a2.t + (a2.ok ? 0.9 : 1.3), K.ease.out), h = W.hop(t, a2.t + (a2.ok ? 0.1 : 0.5), 0.8, [-2.4, cz], [cx, cz], 0.25);
        chair.visible = true; chair.position.set(h[0], TOP + h[1], h[2]); cellist.rotation.y = 0.3 * (1 - u); }
      else chair.visible = false;
      // q3: the measuring post grows to the bass's height and shows 6 FT
      const grow = a3 ? K.seg(t, a3.t + (a3.ok ? 0.1 : 0.5), a3.t + (a3.ok ? 0.9 : 1.3), K.ease.out) : 0;
      post.visible = grow > 0; ruler.scale.y = Math.max(0.01, grow * H.bass);
      const pop = a3 ? K.spring(t - a3.t - (a3.ok ? 1.0 : 1.4), 2.2, 0.5) : 0; tag.visible = pop > 0.01; tag.scale.setScalar(Math.max(0.01, pop)); tag.position.y = H.bass + 0.2;
    };
  },

  sound(k, q, a) {
    const d = a.ok ? 0 : 0.4;
    if (!a.ok) { k.play('buzz', a.t, { gain: 0.3, dur: 0.2 }); k.play('tock', a.t, { gain: 0.3, f: 360 }); }
    if (q.id === 'q1') k.tone(a.t + 0.1 + d, { f: 'E1', type: 'sawtooth', dur: 1.6, gain: 0.12, a: 0.12, hold: 1.0, filter: 'lowpass', f2: 500, verb: 0.3 });
    if (q.id === 'q2') { k.play('swish', a.t + 0.1 + d, { gain: 0.3, dur: 0.5 }); k.play('tock', a.t + 0.9 + d, { gain: 0.35, f: 420 }); k.tone(a.t + 1.0 + d, { f: 'C3', type: 'sawtooth', dur: 1.2, gain: 0.07, a: 0.15, hold: 0.7, filter: 'lowpass', f2: 900, verb: 0.3 }); }
    if (q.id === 'q3') { k.play('riser', a.t + 0.1 + d, { gain: 0.4, dur: 0.8 }); k.play('pop', a.t + 1.0 + d, { gain: 0.35 }); }
  },
});
