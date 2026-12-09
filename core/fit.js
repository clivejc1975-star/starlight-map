/* audit 5 Dec 2026: on an iPad held sideways (about 1180 x 740 inside Safari) the answers of many questions sat below the
   bottom of the screen, so she had to scroll to find them. Every question screen is now shrunk just enough to fit.
   Uses transform (taps and the drawing code both follow transforms). Menus and the writing/drawing pages are left alone. */
(function(){
 const app=document.getElementById('app');let raf=0,cur=1;
 const isQ=()=>!!app.querySelector('#choices,#lkO,#pzO')&&!app.querySelector('canvas');
 // 6 Dec: when a question has a picture and does not fit, shrink the picture first (down to 45% of its size, never below
 // 64px), and only then scale the whole screen. Before this, long answers + a chart hit the 0.6 scale floor and fell off.
 function measure(){const top=app.getBoundingClientRect().top+window.scrollY;let bottom=0;
  for(const e of app.querySelectorAll('*')){const r=e.getBoundingClientRect();if(!r.height||getComputedStyle(e).position==='fixed')continue;
   bottom=Math.max(bottom,top+(r.bottom+window.scrollY-top)/cur)}
  return {need:bottom-top+12,room:window.innerHeight-top}}
 // 8 Dec: a photo's box grows as soon as the browser knows its size, before 'load' fires, and nothing re-fits then
 // (answers were caught below the screen on a slow load). A question photo stays hidden until it has loaded; the load
 // handler shows it and re-fits in the same task, so it is never painted at the wrong size.
 const st=document.createElement('style');st.textContent='#app .pic-img img:not([data-ld]){display:none}';document.head.appendChild(st);
 const mark=()=>{for(const i of app.querySelectorAll('.pic-img img:not([data-ld])'))if(i.complete&&i.naturalWidth)i.dataset.ld=1};
 function fit(){raf=0;mark();
  if(!isQ()){if(cur!==1){cur=1;app.style.transform='';app.style.marginBottom=''}return}
  const pics=[...app.querySelectorAll('.pic svg,.pic-img img')];
  for(const e of pics)if(e.dataset.fitmh){e.style.maxHeight='';delete e.dataset.fitmh}
  let {need,room}=measure();
  if(need>room&&pics.length){const hs=pics.map(e=>e.getBoundingClientRect().height/cur),mins=hs.map(h=>Math.min(h,Math.max(64,h*.45)));
   const spare=hs.reduce((a,h,i)=>a+h-mins[i],0),cut=Math.min(spare,need-room);
   if(cut>1){pics.forEach((e,i)=>{if(hs[i]>mins[i]){e.style.maxHeight=(hs[i]-cut*(hs[i]-mins[i])/spare).toFixed(0)+'px';e.dataset.fitmh=1}});({need,room}=measure())}}
  const s=need>room?Math.max(.6,room/need):1;
  if(Math.abs(s-cur)<.01)return;cur=s;
  app.style.transformOrigin='50% 0';app.style.transform=s<1?`scale(${s.toFixed(3)})`:'';
  app.style.marginBottom=s<1?`${-(need*(1-s)).toFixed(0)}px`:''}
 const ask=()=>{if(!raf)raf=requestAnimationFrame(fit)};
 // 6 Dec: fit in the same microtask as the change (not a frame later), so a question with a picture is never painted
 // or tappable at full size first; and re-fit when a picture finishes loading.
 new MutationObserver(()=>{if(raf){cancelAnimationFrame(raf);raf=0}fit()}).observe(app,{childList:true,subtree:true});
 app.addEventListener('load',e=>{if(e.target&&e.target.tagName==='IMG')e.target.dataset.ld=1;if(raf){cancelAnimationFrame(raf);raf=0}fit()},true);
 /* a photo that fails to load (an offline cache miss) stays hidden; re-fit so the answers are placed for the screen without it */
 app.addEventListener('error',e=>{if(e.target&&e.target.tagName==='IMG'){if(raf){cancelAnimationFrame(raf);raf=0}fit()}},true);
 addEventListener('resize',ask);addEventListener('orientationchange',ask);
 window.__fit=()=>{fit();return cur};
})();
