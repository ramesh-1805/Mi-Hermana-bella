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
          clone.querySelectorAll('video').forEach((vid) => {
            vid.muted = true;
            vid.play().catch(() => {});
          });
        });
      });
    }

    if (toggleBtn && toggleLabel) {
      const syncMarqueeBtn = (paused) => {
        shell.classList.toggle('is-paused', paused);
        toggleBtn.setAttribute('aria-pressed', String(paused));
        toggleBtn.setAttribute(
          'aria-label',
          paused ? 'Reanudar desplazamiento automático de la galería' : 'Pausar desplazamiento automático de la galería'
        );
        toggleLabel.textContent = paused ? 'Reanudar galería' : 'Pausar galería';
      };

      if (motionQuery.matches) {
        syncMarqueeBtn(true);
      }

      toggleBtn.addEventListener('click', () => {
        const isPaused = shell.classList.contains('is-paused');
        syncMarqueeBtn(!isPaused);
      });
    }

    // Efecto cinético continuo con cambio de dirección al subir/bajar (cinta rosa + catálogo de tortas)
    if (!motionQuery.matches) {
      const rows = shell.querySelectorAll('.marquee-row');
      const ticker = document.querySelector('.benefits-ticker');
      const tickerTrack = ticker ? ticker.querySelector('.benefits-ticker__track') : null;
      let lastY = window.scrollY;
      let resetTimer = 0;

      // Dirección global sincronizada con el scroll (bajar = -1, subir = +1)
      let scrollDir = -1;
      let scrollBoost = 0;
      let lastTime = performance.now();

      // Estado independiente para la cinta rosa y cada fila del catálogo
      const tickerState = tickerTrack ? { el: tickerTrack, offset: 0, baseSpeed: 72, parity: 1 } : null;
      const trackStates = tracks.map((el, idx) => ({
        el,
        offset: 0,
        baseSpeed: idx % 2 === 0 ? 54 : 46,
        parity: idx % 2 === 0 ? 1 : -1 // fila 1 y fila 2 siempre en sentidos opuestos
      }));

      const animateAll = (now) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        const stepTrack = (state, boostFactor) => {
          const halfWidth = state.el.scrollWidth / 2;
          if (halfWidth <= 0) return;

          const dir = scrollDir * state.parity;
          state.offset += (dir * state.baseSpeed + scrollBoost * state.parity * boostFactor) * dt;

          if (state.offset <= -halfWidth) state.offset += halfWidth;
          if (state.offset > 0) state.offset -= halfWidth;

          state.el.style.transform = `translate3d(${state.offset.toFixed(2)}px, 0, 0)`;
        };

        if (tickerState) {
          stepTrack(tickerState, 1);
        }

        if (!shell.classList.contains('is-paused')) {
          trackStates.forEach((st) => stepTrack(st, 0.85));
        }

        scrollBoost *= Math.pow(0.04, dt);
        window.requestAnimationFrame(animateAll);
      };

      window.requestAnimationFrame(animateAll);

      const onScroll = () => {
        const currentY = window.scrollY;
        const rawDelta = currentY - lastY;
        const delta = Math.max(-42, Math.min(42, rawDelta));
        lastY = currentY;

        if (rawDelta > 0) {
          scrollDir = -1; // bajando
        } else if (rawDelta < 0) {
          scrollDir = 1; // subiendo -> invierte dirección suavemente
        }
        scrollBoost = Math.max(-360, Math.min(360, -rawDelta * 6));

        rows.forEach((row, idx) => {
          const dir = idx % 2 === 0 ? -1 : 1;
          const skew = (delta * 0.045 * dir).toFixed(2);
          row.style.setProperty('--row-skew', `${skew}deg`);
        });

        if (ticker) {
          ticker.style.setProperty('--ticker-skew', `${(-delta * 0.14).toFixed(2)}deg`);
        }

        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          rows.forEach((row) => {
            row.style.setProperty('--row-skew', '0deg');
          });
          if (ticker) {
            ticker.style.setProperty('--ticker-skew', '0deg');
          }
        }, 160);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
    }
  };
})();
