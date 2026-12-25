/* ---------- pace of questions (14 Dec 2026). the parent: "when the question is read ... spell the word map. The sentence is read
   very fast so even if I'm not ready I have no idea what word I'm looking to spell" ----------
   1. Every spoken line is slower. The live voice speaks at PACE.RATE of the chosen rate (core/voice.js). On the iPad the
      recorded voice is stretched to the same pace at the same pitch ({kid}-ipad/pwa/narrator.js, API.PACE).
   2. After a question has been said: a pause (PACE.GAP), then its KEY again on its own, then the answer cards are read
      (core/literacy.js read-out). The replay button replays the question, so it does the same.
      The key is the one word, phrase or sum she has to catch: the word to spell, find, rhyme, define or say, the picture
      to find, the sum to work out, the number to round, the quoted word. A question with no single key ("Why do we have
      day and night?") is not repeated: it has its replay button.
   3. Every replay button is at least PACE.BTN px on screen (PACE.grow sizes it on screen, taking no room).
   PACE.key(line) is also run by {kid}-voice/tools/pacekeys.js, so every key gets a recording for the iPad.
   Loaded after core/literacy.js. Never edits literacy.js (another thread owns it): it wraps LIT.readOpts from outside. */
(function(root){
/* the key of a question line: the one word, phrase or sum she must catch. '' when the question has none. */
function keyOf(t){t=String(t||'').replace(/⟦[^⟧]*⟧/g,' ').replace(/\s+/g,' ').trim();let m;
 const last=t.split(/(?<=[.?!…])\s+/).filter(Boolean);
 const clean=s=>s.replace(/^["“'‘]+|["”'’]+$/g,'').replace(/[.?!,:;…]+$/,'').trim();
 const ok=s=>s&&s.split(/\s+/).length<=6&&!/^(it|this|that|these|those|them|one|which|what|they|its|it [a-z]+|them [a-z ]+)$/i.test(s);
 for(let i=last.length-1;i>=0;i--){const s=last[i];
  const R=[
   /^Spell (.+?)\.$/i,/^Spell (?:the word )?["“]?([^"”.]+)["”]?(?:\.|$)/i,
   /^(?:Find|Tap|Choose|Pick) the word:? ["“]?([^"”.?]+)["”]?[.?]?$/i,
   /^The word is ["“]?([^"”.]+)["”]?\.$/i,/^Now you try one\. The word is (.+)\.$/i,
   /^Say (?:it slowly|it in beats)?:? (.+?)\.$/i,/^Say (.+?) slowly(?: in beats)?\.?$/i,
   /^Which word rhymes with ["“]?([^"”?]+?)["”]?\?/i,/^What rhymes with ["“]?([^"”?]+?)["”]?\?/i,
   /^Which word means (?:nearly )?(?:the (?:same|SAME|opposite|OPPOSITE) (?:as|of) )?["“]?([^"”?]+?)["”]?\?$/i,
   /^What does ["“]?([^"”?]+?)["”]? mean\?$/i,/^Which two words join to make ["“]?([^"”?]+?)["”]?\?$/i,
   /^Which picture (?:shows|is) (?:a |an )?["“]?([^"”?]+?)["”]?\?$/i,/^(?:Find|Tap) (?:a |an |the )?["“]?([A-Za-z'’-]+(?: [A-Za-z'’-]+)?)["”]?[.]$/i,/^Where is (?:a |an |the )?([a-z]+)\?$/i,
   /^Find the (?:[a-z]+ )?sound in ["“]?([^"”?.]+?)["”]?[.?]/i,
   /^(?:Quick! )?What is (.*\d.*?)\?$/i,/^Round (.+? to the nearest [a-z ]+?)\.$/i,
   /^(\d[\d,.]* (?:add|take away|plus|minus|times|divided by|×|÷|\+|−|-) \d[\d,.]*)[.?]$/i,
   /^Which is (bigger|smaller|more|less|greater), (.+?)\?$/i,
   /^How do you say ["“]([^"”]+)["”]\?$/i,/^[^"“”]*["“]([^"”]{1,40})["”][^"“”]*\?$/];
  for(const r of R){m=r.exec(s);if(m){const k=clean(m[m.length-1]===undefined?m[1]:(r.source.startsWith('^Which is (bigger')?m[2]:m[1]));if(ok(k)||/\d/.test(k))return k}}
  if(/\?$/.test(s))break}/* only the question sentence itself (and anything after it) can hold the key */
 return ''}
/* how a key is said: a word key whole; a key with numbers in short parts ("7", "add", "5"), so each number is built from
   the narrator's shared number recordings and only the joining words need recordings of their own */
function partsOf(k){k=String(k||'').trim();if(!/\d/.test(k))return k?[k]:[];
 return k.split(/(\d[\d,]*(?:\.\d+)?%?)/).map(x=>x.replace(/^[\s,:;]+|[\s,:;]+$/g,'')).filter(x=>/[a-z0-9]/i.test(x))}
const PACE={RATE:0.85,GAP:800,PART:120,BTN:64,key:keyOf,parts:partsOf};/* BTN: smallest replay button size on screen, after core/fit.js has shrunk the screen */
if(typeof module!=='undefined'&&module.exports){module.exports=PACE;return}
root.PACE=PACE;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const voiceOn=()=>{try{return !!(S&&S.voice)}catch(e){return false}};
/* after the question finishes: pause, the key again, then the cards (the literacy read-out) */
let G=0;
const wrap=()=>{if(!root.LIT||!LIT.readOpts||LIT.readOpts.__pace)return;const orig=LIT.readOpts;
 const f=function(){const me=++G,q=LIT.qline,args=arguments;const p=(async()=>{
  for(let k=0;k<20;k++){const n=LIT.n;try{await LIT.cur}catch(e){}await sleep(voiceOn()?250:0);if(LIT.n===n)break}
  if(me!==G||LIT.qline!==q)return;const key=PACE.key(q);if(!key)return;
  PACE.log.push({q,key,t:Date.now(),n:LIT.log.length});if(PACE.log.length>400)PACE.log.splice(0,200);
  if(!voiceOn())return;await sleep(PACE.GAP);if(me!==G||LIT.qline!==q)return;
  for(const [i,part] of PACE.parts(key).entries()){if(me!==G||LIT.qline!==q)return;if(i)await sleep(PACE.PART);LIT.self=true;let sp;try{sp=say(part)}finally{LIT.self=false}try{await sp}catch(e){}}})();
  const all=p.then(()=>me===G?orig.apply(LIT,args):undefined);LIT.reading=all;return all};
 f.__pace=1;LIT.readOpts=f};
/* she has started counting the picture (core/count.js): do not say the key again between her numbers. Replay still does. */
PACE.hush=()=>{G++};
PACE.log=[];wrap();PACE.wrap=wrap;
/* big replay buttons: no stylesheet size (15 Dec: drawing them 68-92 px took room, and a screen already at fit.js's 0.6 floor,
   Fair "How many more?" at 1133x680, went 2 px off). PACE.grow() below sizes each one to BTN on screen, taking no room. */

/* a screen shrunk to fit (core/fit.js scales it) shrinks its replay button too: grow the button until it is PACE.BTN on screen */
const RSEL='#hear,#lkSay,#tSay,[data-lit="replay"]';let RQ=false;
PACE.grow=()=>{RQ=false;if(window.__fit)window.__fit();/* fit.js loads after this file, so fit first */for(let k=0;k<3;k++){let again=false;for(const b of document.querySelectorAll(RSEL)){const r=b.getBoundingClientRect();if(!r.width||!b.offsetWidth)continue;
  if(r.width>=PACE.BTN&&r.height>=PACE.BTN)continue;const sc=r.width/b.offsetWidth,need=Math.ceil(PACE.BTN/(sc||1))+2;
  if(b.offsetWidth<need){const base=+(b.dataset.pb||(b.dataset.pb=Math.max(b.offsetWidth,b.offsetHeight))),m=-((need-base)/2).toFixed(1)+'px';
   b.style.setProperty('min-width',need+'px','important');b.style.setProperty('min-height',need+'px','important');
   /* grow outward without taking more room: a shrunk screen at fit.js's floor has no room to give (Fair "How many more?"
      went off a 1133x680 screen when the button took room). pacetest checks it never covers another button. */
   for(const side of['top','bottom','left','right'])b.style.setProperty('margin-'+side,m,'important');again=true}}
 if(!again)break;if(window.__fit)window.__fit()}};  /* re-fit at once; never fires an event, so it cannot loop */
const soon=()=>{if(!RQ){RQ=true;requestAnimationFrame?requestAnimationFrame(PACE.grow):setTimeout(PACE.grow,16)}};
try{new MutationObserver(()=>PACE.grow()).observe(document.body||document.documentElement,{childList:true,subtree:true});window.addEventListener('resize',()=>{if(!RQ)setTimeout(soon,50)});
 /* fit.js re-fits later too (a picture loads, the next frame): follow every change of the screen's scale */
 let IN=false;const app=document.getElementById('app');if(app)new MutationObserver(()=>{if(IN)return;IN=true;try{PACE.grow()}finally{IN=false}}).observe(app,{attributes:true,attributeFilter:['style']})}catch(e){}
})(typeof window!=='undefined'?window:globalThis);
