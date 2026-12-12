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

    // Reproducción inteligente de videos del catálogo: SOLO reproduce los visibles en pantalla
    const catalogVideos = Array.from(shell.querySelectorAll('video'));
    catalogVideos.forEach((vid) => {
      vid.muted = true;
      vid.pause();
    });

    if (catalogVideos.length && !motionQuery.matches && 'IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            if (entry.isIntersecting) {
              vid.play().catch(() => {});
            } else if (!vid.paused) {
              vid.pause();
            }
          });
        },
        { threshold: 0.1 }
      );
      catalogVideos.forEach((vid) => videoObserver.observe(vid));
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

    // Efecto cinético continuo 60fps SIN reflow por frame + pausa automática fuera de pantalla
    if (!motionQuery.matches) {
      const rows = shell.querySelectorAll('.marquee-row');
      const ticker = document.querySelector('.benefits-ticker');
      const tickerTrack = ticker ? ticker.querySelector('.benefits-ticker__track') : null;
      let lastY = window.scrollY;
      let resetTimer = 0;

      let scrollDir = -1;
      let scrollBoost = 0;
      let lastTime = performance.now();
      let tickerVisible = true;
      let marqueeVisible = false;
      let rafId = 0;

      const tickerState = tickerTrack
        ? { el: tickerTrack, offset: 0, halfWidth: 0, baseSpeed: 72, parity: 1 }
        : null;
      const trackStates = tracks.map((el, idx) => ({
        el,
        offset: 0,
        halfWidth: 0,
        baseSpeed: idx % 2 === 0 ? 54 : 46,
        parity: idx % 2 === 0 ? 1 : -1
      }));

      // Cachea los anchos solo al cargar y al cambiar tamaño de ventana (cero layout thrashing)
      const measureWidths = () => {
        if (tickerState) tickerState.halfWidth = tickerState.el.scrollWidth / 2;
        trackStates.forEach((st) => {
          st.halfWidth = st.el.scrollWidth / 2;
        });
      };

      measureWidths();
      window.addEventListener('resize', measureWidths, { passive: true });
      window.addEventListener('load', measureWidths, { once: true });

      const stepTrack = (state, dt, boostFactor) => {
        if (state.halfWidth <= 0) return;
        const dir = scrollDir * state.parity;
        state.offset += (dir * state.baseSpeed + scrollBoost * state.parity * boostFactor) * dt;

        if (state.offset <= -state.halfWidth) state.offset += state.halfWidth;
        if (state.offset > 0) state.offset -= state.halfWidth;

        state.el.style.transform = `translate3d(${state.offset.toFixed(1)}px, 0, 0)`;
      };

      const animateAll = (now) => {
        if (!tickerVisible && !marqueeVisible) {
          rafId = 0;
          return;
        }
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (tickerState && tickerVisible) {
          stepTrack(tickerState, dt, 1);
        }

        if (marqueeVisible && !shell.classList.contains('is-paused')) {
          trackStates.forEach((st) => stepTrack(st, dt, 0.85));
        }

        scrollBoost *= Math.pow(0.04, dt);
        rafId = window.requestAnimationFrame(animateAll);
      };

      const ensureLoop = () => {
        if (!rafId && (tickerVisible || marqueeVisible)) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(animateAll);
        }
      };

      if ('IntersectionObserver' in window) {
        const visObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.target === ticker) tickerVisible = entry.isIntersecting;
              if (entry.target === shell) marqueeVisible = entry.isIntersecting;
            });
            ensureLoop();
          },
          { rootMargin: '120px 0px' }
        );
        if (ticker) visObserver.observe(ticker);
        visObserver.observe(shell);
      } else {
        marqueeVisible = true;
        ensureLoop();
      }

      const onScroll = () => {
        const currentY = window.scrollY;
        const rawDelta = currentY - lastY;
        const delta = Math.max(-42, Math.min(42, rawDelta));
        lastY = currentY;

        if (rawDelta > 0) {
          scrollDir = -1;
        } else if (rawDelta < 0) {
          scrollDir = 1;
        }
        scrollBoost = Math.max(-340, Math.min(340, -rawDelta * 5.5));

        if (marqueeVisible) {
          rows.forEach((row, idx) => {
            const dir = idx % 2 === 0 ? -1 : 1;
            row.style.setProperty('--row-skew', `${(delta * 0.045 * dir).toFixed(2)}deg`);
          });
        }

        if (ticker && tickerVisible) {
          ticker.style.setProperty('--ticker-skew', `${(-delta * 0.14).toFixed(2)}deg`);
        }

        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          rows.forEach((row) => row.style.setProperty('--row-skew', '0deg'));
          if (ticker) ticker.style.setProperty('--ticker-skew', '0deg');
        }, 160);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
    }
  };
})();
