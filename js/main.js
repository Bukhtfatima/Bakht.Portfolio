// menu, scroll animations and the contact form
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // mobile menu
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');

  function closeMenu() {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  }

  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  menu.addEventListener('click', e => {
    if (e.target.tagName === 'A') closeMenu();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
      burger.focus();
    }
  });

  // highlight the link for the section on screen
  const links = [...menu.querySelectorAll('a')];
  const sections = links
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function markActive() {
    let current = sections[0];
    sections.forEach(sec => {
      if (sec.getBoundingClientRect().top <= 120) current = sec;
    });
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + current.id));
  }
  let waiting = false;
  window.addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      markActive();
      waiting = false;
    });
  }, { passive: true });
  requestAnimationFrame(markActive);

  // scroll animations (needs gsap + ScrollTrigger, skipped for reduced motion)
  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);

    // hero text slides up on load
    gsap.from('.hero .hello, .hero h1, .hero .tag, .hero .btn, .hero .icons, .hero .facts', {
      y: 26, duration: 0.8, stagger: 0.1, ease: 'power3.out', clearProps: 'transform'
    });

    // everything else fades in as you scroll, cards one after another
    const items = gsap.utils.toArray(
      'section:not(.hero) :is(.eyebrow, h2, .note, .fullhead, .card, .proj, .cert, .it, .quote, .paper, form, .goals > div, .btn-row, .cv-text)'
    );
    gsap.set(items, { opacity: 0, y: 34 });
    ScrollTrigger.batch(items, {
      start: 'top 88%',
      once: true,
      onEnter: batch => gsap.to(batch, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.09, overwrite: true
      })
    });

    // skill cards: top bar fills, then the chips pop in
    gsap.utils.toArray('.skills .card').forEach(card => {
      const fill = document.createElement('span');
      fill.className = 'fill';
      card.prepend(fill);

      gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 85%', once: true } })
        .from(fill, { scaleX: 0, duration: 0.9, ease: 'power2.out' })
        .from(card.querySelectorAll('.chip'), {
          scale: 0.6, opacity: 0, y: 10, duration: 0.45, ease: 'back.out(1.8)', stagger: 0.04
        }, '-=0.6');
    });

    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  // contact form: no backend, so build a mailto link
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();

    if (!name || !email || !msg) {
      note.textContent = 'Please fill in all three fields first.';
      return;
    }
    const subject = encodeURIComponent('Portfolio message from ' + name);
    const body = encodeURIComponent(msg + '\n\n' + name + '\n' + email);
    window.location.href = 'mailto:2k24-swe-44@usindh.edu.pk?subject=' + subject + '&body=' + body;
    note.textContent = 'Opening your email app...';
  });
})();
