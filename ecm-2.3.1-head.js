/* ECM 2.3.1: optimización experimental de imágenes principales y eventos táctiles. */
;(() => {
  'use strict';
  if (window.__ecmPerformance23Head || location.pathname !== '/') return;
  window.__ecmPerformance23Head = true;
  if (!window.ECM_TOUCH_FIX) {
    const original = Event.prototype.preventDefault;
    Event.prototype.preventDefault = function () {
      if (this.type === 'touchmove' && !this.cancelable &&
          this.target instanceof Element &&
          this.target.closest('.product-preview-carrousel')) return;
      return original.apply(this, arguments);
    };
    window.ECM_TOUCH_FIX = true;
  }
  const selector = '.block-products-set__product-image[src]:not([data-src])';
  const seen = new WeakSet();
  function apply(img) {
    if (seen.has(img) || !img.matches(selector)) return;
    const r = img.getBoundingClientRect();
    // Sin geometría fiable, conservar la configuración original.
    if (!r.width || !r.height) return;
    // Mantener un margen de una pantalla para evitar retrasos al desplazarse.
    if (r.top >= innerHeight * 2) {
      seen.add(img);
      img.loading = 'lazy';
      img.fetchPriority = 'low';
    }
  }
  function scan(root) {
    if (root.matches?.(selector)) apply(root);
    root.querySelectorAll?.(selector).forEach(apply);
  }
  const observer = new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes)
      if (node.nodeType === 1) scan(node);
  });
  observer.observe(document.documentElement, {childList:true,subtree:true});
  let stopped = false;
  function rescan() { if (!stopped) scan(document); }
  function finish() { rescan(); stopped = true; observer.disconnect(); }
  function ready() {
    rescan();
    requestAnimationFrame(rescan);
    [100, 300, 700, 1500].forEach(ms => setTimeout(rescan, ms));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, {once:true});
  else ready();
  if (document.readyState === 'complete') rescan();
  else window.addEventListener('load', rescan, {once:true});
  setTimeout(finish, 5000);
  window.__ecmPerformance231Head = true;
})();
