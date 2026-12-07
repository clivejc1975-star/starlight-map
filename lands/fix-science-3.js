/* audit 7 Dec 2026: fixes for the units in packet science-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: Animal Hall K:animals:groups, diet, features (Year 1) and babies (Year 2);
   Science Lab K:a-sci:s3pjob, s3plife, s3food, s3bone, s3rock, s3foss (Year 3).
   Every lesson teaches every kind of question its bank asks, works one example that is not the one she taps, and ends with her tap.
   Walk-throughs are about THIS question: a guiding step that stops short of the answer (and names the likely mistake), then a reveal
   with the answer and the reason. The hint strip is one short cue for this question, never the answer. Speech never reads emoji.
   Content edits that go with this file: lands/palace.js (babies, features) and lands/acad-sci3.js (a reason for every bank item, two distractors). */
(function(){const T=TEACH,strip=T.strip,A=T.A;
const noE=s=>String(s||'').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}→]/gu,'').replace(/\s+([.,!?:;])/g,'$1').replace(/\s+/g,' ').trim();
const B=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:noE(strip(o.say||text))}));
const RV=(text,html,o={})=>B(text,html,Object.assign({},o,{reveal:true}));
const TAP=(text,html,opts,ans,o={})=>({text,say:noE(strip(o.say||text)),html,tap:{opts,ans,no:o.no||'Not that one. Look at the steps again.'}});
const big=(h,fs=56)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const card=(pic,lab)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;margin:4px 8px"><span style="font-size:48px;line-height:1.1">${pic}</span><small style="font-size:19px;font-weight:600">${lab}</small></span>`;
const cards=list=>`<div class="tv-row" style="flex-wrap:wrap;justify-content:center">${list.map(([p,l])=>card(p,l)).join('')}</div>`;
const arrow=list=>`<div class="tv-row" style="flex-wrap:wrap;justify-content:center;align-items:center">${list.map(([p,l])=>card(p,l)).join('<span style="font-size:30px">→</span>')}</div>`;
const ansH=Q=>Q&&Array.isArray(Q.opts)&&Q.opts[Q.ans]!=null?`<div class="tv-row" style="font-size:60px">${Q.opts[Q.ans]}</div>`:'';
const picOf=Q=>{const d=document.createElement('div');d.innerHTML=Q&&Q.html||'';return (d.textContent||'').replace(/[⬅➡❓️\s]/g,'')};
const fin=Q=>{const a=A(Q),w=strip(Q.why||''),n=x=>x.toLowerCase().replace(/[^a-z]/g,'');return RV(n(a)&&n(w).includes(n(a))?w:`${w} So the answer is ${a}.`,ansH(Q))};
const whyCue='Read each reason. Which one really explains it, not just sounds right?';
const whyWalk=Q=>{const a=A(Q);return[B('Read each answer slowly. Which one really explains it, not just sounds right?'),RV(`${strip(Q.why||'')} So the answer is: ${a}.`)]};

/* =================== ANIMAL HALL: groups (Year 1) =================== */
/* what to look at on each animal: its body, never the group's name (that is hers to find) */
const GF={'🐟':['fish','It has fins and a tail, it lives in water, and it breathes under water with gills.'],'🐠':['fish','It has fins and a tail, it lives in water, and it breathes under water with gills.'],
 '🦈':['shark','A shark swims with fins, and it breathes under water with gills.'],
 '🐸':['frog','A frog has smooth, damp skin, with no scales. It starts life as a tadpole in water, then lives on land too.'],
 '🐍':['snake','A snake has dry, scaly skin.'],'🦎':['lizard','A lizard has dry, scaly skin.'],'🐢':['turtle','A turtle swims, but look at its skin: dry and scaly. It lays its eggs on land.'],
 '🦉':['owl','An owl is covered in feathers, and it has a beak.'],'🦜':['parrot','A parrot is covered in feathers, and it has a beak.'],'🐧':['penguin','A penguin cannot fly, but it is covered in feathers, and it has a beak.'],
 '🦅':['eagle','An eagle is covered in feathers, and it has a beak.'],'🦆':['duck','A duck swims, but look: it is covered in feathers, and it has a beak.'],'🐓':['cockerel','A cockerel is covered in feathers, and it has a beak.'],
 '🐶':['dog','A dog has fur, and a mother dog feeds her puppies milk.'],'🐘':['elephant','An elephant has rough skin with a few hairs, and a mother elephant feeds her baby milk.'],
 '🐳':['whale','A whale lives in the sea, but it breathes air through a blowhole, and a mother whale feeds her baby milk.'],'🦇':['bat','A bat flies, but it has fur, not feathers, and a mother bat feeds her babies milk.'],
 '🐬':['dolphin','A dolphin lives in the sea, but it breathes air through a blowhole, and a mother dolphin feeds her baby milk.'],'🐄':['cow','A cow has hair, and a mother cow feeds her calf milk.'],
 '🐒':['monkey','A monkey has fur, and a mother monkey feeds her baby milk.'],'🦒':['giraffe','A giraffe has short hair, and a mother giraffe feeds her baby milk.']};
const WATER=new Set(['🐳','🐬','🐢','🦆','🐧']);
const gAnimal=Q=>{const e=picOf(Q);return GF[e]?{e,n:GF[e][0],f:GF[e][1]}:null};
const KEY='Fur or hair, and milk for the babies? Feathers and a beak? Fins and gills? Dry scales? Smooth, damp skin?';
T.fix('K:animals:groups',{
 lesson:[
  B('Animals belong to groups. To find an animal\'s group, look at its body. What covers it? How does it breathe? How does it feed its babies?'),
  B('Mammals have hair or fur, and feed their babies milk. Birds have feathers and a beak. Fish have fins, and breathe under water with gills. Reptiles have dry, scaly skin. Amphibians, like frogs, have smooth, damp skin: they start life in water, then live on land too.',
   cards([['🐾','mammal: fur, milk'],['🐦','bird: feathers'],['🐡','fish: fins, gills'],['🐊','reptile: dry scales'],['🐸','amphibian: damp skin']])),
  B('Careful: living in water does not make an animal a fish. Look at its body, not where it lives.'),
  B('Let\'s try one. A mouse. Look at its body: it is covered in fur. A mother mouse feeds her babies milk. Fur and milk: so a mouse is a mammal.',big('🐭')),
  TAP('Your turn. A crocodile lives in rivers, but look at its skin: dry and scaly. Which group is it?',big('🐊'),['amphibian','reptile','fish'],1)],
 walk:Q=>{if(Q&&Q.__why)return whyWalk(Q);const g=gAnimal(Q),a=A(Q);
  const out=[B('Look at its body. '+(g?g.f:'What covers it? How does it breathe?'),Q.html)];
  if(g&&WATER.has(g.e))out.push(B('Careful: it lives in or near water, but that does not make it a fish. Look at its body.'));
  out.push(B('Now find the group with that body. '+KEY));
  out.push(fin(Q));return out},
 cue:Q=>{if(Q&&Q.__why)return whyCue;const g=gAnimal(Q);return g?`Look at the ${g.n}'s body. What covers it, and how does it breathe?`:'Look at its body. What covers it, and how does it breathe?'},
 why:T.mcs([['Why is a whale a mammal, not a fish?','It breathes air and feeds its babies milk',['It is big','It lives in the sea'],'Whales breathe air and feed their babies milk, like all mammals. Living in the sea does not make it a fish.'],
  ['Why is a penguin a bird?','It has feathers, like all birds',['It swims','It is black and white'],'Only birds have feathers. A penguin has feathers, so it is a bird, even though it cannot fly.'],
  ['Why is a frog an amphibian, not a reptile?','It has smooth, damp skin and starts life in water',['It is green','It can jump'],'Reptiles have dry, scaly skin. A frog\'s skin is smooth and damp, and it starts life as a tadpole in water.']])});

/* =================== ANIMAL HALL: diet (Year 1) =================== */
const DF={'🦁':['lion','Look at a lion\'s teeth: big and sharp, for tearing. Does it ever munch grass?','A lion hunts zebras and other animals. It eats only meat, so it is a carnivore.'],
 '🐯':['tiger','A tiger has sharp teeth and claws, and creeps up on other animals. Does it eat grass or leaves?','A tiger hunts deer and other animals. It eats only meat, so it is a carnivore.'],
 '🦈':['shark','A shark has rows of sharp teeth and hunts in the sea. Does it eat seaweed?','A shark eats fish, seals and other sea animals. It eats meat, so it is a carnivore.'],
 '🦉':['owl','An owl has a hooked beak and sharp claws, and flies out at night to hunt. Does it eat seeds or fruit?','An owl catches mice, voles and insects. It eats only meat, so it is a carnivore.'],
 '🐺':['wolf','A wolf has sharp teeth and hunts in a pack. Does it munch grass?','A wolf hunts deer and other animals. It eats meat, so it is a carnivore.'],
 '🐄':['cow','A cow has flat teeth and spends all day in a field with its head down. What is it eating? Does it ever hunt?','A cow eats grass and other plants, and never hunts. It is a herbivore.'],
 '🐇':['rabbit','A rabbit nibbles all day with its flat front teeth. Does it ever hunt?','A rabbit eats grass, leaves and vegetables, and never hunts. It is a herbivore.'],
 '🦒':['giraffe','A giraffe stretches its long neck up to the treetops. What is up there to eat? Does it hunt?','A giraffe eats leaves from tall trees, and never hunts. It is a herbivore.'],
 '🐘':['elephant','An elephant uses its trunk to pull up grass and break off branches. Does it ever hunt?','An elephant eats grass, leaves, bark and fruit, and never hunts. It is a herbivore.'],
 '🐑':['sheep','A sheep spends all day in a field with its head down. What is it eating? Does it hunt?','A sheep eats grass and other plants, and never hunts. It is a herbivore.'],
 '🐴':['horse','A horse has big, flat teeth for chewing. Does it ever hunt?','A horse eats grass and hay, and never hunts. It is a herbivore.'],
 '🐻':['bear','A bear catches fish in the river. Does it also eat berries and honey?','A bear eats fish and other animals, and berries and honey too. It is an omnivore.'],
 '🐖':['pig','A pig snuffles in the ground for roots and acorns. Does it also eat worms and grubs?','A pig eats roots, fruit and acorns, and worms and grubs too. It is an omnivore.'],
 '🐒':['monkey','A monkey loves fruit. Does it also eat insects and birds\' eggs?','Most monkeys eat fruit and leaves, and insects and eggs too. They are omnivores.'],
 '🦡':['badger','A badger digs up worms with its strong claws. Does it also eat berries and roots?','A badger eats worms and insects, and fruit, nuts and roots too. It is an omnivore.'],
 '🦊':['fox','A fox hunts mice and rabbits. Does it also eat berries?','A fox eats mice, rabbits and worms, and berries and fruit too. It is an omnivore.']};
T.fix('K:animals:diet',{
 lesson:[
  B('Animals eat different foods. To find out, ask two questions. Does it eat other animals? Does it eat grass, leaves or fruit?'),
  B('Meat only: it is a carnivore. Plants only: it is a herbivore. Both meat and plants: it is an omnivore.',cards([['🥩','meat: carnivore'],['🌿','plants: herbivore'],['🍽️','both: omnivore']])),
  B('Teeth give clues. Hunters, like lions, have sharp, pointed teeth for tearing meat. Plant eaters, like cows, have flat teeth for chewing grass.'),
  B('Let\'s try one. A koala eats only gum leaves. Does it eat other animals? No. Does it eat plants? Yes. Plants only, so a koala is a herbivore.',big('🐨')),
  TAP('Your turn. People are animals too! Sam eats chicken and carrots for tea. Ask the two questions. What does Sam eat?',big('🍗 🥕'),['🥩 meat','🌿 plants','🍽️ both'],2,{say:'Your turn. People are animals too! Sam eats chicken and carrots for tea. Ask the two questions. What does Sam eat: meat, plants, or both?'})],
 walk:Q=>{if(Q&&Q.__why)return whyWalk(Q);const d=DF[picOf(Q)],a=A(Q);
  return[B('Ask two questions. Does it eat other animals? Does it eat grass, leaves or fruit?',Q.html),B(d?d[1]:'Think about what you have seen it eat.'),
   RV(`${d?d[2]:strip(Q.why||'')} So the answer is ${a}.`,ansH(Q))]},
 cue:Q=>{if(Q&&Q.__why)return whyCue;const d=DF[picOf(Q)];return `Ask two questions about the ${d?d[0]:'animal'}: does it hunt other animals? Does it eat grass, leaves or fruit?`},
 why:T.mcs([['What is an omnivore?','An animal that eats meat and plants',['An animal that eats only meat','An animal that never eats'],'An omnivore eats both meat and plants, like a bear, a pig, or you!'],
  ['Why does a lion have sharp, pointed teeth?','To tear meat',['To chew grass','To crack nuts'],'A lion is a carnivore. Sharp, pointed teeth grip and tear the meat of the animals it hunts.'],
  ['A cow has wide, flat teeth. What does that tell us?','It grinds up plants',['It hunts other animals','It eats only fish'],'Flat teeth are for chewing and grinding grass. Cows are herbivores.']])});

/* =================== ANIMAL HALL: features (Year 1) =================== */
const FN={'🐶':'dog','🐻':'bear','🐇':'rabbit','🐱':'cat','🦊':'fox','🦉':'owl','🦜':'parrot','🐧':'penguin','🦆':'duck','🐍':'snake','🐟':'fish','🦎':'lizard','🐊':'crocodile','🐌':'snail','🦀':'crab','🦞':'lobster'};
const FEEL={fur:'Fur is soft and hairy, made of lots of fine hairs.',feathers:'Feathers are light and soft, with a stiff stalk down the middle.',scales:'Scales are small, hard plates that overlap, like the tiles on a roof.','a shell':'A shell is a hard case, like a helmet, that keeps a soft body safe.'};
const covOf=Q=>{const m=/covered in (.+)\?/.exec(Q&&Q.say||'');return m?m[1]:''};
T.fix('K:animals:features',{
 lesson:[
  B('Animals are covered in different things: fur, feathers, scales or a shell.',cards([['🐇','fur'],['🦉','feathers'],['🐍','scales'],['🐌','shell']])),
  B('Fur is soft and hairy. Feathers are light and soft, with a stiff stalk down the middle. Scales are small, hard plates that overlap, like the tiles on a roof. A shell is a hard case, like a helmet.'),
  B('Let\'s try one. Which one is covered in fur: a hamster or a goldfish? Imagine stroking each one. A hamster feels soft and hairy. A goldfish feels smooth and wet. So the hamster has fur.',big('🐹 🐠')),
  TAP('Your turn. Imagine stroking each one. Which one is covered in feathers?','',['🐹','🐔','🐢'],1)],
 walk:Q=>{if(Q&&Q.__why)return whyWalk(Q);const c=covOf(Q),a=A(Q),n=FN[a]||'animal';
  return[B(FEEL[c]||'Think about what each animal feels like.'),B('Imagine stroking each animal. Which one would feel like that?'),
   RV(`${strip(Q.why||'')} So the answer is the ${n} ${a}.`,ansH(Q))]},
 cue:Q=>{if(Q&&Q.__why)return whyCue;const c=covOf(Q);return c?`What ${c==='a shell'?'does a shell':'do '+c} feel like? Imagine stroking each animal.`:'Imagine stroking each animal.'},
 why:T.mcs([['Which animals have feathers?','birds',['fish','dogs'],'Only birds have feathers.'],
  ['A penguin cannot fly. Does it have feathers?','Yes, all birds have feathers',['No, only flying birds do','No, it has fur'],'A penguin is a bird, and every bird has feathers, even birds that cannot fly.'],
  ['Why does a snail have a shell?','To keep its soft body safe',['To help it fly','To help it swim fast'],'A snail\'s body is soft. It can hide inside its hard shell, safe from birds and from drying out.']])});

/* =================== ANIMAL HALL: babies (Year 2) =================== */
const TADPOLE='<svg viewBox="0 0 120 60" width="90" height="45" aria-label="tadpole"><ellipse cx="36" cy="30" rx="24" ry="19" fill="#3b3b4f"/><path d="M58 30 Q72 14 86 30 T116 30" stroke="#3b3b4f" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="28" cy="24" r="5" fill="#fff"/><circle cx="29" cy="24" r="2.5" fill="#222"/></svg>';
const CAREFUL={tadpole:'Careful: a tadpole swims like a fish, but it is not a baby fish. It grows legs and loses its tail.',caterpillar:'Careful: a caterpillar changes a lot. It makes a chrysalis first, and comes out with wings.',
 chick:'A chick is small and fluffy now, but it grows up to look like its mum.',puppy:'A puppy grows up to look like its mum.',kitten:'A kitten grows up to look like its mum.'};
T.fix('K:animals:babies',{
 lesson:[
  B('Animals have babies, and the babies grow up into adults. Many babies have their own names.'),
  B('A kitten grows into a cat. A puppy grows into a dog. A chick grows into a chicken.',cards([['🐱','kitten'],['🐈','cat'],['🐶','puppy'],['🐕','dog'],['🐣','chick'],['🐓','chicken']])),
  B('Some babies look very different from their parents. A tadpole grows into a frog. A caterpillar grows into a butterfly.',cards([[TADPOLE,'tadpole'],['🐸','frog'],['🐛','caterpillar'],['🦋','butterfly']])),
  B('Chickens, frogs and butterflies start life as an egg. The baby hatches out of the egg, then it grows up.',arrow([['🥚','egg'],['🐣','chick'],['🐓','chicken']])),
  B('Let\'s try one. A lamb. Ask: whose baby is it? A lamb is a baby sheep. So a lamb grows up into a sheep.',big('🐑')),
  TAP('Your turn. Think about a frog\'s life. Which comes first?','',[card('🥚','frogspawn egg'),card(TADPOLE,'tadpole'),card('🐸','frog')],0,{say:'Your turn. Think about a frog\'s life. Which comes first: a frogspawn egg, a tadpole, or a frog?'})],
 walk:Q=>{if(Q&&Q.__why)return whyWalk(Q);const s=Q&&Q.say||'',a=A(Q);
  if(Q.mount)return[B('Ask: how does each of these animals start life?'),B('Next, the baby hatches out. Last, the baby grows up. Tap them in that order.'),RV(strip(Q.why||''))];
  let m=/baby (\w+) called/.exec(s);if(m)return[B(`Ask: which baby grows up into a ${m[1]}?`,Q.html),B('Look at each baby and say its name. Which one is the baby of a '+m[1]+'?'),fin(Q)];
  m=/A (\w+) grows up/.exec(s);const bb=m?m[1]:'';
  return[B(`Ask: whose baby is a ${bb||'baby'}?`,Q.html),B(CAREFUL[bb]||'It grows up into the same kind of animal as its mum.'),fin(Q)]},
 cue:Q=>{if(Q&&Q.__why)return whyCue;const s=Q&&Q.say||'';if(Q&&Q.mount)return 'How does each animal start life? Then what hatches out?';
  let m=/baby (\w+) called/.exec(s);if(m)return `Which baby grows up into a ${m[1]}?`;m=/A (\w+) grows up/.exec(s);return m?`Whose baby is a ${m[1]}?`:'Whose baby is it?'},
 why:T.mcs([['A caterpillar looks nothing like a butterfly. Why?','Its body changes completely as it grows up',['It is a different kind of animal','Butterflies forget their babies'],'A caterpillar is a baby butterfly. Inside a chrysalis its body changes completely, so it looks nothing like its parents.'],
  ['Which of these is true for every baby animal?','It grows up into the same kind of animal as its parents',['It always looks just like its parents','It always hatches from an egg'],'A kitten becomes a cat and a tadpole becomes a frog. Not every baby looks like its parents, and puppies and kittens are born, not hatched.']])});

/* =================== SCIENCE LAB (Year 3): bank skills =================== */
/* items: {'exact question text': {c: the cue (hint strip), p: guiding step(s) that stop short of the answer, r: the reason, said with the answer}} */
const KB=(key,{lesson,items,why})=>{const qOf=Q=>Q&&(Q.key||Q.say)||'';
 const because={};for(const q of Object.keys(items))because[q]=items[q].r;
 const walk=Q=>{if(Q&&Q.__why)return whyWalk(Q);const it=items[qOf(Q)],a=A(Q);
  if(!it)return[B('Think back to the lesson. Which answer fits best?',Q&&Q.html),RV(`So the answer is: ${a}.`)];
  const ps=Array.isArray(it.p)?it.p:[it.p];return[...ps.map((x,i)=>B(x,i?undefined:Q.html)),RV(`So the answer is: ${a}. ${it.r}`)]};
 const cue=Q=>{if(Q&&Q.__why)return whyCue;const it=items[qOf(Q)];return it?it.c:'Think back to the lesson. Which answer fits best?'};
 return T.fix(key,{lesson,walk,cue,because,why:T.mcs(why)})};
const lab=a=>`<div class="tv-row" style="flex-wrap:wrap;justify-content:center">${a.map(([e,t])=>`<div style="text-align:center;margin:4px 10px"><div style="font-size:44px;line-height:1.2">${e}</div><div style="font-size:18px;font-weight:600">${t}</div></div>`).join('')}</div>`;
const E=(s,sz)=>`<div style="font-size:${sz||46}px;line-height:1.3;text-align:center">${s}</div>`;
const layers=(rows)=>`<div style="width:260px;margin:auto">${rows.map(([c,t])=>`<div style="height:34px;background:${c};border:1px solid #8a6d3b;font-size:17px;font-weight:600;color:#2b2350;display:flex;align-items:center;justify-content:center">${t}</div>`).join('')}</div>`;
const W=T.esc;

/* ---------- s3pjob: plant parts and their jobs ---------- */
KB('K:a-sci:s3pjob',{
 lesson:[
  B('Every part of a flowering plant has a job: the roots, the stem, the leaves and the flower. To answer a plant question, ask: which part does this job, and how?',lab([['🟫','roots'],['🌱','stem'],['🍃','leaves'],['🌸','flower']])),
  B('Roots grow down into the soil. They hold the plant firmly, like an anchor, and soak up water and nutrients. Nutrients are the goodness in soil that helps a plant grow.',E('🌱<br>〰️💧〰️')),
  B('The stem holds the plant up. Inside it are thin tubes, like drinking straws, that carry water up from the roots to the leaves.',E('💧⬆️🌿')),
  B('Leaves make the plant\'s food. They are green because of chlorophyll, which traps sunlight. Leaves use sunlight, water, and a gas from the air called carbon dioxide to make sugar. A gas called oxygen is left over, and they give it out. We breathe oxygen in.',
   lab([['☀️','sunlight'],['💧','water'],['💨','carbon dioxide in'],['🍃','leaf makes sugar'],['🌬️','oxygen out']])),
  B('With no light, leaves cannot make food or stay green. A plant left in the dark turns pale and weak.',E('🌑🥀')),
  B('The flower has bright petals and sweet nectar to attract insects. The insects carry pollen from flower to flower, so the plant can make seeds.',E('🌸🐝')),
  B('Let\'s work one out. Put a stick of celery in a glass of red water. A day later, its leaves have turned red. Why? Ask: which part carries water? The tubes in the stem carried the red water all the way up to the leaves.',E('🥬 + 🔴💧 → 🔴🍃')),
  TAP('Your turn. A white flower stands in a glass of yellow water for a day. Ask: where does the water go? What happens to its petals?',E('🤍🌼 + 🟡💧'),['they turn yellow','they turn green','nothing happens'],0)],
 items:{
  'Which part of a plant takes in water from the soil?':{c:'Which part of the plant is down in the soil?',p:'Ask: where is the water? It is in the soil. Which part of the plant grows down into the soil?',r:'Roots spread out through the soil and soak up water through tiny root hairs.'},
  'Which part holds the plant up and carries water to the leaves?':{c:'Which part stands up tall between the roots and the leaves?',p:['There are two jobs here: holding the plant up, and carrying water up to the leaves. Which part joins the roots to the leaves and stands up tall?','Careful: the roots soak up the water, but they do not carry it all the way up to the leaves.'],r:'The stem keeps the plant upright, and tubes inside it carry water up to the leaves.'},
  'Which part of a plant makes food using sunlight?':{c:'Which green part spreads out flat to catch the light?',p:'To make food, a part has to catch lots of sunlight. Which part is green, flat and wide, and held up to the light?',r:'Leaves are green because of chlorophyll, which traps sunlight to turn water and carbon dioxide into food.'},
  'Which part of a plant often has bright petals to attract insects?':{c:'Where do bees land on a plant?',p:'Petals are the coloured parts that open up. Which part of the plant do bees visit for nectar?',r:'Bright petals and sweet smells act like a sign that says "food here", so insects visit and carry pollen.'},
  'Which part of a plant holds it firmly in the ground?':{c:'Which part grips the soil, like an anchor?',p:'Think of pulling up a weed. Which part grips the soil and makes it hard to pull out?',r:'Roots grow down and spread out like an anchor, so wind and rain cannot pull the plant over.'},
  'What do leaves need to make food for the plant?':{c:'What happens to a plant kept in the dark?',p:'Leaves work like little solar panels. What do they catch from the sky? Careful: darkness means there is nothing to catch.',r:'Sunlight is the energy leaves use to make food. Without light, a plant cannot make food at all.'},
  'What gas do leaves take in from the air to make food?':{c:'Leaves take in one gas and give out another. Which one goes in?',p:['Leaves take in one gas and give out a different one. The gas they give out is the one we breathe in. The gas they take in is the one we breathe out.','Careful: do not mix them up. Oxygen is the gas leaves give out.'],r:'Leaves take in carbon dioxide through tiny holes. They join it with water to make sugar.'},
  'What gas do plants give out that we breathe?':{c:'Which gas do we need to breathe in to stay alive?',p:['When leaves make food, one gas is left over and goes out into the air. It is the gas we breathe in to stay alive.','Careful: carbon dioxide is the gas leaves take in. We breathe it out.'],r:'When leaves make food, oxygen is left over. They let it out into the air, and we breathe it in.'},
  'What carries water up from the roots to the leaves?':{c:'Think of a drinking straw. Which part of the plant is long and thin like a straw?',p:['Water starts in the roots and has to climb up to the leaves. Which part is in between? What is inside it, like drinking straws?','Careful: petals, pollen and seeds are up at the top. They cannot carry water up from the roots.'],r:'The stem has thin tubes, like drinking straws, that draw water from the roots up to the leaves.'},
  'A white flower stands in blue water. What happens to its petals?':{c:'Where does the water in the glass go?',p:'The flower drinks the coloured water. The tubes in its stem carry the water up to every part, even the petals. What will that water do to white petals?',r:'The coloured water travels up the tubes in the stem all the way to the petals, so they change colour.'},
  'What does a plant need from the soil?':{c:'What do the roots soak up from the soil?',p:['Roots soak things up from the soil. Which answer is something in the soil?','Careful: sunlight comes from the sky, not the soil, and the plant makes its own sugar in its leaves.'],r:'Plants make their own food in the leaves, but they get water and nutrients from the soil through their roots.'},
  'A plant is kept in a dark cupboard. What will happen?':{c:'What do leaves need to make food and stay green?',p:'Leaves need light to make food and to stay green. In a dark cupboard there is no light. What happens to a plant that cannot make food?',r:'Without light, leaves cannot make food or stay green, so the plant grows pale, thin and floppy.'},
  'What do we call the plant food made in the leaves?':{c:'The food leaves make tastes sweet. What is it called?',p:'Leaves use sunlight, water and carbon dioxide to make food. The food tastes sweet, like the stuff in sweets and cakes. Careful: salt, soil and pollen are not made in leaves.',r:'Leaves join water and carbon dioxide using sunlight to make sugar, which gives the plant energy to grow.'},
  'Which part of a plant usually grows under the ground?':{c:'Which part is covered in soil when you dig a plant up?',p:'Think of digging up a plant. Which part was hidden in the soil?',r:'Roots grow downwards, because they need to reach water and hold on to the soil.'}},
 why:[['Why does a plant in a dark cupboard grow pale and weak?','Its leaves need light to make food',['Cupboards are too cold for roots','Plants do not like being alone'],'Without sunlight, leaves cannot make the sugar the plant lives on, or stay green.'],
  ['Why does a white flower in blue water turn blue?','Tubes in the stem carry the water up to the petals',['The petals soak up blue light','The flower paints itself'],'Water travels up the stem to every part of the plant, colour and all.'],
  ['Why do many flowers have bright petals?','To attract insects that carry pollen',['To keep the plant warm','To soak up water'],'Bright colours act like a sign. Insects come for the nectar and carry pollen from flower to flower, so seeds can form.'],
  ['Why are most leaves wide and flat?','To catch as much sunlight as they can',['To hold the plant up','To soak up water from the soil'],'Leaves make food from sunlight, so a wide, flat leaf catches the most light.']]});

/* ---------- s3plife: flowers, seeds and life cycles ---------- */
KB('K:a-sci:s3plife',{
 lesson:[
  B('A flowering plant\'s life goes round in a cycle: seed, seedling, adult plant, flower, then new seeds, and round again.',arrow([['🌰','seed'],['🌱','seedling'],['🪴','plant'],['🌸','flower']])),
  B('Germination is when a seed starts to grow. It needs water and warmth. The seed swells, splits open, and sends out a root and a shoot.',E('🌰 + 💧 + 🌡️ → 🌱')),
  B('Flowers make a fine yellow dust called pollen. Most flowers need pollen from another flower of the same kind before they can make seeds. Pollen moving from one flower to another is called pollination.',E('🌼 ✨ → 🌸')),
  B('Flowers make sweet nectar to attract insects. A bee drinks the nectar, pollen sticks to its hairy body, and it rubs off on the next flower. The wind carries pollen too.',E('🌼 🐝 → 🌸')),
  B('After pollination, the flower makes seeds. Seeds need to get away from the parent plant, so each new plant has its own space, light and water.',E('🌳 🌰 ➡️ 🌱')),
  B('Look at a seed to work out how it travels. Fluff or wings: the wind carries it. Tasty fruit: animals eat it, and drop the seeds far away. Tiny hooks: it catches on fur. A light, air-filled husk: it floats on water.',lab([['🌬️','fluff or wings'],['🐦','tasty fruit'],['🦊','hooks'],['🌊','floats']])),
  B('Let\'s work one out. A thistle seed has a tuft of soft fluff. Ask: what does it have? Fluff. Fluff catches the wind, like a parachute. So the wind carries thistle seeds away.',E('🌬️ 🪶')),
  TAP('Your turn. An apple has sweet, tasty fruit around its seeds. Ask: what does it have? How do its seeds get spread?',E('🍎'),['animals eat the fruit','they spin in the wind','they stick to fur'],0)],
 items:{
  'What is the yellow dust made by flowers called?':{c:'It sticks to a bee\'s hairy body.',p:['Think of a bee covered in yellow dust after visiting a flower. What is that dust called?','Careful: nectar is the sweet drink, not the dust.'],r:'Pollen is the fine yellow dust made inside a flower. Most flowers need pollen from another flower to make seeds.'},
  'What do we call it when pollen moves from one flower to another?':{c:'Which word is built from the name of the yellow dust?',p:['Which of these words is built from the name of the yellow dust that moves between flowers?','Careful: germination is a seed starting to grow, not pollen moving.'],r:'Pollination means pollen getting from one flower to another, often carried by insects or the wind.'},
  'Which animal often carries pollen from flower to flower?':{c:'Which animal flies to flowers to drink nectar?',p:'Which of these animals flies from flower to flower, drinking nectar, with a hairy body for pollen to stick to? Worms, fish and moles never visit flowers.',r:'Bees visit flowers to drink nectar. Pollen sticks to their hairy bodies and rubs off on the next flower.'},
  'What do we call it when a seed starts to grow?':{c:'It is the word for a seed waking up and sprouting.',p:['A seed swells, splits open and sends out a root and a shoot. Which word means that?','Careful: pollination is about pollen, not seeds.'],r:'Germination is when a seed wakes up: it splits open and sends out a root and a shoot.'},
  'After pollination, what does a flower make?':{c:'What do we plant to grow a new plant?',p:'Once pollen arrives, the flower can make the things that grow into new plants. What do we plant in the soil to grow a new plant?',r:'Once pollen reaches a flower, the flower can make seeds, which can grow into new plants.'},
  'Why do flowers make sweet nectar?':{c:'Who comes to drink the nectar?',p:'Nectar is a sweet drink. Who comes to drink it, and what do they carry away on their bodies?',r:'Nectar is a sweet reward. Insects come to drink it, and carry pollen from flower to flower without meaning to.'},
  'How are dandelion seeds spread?':{c:'Look at the fluffy parachute on each seed.',p:'Each dandelion seed has a fluffy parachute. Think of blowing a dandelion clock. What carries the parachutes away?',r:'Each dandelion seed has a fluffy parachute, so the wind can carry it far away.'},
  'How are sycamore seeds spread?':{c:'Look at the wing on the seed.',p:'A sycamore seed has a long, thin wing. What does the wing do when the seed drops from the tree on a breezy day?',r:'Sycamore seeds have wings, so they spin like helicopters and drift away from the tree.'},
  'How do many berry seeds get spread?':{c:'Who likes to eat juicy berries?',p:'Berries are juicy and tasty, and birds love them. What happens to the seeds inside a berry that a bird swallows?',r:'Animals eat the tasty fruit, and the seeds come out in their droppings, far from the parent plant.'},
  'How are coconuts spread to new islands?':{c:'What is between one island and the next?',p:'A coconut has a light husk full of air. Between one island and the next is the sea. How could a coconut cross it?',r:'Coconuts have a light, air-filled husk, so they float across the sea and wash up on new shores.'},
  'How are burdock seeds with tiny hooks spread?':{c:'What could tiny hooks catch on?',p:'Tiny hooks catch on things, like the sticky strap on a shoe. What could they catch on as a dog runs past?',r:'Burdock seeds have tiny hooks that catch on fur and clothes, so animals carry them away.'},
  'What is the right order of a flowering plant life cycle?':{c:'What does a new plant start as?',p:'Start at the very beginning: what do you put in the soil? Then it grows a little, then it grows big, then it flowers.',r:'A seed germinates into a seedling, grows into an adult plant, then flowers to make new seeds.'},
  'Why do seeds need to be spread away from the parent plant?':{c:'What would lots of seeds under one big plant have to share?',p:'Imagine all the seeds landing in the shade right under the big parent plant. What would they have to share with it?',r:'If seeds land right under the parent plant, they must compete with it for light, water and space.'},
  'What does a seed need to germinate?':{c:'Think of growing cress. What do you give the seeds?',p:'When you grow cress seeds on a windowsill, you wet the cotton wool and keep them in a cosy room. What two things did you give them?',r:'Water makes the seed swell and split open, and warmth wakes it up. Many seeds start growing in the dark soil.'}},
 why:[['Why do plants spread their seeds far away?','So the new plants have their own space, light and water',['So the parent plant can rest','Because seeds dislike each other'],'Seeds right next to the parent would have to share its light, water and space.'],
  ['Why do dandelion seeds have fluffy parachutes?','So the wind can carry them far',['To keep them warm','So bees can eat them'],'The fluff catches the wind, like a parachute.'],
  ['Why does a flower need insects to visit it?','They carry its pollen to other flowers, so it can make seeds',['They water the flower','They eat its old leaves'],'Most flowers need pollen from another flower to make seeds. Insects carry it there as they visit for nectar.'],
  ['Why does a seed need water to germinate?','Water makes the seed swell and split open',['Water keeps the seed cold','Water washes the seed clean'],'A dry seed stays asleep. Water makes it swell and split, so the root and shoot can push out.']]});

/* ---------- s3food: food groups ---------- */
KB('K:a-sci:s3food',{
 lesson:[
  B('Plants make their own food. Animals, including us, cannot, so we must eat. Food gives us energy to move and keep warm, and what we need to grow and heal.',E('🍽️ → ⚡ + 📏')),
  B('Foods are sorted into groups by the job they do. To answer a food question, ask: what job does this food do? Carbohydrates, like pasta, bread, rice and potatoes, give us energy. Protein, like eggs, fish, beans and meat, helps us grow and repair our bodies.',lab([['🍝','carbohydrate: energy'],['🥚','protein: grow and repair']])),
  B('Fats, like butter and oil, store energy and help keep us warm. We need some fat, but only a little.',lab([['🧈','fat: only a little']])),
  B('Vitamins and minerals keep us healthy. Oranges give us vitamin C. Calcium is a mineral in milk and cheese that makes bones and teeth strong.',lab([['🍊','vitamin C'],['🥛','calcium']])),
  B('Fibre is the rough, stringy part of plants, in fruit, vegetables and wholemeal bread. It helps food move through our gut.',lab([['🥦','fibre']])),
  B('A balanced diet means eating the right amounts of each food group, because each group does a different job. Sweets and fizzy drinks are full of sugar, with few vitamins, and sugar harms our teeth, so we have them only now and then.',E('🥦🍝🥚🥛🍎 … 🍬')),
  B('Let\'s work one out. Which food group is a baked potato? Ask: what job does it do? A potato is full of starch, like bread and pasta, so it gives us energy. A potato is mostly carbohydrate.',E('🥔')),
  TAP('Your turn. Ask: what job does it do? Which food group is chicken mostly?',E('🍗'),['protein','carbohydrate','fibre'],0)],
 items:{
  'Which food group helps us grow and repair our bodies?':{c:'Which group is in eggs, fish and meat?',p:['Growing, and mending a cut, both need building material. Which group is found in eggs, fish and meat?','Careful: sugar and fat give energy. They do not build the body.'],r:'Protein is the building material for muscles, skin and other body parts, so it helps us grow and heal.'},
  'Which of these is a good source of protein?':{c:'Protein helps us grow. Which food would a growing body need?',p:'Protein builds and repairs the body. Look at each food: sweets are mostly sugar, butter is mostly fat, and lettuce is mostly water. Which one is left?',r:'Eggs are packed with protein, the food group our bodies use to grow and repair.'},
  'Which food group gives us quick energy?':{c:'Which group are pasta, bread and rice?',p:['Pasta, bread and rice give us energy. Which food group are they?','Careful: vitamins, minerals and fibre keep us healthy, but they do not give us energy.'],r:'Carbohydrates are broken down into sugars, which our body can quickly use for energy.'},
  'Which of these is mostly carbohydrate?':{c:'Which one is made from flour?',p:'Carbohydrates come from grains like wheat. Chicken, cheese and fish come from animals and are full of protein. Which food is made from wheat flour?',r:'Pasta is made from wheat flour, which is mostly starch, a carbohydrate.'},
  'Which of these is high in fat?':{c:'Which one is made from cream?',p:'Fat feels greasy and melts when it is warm. Apples and carrots are plants, and rice is mostly carbohydrate. Which one would leave a greasy mark on paper?',r:'Butter is made from the fat in cream, so about four fifths of it is fat.'},
  'Which food group helps our guts to work well?':{c:'Which rough, stringy part of plants keeps food moving through us?',p:['Our gut is the long tube that food travels through. Which part of fruit, vegetables and wholemeal bread is rough and stringy, and keeps food moving?','Careful: sugar, fat and salt do not help our gut.'],r:'Fibre is the rough part of plants that we cannot fully digest. It helps food move through our gut.'},
  'Which mineral helps make strong bones and teeth?':{c:'Which mineral is in milk and cheese?',p:['Milk and cheese are full of a mineral that makes bones and teeth hard and strong. Which one is it?','Careful: sugar harms teeth, and too much salt is bad for us.'],r:'Calcium is the mineral that makes bones and teeth hard and strong.'},
  'Which drink is a good source of calcium?':{c:'Which drink comes from a cow?',p:'Calcium is in dairy foods, the ones that come from cows. Cola, lemonade and squash are mostly sugar and water. Which drink is left?',r:'Milk is rich in calcium, which helps build strong bones and teeth.'},
  'Why do animals need to eat food?':{c:'What would happen if you never ate?',p:'If you missed lunch, how would you feel by the evening? And babies eat lots, and get bigger. What two things does food give us?',r:'Food gives animals the energy to move and keep warm, and the materials to grow and heal.'},
  'Plants make their own food. What about animals?':{c:'Do animals have green leaves to make food?',p:'Plants make food in their green leaves, using sunlight. Animals have no leaves. So how do animals get their food?',r:'Animals cannot make their own food like plants do, so they must get it by eating plants or other animals.'},
  'Which of these gives us vitamin C?':{c:'Vitamin C is in fresh, juicy fruit.',p:'Vitamin C is in fresh fruit, especially juicy citrus fruit. Bread, bacon and butter are not fruit. Which one is?',r:'Oranges and other citrus fruits are full of vitamin C, which helps keep our skin and gums healthy.'},
  'What is a balanced diet?':{c:'Does each food group do the same job?',p:'Each food group does a different job: energy, growing, staying healthy. Could one kind of food, or one meal a week, do all the jobs?',r:'Each food group does a different job, so we need some of each in the right amounts to stay healthy.'},
  'Which of these should we eat only a little of?':{c:'Which one is full of sugar?',p:'Look for the food that is full of sugar and has very few vitamins. Too much sugar harms our teeth.',r:'Sweets are full of sugar but have few vitamins or minerals, and too much sugar harms our teeth.'}},
 why:[['Why is a balanced diet better than eating only fruit?','Each food group does a different job in the body',['Fruit is bad for you','Fruit has no energy at all'],'We need protein to grow, carbohydrates for energy, and vitamins and minerals to stay healthy. Fruit alone cannot do every job.'],
  ['Why should we eat only a little sugar?','It has few vitamins, and too much harms our teeth',['It has no energy at all','It makes our bones too strong'],'Sugar gives energy, but it has hardly any vitamins or minerals, and too much of it rots our teeth.'],
  ['Why do footballers often eat pasta before a match?','Pasta is carbohydrate, which gives energy',['Pasta is full of calcium','Pasta has lots of vitamin C'],'Pasta is a carbohydrate. The body turns it into sugar for energy to run.'],
  ['Why do growing children need protein?','Protein builds and repairs muscles and skin',['Protein gives us vitamin C','Protein is the only food with energy'],'Protein is the body\'s building material, so it helps us grow and heal.']]});

/* ---------- s3bone: skeletons and muscles ---------- */
KB('K:a-sci:s3bone',{
 lesson:[
  B('Our skeleton is all our bones together. It has three jobs: it supports us, it protects the soft organs inside, and it gives our muscles something to pull on, so we can move. An adult has 206 bones.',E('💀🦴')),
  B('Some bones protect organs. The skull is a hard case round the brain, like a helmet. The ribs make a cage round the heart and lungs.',lab([['💀 → 🧠','skull protects the brain'],['🦴 → 🫁❤️','ribs protect the heart and lungs']])),
  B('The spine, or backbone, is a column of small bones down the middle of your back. The femur, in your thigh, is the longest bone in your body.',lab([['🦴','spine: backbone'],['🦵','femur: thigh bone']])),
  B('Where two bones meet is a joint, like your elbow or your knee. Your body bends at its joints.',E('💪 ↔ 🦵')),
  B('Muscles move bones by pulling. A muscle can only pull, never push, so muscles work in pairs. To bend your arm, the muscle at the front contracts: it gets shorter and fatter. To straighten it, the muscle at the back pulls instead.',E('💪')),
  B('Animals with a skeleton inside, like a horse, have a backbone. Some animals, like a beetle, have a hard skeleton on the outside: an exoskeleton. Exo means outside. Some, like a jellyfish, have no skeleton at all.',lab([['🐴','inside'],['🪲','outside'],['🪼','none']])),
  B('Let\'s work one out. Which has an exoskeleton: a crab or a cat? Ask: is its hard part outside or inside? A crab\'s hard shell is on the outside. A cat\'s bones are inside, under its fur. So the crab has an exoskeleton.',E('🦀 🐈')),
  TAP('Your turn. A snake has a long backbone. Ask: what does a backbone tell you? Where is its skeleton?',E('🐍'),['inside its body','outside its body','it has no skeleton'],0)],
 items:{
  'What is the name for all the bones in a body?':{c:'All your bones joined together make one frame. What is it called?',p:['Feel your arm, your ribs and your head: hard bones everywhere. Joined together, they make one frame.','Careful: muscles and skin are soft. They are not bones.'],r:'Our skeleton is the frame made of all our bones joined together.'},
  'Which bones protect the heart and lungs?':{c:'Feel your chest. Which bones make a cage there?',p:'Your heart and lungs are in your chest. Press gently on your chest: which bones curve round it like a cage?',r:'The ribs form a cage round the chest, keeping the heart and lungs safe.'},
  'Which bone protects the brain?':{c:'Your brain is inside your head. Which bone is round it?',p:'Tap gently on your head. The hard case round your brain works like a helmet. Which bone is it?',r:'The skull is a hard, bony case round the brain, like a helmet.'},
  'What is the longest bone in the human body?':{c:'Look for the bone in your thigh, the top of your leg.',p:'Your legs are long and carry all your weight. The top part of your leg is your thigh. Which bone is in your thigh?',r:'The femur is the thigh bone. It is the longest and strongest bone in your body.'},
  'What is the backbone also called?':{c:'Run a finger down the middle of your back.',p:['Feel the bumpy column down the middle of your back. It has another name.','Careful: the rib cage is round your chest, not down your back.'],r:'The spine is a column of small bones called vertebrae, running down your back.'},
  'How do muscles move bones?':{c:'Can a muscle push, or only pull?',p:'Muscles are joined to bones. When a muscle gets shorter, what does it do to the bone it is joined to? Think of tugging a rope.',r:'Muscles can only pull, never push. They get shorter to pull a bone, so muscles work in pairs.'},
  'Where two bones meet, what do we call it?':{c:'Bend your elbow. What do we call the place where it bends?',p:['Bend your elbow and your knee. At each one, two bones meet, so your body can bend there.','Careful: a muscle is soft and pulls, and a tendon joins a muscle to a bone.'],r:'A joint is where bones meet, like your elbow or knee. Joints let the skeleton bend.'},
  'Which animal has an exoskeleton on the outside?':{c:'Exo means outside. Which animal has its hard part on the outside?',p:'Exo means outside. A dog, a cat and a horse have their bones inside, under their fur. Which animal has a hard, shiny case on the outside?',r:'A beetle\'s skeleton is a hard shell on the outside of its body. This is called an exoskeleton.'},
  'Which animal has no skeleton at all?':{c:'Which animal is soft and wobbly all over?',p:'A fish, a frog and a bird all have backbones. Which animal is soft and wobbly all through, held up by the water?',r:'A jellyfish has a soft body with no bones at all. The water around it holds it up.'},
  'Which animal has a skeleton inside its body?':{c:'Which animal has a backbone?',p:'An animal with a skeleton inside has a backbone. A worm, a jellyfish and a slug are soft all through. Which animal has bones?',r:'A horse is a vertebrate: it has a bony skeleton inside its body, with a backbone.'},
  'How many bones does an adult human have?':{c:'One hand alone has 27 bones. So is the whole body more or less than 100?',p:['Each hand has 27 bones, and each foot has 26. Add up two hands and two feet: that is already more than 100.','So the whole body has more than 100 bones. But thousands would be far too many. Which answer fits?'],r:'An adult skeleton has 206 bones. Babies have more, but some join together as they grow.'},
  'When you bend your arm, the muscle at the front gets...':{c:'Bend your arm and feel the muscle at the front. What happens to it?',p:'Bend your arm and feel the front of your upper arm. The muscle bunches up to pull your lower arm up. Is it now longer or shorter? Thinner or fatter?',r:'To bend your arm, the biceps muscle at the front contracts: it gets shorter and fatter as it pulls.'},
  'What are three jobs of the skeleton?':{c:'What would you be like with no bones at all?',p:'Imagine having no bones. You would flop like a jellyfish, your brain would have no helmet, and your muscles would have nothing to pull on. Which three jobs is that?',r:'The skeleton holds us up (support), guards soft organs (protect), and gives muscles something to pull on (move).'}},
 why:[['Why do muscles work in pairs?','A muscle can only pull, so another muscle pulls the bone back',['Two muscles are twice as strong','One is spare in case it breaks'],'Muscles can pull but never push. One muscle bends the joint, and its partner pulls it straight again.'],
  ['Why do we need joints?','So the skeleton can bend and we can move',['To make our bones longer','To protect the brain'],'A joint is where two bones meet. Without joints, our skeleton could not bend at all.'],
  ['Why is the skull so hard?','It protects the soft brain inside',['It helps us bend','It makes us taller'],'The brain is soft and very important, so the skull is a hard case round it, like a helmet.'],
  ['Why does a beetle not need bones inside?','Its hard exoskeleton holds up and protects its body',['Beetles never move','Beetles have no body'],'A beetle\'s skeleton is on the outside. The hard case supports and protects it, and its muscles pull on it from inside.']]});

/* ---------- s3rock: types of rock ---------- */
KB('K:a-sci:s3rock',{
 lesson:[
  B('There are three types of rock. Each type is named after how it was made. So to sort a rock, ask: how was it made?',lab([['🌋','igneous'],['🏖️','sedimentary'],['🔥⬇️','metamorphic']])),
  B('Deep underground it is so hot that rock can melt. Melted rock under the ground is called magma. When it pours out of a volcano, we call it lava.',E('🌋')),
  B('Igneous rock forms when magma or lava cools and hardens. Igneous comes from the Latin word for fire. Granite cools slowly underground, so it has big crystals. Basalt forms when lava cools quickly.',E('🌋 → 🪨')),
  B('Sedimentary rock forms from layers of sand, mud and shells, pressed together over a very long time. Sandstone and chalk are sedimentary. Chalk is made from the tiny shells of very small sea life.',layers([['#e8d5a3','sand'],['#c9a86b','mud'],['#efe9dc','shells'],['#b08850','sand']])),
  B('Metamorphic rock is old rock changed by heat and squeezing deep underground. Metamorphic means changed shape. Limestone changes into marble. Mudstone changes into slate.',E('🪨 + 🔥 + ⬇️ → changed rock',34)),
  B('Rocks behave differently. Chalk has tiny gaps, so water soaks into it. Slate and granite have no gaps, so water cannot soak in. Granite is very hard to scratch, but chalk and sandstone are soft and crumble.',lab([['🧽','chalk: soaks'],['🛡️','slate: waterproof'],['💎','granite: hard']])),
  B('Let\'s work one out. Limestone forms from shells that piled up on the sea floor and were pressed together. Ask: how was it made? From pressed layers. So limestone is sedimentary.',E('🐚🐚🐚 → 🪨')),
  TAP('Your turn. Obsidian is a shiny black rock made when lava cools very fast. Ask: how was it made? Which type of rock is it?',E('⚫🌋'),['igneous','sedimentary','metamorphic'],0)],
 items:{
  'Which rock forms when hot magma cools down?':{c:'Ask how it was made: from melted rock.',p:'Ask how it was made. Magma is melted rock, so this rock was once red hot. Which type is named after the Latin word for fire?',r:'Igneous comes from the Latin word for fire. Melted rock cools and hardens into crystals.'},
  'Which rock forms from layers of sand and mud pressed together?':{c:'Ask how it was made: from layers pressed together.',p:['Bits of sand and mud settle in layers, like the mud at the bottom of a puddle. Which type of rock is made of layers?','Careful: metamorphic rock is changed by heat, and igneous rock was once melted.'],r:'Over a long time, layers of sand and mud are squashed by the layers on top, and they glue into rock.'},
  'Which rock forms when other rock is changed by heat and pressure?':{c:'Ask how it was made: old rock that was changed.',p:'This rock started as a different rock, and heat and squeezing changed it. Which type\'s name means changed shape?',r:'Metamorphic means "changed shape". Heat and squeezing deep underground change old rock into new rock.'},
  'Granite is which type of rock?':{c:'Ask how granite was made.',p:'Granite has big, speckled crystals. It formed when magma cooled slowly, deep underground. Which type of rock forms from melted rock?',r:'Granite forms when magma cools slowly underground, which is why it has big, speckled crystals.'},
  'Chalk is which type of rock?':{c:'Ask how chalk was made.',p:'Chalk is made from tiny shells that piled up on the sea floor, layer on layer, and were pressed together. Which type is made from pressed layers?',r:'Chalk is made from the tiny shells of very small sea life that piled up on the sea floor and pressed together.'},
  'Marble is which type of rock?':{c:'Ask how marble was made.',p:'Marble began as limestone. Deep underground, heat and squeezing changed it. Which type is old rock that has been changed?',r:'Marble forms when limestone is heated and squeezed deep underground.'},
  'Sandstone is which type of rock?':{c:'Ask how sandstone was made.',p:['Sandstone is grains of sand pressed and stuck together in layers. Which type is made from pressed layers?','Careful: magma is melted rock, not a type of rock.'],r:'Sandstone is grains of sand pressed and cemented together in layers.'},
  'Slate, used on roofs, is which type of rock?':{c:'Ask how slate was made.',p:'Slate began as mudstone. Deep underground it was heated and squeezed into thin, flat sheets. Which type is old rock that has been changed?',r:'Slate forms when mudstone is heated and squeezed, which makes it split into thin, flat sheets.'},
  'Which rock lets water soak into it?':{c:'Which rock has tiny gaps, like a sponge?',p:'Water can only soak into a rock with tiny gaps in it. Granite, slate and marble have their grains locked tight. Which rock is soft and full of tiny gaps?',r:'Chalk has lots of tiny gaps between its grains, so water can seep into it. It is permeable.'},
  'Why is slate good for roofs?':{c:'What must a roof keep out?',p:['A roof has to keep the rain out. Slate has no gaps, and it splits into thin, flat sheets. What does that mean for the rain?','Careful: a roof that soaked up rain would drip on you.'],r:'Slate has no gaps for water to soak into, and it splits into thin, flat sheets that make neat tiles.'},
  'What is hot liquid rock under the ground called?':{c:'Melted rock has one name underground and another when it comes out.',p:'Melted rock has two names. When it pours out of a volcano, it is lava. What is it called while it is still under the ground?',r:'Rock that has melted deep inside the Earth is called magma. When it comes out of a volcano, we call it lava.'},
  'Which rock is formed from volcanic lava?':{c:'Which of these rocks is igneous?',p:'Rock made from lava is igneous. Chalk and sandstone are made from layers, and marble is changed rock. Which one is left?',r:'Basalt is an igneous rock made when lava cools quickly on the Earth\'s surface.'},
  'Which rock is hardest to scratch?':{c:'Which rock is made of hard crystals locked together?',p:'Soft rocks crumble when you scratch them. Chalk rubs off on your fingers, sandstone grains rub off, and clay is soft and squishy. Which rock is made of hard, locked crystals?',r:'Granite is made of tightly locked, hard crystals, so it is very hard to scratch. Chalk and sandstone crumble easily.'}},
 why:[['How can you tell that a rock is sedimentary?','It is often in layers and may have fossils',['It always glows','It is always black and shiny'],'It is made by layers settling on top of each other, which can bury living things.'],
  ['Why does granite have big crystals?','Its magma cooled slowly, so the crystals had time to grow',['It was pressed together in layers','It was made from tiny shells'],'Granite cooled slowly, deep underground. Slow cooling gives crystals time to grow big.'],
  ['Why would chalk be no good for a roof?','Water soaks into its tiny gaps',['It is far too hard to cut','It is made of melted rock'],'Chalk is soft and full of tiny gaps, so rain would soak in. Slate has no gaps, so it keeps the rain out.'],
  ['Why is marble a metamorphic rock?','It is limestone that was changed by heat and squeezing',['It came out of a volcano','It is made of grains of sand'],'Metamorphic means changed shape. Marble began as limestone and was changed deep underground.']]});

/* ---------- s3foss: fossils and soil ---------- */
KB('K:a-sci:s3foss',{
 lesson:[
  B('A fossil is the remains of a living thing, or the print it left, that has turned to rock. Hard parts like bones, teeth and shells last longest. Soft parts rot away.',E('🦴🐚 → 🪨')),
  B('How a fossil forms: an animal dies, and mud buries it quickly, before it rots or is eaten. More layers press down and turn to rock. Slowly, minerals replace the bones and turn them to stone.',arrow([['🐟','dies'],['🟫','buried in mud'],['🪨','turns to rock']])),
  B('Fossils are found in sedimentary rock, which is made in layers. New layers settle on top of old ones, so the lowest layer was laid down first. Igneous rock was once melted, which would destroy any remains.',layers([['#e8d5a3','newer'],['#c9a86b',''],['#b08850','older']])),
  B('Ammonites are fossils of sea creatures with spiral shells. They died out at the same time as the dinosaurs. If we find a sea fossil on a hill, that rock formed under the sea long ago, and the land was pushed up later.',E('🐚 ⛰️')),
  B('Mary Anning lived in Lyme Regis, in Dorset. She was a famous English fossil hunter. Over 200 years ago, she found the fossils of huge sea reptiles in the cliffs.',E('🦕🔍')),
  B('Soil is made from tiny bits of broken rock mixed with humus. Humus is rotted plants and animals: it is dark and crumbly, and it feeds plants. Earthworms tunnel through soil, mixing it and letting air in.',E('🪨 + 🍂 + 🪱 = 🟫')),
  B('Soils have different grains. Clay soil has tiny grains packed close together, so it holds water. Sandy soil has big grains with gaps between them, so water drains through fast. Silty soil is in between.',lab([['🧱','clay: holds water'],['🏖️','sand: drains fast']])),
  B('Let\'s work one out. A shark\'s tooth is found as a fossil, but no fossil of its skin. Why? Ask: is it hard or soft? Teeth are hard and last. Skin is soft and rots away. So only the tooth became a fossil.',E('🦈🦷')),
  TAP('Your turn. A cliff has three layers: red at the top, grey in the middle, and yellow at the bottom. Ask: which was laid down last? Which layer is the youngest?',layers([['#e57373','red'],['#9e9e9e','grey'],['#fdd835','yellow']]),['the red top layer','the grey middle layer','the yellow bottom layer'],0)],
 items:{
  'What is a fossil?':{c:'Fossils come from things that were once alive.',p:['A fossil was once part of a living thing, like a bone or a shell. Over a very long time, it turned to stone.','Careful: a crystal, soil and a volcano were never alive.'],r:'When a living thing dies and is buried, its hard parts are slowly replaced by minerals and turn into stone.'},
  'In which type of rock are fossils usually found?':{c:'Which rock is made from gentle layers of mud and sand?',p:'To become a fossil, a body must be buried gently in mud and sand. Igneous rock and lava were once melted, and metamorphic rock was heated and squeezed, which would destroy it. Which type is made of layers?',r:'Sedimentary rock forms in gentle layers of mud and sand that can bury and keep bodies. Heat would destroy them in other rocks.'},
  'What helps a fossil to form?':{c:'What stops a dead animal from rotting or being eaten?',p:'A dead animal left out in the open rots or gets eaten, and fire burns it. What could cover it fast and keep it safe?',r:'Mud covers the body quickly, so it is not eaten or rotted away, and the layers can slowly turn it to stone.'},
  'Which part of an animal usually becomes a fossil?':{c:'Which parts are hard enough to last?',p:'Soft parts like skin, eyes and fur rot away quickly. Which parts are hard enough to last a very long time?',r:'Soft parts rot away quickly. Hard parts like bones, teeth and shells last long enough to be turned into stone.'},
  'Who was a famous English fossil hunter from Lyme Regis?':{c:'Who searched the cliffs of Dorset for fossils?',p:'Florence Nightingale was a nurse, Queen Victoria was a queen, and Isaac Newton studied gravity. Who searched the cliffs at Lyme Regis for fossils?',r:'Mary Anning found ichthyosaur and plesiosaur fossils on the cliffs at Lyme Regis over 200 years ago.'},
  'A fossil of a sea creature is found on a hill. What does this tell us?':{c:'Where did that creature live and die?',p:'Sea creatures live and die in the sea. This one\'s fossil is in the rock of the hill. So where was that rock when the creature was buried?',r:'The creature lived in the sea, so the rock it is in must have formed under the sea. Later the land was pushed up.'},
  'What is soil made from?':{c:'Think of what is in a garden: crumbs of rock and old leaves.',p:['Pick up some soil and look closely. You may see tiny grains, like crumbs of stone, and dark bits of old, rotted leaves.','Careful: soil is not only sand, and it is not only water.'],r:'Soil is made from tiny bits of broken rock mixed with humus, which is rotted plants and animals.'},
  'What do we call rotted plant and animal material in soil?':{c:'It is the dark, crumbly part of soil.',p:['When dead leaves rot, they turn dark and crumbly and feed the soil. What is that called?','Careful: magma and lava are melted rock, and pollen is flower dust.'],r:'When leaves and dead animals rot, they become dark, crumbly humus, which feeds plants.'},
  'Which soil holds the most water?':{c:'Which soil has the tiniest grains, packed close?',p:'Water drains away through gaps. Soil with the tiniest grains, packed close together, has the smallest gaps, so water gets stuck. Gravel and pebbles have big gaps.',r:'Clay is made of very tiny grains packed close together, so water gets stuck and drains slowly.'},
  'Which soil lets water drain through fastest?':{c:'Which soil has big grains with gaps between them?',p:['Water runs fast through big gaps. Which soil has big grains with big gaps between them?','Careful: clay and peat hold on to water, and silty soil has smaller grains.'],r:'Sand grains are big, with large gaps between them, so water runs through quickly.'},
  'Which creature mixes and airs the soil?':{c:'Which creature lives under the ground and makes tunnels?',p:'Which of these creatures lives under the ground, making tunnels that let air in?',r:'Earthworms tunnel through the soil, letting air in, and drag dead leaves down to mix in.'},
  'Which is the oldest layer in a cliff of rock layers?':{c:'Which layer was put down first?',p:'Layers build up one on top of another, like a pile of washing. Which one was put down first?',r:'Layers are laid down one on top of another, so the bottom layer was laid down first.'},
  'An ammonite is a fossil of a...':{c:'Look at its shape. What lives in a shell like that?',p:'Look at the fossil: a curled, ridged shell. Trees, birds and flowers have no shells. What kind of animal lives in a shell like that?',r:'Ammonites were sea creatures that lived in spiral shells. They died out with the dinosaurs.'}},
 why:[['Why are fossils not found in igneous rock?','Igneous rock was melted, which would destroy any remains',['Igneous rock is too soft','Animals never lived near volcanoes'],'Igneous rock forms from molten rock, so nothing living could be kept in it.'],
  ['Why do bones become fossils more often than skin?','Bones are hard and last, but skin rots away',['Skin is too heavy to bury','Animals have no skin'],'Soft parts rot before they can turn to stone. Hard bones last long enough.'],
  ['Why does sandy soil dry out quickly after rain?','Its big grains leave big gaps, so water drains away',['Sand soaks up all the water','Sand is too cold for water'],'Water runs through the big gaps between sand grains, so little is held.'],
  ['Why is the bottom layer of a cliff the oldest?','It was laid down first, and newer layers settled on top',['It is the biggest layer','It is closest to the sea'],'Layers pile up one on top of another, so the lowest one was there first.']]});

})();
