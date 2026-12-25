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
 house:'Look at the line across the middle of the red shape. What has a top with two sloping sides?','football pitch':'Look at the green grass. Look at the line and the circle.',
 road:'Look at the long grey strip with a line on it.','car park':'Look at the rows of white lines. What fits in each space between them?',
 'round table with chairs':'Look at the brown circle. What are the four small squares around it?',car:'Look at the long red shape. See the windows at each end.',
 bed:'Look at the white end and the purple cover.',roundabout:'Look where the grey roads meet. What is in the middle?',
 'tennis court':'Look at the line across the middle.','swimming pool':'Look at the blue water. Are the sides straight? Are there lines across it?'};
const aerK=Q=>Q&&Q.key&&Q.key.startsWith('aer')&&Q.key!=='aerwhy'?Q.key.slice(3):null;
const aerWalk=Q=>{if(Q.key==='aerwhy')return[b('Think of a bird flying high over your house. Where is the bird?',Q.html),
  b('A bird flies over your house. Which part does it see?'),
  rv('The bird is high up. It looks down. It sees the roof. So it sees the house from above.')];
 const k=aerK(Q);return[b('You look down, so you see the top of it.',Q.html),b(CLUEQ[k]||'Look at its shape, its colour, and any lines or marks.'),rv(strip(Q.why)||`It is a ${k}.`,Q.html)]};
T.fix('K:maproom:aerial',{
 lesson:ex=>{const out=[b('A bird looks down from the sky. It sees things from above. A map like this is a plan.',big('🦅 ⬇️ 🏠')),
   b('From above you only see the tops of things. A round table looks like a circle.',big('⭕')),
   tap('From above, what do you see of a house?','',['its roof','its front door'],0,'Think: what is on the very top of a house?'),
   b('To work out a picture from above, look for clues: its shape, its colour, and any lines or marks.')];
  const e=fresh('K:maproom:aerial',ex);const w=fresh('K:maproom:aerial',null,x=>!aerK(x)||(e&&x.key===e.key));
  if(w){const k=aerK(w);out.push(b('Let\'s try one together. What is this?',w.html),b(CLUEQ[k]),b(strip(w.why),w.html))}
  if(e)out.push(finalTap(e));return out},
 walk:aerWalk,
 cue:Q=>Q&&Q.__why?'Think about what you see when you look down from above.':Q&&Q.key==='aerwhy'?'Think of a bird flying high over your house. Which part of the house does it see?':CLUEQ[aerK(Q)]||'Look for a clue: its shape, its colour, and any lines or marks.',
 why:mcs([['Where do you look from in a map?','from above',['from the side','from under'],'From above you can see where all the places are.'],
  ['A bird looks down on a house. What does it see?','the roof',['the door','the floor'],'The roof is on top. The door is on the side.'],
  ['What does a plan show?','a place from above',['a place from the side','the front of a house'],'A plan is a map. You see it like a bird does.']])});

/* =================== MAP ROOM: map directions (Year 2) =================== */
const DTO={north:'towards the top',east:'to the right',south:'towards the bottom',west:'to the left'};
const DAT={north:'at the top',east:'on the right',south:'at the bottom',west:'on the left'};
const DMIS={north:'North is at the top. South is at the bottom.',south:'Careful: south is the opposite of north. North is at the top, so south is at the bottom.',
 east:'Go round from the top: Never Eat Shredded Wheat. East is on the right.',west:'Careful: do not mix up east and west. West is on the left.'};
const mdD=Q=>(/What is (\w+) of the pond/.exec(Q&&Q.say||'')||[])[1];
T.fix('K:maproom:mapdir',{
 lesson:ex=>{const out=[b('Maps use four directions: north, east, south and west.',big('⬆️N ➡️E ⬇️S ⬅️W',40)),
   b('North is at the top. East is on the right. South is at the bottom. West is on the left.'),
   b('Remember them going clockwise: Never Eat Shredded Wheat. North, east, south, west.'),
   b('Put your finger on the place. Slide it that way. What do you get to first?')];
  const e=fresh('K:maproom:mapdir',ex);const w=fresh('K:maproom:mapdir',null,x=>e&&(mdD(x)===mdD(e)||A(x)===A(e)));
  if(w){const d=mdD(w),a=A(w);out.push(b('Let\'s try one together. '+w.say,w.html),b(`Put your finger on the pond. ${cap(d)} is ${DAT[d]}. Slide it ${DTO[d]}.`),b(`Your finger reaches the ${a}. So the ${a} is ${d} of the pond.`,w.html))}
  if(e)out.push(finalTap(e));return out},
 walk:Q=>{const d=mdD(Q),a=A(Q);if(!d)return[b('Find the pond, then slide your finger the way the question says.',Q.html),fin(Q)];
  return[b(`Put your finger on the pond. ${cap(d)} is ${DAT[d]}.`,Q.html),b(`Slide it ${DTO[d]}. What do you get to first? ${DMIS[d]}`),
   rv(`Your finger reaches the ${a}. So the ${a} is ${d} of the pond.`,Q.html)]},
 cue:Q=>{const d=mdD(Q);return Q&&Q.__why?'Remember: north at the top, then clockwise, Never Eat Shredded Wheat.':d?`Put your finger on the pond. Slide it ${DTO[d]}.`:'Put your finger on the pond and slide it the way the question says.'},
 why:mcs([['The shop is north of the pond. Where is the pond from the shop?','south',['north','east'],'The shop is north of the pond. So the pond is south of the shop.'],
  ['Why do maps use north, east, south and west?','So everyone means the same way',['So maps look pretty','Because maps are round'],'We all use the same four words. So we can all find the way.']])});

/* =================== MAP ROOM: Norfolk and Kenya (Year 2) =================== */
/* the first-miss beats never name a place: they say "the place in England" and "the place in Africa" */
const KP=[[/Equator/,'The Equator goes round the middle of the Earth. Which place is near it?'],
 [/snow fall on the streets/,'Snow falls where the winter is cold. Which place has a cold winter?'],
 [/zebras/,'Zebras and giraffes live wild on hot grasslands called savannah. Which place has savannah?'],
 [/seals/,'Seals like cold seas. Which place has a coast on a cold sea?'],
 [/Indian Ocean/,'One sea is cold. One is warm. Which place has a warm sea?'],
 [/North Sea/,'Think about the coasts. The warm Indian Ocean lies next to East Africa. Which place is by the cold North Sea?'],
 [/tea/,'Tea needs warm weather and lots of rain. Which place is warm all year?'],
 [/sugar beet/,'Sugar beet grows best where it is cool. Which place is cooler?'],
 [/Swahili/,'Swahili is a language of East Africa. Which place is in East Africa?'],
 [/four seasons:/,'Does the place have a cold winter and a warm summer? Or is it warm all year, with rainy and dry seasons?'],
 [/rainy seasons/,'Places near the Equator have no cold winter. Which place is near the Equator?'],
 [/Broads/,'The Broads are in the flat east of England. Which place is in England?'],
 [/mountain/,'High up a mountain it is cold enough for snow. Which place has a very high mountain, and which is flat?'],
 [/villages and towns/,'Do people in England go to school? Do people in Kenya?'],
 [/grow food/,'Think: are there farms in England? Are there farms in Africa too?']];
const KMETH='Is it true in England? Is it true in Africa? If you say yes two times, pick the handshake.';
const kp=Q=>{const s=Q&&Q.say||'';const r=KP.find(([re])=>re.test(s));return r?r[1]:KMETH};
T.fix('K:maproom:kenya',{
 lesson:ex=>{const out=[b('Here are two places. Norfolk is in England. Kenya is in Africa.',big('🇬🇧 &nbsp; 🇰🇪')),
   b('Norfolk is flat. It has four seasons. Its sea is cold. Seals rest on the beach. Farmers grow wheat.'),
   b('Kenya is on the Equator. The low land is warm or hot all year. It has wet times and dry times. Its sea is warm.'),
   b('Kenya has zebras and giraffes. It has farms that grow tea. Mount Kenya has snow on top. Lots of people speak Swahili and English.'),
   b('Some things are the same. People live in towns. They go to school. Farmers grow food.'),
   b('Is it true of Norfolk? Is it true of Kenya? If both, choose both.'),
   b('Let\'s try one together. Where could you see wild elephants?',big('🐘')),
   b('Does Norfolk have wild elephants? No. Does Kenya? Yes!'),
   b('So the answer is Kenya.',big('🇰🇪'))];
  const e=fresh('K:maproom:kenya',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>[b(kp(Q),Q.html),b(KMETH),fin(Q)],
 cue:Q=>Q&&Q.__why?'Think about the Equator, the seasons and the mountain.':kp(Q),
 why:mcs([['Which one is hot all year?','low land in Kenya',['Norfolk','the North Pole'],'Kenya is on the Equator. The sun is strong there. So the low land is hot.'],
  ['Where is the snow in Kenya?','on a high mountain',['on the beach','on the farms'],'It is very cold high up. So the top of Mount Kenya has snow.'],
  ['Kenya has farms. Norfolk has farms. Which do you pick?','both',['Kenya','Norfolk'],'It is true of the two places. So we say both.']])});

/* =================== TIME TOWER: people who help us (Reception) =================== */
const HP={'Who puts out fires?':'There is a fire! Who comes with a big hose?','Who helps you when you are poorly?':'You feel poorly. Who do you go to see?',
 'Who looks after poorly animals?':'A pet is poorly. Who helps animals?','Who keeps people safe and finds lost children?':'You are lost. Who can help you find your mum or dad?',
 'Who brings letters to your house?':'Who brings the post to your house?','Who helps you learn at school?':'Who helps you in class at school?',
 'Who looks after your teeth?':'The clue is teeth. Who checks inside your mouth with a little mirror?','Who grows food on a farm?':'Who drives a tractor and plants seeds?',
 'Who keeps swimmers safe at the beach?':'Who looks after people when they swim in the sea?','Who builds houses?':'The clue is houses. Who lays bricks and wears a hard hat?',
 'Who bakes bread?':'Who bakes bread in a hot oven?','Who drives the ambulance?':'Someone is hurt. Who comes in an ambulance?'};
const HJOBS=[['a firefighter','A firefighter puts out fires.'],['a doctor','A doctor helps poorly people.'],['a vet','A vet helps poorly animals.'],['a police officer','A police officer keeps us safe.'],['a postman or postwoman','A postman or postwoman brings letters.'],['a teacher','A teacher helps us learn.'],['a dentist','A dentist looks after teeth.'],['a farmer','A farmer grows food.'],['a lifeguard','A lifeguard keeps swimmers safe.'],['a builder','A builder builds houses.'],['a baker','A baker bakes bread.'],['a paramedic','A paramedic drives the ambulance.']];
const hp=Q=>HP[Q&&Q.say]||'Listen for the job. Then think: who does that job?';
T.fix('K:time:helpers',{
 lesson:ex=>{const out=[b('Lots of people help us every day. Each helper has a job.',big('🧑‍🚒 🧑‍⚕️ 🐾 👮 📮 🧑‍🏫',52)),
   b('What is the job? Who does it?'),
   b('Let\'s try one together. Who mends cars?',big('🚗 🔧')),b('The job is mending cars. Who works in a garage with tools, fixing cars?'),b('A mechanic mends cars. So the answer is a mechanic.',big('🧑‍🔧'))];
  const e=fresh('K:time:helpers',ex);
  /* the jobs, without the one her own turn asks about (she works that one out from its clue) */
  const jobs=HJOBS.filter(([n])=>!e||n!==A(e)).map(x=>x[1]);out.splice(1,0,b(jobs.slice(0,5).join(' ')),b(jobs.slice(5).join(' ')));
  if(e)out.push(finalTap(e));return out},
 walk:Q=>[b(hp(Q)),b('Now look at each helper and say their job. Which one does this job?'),fin(Q)],
 cue:Q=>Q&&Q.__why?'Think about what each helper does to keep us safe.':hp(Q),
 why:mcs([['You see a fire. What do you do?','Get out and tell',['Hide','Go and look'],'Get out fast. Tell a grown-up. They call 999.'],
  ['What does a firefighter\'s helmet do?','Keeps them safe',['Looks smart','Keeps them dry'],'A fire is hot. Things can fall down. The helmet keeps them safe.'],
  ['Your cat is poorly. Who can help?','a vet',['a baker','a teacher'],'A vet is a doctor for animals.']])});

/* =================== TIME TOWER: my life (Reception) =================== */
const isBaby=Q=>/when you were a baby/.test(Q&&Q.say||'');
T.fix('K:time:mylife',{
 lesson:ex=>{const out=[b('You were a baby once. You have grown!',big('👶 ➡️ 🧒')),
   b('A tiny baby cannot walk or talk yet. Grown-ups feed it and carry it.'),
   b('You can do lots of new things now. Could a tiny baby do this?'),
   b('What did you do as a baby? Did you sleep a lot in the day? Or did you put on your shoes?',big('😴 &nbsp; 👟')),
   b('Can a baby put on shoes? No. Does a baby sleep a lot? Yes!'),
   b('So you slept a lot in the day.',big('😴'))];
  const e=fresh('K:time:mylife',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>isBaby(Q)?[b('Think of a tiny baby. It cannot walk or talk yet.'),b('Look at each picture and ask: could a tiny baby do this?'),fin(Q)]
  :[b('Could a tiny baby do this? It cannot walk or talk yet.'),b('Find the one a baby could NOT do.'+(T.choices(Q).includes('crawl')?' Babies can crawl too. So that is not new.':'')),fin(Q)],
 cue:Q=>Q&&Q.__why?'Think about what a tiny baby can and cannot do.':isBaby(Q)?'Ask about each one: could a tiny baby do this?':'Find the one a tiny baby could NOT do.',
 why:mcs([['Can a baby ride a scooter?','No, not yet',['Yes, very fast','Yes, all day'],'You stand up on a scooter. A baby cannot do that yet.'],
  ['What do new babies have for dinner?','milk',['chips','toast'],'New babies have no teeth. They cannot chew. So they drink milk.'],
  ['Which can you do now, but not as a baby?','run and jump',['cry','sleep'],'You learn new things as you grow.']])});

/* =================== TIME TOWER: stories from long ago (Reception) =================== */
const NR={'a phone':'A phone needs electricity.','a television':'A television needs electricity.','a computer':'A computer needs electricity.','an electric light':'It needs electricity.','a car':'A car has an engine.','an aeroplane':'An aeroplane has engines.'};
const LR={'a castle with knights':'Knights lived in castles long, long ago.','candles for light':'Candles need no electricity: people lit them with a flame.','a horse and carriage':'A horse and carriage needs no engine: the horse pulls it.','a feather pen':'A feather pen needs no electricity: you dip it in ink.','a king on a throne':'Old stories often have a king in them.','a knight with a sword':'Knights with swords lived long, long ago.'};
const stOld=Q=>/^sttrue/.test(Q&&Q.key||'');
T.fix('K:time:story',{
 lesson:ex=>{const out=[b('Long, long ago there were no lights and no cars.',big('🏰 👑 🕯️')),
   b('People had candles. They walked or went by horse. Kings lived in castles.'),
   b('Now we have cars and phones. People long, long ago did not.',big('🔌 ⚙️')),
   b('Does it plug in? Does it have an engine? Then it is not from long, long ago.'),
   b('Which is from long, long ago? A games console, or a bow and arrow?',big('🎮 &nbsp; 🏹')),
   b('A games console plugs in. A bow and arrow does not.'),
   b('So the bow and arrow is from long, long ago.',big('🏹'))];
  const e=fresh('K:time:story',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>{const a=A(Q);if(stOld(Q))return[b('Long, long ago there were no phones. There were no cars, no TVs and no electric lights.'),b('Does it plug in? Does it have an engine? Which one could they have long, long ago?'),rv(`${LR[a]?LR[a]+' ':''}So it is: ${a}.`,ansH(Q))];
  const t=`${NR[a]?NR[a]+' ':''}${strip(Q.why)} So it is: ${a}.`;
  return[b('Long, long ago nothing plugged in. There were no engines.'),b('Does it plug in? Does it have an engine? They did NOT have that one.'),rv(t,ansH(Q))]},
 cue:Q=>Q&&Q.__why?'Think: long, long ago there was no electricity and there were no engines.':stOld(Q)?'Does it need electricity or an engine? People long ago had neither.':'Find the one that needs electricity or an engine.',
 why:mcs([['Did people have phones long, long ago?','No, not yet',['Yes, in castles','Yes, big ones'],'The first phone was made about 150 years ago. Before that, there were none.'],
  ['Which one is not from long, long ago?','a TV',['a castle','a candle'],'A TV plugs in. Long, long ago nothing plugged in.']])});

/* =================== TIME TOWER: long ago and now (Year 1) =================== */
const ON={'☎️':'the old phone','📱':'the smartphone','🕯️':'the candle','💡':'the light bulb','🐴':'the horse','🚗':'the car','🚂':'the steam train','🚄':'the fast electric train','✉️':'the letter','📧':'the email','📻':'the radio'};
const OCL=[[['☎️','📱'],'One phone has a wire and a dial. The other has a screen.'],[['🕯️','💡'],'One light uses a flame. The other needs electricity.'],
 [['🐴','🚗'],'One needs no engine at all. The other has an engine.'],[['🚂','🚄'],'One train puffs out steam and smoke. The other is long, smooth and very fast.'],
 [['✉️','📧'],'One is on paper. The other is on a computer.'],[['📻','📱'],'One is a box with dials. The other has a screen.']];
const oe=Q=>(Q&&Q.opts||[]).map(strip);
const ocl=Q=>{const o=oe(Q);const r=OCL.find(([p])=>p.every(x=>o.includes(x)));return r?r[1]:'Look at both. What does each one use: a flame, a horse, a wire, paper, or a screen?'};
const older=Q=>/older\?/.test(Q&&Q.say||'');
T.fix('K:time:oldnew',{
 lesson:ex=>{const out=[b('Things change over time. Some things we use are new. Others are much older.',big('🕯️ ➡️ 💡')),
   b('Old things have flames, horses, wires or dials. New things have screens. They are small and fast.'),
   b('Let\'s try one together. Which way to tell the time is older: a sand timer, or a watch?',big('⌛ &nbsp; ⌚')),
   b('The sand timer has no battery. It just has sand in it. The watch has tiny parts in it.'),
   b('So the sand timer is older. People used sand timers hundreds of years ago.',big('⌛'))];
  const e=fresh('K:time:oldnew',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>{const a=A(Q),o=older(Q);const t=`${strip(Q.why)} So the ${o?'older':'newer'} one is ${ON[a]||'this one'}: ${a}.`;
  return[b(ocl(Q),Q.html),b(o?'Which one is older? Flames, horses, wires, dials and paper are clues for older.':'Which one is newer? Screens, engines and electric power are clues for newer.'),rv(t,ansH(Q))]},
 cue:Q=>Q&&Q.__why?'Think about the clues: flames, horses, wires and paper are older; screens are newer.':older(Q)?'Look for a flame, a horse, a wire or paper. That one is older.':'Look for clues: a screen, an engine or electric power usually means newer.',
 why:mcs([['Which one is safer, a light bulb or a candle?','a light bulb',['a candle','both the same'],'A candle has a flame. A flame can start a fire. A bulb has no flame.'],
  ['Which phone is old?','one with a dial',['one with a screen','one in a pocket'],'Old phones had a wire and a dial. New phones have screens.'],
  ['Which is older, a letter or an email?','a letter',['an email','both the same'],'People sent letters long before emails. They still send them now.']])});

/* =================== TIME TOWER: famous people (Year 1) =================== */
const PP=[[/lamp/,'Which nurse had a lamp at night?'],[/Jamaica/,'The clue word is Jamaica. Which nurse came from Jamaica?'],
 [/Moon/,'The clue word is Moon. Who was the astronaut who stepped onto the Moon?'],[/aeroplane/,'The clue word is aeroplane. Think back: who flew the first one with an engine, in 1903?'],
 [/diary/,'The clue word is diary. Who wrote down what he saw in 1666?'],[/lighthouse/,'The clue words are lighthouse and storm. Who rowed a boat out to a shipwreck?']];
const pp=Q=>{const s=Q&&Q.say||'';const r=PP.find(([re])=>re.test(s));return r?r[1]:'Listen for the clue word. Then think: who is that person?'};
T.fix('K:time:people',{
 lesson:ex=>{const out=[b('Some people from the past did brave things. Some did clever things.',big('👩‍⚕️ 👩🏾‍⚕️ 👨‍🚀 ✈️ 📔 🚣‍♀️',52)),
   b('Florence Nightingale was a nurse. She had a lamp. Mary Seacole was a nurse too. She came from Jamaica.'),
   b('Neil Armstrong was the first to walk on the Moon. The Wright brothers flew the first plane with an engine.'),
   b('Samuel Pepys wrote a diary about the Great Fire. Grace Darling rowed out in a storm to save people.'),
   b('Listen for the clue word, like Moon or lamp. Who is it?'),
   b('Let\'s try one together. Who was called the Lady with the Lamp?',big('🕯️')),
   b('The clue word is lamp. Which nurse had a lamp at night?'),
   b('Florence Nightingale. The soldiers called her the Lady with the Lamp.',big('👩‍⚕️'))];
  const e=fresh('K:time:people',ex,x=>A(x)==='Florence Nightingale');if(e)out.push(finalTap(e));return out},
 walk:Q=>{const a=A(Q);const f=fin(Q);if(a==='Florence Nightingale'||a==='Mary Seacole'){f.text+=' Florence had a lamp. Mary came from Jamaica.';f.say=NOEMO(f.text)}
  return[b(pp(Q),Q.html),b('Say each name. Which person did that?'),f]},
 cue:Q=>Q&&Q.__why?'Think about what each person did that made them famous.':pp(Q),
 why:mcs([['Who did Florence Nightingale help?','hurt soldiers',['lost dogs','pirates'],'Florence was a nurse. She helped hurt soldiers. She made the hospital clean.'],
  ['What did Grace Darling do?','saved people at sea',['wrote a diary','flew a plane'],'There was a storm. A ship was wrecked. Grace and her dad rowed out to save people.'],
  ['Samuel Pepys saw the Great Fire. What did he do?','wrote about it',['made a video','sent an email'],'Pepys wrote in his diary. People still read it today.']])});

/* =================== TIME TOWER: what came first? (Year 2, tap in order) =================== */
const OS={'🔥,✈️,🚀,👧':[['Great Fire, 1666','First aeroplane, 1903','Moon landing, 1969','You were born!'],'The smallest year is the longest ago.'],
 '🐴,🚂,🚗,🚀':[['horse','steam train','car','space rocket'],'Which one has no engine?'],
 '🕯️,💡':[['candle','light bulb'],'Which one uses a flame, and which one needs electricity?'],
 '☎️,📱':[['old phone','smartphone'],'Which phone has a dial? Which has a screen?'],
 '🐴,🚲,🚗':[['horse','bicycle','car'],'Which one has no wheels? Which has wheels but no engine?']};
const osOf=Q=>{const k=(Q&&Q.key||'').replace(/^ord/,'');return OS[k]?{items:k.split(','),labels:OS[k][0],clue:OS[k][1]}:null};
T.fix('K:time:order',{
 lesson:ex=>{const out=[b('We can put things in order, from long ago to now. The oldest goes first, and the newest goes last.',big('⏳')),
   b('No engine and no plug? It is old. See a year? The smallest year is the oldest.'),
   b('Let\'s try one together: a letter, an email and a telephone. Which is the oldest?',big('📧 &nbsp; ✉️ &nbsp; ☎️')),
   b('A letter needs just paper and a pen. It is the oldest. An email needs a computer. It is the newest.'),
   b('So the order is: letter, then telephone, then email.',big('✉️ ➡️ ☎️ ➡️ 📧'))];
  let s=osOf(ex);if(!s){const g=T.genFor('K:time:order');for(let i=0;i<20&&!s;i++){try{s=osOf(g())}catch(x){}}}
  if(s){const idx=s.items.map((_,i)=>i).sort(()=>Math.random()-.5);out.push(tap('Your turn! Which of these is the oldest?','',idx.map(i=>`${s.items[i]} ${s.labels[i]}`),idx.indexOf(0),'Not that one. Use the clues: which is the longest ago?'))}
  return out},
 walk:Q=>{const s=osOf(Q);if(!s)return[b('Find the oldest first. Things with no engine and no electricity are oldest.'),b('Tap the oldest one. Then tap the next oldest. Go on until now.'),rv(strip(Q.why))];
  const shown=s.labels.slice().sort();const t=`In order: ${s.labels.map(x=>x.replace('!','')).join('. ')}.`;
  return[b(`Which is the oldest? ${s.clue}`),b('Tap the oldest one. Then tap the next oldest. Go on until now.'),rv(t,big(s.items.join(' ➡️ '),52))]},
 cue:Q=>{const s=osOf(Q);return Q&&Q.__why?'From long ago to now: the oldest goes first.':s?s.clue:'Find the oldest first, then the oldest one that is left.'},
 why:mcs([['We go from long ago to now. What goes first?','the oldest',['the newest','the biggest'],'We start with the oldest. We end with the newest.'],
  ['The Great Fire was in 1666. The first aeroplane flew in 1903. Which happened first?','the Great Fire',['the first aeroplane','they happened at the same time'],'1666 is less than 1903. So the Great Fire came first.']])});

/* =================== TIME TOWER: famous events (Year 2) =================== */
const EV=[[/Where did it start/,'The fire began in a shop with a hot oven. What did they make there?',''],
 [/spread/,'What were the houses made of? Were they close together? Was it hot?','Rain would help put it out. '],
 [/fight fires/,'In 1666 there were no taps at home. How did people carry water?',''],
 [/Pepys/,'Think about 1666. Which of these did people even have back then?','Teddy bears, televisions and bikes had not been invented in 1666.'],
 [/Moon/,'The Moon is far away in space. What can fly up there?',''],
 [/1903/,'Think: a plane must be very light to fly. Which of these is light, and could be made into wings?','Bricks are too heavy.']];
const ev=Q=>{const s=Q&&Q.say||'';return EV.find(([re])=>re.test(s))||[null,'Listen for the year or the clue word. Then think back to that event.',''] };
T.fix('K:time:events',{
 lesson:ex=>{const out=[b('Let\'s remember some famous events from long ago.',big('🔥 ✈️ 🚀')),
   b('The Great Fire of London was in 1666. It began in a bakery on Pudding Lane.',big('🍞🔥')),
   b('The houses were wood. They were close together. It was hot and dry. A strong wind blew. The fire went on for four days.'),
   b('People threw buckets of water. They pulled houses down. Samuel Pepys wrote about it. He put his cheese in the ground to keep it safe.'),
   b('The Wright brothers flew a plane in 1903. It was wood and cloth. In 1969 a huge rocket went to the Moon.',big('✈️ &nbsp; 🚀🌕')),
   b('To answer, listen for the year or the clue word. Then think back to that event.'),
   b('Let\'s try one together. How long did the Great Fire burn?'),
   b('The Great Fire began one morning. It went on, day after day.'),
   b('It burned for about four days, from Sunday to Thursday.')];
  const e=fresh('K:time:events',ex);if(e)out.push(finalTap(e));return out},
 walk:Q=>{const[,p,m]=ev(Q);const f=fin(Q);if(m){f.text=`${strip(Q.why)} ${m} So it is: ${strip(A(Q))}.`;f.say=NOEMO(f.text)}
  return[b(p),b('Look at each picture and say its name. Which one fits?'),f]},
 cue:Q=>Q&&Q.__why?'Think back to what happened, and why.':ev(Q)[1],
 why:mcs([['In the Great Fire, people pulled houses down. What did that do?','It made a gap',['It made it hotter','It made it rain'],'There was nothing to burn in the gap. So the fire could not get across.'],
  ['Who wrote about the Great Fire?','Samuel Pepys',['Neil Armstrong','Grace Darling'],'Samuel Pepys wrote what he saw in his diary.'],
  ['The first plane was wood and cloth. Is that light or heavy?','light',['heavy','both'],'A plane has to go up in the air. So it must be light.']])});

/* =================== TIME TOWER: Norfolk and Suffolk long ago (Year 2) =================== */
const LP=[[/queen of the Iceni/,'The clue words are queen and Romans. Which queen led the fight?'],
 [/admiral/,'The clue word is admiral. An admiral is in charge of a navy\'s ships. Which famous sailor came from Norfolk?'],
 [/nurse/,'The clue words are nurse, Swardeston and the First World War. Which nurse came from Norfolk?'],
 [/Sutton Hoo/,'The clue words are Sutton Hoo and buried. Think back: what was found there, with a famous helmet?'],
 [/Cathedral/,'Who came to England in 1066? They built big stone churches.'],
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
   b('Stone Age people dug for flint at Grime\'s Graves. They left footprints at Happisburgh. Later, people made Seahenge. It is a ring of wood posts.'),
   b('The Iceni lived in Norfolk. Boudica was their queen. She fought the Romans. A king was buried in a ship at Sutton Hoo. The Normans began Norwich Cathedral.'),
   b('Nelson was born in Norfolk. He won a big sea battle in 1805. Nelson\'s Column is in London.'),
   b('Edith Cavell was a nurse from Norfolk. She helped hurt soldiers from both sides. The royal family has a home at Sandringham.'),
   b('Listen for the clue words, like Iceni or Stone Age. Who or what is it?'),
   b('Let\'s try one together. Who did Boudica and the Iceni fight?'),
   b('The clue words are Boudica and Iceni. Think back to their big fight, nearly 2,000 years ago.'),
   b('They fought the Romans, who had come to rule Britain.')];
  const e=fresh('K:time:local',ex,x=>/Iceni|Boudica/.test(x.say));if(e)out.push(finalTap(e));return out},
 walk:Q=>[b(lp(Q),Q.html),b('Read each answer. Which one fits the clue?'),fin(Q)],
 cue:Q=>Q&&Q.__why?'Think back to what these people from Norfolk and Suffolk did.':lp(Q),
 why:mcs([['Why did Stone Age people dig for flint?','To make sharp tools',['To make sweets','To build cars'],'You can chip flint. It gets a sharp edge. So it made good tools.'],
  ['Nelson has a tall column in London. What did he do?','won a sea battle',['built London','was a king'],'Nelson won the battle in 1805, but he died there. People made the column to remember him.'],
  ['What did Stone Age people leave behind?','footprints',['books','films'],'Stone Age people did not write. We look at the tools and footprints they left.']])});
})();
