/* audit 7 Dec 2026: fixes for the units in packet reasoning-4 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Puzzle Chamber (a-rsn), Year 5 and Year 6: r5syn, r5odd, r5dice, r6code, r6comp, r6grid, r6speed.
   Every unit: a lesson that works its own example (not a bank question) and ends on a TAP she works out; a walk-through about THIS
   question whose first-miss beats stop one step short and name the usual trap; a short cue with no answer in it; why-questions about
   this unit's own idea. The question banks/generators were rewritten in lands/acad-y5.js and lands/acad-y6.js (Year 5/6 level, reasons
   in every explanation), and they carry the facts the walk-throughs use (it.gl, it.expl, it.trap, it.gk ...); older saved items fall back to parsing. */
(function(){const T=TEACH;
const V=T.v,A=T.A,str=T.strip,esc=T.esc,C=V.chips;
/* speech: symbols said as words */
const SP=s=>str(s).replace(/(\d+)°/g,'$1 degrees').replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − /g,' take away ')
 .replace(/ = /g,' is ').replace(/ → /g,' goes to ').replace(/ ↔ /g,' and ').replace(/\s*[✓✗]/g,'').replace(/\s+/g,' ').trim();
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const cap=s=>String(s).charAt(0).toUpperCase()+String(s).slice(1);
const card=(...ls)=>`<div style="text-align:left;font-size:23px;line-height:1.45;max-width:780px">${ls.map(l=>`<div class="ts" style="margin:3px 0">${l}</div>`).join('')}</div>`;
const big=s=>`<div style="font-size:24px;margin-top:6px">${s}</div>`;
const ask=ex=>`${ex.html||''}${big(esc(str(ex.say)))}`;
const tap=(text,html,opts,ans,no)=>({text,say:SP(text),html,tap:{opts:opts.map(esc),ans:opts.indexOf(ans),no:no||'Not that one. Look at the steps again.'}});
/* a spot-the-mistake question: correct lines, one of them replaced by a line with one false statement; the puzzle itself is shown */
const spot=(qHtml,good,badLine,bad)=>{const L=good.slice();L[bad]=badLine;
 return{say:'Spot the mistake! Which step went wrong?',html:`${qHtml}<ol style="text-align:left;font-size:22px;line-height:1.5;margin:8px 0 0">${L.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`,
  opts:L.map((_,i)=>'Step '+(i+1)),ans:bad,why:`Step ${bad+1} should say: ${good[bad]}`}};
const gen=key=>{const g=T.genFor(key);for(let i=0;i<30;i++){const x=g();if(x&&!x.__why)return x}return g()};

/* ======================= r5syn: synonyms and antonyms (Year 5) ======================= */
{const key='K:a-rsn:r5syn';
 const parts=it=>{const s=str(it.say);const same=it.same!=null?!!it.same:/SAME/.test(s);const w=it.w||(s.match(/"([\w-]+)"/)||[])[1]||'';
  const fr=it.fr||'The word is ___.';const put=x=>fr.replace('___',x);const put0=x=>put(x).replace(/\.$/,'');return{same,w,put,put0,ans:A(it),trap:it.trap||'',gl:it.gl||''}};
 const walk=it=>{const {same,w,put,put0,ans,trap,gl}=parts(it);
  return[b(same?`The question asks for a word that means nearly the SAME as "${w}": a synonym, not the opposite.`:`The question asks for the OPPOSITE of "${w}": an antonym, not a word that means the same.`),
   b(`Put "${w}" in its sentence: "${put(w)}" Now swap in each choice. Which sentence ${same?'still means the same':'now says the opposite'}?`,card(...T.choices(it).map(x=>esc(put(x))))),
   b(same?`Watch out: one choice means the opposite of "${w}". It fits the sentence, but it is the trap.`:`Watch out: one choice means the same as "${w}". It fits the sentence, but it is the trap.`),
   rv(same?`"${put0(ans)}" means the same as "${put0(w)}"${gl?`: ${w} means ${gl}, and so does ${ans}.`:'.'}${trap?` ${cap(trap)} is the opposite, so it is the trap.`:''} The answer is ${ans}.`
    :`"${put0(ans)}" says the opposite of "${put0(w)}"${gl?`: ${w} means ${gl}, and ${ans} means the opposite.`:'.'}${trap?` ${cap(trap)} means the same, so it is the trap.`:''} The answer is ${ans}.`)]};
 const lesson=[b('Synonyms are words that mean nearly the SAME. Antonyms are words that mean the OPPOSITE.',C(['glad = happy (synonyms)','glad ↔ sad (antonyms)'])),
  b('Worked example: which word means the OPPOSITE of "shallow"? The choices are deep, narrow, wet and sandy.',C(['deep','narrow','wet','sandy'])),
  b('Step 1: say what the word means. Shallow water is not deep: you can stand up in it.'),
  b('Step 2: put each choice in a sentence. They all make sense, so making sense is not enough.',card('The pond is deep.','The pond is narrow.','The pond is wet.','The pond is sandy.')),
  b('Step 3: ask which one flips the meaning. Narrow, wet and sandy tell us other things about the pond. Only deep says the opposite of shallow, so the answer is deep.',C(['shallow ↔ deep ✓'])),
  b('The trap: when the question asks for the SAME, one choice is usually the opposite, and when it asks for the OPPOSITE, one choice usually means the same. Read the word in capitals first.'),
  tap('Your turn. Which word means nearly the SAME as "gigantic"? Try each one in "The giant had ___ boots."',big('Which word means nearly the SAME as "gigantic"?<br><i>The giant had ___ boots.</i>'),['tiny','massive','muddy','new'],'massive','Not that one. Which word keeps the meaning of "gigantic boots"?')];
 const why=T.mcs([['What is an antonym?','A word with the opposite meaning',['A word with the same meaning','A word that rhymes'],'An antonym has the opposite meaning, like hot and cold. A word with the same meaning is a synonym, and rhyming is about sound, not meaning.'],
  ['How can you test if two words are synonyms?','Swap one for the other in a sentence and see if the meaning stays',['See if they start with the same letter','Count their letters'],'"The pond is shallow" and "The pond is not deep" mean the same thing. If the meaning stays the same when you swap, the words are synonyms.'],
  ['The question asks for the OPPOSITE of "eager". One choice is "keen". Why is keen wrong?','Keen means nearly the same as eager, so it is a synonym',['Keen is too short a word','Keen is not a real word'],'Eager and keen both mean really wanting to do something. The question wants the opposite, such as reluctant.'],
  ['Which pair are synonyms?','gigantic and massive',['gigantic and tiny','gigantic and gentle'],'Gigantic and massive both mean very, very big. Tiny is the opposite, and gentle only starts with the same letter.']]);
 T.fix(key,{lesson,walk,why,cue:it=>{const {same,w,put0}=parts(it);return same?`SAME means a synonym. Try each choice in "${put0('___')}". Which one keeps the meaning of "${w}"?`:`OPPOSITE means an antonym. Try each choice in "${put0('___')}". Which one flips the meaning of "${w}"?`}});}

/* ======================= r5odd: odd one out (Year 5) ======================= */
{const key='K:a-rsn:r5odd';
 const walk=it=>{const a=A(it);const ch=T.choices(it);
  return[b('Say exactly what each one is, one at a time.',C(ch.map(esc))),
   b('Now find a group that fits exactly three of them. Be exact: a group that fits all four, like "things" or "animals", cannot pick one out.'),
   b('Test the fourth one against your group. Do not choose by the look of the word, its first letter or its length.'),
   rv(`${it.expl||`Three of them belong to one group, but ${a} does not.`}${it.trap?' '+it.trap:''} So the odd one out is ${a}.`)]};
 const lesson=[b('In an odd-one-out puzzle, three things belong to one group and one does not. Your job is to name the group exactly.'),
  b('Worked example: Saturn, Jupiter, Neptune, Sun.',C(['Saturn','Jupiter','Neptune','Sun'])),
  b('Say what each one is. Saturn, Jupiter and Neptune are planets. The Sun is a star.'),
  b('Test the group "planets": the Sun is not a planet, so the Sun is the odd one out.',C(['Saturn: planet ✓','Jupiter: planet ✓','Neptune: planet ✓','Sun: star ✗'])),
  b('Be exact. "Space things" fits all four, so it does not help. And do not choose by looks: Sun is the shortest word, but that is not the reason.'),
  tap('Your turn: trumpet, trombone, tuba, oboe. Which is the odd one out? Think about which family of instruments each one belongs to.',C(['trumpet','trombone','tuba','oboe']),['trumpet','trombone','tuba','oboe'],'oboe','Not that one. Which three belong to the same family of instruments?')];
 const why=T.mcs([['Penguin, robin, sparrow, bat. Why is bat the odd one out, not penguin?','A penguin is a bird; a bat is a mammal',['Penguins cannot fly, so penguin is odd','Bat is the shortest word'],'The group is birds. Penguins are birds even though they cannot fly, and bats are mammals even though they can fly.'],
  ['Saturn, Jupiter, Neptune, Sun. Why is "space things" not a good group?','It fits all four, so it cannot pick one out',['It is too long to say','The Sun is not in space'],'A good group fits exactly three. "Planets" fits Saturn, Jupiter and Neptune but not the Sun, which is a star.'],
  ['Ant, bee, beetle, spider. Which group do three of them belong to?','insects',['minibeasts','animals with wings'],'Ants, bees and beetles are insects, with six legs. A spider has eight legs, so it is not an insect. "Minibeasts" fits all four, and spiders have no wings.']]);
 T.fix(key,{lesson,walk,why,cue:'Say what kind of thing each one is. Which group fits exactly three of them?'});}

/* ======================= r5dice: spatial puzzles (Year 5) ======================= */
{const key='K:a-rsn:r5dice';
 const items=((LK.LANDS['a-rsn']||{}).BANK||{}).r5dice||[];const because=Object.fromEntries(items.map(i=>[i[0],i[4]]));
 const SOL={cube:['cube','square',4,'prism'],'square-based pyramid':['square-based pyramid','square',4,'pyramid'],'triangular prism':['triangular prism','triangle',3,'prism'],
  'pentagonal prism':['pentagonal prism','pentagon',5,'prism'],'hexagonal prism':['hexagonal prism','hexagon',6,'prism']};
 const DEF='A face is a flat surface, an edge is where two faces meet, and a vertex is a corner.';
 const steps=q=>{let m;
  if((m=q.match(/What is opposite (\d)\?/))){const n=+m[1];return{pre:[`Opposite faces of a dice always add up to 7. So ask: ${n} plus what makes 7?`],cue:`Opposite faces add up to 7. What goes with ${n} to make 7?`}}
  if(/Two dice/.test(q))return{pre:['The bottom face is opposite the top face, so each bottom face is 7 take away its top face.','Work out the bottom face of each dice, then add the two bottoms. Careful: do not add the tops.'],cue:'Each bottom face is 7 take away its top face. Then add the two bottoms.'};
  if(/four side faces/.test(q))return{pre:['All six faces of a dice add up to 1 + 2 + 3 + 4 + 5 + 6 = 21.','The top and bottom faces are opposite, so together they make 7. Take them away from 21.'],cue:'All six faces make 21. Take away the top and bottom pair.'};
  if((m=q.match(/How many (faces|edges|vertices)[^?]* does an? ([a-z -]+?) have\?/))){const what=m[1],[nm,pg,,kind]=SOL[m[2]]||SOL.cube;const pre=[DEF];let cue;
   if(nm==='cube'){if(what==='faces'){pre.push('Count the top and the bottom, then the faces round the sides.');cue='Count the top and bottom, then the sides.'}
    else if(what==='edges'){pre.push('Count the edges round the top, then round the bottom, then the edges going up the sides. Do not forget the hidden ones at the back.');cue='Count the edges in groups: top, bottom, then up the sides.'}
    else{pre.push('Count the corners on the top, then the corners on the bottom.');cue='Count the corners on top, then on the bottom.'}}
   else if(kind==='prism'){if(what==='faces'){pre.push(`A ${nm} has 2 ${pg} ends. Count them, then count the rectangle faces round the sides: one for each side of the ${pg}.`);cue='Count the two ends, then one side face for each side of an end.'}
    else if(what==='edges'){pre.push(`Count the edges round one ${pg} end, then round the other end, then the edges joining the two ends.`);cue='Count the edges round each end, then the edges joining the ends.'}
    else{pre.push(`Count the corners on one ${pg} end, then on the other end.`);cue='Count the corners on each end.'}}
   else{if(what==='faces'){pre.push(`A ${nm} has 1 ${pg} base. Then it has one triangle face for each side of the base.`);cue='Count the base, then one triangle for each side of the base.'}
    else if(what==='edges'){pre.push('Count the edges round the base, then the edges sloping up to the top point.');cue='Count the edges round the base, then the sloping edges.'}
    else{pre.push('Count the corners of the base, then add the top point.');cue='Count the corners of the base, then the top point.'}}
   if(what==='edges')pre.push('Careful: do not count faces by mistake. Edges are the lines, not the flat surfaces.');
   return{pre,cue}}
  if(/half turn\. Where is its top edge/.test(q))return{pre:['A half turn is two quarter turns. Picture the top edge moving round a quarter turn to the side, then another quarter turn.'],cue:'A half turn is two quarter turns. Follow the top edge round.'};
  if((m=q.match(/clock hand at (\d+) turns a quarter turn/)))return{pre:[`A quarter turn is a quarter of the way round the clock: three hours. Count on clockwise from ${m[1]}, one hour at a time.`],cue:'Count on a quarter of the way round the clock, clockwise.'};
  if((m=q.match(/clock hand at (\d+) turns three quarters/)))return{pre:[`A three-quarter turn is three quarter turns, and each quarter turn is three hours. Count on from ${m[1]}, one quarter turn at a time.`,'Careful: clockwise is the way the hands go round, so the numbers go up until you go past the top of the clock.'],cue:'Count on one quarter turn (3 hours) at a time, clockwise.'};
  if((m=q.match(/clock hand at (\d+) turns 180°/)))return{pre:[`180° is a half turn, which is 6 hours on a clock. Count on 6 hours clockwise from ${m[1]}.`],cue:`A half turn is 6 hours on a clock. Count on from ${m[1]}.`};
  if(/degrees .* three-quarter turn/.test(q))return{pre:['A whole turn is 360°, so a quarter turn is 360° ÷ 4 = 90°.','A three-quarter turn is 3 quarter turns. Add up three lots of 90°.'],cue:'A quarter turn is 90°. Add three of them.'};
  if(/looks the same after a half turn/.test(q))return{pre:['Imagine turning the page round halfway, so the top is at the bottom. Which letter still looks exactly the same?','Careful: a half turn is not a mirror flip. Turn each letter round; do not flip it over.'],cue:'Imagine turning the page round halfway. Which letter still looks the same?'};
  if(/line of symmetry/.test(q))return{pre:['A vertical line of symmetry is a fold line straight down the middle. Both halves must match exactly.','Imagine folding each letter down the middle. Which one has two matching halves?'],cue:'Imagine folding each letter straight down the middle.'};
  return{pre:['Picture the shape in your head and work it out one step at a time.'],cue:''}};
 const walk=it=>{const q=str(it.key||it.say);const a=A(it);const s=steps(q);const bc=because[q];
  return[...s.pre.map((t,i)=>b(t,i===0&&it.html?it.html:undefined)),rv(`${bc?bc+' ':''}So the answer is ${a}.`)]};
 const lesson=[b('Dice: opposite faces always add up to 7. To find the face opposite 4, work out 7 − 4 = 3.',C(['top: 4','bottom: 7 − 4 = 3'])),
  b('All six faces of a dice add up to 1 + 2 + 3 + 4 + 5 + 6 = 21: that is 3 opposite pairs of 7.'),
  b(DEF),
  b('Prisms: count the 2 ends, then one rectangle face for each side of an end. A hexagonal prism has 2 + 6 = 8 faces. It has 6 corners on each end: 6 + 6 = 12 vertices.'),
  b('Edges of a prism: count round one end, round the other end, then the edges joining them. A pentagonal prism has 5 + 5 + 5 = 15 edges.'),
  b('Pyramids: 1 base, plus one triangle face for each side of the base. A pentagonal pyramid has 1 + 5 = 6 faces, and 5 + 5 = 10 edges: 5 round the base and 5 sloping up.'),
  b('Turns: a whole turn is 360°. A quarter turn is 90°, which is 3 hours on a clock. A half turn is 180°, which is 6 hours. From 6, a quarter turn clockwise reaches 9.',C(['¼ turn = 90° = 3 hours','½ turn = 180° = 6 hours','whole turn = 360°'])),
  b('Turning a letter: turn the page round halfway. H and N still look the same; L does not.',C(['H ✓','N ✓','L ✗'])),
  b('A line of symmetry is a fold line where both halves match exactly. M has a vertical line of symmetry straight down its middle.',C(['M: fold it down the middle'])),
  tap('Your turn: how many vertices does a pentagonal prism have? Count the corners on each end.',big('How many vertices does a pentagonal prism have?'),['5','7','10','15'],'10','Not that one. A pentagon has 5 corners, and a prism has 2 ends.')];
 const why=T.mcs([['On a dice, why must the face opposite 4 be 3?','Opposite faces always add up to 7, and 4 + 3 = 7',['3 is the number next to 4','The bottom is always 1 less than the top'],'Opposite faces always add up to 7, so the face opposite 4 is 7 − 4 = 3. The face opposite 1 is 6, so "1 less" is not the rule.'],
  ['Why does a hexagonal prism have 8 faces?','2 hexagon ends plus 6 rectangle faces round the sides',['It has 8 corners','Every prism has 8 faces'],'A hexagon has 6 sides, so there are 6 rectangle faces round the sides, plus the 2 ends: 2 + 6 = 8. It has 12 corners, and a triangular prism has only 5 faces.'],
  ['Why is a half turn the same as 180°?','A whole turn is 360°, and half of 360° is 180°',['A half turn is 2 hours on a clock','180 is half of 100'],'A whole turn is 360°. Half of it is 360° ÷ 2 = 180°, which is 6 hours on a clock.'],
  ['What does a line of symmetry do?','It folds a shape into two halves that match exactly',['It cuts a shape into four parts','It turns a shape upside down'],'A line of symmetry is a fold line: the two halves match exactly, like a mirror image.'],
  ['Why do we count a prism\'s edges in groups (one end, the other end, then the joining edges)?','So we do not miss or double-count any',['Because prisms have no edges','It is faster to guess'],'Counting in groups keeps track. A pentagonal prism has 5 + 5 + 5 = 15 edges.']]);
 T.fix(key,{lesson,walk,why,because,cue:it=>steps(str(it.key||it.say)).cue});}

/* ======================= r6code: word codes (Year 6) ======================= */
{const key='K:a-rsn:r6code';
 /* codes are read digit by digit ("3 9 9 2"), not as thousands */
 const digits=s=>String(s).replace(/\b\d{3,}\b/g,m=>m.split('').join(' '));
 const bc=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:digits(SP(t))}));const rc=(t,h)=>bc(t,h,{reveal:true});
 const parts=it=>{const s=str(it.say);let a=it.cw,code=it.cc,w=it.cb,wc=it.cbc,back=it.back;
  if(!a){const m=s.match(/code for (\w+) is (\d+)\./)||[];a=m[1]||'';code=m[2]||'';const m2=s.match(/same letters make (\w+)/);back=!m2;w=m2?m2[1]:A(it);
   const mp0={};a.split('').forEach((c,i)=>mp0[c]=code[i]);wc=back?((s.match(/has the code (\d+)/)||[])[1]||''):w.split('').map(c=>mp0[c]).join('')}
  const mp={};a.split('').forEach((c,i)=>mp[c]=code[i]);return{a,code,w,wc,back:!!back,mp}};
 const walk=it=>{const {a,code,w,wc,back,mp}=parts(it);
  const k=bc(`Make a key: write each letter of ${a} with its digit.`,C(a.split('').map((c,i)=>`${c} = ${code[i]}`)));
  if(back)return[k,bc(`Now read the code ${wc} one digit at a time, and swap each digit for its letter from the key.`),
   bc('Careful: every choice uses the same letters, so check every letter in order, not just the first one.'),
   rc(`${wc.split('').map((d,i)=>`${d} is ${w[i]}`).join(', ')}. So ${wc} spells ${w}.`,C(wc.split('').map((d,i)=>`${d} = ${w[i]}`)))];
  return[k,bc(`Now spell ${w} one letter at a time, and look up each letter in the key.`),
   bc(`Careful: the code for ${w} is not the code for ${a} written backwards. Look up every letter.`),
   rc(`${w.split('').map(c=>`${c} ${mp[c]}`).join(', ')}. So ${w} is ${wc}.`,C(w.split('').map(c=>`${c} = ${mp[c]}`)))]};
 const intro=[bc('In a word code, each letter always has the same digit. If two words use the same letters, the code for one tells you the code for the other.'),
  bc('Worked example: the code for DEAR is 4152. What is the code for READ? First make a key.',C(['D = 4','E = 1','A = 5','R = 2'])),
  bc('Now spell READ and look up each letter: R 2, E 1, A 5, D 4. So READ is 2154. It is not DEAR backwards (2514): you must look up every letter.',C(['R 2','E 1','A 5','D 4'])),
  bc('It works the other way too. Which word has the code 4521? Swap each digit for its letter: 4 is D, 5 is A, 2 is R, 1 is E. The word is DARE.',C(['4: D','5: A','2: R','1: E']))];
 const why=T.mcs([['Why can you work out the code for a new word made of the same letters?','Each letter always has the same digit',['The code changes each time','You must guess the first digit'],'A letter keeps its digit, so you look each letter up in the key.'],
  ['The code for MEAT is 3719. Ben says TEAM is 9173, because he wrote the code backwards. What went wrong?','TEAM is not MEAT backwards, so he had to look up each letter',['Nothing: 9173 is right','He should have added the digits'],'MEAT backwards is TAEM, which is 9173. TEAM is T 9, E 7, A 1, M 3: 9713.'],
  ['In LOOP, the letter O comes twice. What digit does each O get?','The same digit both times',['Two different digits','No digit at all'],'Each letter always has the same digit, so both Os share one digit.']]);
 T.fix(key,{lesson:T.les(intro,walk,{askHtml:ask}),walk,why,cue:it=>{const {a,w,back}=parts(it);return back?`Make a key from ${a} and its code. Then swap each digit of the new code for its letter.`:`Make a key from ${a} and its code. Then look up each letter of ${w} in order.`}});}

/* ======================= r6comp: compound words (Year 6) ======================= */
{const key='K:a-rsn:r6comp';
 const parts=it=>{let a=it.ca,c=it.cc;if(!a){const m=str(it.say).match(/second\?\s+(\S+) \( \? \)\s+and\s+\( \? \) (\S+)/)||[];a=m[1]||'';c=m[2]||''}return{a,c}};
 const walk=it=>{const {a,c}=parts(it);const ans=A(it);const t=it.trap&&it.trap!==ans&&it.trapW?it.trap:'';
  return[b(`The missing word must finish "${a}" and also begin "${c}". It has to make a real word in both gaps.`,C([`${esc(a)} ( ? )`,`( ? ) ${esc(c)}`])),
   b(`Test each choice twice: "${a}" + the choice, then the choice + "${c}". Watch out for a choice that makes a real word in one gap only.`,C(T.choices(it).map(esc))),
   rv(`${cap(a)} + ${ans} = ${a}${ans}, and ${ans} + ${c} = ${ans}${c}: two real words.${t?` ${cap(it.trapW)} is a word, but "${it.trapX}" is not, so ${t} is the trap.`:''} The answer is ${ans}.`)]};
 const lesson=[b('In these puzzles, one word finishes the first word and begins the second word.',C(['black ( ? )','( ? ) cage'])),
  b('Try each choice in both gaps. With "bird": black + bird = blackbird, and bird + cage = birdcage. Both are real words.',C(['blackbird ✓','birdcage ✓'])),
  b('Watch for the trap: "board" makes blackboard, but "boardcage" is not a word. The right word must work in BOTH gaps.',C(['blackboard ✓','boardcage ✗'])),
  tap('Your turn: tea ( ? ) and ( ? ) hole. Which word works in both gaps?',big('tea ( ? ) &nbsp; and &nbsp; ( ? ) hole'),['cup','spoon','pot','bag'],'pot','Not that one. Try it in the second gap too.')];
 const why=T.mcs([['Why must you test the word in BOTH gaps?','Some words fit one gap but not the other',['One gap is enough','The second gap never matters'],'Black + board makes blackboard, but "boardcage" is not a word, so board is wrong for black ( ? ) cage.'],
  ['What is a compound word?','Two words joined to make one new word',['A word with a capital letter','A very long word'],'A compound word joins two words together: sun + shine = sunshine.']]);
 T.fix(key,{lesson,walk,why,cue:it=>{const {a,c}=parts(it);return `Try each choice after "${a}" and before "${c}". It must make a real word in both places.`}});}

/* ======================= r6grid: number rules (Year 6) ======================= */
{const key='K:a-rsn:r6grid';
 const parts=it=>{let {gx:x,gx2:x2,gy:y,gk:k,gc:c}=it;if(x==null){const n=T.nums(str(it.html));x=n[0];x2=n[2];y=n[4];k=(n[3]-n[1])/(n[2]-n[0]);c=n[1]-k*n[0]}
  const f=v=>k*v+c;const cs=c?` ${c>0?'+':'−'} ${Math.abs(c)}`:'';return{x,x2,y,k,c,f,cs,rule:c?`× ${k} then ${c>0?'+':'−'} ${Math.abs(c)}`:`× ${k}`}};
 const gridPic=(x,fx,x2,fx2,y)=>card(`${x} → ${fx}`,`${x2} → ${fx2}`,`${y} → ?`);
 const walk=it=>{const {x,x2,y,k,f,cs,rule}=parts(it);
  return[b(`Compare the two rows you know: ${x} → ${f(x)} and ${x2} → ${f(x2)}. The first number goes up by ${x2-x}, and the second goes up by ${f(x2)-f(x)}.`,gridPic(x,f(x),x2,f(x2),y)),
   b(`${f(x2)-f(x)} ÷ ${x2-x} = ${k}, so each 1 more in gives ${k} more out: the rule starts with × ${k}. Now ${x} × ${k} = ${x*k}. Is that already ${f(x)}, or must you add or take away something to get ${f(x)}?`),
   b(`Careful: "+ ${f(x)-x}" works for the first row only. Always check your rule on the second row.`),
   rv(`The rule is ${rule}. Check: ${x2} × ${k}${cs} = ${f(x2)} ✓. So ${y} × ${k}${cs} = ${f(y)}. The missing number is ${f(y)}.`)]};
 const intro=[b('Every row follows the same rule. One row is not enough to find it: 2 → 7 could be + 5, or × 3 then + 1, or × 2 then + 3.',card('2 → 7','5 → 16','4 → ?')),
  b('Compare the rows: the first number goes up by 3 (2 to 5), and the second goes up by 9 (7 to 16). 9 ÷ 3 = 3, so the rule starts with × 3.'),
  b('2 × 3 = 6, and 6 + 1 = 7. So the rule is × 3 then + 1. Check row 2: 5 × 3 + 1 = 16 ✓. The rule + 5 fails: 5 + 5 = 10, not 16.'),
  b('Use the rule on the last row: 4 × 3 + 1 = 13.',card('2 → 7','5 → 16','4 → 13'))];
 const mistake=()=>{const it=gen(key);const {x,x2,y,k,c,f,cs,rule}=parts(it);const dx=x2-x,dy=f(x2)-f(x);
  const good=[`The first numbers go up by ${dx} and the second numbers go up by ${dy}. ${dy} ÷ ${dx} = ${k}, so the rule starts with × ${k}.`,
   c?`${x} × ${k} = ${x*k}, and ${x*k}${cs} = ${f(x)}. The rule is ${rule}.`:`${x} × ${k} = ${f(x)}. The rule is ${rule}.`,
   `${y} × ${k}${cs} = ${f(y)}. The missing number is ${f(y)}.`];
  const bad=Math.floor(Math.random()*3);
  const badLine=bad===0?`The first numbers go up by ${dx} and the second numbers go up by ${dy}. ${dy} ÷ ${dx} = ${k+1}, so the rule starts with × ${k+1}.`
   :bad===1?(c?`${x} × ${k} = ${x*k+1}, and ${x*k+1}${cs} = ${f(x)+1}. The rule is ${rule}.`:`${x} × ${k} = ${f(x)+1}. The rule is ${rule}.`)
   :`${y} × ${k}${cs} = ${f(y)+1}. The missing number is ${f(y)+1}.`;
  return spot(big(`${x} → ${f(x)} &nbsp;·&nbsp; ${x2} → ${f(x2)} &nbsp;·&nbsp; ${y} → ?`),good,badLine,bad)};
 const why=[...T.mcs([['Why use exactly the same rule on the last row?','The question says every row follows the same rule',['Each row has its own rule','So the answer is bigger'],'One rule for every row: find it on the rows you know, check it on both, then use it.'],
  ['Why is one row not enough to find the rule?','Different rules can fit one row, so a second row shows which is real',['One row is always enough','The first row is always wrong'],'3 → 7 fits + 4 and also × 2 then + 1. A second row like 5 → 11 fits only × 2 then + 1, because 5 + 4 = 9.']]),mistake];
 T.fix(key,{lesson:T.les(intro,walk,{askHtml:ask}),walk,why,cue:'Compare the two rows you know: how much more comes out for each 1 more that goes in? Then check your rule on both rows.'});}

/* ======================= r6speed: speed maths (Year 6) ======================= */
{const key='K:a-rsn:r6speed';
 const parts=it=>{let t=it.st,p=it.sa,q=it.sb;if(t==null){const m=str(it.say).match(/What is (\d+) ([×÷+−-]) (\d+)\?/)||[];p=+m[1];q=+m[3];t={'×':0,'÷':1,'+':2}[m[2]];if(t==null)t=3}
  const tq=q-q%10,uq=q%10,tp=p-p%10,up=p%10;const r=p/q;let r1=r%10?r-r%10:Math.floor(r/20)*10;/* audit 7 Dec: no number shown before the reveal may equal the answer */const okS=x=>x>0&&x<r&&x*q!==r&&(r-x)*q!==r&&x!==r;if(t===1&&!okS(r1)){const c=[];for(let x=10;x<r;x+=10)c.push(x);r1=c.find(okS)??null}const r2=r1==null?null:r-r1;return{t,p,q,tq,uq,tp,up,r,r1,r2}};
 const walk=it=>{const {t,p,q,tq,uq,tp,up,r,r1,r2}=parts(it);
  if(t===0){if(!up)return[b(`${p} is ${p/10} tens. Work out ${p/10} × ${q} first.`),b('Then make your answer ten times bigger, because each ten is worth 10.'),rv(`${p/10} × ${q} = ${p/10*q}, and ten times that is ${p*q}. So ${p} × ${q} = ${p*q}.`)];
   return[b(`Split ${p} into ${tp} and ${up}. Times each part by ${q}, then add the two answers.`),b(`${tp} × ${q} = ${tp*q}. Now work out ${up} × ${q} and add it on. Do not forget the ones!`),rv(`${up} × ${q} = ${up*q}. ${tp*q} + ${up*q} = ${p*q}. So ${p} × ${q} = ${p*q}.`)]}
  if(t===1&&r1==null)return[b(`${p} is ${p/10} tens. Work out ${p/10} ÷ ${q} first.`),b('Then make your answer ten times bigger, because each ten is worth 10.'),rv(`${p/10} ÷ ${q} = ${r/10}, and ten times that is ${r}. So ${p} ÷ ${q} = ${r}.`)];
  if(t===1)return[b(`Split ${p} into parts that are easy to divide by ${q}: ${r1*q} and ${r2*q}.`),b(`${r1*q} ÷ ${q} = ${r1}. Now divide ${r2*q} by ${q}, and add the two answers.`),rv(`${r2*q} ÷ ${q} = ${r2}. ${r1} + ${r2} = ${r}. So ${p} ÷ ${q} = ${r}.`)];
  if(t===2)return[b(`Add the tens of ${q} first: ${p} + ${tq} = ${p+tq}.`),b(`Now add the ${uq===1?'1 one':uq+' ones'}. ${(p+tq)%10+uq>=10?'Careful: this takes you past the next ten.':'You stay in the same ten.'}`),rv(`${p+tq} + ${uq} = ${p+q}. So ${p} + ${q} = ${p+q}.`)];
  return[b(`Take away the tens of ${q} first: ${p} − ${tq} = ${p-tq}.`),b(`Now take away the ${uq===1?'1 one':uq+' ones'}. ${(p-tq)%10<uq?`Careful: ${p-tq} has only ${(p-tq)%10===1?'1 one':(p-tq)%10+' ones'}, so you go back past a ten.`:`${p-tq} has enough ones, so you stay in the same ten.`}`),rv(`${p-tq} − ${uq} = ${p-q}. So ${p} − ${q} = ${p-q}.`)]};
 const intro=[b('Speed maths: split a number into parts that are easy to work with, do each part, then put the parts together.'),
  b('Times: 34 × 7. Split 34 into 30 and 4. 30 × 7 = 210 and 4 × 7 = 28. 210 + 28 = 238.',V.steps(['30 × 7 = 210','4 × 7 = 28','210 + 28 = 238'])),
  b('Divide: 84 ÷ 3. Split 84 into 60 and 24, which are easy to divide by 3. 60 ÷ 3 = 20 and 24 ÷ 3 = 8. 20 + 8 = 28.',V.steps(['60 ÷ 3 = 20','24 ÷ 3 = 8','20 + 8 = 28'])),
  b('Adding or taking away: do the tens first, then the ones. 450 − 56: 450 − 50 = 400, then 400 − 6 = 394.',V.steps(['450 − 50 = 400','400 − 6 = 394']))];
 const mistake=()=>{let it,P;/* 9 Dec: also skip a division that has no easy split (90 ÷ 3: every split shows the answer, r1 is null), which printed "null + null" */for(let i=0;i<200;i++){it=gen(key);P=parts(it);if(!(P.t===0&&!P.up)&&!(P.t===1&&P.r1==null))break}const {t,p,q,tq,uq,tp,up,r,r1,r2}=P;const qh=big(esc(str(it.say)));let good,bads;
  if(t===0){good=[`Split ${p} into ${tp} and ${up}.`,`${tp} × ${q} = ${tp*q} and ${up} × ${q} = ${up*q}.`,`${tp*q} + ${up*q} = ${p*q}. So ${p} × ${q} = ${p*q}.`];
   bads=[`Split ${p} into ${tp} and ${up+1}.`,`${tp} × ${q} = ${tp*q+10} and ${up} × ${q} = ${up*q}.`,`${tp*q} + ${up*q} = ${p*q+10}. So ${p} × ${q} = ${p*q+10}.`]}
  else if(t===1&&r1==null){good=[`${p} is ${p/10} tens.`,`${p/10} ÷ ${q} = ${r/10}.`,`Ten times that is ${r}. So ${p} ÷ ${q} = ${r}.`];
   bads=[`${p} is ${p/10+1} tens.`,`${p/10} ÷ ${q} = ${r/10+1}.`,`Ten times that is ${r+10}. So ${p} ÷ ${q} = ${r+10}.`]}
  else if(t===1){good=[`Split ${p} into ${r1*q} and ${r2*q}.`,`${r1*q} ÷ ${q} = ${r1} and ${r2*q} ÷ ${q} = ${r2}.`,`${r1} + ${r2} = ${r}. So ${p} ÷ ${q} = ${r}.`];
   bads=[`Split ${p} into ${r1*q} and ${r2*q+10}.`,`${r1*q} ÷ ${q} = ${r1+10} and ${r2*q} ÷ ${q} = ${r2}.`,`${r1} + ${r2} = ${r+10}. So ${p} ÷ ${q} = ${r+10}.`]}
  else if(t===2){good=[`Add the tens of ${q} first: ${p} + ${tq} = ${p+tq}.`,`Then add the ones: ${uq}.`,`${p+tq} + ${uq} = ${p+q}. So ${p} + ${q} = ${p+q}.`];
   bads=[`Add the tens of ${q} first: ${p} + ${tq} = ${p+tq+10}.`,`Then add the ones: ${uq===9?8:uq+1}.`,`${p+tq} + ${uq} = ${p+q+10}. So ${p} + ${q} = ${p+q+10}.`]}
  else{good=[`Take away the tens of ${q} first: ${p} − ${tq} = ${p-tq}.`,`Then take away the ones: ${uq}.`,`${p-tq} − ${uq} = ${p-q}. So ${p} − ${q} = ${p-q}.`];
   bads=[`Take away the tens of ${q} first: ${p} − ${tq} = ${p-tq+10}.`,`Then take away the ones: ${uq===9?8:uq+1}.`,`${p-tq} − ${uq} = ${p-q+10}. So ${p} − ${q} = ${p-q+10}.`]}
  const bad=Math.floor(Math.random()*3);return spot(qh,good,bads[bad],bad)};
 const why=[...T.mcs([['Why split 34 × 7 into 30 × 7 and 4 × 7?','Two easy facts are quicker than one hard one',['Because 34 is odd','It changes the answer'],'30 × 7 = 210 and 4 × 7 = 28 are easy, and 210 + 28 = 238: the same answer, found faster.'],
  ['To work out 84 ÷ 3, why split 84 into 60 and 24?','Both parts are easy to divide by 3',['To make the answer bigger','So the answer comes out even'],'60 ÷ 3 = 20 and 24 ÷ 3 = 8 are easy facts, and 20 + 8 = 28.']]),mistake];
 T.fix(key,{lesson:T.les(intro,walk,{askHtml:ask}),walk,why,cue:it=>{const {t,p,q,up}=parts(it);
  return t===0?(up?`Split ${p} into tens and ones. Times each part by ${q}, then add.`:`${p} is ${p/10} tens. Times ${p/10} by ${q}, then make it ten times bigger.`)
   :t===1?`Split ${p} into parts that are easy to divide by ${q}. Divide each part, then add.`:t===2?`Add the tens of ${q} first, then the ones.`:`Take away the tens of ${q} first, then the ones.`}});}
})();
