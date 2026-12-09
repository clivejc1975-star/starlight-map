/* audit 7 Dec 2026: fixes for the units in packet maths-number-6 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Number Tower (f-wm) written methods, factors, primes, division, estimating; Pattern Tower (f-ra) percentages, ratio, scale, unequal sharing.
   Every unit: a lesson with its own worked example (never the question she taps), a walk-through on THIS question that stops one step short
   before the reveal, a short cue for the hint strip, and understanding questions about this unit's idea. */
(function(){const T=TEACH;
const V=T.v,A=T.A,N=T.nums,fmt=T.fmt,strip=T.strip;
/* speech: symbols said as words, so a UK voice reads the maths naturally */
const SP=s=>strip(s).replace(/(\d) : (\d)/g,'$1 to $2').replace(/²/g,' squared').replace(/³/g,' cubed')
 .replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − /g,' take away ').replace(/ = /g,' equals ').replace(/ ≈ /g,' is about ').replace(/ → /g,', then ')
 .replace(/(\d) r (\d)/g,'$1 remainder $2').replace(/(\d)%/g,'$1 percent')
 .replace(/(\d) (cm|km|kg) (?=(ribbon|roll|pieces?|sides?|puppy|kitten|dog|cat)\b)/g,(m,d,u)=>`${d} ${{cm:'centimetre',km:'kilometre',kg:'kilogram'}[u]} `)
 .replace(/\b1 cm\b/g,'1 centimetre').replace(/(\d) cm\b/g,'$1 centimetres').replace(/\b1 km\b/g,'1 kilometre').replace(/(\d) km\b/g,'$1 kilometres').replace(/\b1 kg\b/g,'1 kilogram').replace(/(\d) kg\b/g,'$1 kilograms');
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const PV=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];
const PS=['one','ten','hundred','thousand','ten thousand','hundred thousand','million'];
const Cap=s=>s[0].toUpperCase()+s.slice(1);
const upto=(n,k)=>Array.from({length:n},(_,i)=>(i+1)*k);
const pl=(n,one,many)=>`${n} ${n===1?one:(many||one+'s')}`;
const gcd=(a,c)=>c?gcd(c,a%c):a;
/* a fresh lesson example: never one the lesson already works through */
const LANS={};/* answers a lesson's own worked examples already state: the tap question must not share one */
const freshEx=(key,ex,avoid)=>{const ban=(LANS[key]||[]).map(String);const ok=e=>e&&!e.__why&&(!avoid||!avoid(e))&&!ban.includes(strip(A(e)).replace(/,/g,''));if(ok(ex))return ex;const g=T.genFor(key);for(let i=0;i<40;i++){let e=null;try{e=g&&g()}catch(x){}if(ok(e))return e}return ex&&!ex.__why?ex:null};
/* her own turn at the end of a lesson: the fresh example's question */
const tapOn=(ex,ask)=>{const ch=T.choices(ex),a=A(ex);const opts=ch.slice(0,4);
 return{text:ask,say:SP(ask+' '+strip(ex.line||'')),html:`<div class="tv-big">${strip(ex.big||'')}</div>`,tap:{opts:opts.map(T.esc),ans:opts.indexOf(a),no:'Not that one. Use the steps from the example.'}}};
/* the cue must never hold the answer: the first version that does not, else the last (worded without numbers) */
const hasN=(l,a)=>{a=strip(a).toLowerCase();l=strip(l).toLowerCase();if(!a)return false;return /^[\d.,\/−-]+$/.test(a)?new RegExp('(^|[^0-9.,/])'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^0-9]|$)').test(l):a.length>=3&&l.includes(a)};
const safe=(it,...cs)=>{const a=A(it),q=T.Q(it);for(const c of cs)if(c&&(!hasN(c,a)||hasN(q,a)))return c;return cs[cs.length-1]};
/* spot the mistake from the calculation lines of a method (each line ends on a result) */
const mist=(key,lines)=>()=>{const g=T.genFor(key);let ex=null,L=null;for(let k=0;k<30;k++){ex=g();if(ex&&!ex.__why){try{L=lines(ex)}catch(e){L=null}if(L&&L.length>=3)break}L=null}
 if(!L)return T.fallbackWhy(key,ex);
 const bad=Math.floor(Math.random()*L.length);const ms=[...L[bad].matchAll(/\d[\d,]*/g)];const m=ms[ms.length-1];const v=+m[0].replace(/,/g,'');
 const nv=v+(Math.random()<.5&&v>0?-1:1)*(v>=100?10:1);const L2=L.slice();L2[bad]=L[bad].slice(0,m.index)+fmt(nv)+L[bad].slice(m.index+m[0].length);
 return{say:'Spot the mistake! Which step went wrong?',html:`<div style="font-size:22px;margin-bottom:8px">${T.esc(T.Q(ex))}</div><ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${L2.map(t=>`<li>${T.esc(t)}</li>`).join('')}</ol>`,
  opts:L2.map((_,i)=>'Step '+(i+1)),ans:bad,why:`Work each step again. Step ${bad+1} should say: ${L[bad]}`}};
const mcs=T.mcs;
const KEYS=[];
const fix=(k,s)=>{KEYS.push(k);return T.fix(k,s)};

/* ======================= Number Tower (f-wm) ======================= */

/* ---------- Short multiplication (Year 4) ---------- */
function mulPic(a,k,upTo){const r=a*k,n=Math.max(String(r).length,String(a).length+1);const da=String(a).padStart(n,' ').split(''),dr=String(r).padStart(n,' ').split('');
 const L=String(a).length;const car=Array(n).fill('');let c=0;for(let i=n-1;i>=n-L;i--){const p=(+da[i])*k+c;c=Math.floor(p/10);if(c&&i>n-L&&n-i<=upTo)car[i-1]=String(c)}
 const showR=i=>upTo>=L||n-i<=upTo;const td=(v,cl='')=>`<td class="${cl}">${v===' '?'':v}</td>`;
 return `<table class="tv-col"><tr>${td('')}${da.map(v=>td(v)).join('')}</tr><tr>${td('×')}${da.map((_,i)=>td(i===n-1?String(k):'')).join('')}</tr><tr class="ln">${td('')}${dr.map((v,i)=>td(showR(i)?v:'')).join('')}</tr><tr>${td('','cy')}${car.map(v=>td(v,'cy')).join('')}</tr></table>`}
function smSteps(a,k){const D=String(a).split('').map(Number),L=D.length;const out=[];let c=0;
 for(let i=L-1;i>=0;i--){const p=L-1-i,m=D[i]*k,s=m+c;const lead=`${Cap(PV[p])}: ${D[i]} × ${k} = ${m}${c?`. Add the ${c} carried: ${m} + ${c} = ${s}`:''}.`;
  out.push({t:i===0?(s>=10?`${lead} This is the last column, so there is nowhere to carry: write ${s}.`:`${lead} Write ${s}.`):s>=10?`${lead} Write ${s%10} and carry ${Math.floor(s/10)} into the ${PV[p+1]}.`:`${lead} Write ${s}.`,pic:mulPic(a,k,L-i)});c=Math.floor(s/10)}
 return out}
const KSM='L:f-wm:Short multiplication';
const smWalk=it=>{const [a,k]=N(it.big);const S=smSteps(a,k);const out=[b(`Write ${a}, and write ${k} underneath it, lined up with the ones. Multiply each digit of ${a} by ${k}, starting with the ones. Remember to add any carried digit to the next column.`,mulPic(a,k,0))];
 S.slice(0,-1).forEach(s=>out.push(b(s.t,s.pic)));const last=S[S.length-1];out.push(rv(`${last.t} So ${a} × ${k} = ${fmt(a*k)}.`,last.pic));return out};
fix(KSM,{
 lesson:ex=>{ex=freshEx(KSM,ex,e=>/^(46 × 3|253 × 4)$/.test(strip(e.big)));const out=[
  b('Short multiplication: write the number you are multiplying by under the ones. Multiply each digit of the top number by it, starting with the ones. If a column makes 10 or more, write the ones digit and carry the tens into the next column.'),
  b('46 × 3: ones 6 × 3 = 18. Write 8 and carry 1. Tens 4 × 3 = 12, add the carried 1: 13. That is the last column, so write 13. So 46 × 3 = 138.',mulPic(46,3,2)),
  b('253 × 4: ones 3 × 4 = 12. Write 2, carry 1. Tens 5 × 4 = 20, add 1: 21. Write 1, carry 2. Hundreds 2 × 4 = 8, add 2: 10. Last column, so write 10. So 253 × 4 = 1,012.',mulPic(253,4,3))];
  if(ex){out.push(...smWalk(ex).filter(x=>!x.reveal));out.push(tapOn(ex,'Now do the last column yourself. Which is the answer?'))}return out},
 walk:smWalk,
 cue:it=>{const [a,k]=N(it.big);return `Start with the ones: ${a%10} × ${k}. Write the ones digit, carry the tens, and add the carry to the next column.`},
 why:[...mcs([
  ['In short multiplication, why do we carry?','A column made 10 or more, so the tens move left',['To make it look neat','Because the answer is wrong'],'Only one digit fits in each place, so the tens go into the next column, where they are added on.'],
  ['Why do we start short multiplication with the ones?','So a carry can be added to the next column',['Because the ones are the biggest','It does not matter where we start'],'A carry always moves left, into the next column, so the column on its right must be done first.'],
  ['In 46 × 3, the ones give 6 × 3 = 18. What do we write in the ones column?','8, and carry 1 ten',['18','1, and carry 8'],'18 is 1 ten and 8 ones. Only one digit fits in a column: the 8 stays, and the 1 ten is carried into the tens column.']]),
  mist(KSM,ex=>{const [a,k]=N(ex.big);const S=smSteps(a,k);return [...S.map(s=>s.t),`So ${a} × ${k} = ${fmt(a*k)}.`]})]});

/* ---------- Scaling problems (Year 4) ---------- */
const KSC='L:f-wm:Scaling problems';
const scP=it=>{const s=strip(it.line);const [x,y]=N(s);return{x,y,out:/outfits/.test(s)}};
const grid=(x,y,fill)=>V.table([['',...Array.from({length:y},(_,i)=>'skirt '+(i+1))],...Array.from({length:x},(_,i)=>['top '+(i+1),...Array(y).fill(fill?'✓':'')])],{fs:20});
fix(KSC,{
 lesson:ex=>{ex=freshEx(KSC,ex,e=>{const {x,y}=scP(e);return (x===2&&y===4)||(x===2&&y===3)});const out=[
  b('"3 times as heavy" means 3 lots of the weight, so we multiply. It does not mean add 3.'),
  b('A kitten weighs 2 kilograms. Its mum is 4 times as heavy: 4 lots of 2 kg is 4 × 2 = 8 kg. Adding 2 + 4 would give 6 kg, which is wrong.',V.bar(Array.from({length:4},()=>({v:1,label:'2 kg'})),'8 kg')),
  b('Outfits: each top can go with every skirt. 2 tops and 3 skirts make a grid with 2 rows of 3, so 2 × 3 = 6 outfits.',grid(2,3,true))];
  if(ex)out.push(tapOn(ex,'Your turn! Is it times as heavy, or outfits? Multiply. Which is the answer?'));return out},
 walk:it=>{const {x,y,out}=scP(it);
  if(out)return[b(`Each of the ${x} tops can go with each of the ${y} skirts. Picture a grid: one row for each top, one column for each skirt.`,grid(x,y,false)),
   b(`Every square in the grid is one outfit, so multiply rows by columns: ${x} × ${y}. Adding ${x} + ${y} only counts the clothes, not the outfits.`),
   rv(`${x} × ${y} = ${x*y}. She can make ${A(it)} outfits.`,grid(x,y,true))];
  return[b(`${y} times as heavy means ${y} lots of ${x} kg.`,V.bar(Array.from({length:y},()=>({v:1,label:x+' kg'})),'?')),
   b(`So multiply, do not add: ${y} lots of ${x} is ${y} × ${x}.`),
   rv(`${y} × ${x} = ${x*y}. The mum weighs ${A(it)} kilograms.`)]},
 cue:it=>{const {x,y,out}=scP(it);return out?'Each top goes with every skirt: one row for each top, one column for each skirt.':`"${y} times as heavy" means ${y} lots of ${x} kg.`},
 why:mcs([
  ['Why do we multiply to count outfits?','Each top goes with every skirt',['Because there are more skirts than tops','Because adding is too slow'],'3 tops and 4 skirts: top 1 makes 4 outfits, top 2 makes 4 and top 3 makes 4. That is 3 lots of 4: 3 × 4 = 12.'],
  ['A puppy weighs 5 kg. A dog is 4 times as heavy. Which works out the dog\'s weight?','4 × 5',['4 + 5','5 − 4'],'4 times as heavy means 4 lots of 5 kg: 4 × 5 = 20 kg.'],
  ['A cat weighs 3 kg. A dog is 5 times as heavy. Why is the dog not 8 kg?','8 is 3 + 5, but "5 times" means 5 lots of 3',['Because dogs are always heavy','Because 8 kg is too small for any animal'],'5 times as heavy is 5 lots of 3 kg: 5 × 3 = 15 kg.']])});

/* ---------- Column methods with big numbers (Year 5) ---------- */
function colLines(a,c,op){const r=op==='+'?a+c:a-c;const n=Math.max(String(a).length,String(c).length,String(r).length);
 const D=x=>String(x).padStart(n,' ').split('');const da=D(a),db=D(c);const out=[];
 if(op==='+'){let cy=0;for(let i=n-1;i>=0;i--){const p=n-1-i,x=da[i]===' '?null:+da[i],y=db[i]===' '?null:+db[i];
   if(x===null&&y===null){if(cy)out.push([`${Cap(PV[p])}: nothing to add but the 1 you carried. Write 1.`,n-i]);break}
   const terms=[x,y].filter(v=>v!==null);const s=terms.reduce((s,v)=>s+v,0)+cy;
   const lead=terms.length===1&&!cy?`${Cap(PV[p])}: just ${s}.`:`${Cap(PV[p])}: ${terms.join(' + ')}${cy?' + 1 carried':''} = ${s}.`;
   out.push([s>=10&&i>0?`${lead} Write ${s-10}, and carry 1 into the ${PV[p+1]}.`:`${lead} Write ${s}.`,n-i]);cy=s>=10?1:0}}
 else{const x=da.map(v=>+v||0);const y=db.map(v=>+v||0);
  for(let i=n-1;i>=0;i--){const p=n-1-i;if(da[i]===' ')break;let t='';
   if(x[i]<y[i]){let j=i-1;while(j>=0&&x[j]===0)j--;const was=x[i];
    if(j===i-1)t=`${Cap(PV[p])}: ${was} − ${y[i]}? Not enough. Exchange 1 ${PS[p+1]} for 10 ${PV[p]}: ${x[j]} becomes ${x[j]-1}, and ${was} becomes ${was+10}. `;
    else t=`${Cap(PV[p])}: ${was} − ${y[i]}? Not enough, and next door is 0. Exchange from the ${PV[n-1-j]}: ${x[j]} becomes ${x[j]-1}, the zeros become 9s, and ${was} becomes ${was+10}. `;
    x[j]--;for(let k=j+1;k<i;k++)x[k]=9;x[i]+=10}
   const d=x[i]-y[i];const lead=i===0&&d===0&&n>1?' Nothing to write at the front.':'';
   out.push([`${t||Cap(PV[p])+': '}${x[i]} − ${y[i]} = ${d}.${lead}`,n-i])}}
 return out}
const KCB='L:f-wm:Column methods with big numbers';
const cbP=it=>{const [a,c]=N(it.big);return{a,c,op:/\+/.test(strip(it.big))?'+':'-'}};
const cbWalk=it=>{const {a,c,op}=cbP(it);const L=colLines(a,c,op),r=op==='+'?a+c:a-c,sym=op==='+'?'+':'−';
 const out=[b(op==='+'?'Line up the digits: ones under ones, tens under tens, and so on. Start with the ones. When a column makes 10 or more, write the ones digit and carry 1 into the next column.':'Line up the digits: ones under ones, tens under tens, and so on. Start with the ones. If the top digit is smaller than the one below it, exchange one from the next column. Never take the top digit from the bottom one.',V.col(a,c,op,0))];
 /* 8 Dec: the first-miss walk stops before the answer's last digit, so a tiny answer (33,668 − 33,664 = 4) is never stated */
 const k=Math.min(Math.max(1,L.length-2),String(Math.abs(r)).length-1);L.slice(0,k).forEach(([t,u])=>out.push(b(t,V.col(a,c,op,u))));
 out.push(rv(`${L.slice(k).map(x=>x[0]).join(' ')} So ${fmt(a)} ${sym} ${fmt(c)} = ${fmt(r)}.`,V.col(a,c,op)));return out};
fix(KCB,{
 lesson:ex=>{ex=freshEx(KCB,ex,e=>/^(34,567 \+ 12,845|50,540 − 4,174)$/.test(strip(e.big)));const out=[
  b('Big numbers use the same column method: line up the digits, start with the ones, and carry or exchange as you go left. Five or six columns? Just keep going, one column at a time.'),
  b('34,567 + 12,845: ones 7 + 5 = 12, write 2, carry 1. Tens 6 + 4 + 1 = 11, write 1, carry 1. Hundreds 5 + 8 + 1 = 14, write 4, carry 1. Thousands 4 + 2 + 1 = 7. Ten thousands 3 + 1 = 4. So 47,412.',V.col(34567,12845,'+')),
  b('50,540 − 4,174: ones 0 − 4? Not enough: exchange 1 ten for 10 ones, 10 − 4 = 6. Tens 3 − 7? Exchange 1 hundred: 13 − 7 = 6. Hundreds 4 − 1 = 3. Thousands 0 − 4? Exchange 1 ten thousand: 10 − 4 = 6. Ten thousands: 4. So 46,366.',V.col(50540,4174,'-'))];
  if(ex){out.push(...cbWalk(ex).filter(x=>!x.reveal));out.push(tapOn(ex,'Now finish the last columns yourself. Which is the answer?'))}return out},
 walk:cbWalk,
 cue:it=>{const {a,c,op}=cbP(it);return op==='+'?`Start with the ones: ${a%10} + ${c%10}. Carry 1 when a column makes 10 or more.`:`Start with the ones: ${a%10} − ${c%10}. If the top digit is too small, exchange 1 from the next column.`},
 why:[...mcs([
  ['Why do we start the column method with the ones?','So we can carry or exchange with the next column',['Because the ones are the biggest','It does not matter where we start'],'Carrying moves tens into the column on the left, and exchanging takes from it, so the ones must go first.'],
  ['In column adding the ones make 13. What do we write?','Write 3 and carry 1 ten',['Write 13 in the ones','Write 1 and carry 3'],'13 is 1 ten and 3 ones: the 3 stays, and the 1 ten moves to the tens column.'],
  ['In column taking away the top digit is too small. What do we do?','Exchange 1 from the next column for 10',['Take the top from the bottom instead','Write 0 in that column'],'Exchanging keeps the number the same but gives that column 10 more.'],
  ['Does exchanging 1 ten for 10 ones change the number?','No: the number stays the same',['Yes: it gets 9 bigger','Yes: it gets 10 smaller'],'1 ten is worth 10 ones, so we just write the same amount a different way.']]),
  mist(KCB,ex=>{const {a,c,op}=cbP(ex);const r=op==='+'?a+c:a-c;return [...colLines(a,c,op).map(x=>x[0]),`So ${fmt(a)} ${op==='+'?'+':'−'} ${fmt(c)} = ${fmt(r)}.`]})]});

/* ---------- Mental adding and taking away with big numbers (Year 5) ---------- */
const KMA='L:f-wm:Mental adding and taking away with big numbers';
const maP=it=>{const [a,c]=N(it.big);const up=/\+/.test(strip(it.big));return{a,c,up,th:Math.floor(a/1000),rest:a%1000,ct:c/1000}};
fix(KMA,{
 lesson:ex=>{ex=freshEx(KMA,ex,e=>/^(45,300 \+ 3,000|68,117 \+ 3,000|52,400 − 10,000)$/.test(strip(e.big)));const out=[
  b('When you add or take away whole thousands, the hundreds, tens and ones stay the same. Only the number of thousands changes, and that can change the ten thousands digit too.'),
  b('45,300 + 3,000: 45 thousand + 3 thousand = 48 thousand. The 300 stays. So 48,300.',V.chips(['45 thousand + 3 thousand','= 48 thousand','300 stays'])),
  b('68,117 + 3,000: 68 thousand + 3 thousand = 71 thousand. The 117 stays. So 71,117: the ten thousands digit changed too.'),
  b('52,400 − 10,000: 10,000 is 10 thousand. 52 thousand − 10 thousand = 42 thousand. So 42,400.')];
  if(ex)out.push(tapOn(ex,'Your turn! Work on the thousands, and keep the rest. Which is the answer?'));return out},
 walk:it=>{const {a,c,up,th,rest,ct}=maP(it);
  return[b(`Split ${fmt(a)} into ${th} thousand and ${rest}.`,V.chips([`${th} thousand`,String(rest)])),
   b(`${fmt(c)} is ${ct} thousand, not ${ct} hundred. The ${rest} stays the same. Now work out ${th} thousand ${up?'add':'take away'} ${ct} thousand.`),
   rv(`${th} ${up?'+':'−'} ${ct} = ${up?th+ct:th-ct}, so it is ${up?th+ct:th-ct} thousand, and the ${rest} stays. ${fmt(a)} ${up?'+':'−'} ${fmt(c)} = ${A(it)}.`)]},
 cue:it=>{const {a,th,rest}=maP(it);return safe(it,`Split ${fmt(a)} into ${th} thousand and ${rest}. Only the thousands change.`,'Work on the thousands only. The hundreds, tens and ones stay the same.')},
 why:mcs([
  ['What stays the same when you add 3,000 to 45,217?','The 217: the hundreds, tens and ones',['Every digit','Only the ten thousands digit'],'Adding whole thousands changes only the number of thousands: 45 thousand becomes 48 thousand, and the 217 stays. So 48,217.'],
  ['Why is 52,400 − 10,000 easy in your head?','52 thousand − 10 thousand is 42 thousand, and the 400 stays',['You have to exchange in every column','The answer is always 0'],'Taking away whole thousands leaves the hundreds, tens and ones alone: 42,400.'],
  ['68,117 + 3,000 = 71,117. Why did the 6 change too?','68 thousand + 3 thousand is 71 thousand',['Adding always changes every digit','It is a mistake: it should be 68,417'],'The thousands went past 70 thousand, so the ten thousands digit changed from 6 to 7. The 117 stayed the same.'],
  ['How many thousands is 3,000?','3 thousand',['30 thousand','3 hundred'],'3,000 = 3 × 1,000. Adding 3,000 adds 3 to the number of thousands, not 3 hundreds.']])});

/* ---------- Round to check (Year 5) ---------- */
const KRC='L:f-wm:Round to check';
const rcP=it=>{const [x,y,c]=N(strip(it.big));const rx=Math.round(x/1000)*1000,ry=Math.round(y/1000)*1000;return{x,y,c,rx,ry,e:rx+ry,s:x+y}};
fix(KRC,{
 lesson:ex=>{ex=freshEx(KRC,ex);const out=[
  b('Round each number to the nearest thousand and add. That is your estimate.'),
  b('Rounding moves each number by 500 at most. So the real answer is always within 1,000 of the estimate. If an answer is more than 1,000 away, it cannot be right.'),
  b('3,480 + 4,030 is about 3,000 + 4,000 = 7,000. Could 7,510 be right? It is 510 away: yes, it is close. Could 9,510 be right? It is 2,510 away: no, it is too far off.',V.chips(['3,480 → 3,000','4,030 → 4,000','≈ 7,000']))];
  if(ex)out.push(tapOn(ex,'Your turn! Round, add, and see how far away the answer is. Which is right?'));return out},
 walk:it=>{const {x,y,c,rx,ry,e,s}=rcP(it);const d=Math.abs(c-e);const ok=/^yes/.test(A(it));
  return[b(`Round each number to the nearest thousand: ${fmt(x)} is about ${fmt(rx)}, and ${fmt(y)} is about ${fmt(ry)}.`),
   b(`Estimate: ${fmt(rx)} + ${fmt(ry)} = ${fmt(e)}. The real answer must be within 1,000 of ${fmt(e)}. How far is ${fmt(c)} from ${fmt(e)}?`),
   rv(ok?`${fmt(c)} is ${d?'only '+fmt(d)+' away from':'the same as'} ${fmt(e)}: not more than 1,000. So: ${A(it)}. (Exactly, ${fmt(x)} + ${fmt(y)} = ${fmt(s)}.)`:`${fmt(c)} is ${fmt(d)} away from ${fmt(e)}: more than 1,000. So: ${A(it)}. (Exactly, ${fmt(x)} + ${fmt(y)} = ${fmt(s)}.)`)]},
 cue:'Round each number to the nearest thousand and add. Is the answer within 1,000 of that?',
 why:mcs([
  ['Why do we round before checking an answer?','Round numbers are quick to add in your head',['Rounding gives the exact answer','It makes the answer bigger'],'An estimate is quick to work out. An answer far from it means something went wrong.'],
  ['You round two numbers to the nearest thousand and add. How far can the real answer be from your estimate?','Up to 1,000',['Up to 10','Up to 10,000'],'Rounding moves each number by 500 at most, and 500 + 500 = 1,000.'],
  ['4,020 + 2,990 is roughly...','7,000',['6,000','70,000'],'4,020 rounds to 4,000 and 2,990 rounds to 3,000: 4,000 + 3,000 = 7,000.'],
  ['The estimate is 9,000. Which answer must be wrong?','11,400',['9,350','8,700'],'11,400 is 2,400 away from 9,000, more than 1,000, so it cannot be right. 9,350 and 8,700 are close enough.']])});

/* ---------- Multi-step problems (Year 5) ---------- */
const KMS='L:f-wm:Multi-step problems';
const msP=it=>{const [p,c,g]=N(strip(it.big));return{p,c,g}};
const split=(p,c)=>{const t=c-c%10,o=c%10;return o?`${p} × ${t} = ${p*t} and ${p} × ${o} = ${p*o}, and ${p*t} + ${p*o} = ${p*c}`:`${p} × ${t/10} tens = ${p*t/10} tens, which is ${p*c}`};
fix(KMS,{
 lesson:ex=>{ex=freshEx(KMS,ex,e=>/^5 boxes of 18, 25 /.test(strip(e.big)));const out=[
  b('A multi-step problem needs more than one calculation. Work out what you need first, then use that answer in the next step.'),
  b('5 boxes hold 18 pencils each, and 25 are given away. Step one: all the pencils. 5 × 18: 5 × 10 = 50 and 5 × 8 = 40, so 90. Step two: take away the 25 given away. 90 − 25 = 65 left.',V.steps(['5 × 18 = 90','90 − 25 = 65']))];
  if(ex)out.push(tapOn(ex,'Your turn! Step one, then step two. Which is the answer?'));return out},
 walk:it=>{const {p,c,g}=msP(it);
  if(g===undefined)return[b(`${p} boxes with ${c} in each: multiply, ${p} × ${c}.`),b(`Split ${c} into tens and ones to make it easier.`),rv(`${split(p,c)}. So ${p} × ${c} = ${A(it)}.`)];
  return[b(`Step one: find all the pencils. ${p} boxes of ${c} is ${p} × ${c}. ${split(p,c)}.`),
   b(`Step two: ${g} are given away, so take them away: ${p*c} − ${g}. Do not stop at ${p*c}: that is before any were given away.`),
   rv(`${p*c} − ${g} = ${p*c-g}. There are ${A(it)} pencils left.`)]},
 cue:'Two steps: first multiply to find all the pencils, then take away the ones given away.',
 why:mcs([
  ['Why do we find all the pencils before taking any away?','You need the total before you can take some from it',['Taking away is harder','It does not matter which you do first'],'The pencils given away come out of the total, so first find the total: boxes × pencils in each.'],
  ['6 boxes of 20 pencils, and 30 are given away. What is step one?','6 × 20 = 120',['120 − 30 = 90','20 − 6 = 14'],'Step one finds all the pencils: 6 × 20 = 120. Step two uses that answer: 120 − 30 = 90.'],
  ['4 boxes of 25 pencils, and 10 are given away. Ben says 100. What did he forget?','To take away the 10 given away',['To add the 10','To divide by 4'],'4 × 25 = 100 is only step one. Step two: 100 − 10 = 90 left.']])});

/* ---------- Factors and multiples (Year 5) ---------- */
const KFM='L:f-wm:Factors and multiples';
const rem=(x,d)=>x%d?`${x} ÷ ${d} = ${Math.floor(x/d)} remainder ${x%d}`:`${x} ÷ ${d} = ${x/d} exactly`;
fix(KFM,{
 lesson:ex=>{ex=freshEx(KFM,ex);const out=[
  b('A factor of a number divides into it exactly, with nothing left over. 3 is a factor of 12, because 12 ÷ 3 = 4.'),
  b('A multiple of a number is that number times any whole number. It is in that number\'s times table, and the table keeps going past 12 ×. 12 is a multiple of 3, because 4 × 3 = 12. So is 45, because 15 × 3 = 45.'),
  b('Which is a factor of 14: 3, 4 or 7? 14 ÷ 3 = 4 r 2. 14 ÷ 4 = 3 r 2. 14 ÷ 7 = 2 exactly. So 7 is a factor of 14.'),
  b('Which is a multiple of 13: 38, 39 or 40? 39 ÷ 13 = 3 exactly, so 39 is a multiple of 13. 38 and 40 leave some over.')];
  if(ex)out.push(tapOn(ex,'Your turn! Divide, and look for nothing left over. Which is the answer?'));return out},
 walk:it=>{const ch=T.choices(it).map(Number),a=+A(it),n=N(it.big)[0];const isF=/Factors/.test(it.big);const wr=ch.filter(x=>x!==a);const w=wr.find(x=>{const [p,q]=isF?[n,x]:[x,n];return Math.floor(p/q)!==a&&p%q!==a});
  if(isF)return[b(`A factor of ${n} divides into ${n} exactly, with nothing left over. Divide ${n} by each choice.`),
   b(w?`For example, ${rem(n,w)}: something is left over, so ${w} is not a factor of ${n}. Now try the others.`:`Work through the choices one at a time. If something is left over, that choice is not a factor of ${n}.`),
   rv(`${ch.map(x=>rem(n,x)).join('. ')}. So ${A(it)} is a factor of ${n}.`)];
  return[b(`A multiple of ${n} is ${n} times a whole number. Divide each choice by ${n}: a multiple leaves nothing over.`),
   b(w?`For example, ${rem(w,n)}, so ${w} is not a multiple of ${n}. Being next to a multiple is not enough. Now try the others.`:`Work through the choices one at a time. If something is left over, that choice is not a multiple of ${n}. Being next to a multiple is not enough.`),
   rv(`${ch.map(x=>rem(x,n)).join('. ')}. So ${A(it)} is a multiple of ${n}: ${A(it)} = ${a/n} × ${n}.`)]},
 cue:it=>{const n=N(it.big)[0];return /Factors/.test(it.big)?`Divide ${n} by each choice. A factor leaves nothing over.`:`Divide each choice by ${n}. A multiple of ${n} leaves nothing over.`},
 why:mcs([
  ['What is a factor of 12?','A number that divides 12 exactly',['A number that 12 divides into','Any number smaller than 12'],'Factors divide in with nothing left over: 1, 2, 3, 4, 6 and 12.'],
  ['What is a multiple of 4?','4 times any whole number',['A number that divides into 4','Any even number'],'Multiples of 4 are 4, 8, 12, 16 and so on, and they keep going past 48: 60 = 15 × 4 is a multiple of 4 too. 6 is even, but it is not a multiple of 4.'],
  ['3 is a factor of 12. What else is true?','12 is a multiple of 3',['3 is a multiple of 12','12 is a factor of 3'],'12 ÷ 3 = 4 exactly, so 3 is a factor of 12. And 4 × 3 = 12, so 12 is a multiple of 3.'],
  ['Is 65 a multiple of 5?','Yes: 13 × 5 = 65',['No: it is past 12 × 5','No: it is odd'],'Multiples keep going past the 12 times table. 65 ÷ 5 = 13 exactly, so 65 is a multiple of 5.']])});

/* ---------- Common factors (Year 5) ---------- */
const KCF='L:f-wm:Common factors';
const facts=n=>{const F=[];for(let i=1;i<=n;i++)if(n%i===0)F.push(i);return F};
fix(KCF,{
 lesson:ex=>{ex=freshEx(KCF,ex);const [p,q]=ex?N(ex.big):[0,0];const [x,y]=(p===8&&q===12)||(p===12&&q===8)?[9,15]:[8,12];const fx=facts(x),fy=facts(y),cm=fx.filter(v=>fy.includes(v));const h=Math.max(...cm);
  const out=[b('A common factor divides into both numbers exactly. To find the highest common factor, list the factors of each number. The highest number in both lists is the highest common factor.'),
   b(`${x} and ${y}. Factors of ${x}: ${fx.join(', ')}. Factors of ${y}: ${fy.join(', ')}. In both lists: ${cm.join(', ')}. The highest is ${h}, so the highest common factor is ${h}.`,V.chips([`${x}: ${fx.map(v=>v===h?`<b>${v}</b>`:v).join(' ')}`,`${y}: ${fy.map(v=>v===h?`<b>${v}</b>`:v).join(' ')}`]))];
  if(ex)out.push(tapOn(ex,'Your turn! List both sets of factors. Which is the answer?'));return out},
 walk:it=>{const [x,y]=N(it.big);const fx=facts(x),fy=facts(y),cm=fx.filter(v=>fy.includes(v));const h=Math.max(...cm);const lo=Math.min(x,y),hi=Math.max(x,y);
  return[b(`A common factor divides both ${x} and ${y} exactly. List the factors of ${x}: start with 1 × ${x}, then try each number up, and write down both numbers of every pair that makes ${x}.`),
   b(`Do the same for ${y}. Then find the highest number that is in both lists, and check that it divides both ${x} and ${y}.`),
   rv(`Factors of ${x}: ${fx.join(', ')}. Factors of ${y}: ${fy.join(', ')}. In both lists: ${cm.join(', ')}. The highest is ${h}, so the highest common factor is ${A(it)}.${hi%lo?` ${lo} is not common: it does not divide ${hi}.`:''}`,V.chips(cm.map(v=>v===h?`<b>${v}</b>`:String(v))))]},
 cue:it=>{const [x,y]=N(it.big);return `List the factors of ${x} and of ${y}. Find the highest number in both lists.`},
 why:mcs([
  ['Why is 1 a common factor of any two numbers?','1 divides every number exactly',['1 is the smallest number','1 is a prime number'],'Every number ÷ 1 leaves nothing over, so 1 is in every list of factors. (1 is not a prime number.)'],
  ['Why is 9 not the highest common factor of 12 and 18?','9 does not divide 12',['9 is odd','9 is bigger than 6'],'A common factor must divide both numbers. 18 ÷ 9 = 2, but 12 ÷ 9 leaves 3 over. The highest common factor is 6.'],
  ['The highest common factor of two numbers is...','The biggest number that divides both exactly',['The biggest number in either list','The two numbers multiplied'],'It must be in both lists of factors, and it is the highest number there.']])});

/* ---------- Prime numbers (Year 5) ---------- */
const KPN='L:f-wm:Prime numbers';
const sf=x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return i;return 0};
const pTest=x=>sf(x)?`${x} ÷ ${sf(x)} = ${x/sf(x)}, so ${x} = ${sf(x)} × ${x/sf(x)}: not prime`:x<=7?`${x}: its only factors are 1 and ${x}`:`${x}: 2, 3, 5 and 7 do not divide it, so its only factors are 1 and ${x}`;
fix(KPN,{
 lesson:ex=>{ex=freshEx(KPN,ex,e=>T.choices(e).some(c=>['21','23','91'].includes(c)));const out=[
  b('A prime number has exactly two factors: 1 and itself. 1 is not prime: it has only one factor.'),
  b('To test a number under 100, try dividing it by 2, 3, 5 and 7. If one of them divides it exactly, and it is not that number itself, the number is not prime.'),
  b('21 ÷ 3 = 7, so 21 = 3 × 7: not prime. 23: 2, 3, 5 and 7 do not divide it, so its only factors are 1 and 23: it is prime.',V.chips(['21 = 3 × 7 ✗','23 prime ✓'])),
  b('Watch out for 91: it looks prime, but 91 ÷ 7 = 13, so 91 = 7 × 13.')];
  if(ex)out.push(tapOn(ex,'Your turn! Test each number with 2, 3, 5 and 7. Which is prime?'));return out},
 walk:it=>{const ch=T.choices(it).map(Number),a=+A(it);const wr=ch.filter(x=>x!==a);const w=wr.find(x=>sf(x)!==a&&x/sf(x)!==a);
  return[b(`A prime number has exactly two factors: 1 and itself. To test a number under 100, try dividing it by ${a<=7?'the primes below 10':'2, 3, 5 and 7'}.`),
   b(w?`For example, ${pTest(w)}. Now test the others.`:'If one of them divides the number exactly, and it is not the number itself, the number is not prime. Test each choice.'),
   rv(`${ch.map(pTest).join('. ')}. So ${A(it)} is prime: its only factors are 1 and ${A(it)}.`)]},
 cue:it=>safe(it,'Try dividing each number by 2, 3, 5 and 7. A prime has no factors except 1 and itself.','Try dividing each number by the primes below 10. A prime has no factors except 1 and itself.'),
 why:mcs([
  ['Is 1 a prime number?','No: a prime has exactly two factors',['Yes: it only divides by itself','Yes: it is the smallest number'],'1 has only one factor, itself, so it is not prime. 2 is the smallest prime.'],
  ['Why is 9 not a prime number?','3 × 3 = 9, so it has a factor other than 1 and 9',['Because it is odd','Because it is less than 10'],'A prime has exactly two factors. 9 has three: 1, 3 and 9.'],
  ['Why is 2 the only even prime number?','Every other even number divides by 2',['2 is the smallest number','Even numbers are never prime'],'Any even number bigger than 2 has 2 as a factor, as well as 1 and itself, so it is not prime.'],
  ['Why is 91 not a prime number?','91 = 7 × 13',['It is odd','It is bigger than 90'],'91 ÷ 7 = 13 exactly, so 91 has the factors 1, 7, 13 and 91. A prime has only two.']])});

/* ---------- Prime factors (Year 5) ---------- */
const KPF='L:f-wm:Prime factors';
const tree=n=>{const out=[];while(n>1){const p=sf(n)||n;if(n/p>1)out.push({n,p,q:n/p});n/=p}return out};
fix(KPF,{
 lesson:ex=>{ex=freshEx(KPF,ex);const out=[
  b('A product of primes shows a number as prime numbers multiplied together. Make a factor tree: split the number into two factors, and keep splitting until every branch ends in a prime.'),
  b('66 = 2 × 33. 33 is not prime: 33 = 3 × 11. Now 2, 3 and 11 are all prime, so 66 = 2 × 3 × 11.',V.steps(['66 = 2 × 33','33 = 3 × 11','66 = 2 × 3 × 11'])),
  b('1 is not prime, so 1 × 66 does not count. And 2 × 33 is not finished, because 33 is not prime.')];
  if(ex)out.push(tapOn(ex,'Your turn! Split, and keep splitting until every factor is prime. Which is the answer?'));return out},
 walk:it=>{const n=N(it.big)[0];const t=tree(n);const f=t[0];
  return[b(`Split ${n} into two factors, starting with the smallest prime that divides it: ${n} = ${f.p} × ${f.q}.`,V.steps([`${n} = ${f.p} × ${f.q}`])),
   b(`Is ${f.q} prime? No, so ${f.p} × ${f.q} is not finished. Split ${f.q} again, and keep going until every branch is prime. (1 is not prime, so 1 × ${n} never counts.)`),
   rv(`${t.slice(1).map(s=>`${s.n} = ${s.p} × ${s.q}`).join('. ')}. Every factor at the end is prime. So ${n} = ${A(it)}.`,V.steps(t.map(s=>`${s.n} = ${s.p} × ${s.q}`).concat(`${n} = ${A(it)}`)))]},
 cue:it=>`Start with the smallest prime that divides ${N(it.big)[0]}. Keep splitting until every branch is prime.`,
 why:mcs([
  ['Why is 3 × 21 not 63 as a product of primes?','21 is not prime: 21 = 3 × 7',['3 is not prime','63 is odd'],'Every factor must be prime. 21 splits again into 3 × 7, so 63 = 3 × 3 × 7.'],
  ['Why is 1 × 30 never a product of primes?','1 is not a prime number',['30 is too big','You must always start with 2'],'A prime has exactly two factors. 1 has only one, so it is not prime. 30 = 2 × 3 × 5.'],
  ['You can start 12 as 2 × 6 or as 3 × 4. Do you end with the same primes?','Yes: 2 × 2 × 3 both ways',['No: they are different','Only if you start with 2'],'2 × 6 = 2 × 2 × 3, and 3 × 4 = 3 × 2 × 2. A number has only one set of prime factors.']])});

/* ---------- Square and cube numbers (Year 5) ---------- */
const KSQ='L:f-wm:Square and cube numbers';
const sqBetween=w=>{const s=Math.floor(Math.sqrt(w));return `${w} is between ${s} × ${s} = ${s*s} and ${s+1} × ${s+1} = ${(s+1)*(s+1)}`};
fix(KSQ,{
 lesson:ex=>{ex=freshEx(KSQ,ex,e=>/^(4²|2³)$/.test(strip(e.big))||T.choices(e).some(c=>['16','20','25'].includes(c)));const out=[
  b('Squared means a number times itself. 4² means 4 squared: 4 × 4 = 16. Not 4 × 2!',V.arr(4,4,{s:20}),{say:'Squared means a number times itself. 4 squared is 4 times 4, which is 16. Not 4 times 2!'}),
  b('Cubed means three of the number multiplied together. 2³ means 2 cubed: 2 × 2 × 2 = 8. Not 2 × 3!',undefined,{say:'Cubed means three of the number multiplied together. 2 cubed is 2 times 2 times 2, which is 8. Not 2 times 3!'}),
  b('A square number is what you get when you multiply a whole number by itself: 1, 4, 9, 16, 25, 36 and so on. To test a number, try 1 × 1, 2 × 2, 3 × 3 and so on, until you reach it or go past it. 20 is not square: 4 × 4 = 16 and 5 × 5 = 25.')];
  if(ex)out.push(tapOn(ex,'Your turn! Which is the answer?'));return out},
 walk:it=>{const big=strip(it.big);const n=N(big)[0];
  if(/²/.test(big))return[b(`${n}² means ${n} squared: ${n} × ${n}${n>2?`, not ${n} × 2`:''}.`,n<=8?V.arr(n,n,{s:20}):'',{say:`${n} squared means ${n} times ${n}${n>2?`, not ${n} times 2`:''}.`}),
   b(n>10?`Split it: ${n} × 10 = ${n*10} and ${n} × ${n-10} = ${n*(n-10)}. Add them.`:`It is a square: ${n} rows of ${n}. Use your ${n} times table.`),
   rv(`${n} × ${n} = ${n*n}. So ${n}² = ${A(it)}.`)];
  if(/³/.test(big))return[b(`${n}³ means ${n} cubed: ${n} × ${n} × ${n}${n!==3?`, not ${n} × 3`:''}.`,undefined,{say:`${n} cubed means ${n} times ${n} times ${n}${n!==3?`, not ${n} times 3`:''}.`}),
   b(`First ${n} × ${n} = ${n*n}. Then multiply that by ${n} again: ${n*n} × ${n}.`),
   rv(`${n*n} × ${n} = ${n**3}. So ${n}³ = ${A(it)}.`)];
  const a=+A(it),r=Math.sqrt(a);const wr=T.choices(it).map(Number).filter(x=>x!==a);
  return[b('A square number is what you get when you multiply a whole number by itself. Test each choice.'),
   b('For each choice, multiply small whole numbers by themselves, one after another, until you reach the choice or go past it. If you land on it exactly, it is a square number.'),
   rv(`${a} = ${r} × ${r}, so ${A(it)} is a square number. ${wr.map(sqBetween).join('. ')}, so ${wr.length>1?'they are':'it is'} not square.`)]},
 cue:it=>{const big=strip(it.big);const n=N(big)[0];if(/²/.test(big))return `${n}² means ${n} × ${n}${n>2?`, not ${n} × 2`:''}.`;if(/³/.test(big))return `${n}³ means ${n} × ${n} × ${n}${n!==3?`, not ${n} × 3`:''}.`;
  return safe(it,'Is it a whole number times itself? Try 2 × 2, 3 × 3, 4 × 4 and so on.','Is it a whole number times itself? Multiply small numbers by themselves until you reach it.')},
 why:mcs([
  ['What does 5² mean?','5 × 5',['5 × 2','5 + 5'],'Squared means a number times itself: 5 × 5 = 25.'],
  ['What does 2³ mean?','2 × 2 × 2',['2 × 3','3 × 3'],'Cubed means three of the number multiplied together: 2 × 2 × 2 = 8.'],
  ['Is 1 a square number?','Yes: 1 × 1 = 1',['No: it is too small','No: square numbers start at 4'],'A square number is a whole number times itself, and 1 × 1 = 1.'],
  ['Why is 12 not a square number?','3 × 3 = 9 and 4 × 4 = 16, so no whole number times itself makes 12',['12 is even','12 = 2 × 6'],'12 sits between the square numbers 9 and 16. Even numbers can be square: 4 × 4 = 16.']])});

/* ---------- Long multiplication (Year 5) ---------- */
const KLM='L:f-wm:Long multiplication';
function longPic(a,m,rows){const r1=a*(m%10),r2=a*(m-m%10),tot=a*m;const n=String(tot).length+1;const P=(x,v=true)=>String(v?x:'').padStart(n,' ').split('');
 const td=v=>`<td>${v===' '?'':v}</td>`;const row=(arr,cl='')=>`<tr class="${cl}">${arr.map(td).join('')}</tr>`;const op=s=>{const x=P(s);x[0]='×';return x};
 return `<table class="tv-col">${row(P(a))}${row(op(m))}${row(P(r1,rows>=1),'ln')}${row(P(r2,rows>=2))}${row(P(tot,rows>=3),'ln')}</table>`}
const lmLines=(a,m)=>{const o=m%10,t=m-o,r1=a*o,r2=a*t;return[
 `Split ${m} into tens and ones: ${t} and ${o}. One row for each.`,
 o?`Row 1: ${a} × ${o}, ones first, carrying as in short multiplication. ${a} × ${o} = ${fmt(r1)}.`:`Row 1: there are no ones in ${m}, so ${a} × 0 = 0.`,
 `Row 2: ${a} × ${t}. We are multiplying by tens, so put a 0 in the ones first. Then ${a} × ${t/10} = ${fmt(a*t/10)}. So the row is ${fmt(r2)}.`,
 `Now add the two rows with column adding: ${fmt(r1)} + ${fmt(r2)}.`]};
const lmWalk=it=>{const [a,m]=N(it.big);const L=lmLines(a,m),r1=a*(m%10),r2=a*(m-m%10);
 return[b(L[0],longPic(a,m,0)),b(L[1],longPic(a,m,1)),b(`${L[2]} Forgetting that 0 is the usual slip: it makes the row 10 times too small.`,longPic(a,m,2)),b(L[3],longPic(a,m,2)),
  rv(`${fmt(r1)} + ${fmt(r2)} = ${fmt(r1+r2)}. So ${a} × ${m} = ${fmt(a*m)}.`,longPic(a,m,3))]};
fix(KLM,{
 lesson:ex=>{ex=freshEx(KLM,ex,e=>strip(e.big)==='124 × 23');const out=[
  b('Long multiplication: multiply by the ones, then by the tens (put a 0 in the ones first). Then add the two rows.'),
  b('124 × 23: row 1 is 124 × 3 = 372. Row 2 is 124 × 20: put a 0, then 124 × 2 = 248, so 2,480. Add: 372 + 2,480 = 2,852.',longPic(124,23,3))];
  if(ex){out.push(...lmWalk(ex).filter(x=>!x.reveal));out.push(tapOn(ex,'Now add the two rows yourself. Which is the answer?'))}return out},
 walk:lmWalk,
 cue:it=>{const [a,m]=N(it.big);const o=m%10,t=m-o;return o?`Two rows: ${a} × ${o}, then ${a} × ${t} (put a 0 first). Then add the rows.`:`${m} is ${t/10} tens: put a 0 in the ones, then multiply ${a} by ${t/10}.`},
 why:[...mcs([
  ['In 124 × 23, why does the second row start with a 0?','We are multiplying by 20, not 2',['To make the rows the same length','Because 124 ends in 4'],'124 × 20 is 124 × 2 × 10. The 0 in the ones makes the row 10 times bigger: 2,480, not 248.'],
  ['What are the two rows in 124 × 23?','124 × 3 and 124 × 20',['124 × 2 and 124 × 3','124 × 23 and 124 × 10'],'23 is 20 + 3, so we multiply by the 3 ones, then by the 2 tens, and add: 372 + 2,480 = 2,852.'],
  ['What is the last step of long multiplication?','Add the two rows',['Multiply the two rows','Take the smaller row away'],'The rows are 124 × 3 and 124 × 20. Together they make 124 × 23, so we add them.']]),
  mist(KLM,ex=>{const [a,m]=N(ex.big);const r=a*m;return [...lmLines(a,m).slice(1),`${fmt(a*(m%10))} + ${fmt(a*(m-m%10))} = ${fmt(r)}. So ${a} × ${m} = ${fmt(r)}.`]})]});

/* ---------- Short division with remainders (Year 5) ---------- */
const KSD='L:f-wm:Short division with remainders';
function busPic(n,d,upTo){const D=String(n).split('').map(Number);let rem=0;const q=[],car=[];
 D.forEach((x,i)=>{const cur=rem*10+x;q.push(Math.floor(cur/d));rem=cur%d;car.push(i<D.length-1?rem:0)});
 let lead=true;const qs=q.map((v,i)=>{if(i>=upTo)return '';if(lead&&v===0&&i<D.length-1)return '';lead=false;return String(v)});
 const cell='width:46px;height:50px;text-align:center';
 return `<table class="tv-col" style="border-collapse:collapse"><tr><td></td>${qs.map(v=>`<td style="${cell}">${v}</td>`).join('')}</tr><tr><td style="${cell};border-right:4px solid currentColor">${d}</td>${D.map((x,i)=>`<td style="${cell};border-top:4px solid currentColor;white-space:nowrap">${i>0&&i<=upTo&&car[i-1]?`<sup style="font-size:20px;color:#ff8fc0">${car[i-1]}</sup>`:''}${x}</td>`).join('')}</tr></table>`}
function busLines(n,d){const D=String(n).split('').map(Number);let rem=0,q='';const out=[];
 D.forEach((x,i)=>{const cur=rem*10+x,qq=Math.floor(cur/d);rem=cur%d;q+=String(qq);const last=i===D.length-1;const p=PV[D.length-1-i];
  const lead=i&&cur!==x?`${Cap(p)}: with the carried ${Math.floor(cur/10)} it makes ${cur}. `:`${Cap(p)}: `;
  const cy=rem?` and carry ${rem}`:', with nothing to carry';
  out.push(qq===0&&!last?`${lead}${d} into ${cur} will not go. Write 0${i===0?' (or leave it blank)':''}${cy}.`:last?`${lead}${d} into ${cur} goes ${qq} time${qq===1?'':'s'}, which is ${qq*d}, remainder ${rem}.`:`${lead}${d} into ${cur} goes ${qq} time${qq===1?'':'s'} (${qq*d}). Write ${qq}${cy}.`)});
 return{lines:out,q:+q,r:rem}}
const sdWalk=it=>{const [n,d]=N(it.big);const B=busLines(n,d);const out=[b(`Put ${n} inside the bus stop and ${d} outside. Divide each digit, starting from the left. Carry each remainder to the next digit: forgetting to carry is the usual slip.`,busPic(n,d,0))];
 B.lines.slice(0,-1).forEach((t,i)=>out.push(b(t,busPic(n,d,i+1))));out.push(rv(`${B.lines[B.lines.length-1]} So ${n} ÷ ${d} = ${B.q} r ${B.r}.`,busPic(n,d,9)));return out};
fix(KSD,{
 lesson:ex=>{ex=freshEx(KSD,ex);const out=[
  b('Short division: divide each digit from the left. Carry any remainder to the next digit. What is left at the end is the remainder, and it is always smaller than the number you divide by.'),
  b('97 ÷ 4: 4 into 9 goes 2 times (8), 1 left: write 2 and carry 1. With the carried 1, the 7 makes 17. 4 into 17 goes 4 times (16), remainder 1. So 24 r 1.',busPic(97,4,2))];
  if(ex){out.push(...sdWalk(ex).filter(x=>!x.reveal));out.push(tapOn(ex,'Now do the last digit yourself. Which is the answer?'))}return out},
 walk:sdWalk,
 cue:it=>{const [n,d]=N(it.big);return `Start on the left: how many ${d}s in ${String(n)[0]}? Carry any remainder to the next digit.`},
 why:[...mcs([
  ['In short division, what do we do with a remainder before the last digit?','Carry it to the next digit',['Throw it away','Add it to the answer'],'The remainder is worth 10 times as much in the next column, so it joins the next digit.'],
  ['How can you check 97 ÷ 4 = 24 r 1?','Multiply back and add the remainder: 24 × 4 + 1 = 97',['Add 97 and 4','Divide 24 by 4'],'24 × 4 = 96, and 96 + 1 = 97, so the answer is right.'],
  ['In 97 ÷ 4 = 24 r 1, why can the remainder not be 5?','A remainder must be smaller than 4',['5 is an odd number','A remainder is always 1'],'If 5 were left over, another 4 would fit in, and the answer would be 25 r 1.'],
  ['In 97 ÷ 4, we carry 1 after 4 into 9. What does that 1 stand for?','1 ten left over, which makes 17 with the 7',['1 one left over','A mistake'],'4 into 9 tens goes 2 tens, with 1 ten left. 1 ten and 7 ones make 17.']]),
  mist(KSD,ex=>{const [n,d]=N(ex.big);const B=busLines(n,d);return [...B.lines,`So ${n} ÷ ${d} = ${B.q} r ${B.r}.`]})]});

/* ---------- Times and divide by 10, 100 and 1000 (Year 5) ---------- */
const KTD='L:f-wm:Times and divide by 10, 100 and 1000';
const fc=x=>(+(+x).toFixed(4)).toLocaleString('en-GB',{maximumFractionDigits:4});
const PL=['','one place','two places','three places'];
const tdP=it=>{const [n,k]=N(it.big);const mul=/×/.test(it.big),z=String(k).length-1;const st=[n];for(let i=0;i<z;i++)st.push(+(mul?st[i]*10:st[i]/10).toFixed(6));return{n,k,mul,z,st}};
fix(KTD,{
 lesson:ex=>{ex=freshEx(KTD,ex,e=>/^(3\.7 × 100|4,500 ÷ 1,000)$/.test(strip(e.big)));const out=[
  b('Multiplying by 10 moves every digit one place to the left. Dividing by 10 moves every digit one place to the right. For 100 it is two places, and for 1,000 it is three places. The digits stay the same: only their places change.'),
  b('3.7 × 100: two places left, one place at a time. 3.7 → 37 → 370. The 0 holds the ones place.',V.chips(['3.7','37','370'])),
  b('4,500 ÷ 1,000: three places right. 4,500 → 450 → 45 → 4.5.',V.chips(['4,500','450','45','4.5']))];
  if(ex)out.push(tapOn(ex,'Your turn! Which way, and how many places? Which is the answer?'));return out},
 walk:it=>{const {n,k,mul,z,st}=tdP(it);
  return[b(`${mul?'Multiplying':'Dividing'} by ${fmt(k)} moves every digit ${PL[z]} to the ${mul?'left':'right'}. Moving the wrong way, or the wrong number of places, is the usual slip.`),
   b(z>1?`One place at a time: ${st.slice(0,-1).map(fc).join(' → ')} → ?`:`Start with ${fc(n)}. Every digit moves one place to the ${mul?'left: ones become tens, and tenths become ones':'right: tens become ones, and ones become tenths'}.`,V.chips(st.slice(0,-1).map(fc).concat('?')),z>1?{say:`One place at a time: ${st.slice(0,-1).map(fc).join(', then ')}, and one more place.`}:{}),
   rv(`${st.map(fc).join(' → ')}. So ${fc(n)} ${mul?'×':'÷'} ${fmt(k)} = ${A(it)}.`,V.chips(st.map(fc)))]},
 cue:it=>{const {k,mul,z}=tdP(it);return safe(it,`${mul?'Multiplying':'Dividing'} by ${fmt(k)} moves every digit ${PL[z]} to the ${mul?'left':'right'}.`,`${mul?'Multiplying':'Dividing'} moves every digit ${PL[z]} to the ${mul?'left':'right'}.`)},
 why:mcs([
  ['What happens to the digits when you multiply by 100?','Every digit moves two places to the left',['Every digit moves two places to the right','The digits stay where they are'],'Each place is worth 10 times the place on its right, so multiplying by 100 moves every digit two places left.'],
  ['What is 45 ÷ 10?','4.5',['450','0.45'],'Dividing by 10 moves every digit one place to the right: 4 tens become 4 ones, and 5 ones become 5 tenths.'],
  ['Why is 3.7 × 10 equal to 37, not 3.70?','Every digit moves one place to the left',['You just add a 0 to the end','Nothing changes when you multiply by 10'],'3 ones become 3 tens, and 7 tenths become 7 ones: 37. 3.70 is still 3.7.'],
  ['In 37 × 10 = 370, what does the 0 do?','It holds the ones place, so the 3 and 7 stay in their new places',['Nothing: you can leave it out','It makes the number smaller'],'Without the 0, 370 would read 37. The 0 is a place holder.']])});

/* ---------- Long division (Year 6) ---------- */
const KLD='L:f-wm:Long division';
function ldSteps(n,d){const D=String(n).split('').map(Number),L=D.length;let i=0,cur=D[0];while(cur<d&&i<L-1){i++;cur=cur*10+D[i]}const s=[];
 for(;;){const q=Math.floor(cur/d),p=q*d,r=cur-p;s.push({i,cur,q,p,r});if(i>=L-1)break;i++;cur=r*10+D[i]}return s}
function ldPic(n,d,upTo){const D=String(n).split(''),L=D.length,S=ldSteps(n,d);const rows=[];const blank=()=>Array(L).fill('');
 const put=(row,v,end)=>{const s=String(v);for(let k=0;k<s.length;k++){const c=end-(s.length-1-k);if(c>=0)row[c]=s[k]}};
 const qr=blank();S.slice(0,upTo).forEach(s=>qr[s.i]=String(s.q));
 S.slice(0,upTo).forEach((s,k)=>{const pr=blank();put(pr,s.p,s.i);rows.push({r:pr,ln:1});const rr=blank();const nx=S[k+1];if(nx&&k<upTo-1)put(rr,nx.cur,nx.i);else put(rr,s.r,s.i);rows.push({r:rr})});
 const c='width:40px;height:44px;text-align:center';const td=(v,st='')=>`<td style="${c};${st}">${v}</td>`;
 return `<table class="tv-col" style="border-collapse:collapse;font-size:34px"><tr>${td('')}${qr.map(v=>td(v)).join('')}</tr><tr>${td(d,'border-right:4px solid currentColor;white-space:nowrap')}${D.map(v=>td(v,'border-top:4px solid currentColor')).join('')}</tr>${rows.map(x=>`<tr>${td(x.ln?'−':'')}${x.r.map(v=>td(v,x.ln&&v!==''?'border-bottom:3px solid currentColor':'')).join('')}</tr>`).join('')}</table>`}
const ldLines=(n,d)=>ldSteps(n,d).map((s,k)=>`${k===0?`${d} into ${s.cur}.`:`Bring down the next digit to make ${s.cur}.`} It goes ${s.q} time${s.q===1?'':'s'}. ${s.q} × ${d} = ${s.p}. ${s.cur} − ${s.p} = ${s.r}.`);
const ldWalk=it=>{const [n,d]=N(it.big);const S=ldSteps(n,d),L=ldLines(n,d);const q=+S.map(s=>s.q).join(''),r=S[S.length-1].r;
 const out=[b(`List the multiples of ${d} first, to help. Then divide, multiply, take away, bring down, and repeat. If ${d} will not go, write 0 in the answer: missing out that 0 is the usual slip.`,V.chips([1,2,3,4,5,6,7,8,9].map(k=>`${k} × ${d} = ${k*d}`)))];
 L.slice(0,-1).forEach((t,k)=>out.push(b(t,ldPic(n,d,k+1))));out.push(rv(`${L[L.length-1]} So ${fmt(n)} ÷ ${d} = ${q}${r?` r ${r}`:''}.`,ldPic(n,d,9)));return out};
fix(KLD,{
 lesson:ex=>{ex=freshEx(KLD,ex,e=>strip(e.big)==='432 ÷ 18');const out=[
  b('Long division: divide, multiply, take away, bring down. Then repeat. Listing the multiples of the number you divide by first helps.'),
  b('432 ÷ 18: 18 into 4 will not go, so use 43. 18 into 43 goes 2 times (36), 7 left. Bring down the 2 to make 72. 18 into 72 goes 4 times (72), nothing left. So 24.',ldPic(432,18,2))];
  if(ex){out.push(...ldWalk(ex).filter(x=>!x.reveal));out.push(tapOn(ex,'Now do the last step yourself. Which is the answer?'))}return out},
 walk:ldWalk,
 cue:it=>{const [n,d]=N(it.big);return `List the multiples of ${d}. Then divide, multiply, take away, bring down.`},
 why:[...mcs([
  ['In long division, what comes after taking away?','Bring down the next digit',['Start again from the top','Multiply the answer by 10'],'Divide, multiply, take away, bring down: then repeat until there are no digits left.'],
  ['Why list the multiples of 18 before dividing by 18?','So you can see how many 18s fit each time',['Because 18 is even','To make the answer bigger'],'With 18, 36, 54, 72 and so on in front of you, 18 into 72 is easy to read: 4 times.'],
  ['How can you check 432 ÷ 18 = 24?','Multiply back: 24 × 18 = 432',['Add 432 and 18','Divide 24 by 18'],'Multiplying undoes dividing. 24 × 18 = 432, so the answer is right.'],
  ['In 1,818 ÷ 18, 18 into 1 will not go. What do we write in the answer?','0, then bring down the next digit',['Nothing: skip it','1'],'18 into 18 goes 1. Then 18 into 1 goes 0 times, so write 0. Bring down the 8 to make 18: 1 more. So 1,818 ÷ 18 = 101.']]),
  mist(KLD,ex=>{const [n,d]=N(ex.big);const S=ldSteps(n,d);return [...ldLines(n,d),`So ${fmt(n)} ÷ ${d} = ${+S.map(s=>s.q).join('')}.`]})]});

/* ---------- Remainders in context (Year 6) ---------- */
const KRM='L:f-wm:Remainders in context';
const rmP=it=>{const s=strip(it.line);const [n,per]=N(it.big);return{n,per,q:Math.floor(n/per),r:n%per,t:/minibus/.test(s)?'bus':/whole pieces/.test(s)?'rib':'sw'}};
fix(KRM,{
 lesson:ex=>{ex=freshEx(KRM,ex);const out=[
  b('Divide, then think about the story. If everyone needs a place, round up. If only whole pieces count, round down. If the question asks what is left over, the answer is the remainder.'),
  b('30 children, and each minibus holds 8. 30 ÷ 8 = 3 r 6. The 6 children left over still need seats, so round up: 4 minibuses.',V.chips(['30 ÷ 8 = 3 r 6','→ 4 minibuses'])),
  b('A 50 cm ribbon is cut into 15 cm pieces. 50 ÷ 15 = 3 r 5. 5 cm is too short for another piece, so round down: 3 whole pieces.'),
  b('23 sweets are shared equally between 5 bags. 23 ÷ 5 = 4 r 3. Each bag gets 4, and the question asks what is left over: 3.')];
  if(ex)out.push(tapOn(ex,'Your turn! Divide, then think about the story. Which is the answer?'));return out},
 walk:it=>{const {n,per,q,r,t}=rmP(it);const list=upto(q+1,per);
  const first=b(`How many ${per}s fit into ${n}? Count in ${per}s: ${list.join(', ')}. ${list[q]} is more than ${n}, so stop at ${list[q-1]}.`);
  if(t==='bus')return[first,b('So the full minibuses leave some children over. How many children have no seat yet? They still need one, so should you round up or down?'),
   rv(`${n} ÷ ${per} = ${q} r ${r}. The ${r} children left over still need seats, so we need one more minibus: ${q} + 1 = ${A(it)}. Rounding down is the usual slip: it would leave ${r} children behind.`)];
  if(t==='rib')return[first,b(`What is left of the roll after the last whole piece? Can it make another ${per} cm piece?`),
   rv(`${n} ÷ ${per} = ${q} r ${r}. The ${r} cm left over is shorter than ${per} cm, so it is not a whole piece. Round down: ${A(it)} whole pieces. Rounding up is the usual slip.`)];
  return[first,b(`The question asks how many are left over. Take the sweets in the bags away from ${n}: ${n} − ${list[q-1]}.`),
   rv(`${n} − ${list[q-1]} = ${r}, so ${n} ÷ ${per} = ${q} r ${r}. The remainder is what is left over: ${A(it)}. The ${q} is how many go in each bag, not the answer.`)]},
 cue:it=>{const t=rmP(it).t;return t==='bus'?'Divide, then think: do the children left over still need a seat?':t==='rib'?'Divide, then think: is the bit left over long enough for another whole piece?':'Divide. The question asks what is left over: that is the remainder.'},
 why:mcs([
  ['Each minibus holds 9. There are 20 children. Why do we need 3 minibuses, not 2?','2 minibuses leave 2 children with no seat',['Because 20 ÷ 9 is exactly 3','We always round down'],'20 ÷ 9 = 2 r 2: the 2 extra children need a third minibus.'],
  ['A 50 cm ribbon is cut into 8 cm pieces. Why is the answer 6, not 7?','The 2 cm left is not a whole piece',['Because 50 ÷ 8 = 7','We always round up'],'50 ÷ 8 = 6 r 2. A 2 cm scrap is not an 8 cm piece.'],
  ['23 sweets are shared equally between 5 bags. Which number tells you how many are left over?','3, the remainder',['4, how many in each bag','5, the number of bags'],'23 ÷ 5 = 4 r 3: each bag gets 4, and 3 are left over.']])});

/* ---------- Order of operations (Year 6) ---------- */
const KOO='L:f-wm:Order of operations';
const ooP=it=>{const e=strip(it.big);let m;if(m=e.match(/^\((\d+) \+ (\d+)\) × (\d+)$/))return{t:'br',e,x:+m[1],y:+m[2],z:+m[3]};if(m=e.match(/^(\d+) \+ (\d+) × (\d+)$/))return{t:'mul',e,x:+m[1],y:+m[2],z:+m[3]};const [x,y,z]=N(e);return{t:'div',e,x,y,z}};
const ooLines=it=>{const {t,x,y,z}=ooP(it);if(t==='br')return[`Brackets first: ${x} + ${y} = ${x+y}.`,`Then multiply: ${x+y} × ${z} = ${(x+y)*z}.`];
 if(t==='mul')return[`No brackets, so times comes before add: ${y} × ${z} = ${y*z}.`,`Then add: ${x} + ${y*z} = ${x+y*z}.`];return[`Divide comes before add: ${x} ÷ ${y} = ${x/y}.`,`Then add: ${x/y} + ${z} = ${x/y+z}.`]};
fix(KOO,{
 lesson:ex=>{ex=freshEx(KOO,ex);const out=[
  b('Brackets first. Then times and divide. Then add and take away. Times and divide come before add and take away, even when they come later in the line.'),
  b('10 + 2 × 5: no brackets, so times first. 2 × 5 = 10, then 10 + 10 = 20. Working left to right would give 12 × 5 = 60, which is wrong.',V.steps(['2 × 5 = 10','10 + 10 = 20'])),
  b('(1 + 5) × 3: brackets first. 1 + 5 = 6, then 6 × 3 = 18.',V.steps(['1 + 5 = 6','6 × 3 = 18']),{say:'Bracket 1 plus 5, close bracket, times 3: brackets first. 1 plus 5 equals 6, then 6 times 3 equals 18.'}),
  b('20 ÷ 10 + 3: divide first. 20 ÷ 10 = 2, then 2 + 3 = 5.',V.steps(['20 ÷ 10 = 2','2 + 3 = 5']))];
  if(ex)out.push(tapOn(ex,'Your turn! Which part comes first? Which is the answer?'));return out},
 walk:it=>{const {t,e,x,y,z}=ooP(it);
  if(t==='br')return[b(`Brackets first: ${x} + ${y} = ${x+y}.`),b(`Then multiply: ${x+y} × ${z}. Doing ${y} × ${z} first is the usual slip: the brackets say add first.`),rv(`${x+y} × ${z} = ${(x+y)*z}. So ${e} = ${A(it)}.`,undefined,{say:`${x+y} times ${z} equals ${(x+y)*z}. So the answer is ${A(it)}.`})];
  if(t==='mul')return[b(`No brackets, so times comes before add: ${y} × ${z} = ${y*z}.`),b(`Then add: ${x} + ${y*z}. Working left to right, ${x} + ${y} first, is the usual slip.`),rv(`${x} + ${y*z} = ${x+y*z}. So ${e} = ${A(it)}.`)];
  return[b(`Divide comes before add: ${x} ÷ ${y} = ${x/y}.`),b(`Then add: ${x/y} + ${z}. Adding ${y} + ${z} first is the usual slip.`),rv(`${x/y} + ${z} = ${x/y+z}. So ${e} = ${A(it)}.`)]},
 cue:it=>{const {t,x,y,z}=ooP(it);return t==='br'?safe(it,`Brackets first: work out ${x} + ${y}, then multiply.`,'Brackets first, then multiply.'):t==='mul'?safe(it,`No brackets, so times before add: work out ${y} × ${z} first.`,'No brackets, so do the times before the add.'):safe(it,`Divide before add: work out ${x} ÷ ${y} first.`,'Divide before add: do the divide first, then the add.')},
 why:[...mcs([
  ['What do we do first in 2 + 3 × 4?','3 × 4, because times comes before add',['2 + 3, because it is first','Whichever is easier'],'Times and divide come before add and take away: 3 × 4 = 12, then 2 + 12 = 14.'],
  ['What do we do first in (2 + 3) × 4?','The brackets: 2 + 3',['3 × 4','Whichever is easier'],'Brackets always come first: 2 + 3 = 5, then 5 × 4 = 20.'],
  ['What do we do first in 12 ÷ 3 + 1?','12 ÷ 3, because divide comes before add',['3 + 1, because add is easier','Whichever is on the right'],'Divide comes before add: 12 ÷ 3 = 4, then 4 + 1 = 5.'],
  ['Why is 2 + 3 × 4 not 20?','Times comes first, so it is 2 + 12 = 14',['Because 20 is too big','Because you must add first'],'Working left to right gives 5 × 4 = 20, but the times must be done first: 3 × 4 = 12, then 2 + 12 = 14.']]),
  mist(KOO,ex=>[...ooLines(ex),`So ${strip(ex.big)} = ${A(ex)}.`])]});

/* ---------- Common multiples (Year 6) ---------- */
const KCM='L:f-wm:Common multiples';
fix(KCM,{
 lesson:ex=>{ex=freshEx(KCM,ex);const [p,q]=ex?N(ex.big):[0,0];const [x,y]=(p===4&&q===6)||(p===6&&q===4)?[6,8]:[4,6];const L=x*y/gcd(x,y);
  const lx=upto(L/x+2,x),ly=upto(L/y+2,y),both=lx.filter(v=>ly.includes(v));const out=[
  b('A common multiple is in both times tables. The lowest common multiple is the first number that is in both lists.'),
  b(`${x} and ${y}. Count in ${x}s: ${lx.join(', ')}. Count in ${y}s: ${ly.join(', ')}. ${both.join(' and ')} ${both.length>1?'are':'is'} in both lists. The first is ${L}, so the lowest common multiple is ${L}.`,V.chips([`${x}s: ${lx.join(', ')}`,`${y}s: ${ly.join(', ')}`]))];
  if(ex)out.push(tapOn(ex,'Your turn! Count in both numbers. Which is the answer?'));return out},
 walk:it=>{const [x,y]=N(it.big);const L=+A(it);const lx=upto(L/x,x),ly=upto(L/y,y);const below=k=>upto(L/k-1,k);const cnt=k=>{const l=below(k);return l.length?`Count in ${k}s: ${l.join(', ')}, and keep going.`:`Count in ${k}s, starting at ${k}, and keep going.`};
  return[b(cnt(x)),
   b(`${cnt(y)} Keep both lists going until the same number turns up in both.`),
   rv(`${x}s: ${lx.join(', ')}. ${y}s: ${ly.join(', ')}. ${L} is the first number in both lists, so the lowest common multiple is ${A(it)}.${x*y!==L?` ${x} × ${y} = ${x*y} is a common multiple too, but not the lowest.`:''}`)]},
 cue:it=>{const [x,y]=N(it.big);return safe(it,`Count in ${x}s and in ${y}s. Find the first number in both lists.`,'Count in each number. Find the first number that is in both lists.')},
 why:mcs([
  ['What is a common multiple of 4 and 6?','A number in both the 4 times table and the 6 times table',['A number that divides 4 and 6','4 + 6'],'12 is a common multiple: 3 × 4 = 12 and 2 × 6 = 12. So is 24.'],
  ['Why is 12 the lowest common multiple of 4 and 6, not 24?','12 is the first number in both lists',['24 = 4 × 6','12 is even'],'4, 8, 12 and 6, 12: 12 comes first. 24 is a common multiple too, but not the lowest.'],
  ['Do you always get the lowest common multiple by multiplying the two numbers?','No: 4 × 6 = 24, but the lowest is 12',['Yes, always','Yes, if both numbers are even'],'Multiplying gives a common multiple, but there may be a lower one. Count in each number to check.']])});

/* ---------- Estimate first (Year 6) ---------- */
const KEF='L:f-wm:Estimate first';
const efP=it=>{const [a,c]=N(it.big);const ra=Math.round(a/100)*100,rc=Math.round(c/10)*10;const fz=n=>{const s=String(n);return[+s[0],s.length-1]};const [da,za]=fz(ra),[dc,zc]=fz(rc);return{a,c,ra,rc,da,za,dc,zc,e:ra*rc}};
fix(KEF,{
 lesson:ex=>{ex=freshEx(KEF,ex,e=>/^298 × 41/.test(strip(e.big)));const out=[
  b('To estimate, round each number so it has just one digit that is not zero: 298 becomes 300, and 41 becomes 40. Then multiply the front digits, and put back all the zeros.'),
  b('298 × 41 ≈ 300 × 40. 3 × 4 = 12. 300 has two zeros and 40 has one, so put back three zeros: 12,000.',V.steps(['300 × 40','3 × 4 = 12','12 and three zeros: 12,000'])),
  b('Count the zeros carefully: one too few or one too many makes the estimate 10 times too small or 10 times too big.')];
  if(ex)out.push(tapOn(ex,'Your turn! Round, multiply the front digits, put back the zeros. Which is the answer?'));return out},
 walk:it=>{const {a,c,ra,rc,da,za,dc,zc,e}=efP(it);
  return[b(`Round each number so it has just one digit that is not zero: ${a} is about ${fmt(ra)}, and ${c} is about ${rc}.`),
   b(`Multiply the front digits: ${da} × ${dc}. Then put back all the zeros you took off: ${za} from ${fmt(ra)} and ${zc} from ${rc}, so ${za+zc} zeros. One zero too many or too few is the usual slip.`),
   rv(`${da} × ${dc} = ${da*dc}. Put back ${za+zc} zeros: ${fmt(e)}. So ${a} × ${c} is about ${A(it)}.`)]},
 cue:'Round each number to one digit that is not zero. Multiply the front digits, then put back all the zeros.',
 why:mcs([
  ['Why do we estimate before working out 298 × 41?','So we can tell if the real answer is sensible',['Because the estimate is the exact answer','To make the sum harder'],'300 × 40 = 12,000. If you worked out 1,218, the estimate shows something went wrong.'],
  ['982 × 61 is about...','1,000 × 60 = 60,000',['900 × 60 = 54,000','982 × 60 = 600'],'982 rounds to 1,000 and 61 rounds to 60. 1 × 6 = 6, then four zeros: 60,000.'],
  ['To estimate 403 × 52, what do you multiply first?','4 × 5, then put back three zeros',['403 × 5','4 + 5'],'403 is about 400 and 52 is about 50. 4 × 5 = 20, then three zeros: 20,000.']])});

/* ======================= Pattern Tower (f-ra) ======================= */

/* ---------- Percentages of amounts (Year 6) ---------- */
const KPC='L:f-ra:Percentages of amounts';
const pctBuild=(p,n)=>{const t=n/10,ten=`Find 10% first: ${n} ÷ 10 = ${t}.`;switch(p){
 case 10:return['10% means 10 out of every hundred: one tenth.',`To find a tenth, divide ${n} by 10.`,`${n} ÷ 10 = ${t}.`];
 case 5:return[ten,'5% is half of 10%, so halve it.',`Half of ${t} is ${t/2}.`];
 case 15:return[ten,`5% is half of that, ${t/2}. 15% is 10% + 5%, so add them.`,`${t} + ${t/2} = ${t*1.5}.`];
 case 25:return['25% is a quarter: 25 out of every hundred is 1 out of every 4.',`To find a quarter, divide ${n} by 4.`,`${n} ÷ 4 = ${n/4}.`];
 case 50:return['50% is a half: 50 out of every hundred is 1 out of every 2.',`To find a half, divide ${n} by 2.`,`${n} ÷ 2 = ${n/2}.`];
 case 75:return['75% is three quarters: 50% + 25%, a half and a quarter.',`Half of ${n} is ${n/2}. A quarter of ${n} is ${n/4}. Add them.`,`${n/2} + ${n/4} = ${n*3/4}.`];
 default:return[ten,`${p}% is ${p/10} lots of 10%, so multiply: ${p/10} × ${t}.`,`${p/10} × ${t} = ${t*p/10}.`]}};
const pcCue=p=>({10:['10% is a tenth: divide by 10.','Ten percent is a tenth: divide by ten.'],5:['Find 10% first, then halve it.','Find ten percent first, then halve it.'],15:['Find 10% and 5%, then add them.','Find ten percent and five percent, then add them.'],
 25:['25% is a quarter: divide by 4.','Twenty-five percent is a quarter: divide by four.'],50:['50% is a half: divide by 2.','Fifty percent is a half: divide by two.'],75:['75% is a half plus a quarter.','Seventy-five percent is a half plus a quarter.']}[p]||[`Find 10% first, then take ${p/10} lots of it.`,'Find ten percent first, then take that many lots of it.']);
fix(KPC,{
 lesson:ex=>{ex=freshEx(KPC,ex);const out=[
  b('Percent means out of 100. 50% is a half, so divide by 2. 25% is a quarter, so divide by 4. 75% is three quarters: a half and a quarter.'),
  b('10% is a tenth, so divide by 10. Build other percentages from 10%: 5% is half of 10%, 20% is 2 lots of 10%, 30% is 3 lots, and 15% is 10% + 5%.'),
  b('30% of 90: 10% is 90 ÷ 10 = 9, so 30% is 3 × 9 = 27.',V.bar([{v:1,label:'10% = 9'},{v:1,label:'10% = 9'},{v:1,label:'10% = 9'},{v:7,label:'70%'}],'90')),
  b('25% of 36: a quarter of 36 is 36 ÷ 4 = 9.')];
  if(ex)out.push(tapOn(ex,'Your turn! Which is the answer?'));return out},
 walk:it=>{const [p,n]=N(it.big);const f=pctBuild(p,n);return[b(f[0]),b(f[1]),rv(`${f[2]} So ${p}% of ${n} = ${A(it)}. Taking ${p} away from ${n} is the usual slip: percent means out of every 100.`)]},
 cue:it=>{const [p]=N(it.big);return safe(it,...pcCue(p))},
 why:mcs([
  ['How do you find 10% of an amount?','Divide it by 10',['Divide it by 100','Take away 10'],'10% means 10 out of 100, which is one tenth.'],
  ['How can you find 5% of an amount?','Halve 10%',['Divide by 5','Double 10%'],'5 is half of 10, so 5% is half of 10%.'],
  ['What is 25% the same as?','A quarter',['A half','A tenth'],'25 out of 100 is 1 out of 4: a quarter. So 25% of 80 is 80 ÷ 4 = 20.'],
  ['Why is 50% of 60 the same as half of 60?','50 out of 100 is a half',['Because 50 is less than 60','It is not: 50% of 60 is 10'],'50% means 50 out of every 100, and 50 is half of 100. Half of 60 is 30.']])});

/* ---------- Ratio (Year 6) ---------- */
const KRA='L:f-ra:Ratio';
const raP=it=>{const s=strip(it.line);const nn=N(it.big);if(/share/i.test(s)){const [tot,a,c]=nn;return{share:true,tot,a,c,k:tot/(a+c)}}const [a,c]=nn;const red=N(s)[2];return{share:false,a,c,red,k:red/a}};
fix(KRA,{
 lesson:ex=>{ex=freshEx(KRA,ex);const out=[
  b('A ratio compares amounts. 3 : 2 means for every 3 of one, there are 2 of the other. Each group is 3 + 2 = 5 parts.'),
  b('Sam and Mia share 27 sweets in the ratio 2 : 7. That is 2 + 7 = 9 parts. One part is 27 ÷ 9 = 3. Sam gets 2 parts: 2 × 3 = 6. Mia gets 7 parts: 7 × 3 = 21.',V.bar([{v:2,label:'Sam 2 parts'},{v:7,label:'Mia 7 parts'}],'27')),
  b('For every 2 red beads there are 7 blue beads. There are 8 red beads. 8 ÷ 2 = 4, so there are 4 groups. Each group has 7 blue: 4 × 7 = 28 blue beads.')];
  if(ex)out.push(tapOn(ex,'Your turn! Find one part, or count the groups. Which is the answer?'));return out},
 walk:it=>{const P=raP(it);
  if(P.share){const {tot,a,c,k}=P;return[b(`${a} : ${c} means ${a} + ${c} = ${a+c} equal parts altogether.`,V.bar([{v:a,label:`Sam ${pl(a,'part')}`},{v:c,label:`Mia ${pl(c,'part')}`}],String(tot))),
   b(`One part is ${tot} ÷ ${a+c}. ${a===1?'Sam gets 1 part, so his share is one part.':`Sam gets ${a} parts, so multiply one part by ${a}.`} Careful: Sam's share goes with the first number, ${a}, not ${c}.`),
   rv(`${tot} ÷ ${a+c} = ${k}, so one part is ${k}. Sam gets ${a} × ${k} = ${A(it)}.`)]}
  const {a,c,red,k}=P;return[b(`${a} : ${c} means for every ${a} red ${a===1?'bead':'beads'} there ${c===1?'is':'are'} ${c} blue.`),
   b(`How many groups of ${a} red make ${red}? Work out ${red} ÷ ${a}. ${c===1?'Each group comes with 1 blue bead, so there is one blue bead for each group.':`Each group comes with ${c} blue, so then multiply by ${c}.`}`),
   rv(`${red} ÷ ${a} = ${k} groups. ${k} × ${c} = ${A(it)} blue beads.`)]},
 cue:it=>{const P=raP(it);return P.share?safe(it,`Add the parts: ${P.a} + ${P.c}. Find one part, then Sam's ${pl(P.a,'part')}.`,'Add the parts of the ratio. Find one part, then Sam\'s share.'):safe(it,`How many groups of ${P.a} red make ${P.red}? Each group has ${P.c} blue.`,'Count how many groups of red there are. Each group has the same number of blue.')},
 why:mcs([
  ['In the ratio 2 : 3, how many parts are there altogether?','5',['3','6'],'Add the parts of a ratio: 2 + 3 = 5.'],
  ['Red to blue is 1 : 4. What does that mean?','For every 1 red there are 4 blue',['There are exactly 4 red','There are 5 blue'],'A ratio compares: each 1 red goes with 4 blue.'],
  ['Sam and Mia share sweets in the ratio 3 : 1. Who gets more?','Sam: he gets 3 parts for every 1 part Mia gets',['Mia','They get the same'],'For every 3 sweets Sam gets, Mia gets 1, so Sam gets 3 times as many.'],
  ['Share 20 in the ratio 3 : 2. What is one part?','4',['10','5'],'3 + 2 = 5 parts, and 20 ÷ 5 = 4. It is not 20 ÷ 2: there are 5 parts, not 2.']])});

/* ---------- Scale factors (Year 6) ---------- */
const KSF='L:f-ra:Scale factors';
const sfP=it=>{const s=strip(it.line);const q=N(s);return /map/.test(s)?{map:true,k:q[1],w:q[2]}:{map:false,w:q[0],h:q[1],k:q[2]}};
fix(KSF,{
 lesson:ex=>{ex=freshEx(KSF,ex);const out=[
  b('Scale factor 3 means every length is multiplied by 3. A 10 cm side becomes 10 × 3 = 30 cm.',V.bar([{v:1,label:'10 cm'},{v:1,label:'10 cm'},{v:1,label:'10 cm'}],'30 cm')),
  b('A map scale like 1 : 600,000 means 1 cm on the map is 600,000 cm in real life. 100,000 cm make 1 km, so 600,000 cm is 6 km: 1 cm stands for 6 km.',V.big('1 : 600,000')),
  b('So 4 cm on that map is 4 lots of 6 km: 4 × 6 = 24 km in real life. Multiply, do not add.')];
  if(ex)out.push(tapOn(ex,'Your turn! Multiply by the scale. Which is the answer?'));return out},
 walk:it=>{const P=sfP(it);
  if(P.map){const {k,w}=P;return[b(`The scale 1 : ${fmt(k*100000)} means 1 cm on the map is ${fmt(k*100000)} cm in real life. 100,000 cm make 1 km, so 1 cm stands for ${k} km.`),
   b(`${w} cm on the map is ${w} lots of ${k} km: ${w} × ${k}. Adding ${w} + ${k} is the usual slip.`),
   rv(`${w} × ${k} = ${w*k}. The towns are ${A(it)} apart.`)]}
  const {w,k}=P;return[b(`Scale factor ${k} means every length becomes ${k} times as long.`),
   b(`The question asks about the ${w} cm side, so multiply it by ${k}: ${w} × ${k}. Adding ${k} is the usual slip.`),
   rv(`${w} × ${k} = ${w*k}. The side is now ${A(it)} long.`)]},
 cue:it=>{const P=sfP(it);return P.map?`1 cm on the map stands for ${P.k} km. Multiply the map distance by ${P.k}.`:`Scale factor ${P.k}: multiply the length of the side by ${P.k}.`},
 why:mcs([
  ['A shape is enlarged by scale factor 2. What happens to every side?','It doubles',['It gets 2 cm longer','It halves'],'Scale factor 2 multiplies every length by 2.'],
  ['On a map, 1 cm stands for 5 km. Why is 3 cm not 8 km?','3 cm is 3 lots of 5 km, so multiply: 15 km',['Because maps are not exact','Because you take away'],'Each 1 cm is 5 km, so 3 cm is 5 + 5 + 5 = 3 × 5 = 15 km.'],
  ['What does a map scale of 1 : 100,000 mean?','1 cm on the map is 100,000 cm, which is 1 km',['1 km on the map is 100,000 km','The map is 100,000 cm wide'],'100 cm make 1 m, and 1,000 m make 1 km, so 100,000 cm = 1 km.']])});

/* ---------- Unequal sharing problems (Year 6) ---------- */
const KUS='L:f-ra:Unequal sharing problems';
const usP=it=>{const [tot,m]=N(strip(it.line));return{tot,m,k:tot/(m+1)}};
fix(KUS,{
 lesson:ex=>{ex=freshEx(KUS,ex);const out=[
  b('Draw a bar for each person. If Amy has 3 times as many as Ben, Ben has 1 part and Amy has 3 parts: 4 equal parts altogether.'),
  b('Ben and Amy have 28 marbles. Amy has 6 times as many as Ben. Ben has 1 part, Amy has 6: 7 parts. 28 ÷ 7 = 4, so Ben has 4 and Amy has 6 × 4 = 24. Check: 4 + 24 = 28.',V.bar([{v:1,label:'Ben 4'},{v:6,label:'Amy 24'}],'28'))];
  if(ex)out.push(tapOn(ex,'Your turn! Count the parts, then share.'));return out},
 walk:it=>{const {tot,m,k}=usP(it);
  const P=k===m+1?`1 + ${m}`:String(m+1);
  return[b(`Ben has 1 part. Amy has ${m} times as many, so she has ${m} parts. Altogether that is ${k===m+1?`1 + ${m} equal parts`:`1 + ${m} = ${m+1} equal parts`}.`,V.bar([{v:1,label:'Ben'},{v:m,label:'Amy'}],String(tot))),
   b(`The ${tot} stickers fill all the parts equally. Ben's share is one part: ${tot} ÷ ${k===m+1?`(${P})`:P}. Halving ${tot} is the usual slip: they do not have the same.`),
   rv(`${tot} ÷ ${m+1} = ${k}. Ben has 1 part, so Ben has ${A(it)}. Amy has ${m} × ${k} = ${m*k}, and ${k} + ${m*k} = ${tot}.`)]},
 cue:it=>{const {tot,m}=usP(it);return safe(it,`Draw a bar: 1 part for Ben, ${m} parts for Amy. Share ${tot} between all the parts.`,'Draw a bar: 1 part for Ben, and a part for each time Amy has as many. Share the total between all the parts.')},
 why:mcs([
  ['Amy has 2 times as many as Ben. How many equal parts altogether?','3',['2','4'],'Ben has 1 part and Amy has 2: 1 + 2 = 3 parts.'],
  ['Ben and Amy have 20 stickers. Amy has 3 times as many as Ben. Why is Ben\'s share not 10?','They do not share equally: there are 4 parts, not 2',['Because 10 is too many for anyone','Because Amy has 10'],'Ben has 1 part and Amy has 3: 4 parts. 20 ÷ 4 = 5, so Ben has 5 and Amy has 15.'],
  ['Amy has 4 times as many as Ben, and Ben has 6. How many do they have altogether?','30',['24','10'],'Amy has 4 × 6 = 24. Together 6 + 24 = 30: 5 parts of 6.']])});


Object.assign(LANS,{[KSM]:[138,1012],[KSC]:[8,6],[KCB]:[47412,46366],[KMA]:[48300,71117,42400],[KMS]:[65],[KFM]:[7,39],[KCF]:[4,3],[KSQ]:[16,8],[KLM]:[2852],[KSD]:['24 r 1'],
 [KTD]:[370,4.5],[KLD]:[24],[KRM]:[4,3],[KOO]:[20,18,5],[KCM]:[12,24],[KEF]:[12000],[KPC]:[27,9],[KRA]:[6,21,28],[KSF]:['30 cm','24 km'],[KUS]:[4]});
/* every understanding question in this packet: the symbols are shown, and said as words */
for(const k of KEYS){const sp=T.U[k];sp.why=sp.why.map(g=>()=>{const q=g();if(!q||!q.say)return q;return Object.assign(q,{big:q.big||q.say,say:SP(q.say)})})}
})();
