/* audit 7 Dec 2026: fixes for the units in packet arts-music-writing-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Orchestra Castle (beat, echo, family, highlow, read, match, name, updown, size), Draw With Me (lines, shapes, animals, detail)
   and Art Studio (mix, paint, sculpt, artists, makers, texture).
   Every unit: a lesson that teaches the method (and the facts) for every kind of question in its bank, a worked example that is not the
   question she then taps, a last-beat TAP she works out, a walk-through about THIS question that stops one step short and names the usual
   mistake, a reveal with the answer and the reason, a short cue for the hint strip (never the answer), and understanding questions about
   this unit. Question data (reasons, the harp/flute family reasons, "These are the tubular bells", the flute size reason, shiny = looks,
   Mondrian, the crayon-rubbing reasons, "a modelling tool", the wallpaper pattern question) was corrected in lands/orchestra.js and lands/studio.js. */
(function(){const T=TEACH;
const strip=T.strip,A=T.A,mcs=T.mcs;
/* speech: no emoji read aloud */
const NOEMO=s=>strip(s).replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}➡→｜·]/gu,' ').replace(/\s+([.,!?:;])/g,'$1').replace(/:\s*\./g,'.').replace(/\s+/g,' ').trim();
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:NOEMO(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const big=(h,fs=60)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const ansH=Q=>Q&&Array.isArray(Q.opts)&&Q.opts[Q.ans]!=null?`<div class="tv-row" style="font-size:56px">${Q.opts[Q.ans]}</div>`:'';
const tap=(text,html,opts,ans,no)=>({text,say:NOEMO(text),html,tap:{opts,ans,no:no||'Not that one. Have another look!'}});
const isPic=s=>!!s&&!/[a-z0-9]/i.test(s);
const norm=s=>strip(s).toLowerCase().replace(/[^a-z0-9\p{Extended_Pictographic}]/gu,'');
const m1=(re,s,i=1)=>{const m=re.exec(s||'');return m?m[i]:''};
/* the reveal: the reason, then the answer unless the reason already names it (a picture answer is spoken as "this one") */
const fin=Q=>{const a=strip(A(Q)),w=strip(Q.why||'');const text=!a||norm(w).includes(norm(a))?(w||'Now you know!'):`${w?w+' ':''}So it is ${a}.`;
 const o={};if(a&&isPic(a))o.say=NOEMO(text.split(a).join('this one'));return rv(text.trim(),ansH(Q),o)};
/* her own turn at the end of a lesson: a fresh question, shown and spoken, with its own options */
const finalTap=ex=>({text:'Your turn! '+ex.say,say:NOEMO('Your turn! '+ex.say),html:ex.html||'',tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Use the clue, like in the example.'}});
const sig=x=>x?(x.key||'')+'|'+x.say+'|'+A(x):'';
const fresh=(key,ex,bad=()=>false)=>{const ok=e=>e&&!e.__why&&!e.mount&&Array.isArray(e.opts)&&e.ans>=0&&!bad(e);if(ok(ex))return ex;const g=T.genFor(key);
 for(let i=0;i<80;i++){let e=null;try{e=g&&g()}catch(x){}if(ok(e))return e}return null};
/* lesson tail: one worked example (all its beats, with its answer), then her own TAP on a different question */
const tail=(key,walk,ex)=>{const out=[];const e=fresh(key,ex);const w=fresh(key,null,x=>!!e&&(sig(x)===sig(e)||x.say===e.say));
 if(w){out.push(b('Let\'s try one together.'));out.push(...walk(w).map(x=>Object.assign({},x,{reveal:false})))}
 if(e)out.push(finalTap(e));return out};
const whyWalk=Q=>[b('Think back to what we learned.'),rv(strip(Q.why||'')||'Now you know!')];
const W=f=>Q=>Q&&Q.__why?whyWalk(Q):f(Q);
const rnd2=(right,wrong)=>Math.random()<.5?{opts:[right,wrong],ans:0}:{opts:[wrong,right],ans:1};

/* =================== ORCHESTRA CASTLE =================== */
const CLAP={'ta':'👏','ti-ti':'👏👏','ta-a':'👏〰️','rest':'🤫'};
const patOf=Q=>(m1(/(?:went|goes) (.+)\./,Q&&Q.why)||'').split(/,\s*/).filter(Boolean);
const claps=p=>T.v.steps(p.map(x=>`${CLAP[x]||'👏'} ${x}`));
const clapRow=p=>p.map(x=>CLAP[x]||'👏').join(' &nbsp; ');
const wordRow=p=>p.map(x=>`${CLAP[x]||'👏'} ${x}`).join(' · ');
const nTaps=p=>p.reduce((s,x)=>s+({'ta':1,'ti-ti':2,'ta-a':1,'rest':0}[x]||0),0);
const KEYPIC=big('👏 ta &nbsp; 👏👏 ti-ti &nbsp; 👏〰️ ta-a &nbsp; 🤫 rest',30);
const NOTEKEY='Ta is one tap. Ti-ti is two quick taps. Ta-a is long: two beats. The squiggle is a rest. Shh!';
const NUMW=['one','two','three','four'];

/* ---- beat (Year 1) ---- */
const beatWalk=W(Q=>{const n=+m1(/beat(\d)/,Q&&Q.key)||3;const w=NUMW.slice(0,n).join(', ');
 return[b(`Listen to the count: ${w}. Nod your head on each number.`),
  b('Tap the drum each time a note lights up. Wait for the light. Then tap.'),
  rv(`${n} taps, with the same gap between each one: ${Array(n).fill('tap').join(', ')}. Keep it steady, like a ticking clock.`)]});
T.fix('K:orc:beat',{
 lesson:()=>{const r=rnd2('👏 · · 👏 · · 👏 · · 👏','👏👏👏 · · · · · 👏');
  return[b('A steady beat is like a clock: tick, tock, tick, tock. The gaps are all the same.',big('🕰️')),
  b('Clap with me: one, two, three. The gaps are all the same.',big('👏 · 👏 · 👏')),
  b('Listen to the count first. Then tap when a note lights up: tap, wait, tap, wait. Do not rush!'),
  tap('Which claps are a steady beat? Look at the gaps.','',r.opts,r.ans,'Steady means the same gap every time.')]},
 walk:beatWalk,
 cue:'Wait for each light, then tap. Keep the gaps the same.',
 why:mcs([['What is a steady beat like?','a clock',['a big bang','a sneeze'],'A clock goes tick, tock, tick, tock. The gaps are all the same.'],
  ['When do you tap the drum?','When it lights up',['Before the light','Any time'],'Wait for the light. Then the beat stays steady.']])});

/* ---- echo (Year 1) ---- */
const echoWalk=W(Q=>{const p=patOf(Q),s=p.join(', '),n=nTaps(p);
 return[b(`You heard: ${s}. Say it in your head first: ta for one clap, ti-ti for two quick claps.`),
  b('Now say it and clap it slowly. Ti-ti is two quick claps.',claps(p)),
  rv(`It went ${s}. That is ${n} ${n===1?'tap':'taps'} on the drum. Copy it!`,claps(p))]});
T.fix('K:orc:echo',{
 lesson:ex=>{let p=patOf(ex);if(!p.length)p=['ta','ti-ti','ta'];const alt=p.map(x=>x==='ta'?'ti-ti':'ta');const r=rnd2(clapRow(p),clapRow(alt));
  return[b('An echo copies what it hears. Listen, then play it back!'),
   b('Ta is one clap. Ti-ti is two quick claps.',big('👏 ta &nbsp; 👏👏 ti-ti',40)),
   b('Listen: ti-ti, ti-ti, ti-ti. Clap it: two quick claps, three times. That is six claps.',claps(['ti-ti','ti-ti','ti-ti'])),
   tap(`Your turn! Listen: ${p.join(', ')}. Which claps match?`,'',r.opts,r.ans,'Say it slowly: ta is one clap, ti-ti is two.')]},
 walk:echoWalk,
 cue:'Say ta or ti-ti for each sound, then clap it.',
 why:mcs([['What do you do in an echo game?','Copy it',['Stay quiet','Make up a new one'],'An echo is the same sound again.'],
  ['How many claps is ti-ti?','2',['1','5'],'Ti-ti is two quick claps. Ta is one clap.']])});

/* ---- read (Year 2) ---- */
const readWalk=W(Q=>{const p=patOf(Q),n=nTaps(p);
 return[b('Read the notes from left to right, like a book. Say each name before you play it.'),
  b('Ta: one tap. Ti-ti: two quick taps. Ta-a: tap and hold it. Rest: no tap.'),
  rv(`It goes ${p.join(', ')}. That is ${n} ${n===1?'tap':'taps'} on the drum, over four beats. Play each one when its note lights up.`,claps(p))]});
T.fix('K:orc:read',{
 lesson:()=>[b('Music can be written down! Each sign tells you what to play, and for how long.'),
  b(NOTEKEY,KEYPIC),
  b('Read from left to right: ta-a, ti-ti, ta. Tap and hold. Then two quick taps. Then one tap.',claps(['ta-a','ti-ti','ta'])),
  tap('Your turn! Look: ta, rest, ta, ta. What do you do on the rest?',claps(['ta','rest','ta','ta']),['stay quiet for one beat','tap twice'],0,'The squiggle means rest: no tap.')],
 walk:readWalk,
 cue:'Read left to right. Hold ta-a for two beats; stay quiet on a rest.',
 why:mcs([['How long is ta-a?','Two beats long',['Half a beat','No beats at all'],'Ta-a: one long sound. It lasts for two beats.'],['What do you do on a rest?','Stay quiet for a beat',['Play twice','Shout'],'A rest is a silent beat.']])});

/* ---- match (Year 2) ---- */
const matchWalk=W(Q=>{const p=patOf(Q),s=p.join(', ');
 return[b('Play it again and clap it back. Say ta, ti-ti or ta-a for each sound.'),
  b('Now say each answer out loud. Which one is the same? A rest is a gap.'),
  rv(`It went ${s}. Pick the notes that say ${s}.`,claps(p))]});
T.fix('K:orc:match',{
 lesson:()=>{const p=['ti-ti','ta','ti-ti','ta'],q=['ta','ti-ti','ta','ti-ti'];const r=rnd2(wordRow(p),wordRow(q));
  return[b('Let\'s match what we hear to what we see.'),
   b(NOTEKEY,KEYPIC),
   b('You hear: ta-a, ta, ta. Say it: ta-a, ta, ta. Now find the notes that say that.',claps(['ta-a','ta','ta'])),
   tap('Your turn! You hear: ti-ti, ta, ti-ti, ta. Which notes match?','',r.opts,r.ans,'Read each one out loud. Which starts with ti-ti?')]},
 walk:matchWalk,
 cue:'Say the rhythm words, then read each answer out loud.',
 why:mcs([['You want to match the notes. What do you do?','Say them out loud',['Count the colours','Pick the longest'],'Say ta and ti-ti for each one. Then you hear which is the same.']])});

/* ---- family (Year 1) ---- */
const FAMS='Strings: use a bow, or pluck. Woodwind: blow. Brass: buzz your lips. Percussion: hit it or shake it.';
const HOW={violin:'You hold it under your chin. You use a bow.',cello:'You sit with it at your knees. You use a bow.','double bass':'It is taller than you! You use a bow, or pluck it.',harp:'You pluck it with your fingers.',
 flute:'You hold it sideways. You blow across a little hole. Your lips do not buzz.',clarinet:'You blow through a reed in the mouthpiece.',oboe:'You blow through a thin double reed at the top.',bassoon:'You blow through a reed on a curved metal pipe.',
 trumpet:'You press your lips on the mouthpiece and buzz them.','French horn':'You buzz your lips. The sound comes out of the big, round bell.',trombone:'You buzz your lips and move the slide.',tuba:'You buzz your lips into its big mouthpiece.',
 timpani:'You hit the big drum with soft sticks.',xylophone:'You hit the wooden bars with beaters.',glockenspiel:'You hit the metal bars with little beaters.','tubular bells':'You hit the tall metal tubes with a hammer.'};
const famName=Q=>m1(/(?:This is the|These are the|This is a) (.+?)(?: drum)?\./,Q&&Q.say);
const famWalk=W(Q=>{const n=famName(Q);return[b(`Look at the ${n||'instrument'}. How do you play it? ${HOW[n]||''}`.trim(),Q.html),b('Bow or pluck? Strings. Blow? Woodwind. Buzz your lips? Brass. Hit or shake? Percussion.'),fin(Q)]});
T.fix('K:orc:family',{
 lesson:ex=>[b('The orchestra has four families of instruments. You can tell the family by how it is played.'),
  b(FAMS,big('🎻 🌬️ 🎺 🥁')),
  b('The flute is shiny metal. But it is woodwind. You blow, and your lips do not buzz.'),
  ...tail('K:orc:family',famWalk,ex)],
 walk:famWalk,
 cue:Q=>{const n=famName(Q);return n?`How do you play the ${n}: bow or pluck, blow, buzz your lips, or hit?`:'Bow or pluck, blow, buzz your lips, or hit?'},
 why:mcs([['You buzz your lips to play a trumpet. Which family is it?','brass',['strings','percussion'],'All the brass family are played with buzzing lips.'],
  ['How do you play a drum?','Hit it',['Blow it','Use a bow'],'You hit a drum. You shake bells. They are percussion.'],
  ['You blow across a flute. Which family is it?','woodwind',['brass','strings'],'A flute is metal. But your lips do not buzz. So it is woodwind.']])});

/* ---- highlow (Year 1) ---- */
const hlWalk=W(Q=>{const k=Q&&Q.key||'';const up=/true$/.test(k),dn=/false$/.test(k);
 return[b('Listen to the first note. Hum it.'),b('Now hum the next one. Did it go up or down?'),
  rv(up?'It went up, so the second note was higher.':dn?'It went down, so the second note was lower.':'Follow it with your voice: up is higher, down is lower.')]});
T.fix('K:orc:highlow',{
 lesson:()=>[b('High notes are squeaky, like a mouse. Low notes are deep, like a bear.'),
  b('Sing it! Squeak up high. Now growl down low.',big('🐭⬆️ &nbsp; 🐻⬇️')),
  b('Hum the first note. Then hum the next. Does your voice go up? It is higher. Does it go down? It is lower.'),
  b('A mouse squeaks. Then a bear growls. Your voice goes down. So the bear is lower.',big('🐭 ➡️ 🐻')),
  tap('Your turn! A bear growls, then a mouse squeaks. Is the second sound higher or lower?',big('🐻 ➡️ 🐭'),['⬆️ higher','⬇️ lower'],0,'Hum it: growl low, then squeak high.')],
 walk:hlWalk,
 cue:'Hum both notes. Did your voice go up or down?',
 why:mcs([['A mouse squeaks and a bear growls. Which is higher?','the mouse',['the bear','they are the same'],'Small things often make high sounds. The squeak is higher.'],
  ['You hum two notes and your voice goes up. The second note is…','higher',['lower','the same'],'When your voice goes up, the second note is higher.']])});

/* ---- name (Year 2) ---- */
const FOF={violin:'strings',cello:'strings','double bass':'strings',harp:'strings',flute:'woodwind',clarinet:'woodwind',oboe:'woodwind',bassoon:'woodwind',trumpet:'brass','French horn':'brass',trombone:'brass',tuba:'brass',timpani:'percussion',xylophone:'percussion',glockenspiel:'percussion','tubular bells':'percussion'};
const SND={violin:'high, smooth and singing',cello:'deep, warm and singing','double bass':'very low and rumbling',harp:'gentle plucked notes that ring like ripples',flute:'high, soft and breathy',clarinet:'smooth and warm',oboe:'high, reedy and a little nasal, a bit like a duck',bassoon:'low, reedy and a little grumbly',
 trumpet:'high, bright and bold','French horn':'warm, round and mellow',trombone:'low and bold, and it can slide',tuba:'very low and deep: oom-pah',timpani:'booming drum notes',xylophone:'hard, woody plinks that stop quickly',glockenspiel:'tinkly, bell-like pings','tubular bells':'big ringing sounds, like church bells'};
const orcCard=(k,n)=>{try{return `${LK.LANDS.orc.pic(k)}<small>${n}</small>`}catch(e){return n}};
const nameWalk=W(Q=>{const n=m1(/That was the (.+?)\./,Q&&Q.why);const f=FOF[n];
 return[b('Play it again. Is it high or low? Is it smooth? Is it buzzy? Is it a bang?'),
  b('Find the family first. Then think of size. Big ones play low. Small ones play high.'),
  rv(n?`That was the ${n}${SND[n]?': '+SND[n]:''}.${f?` It is in the ${f} family.`:''}`:strip(Q.why))]});
T.fix('K:orc:name',{
 lesson:()=>{const r=rnd2(orcCard('glockenspiel','glockenspiel'),orcCard('tuba','tuba'));
  return[b('Every instrument has its own voice.'),
   b('Strings are smooth. Woodwind is soft or reedy. Brass is bold and bright. Percussion pings and bangs.',big('🎻 🌬️ 🎺 🥁')),
   b('Big ones play low notes. Small ones play high notes. A tuba is very low. A trumpet is high.'),
   b('You hear a very low, smooth sound. Smooth means strings. Very low means big. It is the double bass.',orcCard('contrabass','double bass')),
   tap('Your turn! You hear tinkly pings, like little bells. Which instrument is it?','',r.opts,r.ans,'Tinkly pings: which one do you hit?')]},
 walk:nameWalk,
 cue:'Find the family from the sound, then listen: high or low?',
 why:mcs([['Which family has a bold, buzzy sound?','brass',['strings','woodwind'],'Brass players buzz their lips, so brass sounds bold and buzzy.'],
  ['You hear a very low, deep oom-pah. Which brass instrument is it most likely to be?','the tuba',['the trumpet','the French horn'],'The tuba is the biggest brass one. So it plays the lowest notes.']])});

/* ---- updown (Year 2) ---- */
const udWalk=W(Q=>{const k=m1(/(up|down|same)$/,Q&&Q.key||'');
 return[b('Move your hand with the tune. Up for higher. Down for lower. Flat for the same.'),
  b('Look at your hand at the end. Is it higher, lower, or the same?'),
  rv(k==='same'?'It stayed on the same note, so your hand stayed flat.':k==='up'?'Each note was higher. So the tune went up.':k==='down'?'Each note was lower. So the tune went down.':'Your hand shows the way: up, down or the same.')]});
T.fix('K:orc:updown',{
 lesson:()=>[b('A tune can go up like stairs. It can slide down. It can stay the same.'),
  b('Move your hand with the tune. Up, up, up! Down, down, down! Flat, flat, flat!',big('📈 📉 ➡️')),
  b('Let\'s try one. Listen: high, then lower, then lower, then lower. Your hand drops each time, so the tune goes down.',big('📉')),
  tap('Your turn! Low, then higher, then higher again. The tune goes…','',['📈 up','📉 down','➡️ same'],0,'Each note is higher than the last.')],
 walk:udWalk,
 cue:'Move your hand with each note: up, down or flat?',
 why:mcs([['Each note is higher. Where does the tune go?','up',['down','nowhere'],'Higher and higher notes go up and up.'],
  ['A tune plays the same note five times. What does it do?','stays the same',['goes up','goes down'],'The note does not change. So the tune stays flat.']])});

/* ---- size (Year 2) ---- */
const szWalk=W(Q=>{const low=/lowest/.test(Q.say),fam=m1(/In the (\w+) family/,Q.say)||'';
 if(low)return[b(`We want the lowest notes in the ${fam} family.`),b('Big ones play low. Think of the real ones. Which is the biggest?'),fin(Q)];
 if(fam==='woodwind')return[b('We want the highest notes in the woodwind family.'),b('Three of these are the same size. Which one has a high, whistly sound?'),fin(Q)];
 return[b(`We want the highest notes in the ${fam} family.`),b('Small ones play high. Think of the real ones. Which is the smallest?'),fin(Q)]});
const szTail=ex=>{const out=[];const e=fresh('K:orc:size',ex&&!/woodwind/.test(ex.say)?ex:null,x=>/woodwind/.test(x.say));const w=fresh('K:orc:size',null,x=>!!e&&(x.say===e.say||(/strings/.test(x.say)&&/strings/.test(e.say))||(/brass/.test(x.say)&&/brass/.test(e.say))));
 if(w){out.push(b('Let\'s try one together.'));out.push(...szWalk(w).map(x=>Object.assign({},x,{reveal:false})))}if(e)out.push(finalTap(e));return out};
T.fix('K:orc:size',{
 lesson:ex=>[b('In each family, the instruments are different sizes.'),
  b('Big ones play low notes. Small ones play high notes. A big dog has a low woof. A tiny dog has a high yap.',big('🐕 woof &nbsp; 🐶 yap',44)),
  b('A double bass is taller than a grown-up. A violin fits under your chin. A tuba sits on your lap. Think how big the real ones are.'),
  b('The flute plays the highest notes in woodwind. The bassoon is the biggest. It plays the lowest.'),
  ...szTail(ex)],
 walk:szWalk,
 cue:Q=>Q&&/lowest/.test(Q.say)?'Big instruments play low: find the biggest.':Q&&/woodwind/.test(Q.say)?'Woodwind: remember which one sounds highest.':'Small instruments play high: find the smallest.',
 why:mcs([['Why does a double bass play low notes?','It is very big',['It is very small','It is shiny'],'Big instruments have long strings or tubes, which make low notes.'],
  ['The violin and the double bass are both strings. Which plays higher notes?','the violin',['the double bass','they are the same'],'The violin is much smaller, so it plays higher notes.']])});

/* =================== DRAW WITH ME (no question generator: the lesson and walk teach the drawing method) =================== */
const svgL=d=>`<svg viewBox="0 0 120 50" width="120" height="50"><path d="${d}" fill="none" stroke="#ffe48a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const ZIG=svgL('M5 42L25 8L45 42L65 8L85 42L105 8'),WAVE=svgL('M5 25q12.5-22 25 0t25 0t25 0t25 0'),STR=svgL('M5 25H115');
const OVAL='<svg viewBox="0 0 90 50" width="80" height="44"><ellipse cx="45" cy="25" rx="40" ry="20" fill="none" stroke="#ffe48a" stroke-width="5"/></svg>';
const drawFix=(key,o)=>T.fix(key,{lesson:[...o.lesson,o.tap],walk:()=>o.walk.map((x,i,a)=>i===a.length-1?rv(x[0],x[1]):b(x[0],x[1])),cue:o.cue,why:o.why});
drawFix('K:draw:lines',{
 lesson:[b('Drawing starts with lines! Straight lines, wavy lines and zigzags.',`<div class="tv-row" style="gap:16px">${STR}${WAVE}${ZIG}</div>`),
  b('A zigzag has sharp points. A wavy line has smooth curves.'),
  b('Put your finger on the green spot.',big('🟢')),
  b('Then follow the dots slowly. Stop at the star.',big('🟢 · · · · ⭐')),
  b('Lines make pictures: curves make rainbows, zigzags make mountains.')],
 tap:(()=>{const r=rnd2(ZIG,WAVE);return tap('Which line is a zigzag?','',r.opts,r.ans,'Zig, zag: sharp points!')})(),
 walk:[['Put your finger on the green spot.',big('🟢')],['Follow the dots slowly, all the way to the end. Slow down at each corner of a zigzag, so the points stay sharp.',big('🟢 · · · · ⭐')],['Lines make pictures: curves make rainbows, zigzags make mountains.']],
 cue:'Start at the green spot, then follow the dots slowly.',
 why:mcs([['Which line would you use for pointy mountains?','a zigzag',['a circle','a dot'],'A zigzag has sharp points, like mountain tops.'],['What makes a rainbow shape?','a big curve',['a straight line','a square'],'A rainbow is a curve, like an arch.']])});
drawFix('K:draw:shapes',{
 lesson:[b('Lots of pictures are made from shapes!'),
  b('A sun is a circle. A house is a square with a triangle roof.',big('⭕ ➡️ ☀️ &nbsp; 🟥🔺 ➡️ 🏠')),
  b('Look at the picture. What shapes can you see?',big('🏠')),
  b('Draw the biggest shape first, then add the little ones.',big('🟥 ➡️ 🔺 ➡️ 🚪')),
  b('Big shapes first, then small details. That is how artists build a picture.')],
 tap:tap('Your turn! A boat has a pointy sail. Which shape would you draw for the sail?','',['🔺','⭕'],0,'Pointy: which shape has a point at the top?'),
 walk:[['Look at the picture. What shapes can you see?',big('🏠')],['Draw the biggest shape first, then add the little ones. Careful: if you start with the door, the house may not fit around it.',big('🟥 ➡️ 🔺 ➡️ 🚪')],['Big shapes first, then small details. That is how artists build a picture.']],
 cue:'Find the shapes, then draw the biggest one first.',
 why:mcs([['Which shape is the sun?','a circle',['a triangle','a square'],'The sun is round. So we draw a circle.'],['You draw a house. What do you draw first?','the big shape',['the door','a tiny window'],'Draw the big shape first. Then the door and windows go on it.']])});
drawFix('K:draw:animals',{
 lesson:[b('Animals are made of shapes too!'),
  b('A kitten: a circle head, two triangle ears and a smile.',big('⭕ 🔺🔺 ➡️ 🐱')),
  b('A fish: an oval body and a triangle tail.',`<div class="tv-row" style="font-size:54px;align-items:center;gap:10px">${OVAL} 🔺 ➡️ 🐟</div>`),
  b('Draw a big circle for the head or body.',big('⭕')),
  b('Pointy ears are triangles. Round ears are circles. Then add eyes and a smile.',big('🔺 👀 🙂'))],
 tap:tap('A mouse has round ears. Which shape would you draw for them?','',['⭕','🔺'],0,'Round ears: which shape is round?'),
 walk:[['Draw a big circle for the head or body.',big('⭕')],['Add triangles for pointy ears and tails, circles for round ones, then eyes and a smile. Careful: draw the ears touching the head, not floating above it.',big('🔺 👀 🙂')],['Circle or oval first, then ears, eyes and a smile. Now it is an animal friend!']],
 cue:'Body shape first, then ears, tail, eyes and a smile.',
 why:mcs([['What shape is a kitten\'s ear?','a triangle',['a circle','a square'],'Kitten ears are pointy, like triangles.'],['You draw a kitten. What do you draw first?','the head',['the whiskers','the eyes'],'Draw the big part first. Then the ears and eyes go on it.']])});
drawFix('K:draw:detail',{
 lesson:[b('Symmetry means both sides match, like a mirror.'),
  b('A butterfly is symmetrical: fold it down the middle and the two wings match.',big('🦋')),
  b('To draw it, start with a line down the middle.',big('｜')),
  b('Draw one side. Then draw the same on the other side, like in a mirror.',big('◀️｜▶️')),
  b('Both sides match. That is symmetry!')],
 tap:tap('Your turn! Which one has two matching sides?','',['❤️','🐌'],0,'Fold it in half in your head. Do the sides match?'),
 walk:[['Draw a line down the middle.',big('｜')],['Draw one side. Then draw it again on the other side, flipped, like in a mirror. Careful: shapes on the other side must point the other way, not the same way.',big('◀️｜▶️')],['Both sides match. That is symmetry!']],
 cue:'Line down the middle, then copy each side flipped, like a mirror.',
 why:mcs([['What is symmetry?','Both sides match',['It is all red','It is very small'],'The two sides are the same, like in a mirror.']])});

/* =================== ART STUDIO =================== */
const HEX={red:'#e8202a',yellow:'#ffd21f',blue:'#1f5fe0',white:'#ffffff',black:'#1a1a1a',orange:'#ff8a1f',green:'#3cae3c',purple:'#7d3cc8',pink:'#ff9ccc','light blue':'#8fc3ff',grey:'#9a9a9a'};
const dot=c=>`<span style="display:inline-block;width:44px;height:44px;border-radius:50%;background:${HEX[c]};border:3px solid #fff7e0;vertical-align:middle"></span>`;
const eq=(x,y,z)=>`${dot(x)} + ${dot(y)} = ${dot(z)}`;
const row=(...e)=>`<div class="tv-row" style="font-size:36px;gap:22px;flex-wrap:wrap;align-items:center">${e.map(x=>`<span>${x}</span>`).join('')}</div>`;

/* ---- mix (Reception) ---- */
const MXC={orange:'It is the colour of a pumpkin.',green:'It is the colour of grass and leaves.',purple:'It is the colour of grapes and plums.',pink:'It is a pale, soft red, like a flamingo.','light blue':'White makes blue light, like the sky.',grey:'It is the colour of an elephant.'};
const MKC={orange:'Think of a pumpkin: one hot colour and one sunny colour.',green:'Think of grass: a sky colour and a sunny colour.',purple:'Think of grapes: a hot colour and a sky colour.',pink:'Pink is a red made paler. Which paint makes colours paler?','light blue':'Light blue is a blue made paler. Which paint makes colours paler?',grey:'Grey is in the middle of black and white.'};
const mixWalk=W(Q=>{if(Q.mount){const t=m1(/Make ([a-z ]+)!/,Q.say);return[b(`You need ${t||'this colour'}. Which two paints make it?`),b(MKC[t]||'Think of the mixes we learned.'),rv(`${strip(Q.why)} Tap those two pots.`)]}
 const m=/mix (\w+) and (\w+)/.exec(Q.say)||[];const res=strip(A(Q));
 return[b(m[1]?`Picture ${m[1]} paint and ${m[2]} paint swirling together.`:'Picture the two paints swirling together.',Q.html),b(`${MXC[res]||''} It is a new colour. It is not one of the two.`.trim()),fin(Q)]});
T.fix('K:studio:mix',{
 lesson:ex=>[b('Let\'s mix colours! Two paints make a new colour.'),
  b('Red and yellow make orange.',row(eq('red','yellow','orange'))),
  b('Blue and yellow make green, like grass. Red and blue make purple, like grapes.',row(eq('blue','yellow','green'),eq('red','blue','purple'))),
  b('White makes a colour lighter. Red and white make pink. Black makes a colour darker. Black and white make grey.',row(eq('red','white','pink'),eq('blue','white','light blue'),eq('black','white','grey'))),
  ...tail('K:studio:mix',mixWalk,ex)],
 walk:mixWalk,
 cue:Q=>{if(!Q)return 'Picture the two paints swirling together.';if(Q.mount){const t=m1(/Make ([a-z ]+)!/,Q.say);return MKC[t]||'Which two paints make it?'}const m=/mix (\w+) and (\w+)/.exec(Q.say);return m?`Picture ${m[1]} and ${m[2]} swirling together.`:'Picture the two paints swirling together.'},
 why:mcs([['You add white to red. What do you make?','pink',['grey','green'],'Pink is a light red. White makes a colour lighter.'],
  ['You want a darker grey. What should you add?','a little more black',['more white','some yellow'],'Black makes colours darker. White makes them lighter.'],
  ['Which two paints make green?','blue and yellow',['red and white','black and white'],'Blue and yellow mix to make green, like grass.']])});

/* ---- paint (Year 1) ---- */
const PW={
 'Which three are the primary colours?':['Primary colours are the three you cannot make by mixing. You mix them to make all the others.','You can mix orange, green and purple. So they are not primary.','The three you cannot mix.'],
 'Which is a warm colour, like the sun?':['Think of the sun and a fire. What colours do they glow?','Warm colours look hot. Blue and green look cool, like water.','Warm colours look like the sun and fire.'],
 'Which is a cool colour, like the sea?':['Think of the sea and a cold, icy day. What colour do they look?','Cool colours look cold. Red and orange look hot, like fire.','Cool colours look like water and ice.'],
 'How do you make a colour lighter?':['Lighter means paler. Pink is a red made paler.','Which paint makes a colour paler? Careful: black does the opposite.','Lighter means paler.'],
 'How do you make a colour darker?':['Darker means nearer to night.','Which paint is the darkest of all? Only a little is needed.','Darker means nearer to night.'],
 'Which brush is best for painting a big sky?':['A sky is a huge space to fill.','Which brush covers a big space quickly? A thin brush would take ages.','Big space: which brush?'],
 'Which brush is best for painting a tiny ladybird?':['A ladybird is tiny, with little spots.','Which brush can paint tiny details without smudging? A fat brush is too big.','Tiny details: which brush?'],
 'What should you do before you change colour?':['Is there old paint on the brush? The new colour will go muddy.','What gets the old paint off the brush?','Keep the new colour clean.'],
 'What do red and yellow make?':['Picture red and yellow paint swirling together.','It is the colour of a pumpkin.','Picture the two paints mixing.'],
 'Which colours would you use for a sunset?':['Picture the sky when the sun goes down. Is it warm or cool?','Which answer has warm, glowing colours?','Is a sunset warm or cool?'],
 'What is a palette for?':['A palette is a flat tray. Painters hold it.','What do painters do on it first?','What do painters do on a palette?'],
 'Vincent van Gogh painted swirly stars. What is the painting called?':['Van Gogh painted a swirly night sky full of stars.','Which name tells you about stars at night?','Which title is about stars?'],
 'Claude Monet painted lots of water lilies. Where did they grow?':['Water lilies are plants that float on water.','Where would a floating plant grow?','Where do water lilies float?']};
const paintWalk=W(Q=>{const p=PW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Think about what painters do.'),b('Use what we learned about colours and brushes.'),fin(Q)]});
T.fix('K:studio:paint',{
 lesson:ex=>[b('Painters choose colours and brushes carefully.'),
  b('Red, yellow and blue are the primary colours. You cannot mix them. But red and yellow make orange.',row(dot('red'),dot('yellow'),dot('blue'))),
  b('Red, orange and yellow are warm, like the sun. Blue, green and purple are cool, like the sea.',row(dot('red')+dot('orange')+dot('yellow'),dot('blue')+dot('green')+dot('purple'))),
  b('White makes a colour lighter. A little black makes it darker.'),
  b('A fat brush is for big spaces. A thin brush is for tiny bits. Mix paint on a palette. Wash your brush.',big('🖌️ 🎨 💧')),
  b('Vincent van Gogh painted The Starry Night. It is a swirly sky. Claude Monet painted water lilies in his pond.'),
  ...tail('K:studio:paint',paintWalk,ex)],
 walk:paintWalk,
 cue:Q=>{const p=Q&&PW[Q.say];return p?p[2]:'Think about colours and brushes.'},
 why:mcs([['You want a new colour. What do you do with the brush?','wash it',['eat it','bend it'],'Old paint would make the new colour muddy.'],
  ['You paint a tiny eye. Which brush do you pick?','a thin brush',['a fat brush','a broom'],'A thin brush makes small, neat marks.']])});

/* ---- sculpt (Year 1) ---- */
const SW={
 'Which one is a sculpture?':['A sculpture is 3D: it is not flat. It has height, width and depth.','Which picture shows something solid you could walk round? Paintings and photos are flat.','3D, not flat.'],
 'What is a sculpture?':['Is it flat like a picture, or solid like a statue?','Which answer says it is not flat?','Flat or 3D?'],
 'What can you make a sculpture from?':['A sculpture is solid. You can hold it and shape it.','Can you hold air or sunshine? Which one can you squeeze into a shape?','Which one can you hold and shape?'],
 'A carver starts with a big block of stone. What do they do?':['Carving starts with a big block. The sculpture is hiding inside it.','Does the carver add more, or take some away?','Carving: add, or take away?'],
 'You model with clay. What do you do?':['You make a shape with your hands, like with playdough.','Which answer is about squeezing and building a shape?','Modelling: building with your hands.'],
 'The Angel of the North is a giant metal sculpture. Who made it?':['The Angel of the North is a giant metal angel. It is in Gateshead, in England.','Which of these is a sculptor? Van Gogh painted pictures and Beatrix Potter drew Peter Rabbit.','Which one is a sculptor?'],
 'Barbara Hepworth made smooth sculptures with something special in them. What?':['Barbara Hepworth made smooth, curvy sculptures from stone and bronze.','What could let you look right through a sculpture?','What can you look through?'],
 'Henry Moore made big curvy sculptures of people doing what?':['Henry Moore made big, curvy stone and bronze people.','His people are calm and still, not busy. What are they doing?','Calm and still, or busy?'],
 'Which tool helps you shape clay?':['You can cut clay. You can smooth it and press it.','Which one is made for clay? A brush is for paint.','Which tool is made for clay?'],
 'How do you stop clay going hard?':['Clay goes hard when the air dries it out.','What would keep the air away from it? The sun and an oven make things dry faster.','Keep the air away from it.'],
 'The Statue of Liberty is a sculpture. What is it holding up?':['The Statue of Liberty is a giant lady in New York.','She holds something up high that gives light.','It gives light.'],
 'You make a statue of a robot. What do you make it from?':['Think of a real robot: is it soft, or hard and shiny?','Which material is hard and shiny? Jelly and tissues are soft.','Hard and shiny, like a robot.']};
const sculptWalk=W(Q=>{const p=SW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Sculptures are 3D art.'),b('Think about what we learned about sculpture.'),fin(Q)]});
T.fix('K:studio:sculpt',{
 lesson:ex=>[b('A sculpture is not flat. You can walk all the way round it.',big('🖼️ flat &nbsp; 🗿 3D',44)),
  b('You can make a sculpture from clay, stone, wood or metal. Modelling adds clay. Carving takes bits away.'),
  b('Wrap clay up. If you do not, it gets dry and hard.'),
  b('Antony Gormley made the Angel of the North. Barbara Hepworth made smooth shapes with holes. Henry Moore made big people lying down.'),
  ...tail('K:studio:sculpt',sculptWalk,ex)],
 walk:sculptWalk,
 cue:Q=>{const p=Q&&SW[Q.say];return p?p[2]:'Sculptures are 3D: think about how they are made.'},
 why:mcs([['You chip bits off a stone. What is that?','carving',['modelling','painting'],'Carving takes bits away. Modelling adds clay.'],
  ['Which one can you walk round?','a statue',['a painting','a photo'],'A statue has a back and sides. A painting is flat.']])});

/* ---- artists (Year 1) ---- */
const AW={
 'Who painted bright yellow sunflowers in a vase?':['The clue is sunflowers. They have thick, swirly paint.','Which artist painted with thick swirls? Careful: Monet painted flowers too, but his were water lilies.','Sunflowers, thick swirls: who?'],
 'Who painted The Starry Night?':['The clue is The Starry Night: a swirly night sky full of stars.','Which artist painted thick swirls, and sunflowers too?','Swirly stars: who?'],
 'Who painted the water lilies in his pond?':['The clue is water lilies in a pond.','Which French artist painted his own pond again and again? Careful: van Gogh painted sunflowers, not water lilies.','Water lilies in a pond: who?'],
 'Who painted the Mona Lisa? It is a lady with a little smile.':['The clue is the Mona Lisa: a very old painting of a smiling lady, from Italy.','Which artist lived in Italy over 500 years ago? Monet and Lowry lived much later.','A very old painting from Italy: who?'],
 'Who painted black lines with red, yellow and blue?':['The clue is black lines with red, yellow and blue.','Which artist painted straight black lines?','Straight lines and squares: who?'],
 'Who painted circles inside squares in bright colours?':['The clue is circles inside squares, in bright colours.','Which artist loved circles, and said colours were like music?','Bright circles: who?'],
 'Who cut paper shapes to make The Snail?':['The clue is cut paper shapes, like The Snail.','Which artist "drew with scissors" when he was old?','Cut-out paper shapes: who?'],
 'Who made a picture of a giant wave?':['The clue is a giant wave. There is a mountain in Japan too.','Which artist came from Japan?','A wave and a mountain in Japan: who?'],
 'Who painted busy towns full of little "matchstick" people?':['The clue is busy towns full of little matchstick people.','Which artist painted busy towns?','Matchstick people: who?'],
 'Who drew and painted Peter Rabbit for her own books?':['The clue is Peter Rabbit, from a book.','Which artist wrote and drew her own animal stories?','Peter Rabbit: who?'],
 'Who carved smooth sculptures with holes right through them?':['The clue is smooth sculptures with holes right through them.','Which artist was a sculptor, not a painter?','Sculptures with holes: who?'],
 'Who makes art outdoors from leaves, stones, sticks and ice?':['The clue is leaves, stones, sticks and ice.','Which artist makes art outdoors?','Art from leaves and stones: who?']};
const artWalk=W(Q=>{const p=AW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Find the clue: what did the artist make?'),b('Which artist is famous for that?'),fin(Q)]});
T.fix('K:studio:artists',{
 lesson:ex=>[b('Famous artists each have their own style. If you know what they made, you can name them.'),
  b('Van Gogh painted sunflowers. Monet painted water lilies in his pond. Leonardo da Vinci painted the Mona Lisa. It is very old.',big('🌻 🌌 🪷 🖼️',50)),
  b('Mondrian painted black lines with red, yellow and blue. Kandinsky painted bright circles. Matisse cut shapes from paper.',big('🟥 🟡 ✂️',50)),
  b('Hokusai made a giant wave. Lowry painted towns full of matchstick people. Beatrix Potter drew Peter Rabbit.',big('🌊 🏭 🐇',50)),
  b('Barbara Hepworth made smooth shapes with holes. Andy Goldsworthy makes art from leaves, stones and ice.',big('🗿 🍂',50)),
  b('Find the clue in the question, like sunflowers. Who made that?'),
  ...tail('K:studio:artists',artWalk,ex)],
 walk:artWalk,
 cue:Q=>{const p=Q&&AW[Q.say];return p?p[2]:'Find the clue: what did the artist make?'},
 why:mcs([['How did Matisse make The Snail?','He cut paper',['He carved stone','He took a photo'],'Matisse cut shapes from painted paper.'],
  ['What did Mondrian paint?','straight black lines',['swirly stars','water lilies'],'Mondrian painted black lines with red, yellow and blue. Van Gogh painted stars. Monet painted water lilies.']])});

/* ---- makers (Year 1) ---- */
const MW={
 'Who made wallpaper with flowers, leaves and birds?':['The clue is wallpaper with flowers, leaves and birds.','Which designer made patterns from nature? Careful: Wedgwood made pottery, and Gaudí designed buildings.','Wallpaper patterns from nature: who?'],
 'Who made pottery painted in bright, bold colours and patterns?':['The clue is pottery in bright, bold colours.','Two people here made pots. One made pale blue pots. Who made the bright ones?','Bright, bold pottery: who?'],
 'Who made pale blue pots with white pictures?':['The clue is pale blue pottery with white raised pictures.','Two people here made pots. One made bright pots. Who made the pale blue ones?','Pale blue pottery: who?'],
 'Who made wavy buildings in Barcelona?':['The clue is wavy buildings in Barcelona, covered in mosaics.','Which of them designed buildings? Morris made wallpaper and Clarice Cliff made pottery.','Wavy buildings in Barcelona: who?'],
 'Who made mobiles: sculptures that hang and move in the air?':['The clue is mobiles: sculptures that hang and move in the air.','Which artist invented the mobile?','Hanging mobiles: who?'],
 'What does a designer do?':['A designer works before anything is made: they draw and think first.','Which one is about making a plan first?','Designers plan first.'],
 'What does a potter make?':['A potter works with clay, often on a spinning wheel.','What can you make from clay?','Potters work with clay.'],
 'What does a weaver make?':['A weaver works on a loom with lots of threads.','Threads go over and under. What do you get?','Weavers work with threads.'],
 'What does an architect design?':['An architect is a kind of designer.','Builders need a plan before they start. What do they build?','What do builders need a plan for?'],
 'What is a mosaic made from?':['A mosaic is a picture made of many pieces.','Are the pieces big or small?','Many pieces: big or small?'],
 'It repeats again and again, like on wallpaper. What is it?':['The design comes again and again, the same each time.','What do we call something that repeats? A portrait is a picture of a person.','What repeats?'],
 'What does a sculptor make?':['A sculptor carves stone or models clay.','Is their art flat, or solid like a statue?','Flat or 3D?']};
const makerWalk=W(Q=>{const p=MW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Find the clue: what does this maker make, or use?'),b('Which maker is famous for that?'),fin(Q)]});
T.fix('K:studio:makers',{
 lesson:ex=>[b('Makers make things. A designer makes a plan first.',big('🏺 ✏️ 🪑')),
  b('A potter makes pots from clay. A weaver makes cloth. An architect plans buildings. A sculptor makes statues. A mosaic has lots of tiny bits.'),
  b('William Morris made wallpaper with flowers and birds. It repeats, so it is a pattern.'),
  b('Wedgwood made pale blue pots with white pictures. Clarice Cliff made bright pots.'),
  b('Gaudí made wavy buildings in Barcelona. Calder made mobiles. They hang up and move.'),
  b('Find the clue in the question, like wavy buildings. Who made that?'),
  ...tail('K:studio:makers',makerWalk,ex)],
 walk:makerWalk,
 cue:Q=>{const p=Q&&MW[Q.say];return p?p[2]:'Find the clue: what does this maker make, or use?'},
 why:mcs([['You want to make a chair. What do you do first?','draw a plan',['sit down','paint it'],'A plan helps you get it right. Then you make it.'],
  ['Who made bright, bold pots?','Clarice Cliff',['Wedgwood','Gaudí'],'Clarice Cliff made bright pots. Wedgwood made pale blue ones.']])});

/* ---- texture (Year 2) ---- */
const TEXW={rough:'Rough means bumpy and scratchy, not even.',smooth:'Smooth means even, with no bumps.',fluffy:'Fluffy means soft and full of air, like a cloud.',spiky:'Spiky means it has sharp points sticking out.',soft:'Soft means it squashes gently when you press it.',shiny:'Shiny is how something looks: light bounces off it and it gleams.',sticky:'Sticky means it holds on to your fingers.',furry:'Furry means covered in thick, soft hair.',prickly:'Prickly means covered in little sharp points.',bumpy:'Bumpy means it goes up and down.',slimy:'Slimy means wet and slippery.',hard:'Hard means it does not squash when you press it.'};
const MARK={dots:'<circle cx="20" cy="20" r="3"/><circle cx="40" cy="14" r="3"/><circle cx="58" cy="26" r="3"/><circle cx="26" cy="42" r="3"/><circle cx="48" cy="44" r="3"/><circle cx="66" cy="50" r="3"/><circle cx="14" cy="60" r="3"/><circle cx="38" cy="64" r="3"/>',
 hatch:'<path d="M5 15L75 15M5 30L75 30M5 45L75 45M5 60L75 60M15 5L15 70M35 5L35 70M55 5L55 70" stroke-width="3"/>',wavy:'<path d="M5 20q10-10 20 0t20 0t20 0M5 40q10-10 20 0t20 0t20 0M5 60q10-10 20 0t20 0t20 0" fill="none" stroke-width="3"/>',zig:'<path d="M5 30l10-15 10 15 10-15 10 15 10-15 10 15M5 60l10-15 10 15 10-15 10 15 10-15 10 15" fill="none" stroke-width="3"/>'};
const msvg=k=>`<svg viewBox="0 0 80 75" width="80" height="75" fill="#ffe48a" stroke="#ffe48a">${MARK[k]}</svg>`;
const MKW={'Which marks would show a sandy, speckled texture?':['Sand is made of tiny grains, all speckled.','Which marks look like lots of tiny grains? Lines would look too smooth.','Sand: lots of tiny grains.'],
 'Which marks are called cross-hatching?':['Cross means going over each other. Hatching means lots of lines side by side.','Find the marks where lines go across AND up and down.','Cross-hatching: lines that cross.'],
 'Which marks would show water rippling?':['Ripples on a pond go up and down smoothly.','Which marks go up and down without sharp points?','Ripples: smooth ups and downs.'],
 'Which marks would show a spiky, jagged texture?':['Spiky and jagged means sharp points.','Which marks have sharp points, not smooth curves?','Spiky: sharp points.']};
const TQW={'You put paper on a bumpy thing. How do you make a rubbing?':['A rubbing copies the bumps under the paper.','What could you rub on the paper to show the bumps?','A rubbing copies bumps.'],
 'To show the texture of tree bark you could…':['Bark is rough and bumpy. You want to copy its bumps.','Which answer copies the bumps onto paper?','Copy the bumps of the bark.'],
 'Which word describes a texture?':['Texture is how something feels when you touch it.','Which word tells you how something feels? Careful: a colour or a size is not a texture.','Texture: how it feels.']};
const texWalk=W(Q=>{const k=Q.key||'';
 if(/^tx/.test(k)){const w=k.slice(2);const press=w==='hard'||w==='soft',look=w==='shiny';
  return[b(look?'Shiny is about how something looks, not how it feels. Imagine each one in the light. Which one would gleam?':press?'Imagine pressing each one with your finger. Does it squash?':'Imagine stroking each one with your finger.'),b(look?'Light bounces off a shiny thing. Wool and rough brick do not gleam.':`${TEXW[w]||''} Which one is like that?`.trim()),fin(Q)]}
 const p=MKW[Q.say]||TQW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Texture is how something feels when you touch it.'),b('Think about each answer.'),fin(Q)]});
T.fix('K:studio:texture',{
 lesson:ex=>[b('Texture is how something feels when you touch it.'),
  b('Rough, smooth, spiky, soft, hard, bumpy, sticky, furry, slimy.',big('🪨 🥚 🌵 🧸 🧱 🐊 🍯 🐻 🐌',40)),
  b('Think how it feels. Is it smooth or rough? Is it bumpy or furry? Is it soft or hard? Shiny is how it looks.'),
  b('Lots of little dots look like sand. That is stippling. Wavy lines look like water. Zigzags look spiky.',`<div class="tv-row" style="gap:14px">${['dots','hatch','wavy','zig'].map(msvg).join('')}</div>`),
  b('Put paper on a bumpy thing, like bark. Rub a crayon on it. You will see the bumps.'),
  ...tail('K:studio:texture',texWalk,ex)],
 walk:texWalk,
 cue:Q=>{const k=Q&&Q.key||'';if(/^tx/.test(k)){const w=k.slice(2);return w==='shiny'?'Shiny: which one would gleam in the light?':w==='hard'||w==='soft'?'Imagine pressing each one. Does it squash?':`Imagine stroking each one. Which feels ${w}?`}
  const p=Q&&(MKW[Q.say]||TQW[Q.say]);return p?p[2]:'Texture is how something feels.'},
 why:mcs([['Which word tells you how a thing feels?','bumpy',['blue','big'],'You can feel bumpy with your hand. You see blue with your eyes.'],
  ['You make a rubbing of bark. What do you rub with?','a crayon',['water','scissors'],'Put paper on the bark. Rub the crayon on it. The bumps show up.']])});
})();
