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

    const darkSections = [
      document.getElementById('inicio'),
      document.getElementById('resenas'),
      document.querySelector('.site-footer')
    ].filter(Boolean);

    const navSections = ['carta', 'obrador', 'resenas', 'salon']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const syncScrollState = () => {
      const headerRect = header.getBoundingClientRect();
      const probeY = headerRect.top + headerRect.height * 0.5;

      // 1. Color adaptativo de la barra según el fondo detrás de su centro
      const isOverDark = darkSections.some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom > probeY;
      });
      header.classList.toggle('is-scrolled', !isOverDark);

      // 2. Botón activo sincronizado en el mismo píxel exacto (probeY)
      let activeId = '';
      for (const sec of navSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeId = sec.id;
          break;
        }
      }

      if (!activeId && navSections.length) {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) {
          activeId = navSections[navSections.length - 1].id;
        }
      }

      const activeHref = activeId ? `#${activeId}` : '';
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', Boolean(activeHref) && link.getAttribute('href') === activeHref);
      });
    };

    let scrollTicking = false;
    const onScrollSync = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          syncScrollState();
          scrollTicking = false;
        });
      }
    };

    syncScrollState();
    window.addEventListener('scroll', onScrollSync, { passive: true });
    window.addEventListener('resize', onScrollSync, { passive: true });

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

    // Coreografía bidireccional: re-anima cada sección al bajar y al subir
    const revealEls = document.querySelectorAll('[data-reveal]');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else if (revealEls.length) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            } else {
              const exitedTop = entry.boundingClientRect.top < 0;
              entry.target.setAttribute('data-reveal-dir', exitedTop ? 'from-top' : 'from-bottom');
              entry.target.classList.remove('is-visible');
            }
          });
        },
        { rootMargin: '-4% 0px -4% 0px', threshold: 0.06 }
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

    // Enlaces directos a WhatsApp para pedidos
    const waConfig = app.WHATSAPP_CONFIG;
    if (waConfig) {
      const cleanPhone = String(waConfig.phone || '').replace(/\D/g, '');
      const encodedMsg = encodeURIComponent(waConfig.defaultMessage || '');
      const waUrl = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
      document.querySelectorAll('[data-whatsapp-order]').forEach((link) => {
        link.setAttribute('href', waUrl);
      });
    }
  };
})();
