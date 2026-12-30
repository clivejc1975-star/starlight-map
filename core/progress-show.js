/* ---------- PROGRESS SHOWN EVERYWHERE (7 Dec 2026) ----------
   Found on her iPad: every answer in every land was saved, but only the maths ladders (and Fair/Bee stalls) drew progress
   before a step was finished. Island, Palace, Academy step cards said "0 of 2 mastered" until a later-day check, and Rainbow
   Road / Star Writing meters only moved when a whole word or letter was finished. So the other games looked unsaved.
   This file: (1) every island/Academy/Palace step card shows a bar and "x of n learned" (learned = passed on competency,
   the run in PROVE; never the calendar), (2) Rainbow Road and Star Writing meters move with every right
   answer, (3) progress is written again when the app is hidden or closed (iPad Home Screen apps are frozen without warning).
   It wraps what the land files return, so their own changes keep working. Progress text sits in .lit-prog. */
(function(){
const P=window.PSHOW={};
const sum=a=>a.reduce((x,y)=>x+y,0);
/* one skill of an island land: 1 when passed, else how far along the run of right answers she is (PROVE, core/util.js; never full before passing) */
P.skFrac=(land,id)=>{if(!window.LK)return 0;if(LK.skPassed(land,id))return 1;return PROVE.frac(LK.sk(land,id).h||[],PROVE.ISL)};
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
P.reaFrac=s=>{const g=RSTG[s],n=g.items.length;if(rWordsDone(s))return 1;let t=0;for(let i=0;i<n;i++){const k=S.rea.k[rkey(s,i)];t+=Math.min(2,(k&&k.ok)||0)/2}return Math.max(t/n,PROVE.frac((S.rea.h&&S.rea.h[s])||[],rRun(s)))};
P.wriFrac=s=>{const g=WSTG[s],n=g.items.length;let t=0;for(let i=0;i<n;i++){const k=S.wri.t[wkey(s,i)];t+=k?(k.d?1:Math.min(WROUNDS-1,k.r||0)/WROUNDS):0}return t/n};
P.wriItem=(s,i)=>{const k=S.wri.t[wkey(s,i)];return k?(k.d?1:Math.min(WROUNDS-1,k.r||0)/WROUNDS):0};
const meters=(fn)=>{document.querySelectorAll('#app .tile[data-s]').forEach(b=>{const m=b.querySelector('.meter i');if(m){const f=fn(+b.dataset.s);m.style.width=(Math.round(f*1000)/10)+'%';b.dataset.pct=Math.round(f*1000)/10}})};
if(typeof rLand==='function'){const _r=rLand;rLand=function(){const o=_r.apply(this,arguments);try{meters(P.reaFrac)}catch(e){}return o}}
if(typeof wLand==='function'){const _w=wLand;wLand=function(){const o=_w.apply(this,arguments);try{meters(P.wriFrac)}catch(e){}return o}}
if(typeof wstage==='function'){const _ws=wstage;wstage=function(s){const o=_ws.apply(this,arguments);
 try{document.querySelectorAll('#app .wtile[data-i]').forEach(b=>{const f=P.wriItem(s,+b.dataset.i);if(f>0&&f<1&&!b.querySelector('.ps-bar')){b.insertAdjacentHTML('beforeend',`<span class="lit-prog ps-bar ps-mini" data-pct="${Math.round(f*1000)/10}"><i style="width:${Math.round(f*1000)/10}%"></i></span>`)}})}catch(e){}return o}}

/* 29 Dec 2026, one tile one set: a tile she already played a whole set of under the old rule is complete now. In memory only (the next
   normal save keeps it), so an untouched laptop copy never looks newer than her account copy. Safe to run again. */
P.oneSet=()=>{try{for(const w of Object.keys(LADS))LADS[w].forEach((_,i)=>{const s=(S.lad[w]||{})[i];if(!s||s.p||(s.h||[]).length<6)return;s.p=today();s.rc=0;s.sec=false;s.ref=!PROVE.ok(s.h,PROVE.LAD);
   const id=`${w.startsWith('f-')?w:w[0]}-${i}`;if(!S.stickers.includes(id))S.stickers.push(id)});
  RSTG.forEach((_,s)=>{if(!rWordsDone(s)&&(S.rea.h&&S.rea.h[s]||[]).length>=6){(S.rea.one||(S.rea.one={}))[s]=today();if(!S.stickers.includes('r-'+s))S.stickers.push('r-'+s)}});
  for(const[w,T]of[['mul',MSTG],['div',DSTG]])for(const k of ORDER){const t=S[w]&&S[w]['k'+k],n=T.length;if(!t||t.done>=n||Object.keys(t.f||{}).length<6)continue;t.c=t.c||range(n).map(i=>i<t.done);t.c[n-1]=true;let d=0;while(d<n&&t.c[d])d++;t.done=d;const id=`${w[0]}-${k}-${n-1}`;if(!S.stickers.includes(id))S.stickers.push(id)}
  for(const land of Object.keys(S.lands||{})){if(!LK.LANDS[land]||land==='a-wri'||land==='a-show')continue;const K0=S.lands[land].sk||{};for(const id of Object.keys(K0)){const k=K0[id];if(!k.done&&!k.chk&&(k.h||[]).length>=PROVE.ISL)k.chk={due:LK.today(),r:[]}}}}catch(e){}};
P.oneSet();{const _h=home;home=function(){P.oneSet();return _h.apply(this,arguments)}}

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
