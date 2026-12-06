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

    if (!video || !toggleBtn || !toggleIcon || !toggleLabel) return;

    const PAUSE_SVG =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
    const PLAY_SVG =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>';

    const updateButtonUI = (isPaused) => {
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
  };
})();
