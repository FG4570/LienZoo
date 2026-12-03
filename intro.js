/* Entrada de LIENZOO: una vez por carga del documento, no por ruta interna. */
(async function playLienZooIntro(){
 const root=document.documentElement,overlay=document.querySelector('#lienzoo-intro'),logo=overlay?.querySelector('.intro-logo'),backdrop=overlay?.querySelector('.intro-backdrop'),target=document.querySelector('.site-header .brand img');
 if(!root.classList.contains('intro-active'))return;
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let done=false;const animations=[];
 function finish(){if(done)return;done=true;root.classList.remove('intro-active');animations.forEach(a=>a.cancel());window.removeEventListener('resize',finish);window.removeEventListener('pagehide',finish);window.removeEventListener('pointerdown',finish);window.removeEventListener('keydown',finish);motion.removeEventListener?.('change',finish);}
 if(!logo||!backdrop||!target||motion.matches||typeof logo.animate!=='function'){finish();return;}
 window.addEventListener('resize',finish,{once:true});window.addEventListener('pagehide',finish,{once:true});window.addEventListener('pointerdown',finish,{once:true});window.addEventListener('keydown',finish,{once:true});motion.addEventListener?.('change',finish);
 try{
  if(!logo.complete){await Promise.race([logo.decode(),new Promise((_,reject)=>setTimeout(()=>reject(new Error('logo not ready')),250))]);}
  if(done||!root.classList.contains('intro-active')||!logo.naturalWidth){finish();return;}
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  if(done||!root.classList.contains('intro-active')){finish();return;}
  const start=logo.getBoundingClientRect(),end=target.getBoundingClientRect();
  if(!start.width||!end.width||!end.height){finish();return;}
  // Match the actual SVG content inside the header image's object-fit:contain box.
  const ratio=logo.naturalWidth/logo.naturalHeight;
  const visibleWidth=Math.min(end.width,end.height*ratio);
  const dx=end.left+end.width/2-(start.left+start.width/2),dy=end.top+end.height/2-(start.top+start.height/2),scale=visibleWidth/start.width;
  const travel=logo.animate([{transform:'translate(0px, 0px) scale(1)'},{transform:'translate('+dx+'px, '+dy+'px) scale('+scale+')'}],{delay:160,duration:690,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
  const fade=backdrop.animate([{opacity:1},{opacity:0}],{delay:230,duration:620,easing:'ease-in-out',fill:'both'});
  animations.push(travel,fade);
  await Promise.all([travel.finished,fade.finished]);finish();
 }catch(error){finish();}
})();
