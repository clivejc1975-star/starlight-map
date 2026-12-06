/* ---------- RAINBOW FAIR, part 2 (6 Dec 2026): every maths topic the dashboard showed as "Not in app yet" inside her target band
   (Reception to Year 2, plus Year 3 where her ladders already reach), and the National Curriculum lines the dashboard summary had left out.
   New steps are slotted into each stall in school-year order. Saved progress is keyed by step NAME through core/rekey.js, so nothing she has passed moves. */
const addStep=(stall,after,step)=>{const f=FAIR.find(x=>x.id===stall);const i=after===null?-1:f.steps.findIndex(s=>s.name===after);if(after!==null&&i<0)throw new Error('addStep: no step '+after);f.steps.splice(i+1,0,step)};
const NUMW20=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const TENW=['','ten','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety','one hundred'];
const numWord=n=>n<=20?NUMW20[n]:n===100?'one hundred':n%10?`${TENW[Math.floor(n/10)]}-${NUMW20[n%10]}`:TENW[n/10];
const wC=(ans,alts)=>{const c=[ans];for(const x of shuffle(alts))if(x>=0&&x<=100&&!c.includes(x)&&c.length<3)c.push(x);let e=1;while(c.length<3){const x=ans+e++*3;if(x<=100&&!c.includes(x))c.push(x);else if(!c.includes(e))c.push(e)}return shuffle(c)};
const sprCh=ids=>ids.map(id=>({v:id,h:spr(id,'sp tt'),s:PL[id]}));

/* ---------- place value ---------- */
const DICE={1:[[50,50]],2:[[28,28],[72,72]],3:[[25,25],[50,50],[75,75]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[25,25],[75,25],[50,50],[25,75],[75,75]]};
function dotsSvg(n,lay){let pts;if(lay==='dice')pts=DICE[n];else if(lay==='line')pts=range(n).map(i=>[14+i*(72/Math.max(1,n-1||1)),50]);
 else{pts=[];let g=0;while(pts.length<n&&g++<400){const p=[rnd(14,86),rnd(14,86)];if(pts.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>22))pts.push(p)}}
 return svgw(100,100,`<rect x="2" y="2" width="96" height="96" rx="14" fill="#fff6c8" stroke="#3b2448" stroke-width="3"/>${pts.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y}" r="9" fill="#ff5fa2"/>`).join('')}`,'flashd')}
addStep('pv',null,{name:'Quick look (no counting)',y:0,gen:()=>{const n=rnd(1,5),lay=pick(['dice','dice','line','scatter']);return Q({big:'Quick look!',line:'Quick look! How many dots? Try to just see it, without counting.',scene:`<div class="flash">${dotsSvg(n,lay)}</div><button class="big peek" onclick="const f=this.previousElementSibling;f.classList.remove('flash');void f.offsetWidth;f.classList.add('flash')">👀 Peek again</button>`,ans:String(n),ch:nC(n,1,1),help:n<=3?'Small groups can be seen all at once.':`It looks like ${n===4?'two and two':'two and two and one more'}.`,right:`${n}! You saw it straight away.`})}});
addStep('pv','Which is more?',{name:'Count forwards and back to 100',y:1,gen:()=>{const up=Math.random()<.5,cross=Math.random()<.6;let s=cross?(rnd(1,9)*10+(up?rnd(6,8):rnd(1,3))):rnd(5,96);if(!up&&s<8)s=8;if(up&&s>96)s=96;
 const seq=range(4).map(i=>up?s+i:s-i),a=up?s+4:s-4;
 return Q({big:`${seq.join(', ')}, ?`,line:`Count ${up?'on':'back'}. ${seq.join(', ')}. What comes next?`,scene:'',ans:String(a),ch:nC(a,a%10===0||a%10===9?10:1),help:up?`Count on one more from ${seq[3]}.`:`Count back one from ${seq[3]}. ${a%10===9?`After ${seq[3]} the tens go down.`:''}`,right:`${a}!`})}});
addStep('pv','Count forwards and back to 100',{name:'Numbers in words to 20',y:1,gen:()=>{const n=rnd(0,20),toW=Math.random()<.5;
 if(toW){const alts=wC(n,[n+1,n-1,n+10,n-10,n+2]).map(x=>Math.min(20,x));const opts=[...new Set(alts)];while(opts.length<3){const x=rnd(0,20);if(!opts.includes(x))opts.push(x)}return Q({big:String(n),line:`Which word says ${n}?`,scene:'',ans:NUMW20[n],ch:shuffle(opts).map(x=>({v:NUMW20[x],h:NUMW20[x],s:NUMW20[x]})),help:'Read each word slowly, sound by sound.',right:`${n} is ${NUMW20[n]}!`,wide:true})}
 const o=new Set([n]);for(const x of shuffle([n+1,n-1,n+10,n-10,n+2]))if(x>=0&&x<=20&&o.size<3)o.add(x);while(o.size<3)o.add(rnd(0,20));
 return Q({big:NUMW20[n],line:`Read the word. Which number is it?`,scene:'',ans:String(n),ch:shuffle([...o]).map(x=>({v:String(x),h:x,s:'number '+x})),help:`Sound it out: ${NUMW20[n]}.`,right:`${NUMW20[n]} is ${n}!`})}});
addStep('pv','Numbers in words to 20',{name:'Most, fewest, equal',y:1,gen:()=>{const kind=pick(['most','fewest','equal']);const ids=shuffle(AN).slice(0,3);
 let ns;if(kind==='equal'){const e=rnd(3,9);ns=shuffle([e,e,e+pick([-2,-1,1,2])])}else{const base=rnd(2,7);ns=shuffle([base,base+rnd(1,3),base+rnd(4,6)])}
 const grp=ids.map((id,i)=>`<div><div class="pile">${range(ns[i]).map(()=>spr(id,'sp tt')).join('')}</div></div>`).join('');
 if(kind==='equal'){const pair=ids.filter((_,i)=>ns.filter(x=>x===ns[i]).length===2);const odd=ids.find(x=>!pair.includes(x));const ask=pair[rnd(0,1)],other=pair.find(x=>x!==ask);
  return Q({big:`Equal to the ${PL[ask]}?`,line:`Which group has an equal number to the ${PL[ask]}? Equal means the same.`,scene:row(grp),ans:other,ch:sprCh(shuffle([other,odd])),help:`Count the ${PL[ask]}. Then find another group with the same number.`,right:`Yes! The same number of ${PL[ask]} and ${PL[other]}. They are equal.`})}
 const v=kind==='most'?Math.max(...ns):Math.min(...ns),a=ids[ns.indexOf(v)];
 return Q({big:`Which has the ${kind}?`,line:`Which group has the ${kind}?`,scene:row(grp),ans:a,ch:sprCh(shuffle(ids)),help:kind==='most'?'The most means the biggest number.':'The fewest means the smallest number. Fewest is the same as least.',right:`The ${PL[a]} have the ${kind}!`})}});
addStep('pv','Odd or even',{name:'Numbers in words to 100',y:2,gen:()=>{const n=Math.random()<.25?rnd(1,10)*10:rnd(21,99),toW=Math.random()<.5;
 const near=[n+1,n-1,n+10,n-10,(n%10)*10+Math.floor(n/10)].filter(x=>x>=1&&x<=100&&x!==n);const o=shuffle([n,...shuffle([...new Set(near)]).slice(0,2)]);
 if(toW)return Q({big:String(n),line:`Which words say ${n}?`,scene:'',ans:numWord(n),ch:o.map(x=>({v:numWord(x),h:numWord(x),s:numWord(x)})),help:'Read the tens word first, then the ones.',right:`${n} is ${numWord(n)}!`,wide:true});
 return Q({big:numWord(n),line:'Read the words. Which number is it?',scene:'',ans:String(n),ch:o.map(x=>({v:String(x),h:x,s:'number '+x})),help:`The first word tells you the tens.`,right:`${numWord(n)} is ${n}!`})}});
const countIn=(ks,max)=>()=>{const k=pick(ks),up=Math.random()<.6,lim=Math.floor(max/k);const s=up?rnd(0,lim-4)*k:rnd(4,lim)*k;const seq=range(4).map(i=>up?s+i*k:s-i*k),a=up?s+4*k:s-4*k;
 return Q({big:`${seq.join(', ')}, ?`,line:`Count ${up?'on':'back'} in ${k}s. ${seq.join(', ')}. What comes next?`,scene:'',ans:String(a),ch:nC(a,k,0),help:`Each jump is ${k}. ${up?`${seq[3]} and ${k} more.`:`${seq[3]} take away ${k}.`}`,right:`${a}! Counting in ${k}s.`})};
addStep('pv','Numbers in words to 100',{name:'Count in 3s',y:2,gen:countIn([3],36)});
addStep('pv','Biggest number to 1000',{name:'Count in 4s, 8s, 50s and 100s',y:3,gen:()=>{const k=pick([4,8,50,100]);return countIn([k],k===4?48:k===8?96:k===50?1000:1000)()}});

/* ---------- time ---------- */
const SEQ=[['🥚','🐣','🐔','an egg','a chick hatches','a hen'],['🌰','🌱','🌻','a seed','a shoot','a sunflower'],['🛌','🥣','🏫','wake up','breakfast','go to school'],['🥚','🥣','🎂','eggs','mix it','a cake'],['🌨️','⛄','💧','snow falls','build a snowman','it melts'],['🧦','👟','🏃','socks on','shoes on','run outside'],['🌱','🌳','🍎','a little shoot','a big tree','an apple'],['🎈','😮‍💨','💥','a balloon','blow it up','pop'],['🌧️','☔','🌈','rain','umbrella up','a rainbow'],['🌅','☀️','🌙','sunrise','midday','night'],['🌾','🍞','🥪','wheat','bread','a sandwich'],['👶','🧒','🧑','a baby','a child','a grown-up'],['✉️','📮','📬','write a letter','post it','it arrives'],['🛁','🧼','🧸','run the bath','wash','cosy and clean'],['🐛','🍃','🦋','a caterpillar','eats leaves','a butterfly']];
addStep('ti',null,{name:'First, next, last',y:0,gen:()=>{const s=pick(SEQ),w=pick(['first','next','last']),i={first:0,next:1,last:2}[w];
 return Q({big:`What happens ${w}?`,line:`${s[3]}, ${s[4]}, ${s[5]}. What happens ${w}?`,scene:`<p class="seqw">${s[3]} … ${s[4]} … ${s[5]}</p>`,ans:s[i],ch:shuffle([0,1,2]).map(j=>({v:s[j],h:`<span class="emo">${s[j]}</span>`,s:s[j+3]})),help:`Think about the story. ${s[3]}, then ${s[4]}, then ${s[5]}.`,right:`${w==='first'?'First':w==='next'?'Next':'Last'}: ${s[i+3]}!`,wide:true})}});
const DAYPART=[['breakfast','the morning'],['lunch','the middle of the day'],['tea time','the evening'],['getting up','the morning'],['going to bed','the evening'],['the sun rising','the morning'],['school starting','the morning'],['the moon coming out','the night']];
addStep('ti','Days of the week',{name:'Yesterday, today, tomorrow',y:1,gen:()=>{const k=rnd(0,2);
 if(k<2){const i=rnd(0,6),wy=pick(['yesterday','tomorrow']);const a=DAYS[(i+(wy==='tomorrow'?1:6))%7];return Q({big:`Today is ${DAYS[i]}`,line:`Today is ${DAYS[i]}. What day ${wy==='tomorrow'?'will it be tomorrow':'was it yesterday'}?`,scene:'',ans:a,ch:sC(a,[DAYS[(i+1)%7],DAYS[(i+6)%7],DAYS[(i+2)%7],DAYS[i]]),help:wy==='tomorrow'?'Tomorrow is the day after today.':'Yesterday was the day before today.',right:`${a}!`,wide:true})}
 const ORD=['getting up','breakfast','school starting','lunch','tea time','going to bed'];let ia=rnd(0,5),ib=rnd(0,5);while(Math.abs(ia-ib)<2)ib=rnd(0,5);const a=DAYPART.find(d=>d[0]===ORD[ia]),b=DAYPART.find(d=>d[0]===ORD[ib]);
 const bef=Math.random()<.5,ans=(bef?ia<ib:ia>ib)?a[0]:b[0];return Q({big:`Which comes ${bef?'before':'after'}?`,line:`Which comes ${bef?'first in the day':'later in the day'}: ${a[0]} or ${b[0]}?`,scene:'',ans,ch:shuffle([a[0],b[0]]).map(v=>({v,h:v,s:v})),help:`${a[0][0].toUpperCase()+a[0].slice(1)} is in ${a[1]}. ${b[0][0].toUpperCase()+b[0].slice(1)} is in ${b[1]}.`,right:`${ans}!`,wide:true})}});
const h24=(h,m)=>`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
const h12=(h,m)=>`${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h<12?'am':'pm'}`;
const h12s=(h,m)=>`${h%12||12}${m?' '+(m<10?'oh '+m:m):''} ${h<12?'a m':'p m'}`;
addStep('ti','Morning or afternoon (am, pm)',{name:'24-hour clock',y:3,gen:()=>{const h=rnd(1,23),m=pick([0,0,15,30,45]),to24=Math.random()<.5;
 const alts=[[h<12?h+12:h-12,m],[(h+2)%24||2,m],[h,(m+30)%60]].filter(([x])=>x!==h||true);
 if(to24){const o=[[h,m],...alts.slice(0,2)];return Q({big:h12(h,m),line:`${h12s(h,m)}. What is that on a 24-hour clock?`,scene:'',ans:h24(h,m),ch:shuffle(o).map(([a,b])=>({v:h24(a,b),h:h24(a,b),s:h24(a,b)})),help:'After midday, add 12 to the hour. 1 pm is 13:00.',right:`${h24(h,m)}!`,wide:true})}
 const o=[[h,m],...alts.slice(0,2)];return Q({big:h24(h,m),line:`${h24(h,m)}. What time is that?`,scene:'',ans:h12(h,m),ch:shuffle(o).map(([a,b])=>({v:h12(a,b),h:h12(a,b),s:h12s(a,b)})),help:'If the hour is 13 or more, take away 12 and it is pm.',right:`${h12(h,m)}!`,wide:true})}});

/* ---------- shapes and position ---------- */
const POS={on:[60,6],under:[62,100],'next to':[150,106],in:[60,58],behind:[40,34],'in front of':[60,104]};
function posSvg(where,id,obj){const[x,y]=POS[where],sp=`<use href="#s-${id}" x="${x}" y="${y}" width="${where==='in'?44:54}" height="${where==='in'?44:54}"/>`;
 const box=obj==='box'?`<rect x="40" y="62" width="100" height="70" rx="6" fill="#ffb547" stroke="#7a3b00" stroke-width="4"/><rect x="34" y="56" width="112" height="14" rx="4" fill="#ff9f43" stroke="#7a3b00" stroke-width="4"/>`
  :`<rect x="30" y="62" width="120" height="16" rx="4" fill="#c98b4b" stroke="#5a3a1a" stroke-width="4"/><rect x="40" y="76" width="12" height="82" fill="#c98b4b" stroke="#5a3a1a" stroke-width="3"/><rect x="128" y="76" width="12" height="82" fill="#c98b4b" stroke="#5a3a1a" stroke-width="3"/>`;
 const inside=obj==='box'?`<rect x="44" y="66" width="92" height="40" fill="#7a3b00" opacity=".35"/>`:'';
 const front=obj==='box'&&where==='in'?`<rect x="40" y="96" width="100" height="36" fill="#ffb547" stroke="#7a3b00" stroke-width="4"/>`:'';
 const body=where==='behind'?sp+box:where==='in'?box+inside+sp+front:box+sp;
 return svgw(210,180,`<rect x="0" y="160" width="210" height="6" fill="#5fd36b"/>${body}`)}
const POSOK={box:['on','next to','in','behind','in front of'],table:['on','under','next to','behind','in front of']};
addStep('sh','Flat shapes',{name:'Position words',y:0,gen:()=>{const obj=pick(['box','table']),where=pick(POSOK[obj]),id=pick(AN);
 const pool=POSOK[obj].filter(x=>x!==where&&!(where==='under'&&x==='in front of')&&!(where==='in front of'&&x==='under'));const o=shuffle([where,...shuffle(pool).slice(0,2)]);
 return Q({big:`Where is the ${SG[id]}?`,line:`Where is the ${SG[id]}? Look at the ${obj}.`,scene:posSvg(where,id,obj),ans:where,ch:o.map(v=>({v,h:`${v} the ${obj}`,s:`${v} the ${obj}`})),help:`Look where the ${SG[id]} is. Is it on top, underneath, beside, inside, behind or in front?`,right:`The ${SG[id]} is ${where} the ${obj}!`,wide:true})}});

/* ---------- measures ---------- */
const UNITQ=[['the length of a pencil','cm'],['how tall a door is','m'],['how heavy an apple is','g'],['how heavy a big dog is','kg'],['how much water is in a cup','ml'],['how much water is in a bath','l'],['how hot the bath water is','°C'],['the length of a football pitch','m'],['the length of a ladybird','cm'],['how heavy a feather is','g'],['how heavy a bag of potatoes is','kg'],['how much medicine is on a spoon','ml'],['how much juice is in a big bottle','l'],['how cold a snowy day is','°C'],['how long a swimming pool is','m'],['how heavy {KID} is','kg']];
const UNITN={cm:'centimetres',m:'metres',g:'grams',kg:'kilograms',ml:'millilitres',l:'litres','°C':'degrees Celsius'};
const UNITK={cm:'len',m:'len',g:'mass',kg:'mass',ml:'cap',l:'cap','°C':'temp'};
addStep('me','Compare measures (< > =)',{name:'Which unit?',y:2,gen:()=>{const[t,u]=pick(UNITQ);const kinds=shuffle([...new Set(Object.values(UNITK))].filter(k=>k!==UNITK[u])).slice(0,2);/* no two units of the same kind: a door can be measured in m or cm */
 const o=shuffle([u,...kinds.map(k=>pick(Object.keys(UNITN).filter(x=>UNITK[x]===k)))]);
 return Q({big:'Which unit?',line:`Which unit would you use for ${t}?`,scene:`<p class="seqw">${t}</p>`,ans:u,ch:o.map(v=>({v,h:`${v}<small style="display:block;font-size:15px">${UNITN[v]}</small>`,s:UNITN[v]})),help:{len:'Centimetres for small lengths, metres for big ones.',mass:'Grams for light things, kilograms for heavy things.',cap:'Millilitres for a little, litres for a lot.',temp:'Temperature is measured in degrees Celsius.'}[UNITK[u]],right:`${UNITN[u]}!`})}});
function gScale(v,st){const max=st*10,cx=110,cy=120,r=90;let t=`<path d="M20 120 A90 90 0 0 1 200 120" fill="#fff6c8" stroke="#3b2448" stroke-width="4"/>`;
 for(let i=0;i<=10;i++){const a=Math.PI*(1-i/10);t+=`<line x1="${cx+r*Math.cos(a)}" y1="${cy-r*Math.sin(a)}" x2="${cx+(r-14)*Math.cos(a)}" y2="${cy-(r-14)*Math.sin(a)}" stroke="#3b2448" stroke-width="3"/>${i%2===0?`<text x="${cx+(r-32)*Math.cos(a)}" y="${cy-(r-32)*Math.sin(a)+5}" font-size="12" text-anchor="middle" fill="#3b2448">${i*st}</text>`:''}`}
 const a=Math.PI*(1-v/max);return svgw(220,140,t+`<text x="110" y="136" font-size="13" text-anchor="middle" fill="#3b2448">grams</text><line x1="${cx}" y1="${cy}" x2="${cx+(r-20)*Math.cos(a)}" y2="${cy-(r-20)*Math.sin(a)}" stroke="#ff5fa2" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="#3b2448"/>`)}
const GTH=[['an apple','g','100 g'],['a bag of flour','kg','1 kg'],['a pencil','g','5 g'],['a baby','kg','4 kg'],['a pineapple','kg','1 kg'],['a strawberry','g','15 g'],['a bicycle','kg','12 kg'],['a slice of bread','g','40 g'],['a cat','kg','4 kg'],['a banana','g','120 g'],['a sofa','kg','50 kg'],['a coin','g','5 g']];
addStep('me','Metres and centimetres',{name:'Grams and kilograms',y:3,gen:()=>{const k=rnd(0,2);
 if(k===0){const st=pick([50,100]),v=rnd(1,9)*st;return Q({big:'How heavy?',line:'Read the scale. How many grams?',scene:gScale(v,st),ans:String(v),ch:nC(v,st,st).map(c=>({...c,h:c.h+' g',s:c.v+' grams'})),help:`The marks go up in ${st}s. Count along to the pointer.`,right:`${v} grams!`})}
 if(k===1){const kg=rnd(1,9),half=Math.random()<.3,g=kg*1000+(half?500:0);const lbl=half?`${kg} and a half kg`:`${kg} kg`;const o=shuffle([g,kg*100+(half?50:0),kg*10000].map(String));return Q({big:`${lbl} = ? g`,line:`How many grams are in ${lbl.replace('kg','kilograms')}?`,scene:'',ans:String(g),ch:o.map(v=>({v,h:v+' g',s:v+' grams'})),help:'1 kilogram is 1000 grams.',right:`${g} grams!`})}
 const[t,u,e]=pick(GTH);const wrong=u==='g'?e.replace(' g',' kg'):e.replace(' kg',' g');return Q({big:`${t[0].toUpperCase()+t.slice(1)}?`,line:`About how heavy is ${t}?`,scene:'',ans:e,ch:shuffle([e,wrong]).map(v=>({v,h:v,s:v.replace(' kg',' kilograms').replace(' g',' grams')})),help:'A kilogram is about as heavy as a bag of sugar. A gram is tiny, like a paper clip.',right:`About ${e}!`})}});

/* ---------- fractions ---------- */
const PLF={2:'halves',3:'thirds',4:'quarters',5:'fifths',6:'sixths',8:'eighths',10:'tenths',12:'twelfths'};
const EQ=[[1,2,4],[1,2,6],[1,2,8],[1,2,10],[1,3,6],[2,3,6],[1,4,8],[3,4,8],[1,5,10],[2,5,10],[1,4,12],[2,4,8],[1,6,12]];
addStep('fr','Tenths',{name:'Equivalent fractions',y:3,gen:()=>{const[n,d,D]=pick(EQ),N=n*D/d,ask=rnd(0,1);
 const sc=`<div class="eqb">${bar(d,n,240)}${bar(D,ask?N:0,240)}</div>`;
 if(ask===0)return Q({big:`${fracH(n,d)} = ${fracH('?',D)}`,line:`${fracS(n,d)} is the same as how many ${PLF[D]}?`,scene:sc,ans:String(N),ch:nC(N,1,1),help:`Each ${fracS(1,d).replace('one ','')} is cut into ${D/d}. ${n} times ${D/d}.`,right:`${fracS(n,d)} is ${fracS(N,D)}!`});
 const w=[[N+1,D],[n,D]].filter(([a,b])=>a*d!==n*b);const o=shuffle([[N,D],...w].slice(0,3));return Q({big:`${fracH(n,d)} = ?`,line:`Which fraction is the same as ${fracS(n,d)}? Look at the bars.`,scene:sc,ans:`${N}/${D}`,ch:o.map(([a,b])=>({v:`${a}/${b}`,h:fracH(a,b),s:fracS(a,b)})),help:'Equal fractions cover the same amount of the bar.',right:`${fracS(N,D)}!`})}});

/* ---------- charts ---------- */
const TBL=[['Class','Cats','Dogs'],['Class','Apples','Bananas'],['Class','Girls','Boys'],['Class','Walk','Car']];
addStep('st','Bar charts',{name:'Tables',y:3,gen:()=>{const h=pick(TBL),rows=shuffle(['Owls','Robins','Foxes','Badgers','Wrens']).slice(0,3),v=rows.map(()=>[rnd(3,15),rnd(3,15)]);const r=rnd(0,2),c=rnd(0,1),k=rnd(0,2);
 const html=`<table class="chart dtab"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map((x,i)=>`<tr><td>${x}</td><td>${v[i][0]}</td><td>${v[i][1]}</td></tr>`).join('')}</table>`;
 if(k===0){const a=v[r][c];return Q({big:`${rows[r]}: ${h[c+1]}?`,line:`Look at the table. How many ${h[c+1].toLowerCase()} in ${rows[r]} class?`,scene:html,ans:String(a),ch:nC(a,1,0),help:`Find the ${rows[r]} row, then go along to the ${h[c+1]} column.`,right:`${a}!`})}
 if(k===1){const a=v[r][0]+v[r][1];return Q({big:`${rows[r]} altogether?`,line:`How many ${h[1].toLowerCase()} and ${h[2].toLowerCase()} in ${rows[r]} class altogether?`,scene:html,ans:String(a),ch:nC(a,1,0),help:`Add ${v[r][0]} and ${v[r][1]}.`,right:`${a} altogether!`})}
 const tot=v.map(x=>x[c]),a=rows[tot.indexOf(Math.max(...tot))];if(tot.filter(x=>x===Math.max(...tot)).length>1)return LADS['f-st'].find(x=>x.name==='Tables').gen();
 return Q({big:`Most ${h[c+1].toLowerCase()}?`,line:`Which class has the most ${h[c+1].toLowerCase()}?`,scene:html,ans:a,ch:rows.map(v=>({v,h:v,s:v})),help:`Look down the ${h[c+1]} column for the biggest number.`,right:`${a}!`,wide:true})}});

/* ---------- column and grid methods: she fills each box in the order the method is written, on a big number pad ---------- */
function colPad(){return range(10).map(d=>`<button class="bub fb key" data-v="${d}" aria-label="${d}"><span>${d}</span></button>`).join('')}
function colQ(q){const sc=$('#scene'),box=$('#choices');let pos=0,miss=0;const tok=R;R.first=true;R.lock=false;
 sc.innerHTML=`<div class="fscene">${q.grid}</div>`;box.innerHTML=colPad();box.classList.add('pad');
 const show=()=>{sc.querySelectorAll('.cs').forEach(e=>e.classList.remove('now'));const st=q.seq[pos];const el=$('#'+st.slot);el&&el.classList.add('now');window.__ans=+st.v;$('#sub').textContent=st.say;R.line=st.say;say(st.say)};
 box.querySelectorAll('.bub').forEach(b=>b.onclick=()=>{if(R!==tok||R.lock)return;const st=q.seq[pos],d=b.dataset.v;
  if(d===st.v){const el=$('#'+st.slot);el.textContent=(el.dataset.pre||'')+d;el.classList.add('on');(st.cross||[]).forEach(id=>$('#'+id)&&$('#'+id).classList.add('x'));(st.reveal||[]).forEach(id=>$('#'+id)&&$('#'+id).classList.add('show'));tone([520+pos*30],.08);pos++;miss=0;
   if(pos>=q.seq.length){R.lock=true;window.__ans=-2;box.classList.remove('pad');sc.querySelectorAll('.cs').forEach(e=>e.classList.remove('now'));lvlRec(R.w,R.first,q.sum);$('#sum').innerHTML=`<b>${q.sum}</b>`;done(R.first,`${praise()} ${q.right}`)}else show()}
  else{b.animate([{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'},{transform:'none'}],300);boop();R.first=false;miss++;say(miss>=2?`${st.help} It is ${st.v}.`:st.help);if(miss>=2)box.querySelector(`.bub[data-v="${st.v}"]`).classList.add('glow')}});
 show()}
const dig=n=>String(n).split('').map(Number);
function colAdd(a,b){const A=dig(a),B=dig(b),n=Math.max(A.length,B.length,String(a+b).length);const pad=x=>Array(n-x.length).fill(null).concat(x);const TA=pad(A),TB=pad(B),SM=dig(a+b),TS=pad(SM);
 const PV=['ones','tens','hundreds','thousands'];let cell=(t,c,id)=>`<span class="cc ${c||''}" ${id?`id="${id}"`:''}>${t??''}</span>`;const seq=[];let carry=0;
 for(let i=n-1;i>=0;i--){const p=n-1-i,x=TA[i]||0,y=TB[i]||0,s=x+y+carry;if(i===0&&TA[i]===null&&TB[i]===null){seq.push({slot:'s'+i,v:String(s),say:`Write the ${carry} you carried in the ${PV[p]} answer box.`,help:'Bring down the carried 1.'});break}
  const lead=carry?`${x} add ${y}, add the ${carry} you carried, makes ${s}.`:`${x} add ${y} makes ${s}.`;
  if(s>=10&&i>0){seq.push({slot:'s'+i,v:String(s-10),say:`${PV[p][0].toUpperCase()+PV[p].slice(1)} column. ${lead} Write the ${s-10}…`,help:`${s} is 1 ten and ${s-10} ones. Write the ${s-10}.`});seq.push({slot:'c'+(i-1),v:'1',say:`…and carry the 1 ten under the ${PV[p+1]} column.`,help:'Carry the 1.'});carry=1}
  else{seq.push({slot:'s'+i,v:String(s),say:`${PV[p][0].toUpperCase()+PV[p].slice(1)} column. ${lead}`,help:`${x} add ${y}${carry?' add 1':''}.`});carry=0}}
 const grid=`<div class="colm" style="grid-template-columns:repeat(${n+1},1fr)">${cell('')}${TA.map(d=>cell(d)).join('')}${cell('+','op')}${TB.map(d=>cell(d)).join('')}${cell('','rule')}${cell('')}${TS.map((_,i)=>cell('','cs ans','s'+i)).join('')}${cell('')}${TS.map((_,i)=>cell('','cs car','c'+i)).join('')}</div>`;
 return{grid,seq,sum:`${a} + ${b} = ${a+b}`,ans:a+b}}
function colSub(a,b){const A=dig(a),n=A.length,B=dig(b),TB=Array(n-B.length).fill(null).concat(B);const top=A.slice(),seq=[];const PV=['ones','tens','hundreds'];
 for(let i=n-1;i>=0;i--){const p=n-1-i,y=TB[i]||0;if(top[i]<y){let j=i-1;seq.push({slot:'x'+j,v:String(top[j]-1),say:`${PV[p][0].toUpperCase()+PV[p].slice(1)} column. ${top[i]} take away ${y}? Not enough, so exchange 1 ${PV[p+1].slice(0,-1)} for 10 ${PV[p]}. ${top[j]} ${top[j]===1?PV[p+1].slice(0,-1):PV[p+1]} ${top[j]===1?'becomes':'become'}…`,help:`${top[j]} take away 1.`,cross:['t'+j],reveal:['o'+i]});top[j]--;top[i]+=10}
  const r=top[i]-y;if(i===0&&r===0&&n>1)break;seq.push({slot:'s'+i,v:String(r),say:`${PV[p][0].toUpperCase()+PV[p].slice(1)} column. ${top[i]} take away ${y} leaves ${r}.`,help:`${top[i]} take away ${y}.`})}
 const cell=(t,c,id,pre)=>`<span class="cc ${c||''}" ${id?`id="${id}"`:''} ${pre?`data-pre="${pre}"`:''}>${t??''}</span>`;
 const grid=`<div class="colm" style="grid-template-columns:repeat(${n+1},1fr)">${cell('')}${A.map((_,i)=>cell('','cs xch','x'+i)).join('')}${cell('')}${A.map((d,i)=>cell(`<i class="ox" id="o${i}">1</i><b id="t${i}">${d}</b>`)).join('')}${cell('−','op')}${TB.map(d=>cell(d)).join('')}${cell('','rule')}${cell('')}${A.map((_,i)=>cell('','cs ans','s'+i)).join('')}</div>`;
 return{grid,seq,sum:`${a} − ${b} = ${a-b}`,ans:a-b}}
/* one exchange per column at most, never from a 0: the method she meets first in Year 3 */
function subOK(a,b){const A=dig(a),B=dig(b),n=A.length,T=Array(n-B.length).fill(0).concat(B),top=A.slice(),lent=new Set();for(let i=n-1;i>=0;i--){if(top[i]<T[i]){if(i===0||top[i-1]===0||lent.has(i))return false;top[i-1]--;top[i]+=10;lent.add(i-1)}}return a-b>0}
function gridMul(a,k){const t=Math.floor(a/10)*10,o=a%10,p1=t*k,p2=o*k,tot=a*k;const cell=(t,c,id)=>`<span class="cc ${c||''}" ${id?`id="${id}"`:''}>${t??''}</span>`;const seq=[];
 const boxes=(id,n)=>dig(n).map((_,i)=>cell('','cs ans',id+i)).join('');const put=(id,n,say,help)=>dig(n).forEach((d,i)=>seq.push({slot:id+i,v:String(d),say:i===0?say:`…and the next digit.`,help}));
 put('p',p1,`Split ${a} into ${t} and ${o}. First, ${t} times ${k}. ${t/10} times ${k} is ${t/10*k}, so ${t} times ${k} is…`,`${t/10} times ${k}, then times 10.`);put('q',p2,`Now ${o} times ${k} is…`,`${o} times ${k}.`);put('r',tot,`Add them: ${p1} add ${p2} makes…`,`${p1} add ${p2}.`);
 const grid=`<div class="gridm"><span class="gh">×</span><span class="gh">${t}</span><span class="gh">${o}</span><span class="gh">${k}</span><span class="gb">${boxes('p',p1)}</span><span class="gb">${boxes('q',p2)}</span><span class="gh tl">total</span><span class="gb tot">${boxes('r',tot)}</span></div>`;
 return{grid,seq,sum:`${a} × ${k} = ${tot}`,ans:tot}}

/* ---------- new stall: Picnic Party (groups, arrays and sharing) ---------- */
const PLATE=(n,id)=>`<div class="plate">${range(n).map(()=>spr(id,'sp tt')).join('')}</div>`;
const arr=(r,c,id)=>`<div class="arr" style="grid-template-columns:repeat(${c},auto)">${range(r*c).map(()=>spr(id,'sp tt')).join('')}</div>`;
const STORYX=[(a,k)=>[`There are ${a} ponds. Each pond has ${k} ducks. How many ducks?`,a*k],(a,k)=>[`${a*k} cupcakes are shared between ${a} plates. How many on each plate?`,k],(a,k)=>[`Each unicorn has ${k} ribbons. There are ${a} unicorns. How many ribbons?`,a*k],(a,k)=>[`${a*k} strawberries go into bags of ${k}. How many bags?`,a],(a,k)=>[`{KID} has ${a} boxes with ${k} gems in each. How many gems?`,a*k],(a,k)=>[`${a*k} children get into teams of ${k}. How many teams?`,a],(a,k)=>[`A bunny hops ${k} steps, ${a} times. How many steps?`,a*k],(a,k)=>[`${a*k} pennies are shared between ${a} friends. How much does each get?`,k]];
FAIR.push({id:'gp',name:'Picnic Party',what:'Groups and sharing',icon:'bun',row:'md',steps:[
 {name:'Share it fairly',y:0,gen:()=>{const p=pick([2,2,3]),e=rnd(1,p===2?5:3),n=p*e,id=pick(['berry','cake','star','gem']);
  if(Math.random()<.4){const fair=Math.random()<.5,a=fair?e:e+1,b=fair?e:Math.max(0,e-1);return Q({big:'Is it fair?',line:`Is it fair? Does each plate have the same?`,scene:row(PLATE(a,id)+PLATE(b,id)),ans:fair?'yes':'no',ch:[{v:'yes',h:'yes, fair',s:'yes, it is fair'},{v:'no',h:'no, not fair',s:'no, it is not fair'}],help:'Count each plate. Fair means they have the same.',right:fair?`Fair! ${a} each.`:`Not fair! ${a} and ${b}.`,wide:true})}
  return Q({big:`Share ${n} on ${p} plates`,line:`Share ${n} ${PL[id]} fairly onto ${p} plates. How many on each plate?`,scene:`${things(n,id)}${row(range(p).map(()=>'<div class="plate"></div>').join(''))}`,ans:String(e),ch:nC(e,1,1),help:`Give one to each plate, then again, until they are all gone.`,right:`${e} on each plate!`})}},
 {name:'Arrays',y:1,gen:()=>{const r=rnd(2,5),c=pick([2,5,10].filter(x=>x*r<=30)),id=pick(AN),k=rnd(0,2);
  if(k===0)return Q({big:'How many altogether?',line:`${r} rows of ${c}. How many altogether?`,scene:arr(r,c,id),ans:String(r*c),ch:nC(r*c,c,1),help:`Count in ${c}s, one row at a time.`,right:`${r} rows of ${c} make ${r*c}!`});
  if(k===1)return Q({big:'How many rows?',line:`How many rows are there?`,scene:arr(r,c,id),ans:String(r),ch:nC(r,1,1),help:'A row goes across, from left to right.',right:`${r} rows!`});
  return Q({big:'How many in each row?',line:'How many are in each row?',scene:arr(r,c,id),ans:String(c),ch:nC(c,1,1),help:'Count along one row.',right:`${c} in each row!`})}},
 {name:'Any order: 3 × 4 = 4 × 3',y:2,gen:()=>{const k=pick([2,5,10]),a=pick(range(9).map(i=>i+2).filter(x=>x!==k)),kind=rnd(0,2);
  if(kind===0)return Q({big:`${a} × ${k} = ${a*k}`,line:`${a} times ${k} is ${a*k}. So what is ${k} times ${a}?`,scene:a*k<=30?arr(Math.min(a,k),Math.max(a,k),pick(AN)):'',ans:String(a*k),ch:nC(a*k,k,1),help:'Turn the array round. It is the same number.',right:`${k} × ${a} = ${a*k} too!`});
  if(kind===1){const o=shuffle([`${k} × ${a}`,`${a} + ${k}`,`${a} × ${a}`]);return Q({big:`${a} × ${k}`,line:`Which is the same as ${a} times ${k}?`,scene:'',ans:`${k} × ${a}`,ch:o.map(v=>({v,h:v,s:v.replace('×','times').replace('+','add')})),help:'Times can be done in any order.',right:`${a} × ${k} = ${k} × ${a}!`,wide:true})}
  return Q({big:`${a*k} ÷ ${k} and ${k} ÷ ${a*k}`,line:`Is ${a*k} divided by ${k} the same as ${k} divided by ${a*k}?`,scene:'',ans:'no',ch:[{v:'yes',h:'yes',s:'yes'},{v:'no',h:'no',s:'no'}],help:'Sharing cannot be swapped round. Times can, but divide cannot.',right:`No! ${a*k} ÷ ${k} = ${a}, but ${k} ÷ ${a*k} is less than 1. Sharing cannot be swapped round.`})}},
 {name:'Story sums: times and sharing',y:2,gen:()=>{const k=pick([2,5,10]),a=rnd(2,10),[t,ans]=pick(STORYX)(a,k);return Q({big:t.split('. ').slice(-1)[0],line:t,scene:`<p class="seqw">${t}</p>`,ans:String(ans),ch:nC(ans,ans===a*k?k:1,1),help:'Draw it in your head: groups of the same size. Times to find the total, share to find each part.',right:`${ans}!`})}}
]});
/* ---------- new stall: Number Tower (story sums, fact families, written methods) ---------- */
const STORYP=[(a,b)=>[`{KID} has ${a} stickers. Mum gives her ${b} more. How many now?`,a+b],(a,b)=>[`There are ${a+b} ducks on the pond. ${b} fly away. How many are left?`,a],(a,b)=>[`${a} bunnies are in the meadow. ${b} more hop in. How many bunnies?`,a+b],(a,b)=>[`{KID} had ${a+b} sweets. She ate ${b}. How many are left?`,a],(a,b)=>[`A unicorn has ${a} stars. A friend has ${b}. How many altogether?`,a+b],(a,b)=>[`There were ${a+b} cupcakes. ${b} were eaten. How many are left?`,a],(a,b)=>[`{KID} read ${a} pages, then ${b} more. How many pages?`,a+b],(a,b)=>[`${a+b} children were at the party. ${b} went home. How many stayed?`,a],(a,b)=>[`{KID} has ${a+b} beads. ${a} are pink. The rest are blue. How many are blue?`,b]];
FAIR.push({id:'wm',name:'Number Tower',what:'Story sums and methods',icon:'gem',steps:[
 {name:'Story sums: adding and taking away',y:1,row:'as',gen:()=>{const a=rnd(3,12),b=rnd(2,Math.min(9,20-a)),[t,ans]=pick(STORYP)(a,b);return Q({big:t.split('. ').slice(-1)[0],line:t,scene:`<p class="seqw">${t}</p>`,ans:String(ans),ch:nC(ans,1,0),help:'Is it getting bigger, or getting smaller? Bigger means add. Smaller means take away.',right:`${ans}!`})}},
 {name:'Fact families: + and −',y:2,row:'as',gen:()=>{const a=rnd(4,45),b=rnd(3,45),c=a+b,k=rnd(0,2);
  if(k===0){const ask=pick([[`${c} − ${b}`,a],[`${c} − ${a}`,b],[`${b} + ${a}`,c]]);return Q({big:`${a} + ${b} = ${c}`,line:`${a} add ${b} is ${c}. So what is ${ask[0].replace('−','take away').replace('+','add')}?`,scene:'',ans:String(ask[1]),ch:nC(ask[1],10,0),help:'The same three numbers make a fact family. You do not need to work it out again.',right:`${ask[0]} = ${ask[1]}!`})}
  if(k===1){const o=shuffle([`${c} − ${b} = ${a}`,`${b} − ${c} = ${a}`,`${a} + ${c} = ${b}`]);return Q({big:`${a} + ${b} = ${c}`,line:`Which one belongs in the same fact family as ${a} add ${b} equals ${c}?`,scene:'',ans:`${c} − ${b} = ${a}`,ch:o.map(v=>({v,h:v,s:v.replace('−','take away').replace('+','add').replace('=','equals')})),help:'Take away starts with the biggest number.',right:`${c} − ${b} = ${a}!`,wide:true})}
  const o=shuffle([`${c} − ${b}`,`${a} − ${b}`,`${c} + ${b}`]);return Q({big:`Check ${a} + ${b} = ${c}`,line:`Which take away would check that ${a} add ${b} is ${c}?`,scene:'',ans:`${c} − ${b}`,ch:o.map(v=>({v,h:v,s:v.replace('−','take away').replace('+','add')})),help:`Take away undoes adding. Start from ${c}.`,right:`${c} − ${b} = ${a}. It checks!`,wide:true})}},
 {name:'Column adding',y:3,row:'as',gen:()=>{const big=Math.random()<.6,a=big?rnd(100,699):rnd(15,89),b=big?rnd(15,299):rnd(15,89);const m=colAdd(a,b);return Q({col:true,big:`${a} + ${b}`,line:`Column adding. ${a} add ${b}. Start with the ones.`,grid:m.grid,seq:m.seq,sum:m.sum,right:`${m.sum.replace(/=/,'equals')}!`,k:`ca${a}+${b}`})}},
 {name:'Column taking away',y:3,row:'as',gen:()=>{let a,b,g=0;do{a=Math.random()<.6?rnd(200,999):rnd(30,99);b=rnd(11,a>99?Math.min(a-5,399):a-5)}while(!subOK(a,b)&&g++<200);const m=colSub(a,b);return Q({col:true,big:`${a} − ${b}`,line:`Column taking away. ${a} take away ${b}. Start with the ones.`,grid:m.grid,seq:m.seq,sum:m.sum,right:`${m.sum.replace(/=/,'equals')}!`,k:`cs${a}-${b}`})}},
 {name:'Two-digit times one-digit',y:3,row:'md',gen:()=>{const k=pick([2,3,4,5,8,10]),a=rnd(12,49);const m=gridMul(a,k);return Q({col:true,big:`${a} × ${k}`,line:`${a} times ${k}. Split ${a} into tens and ones.`,grid:m.grid,seq:m.seq,sum:m.sum,right:`${m.sum.replace('×','times').replace('=','equals')}!`,k:`gm${a}x${k}`})}}
]});
LADS['f-gp']=FAIR.find(f=>f.id==='gp').steps;LADS['f-wm']=FAIR.find(f=>f.id==='wm').steps;
/* fairQ renders the new column and grid questions */
{const _fq=fairQ;fairQ=function(x){const q=x.it;if(q.col){wPrompt(q.big,'',q.line);colQ(q);return}$('#choices').classList.remove('pad');return _fq(x)}}
