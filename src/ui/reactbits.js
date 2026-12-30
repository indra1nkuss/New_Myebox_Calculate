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
      { bx: 0.22, by: 0.2, r: 0.55, c: 'rgba(56, 189, 248, 0.55)', sx: 0.0005, sy: 0.0004 },
      { bx: 0.78, by: 0.25, r: 0.52, c: 'rgba(99, 102, 241, 0.5)', sx: -0.0004, sy: 0.0006 },
      { bx: 0.52, by: 0.65, r: 0.5, c: 'rgba(192, 132, 252, 0.38)', sx: 0.00035, sy: -0.00045 }
    ];

    const drawAurora = t => {
      const w = ac.width,
        h = ac.height;
      actx.clearRect(0, 0, w, h);
      const px = (pointer.x / innerWidth - 0.5) * 0.1;
      const py = (pointer.y / innerHeight - 0.5) * 0.1;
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

  // 4. Long Flowing High-Voltage Electric Arcs Canvas (Listrik Panjang Mengalir Realistis)
  const ec = document.getElementById('rb-electric');
  if (ec) {
    const ectx = ec.getContext('2d');
    const resizeElectric = () => {
      ec.width = innerWidth;
      ec.height = innerHeight;
    };
    resizeElectric();
    addEventListener('resize', resizeElectric);

    // 4 long full-span power streams (3-phase cyan/indigo/violet + high-voltage white-cyan arc)
    const streams = [
      { yFrac: 0.18, amp: 54, freq: 0.006, speed: 0.0024, color: '#38bdf8', glow: '#0ea5e9', width: 2.2, pulseSpeed: 0.42 },
      { yFrac: 0.34, amp: 68, freq: 0.005, speed: -0.0019, color: '#818cf8', glow: '#6366f1', width: 2.0, pulseSpeed: 0.34 },
      { yFrac: 0.62, amp: 62, freq: 0.0055, speed: 0.0021, color: '#c084fc', glow: '#a855f7', width: 1.9, pulseSpeed: 0.38 },
      { yFrac: 0.82, amp: 48, freq: 0.0065, speed: -0.0026, color: '#22d3ee', glow: '#06b6d4', width: 1.7, pulseSpeed: 0.48 }
    ];

    // Pseudo-random smooth noise for realistic jagged electric jitter
    const noise = (x, t, seed) =>
      Math.sin(x * 0.035 + t * 4.2 + seed) * 0.55 +
      Math.sin(x * 0.09 - t * 6.8 + seed * 1.7) * 0.3 +
      Math.sin(x * 0.21 + t * 11.5 + seed * 3.1) * 0.15;

    const drawElectric = ms => {
      const t = ms * 0.001;
      const w = ec.width,
        h = ec.height;
      ectx.clearRect(0, 0, w, h);

      const scrollShift = (window.scrollY || 0) * 0.08;
      const segs = Math.max(48, Math.floor(w / 22));

      streams.forEach((s, idx) => {
        const baseY = h * s.yFrac - (scrollShift % (h * 0.25));
        const pts = [];

        for (let i = 0; i <= segs; i++) {
          const x = (i / segs) * w;
          const wave = Math.sin(x * s.freq + t * s.speed * 1000 + idx * 1.8) * s.amp;
          const arc = noise(x, t, idx * 7.3) * (16 + Math.sin(t * 3 + idx) * 6);

          // Subtle magnetic pull toward pointer when cursor is near the stream
          const dx = x - pointer.x;
          const dy = baseY + wave - pointer.y;
          const dist = Math.hypot(dx, dy);
          const pull = dist < 240 ? (1 - dist / 240) * (pointer.y - (baseY + wave)) * 0.32 : 0;

          pts.push({ x, y: baseY + wave + arc + pull });
        }

        // Outer electric plasma glow
        ectx.save();
        ectx.beginPath();
        pts.forEach((p, i) => (i === 0 ? ectx.moveTo(p.x, p.y) : ectx.lineTo(p.x, p.y)));
        ectx.strokeStyle = s.glow;
        ectx.lineWidth = s.width * 3.4;
        ectx.globalAlpha = 0.18;
        ectx.shadowColor = s.color;
        ectx.shadowBlur = 22;
        ectx.stroke();

        // Mid electric filament
        ectx.beginPath();
        pts.forEach((p, i) => (i === 0 ? ectx.moveTo(p.x, p.y) : ectx.lineTo(p.x, p.y)));
        ectx.strokeStyle = s.color;
        ectx.lineWidth = s.width;
        ectx.globalAlpha = 0.55;
        ectx.shadowBlur = 12;
        ectx.stroke();

        // Bright white-hot core travelling along the stream
        const headFrac = (t * s.pulseSpeed + idx * 0.27) % 1.25 - 0.125;
        const startIdx = Math.max(0, Math.floor((headFrac - 0.18) * segs));
        const endIdx = Math.min(segs, Math.ceil((headFrac + 0.18) * segs));
        if (endIdx > startIdx) {
          const p0 = pts[startIdx],
            p1 = pts[endIdx];
          const grad = ectx.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
          grad.addColorStop(0, 'rgba(255,255,255,0)');
          grad.addColorStop(0.5, 'rgba(255,255,255,0.95)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');

          ectx.beginPath();
          for (let i = startIdx; i <= endIdx; i++) {
            if (i === startIdx) ectx.moveTo(pts[i].x, pts[i].y);
            else ectx.lineTo(pts[i].x, pts[i].y);
          }
          ectx.strokeStyle = grad;
          ectx.lineWidth = s.width * 1.45;
          ectx.globalAlpha = 0.92;
          ectx.shadowColor = '#ffffff';
          ectx.shadowBlur = 18;
          ectx.stroke();
        }

        // Occasional long secondary fork/branch off the main arc
        if (Math.sin(t * 5.2 + idx * 2.1) > 0.72) {
          const bIdx = Math.floor(((Math.sin(t * 2.3 + idx) + 1) * 0.5) * (segs - 10)) + 4;
          const bp = pts[bIdx];
          if (bp) {
            ectx.beginPath();
            ectx.moveTo(bp.x, bp.y);
            let bx = bp.x,
              by = bp.y;
            const dir = idx % 2 === 0 ? 1 : -1;
            for (let k = 1; k <= 6; k++) {
              bx += 28 + Math.sin(t * 14 + k) * 12;
              by += dir * (14 + Math.cos(t * 18 + k * 2) * 16);
              ectx.lineTo(bx, by);
            }
            ectx.strokeStyle = '#e0f2fe';
            ectx.lineWidth = 1.2;
            ectx.globalAlpha = 0.5;
            ectx.shadowColor = s.color;
            ectx.shadowBlur = 14;
            ectx.stroke();
          }
        }
        ectx.restore();
      });

      requestAnimationFrame(drawElectric);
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
