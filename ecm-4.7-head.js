/* ECM 4.7 HEAD: fuentes, imágenes y corrección táctil. */
/* ECM Performance 1.9 - HEAD */
(function () {
    'use strict';
    var home = location.pathname === '/';
    var base = 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/webfonts/';
    var repo = 'https://cdn.jsdelivr.net/gh/AletzLuthien/elcubomagicomdf@';
    var solid = repo + '71b6aa2f882171a22d175857dc58f4dd888ddc38/';
    var brands = repo + '37d5eaa5c1cd3ec8d764303c645456be685f6561/';
    function font(family, weight, url, range) {
        return '@font-face{font-family:"'+family+'";font-style:normal;font-weight:'+weight+';font-display:block;src:url("'+url+'") format("woff2");'+(range?'unicode-range:'+range+';':'')+'}';
    }
    var rules = font('Font Awesome 6 Free',900,base+'fa-solid-900.woff2')+
        font('Font Awesome 6 Free',400,base+'fa-regular-400.woff2')+
        font('Font Awesome 6 Brands',400,base+'fa-brands-400.woff2')+
        font('Font Awesome 6 Free',900,solid+'fa-solid-900-ecm-171.woff2','U+002B,U+0040,U+F002,U+F023,U+F054,U+F068,U+F078,U+F07A,U+F095,U+F0C9,U+F0D1,U+F0E0,U+F1F8,U+F290,U+F3C5')+
        font('Font Awesome 6 Brands',400,brands+'fa-brands-400-ecm.woff2','U+F16D,U+F232,U+F39E');
    rules += font('ECM Icons Solid',900,solid+'fa-solid-900-ecm-171.woff2')+
        font('ECM Icons Brands',400,brands+'fa-brands-400-ecm.woff2');
    rules += ':is(.fas,.fa-solid,.fa:not(.far):not(.fab):not(.fa-regular):not(.fa-brands)):is(.fa-at,.fa-bars,.fa-navicon,.fa-lock,.fa-bag-shopping,.fa-shopping-bag,.fa-phone,.fa-trash,.fa-envelope,.fa-truck,.fa-minus,.fa-subtract,.fa-cart-shopping,.fa-shopping-cart,.fa-location-dot,.fa-map-marker-alt,.fa-magnifying-glass,.fa-search,.fa-chevron-down,.fa-add,.fa-plus,.fa-chevron-right)::before{font-family:"ECM Icons Solid","Font Awesome 6 Free"!important;}';
    rules += ':is(.fab,.fa-brands):is(.fa-facebook-f,.fa-instagram,.fa-whatsapp)::before{font-family:"ECM Icons Brands","Font Awesome 6 Brands"!important;}';
    var style = document.getElementById('ecm-fontawesome-fix') || document.createElement('style');
    style.id = 'ecm-fontawesome-fix';
    if (style.textContent !== rules) style.textContent = rules;
    if (!style.parentNode) document.head.appendChild(style);
    if (!home) return;
    function roboto() {
        document.querySelectorAll('link[rel="stylesheet"]').forEach(function(link){
            if(link.href.includes('fonts.googleapis.com') && link.href.includes('family=Roboto')) link.media='print';
        });
    }
    roboto();
    document.addEventListener('DOMContentLoaded',roboto,{once:true});
    var css = document.createElement('link');
    css.id='ecm-fontawesome-19';
    css.rel='stylesheet';
    css.href=repo+'9deed06c8a81ec7fe1a2a4938f373f1359548b52/ecm-fontawesome-1.9.css';
    css.onload=function(){
        // Keep the subset font declarations last in cascade order.
        document.head.appendChild(style);
        function swap(){
            document.querySelectorAll('link[rel="stylesheet"]').forEach(function(link){
                if(link.href==='https://d2gsyhqn7794lh.cloudfront.net/all.min.css') link.media='print';
            });
        }
        swap();
        if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',swap,{once:true});
        console.info('ECM 1.9: Font Awesome optimizado');
    };
    css.onerror=function(){css.remove();console.warn('ECM 1.9: Se mantiene Font Awesome original');};
    document.head.appendChild(css);
})();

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
  window.__ecmPerformance25Head = true;
})();

window.__ecmPerformance25Head = true;

window.__ecmPerformance27Head = true;

window.__ecmPerformance40Head = true;

window.__ecmPerformance41Head = true;

window.__ecmPerformance42Head = true;

window.__ecmPerformance43Head = true;
window.__ecmPerformance44Head = true;

/* ECM 4.5 — ficha de producto. No modifica URLs, miniaturas ni compras. */
;(() => {
  'use strict';
  function initProduct() {
    const section = document.querySelector('section.product-vip');
    const title = section?.querySelector('.product-vip__title')?.textContent.trim();
    if (!section || !title || section.dataset.ecmGallery45 === '1') return;
    section.dataset.ecmGallery45 = '1';
    if (!document.querySelector('main,[role="main"]')) section.setAttribute('role','main');
    const mainSelector = 'img.product-vip__images-grid-full-image';
    const miniSelector = 'img.product-vip__images-grid-mini-image';
    function label(el, value) {
      if (el && !el.getAttribute('aria-label')?.trim() &&
          !el.getAttribute('aria-labelledby')?.trim() && !el.textContent.trim())
        el.setAttribute('aria-label',value);
    }
    function dimensions(img) {
      // Sólo dimensiones intrínsecas reales; conserva atributos nativos.
      if (!img.naturalWidth || !img.naturalHeight) return;
      if (!img.hasAttribute('width')) img.setAttribute('width',String(img.naturalWidth));
      if (!img.hasAttribute('height')) img.setAttribute('height',String(img.naturalHeight));
    }
    function scan() {
      const main = section.querySelector(mainSelector);
      if (main) {
        if (!main.getAttribute('alt')?.trim()) main.alt = title + ' — imagen del producto';
        if (main.getAttribute('fetchpriority') !== 'high') main.setAttribute('fetchpriority','high');
        if (main.getAttribute('loading') !== 'eager') main.setAttribute('loading','eager');
        dimensions(main);
        label(main.closest('a'),'Ampliar imagen de ' + title);
      }
      section.querySelectorAll(miniSelector).forEach((img,i) => {
        const alt = img.getAttribute('alt')?.trim() || '';
        if (!alt || /^Miniatura de producto\s*-?\s*\d*$/i.test(alt))
          img.alt = title + ' — imagen ' + (i+1);
        // No se cambian las dimensiones de presentación de las miniaturas.
      });
      section.querySelectorAll('.product__vip-images-grid-wrapper [uk-lightbox] > a[href]').forEach((a,i) => {
        label(a, a.contains(main) ? 'Ampliar imagen de ' + title : 'Ver imagen ' + (i+1) + ' de ' + title);
      });
      section.querySelectorAll('button.product-vip__images-scrollarrow-right').forEach(el=>label(el,'Ver siguientes imágenes'));
      section.querySelectorAll('button.product-vip__images-scrollarrow-left').forEach(el=>label(el,'Ver imágenes anteriores'));
    }
    scan();
    const gallery = section.querySelector('.product__vip-images-grid-wrapper');
    if (gallery) {
      // Sólo la galería, sin observar modificaciones propias de aria/alt.
      const observer = new MutationObserver(scan);
      observer.observe(gallery,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
    }
    section.addEventListener('load',e => {
      if (e.target instanceof HTMLImageElement && e.target.matches(mainSelector)) dimensions(e.target);
    },true);
    window.__ecmProduct45 = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',initProduct,{once:true});
  else initProduct();
})();
window.__ecmPerformance45Head = true;

/* ECM 4.6 — categorías. Mantiene UIkit, carrusel, enlaces y precios nativos. */
;(() => {
  'use strict';
  function initCategory() {
    const section = document.querySelector('section.category-feed');
    if (!section || section.dataset.ecmCategory46 === '1') return;
    section.dataset.ecmCategory46 = '1';
    if (!document.querySelector('main,[role="main"]')) section.setAttribute('role','main');
    const selector = 'img.products-feed__product-image';
    const prioritized = new WeakSet();
    function dimensions(img) {
      // No inventar dimensiones y conservar las declaradas por la plataforma.
      if (!img.naturalWidth || !img.naturalHeight) return;
      if (!img.hasAttribute('width')) img.setAttribute('width',String(img.naturalWidth));
      if (!img.hasAttribute('height')) img.setAttribute('height',String(img.naturalHeight));
    }
    function scan() {
      const sort = section.querySelector('select#product_order');
      if (sort && !sort.labels?.length && !sort.getAttribute('aria-label')?.trim() &&
          !sort.getAttribute('aria-labelledby')?.trim())
        sort.setAttribute('aria-label','Ordenar productos');
      const grid = section.querySelector('.products-feed__products');
      if (!grid) return;
      grid.querySelectorAll(selector+'[src]').forEach(dimensions);
      // Sólo las dos primeras tarjetas; no se adelantan las otras imágenes.
      [...grid.children].filter(card=>card.matches('.products-feed__product')).slice(0,2).forEach(card=>{
        if (prioritized.has(card)) return;
        const carousel = card.querySelector('.product-preview-carrousel');
        const img = carousel ?
          carousel.querySelector('.product-preview-carrousel__item.is-active '+selector+'[src]') :
          card.querySelector(selector+'[src]');
        if (!img || img.getAttribute('loading') === 'lazy') return;
        img.setAttribute('fetchpriority','high');
        prioritized.add(card);
      });
    }
    section.addEventListener('load',e=>{
      if (e.target instanceof HTMLImageElement && e.target.matches(selector)) dimensions(e.target);
    },true);
    scan();
    // Un solo escaneo por lote de cambios de contenido; no observa clases ni atributos.
    if (typeof MutationObserver !== 'undefined') {
      let pending = false;
      const observer = new MutationObserver(()=>{
        if (pending) return;
        pending = true;
        requestAnimationFrame(()=>{pending=false;scan();});
      });
      observer.observe(section,{childList:true,subtree:true});
    }
    window.__ecmCategory46 = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',initCategory,{once:true});
  else initCategory();
})();
window.__ecmPerformance46Head = true;

window.__ecmPerformance47Head = true;
