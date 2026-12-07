/* audit 7 Dec 2026: fixes for the units in packet maths-number-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Every unit: a lesson that teaches the method on its own worked example (never the question she then taps), ending in her TAP;
   a walk-through about THIS question whose first-miss beats stop one step short; a cue for the hint strip; unit-specific why questions. */
(function(){const T=TEACH;
const V=T.v,A=T.A,N=T.nums,strip=T.strip,fmt=T.fmt;
/* ---------- speech ---------- */
const FW={2:['half','halves'],3:['third','thirds'],4:['quarter','quarters'],5:['fifth','fifths'],6:['sixth','sixths'],7:['seventh','sevenths'],8:['eighth','eighths'],10:['tenth','tenths'],12:['twelfth','twelfths'],14:['fourteenth','fourteenths'],16:['sixteenth','sixteenths']};
const NW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const fw=(n,d)=>{const w=FW[d];if(!w)return n+' out of '+d;return n===1?'one '+w[0]:(NW[n]||n)+' '+w[1]};
const mkSP=neg=>s=>strip(s).replace(/(\d+)\/(\d+)/g,(m,a,c)=>fw(+a,+c)).replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − /g,' take away ')
 .replace(/ = /g,' equals ').replace(/[−-](?=\d)/g,neg+' ').replace(/ ?°C/g,' degrees').replace(/\b[MDCLXVI]{2,}\b/g,r=>r.split('').join(' ')).replace(/ \| /g,', ').replace(/ → /g,' gives ');
const SP=mkSP('minus'),SPN=mkSP('negative');
const mkB=sp=>{const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:sp(o.say||t)}));return[b,(t,h,o={})=>b(t,h,Object.assign({reveal:true},o))]};
const [b,rv]=mkB(SP);
const mn=x=>x<0?'−'+fmt(-x):fmt(x);
/* her own turn at the end of a lesson: the fresh example's question with its real choices (pictures stay pictures) */
const tapCh=(ex,ask,o={})=>{const ch=ex.ch||[];const i=ch.findIndex(c=>String(c.v)===String(ex.ans));
 return{text:ask,say:(o.sp||SP)(o.say||ask),html:o.html!==undefined?o.html:`<div class="tv-big">${ex.big}</div>`,tap:{opts:ch.map(c=>String(c.h)),ans:i,no:'Not that one. Use the steps again.'}}};
const fresh=(key,ex)=>{if(ex&&!ex.__why&&ex.ch)return ex;const g=T.genFor(key);for(let i=0;i<20;i++){const e=g&&g();if(e&&!e.__why)return e}return null};
const lesson=(key,intro,ask,avoid)=>ex=>{ex=fresh(key,ex);for(let i=0;avoid&&ex&&avoid(ex)&&i<30;i++)ex=fresh(key,null);const out=intro(ex).filter(Boolean);if(ex)out.push(ask(ex));return out};
const row=(...h)=>`<div class="tv-row" style="align-items:center;gap:18px">${h.join('')}</div>`;

/* =================== place value (f-pv) =================== */
const COLS=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];
const COL1=['one','ten','hundred','thousand','ten thousand','hundred thousand','million'];
const un=(d,p)=>d===1?COL1[p]:COLS[p];
/* number words, UK style: 4,079,081 = four million, seventy-nine thousand and eighty-one */
const W20=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TW=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const w99=n=>n<20?W20[n]:TW[Math.floor(n/10)]+(n%10?'-'+W20[n%10]:'');
const w999=n=>{const h=Math.floor(n/100),r=n%100;return (h?W20[h]+' hundred':'')+(h&&r?' and ':'')+(r?w99(r):'')};
const words=n=>{if(!n)return 'zero';const m=Math.floor(n/1e6),t=Math.floor(n/1000)%1000,o=n%1000,P=[];if(m)P.push(w999(m)+' million');if(t)P.push(w999(t)+' thousand');if(o)P.push((o<100&&(m||t)?'and ':'')+w999(o));return P.join(', ').replace(/, and /g,' and ')};

/* ---------- value of a digit (Year 4, 5, 6) ---------- */
const pvParse=it=>{const n=N(it.big)[0],s=String(n),l=strip(it.line);const dg=+(l.match(/the (?:digit )?(\d) in/)||[])[1];
 const pm=(l.match(/the ([a-z ]+) place/)||[])[1];const p=pm?COLS.indexOf(pm):s.length-1-s.indexOf(String(dg));return{n,dg,p,v:dg*10**p}};
const pvWalk=cols=>it=>{const {n,dg,p,v}=pvParse(it);return[
 b(`Write ${fmt(n)} in a place-value chart, one digit in each column.`,V.pv(n,cols)),
 b(`Find the ${dg}. Count the columns from the right: ${COLS.slice(0,p+1).join(', ')}. The ${dg} is in the ${COLS[p]} column.`,V.pv(n,cols,p)),
 b(p?`Watch out: the ${dg} is not worth just ${dg}. Its column tells you how much it is worth: how many ${COLS[p]} is that?`:'The ones column is the right-hand column. A digit there is worth that many ones.'),
 rv(`${dg} ${un(dg,p)} = ${fmt(v)}. So the ${dg} in ${fmt(n)} is worth ${fmt(v)}.`,V.pv(n,cols,p))]};
const pvCue=it=>{const {dg}=pvParse(it);return `Find the column the ${dg} is in, counting from the right: ones, tens, hundreds… Then ${dg} of that column is its value.`};
/* a worked number with none of her digit in it, so its values can never be her answer */
const pvPick=(list,ex)=>{const e=ex?pvParse(ex):{};return list.find(x=>!String(x).includes(String(e.dg))&&x!==e.n)||list[0]};
const pvShow=(W,p,cols)=>{const s=String(W),d=+s[s.length-1-p];return b(`In ${fmt(W)}, the ${d} is in the ${COLS[p]} column, so it is worth ${d} ${un(d,p)}: ${fmt(d*10**p)}.`,V.pv(W,cols,p))};

const K1='L:f-pv:Thousands, hundreds, tens and ones';
T.fix(K1,{
 lesson:lesson(K1,ex=>{const W=pvPick([4352,6178,2915],ex);const s=String(W);return[
  b('Each column has a value. From the right: ones, tens, hundreds, thousands. A digit is worth more the further left it is.',V.pv(W,4)),
  b(`${fmt(W)} is ${s[0]} thousands, ${s[1]} hundreds, ${s[2]} tens and ${s[3]} ones: ${fmt(+s[0]*1000)} + ${+s[1]*100} + ${+s[2]*10} + ${s[3]}.`.replace(/\b1 (thousand|hundred|ten|one)s\b/g,'1 $1'),V.pv(W,4)),
  pvShow(W,1,4)]},ex=>{const {n,dg}=pvParse(ex);return tapCh(ex,`Your turn: what is the ${dg} in ${fmt(n)} worth? Find its column first.`)}),
 walk:pvWalk(4),cue:pvCue,
 why:T.mcs([['Why is the 9 in 7,194 worth 90, not 9?','It is in the tens column, and 9 tens are 90',['A 9 is always worth 9','It is the third digit, so it is worth 3'],'The column decides what a digit is worth. The 9 is in the tens column, so it is 9 tens: 90.'],
  ['In 3,909, what does the 0 show?','There are no tens',['There are no hundreds','The number is zero'],'The 0 keeps the tens column empty. Without it, 3,909 would turn into 399.'],
  ['In which number is the 6 worth 600?','2,615',['6,215','2,156'],'In 2,615 the 6 is in the hundreds column: 6 hundreds = 600. In 6,215 the 6 is worth 6,000, and in 2,156 it is worth 6.'],
  ['What number is 4 thousands, 0 hundreds, 3 tens and 5 ones?','4,035',['4,350','435'],'Put each digit in its column: 4 thousands, 0 hundreds, 3 tens, 5 ones. That is 4,035. The 0 holds the hundreds place.']])});

const K5='L:f-pv:Numbers to a million';
T.fix(K5,{
 lesson:lesson(K5,ex=>{const W=pvPick([482105,736291,365847],ex);return[
  b('Read big numbers in groups of three digits, counting from the right. The right-hand group is hundreds, tens and ones. The next group is thousands: hundred thousands, ten thousands and thousands.',V.pv(W,6)),
  b(`Say ${fmt(W)} group by group: ${words(W)}.`,V.pv(W,6)),
  pvShow(W,4,6)]},ex=>{const {n,dg}=pvParse(ex);return tapCh(ex,`Your turn: what is the ${dg} in ${fmt(n)} worth? Count the columns from the right.`)}),
 walk:pvWalk(6),cue:pvCue,
 why:T.mcs([['Why is the 8 in 482,105 worth 80,000?','It is in the ten thousands column',['8 is the biggest digit','There are 5 digits after it'],'Count from the right: ones, tens, hundreds, thousands, ten thousands. The 8 is in the ten thousands column: 8 ten thousands = 80,000.'],
  ['How do you write three hundred and six thousand and forty?','306,040',['300,640','36,040'],'The thousands group is 306. The last group is forty: 040. So the number is 306,040.'],
  ['In 555,555, which 5 is worth 50,000?','The second 5 from the left',['The first 5 from the left','The last 5'],'From the right: ones, tens, hundreds, thousands, ten thousands. The ten thousands column is the second from the left in a six-digit number.']])});

const K6='L:f-pv:Numbers to ten million';
T.fix(K6,{
 lesson:lesson(K6,ex=>{const W=pvPick([3481250,5960742,7913186],ex);return[
  b('Millions come before the thousands group. Count from the right in groups of three: the ones group, the thousands group, then millions.',V.pv(W,7)),
  b(`Say ${fmt(W)} group by group: ${words(W)}.`,V.pv(W,7)),
  pvShow(W,5,7)]},ex=>{const {n,dg}=pvParse(ex);return tapCh(ex,`Your turn: what is the ${dg} in ${fmt(n)} worth? Count the columns from the right.`)}),
 walk:pvWalk(7),cue:pvCue,
 why:T.mcs([['In 3,444,853, why is each 4 worth a different amount?','Each 4 is in a different column',['Some 4s are bigger than others','They are all worth 4'],'The column decides the value: the 4s are worth 400,000, 40,000 and 4,000.'],
  ['How do you write five million, sixty thousand and seven?','5,060,007',['5,600,007','5,060,070'],'Millions: 5. Thousands group: 060. Ones group: 007. So 5,060,007.'],
  ['What is the 7 in 7,215,034 worth?','7,000,000',['700,000','70,000,000'],'7,215,034 has seven digits, so the first one is in the millions column: 7 millions = 7,000,000.']])});

/* ---------- ordering (Year 4) ---------- */
const K2='L:f-pv:Order numbers beyond 1000';
const cap=s=>s[0].toUpperCase()+s.slice(1);
const ordLines=(c,big)=>{const w=Math.max(...c.map(x=>String(x).length));const dg=(x,i)=>+String(x).padStart(w,'0')[i];let live=c.slice();const out=[];
 for(let i=0;i<w;i++){const col=COLS[w-1-i],ds=live.map(x=>dg(x,i)),best=big?Math.max(...ds):Math.min(...ds),keep=live.filter(x=>dg(x,i)===best);
  const list=live.map(x=>`${fmt(x)} has ${dg(x,i)}`).join(', ');
  if(keep.length===1){out.push({t:`${cap(col)}: ${list}. Which has the ${big?'most':'fewest'} ${col}?`,win:keep[0],col});break}
  out.push({t:`${cap(col)}: ${list}. ${keep.length===live.length?`${live.length===2?'Both have':'They all have'} ${best}, so look at the ${COLS[w-2-i]}.`:`${keep.map(fmt).join(' and ')} tie with the ${big?'most':'fewest'} ${col}, so compare their ${COLS[w-2-i]}.`}`});live=keep}
 return out};
const ordWalk=it=>{const c=T.choices(it).map(T.num),big=/bigger|biggest/.test(strip(it.line));const L=ordLines(c,big),last=L[L.length-1];
 return[b('Line the numbers up and compare from the left: thousands first.',V.table(c.map(x=>String(x).split('')))),
  ...L.map(x=>b(x.t)),
  b('Watch out: go column by column from the left, and do not skip a column. The first column where they differ decides, not the last digits.'),
  rv(`${fmt(last.win)} has the ${big?'most':'fewest'} ${last.col}, so ${A(it)} is the ${big?(c.length>2?'biggest':'bigger'):'smallest'}.`)]};
T.fix(K2,{
 lesson:lesson(K2,()=>[
  b('To compare numbers, line them up by column and start on the left. The most thousands is the biggest. If the thousands are the same, compare the hundreds, then the tens, then the ones.'),
  b('Which is biggest: 5,427, 5,025 or 4,980? Thousands: 5, 5 and 4, so 4,980 is out. 5,427 and 5,025 tie, so compare their hundreds: 4 and 0.',V.table([5427,5025,4980].map(x=>String(x).split('')))),
  b('4 hundreds beats 0 hundreds, so 5,427 is the biggest. The smallest is 4,980: it has the fewest thousands.')],
  ex=>{const big=/bigger|biggest/.test(strip(ex.line));return tapCh(ex,`Your turn: which is the ${big?(ex.ch.length>2?'biggest':'bigger'):'smallest'}? Compare the thousands first.`)}),
 walk:ordWalk,
 cue:it=>/bigger|biggest/.test(strip(it.line))?'Compare the thousands first: the most thousands is biggest. If they tie, compare the hundreds.':'Compare the thousands first: the fewest thousands is smallest. If they tie, compare the hundreds.',
 why:T.mcs([['Which is bigger, 5,427 or 5,025?','5,427: same thousands, and 4 hundreds beats 0 hundreds',['5,025, because it ends in 5','They are the same, because both have 5 thousands'],'Both have 5 thousands, so compare the hundreds: 4 hundreds is more than 0 hundreds.'],
  ['Why is 6,001 bigger than 5,999?','It has more thousands',['It is not: 5,999 has more 9s','Because 1 is bigger than 9'],'Compare the biggest column first. 6 thousands is more than 5 thousands, whatever the other digits are.'],
  ['Which is the smallest: 3,708, 3,078 or 3,780?','3,078',['3,708','3,780'],'All have 3 thousands. Hundreds: 7, 0 and 7. 3,078 has the fewest hundreds, so it is the smallest.']])});

/* ---------- rounding (Year 4, 5, 6) ---------- */
const rInfo=(n,k)=>{const lo=Math.floor(n/k)*k,hi=lo+k,p=Math.round(Math.log10(k)),dg=Math.floor(n/(k/10))%10,a=Math.round(n/k)*k;return{n,k,lo,hi,p,dg,a,col:COLS[p],nxt:COLS[p-1]}};
const rWorked=(n,k)=>{const r=rInfo(n,k);return b(`${fmt(n)} to the nearest ${fmt(k)}: it is between ${fmt(r.lo)} and ${fmt(r.hi)}. The ${r.nxt} digit is ${r.dg}: ${r.dg>=5?'5 or more, so round up':'4 or less, so round down'}. ${fmt(n)} rounds to ${fmt(r.a)}.`,V.nl(r.lo,r.hi,[],{marks:[n],step:k/10}))};
const rWalk=cols=>it=>{const [n,k]=N(it.big);const r=rInfo(n,k);
 if(n%k===0)return[b(`Rounding to the nearest ${fmt(k)}: look at the digits to the right of the ${r.col} column in ${fmt(n)}.`,V.pv(n,cols,r.p)),b('What are those digits? Is there anything to round?'),rv(`They are all 0, so ${fmt(n)} is already a whole number of ${r.col}. It rounds to itself: ${fmt(n)}.`)];
 const first=n<k?b(`${fmt(n)} has no ${r.col} digit, so it has 0 ${r.col}. It sits between 0 and ${fmt(k)}.`,V.nl(0,k,[],{marks:[n],step:k/10})):b(`Rounding to the nearest ${fmt(k)}: find the two whole ${r.col} that ${fmt(n)} sits between: ${fmt(r.lo)} and ${fmt(r.hi)}.`,V.nl(r.lo,r.hi,[],{marks:[n],step:k/10}));
 const half=n-r.lo===k/2,other=r.a===r.lo?r.hi:r.lo;
 return[first,
  b(`Now look at the digit just to the right of the ${r.col} column: the ${r.nxt} digit. In ${fmt(n)} it is ${r.dg}. Is it 5 or more, or 4 or less?`,V.pv(n,cols,r.p-1)),
  b(`Watch out: do not use the ${r.col} digit itself, and do not look further right than the ${r.nxt} digit.`),
  rv(`${r.dg} is ${r.dg>=5?'5 or more, so round up':'4 or less, so round down'}. ${half?`${fmt(n)} is exactly halfway, and halfway rounds up`:`${fmt(n)} is nearer ${fmt(r.a)} than ${fmt(other)}`}. So ${fmt(n)} rounds to ${fmt(r.a)}.`)]};
const rCue=it=>{const [n,k]=N(it.big);const r=rInfo(n,k);return `Find the two whole ${r.col} it sits between. Then look at the ${r.nxt} digit: 5 or more rounds up, 4 or less rounds down.`};
const rLesson=(key,rule,ex1)=>lesson(key,ex=>{const k0=ex?N(ex.big)[1]:0;const two=ex1.filter(([,k])=>k!==k0).slice(0,2);return[b(rule),...two.map(([n,k])=>rWorked(n,k))]},
 ex=>{const [n,k]=N(ex.big);return tapCh(ex,`Your turn: round ${fmt(n)} to the nearest ${fmt(k)}. Find the two whole ${rInfo(n,k).col} first.`)});

const K3='L:f-pv:Round to 10, 100 or 1000';
T.fix(K3,{
 lesson:rLesson(K3,'To round, find the two whole tens, hundreds or thousands the number sits between. Then look at the digit just to the right of the column you are rounding to: for the nearest 10, the ones digit; for the nearest 100, the tens digit; for the nearest 1,000, the hundreds digit. 5 or more rounds up. 4 or less rounds down.',
  [[4236,10],[7162,100],[3481,1000]]),
 walk:rWalk(4),cue:rCue,
 why:T.mcs([['Why does 7,357 round to 7,000 to the nearest 1,000?','The hundreds digit is 3, which is less than 5',['The ones digit is 7, so it rounds up','We always round down'],'For the nearest 1,000, look at the hundreds digit. 3 is less than 5, so 7,357 is nearer 7,000 than 8,000.'],
  ['Round 2,450 to the nearest 100. Which digit do you look at?','The tens digit, 5',['The hundreds digit, 4','The ones digit, 0'],'Look just to the right of the hundreds column: the tens digit. It is 5, so 2,450 rounds up to 2,500.'],
  ['5,500 is exactly halfway between 5,000 and 6,000. What is it to the nearest 1,000?','6,000',['5,000','5,500'],'The rule is 5 or more rounds up. The hundreds digit is 5, so halfway rounds up to 6,000.']])});

const K8='L:f-pv:Rounding big numbers';
T.fix(K8,{
 lesson:rLesson(K8,'To round, find the column you are rounding to and the two whole numbers of that column it sits between. Then look at the digit just to its right: 5 or more rounds up, 4 or less rounds down. The digits further right do not matter.',
  [[261874,10],[48351,100],[312684,1000],[745120,10000],[238900,100000]]),
 walk:rWalk(6),cue:rCue,
 why:T.mcs([['Why does 702,948 round to 703,000 to the nearest 1,000?','The hundreds digit is 9, which is 5 or more',['The ones digit is 8, so it rounds up','We always round up'],'For the nearest 1,000, look at the hundreds digit. 9 is 5 or more, so round up from 702,000 to 703,000.'],
  ['Round 17,539 to the nearest 100,000.','0',['100,000','20,000'],'17,539 is between 0 and 100,000. Its ten thousands digit is 1, less than 5, so it rounds down to 0.'],
  ['Round 645,000 to the nearest 10,000. Which digit decides?','The thousands digit, 5',['The ten thousands digit, 4','The hundreds digit, 0'],'Look just to the right of the ten thousands column: the thousands digit. It is 5, so round up to 650,000.']])});

const K11='L:f-pv:Round any number';
T.fix(K11,{
 lesson:rLesson(K11,'To round any number, find the column you are rounding to. Look at the digit just to its right: 5 or more rounds up, 4 or less rounds down. Every digit after the column you round to becomes 0.',
  [[9956873,1000],[5313907,10000],[2467300,100000],[6305602,1000000]]),
 walk:rWalk(7),cue:rCue,
 why:T.mcs([['Why does 6,305,602 round to 6,000,000 to the nearest million?','The hundred thousands digit is 3, which is less than 5',['The last digit is 2, so it rounds down','Because 6 is even'],'For the nearest million, look at the hundred thousands digit. 3 is less than 5, so round down to 6,000,000.'],
  ['Round 4,950,000 to the nearest 100,000.','5,000,000',['4,900,000','4,000,000'],'It is between 4,900,000 and 5,000,000. The ten thousands digit is 5, so round up to 5,000,000.'],
  ['Round 8,249,999 to the nearest million. Which digit decides?','The hundred thousands digit, 2',['The last digit, 9','The ten thousands digit, 4'],'Only the digit just to the right of the millions decides. It is 2, less than 5, so 8,249,999 rounds down to 8,000,000. The 9s further right do not matter.']])});

/* ---------- Roman numerals (Year 4, Year 5) ---------- */
const ROMT=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const toR=n=>{let s='';for(const [v,r] of ROMT)while(n>=v){s+=r;n-=v}return s};
const LV={M:1000,D:500,C:100,L:50,X:10,V:5,I:1};
const r2n=r=>{let s=0;for(let i=0;i<r.length;i++){const a=LV[r[i]],c=LV[r[i+1]]||0;s+=c>a?-a:a}return s};
const parts=n=>[1000,100,10,1].map(p=>Math.floor(n/p)%10*p).filter(Boolean);
const PAIRS=[[4,'IV'],[9,'IX'],[40,'XL'],[90,'XC'],[400,'CD'],[900,'CM']];
const isRom=s=>/^[MDCLXVI]+$/.test(s);
/* the parts of her TAP number, and worked numbers that share none of them (so the lesson never writes her answer's pieces) */
const romN=ex=>{if(!ex)return[];const s=strip(ex.big);return parts(isRom(s)?r2n(s):N(s)[0])};
const romPick=(list,ps0,list2)=>{const ok=x=>!parts(x).some(p=>ps0.includes(p));const a=list.find(ok)||list[0];const L2=list2||list.filter(x=>x!==a&&!parts(x).some(p=>parts(a).includes(p)));return[a,L2.find(ok)||L2[0]]};
const romWalk=big5=>it=>{const s=strip(it.big);const letters=big5?'I, V, X, L, C, D and M':'I, V, X, L and C';
 if(isRom(s)){const n=r2n(s),ps=parts(n),gs=ps.map(toR);
  if(s.length===1)return[b(`Roman numbers use these letters, from smallest to biggest: ${letters}.`),
   b(`Their values follow a pattern: 1, 5, 10, then 5 tens, 10 tens${big5?', 5 hundreds, 10 hundreds':''}. Where is ${s} in the list?`),
   rv(`${s} is ${n}.`)];
  return[b(`Read ${s} from left to right. Split it into a group for each column: ${gs.join(' | ')}.`,V.chips(gs)),
   b(`Work out each group. ${big5?'M is 1000, D is 500, ':''}C is 100, L is 50, X is 10, V is 5, I is 1. Watch out: a smaller letter before a bigger one takes away, it does not add.`),
   rv(gs.length>1?`${gs.map((g,i)=>`${g} = ${ps[i]}`).join(', ')}. ${ps.join(' + ')} = ${n}. So ${s} is ${n}.`:`${s} = ${n}. So ${s} is ${n}.`)]}
 const n=N(s)[0],ps=parts(n),r=toR(n);const tips=PAIRS.filter(([v])=>!ps.includes(v)&&v<(big5?1000:100)).slice(0,2);
 return[b(ps.length>1?`Split ${n} into ${big5?'thousands, hundreds, ':''}tens and ones: ${ps.join(' + ')}.`:`${n} is just one part: ${n}.`),
  b(`Write each part in Roman numerals, biggest first. Watch out for 4s and 9s: they use a take-away pair, like ${tips.map(([v,t])=>`${t} for ${v}`).join(' or ')}.`),
  rv(`${ps.map(p=>`${p} = ${toR(p)}`).join(', ')}.${ps.length>1?` Join them: ${r}.`:''} So ${n} is ${r}.`)]};
const romCue=big5=>it=>{const s=strip(it.big);if(isRom(s))return 'Split it into a group for each column. Work out each group, then add them. A smaller letter before a bigger one takes away.';
 return `Split ${s} into ${big5?'thousands, hundreds, ':''}tens and ones. Write each part, biggest first, then join them.`};

const K4='L:f-pv:Roman numerals to 100';
T.fix(K4,{
 lesson:lesson(K4,ex=>{const ps0=romN(ex);const [rd,wr]=romPick([47,83,64,29,36,71,58,92],ps0);const t=x=>x-x%10,o=x=>x%10;const pr=PAIRS.filter(([v])=>v<100&&!ps0.includes(v));const p1=pr.find(([v])=>v<10),p2=pr.find(([v])=>v>=10);return[
  b(`Romans wrote numbers with letters: I is 1, V is 5, X is 10, L is 50, C is 100. Letters are added, biggest first. But a smaller letter BEFORE a bigger one takes away: ${[p1,p2].map(([v,r])=>`${r} is ${LV[r[1]]} take away ${LV[r[0]]}, which is ${v}`).join('. ')}.`,V.chips(['I = 1','V = 5','X = 10','L = 50','C = 100'])),
  b(`To read one, split it into a tens group and a ones group: ${toR(rd)} is ${toR(t(rd))} and ${toR(o(rd))}. ${toR(t(rd))} = ${t(rd)} and ${toR(o(rd))} = ${o(rd)}, so ${toR(rd)} is ${rd}.`,V.chips([toR(t(rd))+' = '+t(rd),toR(o(rd))+' = '+o(rd)])),
  b(`To write one, split the number into tens and ones: ${wr} = ${t(wr)} + ${o(wr)}. ${t(wr)} is ${toR(t(wr))} and ${o(wr)} is ${toR(o(wr))}. Join them: ${toR(wr)}.`,V.chips([`${t(wr)} → ${toR(t(wr))}`,`${o(wr)} → ${toR(o(wr))}`]))]},
  ex=>{const s=strip(ex.big);return isRom(s)?tapCh(ex,`Your turn: what number is ${s}? Split it into groups first.`):tapCh(ex,`Your turn: how do you write ${s} in Roman numerals? Split it into tens and ones first.`)},ex=>romN(ex).length<2),
 walk:romWalk(false),cue:romCue(false),
 why:T.mcs([['Why is IV 4 and not 6?','I comes before V, so you take 1 away from 5',['I and V add up to 4','Because I is the first letter'],'A smaller letter before a bigger one takes away: 5 − 1 = 4. With the I after the V, VI is 5 + 1 = 6.'],
  ['Which of these is 90?','XC',['LXL','VC'],'X before C means 100 take away 10, which is 90. Romans only put I before V or X, and X before L or C, so VC and LXL are not used.'],
  ['How do you write 49?','XLIX',['IL','XXXXVIIII'],'Split 49 into 40 + 9. 40 is XL and 9 is IX, so 49 is XLIX. I can only be taken away from V or X, so IL is not allowed.']])});

const K9='L:f-pv:Roman numerals to 1000 and years';
T.fix(K9,{
 lesson:lesson(K9,ex=>{const ps0=romN(ex);const [yr,rd]=romPick([1984,1666,1847,2013,1350],ps0,[742,519,386,927,263]);const yp=parts(yr),rp=parts(rd);const pr=[[400,'CD'],[900,'CM'],[90,'XC'],[40,'XL']].filter(([v])=>!ps0.includes(v)).slice(0,2);return[
  b(`Two more letters: D is 500 and M is 1000. The take-away rule works for bigger letters too: ${pr.map(([v,r])=>`${r} is ${LV[r[1]]} take away ${LV[r[0]]}, which is ${v}`).join(', and ')}.`,V.chips(['D = 500','M = 1000',...pr.map(([v,r])=>`${r} = ${v}`)])),
  b(`To write a number or a year, split it into thousands, hundreds, tens and ones: ${yr} = ${yp.join(' + ')}. Write each part: ${yp.map(toR).join(' + ')}. Join them: ${toR(yr)}.`,V.chips(yp.map(p=>`${p} → ${toR(p)}`))),
  b(`To read one, split it into a group for each column: ${toR(rd)} is ${rp.map(toR).join(' | ')}, which is ${rp.join(' + ')} = ${rd}. Years at the end of films and on old buildings are often written this way.`,V.chips(rp.map(p=>`${toR(p)} = ${p}`)))]},
  ex=>{const s=strip(ex.big);const yr=/year/.test(strip(ex.line));return isRom(s)?tapCh(ex,`Your turn: what ${yr?'year':'number'} is ${s}? Split it into groups first.`):tapCh(ex,`Your turn: how do you write ${yr?'the year ':''}${s} in Roman numerals? Split it into thousands, hundreds, tens and ones.`)},ex=>romN(ex).length<2),
 walk:romWalk(true),cue:romCue(true),
 why:T.mcs([['Why is CM 900?','C before M means 1000 take away 100',['C and M add up to 900','C is worth 900'],'A smaller letter before a bigger one takes away: 1000 − 100 = 900.'],
  ['The Battle of Hastings was in 1066. How is 1066 written in Roman numerals?','MLXVI',['MXLVI','MLXIV'],'1066 = 1000 + 60 + 6 = M + LX + VI = MLXVI. MXLVI is 1046 and MLXIV is 1064.'],
  ['What year is MMXXVI?','2026',['2016','1026'],'MM = 2000, XX = 20 and VI = 6. 2000 + 20 + 6 = 2026.']])});

/* ---------- powers of 10 (Year 5) ---------- */
const K7='L:f-pv:Powers of 10 steps';
const p10=it=>{const [n,k]=N(it.big);const more=/\+/.test(strip(it.big));const p=Math.round(Math.log10(k));const d=Math.floor(n/k)%10,d2=Math.floor(n/k/10)%10;return{n,k,more,p,d,d2,a:more?n+k:n-k}};
T.fix(K7,{
 lesson:lesson(K7,()=>[
  b('Adding 10, 100, 1,000, 10,000 or 100,000 adds 1 to just one column. Taking it away takes 1 from just one column. The other digits stay the same.'),
  b('341,256 + 1,000: 1,000 is 1 in the thousands column. The thousands digit is 1, and 1 + 1 = 2. So 342,256.',V.pv(342256,6,3)),
  b('293,580 + 10,000: the ten thousands digit is 9, and 9 + 1 = 10. Write 0 and carry 1 into the hundred thousands: 2 becomes 3. So 303,580.',V.pv(303580,6,4)),
  b('609,269 − 10,000: the ten thousands digit is 0, so exchange first. 6 hundred thousands become 5, and the 0 ten thousands become 10. Take 1 away: 9. So 599,269.',V.pv(599269,6,4))],
  ex=>{const e=p10(ex);return tapCh(ex,`Your turn: ${fmt(e.n)} ${e.more?'+':'−'} ${fmt(e.k)}. Which column changes?`)}),
 walk:it=>{const {n,k,more,p,d,d2,a}=p10(it);const nx=COLS[p+1];let step;
  if(more&&d===9)step=`It is 9, and 9 + 1 = 10. A column can only hold one digit, so write 0 there and carry 1 into the ${nx} column.${d2===9?' That digit is 9 too, so carry again.':''}`;
  else if(more)step='Add 1 to that digit. Every other digit stays the same.';
  else if(d===0)step=`It is 0, so you cannot take 1 away yet. Exchange: take 1 from the ${nx} column, which makes 10 ${COLS[p]}. Then take 1 from the 10.${d2===0?` The ${nx} digit is 0 too, so exchange from further left first.`:''}`;
  else step='Take 1 from that digit. Every other digit stays the same.';
  return[b(`${fmt(k)} is 1 in the ${COLS[p]} column. Find the ${COLS[p]} digit of ${fmt(n)}: it is ${d}.`,V.pv(n,6,p)),b(step),
   b(`Watch out: change the ${COLS[p]} column, not the column next to it.`),
   rv(`${fmt(n)} ${more?'+':'−'} ${fmt(k)} = ${fmt(a)}. ${more&&d===9?'The 9 became 0 and 1 carried to the left.':!more&&d===0?'After the exchange, the 0 became 9.':`The ${COLS[p]} digit went from ${d} to ${more?d+1:d-1}.`}`,V.pv(a,6,p))]},
 cue:it=>{const {k,p}=p10(it);return `${fmt(k)} is 1 in the ${COLS[p]} column. Change that digit by 1. Watch for a 9 (carry) or a 0 (exchange).`},
 why:T.mcs([['What is 10,000 less than 309,450?','299,450',['209,450','308,450'],'The ten thousands digit is 0, so exchange: 3 hundred thousands become 2, and the 0 ten thousands become 10. Take 1 away: 9. So 299,450.'],
  ['What is 100,000 more than 583,289?','683,289',['584,289','593,289'],'100,000 is 1 in the hundred thousands column: the 5 becomes 6. The other digits stay the same: 683,289.'],
  ['294,000 + 10,000: the ten thousands digit is 9. What happens to it?','It becomes 0 and 1 is carried into the hundred thousands',['It becomes 10','Nothing changes'],'9 + 1 = 10, but a column holds only one digit. Write 0 and carry 1: 294,000 + 10,000 = 304,000.']])});

/* ---------- negative numbers in context (Year 5) ---------- */
const K10='L:f-pv:Negative numbers in context';
const isDiff=it=>/How many/.test(strip(it.line));
T.fix(K10,{
 lesson:lesson(K10,ex=>{const e=ex?N(strip(ex.big)):[];const c1=e.includes(-8)&&e.includes(-3)?[-2,-9]:[-3,-8];const d1=e.includes(-4)&&e.includes(6)?[-5,7]:[-4,6];return[
  b('Numbers below zero are negative. On a thermometer, higher up is warmer and lower down is colder. −1 is just below zero; −10 is much further down, so it is much colder.',V.nl(-10,10,[],{marks:[-10,-1,0],step:1})),
  b(`Which is colder, ${mn(c1[0])} °C or ${mn(c1[1])} °C? ${mn(c1[1])} is further below zero, lower on the thermometer, so ${mn(c1[1])} °C is colder. Do not be fooled: below zero, a bigger number after the minus sign means colder.`,V.nl(-10,2,[],{marks:c1,step:1})),
  b(`How many degrees from ${mn(d1[0])} °C up to ${d1[1]} °C? Count up to zero: ${-d1[0]} degrees. Then on to ${d1[1]}: ${d1[1]} more. ${-d1[0]} + ${d1[1]} = ${d1[1]-d1[0]} degrees warmer.`,V.nl(d1[0]-1,d1[1]+1,[[d1[0],0],[0,d1[1]]],{marks:[d1[0]],step:1}))]},
  ex=>tapCh(ex,isDiff(ex)?'Your turn: how many degrees warmer? Count up to zero, then on.':`Your turn: ${/colder/.test(strip(ex.line))?'which is colder':'which is warmer'}? Picture the thermometer.`)),
 walk:it=>{const [x,y]=N(strip(it.big));const l=strip(it.line);
  if(isDiff(it)){const st=Math.max(1,Math.round((y-x)/10));return[
   b(`Start at ${mn(x)} °C. Count up to zero: that is ${-x} degrees.`,V.nl(x-1,y+1,[[x,0]],{marks:[x],step:st})),
   b(`Then count up from zero to ${y} °C: that is ${y} more degrees. Add the two jumps.`,V.nl(x-1,y+1,[[x,0],[0,y]],{marks:[x],step:st})),
   b(`Watch out: do not take ${-x} away from ${y}. The jump crosses zero, so you add the part below zero and the part above.`),
   rv(`${-x} + ${y} = ${y-x}. From ${mn(x)} °C to ${y} °C is ${y-x} degrees warmer.`)]}
  const cold=/colder/.test(l),m=cold?Math.min(x,y):Math.max(x,y),lo=Math.min(x,y),hi=Math.max(x,y);
  return[b('Put both temperatures on a thermometer. Lower down is colder; higher up is warmer.',V.nl(Math.min(lo,0)-2,Math.max(hi,0)+2,[],{marks:[x,y],step:Math.max(1,Math.round((Math.max(hi,0)-Math.min(lo,0)+4)/20))})),
   b(hi<0?'Both are below zero. Which one is further below zero?':hi===0?`${mn(lo)} is below zero and the other is zero.`:`${mn(lo)} is below zero and ${mn(hi)} is above zero.`),
   rv(`${mn(lo)} is lower down the thermometer than ${mn(hi)}${hi<0?`: it is further below zero, even though ${-lo} looks bigger than ${-hi}`:''}. So ${mn(m)} °C is ${cold?'colder':'warmer'}.`)]},
 cue:it=>isDiff(it)?'Count up from the night temperature to zero, then on to the lunch temperature. Add the two jumps.':'Picture a thermometer: lower down is colder, higher up is warmer.',
 why:T.mcs([['Why is minus 4 degrees warmer than minus 7 degrees?','It is higher up the thermometer, closer to zero',['Because 7 is bigger than 4','Because minus 4 is further below zero'],'Minus 4 is 4 below zero and minus 7 is 7 below zero. Minus 4 is higher up, and higher is warmer.'],
  ['It is minus 3 degrees. It warms up to 5 degrees. How many degrees warmer is it?','8',['2','5'],'From minus 3 up to zero is 3 degrees, then from zero up to 5 is 5 more: 3 + 5 = 8.'],
  ['Which is colder: minus 2 degrees or minus 10 degrees?','Minus 10 degrees',['Minus 2 degrees','They are equally cold'],'Minus 10 is further below zero, lower on the thermometer, so it is colder.']])});

/* ---------- calculate across zero (Year 6) ---------- */
const K12='L:f-pv:Calculate across zero';
const [bn,rvn]=mkB(SPN);
const czParse=it=>{const s=strip(it.big).replace(/−/g,'-');const m=s.match(/(-?\d+)\s*([+\-])\s*\(?(-?\d+)\)?/);const a=+m[1],up=m[2]==='+',c=+m[3];return{a,up,c,r:up?a+c:a-c}};
T.fix(K12,{
 lesson:lesson(K12,ex=>{const e=ex?czParse(ex):{};const u=e.a===-3&&e.c===8?[-4,9]:[-3,8],d=e.a===4&&e.c===9?[5,11]:[4,9];return[
  bn('Adding moves you up the number line. Taking away moves you down. When the jump crosses zero, split it: first jump to zero, then carry on with what is left.',V.nl(-6,6,[],{marks:[0],step:1})),
  bn(`${mn(u[0])} + ${u[1]}: from ${mn(u[0])} up to zero is ${-u[0]}. That leaves ${u[1]} − ${-u[0]} = ${u[1]+u[0]} more above zero. So ${mn(u[0])} + ${u[1]} = ${u[0]+u[1]}.`,V.nl(u[0]-1,u[0]+u[1]+1,[[u[0],0],[0,u[0]+u[1]]],{marks:[u[0]],step:1})),
  bn(`${d[0]} − ${d[1]}: from ${d[0]} down to zero is ${d[0]}. That leaves ${d[1]} − ${d[0]} = ${d[1]-d[0]} more below zero. So ${d[0]} − ${d[1]} = ${mn(d[0]-d[1])}.`,V.nl(d[0]-d[1]-1,d[0]+1,[[d[0],0],[0,d[0]-d[1]]],{marks:[d[0]],step:1}))]},
  ex=>tapCh(ex,'Your turn: jump to zero first, then carry on. Which is the answer?',{sp:SPN})),
 walk:it=>{const {a,up,c,r}=czParse(it);const z=Math.abs(a),rest=c-z;return[
  bn(`${mn(a)} ${up?'+':'−'} ${c}: start at ${mn(a)} and count ${up?'up':'down'} ${c}. First jump to zero: that is ${z}.`,V.nl(Math.min(a,r)-1,Math.max(a,r)+1,[[a,0]],{marks:[a],step:1})),
  bn(`You have jumped ${z} of the ${c}. How many jumps are left, and which side of zero do they take you to?`),
  bn('Watch out: the answer is on the other side of zero from where you started, so check its sign.'),
  rvn(`${c} − ${z} = ${rest} more ${up?'above':'below'} zero. So ${mn(a)} ${up?'+':'−'} ${c} = ${mn(r)}.`,V.nl(Math.min(a,r)-1,Math.max(a,r)+1,[[a,0],[0,r]],{marks:[a],step:1}))]},
 cue:it=>{const {a,up}=czParse(it);return up?`Count up from ${mn(a)} to zero first, then on with what is left.`:`Count down from ${a} to zero first, then below zero with what is left.`},
 why:T.mcs([['Why is 2 take away 9 a negative number?','You take away more than you have, so you go below zero',['Because 9 is odd','Taking away always makes a negative number'],'From 2, taking away 2 reaches zero. The other 7 take you below zero: 2 take away 9 is negative 7.'],
  ['What is negative 5 add 8?','3',['negative 3','13'],'From negative 5, 5 jumps up reach zero. That leaves 3 more jumps above zero: 3.'],
  ['It is 3 degrees and the temperature falls by 7 degrees. What is it now?','Minus 4 degrees',['4 degrees','Minus 10 degrees'],'3 degrees down to zero, then 4 more below zero: minus 4 degrees.']])});

/* =================== fractions (f-fr) =================== */
const objOf=it=>(strip(it.line).match(/(?:Which|of the) ([a-z ]+?) (?:is|has|are)\b/)||[])[1]||'shape';
const fobj=nm=>FOBJ.find(o=>o[0]!==nm&&o[1]==='c')||FOBJ[0];
const rightPic=it=>{const c=it.ch.find(c=>String(c.v)===String(it.ans));return c?`<div style="max-width:300px">${c.h}</div>`:''};

/* ---------- shapes: halves, quarters, thirds ---------- */
const shapeUnit=(key,o)=>T.fix(key,{
 lesson:lesson(key,ex=>{const ob=fobj(ex?objOf(ex):'');return[b(o.rule),b(o.good(ob[0]),row(fshape(ob,o.n,o.k,false,0,0))),b(o.bad(ob[0]),row(fshape(ob,o.n,o.k,true,0,0),o.other(ob)))]},
  ex=>tapCh(ex,`Your turn: ${o.ask(objOf(ex))}`,{html:''})),
 walk:it=>{const ob=objOf(it);return[b(o.w1(ob)),b(o.w2(ob)),rv(o.w3(ob),rightPic(it))]},
 cue:o.cue,why:T.mcs(o.why)});
shapeUnit('L:f-fr:Half of a shape',{n:2,k:1,rule:'A half is one of 2 EQUAL parts. Both parts must be exactly the same size.',
 good:nm=>`This ${nm} is cut into 2 parts that are the same size. Each part is a half.`,
 bad:nm=>`These are not halves. The first ${nm} has 2 parts, but one is bigger. The second has more than 2 parts.`,other:ob=>fshape(ob,3,1,false,0,0),
 ask:nm=>`which ${nm} is cut exactly in half? Look for 2 parts the same size.`,
 w1:nm=>`Look at each ${nm}. Count the parts. Halves means exactly 2 parts.`,
 w2:()=>'Now check the 2 parts. Fold it in your head: do they match exactly? A cut that makes one big part and one small part does not make halves.',
 w3:nm=>`This ${nm}: 2 parts, both the same size. Each part is a half.`,
 cue:'Find the one with exactly 2 parts that are the same size.',
 why:[['A sandwich is cut into 2 pieces, one big and one small. Is each piece a half?','No, halves must be the same size',['Yes, there are 2 pieces','Yes, if you eat both pieces'],'A half is one of 2 EQUAL parts. A big piece and a small piece are not halves.'],
  ['A pizza is cut into 3 equal pieces. Is it cut in half?','No, halves means 2 equal parts',['Yes, the pieces are equal','Yes, any cut makes halves'],'Halves are 2 equal parts. 3 equal parts are not halves.'],
  ['How many halves make a whole?','2',['1','4'],'A whole cut into 2 equal parts gives 2 halves. Put them back together and you have the whole again.']]});
shapeUnit('L:f-fr:Quarter of a shape',{n:4,k:1,rule:'A quarter is one of 4 EQUAL parts. To find one quarter coloured in, look for 4 parts the same size with just 1 part coloured.',
 good:nm=>`This ${nm} is cut into 4 equal parts and 1 part is coloured: one quarter.`,
 bad:nm=>`Not one quarter: the first ${nm} has 4 parts of different sizes. The second has only 2 parts: that is a half.`,other:ob=>fshape(ob,2,1,false,0,0),
 ask:nm=>`which ${nm} has one quarter coloured in?`,
 w1:()=>'Count the parts in each picture. A quarter needs 4 parts.',
 w2:()=>'Now check: are the 4 parts the same size? Is just 1 part coloured?',
 w3:nm=>`This ${nm}: 4 equal parts and 1 part coloured. That is one quarter.`,
 cue:'Look for 4 equal parts with just 1 part coloured.',
 why:[['A pizza is cut into 4 pieces of different sizes. Is each piece a quarter?','No, quarters must be 4 equal parts',['Yes, there are 4 pieces','Yes, if the pieces are round'],'A quarter is one of 4 EQUAL parts. Pieces of different sizes are not quarters.'],
  ['How many quarters make a whole?','4',['2','1'],'A whole cut into 4 equal parts gives 4 quarters. All 4 together make the whole.'],
  ['Why is one quarter of a cake smaller than one half of the same cake?','The cake is cut into more parts, so each part is smaller',['Because 4 is bigger than 2','Because quarters are round'],'Halves cut the cake into 2 parts, quarters into 4. More equal parts from the same cake means smaller parts.']]});
shapeUnit('L:f-fr:Thirds of a shape',{n:3,k:1,rule:'A third is one of 3 EQUAL parts. To find one third coloured in, look for 3 parts the same size with just 1 part coloured.',
 good:nm=>`This ${nm} is cut into 3 equal parts and 1 part is coloured: one third.`,
 bad:nm=>`Not one third: the first ${nm} has 3 parts of different sizes. The second has 4 parts: those are quarters.`,other:ob=>fshape(ob,4,1,false,0,0),
 ask:nm=>`which ${nm} has one third coloured in?`,
 w1:()=>'Count the parts in each picture. A third needs 3 parts.',
 w2:()=>'Now check: are the 3 parts the same size? Is just 1 part coloured?',
 w3:nm=>`This ${nm}: 3 equal parts and 1 part coloured. That is one third.`,
 cue:'Look for 3 equal parts with just 1 part coloured.',
 why:[['A cake is cut into 3 pieces of different sizes. Is one piece a third?','No, thirds must be 3 equal parts',['Yes, there are 3 pieces','Yes, if you pick the biggest'],'A third is one of 3 EQUAL parts. Pieces of different sizes are not thirds.'],
  ['How many thirds make a whole?','3',['2','4'],'A whole cut into 3 equal parts gives 3 thirds. All 3 together make the whole.'],
  ['Which is bigger: one third or one quarter of the same pizza?','One third',['One quarter','They are the same'],'Thirds cut the pizza into 3 equal parts, quarters into 4. Fewer parts means bigger parts, so one third is bigger.']]});

/* ---------- sharing amounts: half, quarter, third ---------- */
const EMO={strawberries:'🍓',cupcakes:'🧁',gems:'💎',stars:'⭐',hearts:'❤️'};
const amtParse=it=>{const l=strip(it.line);const n=N(strip(it.big)).pop();const thing=(l.match(/Share \d+ ([a-z]+)/)||[])[1]||'strawberries';return{n,thing,e:EMO[thing]||'🍓'}};
const groups=(e,g,each)=>V.chips(Array.from({length:g},()=>e.repeat(each)));
const rounds=(e,g,n)=>`<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${Array.from({length:n/g},()=>`<div style="font-size:34px;letter-spacing:14px">${e.repeat(g)}</div>`).join('')}</div>`;
const amtUnit=(key,o)=>T.fix(key,{
 lesson:lesson(key,ex=>{const n0=ex?amtParse(ex).n:0;const n=o.ex.find(x=>x!==n0);const each=n/o.g;return[b(o.rule),
  b(`${o.cap} of ${n}: deal them out one at a time into ${NW[o.g]} groups, round and round, until none are left.`,rounds('🍓',o.g,n)),
  b(`Each group has ${each}. So ${o.name} of ${n} is ${each}. Check: ${Array(o.g).fill(each).join(' + ')} = ${n}.`,groups('🍓',o.g,each))]},
  ex=>{const {n}=amtParse(ex);return tapCh(ex,`Your turn: ${o.name} of ${n}. Share into ${NW[o.g]} equal groups.`)}),
 walk:it=>{const {n,thing,e}=amtParse(it),each=n/o.g;return[
  b(`Deal the ${n} ${thing} into ${NW[o.g]} groups: one to each group, then go round again, until none are left. Each row here is one round.`,rounds(e,o.g,n)),
  b(`Now count how many are in just one group. Watch out: ${o.name} is one group, not all of them.`),
  rv(`There are ${each} in each group. ${o.cap} of ${n} is ${each}. Check: ${Array(o.g).fill(each).join(' + ')} = ${n}.`,groups(e,o.g,each))]},
 cue:it=>`Share ${amtParse(it).n} into ${NW[o.g]} equal groups, one to each group at a time. Then count one group.`,
 why:T.mcs(o.why)});
amtUnit('L:f-fr:Half of an amount',{g:2,name:'half',cap:'Half',ex:[8,10],rule:'To find half, share into 2 equal groups: one for you, one for me, until none are left.',
 why:[['How do you find half of 10?','Share 10 into 2 equal groups: 5 in each',['Take away 2','Count to 10'],'Half means 2 equal groups. 5 and 5 make 10.'],
  ['Can you share 7 sweets into 2 equal groups without cutting one?','No, 1 is left over',['Yes, 3 and 3','Yes, 4 and 4'],'3 and 3 is only 6, and 4 and 4 is 8. With 7 sweets, 1 is always left over.'],
  ['Half of 6 is 3. How can you check?','3 and 3 make 6',['3 and 6 make 9','6 take away 1 is 5'],'Both halves are the same, and together they make the whole amount: 3 and 3 make 6.']]});
amtUnit('L:f-fr:Quarter of an amount',{g:4,name:'a quarter',cap:'A quarter',ex:[8,12],rule:'To find a quarter, share into 4 equal groups. Give one to each group, then go round again.',
 why:[['How do you find a quarter of 8?','Share 8 into 4 equal groups: 2 in each',['Share 8 into 2 equal groups','Take away 4'],'A quarter means 4 equal groups. 2 in each group: 2, 4, 6, 8.'],
  ['A quarter of 12 is 3. How can you check?','3 + 3 + 3 + 3 = 12',['3 + 3 = 12','12 + 3 = 15'],'4 equal groups of 3 make 12 altogether: 3, 6, 9, 12.'],
  ['Which is more: half of 8 or a quarter of 8?','Half of 8',['A quarter of 8','They are the same'],'Half of 8 is 4 and a quarter of 8 is 2. Sharing into fewer groups gives more in each group.']]});
amtUnit('L:f-fr:A third of an amount',{g:3,name:'a third',cap:'A third',ex:[12,6],rule:'To find a third, share into 3 equal groups. Give one to each group, then go round again.',
 why:[['How do you find a third of 12?','Share 12 into 3 equal groups: 4 in each',['Share 12 into 2 equal groups','Take away 3'],'A third means 3 equal groups. 4 in each group: 4 + 4 + 4 = 12.'],
  ['A third of 15 is 5. How can you check?','5 + 5 + 5 = 15',['5 + 5 = 15','15 + 3 = 18'],'3 equal groups of 5 make 15 altogether.'],
  ['Which is more: a third of 12 or a quarter of 12?','A third of 12',['A quarter of 12','They are the same'],'A third of 12 is 4 and a quarter of 12 is 3. Sharing into fewer groups gives more in each group.']]});

/* ---------- naming fractions (Year 2) ---------- */
const PLW={2:'halves',3:'thirds',4:'quarters',10:'tenths'};
const K13='L:f-fr:Three quarters';
T.fix(K13,{
 lesson:lesson(K13,ex=>{const [n0,d0]=String(ex&&ex.ans||'').split('/').map(Number);const [n,d]=n0===3&&d0===4?[1,3]:[3,4];return[
  b('The BOTTOM number says how many equal parts the whole is cut into. 2 equal parts are halves, 3 are thirds, 4 are quarters.',row(pie(2,0),pie(3,0),pie(4,0))),
  b('The TOP number says how many of those parts are coloured.'),
  b(`This cake has ${d} equal parts, so they are ${PLW[d]}. ${n} ${n===1?'is':'are'} coloured: ${n}/${d}.`,row(pie(d,n)))]},
  ex=>tapCh(ex,'Your turn: what fraction is coloured? Count all the parts, then the coloured parts.',{html:row(ex.scene||'')})),
 walk:it=>{const [n,d]=String(it.ans).split('/').map(Number);return[
  b('Count all the equal parts of the cake. That number goes on the bottom, and it names the parts: 2 parts are halves, 3 are thirds, 4 are quarters.',row(it.scene||'')),
  b('Now count only the coloured parts. That number goes on the top. Watch out: do not count the white parts.'),
  rv(`${d} equal parts, so they are ${PLW[d]}. ${n} ${n===1?'is':'are'} coloured, so the fraction is ${n}/${d}.`,row(it.scene||''))]},
 cue:'Count all the equal parts for the bottom number. Count the coloured parts for the top number.',
 why:T.mcs([['Why is the bottom number 4 in three quarters?','The whole is cut into 4 equal parts',['3 parts are coloured','Because 4 is bigger than 3'],'The bottom number tells you how many equal parts the whole has. 4 equal parts are quarters.'],
  ['A cake is cut into 4 equal parts and 3 are coloured. What fraction is coloured?','three quarters',['one quarter','one third'],'4 equal parts are quarters. 3 of them are coloured: three quarters.'],
  ['A pizza has 4 equal slices. You eat 1. What fraction is left?','three quarters',['one quarter','one half'],'4 quarters make the whole pizza. Eat 1 quarter and 3 quarters are left.']])});

const K14='L:f-fr:Two quarters is a half';
const revQ=it=>/How many quarters/.test(strip(it.line));
T.fix(K14,{
 lesson:lesson(K14,()=>[
  b('To see if two fractions are the same, take the same whole cut in two ways, put one under the other, and look where the colour stops.'),
  b('This strip is cut into 4 quarters, and all 4 are coloured. Under it, a strip cut into 2 halves, both coloured. The colour stops in the same place: 4 quarters cover the same as 2 halves, the whole strip.',V.frac(4,4)+V.frac(2,2)),
  b('Now 1 quarter is coloured, and 1 half. The quarter stops sooner: one quarter is smaller than one half.',V.frac(1,4)+V.frac(1,2))],
  ex=>tapCh(ex,revQ(ex)?'Your turn: half is coloured. How many quarters cover the same? Look where the colour stops.':'Your turn: two quarters are coloured. Which fraction covers the same? Look where the colour stops.',{html:row(ex.big,ex.scene||'')})),
 walk:it=>{const ob=objOf(it);if(revQ(it))return[
   b(`Half of the ${ob} is coloured. Picture the whole ${ob} cut into 4 equal parts: quarters.`,V.frac(1,2)),
   b('Count how many of those quarters fit inside the coloured half.'),
   rv('2 quarters fit exactly inside the half. So 1/2 = 2/4.',V.frac(1,2)+V.frac(2,4))];
  return[b(`The ${ob} is cut into 4 equal parts and 2 are coloured.`,V.frac(2,4)),
   b('Look where the colour stops. Is it at the middle of the whole? Watch out: one quarter is only half of a half.'),
   rv('The colour stops at the middle: 2 quarters cover exactly one half. So 2/4 = 1/2.',V.frac(2,4)+V.frac(1,2))]},
 cue:it=>revQ(it)?'Count the quarters that fit inside the coloured half.':'Look where the colour stops. Compare it with the whole cut into halves.',
 why:T.mcs([['Why are two quarters the same as one half?','They cover the same amount of the whole',['Because 2 and 2 make 4','They are not the same'],'Cut a half into 2 equal pieces: each piece is a quarter. So 2 quarters fill exactly one half.'],
  ['How many quarters make one half?','2',['4','1'],'A whole has 4 quarters. Half of the whole is half of them: 2 quarters.'],
  ['Ben ate 2 quarters of a pizza. Sam ate half of the same size pizza. Who ate more?','They ate the same',['Ben, because 2 is more than 1','Sam, because a half is bigger than a quarter'],'2 quarters cover exactly one half, so they ate the same amount.']])});

/* ---------- fractions of amounts (Year 3) ---------- */
const K15='L:f-fr:Fractions of amounts';
const foParse=it=>{const n=N(strip(it.big));return{d:n[1],amt:n[2]}};
const WEX={2:[14,7],3:[15,5],4:[20,5],5:[30,6],10:[40,4]};
T.fix(K15,{
 lesson:lesson(K15,ex=>{const d0=ex?foParse(ex).d:0;const two=[3,5,4,10,2].filter(d=>d!==d0).slice(0,2);return[
  b('A unit fraction has 1 on top. To find it of an amount, share the amount into as many equal parts as the bottom number says. That is the same as dividing by the bottom number.'),
  ...two.map(d=>{const [n,e]=WEX[d];return b(`1/${d} of ${n}: share ${n} into ${d} equal parts. ${n} ÷ ${d} = ${e}. So 1/${d} of ${n} is ${e}.`,V.bar(Array.from({length:d},()=>({v:1,label:e})),n))})]},
  ex=>{const {d,amt}=foParse(ex);return tapCh(ex,`Your turn: 1/${d} of ${amt}. Divide by the bottom number.`)}),
 walk:it=>{const {d,amt}=foParse(it),e=amt/d;return[
  b(`The bottom number is ${d}, so share ${amt} into ${d} equal parts.`,V.bar(Array.from({length:d},()=>({v:1,label:'?'})),amt)),
  b(`Work out ${amt} ÷ ${d}: how many are in each part? Think: ${d} times what makes ${amt}? Watch out: do not take ${d} away.`),
  rv(`${amt} ÷ ${d} = ${e}, so 1/${d} of ${amt} is ${e}. Check: ${d} × ${e} = ${amt}.`,V.bar(Array.from({length:d},()=>({v:1,label:e})),amt))]},
 cue:it=>{const {d,amt}=foParse(it);return `Share ${amt} into ${d} equal parts: work out ${amt} ÷ ${d}.`},
 why:T.mcs([['Why do we divide by 10 to find one tenth?','One tenth is one of 10 equal parts',['Because 10 is the biggest number','Because tenths are small'],'One tenth means the amount is shared into 10 equal parts. Sharing into 10 is dividing by 10.'],
  ['What is one quarter of 20?','5',['4','16'],'Share 20 into 4 equal parts: 20 divided by 4 is 5. Check: 4 times 5 is 20.'],
  ['To find one third of 18, what do you work out?','18 divided by 3',['18 take away 3','18 times 3'],'One third means 3 equal parts, so share 18 into 3: 18 divided by 3 is 6.']])});

/* ---------- comparing unit fractions (Year 3) ---------- */
const K16='L:f-fr:Which fraction is bigger?';
const dsOf=it=>(it.ch||[]).map(c=>+String(c.v).split('/')[1]);
T.fix(K16,{
 lesson:lesson(K16,ex=>{const used=ex?dsOf(ex):[];const ws=[2,3,4,5,8,10].filter(d=>!used.includes(d)).slice(0,3);const m=Math.min(...ws);return[
  b('A unit fraction is 1 part of a whole. The bottom number says how many equal parts the whole is cut into. The more parts, the SMALLER each part.',V.frac(1,2)+V.frac(1,4)),
  b(`Compare 1/${ws.join(', 1/')}. Each is 1 part. The bottom numbers are ${ws.join(', ')}. The smallest bottom number is ${m}: that whole is cut into the fewest parts, so its parts are the biggest.`,ws.map(d=>V.frac(1,d)).join('')),
  b(`So ${fw(1,m)} is the biggest of the three.`)]},
  ex=>tapCh(ex,'Your turn: which fraction is the biggest? Look at the bottom numbers.',{html:row(ex.scene||'')})),
 walk:it=>{const ds=dsOf(it),m=Math.min(...ds);return[
  b(`Each fraction is 1 part. The bottom numbers are ${ds.join(', ')}: that is how many equal parts each whole is cut into.`,ds.map(d=>V.frac(1,d)).join('')),
  b('The fewer parts the whole is cut into, the bigger each part. Which has the fewest parts? Watch out: a bigger bottom number means a smaller part.'),
  rv(`${m} is the smallest bottom number, so its parts are the biggest. ${cap(A(it))} is the biggest.`)]},
 cue:'Look at the bottom numbers. Fewer equal parts means bigger parts.',
 why:T.mcs([['Ben says one fifth is bigger than one quarter, because 5 is bigger than 4. Is Ben right?','No: fifths cut the whole into more parts, so a quarter is bigger',['Yes, 5 is bigger than 4','They are the same size'],'Quarters are 4 equal parts and fifths are 5. Cutting the same whole into more parts makes each part smaller, so one quarter is bigger.'],
  ['Why is one half bigger than one tenth?','A whole cut into 2 parts has bigger parts than one cut into 10',['Because 10 is bigger, so a tenth is bigger','Because a half is a different shape'],'Halves: 2 equal parts. Tenths: 10 equal parts. Fewer parts means bigger parts.'],
  ['Which is the smallest: one third, one eighth or one fifth?','one eighth',['one third','one fifth'],'Eighths cut the whole into 8 parts, the most of the three, so one eighth is the smallest part.']])});

/* ---------- adding fractions (Year 3) ---------- */
const K17='L:f-fr:Add fractions';
const afParse=it=>{const n=N(strip(it.big));return{a:n[0],d:n[1],c:n[2]}};
T.fix(K17,{
 lesson:lesson(K17,()=>[
  b('When the bottom numbers are the same, the parts are the same size. Add the top numbers to count the parts. The bottom number stays the same.'),
  b('2/7 + 3/7: both are sevenths. 2 sevenths and 3 sevenths make 5 sevenths. 2 + 3 = 5, so 2/7 + 3/7 = 5/7.',V.frac(2,7)+V.frac(3,7)+V.frac(5,7)),
  b('Watch out: 2/7 + 3/7 is not 5/14. The parts are still sevenths: you add how many parts there are, not their size.')],
  ex=>tapCh(ex,'Your turn: keep the bottom number and add the tops. Which is the answer?')),
 walk:it=>{const {a,d,c}=afParse(it);return[
  b(`Both fractions are ${FW[d][1]}: the parts are the same size, so the answer is still in ${FW[d][1]}.`,V.frac(a,d)+V.frac(c,d)),
  b(`Count the parts: ${a} ${a===1?FW[d][0]:FW[d][1]} and ${c} more. Add the top numbers. Watch out: do not add the bottom numbers.`),
  rv(`${a} + ${c} = ${a+c}, so ${a}/${d} + ${c}/${d} = ${a+c}/${d}.`,V.frac(a+c,d),{say:`${a} plus ${c} is ${a+c}, so the answer is ${A(it)}.`})]},
 cue:it=>{const {d}=afParse(it);return `The bottom numbers are both ${d}, so keep ${d}. Add the top numbers.`},
 why:T.mcs([['Why is 3 sixths add 2 sixths not 5 twelfths?','The parts are still sixths: you add how many parts, not their size',['Because 12 is too big','It is 5 twelfths'],'Sixths stay sixths. 3 sixths and 2 sixths make 5 sixths.',V.big('3/6 + 2/6')],
  ['When you add one fifth and two fifths, why does the bottom number 5 stay the same?','The parts stay the same size',['Because 5 is odd','You add the bottom numbers too'],'The bottom number tells you the size of the parts. Adding more parts does not change their size, so 1 fifth and 2 fifths make 3 fifths.',V.big('1/5 + 2/5')],
  ['What is 2 eighths add 5 eighths?','seven eighths',['seven sixteenths','three eighths'],'2 eighths and 5 eighths make 7 eighths. The bottom number stays 8.',V.big('2/8 + 5/8')]])});

/* ---------- tenths (Year 3) ---------- */
const K18='L:f-fr:Tenths';
T.fix(K18,{
 lesson:lesson(K18,ex=>{const k0=ex?+String(ex.ans).split('/')[0]:0;const w=k0===4?7:4;return[
  b('Tenths: the whole is cut into 10 equal parts. Each part is one tenth, written 1/10. 10 tenths make the whole.',V.frac(0,10),{say:'Tenths: the whole is cut into 10 equal parts. Each part is one tenth. 10 tenths make the whole.'}),
  b(`Count the coloured parts: that is how many tenths. Here ${w} of the 10 parts are coloured: ${w} tenths, written ${w}/10.`,V.frac(w,10),{say:`Count the coloured parts: that is how many tenths. Here ${w} of the 10 parts are coloured: ${w} tenths.`})]},
  ex=>tapCh(ex,'Your turn: what fraction of the bar is coloured? Count the coloured parts.',{html:row(ex.scene||'')}),ex=>String(ex.ans)==='1/10'),
 walk:it=>{const k=+String(it.ans).split('/')[0];return[
  b('Count all the parts: there are 10 equal parts, so we count in tenths.',row(it.scene||'')),
  b('Now count only the coloured parts, one at a time. That number goes on top. Watch out: do not count the white parts.'),
  rv(`${k} ${k===1?'part is':'parts are'} coloured out of 10, so it is ${k}/10.`,V.frac(k,10),{say:`${k} ${k===1?'part is':'parts are'} coloured out of 10, so it is ${A(it)}.`})]},
 cue:'The bar has 10 equal parts, so count tenths. Count the coloured parts.',
 why:T.mcs([['Why do we call them tenths?','The whole is cut into 10 equal parts',['There are 10 coloured parts','Because 10 is a big number'],'When a whole is cut into 10 equal parts, each part is one tenth.'],
  ['How many tenths make one whole?','10',['1','100'],'The whole has 10 equal parts, so 10 tenths make the whole.'],
  ['A bar has 10 equal parts and 6 are coloured. What fraction is coloured?','six tenths',['four tenths','one tenth'],'10 equal parts are tenths. 6 are coloured: six tenths.']])});
})();
