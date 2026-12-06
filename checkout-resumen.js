(() => {
 'use strict';
 if (!/^\/checkout(?:\/|$)/.test(location.pathname) || window.ecmResumenV4) return;
 window.ecmResumenV4 = true;
 const mobile = matchMedia('(max-width:959px)');
 let panel, signature = '', scheduled = false;
 function update(){
  scheduled=false;
  const root=document.getElementById('checkout');
  const remove=()=>{if(panel)panel.remove();panel=null;signature='';};
  if(!root || !mobile.matches){remove();return;}
  const source=root.querySelector('#cart-sidenav .checkout__detail-container');
  const fields=root.querySelector('.checkout__fields');
  if(!source || !fields || !/\btotal\b/i.test(source.textContent) || !source.textContent.includes('$')){remove();return;}
  const button=fields.querySelector('#step-2, #step-1');
  // Insert outside the original form, before its submit row when possible.
  const row=button && button.closest('.uk-grid');
  const safeRow=row && !row.querySelector('input,select,textarea') && row.contains(button);
  const target=safeRow?row:null;
  if(!panel || !panel.isConnected){panel=document.createElement('section');panel.id='ecm-resumen-v4';panel.setAttribute('aria-label','Resumen de mi compra');signature='';}
  if(target){if(panel.nextElementSibling!==target)target.before(panel);}
  else if(panel.parentElement!==fields || panel!==fields.lastElementChild)fields.append(panel);
  const next=source.innerHTML;
  if(next===signature)return;
  const clone=source.cloneNode(true);
  for(const el of [clone,...clone.querySelectorAll('*')]){
   for(const attr of [...el.attributes])if(/^(id|on.*|uk-.*|data-uk-.*|aria-controls|for)$/i.test(attr.name))el.removeAttribute(attr.name);
  }
  clone.querySelectorAll('script,style,iframe,form,button,input,select,textarea').forEach(el=>el.remove());
  clone.querySelectorAll('a').forEach(el=>el.replaceWith(...el.childNodes));
  panel.replaceChildren(clone);signature=next;
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
 function init(){const root=document.getElementById('checkout');if(!root)return;new MutationObserver(records=>{if(records.some(r=>!panel||!panel.contains(r.target)))schedule();}).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','style','hidden']});mobile.addEventListener('change',schedule);schedule();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
