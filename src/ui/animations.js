if (window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('header .rb-badge, header h1, header p', {
    y: 28,
    opacity: 0,
    filter: 'blur(8px)',
    stagger: 0.12,
    duration: 0.85,
    ease: 'power3.out',
    clearProps: 'filter'
  });
  gsap.from('#welcome .choice-card', {
    y: 36,
    opacity: 0,
    stagger: 0.14,
    duration: 0.75,
    delay: 0.2,
    ease: 'power3.out'
  });
  gsap.to('header svg', {
    y: -50,
    xPercent: 6,
    ease: 'none',
    scrollTrigger: { trigger: 'header', start: 'top top', end: 'bottom top', scrub: true }
  });
  document
    .querySelectorAll('#workspace > section.c')
    .forEach(e =>
      gsap.from(e, {
        y: 36,
        opacity: 0,
        duration: 0.65,
        scrollTrigger: { trigger: e, start: 'top 92%', once: true }
      })
    );
}
