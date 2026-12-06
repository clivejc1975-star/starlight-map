/* Year 3 reasoning: multi-step verbal and non-verbal reasoning (prep-school style), generated. */
(function(){const K=LK,{rnd,pick,shuffle}=K;
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const mk=(say,ans,wrongs,html,why)=>{const w=[...new Set(wrongs.map(String))].filter(x=>x!==String(ans));const o=shuffle([String(ans),...shuffle(w).slice(0,3)]);
 return{key:say+'|'+(html||''),say,html:html?`<div class="ac-pic" style="font:800 40px 'Baloo 2',sans-serif;letter-spacing:4px">${html}</div>`:'',opts:o.map(K.esc),hear:o,ans:o.indexOf(String(ans)),wordy:true,why:why||('It\'s '+ans+'.')}};
/* number sequences with two-step rules */
const seq=()=>{const t=rnd(0,3);let a=[],r;const s=rnd(1,20);
 if(t===0){const d=rnd(3,9);for(let i=0;i<5;i++)a.push(s+d*i);r='add '+d+' each time'}
 else if(t===1){const d=rnd(2,7);const st=s+d*6;for(let i=0;i<5;i++)a.push(st-d*i);r='take away '+d+' each time'}
 else if(t===2){let x=rnd(1,5);a=[x];for(let i=1;i<5;i++){x=x+i;a.push(x)}r='add 1, then 2, then 3, then 4'}
 else{let x=rnd(1,3);a=[x];for(let i=1;i<5;i++){x*=2;a.push(x)}r='double each time'}
 const ans=a[4];return mk('What number comes next?',ans,[ans+1,ans-1,ans+2,a[3]+ (a[1]-a[0]),ans+10],a.slice(0,4).join(', ')+', ?','The rule is: '+r+'. So it\'s '+ans+'.')};
/* letter series: skip patterns */
const lser=()=>{const st=rnd(0,10),d=rnd(1,3);const L=[0,1,2,3,4].map(i=>AB[st+d*i]);const ans=L[4];
 return mk('Which letter comes next?',ans,[AB[st+d*4+1],AB[st+d*4-1],AB[st+d*3],AB[st+d*4+2]],L.slice(0,4).join(' ')+' ?',`Each letter jumps ${d} along the alphabet, so it's ${ans}.`)};
/* letter codes: shift by n */
const WORDS=['CAT','DOG','SUN','HAT','PEN','BUS','CUP','FOX','HEN','JAM','LOG','MAP','NUT','PIG','RUG','TOP','VAN','WEB','BED','KIT'];
const enc=(w,n)=>w.split('').map(c=>AB[(AB.indexOf(c)+n+26)%26]).join('');
const code=()=>{const n=rnd(1,2);const [a,b]=shuffle(WORDS);const ans=enc(b,n);
 return mk(`If ${a} is written as ${enc(a,n)}, how is ${b} written?`,ans,[enc(b,n+1),enc(b,-n),enc(b,0)==b?enc(b,n+2):enc(b,0),b.split('').reverse().join('')],'',`Each letter moves ${n} along the alphabet: ${b} becomes ${ans}.`)};
/* analogies */
const AN=[['puppy','dog','kitten','cat',['mouse','milk','lion']],['hot','cold','up','down',['high','top','over']],['hand','glove','foot','sock',['toe','leg','shoe lace']],['bird','nest','bee','hive',['honey','flower','wing']],['day','night','summer','winter',['spring','sun','holiday']],['cow','calf','sheep','lamb',['wool','goat','field']],['fish','swim','bird','fly',['feather','nest','sing']],['pen','write','knife','cut',['fork','sharp','eat']],['big','small','tall','short',['long','high','huge']],['eye','see','ear','hear',['nose','sound','listen to']],['author','book','painter','picture',['brush','paint','frame']],['three','triangle','four','square',['circle','five','corner']],['ice','cold','fire','hot',['smoke','wood','water']],['doctor','hospital','teacher','school',['book','pupil','lesson']],['wheel','car','wing','aeroplane',['bird','sky','pilot']]];
const anal=()=>{const [a,b,c,d,w]=pick(AN);return mk(`${a} is to ${b} as ${c} is to...`,d,w,'',`${a} goes with ${b} in the same way ${c} goes with ${d}.`)};
/* odd one out (words) */
const OO=[[['apple','pear','plum','banana'],'carrot'],[['red','blue','green','yellow'],'circle'],[['cat','dog','horse','rabbit'],'oak'],[['Monday','Friday','Sunday','Tuesday'],'March'],[['oak','ash','beech','birch'],'rose'],[['violin','cello','harp','guitar'],'drum'],[['robin','sparrow','eagle','owl'],'bat'],[['salmon','trout','cod','shark'],'whale'],[['circle','square','triangle','oval'],'cube'],[['run','jump','skip','hop'],'chair'],[['happy','glad','cheerful','merry'],'sad'],[['France','Spain','Italy','Germany'],'Paris']];
const odd=()=>{const [g,o]=pick(OO);const opts=shuffle([...shuffle(g).slice(0,3),o]);const ans=o;
 return{key:'odd|'+g.join()+o,say:'Which one is the odd one out?',html:'',opts:opts.map(K.esc),hear:opts,ans:opts.indexOf(ans),wordy:true,why:`${ans} is the odd one out. The others are all ${({apple:'fruits',red:'colours',cat:'animals',Monday:'days of the week',oak:'trees',violin:'string instruments',robin:'birds',salmon:'fish',circle:'flat shapes',run:'ways to move',happy:'words for happy',France:'countries'})[OO.find(x=>x[1]===o)[0][0]]}.`}};
/* shape series (non-verbal): rotation of an arrow */
const ARR=['⬆️','↗️','➡️','↘️','⬇️','↙️','⬅️','↖️'];
const rot=()=>{const st=rnd(0,7),d=pick([1,2]);const s=[0,1,2,3].map(i=>ARR[(st+d*i)%8]);const ans=ARR[(st+d*4)%8];
 const w=[ARR[(st+d*4+1)%8],ARR[(st+d*4+7)%8],ARR[(st+d*3)%8],ARR[(st+d*4+4)%8]];const o=shuffle([ans,...shuffle([...new Set(w)].filter(x=>x!==ans)).slice(0,3)]);
 return{key:'rot|'+st+d,say:'Which arrow comes next?',html:`<div class="ac-pic" style="font-size:64px">${s.join(' ')} ❓</div>`,opts:o,ans:o.indexOf(ans),why:`The arrow turns ${d===1?'an eighth':'a quarter'} of a turn clockwise each time.`}};
ACAD.topic('a-rsn',{id:'r3-steps',name:'Multi-step puzzles',y:3,skills:{
 r3seq:{name:'🔢 Number patterns',gen:seq},r3let:{name:'🔤 Letter patterns',gen:lser},r3code:{name:'🔐 Secret codes',gen:code}}});
ACAD.topic('a-rsn',{id:'r3-words',name:'Word and shape puzzles',y:3,skills:{
 r3ana:{name:'🔗 Word links',gen:anal},r3odd:{name:'🙃 Odd one out',gen:odd},r3rot:{name:'🔄 Turning shapes',gen:rot}}});
})();
