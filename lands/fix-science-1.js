/* audit 7 Dec 2026: fixes for the units in packet science-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Potion Lab: mat, prop, float (Year 1), use, change (Year 2). Greenhouse: nlook, melt, where (Reception), parts, needs, seasons, trees (Year 1).
   Every lesson teaches the clues and the way to find the answer, works one fresh example (never a bank question) and ends with her tap.
   Walk-throughs are about THIS question and stop one step short on the first miss; the reveal gives the answer and the reason.
   The hint strip is a short cue that never holds the answer. Speech never reads emoji. */
(function(){const T=TEACH,strip=T.strip,A=T.A;
const noE=s=>String(s||'').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}]/gu,'').replace(/\s+([.,!?:;])/g,'$1').replace(/\s+/g,' ').trim();
const B=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:noE(strip(o.say||text))}));
const RV=(text,html,o={})=>B(text,html,Object.assign({},o,{reveal:true}));
const norm=s=>strip(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const isPic=s=>!!s&&!/[a-z0-9]/i.test(s);
const m1=(re,s,i=1)=>{const m=re.exec(s||'');return m?m[i]:''};
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const big=(h,fs=60)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const ansH=Q=>Q&&Array.isArray(Q.opts)&&Q.opts[Q.ans]!=null?`<div class="tv-row" style="font-size:64px">${Q.opts[Q.ans]}</div>`:'';
const askH=ex=>ex.html&&!ex.mount?ex.html:`<div class="tv-big" style="font-size:34px">${ex.say}</div>`;
const rows=list=>`<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;font-size:22px;margin:auto">${list.map(([p,t])=>`<div style="display:flex;align-items:center;gap:12px"><span style="display:inline-flex;align-items:center;gap:6px">${p}</span><span>${t}</span></div>`).join('')}</div>`;
/* the reveal: the reason, then the answer (a picture answer is spoken as "this one") */
const fin=(Q,lead='So the answer is',force)=>{const a=A(Q),w=strip(Q.why||'');const has=!force&&(norm(a)?norm(w).includes(norm(a)):w.includes(a));
 const t=!a?(w||'Now you know!'):has?w:`${w?w+' ':''}${lead} ${a}.`;const say=a&&isPic(a)?t.split(a).join('this one'):t;return RV(t,ansH(Q),{say})};
const tap=(text,html,opts,ans,no)=>({text,say:noE(strip(text)),html,tap:{opts,ans,no:no||'Not that one. Have another look!'}});
/* her tap on the example's own choices */
const tapOf=ex=>{if(!ex||!Array.isArray(ex.opts)||ex.opts.length<2||!(ex.ans>=0)||ex.mount)return null;
 return{text:'So which one is it? You choose!',say:'So which one is it? You choose!',html:askH(ex),tap:{opts:ex.opts.slice(),ans:ex.ans,no:'Not that one. Look at the steps again.'}}};
/* lesson: teach the clues and the method, work one fresh example (never a bank question), then she works the example item through and taps */
const les=(intro,walk,o={})=>ex=>{const out=intro.map(x=>typeof x==='string'?B(x):x);if(!ex||ex.__why)return out;
 const t=tapOf(ex);if(t){let w=[];try{w=walk(ex)||[]}catch(e){}out.push(...w.filter(x=>!x.reveal),t)}else if(o.tail)out.push(...o.tail());return out};
const fix=(key,spec)=>T.fix(key,{lesson:les(spec.intro,spec.walk,spec),walk:spec.walk,why:spec.why,cue:Q=>Q&&Q.__why?spec.whyCue:spec.cue(Q||{})});
const mc=T.mc;

/* =================== POTION LAB =================== */
/* ---- What is it made of? (Year 1) ---- */
const MATCL={metal:'hard, shiny, feels cold',wood:'hard, not cold, has lines, comes from trees',plastic:'light, smooth, often bright colours',glass:'hard, smooth, see-through, can break',fabric:'soft, bendy, folds up',paper:'thin, light, tears easily',rock:'hard, heavy, not shiny, from the ground'};
const MCLUE={key:'It is hard and shiny. It feels cold.',spoon:'It is hard and shiny. It feels cold.',coin:'It is hard and shiny. It is heavy too.','paper clip':'It is thin, hard and shiny, and it feels cold.',bell:'It is hard and shiny. It rings when you hit it.',scissors:'The blades are hard, sharp and shiny.',fork:'It is hard and shiny. It feels cold.',
 chair:'It is hard, but not cold. You can see lines in it.',log:'It was cut from a tree. It is hard, with lines and rough bark.',chopsticks:'They are hard and light, with thin lines in them.',pencil:'It is hard and light. It has thin lines in it.','cricket bat':'It is hard and strong. You can see lines in it.',
 bucket:'It is light and smooth. It bends a little.',bottle:'It is light and smooth. You can squash it a little.',toothbrush:'The handle is light, smooth and brightly coloured.','yo-yo':'It is light, smooth and brightly coloured.',
 jar:'It is hard and smooth. You can see through it.',mirror:'It is hard, smooth and flat. It can break.',window:'It is hard and smooth. You can see through it.','light bulb':'It is hard. You can see through it, so the light gets out.',
 sock:'It is soft and stretchy. You can fold it.','T-shirt':'It is soft and bendy. You can fold it.',scarf:'It is soft and warm. You can wrap it round you.',gloves:'They are soft and stretchy. They bend with your fingers.',
 book:'The pages are thin and light, and they tear easily.',envelope:'It is thin and light. It tears easily.',newspaper:'It is thin and light. It tears easily.',pebble:'It is hard and heavy. It comes from the ground.'};
const optCell=o=>`<span style="display:inline-flex;flex-direction:column;align-items:center;font-size:16px">${o}</span>`;
const optChart=(Q,CL)=>rows((Q.opts||[]).map(o=>[optCell(o),CL[strip(o).trim()]||'']));
const matName=Q=>m1(/the (.+) made of/,Q.say)||'thing';
const isIt=n=>/s$/.test(n)&&n!=='glass'?'Are they':'Is it';
fix('K:lab:mat',{
 intro:[B('Things are made of materials. Wood, metal, glass and paper are materials.',big('🪵 🥄 🪣 🪟 🧦 📄 🪨',46)),
  B('Metal is hard, shiny and cold. Wood is hard, with lines in it. Rock is hard and heavy.',rows([['🥄','metal: '+MATCL.metal],['🪵','wood: '+MATCL.wood],['🪨','rock: '+MATCL.rock]])),
  B('You can see through glass. Plastic is light and smooth. Fabric is soft. Paper tears easily.',rows([['🪟','glass: '+MATCL.glass],['🪣','plastic: '+MATCL.plastic],['🧦','fabric: '+MATCL.fabric],['📄','paper: '+MATCL.paper]])),
  B('What is a saucepan made of? It is hard and shiny. It feels cold.',big('🍳',90)),
  B('Hard, shiny and cold: those are the clues for metal. So the saucepan is made of metal.',big('🍳 = 🥄',60))],
 walk:Q=>{const n=matName(Q),c=MCLUE[n];return[B(`Imagine holding the ${n}. ${isIt(n)} hard or soft? Shiny? See-through? Heavy or light?`,Q.html),
  B(`${c?c+' ':''}Which material is like that?`,optChart(Q,MATCL)),fin(Q)]},
 cue:Q=>{const n=matName(Q);return `Imagine holding the ${n}. ${isIt(n)} hard or soft, shiny, see-through, heavy or light?`},
 whyCue:'Think about the clues: hard or soft, shiny, see-through, heavy or light.',
 why:[mc('How can you tell a spoon is made of metal?','It feels cold',['It is soft','It is see-through'],'Metal is hard and shiny. It feels cold.'),
  mc('Where does wood come from?','trees',['rocks','sheep'],'Wood is cut from trees. Wool comes from sheep.'),
  mc('Which clue tells you something is made of fabric?','It is soft',['It is shiny','It is hard'],'A sock is fabric. A scarf is fabric. They are soft and they fold.')]});

/* ---- Test it! properties (Year 1) ---- */
const PDEF={'see-through':'See-through means you can see what is behind it.',soft:'Soft means it squashes when you press it.',bendy:'Bendy means it bends without breaking.',shiny:'Shiny means light bounces off it, like a mirror.',waterproof:'Waterproof means water cannot get through it.',hard:'Hard means it does not squash when you press it.'};
const PTEST={'see-through':'Hold each one up to your eyes in your head. Which one can you see through?',soft:'Press each one in your head. Which one squashes?',bendy:'Bend each one in your head. Which one bends without breaking?',shiny:'Think of a torch. Which one makes the light bounce back?',waterproof:'Pour water on each one in your head. Which one keeps the water out?',hard:'Press each one in your head. Which one does not squash at all?'};
const propOf=Q=>m1(/one is ([a-z-]+)/,Q.say);
fix('K:lab:prop',{
 intro:[B('Scientists test things to find out what they are like.'),
  B('Press it: soft things squash, and hard things do not. Bend it: bendy things bend without breaking.',big('✋ &nbsp; 🧸 🪨',56)),
  B('Shiny things make light bounce back. You can look through see-through things. Waterproof things keep water out.',big('🔦 &nbsp; 👀 &nbsp; 💧',56)),
  B('A raincoat or a paper bag? Pour water on them. Which one keeps it out?',big('🧥 &nbsp; 🛍️',80)),
  B('The paper bag gets wet through. The raincoat does not. It is waterproof.',big('🧥',80))],
 walk:Q=>{const p=propOf(Q);return[B(`What does ${p||'it'} mean? ${PDEF[p]||''}`),B(PTEST[p]||'Test each one in your head.'),fin(Q)]},
 cue:Q=>PTEST[propOf(Q)]||'Test each one in your head.',
 whyCue:'Think about the tests: press it, bend it, shine a torch on it, look through it, pour water on it.',
 why:[mc('What does waterproof mean?','It keeps water out',['It is wet','It floats'],'Waterproof things, like wellies and umbrellas, keep water out.'),
  mc('Why is a spoon shiny?','It is metal',['It is fabric','It is soft'],'Metal is shiny: light bounces off it.'),
  mc('How can you test if something is soft?','Press it',['Look through it','Shine a torch on it'],'Soft things squash when you press them. Hard things do not.')]});

/* ---- Float or sink (Year 1) ---- */
const flName=Q=>m1(/Will the (.+?) float/,Q.say)||'thing';
fix('K:lab:float',{
 intro:[B('Some things float on top of the water. Some sink to the bottom.',big('🪵⬆️ &nbsp; 🔩⬇️')),
  B('Heavy for its size? It sinks, like a stone. Light for its size? It floats, like a cork. Full of air? It floats.',big('🔩⬇️ &nbsp; 🎈⬆️')),
  B('Will a metal bolt float? It is small. But metal is heavy for its size. So it sinks.',big('🔩',90))],
 tail:()=>[tap('Your turn! Will a rubber ring float or sink?',big('🛟',90),['☁️ float','⚓ sink'],0,'A rubber ring is full of air. Try again!')],
 walk:Q=>{const n=flName(Q);return[B(`Think about the ${n}. What is it made of? Is it heavy for its size?`),
  B('Heavy for its size? It sinks. Light, or full of air? It floats. Even a tiny thing can sink.'),RV(strip(Q.why)||'Watch the test to find out!')]},
 cue:Q=>`What is the ${flName(Q)} made of? Is it heavy for its size?`,
 whyCue:'Think: is it heavy for its size, or light for its size, or full of air?',
 why:[mc('Why does a ball float?','It has air in it',['It is heavy','It is metal'],'Things full of air are light for their size. So they float.'),
  mc('A key and a leaf go in the water. Which one sinks?','the key',['the leaf','neither'],'A metal key is heavy for its size. It sinks. A leaf is light. It floats.'),
  mc('A tiny paper clip sinks, but a big log floats. Why?','The clip is metal',['Small things sink','Big things float'],'Metal is heavy for its size, so it sinks. Wood is light for its size, so it floats.')]});

/* ---- Best material for the job (Year 2) ---- */
const JOB={'an umbrella':'keep the rain off you, and be light to carry','a window':'let light in, so you can see out','a teddy bear':'be soft and cuddly','a saucepan':'go on a hot cooker without melting or burning','an envelope':'be thin and fold round a letter','a bridge':'be very strong, to hold up heavy cars','a chair':'be strong and stiff, to hold you up','a scarf':'be soft and bendy, and keep your neck warm','a key':'be hard and strong, so it does not bend','a newspaper':'fold, and be easy to print on','a book':'have thin, light pages that turn easily','a pair of wellies':'keep your feet dry','a fork':'be strong, and easy to wash','a jam jar':'hold sticky jam and let you see what is inside','a pair of socks':'be soft and stretchy to fit your feet'};
const USECL={metal:'strong, and does not melt on a cooker',wood:'strong and stiff',plastic:'light and waterproof',glass:'see-through and waterproof, but can break',fabric:'soft, bendy and warm',paper:'thin, light and folds easily',rock:'hard and very heavy'};
const useT=Q=>m1(/making (.+)\?/,Q.say)||'it';
fix('K:lab:use',{
 intro:[B('What must the thing do? Then find a material that can do it.'),
  B('Metal is strong. Plastic is waterproof. Glass is see-through. Fabric is soft. Paper folds. Rock is heavy.',rows(Object.keys(USECL).map(k=>[k+':',USECL[k]]))),
  B('What is best for a goldfish bowl? It must hold water. You must see the fish.',big('🐠',90)),
  B('Paper would go soggy. Wood would hide the fish. Glass is best.',big('🐠 🫧',70))],
 walk:Q=>{const t=useT(Q),j=JOB[t];return[B(`What must ${t} do? ${j?'It must '+j+'.':'Keep you dry? Be strong? Be soft?'}`,Q.html),
  B('Now think about each material on the buttons. Which one can do that job? Which ones cannot?',optChart(Q,USECL)),fin(Q)]},
 cue:Q=>{const t=useT(Q),j=JOB[t];return j?`It must ${j}. Which material can do that?`:'What must it do? Which material can do that job?'},
 whyCue:'Think about the job first, then what each material is like.',
 why:[mc('Why is a teapot not made of chocolate?','Chocolate would melt',['Chocolate is too blue','Chocolate is see-through'],'A chocolate teapot would melt when hot water went in.'),
  mc('Why are windows made of glass?','It is see-through',['It is soft','It is fluffy'],'Glass is see-through. Light comes in, and you can see out.'),
  mc('Why is a saucepan not made of plastic?','Plastic would melt',['Plastic is too heavy','Plastic is see-through'],'A saucepan gets very hot. Plastic melts when it gets very hot, but metal does not.')]});

/* ---- Squash, bend, twist, stretch (Year 2) ---- */
const CDEF={squash:'Squash means press it hard so it goes flatter.',bend:'Bend means make it curve.',twist:'Twist means turn the two ends opposite ways.',stretch:'Stretch means pull it so it gets longer.'};
const chV=Q=>m1(/can you (\w+)/,Q.say)||'squash';
fix('K:lab:change',{
 intro:[B('Some things change shape. You can squash, bend, twist or stretch them.'),
  B('Squash: press it flat. Bend: make it curve. Twist: turn the ends opposite ways. Stretch: pull it longer.'),
  B('Hard things keep their shape, like a rock or a brick. Soft or thin things change shape, like paper or a sock.',big('🪨 🧱 &nbsp; | &nbsp; 🧽 📄',56)),
  B('Let me show you one. Which one can you stretch: a woolly glove or a brick? Pull each one in your head.',big('🧤 &nbsp; 🧱',80)),
  B('The glove gets longer when you pull it. The brick does not move at all. So you can stretch the glove.',big('🧤',80))],
 walk:Q=>{const v=chV(Q);return[B(`What does ${v} mean? ${CDEF[v]||''}`),
  B(`Now ${v} each one in your head. Which one changes shape?${v==='stretch'?' Some soft things tear. They do not stretch.':''}`),fin(Q)]},
 cue:Q=>`Pretend to ${chV(Q)} each one with your hands. Which one changes shape?`,
 whyCue:'Think: hard, stiff things keep their shape. Soft or thin bendy things change shape.',
 why:[mc('Why can you not squash a rock?','It is too hard',['It is soft','It is small'],'Rock is hard and stiff, so it keeps its shape.'),
  mc('Why can you bend a paper clip but not a brick?','The paper clip is thin wire',['The brick is softer','The paper clip is bigger'],'A paper clip is thin, so it bends. A brick is thick, so it does not.'),
  mc('What does stretch mean?','Pull it longer',['Press it flat','Turn the ends opposite ways'],'You pull it and it gets longer, like a sock.')]});

/* =================== GREENHOUSE =================== */
/* ---- Plant, animal or neither? (Reception) ---- */
const NLN={'🌻':'sunflower','🌳':'tree','🌵':'cactus','🌷':'tulip','🌾':'wheat','🌴':'palm tree','🌹':'rose','🍀':'clover','🐝':'bee','🐞':'ladybird','🐌':'snail','🐦':'bird','🐟':'fish','🐸':'frog','🦔':'hedgehog','🐛':'caterpillar','🪨':'stone','🧸':'teddy','🧱':'brick','⚽':'ball','🥄':'spoon','🧦':'sock','🔑':'key','🪑':'chair'};
const nlE=Q=>String(Q.key||'').replace(/^nl/,'')||strip(Q.html||'').trim();
const nlN=Q=>NLN[nlE(Q)]||'thing';
fix('K:green:nlook',{
 intro:[B('Most living things you see are plants or animals.'),
  B('Plants grow in the ground and make new leaves. Animals move about by themselves and eat.',big('🌿 &nbsp; 🐶')),
  B('A cup does not grow or eat. It is not alive. So it is not a plant or an animal.',big('☕ &nbsp; 📱')),
  B('Let me show you one. Is a dog a plant, an animal, or neither?',big('🐶',90)),
  B('A dog runs about. A dog eats. So a dog is an animal.',big('🐶 = 🐾',70))],
 walk:Q=>{const n=nlN(Q),a=A(Q);const tail={plant:`The ${n} grows in the ground. So it is a plant.`,animal:`The ${n} moves by itself. It eats too. So it is an animal.`,neither:`The ${n} does not grow. It is not alive. So it is neither.`}[a];
  return[B(`Look closely at the ${n}. Does it grow in the ground?`,Q.html),B(`Does the ${n} move about by itself? Does it eat?`),RV(tail||strip(Q.why),ansH(Q))]},
 cue:Q=>`Does the ${nlN(Q)} grow in the ground? Does it move about by itself and eat?`,
 whyCue:'Plants grow in the ground. Animals move about by themselves and eat.',
 why:[mc('Why is a tree a plant?','It grows',['It can run','It eats'],'A tree grows in the ground. It makes new leaves. It is a plant.'),
  mc('Why is a teddy not an animal?','It is not alive',['It is soft','It is brown'],'A teddy does not eat. It does not grow. It is a toy.'),
  mc('Why is a bee an animal?','It moves and eats',['It is yellow','It is a plant'],'A bee can fly by itself. It drinks from flowers. So it is an animal.')]});

/* ---- Melting and freezing (Reception) ---- */
const MT=[[/ice when it gets warm/,'the ice',1,'it gets warm'],[/water in the freezer/,'the water',0,'the freezer'],[/chocolate/,'the chocolate',1,'the hot sun'],[/snowman/,'the snowman',1,'the sun comes out'],[/ice lolly/,'the ice lolly',1,'a hot day'],[/butter/,'the butter',1,'a hot pan'],[/kettle/,'the water',1,'the water boils'],[/puddle on a hot/,'the puddle',1,'a hot sunny day'],[/puddle on a freezing/,'the puddle',0,'a freezing cold night'],[/candle/,'the wax',1,'the candle burns'],[/egg/,'the egg',1,'you cook it'],[/snow in your/,'the snow',1,'your warm hand'],[/toaster/,'the bread',1,'a hot toaster']];
const mtOf=Q=>MT.find(([r])=>r.test(Q.say||''));
fix('K:green:melt',{
 intro:[B('Heat and cold can change things!'),
  B('Warmth makes ice melt into water. Cold makes water freeze into ice.',big('🧊 ➡️ 💧 ➡️ 🧊')),
  B('Heat can dry wet things. It can cook an egg. It can make toast.',big('☀️ &nbsp; ♨️ &nbsp; 🍳 &nbsp; 🍞')),
  B('The washing is wet. It is a sunny day. So it gets warm.',big('👕☀️',80)),
  B('Heat dries wet things. So the washing dries.',big('👕✨',80))],
 walk:Q=>{if(/fastest/.test(Q.say))return[B('Ice melts when it gets warm.',Q.html),B('Which of these places is the warmest?'),fin(Q,'So the answer is:')];
  const m=mtOf(Q)||[0,'it',/warm|sun|hot|boil|cook|burn/i.test(Q.say)?1:0,'the words in the question'];const th=m[1],hot=m[2],cl=m[3];
  return[B(`Find the clue: ${cl}. Is ${th} getting hotter or colder?`,Q.html),B(hot?`Heat changes things. What does heat do to ${th}?`:`Cold changes things. What does cold do to ${th}?`),fin(Q,'So the answer is:')]},
 cue:Q=>{if(/fastest/.test(Q.say||''))return'Ice melts when it gets warm. Which place is the warmest?';const m=mtOf(Q);return m?`Find the clue: ${m[3]}. Is it getting hotter or colder?`:'Is it getting hotter or colder?'},
 whyCue:'Think: warmth melts and dries things. Cold freezes water into ice.',
 why:[mc('Why does ice melt in your hand?','My hand is warm',['My hand is cold','Ice is soft'],'Warmth makes ice melt into water.'),
  mc('What makes water turn into ice?','very cold',['sunshine','stirring it'],'Water freezes when it gets very cold.'),
  mc('It is sunny. The puddle is gone. Why?','The sun dried it',['The puddle freezes','The puddle gets bigger'],'The sun is hot. Heat dries things up.')]});

/* ---- Hot and cold places to live (Reception) ---- */
const WCL={'a polar bear':'It has thick fur. That keeps it warm.','an emperor penguin':'It has fat and feathers. They keep it warm.','a camel':'It does not need a lot of water. Its feet do not sink in sand.','a lizard':'It loves the hot sun. It does not need a lot of water.','a monkey':'It swings in tall trees. It is hot and wet there.','a parrot':'It eats fruit in tall trees. It is hot and wet there.','a whale':'It has flippers and a big tail. It swims.','an octopus':'It has eight arms. It swims.','a cow':'Farmers look after it and get milk from it.','a sheep':'Farmers look after it and get wool from it.','a squirrel':'It climbs trees. It hides nuts.','an owl':'It sleeps in a tree in the day. It comes out at night.'};
const PLCL={'snow and ice':'very cold','the sea':'water, for swimmers','a hot desert':'hot and dry, with little water','a rainforest':'hot, wet and full of tall trees','the woods':'cool, with lots of trees','a farm':'farmers look after animals'};
const whN=Q=>m1(/does (.+) live/,Q.say)||'it';
const placeChart=Q=>rows((Q.opts||[]).map((o,i)=>[optCell(o),PLCL[(Q.hear||[])[i]]||'']));
fix('K:green:where',{
 intro:[B('Animals live in the place that is right for them.'),
  B('Snow is very cold. The sea is full of water. A desert is hot and dry. A rainforest is hot and wet. The woods have trees. A farm has a farmer.',rows([['❄️','snow and ice: very cold'],['🌊','the sea: water, for swimmers'],['🏜️','a hot desert: hot and dry'],['🌴','a rainforest: hot, wet, tall trees'],['🌳','the woods: cool, lots of trees'],['🚜','a farm: farmers look after animals']])),
  B('Where does a dolphin live? It has flippers and a tail to swim.',big('🐬',90)),
  B('Swimmers with flippers live in water. So a dolphin lives in the sea.',big('🐬 🌊',80))],
 walk:Q=>{const n=whN(Q),c=WCL[n];return[B(`Think about ${n}. ${c||'What is its body like?'}`,Q.html),B('Which place suits that? Look at each place on the buttons.',placeChart(Q)),fin(Q)]},
 cue:Q=>{const n=whN(Q),c=WCL[n];return `${c?c+' ':''}Which place is right for ${n.replace(/^an? /,'the ')}?`},
 whyCue:'Think about the animal\'s body, or who looks after it. Which place suits it?',
 why:[mc('Why does a camel live in the desert?','It needs little water',['It loves snow','It likes to swim'],'A camel can go a long time with no water. A desert has little water.'),
  mc('Why does a fish live in water?','It lives in water',['It likes sand','It has thick fur'],'A fish can only breathe in water.'),
  mc('Why does a cow live on a farm?','A farmer looks after it',['It likes to swim','It loves snow'],'A farmer gives cows food. We get milk from cows.')]});

/* ---- Plant parts (Year 1) ---- */
const PFN={roots:'Roots drink water from the soil. Where is the soil on the picture?',stem:'The stem holds the plant up, like a pole. Which part looks like a long, thin pole?',leaf:'Leaves are green and flat. Find a green, flat part.',flower:'The flower has bright petals, and bees visit it. Where are the bright colours?'};
const PLOC={roots:'It is under the soil. What is it called?',stem:'It is long and thin. It holds the flower up. What is it called?',leaf:'It is green and flat. It grows on the stem. What is it called?',flower:'It is bright. It is at the very top. What is it called?'};
const PJOBH={roots:'Where does a plant get its water? From the soil. Which part is down in the soil?',stem:'Which part is long and thin, like a pole?',leaf:'Which part is green and flat?',flower:'Which part has bright petals that bees visit? The seeds grow there after the bees have been.'};
const PDONE={roots:'The roots grow under the ground. They drink water and hold the plant still.',stem:'The stem holds the plant up. Water goes up it.',leaf:'Leaves catch sunlight to make food for the plant.',flower:'The flower makes seeds, and bees visit it.'};
const PLIT={roots:'The part under the soil is the roots.',stem:'The long, thin part in the middle is the stem.',leaf:'The green, flat part is a leaf.',flower:'The bright part at the very top is the flower.'};
const ptTap=Q=>m1(/Tap (?:the |a )?(\w+) on/,Q.say);
const ptKind=Q=>Q.mount?'tap':/lit up/.test(Q.say||'')?'lit':'job';
fix('K:green:parts',{
 intro:[B('A plant has four main parts: roots, a stem, leaves and a flower.',big('🌸<br>🍃<br>🌿<br>🟫',48)),
  B('Roots are under the ground. The stem holds the plant up. Leaves are green and flat. The flower is at the top.'),
  B('Which part is long and thin? Which part holds the plant up?',big('🌿',80)),
  B('Long and thin, in the middle, holding the plant up: that is the stem.',big('🌿 = stem',50))],
 tail:()=>[tap('Your turn! Which part is at the very top, with bright petals?',big('🌸',80),['roots','stem','leaf','flower'],3,'Look at the top of the plant. Try again!')],
 walk:Q=>{const k=ptKind(Q);if(k==='tap'){const p=ptTap(Q);return[B(`Find the ${p}. First think: what ${p==='roots'?'do they':'does it'} do?`),B(PFN[p]||'Where is it on the plant?'),RV(`${PDONE[p]||strip(Q.why)} Tap the ${p}!`)]}
  const p=A(Q),done=PDONE[p]||strip(Q.why);if(k==='lit')return[B('Look at the part that is lit up. Is it low down, or high up?',Q.html),B(PLOC[p]||'What is that part called?'),RV(`${PLIT[p]||''} ${done}`.trim(),ansH(Q))];
  return[B('Picture the plant from the soil to the top. Think about what each part does.'),B(PJOBH[p]||'Which part does this job?'),RV(`${done} So it is the ${p}.`,ansH(Q))]},
 cue:Q=>{const k=ptKind(Q);if(k==='tap'){const p=ptTap(Q);return p==='roots'?'What do the roots do? Where on the plant would they be?':`What does the ${p} do? Where on the plant would it be?`}
  return k==='lit'?'Is it low down, or high up?':'Picture the plant from the soil to the top. Which part would do this job?'},
 whyCue:'Think about what each part does: roots, stem, leaves and flower.',
 why:[mc('What do roots do?','Drink water',['Make seeds','Catch the sunlight'],'Roots drink water. They hold the plant still.'),
  mc('What do leaves do?','Catch sunlight',['Hold the plant in the soil','Smell nice for bees'],'Leaves use sunlight to make food for the plant.'),
  mc('Which part of a plant makes seeds?','the flower',['the roots','the stem'],'The flower makes seeds. Bees visit it and carry pollen from flower to flower.')]});

/* ---- What plants need (Year 2 in the app: lab.js GRN.Y.needs = 2) ---- */
const NW={'What does a plant need to grow?':['Think like a gardener. What do you give a plant from a watering can?','Which picture shows that?'],
 'Plants need water. What else does a plant need to grow?':['Plants need water. What else? Think about why we put plants by a sunny window.','Which picture shows that?'],
 "{KID}'s plant was in the dark for two weeks. What does it look like?":['A dark cupboard has no light. Plants need light to make their food.','Two weeks with no light. Does it look well or poorly?'],
 'Which one can grow into a new plant?':['New plants grow from seeds.','Which one could grow in the soil?'],
 'This plant got no water for weeks. What will it look like?':['Plants need water, just like you.','No water for weeks. Does it look fresh or dried up?'],
 'What does a seed grow into first?':['A plant grows in order. What comes straight after the seed?','Flowers and fruit come much later, on a grown plant. The first thing is tiny.'],
 'Which weather helps plants grow?':['Plants need water and light.','Which weather gives them both?'],
 'Which one is part of a plant that we eat?':['We eat lots of plant parts: roots, leaves, seeds and fruit.','Which picture grew in the ground?'],
 'Which one is a baby plant?':['A baby plant is tiny. It has small leaves.','Which picture is the smallest, youngest plant?'],
 'Which one needs watering?':['Only living plants need watering.','Which picture is a plant?'],
 'What will a sunflower seed grow into?':['A seed grows into the plant it came from.','Which picture is that kind of plant?'],
 'Where is the best place indoors for a plant?':['Plants need light. Which part of a house gets the most sunlight?','Find that place in the pictures.']};
const nwOf=Q=>NW[Q&&Q.say]||['Plants need water, light and warmth. How does it grow?','Look at each picture. Which one fits?'];
fix('K:green:needs',{
 intro:[B('Plants need water, light and warmth. No water? It droops. No light? It goes pale.',big('💧 ☀️ 🌡️ ➡️ 🌻')),
  B('First it is a seed. A root grows down. A shoot grows up. Then it is a big plant.',big('🌰 ➡️ 🌱 ➡️ 🌻')),
  B('We eat parts of plants. We eat roots, leaves, seeds and fruits.'),
  B('Where can a seed grow? In damp soil, or in an empty tin?',big('🟫💧 &nbsp; 🥫',70)),
  B('A seed needs water. The soil is damp. The tin is dry. So the seed goes in soil.',big('🟫💧 🌱',70))],
 walk:Q=>{const w=nwOf(Q);return[B(w[0]),B(w[1]),fin(Q)]},
 cue:Q=>nwOf(Q)[0],
 whyCue:'Think about what plants need: water, light and warmth.',
 why:[mc('What does a sunny window give a plant?','light',['noise','water'],'Plants need light. They use it to make food.'),
  mc('A plant has no water. What will it do?','droop',['grow fast','turn blue'],'Plants need water to stay alive. With no water, they droop.')]});

/* ---- Seasons (Year 1) ---- */
const SDESC='Spring: baby animals are born. Summer: hot, with long days. Autumn: leaves fall. Winter: cold, with frost.';
const seAfter=Q=>m1(/comes after (\w+)/,Q.say);
fix('K:green:seasons',{
 intro:[B('There are four seasons: spring, summer, autumn and winter. Then round again!',big('🌷 ➡️ ☀️ ➡️ 🍂 ➡️ ❄️',44)),
  B(SDESC,big('🌷 ☀️ 🍂 ❄️')),
  B('I put on gloves. My nose is cold and red. When is that?',big('🧤 🥶',80)),
  B('The coldest season is winter. So these are clues for winter.',big('❄️ winter',50))],
 walk:Q=>{const s=seAfter(Q);if(s)return[B('The seasons go round in a circle: spring, summer, autumn, winter, then spring again.',big('🌷 ➡️ ☀️ ➡️ 🍂 ➡️ ❄️ ➡️ 🌷',40)),B(`Find ${s} in the circle, then move one step on.`),fin(Q,'So the answer is',1)];
  return[B('Look at each clue. What is the weather like when you see these?',Q.html),B('Baby animals? Hot days? Falling leaves? Frost? Which season is it?'),fin(Q,'So the answer is',1)]},
 cue:Q=>{const s=seAfter(Q);return s?`Say the seasons in order. Find ${s}, then move one step on.`:'What is the weather like when you see these clues? Which season is that?'},
 whyCue:'Think about the weather in each season: spring, summer, autumn, winter.',
 why:[mc('When do we see lambs?','spring',['winter','autumn'],'Lambs are born in spring. The days get warmer.'),
  mc('When do we need a scarf?','winter',['summer','spring'],'Winter is cold. So we wrap up warm.')]});

/* ---- Trees (Year 1) ---- */
const TW={'Which tree keeps its green leaves all winter?':['Evergreen trees keep their leaves all year. Deciduous trees are bare in winter.','Which picture is an evergreen tree?'],
 'It is autumn. What do the leaves on an oak tree do?':['An oak is deciduous. What do deciduous trees do in autumn?','Which picture shows that?'],
 'Which tree loses its leaves in autumn?':['Trees that lose their leaves in autumn are deciduous. Trees that keep them are evergreen.','Which picture is a deciduous tree, like an oak?'],
 'Which fruit do we pick from trees here?':['Think about where each one grows: up on a tree, or low down near the ground?','Which one grows on trees here?'],
 'Which one grows on a horse chestnut tree?':['This tree drops shiny brown seeds. We call them conkers.','Which picture looks like a conker?'],
 'Which one grows on a tree?':['Some foods grow high up on trees. Others grow under the ground or on low plants.','Which one would you pick from a branch?'],
 'What do many leaves look like in autumn?':['In autumn, leaves change colour before they fall.','Which picture shows a leaf that has changed colour?'],
 'Which tree is used as a Christmas tree?':['Christmas is in December, in winter. A Christmas tree is still green then.','Which kind of tree stays green in winter?'],
 'Which tree grows coconuts?':['Coconuts grow in hot places, often by the beach.','Which tree grows in hot places by the beach?'],
 'In spring, what appears on many trees?':['In spring, trees start to grow again.','Which picture shows something new growing on a tree?'],
 'What is wood made from?':['Think about logs and planks. What were they cut from?','Which picture is that?'],
 'Which animal lives in trees and hides nuts?':['Think about where each animal lives.','Which one could climb a tree and bury nuts?']};
const twOf=Q=>TW[Q&&Q.say]||['Picture trees through the year.','Which picture fits?'];
fix('K:green:trees',{
 intro:[B('Spring: trees have blossom. Summer: green leaves. Autumn: the leaves fall.',big('🌸 ➡️ 🌳 ➡️ 🍂')),
  B('Oak trees drop their leaves in autumn. Pine and holly stay green all year. They are evergreen.',big('🌳 ➡️ 🍂 &nbsp; 🌲')),
  B('Apples, pears and conkers grow on trees. Carrots grow under the ground.'),
  B('Let me show you one. Which tree is bare in winter: an oak or a holly tree?'),
  B('An oak drops its leaves. Holly stays green. So the oak is bare in winter.')],
 walk:Q=>{const w=twOf(Q);return[B(w[0]),B(w[1]),fin(Q)]},
 cue:Q=>twOf(Q)[0],
 whyCue:'Think about trees through the year: evergreen or deciduous?',
 why:[mc('Which tree is green all year?','pine',['oak','apple'],'A pine stays green all year. It is evergreen.'),
  mc('When do leaves fall?','autumn',['spring','summer'],'Oak trees drop their leaves in autumn. Then winter comes.')]});
})();
