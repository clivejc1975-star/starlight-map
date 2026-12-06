/* audit 5 Dec 2026: on an iPad held sideways (about 1180 x 740 inside Safari) the answers of many questions sat below the
   bottom of the screen, so she had to scroll to find them. Every question screen is now shrunk just enough to fit.
   Uses transform (taps and the drawing code both follow transforms). Menus and the writing/drawing pages are left alone. */
(function(){
 const app=document.getElementById('app');let raf=0,cur=1;
 const isQ=()=>!!app.querySelector('#choices,#lkO,#pzO')&&!app.querySelector('canvas');
 function fit(){raf=0;
  if(!isQ()){if(cur!==1){cur=1;app.style.transform='';app.style.marginBottom=''}return}
  const top=app.getBoundingClientRect().top+window.scrollY;let bottom=0;
  for(const e of app.querySelectorAll('*')){const r=e.getBoundingClientRect();if(!r.height||getComputedStyle(e).position==='fixed')continue;
   bottom=Math.max(bottom,top+(r.bottom+window.scrollY-top)/cur)}
  const need=bottom-top+12,room=window.innerHeight-top;
  const s=need>room?Math.max(.6,room/need):1;
  if(Math.abs(s-cur)<.01)return;cur=s;
  app.style.transformOrigin='50% 0';app.style.transform=s<1?`scale(${s.toFixed(3)})`:'';
  app.style.marginBottom=s<1?`${-(need*(1-s)).toFixed(0)}px`:''}
 const ask=()=>{if(!raf)raf=requestAnimationFrame(fit)};
 // 6 Dec: fit in the same microtask as the change (not a frame later), so a question with a picture is never painted
 // or tappable at full size first; and re-fit when a picture finishes loading.
 new MutationObserver(()=>{if(raf){cancelAnimationFrame(raf);raf=0}fit()}).observe(app,{childList:true,subtree:true});
 app.addEventListener('load',()=>{if(raf){cancelAnimationFrame(raf);raf=0}fit()},true);
 addEventListener('resize',ask);addEventListener('orientationchange',ask);
 window.__fit=()=>{fit();return cur};
})();
