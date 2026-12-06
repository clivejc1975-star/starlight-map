/* Lessons and walk-throughs: Number Tower (f-wm: story sums, written methods, factors, primes, division),
   Pattern Tower (f-ra: percentages, ratio, algebra) and the times-table stages (T:mul:*, T:div:*).
   Keys are step NAMES (never rename). Written methods are shown the way they are written in UK schools:
   one column (or one digit) per beat. */
(function(){
const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,N=T.nums,fmt=T.fmt,strip=T.strip;
const ln=it=>strip(it.line);
const PV=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];
const PS=['one','ten','hundred','thousand','ten thousand','hundred thousand','million'];
const Cap=s=>s[0].toUpperCase()+s.slice(1);
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const upto=(n,k)=>Array.from({length:n},(_,i)=>(i+1)*k);
/* the last working beat joins the reveal, so a partial walk stops one step short of the answer */
const fold=(out,tail)=>{const last=out.pop();out.push(rv(`${last.text} ${tail}`,last.html));return out};

/* ---------- column adding and taking away: one column per beat (mirrors T.v.col) ---------- */
function colBeats(a,c,op){const r=op==='+'?a+c:a-c;const n=Math.max(String(a).length,String(c).length,String(r).length);
 const D=x=>String(x).padStart(n,' ').split('');const da=D(a),db=D(c);const out=[];const sym=op==='+'?'+':'−';
 out.push(b(`Line up the digits: ones under ones, tens under tens. Start with the ones.`,V.col(a,c,op,0)));
 if(op==='+'){let cy=0;for(let i=n-1;i>=0;i--){const p=n-1-i,x=da[i]===' '?null:+da[i],y=db[i]===' '?null:+db[i];
   if(x===null&&y===null){if(cy)out.push(b(`${Cap(PV[p])}: bring down the 1 you carried. Write 1.`,V.col(a,c,op,n-i)));break}
   const terms=[x,y].filter(v=>v!==null);const s=terms.reduce((s,v)=>s+v,0)+cy;
   const lead=terms.length===1&&!cy?`${Cap(PV[p])}: just ${s}.`:`${Cap(PV[p])}: ${terms.join(' + ')}${cy?' + 1 carried':''} = ${s}.`;
   out.push(b(s>=10&&i>0?`${lead} Write ${s-10}, and carry 1 into the ${PV[p+1]}.`:`${lead} Write ${s}.`,V.col(a,c,op,n-i)));cy=s>=10?1:0}}
 else{const x=da.map(v=>+v||0);const y=db.map(v=>+v||0);
  for(let i=n-1;i>=0;i--){const p=n-1-i;if(da[i]===' ')break;let t='';
   if(x[i]<y[i]){let j=i-1;while(j>=0&&x[j]===0)j--;const was=x[i];
    if(j===i-1)t=`${Cap(PV[p])}: ${was} − ${y[i]}? Not enough. Exchange 1 ${PS[p+1]} for 10 ${PV[p]}: ${x[j]} becomes ${x[j]-1}, and ${was} becomes ${was+10}. `;
    else t=`${Cap(PV[p])}: ${was} − ${y[i]}? Not enough, and next door is 0. Exchange from the ${PV[n-1-j]}: ${x[j]} becomes ${x[j]-1}, the zeros become 9s, ${was} becomes ${was+10}. `;
    x[j]--;for(let k=j+1;k<i;k++)x[k]=9;x[i]+=10}
   const d=x[i]-y[i];const lead=i===0&&d===0&&n>1?' Nothing to write at the front.':'';
   out.push(b(`${t||Cap(PV[p])+': '}${x[i]} − ${y[i]} = ${d}.${lead}`,V.col(a,c,op,n-i)))}}
 const last=out.pop();out.push(rv(`${last.text} So ${fmt(a)} ${sym} ${fmt(c)} = ${fmt(r)}.`,V.col(a,c,op)));return out}
const colWalk=it=>{const [a,c]=N(it.big);const op=/\+/.test(it.big)?'+':'-';return colBeats(a,c,op)};

/* ---------- short multiplication: one digit per beat, carries under the answer line ---------- */
function mulPic(a,k,upTo){const r=a*k,n=Math.max(String(r).length,String(a).length+1);const da=String(a).padStart(n,' ').split(''),dr=String(r).padStart(n,' ').split('');
 const L=String(a).length;const car=Array(n).fill('');let c=0;for(let i=n-1;i>=n-L;i--){const p=(+da[i])*k+c;c=Math.floor(p/10);if(c&&i>n-L&&n-i<=upTo)car[i-1]=String(c)}
 const showR=i=>upTo>=L||n-i<=upTo;const td=(v,cl='')=>`<td class="${cl}">${v===' '?'':v}</td>`;
 return `<table class="tv-col"><tr>${td('')}${da.map(v=>td(v)).join('')}</tr><tr>${td('×')}${da.map((_,i)=>td(i===n-1?String(k):'')).join('')}</tr><tr class="ln">${td('')}${dr.map((v,i)=>td(showR(i)?v:'')).join('')}</tr><tr>${td('','cy')}${car.map(v=>td(v,'cy')).join('')}</tr></table>`}
function shortMulBeats(a,k){const D=String(a).split('').map(Number),L=D.length;const out=[b(`Write the single digit under the ones. Multiply each digit by it, starting with the ones.`,mulPic(a,k,0))];let c=0;
 for(let i=L-1;i>=0;i--){const p=L-1-i,m=D[i]*k,s=m+c;const lead=`${Cap(PV[p])}: ${D[i]} × ${k} = ${m}${c?`. Add the ${c} carried: ${s}`:''}.`;
  out.push(b(i===0?`${lead} It is the last digit, so write ${s}.`:s>=10?`${lead} Write ${s%10} and carry ${Math.floor(s/10)}.`:`${lead} Write ${s}.`,mulPic(a,k,L-i)));c=Math.floor(s/10)}
 const last=out.pop();out.push(rv(`${last.text} So ${a} × ${k} = ${fmt(a*k)}.`,mulPic(a,k,L)));return out}

/* ---------- long multiplication: a row for the ones, a row for the tens, then add ---------- */
function longPic(a,m,rows){const r1=a*(m%10),r2=a*(m-m%10),tot=a*m;const n=String(tot).length+1;const P=(x,v=true)=>String(v?x:'').padStart(n,' ').split('');
 const td=v=>`<td>${v===' '?'':v}</td>`;const row=(arr,cl='')=>`<tr class="${cl}">${arr.map(td).join('')}</tr>`;const op=s=>{const x=P(s);x[0]='×';return x};
 return `<table class="tv-col">${row(P(a))}${row(op(m))}${row(P(r1,rows>=1),'ln')}${row(P(r2,rows>=2))}${row(P(tot,rows>=3),'ln')}</table>`}
function longMulBeats(a,m){const o=m%10,t=m-o,r1=a*o,r2=a*t;return[
 b(`Split ${m} into tens and ones, ${t} and ${o}. One row for each.`,longPic(a,m,0)),
 b(o?`Row 1: ${a} × ${o}, ones first, carrying as in short multiplication. ${a} × ${o} = ${fmt(r1)}.`:`Row 1: there are no ones in ${m}, so ${a} × 0 = 0.`,longPic(a,m,1)),
 b(`Row 2: ${a} × ${t}. Put a 0 in the ones first, then ${a} × ${t/10} = ${fmt(a*t/10)}. So the row is ${fmt(r2)}.`,longPic(a,m,2)),
 b(`Now add the two rows with column adding: ${fmt(r1)} + ${fmt(r2)}.`,longPic(a,m,2)),
 rv(`${fmt(r1)} + ${fmt(r2)} = ${fmt(r1+r2)}. So ${a} × ${m} = ${fmt(a*m)}.`,longPic(a,m,3))]}

/* ---------- short division (bus stop): one digit per beat ---------- */
function busPic(n,d,upTo){const D=String(n).split('').map(Number);let rem=0;const q=[],car=[];
 D.forEach((x,i)=>{const cur=rem*10+x;q.push(Math.floor(cur/d));rem=cur%d;car.push(i<D.length-1?rem:0)});
 let lead=true;const qs=q.map((v,i)=>{if(i>=upTo)return '';if(lead&&v===0&&i<D.length-1)return '';lead=false;return String(v)});
 const cell='width:46px;height:50px;text-align:center';
 return `<table class="tv-col" style="border-collapse:collapse"><tr><td></td>${qs.map(v=>`<td style="${cell}">${v}</td>`).join('')}</tr><tr><td style="${cell};border-right:4px solid currentColor">${d}</td>${D.map((x,i)=>`<td style="${cell};border-top:4px solid currentColor;white-space:nowrap">${i>0&&i<=upTo&&car[i-1]?`<sup style="font-size:20px;color:#ff8fc0">${car[i-1]}</sup>`:''}${x}</td>`).join('')}</tr></table>`}
function busBeats(n,d){const D=String(n).split('').map(Number);let rem=0,q='';const out=[b(`Put the number inside the bus stop and the divisor outside. Divide each digit, starting from the left.`,busPic(n,d,0))];
 D.forEach((x,i)=>{const cur=rem*10+x,qq=Math.floor(cur/d);rem=cur%d;q+=String(qq);const last=i===D.length-1;const p=PV[D.length-1-i];
  const lead=i&&cur!==x?`${Cap(p)}: with the carried ${Math.floor(cur/10)} it makes ${cur}. `:`${Cap(p)}: `;
  out.push(b(qq===0&&!last?`${lead}${d} into ${cur} won't go. Write 0${i===0?' (or leave it)':''} and carry ${rem}.`:last?`${lead}${d} into ${cur} goes ${qq} time${qq===1?'':'s'}, which is ${qq*d}, remainder ${rem}.`:`${lead}${d} into ${cur} goes ${qq} time${qq===1?'':'s'} (${qq*d}). Write ${qq} and carry ${rem}.`,busPic(n,d,i+1)))});
 return {beats:out,q:+q,r:rem}}

/* ---------- long division: one quotient digit per beat ---------- */
function ldSteps(n,d){const D=String(n).split('').map(Number),L=D.length;let i=0,cur=D[0];while(cur<d&&i<L-1){i++;cur=cur*10+D[i]}const s=[];
 for(;;){const q=Math.floor(cur/d),p=q*d,r=cur-p;s.push({i,cur,q,p,r});if(i>=L-1)break;i++;cur=r*10+D[i]}return s}
function ldPic(n,d,upTo){const D=String(n).split(''),L=D.length,S=ldSteps(n,d);const rows=[];const blank=()=>Array(L).fill('');
 const put=(row,v,end)=>{const s=String(v);for(let k=0;k<s.length;k++){const c=end-(s.length-1-k);if(c>=0)row[c]=s[k]}};
 const qr=blank();S.slice(0,upTo).forEach(s=>qr[s.i]=String(s.q));
 S.slice(0,upTo).forEach((s,k)=>{const pr=blank();put(pr,s.p,s.i);rows.push({r:pr,ln:1});const rr=blank();const nx=S[k+1];if(nx&&k<upTo-1)put(rr,nx.cur,nx.i);else put(rr,s.r,s.i);rows.push({r:rr})});
 const c='width:40px;height:44px;text-align:center';const td=(v,st='')=>`<td style="${c};${st}">${v}</td>`;
 return `<table class="tv-col" style="border-collapse:collapse;font-size:34px"><tr>${td('')}${qr.map(v=>td(v)).join('')}</tr><tr>${td(d,'border-right:4px solid currentColor;white-space:nowrap')}${D.map(v=>td(v,'border-top:4px solid currentColor')).join('')}</tr>${rows.map(x=>`<tr>${td(x.ln?'−':'')}${x.r.map(v=>td(v,x.ln&&v!==''?'border-bottom:3px solid currentColor':'')).join('')}</tr>`).join('')}</table>`}
function ldBeats(n,d){const S=ldSteps(n,d);const top=Math.max(...S.map(s=>s.q));const mult=[1,2,3,4,5,6,7,8,9].map(k=>`${k} × ${d} = ${k*d}`);
 const out=[b(`List the multiples of ${d} first, to help. For example, ${top} × ${d} = ${top*d}.`,V.chips(mult))];
 S.forEach((s,k)=>{const head=k===0?`${d} into ${s.cur}.`:`Bring down the next digit to make ${s.cur}.`;
  out.push(b(`${head} It goes ${s.q} time${s.q===1?'':'s'}. ${s.q} × ${d} = ${s.p}. ${s.cur} − ${s.p} = ${s.r}.`,ldPic(n,d,k+1)))});
 const q=+S.map(s=>s.q).join(''),r=S[S.length-1].r;return{beats:out,q,r}}

/* ---------- times tables: derived facts ---------- */
const EASY=[1,2,5,10];
/* [the strategy, the working] for m lots of t */
function fact(m,t){const r=m*t;
 switch(t){case 1:return[`Times 1 leaves a number the same.`,`${m} × 1 = ${m}.`];
  case 2:return[`Times 2 is double.`,`Double ${m} is ${r}.`];
  case 10:return[`Times 10: ${m} ten${m===1?'':'s'}.`,`${m} ten${m===1?' makes':'s make'} ${r}.`];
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
const mulPicT=(n,k)=>n*k<=60?V.arr(n,k,{s:n*k>36?20:26}):V.big(`${n} groups of ${k}`);
function mulWalk(n,k){const out=[b(`${n} × ${k} means ${n} group${n===1?'':'s'} of ${k}.`,mulPicT(n,k))];let f;
 if(!EASY.includes(k)&&EASY.includes(n)){f=fact(k,n);out.push(b(`Swap them round: ${n} × ${k} is the same as ${k} × ${n}. ${f[0]}`))}
 else{f=fact(n,k);out.push(b(f[0]))}
 out.push(rv(`${f[1]} So ${n} × ${k} = ${n*k}.`));return out}
/* [the plan, the working] for tot ÷ k = n */
function divStrategy(tot,k,n){if(n===10&&k!==10)return[`Try a big jump first: 10 lots of ${k}.`,`10 × ${k} = ${tot}. So it is 10 jumps.`];
 switch(k){case 2:return[`Dividing by 2 is halving. Find half of ${tot}.`,`Half of ${tot} is ${n}.`];
  case 10:return[`How many tens make ${tot}?`,`${n} ten${n===1?' makes':'s make'} ${tot}.`];
  case 4:return[`Dividing by 4 is halving, then halving again.`,`Half of ${tot} is ${tot/2}, half again is ${n}.`];
  case 8:return[`Dividing by 8 is halving three times.`,`${tot}, then ${tot/2}, then ${tot/4}, then ${n}.`];
  case 1:return[`Groups of 1: each group has just one in it.`,`So there are ${tot} groups.`]}
 if(n<=5)return[`Count in ${k}s until you reach ${tot}, and count the jumps.`,`${upto(n,k).join(', ')}. That is ${n} jump${n===1?'':'s'}.`];
 const s=n>=10?10:5;return[`Jump-start with a fact you know: ${s} × ${k} = ${s*k}. Then count on in ${k}s to ${tot}.`,`${Array.from({length:n-s},(_,i)=>(s+i+1)*k).join(', ')}. That is ${s} + ${n-s} = ${n} jumps.`]}
function divWalk(n,k){const tot=n*k,f=divStrategy(tot,k,n);return[b(`${tot} ÷ ${k} asks: how many ${k}s make ${tot}? Use the ${k} times table backwards.`,tot<=40?V.dots(tot,{gap:k,s:22,w:520}):V.big(`? × ${k} = ${tot}`)),
 b(f[0]),rv(`${f[1]} Check: ${n} × ${k} = ${tot}. So ${tot} ÷ ${k} = ${n}.`)]}
/* a lesson shows the whole worked example, without the closing "So ..." */
const unrv=x=>x.reveal?b(x.text.replace(/ So [^.]*\.$/,''),x.html):x;
/* a tap beat for the times-table lessons (their items carry no choices) */
const tapBeat=(q,ans,step)=>{const o=[...new Set([ans,ans+step,Math.max(0,ans-step)])];const opts=sh(o);return{text:`Your turn: ${q} = ?`,say:`Your turn. What is ${q.replace('×','times').replace('÷','divided by')}?`,html:V.big(`${q} = ?`),tap:{opts:opts.map(String),ans:opts.indexOf(ans),no:'Not that one. Look at the steps again.'}}};
/* the lesson example: same table, a different number from the question she is on */
const exOf=(ex,dn,dk)=>{const k=ex&&+ex.k||dk;const cur=ex&&+ex.n;const n=cur===dn?dn+1:dn;return{n,k}};
const TMW=T.mcs([
 ['Why is 4 × 3 the same as 3 × 4?','An array turned round has the same number of dots',['Because 4 is bigger','They are not the same'],'4 rows of 3 turned on its side is 3 rows of 4: still 12.'],
 ['How can the 10s help you with the 9s?','Do times 10, then take away one lot',['Add 9 to the 10s answer','The 9s have no pattern'],'9 lots is one lot fewer than 10 lots: 6 × 9 = 60 − 6 = 54.'],
 ['How can the 2s help you with the 4s?','Double the 2s answer',['Add 2 to the 2s answer','Halve the 2s answer'],'4 is double 2, so 7 × 4 is double 7 × 2: double 14 is 28.'],
 ['How can the 10s help you with the 5s?','Halve the 10s answer',['Double the 10s answer','Take away 5 from the 10s answer'],'5 is half of 10, so 8 × 5 is half of 80: 40.']]);
const TDW=T.mcs([
 ['How can you check 24 ÷ 6 = 4?','Times it back: 4 × 6 = 24',['Add 24 and 6','Take 4 away from 24'],'Times undoes divide, so 4 × 6 should give 24 again.'],
 ['Which times fact helps with 35 ÷ 5?','7 × 5 = 35',['5 + 30 = 35','35 − 5 = 30'],'35 ÷ 5 asks how many 5s make 35. 7 × 5 = 35, so it is 7.'],
 ['What does 12 ÷ 3 mean?','How many 3s make 12, or 12 shared into 3 equal groups',['12 take away 3','3 lots of 12'],'Dividing is sharing equally, or grouping: both give 4.']]);
const TS={
 'mul:groups':{native:'the Stables game has her tap each stable, and counts the groups aloud in steps of the table as she goes',
  lesson:ex=>{const {n,k}=exOf(ex,3,2);return[b(`Groups of the same size can be counted in jumps. ${n} groups of ${k}: count in ${k}s.`,V.arr(n,k)),b(`Point at each group and say: ${upto(n,k).join(', ')}.`),b(`So ${n} groups of ${k} make ${n*k}. We write ${n} × ${k} = ${n*k}.`),tapBeat(`${n+1} × ${k}`,(n+1)*k,k)]},
  walk:it=>{const n=+it.n,k=+it.k;return[b(`There ${n===1?'is 1 group':`are ${n} groups`} with ${k} in each.`,V.arr(n,k)),b(`Count in ${k}s, one group at a time: ${upto(n,k).join(', ')}.`),rv(`${n} group${n===1?'':'s'} of ${k} make${n===1?'s':''} ${n*k}. ${n} × ${k} = ${n*k}.`)]},
  ans:it=>String(it.n*it.k),why:TMW},
 'mul:bridge':{native:'the Rainbow Bridge game shows every jump on the stones and says the count aloud as she hops',
  lesson:ex=>{const k=ex&&+ex.k||2;return[b(`Counting in ${k}s means jumping ${k} every time.`,V.nl(0,k*4,[[0,k],[k,2*k],[2*k,3*k],[3*k,4*k]])),b(`${upto(6,k).join(', ')}: each number is ${k} more than the one before.`),tapBeat(`${4*k} + ${k}`,5*k,k)]},
  walk:it=>{const k=+it.k,n=Math.max(2,+it.n||2);return[b(`Every jump is ${k}. Start at 0.`,V.nl(0,n*k,Array.from({length:n},(_,i)=>[i*k,(i+1)*k]))),b(`Count on ${k} each time: ${upto(n,k).join(', ')}.`),rv(`${n} jumps of ${k} land on ${n*k}.`)]},
  ans:it=>String(Math.max(2,+it.n||2)*it.k),why:TMW},
 'mul:mul':{lesson:ex=>{const {n,k}=exOf(ex,3,2);return[b(`${n} × ${k} means ${n} groups of ${k}. Use a fact you already know to find it fast.`,mulPicT(n,k)),...mulWalk(n,k).slice(1).map(unrv),tapBeat(`${n} × ${k}`,n*k,k)]},
  walk:it=>mulWalk(+it.n,+it.k),ans:it=>String(it.n*it.k),cue:it=>fact(+it.n,+it.k)[0],why:TMW},
 'div:share':{native:'the Tea Party game has her deal the treats out one each until the basket is empty',
  lesson:ex=>{const {n,k}=exOf(ex,3,2);const tot=n*k;return[b(`Sharing fairly: give one each, round and round, until none are left.`,V.dots(tot,{gap:k,s:26})),b(`${tot} cakes between ${k} friends. Each round uses ${k}: ${upto(n,1).map(i=>tot-i*k).join(', ')} left.`),b(`${n} rounds, so each friend has ${n}. ${tot} ÷ ${k} = ${n}.`),tapBeat(`${tot+k} ÷ ${k}`,n+1,1)]},
  walk:it=>{const n=+it.n,k=+it.k,tot=n*k;return[b(`Share ${tot} between ${k}. Give one each: that uses ${k}.`,V.dots(Math.min(tot,40),{gap:k,s:22})),b(`Keep going round. ${upto(n,1).map(i=>`Round ${i}: ${tot-i*k} left`).join('. ')}.`),rv(`${n} round${n===1?'':'s'}, so ${n} each. ${tot} ÷ ${k} = ${n}.`)]},
  ans:it=>String(it.n),why:TDW},
 'div:div':{lesson:ex=>{const {n,k}=exOf(ex,4,2);const tot=n*k;return[b(`Dividing is the times table backwards. ${tot} ÷ ${k}: how many ${k}s make ${tot}?`),...divWalk(n,k).slice(1).map(unrv),tapBeat(`${tot} ÷ ${k}`,n,1)]},
  walk:it=>divWalk(+it.n,+it.k),ans:it=>String(it.n),cue:it=>`How many ${it.k}s make ${it.n*it.k}?`,why:TDW}};
for(const [k,s] of Object.entries(TS))T.add('T:'+k,s);

/* ---------- registration for ladder steps ---------- */
const reg=(w,S)=>{for(const [name,s] of Object.entries(S)){const key=`L:${w}:${name}`;const st=LADS[w].find(x=>x.name===name);if(!st)throw new Error('teach '+w+': no step '+name);
 T.add(key,Object.assign({y:st.y,lesson:T.les(s.i,s.w,s.lo||{}),walk:s.w,why:[...(s.why||[]),...(s.mis?[T.mistake(key)]:[])]},s.x||{}))}
 for(const st of LADS[w])if(!S[st.name])console.warn('teach '+w+': no lesson for '+st.name)};
const WCOL=T.mcs([
 ['Why do we start the column method with the ones?','So we can carry into the next column',['Because the ones are the biggest','It does not matter where we start'],'Carrying moves tens into the column on the left, so the ones must go first.'],
 ['In column adding the ones make 13. What do we write?','Write 3 and carry 1 ten',['Write 13 in the ones','Write 1 and carry 3'],'13 is 1 ten and 3 ones: the 3 stays, the 1 ten moves to the tens column.'],
 ['Why must the digits line up in columns?','So we add ones to ones and tens to tens',['So it looks tidy','So the answer is bigger'],'Each column is a place value. Mixing them up gives the wrong answer.']]);
const WSUB=T.mcs([
 ['In column taking away the top digit is too small. What do we do?','Exchange 1 from the next column for 10',['Take the top from the bottom instead','Write 0 in that column'],'Exchanging keeps the number the same but gives that column 10 more.'],
 ['Does exchanging 1 ten for 10 ones change the number?','No: the number stays the same',['Yes: it gets 9 bigger','Yes: it gets 10 smaller'],'1 ten is worth 10 ones, so we just write the same amount a different way.']]);
const WINV=T.mcs([['Why does taking away check adding?','Taking away undoes adding',['Taking away is quicker','They give the same answer'],'If 30 + 12 = 42, then 42 − 12 takes us back to 30.'],
 ['Which belongs in the same fact family as 5 + 7 = 12?','12 − 7 = 5',['7 − 5 = 12','5 + 12 = 7'],'The biggest number, 12, is the total, so a take away starts with 12.']]);
const WSTORY=T.mcs([['Some birds fly away. Do we add or take away?','Take away',['Add','Times'],'Flying away makes the group smaller, so we take away.'],
 ['More bunnies hop in. Do we add or take away?','Add',['Take away','Share'],'Hopping in makes the group bigger, so we add.']]);
const WMUL=T.mcs([['Why is 6 × 0 equal to 0?','6 groups of nothing is nothing',['Because 6 is even','It is not: 6 × 0 = 6'],'Times 0 means no lots of 6, or 6 lots of nothing: 0.'],
 ['Does the order matter when you multiply three numbers?','No: you can multiply them in any order',['Yes: always left to right','Yes: biggest first'],'2 × 3 × 5 = 6 × 5 = 30, and 2 × 5 × 3 = 10 × 3 = 30 too.'],
 ['In short multiplication, why do we carry?','A column made 10 or more, so the tens move left',['To make it look neat','Because the answer is wrong'],'Only one digit fits in each place, so tens go into the next column.']]);
const WFAC=T.mcs([['What is a factor of 12?','A number that divides 12 exactly',['A number that 12 divides into','Any number smaller than 12'],'Factors divide in with nothing left over: 1, 2, 3, 4, 6 and 12.'],
 ['What is a multiple of 4?','A number in the 4 times table',['A number that divides into 4','Any even number'],'Multiples of 4 are 4, 8, 12, 16 and so on: 4 times something.'],
 ['Is 1 a prime number?','No: a prime has exactly two factors',['Yes: it only divides by itself','Yes: it is the smallest number'],'1 has only one factor, itself, so it is not prime. 2 is the smallest prime.'],
 ['Why is 9 not a prime number?','3 × 3 = 9, so it has a factor other than 1 and 9',['Because it is odd','Because it is less than 10'],'A prime has exactly two factors. 9 has three: 1, 3 and 9.']]);
const WDIV=T.mcs([['In short division, what do we do with a remainder before the last digit?','Carry it to the next digit',['Throw it away','Add it to the answer'],'The remainder is worth 10 times as much in the next column, so it joins the next digit.'],
 ['How can you check 96 ÷ 4 = 24?','Multiply back: 24 × 4 = 96',['Add 96 and 4','Divide 24 by 4'],'Multiplying undoes dividing.'],
 ['In long division, what comes after taking away?','Bring down the next digit',['Start again from the top','Multiply the answer by 10'],'Divide, multiply, take away, bring down: then repeat.']]);
const WORD=T.mcs([['What do we do first in 2 + 3 × 4?','3 × 4, because times comes before add',['2 + 3, because it is first','Whichever is easier'],'Times and divide come before add and take away: 2 + 12 = 14.'],
 ['What do we do first in (2 + 3) × 4?','The brackets: 2 + 3',['3 × 4','Whichever is easier'],'Brackets always come first: 5 × 4 = 20.']]);
const WEST=T.mcs([['Why do we round before checking an answer?','Round numbers are easy to work out in your head',['Rounding gives the exact answer','It makes the answer bigger'],'An estimate is quick, and an answer far from it means something went wrong.'],
 ['982 × 61 is about...','1000 × 60 = 60,000',['900 × 60 = 54,000','982 × 60 = 600'],'982 rounds to 1000 and 61 rounds to 60.']]);
const WSQ=T.mcs([['What does 5² mean?','5 × 5',['5 × 2','5 + 5'],'Squared means a number times itself: 25.'],['What does 2³ mean?','2 × 2 × 2',['2 × 3','3 × 3'],'Cubed means three of the number multiplied together: 8.']]);
const WTEN=T.mcs([['What happens to the digits when you times by 100?','Every digit moves two places to the left',['Every digit moves two places to the right','The digits stay where they are'],'Each place is worth 10 times the place on its right, so ×100 moves every digit two places left.'],
 ['What is 45 ÷ 10?','4.5',['450','0.45'],'Dividing by 10 moves every digit one place to the right.']]);

/* ---------- Number Tower (f-wm) ---------- */
const W={};
W['Story sums: adding and taking away']={i:['Read the story. Does the number get bigger or smaller? Bigger means add. Smaller means take away.',b('5 ducks, and 2 more come. Bigger! 5 + 2 = 7.',V.emo('🦆',7,{fade:5}))],
 w:it=>{const s=ln(it),[x,y]=N(s),a=+A(it);
  if(/rest are/.test(s))return[b(`${x} beads altogether, and ${y} of them are pink.`,V.bar([{v:y,label:`${y} pink`},{v:a,label:'blue ?'}],`${x}`)),b(`Take the pink away to leave the blue: count back ${y} from ${x}.`,V.nl(0,20,[[x,a]],{marks:[x]})),rv(`${x} − ${y} = ${a}. ${a} are blue.`)];
  const add=a===x+y;
  return[b(add?'More are coming, so the number gets bigger. We add.':'Some go away, so the number gets smaller. We take away.'),b(add?`Start at ${x} and count on ${y}.`:`Start at ${x} and count back ${y}.`,V.nl(0,20,[[x,a]],{marks:[x]})),rv(`${x} ${add?'+':'−'} ${y} = ${a}.`)]},why:WSTORY};
W['Fact families: + and −']={i:['Three numbers make a fact family. If 3 + 4 = 7, then 4 + 3 = 7, 7 − 4 = 3 and 7 − 3 = 4.',b('The biggest number is the total. A take away always starts with it.',V.chips(['3 + 4 = 7','4 + 3 = 7','7 − 4 = 3','7 − 3 = 4']))],
 w:it=>{const s=ln(it);const [a,c,t]=N(it.big);const fam=V.chips([`${a} + ${c} = ${t}`,`${c} + ${a} = ${t}`,`${t} − ${c} = ${a}`,`${t} − ${a} = ${c}`]);
  if(/Which take away would check/.test(s))return[b(`Take away undoes adding. Start from the total, ${t}.`,fam),b(`${t} take away ${c} should take us back to ${a}.`),rv(`So the check is ${A(it)}.`)];
  if(/Which one belongs/.test(s))return[b(`The family is ${a}, ${c} and ${t}. ${t} is the total, so a take away starts with ${t}.`,fam),b('Look for the fact that starts with the total and leaves one of the parts.'),rv(`So the answer is ${A(it)}.`)];
  const q=(s.match(/So what is (.*)\?/)||[])[1]||'it';return[b(`The family is ${a}, ${c} and ${t}. These four facts all belong.`,fam),b(`Find the fact that matches ${q}.`),rv(`${q} is ${A(it)}.`)]},why:WINV};
W['Column adding']={i:['Column adding: line up the digits. Add the ones first, then the tens, then the hundreds. Carry if a column makes 10 or more.',b('47 + 35: ones 7 + 5 = 12, write 2, carry 1. Tens 4 + 3 + 1 = 8. So 82.',V.col(47,35,'+'))],w:colWalk,why:WCOL,mis:1,x:{noAns:true}};
W['Column taking away']={i:['Column taking away: line up the digits and start with the ones. If the top digit is too small, exchange 1 from the next column.',b('52 − 17: 2 − 7? Exchange a ten: 12 − 7 = 5. Tens: 4 − 1 = 3. So 35.',V.col(52,17,'-'))],w:colWalk,why:WSUB,mis:1,x:{noAns:true}};
const gridPic=(t,o,k,p1,p2)=>V.table([['×',String(t),String(o)],[String(k),p1===undefined?'?':String(p1),p2===undefined?'?':String(p2)]],{head:true,fs:30});
W['Two-digit times one-digit']={i:['The grid method: split the number into tens and ones. Multiply each part, then add the parts.',b('23 × 4: 20 × 4 = 80 and 3 × 4 = 12. 80 + 12 = 92.',gridPic(20,3,4,80,12))],
 w:it=>{const [a,k]=N(it.big);const t=a-a%10,o=a%10;return[b(o?`Split ${a} into ${t} and ${o}.`:`Split ${a} into tens and ones: ${t} and 0 ones.`,gridPic(t,o,k)),b(`${t} × ${k}: ${t/10} × ${k} = ${t/10*k}, so ${t} × ${k} = ${t*k}.`,gridPic(t,o,k,t*k)),b(`${o} × ${k} = ${o*k}.`,gridPic(t,o,k,t*k,o*k)),b(`Add the parts: ${t*k} + ${o*k}.`),rv(`${t*k} + ${o*k} = ${a*k}. So ${a} × ${k} = ${a*k}.`)]},why:WMUL,mis:1,x:{noAns:true}};
W['Column adding with 4 digits']={i:['The same column method, with more columns: ones, tens, hundreds, thousands. Carry when a column makes 10 or more.',b('2,475 + 1,368: ones 13 (write 3, carry 1), tens 14 (write 4, carry 1), hundreds 8, thousands 3.',V.col(2475,1368,'+'))],w:colWalk,why:WCOL,mis:1};
W['Column taking away with 4 digits']={i:['Start with the ones. If a top digit is too small, exchange 1 from the column on its left.',b('4,352 − 1,128: 2 − 8? Exchange a ten: 12 − 8 = 4. Then 4 − 2, 3 − 1, 4 − 1. So 3,224.',V.col(4352,1128,'-'))],w:colWalk,why:WSUB,mis:1};
W['Check with the inverse']={i:['The inverse undoes a calculation. To check an add, take one part away from the total. You should get the other part.',b('25 + 17 = 42. Check: 42 − 17 = 25. Yes!',V.chips(['25 + 17 = 42','42 − 17 = 25 ✓']))],
 w:it=>{const [a,c,t]=N(it.big);return[b(`The total is ${t}. A take-away check starts with the total.`),b(`Take away one part, ${c}. You should get back to the other part, ${a}.`),rv(`So the check is ${A(it)}.`)]},why:WINV};
W['Two-step problems']={i:['Two-step problems: do one step at a time. Use the first answer in the second step.',b('20 sheep, 5 lambs born, 3 sold: 20 + 5 = 25, then 25 − 3 = 22.',V.steps(['20 + 5 = 25','25 − 3 = 22']))],
 w:it=>{const [a,c,d]=N(it.big);return[b(`Step one: lambs are born, so add. ${a} + ${c} = ${a+c}.`),b(`Step two: sheep are sold, so take away. ${a+c} − ${d}.`),rv(`${a+c} − ${d} = ${a+c-d}. There are ${A(it)} sheep now.`)]},why:WSTORY,mis:1};
W['Times 0, times 1 and divide by 1']={i:['Times 0 means no groups, so the answer is 0. Times 1 or divide by 1 leaves the number the same.',b('5 × 0 = 0. 5 × 1 = 5. 5 ÷ 1 = 5.',V.chips(['5 × 0 = 0','5 × 1 = 5','5 ÷ 1 = 5']))],
 w:it=>{const n=N(it.big)[0];const z=/× 0$/.test(strip(it.big)),d=/÷/.test(it.big);return[b(z?`${n} × 0 means 0 groups of ${n}.`:d?`${n} ÷ 1 means sharing ${n} into just 1 group.`:`${n} × 1 means 1 group of ${n}.`),b(z?'No groups means nothing at all.':d?'One group gets all of them.':'One group is just the number itself.'),rv(`${strip(it.big)} = ${A(it)}.`)]},why:WMUL};
W['Multiply three numbers']={i:['Multiply two of the numbers first, then multiply that answer by the third.',b('2 × 3 × 4: 2 × 3 = 6, then 6 × 4 = 24.',V.steps(['2 × 3 = 6','6 × 4 = 24']))],
 w:it=>{const [a,c,d]=N(it.big);return[b(`First ${a} × ${c} = ${a*c}.`),b(`Then multiply that answer by the third number: ${a*c} × ${d}.`),rv(`${a*c} × ${d} = ${a*c*d}. So ${a} × ${c} × ${d} = ${A(it)}.`)]},why:WMUL};
const pairs=n=>{const P=[];for(let i=1;i*i<=n;i++)if(n%i===0)P.push(`${i} × ${n/i}`);return P};
W['Factor pairs']={i:['Factor pairs are two numbers that multiply to make a number. Try 1, 2, 3 and so on, and see which divide exactly.',b('12: 1 × 12, 2 × 6, 3 × 4.',V.chips(['1 × 12','2 × 6','3 × 4']))],
 w:it=>{const n=N(it.big)[0];const ch=T.choices(it).map(String).filter(c=>c!==String(A(it)));const pr=c=>{const m=c.match(/(\d+) × (\d+)/);return m?+m[1]*+m[2]:NaN};return[b(`A factor pair multiplies to make ${n}. Work out each choice.`),b(ch.map(c=>`${c} = ${pr(c)}, not ${n}`).join('. ')+'.'),rv(`${A(it)} = ${n}, so ${A(it)} is a factor pair. All the pairs for ${n}: ${pairs(n).join(', ')}.`,V.chips(pairs(n)))]},why:WFAC};
W['Short multiplication']={i:['Short multiplication: multiply each digit by the bottom number, ones first. Carry the tens into the next column.',b('46 × 3: 6 × 3 = 18, write 8 carry 1. 4 × 3 = 12, add 1 = 13. So 138.',mulPic(46,3,2))],
 w:it=>{const [a,k]=N(it.big);return shortMulBeats(a,k)},why:WMUL,mis:1};
W['Scaling problems']={i:['Scaling: "3 times as heavy" means multiply by 3. For outfits, each top goes with every skirt, so multiply.',b('2 tops and 3 skirts: 2 × 3 = 6 outfits.',V.table([['','skirt 1','skirt 2','skirt 3'],['top 1','✓','✓','✓'],['top 2','✓','✓','✓']]))],
 w:it=>{const s=ln(it),[x,y]=N(s);if(/outfits/.test(s))return[b(`Each of the ${x} tops can go with each of the ${y} skirts.`,V.table([['',...Array.from({length:y},(_,i)=>'skirt '+(i+1))],...Array.from({length:x},(_,i)=>['top '+(i+1),...Array(y).fill('✓')])],{fs:20})),b(`So multiply: ${x} × ${y}.`),rv(`${x} × ${y} = ${x*y}. She can make ${A(it)} outfits.`)];
  return[b(`${y} times as heavy means ${y} lots of ${x} kilograms.`,V.bar(Array.from({length:y},()=>({v:1,label:x})))),b(`So multiply: ${x} × ${y}.`),rv(`${x} × ${y} = ${x*y}. The mum weighs ${A(it)} kilograms.`)]},why:WMUL};
W['Column methods with big numbers']={i:['Big numbers use the same column method: line up the digits, start with the ones, carry or exchange as you go left.',b('Five or six columns? Just keep going, one column at a time.',V.col(34567,12845,'+'))],w:colWalk,why:[...WCOL,...WSUB],mis:1};
W['Mental adding and taking away with big numbers']={i:['When you add or take away whole thousands, only the thousands change. The hundreds, tens and ones stay the same.',b('45,300 + 3,000: 45 thousand + 3 thousand = 48 thousand. So 48,300.',V.chips(['45 thousand + 3 thousand','= 48 thousand','300 stays']))],
 w:it=>{const [a,c]=N(it.big);const up=/\+/.test(it.big);const th=Math.floor(a/1000),rest=a%1000,ct=c/1000;
  return[b(`Split ${fmt(a)} into ${th} thousand and ${rest}.`,V.chips([`${th} thousand`,String(rest)])),b(`The ${rest} stays the same. Now work out ${th} thousand ${up?'add':'take away'} ${ct} thousand.`),rv(`That is ${up?th+ct:th-ct} thousand, and the ${rest} stays. ${fmt(a)} ${up?'+':'−'} ${fmt(c)} = ${A(it)}.`)]},
 why:T.mcs([['What changes when you add 3,000 to 45,217?','Only the thousands',['Every digit','Only the ones'],'Adding whole thousands leaves the hundreds, tens and ones as they were.'],['Why is 52,400 − 10,000 easy in your head?','Only the ten thousands digit changes',['You have to exchange in every column','The answer is always 0'],'Taking away one ten thousand makes 5 ten thousands into 4: 42,400.']])};
W['Round to check']={i:['Round each number to the nearest thousand and add. If an answer is far from the estimate, check it again.',b('2,980 + 4,030 ≈ 3,000 + 4,000 = 7,000. 7,010 looks right. 8,010 does not.',V.chips(['2,980 → 3,000','4,030 → 4,000','≈ 7,000']))],
 w:it=>{const [x,y,e,c]=N(ln(it));const rx=Math.round(x/1000)*1000,ry=Math.round(y/1000)*1000,s=x+y;const ok=/^yes/.test(A(it));
  return[b(`Round: ${fmt(x)} is about ${fmt(rx)}, and ${fmt(y)} is about ${fmt(ry)}. Estimate: ${fmt(e)}.`),b(`${fmt(c)} is ${fmt(Math.abs(c-e))} away from the estimate. To be sure, work it out: ${fmt(x)} + ${fmt(y)} = ${fmt(s)}.`),rv(ok?`${fmt(c)} is right, so: ${A(it)}.`:`${fmt(c)} is ${fmt(Math.abs(c-s))} out, so: ${A(it)}.`)]},why:WEST};
W['Multi-step problems']={i:['Find all the pencils first by multiplying. Then take away the ones given away.',b('4 boxes of 25, give away 30: 4 × 25 = 100, then 100 − 30 = 70.',V.steps(['4 × 25 = 100','100 − 30 = 70']))],
 w:it=>{const [p,c,g]=N(it.big);if(g===undefined&&c%10===0)return[b(`${p} boxes with ${c} in each: multiply.`),b(`${c} is ${c/10} tens, so work out ${p} × ${c/10} tens.`),rv(`${p} × ${c/10} = ${p*c/10}, and ${p*c/10} tens is ${p*c}. ${p} × ${c} = ${A(it)}.`)];
  if(g===undefined)return[b(`${p} boxes with ${c} in each: multiply.`),b(`Split ${c}: ${p} × ${c-c%10} = ${p*(c-c%10)} and ${p} × ${c%10} = ${p*(c%10)}.`),rv(`Together ${p*(c-c%10)} + ${p*(c%10)} = ${p*c}. ${p} × ${c} = ${A(it)}.`)];
  return[b(`Step one: all the pencils. ${p} × ${c} = ${p*c}.`),b(`Step two: take away the ones given away. ${p*c} − ${g}.`),rv(`${p*c} − ${g} = ${p*c-g}. There are ${A(it)} left.`)]},why:WORD,mis:1};
W['Factors and multiples']={i:['A factor divides into a number exactly. A multiple is in that number\'s times table.',b('3 is a factor of 12, because 12 ÷ 3 = 4. 12 is a multiple of 3, because 4 × 3 = 12.',V.chips(['12 ÷ 3 = 4','4 × 3 = 12']))],
 w:it=>{const ch=T.choices(it).map(Number);const n=N(it.big)[0];
  if(/Factors/.test(it.big))return[b(`Try dividing ${n} by each choice. A factor leaves nothing over.`),b(ch.map(x=>n%x?`${n} ÷ ${x} leaves ${n%x} over`:`${n} ÷ ${x} = ${n/x} exactly`).join('. ')+'.'),rv(`${A(it)} is a factor of ${n}.`)];
  return[b(`Is it in the ${n} times table? Divide each choice by ${n}.`),b(ch.map(x=>x%n?`${x} ÷ ${n} leaves ${x%n} over`:`${x} = ${x/n} × ${n}`).join('. ')+'.'),rv(`${A(it)} is a multiple of ${n}.`)]},why:WFAC};
const facts=n=>{const F=[];for(let i=1;i<=n;i++)if(n%i===0)F.push(i);return F};
W['Common factors']={i:['List the factors of each number. The highest number in both lists is the highest common factor.',b('12: 1, 2, 3, 4, 6, 12. 18: 1, 2, 3, 6, 9, 18. The highest in both is 6.',V.chips(['12: 1 2 3 4 <b>6</b> 12','18: 1 2 3 <b>6</b> 9 18']))],
 w:it=>{const [x,y]=N(it.big);const fx=facts(x),fy=facts(y),cm=fx.filter(v=>fy.includes(v));const h=Math.max(...cm);
  return[b(`Factors of ${x}: ${fx.join(', ')}.`),b(`Factors of ${y}: ${fy.join(', ')}.`),b(`In both lists: ${cm.join(', ')}.`,V.chips(cm.map(v=>v===h?`<b>${v}</b>`:String(v)))),rv(`The highest common factor is ${A(it)}.`)]},why:WFAC};
const sf=x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return i;return 0};
W['Prime numbers']={i:['A prime number has exactly two factors: 1 and itself. To test one under 100, try dividing by 2, 3, 5 and 7.',b('21 = 3 × 7, so it is not prime. Nothing divides 23, so it is prime.',V.chips(['21 = 3 × 7 ✗','23 prime ✓']))],
 w:it=>{const ch=T.choices(it).map(Number);return[b('Try to split each number into two smaller factors.'),b(ch.map(x=>sf(x)?`${x} = ${sf(x)} × ${x/sf(x)}`:`${x}: only 1 and ${x} divide it`).join('. ')+'.'),rv(`${A(it)} is prime: its only factors are 1 and ${A(it)}.`)]},why:WFAC};
W['Prime factors']={i:['Make a factor tree: split the number into two factors, and keep splitting until every branch ends in a prime.',b('12 = 2 × 6, and 6 = 2 × 3. So 12 = 2 × 2 × 3.',V.steps(['12 = 2 × 6','6 = 2 × 3','12 = 2 × 2 × 3']))],
 w:it=>{let n=N(it.big)[0];const n0=n;const out=[];while(n>1){const p=sf(n)||n;if(n/p>1)out.push(`${n} = ${p} × ${n/p}`);n/=p}
  return[b(`Split ${n0} into two factors, starting with the smallest prime that divides it.`,V.steps(out)),b(`${out.join('. ')}. Every factor at the end is prime.`),rv(`${n0} = ${A(it)}.`)]},why:WFAC};
W['Square and cube numbers']={i:['Squared means a number times itself. Cubed means three of the number multiplied together.',b('4² = 4 × 4 = 16. 2³ = 2 × 2 × 2 = 8.',V.chips(['4² = 16','2³ = 8']))],
 w:it=>{const n=N(it.big)[0];if(/²/.test(it.big))return[b(`${n} squared means ${n} × ${n}.`,n<=8?V.arr(n,n,{s:20}):''),b(`It is a square: ${n} rows of ${n}. Use your ${n} times table.`),rv(`${n} × ${n} = ${n*n}. So ${n}² = ${A(it)}.`)];
  if(/³/.test(it.big))return[b(`${n} cubed means ${n} × ${n} × ${n}.`),b(`${n} × ${n} = ${n*n}, then multiply by ${n} again: ${n*n} × ${n}.`),rv(`${n*n} × ${n} = ${n**3}. So ${n}³ = ${A(it)}.`)];
  const a=+A(it),r=Math.sqrt(a);return[b('A square number is a number times itself: 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.'),b('Look for a choice on that list.'),rv(`${a} = ${r} × ${r}, so ${A(it)} is a square number.`)]},why:WSQ};
W['Long multiplication']={i:['Long multiplication: multiply by the ones, then by the tens (put a 0 first). Then add the two rows.',b('124 × 23: 124 × 3 = 372. 124 × 20 = 2,480. 372 + 2,480 = 2,852.',longPic(124,23,3))],
 w:it=>{const [a,m]=N(it.big);return longMulBeats(a,m)},why:WMUL,mis:1};
W['Short division with remainders']={i:['Short division: divide each digit from the left. Carry any remainder to the next digit. What is left at the end is the remainder.',b('97 ÷ 4: 4 into 9 goes 2, carry 1. 4 into 17 goes 4, remainder 1. So 24 r 1.',busPic(97,4,2))],
 w:it=>{const [n,d]=N(it.big);const r=busBeats(n,d);const last=r.beats.pop();return[...r.beats,rv(`${last.text} So ${n} ÷ ${d} = ${r.q} r ${r.r}.`,busPic(n,d,9))]},why:WDIV,mis:1};
const f4=x=>String(+x.toFixed(4));
W['Times and divide by 10, 100 and 1000']={i:['Times by 10 moves every digit one place left. Divide by 10 moves every digit one place right. 100 is two places; 1000 is three.',b('3.7 × 100: 3.7 → 37 → 370. Two places left.',V.chips(['3.7','37','370']))],
 w:it=>{const [n,k]=N(it.big);const mul=/×/.test(it.big),z=String(k).length-1;const st=[n];for(let i=0;i<z;i++)st.push(+(mul?st[i]*10:st[i]/10).toFixed(6));
  return[b(`${mul?'Times':'Divide'} by ${fmt(k)} moves every digit ${z} place${z>1?'s':''} to the ${mul?'left':'right'}.`),b(z>1?`One place at a time: ${st.slice(0,-1).map(f4).join(' → ')} → ?`:`Start with ${f4(n)}. Every digit moves one place: the ones digit becomes ${mul?'tens':'tenths'}.`,V.chips(st.slice(0,-1).map(f4).concat('?'))),rv(`${st.map(f4).join(' → ')}. So ${f4(n)} ${mul?'×':'÷'} ${fmt(k)} = ${A(it)}.`,V.chips(st.map(f4)))]},why:WTEN};
W['Long division']={i:['Long division: divide, multiply, take away, bring down. Then repeat. Listing the multiples first helps.',b('432 ÷ 18: 18 into 43 goes 2 (36), 7 left. Bring down 2: 72. 18 into 72 goes 4. So 24.',ldPic(432,18,2))],
 w:it=>{const [n,d]=N(it.big);const r=ldBeats(n,d);const last=r.beats.pop();return[...r.beats,rv(`${last.text} So ${fmt(n)} ÷ ${d} = ${r.q}${r.r?` r ${r.r}`:''}.`,ldPic(n,d,9))]},why:WDIV,mis:1};
W['Remainders in context']={i:['Divide, then think about the story. Round up if everyone needs a place. Round down for whole pieces. Sometimes the answer is the remainder.',b('30 children, minibuses hold 8: 30 ÷ 8 = 3 r 6. The 6 still need seats, so 4 minibuses.',V.chips(['30 ÷ 8 = 3 r 6','→ 4 minibuses']))],
 w:it=>{const s=ln(it),[n,per]=N(it.big);const q=Math.floor(n/per),r=n%per;
  const how=/minibus/.test(s)?`${r} children would have no seat, so we need one more minibus. Round up.`:/whole pieces/.test(s)?`The ${r} cm left over is too short for a piece, so round down.`:'The question asks how many are left over: that is the remainder.';
  return[b(`${n} ÷ ${per}: ${q} × ${per} = ${per*q}, so it is ${q} remainder ${r}.`),b(how),rv(`The answer is ${A(it)}.`)]},
 why:T.mcs([['Each minibus holds 9. There are 20 children. Why do we need 3 minibuses, not 2?','2 minibuses leave 2 children with no seat',['Because 20 ÷ 9 is exactly 3','We always round down'],'20 ÷ 9 = 2 r 2: the 2 extra children need a third minibus.'],['A 50 cm ribbon is cut into 8 cm pieces. Why is the answer 6, not 7?','The 2 cm left is not a whole piece',['Because 50 ÷ 8 = 7','We always round up'],'50 ÷ 8 = 6 r 2. A 2 cm scrap is not an 8 cm piece.']])};
W['Order of operations']={i:['Brackets first. Then times and divide. Then add and take away.',b('2 + 3 × 4: times first, 3 × 4 = 12, then 2 + 12 = 14.',V.steps(['3 × 4 = 12','2 + 12 = 14']))],
 w:it=>{const e=strip(it.big);let m;
  if(m=e.match(/^\((\d+) \+ (\d+)\) × (\d+)$/)){const [x,y,z]=m.slice(1).map(Number);return[b(`Brackets first: ${x} + ${y} = ${x+y}.`),b(`Then multiply: ${x+y} × ${z}.`),rv(`${x+y} × ${z} = ${(x+y)*z}. So ${e} = ${A(it)}.`)]}
  if(m=e.match(/^(\d+) \+ (\d+) × (\d+)$/)){const [x,y,z]=m.slice(1).map(Number);return[b(`No brackets, so times comes before add: ${y} × ${z} = ${y*z}.`),b(`Then add: ${x} + ${y*z}.`),rv(`${x} + ${y*z} = ${x+y*z}. So ${e} = ${A(it)}.`)]}
  const [x,y,z]=N(e);return[b(`Divide comes before add: ${x} ÷ ${y} = ${x/y}.`),b(`Then add: ${x/y} + ${z}.`),rv(`${x/y} + ${z} = ${x/y+z}. So ${e} = ${A(it)}.`)]},why:WORD,mis:1};
W['Common multiples']={i:['Count in each number. The first number in both lists is the lowest common multiple.',b('4: 4, 8, 12. 6: 6, 12. Both have 12, so the lowest common multiple is 12.',V.chips(['4, 8, <b>12</b>','6, <b>12</b>']))],
 w:it=>{const [x,y]=N(it.big);const L=+A(it);return[b(`Count in ${x}s: ${upto(L/x,x).join(', ')}.`),b(`Count in ${y}s: ${upto(L/y,y).join(', ')}.`),rv(`${L} is the first number in both lists. The lowest common multiple is ${A(it)}.`)]},why:WFAC};
W['Estimate first']={i:['Round each number to one important digit, then multiply. Multiply the front digits, then put the zeros back.',b('298 × 41 ≈ 300 × 40: 3 × 4 = 12, then three zeros: 12,000.',V.steps(['300 × 40','3 × 4 = 12','12,000']))],
 w:it=>{const [a,c]=N(it.big);const ra=Math.round(a/100)*100,rc=Math.round(c/10)*10;const da=ra/100,dc=rc/10;
  return[b(`Round: ${a} is about ${fmt(ra)}, and ${c} is about ${rc}.`),b(`Multiply the front parts: ${da} × ${dc} = ${da*dc}. Then put back the three zeros: two for the hundreds and one for the tens.`),rv(`${da*dc} with three zeros is ${fmt(ra*rc)}. So ${a} × ${c} is about ${fmt(ra*rc)}.`)]},why:WEST,mis:1};
reg('f-wm',W);

/* ---------- Pattern Tower (f-ra) ---------- */
const R={};
const pctBuild=(p,n)=>{const t=n/10,ten=`Find 10% first: ${n} ÷ 10 = ${t}.`;switch(p){case 10:return['10% means 10 out of every 100: one tenth.',`To find a tenth, divide ${n} by 10.`,`${n} ÷ 10 = ${t}.`];
 case 5:return[ten,'5% is half of 10%, so halve it.',`Half of ${t} is ${t/2}.`];case 15:return[ten,`5% is half of that, ${t/2}. 15% is 10% + 5%.`,`${t} + ${t/2} = ${t*1.5}.`];
 case 25:return['25% is a quarter.',`To find a quarter, divide ${n} by 4.`,`${n} ÷ 4 = ${n/4}.`];case 50:return['50% is a half.',`To find a half, divide ${n} by 2.`,`${n} ÷ 2 = ${n/2}.`];
 case 75:return['75% is 50% + 25%: a half and a quarter.',`Half of ${n} is ${n/2}. A quarter is ${n/4}.`,`${n/2} + ${n/4} = ${n*3/4}.`];
 default:return[ten,`${p}% is ${p/10} lots of 10%.`,`${p/10} × ${t} = ${t*p/10}.`]}};
R['Percentages of amounts']={i:['Percent means out of 100. Find 10% first by dividing by 10, then build the percentage you need.',b('30% of 200: 10% is 20, so 30% is 3 × 20 = 60.',V.bar([{v:1,label:'10%'},{v:1,label:'10%'},{v:1,label:'10%'},{v:7,label:'70%'}],'200'))],
 w:it=>{const [p,n]=N(it.big);const f=pctBuild(p,n);return[b(f[0]),b(f[1]),rv(`${f[2]} So ${p}% of ${n} = ${A(it)}.`)]},
 why:T.mcs([['How do you find 10% of an amount?','Divide it by 10',['Divide it by 100','Take away 10'],'10% means 10 out of 100, which is one tenth.'],['How can you find 5% of an amount?','Halve 10%',['Divide by 5','Double 10%'],'5 is half of 10, so 5% is half of 10%.']]),mis:1};
R['Ratio']={i:['A ratio compares parts. 3 : 2 means for every 3 of one there are 2 of the other: 5 parts in each set.',b('Share 20 in the ratio 3 : 2: 5 parts, so each part is 4. That gives 12 and 8.',V.bar([{v:3,label:'3 parts = 12'},{v:2,label:'2 parts = 8'}],'20'))],
 w:it=>{const s=ln(it);const nn=N(it.big);
  if(/^1 : 1$/.test(strip(it.big)))return[b('For every red bead there is 1 blue bead.'),b('So there are always the same number of each colour.'),rv(`9 red beads means ${A(it)} blue beads.`)];
  if(/Share/.test(s)){const [tot,a,c]=nn;const k=tot/(a+c);return[b(`${a} : ${c} means ${a} + ${c} = ${a+c} parts altogether.`,V.bar([{v:a,label:`${a} part${a>1?'s':''}`},{v:c,label:`${c} part${c>1?'s':''}`}],String(tot))),b(`One part is ${tot} ÷ ${a+c} = ${k}.`),rv(`The first person gets ${a} parts: ${a} × ${k} = ${A(it)}.`)]}
  const [a,c]=nn;const red=N(s)[2];const k=red/a;return[b(`${red} red is how many lots of ${a}? ${red} ÷ ${a} = ${k}.`),b(`So there are ${k} lots of ${c} blue too: ${k} × ${c}.`),rv(`${k} × ${c} = ${A(it)} blue beads.`)]},
 why:T.mcs([['In the ratio 2 : 3, how many parts are there altogether?','5',['3','6'],'Add the parts of a ratio: 2 + 3 = 5.'],['A ratio of 1 : 4 red to blue means...','For every 1 red there are 4 blue',['There are exactly 4 red','There are 5 blue'],'A ratio compares: each 1 red goes with 4 blue.']])};
R['Scale factors']={i:['Scale factor 3 means every length is 3 times as long. On a map, multiply the map distance by the scale.',b('A 4 cm side, scale factor 2: 4 × 2 = 8 cm.',V.bar([{v:4,label:'4 cm'},{v:4,label:''}],'8 cm'))],
 w:it=>{const s=ln(it);if(/map/.test(s)){const q=N(s),k=q[1],w=q[2];return[b(`Each 1 cm on the map is ${k} km in real life.`),b(`${w} cm means ${w} lots of ${k} km: ${w} × ${k}.`),rv(`${w} × ${k} = ${w*k}. The towns are ${A(it)} apart.`)]}
  const [w,h,k]=N(s);return[b(`Scale factor ${k} means every side becomes ${k} times as long.`),b(`The ${w} cm side becomes ${w} × ${k}.`),rv(`${w} × ${k} = ${w*k}. It is now ${A(it)} long.`)]},
 why:T.mcs([['A shape is enlarged by scale factor 2. What happens to every side?','It doubles',['It gets 2 cm longer','It halves'],'Scale factor 2 multiplies every length by 2.']])};
R['Unequal sharing problems']={i:['Draw a bar for each person. If Amy has 3 times as many as Ben, Ben has 1 part and Amy has 3: 4 parts.',b('20 stickers, Amy has 3 times as many as Ben: 4 parts, 20 ÷ 4 = 5. Ben has 5.',V.bar([{v:1,label:'Ben 5'},{v:3,label:'Amy 15'}],'20'))],
 w:it=>{const [tot,m]=N(it.big);return[b(`Ben has 1 part and Amy has ${m} parts. That makes ${m+1} parts.`,V.bar([{v:1,label:'Ben'},{v:m,label:'Amy'}],String(tot))),b(`Share the ${tot} into ${m+1} equal parts: ${tot} ÷ ${m+1}.`),rv(`${tot} ÷ ${m+1} = ${tot/(m+1)}. Ben has 1 part, so Ben has ${A(it)}.`)]},
 why:T.mcs([['Amy has 2 times as many as Ben. How many equal parts altogether?','3',['2','4'],'Ben has 1 part and Amy has 2: 1 + 2 = 3 parts.']])};
R['Formulae']={i:['A formula is a rule. Put the number in place of the letter. 3n means 3 × n. Times before add.',b('y = 3n + 2 when n = 4: 3 × 4 = 12, then 12 + 2 = 14.',V.steps(['3 × 4 = 12','12 + 2 = 14']))],
 w:it=>{const s=ln(it);const n=+(s.match(/(?:when n is|for) (\d+)/)||[])[1];const [a,c]=N(it.big);
  if(/^y/.test(strip(it.big)))return[b(`Put ${n} in place of n: ${a}n means ${a} × ${n} = ${a*n}.`),b(`Then add ${c}: ${a*n} + ${c}.`),rv(`${a*n} + ${c} = ${a*n+c}. So y = ${A(it)}.`)];
  return[b(`${n} hours at £${a} each: ${n} × £${a} = £${a*n}.`),b(`Add the fixed charge: £${a*n} + £${c}.`),rv(`£${a*n} + £${c} = £${a*n+c}. It costs ${A(it)}.`)]},
 why:T.mcs([['What does 4n mean?','4 × n',['4 + n','The number 4 written twice'],'A number written right next to a letter means multiply.']]),mis:1};
R['Linear sequences']={i:['Find the jump between terms. The rule starts with jump × n. Then adjust so the first term comes out right.',b('5, 8, 11: the jump is 3, so 3n. When n = 1, 3n is 3, but we need 5: add 2. Rule: 3n + 2.',V.chips(['5','8','11','14']))],
 w:it=>{const s=ln(it);const q=N(it.big);const st=q[0],d=q[1]-q[0];
  if(/nth term/.test(s)){const c=st-d;return[b(`The jump is ${d}, so the rule starts ${d}n.`,V.chips(q.map(String))),b(`When n = 1, ${d}n is ${d}, but the first term is ${st}. What do we add or take away to get from ${d} to ${st}?`),rv(`${st} − ${d} = ${c<0?'−'+(-c):c}, so ${c<0?`take away ${-c}`:`add ${c}`}. The rule is ${A(it)}.`)]}
  const k=+(s.match(/the (\d+)th term/)||[])[1];return[b(`The first term is ${st} and the jump is ${d}.`),b(`To reach term ${k}, add ${k-1} jumps: ${k-1} × ${d} = ${(k-1)*d}.`),rv(`${st} + ${(k-1)*d} = ${A(it)}.`)]},
 why:T.mcs([['In 2, 5, 8, 11, what does the rule start with?','3n, because the jump is 3',['2n, because it starts at 2','n + 3, because you add 3'],'The jump between terms tells you the times-table part of the rule: 3n − 1.']])};
R['Missing numbers and two unknowns']={i:['To solve, undo each step: take away first, then divide. Do the same to both sides.',b('3x + 4 = 19: take away 4, so 3x = 15. Divide by 3: x = 5.',V.steps(['3x + 4 = 19','3x = 15','x = 5']))],
 w:it=>{const e=strip(it.big);if(/x/.test(e)){const [a,c,t]=N(e);return[b(`Take away ${c} from both sides: ${a}x = ${t} − ${c} = ${t-c}.`),b(`Divide both sides by ${a}: x = ${t-c} ÷ ${a}.`),rv(`${t-c} ÷ ${a} = ${(t-c)/a}, so x = ${A(it)}.`)]}
  const [s0,df]=N(e);let x,y,t1,t2;if(df>=0){y=(s0-df)/2;x=y+df;t1=`Take the difference off the total: ${s0} − ${df} = ${s0-df}. That is two lots of the second, so the second is ${y}.`;t2=`The first is ${s0} − ${y} = ${x}.`}
  else{x=(s0+df)/2;y=x-df;t1=`The second is ${-df} more. Take that off the total: ${s0} − ${-df} = ${s0+df}. That is two lots of the first, so the first is ${x}.`;t2=`The second is ${s0} − ${x} = ${y}.`}
  return[b(`The two numbers add to ${s0}, and the first take away the second is ${df}.`),b(t1),rv(`${t2} Check: ${x} − ${y} = ${x-y}. They are ${A(it)}.`)]},
 why:T.mcs([['To solve 2x + 3 = 11, what do you do first?','Take away 3 from both sides',['Divide 11 by 2','Add 3 to both sides'],'Undo the + 3 first: 2x = 8, then divide by 2: x = 4.']]),mis:1};
reg('f-ra',R);
})();
/* the column steps are digit-by-digit games: every wrong digit already gets that column's own method line, and the digit after two misses */
['Column adding','Column taking away','Two-digit times one-digit'].forEach(n=>{const s=TEACH.U['L:f-wm:'+n];if(s)s.native='each wrong digit gets the method for that column, in place'});
