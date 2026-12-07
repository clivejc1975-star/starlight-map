/* audit 7 Dec 2026: fixes for the units in packet humanities-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Map Room (aerial, mapdir, kenya) and Time Tower (helpers, mylife, story, oldnew, people, order, events, local).
   Every unit: a lesson that teaches the facts AND the method, a worked example that is not the question she then taps,
   a last-beat TAP on a fresh question (with its question shown), a walk-through about THIS question that stops one step short,
   a reveal with the answer and the reason, a short cue for the hint strip (never the answer), and understanding questions about this unit.
   Question data (reasons, distractors, wording) was corrected in lands/palace.js; each item's explanation (Q.why) is its reason. */
(function(){const T=TEACH;
const strip=T.strip,A=T.A;
/* speech: no emoji or flags read aloud */
const NOEMO=s=>strip(s).replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}⬅-⬇➡]/gu,'').replace(/\s+([.,!?:;])/g,'$1').replace(/:\s*\./g,'.').replace(/\s+/g,' ').trim();
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:NOEMO(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const big=(h,fs=60)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const ansH=Q=>Q&&Array.isArray(Q.opts)&&Q.opts[Q.ans]!=null?`<div class="tv-row" style="font-size:64px">${Q.opts[Q.ans]}</div>`:'';
const tap=(text,html,opts,ans,no)=>({text,say:NOEMO(text),html,tap:{opts,ans,no:no||'Not that one. Have another look!'}});
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const norm=s=>strip(s).toLowerCase().replace(/[^a-z0-9]/g,'');
/* the reveal: the reason, then the answer unless the reason already names it */
const fin=(Q,lead='So the answer is')=>{const a=strip(A(Q)),w=strip(Q.why||'');
 const text=a&&w.toLowerCase().includes(a.toLowerCase())?w:`${w} ${lead}${a?': '+a:' this one'}.`;return rv(text.trim(),ansH(Q))};
/* her own turn at the end of a lesson: the fresh question, shown and spoken, with its own options */
const finalTap=ex=>({text:'Your turn! '+ex.say,say:NOEMO('Your turn! '+ex.say),html:ex.html||'',tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Use the clue, like in the example.'}});
/* a fresh question for the lesson TAP: not an understanding question, and not one the worked example already answers */
const fresh=(key,ex,bad=()=>false)=>{const ok=e=>e&&!e.__why&&Array.isArray(e.opts)&&e.ans>=0&&!bad(e);if(ok(ex))return ex;const g=T.genFor(key);
 for(let i=0;i<60;i++){let e=null;try{e=g&&g()}catch(x){}if(ok(e))return e}return null};
const mcs=T.mcs;

/* =================== MAP ROOM: bird's-eye view (Year 2) =================== */
const CLUEQ={pond:'Look at the colour and the edge. Is the edge round or straight? Are there lane lines?',tree:'Look at the bumpy green circles. What has a round, leafy top?',
 house:'Look at the line across the middle of the red shape. What has a top with two sloping sides?','football pitch':'Look at the green grass, the line across the middle and the circle in the centre.',
 road:'Look at the long grey strip with one dashed line down the middle.','car park':'Look at the rows of white lines. What fits in each space between them?',
 'round table with chairs':'Look at the brown circle. What are the four small squares around it?',car:'Look at the long red shape with a window at each end.',
 bed:'Look at the white shape at one end and the purple cover.',roundabout:'Look where the grey roads meet. What is in the middle?',
 'tennis court':'Look at the line across the middle and the thin lines down the sides.','swimming pool':'Look at the blue water. Are the sides straight? Are there lines across it?'};
const aerK=Q=>Q&&Q.key&&Q.key.startsWith('aer')&&Q.key!=='aerwhy'?Q.key.slice(3):null;
const aerWalk=Q=>{if(Q.key==='aerwhy')return[b('Think of a bird flying high over your house. Where is the bird?',Q.html),
  b('When the bird looks at your house, which part does it see: the roof, the front door or the floor underneath?'),
  rv('The bird is high up and looks down, so it sees the roof. A bird\'s-eye view shows a place from above. A map drawn from above is called a plan. So the answer is: from above.')];
 const k=aerK(Q);return[b('You are looking down from above, so you only see the top of it. Look for a clue.',Q.html),b(CLUEQ[k]||'Look at its shape, its colour, and any lines or marks.'),rv(strip(Q.why)||`It is a ${k}.`,Q.html)]};
T.fix('K:maproom:aerial',{
 lesson:ex=>{const out=[b('A bird\'s-eye view shows a place from above, the way a bird sees it when it flies over. A map drawn like this is called a plan.',big('🦅 ⬇️ 🏠')),
   b('From above you only see the tops of things. A round table looks like a circle.',big('⭕')),
   tap('From above, what do you see of a house?','',['its roof','its front door'],0,'Think: what is on the very top of a house?'),
   b('To work out a picture from above, look for clues: its shape, its colour, and any lines or marks.')];
  const e=fresh('K:maproom:aerial',ex);const w=fresh('K:maproom:aerial',null,x=>!aerK(x)||(e&&x.key===e.key));
  if(w){const k=aerK(w);out.push(b('Let\'s try one together. What is this?',w.html),b(CLUEQ[k]),b(strip(w.why),w.html))}
  if(e)out.push(finalTap(e));return out},
 walk:aerWalk,
 cue:Q=>Q&&Q.__why?'Think about what you see when you look down from above.':Q&&Q.key==='aerwhy'?'Think of a bird flying high over your house. Which part of the house does it see?':CLUEQ[aerK(Q)]||'Look for a clue: its shape, its colour, and any lines or marks.',
 why:mcs([['Why do maps show places from above?','So you can see where everything is',['So they look scary','Because birds draw them'],'From above, nothing is hidden behind anything else, so you can see where every place is and what is next to it.'],
  ['Looking down from above, why does a house look like a rectangle?','You can only see its roof',['It has fallen down','You can see its front door'],'From above you see the top of the house: its roof. The walls and the door are under the roof, out of sight.'],
  ['What is a plan?','A map drawn as if you are looking down from above',['A drawing of the front of a house','A photo taken from the side'],'A plan shows a place from above, like a bird\'s-eye view.']])});

/* =================== MAP ROOM: map directions (Year 2) =================== */
const DTO={north:'towards the top',east:'to the right',south:'towards the bottom',west:'to the left'};
const DAT={north:'at the top',east:'on the right',south:'at the bottom',west:'on the left'};
const DMIS={north:'Careful: north is always at the top of this map, and south is the opposite, at the bottom.',south:'Careful: south is the opposite of north. North is at the top, so south is at the bottom.',
 east:'Careful: east and west are easy to mix up. Going clockwise, Never Eat Shredded Wheat: east comes straight after north, on the right.',west:'Careful: east and west are easy to mix up. Going clockwise, Never Eat Shredded Wheat: west comes last, on the left.'};
const mdD=Q=>(/What is (\w+) of the pond/.exec(Q&&Q.say||'')||[])[1];
T.fix('K:maproom:mapdir',{
 lesson:ex=>{const out=[b('Maps use four directions: north, east, south and west.',big('⬆️N ➡️E ⬇️S ⬅️W',40)),
   b('On most maps north is at the top. East is on the right. South is at the bottom. West is on the left.'),
   b('Remember them going clockwise: Never Eat Shredded Wheat. North, east, south, west.'),
   b('To find what is north, east, south or west of a place: put your finger on that place, then slide it that way. The first thing you reach is the answer.')];
  const e=fresh('K:maproom:mapdir',ex);const w=fresh('K:maproom:mapdir',null,x=>e&&(mdD(x)===mdD(e)||A(x)===A(e)));
  if(w){const d=mdD(w),a=A(w);out.push(b('Let\'s try one together. '+w.say,w.html),b(`Put your finger on the pond. ${cap(d)} is ${DAT[d]}, so slide your finger ${DTO[d]}.`),b(`Your finger reaches the ${a}. So the ${a} is ${d} of the pond.`,w.html))}
  if(e)out.push(finalTap(e));return out},
 walk:Q=>{const d=mdD(Q),a=A(Q);if(!d)return[b('Find the pond, then slide your finger the way the question says.',Q.html),fin(Q)];
  return[b(`Put your finger on the pond, in the middle of the map. ${cap(d)} is ${DAT[d]} on this map.`,Q.html),b(`Slide your finger ${DTO[d]}. Which place do you reach first? ${DMIS[d]}`),
   rv(`Your finger reaches the ${a}. So the ${a} is ${d} of the pond.`,Q.html)]},
 cue:Q=>{const d=mdD(Q);return Q&&Q.__why?'Remember: north at the top, then clockwise, Never Eat Shredded Wheat.':d?`Put your finger on the pond and slide it ${DTO[d]}.`:'Put your finger on the pond and slide it the way the question says.'},
 why:mcs([['The shop is north of the pond. Where is the pond from the shop?','south',['north','east'],'North and south are opposites. If the shop is north of the pond, the pond is south of the shop.'],
  ['Why do maps use north, east, south and west?','So everyone means the same way',['So maps look pretty','Because maps are round'],'If we all use the same four directions, anyone can follow a map and find the way.']])});

/* =================== MAP ROOM: Norfolk and Kenya (Year 2) =================== */
/* the first-miss beats never name a place: they say "the place in England" and "the place in Africa" */
const KP=[[/Equator/,'The Equator is a line round the middle of the Earth. Is the place in England near the middle, or far to the north? What about the place in Africa?'],
 [/snow fall on the streets/,'Snow falls where the winter is cold. Which place has a cold winter?'],
 [/zebras/,'Zebras and giraffes live wild on hot grasslands called savannah. Which place has savannah?'],
 [/seals/,'Seals like cold seas. Which place has a coast on a cold sea?'],
 [/Indian Ocean/,'Think about the coasts. The cold North Sea lies next to England. Where is the warm Indian Ocean: next to England, or next to East Africa?'],
 [/North Sea/,'Think about the coasts. The warm Indian Ocean lies next to East Africa. Which place is by the cold North Sea?'],
 [/tea/,'Tea needs warm weather and lots of rain. Which place is warm all year?'],
 [/sugar beet/,'Sugar beet grows best where it is cool. Which place is cooler?'],
 [/Swahili/,'Swahili is a language of East Africa. Which place is in East Africa?'],
 [/four seasons:/,'Does the place have a cold winter and a warm summer? Or is it warm all year, with rainy and dry seasons?'],
 [/rainy seasons/,'Places near the Equator have no cold winter. Which place is near the Equator?'],
 [/Broads/,'The Broads are in the flat east of England. Which place is in England?'],
 [/mountain/,'High up a mountain it is cold enough for snow. Which place has a very high mountain, and which is flat?'],
 [/villages and towns/,'Think of people in England, then people in Africa. Do people in each place live in villages and towns, and go to school?'],
 [/grow food/,'Think: are there farms in England? Are there farms in Africa too?']];
const KMETH='Ask two questions: is this true of the place in England? Is it true of the place in Africa? If it is true in each place, choose the handshake.';
const kp=Q=>{const s=Q&&Q.say||'';const r=KP.find(([re])=>re.test(s));return r?r[1]:KMETH};
T.fix('K:maproom:kenya',{
 lesson:ex=>{const out=[b('Let\'s compare two places: Norfolk, in the east of England, and Kenya, a country in East Africa.',big('🇬🇧 &nbsp; 🇰🇪')),
   b('Norfolk is flat and has four seasons: spring, summer, autumn and winter. Its coast is on the cold North Sea, and seals rest on its beaches. Farmers grow wheat and sugar beet. The Broads are rivers and lakes in Norfolk.'),
   b('Kenya is on the Equator. Its low land is warm or hot all year. Instead of four seasons it has rainy seasons and dry seasons. Its coast is on the warm Indian Ocean.'),
   b('Kenya has savannah grasslands with zebras and giraffes, farms that grow tea, and Mount Kenya, a mountain so high that it has snow on top. Many people speak Swahili and English.'),
   b('Some things are true in both places: people live in villages and towns, go to school and work, and farmers grow food.'),
   b('To answer, ask two questions: is it true of Norfolk? Is it true of Kenya? If it is true of both, choose both.'),
   b('Let\'s try one together. Where could you see wild elephants?',big('🐘')),
   b('Is it true of Norfolk? No: Norfolk has no wild elephants. Is it true of Kenya? Yes: elephants live wild on the savannah.'),
   b('So the answer is Kenya.',big('🇰🇪'))];
  const e=fresh('K:maproom:kenya',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>[b(kp(Q),Q.html),b(KMETH),fin(Q)],
 cue:Q=>Q&&Q.__why?'Think about the Equator, the seasons and the mountain.':kp(Q),
 why:mcs([['Why is the low land in Kenya hot all year?','It is near the Equator, where the sun is high all year',['It is near the North Pole','It is in the sea'],'Near the Equator the sun is high in the sky all year round, so low places there stay hot. High mountains, like Mount Kenya, are still cold at the top.'],
  ['Mount Kenya is near the Equator. Why does it have snow on top?','High up a mountain it is very cold',['Snow blows there from England','It is winter there all year'],'The higher you go up a mountain, the colder it gets. The top of Mount Kenya is so high that it is icy all year.'],
  ['When should you choose "both"?','When it is true of Norfolk and true of Kenya',['When you are not sure','When it is about animals'],'Both means each of the two places. Check Norfolk, then check Kenya. If it is true of each one, the answer is both.']])});

/* =================== TIME TOWER: people who help us (Reception) =================== */
const HP={'Who puts out fires?':'The clue is fires. Who comes in a fire engine with a big hose?','Who helps you when you are poorly?':'The clue is poorly. Who do you go and see at the surgery when you feel ill?',
 'Who looks after poorly animals?':'The clue is animals. Who is like a doctor, but for pets and farm animals?','Who keeps people safe and finds lost children?':'The clue is lost children. Who wears a uniform and helps you find your grown-up if you get lost?',
 'Who brings letters to your house?':'The clue is letters. Who carries a big bag of post from house to house?','Who helps you learn at school?':'The clue is school. Who reads stories and helps the children in your class?',
 'Who looks after your teeth?':'The clue is teeth. Who checks inside your mouth with a little mirror?','Who grows food on a farm?':'The clue is farm. Who drives a tractor and plants seeds in the fields?',
 'Who keeps swimmers safe at the beach?':'The clue is swimmers. Who watches the sea from a tall chair, by a red and yellow flag?','Who builds houses?':'The clue is houses. Who lays bricks and wears a hard hat?',
 'Who bakes bread?':'The clue is bread. Who gets up early to work at a hot oven?','Who drives the ambulance?':'The clue is ambulance. Who rushes to help people who are hurt, in a green uniform?'};
const HJOBS=[['a firefighter','A firefighter puts out fires.'],['a doctor','A doctor helps poorly people.'],['a vet','A vet helps poorly animals.'],['a police officer','A police officer keeps us safe.'],['a postman or postwoman','A postman or postwoman brings letters.'],['a teacher','A teacher helps us learn.'],['a dentist','A dentist looks after teeth.'],['a farmer','A farmer grows food.'],['a lifeguard','A lifeguard keeps swimmers safe.'],['a builder','A builder builds houses.'],['a baker','A baker bakes bread.'],['a paramedic','A paramedic drives the ambulance.']];
const hp=Q=>HP[Q&&Q.say]||'Listen for the job. Then think: who does that job?';
T.fix('K:time:helpers',{
 lesson:ex=>{const out=[b('Lots of people help us every day. Each helper has a job.',big('🧑‍🚒 🧑‍⚕️ 🐾 👮 📮 🧑‍🏫',52)),
   b('To find the helper: listen for the job, then think who does that job.'),
   b('Let\'s try one together. Who mends cars?',big('🚗 🔧')),b('The job is mending cars. Who works in a garage with tools, fixing cars?'),b('A mechanic mends cars. So the answer is a mechanic.',big('🧑‍🔧'))];
  const e=fresh('K:time:helpers',ex);
  /* the jobs, without the one her own turn asks about (she works that one out from its clue) */
  const jobs=HJOBS.filter(([n])=>!e||n!==A(e)).map(x=>x[1]);out.splice(1,0,b(jobs.slice(0,5).join(' ')),b(jobs.slice(5).join(' ')));
  if(e)out.push(finalTap(e));return out},
 walk:Q=>[b(hp(Q)),b('Now look at each helper and say their job. Which one does this job?'),fin(Q)],
 cue:Q=>Q&&Q.__why?'Think about what each helper does to keep us safe.':hp(Q),
 why:mcs([['If you see a fire, what should you do?','Get out, stay out and tell a grown-up',['Hide under the bed','Try to put it out yourself'],'Get out of the building fast and tell a grown-up. A grown-up calls 999, and firefighters come to put the fire out.'],
  ['Why does a firefighter wear a helmet and a thick coat?','To stay safe from heat and falling things',['To look smart','To keep dry in the rain'],'Fires are very hot, and bits can fall down. The helmet and the thick coat protect the firefighter.'],
  ['Why do we need a vet as well as a doctor?','A vet knows how to make animals better',['Vets are cheaper','Doctors do not like animals'],'Animals have different bodies from people, so a vet learns how to care for them.']])});

/* =================== TIME TOWER: my life (Reception) =================== */
const isBaby=Q=>/when you were a baby/.test(Q&&Q.say||'');
T.fix('K:time:mylife',{
 lesson:ex=>{const out=[b('You have grown and changed since you were a baby!',big('👶 ➡️ 🧒')),
   b('A tiny baby cannot walk, talk or hold a pencil yet. Grown-ups have to feed babies, carry them and change them.'),
   b('As you grow, you learn to do lots of new things. To answer, ask: could a tiny baby do this?'),
   b('Let\'s try one together. Which did you do as a baby: sleep a lot in the day, or put on your own shoes?',big('😴 &nbsp; 👟')),
   b('Could a tiny baby put on shoes? No: a baby cannot even sit up at first. Could a tiny baby sleep a lot in the day? Yes!'),
   b('So, as a baby, you slept a lot in the day.',big('😴'))];
  const e=fresh('K:time:mylife',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>isBaby(Q)?[b('Think of a tiny baby. A baby cannot walk, talk or hold a pencil yet. It needs grown-ups to do lots of things for it.'),b('Look at each picture and ask: could a tiny baby do this?'),fin(Q)]
  :[b('Look at each picture and ask: could a tiny baby do this? A baby cannot walk, talk or hold a pencil yet.'),b('Find the one a baby could NOT do. That is something you learned as you grew.'+(T.choices(Q).includes('crawl')?' Careful: you can still crawl, but babies crawl too, so crawling is not new.':'')),fin(Q)],
 cue:Q=>Q&&Q.__why?'Think about what a tiny baby can and cannot do.':isBaby(Q)?'Ask about each one: could a tiny baby do this?':'Find the one a tiny baby could NOT do.',
 why:mcs([['Why can a baby not ride a scooter?','A baby cannot stand and balance yet',['Scooters are for dogs','A baby is too tall'],'To ride a scooter you stand and balance. Babies have not learned to stand or balance yet.'],
  ['Why do babies drink milk instead of eating dinner like you?','They cannot chew food yet',['They do not like dinner','Milk is only for babies'],'Young babies have no teeth and cannot chew yet, so milk is their food.'],
  ['How do you know you have grown since you were a baby?','You can do things a baby cannot',['You still wear nappies','You are smaller now'],'As you grow, you learn new things, like running, talking and writing your name.']])});

/* =================== TIME TOWER: stories from long ago (Reception) =================== */
const NR={'a phone':'A phone needs electricity.','a television':'A television needs electricity.','a computer':'A computer needs electricity.','an electric light':'An electric light needs electricity.','a car':'A car has an engine.','an aeroplane':'An aeroplane has engines.'};
const LR={'a castle with knights':'Knights lived in castles long, long ago.','candles for light':'Candles need no electricity: people lit them with a flame.','a horse and carriage':'A horse and carriage needs no engine: the horse pulls it.','a feather pen':'A feather pen needs no electricity: you dip it in ink.','a king on a throne':'Stories from long ago often have a king on a throne.','a knight with a sword':'Knights with swords lived long, long ago.'};
const stOld=Q=>/^sttrue/.test(Q&&Q.key||'');
T.fix('K:time:story',{
 lesson:ex=>{const out=[b('Long, long ago there was no electricity and there were no engines.',big('🏰 👑 🕯️')),
   b('People lit their homes with flames, and walked or used animals to travel. Kings and knights lived in castles.'),
   b('Today we have lots of things that need electricity or an engine. People long, long ago did not have them.',big('🔌 ⚙️')),
   b('To decide, ask: does it need electricity or an engine? If it does, people long, long ago did not have it.'),
   b('Let\'s try one together. Which would you see in a story from long, long ago: a games console, or a bow and arrow?',big('🎮 &nbsp; 🏹')),
   b('A games console needs electricity. A bow and arrow needs no electricity and no engine.'),
   b('So a bow and arrow is from long, long ago.',big('🏹'))];
  const e=fresh('K:time:story',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>{const a=A(Q);if(stOld(Q))return[b('Long, long ago there was no electricity and there were no engines. So there were no phones, cars, televisions or electric lights.'),b('Look at each picture and ask: does it need electricity or an engine? Which one could people have long, long ago?'),rv(`${LR[a]?LR[a]+' ':''}So the answer is: ${a}.`,ansH(Q))];
  const t=`${NR[a]?NR[a]+' ':''}${strip(Q.why)} So the answer is: ${a}.`;
  return[b('Long, long ago there was no electricity and there were no engines.'),b('Look at each picture and ask: does it need electricity or an engine? That is the one people did NOT have.'),rv(t,ansH(Q))]},
 cue:Q=>Q&&Q.__why?'Think: long, long ago there was no electricity and there were no engines.':stOld(Q)?'Does it need electricity or an engine? People long ago had neither.':'Find the one that needs electricity or an engine.',
 why:mcs([['Why were there no phones long ago?','They had not been invented yet',['People did not like talking','Phones were too big to carry'],'Phones need electricity, and nobody had invented them yet. The first telephone was made about 150 years ago.'],
  ['How can you tell something was not around long, long ago?','It needs electricity or an engine to work',['It is very big','It is brown'],'Long, long ago there was no electricity and there were no engines. So anything that needs them came later.']])});

/* =================== TIME TOWER: long ago and now (Year 1) =================== */
const ON={'☎️':'the old phone','📱':'the smartphone','🕯️':'the candle','💡':'the light bulb','🐴':'the horse','🚗':'the car','🚂':'the steam train','🚄':'the fast electric train','✉️':'the letter','📧':'the email','📻':'the radio'};
const OCL=[[['☎️','📱'],'One phone has a curly wire and a dial. The other has a screen and fits in a pocket.'],[['🕯️','💡'],'One light uses a flame. The other needs electricity.'],
 [['🐴','🚗'],'One needs no engine at all. The other has an engine.'],[['🚂','🚄'],'One train puffs out steam and smoke. The other is long, smooth and very fast.'],
 [['✉️','📧'],'One is written on paper and carried to you. The other is sent on a computer or a phone.'],[['📻','📱'],'One is a box with dials that only plays sound. The other has a screen and does lots of jobs.']];
const oe=Q=>(Q&&Q.opts||[]).map(strip);
const ocl=Q=>{const o=oe(Q);const r=OCL.find(([p])=>p.every(x=>o.includes(x)));return r?r[1]:'Look at both. What does each one use: a flame, a horse, a wire, paper, or a screen?'};
const older=Q=>/older\?/.test(Q&&Q.say||'');
T.fix('K:time:oldnew',{
 lesson:ex=>{const out=[b('Things change over time. Some things we use are new. Others are much older.',big('🕯️ ➡️ 💡')),
   b('Look for clues. Old things often use flames, horses, wires, dials or paper. Newer things are often smaller and faster, with screens and electric power.'),
   b('Let\'s try one together. Which way to tell the time is older: a sand timer, or a watch?',big('⌛ &nbsp; ⌚')),
   b('The sand timer just uses falling sand: no battery and no screen. The watch has tiny parts inside, and often a battery.'),
   b('So the sand timer is older. People used sand timers hundreds of years ago.',big('⌛'))];
  const e=fresh('K:time:oldnew',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>{const a=A(Q),o=older(Q);const t=`${strip(Q.why)} So the ${o?'older':'newer'} one is ${ON[a]||'this one'}: ${a}.`;
  return[b(ocl(Q),Q.html),b(o?'Which one is older? Flames, horses, wires, dials and paper are clues for older.':'Which one is newer? Screens, engines and electric power are clues for newer.'),rv(t,ansH(Q))]},
 cue:Q=>Q&&Q.__why?'Think about the clues: flames, horses, wires and paper are older; screens are newer.':older(Q)?'Look for clues: a flame, a horse, a wire, a dial or paper usually means older.':'Look for clues: a screen, an engine or electric power usually means newer.',
 why:mcs([['Why do we use light bulbs now, not candles?','Light bulbs are brighter and safer',['Candles were too big','Candles are new'],'An electric light is brighter than a candle, and it has no flame that could start a fire.'],
  ['How can you tell an old phone from a new one?','An old phone has a wire and a dial',['An old phone is pink','An old phone fits in your pocket'],'Old phones were joined to the wall by a wire, and you turned a dial to call. New phones have screens.'],
  ['Do people still send letters today?','Yes, but letters are much older than emails',['No, letters stopped long ago','No, letters are new'],'People have sent letters for hundreds of years, and they still do. Emails are much newer.']])});

/* =================== TIME TOWER: famous people (Year 1) =================== */
const PP=[[/lamp/,'The clue words are hurt soldiers and a lamp at night. Which nurse do you remember carrying a lamp?'],[/Jamaica/,'The clue word is Jamaica. Which nurse came from Jamaica?'],
 [/Moon/,'The clue word is Moon. Who was the astronaut who stepped onto the Moon?'],[/aeroplane/,'The clue word is aeroplane. Think back: who flew the first one with an engine, in 1903?'],
 [/diary/,'The clue word is diary. Who wrote down what he saw in 1666?'],[/lighthouse/,'The clue words are lighthouse and storm. Who rowed a boat out to a shipwreck?']];
const pp=Q=>{const s=Q&&Q.say||'';const r=PP.find(([re])=>re.test(s));return r?r[1]:'Listen for the clue word. Then think: who is that person?'};
T.fix('K:time:people',{
 lesson:ex=>{const out=[b('Some people from the past are famous for brave or clever things.',big('👩‍⚕️ 👩🏾‍⚕️ 👨‍🚀 ✈️ 📔 🚣‍♀️',52)),
   b('Florence Nightingale and Mary Seacole were nurses who cared for hurt soldiers. Florence carried a lamp at night. Mary came from Jamaica.'),
   b('Neil Armstrong was the first person to walk on the Moon. The Wright brothers flew the first aeroplane with an engine.'),
   b('Samuel Pepys wrote a diary about the Great Fire of London. Grace Darling rowed out in a storm to save people from a shipwreck.'),
   b('To answer, listen for the clue word, like Moon, lamp or diary. Then think: who is that person?'),
   b('Let\'s try one together. Who was called the Lady with the Lamp?',big('🕯️')),
   b('The clue word is lamp. Which nurse checked on the soldiers at night, carrying a lamp?'),
   b('Florence Nightingale. The soldiers called her the Lady with the Lamp.',big('👩‍⚕️'))];
  const e=fresh('K:time:people',ex,x=>A(x)==='Florence Nightingale');if(e)out.push(finalTap(e));return out},
 walk:Q=>{const a=A(Q);const f=fin(Q);if(a==='Florence Nightingale'||a==='Mary Seacole'){f.text+=' Remember: both were nurses. Florence carried a lamp; Mary came from Jamaica.';f.say=NOEMO(f.text)}
  return[b(pp(Q),Q.html),b('Say each name. Which person did that?'),f]},
 cue:Q=>Q&&Q.__why?'Think about what each person did that made them famous.':pp(Q),
 why:mcs([['Why is Florence Nightingale remembered?','She cared for hurt soldiers and made hospitals cleaner',['She flew a plane','She walked on the Moon'],'She nursed hurt soldiers and made their hospital cleaner, so fewer of them died. She also started a school to train nurses.'],
  ['Why is Grace Darling remembered?','She rowed out in a storm to save people',['She wrote a famous diary','She built the first aeroplane'],'In 1838 Grace Darling and her father rowed through a storm to rescue people from a shipwreck. It was very brave.'],
  ['How do we know what Samuel Pepys saw in 1666?','He wrote it in his diary',['He made a video','He sent an email'],'Pepys wrote about the Great Fire in his diary. People still read it today.']])});

/* =================== TIME TOWER: what came first? (Year 2, tap in order) =================== */
const OS={'🔥,✈️,🚀,👧':[['Great Fire, 1666','First aeroplane, 1903','Moon landing, 1969','You were born!'],'Read the years on the cards. The smallest year number is the longest ago. You were born after all of them.'],
 '🐴,🚂,🚗,🚀':[['horse','steam train','car','space rocket'],'Which one has no engine at all? Then, of the ones with engines, which came first?'],
 '🕯️,💡':[['candle','light bulb'],'Which one uses a flame, and which one needs electricity?'],
 '☎️,📱':[['old phone','smartphone'],'Which phone has a wire and a dial, and which has a screen?'],
 '🐴,🚲,🚗':[['horse','bicycle','car'],'Which one has no wheels? Which has wheels but no engine?']};
const osOf=Q=>{const k=(Q&&Q.key||'').replace(/^ord/,'');return OS[k]?{items:k.split(','),labels:OS[k][0],clue:OS[k][1]}:null};
T.fix('K:time:order',{
 lesson:ex=>{const out=[b('We can put things in order, from long ago to now. The oldest goes first, and the newest goes last.',big('⏳')),
   b('Clues help. Things with no engine and no electricity are often the oldest. If a card has a year, the smallest year is the longest ago.'),
   b('Let\'s try one together: a letter, an email and a telephone. Which is the oldest?',big('📧 &nbsp; ✉️ &nbsp; ☎️')),
   b('A letter needs only paper and a pen, so letters are the oldest. A telephone needs a wire and electricity. An email needs a computer, so it is the newest.'),
   b('So the order is: letter, then telephone, then email.',big('✉️ ➡️ ☎️ ➡️ 📧'))];
  let s=osOf(ex);if(!s){const g=T.genFor('K:time:order');for(let i=0;i<20&&!s;i++){try{s=osOf(g())}catch(x){}}}
  if(s){const idx=s.items.map((_,i)=>i).sort(()=>Math.random()-.5);out.push(tap('Your turn! Which of these is the oldest?','',idx.map(i=>`${s.items[i]} ${s.labels[i]}`),idx.indexOf(0),'Not that one. Use the clues: which is the longest ago?'))}
  return out},
 walk:Q=>{const s=osOf(Q);if(!s)return[b('Find the oldest first. Things with no engine and no electricity are oldest.'),b('Then tap the oldest one that is left, and keep going until you reach now.'),rv(strip(Q.why))];
  const shown=s.labels.slice().sort();const t=`The order is: ${s.labels.join(', then ')}. ${strip(Q.why)}`;
  return[b(`You have: ${shown.join(', ')}. Find the oldest first. ${s.clue}`),b('Tap the oldest one. Then tap the oldest one that is left, and keep going until you reach now.'),rv(t,big(s.items.join(' ➡️ '),52))]},
 cue:Q=>{const s=osOf(Q);return Q&&Q.__why?'From long ago to now: the oldest goes first.':s?s.clue:'Find the oldest first, then the oldest one that is left.'},
 why:mcs([['When we put things in order from long ago to now, what goes first?','the oldest',['the newest','the biggest'],'From long ago to now means we start with the oldest thing and finish with the newest.'],
  ['The Great Fire was in 1666. The first aeroplane flew in 1903. Which happened first?','the Great Fire',['the first aeroplane','they happened at the same time'],'1666 is a smaller number than 1903, so the Great Fire happened longer ago.']])});

/* =================== TIME TOWER: famous events (Year 2) =================== */
const EV=[[/Where did it start/,'The fire began early in the morning in a shop on Pudding Lane. Think: what did that shop make in its hot oven?',''],
 [/spread/,'Think about what the houses were made of, and how close together they were. Think about the weather that summer too.','Rain or snow would have helped to put it out, and brick walls do not burn easily.'],
 [/fight fires/,'In 1666 there were no taps, no hoses and no modern machines. How could people carry water to a fire?','Helicopters and fire extinguishers were invented hundreds of years later.'],
 [/Pepys/,'Think about 1666. Which of these did people even have back then?','Teddy bears, televisions and bikes had not been invented in 1666.'],
 [/Moon/,'Think: the Moon is far away, out in space, where there is no air. Which of these can fly up into space?','Aeroplanes and balloons need air to fly, and trains run on tracks.'],
 [/1903/,'Think: a plane must be very light to fly. Which of these is light, and could be made into wings?','Bricks are far too heavy, ice melts, and sweets would break.']];
const ev=Q=>{const s=Q&&Q.say||'';return EV.find(([re])=>re.test(s))||[null,'Listen for the year or the clue word. Then think back to that event.',''] };
T.fix('K:time:events',{
 lesson:ex=>{const out=[b('Let\'s remember some famous events from long ago.',big('🔥 ✈️ 🚀')),
   b('In 1666 the Great Fire of London began early one morning in a bakery on Pudding Lane.',big('🍞🔥')),
   b('The houses were wooden and close together, the summer had been hot and dry, and a strong wind blew. The fire spread fast and burned for four days.'),
   b('People fought it with leather buckets of water, and pulled houses down with hooks. There were only a few small fire engines, pumped by hand. Samuel Pepys wrote about the fire in his diary, and buried his cheese and wine to keep them safe.'),
   b('In 1903 the Wright brothers flew the first aeroplane with an engine, made of wood and cloth. In 1969 a huge rocket took astronauts to the Moon.',big('✈️ &nbsp; 🚀🌕')),
   b('To answer, listen for the year or the clue word. Then think back to that event.'),
   b('Let\'s try one together. How long did the Great Fire burn?'),
   b('The clue is the Great Fire. Think back: it began early one morning, spread fast, and kept burning day after day.'),
   b('It burned for about four days, from Sunday to Thursday.')];
  const e=fresh('K:time:events',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>{const[,p,m]=ev(Q);const f=fin(Q);if(m){f.text=`${strip(Q.why)} ${m} So the answer is: ${strip(A(Q))}.`;f.say=NOEMO(f.text)}
  return[b(p),b('Look at each picture and say its name. Which one fits?'),f]},
 cue:Q=>Q&&Q.__why?'Think back to what happened, and why.':ev(Q)[1],
 why:mcs([['Why did people pull houses down during the Great Fire?','To make gaps the fire could not jump across',['To build new houses','To find buried treasure'],'With the houses gone there was nothing to burn in the gap, so the fire could not spread across it.'],
  ['How do we know so much about the Great Fire?','People like Samuel Pepys wrote about it',['Someone filmed it','It happened last year'],'Samuel Pepys wrote what he saw in his diary. There were no cameras in 1666.'],
  ['Why was the first aeroplane made of light things like wood and cloth?','Heavy things are hard to lift into the air',['Wood looks nice','Metal had not been invented'],'A plane has to lift itself into the air, so it must be light. Wood and cloth are light and strong.']])});

/* =================== TIME TOWER: Norfolk and Suffolk long ago (Year 2) =================== */
const LP=[[/queen of the Iceni/,'The clue words are queen, Iceni and Romans. Think back to the queen who led a big fight against the Romans.'],
 [/admiral/,'The clue word is admiral. An admiral is in charge of a navy\'s ships. Which famous sailor came from Norfolk?'],
 [/nurse/,'The clue words are nurse, Swardeston and the First World War. Which nurse came from Norfolk?'],
 [/Sutton Hoo/,'The clue words are Sutton Hoo and buried. Think back: what was found there, with a famous helmet?'],
 [/Cathedral/,'The clue is nearly a thousand years ago. Who came to England in 1066 and built great stone churches and castles?'],
 [/Stone Age/,'The clue words are Stone Age. What did Stone Age people need to make sharp tools?'],
 [/Happisburgh/,'The clue is the beach at Happisburgh. Think back: what did the waves uncover there, left by early people?'],
 [/Seahenge/,'The clue is in the name: Seahenge. A henge is a ring. What was this ring made of?'],
 [/royal family/,'The clue words are Norfolk and royal family. Which of these homes is in Norfolk?'],
 [/sea battle/,'The clue words are sea battle and 1805. Which of these battles was fought at sea?'],
 [/Who were the Iceni/,'The clue word is Iceni. Think back to Boudica\'s people. When and where did they live?'],
 [/Column/,'The clue is Nelson\'s great sea battle. The square with his column is named after it.']];
const lp=Q=>{const s=Q&&Q.say||'';const r=LP.find(([re])=>re.test(s));return r?r[1]:'Listen for the clue words. Then think back to who or what they go with.'};
T.fix('K:time:local',{
 lesson:ex=>{const out=[b('Norfolk and Suffolk have exciting history!',big('⚔️ ⚓ 👑')),
   b('Stone Age people dug for flint at Grime\'s Graves, and footprints of very early people were found on the beach at Happisburgh. About 4,000 years ago people built Seahenge, a ring of wooden posts.'),
   b('The Iceni lived in Norfolk when the Romans came. Their queen, Boudica, fought the Romans. Later, an Anglo-Saxon king was buried in a ship at Sutton Hoo, and the Normans began Norwich Cathedral nearly a thousand years ago.'),
   b('Horatio Nelson was born in Norfolk. He became an admiral and won the Battle of Trafalgar in 1805. Nelson\'s Column is in Trafalgar Square, London.'),
   b('Edith Cavell, a nurse from Norfolk, helped soldiers from both sides in the First World War. The royal family has a country home at Sandringham.'),
   b('To answer, listen for the clue words, like Iceni, admiral or Stone Age. Then think back to who or what they go with.'),
   b('Let\'s try one together. Who did Boudica and the Iceni fight?'),
   b('The clue words are Boudica and Iceni. Think back to their big fight, nearly 2,000 years ago.'),
   b('They fought the Romans, who had come to rule Britain.')];
  const e=fresh('K:time:local',ex,x=>/Iceni|Boudica/.test(x.say));if(e)out.push(finalTap(e));return out},
 walk:Q=>[b(lp(Q),Q.html),b('Read each answer. Which one fits the clue?'),fin(Q)],
 cue:Q=>Q&&Q.__why?'Think back to what these people from Norfolk and Suffolk did.':lp(Q),
 why:mcs([['Why did Stone Age people dig for flint?','To make sharp tools',['To make sweets','To build cars'],'Flint can be chipped into sharp edges, so it made good tools.'],
  ['Why is there a statue of Nelson on a tall column in London?','To remember him and his great sea battle',['Because he built London','Because he was a king'],'Nelson won the Battle of Trafalgar in 1805 but died there, so people built Nelson\'s Column to remember him.'],
  ['How do we know about Stone Age people in Norfolk?','They left things behind, like footprints and flint mines',['They wrote books','They made films'],'Stone Age people could not write, so we learn about them from what they left: tools, mines and footprints.']])});
})();
