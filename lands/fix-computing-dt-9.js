/* audit 7 Dec 2026: fixes for the units in packet computing-dt-9 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:make:cook (Year 6 food safety, knife skills, cooking words, healthy eating) and K:make:scale (Year 6 scaling a recipe). */
(function(){const T=TEACH;if(!T.U['K:make:cook']&&!T.U['K:make:scale'])return;
const V=T.v,A=T.A,esc=T.esc,strip=T.strip;
/* the voice reads words, not emoji or symbols */
const sayClean=t=>strip(t).replace(/(\d+) °C/g,'$1 degrees Celsius').replace(/½ × /g,'a half times ').replace(/\s÷\s/g,' divided by ').replace(/\s×\s/g,' times ').replace(/\s=\s\?/g,' is what?').replace(/\s=\s/g,' is ')
 .replace(/(\d+) g\b/g,(m,n)=>n+(n==='1'?' gram':' grams')).replace(/(\d+) ml\b/g,(m,n)=>n+(n==='1'?' millilitre':' millilitres')).replace(/½ (onion|egg)/g,'half an $1').replace(/½ (carrot|potato)/g,'half a $1')
 .replace(/\p{Extended_Pictographic}️?/gu,'').replace(/→/g,', then').replace(/\s+([:,.!?])/g,'$1').replace(/^[,\s]+/,'').replace(/\s+/g,' ').trim();
const b=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:sayClean(o.say||text)}));
const rv=(text,html,o={})=>b(text,html,Object.assign({reveal:true},o));
/* a lesson TAP: opts[0] is right; the order is shuffled each time the lesson plays */
const tap=(text,html,opts,no)=>()=>{const o=shuf(opts);return{text,say:sayClean(text),html,tap:{opts:o.map(esc),ans:o.indexOf(opts[0]),no:no||'Not that one. Look at the steps again.'}}};
const play=beats=>()=>beats.map(x=>typeof x==='function'?x():x);
const steps=a=>`<div style="text-align:left;font-size:23px;line-height:1.45">${a.map(x=>`<div class="ts">${x}</div>`).join('')}</div>`;
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
/* a fixed understanding question whose options are spoken as words */
const mcw=(say,right,wrong,why)=>()=>{const q=T.mc(say,right,wrong,why)();q.say=sayClean(q.say);q.hear=q.opts.map(sayClean);return q};

/* =========================== K:make:cook =========================== */
if(T.U['K:make:cook']){
const C={
 'What does simmer mean?':{look:'Simmer is a cooking word about how strongly a liquid bubbles. Big, fast, rolling bubbles are boiling. Check each choice: which one describes a pan of liquid bubbling, and how hard?',cue:'Simmer is about how a liquid bubbles. Is it fast and rolling, or small and slow?'},
 'What is the bridge hold?':{look:'The bridge hold is a safe way to hold food while you cut it. Picture a bridge: an arch with a space underneath. Where would the knife go, so it never comes near your fingers?',cue:'Picture a bridge: an arch with space underneath. Where does the knife go?'},
 'What is the claw grip?':{look:'The claw grip keeps your fingertips away from the knife blade. Picture an animal\'s claw: the fingers are curled in. Which choice keeps your fingertips tucked away?',cue:'Picture a claw: fingers curled in. Where do your fingertips go?'},
 'Why use a separate chopping board for raw meat?':{look:'Raw meat can carry germs, and cooking kills them. Now picture cutting salad on the same board straight afterwards. The salad is not cooked. What would happen to the germs?',cue:'Raw meat can carry germs. What if salad went on the same board next?'},
 'How do you know chicken is cooked?':{look:'Being brown on top only tells you about the outside, and one minute in the pan is far too short. The middle of a chicken cooks last. Which choice checks the middle?',cue:'Think about the middle of the chicken, not the outside.'},
 'What does a use-by date tell you?':{look:'Food can have two kinds of date. "Best before" is about taste, so the choice about tasting best is the wrong date. Use-by is the SAFETY date. What does a safety date tell you to do?',cue:'Use-by is the safety date. What should you do after it?'},
 'What does a best-before date tell you?':{look:'Do not mix it up with use-by, which is the safety date. Best before is about quality: how nice the food is. Which choice is about quality?',cue:'Best before is about quality, not safety. What does it tell you about the food?'},
 'In the Eatwell Guide, which two groups should make up most of what we eat?':{look:'Picture the Eatwell plate. The two biggest parts are foods we should eat plenty of every day. The small parts are foods to eat only a little of. Which choice is food to eat plenty of?',cue:'The biggest parts of the Eatwell plate are foods to eat plenty of. Which ones?'},
 'Which is a savoury dish?':{look:'Savoury is the opposite of sweet: salty, cheesy or spicy. Check each dish in turn: is it sweet, or not?',cue:'Savoury is the opposite of sweet. Check each dish.'},
 'When must you wash your hands when cooking?':{look:'Germs on your hands can get into the food. Washing only helps if it happens before the germs reach the food. When could your hands pick up germs while you cook? Is once enough?',cue:'When could germs on your hands get into the food?'},
 'Which of these are good protein foods for vegetarians?':{look:'Vegetarians do not eat meat or fish, so they need protein from other foods. Check each choice: is it full of protein, or mostly sugar and fat?',cue:'Vegetarians eat no meat or fish. Which foods are full of protein?'},
 'Why flavour food with herbs instead of lots of salt?':{look:'Herbs and spices add flavour without salt. So why cut down on salt? Think about your health, not about price or temperature.',cue:'Why eat less salt? Think about your health.'},
 'How cold should a fridge be?':{look:'A fridge must be cold enough to slow germs down. Check each temperature: would it feel cold, warm or hot?',cue:'A fridge slows germs by being cold. Which temperature is really cold?'},
 'What is the safe way to defrost frozen meat?':{look:'While meat thaws, germs can grow fast if it gets warm. Which place keeps the meat cold while it thaws?',cue:'Germs grow fast in warm meat. Where does it stay cold while it thaws?'},
 'What does grilling do?':{look:'Each way of cooking puts the heat in a different place: in water, in a pan of oil, or from a heater. On a grill, where is the heater?',cue:'Where is the heater on a grill?'},
 'What does frying mean?':{look:'Each cooking word tells you what does the cooking: water, oil, or a heater above. Frying happens in a frying pan. What goes in the pan?',cue:'Frying happens in a frying pan. What goes in it?'},
 'What does kneading bread dough do?':{look:'Kneading means pushing, stretching and folding dough with your hands. It adds no heat and no sugar. What does all that stretching do to the bread?',cue:'Kneading stretches the dough. What does that do to the bread?'}};
const cOf=it=>C[strip(it&&it.say||'')]||null;
const cookWalk=it=>{const a=A(it),c=cOf(it);const look=c?c.look:`${strip(it&&it.say||'')} Use the cooking rules: safety first, then healthy eating. Check each choice against them.`;
 return[b(look),rv(`${it&&it.why?it.why+' ':''}So the answer is: ${a}.`)]};
const cookLesson=[
 b('Food can have two dates. A use-by date is about SAFETY: do not eat the food after it, even if it looks fine. A best-before date is about QUALITY: before it, the food is at its nicest.',V.chips(['📅 use-by: safety','📅 best before: quality']),{say:'Food can have two dates. A use-by date is about safety: do not eat the food after it, even if it looks fine. A best-before date is about quality: before it, the food is at its nicest.'}),
 b('Germs from raw meat can make you ill. Wash your hands before you start and after touching raw meat. Use a separate chopping board for raw meat. Keep the fridge at 5 °C or colder, and defrost meat in the fridge, because cold slows germs down.',V.chips(['🧼 wash','🔪 own board','❄️ 5 °C or colder'])),
 b('Cook meat right through. The middle of a chicken cooks last, so check the middle: it must be steaming hot, with no pink meat, and the juices must run clear. Brown on the outside does not prove the middle is cooked.',V.chips(['🍗 check the middle','🌡️ steaming hot'])),
 b('Knife skills. Bridge hold: make an arch with your hand over the food and cut underneath it. Claw grip: curl your fingertips under and slice in front of them, with the knife against your knuckles.',V.chips(['🌉 bridge','🐾 claw'])),
 b('Cooking words. Simmer: liquid bubbling gently, just below boiling. Grill: strong heat from above, so you turn the food over. Fry: cook in a little hot oil in a pan. Knead: stretch and fold bread dough so the bread is light and springy.',steps(['simmer: gentle bubbles','grill: heat from above','fry: hot oil in a pan','knead: stretch the dough'])),
 b('Healthy eating. The Eatwell Guide says fruit and vegetables and starchy foods (bread, rice, pasta, potatoes) should each be just over a third of what we eat. Use herbs and spices instead of lots of salt: too much salt is bad for your heart.',V.chips(['🥦 fruit and veg','🍞 starchy foods','🌿 herbs, not salt'])),
 b('Savoury dishes are not sweet, like soup or a pasta sauce. Vegetarians eat no meat or fish, so they get protein from foods like beans, lentils and eggs.',V.chips(['🥣 savoury','🫘 protein'])),
 b('Now use a rule on a new question. Can you eat a yoghurt the day after its use-by date? Use-by is the safety date, so no: throw it away, even if it looks and smells fine.',V.chips(['📅 use-by has passed','🚫 do not eat it'])),
 tap('Your turn. Where should raw meat go in the fridge? Remember: germs from raw meat must not drip onto food that will not be cooked.',V.big('🥩 Where in the fridge?'),['on the bottom shelf','on the top shelf, above the cake','next to the salad'],'Not that one. Could juice from the meat drip onto other food there?')];
T.fix('K:make:cook',{
 lesson:play(cookLesson),
 walk:cookWalk,
 cue:it=>{const c=cOf(it);return c?c.cue:'Safety first: think about germs. Then think about healthy eating.'},
 why:[
  mcw('Why is "hot all the way through" the test for cooked chicken?','The middle cooks last, so a hot middle means all of it is cooked',['Brown chicken is always safe to eat','Chicken tastes best when it is very hot'],'Heat reaches the middle last. Once the middle is steaming hot, with no pink meat, the germs everywhere have been killed.'),
  mcw('Why does a use-by date matter more than a best-before date?','Use-by is about safety, but best before is only about quality',['Use-by dates are always later','Food past its best-before date must always be thrown away'],'After a use-by date food could make you ill. After a best-before date it may just taste less nice.'),
  mcw('Why should a fridge be kept at 5 degrees Celsius or colder?','Cold slows down the growth of germs',['Cold food cooks faster later','Food tastes sweeter when it is cold'],'Germs grow fast in warm food. Keeping food cold slows them down, so it stays safe for longer.'),
  mcw('Why should salad never go on the board you used for raw chicken?','Salad is not cooked, so germs from the chicken would not be killed',['Salad makes the board blunt','Chicken juice makes salad taste sweet'],'Cooking kills germs. Salad is eaten raw, so any germs from the board would stay on it.'),
  mcw('Why do you turn food over halfway when grilling?','The heat comes from above, so only the top side faces it',['Grills only work on thin food','The bottom side is already cooked'],'A grill\'s heater is at the top. Turning the food lets the other side face the heat.'),
  mcw('Why are beans, lentils and eggs good protein foods for vegetarians?','They are full of protein and are not meat or fish',['They are full of sugar','They have no protein, so they are light'],'Vegetarians eat no meat or fish, so they need other foods rich in protein, like beans, lentils and eggs.'),
  mcw('Why should fruit and vegetables and starchy foods make up most of what we eat?','They give us energy, vitamins and fibre',['They are the sweetest foods','They have the most salt'],'Starchy foods give us energy, and fruit and vegetables give us vitamins and fibre, so the Eatwell Guide makes them the biggest parts.'),
  mcw('Why do we use the bridge hold and the claw grip?','They keep your fingers away from the blade',['They make the knife sharper','They let you cut without looking'],'In both holds your fingertips are out of the knife\'s path, so you can cut safely.')]});
}

/* =========================== K:make:scale =========================== */
if(T.U['K:make:scale']){
/* read the question: "A recipe for P people needs BASE grams|millilitres of FOOD" or "... needs BASE onions|carrots|potatoes", then "How much|How many X for Q person|people?" */
const SING={onion:'onion',onions:'onion',carrot:'carrot',carrots:'carrot',potato:'potato',potatoes:'potato'};const PLUR={onion:'onions',carrot:'carrots',potato:'potatoes'};
const parse=it=>{const s=strip(it&&it.say||'');const m=/A recipe for (\d+) people needs (\d+) (grams|millilitres|onions?|carrots?|potato(?:es)?)(?: of ([a-z ]+))?\. How (?:much|many [a-z]+) for (\d+) (?:person|people)\?/.exec(s);if(!m)return null;
 const p=+m[1],base=+m[2],w=m[3],q=+m[5];const u=w==='grams'?'g':w==='millilitres'?'ml':'';const sing=u?'':SING[w];
 return{p,base,q,u,food:m[4]||PLUR[sing],sing,per:base/p,ans:base*q/p}};
const fq=(x,P)=>P.u?`${x} ${P.u}`:x===0.5?`½ ${P.sing}`:`${x} ${x===1?P.sing:PLUR[P.sing]}`;
const what=P=>P.u?`${fq(P.base,P)} of ${P.food}`:fq(P.base,P);
const scaleWalk=it=>{const P=parse(it);const a=A(it);if(!P)return[b('Find the amount for 1 person first: divide by the number of people the recipe serves. Then multiply by the number of people you are cooking for.'),rv(`${it&&it.why||''} So the answer is: ${a}.`)];
 if(P.q===1)return[
  b(`The recipe serves ${P.p} people and needs ${what(P)}. You want just 1 person's share, so share it equally between ${P.p}. Do not stop at ${fq(P.base,P)}: that is the amount for ${P.p===2?'both':'all '+P.p} people.`,V.big(`${fq(P.base,P)} → ${P.p} equal shares`)),
  b(`Divide: ${fq(P.base,P)} ÷ ${P.p} = ?`,V.big(`${fq(P.base,P)} ÷ ${P.p} = ?`)),
  rv(`${fq(P.base,P)} ÷ ${P.p} = ${fq(P.per,P)}. You are cooking for just 1 person, so that is the amount: there is nothing to multiply. So the answer is: ${a}.`,V.big(`${fq(P.base,P)} ÷ ${P.p} = ${fq(P.per,P)}`))];
 return[
  b(`The recipe serves ${P.p} people and needs ${what(P)}. First find 1 person's share: ${fq(P.base,P)} ÷ ${P.p} = ${fq(P.per,P)}.`,steps([`${fq(P.base,P)} ÷ ${P.p} = ${fq(P.per,P)} for 1 person`])),
  b(`Now multiply by the ${P.q} people you are cooking for: ${fq(P.per,P)} × ${P.q} = ? Do not multiply the whole ${fq(P.base,P)} by ${P.q}: that would be enough for ${P.p*P.q} people.`,steps([`${fq(P.base,P)} ÷ ${P.p} = ${fq(P.per,P)} for 1 person`,`${fq(P.per,P)} × ${P.q} = ? for ${P.q} people`])),
  rv(`${fq(P.per,P)} × ${P.q} = ${fq(P.ans,P)}. So the answer is: ${a}.`,steps([`${fq(P.base,P)} ÷ ${P.p} = ${fq(P.per,P)} for 1 person`,`${fq(P.per,P)} × ${P.q} = ${fq(P.ans,P)} for ${P.q} people`]))]};
const scaleLesson=[
 b('To scale a recipe, first find the amount for ONE person: divide by the number of people the recipe serves. Then multiply by the number of people you are cooking for.',steps(['1. divide: the amount for 1 person','2. multiply: the amount for everyone'])),
 b('Example: a recipe for 3 people needs 240 g of flour, and you are cooking for 5. For 1 person: 240 g ÷ 3 = 80 g.',steps(['240 g ÷ 3 = 80 g for 1 person'])),
 b('Then multiply by the 5 people you are cooking for: 80 g × 5 = 400 g. So 5 people need 400 g of flour.',steps(['240 g ÷ 3 = 80 g for 1 person','80 g × 5 = 400 g for 5 people'])),
 b('If the question asks for just 1 person, stop after dividing. For things you count, ask "how many": 2 eggs for 4 people is ½ an egg each, so 6 people need ½ × 6 = 3 eggs.',steps(['2 eggs ÷ 4 = ½ egg for 1 person','½ egg × 6 = 3 eggs for 6 people']),{say:'If the question asks for just 1 person, stop after dividing. For things you count, ask how many: 2 eggs for 4 people is half an egg each, so 6 people need a half times 6, which is 3 eggs.'}),
 tap('Your turn. A recipe for 2 people needs 120 g of pasta. How much for 5 people? Divide first, then multiply.',V.big('120 g for 2 people → ? for 5 people'),['300 g','600 g','60 g'],'Not that one. First find 1 person: 120 g ÷ 2. Then multiply by 5.')];
T.fix('K:make:scale',{
 lesson:play(scaleLesson),
 walk:scaleWalk,
 cue:it=>{const P=parse(it);if(P&&P.q===1)return `The recipe serves ${P.p}. Share the amount equally between ${P.p} people.`;
  return P?`Divide by ${P.p} to find 1 person's share. Then multiply by ${P.q}.`:'Divide to find 1 person\'s share, then multiply by the number of people.'},
 why:[()=>{/* the same numbers worked three ways: only divide-then-multiply is right */
   for(let k=0;k<40;k++){let it;try{it=T.genFor('K:make:scale')()}catch(e){break}const P=it&&!it.__why&&parse(it);if(!P||P.q===1)continue;
    const right=`${fq(P.base,P)} ÷ ${P.p} = ${fq(P.per,P)}, then ${fq(P.per,P)} × ${P.q} = ${fq(P.ans,P)}`;
    const w1=`${fq(P.base,P)} × ${P.q} = ${fq(P.base*P.q,P)}, so ${P.q} people need ${fq(P.base*P.q,P)}`;
    const w2=`${fq(P.base,P)} ÷ ${P.p} = ${fq(P.per,P)}, so ${P.q} people need ${fq(P.per,P)}`;
    const o=shuf([right,w1,w2]);
    return{say:sayClean(`A recipe for ${P.p} people needs ${what(P)}. Which working gives the right amount for ${P.q} people?`),html:`<div style="font-size:22px">${esc(`${what(P)} for ${P.p} people → ? for ${P.q} people`)}</div>`,opts:o,hear:o.map(sayClean),ans:o.indexOf(right),
     why:`Find 1 person's share first, then multiply by ${P.q}. Multiplying ${sayClean(fq(P.base,P))} straight by ${P.q} makes enough for ${P.p*P.q} people, and stopping after dividing only gives 1 person\'s share.`}}
   return mcw('Why do we divide first when scaling a recipe?','To find the amount for 1 person',['To make the recipe smaller for ever','Because dividing is always right'],'Once you know 1 person\'s share, you can multiply it by any number of people.')()},
  mcw('A recipe for 4 people needs 8 potatoes. Why is "add 2 potatoes" wrong for 6 people?','Each person needs 2 potatoes, so 2 more people need 4 more',['You can never add in a recipe','6 people need fewer potatoes than 4'],'8 divided by 4 is 2 potatoes each. 6 people need 2 times 6, which is 12 potatoes, not 10.'),
  mcw('Why do you only divide when the question asks for 1 person?','Dividing already gives 1 person\'s share',['Multiplying by 1 changes the amount','You should never divide a recipe'],'Dividing by the number the recipe serves gives the amount for 1 person, and multiplying by 1 changes nothing.')]});
}
})();
