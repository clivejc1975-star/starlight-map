
/* Puzzle Castle: Detective Fox. Five puzzle types x three tiers (Y1, Y2, 7+ standard). */
(function(){
const K=LK,{rnd,pick,shuffle}=K;
const TYPES={next:{n:'What comes next?',e:'➡️'},odd:{n:'Odd one out',e:'🙃'},goes:{n:'Goes with',e:'🔗'},code:{n:'Secret codes',e:'🔐'},grid:{n:'Pattern grids',e:'🔮'}};/* audit 7 Dec: display name only (ids unchanged); "magic square" is a maths term for equal sums */
const TIERS=['b','s','g'];
const L={id:'puz',name:'Puzzle Castle',icon:'🧩',what:'Detective Fox puzzles',
 covers:'Reasoning: 7+ entry style (verbal and non-verbal) plus Y1/Y2 maths patterns and sequences',
 STEPS:[{id:'p',name:'Pebble Detective',yr:'Reception',y:0,skills:['p-next','p-odd','p-goes']}].concat([{id:'b',name:'Bronze Detective',yr:'Year 1',y:1},{id:'s',name:'Silver Detective',yr:'Year 2',y:2},{id:'g',name:'Gold Detective',yr:'7+ entry standard (Year 2 to 3)',y:2}].map(s=>({...s,skills:Object.keys(TYPES).map(t=>s.id+'-'+t)})))};

/* ---------- pictures ---------- */
const CAT={
 farm:['🐄','🐖','🐑','🐓','🐴','🦆','🐐'],wild:['🦁','🐘','🦒','🦓','🐯','🐒','🦛'],sea:['🐠','🐙','🦀','🐬','🐳','🦈'],
 bird:['🦉','🦜','🦢','🦩','🐦','🦅'],car:['🚗','🚌','🚲','🚂','🚜','🚒'],sky:['✈️','🚁','🚀','🎈'],
 fruit:['🍎','🍌','🍐','🍇','🍓','🍊','🍒'],veg:['🥕','🥦','🥬','🥔','🧅','🧄'],/* audit 7 Dec (reasoning-1): no cucumber or sweetcorn, which are fruit to a botanist and would give a second odd one out */
 clothes:['👗','👕','🧦','👒','🧤','🧣','👟'],toy:['🧸','🪀','🪁','⚽','🎲'],
 music:['🎻','🎺','🥁','🎸','🎹','🪗'],weather:['☀️','🌧️','❄️','🌈','⛈️','🌪️'],flower:['🌸','🌻','🌷','🌹','🌼']};
const WHY={farm:'farm animals',wild:'wild animals',sea:'sea creatures',bird:'birds',car:'things that go on land',sky:'things that fly',fruit:'fruit',veg:'vegetables',clothes:'clothes',toy:'toys',music:'musical instruments',weather:'kinds of weather',flower:'flowers'};
/* audit 7 Dec (reasoning-1): names said aloud instead of emoji (a voice reads emoji badly), and why the odd one out does not fit */
const NM={'🍎':'apple','🍌':'banana','⭐':'star','🐱':'cat','🚗':'car','🌸':'pink flower','🐟':'fish','🎈':'balloon','🍓':'strawberry','🦆':'duck','🧸':'teddy','🌙':'moon',
 '🍒':'cherry','🌹':'rose','🚒':'fire engine','❤️':'heart','🌻':'sunflower','🐥':'chick','🧀':'cheese','🍋':'lemon','🥦':'broccoli','🐸':'frog','🍀':'clover leaf','🌲':'tree','🥒':'cucumber','🦖':'dinosaur','🐳':'whale','🫐':'blueberry','🧢':'cap','🚙':'car','👖':'pair of jeans','🦋':'butterfly',
 '🐄':'cow','🐖':'pig','🐑':'sheep','🐓':'cockerel','🐴':'horse','🐐':'goat','🦁':'lion','🐘':'elephant','🦒':'giraffe','🦓':'zebra','🐯':'tiger','🐒':'monkey','🦛':'hippo','🐠':'fish','🐙':'octopus','🦀':'crab','🐬':'dolphin','🦈':'shark',
 '🦉':'owl','🦜':'parrot','🦢':'swan','🦩':'flamingo','🐦':'bird','🦅':'eagle','🚌':'bus','🚲':'bike','🚂':'train','🚜':'tractor','✈️':'plane','🚁':'helicopter','🚀':'rocket','🍐':'pear','🍇':'bunch of grapes','🍊':'orange',
 '🥕':'carrot','🥬':'lettuce','🥔':'potato','🧅':'onion','🧄':'garlic','👗':'dress','👕':'T-shirt','🧦':'sock','👒':'hat','🧤':'glove','🧣':'scarf','👟':'trainer','🪀':'yo-yo','🪁':'kite','⚽':'football','🎲':'dice',
 '🎻':'violin','🎺':'trumpet','🥁':'drum','🎸':'guitar','🎹':'keyboard','🪗':'accordion','☀️':'sun','🌧️':'rain cloud','❄️':'snowflake','🌈':'rainbow','⛈️':'storm cloud','🌪️':'tornado','🌷':'tulip','🌼':'daisy',
 '✋':'hand','🦶':'foot','👓':'glasses','👀':'eyes','🎧':'headphones','👂':'ear','🐰':'rabbit','🐿️':'squirrel','🌰':'nut','🐼':'panda','🎋':'bamboo','🪺':'nest','🕷️':'spider','🕸️':'web','🌊':'sea','🐪':'camel','🏜️':'desert',
 '🔥':'fire','🐭':'mouse','⬆️':'up arrow','⬇️':'down arrow','😀':'happy face','😢':'sad face','🐢':'tortoise','🐇':'rabbit','💗':'heart'};
const nm=e=>NM[e]||'picture';L.NM=NM;
const NOTA={farm:'is not a farm animal',wild:'is not a wild animal',sea:'does not live in the sea',bird:'is not a bird',car:'does not travel on land',sky:'does not fly',fruit:'is not a fruit',veg:'is not a vegetable',clothes:'is not something you wear',toy:'is not a toy',music:'is not a musical instrument',weather:'is not a kind of weather',flower:'is not a flower'};
const FAR=[['farm','car'],['fruit','clothes'],['wild','music'],['sea','toy'],['flower','car'],['bird','fruit'],['veg','toy'],['weather','farm']];
const NEAR=[['farm','wild'],['fruit','veg'],['sea','farm'],['car','sky'],['bird','wild'],['flower','veg']];

/* ---------- shapes for magic squares ---------- */
const COL={red:'#ff5f7e',blue:'#4dabf7',green:'#69db7c',gold:'#ffd43b',purple:'#b197fc'};
const CN=Object.keys(COL);
function shape(k,c,size=1,rot=0){const s=34*size,f=COL[c],st='stroke="#fff7e0" stroke-width="3" stroke-linejoin="round"';
 const p={circle:`<circle r="${s}" fill="${f}" ${st}/>`,square:`<rect x="${-s}" y="${-s}" width="${2*s}" height="${2*s}" rx="6" fill="${f}" ${st}/>`,
  tri:`<path d="M0 ${-s*1.1}L${s*1.05} ${s*.8}L${-s*1.05} ${s*.8}Z" fill="${f}" ${st}/>`,
  star:`<path d="${starPath(s)}" fill="${f}" ${st}/>`,heart:`<path d="M0 ${s*.9}C${-s*1.4} 0 ${-s*.9} ${-s*1.2} 0 ${-s*.4}C${s*.9} ${-s*1.2} ${s*1.4} 0 0 ${s*.9}Z" fill="${f}" ${st}/>`,
  arrow:`<path d="M0 ${-s*1.1}L${s*.8} ${-s*.1}H${s*.3}V${s*1}H${-s*.3}V${-s*.1}H${-s*.8}Z" fill="${f}" ${st}/>`}[k];
 return `<svg width="96" height="96" viewBox="-48 -48 96 96"><g transform="rotate(${rot})">${p}</g></svg>`}
function starPath(r){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r*1.05;d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+' '+(Math.sin(a)*rr).toFixed(1)}return d+'Z'}
const many=(e,n)=>`<span class="pz-many" style="grid-template-columns:repeat(${n<=3?n:n===4?2:n<=6?3:n<=8?4:5},auto);font-size:${n>=3?24:32}px">${Array.from({length:n},()=>`<i>${e}</i>`).join('')}</span>`;
const cell=h=>`<div class="pz-c">${h}</div>`;
const gridHTML=(cells,n)=>`<div class="pz-grid" style="grid-template-columns:repeat(${n},112px)">${cells.map(c=>c===null?'<div class="pz-c q">?</div>':cell(c)).join('')}</div>`;

/* ---------- number distractors ---------- */
const numOpts=(ans,cands)=>{const s=new Set([ans]);for(const c of shuffle(cands))if(c>=0&&s.size<4)s.add(c);let k=1;while(s.size<4){s.add(ans+k*(k%2?1:-1)+(ans<3?3:0));k++}const o=shuffle([...s]);return{opts:o.map(String),ans:o.indexOf(ans)}};
const picOpts=(ans,pool)=>{const o=shuffle([ans,...shuffle(pool.filter(x=>x!==ans)).slice(0,3)]);return{opts:o,ans:o.indexOf(ans)}};

/* ---------- generators: each returns {say, html, opts, ans, why, wordy} ---------- */
const G={};
const NWS=n=>({1:'ones',2:'twos',3:'threes',4:'fours',5:'fives',6:'sixes',7:'sevens',8:'eights',9:'nines',10:'tens'})[n]||n+'s';
G['b-next']=()=>{if(Math.random()<.5){const pats=[[0,1],[0,0,1],[0,1,1],[0,1,2]];const p=pick(pats),cat=pick(Object.keys(CAT)),em=shuffle(CAT[cat]).slice(0,3);
  const len=rnd(6,7),seq=Array.from({length:len},(_,i)=>em[p[i%p.length]]),ans=em[p[len%p.length]];const used=em.slice(0,Math.max(...p)+1);const extra=shuffle(CAT[cat].filter(x=>!em.includes(x)));const pool=[...used,...extra].filter(x=>x!==ans).slice(0,3);const oo=shuffle([ans,...pool]);const o={opts:oo,ans:oo.indexOf(ans)};
  return{say:'Look at the pattern. What comes next?',html:`<div class="pz-seq">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,...o,why:`The group that repeats is ${p.map(i=>nm(em[i])).join(', ')}. ${len%p.length?'The last group is not finished, so carry on the group':'The last group is finished, so a new group starts'}: next comes the ${nm(ans)}.`}}
 const step=pick([1,1,2,10]),start=step===10?10*rnd(0,5):step===2?2*rnd(1,10):rnd(1,30)/* audit 7 Dec (reasoning-1): Year 1 counts in twos on even numbers (multiples of 2) and in tens on multiples of 10 */,seq=Array.from({length:4},(_,i)=>start+i*step),ans=start+4*step;
 return{say:`What number comes next? ${seq.join(', ')}...`,html:`<div class="pz-seq num">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,...numOpts(ans,[ans+1,ans-1,ans+step,ans-step,ans+10]),why:`It goes up by ${step} each time. ${seq[3]} and ${step} more makes ${ans}.`,wordy:true}};
G['s-next']=()=>{const r=Math.random();
 if(r<.6){const step=pick([2,3,5,10]),down=Math.random()<.35,start=down?rnd(6,10)*step:step*rnd(0,8)+(step===10?rnd(0,9):0),seq=Array.from({length:4},(_,i)=>start+(down?-1:1)*i*step),ans=start+(down?-1:1)*4*step;
  if(ans<0||ans>100)return G['s-next']();/* audit 7 Dec (reasoning-1): Year 2 numbers stay within 100 */return{say:`What number comes next? ${seq.join(', ')}...`,html:`<div class="pz-seq num">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,...numOpts(ans,[ans+1,ans-1,ans+(down?step:-step),ans+(down?-1:1)*(step===10?1:10),ans+(down?-1:1)*2])
   ,why:`It goes ${down?'down':'up'} in ${NWS(step)}, so next is ${ans}.`,wordy:true}}
 const g=pick([1,2]),a=rnd(1,2),e=pick(['⭐','💗','🌸','🦋']);const seq=[0,1,2,3].map(i=>a+i*g),ans=a+4*g;
 const cand=[ans-1,ans+1,ans-g,ans+g].filter(x=>x>0&&x!==ans),pool=shuffle([...new Set(cand)]).slice(0,3),o=shuffle([ans,...pool]);
 return{say:'The pattern is growing. How many will be in the next group?',html:`<div class="pz-seq grow">${seq.map(n=>`<span>${many(e,n)}</span>`).join('')}<span class="q">?</span></div>`,opts:o.map(n=>many(e,n)),ans:o.indexOf(ans),why:`Each group has ${g} more than the one before. ${seq[3]} and ${g} more makes ${ans}.`}};
G['g-next']=()=>{const k=rnd(0,4);let seq,ans,why,c;
 if(k===0){const a=rnd(1,5);seq=[a];let d=1;while(seq.length<5){seq.push(seq[seq.length-1]+d);d++}ans=seq[4]+5;why=`It goes up by one more each time: add 1, then 2, then 3, then 4. Next, add 5: ${seq[4]} and 5 more makes ${ans}.`;c=[ans-1,ans+1,seq[4]+4,seq[4]+6]}
 else if(k===1){const a=rnd(1,3);seq=[a,a*2,a*4,a*8];ans=a*16;why=`Each number is double the one before. Double ${seq[3]} is ${ans}.`;c=[seq[3]+a*4,ans+2,ans-2,seq[3]+seq[2]-a]}
 else if(k===2){const a=pick([32,48,64,80]);/* audit 7 Dec: halving kept to 2-digit numbers (no 96) */seq=[a,a/2,a/4,a/8];ans=a/16;if(ans%1)return G['g-next']();why=`Each number is half the one before. Half of ${seq[3]} is ${ans}.`;c=[ans+1,ans-1,seq[3]-ans/2|0,seq[3]-2]}
 else if(k===3){const a=rnd(1,4),b=pick([10,5,2]);seq=[a,a*b,a+1,(a+1)*b,a+2];ans=(a+2)*b;why=`Two patterns take turns: ${a}, ${a+1}, ${a+2} count up by 1, and after each number comes that number times ${b}. So after ${a+2} comes ${a+2} times ${b}, which is ${ans}.`;c=[a+3,ans+b,ans-b,(a+3)*b]}
 else{const s=pick([3,4,5,8]),a=rnd(1,20);/* audit 7 Dec: steps of 3, 4, 5 and 8 (Year 2 to 3), not 6, 7, 9 (Year 4) */seq=[a,a+s,a+2*s,a+3*s];ans=a+4*s;why=`It goes up in ${NWS(s)}. ${seq[3]} and ${s} more makes ${ans}.`;c=[ans+1,ans-1,ans+s,ans-s]}
 return{say:`What number comes next? ${seq.join(', ')}...`,html:`<div class="pz-seq num">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,...numOpts(ans,c),why,wordy:true}};


/* ---------- Pebble Detective (Reception, 6 Dec 2026): AB patterns, spot the different one, sort by colour ---------- */
const PEB=['🍎','🍌','⭐','🐱','🚗','🌸','🐟','🎈','🍓','🦆','🧸','🌙'];
G['p-next']=()=>{const[a,b]=shuffle(PEB).slice(0,2);const p=pick([[0,1],[0,0,1],[0,1,1]]);/* audit 7 Dec (reasoning-1): the pattern sometimes stops part-way through a group, so the answer is not always the first picture */const len=p.length===2?pick([5,6]):pick([6,7]),seq=Array.from({length:len},(_,i)=>[a,b][p[i%p.length]]),ans=[a,b][p[len%p.length]];const o=shuffle([a,b,pick(PEB.filter(x=>x!==a&&x!==b))]);
 return{key:'pn'+seq.join(''),say:'Look at the pattern. What comes next?',html:`<div class="pz-seq">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,opts:o,ans:o.indexOf(ans),why:`The group that repeats is ${p.map(i=>nm([a,b][i])).join(', ')}. ${len%p.length?'The last group is not finished, so carry on the group':'The last group is finished, so a new group starts'}: next comes the ${nm(ans)}.`}};
/* audit 7 Dec (reasoning-1): one clear colour each (no sweetcorn in green leaves, no green apple next to a red one, no second heart) */
const COLS={red:['🍎','🍓','🍒','🌹','🚒','❤️'],yellow:['🍌','🌻','⭐','🐥','🧀','🍋'],green:['🥦','🐸','🍀','🌲','🥒','🦖'],blue:['🐳','🫐','🧢','🚙','👖','🦋']};
G['p-odd']=()=>{const[c1,c2]=shuffle(Object.keys(COLS)).slice(0,2);const three=shuffle(COLS[c1]).slice(0,3),one=pick(COLS[c2]);const o=shuffle([...three,one]);return{key:'po'+three.slice().sort().join('')+one,say:'Which one is a different colour?',html:'',opts:o,ans:o.indexOf(one),why:`The others are all ${c1}. The ${nm(one)} is ${c2}, so it is the different one.`}};
G['p-goes']=()=>{const c=pick(Object.keys(COLS)),[t,a]=shuffle(COLS[c]).slice(0,2);const others=shuffle(Object.keys(COLS).filter(x=>x!==c)).slice(0,2).map(x=>pick(COLS[x]));const o=shuffle([a,...others]);
 return{key:'pg'+t+a,say:`Which one is the same colour as this?`,html:`<div class="pz-seq"><span>${t}</span></div>`,opts:o,ans:o.indexOf(a),why:`The ${nm(t)} is ${c}, and the ${nm(a)} is ${c} too.`}};
const oddPics=(pair)=>{const[a,b]=pair;const three=shuffle(CAT[a]).slice(0,3),one=pick(CAT[b]);const o=shuffle([...three,one]);return{say:'Which one is the odd one out?',html:'',opts:o,ans:o.indexOf(one),why:`The others are all ${WHY[a]}. The ${nm(one)} ${NOTA[a]}, so it is the odd one out.`}};
G['b-odd']=()=>oddPics(pick(FAR));
G['s-odd']=()=>{if(Math.random()<.75)return oddPics(pick(NEAR));const even=Math.random()<.5;const nums=[];while(nums.length<3){const n=rnd(6,24)*2-(even?0:1);if(!nums.includes(n))nums.push(n)}const odd=rnd(6,24)*2-(even?1:0);/* audit: all two-digit, so size can't give a second odd one out */const o=shuffle([...nums,odd]);
 /* audit 7 Dec (reasoning-1): no second odd one out by the 5s or 10s she counts in (45, 20, 25 and 33), and no double-digit numbers like 33 */
 if(o.some(v=>v%11===0)||[5,10].some(t=>{const S=o.filter(v=>v%t===0);return (S.length===3&&S.includes(odd))||(S.length===1&&S[0]!==odd)}))return G['s-odd']();
 return{say:'Three numbers are alike. Which number does not belong?',html:'',opts:o.map(String),ans:o.indexOf(odd),why:`The others are all ${even?'even':'odd'} numbers. ${odd} is ${even?'odd':'even'}, so it does not belong.`,wordy:true}};
G['g-odd']=()=>{const k=rnd(0,2);
 if(k===0){const m=pick([3,4,5,10]),ns=[];while(ns.length<3){const n=m*rnd(2,m<5?10:12);if(!ns.includes(n))ns.push(n)}let x;do{x=rnd(8,60)}while(x%m===0||ns.includes(x));const o=shuffle([...ns,x]);
  if(o.some(v=>v!==x&&o.filter(w=>w%2===v%2).length===1))return G['g-odd']();/* audit: no second odd one out by even/odd */
  /* audit 7 Dec: nor by another table she counts in (3s, 4s, 5s, 10s): no other three share a table, and no other number stands alone in one */
  if([3,4,5,10].some(t=>{if(t===m)return false;const S=o.filter(v=>v%t===0);return (S.length===3&&S.includes(x))||(S.length===1&&S[0]!==x)}))return G['g-odd']();return{say:'Which number is the odd one out?',html:'',opts:o.map(String),ans:o.indexOf(x),why:`The others are all in the ${m} times table. ${x} is not in the ${m} times table.`,wordy:true}}
 if(k===1){const sides=pick([3,4,5,6]),other=pick([3,4,5,6].filter(s=>s!==sides));const poly=(n)=>{const pts=[];const r0=36;for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n+(Math.random()-.5)*.6,r=r0*(.75+Math.random()*.35);pts.push((Math.cos(a)*r).toFixed(0)+','+(Math.sin(a)*r).toFixed(0))}return `<svg width="96" height="96" viewBox="-48 -48 96 96"><polygon points="${pts.join(' ')}" fill="${COL[pick(CN)]}" stroke="#fff7e0" stroke-width="3" stroke-linejoin="round"/></svg>`};
  const three=[poly(sides),poly(sides),poly(sides)],one=poly(other);const o=shuffle([...three,one]);return{say:'Count the sides. Which shape is the odd one out?',html:'',opts:o,ans:o.indexOf(one),why:`The others all have ${sides} sides. This one has ${other}.`}}
 const sets=[{a:['🦅','🦉','🦆'],b:'🐧',w:'The eagle, the owl and the duck can all fly. The penguin cannot fly: it swims instead.'},{a:['🐬','🐳','🐋'],b:'🦈',w:'The shark is a fish. Dolphins and whales are mammals that breathe air.'},{a:['🐝','🦋','🐞'],b:'🐌',w:'The snail is the only one that cannot fly. Bees, butterflies and ladybirds have wings.'},{a:['🍎','🍌','🍇'],b:'🥕',w:'The carrot grows under the ground. Apples, bananas and grapes grow on plants above the ground.'},{a:['🌞','🔥','💡'],b:'🪞',w:'A mirror does not make its own light. The others do.'}];
 const s=pick(sets),o=shuffle([...s.a,s.b]);return{say:'Think hard. Which one is the odd one out?',html:'',opts:o,ans:o.indexOf(s.b),why:s.w}};

/* audit 7 Dec (reasoning-1): both pairs of a question always share the SAME link (wear it on, eats, lives in), so "in the same way" is true.
   [first, second, the link said as a sentence, the question for that link]. Wrong choices come from the other links, so only one fits. */
const GOG={wear:[['🧤','✋','You wear a glove on your hand.','What do you wear a glove on?'],['🧦','🦶','You wear a sock on your foot.','What do you wear a sock on?'],['🎧','👂','You wear headphones on your ears.','What do you wear headphones on?']],
 eat:[['🐰','🥕','A rabbit eats carrots.','What does a rabbit eat?'],['🐒','🍌','A monkey eats bananas.','What does a monkey eat?'],['🐿️','🌰','A squirrel eats nuts.','What does a squirrel eat?'],['🐼','🎋','A panda eats bamboo.','What does a panda eat?']],
 home:[['🐦','🪺','A bird lives in a nest.','Where does a bird live?'],['🕷️','🕸️','A spider lives on a web.','Where does a spider live?'],['🐠','🌊','A fish lives in the sea.','Where does a fish live?'],['🐪','🏜️','A camel lives in the desert.','Where does a camel live?']]};
/* [first, second, its word, the opposite word, first said, second said] */
const OPP=[['☀️','🌙','day','night','The sun is out in the day','the moon is out at night'],['🔥','❄️','hot','cold','Fire is hot','snow is cold'],['🐘','🐭','big','small','An elephant is big','a mouse is small'],
 ['⬆️','⬇️','up','down','This arrow points up','that arrow points down'],['😀','😢','happy','sad','This face is happy','that face is sad'],['🐢','🐇','slow','fast','A tortoise is slow','a rabbit is fast']];
/* audit: answers that also fit by another rule are never offered as wrong ones (the sun is the opposite of snow too; a rabbit is small next to an elephant; a mouse is fast next to a tortoise; a squirrel lives in a nest) */
const NEVER={'☀️':['❄️'],'🔥':['🌙'],'🐘':['🐇'],'🐢':['🐭'],'🐿️':['🪺'],'🐦':['🌰']};
const anHTML=(p,q)=>`<div class="pz-an"><span>${p[0]}</span><b>→</b><span>${p[1]}</span><i>as</i><span>${q[0]}</span><b>→</b><span class="q">?</span></div>`;
const goesLink=()=>{const g=pick(Object.keys(GOG)),[p,q]=shuffle(GOG[g]).slice(0,2);const no=NEVER[q[0]]||[];const pool=shuffle(Object.keys(GOG).filter(k=>k!==g).flatMap(k=>GOG[k].map(x=>x[1])).filter(x=>!no.includes(x)));const o=picOpts(q[1],pool.slice(0,5).concat([q[0]]));
 return{say:'This one goes with that one. So what goes with the last one?',html:anHTML(p,q),...o,pz:{k:'go',p,q},why:`${p[2]} ${q[2]} It is the same link.`}};
const goesOpp=()=>{const[p,q]=shuffle(OPP).slice(0,2);const no=NEVER[q[0]]||[];const pool=shuffle(OPP.map(x=>x[1]).filter(x=>x!==q[1]&&x!==p[1]&&!no.includes(x)));const o=picOpts(q[1],pool.slice(0,5).concat([q[0]]));
 return{say:'These two show opposites. Which one shows the opposite of the last one?',html:anHTML(p,q),...o,pz:{k:'opp',p,q},why:`${q[4]}, and ${q[5]}. ${q[2][0].toUpperCase()+q[2].slice(1)} and ${q[3]} are opposites.`}};
G['b-goes']=()=>goesLink();
G['s-goes']=()=>Math.random()<.6?goesOpp():goesLink();
const WORDS=[['cat','kitten'],['dog','puppy'],['cow','calf'],['hen','chick'],['frog','tadpole'],['sheep','lamb'],['horse','foal'],['bear','cub']];
G['g-goes']=()=>{if(Math.random()<.5){const f=pick([['double it',x=>x*2],['add ten',x=>x+10],['halve it',x=>x/2],['add five',x=>x+5]]);const[a,a2,b]=shuffle([2,3,4,5,6,7,8,9,10,11,12].map(x=>x*2)).slice(0,3);const ans=f[1](b);
  /* audit: TWO example pairs, so only one rule fits (one pair allowed 'double' and 'add the difference' both) */
  return{say:`${a} goes to ${f[1](a)}. ${a2} goes to ${f[1](a2)}. So ${b} goes to what?`,html:`<div class="pz-an num"><span>${a}</span><b>→</b><span>${f[1](a)}</span><i>and</i><span>${a2}</span><b>→</b><span>${f[1](a2)}</span><i>so</i><span>${b}</span><b>→</b><span class="q">?</span></div>`,...numOpts(ans,[ans+1,ans-1,b*2===ans?b+10:b*2,ans+2]),why:`The rule is: ${f[0]}. So ${b} goes to ${ans}.`,wordy:true}}
 const[p,q]=shuffle(WORDS).slice(0,2);const o=picOpts(q[1],WORDS.map(w=>w[1]).filter(w=>w!==p[1]));
 return{say:`A ${p[0]} has a baby called a ${p[1]}. A ${q[0]} has a baby called a what?`,html:`<div class="pz-an word"><span>${p[0]}</span><b>→</b><span>${p[1]}</span><i>as</i><span>${q[0]}</span><b>→</b><span class="q">?</span></div>`,...o,why:`A ${q[0]}'s baby is called a ${q[1]}, just as a ${p[0]}'s baby is called a ${p[1]}.`,wordy:true}};

const W3=[['cat','🐱'],['dog','🐶'],['pig','🐷'],['sun','☀️'],['bus','🚌'],['hat','🎩'],['bed','🛏️'],['fox','🦊'],['hen','🐔'],['bat','🦇'],['nut','🥜'],['web','🕸️'],['map','🗺️'],['log','🪵'],['box','📦'],['leg','🦵'],/* audit 7 Dec (reasoning-1): no van (a minibus next to bus) and no mug (a cup next to cup) */['bug','🐛'],['rat','🐀'],['egg','🥚'],['cup','🥤'],['jet','✈️'],['pen','🖊️']];
const W4=[['frog','🐸'],['duck','🦆'],['fish','🐟'],['crab','🦀'],['drum','🥁'],['star','⭐'],['ship','🚢'],['milk','🥛'],['sock','🧦'],['nest','🪺'],['tent','⛺'],['hand','✋'],['bell','🔔'],['moon','🌙'],['book','📖'],['cake','🎂'],['kite','🪁'],['bike','🚲'],['rose','🌹'],['lion','🦁'],['bear','🐻'],['coat','🧥']];
const SYMS=['💗','🍀','🔷','🔶','🌸','⚡','🍄','🎀','🐚','🔺','🟣','🟩'];/* audit: no symbol that is also an answer picture */
const codeWord=(list)=>{const[w,e]=pick(list);const letters=[...new Set(w.split(''))];const extra='aeioustnrdm'.split('').filter(c=>!letters.includes(c));const keyL=shuffle([...letters,...shuffle(extra).slice(0,2)]);const sy=shuffle(SYMS);const map={};keyL.forEach((c,i)=>map[c]=sy[i]);
 const pool=list.filter(x=>x[0]!==w&&x[0].length===w.length);const close=pool.filter(x=>[...x[0]].filter((c,i)=>c===w[i]).length>=w.length-1);const others=shuffle(close).concat(shuffle(pool)).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
 const o=shuffle([[w,e],...others]);
 return{say:'Crack the code! Use the key to read the secret word. Which picture is it?',html:`<div class="pz-key">${keyL.map(c=>`<span>${map[c]}<b>${c}</b></span>`).join('')}</div><div class="pz-seq">${w.split('').map(c=>`<span>${map[c]}</span>`).join('')}</div>`,opts:o.map(x=>x[1]),ans:o.findIndex(x=>x[0]===w),why:`Swap each picture for its letter from the key, and the secret word is ${w}.`}};
G['b-code']=()=>codeWord(W3);
G['s-code']=()=>codeWord(W4);
G['g-code']=()=>{if(Math.random()<.5){const w=pick(['bat','cab','bed','dab','fed','ace','bee','dig','had','jab']),v=pick(['cat','bag','dad','bad','fab','ice','gab','hid','beg']);const num=s=>s.split('').map(c=>c.charCodeAt(0)-96).join(' ');const ans=num(v);
  /* audit 7 Dec: always 4 choices (a palindrome like DAD used to leave only 2 or 3) */
  const sh=(d,f)=>v.split('').map((c,i)=>c.charCodeAt(0)-96+(f(i)?d:0)).join(' ');const wrong=[...new Set([num(v.split('').reverse().join('')),sh(1,()=>1),sh(1,i=>i===1),sh(1,i=>i===0),sh(1,i=>i===2),sh(-1,i=>i===2)])].filter(x=>x!==ans&&!/(^| )0( |$)/.test(x));const o=shuffle([ans,...shuffle(wrong).slice(0,3)]);
  return{say:`In this code, the letter A is 1, B is 2, C is 3, and so on. ${w.toUpperCase().split('').join(' ')} is ${num(w)}. What is ${v.toUpperCase().split('').join(' ')}?`,html:`<div class="pz-key"><span>A<b>1</b></span><span>B<b>2</b></span><span>C<b>3</b></span><span>D<b>4</b></span><span>E<b>5</b></span><span>…</span></div><div class="pz-an word"><span>${w.toUpperCase()}</span><b>=</b><span>${num(w)}</span></div><div class="pz-an word"><span>${v.toUpperCase()}</span><b>=</b><span class="q">?</span></div>`,opts:o,ans:o.indexOf(ans),why:`Count along the alphabet for each letter: ${v.toUpperCase().split('').map(c=>`${c==='A'?'the letter A':c} is ${c.charCodeAt(0)-64}`).join(', ')}. So ${v.toUpperCase().split('').join(' ')} is ${ans}.`,wordy:true}}
 /* arrow route on a 4x4 board */
 const pics=shuffle(['🍎','🐸','🌸','🎈','🧸','🍄','🐚','🦋','🍩','🚗','🌙','🎁','🐞','🍓','🦄','⛄']);let r=rnd(0,3),c=rnd(0,3);const start=[r,c];const moves=[];const D={'➡️':[0,1],'⬅️':[0,-1],'⬇️':[1,0],'⬆️':[-1,0]};
 /* audit 7 Dec: no arrow straight back the way Fox just came (left then right), so the route never doubles back */
 const BACK={'➡️':'⬅️','⬅️':'➡️','⬇️':'⬆️','⬆️':'⬇️'};
 while(moves.length<4){const m=pick(Object.keys(D)),[dr,dc]=D[m];if(r+dr<0||r+dr>3||c+dc<0||c+dc>3||BACK[m]===moves[moves.length-1])continue;r+=dr;c+=dc;moves.push(m)}
 if(r===start[0]&&c===start[1])return G['g-code']();
 const end=pics[r*4+c];const nb=[];[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,-1]].forEach(([a,b])=>{const rr=r+a,cc=c+b;if(rr>=0&&rr<4&&cc>=0&&cc<4&&!(rr===start[0]&&cc===start[1]))nb.push(pics[rr*4+cc])});
 const pool=[...new Set([...shuffle(nb),...shuffle(pics.filter((p,i)=>i!==start[0]*4+start[1]))])].filter(p=>p!==end);const o=shuffle([end,...pool.slice(0,3)]);/* audit 7 Dec: always 4 choices, even from a corner */
 const board=`<div class="pz-board">${pics.map((p,i)=>`<span class="${i===start[0]*4+start[1]?'st':''}">${i===start[0]*4+start[1]?'🦊':p}</span>`).join('')}</div>`;
 return{say:'Detective Fox follows the arrows, one square for each arrow. Where does Fox end up?',html:`<div class="pz-row">${board}<div class="pz-moves">${moves.map(m=>`<span>${m}</span>`).join('')}</div></div>`,opts:o,ans:o.indexOf(end),why:`Fox moves one square for each arrow, in order: ${moves.map(m=>({'➡️':'right','⬅️':'left','⬇️':'down','⬆️':'up'})[m]).join(', ')}. The last square is where Fox ends up.`}};

/* audit 7 Dec (reasoning-1): the rule changes (rows share a colour OR a shape) and the gap can be in any square, so she has to find the rule each time; not called a "magic square" (that is a number grid) */
G['b-grid']=()=>{const SN={circle:'circle',square:'square',tri:'triangle',heart:'heart'},CW={red:'red',blue:'blue',green:'green',gold:'yellow',purple:'purple'};
 const[s1,s2]=shuffle(['circle','square','tri','heart']).slice(0,2),[c1,c2]=shuffle(CN).slice(0,2),byCol=Math.random()<.5;
 const at=(r,c)=>byCol?[[s1,s2][c],[c1,c2][r]]:[[s1,s2][r],[c1,c2][c]];const miss=rnd(0,3),mr=miss>>1,mc=miss&1;
 const cells=[0,1,2,3].map(i=>i===miss?null:shape(...at(i>>1,i&1)));const[as,ac]=at(mr,mc),ans=shape(as,ac);
 const o=shuffle([ans,shape(as===s1?s2:s1,ac),shape(as,ac===c1?c2:c1),shape(as,pick(CN.filter(c=>c!==c1&&c!==c2)))]);
 const sh=SN[as],cw=CW[ac];
 return{say:'Look along the row and down the column. Which picture goes in the gap?',html:gridHTML(cells,2),opts:o,ans:o.indexOf(ans),pz:{sh,cw,along:byCol?'colour':'shape',mr,mc},
  why:byCol?`Along each row the colour stays the same, and down each column the shape stays the same. The row with the gap is ${cw} and the column with the gap has ${sh}s, so it is a ${cw} ${sh}.`
   :`Along each row the shape stays the same, and down each column the colour stays the same. The row with the gap has ${sh}s and the column with the gap is ${cw}, so it is a ${cw} ${sh}.`}};
G['s-grid']=()=>{if(Math.random()<.5){const sh=shuffle(['circle','square','tri','heart','star']).slice(0,3),c=pick(CN);const rows=[[0,1,2],[1,2,0],[2,0,1]];const cells=rows.flat().map(i=>shape(sh[i],c));const miss=rnd(0,8);const ans=cells[miss];cells[miss]=null;
  const wrong=sh.map(s=>shape(s,c)).filter(x=>x!==ans);const o=shuffle([ans,...wrong,shape(pick(['circle','square','tri','heart','star'].filter(s=>!sh.includes(s))),c)]);
  /* audit 7 Dec: the reason names the shapes; pz tells the walk-through where the gap is */
  const r=Math.floor(miss/3),have=rows[r].filter((_,j)=>j!==miss%3).map(i=>SHN[sh[i]]),gone=SHN[sh[rows[r][miss%3]]];
  return{say:'Every row and every column has one of each shape. Which one is missing?',html:gridHTML(cells,3),opts:o,ans:o.indexOf(ans),why:`This row already has a ${have[0]} and a ${have[1]}, so the missing shape is the ${gone}.`,pz:{type:'latin',row:r,col:miss%3,have,gone,shapes:sh.map(s=>SHN[s])}}}
 /* audit 7 Dec: a pattern grid (not a "magic square", which is a maths term), with the count rule and the gap varied */
 const em=shuffle(['💗','⭐','🌙','🌸','🍀']).slice(0,3),cn=pick([[1,2,3],[2,3,4],[3,2,1],[2,4,6],[4,3,2]]);const cells=[];em.forEach(e=>cn.forEach(n=>cells.push(many(e,n))));
 const g=rnd(0,8),r=Math.floor(g/3),c=g%3,n=cn[c];cells[g]=null;const ans=many(em[r],n);
 const alt=[[em[r],n+1],[em[r],n-1],[em[(r+1)%3],n],[em[(r+2)%3],n],[em[r],cn[(c+1)%3]]].filter(x=>x[1]>=1).map(x=>many(x[0],x[1])).filter(x=>x!==ans);
 const o=shuffle([ans,...shuffle([...new Set(alt)]).slice(0,3)]);
 return{say:'Look along the rows and down. What goes in the gap?',html:gridHTML(cells,3),opts:o,ans:o.indexOf(ans),why:`Each row has its own picture, and along every row the numbers go ${cn.join(', ')}. The gap is in the ${EMN1[em[r]]} row, in the ${['first','second','third'][c]} place, so it needs ${n} ${(n===1?EMN1:EMN)[em[r]]}.`,pz:{type:'count',em,cn,row:r,col:c}}};
const SHN={circle:'circle',square:'square',tri:'triangle',heart:'heart',star:'star',arrow:'arrow'},EMN={'💗':'hearts','⭐':'stars','🌙':'moons','🌸':'flowers','🍀':'clovers'},EMN1={'💗':'heart','⭐':'star','🌙':'moon','🌸':'flower','🍀':'clover'};
G['g-grid']=()=>{const k=rnd(0,1),g=rnd(0,8),r=Math.floor(g/3),c=g%3;/* audit 7 Dec: the gap can be anywhere, so each grid needs both rules; it is a pattern grid, not a "magic square" */
 if(k===0){const sh=pick(['arrow','tri','heart']),cs=shuffle(CN).slice(0,3),rot=(rr,cc)=>((rr+cc)*90)%360;const cells=[];for(let rr=0;rr<3;rr++)for(let cc=0;cc<3;cc++)cells.push(shape(sh,cs[rr],1,rot(rr,cc)));const a=rot(r,c),ans=cells[g];cells[g]=null;
  const o=shuffle([ans,...shuffle([shape(sh,cs[r],1,(a+90)%360),shape(sh,cs[r],1,(a+270)%360),shape(sh,cs[r],1,(a+180)%360),shape(sh,cs[(r+1)%3],1,a)]).slice(0,3)]);
  return{say:'Along each row, the shape turns. Each row has its own colour. What goes in the gap?',html:gridHTML(cells,3),opts:o,ans:o.indexOf(ans),why:'Along each row the shape turns a quarter turn clockwise each step, and each row starts one quarter turn further round than the row above.',pz:{type:'turn',row:r,col:c,colour:cs[r]==='gold'?'yellow':cs[r],shape:SHN[sh],rot:a}}}
 const sh=shuffle(['circle','square','tri','star']).slice(0,3),cs=shuffle(CN).slice(0,3),sz=[.55,.8,1.1],SZ=['small','middle-sized','big'];const cells=[];for(let rr=0;rr<3;rr++)for(let cc=0;cc<3;cc++)cells.push(shape(sh[rr],cs[(rr+cc)%3],sz[cc]));const ans=cells[g];cells[g]=null;const col=cs[(r+c)%3],cw=col==='gold'?'yellow':col;
 const o=shuffle([ans,shape(sh[r],col,sz[(c+1)%3]),shape(sh[r],cs[(r+c+1)%3],sz[c]),shape(sh[(r+1)%3],col,sz[c])]);
 return{say:'Three things change: the shape, the colour and the size. What goes in the gap?',html:gridHTML(cells,3),opts:o,ans:o.indexOf(ans),why:`Each row has its own shape, the shapes get bigger along each row, and every row and column has each colour once. So the gap is a ${SZ[c]} ${cw} ${SHN[sh[r]]}.`,pz:{type:'size',row:r,col:c,colour:cw,shape:SHN[sh[r]],size:SZ[c]}}};

/* ---------- screens ---------- */
const css=`.pz-seq{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;font-size:58px}
.pz-seq span{min-width:86px;height:96px;border-radius:20px;background:#2a2f86;display:grid;place-items:center;padding:0 8px}
.pz-seq.num span{font:800 46px 'Baloo 2',sans-serif;color:#fff7e0}
.pz-seq .q,.pz-an .q,.pz-c.q{background:rgba(255,95,162,.15)!important;border:3px dashed #ff5fa2;color:#ff5fa2;font:800 52px 'Baloo 2',sans-serif}
.pz-an{display:flex;gap:14px;align-items:center;justify-content:center;font-size:80px;line-height:1;margin:6px 0}
.pz-an span{min-width:104px;height:104px;border-radius:22px;display:grid;place-items:center;padding:0 10px}
.pz-an.num span,.pz-an.word span{font:800 44px 'Baloo 2',sans-serif;background:#2a2f86;color:#fff7e0}
.pz-an b{font-size:34px;color:#c8c6ff}.pz-an i{font:800 28px 'Baloo 2',sans-serif;color:#c8c6ff;font-style:normal;margin:0 8px}
.pz-grid{display:grid;gap:10px}.pz-c{height:112px;border-radius:18px;background:#2a2f86;display:flex;align-items:center;justify-content:center;font-size:40px}
.pz-key{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}.pz-key span{display:flex;flex-direction:column;align-items:center;background:#fff7e0;color:#2a2160;border-radius:14px;padding:6px 10px;font-size:34px;min-width:58px}.pz-key b{font:800 26px 'Baloo 2',sans-serif}
.pz-board{display:grid;grid-template-columns:repeat(4,70px);gap:6px}.pz-board span{height:70px;border-radius:14px;background:#2a2f86;display:grid;place-items:center;font-size:40px}.pz-board .st{background:#ff5fa2}
.pz-row{display:flex;gap:30px;align-items:center}.pz-moves{display:flex;flex-direction:column;gap:8px;font-size:46px}
.pz-many{display:grid;gap:1px 2px;justify-content:center;line-height:1.1}.pz-many i{font-style:normal}
.pz-fox{font-size:84px;line-height:1}
.pz-chip{display:inline-block;padding:4px 14px;border-radius:16px;background:#1f2366;border:3px solid #3d4299;color:#ffe48a;font-weight:600;margin-bottom:6px}
.pz-box{font-size:130px;line-height:1;animation:pzpop .6s}@keyframes pzpop{from{transform:scale(.3)}to{transform:scale(1)}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const typeOf=id=>id.split('-')[1];
L.open=app=>{const ci=K.curStep(L);
 app.innerHTML=`<div class="lk"><div class="lk-row"><span class="pz-fox">🦊</span><div><h2>Puzzle Castle</h2><p class="lede" style="margin:0">Detective Fox needs your help to solve cases!</p></div></div>
 <div style="margin:16px 0"><button class="lk-big" id="pzGo">🔍 Start a case</button></div>${K.stepCards(L,id=>TYPES[typeOf(id)].e+' '+TYPES[typeOf(id)].n)}</div>`;
 K.$('#pzGo').onclick=()=>caseRun(app,ci);
 K.$$('.lk-step',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(!K.stepOpen(L,i)){H.say('Finish the one before first!');return}caseRun(app,i)});
 H.say('Welcome to Puzzle Castle! Detective Fox has a new case for you.')};

function caseRun(app,si,force){const step=L.STEPS[si];const plan=(force||K.plan(L.id,step.skills,5)).slice();const R={q:0,got:0,plan,line:'',used:new Set()};L.R=R;
 /* audit 5 Dec: Puzzle Castle now uses the same no-repeat picker as the other isles, and a missed clue comes back 3 questions later */
 const next=()=>{if(L.R!==R)return;if(R.q>=R.plan.length)return finish();const it=R.plan[R.q];let Q=it.again||K.fresh(L,it.id,G,R.used);
  if(!it.again&&Q.__dup){for(const o of K.shuffle(step.skills.filter(x=>x!==it.id))){const Q2=K.fresh(L,o,G,R.used);if(!Q2.__dup){Q=Q2;it.id=o;break}}}R.line=Q.say;window.__lkQ=Q;
  app.innerHTML=`<div class="lk">${K.topbar(null,K.pips(R.plan.length,R.q))}<div class="pz-chip">${it.check?'⭐ Memory check · ':''}${TYPES[typeOf(it.id)].e} ${TYPES[typeOf(it.id)].n}</div>
   <p class="lk-q">${Q.say}</p><div class="lk-panel">${Q.html||'<div style="font-size:30px;color:#c8c6ff;text-align:center">Tap the one that doesn\'t belong</div>'}</div><div class="lk-opts" id="pzO"></div></div>`;
  K.wireTop(()=>{L.R=null;L.open(app)},()=>R.line);H.say(Q.say);
  K.ask(K.$('#pzO'),Q,async first=>{if(it.check)K.recCheck(L.id,it.id,first);else K.rec(L.id,it.id,first);if(first){R.got++;H.addStar(1)}else if(!it.again&&!it.check){const a=K.again(Q);if(a)R.plan.splice(Math.min(R.q+3,R.plan.length),0,{id:it.id,check:false,again:a})}
   await Promise.all([H.say(first?K.pick(['Brilliant detective work!','Case cracked!','Yes! Clever you!','Spot on!']):Q.why),K.wait(1400)]);R.q++;next()})};
 const finish=()=>{H.fanfare();app.innerHTML=`<div class="lk lk-done"><div class="pz-box">🎁</div><h2>Case solved!</h2><p class="lede">${R.got} of ${R.plan.length} clues right first time.</p><div class="lk-row"><button class="lk-big" id="pzA">Another case</button><button class="lk-pill" id="pzB">↩ Puzzle Castle</button></div></div>`;
  K.$('#pzA').onclick=()=>caseRun(app,si);K.$('#pzB').onclick=()=>L.open(app);H.say(`Case solved! You got ${R.got} clues right first time.`)};
 next()}
L.G=G;L.row='reason';L.SKN=id=>({p:'Pebble',b:'Bronze',s:'Silver',g:'Gold'})[id[0]]+': '+TYPES[typeOf(id)].n;L.demo=(app,id)=>caseRun(app,0,[{id,check:false}]);
K.register(L);K.feed(L);
})();

