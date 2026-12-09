/* ECM 2.3: optimización experimental de imágenes principales y eventos táctiles. */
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
    seen.add(img);
    // Mantener un margen de una pantalla para evitar retrasos al desplazarse.
    if (r.top >= innerHeight * 2) {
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
  function finish() { scan(document); observer.disconnect(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', finish, {once:true});
  else finish();
})();
