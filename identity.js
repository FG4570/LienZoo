/* Graphic accents from LienZoo's visual identity. Decorative and locally scoped. */
function setupIdentityAccents(){
 const shapes={
  stroke:'<path d="M12 66C-1 91 24 96 37 68L57 23C68 2 84 5 76 25L55 70C48 89 66 81 85 60L110 32C129 10 146 24 132 43L105 74C87 99 120 100 151 78" fill="none" stroke="#ef83ee" stroke-width="17" stroke-linecap="square" stroke-linejoin="round"/>',
  ring:'<path d="M65 13C96 18 101 55 83 76C61 101 23 86 18 60C12 34 33 10 65 13Z" fill="none" stroke="#b33dae" stroke-width="20"/>',
  star:'<path d="M45 3L63 4L61 30L80 9L93 22L72 42L99 42L99 60L72 58L93 79L80 92L61 70L62 98L43 98L44 72L25 94L11 80L33 60L5 61L4 42L32 43L12 23L25 10L45 31Z" fill="#7fd6d2"/>',
  arrows:'<path d="M13 20Q5 12 13 7Q18 4 23 9L43 29Q48 34 43 39L23 60Q17 65 12 60Q8 56 13 51L28 34ZM47 20Q39 12 47 7Q52 4 57 9L77 29Q82 34 77 39L57 60Q51 65 46 60Q42 56 47 51L62 34Z" fill="none" stroke="#a50ac2" stroke-width="6" stroke-linejoin="round"/>',
  square:'<path d="M27 9L87 31L65 90L7 68Z" fill="none" stroke="#b33dae" stroke-width="16" stroke-linejoin="round"/>'
 };
 const boxes={stroke:'0 0 165 110',ring:'0 0 110 110',star:'0 0 104 104',arrows:'0 0 88 70',square:'0 0 104 104'};
 function add(host,kind,position){
  if(!host||host.querySelector('.identity-'+kind))return;
  host.classList.add('identity-host');
  const el=document.createElement('span');el.className=`identity-accent identity-${kind} identity-${position}`;
  el.setAttribute('aria-hidden','true');
  el.innerHTML=`<svg viewBox="${boxes[kind]}" focusable="false">${shapes[kind]}</svg>`;
  el.addEventListener('pointerdown',()=>{el.classList.remove('identity-pop');void el.offsetWidth;el.classList.add('identity-pop');});
  el.addEventListener('animationend',()=>el.classList.remove('identity-pop'));
  host.append(el);
 }
 const home=document.querySelector('.hero');
 if(home){
  add(home.querySelector('.hero-art'),'ring','corner');
  add(document.querySelector('#works-title')?.parentElement,'stroke','heading');
  add(document.querySelector('#market-title')?.parentElement,'star','heading');
 }else{
  const route=(location.hash.slice(1)||'/').split('?')[0];
  const kind={'/obras':'stroke','/artistas':'star','/arteferia':'square','/servicios':'arrows'}[route];
  if(kind)add(document.querySelector('.page-intro'),kind,'heading');
 }
 add(document.querySelector('.street-footer-content'),'arrows','footer');
 add(document.querySelector('.street-footer-content'),'square','footer-square');
}
