if (window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);

  // 1. Hero Entrance (judul tetap terlihat & tidak hilang saat scroll)
  gsap.from('header .rb-badge, header h1, header p', {
    y: 26,
    opacity: 0,
    stagger: 0.12,
    duration: 0.8,
    ease: 'power3.out'
  });

  // 2. Welcome Choice Cards Entrance
  gsap.from('#welcome .choice-card', {
    y: 36,
    scale: 0.96,
    opacity: 0,
    stagger: 0.14,
    duration: 0.75,
    delay: 0.15,
    ease: 'power3.out'
  });

  // 3. Deep Multi-Layer Background Parallax (data-depth)
  document.querySelectorAll('[data-depth]').forEach(layer => {
    const depth = parseFloat(layer.getAttribute('data-depth')) || 0.2;
    gsap.to(layer, {
      y: () => -220 * depth,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8
      }
    });
  });

  // 4. Subtle Header SVG Wave Parallax (judul tetap utuh)
  gsap.to('header svg', {
    y: -35,
    xPercent: 6,
    ease: 'none',
    scrollTrigger: { trigger: 'header', start: 'top top', end: 'bottom top', scrub: true }
  });

  // 5. GSAP ScrollTrigger untuk Tabel, Evaluasi, Form, & Grafik
  document.querySelectorAll('#workspace > section.c').forEach(section => {
    gsap.from(section, {
      y: 42,
      scale: 0.98,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: { trigger: section, start: 'top 92%', once: true }
    });
  });

  // 6. GSAP Staggered Reveal untuk baris tabel & kartu evaluasi saat dirender
  const tb = document.getElementById('tb');
  if (tb) {
    new MutationObserver(() => {
      const rows = tb.querySelectorAll('tr');
      if (rows.length) {
        gsap.from(rows, {
          y: 14,
          opacity: 0,
          stagger: 0.035,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      }
    }).observe(tb, { childList: true });
  }

  const ev = document.getElementById('ev');
  if (ev) {
    new MutationObserver(() => {
      const cards = ev.querySelectorAll('.k');
      if (cards.length) {
        gsap.from(cards, {
          y: 20,
          scale: 0.96,
          opacity: 0,
          stagger: 0.04,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      }
    }).observe(ev, { childList: true });
  }
}
