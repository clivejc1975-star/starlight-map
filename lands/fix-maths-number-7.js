/* audit 7 Dec 2026: fixes for the units in packet maths-number-7 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch. */
(function(){const T=TEACH;
const V=T.v,A=T.A,N=T.nums,strip=T.strip;
/* speech: symbols said as words, so a UK voice reads the maths naturally */
const SP=s=>strip(s).replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − (?=[\d£a-z(])/g,' minus ').replace(/−(?=\d)/g,'negative ').replace(/ = /g,' equals ').replace(/(\d)n\b/g,'$1 n').replace(/(\d)x\b/g,'$1 x').replace(/, …/g,', and so on');
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const upto=(n,k)=>Array.from({length:n},(_,i)=>(i+1)*k);
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const mn=v=>v<0?'−'+(-v):String(v);
const pl=(n,one,many)=>`${n} ${n===1?one:(many||one+'s')}`;
/* her own turn at the end of a lesson: the fresh example's question, with no steps shown */
const tapOn=(ex,ask)=>{const ch=T.choices(ex),a=T.A(ex);const opts=ch.slice(0,4);
 return{text:ask,say:SP(ask+' '+strip(ex.line||'')),html:`<div class="tv-big">${strip(ex.big||'')}</div>`,tap:{opts:opts.map(T.esc),ans:opts.indexOf(a),no:'Not that one. Use the steps from the example.'}}};
const freshEx=(key,ex)=>{if(ex&&!ex.__why&&ex.ch)return ex;const g=T.genFor(key);for(let i=0;i<20;i++){const e=g&&g();if(e&&!e.__why)return e}return null};

/* ================= Pattern Tower (Year 6) ================= */

/* ---------- Formulae ---------- */
const KF='L:f-ra:Formulae';
const fParse=it=>{const s=strip(it.line);const n=+(s.match(/(?:when n is|for) (\d+)/)||[])[1];const [a,c]=N(it.big);return{n,a,c,y:/^y/.test(strip(it.big))}};
T.fix(KF,{
 lesson:ex=>{ex=freshEx(KF,ex);const out=[
  b('A formula is a rule with a letter in it. Put the number in place of the letter. 3n means 3 × n, not 3 + n. Do the times part first, then add.'),
  b('y = 3n + 25 when n = 4: 3 × 4 = 12, then 12 + 25 = 37. So y = 37.',V.steps(['3n means 3 × n','3 × 4 = 12','12 + 25 = 37'])),
  b('Cost = £6 × hours + £24, for 5 hours: 5 hours at £6 is 5 × £6 = £30. The £24 is paid only once, so add it once: £30 + £24 = £54.',V.steps(['5 × £6 = £30','£30 + £24 = £54']))];
  if(ex)out.push(tapOn(ex,'Your turn! Swap in the number, times first, then add. Which is the answer?'));return out},
 walk:it=>{const {n,a,c,y}=fParse(it);
  if(y)return[b(`${a}n means ${a} × n, not ${a} + n. Put ${n} in place of n: ${a} × ${n} = ${a*n}.`),
   b(`Times first, then add the ${c}: ${a*n} + ${c}.`),
   rv(`${a*n} + ${c} = ${a*n+c}. So y = ${A(it)}.`)];
  return[b(`Every hour costs £${a}, so ${n} hours cost ${n} × £${a} = £${a*n}.`),
   b(`The £${c} is a fixed charge: you pay it once, not every hour. Add it once: £${a*n} + £${c}.`),
   rv(`£${a*n} + £${c} = £${a*n+c}. It costs ${A(it)}.`)]},
 cue:it=>{const {n,a,c,y}=fParse(it);return y?`Swap n for ${n}. Work out ${a} × ${n} first, then add ${c}.`:`Times the hours by £${a}, then add the £${c} once.`},
 why:[...T.mcs([['What does 4n mean?','4 × n',['4 + n','The number 4 written twice'],'A number written right next to a letter means multiply: 4n is 4 lots of n, so when n = 5, 4n = 20.'],
  ['y = 5n + 1. When n = 3, what do you work out first?','5 × 3',['5 + 3','3 + 1'],'Times comes before add: 5 × 3 = 15, then 15 + 1 = 16.'],
  ['Cost = £2 × hours + £18. Which part do you pay only once?','The £18',['The £2','Both, every hour'],'The £2 is paid for every hour, so it is multiplied by the hours. The £18 is a fixed charge, added once.']]),T.mistake(KF)]});

/* ---------- Linear sequences ---------- */
const KS='L:f-ra:Linear sequences';
const sParse=it=>{const q=N(it.big);const s=strip(it.line);return{q,st:q[0],d:q[1]-q[0],k:+(s.match(/the (\d+)th term/)||[])[1],rule:/nth term/.test(s)}};
T.fix(KS,{
 lesson:ex=>{ex=freshEx(KS,ex);const d0=ex&&sParse(ex).d===3?4:3;const s1=d0+2,s2=d0-1;const sq=s=>[0,1,2,3].map(i=>s+i*d0);
  const out=[
  b('A linear sequence goes up by the same jump every time. n stands for the position: the 1st term has n = 1, the 2nd term has n = 2, and so on.'),
  b(`${sq(s1).join(', ')}: the jump is ${d0}, so the rule starts ${d0}n. When n = 1, ${d0}n is ${d0}, but the 1st term is ${s1}: add 2. Rule: ${d0}n + 2.`,V.chips(sq(s1).map(String))),
  b(`${sq(s2).join(', ')}: the jump is ${d0} again, so ${d0}n. When n = 1, ${d0}n is ${d0}, but the 1st term is ${s2}: take away 1. Rule: ${d0}n − 1.`,V.chips(sq(s2).map(String))),
  b(`To find a term far along, count the jumps. From the 1st term to the 2nd term is 1 jump, so from the 1st term to the 10th term is 9 jumps, one fewer than 10. In ${sq(s1).join(', ')}, the 10th term is ${s1} + 9 × ${d0} = ${s1} + ${9*d0} = ${s1+9*d0}. The rule agrees: ${d0} × 10 + 2 = ${s1+9*d0}.`)];
  if(ex)out.push(tapOn(ex,'Your turn! Use the jump. Which is the answer?'));return out},
 walk:it=>{const {q,st,d,k,rule}=sParse(it);
  if(rule){const c=st-d;return[b(`The jump is ${d}, so the rule starts with ${d} × n.`,V.chips(q.map(mn))),
   b(`When n = 1, ${d} × 1 = ${d}, but the 1st term is ${mn(st)}. Careful: the number on the end of the rule is not the 1st term itself. What do you add or take away to get from ${d} to ${mn(st)}?`),
   rv(`${mn(st)} − ${d} = ${mn(c)}, so ${c===0?'add nothing':c<0?`take away ${-c}`:`add ${c}`}. The rule is ${A(it)}. Check the 2nd term: ${d} × 2 ${c<0?'− '+(-c):'+ '+c} = ${mn(2*d+c)}.`)]}
  const P=(k-1)*d,a=st+P;
  return[b(`The 1st term is ${mn(st)} and the jump is ${d}.`),
   b(`From the 1st term to the ${k}th term is ${k-1} jumps, one fewer than ${k}. So add ${k-1} jumps of ${d} to ${mn(st)}.`),
   rv(`${k-1} × ${d} = ${P}, and ${st<0?`${P} − ${-st}`:`${st} + ${P}`} = ${a}. The ${k}th term is ${A(it)}.`)]},
 cue:it=>{const {k,rule}=sParse(it);return rule?'The jump gives the number in front of n. Then make n = 1 give the 1st term.':`Find the jump. How many jumps from the 1st term to the ${k}th term?`},
 why:[...T.mcs([['In 2, 5, 8, 11, what does the rule start with?','3n, because the jump is 3',['2n, because it starts at 2','n + 3, because you add 3'],'The jump is 3, so the times-table part of the rule is 3n. Then adjust: when n = 1, 3n is 3 but the 1st term is 2, so take away 1. The full rule is 3n − 1.'],
  ['How many jumps are there from the 1st term to the 10th term?','9',['10','11'],'From the 1st term to the 2nd term is 1 jump, so to the 10th term it is one fewer than 10: 9 jumps.'],
  ['In a sequence rule, what does n stand for?','The position of the term: 1st, 2nd, 3rd and so on',['The jump between terms','The first term'],'n counts the places: n = 1 is the 1st term, n = 2 is the 2nd term. Put n into the rule to get that term.']]),T.mistake(KS)]});

/* ---------- Missing numbers and two unknowns ---------- */
const KM='L:f-ra:Missing numbers and two unknowns';
T.fix(KM,{
 lesson:ex=>{ex=freshEx(KM,ex);const out=[
  b('An equation is balanced, like scales. To find the missing number, undo each step in reverse, and do the same to both sides: undo the add first, then undo the times.'),
  b('4x + 35 = 63: take away 35 from both sides, so 4x = 28. 4x means 4 × x, so divide both sides by 4: x = 7.',V.steps(['4x + 35 = 63','4x = 28','x = 7'])),
  b('Two unknowns: two numbers add to 24, and the first minus the second is 6. The first is 6 bigger, so take that extra 6 off the total: 24 − 6 = 18. Now the two numbers are the same size, so halve: 18 ÷ 2 = 9. The second is 9 and the first is 9 + 6 = 15.',V.bar([{v:9,label:'second: 9'},{v:9,label:'first: 9'},{v:6,label:'+ 6'}],'24')),
  b('If the first minus the second is negative, the second is the bigger one. Two numbers add to 30, and the first minus the second is −4: 30 − 4 = 26, and half of 26 is 13. So the first is 13 and the second is 13 + 4 = 17.')];
  if(ex)out.push(tapOn(ex,'Your turn! Which is the answer?'));return out},
 walk:it=>{const e=strip(it.big);
  if(/x/.test(e)){const [a,c,t]=N(e);return[b(`Undo the + ${c} first: take away ${c} from both sides. ${a}x = ${t} − ${c} = ${t-c}.`),
   b(`Careful: ${t-c} is ${a}x, not x. ${a}x means ${a} × x, so divide both sides by ${a}: x = ${t-c} ÷ ${a}.`),
   rv(`${t-c} ÷ ${a} = ${(t-c)/a}, so x = ${A(it)}. Check: ${a} × ${(t-c)/a} + ${c} = ${t}.`)]}
  const [s0,df]=N(e);
  if(df===0){const h=s0/2;return[b(`The first minus the second is 0, so the two numbers are the same.`),b(`Two equal numbers make ${s0}: halve ${s0}.`),rv(`${s0} ÷ 2 = ${h}. Check: ${h} + ${h} = ${s0}. So: ${A(it)}.`)]}
  if(df>0){const y=(s0-df)/2,x=y+df;return[
   b(`The first is ${df} bigger than the second. Take that extra ${df} off the total: ${s0} − ${df} = ${s0-df}.`),
   b(`Now the two numbers are the same size, so ${s0-df} is two equal parts. Halve it to find the second number. The first is the bigger one, so do not swap them round.`),
   rv(`Half of ${s0-df} is ${y}, so the second is ${y}. The first is ${y} + ${df} = ${x}. Check: ${x} + ${y} = ${s0} and ${x} − ${y} = ${df}. So: ${A(it)}.`)]}
  const m=-df,x=(s0-m)/2,y=x+m;return[
   b(`The first minus the second is −${m}, so the second is ${m} bigger than the first. Take that extra ${m} off the total: ${s0} − ${m} = ${s0-m}.`),
   b(`Now the two numbers are the same size, so ${s0-m} is two equal parts. Halve it to find the first number. The second is the bigger one, so do not swap them round.`),
   rv(`Half of ${s0-m} is ${x}, so the first is ${x}. The second is ${x} + ${m} = ${y}. Check: ${x} + ${y} = ${s0} and ${x} − ${y} = −${m}. So: ${A(it)}.`)]},
 cue:it=>{const e=strip(it.big);if(/x/.test(e)){const [a,c]=N(e);return `Undo the + ${c} first, then undo the × ${a}.`}
  const [,df]=N(e);return df<0?'The second is the bigger one. Take the difference off the total, then halve.':df===0?'The difference is 0, so the two numbers are the same.':'The first is the bigger one. Take the difference off the total, then halve.'},
 why:[...T.mcs([['To solve 2x + 3 = 11, what do you do first?','Take away 3 from both sides',['Add 3 to both sides','Divide 11 by 2'],'Undo the + 3 first: 2x = 8, then divide by 2: x = 4.'],
  ['Two numbers add to 20, and the first is 4 bigger. Why work out 20 − 4 = 16?','Taking off the extra 4 leaves two equal numbers',['16 is the bigger number','16 is the answer'],'The first is the second plus 4. Take the 4 away and what is left is two equal numbers: 16 ÷ 2 = 8. So the second is 8 and the first is 12.']]),T.mistake(KM)]});

/* ================= times tables ================= */
const EASY=[1,2,5,10];
function fact(m,t){const r=m*t;
 switch(t){case 1:return[`Times 1 leaves a number the same.`,`${m} × 1 = ${m}.`];
  case 2:return[`Times 2 is double.`,`Double ${m} is ${r}.`];
  case 10:return[`Times 10: ${pl(m,'ten')}.`,`${pl(m,'ten')} ${m===1?'makes':'make'} ${r}.`];
  case 5:return[`Times 5 is half of times 10.`,`${m} × 10 = ${m*10}, and half of ${m*10} is ${r}.`];
  case 4:return[`Times 4 is double, then double again.`,`Double ${m} is ${2*m}. Double ${2*m} is ${r}.`];
  case 8:return[`Times 8 is double three times.`,`${m}, then ${2*m}, then ${4*m}, then ${r}.`];
  case 3:return[`Times 3 is times 2, and one more lot.`,`${m} × 2 = ${2*m}. Add ${m} more: ${r}.`];
  case 6:return[`Times 6 is double the 3s.`,`${m} × 3 = ${3*m}. Double it: ${r}.`];
  case 9:return[`Times 9 is times 10, take away one lot.`,`${m} × 10 = ${10*m}. Take away ${m}: ${r}.`];
  case 11:return[`Times 11 is times 10, and one more lot.`,`${m} × 10 = ${10*m}. Add ${m}: ${r}.`];
  case 12:return[`Times 12 is times 10 add times 2.`,`${m} × 10 = ${10*m} and ${m} × 2 = ${2*m}. ${10*m} + ${2*m} = ${r}.`];
  case 7:return[`Times 7 is times 5 add times 2.`,`${m} × 5 = ${5*m} and ${m} × 2 = ${2*m}. ${5*m} + ${2*m} = ${r}.`];
  default:return[`Count in ${t}s, ${m} times.`,`${upto(m,t).join(', ')}.`]}}
/* swap to the easier fact: an easy number of a hard table, or 1, 2 or 10 lots of 5 (5 × 2 is "double 5", easier than half of 2 × 10) */
const swapped=(n,k)=>(!EASY.includes(k)&&EASY.includes(n))||(k===5&&[1,2,10].includes(n));
const mulPicT=(n,k)=>n*k<=60?V.arr(n,k,{s:n*k>36?20:26}):V.big(`${n} groups of ${k}`);
/* the method for n × k: [plan, working] */
const mulPlan=(n,k)=>{if(swapped(n,k)){const f=fact(k,n);return[`Swap them round: ${n} × ${k} is the same as ${k} × ${n}. ${f[0]}`,f[1]]}return fact(n,k)};
function mulWalk(n,k){const f=mulPlan(n,k);const said=f[1]===`${n} × ${k} = ${n*k}.`;
 return[b(`${n} × ${k} means ${pl(n,'group')} of ${k}.`,mulPicT(n,k)),b(f[0]),rv(said?f[1]:`${f[1]} So ${n} × ${k} = ${n*k}.`)]}
/* a tap at the end of a times-table lesson */
const tapBeat=(q,sayQ,ans,step,html,opts0)=>{const o=opts0||[...new Set([ans,ans+step,Math.max(0,ans-step)])];const opts=sh(o);
 return{text:`Your turn: ${q}`,say:`Your turn. ${sayQ}`,html:html||V.big(q),tap:{opts:opts.map(String),ans:opts.indexOf(ans),no:'Not that one. Look at the steps again.'}}};
/* her own turn uses a number that is not the example's, and not the question she is on */
const other=(avoid,from)=>{for(const v of from)if(!avoid.includes(v))return v;return from[0]};
const exK=(ex,dk)=>ex&&+ex.k||dk;

/* the times-table "why" questions: rows of dots, not the untaught word "array" */
const TMW=T.mcs([
 ['Why is 4 × 3 the same as 3 × 4?','Rows of dots turned round still have the same number of dots',['Because 4 is bigger','They are not the same'],'4 rows of 3 dots, turned on their side, are 3 rows of 4 dots: still 12 dots.'],
 ['How can the 10s help you with the 9s?','Do times 10, then take away one lot',['Add 9 to the 10s answer','The 9s have no pattern'],'9 lots is one lot fewer than 10 lots: 6 × 9 = 60 − 6 = 54.'],
 ['How can the 2s help you with the 4s?','Double the 2s answer',['Add 2 to the 2s answer','Halve the 2s answer'],'4 is double 2, so 7 × 4 is double 7 × 2: double 14 is 28.'],
 ['How can the 10s help you with the 5s?','Halve the 10s answer',['Double the 10s answer','Take away 5 from the 10s answer'],'5 is half of 10, so 8 × 5 is half of 80: 40.']]);
const TDW=T.mcs([
 ['How can you check 24 ÷ 6 = 4?','Times it back: 4 × 6 = 24',['Add 24 and 6','Take 4 away from 24'],'Times undoes divide, so 4 × 6 should give 24 again.'],
 ['Which times fact helps with 35 ÷ 5?','7 × 5 = 35',['5 + 30 = 35','35 − 5 = 30'],'35 ÷ 5 asks how many 5s make 35. 7 × 5 = 35, so it is 7.'],
 ['What does 12 ÷ 3 mean?','How many 3s make 12, or 12 shared into 3 equal groups',['12 take away 3','3 lots of 12'],'Dividing is sharing equally, or grouping: 12 shared into 3 groups is 4 each, and four 3s make 12.']]);

/* ---------- Stables: count equal groups ---------- */
T.fix('T:mul:groups',{
 lesson:ex=>{const k=exK(ex,2);const n=ex&&+ex.n===3?4:3;const n2=other([n,ex&&+ex.n],[5,2,4,1]);
  return[b(`Groups of the same size can be counted in jumps. ${n} groups of ${k}: count in ${k}s.`,V.arr(n,k)),
   b(`Point at each group and say one number for each: ${upto(n,k).join(', ')}.`),
   b(`So ${n} groups of ${k} make ${n*k}. We write ${n} × ${k} = ${n*k}.`),
   tapBeat(`${n2} × ${k} = ?`,`What is ${n2} times ${k}? That is ${pl(n2,'group')} of ${k}.`,n2*k,k,V.arr(n2,k))]},
 walk:it=>{const n=+it.n,k=+it.k;return[b(`There ${n===1?'is 1 group':`are ${n} groups`} with ${k} in each.`,V.arr(n,k)),
  b(n===1?`There is only 1 group, so count what is in it.`:`Count in ${k}s, one number for each group. You will say ${n} numbers.`),
  rv(`${n===1?'':upto(n,k).join(', ')+'. '}${pl(n,'group')} of ${k} ${n===1?'makes':'make'} ${n*k}. ${n} × ${k} = ${n*k}.`)]},
 ans:it=>String(it.n*it.k),
 cue:it=>+it.n===1?'There is just one stable. Count what is in it.':`Count in ${it.k}s: say one number for each stable.`,
 why:T.mcs([
  ['What does 3 × 5 mean?','3 groups of 5',['3 add 5','The number 35'],'× means groups of. 3 groups of 5: 5, 10, 15. So 3 × 5 = 15.'],
  ['You count 4 groups of 2 in 2s. What do you say?','2, 4, 6, 8',['1, 2, 3, 4','2, 3, 4, 5'],'Each group adds 2 more, so you count in 2s: 2, 4, 6, 8. 4 groups of 2 make 8.'],
  ['Why must the groups be the same size to count in jumps?','So every jump adds the same number',['So they look tidy','So there are always 2 groups'],'Counting in 5s only works if every group has 5: each jump adds 5 more.'],
  ['Why is 4 × 3 the same as 3 × 4?','Rows of dots turned round still have the same number of dots',['Because 4 is bigger','They are not the same'],'4 rows of 3 dots, turned on their side, are 3 rows of 4 dots: still 12 dots.']])});

/* ---------- Rainbow Bridge: each stone is k more than the one before. Item n = the stone she must fill (n × k). ---------- */
T.fix('T:mul:bridge',{
 lesson:ex=>{const k=exK(ex,2);
  return[b(`On the rainbow bridge every jump is ${k}. Start at 0 and count in ${k}s: ${upto(4,k).join(', ')}.`,V.nl(0,k*4,[[0,k],[k,2*k],[2*k,3*k],[3*k,4*k]])),
   b(`Each stone is ${k} more than the stone before. So 3 jumps of ${k} land on ${3*k}, and 3 × ${k} = ${3*k}.`),
   b(`To find the next stone, take the number before it and jump ${k} more: ${3*k} + ${k} = ${4*k}.`),
   tapBeat(`${5*k} + ${k} = ?`,`The stone says ${5*k}. Jump ${k} more. What comes next?`,6*k,k,undefined,[...new Set([6*k,7*k,5*k+1,5*k])].slice(0,3))]},
 walk:it=>{const k=+it.k,n=Math.max(1,+it.n||1),p=(n-1)*k;
  return[b(`Every jump is ${k}. The stone before the ? says ${p}.`,V.nl(0,n*k,Array.from({length:n},(_,i)=>[i*k,(i+1)*k]))),
   b(`Jump ${k} more: count on ${k} from ${p}.`),
   rv(`${p} + ${k} = ${n*k}. The stone says ${n*k}: ${pl(n,'jump')} of ${k} ${n===1?'lands':'land'} on ${n*k}.`)]},
 ans:it=>String(Math.max(1,+it.n||1)*it.k),
 cue:it=>`Every jump is ${it.k}. Find the stone before the ? and add ${it.k}.`,
 why:T.mcs([
  ['On the bridge every jump is 5. The stone says 20. What comes next?','25',['21','30'],'Each jump adds 5, not 1: 20 + 5 = 25.'],
  ['Start at 0 and make 3 jumps of 4. Where do you land?','12',['7','4'],'4, 8, 12: 3 jumps of 4 land on 12, and 3 × 4 = 12.'],
  ['Counting in 10s: 10, 20, 30. What is the pattern?','Each number is 10 more than the one before',['Each number is 1 more than the one before','Each number is double the one before'],'Every jump is 10, so each number is 10 more: 40 comes next.']])});

/* ---------- Magic Stars: use a fact you know ---------- */
T.fix('T:mul:mul',{
 lesson:ex=>{const k=exK(ex,2);const n=ex&&+ex.n===3?4:3;const n2=other([n,ex&&+ex.n],[5,6,7,2]);const f=mulPlan(n,k);const f2=mulPlan(n2,k);
  return[b(`${n} × ${k} means ${pl(n,'group')} of ${k}. Use a fact you already know to find it fast.`,mulPicT(n,k)),b(f[0]),b(f[1]===`${n} × ${k} = ${n*k}.`?f[1]:`${f[1]} So ${n} × ${k} = ${n*k}.`),
   tapBeat(`${n2} × ${k} = ?`,`What is ${n2} times ${k}? ${f2[0]}`,n2*k,k)]},
 walk:it=>mulWalk(+it.n,+it.k),ans:it=>String(it.n*it.k),cue:it=>mulPlan(+it.n,+it.k)[0],why:TMW});

/* ---------- Tea Party: share fairly ---------- */
const fr=k=>pl(k,'friend');
T.fix('T:div:share',{
 lesson:ex=>{const k=exK(ex,2);const kd=k===1?2:k;const n=3,tot=n*kd;const out=[
  b(`Sharing fairly: give one each, round and round, until none are left.`,V.dots(tot,{gap:kd,s:26})),
  b(`${tot} cakes between ${fr(kd)}. Each round uses ${kd}: ${upto(n,1).map(i=>tot-i*kd).join(', ')} left.`),
  b(`${n} rounds, so each friend has ${n}. ${tot} ÷ ${kd} = ${n}.`)];
  if(k===1)out.push(b('With only 1 friend, every round gives her one more, so she gets them all.'));
  const n2=other([n,ex&&+ex.n],[4,5,2,6]);
  out.push(tapBeat(`${n2*k} ÷ ${k} = ?`,k===1?`Share ${n2} cakes with 1 friend. How many does she get?`:`Share ${n2*k} cakes between ${fr(k)}. How many does each friend get?`,n2,1));return out},
 walk:it=>{const n=+it.n,k=+it.k,tot=n*k;return[
  b(k===1?`Share ${tot} with 1 friend. Each round, give her one.`:`Share ${tot} between ${fr(k)}. Each round, give one each: that uses ${k}.`,V.dots(Math.min(tot,40),{gap:k,s:22})),
  b(`Keep going round until none are left, and count the rounds.`),
  rv(`${upto(n,1).map(i=>`Round ${i}: ${tot-i*k} left`).join('. ')}. ${pl(n,'round')}, so ${k===1?`she gets ${n}`:`${n} each`}. ${tot} ÷ ${k} = ${n}.`)]},
 ans:it=>String(it.n),
 cue:()=>'Give one each, round and round, and count the rounds.',why:TDW});

/* ---------- Royal Feast: the times table backwards ---------- */
function divStrategy(tot,k,n){if(n===10&&k!==10)return[`Try a big jump first: 10 lots of ${k}.`,`10 × ${k} = ${tot}. So it is 10 jumps.`];
 switch(k){case 2:return[`Dividing by 2 is halving. Find half of ${tot}.`,`Half of ${tot} is ${n}.`];
  case 10:return[`How many tens make ${tot}?`,`${pl(n,'ten')} ${n===1?'makes':'make'} ${tot}.`];
  case 4:return[`Dividing by 4 is halving, then halving again.`,`Half of ${tot} is ${tot/2}, half again is ${n}.`];
  case 8:return[`Dividing by 8 is halving three times.`,`${tot}, then ${tot/2}, then ${tot/4}, then ${n}.`];
  case 1:return[`Groups of 1: each group has just one in it.`,`So there ${n===1?'is 1 group':`are ${n} groups`}.`]}
 if(n<=5)return[`Count in ${k}s until you reach ${tot}, and count the jumps.`,`${upto(n,k).join(', ')}. That is ${pl(n,'jump')}.`];
 const s=n>=10?10:5;return[`Jump-start with a fact you know: ${s} × ${k} = ${s*k}. Then count on in ${k}s to ${tot}.`,`${Array.from({length:n-s},(_,i)=>(s+i+1)*k).join(', ')}. That is ${s} + ${n-s} = ${n} jumps.`]}
const divPic=(tot,k)=>tot<=40?V.dots(tot,{gap:k,s:22,w:520}):V.big(`? × ${k} = ${tot}`);
function divWalk(n,k){const tot=n*k,f=divStrategy(tot,k,n);return[b(`${tot} ÷ ${k} asks: how many ${k}s make ${tot}? Use the ${k} times table backwards.`,divPic(tot,k)),
 b(f[0]),rv(`${f[1]} Check: ${n} × ${k} = ${tot}. So ${tot} ÷ ${k} = ${n}.`)]}
T.fix('T:div:div',{
 lesson:ex=>{const k=exK(ex,2);const n=ex&&+ex.n===4?5:4;const tot=n*k;const f=divStrategy(tot,k,n);const n2=other([n,ex&&+ex.n],[6,3,7,2]);
  return[b(`Dividing is the times table backwards. ${tot} ÷ ${k}: how many ${k}s make ${tot}?`,divPic(tot,k)),b(f[0]),
   b(`${f[1]} Check: ${n} × ${k} = ${tot}. So ${tot} ÷ ${k} = ${n}.`),
   tapBeat(`${n2*k} ÷ ${k} = ?`,`What is ${n2*k} divided by ${k}? How many ${k}s make ${n2*k}?`,n2,1)]},
 walk:it=>divWalk(+it.n,+it.k),ans:it=>String(it.n),cue:it=>`How many ${it.k}s make ${it.n*it.k}? Use the ${it.k} times table backwards.`,why:TDW});
})();
