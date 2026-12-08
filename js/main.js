(()=>{
 const menu=document.getElementById('menu-toggle'), nav=document.getElementById('nav-shell');
 function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Ouvrir le menu');}
 menu.addEventListener('click',()=>{const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(on));menu.setAttribute('aria-label',on?'Fermer le menu':'Ouvrir le menu');});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
 document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});

 const head=document.getElementById('site-head');
 function updateHead(){
  if(!head)return;
  head.classList.toggle('is-scrolled',window.scrollY>60);
 }
 updateHead();
 window.addEventListener('scroll',updateHead,{passive:true});

 const fab=document.getElementById('mobile-call-fab');
 const contact=document.getElementById('contact');
 if(fab&&contact&&'IntersectionObserver'in window){
  const fabObs=new IntersectionObserver((entries)=>{
   for(const entry of entries){
    fab.classList.toggle('is-hidden',entry.isIntersecting);
   }
  },{threshold:0.05});
  fabObs.observe(contact);
 }
})();
// Entrées discrètes des contenus au défilement, sans masquer le site en cas de JS désactivé.
(()=>{
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const selectors=[
 '.intro-content',
 '.services .section-heading-row',
 '.services-photo',
 '.services-list',
 '.work-heading',
 '.gallery',
 '.approach-copy',
 '.contact-left',
 '.contact-direct'
 ];
 const targets=selectors.map(s=>document.querySelector(s)).filter(Boolean);
 const observer=new IntersectionObserver((entries)=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  }
 },{rootMargin:'0px 0px -35px 0px',threshold:.1});
 for(const target of targets)target.classList.add('enter-on-scroll');
 document.documentElement.classList.add('motion-ready');
 for(const target of targets)observer.observe(target);
})();

(()=>{
 const form=document.getElementById('contact-form');
 if(!form)return;
 const notice=document.getElementById('notice');
 const submitBtn=form.querySelector('button[type="submit"]');
 const initialBtnHtml=submitBtn?submitBtn.innerHTML:'';

 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const botcheck=form.querySelector('input[name="botcheck"]');
  if(botcheck&&botcheck.checked)return;

  if(submitBtn){
   submitBtn.disabled=true;
   submitBtn.textContent='Envoi en cours…';
  }
  if(notice){
   notice.hidden=true;
   notice.classList.remove('is-error','is-success');
  }

  try{
   const payload=Object.fromEntries(new FormData(form).entries());
   const res=await fetch('https://api.web3forms.com/submit',{
    method:'POST',
    headers:{
     'Content-Type':'application/json',
     Accept:'application/json'
    },
    body:JSON.stringify(payload)
   });
   const data=await res.json().catch(()=>({}));
   if(!res.ok||data.success!==true){
    throw new Error(data.message||'Erreur lors de l’envoi.');
   }
   form.reset();
   if(notice){
    notice.hidden=false;
    notice.classList.add('is-success');
    notice.textContent='Merci, votre message a bien été envoyé. Patricia vous répondra dans les meilleurs délais.';
   }
  }catch(err){
   if(notice){
    notice.hidden=false;
    notice.classList.add('is-error');
    notice.textContent='L’envoi n’a pas pu aboutir pour le moment. Vous pouvez appeler le 06 22 39 08 95 ou écrire à caphorizonservices@gmail.com.';
   }
  }finally{
   if(submitBtn){
    submitBtn.disabled=false;
    submitBtn.innerHTML=initialBtnHtml;
   }
  }
 });
})();
