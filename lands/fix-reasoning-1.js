/* audit 7 Dec 2026: fixes for the units in packet reasoning-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Puzzle Castle, Pebble (Reception), Bronze (Year 1) and Silver (Year 2): next, odd one out, goes with, secret codes, puzzle grids.
   Every lesson works a hand-made example that the question bank cannot produce, then she taps a fresh question herself.
   Walk-throughs work on THIS question, stop one step short before the reveal, and name the likely slip. Speech never reads emoji. */
(function(){const T=TEACH,V=T.v,A=T.A,strip=T.strip;
const PZ=LK.LANDS.puz,NM=PZ.NM||{};const nm=e=>NM[e]||'picture';
const EMO=/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}]/gu;
/* speech: maths symbols as words, no emoji */
const SP=s=>strip(s).replace(EMO,'').replace(/ \+ /g,' add ').replace(/ − /g,' take away ').replace(/ = /g,' makes ').replace(/→/g,'').replace(/\s+([,.!?:])/g,'$1').replace(/\s+/g,' ').trim();
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;const lc=s=>s?s[0].toLowerCase()+s.slice(1):s;
const D=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d};
const big=(h,fs=60)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const box=h=>`<span class="ts" style="display:inline-block;border:3px solid #ffe48a;border-radius:14px;padding:2px 8px;margin:3px">${h}</span>`;
const sg=x=>(x>=0?'+':'−')+Math.abs(x);
const gen=key=>{const g=T.genFor(key);for(let i=0;i<20;i++){let e=null;try{e=g&&g()}catch(x){}if(e&&!e.__why)return e}return null};
/* her own turn at the end of a lesson: a fresh question from the bank, with no steps worked on it */
const tapEx=(key,ex,ask)=>{if(!ex||ex.__why||!Array.isArray(ex.opts)||!(ex.ans>=0))ex=gen(key);if(!ex)return null;const q=typeof ask==='function'?ask(ex):ask;
 return{text:q,say:SP(q),html:ex.html?ex.html:`<div class="tv-big" style="font-size:34px">${ex.say}</div>`,tap:{opts:ex.opts.slice(),ans:ex.ans,no:'Not that one. Use the steps again.'}}};
const lesson=(key,beats,ask)=>ex=>{const t=tapEx(key,ex,ask);return t?[...beats(),t]:beats()};

/* ================= next: picture patterns ================= */
const seqOf=Q=>[...D(Q.html).querySelectorAll('.pz-seq > span:not(.q)')].map(s=>s.textContent.trim());
const period=s=>{for(let p=1;p<s.length;p++)if(s.every((x,i)=>x===s[i%p]))return p;return s.length};
const patWalk=Q=>{const s=seqOf(Q),p=period(s),u=s.slice(0,p),a=A(Q),k=s.length%p,done=!k;
 const groups=Array.from({length:Math.ceil(s.length/p)},(_,j)=>box(s.slice(j*p,j*p+p).join(' '))).join('');
 return[b('Say it out loud, and touch each one as you go.',big(s.join(' '),52),{say:`Say it out loud, and touch each one as you go: ${s.map(nm).join(', ')}.`}),
  b(`Find the group that repeats: ${u.join(' ')}. Put a box round each group.`,big(groups,44),{say:`Find the group that repeats: ${u.map(nm).join(', ')}. Put a box round each group.`}),
  b(done?'The last box is full, so a new group starts. What is at the start of every group? Careful: where the last group stops tells you what comes next.'
   :`The last box is not full yet. It has ${k===1?'only 1 picture':k+' pictures'} so far. Look at a full box: what comes next in it? Careful: where the last group stops tells you what comes next.`),
  rv(`The group is ${u.join(' ')}. ${done?'The last group was finished, so we start again':'The last group was not finished'}: next comes ${a}.`,big(s.join(' ')+' <b>'+a+'</b>',48),
   {say:`The group is ${u.map(nm).join(', ')}. ${done?'The last group was finished, so we start again':'The last group was not finished'}. Next comes the ${nm(a)}.`})]};
const patCue='Say it out loud. Find the group that repeats, then look at where the last group stops.';

/* ---------- p-next (Reception) ---------- */
const KPN='K:puz:p-next';
T.fix(KPN,{
 lesson:lesson(KPN,()=>[
  b('A pattern goes round and round. The part that repeats is called a group.',big(box('🐸 🐶')+box('🐸 🐶')+box('🐸 🐶'),46),{say:'A pattern goes round and round. Frog, dog, frog, dog, frog, dog. The part that repeats is called a group: frog, dog.'}),
  b('Frog, dog, frog, dog… what comes next? Each box is full, so a new group starts. A group starts with frog, so next is frog!',big(box('🐸 🐶')+box('🐸 🐶')+box('<b>🐸</b>'),46),{say:'Frog, dog, frog, dog. What comes next? Each box is full, so a new group starts. A group starts with frog, so next is frog!'}),
  b('Frog, frog, dog, frog… The group is frog, frog, dog. The last box has only one frog. In a group, after the first frog comes another frog!',big(box('🐸 🐸 🐶')+box('🐸 <b>🐸</b>'),46),{say:'Frog, frog, dog, frog. The group is frog, frog, dog. The last box has only one frog. In a group, after the first frog comes another frog!'})],
  'Your turn! Say it out loud and find the groups. What comes next?'),
 walk:patWalk,cue:patCue,
 why:T.mcs([['How do you find what comes next in a pattern?','Find the group that repeats, then carry it on',['Pick your favourite picture','Copy the last picture again'],'A pattern repeats a group. Find the group, see where the last one stops, and keep it going.'],
  ['Cat, dog, cat, dog, cat… What comes next?','dog',['cat','fish'],'The group is cat, dog. The last group has only cat so far, so dog comes next.'],
  ['Red, red, blue, red, red, blue… What comes next?','red',['blue','green'],'The group is red, red, blue. The last group is finished, so a new group starts with red.']])});

/* ================= next: number patterns (b-next, s-next) ================= */
const numsOf=Q=>[...D(Q.html).querySelectorAll('.pz-seq > span:not(.q)')].map(s=>+s.textContent);
const numWalk=Q=>{const s=numsOf(Q),a=+A(Q),L=s[s.length-1],d=s[1]-s[0],ad=Math.abs(d),up=d>0;
 const row=s.map((x,i)=>(i?`<span class="tv-chip" style="background:none;color:#ffe48a">${sg(d)}</span>`:'')+`<span class="tv-chip">${x}</span>`).join('');
 const slip=!up?'Careful: the numbers are getting smaller, so take away.':ad===10?'Careful: a jump of 10 changes the tens digit and keeps the ones digit the same.':ad===1?'Careful: just say the next counting number.':`Careful: the jump is ${ad}, not 1.`;
 return[b(`Find the jump. From ${s[0]} to ${s[1]} is ${ad} ${up?'more':'less'}. Check the other jumps too.`,`<div class="tv-row">${row}</div>`),
  b(`It goes ${up?'up':'down'} by ${ad} every time. Now do one more jump from ${L}. ${slip}`,V.chips([...s.map(String),'?'])),
  rv(`${L} ${up?'+':'−'} ${ad} = ${a}. So next is ${a}.`,V.big(`${s.join(', ')}, <b>${a}</b>`))]};
const growWalk=Q=>{const c=[...D(Q.html).querySelectorAll('.pz-seq.grow > span:not(.q)')].map(s=>s.querySelectorAll('i').length),g=c[1]-c[0],L=c[c.length-1],n=L+g;
 return[b(`Count the pictures in each group: ${c.join(', ')}.`,V.chips(c.map(String))),
  b('How many more does each group have than the one before? Add that many to the last group. Careful: find how many will be in the next group, not just how many more.'),
  rv(`Each group has ${g} more. ${L} + ${g} = ${n}, so the next group has ${n}: ${Q.opts[Q.ans]}`,V.chips([...c.map(String),`<b>${n}</b>`]),{say:`Each group has ${g} more. ${L} add ${g} makes ${n}. So the next group has ${n}.`})]};
const nextWalk=Q=>/pz-seq grow/.test(Q.html)?growWalk(Q):/pz-seq num/.test(Q.html)?numWalk(Q):patWalk(Q);

/* ---------- b-next (Year 1) ---------- */
const KBN='K:puz:b-next';
T.fix(KBN,{
 lesson:lesson(KBN,()=>[
  b('Some patterns repeat a group, like a song. Number patterns grow by the same jump each time.'),
  b('Doughnut, doughnut, cupcake, doughnut, doughnut, cupcake, doughnut… The group is doughnut, doughnut, cupcake. Put a box round each group.',big(box('🍩 🍩 🧁')+box('🍩 🍩 🧁')+box('🍩'),40)),
  b('The last box has only one doughnut. In a group, after the first doughnut comes another doughnut. So next is a doughnut!',big(box('🍩 🍩 🧁')+box('🍩 🍩 🧁')+box('🍩 <b>🍩</b>'),40)),
  b('5, 10, 15, 20… Find the jump. From 5 to 10, count on: 6, 7, 8, 9, 10. That is 5 more. 10 to 15 and 15 to 20 are 5 more too.',V.nl(0,30,[[5,10],[10,15],[15,20]],{marks:[5]})),
  b('It goes up by 5 every time. So after 20 comes 20 + 5 = 25.',V.nl(0,30,[[5,10],[10,15],[15,20],[20,25]],{marks:[5]}))],
  ex=>/pz-seq num/.test(ex.html||'')?'Your turn! Find the jump. What number comes next?':'Your turn! Say it out loud and find the group. What comes next?'),
 walk:nextWalk,
 cue:Q=>/pz-seq num/.test(Q&&Q.html||'')?'Find the jump from one number to the next. Then do the same jump once more.':patCue,
 why:T.mcs([['How do you find what comes next in a pattern?','Find the rule (the group that repeats, or the jump), then carry on',['Pick your favourite picture','Always add 1 to the last number'],'Picture patterns repeat a group. Number patterns add the same jump each time. Find the rule and use it once more.'],
  ['In 30, 40, 50, 60, what is the jump each time?','10 more',['1 more','20 more'],'From 30 to 40 is 10 more, and so is 40 to 50 and 50 to 60. The jump is 10 more each time.'],
  ['Star, moon, moon, star, moon, moon, star… What comes next?','moon',['star','sun'],'The group is star, moon, moon. The last group has only star so far, so moon comes next.']])});

/* ---------- s-next (Year 2) ---------- */
const KSN='K:puz:s-next';
const apples=n=>`<span style="display:inline-grid;grid-template-columns:repeat(${n<=3?n:3},auto);font-size:26px;line-height:1.1;background:#2a2f86;border-radius:14px;padding:4px 8px;margin:4px">${'<i style="font-style:normal">🍎</i>'.repeat(n)}</span>`;
T.fix(KSN,{
 lesson:lesson(KSN,()=>[
  b('A number pattern goes up or down by the same jump each time. Find the jump, then do it once more.'),
  b('30, 33, 36, 39… From 30 to 33, count on: 31, 32, 33. That is 3 more. Check: 33 to 36 and 36 to 39 are 3 more too.',V.chips(['30','+3','33','+3','36','+3','39'])),
  b('So the rule is: add 3. Next is 39 + 3 = 42.',V.big('30, 33, 36, 39, <b>42</b>')),
  b('Some patterns go down. 95, 85, 75, 65… Each number is 10 less: the tens digit goes down by 1 and the ones digit stays 5. Next is 65 − 10 = 55.',V.chips(['95','−10','85','−10','75','−10','65','−10','<b>55</b>'])),
  b('Some patterns grow in groups. Count each group: 2, 3, 4, 5. Each group has 1 more than the one before, so the next group has 5 + 1 = 6.',`<div class="tv-row">${[2,3,4,5].map(apples).join('')}${apples(6)}</div>`)],
  ex=>/pz-seq grow/.test(ex.html||'')?'Your turn! Count each group. How many will be in the next group?':'Your turn! Find the jump. What number comes next?'),
 walk:nextWalk,
 cue:Q=>/pz-seq grow/.test(Q&&Q.html||'')?'Count each group. How many more is each group than the one before?':'Find the jump: is it going up or down, and by how much? Then do it once more.',
 why:T.mcs([['How do you find the next number in 31, 28, 25, 22?','Find the jump, then do it once more',['Add 1 to the last number','Pick the biggest number'],'The numbers go down by 3 each time, so take away 3 once more: 22 − 3 = 19.'],
  ['In 37, 32, 27, 22, what is the jump each time?','take away 5',['add 5','take away 10'],'Each number is 5 less than the one before, so the jump is take away 5.'],
  ['In 14, 24, 34, 44, which digit changes?','the tens digit',['the ones digit','both digits'],'Each jump adds 1 ten, so the tens digit goes up by 1 and the ones digit stays 4.']])});

/* ================= odd one out ================= */
/* ---------- p-odd (Reception): a different colour ---------- */
const KPO='K:puz:p-odd';
const colsOf=Q=>{const m=/all (\w+)\. The .* is (\w+), so/.exec(Q.why||'');return m?[m[1],m[2]]:['the same colour','a different colour']};
T.fix(KPO,{
 lesson:lesson(KPO,()=>[
  b('Three things are the same colour. One is a different colour. Let\'s find it!'),
  b('Say the colour of each one: turtle, green. Lettuce, green. Tomato, red. Cactus, green.',V.chips(['🐢 green','🥬 green','🍅 red','🌵 green'])),
  b('Green, green, red, green. We said red only once, so the tomato is the different one!',big('🍅',90))],
  'Your turn! Say each colour. Which one is a different colour?'),
 walk:Q=>{const a=A(Q),[c1,c2]=colsOf(Q);
  return[b('Say the colour of each one out loud.',V.chips(Q.opts),{say:'Say the colour of each one out loud: '+Q.opts.map(nm).join(', ')+'.'}),
   b('Three of them are the same colour. Which colour do you say only once? Careful: look at the main colour, not the small bits.'),
   rv(`The others are all ${c1}. ${a} is ${c2}, so ${a} is the different one.`,V.chips(Q.opts.map(x=>`${x} ${x===a?c2:c1}`)),{say:`The others are all ${c1}. The ${nm(a)} is ${c2}, so it is the different one.`})]},
 cue:'Say the colour of each one. Which colour do you say only once?',
 why:T.mcs([['How do you find the one that is a different colour?','Say the colour of each one, and find the colour you say only once',['Pick the biggest one','Pick the one at the end'],'Saying each colour out loud lets you hear which colour comes only once.'],
  ['A strawberry, a cherry, a fire engine and a lemon. Which one is a different colour?','lemon',['cherry','fire engine'],'A strawberry, a cherry and a fire engine are red. A lemon is yellow, so it is the different one.']])});

/* ---------- picture odd one out (b-odd, s-odd) ---------- */
const picOddWalk=Q=>{const a=A(Q),w=strip(Q.why||'');
 return[b('Name each picture out loud.',V.chips(Q.opts),{say:'Name each picture out loud: '+Q.opts.map(nm).join(', ')+'.'}),
  b('Three of them belong to the same group. What is the group? Which one is not in it? Careful: the group must fit three of them, not just two.'),
  rv(`${w.replace(/, so it is the odd one out\.$/,'.')} So the odd one out is ${a}.`,big(a,80),{say:w})]};
const numOddWalk=Q=>{const a=A(Q),w=strip(Q.why||'');
 return[b('Look at the last digit of each number.',V.chips(Q.opts)),
  b('Is each one odd or even? Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9. Careful: the one that does not belong might be odd or even.'),
  rv(w,V.chips(Q.opts.map(x=>`${x}: ${x%2?'odd':'even'}`)))]};
const oddWalk=Q=>/number/.test(Q.say||'')?numOddWalk(Q):picOddWalk(Q);
const oddQ=['How do you find the odd one out?','Find what three of them share, then spot the one that does not',['Pick the biggest one','Pick the one on the end'],'Three things share something. The odd one out is the one that does not.'];

const KBO='K:puz:b-odd';
T.fix(KBO,{
 lesson:lesson(KBO,()=>[
  b('Odd one out: three things belong to the same group. One does not. Find the one that does not belong.'),
  b('Name each picture: cake, biscuit, cupcake, car.',V.chips(['🍰','🍪','🧁','🚗'])),
  b('Cake, biscuit and cupcake are all things you can eat. A car is not food, so the car is the odd one out!',big('🚗',80))],
  'Your turn! Name each picture. Which one is the odd one out?'),
 walk:oddWalk,cue:'Name each one. Which group do three of them belong to? Find the one that does not fit.',
 why:T.mcs([oddQ,['A cow, a pig, a sheep and a bike. Which one is the odd one out?','the bike',['the cow','the sheep'],'A cow, a pig and a sheep are all farm animals. A bike is not an animal, so it is the odd one out.']])});

const KSO='K:puz:s-odd';
T.fix(KSO,{
 lesson:lesson(KSO,()=>[
  b('Odd one out: three things are alike in some way. One is different. Say what the three have in common.'),
  b('Dog, cat, hamster, fox. Dog, cat and hamster are pets. A fox is a wild animal, so the fox is the odd one out.',V.chips(['🐶','🐱','🐹','🦊'])),
  b('With numbers, look at the last digit. Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.',V.chips(['0','2','4','6','8'])+V.chips(['1','3','5','7','9'])),
  b('14, 36, 52, 27: 14, 36 and 52 end in 4, 6 and 2, so they are even. 27 ends in 7, so it is odd. 27 does not belong.',V.chips(['14: even','36: even','52: even','27: odd'])),
  b('Careful: "odd one out" just means the one that is different. It can be an even number!')],
  'Your turn! Which one does not belong?'),
 walk:oddWalk,
 cue:Q=>/number/.test(Q&&Q.say||'')?'Look at the last digit of each number. Is it odd or even?':'Name each one. Which group do three of them belong to?',
 why:T.mcs([oddQ,['12, 18, 24, 31. Which number does not belong?','31',['12','24'],'12, 18 and 24 end in 2, 8 and 4, so they are even. 31 ends in 1, so it is odd and does not belong.'],
  ['Does the odd one out have to be an odd number?','No: it is just the one that is different',['Yes, always','Only if it is the biggest'],'"Odd one out" means the one that does not match. If three numbers are odd, the one that does not belong is even.'],
  ['An apple, a pear, a banana and a carrot. Which one is the odd one out?','the carrot',['the pear','the banana'],'An apple, a pear and a banana are fruit. A carrot is a vegetable, so it is the odd one out.']])});

/* ================= goes with ================= */
/* ---------- p-goes (Reception): the same colour ---------- */
const KPG='K:puz:p-goes';
T.fix(KPG,{
 lesson:lesson(KPG,()=>[
  b('First say its colour. Then find another thing that is that colour.'),
  b('This is a tomato. Say its colour: red!',big('🍅',90)),
  b('Now say the colour of each choice: cactus, green. Balloon, red. Daisy, yellow. The balloon is red too, so it goes with the tomato!',V.chips(['🌵 green','🎈 red','🌼 yellow']))],
  'Your turn! Which one is the same colour as this?'),
 walk:Q=>{const t=seqOf(Q)[0]||'',a=A(Q),c=(/is (\w+), and/.exec(Q.why||'')||[])[1]||'the same colour';
  return[b('What colour is this one? Say it out loud.',big(t,90)),
   b('Now say the colour of each choice. Which one is that colour too? Careful: pick it for its colour, not because it is the same kind of thing.',V.chips(Q.opts),{say:'Now say the colour of each choice: '+Q.opts.map(nm).join(', ')+'. Which one is that colour too? Careful: pick it for its colour, not because it is the same kind of thing.'}),
   rv(`${t} is ${c}. ${a} is ${c} too, so they go together.`,big(`${t} ${a}`,80),{say:`The ${nm(t)} is ${c}. The ${nm(a)} is ${c} too, so they go together.`})]},
 cue:'Say its colour. Then find a choice that is the same colour.',
 why:T.mcs([['How do you find the one that is the same colour?','Say its colour, then look for that colour',['Pick the biggest one','Pick the first one'],'Saying the colour first tells you exactly what to look for.'],
  ['A fire engine is red. Which one is red too?','a strawberry',['a banana','a frog'],'A strawberry is red, like a fire engine. A banana is yellow and a frog is green.']])});

/* ---------- link analogies (b-goes, s-goes) ---------- */
const goesWalk=Q=>{const z=Q.pz,a=A(Q);
 if(!z)return[b('Look at the first pair. Say how they go together.'),b('Use the same link with the last picture.'),rv(`${strip(Q.why||'')} So the answer is ${a}.`,big(a,80))];
 const p=z.p,q=z.q;
 if(z.k==='opp')return[
  b(`Look at the first pair: ${p[0]} and ${p[1]}. ${p[4]}, and ${p[5]}. ${cap(p[2])} and ${p[3]} are opposites.`,big(`${p[0]} → ${p[1]}`),{say:`Look at the first pair. ${p[4]}, and ${p[5]}. ${cap(p[2])} and ${p[3]} are opposites.`}),
  b(`Now look at ${q[0]}. What word goes with it? Find the picture that shows the opposite of that word. Careful: an opposite is the other end, like big and small, not just something different.`,big(`${q[0]} → ?`),{say:`Now look at the ${nm(q[0])}. What word goes with it? Find the picture that shows the opposite of that word. Careful: an opposite is the other end, like big and small, not just something different.`}),
  rv(`${q[4]}, and ${q[5]}. ${cap(q[2])} and ${q[3]} are opposites, so the answer is ${a}.`,big(`${q[0]} → ${a}`),{say:`${q[4]}, and ${q[5]}. ${cap(q[2])} and ${q[3]} are opposites, so the answer is the ${nm(a)}.`})];
 return[
  b(`Look at the first pair: ${p[0]} and ${p[1]}. Say the link: ${lc(p[2])}`,big(`${p[0]} → ${p[1]}`),{say:`Look at the first pair. Say the link: ${lc(p[2])}`}),
  b(`Now use the same link with ${q[0]}. ${q[3]} Careful: it must be the same link, not just any picture that goes with it.`,big(`${q[0]} → ?`),{say:`Now use the same link with the ${nm(q[0])}. ${q[3]} Careful: it must be the same link, not just any picture that goes with it.`}),
  rv(`${q[2]} So the answer is ${a}.`,big(`${q[0]} → ${a}`),{say:`${q[2]} So the answer is the ${nm(a)}.`})]};
const goesCue=Q=>Q&&Q.pz&&Q.pz.k==='opp'?'Say what the first pair shows. Then find the opposite of the last one.':'Say the link for the first pair as a sentence. Then use the same sentence for the last one.';
const goesQ=['How do you find what goes with the last picture?','Say the link for the first pair, then use the same link',['Pick any picture you like','Pick the picture that looks most like it'],'The first pair shows you the link, like "a rabbit eats carrots". Use that same link with the last picture.'];

const KBG='K:puz:b-goes';
T.fix(KBG,{
 lesson:lesson(KBG,()=>[
  b('Some things go together. Find the link between the first pair, then use the same link again.'),
  b('Look at the first pair: cat and fish. Say the link: a cat eats fish.',big('🐱 → 🐟')),
  b('Now use the same link with the hen: what does a hen eat? Corn! So the hen goes with the corn.',big('🐔 → 🌽'))],
  'Your turn! Say the link for the first pair. What goes with the last one?'),
 walk:goesWalk,cue:goesCue,
 why:T.mcs([goesQ,['You wear a shoe on your foot. You wear a hat on your…?','head',['hand','knee'],'A shoe goes on your foot and a hat goes on your head. It is the same link: where you wear it.']])});

const KSG='K:puz:s-goes';
T.fix(KSG,{
 lesson:lesson(KSG,()=>[
  b('Find the link between the first pair, then use the same link again. Often the link is "opposites".'),
  b('Opposites are the two ends of something, like big and small. This speaker is loud. This one is quiet. Loud and quiet are opposites.',big('🔊 → 🔇')),
  b('This arrow points right. What is the opposite of right? Left! So it goes with the arrow pointing left.',big('➡️ → ⬅️')),
  b('Sometimes the link is something else, like "a cat eats fish". Use the same link: a hen eats corn.',big('🐱 → 🐟 &nbsp; 🐔 → 🌽',50))],
  'Your turn! Say the link. Which one goes with the last one?'),
 walk:goesWalk,cue:goesCue,
 why:T.mcs([goesQ,['What is the opposite of hot?','cold',['warm','fire'],'Hot and cold are opposites: they are the two ends. Warm is in between.'],
  ['A giant and an ant show opposites. Which opposites?','big and small',['up and down','happy and sad'],'A giant is big and an ant is small. Big and small are opposites.']])});

/* ================= b-code (Year 1): picture codes ================= */
const KBC='K:puz:b-code';
/* letter names spelt so a UK voice says each one clearly ("a" alone is often read "uh") */
const LN={a:'ay',b:'bee',c:'see',d:'dee',e:'ee',f:'ef',g:'jee',h:'aitch',i:'eye',j:'jay',k:'kay',l:'el',m:'em',n:'en',o:'oh',p:'pee',q:'cue',r:'ar',s:'ess',t:'tee',u:'you',v:'vee',w:'double you',x:'ex',y:'why',z:'zed'};
const lname=l=>LN[l]||l;
const keyHTML=pairs=>`<div class="pz-key">${pairs.map(([s,l])=>`<span>${s}<b>${l}</b></span>`).join('')}</div>`;
const lKey=[['🌸','p'],['⚡','i'],['🍀','n'],['🔷','t'],['🎀','a']];
T.fix(KBC,{
 lesson:lesson(KBC,()=>[
  b('A secret code! In the key, each picture has a letter under it.',keyHTML(lKey)),
  b('The secret word is 🌸 ⚡ 🍀. Find each picture in the key: 🌸 is p, ⚡ is i, 🍀 is n.',keyHTML(lKey)+`<div class="pz-seq" style="font-size:44px">${['🌸','⚡','🍀'].map(x=>`<span>${x}</span>`).join('')}</div>`,
   {say:`The secret word has three pictures. Find each one in the key: the flower is ${lname('p')}, the lightning is ${lname('i')}, the clover is ${lname('n')}.`}),
  b('Say the sounds and blend them: p, i, n… pin! So the picture is a pin.',big('📌',80),{say:'Say the sounds and blend them. Pin! So the picture is a pin.'})],
  'Your turn! Use the key. Which picture is the secret word?'),
 walk:Q=>{const d=D(Q.html),key={};d.querySelectorAll('.pz-key span').forEach(s=>{const l=s.querySelector('b');if(l)key[s.firstChild.textContent.trim()]=l.textContent.trim()});
  const sec=[...d.querySelectorAll('.pz-seq span')].map(s=>s.textContent.trim()),ls=sec.map(x=>key[x]||'?'),w=ls.join(''),a=A(Q);const kh=d.querySelector('.pz-key')?d.querySelector('.pz-key').outerHTML:'';
  return[b('Look at the key. Each picture has a letter under it.',kh),
   b(`Find the first picture, ${sec[0]}, in the key. Its letter is ${ls[0]}. Now find the letters for the other pictures, from left to right. Careful: use the key for every picture.`,kh+`<div class="pz-seq" style="font-size:44px">${sec.map(x=>`<span>${x}</span>`).join('')}</div>`,
    {say:`Find the first picture in the key. Its letter is ${lname(ls[0])}. Now find the letters for the other pictures, from left to right. Careful: use the key for every picture.`}),
   rv(`${ls.join(', ')}: blend the sounds and it says ${w}. So the picture is ${a}.`,V.steps(sec.map((x,i)=>`${x} = ${ls[i]}`))+big(a,80),{say:`The letters are ${ls.map(lname).join(', ')}. Say their sounds and blend them: ${w}! So the picture is the ${w}.`})]},
 cue:'Find each picture in the key and say its letter. Then blend the sounds to read the word.',
 why:T.mcs([['How do you crack a picture code?','Swap each picture for its letter from the key',['Guess any word','Count the pictures'],'The key tells you which letter each picture stands for. Swap them all, then read the word.'],
  ['In which order do you read the secret word?','From left to right',['From right to left','In any order'],'We read words from left to right, so swap the pictures from left to right too.'],
  ['In the key, a shell has the letter m under it. What does a shell stand for in the secret word?','m',['a shell','any letter'],'The key tells you what each picture stands for. A shell always stands for m.']])});

/* ================= b-grid (Year 1): puzzle grids ================= */
const KBGR='K:puz:b-grid';
const COLR={red:'#ff5f7e',blue:'#4dabf7'};
const shp=(k,c)=>{const s=34,f=COLR[c],st='stroke="#fff7e0" stroke-width="3" stroke-linejoin="round"';let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?s*.45:s*1.05;d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)}
 const p=k==='star'?`<path d="${d}Z" fill="${f}" ${st}/>`:`<circle r="${s}" fill="${f}" ${st}/>`;return `<svg width="80" height="80" viewBox="-48 -48 96 96">${p}</svg>`};
const cellS='width:92px;height:92px;border-radius:16px;background:#2a2f86;display:flex;align-items:center;justify-content:center';
const gridL=cells=>`<div style="display:grid;grid-template-columns:repeat(2,92px);gap:8px">${cells.map(c=>c?`<div style="${cellS}">${c}</div>`:`<div style="${cellS};border:3px dashed #ff5fa2;color:#ff5fa2;font:800 44px 'Baloo 2',sans-serif">?</div>`).join('')}</div>`;
const lGrid=[shp('star','red'),shp('circle','red'),shp('star','blue'),null];
T.fix(KBGR,{
 lesson:lesson(KBGR,()=>[
  b('A puzzle grid has a rule along each row and a rule down each column. A row goes across. A column goes down.',gridL(lGrid)),
  b('Look along the top row: a red star and a red circle. Both are red, so along a row the colour stays the same. The gap is in the bottom row, which is blue.',gridL(lGrid)),
  b('Look down the first column: a star, then a star. So down a column the shape stays the same. The gap is in the circle column.',gridL(lGrid)),
  b('Blue row, circle column: the gap needs a blue circle!',gridL([lGrid[0],lGrid[1],lGrid[2],shp('circle','blue')]))],
  'Your turn! Look along the row and down the column. Which picture goes in the gap?'),
 walk:Q=>{const z=Q.pz,ah=Q.opts&&Q.opts[Q.ans]||'';
  return[b('Look along a full row. What stays the same: the colour or the shape?',Q.html),
   b('Now look down a full column. What stays the same there?',Q.html),
   b(z?`The gap is in the ${z.mr?'bottom':'top'} row and the ${z.mc?'right':'left'} column. Use both clues. Careful: a picture with only the colour right, or only the shape right, is a trap.`:'Use both clues. Careful: a picture with only the colour right, or only the shape right, is a trap.'),
   rv(strip(Q.why||'')+(z?'':' So this one goes in the gap.'),`<div class="tv-row">${ah}</div>`)]},
 cue:'Look along the row with the gap, then down the column with the gap. What stays the same each way?',
 why:T.mcs([['In a puzzle grid, where do you look for clues?','Along the row and down the column with the gap',['Only at the corners','Only at the first picture'],'The row tells you one thing about the missing picture, and the column tells you the other.'],
  ['Along the row they are all red. Down the column they are all hearts. What goes in the gap?','a red heart',['a blue heart','a red circle'],'It must be red to fit the row, and a heart to fit the column: a red heart.']])});
})();
