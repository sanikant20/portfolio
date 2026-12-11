const sections = [
  'navbar',
  'hero',
  'projects',
  'about',
  'skills',
  'experience',
  'education',
  'contact',
  'footer',
];

async function loadSections() {
  const app = document.getElementById('app');
  try {
    const html = await Promise.all(
      sections.map(async (name) => {
        const res = await fetch(`sections/${name}.html`);
        if (!res.ok) throw new Error(`Failed to load ${name}.html`);
        return res.text();
      })
    );
    app.innerHTML = html.join('');
    app.setAttribute('aria-busy', 'false');
  } catch (err) {
    app.innerHTML = '<div class="wrap" style="padding:6rem 0"><p>Could not load the page content. Please refresh.</p></div>';
    app.setAttribute('aria-busy', 'false');
    return;
  }
  init();
}

function init() {
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header scroll border
  const header = $('.site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = $('.nav-toggle');
  const menu = $('.nav-menu');
  const closeMenu = () => {
    if (!toggle || !menu) return;
    toggle.classList.remove('is-open');
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  };
  const openMenu = () => {
    if (!toggle || !menu) return;
    toggle.classList.add('is-open');
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.contains('is-open') ? closeMenu() : openMenu();
    });

    $$('.nav-menu a').forEach((a) => a.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (menu.classList.contains('is-open') && !menu.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  // Reveal on scroll
  const revealItems = $$('.reveal');
  if (reduceMotion) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Smooth anchor scroll with header offset
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? 'auto' : 'smooth' });
      history.pushState(null, '', id);
    });
  });

  // Contact form
  const form = $('#contact-form');
  const note = $('#form-note');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      const original = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = 'Sending...';
      if (note) { note.textContent = ''; note.className = 'form-note'; }

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          form.reset();
          if (note) { note.textContent = 'Message sent. I\'ll get back to you soon.'; note.classList.add('success'); }
          btn.innerHTML = original;
          btn.disabled = false;
        } else {
          throw new Error('Request failed');
        }
      } catch (_) {
        if (note) { note.textContent = 'Something went wrong. You can email me directly instead.'; note.classList.add('error'); }
        btn.innerHTML = original;
        btn.disabled = false;
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadSections);
} else {
  loadSections();
}
