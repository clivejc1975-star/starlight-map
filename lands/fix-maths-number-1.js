/* audit 7 Dec 2026: fixes for the units in packet maths-number-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   The adding ladder (Bunny Meadow) and the taking-away ladder up to two-digit across ten (Moonlight Pond).
   Every unit: a worked example with its own numbers (fully worked), then her own question with the method stopping one step short,
   then a TAP; a walk-through about THIS question that never states the answer before the reveal; a short cue; why-questions about the unit's idea. */
(function(){const T=TEACH;
const V=T.v,strip=T.strip;
/* speech: symbols said as words, so a UK voice reads the maths naturally */
const SP=s=>strip(s).replace(/…\?/g,'?').replace(/(\d+) \+ \? = (\d+)/g,'$1 add what makes $2').replace(/(\d+) − \? = (\d+)/g,'$1 take away what leaves $2')
 .replace(/ \+ /g,' add ').replace(/ − /g,' take away ').replace(/ = /g,' is ');
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const pl=(n,one,many)=>`${n} ${n===1?one:many}`;
const TN=n=>pl(n,'ten','tens'),ON=n=>pl(n,'one','ones');
const fl10=x=>Math.floor(x/10)*10,ce10=x=>Math.ceil(x/10)*10;
const seq=(from,n,step)=>Array.from({length:n},(_,i)=>from+step*(i+1));
const bun=n=>n===1?'bunny':'bunnies',duck=n=>n===1?'duckling':'ducklings';
const plus='<span style="font-size:40px">+</span>';
const frame=(n,e,gone)=>V.emo(Array.from({length:10},(_,i)=>i<n?e:(gone||'⬜')),10,{w:300});
/* her own example: never the worked example, never the question on screen */
const fresh=(key,ex,bad)=>{const g=T.genFor(key);let cur=null;try{cur=T.ladItem()}catch(e){}
 const same=(x,y)=>!!(x&&y&&x.a===y.a&&x.b===y.b&&x.c===y.c);const ok=e=>e&&!e.__why&&!bad(e)&&!same(e,cur);
 if(ok(ex))return ex;if(!g)return ex;for(let i=0;i<80;i++){const e=g();if(ok(e))return e}return ex};
/* the TAP at the end of a lesson: she works it out herself */
const tap=(q,a,step,ask)=>{const o=opts(a,step||1);return{text:/\?/.test(q)?`So ${q}. The missing number is…?`:`So ${q} is…?`,say:SP(ask||`So what is ${q}? You choose!`),html:V.big(q),tap:{opts:o.map(String),ans:o.indexOf(a),no:'Not that one. Look at the steps again.'}}};
const les=(key,intro,bad,turn)=>ex=>{const out=intro.map(x=>typeof x==='string'?b(x):x);ex=fresh(key,ex,bad);if(!ex)return out;return out.concat(turn(ex))};
/* spot the mistake: a worked chain with the question shown. Exactly one step is false; the steps after it are worked
   correctly from the wrong number, so only one step can be "the step that went wrong". */
const mistake=(key,chain)=>()=>{const g=T.genFor(key);let c=null;for(let i=0;i<80&&!c;i++){const it=g();const x=it&&!it.__why&&chain(it);if(x&&x.hops.length>=2)c=x}
 if(!c)return null;const k=Math.floor(Math.random()*c.hops.length);let cur=c.start;const L=[];let fx='';
 c.hops.forEach(([op,n],i)=>{const right=op==='+'?cur+n:cur-n;let r=right;if(i===k){const d=n>=10&&n%10===0?10:1;r=Math.random()<.5&&right-d>=0?right-d:right+d;fx=`${cur} ${op} ${n} is ${right}, not ${r}.`}
  L.push(`${cur} ${op} ${n} = ${r}`);cur=r});
 const opts=L.map((_,i)=>'Step '+(i+1));
 return{big:`Spot the mistake in ${c.q}. Which step went wrong?`,say:SP(`Spot the mistake in ${c.q}. Which step went wrong?`),html:`<div style="font-size:24px;margin-bottom:8px">Spot the mistake in <b>${c.q}</b></div><ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${L.map(t=>`<li>${t}</li>`).join('')}</ol>`,
  opts,ans:k,why:`Step ${k+1} is wrong: ${fx}${k<L.length-1?' The steps after it are worked out from the wrong number.':''}`}};
const why=(list,mk)=>{const w=T.mcs(list).map(g=>()=>{const q=g();return Object.assign(q,{big:q.say,say:SP(q.say)})});if(mk)w.push(()=>mk()||w[0]());return w};
const fix=(key,spec)=>T.fix(key,spec);

/* =========================== ADDING =========================== */
/* ---- Add within 5 (Reception): count all ---- */
{const K='L:add:Add within 5';
const two=(a,c)=>V.emo('🐰',a)+plus+V.emo('🐰',c);
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Adding means putting groups together, then counting them all.',
  b('Here are 2 bunnies. 1 more hops in.',two(2,1)),
  b('Touch each one and count: 1, 2, 3. So 2 + 1 = 3.',V.steps(['🐰 1','🐰 2','🐰 3']))],
  e=>e.a===2&&e.b===1,
  e=>[b(`Your turn: ${e.a} ${bun(e.a)}, and ${e.b} more ${e.b===1?'hops':'hop'} in.`,two(e.a,e.b)),
   b('Put them together. Touch each one and count them all.',V.emo('🐰',e.a+e.b)),tap(`${e.a} + ${e.b}`,e.a+e.b)]),
 walk:it=>[b(`${it.a} ${bun(it.a)}, and ${it.b} more ${it.b===1?'hops':'hop'} in. Put them all together.`,two(it.a,it.b)),
  b('Touch each bunny. Count them all.',V.emo('🐰',it.a+it.b)),
  rv(`${it.a} add ${it.b} makes ${it.a+it.b}. The last number you said was ${it.a+it.b}.`,V.steps(Array.from({length:it.a+it.b},(_,i)=>'🐰 '+(i+1)))+V.big(`${it.a} + ${it.b} = ${it.a+it.b}`))],
 cue:it=>`Touch and count all the bunnies: the ${it.a} and the ${it.b} more.`,
 why:why([['Do we count each bunny once?','Yes, once',['No, two times'],'One touch for each bunny. Then we do not miss one.'],
  ['1 + 3 makes 4. What does 3 + 1 make?','4',['3','5'],'1 and 3 make 4. 3 and 1 make 4 too.'],
  ['We count the bunnies: 1, 2, 3, 4. How many bunnies?','4',['1','2'],'The last number you say is how many. That is 4.']])})}

/* ---- Add within 10 (Reception): count on from the bigger number ---- */
{const K='L:add:Add within 10';
const BS=it=>[Math.max(it.a,it.b),Math.min(it.a,it.b)];
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Put the bigger number in your head. Count on the small one.',
  b('5 + 2: put 5 in your head. Count on 2: 6, 7. So 5 + 2 = 7.',V.nl(0,10,[[5,6],[6,7]],{marks:[5]})),
  'Do not count the 5 again. Start counting with the next number, 6.'],
  e=>e.a+e.b===7&&Math.min(e.a,e.b)===2,
  e=>{const [g,s]=BS(e);return[b(`Your turn: ${e.a} + ${e.b}. ${e.a===e.b?`Both numbers are ${g}. Put ${g} in your head.`:`Which number is bigger? Put ${g} in your head.`}`,V.nl(0,10,[],{marks:[g]})),
   b(`Now count on ${s}. Say one number for each jump.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const [g,s]=BS(it);const l=seq(g,s,1);return[b(`${it.a} + ${it.b}. Put ${g} in your head.`,V.nl(0,10,[],{marks:[g]})),
  b(`Now count on ${s}. The next number is after ${g}.`,V.nl(0,10,[],{marks:[g]})),
  rv(`Count on ${s}: ${l.join(', ')}. You land on ${it.a+it.b}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.nl(0,10,l.map(x=>[x-1,x]),{marks:[g]}))]},
 cue:it=>{const [g,s]=BS(it);return `Put ${g} in your head. Count on ${s}.`},
 why:why([['2 + 6. Which number do we start at?','6',['2','10'],'6 is bigger. Start at 6, then count on 2.'],
  ['6 + 3. Put 6 in your head. What do you say next?','7',['6','3'],'6 is in your head. So say 7, 8, 9.'],
  ['7 + 2 makes 9. What does 2 + 7 make?','9',['8','10'],'Swap the numbers. You get the same answer.']])})}

/* ---- Number bonds to 10 (Reception): the empty spaces in a ten frame ---- */
{const K='L:add:Number bonds to 10';
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['This is a ten frame. It has 10 spaces.','Two numbers can make 10. We call that a number bond.',
  b('7 bunnies fill 7 spaces. Count the empty spaces: 1, 2, 3. So 7 and 3 make 10.',frame(7,'🐰'))],
  e=>e.a===7||e.a===3,
  e=>[b(`Your turn: ${e.a} ${bun(e.a)} ${e.a===1?'is':'are'} in the frame. Touch and count the empty spaces.`,frame(e.a,'🐰')),
   tap(`${e.a} + ? = 10`,e.b,1,`So what number goes with ${e.a} to make 10? You choose!`)]),
 walk:it=>[b(`${it.a} ${bun(it.a)} ${it.a===1?'is':'are'} in the ten frame. The empty spaces show how many more make 10.`,frame(it.a,'🐰')),
  b('Touch each empty space and count. Count only the empty spaces, not the bunnies.',frame(it.a,'🐰')),
  rv(`Count the gaps: ${Array.from({length:it.b},(_,i)=>i+1).join(', ')}. So ${it.a} + ${it.b} = 10.`,V.big(`${it.a} + ${it.b} = 10`))],
 cue:it=>`${it.a} ${bun(it.a)} in the frame. Count the empty spaces.`,
 why:why([['7 bunnies are in the ten frame. How many more make 10?','3',['7','10'],'Count the empty spaces: 1, 2, 3. 7 and 3 make 10.'],
  ['3 and 7 make 10. What do 7 and 3 make?','10',['4','11'],'Swap the numbers. They still make 10.'],
  ['6 bunnies are in the ten frame. How many spaces are empty?','4',['6','10'],'6 and 4 make 10. So 4 are empty.']])})}

/* ---- Doubles (Year 1) ---- */
{const K='L:add:Doubles';
const two=a=>V.emo('🐰',a,{w:300})+plus+V.emo('🐰',a,{w:300});
fix(K,{ans:it=>String(2*it.a),
 lesson:les(K,['Double means the same number again. Double 4 is 4 and 4 more.',
  b('Double 4: 4 bunnies and 4 more bunnies. Count them all: 8. So 4 + 4 = 8.',two(4)),
  b('Double 7: 7 is 5 and 2. Double 5 is 10. Double 2 is 4. 10 + 4 = 14.',V.steps(['7 = 5 + 2','5 + 5 = 10','2 + 2 = 4','10 + 4 = 14']))],
  e=>e.a===4||e.a===7,
  e=>{const a=e.a;const st=a<=5?[b(`Your turn: double ${a}. That is ${a} and ${a} more.`,two(a)),b('Count all the bunnies in both groups.')]
   :a<10?[b(`Your turn: double ${a}. Split ${a} into 5 and ${a-5}.`),b(`Double 5 is 10. Now double the ${a-5}, and add the two answers.`)]
   :[b('Your turn: double 10. 10 is 1 ten.'),b('Double 1 ten is how many tens? Then say it as a number.')];
   return st.concat([tap(`${a} + ${a}`,2*a,1,`So what is double ${a}? You choose!`)])}),
 walk:it=>{const a=it.a;
  if(a<=5)return[b(`Double ${a} means ${a} and ${a} more.`,two(a)),b(`Hold up ${a} ${a===1?'finger':'fingers'} on each hand. Count them all.`,two(a)),
   rv(`${a} and ${a} make ${2*a}. Double ${a} is ${2*a}.`,V.big(`${a} + ${a} = ${2*a}`))];
  if(a<10)return[b(`Double ${a} means ${a} + ${a}. Split each ${a} into 5 and ${a-5}.`,two(a)),b(`Double 5 is 10. Now double the ${a-5}. Then add them.`),
   rv(`10 and ${2*(a-5)} make ${2*a}. So double ${a} is ${2*a}.`,V.big(`${a} + ${a} = ${2*a}`))];
  return[b('Double 10 means 10 and 10 more. 10 is 1 ten.',V.big('10 + 10')),b('1 ten and 1 more ten. What number is that?'),
   rv('1 ten and 1 ten make 2 tens. 2 tens is 20. So double 10 is 20.',V.big('10 + 10 = 20'))]},
 cue:it=>{const a=it.a;return a<=5?`Double ${a}: count ${a} and ${a} more.`:a<10?`Split ${a} into 5 and ${a-5}. Double each part.`:'10 is 1 ten. Double the tens.'},
 why:why([['Double 5 is 10. What is double 6?','12',['10','11'],'6 is 1 more than 5. So add 1 and 1: 12.'],
  ['Is double 3 the same as 3 + 3?','Yes, it is 6',['No, it is 5','No, it is 33'],'Double means the same number again. 3 + 3 = 6.'],
  ['Tom doubles 4. He gets 6. Is he right?','No, it is 8',['Yes, it is 6','No, it is 5'],'Double 4 is 4 and 4 more. 4 + 4 = 8.']])})}

/* ---- Add within 20 (Year 1): keep the ten, add the ones ---- */
{const K='L:add:Add within 20';
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Teen numbers have 1 ten and some ones. Add to the ones.',
  b('13 is 1 ten and 3 ones. 3 + 4 = 7. So 13 + 4 = 17.',V.pv(13,2,0))],
  e=>e.a===13&&e.b===4,
  e=>{const o=e.a-10;return[b(`Your turn: ${e.a} + ${e.b}. ${e.a} is 1 ten and ${ON(o)}.`,V.pv(e.a,2,0)),b(`Add the ${e.b} to the ones. Keep the ten.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const o=it.a-10;return[b(`${it.a} + ${it.b}. ${it.a} is 1 ten and ${ON(o)}.`,V.pv(it.a,2,0)),
  b(`Add the ones: ${o} + ${it.b}. The ten stays.`,V.pv(it.a,2,0)),
  rv(`${o} + ${it.b} = ${o+it.b}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.big(`${it.a} + ${it.b} = ${it.a+it.b}`))]},
 cue:it=>`Keep the ten. Add ${it.b} to the ${ON(it.a-10)}.`,
 why:why([['13 + 4. Do we add 4 to the ten or the ones?','The ones',['The ten'],'3 ones and 4 ones make 7. The ten stays. That is 17.'],
  ['3 + 4 is 7. So what is 13 + 4?','17',['7','14'],'The ten stays. 1 ten and 7 ones is 17.'],
  ['14 is 1 ten and how many ones?','4',['1','14'],'14 is ten and 4 more. So it has 4 ones.']])})}

/* ---- Missing numbers to 20 (Year 1): count the jumps from the first number to the total ---- */
{const K='L:add:Missing numbers to 20';
const tot=it=>it.t||it.a+it.b;const lo=it=>Math.floor(it.a/5)*5,hi=it=>Math.ceil(tot(it)/5)*5;
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['Start at the first number. Count the jumps to the last one.',
  b('8 to 10 is 2. 10 to 13 is 3. So 8 + 5 = 13.',V.nl(5,15,[[8,10],[10,13]],{marks:[8]})),
  'Count the jumps, not the number you land on.'],
  e=>e.a===8&&tot(e)===13,
  e=>{const t=tot(e);return[b(`Your turn: ${e.a} + ? = ${t}. Start at ${e.a}. You need to get to ${t}.`,V.nl(lo(e),hi(e),[],{marks:[e.a,t]})),
   b(e.a<10?`Jump to 10 first, then on to ${t}. Add up the jumps.`:`Count the jumps from ${e.a} to ${t}.`),tap(`${e.a} + ? = ${t}`,e.b,1,'So what is the missing number? You choose!')]}),
 walk:it=>{const t=tot(it),cr=it.a<10;return[b(`${it.a} + ? = ${t}. How many jumps from ${it.a} to ${t}?`,V.nl(lo(it),hi(it),[],{marks:[it.a,t]})),
  b(cr?`Jump from ${it.a} to 10. Then jump from 10 to ${t}. Add the jumps.`:`Count on from ${it.a} to ${t}. Count each jump you make.`,V.nl(lo(it),hi(it),[],{marks:[it.a,t]})),
  rv(cr?`${it.a} to 10 is ${10-it.a}. 10 to ${t} is ${t-10}. So ${it.a} + ${it.b} = ${t}.`:`From ${it.a} to ${t} is ${it.b} jumps. So ${it.a} + ${it.b} = ${t}.`,
   V.nl(lo(it),hi(it),cr?[[it.a,10],[10,t]]:[[it.a,t]],{marks:[it.a]}))]},
 cue:it=>{const t=tot(it);return it.a<10?`Count on from ${it.a} to 10, then on to ${t}. Count the jumps.`:`Count on from ${it.a} to ${t}. Count the jumps.`},
 why:why([['8 + ? = 13. What are we looking for?','How many jumps',['The biggest number','The first number'],'Start at 8. Jump to 13. That is 5 jumps.'],
  ['9 + ? = 15. Which sum is right?','9 + 6 = 15',['9 + 15 = 24','15 + 6 = 21'],'9 and 6 more make 15.'],
  ['7 + ? = 12. We jump to 10 first. How far is it?','3',['10','5'],'7 to 10 is 3 jumps. Then 2 more to 12. That is 5.']])})}

/* ---- Cross ten (Year 2): make 10 first ---- */
{const K='L:add:Cross ten';
const P=it=>{const g=Math.max(it.a,it.b),s=Math.min(it.a,it.b),n=10-g;return{g,s,n,r:s-n}};
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Make 10 first. Take some from the small number to do it. Then add what is left.',
  b('8 + 5. Split 5 into 2 and 3. 8 + 2 = 10. 10 + 3 = 13.',V.nl(5,15,[[8,10],[10,13]],{marks:[8]}))],
  e=>e.a+e.b===13&&Math.max(e.a,e.b)===8,
  e=>{const p=P(e);return[b(`Your turn: ${e.a} + ${e.b}. Start with ${p.g}. How many does ${p.g} need to make 10?`,frame(p.g,'🐰')),
   b(`Split the ${p.s} into that many and the rest. Make 10, then add the rest.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const p=P(it);return[b(`${it.a} + ${it.b}. Start with the bigger number, ${p.g}. ${p.g} needs ${p.n} to make 10.`,frame(p.g,'🐰')),
  b(`Split ${p.s} into ${p.n} and ${p.r}. ${p.g} + ${p.n} = 10. Now add the ${p.r} that is left: do not forget it.`,V.nl(5,20,[[p.g,10]],{marks:[p.g]})),
  rv(`10 + ${p.r} = ${10+p.r}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.nl(5,20,[[p.g,10],[10,10+p.r]],{marks:[p.g]}))]},
 cue:it=>{const p=P(it);return `${p.g} needs ${p.n} to make 10. Take ${p.n} from the ${p.s}.`},
 why:why([['8 + 5. How many does 8 need to make 10?','2',['5','3'],'8 + 2 = 10. Then add the 3 that are left. That is 13.'],
  ['9 + 6. How do we split the 6?','1 and 5',['2 and 4','3 and 3'],'9 needs 1 to make 10. 5 are left. 10 + 5 = 15.']],
  mistake(K,it=>{const p=P(it);return{q:`${it.a} + ${it.b}`,start:p.g,hops:[['+',p.n],['+',p.r]]}}))})}

/* ---- Add tens (Year 2): tens add like ones ---- */
{const K='L:add:Add tens';
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Tens add just like ones. 3 + 4 = 7. So 3 tens + 4 tens = 7 tens.',
  b('30 is 3 tens. 40 is 4 tens. 3 + 4 = 7 tens. So 30 + 40 = 70.',V.big('3 tens + 4 tens = 7 tens'))],
  e=>e.a+e.b===70,
  e=>[b(e.a===e.b?`Your turn: ${e.a} + ${e.b}. How many tens are in each ${e.a}?`:`Your turn: ${e.a} + ${e.b}. How many tens in ${e.a}? How many tens in ${e.b}?`,V.chips([e.a,'+',e.b])),
   b('Add the tens. Then say the tens as a number.'),tap(`${e.a} + ${e.b}`,e.a+e.b,10)]),
 walk:it=>{const x=it.a/10,y=it.b/10,s=x+y;return[b(it.a===it.b?`${it.a} + ${it.b}. Each ${it.a} is ${TN(x)}.`:`${it.a} + ${it.b}. ${it.a} is ${TN(x)}. ${it.b} is ${TN(y)}.`,V.chips([TN(x),'+',TN(y)])),
  b(`Add the tens: ${TN(x)} + ${TN(y)}. Then say it as tens.`),
  rv(`${x} + ${y} = ${s}. That is ${TN(s)}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.big(`${it.a} + ${it.b} = ${it.a+it.b}`))]},
 cue:it=>`Count the tens: ${TN(it.a/10)} and ${TN(it.b/10)}. Add the tens.`,
 why:why([['3 + 4 = 7. So what is 30 + 40?','70',['7','700'],'3 tens and 4 tens make 7 tens. That is 70.'],
  ['Sam says 20 + 50 is 7. Is he right?','No, it is 70',['Yes, it is 7','No, it is 30'],'2 tens and 5 tens make 7 tens. 7 tens is 70.'],
  ['How many tens make 100?','10 tens',['100 tens','1 ten'],'Count in tens: 10, 20, 30, and on to 100. That is 10 tens.']])})}

/* ---- Two-digit + ones (Year 2): no new ten ---- */
{const K='L:add:Two-digit + ones';
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['42 has tens and ones. Add ones to the ones. The tens stay.',
  b('42 is 4 tens and 2 ones. 2 + 5 = 7. So 42 + 5 = 47.',V.pv(42,2,0))],
  e=>e.a===42&&e.b===5,
  e=>{const t=Math.floor(e.a/10),o=e.a%10;return[b(`Your turn: ${e.a} + ${e.b}. ${e.a} is ${TN(t)} and ${ON(o)}.`,V.pv(e.a,2,0)),b(`Add the ${e.b} to the ones. Keep the tens.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const t=Math.floor(it.a/10),o=it.a%10,s=it.a+it.b;return[b(`${it.a} + ${it.b}. ${it.a} is ${TN(t)} and ${ON(o)}.`,V.pv(it.a,2,0)),
  b(`Add the ones: ${o} + ${it.b}. The ${TN(t)} stay.`,V.pv(it.a,2,0)),
  rv(`${o} + ${it.b} = ${o+it.b}. So ${it.a} + ${it.b} = ${s}.`,V.big(`${it.a} + ${it.b} = ${s}`))]},
 cue:it=>`Keep the ${TN(Math.floor(it.a/10))}. Add ${it.b} to the ${ON(it.a%10)}.`,
 why:why([['42 + 5. Which part of 42 changes?','The ones',['The tens'],'2 ones and 5 ones make 7 ones. The 4 tens stay. That is 47.'],
  ['3 + 4 = 7. So what is 63 + 4?','67',['103','64'],'63 has 3 ones. 3 + 4 = 7. The 6 tens stay.'],
  ['Which sum makes a new ten?','47 + 5',['42 + 5','41 + 5'],'7 + 5 = 12. That is more than 10. So we get a new ten.']])})}

/* ---- Two-digit + tens (Year 2): jump in tens, the ones stay ---- */
{const K='L:add:Two-digit + tens';
const R=it=>[fl10(it.a),ce10(it.a+it.b)];
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Adding tens changes the tens. The ones stay the same.',
  b('34 + 20: 20 is 2 tens. Jump on 2 tens from 34: 44, 54. The 4 ones stay. So 34 + 20 = 54.',V.nl(30,60,[[34,44],[44,54]],{marks:[34]}))],
  e=>e.a===34&&e.b===20,
  e=>{const n=e.b/10,[f,t]=R(e);return[b(`Your turn: ${e.a} + ${e.b}. ${e.b} is ${TN(n)}. Start at ${e.a}.`,V.nl(f,t,[],{marks:[e.a]})),
   b(`Make ${n} ${n===1?'jump':'jumps'} of 10. Only the tens digit changes.`),tap(`${e.a} + ${e.b}`,e.a+e.b,10)]}),
 walk:it=>{const n=it.b/10,[f,t]=R(it),l=seq(it.a,n,10);return[b(`${it.b} is ${TN(n)}. Jump on 10, ${n===1?'one time':n+' times'}, from ${it.a}.`,V.nl(f,t,[],{marks:[it.a]})),
  b(`Each jump of 10 adds 1 to the tens digit. The ones digit, ${it.a%10}, stays the same: do not change the ones.`,V.nl(f,t,[],{marks:[it.a]})),
  rv(`Jump in tens: ${l.join(', ')}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.nl(f,t,l.map(x=>[x-10,x]),{marks:[it.a]}))]},
 cue:it=>`${it.b} is ${TN(it.b/10)}. Jump on in tens from ${it.a}.`,
 why:why([['34 + 20. Which part of 34 changes?','The tens',['The ones'],'20 is 2 tens and no ones. So the 4 ones stay. That is 54.'],
  ['5 tens and 3 tens make 8 tens. So what is 52 + 30?','82',['55','8'],'8 tens and 2 ones is 82.']],
  mistake(K,it=>it.b>=20?{q:`${it.a} + ${it.b}`,start:it.a,hops:Array.from({length:it.b/10},()=>['+',10])}:null))})}

/* ---- Two-digit + ones across ten (Year 2): jump to the next ten first ---- */
{const K='L:add:Two-digit + ones across ten';
const P=it=>{const nt=ce10(it.a+1),g=nt-it.a;return{nt,g,r:it.b-g}};
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Jump to the next ten first. Then add what is left.',
  b('57 + 6. Split 6 into 3 and 3. 57 + 3 = 60. 60 + 3 = 63.',V.nl(50,70,[[57,60],[60,63]],{marks:[57]}))],
  e=>e.a===57&&e.b===6,
  e=>[b(`Your turn: ${e.a} + ${e.b}. Start at ${e.a}. How many does ${e.a} need to get to the next ten?`,V.nl(fl10(e.a),ce10(e.a+1)+10,[],{marks:[e.a]})),
   b(`Split the ${e.b} so you jump to the next ten. Then add what is left, if anything is left.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]),
 walk:it=>{const p=P(it),s=it.a+it.b,f=fl10(it.a),t=p.nt+10;
  if(!p.r)return[b(`${it.a} + ${it.b}. Start at ${it.a}. How many does ${it.a} need to get to the next ten?`,V.nl(f,t,[],{marks:[it.a]})),
   b(`Count on from ${it.a} to the next ten. Is that jump the same as ${it.b}? Watch out: the tens digit changes.`,V.nl(f,t,[],{marks:[it.a]})),
   rv(`${it.a} needs ${p.g} to make ${p.nt}. Adding ${it.b} takes you exactly to the next ten. So ${it.a} + ${it.b} = ${s}.`,V.nl(f,t,[[it.a,s]],{marks:[it.a]}))];
  return[b(`${it.a} + ${it.b}. Start at ${it.a}. The next ten is ${p.nt}. ${it.a} needs ${p.g} to get to ${p.nt}.`,V.nl(f,t,[],{marks:[it.a]})),
   b(`Split ${it.b} into ${p.g} and ${p.r}. Jump ${p.g} to ${p.nt}. Then add ${p.r} more.`,V.nl(f,t,[[it.a,p.nt]],{marks:[it.a]})),
   rv(`${p.nt} + ${p.r} = ${s}. So ${it.a} + ${it.b} = ${s}.`,V.nl(f,t,[[it.a,p.nt],[p.nt,s]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return p.r?`${it.a} needs ${p.g} to make ${p.nt}. Split ${it.b} into ${p.g} and the rest.`:`How many does ${it.a} need to make the next ten?`},
 why:why([['57 + 6. How far is it from 57 to 60?','3',['6','7'],'57 + 3 = 60. Then add 3 more. That is 63.'],
  ['Zara says 47 + 5 is 42. Is she right?','No, it is 52',['Yes, it is 42','No, it is 47'],'When we add, the number gets bigger. 47 + 3 = 50. 50 + 2 = 52.']],
  mistake(K,it=>{const p=P(it);return p.r?{q:`${it.a} + ${it.b}`,start:it.a,hops:[['+',p.g],['+',p.r]]}:null}))})}

/* ---- Two-digit + two-digit (Year 2): tens, then ones ---- */
{const K='L:add:Two-digit + two-digit';
const P=it=>({tb:fl10(it.b),ob:it.b%10});
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Split the second number into tens and ones. Add the tens. Then add the ones.',
  b('34 + 25: 25 is 20 and 5. 34 + 20 = 54. 54 + 5 = 59. So 34 + 25 = 59.',V.nl(30,60,[[34,54],[54,59]],{marks:[34]}))],
  e=>e.a===34&&e.b===25,
  e=>{const p=P(e);return[b(p.ob?`Your turn: ${e.a} + ${e.b}. Split ${e.b} into ${p.tb} and ${p.ob}.`:`Your turn: ${e.a} + ${e.b}. ${e.b} is ${TN(p.tb/10)} and no ones.`,V.nl(fl10(e.a),ce10(e.a+e.b+1),[],{marks:[e.a]})),
   b(p.ob?`Start at ${e.a}. Add the ${p.tb} first, then add the ${p.ob}.`:`Start at ${e.a}. Jump on in tens.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const p=P(it),m=it.a+p.tb,s=it.a+it.b,f=fl10(it.a),t=ce10(s+1);
  return[b(p.ob?`${it.a} + ${it.b}. Split ${it.b} into ${p.tb} and ${p.ob}.`:`${it.a} + ${it.b}. ${it.b} is ${TN(p.tb/10)} and no ones.`,V.nl(f,t,[],{marks:[it.a]})),
   b(p.ob?`Start at ${it.a}. Add the ${p.tb}: jump on ${TN(p.tb/10)}. Then add the ${ON(p.ob)}. Add both parts, not just the tens.`:`Start at ${it.a}. Jump on ${TN(p.tb/10)}. The ones stay the same.`,V.nl(f,t,[],{marks:[it.a]})),
   rv(p.ob?`${it.a} + ${p.tb} = ${m}. ${m} + ${p.ob} = ${s}. So ${it.a} + ${it.b} = ${s}.`:`${it.a} + ${p.tb} = ${s}.`,V.nl(f,t,p.ob?[[it.a,m],[m,s]]:[[it.a,s]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return p.ob?`Split ${it.b} into ${p.tb} and ${p.ob}. Add the tens, then the ones.`:`${it.b} is ${TN(p.tb/10)}. Jump on in tens.`},
 why:why([['34 + 25. How do we split 25?','20 and 5',['2 and 5','10 and 5'],'25 is 2 tens and 5 ones. 34 + 20 = 54. 54 + 5 = 59.'],
  ['34 + 20 = 54. So what is 34 + 25?','59',['54','79'],'Add the 5 ones too. 54 + 5 = 59.']],
  mistake(K,it=>{const p=P(it);return p.ob?{q:`${it.a} + ${it.b}`,start:it.a,hops:[['+',p.tb],['+',p.ob]]}:null}))})}

/* ---- Two-digit + two-digit across ten (Year 2): tens, then ones via the next ten ---- */
{const K='L:add:Two-digit + two-digit across ten';
const P=it=>{const tb=fl10(it.b),ob=it.b%10,m=it.a+tb,nt=ce10(m+1),g=nt-m;return{tb,ob,m,nt,g,r:ob-g}};
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Add the tens first. Then add the ones. Stop at the ten on the way.',
  b('38 + 25. 38 + 20 = 58. 58 + 2 = 60. 60 + 3 = 63.',V.nl(30,70,[[38,58],[58,60],[60,63]],{marks:[38]}))],
  e=>e.a===38&&e.b===25,
  e=>{const p=P(e);return[b(`Your turn: ${e.a} + ${e.b}. Split ${e.b} into ${p.tb} and ${p.ob}. Add the ${p.tb} first.`,V.nl(fl10(e.a),ce10(e.a+e.b)+10,[],{marks:[e.a]})),
   b(`Then add the ${p.ob}. Stop at the next ten on the way.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const p=P(it),s=it.a+it.b,f=fl10(it.a),t=p.nt+10;
  return[b(`${it.a} + ${it.b}. Split ${it.b} into ${p.tb} and ${p.ob}. Add the tens first: ${it.a} + ${p.tb} = ${p.m}.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]})),
   b(p.r?`Now add ${p.ob}. Split it into ${p.g} and ${p.r}. Jump ${p.g} to ${p.nt} first.`:`Now add the ${ON(p.ob)}. How many does ${p.m} need to make the next ten? Watch out: the tens digit changes.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]})),
   rv(p.r?`${p.m} + ${p.g} = ${p.nt}. ${p.nt} + ${p.r} = ${s}. So ${it.a} + ${it.b} = ${s}.`:`${p.m} + ${p.g} = ${p.nt}. So ${it.a} + ${it.b} = ${s}.`,
    V.nl(f,t,p.r?[[it.a,p.m],[p.m,p.nt],[p.nt,s]]:[[it.a,p.m],[p.m,s]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return `Add ${p.tb} to ${it.a} first. Then add the ${p.ob}, stopping at the next ten.`},
 why:why([['58 + 5. How far is it from 58 to 60?','2',['5','8'],'58 + 2 = 60. Then add 3 more. That is 63.'],
  ['Ava says 38 + 25 is 53. Is she right?','No, it is 63',['Yes, it is 53','No, it is 58'],'8 + 5 = 13. That makes one more ten. So it is 63.']],
  mistake(K,it=>{const p=P(it);return p.r>0?{q:`${it.a} + ${it.b}`,start:it.a,hops:[['+',p.tb],['+',p.g],['+',p.r]]}:null}))})}

/* ---- Three small numbers (Year 2) ---- */
{const K='L:add:Three small numbers';
const P=it=>{const n=[it.a,it.b,it.c];let pr=null;for(const [i,j,k] of [[0,1,2],[0,2,1],[1,2,0]])if(n[i]+n[j]===10){pr=[n[i],n[j],n[k]];break}
 if(pr)return{pair:true,p:pr[0],q:pr[1],r:pr[2],s1:10};
 let d=null;for(const [i,j,k] of [[0,1,2],[0,2,1],[1,2,0]])if(n[i]===n[j]){d=[n[i],n[j],n[k]];break}
 const [p,q,r]=d||n;return{pair:false,dbl:!!d,p,q,r,s1:p+q}};
const cross=(s1,r)=>{const nt=ce10(s1+1),g=nt-s1;return r>g?{nt,g,rest:r-g}:null};
fix(K,{ans:it=>String(it.a+it.b+it.c),
 lesson:les(K,['Add two numbers first. Then add the last one. Look for two that make 10.',
  b('7 + 5 + 3: 7 and 3 make 10. 10 + 5 = 15. So 7 + 5 + 3 = 15.',V.big('(7 + 3) + 5 = 15')),
  b('9 + 9 + 8. 9 + 9 = 18. 18 + 2 = 20. 20 + 6 = 26.',V.steps(['9 + 9 = 18','18 + 2 = 20','20 + 6 = 26']))],
  e=>{const s=[e.a,e.b,e.c].sort().join();return s==='3,5,7'||s==='8,9,9'},
  e=>{const p=P(e);return[b(`Your turn: ${e.a} + ${e.b} + ${e.c}. Do any two make 10?`,V.chips([e.a,'+',e.b,'+',e.c])),
   b(p.pair?'Add the two that make 10 first. Then add the last number.':p.dbl?'No two make 10. Is there a double you know? Add those two first, then add the last number.':'No two make 10. Add two of them first, then add the last number.'),
   tap(`${e.a} + ${e.b} + ${e.c}`,e.a+e.b+e.c)]}),
 walk:it=>{const p=P(it),s=it.a+it.b+it.c,q=`${it.a} + ${it.b} + ${it.c}`;
  if(p.pair)return[b(`${q}. Look for two that make 10: ${p.p} and ${p.q} make 10.`,V.chips([it.a,'+',it.b,'+',it.c])),b(`Now add the number that is left, ${p.r}, to the 10. Do not leave it out.`),
   rv(`10 + ${p.r} = ${10+p.r}. So ${q} = ${s}.`,V.big(`${q} = ${s}`))];
  const c=cross(p.s1,p.r);
  return[b(`${q}. No two make ${s===10?'ten':'10'}. ${p.dbl?`Use the double: ${p.p} + ${p.q} = ${p.s1}.`:`Add the first two: ${p.p} + ${p.q} = ${p.s1}.`}`,V.chips([it.a,'+',it.b,'+',it.c])),
   b(c?`Now ${p.s1} + ${p.r}. Split ${p.r} into ${c.g} and ${c.rest}. Jump to ${c.nt} first.`:`Now add the last number, ${p.r}, to ${p.s1}. Count on from ${p.s1}.`),
   rv(c?`${p.s1} + ${c.g} = ${c.nt}. ${c.nt} + ${c.rest} = ${s}. So ${q} = ${s}.`:`${p.s1} + ${p.r} = ${s}. So ${q} = ${s}.`,V.big(`${q} = ${s}`))]},
 cue:it=>P(it).pair?'Find the two numbers that make 10. Add those first, then the last one.':'No two make 10. Add two of them first, then add the last one.',
 why:why([['7 + 5 + 3. Which two make 10?','7 and 3',['7 and 5','5 and 3'],'7 + 3 = 10. Then 10 + 5 = 15.'],
  ['4 + 3 + 6 = 13. What is 4 + 6 + 3?','13',['10','14'],'You can add in any order. 4 + 6 = 10. 10 + 3 = 13.']],
  mistake(K,it=>{const p=P(it);return{q:`${it.a} + ${it.b} + ${it.c}`,start:p.p,hops:[['+',p.q],['+',p.r]]}}))})}

/* ---- Make 100 (Year 3): to the next ten, then tens to 100 ---- */
{const K='L:add:Make 100';
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['To find what makes 100, count up from the number to the next ten. Then count on in tens to 100. Add the two jumps.',
  b('64 + ? = 100: 64 to 70 is 6. 70 to 100 is 3 tens, which is 30. 6 + 30 = 36. So 64 + 36 = 100.',V.nl(60,100,[[64,70],[70,100]],{marks:[64]})),
  'Check the ones: 4 + 6 = 10. That is 1 ten. Check the tens: 6 tens + 3 tens = 9 tens. 9 tens and 1 ten make 100.'],
  e=>e.a===64||e.a===36,
  e=>[b(`Your turn: ${e.a} + ? = 100. Start at ${e.a}.`,V.nl(fl10(e.a),100,[],{marks:[e.a]})),
   b(e.a%10?'Count up to the next ten. Then count on in tens to 100. Add the two jumps.':`${e.a} is already a ten. Count on in tens to 100. How many tens is that?`),
   tap(`${e.a} + ? = 100`,e.b,10,'So what is the missing number? You choose!')]),
 walk:it=>{const a=it.a,nt=ce10(a),k=(100-nt)/10,f=fl10(a);
  if(a%10)return[b(`${a} + ? = 100. Start at ${a}. The next ten is ${nt}. From ${a} to ${nt} is ${nt-a}.`,V.nl(f,100,[[a,nt]],{marks:[a]})),
   b(`Now count on in tens from ${nt} to 100. How many tens is that? Then add the ${nt-a}. The answer is both jumps together, not just the tens.`,V.nl(f,100,[[a,nt]],{marks:[a]})),
   rv(`${nt} to 100 is ${TN(k)}, which is ${100-nt}. ${nt-a} + ${100-nt} = ${it.b}. So ${a} + ${it.b} = 100.`,V.nl(f,100,[[a,nt],[nt,100]],{marks:[a]}))];
  return[b(`${a} + ? = 100. ${a} is already a ten, so count on in tens to 100.`,V.nl(f,100,[],{marks:[a]})),
   b(`Count the jumps of 10 from ${a} to 100. Each jump is 10, so the answer is that many tens.`,V.nl(f,100,[],{marks:[a]})),
   rv(`${seq(a,k,10).join(', ')}: that is ${TN(k)}, which is ${it.b}. So ${a} + ${it.b} = 100.`,V.nl(f,100,seq(a,k,10).map(x=>[x-10,x]),{marks:[a]}))]},
 cue:it=>it.a%10?`Count up from ${it.a} to ${ce10(it.a)}. Then count on in tens to 100.`:`Count on in tens from ${it.a} to 100.`,
 why:why([['In 64 + ? = 100, why do we go to 70 first?','Then we can count in tens',['70 is the answer','You always add 6'],'64 to 70 is 6. 70 to 100 is 30. 6 + 30 = 36.'],
  ['Which pair makes 100?','64 and 36',['64 and 46','64 and 44'],'64 + 36: 4 + 6 = 10. 60 + 30 = 90. 90 + 10 = 100. But 64 + 46 = 110. And 64 + 44 = 108.'],
  ['Kim thinks 37 + 73 makes 100. Is she right?','No: 37 + 63 = 100',['Yes, she just swapped the digits','No: 37 + 70 = 100'],'37 to 40 is 3. 40 to 100 is 60. 3 + 60 = 63. 37 + 73 is 110.']])})}

/* ---- Hundreds, tens and ones (Year 3): add to one column; exchange if it makes 10 or more ---- */
{const K='L:add:Hundreds, tens and ones';
const NM=['ones','tens','hundreds','thousands'],SG=['one','ten','hundred','thousand'];
const P=it=>{const m=it.b>=100?100:it.b>=10?10:1,p=m===100?2:m===10?1:0,k=it.b/m,d=Math.floor(it.a/m)%10,nx=Math.floor(it.a/m/10)%10;return{m,p,k,d,nx,nm:NM[p],u:k===1?SG[p]:NM[p]}};
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['A 3-digit number has hundreds, tens and ones. Look at what you are adding: ones, tens or hundreds. Add it to that column only.',
  b('352 + 30: 30 is 3 tens. The tens digit of 352 is 5. 5 tens + 3 tens = 8 tens. The hundreds and ones stay. So 352 + 30 = 382.',V.pv(352,3,1)),
  b('480 + 60. 8 tens + 6 tens = 14 tens. 10 tens make 1 hundred. So exchange 10 tens for 1 hundred. Now there are 5 hundreds and 4 tens. So 480 + 60 = 540.',V.col(480,60,'+'))],
  e=>(e.a===352&&e.b===30)||(e.a===480&&e.b===60),
  e=>{const p=P(e);return[b(`Your turn: ${e.a} + ${e.b}. You are adding ${p.k} ${p.u}. Find the ${p.nm} digit of ${e.a}.`,V.pv(e.a,3,p.p)),
   b(`Add ${p.k} to that digit. If it makes 10 or more, exchange 10 for 1 in the next column.`),tap(`${e.a} + ${e.b}`,e.a+e.b,p.m)]}),
 walk:it=>{const p=P(it),s=it.a+it.b,q=`${it.a} + ${it.b}`;
  const first=b(`${q}. You are adding ${p.k} ${p.u}. The ${p.nm} digit of ${it.a} is ${p.d}.`,V.pv(it.a,3,p.p));
  if(p.d+p.k<10)return[first,b(`Add ${p.k} to the ${p.nm} digit: ${p.d} + ${p.k}. That is less than 10, so the other digits stay the same.`,V.pv(it.a,3,p.p)),
   rv(`${p.d} + ${p.k} = ${p.d+p.k}, so the ${p.nm} digit becomes ${p.d+p.k}. So ${q} = ${s}.`,V.col(it.a,it.b,'+'))];
  return[first,b(`${p.d} + ${p.k} = ${p.d+p.k} ${p.nm}. That is 10 or more. Exchange 10 ${p.nm} for 1 ${SG[p.p+1]}. Write ${(p.d+p.k)%10} in the ${p.nm} column. Add 1 to the ${NM[p.p+1]} digit.${p.nx===9?` The ${NM[p.p+1]} digit is 9. 9 + 1 = 10. So exchange again. Add 1 to the ${NM[p.p+2]}.`:''}`,V.col(it.a,it.b,'+',p.p+1)),
   rv(`${q} = ${s}. The ${p.nm} made ${p.d+p.k}, which is 1 ${SG[p.p+1]} and ${(p.d+p.k)%10} ${(p.d+p.k)%10===1?SG[p.p]:NM[p.p]}.`,V.col(it.a,it.b,'+'))]},
 cue:it=>{const p=P(it);return `You are adding ${p.k} ${p.u}. Add to the ${p.nm} digit. Exchange if it makes 10 or more.`},
 why:why([['Why does only the tens digit change in 352 + 30?','5 tens + 3 tens is only 8 tens',['You always add to the tens','Hundreds never change'],'352 has 5 tens. 5 + 3 = 8 tens. That is less than 10 tens. So we do not exchange. 352 + 30 = 382.'],
  ['In 480 + 60, why does the hundreds digit change?','There are more than 10 tens',['60 is a hundred','It does not change'],'8 tens + 6 tens = 14 tens. That is 1 hundred and 4 tens. So 480 + 60 = 540.'],
  ['What is 659 + 9?','668',['6518','658'],'9 ones + 9 ones = 18 ones, which is 1 ten and 8 ones. 5 tens + 1 ten = 6 tens. So 668.']])})}

/* =========================== TAKING AWAY =========================== */
/* ---- Take away within 5 (Reception): cross out, count what is left ---- */
{const K='L:sub:Take away within 5';
const gone=(a,bb)=>V.emo(Array.from({length:a},(_,i)=>i<a-bb?'🦆':'💨'),a);
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Some go away. Cross them out. Count the ones that are left.',
  b('4 ducklings. 1 swims away. Count what is left: 1, 2, 3. So 3 are left.',gone(4,1))],
  e=>e.a===4&&e.b===1,
  e=>[b(`Your turn: ${e.a} ${duck(e.a)}. ${e.b} ${e.b===1?'swims':'swim'} away.`,V.emo('🦆',e.a)),
   b(`Cross out ${e.b}. Then count the ducklings that are left.`,gone(e.a,e.b)),tap(`${e.a} − ${e.b}`,e.a-e.b)]),
 walk:it=>[b(`${it.a} ${duck(it.a)}. ${it.b} ${it.b===1?'swims':'swim'} away.`,V.emo('🦆',it.a)),
  b(`Cross out ${it.b}. Now count the ones that are left.`,gone(it.a,it.b)),
  rv(`Count: ${Array.from({length:it.a-it.b},(_,i)=>i+1).join(', ')}. So ${it.a} take away ${it.b} is ${it.a-it.b}.`,V.big(`${it.a} − ${it.b} = ${it.a-it.b}`))],
 cue:it=>`Cross out ${it.b}. Count the ducklings that are left.`,
 why:why([['Some ducklings swim away. Do we count those ones?','No',['Yes'],'They have gone. Count the ones that are left.'],
  ['5 ducklings. 2 swim away. How many are left?','3',['2','5'],'Count what is left: 1, 2, 3.'],
  ['After some ducklings swim away, are there more or fewer?','Fewer',['More','The same'],'Taking away makes the group smaller.']])})}

/* ---- Take away within 10 (Reception): count back ---- */
{const K='L:sub:Take away within 10';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Start at the big number. Jump back to take away.',
  b('9 − 3: start at 9. Jump back 3: 8, 7, 6. So 9 − 3 = 6.',V.nl(0,10,[[9,8],[8,7],[7,6]],{marks:[9]})),
  'Do not count the 9 as a jump: the first jump lands on 8.'],
  e=>e.a===9&&e.b===3,
  e=>[b(`Your turn: ${e.a} − ${e.b}. Start at ${e.a}.`,V.nl(0,10,[],{marks:[e.a]})),b(`Jump back ${e.b}. Say one number for each jump. Where do you land?`),tap(`${e.a} − ${e.b}`,e.a-e.b)]),
 walk:it=>{const l=seq(it.a,it.b,-1);return[b(`${it.a} − ${it.b}. Start at ${it.a}.`,V.nl(0,10,[],{marks:[it.a]})),
  b(it.b===1?`Jump back 1: say the number just before ${it.a}. Do not say ${it.a} again.`:`Jump back ${it.b}. The first jump lands on ${it.a-1}.`,V.nl(0,10,[],{marks:[it.a]})),
  rv(`Jump back: ${l.join(', ')}. So ${it.a} − ${it.b} = ${it.a-it.b}.`,V.nl(0,10,l.map(x=>[x+1,x]),{marks:[it.a]}))]},
 cue:it=>`Start at ${it.a}. Jump back ${it.b}, one number for each jump.`,
 why:why([['7 − 2. Start at 7. What do you say first?','6',['7','8'],'Jump back from 7: 6, 5. So 7 − 2 = 5.'],
  ['We take some away. Is the number bigger or smaller?','Smaller',['Bigger','It stays the same'],'Some have gone. So there are fewer.'],
  ['9 − 3. Which number do we start at?','9',['3','10'],'Start at 9. Jump back 3: 8, 7, 6.']])})}

/* ---- Take from 10 (Reception): the ten frame and number bonds ---- */
{const K='L:sub:Take from 10';
fix(K,{ans:it=>String(10-it.b),
 lesson:les(K,['A ten frame has 10 spaces. When it is full, there are 10.',
  b('10 − 4: 4 swim away. Count what is left: 1, 2, 3, 4, 5, 6. So 10 − 4 = 6.',frame(6,'🦆','💨'))],
  e=>e.b===4||e.b===6,
  e=>[b(`Your turn: 10 − ${e.b}. A full ten frame, and ${e.b} ${e.b===1?'swims':'swim'} away.`,frame(10-e.b,'🦆','💨')),
   b(`Count the ducklings that are left. Or think: ${e.b} and what make 10?`),tap(`10 − ${e.b}`,10-e.b)]),
 walk:it=>[b(`10 − ${it.b}. A full ten frame of 10 ducklings. ${it.b} ${it.b===1?'swims':'swim'} away.`,frame(10-it.b,'🦆','💨')),
  b(`Count the ducklings that are left. Or think: ${it.b} and what make 10?`,frame(10-it.b,'🦆','💨')),
  rv(`${it.b} and ${10-it.b} make 10. So 10 − ${it.b} = ${10-it.b}.`,V.big(`10 − ${it.b} = ${10-it.b}`))],
 cue:it=>`${it.b} and what make 10?`,
 why:why([['8 and 2 make 10. What is 10 − 8?','2',['8','10'],'10 is 8 and 2. Take the 8 away. 2 are left.'],
  ['10 ducklings. 3 swim away. How many spaces are empty?','3',['7','10'],'3 have gone. So 3 spaces are empty.'],
  ['10 − 6. Which one helps?','6 + 4 = 10',['6 + 6 = 12','5 + 5 = 10'],'6 and 4 make 10. Take 6 away. 4 are left.']])})}

/* ---- Halves (Year 1): share into 2 equal groups ---- */
{const K='L:sub:Halves';
const split=h=>V.emo('🦆',h,{w:260})+'<span style="font-size:40px">|</span>'+V.emo('🦆',h,{w:260});
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['Half means sharing into 2 equal groups. Each group is a half.',
  b('Half of 8: share 8 into 2 groups. Each group has 4. So half of 8 is 4.',split(4)),
  'Half of 8 is 4. So 8 − 4 = 4.'],
  e=>e.a===8,
  e=>[b(`Your turn: half of ${e.a}. Make 2 equal groups.`,V.emo('🦆',e.a,{w:420})),
   b('Give one to each group. Go on until none are left. Count one group.'),tap(`half of ${e.a}`,e.b,1,`So what is half of ${e.a}? You choose!`)]),
 walk:it=>[b(`Half of ${it.a}. Share the ${it.a} ducklings into 2 equal groups.`,V.emo('🦆',it.a,{w:420})),
  b(`Give one to each group. Share all ${it.a}. Then count one group.`,V.emo('🦆',it.a,{w:420})),
  rv(`Each group has ${it.b}. So half of ${it.a} is ${it.b}. ${it.a} − ${it.b} = ${it.b}.`,split(it.b))],
 cue:it=>`Share ${it.a} into 2 equal groups. Count one group.`,
 why:why([['Double 4 is 8. So what is half of 8?','4',['8','2'],'4 and 4 make 8. So half of 8 is 4.'],
  ['We cut 6 in half. Are the 2 groups the same?','Yes, 3 and 3',['No, 4 and 2','No, 5 and 1'],'Halves are the same size.'],
  ['6 ducklings. Half swim away. How many are left?','3',['6','2'],'Half of 6 is 3. So 3 go and 3 stay.']])})}

/* ---- Take away within 20 (Year 1): take from the ones, the ten stays ---- */
{const K='L:sub:Take away within 20';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Teen numbers have 1 ten and some ones. Take from the ones.',
  b('17 is 1 ten and 7 ones. 7 − 4 = 3. So 17 − 4 = 13.',V.pv(17,2,0))],
  e=>e.a===17&&e.b===4,
  e=>{const o=e.a-10;return[b(`Your turn: ${e.a} − ${e.b}. ${e.a} is 1 ten and ${ON(o)}.`,V.pv(e.a,2,0)),b(`Take ${e.b} from the ones. Keep the ten.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]}),
 walk:it=>{const o=it.a-10,l=it.a-it.b;return[b(`${it.a} − ${it.b}. ${it.a} is 1 ten and ${ON(o)}.`,V.pv(it.a,2,0)),
  b(`Take from the ones: ${o} − ${it.b}. The ten stays.`,V.pv(it.a,2,0)),
  rv(`${o} − ${it.b} = ${o-it.b}. So ${it.a} − ${it.b} = ${l}.`,V.big(`${it.a} − ${it.b} = ${l}`))]},
 cue:it=>`Keep the ten. Take ${it.b} from the ${ON(it.a-10)}.`,
 why:why([['17 − 4. Do we take 4 from the ten or the ones?','The ones',['The ten'],'7 ones take away 4 is 3. The ten stays. That is 13.'],
  ['5 − 3 = 2. So what is 15 − 3?','12',['18','2'],'The ten stays. 1 ten and 2 ones is 12.'],
  ['16 − 4 = 12. What is 12 + 4?','16',['8','20'],'Take 4 away. Put 4 back. You get 16 again.']])})}

/* ---- Missing numbers to 20 (Year 1): count up from what is left ---- */
{const K='L:sub:Missing numbers to 20';
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['Count up from the small number. The jumps are what was taken away.',
  b('12 − ? = 9: count up from 9 to 12: 10, 11, 12. That is 3 jumps. So 12 − 3 = 9.',V.nl(5,15,[[9,10],[10,11],[11,12]],{marks:[9]})),
  'Count the jumps, not the number you land on.'],
  e=>e.a===12&&e.b===3,
  e=>{const l=e.a-e.b,cr=l<10;return[b(`Your turn: ${e.a} − ? = ${l}. Start at ${l}. Count up to ${e.a}.`,V.nl(Math.floor(l/5)*5,Math.ceil(e.a/5)*5,[],{marks:[l,e.a]})),
   b(cr?`Jump to 10 first, then on to ${e.a}. Add up the jumps.`:`Count the jumps from ${l} to ${e.a}.`),tap(`${e.a} − ? = ${l}`,e.b,1,'So how many were taken away? You choose!')]}),
 walk:it=>{const l=it.a-it.b,cr=l<10,f=Math.floor(l/5)*5,t=Math.ceil(it.a/5)*5;return[b(`${it.a} − ? = ${l}. How many jumps from ${l} to ${it.a}?`,V.nl(f,t,[],{marks:[l,it.a]})),
  b(cr?`Count up from ${l} to 10. Then from 10 to ${it.a}. Add the jumps.`:`Count up from ${l} to ${it.a}. Count each jump you make.`,V.nl(f,t,[],{marks:[l,it.a]})),
  rv(cr?`${l} to 10 is ${10-l}. 10 to ${it.a} is ${it.a-10}. So ${it.a} − ${it.b} = ${l}.`:`From ${l} to ${it.a} is ${it.b} jumps. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,cr?[[l,10],[10,it.a]]:[[l,it.a]],{marks:[l]}))]},
 cue:it=>{const l=it.a-it.b;return l<10?`Count up from ${l} to 10, then to ${it.a}. Count the jumps.`:`Count up from ${l} to ${it.a}. Count the jumps.`},
 why:why([['12 − ? = 9. How many jumps from 9 to 12?','3',['12','9'],'Count up from 9: 10, 11, 12. That is 3 jumps. So 3 went away.'],
  ['15 − 6 = 9. What is 9 + 6?','15',['3','21'],'Take 6 away. Put 6 back. You get 15 again.'],
  ['14 − ? = 8. How many jumps from 8 to 14?','6',['14','8'],'Count up: 9, 10, 11, 12, 13, 14. That is 6 jumps.']])})}

/* ---- Cross ten (Year 2): take away to 10 first ---- */
{const K='L:sub:Cross ten';
const P=it=>{const g=it.a-10;return{g,r:it.b-g}};
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['When taking away goes past 10, take away to 10 first. Then take away the rest.',
  b('13 − 5. 13 − 3 = 10. Take 2 more. 10 − 2 = 8.',V.nl(5,15,[[13,10],[10,8]],{marks:[13]}))],
  e=>e.a===13&&e.b===5,
  e=>[b(`Your turn: ${e.a} − ${e.b}. Start at ${e.a}. How many do you take away to get to 10?`,V.nl(0,20,[],{marks:[e.a]})),
   b(`Split ${e.b} into that number and the rest. Then take the rest away from 10.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]),
 walk:it=>{const p=P(it),l=it.a-it.b;return[b(`${it.a} − ${it.b}. Start at ${it.a}. Take away ${p.g} to get to 10.`,V.nl(0,20,[[it.a,10]],{marks:[it.a]})),
  b(`Split ${it.b} into ${p.g} and the rest. Now take the rest from 10.`,V.nl(0,20,[[it.a,10]],{marks:[it.a]})),
  rv(`${it.a} − ${p.g} = 10. 10 − ${p.r} = ${l}. So ${it.a} − ${it.b} = ${l}.`,V.nl(0,20,[[it.a,10],[10,l]],{marks:[it.a]}))]},
 cue:it=>`Take ${P(it).g} to get to 10. Then take the rest of the ${it.b}.`,
 why:why([['14 − 6. We jump to 10 first. How far is it?','4',['6','10'],'14 − 4 = 10. Then take 2 more. 10 − 2 = 8.'],
  ['12 − 5. How do we split the 5?','2 and 3',['1 and 4','5 and 0'],'12 − 2 = 10. Then 10 − 3 = 7.']],
  mistake(K,it=>{const p=P(it);return{q:`${it.a} − ${it.b}`,start:it.a,hops:[['−',p.g],['−',p.r]]}}))})}

/* ---- Take away tens (Year 2): tens take away like ones ---- */
{const K='L:sub:Take away tens';
const TW=n=>n===10?'ten tens':TN(n);
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['7 − 3 = 4. So 7 tens take away 3 tens is 4 tens.',
  b('70 is 7 tens. 30 is 3 tens. 7 − 3 = 4 tens. So 70 − 30 = 40.',V.big('7 tens − 3 tens = 4 tens'))],
  e=>e.a===70&&(e.b===30||e.b===40),
  e=>[b(`Your turn: ${e.a} − ${e.b}. How many tens in ${e.a}? How many tens in ${e.b}?`,V.chips([e.a,'−',e.b])),
   b('Take away the tens. Then say the tens that are left as a number.'),tap(`${e.a} − ${e.b}`,e.a-e.b,10)]),
 walk:it=>{const x=it.a/10,y=it.b/10,d=x-y,l=it.a-it.b;return[b(`${it.a} − ${it.b}. ${it.a} is ${TW(x)}. ${it.b} is ${TN(y)}.`,V.chips([TW(x),'−',TN(y)])),
  b(`Take away the tens: ${TW(x)} − ${TN(y)}. Then say it as tens.`),
  rv(`${x} − ${y} = ${d}. That is ${TN(d)}. So ${it.a} − ${it.b} = ${l}.`,V.big(`${it.a} − ${it.b} = ${l}`))]},
 cue:it=>`${it.a} is ${TW(it.a/10)}. Take away ${TN(it.b/10)}.`,
 why:why([['7 − 3 = 4. So what is 70 − 30?','40',['4','400'],'7 tens take away 3 tens is 4 tens. That is 40.'],
  ['Ali says 80 − 50 is 3. Is he right?','No, it is 30',['Yes, it is 3','No, it is 13'],'8 tens take away 5 tens is 3 tens. That is 30.'],
  ['How many tens are in 100?','10',['1','100'],'Count in tens: 10, 20, 30, and on to 100. That is 10 tens.']])})}

/* ---- Two-digit − ones (Year 2): enough ones, the tens stay ---- */
{const K='L:sub:Two-digit − ones';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['48 has tens and ones. Take ones from the ones. The tens stay.',
  b('48 is 4 tens and 8 ones. 8 − 5 = 3. So 48 − 5 = 43.',V.pv(48,2,0))],
  e=>e.a===48&&e.b===5,
  e=>{const t=Math.floor(e.a/10),o=e.a%10;return[b(`Your turn: ${e.a} − ${e.b}. ${e.a} is ${TN(t)} and ${ON(o)}.`,V.pv(e.a,2,0)),b(`Take ${e.b} from the ones. Keep the tens.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]}),
 walk:it=>{const t=Math.floor(it.a/10),o=it.a%10,l=it.a-it.b;return[b(`${it.a} − ${it.b}. ${it.a} is ${TN(t)} and ${ON(o)}. There are enough ones to take ${it.b} away.`,V.pv(it.a,2,0)),
  b(`Take the ${it.b} from the ones only: ${o} − ${it.b}. Keep the ${TN(t)}: do not take anything from the tens.`,V.pv(it.a,2,0)),
  rv(`${o} − ${it.b} = ${o-it.b}. The tens stay. So ${it.a} − ${it.b} = ${l}.`,V.big(`${it.a} − ${it.b} = ${l}`))]},
 cue:it=>`Keep the ${TN(Math.floor(it.a/10))}. Take ${it.b} from the ${ON(it.a%10)}.`,
 why:why([['48 − 5. Which part of 48 changes?','The ones',['The tens'],'8 ones take away 5 is 3 ones. The 4 tens stay. That is 43.'],
  ['6 − 4 = 2. So what is 76 − 4?','72',['36','74'],'76 has 6 ones. 6 − 4 = 2. The 7 tens stay.'],
  ['59 − 6 = 53. What is 53 + 6?','59',['47','65'],'Take 6 away. Put 6 back. You get 59 again.']])})}

/* ---- Two-digit − tens (Year 2): jump back in tens, the ones stay ---- */
{const K='L:sub:Two-digit − tens';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Taking away tens changes the tens. The ones stay the same.',
  b('76 − 30: 30 is 3 tens. Jump back 3 tens from 76: 66, 56, 46. The 6 ones stay. So 76 − 30 = 46.',V.nl(40,80,[[76,66],[66,56],[56,46]],{marks:[76]}))],
  e=>e.a===76&&e.b===30,
  e=>{const n=e.b/10;return[b(`Your turn: ${e.a} − ${e.b}. ${e.b} is ${TN(n)}. Start at ${e.a}.`,V.nl(fl10(e.a-e.b),ce10(e.a),[],{marks:[e.a]})),
   b(`Make ${n} ${n===1?'jump':'jumps'} of 10 back. Only the tens digit changes.`),tap(`${e.a} − ${e.b}`,e.a-e.b,10)]}),
 walk:it=>{const n=it.b/10,l=it.a-it.b,f=fl10(l),t=ce10(it.a),j=seq(it.a,n,-10);return[b(`${it.b} is ${TN(n)}. Jump back 10, ${n===1?'one time':n+' times'}, from ${it.a}.`,V.nl(f,t,[],{marks:[it.a]})),
  b(`Each jump takes away 1 ten. The ones stay at ${it.a%10}.`,V.nl(f,t,[],{marks:[it.a]})),
  rv(`Jump back in tens: ${j.join(', ')}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,j.map(x=>[x+10,x]),{marks:[it.a]}))]},
 cue:it=>`${it.b} is ${TN(it.b/10)}. Jump back in tens from ${it.a}.`,
 why:why([['76 − 30. Which part of 76 changes?','The tens',['The ones'],'30 is 3 tens and no ones. So the 6 ones stay. That is 46.'],
  ['8 tens take away 2 tens is 6 tens. So what is 85 − 20?','65',['83','6'],'6 tens and 5 ones is 65.']],
  mistake(K,it=>it.b>=20?{q:`${it.a} − ${it.b}`,start:it.a,hops:Array.from({length:it.b/10},()=>['−',10])}:null))})}

/* ---- Two-digit − ones across ten (Year 2): back to the ten first ---- */
{const K='L:sub:Two-digit − ones across ten';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Jump back to the ten first. Then take away the rest.',
  b('52 − 7. 52 − 2 = 50. Take 5 more. 50 − 5 = 45.',V.nl(40,60,[[52,50],[50,45]],{marks:[52]})),
  '50 − 7. Take 7 from one ten. 10 − 7 = 3. So 50 − 7 = 43.'],
  e=>(e.a===52&&e.b===7)||(e.a===50&&e.b===7),
  e=>[b(e.a%10?`Your turn: ${e.a} − ${e.b}. Start at ${e.a}. How far back is the ten?`:`Your turn: ${e.a} − ${e.b}. ${e.a} has no ones, so take ${e.b} from a ten.`,V.nl(fl10(e.a-e.b),ce10(e.a+1),[],{marks:[e.a]})),
   b(e.a%10?`Split ${e.b}: jump back to the ten, then take away the rest.`:`Work out 10 − ${e.b}. The tens go down by 1.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]),
 walk:it=>{const o=it.a%10,ten=it.a-o,l=it.a-it.b,f=fl10(l),t=ce10(it.a+1);
  if(!o)return[b(`${it.a} has no ones. So take ${it.b} from one of the tens.`,V.nl(f,t,[],{marks:[it.a]})),
   b(`${it.a} is ${it.a-10} and 10. Work out 10 − ${it.b}, then put it with the ${it.a-10}.`,V.nl(f,t,[],{marks:[it.a]})),
   rv(`10 − ${it.b} = ${10-it.b}. Then add ${it.a-10}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,[[it.a,l]],{marks:[it.a]}))];
  const r=it.b-o;return[b(`${it.a} − ${it.b}. There ${o===1?'is':'are'} only ${ON(o)}, not enough to take ${it.b}. Jump back ${o} to ${ten} first.`,V.nl(f,t,[[it.a,ten]],{marks:[it.a]})),
   b(`Split ${it.b} into ${o} and the rest. Jump back to ${ten}. Then take the rest.`,V.nl(f,t,[[it.a,ten]],{marks:[it.a]})),
   rv(`${it.a} − ${o} = ${ten}. ${ten} − ${r} = ${l}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,[[it.a,ten],[ten,l]],{marks:[it.a]}))]},
 cue:it=>{const o=it.a%10;return o?`Jump back ${o} to ${it.a-o}. Then take away the rest of the ${it.b}.`:`Split ${it.a} into ${it.a-10} and 10. Take ${it.b} from the 10.`},
 why:why([['52 − 7. How far is it from 52 back to 50?','2',['5','7'],'52 − 2 = 50. Then take 5 more. That is 45.'],
  ['Max says 52 − 7 is 55. Is he right?','No, it is 45',['Yes, it is 55','No, it is 59'],'Take away makes the number smaller. 52 − 2 = 50. 50 − 5 = 45.']],
  mistake(K,it=>{const o=it.a%10;return o?{q:`${it.a} − ${it.b}`,start:it.a,hops:[['−',o],['−',it.b-o]]}:null}))})}

/* ---- Two-digit − two-digit (Year 2): tens, then ones ---- */
{const K='L:sub:Two-digit − two-digit';
const P=it=>({tb:fl10(it.b),ob:it.b%10});
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Split the number you take away into tens and ones. Take away the tens, then the ones.',
  b('68 − 25: 25 is 20 and 5. 68 − 20 = 48. 48 − 5 = 43. So 68 − 25 = 43.',V.nl(40,70,[[68,48],[48,43]],{marks:[68]}))],
  e=>e.a===68&&e.b===25,
  e=>{const p=P(e);return[b(p.ob?`Your turn: ${e.a} − ${e.b}. ${e.b} is ${TN(p.tb/10)} and ${ON(p.ob)}.`:`Your turn: ${e.a} − ${e.b}. ${e.b} is ${TN(p.tb/10)} and no ones.`,V.nl(fl10(e.a-e.b),ce10(e.a+1),[],{marks:[e.a]})),
   b(p.ob?`Start at ${e.a}. Take away the tens first, then the ones.`:`Start at ${e.a}. Jump back in tens.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]}),
 walk:it=>{const p=P(it),l=it.a-it.b,m=it.a-p.tb,f=fl10(l),t=ce10(it.a+1);
  return[b(p.ob?`${it.a} − ${it.b}. ${it.b} is ${TN(p.tb/10)} and ${ON(p.ob)}.`:`${it.a} − ${it.b}. ${it.b} is ${TN(p.tb/10)} and no ones.`,V.nl(f,t,[],{marks:[it.a]})),
   b(p.ob?`Take away the ${TN(p.tb/10)} first. Then take away the ${ON(p.ob)}.`:`Jump back ${TN(p.tb/10)} from ${it.a}. The ones stay the same.`,V.nl(f,t,[],{marks:[it.a]})),
   rv(p.ob?`${it.a} − ${p.tb} = ${m}. ${m} − ${p.ob} = ${l}.`:`${it.a} − ${p.tb} = ${l}.`,V.nl(f,t,p.ob?[[it.a,m],[m,l]]:[[it.a,l]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return p.ob?`${it.b} is ${TN(p.tb/10)} and ${ON(p.ob)}. Take away the tens, then the ones.`:`${it.b} is ${TN(p.tb/10)}. Jump back in tens.`},
 why:why([['68 − 25. How do we split 25?','20 and 5',['2 and 5','10 and 5'],'25 is 2 tens and 5 ones. 68 − 20 = 48. 48 − 5 = 43.'],
  ['68 − 20 = 48. So what is 68 − 25?','43',['48','23'],'Take away the 5 ones too. 48 − 5 = 43.']],
  mistake(K,it=>{const p=P(it);return p.ob?{q:`${it.a} − ${it.b}`,start:it.a,hops:[['−',p.tb],['−',p.ob]]}:null}))})}

/* ---- Two-digit − two-digit across ten (Year 2): tens, then ones via the ten ---- */
{const K='L:sub:Two-digit − two-digit across ten';
const P=it=>{const tb=fl10(it.b),ob=it.b%10,m=it.a-tb,om=m%10,ten=m-om;return{tb,ob,m,om,ten,r:ob-om}};
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Take away the tens first. Then the ones. Stop at the ten on the way.',
  b('63 − 27. 63 − 20 = 43. 43 − 3 = 40. 40 − 4 = 36.',V.nl(30,70,[[63,43],[43,40],[40,36]],{marks:[63]}))],
  e=>e.a===63&&e.b===27,
  e=>{const p=P(e);return[b(`Your turn: ${e.a} − ${e.b}. ${e.b} is ${TN(p.tb/10)} and ${ON(p.ob)}. Take away the tens first.`,V.nl(fl10(e.a-e.b),ce10(e.a+1),[],{marks:[e.a]})),
   b('Then take away the ones. Stop at the ten on the way.'),tap(`${e.a} − ${e.b}`,e.a-e.b)]}),
 walk:it=>{const p=P(it),l=it.a-it.b,f=fl10(l),t=ce10(it.a+1);
  const first=b(`${it.a} − ${it.b}. ${it.b} is ${TN(p.tb/10)} and ${ON(p.ob)}. Take away the tens first: ${it.a} − ${p.tb} = ${p.m}.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]}));
  if(!p.om)return[first,b(`Now take away ${p.ob}. ${p.m} has no ones. So take ${p.ob} from one ten.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]})),
   rv(`10 − ${p.ob} = ${10-p.ob}. Then add ${p.m-10}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,[[it.a,p.m],[p.m,l]],{marks:[it.a]}))];
  return[first,b(`Now take away ${p.ob}. Jump back ${p.om} to ${p.ten} first. Then take the rest.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]})),
   rv(`${p.m} − ${p.om} = ${p.ten}. ${p.ten} − ${p.r} = ${l}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,[[it.a,p.m],[p.m,p.ten],[p.ten,l]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return `Take away ${p.tb} first. Then take the ${p.ob}, stopping at the ten.`},
 why:why([['43 − 7. How far is it from 43 back to 40?','3',['7','4'],'43 − 3 = 40. Then take 4 more. That is 36.'],
  ['Raj says 63 − 27 is 44. Is he right?','No, it is 36',['Yes, it is 44','No, it is 46'],'63 − 20 = 43. Then 43 − 3 = 40. 40 − 4 = 36.']],
  mistake(K,it=>{const p=P(it);return p.om?{q:`${it.a} − ${it.b}`,start:it.a,hops:[['−',p.tb],['−',p.om],['−',p.r]]}:null}))})}
})();
