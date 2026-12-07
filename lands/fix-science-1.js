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
const MCLUE={key:'It is hard and shiny, and it feels cold when you touch it.',spoon:'It is hard and shiny, and it feels cold in your hand.',coin:'It is hard, shiny and heavy for its size, and it feels cold.','paper clip':'It is thin, hard and shiny, and it feels cold.',bell:'It is hard and shiny, and it rings when you hit it.',scissors:'The blades are hard, sharp and shiny.',fork:'It is hard and shiny, and it feels cold in your hand.',
 chair:'It is hard, but it is not cold or shiny, and you can see lines in it.',log:'It was cut from a tree. It is hard, with lines and rough bark.',chopsticks:'They are hard and light, with thin lines in them.',pencil:'The outside is hard and light, with thin lines in it.','cricket bat':'It is hard and strong, and you can see lines in it.',
 bucket:'It is light, smooth and brightly coloured, and it bends a little.',bottle:'It is light and smooth, and it squashes a little when you squeeze it.',toothbrush:'The handle is light, smooth and brightly coloured.','yo-yo':'It is light, smooth and brightly coloured.',
 jar:'It is hard and smooth, and you can see through it.',mirror:'It is hard, smooth and flat, with a shiny back, and it would break if you dropped it.',window:'It is hard and smooth, and you can see through it.','light bulb':'It is hard, smooth and see-through, so the light can shine out.',
 sock:'It is soft and stretchy, and you can fold it up.','T-shirt':'It is soft and bendy, and you can fold it up.',scarf:'It is soft and warm, and you can wrap it round your neck.',gloves:'They are soft and stretchy, and they bend round your fingers.',
 book:'The pages are thin and light, and they tear easily.',envelope:'It is thin and light, and it folds and tears easily.',newspaper:'It is thin and light, and it folds and tears easily.',pebble:'It is hard and heavy, not shiny, and it comes from the ground or the beach.'};
const optCell=o=>`<span style="display:inline-flex;flex-direction:column;align-items:center;font-size:16px">${o}</span>`;
const optChart=(Q,CL)=>rows((Q.opts||[]).map(o=>[optCell(o),CL[strip(o).trim()]||'']));
const matName=Q=>m1(/the (.+) made of/,Q.say)||'thing';
const isIt=n=>/s$/.test(n)&&n!=='glass'?'Are they':'Is it';
fix('K:lab:mat',{
 intro:[B('Things are made of materials. Some materials are wood, metal, plastic, glass, fabric, paper and rock.',big('🪵 🥄 🪣 🪟 🧦 📄 🪨',46)),
  B('Every material has clues. Metal is hard and shiny, and feels cold when you touch it. Wood is hard but not cold, with lines in it: it comes from trees. Rock is hard and heavy, and not shiny.',rows([['🥄','metal: '+MATCL.metal],['🪵','wood: '+MATCL.wood],['🪨','rock: '+MATCL.rock]])),
  B('Glass is hard and see-through, and it can break. Plastic is light and smooth, often in bright colours. Fabric is soft and folds up. Paper is thin and tears easily.',rows([['🪟','glass: '+MATCL.glass],['🪣','plastic: '+MATCL.plastic],['🧦','fabric: '+MATCL.fabric],['📄','paper: '+MATCL.paper]])),
  B('Let me show you one. What is a saucepan made of? Imagine holding it. It is hard and shiny, and it feels cold.',big('🍳',90)),
  B('Hard, shiny and cold: those are the clues for metal. So the saucepan is made of metal.',big('🍳 = 🥄',60))],
 walk:Q=>{const n=matName(Q),c=MCLUE[n];return[B(`Imagine holding the ${n}. ${isIt(n)} hard or soft? Shiny? See-through? Heavy or light?`,Q.html),
  B(`${c?c+' ':''}Which material has those clues? Check the clues for each material on the buttons.`,optChart(Q,MATCL)),fin(Q)]},
 cue:Q=>{const n=matName(Q);return `Imagine holding the ${n}. ${isIt(n)} hard or soft, shiny, see-through, heavy or light?`},
 whyCue:'Think about the clues: hard or soft, shiny, see-through, heavy or light.',
 why:[mc('How can you tell a spoon is made of metal?','It is hard and shiny, and feels cold',['It is soft and you can fold it','You can see through it'],'Metal is hard and shiny, and it feels cold when you touch it. Fabric is soft, and glass is see-through.'),
  mc('Where does wood come from?','trees',['rocks','sheep'],'Wood is cut from the trunks and branches of trees. Sheep give us wool, and rocks come from the ground.'),
  mc('Which clue tells you something is made of fabric?','It is soft and you can fold it',['It is hard and shiny','It is hard and heavy, like a stone'],'Fabric, like a sock or a scarf, is soft, and it bends and folds easily.')]});

/* ---- Test it! properties (Year 1) ---- */
const PDEF={'see-through':'See-through means you can see what is behind it.',soft:'Soft means it squashes when you press it.',bendy:'Bendy means it bends without breaking.',shiny:'Shiny means light bounces off it, like a mirror.',waterproof:'Waterproof means water cannot get through it.',hard:'Hard means it does not squash when you press it.'};
const PTEST={'see-through':'Hold each one up to your eyes in your head. Which one can you see through?',soft:'Press each one in your head. Which one squashes?',bendy:'Bend each one in your head. Which one bends without breaking?',shiny:'Shine a torch on each one in your head. Which one makes the light bounce back, like a mirror?',waterproof:'Pour water on each one in your head. Which one keeps the water out?',hard:'Press each one in your head. Which one does not squash at all?'};
const propOf=Q=>m1(/one is ([a-z-]+)/,Q.say);
fix('K:lab:prop',{
 intro:[B('Scientists test things to find out what they are like.'),
  B('Press it: soft things squash, and hard things do not. Bend it: bendy things bend without breaking.',big('✋ &nbsp; 🧸 🪨',56)),
  B('Shine a torch on it: shiny things make the light bounce back. Look through it: see-through things let you see what is behind them. Pour water on it: waterproof things keep the water out.',big('🔦 &nbsp; 👀 &nbsp; 💧',56)),
  B('Let me show you one. Which one is waterproof: a raincoat or a paper bag? Pour water on each one in your head.',big('🧥 &nbsp; 🛍️',80)),
  B('The water soaks into the paper bag, but it runs off the raincoat. So the raincoat is waterproof.',big('🧥',80))],
 walk:Q=>{const p=propOf(Q);return[B(`What does ${p||'it'} mean? ${PDEF[p]||''}`),B(PTEST[p]||'Test each one in your head.'),fin(Q)]},
 cue:Q=>PTEST[propOf(Q)]||'Test each one in your head.',
 whyCue:'Think about the tests: press it, bend it, shine a torch on it, look through it, pour water on it.',
 why:[mc('What does waterproof mean?','Water cannot get through it',['It is made of water','It floats'],'Waterproof things, like wellies and umbrellas, keep water out.'),
  mc('Why is a spoon shiny?','It is made of metal',['It is made of fabric','It is soft'],'Metal is shiny: light bounces off it.'),
  mc('How can you test if something is soft?','Press it and see if it squashes',['Look through it','Shine a torch on it'],'Soft things squash when you press them. Hard things do not.')]});

/* ---- Float or sink (Year 1) ---- */
const flName=Q=>m1(/Will the (.+?) float/,Q.say)||'thing';
fix('K:lab:float',{
 intro:[B('Some things float on top of the water. Some sink to the bottom.',big('🪵⬆️ &nbsp; 🔩⬇️')),
  B('Big or small does not decide it. Ask: is it heavy for its size, or light for its size? Heavy for its size, like metal or stone: it sinks. Light for its size, or full of air, like a cork or a balloon: it floats.',big('🔩⬇️ &nbsp; 🎈⬆️')),
  B('Let me show you one. Will a metal bolt float or sink? It is small, but it is metal, and metal is heavy for its size. So it sinks.',big('🔩',90))],
 tail:()=>[tap('Your turn! Will a rubber ring float or sink?',big('🛟',90),['☁️ float','⚓ sink'],0,'A rubber ring is full of air. Try again!')],
 walk:Q=>{const n=flName(Q);return[B(`Think about the ${n}. What is it made of? Is it heavy for its size, or light for its size, or full of air?`),
  B('Heavy for its size, like metal or stone: it sinks. Light for its size, or full of air: it floats. Even a tiny thing sinks if it is heavy for its size.'),RV(strip(Q.why)||'Watch the test to find out!')]},
 cue:Q=>`What is the ${flName(Q)} made of? Is it heavy for its size, or light or full of air?`,
 whyCue:'Think: is it heavy for its size, or light for its size, or full of air?',
 why:[mc('Why does a ball float?','It is full of air',['It is heavy','It is made of metal'],'Things full of air are light for their size, so they float.'),
  mc('A key and a leaf go in the water. Which one sinks?','the key',['the leaf','neither'],'A metal key is heavy for its size, so it sinks. A leaf is light for its size, so it floats.'),
  mc('A tiny paper clip sinks, but a big log floats. Why?','The paper clip is metal, which is heavy for its size',['Small things always sink','The log is too big to sink'],'Size does not decide it. Metal is heavy for its size, so the paper clip sinks. Wood is light for its size, so the log floats.')]});

/* ---- Best material for the job (Year 2) ---- */
const JOB={'an umbrella':'keep the rain off you, and be light to carry','a window':'let light in, so you can see out','a teddy bear':'be soft and cuddly','a saucepan':'go on a hot cooker without melting or burning','an envelope':'be thin and fold round a letter','a bridge':'be very strong, to hold up heavy cars','a chair':'be strong and stiff, to hold you up','a scarf':'be soft and bendy, and keep your neck warm','a key':'be hard and strong, so it turns the lock without bending','a newspaper':'be thin and light, so it folds and is easy to print on','a book':'have thin, light pages that turn easily','a pair of wellies':'keep your feet dry','a fork':'be strong and stiff to pick up food, and easy to wash','a jam jar':'hold sticky jam and let you see what is inside','a pair of socks':'be soft and stretchy to fit your feet'};
const USECL={metal:'strong, and does not melt on a cooker',wood:'strong and stiff',plastic:'light and waterproof',glass:'see-through and waterproof, but can break',fabric:'soft, bendy and warm',paper:'thin, light and folds easily',rock:'hard and very heavy'};
const useT=Q=>m1(/making (.+)\?/,Q.say)||'it';
fix('K:lab:use',{
 intro:[B('We choose a material that is right for the job. First ask: what must the thing do? Then check what each material is like.'),
  B('Metal is strong and does not melt on a cooker. Wood is strong and stiff. Plastic is light and waterproof. Glass is see-through. Fabric is soft and warm. Paper is thin and folds. Rock is hard and very heavy.',rows(Object.keys(USECL).map(k=>[k+':',USECL[k]]))),
  B('Let me show you one. What is the best material for a goldfish bowl? It must hold water, and let you see the fish.',big('🐠',90)),
  B('Glass is waterproof and see-through. Paper would go soggy, and wood or metal would hide the fish. So glass is best.',big('🐠 🫧',70))],
 walk:Q=>{const t=useT(Q),j=JOB[t];return[B(`What must ${t} do? ${j?'It must '+j+'.':'Keep you dry? Be strong? Let light through? Be soft?'}`,Q.html),
  B('Now think about each material on the buttons. Which one can do that job? Which ones cannot?',optChart(Q,USECL)),fin(Q)]},
 cue:Q=>{const t=useT(Q),j=JOB[t];return j?`${cap(t)} must ${j}. Which material can do that?`:'What must it do? Which material can do that job?'},
 whyCue:'Think about the job first, then what each material is like.',
 why:[mc('Why is a teapot not made of chocolate?','Chocolate would melt',['Chocolate is too blue','Chocolate is see-through'],'A chocolate teapot would melt when hot water went in.'),
  mc('Why are windows made of glass?','You can see through it',['It is soft','It is fluffy'],'Glass is see-through, so light comes in and you can see out.'),
  mc('Why is a saucepan not made of plastic?','Plastic would melt on the hot cooker',['Plastic is too heavy','Plastic is see-through'],'A saucepan gets very hot. Plastic melts when it gets very hot, but metal does not.')]});

/* ---- Squash, bend, twist, stretch (Year 2) ---- */
const CDEF={squash:'Squash means press it hard so it goes flatter.',bend:'Bend means make it curve.',twist:'Twist means turn the two ends opposite ways.',stretch:'Stretch means pull it so it gets longer.'};
const chV=Q=>m1(/can you (\w+)/,Q.say)||'squash';
fix('K:lab:change',{
 intro:[B('Some things change shape when we squash, bend, twist or stretch them.'),
  B('Squash: press it flat. Bend: make it curve. Twist: turn the ends opposite ways. Stretch: pull it longer.'),
  B('Hard, stiff things, like rock, brick, glass and a thick metal key, keep their shape. Soft things, and thin bendy things like paper, fabric and thin wire, change shape.',big('🪨 🧱 &nbsp; | &nbsp; 🧽 📄',56)),
  B('Let me show you one. Which one can you stretch: a woolly glove or a brick? Pull each one in your head.',big('🧤 &nbsp; 🧱',80)),
  B('The glove gets longer when you pull it. The brick does not move at all. So you can stretch the glove.',big('🧤',80))],
 walk:Q=>{const v=chV(Q);return[B(`What does ${v} mean? ${CDEF[v]||''}`),
  B(`Now ${v} each one in your head. Which one changes shape? Hard, stiff things keep their shape.${v==='stretch'?' Careful: some soft things tear instead of stretching.':''}`),fin(Q)]},
 cue:Q=>`Pretend to ${chV(Q)} each one with your hands. Which one changes shape?`,
 whyCue:'Think: hard, stiff things keep their shape. Soft or thin bendy things change shape.',
 why:[mc('Why can you not squash a rock?','It is too hard',['It is too soft','It is too small'],'Rock is hard and stiff, so it keeps its shape.'),
  mc('Why can you bend a paper clip but not a brick?','The paper clip is thin wire',['The brick is softer','The paper clip is bigger'],'A paper clip is a thin piece of metal wire, so you can bend it. A brick is thick and stiff, so it keeps its shape.'),
  mc('What does stretch mean?','Pull it so it gets longer',['Press it flat','Turn the ends opposite ways'],'When you stretch something, you pull it and it gets longer, like a sock or a balloon.')]});

/* =================== GREENHOUSE =================== */
/* ---- Plant, animal or neither? (Reception) ---- */
const NLN={'🌻':'sunflower','🌳':'tree','🌵':'cactus','🌷':'tulip','🌾':'wheat','🌴':'palm tree','🌹':'rose','🍀':'clover','🐝':'bee','🐞':'ladybird','🐌':'snail','🐦':'bird','🐟':'fish','🐸':'frog','🦔':'hedgehog','🐛':'caterpillar','🪨':'stone','🧸':'teddy','🧱':'brick','⚽':'ball','🥄':'spoon','🧦':'sock','🔑':'key','🪑':'chair'};
const nlE=Q=>String(Q.key||'').replace(/^nl/,'')||strip(Q.html||'').trim();
const nlN=Q=>NLN[nlE(Q)]||'thing';
fix('K:green:nlook',{
 intro:[B('Most living things you see are plants or animals.'),
  B('Plants grow in the ground and make new leaves. Animals move about by themselves and eat.',big('🌿 &nbsp; 🐶')),
  B('Things that are not alive, like a cup or a phone, do not grow, eat or move about by themselves. They are neither plants nor animals.',big('☕ &nbsp; 📱')),
  B('Let me show you one. Is a dog a plant, an animal, or neither?',big('🐶',90)),
  B('A dog does not grow in the ground. It runs about by itself and eats. So a dog is an animal.',big('🐶 = 🐾',70))],
 walk:Q=>{const n=nlN(Q),a=A(Q);const tail={plant:`The ${n} grows in the ground and makes new leaves, so it is a plant.`,animal:`The ${n} moves about by itself and eats, so it is an animal.`,neither:`The ${n} does not grow or eat, and it only moves if someone moves it. It is not alive, so it is neither a plant nor an animal.`}[a];
  return[B(`Look closely at the ${n}. Does it grow in the ground?`,Q.html),B(`Does the ${n} move about by itself? Does it eat?`),RV(tail||strip(Q.why),ansH(Q))]},
 cue:Q=>`Does the ${nlN(Q)} grow in the ground? Does it move about by itself and eat?`,
 whyCue:'Plants grow in the ground. Animals move about by themselves and eat.',
 why:[mc('Why is a tree a plant?','It grows in the ground',['It moves about by itself','It eats food'],'A tree grows in the ground from a seed and makes new leaves. It does not move about or eat like an animal.'),
  mc('Why is a teddy not an animal?','It is not alive',['It is too soft','It is brown'],'A teddy does not eat, grow or move about by itself. It is a toy, not a living thing.'),
  mc('Why is a bee an animal?','It moves about by itself and eats',['It is yellow','It grows in the ground'],'A bee flies about by itself and drinks nectar from flowers. Animals move about and eat.')]});

/* ---- Melting and freezing (Reception) ---- */
const MT=[[/ice when it gets warm/,'the ice',1,'it gets warm'],[/water in the freezer/,'the water',0,'the freezer'],[/chocolate/,'the chocolate',1,'the hot sun'],[/snowman/,'the snowman',1,'the sun comes out'],[/ice lolly/,'the ice lolly',1,'a hot day'],[/butter/,'the butter',1,'a hot pan'],[/kettle/,'the water',1,'the water boils'],[/puddle on a hot/,'the puddle',1,'a hot sunny day'],[/puddle on a freezing/,'the puddle',0,'a freezing cold night'],[/candle/,'the wax',1,'the candle burns'],[/egg/,'the egg',1,'you cook it'],[/snow in your/,'the snow',1,'your warm hand'],[/toaster/,'the bread',1,'a hot toaster']];
const mtOf=Q=>MT.find(([r])=>r.test(Q.say||''));
fix('K:green:melt',{
 intro:[B('Heat and cold can change things!'),
  B('Warmth makes ice melt into water. Cold makes water freeze into ice.',big('🧊 ➡️ 💧 ➡️ 🧊')),
  B('Heat can also dry wet things, boil water into steam, cook a runny egg until it is hard, and toast bread until it is brown and crunchy.',big('☀️ &nbsp; ♨️ &nbsp; 🍳 &nbsp; 🍞')),
  B('Let me show you one. What happens to wet washing on a sunny day? The clue is a sunny day, so it is getting hotter.',big('👕☀️',80)),
  B('Heat dries wet things. So the washing dries.',big('👕✨',80))],
 walk:Q=>{if(/fastest/.test(Q.say))return[B('Ice melts when it gets warm.',Q.html),B('Which of these places is the warmest?'),fin(Q,'So the answer is:')];
  const m=mtOf(Q)||[0,'it',/warm|sun|hot|boil|cook|burn/i.test(Q.say)?1:0,'the words in the question'];const th=m[1],hot=m[2],cl=m[3];
  return[B(`Find the clue: ${cl}. Is ${th} getting hotter or colder?`,Q.html),B(hot?`Heat changes things. What does heat do to ${th}?`:`Cold changes things. What does cold do to ${th}?`),fin(Q,'So the answer is:')]},
 cue:Q=>{if(/fastest/.test(Q.say||''))return'Ice melts when it gets warm. Which place is the warmest?';const m=mtOf(Q);return m?`Find the clue: ${m[3]}. Is it getting hotter or colder?`:'Is it getting hotter or colder?'},
 whyCue:'Think: warmth melts and dries things. Cold freezes water into ice.',
 why:[mc('Why does ice melt in your hand?','Your hand is warm',['Your hand is cold','Ice is soft'],'Warmth makes ice melt into water.'),
  mc('What makes water turn into ice?','very cold, like a freezer',['sunshine','stirring it'],'Water freezes when it gets very cold.'),
  mc('Why does a puddle dry up on a sunny day?','The heat of the sun dries the water up',['The puddle freezes','The puddle gets bigger'],'Heat makes water dry up and go into the air.')]});

/* ---- Hot and cold places to live (Reception) ---- */
const WCL={'a polar bear':'It has thick white fur and fat to keep it warm.','an emperor penguin':'It has thick fat and tight feathers to keep it warm.','a camel':'It can go a long time without drinking, and its wide feet do not sink in sand.','a lizard':'It loves to warm up in hot sun, and it needs very little water.','a monkey':'It climbs and swings in tall trees, where it is hot and wet.','a parrot':'It eats fruit high up in tall trees, where it is hot and wet.','a whale':'It has flippers and a big tail for swimming, and it never comes onto land.','an octopus':'It swims with its eight arms and breathes under water.','a cow':'Farmers look after it and get milk from it.','a sheep':'Farmers look after it and get wool from it.','a squirrel':'It climbs trees, builds its nest in the branches and hides nuts.','an owl':'It sleeps in a hollow tree in the day and hunts at night.'};
const PLCL={'snow and ice':'very cold','the sea':'water, for swimmers','a hot desert':'hot and dry, with little water','a rainforest':'hot, wet and full of tall trees','the woods':'cool, with lots of trees','a farm':'farmers look after animals'};
const whN=Q=>m1(/does (.+) live/,Q.say)||'it';
const placeChart=Q=>rows((Q.opts||[]).map((o,i)=>[optCell(o),PLCL[(Q.hear||[])[i]]||'']));
fix('K:green:where',{
 intro:[B('Animals live in places that suit their bodies, or where people look after them.'),
  B('Snow and ice: very cold. The sea: water, for swimmers. A hot desert: hot and dry. A rainforest: hot, wet and full of tall trees. The woods: cool, with lots of trees. A farm: where farmers look after animals.',rows([['❄️','snow and ice: very cold'],['🌊','the sea: water, for swimmers'],['🏜️','a hot desert: hot and dry'],['🌴','a rainforest: hot, wet, tall trees'],['🌳','the woods: cool, lots of trees'],['🚜','a farm: farmers look after animals']])),
  B('Let me show you one. Where does a dolphin live? A dolphin has flippers and a tail for swimming.',big('🐬',90)),
  B('Swimmers with flippers live in water. So a dolphin lives in the sea.',big('🐬 🌊',80))],
 walk:Q=>{const n=whN(Q),c=WCL[n];return[B(`Think about ${n}. ${c||'What is its body like?'}`,Q.html),B('Which place suits that? Look at each place on the buttons.',placeChart(Q)),fin(Q)]},
 cue:Q=>{const n=whN(Q),c=WCL[n];return `${c?c+' ':''}Which place suits ${n.replace(/^an? /,'the ')}?`},
 whyCue:'Think about the animal\'s body, or who looks after it. Which place suits it?',
 why:[mc('Why does a camel live in the desert?','Its body copes with heat and little water',['It loves snow','It needs to swim'],'Camels can go a long time without water, so the desert suits them.'),
  mc('Why does a fish live in water?','It breathes and swims in water',['It likes sand','It has thick fur'],'A fish swims with its fins, and it can only breathe in water.'),
  mc('Why does a cow live on a farm?','Farmers look after it',['It needs to swim','It loves snow and ice'],'Farmers look after cows, give them food and shelter, and get milk from them.')]});

/* ---- Plant parts (Year 1) ---- */
const PFN={roots:'Roots drink water from the soil. Where is the soil on the picture?',stem:'The stem holds the plant up, like a pole. Which part looks like a long, thin pole?',leaf:'Leaves catch sunlight, so they are green, flat and spread out. Find a part like that.',flower:'The flower has bright petals, and bees visit it. Where are the bright colours?'};
const PLOC={roots:'It is under the soil, below the long, thin middle part. What is that part called?',stem:'It is the long, thin part in the middle, between the roots and the flower. What is that part called?',leaf:'It is green and flat, and it grows out of the side of the stem. What is that part called?',flower:'It is the bright part at the very top, above the leaves. What is that part called?'};
const PJOBH={roots:'Where does a plant get its water? From the soil. Which part is down in the soil?',stem:'Which part is long and strong, like a pole, from the soil up to the flower?',leaf:'Which part is green and flat, and spreads out to catch the light?',flower:'Which part has bright petals that bees visit? The seeds grow there after the bees have been.'};
const PDONE={roots:'The roots grow under the ground. They drink water and hold the plant still.',stem:'The stem holds the plant up and carries water to the leaves.',leaf:'Leaves catch sunlight to make food for the plant.',flower:'The flower makes seeds, and bees visit it.'};
const PLIT={roots:'The part under the soil is the roots.',stem:'The long, thin part in the middle is the stem.',leaf:'The green, flat part on the side of the stem is a leaf.',flower:'The bright part at the very top is the flower.'};
const ptTap=Q=>m1(/Tap (?:the |a )?(\w+) on/,Q.say);
const ptKind=Q=>Q.mount?'tap':/lit up/.test(Q.say||'')?'lit':'job';
fix('K:green:parts',{
 intro:[B('A plant has four main parts: roots, a stem, leaves and a flower.',big('🌸<br>🍃<br>🌿<br>🟫',48)),
  B('From the bottom up: the roots are under the ground and drink water. The stem holds the plant up. The leaves are green and flat, and catch sunlight. The flower is at the top and makes seeds.'),
  B('Let me show you one. Which part is long and thin, in the middle, holding the plant up?',big('🌿',80)),
  B('Long and thin, in the middle, holding the plant up: that is the stem.',big('🌿 = stem',50))],
 tail:()=>[tap('Your turn! Which part is at the very top, with bright petals?',big('🌸',80),['roots','stem','leaf','flower'],3,'Look at the top of the plant. Try again!')],
 walk:Q=>{const k=ptKind(Q);if(k==='tap'){const p=ptTap(Q);return[B(`Find the ${p}. First think: what ${p==='roots'?'do they':'does it'} do?`),B(PFN[p]||'Where is it on the plant?'),RV(`${PDONE[p]||strip(Q.why)} Tap the ${p}!`)]}
  const p=A(Q),done=PDONE[p]||strip(Q.why);if(k==='lit')return[B('Look at the part that is lit up. Is it under the ground, in the middle, or at the top?',Q.html),B(PLOC[p]||'What is that part called?'),RV(`${PLIT[p]||''} ${done}`.trim(),ansH(Q))];
  return[B('Picture the plant from the soil to the top. Think about what each part does.'),B(PJOBH[p]||'Which part does this job?'),RV(`${done} So the answer is the ${p}.`,ansH(Q))]},
 cue:Q=>{const k=ptKind(Q);if(k==='tap'){const p=ptTap(Q);return p==='roots'?'What do the roots do? Where on the plant would they be?':`What does the ${p} do? Where on the plant would it be?`}
  return k==='lit'?'Is the lit-up part under the ground, in the middle, or at the top?':'Picture the plant from the soil to the top. Which part would do this job?'},
 whyCue:'Think about what each part does: roots, stem, leaves and flower.',
 why:[mc('What do roots do?','Drink water and hold the plant still',['Make seeds','Catch the sunlight'],'Roots take up water and hold the plant in the ground.'),
  mc('What do leaves do?','Catch sunlight to make food',['Hold the plant in the soil','Smell nice for bees'],'Leaves use sunlight to make food for the plant.'),
  mc('Which part of a plant makes seeds?','the flower',['the roots','the stem'],'The flower makes seeds. Bees visit it and carry pollen from flower to flower.')]});

/* ---- What plants need (Year 2 in the app: lab.js GRN.Y.needs = 2) ---- */
const NW={'What does a plant need to grow?':['Think like a gardener. What do you give a plant from a watering can?','Which picture shows that?'],
 'Plants need water. What else does a plant need to grow?':['Plants need water. What else? Think about why we put plants by a sunny window.','Which picture shows that?'],
 "{KID}'s plant was left in a dark cupboard for two weeks. What will it look like?":['A dark cupboard has no light. Plants need light to make their food.','With no light for two weeks, would it look healthy or poorly?'],
 'Which one can grow into a new plant?':['New plants grow from seeds.','Which picture could you plant in the soil, so that it grows?'],
 'This plant got no water for weeks. What will it look like?':['Plants need water, just like you do when you are thirsty.','With no water for weeks, would it look fresh or dried up?'],
 'What does a seed grow into first?':['A plant grows in order. What comes straight after the seed?','Flowers and fruit come much later, on a grown plant. The first thing is tiny.'],
 'Which weather helps plants grow?':['Plants need water and light.','Which weather gives them both?'],
 'Which one is part of a plant that we eat?':['We eat lots of plant parts: roots, leaves, seeds and fruit.','Which picture grew in the ground?'],
 'Which one is a baby plant?':['A baby plant has only just grown from a seed. It is tiny, with a couple of small leaves.','Which picture is the smallest, youngest plant?'],
 'Which one needs watering?':['Only living plants need watering.','Which picture is a plant?'],
 'What will a sunflower seed grow into?':['A seed grows into the same kind of plant it came from.','Which picture is that kind of plant?'],
 'Where is the best place indoors for a plant?':['Plants need light. Which part of a house gets the most sunlight?','Find that place in the pictures.']};
const nwOf=Q=>NW[Q&&Q.say]||['Plants need water, light and warmth. How does it grow?','Look at each picture. Which one fits?'];
fix('K:green:needs',{
 intro:[B('Plants need water, light and warmth to grow and stay healthy. No water? The plant droops and dries up. No light? It goes pale and weak.',big('💧 ☀️ 🌡️ ➡️ 🌻')),
  B('A plant starts as a seed. A tiny root grows down, then a shoot grows up. Now it is a seedling, a baby plant. Then it grows into a grown plant.',big('🌰 ➡️ 🌱 ➡️ 🌻')),
  B('We eat parts of plants too: roots like beetroot, leaves like lettuce, seeds like peas, and fruits like apples.'),
  B('Let me show you one. Where should you put a seed so it starts to grow: in damp soil, or in an empty tin?',big('🟫💧 &nbsp; 🥫',70)),
  B('A seed needs water and warmth to start growing. Damp soil has water, and an empty tin is dry. So the seed goes in damp soil.',big('🟫💧 🌱',70))],
 walk:Q=>{const w=nwOf(Q);return[B(w[0]),B(w[1]),fin(Q)]},
 cue:Q=>nwOf(Q)[0],
 whyCue:'Think about what plants need: water, light and warmth.',
 why:[mc('Why do plants grow well by a sunny window?','They get lots of light',['It is quieter there','Windows have water'],'Plants need light to make their food.'),
  mc('What happens to a plant with no water?','It droops and dries up',['It grows faster','It turns blue'],'Plants need water to stay alive. Without it they droop and dry up.')]});

/* ---- Seasons (Year 1) ---- */
const SDESC='Spring: things start to grow and baby animals are born. Summer: the hottest season, with long sunny days. Autumn: leaves change colour and fall, and nuts drop. Winter: the coldest season, with frost and sometimes snow.';
const seAfter=Q=>m1(/comes after (\w+)/,Q.say);
fix('K:green:seasons',{
 intro:[B('There are four seasons: spring, summer, autumn and winter. Then round again!',big('🌷 ➡️ ☀️ ➡️ 🍂 ➡️ ❄️',44)),
  B(SDESC,big('🌷 ☀️ 🍂 ❄️')),
  B('Let me show you one. The clues are gloves and a cold, red nose. When do you need gloves? When it is cold.',big('🧤 🥶',80)),
  B('The coldest season is winter. So these are clues for winter.',big('❄️ winter',50))],
 walk:Q=>{const s=seAfter(Q);if(s)return[B('The seasons go round in a circle: spring, summer, autumn, winter, then spring again.',big('🌷 ➡️ ☀️ ➡️ 🍂 ➡️ ❄️ ➡️ 🌷',40)),B(`Find ${s} in the circle, then move one step on.`),fin(Q,'So the answer is',1)];
  return[B('Look at each clue. What is the weather like when you see these?',Q.html),B('Is it a time of new growth and baby animals? Hot sunny days? Falling leaves? Or cold and frost? Match the clues to a season.'),fin(Q,'So the answer is',1)]},
 cue:Q=>{const s=seAfter(Q);return s?`Say the seasons in order. Find ${s}, then move one step on.`:'What is the weather like when you see these clues? Which season is that?'},
 whyCue:'Think about the weather in each season: spring, summer, autumn, winter.',
 why:[mc('Why do we see lambs and blossom in spring?','It is getting warmer after winter',['It is the coldest season','The leaves are falling'],'After the cold winter, spring days get warmer and longer, so plants flower and lambs are born.'),
  mc('Why do we wear scarves in winter?','It is cold',['It is hot','It is sunny'],'Winter is the coldest season, so we wrap up warm.')]});

/* ---- Trees (Year 1) ---- */
const TW={'Which tree keeps its green leaves all winter?':['Evergreen trees keep their leaves all year. Deciduous trees are bare in winter.','Which picture is an evergreen tree?'],
 'In autumn, what happens to the leaves of an oak tree?':['An oak is deciduous. What do deciduous trees do in autumn?','Which picture shows that?'],
 'Which tree loses its leaves in autumn?':['Trees that lose their leaves in autumn are deciduous. Trees that keep them are evergreen.','Which picture is a deciduous tree, like an oak?'],
 'Which fruit do we pick from trees in Britain in late summer?':['Think about where each one grows: up on a tree, or low down near the ground?','Which one grows on trees here, not in a hot country?'],
 'Which one grows on a horse chestnut tree?':['A horse chestnut tree drops shiny brown seeds in autumn, called conkers.','Which picture looks like a conker?'],
 'Which one grows on a tree?':['Some foods grow high up on trees. Others grow under the ground or on low plants.','Which one would you pick from a branch?'],
 'What do many leaves look like in autumn?':['In autumn, leaves change colour before they fall.','Which picture shows a leaf that has changed colour?'],
 'Which tree is used as a Christmas tree?':['Christmas is in December, in winter. A Christmas tree is still green then.','Which kind of tree stays green in winter?'],
 'Which tree grows coconuts?':['Coconuts grow in hot places, often by the beach.','Which tree grows in hot places by the beach?'],
 'In spring, what appears on many trees?':['In spring, trees wake up after winter and start to grow again.','Which picture shows something new growing on a tree?'],
 'What is wood made from?':['Think about logs and planks. What were they cut from?','Which picture is that?'],
 'Which animal lives in trees and hides nuts?':['Think about where each animal lives.','Which one could climb a tree and bury nuts?']};
const twOf=Q=>TW[Q&&Q.say]||['Picture trees through the year.','Which picture fits?'];
fix('K:green:trees',{
 intro:[B('Trees change through the year: blossom in spring, green leaves in summer, and in autumn the leaves change colour and fall.',big('🌸 ➡️ 🌳 ➡️ 🍂')),
  B('Deciduous trees, like oak, drop their leaves in autumn and are bare in winter. Evergreen trees, like pine and holly, stay green all year.',big('🌳 ➡️ 🍂 &nbsp; 🌲')),
  B('Many fruits and nuts grow on trees, like apples, pears and conkers. Carrots and potatoes grow under the ground.'),
  B('Let me show you one. Which tree is bare in winter: an oak or a holly tree?'),
  B('An oak is deciduous: it drops its leaves in autumn. Holly is evergreen. So the oak is bare in winter.')],
 walk:Q=>{const w=twOf(Q);return[B(w[0]),B(w[1]),fin(Q)]},
 cue:Q=>twOf(Q)[0],
 whyCue:'Think about trees through the year: evergreen or deciduous?',
 why:[mc('What does evergreen mean?','It keeps its leaves all year',['It is always tall','It grows apples'],'Evergreen trees, like pines, stay green all year.'),
  mc('Why do leaves fall in autumn?','The tree is getting ready for winter',['The leaves are too heavy','Birds pull them off'],'Deciduous trees drop their leaves before the cold winter.')]});
})();
