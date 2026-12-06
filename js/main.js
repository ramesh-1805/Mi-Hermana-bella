/**
 * Maison Ámbar — Punto de Entrada Principal (Inicialización Ordenada)
 */
(() => {
  'use strict';

  document.documentElement.classList.replace('no-js', 'js');

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const app = window.MaisonAmbar || {};
  app.initHeaderAndNav?.();
  app.initHeroVideo?.();
  app.initBentoFilters?.();
  app.initReviewsMarquee?.();
  app.initModalsAndBooking?.();
})();
