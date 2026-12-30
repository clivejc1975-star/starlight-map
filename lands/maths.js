/* ---------- play engine ---------- */
function shell(){setGround(R.w);app.innerHTML=`<section class="band play w-${R.w}"><div class="ptop"><button class="icon" id="pback" aria-label="Back">${ico('back')}</button><div class="ppips" id="pp"></div><button class="icon" id="hear" aria-label="Say it again">${ico('ear')}</button></div>
 <p class="prompt" id="prompt"></p><p class="sub" id="sub"></p><div class="scene" id="scene"></div><div class="choices" id="choices"></div><div class="sum" id="sum"></div></section>`;
 $('#pback').onclick=()=>{const r=R;if(LADS[r.w])go('world',r.w);else go('table',{w:r.w,k:r.k})};
 $('#hear').onclick=()=>R&&(R.replay?R.replay():say(R.line))}
function pips(){$('#pp').innerHTML=range(R.len).map(i=>`<i class="${i<R.q?'on':''}"></i>`).join('')}
function wPrompt(big,sub,line){$('#prompt').innerHTML=big;$('#sub').textContent=sub||'';R.line=line;say(line)}
function reprompt(sub,line){$('#sub').textContent=sub;R.line=line;say(line)}
function ask(ans,step,onRight,onWrong){window.__ans=ans;const box=$('#choices'),list=opts(ans,step);R.first=true;R.lock=false;
 box.classList.remove('answered');box.innerHTML=list.map((v,i)=>`<div class="bw"><button class="bub b${i}" data-v="${v}" aria-label="${v}"><span>${v}</span></button><span class="ear2" role="button" tabindex="0" data-say="${v}" aria-label="Hear ${v}">${ico('ear')}</span></div>`).join('');
 box.querySelectorAll('.ear2').forEach(e=>{const h=ev=>{ev.preventDefault();ev.stopPropagation();if(R&&!R.lock)say(e.dataset.say)};e.addEventListener('click',h);e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')h(ev)})});
 if(FINE)box.querySelectorAll('.bub').forEach(b=>{let ht=0;b.onmouseenter=()=>{clearTimeout(ht);ht=setTimeout(()=>{if(!R||R.lock||b.disabled)return;say(b.dataset.v)},450)};b.onmouseleave=()=>clearTimeout(ht)});
 box.querySelectorAll('.bub').forEach(b=>b.onclick=()=>{if(R.lock||b.disabled)return;const v=+b.dataset.v;
  if(v===ans){R.lock=true;box.classList.add('answered');b.classList.add('yes');chime();box.querySelectorAll('.bub').forEach(x=>{if(x!==b)x.classList.add('gone')});onRight(R.first)}
  else{b.classList.add('no');b.disabled=true;boop();R.first=false;onWrong&&onWrong(b)}})}
function opts(ans,step){const c=new Set([ans]);const cand=shuffle([ans+step,ans-step,ans+1,ans-1,ans+2,ans+step*2,ans-2].filter(x=>x>=0&&x!==ans));for(const x of cand){if(c.size>=3)break;c.add(x)}let e=3;while(c.size<3)c.add(ans+e++);return shuffle([...c])}
function glowRight(ans){$('#choices').querySelectorAll('.bub').forEach(b=>{if(+b.dataset.v===ans)b.classList.add('glow')})}
async function done(first,line){const tok=R;if(first){S.stars++;R.got++}engineAfter(first);R.q++;save();hud();pips();
 await Promise.all([say(line),wait(1600)]);if(R!==tok)return;await wait(400);if(R!==tok)return;
 if(R.offer!==undefined&&!R.cometTried){R.cometTried=true;const n=R.offer;const yes=await cometOffer();if(R!==tok)return;
  if(yes){R.comet=n;R.cometRes=[];R.items=R.items.slice(0,R.q).concat(freshRun(n,3,'comet'));R.len=R.items.length;pips()}}
 if(R.q<R.len)nextQ();else finish()}
function nextQ(){const cur=R.items[R.q];if(cur&&cur.it)LASTQ=semKey(cur.it);else if(cur)LASTQ=tabKey(cur);pips();$('#choices').innerHTML='';$('#sum').innerHTML='';$('#scene').innerHTML='';$('#tagb')?.remove();R.t0=Date.now();GEN[R.kind](R.items[R.q]);badge()}
/* audit 5 Dec: dedupe on what she SEES and HEARS, not on shuffled options/colours (old key let identical questions through) */
function semKey(it){if(it&&it.k)return it.k;if(it&&typeof it==='object'&&it.line!==undefined&&!it.tiles){const sc=String(it.scene||'').replace(/(fill|stroke)="#[0-9a-f]+"/gi,'').replace(/rotate\([^)]*\)/g,'');return [it.big,it.sub,it.line,it.ans,sc||(Array.isArray(it.ch)?it.ch.map(c=>c.v).sort().join():'')].join('|')}return JSON.stringify(it,(k,v)=>typeof v==='function'||k==='tiles'||k==='ch'||k==='opts'?undefined:v)}
const plN=(n,one,many)=>`${n} ${n===1?one:many}`;
/* 29 Dec 2026 (her play log: "4 ducklings, 1 swims away" twice running): a review from an easier step, a warm-up, an extra question or the
   next set could pick the very question she had just answered. Every question added to a ladder set now comes from here: never one already
   in the set, and in a tiny pool at least never the one just before it. */
let LASTQ=null;const tabKey=x=>[R.w,R.kind,x.n||x,x.k||R.k].join();
function freshQ(w,s,keys,near,strict){near=[].concat(near);let it,best=null;for(let n=0;n<120;n++){it=LADS[w][s].gen();const k=semKey(it);if(!keys.has(k)&&!near.includes(k))return it;if(!near.includes(k))best=it}return strict?null:best||it}
function setKeys(){return new Set(R.items.map(x=>semKey(x.it)))}
function freshRun(s,n,tag){const keys=setKeys();let prev=R.items[R.q-1]?semKey(R.items[R.q-1].it):null;return range(n).map(()=>{const it=freshQ(R.w,s,keys,prev);prev=semKey(it);keys.add(prev);return{s,it,tag}})}
function startLevel(w,lvl){const L=LADS[w];R={w,kind:w.startsWith('f-')?'fair':w,lvl,q:0,got:0,len:6,items:[],run:0,wrongRun:0,warm:false,warmRun:0,warmN:0};
 const seen=new Set([LASTQ]);let tries=0;const main=[];while(main.length<6){const it=L[lvl].gen();const key=semKey(it);const prev=main.length?semKey(main.at(-1).it):LASTQ;if((seen.has(key)&&tries++<60)||(key===prev&&tries++<300))continue;seen.add(key);main.push({s:lvl,it})}
 const rv=reviewPicks(w,lvl).map(i=>{const it=freshQ(w,i,seen,LASTQ,true);if(!it)return null;seen.add(semKey(it));return{s:i,it,tag:'rev'}}).filter(Boolean);/* a review with nothing new to ask is left out *//* 29 Dec: reviews are spread through the round, so she isn't asked the same kind of thing six times running */const mix=[];main.forEach((m,i)=>{if(i%2===0&&rv[i/2])mix.push(rv[i/2]);mix.push(m)});R.items=window.__DASHF?main.concat(rv):mix;/* 14 Dec: opened from the dashboard, the chosen step comes first */R.len=R.items.length;
 VIEW='play';shell();nextQ()}
function factQueue(w,k,len){const f=TB(w,k).f,ns=range(12).map(i=>i+1);const weak=shuffle(ns.filter(n=>!factOK(f['n'+n]))),strong=shuffle(ns.filter(n=>factOK(f['n'+n])));if(weak.length)len=Math.min(len,Math.max(6,weak.length));/* 29 Dec: facts still to prove come first; known ones only fill the gaps */
 const q=weak.slice(0,len);while(q.length<len&&strong.length)q.push(strong.pop());while(q.length<len)q.push(rnd(1,12));return shuffle(q)}
function startStage(w,k,s){const st=(w==='mul'?MSTG:DSTG)[s];R={w,k,st:s,kind:st.id,q:0,got:0,again:new Set()};
 const t0=TB(w,k);R.items={groups:[2,3,1,4,5],bridge:[2,3,4],share:[2,3,1,4]}[st.id]||factQueue(w,k,12);
 if(st.id==='mul'||st.id==='div'){const prev=ORDER.slice(0,ix(k)).filter(j=>TB(w,j).done>=(w==='mul'?MSTG:DSTG).length);/* 29 Dec 2026, one tile one set: every fact is asked once, the set completes the tile, and facts still not known come back here in later tables */const owed=shuffle(prev.flatMap(j=>range(12).map(i=>({n:i+1,k:j,rev:1})).filter(x=>!factOK(TB(w,j).f['n'+x.n])))).slice(0,2);if(owed.length)R.items.unshift(...owed);else if(prev.length)R.items.unshift({n:rnd(2,12),k:pick(prev),rev:1})}
 if(R.items.length>1&&tabKey(R.items[0])===LASTQ)R.items.push(R.items.shift());
 R.len=R.items.length;VIEW='play';shell();nextQ()}
function requeue(n){const x=R.items[R.q];/* the item itself: a fact from an older table used to come back as a sum from this one */if(R.q<R.items.length-1/* never the same sum straight away: missed last, it comes back in a later table */&&!R.again.has(x)&&R.again.size<4){/* at most 4 second tries, so a hard set stays short; the rest come back in later tables */R.again.add(x);R.items.push(x);R.len++;pips()}}
function rec(w,k,n,first){const f=TB(w,k).f,e=f['n'+n]||(f['n'+n]={ok:0,bad:0});if(first)e.ok++;else{e.bad++;noteMiss(w==='mul'?`${n} × ${k}`:`${n*k} ÷ ${k}`)}}

/* pictures */
function wFrames(cells){const out=[];for(let i=0;i<cells.length;i+=10)out.push(`<div class="frame">${range(10).map(j=>cells[i+j]===undefined?'<span></span>':cells[i+j]).join('')}</div>`);return `<div class="frames">${out.join('')}</div>`}
function blocks(n,cls){const h=Math.floor(n/100),t=Math.floor(n%100/10),o=n%10;
 return `<div class="btag"><div class="bset ${cls}">${range(h).map(()=>`<span class="hund">${'<i></i>'.repeat(100)}</span>`).join('')}${range(t).map(()=>`<span class="ten">${'<i></i>'.repeat(10)}</span>`).join('')}${range(o).map(()=>'<span class="one"></span>').join('')}</div><span>${n}</span></div>`}
function hopPlan(a,b,op){const sg=op==='+'?1:-1,steps=[];let cur=a,t=Math.floor(b/10),o=b%10;
 if(t){const j=t*10;steps.push({j,to:cur+sg*j});cur+=sg*j}
 if(o){const r=cur%10;const gap=sg>0?(r?10-r:10):r;if(r&&o>gap){steps.push({j:gap,to:cur+sg*gap});cur+=sg*gap;o-=gap}steps.push({j:o,to:cur+sg*o});cur+=sg*o}
 return steps}
async function showHops(a,b,op){const tok=R,st=hopPlan(a,b,op),sc=$('#scene');const w=op==='+'?'Jump':'Jump back';
 let line=`Let's jump. Start at ${a}. `+st.map((s,i)=>`${w} ${s.j}${i?' more':''} to ${s.to}.`).join(' ');say(line);
 sc.innerHTML=`<div class="hops" id="hops"><span class="hop" style="--c:#ff5fa2">${a}</span></div>`;const hp=$('#hops');
 for(const s of st){await wait(1400);if(R!==tok||!hp.isConnected)return;hp.insertAdjacentHTML('beforeend',`<span class="jump"><svg><use href="#i-arc"/></svg>${op}${s.j}</span><span class="hop">${s.to}</span>`)}}

const GEN={
 add(x){const L=ADD[x.s],it=x.it,{a,b}=it,sum=a+b;
  if(it.c!==undefined){const c=it.c,tot=a+b+c;wPrompt(`${a} + ${b} + ${c}`,'Add all three!',`${a} add ${b} add ${c}. How many altogether?`);
   $('#scene').innerHTML=`<div class="blocks">${blocks(a,'A')}<span class="opsign">+</span>${blocks(b,'B')}<span class="opsign">+</span>${blocks(c,'A')}</div>`;
   const pair=a+b===10?[a,b,c]:a+c===10?[a,c,b]:b+c===10?[b,c,a]:null;
   ask(tot,1,f=>{lvlRec('add',f,`${a} + ${b} + ${c}`);$('#sum').innerHTML=`<b>${a} + ${b} + ${c} = ${tot}</b>`;done(f,`${praise()} ${a} add ${b} add ${c} is ${tot}!`)},()=>{const[p,q,r]=pair||[a,b,c];$('#sum').innerHTML=`${p} + ${q} = ${p+q}, then ${p+q} + ${r}`;say(pair?`Find two that make ten. ${p} and ${q} make 10. Then 10 and ${r} more.`:`Add the first two. ${p} and ${q} make ${p+q}. Then add ${r}.`)});return}
  if(L.miss&&L.big){wPrompt(`${a} + ? = 100`,'How many more make 100?',`${a}. How many more make 100?`);
   $('#scene').innerHTML=`<div class="blocks">${blocks(a,'A')}</div>`;
   ask(b,10,f=>{lvlRec('add',f,`${a} + ? = 100`);$('#sum').innerHTML=`<b>${a} + ${b} = 100</b>`;done(f,`${praise()} ${a} and ${b} make 100!`)},()=>showHops(a,b,'+'));return}
  if(L.miss){const T=it.t||10;wPrompt(`${a} + ? = ${T}`,`How many more make ${T}?`,`${plN(a,'bunny','bunnies')}. How many more make ${T}?`);
   const cells=range(T).map(i=>i<a?`<span class="cell">${spr('bun')}</span>`:`<span class="cell empty"></span>`);$('#scene').innerHTML=`<div class="meadow">${wFrames(cells)}</div>`;
   ask(b,1,f=>{lvlRec('add',f,`${a} + ? = ${T}`);$('#sum').innerHTML=`<b>${a} + ${b} = ${T}</b>`;done(f,`${praise()} ${a} and ${b} make ${T}!`)},()=>{const em=$('#scene').querySelectorAll('.cell.empty');em.forEach((c,i)=>setTimeout(()=>c.innerHTML=`<em>${i+1}</em>`,i*450));say(`Count the empty spaces. ${range(b).map(i=>i+1).join(', ')}.`)});return}
  if(!L.big){const dbl=a===b&&L.name==='Doubles';wPrompt(`${a} + ${b}`,dbl?`Double ${a}!`:'How many altogether?',dbl?`Double ${a}. ${a} add ${a}. How many altogether?`:`${plN(a,'bunny','bunnies')}, and ${b} more ${b===1?'hops':'hop'} in. How many altogether?`);
   const cells=range(sum).map(i=>`<span class="cell ${i>=a?'nw':''}" style="${i>=a?`--d:${(i-a)*.15}s`:''}">${spr('bun')}</span>`);$('#scene').innerHTML=`<div class="meadow">${wFrames(cells)}</div>`;
   ask(sum,1,f=>{lvlRec('add',f,`${a} + ${b}`);$('#sum').innerHTML=`<b>${a} + ${b} = ${sum}</b>`;done(f,`${praise()} ${a} add ${b} is ${sum}!`)},()=>{
    if(a<10&&sum>10){const g=10-a;say(`Make ten first. ${a} and ${g} make 10. Then ${b-g} more makes ${sum}.`);$('#sum').innerHTML=`${a} + ${g} = 10, then 10 + ${b-g}`;return}
    const nw=$('#scene').querySelectorAll('.cell.nw');nw.forEach((c,i)=>setTimeout(()=>c.insertAdjacentHTML('beforeend',`<em>${a+i+1}</em>`),i*450));say(`Start at ${a}. Count on ${b}. ${range(b).map(i=>a+i+1).join(', ')}.`)});return}
  wPrompt(`${a} + ${b}`,'How much altogether?',`${a} add ${b}. How much altogether?`);
  $('#scene').innerHTML=`<div class="blocks">${blocks(a,'A')}<span class="opsign">+</span>${blocks(b,'B')}</div>`;
  ask(sum,b>=100?100:b>=10?10:1,f=>{lvlRec('add',f,`${a} + ${b}`);$('#sum').innerHTML=`<b>${a} + ${b} = ${sum}</b>`;done(f,`${praise()} ${a} add ${b} is ${sum}!`)},()=>showHops(a,b,'+'))},
 sub(x){const L=SUB[x.s],it=x.it,{a,b}=it,left=a-b;
  if(L.diff){wPrompt(`${a} and ${b}`,`How many more is ${a} than ${b}?`,`How many more is ${a} than ${b}? Find the difference.`);
   const row=(n,cls)=>`<div class="frames">${wFrames(range(n).map(i=>`<span class="cell ${i>=b&&cls?'nw':''}">${spr(cls?'duck':'bun')}</span>`))}</div>`;
   $('#scene').innerHTML=`<div class="pond" style="display:grid;gap:8px">${row(a,1)}${row(b,0)}</div>`;
   ask(left,1,f=>{lvlRec('sub',f,`${a} − ${b}`);$('#sum').innerHTML=`<b>${a} − ${b} = ${left}</b>`;done(f,`${praise()} ${a} is ${left} more than ${b}. The difference is ${left}!`)},()=>{const nw=$('#scene').querySelectorAll('.cell.nw');nw.forEach((c,i)=>setTimeout(()=>c.insertAdjacentHTML('beforeend',`<em>${i+1}</em>`),i*400));say(`Match them up. Count the ducklings with no bunny. ${range(left).map(i=>i+1).join(', ')}.`)});return}
  if(L.miss){wPrompt(`${a} − ? = ${left}`,'How many swam away?',`${plN(a,'duckling','ducklings')}. Some swam away. Now there ${left===1?'is':'are'} ${left}. How many swam away?`);
   const cells=range(a).map(i=>`<span class="cell ${i>=left?'away':''}">${i<left?spr('duck'):''}</span>`);$('#scene').innerHTML=`<div class="pond">${wFrames(cells)}</div>`;
   ask(b,1,f=>{lvlRec('sub',f,`${a} − ? = ${left}`);$('#sum').innerHTML=`<b>${a} − ${b} = ${left}</b>`;done(f,`${praise()} ${b} swam away. ${a} take away ${b} is ${left}!`)},()=>{const st=[...$('#scene').querySelectorAll('.cell.away')];st.forEach((c,i)=>setTimeout(()=>c.insertAdjacentHTML('beforeend',`<em>${i+1}</em>`),i*400));say(`Count the empty rings. ${range(b).map(i=>i+1).join(', ')}.`)});return}
  if(!L.big){const hv=L.name==='Halves';wPrompt(hv?`Half of ${a}`:`${a} − ${b}`,hv?'What is half?':'How many are left?',hv?`${plN(a,'duckling','ducklings')}. Half of them swim away. How many are left? What is half of ${a}?`:`${plN(a,'duckling','ducklings')}. ${b} ${b===1?'swims':'swim'} away. How many are left?`);
   const cells=range(a).map(i=>`<span class="cell ${i>=left?'away':''}">${spr('duck')}</span>`);$('#scene').innerHTML=`<div class="pond">${wFrames(cells)}</div>`;
   ask(left,1,f=>{lvlRec('sub',f,`${a} − ${b}`);$('#sum').innerHTML=L.name==='Halves'?`<b>Half of ${a} is ${left}</b>`:`<b>${a} − ${b} = ${left}</b>`;done(f,L.name==='Halves'?`${praise()} Half of ${a} is ${left}. ${left} and ${left} make ${a}!`:`${praise()} ${a} take away ${b} is ${left}!`)},()=>{
    if(a>10&&left<10){const g=a-10;say(`Take away ${g} to get to 10. Then take away ${b-g} more. That leaves ${left}.`);$('#sum').innerHTML=`${a} − ${g} = 10, then 10 − ${b-g}`;return}
    const st=[...$('#scene').querySelectorAll('.cell:not(.away)')];st.forEach((c,i)=>setTimeout(()=>c.insertAdjacentHTML('beforeend',`<em>${i+1}</em>`),i*400));say(left?`Count the ducklings still here. ${range(left).map(i=>i+1).join(', ')}.`:'They all swam away! None are left. That is zero.')});return}
  wPrompt(`${a} − ${b}`,"What's left?",`${a} take away ${b}. What is left?`);
  $('#scene').innerHTML=`<div class="blocks">${blocks(a,'A')}<span class="takebox">take away ${b}</span></div>`;
  ask(left,b>=100?100:b>=10?10:1,f=>{lvlRec('sub',f,`${a} − ${b}`);$('#sum').innerHTML=`<b>${a} − ${b} = ${left}</b>`;done(f,`${praise()} ${a} take away ${b} is ${left}!`)},()=>showHops(a,b,'−'))},
 fair(x){fairQ(x)},
 groups(n){const k=R.k,c=cre(k),P=k===1?SG[c]:PL[c],cols=k<=3?k:k===4?2:k<=9?3:4,sz=k<=4?40:k<=9?32:26;
  wPrompt(`${n} ${n===1?'stable':'stables'}, ${k} in each`,'Tap each stable to count!',`Here ${n===1?'is':'are'} ${n} ${n===1?'stable':'stables'}. Each one has ${k} ${P}. Tap each stable to count them in ${k}s!`);
  $('#scene').innerHTML=`<div class="stables">${range(n).map(i=>`<button class="stable" data-i="${i}" aria-label="Stable ${i+1}"><span class="badge"></span><span class="pen" style="--n:${cols}">${range(k).map(()=>`<svg class="sp" style="width:${sz}px;height:${sz}px" viewBox="0 0 100 100"><use href="#s-${c}"/></svg>`).join('')}</span></button>`).join('')}</div><p class="count" id="cnt"></p>`;
  let tapped=0;const tok=R;
  $('#scene').querySelectorAll('.stable').forEach(b=>b.onclick=()=>{if(b.classList.contains('lit'))return;tapped++;b.classList.add('lit');b.querySelector('.badge').textContent=tapped*k;tone([440+tapped*90],.1);say(String(tapped*k));
   if(tapped===n)setTimeout(()=>{if(R!==tok)return;reprompt('How many altogether?',`How many ${PL[c]} altogether?`);
    ask(n*k,k,f=>{$('#sum').innerHTML=`${n} groups of ${k} = ${n*k}<br><b>${n} × ${k} = ${n*k}</b>`;done(f,`${praise()} ${n} groups of ${k} make ${n*k}. We say ${n} times ${k} is ${n*k}!`)},
     ()=>{const st=[...$('#scene').querySelectorAll('.stable')];st.forEach((s,i)=>setTimeout(()=>{s.classList.remove('pulse');void s.offsetWidth;s.classList.add('pulse')},i*700));say(`Let's count together. ${range(n).map(i=>(i+1)*k).join(', ')}.`)})},900)})},
 bridge(hc){const k=R.k,c=cre(k),tok=R;const hidden=new Set(shuffle(range(11).map(i=>i+2)).slice(0,hc));let pos=0,allFirst=true;
  wPrompt(`Jumps of ${k}`,'Tap Hop!',`Help the ${SG[c]} hop across the rainbow bridge. Every jump is ${k}. Tap Hop to go!`);
  const draw=()=>{$('#scene').innerHTML=`<div class="bridge">${range(13).map(i=>`<div class="stone ${hidden.has(i)?'q':''} ${i===pos?'here':''}" style="--c:${RB[i%7]}"><span class="who">${i===pos?spr(c):''}</span><b>${hidden.has(i)?'?':i*k}</b></div>`).join('')}</div>`};draw();
  $('#choices').innerHTML=`<button class="big go" id="hop">🐾 Hop!</button>`;
  const run=async()=>{$('#choices').innerHTML='';const seg=[];let p=pos;while(p<12&&!hidden.has(p+1)){p++;seg.push(p*k)}
   if(seg.length)say(seg.join(', '));for(const v of seg){pos++;draw();tone([380+pos*35],.08);await wait(seg.length>1?650:400);if(R!==tok)return}
   if(pos>=12){$('#sum').innerHTML=`<b>${range(12).map(i=>(i+1)*k).join(', ')}</b>`;done(allFirst,`You crossed the rainbow bridge! Counting in ${k}s: ${range(12).map(i=>(i+1)*k).join(', ')}.`);return}
   const ans=(pos+1)*k;reprompt('What comes next?',`${pos*k}. Jump ${k} more. What comes next?`);
   ask(ans,k,f=>{allFirst=allFirst&&f;hidden.delete(pos+1);setTimeout(()=>{if(R===tok){draw();run()}},700)},()=>{say(k<=5?`Count on ${k} from ${pos*k}. ${range(k).map(i=>pos*k+i+1).join(', ')}.`:`${pos*k} and ${k} more. Look at the jumps before. Each one adds ${k}.`)})};
  $('#hop').onclick=run},
 mul(n){const k=n&&n.k||R.k;n=n&&n.n||n;const ans=n*k;
  wPrompt(`${n} × ${k}`,`${n} ${n===1?'group':'groups'} of ${k}`,`${n} times ${k}. That is ${n} ${n===1?'group':'groups'} of ${k}. How many altogether?`);
  $('#scene').innerHTML=`<button class="big" id="show">${ico('wand')} Show me</button><div id="arr"></div>`;
  const help=()=>{$('#show').remove();$('#arr').innerHTML=`<div class="arr">${range(n).map(i=>`<div class="arow" style="--c:${RB[i%7]}">${'<i></i>'.repeat(k)}<b>${(i+1)*k}</b></div>`).join('')}</div>`;
   [...$('#arr').querySelectorAll('.arow')].forEach((r,i)=>setTimeout(()=>r.classList.add('in'),i*500));say(`${n} rows of ${k}. Count them in ${k}s. ${range(n).map(i=>(i+1)*k).join(', ')}.`)};
  $('#show').onclick=help;
  ask(ans,k,f=>{rec('mul',k,n,f);$('#sum').innerHTML=`<b>${n} × ${k} = ${ans}</b>`;done(f,`${praise()} ${n} times ${k} is ${ans}!`)},()=>{requeue(n);if($('#show'))help()})},
 share(n){const k=R.k,f=cre(k),t=tre(k),total=n*k,tok=R;let left=total,round=0;
  wPrompt(`Share ${total} ${total===1?SG[t]:PL[t]}`,`between ${k} ${k===1?'friend':'friends'}`,`Tea party! Share ${total} ${total===1?SG[t]:PL[t]} fairly between ${k} ${k===1?SG[f]:PL[f]}. Tap the basket to give everyone one each.`);
  $('#scene').innerHTML=`<button class="basket" id="bk"><span class="pile" id="pile"></span><b>Tap the basket!</b></button><div class="feast">${range(k).map(()=>`<div class="friend">${spr(f,'sp fr')}<div class="plate"></div></div>`).join('')}</div>`;
  const pile=()=>{$('#pile').innerHTML=range(left).map(()=>spr(t,'sp tt')).join('')};pile();
  $('#bk').onclick=()=>{if(left<=0)return;round++;left-=k;pile();$('#scene').querySelectorAll('.plate').forEach(p=>p.insertAdjacentHTML('beforeend',spr(t,'sp tt')));tone([520+round*60],.1);say(round===1?'One each!':`${round} each!`);
   if(left===0){$('#bk').disabled=true;$('#bk').querySelector('b').textContent='All shared!';setTimeout(()=>{if(R!==tok)return;reprompt('How many does each friend get?',`How many ${PL[t]} does each friend get?`);
    ask(n,1,ok=>{$('#sum').innerHTML=`${total} shared between ${k} = ${n} each<br><b>${total} ÷ ${k} = ${n}</b>`;done(ok,`${praise()} ${total} shared between ${k} is ${n} each. ${total} divided by ${k} is ${n}, because ${k} times ${n} is ${total}!`)},
     ()=>{const p=$('#scene').querySelector('.plate');p.classList.add('pulse');say(`Count one plate. ${range(n).map(i=>i+1).join(', ')}.`)})},900)}}},
 div(n){const k=n&&n.k||R.k;n=n&&n.n||n;const total=n*k;
  wPrompt(`${total} ÷ ${k}`,`${total} shared between ${k}`,`${total} divided by ${k}. Share ${total} between ${k}. How many each?`);
  $('#scene').innerHTML=`<button class="big" id="show">${ico('wand')} Show me</button><div id="arr"></div>`;
  const help=async()=>{const tok=R;$('#show').remove();$('#arr').innerHTML=`<div class="mini">${range(k).map(()=>'<div class="plate"></div>').join('')}</div>`;say(`Deal ${total} out to ${k} plates, one each at a time.`);
   const ar=$('#arr');for(let r=0;r<n;r++){await wait(650);if(R!==tok||!ar.isConnected)return;ar.querySelectorAll('.plate').forEach(p=>p.insertAdjacentHTML('beforeend','<i></i>'))}
   if(R===tok&&ar.isConnected)say(`Now count one plate.`)};
  $('#show').onclick=help;
  ask(n,1,f=>{rec('div',k,n,f);$('#sum').innerHTML=`<b>${total} ÷ ${k} = ${n}</b>`;done(f,`${praise()} ${total} divided by ${k} is ${n}, because ${k} times ${n} is ${total}!`)},()=>{requeue(n);if($('#show'))help()})}
};
function lvlRec(w,first,q){const x=R.items[R.q];if(!first)noteMiss(q);if(x.tag==='rev'){reviewRec(w,x.s,first);return}if(stepRec(w,x.s,first))(R.newPass=R.newPass||[]).push(x.s)}

function finish(){const r=R;let sticker=null,title='Round done!',line='';
 if(LADS[r.w]){stepClose(r);const L=LADS[r.w],nm=r.w.startsWith('f-')?STALLS.find(f=>'f-'+f.id===r.w).name:WORLDS[r.w].name;
  if(r.comet!==undefined){if(r.cometRes&&r.cometRes.length===3&&r.cometRes.every(Boolean)){const s=ST(r.w,r.lvl);if(!s.p){s.p=today();s.rc=0;(r.newPass=r.newPass||[]).push(r.lvl)}r.cometWon=true}}
  for(const i of r.newPass||[]){const id=`${r.w.startsWith('f-')?r.w:r.w[0]}-${i}`;if(!S.stickers.includes(id)&&!sticker)sticker=id;else if(!S.stickers.includes(id))S.stickers.push(id)}
  const cur=ST(r.w,r.lvl);
  if(r.cometWon){title='Comet star!';line=`You flew up a step! Next: ${L[r.comet].name}.`}
  else if(sticker){title='New sticker!';line=`Hooray! You finished ${L[r.lvl].name}! Here is a sticker for your book.`}
  else if(cur.p){line=`Brilliant! You got ${r.got} stars.`}
  else{const left=toMaster(cur.h);line=`Brilliant! You got ${r.got} stars. ${left} more right ${left===1?'answer':'answers'} in a row to finish this step.`}}
 else{const t=TB(r.w,r.k);const nSt=(r.w==='mul'?MSTG:DSTG).length;let complete=true;if(r.kind==='mul'||r.kind==='div')t.fly=r.got>=r.len;
    t.c=t.c||range(nSt).map(i=>i<t.done);if(complete){t.c[r.st]=true;const id=`${r.w[0]}-${r.k}-${r.st}`;if(!S.stickers.includes(id))sticker=id}let d=0;while(d<nSt&&t.c[d])d++;t.done=d;
  if(sticker&&t.done>=nSt){title='Island finished!';line=r.w==='mul'?`Amazing! You finished the ${r.k} times table! You are a rainbow princess! And a new sharing island is open in Princess Palace.`:`Amazing! You can share by ${r.k}! You are a rainbow princess!`}
  else if(sticker){title='New sticker!';line=`Hooray! You won a sticker! The next game is open.`}
  else if(r.kind==='mul'||r.kind==='div'){const kn=known(r.w,r.k);line=`Brilliant! ${kn} of 12 ${r.kind==='mul'?'magic stars sparkle':'feast plates are done'}. Play again to make them all sparkle!`}
  else line=`Brilliant! You got ${r.got} stars.`}
 if(sticker&&!S.stickers.includes(sticker))S.stickers.push(sticker);
 save();celebrate(title,line,sticker,r.got,()=>{if(LADS[r.w])go('world',r.w);else go('table',{w:r.w,k:r.k})})}

function stickerArt(id){const p=String(id).split('-');
 if(p[0]==='r'||p[0]==='rs'){const s=+p[1];if(p[0]==='r'?!RSTG[s]:!STORY[s])return'';return `<span class="stk" style="--c:${RB[(s*2)%7]}">${spr(p[0]==='r'?RSTG[s].icon:'book')}<b>${p[0]==='r'?'Aa':'📖'}${s+1}</b></span>`}
 if(p[0]==='w'){const s=+p[1];if(!WSTG[s])return'';return `<span class="stk" style="--c:${RB[(s*2+1)%7]}">${spr(WSTG[s].icon)}<b>✎${s+1}</b></span>`}
 if(p[0]==='a'||p[0]==='s'){const l=+p[1];if(!(l>=0&&l<16))return'';return `<span class="stk" style="--c:${RB[l%7]}">${spr(p[0]==='a'?'bun':'duck')}<b>${p[0]==='a'?'+':'−'}${l+1}</b></span>`}
 if(p[0]==='f'){const f=STALLS.find(x=>x.id===p[1]),l=+p[2];if(!f||!f.steps[l])return'';return `<span class="stk" style="--c:${RB[(l+2)%7]}">${spr(f.icon)}<b>✦${l+1}</b></span>`}
 const k=+p[1],s=+p[2];if(ix(k)<0||!(s>=0&&s<3))return'';const st=p[0]==='m'?MSTG:DSTG;if(!st[s])return'';
 return `<span class="stk" style="--c:${RB[(ix(k)+s)%7]}">${spr(st[s].icon(k))}<b>${p[0]==='m'?'×':'÷'}${k}</b></span>`}
function celebrate(title,line,sticker,got,back){const conf=range(46).map(i=>`<i style="left:${rnd(0,100)}%;background:${RB[i%7]};animation-duration:${(rnd(18,34)/10)}s;animation-delay:${rnd(0,8)/10}s"></i>`).join('');
 ov.innerHTML=`<div class="conf">${conf}</div><div class="cel">${sticker?stickerArt(sticker):spr('star','sp xl')}<h2 style="margin-top:14px">${title}</h2><p class="lede">${got} ${got===1?'star':'stars'} this round</p><button class="big go" id="yay">🎉 Yay!</button></div>`;
 ov.hidden=false;fanfare();say(line);$('#yay').onclick=()=>{ov.hidden=true;ov.innerHTML='';back()}}

function stickers(){setGround('base');const sec=(t,ids)=>`<h3>${t}</h3><div class="row">${ids.map(id=>S.stickers.includes(id)?stickerArt(id):'<span class="empty-stk">?</span>').join('')}</div>`;
 app.innerHTML=`<section class="band book"><h2>My sticker book</h2><p class="lede">${S.stickers.length} of ${TOTAL+WSTG.length+RSTG.length+STORY.length+STALLS.reduce((s,f)=>s+f.steps.length,0)} stickers</p>
 ${sec('Bunny Meadow',range(ADD.length).map(i=>'a-'+i))}${sec('Moonlight Pond',range(SUB.length).map(i=>'s-'+i))}${STALLS.map(f=>sec(f.name,f.steps.map((_,i)=>`f-${f.id}-${i}`))).join('')}${sec('Unicorn Castle',ORDER.flatMap(k=>range(3).map(s=>`m-${k}-${s}`)))}${sec('Princess Palace',ORDER.flatMap(k=>range(2).map(s=>`d-${k}-${s}`)))}${sec('Star Writing',WSTG.map((_,s)=>'w-'+s))}${sec('Rainbow Road',[...RSTG.map((_,s)=>'r-'+s),...STORY.map((_,b)=>'rs-'+b)])}</section>`}

function wParent(){setGround(null);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tricky=(w,k)=>{const f=TB(w,k).f;return range(12).map(i=>i+1).filter(n=>(f['n'+n]?.bad||0)>0).sort((a,b)=>f['n'+b].bad-f['n'+a].bad).slice(0,4).map(n=>w==='mul'?`${n}×${k}`:`${n*k}÷${k}`).join(', ')};
 const tb=w=>ORDER.map(k=>`<tr><td>${k}</td><td class="n">${TB(w,k).done} / ${w==='mul'?3:2}</td><td class="n">${known(w,k)} / 12</td><td>${tricky(w,k)}</td></tr>`).join('');
 app.innerHTML=`<section class="band parent dashw">${dashHTML()}</section><section class="band parent"><h2>Grown-ups</h2>
 <div id="apMount"></div>
 <p>{KID} has <b>${S.stars}</b> stars and <b>${S.stickers.length}</b> of ${TOTAL+WSTG.length+RSTG.length+STORY.length+STALLS.reduce((s,f)=>s+f.steps.length,0)} stickers. ${esc(syncNote)}</p>
 <h3>Voice</h3><p ${ukOK()?'':'class="vwarn"'}>${ukOK()?`Playing in: <b>${esc(ukVoice.name)}</b> (British).${/premium|enhanced|natural/i.test(ukVoice.name)?'':' A clearer version of this voice can be downloaded: on an iPad go to Settings, Accessibility, Spoken Content, Voices, English, and pick the Enhanced Serena or Kate.'}`:`<b>No British voice on this computer.</b> ${TTS&&S.engine!=='laptop'?'The Claude voice is used instead, and its accent is not RP.':`Using ${ukVoice?esc(ukVoice.name):'no voice'}, which is not British.`} On an iPad, the British voices are Serena, Kate and Daniel: download the Enhanced one in the iPad Settings, Accessibility, Spoken Content, Voices, English. On Windows, Microsoft Edge has Sonia and Libby built in.`}</p>
 <h3>Settings</h3>
 <div class="ctl"><button id="cv" class="${S.voice?'on':''}">Voice ${S.voice?'on':'off'}</button><button id="ce">${{auto:'Voice: British laptop voice when available',claude:'Voice: Claude voice',laptop:'Voice: laptop voice'}[S.engine]||'Voice: automatic'}</button><button id="cr">Speed: ${S.rate<.9?'slow':'normal'}</button><button id="ck" class="${S.stick?'on':''}">${S.stick?'Trackpad: click the star, then move (no holding)':'Trackpad: hold the button down to draw'}</button><button id="cy">Reception started: September ${S.rec||2026}</button><button id="cx" class="danger">Start again from zero</button></div>
 <p class="note">Steps open only when she proves them: there is no unlock switch. To skip what she already knows, use the placement check above. A fact counts as known when she gets it right first time; if she has ever missed it, it needs two right. An adding, taking-away or Rainbow Fair step is passed when she finishes one set of it, and secure after 3 more right first time in later sets; anything she found hard comes back first.</p>
 <h3>Adding</h3><table class="stack steps"><thead><tr><th>Step</th><th>School year</th><th>Status</th></tr></thead><tbody>${ladRows('add')}</tbody></table>
 <h3>Taking away</h3><table class="stack steps"><thead><tr><th>Step</th><th>School year</th><th>Status</th></tr></thead><tbody>${ladRows('sub')}</tbody></table>
 ${STALLS.map(f=>`<h3>${f.what} (${f.name})</h3><table class="stack steps"><thead><tr><th>Step</th><th>School year</th><th>Status</th></tr></thead><tbody>${ladRows('f-'+f.id)}</tbody></table>`).join('')}
 <h3>Times tables</h3><table class="stack"><thead><tr><th>Table</th><th>Games</th><th>Facts known</th><th>Tricky</th></tr></thead><tbody>${tb('mul')}</tbody></table>
 <h3>Sharing (division)</h3><table class="stack"><thead><tr><th>Table</th><th>Games</th><th>Facts known</th><th>Tricky</th></tr></thead><tbody>${tb('div')}</tbody></table>
 <h3>Writing</h3><p class="note">Little letters and joining words follow the Twinkl continuous cursive alphabet from her school: every letter starts on the line with a lead-in, with looped b, f, h, k and l. Every capital follows Twinkl's own capitals poster: print-style shapes (I and J with bars) that never join the next letter, in Big and little, Capital letters and Fancy words alike. The poster doesn't show stroke order, so that follows the usual UK order. A letter counts as done after three goes: watch and join the stars, join them again, then on her own. Needed help counts the times she started away from the star or wandered off the path.</p>
 <div class="ctl"><button id="wsheet">Show a paper practice sheet for her next letter</button></div>
 <table class="stack"><thead><tr><th>Stage</th><th>Done</th><th>Needed help most</th></tr></thead><tbody>${WSTG.map((g,s)=>`<tr><td>${s+1}. ${g.name}</td><td class="n">${wDoneN(s)} / ${g.items.length}</td><td>${g.items.map((it,i)=>[wLabel(it),S.wri.t[wkey(s,i)]?.h||0]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>esc(x[0])+' ('+x[1]+')').join(', ')}</td></tr>`).join('')}</tbody></table>
 <h3>Reading</h3><p class="note">Follows Little Wandle Letters and Sounds Revised, the scheme behind her Big Cat for Little Wandle books: its sound order and its tricky words, term by term. The first two stages are open; each later stage opens as soon as she masters the one before (or proves it in the placement check), right up to Year 3. Her school book colour no longer opens stages. Year 2 and 3 books time each page: reading speed so far, median <b>${window.__RWPM&&__RWPM()!==null?__RWPM()+' words a minute':'not measured yet'}</b> (rough, from when the page opens to when she taps I read it; about 90 a minute is a common end-of-Year-2 marker). One set of 8 different words completes a stage. Words she missed, or has not met yet, come back inside later sets. Words like bath, grass and mask are left out of sounding-out on purpose: in RP they use the long "ah", and blending a short a would teach the northern vowel.</p>
 
 <table class="stack"><thead><tr><th>Stage</th><th>Words known</th><th>Storybook</th><th>Needed help most</th></tr></thead><tbody>${RSTG.map((g,s)=>{const bi=STORY.findIndex(b=>b.after===s);return `<tr><td>${s+1}. ${g.name} (${g.yr}, ${g.ph})</td><td class="n">${rKnownN(s)+' / '+g.items.length}${rWordsDone(s)?' (stage done)':''}</td><td>${bi<0?'':S.rea.st[bi]?'Read':rStoryOpen(bi)?'Open':'Locked'}</td><td>${g.items.map((_,i)=>[rLabel(s,i),S.rea.k[rkey(s,i)]?.bad||0]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>esc(x[0])+' ('+x[1]+')').join(', ')}</td></tr>`}).join('')}</tbody></table>
 <p class="note">Understanding questions in the Year 2 and 3 books, right first time: ${['retrieve','infer','sequence','predict','main','theme','record'].map(k=>{const q=(S.rea.q||{})[k]||{ok:0,bad:0},n=q.ok+q.bad;return `${{retrieve:'finding facts',infer:'working out why (inference)',sequence:'putting events in order',predict:'predicting what happens next',main:'main ideas',theme:'the message of a story (theme)',record:'filling in a fact file'}[k]} ${n?q.ok+' of '+n:'not tried yet'}`}).join(' · ')}.</p>
 <h3>Sound check</h3><p class="note">Tap a sound to hear it. All 44 sounds are real recordings of pure sounds, with no "uh" on the end, the way Little Wandle teaches them, so blending works. Every land uses these same recordings.</p>${rSoundsHTML()}
 <h3>Recent questions she needed help with</h3><p>${S.miss.length?S.miss.slice(0,15).map(esc).join(' · '):'None yet.'}</p></section>`;
 {const m=$('#apMount');if(m&&window.__APPROVALS)window.__APPROVALS.render(m)}
 $('#cv').onclick=()=>{S.voice=!S.voice;save();wParent()};
 rBindSounds();
 $('#ce').onclick=()=>{S.engine={auto:'claude',claude:'laptop',laptop:'auto'}[S.engine]||'auto';save();wParent();say('Hello {KID}!')};
 $('#cr').onclick=()=>{S.rate=S.rate<.9?.95:.8;save();wParent();say('Is this a good speed?')};
 
 $('#cy').onclick=()=>{const ys=[2024,2025,2026,2027,2028];S.rec=ys[(ys.indexOf(S.rec||2026)+1)%ys.length];save();wParent()};wireDash();
 $('#ck').onclick=()=>{S.stick=!S.stick;save();wParent()};
 $('#wsheet').onclick=()=>{let it=WSTG[0].items[0];outer:for(let s=0;s<WSTG.length;s++){if(!wStageOpen(s))break;for(let i=0;i<WSTG[s].items.length;i++)if(!S.wri.t[wkey(s,i)]?.d){it=WSTG[s].items[i];break outer}}wSheet(it,null)};
 const x=$('#cx');x.onclick=()=>{if(x.dataset.sure){const keep={voice:S.voice,engine:S.engine,rate:S.rate};S=Object.assign(fresh(),keep);save();go('parent')}else{x.dataset.sure='1';x.textContent='Tap again to wipe all progress'}}}

