(function initReactBits() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: innerWidth * 0.5, y: innerHeight * 0.35 };

  // 1. Spotlight Card pointer tracking
  document.addEventListener(
    'pointermove',
    e => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      const card = e.target.closest('.c, .choice-card, .k');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', e.clientX - r.left + 'px');
        card.style.setProperty('--my', e.clientY - r.top + 'px');
      }
    },
    { passive: true }
  );

  // 2. Magnetic hover effect for buttons
  document.addEventListener(
    'pointermove',
    e => {
      if (reduced) return;
      const btn = e.target.closest('button:not(.btn-ghost)');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    },
    { passive: true }
  );
  document.addEventListener(
    'pointerout',
    e => {
      const btn = e.target.closest('button:not(.btn-ghost)');
      if (btn) btn.style.transform = '';
    },
    { passive: true }
  );

  if (reduced) return;

  // 3. ReactBits Aurora Canvas
  const ac = document.getElementById('rb-aurora');
  if (ac) {
    const actx = ac.getContext('2d');
    const resizeAurora = () => {
      ac.width = Math.max(320, Math.floor(innerWidth * 0.35));
      ac.height = Math.max(240, Math.floor(innerHeight * 0.35));
    };
    resizeAurora();
    addEventListener('resize', resizeAurora);

    const blobs = [
      { bx: 0.22, by: 0.2, r: 0.55, c: 'rgba(56, 189, 248, 0.52)', sx: 0.0005, sy: 0.0004 },
      { bx: 0.78, by: 0.25, r: 0.52, c: 'rgba(99, 102, 241, 0.48)', sx: -0.0004, sy: 0.0006 },
      { bx: 0.52, by: 0.65, r: 0.5, c: 'rgba(192, 132, 252, 0.36)', sx: 0.00035, sy: -0.00045 }
    ];

    const drawAurora = t => {
      const w = ac.width,
        h = ac.height;
      actx.clearRect(0, 0, w, h);
      const px = (pointer.x / innerWidth - 0.5) * 0.08;
      const py = (pointer.y / innerHeight - 0.5) * 0.08;
      blobs.forEach((b, idx) => {
        const cx = (b.bx + Math.sin(t * b.sx + idx * 2) * 0.14 + px) * w;
        const cy = (b.by + Math.cos(t * b.sy + idx) * 0.12 + py) * h;
        const rad = b.r * Math.max(w, h);
        const g = actx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, b.c);
        g.addColorStop(1, 'rgba(5, 8, 22, 0)');
        actx.fillStyle = g;
        actx.fillRect(0, 0, w, h);
      });
      requestAnimationFrame(drawAurora);
    };
    requestAnimationFrame(drawAurora);
  }

  // 4. ReactBits Particles Canvas
  const pc = document.getElementById('rb-particles');
  if (pc) {
    const pctx = pc.getContext('2d');
    const resizeParticles = () => {
      pc.width = innerWidth;
      pc.height = innerHeight;
    };
    resizeParticles();
    addEventListener('resize', resizeParticles);

    const count = Math.min(55, Math.max(24, Math.floor(innerWidth / 28)));
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.7,
      a: Math.random() * 0.5 + 0.25
    }));

    const drawParticles = () => {
      const w = pc.width,
        h = pc.height;
      pctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        pctx.beginPath();
        pctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        pctx.fillStyle = `rgba(186, 230, 253, ${p.a})`;
        pctx.fill();

        const dxm = p.x - pointer.x,
          dym = p.y - pointer.y,
          dm = Math.hypot(dxm, dym);
        if (dm < 140) {
          pctx.beginPath();
          pctx.moveTo(p.x, p.y);
          pctx.lineTo(pointer.x, pointer.y);
          pctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dm / 140) * 0.28})`;
          pctx.lineWidth = 1;
          pctx.stroke();
        }
      }
      requestAnimationFrame(drawParticles);
    };
    requestAnimationFrame(drawParticles);
  }

  // 5. ReactBits ClickSpark
  const sc = document.getElementById('rb-spark');
  if (sc) {
    const sctx = sc.getContext('2d');
    const resizeSpark = () => {
      sc.width = innerWidth;
      sc.height = innerHeight;
    };
    resizeSpark();
    addEventListener('resize', resizeSpark);

    const sparks = [];
    document.addEventListener('click', e => {
      const colors = ['#38bdf8', '#818cf8', '#c084fc', '#f8fafc'];
      for (let i = 0; i < 10; i++) {
        const ang = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.3;
        const spd = Math.random() * 2.8 + 2.2;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          c: colors[i % colors.length]
        });
      }
    });

    const drawSparks = () => {
      sctx.clearRect(0, 0, sc.width, sc.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.045;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        sctx.beginPath();
        sctx.moveTo(s.x, s.y);
        sctx.lineTo(s.x - s.vx * 2.6, s.y - s.vy * 2.6);
        sctx.strokeStyle = s.c;
        sctx.globalAlpha = s.life;
        sctx.lineWidth = 2;
        sctx.stroke();
      }
      sctx.globalAlpha = 1;
      requestAnimationFrame(drawSparks);
    };
    requestAnimationFrame(drawSparks);
  }
})();
