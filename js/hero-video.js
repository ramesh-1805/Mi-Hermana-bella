/**
 * Maison Ámbar — Controlador Accesible del Video Hero y Movimiento Reducido
 */
(() => {
  'use strict';

  const app = (window.MaisonAmbar = window.MaisonAmbar || {});

  app.initHeroVideo = function initHeroVideo() {
    const video = document.getElementById('hero-video');
    const toggleBtn = document.getElementById('video-toggle');
    const toggleIcon = document.getElementById('video-toggle-icon');
    const toggleLabel = document.getElementById('video-toggle-label');

    if (!video) return;

    const PAUSE_SVG =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
    const PLAY_SVG =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>';

    const updateButtonUI = (isPaused) => {
      if (!toggleBtn || !toggleIcon || !toggleLabel) return;
      toggleBtn.setAttribute('aria-pressed', String(isPaused));
      toggleBtn.setAttribute('aria-label', isPaused ? 'Reproducir video de fondo' : 'Pausar video de fondo');
      toggleLabel.textContent = isPaused ? 'Reproducir video' : 'Pausar video';
      toggleIcon.innerHTML = isPaused ? PLAY_SVG : PAUSE_SVG;
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const applyMotionPreference = (prefersReduced) => {
      if (prefersReduced) {
        video.pause();
        updateButtonUI(true);
      } else {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => updateButtonUI(false))
            .catch(() => updateButtonUI(true));
        } else {
          updateButtonUI(video.paused);
        }
      }
    };

    applyMotionPreference(motionQuery.matches);
    motionQuery.addEventListener('change', (e) => applyMotionPreference(e.matches));

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (video.paused) {
          video
            .play()
            .then(() => updateButtonUI(false))
            .catch(() => updateButtonUI(true));
        } else {
          video.pause();
          updateButtonUI(true);
        }
      });
    }

    // Órbita circular rotativa 100% GPU (sin reflow) + pausa automática fuera de pantalla
    const heroSection = document.getElementById('inicio');
    const orbitWrap = document.getElementById('hero-orbit');
    const orbitTiles = Array.from(document.querySelectorAll('[data-orbit-tile]'));

    let heroInView = true;
    let orbitRafId = 0;

    if (orbitTiles.length && orbitWrap) {
      const MAX_TILE_RADIUS = 11;
      const MAX_ICON_RADIUS = 9;
      let orbitRadiusPx = orbitWrap.clientWidth * 0.34;
      let orbitAngle = 0;
      let currentSpeed = 14;
      let targetSpeed = 14;
      let lastOrbitTime = performance.now();

      const positionTiles = () => {
        orbitTiles.forEach((tile, index) => {
          const deg = -90 + index * 60 + orbitAngle;
          const rad = (deg * Math.PI) / 180;
          const ox = Math.cos(rad) * orbitRadiusPx;
          const oy = Math.sin(rad) * orbitRadiusPx;
          tile.style.setProperty('--ox', `${ox.toFixed(1)}px`);
          tile.style.setProperty('--oy', `${oy.toFixed(1)}px`);
        });
      };

      const updateRadius = () => {
        orbitRadiusPx = orbitWrap.clientWidth * 0.34;
        positionTiles();
      };

      updateRadius();
      window.addEventListener('resize', updateRadius, { passive: true });

      if (!motionQuery.matches) {
        const animateOrbit = (now) => {
          if (!heroInView) {
            orbitRafId = 0;
            return;
          }
          const dt = Math.min(0.05, (now - lastOrbitTime) / 1000);
          lastOrbitTime = now;

          currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 5);
          orbitAngle = (orbitAngle + currentSpeed * dt) % 360;
          positionTiles();

          orbitRafId = window.requestAnimationFrame(animateOrbit);
        };

        const startOrbit = () => {
          if (!orbitRafId && heroInView) {
            lastOrbitTime = performance.now();
            orbitRafId = window.requestAnimationFrame(animateOrbit);
          }
        };

        startOrbit();

        orbitWrap.addEventListener('pointerenter', () => {
          targetSpeed = 4.5;
        });
        orbitWrap.addEventListener('pointerleave', () => {
          targetSpeed = 14;
        });

        // Pausa el video del Hero y la órbita cuando el usuario baja de la portada
        if (heroSection && 'IntersectionObserver' in window) {
          const heroObserver = new IntersectionObserver(
            (entries) => {
              heroInView = entries[0].isIntersecting;
              if (heroInView) {
                if (!motionQuery.matches && video.paused) {
                  video.play().catch(() => {});
                }
                startOrbit();
              } else if (!video.paused) {
                video.pause();
              }
            },
            { threshold: 0.01 }
          );
          heroObserver.observe(heroSection);
        }

        orbitTiles.forEach((tile) => {
          tile.addEventListener('pointermove', (event) => {
            const rect = tile.getBoundingClientRect();
            const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

            const dist = Math.hypot(nx, ny);
            const scale = dist > 1 ? 1 / dist : 1;
            const cx = nx * scale;
            const cy = ny * scale;

            tile.style.setProperty('--mx', `${(cx * MAX_TILE_RADIUS).toFixed(2)}px`);
            tile.style.setProperty('--my', `${(cy * MAX_TILE_RADIUS).toFixed(2)}px`);
            tile.style.setProperty('--ix', `${(cx * MAX_ICON_RADIUS).toFixed(2)}px`);
            tile.style.setProperty('--iy', `${(cy * MAX_ICON_RADIUS).toFixed(2)}px`);
            tile.style.setProperty('--rx', `${(-cy * 9).toFixed(2)}deg`);
            tile.style.setProperty('--ry', `${(cx * 9).toFixed(2)}deg`);
          });

          const resetTile = () => {
            tile.style.setProperty('--mx', '0px');
            tile.style.setProperty('--my', '0px');
            tile.style.setProperty('--ix', '0px');
            tile.style.setProperty('--iy', '0px');
            tile.style.setProperty('--rx', '0deg');
            tile.style.setProperty('--ry', '0deg');
          };

          tile.addEventListener('pointerleave', resetTile);
          tile.addEventListener('blur', resetTile);
        });
      }
    }
  };
})();
