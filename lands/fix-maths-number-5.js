/* audit 7 Dec 2026: fixes for the units in packet maths-number-5 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Rainbow Fair Sweet Shop (f-mo, money) and Number Tower (f-wm, story sums and written methods).
   Every unit: a worked example that is not her question, a TAP on a fresh question, a walk-through about THIS question that stops one step
   short before its reveal, a method cue for the hint strip, and understanding questions about this unit's own idea.
   Money below Year 4 is written in pounds and pence (£3 and 70p): the National Curriculum brings in the decimal point for money in Year 4. */
(function(){const T=TEACH;
const V=T.v,A=T.A,N=T.nums,strip=T.strip,esc=T.esc;
/* speech: money and symbols said the way a UK voice should read them */
const pl=(n,w)=>`${n} ${w}${+n===1?'':'s'}`;
const SP=s=>strip(s)
 .replace(/£(\d+) and (\d+)p\b/g,(m,a,c)=>`${pl(a,'pound')} and ${c} p`)
 .replace(/£(\d+)\.(\d\d)\b/g,(m,a,c)=>+a===0?`${+c} p`:`${pl(a,'pound')}${+c?' '+(+c):''}`)
 .replace(/£(\d+)(?!\d|\.\d)/g,(m,a)=>pl(a,'pound'))
 .replace(/(\d)p\b/g,'$1 p')
 .replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − /g,' take away ').replace(/ = /g,' equals ').replace(/ → /g,' to ')
 .replace(/, …/g,', and so on').replace(/…/g,'').replace(/\?\./g,'?');
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rint=(a,c)=>a+Math.floor(Math.random()*(c-a+1));
const Cap=s=>s[0].toUpperCase()+s.slice(1);
const ln=it=>strip(it&&it.line||'');
const range=(a,c)=>{const o=[];if(a<=c)for(let i=a;i<=c;i++)o.push(i);else for(let i=a;i>=c;i--)o.push(i);return o};
/* money: pounds and pence (Years 1 to 3), decimals (Year 4 and up) */
const money=p=>p<100?`${p}p`:`£${Math.floor(p/100)}${p%100?` and ${p%100}p`:''}`;
const dm=p=>`£${(p/100).toFixed(2)}`;
const pf=p=>p<100?`${p}p`:dm(p);
const coinsIn=h=>[...String(h||'').matchAll(/<text[^>]*>(£\d+|\d+p)<\/text>/g)].map(m=>m[1][0]==='£'?+m[1].slice(1)*100:+m[1].slice(0,-1)).sort((a,c)=>c-a);
const runOn=cs=>cs.reduce((acc,c)=>{acc.push((acc.length?acc[acc.length-1]:0)+c);return acc},[]);
const coinPic=cs=>typeof coin==='function'?`<div class="coins">${cs.map(v=>coin(v)).join('')}</div>`:V.chips(cs.map(money));
const listAnd=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const freshEx=(key,ex)=>{if(ex&&!ex.__why)return ex;const g=T.genFor(key);for(let i=0;i<20;i++){const e=g&&g();if(e&&!e.__why)return e}return null};
/* her turn at the end of a lesson: the fresh question itself, with its own choices and no steps shown */
const tapCh=(ex,ask,o={})=>{const ch=ex.ch.slice(0,4);const i=ch.findIndex(c=>String(c.v)===String(ex.ans));
 return{text:ask,say:SP(ask.replace(/!.*$/,'!')+' '+ln(ex)),html:`${o.big===false?'':`<div class="tv-big">${ex.big}</div>`}${o.scene===false?'':ex.scene||''}`,tap:{opts:ch.map(c=>o.raw?c.h:esc(strip(c.h))),ans:i,no:'Not that one. Use the steps from the example.'}}};
const tapNum=(q,ans,wr,html)=>{const o=[ans];for(const w of wr)if(o.length<3&&w>=0&&!o.includes(w))o.push(w);let e=1;while(o.length<3){const w=ans+10*(++e);if(!o.includes(w))o.push(w)}const opts=sh(o);
 return{text:`Your turn: ${q} = ?`,say:SP(`Your turn. What is ${q}?`),html:html||V.big(`${q} = ?`),tap:{opts:opts.map(String),ans:opts.indexOf(ans),no:'Not that one. Use the steps from the example.'}}};
/* spot the mistake: exactly one step is wrong, and every later step follows on from it, so only that step can be chosen */
const spot=(head,steps,bad,why)=>({say:'Spot the mistake! Which step went wrong?',html:`<div style="font-size:22px;margin-bottom:8px">${esc(head)}</div><ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`,opts:steps.map((_,i)=>'Step '+(i+1)),ans:bad,why});

/* ======================= Sweet Shop (f-mo) ======================= */

/* ---------- counting one kind of coin (Year 1) ---------- */
const WORD={1:'ones',2:'twos',5:'fives',10:'tens'};
const cInfo=it=>{const cs=coinsIn(it&&it.scene);return{c:cs[0],n:cs.length,cs}};
const countWalk=it=>{const {c,n,cs}=cInfo(it);const run=runOn(cs);
 return[b(`They are all ${c}p coins. Each one is worth ${c}p, so count in ${WORD[c]}.`,coinPic(cs)),
  b(`Touch the first coin and say ${c}p. For each new coin, say the next number when you count in ${WORD[c]}. Touch every coin once, so you do not miss one or count one twice.`),
  ...(c>1?[b(`Careful: a ${c}p coin is worth ${c}, not 1. Do not count 1, 2, 3.`)]:[]),
  rv(`${run.map(v=>v+'p').join(', ')}. ${n} coins of ${c}p make ${c*n}p${c*n===100?', which is £1':''}.`,coinPic(cs))]};
const countUnit=(key,vals,intro,why)=>T.fix(key,{
 lesson:ex=>{ex=freshEx(key,ex);const e=ex?cInfo(ex):{};const out=[b(intro)];
  vals.forEach((c,i)=>{let n=i?4:5;if(e.c===c&&e.n===n)n++;const cs=Array(n).fill(c);
   out.push(b(`Here are ${['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven'][n]} ${c}p coins. Count in ${WORD[c]}, touching each one: ${runOn(cs).map(v=>v+'p').join(', ')}. That is ${c*n}p.`,coinPic(cs)))});
  if(ex){out.push(countWalk(ex)[0]);out.push(tapCh(ex,'Your turn! How much money is this?'))}return out},
 walk:countWalk,
 cue:it=>{const {c}=cInfo(it);return c?`They are all ${c}p coins: touch each one and count in ${WORD[c]}.`:'Touch each coin as you count.'},
 why:why});
countUnit('L:f-mo:Count 1p and 2p coins',[2,1],'A 1p coin is worth 1 penny. A 2p coin is worth 2 pence. So count 1p coins in ones, and 2p coins in twos.',
 T.mcs([['How do you count 2p coins?','Count in twos: 2, 4, 6',['Count in ones: 1, 2, 3','Count in tens: 10, 20, 30'],'Each 2p coin is worth 2 pence, so every coin you touch adds 2 more: 2, 4, 6.'],
  ['Four 1p coins. How much money is that?','4p',['1p','8p'],'Each 1p coin is worth 1 penny, so count one for each coin: 1, 2, 3, 4. That is 4p.'],
  ['Which is worth more: three 2p coins, or five 1p coins?','Three 2p coins',['Five 1p coins, because there are more','They are the same'],'Three 2p coins make 2, 4, 6: that is 6p. Five 1p coins make 5p. 6p is more, even though there are fewer coins.']]));
countUnit('L:f-mo:Count 5p and 10p coins',[10,5],'A 10p coin is worth 10 pence, and a 5p coin is worth 5 pence. So count 10p coins in tens, and 5p coins in fives.',
 T.mcs([['How do you count 10p coins?','Count in tens: 10, 20, 30',['Count in ones: 1, 2, 3','Count in fives: 5, 10, 15'],'Each 10p coin is worth 10 pence, so every coin you touch adds 10 more: 10, 20, 30.'],
  ['How do you count 5p coins?','Count in fives: 5, 10, 15',['Count in ones: 1, 2, 3','Count in tens: 10, 20, 30'],'Each 5p coin is worth 5 pence, so every coin you touch adds 5 more: 5, 10, 15.'],
  ['Which is worth more: two 10p coins, or three 5p coins?','Two 10p coins',['Three 5p coins, because there are more','They are the same'],'Two 10p coins make 10, 20: that is 20p. Three 5p coins make 5, 10, 15: that is 15p. 20p is more, even though there are fewer coins.']]));

/* ---------- Mixed coins (Year 2) ---------- */
const KMX='L:f-mo:Mixed coins';
const mixWalk=it=>{const cs=coinsIn(it.scene);const run=runOn(cs);
 return[b(`Put the coins in order, biggest first: ${cs.map(money).join(', ')}.`,coinPic(cs)),
  b(`Start at ${money(cs[0])}. Then count on the next coin, ${money(cs[1])}${cs.length>2?', and then the rest, one at a time':''}. Say the new total after each coin.`),
  b('Careful: count what each coin is worth, not 1 for each coin.'),
  rv(`${run.map(v=>v+'p').join(', ')}. That makes ${money(run[run.length-1])}.`,coinPic(cs))]};
T.fix(KMX,{
 lesson:ex=>{ex=freshEx(KMX,ex);const et=ex?runOn(coinsIn(ex.scene)).pop():0;
  const W=[[20,5,2,1],[10,5,2],[20,10,1]].find(w=>w.reduce((s,x)=>s+x,0)!==et);const r=runOn(W);
  const out=[b('To count different coins, put them in order, biggest first. Start with the biggest coin, then count on each smaller coin.'),
   b(`${W.map(money).join(', ')}: start at ${r[0]}, then ${r.slice(1).join(', ')}. That is ${money(r[r.length-1])}.`,coinPic(W))];
  if(ex){out.push(mixWalk(ex)[0]);out.push(tapCh(ex,'Your turn! How much money is this?'))}return out},
 walk:mixWalk,
 cue:it=>{const cs=coinsIn(it.scene);return cs.length?`Biggest coin first: start at ${money(cs[0])} and count on each smaller coin.`:'Start with the biggest coin, then count on the others.'},
 why:T.mcs([['Why do we start counting coins with the biggest one?','Counting on small amounts from a big number is easier',['Big coins are worth less','The small coins do not count'],'Starting at 20p and counting on 5p and 2p is easy: 20, 25, 27. Starting at 2p and adding 20p is much harder to do in your head.'],
  ['A 10p, a 5p and a 1p coin. How much money is that?','16p',['3p','15p'],'Count what each coin is worth, not the coins: 10, then 15, then 16. That is 16p. There are 3 coins, but they make 16p.'],
  ['Does the total change if you count the same coins in a different order?','No, the total is the same',['Yes, biggest first gives more','Yes, smallest first gives more'],'10p + 5p + 2p and 2p + 5p + 10p both make 17p. Biggest first is just easier to count.']])});

/* ---------- Pounds and pence (Year 2) ---------- */
const KPP='L:f-mo:Pounds and pence';
const ppParts=it=>{const cs=coinsIn(it.scene);return{cs,L:cs.filter(c=>c>=100),P:cs.filter(c=>c<100)}};
const ppReveal=(L,P)=>{const lp=L.reduce((s,c)=>s+c,0),sp=P.reduce((s,c)=>s+c,0);
 return `Pounds: ${runOn(L).map(v=>'£'+v/100).join(', ')}. Pence: ${runOn(P).map(v=>v+'p').join(', ')}.${sp>=100?` ${sp}p is £1${sp>100?` and ${sp-100}p`:''}, so that is one more pound.`:''} Altogether ${money(lp+sp)}.`};
const ppWalk=it=>{const {cs,L,P}=ppParts(it);
 return[b(`Pound coins first: ${L.map(money).join(', ')}.${L.length>1?' Count them in pounds.':''}`,coinPic(cs)),
  b(`Now count on the pence coins, biggest first: ${P.map(money).join(', ')}. If the pence reach 100p, that is one more pound.`),
  b('Careful: a £1 coin is worth 100p, not 1p. And 100p make £1.'),
  rv(ppReveal(L,P),coinPic(cs))]};
T.fix(KPP,{
 lesson:ex=>{ex=freshEx(KPP,ex);const et=ex?coinsIn(ex.scene).reduce((s,c)=>s+c,0):0;
  const W2=[[100,50,50,20],[200,50,50,10]].find(w=>w.reduce((s,c)=>s+c,0)!==et);
  const out=[b('Count the pound coins first. Then count on the pence coins, biggest first. 100p make £1, so if the pence reach 100p, that is one more pound.'),
   b('A £2 coin, a £1 coin, 20p and 10p. Pounds: £2, £3. Pence: 20p, 30p. Altogether £3 and 30p.',coinPic([200,100,20,10])),
   b(ppReveal(W2.filter(c=>c>=100),W2.filter(c=>c<100)),coinPic(W2))];
  if(ex){out.push(ppWalk(ex)[0]);out.push(tapCh(ex,'Your turn! How much money is this?'))}return out},
 walk:ppWalk,
 cue:'Count the pound coins first, then count on the pence. 100p make £1.',
 why:T.mcs([['50p and 50p. How much is that?','£1',['50p','£2'],'50p and 50p make 100p, and 100 pence make one pound. So it is £1.'],
  ['Which is worth more: a £1 coin, or three 20p coins?','The £1 coin',['Three 20p coins, because there are more','They are the same'],'Three 20p coins make 20, 40, 60: that is 60p. £1 is 100p, which is more than 60p.'],
  ['When you count pounds and pence, what do you count first?','The pound coins',['The smallest coins','Whichever coin is on the left'],'Pounds are worth the most, so count them first. Then count on the pence, and swap every 100p for one more pound.']])});

/* ---------- Which coins make it? (Year 2) ---------- */
const KWC='L:f-mo:Which coins make it?';
const greedy=t=>{const o=[];let r=t;for(const c of [20,10,5,2,1]){while(r>=c&&o.length<5){o.push(c);r-=c}}return o};
const sum=a=>a.reduce((s,c)=>s+c,0);
const wcWalk=it=>{const t=N(it.big)[0];const G=it.ch.map(c=>({c,cs:coinsIn(c.h)}));const right=G.find(g=>String(g.c.v)===String(it.ans));const others=G.filter(g=>g!==right);
 return[b(`We need exactly ${t}p. Add up each group, biggest coin first.`,`<div style="display:flex;gap:18px;flex-wrap:wrap;justify-content:center">${it.ch.map(c=>c.h).join('')}</div>`),
  b(`Do one group at a time: start at its biggest coin and count on the others. Too much or too little is not right: it must be exactly ${t}p.`),
  rv(`The right group is ${listAnd(right.cs.map(money))}: ${runOn(right.cs).map(v=>v+'p').join(', ')}. That is exactly ${t}p. ${others.map(g=>g.cs.length>1?`${listAnd(g.cs.map(money))} make ${sum(g.cs)}p`:`${money(g.cs[0])} on its own is only ${sum(g.cs)}p`).join(', and ')}.`,right.c.h)]};
T.fix(KWC,{
 lesson:ex=>{ex=freshEx(KWC,ex);const et=ex?N(ex.big)[0]:0;const t0=et===17?13:17;const g1=greedy(t0+1),g2=greedy(t0);
  const out=[b('Add up each group of coins, biggest coin first. The right group makes exactly the amount: not more, and not less.'),
   b(`Make ${t0}p. This group: ${g1.map(money).join(', ')}: ${runOn(g1).join(', ')}. That is ${t0+1}p: too much.`,coinPic(g1)),
   b(`This group: ${g2.map(money).join(', ')}: ${runOn(g2).join(', ')}. That is exactly ${t0}p. This one!`,coinPic(g2))];
  if(ex){out.push(wcWalk(ex)[0]);out.push(tapCh(ex,'Your turn! Which coins make it?',{raw:true,scene:false}))}return out},
 walk:wcWalk,
 cue:it=>`Add up each group, biggest coin first. Which makes exactly ${N(it.big)[0]}p?`,
 why:T.mcs([['Which coins make 12p?','10p and 2p',['10p and 1p','5p and 2p'],'10 and 2 more make 12, so 10p and 2p make 12p. 10p and 1p make 11p, and 5p and 2p make 7p.'],
  ['Which coins make 25p?','20p and 5p',['20p and 2p','10p and 5p'],'20 and 5 more make 25, so 20p and 5p make 25p. 20p and 2p make 22p, and 10p and 5p make 15p.'],
  ['Why must you add up every coin in a group?','Every coin adds its value to the total',['The biggest coin is the total','Small coins do not count'],'20p, 5p and 2p make 27p, not 20p: each coin adds what it is worth.']])});

/* ---------- Change from 10p and 20p (Year 2) ---------- */
const KC10='L:f-mo:Change from 10p and 20p';
const c10=it=>{const [cost,pay]=N(it.big);return{cost,pay,bridge:pay===20&&cost<10}};
const c10Walk=it=>{const {cost,pay,bridge}=c10(it);const ch=pay-cost;const from=pay===10||bridge?0:10;
 if(bridge)return[b(`Start at the price, ${cost}p. Count on to ${pay}p, what you paid.`,V.nl(from,pay,[],{marks:[cost]})),
  b(`Make it easy: count on from ${cost}p to 10p first. Then count on from 10p to 20p. Then put the two jumps together.`),
  rv(`${cost}p to 10p is ${10-cost}p. 10p to 20p is 10p. ${10-cost}p + 10p = ${ch}p. The change is ${ch}p. Check: ${cost}p + ${ch}p = ${pay}p.`,V.nl(from,pay,[[cost,10],[10,20]],{marks:[cost]}))];
 return[b(`Start at the price, ${cost}p. Count on to ${pay}p, what you paid.`,V.nl(from,pay,[],{marks:[cost]})),
  b(`Say the numbers after ${cost}, and put up one finger for each number until you say ${pay}. Do not count ${cost} itself.`),
  rv(`${range(cost+1,pay).join(', ')}: that is ${pl(ch,'number')}, so the change is ${ch}p. Check: ${cost}p + ${ch}p = ${pay}p.`,V.nl(from,pay,range(cost,pay-1).map(x=>[x,x+1,'+1']),{marks:[cost]}))]};
T.fix(KC10,{
 lesson:ex=>{ex=freshEx(KC10,ex);const e=ex?c10(ex):{};const a1=e.pay===10&&e.cost===6?7:6;const a2=e.pay===20&&e.cost===14?13:14;
  const out=[b('Change is the money you get back when you pay more than the price. To find it, start at the price and count on to what you paid.'),
   b(`A sweet costs ${a1}p. You pay 10p. Count on from ${a1}: ${range(a1+1,10).join(', ')}. That is ${10-a1} numbers, so the change is ${10-a1}p.`,V.nl(0,10,range(a1,9).map(x=>[x,x+1,'+1']),{marks:[a1]})),
   b(`A lolly costs ${a2}p. You pay 20p. Count on from ${a2}: ${range(a2+1,20).join(', ')}. That is ${20-a2} numbers, so the change is ${20-a2}p.`,V.nl(10,20,range(a2,19).map(x=>[x,x+1,'+1']),{marks:[a2]}))];
  if(ex){out.push(c10Walk(ex)[0]);out.push(tapCh(ex,'Your turn! How much change?'))}return out},
 walk:c10Walk,
 cue:it=>{const {cost,pay,bridge}=c10(it);return bridge?`Count on from ${cost}p to 10p, then on to 20p.`:`Start at ${cost}p and count on to ${pay}p.`},
 why:T.mcs([['How can you check your change is right?','Add the change to the price: it should make what you paid',['Count the coins twice','Take the change away from the price'],'Price + change = what you paid. A 7p lolly and 3p change make 10p, so 3p change from 10p is right.'],
  ['A sweet costs 6p. You pay with 10p. Which sum finds the change?','10 − 6',['10 + 6','6 − 10'],'Change is what is left of what you paid after the price: 10 − 6 = 4, so 4p. Counting on from 6 to 10 gives 4 too.'],
  ['Why do you get change?','You paid more than the price',['You paid less than the price','The shop always gives money back'],'If you pay 10p for a 7p lolly, you paid 3p too much, so the shop gives you 3p back.']])});

/* ---------- Change from £1 (Year 2) ---------- */
const KC1='L:f-mo:Change from £1';
const c1Walk=it=>{const cost=N(it.big)[0];const nt=Math.ceil(cost/10)*10;const ch=100-cost;
 const pre=[b(`£1 is 100p. Start at the price, ${cost}p, and count on to 100p. Careful: count all the way to 100, not to 10.`,V.nl(0,100,[],{marks:[cost]})),
  b(cost%10?(nt<100?`First count on to the next ten: from ${cost}p to ${nt}p. Then count on in tens from ${nt}p to 100p, and count the tens. Then add the jumps together.`:`${cost}p is close to 100p: count on in ones from ${cost}p to 100p.`):`Count on in tens from ${cost}p to 100p, and count how many tens.`)];
 const J=[];if(cost%10)J.push([cost,nt]);if(nt<100)J.push([nt,100]);
 const txt=cost%10?(nt<100?`${cost}p to ${nt}p is ${nt-cost}p. ${nt}p to 100p is ${100-nt}p. ${nt-cost}p + ${100-nt}p = ${ch}p.`:`${cost}p to 100p is ${ch}p.`)
  :`${range(cost/10+1,10).map(x=>x*10).join(', ')}: that is ${pl(ch/10,'ten')}, so ${ch}p.`;
 return[...pre,rv(`${txt} The change is ${ch}p. Check: ${cost}p + ${ch}p = 100p, which is £1.`,V.nl(0,100,J,{marks:[cost]}))]};
T.fix(KC1,{
 lesson:ex=>{ex=freshEx(KC1,ex);const ec=ex?N(ex.big)[0]:0;const w=[35,45,65].find(x=>x!==ec);const nt=w+5;
  const out=[b('£1 is the same as 100p. To find the change from £1, count on from the price to the next ten, then count on in tens to 100.'),
   b(`A pencil costs ${w}p. ${w}p to ${nt}p is 5p. Then ${range(nt/10+1,10).map(x=>x*10).join(', ')}: that is ${(100-nt)/10} tens, ${100-nt}p. 5p + ${100-nt}p = ${100-w}p change.`,V.nl(0,100,[[w,nt],[nt,100]],{marks:[w]}))];
  if(ex){out.push(c1Walk(ex)[0]);out.push(tapCh(ex,'Your turn! How much change?'))}return out},
 walk:c1Walk,
 cue:it=>{const cost=N(it.big)[0];return cost%10?`Count on from ${cost}p to the next ten, then in tens to 100p.`:`Count on in tens from ${cost}p to 100p.`},
 why:T.mcs([['How many pence make £1?','100',['10','50'],'Ten 10p coins make £1: 10, 20, 30 and on to 100. So £1 is 100p.'],
  ['A hairclip costs 60p. You pay £1. Which sum finds the change?','100p − 60p',['100p + 60p','60p − 10p'],'Change is what you paid take away the price. £1 is 100p, so 100 − 60 = 40, and the change is 40p.'],
  ['How can you check your change from £1 is right?','The price and the change should make 100p',['The change should always be 10p','The price and the change should make 10p'],'If it costs 70p and the change is 30p, 70p + 30p = 100p, which is £1. So the change is right.']])});

/* ---------- Adding money (Year 3): pounds and pence, no decimals yet ---------- */
const KAM='L:f-mo:Adding money';
const amParts=it=>[...ln(it).matchAll(/(\d+) pounds? and (\d+) ?p/g)].map(m=>[+m[1],+m[2]]);
const amReveal=(P1,p1,P2,p2)=>{const P=P1+P2,ps=p1+p2;return `Pounds: £${P1} + £${P2} = £${P}. Pence: ${p1}p + ${p2}p = ${ps}p.${ps>=100?` ${ps}p is £1${ps>100?` and ${ps-100}p`:''}, so that is one more pound.`:''} Altogether ${money(P*100+ps)}.`};
const amTable=(P1,p1,P2,p2,r1='',r2='+')=>V.table([['','pounds','pence'],[r1,`£${P1}`,`${p1}p`],[r2,`£${P2}`,`${p2}p`]],{head:true});
const amWalk=it=>{const [[P1,p1],[P2,p2]]=amParts(it);
 return[b(`Split each price into pounds and pence: £${P1} and ${p1}p, then £${P2} and ${p2}p.`,amTable(P1,p1,P2,p2,'crown','wand')),
  b(`Add the pounds together: £${P1} + £${P2}. Then add the pence together: ${p1}p + ${p2}p.`),
  b('If the pence make 100p or more, swap 100p for one more pound. That is the step people often forget.'),
  rv(amReveal(P1,p1,P2,p2))]};
T.fix(KAM,{
 lesson:ex=>{ex=freshEx(KAM,ex);const ek=ex?JSON.stringify(amParts(ex)):'';const same=w=>JSON.stringify([[w[0],w[1]],[w[2],w[3]]])===ek;
  const W1=[[2,30,1,45],[3,20,1,35]].find(w=>!same(w)),W2=[[1,80,2,35],[2,70,1,45]].find(w=>!same(w));
  const out=[b('To add money, add the pounds together and the pence together. 100p make £1, so if the pence make 100p or more, swap 100p for one more pound.'),
   b(`${money(W1[0]*100+W1[1])} + ${money(W1[2]*100+W1[3])}. ${amReveal(...W1)}`,amTable(...W1)),
   b(`${money(W2[0]*100+W2[1])} + ${money(W2[2]*100+W2[3])}. ${amReveal(...W2)}`,amTable(...W2))];
  if(ex){out.push(amWalk(ex)[0]);out.push(tapCh(ex,'Your turn! How much altogether?'))}return out},
 walk:amWalk,
 cue:'Add the pounds, then the pence. If the pence make 100p or more, that is another £1.',
 why:[...T.mcs([['The pence add up to 115p. What do you do?','Swap 100p for £1, leaving 15p',['Write 115p in the pence','Write £115'],'100p is the same as £1, so 115p is £1 and 15p. Add that £1 to the pounds.'],
  ['£2 and 60p + £1 and 30p. Which do you add together?','Pounds with pounds, and pence with pence',['The £2 with the 30p','All the numbers in a row: 2 + 60 + 1 + 30'],'Pounds and pence are different units: £2 + £1 = £3 and 60p + 30p = 90p, so it is £3 and 90p.']]),
  ()=>{const P1=rint(1,4),p1=rint(3,9)*10,P2=rint(1,3),p2=rint(1,9)*5;const bad=rint(0,1);
   let P=P1+P2,ps=p1+p2;const okP=P,okps=ps;if(bad===0)P+=1;else ps+=10;
   const steps=[`Pounds: £${P1} + £${P2} = £${P}.`,`Pence: ${p1}p + ${p2}p = ${ps}p.`];if(ps>=100)steps.push(`${ps}p is £1${ps>100?` and ${ps-100}p`:''}.`);steps.push(`Altogether ${money(P*100+ps)}.`);
   return spot(`${money(P1*100+p1)} + ${money(P2*100+p2)}`,steps,bad,bad===0?`Step 1 is wrong: £${P1} + £${P2} = £${okP}, not £${P}. The steps after it follow on correctly from that mistake.`:`Step 2 is wrong: ${p1}p + ${p2}p = ${okps}p, not ${ps}p. The steps after it follow on correctly from that mistake.`)}]});

/* ---------- Change from £5 (Year 3) ---------- */
const KC5='L:f-mo:Change from £5';
const c5Cost=it=>{const m=strip(it.big).match(/£(\d+)(?: and (\d+)p)?/);return m?+m[1]*100+(+m[2]||0):NaN};
const c5Walk=it=>{const cost=c5Cost(it),np=Math.ceil(cost/100)*100,ch=500-cost;
 const pre=np<500?[b(`Count on from the price, ${money(cost)}, to the next whole pound, £${np/100}. How many pence is that?`,V.chips([`${money(cost)} → £${np/100}`,`£${np/100} → £5`])),
   b(`Then count on in pounds from £${np/100} to £5. Add the two jumps together. Careful: the first jump is less than £1, so it is pence.`)]
  :[b(`Count on from the price, ${money(cost)}, to £5. How many pence is that?`,V.chips([`${money(cost)} → £5`])),b('Careful: £5 is the next whole pound, so the change is less than £1. It is all pence.')];
 return[...pre,rv(np<500?`${money(cost)} to £${np/100} is ${np-cost}p. £${np/100} to £5 is £${(500-np)/100}. ${np-cost}p and £${(500-np)/100} make ${money(ch)}. The change is ${money(ch)}. Check: ${money(cost)} and ${money(ch)} make £5.`
  :`${money(cost)} to £5 is ${ch}p. The change is ${money(ch)}. Check: ${money(cost)} and ${money(ch)} make £5.`)]};
T.fix(KC5,{
 lesson:ex=>{ex=freshEx(KC5,ex);const ec=ex?c5Cost(ex):0;const w=ec===240?260:240;const np=Math.ceil(w/100)*100;
  const out=[b('To find the change from £5, count on from the price to the next whole pound. Then count on in pounds to £5. Add the two jumps.'),
   b(`A toy costs ${money(w)}. ${money(w)} to £${np/100} is ${np-w}p. £${np/100} to £5 is £${(500-np)/100}. ${np-w}p and £${(500-np)/100} make ${money(500-w)} change.`,V.chips([`${money(w)} → £${np/100}: ${np-w}p`,`£${np/100} → £5: £${(500-np)/100}`]))];
  if(ex){out.push(c5Walk(ex)[0]);out.push(tapCh(ex,'Your turn! How much change?'))}return out},
 walk:c5Walk,
 cue:it=>{const cost=c5Cost(it),np=Math.ceil(cost/100)*100;return np<500?`Count on from ${money(cost)} to £${np/100}, then on to £5.`:`Count on from ${money(cost)} to £5.`},
 why:[...T.mcs([['Costs £3 and 80p. You pay £5. What is the first jump?','20p, up to £4',['80p, up to £4','£1, up to £5'],'From £3 and 80p, 20p more makes £4, because 80p and 20p make 100p, which is £1.'],
  ['How can you check your change from £5?','Add the change to the price: it should make £5',['Take the change away from £5','Check the change is less than £1'],'Price + change = what you paid. £3 and 30p and £1 and 70p make £5, so £1 and 70p change is right.']]),
  ()=>{const cost=rint(1,3)*100+rint(2,18)*5,np=Math.ceil(cost/100)*100;const bad=rint(0,1);let x=np-cost,y=(500-np)/100;const ox=x,oy=y;if(bad===0)x=x>50?x-10:x+10;else y+=1;
   const steps=[`${money(cost)} to £${np/100} is ${x}p.`,`£${np/100} to £5 is £${y}.`,`${x}p and £${y} make ${money(y*100+x)}.`];
   return spot(`Costs ${money(cost)}. Pay £5.`,steps,bad,bad===0?`Step 1 is wrong: ${money(cost)} to £${np/100} is ${ox}p, not ${x}p. The steps after it follow on correctly from that mistake.`:`Step 2 is wrong: £${np/100} to £5 is £${oy}, not £${y}. The step after it follows on correctly from that mistake.`)}]});

/* ---------- Money with decimals (Year 4) ---------- */
const KMD='L:f-mo:Money with decimals';
/* a column with £ and the decimal point shown; full=false leaves the answer row empty */
const mcol=(a,c,op,full)=>{const r=op==='+'?a+c:a-c;const n=Math.max(String(a).length,String(c).length,String(r).length);
 const D=x=>String(x).padStart(n,' ').split('');const da=D(a),db=D(c),dr=full?D(r):Array(n).fill(' '),mark=Array(n).fill(' ');
 if(op==='+'&&full){let cy=0;for(let i=n-1;i>=0;i--){const s=(+da[i]||0)+(+db[i]||0)+cy;cy=s>=10?1:0;if(cy&&i>0)mark[i-1]='1'}}
 const cells=(arr,dot,cls='')=>arr.map((v,i)=>`<td class="${cls}">${v===' '?'':v}${i===n-3&&v!==' '?dot:''}</td>`).join('');
 return `<table class="tv-col"><tr><td></td><td></td>${cells(mark,'','cy')}</tr><tr><td></td><td>£</td>${cells(da,'.')}</tr><tr><td>${op==='+'?'+':'−'}</td><td>£</td>${cells(db,'.')}</tr><tr class="ln"><td></td><td>${full?'£':''}</td>${cells(dr,full?'.':'')}</tr></table>`};
const mdParse=it=>{const [x,y]=N(it.big);return{add:/\+/.test(it.big),xa:Math.round(x*100),ya:Math.round(y*100)}};
const mdWalk=it=>{const {add,xa,ya}=mdParse(it);
 if(add){const px=xa%100,py=ya%100,Px=Math.floor(xa/100),Py=Math.floor(ya/100),ps=px+py;
  return[b('Line up the decimal points, so pence are under pence and pounds are under pounds.',mcol(xa,ya,'+',false)),
   b(`Add the pence first: ${px}p + ${py}p. If that makes 100p or more, write the pence left over after the point and carry £1 into the pounds.`),
   b(`Then add the pounds: £${Px} + £${Py}, and £1 more if you carried one. Careful: the carried £1 is the step people often forget.`),
   rv(`Pence: ${px}p + ${py}p = ${ps}p${ps>=100?`, which is £1 and ${ps-100}p, so carry £1`:''}. Pounds: £${Px} + £${Py}${ps>=100?' + £1':''} = £${Px+Py+(ps>=100?1:0)}. So ${dm(xa)} + ${dm(ya)} = ${dm(xa+ya)}.`,mcol(xa,ya,'+',true))]}
 const pay=xa,cost=ya,np=Math.ceil(cost/100)*100,ch=pay-cost;
 const pre=np>cost?[b(`Count on from the price, ${dm(cost)}, to the next whole pound, ${dm(np)}. How many pence is that?`,V.chips([`${dm(cost)} → ${dm(np)}`,...(np<pay?[`${dm(np)} → ${dm(pay)}`]:[])])),
   b(np<pay?`Then count on in pounds from ${dm(np)} to ${dm(pay)}, and add the two jumps. Careful: the first jump is pence, so it goes after the decimal point.`:'That is all the way to what you paid. Careful: pence go after the decimal point.')]
  :[b(`${dm(cost)} is a whole number of pounds. Count on in pounds to ${dm(pay)}.`),b('Careful: there are no pence to count, so the two digits after the point are 00.')];
 return[...pre,rv(np>cost?`${dm(cost)} to ${dm(np)} is ${np-cost}p.${np<pay?` ${dm(np)} to ${dm(pay)} is £${(pay-np)/100}. ${np-cost}p and £${(pay-np)/100} make ${dm(ch)}.`:''} The change is ${dm(ch)}.`:`${dm(cost)} to ${dm(pay)} is £${ch/100}. The change is ${dm(ch)}.`)]};
T.fix(KMD,{
 lesson:ex=>{ex=freshEx(KMD,ex);const eb=ex?strip(ex.big):'';
  const [a1,a2]=eb==='£3.47 + £2.85'?[358,276]:[347,285];const c1=eb==='£10.00 − £6.45'?655:645,p1=1000,n1=Math.ceil(c1/100)*100;const s=a1+a2,ps=a1%100+a2%100;
  const out=[b('Pounds and pence can be written with a decimal point: £4.25 means 4 pounds and 25 pence. The two digits after the point are always the pence.'),
   b(`${dm(a1)} + ${dm(a2)}: line up the points. Pence: ${a1%100}p + ${a2%100}p = ${ps}p${ps>=100?`, which is £1 and ${ps-100}p: write ${String(ps-100).padStart(2,'0')} after the point and carry £1`:''}. Pounds: £${Math.floor(a1/100)} + £${Math.floor(a2/100)}${ps>=100?' + £1':''} = £${Math.floor(s/100)}. So ${dm(s)}.`,mcol(a1,a2,'+',true)),
   b(`Change from ${dm(p1)} for ${dm(c1)}: count on. ${dm(c1)} to ${dm(n1)} is ${n1-c1}p. ${dm(n1)} to ${dm(p1)} is £${(p1-n1)/100}. So the change is ${dm(p1-c1)}.`,V.chips([`${dm(c1)} → ${dm(n1)}: ${n1-c1}p`,`${dm(n1)} → ${dm(p1)}: £${(p1-n1)/100}`]))];
  if(ex){out.push(mdWalk(ex)[0]);out.push(tapCh(ex,'Your turn! Which is the answer?'))}return out},
 walk:mdWalk,
 cue:it=>{const {add,xa,ya}=mdParse(it);if(add)return 'Line up the points. Add the pence (carry £1 if they make 100p or more), then add the pounds.';const np=Math.ceil(ya/100)*100;return np>ya?`Count on from ${dm(ya)} to ${dm(np)}, then on to ${dm(xa)}.`:`Count on in pounds from ${dm(ya)} to ${dm(xa)}.`},
 why:[...T.mcs([['What does £4.07 mean?','4 pounds and 7 pence',['4 pounds and 70 pence','47 pence'],'The two digits after the point are the pence. 07 is 7p, so £4.07 is 4 pounds and 7 pence.'],
  ['£2.60 + £1.50: the pence make 110p. What do you write?','10p, and carry £1 into the pounds',['110p after the point','Nothing: start again'],'110p is £1 and 10p. Only two digits fit after the point, so write 10 and carry the £1: £2 + £1 + £1 = £4, so £4.10.']]),
  ()=>{let xa,ya;do{xa=rint(105,995);ya=rint(105,995)}while(xa%100+ya%100<110||xa%100+ya%100>189);const px=xa%100,py=ya%100,Px=Math.floor(xa/100),Py=Math.floor(ya/100);const bad=pick([0,2]);
   let ps=px+py,P=Px+Py+1;const ops=ps,oP=P;if(bad===0)ps+=10;else P+=1;const two=String(ps-100).padStart(2,'0');
   const st=[`Pence: ${px}p + ${py}p = ${ps}p.`,`${ps}p is £1 and ${ps-100}p: write ${two} after the point and carry £1.`,`Pounds: £${Px} + £${Py} + £1 carried = £${P}.`,`So the answer is £${P}.${two}.`];
   return spot(`${dm(xa)} + ${dm(ya)}`,st,bad,bad===0?`Step 1 is wrong: ${px}p + ${py}p = ${ops}p, not ${ps}p. The steps after it follow on correctly from that mistake.`:`Step 3 is wrong: £${Px} + £${Py} + £1 = £${oP}, not £${P}. The step after it follows on correctly from that mistake.`)}]});

/* ---------- Money problems with decimals (Year 5) ---------- */
const KMP='L:f-mo:Money problems with decimals';
const mpParse=it=>{const n=N(it.big);const k=n[0],eP=Math.round(n[1]*100);const pm=ln(it).match(/pay £(\d+)/);return{k,eP,P:Math.floor(eP/100),pp:eP%100,tot:k*eP,pay:pm?+pm[1]*100:0}};
const mpTotal=(k,P,pp)=>`${k} × £${P} = £${k*P}${pp?`, and ${k} × ${pp}p = ${k*pp}p${k*pp>=100?`, which is ${dm(k*pp)}`:''}. £${k*P} + ${pf(k*pp)} = ${dm(k*(P*100+pp))}`:''}`;
const mpWalk=it=>{const {k,eP,P,pp,tot,pay}=mpParse(it);
 if(!pay)return[b(`Split ${dm(eP)} into pounds and pence: £${P}${pp?` and ${pp}p`:''}.`),
  b(`Multiply each part by ${k}: ${k} × £${P}${pp?`, and ${k} × ${pp}p`:''}. Then add the parts. If the pence come to 100p or more, change them into pounds and pence first.`),
  b(`Careful: multiply by ${k}. Do not add ${k}.`),
  rv(`${mpTotal(k,P,pp)}. So ${k} ribbons cost ${dm(tot)}.`)];
 const np=Math.ceil(tot/100)*100;
 return[b(`Step 1: find the total cost, ${k} × ${dm(eP)}. Split it: ${k} × £${P}${pp?` and ${k} × ${pp}p`:''}, then add the parts.`),
  b(`Step 2: find the change by counting on from the total to £${pay/100}: first to the next whole pound, then on to £${pay/100}.`),
  b('Careful: the total cost is not the answer. The question asks for the change.'),
  rv(`Step 1: ${mpTotal(k,P,pp)}. The total is ${dm(tot)}. Step 2: ${np>tot?`${dm(tot)} to ${dm(np)} is ${np-tot}p${np<pay?`, and ${dm(np)} to ${dm(pay)} is £${(pay-np)/100}`:''}`:`${dm(tot)} to ${dm(pay)} is £${(pay-tot)/100}`}. So the change is ${dm(pay-tot)}.`)]};
T.fix(KMP,{
 lesson:ex=>{ex=freshEx(KMP,ex);const e=ex?mpParse(ex):{};const [k,eP]=e.k===3&&e.eP===245?[4,185]:[3,245];const tot=k*eP,np=Math.ceil(tot/100)*100,pay=1000;
  const out=[b('Some money problems take two steps. Step 1: multiply to find the total cost. Step 2: count on from the total to what you paid, to find the change.'),
   b(`${k} tickets cost ${dm(eP)} each. Step 1: ${mpTotal(k,Math.floor(eP/100),eP%100)}.`,V.chips([`${k} × £${Math.floor(eP/100)} = £${k*Math.floor(eP/100)}`,`${k} × ${eP%100}p = ${pf(k*(eP%100))}`])),
   b(`You pay £10. Step 2: ${dm(tot)} to ${dm(np)} is ${np-tot}p, and ${dm(np)} to £10.00 is £${(pay-np)/100}. So the change is ${dm(pay-tot)}.`,V.chips([`${dm(tot)} → ${dm(np)}`,`${dm(np)} → £10.00`]))];
  if(ex){out.push(mpWalk(ex)[0]);out.push(tapCh(ex,'Your turn! Which is the answer?'))}return out},
 walk:mpWalk,
 cue:it=>{const {k,eP,pay}=mpParse(it);return pay?`Step 1: ${k} × ${dm(eP)} for the total. Step 2: count on from that total to £${pay/100}.`:`Multiply the pounds and the pence by ${k}, then add them.`},
 why:[...T.mcs([['4 tickets cost £2.30 each. You pay £10. What do you work out first?','The total cost: 4 × £2.30',['£10 − £2.30','£10 ÷ 4'],'You need the total cost before you can find the change: 4 × £2.30 = £9.20, then £10.00 − £9.20 = 80p.'],
  ['What is 3 × 45p?','£1.35',['£0.135','£13.50'],'3 × 45 = 135, so it is 135p. 100p is £1, so 135p is £1 and 35p, written £1.35.']]),
  ()=>{let k,eP;do{k=rint(3,6);eP=rint(125,695)}while(eP%100<5);const P=Math.floor(eP/100),pp=eP%100;let pay=(Math.floor(k*eP/1000)+1)*1000;const bad=rint(0,2);
   let a=k*P,c=k*pp;const oa=a,oc=c;if(bad===0)a+=1;if(bad===1)c+=10;let t=a*100+c;const ot=t;if(bad===2)t+=100;if(t>=pay)pay+=1000;
   const st=[`${k} × £${P} = £${a}.`,`${k} × ${pp}p = ${c}p.`,`Total: £${a} + ${pf(c)} = ${dm(t)}.`,`Change from £${pay/100}: ${dm(pay)} − ${dm(t)} = ${dm(pay-t)}.`];
   return spot(`${k} tickets at ${dm(eP)} each. Pay £${pay/100}.`,st,bad,bad===0?`Step 1 is wrong: ${k} × £${P} = £${oa}, not £${a}. The steps after it follow on correctly from that mistake.`:bad===1?`Step 2 is wrong: ${k} × ${pp}p = ${oc}p, not ${c}p. The steps after it follow on correctly from that mistake.`:`Step 3 is wrong: £${a} + ${pf(c)} = ${dm(ot)}, not ${dm(t)}. The step after it follows on correctly from that mistake.`)}]});

/* ======================= Number Tower (f-wm) ======================= */

/* ---------- Story sums: adding and taking away (Year 1) ---------- */
const KST='L:f-wm:Story sums: adding and taking away';
const stKind=s=>/rest are/.test(s)?['rest']:/gives her/.test(s)?['add','Mum gives her more stickers, so she has more. We add.','Mum gives her more, so add']
 :/hop in/.test(s)?['add','More bunnies hop in, so there are more. We add.','More hop in, so add']:/altogether/.test(s)?['add','"Altogether" means put the two groups together. We add.','Altogether means add']
 :/more\. How many pages/.test(s)?['add','She reads more pages, so the number of pages gets bigger. We add.','More pages, so add']
 :/fly away/.test(s)?['sub','Some ducks fly away, so there are fewer. We take away. Careful: do not add the ones that flew away.','Some fly away, so take away']
 :/were eaten/.test(s)?['sub','Some are eaten, so there are fewer left. We take away. Careful: do not add the ones that were eaten.','Some were eaten, so take away']
 :/She ate/.test(s)?['sub','She eats some, so there are fewer left. We take away. Careful: do not add the ones she ate.','She ate some, so take away']
 :/went home/.test(s)?['sub','Some children go home, so fewer stay. We take away. Careful: do not add the ones who went home.','Some went home, so take away']:['add','The number gets bigger, so we add.','Bigger, so add'];
const stWalk=it=>{const s=ln(it),[x,y]=N(s),a=+A(it);const k=stKind(s);
 if(k[0]==='rest')return[b(`${x} beads altogether, and ${y} of them are pink. The rest are blue.`,V.bar([{v:y,label:`${y} pink`},{v:Math.max(1,x-y),label:'blue ?'}],`${x}`)),
  b(`Take the pink beads away from all the beads, and the blue ones are left. Start at ${x} and count back ${y}.`,V.nl(0,20,[],{marks:[x]})),
  rv(`${x}, then ${range(x-1,a).join(', ')}. ${x} − ${y} = ${a}. ${a} beads are blue.`,V.nl(0,20,[[x,a]],{marks:[x]}))];
 if(k[0]==='add')return[b(k[1]),b(`Start at ${x} and count on ${y}: say one number for each one that is added.`,V.nl(0,20,[],{marks:[x]})),
  rv(`${x}, then ${range(x+1,a).join(', ')}. ${x} + ${y} = ${a}.`,V.nl(0,20,[[x,a]],{marks:[x]}))];
 return[b(k[1]),b(`Start at ${x} and count back ${y}: say one number for each one that goes.`,V.nl(0,20,[],{marks:[x]})),
  rv(`${x}, then ${range(x-1,a).join(', ')}. ${x} − ${y} = ${a}. ${a} are left.`,V.nl(0,20,[[x,a]],{marks:[x]}))]};
T.fix(KST,{
 lesson:ex=>{ex=freshEx(KST,ex);const ea=ex?+A(ex):-1;
  const ad=[[6,3],[5,2]].find(p=>p[0]+p[1]!==ea),sb=[[10,4],[11,3]].find(p=>p[0]-p[1]!==ea),rs=[[8,5],[9,5]].find(p=>p[0]-p[1]!==ea);
  const out=[b('Read the story and ask: are more coming, or are two groups put together? Then add. Are some going away? Then take away.'),
   b(`${ad[0]} frogs sit on a log, and ${ad[1]} more jump on. More are coming, so add: ${ad[0]}, then ${range(ad[0]+1,ad[0]+ad[1]).join(', ')}. ${ad[0]} + ${ad[1]} = ${ad[0]+ad[1]} frogs.`,V.emo('🐸',ad[0]+ad[1])),
   b(`${sb[0]} apples are in a bowl, and ${sb[1]} are eaten. Fewer now, so take away: ${sb[0]}, then ${range(sb[0]-1,sb[0]-sb[1]).join(', ')}. ${sb[0]} − ${sb[1]} = ${sb[0]-sb[1]} apples.`,V.emo('🍎',sb[0],{fade:sb[0]-sb[1]})),
   b(`${rs[0]} balloons: ${rs[1]} are red and the rest are yellow. Take the red ones away from all of them: ${rs[0]} − ${rs[1]} = ${rs[0]-rs[1]} yellow balloons.`,V.bar([{v:rs[1],label:`${rs[1]} red`},{v:rs[0]-rs[1],label:`${rs[0]-rs[1]} yellow`}],`${rs[0]}`))];
  if(ex){out.push(stWalk(ex)[0]);out.push(tapCh(ex,'Your turn! Which is the answer?',{big:false}))}return out},
 walk:stWalk,
 cue:it=>{const s=ln(it),[x,y]=N(s);const k=stKind(s);return k[0]==='rest'?`Take the ${y} pink beads away from all ${x} to find the blue ones.`:k[0]==='add'?`${k[2]}: start at ${x} and count on ${y}.`:`${k[2]}: start at ${x} and count back ${y}.`},
 why:T.mcs([['Some birds fly away. Do we add or take away?','Take away',['Add'],'Flying away makes the group smaller, so we take away.'],
  ['More bunnies hop in. Do we add or take away?','Add',['Take away'],'Hopping in makes the group bigger, so we add.'],
  ['{KID} has 7 beads. 4 are red and the rest are blue. How do we find the blue ones?','Take away: 7 − 4',['Add: 7 + 4','Count all the beads: 7'],'7 is all the beads. Take away the red ones and the blue ones are left: 7 − 4 = 3.']])});

/* ---------- Fact families: + and − (Year 2) ---------- */
const KFF='L:f-wm:Fact families: + and −';
const ffWalk=it=>{const s=ln(it);const [a,c,t]=N(it.big);const bar=V.bar([{v:a,label:String(a)},{v:c,label:String(c)}],`${t}`);
 if(/Which take away would check/.test(s))return[b(`Take away undoes adding. In ${a} + ${c} = ${t}, which number is the total?`,bar),
   b('Look at each choice. Does it start from the total? Does it take away? Does it land back on one of the parts?'),
   rv(`${t} − ${c} = ${a}: it starts from the total, takes away ${c}, and lands back on ${a}. So the check is ${t} − ${c}.`,bar)];
 if(/Which one belongs/.test(s))return[b(`The family is ${a}, ${c} and ${t}. Which is the total?`,bar),
   b('Check each choice: is it a true fact? A take away must start with the total, and an add must make the total.'),
   rv(`${t} − ${c} = ${a} is true, so it belongs. ${c} − ${t} starts with a part, not the total, and ${a} + ${t} makes more than ${c}.`,bar)];
 const q=(s.match(/So what is (.*)\?/)||[])[1]||'it';const sub=/take away/.test(q);const p=N(q)[1];
 return[b(`${a} + ${c} = ${t}. ${t} is the total, and ${a} and ${c} are the two parts.`,bar),
  b(sub?`${q}: you start at the total, ${t}, and take away the part ${p}. Which part is left? You do not need to work out a new sum.`:`${q}: the same two parts, added the other way round. Does the total change?`),
  rv(sub?`${t} − ${p} = ${A(it)}, because ${a} + ${c} = ${t}. So ${q} is ${A(it)}.`:`${c} + ${a} = ${t}, the same total. So ${q} is ${A(it)}.`,bar)]};
T.fix(KFF,{
 lesson:ex=>{ex=freshEx(KFF,ex);const en=ex?N(ex.big):[];const [p,q]=[15,9,24].some(x=>en.includes(x))?[16,8]:[15,9];
  const out=[b('Three numbers make a fact family. If 3 + 4 = 7, then 4 + 3 = 7, 7 − 4 = 3 and 7 − 3 = 4. The biggest number is the total. A take away always starts with the total.',V.chips(['3 + 4 = 7','4 + 3 = 7','7 − 4 = 3','7 − 3 = 4'])),
   b(`To check ${p} + ${q} = ${p+q}, start at the total and take away one part: ${p+q} − ${q} = ${p}. We are back at ${p}, so the adding was right.`,V.bar([{v:p,label:String(p)},{v:q,label:String(q)}],`${p+q}`))];
  if(ex){out.push(ffWalk(ex)[0]);out.push(tapCh(ex,'Your turn! Which is the answer?'))}return out},
 walk:ffWalk,
 cue:it=>{const s=ln(it);const t=N(it.big)[2];return /check/.test(s)?'Adding is undone by taking away. Which take away gets back to a part?':/belongs/.test(s)?'Which fact uses the same three numbers and is true?':`${t} is the total. Use the fact family: no new sum needed.`},
 why:T.mcs([['Why does taking away check adding?','Taking away undoes adding',['Taking away is quicker','They give the same answer'],'If 30 + 12 = 42, then 42 − 12 takes us back to 30.'],
  ['Which belongs in the same fact family as 5 + 7 = 12?','12 − 7 = 5',['7 − 5 = 12','5 + 12 = 7'],'The biggest number, 12, is the total, so a take away starts with 12.'],
  ['23 + 15 = 38. So what is 38 − 15?','23',['53','15'],'23, 15 and 38 are a fact family. 38 − 15 undoes adding 15, so it takes us back to 23. No new sum is needed.']])});

/* ---------- column methods (Years 3 and 4) ---------- */
const PV=['ones','tens','hundreds','thousands','ten thousands'],PS=['one','ten','hundred','thousand','ten thousand'];
const digs=(x,n)=>String(x).padStart(n,' ').split('').map(v=>v===' '?null:+v);
/* adding: one entry per column, ones first. slip = {col, d}: that column's sum is d out (spot the mistake); later columns follow on from what was written */
function addCols(a,c,slip){const n=Math.max(String(a).length,String(c).length);const da=digs(a,n),db=digs(c,n);const out=[];let cy=0;
 for(let i=n-1;i>=0;i--){const p=n-1-i;const terms=[da[i],db[i]].filter(v=>v!==null);let s=terms.reduce((x,v)=>x+v,0)+cy;if(slip&&slip.col===p)s=Math.max(0,s+slip.d);
  const top=i===0,many=terms.length+(cy?1:0)>=2;
  const lead=many?`${Cap(PV[p])}: ${[...terms,...(cy?[cy]:[])].join(' + ')} = ${s}${cy?', counting the 1 carried':''}.`:`${Cap(PV[p])}: just ${s}.`;
  out.push({p,many,txt:s>=10&&!top?`${lead} Write ${s-10} and carry 1 into the ${PV[p+1]}.`:`${lead} Write ${s}.`,write:s>=10&&!top?s-10:s});cy=s>=10&&!top?1:0}
 return out}
function subCols(a,c,slip){const n=String(a).length;const x=digs(a,n).map(v=>v||0),y=digs(c,n).map(v=>v||0);const out=[];
 for(let i=n-1;i>=0;i--){const p=n-1-i;let t='';
  if(x[i]<y[i]){let j=i-1;while(j>=0&&x[j]===0)j--;const was=x[i];
   if(j===i-1)t=`${Cap(PV[p])}: ${was} − ${y[i]}? ${was} is too small, so exchange 1 ${PS[p+1]} for 10 ${PV[p]}: the ${PV[p+1]} digit ${x[j]} becomes ${x[j]-1}, and ${was} becomes ${was+10}. `;
   else{const zs=range(j+1,i-1).map(k=>PV[n-1-k]).reverse();t=`${Cap(PV[p])}: ${was} − ${y[i]}? ${was} is too small, and the ${zs[0]} digit is 0, so exchange from the ${PV[n-1-j]}: ${x[j]} becomes ${x[j]-1}, the 0 in the ${listAnd(zs)} becomes 10 and then gives 1 away, leaving 9, and ${was} becomes ${was+10}. `}
   x[j]--;for(let k=j+1;k<i;k++)x[k]=9;x[i]+=10}
  const d0=x[i]-y[i];let d=d0;if(slip&&slip.col===p){d=d0+slip.d;if(d<0||d>9)d=d0-slip.d}
  out.push({p,many:true,txt:`${t||Cap(PV[p])+': '}${x[i]} − ${y[i]} = ${d}.${i===0&&d===0&&n>1?' Nothing to write at the front.':''}`,write:d})}
 return out}
const colsTxt=cols=>cols.map(c=>c.txt).join(' ');
const colAnswer=cols=>+cols.slice().reverse().map(c=>c.write).join('');
const lineUp=n=>`Line up the digits: ones under ones, tens under tens${n>=3?', hundreds under hundreds':''}${n>=4?', thousands under thousands':''}.`;
const nextCols=n=>n<3?'Then do the tens':`Then do the tens, then the hundreds${n>=4?', then the thousands':''}`;
function colWalk(a,c,op){const r=op==='+'?a+c:a-c;const n=String(Math.max(a,c)).length;const da=digs(a,n),db=digs(c,n);const x=da[n-1],y=db[n-1]||0;
 const first=op==='+'?`Start with the ones: ${x} + ${y}. If a column makes 10 or more, write its ones digit and carry 1 into the next column.`
  :x>=y?`Start with the ones: ${x} − ${y}. The top digit is not smaller, so you can just take away.`
  :`Start with the ones: ${x} − ${y}? The top digit is too small, so exchange 1 from the column on its left${(da[n-2]||0)===0?'. That column is 0, so go further left first':''}.`;
 return[b(lineUp(n),V.col(a,c,op,0)),b(first,V.col(a,c,op,0)),
  b(op==='+'?`${nextCols(n)} the same way. Careful: remember to add any 1 you carried.`:`${nextCols(n)} the same way, exchanging whenever the top digit is too small. Careful: never take the top digit away from the bottom one.`),
  rv(`${colsTxt(op==='+'?addCols(a,c):subCols(a,c))} So ${a} ${op==='+'?'+':'−'} ${c} = ${r}.`,V.col(a,c,op))]}
/* spot the mistake for a column sum */
const colMistake=(key,op)=>()=>{const gen=T.genFor(key);let a,c,ok,k=0;do{let it;do{it=gen()}while(!it||it.__why);[a,c]=N(it.big);ok=op==='+'?addCols(a,c):subCols(a,c);k++}while(ok.filter(x=>x.many).length<2&&k<30);
 const cand=ok.filter(x=>x.many).map(x=>x.p);const col=pick(cand);const cols=op==='+'?addCols(a,c,{col,d:pick([1,-1])}):subCols(a,c,{col,d:pick([1,-1])});
 const st=[...cols.map(x=>x.txt),`So the answer is ${colAnswer(cols)}.`];
 return spot(`${a} ${op==='+'?'+':'−'} ${c}`,st,col,`Step ${col+1} is wrong. It should say: ${ok[col].txt} The steps after it follow on correctly from that mistake.`)};
const colTap=(a,c,op)=>{const r=op==='+'?a+c:a-c;const n=String(Math.max(a,c)).length;const da=digs(a,n).map(v=>v||0),db=digs(c,n).map(v=>v||0);
 const slip=+da.map((v,i)=>op==='+'?(v+db[i])%10:Math.abs(v-db[i])).join('');return tapNum(`${a} ${op==='+'?'+':'−'} ${c}`,r,[slip,r+10,r-10,r+100],V.col(a,c,op,0))};
const colWhyAdd=T.mcs([['Why do we start the column method with the ones?','So we can carry into the next column',['Because the ones are the biggest','It does not matter where we start'],'Carrying moves a ten into the column on the left, so the ones must be done first.'],
 ['In column adding the ones make 13. What do we write?','Write 3 and carry 1 ten',['Write 13 in the ones','Write 1 and carry 3'],'13 is 1 ten and 3 ones: the 3 stays in the ones, and the 1 ten moves to the tens column.'],
 ['Why must the digits line up in columns?','So we add ones to ones and tens to tens',['So it looks tidy','So the answer is bigger'],'Each column is a place value. Mixing them up gives the wrong answer.']]);
const colWhySub=T.mcs([['In column taking away the top digit is too small. What do we do?','Exchange 1 from the next column for 10',['Take the top digit from the bottom one instead','Write 0 in that column'],'Exchanging keeps the number the same but gives that column 10 more, so the take away works.'],
 ['Does exchanging 1 ten for 10 ones change the number?','No: the number stays the same',['Yes: it gets 9 bigger','Yes: it gets 10 smaller'],'1 ten is worth 10 ones, so we just write the same amount a different way.']]);
const colUnit=(key,op,intro,worked,o={})=>{T.fix(key,{
 lesson:ex=>{ex=freshEx(key,ex);const [ea,ec]=ex?N(ex.big):[0,0];const [wa,wc]=worked.find(w=>w[0]!==ea||w[1]!==ec);const r=op==='+'?wa+wc:wa-wc;
  const out=[b(intro),...(o.pre||[]),b(`${wa} ${op==='+'?'+':'−'} ${wc}. ${colsTxt(op==='+'?addCols(wa,wc):subCols(wa,wc))} So ${wa} ${op==='+'?'+':'−'} ${wc} = ${r}.`,V.col(wa,wc,op))];
  if(ex)out.push(colTap(ea,ec,op));return out},
 walk:it=>{const [a,c]=N(it.big);return colWalk(a,c,op)},
 cue:it=>{const [a,c]=N(it.big);const x=a%10,y=c%10;return op==='+'?`Start with the ones: ${x} + ${y}. Carry 1 when a column makes 10 or more.`:`Start with the ones: ${x} − ${y}. If the top digit is too small, exchange from the next column.`},
 ans:it=>{const [a,c]=N(it.big);return String(op==='+'?a+c:a-c)},
 why:[...(op==='+'?colWhyAdd:colWhySub),...(o.why||[]),colMistake(key,op)]});if(o.noAns)T.U[key].noAns=true};
colUnit('L:f-wm:Column adding','+','Column adding: line up the digits. Add the ones first, then the tens, then the hundreds. If a column makes 10 or more, write its ones digit and carry 1 into the next column.',[[263,158],[274,159]],{noAns:true});
colUnit('L:f-wm:Column taking away','-','Column taking away: line up the digits and start with the ones. If the top digit is smaller than the bottom digit, exchange: take 1 from the column on its left, which gives this column 10 more.',[[435,172],[528,163]],{noAns:true});
colUnit('L:f-wm:Column adding with 4 digits','+','The same column method, with one more column: ones, tens, hundreds, then thousands. Carry 1 whenever a column makes 10 or more.',[[2475,1368],[3586,2457]]);
colUnit('L:f-wm:Column taking away with 4 digits','-','Start with the ones. If a top digit is too small, exchange 1 from the column on its left. If that column is 0, go further left first: the 0 becomes 10, gives 1 away, and leaves 9.',[[6203,2158],[7105,3268]],
 {pre:[b(`4352 − 1128. ${colsTxt(subCols(4352,1128))} So 4352 − 1128 = 3224.`,V.col(4352,1128,'-'))],
  why:T.mcs([['To work out 503 − 128, the ones need an exchange but the tens digit is 0. What do you do?','Exchange 1 hundred into 10 tens, then 1 ten into 10 ones',['Take 3 away from 8 instead','Write 0 and move on'],'The tens have nothing to give, so first change 1 hundred into 10 tens. Then give 1 of those tens to the ones: 503 becomes 4 hundreds, 9 tens and 13 ones.']])});

/* ---------- Two-digit times one-digit: the grid method (Year 3) ---------- */
const KGM='L:f-wm:Two-digit times one-digit';
const gridPic=(t,o,k,p1,p2)=>V.table([['×',String(t),String(o)],[String(k),p1===undefined?'?':String(p1),p2===undefined?'?':String(p2)]],{head:true,fs:30});
const gmWalk=it=>{const [a,k]=N(it.big);const t=a-a%10,o=a%10;
 return[b(o?`Split ${a} into tens and ones: ${t} and ${o}.`:`${a} is ${t/10} tens and 0 ones, so only the tens part counts.`,gridPic(t,o,k)),
  b(`Multiply each part by ${k}. For ${t} × ${k}, work out ${t/10} × ${k} and make it ten times bigger.${o?` Then work out ${o} × ${k}.`:''}`,gridPic(t,o,k)),
  b(o?'Then add the two parts together. Careful: add the parts. Do not just write their digits side by side.':'Careful: ten times bigger means the digits move one place to the left.'),
  rv(o?`${t} × ${k} = ${t*k} and ${o} × ${k} = ${o*k}. ${t*k} + ${o*k} = ${a*k}. So ${a} × ${k} = ${a*k}.`:`${t/10} × ${k} = ${t/10*k}, so ${t} × ${k} = ${t*k}. So ${a} × ${k} = ${a*k}.`,gridPic(t,o,k,t*k,o*k))]};
T.fix(KGM,{
 lesson:ex=>{ex=freshEx(KGM,ex);const [ea,ek]=ex?N(ex.big):[0,0];const [wa,wk]=ea===23&&ek===4?[26,3]:[23,4];const wt=wa-wa%10,wo=wa%10;
  const out=[b('The grid method: split the number into tens and ones. Multiply each part, then add the parts.'),
   b(`${wa} × ${wk}: ${wt} × ${wk} = ${wt*wk}, because ${wt/10} × ${wk} = ${wt/10*wk} and ${wt} is ten times ${wt/10}. ${wo} × ${wk} = ${wo*wk}. ${wt*wk} + ${wo*wk} = ${wa*wk}.`,gridPic(wt,wo,wk,wt*wk,wo*wk))];
  if(ex){const t=ea-ea%10,o=ea%10;out.push(tapNum(`${ea} × ${ek}`,ea*ek,[t*ek+o,ea*ek+10,ea*ek-10],gridPic(t,o,ek)))}return out},
 walk:gmWalk,
 cue:it=>{const [a,k]=N(it.big);const t=a-a%10,o=a%10;return o?`Split ${a} into ${t} and ${o}. Multiply each part by ${k}, then add.`:`${a} is ${t/10} tens: work out ${t/10} × ${k}, then make it ten times bigger.`},
 ans:it=>{const [a,k]=N(it.big);return String(a*k)},noAns:true,
 why:[...T.mcs([['Why do we split 34 into 30 and 4?','Tens and ones are easier to multiply on their own',['Because 34 is too big to write','So the answer is smaller'],'30 × 3 and 4 × 3 are facts we know: 90 and 12. Add them: 34 × 3 = 102.'],
  ['What is 40 × 3?','120',['12','43'],'4 × 3 = 12, and 40 is ten times 4, so 40 × 3 is ten times 12: 120.'],
  ['26 × 4: 20 × 4 = 80 and 6 × 4 = 24. What next?','Add them: 80 + 24 = 104',['Multiply them: 80 × 24','Keep only the bigger part: 80'],'26 is 20 and 6, so 26 × 4 is 20 × 4 and 6 × 4 together: 80 + 24 = 104.']]),
  ()=>{const k=pick([3,4,5,8]),t=rint(1,4)*10,o=rint(2,9);const a=t+o;const bad=rint(1,2);let p1=t*k,p2=o*k;const o1=p1,o2=p2;if(bad===1)p1+=10;else p2+=1;
   const st=[`Split ${a} into ${t} and ${o}.`,`${t} × ${k} = ${p1}.`,`${o} × ${k} = ${p2}.`,`${p1} + ${p2} = ${p1+p2}.`];
   return spot(`${a} × ${k}`,st,bad,bad===1?`Step 2 is wrong: ${t} × ${k} = ${o1}, not ${p1}. The step that adds the parts follows on correctly from that mistake.`:`Step 3 is wrong: ${o} × ${k} = ${o2}, not ${p2}. The step that adds the parts follows on correctly from that mistake.`)}]});

/* ---------- Check with the inverse (Year 4) ---------- */
const KCI='L:f-wm:Check with the inverse';
const ciWalk=it=>{const [a,c,s]=N(it.big);
 return[b(`${a} + ${c} = ${s}. The total is the biggest number, ${s}. ${a} and ${c} are the two parts.`,V.bar([{v:a,label:String(a)},{v:c,label:String(c)}],String(s))),
  b('A take-away check starts from the total and takes away one part. Look at each choice: does it start from the total, and is the number left the other part?'),
  b('Careful: the number left must be the part you did not take away. A check that adds, or starts with a part, undoes nothing.'),
  rv(`${s} − ${c} = ${a}: it starts from the total, takes away one part, ${c}, and leaves the other part, ${a}. So the check is ${s} − ${c} = ${a}.`)]};
T.fix(KCI,{
 lesson:ex=>{ex=freshEx(KCI,ex);const en=ex?N(ex.big):[];const [p,q]=en.includes(245)||en.includes(318)?[263,409]:[245,318];
  const out=[b('The inverse undoes a calculation. Taking away undoes adding. To check an add, take one part away from the total: you should get the other part back.'),
   b(`${p} + ${q} = ${p+q}. Check: work out ${p+q} − ${q}. It is ${p}, the other part, so the adding was right.`,V.chips([`${p} + ${q} = ${p+q}`,`${p+q} − ${q} = ${p} ✓`])),
   b(`If someone said ${p} + ${q} makes ${p+q+10}, the check finds the mistake: ${p+q+10} − ${q} = ${p+10}, not ${p}. So ${p+q+10} is wrong.`)];
  if(ex){out.push(ciWalk(ex)[0]);out.push(tapCh(ex,'Your turn! Which take-away checks it?'))}return out},
 walk:ciWalk,
 cue:it=>{const s=N(it.big)[2];return `Start with the total, ${s}. Take away one part: the other part must be left.`},
 why:T.mcs([['Ben says 356 + 287 makes 633. Check with 633 − 287. Is Ben right?','No: 633 − 287 = 346, not 356',['Yes: the check gives 356','You cannot check an add with a take away'],'Taking away undoes adding, so 633 − 287 should give back 356. It gives 346, so 633 is wrong. In fact 356 + 287 = 643.'],
  ['Why does taking away check adding?','Taking away undoes adding',['Taking away is quicker','They give the same answer'],'If 425 + 150 = 575, then 575 − 150 takes us back to 425.'],
  ['Which calculation checks 812 − 345 = 467?','467 + 345',['812 + 345','467 − 345'],'Adding undoes taking away: 467 + 345 should make 812 again. It does, so 812 − 345 = 467 is right.']])});

/* ---------- Two-step problems (Year 4) ---------- */
const KTS='L:f-wm:Two-step problems';
const tsWalk=it=>{const [a,c,d]=N(it.big);
 return[b(`Step one: ${c} lambs are born, so there are more. Add: ${a} + ${c}.`),
  b(`Step two: ${d} sheep are sold, so there are fewer. Take ${d} away from your step one answer, not from ${a}.`),
  b(`Careful: selling makes fewer, so do not add the ${d}.`),
  rv(`${a} + ${c} = ${a+c}. Then ${a+c} − ${d} = ${a+c-d}. There are ${A(it)} sheep now, counting the lambs, because lambs are young sheep.`)]};
T.fix(KTS,{
 lesson:ex=>{ex=freshEx(KTS,ex);
  const out=[b('Two-step problems: do one step at a time. Work out the first step, then use that answer in the second step.'),
   b('A library has 250 books. 120 new books arrive, then 75 are lent out. Step 1: more books arrive, so add: 250 + 120 = 370. Step 2: books are lent out, so take away from 370: 370 − 75 = 295.',V.steps(['250 + 120 = 370','370 − 75 = 295']))];
  if(ex){out.push(tsWalk(ex)[0]);out.push(tapCh(ex,'Your turn! Which is the answer?'))}return out},
 walk:tsWalk,
 cue:it=>{const [a,c,d]=N(it.big);return `First ${a} + ${c}. Then take ${d} away from that answer.`},
 why:[...T.mcs([['A farm has 200 sheep. 50 lambs are born, then 30 sheep are sold. Which shows the two steps?','200 + 50 = 250, then 250 − 30 = 220',['200 + 50 + 30 = 280','200 − 50 = 150, then 150 − 30 = 120'],'Born means more, so add first. Sold means fewer, so take away from the first answer: 220.'],
  ['In a two-step problem, what do you use in the second step?','The answer from the first step',['The first number in the question','A new number you guess'],'Step two carries on from where step one finished: in 20 + 5 − 3, you take 3 from 25, not from 20.']]),
  ()=>{const a=rint(120,480),c=rint(50,200),d=rint(20,150);const bad=rint(0,1);let X=a+c;const oX=X;if(bad===0)X+=pick([10,-10]);let Y=X-d;const oY=Y;if(bad===1)Y+=pick([10,-10]);
   const st=[`Step 1: lambs are born, so add. ${a} + ${c} = ${X}.`,`Step 2: sheep are sold, so take away. ${X} − ${d} = ${Y}.`,`So there are ${Y} sheep now.`];
   return spot(`A farm has ${a} sheep. ${c} lambs are born, then ${d} sheep are sold.`,st,bad,bad===0?`Step 1 is wrong: ${a} + ${c} = ${oX}, not ${X}. Step 2 follows on correctly from that mistake.`:`Step 2 is wrong: ${X} − ${d} = ${oY}, not ${Y}.`)}]});

/* ---------- Times 0, times 1 and divide by 1 (Year 4) ---------- */
const KT0='L:f-wm:Times 0, times 1 and divide by 1';
const t0Parse=it=>{const e=strip(it.big);return{n:N(e)[0],z:/× 0$/.test(e),d:/÷/.test(e)}};
const t0Walk=it=>{const {n,z,d}=t0Parse(it);
 if(z)return[b(`${n} × 0 means 0 groups of ${n}.`),b('Careful: times 0 does not leave the number the same. How many are there in no groups at all?'),rv(`No groups means nothing at all: ${n} × 0 = 0.`)];
 if(d)return[b(`${n} ÷ 1 means sharing ${n} into just 1 group.`),b('Careful: the answer is not 1. If there is only one group, how many does that group get?'),rv(`That one group gets all ${n}: ${n} ÷ 1 = ${n}.`)];
 return[b(`${n} × 1 means 1 group of ${n}.`),b('Careful: the answer is not 1. How many are in that one group?'),rv(`One group of ${n} is just ${n}: ${n} × 1 = ${n}.`)]};
T.fix(KT0,{
 lesson:ex=>{ex=freshEx(KT0,ex);const en=ex?t0Parse(ex).n:0;const m=en===7?8:7;
  const out=[b('Times 0 means no groups, so the answer is always 0. Times 1 means one group, so the number stays the same. Divide by 1 means sharing into one group, so that group gets all of it.'),
   b(`${m} × 0 = 0: 0 groups of ${m} is nothing.`,V.chips([`${m} × 0 = 0`])),
   b(`${m} × 1 = ${m}: 1 group of ${m} is just ${m}. And ${m} ÷ 1 = ${m}: share ${m} into 1 group, and that group gets all ${m}.`,V.chips([`${m} × 1 = ${m}`,`${m} ÷ 1 = ${m}`]))];
  if(ex)out.push(tapCh(ex,'Your turn! Which is the answer?'));return out},
 walk:t0Walk,
 cue:it=>{const {z,d}=t0Parse(it);return z?'Times 0: how many are in no groups at all?':d?'Sharing into 1 group: how many does that group get?':'Times 1: how many are in just one group?'},
 why:T.mcs([['Why is 6 × 0 equal to 0?','6 groups of nothing is nothing',['Because 6 is even','It is not: 6 × 0 = 6'],'Times 0 means no lots of 6, or 6 lots of nothing: 0.'],
  ['What is 358 ÷ 1?','358',['1','0'],'Dividing by 1 shares 358 into one group, so that group gets all 358.'],
  ['What is 0 × 45?','0',['45','1'],'0 × 45 means 0 lots of 45: nothing. The order does not matter, so 45 × 0 is 0 too.'],
  ['Why does times 1 leave a number the same?','One group of a number is just that number',['Because 1 is the smallest number','It does not: it adds 1'],'9 × 1 means one group of 9, which is just 9.']])});

/* ---------- Multiply three numbers (Year 4) ---------- */
const KM3='L:f-wm:Multiply three numbers';
const easy=(a,c,d)=>{const opts=[[a,c,d],[a,d,c],[c,d,a]];const sc=o=>{const P=o[0]*o[1];return P%10===0?0:P<=12?1:2};return opts.slice().sort((x,y)=>sc(x)-sc(y))[0]};
const m3Walk=it=>{const [a,c,d]=N(it.big);const [p,q,r]=easy(a,c,d);const P=p*q,R=P*r;
 const how=P>12&&P%10?`: ${P-P%10} × ${r} = ${(P-P%10)*r} and ${P%10} × ${r} = ${P%10*r}, which make ${R}`:'';
 return[b(`${a} × ${c} × ${d}: multiply two numbers first, then multiply that answer by the third. You can choose any pair.`),
  b(`${p} × ${q} is a good pair to start with${P%10===0?', because it makes a whole number of tens':''}. Work it out, then multiply that answer by ${r}.`),
  b('Careful: every sign is ×, so do not add any of the numbers.'),
  rv(`${p} × ${q} = ${P}. Then ${P} × ${r} = ${R}${how}. So ${a} × ${c} × ${d} = ${R}.`)]};
T.fix(KM3,{
 lesson:ex=>{ex=freshEx(KM3,ex);const en=ex?N(ex.big).slice().sort().join():'';const six=en!=='4,5,6';
  const out=[b('To multiply three numbers, multiply two of them first, then multiply that answer by the third. The order does not change the answer, so pick the easiest pair.'),
   six?b('6 × 4 × 5: 4 × 5 = 20 is an easy pair. Then 6 × 20 = 120. Going left to right gives the same answer: 6 × 4 = 24, and 24 × 5 = 120, but that is harder.',V.steps(['4 × 5 = 20','6 × 20 = 120']))
    :b('3 × 2 × 7: 3 × 2 = 6 is an easy pair. Then 6 × 7 = 42. Any order gives the same answer: 2 × 7 = 14, and 14 × 3 = 42.',V.steps(['3 × 2 = 6','6 × 7 = 42']))];
  if(ex)out.push(tapCh(ex,'Your turn! Which is the answer?'));return out},
 walk:m3Walk,
 cue:it=>{const [a,c,d]=N(it.big);return `Pick an easy pair from ${a}, ${c} and ${d} to multiply first, then times by the third number.`},
 why:T.mcs([['Does the order matter when you multiply three numbers?','No: you can multiply them in any order',['Yes: always left to right','Yes: biggest first'],'2 × 3 × 5 = 6 × 5 = 30, and 2 × 5 × 3 = 10 × 3 = 30 too.'],
  ['Which gives the same answer as 5 × 7 × 2?','10 × 7',['35 + 2','5 × 9'],'5 × 2 = 10, and multiplying in any order gives the same answer, so 5 × 7 × 2 = 10 × 7 = 70.'],
  ['2 × 3 × 4: Mia says 2 × 3 = 6, then 6 + 4 = 10. What went wrong?','She added the 4 instead of multiplying',['She should have started with the 4','Nothing: 10 is right'],'Every sign is ×, so the last step is 6 × 4 = 24.']])});

/* ---------- Factor pairs (Year 4) ---------- */
const KFP='L:f-wm:Factor pairs';
const pairsOf=n=>{const P=[];for(let i=1;i*i<=n;i++)if(n%i===0)P.push(`${i} × ${n/i}`);return P};
const prod=c=>{const m=String(c).match(/(\d+) × (\d+)/);return m?+m[1]*+m[2]:NaN};
const fpWalk=it=>{const n=N(it.big)[0];const ch=T.choices(it).map(String);
 return[b(`A factor pair for ${n} is two numbers that multiply to make exactly ${n}.`,V.big(String(n))),
  b(`Multiply the two numbers in each of the ${ch.length} choices. Which pair makes exactly ${n}?`),
  b(`Careful: close is not good enough. It must make ${n} exactly, with nothing left over.`),
  rv(`${ch.map(c=>`${c} = ${prod(c)}`).join(', ')}. Only ${A(it)} makes ${n}, so it is a factor pair. All the factor pairs of ${n}: ${pairsOf(n).join(', ')}.`,V.chips(pairsOf(n)))]};
T.fix(KFP,{
 lesson:ex=>{ex=freshEx(KFP,ex);const en=ex?N(ex.big)[0]:0;const m=[20,18,30].find(x=>x!==en);const P=pairsOf(m);const yes=P[P.length-1];const [i,j]=yes.split(' × ').map(Number);const no=`${i-1} × ${j+1}`;
  const out=[b('A factor pair is two numbers that multiply to make a number. To test a pair, multiply it: it must make the number exactly. To find them all, try 1, 2, 3 and so on.'),
   b(`Is ${yes} a factor pair of ${m}? ${yes} = ${m}: yes. Is ${no}? ${no} = ${prod(no)}, not ${m}: no. All the factor pairs of ${m}: ${P.join(', ')}.`,V.chips(P))];
  if(ex)out.push(tapCh(ex,'Your turn! Which two numbers make it?'));return out},
 walk:fpWalk,
 cue:it=>`Multiply each pair. Which makes exactly ${N(it.big)[0]}?`,
 why:T.mcs([['What is a factor of 12?','A number that divides 12 exactly',['A number that 12 divides into','Any number smaller than 12'],'Factors divide in with nothing left over: 1, 2, 3, 4, 6 and 12.'],
  ['Which is a factor pair of 18?','3 × 6',['4 × 5','3 × 5'],'3 × 6 = 18 exactly. 4 × 5 = 20 and 3 × 5 = 15, so they are not factor pairs of 18.'],
  ['How do you know 5 is not a factor of 12?','12 does not divide by 5 exactly',['Because 5 is odd','Because 5 is smaller than 12'],'Counting in 5s goes 5, 10, 15: it jumps over 12, so 5 × something never makes 12. 3 is odd and smaller than 12 too, but 3 × 4 = 12.']])});
})();
