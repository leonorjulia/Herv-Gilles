/* Hervé Gilles — Developer by SRM卝SAMIヅ */
const nav=document.querySelector('.navbar');const onS=()=>nav.classList.toggle('scrolled',scrollY>40);addEventListener('scroll',onS);onS();
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
/* In-page YouTube player (no new tab) */
const modal=document.getElementById('videoModal');
if(modal){const fr=modal.querySelector('iframe');const bm=new bootstrap.Modal(modal);
document.querySelectorAll('[data-video]').forEach(b=>b.addEventListener('click',()=>{fr.src=`https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0`;bm.show()}));
modal.addEventListener('hidden.bs.modal',()=>fr.src='');}
const f=document.getElementById('contactForm');
if(f)f.addEventListener('submit',async e=>{e.preventDefault();const s=document.getElementById('formStatus');s.textContent='Sending…';
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
if(r.ok){s.textContent='Message sent. Thank you — Hervé will reply soon.';f.reset()}else s.textContent='The message could not be sent. Check that the Formspree form ID is set, then try again.'}
catch{s.textContent='No connection. Check your internet and try again.'}});

/* Video carousels */
document.querySelectorAll('.vc-wrap').forEach(w=>{const t=w.querySelector('.vc-track');
w.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>t.scrollBy({left:t.clientWidth*0.8*(+b.dataset.dir),behavior:'smooth'})));});
/* Inline main player (Music page) */
const mp=document.getElementById('mainPlayer');
document.querySelectorAll('[data-inline]').forEach(b=>b.addEventListener('click',()=>{
mp.src=`https://www.youtube-nocookie.com/embed/${b.dataset.inline}?autoplay=1&rel=0`;
document.querySelectorAll('[data-inline]').forEach(x=>x.classList.toggle('on',x===b));
mp.closest('section').scrollIntoView({behavior:'smooth'});}));
/* Reading progress (blog posts) */
const pb=document.querySelector('.progress-bar-top');
if(pb)addEventListener('scroll',()=>{const h=document.documentElement;pb.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'});
