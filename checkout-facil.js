(() => {
  'use strict';
  if (!/^\/checkout(?:\/|$)/.test(location.pathname)) return;
  function init() {
    const root = document.getElementById('checkout');
    if (!root || root.dataset.ecmCheckout === '1') return;
    root.dataset.ecmCheckout = '1';
    function enhance() {
      const email = root.querySelector('#contact_email');
      if (email) {
        email.setAttribute('autocomplete', 'email');
        email.setAttribute('inputmode', 'email');
        email.setAttribute('autocapitalize', 'none');
        email.setAttribute('spellcheck', 'false');
      }
      const zip = root.querySelector('#shipment_zip_code');
      if (zip) {
        zip.setAttribute('autocomplete', 'postal-code');
        zip.setAttribute('inputmode', 'numeric');
      }
    }
    enhance();
    new MutationObserver(enhance).observe(root, {childList:true, subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
