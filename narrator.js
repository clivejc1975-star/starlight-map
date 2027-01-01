/* Recorded narrator (7 Dec 2026). Every line the app speaks is played from pre-recorded audio
   (Kokoro "Emma", British English; French lines "Siwis"), offline. Live speech is only a fallback.
   Lookup, in order, for each sentence:
     1. the whole sentence was recorded                        -> play it
     2. same sentence shape with other numbers or the name     -> recorded pieces of that shape + recorded numbers/name
     3. otherwise                                              -> the old live voice for that sentence
   The same split/canon code runs in node to build the recordings (the voice tools in the project folder), so keys always match. */
(function(root){
const TITLE=/(?:^|\s)(?:Mr|Mrs|Ms|Dr|St|No|Mt)\.$/;
const ABBR=/(?:^|\s)(?:a\.m|p\.m|e\.g|i\.e|etc|Mr|Mrs|Ms|Dr|St|No|approx|vs|Mt)\.$/i;
/* sentences: split after . ! ? … when the next one starts like a new sentence */
function sentences(t){const out=[];let cur='';const re=/([.!?…]+["'”’)]*)(\s+)/g;let last=0,m;
 while((m=re.exec(t))){const piece=t.slice(last,m.index+m[1].length);const rest=t.slice(m.index+m[0].length);
  if(TITLE.test(cur+piece)||(ABBR.test(cur+piece)&&/^[a-z]/.test(rest))){cur+=piece+m[2];last=m.index+m[0].length;continue}
  out.push((cur+piece).trim());cur='';last=m.index+m[0].length}
 const tail=(cur+t.slice(last)).trim();if(tail)out.push(tail);return out.filter(s=>/[A-Za-z0-9À-ɏ½¼¾⅓⅔]/.test(s)||s.indexOf('{KID}')>-1)}
/* slots: numbers (with money, time, fractions, units, ordinals, %) and the child's name */
const FR='½¼¾⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞';
const SLOT=new RegExp('\\{KID\\}|(?:[−-](?=\\d))?£?\\d[\\d,]*(?:\\.\\d+)?(?::\\d\\d)?(?:/\\d+)?['+FR+']?(?:%|°C|°|(?:st|nd|rd|th|p)\\b)?(?:\\s?(?:mm|cm|km|kg|ml|cl|mins?|hrs?|secs?|m²|cm²|m|g|l|L|p)\\b)?|['+FR+']','g');
/* a picture list at the end of a sentence ("...: star, apple, apple." / "The group is cat, star.") : each item is a word slot */
const LIST=/^(.*?(?::\s|\bis\s))((?:[a-z][a-z' -]{0,24}?,\s)+(?:and\s)?[a-z][a-z' -]{0,24}?)([.!?])$/;
function segments(s){const lm=LIST.exec(s);if(lm&&!/\d|\{KID\}/.test(lm[2])){const seg=segments0(lm[1]);const items=lm[2].split(', ');
  items.forEach((it,i)=>{seg.push({k:'w',t:it,f:i===items.length-1?'f':'n'});if(i<items.length-1)seg.push({k:'p',t:', '})});seg.push({k:'p',t:lm[3]});return merge(seg)}
 return segments0(s)}
const merge=seg=>{const o=[];for(const x of seg){const l=o[o.length-1];if(x.k==='p'&&l&&l.k==='p')l.t+=x.t;else o.push(x)}return o};
function segments0(s){const seg=[];let last=0,m;SLOT.lastIndex=0;
 while((m=SLOT.exec(s))){if(m.index>last)seg.push({k:'p',t:s.slice(last,m.index)});seg.push({k:m[0]==='{KID}'?'n':'s',t:m[0]});last=m.index+m[0].length}
 if(last<s.length)seg.push({k:'p',t:s.slice(last)});return seg}
/* the shape of a sentence: pieces with # for numbers, @ for the name */
const shape=seg=>seg.map(x=>x.k==='p'?x.t:x.k==='n'?'@':x.k==='w'?'*':'#').join('');
function canon(t,kid){t=String(t==null?'':t).replace(/⟦[^⟧]*⟧/g,' ').replace(/ /g,' ').replace(/\s+/g,' ').trim();
 if(kid&&kid!=='{KID}'){const e=kid.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');t=t.replace(new RegExp('(^|[^A-Za-z])'+e+'(?![A-Za-z])','g'),'$1{KID}')}return t}
/* how the name sits in its sentence: at the end before ! . ? or , (e), or in the middle (m) */
function nameVar(seg,i){const nx=seg[i+1];if(!nx)return 'e.';if(nx.k!=='p')return 'm';const t=nx.t.trim();if(i===seg.length-2&&/^[!?.]/.test(t))return 'e'+t[0];if(/^,/.test(t))return 'c';return 'm'}
/* cyrb53 hash -> base36 key */
function h(str,seed){let h1=0xdeadbeef^(seed||0),h2=0x41c6ce57^(seed||0);for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}
 h1=Math.imul(h1^(h1>>>16),2246822507);h1^=Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507);h2^=Math.imul(h1^(h1>>>13),3266489909);
 return (4294967296*(2097151&h2)+(h1>>>0)).toString(36)}
/* a number the recordings don't have, built from recorded chunks: 4,080,835 -> 4 million | 80 thousand | 835 */
const UNW={mm:['millimetre','millimetres'],cm:['centimetre','centimetres'],km:['kilometre','kilometres'],m:['metre','metres'],g:['gram','grams'],kg:['kilogram','kilograms'],ml:['millilitre','millilitres'],l:['litre','litres'],L:['litre','litres'],cl:['centilitre','centilitres'],min:['minute','minutes'],mins:['minute','minutes'],hr:['hour','hours'],hrs:['hour','hours'],sec:['second','seconds'],secs:['second','seconds'],p:['penny','pence']};
function intChunks(n){if(!(n>=0)||n>=1e9||n!==Math.floor(n))return null;if(n<1000)return [String(n)];const m=Math.floor(n/1e6),t=Math.floor(n/1000)%1000,r=n%1000,o=[];
 if(m)o.push(m+' million');if(t)o.push(t+' thousand');if(r)o.push(r<100?'and '+r:String(r));return o}
function compose(v){let m,o=[];v=v.trim();
 if((m=/^[−-](.*)$/.exec(v))){const c=compose(m[1]);return c?['minus',...c]:null}
 if((m=/^£(\d[\d,]*)(?:\.(\d\d))?$/.exec(v))){const a=+m[1].replace(/,/g,''),c=intChunks(a);if(!c)return null;o=[...c,a===1?'pound':'pounds'];if(m[2]&&+m[2])o.push(String(+m[2]));return o}
 if((m=/^(\d[\d,]*(?:\.\d+)?)\s?(%|mm|cm|km|kg|ml|cl|mins?|hrs?|secs?|m|g|l|L|p)$/.exec(v))){const c=compose(m[1]);if(!c)return null;const one=m[1]==='1';return [...c,m[2]==='%'?'per cent':UNW[m[2]][one?0:1]]}
 if((m=/^(\d[\d,]*)\.(\d+)$/.exec(v))){const c=intChunks(+m[1].replace(/,/g,''));if(!c)return null;return [...c,'point',...m[2].split('')]}
 if(/^\d{1,3}(,\d{3})+$|^\d+$/.test(v))return intChunks(+v.replace(/,/g,''));
 return null}
/* plan a line: list of sentences, each a list of clip ids, or null (= live voice) */
function plan(text,lang,IDX,kid){const L=lang==='fr'?'fr':'en',t=canon(text,kid);if(!t)return [];const X=IDX&&IDX[L];if(!X)return null;
 const whole=X.s[h(t)];if(whole)return [{c:[whole],t}];
 /* 22 Dec 2026: "So the answer is: To hear the order of the words." had no recording and was said in the live voice. A sentence
    "<label>: <rest>" that has no clips of its own is said as the recorded label ("So the answer is:") then the recorded rest
    (with or without its last full stop), so every such line needs only its label recorded once. */
 const one=s=>{const r=one0(s);if(r.c||L!=='en')return r;const m=/^([A-Za-z][^:]{1,40}?):\s+(\S.*)$/.exec(s);if(!m)return r;
  const lc=X.s[h(m[1]+':')];if(!lc)return r;let q=one0(m[2]);if(!q.c&&/[.!?]$/.test(m[2]))q=one0(m[2].replace(/[.!?]+$/,''));if(!q.c)return r;return {c:[lc,...q.c],t:s}};
 return sentences(t).map(one);
 function one0(s){const w=X.s[h(s)]||(L==='en'?caseAlt(s):null);if(w)return {c:[w],t:s};
  if(L!=='en'){if(s.indexOf('{KID}')<0)return {c:null,t:s};const sg=segments(s),o=[];
   for(let i=0;i<sg.length;i++){const z=sg[i];if(z.k==='p'){if(!/[A-Za-zÀ-ÿ]/.test(z.t))continue;const c=X.s[h(z.t.trim())];if(!c)return {c:null,t:s};o.push(c)}
    else if(z.k==='n'){const c=IDX.en.n[h(String(kid||'').toLowerCase()+'|'+nameVar(sg,i))];if(!c)return {c:null,t:s};o.push(c)}else return {c:null,t:s}}
   return {c:o,t:s}}
  const seg=segments(s);if(seg.length<2&&seg[0]&&seg[0].k==='p')return {c:null,t:s};
  const sh=h(shape(seg));let T=X.t[sh];
  /* a sentence that is only numbers ("50 ml", "4 cm") or only the name: no sentence type needed, the shared number clips say it (8 Dec) */
  if(!T&&seg.every(z=>z.k==='s'||z.k==='n'||(z.k==='p'&&!/[A-Za-z0-9]/.test(z.t))))T={p:seg.filter(z=>z.k==='p').map(()=>''),v:[]};
  if(!T)return {c:null,t:s};
  const out=[];let si=0,pi=0;
  for(let i=0;i<seg.length;i++){const x=seg[i];if(x.k==='p'){const c=T.p[pi++];if(c===undefined)return {c:null,t:s};if(c)out.push(c);continue}
   const pos=si++;
   /* a number read together with its neighbour ("in 5s" = fives, "30 cm²", "8 p.m.", a year after "in") uses only this sentence type's own clips: a plain "five" would be wrong (same rule as pack.py context_said) */
   const nx=seg[i+1]?seg[i+1].t:'',pv=seg[i-1]?seg[i-1].t:'';
   const ctx=x.k==='s'&&(/^(?:'?s(?![\w'])|[²³]|\.m\.|\s?m\b)/.test(nx)||(/^(1\d{3}|20\d\d)[,.;:!?]?$/.test(x.t)&&/(?:^|\s)(?:[Ii]n|[Ff]rom|[Uu]ntil|[Bb]y|[Ss]ince|[Yy]ear|[Tt]o|[Bb]efore|[Aa]fter|[Aa]round)\s$/.test(pv)));
   /* a number written before a comma ("877, and") carries the comma in its slot: the shared number clips are looked up without it (8 Dec) */
   const xt=x.k==='s'?x.t.replace(/,$/,''):x.t;
   let c=x.k==='n'?X.n[h(String(kid||'').toLowerCase()+'|'+nameVar(seg,i))]:((T.v[pos]&&T.v[pos][h(x.t)])||(ctx?null:X.g[h(x.k==='w'?'w:'+x.t+'|'+x.f:xt)]));
   if(!c&&ctx)return {c:null,t:s};
   if(!c&&x.k==='s'){const ch=compose(xt);if(ch){const cs=ch.map(z=>X.g[h('c:'+z)]);if(cs.every(Boolean)){out.push(...cs);continue}}}
   if(!c)return {c:null,t:s};out.push(c)}
  return {c:out,t:s}}
 /* 29 Dec 2026, from her play log: one-word answer cards read aloud ("Fewer", "Behind", "Blue", "Longer") had no recording and
    were said in the robot voice, though "fewer", "behind", "blue", "longer" were recorded. A short line (up to three words,
    letters only) with no recording of its own uses the recording of the same words in another letter case or without its
    full stop: the words sound the same. */
 function caseAlt(s){if(s.split(/\s+/).length>3||!/^[A-Za-z][A-Za-z' -]{0,40}[.!?]?$/.test(s))return null;const b=s.replace(/[.!?]+$/,'');
  for(const x of [b,b+'.',b.charAt(0).toLowerCase()+b.slice(1),b.toLowerCase(),b.charAt(0).toUpperCase()+b.slice(1),b.charAt(0).toUpperCase()+b.slice(1).toLowerCase()]){if(x===s)continue;const c=X.s[h(x)];if(c)return c}return null}}
const API={sentences,segments,shape,canon,h,plan,nameVar,compose};
if(typeof module!=='undefined'&&module.exports){module.exports=API;return}
root.NARR=API;
/* ---------- browser player ---------- */
let IDX=null,loading=null;
const ctx=()=>{try{root.AC=root.AC||new(root.AudioContext||root.webkitAudioContext)();if(root.AC.state==='suspended')root.AC.resume()}catch(e){}return root.AC};
function getAC(){try{if(typeof AC!=='undefined'&&AC)return AC}catch(e){}const c=ctx();try{AC=c}catch(e){}return c}
API.ready=()=>!!IDX;
API.load=()=>loading||(loading=fetch('voice/index.json').then(r=>r.ok?r.json():null).then(j=>{IDX=j;API.idx=j;return j}).catch(()=>null));
/* memory on an iPad is small: keep only a few packs and decoded clips (least recently used are dropped; the
   service worker cache still has them, so dropping costs only a re-read) */
const lru=(m,k,max)=>{const v=m.get(k);m.delete(k);m.set(k,v);while(m.size>max)m.delete(m.keys().next().value);return v};
const PK=new Map(),BF=new Map();
async function pack(n){if(PK.has(n))return lru(PK,n,6);const p=fetch('voice/'+IDX.packs[n]).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});PK.set(n,p);lru(PK,n,6);
 try{return await p}catch(e){PK.delete(n);throw e}}
/* clip id = "pack.offset.length"; decoded once, then the encoder's silent padding is trimmed so pieces join without gaps */
async function clip(id){if(BF.has(id))return lru(BF,id,40);const [p,o,l]=id.split('.').map(x=>parseInt(x,36));const ab=await pack(p);const c=getAC();if(!c)return null;
 const b=await new Promise((ok,no)=>{try{const pr=c.decodeAudioData(ab.slice(o,o+l),ok,no);pr&&pr.then&&pr.then(ok,no)}catch(e){no(e)}}).catch(()=>null);if(!b)return null;
 const d=b.getChannelData(0);let s=0,e=d.length-1;const th=0.0015;while(s<e&&Math.abs(d[s])<th)s++;while(e>s&&Math.abs(d[e])<th)e--;
 let v={b,s:s/b.sampleRate,e:(e+1)/b.sampleRate};
 /* pace (14 Dec 2026, the parent: "the sentence is read very fast"): every recorded line plays PACE times slower at the same pitch (WSOLA) */
 if(API.PACE<0.999)try{const y=stretch(d.subarray(s,e+1),b.sampleRate,API.PACE),nb=c.createBuffer(1,y.length,b.sampleRate);nb.getChannelData(0).set(y);v={b:nb,s:0,e:y.length/b.sampleRate}}catch(er){}
 BF.set(id,v);lru(BF,id,40);return v}
/* WSOLA time-stretch: rate<1 = slower, same pitch. 30 ms Hann frames, 15 ms output hop, each frame taken where it best continues the last (+-10 ms) */
function stretch(x,sr,rate){const N=Math.round(sr*0.03)&~1,Hs=N>>1,Ha=Hs*rate,tol=Math.round(sr*0.01);
 const w=new Float32Array(N);for(let i=0;i<N;i++)w[i]=0.5-0.5*Math.cos(2*Math.PI*i/N);
 const outLen=Math.ceil(x.length/rate)+N,y=new Float32Array(outLen),nw=new Float32Array(outLen);let prev=0;
 for(let k=0;;k++){const o=k*Hs;if(o+N>outLen)break;let a=Math.round(k*Ha);if(a+N+tol>x.length)break;
  if(k>0){const nat=prev+Hs;let best=0,bv=-Infinity;for(let dd=-tol;dd<=tol;dd++){const st=a+dd;if(st<0||st+Hs>x.length)continue;let cc=0;for(let j=0;j<Hs;j+=2)cc+=x[st+j]*x[nat+j];if(cc>bv){bv=cc;best=dd}}a=Math.max(0,a+best)}
  for(let j=0;j<N;j++){y[o+j]+=x[a+j]*w[j];nw[o+j]+=w[j]}prev=a}
 const n=Math.floor(x.length/rate),z=new Float32Array(n);for(let i=0;i<n;i++)z[i]=nw[i]>1e-3?y[i]/nw[i]:0;return z}
API.stretch=stretch;
let SRCS=[];
API.stop=()=>{for(const s of SRCS){try{s.stop()}catch(e){}}SRCS=[]};
/* play one sentence's clips back to back; gap between pieces of one sentence is tiny */
async function playSeq(ids,rate,isCur){const bs=[];for(const id of ids){const b=await clip(id);if(!b)return false;bs.push(b)}if(!isCur())return true;
 const c=getAC();if(!c)return false;
 /* sound can't start until the iPad has had a tap: never queue audio that would burst out later */
 if(c.state!=='running'){try{await Promise.race([c.resume(),new Promise(r=>setTimeout(r,300))])}catch(e){}if(c.state!=='running')return false}let t=c.currentTime+0.03;const srcs=[];
 bs.forEach((x,i)=>{const s=c.createBufferSource();s.buffer=x.b;try{s.playbackRate.value=rate}catch(e){}s.connect(c.destination);
  const lead=i===0?0:0.012,dur=x.e-x.s+lead;s.start(t,Math.max(0,x.s-lead),dur);t+=dur/rate+(ids.length>1?0.04:0);srcs.push(s)});
 SRCS.push(...srcs);
 await new Promise(r=>{const end=srcs[srcs.length-1];let fin=false;const done=()=>{if(!fin){fin=true;r()}};end.onended=done;setTimeout(done,(t-c.currentTime)*1000+400)});return true}
/* speak text with recordings; resolves false if any sentence had no recording (that sentence goes to live speech) */
/* returns 'none' when it did nothing (no recordings on this device): the caller then uses the live voice for the whole line */
API.speak=async function(text,lang,isCur,live){if(!IDX)await API.load();if(!IDX)return 'none';const kid=root.KIDNAME;
 const P=plan(text,lang,IDX,kid);if(!P)return 'none';let all=true;
 const rate=1;/* never change playback rate: it changes pitch. Pace is set when the audio is made. */
 for(let i=0;i<P.length;i++){if(!isCur())return true;const x=P[i];
  let ok=false;if(x.c)ok=await playSeq(x.c,rate,isCur);
  if(!ok){all=false;API.misses.push(x.t);if(API.misses.length>200)API.misses.shift();if(live&&isCur())await live(x.t)}
  if(i<P.length-1&&isCur())await new Promise(r=>setTimeout(r,API.PACE<0.999?300:180))}
 return all};
API.misses=[];API.played=0;
/* pace: core/pace.js PACE.RATE (the same pace as the live voice); 0.85 until it has loaded */
Object.defineProperty(API,'PACE',{get:()=>(root.PACE&&root.PACE.RATE>0&&root.PACE.RATE<=1)?root.PACE.RATE:0.85,configurable:true});
/* hook: say() hands plain text to sayOne(text,my); French goes to frSay(text). Both now try the recordings first. */
function install(){
 if(typeof sayOne==='function'&&!sayOne.__narr){const old=sayOne;
  const neo=function(text,my){if(typeof S!=='undefined'&&(!S.voice||!text))return old(text,my);
   const cur=()=>my===undefined||typeof SAYGEN==='undefined'||my===SAYGEN;
   return API.speak(text,'en',cur,t=>old(t,my)).then(r=>{if(r==='none')return old(text,my);API.played++;return undefined},()=>old(text,my))};
  neo.__narr=1;try{sayOne=neo}catch(e){}root.sayOne=neo}
 if(typeof frSay==='function'&&!frSay.__narr){const oldf=frSay;
  let FG=0;
  const neof=function(text){if(typeof S!=='undefined'&&(!S.voice||!text))return oldf(text);API.stop();const my=typeof SAYGEN!=='undefined'?SAYGEN:0,mf=++FG;
   return API.speak(text,'fr',()=>FG===mf&&(typeof SAYGEN==='undefined'||SAYGEN===my),t=>oldf(t)).then(r=>r==='none'?oldf(text):undefined,()=>oldf(text))};
  neof.__narr=1;try{frSay=neof}catch(e){}root.frSay=neof}
 if(typeof stopTalk==='function'&&!stopTalk.__narr){const olds=stopTalk;const neos=function(){API.stop();return olds.apply(this,arguments)};neos.__narr=1;try{stopTalk=neos}catch(e){}root.stopTalk=neos}
}
install();API.load();
/* every launch: check for an app update first (the browser's own check waits until the worker is idle, which a long voice
   download delays: progtest 8 Dec), then ask the offline worker to fetch any voice pack it does not have yet (a download
   cut short carries on) */
try{const sw=root.navigator&&navigator.serviceWorker;if(sw){const ask=()=>sw.controller&&sw.controller.postMessage('voiceFill');sw.ready.then(r=>{const u=r&&r.update?r.update():null;return u?u.catch(()=>{}):0}).then(ask).catch(()=>{});sw.addEventListener('controllerchange',ask);setInterval(()=>{if(!document.hidden)ask()},30000)}}catch(e){}
/* say() cancels by bumping SAYGEN; stop any recording still playing when a new line starts */
if(typeof say==='function'&&!say.__narr){const olds=say;const neo=function(){API.stop();return olds.apply(this,arguments)};neo.__narr=1;try{say=neo}catch(e){}root.say=neo}
})(typeof window!=='undefined'?window:globalThis);
