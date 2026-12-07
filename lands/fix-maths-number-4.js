/* audit 7 Dec 2026: fixes for the units in packet maths-number-4 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Rainbow Fair fractions and decimals (f-fr, Years 3 to 6) and Find the coin (f-mo, Year 1).
   Every lesson: the method, a worked example on other numbers, then her own tap. Every walk-through: about THIS question, the first-miss
   part stops one step short, the reveal gives the answer and the reason. Every unit has a cue (the hint strip) that never holds the answer. */
(function(){const T=TEACH;
const V=T.v,A=T.A,N=T.nums,strip=T.strip;
const gcd=(a,c)=>c?gcd(c,a%c):Math.abs(a);const lcm=(a,c)=>a*c/gcd(a,c);
const PLN={2:'halves',3:'thirds',4:'quarters',5:'fifths',6:'sixths',7:'sevenths',8:'eighths',9:'ninths',10:'tenths',11:'elevenths',12:'twelfths',14:'fourteenths',15:'fifteenths',16:'sixteenths',18:'eighteenths',20:'twentieths',24:'twenty-fourths',25:'twenty-fifths',30:'thirtieths',40:'fortieths',50:'fiftieths',100:'hundredths',1000:'thousandths'};
const pln=d=>PLN[d]||d+'ths';const sng=d=>d===2?'half':pln(d).replace(/s$/,'');const pw=(n,d)=>`${n} ${n===1?sng(d):pln(d)}`;
const frs=(n,d)=>{const g=gcd(n,d);return d/g===1?String(n/g):`${n/g}/${d/g}`};
const fracs=s=>[...String(s).replace(/<[^>]+>/g,' ').matchAll(/(\d+)\s*\/\s*(\d+)/g)].map(m=>[+m[1],+m[2]]);
const pl=(n,one,many)=>`${n} ${n===1?one:(many||one+'s')}`;
/* speech: fractions as "3 over 4" (as the questions say them), mixed numbers as "1 and 3 over 10", symbols as words */
const SP=s=>strip(s).replace(/(\d+) (\d+)\/(\d+)/g,'$1 and $2 over $3').replace(/\?\/(\d+)/g,'how many over $1').replace(/(\d+)\/(\d+)/g,'$1 over $2')
 .replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − /g,' take away ').replace(/ = /g,' equals ').replace(/ → /g,' becomes ');
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
/* her own turn at the end of a lesson: the fresh example's question with its real choices, and no steps shown */
const tapOn=(ex,ask,o={})=>{const ch=(ex.ch||[]).slice(0,4);const j=ch.findIndex(c=>String(c.v)===String(ex.ans));
 return{text:ask,say:SP(ask)+' '+strip(ex.line||''),html:`<div class="tv-big">${o.bigHtml||ex.big||''}</div>`,tap:{opts:ch.map(c=>o.pic?c.h:T.esc(strip(c.s||c.h))),ans:j,no:'Not that one. Use the steps from the example.'}}};
const freshEx=(key,ex)=>{if(ex&&!ex.__why&&ex.ch)return ex;const g=T.genFor(key);for(let i=0;i<20;i++){let e=null;try{e=g&&g()}catch(x){}if(e&&!e.__why&&e.ch)return e}return null};
const LES=(key,intro,ask)=>ex=>{ex=freshEx(key,ex);const out=intro(ex,ex?strip(ex.big)+' '+strip(ex.line):'');if(ex)out.push(tapOn(ex,ask||'Your turn! Use the same steps. Which is the answer?'));return out};
/* choose a worked example that is not her question */
const other=(q,list,sig)=>list.find(x=>!q.includes(sig(x)))||list[list.length-1];
/* the compare walks have only one line with numbers, so their spot-the-mistake would fall back to a reason-free "Ben says" item: left out there */
/* understanding questions: shown as written, spoken with fractions and symbols as words */
const MCS=list=>list.map(x=>()=>Object.assign(T.mc(...x)(),{big:x[0],say:SP(x[0])}));
const WHYS=(key,list,o={})=>[...MCS(list),...(o.noMistake?[]:[T.mistake(key)])];
const fix=(name,spec)=>T.fix('L:f-fr:'+name,spec);

/* ================= Equivalent fractions (Year 3) ================= */
{const K='L:f-fr:Equivalent fractions';
 const P=it=>{const nn=N(strip(it.big));const n=nn[0],d=nn[1];const D=nn[2]||+String(it.ans).split('/')[1];return{n,d,D,k:D/d,ask:!nn[2]}};
 fix('Equivalent fractions',{
 lesson:LES(K,()=>[
  b('Equal fractions cover the same amount. If you cut every part into smaller equal pieces, the amount that is coloured does not change.'),
  b('1/3: 1 out of 3 equal parts is coloured.',V.frac(1,3)),
  b('Cut every part into 3. Now there are 3 × 3 = 9 parts. The coloured part is cut into 3 as well: 1 × 3 = 3 coloured parts.',V.frac(3,9)),
  b('So 1/3 = 3/9: one third is the same as three ninths. Cut every part, then count the coloured pieces.')]),
 walk:it=>{const {n,d,D,k,ask}=P(it);return[
  b(`${n}/${d}: ${n} out of ${d} equal parts ${n===1?'is':'are'} coloured.`,V.frac(n,d)),
  b(`To make ${pln(D)}, cut every part into the same number of equal pieces, so that there are ${D} parts in all. How many pieces must each part be cut into? Every coloured part is cut the same way: count the coloured pieces. Careful: cut and count, do not just add.`),
  rv(`Cut every part into ${k}: ${d} × ${k} = ${D} parts. The coloured parts: ${n} × ${k} = ${n*k}. So ${n}/${d} = ${n*k}/${D}.${ask?` That is ${A(it)}.`:''}`,V.frac(n*k,D))]},
 cue:it=>{const {d,D}=P(it);return `How many ${pln(D)} fit in one ${sng(d)}? Cut every coloured part into that many and count them.`},
 why:WHYS(K,[['Why is two quarters the same as one half?','They cover the same amount of the whole',['Because 2 + 2 = 4','They are not the same'],'Cut each half into 2 equal pieces: one half becomes two quarters. The amount coloured has not changed.'],
  ['One third of a bar is coloured. You cut every part into 2. How much is coloured now?','Two sixths, the same amount',['Three thirds','Less than before'],'Every part, coloured or not, is cut into 2. So the bar has 6 parts and 2 are coloured: two sixths, the same amount as one third.'],
  ['Which fraction is the same as one half?','Five tenths',['One tenth','Two tenths'],'Cut each half into 5 equal pieces: now there are 10 pieces and 5 of them are coloured. Five tenths.']])});}

/* ================= Fraction families (Year 4) ================= */
{const K='L:f-fr:Fraction families';
 const P=it=>{const [[n,d]]=fracs(it.big);const D=N(it.big).pop();return{n,d,D,k:D/d}};
 fix('Fraction families',{
 lesson:LES(K,()=>[
  b('The top number of a fraction is the numerator. The bottom number is the denominator: how many equal parts the whole is cut into.'),
  b('To find an equal fraction, multiply the numerator AND the denominator by the same number. The parts get smaller, but there are more of them, so the amount stays the same.'),
  b('2/7 = ?/21. What do you multiply 7 by to get 21? 7 × 3 = 21.',V.frac(2,7)),
  b('Do the same to the top: 2 × 3 = 6. So 2/7 = 6/21.',V.frac(6,21))]),
 walk:it=>{const {n,d,D,k}=P(it);return[
  b(`${n}/${d} = ?/${D}. What do you multiply the bottom number, ${d}, by to get ${D}? Count up in ${d}s to ${D} if it helps.`),
  b(`Now multiply the top number, ${n}, by that same number. Careful: multiply, do not add.`),
  rv(`${d} × ${k} = ${D}, so ${n} × ${k} = ${n*k}. So ${n}/${d} = ${n*k}/${D}.`)]},
 cue:it=>{const {d,D}=P(it);return `What do you multiply ${d} by to get ${D}? Multiply the top by the same number.`},
 why:WHYS(K,[['Why is one third the same as four twelfths?','The top and the bottom were both multiplied by 4',['Because 1 + 3 = 4','Because 12 is bigger than 3'],'Multiplying the top and the bottom by 4 cuts every third into 4 smaller parts. There are more parts, but the amount is the same.'],
  ['To make 2/5 into tenths, what do you do to the top?','Multiply it by 2, the same as the bottom',['Add 5 to it','Leave it the same'],'5 × 2 = 10, so the top must be multiplied by 2 too: 2 × 2 = 4. 2/5 = 4/10.'],
  ['In the fraction 3/8, what is the denominator?','8, the bottom number',['3, the top number','11, the two numbers added'],'The denominator is the bottom number. It says how many equal parts the whole is cut into: 8.']])});}

/* ================= Count in hundredths (Year 4) ================= */
{const K='L:f-fr:Count in hundredths';
 const P=it=>{const s=N(it.big);const L=s[s.length-1];const Ls=L.toFixed(2);return{s,L,Ls,h:+Ls.slice(-1)}};
 fix('Count in hundredths',{
 lesson:LES(K,()=>[
  b('A hundredth is 0.01. When you count in hundredths, each number is 0.01 more than the one before, so the hundredths digit goes up by 1.'),
  b('2.24, 2.25, 2.26: each jump is one hundredth.',V.chips(['2.24','2.25','2.26'])),
  b('When the hundredths digit is 9, one more hundredth makes 10 hundredths. 10 hundredths make 1 tenth, so the hundredths digit goes back to 0 and the tenths digit goes up 1.'),
  b('1.38, 1.39, then 1.40: 9 hundredths and 1 more is 10 hundredths, which is 1 more tenth.',V.chips(['1.38','1.39','1.40']))]),
 walk:it=>{const {s,Ls,h}=P(it);const a=A(it);return[
  b('Careful: a hundredth is much smaller than a tenth. Each jump is one hundredth, so the next number is 0.01 more than the last one.',V.chips(s.map(x=>x.toFixed(2)))),
  b(`Look at the hundredths digit of ${Ls}, the last digit, and add 1 to it. If it is 9, it becomes 10 hundredths, which is 1 more tenth: the hundredths digit goes back to 0 and the tenths digit goes up 1.`),
  rv(`${Ls} + 0.01 = ${a}.${h===9?' 10 hundredths make 1 tenth.':''} So ${a} comes next.`,V.chips([...s.map(x=>x.toFixed(2)),a]))]},
 cue:it=>{const {Ls,h}=P(it);return h===9?`The hundredths digit of ${Ls} is 9. Remember: 10 hundredths make 1 tenth.`:`Add one hundredth, 0.01, to ${Ls}: the hundredths digit goes up 1.`},
 why:WHYS(K,[['Why does 0.10 come after 0.09?','9 hundredths and 1 more make 10 hundredths, which is 1 tenth',['Because you add a 0 to the end','Because 0.09 and 0.10 are the same'],'10 hundredths make 1 tenth, so the hundredths digit goes back to 0 and the tenths digit goes up to 1: 0.10.'],
  ['What is one hundredth as a decimal?','0.01',['0.1','1.00'],'One hundredth is 1 out of 100 equal parts. Hundredths are the second place after the point: 0.01.'],
  ['What comes after 0.39 when you count in hundredths?','0.40',['0.310','0.49'],'0.39 + 0.01: 9 hundredths and 1 more make 10 hundredths, which is 1 more tenth. 3 tenths become 4 tenths: 0.40.']])});}

/* ================= Non-unit fractions of amounts (Year 4) ================= */
{const K='L:f-fr:Non-unit fractions of amounts';
 const P=it=>{const [[n,d]]=fracs(it.big);const T0=N(it.big).pop();return{n,d,T0,u:T0/d}};
 fix('Non-unit fractions of amounts',{
 lesson:LES(K,()=>[
  b('To find 3/4 of an amount, find ONE quarter first: divide by the bottom number, 4. Then multiply by the top number, 3, because you want 3 of those quarters.'),
  b('2/7 of 21: share 21 into 7 equal parts. One seventh is 21 ÷ 7 = 3.',V.bar(Array.from({length:7},()=>({v:1,label:3})),21)),
  b('We want 2 sevenths, so take 2 of those parts: 3 × 2 = 6. So 2/7 of 21 is 6.')]),
 walk:it=>{const {n,d,T0,u}=P(it);return[
  b(`The bottom number is ${d}: share ${T0} into ${d} equal parts. One ${sng(d)} is ${T0} ÷ ${d}.`,V.bar(Array.from({length:d},()=>({v:1,label:'?'})),T0)),
  b(`The top number is ${n}: you want ${n} of those parts. Careful: one part is not the answer. Multiply one part by ${n}.`),
  rv(`${T0} ÷ ${d} = ${u}, and ${u} × ${n} = ${n*u}. So ${n}/${d} of ${T0} is ${n*u}.`,V.bar(Array.from({length:d},()=>({v:1,label:u})),T0))]},
 cue:it=>{const {d,T0}=P(it);return `Divide ${T0} by the bottom number to find one ${sng(d)}. Then multiply by the top number.`},
 why:WHYS(K,[['To find 3/4 of 20, why do you divide by 4 first?','Dividing by 4 finds one quarter',['Because 4 is the biggest number','Because you always divide by 4'],'The bottom number says how many equal parts. 20 ÷ 4 = 5 is one quarter. Then 3 quarters is 5 × 3 = 15.'],
  ['One fifth of 30 is 6. How do you find 2/5 of 30?','6 × 2 = 12',['6 + 2 = 8','30 ÷ 2 = 15'],'2/5 means 2 of the fifths. Each fifth is 6, so 2 of them is 6 × 2 = 12.'],
  ['Which is more: 1/4 of 20 or 3/4 of 20?','3/4 of 20',['1/4 of 20','They are the same'],'1/4 of 20 is 5. 3/4 of 20 is 3 lots of 5, which is 15.']])});}

/* ================= Add and take away fractions (Year 4) ================= */
{const K='L:f-fr:Add and take away fractions';
 const P=it=>{const [[a,d],[c]]=fracs(it.big);const plus=/\+/.test(strip(it.big));return{a,d,c,plus,r:plus?a+c:a-c,op:plus?'+':'−',vb:plus?'add':'take away'}};
 fix('Add and take away fractions',{
 lesson:LES(K,()=>[
  b('When the bottom numbers are the same, the parts are the same size. So just count the parts: add or take away the top numbers. The bottom number stays the same.'),
  b('3/11 + 5/11: 3 elevenths and 5 more elevenths. 3 + 5 = 8, so 8/11. The parts are still elevenths.',V.frac(8,11)),
  b('9/11 − 4/11: 9 elevenths, take away 4 elevenths. 9 − 4 = 5, so 5/11.',V.frac(5,11)),
  b('Never add the bottom numbers: 3/11 + 5/11 is not 8/22. The size of the parts does not change.')]),
 walk:it=>{const {a,d,c,r,op,vb}=P(it);return[
  b(`Both bottom numbers are ${d}, so the parts are all ${pln(d)}. The bottom number stays ${d}. Do not ${vb} the bottoms.`,V.frac(a,d)),
  b(`Now ${vb} just the top numbers: ${a} ${op} ${c}.`),
  rv(`${a} ${op} ${c} = ${r}, so the answer is ${r}/${d}.`,V.frac(r,d))]},
 cue:it=>{const {d,plus}=P(it);return `The parts are all ${pln(d)}, so keep the bottom number. ${plus?'Add':'Take away'} just the tops.`},
 why:WHYS(K,[['When you add 1/5 + 2/5, why does the 5 stay the same?','The parts stay the same size: they are still fifths',['Because 5 is odd','You add the bottoms too'],'The bottom number tells you the size of the parts. Adding more fifths does not change their size: 1 fifth and 2 fifths is 3 fifths.'],
  ['Ben says 2/7 + 3/7 = 5/14. What went wrong?','He added the bottoms. The parts are still sevenths, so it is 5/7.',['Nothing, he is right','He should have taken away'],'2 sevenths and 3 sevenths make 5 sevenths. The parts are the same size, so the bottom stays 7.'],
  ['What is 6/8 − 2/8?','4/8',['4/0','4/16'],'6 eighths take away 2 eighths leaves 4 eighths. Only the tops change.']])});}

/* ================= Tenths and hundredths as decimals (Year 4) ================= */
{const K='L:f-fr:Tenths and hundredths as decimals';
 const P=it=>{const [[n,d]]=fracs(it.big);return{n,d}};
 fix('Tenths and hundredths as decimals',{
 lesson:LES(K,(ex,q)=>{const t0=other(q,[7,4],x=>x+'/10');const h0=other(q,[47,38],x=>x+'/100');return[
  b('The first place after the decimal point is tenths. The second place is hundredths.',V.table([['ones','.','tenths','hundredths'],['0','.','4','7']],{head:true})),
  b(`${t0}/10 is ${t0} tenths. Tenths go in the first place after the point, and there are no whole ones, so write 0 before the point: 0.${t0}.`),
  b('9/100 is 9 hundredths. Hundredths go in the second place, so the tenths place gets a 0: 0.09.'),
  b(`${h0}/100 is ${h0} hundredths: that is ${Math.floor(h0/10)} tenths and ${h0%10} hundredths, 0.${h0}. And 30/100 is 0.30, which is the same as 0.3.`),
  b('If the bottom is not 10 or 100, make it 100. 1/5: 5 × 20 = 100, so 1 × 20 = 20. 1/5 = 20/100 = 0.20, the same as 0.2.')]}),
 walk:it=>{const {n,d}=P(it);const a=A(it);
  if(d===10)return[b(`${n}/10 means ${pw(n,10)}.`),b('Tenths go in the FIRST place after the point. There are no whole ones, so write 0 before the point. Careful: the second place is for hundredths.'),rv(`${pw(n,10)} is ${a}.`)];
  if(d===100){const t=Math.floor(n/10),h=n%10;return[b(`${n}/100 means ${n} hundredths.`),b('Hundredths need two places after the point: the last digit goes in the hundredths place, the second place. There are no whole ones, so write 0 before the point.'),
   rv(`${n} hundredths is ${pw(t,10)} and ${pw(h,100)}: ${(n/100).toFixed(2)}${(n/100).toFixed(2)!==a?`, which is the same as ${a}`:''}.`)]}
  const k=100/d;return[b(`The bottom is ${d}. Make it 100: what do you multiply ${d} by to get 100?`),b('Multiply the top by the same number. Then write those hundredths after the point.'),
   rv(`${d} × ${k} = 100, and ${n} × ${k} = ${n*k}. So ${n}/${d} = ${n*k}/100 = ${(n*k/100).toFixed(2)}${(n*k/100).toFixed(2)!==a?`, which is the same as ${a}`:''}.`)]},
 cue:it=>{const {d}=P(it);return d===10?'Tenths go in the first place after the point.':d===100?'Hundredths fill two places after the point.':`Make the bottom 100: what do you multiply ${d} by? Do the same to the top.`},
 why:WHYS(K,[['Why is 0.7 the same as 7/10?','The first place after the point is tenths, so 0.7 is 7 tenths',['Because 7 + 10 = 17','Because 0.7 is 7 hundredths'],'In 0.7 the 7 is in the first place after the point, the tenths place. So 0.7 means 7 tenths, 7/10.'],
  ['Is 0.07 the same as 7/10?','No: 0.07 is 7 hundredths',['Yes, both have a 7','Yes, the 0 does not matter'],'In 0.07 the 7 is in the second place, the hundredths place. 7/10 is 0.7.'],
  ['Why is 1/4 the same as 0.25?','1/4 = 25/100, and 25 hundredths is 0.25',['Because 1 and 4 make 1.4','Because a quarter is 0.4'],'Make the bottom 100: 4 × 25 = 100, so 1 × 25 = 25. 25/100 is 25 hundredths: 0.25.']])});}

/* ================= Divide by 10 and 100 (Year 4) ================= */
{const K='L:f-fr:Divide by 10 and 100';
 const pvt=x=>{const s=String(+(+x).toFixed(2));const [ip,fp='']=s.split('.');return V.table([['tens','ones','.','tenths','hundredths'],[ip.length>1?ip[ip.length-2]:'',ip[ip.length-1],'.',fp[0]||'',fp[1]||'']],{head:true})};
 const PN=['hundredths','tenths','ones','tens'];const one=p=>p.replace(/s$/,'');
 const moves=(x,k)=>String(x).split('').reverse().map((dg,i)=>[+dg,i]).filter(([dg])=>dg).reverse().map(([dg,i])=>`${dg} ${dg===1?one(PN[i+2]):PN[i+2]} become${dg===1?'s':''} ${dg} ${dg===1?one(PN[i+2-k]):PN[i+2-k]}`).join('. ')+'.';
 const P=it=>{const [x,m]=N(it.big);return{x,m,k:m===10?1:2}};
 fix('Divide by 10 and 100',{
 lesson:LES(K,(ex,q)=>{const w=other(q,[35,48],x=>x+' ÷');const s0=other(q,[6,8],x=>x+' ÷');const t=Math.floor(w/10),o=w%10;return[
  b('Dividing by 10 moves every digit 1 place to the RIGHT. Dividing by 100 moves every digit 2 places to the right. A 0 fills any empty place up to the point.'),
  b(`${w} ÷ 10: ${t} tens become ${t} ones, and ${o} ones become ${o} tenths. ${w} ÷ 10 = ${w/10}.`,pvt(w)+pvt(w/10)),
  b(`${w} ÷ 100: ${t} tens become ${t} tenths, and ${o} ones become ${o} hundredths. The ones place is empty, so write 0 before the point: ${(w/100).toFixed(2)}.`,pvt(w/100)),
  b(`${s0} ÷ 100: ${s0} ones become ${s0} hundredths. The ones and tenths places are empty, so write 0 in each: 0.0${s0}.`,pvt(s0/100))]}),
 walk:it=>{const {x,m,k}=P(it);return[
  b(`Dividing by ${m}: every digit of ${x} moves ${k===1?'one place':'two places'} to the right. Careful: dividing makes the number smaller, so the digits move right, not left.`,pvt(x)),
  b('Work out where each digit lands. If the ones place is empty, write 0 before the point. If a place between the point and a digit is empty, fill it with 0.'),
  rv(`${moves(x,k)} ${x} ÷ ${m} = ${A(it)}.`,pvt(+A(it)))]},
 cue:it=>{const {m,k}=P(it);return `Dividing by ${m} moves every digit ${k===1?'one place':'two places'} to the right. Fill empty places up to the point with 0.`},
 why:WHYS(K,[['Why does 35 ÷ 10 = 3.5?','Each digit moves 1 place right: 3 tens become 3 ones, 5 ones become 5 tenths',['You take the 5 off the end','You put the point anywhere'],'Dividing by 10 makes every digit worth 10 times less, so each digit moves one place to the right.'],
  ['What is 4 ÷ 100?','0.04',['0.4','400'],'4 ones move 2 places right and become 4 hundredths. The ones and tenths places are empty, so they get a 0: 0.04.'],
  ['Dividing by 100 moves each digit how many places?','2 places to the right',['1 place to the right','2 places to the left'],'100 is 10 × 10, so dividing by 100 is like dividing by 10 twice: 2 places to the right.']])});}

/* ================= Round decimals to a whole number (Year 4) ================= */
{const K='L:f-fr:Round decimals to a whole number';
 const P=it=>{const xs=strip(it.big).match(/\d+\.\d/)[0];const [ip,fp]=xs.split('.');return{xs,lo:+ip,t:+fp}};
 fix('Round decimals to a whole number',{
 lesson:LES(K,(ex,q)=>{const w=other(q,[12,17],x=>x+'.');const c=other(q,[19,29],x=>x+'.6');return[
  b('To round to the nearest whole number, look at the tenths digit, the first digit after the point. 5 or more: round up to the next whole number. Less than 5: round down, and the whole number stays.'),
  b(`${w}.3 is between ${w} and ${w+1}. The tenths digit is 3, less than 5, so it is nearer ${w}: round down to ${w}.`,V.nl(w,w+1,[],{marks:[w+.3],step:.1})),
  b(`${w}.7: the tenths digit is 7, which is 5 or more, so it is nearer ${w+1}: round up to ${w+1}.`,V.nl(w,w+1,[],{marks:[w+.7],step:.1})),
  b(`${w}.5 is exactly halfway. The rule is that 5 rounds up, so ${w}.5 rounds to ${w+1}.`),
  b(`Rounding up can change the tens: ${c}.6 rounds up to ${c+1}, because one more than ${c} is ${c+1}.`)]}),
 walk:it=>{const {xs,lo,t}=P(it);return[
  b(`${xs} is between two whole numbers: its whole number part, and one more than that.`),
  b('Look at the tenths digit, just after the point. If it is 5 or more, round up. If it is less than 5, round down. Careful: look at the tenths digit, not the ones.'),
  rv(`${xs} is between ${lo} and ${lo+1}. The tenths digit is ${t}, ${t>=5?'5 or more, so round up':'less than 5, so round down'}. ${xs} rounds to ${A(it)}.`,V.nl(lo,lo+1,[],{marks:[+xs],step:.1}))]},
 cue:'Look at the tenths digit. 5 or more rounds up; less than 5 rounds down.',
 why:WHYS(K,[['Why does 68.4 round to 68?','68.4 is nearer to 68 than to 69',['Because you always round down','Because 4 is an even number'],'The tenths digit is 4, less than 5, so 68.4 is less than halfway to 69. It is nearer 68.'],
  ['What does 6.5 round to, to the nearest whole number?','7',['6','6.5'],'6.5 is exactly halfway between 6 and 7. The rule is that 5 rounds up, so it rounds to 7.'],
  ['Which digit tells you how to round to the nearest whole number?','The tenths digit',['The tens digit','The ones digit'],'The tenths digit, just after the point, shows whether the number is past halfway to the next whole number.']])});}

/* ================= Compare decimals (Year 4) and Thousandths and three decimal places (Year 5) ================= */
const PLC=['tenths','hundredths','thousandths'];
const cmpTab=(...xs)=>V.table(xs.map(s=>[...s]));
const cmpWalk=th=>it=>{const ss=strip(it.big).match(/\d+\.\d+/g);const dp=Math.max(...ss.map(v=>v.split('.')[1].length));const [sx,sy]=ss.map(v=>(+v).toFixed(dp));const sm=/smaller/.test(it.line);const word=sm?'smaller':'bigger';
 const [ix,fx]=sx.split('.'),[iy,fy]=sy.split('.');let msg,dx,dy,pn;
 if(ix!==iy){msg=`The ones are different: ${ix} and ${iy}.`;dx=+ix;dy=+iy;pn='ones'}else{let i=0;while(i<dp&&fx[i]===fy[i])i++;msg=`Same ones${i?`, same ${PLC.slice(0,i).join(', same ')}`:''}. The ${PLC[i]} are different: ${fx[i]} and ${fy[i]}.`;dx=+fx[i];dy=+fy[i];pn=PLC[i]}
 const hi=Math.max(dx,dy),lo=Math.min(dx,dy);
 return[b(`Line up the decimal points. Compare the digits from the left: ones first, then tenths, then hundredths${th?', then thousandths':''}.`,cmpTab(sx,sy)),
  b(`Find the first place where the digits are different. The ${word} number has the ${word} digit in that place. Careful: the number of digits does not decide it.`),
  rv(`${msg} ${hi} ${pn==='ones'?'':pn+' '}is more than ${lo}${pn==='ones'?'':' '+pn}, so ${A(it)} is ${word}.`)]};
{const K='L:f-fr:Compare decimals';
 fix('Compare decimals',{
 lesson:LES(K,()=>[
  b('To compare decimals, line up the decimal points. Compare the ones first. If they are the same, compare the tenths, then the hundredths. The first place that is different decides.'),
  b('3.07 and 2.85: 3 ones is more than 2 ones, so 3.07 is bigger. The digits after the point do not matter here.',cmpTab('3.07','2.85')),
  b('4.38 and 4.52: same ones. Tenths: 3 and 5. 5 tenths is more than 3 tenths, so 4.52 is bigger.',cmpTab('4.38','4.52')),
  b('6.41 and 6.47: same ones, same tenths. Hundredths: 1 and 7. So 6.47 is bigger, and 6.41 is smaller.',cmpTab('6.41','6.47'))]),
 walk:cmpWalk(false),
 cue:'Line up the points. Compare the ones, then the tenths, then the hundredths.',
 why:WHYS(K,[['Why is 4.52 bigger than 4.38?','Same ones, and 5 tenths is more than 3 tenths',['Because 2 hundredths is less than 8 hundredths','Because it ends in 2'],'Compare from the left. The ones match, so the tenths decide: 5 tenths is more than 3 tenths.'],
  ['To compare 6.81 and 6.79, which digits do you look at first?','The ones',['The hundredths','The last digits'],'Always start from the left, with the biggest place: the ones. They match here (6 and 6), so next you look at the tenths.'],
  ['Which is smaller, 2.45 or 2.54?','2.45, because 4 tenths is less than 5 tenths',['2.54, because it ends in 4','They are the same, because they have the same digits'],'Same ones. Tenths: 4 and 5. 4 tenths is less, so 2.45 is smaller.']],{noMistake:true})});}
{const K='L:f-fr:Thousandths and three decimal places';
 fix('Thousandths and three decimal places',{
 lesson:LES(K,()=>[
  b('The third place after the point is thousandths. 0.001 is one thousandth: 10 thousandths make 1 hundredth.',V.table([['ones','.','tenths','hundredths','thousandths'],['3','.','4','5','8']],{head:true})),
  b('To compare, line up the points and compare from the left: ones, then tenths, then hundredths, then thousandths. The first place that is different decides.'),
  b('3.458 and 3.452: same ones, same tenths, same hundredths. Thousandths: 8 and 2. So 3.458 is bigger.',cmpTab('3.458','3.452')),
  b('5.716 and 5.709: same ones and tenths. Hundredths: 1 and 0, so 5.716 is bigger. You can stop there: the thousandths do not matter.',cmpTab('5.716','5.709'))]),
 walk:cmpWalk(true),
 cue:'Line up the points. Compare the ones, then the tenths, hundredths and thousandths.',
 why:WHYS(K,[['Why is 3.458 bigger than 3.452?','Everything matches until the thousandths, and 8 thousandths is more than 2',['Because 3.458 has more digits','Because 2 is an even number'],'The ones, tenths and hundredths are the same, so the thousandths decide: 8 thousandths is more than 2 thousandths.'],
  ['How many thousandths make one hundredth?','10',['100','1000'],'Each place is worth 10 times the place to its right, so 10 thousandths make 1 hundredth.'],
  ['Which is bigger, 5.716 or 5.709?','5.716, because 1 hundredth is more than 0 hundredths',['5.709, because 9 is more than 6','They are equal'],'Same ones and tenths. Hundredths: 1 and 0, so 5.716 is bigger. The thousandths do not matter once a place before them is different.']],{noMistake:true})});}

/* ================= Compare and order fractions (Year 5) ================= */
{const K='L:f-fr:Compare and order fractions';
 const P=it=>{const f=fracs(it.big);const L=f.reduce((m,[,d])=>lcm(m,d),1);const line=strip(it.line);return{f,L,eq:/equal/.test(line),ord:/order/.test(line)}};
 const conv=([n,d],L)=>`${d} × ${L/d} = ${L}, so ${n}/${d} = ${n*L/d}/${L}`;
 fix('Compare and order fractions',{
 lesson:LES(K,(ex,q)=>{const e1=/5\/8/.test(q)&&/3\/4/.test(q)?['2/3 or 5/6? 3 × 2 = 6, so multiply the top by 2 as well: 2/3 = 4/6. 4 sixths is less than 5 sixths, so 5/6 is bigger.',V.frac(4,6)+V.frac(5,6)]:['3/4 or 5/8? 4 × 2 = 8, so multiply the top by 2 as well: 3/4 = 6/8. 6 eighths is more than 5 eighths, so 3/4 is bigger.',V.frac(6,8)+V.frac(5,8)];return[
  b('To compare fractions, make the bottom numbers the same. Then the parts are the same size, so the bigger top means the bigger fraction.'),
  b(...e1),
  b('Are 2/5 and 4/10 equal? 5 × 2 = 10, so 2/5 = 4/10. The tops match, so yes, they are equal.'),
  b('To put fractions in order, change them all to the same bottom, then order the tops. 1/2, 3/8, 3/4: in eighths they are 4/8, 3/8, 6/8. Smallest first: 3/8, 1/2, 3/4.')]}),
 walk:it=>{const {f,L,eq,ord}=P(it);const need=f.filter(([,d])=>d!==L);const cv=need.map(x=>conv(x,L));const tops=f.map(([n,d])=>n*L/d);
  const pre=[b(`The bottom numbers are not all the same. Make them all ${L}: ${pln(L)}.`),
   b(`${need.map(([n,d])=>`${d} × ${L/d} = ${L}, so multiply the top of ${n}/${d} by ${L/d} as well`).join('. ')}. Then compare the tops. Careful: a bigger bottom number does not mean a bigger fraction.`)];
  if(ord)return[...pre,rv(`${cv.join('. ')}. In ${pln(L)} the tops are ${tops.join(', ')}. Smallest first: ${A(it)}.`)];
  if(eq){const [x,y]=tops;return[...pre,rv(`${cv.join('. ')}. The tops are ${x} and ${y}: ${x===y?'the same, so yes, they are equal':'different, so no, they are not equal'}. ${A(it)}.`)]}
  return[...pre,rv(`${cv.join('. ')}. Compare ${tops[0]}/${L} and ${tops[1]}/${L}: ${Math.max(...tops)} ${pln(L)} is more, so ${A(it)} is bigger.`)]},
 cue:it=>{const {f,L,ord}=P(it);if(ord)return `Change them all into ${pln(L)}, then put the tops in order.`;const [n,d]=f.find(([,d])=>d!==L)||f[1];return `Change ${n}/${d} into ${pln(L)}: multiply its top and bottom by ${L/d}. Then compare the tops.`},
 why:WHYS(K,[['Why can you compare 5/8 and 3/8 just by looking at the tops?','The parts are the same size, eighths, so more parts is more',['Because 8 is an even number','Because the top is always the biggest number'],'When the bottoms match, the parts are the same size. 5 eighths is more than 3 eighths.'],
  ['To compare 2/3 and 5/6, what do you do first?','Change 2/3 into sixths: 4/6',['Add the bottoms: 3 + 6 = 9','Compare 2 and 5 straight away'],'3 × 2 = 6, so 2/3 = 4/6. Now both are sixths: 4/6 is less than 5/6.'],
  ['Put 1/2, 1/4 and 3/4 in order, smallest first.','1/4, 1/2, 3/4',['1/2, 1/4, 3/4','3/4, 1/2, 1/4'],'In quarters they are 2/4, 1/4 and 3/4. Ordering the tops gives 1/4, 2/4, 3/4: that is 1/4, 1/2, 3/4.']])});}

/* ================= Mixed numbers and improper fractions (Year 5) ================= */
{const K='L:f-fr:Mixed numbers and improper fractions';
 const P=it=>{const t=strip(it.big);const m=t.match(/(\d+)\s+(\d+)\s*\/\s*(\d+)/);if(m)return{mix:true,w:+m[1],n:+m[2],d:+m[3]};const [[i,d]]=fracs(t);return{mix:false,imp:i,d}};
 fix('Mixed numbers and improper fractions',{
 lesson:LES(K,(ex,q)=>{const m1=other(q,[[2,1,4],[3,2,5]],x=>`${x[0]} ${x[1]}/${x[2]}`);const i1=other(q,[[11,3],[13,4]],x=>`${x[0]}/${x[1]}`);const [w,n,d]=m1,[ii,dd]=i1,q1=Math.floor(ii/dd);return[
  b(`A mixed number has wholes and a fraction, like ${w} ${n}/${d}. An improper fraction has a top bigger than its bottom, like ${w*d+n}/${d}. They can show the same amount.`),
  b(`Mixed to improper: ${w} ${n}/${d}. Each whole is ${d} ${pln(d)}, so ${w} wholes are ${w} × ${d} = ${w*d} ${pln(d)}. Add the ${n} more: ${w*d} + ${n} = ${w*d+n}. So ${w} ${n}/${d} = ${w*d+n}/${d}.`,Array.from({length:w},()=>V.frac(d,d)).join('')+V.frac(n,d)),
  b(`Improper to mixed: ${ii}/${dd}. How many whole ${dd}s fit into ${ii}? ${q1}, because ${q1} × ${dd} = ${q1*dd}. What is left? ${ii} − ${q1*dd} = ${ii%dd}. So ${ii}/${dd} = ${q1} ${ii%dd}/${dd}.`)]}),
 walk:it=>{const p=P(it);if(p.mix){const {w,n,d}=p;return[
   b(`Each whole is ${d} ${pln(d)}. So ${pl(w,'whole')} ${w===1?'is':'are'} ${w} × ${d} ${pln(d)}.`,Array.from({length:w},()=>V.frac(d,d)).join('')+V.frac(n,d)),
   b(`Careful: do not just add the whole number to the top. Add the ${n} more ${n===1?sng(d):pln(d)}, and the bottom stays ${d}.`),
   rv(`${w} × ${d} = ${w*d}, and ${w*d} + ${n} = ${w*d+n}. So ${w} ${n}/${d} = ${A(it)}.`)]}
  const {imp,d}=p;const q=Math.floor(imp/d);return[
   b(`How many whole ${d}s fit into ${imp}? Use the ${d} times table: find the biggest multiple of ${d} that is not more than ${imp}.`),
   b(`Whatever is left over is the top of the fraction. The bottom stays ${d}.`),
   rv(`${q} × ${d} = ${q*d}, so ${q} wholes fit. ${imp} − ${q*d} = ${imp-q*d} left over. So ${imp}/${d} = ${A(it)}.`)]},
 cue:it=>{const p=P(it);return p.mix?`Each whole is ${p.d} ${pln(p.d)}. Multiply the wholes by ${p.d}, then add the ${p.n}.`:`How many whole ${p.d}s fit into ${p.imp}? What is left over?`},
 why:WHYS(K,[['Why is 1 3/4 the same as 7/4?','1 whole is 4 quarters, and 3 more quarters makes 7 quarters',['Because 1 + 3 + 4 = 8','Because 3 + 4 = 7, so the 1 does not count'],'One whole cut into quarters is 4 quarters. Add the 3 quarters: 4 + 3 = 7 quarters, 7/4.'],
  ['To change 17/5 into a mixed number, what do you ask first?','How many whole 5s fit into 17?',['What is 17 + 5?','What is 17 × 5?'],'3 fives make 15, with 2 left over. So 17/5 = 3 2/5.'],
  ['What is 2 1/3 as an improper fraction?','7/3',['3/3','6/3'],'2 wholes are 2 × 3 = 6 thirds. Add 1 more third: 7 thirds, 7/3.']])});}

/* ================= Add fractions with related denominators (Year 5) ================= */
{const K='L:f-fr:Add fractions with related denominators';
 const P=it=>{const [[a,h],[c,d]]=fracs(it.big);return{a,h,c,d,k:d/h}};
 fix('Add fractions with related denominators',{
 lesson:LES(K,()=>[
  b('You can only add parts that are the same size. When one bottom number goes into the other, change the fraction with the SMALLER bottom so both bottoms match. Then add the tops.'),
  b('1/3 + 5/9: 3 goes into 9, because 3 × 3 = 9. So change 1/3 into ninths: multiply the top and the bottom by 3. 1 × 3 = 3, so 1/3 = 3/9.',V.frac(1,3)+V.frac(3,9)),
  b('5/9 is already in ninths, so it stays. Now add the tops: 3/9 + 5/9 = 8/9.',V.frac(8,9))]),
 walk:it=>{const {a,h,c,d,k}=P(it);return[
  b(`${h} goes into ${d}: ${h} × ${k} = ${d}. So change ${a}/${h} into ${pln(d)}: multiply its top by ${k} as well.`,V.frac(a,h)),
  b(`${c}/${d} is already in ${pln(d)}, so it stays. Then add the tops; the bottom stays ${d}. Careful: never add the bottoms.`),
  rv(`${a} × ${k} = ${a*k}, so ${a}/${h} = ${a*k}/${d}. ${a*k} + ${c} = ${a*k+c}. So the answer is ${A(it)}${gcd(a*k+c,d)>1?`, which can also be written as ${frs(a*k+c,d)}`:''}.`,V.frac(a*k+c,d))]},
 cue:it=>{const {a,h,d}=P(it);return `Change ${a}/${h} into ${pln(d)} first, then add the tops.`},
 why:WHYS(K,[['Why must you change 1/2 into quarters before adding 1/4?','You can only add parts that are the same size',['Because quarters are smaller','Because you must always change both fractions'],'Halves and quarters are different sizes. 1/2 = 2/4, and then 2 quarters + 1 quarter = 3 quarters.'],
  ['Which fraction do you change in 2/3 + 1/6?','2/3, into sixths',['1/6, into thirds','Both, into ninths'],'3 goes into 6, so change the fraction with the smaller bottom: 2/3 = 4/6. 1/6 stays.'],
  ['Ben says 1/4 + 3/8 = 4/12. What went wrong?','He added the bottoms. 1/4 = 2/8, so it is 5/8.',['Nothing, he is right','He should have taken away'],'Change 1/4 into eighths: 2/8. Then 2/8 + 3/8 = 5/8. The bottoms are never added.']])});}

/* ================= Multiply fractions by whole numbers (Year 5) ================= */
{const K='L:f-fr:Multiply fractions by whole numbers';
 const P=it=>{const [[n,d]]=fracs(it.big);const k=N(it.big).pop();const t=n*k;return{n,d,k,t,w:Math.floor(t/d),r:t%d}};
 fix('Multiply fractions by whole numbers',{
 lesson:LES(K,()=>[
  b('3/10 × 4 means 4 lots of 3 tenths. 3 + 3 + 3 + 3 = 12 tenths, the same as 3 × 4. The parts are still tenths, so only the top is multiplied: 12/10.',V.frac(3,10)),
  b('Then make wholes: 10 tenths make 1 whole. 12 − 10 = 2 left over, so 12/10 = 1 2/10.',V.frac(10,10)+V.frac(2,10)),
  b('Sometimes it makes exact wholes: 5/10 × 4 = 20/10, and 20 tenths make 2 wholes. So it is 2.')]),
 walk:it=>{const {n,d,k,t,w,r}=P(it);return[
  b(`${n}/${d} × ${k} means ${k} lots of ${pw(n,d)}. Multiply only the top by ${k}; the parts are still ${pln(d)}, so the bottom stays ${d}.`),
  b(`Then make wholes: every ${d} ${pln(d)} make one whole. How many wholes are there, and what is left over?`),
  rv(`${n} × ${k} = ${t}, so ${t}/${d}. `+(t<d?`${t} is less than ${d}, so there are no wholes: ${A(it)}.`:`${t} ÷ ${d} = ${w}${r?` remainder ${r}`:''}, so ${pl(w,'whole')}, with ${r?`${r} ${r===1?sng(d):pln(d)} left over`:'nothing left over'}. So it is ${A(it)}.`))]},
 cue:it=>{const {d,k}=P(it);return `Multiply only the top by ${k}; the bottom stays ${d}. Then see how many wholes you can make.`},
 why:WHYS(K,[['Why does the bottom number stay the same in 2/7 × 3?','You have 3 lots of sevenths, and the parts are still sevenths',['Because 7 is too big to multiply','Because you multiply the bottom instead'],'2/7 × 3 is 2 sevenths + 2 sevenths + 2 sevenths = 6 sevenths. The size of the parts does not change.'],
  ['What is 2/5 × 3?','6/5, which is 1 1/5',['6/15','2/15'],'3 lots of 2 fifths is 6 fifths. 5 fifths make 1 whole, with 1 fifth left: 1 1/5.'],
  ['How many wholes are in 9/4?','2, with 1 quarter left over',['9','4'],'4 quarters make 1 whole. 2 × 4 = 8, so 2 wholes and 1 quarter left: 2 1/4.']])});}

/* ================= Decimals as fractions (Year 5) ================= */
{const K='L:f-fr:Decimals as fractions';
 fix('Decimals as fractions',{
 lesson:LES(K,(ex,q)=>{const h=other(q,['0.43','0.58'],x=>x);const t=other(q,['0.209','0.307'],x=>x);return[
  b('Count the decimal places. 1 place means tenths: the bottom is 10. 2 places means hundredths: the bottom is 100. 3 places means thousandths: the bottom is 1000.'),
  b('The top is the number made by the digits after the point.'),
  b(`0.7 has 1 decimal place: 7 tenths, 7/10. ${h} has 2 decimal places: ${+h.slice(2)} hundredths, ${+h.slice(2)}/100.`),
  b(`${t} has 3 decimal places: ${+t.slice(2)} thousandths, ${+t.slice(2)}/1000. The 0 in the middle stays in the top number.`)]}),
 walk:it=>{const s=strip(it.big);const dp=(s.split('.')[1]||'').length;return[
  b(`Count the decimal places in ${s}: how many digits come after the point?`),
  b('1 place means the bottom is 10, 2 places means 100, 3 places means 1000. The top is the number made by the digits after the point. Careful: the bottom comes from how many places there are.'),
  rv(`${s} has ${dp} decimal places, so it is ${['','tenths','hundredths','thousandths'][dp]}: the bottom is ${[1,10,100,1000][dp]}. So ${s} = ${A(it)}.`)]},
 cue:'Count the decimal places: 2 places means hundredths (bottom 100), 3 places means thousandths (bottom 1000).',
 why:WHYS(K,[['Why is 0.37 the same as 37/100?','It has 2 decimal places, so it is 37 hundredths',['Because 3 + 7 = 10','Because it has 37 tenths'],'The second place after the point is hundredths. 0.37 is 3 tenths and 7 hundredths, which is 37 hundredths.'],
  ['What is the bottom number when you write 0.415 as a fraction?','1000',['100','415'],'0.415 has 3 decimal places, so it is in thousandths: 415/1000.'],
  ['Is 0.6 the same as 6/100?','No, 0.6 is 6/10',['Yes','No, 0.6 is 6/1000'],'0.6 has 1 decimal place, so it is tenths: 6/10. 6/100 would be 0.06.']])});}

/* ================= Round decimals (Year 5) ================= */
{const K='L:f-fr:Round decimals';
 const P=it=>{const xs=strip(it.big).match(/\d+\.\d\d/)[0];const one=/one decimal/.test(it.line);const [ip,fp]=xs.split('.');return{xs,one,ip,fp}};
 fix('Round decimals',{
 lesson:LES(K,()=>[
  b('To round, find the last place you keep. Then look at the next digit to the right: 5 or more rounds up, less than 5 rounds down.'),
  b('To the nearest whole number, look at the tenths digit. 52.61: the tenths digit is 6, which is 5 or more, so round up to 53.'),
  b('To one decimal place, keep the tenths and look at the hundredths digit. 37.42 is between 37.4 and 37.5. The hundredths digit is 2, less than 5, so round down to 37.4.'),
  b('437.98 to one decimal place: it is between 437.9 and 438.0. The hundredths digit is 8, so round up. 9 tenths and 1 more tenth make a whole, so 437.9 goes up to 438.0. Keep the 0: it shows one decimal place.')]),
 walk:it=>{const {xs,one,ip,fp}=P(it);const dg=one?+fp[1]:+fp[0];const lo=one?`${ip}.${fp[0]}`:ip;const hi=one?(+lo+0.1).toFixed(1):String(+ip+1);const up=dg>=5;
  return[b(`Rounding to ${one?'one decimal place: keep the tenths, and look at the hundredths digit':'the nearest whole number: look at the tenths digit'}, the digit just after the place you keep.`),
   b('If that digit is 5 or more, round up. If it is less than 5, round down. Careful: look at one digit only, the next one along.'),
   rv(`${xs} is between ${lo} and ${hi}. The ${one?'hundredths':'tenths'} digit is ${dg}: ${up?'5 or more, so round up':'less than 5, so round down'}.${one&&up&&fp[0]==='9'?' 9 tenths and 1 more tenth make a whole, so the ones go up and the tenths become 0.':''} ${xs} rounds to ${A(it)}.`)]},
 cue:it=>P(it).one?'One decimal place: keep the tenths and look at the hundredths digit. 5 or more rounds up.':'Nearest whole number: look at the tenths digit. 5 or more rounds up.',
 why:WHYS(K,[['Why does 37.42 round to 37.4 to one decimal place?','The hundredths digit is 2, so it is nearer 37.4 than 37.5',['Because you always round down','Because 37.42 has two 4s'],'37.42 is between 37.4 and 37.5. 2 hundredths is less than halfway (5 hundredths), so it rounds down to 37.4.'],
  ['To round to one decimal place, which digit do you look at?','The hundredths digit',['The tenths digit','The ones digit'],'You keep the tenths, so you look at the next digit to the right: the hundredths.'],
  ['What is 5.96 rounded to one decimal place?','6.0',['5.10','5.9'],'The hundredths digit is 6, so round up. 9 tenths and 1 more tenth make a whole: 5.9 becomes 6.0.']])});}

/* ================= Percentages (Year 5) ================= */
{const K='L:f-fr:Percentages';
 const P=it=>{const f=fracs(it.big)[0];return f?{f:true,n:f[0],d:f[1]}:{f:false,p:N(it.big)[0]}};
 fix('Percentages',{
 lesson:LES(K,(ex,q)=>{const p=other(q,[45,35],x=>x+'%');return[
  b('Per cent means out of 100. 100% is the whole thing.'),
  b('A fraction becomes a percentage when its bottom is 100. 3/20: 20 × 5 = 100, so multiply the top by 5 too: 3 × 5 = 15. 3/20 = 15/100 = 15%.'),
  b(`If ${p}% of a grid is shaded, the rest is not shaded. Shaded and not shaded make 100% together: 100 − ${p} = ${100-p}. So ${100-p}% is not shaded.`)]}),
 walk:it=>{const p=P(it);if(p.f){const {n,d}=p,k=100/d;return[
   b(`Per cent means out of 100. Make the bottom 100: what do you multiply ${d} by to get 100?`),
   b('Multiply the top by the same number. The new top is the percentage.'),
   rv(`${d} × ${k} = 100, and ${n} × ${k} = ${n*k}. So ${n}/${d} = ${n*k}/100 = ${A(it)}.`)]}
  return[b('The whole grid is 100%. The shaded part and the part not shaded make 100% together.'),
   b(`So take the shaded part away from 100: 100 − ${p.p}. Careful: the question asks for the part NOT shaded.`),
   rv(`100 − ${p.p} = ${100-p.p}, so ${A(it)} is not shaded.`)]},
 cue:it=>{const p=P(it);return p.f?`Make the bottom 100: what do you multiply ${p.d} by? Do the same to the top.`:`Shaded and not shaded make 100% together. Take ${p.p} away from 100.`},
 why:WHYS(K,[['Why is 1/4 the same as 25%?','1/4 = 25/100, and per cent means out of 100',['Because 1 + 4 = 5, and 5 × 5 = 25','Because a quarter is always 4%'],'Make the bottom 100: 4 × 25 = 100, so 1 × 25 = 25. 25 out of 100 is 25%.'],
  ['What does per cent mean?','Out of 100',['Out of 10','Out of 1000'],'Per cent means out of 100, so 30% means 30 out of 100.'],
  ['If 70% of a grid is shaded, how much is not shaded?','30%',['70%','100%'],'The whole grid is 100%. 100 − 70 = 30, so 30% is not shaded.']])});}

/* ================= Simplify fractions (Year 6) ================= */
{const K='L:f-fr:Simplify fractions';
 const fac=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);
 fix('Simplify fractions',{
 lesson:LES(K,()=>[
  b('To simplify, divide the top and the bottom by the same number. The fraction is in its simplest form when the only number that goes into both is 1.'),
  b('The quickest way: find the biggest number that goes into both, the highest common factor. 21/35: factors of 21 are 1, 3, 7, 21. Factors of 35 are 1, 5, 7, 35. The biggest in both lists is 7.'),
  b('Divide both by 7: 21 ÷ 7 = 3, and 35 ÷ 7 = 5. So 21/35 = 3/5. Only 1 goes into both 3 and 5, so it is finished.'),
  b('You can also go in small steps: 12/18 ÷ 2 = 6/9, then ÷ 3 = 2/3. Keep going until only 1 goes into both.')]),
 walk:it=>{const [[n,d]]=fracs(it.big);const g=gcd(n,d);return[
  b(`Factors of ${n}: ${fac(n).join(', ')}. Factors of ${d}: ${fac(d).join(', ')}.`),
  b(`Find the biggest number in both lists, then divide the top and the bottom by it. Careful: dividing by a smaller common factor leaves a fraction that can still be simplified.`),
  rv(`The biggest number in both is ${g}. ${n} ÷ ${g} = ${n/g}, and ${d} ÷ ${g} = ${d/g}. So ${n}/${d} = ${A(it)}.`)]},
 cue:it=>{const [[n,d]]=fracs(it.big);return `What is the biggest number that goes into both ${n} and ${d}? Divide the top and the bottom by it.`},
 why:WHYS(K,[['Why is 12/18 the same as 2/3?','Dividing the top and bottom by 6 keeps the same amount, in bigger parts',['Because 12 − 6 = 6','Because 2 + 3 = 5'],'12 ÷ 6 = 2 and 18 ÷ 6 = 3. Each third is 6 eighteenths, so 12 eighteenths is 2 thirds.'],
  ['When is a fraction in its simplest form?','When only 1 goes into both the top and the bottom',['When the top is 1','When both numbers are odd'],'If any number bigger than 1 goes into both, you can still divide. 9/15 has two odd numbers but 3 goes into both: 3/5.'],
  ['Ben simplifies 8/12 to 4/6. Is he finished?','No: 2 still goes into 4 and 6, so it is 2/3',['Yes, he is finished','No: the answer is 8/6'],'The biggest number that goes into 8 and 12 is 4. 8 ÷ 4 = 2 and 12 ÷ 4 = 3: 2/3.']])});}

/* ================= Add and take away different denominators (Year 6) ================= */
{const K='L:f-fr:Add and take away different denominators';
 const P=it=>{const [[a,c],[e,f]]=fracs(it.big);const L=lcm(c,f);const plus=/\+/.test(strip(it.big));const A1=a*L/c,B1=e*L/f;return{a,c,e,f,L,plus,A1,B1,r:plus?A1+B1:A1-B1}};
 fix('Add and take away different denominators',{
 lesson:LES(K,()=>[
  b('You can only add or take away parts that are the same size. Find the smallest number both bottom numbers go into. Change both fractions to that bottom. Then add or take away just the tops.'),
  b('3/7 + 1/2: count up in 7s until 2 goes in too: 7, 14. Both go into 14. 3/7 = 6/14 and 1/2 = 7/14. 6 + 7 = 13, so 13/14.'),
  b('If the top ends up bigger than the bottom, make wholes: 5/7 + 1/2 = 10/14 + 7/14 = 17/14. 14 fourteenths make 1 whole, with 3 left: 1 3/14.'),
  b('Then simplify if you can: 7/10 − 1/5 = 7/10 − 2/10 = 5/10. 5 goes into both 5 and 10, so 5/10 = 1/2.')]),
 walk:it=>{const {a,c,e,f,L,plus,A1,B1,r}=P(it);const vb=plus?'add':'take away',op=plus?'+':'−';
  let tail;const ans=A(it);
  if(r===0)tail=`${A1} − ${B1} = 0, so the answer is 0: the two fractions are the same size.`;
  else if(r>=L){const w=Math.floor(r/L),m=r%L;tail=`${A1} ${op} ${B1} = ${r}, so ${r}/${L}. Make wholes: ${L} ${pln(L)} make 1 whole${m?`, so ${r}/${L} = ${w} ${m}/${L}${gcd(m,L)>1?`, and ${m}/${L} simplifies to ${frs(m,L)}`:''}`:''}. So the answer is ${ans}.`}
  else tail=`${A1} ${op} ${B1} = ${r}, so ${r}/${L}. ${gcd(r,L)>1?`Simplify: divide the top and bottom by ${gcd(r,L)}.`:`${r}/${L} cannot be simplified.`} So the answer is ${ans}.`;
  return[b(`Find the smallest number both ${c} and ${f} go into: count up in ${Math.max(c,f)}s until ${Math.min(c,f)} goes in too. It is ${L}.`),
   b(`Change both fractions into ${pln(L)}: ${[[a,c],[e,f]].map(([x,y])=>y===L?`${x}/${y} is already in ${pln(L)}`:`multiply the top and bottom of ${x}/${y} by ${L/y}`).join(', and ')}. Then ${vb} just the tops. Careful: never ${vb} the bottoms.`),
   rv(`${[[a,c,A1],[e,f,B1]].filter(([,y])=>y!==L).map(([x,y,z])=>`${x}/${y} = ${z}/${L}`).join(' and ')}. ${tail}`)]},
 cue:it=>{const {c,f}=P(it);return `Find the smallest number both ${c} and ${f} go into. Change both fractions, then work with the tops.`},
 why:WHYS(K,[['Why must the bottom numbers match before you add?','You can only add parts that are the same size',['Because the tops must match too','Because the answer must be in twelfths'],'Quarters and sixths are different sizes. Change both to twelfths, the same size, and then the tops can be added.'],
  ['What is the smallest number that both 4 and 6 go into?','12',['24','10'],'Count up in 6s: 6, 12. 4 goes into 12, so 12 is the smallest. 24 works too, but the numbers get bigger.'],
  ['Ben says 1/2 + 1/3 = 2/5. What went wrong?','He added the bottoms. 3/6 + 2/6 = 5/6.',['Nothing, he is right','He should have multiplied the tops'],'Change both into sixths first: 1/2 = 3/6 and 1/3 = 2/6. Then 3 + 2 = 5, so 5/6.']])});}

/* ================= Multiply fractions (Year 6) ================= */
{const K='L:f-fr:Multiply fractions';
 fix('Multiply fractions',{
 lesson:LES(K,()=>[
  b('1/2 × 1/3 means half of one third. Cut each third in half: the whole is now 6 equal pieces, and you have 1 of them. So 1/2 × 1/3 = 1/6. That is why you multiply the bottoms.',V.frac(1,3)+V.frac(1,6)),
  b('So: multiply the tops, multiply the bottoms, then simplify. The answer is smaller than both fractions, because you take only part of a part.'),
  b('2/7 × 3/8: tops 2 × 3 = 6, bottoms 7 × 8 = 56. So 6/56. 2 goes into 6 and 56: 6/56 = 3/28.')]),
 walk:it=>{const [[a,c],[e,f]]=fracs(it.big);const t=a*e,bt=c*f,g=gcd(t,bt);return[
  b(`Multiply the tops: ${a} × ${e}.`),
  b(`Multiply the bottoms: ${c} × ${f}. Then simplify if a number bigger than 1 goes into both. Careful: do not add the tops or the bottoms.`),
  rv(`${a} × ${e} = ${t}, and ${c} × ${f} = ${bt}. So ${t}/${bt}. ${g>1?`Divide the top and bottom by ${g}: ${A(it)}.`:`${A(it)} cannot be simplified.`}`)]},
 cue:it=>{const [[a,c],[e,f]]=fracs(it.big);return `Multiply the tops (${a} × ${e}) and the bottoms (${c} × ${f}), then simplify.`},
 why:WHYS(K,[['Why is 1/2 × 1/3 smaller than 1/3?','You are taking half of a third, not a whole third',['Because multiplying always makes numbers bigger','Because 2 × 3 = 6'],'Multiplying by a fraction less than 1 takes only part of the amount, so the answer is smaller.'],
  ['What is 1/4 × 1/2?','1/8',['2/6','1/6'],'Half of a quarter: cut each quarter in half and the whole is 8 pieces. 1 × 1 = 1 and 4 × 2 = 8: 1/8.'],
  ['What do you do last when you multiply 2/3 × 3/4?','Simplify 6/12 to 1/2',['Add the tops','Multiply the answer by 2'],'2 × 3 = 6 and 3 × 4 = 12, so 6/12. 6 goes into both: 1/2.']])});}

/* ================= Divide fractions by whole numbers (Year 6) ================= */
{const K='L:f-fr:Divide fractions by whole numbers';
 fix('Divide fractions by whole numbers',{
 lesson:LES(K,()=>[
  b('1/3 ÷ 2: share one third between 2. Cut each third into 2 equal pieces: the whole is now 6 pieces, so each piece is 1/6. So 1/3 ÷ 2 = 1/6.',V.frac(1,3)+V.frac(1,6)),
  b('Dividing by a whole number cuts every part into that many pieces, so each piece is a fraction of the size. Multiply the BOTTOM by the number. The top stays the same. Then simplify.'),
  b('2/9 ÷ 3: 9 × 3 = 27, so 2/27. And 4/9 ÷ 2: 9 × 2 = 18, so 4/18, which simplifies to 2/9.')]),
 walk:it=>{const [[a,c]]=fracs(it.big);const k=N(it.big).pop();const B=c*k,g=gcd(a,B);return[
  b(`Dividing by ${k} cuts every ${sng(c)} into ${k} equal pieces, so each piece is ${k===2?'half the size':'a '+sng(k)+' of the size'}.`),
  b(`So multiply the bottom by ${k}. The top stays ${a}. Careful: do not multiply the top.`),
  rv(`${c} × ${k} = ${B}, so ${a}/${c} ÷ ${k} = ${a}/${B}. ${g>1?`Simplify: divide the top and bottom by ${g}: ${A(it)}.`:`${A(it)} cannot be simplified.`}`)]},
 cue:it=>{const k=N(it.big).pop();return `Dividing by ${k} cuts every part into ${k}: multiply the bottom by ${k}. The top stays the same.`},
 why:WHYS(K,[['Why does 1/4 ÷ 2 = 1/8?','Each quarter is cut into 2, so the whole has 8 pieces',['Because 4 − 2 = 2','Because you take 2 away from the top'],'Sharing each quarter between 2 makes 8 equal pieces in the whole. Each piece is an eighth.'],
  ['When you divide 3/5 by 4, what happens to the bottom number?','It is multiplied by 4: 3/20',['It is divided by 4','It stays 5'],'Each fifth is cut into 4 pieces, so the whole has 5 × 4 = 20 pieces. The top stays 3: 3/20.'],
  ['Is 1/2 ÷ 3 bigger or smaller than 1/2?','Smaller: it is 1/6',['Bigger: it is 3/2','The same'],'Sharing a half between 3 gives smaller pieces: 1/6.']])});}

/* ================= Fractions to decimals (Year 6) ================= */
{const K='L:f-fr:Fractions to decimals';
 fix('Fractions to decimals',{
 lesson:LES(K,(ex,q)=>{const dv=other(q,['1/8','5/8'],x=>x);const n0=+dv[0];const r1=n0*10%8,r2=r1*10%8;return[
  b('A decimal is a fraction with a bottom of 10, 100 or 1000. So make the bottom 10, 100 or 1000, then write it as a decimal.'),
  b('7/20: 20 × 5 = 100, so multiply the top by 5 too: 7 × 5 = 35. 7/20 = 35/100 = 0.35.'),
  b(`Or divide the top by the bottom. ${dv} means ${n0} ÷ 8. Write ${n0} as ${n0}.000 and use short division: ${n0*10} tenths ÷ 8 = ${Math.floor(n0*10/8)} remainder ${r1}, then ${r1*10} hundredths ÷ 8 = ${Math.floor(r1*10/8)} remainder ${r2}, then ${r2*10} thousandths ÷ 8 = ${r2*10/8}.`),
  b(`So ${dv} = ${(n0/8).toFixed(3)}. It works the other way too: 8 × 125 = 1000, so ${dv} = ${n0*125}/1000.`)]}),
 walk:it=>{const [[n,d]]=fracs(it.big);const B=d<=10&&10%d===0?10:100%d===0?100:1000;const k=B/d;return[
  b(`Make the bottom ${B}: what do you multiply ${d} by to get ${B}?`),
  b(`Multiply the top by the same number. Then write it as ${({10:'tenths',100:'hundredths',1000:'thousandths'})[B]}: ${B===10?'1 place':B===100?'2 places':'3 places'} after the point.`),
  rv(`${d} × ${k} = ${B}, and ${n} × ${k} = ${n*k}. So ${n}/${d} = ${n*k}/${B} = ${A(it)}.`)]},
 cue:it=>{const [[n,d]]=fracs(it.big);return `Make the bottom 10, 100 or 1000 (what do you multiply ${d} by?), or divide ${n} by ${d}.`},
 why:WHYS(K,[['Why is 7/25 the same as 0.28?','7/25 = 28/100, and 28 hundredths is 0.28',['Because 7 + 25 = 32','Because 25 is a quarter of 100'],'Make the bottom 100: 25 × 4 = 100, so 7 × 4 = 28. 28/100 is 0.28.'],
  ['3/8 means 3 ÷ 8. What is it as a decimal?','0.375',['0.38','3.8'],'Write 3 as 3.000 and divide by 8: 0.375. Or 8 × 125 = 1000, so 3/8 = 375/1000.'],
  ['To write 1/50 as a decimal, what do you multiply the top and bottom by?','2, to make the bottom 100',['50, to make the bottom 2500','10, to make the bottom 500'],'50 × 2 = 100, so 1/50 = 2/100 = 0.02.']])});}

/* ================= Multiply decimals (Year 6) ================= */
{const K='L:f-fr:Multiply decimals';
 const P=it=>{const t=strip(it.big);const xs=t.split(' ')[0];const k=N(t).pop();const dp=(xs.split('.')[1]||'').length;const W=Math.round(+xs*Math.pow(10,dp));return{xs,k,dp,W}};
 fix('Multiply decimals',{
 lesson:LES(K,(ex,q)=>{const e=other(q,[[0.28,4],[0.36,4]],x=>x[0]+' × '+x[1]);const h=Math.round(e[0]*100);return[
  b('Multiply as if there were no point. Then put the point back: the answer has as many decimal places as the question.'),
  b(`Why? ${e[0]} is ${h} hundredths. ${h} × ${e[1]} = ${h*e[1]}, so ${e[0]} × ${e[1]} is ${h*e[1]} hundredths, which is ${(h*e[1]/100).toFixed(2)}.`),
  b('2.7 × 6: 27 × 6 = 162. 2.7 has 1 decimal place, so the answer has 1: 16.2. Check: 2.7 is about 3, and 3 × 6 = 18, so 16.2 makes sense.'),
  b('If the answer ends in 0 after the point, you can drop that 0: 0.35 × 2 = 0.70, which is the same as 0.7.')]}),
 walk:it=>{const {xs,k,dp,W}=P(it);const raw=(W*k/Math.pow(10,dp)).toFixed(dp);const a=A(it);const s=dp===1?'':'s';return[
  b(`Ignore the point for now: ${xs} becomes ${W}. Work out ${W} × ${k}.`),
  b(`${xs} has ${dp} decimal place${s}, so the answer must have ${dp} decimal place${s} too. Count ${dp} digit${s} from the right and put the point back. Careful: do not just copy where the point was.`),
  rv(`${W} × ${k} = ${W*k}. Put ${dp} decimal place${s} back: ${raw}${raw!==a?`, which is the same as ${a}`:''}. So ${xs} × ${k} = ${a}.`)]},
 cue:it=>{const {xs,dp}=P(it);return `Multiply without the point first, then give the answer ${dp} decimal place${dp===1?'':'s'}, like ${xs}.`},
 why:WHYS(K,[['Why is 0.4 × 8 equal to 3.2 and not 32?','0.4 is less than 1, so 8 lots of it is less than 8',['Because you always move the point','Because 4 × 8 = 32'],'4 tenths × 8 = 32 tenths, which is 3.2. Counting the decimal places keeps the answer the right size.'],
  ['How many decimal places does the answer to 1.25 × 3 have?','2, the same as 1.25',['1','3'],'1.25 has 2 decimal places, so the answer has 2: 125 × 3 = 375, so 3.75.'],
  ['2.6 × 4 is about how much?','About 12, because 2.6 is about 3',['About 100','About 1'],'Round 2.6 to 3: 3 × 4 = 12. The real answer, 10.4, is close, so it makes sense.']])});}

/* ================= Division with decimal answers (Year 6) ================= */
{const K='L:f-fr:Division with decimal answers';
 const UN=['ones','tenths','hundredths','thousandths'];const u1=(n,i)=>n===1?UN[i].replace(/s$/,''):UN[i];
 const steps=(n,k)=>{const q=Math.floor(n/k);let r=n%k;const out=[];let i=0;while(r&&i<3){const t=r*10;const dg=Math.floor(t/k),r2=t%k;out.push(`${r} ${u1(r,i)} ${r===1?'is':'are'} ${t} ${UN[i+1]}. ${t} ÷ ${k} = ${dg}${r2?` remainder ${r2}`:''}: ${dg} in the ${UN[i+1]} place.`);r=r2;i++}return{q,r0:n%k,out}};
 fix('Division with decimal answers',{
 lesson:LES(K,(ex,q)=>{const e=other(q,[[37,8],[29,4]],x=>x[0]+' ÷ '+x[1]);const s=steps(e[0],e[1]);return[
  b('Use short division. If there is a remainder, do not stop: write a point and a 0, and keep dividing. The remainder becomes tenths, then hundredths, then thousandths.'),
  b(`${e[0]} ÷ ${e[1]} = ${s.q} remainder ${s.r0}. So far: ${s.q}. Now put the point after it.`),
  ...s.out.map(x=>b(x)),
  b(`Nothing is left, so ${e[0]} ÷ ${e[1]} = ${String(+(e[0]/e[1]).toFixed(3))}.`)]}),
 walk:it=>{const [n,k]=N(it.big);const s=steps(n,k);return[
  b(`Short division first: ${n} ÷ ${k} = ${s.q} remainder ${s.r0}.`),
  b(`Do not stop at the remainder, and do not write the remainder after the point. Put a point after ${s.q}. ${s.r0} ${u1(s.r0,0)} ${s.r0===1?'is':'are'} ${s.r0*10} tenths: keep dividing by ${k}, adding zeros, until nothing is left.`),
  rv(`${s.out.join(' ')} So ${n} ÷ ${k} = ${A(it)}.`)]},
 cue:it=>{const [n,k]=N(it.big);return `Divide ${n} by ${k}. If there is a remainder, put a point and a 0 and keep dividing.`},
 why:WHYS(K,[['Why is 26 ÷ 4 equal to 6.5?','The remainder 2, shared between 4, is a half: 0.5',['Because 26 is even','Because remainders are always 0.5'],'26 ÷ 4 = 6 remainder 2. 2 ones are 20 tenths, and 20 ÷ 4 = 5 tenths. So 6.5.'],
  ['23 ÷ 4 = 5 remainder 3. What do you do with the 3?','Change it to 30 tenths and divide by 4',['Write it after the point: 5.3','Throw it away'],'3 ones are 30 tenths. 30 ÷ 4 = 7 remainder 2, then 20 hundredths ÷ 4 = 5. So 23 ÷ 4 = 5.75.'],
  ['What is 9 ÷ 2 as a decimal?','4.5',['4.1','4.2'],'9 ÷ 2 = 4 remainder 1. 1 one is 10 tenths, and 10 ÷ 2 = 5 tenths. So 4.5, not 4.1.']])});}

/* ================= Find the coin (Year 1, f-mo) ================= */
{const K='L:f-mo:Find the coin';
 const val=it=>strip(it.big).replace(/^Find the /,'');
 const PIC=[1,2,5,10,20,50,100,200];
 T.patch(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Every coin and note shows how much it is worth. In our pictures, each one has its value written on it: 1p, 2p, 5p, 10p, 20p, 50p, £1, £2, and the notes £5 and £10.',`<div class="tv-row">${PIC.map(v=>coin(v)).join('')}${[500,1000].map(v=>note(v)).join('')}</div>`),
  b('Coins look different too. The 1p and 2p are copper-coloured. The 20p and 50p have 7 flat sides. The £1 coin has 12 sides and two colours.'),
  b('On real coins the value is often written in words, like TWO PENCE. Read it, and look at the colour and the shape.')];
  if(ex)out.push(tapOn(ex,`Your turn! Read each one. Which one is the ${val(ex)}?`,{pic:true}));return out},
 walk:it=>[b('Look at each coin or note. Read what it says, out loud.'),b(`We want ${val(it)}. Which one says ${val(it)}?`),T.pickRv(it,`This one says ${val(it)}.`)],
 cue:it=>`Read each one. Find the one that says ${val(it)}.`,
 why:MCS([['How can you tell a 2p coin from a 20p coin?','The 2p is round and copper-coloured. The 20p is silver with 7 flat sides.',['They look just the same','The 20p is always bigger'],'Read what it says, and look at the colour and the shape. The 2p is round and copper-coloured; the 20p is silver with 7 flat sides.'],
  ['Is a bigger coin always worth more?','No. A 2p coin is bigger than a 10p coin, but it is worth less.',['Yes, bigger coins are worth more','Yes, but only silver ones'],'A coin is worth what it says on it, not how big it is. 2p is less than 10p.'],
  ['Which is worth more, a £1 coin or a 50p coin?','The £1 coin',['The 50p coin, because 50 is a bigger number','They are worth the same'],'£1 is 100p, and 100p is more than 50p.']])});}
})();
