/* Teach the method in every step (6 Dec 2026, thread "Teach the method in every step").
   An overlay on the existing engines. It never edits content files and never touches progress keys: its own state lives in S.teach.
   For every unit (a Fair/Bee/maths ladder step, a times-table stage, an island skill, a reading stage) it adds:
   1. a LESSON before her first question (an interactive demo for young content, a worked example for older content),
      replayed after two misses in a row, and always one tap away on the "Show me how" button;
   2. GUIDED PRACTICE: a hint strip under the question that fades as she gets questions right first time (full method, then a cue, then nothing);
   3. a WALK-THROUGH on a wrong answer: the method applied to THIS question. First miss: the method up to the last step, then "now you try".
      Second miss: the whole method to the answer;
   4. UNDERSTANDING questions ("why", "spot the mistake", "which method") mixed into her rounds.
   Content registers with TEACH.add(key, spec). Keys: L:<ladder>:<step name>, T:<mul|div>:<stage id>, K:<land>:<skill id>, R:<reading stage index>.
   spec = {lesson: beats | (example)=>beats, walk: (item)=>beats, cue: string | (item)=>string, why: [()=>Q], native: 'reason'}
   beat = {say, text?, html?, tap?:{opts:[html], ans, no?}, reveal?:true, lang?}
   Q (understanding) = {say, html?, opts:[text], ans, why}
   Automated browsers (navigator.webdriver) skip all of this unless window.__teachtest is set, so the older play-through tests keep
   their timing. tests/teachtest.js and tests/teachplay.js set it and drive the real screens with teaching switched on. */
(function(){
const T=window.TEACH={U:{},
 on:()=>!(navigator.webdriver&&!window.__teachtest)&&!(S.teach&&S.teach.off)&&!(window.PLACECHK&&PLACECHK.placing()),
 add(key,spec){if(T.U[key])throw new Error('TEACH duplicate '+key);T.U[key]=spec;return spec},
 /* several units share one spec (same method) */
 addAll(keys,spec){keys.forEach(k=>T.add(k,spec))},
 /* audit 7 Dec 2026 (lands/fix-*.js): replace a unit's spec whole, or patch some of its parts (lesson, walk, cue, why, because, ans) */
 fix(key,spec){if(!T.U[key])throw new Error('TEACH fix of unknown unit '+key);const o=T.U[key];T.U[key]=Object.assign({y:o.y,native:o.native},spec);return T.U[key]},
 patch(key,part){if(!T.U[key])throw new Error('TEACH patch of unknown unit '+key);T.U[key]=Object.assign({},T.U[key],part);return T.U[key]}};
const st=()=>S.teach||(S.teach={seen:{},ok:{},miss:{}});
const strip=s=>String(s??'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
T.strip=strip;
const W=ms=>new Promise(r=>setTimeout(r,window.__fast||window.__teachtest?Math.min(ms,30):ms));

/* ---------- state ---------- */
T.level=key=>{const s=st(),n=s.ok[key]||0;return n<2?2:n<4?1:0};     /* hints fade: 2 = method, 1 = cue, 0 = none */
T.needLesson=key=>{const s=st();return !s.seen[key]||s.seen[key]==='again'};
T.res=(key,first)=>{if(!key||!T.on())return;const s=st();if(first){s.ok[key]=(s.ok[key]||0)+1;s.miss[key]=0}
 else{s.miss[key]=(s.miss[key]||0)+1;if(s.miss[key]>=2){s.seen[key]='again';s.ok[key]=0;s.miss[key]=0}}save()};

/* ---------- the overlay ---------- */
let OPEN=null;
T.isOpen=()=>!!OPEN;
function el(){let o=document.getElementById('tch');if(!o){o=document.createElement('div');o.id='tch';o.hidden=true;document.body.appendChild(o)}return o}
/* Year 3+ cream card: any light text a visual brought from the night theme is darkened where it would be hard to read */
const _lum=c=>{const m=String(c).match(/[\d.]+/g);if(!m)return null;const [r,g,b,a]=m.map(Number);if(a===0)return null;const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
T.fixOld=root=>{if(!root)return;const bgOf=e=>{while(e&&e!==root.parentElement){const c=getComputedStyle(e).backgroundColor;const l=_lum(c);if(l!=null&&!/rgba\(.*,\s*0(\.[0-3]\d*)?\)$/.test(c))return l;e=e.parentElement}return 1};
 for(const t of root.querySelectorAll('*')){if(t instanceof SVGElement)continue;const fg=_lum(getComputedStyle(t).color);if(fg==null)continue;const bg=bgOf(t);if((Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)<3)t.style.setProperty('color',bg>.4?'#23233a':'#fff','important')}};
/* literacy 7 Dec: a French card with English words in it ("Say them with Lapin: « six » « sept »") says each part in its own
   language, in order, so a child who can't read yet hears the English instruction too */
T.speakBeat=async(b,cap)=>{const c=strip(cap||'');
 if(b.lang==='fr'&&window.H&&/«/.test(c)){const tok=OPEN,cur=window.__tch;const parts=c.split(/(«[^»]*»)/).map(s=>s.trim()).filter(s=>/[a-zà-ÿ]/i.test(s));
  for(const s of parts){if(OPEN!==tok||window.__tch!==cur)return;if(s.startsWith('«'))await H.say(s.replace(/[«»]/g,'').trim(),{lang:'fr'});else await say(s.replace(/^[,:.;!?\s]+/,''))}return}
 if(b.lang==='fr'&&window.H)return H.say(b.say,{lang:'fr'});return say(b.say||c)};
T.play=(beats,opt={})=>new Promise(res=>{if(!beats||!beats.length)return res(false);
 const o=el();const tok={};OPEN=tok;let i=0;stopTalk();
 const lab=opt.mode==='walk'?(opt.full?'Let me show you':'Let\'s work it out'):opt.mode==='why'?'Why?':'Let\'s learn';
 const close=()=>{if(OPEN!==tok)return;OPEN=null;o.hidden=true;o.innerHTML='';window.__tch=null;stopTalk();res(true)};
 const show=async()=>{if(OPEN!==tok)return;const b=beats[i],last=i===beats.length-1;
  const cap=b.text!==undefined?b.text:b.say;
  o.innerHTML=`<div class="tch-card ${opt.mode||'lesson'} ${opt.old?'old':''}" role="dialog" aria-label="${lab}">
   <div class="tch-top"><span class="tch-lab">${opt.mode==='walk'?'💡':'🌟'} ${lab}</span><span class="tch-dots">${beats.map((_,j)=>`<i class="${j<i?'on':j===i?'now':''}"></i>`).join('')}</span>
    <button class="tch-ic" id="tSay" aria-label="Say it again">🔊</button><button class="tch-ic" id="tX" aria-label="Close">✕</button></div>
   ${b.html?`<div class="tch-vis">${b.html}</div>`:''}<p class="tch-cap">${PHA.plain(cap||'')}</p>
   ${b.tap?`<div class="tch-opts">${b.tap.opts.map((x,j)=>`<button class="tch-opt" data-j="${j}">${x}</button>`).join('')}</div>`:''}
   <div class="tch-row">${b.tap?'':`<button class="tch-go" id="tNext">${last?(opt.end||'Now you try! ▶'):'Next ▶'}</button>`}</div></div>`;
  o.hidden=false;if(opt.old)T.fixOld(o.querySelector('.tch-vis'));
  window.__tch={mode:opt.mode||'lesson',key:opt.key,i,n:beats.length,tap:b.tap?b.tap.ans:null,cap:PHA.plain(strip(cap)),reveal:!!b.reveal};
  o.querySelector('#tX').onclick=close;o.querySelector('#tSay').onclick=()=>T.speakBeat(b,cap);
  T.speakBeat(b,cap);
  /* staged reveal: children marked .ts appear one by one, so a method unfolds step by step */
  const ts=[...o.querySelectorAll('.ts')];
  if(b.tap){o.querySelectorAll('.tch-opt').forEach(x=>x.onclick=async()=>{if(OPEN!==tok)return;const j=+x.dataset.j;
    if(j===b.tap.ans){x.classList.add('yes');chime();await W(700);if(OPEN!==tok)return;if(last)return close();i++;show()}
    else{x.classList.add('no');boop();say(b.tap.no||'Not that one. Look again.')}})}
  else o.querySelector('#tNext').onclick=()=>{if(last)return close();i++;show()};
  /* staged reveal after the buttons work, so a quick tap is never lost */
  for(const t of ts){await W(650);if(OPEN!==tok||window.__tch&&window.__tch.i!==i)return;t.classList.add('in')}};
 show()});
T.close=()=>{const o=document.getElementById('tch');if(o&&OPEN){OPEN=null;o.hidden=true;o.innerHTML='';window.__tch=null}};

/* ---------- building beats from a spec ---------- */
T.lessonFor=(key,example)=>{const sp=T.U[key];if(!sp)return null;let b=typeof sp.lesson==='function'?sp.lesson(example):sp.lesson;
 if(!b&&sp.walk&&example)b=sp.walk(example);return b&&b.length?b:null};
/* an understanding question carries its own reason: walk through it instead of the step's method parser */
const whyWalk=q=>{const r=strip(q.why||q.help||'');const a=q.opts?strip(q.opts[q.ans]):q.ch?strip((q.ch.find(c=>String(c.v)===String(q.ans))||{}).s):'';
 return[{text:'Read each answer slowly. Which one really explains it, not just sounds right?'},{text:'Think it through: '+r},{text:`So the answer is: ${a}.`,reveal:true}]};
T.walkFor=(key,item,full)=>{const sp=T.U[key];if(!sp||!sp.walk)return null;let b;try{b=item&&item.__why?whyWalk(item):sp.walk(item)}catch(e){console.warn('walk',key,e);return null}
 if(!b||!b.length)return null;if(full)return b;const pre=b.filter(x=>!x.reveal);return pre.length?pre:null};
T.cueFor=(key,item,fallback)=>{const sp=T.U[key];if(!sp)return fallback||'';const c=typeof sp.cue==='function'?sp.cue(item):sp.cue;return c||fallback||''};
/* the hint strip (audit 7 Dec 2026): a short method cue for THIS question, never the walk-through and never the answer.
   It fades as she gets questions right first time (shown at level 2 and 1, gone at 0). No cue means no strip. */
T.hintHTML=(key,item,fallback)=>{if(!T.on())return '';const lv=T.level(key);if(!lv)return '';
 const c=strip(T.cueFor(key,item,''));if(!c)return '';
 const ans=strip(T.A?T.A(item):'').toLowerCase();const sp=T.U[key];const an2=sp&&sp.ans?strip(String(sp.ans(item))).toLowerCase():'';const q=(strip(T.Q?T.Q(item):'')+' '+(item&&typeof item==='object'?['a','b','c','n','k','t'].map(f=>typeof item[f]==='number'?item[f]:'').join(' '):'')).toLowerCase();
 const has=(l,a)=>!!a&&(/^[\d.,\/−-]+$/.test(a)?new RegExp('(^|[^0-9.,/])'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^0-9]|$)').test(l):a.length>=3&&l.includes(a));
 const leak=x=>{x=x.toLowerCase();return (has(x,ans)&&!has(q,ans))||(has(x,an2)&&!has(q,an2))};
 /* a cue sentence that would name the answer is dropped; the rest of the cue still shows */
 const keep=leak(c)?c.split(/(?<=[.!?:])\s+/).filter(x=>!leak(x)).join(' '):c;if(!keep.trim())return '';
 return `<p class="tch-h l${lv}" id="tchH"><b>💡</b> ${PHA.plain(keep)}</p>`};
T.oldFor=key=>{const sp=T.U[key];return !!(sp&&sp.y>=3)};
/* a worked example must never be the question she is about to answer: draw a fresh one from the same generator */
T.genFor=key=>{const m=/^L:([^:]+):(.*)$/.exec(key);if(m){const st0=(LADS[m[1]]||[]).find(x=>x.name===m[2]);return st0&&st0.gen}
 if(key.startsWith('K:'))return ORIG[key];return null};
T.example=(key,cur)=>{const g=T.genFor(key);if(!g)return cur;const sig=x=>strip(JSON.stringify([x.big,x.say,x.line,x.a,x.b,x.speak,x.frWord,x.key,x.word,x.n,x.k,x.opts&&x.ans!=null?x.opts[x.ans]:null]));const ck=cur?sig(cur):'';let e=null;
 for(let i=0;i<25;i++){try{e=g()}catch(x){return cur}if(!e||e.__why)continue;if(sig(e)!==ck)return e}return e||cur};
T.lesson=async(key,cur,why)=>{const example=T.example(key,cur);const b=T.lessonFor(key,example);if(!b)return false;st().seen[key]=new Date().toISOString().slice(0,10);save();
 return T.play(b,{mode:'lesson',key,old:T.oldFor(key),end:why==='again'?'Let\'s try again ▶':'Now you try! ▶'})};
T.walk=async(key,item,full)=>{const b=T.walkFor(key,item,full);if(!b)return false;
 return T.play(b,{mode:'walk',key,full,old:T.oldFor(key),end:full?'Now tap the answer ▶':'Now you try! ▶'})};
/* an understanding question in neutral form -> an item the engine can render */
T.whyQ=key=>{const sp=T.U[key];if(!sp||!sp.why||!sp.why.length)return null;const g=sp.why[Math.floor(Math.random()*sp.why.length)];const q=g();q.__why=1;return q};

/* ---------- Rainbow Fair / Bee / adding and taking-away ladders, and times tables (maths.js engine) ---------- */
const ladKey=()=>{try{if(!R)return null;if(R.kind==='story'||R.w==='rea'||R.w==='wri')return null;
 if(LADS[R.w]){const x=R.items&&R.items[R.q];if(!x)return null;const st0=LADS[R.w][x.s];return st0?`L:${R.w}:${st0.name}`:null}
 if(R.w==='mul'||R.w==='div')return `T:${R.w}:${R.kind}`}catch(e){}return null};
const ladItem=()=>{try{const x=R.items[R.q];if(R.w==='mul'||R.w==='div'){const n=typeof x==='object'?x.n:x;return{n,k:x&&x.k||R.k,stage:R.kind}}return x&&x.it}catch(e){return null}};
T.ladKey=ladKey;T.ladItem=ladItem;
const toFair=q=>({big:q.big||q.say,sub:q.sub||'Think it through',line:q.say,scene:q.html||'',ch:q.opts.map((o,i)=>({v:i,h:o,s:PHA.optSay(q.say,strip(o))})),ans:q.ans,wide:true,
 help:q.why,right:q.why,__why:1});
/* every ladder start: one understanding question goes into the round (it counts toward the step like any question) */
const _start=startLevel;
startLevel=function(w,lvl){_start(w,lvl);if(!T.on()||!R||R.w!==w)return;
 const L=LADS[w];const key=`L:${w}:${L[lvl].name}`;const q=T.whyQ(key);
 if(q&&R.items.length>=4){const pos=Math.max(R.items.findIndex(x=>x.s===lvl&&!x.tag)+3,2);if(R.items[pos]&&!R.items[pos].tag)R.items[pos]={s:lvl,it:toFair(q),tag:undefined}}
};
/* understanding questions render through the Fair renderer whatever ladder she is on */
for(const k of Object.keys(GEN)){const g=GEN[k];GEN[k]=function(x){if(x&&x.it&&x.it.__why&&k!=='fair')return GEN.fair(x);return g.apply(this,arguments)}}
const _next=nextQ;
nextQ=function(){_next.apply(this,arguments);T.afterQ()};
T.afterQ=async()=>{if(!T.on())return;const key=ladKey();if(!key||!T.U[key])return;const item=ladItem(),tok=R;
 /* hint strip under the question */
 const h=T.hintHTML(key,item,item&&item.help);const old=document.getElementById('tchH');old&&old.remove();
 if(h){const sub=document.getElementById('sub');sub&&sub.insertAdjacentHTML('afterend',h)}
 if(T.needLesson(key)){const again=st().seen[key]==='again';await W(60);if(R!==tok)return;await T.lesson(key,item,again?'again':'');if(R!==tok)return;say(R.line)}};
const _shell=shell;
shell=function(){_shell.apply(this,arguments);const h=document.getElementById('hear');if(h&&T.on()&&!document.getElementById('tchBtn'))h.insertAdjacentHTML('beforebegin',`<button class="icon tch-b" id="tchBtn" aria-label="Show me how">💡<small>Show me how</small></button>`)};
/* a wrong answer on a ladder question */
T.ladWrong=async()=>{if(!T.on())return false;const key=ladKey();if(!key||!T.U[key])return false;const sp=T.U[key];if(sp.native)return false;
 const tok=R,item=ladItem();R.__wn=(R.__wnq===R.q?R.__wn:0)+1;R.__wnq=R.q;const full=R.__wn>=2;
 await W(250);if(R!==tok)return true;const ok=await T.walk(key,item,full);if(R!==tok)return true;
 if(full){const box=document.getElementById('choices');const a=window.__ans;box&&box.querySelectorAll('.bub').forEach(b=>{if(String(b.dataset.v)===String(a))b.classList.add('glow')})}
 say(R.line);return ok};
const wrapWrong=(fn,onWrongArg)=>function(){const a=[...arguments];const ow=a[onWrongArg];
 a[onWrongArg]=function(b){const key=T.on()&&ladKey();if(key&&T.U[key]&&!T.U[key].native&&T.U[key].walk){T.ladWrong();return}return ow&&ow.apply(this,arguments)};return fn.apply(this,a)};
askC=wrapWrong(askC,4);ask=wrapWrong(ask,3);
/* Bee letter and word tiles: a wrong tile is caught before the tile handler runs */
const _build=buildQ;
buildQ=function(q){_build.apply(this,arguments);const box=document.getElementById('choices');if(!box)return;
 box.addEventListener('click',e=>{const b=e.target.closest('.bub');if(!b||!T.on()||!R||R.lock||b.classList.contains('used'))return;
  const t=q.tiles[+b.dataset.v],want=q.tiles[window.__ans];if(want!==undefined&&t!==want)setTimeout(()=>T.ladWrong(),0)},true)};
const _lvl=lvlRec;
lvlRec=function(w,first){try{T.res(ladKey(),first)}catch(e){}return _lvl.apply(this,arguments)};
const _rec=rec;
rec=function(w,k,n,first){try{T.res(ladKey(),first)}catch(e){}return _rec.apply(this,arguments)};
const _stage=startStage;
startStage=function(){return _stage.apply(this,arguments)}; /* its first question goes through nextQ, which brings the lesson */

/* ---------- island lands (kit.js) and the Discovery Academy ---------- */
const ORIG={};
const tagG=(landId,G)=>{if(!G||G.__tch)return;Object.defineProperty(G,'__tch',{value:1});
 /* several lands can share one G (Potion Lab + Greenhouse, the four Palace rooms): key each skill by the land whose steps hold it */
 const owner=id=>{const own=Object.values(LK.LANDS).filter(L=>(L.STEPS||[]).some(st=>st.skills.includes(id)));return (own.find(L=>L.id===landId)||own.find(L=>L.G===G)||own[0]||{id:landId}).id};
 for(const id of Object.keys(G)){const g=G[id];if(typeof g!=='function')continue;const key=`K:${owner(id)}:${id}`;ORIG[key]=ORIG[key]||g;
  G[id]=function(){if(T.on()&&T.U[key]&&T.U[key].why&&Math.random()<0.18){const q=T.whyQ(key);if(q)return Object.assign({key:'why#'+q.say+'#'+q.opts[q.ans],wordy:true,hear:q.opts.map(o=>PHA.optSay(q.say,strip(o)))},q,{opts:q.opts,__tk:key})}
   const Q=g.apply(this,arguments);if(Q&&typeof Q==='object'){Q.__tk=key;if(Q.mount&&!Q.mount.__tch){const m=Q.mount;Q.mount=function(box,answer){const self=this;
     const go=()=>{const r=m.call(self,box,(first)=>{T.res(key,first);
      /* 7 Dec: a custom screen that reports a miss without the shared wrong sound (the float-or-sink experiment) still gets the full method walk-through before the next question */
      if(!first&&!Q.__wn&&T.on()&&T.U[key]&&T.U[key].walk&&!T.U[key].native&&!OPEN){Q.__wn=2;return T.walk(key,Q,true).then(()=>answer(first))}return answer(first)});try{const q=document.querySelector('.lk-q');document.getElementById('tchH')?.remove();const h=T.hintHTML(key,Q,Q.cue);if(q&&h)q.insertAdjacentHTML('afterend',h)}catch(e){}return r};
     if(T.on()&&T.needLesson(key)){const again=st().seen[key]==='again';T.lesson(key,Q,again?'again':'').then(()=>{if(box.isConnected){go();say(Q.say)}})}else go()};Q.mount.__tch=1}}
   return Q}}};
for(const L of Object.values(LK.LANDS))tagG(L.id,L.G);
const _round=LK.round;
LK.round=function(app,L,si,cfg,force){if(cfg&&cfg.G)tagG(L.id,cfg.G);return _round.apply(this,arguments)};
const _ask=LK.ask;
LK.ask=function(box,Q,onRight){const key=Q&&Q.__tk;
 const go=()=>{_ask.call(this,box,Q,first=>{T.res(key,first);return onRight(first)});
  if(T.on()&&key&&T.U[key]){const q=box.parentElement&&box.parentElement.querySelector('.lk-q');const h=T.hintHTML(key,Q,Q.cue);document.getElementById('tchH')?.remove();if(q&&h)q.insertAdjacentHTML('afterend',h)}};
 if(T.on()&&key&&T.U[key]&&T.needLesson(key)){const again=st().seen[key]==='again';box.innerHTML='';T.lesson(key,Q,again?'again':'').then(()=>{if(box.isConnected||document.body.contains(box)){go();H.say(Q.say,Q.lang?{lang:Q.lang}:{})}})}
 else go()};
const _top=LK.topbar;
LK.topbar=function(){const s=_top.apply(this,arguments);if(!T.on())return s;return s.replace('<button class="lk-ic say"','<button class="lk-ic tch-b" id="tchBtn" aria-label="Show me how">💡</button><button class="lk-ic say"')};
const _wrong=H.wrong;
H.wrong=function(){const r=_wrong.apply(this,arguments);try{const Q=window.__lkQ;const key=Q&&Q.__tk;
 if(T.on()&&key&&T.U[key]&&T.U[key].walk&&!T.U[key].native&&document.querySelector('.lk-q')&&!OPEN){Q.__wn=(Q.__wn||0)+1;const full=Q.__wn>=2;
  setTimeout(async()=>{if(window.__lkQ!==Q)return;await T.walk(key,Q,full);if(window.__lkQ===Q&&full){const o=document.querySelectorAll('#lkO .lk-opt,#pzO .lk-opt');o[Q.ans]&&o[Q.ans].classList.add('glow')}},60)}}catch(e){}return r};
/* the "Show me how" button anywhere */
document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#tchBtn'))return;e.preventDefault();e.stopPropagation();T.showMe()},true);
T.curKey=()=>{if(document.querySelector('.lk-q')&&window.__lkQ&&window.__lkQ.__tk)return window.__lkQ.__tk;return ladKey()||(window.__readKey&&window.__readKey())};
T.curItem=()=>document.querySelector('.lk-q')&&window.__lkQ&&window.__lkQ.__tk?window.__lkQ:ladItem();
T.showMe=async()=>{const key=T.curKey();if(!key||!T.U[key]){say('Have a go, and I\'ll help if you get stuck.');return}
 await T.lesson(key,T.curItem(),'show');const line=R&&R.line||window.__lkQ&&window.__lkQ.say;line&&say(line)};

/* ---------- look ---------- */
const css=document.createElement('style');css.textContent=`
#tch{position:fixed;inset:0;z-index:40;display:grid;place-items:center;background:rgba(5,6,30,.72);padding:14px;font-family:Fredoka,system-ui,sans-serif}
#tch[hidden]{display:none}
.tch-card{width:min(920px,100%);max-height:calc(100vh - 28px);overflow:auto;border-radius:30px;background:linear-gradient(#262b7a,#1b1f5c);border:5px solid #ffe48a;box-shadow:0 0 50px rgba(255,228,138,.35);padding:16px 22px 20px;color:#fff7e0;display:flex;flex-direction:column;align-items:center;gap:10px}
.tch-card.walk{border-color:#7cd6ff;box-shadow:0 0 50px rgba(124,214,255,.35)}
.tch-card.old{background:#fbf8f1;color:#23233a;border:3px solid #c9b98f;box-shadow:0 10px 40px rgba(0,0,0,.4);font-family:Georgia,'Times New Roman',serif}
.tch-card.old .tch-cap{color:#23233a;font-size:25px;font-family:Georgia,'Times New Roman',serif;font-weight:400}.tch-card.old .tch-lab{color:#7a5a12;background:#f1e6c8;border-color:#c9b98f}.tch-card.old .tch-vis{background:#fff;border-color:#e3d9bd;color:#23233a}
.tch-top{width:100%;display:flex;align-items:center;gap:10px}
.tch-lab{font:700 21px Fredoka,sans-serif;padding:6px 16px;border-radius:18px;background:#1f2366;border:3px solid #3d4299;color:#ffe48a;white-space:nowrap}
.tch-dots{flex:1;display:flex;gap:7px;justify-content:center}.tch-dots i{width:30px;height:11px;border-radius:7px;background:#3d4299}.tch-dots i.on{background:#ffe48a}.tch-dots i.now{background:#ff5fa2}
.tch-ic{width:60px;height:60px;border-radius:50%;border:3px solid #3d4299;background:#1f2366;color:#fff;font-size:25px;display:grid;place-items:center;flex:none;cursor:pointer;touch-action:manipulation}
.tch-vis{width:100%;border-radius:22px;background:rgba(10,12,50,.55);border:3px solid #3d4299;padding:12px;display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:10px;font-size:30px;text-align:center;min-height:90px}
.tch-vis svg{max-width:100%;height:auto}
.tch-cap{font:600 28px/1.3 Fredoka,sans-serif;text-align:center;margin:2px 6px;max-width:860px}
.tch-cap b,.tch-vis b{color:#ffe48a}.tch-card.old .tch-cap b,.tch-card.old .tch-vis b{color:#9a3d00}
.tch-row{display:flex;gap:14px;justify-content:center}
.tch-go{font:800 30px 'Baloo 2',Fredoka,sans-serif;min-height:80px;padding:12px 40px;border-radius:40px;border:4px solid #ffe48a;background:linear-gradient(#ff7ab8,#ff4f98);color:#fff;cursor:pointer;touch-action:manipulation}
.tch-card.old .tch-go{background:#2d4a8a;border-color:#2d4a8a;font-family:Georgia,serif;font-size:26px}
.tch-opts{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
.tch-opt{min-width:120px;min-height:100px;padding:8px 16px;border-radius:24px;border:4px solid #3d4299;background:#1f2366;color:#fff;font:700 36px Fredoka,sans-serif;cursor:pointer;touch-action:manipulation}
.tch-card.old .tch-opt{background:#fff;color:#23233a;border-color:#c9b98f;font-family:Georgia,serif}
.tch-opt.yes{border-color:#6ee7a8;box-shadow:0 0 30px rgba(110,231,168,.8)}.tch-opt.no{opacity:.35}
.ts{opacity:0;transform:translateY(8px);transition:opacity .35s,transform .35s}.ts.in{opacity:1;transform:none}
.tch-h{margin:4px auto 6px;max-width:900px;padding:8px 16px;border-radius:18px;background:rgba(124,214,255,.14);border:2px dashed #7cd6ff;color:#dff4ff;font:600 21px/1.3 Fredoka,sans-serif;text-align:center}
.tch-h.l1{border-style:dotted;opacity:.9}
.tch-b{position:relative}.tch-b small{display:none}
/* method pictures */
.tv-row{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}
.tv-col{border-collapse:collapse;font:700 40px/1.1 'Courier New',monospace;margin:auto}.tv-col td{width:44px;height:50px;text-align:center}.tv-col tr.ln td{border-top:4px solid currentColor}.tv-col .cy{font-size:22px;color:#ff8fc0;height:24px}.tv-col .hd{font:600 18px Fredoka,sans-serif;color:#9fd8ff;height:24px}
.tv-pv{display:flex;gap:6px}.tv-pv div{border:3px solid #7cd6ff;border-radius:12px;padding:6px 12px;min-width:64px}.tv-pv small{display:block;font-size:16px;color:#9fd8ff}
.tv-big{font:800 46px 'Baloo 2',Fredoka,sans-serif}.tv-eq{font:700 36px Fredoka,sans-serif}
.tv-chip{display:inline-block;padding:4px 14px;border-radius:14px;background:#33408f;margin:3px;font-size:26px}
.tch-card.old .tv-chip{background:#eee6d0}
.tv-x{color:#ff8a8a;text-decoration:line-through}.tv-ok{color:#7dffb0}.tch-card.old .tv-ok{color:#1d7a43}.tch-card.old .tv-x{color:#b3261e}
.tch-card.old .tv-nl text{fill:#23233a}.tch-card.old .tv-nl line{stroke:#6a6a8a}.tch-card.old .tv-nl path{stroke:#c0392b}.tch-card.old .tv-pv small{color:#2d4a8a}.tch-card.old .tv-pv div{border-color:#2d4a8a}
.tch-card.old .tch-vis svg text{fill:#23233a!important}.tch-card.old .tch-vis td,.tch-card.old .tch-vis th{background:#fffaf0!important;color:#23233a!important;border-color:#b9b39f!important}.tch-card.old .tch-vis td[style*="background"],.tch-card.old .tch-vis tr[style*="background"] td{background:#fff0b3!important}.tch-card.old .tch-vis td *,.tch-card.old .tch-vis th *{color:#23233a!important}
@media (max-height:760px){.tch-cap{font-size:23px}.tch-go{min-height:66px;font-size:26px}.tch-vis{font-size:26px}.tch-ic{width:52px;height:52px}}
`;document.head.appendChild(css);
})();
/* ---------- reading (reading.js): lesson before the first question of a stage, walk-through on a wrong answer ---------- */
(function(){const T=TEACH;if(typeof rNext!=='function')return;
const key=()=>{try{return R&&R.w==='rea'&&R.kind!=='story'&&typeof R.s==='number'?`R:${R.s}`:null}catch(e){return null}};
const item=()=>{try{return RSTG[R.s].items[R.i]}catch(e){return null}};
window.__readKey=key;
const _n=rNext;rNext=function(){_n.apply(this,arguments);if(!T.on())return;const k=key();if(!k||!T.U[k])return;R.__wn=0;const tok=R;
 const sub=document.getElementById('sub');document.getElementById('tchH')?.remove();const h=T.hintHTML(k,item(),T.U[k].cue);if(h&&sub)sub.insertAdjacentHTML('afterend',h);
 if(T.needLesson(k)){const again=(S.teach.seen||{})[k]==='again';setTimeout(async()=>{if(R!==tok)return;await T.lesson(k,item(),again?'again':'');if(R===tok&&R.line)say(R.line)},60)}};
const _w=rWrong;rWrong=function(){const r=_w.apply(this,arguments);try{const k=T.on()&&key();if(k&&T.U[k]&&T.U[k].walk){R.__wn=(R.__wn||0)+1;const full=R.__wn>=2,tok=R;
 /* word stones already sound the word out in place after a first miss, so the card comes on the second */
 if(R.kind==='word'&&!full)return r;setTimeout(async()=>{if(R!==tok)return;await T.walk(k,item(),full);if(R===tok&&R.line)say(R.line)},R.kind==='word'?2600:80)}}catch(e){}return r};
const _r=rRec;rRec=function(first){try{T.res(key(),first)}catch(e){}return _r.apply(this,arguments)};
})();
/* ---------- rooms with no question flow (Writing Desk, Show a Grown-up, Drawing): a "Show me how" button on every task card ---------- */
(function(){const T=TEACH;
new MutationObserver(()=>{if(!T.on())return;const app=document.getElementById('app');if(!app)return;
 for(const land of ['a-wri','a-show','draw']){const L=LK.LANDS[land];if(!L)continue;
  L.STEPS.forEach((st,si)=>{for(const id of st.skills){const k=`K:${land}:${id}`;if(!T.U[k])continue;
   const card=land==='a-wri'?app.querySelector(`.ac-room[data-w="${id}"]`):land==='a-show'?app.querySelector(`.ac-room[data-t="${id}"]`):(app.querySelector('.lk h2')&&/Draw With Me/.test(app.querySelector('.lk h2').textContent)?app.querySelector(`.lk-step[data-step="${si}"]`):null);
   if(card&&!card.querySelector('.tch-card-b')){card.insertAdjacentHTML('beforeend',`<span class="tch-card-b lk-pill" role="button" data-tk="${k}" style="margin-top:8px;min-height:48px">💡 Show me how</span>`)}}})}
}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.tch-card-b');if(!b)return;e.preventDefault();e.stopPropagation();T.lesson(b.dataset.tk,null,'show')},true);
})();
