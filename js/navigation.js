/**
 * Maison Ámbar — Sticky Header Flotante, Horneado en Vivo, Scroll-Spy y Scroll-Reveal
 */
(() => {
  'use strict';

  const app = (window.MaisonAmbar = window.MaisonAmbar || {});

  app.initHeaderAndNav = function initHeaderAndNav() {
    const header = document.getElementById('site-header');
    const navToggle = document.getElementById('nav-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-drawer__link');

    if (!header) return;

    const syncScrollState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };

    syncScrollState();
    window.addEventListener('scroll', syncScrollState, { passive: true });

    const setMobileMenu = (open) => {
      if (!navToggle || !mobileDrawer) return;
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      mobileDrawer.hidden = !open;
      header.classList.toggle('is-menu-open', open);
    };

    if (navToggle && mobileDrawer) {
      navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
      });

      mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setMobileMenu(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
          setMobileMenu(false);
          navToggle.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth >= 960 && navToggle.getAttribute('aria-expanded') === 'true') {
          setMobileMenu(false);
        }
      });
    }

    // Resaltado activo de secciones al hacer scroll
    const sections = ['carta', 'obrador', 'resenas', 'salon']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
            });
          });
        },
        { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }

    // Coreografía sutil de aparición progresiva en scroll
    const revealEls = document.querySelectorAll('[data-reveal]');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else if (revealEls.length) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }

    // Indicador dinámico de próxima tanda de horneado
    const bakeText = document.getElementById('bake-status-text');
    if (bakeText) {
      const now = new Date();
      const day = now.getDay();
      const minutes = now.getHours() * 60 + now.getMinutes();

      if (day === 1) {
        bakeText.textContent = 'Fermentación · Abrimos martes 09:00';
      } else if (minutes < 9 * 60) {
        bakeText.textContent = '1.ª horneada · Apertura 09:00';
      } else if (minutes < 10 * 60 + 15) {
        bakeText.textContent = 'Recién horneado · Tanda 09:00';
      } else if (minutes < 13 * 60) {
        bakeText.textContent = 'Próxima horneada tibia · 13:00';
      } else if (minutes < 14 * 60 + 15) {
        bakeText.textContent = 'Recién horneado · Tanda 13:00';
      } else if (minutes < 17 * 60) {
        bakeText.textContent = 'Próxima horneada · 17:00';
      } else if (minutes < 18 * 60 + 30) {
        bakeText.textContent = 'Recién horneado · Merienda 17:00';
      } else if (minutes < 20 * 60 + 30) {
        bakeText.textContent = 'Salón abierto hasta las 20:30';
      } else {
        bakeText.textContent = 'Próxima horneada · Mañana 09:00';
      }
    }
  };
})();
