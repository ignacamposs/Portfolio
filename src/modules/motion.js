const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = () => window.matchMedia('(pointer: fine)').matches;

function initScrollProgressAndNav() {
  const bar = document.getElementById('scroll-progress');
  const nav = document.getElementById('site-nav');
  const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
  const spySections = ['proyectos', 'servicios', 'sobre-mi', 'stack', 'contacto']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const parallaxEls = prefersReduced() ? [] : [...document.querySelectorAll('[data-parallax]')];

  let ticking = false;
  const update = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && max > 0) {
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / max))})`;
    }
    if (nav) {
      nav.classList.toggle('shadow-sm', scrollY > 24);
      nav.classList.toggle('shadow-ink/5', scrollY > 24);
    }
    if (navLinks.length && spySections.length) {
      const triggerY = Math.min(200, window.innerHeight * 0.35);
      let activeId = null;
      for (const sec of spySections) {
        if (sec.getBoundingClientRect().top <= triggerY) {
          activeId = sec.id;
        }
      }
      if (max > 0 && scrollY >= max - 24) {
        activeId = 'contacto';
      }
      navLinks.forEach((a) => {
        a.classList.toggle('is-active', activeId !== null && a.getAttribute('href') === `#${activeId}`);
      });
    }
    if (parallaxEls.length) {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - vh / 2;
        const speed = Number(el.dataset.parallax || 0.06);
        const offset = Math.max(-24, Math.min(24, -center * speed));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    }
  };

  const scheduleUpdate = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  update();
}

function initSpotlights() {
  if (!hasFinePointer() || prefersReduced()) return;
  document.querySelectorAll('.spotlight-surface').forEach((surface) => {
    surface.addEventListener('pointermove', (e) => {
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      surface.style.setProperty('--my', `${e.clientY - rect.top}px`);
      surface.dataset.spot = 'on';
    });
    surface.addEventListener('pointerleave', () => {
      surface.dataset.spot = 'off';
    });
  });
}

function initMagnetic() {
  if (!hasFinePointer() || prefersReduced()) return;
  document.querySelectorAll('.magnetic').forEach((el) => {
    const strength = Number(el.dataset.magnetic || 0.22);
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

function initProjectTilt() {
  if (!hasFinePointer() || prefersReduced()) return;
  document.querySelectorAll('.project-media').forEach((card) => {
    card.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease';
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * 4).toFixed(2);
      const ry = (px * 4).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01, 1.01, 1.01)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function initBuenosAiresClock() {
  const el = document.getElementById('ar-time');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const tick = () => {
    el.textContent = `Buenos Aires · ${fmt.format(new Date())} hs`;
  };
  tick();
  setInterval(tick, 30000);
}

export function initMotion() {
  initScrollProgressAndNav();
  initSpotlights();
  initMagnetic();
  initProjectTilt();
  initBuenosAiresClock();
}
