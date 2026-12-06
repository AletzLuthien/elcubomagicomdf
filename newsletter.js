(()=>{
'use strict';
const key='ecm-newsletter-dismissed', week=604800000;
function init(){
 if(location.pathname!=='/' || document.getElementById('ecm-newsletter-popup')) return;
 try{if(Date.now()-Number(localStorage.getItem(key)||0)<week)return;}catch(e){}
 const form=document.querySelector('#newsletter-form');
 if(!form||!form.querySelector('#newsletter_email')||!form.querySelector('#newsletter-btn'))return;
 const popup=document.createElement('aside'); popup.id='ecm-newsletter-popup'; popup.setAttribute('aria-label','Newsletter de El Cubo Mágico');
 popup.innerHTML='<button type="button" class="ecmn-close" aria-label="Cerrar">×</button><div class="ecmn-brand">EL CUBO MÁGICO MDF</div><h2>¡Tu colección merece más!</h2><p>Suscribite y sé el primero en conocer nuestras novedades.</p><ul><li>Descuentos y promociones exclusivas</li><li>Nuevas repisas y exhibidores</li><li>Ingresos y reposiciones de stock</li></ul><div class="ecmn-form"></div><button type="button" class="ecmn-later">Ahora no, gracias</button><small>Recibí nuestras novedades por correo electrónico.</small>';
 const marker=document.createComment('newsletter original'); form.before(marker);
 const btn=form.querySelector('#newsletter-btn'), email=form.querySelector('#newsletter_email');
 const oldText=btn.innerHTML, oldLabel=btn.getAttribute('data-label'), oldPlaceholder=email.placeholder;
 function close(){try{localStorage.setItem(key,String(Date.now()));}catch(e){} marker.replaceWith(form);btn.innerHTML=oldText;if(oldLabel===null)btn.removeAttribute('data-label');else btn.setAttribute('data-label',oldLabel);email.placeholder=oldPlaceholder;popup.remove();document.removeEventListener('keydown',escape);}
 function escape(e){if(e.key==='Escape')close();}
 popup.querySelector('.ecmn-close').addEventListener('click',close);popup.querySelector('.ecmn-later').addEventListener('click',close);
 btn.textContent='¡QUIERO SUSCRIBIRME!';btn.setAttribute('data-label','¡QUIERO SUSCRIBIRME!');email.placeholder='Tu correo electrónico';
 popup.querySelector('.ecmn-form').append(form);document.body.append(popup);document.addEventListener('keydown',escape);
}
function start(){setTimeout(init,8000);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
