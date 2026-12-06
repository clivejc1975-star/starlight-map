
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
