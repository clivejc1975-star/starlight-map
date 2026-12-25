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
 return[b('Say it out loud. Touch each one as you go.',big(s.join(' '),52),{say:`Say it out loud. Touch each one: ${s.map(nm).join(', ')}.`}),
  b(`Find the group that repeats: ${u.join(' ')}. Put a box round each group.`,big(groups,44),{say:`Find the group that repeats: ${u.map(nm).join(', ')}. Put a box round each group.`}),
  b(done?'The last box is full. So we start again. What is first in a box?'
   :`The last box is not full yet. It has ${k===1?'only 1 picture':k+' pictures'}. Look at a full box. What is next?`),
  rv(`The group is ${u.join(' ')}. ${done?'The last group was finished, so we start again':'The last group was not finished'}: next comes ${a}.`,big(s.join(' ')+' <b>'+a+'</b>',48),
   {say:`The group is ${u.map(nm).join(', ')}. ${done?'The last box is full, so we start again':'The last box is not full'}. Next is the ${nm(a)}.`})]};
const patCue='Say it out loud. Which part comes again and again?';

/* ---------- p-next (Reception) ---------- */
const KPN='K:puz:p-next';
T.fix(KPN,{
 lesson:lesson(KPN,()=>[
  b('A pattern goes round and round. The part that repeats is called a group.',big(box('🐸 🐶')+box('🐸 🐶')+box('🐸 🐶'),46),{say:'A pattern goes round and round. Frog, dog, frog, dog. Frog, dog comes again and again.'}),
  b('Frog, dog, frog, dog… Each box is full. So we start again with frog!',big(box('🐸 🐶')+box('🐸 🐶')+box('<b>🐸</b>'),46),{say:'Frog, dog, frog, dog. Each box is full. So we start again with frog!'}),
  b('Frog, frog, dog, frog… The group is frog, frog, dog. The last box has just one frog. Next is a frog!',big(box('🐸 🐸 🐶')+box('🐸 <b>🐸</b>'),46),{say:'Frog, frog, dog, frog. The group is frog, frog, dog. The last box has just one frog. Next is a frog!'})],
  'Your turn! Say it out loud and find the groups. What comes next?'),
 walk:patWalk,cue:patCue,
 why:T.mcs([['Cat, dog, cat, dog, cat. What is next?','dog',['cat','frog'],'Cat, dog comes again and again. After cat comes dog.'],
  ['Cat, dog, cat, dog, cat… What comes next?','dog',['cat','fish'],'The group is cat, dog. The last box has just cat. So next is dog.'],
  ['Red, red, blue, red, red, blue… What comes next?','red',['blue','green'],'The group is red, red, blue. The last box is full. So we start again with red.']])});

/* ================= next: number patterns (b-next, s-next) ================= */
const numsOf=Q=>[...D(Q.html).querySelectorAll('.pz-seq > span:not(.q)')].map(s=>+s.textContent);
const numWalk=Q=>{const s=numsOf(Q),a=+A(Q),L=s[s.length-1],d=s[1]-s[0],ad=Math.abs(d),up=d>0;
 const row=s.map((x,i)=>(i?`<span class="tv-chip" style="background:none;color:#ffe48a">${sg(d)}</span>`:'')+`<span class="tv-chip">${x}</span>`).join('');
 const slip=!up?'Careful: the numbers are getting smaller, so take away.':ad===10?'Jump 10. The first digit changes. The last digit stays the same.':ad===1?'Careful: just say the next counting number.':`The jump is ${ad}, not 1.`;
 return[b(`Find the jump. From ${s[0]} to ${s[1]} is ${ad} ${up?'more':'less'}. Check the other jumps too.`,`<div class="tv-row">${row}</div>`),
  b(`It goes ${up?'up':'down'} by ${ad} each time. Do one more jump from ${L}. ${slip}`,V.chips([...s.map(String),'?'])),
  rv(`${L} ${up?'+':'−'} ${ad} = ${a}. So next is ${a}.`,V.big(`${s.join(', ')}, <b>${a}</b>`))]};
const growWalk=Q=>{const c=[...D(Q.html).querySelectorAll('.pz-seq.grow > span:not(.q)')].map(s=>s.querySelectorAll('i').length),g=c[1]-c[0],L=c[c.length-1],n=L+g;
 return[b(`Count the pictures in each group: ${c.join(', ')}.`,V.chips(c.map(String))),
  b('Count each group. How many more each time? Add that many to the last group.'),
  rv(`Each group has ${g} more. ${L} + ${g} = ${n}, so the next group has ${n}: ${Q.opts[Q.ans]}`,V.chips([...c.map(String),`<b>${n}</b>`]),{say:`Each group has ${g} more. ${L} add ${g} makes ${n}. So the next group has ${n}.`})]};
const nextWalk=Q=>/pz-seq grow/.test(Q.html)?growWalk(Q):/pz-seq num/.test(Q.html)?numWalk(Q):patWalk(Q);

/* ---------- b-next (Year 1) ---------- */
const KBN='K:puz:b-next';
T.fix(KBN,{
 lesson:lesson(KBN,()=>[
  b('Some patterns repeat a group, like a song. Number patterns grow by the same jump each time.'),
  b('Doughnut, doughnut, cupcake. It comes again and again. Put a box round each group.',big(box('🍩 🍩 🧁')+box('🍩 🍩 🧁')+box('🍩'),40)),
  b('The last box has just one doughnut. So next is a doughnut!',big(box('🍩 🍩 🧁')+box('🍩 🍩 🧁')+box('🍩 <b>🍩</b>'),40)),
  b('5, 10, 15, 20… Count on from 5 to 10. That is 5 more. Each jump is 5 more.',V.nl(0,30,[[5,10],[10,15],[15,20]],{marks:[5]})),
  b('It goes up by 5 every time. So after 20 comes 20 + 5 = 25.',V.nl(0,30,[[5,10],[10,15],[15,20],[20,25]],{marks:[5]}))],
  ex=>/pz-seq num/.test(ex.html||'')?'Your turn! Find the jump. What number comes next?':'Your turn! Say it out loud and find the group. What comes next?'),
 walk:nextWalk,
 cue:Q=>/pz-seq num/.test(Q&&Q.html||'')?'Find the jump from one number to the next. Then do the same jump once more.':patCue,
 why:T.mcs([['5, 10, 15. What is next?','20',['16','30'],'Each jump is 5 more. 15 and 5 more is 20.'],
  ['In 30, 40, 50, 60, what is the jump each time?','10 more',['1 more','20 more'],'30 to 40 is 10 more. 40 to 50 is 10 more. Each jump is 10 more.'],
  ['Star, moon, moon, star, moon, moon, star… What comes next?','moon',['star','sun'],'The group is star, moon, moon. The last box has just star. So next is moon.']])});

/* ---------- s-next (Year 2) ---------- */
const KSN='K:puz:s-next';
const apples=n=>`<span style="display:inline-grid;grid-template-columns:repeat(${n<=3?n:3},auto);font-size:26px;line-height:1.1;background:#2a2f86;border-radius:14px;padding:4px 8px;margin:4px">${'<i style="font-style:normal">🍎</i>'.repeat(n)}</span>`;
T.fix(KSN,{
 lesson:lesson(KSN,()=>[
  b('Numbers go up or down by the same jump. Find the jump. Do it again.'),
  b('30, 33, 36, 39… From 30 to 33 is 3 more. Each jump is 3 more.',V.chips(['30','+3','33','+3','36','+3','39'])),
  b('So the rule is: add 3. Next is 39 + 3 = 42.',V.big('30, 33, 36, 39, <b>42</b>')),
  b('Some go down. 95, 85, 75, 65… Each one is 10 less. Next is 65 − 10 = 55.',V.chips(['95','−10','85','−10','75','−10','65','−10','<b>55</b>'])),
  b('Count each group: 2, 3, 4, 5. Each group has 1 more. So next is 5 + 1 = 6.',`<div class="tv-row">${[2,3,4,5].map(apples).join('')}${apples(6)}</div>`)],
  ex=>/pz-seq grow/.test(ex.html||'')?'Your turn! Count each group. How many will be in the next group?':'Your turn! Find the jump. What number comes next?'),
 walk:nextWalk,
 cue:Q=>/pz-seq grow/.test(Q&&Q.html||'')?'Count each group. How many more is each group than the one before?':'Find the jump: is it going up or down, and by how much? Then do it once more.',
 why:T.mcs([['31, 28, 25, 22. What is next?','19',['23','12'],'Each jump is 3 less. 22 − 3 = 19.'],
  ['37, 32, 27, 22. What is the jump?','5 less',['5 more','10 less'],'37 to 32 is 5 less. 32 to 27 is 5 less too.'],
  ['14, 24, 34, 44. Which digit stays the same?','the 4 at the end',['the first one','both'],'Each jump is 10 more. So the last digit stays 4.']])});

/* ================= odd one out ================= */
/* ---------- p-odd (Reception): a different colour ---------- */
const KPO='K:puz:p-odd';
const colsOf=Q=>{const m=/all (\w+)\. The .* is (\w+)\. So/.exec(Q.why||'');return m?[m[1],m[2]]:['the same colour','a different colour']};
T.fix(KPO,{
 lesson:lesson(KPO,()=>[
  b('Three things are the same colour. One is a different colour. Let\'s find it!'),
  b('Say the colour of each one: turtle, green. Lettuce, green. Tomato, red. Cactus, green.',V.chips(['🐢 green','🥬 green','🍅 red','🌵 green'])),
  b('Green, green, red, green. You say red just once. So the tomato is different!',big('🍅',90))],
  'Your turn! Say each colour. Which one is a different colour?'),
 walk:Q=>{const a=A(Q),[c1,c2]=colsOf(Q);
  return[b('Say the colour of each one out loud.',V.chips(Q.opts),{say:'Say the colour of each one out loud: '+Q.opts.map(nm).join(', ')+'.'}),
   b('Three are the same colour. Which one is not?'),
   rv(`The others are ${c1}. ${a} is ${c2}. So ${a} is different.`,V.chips(Q.opts.map(x=>`${x} ${x===a?c2:c1}`)),{say:`The others are ${c1}. The ${nm(a)} is ${c2}. So it is different.`})]},
 cue:'Say the colour of each one. Which colour do you say only once?',
 why:T.mcs([['Red, red, blue, red. Which one is different?','blue',['red','none'],'You say blue just once.'],
  ['Which one is not red?','a lemon',['a cherry','a strawberry'],'A lemon is yellow. The others are red.']])});

/* ---------- picture odd one out (b-odd, s-odd) ---------- */
const picOddWalk=Q=>{const a=A(Q),w=strip(Q.why||'');
 return[b('Name each picture out loud.',V.chips(Q.opts),{say:'Name each picture out loud: '+Q.opts.map(nm).join(', ')+'.'}),
  b('Three go in the same group. What is the group? Which one is not in it?'),
  rv(`${w.replace(/, so it is the odd one out\.$/,'.')} So it is ${a}.`,big(a,80),{say:w})]};
const numOddWalk=Q=>{const a=A(Q),w=strip(Q.why||'');
 return[b('Look at the last digit of each number.',V.chips(Q.opts)),
  b('Is each one odd or even? Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.'),
  rv(w,V.chips(Q.opts.map(x=>`${x}: ${x%2?'odd':'even'}`)))]};
const oddWalk=Q=>/number/.test(Q.say||'')?numOddWalk(Q):picOddWalk(Q);
const oddQ=['Apple, pear, banana, sock. Which one does not fit?','sock',['pear','apple'],'An apple, a pear and a banana are fruit. A sock is not.'];

const KBO='K:puz:b-odd';
T.fix(KBO,{
 lesson:lesson(KBO,()=>[
  b('Three go in the same group. One does not. Find the one that does not.'),
  b('Name each picture: cake, biscuit, cupcake, car.',V.chips(['🍰','🍪','🧁','🚗'])),
  b('You can eat a cake, a biscuit and a cupcake. You cannot eat a car. So it is the car!',big('🚗',80))],
  'Your turn! Name each picture. Which one is the odd one out?'),
 walk:oddWalk,cue:'Name each one. Which group do three of them belong to? Find the one that does not fit.',
 why:T.mcs([oddQ,['A cow, a pig, a sheep and a bike. Which one does not fit?','the bike',['the cow','the sheep'],'A cow, a pig and a sheep are animals. A bike is not.']])});

const KSO='K:puz:s-odd';
T.fix(KSO,{
 lesson:lesson(KSO,()=>[
  b('Odd one out: three things are alike in some way. One is different. Say what the three have in common.'),
  b('Dog, cat, hamster, fox. A dog, a cat and a hamster are pets. A fox is wild. So it is the fox.',V.chips(['🐶','🐱','🐹','🦊'])),
  b('Look at the last digit. Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.',V.chips(['0','2','4','6','8'])+V.chips(['1','3','5','7','9'])),
  b('14, 36, 52, 27: 14, 36 and 52 end in 4, 6 and 2, so they are even. 27 ends in 7, so it is odd. 27 does not belong.',V.chips(['14: even','36: even','52: even','27: odd'])),
  b('Careful: "odd one out" just means the one that is different. It can be an even number!')],
  'Your turn! Which one does not belong?'),
 walk:oddWalk,
 cue:Q=>/number/.test(Q&&Q.say||'')?'Look at the last digit of each number. Is it odd or even?':'Name each one. Which group do three of them belong to?',
 why:T.mcs([oddQ,['12, 18, 24, 31. Which one does not fit?','31',['12','24'],'12, 18 and 24 are even. 31 is odd.'],
  ['3, 5, 7, 8. Which one does not fit?','8',['3','7'],'3, 5 and 7 are odd. 8 is even. So 8 does not fit.'],
  ['An apple, a pear, a banana and a carrot. Which one does not fit?','the carrot',['the pear','the banana'],'An apple, a pear and a banana are fruit. A carrot is not.']])});

/* ================= goes with ================= */
/* ---------- p-goes (Reception): the same colour ---------- */
const KPG='K:puz:p-goes';
T.fix(KPG,{
 lesson:lesson(KPG,()=>[
  b('First say its colour. Then find another thing that is that colour.'),
  b('This is a tomato. Say its colour: red!',big('🍅',90)),
  b('Say each colour. Cactus, green. Balloon, red. Daisy, yellow. The balloon is red too. So it goes with the tomato!',V.chips(['🌵 green','🎈 red','🌼 yellow']))],
  'Your turn! Which one is the same colour as this?'),
 walk:Q=>{const t=seqOf(Q)[0]||'',a=A(Q),c=(/is (\w+)\./.exec(Q.why||'')||[])[1]||'the same colour';
  return[b('What colour is this one? Say it out loud.',big(t,90)),
   b('Say each colour. Which one is that colour too?',V.chips(Q.opts),{say:'Now say the colour of each choice: '+Q.opts.map(nm).join(', ')+'. Which one is that colour too?'}),
   rv(`${t} is ${c}. ${a} is ${c} too. So they go together.`,big(`${t} ${a}`,80),{say:`The ${nm(t)} is ${c}. The ${nm(a)} is ${c} too. So they go together.`})]},
 cue:'Say its colour. Then find a choice that is the same colour.',
 why:T.mcs([['A frog is green. Which one is green too?','grass',['snow','a lemon'],'Grass is green. A frog is green. They go together.'],
  ['A fire engine is red. Which one is red too?','a strawberry',['a banana','a frog'],'A strawberry is red. A banana is yellow. A frog is green.']])});

/* ---------- link analogies (b-goes, s-goes) ---------- */
const goesWalk=Q=>{const z=Q.pz,a=A(Q);
 if(!z)return[b('Look at the first pair. Say how they go together.'),b('Use the same link with the last picture.'),rv(`${strip(Q.why||'')} So the answer is ${a}.`,big(a,80))];
 const p=z.p,q=z.q;
 if(z.k==='opp')return[
  b(`Look at the first two: ${p[0]} and ${p[1]}. ${p[4]}, and ${p[5]}. ${cap(p[2])} and ${p[3]} are opposites.`,big(`${p[0]} → ${p[1]}`),{say:`Look at the first two. ${p[4]}, and ${p[5]}. ${cap(p[2])} and ${p[3]} are opposites.`}),
  b(`Now look at ${q[0]}. What word goes with it? What is the opposite?`,big(`${q[0]} → ?`),{say:`Now look at the ${nm(q[0])}. What word goes with it? What is the opposite?`}),
  rv(`${q[4]}, and ${q[5]}. ${cap(q[2])} and ${q[3]} are opposites. So it is ${a}.`,big(`${q[0]} → ${a}`),{say:`${q[4]}, and ${q[5]}. ${cap(q[2])} and ${q[3]} are opposites. So it is the ${nm(a)}.`})];
 return[
  b(`Look at the first pair: ${p[0]} and ${p[1]}. Say the link: ${lc(p[2])}`,big(`${p[0]} → ${p[1]}`),{say:`Look at the first pair. Say the link: ${lc(p[2])}`}),
  b(`Now do the same with ${q[0]}. ${q[3]}`,big(`${q[0]} → ?`),{say:`Now do the same with the ${nm(q[0])}. ${q[3]}`}),
  rv(`${q[2]} So the answer is ${a}.`,big(`${q[0]} → ${a}`),{say:`${q[2]} So the answer is the ${nm(a)}.`})]};
const goesCue=Q=>Q&&Q.pz&&Q.pz.k==='opp'?'Say what the first pair shows. Then find the opposite of the last one.':'Say how the first two go together. Now say the same for the last one.';
const goesQ=['A rabbit eats carrots. What does a hen eat?','corn',['socks','rocks'],'First we say what a rabbit eats. Then we say what a hen eats.'];

const KBG='K:puz:b-goes';
T.fix(KBG,{
 lesson:lesson(KBG,()=>[
  b('Some things go together. How do the first two go together? Do the same again.'),
  b('Look at the first pair: cat and fish. Say the link: a cat eats fish.',big('🐱 → 🐟')),
  b('Now the hen. What does a hen eat? Corn! So the hen goes with the corn.',big('🐔 → 🌽'))],
  'Your turn! Say the link for the first pair. What goes with the last one?'),
 walk:goesWalk,cue:goesCue,
 why:T.mcs([goesQ,['A shoe goes on your foot. Where does a hat go?','your head',['your hand','your knee'],'We say where you wear each one.']])});

const KSG='K:puz:s-goes';
T.fix(KSG,{
 lesson:lesson(KSG,()=>[
  b('How do the first two go together? Do the same again. They may be opposites.'),
  b('This one is loud. This one is quiet. Loud and quiet are opposites.',big('🔊 → 🔇')),
  b('This arrow points right. What is the opposite of right? Left! So it goes with the arrow pointing left.',big('➡️ → ⬅️')),
  b('Sometimes the link is something else, like "a cat eats fish". Use the same link: a hen eats corn.',big('🐱 → 🐟 &nbsp; 🐔 → 🌽',50))],
  'Your turn! Say the link. Which one goes with the last one?'),
 walk:goesWalk,cue:goesCue,
 why:T.mcs([goesQ,['What is the opposite of hot?','cold',['warm','fire'],'Hot and cold are opposites: they are the two ends. Warm is in between.'],
  ['A giant is big. What is an ant?','small',['tall','sad'],'Big and small are opposites.']])});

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
   {say:`Find each picture in the key. The flower is ${lname('p')}. The lightning is ${lname('i')}. The clover is ${lname('n')}.`}),
  b('Say the sounds and blend them: p, i, n… pin! So the picture is a pin.',big('📌',80),{say:'Say the sounds and blend them. Pin! So the picture is a pin.'})],
  'Your turn! Use the key. Which picture is the secret word?'),
 walk:Q=>{const d=D(Q.html),key={};d.querySelectorAll('.pz-key span').forEach(s=>{const l=s.querySelector('b');if(l)key[s.firstChild.textContent.trim()]=l.textContent.trim()});
  const sec=[...d.querySelectorAll('.pz-seq span')].map(s=>s.textContent.trim()),ls=sec.map(x=>key[x]||'?'),w=ls.join(''),a=A(Q);const kh=d.querySelector('.pz-key')?d.querySelector('.pz-key').outerHTML:'';
  return[b('Look at the key. Each picture has a letter under it.',kh),
   b(`Find ${sec[0]} in the key. It is ${ls[0]}. Now find the next ones. Go from left to right.`,kh+`<div class="pz-seq" style="font-size:44px">${sec.map(x=>`<span>${x}</span>`).join('')}</div>`,
    {say:`Find the first picture in the key. It is ${lname(ls[0])}. Now find the next ones. Go from left to right.`}),
   rv(`${ls.join(', ')}: blend the sounds and it says ${w}. So the picture is ${a}.`,V.steps(sec.map((x,i)=>`${x} = ${ls[i]}`))+big(a,80),{say:`The letters are ${ls.map(lname).join(', ')}. Push the sounds together: ${w}! So it is the ${w}.`})]},
 cue:'Find each picture in the key and say its letter. Then blend the sounds to read the word.',
 why:T.mcs([['You see a picture in the code. Where do you look?','in the key',['in a book','in the sky'],'The key tells you the letter for each picture.'],
  ['Where do you start to read a word?','on the left',['on the right','in the middle'],'We read from left to right.'],
  ['A shell is m. You see a shell. Which letter is it?','m',['s','t'],'A shell is always m here.']])});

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
  b('A row goes across. A column goes down. Each one has a rule.',gridL(lGrid)),
  b('Look across the top row. A red star and a red circle. They are both red. The gap is in the blue row.',gridL(lGrid)),
  b('Look down the first column. A star, then a star. The shape is the same. The gap is in the circle column.',gridL(lGrid)),
  b('Blue row, circle column: the gap needs a blue circle!',gridL([lGrid[0],lGrid[1],lGrid[2],shp('circle','blue')]))],
  'Your turn! Look along the row and down the column. Which picture goes in the gap?'),
 walk:Q=>{const z=Q.pz,ah=Q.opts&&Q.opts[Q.ans]||'';
  return[b('Look along a full row. What stays the same: the colour or the shape?',Q.html),
   b('Now look down a full column. What stays the same there?',Q.html),
   b(z?`The gap is in the ${z.mr?'bottom':'top'} row, on the ${z.mc?'right':'left'}. Which colour is it? Which shape is it? Get both right.`:'Which colour is it? Which shape is it? Get both right.'),
   rv(strip(Q.why||'')+(z?'':' So this one goes in the gap.'),`<div class="tv-row">${ah}</div>`)]},
 cue:'Look across the row. Look down the column. What stays the same?',
 why:T.mcs([['All the row is red. All the column is stars. What goes in the gap?','a red star',['a blue star','a red heart'],'Red for the row. A star for the column.'],
  ['All the row is blue. All the column is hearts. What goes in the gap?','a blue heart',['a red heart','a blue circle'],'Blue for the row. A heart for the column.']])});
})();
