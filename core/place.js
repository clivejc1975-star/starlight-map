/* ---------- PLACEMENT CHECK (6 Dec 2026) ----------
   A short check a grown-up starts, so a fresh start does not make her redo what she already knows.
   Competency only (the parent's rule): a step opens only when she proves it here, never by age, year or date.
   Standard (3 now, 3 more later):
     ladders and French: 3 right first time now opens the step "placed"; 3 more right first time in her next rounds
     confirm it; any miss before that takes the credit back and she does the step the normal way.
     reading: 6 right first time across the stage's words (no later check exists for reading stages).
     times tables: all 12 facts right first time opens the two picture games; the recall game still needs its own round.
   Stops a ladder after 2 misses on one step, or after MAXQ questions (she can carry on later).
   Progress lives in the same places as normal play (S.lad, S.mul/S.div, S.rea, S.lands); keys and step names are untouched. */
(function(){
const MAXQ=15,NEED=3,RNEED=6;
const PL=window.PLACECHK={};
const SUBJ=[
 {id:'maths',name:'Maths',icon:'🔢',lads:['add','sub','f-pv','f-fr','f-mo','f-ti','f-sh','f-me','f-st','f-gp','f-wm','f-ra'],tabs:['mul','div']},
 {id:'read',name:'Reading',icon:'📖',read:true,lads:['f-rw']},
 {id:'spell',name:'Spelling',icon:'🐝',lads:['f-sp']},
 {id:'gram',name:'Grammar',icon:'✏️',lads:['f-sn']},
 {id:'fre',name:'French',icon:'🐰',lk:['lapin','lapin2']}];
PL.SUBJ=SUBJ;
const ladName=w=>w==='add'?'Adding':w==='sub'?'Taking away':(STALLS.find(f=>'f-'+f.id===w)||{}).what||w;
const firstOpen=(w,from)=>{const L=LADS[w];for(let i=from||0;i<L.length;i++)if(!passed(w,i))return i;return L.length};
PL.placing=()=>!!(typeof R!=='undefined'&&R&&R.place)||!!PL.lk;
const log=(t)=>{(S.place=S.place||{log:[]}).log.push([Date.now(),t]);if(S.place.log.length>60)S.place.log.shift()};

/* ---- credit and take-back (ladders) ---- */
PL.credit=(w,i)=>{const s=ST(w,i);if(s.p)return false;s.p=today();s.pl=1;s.ref=true;s.rc=0;s.sec=false;
 try{S.teach=S.teach||{seen:{},ok:{},miss:{}};(S.teach.seen||(S.teach.seen={}))['L:'+w+':'+LADS[w][i].name]=1}catch(e){}return true};
/* a placed step is confirmed by 3 right first time in normal play (any day); one miss first takes the credit back */
const _check=checkRec;checkRec=function(s,first){if(s&&s.pl&&s.p&&!s.sec){if(first){s.rc++;if(s.rc>=NEED){s.sec=true;s.ref=false;s.rc=0;s.pl=0}}else{s.p=0;s.pl=0;s.ref=false;s.rc=0;s.h=[]}return}return _check.apply(this,arguments)};
/* the step she is on may be a placed one (a later step was the one that failed): count it as its check */
const _stepRec=stepRec;stepRec=function(w,i,first){const s=ST(w,i);if(s.pl&&s.p&&!s.sec){checkRec(s,first);return false}return _stepRec.apply(this,arguments)};

/* ---- ladder runner (maths ladders, spelling, grammar, Word Wizards) ---- */
PL.lad=w=>{const L=LADS[w];const s=firstOpen(w);if(s>=L.length)return PL.hub('All of '+ladName(w)+' is already passed.');
 R={w,kind:w.startsWith('f-')?'fair':w,lvl:s,q:0,got:0,len:1,items:[{s,it:L[s].gen(),tag:'place'}],run:0,wrongRun:0,warm:false,warmRun:0,warmN:0,
  place:{type:'lad',w,s,k:0,miss:0,asked:0,cred:[],tried:[s]}};
 VIEW='play';document.body.dataset.v='play';shell();nextQ()};
PL.ladStep=first=>{const P=R.place,x=R.items[R.q],L=LADS[P.w];if(P.end||!x)return;P.asked++;
 if(first){P.k++;if(P.k>=NEED){if(PL.credit(P.w,x.s))P.cred.push(x.s);P.k=0;P.miss=0;P.s=firstOpen(P.w,x.s+1);if(P.s<L.length)P.tried.push(P.s)}}
 else{P.miss++;P.k=0}
 if(P.miss>=2){P.end='miss';return}if(P.s>=L.length){P.end='top';return}if(P.asked>=MAXQ){P.end='max';return}
 R.items.push({s:P.s,it:freshQ(P.w,P.s,setKeys(),semKey(x.it)),tag:'place'});R.len++};
const _lvlRec=lvlRec;lvlRec=function(w,first,q){if(R&&R.place)return;return _lvlRec.apply(this,arguments)};
const _eng=engineAfter;engineAfter=function(first){if(R&&R.place)return;return _eng.apply(this,arguments)};
const _done=done;done=function(first,line){if(R&&R.place){if(R.place.type==='lad')PL.ladStep(first);else if(R.place.type==='tab')PL.tabStep(first)}return _done.apply(this,arguments)};

/* ---- times tables: all 12 facts once; every one right first time opens Stables and Rainbow Bridge (or Tea Party) ---- */
PL.nextTab=w=>{for(const k of ORDER){if(!tableOpen(w,k))continue;const t=TB(w,k),n=(w==='mul'?MSTG:DSTG).length;if(t.done<n-1)return k}return null};
PL.tab=w=>{const k=PL.nextTab(w);if(k==null)return PL.hub(w==='mul'?'No times table is open to check yet. Place Adding first, or finish the open table.':'No sharing island is open to check yet.');
 const stg=(w==='mul'?MSTG:DSTG),si=stg.length-1,st=stg[si];const ns=shuffle(range(12).map(i=>i+1));
 R={w,k,st:si,kind:st.id,q:0,got:0,again:new Set(ns),items:ns,len:12,place:{type:'tab',w,k,miss:0,asked:0,cred:[]}};
 VIEW='play';document.body.dataset.v='play';shell();nextQ()};
PL.tabStep=first=>{const P=R.place;if(P.end)return;P.asked++;if(!first)P.miss++;if(P.miss>=2){P.end='miss';R.len=R.q+1;return}
 if(P.asked>=12){P.end=P.miss?'one':'top';if(!P.miss){const t=TB(P.w,P.k),n=(P.w==='mul'?MSTG:DSTG).length;t.c=t.c||range(n).map(i=>i<t.done);for(let i=0;i<n-1;i++)t.c[i]=true;let d=0;while(d<n&&t.c[d])d++;t.done=d;P.cred.push(P.k)}}};

const _finish=finish;finish=function(){if(R&&R.place)return PL.result(R.place);return _finish.apply(this,arguments)};

/* ---- reading: stage by stage, 6 right first time across its words ---- */
PL.read=()=>{let s=0;while(s<RSTG.length&&rWordsDone(s))s++;if(s>=RSTG.length)return PL.hub('Every reading stage is already passed.');
 R={w:'rea',s,kind:RSTG[s].kind,items:[],q:0,got:0,len:1,again:new Set(),place:{type:'read',s,k:0,miss:0,asked:0,cred:[],seq:[],used:new Set()}};
 PL.rPush();VIEW='play';document.body.dataset.v='play';rShell();rNext()};
PL.rPush=()=>{const P=R.place,g=RSTG[P.s];let i=0;const free=range(g.items.length).filter(j=>!P.used.has(P.s+'-'+j));i=free.length?pick(free):rnd(0,g.items.length-1);P.used.add(P.s+'-'+i);P.seq.push({s:P.s,i});R.items.push(i);R.len=R.items.length};
const _rNext=rNext;rNext=function(){if(R&&R.place&&R.place.type==='read'){const x=R.place.seq[R.q];R.s=x.s;R.kind=RSTG[x.s].kind}return _rNext.apply(this,arguments)};
const _rDone=rDone;rDone=async function(first,line){if(!(R&&R.place&&R.place.type==='read'))return _rDone.apply(this,arguments);
 const tok=R,P=R.place;rRec(first);if(first){S.stars++;R.got++}P.asked++;
 if(first){P.k++;if(P.k>=RNEED){S.rea.pl=S.rea.pl||{};if(!rWordsDone(P.s)){S.rea.pl[P.s]=today();P.cred.push(P.s)}P.k=0;P.miss=0;P.s++;while(P.s<RSTG.length&&rWordsDone(P.s))P.s++}}
 else{P.miss++;P.k=0}
 if(P.miss>=2)P.end='miss';else if(P.s>=RSTG.length)P.end='top';else if(P.asked>=MAXQ)P.end='max';else PL.rPush();
 R.q++;save();hud();pips();await Promise.all([say(line),wait(1500)]);if(R!==tok)return;if(R.q<R.len){if(document.getElementById('pp'))rNext()}else PL.result(P)};

/* ---- French (island kit): skill by skill, 3 right first time schedules the usual 3-question memory check (due today) ---- */
PL.lkRun=land=>{const L=LK.LANDS[land];if(!L)return PL.hub('French is not in this build.');
 const todo=[];L.STEPS.forEach(st=>st.skills.forEach(id=>{if(!LK.skPassed(land,id)&&L.G&&L.G[id])todo.push(id)}));
 if(!todo.length)return PL.hub('All of '+L.name+' is already passed.');
 const P=PL.lk={type:'lk',land,ix:0,todo,k:0,miss:0,asked:0,cred:[]};const app=document.getElementById('app');VIEW='play';document.body.dataset.v='land';setGround('isl');
 const used=new Set();
 const next=()=>{if(PL.lk!==P)return;const id=P.todo[P.ix];const Q=LK.fresh(L,id,L.G,used,P.last);P.last=Q.__k;window.__lkQ=Q;
  app.innerHTML=`<div class="lk">${LK.topbar(null,LK.pips(Math.max(P.asked+1,6),P.asked))}<div class="pz-chip lk-chip">✔ Quick check · ${(L.NM&&L.NM[id])||(L.SKN&&L.SKN(id))||id}</div>
   <p class="lk-q">${Q.say}</p>${Q.html?`<div class="lk-panel">${Q.html}</div>`:''}<div class="lk-opts" id="lkO"></div></div>`;
  LK.wireTop(()=>{PL.lk=null;PL.hub()},()=>Q.say);if(!Q.selfSpeak)H.say(Q.say,Q.lang?{lang:Q.lang}:{});
  const answered=async first=>{if(PL.lk!==P)return;LK.rec(land,id,first);P.asked++;if(first){H.addStar(1);P.k++;
    if(P.k>=NEED){const s=LK.sk(land,id);if(!s.done&&!s.chk){s.chk={due:LK.today(),r:[]};s.pl=1}if(!P.cred.includes(id))P.cred.push(id);P.k=0;P.miss=0;P.ix++}}
   else{P.miss++;P.k=0}H.save();
   await Promise.all([H.say(first?'Yes!':(Q.why||'Good try.')),LK.wait(first?1100:1600)]);if(PL.lk!==P)return;
   if(P.miss>=2)P.end='miss';else if(P.ix>=P.todo.length)P.end='top';else if(P.asked>=MAXQ)P.end='max';
   if(P.end){PL.lk=null;return PL.result(P)}next()};
  if(Q.mount)Q.mount(LK.$('#lkO'),answered);else LK.ask(LK.$('#lkO'),Q,answered)};
 next()};
/* a placed French skill: its memory check confirms it (3 right) or takes it back (a miss); a miss in normal practice before that takes it back too */
const _krec=LK.rec;LK.rec=function(land,id,ok){const s=LK.sk(land,id);if(!ok&&s.pl&&s.chk&&!PL.lk){s.chk=null;s.pl=0}return _krec.apply(this,arguments)};
const _kchk=LK.recCheck;LK.recCheck=function(land,id,ok){const r=_kchk.apply(this,arguments);const s=LK.sk(land,id);if(s.done||!s.chk)s.pl=0;return r};

/* ---- result and hub ---- */
PL.label=P=>P.type==='lad'?ladName(P.w):P.type==='tab'?(P.w==='mul'?P.k+' times table':'Sharing by '+P.k):P.type==='read'?'Reading':LK.LANDS[P.land].name;
PL.result=P=>{const nm=PL.label(P);let line;
 const what=P.type==='lad'?P.cred.map(i=>LADS[P.w][i].name):P.type==='read'?P.cred.map(s=>'Reading stage '+(s+1)):P.type==='lk'?P.cred.map(id=>(LK.LANDS[P.land].NM||{})[id]||id):P.cred.map(k=>k+' times table: picture games');
 log(nm+': '+(what.join(', ')||'nothing new'));
 if(P.type==='tab')line=P.end==='top'?`All 12 right first time! The ${P.k} times table picture games are done. Play its Magic Stars round to finish it.`:`Good try! We will learn the ${P.k} times table together.`;
 else line=what.length?`Brilliant! You showed you know ${what.length} ${what.length===1?'step':'steps'}.`:`Good try! We will start here and learn it together.`;
 if(P.end==='max')line+=' We can check more another time.';
 R=null;window.__placing=false;save();hud();VIEW='placeDone';document.body.dataset.v='parent';setGround(null);
 app.innerHTML=`<section class="band parent pl-done"><h2>${nm}: check done</h2><p class="lede">${line}</p>
  ${what.length?`<ul class="pl-list">${what.map(x=>`<li>✔ ${x}</li>`).join('')}</ul><p class="note">These are opened now and confirmed when she gets 3 more right first time in her normal rounds. A miss before that sends the step back to normal practice.</p>`:''}
  <div class="ctl"><button id="plAgain">Check more ${nm}</button><button id="plHub">Back to the placement check</button><button id="plHome">Go to the map</button></div></section>`;
 say(line);$('#plHub').onclick=()=>go('place',ARG);$('#plHome').onclick=()=>go('home');
 $('#plAgain').onclick=()=>P.type==='lad'?PL.lad(P.w):P.type==='tab'?PL.tab(P.w):P.type==='read'?PL.read():PL.lkRun(P.land)};
const ladStat=w=>{const L=LADS[w];let p=0,pl=0;L.forEach((_,i)=>{if(passed(w,i)){p++;if(ST(w,i).pl)pl++}});return `${p} of ${L.length} passed${pl?` (${pl} to confirm)`:''}`};
const tabStat=w=>`${ORDER.filter(k=>TB(w,k).done>=(w==='mul'?MSTG:DSTG).length).length} of ${ORDER.length} done`;
const lkStat=land=>{const L=LK.LANDS[land];if(!L)return '';let n=0,p=0;L.STEPS.forEach(st=>st.skills.forEach(id=>{n++;if(LK.skPassed(land,id))p++}));return `${p} of ${n} passed`};
PL.hub=msg=>{R=null;PL.lk=null;VIEW='place';document.body.dataset.v='parent';setGround(null);
 const row=(lab,stat,act)=>`<tr><td>${lab}</td><td class="n">${stat}</td><td><button class="pl-go" data-a="${act}">Check</button></td></tr>`;
 app.innerHTML=`<section class="band parent pl-hub"><h2>Placement check</h2>
  ${msg?`<p class="vwarn">${msg}</p>`:''}
  <p class="lede">Hand her the iPad and tap Check on a subject. She answers a few questions from where she is up to. Each step she gets 3 right first time opens. Two misses on one step ends the check there, so it stays short. Nothing opens because of her age.</p>
  <p class="note">Steps opened here are confirmed by 3 more right first time in her normal rounds. Reading stages need 6 right first time. A times table needs all 12 facts right first time, then its Magic Stars round.</p>
  ${SUBJ.map(sj=>`<h3>${sj.icon} ${sj.name}</h3><table class="stack"><tbody>
   ${sj.read?row('Reading stages (sounds and words)',`${RSTG.filter((_,s)=>rWordsDone(s)).length} of ${RSTG.length} passed`,'read'):''}
   ${(sj.lads||[]).filter(w=>LADS[w]).map(w=>row(ladName(w),ladStat(w),'lad:'+w)).join('')}
   ${(sj.tabs||[]).map(w=>row(w==='mul'?'Times tables':'Sharing (division)',tabStat(w),'tab:'+w)).join('')}
   ${(sj.lk||[]).filter(l=>window.LK&&LK.LANDS[l]).map(l=>row(LK.LANDS[l].name,lkStat(l),'lk:'+l)).join('')}
  </tbody></table>`).join('')}
  <div class="ctl"><button id="plBack">${ARG==='gu'?'Back to grown-ups':'Back to the map'}</button></div></section>`;
 /* the grown-ups page stays behind its hold: only a hub opened from there goes back to it */
 $('#plBack').onclick=()=>go(ARG==='gu'?'parent':'home');
 app.querySelectorAll('.pl-go').forEach(b=>b.onclick=()=>{const [t,a]=b.dataset.a.split(':');window.__placing=true;S.placeAsk=1;save();
  if(t==='lad')PL.lad(a);else if(t==='tab')PL.tab(a);else if(t==='read')PL.read();else PL.lkRun(a)})};

/* ---- routes: grown-ups page button, first-run offer on the map ---- */
const _go=go;go=function(v,a){PL.lk=null;window.__placing=false;if(v==='place'){stopTalk();endRounds();R=null;ARG=a;window.scrollTo(0,0);hud();return PL.hub()}return _go.apply(this,arguments)};
const _par=wParent;wParent=function(){const r=_par.apply(this,arguments);try{const h=app.querySelector('.band.parent h2:not(.pl)');const box=document.createElement('div');box.className='pl-offer';
 box.innerHTML=`<h3>Placement check</h3><p>Starting fresh? A short check lets her skip what she already knows. Every step still has to be proved.</p><div class="ctl"><button id="plOpen">Open the placement check</button></div>`;
 const sec=[...app.querySelectorAll('section.band.parent')].find(s=>/Grown-ups/.test(s.querySelector('h2')?.textContent||''));(sec||app).insertBefore(box,(sec||app).querySelector('#apMount')||null);$('#plOpen').onclick=()=>go('place','gu')}catch(e){}return r};
PL.fresh=()=>!S.placeAsk&&!(S.stars>0)&&!Object.values(S.lad||{}).some(l=>Object.values(l).some(x=>x&&x.h&&x.h.length));
const _home=home;home=function(){const r=_home.apply(this,arguments);try{if(PL.fresh()&&!document.getElementById('plFirst')){app.insertAdjacentHTML('afterbegin',`<div class="pl-first" id="plFirst" data-adult="1"><b>Grown-ups:</b> new on this iPad? A short check lets her skip what she already knows. <button id="plYes">Start the check</button><button id="plNo">Not now</button></div>`);
 $('#plYes').onclick=()=>go('place');$('#plNo').onclick=()=>{S.placeAsk=1;save();$('#plFirst').remove()}}}catch(e){}return r};
const _sl=startLevel;startLevel=function(){PL.lk=null;window.__placing=false;return _sl.apply(this,arguments)};
const css=document.createElement('style');css.textContent=`.pl-first{margin:10px auto;max-width:900px;padding:12px 16px;border-radius:18px;background:#fff7e0;color:#23233a;font:500 19px Fredoka,sans-serif;display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center}
.pl-first button,.pl-go{min-height:48px;padding:6px 18px;border-radius:24px;border:0;background:#2d4a8a;color:#fff;font:600 18px Fredoka,sans-serif}
.pl-first #plNo{background:#ddd;color:#23233a}.pl-offer{margin:8px 0 16px;padding:12px 16px;border-radius:16px;border:2px dashed #7cd6ff}
.pl-list{font-size:20px;line-height:1.6}`;document.head.appendChild(css);
})();
