
/* Orchestra Castle: real instrument recordings, instrument families, high and low,
   plus a rhythm warm-up before every round (steady beat, ta and ti-ti, reading notes). Needs orchestra-sounds.js. */
(function(){
const K=LK,{rnd,pick,shuffle}=K;
const L={id:'orc',name:'Orchestra Castle',icon:'🎻',what:'Music and the orchestra',
 covers:'Music: KS1 listening, DfE Model Music Curriculum Y1/Y2 (pulse, rhythm, crotchets, quavers, minims, rests, pitch), orchestra families',
 STEPS:[{id:'o1',name:'Feel the beat',yr:'Year 1',y:1,skills:['beat','echo']},{id:'o2',name:'Meet the orchestra',yr:'Year 1',y:1,skills:['family','highlow']},
  {id:'o3',name:'Read the rhythm',yr:'Year 2',y:2,skills:['read','match']},{id:'o4',name:'Name that instrument',yr:'Year 2',y:2,skills:['name','updown','size']}]};
const RHY=['beat','echo','read','match'];
const NAMES={beat:'🥁 Steady beat',echo:'👂 Echo the rhythm',family:'🏰 Instrument families',highlow:'⬆️ High or low',read:'🎼 Read the rhythm',match:'🎵 Which rhythm?',name:'🎻 Name that instrument',updown:'📈 Up or down',size:'🐘 Big and low'};

/* ---------- instruments ---------- */
const FAM={strings:{n:'Strings',c:'#ff8cc6',e:'🎻'},woodwind:{n:'Woodwind',c:'#69db7c',e:'🌬️'},brass:{n:'Brass',c:'#ffd43b',e:'🎺'},percussion:{n:'Percussion',c:'#4dabf7',e:'🥁'}};
const BR='#b5793f',BRD='#7a4a22',GOLD='#ffc83d',GOLDD='#c98a12',SIL='#dfe5ec',SILD='#8a94a3',BLK='#2b2b3a',ST='stroke-linejoin="round" stroke-linecap="round"';
const body=(cx,cy,s,fill,dark)=>`<path d="M${cx} ${cy-46*s}c${-18*s} 0 ${-26*s} ${8*s} ${-24*s} ${20*s}c${2*s} ${10*s} ${-8*s} ${12*s} ${-8*s} ${20*s}s${6*s} ${8*s} ${2*s} ${16*s}c${-6*s} ${16*s} ${4*s} ${34*s} ${30*s} ${34*s}s${36*s} ${-18*s} ${30*s} ${-34*s}c${-4*s} ${-8*s} ${2*s} ${-16*s} ${2*s} ${-16*s}s${-10*s} ${-10*s} ${-8*s} ${-20*s}c${2*s} ${-12*s} ${-6*s} ${-20*s} ${-24*s} ${-20*s}z" fill="${fill}" stroke="${dark}" stroke-width="3" ${ST}/><path d="M${cx-9*s} ${cy-6*s}q${-4*s} ${8*s} 0 ${16*s}M${cx+9*s} ${cy-6*s}q${4*s} ${8*s} 0 ${16*s}" stroke="${dark}" stroke-width="2.5" fill="none"/>`;
const SVG={
 violin:`${body(60,62,.8,BR,BRD)}<rect x="57" y="4" width="6" height="26" fill="${BLK}"/><circle cx="60" cy="6" r="5" fill="${BRD}"/><path d="M60 26v60" stroke="#f3e6c8" stroke-width="1.2"/><path d="M18 100L104 30" stroke="#d9b98a" stroke-width="4" ${ST}/>`,
 cello:`${body(60,64,1,BR,BRD)}<rect x="56" y="0" width="8" height="20" fill="${BLK}"/><path d="M60 110v10" stroke="${SILD}" stroke-width="4"/><path d="M60 18v76" stroke="#f3e6c8" stroke-width="1.2"/>`,
 contrabass:`${body(60,66,1.12,'#8a5228','#5a3014')}<rect x="56" y="0" width="8" height="14" fill="${BLK}"/><path d="M60 116v6" stroke="${SILD}" stroke-width="5"/><path d="M60 12v90" stroke="#f3e6c8" stroke-width="1.2"/>`,
 orchestral_harp:`<path d="M30 112L30 20Q60 2 98 30L58 112Z" fill="none" stroke="${GOLD}" stroke-width="7" ${ST}/><path d="M30 20L30 112" stroke="${GOLDD}" stroke-width="9" ${ST}/>${[40,48,56,64,72,80,88].map((x,i)=>`<path d="M${x} ${18+i*1.5+(x-40)*.1}L${x} ${112-(x-30)*.6}" stroke="#fff7e0" stroke-width="1.5"/>`).join('')}`,
 flute:`<rect x="6" y="54" width="108" height="10" rx="5" fill="${SIL}" stroke="${SILD}" stroke-width="2"/>${[30,42,54,66,78,90].map(x=>`<circle cx="${x}" cy="59" r="3.5" fill="${SILD}"/>`).join('')}<ellipse cx="16" cy="56" rx="4" ry="2" fill="${BLK}"/>`,
 clarinet:`<path d="M56 8h8v86l10 18H46l10-18z" fill="${BLK}" stroke="#555" stroke-width="2" ${ST}/>${[28,40,52,64,76].map(y=>`<circle cx="60" cy="${y}" r="3" fill="${SIL}"/>`).join('')}<rect x="57" y="2" width="6" height="8" fill="#e8d8a8"/>`,
 oboe:`<path d="M57 10h6v88l5 12H52l5-12z" fill="#3a2418" stroke="#20140c" stroke-width="2" ${ST}/>${[30,42,54,66,78].map(y=>`<circle cx="60" cy="${y}" r="2.5" fill="${SIL}"/>`).join('')}<path d="M60 10V0" stroke="#e8d8a8" stroke-width="3"/>`,
 bassoon:`<rect x="50" y="10" width="14" height="104" rx="5" fill="#a0522d" stroke="#5a2a10" stroke-width="2"/><rect x="64" y="34" width="10" height="80" rx="4" fill="#a0522d" stroke="#5a2a10" stroke-width="2"/><path d="M52 40Q30 36 34 20" stroke="${SIL}" stroke-width="3" fill="none"/><rect x="50" y="6" width="14" height="6" fill="#e8d8a8"/>`,
 trumpet:`<path d="M10 56h70l26-16v40l-26-16H10z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2" ${ST}/><rect x="40" y="40" width="26" height="14" rx="4" fill="none" stroke="${GOLDD}" stroke-width="4"/>${[46,54,62].map(x=>`<rect x="${x-2}" y="32" width="4" height="12" fill="${GOLDD}"/>`).join('')}<rect x="4" y="54" width="8" height="8" fill="${SILD}"/>`,
 french_horn:`<circle cx="56" cy="62" r="34" fill="none" stroke="${GOLD}" stroke-width="8"/><circle cx="56" cy="62" r="20" fill="none" stroke="${GOLDD}" stroke-width="4"/><path d="M82 82Q100 98 112 92L106 112Q90 104 78 90z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2"/>`,
 trombone:`<path d="M14 40h80M14 56h80" stroke="${GOLD}" stroke-width="5" ${ST}/><path d="M94 40q12 0 12 8t-12 8" fill="none" stroke="${GOLD}" stroke-width="5"/><path d="M40 40h-26q-8 0-8 8v0q0 8 8 8" fill="none" stroke="${GOLDD}" stroke-width="4"/><path d="M60 56v20l-20 30h40l-20-30" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2" ${ST}/>`,
 tuba:`<path d="M44 112V40q0-10 10-10h18q10 0 10 10v72z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="3"/><path d="M38 30q25-30 50 0z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="3"/><circle cx="64" cy="76" r="16" fill="none" stroke="${GOLDD}" stroke-width="4"/>${[56,64,72].map(x=>`<rect x="${x-2}" y="48" width="4" height="12" fill="${GOLDD}"/>`).join('')}`,
 timpani:`<path d="M16 54h88l-10 40H26z" fill="#c8742e" stroke="#7a3f12" stroke-width="3" ${ST}/><ellipse cx="60" cy="54" rx="44" ry="10" fill="#fff3d6" stroke="#7a3f12" stroke-width="3"/><path d="M34 94l-6 20M86 94l6 20" stroke="${SILD}" stroke-width="4"/><path d="M76 20l-18 30" stroke="${BRD}" stroke-width="4"/><circle cx="57" cy="50" r="6" fill="#f3e6c8"/>`,
 xylophone:`${[0,1,2,3,4,5,6].map(i=>`<rect x="${12+i*14}" y="${30+i*4}" width="11" height="${70-i*8}" rx="3" fill="${['#ff5f7e','#ffa94d','#ffe066','#69db7c','#4dabf7','#b197fc','#ff8cc6'][i]}" stroke="#2a2160" stroke-width="1.5"/>`).join('')}<path d="M10 106l40-24M70 110l40-26" stroke="${BRD}" stroke-width="3"/><circle cx="50" cy="82" r="5" fill="#ffd6ec"/><circle cx="110" cy="84" r="5" fill="#ffd6ec"/>`,
 glockenspiel:`${[0,1,2,3,4,5,6].map(i=>`<rect x="${12+i*14}" y="${34+i*3}" width="11" height="${56-i*6}" rx="2" fill="${SIL}" stroke="${SILD}" stroke-width="1.5"/>`).join('')}<rect x="8" y="28" width="104" height="72" rx="6" fill="none" stroke="${BLK}" stroke-width="3"/><path d="M20 112l30-18" stroke="${BRD}" stroke-width="3"/><circle cx="50" cy="94" r="4" fill="#ff5fa2"/>`,
 tubular_bells:`<path d="M14 10h92" stroke="${BLK}" stroke-width="6"/>${[0,1,2,3,4,5].map(i=>`<rect x="${20+i*15}" y="14" width="9" height="${96-i*9}" rx="3" fill="${SIL}" stroke="${SILD}" stroke-width="1.5"/>`).join('')}<path d="M14 10v102M106 10v102" stroke="${BLK}" stroke-width="4"/>`};
const INST=[['violin','violin','strings'],['cello','cello','strings'],['contrabass','double bass','strings'],['orchestral_harp','harp','strings'],
 ['flute','flute','woodwind'],['clarinet','clarinet','woodwind'],['oboe','oboe','woodwind'],['bassoon','bassoon','woodwind'],
 ['trumpet','trumpet','brass'],['french_horn','French horn','brass'],['trombone','trombone','brass'],['tuba','tuba','brass'],
 ['timpani','timpani','percussion'],['xylophone','xylophone','percussion'],['glockenspiel','glockenspiel','percussion'],['tubular_bells','tubular bells','percussion']];
const IN=Object.fromEntries(INST.map(([k,n,f])=>[k,{k,n,f}]));
const pic=(k,big)=>`<svg viewBox="0 0 120 120" width="${big?150:96}" height="${big?150:96}">${SVG[k]}</svg>`;
const card=k=>`${pic(k)}<small>${IN[k].n}</small>`;
L.pic=pic;

/* ---------- sound ---------- */
const BUF={};let AC=null;
const ac=()=>{AC=AC||(H.audio?H.audio():new(window.AudioContext||window.webkitAudioContext)());if(AC.state==='suspended')AC.resume();return AC};
async function buf(k,i){const key=k+i;if(BUF[key])return BUF[key];const b64=window.ORCH_SOUNDS[k][i];const bin=atob(b64),arr=new Uint8Array(bin.length);for(let j=0;j<bin.length;j++)arr[j]=bin.charCodeAt(j);
 BUF[key]=await new Promise((res,rej)=>ac().decodeAudioData(arr.buffer,res,rej));return BUF[key]}
/* play semitones (relative to the instrument's lower sample) at beat times */
async function playNotes(k,notes,beat=.5,startIn=.15){const a=ac();const b0=await buf(k,0),b1=await buf(k,1);const t0=a.currentTime+startIn;
 notes.forEach((st,i)=>{const use1=st>=4,b=use1?b1:b0,base=use1?7:0;const s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.playbackRate.value=Math.pow(2,(st-base)/12);
  const t=t0+i*beat,len=k==='timpani'||k==='xylophone'||k==='glockenspiel'||k==='tubular_bells'||k==='orchestral_harp'?1.6:beat*1.05;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(.9,t+.02);g.gain.setValueAtTime(.9,t+len*.8);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(g).connect(a.destination);s.start(t);s.stop(t+len+.05)});
 return t0+notes.length*beat+.4}
const tick=(t,hi)=>{const a=ac(),o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=hi?1320:880;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.08);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.1)};
const drum=(t)=>{const a=ac(),o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(60,t+.15);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.8,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.3)};
const waitUntil=t=>new Promise(r=>{const ms=Math.max(0,(t-ac().currentTime)*1000);setTimeout(r,ms)});
const TUNES=[[0,2,4,5,7,5,4,2,0],[0,4,7,4,0],[7,5,4,2,0],[0,0,7,7,9,9,7]];

/* ---------- rhythm notation ---------- */
const C='#fff7e0';
const NOTE={ta:{beats:1,on:[0],svg:`<svg width="54" height="96" viewBox="0 0 54 96"><ellipse cx="20" cy="78" rx="16" ry="12" transform="rotate(-20 20 78)" fill="${C}"/><rect x="32" y="8" width="5" height="70" fill="${C}"/></svg>`,say:'ta'},
 titi:{beats:1,on:[0,.5],svg:`<svg width="88" height="96" viewBox="0 0 88 96"><ellipse cx="18" cy="78" rx="14" ry="11" transform="rotate(-20 18 78)" fill="${C}"/><ellipse cx="62" cy="78" rx="14" ry="11" transform="rotate(-20 62 78)" fill="${C}"/><rect x="28" y="12" width="5" height="66" fill="${C}"/><rect x="72" y="12" width="5" height="66" fill="${C}"/><rect x="28" y="10" width="49" height="10" fill="${C}"/></svg>`,say:'ti-ti'},
 rest:{beats:1,on:[],svg:`<svg width="54" height="96" viewBox="0 0 54 96"><path d="M20 10l14 18-10 12 14 18c-12-4-20 2-10 16-14-8-12-22 2-20L18 36l10-10z" fill="${C}"/></svg>`,say:'rest'},
 taa:{beats:2,on:[0],svg:`<svg width="120" height="96" viewBox="0 0 120 96"><ellipse cx="20" cy="78" rx="16" ry="12" transform="rotate(-20 20 78)" fill="none" stroke="${C}" stroke-width="5"/><rect x="33" y="8" width="5" height="68" fill="${C}"/><path d="M58 60h50" stroke="${C}" stroke-dasharray="4 8" stroke-width="3" opacity=".5"/></svg>`,say:'ta-a'}};
function pattern(level){/* 4 beats */const out=[];let b=0;const pool=level>=2?['ta','ta','titi','titi','rest','taa']:['ta','ta','titi'];
 while(b<4){let n=pick(pool);if(NOTE[n].beats+b>4)n='ta';if(b===0&&n==='rest')n='ta';out.push(n);b+=NOTE[n].beats}
 if(out.every(n=>n==='ta'))out[rnd(1,out.length-1)]='titi';return out}
const onsets=(pat,beat)=>{let b=0;const o=[];pat.forEach(n=>{NOTE[n].on.forEach(x=>o.push((b+x)*beat));b+=NOTE[n].beats});return o};
const patHTML=(pat,cls)=>`<div class="oc-rhy ${cls||''}">${pat.map((n,i)=>`<div class="oc-beat ${n==='taa'?'w2':''}" data-i="${i}">${NOTE[n].svg}<b>${NOTE[n].say}</b></div>`).join('')}</div>`;
const sayPat=pat=>pat.map(n=>NOTE[n].say).join(', ');

/* the tap-along engine: plays a count-in, then listens to her taps on the drum.
   Judged on the gaps between taps (so screen and speaker delay don't matter): every note must be within 0.17s. */
function tapRound(box,{pat,beat,play,label,tol},answer){
 tol=tol||.22;
 box.innerHTML=`<div class="oc-tapw">${patHTML(pat,'guide')}<div class="oc-tap"><button class="oc-drum" id="ocD">🥁 ${label||'TAP!'}</button><div class="oc-count" id="ocC"></div><button class="lk-pill" id="ocGo">▶️ Ready? Go!</button></div></div>`;
 const want=onsets(pat,beat);let tries=0,first=true,taps=[],live=false;window.__rhythm={want,beat,tol};
 const D=K.$('#ocD'),Cn=K.$('#ocC');
 /* which card each sound belongs to, so the card lights up exactly when its note should sound */
 const cardOf=[];pat.forEach((n,i)=>NOTE[n].on.forEach(()=>cardOf.push(i)));
 const cards=[...box.querySelectorAll('.oc-rhy.guide .oc-beat')];
 /* audit 5 Dec: only the CURRENT note is lit (they used to pile up), and a second quick note on the same card pulses */
 const nb=pat.reduce((s,n)=>s+NOTE[n].beats,0);
 const light=(t0,cls)=>{const a=ac();want.forEach((w,j)=>{const c=cards[cardOf[j]];if(!c)return;setTimeout(()=>{cards.forEach(x=>x.classList.remove('lit','now'));void c.offsetWidth;c.classList.add(cls);try{c.animate([{transform:'scale(1.22)'},{transform:'scale(1.08)'}],180)}catch(e){}},Math.max(0,(t0+w-a.currentTime)*1000))})};
 const clear=()=>cards.forEach(c=>c.classList.remove('lit','now'));
 const hit=e=>{e&&e.preventDefault();if(!live)return;const now=performance.now()/1000;if(taps.length&&now-taps[taps.length-1]<.12)return;/* a bounce, not a second tap */taps.push(now);drum(ac().currentTime);D.classList.remove('hit');void D.offsetWidth;D.classList.add('hit')};
 D.addEventListener('pointerdown',hit);window.__tapDrum=()=>hit();
 const gone=()=>!D.isConnected;const go=async()=>{if(gone())return;window.__tapStart=0;K.$('#ocGo').style.visibility='hidden';const a=ac();
  clear();if(play){/* she hears it first, and sees each note light up */const t0=a.currentTime+.3;want.forEach(w=>drum(t0+w));light(t0,'lit');await waitUntil(t0+nb*beat+.3);clear();if(gone())return}
  const t0=a.currentTime+.2;for(let i=0;i<4;i++){tick(t0+i*beat,i===0)}
  for(let i=0;i<4;i++){setTimeout(()=>{Cn.textContent=['1','2','3','4'][i]},(t0-a.currentTime+i*beat)*1000)}
  await waitUntil(t0+4*beat-.25);if(gone())return;taps=[];live=true;Cn.textContent='Now!';window.__tapStart=performance.now()/1000+.25;
  const start=t0+4*beat;for(let i=0;i<nb;i++)tick(start+i*beat,false);light(start,'now');/* her turn: a marker on the note to tap now; only as many ticks as the pattern has beats (a 4th tick on the 3-note level made her fail) */
  await waitUntil(start+Math.min(want[want.length-1]+.35+tol,nb*beat-.15));live=false;Cn.textContent='';clear();if(gone())return;
  const ok=judge(taps,want,tol);tries++;
  if(ok){H.right();answer(first);return}
  first=false;H.wrong();
  if(tries>=2){await H.say('Listen to how it goes.');const t1=ac().currentTime+.2;want.forEach(w=>drum(t1+w));light(t1,'lit');await waitUntil(t1+nb*beat+.3);if(gone())return;answer(false);return}
  await H.say(taps.length?'Nearly! Let\'s try that again.':'Tap the drum on each note. Let\'s try again!');if(gone())return;K.$('#ocGo').style.visibility='visible'};
 K.$('#ocGo').onclick=go;window.__rhythmGo=go}
function judge(taps,want,tol=.22){if(taps.length!==want.length)return false;for(let i=1;i<want.length;i++)if(Math.abs((taps[i]-taps[i-1])-(want[i]-want[i-1]))>tol)return false;return true}
/* difficulty ramps with what she has got right in this skill lately: 0 = gentle start, 1 = middle, 2 = full */
const rLvl=id=>{const s=K.sk(L.id,id);if(s.done)return 2;const r=s.h.reduce((a,b)=>a+b,0);return r<3?0:r<6?1:2};
const SET=[{beat:1.0,tol:.35,n:3},{beat:.85,tol:.28,n:4},{beat:.75,tol:.22,n:4}];

/* ---------- generators ---------- */
const G={};const BEAT=.85;
G.beat=()=>{const c=SET[rLvl('beat')],p=Array(c.n).fill('ta');return{key:'beat'+c.n,rep:true,say:`Feel the beat! Listen to the count. Then tap the drum when each note lights up: ${['one','two','three','four'].slice(0,c.n).join(', ')}.`,html:'<div class="oc-ear">🥁✨</div>',mount:(box,ans)=>tapRound(box,{pat:p,beat:c.beat,tol:c.tol},ans),why:'Keep it steady, like a ticking clock.'}};
G.echo=()=>{const lv=rLvl('echo'),c=SET[lv],p=lv===0?pick([['ta','ta','titi'],['ta','titi','ta'],['titi','ta','ta'],['titi','titi','ta'],['ta','titi','titi'],['titi','ta','titi']]):pattern(1);return{key:'echo'+p.join(),say:`Listen and watch, then copy it on the drum: ${sayPat(p)}.`,html:'<div class="oc-ear">👂🥁</div>',mount:(box,ans)=>tapRound(box,{pat:p,beat:c.beat,tol:c.tol,play:true},ans),why:rhyWhy(p,'went')}};
/* audit 7 Dec 2026 (hlog p10): say what each note means before the pattern. The pattern stays last: fix-arts-music-writing-1 reads it from "went/goes ... ." */
const RHW={ta:'Ta is one tap.',titi:'Ti-ti is two quick taps.',taa:'Hold ta-a for two beats: it is one long note.',rest:'A rest is a quiet beat with no tap.'};
const rhyWhy=(p,v)=>{const ks=['ta','titi','taa','rest'].filter(k=>p.includes(k)).map(k=>RHW[k]);return `${ks.length?ks.join(' ')+' ':''}It ${v} ${sayPat(p)}.`};
G.read=()=>{const c=SET[Math.max(1,rLvl('read'))],p=pattern(2);return{key:'read'+p.join(),say:'Read the notes and play them on the drum. Ta is one beat. Ti-ti is two quick notes. Ta-a is long. And the squiggle means rest, so stay quiet. Each note lights up when it is time.',html:'<div class="oc-ear">🎼🥁</div>',mount:(box,ans)=>tapRound(box,{pat:p,beat:c.beat,tol:c.tol},ans),why:rhyWhy(p,'goes')}};
G.match=()=>{const p=pattern(2);const others=[];let guard=0;const snd=x=>onsets(x,1).join();while(others.length<2&&guard++<80){const q=pattern(2);if(snd(q)!==snd(p)&&!others.some(o=>snd(o)===snd(q)))others.push(q)}/* audit: no two options that SOUND the same (ta-a vs ta, rest) */
 const o=shuffle([p,...others]);return{key:'match'+p.join(),say:'Listen to the rhythm. Which notes match it?',html:'<button class="lk-pill" id="ocHear">🔊 Play it again</button>',mount:(box,answer)=>{
  const play=()=>{const a=ac(),t0=a.currentTime+.2;onsets(p,BEAT).forEach(w=>drum(t0+w))};
  K.ask(box,{opts:o.map(x=>patHTML(x,'sm')),ans:o.indexOf(p),why:rhyWhy(p,'went')},answer);setTimeout(play,900);const hb=K.$('#ocHear');if(hb)hb.onclick=play},why:rhyWhy(p,'went')}};
G.family=()=>{const i=pick(INST);const o=shuffle(Object.keys(FAM));return{say:i[0]==='tubular_bells'?'These are the tubular bells. Which family do they belong to?':i[0]==='timpani'?'This is a timpani drum. Which family does it belong to?':`This is the ${i[1]}. Which family does it belong to?`,html:`<div style="display:flex;justify-content:center">${pic(i[0],true)}</div>`,
 opts:o.map(f=>`<span style="font-size:52px">${FAM[f].e}</span><small>${FAM[f].n}</small>`),ans:o.indexOf(i[2]),why:i[0]==='orchestral_harp'?'You pluck its strings with your fingers, so it is in the strings family.':i[0]==='flute'?'You blow across a hole to play it, so it is woodwind, even though it is shiny metal.':{strings:'You play its strings with a bow, or pluck them, so it is in the strings family.',woodwind:'You blow through a reed to play it, so it is a woodwind instrument.',brass:'You buzz your lips into its metal mouthpiece, so it is a brass instrument.',percussion:i[0]==='tubular_bells'?'You hit them to play them, so they are percussion.':'You hit it to play it, so it is percussion.'}[i[2]],
 hear:o.map(f=>FAM[f].n)}};
G.highlow=()=>{const k=pick(['orchestral_harp','xylophone','flute','violin','trumpet']);const up=Math.random()<.5;const a=up?0:12,b=up?12:0;
 return{key:'hl'+k+up,say:'Listen to two notes. Is the second note higher or lower?',html:'<div class="oc-ear">👂</div><button class="lk-pill" id="ocHear">🔊 Play them again</button>',mount:(box,answer)=>{const play=()=>playNotes(k,[a,b],.9);
  K.ask(box,{opts:['<span style="font-size:60px">⬆️</span><small>Higher</small>','<span style="font-size:60px">⬇️</span><small>Lower</small>'],ans:up?0:1,why:`It went ${up?'up, so it was higher':'down, so it was lower'}.`},answer);setTimeout(play,700);K.$('#ocHear').onclick=play},why:''}};
G.name=()=>{const i=pick(INST);const others=shuffle(INST.filter(x=>x[2]!==i[2])).slice(0,3);const o=shuffle([i,...others]);return{key:'nm'+i[0],say:'Listen! Which instrument is playing this tune?',html:'<button class="lk-pill" id="ocHear">🔊 Play it again</button>',mount:(box,answer)=>{
  const t=i[0]==='timpani'?[0,7,0,7,0]:pick(TUNES);const play=()=>playNotes(i[0],t,.42);K.ask(box,{opts:o.map(x=>card(x[0])),ans:o.indexOf(i),why:nmWhy(i)},answer);setTimeout(play,900);K.$('#ocHear').onclick=play},why:nmWhy(i)}};
/* audit 7 Dec 2026 (hlog p10): say what the sound is like, not just "That was the tuba." Keep "That was the X." first: fix-arts-music-writing-1 reads the name from it. */
const NMS={violin:'It sounds high, smooth and singing.',cello:'It sounds deep, warm and singing.',contrabass:'It sounds very low and rumbling.',orchestral_harp:'Its plucked notes are gentle, and they ring like ripples.',flute:'It sounds high, soft and breathy.',clarinet:'It sounds smooth and warm.',oboe:'It sounds high and reedy, a little like a duck.',bassoon:'It sounds low, reedy and a little grumbly.',trumpet:'It sounds high, bright and bold.',french_horn:'It sounds warm, round and mellow.',trombone:'It sounds low and bold.',tuba:'It sounds very low and deep: oom-pah.',timpani:'Timpani are big drums that make booming notes.',xylophone:'It makes hard, woody plinks that stop quickly.',glockenspiel:'It makes tinkly, bell-like pings.',tubular_bells:'They make big ringing sounds, like church bells.'};
const nmWhy=i=>`That was the ${i[1]}.${NMS[i[0]]?' '+NMS[i[0]]:''} ${/tubular|timpani/.test(i[0])?'They are':'It is'} in the ${FAM[i[2]].n.toLowerCase()} family.`;
G.updown=()=>{const k=pick(['orchestral_harp','xylophone','flute','violin','clarinet']);const kind=pick(['up','down','same']);const n={up:[0,2,4,5,7],down:[7,5,4,2,0],same:[4,4,4,4,4]}[kind];
 return{key:'ud'+k+kind,say:'Listen to the tune. Does it go up, go down, or stay the same?',html:'<button class="lk-pill" id="ocHear">🔊 Play it again</button>',mount:(box,answer)=>{const play=()=>playNotes(k,n,.45);
  K.ask(box,{opts:['<span style="font-size:56px">📈</span><small>Up</small>','<span style="font-size:56px">📉</span><small>Down</small>','<span style="font-size:56px">➡️</span><small>Same</small>'],ans:['up','down','same'].indexOf(kind),why:`It ${kind==='same'?'stayed on the same note':'went '+kind}.`},answer);setTimeout(play,800);K.$('#ocHear').onclick=play},why:''}};
const SIZE=[['strings','contrabass','violin'],['woodwind','bassoon','flute'],['brass','tuba','trumpet']];
G.size=()=>{const[f,low,high]=pick(SIZE);const lowQ=Math.random()<.5;const a=lowQ?low:high;const fam=INST.filter(x=>x[2]===f).map(x=>x[0]);const o=shuffle(fam.filter(x=>x!==a&&x!==(lowQ?high:low)&&x!=='orchestral_harp').slice(0,1).concat([a,lowQ?high:low]));
 return{key:'sz'+f+lowQ,say:`In the ${FAM[f].n.toLowerCase()} family, which one plays the ${lowQ?'lowest':'highest'} notes?`,html:'',opts:o.map(card),ans:o.indexOf(a),why:lowQ?`The ${IN[a].n} is the biggest, so it plays the lowest notes. Big instruments play low.`:a==='flute'?'The flute plays the highest notes in the woodwind family. Careful: it is not much smaller than the clarinet or the oboe, but its sound is the highest.':`The ${IN[a].n} is the smallest, so it plays the highest notes.`,
 mount:null}};

/* ---------- screens ---------- */
const css=`.oc-rhy{display:flex;gap:12px;justify-content:center}.oc-beat{width:110px;height:150px;border-radius:18px;background:#2a2f86;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}.oc-beat.w2{width:232px}.oc-beat b{font:800 22px 'Baloo 2',sans-serif;color:#ffe48a}
.oc-rhy.sm{gap:6px;transform:scale(.62);margin:-26px -60px}.lk-opt .oc-rhy.sm .oc-beat{background:#262a7a}
.oc-tap{display:flex;align-items:center;gap:30px}.oc-drum{width:200px;height:200px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#ff9cc6,#ff5fa2 60%,#b8326f);border:8px solid #ffe48a;font:800 34px 'Baloo 2',sans-serif;color:#fff;box-shadow:0 0 40px rgba(255,95,162,.6);touch-action:none}
.oc-drum.hit{animation:ochit .18s}.oc-tapw{display:flex;flex-direction:column;align-items:center;gap:18px}.oc-rhy.guide .oc-beat{transition:background .1s,transform .1s;outline:4px solid transparent}.oc-rhy.guide .oc-beat.lit{background:#5a63e0;transform:scale(1.08)}.oc-rhy.guide .oc-beat.now{background:#ffd23f;transform:scale(1.12);outline-color:#fff}.oc-rhy.guide .oc-beat.now b{color:#3a2a00}@keyframes ochit{50%{transform:scale(.92)}}
.oc-count{font:800 64px 'Baloo 2',sans-serif;color:#ffe48a;min-width:150px;text-align:center}
.oc-ear{font-size:90px;text-align:center}
.oc-fams{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:min(980px,100%);margin:10px 0 16px}.oc-fam{border-radius:22px;border:3px solid #3d4299;background:rgba(31,35,102,.9);padding:10px;text-align:center}.oc-fam h4{margin:0 0 4px;font:800 22px 'Baloo 2';}.oc-fam .row{display:flex;justify-content:center;gap:2px;flex-wrap:wrap}
.oc-fam button{background:none;border:none;padding:0;cursor:pointer}
.oc-credit{font-size:13px;color:#8f8dc8;margin-top:18px;text-align:center}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const cfg=app=>({G,chip:id=>NAMES[id],back:()=>L.open(app),endTitle:'Bravo!',endIcon:'🎻',praise:['Bravo!','Beautiful!','Encore!','Wonderful music!']});
function startRound(app,si){const step=L.STEPS[si];const warm=pickWarm(si);const plan=[{id:warm,check:K.checkDue(L.id,warm)},...K.plan(L.id,step.skills.filter(x=>x!==warm||step.skills.length===1),4)];
 K.round(app,L,si,cfg(app),plan)}
/* the daily rhythm warm-up: one rhythm question before every round, from the hardest rhythm skill she has reached */
function pickWarm(si){const open=RHY.filter(id=>{const s=L.STEPS.findIndex(st=>st.skills.includes(id));return K.stepOpen(L,s)||s<=si});
 const due=open.find(id=>K.checkDue(L.id,id));if(due)return due;const todo=open.filter(id=>!K.sk(L.id,id).done);return todo.length?todo[todo.length-1]:pick(open)}
L.open=app=>{const ci=K.curStep(L);
 app.innerHTML=`<div class="lk"><h2>🏰 Orchestra Castle</h2><p class="lede">Every visit starts with a rhythm warm-up. Then meet the orchestra!</p>
 <div style="margin-bottom:10px"><button class="lk-big" id="ocGo2">🥁 Warm up and play</button></div>
 <div class="oc-fams">${Object.entries(FAM).map(([f,F])=>`<div class="oc-fam"><h4 style="color:${F.c}">${F.e} ${F.n}</h4><div class="row">${INST.filter(x=>x[2]===f).map(x=>`<button data-k="${x[0]}" aria-label="${x[1]}">${pic(x[0])}</button>`).join('')}</div></div>`).join('')}</div>
 ${K.stepCards(L,id=>NAMES[id])}<div class="oc-credit">Instrument sounds: FluidR3 GM soundfont by Frank Wen, CC BY 3.0.</div></div>`;
 K.$('#ocGo2').onclick=()=>startRound(app,ci);
 K.$$('.oc-fam button',app).forEach(b=>b.onclick=()=>{const k=b.dataset.k;H.say(`The ${IN[k].n}.`).then(()=>playNotes(k,k==='timpani'?[0,7,0]:[0,2,4,5,7],.4))});
 K.$$('.lk-step',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(!K.stepOpen(L,i)){H.say('Finish the one before first!');return}startRound(app,i)});
 H.say('Welcome to Orchestra Castle! Tap an instrument to hear it, or press the big button to warm up.')};
L.G=G;L.row='mus';L.SKN=id=>NAMES[id].replace(/^\S+ /,'');L.playNotes=playNotes;
L.demo=(app,id)=>K.round(app,L,0,cfg(app),[{id,check:false}]);
K.register(L);K.feed(L);
})();

