/* ---------- PROGRESS SHOWN EVERYWHERE (7 Dec 2026) ----------
   Found on her iPad: every answer in every land was saved, but only the maths ladders (and Fair/Bee stalls) drew progress
   before a step was finished. Island, Palace, Academy step cards said "0 of 2 mastered" until a later-day check, and Rainbow
   Road / Star Writing meters only moved when a whole word or letter was finished. So the other games looked unsaved.
   This file: (1) every island/Academy/Palace step card shows a bar and "x of n learned" (learned = passed on competency,
   9 of her last 10 right first time; never the calendar), (2) Rainbow Road and Star Writing meters move with every right
   answer, (3) progress is written again when the app is hidden or closed (iPad Home Screen apps are frozen without warning).
   It wraps what the land files return, so their own changes keep working. Progress text sits in .lit-prog. */
(function(){
const P=window.PSHOW={};
const sum=a=>a.reduce((x,y)=>x+y,0);
/* one skill of an island land: 1 when passed, else right-first-time answers of the last 10 out of the 9 needed (never full before passing) */
P.skFrac=(land,id)=>{if(!window.LK)return 0;if(LK.skPassed(land,id))return 1;const h=LK.sk(land,id).h||[];return Math.min(sum(h.slice(-10)),8)/9};
P.frac=pairs=>pairs.length?sum(pairs.map(([l,id])=>P.skFrac(l,id)))/pairs.length:0;
P.pct=pairs=>{const f=P.frac(pairs);return f<=0?0:Math.max(4,Math.round(f*1000)/10)};/* any progress at all is visible, even on a land with many skills */
P.bar=(pairs,cls)=>`<span class="lit-prog ps-bar ${cls||''}" data-pct="${P.pct(pairs)}"><i style="width:${P.pct(pairs)}%"></i></span>`;
P.stepPairs=(L,i)=>L.STEPS[i].skills.map(id=>[L.id,id]);

/* (1) step cards: wrap whatever kit.js returns. For each card: "x of n learned" (competency) and a bar before the card closes. */
if(window.LK&&LK.stepCards){const _sc=LK.stepCards;
 LK.stepCards=function(L,names){let h=_sc.apply(this,arguments);
  try{for(let i=0;i<L.STEPS.length;i++){const at=h.indexOf(`data-step="${i}"`);if(at<0)continue;const end=h.indexOf('</button>',at);if(end<0)continue;
   const sk=L.STEPS[i].skills,learned=sk.filter(id=>LK.skPassed(L.id,id)).length;
   let card=h.slice(at,end).replace(/(\d+) of (\d+) mastered/,`${learned} of ${sk.length} learned`);
   if(card.indexOf('ps-bar')<0)card+=P.bar(P.stepPairs(L,i),'ps-step');
   h=h.slice(0,at)+card+h.slice(end)}}catch(e){}
  return h}}

/* (2) Rainbow Road and Star Writing: each stage meter counts every right answer on the way (a word is known after 2 right,
   a letter is done after 3 goes), so one good go already shows. The numbers under the meter are unchanged. */
P.reaFrac=s=>{const g=RSTG[s],n=g.items.length;if(rWordsDone(s))return 1;let t=0;for(let i=0;i<n;i++){const k=S.rea.k[rkey(s,i)];t+=Math.min(2,(k&&k.ok)||0)/2}return t/n};
P.wriFrac=s=>{const g=WSTG[s],n=g.items.length;let t=0;for(let i=0;i<n;i++){const k=S.wri.t[wkey(s,i)];t+=k?(k.d?1:Math.min(WROUNDS-1,k.r||0)/WROUNDS):0}return t/n};
P.wriItem=(s,i)=>{const k=S.wri.t[wkey(s,i)];return k?(k.d?1:Math.min(WROUNDS-1,k.r||0)/WROUNDS):0};
const meters=(fn)=>{document.querySelectorAll('#app .tile[data-s]').forEach(b=>{const m=b.querySelector('.meter i');if(m){const f=fn(+b.dataset.s);m.style.width=(Math.round(f*1000)/10)+'%';b.dataset.pct=Math.round(f*1000)/10}})};
if(typeof rLand==='function'){const _r=rLand;rLand=function(){const o=_r.apply(this,arguments);try{meters(P.reaFrac)}catch(e){}return o}}
if(typeof wLand==='function'){const _w=wLand;wLand=function(){const o=_w.apply(this,arguments);try{meters(P.wriFrac)}catch(e){}return o}}
if(typeof wstage==='function'){const _ws=wstage;wstage=function(s){const o=_ws.apply(this,arguments);
 try{document.querySelectorAll('#app .wtile[data-i]').forEach(b=>{const f=P.wriItem(s,+b.dataset.i);if(f>0&&f<1&&!b.querySelector('.ps-bar')){b.insertAdjacentHTML('beforeend',`<span class="lit-prog ps-bar ps-mini" data-pct="${Math.round(f*1000)/10}"><i style="width:${Math.round(f*1000)/10}%"></i></span>`)}})}catch(e){}return o}}

/* (3) write progress again whenever the app is hidden, switched away from or closed */
/* only if nothing else has written the saved copy since this page last saved it: a backup restore, a transfer code or a name change
   writes new progress and then reloads, and the closing page must not put its old progress back over it (update.js caught this) */
const flush=()=>{try{const raw=localStorage.getItem(KEY);if(raw){const j=JSON.parse(raw);if(!j||j.updated!==S.updated)return;
 if(JSON.stringify(Object.assign({},j,{updated:0}))===JSON.stringify(Object.assign({},S,{updated:0})))return}save()}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
addEventListener('pagehide',flush);addEventListener('freeze',flush);

const st=document.createElement('style');
st.textContent='.ps-bar{display:block;height:10px;border-radius:8px;background:#3d4299;overflow:hidden;margin:8px 0 2px}.ps-bar i{display:block;height:100%;background:#ffe48a;border-radius:8px}'+
 '.ac-room .ps-bar{width:80%;margin:6px auto 0}.wtile .ps-mini{position:absolute;left:12%;right:12%;bottom:8px;height:7px;margin:0}';
document.head.appendChild(st);
})();
