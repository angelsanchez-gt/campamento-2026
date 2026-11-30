// Pestañas de días
const tabs=[...document.querySelectorAll('[role=tab]')];
tabs.forEach(t=>t.addEventListener('click',()=>{
  tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
}));
// Lista de equipaje con progreso
const boxes=[...document.querySelectorAll('.bring input')],prog=document.getElementById('prog');
let saved=[];try{saved=JSON.parse(localStorage.getItem('camp-llevar')||'[]')}catch(e){}
boxes.forEach((b,i)=>{b.checked=!!saved[i];b.addEventListener('change',upd)});
function upd(){
  const done=boxes.filter(b=>b.checked).length,p=Math.round(done/boxes.length*100);
  prog.style.width=p+'%';prog.parentElement.setAttribute('aria-valuenow',p);
  try{localStorage.setItem('camp-llevar',JSON.stringify(boxes.map(b=>b.checked)))}catch(e){}
}
upd();
// Fotos ampliadas
const lb=document.getElementById('lb'),box=document.getElementById('lbbox');
document.querySelectorAll('#gal .ph').forEach(p=>p.addEventListener('click',()=>{
  const img=p.querySelector('img');box.innerHTML=img?'<img src="'+img.src+'" alt="'+(img.alt||'')+'">':'<p>'+p.textContent+'</p>';lb.classList.add('open');
}));
lb.addEventListener('click',()=>lb.classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});
// Sección activa en el menú
const links=[...document.querySelectorAll('nav a:not(.go)')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section').forEach(s=>io.observe(s));
const payBtn=document.getElementById('payBtn'),payInfo=document.getElementById('payInfo');
payBtn.addEventListener('click',()=>{
  const open=payInfo.hidden;payInfo.hidden=!open;payBtn.setAttribute('aria-expanded',open);
  payBtn.textContent=open?'Ocultar datos de pago':'Pagar inscripción o anticipo';
});
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',()=>{
  const txt=document.getElementById(b.dataset.copy).textContent.trim();
  const ok=()=>{b.textContent='¡Copiado!';setTimeout(()=>b.textContent='Copiar',1500)};
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(ok).catch(()=>{});else ok();
}));
