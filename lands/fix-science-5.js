/* audit 7 Dec 2026: fixes for the units in packet science-5 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Science Lab (a-sci): s4snd, s4circ, s4fair, s4results (Year 4); s5cyc, s5age, s5mat, s5sp, s5frc (Year 5).
   Each lesson teaches every idea the bank asks about, works one example that is not in the bank, and ends with a tap on a new
   question she has to apply the ideas to. Walk-throughs are about THIS question: the first miss gets a clue that names the
   likely mistake and stops one step short; the reveal gives the reason and the answer. The hint strip is a short clue that
   never holds the answer. The reasons come from the bank items themselves (5th element, lands/acad-sci4.js, acad-gaps.js and
   acad-y5.js), so the spoken explanation after a question and the reveal say the same thing. Understanding questions are
   authored per unit, each with one defensible answer. Speech never reads emoji, arrows or unit symbols. */
(function(){const T=TEACH,strip=T.strip;
const noE=s=>String(s||'').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}]/gu,'').replace(/[→⇄➰]/g,', ').replace(/−/g,' take away ')
 .replace(/(\d) ?cm\b/g,'$1 centimetres').replace(/(\d) ?ml\b/g,'$1 millilitres').replace(/(\d) ?m\b/g,'$1 metres')
 .replace(/\s+([.,!?:;])/g,'$1').replace(/,\s*,/g,',').replace(/^[,\s]+/,'').replace(/\s+/g,' ').trim();
const B=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:noE(strip(o.say||text))}));
const RV=(text,html,o={})=>B(text,html,Object.assign({},o,{reveal:true}));
/* pictures */
const E=(s,sz)=>`<div style="font-size:${sz||52}px;line-height:1.3">${s}</div>`;
const lab=a=>`<div class="tv-row" style="flex-wrap:wrap;justify-content:center">${a.map(([e,t])=>`<div style="text-align:center;margin:4px 10px"><div style="font-size:44px;line-height:1.2">${e}</div><div style="font-size:19px;font-weight:600">${t}</div></div>`).join('')}</div>`;
const arrow=(a,sym='→')=>`<div class="tv-row" style="font-size:20px;flex-wrap:wrap;justify-content:center">${a.map(([e,t])=>`<div style="text-align:center;margin:2px 4px"><div style="font-size:40px">${e}</div><div style="font-weight:600">${t}</div></div>`).join(`<span style="font-size:30px">${sym}</span>`)}</div>`;
const chips=a=>`<div class="tv-row" style="flex-wrap:wrap;justify-content:center">${a.map(x=>`<span style="display:inline-block;margin:4px 6px;padding:6px 14px;border:2px solid #c9b98f;border-radius:14px;font-size:22px;font-weight:600">${x}</span>`).join('')}</div>`;
const big=t=>`<div class="tv-big" style="font-size:30px;line-height:1.3">${t}</div>`;
const fig=(k,o,fb)=>{try{return window.PIC&&PIC.has&&PIC.has(k)?PIC.fig(k,o||{}):(fb||'')}catch(e){return fb||''}};
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto"><rect width="${w}" height="${h}" rx="14" fill="#fffdf6"/>${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||17}" font-weight="${o.w||600}" fill="${o.c||'#2b2350'}" text-anchor="${o.a||'middle'}" font-family="Fredoka,sans-serif">${t}</text>`;
/* three bottles: more water, less air, higher note */
const bottles=()=>svg(420,200,[[70,30],[210,80],[350,130]].map(([x,w],i)=>`<rect x="${x-30}" y="30" width="60" height="130" rx="10" fill="none" stroke="#5a6b8c" stroke-width="4"/><rect x="${x-28}" y="${160-w}" width="56" height="${w}" fill="#7cd6ff" opacity=".8"/>${tx(x,182,['lots of air','some air','little air'][i])}${tx(x,198,['lowest note','middle note','highest note'][i],{s:15,w:700,c:'#c2185b'})}`).join(''));
const chrysalis=`<svg viewBox="0 0 40 60" width="34" height="50"><line x1="20" y1="0" x2="20" y2="10" stroke="#6b4f2a" stroke-width="3"/><ellipse cx="20" cy="34" rx="11" ry="22" fill="#8bc34a" stroke="#4e7a26" stroke-width="2"/></svg>`;
const lever=()=>svg(420,170,`<polygon points="150,140 170,105 190,140" fill="#ff8fc0"/><line x1="30" y1="122" x2="400" y2="88" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><rect x="30" y="80" width="50" height="38" rx="6" fill="#5a6b8c"/>${tx(55,72,'heavy load')}${tx(170,160,'pivot')}<path d="M380 40 L380 76" stroke="#c2185b" stroke-width="5"/><polygon points="372,70 388,70 380,84" fill="#c2185b"/>${tx(380,32,'small push, long way')}`);

const MC=(say,right,wrong,why,cue)=>()=>{const opts=[right,...wrong].sort(()=>Math.random()-.5);return{say,opts,ans:opts.indexOf(right),why,cue}};
const BANK=id=>{const L=window.LK&&LK.LANDS&&LK.LANDS['a-sci'];return L&&L.BANK&&L.BANK[id]||[]};
const reg=(id,u)=>{const key='K:a-sci:'+id;const items=BANK(id);
 const because={};items.forEach(it=>{because[it[0]]=it[4]||''});
 const miss=items.filter(it=>!u.C[it[0]]||!it[4]).map(it=>it[0]);if(miss.length)console.warn('fix-science-5: '+id+' has no clue or reason for',miss);
 const qOf=Q=>Q&&(Q.key||Q.say)||'';
 const walk=Q=>{const q=qOf(Q),a=T.A(Q),c=u.C[q];const why=because[q]||strip(Q&&Q.why||'');
  return[B('Think it through: '+(c?c[1]:u.gen)),RV(`${why?why+' ':''}So the answer is: ${a}.`)]};
 const cue=Q=>{if(!Q)return '';if(Q.__why)return Q.cue||'';const c=u.C[qOf(Q)];return c?c[0]:''};
 const lesson=()=>{const out=u.intro.map(([t,h,s])=>B(t,h,s?{say:s}:{}));
  const [eq,et,er,eh]=u.ex;out.push(B('Let me show you one. '+eq,eh||big(eq)),B('Think it through: '+et),B(er));
  const [tq,tr,tw,th]=u.tap;const opts=[tr,...tw].sort(()=>Math.random()-.5);
  out.push({text:'Your turn! '+tq,say:noE('Your turn! '+tq),html:th||big(tq),tap:{opts:opts.map(T.esc),ans:opts.indexOf(tr),no:'Not that one. Think about what we learned, and look again.'}});return out};
 return T.fix(key,{lesson,walk,cue,because,why:u.why.map(w=>MC(...w))})};

/* =================== Year 4: sound =================== */
reg('s4snd',{gen:'which idea about sound fits this question?',
 intro:[
  ['Every sound is made by something vibrating: moving quickly back and forth. Pluck a guitar string or tap a drum, and you can see or feel it shake.',E('🎸〰️ &nbsp; 🥁〰️')],
  ['The vibrations pass through the air, from one bit of air to the next, until they reach your ear. There they make your eardrum, a thin skin inside your ear, vibrate too. A nerve then carries a message to your brain.',E('🥁〰️〰️👂🧠')],
  ['Sound needs something to travel through: a solid, a liquid or a gas such as air. It travels faster through solids than through air. In empty space there is nothing to carry the vibrations, so there is no sound at all.',lab([['🧱','solid: fastest'],['💨','air: slower'],['🌌','space: no sound']])],
  ['Pitch is how high or low a sound is. Fast vibrations make a high note, and slow vibrations make a low note. Short, tight strings vibrate fast. Long, loose strings vibrate slowly.',lab([['🎻','short, tight: high'],['🎸','long, loose: low']])],
  ['Blow across the top of a bottle, and the air inside vibrates. The less air there is, the shorter the column of air, the faster it vibrates, and the higher the note.',bottles()],
  ['Volume is how loud a sound is. Bigger vibrations make louder sounds, like hitting a drum harder. As sound travels away from where it was made, the vibrations spread out and get weaker, so it gets fainter.',E('🥁💥🔊 … 🔈')],
  ['Soft, thick materials, like foam, carpet and curtains, soak up vibrations, so they muffle sound. Hard, smooth materials, like glass and tile, pass sound on or bounce it back.',lab([['🧽','foam: muffles'],['🪟','glass: lets sound through']])],
  ['Light travels much faster than sound. Lightning and thunder happen at the same time, but the flash reaches us first.',E('⚡ … 🔊')]],
 ex:['A ruler is twanged on the edge of a table. Then it is pushed further out, so a longer part twangs. What happens to the note?','a longer part vibrates more slowly, and slower vibrations make a lower note.','So the note gets lower.'],
 tap:['You press your ear to a long metal fence while a friend taps the far end. Which sound reaches your ear first?','the sound through the fence',['the sound through the air','they arrive together','no sound reaches you']],
 C:{
  'What makes a sound?':['Put your fingers on your throat and hum. What do you feel?','put your fingers on your throat and hum: your throat buzzes. Pluck a string: it wobbles quickly back and forth. Glowing, cold and heavy have nothing to do with that. What does every sound need?'],
  'How does sound reach our ears?':['Sound goes from a drum to you. What is in between?','between a drum and your ear there is only air. Light does not carry sound, and sound is not magnetic. What does the shaking drum make the air do?'],
  'Can sound travel through space where there is no air?':['What does sound need to travel through?','sound is passed along by air, water or solids. Space is empty: there is no air at all. Can the shaking be passed on when there is nothing there?'],
  'What happens to a sound as you move away from it?':['Think of an ice-cream van driving away. How does its tune sound?','as the vibrations travel, they spread out and get weaker. Careful: the pitch does not change. Think of an ice-cream van driving away from you. What happens to its tune?'],
  'What is pitch?':['Pitch is about notes: a whistle and a big drum.','a whistle and a big drum can be just as loud, but they still sound different: one is squeaky and one is booming. Careful: how loud a sound is has another name, volume. Which choice describes the squeaky-or-booming difference?'],
  'A short, tight guitar string makes a...':['Short and tight: fast or slow vibrations?','a short, tight string vibrates very fast. Fast vibrations make which kind of note? Careful: a string does not get louder just by being short.'],
  'A long, loose string makes a...':['Long and loose: fast or slow vibrations?','a long, loose string vibrates slowly. Slow vibrations make which kind of note? Remember: short, tight strings make the opposite.'],
  'Hitting a drum harder makes the sound...':['Hit harder: bigger or smaller vibrations?','a harder hit makes the drum skin shake further: bigger vibrations. Careful: that changes the volume, not the pitch, so higher and lower are not right. What do bigger vibrations do to the volume?'],
  'Which bottle makes the highest note when you blow across it?':['When you blow, the air inside vibrates. Less air: faster or slower?','when you blow across a bottle, it is the air inside that vibrates, not the water. A short column of air vibrates faster than a long one, and faster means higher. Which bottle has the least air inside?'],
  'Which part of the ear vibrates when sound arrives?':['Which part of the ear is a thin skin, like the top of a drum?','the earlobe is the soft flap outside, and the nose and tongue are not part of the ear. Deep inside the ear is a thin skin stretched tight, like the top of a drum. What is it called?'],
  'Which does sound travel through faster: air or a solid?':['Put your ear on a table and tap it. What do you notice?','sound can travel through solids: put your ear on a table and tap the far end, and you hear it clearly. In a solid the tiny parts are held tightly together and pass the shaking on quickly. Which is quicker, then?'],
  'Which material is best for muffling sound?':['Muffling means soaking up sound. Soft or hard?','to muffle a sound, the material must soak up the vibrations, not pass them on. Glass, metal and tile are hard and smooth. Which one is soft?'],
  'Why do we see lightning before we hear thunder?':['They happen together. Which one gets to you first?','lightning and thunder happen at the same time, far away. Thunder is not quieter on purpose, and eyes are not quicker than ears. The flash and the bang race to you. Which one is quicker?']},
 why:[
  ['Why does a bottle with more water make a higher note when you blow across it?','There is less air inside, so the air vibrates faster',['The water sings along','Heavy bottles are louder'],'Blowing makes the air inside vibrate. Less air means a shorter column, which vibrates faster, giving a higher pitch.','Which part of the bottle vibrates when you blow?'],
  ['Why could astronauts on the Moon not hear each other shout without radios?','There is no air to carry the vibrations',['Space is too cold for sound','Their voices are too quiet'],'Sound needs something to travel through. With no air on the Moon, the vibrations from a shout have nothing to pass through.','What does sound need to travel through?'],
  ['Why does a sound get quieter as you walk away from it?','The vibrations spread out and get weaker',['The sound gets tired','Your ears close up'],'As sound travels, its vibrations spread out over a bigger space, so less reaches your ear.','What happens to vibrations as they travel?'],
  ['Why does tightening a guitar string make its note higher?','It vibrates faster',['It vibrates more slowly','It gets louder'],'A tighter string vibrates faster, and faster vibrations make a higher pitch.','Fast vibrations: high or low note?'],
  ['Why do music rooms often have soft foam on the walls?','Foam soaks up vibrations, so less sound escapes or echoes',['Foam makes music louder','Foam is a good colour for music'],'Soft, thick materials absorb sound vibrations, so they muffle sound.','What do soft, thick materials do to vibrations?']]});

/* =================== Year 4: electricity =================== */
const circ=(parts,fb)=>{const h=fig('circuit',{parts});return h?h.replace(/(<text[^>]*>)[^<]*(<\/text>)/g,''):fb};
reg('s4circ',{gen:'which idea about circuits fits this question?',
 intro:[
  ['A circuit is a path for electricity. A bulb lights only if the circuit is a complete loop, with a cell to push the electricity round. Any gap stops the flow.',circ(['cell','lamp','switchClosed'],E('🔋➰💡'))],
  ['A switch makes or breaks the gap. Switch open: there is a gap, so the bulb is off. Switch closed: the loop is complete, so the bulb is on.',circ(['cell','lamp','switchOpen'],E('🔋 ⎯ ⎯ 💡'))],
  ['Conductors let electricity flow through them. All metals are conductors, like copper, iron, aluminium and a coin. Insulators do not let electricity through: plastic, rubber, wood and glass.',lab([['🪙','metal: conductor'],['🔑','metal: conductor'],['🧤','rubber: insulator'],['🪵','wood: insulator']])],
  ['A wire is metal inside, to carry the electricity, with a plastic cover outside. Plastic is an insulator, so it keeps the electricity away from our hands.',E('🔌➰')],
  ['Some things use batteries, so you can carry them around, like torches, watches and remote controls. Others plug into a wall socket and use mains electricity, like fridges, ovens, washing machines and street lights.',lab([['🔦','torch: batteries'],['⌚','watch: batteries'],['🔌','plugged in: mains']])],
  ['Mains electricity is very dangerous. Never touch or poke plug sockets, and keep water away: water conducts electricity, so wet hands make it even more dangerous. Always ask a grown-up.',E('🔌⚠️💧🚫')]],
 ex:['A circuit has a cell and a bulb, but one wire is not joined to the bulb. Will the bulb light?','the electricity needs a complete loop. A loose wire makes a gap, so the electricity cannot flow all the way round.','So the bulb will not light until the wire is joined.'],
 tap:['A key, a plastic ruler and a glass marble are each put in a gap in a circuit. Which one lets the bulb light?','the metal key',['the plastic ruler','the glass marble','none of them']],
 C:{
  'What does a circuit need to light a bulb?':['What pushes the electricity, and what path does it need?','electricity needs a push and a path all the way round. A gap stops it, and with no cell there is no push. Which choice has both?'],
  'What is a cell (battery) for?':['Take the cell out of a torch. What stops?','take the cell out of a torch, and nothing flows, so the bulb goes dark. The cell does not make the light itself: the bulb does. What job does the cell do?'],
  'What does a switch do?':['Click a switch off. What happens to the loop?','click a light switch off and on. It does not make electricity or change colours. When it is off, there is a gap in the loop. When it is on, the gap is gone. Which choice says that?'],
  'A bulb will not light. What could be wrong?':['A bulb needs a complete loop. What could break it?','a bulb lights only when electricity can flow all the way round. A complete circuit and a full cell would make it light. What could stop the flow?'],
  'Which material is an electrical conductor?':['Conductors are metals. Which choice is a metal?','conductors let electricity through, and all metals are conductors. Plastic, rubber and wood are insulators. Which choice is a metal?'],
  'Which material is an electrical insulator?':['Metals conduct. Which choice is not a metal?','insulators do not let electricity through. Copper, iron and aluminium are all metals, and metals conduct. Which choice is not a metal?'],
  'Why are wires covered in plastic?':['Is plastic a conductor or an insulator?','the metal inside a wire carries the electricity. The cover is there to stop it reaching us. Does plastic let electricity through, or block it?'],
  'Which of these runs on mains electricity?':['Mains electricity comes from a wall socket. Which one is plugged in?','mains means plugged into a wall socket. A torch, a watch and a phone on battery all carry their own cells. Which one stays plugged into the wall in the kitchen?'],
  'Which of these uses batteries?':['Batteries are for things you carry around. Which one?','an oven, a washing machine and street lights are fixed in place and wired to the mains. Which one do you carry around with no wire?'],
  'Why is it extra dangerous to touch a plug or switch with wet hands?':['Does water let electricity through?','mains electricity can badly hurt you. Plugs are not hot, and it is not about being rude. Think about water: does it block electricity, or let it through?'],
  'Is a coin a conductor or an insulator?':['What is a coin made of?','a coin is made of metal. What do metals do with electricity: let it through, or stop it?'],
  'Is a rubber band a conductor or an insulator?':['Is rubber a metal?','rubber is not a metal. Rubber gloves are used to keep electricity away from hands. Does rubber let electricity through?'],
  'A circuit has a cell, a bulb and a switch. The switch is open. What does the bulb do?':['Open switch: is there a gap?','an open switch leaves a gap in the loop. Can electricity get across a gap to reach the bulb?']},
 why:[
  ['Why does a bulb go out when you open the switch?','The switch makes a gap, so electricity cannot flow round',['The switch uses up the electricity','The bulb gets tired'],'Electricity can only flow round a complete loop. An open switch breaks the loop.','Open switch: is the loop complete?'],
  ['Why is a metal spoon a conductor but a wooden spoon is not?','Metals let electricity flow, and wood does not',['Metal spoons are heavier','Wood is too thick to hold electricity'],'All metals are conductors. Wood is an insulator.','Which material is a metal?'],
  ['Why must you never poke anything into a plug socket?','Mains electricity is strong enough to badly hurt you',['It might make the socket dirty','Sockets are only for looking at'],'Mains electricity is much stronger than a battery. It could flow through the object and into your body.','How strong is mains electricity?'],
  ['Why does a torch need batteries but a fridge does not?','A torch is carried around, but a fridge plugs into the mains',['Fridges make their own electricity','Torches only work in the dark'],'Things we carry around use batteries. Things that stay in one place can plug into a wall socket.','Which one stays plugged in?']]});

/* =================== Year 4: fair tests =================== */
reg('s4fair',{gen:'which idea about fair tests fits this question?',
 intro:[
  ['A fair test answers one question, like: which ball bounces highest? Each thing that could change in a test is called a variable: the ball, the height you drop it from, the floor.',lab([['⚽','the ball'],['📏','the height'],['🟫','the floor']])],
  ['In a fair test you change only one variable: the one you are testing. You keep all the other variables the same. Then any difference must come from the one thing you changed.',E('🔁 1 change · everything else the same',30)],
  ['Then you measure the result: how high, how long, how far or how hot. Measuring with numbers lets you compare.',E('📏⏱️🌡️')],
  ['A prediction is what you think will happen, said before the test. A conclusion is what you found out, said after the test, using your results as evidence.',lab([['🤔','prediction: before'],['✅','conclusion: after']])],
  ['Repeat each test to check your results are reliable. If one result is very different from the others, test it again: it might be a mistake.',E('🔁🔁🔁')],
  ['Use the right tool: a thermometer for temperature, a stopwatch for time, a ruler or tape measure for length and distance, and a hand lens to look closely at small things.',lab([['🌡️','thermometer: how hot'],['⏱️','stopwatch: how long'],['📏','ruler or tape: how far'],['🔍','hand lens: look closely']])]],
 ex:['Sam tests which coat keeps a bottle of hot water warmest. What must stay the same?','only the coat should change. The amount of water, how hot it starts, and how long he waits must all stay the same.','So the water, its starting temperature and the waiting time all stay the same.'],
 tap:['Mia tests which sock dries fastest on the washing line. What does she measure?','how long each sock takes to dry',['the colour of each sock','how many socks she owns','the length of the washing line']],
 C:{
  '{KID} tests which ball bounces highest. What must stay the same for a fair test?':['She is testing the balls. What else could change how high they bounce?','she is testing the balls, so the ball is the one thing that changes. Careful: how high each ball bounces is the result she measures, so it is not kept the same. What else would change the bounce if it were different each time?'],
  '{KID} tests which paper towel soaks up most water. What does she change?':['What is she comparing?','she wants to know which paper towel is best. The thing you are comparing is the thing you change. Everything else, like the water and the bowl, stays the same.'],
  '{KID} tests which paper towel soaks up most water. What does she measure?':['What result tells her which towel is best?','she wants to know which towel soaks up most. The colour, the price and the bowl do not tell her that. What must she find out for each towel?'],
  'A plant test: one plant gets light, one is kept in the dark. What should be the same?':['Only the light should change. What else could affect the plants?','the test is about light, so light is the one thing that changes. Anything else that could change how a plant grows must stay the same. What else does a plant need?'],
  'Why do scientists repeat a test?':['Could one test be a fluke?','one test on its own might go wrong by chance. If you do it again and get the same result, can you trust it more or less?'],
  'Which is a prediction?':['Is a prediction said before the test or after?','a prediction is said before the test, and it says what you expect to happen. Careful: "got hot" means the test has already happened, so that is a result. Which sentence looks forward to the test?'],
  'What is a variable in a test?':['Think of a ball test: the ball, the height, the floor. What are they?','in a ball test, the ball, the height and the floor could each be different. A guess is a prediction, and a list of tools is the equipment. What do the ball, the height and the floor have in common?'],
  'Which tool measures how hot water is?':['Which tool measures temperature?','how hot something is, is its temperature. A ruler measures length and a stopwatch measures time. Which tool measures temperature?'],
  'Which tool times how long ice takes to melt?':['Which tool measures time?','how long something takes is a time. A thermometer measures how hot, and a ruler measures length. Which tool measures time?'],
  'Which tool helps you look closely at a tiny insect?':['Which tool makes small things look bigger?','to see a tiny insect closely, you need a tool that makes it look bigger. A stopwatch, a thermometer and a ruler measure things instead. Which one magnifies?'],
  'Which tool measures how far a toy car rolls?':['Which tool measures length or distance?','how far the car rolls is a distance, in centimetres or metres. A thermometer measures temperature, and a stopwatch measures time. Which tool measures distance?'],
  'Toy cars roll down ramps of different heights. Which must stay the same?':['Only the ramp height changes. What else could affect the result?','the test is about ramp height, so the height is the one thing that changes. How far it rolls is the result you measure. What else must stay the same every time, so the test is fair?'],
  'What is a conclusion?':['Is a conclusion said before or after the test?','a guess before the test is a prediction. A conclusion comes after the test. What does it use?'],
  'A result is very different from all the others. What should you do?':['Could that odd result be a mistake?','one very different result might be a mistake, like dropping the ball from the wrong height. Ignoring everything or giving up does not help. How could you check whether it is real?']},
 why:[
  ['Why must only one thing change in a fair test?','So we know what caused any difference',['So the test is quicker','So nobody can cheat'],'If two things change, you cannot tell which one made the difference.','How many things change in a fair test?'],
  ['Why should every ball be dropped from the same height?','So only the ball changes, and the test is fair',['So the balls do not get dizzy','Because high drops are not allowed'],'A ball dropped from higher up bounces higher. Using the same height means any difference comes from the ball.','What is being tested?'],
  ['Why is "The metal spoon got hot fastest" not a prediction?','It tells what happened after the test',['It is too short','It is about a spoon'],'A prediction is made before the test. This sentence describes a result.','When is a prediction made?'],
  ['Why do we measure results with numbers?','Numbers let us compare the results exactly',['Numbers look nicer','Scientists do not like words'],'With measurements like 30 cm and 45 cm, we can see exactly which is bigger and by how much.','What do numbers let us do?']]});

/* =================== Year 4: reading results =================== */
const tbl=(rows)=>T.v&&T.v.table?T.v.table(rows,{head:true,fs:22}):chips(rows.map(r=>r.join(' ')));
reg('s4results',{gen:'compare the numbers in the results.',
 intro:[
  ['Results are what we find out in a test. Many results are measurements, like lengths, times or temperatures. To find the biggest or the smallest, compare the numbers.',tbl([['toy car','distance'],['red','35 cm'],['blue','80 cm'],['green','50 cm']])],
  ['Careful with times! In a race, the fastest one takes the shortest time. If one runner takes 20 seconds and another takes 30 seconds, the 20-second runner was faster.',lab([['🏃','20 seconds: faster'],['🚶','30 seconds: slower']])],
  ['To find a difference, take the smaller number from the bigger one. The blue car went 80 cm and the red car went 35 cm. 80 take away 35 is 45, so the blue car went 45 cm further.',E('80 − 35 = 45',40),'To find a difference, take the smaller number from the bigger one. The blue car went 80 centimetres and the red car went 35 centimetres. 80 take away 35 is 45, so the blue car went 45 centimetres further.'],
  ['On a bar chart, the taller the bar, the bigger the number. On a line graph, a line going up means the amount is getting bigger.',`<svg viewBox="0 0 220 120" width="220"><rect width="220" height="120" rx="10" fill="#fffdf6"/><rect x="30" y="60" width="30" height="50" fill="#7cd6ff"/><rect x="80" y="20" width="30" height="90" fill="#ff8fc0"/><rect x="130" y="80" width="30" height="30" fill="#ffe48a"/><line x1="20" y1="110" x2="200" y2="110" stroke="#333" stroke-width="2"/></svg>`],
  ['Last, ask what the results mean. Look for what was different between the tests: that is probably what caused the difference in the results.',E('🤔 ➡️ ✅')]],
 ex:['Toy car test: red 35 cm, blue 80 cm, green 50 cm. Which car went furthest?','furthest means the biggest distance. Compare: 80 is bigger than 50, and 50 is bigger than 35.','So the blue car went furthest.'],
 tap:['Snail race times: Sid 9 minutes, Sal 4 minutes, Sue 6 minutes. Which snail was fastest?','Sal',['Sid','Sue','they were all the same']],
 C:{
  'Shadow lengths: 9 am 80 cm, 12 noon 20 cm, 3 pm 60 cm. When was the shadow shortest?':['Shortest means the smallest number. Find it.','shortest means the smallest number. Look at 80, 20 and 60. Which is smallest, and what time does it go with?'],
  'Shadow lengths: 9 am 80 cm, 12 noon 20 cm, 3 pm 60 cm. When was the shadow longest?':['Longest means the biggest number. Find it.','longest means the biggest number. Look at 80, 20 and 60. Which is biggest, and what time does it go with?'],
  'Ice melted in: sun 5 min, shade 15 min, fridge 60 min. Where did it melt fastest?':['Fastest melting takes the shortest time. Find the smallest number.','careful: the biggest number is not the fastest here. The quickest melt takes the fewest minutes. Look at 5, 15 and 60. Which is smallest, and where was that ice?'],
  'Ice melted in: sun 5 min, shade 15 min, fridge 60 min. How much longer did the shade take than the sun?':['How much longer means find the difference. Take the smaller from the bigger.','how much longer means find the difference. The shade took 15 minutes and the sun took 5. Take the smaller number from the bigger one: 15 take away 5.'],
  'Bounce heights: rubber 60 cm, tennis 45 cm, foam 10 cm. Which bounced highest?':['Highest means the biggest number.','highest means the biggest height. Look at 60, 45 and 10. Which number is biggest, and which ball goes with it?'],
  'Bounce heights: rubber 60 cm, tennis 45 cm, foam 10 cm. Which bounced lowest?':['Lowest means the smallest number.','lowest means the smallest height. Look at 60, 45 and 10. Which number is smallest, and which ball goes with it?'],
  'Plant growth in a week: window 12 cm, cupboard 3 cm. Both plants had the same water and soil. What does this suggest?':['What was different between the two places?','the window plant grew much more than the cupboard plant, and both had the same water and soil. What does a window have that a dark cupboard does not?'],
  'Water left after a day: covered cup 200 ml, open cup 150 ml. Why is there less in the open cup?':['Where can water go from an open cup?','the covered cup kept all its water. The cup did not leak, and nobody drank it. Where can water go from an open cup on a warm day?'],
  'Water left after a day: covered cup 200 ml, open cup 150 ml. Both cups started with 200 ml. How much evaporated from the open cup?':['Take what is left from what it started with.','both cups started with 200 ml, and the open cup has 150 ml left. Take the smaller number from the bigger one: 200 take away 150.'],
  'A bar chart shows how many birds came each day. What does the tallest bar show?':['A taller bar means a bigger number.','each bar stands for a number of birds. The taller the bar, the bigger the number. So what does the tallest bar tell you about that day?'],
  'A line graph of temperature goes up all morning. What happened to the temperature?':['Line going up: numbers getting bigger or smaller?','a line going up means the numbers are getting bigger. Do bigger temperature numbers mean hotter or colder?'],
  'Magnets: A picked up 12 clips, B picked up 4, C picked up 8. Order them from strongest.':['More clips means a stronger magnet. Start with the biggest number.','more clips means a stronger magnet. Put the numbers in order from biggest to smallest: 12 first, then which, then which? Then match each number to its letter.'],
  'Sound tests: a drum was heard 30 m away, a whistle 50 m, a clap 10 m. Which could be heard furthest away?':['Furthest away means the biggest distance.','careful: you do not need to take away here. Furthest means the biggest distance. Look at 30, 50 and 10. Which is biggest, and which sound goes with it?']},
 why:[
  ['A faster melt takes more or fewer minutes?','Fewer minutes',['More minutes','The same minutes'],'The quickest one finishes first, so it has the smallest time.','Fastest: which finishes first?'],
  ['Why does the tallest bar on a bar chart show the biggest number?','The height of each bar stands for its number',['Tall bars are coloured in more','The tallest bar always comes first'],'Each bar is drawn up to its number on the scale, so the biggest number gets the tallest bar.','What does the height of a bar show?'],
  ['Why does a covered cup help us work out how much water evaporated?','Nothing can evaporate from it, so it shows what the open cup should still have',['It makes the water evaporate faster','It keeps the water colder for drinking'],'Comparing the open cup with the covered cup shows how much water went into the air.','What does the lid stop?'],
  ['Why do we take the smaller number from the bigger one to find a difference?','The difference is how much more the bigger one is',['Adding is not allowed in science','It makes the answer bigger'],'Taking away tells us the gap between the two numbers.','What is a difference?']]});

/* =================== Year 5: life cycles =================== */
reg('s5cyc',{gen:'which idea about life cycles fits this question?',
 intro:[
  ['A life cycle is how a living thing is born, grows up, has young of its own, and dies. Most mammals give birth to live young, and all mammals feed their young on milk.',lab([['🐄','calf born live'],['🍼','fed on milk']])],
  ['A few mammals are different: the platypus and the echidna lay eggs. They still have fur and feed their babies milk, so they are mammals.',lab([['🥚','platypus: lays eggs'],['🍼','still feeds milk']])],
  ['Birds lay eggs with hard shells. The parents keep the eggs warm until the chicks hatch.',E('🐦🥚🐣')],
  ['Some animals change shape completely as they grow. This is called metamorphosis. A butterfly goes from egg to caterpillar to chrysalis to adult. A frog goes from egg, called frogspawn, to tadpole to froglet to adult.',arrow([['🥚','egg'],['🐛','caterpillar'],[chrysalis,'chrysalis'],['🦋','adult']])],
  ['Plants reproduce too. In sexual reproduction, the stamen, the male part, makes pollen. Pollen lands on the stigma, the sticky top of the female part. Then a male cell from the pollen joins an egg cell, and a seed forms.',fig('flower',{},E('🌸'))],
  ['Some plants make new plants without seeds or pollen: from runners, like strawberries, from bulbs, like daffodils and onions, or from cuttings. This is asexual reproduction.',lab([['🍓','runners'],['🧅','bulbs'],['✂️🌿','cuttings']])],
  ['Scientists study life cycles. Jane Goodall spent over 60 years studying wild chimpanzees in Tanzania. Sir David Attenborough is famous for presenting wildlife films, like Blue Planet.',E('🐒🔍 &nbsp; 🎥🌊')]],
 ex:['Ladybirds hatch from eggs as larvae, make a pupa, then come out as adult ladybirds. Is that metamorphosis?','the larva looks nothing like the adult ladybird. Its body is completely rebuilt inside the pupa.','So yes: a ladybird goes through metamorphosis, just like a butterfly.'],
 tap:['A spider plant grows small new plants on long stems, and they root in the soil. How is it reproducing?','without seeds, from a part of the plant',['by laying eggs','by metamorphosis','by pollen joining an egg cell']],
 C:{
  'What are the four stages of a butterfly\'s life cycle?':['Which list belongs to an insect, not a frog, a person or a plant?','the other lists belong to a frog, a person and a plant. A butterfly starts as an egg, and what hatches out crawls about munching leaves. What does it make next, before it has wings?'],
  'What is the name for a big change in body shape as an animal grows, like a tadpole to a frog?':['Which word means a complete change of shape?','pollination is about pollen, evaporation is water turning into a gas, and germination is a seed starting to grow. Which word means a complete change of body shape?'],
  'Which animal goes through egg, tadpole, froglet, adult?':['Which animal starts life as a tadpole?','a tadpole lives in a pond and grows legs. A bird hatches as a chick, a butterfly as a caterpillar, and a dog is born live. Which animal was once a tadpole?'],
  'Mammals usually...':['Think of a cow and her calf. How is the calf born, and what does it drink?','think of a cow with her calf, or a cat with her kittens. Were the babies born live, or did they hatch? What do they drink?'],
  'Birds reproduce by...':['Think of a hen. How do chicks start life?','birds do not give birth to live young, and they do not make seeds. Think of a hen sitting on her nest. What is she keeping warm?'],
  'Which mammal lays eggs?':['Which one is the unusual mammal from Australia?','cats, whales and horses all give birth to live young. One mammal from Australia, with a bill like a duck, is different. Which one?'],
  'How can some plants reproduce without seeds?':['Can a new plant grow from a piece of an old one?','plants do not lay eggs, fly or hibernate to make new plants. Think of a strawberry plant, an onion, or a stem snipped off and put in water. What grows the new plants there?'],
  'Strawberry plants send out long stems that grow new plants. These are called...':['What do we call stems that creep along the ground?','these stems are not roots, petals or pollen tubes. They creep along the ground away from the plant and grow new plants. What are they called?'],
  'Sexual reproduction in plants needs...':['What must pollen reach for a seed to form?','cuttings and runners are ways plants grow without seeds. Sexual reproduction needs flowers, and the male cell in pollen must join a female cell. What must the pollen reach?'],
  'Which part of the flower makes pollen?':['Which is the male part of the flower?','pollen is made by the male part of the flower. The stigma is the female part that catches pollen, and petals and sepals do not make it. Which part is male?'],
  'Which part of the flower catches pollen?':['Which part is the sticky top of the female part?','the stamen and its anther make pollen: they do not catch it. Roots are under the ground. Which part is the sticky top of the female part?'],
  'Who studied chimpanzees in Tanzania for over 60 years?':['Who is famous for living alongside wild chimpanzees?','Marie Curie studied radioactivity, Charles Darwin studied how living things change over time, and Isaac Newton studied gravity. Which scientist spent her life studying wild chimpanzees?'],
  'Which British naturalist is famous for presenting wildlife films, like Blue Planet?':['Who is famous for nature programmes on television?','Isaac Newton was a scientist, Charles Dickens was a writer, and Winston Churchill was a Prime Minister. Who presents nature programmes on television?']},
 why:[
  ['Why is the platypus surprising?','It is a mammal that lays eggs',['It is a bird with fur','It is a fish that walks'],'It has fur and feeds its young milk, like all mammals, but it lays eggs.','What do most mammals not do?'],
  ['Why do we say a frog goes through metamorphosis?','Its body changes shape completely, from tadpole to adult',['It grows a little bigger each year','It lays lots of eggs'],'A tadpole has a tail and gills and lives in water. It changes completely into a frog with legs and lungs.','Does a tadpole look like a frog?'],
  ['Why does pollen need to reach the stigma?','So a male cell can join an egg cell and make a seed',['So the flower can change colour','So the petals can grow'],'Sexual reproduction in plants needs pollen to reach the female part, so a seed can form.','What forms after pollen joins the egg cell?'],
  ['Why are runners a way to reproduce without seeds?','A new plant grows from a piece of the old plant',['Runners are a kind of seed','Runners carry pollen to other flowers'],'A runner puts down roots and grows into a new plant: no pollen or seeds are needed.','Where does the new plant come from?']]});

/* =================== Year 5: growing older =================== */
reg('s5age',{gen:'which idea about growing up fits this question?',
 intro:[
  ['Humans grow through stages: baby, child, teenager, adult, then old age.',arrow([['👶','baby'],['🧒','child'],['🧑','teenager'],['🧔','adult'],['👵','old age']])],
  ['Before birth comes gestation: the time a baby grows inside its mother. For a human it is about 40 weeks, which is around 9 months.',E('🤰 40 weeks',40)],
  ['Each animal has its own gestation. Bigger animals usually have longer ones: an elephant about 22 months, a horse about 11 months, a cat about 2 months, and a mouse only about 3 weeks.',lab([['🐘','22 months'],['🐴','11 months'],['🐈','2 months'],['🐭','3 weeks']])],
  ['Babies grow fastest of all, then children grow steadily. Adolescence is the stage between childhood and adulthood. It starts at about 10 to 13, with puberty: the time when the body changes into an adult body.',E('👶📈 &nbsp; 🧒➡️🧑')],
  ['In old age, bones can grow weaker and hair turns grey. Exercise and a balanced diet help keep us healthy as we age.',E('👴 &nbsp; 🏃🥗')]],
 ex:['A giraffe is much bigger than a dog. Which would you expect to have the longer gestation?','bigger animals usually have longer gestations, because a big baby takes a long time to grow.','So the giraffe: about 15 months, compared with about 2 months for a dog.'],
 tap:['Which of these animals would you expect to have the shortest gestation?','a hamster',['a cow','a horse','a rhino']],
 C:{
  'What are the stages of human life in order?':['Start with how we are born, then put the rest in order.','we are born as babies. Which stage comes after being a baby, and which comes just before being an adult? Old age comes last.'],
  'What do we call the time when a child\'s body changes into an adult\'s?':['Which word is about a child\'s body changing?','hibernation is a winter sleep, metamorphosis is the big change of shape in insects and frogs, and germination is a seed starting to grow. Which word is about a child\'s body becoming an adult\'s?'],
  'About how long does a human baby grow inside its mother?':['About 40 weeks. Which choice is closest?','a human baby grows inside its mother for about 40 weeks. That is much longer than 9 weeks, but well under a year. Which choice fits?'],
  'What is the time a baby grows inside its mother called?':['Which word is the time before birth?','migration is a long journey, hibernation is a winter sleep, and evaporation is water turning into a gas. Which word is the time a baby grows before it is born?'],
  'Which of these animals has the longest gestation, about 22 months?':['Which of these animals is the biggest?','bigger animals usually take longer to grow before they are born. Which of these animals is by far the biggest?'],
  'Which animal has one of the shortest gestations, about 3 weeks?':['Which of these animals is the smallest?','smaller animals usually have shorter gestations. Which of these animals is by far the smallest?'],
  'As people get very old, what often happens?':['Think of very old people. What changes?','people do not grow taller or get new teeth in old age, and they still need food. Think of very old people you know. What happens to their hair and their bones?'],
  'After we are born, when do we grow fastest?':['Think how quickly a new baby outgrows its clothes.','a new baby outgrows its clothes in weeks. Adults stop growing taller, and old people do not grow. At which age do we grow fastest after birth?'],
  'How long is a horse\'s gestation?':['A horse is big, but smaller than an elephant.','an elephant takes about 22 months, and a human about 9 months. A horse is a big animal too. Does it take days, about a week, nearly a year, or years?'],
  'What helps people stay healthy as they age?':['Which choice keeps the heart, muscles and bones strong?','sweets, never moving and staying up all night are all bad for the body. Which choice keeps the heart, muscles and bones strong?'],
  'Teenagers are going through...':['Which stage comes between childhood and adulthood?','infancy is being a baby, old age comes last, and gestation is before birth. Which stage comes between being a child and being an adult?'],
  'Which stage comes straight after childhood?':['Which stage are teenagers in?','after childhood we are not yet adults. Infancy comes before childhood, and old age is at the end. Which stage are teenagers in?']},
 why:[
  ['Why does an elephant take so long to be born?','Its baby is huge and needs a long time to grow',['It waits for warm weather','Elephants are lazy'],'Bigger babies generally take longer to develop inside their mother.','How big is a baby elephant?'],
  ['Why do we call the teenage years adolescence, not childhood?','The body is changing from a child\'s into an adult\'s',['Teenagers are not allowed to play','Teenagers stop growing'],'Adolescence is the stage between childhood and adulthood, when puberty changes the body.','What is changing in adolescence?'],
  ['Why do older people need to keep exercising?','Exercise keeps the heart, muscles and bones strong',['Exercise makes hair go grey','Old people do not need food'],'Bones and muscles can weaken with age. Exercise helps keep them strong.','What does exercise do for the body?'],
  ['Why does a mouse have a much shorter gestation than a horse?','A tiny mouse baby takes much less time to grow',['Mice do not like waiting','Horses are slow'],'Smaller babies usually take less time to develop inside their mother.','How big is a baby mouse?']]});

/* =================== Year 5: changing materials =================== */
reg('s5mat',{gen:'which idea about materials fits this question?',
 intro:[
  ['When sugar dissolves in water, it breaks into tiny bits, too small to see, that spread all through the water. The mix is called a solution. Things that dissolve are soluble. Things that do not dissolve, like sand, are insoluble.',lab([['🥄💧','sugar: soluble'],['🏖️💧','sand: insoluble']])],
  ['Dissolving is not melting. Melting needs heat, and turns a solid into a liquid. Dissolving needs a liquid for the solid to mix into.',lab([['🧊🔥','melting'],['🥄💧','dissolving']])],
  ['We can separate mixtures. A sieve keeps big bits and lets small bits through. Filter paper lets water through but catches grains, like sand. A magnet pulls out iron. Evaporating the water leaves a dissolved solid, like salt, behind.',lab([['🥣','sieve'],['☕','filter'],['🧲','magnet'],['☀️','evaporate']])],
  ['A reversible change can be undone: melting, freezing and dissolving. Melted chocolate sets solid again when it cools.',E('🍫 ⇄ 🫗')],
  ['An irreversible change makes a new material and cannot be undone: burning, cooking, rusting, and mixing vinegar with bicarbonate of soda, which makes a new gas, carbon dioxide.',lab([['🔥','burning'],['🎂','baking'],['🔩','rusting'],['🫧','fizzing']])],
  ['Thermal insulators stop heat moving through them, like wool, plastic and wood. Metals, like copper and iron, are thermal conductors: heat moves through them easily.',lab([['🧶','wool: insulator'],['🍳','metal pan: conductor']])]],
 ex:['How could you separate steel paper clips from rice?','steel is magnetic, but rice is not. Both are too big to pass through a sieve, so a sieve would not help.','So use a magnet: it pulls out the paper clips and leaves the rice.'],
 tap:['Is frying an egg a reversible or an irreversible change?','irreversible: a new material forms',['reversible: it can be undone','it is dissolving','it is not a change at all']],
 C:{
  'Sugar stirred into hot tea disappears. What has it done?':['The sugar mixes into a liquid and seems to vanish. What is that called?','careful: melting needs heat to turn a solid into a liquid, and the sugar is still there, in tiny bits. It mixed into the tea and spread out. What is the word for that?'],
  'A liquid with something dissolved in it is called a...':['What do we call sugary water or salty water?','a solid keeps its shape, a sieve is a tool, and a magnet pulls iron. What is the word for a liquid with something mixed right into it, like salt water?'],
  'How can you get salt back from salty water?':['Can salt go into the air? Can water?','the salt is in tiny bits, too small for a sieve, and salt is not magnetic. If you leave salty water in the sun, which part goes into the air, and which part is left behind?'],
  'How can you separate sand from water?':['Which method lets water through but catches grains?','sand does not dissolve, and it is not magnetic. You need something with tiny holes that lets water through but catches the grains. Which method is that?'],
  'How can you separate iron filings from sand?':['Which one is magnetic: iron or sand?','iron filings and sand grains are both tiny, so a sieve with big holes would let both through. Iron does something that sand does not. What pulls iron?'],
  'How can you separate rice from flour?':['Which bits are big and which are tiny?','rice grains are big and flour is a fine powder. Neither is magnetic. Which tool has holes that let small bits through and keep big bits?'],
  'Which of these does NOT dissolve in water?':['Which one would sink to the bottom and stay there?','stir each one into water. Salt, sugar and coffee granules vanish into the water. Which one sinks and stays there?'],
  'A material that dissolves is...':['Which word means a material can dissolve? It is not about magnets or seeing through.','sugar and salt vanish into water: they dissolve. Magnetic means pulled by a magnet, and transparent means see-through. Which word means it can dissolve?'],
  'What kind of change is melting chocolate?':['Can you undo it? Does it make a new material?','melted chocolate is still chocolate, and when it cools it sets solid again. No gas is made and no new material forms. Can the change be undone?'],
  'What kind of change is baking a cake?':['Can you get the eggs and flour back?','baking is not dissolving or filtering. After baking, can you get the raw eggs and flour back out of the cake? If not, can the change be undone?'],
  'What kind of change is burning wood?':['Can ash and smoke turn back into wood?','burning is not melting or evaporating. The wood turns into ash, smoke and gases. Can you turn them back into wood?'],
  'Mixing vinegar and bicarbonate of soda makes...':['The mixture fizzes. What are the bubbles?','when vinegar and bicarbonate of soda mix, they fizz. Fizzing means bubbles of a gas are being made. Which choice is a gas?'],
  'What kind of change is iron going rusty?':['Can rust turn back into shiny iron?','rusting is not dissolving or freezing. Iron joins with oxygen and water to make rust, which is a new material. Can it easily be turned back?'],
  'Which material is a good thermal insulator?':['A thermal insulator stops heat getting through. Is it a metal?','copper, iron and aluminium are metals, and heat travels through metals easily: think of a hot metal pan. Which choice is not a metal and traps lots of air?']},
 why:[
  ['Why is baking a cake irreversible?','Heat makes new materials, so you cannot get the eggs back',['The cake is too big','The oven locks it in'],'A new material has formed, so the change cannot be undone.','Can you get the eggs back?'],
  ['Why does filtering separate sand from water but not salt from water?','Dissolved salt is in tiny bits that pass through the filter',['Salt is heavier than sand','Filters only work on hot water'],'Dissolved salt is broken into bits too small to see, so they go through the filter paper with the water. Sand grains are too big and get caught.','How big are the bits of dissolved salt?'],
  ['Why can we get salt back by evaporating salty water?','The water goes into the air, but the salt stays behind',['The salt turns into water','Evaporating makes more salt'],'Only the water evaporates. The salt cannot go into the air, so it is left behind as crystals.','Which part can go into the air?'],
  ['Why is wool good for keeping warm?','It traps air, which stops heat escaping',['Wool makes its own heat','Wool is a metal'],'Wool is a thermal insulator: the air trapped in it stops heat moving out.','What does wool trap?'],
  ['Why is melting chocolate a reversible change?','It sets solid again when it cools, and no new material is made',['Chocolate is brown','It still tastes sweet'],'A change that can be undone, with no new material made, is reversible.','Can you undo it?']]});

/* =================== Year 5: the solar system =================== */
reg('s5sp',{gen:'which idea about the solar system fits this question?',
 intro:[
  ['Our solar system has the Sun in the middle, with 8 planets travelling round it. In order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. A memory trick: My Very Easy Method Just Speeds Up Naming. Pluto is now called a dwarf planet.',chips(['☀️ Sun','Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'])],
  ['Mercury is the closest planet to the Sun, and Neptune is the furthest from the Sun. Jupiter is the largest planet. Saturn is famous for its bright rings. Mars looks red because of its rusty dust.',lab([['🔴','Mars: red'],['🟠','Jupiter: largest'],['🪐','Saturn: rings']])],
  ['Venus is the hottest planet, even hotter than Mercury, because its thick air traps heat like a blanket.',E('🌫️🔥')],
  ['The Earth spins on its axis once every 24 hours. Our side faces the Sun, which gives us day, then turns away, which gives us night. The Earth spins from west to east, so the Sun seems to rise in the east and set in the west.',E('🌍🔄 ☀️')],
  ['The Earth orbits the Sun once a year: about 365 days. The Moon orbits the Earth in about 27 days, roughly once a month. The Sun, the Earth and the Moon are all roughly spheres, round like balls.',E('🌕 ➰ 🌍 ➰ ☀️'),'The Earth orbits the Sun once a year: about 365 days. The Moon orbits the Earth in about 27 days, roughly once a month. The Sun, the Earth and the Moon are all roughly spheres, round like balls.'],
  ['In 1969, Neil Armstrong became the first person to walk on the Moon.',E('🧑‍🚀🌕')]],
 ex:['Is it day or night in the UK when the UK is turned away from the Sun?','day is when our side of the Earth faces the Sun. When we are turned away, no sunlight reaches us.','So it is night in the UK.'],
 tap:['Which planet comes between Earth and Jupiter?','Mars',['Venus','Saturn','Mercury']],
 C:{
  'Which planet is closest to the Sun?':['Say the planets in order from the Sun. Which comes first?','say the planets in order from the Sun, using My Very Easy Method Just Speeds Up Naming. Which planet comes first?'],
  'Which is the largest planet?':['Which planet is the biggest giant?','Earth and Mars are small rocky planets. Saturn is big, but one gas giant is even bigger. Which one?'],
  'Which planet is famous for its rings?':['Which planet is drawn with a wide, bright ring?','Mars, Mercury and Venus are small rocky planets with no rings. Which planet is drawn with a wide ring round it?'],
  'Which planet is called the Red Planet?':['Which planet is covered in rusty dust?','rust is red-orange. Which planet is covered in rusty, iron-rich dust?'],
  'Which planet is furthest from the Sun?':['Say the planets in order from the Sun. Which comes last?','careful: Pluto is no longer counted as a planet. Say the planets in order from the Sun. Which one is last, after Uranus?'],
  'Which is the hottest planet?':['Closest is not always hottest. Which planet has a heat-trapping blanket of air?','careful: Mercury is the closest to the Sun, but it is not the hottest. One planet has thick air that traps heat like a blanket. Which one?'],
  'How long does the Earth take to go round the Sun?':['One trip round the Sun takes one year.','one trip round the Sun takes one year. How many days are there in a year?'],
  'Why do we have day and night?':['Does the Sun move round us, or do we turn?','careful: the Sun only seems to move across the sky. The Moon and clouds do not make night. What does the Earth do, all day and all night?'],
  'How long does the Earth take to spin once?':['One spin gives one day and one night.','one full spin of the Earth gives one day and one night together. How many hours are there in a day?'],
  'How long does the Moon take to go once around the Earth?':['Think of the word month. Where does it come from?','the Moon takes a few weeks to go round the Earth. A year is far too long, a day is far too short, and a week is too short too. The word month comes from the word Moon. Which fits?'],
  'What shape are the Sun, Earth and Moon?':['What shape is a ball?','photos from space show the Earth and the Moon round from every side, not flat. Gravity pulls them into a ball shape. What is a ball shape called?'],
  'Which way does the Sun appear to move across the sky?':['Where does the Sun rise, and where does it set?','the Sun rises in the morning on one side of the sky and sets in the evening on the other. Where does it rise, and where does it set?'],
  'Who first walked on the Moon in 1969?':['Who stepped out of Apollo 11 in 1969?','Yuri Gagarin was the first person in space, in 1961, but he never went to the Moon. Tim Peake is a British astronaut who went to the space station. Isaac Newton lived long before rockets. Who walked on the Moon?'],
  'How many planets are in our solar system?':['Count the words in My Very Easy Method Just Speeds Up Naming.','count the planets with the memory trick My Very Easy Method Just Speeds Up Naming: one word for each planet. Careful: Pluto is no longer counted. How many words are there?']},
 why:[
  ['Why do we have day and night?','The Earth spins on its axis',['The Sun goes round the Earth','The Moon covers the Sun'],'Our side of the Earth turns towards the Sun, then away from it.','What does the Earth do every 24 hours?'],
  ['Why is Venus hotter than Mercury, even though Mercury is closer to the Sun?','Venus has thick air that traps heat',['Venus is bigger than the Sun','Mercury gets no sunlight'],'Venus\'s thick air, mostly carbon dioxide, traps heat like a blanket.','What is Venus\'s air like?'],
  ['Why does the Sun seem to rise in the east?','The Earth spins from west to east',['The Sun goes round the Earth','The east is warmer'],'As the Earth turns, the eastern sky is the first to face the Sun each morning.','Which way does the Earth spin?'],
  ['Why is Pluto not counted as one of the planets?','It is now called a dwarf planet',['It is too hot','It has been destroyed'],'Scientists decided in 2006 that Pluto is a dwarf planet, so there are 8 planets.','What kind of planet is Pluto now?']]});

/* =================== Year 5: forces and machines =================== */
reg('s5frc',{gen:'which idea about forces fits this question?',
 intro:[
  ['Gravity is a force that pulls everything towards the centre of the Earth. That is why things fall when you drop them. Isaac Newton explained how gravity works.',E('🍎⬇️🌍')],
  ['Mass is how much stuff something has, measured in kilograms. Weight is how hard gravity pulls on that mass. Weight is a force, so it is measured in newtons, like all forces.',lab([['⚖️','mass: kilograms'],['⬇️','weight: newtons']])],
  ['Air resistance and water resistance push against things moving through air or water, and slow them down. A wide parachute catches lots of air. A pointed, streamlined boat cuts through water with less resistance.',lab([['🪂','wide: lots of air resistance'],['🚤','pointed: less water resistance']])],
  ['Friction acts when surfaces rub together. Rough surfaces, like grass, make more friction than smooth ones, like a wooden floor.',lab([['🌱','grass: rough'],['🪵','floor: smooth']])],
  ['A lever is a bar that turns on a fixed point called the pivot, or fulcrum, like a seesaw. Push the long end down a long way, and the short end lifts a heavy load a little way. A small push becomes a big push.',lever()],
  ['A pulley is a wheel with a rope over it. Pulling down on the rope lifts the load up: it changes the direction of the force.',fig('machines',{m:'pulley'},E('🏗️'))],
  ['Gears are wheels with teeth that lock together. Count the teeth. If a big gear has 20 teeth and a small gear has 10, the small gear turns round twice for every one turn of the big gear.',E('⚙️ 20 &nbsp; ⚙️ 10',40)]],
 ex:['A small gear with 10 teeth turns a big gear with 30 teeth. How many times must the small gear turn to turn the big gear once?','each turn of the small gear moves 10 teeth along. The big gear has 30 teeth, and 30 is three lots of 10.','So the small gear turns 3 times for each turn of the big gear. The big gear turns more slowly.'],
 tap:['Ella pulls her sledge over snow, then over a rough gravel path. Where is it harder to pull?','on the rough gravel path',['on the snow','the same on both','it is never hard']],
 C:{
  'What force pulls objects towards the Earth?':['Drop a ball. Which force pulls it down?','friction acts when surfaces rub, air resistance pushes against moving things, and magnetism pulls on iron. When you drop a ball, which force pulls it down to the ground?'],
  'Which scientist is famous for thinking about gravity after seeing an apple fall?':['The unit of force is named after him.','Charles Darwin studied how living things change, and Mary Anning found fossils. Galileo studied falling things too, but the famous apple story is about another scientist. The unit of force is named after him. Who?'],
  'What slows a parachute as it falls?':['What pushes back on a parachute as it moves through the air?','gravity pulls the parachute down, so it does not slow it. It is not touching the ground, so it is not friction. What pushes back on it as it moves through the air?'],
  'Why are boats pointed at the front?':['Does a pointed front make it easier or harder to push through water?','water pushes against a boat as it moves. A pointed front cuts through the water like a knife. Does that make the push against the boat bigger or smaller?'],
  'A lever helps you lift heavy things with...':['A lever turns a small push into a big push. Does lifting get easier or harder?','a lever turns a small push into a big push. Every lever has a pivot, and magnets have nothing to do with it. So does lifting get easier or harder?'],
  'What is the fixed point a lever turns on called?':['What is the point in the middle of a seesaw called?','the load is what you lift, and a pulley and a gear are other machines. A seesaw turns on a fixed point in the middle. What is that point called?'],
  'Which simple machine uses a wheel and rope to lift things?':['Which machine has a rope over a wheel?','a lever is a bar, a gear is a toothed wheel, and a ramp is a slope. Which machine has a rope running over a wheel?'],
  'Interlocking wheels with teeth are called...':['What are toothed wheels called?','pulleys use ropes, levers are bars, and springs stretch. What do we call wheels with teeth that lock together?'],
  'Which is an example of a lever?':['Which one is a bar that tips up and down on a pivot?','a lever is a long bar that turns on a pivot. A flag pole stays still, a ball rolls, and a mirror reflects. Which one tips up and down on a pivot?'],
  'A big gear turns a small gear. The small gear turns...':['Count the teeth: which gear has fewer to go round?','the small gear has fewer teeth. Each time the big gear turns once, all its teeth push past, so the small gear has to go round more than once to keep up. Does it spin more quickly or more slowly than the big gear?'],
  'What is an object\'s weight?':['Weight is a force. Which force pulls things down?','weight is not about size, colour or temperature. Weight is a force. Which force pulls every object towards the Earth?'],
  'Weight is measured in...':['Weight is a force. What unit do we use for forces?','careful: kilograms measure mass, the amount of stuff. Weight is a force, and forces are measured in a unit named after a famous scientist. Which unit?'],
  'Why does a ball roll further on a smooth floor than on grass?':['Which surface is rougher, grass or a smooth floor?','gravity and air resistance are the same on the floor and on the grass. Grass is rough, so it rubs on the ball more. Does the smooth floor have more or less of that rubbing force?']},
 why:[
  ['Why does a lever make lifting easier?','A long arm turns a small push into a big push',['It makes things lighter','It uses magnets'],'Pushing a long way at one end gives a big force over a short distance at the other.','What does a long arm do?'],
  ['Why does a parachute fall slowly?','Its wide canopy makes lots of air resistance',['It is lighter than air','Gravity stops working on it'],'The wide parachute pushes against lots of air, and the air pushes back, slowing it down. Gravity still pulls it.','What pushes back on the parachute?'],
  ['Why is weight measured in newtons, not kilograms?','Weight is a force, and forces are measured in newtons',['Kilograms are only for food','Newtons are bigger than kilograms'],'Kilograms measure mass, the amount of stuff. Weight is the pull of gravity, which is a force.','Is weight a force?'],
  ['Why is a pulley useful for lifting a bucket up from a well?','You can pull down to lift the bucket up',['It makes the bucket lighter','It switches gravity off'],'A pulley changes the direction of the force: pulling down on the rope lifts the load up.','Which way do you pull?'],
  ['Why do racing cyclists crouch down low?','To reduce air resistance',['To get closer to the road','To make gravity weaker'],'A smaller, streamlined shape pushes against less air, so less air resistance slows them down.','What slows a cyclist down?']]});
})();
