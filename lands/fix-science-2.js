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
const fin=Q=>{const a=strip(A(Q)),w=strip(Q.why||'');const text=a&&norm(w).includes(norm(a))?w:`${w?w+' ':''}So it is: ${a||'this one'}.`;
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
const WXC={sunny:'The sun is out. No rain. No snow.',rainy:'Drops of water fall from the cloud.',
 snowy:'It is a snowflake: something white and frozen is falling.',windy:'The air is blowing hard, like a big puff.',stormy:'Look! A flash of lightning!',
 foggy:'Thick grey mist is hiding everything.',cloudy:'There is a cloud. But no rain falls.'};
const WRG={rainy:'Rain makes you wet. What keeps you dry?',snowy:'Snow is very cold. Pick the things that keep you warm.',
 'cold and frosty':'Frost means it is freezing. Pick the things that keep you warm.','hot and sunny':'Strong sun can burn your skin. Pick the things that protect your skin from the sun.',
 hot:'It is hot. Pick the clothes that help you stay cool.'};
const wxN=Q=>Q&&Q.key&&Q.key.startsWith('wx')?Q.key.slice(2):null, wrN=Q=>Q&&Q.key&&Q.key.startsWith('wr')?Q.key.slice(2):null;
const LOOK='Look at the picture. Is anything falling? Is there lightning, mist, sunshine or wind?';
const wxWalk=W(Q=>{const n=wxN(Q),w=wrN(Q);
 if(w)return[b(`It is ${w} today. Will you get wet, cold, hot, or burnt by the sun?`),b(WRG[w]||'Think: what would keep you safe and comfy in this weather?'),fin(Q)];
 return[b(LOOK,Q.html),b((WXC[n]||'Find the clue in the picture.')+' Which weather word fits?'),fin(Q)]});
T.fix('K:green:weather',{
 lesson:ex=>[b('Weather is what the sky is doing today: sunny, rainy, snowy, windy, cloudy, foggy or stormy.',big('☀️ 🌧️ ❄️ 🌬️ ☁️ 🌫️ ⛈️',44)),
  b('Drops mean rain. Flakes mean snow. A flash means a storm. Just a cloud? It is cloudy.',big('🌧️ ❄️ ⛈️ ☁️',50)),
  b('Wet: keep dry. Cold: keep warm. Hot: wear light clothes and sun cream.',big('☂️ 🧤 🧴 🩳',50)),
  tap('What do you need on a rainy day?','',['☂️ an umbrella','🧴 sun cream'],0,'What keeps the rain off?'),
  ...tail('K:green:weather',wxWalk,ex)],
 walk:wxWalk,
 cue:Q=>Q&&Q.__why?'Think about what each kind of weather does to you.':wrN(Q)?(WRG[wrN(Q)]||'Wet: keep dry. Cold: keep warm. Sun: protect your skin.'):LOOK,
 why:mcs([['What does sun cream do?','It stops sunburn',['It keeps me warm','It keeps me dry'],'Hot sun can burn your skin. Sun cream stops it.'],
  ['I see rain and a flash of lightning. What is it?','a storm',['just rain','snow'],'Lightning means a storm.'],
  ['What do wellies do?','Keep my feet dry',['Keep me cool','Help me run fast'],'Wellies are rubber. Water cannot get in.']])});

/* =================== GREENHOUSE: long days, short days (Year 1) =================== */
const DLC=[[/days longest/,'A long day: the sun is up early. It goes down late.','Think: in which season is it still light at bedtime? That season has the longest days.'],
 [/days shortest/,'A short day: the sun is up late. It goes down early.','Think: in which season is it dark before teatime? That season has the shortest days.'],
 [/dark when you get up/,'It is dark when you get up. So the sun is up late.','Which season has short days?'],
 [/light at bedtime/,'It is light at bedtime. So the sun goes down late.','Which season has long days?'],
 [/sun go down earlier/,'The sun goes down early when the days are short.','Which of the two seasons has short, dark days?'],
 [/snow/,'Snow only falls when it is very cold.','Which season is the coldest?'],
 [/hottest/,'When do you wear shorts and sun cream?','Which season has the strongest sun and the longest days?'],
 [/leaves fall/,'When do you kick piles of leaves?','It comes after summer. The days get shorter.'],
 [/lambs/,'New life: baby animals are born and blossom opens on the trees.','It comes after winter. The days get longer.'],
 [/shortest day/,'The shortest day is in December. That is in winter.','After winter comes spring, then summer. Do summer days have more daylight or less?'],
 [/longest day/,'The longest day is in June. That is in summer.','After summer comes autumn, then winter. Do winter days have more daylight or less?']];
const dlc=Q=>DLC.find(([re])=>re.test(Q&&Q.say||''))||[null,'Think about what the days are like in each season.','Is it light or dark, hot or cold? What do you see outside?'];
const dlWalk=W(Q=>{const c=dlc(Q);return[b(c[1]),b(c[2]),fin(Q)]});
T.fix('K:green:daylen',{
 lesson:ex=>[b('There are four seasons: spring, summer, autumn and winter. Then round again!',big('🌷 ☀️ 🍂 ❄️')),
  b('Summer is warm. The days are long. It is light at bedtime.',big('☀️ 🕗')),
  b('Winter is cold. The days are short. It is dark by teatime.',big('❄️ 🌙')),
  b('In spring the days get longer. Lambs are born. In autumn the days get shorter. Leaves fall.',big('🐑 🌸 &nbsp; 🍂')),
  b('The longest day is in June. Then the days get shorter. The shortest day is in December.',big('June ☀️ &nbsp; December 🌙',44)),
  tap('Which season comes after summer?','',['autumn','spring'],0,'Spring, summer, autumn, winter: what comes after summer?'),
  b('Are the days long or short? What do you see outside? Then pick the season.'),
  ...tail('K:green:daylen',dlWalk,ex)],
 walk:dlWalk,
 cue:Q=>Q&&Q.__why?'Think: long days or short days? When does the sun go down?':dlc(Q)[1],
 why:mcs([['When is it dark by teatime?','winter',['summer','never'],'In winter the days are short. The sun goes down early.'],
  ['When is it still light after tea?','summer',['winter','never'],'Summer days are long. The sun goes down late.'],
  ['It is the shortest day. What do the days do next?','get longer',['get shorter','stay the same'],'After the shortest day, the days get longer and longer.']])});

/* =================== GREENHOUSE: habitats (Year 2) =================== */
const HABH={pond:'A pond is a small pool. Who swims there?',
 woodland:'Woodland has lots of trees, bushes and fallen leaves. Which animal nests, climbs or hides there?',ocean:'The ocean is deep, salty water. Which animal can swim in the sea all its life?',
 desert:'A desert is hot, sandy and very dry. Which animal can live with very little water?',icy:'It is all ice and cold sea. Who can keep warm there?',
 rainforest:'A rainforest is hot and wet, and full of tall trees. Which animal climbs, flies or hides among the trees?'};
const habN=Q=>(/lives in the (.+)\?/.exec(Q&&Q.say||'')||[])[1]||'';
const habK=h=>Object.keys(HABH).find(x=>h.includes(x));
const habWalk=W(Q=>{const h=habN(Q),k=habK(h);const pen=k==='pond'&&(Q.opts||[]).some(x=>strip(x).includes('🐧'));
 return[b(`Picture the ${h||'place'}. What is it like there: wet or dry, hot or cold?`,Q.html),b((HABH[k]||'Which animal\'s body suits it?')+(pen?' A penguin lives by the icy sea, not in a pond.':'')),fin(Q)]});
T.fix('K:green:habitat',{
 lesson:ex=>[b('A habitat is the place where an animal lives. It gives the animal the food, water and shelter it needs.'),
  b('A fish has fins, so it lives in water. A camel needs little water, so it lives in the desert.',big('🐟 🌊 &nbsp; 🐪 🏜️')),
  b('Is the place wet or dry? Hot or cold? Which animal is right for it?'),
  tap('Which animal is suited to a snowy, icy place?','',['🐻‍❄️','🐪'],0,'Which one has thick fur to keep warm?'),
  ...tail('K:green:habitat',habWalk,ex,{sameSay:false})],
 walk:habWalk,
 cue:Q=>Q&&Q.__why?'Think about what the place is like, and what the animal needs.':(HABH[habK(habN(Q))]||'Is it wet or dry, hot or cold? Which animal\'s body suits it?'),
 why:mcs([['What is a habitat?','The place where an animal lives',['What an animal eats','A baby animal'],'A habitat is a home. It has food, water and shelter.'],
  ['What keeps a penguin warm on the ice?','fat and feathers',['a coat','hot sand'],'Penguins have thick fat. They have lots of feathers too.'],
  ['A fish cannot live in a desert. What does it need?','water',['sand','snow'],'A fish breathes in water. A desert is dry.']])});

/* =================== GREENHOUSE: alive, once alive, never alive (Year 2) =================== */
const alK=Q=>/never/.test(Q&&Q.say||'')?'never':/once/.test(Q&&Q.say||'')?'dead':'alive';
const ALC={alive:['Living things grow, need food and water, and have young. Plants are living too: they make their own food from sunlight.','Which one is growing right now? A fallen leaf does not grow any more.'],
 dead:['It was part of a plant or an animal. Now it does not grow.','Ask about each one: did it come from a plant or an animal? Is it still growing?'],
 never:['It never grew. It is not from a plant or an animal.','Ask about each one: did it ever grow? Careful: wood and leaves came from trees, so they were once alive.']};
const alWalk=W(Q=>{const c=ALC[alK(Q)];return[b(c[0]),b(c[1]),fin(Q)]});
T.fix('K:green:alive',{
 lesson:ex=>[b('Living things grow, need food and water, and have young. Animals eat food. Plants make their own food from sunlight.',big('🐞 &nbsp; 🌻')),
  b('A fallen leaf was alive once. A bone was too. They do not grow now.',big('🍂 &nbsp; 🦴')),
  b('A rock was never alive. A metal key was never alive. They never grew.',big('🪨 &nbsp; 🔑')),
  tap('Is a tree alive?','',['yes','no'],0,'Does a tree grow, and make seeds?'),
  b('To sort a thing, ask: is it growing now? Did it come from a plant or an animal? Did it ever grow?'),
  ...tail('K:green:alive',alWalk,ex)],
 walk:alWalk,
 cue:Q=>Q&&Q.__why?'Ask: does it grow? Did it come from a plant or an animal?':ALC[alK(Q)][0],
 why:mcs([['Why was a wooden log once alive?','It came from a tree',['It is brown','It is heavy'],'Wood comes from trees, which are living things.'],
  ['Was a rock ever alive?','No, it never grew',['Yes, it grew','Yes, it ate food'],'A rock never grew. It never ate. So it was never alive.'],
  ['A sunflower cannot walk. Is it alive?','Yes, it grows',['No, it is yellow','No, it is tall'],'Plants are alive. They grow and make seeds.']])});

/* =================== GREENHOUSE: food chains (Year 2) =================== */
const chOf=Q=>{const d=document.createElement('div');d.innerHTML=Q.html||'';return[...d.querySelectorAll('.lb-chain span')].map(s=>s.classList.contains('q')?'?':s.textContent.trim())};
const CHCARE=' Careful: the missing one must be an animal. Plants and rocks do not eat.';
const the=x=>String(x||'').replace(/^an? /,'the ');
const chWalk=W(Q=>{const i=Q.ci!=null?Q.ci:chOf(Q).indexOf('?');const n=Q.cn||[];const be=the(n[i-1])||'the one before',af=n[i+1];const a=strip(A(Q));
 const last=n[i]?`So the missing one is ${the(n[i])}: ${a}.`:`So it is: ${a}.`;const text=`${strip(Q.why).replace(/\s*So the .+ is missing\.$/,'')} ${last}`.trim();
 return[b('Start at the plant. Follow each arrow: it means "is eaten by".',Q.html),
  b((af?`What eats ${be}? What does ${af} eat?`:`What eats ${be}?`)+CHCARE),rv(text,ansH(Q),{say:NOEMO(text.split(a).join(''))})]});
T.fix('K:green:chain',{
 lesson:ex=>[b('A food chain shows who eats what. It starts with a plant.',big('🌱 ☀️')),
  b('The arrow means "is eaten by". A tadpole eats pondweed. Then a fish eats the tadpole.',big('pondweed → tadpole → fish',40)),
  b('Look at both sides of the gap. Who eats the one before? Who does the next one eat?'),
  tap('What does every food chain start with?','',['🌿 a plant','🦊 a fox'],0,'Who is at the start?'),
  ...tail('K:green:chain',chWalk,ex)],
 walk:chWalk,
 cue:Q=>{if(Q&&Q.__why)return 'Follow the arrows: each one means "is eaten by".';const i=Q&&Q.ci,n=Q&&Q.cn;if(!n||i==null)return 'Follow the arrows. What eats the one before the gap?';
  return n[i+1]?`What eats ${the(n[i-1])}? What does ${n[i+1]} eat?`:`What eats ${the(n[i-1])}?`},
 why:mcs([['In a food chain, what does the arrow mean?','is eaten by',['is friends with','lives next to'],'Each arrow points to the one that eats.'],
  ['What comes first in a food chain?','a plant',['a fish','a fox'],'Plants make food from sunlight. Then animals eat the plants.'],
  ['In pondweed → tadpole → fish, what does the fish eat?','the tadpole',['the pondweed','another fish'],'The arrow from the tadpole points to the fish: the tadpole is eaten by the fish.']])});

/* =================== GREENHOUSE: seeds and bulbs (Year 2) =================== */
const GRC={'What grows from a bulb?':['A bulb is like a little onion. You plant it in the soil.','Which one is a flower that grows from a bulb?'],
 'What grows from an acorn?':['An acorn is a seed. It falls from a big tree.','Acorns come from one kind of tree. Which one?'],
 'What grows from a conker?':['A conker is a shiny brown seed. It falls from a big tree in autumn.','Conkers come from one kind of tree. Which one?'],
 'What does a seed need to start growing?':['Seeds grow when the soil is damp and warm.','Would a seed grow in a freezer? In a bag of sugar? Think about what spring soil is like.'],
 'What does a plant need to stay healthy?':['What does a gardener give a plant?','A plant in a dark cupboard goes pale. A plant with no water droops. A plant in the frost dies.'],
 'A plant is kept in a dark cupboard. What happens?':['Plants need light to make their food.','A plant has no light for a long time. What will it do?'],
 'A plant is not watered for weeks. What happens?':['Plants need water. They take it up through their roots.','What would happen to a plant with no water for weeks?'],
 'You grow a bean plant. Which comes first?':['Think about what you put in the soil when you start.','What do you plant first? It is small.'],
 'What is a seedling?':['The word seedling has "seed" in it.','It grows from a seed. Is it old or young?'],
 'Which of these grows from a bulb?':['A bulb is like a little onion. You plant it in autumn.','Which one is a flower? Oak trees grow from acorns, and strawberries from seeds.'],
 'Where does a bean plant grow from?':['Think about what you plant to grow beans.','Bulbs grow into flowers. Conkers grow into big trees.'],
 'A seed has just started to grow. What comes out of it first?':['The plant drinks from the soil. It grows up to the light.','Which would help it drink and reach up? Flowers and fruit only come on a grown plant.']};
const grc=Q=>GRC[Q&&Q.say]||['Think about how a plant starts: from a seed or a bulb, then a seedling, then a grown plant.','What does it need to grow?'];
const grWalk=W(Q=>{const c=grc(Q);return[b(c[0]),b(c[1]),fin(Q)]});
T.fix('K:green:grow',{
 lesson:ex=>[b('Plants grow from seeds and bulbs. A bean is a seed. An acorn is a seed. A bulb looks like an onion.',big('🌰 🫘 🧅')),
  b('A seed needs to be damp and warm. A root grows down. A shoot grows up.',big('🫘 ➡️ 🌱')),
  b('The seedling grows into a grown plant, often with flowers. Now it needs light, water and warmth to stay healthy.',big('🌱 ➡️ 🌻')),
  b('A seed grows into the plant it came from. A sunflower seed grows into a sunflower.'),
  tap('Which do you plant to grow a sunflower?','',['a sunflower seed','an acorn'],0,'A seed grows into the plant it came from.'),
  ...tail('K:green:grow',grWalk,ex)],
 walk:grWalk,
 cue:Q=>Q&&Q.__why?'Think about how a plant grows: seed or bulb, seedling, grown plant.':grc(Q)[0],
 why:mcs([['A plant is in a dark cupboard. It goes pale. What does it need?','light',['cold','more pots'],'Plants use light to make food. With no light, they go pale.'],
  ['What does an acorn grow into?','an oak tree',['a sunflower','a rose'],'A seed grows into the plant it came from.'],
  ['You plant a seed. What does it need?','water',['soap','ice'],'A seed grows when it is damp and warm.']])});

/* =================== GREENHOUSE: tiny homes (microhabitats) (Year 2) =================== */
const MCC={woodlice:'Woodlice dry out in the sun, and they eat rotting wood. Where is it damp, dark and full of old wood?',
 'an earthworm':'An earthworm has no legs. It burrows, and eats bits of dead leaves. Where can it dig?','a snail':'A snail must not dry out in the sun. Where is it shady and damp?',
 'a garden spider':'A spider makes a web to catch flies. It hangs it on twigs. Where are the twigs?',
 'a bee':'Nectar is a sweet juice made by plants. Which part of a plant is brightly coloured and smells sweet?','a ladybird':'A ladybird eats tiny greenfly. Where do greenfly live?',
 frogspawn:'Frogspawn is frogs\' eggs. Tadpoles hatch from it, and tadpoles need to swim. Where is there water?','a centipede':'A centipede likes damp, dark places and hunts at night. Where could it hide in the day?',
 'a caterpillar':'A caterpillar munches leaves all day. Where is there a big leaf to eat?','a slug':'A slug has no shell. The sun dries it out. Where is it damp and dark?',
 ants:'Ants live together in a big group and dig tunnels. Where could they build their home?','a butterfly':'A butterfly drinks nectar, a sweet juice. Which part of a plant makes nectar?'};
const mcN=Q=>Q&&Q.key&&Q.key.startsWith('mh')?Q.key.slice(2):null;
const MWHY='Woodlice and slugs have soft bodies. What would the hot sun do to them?';
const mcWalk=W(Q=>{if(Q.key==='mwhy')return[b(MWHY,Q.html),b('So which place keeps them safe? Think about how it feels under a log or a stone.'),fin(Q)];
 const n=mcN(Q);const pl=/^(woodlice|ants)$/.test(n||'');
 return[b(n==='frogspawn'?'Think about frogspawn. What will hatch from it, and what will they need?':`Think about ${n||'this minibeast'}. What does ${pl?'they':'it'} eat, and how ${pl?'do they':'does it'} stay safe?`,Q.html),b(MCC[n]||'Where would it find food and stay safe?'),fin(Q)]});
T.fix('K:green:micro',{
 lesson:ex=>[b('Minibeasts live in tiny homes. Under a log. In the soil. On a leaf. In a pond.',big('🪵 🪨 🌿 🌸')),
  b('To find a minibeast\'s home, ask two questions. What does it eat? And what keeps it safe?'),
  b('Slugs and worms like the damp and dark. Bees like flowers. Spiders go where the flies are.'),
  tap('A water boatman is a minibeast that swims. Where does it live?','',['in a pond','under a log'],0,'It swims. Where is there water?'),
  ...tail('K:green:micro',mcWalk,ex)],
 walk:mcWalk,
 cue:Q=>Q&&Q.__why?'Ask: what does it eat, and what keeps it safe?':Q&&Q.key==='mwhy'?MWHY:(MCC[mcN(Q)]||'Ask: what does it eat, and what keeps it safe?'),
 why:mcs([['What is a microhabitat?','A tiny home, like under a log',['A huge forest','A kind of minibeast'],'A microhabitat is a very small place where minibeasts live.'],
  ['A slug hides under a pot. What does it hide from?','the hot sun',['the flowers','the pot'],'A slug has no shell. The sun would dry it out.'],
  ['A ladybird sits by some greenfly. What will it eat?','the greenfly',['the leaf','the soil'],'Ladybirds eat greenfly. So they live near them.']])});

/* =================== CLINIC: body parts (Year 1) =================== */
const WHERE={head:'at the very top of you',eyes:'on the face, for seeing',ears:'on the sides of the head',nose:'in the middle of the face',mouth:'under the nose',neck:'between the head and the body',
 shoulders:'at the top of the arms',tummy:'in the middle, at the front',arms:'on the sides of the body',elbow:'where the arm bends',hands:'at the end of the arms',
 knees:'in the middle of the legs',legs:'under the body',feet:'at the end of the legs'};
const BMIS={elbow:'Careful: the elbow is not the hand.',knees:'Careful: the knees are not the feet. They are halfway down the legs.',
 neck:'The neck is under the head.',shoulders:'They are next to the neck.',hands:'Hands are on the arms. Feet are on the legs.',feet:'Feet are on the legs. Hands are on the arms.'};
const BGRP={top:['head','eyes','ears','nose','mouth','neck'],mid:['shoulders','tummy','arms','elbow','hands'],low:['knees','legs','feet']};
const many=p=>/s$/.test(p)||p==='feet';
const bodyP=Q=>(/Tap the (.+?)\./.exec(Q&&Q.say||'')||[])[1]||'';
const bodyWalk=W(Q=>{const p=bodyP(Q);const m=many(p);
 return[b(`Where ${m?'are':'is'} your own ${p}? Point to ${m?'them':'it'} on you first!`),b(`The ${p} ${m?'are':'is'} ${WHERE[p]||'on the body'}. Can you find ${m?'them':'it'}?${BMIS[p]?' '+BMIS[p]:''}`),
  rv(`The ${p} ${m?'are':'is'} ${WHERE[p]||'here'}. Tap the ${p}!`)]});/* hlog p10: Q.why now says where the part is, so the walk no longer repeats it */
const pk=a=>a[Math.floor(Math.random()*a.length)];
T.fix('K:clinic:body',{
 lesson:ex=>{const out=[b('Doctors need to know the parts of the body.',big('🩺')),b('Point to them on you! Head, shoulders, knees and toes.',big('🙆 🦵 🦶')),
   b('Arms bend at the elbows. Legs bend at the knees.',big('💪 🦵')),
   tap('Where are your knees?','',['where your legs bend','on your face'],0,'Bend your leg. Where does it bend?'),
   b('Find it on you first. Then find it on your patient.')];
  const p0=bodyP(ex);if(p0){out.push(b('Let\'s try one together.'),...bodyWalk(ex).map(x=>Object.assign({},x,{reveal:false})))}
  const parts=Object.keys(WHERE).filter(p=>p!==p0);const p=pk(parts);const g=Object.keys(BGRP).find(k=>BGRP[k].includes(p));const other=pk(Object.keys(BGRP).filter(k=>k!==g).flatMap(k=>BGRP[k]));
  const opts=[WHERE[p],WHERE[other]].sort(()=>Math.random()-.5);
  out.push(tap(`Your turn! Where ${many(p)?'are':'is'} the ${p}?`,'',opts,opts.indexOf(WHERE[p]),'Not that one. Point to it on yourself first.'));return out},
 walk:bodyWalk,
 cue:Q=>{if(Q&&Q.__why)return 'Point to it on yourself first.';const p=bodyP(Q);return p?`Point to your own ${p} first. Then find the same place on your patient.`:'Point to it on yourself first.'},
 why:mcs([['Your patient\'s elbow hurts. Which part of the body is the elbow on?','the arm',['the leg','the head'],'The elbow is where your arm bends.'],
  ['The doctor asks "Where does it hurt?" What will she look at?','the sore part',['my name','my toys'],'Then the doctor knows where to look.'],
  ['What joins your head to your body?','my neck',['my knee','my elbow'],'Your neck is under your head.']])});

/* =================== CLINIC: senses (Year 1) =================== */
const SNC={'👀':'That is something you look at. Which part of your body looks?','👂':'That is a sound. Which part of your body takes in sounds?','👃':'That is a smell that floats in the air. Which part of your body sniffs?',
 '👅':'What tastes food? It is in your mouth. You smell with your nose.','✋':'That is about how something feels when you touch it. Which part of your body touches things?'};
const SNV={see:'Seeing is looking.',hear:'Hearing is listening to sounds.',smell:'Smelling is sniffing smells in the air.',taste:'Tasting happens in your mouth when you eat.',touch:'You touch and feel with your skin.'};
const snWhat=Q=>(/helps you (.+)\?/.exec(Q&&Q.say||'')||[])[1]||'',snVerb=Q=>(/use to (\w+)\?/.exec(Q&&Q.say||'')||[])[1]||'';
const snWalk=W(Q=>{const w=snWhat(Q),v=snVerb(Q),a=strip(A(Q));
 if(w)return[b(`Which part do you use to ${w}?`,Q.html),b(SNC[a]||'Is it something you look at, listen to, sniff, taste or feel?'),fin(Q)];
 return[b(`Point to your eyes, ears, nose and tongue. Which one do you ${v||'use'} with?`),b((SNV[v]||'')+' Which body part does that?'),fin(Q)]});
T.fix('K:clinic:senses',{
 lesson:ex=>[b('We have five senses: sight, hearing, smell, taste and touch.',big('👀 👂 👃 👅 ✋')),
  b('Eyes see. Ears hear. Your nose smells. Your tongue tastes. Your skin feels.'),
  b('Do I look, listen, sniff, taste or feel? Then pick the body part.'),
  tap('A dog barks. Is that something you see or hear?','',['hear','see'],0,'Barking is a sound.'),
  ...tail('K:clinic:senses',snWalk,ex)],
 walk:snWalk,
 cue:Q=>Q&&Q.__why?'Ask: do I look at it, listen to it, sniff it, taste it or feel it?':snWhat(Q)?'Do you look, listen, sniff, taste or feel?':(SNV[snVerb(Q)]||'Which body part does that job?'),
 why:mcs([['You listen to a song. Which sense is it?','hearing',['taste','smell'],'A song is sound. You hear with your ears.'],['How many senses do we have?','5',['2','10'],'Sight, hearing, smell, taste and touch. That is five.'],
  ['You sniff a flower. Which part do you use?','my nose',['my ears','my eyes'],'You sniff with your nose. Then you smell the flower.']])});

/* =================== CLINIC: healthy me (Year 2) =================== */
const HLC={'Which snack is the healthiest?':['A healthy snack gives your body goodness, not lots of sugar.','Which one grows on a plant?'],
 'When should you always wash your hands?':['Germs can make you poorly, and they get onto your hands.','When do your hands pick up the most germs?'],
 'What keeps your teeth healthy?':['Sugar and germs make holes in your teeth.','Which one cleans your teeth, instead of putting sugar on them?'],
 'What happens to your heart when you run fast?':['Put your hand on your chest after you run. What do you feel?','Running makes your body work hard. Does your heart speed up or slow down?'],
 'Which drink is best when you are thirsty?':['Lots of drinks have sugar in them. Sugar is bad for your teeth.','Which drink has no sugar at all?'],
 'Which of these helps your body grow strong?':['Vegetables and fruit help your body grow. Sweets, chips and cakes are only for now and then.','Which one is a vegetable?'],
 'What does a doctor use to listen to your heartbeat?':['The doctor wants to hear your heart. What helps the doctor hear?','Which one goes in the ears and on your chest?'],
 'What helps your body rest and grow at night?':['Screens, games and chocolate keep you awake.','What do you do at night in bed?'],
 'It is hot and sunny. What do you put on your skin?':['Strong sun can burn your skin.','Which one protects your skin from the sun? Gloves and scarves are for cold days.'],
 'What does a doctor use to check your temperature?':['Your temperature is how hot your body is.','Which tool measures how hot something is?']};
const hlc=Q=>HLC[Q&&Q.say]||['Ask: does this keep my body clean, strong and well?','Which one is the healthy choice?'];
const hlWalk=W(Q=>{const c=hlc(Q);return[b(c[0]),b(c[1]),fin(Q)]});
T.fix('K:clinic:health',{
 lesson:ex=>[b('Healthy habits keep our bodies strong: good food, water, sleep, exercise and keeping clean.',big('🍎 💧 🛏️ 🏃 🧼')),
  b('Eat fruit and vegetables. Drink water. Sweets are for now and then. Brush your teeth twice a day.',big('🥦 💧 🪥')),
  b('Exercise makes your heart beat faster, and that makes it strong. Sleep lets your body rest and grow.',big('🏃 💓 🛏️')),
  b('Wash your hands after the toilet. Wash them before you eat. Wear sun cream in the hot sun.',big('🧼 🧴')),
  b('Doctors have tools. A stethoscope lets them listen to your heart. A thermometer checks your temperature: how hot your body is.',big('🩺 🌡️')),
  tap('Which helps keep your hands clean?','',['🧼 soap','🍭 a lolly'],0,'What do you wash with?'),
  b('To answer, ask: does this keep my body clean, strong and well?'),
  ...tail('K:clinic:health',hlWalk,ex,{sameSay:false})],
 walk:hlWalk,
 cue:Q=>Q&&Q.__why?'Ask: does this keep my body clean, strong and well?':hlc(Q)[0],
 why:mcs([['Why do we wash our hands before eating?','To wash away germs',['To make them smell nice','To warm them up'],'Washing gets rid of germs that could make us poorly.'],['What is the best drink for your teeth?','water',['cola','juice'],'Water has no sugar in it.'],
  ['You run fast. What does your heart do?','It beats faster',['It stops','It gets smaller'],'Your legs work hard when you run. So your heart works hard too.']])});

/* =================== CLINIC: growing up (Year 2) =================== */
const LIFE=[['👶','baby'],['🧒','child'],['🧑','grown-up'],['🧓','old person']];
const lifeRow=(n,q)=>`<div class="tv-row" style="gap:14px;align-items:flex-end">${LIFE.slice(0,n).map(x=>`<span style="display:inline-flex;flex-direction:column;align-items:center;font-size:56px">${x[0]}<small style="font-size:18px">${x[1]}</small></span>`).join('<span style="font-size:36px">➡️</span>')}${q?'<span style="font-size:36px">➡️</span><span style="font-size:56px">❓</span>':''}</div>`;
const GNC={'What do all people need to stay alive?':['You breathe all the time. You eat and drink every day.','Which answer has the things every animal needs?'],
 'Humans are animals. A kitten grows into a cat. What does a human baby grow into?':['Animals have young that grow into adults like their parents.','A kitten grows up like its mother, a cat. Who are a human baby\'s parents?'],
 'What does a baby need from a grown-up?':['A baby cannot feed itself, walk, or keep itself warm.','What would a baby need a grown-up to do for it?'],
 'What helps a child grow up healthy?':['Think about the healthy habits from the clinic.','Which answer helps your body grow and stay strong?']};
const grStage=Q=>(/What does an? (.+?) grow into next/.exec(Q&&Q.say||'')||[])[1]||'';
const cgWalk=W(Q=>{if(Q.mount)return[b('Who is the youngest? Find the baby first.'),b('Then find the next oldest each time: one step older, then one more, until you reach the oldest.',big('👶 ➡️ ❓')),rv(strip(Q.why),lifeRow(4))];
 const f=grStage(Q);if(f){const i=LIFE.findIndex(x=>x[1]===f);return[b('People grow in order, one step at a time.',lifeRow(i+1,true)),b(`Find the ${f}. What is the very next step? Careful: pick the next step, not the end of the line.`),fin(Q)]}
 const c=GNC[Q.say]||['Think about what people need to grow up.','Which answer fits?'];return[b(c[0]),b(c[1]),fin(Q)]});
T.fix('K:clinic:grow',{
 lesson:ex=>{const out=[b('People grow. A baby, then a child, then a grown-up, then an old person.',lifeRow(4)),
   b('Animals have babies too. A kitten grows into a cat. A chick grows into a hen.',big('🐱 🐔')),
   b('We need food, water and air. A baby needs help too. Children need good food, play and sleep.'),
   tap('Who is the youngest?','',['👶 baby','🧓 old person'],0,'Who is the littlest?')];
  const e=fresh('K:clinic:grow',ex,x=>!grStage(x));const w=fresh('K:clinic:grow',null,x=>!grStage(x)||(!!e&&x.say===e.say));
  if(w)out.push(b('Let\'s try one together.'),...cgWalk(w).map(x=>Object.assign({},x,{reveal:false})));if(e)out.push(finalTap(e));return out},
 walk:cgWalk,
 cue:Q=>Q&&Q.__why?'Think about how people grow, and what they need.':Q&&Q.mount?'Find the baby first, then the next oldest each time.':grStage(Q)?`Find the ${grStage(Q)} in the line. What is the very next step?`:(GNC[Q&&Q.say]||['Think about what people need to grow up.'])[0],
 why:mcs([['Can a baby feed itself?','No, it is too small',['Yes, always','Yes, with a fork'],'A baby cannot walk or talk yet. So a grown-up helps.'],
  ['A puppy grows into a dog. What does a baby grow into?','a grown-up',['a dog','a cat'],'Babies grow up to be like their parents.'],
  ['You are asleep. What does your body do?','rest and grow',['get smaller','eat dinner'],'You rest when you sleep. You grow too.']])});
})();
