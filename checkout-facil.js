(() => {
  'use strict';
  if (!/^\/checkout(?:\/|$)/.test(location.pathname)) return;
  const fields = {
    contact_email: {autocomplete:'email',inputmode:'email',autocapitalize:'none',spellcheck:'false'},
    shipment_zip_code: {autocomplete:'postal-code',inputmode:'numeric'},
    contact_name: {autocomplete:'given-name'},
    contact_surname: {autocomplete:'family-name'},
    contact_identification_number: {inputmode:'numeric'},
    contact_phone: {autocomplete:'tel',inputmode:'tel'},
    shipment_street_name: {autocomplete:'address-line1'},
    shipment_city: {autocomplete:'address-level2'},
    shipment_state: {autocomplete:'address-level1'}
  };
  function init() {
    const root = document.getElementById('checkout');
    if (!root || root.dataset.ecmCheckout === '1') return;
    root.dataset.ecmCheckout = '1';
    function enhance() {
      for (const [id, attrs] of Object.entries(fields)) {
        const el = root.querySelector('#' + id);
        if (!el || !el.matches('input, select')) continue;
        for (const [key, value] of Object.entries(attrs)) {
          if (el.getAttribute(key) !== value) el.setAttribute(key, value);
        }
      }
    }
    enhance();
    new MutationObserver(enhance).observe(root, {childList:true, subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
