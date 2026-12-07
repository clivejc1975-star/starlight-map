/* audit 7 Dec 2026: fixes for the units in packet computing-dt-4 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Robot Garden (code): var, io, reliable, respect (Year 5); trace, debug2 (Year 6).
   Every lesson teaches every kind of question its bank asks, works one example that is not the one she taps, and ends with her tap.
   Walk-throughs are about THIS question: the first miss stops one step short, the reveal gives the answer and the reason.
   The hint strip is one short cue for this question that never holds the answer. Speech never reads emoji or maths signs. */
(function(){const T=TEACH,V=T.v,strip=T.strip,A=T.A;
if(!window.LK||!LK.LANDS.code)return;
const has=k=>!!T.U[k];
const noE=s=>String(s||'').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍⃣]/gu,'').replace(/[→↻✔✖]/g,' ').replace(/\s+([.,!?:;])/g,'$1').replace(/\s+/g,' ').trim();
/* signs said in words, so a UK voice reads them naturally */
const sayS=s=>noE(String(s).replace(/≥/g,' more than or equal to ').replace(/(\S)\s*>\s*(\S)/g,'$1 is more than $2').replace(/ − /g,' take away ').replace(/ \+ /g,' plus ').replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/(\d)°/g,'$1 degrees').replace(/ = /g,' equals ').replace(/#ad/g,'hashtag ad'));
const B=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:o.say?noE(o.say):sayS(strip(text))}));
const RV=(text,html,o={})=>B(text,html,Object.assign({},o,{reveal:true}));
const chips=a=>V.chips(a);
const fin=a=>/[.!?]$/.test(String(a).trim())?String(a).trim():String(a).trim()+'.';
const big=s=>`<div class="tv-big" style="font-size:30px">${s}</div>`;
const steps=a=>`<div style="text-align:left;font-size:22px;line-height:1.45;font-family:ui-monospace,Menlo,monospace">${a.map(x=>`<div class="ts">${x}</div>`).join('')}</div>`;
const wrap=h=>h?`<div style="max-width:100%;overflow:auto">${h}</div>`:'';
const askH=ex=>ex.html?wrap(ex.html):big(T.esc(strip(ex.say)));
const other=(key,ex,ok)=>{const g=T.genFor(key);if(!g)return null;let fb=null;for(let i=0;i<80;i++){let w;try{w=g()}catch(e){return null}if(w&&!w.__why&&(!ex||(w.say!==ex.say||w.key!==ex.key)&&A(w)!==A(ex))){if(!ok||ok(w))return w;fb=fb||w}}return fb};
const tapOf=(ex,no)=>{if(!Array.isArray(ex.opts)||ex.opts.length<2||!(ex.ans>=0))return null;
 return{text:`Your turn! ${strip(ex.say)}`,say:sayS(`Your turn! ${strip(ex.say)}`),html:askH(ex),tap:{opts:ex.opts.slice(),ans:ex.ans,no:no||'Not that one. Look at the steps again.'}}};
/* lesson: teach, work one different example right through, then she taps her own */
const les=(key,intro,walk,o={})=>ex=>{const out=intro.slice();if(!ex||ex.__why)return out;
 const W=other(key,ex,o.workOk?w=>o.workOk(w,ex):null);if(W){let w=[];try{w=walk(W)||[]}catch(e){}if(w.length)out.push(B(`Let me show you one. ${strip(W.say)}`,askH(W)),...w)}
 const t=tapOf(ex,o.no);if(t)out.push(t);return out};
const reg=(id,spec)=>{const key='K:code:'+id;if(!has(key))return;T.fix(key,{lesson:les(key,spec.intro,spec.walk,spec),walk:spec.walk,cue:spec.cue,why:spec.why})};
/* a knowledge bank: each question has a think beat (no answer) and a cue (no answer); the reveal is the item's own reason */
const bankWalk=(D,fallThink)=>Q=>{const d=D[strip(Q.say)]||[fallThink,''];const a=A(Q);const r=strip(Q.why||'');
 return[B(d[0],chips(T.choices(Q).map(T.esc))),RV(`${r}${r?' ':''}So the answer is: ${fin(a)}`)]};
const bankCue=(D,fall)=>Q=>{const d=Q&&D[strip(Q.say)];return d&&d[1]||fall};
/* the program lines shown in a question (prog() in code-y36.js) */
const lines=Q=>[...String(Q&&Q.html||'').matchAll(/<div style="padding-left:\d+px">([\s\S]*?)<\/div>/g)].map(m=>noE(strip(m[1].replace(/&nbsp;/g,' '))).replace(/^\d+\s+/,''));
const n0=s=>+((String(s).match(/-?\d+/)||[])[0]);
const upTo=n=>n>4?`1 + 2 + … + ${n}`:Array.from({length:n},(_,i)=>i+1).join(' + ');

/* =================== var: Variables (Year 5) =================== */
const varP=Q=>{const L=lines(Q);let m;if(!L.length)return null;
 if(L[0]==='total = 0')return{t:'sum',n:n0(L[2])};
 if(L[2]==='a = a + b')return{t:'swap',a:n0(L[0]),b:n0(L[1])};
 if(m=/^y = x \+ (\d+)/.exec(L[1]||''))return{t:'snap',x:n0(L[0]),k:+m[1],z:n0(L[2])};
 if(m=/^(\w+) = \w+ ([+−×]) (\d+)/.exec(L[2]||'')){const v=L[0].split(' ')[0],a=n0(L[0]),n=n0(L[1]),op=m[2],b=+m[3];
  const sq=[a];for(let i=0;i<n;i++){const x=sq[i];sq.push(op==='+'?x+b:op==='−'?x-b:x*b)}return{t:op,v,a,n,b,sq}}
 return null};
const varWalk=Q=>{const p=varP(Q);const h=wrap(Q.html);const a=A(Q);
 if(!p)return[B('Write each variable down, and change it after every line and every time round the loop.',h),RV(`${strip(Q.why||'')} So the answer is: ${a}.`,h)];
 if(p.t==='+'||p.t==='−'||p.t==='×'){const {v,a:s,n,b,sq}=p;const verb=p.t==='+'?`add ${b} to`:p.t==='−'?`take ${b} away from`:'double';const sym=p.t==='×'?'× 2':`${p.t} ${b}`;
  const rest=n>2?`turns 2 to ${n}`:'turn 2';
  return[B(`Write ${v} down: it starts at ${s}. Each time round the loop, ${verb} the number in the box NOW, and write the new number down. The loop goes round ${n} times, so you change it ${n} times.${p.t==='×'?' Careful: doubling is not the same as adding 2.':' Careful: do it every time round, not just once.'}`,h),
   B(`Turn 1: ${s} ${sym} = ${sq[1]}. Now do ${rest} yourself, starting from ${sq[1]}.`,h),
   RV(`${v} goes ${sq.join(', ')}. After ${n} turns, ${v} is ${sq[n]}. (Changing it only once would give ${sq[1]}.) So the answer is: ${a}.`,steps([`${v}: ${sq.join(' → ')}`]))]}
 if(p.t==='snap'){const {x,k,z}=p;
  return[B(`Go line by line. Line 1 puts ${x} in x. Line 2 works y out ONCE, using the number that is in x at that moment.`,h),
   B(`Line 3 then puts a new number in x. Does that change the number already in y's box? Nothing tells y to work itself out again.`,h),
   RV(`On line 2, y = ${x} + ${k} = ${x+k}. Line 3 changes only x, so y stays ${x+k}. The trap is ${z} + ${k} = ${z+k}. So the answer is: ${a}.`,h)]}
 if(p.t==='swap'){const {a:x,b:y}=p;
  return[B('Go line by line and write both boxes down after every line. Line 3 is "a = a + b": add the two numbers in the boxes and put the result in a.',h,{say:'Go line by line and write both boxes down after every line. Line 3 says a becomes a plus b: add the two numbers in the boxes and put the result in a.'}),
   B('Now line 4 is "b = a − b". Use the NEW a from line 3, not the one from line 1. Work it out.',h,{say:'Now line 4 says b becomes a take away b. Use the new a from line 3, not the one from line 1. Work it out.'}),
   RV(`a becomes ${x} + ${y} = ${x+y}. Then b = ${x+y} − ${y} = ${x}. ${x>y?`Using the old a by mistake would give ${x} − ${y} = ${x-y}, which is the trap. `:''}So the answer is: ${a}.`,h)]}
 if(p.t==='sum'){const {n}=p;const run=Array.from({length:n+1},(_,i)=>i*(i+1)/2);
  return[B('Write total and count down after every turn. Each turn: first add count to total, THEN add 1 to count.',h),
   B(`Turn 1: total = 0 + 1 = 1, and count becomes 2. Turn 2: total = 1 + 2 = 3, and count becomes 3. Carry on until you have done all ${n} turns.`,h),
   RV(`total goes ${run.join(', ')}. After ${n} turns, total is ${upTo(n)} = ${run[n]}. So the answer is: ${a}.`,h)]}
 return[RV(`${strip(Q.why||'')} So the answer is: ${a}.`,h)]};
reg('var',{intro:[
  B('A variable is a labelled box that holds one value. "score = 6" puts 6 in the box called score. Putting a new value in pushes the old one out.',chips(['score','6']),{say:'A variable is a labelled box that holds one value. Score equals 6 puts 6 in the box called score. Putting a new value in pushes the old one out.'}),
  B('To trace a loop, write the value down, then change it every time round, using the number in the box NOW. Taking away works the same way. Doubling (× 2) doubles the NEW number each time.',steps(['score = 6','repeat 3 times: score = score + 10','score: 6 → 16 → 26 → 36','coins = 5, doubled 3 times: 5 → 10 → 20 → 40']),
   {say:'To trace a loop, write the value down, then change it every time round, using the number in the box now. For example, score starts at 6 and the loop adds 10, three times: 6, 16, 26, 36. Taking away works the same way. Doubling doubles the new number each time: 5, 10, 20, 40.'}),
  B('A line like "y = x + 7" works y out ONCE, using x at that moment. x = 1, y = x + 7, so y is 8. If x changes to 30 later, y is still 8.',steps(['x = 1','y = x + 7 → y is 8','x = 30 → y is still 8']),
   {say:'A line like y equals x plus 7 works y out once, using x at that moment. x is 1, so y is 8. If x changes to 30 later, y is still 8.'}),
  B('With two boxes, use what is in them at that line. a = 2, b = 10, then a = a + b makes a 12, so b = a − b is 12 − 10 = 2. A running total adds each count: total = 0, count = 1; each turn total = total + count, then count goes up by 1: total 1, then 3.',steps(['a = 2, b = 10','a = a + b → a is 12','b = a − b → b is 2','total: 0 → 1 → 3']),
   {say:'With two boxes, use what is in them at that line. Here a is 2 and b is 10. Then a becomes a plus b, which is 12. So b becomes a take away b, 12 take away 10, which is 2. A running total adds each count: total starts at 0 and count at 1. Each turn, total goes up by count, then count goes up by 1: total is 1, then 3.'})],
 walk:varWalk,workOk:(w,ex)=>{const a=varP(w),b=varP(ex);return !!(a&&b&&a.t===b.t)},no:'Not that one. Trace it again, one turn at a time.',
 cue:Q=>{const p=varP(Q);if(!p)return 'Write the variable down and change it after every line.';
  if(p.t==='×')return `Double the NEW number each time round: ${p.n} turns.`;
  if(p.t==='+'||p.t==='−')return `Write ${p.v} down, then change it once for every turn: ${p.n} turns.`;
  if(p.t==='snap')return 'y is worked out on line 2, using x at that moment.';
  if(p.t==='swap')return 'Write a and b down after every line. Line 4 uses the new a.';
  return 'Write total and count down after every turn: add count, then count goes up by 1.'},
 why:T.mcs([
  ['First x is 3. Then y becomes x plus 4. Then x becomes 10. Why is y still 7 at the end?','y was worked out when x was 3, and nothing works it out again',['y always copies the newest x','the computer skips the last line'],'y was worked out as 3 plus 4, which is 7. Changing x afterwards does not change y.'],
  ['First score is 5. Repeat 3 times: score goes up by 2. Ben says score is 7 at the end. What did Ben forget?','the loop adds 2 three times, not once',['score starts at 0','the loop takes 2 away'],'Each time round adds 2: 5, 7, 9, 11. Ben stopped after one turn.'],
  ['First coins is 3. Repeat 2 times: coins is doubled. Why is coins 12 at the end, not 7?','each turn doubles the new number: 3, 6, 12',['each turn adds 2: 3, 5, 7','the loop runs only once'],'Doubling uses the number in the box now: 3 doubled is 6, and 6 doubled is 12. Adding 2 twice would give 7.'],
  ['First a is 4 and b is 3. Then a becomes a plus b. Then b becomes a take away b. Why does b end up as 4?','the last line uses the new a, which is 7',['b never changes','the last line runs first'],'After the third line, a is 7, so b becomes 7 take away 3, which is 4.'],
  ['Why is it called a variable?','the value in it can vary, or change, while the program runs',['it can only hold one letter','its value can never change'],'Vary means change. A variable is a labelled box whose value can change.'],
  ['Why do you write the value down after every turn of the loop?','each turn starts from the number the last turn made',['the computer forgets the first line','it makes the loop run faster'],'Each turn changes the value in the box, and the next turn starts from that new value.']])});

/* =================== io: Inputs, outputs and variables (Year 5) =================== */
const IO={
 'Which is an input device?':['For each choice ask: does it take something IN from you, or give something OUT to you? Think about what you do with each one.','Does it take something in, or give something out?'],
 'Which is an output device?':['For each choice ask: does it give something OUT to you, like pictures or sound? Or does it take something in from you?','Which one gives something out to you?'],
 'A heating system measures how warm the room is with a…':['To measure how warm it is, the heating must take information IN from the room. For each choice ask: does it take information in, or give it out?','Does it take information in, or give it out?'],
 'In a game, "when the space key is pressed, jump". What is the key press?':['Think about which way the information goes. When you press the key, does it go into the game from you, or come out of the game to you?','Which way does the key press go: in or out?'],
 'What is a variable?':['Think of the score in a game. It is stored under a name, and it keeps changing as you play. Which choice describes that?','Think of the score in a game.'],
 'In a game, which is best kept in a variable?':['A variable stores a value that changes. Which of these is a value that keeps changing while you play?','Which one is a value that changes?'],
 'In a burglar alarm, which part is the output?':['An output gives something out to people. Which part notices a burglar? Which part takes in the code you type? Which part makes a noise?','Which part gives something out?'],
 "A tablet's touch screen is…":['A touch screen does more than one job. What does it show you? And what does it notice when your finger touches it?','What does it show you, and what does it feel?'],
 'Which sensor could turn on a light when it gets dark?':['What changes when it gets dark? Which sensor measures that?','What changes when it gets dark?'],
 'What does a microphone do for a computer?':['What do you do into a microphone? Does that go into the computer or come out of it?','What do you do into a microphone?'],
 'A games controller buzzes in your hands. That buzz is…':['You feel the buzz coming from the controller. Is the game giving it out to you, or are you putting it in?','Is the buzz coming out to you, or going in?'],
 'Why give a variable a clear name, like lives?':['Imagine a program full of boxes called a, b and c. Could you tell what each one stores?','Could you tell what a box called "a" stores?'],
 'A step counter in a watch uses which input?':['A step counter has to notice each step you take. What happens to your arm, and the watch, when you walk? Which choice can feel that?','What does the watch feel when you walk?']};
reg('io',{intro:[
  B('Inputs put information INTO a computer: keyboards, mice, microphones and sensors. Outputs let information come OUT of a computer to you: screens, speakers, printers, sirens and motors that move or buzz.',chips(['⌨️ 🖱️ 🎤 🌡️ in','🖥️ 🔊 🖨️ 🚨 out'])),
  B('To sort a device, ask: does it take something in from the world, or give something out to you? Some do both jobs: a headset has speakers that play sound to you (output) and a microphone that takes in your voice (input).',chips(['in?','out?','both?'])),
  B('A sensor is an input that measures something. To pick one, ask what the program needs to know: how warm (temperature sensor), how wet the soil is (moisture sensor), whether something moved (motion sensor), how loud (sound sensor).',chips(['🌡️ warm','💧 wet','🏃 moving','🔊 loud'])),
  B('A variable is a named store for a value that can change while the program runs, like lives or the time left. Give it a clear name, so you know what it stores.',chips(['lives 3','time 20']))],
 walk:bankWalk(IO,'For each choice ask: does it take something in, or give something out?'),no:'Not that one. Does it take something in, or give something out?',
 cue:bankCue(IO,'Does it take something in, or give something out?'),
 why:T.mcs([
  ['Why is a keyboard an input?','it sends the letters you press into the computer',['it has lots of buttons','it is plugged in with a wire'],'Pressing a key puts information into the computer, so the keyboard is an input.'],
  ['Why is a touch screen both an input and an output?','it shows you pictures and also feels where you touch',['it is very big','it is made of glass'],'Showing pictures is an output job, and feeling your finger is an input job.'],
  ['Why does a plant-watering program need a moisture sensor?','it must measure how wet the soil is to decide when to water',['sensors make water','the plant likes to hear it'],'The program needs to know how wet the soil is, and a moisture sensor measures that.'],
  ['Why is the score in a game kept in a variable?','it changes as you play, and a variable stores a value that can change',['variables never change','the score is a kind of screen'],'A variable is a named store for a changing value, and the score keeps changing.'],
  ['Why is a speaker an output?','it gives sound out from the computer to you',['it can hear your voice','it is round'],'Sound comes out of the computer through the speaker, so it is an output.']])});

/* =================== reliable: Is it reliable? (Year 5) =================== */
const RL={
 'How can you check whether a fact online is true?':['One website could be wrong. What would make you more sure: the first site you find, lots of pictures, or several good sites saying the same thing?','One site could be wrong. What makes you more sure?'],
 'Which website is most likely to be reliable about an illness?':['Who knows most about illnesses: doctors and nurses, or someone you cannot name? Does each choice tell you who wrote it?','Who knows most about illnesses?'],
 'A photo shows a shark swimming down a city street. What should you think?':['Could this really happen? Remember, photos can be edited on a computer. What should you do before you believe it or share it?','Can photos be changed?'],
 'What is fake news?':['Think about the word fake: it means not real. So what would fake news be?','What does fake mean?'],
 'An advert says a toy is "the best in the world". This is…':['Can "the best in the world" be checked and proved, or is it what someone thinks? And why would an advert say it?','Can it be proved, or is it what someone thinks?'],
 'What helps you judge if a website is reliable?':['Which of these tells you whether the information is good: who made it and how new it is, or how the page looks?','Does it tell you who made it, or only how it looks?'],
 'Some online encyclopedias can be edited by anyone. So you should…':['If anyone can change a page, could a mistake be on it? Does that mean the whole site is useless, or just that you should be careful?','Could one page have a mistake?'],
 'A headline says "You WON\'T BELIEVE this!!!" to make you click. This is called…':['What is the headline trying to make you do? Look for the word made from that.','What is the headline trying to make you do?'],
 'What is a deepfake?':['The word fake means not real. Which choice is about something made to look real when it is not?','Fake means not real.'],
 'A video star puts "#ad" (hashtag ad) on a post about a product. What does it mean?':['Ad is short for advert. Why do companies make adverts, and what do they give people to show their products?','Ad is short for advert.'],
 'Which is a fact, not an opinion?':['A fact can be checked and proved. An opinion is what someone thinks. Which one could you check in an atlas?','Which one could you check in an atlas?'],
 'Why might a website only tell one side of a story?':['Ask: who made this website, and what do they want you to do? Do they gain if you only hear their side?','Who made it, and what do they want?'],
 'A shocking story is on one unknown website, but no news websites have it. It is probably…':['If something big and shocking really happened, would lots of news websites report it? What does it mean that none of them have it?','Would real big news be on lots of news websites?']};
reg('reliable',{intro:[
  B('Not everything online is true. Photos and videos can be edited. A deepfake is a fake video, picture or voice made with AI to look like a real person. Some sites can be changed by anyone.',chips(['📷✂️','🤖🎭','❓'])),
  B('Fake news is a false story made to look like real news. Clickbait is a headline made to get you to click, like "You won\'t believe this!" A post marked #ad is an advert: a brand paid the person, or gave them something, to show it.',chips(['📰✖️','🖱️❗','#ad']),
   {say:'Fake news is a false story made to look like real news. Clickbait is a headline made to get you to click, like, you won\'t believe this! A post marked hashtag ad is an advert: a brand paid the person, or gave them something, to show it.'}),
  B('Some websites want to persuade you or sell you something, so they only show one side. Ask: who made this, and what do they want? A fact can be checked and proved. An opinion is what someone thinks.',chips(['🤔 who made it?','✔ fact','💭 opinion'])),
  B('To check a page: who wrote it, and when was it updated? Are they experts, like the NHS for health? Do several trustworthy sites agree? Real big news is on lots of news websites.',chips(['👤 who','📅 when','✔ ✔ ✔ agree']))],
 walk:bankWalk(RL,'Ask: who made this, what do they want, and do trustworthy sites agree?'),no:'Not that one. Who made it, and can it be checked?',
 cue:bankCue(RL,'Who made it, what do they want, and can it be checked?'),
 why:T.mcs([
  ['Why should you check a fact on more than one trustworthy website?','one site can be wrong, but several good sites agreeing makes it more likely to be true',['the first site is always an advert','checking makes the internet faster'],'Anyone can make a mistake. If several trustworthy sites say the same thing, the fact is more likely to be right.'],
  ['Why is the NHS website better than a blog with no name for facts about an illness?','it is written and checked by health experts',['it has more pictures','it has brighter colours'],'Experts who know about illnesses write and check it, and you know who they are.'],
  ['Why might a website only tell one side of a story?','it wants you to think something or buy something, so it shows the side that helps it',['websites have room for only one side','the other side is always false'],'A site that wants to persuade or sell leaves out what does not help it.'],
  ['Why is "the best toy in the world" an opinion, not a fact?','it is what someone thinks, and it cannot be checked or proved',['it is written in an advert, so it must be true','toys cannot be the best'],'A fact can be checked and proved. Nobody can prove a toy is the best in the world.'],
  ['Why is a shocking story that no news website reports probably not true?','real big news is reported by lots of news websites',['news websites never report shocking things','shocking stories are always true'],'If it really happened, many news websites would have it. When none do, it is probably made up.']])});

/* =================== respect: Respectful and responsible (Year 5) =================== */
const RP={
 'What is your digital footprint?':['A footprint is a mark you leave behind when you walk. What could you leave behind online that others can find?','A footprint is a mark you leave behind.'],
 'Why use privacy settings?':['Private means just for you, or for the people you choose. What do privacy settings let you choose?','Private means for the people you choose.'],
 'Can you copy a picture from the internet and say you made it?':['Who really made the picture? If you say you made it, is that true? Is it fair to the person who did?','Who really made the picture?'],
 'You delete a post. Is it gone for good?':['Between you posting it and deleting it, other people could see it. What could they do with it in that time?','What could others do before you delete it?'],
 'A group chat keeps leaving one person out on purpose. What do you do?':['Leaving someone out on purpose, again and again, is unkind. How would they feel? What would a good friend do, and who could help?','How would the person left out feel?'],
 'In the UK, which free helpline can children call about worries?':['A helpline is a service set up for people to call about their worries. Which choice is a helpline for children?','Which choice is a helpline for children?'],
 'Should you accept friend requests from people you do not know in real life?':['Online, people can pretend to be someone else. If you have never met them, can you be sure who they are?','Can you be sure who they are?'],
 'Why do many social apps say you must be 13 or older?':['Apps collect personal information about the people who use them. Whose information does the law try hardest to protect?','What does an app collect about you?'],
 'Before you share a photo of a friend, you should…':['The photo shows your friend. How would you feel if someone shared a photo of you without asking?','How would you feel if it was a photo of you?'],
 'A website asks to know your location. What is the safe choice?':['Your location tells people where you are. Is that private? Who should help you decide?','Your location tells people where you are.'],
 'Your friend left their account logged in. Should you post something as a joke?':['If you post on their account, everyone thinks your friend wrote it. Is that fair to them? What would a good friend do?','Would people think your friend wrote it?'],
 'What helps if you have been online for hours?':['After hours of looking at a screen, how do your eyes and body feel? What would help them?','What would help your eyes and body?'],
 'What does copyright mean?':['Copy and right: who has the right to make copies of a picture, song or story?','Who has the right to copy it?']};
reg('respect',{intro:[
  B('Be kind online, and speak up when someone is left out or picked on. Ask before you share a photo of someone, because it shows them. Never use someone else\'s account, even as a joke: log them out and tell them.',chips(['💬❤️','🙋 ask first','🔒'])),
  B('Pictures, songs and stories belong to the person who made them: that is copyright. If you use one, say who made it, and never say you made it yourself.',chips(['🎨 = theirs','© copyright'])),
  B('What you post can stay online: other people may copy, share or screenshot it, even after you delete it. Everything about you online that others can find is your digital footprint. So think before you post.',chips(['📸 screenshot','👣 footprint'])),
  B('Keep yourself safe: use privacy settings to choose who sees what, only connect with people you know in real life, keep your location private, and take breaks. Many apps say you must be 13 or older, because the law protects younger children\'s personal information. If anything worries you, tell a trusted adult, or call Childline free on 0800 1111.',chips(['⚙️ privacy','📍✖️','☎️ 0800 1111']),
   {say:'Keep yourself safe: use privacy settings to choose who sees what, only connect with people you know in real life, keep your location private, and take breaks. Many apps say you must be 13 or older, because the law protects younger children\'s personal information. If anything worries you, tell a trusted adult, or call Childline free, on oh eight hundred, one one, one one.'})],
 walk:bankWalk(RP,'Ask: is it kind, is it fair, and does it keep everyone safe?'),no:'Not that one. Is it kind, fair and safe?',
 cue:bankCue(RP,'Is it kind, is it fair, and does it keep everyone safe?'),
 why:T.mcs([
  ['Why is a deleted post not always gone for good?','someone may have copied, shared or screenshotted it first',['deleting takes a whole year','the app keeps reposting it'],'Other people can save a copy before you delete yours, and deleting yours does not delete theirs.'],
  ['Why should you ask before you share a photo of a friend?','it shows them, so they should choose who sees it',['photos cost money to share','friends never like photos'],'It is their face and their life, so it is their choice.'],
  ['Why is it wrong to say you made a picture you copied from the internet?','it belongs to the person who made it, and saying you made it is not true',['pictures online are always ugly','it makes your tablet slow'],'The person who made it owns it. Pretending it is yours is not honest or fair.'],
  ['Why do many apps say you must be 13 or older?','the law protects younger children\'s personal information',['younger children type too slowly','to sell more phones'],'In the UK the law sets 13 as the age a child can agree to an app using their personal information.'],
  ['Why should you only accept friend requests from people you know in real life?','people online can pretend to be someone they are not',['it is quicker','strangers cannot send messages'],'You cannot see who is really typing, so a stranger could pretend to be anyone.']])});

/* =================== trace: Trace the program (Year 6) =================== */
const trP=Q=>{const L=lines(Q);let m;if(!L.length)return null;
 if(L[2]==='if x is even then'){const x0=n0(L[0]),n=n0(L[1]),k=n0(L[5]);const sq=[x0];for(let i=0;i<n;i++){const x=sq[i];sq.push(x%2===0?x/2:x+k)}return{t:'eo',x0,n,k,sq}}
 if(m=/for each number from 1 to (\d+)/.exec(L[1]||'')){const n=+m[1];const od=[];for(let i=1;i<=n;i++)if(i%2)od.push(i);return{t:'odd',n,od}}
 if(m=/repeat until x > (\d+)/.exec(L[2]||'')){const lim=+m[1],st=n0(L[3]);const sq=[];let x=1;while(x<=lim){x*=st;sq.push(x)}return{t:'until',lim,st,sq}}
 if(L[0]&&L[0].startsWith('a = ')&&/if a > b/.test(L[2]||''))return{t:'big',a:n0(L[0]),b:n0(L[1])};
 if(L[0]==='stars = 0')return{t:'nest',n:n0(L[1]),k:n0(L[2])};
 return null};
const trWalk=Q=>{const p=trP(Q);const h=wrap(Q.html);const a=A(Q);
 if(!p)return[B('Run the program in your head, line by line, writing each variable down every time it changes.',h),RV(`${strip(Q.why||'')} So the answer is: ${a}.`,h)];
 if(p.t==='eo'){const {x0,n,k,sq}=p;const e=x0%2===0;
  return[B(`Each time round, test the NEW x first. Even (it shares into 2 equal groups)? Halve it. Odd? Add ${k}. Write x down after every turn. The loop goes round ${n} times.`,h),
   B(`Turn 1: x is ${x0}, which is ${e?'even, so halve it':`odd, so add ${k}`}: x becomes ${sq[1]}. Now carry on yourself for turns 2 to ${n}, testing the new x each time.`,h),
   RV(`x goes ${sq.join(', ')}. After ${n} turns, x is ${sq[n]}. The usual slip is to forget to test the new x each time. So the answer is: ${a}.`,steps([`x: ${sq.join(' → ')}`]))]}
 if(p.t==='odd'){const {n,od}=p;const all=n*(n+1)/2;
  return[B(`Go through the numbers 1 to ${n}, one at a time. For each one, ask: is it odd? Yes: add it to total. No: skip it.`,h),
   B(`1 is odd, so total = 0 + 1 = 1. 2 is even, so skip it. 3 is odd, so total = 1 + 3 = 4. Carry on up to ${n}.`,h),
   RV(`Only the odd numbers are added: ${od.join(' + ')} = ${od.reduce((s,x)=>s+x,0)}. Adding every number would give ${all}, which is the trap. So the answer is: ${a}.`,h)]}
 if(p.t==='until'){const {lim,st,sq}=p;const c=sq.length;
  return[B(`"Repeat until x > ${lim}" checks before each turn: is x more than ${lim} yet? If not, do a turn: x = x × ${st}, and count goes up by 1. Stop as soon as x is more than ${lim}.`,h,{say:`Repeat until x is more than ${lim} checks before each turn: is x more than ${lim} yet? If not, do a turn: x is multiplied by ${st}, and count goes up by 1. Stop as soon as x is more than ${lim}.`}),
   B(`x starts at 1, which is not more than ${lim}, so turn 1: x = ${st}, count = 1. Now carry on, writing x and count each time, until x is more than ${lim}.`,h,{say:`x starts at 1, which is not more than ${lim}, so turn 1: x is ${st}, and count is 1. Now carry on, writing x and count each time, until x is more than ${lim}.`}),
   RV(`x goes ${sq.join(', ')}. ${sq[c-1]} is more than ${lim}, so the loop stops after ${c} turns, and count is ${c}. Do not forget to count the last turn. So the answer is: ${a}.`,h,{say:`x goes ${sq.join(', ')}. ${sq[c-1]} is more than ${lim}, so the loop stops after ${c} turns, and count is ${c}. Do not forget to count the last turn. So the answer is: ${a}.`})]}
 if(p.t==='big'){const {a:x,b:y}=p;const t=x>y;const m=Math.max(x,y);
  return[B(`Line 3 is a test. Put the numbers in: is ${x} more than ${y}? True: only the then part runs, biggest = a. False: only the else part runs, biggest = b.`,h,{say:`Line 3 is a test. Put the numbers in: is ${x} more than ${y}? If true, only the then part runs: biggest becomes a. If false, only the else part runs: biggest becomes b.`}),
   B('Decide true or false, set biggest, and then do the last line: it doubles biggest. Do not forget that last line.',h),
   RV(`${x} is ${t?'':'not '}more than ${y}, so the test is ${t?'true':'false'} and biggest = ${m}. Then biggest = ${m} × 2 = ${m*2}. So the answer is: ${a}.`,h)]}
 if(p.t==='nest'){const {n,k}=p;
  return[B(`The inside loop adds 1 star, ${k} times. The outside loop runs the WHOLE inside loop, ${n} times.`,h),
   B(`Outside turn 1: the inside loop adds ${k} stars, so stars = ${k}. Outside turn 2: ${k} more, so stars = ${2*k}. Carry on for all ${n} outside turns.`,h),
   RV(`${k} stars, ${n} times: ${n} × ${k} = ${n*k}. Adding ${n} + ${k} = ${n+k} is the trap. So the answer is: ${a}.`,h)]}
 return[RV(`${strip(Q.why||'')} So the answer is: ${a}.`,h)]};
reg('trace',{intro:[
  B('Tracing means running the program in your head, line by line, and writing each variable down every time it changes.',steps(['x = 1','repeat 3 times: x = x × 2','x: 1 → 2 → 4 → 8']),{say:'Tracing means running the program in your head, line by line, and writing each variable down every time it changes. x starts at 1 and is doubled 3 times: 2, 4, 8.'}),
  B('An "if" inside a loop: test the NEW value every time round. x = 6, repeat 3 times: if x is even, halve it, else add 5. 6 is even, so 3. 3 is odd, so 8. 8 is even, so 4.',steps(['x: 6 → 3 → 8 → 4']),
   {say:'An if inside a loop: test the new value every time round. x is 6. Repeat 3 times: if x is even, halve it, else add 5. 6 is even, so 3. 3 is odd, so 8. 8 is even, so 4.'}),
  B('"For each number from 1 to 4, if it is odd, add it to total": 1 is odd, total 1. 2 is even, skip. 3 is odd, total 4. 4 is even, skip. So total is 4.',steps(['1 ✔ total 1','2 skip','3 ✔ total 4','4 skip'])),
  B('"Repeat until x > 10" checks before each turn and stops as soon as the test is true. x = 1, and each turn x = x × 3 and count goes up by 1: x is 3 (count 1), 9 (count 2), 27 (count 3). 27 is more than 10, so it stops with count 3.',steps(['x: 1 → 3 → 9 → 27','count: 0 → 1 → 2 → 3']),
   {say:'Repeat until x is more than 10 checks before each turn and stops as soon as the test is true. x starts at 1, and each turn x is multiplied by 3 and count goes up by 1: x is 3, count 1. 9, count 2. 27, count 3. 27 is more than 10, so it stops with count 3.'}),
  B('If, then, else: put the numbers into the test. a = 9, b = 4: is 9 more than 4? True, so only the then part runs. A loop inside a loop: the inside loop runs all the way through for every turn of the outside one. Repeat 2 times, with repeat 5 times inside: 5 stars, 2 times, is 2 × 5 = 10 stars.',steps(['repeat 2 times:','  repeat 5 times:','    stars = stars + 1','→ 2 × 5 = 10']),
   {say:'If, then, else: put the numbers into the test. Here a is 9 and b is 4: is 9 more than 4? True, so only the then part runs. A loop inside a loop: the inside loop runs all the way through for every turn of the outside one. Repeat 2 times, with repeat 5 times inside: 5 stars, 2 times, is 10 stars.'})],
 walk:trWalk,workOk:(w,ex)=>{const a=trP(w),b=trP(ex);return !!(a&&b&&a.t===b.t)},no:'Not that one. Trace it again, writing each value down.',
 cue:Q=>{const p=trP(Q);if(!p)return 'Write each variable down every time it changes.';
  return p.t==='eo'?'Test the new x every turn: if it is even, halve it; if it is odd, do the else part.'
   :p.t==='odd'?`Go through 1 to ${p.n}: add only the odd numbers.`
   :p.t==='until'?`Write x and count after each turn. Stop as soon as x is more than ${p.lim}.`
   :p.t==='big'?'Put the numbers into the test: true or false? Then do the last line.'
   :'The inside loop runs all the way through for every turn of the outside loop.'},
 why:T.mcs([
  ['First x is 1. Repeat until x is more than 10: x is multiplied by 3, and count goes up by 1. Why is count 3, not 2?','after 2 turns x is 9, which is not more than 10, so it goes round once more',['the loop always runs 3 times','count starts at 1'],'x goes 3, 9, 27. 9 is not more than 10, so a third turn runs. Then 27 is more than 10, so it stops with count 3.'],
  ['A loop of 3 turns has a loop of 4 turns inside it, adding 1 star each time. Why are there 12 stars, not 7?','the inside loop runs all 4 turns for each of the 3 outside turns',['you add the two numbers','the inside loop runs only once'],'4 stars, 3 times: 4 + 4 + 4 = 12.'],
  ['First x is 5. Repeat 2 times: if x is even, halve it, else add 3. Why does x end at 4, not 11?','you test the new x each time: 5 is odd so it becomes 8, then 8 is even so it is halved',['you always add 3','you only test x once, at the start'],'5 is odd, so add 3: 8. 8 is even, so halve it: 4. Adding 3 both times would give 11.'],
  ['For each number from 1 to 6, if it is odd, add it to total. Why is total 9, not 21?','only the odd numbers 1, 3 and 5 are added',['the even numbers are added twice','total starts at 9'],'1 + 3 + 5 = 9. Adding every number from 1 to 6 would give 21.'],
  ['First a is 3 and b is 8. If a is more than b, biggest is a, else biggest is b. Then biggest is doubled. Why is the answer 16?','3 is not more than 8, so the else part runs: biggest is 8, and 8 doubled is 16',['the then part always runs','biggest is the two numbers added together'],'The test is false, so only the else part runs, and then the last line doubles it.'],
  ['Why do you write each variable down as you trace?','so you always use its newest value on the next line',['so the program runs faster','because the computer cannot count'],'Each line uses the values as they are at that moment, so you need to know the newest ones.']])});

/* =================== debug2: Find the bug line (Year 6) =================== */
const dbP=Q=>{const s=strip(Q&&Q.say||'');const g=(/The program should (.*)\. Which line has the bug\?/.exec(s)||[])[1]||'';const L=lines(Q);const ln=n0(A(Q));const bad=L[ln-1]||'';let m;
 const base={goal:g,L,ln,bad,why:strip(Q&&Q.why||'')};
 if(m=/say the numbers 1 to (\d+)/.exec(g))return Object.assign(base,{t:'count',N:+m[1]});
 if(/draw a square/.test(g))return Object.assign(base,{t:'square'});
 if(m=/add up the numbers 1 to (\d+)/.exec(g))return Object.assign(base,{t:'total',N:+m[1]});
 if(m=/score of (\d+) or more/.exec(g))return Object.assign(base,{t:'score',P:+m[1]});
 if(/traffic light/.test(g))return Object.assign(base,{t:'traffic'});
 return Object.assign(base,{t:'?'})};
const dbDoes=p=>{const b=p.bad;
 if(p.t==='count')return /count = 0/.test(b)?`it would say 0 to ${p.N-1}`:/repeat/.test(b)?`it would say only 1 to ${p.N-1}`:'it would say 1, 3, 5 and so on';
 if(p.t==='square')return /repeat 3/.test(b)?'it would draw only 3 sides':/60/.test(b)?'the corners would not be right angles, so it would not make a square':'the robot would move but draw nothing';
 if(p.t==='total'){const S=p.N*(p.N+1)/2;return /total = 1/.test(b)?`total would end at ${S+1}, not ${S}`:/n \+ 2/.test(b)?'it would add 1, 3, 5 and so on':`total would only count the turns and end at ${p.N}`}
 if(p.t==='score')return /Keep trying/.test(b)?'every score would get "Keep trying"':/>/.test(b)&&!/≥/.test(b)?`a score of exactly ${p.P} would get "Keep trying"`:`a score of ${p.P} would get "Keep trying"`;
 if(p.t==='traffic')return 'it would show '+p.L.filter(l=>/^set the light to/.test(l)).map(l=>l.replace('set the light to ','')).join(', then ');
 return ''};
const dbCheck=p=>p.t==='count'?`Run it in your head and say the numbers it would say. Ask three things: does count start at 1? Does it go up by 1 each time? Does the loop repeat ${p.N} times? The line that fails is the bug.`
 :p.t==='square'?'A square needs the pen down to draw, 4 sides, and a right-angle turn (90°) at each corner. Check each line for one of these.'
 :p.t==='total'?`Run it in your head: total should end as ${upTo(p.N)}. Ask: does total start at 0? Does n start at 1 and go up by 1? Does each turn add n?`
 :p.t==='score'?`Test it with a score of exactly ${p.P}: it should get "Well done!". Then try a lower score: it should get "Keep trying". Follow each one through the test and the two messages.`
 :p.t==='traffic'?'Say the right order: red, red and amber, green, amber. Now read only the "set the light" lines, in order. Where does it first go wrong?'
 :'Run it in your head, one line at a time. Which line first stops the goal happening?';
const dbWalk=Q=>{const p=dbP(Q);const h=wrap(Q.html);const a=A(Q);const d=dbDoes(p);
 return[B(`The goal: ${p.goal}. Read the lines from the top and ask of each one: does this line do what the goal needs?`,h),B(dbCheck(p),h),
  RV(`${p.why.replace(/\.$/,'')}. ${d?'As it is, '+d+'. ':''}So the answer is: ${a}.`,h)]};
reg('debug2',{intro:[
  B('To find a bug, read the goal first. Then run the program in your head, line by line from the top, and check each line against the goal. The first line that does not do what the goal needs is the bug.',chips(['goal','line 1 ✔','line 2 ✔','line 3 ✖'])),
  B('Counting bugs: a counter that starts at the wrong number, adds the wrong amount, or repeats the wrong number of times. Goal: say 1 to 3. "count = count + 3" would say 1, 4, 7, so that line is the bug.',steps(['count = 1 ✔','repeat 3 times: ✔','  say count ✔','  count = count + 3 ✖ → 1, 4, 7']),
   {say:'Counting bugs: a counter that starts at the wrong number, adds the wrong amount, or repeats the wrong number of times. Goal: say 1 to 3. If count goes up by 3, it would say 1, 4, 7, so that line is the bug.'}),
  B('Drawing and order bugs: a square needs the pen down, 4 sides and turns of 90°. A UK traffic light goes red, red and amber, green, amber, so check the colours are in that order.',chips(['✏️ pen down','4 sides','90°','🔴 → 🔴🟠 → 🟢 → 🟠'])),
  B('Test bugs: ≥ means "more than or equal to", so "score ≥ 10" is true for 10 and more. > means just "more than", so "score > 10" is false for exactly 10. Check the number in the test, and that the then part gives the right message.',chips(['10 ≥ 10 ✔','10 > 10 ✖']),
   {say:'Test bugs: the sign with a line under it means more than or equal to, so score more than or equal to 10 is true for 10 and more. The plain sign means just more than, so score more than 10 is false for exactly 10. Check the number in the test, and that the then part gives the right message.'})],
 walk:dbWalk,workOk:(w,ex)=>{const a=dbP(w),b=dbP(ex);return a.t!==b.t},no:'Not that one. Check each line against the goal again.',
 cue:Q=>{const p=dbP(Q);return p.t==='count'?'Check: does count start at 1, go up by 1, and repeat the right number of times?'
  :p.t==='square'?'A square: pen down, 4 sides, turns of 90°.'
  :p.t==='total'?'Check: total starts at 0, n goes up by 1, and each turn adds n.'
  :p.t==='score'?`Try a score of exactly ${p.P}: which message should it get?`
  :p.t==='traffic'?'Red, red and amber, green, amber: read the colours in order.':'Check each line against the goal, from the top.'},
 why:T.mcs([
  ['Why do you read the goal before you check the lines?','you can only tell a line is wrong if you know what it should do',['the goal is where the bug always is','reading the goal makes the program faster'],'A bug is a line that does not do what the goal needs, so you need the goal to spot it.'],
  ['The goal is to say 1 to 5. The program says 1, 3, 5, 7, 9. What kind of bug is it?','it adds the wrong amount each time',['it starts at the wrong number','it repeats the wrong number of times'],'It starts at 1 and says 5 numbers, but goes up by 2 instead of 1.'],
  ['A square program says: repeat 4 times, forward 5, turn right 60 degrees. Why is that a bug?','a square has right angles, so each turn must be 90 degrees',['a square has 3 sides','the sides must be 60 long'],'Each corner of a square is a right angle, 90 degrees, so the turn must be 90 degrees.'],
  ['The goal is to say "Well done!" for a score of 10 or more. The test is "if score is more than 10". Which score shows the bug?','10',['15','3'],'10 is not more than 10, so a score of exactly 10 wrongly gets "Keep trying". 15 and 3 get the right message.'],
  ['Why check the lines from the top, one at a time?','each line changes what happens next, so you find the first thing that goes wrong',['the bug is always on line 1','the bottom lines never matter'],'Running it in order, like the computer does, shows where it first goes wrong.'],
  ['A traffic light program shows red, then green. What is missing in between?','red and amber together',['amber on its own','nothing, that is right'],'A UK traffic light goes red, red and amber, green, amber.']])});
})();
