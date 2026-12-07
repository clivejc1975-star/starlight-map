/* Year 3 reasoning: multi-step verbal and non-verbal reasoning (prep-school style), generated. */
(function(){const K=LK,{rnd,pick,shuffle}=K;
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const mk=(say,ans,wrongs,html,why)=>{const w=[...new Set(wrongs.map(String))].filter(x=>x!==String(ans));const o=shuffle([String(ans),...shuffle(w).slice(0,3)]);
 return{key:say+'|'+(html||''),say,html:html?`<div class="ac-pic" style="font:800 40px 'Baloo 2',sans-serif;letter-spacing:4px">${html}</div>`:'',opts:o.map(K.esc),hear:o,ans:o.indexOf(String(ans)),wordy:true,why:why||('It\'s '+ans+'.')}};
/* number sequences with two-step rules */
const seq=()=>{const t=rnd(0,3);let a=[],r;const s=rnd(1,20);
 if(t===0){const d=rnd(3,9);for(let i=0;i<5;i++)a.push(s+d*i);r='add '+d+' each time'}
 else if(t===1){const d=rnd(2,7);const st=s+d*6;for(let i=0;i<5;i++)a.push(st-d*i);r='take away '+d+' each time'}
 else if(t===2){let x=pick([1,3,4,5]);/* audit 7 Dec: not 2, since 2, 3, 5, 8 also fits adding the two numbers before (13) */a=[x];for(let i=1;i<5;i++){x=x+i;a.push(x)}r='add 1, then 2, then 3, then 4'}
 else{let x=rnd(1,3);a=[x];for(let i=1;i<5;i++){x*=2;a.push(x)}r='double each time'}
 const ans=a[4];return mk('What number comes next?',ans,[ans+1,ans-1,ans+2,a[3]+ (a[1]-a[0]),ans+10],a.slice(0,4).join(', ')+', ?','The rule is: '+r+'. So it\'s '+ans+'.')};
/* letter series: skip patterns */
const lser=()=>{const st=rnd(0,10),d=rnd(1,3);const L=[0,1,2,3,4].map(i=>AB[st+d*i]);const ans=L[4];
 return mk('Which letter comes next?',ans,[AB[st+d*4+1],AB[st+d*4-1],AB[st+d*3],AB[st+d*4+2]],L.slice(0,4).join(' ')+' ?',`Each letter jumps ${d} along the alphabet, so it's ${ans}.`)};
/* letter codes: shift by n */
const WORDS=['CAT','DOG','SUN','HAT','PEN','BUS','CUP','FOX','HEN','JAM','LOG','MAP','NUT','PIG','RUG','TOP','VAN','WEB','BED','KIT'];
const enc=(w,n)=>w.split('').map(c=>AB[(AB.indexOf(c)+n+26)%26]).join('');
/* audit 7 Dec: code letters are shown and spoken one by one (N Q I), so the voice never reads a code as a word or an abbreviation (MPH) */
const sp=w=>w.split('').join(' ');
const code=()=>{const n=rnd(1,2);const [a,b]=shuffle(WORDS);const ans=sp(enc(b,n));
 return mk(`If ${a} is written as ${sp(enc(a,n))}, how is ${b} written?`,ans,[sp(enc(b,n+1)),sp(enc(b,-n)),sp(enc(b,n+2)),sp(b.split('').reverse().join(''))],'',`Each letter moves ${n} along the alphabet: ${b} becomes ${ans}.`)};
/* analogies */
/* audit 7 Dec 2026: each analogy carries its link sentence, the same sentence with a gap, and the finished sentence; no wrong option fits the link */
const AN=[['puppy','dog','kitten','cat',['mouse','milk','basket'],'A puppy is a young dog.','A kitten is a young ...','A kitten is a young cat.'],
 ['hot','cold','up','down',['high','top','over'],'Hot is the opposite of cold.','Up is the opposite of ...','Up is the opposite of down.'],
 ['hand','glove','foot','sock',['toe','leg','run'],'You wear a glove on your hand.','You wear a ... on your foot.','You wear a sock on your foot.'],
 ['bird','nest','bee','hive',['honey','flower','wing'],'A bird lives in a nest.','A bee lives in a ...','A bee lives in a hive.'],
 ['day','night','summer','winter',['spring','sun','holiday'],'Day is the opposite of night.','Summer is the opposite of ...','Summer is the opposite of winter.'],
 ['cow','calf','sheep','lamb',['wool','goat','field'],'A baby cow is a calf.','A baby sheep is a ...','A baby sheep is a lamb.'],
 ['fish','swim','bird','fly',['feather','nest','tree'],'Fish swim in the water.','Birds ... in the air.','Birds fly in the air.'],
 ['pen','write','knife','cut',['fork','sharp','spoon'],'You use a pen to write.','You use a knife to ...','You use a knife to cut.'],
 ['big','small','tall','short',['long','high','huge'],'Big is the opposite of small.','Tall is the opposite of ...','Tall is the opposite of short.'],
 ['eye','see','ear','hear',['nose','sound','loud'],'You use your eye to see.','You use your ear to ...','You use your ear to hear.'],
 ['author','book','painter','picture',['brush','paint','frame'],'An author makes a book.','A painter makes a ...','A painter makes a picture.'],
 ['three','triangle','four','square',['circle','five','corner'],'A triangle has three sides.','A ... has four sides.','A square has four sides.'],
 ['ice','cold','fire','hot',['smoke','wood','water'],'Ice feels cold.','Fire feels ...','Fire feels hot.'],
 ['doctor','hospital','teacher','school',['book','pupil','lesson'],'A doctor works in a hospital.','A teacher works in a ...','A teacher works in a school.'],
 ['wheel','car','wing','aeroplane',['cloud','sky','pilot'],'A car has wheels.','A ... has wings.','An aeroplane has wings.'],
 ['duck','duckling','frog','tadpole',['pond','toad','jump'],'A baby duck is a duckling.','A baby frog is a ...','A baby frog is a tadpole.'],
 ['bee','honey','cow','milk',['grass','farm','tail'],'We get honey from bees.','We get ... from cows.','We get milk from cows.'],
 ['wet','dry','early','late',['soon','clock','morning'],'Wet is the opposite of dry.','Early is the opposite of ...','Early is the opposite of late.'],
 ['saw','cut','broom','sweep',['floor','handle','kitchen'],'You use a saw to cut.','You use a broom to ...','You use a broom to sweep.'],
 ['finger','ring','wrist','watch',['hand','arm','time'],'You wear a ring on your finger.','You wear a ... on your wrist.','You wear a watch on your wrist.'],
 ['Monday','Tuesday','Friday','Saturday',['Thursday','Sunday','weekend'],'Tuesday comes straight after Monday.','... comes straight after Friday.','Saturday comes straight after Friday.'],
 ['fast','slow','loud','quiet',['noisy','shout','sound'],'Fast is the opposite of slow.','Loud is the opposite of ...','Loud is the opposite of quiet.'],
 ['lion','roar','dog','bark',['tail','bone','quack'],'The sound a lion makes is a roar.','The sound a dog makes is a ...','The sound a dog makes is a bark.'],
 ['bed','bedroom','bath','bathroom',['kitchen','water','towel'],'A bed goes in the bedroom.','A bath goes in the ...','A bath goes in the bathroom.'],
 ['hungry','eat','thirsty','drink',['water','cup','sleep'],'When you are hungry, you eat.','When you are thirsty, you ...','When you are thirsty, you drink.'],
 ['snow','white','coal','black',['fire','hot','mine'],'Snow is white.','Coal is ...','Coal is black.'],
 ['pilot','aeroplane','driver','bus',['road','wheel','ticket'],'A pilot flies an aeroplane.','A driver drives a ...','A driver drives a bus.'],
 ['book','read','song','sing',['music','loud','radio'],'You read a book.','You ... a song.','You sing a song.'],
 ['kangaroo','hop','snake','slither',['hiss','tail','egg'],'Kangaroos hop.','Snakes ...','Snakes slither.'],
 ['spider','web','rabbit','burrow',['carrot','ears','hop'],'A spider lives in a web.','A rabbit lives in a ...','A rabbit lives in a burrow.'],
 ['knee','leg','elbow','arm',['hand','bend','shoulder'],'Your knee is halfway down your leg.','Your elbow is halfway down your ...','Your elbow is halfway down your arm.']];
const anal=()=>{const [a,b,c,d,w,s0,s1,s2]=pick(AN);const it=mk(`${a[0].toUpperCase()+a.slice(1)} is to ${b} as ${c} is to...`,d,w,'',`${s0} ${s2}`);it.lk=[a,b,c,s0,s1,s2];return it};
/* odd one out (words) */
/* audit 7 Dec 2026: each set carries its group name and why the odd one is outside it */
const OO=[[['apple','pear','plum','banana'],'carrot','fruits','a carrot is a vegetable'],[['red','blue','green','yellow'],'circle','colours','a circle is a shape'],
 [['cat','dog','horse','rabbit'],'oak','animals','an oak is a tree'],[['Monday','Friday','Sunday','Tuesday'],'March','days of the week','March is a month'],
 [['oak','ash','beech','birch'],'rose','trees','a rose is a flower'],[['violin','cello','harp','guitar'],'drum','string instruments','a drum has no strings: you hit it'],
 [['robin','sparrow','eagle','owl'],'bat','birds','a bat is a mammal with fur, not feathers'],[['salmon','trout','cod','shark'],'whale','fish','a whale is a mammal that breathes air'],
 [['circle','square','triangle','oval'],'cube','flat shapes','a cube is a solid 3-D shape'],[['run','jump','skip','hop'],'chair','things you can do','a chair is a thing, not something you do'],
 [['glad','cheerful','merry','joyful'],'sad','words that mean happy','sad means the opposite'],[['France','Spain','Italy','Germany'],'Paris','countries','Paris is a city'],
 [['spring','summer','autumn','winter'],'July','seasons','July is a month'],[['2','4','6','8'],'7','even numbers','7 is an odd number'],
 [['arm','leg','hand','foot'],'sock','parts of the body','a sock is something you wear'],[['coat','hat','scarf','jumper'],'teapot','clothes','a teapot is for pouring tea'],
 [['ant','bee','ladybird','beetle'],'spider','insects','a spider has eight legs, and insects have six'],[['carrot','potato','pea','cabbage'],'apple','vegetables','an apple is a fruit'],
 [['wood','metal','glass','plastic'],'table','materials','a table is a thing made from a material'],[['January','May','June','October'],'Friday','months','Friday is a day of the week'],
 [['lamb','calf','foal','puppy'],'horse','baby animals','a horse is a grown-up animal'],[['milk','juice','water','lemonade'],'bread','drinks','bread is a food, not a drink']];
const odd=()=>{const [g,o,grp,rsn]=pick(OO);const three=shuffle(g).slice(0,3);const opts=shuffle([...three,o]);const ans=o;const cap=s=>s[0].toUpperCase()+s.slice(1);
 return{key:'odd|'+g.join()+o,say:'Which one is the odd one out?',html:'',opts:opts.map(K.esc),hear:opts,ans:opts.indexOf(ans),wordy:true,grp,rsn,
  why:`The odd one out is ${ans}. ${cap(three[0])}, ${three[1]} and ${three[2]} are all ${grp}, but ${rsn}.`}};
/* shape series (non-verbal): rotation of an arrow */
const ARR=['⬆️','↗️','➡️','↘️','⬇️','↙️','⬅️','↖️'];
const rot=()=>{const st=rnd(0,7),d=pick([2,6]);/* audit 7 Dec 2026: Year 3 turns are quarter turns, clockwise (2 eighths) or anticlockwise (6 eighths) */const s=[0,1,2,3].map(i=>ARR[(st+d*i)%8]);const ans=ARR[(st+d*4)%8];
 const w=[ARR[(st+d*4+1)%8],ARR[(st+d*4+7)%8],ARR[(st+d*3)%8],ARR[(st+d*4+4)%8]];const o=shuffle([ans,...shuffle([...new Set(w)].filter(x=>x!==ans)).slice(0,3)]);
 return{key:'rot|'+st+d,say:'Which arrow comes next?',html:`<div class="ac-pic" style="font-size:64px">${s.join(' ')} ❓</div>`,opts:o,ans:o.indexOf(ans),why:`The arrow turns a quarter turn ${d===2?'clockwise':'anticlockwise'} each time.`}};
ACAD.topic('a-rsn',{id:'r3-steps',name:'Multi-step puzzles',y:3,skills:{
 r3seq:{name:'🔢 Number patterns',gen:seq},r3let:{name:'🔤 Letter patterns',gen:lser},r3code:{name:'🔐 Secret codes',gen:code}}});
ACAD.topic('a-rsn',{id:'r3-words',name:'Word and shape puzzles',y:3,skills:{
 r3ana:{name:'🔗 Word links',gen:anal},r3odd:{name:'🙃 Odd one out',gen:odd},r3rot:{name:'🔄 Turning shapes',gen:rot}}});
})();
