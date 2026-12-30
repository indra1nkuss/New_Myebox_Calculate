if (window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);

  // 1. Hero Staggered Blur-to-Sharp Entrance
  gsap.from('header .rb-badge, header h1, header p', {
    y: 34,
    opacity: 0,
    filter: 'blur(10px)',
    stagger: 0.13,
    duration: 0.9,
    ease: 'power3.out',
    clearProps: 'filter'
  });

  // 2. Welcome Choice Cards 3D Entrance
  gsap.from('#welcome .choice-card', {
    y: 44,
    scale: 0.95,
    rotationX: 8,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    delay: 0.2,
    ease: 'power3.out'
  });

  // 3. Deep Multi-Layer Background Parallax (data-depth)
  document.querySelectorAll('[data-depth]').forEach(layer => {
    const depth = parseFloat(layer.getAttribute('data-depth')) || 0.2;
    gsap.to(layer, {
      y: () => -260 * depth,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8
      }
    });
  });

  // 4. Mouse-Driven Subtle 3D Parallax on Background Orbs
  document.addEventListener(
    'pointermove',
    e => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      document.querySelectorAll('[data-depth]').forEach(layer => {
        const depth = parseFloat(layer.getAttribute('data-depth')) || 0.2;
        gsap.to(layer, {
          x: nx * 90 * depth,
          duration: 1.1,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    },
    { passive: true }
  );

  // 5. Header Multi-Depth Scroll Parallax
  gsap.to('header h1', {
    y: 48,
    scale: 0.96,
    opacity: 0.35,
    ease: 'none',
    scrollTrigger: { trigger: 'header', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('header p, header .rb-badge', {
    y: 28,
    opacity: 0.2,
    ease: 'none',
    scrollTrigger: { trigger: 'header', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('header svg', {
    y: -55,
    xPercent: 8,
    ease: 'none',
    scrollTrigger: { trigger: 'header', start: 'top top', end: 'bottom top', scrub: true }
  });

  // 6. Workspace Sections 3D Depth Reveal on Scroll
  document.querySelectorAll('#workspace > section.c').forEach(section => {
    gsap.from(section, {
      y: 48,
      scale: 0.97,
      rotationX: 5,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      scrollTrigger: { trigger: section, start: 'top 92%', once: true }
    });
  });
}
