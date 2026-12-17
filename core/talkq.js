/* ---------- talk queue (16 Dec 2026, from her first logged iPad session: 161 of 266 spoken lines were cut off) ----------
   Before this, every say() cancelled whatever was playing. In the writing land the key repeat ("B") was cut by the next
   round's line, praise ("Brilliant!", 70 ms) by the next instruction, the celebration line by the next letter, and the
   instruction by the praise for the stroke she had just finished.
   Now no line ever cuts another. A new line waits until the one playing has finished, then plays (first in, first out).
   Only stopTalk() cuts: it runs when she leaves the screen (go()) or a control deliberately restarts speech.
   What may be dropped: ONLY praise ("Yes!", "Brilliant!", ...) that is still waiting when another line queues behind it
   (she gets the chime and the sparkle at once anyway). A question, instruction, key word, hint or read-out is never
   dropped. The same line already waiting is not queued twice (a replay tapped five times plays once).
   say() and frSay() share the one queue, so English and French never talk over each other.
   Loaded last (after core/literacy.js, core/pace.js and every land), so every layer's say() runs inside it. */
(function(root){
const PRAISE_RE=/^\s*(?:yes|yay|brilliant|sparkly|you did it|magic|super(?: [a-z{}]+)?|wonderful|hooray|lovely|well done|great|amazing|fantastic|fabulous|excellent|perfect|correct|good job|good|nice one|bravo|oui|super|génial|très bien|bien|parfait|bye|bye bye|see you soon|à bientôt|au revoir)\s*$/i;
/* praise is one or more cheer words (and a goodbye), nothing that asks or tells her anything */
const isPraise=t=>{t=String(t==null?'':t).replace(/⟦[^⟧]*⟧/g,'').trim();if(!t||t.length>32)return false;const seg=t.split(/[!.,]+/).map(x=>x.trim()).filter(Boolean);return seg.length>0&&seg.every(x=>PRAISE_RE.test(x))};
let Q=[],cur=null,gen=0;
const log=root.__talkLog=[];  /* tests read this: {t, ev:'start'|'end'|'drop' (praise gave way)|'clear' (stopTalk)|'card' (behind an open lesson card)|'stop', tx} */
const note=(ev,tx)=>{log.push({t:Date.now(),ev,tx:String(tx==null?'':tx).slice(0,120)});if(log.length>400)log.shift()};
function pump(){if(cur||!Q.length)return;const it=Q.shift();const g=gen;cur=it;note('start',it.text);
 let fin=false;const done=()=>{if(fin)return;fin=true;clearTimeout(guard);if(g!==gen)return;note('end',it.text);cur=null;it.res();pump()};
 /* a line that never reports its end must not hold the queue forever */
 const guard=setTimeout(done,Math.max(6000,String(it.text||'').length*180+3000));
 let p;try{p=it.fn.apply(it.self,it.args)}catch(e){p=null}Promise.resolve(p).then(done,done)}
function enqueue(fn,self,args){const text=args[0];
 if(!text||(typeof S!=='undefined'&&S&&S.voice===false))return Promise.resolve(fn.apply(self,args));
 /* a lesson or walk-through card is open: only the card's own lines (teach.js marks them) are spoken. A line from the screen
    behind it (the question's key repeat, its card read-out) would talk over the lesson; every way a card closes says the
    question again, so nothing is lost. */
 if(root.__tch&&!root.__tchOwn){note('card',text);return Promise.resolve()}
 /* the same line already playing or waiting: no second copy */
 const same=Q.find(x=>x.fn===fn&&x.text===text);if(same)return same.p;
 /* waiting praise gives way to the line behind it */
 Q=Q.filter(x=>{if(isPraise(x.text)){note('drop',x.text);x.res();return false}return true});
 let res;const p=new Promise(r=>res=r);Q.push({fn,self,args,text,res,p});pump();return p}
function stopAll(){gen++;for(const x of Q){note('clear',x.text);x.res()}Q=[];if(cur){note('stop',cur.text);const c=cur;cur=null;c.res()}}
function wrap(name){const f=root[name];if(typeof f!=='function'||f.__tq)return;
 const w=function(){return enqueue(f,this,Array.prototype.slice.call(arguments))};
 for(const k in f)if(Object.prototype.hasOwnProperty.call(f,k))w[k]=f[k];w.__tq=1;
 try{root[name]=w}catch(e){}try{if(name==='say')say=w;else if(name==='frSay')frSay=w}catch(e){}}
function wrapStop(){const f=root.stopTalk;if(typeof f!=='function'||f.__tq)return;
 const w=function(){stopAll();return f.apply(this,arguments)};for(const k in f)if(Object.prototype.hasOwnProperty.call(f,k))w[k]=f[k];w.__tq=1;
 try{root.stopTalk=w}catch(e){}try{stopTalk=w}catch(e){}
 try{if(root.H&&root.H.stop===f)root.H.stop=w}catch(e){}}  /* lands-bridge kept its own reference to the old stopTalk */
wrap('say');wrap('frSay');wrapStop();
root.TALKQ={isPraise,stopAll,busy:()=>!!cur||Q.length>0,waiting:()=>Q.map(x=>x.text),log};
})(window);
