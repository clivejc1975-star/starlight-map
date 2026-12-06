
/* Puzzle Castle: Detective Fox. Five puzzle types x three tiers (Y1, Y2, 7+ standard). */
(function(){
const K=LK,{rnd,pick,shuffle}=K;
const TYPES={next:{n:'What comes next?',e:'➡️'},odd:{n:'Odd one out',e:'🙃'},goes:{n:'Goes with',e:'🔗'},code:{n:'Secret codes',e:'🔐'},grid:{n:'Magic squares',e:'🔮'}};
const TIERS=['b','s','g'];
const L={id:'puz',name:'Puzzle Castle',icon:'🧩',what:'Detective Fox puzzles',
 covers:'Reasoning: 7+ entry style (verbal and non-verbal) plus Y1/Y2 maths patterns and sequences',
 STEPS:[{id:'p',name:'Pebble Detective',yr:'Reception',y:0,skills:['p-next','p-odd','p-goes']}].concat([{id:'b',name:'Bronze Detective',yr:'Year 1',y:1},{id:'s',name:'Silver Detective',yr:'Year 2',y:2},{id:'g',name:'Gold Detective',yr:'7+ entry standard (Year 2 to 3)',y:2}].map(s=>({...s,skills:Object.keys(TYPES).map(t=>s.id+'-'+t)})))};

/* ---------- pictures ---------- */
const CAT={
 farm:['🐄','🐖','🐑','🐓','🐴','🦆','🐐'],wild:['🦁','🐘','🦒','🦓','🐯','🐒','🦛'],sea:['🐠','🐙','🦀','🐬','🐳','🦈'],
 bird:['🦉','🦜','🦢','🦩','🐦','🦅'],car:['🚗','🚌','🚲','🚂','🚜','🚒'],sky:['✈️','🚁','🚀','🎈'],
 fruit:['🍎','🍌','🍐','🍇','🍓','🍊','🍒'],veg:['🥕','🥦','🌽','🥔','🧅','🥒'],
 clothes:['👗','👕','🧦','👒','🧤','🧣','👟'],toy:['🧸','🪀','🪁','⚽','🎲'],
 music:['🎻','🎺','🥁','🎸','🎹','🪗'],weather:['☀️','🌧️','❄️','🌈','⛈️','🌪️'],flower:['🌸','🌻','🌷','🌹','🌼']};
const WHY={farm:'farm animals',wild:'wild animals',sea:'sea creatures',bird:'birds',car:'things that go on land',sky:'things that fly',fruit:'fruit',veg:'vegetables',clothes:'clothes',toy:'toys',music:'musical instruments',weather:'kinds of weather',flower:'flowers'};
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
  return{say:'Look at the pattern. What comes next?',html:`<div class="pz-seq">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,...o,why:'The pattern goes round and round. Say it out loud and you will hear what comes next.'}}
 const step=pick([1,1,2,10]),start=step===10?10*rnd(0,4):rnd(1,step===2?20:30),seq=Array.from({length:4},(_,i)=>start+i*step),ans=start+4*step;
 return{say:`What number comes next? ${seq.join(', ')}...`,html:`<div class="pz-seq num">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,...numOpts(ans,[ans+1,ans-1,ans+step,ans-step,ans+10]),why:`It goes up in ${NWS(step)}, so next is ${ans}.`,wordy:true}};
G['s-next']=()=>{const r=Math.random();
 if(r<.6){const step=pick([2,3,5,10]),down=Math.random()<.35,start=down?rnd(6,10)*step:step*rnd(0,8)+(step===10?rnd(0,9):0),seq=Array.from({length:4},(_,i)=>start+(down?-1:1)*i*step),ans=start+(down?-1:1)*4*step;
  if(ans<0)return G['s-next']();return{say:`What number comes next? ${seq.join(', ')}...`,html:`<div class="pz-seq num">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,...numOpts(ans,[ans+1,ans-1,ans+(down?step:-step),ans+(down?-1:1)*(step===10?1:10),ans+(down?-1:1)*2])
   ,why:`It goes ${down?'down':'up'} in ${NWS(step)}, so next is ${ans}.`,wordy:true}}
 const g=pick([1,2]),a=rnd(1,2),e=pick(['⭐','💗','🌸','🦋']);const seq=[0,1,2,3].map(i=>a+i*g),ans=a+4*g;
 const cand=[ans-1,ans+1,ans-g,ans+g].filter(x=>x>0&&x!==ans),pool=shuffle([...new Set(cand)]).slice(0,3),o=shuffle([ans,...pool]);
 return{say:'The pattern is growing. How many come next?',html:`<div class="pz-seq grow">${seq.map(n=>`<span>${many(e,n)}</span>`).join('')}<span class="q">?</span></div>`,opts:o.map(n=>many(e,n)),ans:o.indexOf(ans),why:`It grows by ${g} each time, so next is ${ans}.`}};
G['g-next']=()=>{const k=rnd(0,4);let seq,ans,why,c;
 if(k===0){const a=rnd(1,5);seq=[a];let d=1;while(seq.length<5){seq.push(seq[seq.length-1]+d);d++}ans=seq[4]+5;why='It goes up by one more each time: add 1, then 2, then 3, then 4, then 5.';c=[ans-1,ans+1,seq[4]+4,seq[4]+6]}
 else if(k===1){const a=rnd(1,3);seq=[a,a*2,a*4,a*8];ans=a*16;why='Each number is double the one before.';c=[seq[3]+a*4,ans+2,ans-2,seq[3]+seq[2]-a]}
 else if(k===2){const a=pick([64,96,80,48]);seq=[a,a/2,a/4,a/8];ans=a/16;if(ans%1)return G['g-next']();why='Each number is half the one before.';c=[ans+1,ans-1,seq[3]-ans/2|0,seq[3]-2]}
 else if(k===3){const a=rnd(1,4),b=pick([10,5,2]);seq=[a,a*b,a+1,(a+1)*b,a+2];ans=(a+2)*b;why=`Two patterns take turns: ${a}, ${a+1}, ${a+2}, and each one times ${b}.`;c=[a+3,ans+b,ans-b,(a+3)*b]}
 else{const s=pick([3,4,6,7,8,9]),a=rnd(1,30);seq=[a,a+s,a+2*s,a+3*s];ans=a+4*s;why=`It goes up in ${NWS(s)}.`;c=[ans+1,ans-1,ans+s,ans-s]}
 return{say:`What number comes next? ${seq.join(', ')}...`,html:`<div class="pz-seq num">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,...numOpts(ans,c),why,wordy:true}};


/* ---------- Pebble Detective (Reception, 6 Dec 2026): AB patterns, spot the different one, sort by colour ---------- */
const PEB=['🍎','🍌','⭐','🐱','🚗','🌸','🐟','🎈','🍓','🦆','🧸','🌙'];
G['p-next']=()=>{const[a,b]=shuffle(PEB).slice(0,2);const p=pick([[0,1],[0,0,1],[0,1,1]]);const len=6,seq=Array.from({length:len},(_,i)=>[a,b][p[i%p.length]]),ans=[a,b][p[len%p.length]];const o=shuffle([a,b,pick(PEB.filter(x=>x!==a&&x!==b))]);
 return{key:'pn'+seq.join(''),say:'Look at the pattern. What comes next?',html:`<div class="pz-seq">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="q">?</span></div>`,opts:o,ans:o.indexOf(ans),why:'Say the pattern out loud and you will hear what comes next.'}};
const COLS={red:['🍎','🍓','🍒','🌹','🚒','❤️'],yellow:['🍌','🌻','⭐','🐥','🧀','🌽'],green:['🥦','🐸','🍏','🌲','🥒','🦖'],blue:['🐳','🫐','🧢','🚙','💙','🦋']};
G['p-odd']=()=>{const[c1,c2]=shuffle(Object.keys(COLS)).slice(0,2);const three=shuffle(COLS[c1]).slice(0,3),one=pick(COLS[c2]);const o=shuffle([...three,one]);return{key:'po'+three.slice().sort().join('')+one,say:'Which one is a different colour?',html:'',opts:o,ans:o.indexOf(one),why:`The others are all ${c1}. This one is ${c2}.`}};
G['p-goes']=()=>{const c=pick(Object.keys(COLS)),[t,a]=shuffle(COLS[c]).slice(0,2);const others=shuffle(Object.keys(COLS).filter(x=>x!==c)).slice(0,2).map(x=>pick(COLS[x]));const o=shuffle([a,...others]);
 return{key:'pg'+t+a,say:`Which one is the same colour as this?`,html:`<div class="pz-seq"><span>${t}</span></div>`,opts:o,ans:o.indexOf(a),why:`They are both ${c}.`}};
const oddPics=(pair)=>{const[a,b]=pair;const three=shuffle(CAT[a]).slice(0,3),one=pick(CAT[b]);const o=shuffle([...three,one]);return{say:'Which one is the odd one out?',html:'',opts:o,ans:o.indexOf(one),why:`The others are all ${WHY[a]}.`}};
G['b-odd']=()=>oddPics(pick(FAR));
G['s-odd']=()=>{if(Math.random()<.75)return oddPics(pick(NEAR));const even=Math.random()<.5;const nums=[];while(nums.length<3){const n=rnd(6,24)*2-(even?0:1);if(!nums.includes(n))nums.push(n)}const odd=rnd(6,24)*2-(even?1:0);/* audit: all two-digit, so size can't give a second odd one out */const o=shuffle([...nums,odd]);
 return{say:'Which number is the odd one out?',html:'',opts:o.map(String),ans:o.indexOf(odd),why:`The others are all ${even?'even':'odd'} numbers.`,wordy:true}};
G['g-odd']=()=>{const k=rnd(0,2);
 if(k===0){const m=pick([3,4,5,10]),ns=[];while(ns.length<3){const n=m*rnd(2,12);if(!ns.includes(n))ns.push(n)}let x;do{x=rnd(8,60)}while(x%m===0||ns.includes(x));const o=shuffle([...ns,x]);
  if(o.some(v=>v!==x&&o.filter(w=>w%2===v%2).length===1))return G['g-odd']();/* audit: no second odd one out by even/odd */return{say:'Which number is the odd one out?',html:'',opts:o.map(String),ans:o.indexOf(x),why:`The others are all in the ${m} times table.`,wordy:true}}
 if(k===1){const sides=pick([3,4,5,6]),other=pick([3,4,5,6].filter(s=>s!==sides));const poly=(n)=>{const pts=[];const r0=36;for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n+(Math.random()-.5)*.6,r=r0*(.75+Math.random()*.35);pts.push((Math.cos(a)*r).toFixed(0)+','+(Math.sin(a)*r).toFixed(0))}return `<svg width="96" height="96" viewBox="-48 -48 96 96"><polygon points="${pts.join(' ')}" fill="${COL[pick(CN)]}" stroke="#fff7e0" stroke-width="3" stroke-linejoin="round"/></svg>`};
  const three=[poly(sides),poly(sides),poly(sides)],one=poly(other);const o=shuffle([...three,one]);return{say:'Count the sides. Which shape is the odd one out?',html:'',opts:o,ans:o.indexOf(one),why:`The others all have ${sides} sides. This one has ${other}.`}}
 const sets=[{a:['🦅','🦉','🦆'],b:'🐧',w:'The penguin is the only bird that cannot fly.'},{a:['🐬','🐳','🦭'],b:'🦈',w:'The shark is a fish. The others are mammals that breathe air.'},{a:['🐸','🦋','🐝'],b:'🐌',w:'The snail is the only one that cannot fly or jump.'},{a:['🍎','🍌','🍇'],b:'🥕',w:'The carrot grows under the ground. The others grow on plants above it.'},{a:['🌞','🔥','💡'],b:'🪞',w:'A mirror does not make its own light. The others do.'}];
 const s=pick(sets),o=shuffle([...s.a,s.b]);return{say:'Think hard. Which one is the odd one out?',html:'',opts:o,ans:o.indexOf(s.b),why:s.w}};

const GO1=[['🧤','✋'],['🧦','🦶'],['🪥','🦷'],['👓','👀'],['🔑','🔒'],['🥄','🥣'],['🐶','🦴'],['🐰','🥕'],['🐒','🍌'],['🐦','🪺'],['🌧️','☂️'],['🐝','🌸'],['✏️','📄'],['⚽','🥅']];
const OPP=[['☀️','🌙','day and night'],['🔥','❄️','hot and cold'],['🐘','🐭','big and small'],['⬆️','⬇️','up and down'],['😀','😢','happy and sad'],['🐢','🐇','slow and fast']];
/* audit: answers that also fit by another rule are never offered as wrong ones (you kick a ball with your foot; the sun is the opposite of snow too) */
const NEVER={'⚽':['🦶'],'🧦':['✋'],'🧤':['🦶'],'🐶':['🥕','🍌'],'🐰':['🦴','🍌'],'🐒':['🦴','🥕'],'🐦':['🌸'],'☀️':['❄️'],'🔥':['🌙']};
const goesPic=(pairs,say)=>{const[p,q]=shuffle(pairs).slice(0,2);const no=NEVER[q[0]]||[];const pool=shuffle(pairs.map(x=>x[1]).filter(x=>x!==q[1]&&x!==p[1]&&!no.includes(x)));const o=picOpts(q[1],pool.slice(0,5).concat([q[0]]));
 return{say,html:`<div class="pz-an"><span>${p[0]}</span><b>→</b><span>${p[1]}</span><i>as</i><span>${q[0]}</span><b>→</b><span class="q">?</span></div>`,...o,why:q[2]?`These two are opposites: ${q[2]}.`:'This one goes with it, just like the first pair go together.'}};
G['b-goes']=()=>goesPic(GO1,'This one goes with that one. So what goes with the last one?');
G['s-goes']=()=>{if(Math.random()<.6){const r=goesPic(OPP,'These two are opposites. What is the opposite of the last one?');return r}return goesPic(GO1,'This one goes with that one. So what goes with the last one?')};
const WORDS=[['cat','kitten'],['dog','puppy'],['cow','calf'],['hen','chick'],['frog','tadpole'],['sheep','lamb'],['horse','foal'],['bear','cub']];
G['g-goes']=()=>{if(Math.random()<.5){const f=pick([['double',x=>x*2],['add ten',x=>x+10],['half',x=>x/2],['add five',x=>x+5]]);const[a,a2,b]=shuffle([2,3,4,5,6,7,8,9,10,11,12].map(x=>x*2)).slice(0,3);const ans=f[1](b);
  /* audit: TWO example pairs, so only one rule fits (one pair allowed 'double' and 'add the difference' both) */
  return{say:`${a} goes to ${f[1](a)}. ${a2} goes to ${f[1](a2)}. So ${b} goes to what?`,html:`<div class="pz-an num"><span>${a}</span><b>→</b><span>${f[1](a)}</span><i>and</i><span>${a2}</span><b>→</b><span>${f[1](a2)}</span><i>so</i><span>${b}</span><b>→</b><span class="q">?</span></div>`,...numOpts(ans,[ans+1,ans-1,b*2===ans?b+10:b*2,ans+2]),why:`The rule is ${f[0]}. So ${b} goes to ${ans}.`,wordy:true}}
 const[p,q]=shuffle(WORDS).slice(0,2);const o=picOpts(q[1],WORDS.map(w=>w[1]).filter(w=>w!==p[1]));
 return{say:`A ${p[0]} has a baby called a ${p[1]}. A ${q[0]} has a baby called a what?`,html:`<div class="pz-an word"><span>${p[0]}</span><b>→</b><span>${p[1]}</span><i>as</i><span>${q[0]}</span><b>→</b><span class="q">?</span></div>`,...o,why:`A baby ${q[0]} is a ${q[1]}.`,wordy:true}};

const W3=[['cat','🐱'],['dog','🐶'],['pig','🐷'],['sun','☀️'],['bus','🚌'],['hat','🎩'],['bed','🛏️'],['fox','🦊'],['hen','🐔'],['bat','🦇'],['van','🚐'],['web','🕸️'],['map','🗺️'],['log','🪵'],['box','📦'],['mug','☕'],['bug','🐛'],['rat','🐀'],['egg','🥚'],['cup','🥤'],['jet','✈️'],['pen','🖊️']];
const W4=[['frog','🐸'],['duck','🦆'],['fish','🐟'],['crab','🦀'],['drum','🥁'],['star','⭐'],['ship','🚢'],['milk','🥛'],['sock','🧦'],['nest','🪺'],['tent','⛺'],['hand','✋'],['bell','🔔'],['moon','🌙'],['book','📖'],['cake','🎂'],['kite','🪁'],['bike','🚲'],['rose','🌹'],['lion','🦁'],['bear','🐻'],['coat','🧥']];
const SYMS=['💗','🍀','🔷','🔶','🌸','⚡','🍄','🎀','🐚','🔺','🟣','🟩'];/* audit: no symbol that is also an answer picture */
const codeWord=(list)=>{const[w,e]=pick(list);const letters=[...new Set(w.split(''))];const extra='aeioustnrdm'.split('').filter(c=>!letters.includes(c));const keyL=shuffle([...letters,...shuffle(extra).slice(0,2)]);const sy=shuffle(SYMS);const map={};keyL.forEach((c,i)=>map[c]=sy[i]);
 const pool=list.filter(x=>x[0]!==w&&x[0].length===w.length);const close=pool.filter(x=>[...x[0]].filter((c,i)=>c===w[i]).length>=w.length-1);const others=shuffle(close).concat(shuffle(pool)).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
 const o=shuffle([[w,e],...others]);
 return{say:'Crack the code! Use the key to read the secret word. Which picture is it?',html:`<div class="pz-key">${keyL.map(c=>`<span>${map[c]}<b>${c}</b></span>`).join('')}</div><div class="pz-seq">${w.split('').map(c=>`<span>${map[c]}</span>`).join('')}</div>`,opts:o.map(x=>x[1]),ans:o.findIndex(x=>x[0]===w),why:`The code spells ${w.split('').join(', ')}. ${w}!`}};
G['b-code']=()=>codeWord(W3);
G['s-code']=()=>codeWord(W4);
G['g-code']=()=>{if(Math.random()<.5){const w=pick(['bat','cab','bed','dab','fed','ace','bee','dig','had','jab']),v=pick(['cat','bag','dad','bad','fab','ice','gab','hid','beg']);const num=s=>s.split('').map(c=>c.charCodeAt(0)-96).join(' ');const ans=num(v);
  const wrong=[num(v.split('').reverse().join('')),v.split('').map(c=>c.charCodeAt(0)-95).join(' '),v.split('').map((c,i)=>c.charCodeAt(0)-96+(i===1?1:0)).join(' ')];const o=shuffle([...new Set([ans,...wrong])]).slice(0,4);if(!o.includes(ans))o[0]=ans;
  return{say:`In this code, A is 1, B is 2, C is 3, and so on. ${w.toUpperCase().split('').join(' ')} is ${num(w)}. What is ${v.toUpperCase().split('').join(' ')}?`,html:`<div class="pz-key"><span>A<b>1</b></span><span>B<b>2</b></span><span>C<b>3</b></span><span>D<b>4</b></span><span>E<b>5</b></span><span>…</span></div><div class="pz-an word"><span>${w.toUpperCase()}</span><b>=</b><span>${num(w)}</span></div><div class="pz-an word"><span>${v.toUpperCase()}</span><b>=</b><span class="q">?</span></div>`,opts:o,ans:o.indexOf(ans),why:`Count along the alphabet: ${v.toUpperCase().split('').join(', ')} makes ${ans}.`,wordy:true}}
 /* arrow route on a 4x4 board */
 const pics=shuffle(['🍎','🐸','🌸','🎈','🧸','🍄','🐚','🦋','🍩','🚗','🌙','🎁','🐞','🍓','🦄','⛄']);let r=rnd(0,3),c=rnd(0,3);const start=[r,c];const moves=[];const D={'➡️':[0,1],'⬅️':[0,-1],'⬇️':[1,0],'⬆️':[-1,0]};
 while(moves.length<4){const m=pick(Object.keys(D)),[dr,dc]=D[m];if(r+dr<0||r+dr>3||c+dc<0||c+dc>3)continue;r+=dr;c+=dc;moves.push(m)}
 if(r===start[0]&&c===start[1])return G['g-code']();
 const end=pics[r*4+c];const nb=[];[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,-1]].forEach(([a,b])=>{const rr=r+a,cc=c+b;if(rr>=0&&rr<4&&cc>=0&&cc<4&&!(rr===start[0]&&cc===start[1]))nb.push(pics[rr*4+cc])});
 const o=shuffle([end,...shuffle(nb).slice(0,3)]);
 const board=`<div class="pz-board">${pics.map((p,i)=>`<span class="${i===start[0]*4+start[1]?'st':''}">${i===start[0]*4+start[1]?'🦊':p}</span>`).join('')}</div>`;
 return{say:'Detective Fox follows the arrows, one square for each arrow. Where does Fox end up?',html:`<div class="pz-row">${board}<div class="pz-moves">${moves.map(m=>`<span>${m}</span>`).join('')}</div></div>`,opts:o,ans:o.indexOf(end),why:'Move one square for each arrow, in order.'}};

G['b-grid']=()=>{const[s1,s2]=shuffle(['circle','square','tri','heart']).slice(0,2),[c1,c2]=shuffle(CN).slice(0,2);const cells=[shape(s1,c1),shape(s2,c1),shape(s1,c2),null];const ans=shape(s2,c2);
 const o=shuffle([ans,shape(s2,c1),shape(s1,c2),shape(s2,pick(CN.filter(c=>c!==c1&&c!==c2)))]);
 return{say:'Look along and down. Which shape goes in the magic square?',html:gridHTML(cells,2),opts:o,ans:o.indexOf(ans),why:'Along the row the colour stays the same. Down the column the shape stays the same.'}};
G['s-grid']=()=>{if(Math.random()<.5){const sh=shuffle(['circle','square','tri','heart','star']).slice(0,3),c=pick(CN);const rows=[[0,1,2],[1,2,0],[2,0,1]];const cells=rows.flat().map(i=>shape(sh[i],c));const miss=rnd(0,8);const ans=cells[miss];cells[miss]=null;
  const wrong=sh.map(s=>shape(s,c)).filter(x=>x!==ans);const o=shuffle([ans,...wrong,shape(pick(['circle','square','tri','heart','star'].filter(s=>!sh.includes(s))),c)]);
  return{say:'Every row and every column has one of each shape. Which one is missing?',html:gridHTML(cells,3),opts:o,ans:o.indexOf(ans),why:'Each row needs one of each shape, so this one is missing.'}}
 const em=shuffle(['💗','⭐','🌙','🌸','🍀']).slice(0,3);const cells=[];em.forEach(e=>[1,2,3].forEach(n=>cells.push(many(e,n))));cells[8]=null;const ans=many(em[2],3);
 const o=shuffle([ans,many(em[2],2),many(em[1],3),many(em[2],4)]);return{say:'Look along the rows and down. What goes in the magic square?',html:gridHTML(cells,3),opts:o,ans:o.indexOf(ans),why:'The picture changes down, and the number grows along.'}};
G['g-grid']=()=>{const k=rnd(0,1);
 if(k===0){const sh=pick(['arrow','tri','heart']),cs=shuffle(CN).slice(0,3);const cells=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)cells.push(shape(sh,cs[r],1,c*90+r*45));const ans=cells[8];cells[8]=null;
  const o=shuffle([ans,shape(sh,cs[2],1,135),shape(sh,cs[1],1,270),shape(sh,cs[2],1,180)].filter((v,i,a)=>a.indexOf(v)===i));while(o.length<4)o.push(shape(sh,pick(CN.filter(c=>c!==cs[2])),1,270));
  return{say:'Each step along, the shape turns. Each row down has a new colour. What goes in the magic square?',html:gridHTML(cells,3),opts:o,ans:o.indexOf(ans),why:'It turns a quarter turn each step along, and each row starts a little more turned.'}}
 const sh=shuffle(['circle','square','tri','star']).slice(0,3),cs=shuffle(CN).slice(0,3),sz=[.55,.8,1.1];const cells=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)cells.push(shape(sh[r],cs[(r+c)%3],sz[c]));const ans=cells[8];cells[8]=null;
 const o=shuffle([ans,shape(sh[2],cs[(2+2)%3],sz[1]),shape(sh[2],cs[(2+1)%3],sz[2]),shape(sh[1],cs[(2+2)%3],sz[2])]);
 return{say:'Three things change: the shape, the colour, and the size. What goes in the magic square?',html:gridHTML(cells,3),opts:o,ans:o.indexOf(ans),why:'Down, the shape changes. Along, it gets bigger. The colours move one place each row.'}};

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

