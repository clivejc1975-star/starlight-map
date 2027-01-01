/* ---------- literacy layer (7 Dec 2026, thread "Make the app usable before she reads fluently") ----------
   {KID} decodes 3 and 4 letter words but can't read sentences yet. This file decides what she can read, from her
   READING COMPETENCY in the app (Rainbow Road stages she has proved), never from her age or the date (the parent's rule).

   LIT.level()      0..16 = how many Rainbow Road stages in a row she has proved (p2a, p2b, tw1, p3, sent, p4, tw2, p5, split, tw3, y2s, ...)
   LIT.word(w,lv)   can she decode this one word at level lv (Little Wandle order: GPCs taught so far + tricky words taught so far)
   LIT.text(t,lv)   can she read this whole piece of text at level lv (every word decodable AND not too long for her stage)
   LIT.need(t)      true when text is above her CURRENT level, so the app must speak it (or show a picture instead)

   Screen rules that use it:
   - every question/instruction is spoken automatically and has a replay button (the lands do this; LIT checks it)
   - answer cards whose words are above her level get a speaker button and are read out after the question,
     each card glowing while it is read (LIT.readOpts). Reading-practice screens (data-lit="practice") are never read out.
   - as her level rises, cards she can decode are no longer read out: that text becomes reading practice.
   Markers used on screens: data-lit="practice" (reading practice: must not be read to her),
   data-lit="extra" (non-essential text, e.g. a progress count for grown-ups), data-lit="said" (text spoken on entry).
*/
(function(){
/* word -> level table, built from the real pronunciation of every word in the app (tools/lit-words.py, lands/lit-words.js) */
let WL=null;const table=()=>{if(WL)return WL;WL=new Map();const src=window.LIT_W||{};for(const l in src)for(const w of src[l].split(' '))if(w)WL.set(w,+l);return WL};
const LETTERS1='satpinmdgockeurhbfl',LETTERS2='jvwxyzq';
function word(w,lv){if(/^[a-z]$/i.test(String(w)))return lv>=2||(lv>=1&&LETTERS1.includes(String(w).toLowerCase()));/* a single letter: its sound is taught in Phase 2 */
 if(/^(cm|mm|m|km|kg|g|l|ml|°c|°f|°|p|h|mph|km\/h|am|pm)$/i.test(String(w)))return true;/* units and notation are maths, not reading */
 if(/^[IVXLCDM]+$/.test(String(w))||/^[ap]\.?m\.?$/i.test(String(w)))return true;/* Roman numerals and a.m./p.m. are maths notation */
 w=String(w).toLowerCase().replace(/’/g,"'");if(!w)return true;
 if(/^[0-9]+([.,:][0-9]+)*(st|nd|rd|th|p|m|cm|mm|km|kg|g|l|ml)?$/.test(w))return true;/* numbers: she reads numbers (maths competency) */
 if(!/[a-z]/.test(w))return true;/* symbols (+ - = ×) are maths content, not reading */
 const T=table();let l=T.get(w);
 if(l==null&&/'s$/.test(w)&&T.has(w.slice(0,-2)))l=Math.max(T.get(w.slice(0,-2)),12);/* Pip's: possessive from Year 2 suffixes */
 return l!=null&&l<=lv}
const WORDS=t=>String(t).replace(/<[^>]*>/g,' ').replace(/&[a-z#0-9]+;/gi,' ').split(/[\s /–—-]+/).map(x=>x.replace(/^[^a-z0-9'’]+|[^a-z0-9'’]+$/gi,'')).filter(x=>/[a-z]/i.test(x));
/* how long a piece of text may be at each level (14 Dec 2026, the parent: "wordy sentence selections are too complex to read
   for a 4 year old, and they don't all read out loud").
   maxWords: where reading IS the lesson (written-form Bee steps, their gates): no longer than the sentences she has PROVED
     on Rainbow Road: 3 words before 'Silly sentences' (stage 5, sentences of up to 6 words), 6 until 'Super sentences'
     (stage 11, up to 9 words), 9 until Year 3 reading (stage 14), then any length.
   choiceWords: an answer card, heading or label she would have to read to play: at most 3 words until she has proved
     Year 2 sentence reading (stage 11). A choice between sentences is always read to her before that. */
const maxWords=lv=>lv<5?3:lv<11?6:lv<14?9:999;
const choiceWords=lv=>lv<11?3:maxWords(lv);
function text(t,lv,practice){const ws=WORDS(t);if(!ws.length)return true;if(ws.length>(practice?maxWords(lv):choiceWords(lv)))return false;return ws.every(w=>word(w,lv))}
const stages=()=>(typeof RSTG!=='undefined'?RSTG:[]);
function level(){try{let n=0;const R=stages();while(n<R.length&&rSolid(n))n++/* proved, not only completed: a stage finished with misses is still read to her */;return n}catch(e){return 0}}
const LIT=window.LIT={word,text,level,WORDS,maxWords,choiceWords,
 lv:()=>window.__litLevel!=null?window.__litLevel:level(),
 need:t=>!text(t,LIT.lv())};

/* ---------- speech log: every line spoken (for read-outs, replay and the test) ---------- */
LIT.log=[];LIT.frLog=[];LIT.fbn=0;LIT.n=0;LIT.ext='';LIT.cur=Promise.resolve();LIT.qline='';LIT.qset=new Set();
const wrapSay=()=>{if(typeof say!=='function'||say.__lit)return;const _say=say;
 const w=function(t){const p=_say.apply(this,arguments);try{if(t){LIT.log.push(String(t));if(!LIT.self)LIT.ext=String(t)+'@'+LIT.log.length;if(LIT.log.length>40000)LIT.log.splice(0,20000)}}catch(e){}LIT.n++;LIT.cur=p;
  if(t&&!LIT.self&&LIT.qset.has(String(t))&&(LIT.optsOn()||LIT.heads().length)){QFROM=LIT.log.length-1;LIT.readOpts()}
  else if(t&&!LIT.self&&typeof LIT.scanSoon==='function')LIT.scanSoon()/* replay button: the question again, then the cards again */
  return p};w.__lit=true;say=w;
 if(typeof frSay==='function'&&!frSay.__lit){const _f=frSay;const f=function(t){const p=_f.apply(this,arguments);try{if(t){LIT.log.push(String(t));LIT.frLog.push(String(t));if(LIT.frLog.length>4000)LIT.frLog.splice(0,2000);if(!LIT.self){LIT.fbn++;if(LIT.scanSoon)LIT.scanSoon()}/* a French line from the land (a tile said, Lapin's question) re-checks the screen; the question line (ext) stays the narrator's */}}catch(e){}LIT.n++;LIT.cur=p;return p};f.__lit=true;frSay=f}};
wrapSay();LIT.wrapSay=wrapSay;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const strip=h=>String(h==null?'':h).replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const noEmoji=s=>s.replace(/\p{Extended_Pictographic}|️|‍/gu,'').replace(/\s+/g,' ').trim();
LIT.strip=strip;

/* ---------- where reading IS the lesson: never read these to her ---------- */
/* per land: the parts of the screen that are reading practice (the instruction is still spoken) */
/* Word Wizards (f-rw): only the word to sound out is practice; its answer cards (real word / alien word, and the meanings
   in Word parts) are not reading practice and are read to her (14 Dec: they were silent at every level) */
const PRACT={rea:'#choices, .stones, .rtext, .rsent, .rpg',wri:'#scene, #choices','f-rw':'#prompt, #scene'};
/* 29 Dec 2026, narrowed 1 Jan 2027: a spelling "why" question whose cards are spellings of one sound or word ("Monday",
   "Munday", "Mondey"; "ch", "c", "sh") is what she is practising: read aloud they sound alike or say the answer. Only those
   cards stay unread; every other spelling card (Alphabet order: "d", "zebra") is read to her as before (sentest). */
const lev=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;let p=Array.from({length:n+1},(_,j)=>j);
 for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]};
const spellSet=el=>{try{const cs=[...(el.closest('#choices')||document).querySelectorAll('#choices button')].map(b=>(b.innerText||b.textContent||'').trim().toLowerCase());
 if(cs.length<2||!cs.every(t=>/^[a-z'-]{1,14}$/.test(t)))return false;for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++)if(lev(cs[i],cs[j])>2)return false;return true}catch(e){return false}};
/* Bee Garden steps whose answer cards differ only in how they are WRITTEN (spelling, capitals, commas, apostrophes, hyphens):
   reading them aloud would sound the same, so they stay as text, and the step opens only once her reading level can decode
   every card (LIT.gateOK). Keyed by step NAME, which is the progress key. */
const WRITTEN={'f-sp':['Adding s and es','Words with ies','Changing words: hiking, hopped','Contractions: can\'t, don\'t','Homophones','Endings: ous, ation, ly, cian, sion, ture, sure','Year 3 homophones','Not words: in, il, im, ir','Prefixes: sub, inter, super, anti, auto','Apostrophes with plurals','Year 4 homophones','ant or ent','able and ible','ie and ei','Adding endings to fer words','Year 5 and 6 homophones','ance, ancy, ence and ency','Tricky plurals','Hyphens after co- and re-'],
 'f-sn':['Capital letter and full stop','Capitals for names and I','Join with and','Commas in a list','Whose is it? (the cat\'s bowl)','Speech marks','Fronted adverbials','Punctuating speech','Commas for clarity','Semicolons, colons and dashes','Hyphens to avoid confusion']};
LIT.WRITTEN=WRITTEN;
const isWritten=(w,i)=>{try{return !!(WRITTEN[w]&&LADS[w][i]&&WRITTEN[w].includes(LADS[w][i].name))}catch(e){return false}};
LIT.practice=el=>{try{if(!el||!el.closest)return false;if(el.closest('[data-lit="practice"]'))return true;
 if(typeof VIEW!=='undefined'&&VIEW==='play'&&typeof R!=='undefined'&&R){if(PRACT[R.w]&&el.closest(PRACT[R.w]))return true;
  if(el.closest('#choices')&&R.items&&R.items[R.q]&&isWritten(R.w,R.items[R.q].s))return true;
  if(R.w==='f-sp'&&el.closest('#choices')&&R.items&&R.items[R.q]&&(R.items[R.q].__why||(R.items[R.q].it&&R.items[R.q].it.__why))&&spellSet(el))return true;
  const tl=el.closest('.tile-l');if(tl&&!tl.classList.contains('wide'))return true}/* spelling: letter tiles are the phonics she is practising */
 if(window.__lkQ&&window.__lkQ.practice&&el.closest('#lkO'))return true;
 /* French spelling (Lapin: build the French word from letters): the letters are what she is putting in order, and English letter names would mislead */
 if(LIT.frRound()&&el.closest('#lkO, #pzO')&&/^\s*[a-zà-ÿ]\s*$/i.test(noEmoji(el.innerText||el.textContent||'')))return true}catch(e){}return false};
/* reading level a written-form step needs: the lowest level at which she can read every card of 12 sample questions */
/* LIT.pool(list, cards): the items of a written-form step's list whose cards she can read at her level (practice limit);
   if fewer than 8 (a round asks 6), the 8 easiest. The step's gate (stepNeed) samples the easiest items (LIT.sampling), so the step opens
   as soon as its easiest sentences are readable, and longer sentences join as her reading grows (14 Dec 2026). */
const PN=new Map();const itemNeed=(x,cards)=>{const k=JSON.stringify(x);if(PN.has(k))return PN.get(k);let m=0;for(const t of cards(x)){let l=0;while(l<16&&!text(strip(t),l,true))l++;m=Math.max(m,l)}PN.set(k,m);return m};
LIT.sampling=false;
LIT.pool=(list,cards)=>{const lv=LIT.sampling?0:LIT.lv();const ok=list.filter(x=>itemNeed(x,cards)<=lv);if(ok.length>=8)return ok;
 return list.slice().sort((a,b)=>itemNeed(a,cards)-itemNeed(b,cards)).slice(0,8)};
const NEED=new Map();
LIT.stepNeed=(w,i)=>{const k=w+':'+i;if(NEED.has(k))return NEED.get(k);let need=0;LIT.sampling=true;
 try{for(let n=0;n<40;n++){const it=LADS[w][i].gen();for(const c of it.ch||[]){const tx=strip(c.h);let l=0;while(l<16&&!text(tx,l,true))l++;need=Math.max(need,l)}}}catch(e){need=16}finally{LIT.sampling=false}
 NEED.set(k,need);return need};
/* a written-form SENTENCE step (Sentence Stars: capitals, full stops, commas, speech marks...): the cards differ only in how
   they are written, so they are never read out (that would give nothing away, or give the answer away). Instead the
   sentence itself is said once, after the question, so she knows what it says and only has to look at how it is written.
   Not said when two cards have the same letters split into different words (re-cover / recover): hearing it would tell. */
const wkey=t=>WORDS(t).map(x=>x.toLowerCase().replace(/[^a-z0-9]/g,''));
LIT.writtenLine=()=>{try{if(typeof VIEW==='undefined'||VIEW!=='play'||typeof R==='undefined'||!R||R.w!=='f-sn'||!R.items)return'';const e=R.items[R.q],it=e&&(e.it||e);
  if(!it||!isWritten(R.w,e.s)||!it.ch)return'';const right=it.ch.find(c=>c.v===it.ans);if(!right)return'';const rt=strip(right.h),rk=wkey(rt);if(rk.length<2)return'';
  for(const c of it.ch){const k=wkey(strip(c.h));if(k.join('')===rk.join('')&&k.join(' ')!==rk.join(' '))return''}
  {const sw=new Set(WORDS(LIT.log.slice(QFROM).join(' ')).map(x=>x.toLowerCase().replace(/[^a-z0-9]/g,'')));if(rk.every(x=>sw.has(x)))return''}/* the question already said it (Join with and says both short sentences) */
  return noEmoji(rt).replace(/[“”"«»]/g,'').replace(/\s*([,;:!?.])(?=\s|$)/g,' ').replace(/\s+/g,' ').trim()}catch(e){return''}};
LIT.gateOK=(w,i)=>{if(navigator.webdriver&&!window.__litTest)return true;/* older play-through tests seed maths/spelling progress only */
 if(!isWritten(w,i))return true;try{if(passed(w,i))return true}catch(e){}return LIT.lv()>=LIT.stepNeed(w,i)};

/* ---------- answer cards: read out the ones she can't read yet ---------- */
const OPTS='#lkO .lk-opt, #pzO .lk-opt, .lk-opts .lk-opt, #choices .bub, #tch .tch-opt, [data-lit="answers"] > button, [data-lit="answers"] .lit-opt';
const visible=el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&!el.closest('[hidden]')};
LIT.opts=()=>[...document.querySelectorAll(OPTS)].filter(b=>visible(b)&&!b.classList.contains('gone')&&!b.disabled);
LIT.optsOn=()=>LIT.opts().length>0;LIT.OPTSEL=OPTS;
/* what a card says: the land's own spoken form where it has one (LK Q.hear, Fair/maths aria-label), else its text without emoji */
LIT.hearText=b=>{try{if(b.dataset.litSay)return b.dataset.litSay;const q=window.__lkQ;if(q&&Array.isArray(q.hear)&&b.closest('#lkO')&&b.dataset.i!=null&&q.hear[+b.dataset.i]!=null)return String(q.hear[+b.dataset.i]);
 const al=b.getAttribute('aria-label');if(al&&!/^(hear|picture)/i.test(al))return al}catch(e){}return noEmoji(b.innerText||b.textContent||'')};
/* French island rounds (Lapin, the Café): which land's round is on screen */
LIT.roundL=null;
if(window.LK&&typeof LK.round==='function'&&!LK.round.__lit){const _r=LK.round;LK.round=function(app,L){LIT.roundL=L;return _r.apply(this,arguments)};LK.round.__lit=true}
LIT.frRound=()=>{const L=LIT.roundL;return !!(L&&L.R&&L.row==='fre'&&document.querySelector('#lkO, #pzO'))};
/* say one card in the right voice: the land's own speaker if it has one (it knows the language), French parts «...» in the French voice,
   a card in a French round in the French voice, anything else in the narrator's voice. Returns when it has been said. */
const FRV=t=>window.H&&H.say?H.say(t,{lang:'fr'}):(typeof frSay==='function'?frSay(t):say(t));
LIT.ownSpeaker=b=>b.querySelector('.lk-say,.hearb,.ear2')||(b.parentElement&&b.parentElement.querySelector(':scope > .ear2'));
/* 30 Dec 2026: a heading or written line with «French» in it ("Lapin says « trois ».", "First find the person: « nous ».")
   was read whole by the English voice: each part is now said in its own voice */
LIT.sayMixed=t=>{const m=window.TEACH&&TEACH.frAuto?TEACH.frAuto(t):t;
 if(!/«[^»]+»/.test(m)){LIT.self=true;try{return say(t)}finally{LIT.self=false}}
 const parts=m.split(/(«[^»]*»)/).map(x=>x.trim()).filter(x=>/[a-z0-9à-ÿ]/i.test(x));
 /* counts as one line for readOpts' "did anyone else speak?" check (LIT.n): stops if another line starts */
 const n0=LIT.n,exp=n0+1;const one=part=>{let p;LIT.self=true;try{p=part.startsWith('«')?FRV(part.replace(/[«»]/g,'').trim()):say(part.replace(/^[,:.;!?\s]+/,''))}finally{LIT.self=false}return p};
 const p0=one(parts[0]);LIT.n=exp;
 return (async()=>{try{await p0}catch(e){}for(const part of parts.slice(1)){if(LIT.n!==exp)return;const p=one(part);if(LIT.n===exp+1)LIT.n=exp;try{await p}catch(e){}}})()};
LIT.sayCard=async b=>{LIT.self=true;let p;try{const own=LIT.ownSpeaker(b);
  if(own){const n=LIT.n;own.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));if(LIT.n!==n)p=LIT.cur}
  if(!p){const t=LIT.hearText(b);
   if(/«[^»]+»/.test(t)){LIT.self=false;for(const part of t.split(/(«[^»]*»)/).map(x=>x.trim()).filter(x=>/[a-zà-ÿ]/i.test(x))){LIT.self=true;try{p=part.startsWith('«')?FRV(part.replace(/[«»]/g,'').trim()):say(part.replace(/^[,:.;!?\s]+/,''))}finally{LIT.self=false}try{await p}catch(e){}}return}
   /* 29 Dec 2026: an English card in a French round (the answers to a "why" question: "Know whether the noun is masculine or
      feminine") was read in the French voice. A card with two English words, or one beside French words, is English with its French words «marked» */
   const EW=LIT.frRound()?(t.match(/\b(?:the|is|it|and|of|to|you|they|word|words|with|for|not|this|that|what|which|when|your|its|means?|always|every|only|before|after|at|start)\b/gi)||[]).length:0;
   const m=EW&&window.TEACH&&TEACH.frMark?TEACH.frMark('K:'+((LIT.roundL&&LIT.roundL.id)||'')+':x',t):t;
   if(EW>=2||(EW===1&&/«/.test(m))){
    if(/«[^»]+»/.test(m)){for(const part of m.split(/(«[^»]*»)/).map(x=>x.trim()).filter(x=>/[a-zà-ÿ]/i.test(x))){LIT.self=true;try{p=part.startsWith('«')?FRV(part.replace(/[«»]/g,'').trim()):say(part.replace(/^[,:.;!?\s]+/,''))}finally{LIT.self=false}try{await p}catch(e){}}return}
    p=say(t)}
   else p=LIT.frRound()?FRV(t):say(t)}}finally{LIT.self=false}try{await p}catch(e){}};
/* has this card itself been read out since the question (the whole card, or each of its French and English parts)? */
LIT.heardCard=b=>{const t=LIT.hearText(b),said=LIT.log.slice(QFROM);if(said.includes(t))return true;const parts=t.split(/(«[^»]*»)/).map(x=>x.replace(/[«»]/g,'').trim().replace(/^[,:.;!?\s]+/,'')).filter(x=>/[a-zà-ÿ]/i.test(x));return parts.length>0&&parts.every(x=>said.includes(x))};
LIT.cardNeeds=b=>{const t=LIT.hearText(b);return !!t&&/[a-z]/i.test(t)&&!LIT.practice(b)&&LIT.need(t)};
/* has this text been spoken since line index `from`? (every word she can't read must have been said) */
LIT.covered=(txt,from)=>{const said=LIT.log.slice(from).join(' ');const SW=new Set(WORDS(window.PHA&&PHA.plain?PHA.plain(said):said).map(w=>w.toLowerCase().replace(/’/g,"'")));const lv=LIT.lv();
 const ws=WORDS(txt).map(w=>w.toLowerCase().replace(/’/g,"'"));return ws.every(w=>word(w,lv)||SW.has(w)||SW.has(w.replace(/'s$/,'')))};
const HEADS='#prompt, #sub, .lk-q, #tch .tch-cap';
LIT.heads=()=>[...document.querySelectorAll(HEADS)].filter(e=>visible(e)&&e.closest('#app, #tch')&&/[a-z]/i.test(e.textContent||''));
let RG=0,QFROM=0,WAITING=false;
LIT.reading=Promise.resolve();
LIT.readOpts=function(){const p=readOpts();LIT.reading=p;return p};
LIT.resumeOpts=function(){const p=readOpts(true);LIT.reading=p;return p};
async function readOpts(resume){const gen=++RG;WAITING=true;
 try{for(let k=0;k<20;k++){const n=LIT.n;try{await LIT.cur}catch(e){}await sleep(S&&S.voice?350:0);if(gen!==RG)return;if(LIT.n===n)break}}finally{if(gen===RG)WAITING=false}
 /* headings on screen that the spoken question did not already say (e.g. a number word, a temperature) */
 if(resume){/* after feedback: only cards not yet heard, and never once a card was answered right (the next question is coming) */
  const os=LIT.opts();if(os.some(b=>b.classList.contains('yes'))||document.querySelector('#lkO .yes, #pzO .yes, #choices .yes'))return}
 {const wl=LIT.writtenLine();if(wl&&!(resume&&LIT.log.slice(QFROM).includes(wl))){let p=LIT.sayMixed(wl);const n=LIT.n;try{await p}catch(e){}if(gen!==RG||LIT.n!==n)return;await sleep(S&&S.voice?200:0)}}
 for(const h of LIT.heads()){const txt=noEmoji(h.innerText||h.textContent||'');if(!txt||LIT.practice(h)||!LIT.need(txt)||LIT.covered(txt,QFROM))continue;
  let p=LIT.sayMixed(txt);const n=LIT.n;try{await p}catch(e){}if(gen!==RG||LIT.n!==n)return;await sleep(S&&S.voice?200:0)}
 const cards=LIT.opts().filter(LIT.cardNeeds).filter(b=>!resume||!LIT.heardCard(b));
 for(const b of cards){if(gen!==RG||!document.contains(b)||b.disabled||b.classList.contains('gone'))return;
  b.classList.add('lit-glow');const e0=LIT.ext;const p=LIT.sayCard(b);try{await p}catch(e){}b.classList.remove('lit-glow');
  if(gen!==RG||LIT.ext!==e0)return;await sleep(S&&S.voice?200:0)}};
/* a speaker on every card she can't read, where the land has not put one (tap it to hear the card again; it never answers) */
const SPK='.lk-say,.hearb,.ear2,.lit-say';
LIT.addSpeakers=()=>{for(const b of LIT.opts()){if(b.querySelector(SPK)||(b.parentElement&&b.parentElement.querySelector(':scope > .ear2')))continue;if(!LIT.cardNeeds(b))continue;
 if(getComputedStyle(b).position==='static')b.style.position='relative';
 const s=document.createElement('span');s.className='lit-say';s.setAttribute('role','button');s.setAttribute('aria-label','Hear it');/* the 🔊 is drawn by CSS, so the card's own text is unchanged */
 const h=e=>{e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();if(e.type==='click')LIT.sayCard(b)};
 ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click'].forEach(ev=>s.addEventListener(ev,h,{capture:true}));b.appendChild(s)}};

/* ---------- labels in pictures, tables and captions: tap to hear ---------- */
const TAPZ='#tch .tch-vis, #app svg text, #app figure, #app table, #app .fscene, #app .lk-panel, #app .ac-pic, #app .scene, #app .oc-rhy, #app .cprog';
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||t.closest('button,[role="button"],a,input,select,label,.lk-opt,.bub'))return;if(!t.closest('#app, #tch'))return;
 const z=t.closest('svg text, td, th, figcaption, .lit-tap, small, b, i, span, p, div');if(!z||!z.closest(TAPZ)||LIT.practice(z))return;
 const txt=noEmoji((z.textContent||'').trim());if(!txt||!/[a-z]/i.test(txt)||txt.length>160||!LIT.need(txt))return;LIT.self=true;try{say(txt)}finally{LIT.self=false}},true);
LIT.TAPZ=TAPZ;

/* ---------- text that is not needed to play (with the reason), so it may stay above her level ---------- */
LIT.EXTRA=[
 ['.lk-chip, .pz-chip','skill label above a question; the question itself is spoken'],
 ['.maphead .lede, .band > .lede, .lk > .lede, .lk-row .lede, .hero .lede','progress counts and land descriptions; every land says its welcome aloud'],
 ['.band > h2, .lk > h2, .hero h2, .maphead h2','screen titles; the land name is spoken when she arrives'],
 ['.lk-step .yr, .lk-step .sk, .lk-step .lit-prog','year and skill list on a step card (for grown-ups); the number and star show the way'],
 ['.book h3, .book .lede, .stk-sec h3','sticker book section names'],
 ['.pic-img figcaption small, .fig-credit, .credit','picture credits (licence text, for grown-ups)'],
 ['.ws','progress under a map land'],
 ['[data-adult]','a note addressed to grown-ups'],
 ['.band > h3','section names (Word Wizards, Storybooks) above picture tiles'],
 ['.oc-fam h4','instrument family names; every instrument is a picture that says its name when tapped'],
 ['.oc-credit','sound credits for grown-ups'],
 ['.cprog i','empty-program placeholder (the program shows as arrows)'],
 ['.cel h2, .cel .lede','celebration title and star count; the spoken line says what happened'],
 ['.lk-row h2','land title beside its picture; the land says its welcome aloud'],
 ['#tch .tch-lab, #tch .tch-dots','lesson card label (Let\'s learn); the lesson itself is spoken'],
 ['.sg-ly','rhyme words split into sung syllables; the rhyme is said aloud on arrival and again before the tune'],
 ['.band.parent','grown-ups pages (placement check, dashboard): a grown-up reads these'],
 ['.flo','read-aloud fluency check: opened from the grown-ups page, a grown-up runs it while she reads a book aloud']];
const mark=()=>{for(const[sel]of LIT.EXTRA)for(const el of document.querySelectorAll(sel))if(!el.dataset.lit)el.dataset.lit='extra'};

/* ---------- watch every screen ---------- */
let sig='',csig='',pend=false,MUT=false;
const scan=()=>{pend=false;try{if(realMut(mo.takeRecords()))MUT=true}catch(e){}mark();const os=LIT.opts(),hs=LIT.heads();const cs=hs.map(h=>h.textContent).join('|')+'#'+[...document.querySelectorAll(OPTS)].filter(visible).map(b=>LIT.hearText(b)).join('|');/* the same cards, whatever state a tap left them in */const s=LIT.ext+'#'+LIT.fbn+'#'+cs;
 const mut=MUT;MUT=false;
 if(s!==sig){const same=cs===csig&&sig!==''&&!mut;sig=s;csig=cs;
  if(os.length||hs.length){if(same&&WAITING){LIT.qset.add(LIT.ext.replace(/@\d+$/,''));LIT.addSpeakers()}/* the question line came just after the cards: it is the question, and the read-out has not started yet */
   else if(same){LIT.addSpeakers();LIT.resumeOpts()}/* same cards, another line spoken (e.g. "Not that one"): read the cards she has not heard yet */
   else{LIT.qline=LIT.ext.replace(/@\d+$/,'');LIT.qset=new Set([LIT.qline]);QFROM=Math.max(0,(+(LIT.ext.match(/@(\d+)$/)||[0,1])[1])-1);LIT.addSpeakers();LIT.readOpts()}}}else if(os.length)LIT.addSpeakers()};
/* MUT: the screen itself changed (a new item drawn), not just a line spoken or our own speakers added */
const realMut=recs=>recs.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>!(n.nodeType===1&&n.classList&&n.classList.contains('lit-say'))));
const mo=new MutationObserver(recs=>{if(realMut(recs))MUT=true;if(!pend){pend=true;queueMicrotask(scan)}});
const start=()=>{const a=document.getElementById('app');if(a)mo.observe(a,{childList:true,subtree:true});const o=document.getElementById('ov');if(o)mo.observe(o,{childList:true,subtree:true});mo.observe(document.body,{childList:true})/* the lesson card (#tch) is added to body later */;
 const tw=()=>{const c=document.getElementById('tch');if(c&&!c.__lit){c.__lit=1;mo.observe(c,{childList:true,subtree:true})}};tw();new MutationObserver(tw).observe(document.body,{childList:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
LIT.scanNow=scan;LIT.scanSoon=()=>{if(!pend){pend=true;queueMicrotask(scan)}};
const css=document.createElement('style');css.textContent=`
.lit-glow{border-color:#ffe48a!important;box-shadow:0 0 0 6px rgba(255,228,138,.55),0 0 34px rgba(255,228,138,.85)!important;transform:scale(1.04);transition:transform .15s}
.lit-say{position:absolute;top:-16px;right:-16px;z-index:3;width:46px;height:46px;border-radius:50%;background:#ffb547;font-size:20px;display:grid;place-items:center;box-shadow:0 2px 8px rgba(0,0,0,.4);cursor:pointer;font-style:normal}
.lit-say::before{content:'🔊'}
#app svg text, #app figcaption, #app td, #app th{cursor:pointer}
.lit-next{outline:5px solid #ffe48a;outline-offset:3px;animation:litpulse 1.6s ease-in-out infinite}
@keyframes litpulse{50%{outline-color:rgba(255,228,138,.25)}}`;document.head.appendChild(css);
})();
