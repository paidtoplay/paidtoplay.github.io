(()=>{const d=document,$=s=>d.querySelector(s),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const b=$('.menu'),n=$('#nav');if(b&&n){const set=o=>{n.classList.toggle('open',o);d.body.classList.toggle('menuopen',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')};
b.addEventListener('click',()=>set(!n.classList.contains('open')));d.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
d.addEventListener('click',e=>{if(n.classList.contains('open')&&!n.contains(e.target)&&!b.contains(e.target))set(false)})}
const mt=$('.mtog'),mg=$('#mega');if(mt&&mg){mt.addEventListener('click',()=>{const o=!mg.classList.contains('open');mg.classList.toggle('open',o);mt.setAttribute('aria-expanded',o)});
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&mg.classList.contains('open')){mg.classList.remove('open');mt.setAttribute('aria-expanded','false');mt.focus()}})}
const top=$('#top'),tt=$('#totop');let tk=0;const sc=()=>{tk=0;const y=scrollY;top&&top.classList.toggle('scrolled',y>8);tt&&tt.classList.toggle('show',y>700)};addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(sc)}},{passive:true});sc();
d.querySelectorAll('.railw').forEach(w=>{const r=w.querySelector('.rail');w.querySelectorAll('.rbtn').forEach(x=>x.addEventListener('click',()=>r.scrollBy({left:(x.classList.contains('prev')?-1:1)*r.clientWidth*.85,behavior:RM?'auto':'smooth'})))});
const f=$('#subf');if(f){const m=$('#submsg'),say=(t,ok)=>{m.textContent=t;m.className='submsg '+(ok?'ok':'err')};f.addEventListener('submit',async e=>{e.preventDefault();
const em=f.email.value.trim();if(f.website.value)return say('Thanks! You are on the list.',1);
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){f.email.focus();return say('Please enter a valid email address.')}
if(!f.consent.checked){f.consent.focus();return say('Please tick the box to agree to receive emails.')}
const bt=f.querySelector('button');bt.disabled=true;say('Sending...',1);
try{const p=new URLSearchParams({action:'subscribe',email:em,consent:'yes',source:'website',page:location.pathname});
await fetch('https://script.google.com/macros/s/AKfycbx0zNeTqr4KNcx2KNIyJbfoQBFLt03O2cr6fAtvx9mlHqUlqSfvFhUov6Q856dDg39t/exec',{method:'POST',mode:'no-cors',body:p});f.reset();say('Thanks! You are on the list for game news and reward tips.',1)}
catch(_){say('Sorry, that did not go through. Please check your connection and try again.')}finally{bt.disabled=false}})}
const ck=$('#cookie'),K='ptp-consent';const ask=()=>{if(ck)ck.hidden=false};let c=null;try{c=localStorage.getItem(K)}catch(_){}
const apply=v=>{(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=v==='1'?0:1};if(c)apply(c);else setTimeout(ask,1200);
ck&&ck.addEventListener('click',e=>{const v=e.target.closest('[data-c]');if(!v)return;try{localStorage.setItem(K,v.dataset.c)}catch(_){}apply(v.dataset.c);ck.hidden=true});
const cp=$('#cpref');cp&&cp.addEventListener('click',ask);
const fx=$('#fx');if(fx&&!RM&&innerWidth>600){for(let i=0;i<10;i++){const e=d.createElement('i');e.className='fl'+(i%3==2?' d':'');e.style.left=Math.random()*100+'%';e.style.animationDuration=16+Math.random()*16+'s';e.style.animationDelay=-Math.random()*25+'s';fx.appendChild(e)}}
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))})();
