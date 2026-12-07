/* audit 7 Dec 2026: fixes for the units in packet reasoning-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Puzzle Chamber (a-rsn): r3ana word links, r3odd odd one out, r3rot turning shapes (Year 3); r4mach number machines, r4code letter-number codes,
   r4hid hidden words, r4mat shape grids (Year 4); r5pair letter pairs, r5brk number rules (Year 5).
   Every lesson teaches the method, works an example that is NOT the one she taps, and ends with her tap.
   Walk-throughs are about THIS question, name the usual mistake, and stop one step short on the first miss; the reveal gives the answer and why.
   The hint strip is a short cue that never holds the answer. Speech never reads emoji or maths symbols.
   Question data fixed in acad-rsn3.js, acad-y4more.js, acad-y5.js and fig-wire-musart.js (marked "audit 7 Dec 2026"). */
(function(){const T=TEACH,V=T.v,strip=T.strip,A=T.A,esc=T.esc;
const C=V.chips;
/* speech: no emoji, maths symbols as words */
const spk=s=>strip(s).replace(/\b([A-Z]{3,})\b/g,m=>m.toLowerCase()).replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍⃣]/gu,'').replace(/(\d)\s*×\s*(\d)/g,'$1 times $2').replace(/×\s*/g,'times ')
 .replace(/(\d)\s*÷\s*(\d)/g,'$1 divided by $2').replace(/÷\s*/g,'divide by ').replace(/(\d)\s*[−-]\s*(\d)/g,'$1 take away $2').replace(/[−]\s*(\d)/g,'take away $1')
 .replace(/(\d)\s*\+\s*(\d)/g,'$1 plus $2').replace(/\+\s*(\d)/g,'add $1').replace(/\s=\s/g,' equals ').replace(/\s*[✓✔]/g,', yes').replace(/\s*✗/g,', no').replace(/(\d+) \(\s*(\d+|\?)\s*\) (\d+)/g,'$1, then $2 in the brackets, then $3').replace(/→/g,' to ').replace(/[|]/g,' ')
 .replace(/\s+([.,!?:;])/g,'$1').replace(/,\s*([.,;])/g,'$1').replace(/\s+/g,' ').trim();
const B=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:o.say||spk(text)}));
const RV=(text,html,o={})=>B(text,html,Object.assign({},o,{reveal:true}));
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const card=(...ls)=>`<div style="text-align:left;font-size:23px;line-height:1.45;max-width:780px">${ls.map(l=>`<div class="ts" style="margin:3px 0">${l}</div>`).join('')}</div>`;
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ',P=c=>AB.indexOf(String(c).toUpperCase()),Lt=i=>AB[((i%26)+26)%26];
const abc=(marks={})=>`<div style="display:flex;flex-wrap:wrap;gap:2px;justify-content:center;font:700 19px Fredoka,sans-serif;max-width:800px">${AB.split('').map((c,i)=>`<span style="width:27px;text-align:center;border-radius:6px;padding:2px 0;${marks[c]?'background:#ffe48a;color:#23233a':''}">${c}<br><small style="font-size:11px">${i+1}</small></span>`).join('')}</div>`;
const mkm=s=>Object.fromEntries(String(s).split('').map(c=>[c,1]));
const spell=w=>String(w).split('').join(', ');
const and=xs=>xs.length<2?xs.join(''):xs.slice(0,-1).join(', ')+' and '+xs[xs.length-1];
const fig=(k,o)=>window.PIC&&PIC.has&&PIC.has(k)?PIC.fig(k,o):'';
/* a different item from the same generator, for the worked example */
const other=(key,ex,ok)=>{const g=T.genFor(key);if(!g)return null;for(let i=0;i<60;i++){let w;try{w=g()}catch(e){return null}if(w&&!w.__why&&(!ex||(w.key!==ex.key&&A(w)!==A(ex)))&&(!ok||ok(w)))return w}return null};
/* her tap on the lesson's question (the example the engine drew, never the one on screen) */
const tapOf=(ex,no,html)=>{if(!ex||!Array.isArray(ex.opts)||!(ex.ans>=0))return null;
 return{text:`Your turn! ${strip(ex.say)}`,say:spk(`Your turn! ${strip(ex.say)}`),html:html!==undefined?html:(ex.html||''),tap:{opts:ex.opts.slice(),ans:ex.ans,no:no||'Not that one. Go through the steps again.'}}};
const fixedTap=(say,html,opts,right,no)=>{const o=opts.slice().sort(()=>Math.random()-.5);return{text:say,say:spk(say),html,tap:{opts:o.map(esc),ans:o.indexOf(right),no}}};

/* ================= r3ana: word links (analogies), Year 3 ================= */
{const key='K:a-rsn:r3ana';
 const parts=it=>{if(it&&it.lk){const [a,b,c,s0,s1,s2]=it.lk;return{a,b,c,s0,s1,s2}}const m=strip(it&&it.say).match(/^(.+?) is to (.+?) as (.+?) is to/)||[];const a=(m[1]||'').toLowerCase(),b=m[2]||'',c=m[3]||'';
  return{a,b,c,s0:`${cap(a)} goes with ${b}.`,s1:`${cap(c)} goes with ...`,s2:`${cap(c)} goes with ${A(it)}.`}};
 const walk=it=>{const {a,b,c,s0,s1,s2}=parts(it),ans=A(it);
  return[B(`Find the link first. Make a sentence with ${a} and ${b}: "${s0}"`,C([esc(a),'→',esc(b)])),
   B(`Now use the SAME sentence for ${c}: "${s1}" Try each answer in the gap. Only one makes the sentence true.`,C([esc(c),'→','?'])),
   RV(`"${s2}" So the answer is ${ans}. The other words go with ${c} in other ways, but they do not fit the same sentence.`,C([esc(c),'→',`<b>${esc(ans)}</b>`]))]};
 T.fix(key,{walk,
  lesson:ex=>[
   B('Word links: the first two words go together in a special way. Find the link and say it as a little sentence.',C(['foal','horse'])),
   B('"A foal is a young horse." That sentence is the link.',C(['foal → horse'])),
   B('Let me show you one. Bread is to baker as meat is to... The link: "A baker sells bread."',C(['bread → baker','meat → ?'])),
   B('Use the same sentence for meat: "A ... sells meat." A butcher sells meat, so the answer is butcher.',C(['bread → baker','meat → <b>butcher</b>'])),
   fixedTap('Your turn! Glove is to hand as hat is to...',C(['glove → hand','hat → ?']),['head','scarf','coat','foot'],'head','Not that one. Say the link: "You wear a glove on your hand. You wear a hat on your ..."')],
  cue:it=>{const {a,b,c}=parts(it);return `Make a sentence that links ${a} and ${b}. Then use the same sentence for ${c}.`},
  why:T.mcs([['What is the best way to solve "hot is to cold as up is to..."?','Find the link (opposites), then use it again',['Pick a word that rhymes','Pick the longest word'],'Hot and cold are opposites, so up goes with its opposite: down.'],
   ['"Hen is to chick as horse is to..." What is the link?','The second word is the baby',['The second word is food','They both live in a field'],'A chick is a baby hen, so we want a baby horse: a foal.'],
   ['"Kitten is to cat as puppy is to..." Mia picks bone, because dogs like bones. Why is that wrong?','The link is "a young ...": a puppy is a young dog, not a young bone',['Bone is too short a word','Dogs do not like bones'],'Use the same link for both pairs. A kitten is a young cat, and a puppy is a young dog, so the answer is dog.']])});}

/* ================= r3odd: odd one out, Year 3 ================= */
{const key='K:a-rsn:r3odd';
 const walk=it=>{const a=A(it),ch=T.choices(it),others=ch.filter(x=>x!==a);const grp=it.grp||'the same kind of thing',rsn=it.rsn||`${a} is a different kind of thing`;
  return[B('Say what each word is, one at a time.',C(ch.map(esc))),
   B('Find a group that THREE of them belong to. Then check every word: is it in that group? Do not choose a word just because it looks or sounds different.'),
   RV(`${cap(others[0])}, ${others[1]} and ${others[2]} are all ${grp}, but ${rsn}. So the odd one out is ${a}.`,C([...others.map(esc),`<b>${esc(a)}</b>`]))]};
 T.fix(key,{walk,
  lesson:ex=>[
   B('Odd one out: three of the words belong to the same group, and one does not. Say what each word is first.',C(['bus','train','car','spoon'])),
   B('Bus, train and car are all ways to travel. A spoon is for eating, so spoon is the odd one out.',C(['bus','train','car','<b>spoon</b>'])),
   B('So: name the group that three of them share, then check every word. The one outside the group is the odd one out.'),
   fixedTap('Your turn! Which one is the odd one out: pencil, crayon, pen or sandwich?',C(['pencil','crayon','pen','sandwich']),['pencil','crayon','pen','sandwich'],'sandwich','Not that one. Which three can you draw or write with?')],
  cue:'Say what each word is. Which group do three of them share? The odd one is outside it.',
  why:T.mcs([['How do you find the odd one out?','Find the group three of them belong to, then the one that does not fit',['Pick the shortest word','Pick the first word'],'Name the group first; the odd one out is the word outside it.'],
   ['Why is spoon the odd one out in "bus, train, car, spoon"?','Bus, train and car are ways to travel, and a spoon is not',['Spoon is the longest word','Spoon is the last word'],'Bus, train and car share a group: ways to travel. A spoon is for eating, so it is outside the group.']])});}

/* ================= r3rot: turning shapes, Year 3 (quarter turns, clockwise and anticlockwise) ================= */
{const key='K:a-rsn:r3rot';
 const ARR=['⬆️','↗️','➡️','↘️','⬇️','↙️','⬅️','↖️'],ANM=['up','up and right','right','down and right','down','down and left','left','up and left'];
 const PART={flag:'the flag',arrow:'the point of the arrow',L:'the foot of the L'};
 const dirOf=d=>d===4?'':d<4?'clockwise':'anticlockwise';
 const turnOf=d=>d===2||d===6?'a quarter turn':d===4?'a half turn':d===1||d===7?'an eighth of a turn':'three eighths of a turn';
 const tdir=d=>(turnOf(d)+' '+dirOf(d)).trim();
 const seqPic=(k,st,d,n)=>{const r=i=>((st+d*i)%8)*45;return `<div class="ac-pic">${fig('nvrRotate',{k,seq:[0,1,2,3,4].map(i=>i<n?r(i):null)})}</div>`};
 const parse=it=>{const km=/^rot\|(\d)(\d)([A-Za-z]*)$/.exec(it&&it.key||'');if(!km)return null;return{st:+km[1],d:+km[2],k:km[3]}};
 const walk=it=>{const p=parse(it);
  if(p&&p.k&&fig('nvrRotate',{k:p.k})){const {st,d,k}=p;
   return[B(`Look at shape 1, then shape 2. Watch ${PART[k]||'one part of the shape'}: which way does it turn, and how far?`,seqPic(k,st,d,2)),
    B(`From shape 1 to shape 2 it turns ${tdir(d)}, and shape 2 to 3 and shape 3 to 4 turn the same way. Now turn shape 4 ${tdir(d)} once more. Careful: one choice is turned the wrong way.`,it.html),
    RV(`Shape 5 is shape 4 turned ${tdir(d)}, so the answer is this one.`,seqPic(k,st,d,5))]}
  let s=[];if(p){s=[0,1,2,3].map(i=>(p.st+p.d*i)%8)}else{const h=String(it.html||'');s=ARR.map((x,i)=>[h.indexOf(x),i]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
  const d=(s[1]-s[0]+8)%8,nx=(s[3]+d)%8;
  return[B(`Arrow 1 points ${ANM[s[0]]}. Arrow 2 points ${ANM[s[1]]}. Which way did it turn, and how far?`,`<div style="font-size:54px">${ARR[s[0]]} → ${ARR[s[1]]}</div>`),
   B(`That is ${tdir(d)}, and every arrow turns the same way. The last arrow points ${ANM[s[3]]}. Turn it ${tdir(d)} once more.`,`<div style="font-size:54px">${s.map(i=>ARR[i]).join(' ')} ❓</div>`),
   RV(`It turns to point ${ANM[nx]}, so the answer is this arrow.`,`<div style="font-size:54px">${s.map(i=>ARR[i]).join(' ')} ${ARR[nx]}</div>`)]};
 T.fix(key,{walk,
  lesson:ex=>{const out=[
   B('A quarter turn is a right angle, like the corner of a square. Clockwise is the way clock hands go. Anticlockwise is the other way.',`<div style="font-size:54px">⬆️ ➡️ ⬇️ ⬅️</div>`),
   B('Up, then right, then down, then left: each arrow is a quarter turn clockwise from the one before. Four quarter turns make a whole turn.',`<div style="font-size:48px">⬆️ → ➡️ → ⬇️ → ⬅️</div>`)];
   const p=ex&&parse(ex);if(p&&p.k&&fig('nvrRotate',{k:'L'})){const k=p.k==='L'?'flag':'L',d=p.d===2?6:2,st=(p.st+3)%8;
    out.push(B(`Let me show you one. Watch ${PART[k]} from shape 1 to shape 2: it turns a quarter turn ${dirOf(d)}.`,seqPic(k,st,d,4)),
     B(`It turns the same way every time, so shape 5 is shape 4 turned a quarter turn ${dirOf(d)} once more.`,seqPic(k,st,d,5)))}
   else out.push(B('Let me show you one. Up, left, down: each arrow turns a quarter turn anticlockwise, so next it points right.',`<div style="font-size:48px">⬆️ ⬅️ ⬇️ ➡️</div>`));
   const t=tapOf(ex,'Not that one. Follow one part of the shape: which way does it turn each time?');if(t)out.push(t);return out},
  cue:'Follow one part of the shape from shape 1 to shape 2. How far does it turn, and which way?',
  why:T.mcs([['Which way is clockwise?','The way the hands of a clock move',['The opposite way to clock hands','Straight up'],'Clockwise follows the clock hands: 12, 3, 6, 9.'],
   ['An arrow pointing up turns a half turn. Where does it point?','Down',['Right','Up'],'A half turn is two quarter turns, so the arrow faces the opposite way.'],
   ['An arrow pointing up turns a quarter turn anticlockwise. Where does it point now?','Left',['Right','Down'],'Anticlockwise goes against the clock hands, from 12 back towards 9, so up turns to left.'],
   ['How many quarter turns make a whole turn?','4',['2','3'],'Four right angles make a whole turn, back to where you started.']])});}

/* ================= r4mach: number machines, Year 4 ================= */
{const key='K:a-rsn:r4mach';
 const parse=it=>{const s=strip(it&&it.say).replace(/−/g,'-');const m=s.match(/× (\d+) then ([+-]) (\d+)/)||[];const a=+m[1],plus=m[2]==='+',b=+m[3];
  const f=s.match(/if (\d+) goes in/);if(f){const x=+f[1],p=x*a;return{fwd:true,a,b,plus,x,p,y:plus?p+b:p-b}}const y=+(s.match(/(\d+) came out/)||[])[1];const p=plus?y-b:y+b;return{fwd:false,a,b,plus,y,p,x:p/a}};
 const sg=pl=>pl?'+':'−';
 const walk=it=>{const {fwd,a,b,plus,x,p,y}=parse(it);
  if(fwd)return[B(`Do the steps in order: first × ${a}, then ${sg(plus)} ${b}. Do not add all the numbers together. First step: ${x} × ${a} = ${p}.`,C([String(x),`× ${a}`,String(p)])),
   B(`Second step: ${p} ${sg(plus)} ${b}. Work it out.`,C([String(p),`${sg(plus)} ${b}`,'?'])),
   RV(`${p} ${sg(plus)} ${b} = ${y}. Out comes ${y}.`,C([String(x),`× ${a}`,String(p),`${sg(plus)} ${b}`,`<b>${y}</b>`]))];
  return[B(`Work backwards from ${y}. Undo the last step first: the machine did ${sg(plus)} ${b}, so do the opposite, ${sg(!plus)} ${b}. ${y} ${sg(!plus)} ${b} = ${p}.`,C([String(y),`${sg(!plus)} ${b}`,String(p)])),
   B(`Now undo × ${a} with ÷ ${a}: ${p} ÷ ${a}. Careful: ${p} is only halfway back, so it is not the answer.`,C([String(p),`÷ ${a}`,'?'])),
   RV(`${p} ÷ ${a} = ${x}. So ${x} went in. Check: ${x} × ${a} = ${p}, and ${p} ${sg(plus)} ${b} = ${y}.`,C([String(y),`${sg(!plus)} ${b}`,String(p),`÷ ${a}`,`<b>${x}</b>`]))]};
 /* spot the mistake: one wrong step, and the step after it follows from it, so only one step is wrong */
 const spot=()=>{const a=2+Math.floor(Math.random()*8),x=2+Math.floor(Math.random()*9),plus=Math.random()<.5,b=1+Math.floor(Math.random()*Math.min(12,x*a-2)),p=x*a,y=plus?p+b:p-b;
  const bad=Math.random()<.5?0:1;const d=Math.random()<.5?1:-1;const p1=bad===0?p+d:p,y1=plus?p1+b:p1-b,y2=bad===1?y1+d:y1;
  const L=[`First step: ${x} × ${a} = ${p1}.`,`Second step: ${p1} ${sg(plus)} ${b} = ${y2}. Out comes ${y2}.`];
  return{say:'Spot the mistake! Which step went wrong?',html:`<div style="font-size:22px;margin-bottom:8px">A machine does × ${a} then ${sg(plus)} ${b}. ${x} goes in.</div><ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${L.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`,
   opts:['Step 1','Step 2','No mistake'],ans:bad,why:bad===0?`Step 1 should be ${x} × ${a} = ${p}. Then step 2 is ${p} ${sg(plus)} ${b} = ${y}.`:`Step 1 is right: ${x} × ${a} = ${p}. Step 2 should be ${p} ${sg(plus)} ${b} = ${y}.`}};
 T.fix(key,{walk,
  lesson:ex=>{const out=[
   B('A number machine does its steps in order. In goes a number, it goes through each step, and out comes the answer.',C(['5','× 3','15','+ 2','17']),{say:'A number machine does its steps in order. In goes a number, it goes through each step, and out comes the answer. 5 goes in. 5 times 3 is 15. Then 15 plus 2 is 17. Out comes 17.'}),
   B('To work backwards, start from what came out and undo the LAST step first. Each step has an opposite: take away undoes add, and divide undoes times.',C(['17','− 2','15','÷ 3','5']),{say:'To work backwards, start from what came out and undo the last step first. Each step has an opposite: take away undoes add, and divide undoes times. 17 take away 2 is 15. Then 15 divided by 3 is 5. So 5 went in.'})];
   const W=ex&&other(key,ex,w=>/goes in/.test(w.say)===/goes in/.test(ex.say));
   if(W)out.push(B(`Let me show you one. ${strip(W.say)}`,`<div class="tv-big" style="font-size:28px">${esc(strip(W.say))}</div>`),...walk(W).map(x=>Object.assign({},x,{reveal:false})));
   const t=tapOf(ex,'Not that one. Do the steps in order, or undo them from the last one.',`<div class="tv-big" style="font-size:28px">${esc(strip(ex&&ex.say||''))}</div>`);if(t)out.push(t);return out},
  cue:it=>{const {fwd,a,b,plus,y}=parse(it);return fwd?`Do the steps in order: first × ${a}, then ${sg(plus)} ${b}.`:`Work backwards from ${y}: undo ${sg(plus)} ${b} first, then undo × ${a}.`},
  why:[...T.mcs([['To work a machine backwards, what do you undo first?','The last step',['The first step','Nothing: just guess'],'Like taking off your shoes before your socks: undo the last thing first.'],
   ['What is the opposite of × 4?','÷ 4',['− 4','+ 4'],'Dividing by 4 undoes multiplying by 4.'],
   ['A machine does × 3 then + 6. 21 came out. Ben divides first: 21 ÷ 3 = 7, then 7 − 6 = 1. What went wrong?','He undid the first step first; he should take away 6 first',['He should have added 6','Nothing: 1 went in'],'Undo the last step first: 21 − 6 = 15, then 15 ÷ 3 = 5. Check: 5 × 3 = 15, and 15 + 6 = 21.']]),spot]});}

/* ================= r4code: letter-number codes, Year 4 ================= */
{const key='K:a-rsn:r4code';
 const LM=[5,10,15,20,25];
 const near=n=>LM.reduce((p,q)=>Math.abs(q-n)<Math.abs(p-n)?q:p);
 const lmk=c=>{const n=P(c)+1,m=near(n),dd=n-m;return dd===0?`${c} is ${n}, a landmark`:Math.abs(dd)>2?`${c} is ${n}`:`${c} is ${n} (${Math.abs(dd)} ${dd>0?'after':'before'} ${AB[m-1]}, ${m})`};
 const lmn=n=>{const c=AB[n-1],m=near(n),dd=n-m;return dd===0?`${n} is ${c}, a landmark`:Math.abs(dd)>2?`${n} is ${c}`:`${n} is ${c} (${Math.abs(dd)} ${dd>0?'after':'before'} ${AB[m-1]}, ${m})`};
 const walk=it=>{const s=strip(it.say);const f=s.match(/What is (\w+)\?/);
  const once=(xs,fn)=>{const seen={};return xs.map(x=>{const t=seen[x]?`${fn(x).split(' (')[0].replace(', a landmark','')} again`:fn(x);seen[x]=1;return t})};
  if(f){const w=f[1],ns=w.split('').map(c=>P(c)+1);
   return[B('Find each letter\'s place in the alphabet, one letter at a time. Use the landmarks: E 5, J 10, O 15, T 20, Y 25.',abc(mkm('EJOTY'))),
    B(`First letter: ${lmk(w[0])}. Every choice begins with ${ns[0]}, so you must check every letter. Now do ${and(w.slice(1).split(''))}.`,abc(mkm(w))),
    RV(`${once(w.split(''),lmk).join('. ')}. So ${w} is ${ns.join(', ')}.`,C(w.split('').map((c,i)=>`${c} = ${ns[i]}`)))]}
  const ns=T.nums((s.match(/word is ([\d, ]+)\?/)||[])[1]||'');const w=ns.map(n=>AB[n-1]).join('');
  return[B('Turn each number into its letter, one number at a time. Use the landmarks: E 5, J 10, O 15, T 20, Y 25.',abc(mkm('EJOTY'))),
   B(`First number: ${lmn(ns[0])}. Every choice begins with ${w[0]}, so you must do every number. Now do ${and(ns.slice(1).map(String))}.`),
   RV(`${once(ns,lmn).join('. ')}. The word is ${w}.`,C(ns.map((n,i)=>`${n} = ${w[i]}`)))]};
 T.fix(key,{walk,
  lesson:ex=>{const out=[
   B('In this code, each letter is its place in the alphabet: A is 1, B is 2, C is 3, all the way to Z, which is 26.',abc(mkm('ABCZ'))),
   B('Landmarks save counting from A every time: E is 5, J is 10, O is 15, T is 20, Y is 25. Count on or back from the nearest one. R is 2 before T, so R is 18.',C(['E 5','J 10','O 15','T 20','Y 25'])),
   B('Letters to numbers: SKY. S is 1 before T, so 19. K is 1 after J, so 11. Y is a landmark, 25. So SKY is 19, 11, 25.',C(['S = 19','K = 11','Y = 25'])),
   B('Numbers to letters: 23, 9, 14. 23 is 2 before Y, so W. 9 is 1 before J, so I. 14 is 1 before O, so N. The word is WIN.',C(['23 = W','9 = I','14 = N'])),
   B('The choices often begin the same way, so decode every number or letter, not just the first one.')];
   const t=tapOf(ex,'Not that one. Do every letter, using the landmarks.',`<div class="tv-big" style="font-size:28px">${esc(strip(ex&&ex.say||''))}</div>`);if(t)out.push(t);return out},
  cue:it=>/What is \w+\?/.test(strip(it&&it.say))?'Find each letter\'s number, one by one. Landmarks: E 5, J 10, O 15, T 20, Y 25.':'Turn each number into its letter, one by one. Landmarks: E 5, J 10, O 15, T 20, Y 25.',
  why:T.mcs([['Why is it useful to know that J is 10?','You can count on or back from it instead of from A',['J is the most common letter','Every word has a J'],'Landmarks like E 5, J 10 and O 15 save counting all the way from A.'],
   ['If A is 1, what is E?','5',['4','6'],'A 1, B 2, C 3, D 4, E 5.'],
   ['Why must you decode every number, not just the first?','Words like CUP and CUT begin the same, so a later number decides',['The first number is always wrong','It makes the word longer'],'CUP is 3, 21, 16 and CUT is 3, 21, 20: only the last number is different.']])});}

/* ================= r4hid: hidden words, Year 4 ================= */
{const key='K:a-rsn:r4hid';
 const lo=x=>x.toLowerCase().replace(/[^a-z]/g,'');
 const find=(s,w)=>{const ws=s.split(' ');const own=[];ws.forEach((x,i)=>lo(x).split('').forEach(()=>own.push(i)));const j=ws.map(lo).join('');
  let at=-1;for(let i=j.indexOf(w);i>=0;i=j.indexOf(w,i+1))if(own[i]!==own[i+w.length-1]){at=i;break}if(at<0)at=Math.max(0,j.indexOf(w));
  let k=0;const hi=s.split('').map(ch=>{if(!/[a-z]/i.test(ch))return esc(ch);const on=k>=at&&k<at+w.length;k++;return on?`<b>${esc(ch)}</b>`:esc(ch)}).join('');
  return{ws,j,hi,pair:ws.slice(own[at],own[at+w.length-1]+1).map(lo).join(' ')}};
 const walk=it=>{const s=(strip(it.say).match(/"(.+)"/)||[])[1]||'';const w=A(it).toLowerCase();const {ws,j,hi,pair}=find(s,w);
  return[B('Read the letters with the gaps taken out.',`<div style="font-size:26px;letter-spacing:2px">${esc(j)}</div>`),
   B('Now look at each gap in turn: the end of one word and the start of the next. Which choice crosses a gap? A whole word, or a word sitting inside one word, does not count.',`<div style="font-size:26px">${ws.map(esc).join(' <span style="color:#c0262d">|</span> ')}</div>`),
   RV(`"${pair}" hides ${w}: the letters ${w.split('').join('-')} cross the gap. The answer is ${w}.`,card(hi),{say:`${pair} hides ${w}. The letters ${spell(w)} cross the gap. The answer is ${w}.`})]};
 T.fix(key,{walk,
  lesson:ex=>[
   B('A hidden word starts near the end of one word and carries on into the next word. It crosses the gap.',card('Gra<b>b it</b> now.')),
   B('Read along with the gaps taken out: grabitnow. Then look across each gap. "grab it" gives b-i-t, so the hidden word is bit.',C(['grab | it','b + it = bit']),{say:'Read along with the gaps taken out: grab it now. Then look across each gap. Grab it gives b, i, t, so the hidden word is bit.'}),
   B('Careful: a whole word, like "now", does not count. Nor does a word that sits inside one word, like "ant" inside "want". A hidden word always crosses a gap.'),
   fixedTap('Your turn! Find the word hidden across two words: "Rob owns a cat."',card('Rob owns a cat.'),['bow','own','cat','owns'],'bow','Not that one. It must cross a gap: the end of one word and the start of the next.')],
  cue:'Take the gaps out and read along. Find a word that crosses from the end of one word into the next.',
  why:T.mcs([['Where do hidden words hide?','Across the gap between two words',['Only at the start of the sentence','Inside one long word'],'The hidden word uses the end of one word and the start of the next.'],
   ['In "Rob owns a cat", why is "own" not the hidden word?','It sits inside one word, "owns", and does not cross a gap',['It is too short','It is at the start of the sentence'],'"Own" is inside "owns". A hidden word must use the end of one word and the start of the next, like b-o-w in "Rob owns".']])});}

/* ================= r4mat: shape grids (shape along the row, colour down the column), Year 4 ================= */
{const key='K:a-rsn:r4mat';
 const MCOL={red:'#e56b6f',blue:'#6a9be0',green:'#5cb85c',orange:'#f08a24'};
 const gridPic=(rows,cols,gap,fill)=>`<div class="ac-pic">${fig('nvrGrid',{grid:rows.map((r,i)=>r.map((s,j)=>gap&&i===gap[0]&&j===gap[1]&&!fill?null:{s,c:MCOL[cols[j]]}))})}</div>`;
 const walk=it=>{const g=it.g;
  if(g){const {rows,cols,mi,mj}=g,ans=rows[mi][mj],col=cols[mj],have=rows[mi].filter((_,j)=>j!==mj);
   return[B(`Find the gap: row ${mi+1}, column ${mj+1}. Look along row ${mi+1}: it has a ${have[0]} and a ${have[1]}. Which of the grid's three shapes is missing from it?`,it.html),
    B(`Now look down column ${mj+1}: what colour are its shapes? The answer is the missing shape in that colour. Careful: one choice is the right shape in the wrong colour.`,it.html),
    RV(`Row ${mi+1} is missing the ${ans}, and column ${mj+1} is all ${col}. So the answer is the ${col} ${ans}.`,gridPic(rows,cols,[mi,mj],true))]}
  /* the plain emoji grid (only when the drawn grid is not available) */
  const rows=String(it.html||'').replace(/<div[^>]*>|<\/div>/g,'').split('<br>').map(r=>strip(r).split(' ').filter(Boolean));const top=rows[0],bot=rows[2]||[];const miss=top.find(x=>!bot.includes(x))||A(it);
  return[B('Each row has one of each shape. Look at the top row: it shows all three shapes.',it.html),
   B('The bottom row already has two of them. Which shape from the top row is missing?',it.html),
   RV('That shape is missing from the bottom row and from the last column, so it is the answer.',`<div style="font-size:44px">${miss}</div>`)]};
 T.fix(key,{walk,
  lesson:ex=>{const R=[['circle','square','triangle'],['square','triangle','circle'],['triangle','circle','square']],CL=['red','blue','green'];const out=[
   B('In a shape grid, rows go across (row 1 is at the top) and columns go down (column 1 is on the left). Here each row has one of each shape: a circle, a square and a triangle.',gridPic(R,CL)),
   B('And each column has its own colour: red, blue, green. Two rules work at once: the row tells you the shape, and the column tells you the colour.',gridPic(R,CL))];
   const W=ex&&ex.g&&other(key,ex,w=>!!w.g);
   if(W)out.push(B('Let me show you one.',W.html),...walk(W).map(x=>Object.assign({},x,{reveal:false})));
   const t=tapOf(ex,'Not that one. Use the row for the shape and the column for the colour.');if(t)out.push(t);return out},
  cue:it=>it&&it.g?`Look along row ${it.g.mi+1} for the shape, and down column ${it.g.mj+1} for the colour.`:'Look along the row and down the column. Which shape is missing from both?',
  why:T.mcs([['Why can the missing shape not be one already in its row?','Each row has one of each shape, with no repeats',['Shapes can repeat','Rows do not matter'],'The rule is one of each shape in every row, so the missing one is the shape the row does not have yet.'],
   ['In these grids, why must you look down the column too?','The column tells you the colour',['The column tells you nothing','To count the squares'],'The row gives the shape, but every shape in a column is the same colour, so the column gives the colour.']])});}

/* ================= r5pair: letter pairs, Year 5 ================= */
{const key='K:a-rsn:r5pair';
 const stp=(a,c)=>{let d=(P(c)-P(a)+26)%26;if(d>13)d-=26;return d};
 const mv=d=>d>0?`go forward ${d}`:`go back ${-d}`;
 const wr=(xs,d)=>xs.some(c=>P(c)+d>25||P(c)+d<0)?(d>0?' Past Z, go round to A.':' Back past A, go round to Z.'):'';
 const parse=it=>{const ps=strip(it.html).split(/\s+/).filter(x=>/^[A-Z]{2}$/.test(x)).slice(0,4);const f=ps.map(x=>x[0]),s=ps.map(x=>x[1]);const da=stp(f[0],f[1]),db=stp(s[0],s[1]);return{ps,f,s,da,db,nf:Lt(P(f[3])+da),ns:Lt(P(s[3])+db)}};
 const sp=x=>x.split('').join(' ');
 const walk=it=>{const {ps,f,s,da,db,nf,ns}=parse(it);
  return[B(`First letters only: ${f.join(', ')}. They ${mv(da)} each time.${wr(f,da)}`,abc(mkm(f.join('')))),
   B(`Second letters only: ${s.join(', ')}. They ${mv(db)} each time.${wr(s,db)} Keep the two patterns apart: do not mix them up. Now use both rules on the last pair, ${ps[3]}.`,abc(mkm(s.join(''))),{say:spk(`Second letters only: ${s.join(', ')}. They ${mv(db)} each time.${wr(s,db)} Keep the two patterns apart: do not mix them up. Now use both rules on the last pair, ${sp(ps[3])}.`)}),
   RV(`First letter: count ${da>0?'on':'back'} ${Math.abs(da)} from ${f[3]} to get ${nf}. Second letter: count ${db>0?'on':'back'} ${Math.abs(db)} from ${s[3]} to get ${ns}. The next pair is ${nf}${ns}.`,C([...ps,`<b>${nf}${ns}</b>`]),{say:`First letter: count ${da>0?'on':'back'} ${Math.abs(da)} from ${f[3]} to get ${nf}. Second letter: count ${db>0?'on':'back'} ${Math.abs(db)} from ${s[3]} to get ${ns}. The next pair is ${nf} ${ns}.`})]};
 T.fix(key,{walk,
  lesson:ex=>{const out=[
   B('Letter pairs follow two patterns at once. Follow the first letters on their own, then the second letters on their own.',C(['AZ','BY','CX','DW']),{say:'A Z, B Y, C X, D W. Letter pairs follow two patterns at once. Follow the first letters on their own, then the second letters on their own.'}),
   B('First letters: A, B, C, D go forward 1. Second letters: Z, Y, X, W go back 1. So the next pair is EV.',C(['A B C D → E','Z Y X W → V']),{say:'First letters: A, B, C, D go forward 1. Second letters: Z, Y, X, W go back 1. So the next pair is E V.'}),
   B('The alphabet goes round in a circle. Going forward past Z, go round to A: X, Y, Z, A, B. Going back past A, go round to Z: C, B, A, Z, Y.',abc(mkm('XYZABC')))];
   const W=ex&&(other(key,ex,w=>{const p=parse(w);return /round/.test(wr(p.s,p.db))})||other(key,ex));
   if(W)out.push(B('Let me show you one.',W.html),...walk(W).map(x=>Object.assign({},x,{reveal:false})));
   const t=tapOf(ex,'Not that one. Follow the first letters, then the second letters, on their own.');if(t)out.push(t);return out},
  cue:'Follow the first letters on their own, then the second letters on their own. How far does each one move, and which way?',
  why:T.mcs([['How should you solve a letter-pair series?','Follow the first letters and the second letters separately',['Read each pair as a word','Only look at the last pair'],'Each position has its own pattern, so split them up.'],
   ['Counting on 1 from Z, which letter comes next?','A',['Y','B'],'The alphabet goes round in a circle: after Z comes A again.'],
   ['Going back 2 from A, which letter do you reach?','Y',['Z','C'],'One back from A is Z, and two back is Y.']])});}

/* ================= r5brk: number rules in brackets, Year 5 ================= */
{const key='K:a-rsn:r5brk';
 const RULES=[['add them',(x,y)=>x+y,(x,y)=>`${x} + ${y}`],['multiply them',(x,y)=>x*y,(x,y)=>`${x} × ${y}`],['double the first, then add the second',(x,y)=>2*x+y,(x,y)=>`${x} × 2 + ${y}`]];
 const parse=it=>{const t=strip(it.html);const rows=[...t.matchAll(/(\d+) \(\s*(\d+|\?)\s*\) (\d+)/g)].map(m=>[+m[1],m[2],+m[3]]);const ans=+A(it);const [r1,r2,r3]=rows;
  const fits=R=>R[1](r1[0],r1[2])===+r1[1]&&R[1](r2[0],r2[2])===+r2[1];const rule=RULES.find(R=>fits(R)&&R[1](r3[0],r3[2])===ans)||RULES.find(fits)||RULES[0];return{r1,r2,r3,rule,ans}};
 const walk=it=>{const {r1,r2,r3,rule}=parse(it);const tries=[];let fake=null;
  for(const R of RULES){const v=R[1](r1[0],r1[2]);tries.push(`${R[2](r1[0],r1[2])} = ${v} ${v===+r1[1]?'✓':'✗'}`);if(v===+r1[1]&&R!==rule&&!fake)fake=R;if(R===rule)break}
  const v2=rule[1](r2[0],r2[2]);
  return[B(`Line 1 is ${r1[0]} (${r1[1]}) ${r1[2]}. Try the rules until one makes ${r1[1]}: ${tries.join('; ')}.`,V.steps(tries)),
   B(`${fake?`${cap(fake[0])} worked on line 1, but check line 2: ${fake[2](r2[0],r2[2])} = ${fake[1](r2[0],r2[2])}, not ${r2[1]}. So that rule is out. `:''}Check the rule on line 2: ${rule[2](r2[0],r2[2])} = ${v2} ✓. The rule is: ${rule[0]}. Now use it on line 3, ${r3[0]} and ${r3[2]}.`),
   RV(`Line 3: ${rule[2](r3[0],r3[2])} = ${rule[1](r3[0],r3[2])}. The missing number is ${rule[1](r3[0],r3[2])}.`,card(`${r1[0]} (${r1[1]}) ${r1[2]}`,`${r2[0]} (${r2[1]}) ${r2[2]}`,`${r3[0]} (<b>${rule[1](r3[0],r3[2])}</b>) ${r3[2]}`))]};
 T.fix(key,{walk,
  lesson:ex=>{const out=[
   B('The middle number in the brackets is made from the two outside numbers, by the same rule on every line.',card('3 (7) 4','5 (11) 6','2 ( ? ) 8')),
   B('Try a rule on line 1. Add them: 3 + 4 = 7 ✓. Check line 2: 5 + 6 = 11 ✓. The rule works on both lines, so use it on line 3: 2 + 8 = 10.',C(['3 + 4 = 7 ✓','5 + 6 = 11 ✓','2 + 8 = 10'])),
   B('Rules to try, in this order: add them; multiply them; double the first, then add the second. Always check line 2 before you use a rule.',C(['add','multiply','double the first, add the second']))];
   const W=ex&&(other(key,ex,w=>parse(w).rule!==RULES[0])||other(key,ex));
   if(W)out.push(B('Here is a new puzzle, a harder one.',W.html),...walk(W).map(x=>Object.assign({},x,{reveal:false})));
   const t=tapOf(ex,'Not that one. Find a rule that works on line 1 AND line 2, then use it on line 3.');if(t)out.push(t);return out},
  cue:'Try a rule on line 1: add, multiply, or double the first and add the second. Check it on line 2, then use it on line 3.',
  why:T.mcs([['Why check your rule on the second line too?','A rule might fit one line by luck',['The second line is always wrong','To make it take longer'],'2 (4) 2 fits both adding and multiplying, so a second line shows which rule is real.'],
   ['In 4 (13) 5, which rule works?','Double the first, then add the second',['Add them','Multiply them'],'4 + 5 = 9, no. 4 × 5 = 20, no. 4 × 2 + 5 = 13, yes.']])});}
})();
