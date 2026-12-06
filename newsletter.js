(()=>{
'use strict';
const key='ecm-newsletter-dismissed', subscribed='ecm-newsletter-subscribed', week=604800000;
function init(){
 if(location.pathname!=='/' || document.getElementById('ecm-newsletter-popup')) return;
 try{if(localStorage.getItem(subscribed))return;if(Date.now()-Number(localStorage.getItem(key)||0)<week)return;}catch(e){}
 const form=document.querySelector('#newsletter-form');
 if(!form||!form.querySelector('#newsletter_email')||!form.querySelector('#newsletter-btn'))return;
 const popup=document.createElement('aside'); popup.id='ecm-newsletter-popup'; popup.setAttribute('aria-label','Newsletter de El Cubo Mágico');
 popup.innerHTML='<button type="button" class="ecmn-close" aria-label="Cerrar">×</button><div class="ecmn-head"><div class="ecmn-brand">EL CUBO MÁGICO MDF</div><span class="ecmn-mail" aria-hidden="true">✉</span></div><h2>¡Tu colección merece más!</h2><p>Suscribite y recibí beneficios exclusivos.</p><ul><li>Descuentos y promociones</li><li>Nuevos productos y reposiciones</li></ul><div class="ecmn-form"></div><button type="button" class="ecmn-later">Ahora no, gracias</button>';
 const marker=document.createComment('newsletter original'); form.before(marker);
 const btn=form.querySelector('#newsletter-btn'), email=form.querySelector('#newsletter_email');
 const oldText=btn.innerHTML, oldLabel=btn.getAttribute('data-label'), oldPlaceholder=email.placeholder;
 let observer, timer, pending=false, done=false, closed=false;
 function close(){if(closed)return;closed=true;observer?.disconnect();clearTimeout(timer);try{localStorage.setItem(key,String(Date.now()));}catch(e){} if(marker.parentNode)marker.replaceWith(form);btn.innerHTML=oldText;if(oldLabel===null)btn.removeAttribute('data-label');else btn.setAttribute('data-label',oldLabel);email.placeholder=oldPlaceholder;document.body.classList.remove("ecmn-newsletter-open");popup.classList.add("ecmn-out");setTimeout(()=>popup.remove(),220);document.removeEventListener('keydown',escape);}
 function escape(e){if(e.key==='Escape')close();}
 popup.querySelector('.ecmn-close').addEventListener('click',close);popup.querySelector('.ecmn-later').addEventListener('click',close);
 btn.textContent='¡QUIERO SUSCRIBIRME!';btn.setAttribute('data-label','¡QUIERO SUSCRIBIRME!');email.placeholder='Tu correo electrónico';
 const logo=[...document.querySelectorAll('header img, .header img, img[class*="logo"], img[alt*="Cubo" i]')].find(i=>/logo|cubo/i.test([i.className,i.alt,i.src,i.parentElement?.className].join(' ')) && i.naturalWidth>0);
 if(logo){const img=document.createElement('img');img.src=logo.currentSrc||logo.src;img.alt='El Cubo Mágico MDF';popup.querySelector('.ecmn-brand').replaceChildren(img);}
 function success(){if(done||closed)return;done=true;observer.disconnect();try{localStorage.setItem(subscribed,'1');}catch(e){} if(marker.parentNode)marker.replaceWith(form);btn.innerHTML=oldText;if(oldLabel===null)btn.removeAttribute('data-label');else btn.setAttribute('data-label',oldLabel);email.placeholder=oldPlaceholder;popup.innerHTML='<div class="ecmn-thanks" role="status"><span aria-hidden="true">✓</span><h2>¡Gracias por suscribirte!</h2><p>Ya sos parte de nuestra comunidad de coleccionistas.</p><p>Pronto recibirás nuestras novedades y promociones exclusivas.</p><button type="button" class="ecmn-continue">SEGUIR COMPRANDO</button></div>';popup.querySelector('button').addEventListener('click',close);timer=setTimeout(close,5000);}
 observer=new MutationObserver(records=>{if(!pending||done||closed)return;for(const r of records){const nodes=r.type==='characterData'?[r.target]:[...r.addedNodes];for(const n of nodes){const t=(n.textContent||'').trim();if(t.length<400 && /te has subscripto a nuestro newsletter satisfactoriamente|suscripci[oó]n (exitosa|realizada correctamente|confirmada)|te (has )?suscribiste correctamente|te has suscrito correctamente|gracias por suscribirte|suscripto correctamente|suscrito correctamente/i.test(t)){success();return;}}}});
 form.addEventListener('submit',()=>{if(email.value.trim()&&email.checkValidity())pending=true;},true);
 btn.addEventListener('click',()=>{if(email.value.trim()&&email.checkValidity())pending=true;},true);
 observer.observe(popup,{childList:true,subtree:true,characterData:true});
 popup.querySelector('.ecmn-form').append(form);document.body.append(popup);document.body.classList.add("ecmn-newsletter-open");document.addEventListener('keydown',escape);
}
function start(){setTimeout(init,8000);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
