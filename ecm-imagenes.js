(function () {
  'use strict';
  if (location.pathname !== '/' || window.ECM_IMAGENES === false) return;
  const base = 'https://cdn.jsdelivr.net/gh/AletzLuthien/elcubomagicomdf@11aebf8ac7f2a7dc70cb17a7339da312028c85fd/imagenes/';
  const banner = 'c7b22338f4f4522a02b171d14349876767372d315814d58e660cbf1ecbd8b2ed433790.jpg';
  const allowed = new Set(['0ed30b5f3c86594074b17f8d5df0c639497a7c05bc1fa4d8b2c57b6b6560b505433790.jpg','419e7251f1774ce577ee01a366a656ce62544480f936719f1bbeca84cfaedfac433790.jpg','145fe4b481f65db302e796051195b09860ce997c73ce9fd8ef44f3491a177a2b433790.jpg','42dac1f26202f1344a8f9b40445f33ec495ce3c37308d07f3817c65d1afee9f0433790.jpg','a97d927946eb6003913131129d8e5a480f65b93c1c0be880caab14666f17f2fe433790.jpg','cd8e005ea45bcb42a6b8d19e8aefbe6f3708c03660fa9876411d39d1ac5eaafd433790.jpg']);
  const heroName = 'banner-exhibidores-autos-a-escala';
  const heroSet = base+heroName+'-800.webp 800w, '+base+heroName+'-1920.webp 1920w';
  const heroSizes = '(max-width: 767px) calc(100vw - 30px), 1100px';
  const preload = document.createElement('link');
  preload.rel='preload'; preload.as='image'; preload.type='image/webp';
  preload.setAttribute('imagesrcset',heroSet); preload.setAttribute('imagesizes',heroSizes); preload.setAttribute('fetchpriority','high');
  document.head.appendChild(preload);
  const seen = new WeakSet();
  function replace(img, name, hero) {
    if(seen.has(img)) return;
    seen.add(img);
    const original = img.getAttribute('src');
    const oldSet = img.getAttribute('srcset'), oldSizes = img.getAttribute('sizes');
    img.addEventListener('error',function fallback(){
      img.removeAttribute('srcset'); img.removeAttribute('sizes');
      if(oldSizes !== null) img.setAttribute('sizes',oldSizes);
      if(oldSet !== null) img.setAttribute('srcset',oldSet);
      img.setAttribute('src',original);
    },{once:true});
    img.loading=hero?'eager':'lazy'; img.fetchPriority=hero?'high':'low';
    img.sizes=hero?heroSizes:'(max-width: 767px) 45vw, 360px';
    img.srcset=hero?heroSet:base+name+'-400.webp 400w, '+base+name+'-600.webp 600w';
    img.src=base+name+(hero?'-800.webp':'-400.webp');
  }
  function inspect(img) {
    if(seen.has(img)) return;
    let url; try {url=new URL(img.getAttribute('src')||'',location.href);} catch(e){return;}
    if(url.hostname!=='d22fxaf9t8d39k.cloudfront.net') return;
    const file=url.pathname.split('/').pop();
    if(img.matches('.block-carrousel__image') && file===banner){replace(img,heroName,true);return;}
    if(!img.matches('.block-composed-images__item-image') || !allowed.has(file)) return;
    const a=img.closest('a'); if(!a) return;
    const path=decodeURIComponent(new URL(a.href,location.href).pathname).toLowerCase();
    let name;
    if(/blister/.test(path)) name='blisteros-hot-wheels';
    else if(/combinad|mixta/.test(path)) name='repisas-combinadas';
    else if(/otras[-_/ ]?escalas/.test(path)) name='repisas-otras-escalas';
    else if(/exhibidor/.test(path)) name='exhibidores-autos-a-escala';
    else if(/1[-_:/.]?64|hot[-_ ]?wheels/.test(path)) name='repisas-hot-wheels-1-64';
    else if(/1[-_:/.]?43/.test(path)) name='repisas-autos-1-43';
    if(name) replace(img,name,false);
  }
  function scan(root){if(root.nodeType!==1)return;if(root.matches('img'))inspect(root);root.querySelectorAll('img.block-carrousel__image,img.block-composed-images__item-image').forEach(inspect);}
  const observer=new MutationObserver(records=>{for(const r of records)for(const n of r.addedNodes)scan(n);});
  observer.observe(document.documentElement,{childList:true,subtree:true});
  scan(document.documentElement);
  function finish(){scan(document.documentElement);observer.disconnect();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',finish,{once:true});else finish();
})();
