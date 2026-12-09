/* Extraa toolkit pages */
(function(){
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* opened straight from disk (file://)? point folder links at their index.html */
if(location.protocol==='file:')$$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(/^[a-z]+:|^#|^\/\//i.test(h))return;const [p,f]=h.split('#');if(p.endsWith('/')||p==='..')a.setAttribute('href',(p.endsWith('/')?p:p+'/')+'index.html'+(f!==undefined?'#'+f:''))});
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* scroll: progress, hide nav on the way down, mobile dock */
const nav=$('#nav'),prog=$('#progress'),dock=$('#dock'),band=$('#band');let lastY=0;
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  if(prog)prog.style.transform=`scaleX(${h>0?y/h:0})`;
  if(!document.body.classList.contains('menu-open')){nav.classList.toggle('hide',y>lastY+2&&y>480);if(y<lastY-2)nav.classList.remove('hide')}lastY=y;
  if(dock){const br=band?band.getBoundingClientRect().top:1e9;dock.classList.toggle('on',y>innerHeight*.7&&br>innerHeight*.6)}}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* mobile menu */
const burger=$('#burger');
function setMenu(o){document.body.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);nav.classList.remove('hide')}
burger.onclick=()=>setMenu(!document.body.classList.contains('menu-open'));
$$('#mmenu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -5% 0px'});
$$('.rv,.rv-st').forEach(e=>io.observe(e));

/* media: YouTube loads on click, mp4 loops muted with a sound toggle */
$$('.p-media[data-yt]').forEach(m=>{const id=m.dataset.yt,btn=$('.p-play',m);
  const go=()=>{const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;f.title=m.dataset.title||'Video';f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;m.appendChild(f);m.classList.add('live')};
  btn.addEventListener('click',go)});
$$('.p-media[data-mp4]').forEach(m=>{const v=$('video',m),s=$('.p-snd',m),btn=$('.p-play',m);
  const start=(sound)=>{m.classList.add('live');v.muted=!sound;v.controls=!!sound;v.play().catch(()=>{});s.hidden=!!sound};
  if(!RM){v.play().catch(()=>{})}
  btn.addEventListener('click',()=>{v.currentTime=0;start(true)});
  s.addEventListener('click',()=>{v.currentTime=0;start(true)});
  new IntersectionObserver(e=>{if(!e[0].isIntersecting)v.pause();else if(!RM||m.classList.contains('live'))v.play().catch(()=>{})}).observe(m)});
$$('.yt-poster').forEach(i=>i.addEventListener('error',()=>{if(!i.dataset.f){i.dataset.f=1;i.src=i.src.replace('maxresdefault','hqdefault')}}));

/* tabs */
$$('[data-tabs]').forEach(g=>{const tabs=$$('.tab',g),panels=$$('.tpanel',g);
  tabs.forEach((t,i)=>t.addEventListener('click',()=>{tabs.forEach(x=>{x.classList.toggle('on',x===t);x.setAttribute('aria-selected',x===t)});
    panels.forEach((p,j)=>{p.hidden=j!==i;p.classList.remove('pop');if(j===i){void p.offsetWidth;p.classList.add('pop')}})}))});

/* delight: request a demo on WhatsApp */
const df=$('#dform');if(df)df.addEventListener('submit',e=>{e.preventDefault();const n=$('#dName').value.trim(),p=$('#dPhone').value.trim();
  if(!n||p.replace(/\D/g,'').length<10){df.querySelectorAll('input').forEach(i=>{if(!i.value.trim()||(i.id==='dPhone'&&p.replace(/\D/g,'').length<10))i.style.borderColor='#ef4444'});return}
  open(`https://wa.me/917305012124?text=${encodeURIComponent(`Hi Extraa, I'd like to try Extraa Delight.\nName: ${n}\nPhone: ${p}`)}`,'_blank','noopener')});
})();
