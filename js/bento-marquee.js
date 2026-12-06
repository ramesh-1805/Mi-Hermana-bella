/**
 * Maison Ámbar — Filtrado del Bento Grid y Marquee Accesible de Reseñas
 */
(() => {
  'use strict';

  const app = (window.MaisonAmbar = window.MaisonAmbar || {});

  app.initBentoFilters = function initBentoFilters() {
    const grid = document.getElementById('bento-grid');
    const chips = document.querySelectorAll('.filter-chip');
    const cards = document.querySelectorAll('.bento-card');

    if (!grid || !chips.length || !cards.length) return;

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.dataset.filter || 'all';

        chips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', String(active));
        });

        grid.classList.toggle('is-filtered', filter !== 'all');

        cards.forEach((card) => {
          const categories = (card.dataset.category || '').split(/\s+/);
          const matches = filter === 'all' || categories.includes(filter);
          card.classList.toggle('is-hidden-card', !matches);
        });
      });
    });
  };

  app.initReviewsMarquee = function initReviewsMarquee() {
    const shell = document.getElementById('marquee-shell');
    const toggleBtn = document.getElementById('marquee-toggle');
    const toggleLabel = document.getElementById('marquee-toggle-label');
    const tracks = [
      document.getElementById('marquee-track-primary'),
      document.getElementById('marquee-track-secondary')
    ].filter(Boolean);

    if (!shell || !tracks.length) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Clonado oculto a lectores de pantalla para bucle continuo (-50%)
    if (!motionQuery.matches) {
      tracks.forEach((track) => {
        const originals = Array.from(track.children);
        originals.forEach((card) => {
          const clone = card.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.dataset.marqueeClone = 'true';
          track.appendChild(clone);
        });
      });
    }

    if (toggleBtn && toggleLabel) {
      const syncMarqueeBtn = (paused) => {
        shell.classList.toggle('is-paused', paused);
        toggleBtn.setAttribute('aria-pressed', String(paused));
        toggleBtn.setAttribute(
          'aria-label',
          paused ? 'Reanudar desplazamiento automático de reseñas' : 'Pausar desplazamiento automático de reseñas'
        );
        toggleLabel.textContent = paused ? 'Reanudar reseñas' : 'Pausar reseñas';
      };

      if (motionQuery.matches) {
        syncMarqueeBtn(true);
      }

      toggleBtn.addEventListener('click', () => {
        const isPaused = shell.classList.contains('is-paused');
        syncMarqueeBtn(!isPaused);
      });
    }
  };
})();
