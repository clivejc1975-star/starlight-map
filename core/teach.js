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
T.res=(key,first)=>{if(!key||!T.on())return;const s=st();if(first){s.ok[key]=(s.ok[key]||0)+1;s.miss[key]=0;T.endEp(key)}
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
/* 16 Dec 2026 (talk queue, core/talkq.js): the card's own lines are marked, so a line from the screen behind the card
   (the question's key repeat, its card read-out) is not spoken over the lesson. Every way a card closes says the question again. */
const tsay=(t,...a)=>{window.__tchOwn=(window.__tchOwn||0)+1;try{return typeof t==='function'?t():say(t,...a)}finally{window.__tchOwn--}};
/* 29 Dec 2026: an English beat with «French» in it ("« ils habitent »: « habit » + e n t") said the French in the English voice:
   every beat with «...» now says each part in its own language */
T.speakBeat=async(b,cap)=>{const c0=strip(cap||''),c=b.lang==='fr'?c0:(b.say!=null&&b.say!==''?String(b.say):c0);
 if(/«[^»]+»/.test(c)){const tok=OPEN,cur=window.__tch;const parts=c.split(/(«[^»]*»)/).map(s=>s.trim()).filter(s=>/[a-zà-ÿ]/i.test(s));
  for(const s of parts){if(OPEN!==tok||window.__tch!==cur)return;if(s.startsWith('«')){const f=s.replace(/[«»]/g,'').trim();await tsay(()=>typeof frSay==='function'?frSay(f):H.say(f,{lang:'fr'}))}else await tsay(s.replace(/^[,:.;!?\s]+/,''))}return}
 if(b.lang==='fr'&&window.H)return tsay(()=>H.say(b.say,{lang:'fr'}));
 /* 30 Dec 2026: an English line in a French land with French words in it ("First find the person: ils") */
 {const m=T.frAuto(b.say||c);if(m!==(b.say||c)&&/«[^»]+»/.test(m))return T.speakBeat(Object.assign({},b,{say:m,lang:'en'}),m)}
 return tsay(b.say||c)};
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
  /* 22 Dec 2026 (found by tests/stalltest.js): picture answers (the 3D shapes are 272 px drawings with a name beside them)
     wrapped into 3 rows and the last answer sat below the screen, so she could not see it. Pictures in answer buttons
     shrink until the whole card fits, never below 70 px. */
  T.fitOpts(o);o.querySelectorAll('.tch-opt img').forEach(im=>{if(!im.complete)im.addEventListener('load',()=>T.fitOpts(o),{once:true})});
  if(opt.key)T.markShown(opt.key,b,opt.mode==='walk');
  window.__tch={mode:opt.mode||'lesson',key:opt.key,i,n:beats.length,tap:b.tap?b.tap.ans:null,cap:PHA.plain(strip(cap)),reveal:!!b.reveal};
  o.querySelector('#tX').onclick=close;o.querySelector('#tSay').onclick=()=>T.speakBeat(b,cap);
  const spoken=T.speakBeat(b,cap);
  /* 16 Dec 2026 (her logged session: a lesson card open 20 s, then 10 taps on the card in 1.3 s, then she left the app):
     a card never just sits there. Taps on the card that hit no button (3 in 4 s), or 12 s of nothing after the beat has
     been said, make the way on pulse and say how to carry on. At most twice a beat. */
  {let nudges=0,taps=[];const bi=i;const here=()=>OPEN===tok&&window.__tch&&window.__tch.i===bi;
   const nudge=()=>{if(!here()||nudges>=2)return;nudges++;const t=o.querySelector(b.tap?'.tch-opts':'#tNext');if(t){t.classList.remove('tch-nudge');void t.offsetWidth;t.classList.add('tch-nudge')}
    tsay(b.tap?'Tap the answer you think it is.':'Tap the big button to carry on.')};
   Promise.resolve(spoken).then(()=>{const arm=()=>setTimeout(()=>{if(!here())return;nudge();if(nudges<2)arm()},12000);arm()},()=>{});
   const card=o.querySelector('.tch-card');card&&card.addEventListener('pointerdown',e=>{if(e.target.closest('button')||window.COUNT&&COUNT.at(e))return;/* counting the picture is not mashing */const n=Date.now();taps=taps.filter(x=>n-x<4000);taps.push(n);if(taps.length>=3){taps=[];nudge()}});
   if(!document.getElementById('tchNudgeCss')){const st=document.createElement('style');st.id='tchNudgeCss';st.textContent='@keyframes tchNudge{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}.tch-nudge{animation:tchNudge .7s ease-in-out 3}';document.head.appendChild(st)}}
  /* staged reveal: children marked .ts appear one by one, so a method unfolds step by step */
  const ts=[...o.querySelectorAll('.ts')];
  if(b.tap){o.querySelectorAll('.tch-opt').forEach(x=>x.onclick=async()=>{if(OPEN!==tok)return;const j=+x.dataset.j;
    if(j===b.tap.ans){x.classList.add('yes');chime();await W(700);if(OPEN!==tok)return;if(last)return close();i++;show()}
    else{x.classList.add('no');boop();tsay(b.tap.no||'Not that one. Look again.')}})}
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
 return[{text:'Look at each answer. Which one tells us why?'},{text:r},{text:`So the answer is: ${a}${/[.!?]$/.test(a)?'':'.'}`,reveal:true}]};
T.walkFor=(key,item,full)=>{const sp=T.U[key];if(!sp||!sp.walk)return null;let b;try{b=item&&item.__why?whyWalk(item):sp.walk(item)}catch(e){console.warn('walk',key,e);return null}
 if(!b||!b.length)return null;if(full)return b;const pre=b.filter(x=>!x.reveal);return pre.length?pre:null};
/* 26 Dec 2026: a step's cue is a method cue for the step's own questions. An understanding ("why") question is a different
   question, so it never gets the step's cue (it read it as one of the step's questions: "Jump on in tens from undefined.",
   and on her iPad the days hint threw). A cue that throws gives no cue; a fallback that is a cue function is not text. */
T.cueFor=(key,item,fallback)=>{const sp=T.U[key];const fb=typeof fallback==='string'?fallback:'';if(!sp||(item&&item.__why))return item&&item.__why?'':fb;
 let c='';try{c=typeof sp.cue==='function'?sp.cue(item):sp.cue}catch(e){console.warn('cue',key,e);c=''}return (typeof c==='string'&&c)||fb};
/* does a text name this question's answer (where the question itself does not)? used by the hint strip and by the teaching overlay */
T.leaker=(key,item)=>{let ans='',an2='',q='';try{ans=strip(T.A?T.A(item):'').toLowerCase()}catch(e){}if(/^(this|that) one$/.test(ans.trim()))ans='';const sp=T.U[key];try{an2=sp&&sp.ans?strip(String(sp.ans(item))).toLowerCase():''}catch(e){}
 try{q=(strip(T.Q?T.Q(item):'')+' '+(item&&typeof item==='object'?['a','b','c','n','k','t'].map(f=>typeof item[f]==='number'?item[f]:'').join(' '):'')).toLowerCase()}catch(e){}
 const has=(l,a)=>!!a&&(/^[\d.,\/−-]+$/.test(a)?new RegExp('(^|[^0-9.,/])'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^0-9]|$)').test(l):a.length>=3&&l.includes(a));
 return x=>{x=String(x||'').toLowerCase();return (has(x,ans)&&!has(q,ans))||(has(x,an2)&&!has(q,an2))}};
/* the hint strip (audit 7 Dec 2026): a short method cue for THIS question, never the walk-through and never the answer.
   It fades as she gets questions right first time (shown at level 2 and 1, gone at 0). No cue means no strip. */
T.hintHTML=(key,item,fallback)=>{if(!T.on())return '';const lv=T.level(key);if(!lv)return '';
 const c=strip(T.cueFor(key,item,''));if(!c)return '';
 const leak=T.leaker(key,item);
 /* a cue sentence that would name the answer is dropped; the rest of the cue still shows */
 const keep=leak(c)?c.split(/(?<=[.!?:])\s+/).filter(x=>!leak(x)).join(' '):c;if(!keep.trim())return '';
 return `<p class="tch-h l${lv}" id="tchH"><b>💡</b> ${PHA.plain(keep)}</p>`};
T.oldFor=key=>{const sp=T.U[key];return !!(sp&&sp.y>=3)};
/* a worked example must never be the question she is about to answer: draw a fresh one from the same generator */
T.genFor=key=>{const m=/^L:([^:]+):(.*)$/.exec(key);if(m){const st0=(LADS[m[1]]||[]).find(x=>x.name===m[2]);return st0&&st0.gen}
 if(key.startsWith('K:'))return ORIG[key];return null};
/* 14 Dec 2026 (the parent: "the tutorials repeat the explanation"): the worked example is also chosen so the lesson never says a sentence
   twice, and never says a sentence her own question's walk-through will say. Of 40 fresh draws the one with fewest repeats wins. */
const sents=t=>strip(t).toLowerCase().split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(x=>x.length>12);
const capOf=b=>b.text!==undefined?b.text:b.say;
T.sents=sents;
T.repeats=(L,W)=>{let n=0;const seen=new Set();for(const b of L||[])for(const x of new Set(sents(capOf(b)))){if(seen.has(x))n++;seen.add(x)}
 if(W){const w=new Set((W||[]).flatMap(b=>sents(capOf(b))));for(const x of seen)if(w.has(x))n++}return n};
const isig=x=>{try{return strip(JSON.stringify(x&&typeof x==='object'?[x.big,x.say,x.line,x.a,x.b,x.speak,x.frWord,x.key,x.word,x.n,x.k,x.stage,x.opts&&x.ans!=null?x.opts[x.ans]:null,x.ans]:x))}catch(e){return String(x)}};
T.isig=isig;
/* 15 Dec 2026: a beat that works out HER question: one sentence holds her question (all its numbers, or its words) and names her
   answer, or a tap beat on her question whose right tap is her answer. A lesson must never show one before she answers. */
T.giveaway=(key,item)=>{if(!item||typeof item!=='object')return()=>false;const lk=T.leaker(key,item);
 const nums=['a','b','c'].map(f=>item[f]).filter(v=>typeof v==='number').map(String);let q='';try{q=strip(T.Q?T.Q(item):'').toLowerCase().replace(/[?.!…]+$/,'').trim()}catch(e){}
 /* her numbers count as many times as they occur (1 + 1 needs two 1s), so a small number that turns up in any count is not her question */
 const cnt=a=>a.reduce((m,v)=>(m[v]=(m[v]||0)+1,m),{});const need=cnt(nums);
 const same=x=>{x=String(x||'').toLowerCase();if(nums.length){const have=cnt(x.match(/\d+(?:\.\d+)?/g)||[]);return Object.keys(need).every(n=>(have[n]||0)>=need[n])}return q.length>=8&&x.includes(q)};
 const f=b=>{const t=strip(capOf(b)||'');if(splitS(t).some(x=>same(x)&&lk(x)))return true;if(b.tap&&same(t)&&lk(String(b.tap.opts[b.tap.ans])))return true;return !!(nums.length&&same(t)&&lk(t))};
 f.setup=b=>same(strip(capOf(b)||''));return f};
T.example=(key,cur)=>{const g=T.genFor(key);if(!g)return cur;
 /* no question on screen (the voice step lists lesson lines this way, with seeded random numbers): exactly the pre-15-Dec search,
    draw for draw, so the recorded lines stay the same (any extra or missing random draw shifts every later line) */
 if(!cur){const old=SAID[key];const W2=old?[{text:[...old].join('. ')+'.'}]:[];
  let best=null,bs=1e9;for(let i=0;i<40;i++){let e;try{e=g()}catch(x){return best||cur}if(!e||e.__why||isig(e)==='')continue;
   let sc=0;try{const LB=T.fresh(key,T.lessonFor(key,e)||[]);sc=T.repeats(LB,W2)}catch(x){sc=1e8}if(sc<bs){best=e;bs=sc}if(!sc)break}return best||cur}
 const ck=isig(cur),gv=T.giveaway(key,cur);
 let W=null;try{W=cur&&T.U[key]&&T.U[key].walk?T.U[key].walk(cur):null}catch(x){}
 /* sentences she has already been shown in this unit count as repeats too, so a re-teach gets a new example */
 const old=SAID[key];const W2=(W||[]).concat(old?[{text:[...old].join('. ')+'.'}]:[]);
 let best=null,bs=1e9;for(let i=0;i<40;i++){let e;try{e=g()}catch(x){return best||cur}if(!e||e.__why||isig(e)===ck)continue;
  let sc=0;try{const LB=T.fresh(key,T.lessonFor(key,e)||[]);sc=T.repeats(LB,W2);
   /* a lesson that already holds a step of her question's walk-through leaves a wrong answer nothing new to show: avoid it first */
   const ls=new Set(LB.map(bsig));sc+=1000*(W||[]).filter(b=>ls.has(bsig(b))).length;
   /* 15 Dec: never an example with her answer, and never a lesson that works out her own question */
   const a=ANS(e);if(a&&a===ANS(cur))sc+=1e6;sc+=1e6*LB.filter(gv).length}catch(x){sc=1e8}if(sc<bs){best=e;bs=sc}if(!sc)break}return best||cur};
/* 14 Dec 2026: what she has already been shown in this unit is never shown again (a re-teach after two misses drops the beats she
   saw, a second miss on the same question shows only the steps the first walk-through held back). Only "Show me how" replays all.
   Scope: everything shown in this unit since the app opened. A beat is the same when its words, its picture and its tap
   choices are the same; a walk-through about new numbers is new. When nothing new is left, no overlay opens: on a second miss the
   right answer glows, and "Show me how" is always there to see it all again. */
const SHOWN={},SAID={},EP={};/* the picture counts by its full markup: the same words over a different shape, ruler or map are a new step about her question */
const bsig=b=>strip(capOf(b)).toLowerCase()+'|'+String(b.html||'').replace(/\s+/g,' ').trim()+'|'+(b.tap?[...b.tap.opts].sort().join('/'):'');
T.shown=key=>SHOWN[key]||(SHOWN[key]=new Set());T.bsig=bsig;
T.said=key=>SAID[key]||(SAID[key]=new Set());
T.forget=key=>{if(key){delete SHOWN[key];delete SAID[key];delete LASTW[key];delete EP[key]}else for(const o of[SHOWN,SAID,LASTW,EP])for(const k in o)delete o[k]};
/* two scopes. A lesson (or re-teach) never shows a beat she has seen in this unit since the app opened. A walk-through never shows a
   beat she has seen (lesson or walk-through) since she last answered one right first time: after a right answer, a miss on a new
   question gets its walk-through again, even where its steps are the lesson's own. */
T.ep=key=>EP[key]||(EP[key]=new Set());T.endEp=key=>{delete EP[key];delete LASTW[key]};
T.fresh=(key,b,walk)=>{if(!b)return b;const s=walk?null:SHOWN[key],e=EP[key];const f=b.filter(x=>{const k=bsig(x);return !(s&&s.has(k))&&!(e&&e.has(k))});
 /* within one overlay, a beat identical to an earlier one is dropped too */const own=new Set();return f.filter(x=>{const k=bsig(x);if(own.has(k))return false;own.add(k);return true})};
/* sentence level (14 Dec 2026): one overlay never says a statement twice, and the walk-through on a second miss never repeats a
   sentence the first one said for the same question. Whole sentences are taken out of the words and the speech together (the narrator
   plays sentence by sentence, so every sentence left still has its recording). A tap beat always keeps at least its last sentence
   (an answer beat that only repeats goes: on a second miss the right answer glows anyway). A beat left with nothing new is dropped. */
const normS=x=>strip(x).toLowerCase();
/* what counts as saying the explanation again: a statement of 5+ words with no numbers in it. Questions back to her are prompts;
   a French phrase being modelled is the language itself; a line with numbers is a step of working (a long division really does
   "bring down" twice, a robot really does "go 1: clear" twice). */
T.isStatement=n=>!/[?…]$/.test(n)&&!/^«/.test(n)&&!/\d/.test(n)&&n.split(/\s+/).length>=5;
const splitS=t=>String(t??'').split(/(?<=[.!?…]["'”’)]*(?:<\/[a-z]+>)*)\s+(?=[^a-z])/).map(x=>x.trim()).filter(Boolean);
T.splitS=splitS;T.normS=normS;
T.trim=(beats,prior)=>{const said=new Set(prior||[]);const out=[];
 for(const b of beats){const tx=b.text!==undefined&&b.text!==null?String(b.text):null;const capS=splitS(tx!==null?tx:b.say);
  const keep=capS.map(x=>{const n=normS(x);return !(T.isStatement(n)&&said.has(n))});
  if(b.tap&&capS.length&&!keep.some(Boolean))keep[keep.length-1]=true;
  capS.forEach(x=>said.add(normS(x)));
  if(keep.every(Boolean)){out.push(b);continue}
  if(!keep.some(Boolean))continue;
  const nb=Object.assign({},b,{__sig:b.__sig||bsig(b)}),pick=a=>a.filter((_,i)=>keep[i]).join(' ');
  if(tx!==null)nb.text=pick(capS);
  if(b.say!==undefined&&b.say!==null){const sayS=splitS(b.say);if(tx===null)nb.say=pick(capS);else if(sayS.length===capS.length)nb.say=pick(sayS);
   else{/* the speech has other sentences too: take out the same sentences by their words */const gone=capS.filter((_,i)=>!keep[i]).map(normS);const left=sayS.filter(x=>!gone.includes(normS(x)));
    if(sayS.length-left.length===gone.length)nb.say=left.join(' ');else{
     /* the speech words a sentence differently ("c and h." where the words say "c and h: ch."): match each removed sentence to the
        spoken sentence made of its words */
     const wd=x=>normS(x).replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(Boolean);const sL=String(b.say).split(/(?<=[.!?…])\s+/);const used=new Set();let ok=true;
     for(const g of gone){const gw=new Set(wd(g));const i=sL.findIndex((x,j)=>{if(used.has(j))return false;const w=wd(x);return w.length>=Math.max(3,0.7*gw.size)&&w.every(t=>gw.has(t))});if(i<0){ok=false;break}used.add(i)}
     /* no way to take the sentence out of the speech: the beat goes (a tap beat stays whole, she needs it to go on) */
     if(ok)nb.say=sL.filter((_,j)=>!used.has(j)).join(' ');else{if(b.tap)out.push(b);continue}}}}
  out.push(nb)}
 return out};
const LASTW={};
/* the beats a lesson / walk-through will show, after the no-repeat rules; tests call these directly (tests/repeattest.js) */
T.lessonBeats=(key,cur,why)=>{const example=T.example(key,cur);let b=T.lessonFor(key,example);if(!b)return null;
 /* a fixed worked example in the lesson that is her own question is swapped for the full walk-through of another example */
 if(cur&&why!=='show'){const gv=T.giveaway(key,cur);if(b.some(gv)){const sub=T.swapEx(key,cur);const out=[];let done=false;
  /* the beats just before it that set up the same question (her numbers, no answer yet) go with it */
  const drop=new Set();b.forEach((x,i)=>{if(!gv(x))return;drop.add(i);for(let j=i-1;j>=0&&!drop.has(j)&&gv.setup(b[j]);j--)drop.add(j)});
  b.forEach((x,i)=>{if(!drop.has(i)){out.push(x);return}if(!done&&sub){out.push(...sub);done=true}});b=out;if(!b.length)return null}}
 if(why!=='show'){b=T.fresh(key,b);if(!b.length)return null}b=T.trim(b);
 /* a shortened beat can read exactly like one already shown from another source: check again after trimming */
 if(why!=='show')b=T.fresh(key,b);return b.length?b:null};
T.walkBeats=(key,item,full)=>{let b=T.walkFor(key,item,full);if(!b)return null;b=T.fresh(key,b,true);const sg=isig(item),lw=LASTW[key],prior=full&&lw&&lw.sig===sg?lw.said:null;
 b=T.fresh(key,T.trim(b,prior),true);if(!b.length)b=T.angle(key,item,full&&lw&&lw.sig===sg?lw.said:null)||[];
 /* nothing new anywhere (every question of the unit is the same task, the beat game): her own walk-through again, rather than nothing */
 if(!b.length)b=(T.walkFor(key,item,full)||[]).map(x=>Object.assign({},x,{__again:1}));if(!b.length)return null;
 LASTW[key]={sig:sg,said:new Set(b.flatMap(x=>splitS(capOf(x)).map(normS)).concat(prior?[...prior]:[]))};return b};
/* 15 Dec 2026: every wrong answer gets some teaching. When her own walk-through would only repeat what she has just seen, she gets a
   different angle instead: first a fresh worked example of the same kind (other numbers or words, a different answer from hers, and no
   step that names her answer), shown in full; if the unit has no such example, the short method cue for her question. */
/* the full walk-through of another example: not her question, not her answer, and no step names her answer */
T.swapEx=(key,item)=>{const lk=T.leaker(key,item),gv=T.giveaway(key,item),a0=ANS(item),s0=isig(item);let g=null;try{g=T.genFor(key)}catch(e){}if(!g)return null;
 for(let i=0;i<60;i++){let e;try{e=g()}catch(x){break}if(!e||e.__why||isig(e)===s0)continue;const a=ANS(e);if(a&&a===a0)continue;let W=null;try{W=T.walkFor(key,e,true)}catch(x){}
  if(!W||W.some(b=>gv(b)||lk(strip(capOf(b)||''))||(b.tap&&lk(String(b.tap.opts[b.tap.ans])))))continue;return W.map(x=>Object.assign({},x,{reveal:false}))}return null};
const ANS=x=>{let a='';try{a=strip(T.A?T.A(x):'').toLowerCase().trim()}catch(e){}
 /* a choice labelled only "this one" (find the coin) is told apart by which item it is */
 if(/^(this|that) one$/.test(a))a+='|'+String(x&&x.ans);return a};
T.angle=(key,item,prior)=>{const lk=T.leaker(key,item),gv=T.giveaway(key,item),a0=ANS(item),s0=isig(item);let g=null;try{g=T.genFor(key)}catch(e){}
 /* an example must not work out her question; with a word answer it must not say the word (a number answer can turn up in another
    example's counting, 1, 2, 3, 4, without giving hers away) */
 const num=/^[\d.,\/−-]+$/.test(a0)||(!a0&&!!item&&['a','b'].some(f=>typeof item[f]==='number'));
 /* a question back to her that lists the choices ("curved brackets, dashes or commas?") names every answer, so it gives none away */
 const said=b=>splitS(strip(capOf(b)||'')).some(x=>!/\?$/.test(x)&&lk(x));
 const bad=b=>gv(b)||(!num&&(said(b)||(b.tap&&lk(String(b.tap.opts[b.tap.ans])))));
 /* the line that brings in the other example: never one she has just heard for this question, and never one holding her answer word */
 const pre=['Here is another one like it. ','Here is one more like it. ','Look at this one with me. '].find(x=>{const n=normS(x).trim().replace(/\.$/,'');return !lk(x)&&!(prior&&[...prior].some(y=>y.startsWith(n)))})||'';
 const wrap=F=>F.map((x,j)=>{const y=Object.assign({},x,{reveal:false,__angle:1});if(!j){if(y.text!==undefined&&y.text!==null)y.text=pre+y.text;if(y.say!==undefined&&y.say!==null)y.say=pre+y.say;y.__sig=x.__sig||bsig(x);y.__base=bsig(x)}return y});
 /* pass 1: an example whose steps she has not seen since her last first-time right answer; pass 2 (only when every example is used
    up): any example with a different answer, minus the sentences of this question's last overlay */
 for(const strict of[true,false]){let best=null,bs=1e9;if(g)for(let i=0;i<60;i++){let e;try{e=g()}catch(x){break}if(!e||e.__why||isig(e)===s0)continue;const a=ANS(e);if(a&&a===a0)continue;
   let W=null;try{W=T.walkFor(key,e,true)}catch(x){}if(!W)continue;
   if(strict){const F=T.fresh(key,T.trim(T.fresh(key,W,true),prior),true);if(!F.length||F.some(bad))continue;return wrap(F)}
   /* every example used up: the one with the fewest steps she has seen; its method lines she has seen stay out, its own numbers stay in */
   const ep=EP[key]||new Set();const F=T.trim(W.filter(b=>!ep.has(bsig(b))||/\d/.test(strip(capOf(b)||''))),prior);if(!F.length||F.some(bad))continue;
   const sc=F.filter(b=>ep.has(bsig(b))).length;if(sc<bs){best=F;bs=sc}if(!sc)break}
  /* still nothing (a word answer whose every example she has seen): the example she has seen least, whole */
  if(!strict&&!best&&g)for(let i=0;i<60;i++){let e;try{e=g()}catch(x){break}if(!e||e.__why||isig(e)===s0)continue;const a=ANS(e);if(a&&a===a0)continue;
   let W=null;try{W=T.walkFor(key,e,true)}catch(x){}if(!W)continue;const F=T.trim(W.slice(),prior);if(!F.length||F.some(bad))continue;
   const ep=EP[key]||new Set();const sc=F.filter(b=>ep.has(bsig(b))).length;if(sc<bs){best=F;bs=sc}}
  if(!strict&&best)return wrap(best).map(x=>Object.assign(x,{__again:1}));
  if(strict){const c=strip(T.cueFor(key,item,'')||'');const keep=splitS(c).filter(x=>!lk(x)&&!(prior&&prior.has(normS(x)))).join(' ');
   if(keep){const cb={text:keep,__angle:1};const ep=EP[key];if(!(ep&&ep.has(bsig(cb))))return [cb]}}}
 return null};
/* what play() records when a beat is on screen; a test marks a whole list as seen with it */
T.markShown=(key,b,walk)=>{const k=bsig(b),sets=walk?[T.ep(key)]:[T.shown(key),T.ep(key)];for(const set of sets){set.add(k);if(b.__sig)set.add(b.__sig);/* 15 Dec: an example's first step as shown without its lead-in line (it may be a trimmed copy, whose __sig is the untrimmed step) */if(b.__base)set.add(b.__base)}const sd=T.said(key);sents(capOf(b)).forEach(x=>sd.add(x))};
T.lesson=async(key,cur,why)=>{const b=T.lessonBeats(key,cur,why);st().seen[key]=new Date().toISOString().slice(0,10);save();if(!b)return false;
 return T.play(b,{mode:'lesson',key,old:T.oldFor(key),end:why==='again'?'Let\'s try again ▶':'Now you try! ▶'})};
T.walk=async(key,item,full)=>{const b=T.walkBeats(key,item,full);if(!b)return false;
 return T.play(b,{mode:'walk',key,full,old:T.oldFor(key),end:full?'Now tap the answer ▶':'Now you try! ▶'})};
/* an understanding question in neutral form -> an item the engine can render */
T.whyQ=key=>{const sp=T.U[key];if(!sp||!sp.why||!sp.why.length)return null;const g=sp.why[Math.floor(Math.random()*sp.why.length)];const q=g();q.__why=1;return q};

/* ---------- Rainbow Fair / Bee / adding and taking-away ladders, and times tables (maths.js engine) ---------- */
const ladKey=()=>{try{if(!R)return null;if(R.kind==='story'||R.w==='rea'||R.w==='wri')return null;
 if(LADS[R.w]){const x=R.items&&R.items[R.q];if(!x)return null;const st0=LADS[R.w][x.s];return st0?`L:${R.w}:${st0.name}`:null}
 if(R.w==='mul'||R.w==='div')return `T:${R.w}:${R.kind}`}catch(e){}return null};
const ladItem=()=>{try{const x=R.items[R.q];if(R.w==='mul'||R.w==='div'){const n=typeof x==='object'?x.n:x;return{n,k:x&&x.k||R.k,stage:R.kind}}return x&&x.it}catch(e){return null}};
T.ladKey=ladKey;T.ladItem=ladItem;
const toFair=q=>({big:q.big||q.say,sub:q.sub||'Think',line:q.say,scene:q.html||'',ch:q.opts.map((o,i)=>({v:i,h:o,s:PHA.optSay(q.say,strip(o))})),ans:q.ans,wide:true,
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
/* 22 Dec 2026 (found by tests/midaudit.js): the step lesson is chosen a moment after the question appears; on a slow iPad she
   may already have placed a letter by then, and the card landed mid-answer. Taps on the answer area are counted, and a lesson
   whose question has already been started waits for the next question instead. */
T.fitOpts=o=>{const c=o.querySelector('.tch-card');const ps=[...o.querySelectorAll('.tch-opt svg,.tch-opt img')];if(!c||!ps.length)return;
 const sz=ps.map(p=>{const r=p.getBoundingClientRect();return [r.width||1,r.height||1]});let h=Math.max(...sz.map(z=>z[1]));
 for(let n=0;n<20&&c.scrollHeight>c.clientHeight+1&&h>70;n++){h=Math.max(70,Math.round(h*0.85));ps.forEach((p,j)=>{const k=Math.min(1,h/sz[j][1]);p.style.width=Math.round(sz[j][0]*k)+'px';p.style.height=Math.round(sz[j][1]*k)+'px'})}};
T.qTaps=0;document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#choices,#scene,#lkO,#pzO'))T.qTaps++},true);
T.afterQ=async()=>{if(!T.on())return;const key=ladKey();if(!key||!T.U[key])return;const item=ladItem(),tok=R;
 /* hint strip under the question */
 const h=T.hintHTML(key,item,item&&item.help);const old=document.getElementById('tchH');old&&old.remove();
 if(h){const sub=document.getElementById('sub');sub&&sub.insertAdjacentHTML('afterend',h)}
 if(T.needLesson(key)){const again=st().seen[key]==='again';const n0=T.qTaps;await W(60);if(R!==tok)return;/* she has already started answering: the lesson waits for the next question */if(T.qTaps!==n0)return;await T.lesson(key,item,again?'again':'');if(R!==tok)return;say(R.line)}};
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
/* Bee letter and word tiles: a wrong tile is caught before the tile handler runs.
   22 Dec 2026 (the parent, Sentence Stars: "the tutorial kept interfering mid question", and not only after a wrong word): this used to
   open a walk-through card on EVERY wrong tile, and it took a tap on a tile's 🔊 hear button for choosing that tile. The read-out
   layer (LIT.sayCard) presses those hear buttons itself to read the tiles aloud, so cards also opened with no tap at all, after
   right answers. Now: the hear button is never a choice; the game's own help (wobble, the hint, then the next tile glows and is
   said) runs on the first two misses; a walk-through opens only on the third miss in a row on the same slot (or Show me how). */
const _build=buildQ;
buildQ=function(q){_build.apply(this,arguments);const box=document.getElementById('choices');if(!box)return;
 if(box.__tchTiles)box.removeEventListener('click',box.__tchTiles,true);
 const tok=R,slot=()=>box.querySelectorAll('.bub.used').length;let at=-1,miss=0;
 box.__tchTiles=e=>{if(R!==tok||!e.target.closest||e.target.closest('.hearb'))return;const b=e.target.closest('.bub');if(!b||!T.on()||!R||R.lock||b.classList.contains('used'))return;
  const t=q.tiles[+b.dataset.v],want=q.tiles[window.__ans];if(want===undefined)return;const s=slot();if(s!==at){at=s;miss=0}
  if(t===want){miss=0;return}if(++miss<3)return;miss=0;setTimeout(()=>T.ladWrong(),0)};
 box.addEventListener('click',box.__tchTiles,true)};
const _lvl=lvlRec;
lvlRec=function(w,first){try{T.res(ladKey(),first)}catch(e){}return _lvl.apply(this,arguments)};
const _rec=rec;
rec=function(w,k,n,first){try{T.res(ladKey(),first)}catch(e){}return _rec.apply(this,arguments)};
const _stage=startStage;
startStage=function(){return _stage.apply(this,arguments)}; /* its first question goes through nextQ, which brings the lesson */

/* ---------- island lands (kit.js) and the Discovery Academy ---------- */
const ORIG={};
/* 29 Dec 2026: in a French land, the French words on a "why" card ("une", "J'adore", "ma fleur", "C'est (it's)") are marked «...»
   so they are said in the French voice; English words on the card stay English */
const FRW=/^(?:un|une|le|la|les|l'\S*|mon|ma|mes|ton|ta|tes|son|sa|ses|je|j'\S*|tu|il|elle|nous|vous|ils|elles|on|est|suis|es|sont|ai|as|a|ont|et|de|du|des|d'\S*|au|aux|pas|ne|n'\S*|c'\S*|qu'\S*|aime|adore|bien|voiture|verte?|fleur|chanter|allons|va|vont|parler|ennuyeux|école|bonjour|merci|oui|non|parce|que|avec|chez|très|aller|être|avoir)$/i;
/* 30 Dec 2026: also French nouns after a French little word ("le chien", "la porte"), French numbers, and English questions in a
   French land ("Which form of être goes with vous?"); a weak word (a, on, as, est, six...) is French only right beside a French word;
   punctuation stays outside the marks so the English voice keeps the question's tune */
/* French words the French lands use that never appear in an English line elsewhere in the app (30 Dec 2026 crawl) */
const FRVOC=new Set("aime aiment aimer aimes aimez aimons aller allez allons ami amie amis amusant angleterre ans appelle appelles araignées aux avez avoir avons banane bien blanche bleu bleue bleues bleus bonjour bonne bouche brocoli bébé carotte chante chantent chanter chantes chantez chantons chats chaussures cheval chevaux chien chiens chocolat château châteaux cinq citron cochon colère combien contente couleur crayons dans danse dansent danser dansez dansons des deux difficile dix dormir dégoûtant déteste elle elles ennuyeux faim fatiguée feuille fleur fleurs fraise fraises fromage frère glace grande grandes grands grenouille gâteau gâteaux génial habite habitent habiter habites habitez habitons histoire huit ici ils intéressant jambe jardin jardins jaune joli jolie jolies jolis jou joue jouent jouer joues jouez jouons journal journaux lait les licorne licornes lire livre livres maison maisons malade maman mamie mang mange mangent mangeons manger manges marche marchent marcher marchez marchons marron merci mes musique mère nage nagent nageons nager nages nagez natation neuf noir noire noires noirs non nous nuit oiseau oiseaux oncle ont oreilles oui papa papi parce parl parle parlent parler parles parlez parlons partir pas petit petite petites petits plage plages plaît pluie poisson pomme pommes porte portes préfère père quatre que quel quelle qui regarde regardent regarder regardes regardez regardons revoir robe robes rouge sept sommes sont souris suis sœur sœurs tante triste trois très télé tête une vache vais vas vert verte vertes verts veux violette voiture voitures vont voudrais vous voyager vélo yeux âge école écout écoute écoutent écouter écoutes écoutez écoutons écrire étoiles êtes être".split(' '));
const FRWEAK=/^(?:a|on|son|sa|ta|ton|ma|as|es|est|six|de|que|non)$/i,FRDET=/^(?:le|la|les|un|une|mon|ma|mes|ton|ta|tes|son|sa|ses|du|des|au|aux|l'.+|d'.+)$/i,
 FRNUM=/^(?:deux|trois|quatre|cinq|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingt|trente|cent)$/i,
 ENSTOP=/^(?:or|and|not|is|are|was|has|have|does|do|can|will|be|go|goes|like|but|if|as|the|a|an|to|with|before|after|in|on|of|for|from|at|by|it|its|that|this|these|those|which|what|when|who|why|how|word|words|means?|takes?|shows?|here|there|because|every|more|than|one|two|we|he|she|they|i|me|my|your|our|their|his|her|them|us|then|now|no|yes|up|out|just|only|also|too|very|all|some|any|each|other|another|first|last|next|you|so)$/i;
T.frMark=(key,t)=>{try{const L=LK.LANDS[String(key).split(':')[1]];if(!L||L.row!=='fre'||typeof t!=='string'||/«/.test(t))return t;
 const w=t.split(/(\s+)/);const core=x=>x.replace(/^[(“"‘'«]+|[)”"’,.;:!?»…]+$/g,'');const C=w.map(x=>/\S/.test(x)?core(x):'');
 const wi=[];for(let i=0;i<w.length;i++)if(C[i])wi.push(i);
 const f=w.map(()=>false);
 for(const i of wi){const c=C[i];if(!c)continue;if((FRW.test(c)||FRNUM.test(c)||FRVOC.has(c.toLowerCase())||/[éèêëàâçùûôîïœ]/i.test(c))&&!FRWEAK.test(c))f[i]=true}
 /* a noun after a French little word: "le chien", "la porte" (not "le or la", not "le," at the end of a phrase) */
 for(let n=0;n<wi.length-1;n++){const i=wi[n],j=wi[n+1];if(FRDET.test(C[i])&&!/[,.;:!?»”"]$/.test(w[i])&&/^[a-zà-ÿœ'-]+$/i.test(C[j])&&!ENSTOP.test(C[j])&&!/^[(“"]/.test(w[j])){if(!FRWEAK.test(C[i])||f[wi[n-1]]||FRDET.test(C[i]))f[i]=true;f[j]=true}}
 /* weak words only beside a French word */
 for(let k=0;k<2;k++)for(let n=0;n<wi.length;n++){const i=wi[n];if(f[i]||!(FRW.test(C[i])||FRWEAK.test(C[i])))continue;const sp=(x,y)=>!/[),;:.!?]$/.test(w[x])&&!/^\(/.test(w[y]);/* 2 Jan 2027: not across a stop or bracket ("jouer: a form") */if((n>0&&f[wi[n-1]]&&sp(wi[n-1],i))||(n<wi.length-1&&f[wi[n+1]]&&sp(i,wi[n+1])))f[i]=true}
 if(!f.some(Boolean))return t;
 /* build runs of French words; leading quotes and trailing punctuation stay outside the marks; quote marks round French words are dropped (the voice change shows them) */
 let out='',i=0;while(i<w.length){if(!f[i]){out+=w[i];i++;continue}let j=i;let last=i;while(j<w.length&&(f[j]||(!/\S/.test(w[j])&&f[j+1]&&!/[),;:.!?]$/.test(w[j-1]||'')&&!/^\(/.test(w[j+1]||'')))){if(f[j])last=j;j++}/* 2 Jan 2027: a run stops at a bracket or a stop: "aller (vais)" was one French run, "aller (vais" */
  const seg=w.slice(i,last+1).join('');const m=seg.match(/^([(“"‘]*)([\s\S]*?)([)”"’,.;:!?…]*)$/);out+=m[1].replace(/[“"‘]/g,'')+'« '+m[2]+' »'+m[3].replace(/[”"’]/g,'');i=last+1}
 return out}catch(e){return t}};
/* the same marking for a line said in a French land (questions, praise, walk-through lines) */
T.frAuto=t=>{try{if(typeof VIEW!=='undefined'&&VIEW==='land'&&typeof ARG!=='undefined'&&LK.LANDS[ARG]&&LK.LANDS[ARG].row==='fre')return T.frMark('K:'+ARG+':',t)}catch(e){}return t};
const tagG=(landId,G)=>{if(!G||G.__tch)return;Object.defineProperty(G,'__tch',{value:1});
 /* several lands can share one G (Potion Lab + Greenhouse, the four Palace rooms): key each skill by the land whose steps hold it */
 const owner=id=>{const own=Object.values(LK.LANDS).filter(L=>(L.STEPS||[]).some(st=>st.skills.includes(id)));return (own.find(L=>L.id===landId)||own.find(L=>L.G===G)||own[0]||{id:landId}).id};
 for(const id of Object.keys(G)){const g=G[id];if(typeof g!=='function')continue;const key=`K:${owner(id)}:${id}`;ORIG[key]=ORIG[key]||g;
  G[id]=function(){if(T.on()&&T.U[key]&&T.U[key].why&&Math.random()<0.18){const q=T.whyQ(key);if(q)return Object.assign({key:'why#'+q.say+'#'+q.opts[q.ans],wordy:true,hear:q.opts.map(o=>T.frMark(key,PHA.optSay(q.say,strip(o))))},q,{opts:q.opts,__tk:key})}
   const Q=g.apply(this,arguments);if(Q&&typeof Q==='object'){Q.__tk=key;if(Q.mount&&!Q.mount.__tch){const m=Q.mount;Q.mount=function(box,answer){const self=this;
     const go=()=>{const r=m.call(self,box,(first)=>{T.res(key,first);
      /* 7 Dec: a custom screen that reports a miss without the shared wrong sound (the float-or-sink experiment) still gets the full method walk-through before the next question */
      if(!first&&!Q.__wn&&!Q.__tileGame&&T.on()&&T.U[key]&&T.U[key].walk&&!T.U[key].native&&!OPEN){Q.__wn=2;return T.walk(key,Q,true).then(()=>answer(first))}return answer(first)});try{const q=document.querySelector('.lk-q');document.getElementById('tchH')?.remove();const h=T.hintHTML(key,Q,Q.cue);if(q&&h)q.insertAdjacentHTML('afterend',h)}catch(e){}return r};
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
/* 22 Dec 2026: island tile games that build an answer one tile at a time (Lapin's letter tiles, French sentence building, tap in
   order) sound H.wrong on every wrong tile, mid-answer. Like the Bee tiles: the game's own help on the first two misses in a row,
   the walk-through card only on the third (a right tile starts the count again). */
const TILES='.lp-tile,#lbT button,.pl-order .lk-opt';let TAP=null;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest(TILES);if(!b||e.target.closest('.lk-say,.hearb'))return;const Q=window.__lkQ;
 if(Q)Q.__tileGame=1;/* its misses were handled tile by tile: no extra walk-through when the answer is finished */const me=TAP={Q,wrong:false};setTimeout(()=>{if(TAP===me){TAP=null;if(!me.wrong&&Q)Q.__tileMiss=0}},0)},true);
const _wrong=H.wrong;
H.wrong=function(){if(TAP&&TAP.Q&&TAP.Q===window.__lkQ){TAP.wrong=true;const Q=TAP.Q;Q.__tileMiss=(Q.__tileMiss||0)+1;if(Q.__tileMiss<3)return _wrong.apply(this,arguments);Q.__tileMiss=0}
 const r=_wrong.apply(this,arguments);try{const Q=window.__lkQ;const key=Q&&Q.__tk;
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
.tch-opt:has(svg),.tch-opt:has(img){display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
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
 if(T.needLesson(k)){const again=(S.teach.seen||{})[k]==='again';const n0=T.qTaps;setTimeout(async()=>{if(R!==tok||T.qTaps!==n0)return;await T.lesson(k,item(),again?'again':'');if(R===tok&&R.line)say(R.line)},60)}};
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
