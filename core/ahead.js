/* ---------- AHEAD: step ladders, stretch engine, rolling target, progress page ---------- */
const YNAME=['Reception','Year 1','Year 2','Year 3','Year 4','Year 5','Year 6','Year 7','Year 8'];
const YAGE=['age 4–5','age 5–6','age 6–7','age 7–8','age 8–9','age 9–10','age 10–11','age 11–12','age 12–13'];
const LADS={add:ADD,sub:SUB};
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
const ST=(w,i)=>{const l=S.lad[w]||(S.lad[w]={});return l[i]||(l[i]={h:[],p:0,sec:false,rc:0,ref:false,rv:0})};
const passed=(w,i)=>!!ST(w,i).p;
const curStep=w=>{const L=LADS[w];for(let i=0;i<L.length;i++)if(!passed(w,i))return i;return L.length};
const stepOpen=(w,i)=>(S.unlockAll||i===0||passed(w,i-1)||passed(w,i))&&(!window.LIT||LIT.gateOK(w,i));/* literacy 7 Dec: a step whose answers ARE reading (which spelling is right) also needs her proved reading level */
const nPassed=w=>LADS[w].reduce((s,_,i)=>s+(passed(w,i)?1:0),0);
const MASTER=h=>PROVE.ok(h,PROVE.LAD);
const toMaster=h=>PROVE.left(h,PROVE.LAD);
/* a later-day check: 3 right first time on a day after the step was passed */
function checkRec(s,first){if(!s.p||s.sec&&!s.ref)return;if(s.p>=today()&&!s.ref)return;if(first){s.rc++;if(s.rc>=3){s.sec=true;s.ref=false;s.rc=0}}else{s.rc=0;if(s.sec){s.sec=false;s.ref=true}}}
function stepRec(w,i,first){const s=ST(w,i);s.h.push(first?1:0);if(s.h.length>10)s.h.shift();
 if(s.p){checkRec(s,first);return false}
 if(MASTER(s.h)){s.p=today();s.rc=0;return true}return false}
function reviewRec(w,i,first){const s=ST(w,i);s.rv=Date.now();if(s.p)checkRec(s,first)}
function reviewPicks(w,cur){const L=LADS[w],due=[],old=[];
 for(let i=0;i<L.length;i++){if(i===cur)continue;const s=ST(w,i);if(!s.p)continue;if(s.ref||(!s.sec&&s.p<today()))due.push(i);else old.push(i)}
 if(due.length){due.sort((a,b)=>(ST(w,b).ref?1:0)-(ST(w,a).ref?1:0)||ST(w,a).rv-ST(w,b).rv);/* steps that need more work first */const out=[];for(let j=0;j<3;j++)out.push(due[j%due.length]);return out}
 if(!old.length)return[];old.sort((a,b)=>ST(w,a).rv-ST(w,b).rv);return[old[0]]}
/* migrate saved progress from the old 7-level ladder: old levels count as passed, with a quick check due */
const MIG={add:[[0,1],[2],[4],[7],[8,10],[11,12],[15]],sub:[[0,1],[2],[4],[7],[8,10],[11,12],[15]]};
function migrate(){if(S.mig3)return;S.lad=S.lad||{add:{},sub:{}};
 for(const w of['add','sub']){const o=S[w]||{};for(let i=0;i<Math.min(7,o.lvl||0);i++)for(const j of MIG[w][i]){const s=ST(w,j);if(!s.p)s.p=1}}
 S.stickers=[...new Set(S.stickers.map(id=>{const m=/^([as])-(\d)$/.exec(id);if(!m)return id;return `${m[1]}-${MIG[m[1]==='a'?'add':'sub'][+m[2]][0]}`}).filter(id=>!/^[md]-1-/.test(id)))];
 S.mig3=true}

/* ---------- rolling target: always two school years ahead ---------- */
function schoolYear(){const d=new Date();return Math.max(0,d.getFullYear()-(S.rec||2026)-(d.getMonth()<8?1:0))}
const target=()=>{const y=schoolYear();return[y+1,y+2]};

/* position on the year track: walk the years in order; each year's share is the fraction of its units done */
function yearPos(units,doneKey){const ys=[...new Set(units.map(u=>u.y))].sort((a,b)=>a-b);if(!units.some(u=>u[doneKey]))return 0;let p=ys[0];
 for(const y of ys){const us=units.filter(u=>u.y===y),d=us.filter(u=>u[doneKey]).length;if(d===us.length){p=y+1;continue}p=y+d/us.length;break}return p}
function ladUnits(w){return LADS[w].map((l,i)=>{const s=ST(w,i);return{y:l.y,name:l.name,i,sec:!!(s.p&&s.sec),pas:!!s.p,go:{t:'L',w,i}}})}
function tableUnits(){const out=[];for(const k of ORDER){const t=TB('mul',k),d=TB('div',k),ty=TYEAR[k],c=t.c||[];
 MSTG.forEach((st,s)=>{const y=(ty===2&&s<2)?1:ty;const ok=!!(c[s]||s<t.done);out.push({y,name:`${k} times table: ${st.name}`,sec:ok,pas:ok,go:{t:'T',w:'mul',k,s}})});
 DSTG.forEach((st,s)=>{const c2=d.c||[];const ok=!!(c2[s]||s<d.done);out.push({y:ty,name:`Sharing by ${k}: ${st.name}`,sec:ok,pas:ok,go:{t:'T',w:'div',k,s}})})}return out}
const WY=[0,1,2,3,3];
function writeUnits(){const out=[];try{WSTG.forEach((g,s)=>g.items.forEach((it,i)=>{const ok=!!S.wri.t[wkey(s,i)]?.d;out.push({y:WY[s]??3,name:g.name,lbl:g.name+': '+it.t,sec:ok,pas:ok,go:{t:'W',s,i}})}))}catch(e){}return out}
function readUnits(){try{if(typeof window.__READ!=='function')return null;const yi={'Reception':0,'Year 1':1,'Year 2':2,'Year 3':3,'Year 4':4,'Year 5':5,'Year 6':6};const rd=window.__READ();return rd.map((r,j)=>({y:yi[r.yr]??0,name:r.name,strand:r.strand,sec:!!r.done,pas:!!r.done,part:r.n?r.known/r.n:0,go:/^book\d+$/.test(r.id)?{t:'B',s:+r.id.slice(4)}:{t:'R',s:j}}))}catch(e){return null}}
function subjects(){const subs=[{id:'add',n:'Adding',u:ladUnits('add')},{id:'sub',n:'Taking away',u:ladUnits('sub')},{id:'mul',n:'Times tables and sharing',u:tableUnits()}];
 if(typeof FAIR!=='undefined')STALLS.forEach(f=>subs.push({id:'fair:'+f.id,n:f.name,u:fairUnits(f.id)}));
 const r=readUnits();if(r)subs.push({id:'read',n:'Reading',u:r});subs.push({id:'wri',n:'Handwriting',u:writeUnits()});
 if(typeof window.__LANDSTART==='function'){const fu=extUnits('fre');if(fu&&fu.length)subs.push({id:'fre',n:'French',u:fu})}
 return subs.map(s=>{const sec=yearPos(s.u,'sec'),pas=yearPos(s.u,'pas');const started=s.u.some(u=>u.pas)||(s.id==='add'||s.id==='sub')&&LADS[s.id].some((_,i)=>ST(s.id,i).h.length);const top=Math.max(...s.u.map(u=>u.y))+1;return Object.assign(s,{sec,wrk:started?Math.min(top,Math.max(pas,sec)+0.25):0,started,top})})}
function verdict(s){const[t0,t1]=target();if(!s.started)return['v-no','Not started'];if(s.sec>=t1+1)return['v-on','Past target'];if(s.sec>=t0)return['v-on','In target and secure'];if(s.wrk>=t0)return['v-beh','In target, not secure yet'];return['v-no','Below target']}

/* ---------- Today's adventure: the subject furthest behind her target ---------- */
function adventure(){const subs=subjects().filter(s=>s.id!=='read'||typeof rLand==='function');
 const can=subs.filter(s=>advStart(s.id,true));can.sort((a,b)=>(a.wrk-b.wrk)||((S.advLast===a.id)-(S.advLast===b.id)));
 let pick=can[0];if(pick&&S.advLast===pick.id&&can[1]&&can[1].wrk-pick.wrk<0.5)pick=can[1];
 if(!pick){go('world','add');return}say("Today's adventure!");for(const c of [pick,...can.filter(x=>x!==pick)]){if(advStart(c.id,false)){S.advLast=c.id;save();return}}go('world','add')}
function advStart(id,dry){
 if(id==='add'||id==='sub'){const c=curStep(id);if(dry)return true;startLevel(id,c<LADS[id].length?c:rnd(0,LADS[id].length-1));return true}
 if(id==='mul'){for(const k of ORDER){if(!tableOpen('mul',k))return false;const t=TB('mul',k);if(t.done<MSTG.length){if(!dry)startStage('mul',k,t.done);return true}const d=TB('div',k);if(d.done<DSTG.length){if(!dry)startStage('div',k,d.done);return true}}return false}
 if(id.startsWith('fair:')){const f=id.slice(5);if(typeof fairNext!=='function')return false;const n=fairNext(f);if(n<0)return false;if(!dry)fairStart(f,n);return true}
 if(id==='wri'){try{for(let s=0;s<WSTG.length;s++){if(!wStageOpen(s))return false;if(wDoneN(s)<WSTG[s].items.length){if(!dry)go('wstage',s);return true}}}catch(e){}return false}
 if(id==='fre'){if(typeof window.__LANDSTART!=='function')return false;const fu=extUnits('fre')||[];if(dry)return fu.some(u=>!u.sec);try{return !!window.__LANDSTART('fre')}catch(e){return false}}
 if(id==='read'){if(typeof rLand!=='function')return false;if(!dry)go('world','rea');return true}
 return false}

/* ---------- comet challenge and warm-up, inside a round of adding or taking away ---------- */
/* 29 Dec 2026, one tile one set: the set ends as soon as the step is proved (reviews of older steps stay), gets up to 2 more
   questions when that would prove it, and never runs past 12. finish() then completes the step whatever happened. */
function roundFit(){const r=R;if(!r||!LADS[r.w]||r.comet!==undefined||r.lvl===undefined)return;const rest=r.items.slice(r.q+1);
 if((r.newPass||[]).includes(r.lvl)){if(!r.fit){r.fit=true;r.warm=false;r.items=r.items.slice(0,r.q+1).concat(rest.filter(x=>x.tag==='rev'));r.len=r.items.length}return}
 if(r.q+1>=12&&rest.length){r.items=r.items.slice(0,r.q+1);r.len=r.items.length;return}
 if(rest.length||r.q+1>=12||passed(r.w,r.lvl))return;const own=r.items.filter(x=>!x.tag&&x.s===r.lvl).length;if(toMaster(ST(r.w,r.lvl).h)>8-own)return;
 r.items.push({s:r.lvl,it:freshQ(r.w,r.lvl,setKeys(),semKey(r.items[r.q].it))});r.len=r.items.length}
/* the set is over and the step was not proved: it completes, and comes back in later sets until she gets 3 right first time */
function stepClose(r){if(r.lvl===undefined||r.place||passed(r.w,r.lvl))return;const s=ST(r.w,r.lvl);s.p=today();s.ref=true;s.rc=0;s.sec=false;(r.newPass=r.newPass||[]).push(r.lvl)}
const nearQ=r=>[r.items[r.q],r.items[r.q+1]].filter(Boolean).map(i=>semKey(i.it));/* what a warm-up would stand between */
function engineAfter(first){engineStep(first);roundFit()}
function engineStep(first){const r=R;if(!r||!LADS[r.w])return;const x=r.items[r.q];if(!x)return;
 if(x.tag==='comet'){r.cometRes.push(first);return}
 if(x.tag==='rev')return;
 if(x.tag==='warm'){r.warmRun=first?r.warmRun+1:0;if(r.warmRun>=3||r.warmN>=5){r.warm=false}else{r.warmN++;r.items.splice(r.q+1,0,{s:x.s,it:freshQ(r.w,x.s,setKeys(),nearQ(r)),tag:'warm'});r.len++}return}
 const fast=Date.now()-(r.t0||0)<9000;
 if(first){r.wrongRun=0;r.run=fast?r.run+1:0}else{r.run=0;r.wrongRun++}
 if(r.wrongRun>=2&&r.lvl>0&&!r.warm){r.warm=true;r.warmRun=0;r.warmN=1;r.wrongRun=0;r.items.splice(r.q+1,0,{s:r.lvl-1,it:freshQ(r.w,r.lvl-1,setKeys(),nearQ(r)),tag:'warm'});r.len++;return}
 if(r.run>=5&&!r.cometTried){const L=LADS[r.w];let n=r.lvl+1;while(n<L.length&&passed(r.w,n))n++;if(n<L.length)r.offer=n}}
function cometOffer(){return new Promise(res=>{const o=document.createElement('div');o.className='offer';o.id='comet';
 o.innerHTML=`<div class="cel">${spr('star','sp comet')}<h3>Comet challenge!</h3><p>You're flying, {KID}! Try three bigger ones?</p><div class="row"><button class="big go" id="cyes">${ico('wand')} Yes please!</button><button class="big" id="cno">Not now</button></div></div>`;
 document.body.appendChild(o);say("Comet challenge! You're flying, {KID}! Shall we try three bigger ones?");
 const end=v=>{o.remove();res(v)};$('#cyes').onclick=()=>end(true);$('#cno').onclick=()=>end(false)})}
function badge(){const x=R&&R.items&&R.items[R.q];if(!x||!x.tag)return;const t={rev:['#2fc79c','✓ Remember this one?'],warm:['#8f7bff','★ Warm-up star'],comet:['#ff9f43','☄ Comet challenge']}[x.tag];if(!t)return;
 $('#prompt').insertAdjacentHTML('beforebegin',`<div class="warm" id="tagb" style="background:${t[0]}">${t[1]}</div>`)}

/* ---------- grown-ups: how far ahead ---------- */
function trackHTML(s){const[t0,t1]=target(),sy=schoolYear(),cols=Math.max(5,t1+2,Math.ceil(s.top||0));const pc=v=>(v/cols*100).toFixed(2);
 return `<div class="track" style="grid-template-columns:repeat(${cols},1fr)">${range(cols).map(i=>`<span class="col">${YNAME[i]}<br>${YAGE[i]}</span>`).join('')}
 <span class="tgt" style="left:${pc(t0)}%;width:${pc(t1-t0+1)}%"></span>
 ${s.sec>0?`<span class="sec" style="left:0;width:${pc(s.sec)}%"></span>`:''}${s.wrk>s.sec?`<span class="wrk" style="left:${pc(s.sec)}%;width:${pc(s.wrk-s.sec)}%"></span>`:''}
 <span class="sch" style="left:calc(${pc(sy+0.5)}% - 2px)"></span></div>`}
const yWhere=p=>{const y=Math.floor(p+1e-9);return y>=YNAME.length?YNAME[YNAME.length-1]:YNAME[y]};
function subjText(s){if(!s.started)return 'Not started yet.';const u=s.u,firstOpen=u.find(x=>!x.pas);
 const secTxt=s.sec>0?`Secure up to ${s.sec%1?'part of ':'the end of '}${yWhere(s.sec%1?s.sec:s.sec-1)}.`:'Nothing secure yet.';
 return `${secTxt} ${firstOpen?`Working on: ${firstOpen.name} (${YNAME[firstOpen.y]}).`:'Everything in the app is done.'}`}
function ladRows(w){const c=curStep(w);return LADS[w].map((l,i)=>{const s=ST(w,i),k=s.h.slice(-10).reduce((a,b)=>a+b,0);
 const st=s.p?(s.sec?'✔ Secure':s.ref?'Needs a refresh':s.p<today()?'Quick check due':'Passed today, check tomorrow'):stepOpen(w,i)?(s.h.length?`${k} of last ${Math.min(10,s.h.length)} right, ${toMaster(s.h)} more to pass`:'Open'):'Locked';
 return `<tr class="${i===c?'now':''}"><td>${i+1}. ${l.name}</td><td>${YNAME[l.y]}</td><td>${st}</td></tr>`}).join('')}
function aheadHTML(){const sy=schoolYear(),[t0,t1]=target(),subs=subjects();
 return `<h2>How far ahead is {KID}?</h2>
 <p class="who">{KID} is in <b>${YNAME[sy]}</b> (${YAGE[sy]}). Her target is <b>two years ahead: ${YNAME[t0]} to ${YNAME[t1]}</b>. It moves up on its own each September. One set completes a step. If she did not get 5 in a row right first time (or 6 of 7), it is marked Needs a refresh and comes back inside later sets; every step needs 3 right first time on a later day before it counts as secure.</p>
 <div class="key"><span><i style="background:var(--gold)"></i>Secure</span><span><i style="background:repeating-linear-gradient(90deg,rgba(255,228,138,.65) 0 6px,transparent 6px 10px)"></i>Passed, check due / working on</span><span><i style="border:3px dashed #2fc79c"></i>Her target</span><span><i style="background:#ff5fa2;width:5px"></i>Where school is</span></div>
 ${subs.map(s=>{const v=verdict(s);return `<div class="lad"><div class="hd"><b>${s.n}</b><span class="verdict ${v[0]}">${v[1]}</span></div>${trackHTML(s)}<p>${subjText(s)}</p>${SNOTE[s.id]?`<p class="gap">${SNOTE[s.id]}</p>`:''}</div>`}).join('')}
 <p class="note">Years follow the England National Curriculum (2014) and the Department for Education's ready-to-progress guidance. A new national curriculum is due from September 2028, and the year labels will need checking against it then. The page only rates what the app teaches.</p>`}
const SNOTE={add:'',sub:'',mul:'Times tables follow the curriculum order: 2, 10 and 5 (Year 2), then 4, 8 and 3 (Year 3), then 6, 9, 11, 12 and 7 (Year 4). Each table opens only when her adding is ready for it.',
 read:'Reading levels come from the reading land. Fluency is measured by the read-aloud check on the grown-ups page, because the app cannot hear her read.',wri:'Handwriting here. Spelling, sentences and punctuation are taught in Bee Garden.'};
window.__AH={LADS:()=>LADS,startLevel:(...a)=>startLevel(...a),go:(...a)=>go(...a),S:()=>S,ST:(...a)=>ST(...a),passed:(...a)=>passed(...a),subjects:()=>subjects(),schoolYear:()=>schoolYear(),adventure:()=>adventure(),save:()=>save()};

/* ---------- Curriculum map for the parent dashboard ----------
   England National Curriculum 2014 (+ EYFS early learning goals for Reception), summarised per year.
   Each statement: [text, taught-in-app]. null = not in the curriculum that year. */
const T=1,F=0;
const CURR=[
{g:'Maths',rows:[
 {id:'pv',n:'Place value',src:()=>fairUnits('pv'),y:[
  [['Count objects to 20',T],['One more and one less',T],['Compare amounts',T],['See small amounts without counting (subitise)',T]],
  [['Count to 100, forwards and back',T],['One more and one less to 100',T],['Count in 2s, 5s and 10s',T],['Compare: most, fewest, equal',T],['Numbers in words to 20',T]],
  [['Tens and ones',T],['Compare with < > =',T],['Number lines to 100',T],['Odd and even',T],['Count in 3s',T],['Numbers in words to 100',T],['Estimate on a number line',T]],
  [['Hundreds, tens and ones',T],['10 or 100 more or less',T],['Compare and order to 1000',T],['Count in 4s, 8s, 50s, 100s',T]],
  [['Numbers to 10,000',F],['Round to 10, 100, 1000',F],['Negative numbers',F],['Roman numerals to 100',F]],
  [['Numbers to 1,000,000',F],['Powers of 10',F],['Negative numbers in context',F]],
  [['Numbers to 10,000,000',F],['Rounding any number',F],['Negative number calculations',F]]]},
 {id:'as',n:'Adding and taking away',src:()=>ladUnits('add').map(u=>({...u,name:'+ '+u.name})).concat(ladUnits('sub').map(u=>({...u,name:'− '+u.name})),fairRow('wm','as')),y:[
  [['Add and take away within 10',T],['Number bonds to 10',T]],
  [['Doubles and halves',T],['Add and take away within 20',T],['Missing numbers',T],['Story sums',T]],
  [['Cross ten',T],['Two-digit and ones, tens, two-digit',T],['Three one-digit numbers',T],['Difference: how many more',T],['Fact families: adding and taking away undo each other',T]],
  [['Hundreds, tens and ones mentally',T],['Complements to 100',T],['Column method to 3 digits',T]],
  [['Column method to 4 digits',F],['Estimate and check',F]],
  [['More than 4 digits',F],['Mental methods with big numbers',F]],
  [['Multi-step problems',F],['Order of operations',F]]]},
 {id:'md',n:'Times tables and sharing',src:()=>tableUnits().concat(fairRow('gp','md'),fairRow('wm','md')),y:[
  [['Sharing and grouping in play',T]],
  [['Count in 2s, 5s and 10s with objects',T],['Arrays, groups and sharing',T]],
  [['2, 5 and 10 times tables',T],['Division facts for 2, 5, 10',T],['Times can swap round, sharing cannot',T],['Story sums with times and sharing',T]],
  [['3, 4 and 8 times tables',T],['Two-digit times one-digit',T]],
  [['All tables to 12 × 12',T],['Multiply by 0 and 1',F],['Short multiplication',F]],
  [['Factors, multiples, primes',F],['Long multiplication',F],['Short division',F]],
  [['Long division',F],['Common factors and multiples',F]]]},
 {id:'fr',n:'Fractions',src:()=>fairUnits('fr'),y:[null,
  [['Half of a shape and amount',T],['Quarter of a shape and amount',T]],
  [['Thirds',T],['Three quarters',T],['Two quarters is a half',T]],
  [['Fractions of amounts',T],['Compare unit fractions',T],['Add same-size fractions',T],['Tenths',T],['Equivalent fractions',T]],
  [['Equivalent fractions',F],['Hundredths',F],['Decimals to 2 places',F]],
  [['Mixed numbers',F],['Percentages',F],['Decimals to 3 places',F]],
  [['Four operations with fractions',F],['Fractions, decimals and percentages',F]]]},
 {id:'mo',n:'Money',src:()=>fairUnits('mo'),y:[null,
  [['Recognise coins and notes',T],['Count coins',T]],
  [['£ and p',T],['Make amounts from coins',T],['Give change',T]],
  [['Add and take away money',T],['Change in £ and p',T]],
  [['Money as decimals',F]],null,null]},
 {id:'ti',n:'Time',src:()=>fairUnits('ti'),y:[
  [['Order events: first, then',T]],
  [["O'clock and half past",T],['Days of the week',T],['Months of the year',T],['Yesterday, today, tomorrow; before and after',T],['Morning, afternoon, evening; earlier and later',T],['Seconds, minutes, hours; quicker and slower',T],['Put the hands on a clock: o\'clock and half past',T]],
  [['Quarter past and to',T],['Five-minute times',T],['Minutes in an hour, hours in a day',T],['How long things take',T],['Put the hands on a clock to 5 minutes',T]],
  [['Time to the minute',T],['Roman numerals I to XII',T],['am and pm',T],['24-hour clock',T]],
  [['12- and 24-hour conversion',F],['Hours to minutes',F]],
  [['Converting units of time',F],['Timetables',F]],null]},
 {id:'sh',n:'Shape and position',src:()=>fairUnits('sh'),y:[
  [['Name flat shapes',T],['Position words',T]],
  [['Name solid shapes',T],['Quarter, half, whole turns',T]],
  [['Sides and corners',T],['Faces, edges and vertices of solid shapes',T],['Flat faces on solid shapes',T],['Shapes in everyday things',T],['Lines of symmetry',T],['Clockwise and anticlockwise',T],['Patterns',T]],
  [['Right angles',T],['Parallel and perpendicular',T],['Perimeter',T]],
  [['Acute and obtuse angles',F],['Types of triangle',F],['Coordinates',F]],
  [['Angles in degrees',F],['Reflection and translation',F]],
  [['Circles',F],['Angles in shapes',F],['Coordinates in four quadrants',F]]]},
 {id:'me',n:'Measuring',src:()=>fairUnits('me'),y:[
  [['Compare length, weight, capacity',T]],
  [['Longer, heavier, fuller',T],['Begin to measure (with cubes)',T]],
  [['Rulers in cm',T],['Scales in kg',T],['Jugs in ml',T],['Thermometers in °C',T],['Compare with < > =',T],['Choose the right unit',T]],
  [['Millimetres',T],['Metres and centimetres',T],['Grams and kilograms',T]],
  [['Convert units',F],['Area of rectangles',F]],
  [['Volume',F],['Imperial units',F]],
  [['Convert units',F],['Area of triangles',F],['Volume of cuboids',F]]]},
 {id:'st',n:'Charts',src:()=>fairUnits('st'),y:[null,null,
  [['Tally charts',T],['Pictograms',T],['Block diagrams',T],['How many more',T]],
  [['Bar charts with scales',T],['Tables',T]],
  [['Line graphs',F]],[['Line graphs and timetables',F]],[['Pie charts',F],['The mean',F]]]}]},
{g:'English',rows:[
 {id:'ph',n:'Phonics and word reading',src:()=>{const r=readUnits();return r?r.filter(u=>u.strand?u.strand==='word':!/story|sentence/i.test(u.name)).concat(LADS['f-rw']?fairUnits('rw'):[]):null},y:[
  [['Phonics phases 2 to 4',T],['Tricky words',T],['Read simple sentences',T]],
  [['Phase 5 phonics',T],['Magic e',T],['Phonics screening check (real and alien words)',T]],
  [['Year 2 common exception words',T],['Read fluently (read-aloud check with a grown-up, re-reading each book three times)',T],['Suffixes',T]],
  [['Year 3 and 4 exception words',T],['Some prefixes and suffixes (un-, re-, -y, -ful, -er)',T],['Year 3 and 4 prefixes and suffixes with their meanings (dis-, mis-, in-, im-, il-, ir-, re-, sub-, super-, anti-, auto-, inter-, -ly, -ous, -cian, -ation)',T]],[['Read longer words',F]],[['Root words',F]],[['Fluent reading',F]]]},
 {id:'rc',n:'Reading for meaning',src:()=>{const r=readUnits();return r?r.filter(u=>u.strand?u.strand==='meaning':/story|sentence/i.test(u.name)).concat(LADS['f-po']?fairUnits('po'):[]):null},y:[
  [['Talk about stories',T],['Rhymes (Poetry Corner)',T]],[['Answer questions about a story',T],['Predict what happens',T],['Learn poems by heart',T]],
  [['Understand sentences',T],['Inference',T],['Poems: recite by heart, rhyme and repeated lines',T],['Sequence events',T],['Retrieve facts (non-fiction)',T]],
  [['Find facts in a longer story',T],['Explain why (inference)',T],['Predict, main ideas and themes',T],['Retrieve and record from non-fiction',T]],[['Inference with evidence',F]],[['Summarise',F]],[['Compare texts',F]]]},
 {id:'hw',n:'Handwriting',src:()=>writeUnits(),y:[
  [['Form recognisable letters',T]],[['Form letters, capitals and digits',T]],[['Begin to join',T]],
  [['Join letters',T]],[['Joined, legible writing',F]],[['Faster joined writing',F]],[['Own fluent style',F]]]},
 {id:'sp',n:'Spelling',src:()=>fairUnits('sp'),y:[[['Spell by sounds',T],['Reception tricky words',T]],[['Phonics spellings',T],['ff, ll, ss, zz, ck',T],['Adding s, es, ing, ed, er, un-',T],['Days of the week',T],['Year 1 common exception words',T],['Alphabet order',T],['er and est',T],['tch, ve, nk, k and y',T],['Compound words',T]],[['dge, kn, wr, le, tion',T],['Suffixes and changing words',T],['ies plurals',T],['Contractions',T],['Homophones',T],['Soft c, after w, o, ey, al spellings',T],['Year 2 common exception words',T]],[['Year 3 and 4 word list',T],['Prefixes, endings and homophones',T]],[['Year 3 and 4 word list',F]],[['Year 5 and 6 word list',F]],[['Year 5 and 6 word list',F]]]},
 {id:'wc',n:'Writing sentences',src:()=>fairUnits('sn').concat(typeof storyUnits==='function'?storyUnits():[]),y:[[['Write simple sentences',T]],[['Capital letters and full stops',T],['Capitals for names and I',T],['Question and exclamation marks',T],['Join with and',T],['Compose a sentence (picture prompt)',T],['Write own sentences freely (Story Studio: the app checks punctuation and spaces, a grown-up reads the content)',T]],[['Joining words: but, or, because',T],['Past tense',T],['Commas in lists',T],['Apostrophes',T],['Describing phrases',T],['Sentence types',T],['Is running, was running (progressive)',T],['Joining words if and that',T],['Nouns, verbs, adjectives, adverbs',T],['Write a short story (Story Studio: beginning, middle and end; a grown-up reads it)',T]],[['Paragraphs, speech marks',T],['a or an, time and cause words, has and have, headings',T]],[['Fronted adverbials',F]],[['Relative clauses',F]],[['Semicolons, passive voice',F]]]}]},
{g:'Other subjects',rows:[
 {id:'sci',src:()=>extUnits('sci'),n:'Science',y:[[['The natural world: plants, animals, melting and freezing, where animals live',T]],[['Animals, plants, materials, seasons',T],['Weather and day length',T]],[['Living things, habitats, materials',T],['Seeds, bulbs and microhabitats',T]],[['Rocks, light, forces, plants',F]],[['Sound, electricity, states of matter',F]],[['Space, forces, life cycles',F]],[['Evolution, light, electricity',F]]]},
 {id:'geo',src:()=>extUnits('geo'),n:'Geography',y:[[['People and places: homes, celebrations, places near me',T]],[['UK countries and capitals',T],['Land, sea, town and country words',T],['Continents and oceans',T]],[['Maps, compass directions',T],['Bird\'s-eye views and map directions',T],['Compare Norfolk with Kenya',T]],[['Europe and the Americas',F]],[['Rivers, mountains, climate',F]],[['Grid references',F]],[['Fieldwork',F]]]},
 {id:'his',src:()=>extUnits('his'),n:'History',y:[[['Past and present: people who help us, when I was little, long ago in stories',T]],[['Changes in living memory',T]],[['Famous people and events',T],['Local history: Norfolk and Suffolk',T]],[['Stone Age to Iron Age',F]],[['Romans in Britain',F]],[['Anglo-Saxons and Vikings',F]],[['Ancient civilisations',F]]]},
 {id:'fre',src:()=>extUnits('fre'),n:'French',y:[null,null,null,[['Listen and speak',T],['Read and write',T]],[['Phrases and sentences',T]],[['Grammar basics',F]],[['Short writing',F]]]},
 {id:'art',src:()=>extUnits('art'),n:'Art and design',y:[[['Colour mixing (Art Studio)',T]],[['Drawing and colouring',T],['Artists, makers and designers',T],['Painting and sculpture (the app marks knowledge; her own models and paintings are not marked)',T]],[['Colour and pattern',T],['Texture',T]],[['Sketchbooks',F]],[['Great artists',F]],[['Techniques',F]],[['Techniques',F]]]},
 {id:'reason',src:()=>extUnits('reason'),n:'Reasoning puzzles',y:[[['Spot patterns and odd one out',T]],[['Sequences and sorting',T]],[['Logic puzzles',T]],[['Multi-step reasoning',F]],[['Multi-step reasoning',F]],[['Reasoning (prep-school 11+ style)',F]],[['Reasoning (prep-school 11+ style)',F]]]},
 {id:'mus',src:()=>extUnits('mus'),n:'Music',y:[[['Sing songs and rhymes (the app marks finishing rhymes and naming tunes; the sing-along is not marked)',T]],[['Listen and play rhythms',T],['Sing (the app marks pitch listening and singing knowledge, not her voice)',T]],[['Rhythm and pitch',T]],[['Notation',F]],[['Compose',F]],[['Musical history',F]],[['Perform',F]]]}]}];

const fairRow=(id,row)=>typeof LADS!=='undefined'&&LADS['f-'+id]?fairUnits(id).filter(u=>(LADS['f-'+id][u.i].row||row)===row):[];
function extUnits(row){const L=(window.__PROGRESS||[]).filter(x=>x.row===row);if(!L.length)return null;try{return L.flatMap(x=>x.units())}catch(e){return null}}
const NOTGT=['sci','geo','his','art','mus','reason'];
function dashHTML(){const sy=schoolYear(),[t0,t1]=target(),cols=Math.max(7,t1+1);
 const head=`<div class="dg-h"><span></span>${range(cols).map(y=>`<span class="${y===sy?'school':''} ${y>=t0&&y<=t1?'tgt':''}">${YNAME[y]}<small>${YAGE[y]}</small></span>`).join('')}</div>`;
 const cell=(r,y,units)=>{const st=r.y[y];const cls=`${y===sy?'school':''} ${!NOTGT.includes(r.id)&&y>=t0&&y<=t1?'tgt':''}`;
  if(!st&&!(units&&units.some(u=>u.y===y)))return `<span class="dc none ${cls}">—</span>`;
  if(!units)return `<span class="dc nt ${cls}">Not yet taught</span>`;
  const us=units.filter(u=>u.y===y),cov=st?st.filter(s=>s[1]).length:0;
  if(!us.length)return `<span class="dc na ${cls}">Not in app yet</span>`;
  const sec=us.filter(u=>u.sec).length,pas=us.filter(u=>u.pas).length,n=us.length;
  const lab=sec===n?'✓ Secure':pas===n?'Passed, check due':pas?`${pas} of ${n} passed`:`0 of ${n}`;
  return `<button class="dc dgo ${sec===n?'done':pas?'part':'zero'} ${cls}" data-y="${y}" aria-label="${r.n}, ${YNAME[y]}: open the lessons"><b>${lab}</b><span class="mb"><i class="s" style="width:${sec/n*100}%"></i><i class="p" style="width:${(pas-sec)/n*100}%"></i></span><small>${st?`teaches ${cov} of ${st.length}`:'ahead of the curriculum'}</small></button>`};
 return `<h2>{KID}'s progress by subject</h2>
 <p class="who">{KID} is in <b>${YNAME[sy]}</b> (${YAGE[sy]}). Her target is <b>${YNAME[t0]} to ${YNAME[t1]}</b>, two years ahead, and it moves up each September. A step is <b>passed</b> when she finishes one set of it, and <b>secure</b> after 3 more right first time in later sets. What she got wrong comes back inside those sets. "Teaches 3 of 4" means the app covers 3 of the 4 curriculum topics for that year. Tap a subject to see every topic. Science, geography, history, art, music and reasoning have no two-years-ahead target: they are measured by how widely and deeply she covers the National Curriculum, so Today's adventure never picks them as behind.</p>
 <div class="key"><span><i class="k s"></i>Secure</span><span><i class="k p"></i>Passed, check due</span><span><i class="k tg"></i>Her target years</span><span><i class="k sc"></i>Her school year</span><span><i class="k nt"></i>Not yet taught in the app</span></div>
 <div class="dash">${CURR.map(g=>`<div class="dg-g">${g.g}</div>${head}${g.rows.map(r=>{const units=r.src?r.src():null;return `<div class="dg-r" data-r="${r.id}"><button class="dn">${r.n}</button>${range(cols).map(y=>cell(r,y,units)).join('')}</div><div class="dg-x" id="dx-${r.id}" hidden></div>`}).join('')}`).join('')}</div>
 <p class="note">Years follow the England National Curriculum (2014), with the Early Years goals for Reception, summarised per year. A new national curriculum is due from September 2028, so the year labels will need checking then. Off-screen learning isn't recorded here.</p>`}
/* 14 Dec 2026 (the parent: "access the missing lessons directly rather than search"): every lesson listed on the dashboard is a button
   that opens that exact lesson. Lessons not done yet come first in each year, marked ▶. Tapping a year's cell opens the subject at
   that year. A grown-up's tap opens the lesson even if she has not reached it; nothing is locked or unlocked by age or date. */
const DASHU={};
function dashDetail(id){const r=CURR.flatMap(g=>g.rows).find(x=>x.id===id);const units=r.src?r.src():null;DASHU[id]=units||[];
 const ys=[...new Set(r.y.map((st,y)=>st?y:-1).concat((units||[]).map(u=>u.y)))].filter(y=>y>=0).sort((a,b)=>a-b);
 return ys.map(y=>{const st=r.y[y]||[];const us=(units||[]).map((u,k)=>[u,k]).filter(([u])=>u.y===y).sort((a,b)=>(a[0].pas-b[0].pas)||(a[1]-b[1]));const todo=us.filter(([u])=>!u.pas).length;
  return `<div class="dx-y" data-y="${y}"><b>${YNAME[y]}</b>${st.length?`<ul>${st.map(s=>`<li class="${s[1]?'in':'out'}">${s[1]?'In the app: ':'Not in the app yet: '}${s[0]}</li>`).join('')}</ul>`:''}${us.length?`<p class="dx-todo">${todo?`${todo} not done yet. Tap one to open it:`:'All done. Tap one to practise it again:'}</p><p>${us.map(([u,k])=>`<button class="chip dgo-l ${u.sec?'s':u.pas?'p':'todo'}" data-u="${k}"${u.go?'':' disabled'}>${u.pas?'':'▶ '}${u.lbl||u.name}${u.sec?' ✓':u.pas?' (check due)':''}</button>`).join('')}</p>`:''}</div>`}).join('')}
/* open one lesson from its dashboard unit; returns false only if the unit has no way in */
function dashOpen(g){if(!g)return false;stopTalk();try{endRounds()}catch(e){}R=null;ARG=null;VIEW='play';document.body.dataset.v='play';window.scrollTo(0,0);
 switch(g.t){case'L':window.__DASHF=1;try{startLevel(g.w,g.i)}finally{window.__DASHF=0}break;case'T':startStage(g.w,g.k,g.s);break;case'R':rStart(g.s);break;case'B':rStory(g.s);break;case'W':wStart(g.s,g.i);break;
  case'S':stoHome();if(g.kind==='s')stoPick();else stoSpark();break;
  case'K':if(!LK.openSkill(g.land,g.si,g.id)){go('parent');return false}break;default:go('parent');return false}
 try{hud()}catch(e){}return true}
function dashShow(id,y){const x=$('#dx-'+id);if(!x)return;x.innerHTML=dashDetail(id);x.hidden=false;
 x.querySelectorAll('.dgo-l').forEach(b=>b.onclick=()=>{const u=DASHU[id][+b.dataset.u];if(u)dashOpen(u.go)});
 if(y!=null){const yb=x.querySelector(`.dx-y[data-y="${y}"]`);if(yb){yb.classList.add('dx-hi');yb.scrollIntoView({block:'start'})}}}
function wireDash(){app.querySelectorAll('.dn').forEach(b=>b.onclick=()=>{const id=b.parentElement.dataset.r,x=$('#dx-'+id);if(x.hidden)dashShow(id);else x.hidden=true});
 app.querySelectorAll('.dg-r .dgo').forEach(b=>b.onclick=()=>dashShow(b.closest('.dg-r').dataset.r,+b.dataset.y))}
window.__DASH={units:id=>{const r=CURR.flatMap(g=>g.rows).find(x=>x.id===id);return r&&r.src?r.src()||[]:[]},open:g=>dashOpen(g),show:(id,y)=>dashShow(id,y)};

/* 14 Dec 2026: dashboard lesson buttons (finger-sized for the iPad) */
{const st=document.createElement('style');st.textContent=`button.dc{border:0;color:inherit;font:inherit;width:100%;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
button.dc:active{transform:scale(.97)}
.dx-y .dx-todo{margin:6px 0 2px;color:var(--soft);font-size:13px}
button.chip{border:2px solid transparent;color:inherit;font:600 14px Fredoka,system-ui,sans-serif;min-height:44px;padding:6px 12px;border-radius:14px;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
button.chip.todo{border-color:#ff5fa2;background:rgba(255,95,162,.16)}button.chip.s{color:#3b2a00}button.chip:active{transform:scale(.97)}
.dx-y.dx-hi{outline:3px solid #ff5fa2;outline-offset:4px;border-radius:12px}`;document.head.appendChild(st)}
