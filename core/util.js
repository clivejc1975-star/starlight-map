
const $=s=>document.querySelector(s), app=$('#app'), ov=$('#ov');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const spr=(id,c='sp')=>`<svg class="${c}" viewBox="0 0 100 100" aria-hidden="true"><use href="#s-${id}"/></svg>`;
const ico=id=>`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const range=n=>Array.from({length:n},(_,i)=>i);

const FINE=(()=>{try{return matchMedia('(hover: hover) and (pointer: fine)').matches}catch(e){return true}})();
{const unlock=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}try{if('speechSynthesis' in window&&!speechSynthesis.speaking){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch(e){}window.removeEventListener('pointerdown',unlock,true)};window.addEventListener('pointerdown',unlock,true)}
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault()));

/* ---------- ONE PASSING RULE FOR EVERY LAND (29 Dec 2026) ----------
   A parent: "you have to select the same tile 2, 3, 4 times to complete, that is wrong. One tile, one set, complete." Her play log
   agreed: a maths step needed 10 answers but a set asks 6, so a perfect set never finished anything; a 17-word reading stage needed 34.
   RULE: one finished set ALWAYS completes the tile, in every land. The set fits itself to her: it ends as soon as the tile is proved and
   gets a few more questions when she is close. If it still is not proved, the tile completes and is marked to come back (ladders ref,
   islands a check due now, reading and tables the missed items): it is asked inside later tiles until right. She never replays a tile.
   A tile is proved by a RUN of right-first-time answers, or by the same run with ONE slip in run+2 answers. The last answer must be right.
     ladders (adding, Rainbow Fair, Bee Garden...): run 5   island and Academy skills: run 4, 3 or 2 by how many skills share the tile (K.need), then 3 more later
     reading: 8 different words; tricky words 12, met over later sets (each is learned on its own)
   Competency only: no age, no date. h is a list of 1 (right first time) and 0, newest last. */
const PROVE={LAD:5,ISL:4,READ:8,TRICKY:12,
 ok:(h,run)=>{const n=h.length;if(!n||!h[n-1])return false;const z=k=>h.slice(-k).filter(x=>!x).length;return n>=run&&z(run)===0||n>=run+2&&z(run+2)<=1},
 /* how many more right answers in a row finish it */
 left:(h,run)=>{const t=h.slice();let n=0;while(!PROVE.ok(t,run)&&n<run){t.push(1);n++}return n},
 /* for progress bars: any right answer shows, never full before it is passed */
 frac:(h,run)=>Math.min(.95,Math.max(h.some(x=>x)?.08:0,1-PROVE.left(h,run)/run))};
