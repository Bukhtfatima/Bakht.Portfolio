// hero extras: blinking eyes and a small tilt that follows the mouse
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const blink = document.getElementById('blink');
  const figure = document.getElementById('figure');
  if (reduce || !blink || !figure) return;

  // show the closed-eye layer for a moment
  function flash(ms) {
    blink.classList.add('on');
    setTimeout(() => blink.classList.remove('on'), ms);
  }

  function blinkLoop() {
    flash(120);
    // now and then do a quick double blink
    if (Math.random() < 0.2) setTimeout(() => flash(110), 280);
    setTimeout(blinkLoop, 3000 + Math.random() * 3000);
  }
  setTimeout(blinkLoop, 1800);

  // tilt toward the pointer so she seems to look at you (mouse only)
  if (!window.gsap) return;
  gsap.set(figure, { transformPerspective: 900 });
  const tiltY = gsap.quickTo(figure, 'rotationY', { duration: 0.7, ease: 'power3.out' });
  const tiltX = gsap.quickTo(figure, 'rotationX', { duration: 0.7, ease: 'power3.out' });

  window.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    tiltY(nx * 5);
    tiltX(-ny * 3);
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', () => {
    tiltY(0);
    tiltX(0);
  });
})();
