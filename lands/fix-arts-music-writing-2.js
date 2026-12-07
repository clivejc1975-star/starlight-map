/* audit 7 Dec 2026: fixes for the units in packet arts-music-writing-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:songs:rhyme, tune, shape, sing; K:a-mus:m3note, m3val, m3bar, m3word, m4fam, m4time, m5comp, m5era.
   Every first-miss beat stops one step short of the answer; the reveal gives the answer and the reason; every lesson ends with a TAP
   on a question other than the worked example; every unit has a cue for THIS question. */
(function(){const T=TEACH,V=T.v,b=T.b,rv=T.rv,strip=T.strip;
const big=(h,fs=60)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const tapB=(text,html,opts,ans,no)=>({text,say:strip(text),html,tap:{opts,ans,no:no||'Not that one. Have another look!'}});
const lab=a=>`<div class="tv-row">${a.map(([e,t])=>`<div style="text-align:center;margin:4px 10px"><div style="font-size:46px;line-height:1.2">${e}</div><div style="font-size:19px;font-weight:600">${t}</div></div>`).join('')}</div>`;
const arrow=a=>`<div class="tv-row" style="font-size:20px">${a.map(([e,t])=>`<div style="text-align:center;margin:2px 4px"><div style="font-size:40px">${e}</div><div style="font-weight:600">${t}</div></div>`).join('<span style="font-size:30px">→</span>')}</div>`;
const E=(s,sz)=>`<div style="font-size:${sz||44}px;line-height:1.3">${s}</div>`;
const sayHalf=s=>String(s).replace(/(\d)½/g,'$1 and a half').replace(/½/g,'a half').replace(/ \+ /g,' plus ').replace(/ = /g,' makes ');
/* a TAP on the lesson's fresh example, showing its options exactly as the question shows them */
const exTap=(ex,html,text)=>tapB(text||'So which is the answer? You choose!',html,ex.opts.slice(),ex.ans,'Not that one. Look at the steps again.');
const gen=key=>T.genFor(key);

/* =================== SING-ALONG STAGE: rhyme =================== */
const RCLUE={star:'The next line is "How I wonder what you are!" Which picture rhymes with "are"?',
 wall:'The next line is "Humpty Dumpty had a great fall." Which picture rhymes with "fall"?',
 wool:'The sheep answers: "Yes sir, yes sir, three bags full." Which picture rhymes with "full"?',
 clock:'Listen to the start: "dock". Which picture rhymes with "dock"?',
 water:'A pail is a bucket. What would Jack and Jill carry up the hill in a bucket?',
 rain:'The next line is "and washed the spider out". What falls from the clouds and washes things away?',
 fiddle:'Listen to the start: "Hey diddle diddle". Which picture rhymes with "diddle"?',
 lamb:'The next line is "Its fleece was white as snow." Which animal has a woolly fleece?',
 sheep:'Listen to her name: Bo-Peep. Which picture rhymes with "Peep"?',
 boat:'The next line is "gently down the stream". What do you row on a stream?',
 farm:'Old MacDonald had cows, pigs and ducks. Where do those animals live?',
 buns:'Next comes "One a penny, two a penny". They are a sweet bread you eat at Easter. Which picture is bread?',
 tuffet:'A tuffet is a little low seat. Which picture is something to sit on?',
 tea:'You put the kettle on to make a hot drink. Which picture makes a hot drink?',
 rye:'Rye is a kind of grain that grows in a field, like wheat. Which picture shows grain?',
 men:'The next line is "He marched them up to the top of the hill". Which picture shows someone who marches?'};
const rW=Q=>String(Q&&Q.key||'').replace(/^rh/,'');
const rhymeWalk=Q=>{const a=T.A(Q),w=strip(Q.why||'');const text=`${w} So the answer is ${a}.`;
 return[b('Sing the rhyme in your head and stop at the gap.',Q.html),b(RCLUE[rW(Q)]||'Which word finishes the line? Think of the next line of the song.'),
  rv(text,a?`<div class="tv-row" style="font-size:64px">${Q.opts[Q.ans]}</div>`:'',{say:a?text.split(a).join('this one'):text})]};
T.fix('K:songs:rhyme',{
 lesson:T.les(['Let\'s finish the rhymes! Say or sing each rhyme, and when you reach the gap, think: what word comes next?',
  b('Listen: "Jack be nimble, Jack be quick, Jack jump over the candle… stick!" Quick and stick sound the same at the end. They rhyme!',big('🕯️')),
  b('Stuck? Think of the next line of the song, or listen for a word that rhymes.')],rhymeWalk,{ask:'So which one finishes the rhyme? You choose!'}),
 walk:rhymeWalk,
 cue:Q=>RCLUE[rW(Q)]||'Sing the rhyme in your head. Which word comes next?',
 why:T.mcs([['Why do rhymes help us remember?','The ending sounds match',['They are very long','They have no words'],'Words that sound the same at the end are easy to remember.'],
  ['Which word rhymes with "wall"?','fall',['bed','cup'],'Wall and fall both end with the same sound: -all.'],
  ['Which word rhymes with "star"?','car',['moon','sun'],'Star and car both end with the same sound: -ar.']])});

/* =================== SING-ALONG STAGE: tune =================== */
const TUNE={star:'It starts with two notes the same, then jumps up high.',lamb:'It steps down, down, then back up, then stays on one note.',
 buns:'It steps down three notes, then does it again.',boat:'It starts with three notes the same, then steps up.',farm:'It starts with three high notes the same, then drops down low.'};
const TNAME={star:'Twinkle, Twinkle',lamb:'Mary Had a Little Lamb',buns:'Hot Cross Buns',boat:'Row, Row, Row Your Boat',farm:'Old MacDonald'};
const TLYR={star:'Twin-kle, twin-kle, lit-tle star',lamb:'Ma-ry had a lit-tle lamb',buns:'Hot cross buns, hot cross buns',boat:'Row, row, row your boat',farm:'Old Mac-Don-ald had a farm'};
const tS=Q=>(/^tn(star|lamb|buns|boat|farm)/.exec(String(Q&&Q.key||''))||[])[1];
const tuneWalk=Q=>{const s=tS(Q);if(!s)return[b('Listen to how the tune starts. Hum along.'),b('Now sing the words of each song to it in your head. Which words fit the notes?'),rv(strip(Q.why||'Now you know!'))];
 return[b('Listen to how the tune starts. Hum along.'),b(TUNE[s]),b('Now sing the words of each song to it in your head. Which words fit the notes?'),
  rv(`It was ${TNAME[s]}. "${TLYR[s]}" fits the tune: ${TUNE[s][0].toLowerCase()+TUNE[s].slice(1)}`)]};
const play=(m)=>`<button class="lk-pill" style="font-size:26px" onclick="try{LK.LANDS.orc.playNotes('flute',[${m}],.45)}catch(e){}">🔊 Play the tune</button>`;
T.fix('K:songs:tune',{
 lesson:[b('Every song has its own tune: its own pattern of high and low notes.'),
  b('Twinkle, Twinkle starts with two notes the same, then jumps up high: twin-kle, TWIN-KLE.',big('⭐ ⬆️')),
  b('Row, Row, Row Your Boat starts with three notes the same, then steps up: row, row, row your boat.',big('🚣 ➡️ ⬆️')),
  b('To find the song: listen to how the tune starts, then sing the words of each song to it. The words that fit are the answer.'),
  tapB('Listen. This tune steps down three notes, then does it again. Which song is it?',play('4,2,0,4,2,0'),['⭐ Twinkle, Twinkle','🍞 Hot Cross Buns'],1)],
 walk:tuneWalk,
 cue:'Listen to how it starts: does it jump, step or stay on one note? Then try the words of each song.',
 why:T.mcs([['How can you work out which song a tune is?','Hum it and try the words',['Count to ten','Look at the colours'],'If the words fit the tune, you have found the song.'],
  ['How does the tune of Twinkle, Twinkle start?','Two notes the same, then a jump up high',['Three notes going down','One long low note'],'Twin-kle, TWIN-KLE: the second "twinkle" leaps up high.']])});

/* =================== SING-ALONG STAGE: shape =================== */
const dots=n=>`<svg viewBox="0 0 120 80" width="150" height="100">${n.map((s,i)=>`<circle cx="${20+i*40}" cy="${68-s*7}" r="11" fill="#ffe48a"/>`).join('')}</svg>`;
const shapeWalk=Q=>{const n=(/^sh([\d,]+)/.exec(String(Q&&Q.key||''))||[,''])[1].split(',').filter(Boolean).map(Number);const w=(x,y)=>y>x?'went up':y<x?'went down':'stayed the same';
 return[b('Listen to each note. Is it higher or lower than the one before, or the same?'),b('Higher notes go up the picture, lower notes go down, and the same note stays level. Read the dots from left to right, like reading words.'),
  rv(n.length===3?(n[0]===n[1]&&n[1]===n[2]?'All three notes stayed the same. So the answer is the flat row of dots.':`First it ${w(n[0],n[1])}, then it ${w(n[1],n[2])}. So the answer is the dots that do that.`):strip(Q.why),n.length===3?dots(n):'')]};
T.fix('K:songs:shape',{
 lesson:[b('Tunes have shapes! High notes go at the top of the picture, low notes at the bottom.'),
  b('Low, then middle, then high: the dots climb up the picture.',dots([0,4,7])),
  b('High, then low, then high again: the dots go down, then up.',dots([7,0,7])),
  b('Listen to each note. Is it higher or lower than the one before? Then find the dots that move the same way.'),
  tapB('Three notes go down, then down again. Which picture shows that?','',[dots([7,4,0]),dots([0,4,7]),dots([4,4,4])],0)],
 walk:shapeWalk,
 cue:'Is each note higher, lower or the same as the one before? Follow the dots from left to right.',
 why:T.mcs([['On a tune picture, where do high notes go?','at the top',['at the bottom','off the page'],'Higher notes are drawn higher up.'],
  ['Three notes are all the same. What do the dots look like?','a flat row',['a hill','a slide down'],'The same note sits at the same height, so the dots stay level.']])});

/* =================== SING-ALONG STAGE: sing =================== */
const SIZE='Tiny things make high sounds. Huge things make low sounds.';
const SCLUE={'A mouse squeaks. Would you sing it high or low?':['Think about the size. Is a mouse tiny or huge?',SIZE],
 'A giant stomps. Would you sing it high or low?':['Think about the size. Is a giant tiny or huge?',SIZE],
 'A tiny bird tweets. High or low?':['Think about the size. Is the bird tiny or huge?',SIZE],
 'A big bear growls. High or low?':['Think about the size. Is the bear tiny or huge?',SIZE],
 'When you sing a lullaby, do you sing loud or quiet?':['What is a lullaby for? It is a song to help a baby go to sleep.','Would a big, booming song help a baby sleep?'],
 'When you sing Happy Birthday at a party, do you sing happy or sad?':['How do people feel at a birthday party?','Sing the way the party feels.'],
 'To sing well, how should you stand?':['Singers need lots of air for their voice.','Which way of standing leaves room for your body to fill up with air?'],
 'What should you do before you start a song?':['Your voice needs air to make a sound.','How do you fill up with air before the first word?'],
 'An echo song: what do you do?':['An echo copies a sound. Shout "hello" in a big empty hall and it comes back to you.','So in an echo song, what do you do after the leader sings?'],
 'A cuckoo calls "cuck-oo". Does the second note go up or down?':['Sing "cuck-oo" yourself, like the bird.','Is "oo" higher or lower than "cuck"?'],
 'When a song gets faster and faster, what is that called?':['The question is about speed: faster and faster.','Which answer is about speed? Getting quieter is about loudness.'],
 'A fire engine siren goes up and down. Can your voice slide up and down too?':['A siren slides smoothly from low to high and back: neee-naaaw.','Try it: slide your voice from a low "ooo" up high and back down.']};
const sQ=Q=>String(Q&&Q.key||'').replace(/^sg/,'')||Q&&Q.say||'';
const singWalk=Q=>{const c=SCLUE[sQ(Q)]||['Think about the sound: is it tiny or huge, sleepy or lively?','Small things sound high. Big things sound low.'];
 const w=strip(Q.why||''),a=T.A(Q);return[b(c[0]),b(c[1]),rv(a&&!w.toLowerCase().includes(a.toLowerCase())?`${w} So the answer is ${a}.`:w)]};
const NOTSTATED=/mouse|giant|bird|bear|cuckoo/; /* the lesson states the other facts, so its TAP uses one of these */
const singLes=T.les(['Our voices can sing high or low, loud or quiet, fast or slow.',
 b('Small things make high sounds, like a kitten\'s mew. Big things make low sounds, like a lion\'s roar.',big('🐱 ⬆️ &nbsp; 🦁 ⬇️')),
 b('Sleepy songs are soft and quiet. Party songs are happy and bright.',big('😴 🤫 &nbsp; 🎉 😀')),
 b('Your voice can slide up and down, like a slide in the park. When music gets faster and faster, it is speeding up.',big('🛝 &nbsp; 🏃')),
 b('To sing well, stand tall with your shoulders relaxed, and take a deep breath before you start. In an echo song, sing back what you hear.',big('🧍 💨 &nbsp; 🔁'))],singWalk,{ask:'So which one is it? You choose!'});
T.fix('K:songs:sing',{
 lesson:ex=>{let e=ex;const g=gen('K:songs:sing');for(let i=0;i<20&&e&&!e.__why&&!NOTSTATED.test(sQ(e))&&g;i++){try{e=g()}catch(x){break}}return singLes(e)},
 walk:singWalk,
 cue:Q=>(SCLUE[sQ(Q)]||['Is it tiny or huge, sleepy or lively?'])[0],
 why:T.mcs([['Why do we sing a lullaby quietly?','To help a baby sleep',['To wake everyone up','Because it is fast'],'Lullabies are soft and gentle for bedtime.'],
  ['Why would you sing a mouse high and a giant low?','Small things make high sounds and big things make low sounds',['Mice are louder than giants','Giants sing faster'],'A tiny mouse squeaks high; a huge giant booms low.'],
  ['Why do singers take a deep breath before they start?','So they have air for the whole line',['So they can stay silent','To make the song faster'],'Your voice is made by air, so you fill up before you sing.']])});

/* =================== MUSIC SCHOOL: m3note (notes on the treble stave) =================== */
const nO=T.U['K:a-mus:m3note'];const nI=nO.lesson(null);const stavePlain=nI[0].html,staveLines=nI[1].html,staveSpaces=nI[2].html;
const NN=['C','D','E','F','G','A','B'],nameOf=st=>NN[(st+2+70)%7],ORD=['first','second','third','fourth','fifth'];
const stOf=it=>+String(it&&it.key||'').slice(4);
const nPic=st=>{const w=nO.walk({key:'note'+st});return{plain:w[0].html,lab:w[1].html}};
const noteSteps=st=>{const a=nameOf(st);
 if(st>=0&&st<=8&&st%2===0){const i=st/2;return{where:`The note sits on a line: the line goes through its middle. Count from the bottom: it is on the ${ORD[i]} line.`,
  how:`With the treble clef the lines from the bottom are E, G, B, D, F: Every Good Boy Deserves Football. Count along to the ${ORD[i]} letter.`,aid:staveLines,
  why:`The ${ORD[i]} line from the bottom is ${a}.`,cue:'On a line: count up the lines from the bottom, E G B D F.'}}
 if(st>=1&&st<=7){const i=(st-1)/2;return{where:`The note sits in a space between two lines. Count from the bottom: it is in the ${ORD[i]} space.`,
  how:`The spaces from the bottom spell FACE. Which is the ${ORD[i]} letter of FACE?`,aid:staveSpaces,
  why:`The spaces spell FACE, and the ${ORD[i]} space from the bottom is ${a}.`,cue:'In a space: count up the spaces from the bottom, F A C E.'}}
 if(st===-1)return{where:'The note hangs just below the bottom line, touching it.',how:'The bottom line is E. The letters go A, B, C, D, E, F, G. What is one step down from E?',aid:staveLines,
  why:'The bottom line is E, and one step down from E is D.',cue:'Below the stave: step down from the bottom line, E.'};
 if(st===-2)return{where:'The note sits on its own short extra line below the stave, called a ledger line.',how:'The bottom line is E, and one step down is D. Go one more step down: which letter comes before D?',aid:staveLines,
  why:'One step below E is D, and one more step down, on the ledger line, is C. This is middle C.',cue:'On a ledger line below the stave: step down from E, one letter at a time.'};
 return{where:'The note sits just above the top line.',how:'The top line is F. The letters go A, B, C, D, E, F, G. What is one step up from F?',aid:staveLines,
  why:'The top line is F, and one step up from F is G.',cue:'Above the stave: step up from the top line, F.'}};
const noteWalk=it=>{const st=stOf(it),a=nameOf(st),s=noteSteps(st),p=nPic(st);
 return[b('First: is the note on a line or in a space? '+s.where,p.plain),b(s.how+(st>=0&&st<=8?' Careful: always count from the bottom.':''),s.aid),rv(`${s.why} So this note is ${a}.`,p.lab)]};
T.fix('K:a-mus:m3note',{
 lesson:ex=>{const out=[b('Music is written on a stave: five lines with four spaces between them. Higher on the stave means a higher note.',stavePlain),
   b('The curly sign at the start is the treble clef. With the treble clef, the lines from the bottom are E, G, B, D, F: Every Good Boy Deserves Football.',staveLines),
   b('The spaces from the bottom spell the word FACE.',staveSpaces),
   b('Notes can also sit just above or below the stave. Then step up or down the letters from the nearest line. The letters go A to G, then start again at A.')];
  if(!ex||ex.__why)return out;const st=stOf(ex),ws=st===3?6:3,wp=nPic(ws);
  out.push(b(ws===3?'Here is one worked out. This note is in the second space. The spaces spell F, A, C, E, so the second space is A.':'Here is one worked out. This note is on the fourth line. The lines go E, G, B, D, so the fourth line is D.',wp.lab));
  const s=noteSteps(st);out.push(b('Now you. Is it on a line or in a space? '+s.where,nPic(st).plain),b(s.how,s.aid),exTap(ex,ex.html||'','So which note is it? You choose!'));return out},
 walk:noteWalk,
 cue:it=>noteSteps(stOf(it)).cue,
 why:nO.why});

/* =================== MUSIC SCHOOL: m3val (how long notes last) =================== */
const vO=T.U['K:a-mus:m3val'];const vI=vO.lesson(null);const chart4=vI[0].html;
const one=k=>vO.walk({key:'v1'+k})[0].html;            /* one unlabelled note */
const named=k=>vO.walk({key:'v0'+k}).slice(-1)[0].html; /* one note with its name */
const VAL={semibreve:'4 beats',minim:'2 beats',crotchet:'1 beat',quaver:'half a beat'};
const LOOK={semibreve:'a hollow head and no stem',minim:'a hollow head with a stem',crotchet:'a filled-in head with a stem',quaver:'a filled-in head, a stem and a tail'};
const MK={semibreve:0,minim:1,crotchet:2,quaver:3},HALV={semibreve:'',minim:'4 → 2',crotchet:'4 → 2 → 1',quaver:'4 → 2 → 1 → ½'};
const vT=it=>String(it&&it.key||'')[1],vK=it=>String(it&&it.key||'').slice(2);
const pair=k=>MK[k]<2?'Careful: the semibreve and the minim both have hollow heads. Only one of them has a stem.':'Careful: the crotchet and the quaver both have filled-in heads. Only one of them has a tail.';
const marks=n=>n===0?'no marks at all':n===1?'1 mark':n+' marks';
const valWalk=it=>{const t=vT(it),k=vK(it);
 if(t==='0')return[b('Look at each note and count its marks: a stem, a filled-in head, a tail. Each mark makes a note shorter.'),
  b(`A ${k} lasts ${VAL[k]}. Start at four beats and halve once for every mark. How many halvings does it take? Find the note with that many marks.`),
  b(pair(k)),rv(`So the ${k} is this one: ${LOOK[k]}. That is ${marks(MK[k])}, so it lasts ${VAL[k]}${HALV[k]?` (${HALV[k]})`:''}.`,named(k),{say:`So the ${k} is this one: ${LOOK[k]}. It lasts ${VAL[k]}.`})];
 if(t==='1')return[b('Look at the head: hollow or filled in? Is there a stem? A tail? Count the marks.',`<div class="tv-row">${one(k)}</div>`),
  b('A plain hollow note with no marks lasts four beats. Halve the length once for every mark: a stem, a filled-in head, a tail.'),
  b('Careful: more marks means a shorter note, not a longer one.'),
  rv(`It has ${LOOK[k]}: ${marks(MK[k])}. That is a ${k}, so it lasts ${VAL[k]}${HALV[k]?` (${HALV[k]})`:''}.`,named(k),{say:`It has ${LOOK[k]}. That is a ${k}, so it lasts ${VAL[k]}.`})];
 return[b('Look at the head: hollow or filled in? Is there a stem? A tail? Count the marks.',`<div class="tv-row">${one(k)}</div>`),
  b('The longest note has no marks. Each note name after it, in order, adds one mark: first a stem, then a filled-in head, then a tail. How many marks has this note got, so which name is it?'),
  b('Careful: two notes have hollow heads and two have filled-in heads, so check for a stem and a tail too.'),rv(`It has ${LOOK[k]}: ${marks(MK[k])}. So it is a ${k}. It lasts ${VAL[k]}.`,named(k))]};
T.fix('K:a-mus:m3val',{
 lesson:ex=>{const out=[b('Note shapes tell you how long to play. Look at the head, the stem and the tail.',chart4),
   b('Hollow head, no stem: semibreve, 4 beats. Hollow head with a stem: minim, 2 beats.',vI[1].html),
   b('Filled-in head with a stem: crotchet, 1 beat. Add a tail: quaver, half a beat.',vI[2].html),
   b('So every mark you add (a stem, then a filled-in head, then a tail) halves the length: 4, then 2, then 1, then a half.',E('4 → 2 → 1 → ½'),{say:'So every mark you add halves the length: 4, then 2, then 1, then a half.'})];
  if(!ex||ex.__why)return out;const k=vK(ex),t=vT(ex);const wk=k==='minim'?'crotchet':'minim';
  out.push(b(wk==='minim'?'Here is one worked out. This note has a hollow head with a stem: 1 mark. Halve 4 once: 2 beats. It is a minim.':'Here is one worked out. This note has a filled-in head with a stem: 2 marks. Halve 4 twice: 2, then 1. It lasts 1 beat. It is a crotchet.',`<div class="tv-row">${one(wk)}</div>`));
  const pre=valWalk(ex).filter(x=>!x.reveal&&!/^Careful/.test(x.text));out.push(...pre);
  out.push(exTap(ex,t==='0'?V.big(strip(ex.say)):(ex.html||''),t==='0'?`${strip(ex.say)} You choose!`:'So which is the answer? You choose!'));return out},
 walk:valWalk,
 cue:it=>{const t=vT(it);return t==='0'?'Count the marks on each note: a stem, a filled-in head, a tail. More marks means a shorter note.':t==='1'?'Count the marks, then halve four beats once for each mark.':'Hollow or filled in? Stem? Tail? Count the marks, then match the name.'},
 why:vO.why});

/* =================== MUSIC SCHOOL: m3bar (beats altogether) =================== */
const bO=T.U['K:a-mus:m3bar'];const bI=bO.lesson(null);
const BEAT={semibreve:4,minim:2,crotchet:1,quaver:0.5};const bt=v=>v===0.5?'½':String(v);
const seqOf=it=>String(it&&it.key||'').slice(3).split(',').filter(Boolean);
const barWalk=it=>{const seq=seqOf(it),tot=seq.reduce((s,k)=>s+BEAT[k],0),w0=bO.walk(it);const list=seq.map(k=>`${k} ${bt(BEAT[k])}`).join(', ');
 const out=[b('Name each note, then write how many beats it lasts underneath.',w0[0].html),b(`Write the beats under the notes: ${list}.`,w0[1].html,{say:sayHalf(`Write the beats under the notes: ${list}.`)})];
 if(seq.includes('quaver'))out.push(b('Each quaver is half a beat, and two halves make a whole.'));
 out.push(b('Now add them up. Careful: count the beats, not the number of notes.'));
 const sum=`${seq.map(k=>bt(BEAT[k])).join(' + ')} = ${tot}`,u=tot===1?'beat':'beats';
 const extra=seq.length!==tot?` There are ${seq.length} notes, but they last ${tot} ${u}.`:'';
 out.push(rv(`${sum}. That makes ${tot} ${u} altogether.${extra}`,'',{say:`${sayHalf(sum)}. That makes ${tot} ${u} altogether.${extra}`}));return out};
const BEX=[['minim','quaver','quaver'],['crotchet','crotchet','minim'],['minim','minim','crotchet']];
T.fix('K:a-mus:m3bar',{
 lesson:ex=>{const out=[b('Each note shape is worth some beats: minim 2, crotchet 1, quaver half a beat.',bI[0].html),
   b('To count a bar, write the beats under each note, then add them up. Two quavers make 1 beat.')];
  if(!ex||ex.__why)return out;const tot=seqOf(ex).reduce((s,k)=>s+BEAT[k],0);const w=BEX.find(s=>s.reduce((a,k)=>a+BEAT[k],0)!==tot);const wt=w.reduce((a,k)=>a+BEAT[k],0);
  const ws=`${w.map(k=>bt(BEAT[k])).join(' + ')} = ${wt}`;
  out.push(b(`Here is one worked out: ${w.join(', ')}. The beats are ${w.map(k=>bt(BEAT[k])).join(', ')}. Add them: ${ws} beats.`,E(ws),{say:sayHalf(`Here is one worked out: ${w.join(', ')}. Add the beats: ${ws} beats.`)}));
  out.push(...barWalk(ex).filter(x=>!x.reveal&&!/^Careful|^Now add/.test(x.text)));out.push(exTap(ex,ex.html||'','So how many beats altogether? You choose!'));return out},
 walk:barWalk,
 cue:'Write each note\'s beats underneath (minim two, crotchet one, quaver a half), then add them up.',
 why:bO.why});

/* =================== MUSIC SCHOOL: knowledge banks =================== */
/* walk: one or two clue beats that stop one step short, then the reason and the answer. Lesson: the facts, then a TAP on a fresh question. */
const bankFix=(key,o)=>{const sp=T.U[key];const because=Object.assign({},sp.because,o.because||{});(o.drop||[]).forEach(q=>delete because[q]);
 const qOf=Q=>Q&&(Q.key||Q.say)||'';
 const walk=Q=>{const q=qOf(Q),a=T.A(Q),c=o.clue[q]||[o.cue0];const out=c.map(t=>b(t));
  out.push(rv(`${because[q]?because[q]+' ':''}So the answer is: ${a}.`));return o.say?out.map(x=>Object.assign(x,{say:o.say(x.say)})):out};
 const lesson=ex0=>{const out=o.lesson.map(x=>Array.isArray(x)?b(x[0],x[1],x[2]||{}):typeof x==='string'?b(x):x);let ex=ex0;if(!ex||ex.__why)return out;
  /* the TAP uses a question the lesson did not answer word for word, so she has to apply the method */
  if(o.tapPick){const g=gen(key);for(let i=0;i<30&&g&&!o.tapPick.test(qOf(ex));i++){try{const e=g();if(e&&!e.__why)ex=e}catch(x){break}}}
  const ch=T.choices(ex),a=T.A(ex);out.push(b('Your turn: '+strip(ex.say),ex.html||''),...walk(ex).filter(x=>!x.reveal));
  if(o.say)out.forEach(x=>x.say=o.say(x.say));
  if(ch.length>=2&&ch.includes(a))out.push(tapB('So which is the answer? You choose!',V.big(strip(ex.say)),ch.map(T.esc),ch.indexOf(a),'Not that one. Look at the clue again.'));return out};
 return T.fix(key,{lesson,walk,because,cue:Q=>{const c=o.clue[qOf(Q)];return c?c[0]:o.cue0},why:T.mcs(o.why)})};

const L0=k=>T.U[k].lesson;
/* ---- m3word ---- */
{const l=L0('K:a-mus:m3word');
bankFix('K:a-mus:m3word',{cue0:'Is this word about loudness, speed, pitch or the written music?',
 lesson:['Music uses Italian words to tell players how to play. First ask: is the word about loudness, speed, pitch or the written music?',
  ['Loudness: forte (written f) means loud. Piano (written p) means quiet.',l[0].html],
  ['Changing loudness: crescendo means getting louder, and its sign opens out. Diminuendo means getting quieter, and its sign closes up.',l[1].html],
  ['Speed: tempo means the speed. Allegro means fast and lively, like a rabbit. Adagio means slow, like a tortoise.',l[2].html],
  ['Written music: the five lines are the stave. The curly treble clef at the start is for high notes. Bar lines split the music into bars.',l[3].html],
  ['Sounds: pitch is how high or low a sound is. The beat is the steady pulse. A rest is a silence.',l[4].html],
  'Here is one worked out: what does presto mean? Presto is a speed word, and it is even quicker than allegro. So presto means very fast.'],
 clue:{'What does forte mean?':['Forte is a volume word: it tells you how much sound to make. It comes from the Italian for "strong".','Is a strong sound big or small?'],
  'What does piano mean in music?':['On the music, piano is a volume word, not the instrument. It comes from the Italian for "soft".','Is a soft sound big and strong, or gentle?'],
  'What does tempo mean?':['Tempo comes from the Italian for "time".','Allegro and adagio are tempo words. Do they tell you how loud, or how fast or slow?'],
  'What does pitch mean?':['Pitch is about the sound itself. Think of a bird\'s tweet and a tuba.','What is the big difference between a bird\'s tweet and a tuba\'s note?'],
  'What do we call the five lines music is written on?':['Look at the picture: five lines run across the page, with spaces between them.','The clef and the notes sit on them. Which word names the whole set of lines?'],
  'What do we call the sign at the start of the stave for high notes?':['The sign at the start of the stave is a clef. There is one clef for high notes and another for low notes.','Which clef is the curly one for high notes?'],
  'What does crescendo mean?':['Crescendo comes from the Italian for "growing". Its sign opens out wider and wider.','When a sound grows, what happens to it?'],
  'What does diminuendo mean?':['Diminuendo comes from the Italian for "getting smaller". Its sign closes up narrower and narrower.','When a sound gets smaller, what happens to its loudness?'],
  'What is a rest in music?':['A rest is a sign that tells the player to stop playing for a short time.','What do you hear when nobody is playing?'],
  'What does allegro mean?':['Allegro is a speed word. It comes from the Italian for "cheerful".','Is cheerful music slow and sleepy, or quick and bright?'],
  'What does adagio mean?':['Adagio is a speed word. It comes from the Italian for "at ease".','When you are at ease and relaxed, do you rush, or take your time?'],
  'What separates music into bars?':['Bars are the small, equal groups of beats along the stave.','Look at the picture: which upright lines cross the stave between the groups?'],
  'What is the pulse of the music called?':['The pulse is the steady tick you can tap your foot to, like your heart ticking.','Which word in the list is that steady tick, not a set of lines or a sign?']},
 because:{'What is a rest in music?':'A rest tells you not to play for a short time. Each rest lasts a set number of beats.',
  'What do we call the sign at the start of the stave for high notes?':'The treble clef is the curly sign at the start of the stave. It shows the notes are high ones; the bass clef is for low notes.'},
 why:[['Why does the crescendo sign open out wider and wider?','The sound grows, so the lines spread apart',['The music gets faster','The notes get higher'],'The lines spread apart as the sound grows louder.'],
  ['Is allegro about loudness or speed?','speed',['loudness','pitch'],'Allegro means fast and lively, so it is a speed (tempo) word.'],
  ['Why is a rest still counted?','It lasts a number of beats, so everyone keeps time',['It is a loud note','It tells you to go faster'],'A rest is a silence with a length: you keep counting the beat while you wait.'],
  ['Why do musicians all over the world use Italian words?','Italian composers wrote them first and everyone learned them',['Italian is the only language with music','They are secret codes'],'Long ago Italy led the way in music, so its words became the shared language.']]})}

/* ---- m4fam ---- */
{const l=L0('K:a-mus:m4fam');const BOW='Which family do you bow or pluck?',REED='Which family do you blow across a hole or through a reed?',BUZZ='Which family do you play by buzzing your lips?',HIT='Which family do you hit or shake?';
bankFix('K:a-mus:m4fam',{cue0:'How do you make the sound: bow or pluck, blow, buzz your lips, or hit or shake?',
 lesson:[['The orchestra has four families: strings, woodwind, brass and percussion. The family depends on how the sound is made.',l[0].html],
  ['Strings: you bow or pluck the strings. Violin, viola, cello, double bass. The bigger the instrument, the longer its strings and the lower it sounds.',l[1].html],
  ['Woodwind: you blow across a hole or through a reed: flute, clarinet, oboe, bassoon. Brass: you buzz your lips into a mouthpiece: trumpet, French horn, tuba.',l[2].html],
  ['Percussion: you hit or shake it: timpani, xylophone, drums. The conductor stands at the front and leads with a baton.',l[3].html],
  'The method: ask how you make the sound. Bow or pluck: strings. Blow across a hole or through a reed: woodwind. Buzz your lips: brass. Hit or shake: percussion.',
  ['Here is one worked out: a harp. You pluck its strings, so the harp is in the string family.',E('harp: pluck ➜ strings',36)]],
 clue:{'Which family is the violin in?':['How do you play a violin? You draw a bow across it, or pluck it with a finger.',BOW],
  'Which family is the trumpet in?':['How do you play a trumpet? You press your lips to the mouthpiece and buzz them.',BUZZ],
  'Which family is the flute in?':['How do you play a flute? You blow across a hole, like blowing over the top of a bottle. Most flutes are metal, but the family goes by how the sound is made.',REED],
  'Which family are the timpani in?':['How do you play the timpani? You hit the big drums with soft sticks.',HIT],
  'Which family is the cello in?':['How do you play a cello? You sit with it between your knees and draw a bow across it.',BOW],
  'Which family is the clarinet in?':['How do you play a clarinet? You blow through a mouthpiece with a reed that shakes.',REED],
  'Which family is the French horn in?':['How do you play a French horn? You buzz your lips into a small mouthpiece.',BUZZ],
  'Which family is the xylophone in?':['How do you play a xylophone? You hit its wooden bars with beaters.',HIT],
  'Which family is the oboe in?':['How do you play an oboe? You blow through a double reed: two thin pieces of cane that shake against each other.',REED],
  'Which family is the tuba in?':['How do you play a tuba? You buzz your lips into a big cup-shaped mouthpiece.',BUZZ],
  'Which is the biggest, lowest instrument of the string family?':['In the string family, the bigger the instrument, the longer its strings and the lower it sounds.','Which of these is the biggest? It is so tall that the player stands up or sits on a high stool.'],
  'Who leads the orchestra by waving a baton?':['The person with the baton does not play an instrument. They stand at the front, facing the players.','Who shows the players when to start, how fast and how loud?'],
  'Which family is the bassoon in?':['How do you play a bassoon? You blow through a double reed. It is long and low, like a big brass instrument, but you do not buzz your lips.',REED]},
 because:{'Which family is the French horn in?':'You buzz your lips into the mouthpiece of a French horn, so it is in the brass family.',
  'Which family are the timpani in?':'Timpani are big kettle drums that you hit with sticks. Instruments you hit or shake are percussion.',
  'Which is the biggest, lowest instrument of the string family?':'The double bass is the biggest of the violin, viola, cello and double bass. It has the longest, thickest strings, and longer strings make lower notes.'},
 drop:['Which family is the timpani in?'],
 why:[['Why is the flute in the woodwind family even though it is metal?','You play it by blowing across a hole, like early wooden flutes',['It sounds like wind','It is very light'],'Families go by how the sound is made.'],
  ['Why is the bassoon woodwind and not brass?','You blow through a reed; you do not buzz your lips',['It is very long','It plays low notes'],'A reed means woodwind; buzzing your lips means brass.'],
  ['Why does a double bass sound lower than a violin?','Its strings are longer and thicker',['It is played more quietly','It has fewer strings'],'Longer, thicker strings shake more slowly, and that makes a lower note.'],
  ['A player hits a triangle with a metal beater. Which family is it in?','Percussion, because you hit it',['Brass, because it is metal','Strings, because it rings'],'Families go by how you make the sound, not what the instrument is made of.']]})}

/* ---- m4time ---- */
{const l=L0('K:a-mus:m4time');
bankFix('K:a-mus:m4time',{tapPick:/fill|how many beats are in a bar/,say:s=>String(s).replace(/(\d)\/(\d)/g,'$1 $2').replace(/½/g,'a half'),cue0:'The top number is the beats in a bar. Make the notes add up to it.',
 lesson:[['A time signature has two numbers. The top number tells you how many beats are in each bar.',l[0].html,{say:'A time signature has two numbers. The top number tells you how many beats are in each bar.'}],
  ['The bottom number 4 means each beat is a crotchet.',l[1].html],
  ['Note lengths: semibreve 4 beats, minim 2, crotchet 1, quaver half a beat.',l[2].html],
  ['To fill a bar, the notes must add up to the top number. Here is one worked out: in 3/4, a minim and a crotchet make 2 + 1 = 3. That fills the bar.',E('3/4: 2 + 1 = 3'),{say:'To fill a bar, the notes must add up to the top number. In three four time, a minim and a crotchet make 2 plus 1, which is 3. That fills the bar.'}],
  ['How many of one note fill a bar? Count up in that note\'s beats until you reach the top number. In 3/4, quavers go ½, 1, 1½, 2, 2½, 3. That is 6 quavers.',E('½ 1 1½ 2 2½ 3',36),{say:'How many of one note fill a bar? Count up in that note\'s beats until you reach the top number. In three four time, quavers go: a half, 1, one and a half, 2, two and a half, 3. That is 6 quavers.'}],
  ['4/4 is used so much that it is called common time. A waltz goes ONE-two-three, so it is in 3/4. A march goes LEFT-right, so it is often in 2/4.',l[4].html,{say:'Four four is used so much that it is called common time. A waltz goes ONE-two-three, so it is in three four. A march goes LEFT-right, so it is often in two four.'}]],
 clue:{'In 4/4 time, how many beats are in a bar?':['Look at the top number of the time signature.','The top number tells you how many beats are in each bar. What is the top number in 4/4?'],
  'In 3/4 time, how many beats are in a bar?':['Look at the top number of the time signature.','The top number tells you how many beats are in each bar. What is the top number in 3/4?'],
  'In 2/4 time, how many beats are in a bar?':['Look at the top number of the time signature.','The top number tells you how many beats are in each bar. What is the top number in 2/4?'],
  'Which time signature is a waltz usually in?':['A waltz is a dance: you step ONE-two-three, ONE-two-three.','How many beats are in each group? Find the time signature with that top number.'],
  'Which time signature is a march usually in?':['A march is for walking in step: LEFT-right, LEFT-right.','How many beats are in each group? Find the time signature with that top number.'],
  'What does the top number of a time signature tell you?':['Compare 3/4 and 4/4. Clap them: ONE-two-three, ONE-two-three, then ONE-two-three-four.','What changes when the top number changes?'],
  'What does 4 on the bottom of a time signature mean?':['The bottom number tells you which note counts as one beat.','A semibreve is 4 beats. Which note is a quarter of a semibreve?'],
  'In 4/4 time, how many minims fill a bar?':['A minim lasts two beats. The top number of 4/4 says how many beats fill the bar.','Count up in twos until you reach that number. How many minims did you use?'],
  'In 3/4 time, how many crotchets fill a bar?':['A crotchet lasts 1 beat. The top number of 3/4 says how many beats fill the bar.','Count up in ones until you reach that number. How many crotchets did you use?'],
  'In 4/4 time, how many quavers fill a bar?':['A quaver lasts half a beat, so two quavers make one beat.','The bar has the top number of beats. How many quavers is that, at two for every beat?'],
  'In 4/4 time, which single note fills a whole bar?':['The top number of 4/4 says how many beats fill the bar.','Which one note lasts that long on its own? Think back to the note lengths.'],
  'Which time signature is also called common time?':['Common time is the time signature used most of all, in lots of songs, hymns and marches.','It can also be written as a big C. Which time signature do you hear most often?'],
  'In 2/4 time, which single note fills a bar?':['The top number of 2/4 says how many beats fill the bar.','Which one note lasts that long on its own? Think back to the note lengths.']},
 because:{'What does 4 on the bottom of a time signature mean?':'The bottom number tells you which note gets one beat. A 4 means a quarter of a semibreve, which is a crotchet.'},
 why:[['Why do two minims fill a 4/4 bar?','2 + 2 = 4 beats',['Minims are long','Both notes are hollow'],'Each minim lasts 2 beats, and a 4/4 bar holds 4 beats.'],
  ['In 3/4, does one semibreve fit in a bar?','No: it lasts 4 beats, but the bar holds only 3',['Yes, any note fits','Yes, it lasts 3 beats'],'A semibreve is 4 beats, one more than a 3/4 bar holds.'],
  ['Why is a waltz in 3/4?','Its dance steps go in threes: ONE-two-three',['It is played by three people','It lasts three minutes'],'The top number matches the steps: three beats in every bar.'],
  ['Which number tells you how many beats are in a bar?','The top number',['The bottom number','Both numbers added together'],'The top number counts the beats; the bottom number says which note is one beat.']]})}

/* ---- m5comp ---- */
{const l=L0('K:a-mus:m5comp');
bankFix('K:a-mus:m5comp',{cue0:'Find the clue in the question and link it to its composer.',
 lesson:[['Every great piece has a composer: the person who writes the music. Learn each composer with one famous piece and a clue.',l[0].html],
  ['About 300 years ago, in Baroque times: Vivaldi wrote The Four Seasons. Bach wrote the Brandenburg Concertos. Handel wrote Messiah, with its Hallelujah chorus.',lab([['🍂','Vivaldi'],['🎶','Bach'],['🙌','Handel']])],
  ['Mozart wrote music from the age of five, and later the opera The Magic Flute. Beethoven kept composing after he went deaf.',lab([['🪈','Mozart'],['👂','Beethoven']])],
  ['Tchaikovsky wrote the ballets The Nutcracker and Swan Lake. Chopin wrote dreamy piano nocturnes. Saint-Saëns wrote The Carnival of the Animals. Prokofiev wrote Peter and the Wolf.',l[2].html],
  ['English composers: Holst wrote The Planets. Elgar wrote the music of Land of Hope and Glory. Britten wrote The Young Person\'s Guide to the Orchestra.',l[3].html],
  'To answer, find the clue in the question (seasons, ballet, planets, wolf) and link it to its composer.',
  'Here is one worked out: who wrote the ballet The Sleeping Beauty? The clue is ballet, and we linked ballet with Tchaikovsky. So the answer is Tchaikovsky.'],
 clue:{'Which composer wrote The Four Seasons?':['The Four Seasons is four violin concertos, one for spring, summer, autumn and winter, written about 300 years ago in Italy.','Which composer did we link with the seasons 🍂?'],
  'Which composer kept writing music after he went deaf?':['This composer slowly lost his hearing, but he could still hear the music in his head. He wrote his famous Ninth Symphony when he was deaf.','Which composer did we link with the ear 👂?'],
  'Which composer, who wrote music from the age of five, later composed The Magic Flute?':['The Magic Flute is an opera. Its composer was a child genius who wrote his first pieces at five.','Which composer did we link with the flute 🪈?'],
  'Which composer wrote The Planets suite?':['The Planets has a piece for each of seven planets, like Mars and Jupiter. Its composer was English.','Which English composer did we link with the planets 🪐?'],
  'Which composer wrote The Nutcracker ballet?':['The Nutcracker is a Christmas ballet with the Dance of the Sugar Plum Fairy. The same composer wrote the ballet Swan Lake.','Which composer did we link with ballet 🩰?'],
  'Which composer wrote the Hallelujah chorus in Messiah?':['Messiah was written in London in 1741. Its Hallelujah chorus is sung all over the world.','Which Baroque composer did we link with Messiah 🙌?'],
  'Which English composer wrote Land of Hope and Glory?':['Land of Hope and Glory is sung to a tune from a march called Pomp and Circumstance.','Which English composer did we link with Land of Hope and Glory 🇬🇧?'],
  'Which composer wrote Peter and the Wolf?':['In Peter and the Wolf each character has its own instrument: the bird is a flute and the wolf is three French horns.','Which composer did we link with the wolf 🐺?'],
  'Which composer wrote the Brandenburg Concertos?':['The six Brandenburg Concertos were written about 300 years ago for a German nobleman.','Which German Baroque composer did we link with them 🎶?'],
  'Which Polish composer wrote many piano pieces called nocturnes?':['Nocturnes are dreamy night pieces for the piano. Their composer was born in Poland.','Which composer did we link with the moon 🌙?'],
  'Which composer wrote The Carnival of the Animals?':['The Carnival of the Animals has music for lions, swans, elephants and more. Its composer was French.','Which composer did we link with the lion 🦁?'],
  'Which English composer wrote The Young Person\'s Guide to the Orchestra?':['The Young Person\'s Guide to the Orchestra shows off each family of instruments in turn. It was written in 1945.','Which English composer did we link with the orchestra 🎻?'],
  'Which composer wrote Swan Lake?':['Swan Lake is a ballet. The same composer wrote The Nutcracker.','Which composer did we link with ballet 🩰?']},
 because:{'Which composer, who wrote music from the age of five, later composed The Magic Flute?':'Mozart wrote music from the age of five, and he composed the opera The Magic Flute in 1791, near the end of his life.',
  'Which English composer wrote Land of Hope and Glory?':'Edward Elgar wrote the tune, his Pomp and Circumstance March No. 1. The words were added later by A. C. Benson.',
  'Which composer wrote Peter and the Wolf?':'Sergei Prokofiev, a Russian composer, gave each character an instrument, like the flute for the bird.'},
 drop:['Which child prodigy composed The Magic Flute?'],
 why:[['Why did Prokofiev give each character in Peter and the Wolf its own instrument?','So children can hear and learn the instruments',['To save money','Because he only had four players'],'Each character, like the bird on flute, teaches an instrument\'s sound.'],
  ['How could Beethoven keep composing after he went deaf?','He could hear the music in his head and write it down',['He only wrote very loud music','Someone else wrote it for him'],'Composers can imagine sounds, so Beethoven wrote down what he heard in his mind.'],
  ['Why is Holst\'s piece called The Planets?','Each part is a musical picture of a different planet',['He discovered a planet','It was first played in space'],'Mars, Venus, Jupiter and the others each get their own piece of music.'],
  ['What does a composer do?','Writes the music',['Only plays the drums','Builds the instruments'],'A composer makes up the music and writes it down for others to play.']]})}

/* ---- m5era ---- */
{const l=L0('K:a-mus:m5era');
bankFix('K:a-mus:m5era',{cue0:'Remember the order and the dates of the periods.',
 lesson:[['Music history has periods, in this order: Medieval, Renaissance, Baroque, Classical, Romantic, then modern styles like jazz and pop.',arrow([['⛪','Medieval'],['🎶','Renaissance'],['🎼','Baroque'],['🎻','Classical'],['🌹','Romantic'],['🎷','Modern']])],
  ['Medieval monks sang plainsong: one simple tune, sung in Latin with no instruments. The Renaissance came next, from about 1400 to 1600.',E('⛪ 🎶',44)],
  ['Baroque, about 1600 to 1750: Bach, Vivaldi and Handel. Keyboard players used the harpsichord, which plucks its strings.',lab([['🎹','harpsichord'],['🎼','Bach, Vivaldi, Handel']])],
  ['Classical, about 1750 to 1820: Mozart and Haydn, with clear, balanced tunes. Romantic, about 1820 to 1900: Tchaikovsky and Chopin, full of big feelings.',lab([['🎻','Mozart, Haydn'],['🌹','Tchaikovsky, Chopin']])],
  ['Modern times: jazz began in New Orleans in the early 1900s. In the 1960s the Beatles, a band from Liverpool, sang songs like Yellow Submarine.',lab([['🎷','jazz'],['🎸','the Beatles']])],
  ['Kinds of music: an opera is a play where the words are sung. A symphony is a long piece for full orchestra. A concerto is for a soloist and orchestra. A choir is a group of singers.',l[3].html],
  'To place a composer, remember when they lived, then find the period that covers those dates.',
  'Here is one worked out: Henry Purcell wrote his music in the 1680s. 1680 is between 1600 and 1750, so Purcell was a Baroque composer.'],
 clue:{'Which came first: Baroque, Classical or Romantic?':['Put them on a timeline: Baroque begins about 1600, Classical about 1750, Romantic about 1820.','Which one has the earliest date?'],
  'Bach, Vivaldi and Handel were...':['Bach, Vivaldi and Handel were all writing music in the early 1700s, about 300 years ago.','Which period covers about 1600 to 1750?'],
  'Mozart and Haydn were...':['Mozart and Haydn wrote their music in the late 1700s.','Which period covers about 1750 to 1820?'],
  'Tchaikovsky and Chopin were...':['Tchaikovsky and Chopin wrote their music in the 1800s.','Which period covers about 1820 to 1900?'],
  'Which keyboard instrument was common in Baroque times before the piano?':['Baroque times were about 300 to 400 years ago. Before the piano became common, keyboard players used an instrument that plucks its strings.','Which choice is an old keyboard instrument? The others are electric, or blown.'],
  'Which music style started in New Orleans in the early 1900s?':['This style mixed blues and ragtime, and players made up the tune as they went along.','Which choice is a style from the 1900s, not old church singing or a sung play?'],
  'What is an opera?':['An opera has a story, a stage, costumes and characters.','How do the characters in an opera say their words?'],
  'What is a symphony?':['A symphony is played by the whole orchestra, usually in four parts called movements.','Is it short or long? One player, or many?'],
  'What is a concerto?':['In a concerto, one star player stands at the front with the orchestra behind.','What is a star player called, and who plays with them?'],
  'What is a choir?':['A choir sings at church, at school and in concerts.','Is a choir made of players, or of people who sing?'],
  'Which group made Yellow Submarine and came from Liverpool?':['This band of four came from Liverpool and was famous all over the world in the 1960s.','Which band did we link with Liverpool 🎸?'],
  'Medieval monks sang a simple chant called...':['Medieval monks sang in church, in Latin, with no instruments: one simple tune.','Which choice is old church singing, not a modern style or a sung play?'],
  'Roughly when was the Classical period in music?':['The Classical period came straight after Baroque, and Baroque ended about 1750.','Which choice starts where Baroque ends?']},
 because:{'Bach, Vivaldi and Handel were...':'Bach, Vivaldi and Handel wrote in the Baroque period, about 1600 to 1750.',
  'Tchaikovsky and Chopin were...':'Tchaikovsky and Chopin wrote in the 1800s, the Romantic period (about 1820 to 1900), full of big feelings.',
  'Which keyboard instrument was common in Baroque times before the piano?':'The harpsichord plucks its strings. The piano was invented around 1700, but it only became common later.'},
 why:[['Why did Baroque musicians play the harpsichord, not the piano?','The piano had not yet become common',['Pianos were too loud','The harpsichord is electric'],'The piano was invented around 1700 and spread later.'],
  ['Why do we group music into periods like Baroque and Romantic?','Music from the same time shares a style',['Each period had only one composer','The periods are named after kings'],'Composers living at the same time often wrote in a similar way, so we group them.'],
  ['Mozart was born in 1756. Which period did he write in?','Classical',['Baroque','Romantic'],'He wrote after 1750, in the Classical period (about 1750 to 1820).'],
  ['Which period came straight after Medieval?','Renaissance',['Baroque','Romantic'],'The order is Medieval, Renaissance, Baroque, Classical, Romantic.']]})}
})();
