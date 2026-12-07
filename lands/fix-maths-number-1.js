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
  b('Touch each one and count them all: 1, 2, 3. The last number you say tells you how many. So 2 + 1 = 3.',V.steps(['🐰 1','🐰 2','🐰 3']))],
  e=>e.a===2&&e.b===1,
  e=>[b(`Your turn: ${e.a} ${bun(e.a)}, and ${e.b} more ${e.b===1?'hops':'hop'} in.`,two(e.a,e.b)),
   b('Put them together. Touch each one and count them all.',V.emo('🐰',e.a+e.b)),tap(`${e.a} + ${e.b}`,e.a+e.b)]),
 walk:it=>[b(`${it.a} ${bun(it.a)}, and ${it.b} more ${it.b===1?'hops':'hop'} in. Put them all together.`,two(it.a,it.b)),
  b('Touch each bunny and say one number for each. Count the first bunnies too, not just the new ones.',V.emo('🐰',it.a+it.b)),
  rv(`${it.a} add ${it.b} makes ${it.a+it.b}. The last number you said was ${it.a+it.b}.`,V.steps(Array.from({length:it.a+it.b},(_,i)=>'🐰 '+(i+1)))+V.big(`${it.a} + ${it.b} = ${it.a+it.b}`))],
 cue:it=>`Touch and count all the bunnies: the ${it.a} and the ${it.b} more.`,
 why:why([['Why do we touch each bunny as we count?','So we count each bunny once',['So the bunnies hop faster','So we can skip some bunnies'],'Touching each bunny once means none is missed and none is counted twice.'],
  ['Is 1 + 3 the same as 3 + 1?','Yes, both make 4',['No, 1 + 3 is smaller','No, 3 + 1 makes 5'],'1 bunny and 3 more is 4 bunnies. 3 bunnies and 1 more is 4 bunnies too. Adding in any order gives the same total.'],
  ['We count 2 bunnies and 2 more: 1, 2, 3, 4. What does the last number tell us?','How many bunnies there are altogether',['How many bunnies hopped in','Which bunny is the biggest'],'The last number we say is how many there are altogether: 2 and 2 more make 4.']])})}

/* ---- Add within 10 (Reception): count on from the bigger number ---- */
{const K='L:add:Add within 10';
const BS=it=>[Math.max(it.a,it.b),Math.min(it.a,it.b)];
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['A quick way to add: put the bigger number in your head, then count on the smaller number.',
  b('5 + 2: 5 is bigger. Put 5 in your head. Count on 2: 6, 7. The last number you say is the answer. So 5 + 2 = 7.',V.nl(0,10,[[5,6],[6,7]],{marks:[5]})),
  'Do not count the 5 again. Start counting with the next number, 6.'],
  e=>e.a+e.b===7&&Math.min(e.a,e.b)===2,
  e=>{const [g,s]=BS(e);return[b(`Your turn: ${e.a} + ${e.b}. ${e.a===e.b?`Both numbers are ${g}. Put ${g} in your head.`:`Which number is bigger? Put ${g} in your head.`}`,V.nl(0,10,[],{marks:[g]})),
   b(`Now count on ${s}. Say one number for each jump.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const [g,s]=BS(it);const l=seq(g,s,1);return[b(`${it.a} + ${it.b}. ${it.a===it.b?`Both numbers are ${g}.`:`The bigger number is ${g}.`} Put ${g} in your head.`,V.nl(0,10,[],{marks:[g]})),
  b(`Count on ${s}, one number for each jump. Do not say ${g} again: start with the number after ${g}.`,V.nl(0,10,[],{marks:[g]})),
  rv(`Count on ${s}: ${l.join(', ')}. You land on ${it.a+it.b}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.nl(0,10,l.map(x=>[x-1,x]),{marks:[g]}))]},
 cue:it=>{const [g,s]=BS(it);return `Put ${g} in your head. Count on ${s}.`},
 why:why([['Why do we put the bigger number in our head first?','There are fewer jumps to count',['The answer is always the bigger number','Small numbers cannot be added'],'For 2 + 6, start at 6 and count on 2: just 2 jumps. Starting at 2 would need 6 jumps.'],
  ['Mia works out 6 + 3. She says "6, 7, 8" and answers 8. What went wrong?','She counted 6 again. She should say 7, 8, 9',['Nothing, 6 + 3 is 8','She should start at 3'],'6 is already in your head. Count on from the next number: 7, 8, 9. So 6 + 3 = 9.'],
  ['Is 2 + 7 the same as 7 + 2?','Yes, both make 9',['No, 2 + 7 is smaller','No, 7 + 2 makes 10'],'Adding in any order gives the same total, so start with the bigger number: 7, then 8, 9.']])})}

/* ---- Number bonds to 10 (Reception): the empty spaces in a ten frame ---- */
{const K='L:add:Number bonds to 10';
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['This is a ten frame. It has 10 spaces.','A number bond to 10 is two numbers that make 10 together.',
  b('7 bunnies fill 7 spaces. Count the empty spaces: 1, 2, 3. So 7 and 3 make 10.',frame(7,'🐰'))],
  e=>e.a===7||e.a===3,
  e=>[b(`Your turn: ${e.a} ${bun(e.a)} ${e.a===1?'is':'are'} in the frame. Touch and count the empty spaces.`,frame(e.a,'🐰')),
   tap(`${e.a} + ? = 10`,e.b,1,`So what number goes with ${e.a} to make 10? You choose!`)]),
 walk:it=>[b(`${it.a} ${bun(it.a)} ${it.a===1?'is':'are'} in the ten frame. The empty spaces show how many more make 10.`,frame(it.a,'🐰')),
  b('Touch each empty space and count. Count only the empty spaces, not the bunnies.',frame(it.a,'🐰')),
  rv(`Count the empty spaces: ${Array.from({length:it.b},(_,i)=>i+1).join(', ')}. So ${it.a} and ${it.b} make 10: ${it.a} + ${it.b} = 10.`,V.big(`${it.a} + ${it.b} = 10`))],
 cue:it=>`${it.a} ${bun(it.a)} in the frame. Count the empty spaces.`,
 why:why([['Why do we count the empty spaces?','They show how many more make 10',['They show how many bunnies there are','There are always 5 of them'],'A full frame is 10. The empty spaces are the part still missing.'],
  ['If 3 and 7 make 10, what do 7 and 3 make?','10',['4','11'],'The same two numbers in any order make the same total: 7 and 3 make 10 too.'],
  ['A ten frame has 6 bunnies in it. How many spaces are empty?','4',['6','10'],'6 spaces are full. 6 and 4 make 10, so 4 spaces are empty.']])})}

/* ---- Doubles (Year 1) ---- */
{const K='L:add:Doubles';
const two=a=>V.emo('🐰',a,{w:300})+plus+V.emo('🐰',a,{w:300});
fix(K,{ans:it=>String(2*it.a),
 lesson:les(K,['Double means the same number again. Double 4 is 4 and 4 more.',
  b('Double 4: 4 bunnies and 4 more bunnies. Count them all: 8. So 4 + 4 = 8.',two(4)),
  b('For a number bigger than 5, split off the 5. Double 7: 7 is 5 and 2. Double 5 is 10. Double 2 is 4. 10 and 4 make 14. So double 7 is 14.',V.steps(['7 = 5 + 2','5 + 5 = 10','2 + 2 = 4','10 + 4 = 14']))],
  e=>e.a===4||e.a===7,
  e=>{const a=e.a;const st=a<=5?[b(`Your turn: double ${a}. That is ${a} and ${a} more.`,two(a)),b('Count all the bunnies in both groups.')]
   :a<10?[b(`Your turn: double ${a}. Split ${a} into 5 and ${a-5}.`),b(`Double 5 is 10. Now double the ${a-5}, and add the two answers.`)]
   :[b('Your turn: double 10. 10 is 1 ten.'),b('Double 1 ten is how many tens? Then say it as a number.')];
   return st.concat([tap(`${a} + ${a}`,2*a,1,`So what is double ${a}? You choose!`)])}),
 walk:it=>{const a=it.a;
  if(a<=5)return[b(`Double ${a} means ${a} and ${a} more.`,two(a)),b(`Hold up ${a} ${a===1?'finger':'fingers'} on each hand, or count all the bunnies. Count both groups, not just one.`,two(a)),
   rv(`${a} and ${a} make ${2*a}. Double ${a} is ${2*a}.`,V.big(`${a} + ${a} = ${2*a}`))];
  if(a<10)return[b(`Double ${a} means ${a} + ${a}. Split each ${a} into 5 and ${a-5}.`,two(a)),b(`Double 5 is 10. Now double the ${a-5} too, then add the two answers. Do not forget the ${a-5}.`),
   rv(`Double ${a-5} is ${2*(a-5)}. 10 and ${2*(a-5)} make ${2*a}. So double ${a} is ${2*a}.`,V.big(`${a} + ${a} = ${2*a}`))];
  return[b('Double 10 means 10 and 10 more. 10 is 1 ten.',V.big('10 + 10')),b('So double 10 means 1 ten and 1 more ten. How many tens is that? Say it as a number.'),
   rv('1 ten and 1 ten make 2 tens. 2 tens is 20. So double 10 is 20.',V.big('10 + 10 = 20'))]},
 cue:it=>{const a=it.a;return a<=5?`Double ${a}: count ${a} and ${a} more.`:a<10?`Split ${a} into 5 and ${a-5}. Double each part.`:'10 is 1 ten. Double the tens.'},
 why:why([['Why does knowing double 5 help with double 6?','6 is 5 and 1, so double 6 is 10 and 2',['Because double 6 is also 10','Because 5 and 6 are both small'],'Double 5 is 10. Double 1 is 2. 10 and 2 make 12, so double 6 is 12.'],
  ['Is double 3 the same as 3 + 3?','Yes, double means the same number again',['No, double 3 is 3 + 2','No, double 3 is 33'],'Double 3 is 3 and 3 more: 3 + 3 = 6.'],
  ['Tom thinks double 4 makes 6. What did he do wrong?','He added 4 and 2, not 4 and 4',['Nothing, double 4 is 6','He should add 4 and 1'],'Double 4 is 4 and 4 more: 4 + 4 = 8.']])})}

/* ---- Add within 20 (Year 1): keep the ten, add the ones ---- */
{const K='L:add:Add within 20';
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['A teen number is 1 ten and some ones. To add ones, keep the ten and add to the ones.',
  b('13 + 4: 13 is 1 ten and 3 ones. 3 ones and 4 ones make 7 ones. The ten stays. 1 ten and 7 ones is 17. So 13 + 4 = 17.',V.pv(13,2,0))],
  e=>e.a===13&&e.b===4,
  e=>{const o=e.a-10;return[b(`Your turn: ${e.a} + ${e.b}. ${e.a} is 1 ten and ${ON(o)}.`,V.pv(e.a,2,0)),b(`Add the ${e.b} to the ones. Keep the ten.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const o=it.a-10;return[b(`${it.a} + ${it.b}. ${it.a} is 1 ten and ${ON(o)}.`,V.pv(it.a,2,0)),
  b(`Add the ${it.b} to the ones only: ${o} + ${it.b}. The ten stays as it is, so do not add anything to the ten.`,V.pv(it.a,2,0)),
  rv(`${o} + ${it.b} = ${o+it.b}. 1 ten and ${ON(o+it.b)} is ${it.a+it.b}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.big(`${it.a} + ${it.b} = ${it.a+it.b}`))]},
 cue:it=>`Keep the ten. Add ${it.b} to the ${ON(it.a-10)}.`,
 why:why([['In 13 + 4, why does the ten stay the same?','We only add ones, and 3 + 4 is less than 10',['Tens can never change','Because the answer is always 14'],'3 ones and 4 ones make 7 ones. That is not enough for a new ten, so the 1 ten stays: 17.'],
  ['Which is right for 12 + 5?','1 ten and 7 ones, so 17',['6 tens and 2 ones, so 62','1 ten and 5 ones, so 15'],'12 is 1 ten and 2 ones. Add 5 ones: 2 + 5 = 7 ones. 1 ten and 7 ones is 17.'],
  ['Why do we split 14 into 1 ten and 4 ones to add 3?','So we can add the 3 to the ones: 4 + 3 = 7',['Because 14 is a big number','So we can add the 3 to the ten'],'Adding 3 changes only the ones: 4 ones + 3 ones = 7 ones. 1 ten and 7 ones is 17.']])})}

/* ---- Missing numbers to 20 (Year 1): count the jumps from the first number to the total ---- */
{const K='L:add:Missing numbers to 20';
const tot=it=>it.t||it.a+it.b;const lo=it=>Math.floor(it.a/5)*5,hi=it=>Math.ceil(tot(it)/5)*5;
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['To find a missing number, start at the first number. Count on to the total. The number of jumps is the missing number.',
  b('8 + ? = 13: 8 to 10 is 2 jumps. 10 to 13 is 3 jumps. 2 + 3 = 5 jumps. So 8 + 5 = 13.',V.nl(5,15,[[8,10],[10,13]],{marks:[8]})),
  'Count the jumps, not the number you land on.'],
  e=>e.a===8&&tot(e)===13,
  e=>{const t=tot(e);return[b(`Your turn: ${e.a} + ? = ${t}. Start at ${e.a}. You need to get to ${t}.`,V.nl(lo(e),hi(e),[],{marks:[e.a,t]})),
   b(e.a<10?`Jump to 10 first, then on to ${t}. Add up the jumps.`:`Count the jumps from ${e.a} to ${t}.`),tap(`${e.a} + ? = ${t}`,e.b,1,'So what is the missing number? You choose!')]}),
 walk:it=>{const t=tot(it),cr=it.a<10;return[b(`${it.a} + ? = ${t}. Start at ${it.a}. The missing number is how many jumps it takes to get to ${t}.`,V.nl(lo(it),hi(it),[],{marks:[it.a,t]})),
  b(cr?`How many jumps from ${it.a} to 10? Then how many from 10 to ${t}? Add the jumps. The answer is the jumps, not ${t}.`:`Count on from ${it.a} to ${t}, one jump at a time, and count the jumps. The answer is the jumps, not ${t}.`,V.nl(lo(it),hi(it),[],{marks:[it.a,t]})),
  rv(cr?`${it.a} to 10 is ${10-it.a}. 10 to ${t} is ${t-10}. ${10-it.a} + ${t-10} = ${it.b}. So ${it.a} + ${it.b} = ${t}.`:`From ${it.a} to ${t} is ${it.b} jumps. So ${it.a} + ${it.b} = ${t}.`,
   V.nl(lo(it),hi(it),cr?[[it.a,10],[10,t]]:[[it.a,t]],{marks:[it.a]}))]},
 cue:it=>{const t=tot(it);return it.a<10?`Count on from ${it.a} to 10, then on to ${t}. Count the jumps.`:`Count on from ${it.a} to ${t}. Count the jumps.`},
 why:why([['In 8 + ? = 13, why is the answer the number of jumps, not 13?','The jumps are what we add to 8 to get 13',['13 is always the answer','Because 8 is smaller than 13'],'8 + ? = 13 asks how much we add to 8. Counting on from 8 to 13 takes 5 jumps, so 8 + 5 = 13.'],
  ['Which sum checks that 9 + ? = 15 has the answer 6?','9 + 6 = 15',['9 + 15 = 24','15 + 6 = 21'],'Put the 6 in the gap: 9 + 6 = 15. It works, so 6 is right.'],
  ['Why do we jump to 10 first in 7 + ? = 12?','Jumps to 10 and on from 10 are easy to count',['Because 10 is the answer','Because 7 is bigger than 12'],'7 to 10 is 3. 10 to 12 is 2. 3 + 2 = 5, so 7 + 5 = 12.']])})}

/* ---- Cross ten (Year 2): make 10 first ---- */
{const K='L:add:Cross ten';
const P=it=>{const g=Math.max(it.a,it.b),s=Math.min(it.a,it.b),n=10-g;return{g,s,n,r:s-n}};
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['When a sum goes past 10, make 10 first. Start with the bigger number. Find how many it needs to make 10, and take that from the other number.',
  b('8 + 5: 8 needs 2 to make 10. Split 5 into 2 and 3. 8 + 2 = 10. 10 + 3 = 13. So 8 + 5 = 13.',V.nl(5,15,[[8,10],[10,13]],{marks:[8]}))],
  e=>e.a+e.b===13&&Math.max(e.a,e.b)===8,
  e=>{const p=P(e);return[b(`Your turn: ${e.a} + ${e.b}. Start with ${p.g}. How many does ${p.g} need to make 10?`,frame(p.g,'🐰')),
   b(`Split the ${p.s} into that many and the rest. Make 10, then add the rest.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const p=P(it);return[b(`${it.a} + ${it.b}. Start with the bigger number, ${p.g}. ${p.g} needs ${p.n} to make 10.`,frame(p.g,'🐰')),
  b(`Split ${p.s} into ${p.n} and ${p.r}. ${p.g} + ${p.n} = 10. Now add the ${p.r} that is left: do not forget it.`,V.nl(5,20,[[p.g,10]],{marks:[p.g]})),
  rv(`10 + ${p.r} = ${10+p.r}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.nl(5,20,[[p.g,10],[10,10+p.r]],{marks:[p.g]}))]},
 cue:it=>{const p=P(it);return `${p.g} needs ${p.n} to make 10. Take ${p.n} from the ${p.s}.`},
 why:why([['Why do we make 10 first in 8 + 5?','Adding on from 10 is easy',['Because the answer is always 10','Because 5 is bigger than 8'],'8 needs 2 to make 10. Take 2 from the 5, and 3 is left. 10 + 3 = 13 is easy.'],
  ['To work out 9 + 6, which split helps?','6 is 1 and 5: 9 + 1 = 10, then 10 + 5',['6 is 2 and 4: 9 + 2 = 10, then 10 + 4','6 is 3 and 3: 9 + 3 = 10, then 10 + 3'],'9 needs 1 to make 10, so take 1 from the 6. 5 is left. 10 + 5 = 15.']],
  mistake(K,it=>{const p=P(it);return{q:`${it.a} + ${it.b}`,start:p.g,hops:[['+',p.n],['+',p.r]]}}))})}

/* ---- Add tens (Year 2): tens add like ones ---- */
{const K='L:add:Add tens';
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Tens add just like ones. 3 + 4 = 7, so 3 tens + 4 tens = 7 tens.',
  b('30 + 40: 30 is 3 tens. 40 is 4 tens. 3 tens + 4 tens = 7 tens. 7 tens is 70. So 30 + 40 = 70.',V.big('3 tens + 4 tens = 7 tens'))],
  e=>e.a+e.b===70,
  e=>[b(e.a===e.b?`Your turn: ${e.a} + ${e.b}. How many tens are in each ${e.a}?`:`Your turn: ${e.a} + ${e.b}. How many tens in ${e.a}? How many tens in ${e.b}?`,V.chips([e.a,'+',e.b])),
   b('Add the tens. Then say the tens as a number.'),tap(`${e.a} + ${e.b}`,e.a+e.b,10)]),
 walk:it=>{const x=it.a/10,y=it.b/10,s=x+y;return[b(it.a===it.b?`${it.a} + ${it.b}. Each ${it.a} is ${TN(x)}.`:`${it.a} + ${it.b}. ${it.a} is ${TN(x)}. ${it.b} is ${TN(y)}.`,V.chips([TN(x),'+',TN(y)])),
  b(`Add the tens: ${TN(x)} + ${TN(y)}. Your answer is a number of tens, so it ends in 0. Do not stop at the number of tens.`),
  rv(`${x} + ${y} = ${s}, so that is ${TN(s)}. ${TN(s)} is ${it.a+it.b}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.big(`${it.a} + ${it.b} = ${it.a+it.b}`))]},
 cue:it=>`Count the tens: ${TN(it.a/10)} and ${TN(it.b/10)}. Add the tens.`,
 why:why([['Why is 30 + 40 like 3 + 4?','3 tens and 4 tens make 7 tens, which is 70',['Because 30 + 40 is 7','Because you add the zeros: 30 + 40 is 700'],'30 is 3 tens and 40 is 4 tens. 3 + 4 = 7, so 7 tens: 70.'],
  ['Sam thinks 20 + 50 makes 7. What did he forget?','They are tens: 7 tens is 70',['Nothing, 20 + 50 is 7','He should take away'],'2 tens + 5 tens = 7 tens. 7 tens is 70, not 7.'],
  ['How many tens make 100?','10 tens',['100 tens','1 ten'],'Count in tens: 10, 20, 30 ... 100. That is 10 jumps, so 10 tens make 100.']])})}

/* ---- Two-digit + ones (Year 2): no new ten ---- */
{const K='L:add:Two-digit + ones';
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['A two-digit number is tens and ones. When you add some ones and the ones stay under 10, only the ones change. The tens stay the same.',
  b('42 + 5: 42 is 4 tens and 2 ones. 2 ones + 5 ones = 7 ones. The 4 tens stay. 4 tens and 7 ones is 47. So 42 + 5 = 47.',V.pv(42,2,0))],
  e=>e.a===42&&e.b===5,
  e=>{const t=Math.floor(e.a/10),o=e.a%10;return[b(`Your turn: ${e.a} + ${e.b}. ${e.a} is ${TN(t)} and ${ON(o)}.`,V.pv(e.a,2,0)),b(`Add the ${e.b} to the ones. Keep the tens.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const t=Math.floor(it.a/10),o=it.a%10,s=it.a+it.b;return[b(`${it.a} + ${it.b}. ${it.a} is ${TN(t)} and ${ON(o)}.`,V.pv(it.a,2,0)),
  b(`Add the ${it.b} to the ones only: ${o} + ${it.b}. Keep the ${TN(t)} as they are. Do not add the ${it.b} to the tens.`,V.pv(it.a,2,0)),
  rv(`${o} + ${it.b} = ${o+it.b}. ${TN(t)} and ${ON(o+it.b)} is ${s}. So ${it.a} + ${it.b} = ${s}.`,V.big(`${it.a} + ${it.b} = ${s}`))]},
 cue:it=>`Keep the ${TN(Math.floor(it.a/10))}. Add ${it.b} to the ${ON(it.a%10)}.`,
 why:why([['In 42 + 5, why do the tens stay the same?','2 ones + 5 ones is 7 ones, which is less than 10',['Tens can never change','Because 5 is less than 42'],'The ones make 7, not enough for a new ten, so the 4 tens stay: 47.'],
  ['Which is right for 63 + 4?','6 tens and 7 ones, so 67',['10 tens and 3 ones, so 103','6 tens and 4 ones, so 64'],'63 is 6 tens and 3 ones. 3 ones + 4 ones = 7 ones. 6 tens and 7 ones is 67.'],
  ['When do the tens change when you add ones?','When the ones make 10 or more',['Every time you add','Never'],'In 47 + 5, 7 ones + 5 ones = 12 ones, which is 1 ten and 2 ones, so the tens change: 52. In 42 + 5 they do not.']])})}

/* ---- Two-digit + tens (Year 2): jump in tens, the ones stay ---- */
{const K='L:add:Two-digit + tens';
const R=it=>[fl10(it.a),ce10(it.a+it.b)];
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Adding tens changes the tens. The ones stay the same.',
  b('34 + 20: 20 is 2 tens. Jump on 2 tens from 34: 44, 54. The 4 ones stay. So 34 + 20 = 54.',V.nl(30,60,[[34,44],[44,54]],{marks:[34]}))],
  e=>e.a===34&&e.b===20,
  e=>{const n=e.b/10,[f,t]=R(e);return[b(`Your turn: ${e.a} + ${e.b}. ${e.b} is ${TN(n)}. Start at ${e.a}.`,V.nl(f,t,[],{marks:[e.a]})),
   b(`Make ${n} ${n===1?'jump':'jumps'} of 10. Only the tens digit changes.`),tap(`${e.a} + ${e.b}`,e.a+e.b,10)]}),
 walk:it=>{const n=it.b/10,[f,t]=R(it),l=seq(it.a,n,10);return[b(`${it.a} + ${it.b}. ${it.b} is ${TN(n)}, so make ${n} ${n===1?'jump':'jumps'} of 10 from ${it.a}.`,V.nl(f,t,[],{marks:[it.a]})),
  b(`Each jump of 10 adds 1 to the tens digit. The ones digit, ${it.a%10}, stays the same: do not change the ones.`,V.nl(f,t,[],{marks:[it.a]})),
  rv(`Jump in tens: ${l.join(', ')}. ${TN(Math.floor(it.a/10))} and ${TN(n)} make ${TN(Math.floor(it.a/10)+n)}, and the ones stay ${it.a%10}. So ${it.a} + ${it.b} = ${it.a+it.b}.`,V.nl(f,t,l.map(x=>[x-10,x]),{marks:[it.a]}))]},
 cue:it=>`${it.b} is ${TN(it.b/10)}. Jump on in tens from ${it.a}.`,
 why:why([['In 34 + 20, why does the ones digit stay 4?','20 has no ones, so only the tens change',['Because 4 is the answer','Ones never change when you add'],'20 is 2 tens and 0 ones. 3 tens + 2 tens = 5 tens, and the 4 ones stay: 54.'],
  ['Which is right for 52 + 30?','5 tens + 3 tens = 8 tens, so 82',['52 + 3 = 55','5 + 3 = 8, so 8'],'30 is 3 tens, not 3 ones. 5 tens + 3 tens = 8 tens, and the 2 ones stay: 82.']],
  mistake(K,it=>it.b>=20?{q:`${it.a} + ${it.b}`,start:it.a,hops:Array.from({length:it.b/10},()=>['+',10])}:null))})}

/* ---- Two-digit + ones across ten (Year 2): jump to the next ten first ---- */
{const K='L:add:Two-digit + ones across ten';
const P=it=>{const nt=ce10(it.a+1),g=nt-it.a;return{nt,g,r:it.b-g}};
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['When the ones add up to 10 or more, the sum goes past a ten. Jump to the next ten first, then add what is left.',
  b('57 + 6: the next ten after 57 is 60. 57 needs 3 to make 60. Split 6 into 3 and 3. 57 + 3 = 60. 60 + 3 = 63. So 57 + 6 = 63.',V.nl(50,70,[[57,60],[60,63]],{marks:[57]}))],
  e=>e.a===57&&e.b===6,
  e=>[b(`Your turn: ${e.a} + ${e.b}. Start at ${e.a}. How many does ${e.a} need to get to the next ten?`,V.nl(fl10(e.a),ce10(e.a+1)+10,[],{marks:[e.a]})),
   b(`Split the ${e.b} so you jump to the next ten. Then add what is left, if anything is left.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]),
 walk:it=>{const p=P(it),s=it.a+it.b,f=fl10(it.a),t=p.nt+10;
  if(!p.r)return[b(`${it.a} + ${it.b}. Start at ${it.a}. How many does ${it.a} need to get to the next ten?`,V.nl(f,t,[],{marks:[it.a]})),
   b(`Count on from ${it.a} to the next ten. Is that jump the same as ${it.b}? Watch out: the tens digit changes.`,V.nl(f,t,[],{marks:[it.a]})),
   rv(`${it.a} needs ${p.g} to make ${p.nt}. Adding ${it.b} takes you exactly to the next ten. So ${it.a} + ${it.b} = ${s}.`,V.nl(f,t,[[it.a,s]],{marks:[it.a]}))];
  return[b(`${it.a} + ${it.b}. Start at ${it.a}. The next ten is ${p.nt}. ${it.a} needs ${p.g} to get to ${p.nt}.`,V.nl(f,t,[],{marks:[it.a]})),
   b(`Split ${it.b} into ${p.g} and ${p.r}. Jump ${p.g} to ${p.nt}, then add the ${p.r} that is left. The answer is past ${p.nt}, so the tens digit changes.`,V.nl(f,t,[[it.a,p.nt]],{marks:[it.a]})),
   rv(`${p.nt} + ${p.r} = ${s}. So ${it.a} + ${it.b} = ${s}.`,V.nl(f,t,[[it.a,p.nt],[p.nt,s]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return p.r?`${it.a} needs ${p.g} to make ${p.nt}. Split ${it.b} into ${p.g} and the rest.`:`How many does ${it.a} need to make the next ten?`},
 why:why([['In 57 + 6, why do we jump to 60 first?','Adding on from a ten is easy: 60 + 3',['Because 60 is the answer','Because you must always add 3'],'57 needs 3 to make 60. 6 is 3 and 3, so 60 + 3 = 63.'],
  ['Zara thinks 47 + 5 makes 42. What went wrong?','7 + 5 = 12 goes past 10, so the tens go up: 52',['Nothing, 47 + 5 is 42','She should take away 5'],'7 ones + 5 ones = 12 ones, which is 1 ten and 2 ones. 4 tens + 1 ten = 5 tens, so 52.']],
  mistake(K,it=>{const p=P(it);return p.r?{q:`${it.a} + ${it.b}`,start:it.a,hops:[['+',p.g],['+',p.r]]}:null}))})}

/* ---- Two-digit + two-digit (Year 2): tens, then ones ---- */
{const K='L:add:Two-digit + two-digit';
const P=it=>({tb:fl10(it.b),ob:it.b%10});
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['To add two 2-digit numbers, split the second number into tens and ones. Add the tens, then add the ones.',
  b('34 + 25: 25 is 20 and 5. 34 + 20 = 54. 54 + 5 = 59. So 34 + 25 = 59.',V.nl(30,60,[[34,54],[54,59]],{marks:[34]}))],
  e=>e.a===34&&e.b===25,
  e=>{const p=P(e);return[b(p.ob?`Your turn: ${e.a} + ${e.b}. Split ${e.b} into ${p.tb} and ${p.ob}.`:`Your turn: ${e.a} + ${e.b}. ${e.b} is ${TN(p.tb/10)} and no ones.`,V.nl(fl10(e.a),ce10(e.a+e.b+1),[],{marks:[e.a]})),
   b(p.ob?`Start at ${e.a}. Add the ${p.tb} first, then add the ${p.ob}.`:`Start at ${e.a}. Jump on in tens.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const p=P(it),m=it.a+p.tb,s=it.a+it.b,f=fl10(it.a),t=ce10(s+1);
  return[b(p.ob?`${it.a} + ${it.b}. Split ${it.b} into ${p.tb} and ${p.ob}.`:`${it.a} + ${it.b}. ${it.b} is ${TN(p.tb/10)} and no ones.`,V.nl(f,t,[],{marks:[it.a]})),
   b(p.ob?`Start at ${it.a}. Add the ${p.tb}: jump on ${TN(p.tb/10)}. Then add the ${ON(p.ob)}. Add both parts, not just the tens.`:`Start at ${it.a}. Jump on ${TN(p.tb/10)}. The ones stay the same.`,V.nl(f,t,[],{marks:[it.a]})),
   rv(p.ob?`${it.a} + ${p.tb} = ${m}. ${m} + ${p.ob} = ${s}. So ${it.a} + ${it.b} = ${s}.`:`${it.a} + ${p.tb} = ${s}.`,V.nl(f,t,p.ob?[[it.a,m],[m,s]]:[[it.a,s]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return p.ob?`Split ${it.b} into ${p.tb} and ${p.ob}. Add the tens, then the ones.`:`${it.b} is ${TN(p.tb/10)}. Jump on in tens.`},
 why:why([['Why do we split 25 into 20 and 5 to work out 34 + 25?','Adding the tens, then the ones, is two easy steps',['Because 5 is the answer','Because 25 is bigger than 34'],'34 + 20 = 54 is an easy jump of 2 tens. Then 54 + 5 = 59 only changes the ones.'],
  ['Leo thinks 34 + 25 makes 54. What did he forget?','He added the 20 but not the 5',['Nothing, 34 + 25 is 54','He added too many tens'],'34 + 20 = 54. Then add the 5 ones: 54 + 5 = 59.']],
  mistake(K,it=>{const p=P(it);return p.ob?{q:`${it.a} + ${it.b}`,start:it.a,hops:[['+',p.tb],['+',p.ob]]}:null}))})}

/* ---- Two-digit + two-digit across ten (Year 2): tens, then ones via the next ten ---- */
{const K='L:add:Two-digit + two-digit across ten';
const P=it=>{const tb=fl10(it.b),ob=it.b%10,m=it.a+tb,nt=ce10(m+1),g=nt-m;return{tb,ob,m,nt,g,r:ob-g}};
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['Add the tens first. Then add the ones. If the ones take you past a ten, stop at the ten on the way.',
  b('38 + 25: 25 is 20 and 5. 38 + 20 = 58. 58 needs 2 to make 60, so split 5 into 2 and 3. 58 + 2 = 60. 60 + 3 = 63. So 38 + 25 = 63.',V.nl(30,70,[[38,58],[58,60],[60,63]],{marks:[38]}))],
  e=>e.a===38&&e.b===25,
  e=>{const p=P(e);return[b(`Your turn: ${e.a} + ${e.b}. Split ${e.b} into ${p.tb} and ${p.ob}. Add the ${p.tb} first.`,V.nl(fl10(e.a),ce10(e.a+e.b)+10,[],{marks:[e.a]})),
   b(`Then add the ${p.ob}. Stop at the next ten on the way.`),tap(`${e.a} + ${e.b}`,e.a+e.b)]}),
 walk:it=>{const p=P(it),s=it.a+it.b,f=fl10(it.a),t=p.nt+10;
  return[b(`${it.a} + ${it.b}. Split ${it.b} into ${p.tb} and ${p.ob}. Add the tens first: ${it.a} + ${p.tb} = ${p.m}.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]})),
   b(p.r?`Now add the ${ON(p.ob)}. ${p.m} needs ${p.g} to make ${p.nt}, so split ${p.ob} into ${p.g} and ${p.r}. The answer is past ${p.nt}.`:`Now add the ${ON(p.ob)}. How many does ${p.m} need to make the next ten? Watch out: the tens digit changes.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]})),
   rv(p.r?`${p.m} + ${p.g} = ${p.nt}. ${p.nt} + ${p.r} = ${s}. So ${it.a} + ${it.b} = ${s}.`:`${p.m} needs ${p.g} to make ${p.nt}, and that is all ${ON(p.ob)}. So ${it.a} + ${it.b} = ${s}.`,
    V.nl(f,t,p.r?[[it.a,p.m],[p.m,p.nt],[p.nt,s]]:[[it.a,p.m],[p.m,s]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return `Add ${p.tb} to ${it.a} first. Then add the ${p.ob}, stopping at the next ten.`},
 why:why([['In 38 + 25, why do we stop at 60 on the way?','From a ten, adding the rest is easy: 60 + 3',['Because 60 is the answer','Because 25 is bigger than 20'],'38 + 20 = 58. 58 needs 2 to make 60, and 5 is 2 and 3. 60 + 3 = 63.'],
  ['Ava thinks 38 + 25 makes 53. What went wrong?','8 + 5 is 13, so the tens go up one more: 63',['Nothing, 38 + 25 is 53','She should have added 35'],'3 tens + 2 tens = 5 tens, and 8 ones + 5 ones = 13 ones, which is 1 more ten. So 6 tens and 3 ones: 63.']],
  mistake(K,it=>{const p=P(it);return p.r>0?{q:`${it.a} + ${it.b}`,start:it.a,hops:[['+',p.tb],['+',p.g],['+',p.r]]}:null}))})}

/* ---- Three small numbers (Year 2) ---- */
{const K='L:add:Three small numbers';
const P=it=>{const n=[it.a,it.b,it.c];let pr=null;for(const [i,j,k] of [[0,1,2],[0,2,1],[1,2,0]])if(n[i]+n[j]===10){pr=[n[i],n[j],n[k]];break}
 if(pr)return{pair:true,p:pr[0],q:pr[1],r:pr[2],s1:10};
 let d=null;for(const [i,j,k] of [[0,1,2],[0,2,1],[1,2,0]])if(n[i]===n[j]){d=[n[i],n[j],n[k]];break}
 const [p,q,r]=d||n;return{pair:false,dbl:!!d,p,q,r,s1:p+q}};
const cross=(s1,r)=>{const nt=ce10(s1+1),g=nt-s1;return r>g?{nt,g,rest:r-g}:null};
fix(K,{ans:it=>String(it.a+it.b+it.c),
 lesson:les(K,['To add three numbers, add two of them first, then add the third. Look for two that make 10: that makes it easy.',
  b('7 + 5 + 3: 7 and 3 make 10. 10 + 5 = 15. So 7 + 5 + 3 = 15.',V.big('(7 + 3) + 5 = 15')),
  b('9 + 9 + 8: no two make 10, but 9 + 9 is a double: 18. Then add 8: 18 needs 2 to make 20, so split 8 into 2 and 6. 20 + 6 = 26. So 9 + 9 + 8 = 26.',V.steps(['9 + 9 = 18','18 + 2 = 20','20 + 6 = 26']))],
  e=>{const s=[e.a,e.b,e.c].sort().join();return s==='3,5,7'||s==='8,9,9'},
  e=>{const p=P(e);return[b(`Your turn: ${e.a} + ${e.b} + ${e.c}. Do any two make 10?`,V.chips([e.a,'+',e.b,'+',e.c])),
   b(p.pair?'Add the two that make 10 first. Then add the last number.':p.dbl?'No two make 10. Is there a double you know? Add those two first, then add the last number.':'No two make 10. Add two of them first, then add the last number.'),
   tap(`${e.a} + ${e.b} + ${e.c}`,e.a+e.b+e.c)]}),
 walk:it=>{const p=P(it),s=it.a+it.b+it.c,q=`${it.a} + ${it.b} + ${it.c}`;
  if(p.pair)return[b(`${q}. Look for two that make 10: ${p.p} and ${p.q} make 10.`,V.chips([it.a,'+',it.b,'+',it.c])),b(`Now add the number that is left, ${p.r}, to the 10. Do not leave it out.`),
   rv(`10 + ${p.r} = ${10+p.r}. So ${q} = ${s}.`,V.big(`${q} = ${s}`))];
  const c=cross(p.s1,p.r);
  return[b(`${q}. No two make ${s===10?'ten':'10'}. ${p.dbl?`Use the double: ${p.p} + ${p.q} = ${p.s1}.`:`Add the first two: ${p.p} + ${p.q} = ${p.s1}.`}`,V.chips([it.a,'+',it.b,'+',it.c])),
   b(c?`Now add ${p.r} to ${p.s1}. ${p.s1} needs ${c.g} to make ${c.nt}, so split ${p.r} into ${c.g} and ${c.rest}.`:`Now add the last number, ${p.r}, to ${p.s1}. Count on from ${p.s1}.`),
   rv(c?`${p.s1} + ${c.g} = ${c.nt}. ${c.nt} + ${c.rest} = ${s}. So ${q} = ${s}.`:`${p.s1} + ${p.r} = ${s}. So ${q} = ${s}.`,V.big(`${q} = ${s}`))]},
 cue:it=>P(it).pair?'Find the two numbers that make 10. Add those first, then the last one.':'No two make 10. Add two of them first, then add the last one.',
 why:why([['Why look for two numbers that make 10 first?','Adding on from 10 is easy: 10 + 5 is 15',['Because the answer is always 10','Because you must add the first two'],'In 7 + 5 + 3, 7 and 3 make 10. Then 10 + 5 = 15 is easy.'],
  ['Does it matter which two numbers you add first in 4 + 3 + 6?','No, the total is 13 whatever order you use',['Yes, you must add 4 + 3 first','Yes, the answer changes'],'4 + 6 = 10, then 10 + 3 = 13. Or 4 + 3 = 7, then 7 + 6 = 13. The total is the same.']],
  mistake(K,it=>{const p=P(it);return{q:`${it.a} + ${it.b} + ${it.c}`,start:p.p,hops:[['+',p.q],['+',p.r]]}}))})}

/* ---- Make 100 (Year 3): to the next ten, then tens to 100 ---- */
{const K='L:add:Make 100';
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['To find what makes 100, count up from the number to the next ten. Then count on in tens to 100. Add the two jumps.',
  b('64 + ? = 100: 64 to 70 is 6. 70 to 100 is 3 tens, which is 30. 6 + 30 = 36. So 64 + 36 = 100.',V.nl(60,100,[[64,70],[70,100]],{marks:[64]})),
  'Check: the ones make 10 (4 + 6), and the tens make 9 tens (6 tens + 3 tens). The 1 ten from the ones makes 10 tens: 100.'],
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
 why:why([['In 64 + ? = 100, why do we go to 70 first?','From a ten, we can count on in tens to 100',['Because 70 is the answer','Because you always add 6'],'64 to 70 is 6. From 70, count in tens: 80, 90, 100 is 3 tens. 6 + 30 = 36.'],
  ['Which pair makes 100?','64 and 36',['64 and 46','64 and 44'],'64 + 36: the ones make 10 (4 + 6), and the tens make 9 tens (6 + 3), so 9 tens + 1 ten = 100. 64 + 46 = 110 and 64 + 44 = 108.'],
  ['Kim thinks 37 + 73 makes 100. Is she right?','No: 37 + 63 = 100',['Yes, she just swapped the digits','No: 37 + 70 = 100'],'37 to 40 is 3. 40 to 100 is 60. 3 + 60 = 63. 37 + 73 is 110.']])})}

/* ---- Hundreds, tens and ones (Year 3): add to one column; exchange if it makes 10 or more ---- */
{const K='L:add:Hundreds, tens and ones';
const NM=['ones','tens','hundreds','thousands'],SG=['one','ten','hundred','thousand'];
const P=it=>{const m=it.b>=100?100:it.b>=10?10:1,p=m===100?2:m===10?1:0,k=it.b/m,d=Math.floor(it.a/m)%10,nx=Math.floor(it.a/m/10)%10;return{m,p,k,d,nx,nm:NM[p],u:k===1?SG[p]:NM[p]}};
fix(K,{ans:it=>String(it.a+it.b),
 lesson:les(K,['A 3-digit number has hundreds, tens and ones. Look at what you are adding: ones, tens or hundreds. Add it to that column only.',
  b('352 + 30: 30 is 3 tens. The tens digit of 352 is 5. 5 tens + 3 tens = 8 tens. The hundreds and ones stay. So 352 + 30 = 382.',V.pv(352,3,1)),
  b('If a column makes 10 or more, exchange 10 of them for 1 in the next column. 480 + 60: 8 tens + 6 tens = 14 tens. 10 tens make 1 hundred, so that is 1 hundred and 4 tens. 4 hundreds + 1 hundred = 5 hundreds. So 480 + 60 = 540.',V.col(480,60,'+'))],
  e=>(e.a===352&&e.b===30)||(e.a===480&&e.b===60),
  e=>{const p=P(e);return[b(`Your turn: ${e.a} + ${e.b}. You are adding ${p.k} ${p.u}. Find the ${p.nm} digit of ${e.a}.`,V.pv(e.a,3,p.p)),
   b(`Add ${p.k} to that digit. If it makes 10 or more, exchange 10 for 1 in the next column.`),tap(`${e.a} + ${e.b}`,e.a+e.b,p.m)]}),
 walk:it=>{const p=P(it),s=it.a+it.b,q=`${it.a} + ${it.b}`;
  const first=b(`${q}. You are adding ${p.k} ${p.u}. The ${p.nm} digit of ${it.a} is ${p.d}.`,V.pv(it.a,3,p.p));
  if(p.d+p.k<10)return[first,b(`Add ${p.k} to the ${p.nm} digit: ${p.d} + ${p.k}. That is less than 10, so the other digits stay the same.`,V.pv(it.a,3,p.p)),
   rv(`${p.d} + ${p.k} = ${p.d+p.k}, so the ${p.nm} digit becomes ${p.d+p.k}. So ${q} = ${s}.`,V.col(it.a,it.b,'+'))];
  return[first,b(`${p.d} + ${p.k} = ${p.d+p.k} ${p.nm}. That is 10 or more, so exchange 10 ${p.nm} for 1 ${SG[p.p+1]}. Write ${(p.d+p.k)%10} in the ${p.nm} column and add 1 to the ${NM[p.p+1]} digit.${p.nx===9?` The ${NM[p.p+1]} digit is 9, and 9 + 1 = 10, so exchange again: add 1 to the ${NM[p.p+2]}.`:''}`,V.col(it.a,it.b,'+',p.p+1)),
   rv(`${q} = ${s}. The ${p.nm} made ${p.d+p.k}, which is 1 ${SG[p.p+1]} and ${(p.d+p.k)%10} ${(p.d+p.k)%10===1?SG[p.p]:NM[p.p]}.`,V.col(it.a,it.b,'+'))]},
 cue:it=>{const p=P(it);return `You are adding ${p.k} ${p.u}. Add to the ${p.nm} digit. Exchange if it makes 10 or more.`},
 why:why([['Why does only the tens digit change in 352 + 30?','30 is 3 tens, and 5 tens + 3 tens is less than 10 tens',['Because you always add to the tens','Because hundreds never change'],'352 has 5 tens. 5 + 3 = 8 tens, which is less than 10, so nothing is exchanged: 382.'],
  ['In 480 + 60, why does the hundreds digit change?','8 tens + 6 tens = 14 tens, and 10 tens make 1 hundred',['Because 60 is a hundred','It does not change: the answer is 440'],'14 tens are 1 hundred and 4 tens. 4 hundreds + 1 hundred = 5 hundreds, so 540.'],
  ['What is 659 + 9?','668',['6518','658'],'9 ones + 9 ones = 18 ones, which is 1 ten and 8 ones. 5 tens + 1 ten = 6 tens. So 668.']])})}

/* =========================== TAKING AWAY =========================== */
/* ---- Take away within 5 (Reception): cross out, count what is left ---- */
{const K='L:sub:Take away within 5';
const gone=(a,bb)=>V.emo(Array.from({length:a},(_,i)=>i<a-bb?'🦆':'💨'),a);
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Taking away means some go away. Cross out the ones that go. Count the ones that are left.',
  b('4 ducklings. 1 swims away. Cross it out. Count the ones left: 1, 2, 3. So 4 take away 1 is 3.',gone(4,1))],
  e=>e.a===4&&e.b===1,
  e=>[b(`Your turn: ${e.a} ${duck(e.a)}. ${e.b} ${e.b===1?'swims':'swim'} away.`,V.emo('🦆',e.a)),
   b(`Cross out ${e.b}. Then count the ducklings that are left.`,gone(e.a,e.b)),tap(`${e.a} − ${e.b}`,e.a-e.b)]),
 walk:it=>[b(`${it.a} ${duck(it.a)}. ${it.b} ${it.b===1?'swims':'swim'} away.`,V.emo('🦆',it.a)),
  b(`Cross out the ${it.b} that ${it.b===1?'goes':'go'} away. Then touch and count only the ducklings that are left, not the ones that swam away.`,gone(it.a,it.b)),
  rv(`Count the ones left: ${Array.from({length:it.a-it.b},(_,i)=>i+1).join(', ')}. So ${it.a} take away ${it.b} is ${it.a-it.b}.`,V.big(`${it.a} − ${it.b} = ${it.a-it.b}`))],
 cue:it=>`Cross out ${it.b}. Count the ducklings that are left.`,
 why:why([['Why do we cross out the ducklings that swim away?','So we only count the ones that are left',['So we count them twice','So more ducklings come'],'Crossing out shows which have gone. Then we count only the ducklings still there.'],
  ['5 ducklings. 2 swim away. How do we find how many are left?','Count the ducklings still there',['Count the ones that swam away','Count all 5'],'The ones still there are the ones left: 1, 2, 3. So 5 take away 2 is 3.'],
  ['After some ducklings swim away, are there more or fewer?','Fewer',['More','The same'],'Taking away makes the group smaller.']])})}

/* ---- Take away within 10 (Reception): count back ---- */
{const K='L:sub:Take away within 10';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Take away by counting back. Start at the bigger number. Jump back one for each one you take away.',
  b('9 − 3: start at 9. Jump back 3: 8, 7, 6. You land on 6. So 9 − 3 = 6.',V.nl(0,10,[[9,8],[8,7],[7,6]],{marks:[9]})),
  'Do not count the 9 as a jump: the first jump lands on 8.'],
  e=>e.a===9&&e.b===3,
  e=>[b(`Your turn: ${e.a} − ${e.b}. Start at ${e.a}.`,V.nl(0,10,[],{marks:[e.a]})),b(`Jump back ${e.b}. Say one number for each jump. Where do you land?`),tap(`${e.a} − ${e.b}`,e.a-e.b)]),
 walk:it=>{const l=seq(it.a,it.b,-1);return[b(`${it.a} − ${it.b}. Start at ${it.a}.`,V.nl(0,10,[],{marks:[it.a]})),
  b(it.b===1?`Jump back 1: say the number just before ${it.a}. Do not say ${it.a} again.`:`Jump back ${it.b}, one number for each jump. Do not say ${it.a} as a jump: the first jump lands on ${it.a-1}.`,V.nl(0,10,[],{marks:[it.a]})),
  rv(`Jump back ${it.b}: ${l.join(', ')}. You land on ${it.a-it.b}. So ${it.a} − ${it.b} = ${it.a-it.b}.`,V.nl(0,10,l.map(x=>[x+1,x]),{marks:[it.a]}))]},
 cue:it=>`Start at ${it.a}. Jump back ${it.b}, one number for each jump.`,
 why:why([['Ben works out 7 − 2. He says "7, 6" and answers 6. What went wrong?','He counted 7 as a jump. He should say 6, 5',['Nothing, 7 − 2 is 6','He should jump forward'],'Start at 7, then jump back: 6 is one jump, 5 is two jumps. So 7 − 2 = 5.'],
  ['When you take away, does the number get bigger or smaller?','Smaller, so we jump back',['Bigger, so we jump forward','It stays the same'],'Taking away leaves fewer, so we count back on the number line.'],
  ['In 9 − 3, why do we start at 9?','We take away from 9, so we start there',['Because 9 is the answer','Because we always start at 10'],'We have 9 and take 3 away, so start at 9 and jump back 3: 8, 7, 6.']])})}

/* ---- Take from 10 (Reception): the ten frame and number bonds ---- */
{const K='L:sub:Take from 10';
fix(K,{ans:it=>String(10-it.b),
 lesson:les(K,['A ten frame has 10 spaces. When it is full, there are 10.',
  b('10 − 4: 4 ducklings swim away. Count the ducklings left: 1, 2, 3, 4, 5, 6. So 10 − 4 = 6. That is the number bond: 4 and 6 make 10.',frame(6,'🦆','💨'))],
  e=>e.b===4||e.b===6,
  e=>[b(`Your turn: 10 − ${e.b}. A full ten frame, and ${e.b} ${e.b===1?'swims':'swim'} away.`,frame(10-e.b,'🦆','💨')),
   b(`Count the ducklings that are left. Or think: ${e.b} and what make 10?`),tap(`10 − ${e.b}`,10-e.b)]),
 walk:it=>[b(`10 − ${it.b}. A full ten frame of 10 ducklings. ${it.b} ${it.b===1?'swims':'swim'} away.`,frame(10-it.b,'🦆','💨')),
  b(`Count only the ducklings left in the frame, not the empty spaces. Or use the number bond: ${it.b} and what make 10?`,frame(10-it.b,'🦆','💨')),
  rv(`${it.b} and ${10-it.b} make 10. So 10 − ${it.b} = ${10-it.b}.`,V.big(`10 − ${it.b} = ${10-it.b}`))],
 cue:it=>`${it.b} and what make 10?`,
 why:why([['Why does knowing 8 and 2 make 10 help with 10 − 8?','Take 8 from 10 and the other part, 2, is left',['Because 8 is bigger than 2','It does not help'],'10 is 8 and 2. Take the 8 away and the 2 is left: 10 − 8 = 2.'],
  ['A full ten frame. 3 ducklings swim away. How many spaces are empty now?','3',['7','10'],'Each duckling that swims away leaves an empty space. 3 spaces are empty and 7 ducklings are left.'],
  ['Which number bond helps with 10 − 6?','6 and 4 make 10',['6 and 6 make 12','5 and 5 make 10'],'10 is 6 and 4. Take the 6 away and 4 are left.']])})}

/* ---- Halves (Year 1): share into 2 equal groups ---- */
{const K='L:sub:Halves';
const split=h=>V.emo('🦆',h,{w:260})+'<span style="font-size:40px">|</span>'+V.emo('🦆',h,{w:260});
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['Half means sharing into 2 equal groups. Each group is a half.',
  b('Half of 8: give one to each group, then one more each, until all 8 are shared. Each group has 4. So half of 8 is 4. Check: double 4 is 8.',split(4)),
  'If half of the ducklings swim away, the other half are left. So 8 − 4 = 4.'],
  e=>e.a===8,
  e=>[b(`Your turn: half of ${e.a}. Share ${e.a} ducklings into 2 equal groups.`,V.emo('🦆',e.a,{w:420})),
   b('Give one to each group at a time until none are left. Then count one group.'),tap(`half of ${e.a}`,e.b,1,`So what is half of ${e.a}? You choose!`)]),
 walk:it=>[b(`Half of ${it.a}. Share the ${it.a} ducklings into 2 equal groups.`,V.emo('🦆',it.a,{w:420})),
  b(`Give one to each group at a time. When ${it.a===2?'both':'all '+it.a} are shared, count just one group, not both.`,V.emo('🦆',it.a,{w:420})),
  rv(`Each group has ${it.b}. Double ${it.b} is ${it.a}, so half of ${it.a} is ${it.b}. If half swim away, ${it.b} ${it.b===1?'is':'are'} left: ${it.a} − ${it.b} = ${it.b}.`,split(it.b))],
 cue:it=>`Share ${it.a} into 2 equal groups. Count one group.`,
 why:why([['How can you check that half of 8 is 4?','Double 4: 4 + 4 = 8',['Take away 4 from 4','Add 8 and 4'],'Two equal halves put back together make the whole: 4 + 4 = 8.'],
  ['Why must the 2 groups be equal?','Half means 2 equal parts',['So one group can have more','It does not matter'],'If one group had more, they would not be halves. Halves are always the same size.'],
  ['6 ducklings. Half of them swim away. How many are left?','3, the other half',['6','2'],'Half of 6 is 3. If 3 swim away, the other 3 are left: 6 − 3 = 3.']])})}

/* ---- Take away within 20 (Year 1): take from the ones, the ten stays ---- */
{const K='L:sub:Take away within 20';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['A teen number is 1 ten and some ones. To take away ones, take them from the ones. The ten stays.',
  b('17 − 4: 17 is 1 ten and 7 ones. 7 ones take away 4 is 3 ones. The ten stays. 1 ten and 3 ones is 13. So 17 − 4 = 13.',V.pv(17,2,0))],
  e=>e.a===17&&e.b===4,
  e=>{const o=e.a-10;return[b(`Your turn: ${e.a} − ${e.b}. ${e.a} is 1 ten and ${ON(o)}.`,V.pv(e.a,2,0)),b(`Take ${e.b} from the ones. Keep the ten.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]}),
 walk:it=>{const o=it.a-10,l=it.a-it.b;return[b(`${it.a} − ${it.b}. ${it.a} is 1 ten and ${ON(o)}.`,V.pv(it.a,2,0)),
  b(`Take the ${it.b} from the ${ON(o)} only: ${o} − ${it.b}. The ten stays, so do not take anything from the ten.`,V.pv(it.a,2,0)),
  rv(`${o} − ${it.b} = ${o-it.b}. 1 ten and ${ON(o-it.b)} is ${l}. So ${it.a} − ${it.b} = ${l}.`,V.big(`${it.a} − ${it.b} = ${l}`))]},
 cue:it=>`Keep the ten. Take ${it.b} from the ${ON(it.a-10)}.`,
 why:why([['In 17 − 4, why does the ten stay?','There are enough ones: 7 ones take away 4 leaves 3',['Tens can never change','Because the answer is always 10'],'7 ones is enough to take 4 from, so we never need the ten: 1 ten and 3 ones is 13.'],
  ['Which is right for 15 − 3?','1 ten and 2 ones, so 12',['1 ten and 8 ones, so 18','5 ones take away 3, so 2'],'15 is 1 ten and 5 ones. 5 − 3 = 2 ones. The ten stays: 12.'],
  ['How can you check 16 − 4 = 12?','Add back: 12 + 4 = 16',['Take away 12 from 4','Add 16 and 4'],'Adding is the opposite of taking away. 12 + 4 = 16, so 16 − 4 = 12 is right.']])})}

/* ---- Missing numbers to 20 (Year 1): count up from what is left ---- */
{const K='L:sub:Missing numbers to 20';
fix(K,{ans:it=>String(it.b),
 lesson:les(K,['When a number is missing in a take-away, find the gap. Count up from the number that is left to the start number. The number of jumps is what was taken away.',
  b('12 − ? = 9: count up from 9 to 12: 10, 11, 12. That is 3 jumps. So 12 − 3 = 9.',V.nl(5,15,[[9,10],[10,11],[11,12]],{marks:[9]})),
  'Count the jumps, not the number you land on.'],
  e=>e.a===12&&e.b===3,
  e=>{const l=e.a-e.b,cr=l<10;return[b(`Your turn: ${e.a} − ? = ${l}. Start at ${l}. Count up to ${e.a}.`,V.nl(Math.floor(l/5)*5,Math.ceil(e.a/5)*5,[],{marks:[l,e.a]})),
   b(cr?`Jump to 10 first, then on to ${e.a}. Add up the jumps.`:`Count the jumps from ${l} to ${e.a}.`),tap(`${e.a} − ? = ${l}`,e.b,1,'So how many were taken away? You choose!')]}),
 walk:it=>{const l=it.a-it.b,cr=l<10,f=Math.floor(l/5)*5,t=Math.ceil(it.a/5)*5;return[b(`${it.a} − ? = ${l}. ${l} ${l===1?'is':'are'} left, so find the gap from ${l} up to ${it.a}.`,V.nl(f,t,[],{marks:[l,it.a]})),
  b(cr?`Count up from ${l} to 10. Then from 10 to ${it.a}. Add the two jumps. The answer is the jumps, not ${it.a}.`:`Count up from ${l} to ${it.a}, one jump at a time, and count the jumps. The answer is the jumps, not ${it.a}.`,V.nl(f,t,[],{marks:[l,it.a]})),
  rv(cr?`${l} to 10 is ${10-l}. 10 to ${it.a} is ${it.a-10}. ${10-l} + ${it.a-10} = ${it.b}. So ${it.a} − ${it.b} = ${l}.`:`From ${l} to ${it.a} is ${it.b} jumps. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,cr?[[l,10],[10,it.a]]:[[l,it.a]],{marks:[l]}))]},
 cue:it=>{const l=it.a-it.b;return l<10?`Count up from ${l} to 10, then to ${it.a}. Count the jumps.`:`Count up from ${l} to ${it.a}. Count the jumps.`},
 why:why([['Why can we count up to find 12 − ? = 9?','The gap from 9 up to 12 is how many were taken away',['Because 12 is the answer','Because counting up always gives 9'],'12 take away something leaves 9. From 9 up to 12 is 3 jumps, so 3 were taken away.'],
  ['How can you check 15 − 6 = 9?','Add back: 9 + 6 = 15',['Take away 9 from 6','Add 15 and 6'],'Adding is the opposite of taking away. 9 + 6 = 15, so 15 − 6 = 9 is right.'],
  ['In 14 − ? = 8, Jo counts up 9, 10, 11, 12, 13, 14 and answers 14. What went wrong?','She gave the number she landed on. She made 6 jumps, so it is 6',['Nothing, it is 14','She should start at 14 and count on'],'The answer is the number of jumps from 8 to 14: 6. Check: 14 − 6 = 8.']])})}

/* ---- Cross ten (Year 2): take away to 10 first ---- */
{const K='L:sub:Cross ten';
const P=it=>{const g=it.a-10;return{g,r:it.b-g}};
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['When taking away goes past 10, take away to 10 first. Then take away the rest.',
  b('13 − 5: 13 − 3 = 10. 5 is 3 and 2, so there are 2 more to take. 10 − 2 = 8. So 13 − 5 = 8.',V.nl(5,15,[[13,10],[10,8]],{marks:[13]}))],
  e=>e.a===13&&e.b===5,
  e=>[b(`Your turn: ${e.a} − ${e.b}. Start at ${e.a}. How many do you take away to get to 10?`,V.nl(0,20,[],{marks:[e.a]})),
   b(`Split ${e.b} into that number and the rest. Then take the rest away from 10.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]),
 walk:it=>{const p=P(it),l=it.a-it.b;return[b(`${it.a} − ${it.b}. Start at ${it.a}. Take away ${p.g} to get to 10.`,V.nl(0,20,[[it.a,10]],{marks:[it.a]})),
  b(`Split ${it.b} into ${p.g} and the rest. Take the rest away from 10. Do not stop at 10: there is still some of the ${it.b} to take away.`,V.nl(0,20,[[it.a,10]],{marks:[it.a]})),
  rv(`${it.b} is ${p.g} and ${p.r}. ${it.a} − ${p.g} = 10. 10 − ${p.r} = ${l}. So ${it.a} − ${it.b} = ${l}.`,V.nl(0,20,[[it.a,10],[10,l]],{marks:[it.a]}))]},
 cue:it=>`Take ${P(it).g} to get to 10. Then take the rest of the ${it.b}.`,
 why:why([['Why do we take away to 10 first in 14 − 6?','Taking away from 10 is easy',['Because the answer is always 10','Because 6 is bigger than 14'],'14 − 4 = 10. 6 is 4 and 2, so take 2 more: 10 − 2 = 8.'],
  ['To work out 12 − 5, which split helps?','5 is 2 and 3: 12 − 2 = 10, then 10 − 3',['5 is 1 and 4: 12 − 1 = 10, then 10 − 4','5 is 2 and 2: 12 − 2 = 10, then 10 − 2'],'12 has 2 ones, so take 2 to get to 10. 5 is 2 and 3, so take 3 more: 10 − 3 = 7.']],
  mistake(K,it=>{const p=P(it);return{q:`${it.a} − ${it.b}`,start:it.a,hops:[['−',p.g],['−',p.r]]}}))})}

/* ---- Take away tens (Year 2): tens take away like ones ---- */
{const K='L:sub:Take away tens';
const TW=n=>n===10?'ten tens':TN(n);
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Tens take away just like ones. 7 − 3 = 4, so 7 tens − 3 tens = 4 tens.',
  b('70 − 30: 70 is 7 tens. 30 is 3 tens. 7 tens − 3 tens = 4 tens. 4 tens is 40. So 70 − 30 = 40.',V.big('7 tens − 3 tens = 4 tens'))],
  e=>e.a===70&&(e.b===30||e.b===40),
  e=>[b(`Your turn: ${e.a} − ${e.b}. How many tens in ${e.a}? How many tens in ${e.b}?`,V.chips([e.a,'−',e.b])),
   b('Take away the tens. Then say the tens that are left as a number.'),tap(`${e.a} − ${e.b}`,e.a-e.b,10)]),
 walk:it=>{const x=it.a/10,y=it.b/10,d=x-y,l=it.a-it.b;return[b(`${it.a} − ${it.b}. ${it.a} is ${TW(x)}. ${it.b} is ${TN(y)}.`,V.chips([TW(x),'−',TN(y)])),
  b(`Take away the tens: ${TW(x)} take away ${TN(y)}. Your answer is a number of tens, so it ends in 0. Do not stop at the number of tens.`),
  rv(`${x} − ${y} = ${d}, so ${TN(d)} ${d===1?'is':'are'} left. ${TN(d)} is ${l}. So ${it.a} − ${it.b} = ${l}.`,V.big(`${it.a} − ${it.b} = ${l}`))]},
 cue:it=>`${it.a} is ${TW(it.a/10)}. Take away ${TN(it.b/10)}.`,
 why:why([['Why is 70 − 30 like 7 − 3?','7 tens − 3 tens = 4 tens, which is 40',['Because 70 − 30 is 4','Because you take away the zeros'],'70 is 7 tens and 30 is 3 tens. 7 − 3 = 4, so 4 tens are left: 40.'],
  ['Ali thinks 80 − 50 leaves 3. What did he forget?','They are tens: 3 tens is 30',['Nothing, 80 − 50 is 3','He should add'],'8 tens − 5 tens = 3 tens. 3 tens is 30, not 3.'],
  ['How many tens are in 100?','10',['1','100'],'Count in tens: 10, 20, 30 ... 100. That is 10 tens.']])})}

/* ---- Two-digit − ones (Year 2): enough ones, the tens stay ---- */
{const K='L:sub:Two-digit − ones';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['A two-digit number is tens and ones. If there are enough ones, take the ones away from the ones. The tens stay the same.',
  b('48 − 5: 48 is 4 tens and 8 ones. 8 ones − 5 ones = 3 ones. The 4 tens stay. 4 tens and 3 ones is 43. So 48 − 5 = 43.',V.pv(48,2,0))],
  e=>e.a===48&&e.b===5,
  e=>{const t=Math.floor(e.a/10),o=e.a%10;return[b(`Your turn: ${e.a} − ${e.b}. ${e.a} is ${TN(t)} and ${ON(o)}.`,V.pv(e.a,2,0)),b(`Take ${e.b} from the ones. Keep the tens.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]}),
 walk:it=>{const t=Math.floor(it.a/10),o=it.a%10,l=it.a-it.b;return[b(`${it.a} − ${it.b}. ${it.a} is ${TN(t)} and ${ON(o)}. There are enough ones to take ${it.b} away.`,V.pv(it.a,2,0)),
  b(`Take the ${it.b} from the ones only: ${o} − ${it.b}. Keep the ${TN(t)}: do not take anything from the tens.`,V.pv(it.a,2,0)),
  rv(`${o} − ${it.b} = ${o-it.b}. ${TN(t)} and ${ON(o-it.b)} is ${l}. So ${it.a} − ${it.b} = ${l}.`,V.big(`${it.a} − ${it.b} = ${l}`))]},
 cue:it=>`Keep the ${TN(Math.floor(it.a/10))}. Take ${it.b} from the ${ON(it.a%10)}.`,
 why:why([['In 48 − 5, why do the tens stay the same?','There are enough ones: 8 − 5 = 3',['Tens can never change','Because the answer is 40'],'8 ones is enough to take 5 from, so the 4 tens are not touched: 43.'],
  ['Which is right for 76 − 4?','7 tens and 2 ones, so 72',['3 tens and 6 ones, so 36','7 tens and 4 ones, so 74'],'76 is 7 tens and 6 ones. 6 − 4 = 2 ones. The 7 tens stay: 72.'],
  ['How can you check 59 − 6 = 53?','Add back: 53 + 6 = 59',['Take away 53 from 6','Add 59 and 6'],'Adding is the opposite of taking away. 53 + 6 = 59, so 59 − 6 = 53 is right.']])})}

/* ---- Two-digit − tens (Year 2): jump back in tens, the ones stay ---- */
{const K='L:sub:Two-digit − tens';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Taking away tens changes the tens. The ones stay the same.',
  b('76 − 30: 30 is 3 tens. Jump back 3 tens from 76: 66, 56, 46. The 6 ones stay. So 76 − 30 = 46.',V.nl(40,80,[[76,66],[66,56],[56,46]],{marks:[76]}))],
  e=>e.a===76&&e.b===30,
  e=>{const n=e.b/10;return[b(`Your turn: ${e.a} − ${e.b}. ${e.b} is ${TN(n)}. Start at ${e.a}.`,V.nl(fl10(e.a-e.b),ce10(e.a),[],{marks:[e.a]})),
   b(`Make ${n} ${n===1?'jump':'jumps'} of 10 back. Only the tens digit changes.`),tap(`${e.a} − ${e.b}`,e.a-e.b,10)]}),
 walk:it=>{const n=it.b/10,l=it.a-it.b,f=fl10(l),t=ce10(it.a),j=seq(it.a,n,-10);return[b(`${it.a} − ${it.b}. ${it.b} is ${TN(n)}, so make ${n} ${n===1?'jump':'jumps'} of 10 back from ${it.a}.`,V.nl(f,t,[],{marks:[it.a]})),
  b(`Each jump back of 10 takes 1 from the tens digit. The ones digit, ${it.a%10}, stays the same: do not change the ones.`,V.nl(f,t,[],{marks:[it.a]})),
  rv(`Jump back in tens: ${j.join(', ')}. ${TN(Math.floor(it.a/10))} take away ${TN(n)} leaves ${TN(Math.floor(it.a/10)-n)}, and the ones stay ${it.a%10}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,j.map(x=>[x+10,x]),{marks:[it.a]}))]},
 cue:it=>`${it.b} is ${TN(it.b/10)}. Jump back in tens from ${it.a}.`,
 why:why([['In 76 − 30, why do the ones stay 6?','30 has no ones, so only the tens change',['Because 6 is the answer','Ones never change when you take away'],'30 is 3 tens and 0 ones. 7 tens − 3 tens = 4 tens, and the 6 ones stay: 46.'],
  ['Which is right for 85 − 20?','8 tens − 2 tens = 6 tens, so 65',['85 − 2 = 83','8 − 2 = 6, so 6'],'20 is 2 tens, not 2 ones. 8 tens − 2 tens = 6 tens, and the 5 ones stay: 65.']],
  mistake(K,it=>it.b>=20?{q:`${it.a} − ${it.b}`,start:it.a,hops:Array.from({length:it.b/10},()=>['−',10])}:null))})}

/* ---- Two-digit − ones across ten (Year 2): back to the ten first ---- */
{const K='L:sub:Two-digit − ones across ten';
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['If there are not enough ones, jump back to the ten first. Then take away the rest.',
  b('52 − 7: there are only 2 ones. 52 − 2 = 50. 7 is 2 and 5, so there are 5 more to take. 50 − 5 = 45. So 52 − 7 = 45.',V.nl(40,60,[[52,50],[50,45]],{marks:[52]})),
  'If the number ends in 0, take the ones from a ten: 50 − 7 is 40 and 10 − 7, so 40 and 3: 43.'],
  e=>(e.a===52&&e.b===7)||(e.a===50&&e.b===7),
  e=>[b(e.a%10?`Your turn: ${e.a} − ${e.b}. Start at ${e.a}. How far back is the ten?`:`Your turn: ${e.a} − ${e.b}. ${e.a} has no ones, so take ${e.b} from a ten.`,V.nl(fl10(e.a-e.b),ce10(e.a+1),[],{marks:[e.a]})),
   b(e.a%10?`Split ${e.b}: jump back to the ten, then take away the rest.`:`Work out 10 − ${e.b}. The tens go down by 1.`),tap(`${e.a} − ${e.b}`,e.a-e.b)]),
 walk:it=>{const o=it.a%10,ten=it.a-o,l=it.a-it.b,f=fl10(l),t=ce10(it.a+1);
  if(!o)return[b(`${it.a} − ${it.b}. ${it.a} has no ones, so take ${it.b} from one of the tens.`,V.nl(f,t,[],{marks:[it.a]})),
   b(`${it.a} is ${it.a-10} and 10. Work out 10 − ${it.b}, then put it with the ${it.a-10}.`,V.nl(f,t,[],{marks:[it.a]})),
   rv(`10 − ${it.b} = ${10-it.b}. ${it.a-10} and ${10-it.b} is ${l}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,[[it.a,l]],{marks:[it.a]}))];
  const r=it.b-o;return[b(`${it.a} − ${it.b}. There ${o===1?'is':'are'} only ${ON(o)}, not enough to take ${it.b}. Jump back ${o} to ${ten} first.`,V.nl(f,t,[[it.a,ten]],{marks:[it.a]})),
   b(`Split ${it.b} into ${o} and the rest. Take the rest away from ${ten}. Do not swap them round to ${it.b} − ${o} in the ones: you take away from ${it.a}, so the answer is less than ${ten}.`,V.nl(f,t,[[it.a,ten]],{marks:[it.a]})),
   rv(`${it.b} is ${o} and ${r}. ${it.a} − ${o} = ${ten}. ${ten} − ${r} = ${l}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,[[it.a,ten],[ten,l]],{marks:[it.a]}))]},
 cue:it=>{const o=it.a%10;return o?`Jump back ${o} to ${it.a-o}. Then take away the rest of the ${it.b}.`:`Split ${it.a} into ${it.a-10} and 10. Take ${it.b} from the 10.`},
 why:why([['Why do we jump back to 50 first in 52 − 7?','There are only 2 ones, so we use them up and then take from a ten',['Because 50 is the answer','Because 7 is bigger than 52'],'52 − 2 = 50. 7 is 2 and 5, so take 5 more: 50 − 5 = 45.'],
  ['Max thinks 52 − 7 leaves 55. What went wrong?','He did 7 − 2 in the ones. It is 45',['Nothing, 52 − 7 is 55','He should add 7'],'You cannot take 7 ones from 2 ones, so go back to 50 first: 52 − 2 = 50, then 50 − 5 = 45.']],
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
   b(p.ob?`Start at ${it.a}. Take away the ${TN(p.tb/10)} first: jump back in tens. Then take away the ${ON(p.ob)}. Take away both parts, not just the tens.`:`Start at ${it.a}. Jump back ${TN(p.tb/10)}. The ones stay the same.`,V.nl(f,t,[],{marks:[it.a]})),
   rv(p.ob?`${it.a} − ${p.tb} = ${m}. ${m} − ${p.ob} = ${l}. So ${it.a} − ${it.b} = ${l}.`:`${it.a} − ${p.tb} = ${l}.`,V.nl(f,t,p.ob?[[it.a,m],[m,l]]:[[it.a,l]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return p.ob?`${it.b} is ${TN(p.tb/10)} and ${ON(p.ob)}. Take away the tens, then the ones.`:`${it.b} is ${TN(p.tb/10)}. Jump back in tens.`},
 why:why([['Why do we split 25 into 20 and 5 to work out 68 − 25?','Taking away the tens, then the ones, is two easy steps',['Because 5 is the answer','Because 25 is bigger than 68'],'68 − 20 = 48 is an easy jump back of 2 tens. Then 48 − 5 = 43 only changes the ones.'],
  ['Eva thinks 68 − 25 leaves 48. What did she forget?','She took away the 20 but not the 5',['Nothing, 68 − 25 is 48','She took away too many tens'],'68 − 20 = 48. Then take away the 5 ones: 48 − 5 = 43.']],
  mistake(K,it=>{const p=P(it);return p.ob?{q:`${it.a} − ${it.b}`,start:it.a,hops:[['−',p.tb],['−',p.ob]]}:null}))})}

/* ---- Two-digit − two-digit across ten (Year 2): tens, then ones via the ten ---- */
{const K='L:sub:Two-digit − two-digit across ten';
const P=it=>{const tb=fl10(it.b),ob=it.b%10,m=it.a-tb,om=m%10,ten=m-om;return{tb,ob,m,om,ten,r:ob-om}};
fix(K,{ans:it=>String(it.a-it.b),
 lesson:les(K,['Take away the tens first. Then take away the ones. If there are not enough ones, stop at the ten on the way.',
  b('63 − 27: 27 is 20 and 7. 63 − 20 = 43. 43 has only 3 ones, so split 7 into 3 and 4. 43 − 3 = 40. 40 − 4 = 36. So 63 − 27 = 36.',V.nl(30,70,[[63,43],[43,40],[40,36]],{marks:[63]}))],
  e=>e.a===63&&e.b===27,
  e=>{const p=P(e);return[b(`Your turn: ${e.a} − ${e.b}. ${e.b} is ${TN(p.tb/10)} and ${ON(p.ob)}. Take away the tens first.`,V.nl(fl10(e.a-e.b),ce10(e.a+1),[],{marks:[e.a]})),
   b('Then take away the ones. Stop at the ten on the way.'),tap(`${e.a} − ${e.b}`,e.a-e.b)]}),
 walk:it=>{const p=P(it),l=it.a-it.b,f=fl10(l),t=ce10(it.a+1);
  const first=b(`${it.a} − ${it.b}. ${it.b} is ${TN(p.tb/10)} and ${ON(p.ob)}. Take away the tens first: ${it.a} − ${p.tb} = ${p.m}.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]}));
  if(!p.om)return[first,b(`Now take away the ${ON(p.ob)}. ${p.m} has no ones, so take them from a ten: ${p.m} is ${p.m-10} and 10. Work out 10 − ${p.ob}.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]})),
   rv(`10 − ${p.ob} = ${10-p.ob}. ${p.m-10} and ${10-p.ob} is ${l}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,[[it.a,p.m],[p.m,l]],{marks:[it.a]}))];
  return[first,b(`Now take away the ${ON(p.ob)}. ${p.m} has only ${ON(p.om)}, so jump back ${p.om} to ${p.ten} first, then take the rest. Do not swap them round to ${p.ob} − ${p.om} in the ones.`,V.nl(f,t,[[it.a,p.m]],{marks:[it.a]})),
   rv(`${p.ob} is ${p.om} and ${p.r}. ${p.m} − ${p.om} = ${p.ten}. ${p.ten} − ${p.r} = ${l}. So ${it.a} − ${it.b} = ${l}.`,V.nl(f,t,[[it.a,p.m],[p.m,p.ten],[p.ten,l]],{marks:[it.a]}))]},
 cue:it=>{const p=P(it);return `Take away ${p.tb} first. Then take the ${p.ob}, stopping at the ten.`},
 why:why([['In 63 − 27, why do we stop at 40 on the way?','43 has only 3 ones, so take those first, then 4 more from 40',['Because 40 is the answer','Because you always stop at 40'],'63 − 20 = 43. 7 is 3 and 4: 43 − 3 = 40, then 40 − 4 = 36.'],
  ['Raj thinks 63 − 27 leaves 44. What went wrong?','He did 7 − 3 in the ones. There are not enough ones, so it is 36',['Nothing, 63 − 27 is 44','He should add 27'],'You cannot take 7 ones from 3 ones. Take the tens: 63 − 20 = 43. Then 43 − 3 = 40 and 40 − 4 = 36.']],
  mistake(K,it=>{const p=P(it);return p.om?{q:`${it.a} − ${it.b}`,start:it.a,hops:[['−',p.tb],['−',p.om],['−',p.r]]}:null}))})}
})();
