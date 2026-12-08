/* ECM Performance 1.4 - autocomplete, sin modificar valores ni validaciones */
(() => {
  'use strict';
  const fields = {
    login_email:'username', login_password:'current-password', recover_email:'email',
    register_name:'given-name', register_surname:'family-name', register_email:'email',
    register_phone:'tel', register_password:'new-password', register_repeat_password:'new-password',
    wholesaler_name:'given-name', wholesaler_surname:'family-name', wholesaler_email:'email',
    wholesaler_phone:'tel', wholesaler_password:'new-password', wholesaler_repeat_password:'new-password',
    contact_full_name:'name', contact_email:'email', contact_phone:'tel',
    regret_full_name:'name', regret_email:'email', regret_phone:'tel',
    newsletter_email:'email', 'shipment_cost-cp':'postal-code'
  };
  function apply(root) {
    if (!root.querySelectorAll) return;
    const inputs = root.matches?.('input[id]') ? [root] : root.querySelectorAll('input[id]');
    for (const input of inputs) {
      if (Object.prototype.hasOwnProperty.call(fields,input.id) && !input.hasAttribute('autocomplete') && !['hidden','checkbox','radio','submit','button','file'].includes(input.type)) input.setAttribute('autocomplete',fields[input.id]);
    }
  }
  function init() {
    apply(document);
    new MutationObserver(records => {
      for (const record of records) for (const node of record.addedNodes) if (node.nodeType === 1) apply(node);
    }).observe(document.body,{childList:true,subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
