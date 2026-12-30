(function initReactBits() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = innerWidth < 768;
  const pointer = { x: innerWidth * 0.5, y: innerHeight * 0.35 };
  let tabHidden = document.hidden;

  document.addEventListener('visibilitychange', () => {
    tabHidden = document.hidden;
  });

  // 1. Spotlight Card pointer tracking (desktop / pointer devices)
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

  // 2. Magnetic hover effect for buttons (desktop only)
  if (!isMobile) {
    document.addEventListener(
      'pointermove',
      e => {
        if (reduced) return;
        const btn = e.target.closest('button:not(.btn-ghost)');
        if (!btn) return;
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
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
  }

  if (reduced) return;

  // 3. ReactBits Aurora Canvas (low-res offscreen scale for smooth performance)
  const ac = document.getElementById('rb-aurora');
  if (ac) {
    const actx = ac.getContext('2d');
    const resizeAurora = () => {
      ac.width = Math.max(240, Math.floor(innerWidth * 0.25));
      ac.height = Math.max(180, Math.floor(innerHeight * 0.25));
    };
    resizeAurora();
    addEventListener('resize', resizeAurora, { passive: true });

    const blobs = [
      { bx: 0.22, by: 0.2, r: 0.55, c: 'rgba(56, 189, 248, 0.48)', sx: 0.00045, sy: 0.00035 },
      { bx: 0.78, by: 0.25, r: 0.52, c: 'rgba(99, 102, 241, 0.42)', sx: -0.00035, sy: 0.0005 },
      { bx: 0.52, by: 0.65, r: 0.5, c: 'rgba(192, 132, 252, 0.32)', sx: 0.0003, sy: -0.0004 }
    ];

    let lastAurora = 0;
    const drawAurora = t => {
      requestAnimationFrame(drawAurora);
      if (tabHidden || t - lastAurora < 33) return;
      lastAurora = t;
      const w = ac.width,
        h = ac.height;
      actx.clearRect(0, 0, w, h);
      const px = (pointer.x / innerWidth - 0.5) * 0.08;
      const py = (pointer.y / innerHeight - 0.5) * 0.08;
      for (let idx = 0; idx < blobs.length; idx++) {
        const b = blobs[idx];
        const cx = (b.bx + Math.sin(t * b.sx + idx * 2) * 0.14 + px) * w;
        const cy = (b.by + Math.cos(t * b.sy + idx) * 0.12 + py) * h;
        const rad = b.r * Math.max(w, h);
        const g = actx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, b.c);
        g.addColorStop(1, 'rgba(5, 8, 22, 0)');
        actx.fillStyle = g;
        actx.fillRect(0, 0, w, h);
      }
    };
    requestAnimationFrame(drawAurora);
  }

  // 4. Lightweight, Elegant Long Flowing Electric Arcs Canvas
  const ec = document.getElementById('rb-electric');
  if (ec) {
    const ectx = ec.getContext('2d');
    const resizeElectric = () => {
      ec.width = innerWidth;
      ec.height = innerHeight;
    };
    resizeElectric();
    addEventListener('resize', resizeElectric, { passive: true });

    const allStreams = [
      { yFrac: 0.2, amp: 46, freq: 0.0055, speed: 0.0018, color: '#38bdf8', glow: '#0ea5e9', width: 1.8, pulseSpeed: 0.32 },
      { yFrac: 0.48, amp: 58, freq: 0.0048, speed: -0.0015, color: '#818cf8', glow: '#6366f1', width: 1.6, pulseSpeed: 0.27 },
      { yFrac: 0.78, amp: 44, freq: 0.0058, speed: 0.0019, color: '#c084fc', glow: '#a855f7', width: 1.5, pulseSpeed: 0.35 }
    ];
    const streams = isMobile ? allStreams.slice(0, 2) : allStreams;

    const noise = (x, t, seed) =>
      Math.sin(x * 0.032 + t * 3.4 + seed) * 0.6 +
      Math.sin(x * 0.085 - t * 5.6 + seed * 1.7) * 0.4;

    const frameInterval = isMobile ? 33 : 20; // ~30fps mobile, ~50fps desktop
    let lastElectric = 0;

    const drawElectric = ms => {
      requestAnimationFrame(drawElectric);
      if (tabHidden || ms - lastElectric < frameInterval) return;
      lastElectric = ms;

      const t = ms * 0.001;
      const w = ec.width,
        h = ec.height;
      ectx.clearRect(0, 0, w, h);

      const scrollShift = (window.scrollY || 0) * 0.05;
      const segs = Math.min(42, Math.max(18, Math.floor(w / 36)));

      for (let idx = 0; idx < streams.length; idx++) {
        const s = streams[idx];
        const baseY = h * s.yFrac - (scrollShift % (h * 0.2));
        const pts = new Array(segs + 1);

        for (let i = 0; i <= segs; i++) {
          const x = (i / segs) * w;
          const wave = Math.sin(x * s.freq + t * s.speed * 1000 + idx * 1.8) * s.amp;
          const arc = noise(x, t, idx * 7.3) * 14;
          let pull = 0;
          if (!isMobile) {
            const dy = baseY + wave - pointer.y;
            const dist = Math.hypot(x - pointer.x, dy);
            if (dist < 200) pull = (1 - dist / 200) * (pointer.y - (baseY + wave)) * 0.24;
          }
          pts[i] = { x, y: baseY + wave + arc + pull };
        }

        // Fast multi-pass glow without heavy shadowBlur
        ectx.beginPath();
        ectx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i <= segs; i++) ectx.lineTo(pts[i].x, pts[i].y);

        ectx.strokeStyle = s.glow;
        ectx.lineWidth = s.width * 5;
        ectx.globalAlpha = 0.08;
        ectx.stroke();

        ectx.strokeStyle = s.color;
        ectx.lineWidth = s.width;
        ectx.globalAlpha = 0.38;
        ectx.stroke();

        // Elegant travelling energy pulse
        const headFrac = ((t * s.pulseSpeed + idx * 0.33) % 1.25) - 0.125;
        const startIdx = Math.max(0, Math.floor((headFrac - 0.16) * segs));
        const endIdx = Math.min(segs, Math.ceil((headFrac + 0.16) * segs));
        if (endIdx > startIdx) {
          const p0 = pts[startIdx],
            p1 = pts[endIdx];
          const grad = ectx.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
          grad.addColorStop(0, 'rgba(255,255,255,0)');
          grad.addColorStop(0.5, 'rgba(255,255,255,0.75)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');

          ectx.beginPath();
          ectx.moveTo(pts[startIdx].x, pts[startIdx].y);
          for (let i = startIdx + 1; i <= endIdx; i++) ectx.lineTo(pts[i].x, pts[i].y);
          ectx.strokeStyle = grad;
          ectx.lineWidth = s.width * 1.4;
          ectx.globalAlpha = 0.72;
          ectx.stroke();
        }
      }
      ectx.globalAlpha = 1;
    };
    requestAnimationFrame(drawElectric);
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
    addEventListener('resize', resizeSpark, { passive: true });

    const sparks = [];
    document.addEventListener('click', e => {
      const colors = ['#38bdf8', '#818cf8', '#c084fc', '#f8fafc'];
      const count = isMobile ? 6 : 9;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const spd = Math.random() * 2.5 + 2.0;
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
      requestAnimationFrame(drawSparks);
      if (tabHidden || !sparks.length) return;
      sctx.clearRect(0, 0, sc.width, sc.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.05;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        sctx.beginPath();
        sctx.moveTo(s.x, s.y);
        sctx.lineTo(s.x - s.vx * 2.4, s.y - s.vy * 2.4);
        sctx.strokeStyle = s.c;
        sctx.globalAlpha = s.life * 0.85;
        sctx.lineWidth = 1.8;
        sctx.stroke();
      }
      if (!sparks.length) sctx.clearRect(0, 0, sc.width, sc.height);
      sctx.globalAlpha = 1;
    };
    requestAnimationFrame(drawSparks);
  }
})();
