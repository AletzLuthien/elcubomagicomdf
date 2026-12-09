/* ECM 2.4: bounded image pass, scoped touch correction. */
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
  const stats = window.ECM24Images = {passes:0, marked:0, ms:0};
  function scan() {
    const start = performance.now();
    const limit = innerHeight * 2;
    const candidates = [];
    // Read all geometry before changing any attributes.
    document.querySelectorAll(selector).forEach(img => {
      if (img.loading === 'lazy' && img.fetchPriority === 'low') return;
      const r = img.getBoundingClientRect();
      if (r.width && r.height && r.top >= limit) candidates.push(img);
    });
    for (const img of candidates) {
      img.loading = 'lazy'; img.fetchPriority = 'low';
    }
    stats.passes++; stats.marked += candidates.length;
    stats.ms += performance.now() - start;
  }
  function ready() { requestAnimationFrame(scan); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, {once:true});
  else ready();
  // One final pass after layout and native carousel initialization.
  if (document.readyState !== 'complete') window.addEventListener('load', () => requestAnimationFrame(scan), {once:true});
  window.__ecmPerformance231Head = true;
  window.__ecmPerformance24Head = true;
})();
