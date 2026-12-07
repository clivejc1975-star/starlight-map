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
const fin=Q=>{const a=strip(A(Q)),w=strip(Q.why||'');const text=!a||norm(w).includes(norm(a))?(w||'Now you know!'):`${w?w+' ':''}So the answer is: ${a}.`;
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
const NOTEKEY='Ta: one sound, one beat. Ti-ti: two quick sounds in one beat. Ta-a: one long sound that lasts two beats. The squiggle is a rest: one quiet beat.';
const NUMW=['one','two','three','four'];

/* ---- beat (Year 1) ---- */
const beatWalk=W(Q=>{const n=+m1(/beat(\d)/,Q&&Q.key)||3;const w=NUMW.slice(0,n).join(', ');
 return[b(`Listen to the count: ${w}. Nod your head on each number.`),
  b('Then tap the drum once each time a note lights up. The usual slip is rushing: tapping before the light comes on. Wait for it, then tap.'),
  rv(`${n} taps, with the same gap between each one: ${Array(n).fill('tap').join(', ')}. Keep it steady, like a ticking clock.`)]});
T.fix('K:orc:beat',{
 lesson:()=>{const r=rnd2('👏 · · 👏 · · 👏 · · 👏','👏👏👏 · · · · · 👏');
  return[b('A steady beat is like a ticking clock: tick, tock, tick, tock. The gaps between the ticks are all the same.',big('🕰️')),
  b('Clap with me: one, two, three. Every gap is the same. A steady beat can be fast or slow, but the gaps never change.',big('👏 · 👏 · 👏')),
  b('Here is how to play. Listen to the count all the way through. Then tap the drum once each time a note lights up: tap, wait, tap, wait, tap. Do not rush ahead of the light.'),
  tap('Which claps are a steady beat? Look at the gaps.','',r.opts,r.ans,'Steady means the same gap every time.')]},
 walk:beatWalk,
 cue:'Wait for each light, then tap. Keep the gaps the same.',
 why:mcs([['What does a steady beat sound like?','The same gap every time, like a clock',['Fast, then slow, then fast','One big bang'],'A steady beat keeps the same gap between each tap.'],
  ['Why do you wait for each note to light up before you tap?','So every gap stays the same',['So you can go faster','So the drum gets louder'],'Waiting for the light stops you rushing, so the gaps stay the same and the beat stays steady.']])});

/* ---- echo (Year 1) ---- */
const echoWalk=W(Q=>{const p=patOf(Q),s=p.join(', '),n=nTaps(p);
 return[b(`You heard: ${s}. Say it in your head first: ta for one clap, ti-ti for two quick claps.`),
  b('Now clap it slowly while you say it. Ti-ti is two quick claps in the time of one ta: do not make them slow, and do not miss one out.',claps(p)),
  rv(`It went ${s}. That is ${n} ${n===1?'tap':'taps'} on the drum. Copy it!`,claps(p))]});
T.fix('K:orc:echo',{
 lesson:ex=>{let p=patOf(ex);if(!p.length)p=['ta','ti-ti','ta'];const alt=p.map(x=>x==='ta'?'ti-ti':'ta');const r=rnd2(clapRow(p),clapRow(alt));
  return[b('An echo copies what it hears. Listen, then play it back!'),
   b('Ta is one clap. Ti-ti is two quick claps, squeezed into the time of one ta.',big('👏 ta &nbsp; 👏👏 ti-ti',40)),
   b('Let\'s try one. Listen: ti-ti, ti-ti, ti-ti. Say it in your head, then clap it: two quick claps, three times. That is six claps, in three neat pairs.',claps(['ti-ti','ti-ti','ti-ti'])),
   tap(`Your turn! Listen: ${p.join(', ')}. Which claps match?`,'',r.opts,r.ans,'Say it slowly: ta is one clap, ti-ti is two.')]},
 walk:echoWalk,
 cue:'Say ta or ti-ti for each sound, then clap it.',
 why:mcs([['What do you do in an echo game?','Copy what you hear',['Stay silent','Play something new'],'An echo plays back exactly what it heard.'],
  ['How is ti-ti different from ta?','Ti-ti is two quick claps, ta is one',['Ti-ti is louder','Ti-ti is slower'],'Ti-ti squeezes two quick claps into the time of one ta.']])});

/* ---- read (Year 2) ---- */
const readWalk=W(Q=>{const p=patOf(Q),n=nTaps(p);
 return[b('Read the notes from left to right, like a book. Say each name before you play it.'),
  b('Ta: one tap. Ti-ti: two quick taps. Ta-a: one tap, then hold it for two beats. Rest: no tap at all. The usual slips are tapping on a rest, or rushing on after a ta-a.'),
  rv(`It goes ${p.join(', ')}. That is ${n} ${n===1?'tap':'taps'} on the drum, over four beats. Play each one when its note lights up.`,claps(p))]});
T.fix('K:orc:read',{
 lesson:()=>[b('Music can be written down! Each sign tells you what to play, and for how long.'),
  b(NOTEKEY,KEYPIC),
  b('Let\'s read one together, from left to right like a book: ta-a, ti-ti, ta. Ta-a: tap once and hold it for two beats. Ti-ti: two quick taps. Ta: one tap. Two beats, one beat, one beat: that fills four beats.',claps(['ta-a','ti-ti','ta'])),
  tap('Your turn! Look: ta, rest, ta, ta. What do you do on the rest?',claps(['ta','rest','ta','ta']),['stay quiet for one beat','tap twice'],0,'The squiggle means rest: no tap.')],
 walk:readWalk,
 cue:'Read left to right. Hold ta-a for two beats; stay quiet on a rest.',
 why:mcs([['How long is ta-a?','Two beats long',['Half a beat','No beats at all'],'Ta-a: one long sound. It lasts for two beats.'],['What do you do on a rest?','Stay quiet for a beat',['Play twice','Shout'],'A rest is a silent beat.']])});

/* ---- match (Year 2) ---- */
const matchWalk=W(Q=>{const p=patOf(Q),s=p.join(', ');
 return[b('Play it again and clap it back. Say ta, ti-ti or ta-a for each sound.'),
  b('Now read each answer out loud, note by note. Which one says the same words in the same order? Careful: a long ta-a sounds different from a short ta, and a rest is a gap.'),
  rv(`It went ${s}. Pick the notes that say ${s}.`,claps(p))]});
T.fix('K:orc:match',{
 lesson:()=>{const p=['ti-ti','ta','ti-ti','ta'],q=['ta','ti-ti','ta','ti-ti'];const r=rnd2(wordRow(p),wordRow(q));
  return[b('Let\'s match what we hear to what we see.'),
   b(NOTEKEY,KEYPIC),
   b('Let\'s try one. You hear: ta-a, ta, ta. Say it back: ta-a, ta, ta. Now read each set of notes out loud. The one that says ta-a, ta, ta in that order is the match.',claps(['ta-a','ta','ta'])),
   tap('Your turn! You hear: ti-ti, ta, ti-ti, ta. Which notes match?','',r.opts,r.ans,'Read each one out loud. Which starts with ti-ti?')]},
 walk:matchWalk,
 cue:'Say the rhythm words, then read each answer out loud.',
 why:mcs([['How do you match a rhythm to its notes?','Say each picture out loud and listen',['Count the colours','Pick the longest row'],'Saying ta and ti-ti for each picture shows which one sounds the same.']])});

/* ---- family (Year 1) ---- */
const FAMS='Strings: you play the strings with a bow, or pluck them. Woodwind: you blow across a hole, or through a reed. Brass: you buzz your lips into a metal mouthpiece. Percussion: you hit it or shake it.';
const HOW={violin:'You hold it under your chin and draw a bow across it.',cello:'You sit with it between your knees and draw a bow across it.','double bass':'It is taller than you! You stand and draw a bow across it, or pluck it.',harp:'You pluck it with your fingers.',
 flute:'You hold it sideways and blow across a little hole. Careful: it is shiny metal, but your lips do not buzz.',clarinet:'You blow through a reed in the mouthpiece.',oboe:'You blow through a thin double reed at the top.',bassoon:'You blow through a reed on a curved metal pipe.',
 trumpet:'You press your lips on the mouthpiece and buzz them.','French horn':'You buzz your lips into the mouthpiece, and the sound comes out of the big round bell.',trombone:'You buzz your lips into the mouthpiece and move the slide.',tuba:'You buzz your lips into its big mouthpiece.',
 timpani:'You hit the big drum with soft sticks.',xylophone:'You hit the wooden bars with beaters.',glockenspiel:'You hit the metal bars with little beaters.','tubular bells':'You hit the tall metal tubes with a hammer.'};
const famName=Q=>m1(/(?:This is the|These are the|This is a) (.+?)(?: drum)?\./,Q&&Q.say);
const famWalk=W(Q=>{const n=famName(Q);return[b(`Look at the ${n||'instrument'}. How do you play it? ${HOW[n]||''}`.trim(),Q.html),b('Now match it to a family: bow or pluck means strings, blowing means woodwind, buzzing your lips means brass, and hitting or shaking means percussion.'),fin(Q)]});
T.fix('K:orc:family',{
 lesson:ex=>[b('The orchestra has four families of instruments. You can tell the family by how it is played.'),
  b(FAMS,big('🎻 🌬️ 🎺 🥁')),
  b('Careful: the flute is shiny metal, but it is woodwind. You blow across it, and your lips do not buzz.'),
  ...tail('K:orc:family',famWalk,ex)],
 walk:famWalk,
 cue:Q=>{const n=famName(Q);return n?`How do you play the ${n}: bow or pluck, blow, buzz your lips, or hit?`:'Bow or pluck, blow, buzz your lips, or hit?'},
 why:mcs([['Why is a trumpet in the brass family?','You buzz your lips into its mouthpiece',['You hit it','It has strings'],'Brass instruments are played by buzzing your lips into a metal mouthpiece.'],
  ['How do you play a percussion instrument?','Hit it or shake it',['Blow into it','Bow it'],'Drums, xylophones and bells are all hit or shaken.'],
  ['The flute is shiny metal. Why is it woodwind, not brass?','You blow across it; your lips do not buzz',['It is long and thin','It plays quietly'],'The family depends on how you play it. You blow across the flute, so it is woodwind.']])});

/* ---- highlow (Year 1) ---- */
const hlWalk=W(Q=>{const k=Q&&Q.key||'';const up=/true$/.test(k),dn=/false$/.test(k);
 return[b('Listen to the first note. Hum it.'),b('Now hum the second. Did your voice go up like a mouse, or down like a bear? Careful: listen for high or low, not loud or quiet.'),
  rv(up?'It went up, so the second note was higher.':dn?'It went down, so the second note was lower.':'Follow it with your voice: up is higher, down is lower.')]});
T.fix('K:orc:highlow',{
 lesson:()=>[b('High notes are squeaky, like a mouse. Low notes are deep, like a bear.'),
  b('Sing it! Squeak up high. Now growl down low.',big('🐭⬆️ &nbsp; 🐻⬇️')),
  b('Here is how to listen. Hum the first note, then hum the second. If your voice goes up, the second note is higher. If it goes down, the second note is lower.'),
  b('Let\'s try one: a mouse squeaks, then a bear growls. Your voice goes down, so the second sound is lower.',big('🐭 ➡️ 🐻')),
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
 return[b('Play it again. Is it high or low? Is it smooth and singing, breathy or reedy, bold and buzzy, or a ping or a bang?'),
  b('First find the family from the sound. Then use size: in each family the big ones play low and the small ones play high. Careful: do not guess from the pictures; listen.'),
  rv(n?`That was the ${n}${SND[n]?': '+SND[n]:''}.${f?` It is in the ${f} family.`:''}`:strip(Q.why))]});
T.fix('K:orc:name',{
 lesson:()=>{const r=rnd2(orcCard('glockenspiel','glockenspiel'),orcCard('tuba','tuba'));
  return[b('Every instrument has its own voice.'),
   b('Strings sing smoothly. Woodwind can be soft and breathy, like the flute, or reedy, like the oboe. Brass is bold and bright. Percussion pings, plinks and bangs.',big('🎻 🌬️ 🎺 🥁')),
   b('Then use size. In each family the biggest plays the lowest notes and the smallest plays the highest. A tuba is very low; a trumpet is high.'),
   b('Let\'s try one. You hear a very low, rumbling, smooth sound. Smooth and singing means strings. Very low means the biggest one. So it is the double bass.',orcCard('contrabass','double bass')),
   tap('Your turn! You hear tinkly pings, like little bells. Which instrument is it?','',r.opts,r.ans,'Tinkly pings: which one do you hit?')]},
 walk:nameWalk,
 cue:'Find the family from the sound, then listen: high or low?',
 why:mcs([['Which family has a bold, buzzy sound?','brass',['strings','woodwind'],'Brass players buzz their lips, so brass sounds bold and buzzy.'],
  ['You hear a very low, deep oom-pah. Which brass instrument is it most likely to be?','the tuba',['the trumpet','the French horn'],'The tuba is the biggest brass instrument, so it plays the lowest notes.']])});

/* ---- updown (Year 2) ---- */
const udWalk=W(Q=>{const k=m1(/(up|down|same)$/,Q&&Q.key||'');
 return[b('Follow the tune with your hand. Lift it when a note is higher, drop it when a note is lower, and keep it flat if the notes stay the same.'),
  b('Look at your hand at the end: is it higher, lower, or where it started? Careful: louder is not the same as higher.'),
  rv(k==='same'?'It stayed on the same note, so your hand stayed flat.':k==='up'?'Every note was higher than the one before, so the tune went up.':k==='down'?'Every note was lower than the one before, so the tune went down.':'Your hand shows the way: up, down or the same.')]});
T.fix('K:orc:updown',{
 lesson:()=>[b('A tune can climb up like stairs, slide down, or stay on one note.'),
  b('Move your hand with the tune. Up, up, up! Down, down, down! Flat, flat, flat!',big('📈 📉 ➡️')),
  b('Let\'s try one. Listen: high, then lower, then lower, then lower. Your hand drops each time, so the tune goes down.',big('📉')),
  tap('Your turn! Low, then higher, then higher again. The tune goes…','',['📈 up','📉 down','➡️ same'],0,'Each note is higher than the last.')],
 walk:udWalk,
 cue:'Move your hand with each note: up, down or flat?',
 why:mcs([['If every note is higher than the one before, the tune goes…','up',['down','nowhere'],'Higher and higher notes make the tune climb up.'],
  ['A tune plays the same note five times. What does it do?','It stays the same',['It goes up','It goes down'],'The note never changes, so the tune stays flat.']])});

/* ---- size (Year 2) ---- */
const szWalk=W(Q=>{const low=/lowest/.test(Q.say),fam=m1(/In the (\w+) family/,Q.say)||'';
 if(low)return[b(`We want the lowest notes in the ${fam} family.`),b('Big instruments play low. Think of the real instruments, not the pictures: which one is the biggest? Careful: do not pick the smallest one.'),fin(Q)];
 if(fam==='woodwind')return[b('We want the highest notes in the woodwind family.'),b('Careful: size does not help much here, because three of them are about the same length. Remember which woodwind instrument has the highest, whistly sound.'),fin(Q)];
 return[b(`We want the highest notes in the ${fam} family.`),b('Small instruments play high. Think of the real instruments, not the pictures: which one is the smallest? Careful: do not pick the biggest one.'),fin(Q)]});
const szTail=ex=>{const out=[];const e=fresh('K:orc:size',ex&&!/woodwind/.test(ex.say)?ex:null,x=>/woodwind/.test(x.say));const w=fresh('K:orc:size',null,x=>!!e&&(x.say===e.say||(/strings/.test(x.say)&&/strings/.test(e.say))||(/brass/.test(x.say)&&/brass/.test(e.say))));
 if(w){out.push(b('Let\'s try one together.'));out.push(...szWalk(w).map(x=>Object.assign({},x,{reveal:false})))}if(e)out.push(finalTap(e));return out};
T.fix('K:orc:size',{
 lesson:ex=>[b('In each family, the instruments are different sizes.'),
  b('Big instruments play low notes. Small instruments play high notes. It is like dogs: a big dog has a deep, low woof, and a tiny dog has a high yap.',big('🐕 woof &nbsp; 🐶 yap',44)),
  b('Real sizes: a double bass is taller than a grown-up. A cello sits between your knees. A violin fits under your chin. A tuba is so big you rest it on your lap, and a trumpet you hold in your hands. The pictures are all drawn the same size, so think of the real instrument.'),
  b('One to remember: in the woodwind family the flute, clarinet and oboe are about the same length, but the flute plays the highest notes. The bassoon is the biggest, so it plays the lowest.'),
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
  b('A zigzag goes up and down in sharp points. A wavy line goes up and down in smooth curves.'),
  b('To draw a line, put your finger on the green spot.',big('🟢')),
  b('Then follow the dots slowly, all the way to the star at the end.',big('🟢 · · · · ⭐')),
  b('Lines make pictures: curves make rainbows, zigzags make mountains.')],
 tap:(()=>{const r=rnd2(ZIG,WAVE);return tap('Which line is a zigzag?','',r.opts,r.ans,'Zig, zag: sharp points!')})(),
 walk:[['Put your finger on the green spot.',big('🟢')],['Follow the dots slowly, all the way to the end. Slow down at each corner of a zigzag, so the points stay sharp.',big('🟢 · · · · ⭐')],['Lines make pictures: curves make rainbows, zigzags make mountains.']],
 cue:'Start at the green spot, then follow the dots slowly.',
 why:mcs([['Which line would you use for pointy mountains?','a zigzag',['a circle','a dot'],'Zigzags go up and down in sharp points, like mountain tops.'],['What makes a rainbow shape?','a big curve',['a straight line','a square'],'A rainbow is a curve, like an arch.']])});
drawFix('K:draw:shapes',{
 lesson:[b('Lots of pictures are made from shapes!'),
  b('A sun is a circle. A house is a square with a triangle roof.',big('⭕ ➡️ ☀️ &nbsp; 🟥🔺 ➡️ 🏠')),
  b('Look at the picture. What shapes can you see?',big('🏠')),
  b('Draw the biggest shape first, then add the little ones.',big('🟥 ➡️ 🔺 ➡️ 🚪')),
  b('Big shapes first, then small details. That is how artists build a picture.')],
 tap:tap('Your turn! A boat has a pointy sail. Which shape would you draw for the sail?','',['🔺','⭕'],0,'Pointy: which shape has a point at the top?'),
 walk:[['Look at the picture. What shapes can you see?',big('🏠')],['Draw the biggest shape first, then add the little ones. Careful: if you start with the door, the house may not fit around it.',big('🟥 ➡️ 🔺 ➡️ 🚪')],['Big shapes first, then small details. That is how artists build a picture.']],
 cue:'Find the shapes, then draw the biggest one first.',
 why:mcs([['Which shape is the sun?','a circle',['a triangle','a square'],'The sun is round, so we start with a circle.'],['Why draw the biggest shape first?','The small parts go on it in the right places',['It is quicker to rub out','Small shapes are boring'],'The big shape is the base. Then the small parts, like the door and windows, go on it in the right places.']])});
drawFix('K:draw:animals',{
 lesson:[b('Animals are made of shapes too!'),
  b('A kitten: a circle head, two triangle ears and a smile.',big('⭕ 🔺🔺 ➡️ 🐱')),
  b('A fish: an oval body and a triangle tail.',`<div class="tv-row" style="font-size:54px;align-items:center;gap:10px">${OVAL} 🔺 ➡️ 🐟</div>`),
  b('Start with a big circle or oval for the head or body.',big('⭕')),
  b('Add triangles for pointy ears and tails, circles for round ones, then eyes and a smile.',big('🔺 👀 🙂'))],
 tap:tap('A mouse has round ears. Which shape would you draw for them?','',['⭕','🔺'],0,'Round ears: which shape is round?'),
 walk:[['Start with a big circle or oval for the head or body.',big('⭕')],['Add triangles for pointy ears and tails, circles for round ones, then eyes and a smile. Careful: draw the ears touching the head, not floating above it.',big('🔺 👀 🙂')],['Circle or oval first, then ears, eyes and a smile. Now it is an animal friend!']],
 cue:'Body shape first, then ears, tail, eyes and a smile.',
 why:mcs([['What shape is a kitten\'s ear?','a triangle',['a circle','a square'],'Kitten ears are pointy, like triangles.'],['Why do you draw the body or head first?','The ears, tail and eyes join on to it',['It is the smallest part','So you can rub it out'],'The big body shape is the base. Everything else joins on to it.']])});
drawFix('K:draw:detail',{
 lesson:[b('Symmetry means both sides match, like a mirror.'),
  b('A butterfly is symmetrical: fold it down the middle and the two wings match.',big('🦋')),
  b('To draw it, start with a line down the middle.',big('｜')),
  b('Draw one side. Then draw it again on the other side, flipped, like in a mirror. A spot near the line on one side needs a spot near the line on the other side.',big('◀️｜▶️')),
  b('Both sides match. That is symmetry!')],
 tap:tap('Your turn! Which one has two matching sides?','',['❤️','🐌'],0,'Fold it in half in your head. Do the sides match?'),
 walk:[['Draw a line down the middle.',big('｜')],['Draw one side. Then draw it again on the other side, flipped, like in a mirror. Careful: shapes on the other side must point the other way, not the same way.',big('◀️｜▶️')],['Both sides match. That is symmetry!']],
 cue:'Line down the middle, then copy each side flipped, like a mirror.',
 why:mcs([['What is symmetry?','When both sides match, like a mirror',['When it is all one colour','When it is very small'],'A symmetrical picture is the same on both sides of the middle line.']])});

/* =================== ART STUDIO =================== */
const HEX={red:'#e8202a',yellow:'#ffd21f',blue:'#1f5fe0',white:'#ffffff',black:'#1a1a1a',orange:'#ff8a1f',green:'#3cae3c',purple:'#7d3cc8',pink:'#ff9ccc','light blue':'#8fc3ff',grey:'#9a9a9a'};
const dot=c=>`<span style="display:inline-block;width:44px;height:44px;border-radius:50%;background:${HEX[c]};border:3px solid #fff7e0;vertical-align:middle"></span>`;
const eq=(x,y,z)=>`${dot(x)} + ${dot(y)} = ${dot(z)}`;
const row=(...e)=>`<div class="tv-row" style="font-size:36px;gap:22px;flex-wrap:wrap;align-items:center">${e.map(x=>`<span>${x}</span>`).join('')}</div>`;

/* ---- mix (Reception) ---- */
const MXC={orange:'It is the colour of a pumpkin.',green:'It is the colour of grass and leaves.',purple:'It is the colour of grapes and plums.',pink:'It is a pale, soft red, like a flamingo.','light blue':'White makes blue paler, like the sky on a sunny day.',grey:'It is the colour of a rain cloud or an elephant.'};
const MKC={orange:'Think of a pumpkin: one hot colour and one sunny colour.',green:'Think of grass: a sky colour and a sunny colour.',purple:'Think of grapes: a hot colour and a sky colour.',pink:'Pink is a red made paler. Which paint makes colours paler?','light blue':'Light blue is a blue made paler. Which paint makes colours paler?',grey:'Grey is in between the darkest paint and the palest paint.'};
const mixWalk=W(Q=>{if(Q.mount){const t=m1(/Make ([a-z ]+)!/,Q.say);return[b(`You need ${t||'this colour'}. Which two paints make it?`),b(MKC[t]||'Think of the mixes we learned.'),rv(`${strip(Q.why)} Tap those two pots.`)]}
 const m=/mix (\w+) and (\w+)/.exec(Q.say)||[];const res=strip(A(Q));
 return[b(m[1]?`Picture ${m[1]} paint and ${m[2]} paint swirling together.`:'Picture the two paints swirling together.',Q.html),b(`${MXC[res]||''} Careful: the new colour is a new colour, not just one of the two you started with.`.trim()),fin(Q)]});
T.fix('K:studio:mix',{
 lesson:ex=>[b('Let\'s mix colours! Two paints make a new colour.'),
  b('Red and yellow make orange.',row(eq('red','yellow','orange'))),
  b('Blue and yellow make green, like grass. Red and blue make purple, like grapes.',row(eq('blue','yellow','green'),eq('red','blue','purple'))),
  b('White makes a colour lighter: red and white make pink, and blue and white make light blue. Black makes a colour darker: black and white make grey.',row(eq('red','white','pink'),eq('blue','white','light blue'),eq('black','white','grey'))),
  ...tail('K:studio:mix',mixWalk,ex)],
 walk:mixWalk,
 cue:Q=>{if(!Q)return 'Picture the two paints swirling together.';if(Q.mount){const t=m1(/Make ([a-z ]+)!/,Q.say);return MKC[t]||'Which two paints make it?'}const m=/mix (\w+) and (\w+)/.exec(Q.say);return m?`Picture ${m[1]} and ${m[2]} swirling together.`:'Picture the two paints swirling together.'},
 why:mcs([['Why is white added to red to make pink?','White makes colours lighter',['White makes colours darker','White is a primary colour'],'Pink is a lighter red. Adding white makes a colour lighter.'],
  ['You want a darker grey. What should you add?','a little more black',['more white','some yellow'],'Black makes colours darker. White makes them lighter.'],
  ['Which two paints make green?','blue and yellow',['red and white','black and white'],'Blue and yellow mix to make green, like grass.']])});

/* ---- paint (Year 1) ---- */
const PW={
 'Which three are the primary colours?':['Primary colours are the three you cannot make by mixing. You mix them to make all the others.','Look at each answer. Orange, green and purple can be mixed, so they are not primary.','The three you cannot mix.'],
 'Which is a warm colour, like the sun?':['Think of the sun and a fire. What colours do they glow?','Warm colours look hot. Blue and green look cool, like water.','Warm colours look like the sun and fire.'],
 'Which is a cool colour, like the sea?':['Think of the sea and a cold, icy day. What colour do they look?','Cool colours look cold. Red and orange look hot, like fire.','Cool colours look like water and ice.'],
 'How do you make a colour lighter?':['Lighter means paler. Pink is a red made paler.','Which paint makes a colour paler? Careful: black does the opposite.','Lighter means paler.'],
 'How do you make a colour darker?':['Darker means nearer to night.','Which paint is the darkest of all? Only a little is needed.','Darker means nearer to night.'],
 'Which brush is best for painting a big sky?':['A sky is a huge space to fill.','Which brush covers a big space quickly? A thin brush would take ages.','Big space: which brush?'],
 'Which brush is best for painting a tiny ladybird?':['A ladybird is tiny, with little spots.','Which brush can paint tiny details without smudging? A fat brush is too big.','Tiny details: which brush?'],
 'What should you do before you change colour?':['Old paint on the brush would mix into the new colour and make it muddy.','What gets the old paint off the brush?','Keep the new colour clean.'],
 'What do red and yellow make?':['Picture red and yellow paint swirling together.','It is the colour of a pumpkin.','Picture the two paints mixing.'],
 'Which colours would you use for a sunset?':['Picture the sky when the sun goes down. Is it warm or cool?','Which answer has warm, glowing colours?','Is a sunset warm or cool?'],
 'What is a palette for?':['A palette is a flat board or tray that painters hold.','What do painters do on it before the paint goes on the paper?','What do painters do on a palette?'],
 'Vincent van Gogh painted swirly stars. What is the painting called?':['Van Gogh painted a swirly night sky full of stars.','Which name tells you about stars at night?','Which title is about stars?'],
 'Claude Monet painted lots of water lilies. Where did they grow?':['Water lilies are plants that float on water.','Where would a floating plant grow?','Where do water lilies float?']};
const paintWalk=W(Q=>{const p=PW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Think about what painters do.'),b('Use what we learned about colours and brushes.'),fin(Q)]});
T.fix('K:studio:paint',{
 lesson:ex=>[b('Painters choose colours and brushes carefully.'),
  b('Red, yellow and blue are the primary colours. You cannot make them by mixing, but you can mix them to make other colours: red and yellow make orange.',row(dot('red'),dot('yellow'),dot('blue'))),
  b('Warm colours are red, orange and yellow, like the sun and fire. Cool colours are blue, green and purple, like the sea and grass.',row(dot('red')+dot('orange')+dot('yellow'),dot('blue')+dot('green')+dot('purple'))),
  b('White makes a colour lighter. A little black makes it darker.'),
  b('Tools: a big fat brush for big spaces, a thin brush for tiny details. Mix your paints on a palette. Wash your brush in water before a new colour.',big('🖌️ 🎨 💧')),
  b('Famous painters: Vincent van Gogh painted The Starry Night, a swirly night sky. Claude Monet painted the water lilies in his garden pond.'),
  ...tail('K:studio:paint',paintWalk,ex)],
 walk:paintWalk,
 cue:Q=>{const p=Q&&PW[Q.say];return p?p[2]:'Think about colours and brushes.'},
 why:mcs([['Why do we wash the brush before a new colour?','To keep the colours clean',['To make it dry','To make it smell nice'],'Old paint on the brush would muddy the new colour.'],
  ['Why do painters use a thin brush for small details?','It makes small, neat marks',['It holds the most paint','It dries the paint'],'A thin brush has a small tip, so it can paint tiny, neat details.']])});

/* ---- sculpt (Year 1) ---- */
const SW={
 'Which one is a sculpture?':['A sculpture is 3D: it is not flat. It has height, width and depth.','Which picture shows something solid you could walk round? Paintings and photos are flat.','3D, not flat.'],
 'What is a sculpture?':['Think: is a sculpture flat like a picture, or solid like a statue?','Which answer says it is not flat?','Flat or 3D?'],
 'What can you make a sculpture from?':['A sculpture is solid, so it is made from a material you can hold and shape.','Can you hold air or sunshine? Which one can you squeeze into a shape?','Which one can you hold and shape?'],
 'A carver starts with a big block of stone. What do they do?':['Carving starts with a big block. The sculpture is hiding inside it.','Does the carver add more, or take some away?','Carving: add, or take away?'],
 'Modelling clay means…':['Modelling is building a shape with your hands, like playing with playdough.','Which answer is about squeezing and building a shape?','Modelling: building with your hands.'],
 'The Angel of the North is a giant metal sculpture. Who made it?':['The Angel of the North is a giant metal angel in Gateshead, in the north of England.','Which of these is a sculptor? Van Gogh painted pictures and Beatrix Potter drew Peter Rabbit.','Which one is a sculptor?'],
 'Barbara Hepworth made smooth sculptures with something special in them. What?':['Barbara Hepworth made smooth, curvy sculptures from stone and bronze.','What could let you look right through a sculpture?','What can you look through?'],
 'Henry Moore made big curvy sculptures of people doing what?':['Henry Moore made big, curvy stone and bronze people.','His people are calm and still, not busy. What are they doing?','Calm and still, or busy?'],
 'Which tool helps you shape clay?':['To shape clay you cut it, smooth it and press patterns into it.','Which tool is made for clay? A paintbrush is for paint and a ruler is for lines.','Which tool is made for clay?'],
 'What keeps clay from drying out?':['Clay goes hard when the air dries it out.','What would keep the air away from it? The sun and an oven make things dry faster.','Keep the air away from it.'],
 'The Statue of Liberty is a sculpture. What is it holding up?':['The Statue of Liberty is a giant statue of a lady in New York.','She holds something up high that gives light.','It gives light.'],
 'Which material is a sculpture of a robot most likely made from?':['Think of a real robot: is it soft, or hard and shiny?','Which material is hard and shiny? Jelly and tissues are soft.','Hard and shiny, like a robot.']};
const sculptWalk=W(Q=>{const p=SW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Sculptures are 3D art.'),b('Think about what we learned about sculpture.'),fin(Q)]});
T.fix('K:studio:sculpt',{
 lesson:ex=>[b('A sculpture is 3D art. It is not flat: it has height, width and depth. Many sculptures you can walk all the way round.',big('🖼️ flat &nbsp; 🗿 3D',44)),
  b('Sculptors use clay, stone, wood or metal. Modelling: you squeeze, pinch and add clay to build a shape, with your hands and a modelling tool. Carving: you start with a block and chip pieces away.'),
  b('Keep clay wrapped in plastic, or the air will dry it out and make it hard.'),
  b('Famous sculptures: Antony Gormley made the Angel of the North, a giant metal angel in Gateshead. Barbara Hepworth made smooth sculptures with holes you can look through. Henry Moore made big curvy people lying down. The Statue of Liberty holds up a torch.'),
  ...tail('K:studio:sculpt',sculptWalk,ex)],
 walk:sculptWalk,
 cue:Q=>{const p=Q&&SW[Q.say];return p?p[2]:'Sculptures are 3D: think about how they are made.'},
 why:mcs([['What is the difference between modelling and carving?','Modelling adds, carving takes away',['They are the same','Carving adds, modelling takes away'],'Modelling builds up clay. Carving chips stone or wood away.'],
  ['Why can you walk round a statue but not round a painting?','A statue is 3D; a painting is flat',['A statue is bigger','A painting is too heavy'],'A statue has height, width and depth, so it has a back and sides to see. A painting is flat.']])});

/* ---- artists (Year 1) ---- */
const AW={
 'Who painted bright yellow sunflowers in a vase?':['The clue is sunflowers in a vase, painted with thick, swirly brushstrokes.','Which artist painted with thick swirls? Careful: Monet painted flowers too, but his were water lilies.','Sunflowers, thick swirls: who?'],
 'Who painted a swirling night sky full of stars, called The Starry Night?':['The clue is The Starry Night: a swirly night sky full of stars.','Which artist painted thick swirls, and sunflowers too?','Swirly stars: who?'],
 'Who painted the water lilies in his garden pond in France, again and again?':['The clue is water lilies in a garden pond in France.','Which French artist painted his own pond again and again? Careful: van Gogh painted sunflowers, not water lilies.','Water lilies in a pond: who?'],
 'Who painted the Mona Lisa, the lady with the mysterious smile?':['The clue is the Mona Lisa: a very old painting of a smiling lady, from Italy.','Which artist lived in Italy over 500 years ago? Monet and Lowry lived much later.','A very old painting from Italy: who?'],
 'Who painted straight black lines with squares of red, yellow and blue?':['The clue is straight black lines with squares of red, yellow and blue.','Which artist painted grids of straight lines, not swirls or flowers?','Straight lines and squares: who?'],
 'Who painted circles inside squares in bright colours?':['The clue is circles inside squares, in bright colours.','Which artist loved circles, and said colours were like music?','Bright circles: who?'],
 'Who cut out shapes from painted paper to make pictures, like The Snail?':['The clue is shapes cut out of painted paper, like The Snail.','Which artist "drew with scissors" when he was old?','Cut-out paper shapes: who?'],
 'Who made the famous print of a giant wave, with Mount Fuji far behind?':['The clue is a print of a giant wave, with Mount Fuji, a mountain in Japan.','Which artist came from Japan?','A wave and a mountain in Japan: who?'],
 'Who painted busy towns full of little "matchstick" people?':['The clue is busy towns full of little matchstick people.','Which artist painted the crowded towns of the north of England?','Matchstick people: who?'],
 'Who drew and painted Peter Rabbit for her own books?':['The clue is Peter Rabbit, from a book.','Which artist wrote and drew her own animal stories?','Peter Rabbit: who?'],
 'Who carved smooth sculptures with holes right through them?':['The clue is smooth sculptures with holes right through them.','Which artist was a sculptor, not a painter?','Sculptures with holes: who?'],
 'Who makes art outdoors from leaves, stones, sticks and ice?':['The clue is art made outdoors from leaves, stones, sticks and ice.','Which artist makes art in nature and lets the weather change it?','Art from leaves and stones: who?']};
const artWalk=W(Q=>{const p=AW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Find the clue: what did the artist make?'),b('Which artist is famous for that?'),fin(Q)]});
T.fix('K:studio:artists',{
 lesson:ex=>[b('Famous artists each have their own style. If you know what they made, you can name them.'),
  b('Vincent van Gogh painted sunflowers and The Starry Night, with thick swirly brushstrokes. Claude Monet painted the water lilies in his pond in France. Leonardo da Vinci painted the Mona Lisa, over 500 years ago in Italy.',big('🌻 🌌 🪷 🖼️',50)),
  b('Piet Mondrian painted straight black lines with blocks of red, yellow and blue. Wassily Kandinsky painted bright circles inside squares. Henri Matisse cut shapes from painted paper, like The Snail.',big('🟥 🟡 ✂️',50)),
  b('Hokusai, from Japan, made a print of a giant wave. L. S. Lowry painted towns full of matchstick people. Beatrix Potter wrote and drew Peter Rabbit.',big('🌊 🏭 🐇',50)),
  b('Barbara Hepworth carved smooth sculptures with holes. Andy Goldsworthy makes art outdoors from leaves, stones, sticks and ice.',big('🗿 🍂',50)),
  b('To answer, find the clue in the question, like sunflowers or a giant wave. Then think: who made that?'),
  ...tail('K:studio:artists',artWalk,ex)],
 walk:artWalk,
 cue:Q=>{const p=Q&&AW[Q.say];return p?p[2]:'Find the clue: what did the artist make?'},
 why:mcs([['How did Henri Matisse make The Snail?','He cut shapes from painted paper',['He carved it from stone','He took a photo'],'Matisse "drew with scissors", cutting shapes from painted paper.'],
  ['How can you tell a painting is by Piet Mondrian?','Straight black lines with blocks of red, yellow and blue',['Thick swirly stars','Water lilies on a pond'],'Mondrian painted grids of straight black lines with blocks of red, yellow and blue. Swirly stars are van Gogh, and water lilies are Monet.']])});

/* ---- makers (Year 1) ---- */
const MW={
 'Who designed wallpaper and fabric covered in flowers, leaves and birds?':['The clue is wallpaper and fabric covered in flowers, leaves and birds.','Which designer made patterns from nature? Careful: Wedgwood made pottery, and Gaudí designed buildings.','Wallpaper patterns from nature: who?'],
 'Who made pottery painted in bright, bold colours and patterns?':['The clue is pottery in bright, bold colours.','Two makers in our list made pottery: one made pale blue pots, the other bright, cheerful ones. Which made the bright ones?','Bright, bold pottery: who?'],
 'Who made pale blue pottery with white raised pictures on it?':['The clue is pale blue pottery with white raised pictures.','Two makers in our list made pottery: one made bright, bold pots, the other pale blue ones with white pictures. Which made the pale blue?','Pale blue pottery: who?'],
 'Who designed buildings in Barcelona with wavy walls covered in mosaics?':['The clue is wavy buildings in Barcelona, covered in mosaics.','Which of them designed buildings? Morris made wallpaper and Clarice Cliff made pottery.','Wavy buildings in Barcelona: who?'],
 'Who made mobiles: sculptures that hang and move in the air?':['The clue is mobiles: sculptures that hang and move in the air.','Which artist invented the mobile?','Hanging mobiles: who?'],
 'What does a designer do?':['A designer works before anything is made: they draw and think first.','Which answer is about working out a plan before making things?','Designers plan first.'],
 'What does a potter make?':['A potter works with clay, often on a spinning wheel.','What can you make from clay?','Potters work with clay.'],
 'What does a weaver make?':['A weaver works on a loom with lots of threads.','What do you get when threads go over and under each other?','Weavers work with threads.'],
 'What does an architect design?':['An architect is a kind of designer.','Builders need a plan before they start. What do they build?','What do builders need a plan for?'],
 'What is a mosaic made from?':['A mosaic is a picture made of many pieces.','Are the pieces big or small?','Many pieces: big or small?'],
 'What do we call a design that repeats again and again, like on wallpaper?':['The design comes again and again, the same each time.','What do we call something that repeats? A portrait is a picture of a person.','What repeats?'],
 'What does a sculptor make?':['A sculptor carves stone or models clay.','Is their art flat, or solid like a statue?','Flat or 3D?']};
const makerWalk=W(Q=>{const p=MW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Find the clue: what does this maker make, or use?'),b('Which maker is famous for that?'),fin(Q)]});
T.fix('K:studio:makers',{
 lesson:ex=>[b('Makers and designers create useful and beautiful things. A designer plans how things will look and work before they are made.',big('🏺 ✏️ 🪑')),
  b('A potter makes pots and bowls from clay. A weaver makes cloth on a loom. An architect designs buildings. A sculptor makes 3D art, like statues. A mosaic is a picture made of lots of small pieces.'),
  b('William Morris designed wallpaper full of flowers, leaves and birds. A design that repeats again and again is a pattern.'),
  b('Two potters: Josiah Wedgwood made pale blue pottery with white raised pictures. Clarice Cliff made pottery in bright, bold colours.'),
  b('Antoni Gaudí designed wavy buildings in Barcelona, covered in mosaics. Alexander Calder invented mobiles: sculptures that hang and move.'),
  b('To answer, find the clue in the question, like pale blue pottery or wavy buildings. Then think: who made that?'),
  ...tail('K:studio:makers',makerWalk,ex)],
 walk:makerWalk,
 cue:Q=>{const p=Q&&MW[Q.say];return p?p[2]:'Find the clue: what does this maker make, or use?'},
 why:mcs([['Why does a designer draw a plan before a chair is made?','To work out how it will look and work first',['Because drawing is quicker than sitting','To sell the drawing instead'],'A plan lets the designer fix problems before anything is built.'],
  ['Josiah Wedgwood and Clarice Cliff both made pottery. How can you tell their pots apart?','Wedgwood is pale blue; Clarice Cliff is bright and bold',['Wedgwood made bowls; Cliff made cups','There is no difference'],'Wedgwood made pale blue pots with white raised pictures. Clarice Cliff painted bright, bold colours.']])});

/* ---- texture (Year 2) ---- */
const TEXW={rough:'Rough means bumpy and scratchy, not even.',smooth:'Smooth means even, with no bumps.',fluffy:'Fluffy means soft and full of air, like a cloud.',spiky:'Spiky means it has sharp points sticking out.',soft:'Soft means it squashes gently when you press it.',shiny:'Shiny is how something looks: light bounces off it and it gleams.',sticky:'Sticky means it holds on to your fingers.',furry:'Furry means covered in thick, soft hair.',prickly:'Prickly means covered in little sharp points.',bumpy:'Bumpy means it goes up and down.',slimy:'Slimy means wet and slippery.',hard:'Hard means it does not squash when you press it.'};
const MARK={dots:'<circle cx="20" cy="20" r="3"/><circle cx="40" cy="14" r="3"/><circle cx="58" cy="26" r="3"/><circle cx="26" cy="42" r="3"/><circle cx="48" cy="44" r="3"/><circle cx="66" cy="50" r="3"/><circle cx="14" cy="60" r="3"/><circle cx="38" cy="64" r="3"/>',
 hatch:'<path d="M5 15L75 15M5 30L75 30M5 45L75 45M5 60L75 60M15 5L15 70M35 5L35 70M55 5L55 70" stroke-width="3"/>',wavy:'<path d="M5 20q10-10 20 0t20 0t20 0M5 40q10-10 20 0t20 0t20 0M5 60q10-10 20 0t20 0t20 0" fill="none" stroke-width="3"/>',zig:'<path d="M5 30l10-15 10 15 10-15 10 15 10-15 10 15M5 60l10-15 10 15 10-15 10 15 10-15 10 15" fill="none" stroke-width="3"/>'};
const msvg=k=>`<svg viewBox="0 0 80 75" width="80" height="75" fill="#ffe48a" stroke="#ffe48a">${MARK[k]}</svg>`;
const MKW={'Which marks would show a sandy, speckled texture?':['Sand is made of tiny grains, all speckled.','Which marks look like lots of tiny grains? Lines would look too smooth.','Sand: lots of tiny grains.'],
 'Which marks are called cross-hatching?':['Cross means going over each other. Hatching means lots of lines side by side.','Find the marks where lines go across AND up and down.','Cross-hatching: lines that cross.'],
 'Which marks would show water rippling?':['Ripples on a pond go up and down smoothly.','Which marks go up and down without sharp points?','Ripples: smooth ups and downs.'],
 'Which marks would show a spiky, jagged texture?':['Spiky and jagged means sharp points.','Which marks have sharp points, not smooth curves?','Spiky: sharp points.']};
const TQW={'A rubbing is made by putting paper on a bumpy surface and…':['A rubbing copies the bumps under the paper.','What could you rub over the paper so the bumps show through?','A rubbing copies bumps.'],
 'To show the texture of tree bark you could…':['Bark is rough and bumpy. You want to copy its bumps.','Which answer copies the bumps onto paper?','Copy the bumps of the bark.'],
 'Which word describes a texture?':['Texture is how something feels when you touch it.','Which word tells you how something feels? Careful: a colour or a size is not a texture.','Texture: how it feels.']};
const texWalk=W(Q=>{const k=Q.key||'';
 if(/^tx/.test(k)){const w=k.slice(2);const press=w==='hard'||w==='soft',look=w==='shiny';
  return[b(look?'Shiny is about how something looks, not how it feels. Imagine each one in the light. Which one would gleam?':press?'Imagine pressing each one with your finger. Does it squash?':'Imagine stroking each one with your finger.'),b(look?'Light bounces off a shiny thing. Wool and rough brick do not gleam.':`${TEXW[w]||''} Which one is like that?`.trim()),fin(Q)]}
 const p=MKW[Q.say]||TQW[Q.say];return p?[b(p[0]),b(p[1]),fin(Q)]:[b('Texture is how something feels when you touch it.'),b('Think about each answer.'),fin(Q)]});
T.fix('K:studio:texture',{
 lesson:ex=>[b('Texture is how something feels when you touch it.'),
  b('Rough, smooth, spiky, soft, hard, bumpy, sticky, furry, slimy.',big('🪨 🥚 🌵 🧸 🧱 🐊 🍯 🐻 🐌',40)),
  b('To find a texture, imagine touching it. Stroke it: is it smooth or rough, bumpy or furry? Press it: does it squash, so it is soft, or not, so it is hard? Shiny is different: it is how something looks, because light bounces off it.'),
  b('Artists show texture with marks: lots of little dots, called stippling, look speckly like sand. Lines that cross over are cross-hatching. Wavy lines look like ripples. Zigzags look spiky.',`<div class="tv-row" style="gap:14px">${['dots','hatch','wavy','zig'].map(msvg).join('')}</div>`),
  b('A rubbing copies a texture: put paper on a bumpy surface, like tree bark, and rub a crayon over it. The bumps show through as a pattern.'),
  ...tail('K:studio:texture',texWalk,ex)],
 walk:texWalk,
 cue:Q=>{const k=Q&&Q.key||'';if(/^tx/.test(k)){const w=k.slice(2);return w==='shiny'?'Shiny: which one would gleam in the light?':w==='hard'||w==='soft'?'Imagine pressing each one. Does it squash?':`Imagine stroking each one. Which feels ${w}?`}
  const p=Q&&(MKW[Q.say]||TQW[Q.say]);return p?p[2]:'Texture is how something feels.'},
 why:mcs([['Why is "bumpy" a texture word but "blue" is not?','Bumpy is how it feels; blue is how it looks',['Blue is a shorter word','Bumpy is a colour'],'A texture word tells you how something feels when you touch it. Blue is a colour.'],
  ['How do you make a crayon rubbing?','Put paper on a bumpy surface and rub a crayon over it',['Pour water on paper','Cut paper into strips'],'The bumps show through as a pattern on the paper.']])});
})();
