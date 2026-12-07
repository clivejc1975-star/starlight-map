/* audit 7 Dec 2026: fixes for the units in packet science-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Greenhouse (weather, daylen, habitat, alive, chain, grow, micro) and Dr {KID}'s Clinic (body, senses, health, grow).
   Every unit: a lesson that teaches the facts AND the method for every kind of question in its bank, a worked example that is not the question she
   then taps, a last-beat TAP on a fresh question, a walk-through about THIS question that stops one step short (and names the usual mistake),
   a reveal with the answer and the reason, a short cue for the hint strip (never the answer), and understanding questions about this unit.
   Question data (reasons, ambiguous wrong options, wrong pictures) was corrected in lands/lab.js and lands/palace.js; each item's Q.why is its reason. */
(function(){const T=TEACH;
const strip=T.strip,A=T.A,mcs=T.mcs;
/* speech: no emoji read aloud */
const NOEMO=s=>strip(s).replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}➡→]/gu,' ').replace(/\s+([.,!?:;])/g,'$1').replace(/:\s*\./g,'.').replace(/\s+/g,' ').trim();
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:NOEMO(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const big=(h,fs=60)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const ansH=Q=>Q&&Array.isArray(Q.opts)&&Q.opts[Q.ans]!=null?`<div class="tv-row" style="font-size:56px">${Q.opts[Q.ans]}</div>`:'';
const tap=(text,html,opts,ans,no)=>({text,say:NOEMO(text),html,tap:{opts,ans,no:no||'Not that one. Have another look!'}});
const isPic=s=>!!s&&!/[a-z0-9]/i.test(s);
const norm=s=>strip(s).toLowerCase().replace(/[^a-z0-9\p{Extended_Pictographic}]/gu,'');
/* the reveal: the reason, then the answer unless the reason already names it (a picture answer is spoken as "this one") */
const fin=Q=>{const a=strip(A(Q)),w=strip(Q.why||'');const text=a&&norm(w).includes(norm(a))?w:`${w?w+' ':''}So the answer is: ${a||'this one'}.`;
 const o={};if(a&&isPic(a))o.say=NOEMO(text.split(a).join('this one'));return rv(text.trim(),ansH(Q),o)};
/* her own turn at the end of a lesson: a fresh question, shown and spoken, with its own options */
const finalTap=ex=>({text:'Your turn! '+ex.say,say:NOEMO('Your turn! '+ex.say),html:ex.html||'',tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Use the clue, like in the example.'}});
const sig=x=>x?(x.key||'')+'|'+x.say+'|'+A(x):'';
/* a fresh question: not an understanding question, with options, and not one already used */
const fresh=(key,ex,bad=()=>false)=>{const ok=e=>e&&!e.__why&&!e.mount&&Array.isArray(e.opts)&&e.ans>=0&&!bad(e);if(ok(ex))return ex;const g=T.genFor(key);
 for(let i=0;i<80;i++){let e=null;try{e=g&&g()}catch(x){}if(ok(e))return e}return null};
/* lesson tail: one worked example (all its beats, with its answer), then her own TAP on a different question */
const tail=(key,walk,ex,o={})=>{const out=[];const e=fresh(key,ex);const w=fresh(key,null,x=>!!e&&(sig(x)===sig(e)||(o.sameSay===false&&x.say===e.say)));
 if(w){out.push(b('Let\'s try one together.'));out.push(...walk(w).map(x=>Object.assign({},x,{reveal:false})))}
 if(e)out.push(finalTap(e));return out};
const whyWalk=Q=>[b('Think back to what we learned.'),rv(strip(Q.why||'')||'Now you know!')];
const W=f=>Q=>Q&&Q.__why?whyWalk(Q):f(Q);

/* =================== GREENHOUSE: weather (Year 1) =================== */
const WXC={sunny:'The sun is shining, and nothing is falling from the sky.',rainy:'Drops of water are falling from the cloud. Careful: there is a cloud in the picture, but something is falling from it.',
 snowy:'It is a snowflake: something white and frozen is falling.',windy:'The air is blowing hard, like a big puff.',stormy:'Look: there is a flash of lightning! Careful: rain falls in a storm too, but the lightning is the clue.',
 foggy:'Thick grey mist is hiding everything.',cloudy:'There is a cloud, but nothing is falling from it and there is no lightning.'};
const WRG={rainy:'Rain makes you wet. Pick the things that keep the rain off you and keep your feet dry.',snowy:'Snow is very cold. Pick the things that keep you warm.',
 'cold and frosty':'Frost means it is freezing. Pick the things that keep you warm.','hot and sunny':'Strong sun can burn your skin. Pick the things that protect your skin from the sun.',
 hot:'It is hot. Pick the clothes that help you stay cool.'};
const wxN=Q=>Q&&Q.key&&Q.key.startsWith('wx')?Q.key.slice(2):null, wrN=Q=>Q&&Q.key&&Q.key.startsWith('wr')?Q.key.slice(2):null;
const LOOK='Look at the picture. Is anything falling? Is there lightning, mist, sunshine or wind?';
const wxWalk=W(Q=>{const n=wxN(Q),w=wrN(Q);
 if(w)return[b(`It is ${w} today. Will you get wet, cold, hot, or burnt by the sun?`),b(WRG[w]||'Think: what would keep you safe and comfy in this weather?'),fin(Q)];
 return[b(LOOK,Q.html),b((WXC[n]||'Find the clue in the picture.')+' Which weather word fits?'),fin(Q)]});
T.fix('K:green:weather',{
 lesson:ex=>[b('Weather is what the sky is doing today: sunny, rainy, snowy, windy, cloudy, foggy or stormy.',big('☀️ 🌧️ ❄️ 🌬️ ☁️ 🌫️ ⛈️',44)),
  b('To name the weather, look for the clue. Drops falling mean rain. Flakes mean snow. A flash of lightning means a storm, even if it rains too. A cloud with nothing falling from it is just cloudy.',big('🌧️ ❄️ ⛈️ ☁️',50)),
  b('Then dress for the weather. Wet: keep dry. Cold: keep warm. Strong sun: protect your skin. Hot: wear cool, light clothes.',big('☂️ 🧤 🧴 🩳',50)),
  tap('What do you need on a rainy day?','',['☂️ an umbrella','🧴 sun cream'],0,'What keeps the rain off?'),
  ...tail('K:green:weather',wxWalk,ex)],
 walk:wxWalk,
 cue:Q=>Q&&Q.__why?'Think about what each kind of weather does to you.':wrN(Q)?(WRG[wrN(Q)]||'Wet: keep dry. Cold: keep warm. Sun: protect your skin.'):LOOK,
 why:mcs([['Why do you wear sun cream on a hot, sunny day?','To keep your skin safe from burning',['To keep warm','To keep dry'],'Strong sun can burn your skin. Sun cream protects it.'],
  ['A picture shows a cloud, rain and a flash of lightning. Why do we call it stormy, not just rainy?','The lightning shows it is a storm',['The cloud is grey','It is cold'],'Rain falls on lots of wet days. Lightning, with thunder, is what makes it a storm.'],
  ['Why do you wear wellies on a rainy day?','They keep your feet dry',['They keep you cool','They help you run fast'],'Wellies are made of rubber, which water cannot get through, so your feet stay dry in puddles.']])});

/* =================== GREENHOUSE: long days, short days (Year 1) =================== */
const DLC=[[/days longest/,'A long day means the sun comes up early and goes down late.','Think: in which season is it still light at bedtime? That season has the longest days.'],
 [/days shortest/,'A short day means the sun comes up late and goes down early.','Think: in which season is it dark before teatime? That season has the shortest days.'],
 [/dark when you get up/,'If it is still dark when you get up, the sun is coming up late.','Which season has short days, when the sun comes up late and goes down early?'],
 [/light at bedtime/,'If it is still light at bedtime, the sun is going down late.','Which season has long days, when the sun goes down late?'],
 [/sun go down earlier/,'The sun goes down early when the days are short.','Which of the two seasons has short, dark days?'],
 [/snow/,'Snow only falls when it is very cold.','Which season is the coldest?'],
 [/hottest/,'Think about when you play outside in shorts and need sun cream.','Which season has the strongest sun and the longest days?'],
 [/leaves fall/,'Think about when you kick through piles of crunchy, coloured leaves.','It is the season after summer, when the days get shorter.'],
 [/lambs/,'New life: baby animals are born and blossom opens on the trees.','It is the season after winter, when the days get longer.'],
 [/shortest day/,'The shortest day is in December, in the middle of winter.','After winter comes spring, then summer. Do summer days have more daylight or less?'],
 [/longest day/,'The longest day is in June, at the start of summer.','After summer comes autumn, then winter. Do winter days have more daylight or less?']];
const dlc=Q=>DLC.find(([re])=>re.test(Q&&Q.say||''))||[null,'Think about what the days are like in each season.','Is it light or dark, hot or cold? What do you see outside?'];
const dlWalk=W(Q=>{const c=dlc(Q);return[b(c[1]),b(c[2]),fin(Q)]});
T.fix('K:green:daylen',{
 lesson:ex=>[b('There are four seasons: spring, summer, autumn and winter. Then round again!',big('🌷 ☀️ 🍂 ❄️')),
  b('Summer is the warmest season. The days are long: the sun comes up early and goes down late, so it is light at bedtime.',big('☀️ 🕗')),
  b('Winter is the coldest season, sometimes with snow. The days are short: it can be dark when you get up, and dark by teatime.',big('❄️ 🌙')),
  b('In spring the days get longer, lambs are born and blossom opens. In autumn the days get shorter, and leaves change colour and fall.',big('🐑 🌸 &nbsp; 🍂')),
  b('The longest day is in June. After it, the days slowly get shorter. The shortest day is in December. After it, the days slowly get longer.',big('June ☀️ &nbsp; December 🌙',44)),
  tap('Which season comes after summer?','',['autumn','spring'],0,'Spring, summer, autumn, winter: what comes after summer?'),
  b('To answer: think what the days are like (long or short, light or dark), and what you see outside. Then pick the season.'),
  ...tail('K:green:daylen',dlWalk,ex)],
 walk:dlWalk,
 cue:Q=>Q&&Q.__why?'Think: long days or short days? When does the sun go down?':dlc(Q)[1],
 why:mcs([['Why is it dark by teatime in winter?','The sun goes down early in winter',['The sun is broken','The clouds are bigger'],'In winter the days are short: the sun comes up late and goes down early.'],
  ['Why can you play outside after tea in summer?','The sun goes down late in summer',['It never gets dark in summer','The moon is brighter in summer'],'Summer days are long. The sun goes down late, so it stays light in the evening.'],
  ['After the shortest day in December, what happens to the days?','They slowly get longer',['They slowly get shorter','They stay the same'],'After the shortest day, each day has a little more daylight, all the way to summer.']])});

/* =================== GREENHOUSE: habitats (Year 2) =================== */
const HABH={pond:'A pond is a small pool of fresh water, in a garden or a park. Which animal swims or paddles in fresh water here in Britain?',
 woodland:'Woodland has lots of trees, bushes and fallen leaves. Which animal nests, climbs or hides there?',ocean:'The ocean is deep, salty water. Which animal can swim in the sea all its life?',
 desert:'A desert is hot, sandy and very dry. Which animal can live with very little water?',icy:'Antarctica is freezing, with ice and an icy sea. Which animal could keep warm on the ice and swim in the freezing sea?',
 rainforest:'A rainforest is hot and wet, and full of tall trees. Which animal climbs, flies or hides among the trees?'};
const habN=Q=>(/lives in the (.+)\?/.exec(Q&&Q.say||'')||[])[1]||'';
const habK=h=>Object.keys(HABH).find(x=>h.includes(x));
const habWalk=W(Q=>{const h=habN(Q),k=habK(h);const pen=k==='pond'&&(Q.opts||[]).some(x=>strip(x).includes('🐧'));
 return[b(`Picture the ${h||'place'}. What is it like there: wet or dry, hot or cold?`,Q.html),b((HABH[k]||'Which animal\'s body suits it?')+(pen?' Careful: a penguin swims too, but it lives in the icy sea far away, not in a pond.':'')),fin(Q)]});
T.fix('K:green:habitat',{
 lesson:ex=>[b('A habitat is the place where an animal lives. It gives the animal the food, water and shelter it needs.'),
  b('Animals are suited to their habitat. A fish has fins and gills, so it can live in water. A camel can go for days without a drink, so it can live in the dry desert.',big('🐟 🌊 &nbsp; 🐪 🏜️')),
  b('To find who lives there: picture the place. Is it wet or dry, hot or cold? Then pick the animal whose body suits it.'),
  tap('Which animal is suited to a snowy, icy place?','',['🐻‍❄️','🐪'],0,'Which one has thick fur to keep warm?'),
  ...tail('K:green:habitat',habWalk,ex,{sameSay:false})],
 walk:habWalk,
 cue:Q=>Q&&Q.__why?'Think about what the place is like, and what the animal needs.':(HABH[habK(habN(Q))]||'Is it wet or dry, hot or cold? Which animal\'s body suits it?'),
 why:mcs([['What is a habitat?','The place where an animal lives',['What an animal eats','A baby animal'],'A habitat gives an animal the food, water and shelter it needs.'],
  ['Why can emperor penguins live on the ice of Antarctica?','Thick fat and feathers keep them warm',['They like hot sand','They cannot swim'],'Emperor penguins have a thick layer of fat and tightly packed feathers, so the cold suits them.'],
  ['Why could a fish not live in a desert?','It needs water to breathe and swim',['It is too big','It would get too cold'],'A fish breathes through its gills in water. A desert is dry, so it is not a habitat for a fish.']])});

/* =================== GREENHOUSE: alive, once alive, never alive (Year 2) =================== */
const alK=Q=>/never/.test(Q&&Q.say||'')?'never':/once/.test(Q&&Q.say||'')?'dead':'alive';
const ALC={alive:['Living things grow, need food and water, and have young. Plants are living too: they make their own food from sunlight.','Look at each picture. Which one is a plant or an animal that is growing right now? Careful: a fallen leaf came from a tree, but it is not growing any more.'],
 dead:['Once alive means it was part of a plant or an animal, but it has stopped growing.','Ask about each one: did it come from a plant or an animal? Is it still growing?'],
 never:['Never alive means it never grew, and it did not come from a plant or an animal.','Ask about each one: did it ever grow? Careful: wood and leaves came from trees, so they were once alive.']};
const alWalk=W(Q=>{const c=ALC[alK(Q)];return[b(c[0]),b(c[1]),fin(Q)]});
T.fix('K:green:alive',{
 lesson:ex=>[b('Living things grow, need food and water, and have young. Animals eat food. Plants make their own food from sunlight.',big('🐞 &nbsp; 🌻')),
  b('Some things were alive once, like a fallen leaf or a bone. They came from a living thing, but they do not grow now.',big('🍂 &nbsp; 🦴')),
  b('Some things were never alive, like a rock or a metal key. They never grew.',big('🪨 &nbsp; 🔑')),
  tap('Is a tree alive?','',['yes','no'],0,'Does a tree grow, and make seeds?'),
  b('To sort a thing, ask: is it growing now? Did it come from a plant or an animal? Did it ever grow?'),
  ...tail('K:green:alive',alWalk,ex)],
 walk:alWalk,
 cue:Q=>Q&&Q.__why?'Ask: does it grow? Did it come from a plant or an animal?':ALC[alK(Q)][0],
 why:mcs([['Why was a wooden log once alive?','It came from a tree',['It is brown','It is heavy'],'Wood comes from trees, which are living things.'],
  ['Why was a rock never alive?','It has never grown or needed food',['It is grey','It is hard to lift'],'A rock has never grown, needed food or had young, and it did not come from a living thing.'],
  ['A sunflower does not walk or eat. Why is it still alive?','It grows, makes its own food and makes seeds',['It is yellow','It is tall'],'Plants are living things. They grow, make their own food from sunlight and make seeds.']])});

/* =================== GREENHOUSE: food chains (Year 2) =================== */
const chOf=Q=>{const d=document.createElement('div');d.innerHTML=Q.html||'';return[...d.querySelectorAll('.lb-chain span')].map(s=>s.classList.contains('q')?'?':s.textContent.trim())};
const CHCARE=' Careful: the missing one must be an animal. Plants and rocks do not eat.';
const the=x=>String(x||'').replace(/^an? /,'the ');
const chWalk=W(Q=>{const i=Q.ci!=null?Q.ci:chOf(Q).indexOf('?');const n=Q.cn||[];const be=the(n[i-1])||'the one before',af=n[i+1];const a=strip(A(Q));
 const last=n[i]?`So the missing one is ${the(n[i])}: ${a}.`:`So the answer is: ${a}.`;const text=`${strip(Q.why).replace(/\s*So the .+ is missing\.$/,'')} ${last}`.trim();
 return[b('Start at the plant. Follow each arrow: it means "is eaten by".',Q.html),
  b((af?`What eats ${be}, and is eaten by ${af}?`:`What eats ${be}?`)+CHCARE),rv(text,ansH(Q),{say:NOEMO(text.split(a).join(''))})]});
T.fix('K:green:chain',{
 lesson:ex=>[b('A food chain shows who eats what. It always starts with a plant, because plants make their own food from sunlight.',big('🌱 ☀️')),
  b('The arrow means "is eaten by". In a pond, pondweed is eaten by a tadpole, and a tadpole is eaten by a fish.',big('pondweed → tadpole → fish',40)),
  b('To find a missing animal, look at both sides of the gap. What eats the one before, and is eaten by the one after?'),
  tap('What does every food chain start with?','',['🌿 a plant','🦊 a fox'],0,'Who is at the start?'),
  ...tail('K:green:chain',chWalk,ex)],
 walk:chWalk,
 cue:Q=>{if(Q&&Q.__why)return 'Follow the arrows: each one means "is eaten by".';const i=Q&&Q.ci,n=Q&&Q.cn;if(!n||i==null)return 'Follow the arrows. What eats the one before the gap?';
  return n[i+1]?`What eats ${the(n[i-1])}, and is eaten by ${n[i+1]}?`:`What eats ${the(n[i-1])}?`},
 why:mcs([['In a food chain, what does the arrow mean?','is eaten by',['is friends with','lives next to'],'Each arrow points to the animal that eats the one before it.'],
  ['Why do food chains start with a plant?','Plants make their own food from sunlight',['Plants are the biggest','Plants can run away'],'Plants use sunlight to make their food, then animals eat the plants.'],
  ['In pondweed → tadpole → fish, what does the fish eat?','the tadpole',['the pondweed','another fish'],'The arrow from the tadpole points to the fish: the tadpole is eaten by the fish.']])});

/* =================== GREENHOUSE: seeds and bulbs (Year 2) =================== */
const GRC={'What grows from a bulb?':['A bulb is like a little onion that you plant in the soil.','Which of these is a flower that comes up from a bulb in spring? Trees grow from seeds, and a mushroom is not a plant.'],
 'What grows from an acorn?':['An acorn is a seed. It falls from a big tree.','A seed grows into the same kind of plant it came from. Which tree drops acorns?'],
 'What grows from a conker?':['A conker is a shiny brown seed. It falls from a big tree in autumn.','A seed grows into the same kind of plant it came from. Which tree drops conkers?'],
 'What does a seed need to start growing?':['Many seeds start to grow in spring, when the soil is damp and warm.','Would a seed grow in a freezer? In a bag of sugar? Think about what spring soil is like.'],
 'What does a plant need to stay healthy?':['Think about what a gardener gives a plant, and where they put it.','A plant in a dark cupboard goes pale. A plant with no water droops. A plant in the frost dies.'],
 'A plant is kept in a dark cupboard. What happens?':['Plants need light to make their food.','What would happen to a plant with no light for a long time?'],
 'A plant is not watered for weeks. What happens?':['Plants need water. They take it up through their roots.','What would happen to a plant with no water for weeks?'],
 'You grow a bean plant. Which comes first?':['Think about what you put in the soil when you start.','The bean plant has to start from something small that you plant. It comes before the seedling.'],
 'What is a seedling?':['The word seedling has "seed" in it.','It is what grows from a seed first, before it is big. Is it old or young?'],
 'Which of these grows from a bulb?':['A bulb is like a little onion that you plant in the autumn.','Which one is a flower? Oak trees grow from acorns, and strawberries from seeds.'],
 'Where does a bean plant grow from?':['Think about what you plant to grow beans.','Bulbs grow flowers like tulips, and conkers grow into horse chestnut trees.'],
 'A seed has just started to grow. What comes out of it first?':['A new plant must drink water from the soil, and reach up to the light.','Which would help it drink and reach up? Flowers and fruit only come on a grown plant.']};
const grc=Q=>GRC[Q&&Q.say]||['Think about how a plant starts: from a seed or a bulb, then a seedling, then a grown plant.','What does it need to grow?'];
const grWalk=W(Q=>{const c=grc(Q);return[b(c[0]),b(c[1]),fin(Q)]});
T.fix('K:green:grow',{
 lesson:ex=>[b('Plants grow from seeds and bulbs. An acorn, a conker and a bean are all seeds. A bulb looks like a small onion.',big('🌰 🫘 🧅')),
  b('A seed starts to grow when it is damp and warm. A tiny root grows down and a shoot grows up: now it is a seedling.',big('🫘 ➡️ 🌱')),
  b('The seedling grows into a grown plant, often with flowers. Now it needs light, water and warmth to stay healthy.',big('🌱 ➡️ 🌻')),
  b('A seed or bulb grows into the same kind of plant it came from. A sunflower seed grows into a sunflower.'),
  tap('Which do you plant to grow a sunflower?','',['a sunflower seed','an acorn'],0,'A seed grows into the plant it came from.'),
  ...tail('K:green:grow',grWalk,ex)],
 walk:grWalk,
 cue:Q=>Q&&Q.__why?'Think about how a plant grows: seed or bulb, seedling, grown plant.':grc(Q)[0],
 why:mcs([['Why does a plant in a dark cupboard go pale?','It needs light to make its food',['It is too warm','It has too much water'],'Plants make their food using light. Without light, they go pale and weak.'],
  ['Why does an acorn grow into an oak tree, not a sunflower?','An acorn is the seed of an oak tree',['Acorns are brown','Oak trees are bigger'],'A seed grows into the same kind of plant it came from.'],
  ['Why do we water seeds after planting them?','Seeds need water to start growing',['To wash them','To keep them cold'],'A seed starts to grow when it is damp and warm.']])});

/* =================== GREENHOUSE: tiny homes (microhabitats) (Year 2) =================== */
const MCC={woodlice:'Woodlice dry out in the sun, and they eat rotting wood. Where is it damp, dark and full of old wood?',
 'an earthworm':'An earthworm has no legs. It burrows, and eats bits of dead leaves. Where can it dig?','a snail':'A snail must not dry out in the sun. Where is it shady and damp?',
 'a garden spider':'A garden spider catches flies in a web, and a web needs twigs to hang from. Where are there lots of twigs?',
 'a bee':'Nectar is a sweet juice made by plants. Which part of a plant is brightly coloured and smells sweet?','a ladybird':'A ladybird eats tiny greenfly. Where do greenfly live?',
 frogspawn:'Frogspawn is frogs\' eggs. Tadpoles hatch from it, and tadpoles need to swim. Where is there water?','a centipede':'A centipede likes damp, dark places and hunts at night. Where could it hide in the day?',
 'a caterpillar':'A caterpillar munches leaves all day. Where is there a big leaf to eat?','a slug':'A slug has no shell, so the sun would dry it out. Where is it cool, damp and dark?',
 ants:'Ants live together in a big group and dig tunnels. Where could they build their home?','a butterfly':'A butterfly drinks nectar, a sweet juice. Which part of a plant makes nectar?'};
const mcN=Q=>Q&&Q.key&&Q.key.startsWith('mh')?Q.key.slice(2):null;
const MWHY='Woodlice and slugs have soft bodies. What would the hot sun do to them?';
const mcWalk=W(Q=>{if(Q.key==='mwhy')return[b(MWHY,Q.html),b('So which place keeps them safe? Think about how it feels under a log or a stone.'),fin(Q)];
 const n=mcN(Q);const pl=/^(woodlice|ants)$/.test(n||'');
 return[b(n==='frogspawn'?'Think about frogspawn. What will hatch from it, and what will they need?':`Think about ${n||'this minibeast'}. What does ${pl?'they':'it'} eat, and how ${pl?'do they':'does it'} stay safe?`,Q.html),b(MCC[n]||'Where would it find food and stay safe?'),fin(Q)]});
T.fix('K:green:micro',{
 lesson:ex=>[b('Minibeasts live in tiny homes called microhabitats: under a log or a stone, in the soil, in a hedge, on a leaf, in a pond.',big('🪵 🪨 🌿 🌸')),
  b('To find a minibeast\'s home, ask two questions. What does it eat? And what keeps it safe?'),
  b('Soft bodies dry out in the sun, so woodlice, slugs and worms hide where it is damp and dark. Bees and butterflies drink nectar from flowers. Hunters live near their food: ladybirds near greenfly, spiders where flies are.'),
  tap('A water boatman is a minibeast that swims. Where does it live?','',['in a pond','under a log'],0,'It swims. Where is there water?'),
  ...tail('K:green:micro',mcWalk,ex)],
 walk:mcWalk,
 cue:Q=>Q&&Q.__why?'Ask: what does it eat, and what keeps it safe?':Q&&Q.key==='mwhy'?MWHY:(MCC[mcN(Q)]||'Ask: what does it eat, and what keeps it safe?'),
 why:mcs([['What is a microhabitat?','A tiny home, like under a log',['A huge forest','A kind of minibeast'],'A microhabitat is a very small place where minibeasts live.'],
  ['Why do slugs hide under plant pots in the day?','The sun would dry out their soft bodies',['They are scared of flowers','They like the colour of pots'],'A slug has no shell. A damp, dark place stops its body drying out.'],
  ['Why would you find a ladybird on a leaf covered in greenfly?','Ladybirds eat greenfly',['Ladybirds eat leaves','Ladybirds are green'],'A ladybird lives where its food is: it eats the tiny greenfly on leaves.']])});

/* =================== CLINIC: body parts (Year 1) =================== */
const WHERE={head:'at the very top of the body',eyes:'on the face, for seeing',ears:'on each side of the head',nose:'in the middle of the face',mouth:'under the nose',neck:'between the head and the body',
 shoulders:'at the top of the arms',tummy:'in the middle of the body, at the front',arms:'on each side of the body',elbow:'in the middle of the arm, where it bends',hands:'at the end of the arms',
 knees:'in the middle of the legs, where they bend',legs:'under the body',feet:'at the very bottom, at the end of the legs'};
const BMIS={elbow:'Careful: the elbow is not the hand. It is halfway along the arm.',knees:'Careful: the knees are not the feet. They are halfway down the legs.',
 neck:'Careful: the neck is below the head, not on top of it.',shoulders:'Careful: the shoulders are at the top of the arms, not at the hands.',hands:'Careful: do not tap the feet. Hands are on the arms, and feet are on the legs.',feet:'Careful: do not tap the hands. Feet are on the legs, and hands are on the arms.'};
const BGRP={top:['head','eyes','ears','nose','mouth','neck'],mid:['shoulders','tummy','arms','elbow','hands'],low:['knees','legs','feet']};
const many=p=>/s$/.test(p)||p==='feet';
const bodyP=Q=>(/Tap the (.+?)\./.exec(Q&&Q.say||'')||[])[1]||'';
const bodyWalk=W(Q=>{const p=bodyP(Q);const m=many(p);
 return[b(`Where ${m?'are':'is'} your own ${p}? Point to ${m?'them':'it'} on you first!`),b(`Clue: the ${p} ${m?'are':'is'} ${WHERE[p]||'somewhere on the body'}. Find that place on your patient.${BMIS[p]?' '+BMIS[p]:''}`),
  rv(`Here ${m?'they are':'it is'}. The ${p} ${m?'are':'is'} ${WHERE[p]||'here'}. Tap the ${p}!`)]});/* hlog p10: Q.why now says where the part is, so the walk no longer repeats it */
const pk=a=>a[Math.floor(Math.random()*a.length)];
T.fix('K:clinic:body',{
 lesson:ex=>{const out=[b('Doctors need to know the parts of the body.',big('🩺')),b('Point to them on you! Head, shoulders, knees and toes.',big('🙆 🦵 🦶')),
   b('Your arms bend at the elbows, and your legs bend at the knees.',big('💪 🦵')),
   tap('Where are your knees?','',['where your legs bend','on your face'],0,'Bend your leg. Where does it bend?'),
   b('To find a part on your patient: find it on yourself first, then find the same place on your patient.')];
  const p0=bodyP(ex);if(p0){out.push(b('Let\'s try one together.'),...bodyWalk(ex).map(x=>Object.assign({},x,{reveal:false})))}
  const parts=Object.keys(WHERE).filter(p=>p!==p0);const p=pk(parts);const g=Object.keys(BGRP).find(k=>BGRP[k].includes(p));const other=pk(Object.keys(BGRP).filter(k=>k!==g).flatMap(k=>BGRP[k]));
  const opts=[WHERE[p],WHERE[other]].sort(()=>Math.random()-.5);
  out.push(tap(`Your turn! Where ${many(p)?'are':'is'} the ${p}?`,'',opts,opts.indexOf(WHERE[p]),'Not that one. Point to it on yourself first.'));return out},
 walk:bodyWalk,
 cue:Q=>{if(Q&&Q.__why)return 'Point to it on yourself first.';const p=bodyP(Q);return p?`Point to your own ${p} first. Then find the same place on your patient.`:'Point to it on yourself first.'},
 why:mcs([['Your patient\'s elbow hurts. Which part of the body is the elbow on?','the arm',['the leg','the head'],'The elbow is in the middle of your arm, where it bends.'],
  ['Why does a doctor ask "Where does it hurt?"','To know which part of the body to check',['To learn your name','To count your toes'],'Knowing which part of the body hurts tells the doctor where to look.'],
  ['Which part of your body joins your head to the rest of you?','your neck',['your knee','your elbow'],'Your neck is between your head and your body.']])});

/* =================== CLINIC: senses (Year 1) =================== */
const SNC={'👀':'That is something you look at. Which part of your body looks?','👂':'That is a sound. Which part of your body takes in sounds?','👃':'That is a smell that floats in the air. Which part of your body sniffs?',
 '👅':'That is about how food tastes. Which part of your body tastes food inside your mouth? Careful: you smell food with your nose, but you taste it in your mouth.','✋':'That is about how something feels when you touch it. Which part of your body touches things?'};
const SNV={see:'Seeing is looking.',hear:'Hearing is listening to sounds.',smell:'Smelling is sniffing smells in the air.',taste:'Tasting happens in your mouth when you eat.',touch:'Touching is feeling things with your body, like with your fingers.'};
const snWhat=Q=>(/helps you (.+)\?/.exec(Q&&Q.say||'')||[])[1]||'',snVerb=Q=>(/use to (\w+)\?/.exec(Q&&Q.say||'')||[])[1]||'';
const snWalk=W(Q=>{const w=snWhat(Q),v=snVerb(Q),a=strip(A(Q));
 if(w)return[b(`Which part of your body would you use to ${w}?`,Q.html),b(SNC[a]||'Is it something you look at, listen to, sniff, taste or feel?'),fin(Q)];
 return[b(`Point to your eyes, your ears, your nose, your tongue and your hands. Which one do you ${v||'use'} with?`),b((SNV[v]||'')+' Which body part does that?'),fin(Q)]});
T.fix('K:clinic:senses',{
 lesson:ex=>[b('We have five senses: sight, hearing, smell, taste and touch.',big('👀 👂 👃 👅 ✋')),
  b('Each sense has its own body part. Eyes see. Ears hear. Your nose smells. Your tongue tastes. Your skin and hands touch.'),
  b('To answer, ask: is it something I look at, listen to, sniff, taste or feel? Then pick the body part for that sense.'),
  tap('A dog barks. Is that something you see or hear?','',['hear','see'],0,'Barking is a sound.'),
  ...tail('K:clinic:senses',snWalk,ex)],
 walk:snWalk,
 cue:Q=>Q&&Q.__why?'Ask: do I look at it, listen to it, sniff it, taste it or feel it?':snWhat(Q)?'Ask: is it something you look at, listen to, sniff, taste or feel?':(SNV[snVerb(Q)]||'Which body part does that job?'),
 why:mcs([['Which sense do you use to enjoy music?','hearing',['taste','smell'],'Music is sound, and you hear sounds with your ears.'],['How many senses do we have?','5',['2','10'],'Sight, hearing, smell, taste and touch: five senses.'],
  ['Why do you sniff a flower?','To smell it with your nose',['To hear it','To see its colour'],'Sniffing pulls the smell into your nose, so you can smell the flower.']])});

/* =================== CLINIC: healthy me (Year 2) =================== */
const HLC={'Which snack is the healthiest?':['A healthy snack gives your body goodness, not lots of sugar.','Which one grows on a tree or a plant, with no sugar added?'],
 'When should you always wash your hands?':['Germs can make you poorly, and they get onto your hands.','When do your hands pick up the most germs?'],
 'What keeps your teeth healthy?':['Sugar and germs make holes in your teeth.','Which one cleans your teeth, instead of putting sugar on them?'],
 'What happens to your heart when you run fast?':['Put your hand on your chest after you run. What do you feel?','Running makes your body work hard. Does your heart speed up or slow down?'],
 'Which drink is best when you are thirsty?':['Lots of drinks have sugar in them, and sugar harms your teeth.','Which drink has no sugar at all?'],
 'Which of these helps your body grow strong?':['Vegetables and fruit help your body grow. Sweets, chips and cakes are only for now and then.','Which one is a vegetable?'],
 'What does a doctor use to listen to your heartbeat?':['To hear your heart, the doctor needs a tool that carries the sound to their ears.','Which tool has ear pieces and a round end to put on your chest?'],
 'What helps your body rest and grow at night?':['Screens, games and chocolate keep you awake.','What does your body need to do at night, so it can rest and grow?'],
 'What should you put on your skin on a hot, sunny day?':['Strong sun can burn your skin.','Which one protects your skin from the sun? Gloves and scarves are for cold days.'],
 'What does a doctor use to check your temperature?':['Your temperature is how hot your body is.','Which tool measures how hot something is?']};
const hlc=Q=>HLC[Q&&Q.say]||['Ask: does this keep my body clean, strong and well?','Which one is the healthy choice?'];
const hlWalk=W(Q=>{const c=hlc(Q);return[b(c[0]),b(c[1]),fin(Q)]});
T.fix('K:clinic:health',{
 lesson:ex=>[b('Healthy habits keep our bodies strong: good food, water, sleep, exercise and keeping clean.',big('🍎 💧 🛏️ 🏃 🧼')),
  b('Eat fruit and vegetables, and drink water. Sweets and fizzy drinks are only for now and then. Brush your teeth twice a day.',big('🥦 💧 🪥')),
  b('Exercise makes your heart beat faster, and that makes it strong. Sleep lets your body rest and grow.',big('🏃 💓 🛏️')),
  b('Wash your hands after the toilet and before you eat, to wash germs away. Wear sun cream on hot, sunny days.',big('🧼 🧴')),
  b('Doctors have tools. A stethoscope lets them listen to your heart. A thermometer checks your temperature: how hot your body is.',big('🩺 🌡️')),
  tap('Which helps keep your hands clean?','',['🧼 soap','🍭 a lolly'],0,'What do you wash with?'),
  b('To answer, ask: does this keep my body clean, strong and well?'),
  ...tail('K:clinic:health',hlWalk,ex,{sameSay:false})],
 walk:hlWalk,
 cue:Q=>Q&&Q.__why?'Ask: does this keep my body clean, strong and well?':hlc(Q)[0],
 why:mcs([['Why do we wash our hands before eating?','To wash away germs',['To make them smell nice','To warm them up'],'Washing gets rid of germs that could make us poorly.'],['Why is water the best drink?','It has no sugar and keeps your body working well',['It is sweet','It is fizzy'],'Water has no sugar and helps every part of your body.'],
  ['Why does your heart beat faster when you run?','Your muscles need blood to reach them faster',['Your heart is scared','Running makes your heart smaller'],'When you run, your muscles work hard and need blood to bring them oxygen and food faster, so your heart pumps faster.']])});

/* =================== CLINIC: growing up (Year 2) =================== */
const LIFE=[['👶','baby'],['🧒','child'],['🧑','grown-up'],['🧓','old person']];
const lifeRow=(n,q)=>`<div class="tv-row" style="gap:14px;align-items:flex-end">${LIFE.slice(0,n).map(x=>`<span style="display:inline-flex;flex-direction:column;align-items:center;font-size:56px">${x[0]}<small style="font-size:18px">${x[1]}</small></span>`).join('<span style="font-size:36px">➡️</span>')}${q?'<span style="font-size:36px">➡️</span><span style="font-size:56px">❓</span>':''}</div>`;
const GNC={'What do all people need to stay alive?':['You breathe all the time, and you eat and drink every day. Your body cannot go without them.','Which answer has the things every animal needs?'],
 'Humans are animals. A kitten grows into a cat. What does a human baby grow into?':['Animals have young that grow into adults like their parents.','A kitten grows up like its mother, a cat. Who are a human baby\'s parents?'],
 'A baby cannot look after itself. What does it need from a grown-up?':['A baby cannot feed itself, walk, or keep itself warm.','What would a baby need a grown-up to do for it?'],
 'What helps a child grow up healthy?':['Think about the healthy habits from the clinic.','Which answer helps your body grow and stay strong?']};
const grStage=Q=>(/What does an? (.+?) grow into next/.exec(Q&&Q.say||'')||[])[1]||'';
const cgWalk=W(Q=>{if(Q.mount)return[b('Who is the youngest? Find the baby first.'),b('Then find the next oldest each time: one step older, then one more, until you reach the oldest.',big('👶 ➡️ ❓')),rv(strip(Q.why),lifeRow(4))];
 const f=grStage(Q);if(f){const i=LIFE.findIndex(x=>x[1]===f);return[b('People grow in order, one step at a time.',lifeRow(i+1,true)),b(`Find the ${f}. What is the very next step? Careful: pick the next step, not the end of the line.`),fin(Q)]}
 const c=GNC[Q.say]||['Think about what people need to grow up.','Which answer fits?'];return[b(c[0]),b(c[1]),fin(Q)]});
T.fix('K:clinic:grow',{
 lesson:ex=>{const out=[b('People grow and change. A baby grows into a child, then a grown-up, then an old person.',lifeRow(4)),
   b('Humans are animals. All animals have young that grow into adults like their parents: a kitten grows into a cat, and a chick grows into a hen.',big('🐱 🐔')),
   b('To stay alive, people and animals need food, water and air. Babies also need grown-ups to feed them and keep them safe. Children need good food, exercise and sleep to grow up healthy.'),
   tap('Who is the youngest?','',['👶 baby','🧓 old person'],0,'Who is the littlest?')];
  const e=fresh('K:clinic:grow',ex,x=>!grStage(x));const w=fresh('K:clinic:grow',null,x=>!grStage(x)||(!!e&&x.say===e.say));
  if(w)out.push(b('Let\'s try one together.'),...cgWalk(w).map(x=>Object.assign({},x,{reveal:false})));if(e)out.push(finalTap(e));return out},
 walk:cgWalk,
 cue:Q=>Q&&Q.__why?'Think about how people grow, and what they need.':Q&&Q.mount?'Find the baby first, then the next oldest each time.':grStage(Q)?`Find the ${grStage(Q)} in the line. What is the very next step?`:(GNC[Q&&Q.say]||['Think about what people need to grow up.'])[0],
 why:mcs([['Why can a baby not look after itself?','It is too small and has not learned how yet',['It is too busy','It does not want to'],'Babies cannot walk, talk or feed themselves yet, so grown-ups look after them.'],
  ['A puppy grows into a dog. Why does a human baby grow into a grown-up, not a dog?','Young animals grow into adults like their parents',['Babies choose what to grow into','Babies grow into whatever they eat'],'Animals have young of the same kind. Human babies grow into human adults.'],
  ['Why do children need lots of sleep?','Their bodies rest and grow while they sleep',['So they miss their dinner','To make them smaller'],'While you sleep, your body rests and grows.']])});
})();
