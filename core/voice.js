/* ---------- voice and sounds ---------- */
let TTS=null,AC=null,ukVoice=null;
const VRANK=[/sonia.*natural/i,/libby.*natural/i,/natural.*united kingdom/i,/(serena|kate|daniel|martha|arthur|stephanie).*premium/i,/(serena|kate|daniel|martha|arthur|stephanie).*enhanced/i,/serena/i,/kate/i,/martha/i,/stephanie/i,/daniel/i,/arthur/i,/hazel/i,/susan/i,/google uk english female/i,/george/i,/google uk english/i];
function pickVoice(){try{const vs=speechSynthesis.getVoices(),gb=vs.filter(v=>/en[-_]GB/i.test(v.lang));let best=null;for(const r of VRANK){best=gb.find(v=>r.test(v.name));if(best)break}const en=vs.filter(v=>/^en/i.test(v.lang)),fem=/(female|zira|aria|jenny|libby|sonia|hazel|susan|serena|kate|martha|stephanie|samantha|karen|moira|tessa|fiona|emma|ava|allison|natasha|clara)/i;ukVoice=best||gb.find(v=>fem.test(v.name))||gb[0]||en.find(v=>fem.test(v.name))||en[0]||null}catch(e){}}
const ukOK=()=>!!(ukVoice&&/en[-_]GB/i.test(ukVoice.lang));
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function webSay(text,res){if(!('speechSynthesis' in window))return res();try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=S.rate*(window.PACE?PACE.RATE:1);/* 14 Dec: slower for her (core/pace.js) */u.pitch=1.15;if(ukVoice)u.voice=ukVoice;u.onend=u.onerror=()=>res();speechSynthesis.speak(u)}catch(e){res()}}
let SAYGEN=0;
/* say(): phoneme markers (⟦k⟧, see core/phonics.js) play from real recordings, the rest goes to the voice, in order */
function say(text){const my=++SAYGEN;try{if(window.PHA)text=PHA.auto(text)}catch(e){}try{TTS&&TTS.stop()}catch(e){}try{'speechSynthesis' in window&&speechSynthesis.cancel()}catch(e){}try{window.PHA&&PHA.stop()}catch(e){}
 if(S.voice&&text&&window.PHA&&PHA.has(text))return (async()=>{let prevPh=false;for(const p of PHA.parts(text)){if(my!==SAYGEN)return;
  if(p.ph){for(const id of p.ph){if(my!==SAYGEN)return;await PHA.play(id)}await new Promise(r=>setTimeout(r,90));prevPh=true}
  else{const t=p.t.trim();
   /* sounding out (Little Wandle pace for a 4 year old, the parent 7 Dec "a little fast"): ~0.65 s between sounds, ~0.9 s before the whole word */
   if(!/[a-z0-9]/i.test(t)){if(t)await new Promise(r=>setTimeout(r,prevPh?(/[.:;!?…]/.test(t)?900:650):(t.includes('.')?320:200)));continue}
   prevPh=false;await sayOne(t,my)}}})();
 return sayOne(text,my)}
function sayOne(text,my){return new Promise(res=>{if(!S.voice||!text)return res();let fin=false;const done=()=>{if(!fin){fin=true;clearTimeout(g);res()}};const g=setTimeout(done,2500+text.length*95);
 const useClaude=TTS&&(S.engine==='claude'||(S.engine==='auto'&&!ukOK()));
 if(useClaude){TTS.speak(text,{voice:'airy',rate:S.rate*(window.PACE?PACE.RATE:1),language:'en'}).then(done,e=>{if(e&&e.code==='not_granted')TTS=null;if(my===SAYGEN&&e&&(e.code==='rate_limited'||e.code==='not_granted'))webSay(text,done);else done()})}
 else webSay(text,done)})}
function stopTalk(){try{window.PHA&&PHA.stop()}catch(e){}try{TTS&&TTS.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function tone(fs,d=.12,type='sine'){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+i*d);g.gain.exponentialRampToValueAtTime(.16,t0+i*d+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+i*d+d*1.8);o.connect(g).connect(AC.destination);o.start(t0+i*d);o.stop(t0+i*d+d*2)})}catch(e){}}
const chime=()=>tone([660,880,1320]),boop=()=>tone([330,262],.16,'triangle'),fanfare=()=>tone([523,659,784,1047,784,1047],.13);
const PRAISE=['Yes!','Brilliant!','Sparkly!','You did it!','Magic!','Super star!','Wonderful!','Hooray!'];
const praise=()=>PRAISE[rnd(0,PRAISE.length-1)];

