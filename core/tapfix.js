/* ---------- taps that iOS swallows (29 Dec 2026, from her play log) ----------
   On her iPad the finger went down and came up on an answer (moved 12 px or less), but no click came: the first one or two
   taps on the right answer did nothing (5 of 39 answer bubbles, 4 of 28 reading pictures), and the Yay! button needed
   four taps. In Chromium every tap clicks, so this is iOS deciding the tap was something else (a double tap, a hover,
   a drag). Two rules:
   1. A tap that went down and came up on the same control, with no click anywhere within 400 ms, clicks that control.
      A native click that still arrives late on that control is then dropped, so nothing ever acts twice.
   2. A touch that starts in the first 350 ms after a celebration closed is the rest of a burst of taps meant for
      Yay!: its click is dropped (she tapped Yay! four times and the fifth tap landed on a locked map tile behind it).
      1 Jan 2027: only after a celebration. Dropping taps after every screen change also dropped quick, wanted taps
      (menu to land to level in under 350 ms): the full suite's touch tests caught it.
   Every rescue and every dropped tap is announced (event 'tapfix') so the play log records it. */
(function(root){
const CTRL='button,[role="button"],a[href],.tile,.wd';
/* controls with their own touch handling: the hold-for-grown-ups button, the speaker badges, drawing and writing surfaces */
const SKIP='#gu,.lit-say,canvas,[data-ownclick]';
const WAIT=400,GHOST=350,MOVE=20,HOLD=1500;
let D=null,lastClick=0,changed=-1e9,ovClosed=-1e9,synth=false;const late=new Map();
const tell=(kind,el)=>{try{root.__tapfix=root.__tapfix||{};root.__tapfix[kind]=(root.__tapfix[kind]||0)+1;
 document.dispatchEvent(new CustomEvent('tapfix',{detail:{kind,el}}))}catch(e){}};
const now=()=>Date.now();
addEventListener('pointerdown',e=>{D=null;if(e.pointerType==='mouse'||!e.isPrimary)return;const t=e.target,c=t&&t.closest&&t.closest(CTRL);
 if(now()-ovClosed<GHOST){D={ghost:1,t:now(),el:t};return}
 if(!c||c.closest(SKIP))return;D={c,x:e.clientX,y:e.clientY,t:now(),pid:e.pointerId}},true);
addEventListener('pointercancel',()=>{D=null},true);
/* a handler that cancels the touch on purpose (e.g. a two-finger touch on a writing page) means no click was wanted */
addEventListener('touchend',e=>{if(e.defaultPrevented&&D)D.prevented=1},false);
addEventListener('pointerup',e=>{const d=D;if(!d||d.ghost)return;if(e.pointerId!==d.pid){D=null;return}
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>MOVE||now()-d.t>HOLD){D=null;return}
 const top=document.elementFromPoint(e.clientX,e.clientY);if(!top||!(top===d.c||d.c.contains(top))){D=null;return}
 const c=d.c,up=now();
 setTimeout(()=>{if(D===d)D=null;if(d.prevented||lastClick>=up-30)return;
  if(!c.isConnected||c.disabled||!c.getClientRects().length||getComputedStyle(c).pointerEvents==='none')return;
  if(now()-changed<WAIT+50&&changed>up)return;/* the screen changed after the tap: something did react */
  late.set(c,now()+900);synth=true;try{c.click()}finally{synth=false}tell('rescued',c)},WAIT)},true);
addEventListener('click',e=>{if(synth)return;const t=e.target;
 if(e.isTrusted&&D&&D.ghost){D=null;e.preventDefault();e.stopImmediatePropagation();tell('ghost',t);return}
 for(const[c,until]of late){if(until<now()){late.delete(c);continue}
  if(e.isTrusted&&(c===t||c.contains(t))){late.delete(c);e.preventDefault();e.stopImmediatePropagation();tell('late',c);return}}
 lastClick=now()},true);
/* the screen changes: go() sets body[data-v]; a celebration or other overlay opens or closes */
try{const mo=new MutationObserver(ms=>{changed=now();for(const m of ms)if(m.target.id==='ov'&&m.target.hidden)ovClosed=now()});mo.observe(document.body,{attributes:true,attributeFilter:['data-v']});
 const ov=document.getElementById('ov');if(ov)mo.observe(ov,{attributes:true,attributeFilter:['hidden']})}catch(e){}
root.TAPFIX={CTRL,SKIP,WAIT,GHOST};
})(window);
