/* audit 7 Dec 2026: fixes for the units in packet computing-dt-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Robot Garden (code): safe2 (Year 3), ifgrid, cond, search, netsvc (Year 4).
   Every lesson teaches every kind of question its bank asks, works one example that is not the one she taps, and ends with her tap.
   Walk-throughs are about THIS question: the first miss stops one step short, the reveal gives the answer and the reason.
   The hint strip is one short cue for this question that never holds the answer. Speech never reads emoji or maths signs. */
(function(){const T=TEACH,V=T.v,strip=T.strip,A=T.A;
if(!window.LK||!LK.LANDS.code)return;
const has=k=>!!T.U[k];
const noE=s=>String(s||'').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍⃣]/gu,'').replace(/[→↻✔✖]/g,' ').replace(/\s+([.,!?:;])/g,'$1').replace(/\s+/g,' ').trim();
/* signs said in words, so a UK voice never reads "greater than or equal to" or skips the sign */
const sayS=s=>noE(String(s).replace(/(\d)\s*≥\s*(\d)/g,'$1 is more than or equal to $2').replace(/(\d)\s*>\s*(\d)/g,'$1 is more than $2').replace(/(\d)\s*<\s*(\d)/g,'$1 is less than $2'));
const B=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:o.say?noE(o.say):sayS(strip(text))}));
const RV=(text,html,o={})=>B(text,html,Object.assign({},o,{reveal:true}));
const chips=a=>V.chips(a);
const fin=a=>/[.!?]$/.test(String(a).trim())?String(a).trim():String(a).trim()+'.';
const big=s=>`<div class="tv-big" style="font-size:30px">${s}</div>`;
const steps=a=>`<div style="text-align:left;font-size:22px;line-height:1.45">${a.map(x=>`<div class="ts">${x}</div>`).join('')}</div>`;
const wrap=h=>h?`<div style="max-width:100%;overflow:auto">${h}</div>`:'';
const askH=ex=>ex.html?wrap(ex.html):big(T.esc(strip(ex.say)));
const other=(key,ex,ok)=>{const g=T.genFor(key);if(!g)return null;for(let i=0;i<60;i++){let w;try{w=g()}catch(e){return null}if(w&&!w.__why&&(!ex||(w.say!==ex.say||w.key!==ex.key)&&A(w)!==A(ex))&&(!ok||ok(w)))return w}return null};
const tapOf=(ex,no)=>{if(!Array.isArray(ex.opts)||ex.opts.length<2||!(ex.ans>=0))return null;
 return{text:`Your turn! ${strip(ex.say)}`,say:noE(`Your turn! ${strip(ex.say)}`),html:askH(ex),tap:{opts:ex.opts.slice(),ans:ex.ans,no:no||'Not that one. Look at the steps again.'}}};
/* lesson: teach, work one different example right through, then she taps her own */
const les=(key,intro,walk,o={})=>ex=>{const out=intro.slice();if(!ex||ex.__why)return out;
 const W=other(key,ex,o.workOk);if(W){let w=[];try{w=(o.work||walk)(W)||[]}catch(e){}if(w.length)out.push(B(`Let me show you one. ${strip(W.say)}`,askH(W)),...w)}
 const t=tapOf(ex,o.no);if(t)out.push(t);return out};
const reg=(id,spec)=>{const key='K:code:'+id;if(!has(key))return;T.fix(key,{lesson:les(key,spec.intro,spec.walk,spec),walk:spec.walk,cue:spec.cue,why:spec.why})};
/* a knowledge bank: each question has a think beat (no answer) and a cue (no answer); the reveal is the item's own reason */
const bankWalk=(D,fallThink)=>Q=>{const d=D[strip(Q.say)]||[fallThink,''];const a=A(Q);const r=strip(Q.why||'');
 return[B(d[0],chips(T.choices(Q).map(T.esc))),RV(`${r}${r?' ':''}So the answer is: ${fin(a)}`)]};
const bankCue=(D,fall)=>Q=>{const d=Q&&D[strip(Q.say)];return d&&d[1]||fall};

/* =================== safe2: The internet and staying safe (Year 3) =================== */
const SAFE={
 'Someone keeps sending you unkind messages. What should you do?':['Think it through. Would replying help, or make it worse? If you delete the messages, how could a grown-up see what happened?','Think: what would help a grown-up sort it out?'],
 'What is cyberbullying?':['Split the word. Cyber is a word for computers, phones and tablets. Now think: what does a bully do? Put the two ideas together.','Cyber means computers and phones. What does a bully do?'],
 'Which is the strongest password?':['A strong password is one nobody can guess. Could someone guess your name? Is a word like "password" one of the first things a guesser would try?','Which would be hardest for someone else to guess?'],
 'A friend asks for your password. What do you say?':['A password is like the key to your house. If a friend had it, they could get into your account, or pass it on by mistake. Who should know it?','A password is like the key to your house.'],
 'How can you report something upsetting on an app or website?':['Would an angry comment make things better or worse? Would showing your class help, or spread it further? Look for the choice that gets you help.','Which choice gets you help without spreading it?'],
 'Is everything people say about themselves online true?':['Online you cannot see who is really typing. Could a grown-up type that they are 9 years old?','Can you see who is really typing?'],
 'Before you post a comment, what should you ask yourself?':['Online words can hurt just as much as words said out loud. Which question checks that your comment is kind?','Words online hurt just as much as spoken ones.'],
 'Someone online asks you to keep your chat secret from your parents. What do you do?':['Your grown-ups are there to keep you safe. Why would someone want them not to know? Is that a safe person?','Should a safe person ask you to hide things from your grown-ups?'],
 'Which of these is personal information?':['Personal information is anything that could help a stranger find you or contact you. Could knowing your favourite food help someone find you?','Which could help a stranger find you?'],
 'A video is going round of someone being laughed at. What is the right thing to do?':['How would the person in the video feel? Every time it is shared, more people see it.','How would the person in the video feel?'],
 'Why log out of your account on a shared computer?':['On a shared computer, the next person sits down at your screen. If you are still logged in, what could they do?','What could the next person do if you stay logged in?'],
 'A player in an online game asks to meet you. What do you do?':['You cannot be sure who someone online really is, however friendly they seem. What keeps you safe?','Do you really know who they are?'],
 'Which of these could you share online, with a grown-up\'s OK?':['Check each one: could it help a stranger find you, or get into your account?','Could it help a stranger find you or get into your account?']};
reg('safe2',{intro:[
  B('Keep your personal information private: your full name, address, school and phone number. It could help a stranger find you. A picture you drew is fine to share with a grown-up\'s OK, as long as it does not show those things.',chips(['🏠✖️','🏫✖️','📞✖️','🖍️✔️'])),
  B('People online can pretend to be someone else. So never meet someone you only know online, and never keep secrets from your grown-ups. A safe person never asks you to.',chips(['🎭','🤝✖️','🤫✖️'])),
  B('A password is like the key to your house: keep it secret, even from friends. Only you and your grown-ups should know it. A strong password is long and hard to guess, like three random words and a number. On a shared computer, log out when you finish.',chips(['🔑','🤫','🚪 log out'])),
  B('Be kind online. Before you post, ask: would I say this to their face? Being unkind to someone again and again using phones, tablets or computers is cyberbullying. Never share things that laugh at someone.',chips(['💬❤️','🚫😂'])),
  B('If anything online worries or upsets you: stop, do not reply, keep the messages as proof, use the report button and tell a trusted adult.',chips(['🛑','🚩 report','🧑‍🏫 tell']))],
 walk:bankWalk(SAFE,'Check each choice: does it keep you and others safe and happy?'),no:'Not that one. Which choice keeps you safe?',
 cue:bankCue(SAFE,'Which choice keeps you safe and is kind?'),
 why:T.mcs([
  ['Why should you keep your password secret, even from a good friend?','Anyone who knows it can get into your account as you',['Friends always forget passwords','A password stops working if you say it'],'A password is like a key: whoever has it can get in and pretend to be you.'],
  ['Why should you keep unkind messages instead of deleting them?','They show a trusted adult what happened',['So you can reply to them later','They make your tablet faster'],'The messages are proof, so a grown-up can see what happened and help stop it.'],
  ['Why is three random words and a number a strong password?','It is long and hard to guess',['It is easy for your friends to guess','It has your name in it'],'Long passwords made of random words take a guesser far too long to find.'],
  ['Why should you never meet someone you only know online?','People online can pretend to be someone they are not',['Parks are closed to online friends','They might be late'],'You cannot see who is really typing, so a stranger could pretend to be a child.'],
  ['Why should you not share a video of someone being laughed at?','Every share spreads the unkindness to more people',['Videos use up the battery','It might not be funny enough'],'The more it is shared, the more people laugh at them, and the more it hurts.'],
  ['Why is your home address personal information?','It could help a stranger find you',['It is too long to type','Everyone already knows it'],'Personal information is anything that could help a stranger find you or contact you.']])});

/* =================== ifgrid: If the way is blocked (Year 4) =================== */
const igN=Q=>Q&&Q.ig?Q.ig.N:(+(/repeat (\d+) times/.exec(strip(Q&&Q.html||''))||[])[1]||0);
const igTrace=g=>RV(`${g.trace.join('. ')}. That is all ${g.N} goes, so it stops on ${g.end}.`,steps(g.trace.map(T.esc)),{say:`${g.trace.join('. ')}. That is all ${g.N} goes, so it stops on ${g.end}.`});
const igWalk=Q=>{const g=Q.ig;const h=wrap(Q.html);
 if(!g)return[B('Put your finger on the robot. Each go, look at the square ahead: rock or edge means turn right and stay put; clear means move one square. Count every go, turns too.',h),RV(`${strip(Q.why||'')} So the answer is: ${A(Q)}.`,h)];
 return[B(`Put your finger on the robot and see which way its arrow points. Each go, look at the square ahead. Rock or edge: turn right and stay on the same square. Clear: move one square. The usual slip is to forget that a turn uses up one of the ${g.N} goes.`,h),
  B(`${g.trace[0]}. Now you carry on, one go at a time, until you have done all ${g.N} goes.`,h),igTrace(g)]};
const igWork=W=>[B(`Finger on the robot. ${W.ig.N} goes. Each go: look ahead, then turn or move.`,wrap(W.html)),igTrace(W.ig)];
reg('ifgrid',{intro:[
  B('An "if" lets a program decide. Each time round the loop, the robot looks at the square just in front of it. If a rock or the edge is there, it turns right and stays on its square. Else it moves forward one square.',chips(['if 🪨 or edge → ↻ turn right','else → move forward']),{say:'An if lets a program decide. Each time round the loop, the robot looks at the square just in front of it. If a rock or the edge is there, it turns right and stays on its square. Else it moves forward one square.'}),
  B('Each time round the loop is one go, and a go is a turn OR a move, never both. So a turn uses up a go. Count the goes on your fingers until you reach the repeat number, then stop.',chips(['go = turn or move','count every go']),{say:'Each time round the loop is one go, and a go is a turn or a move, never both. So a turn uses up a go. Count the goes on your fingers until you reach the repeat number, then stop.'})],
 walk:igWalk,work:igWork,workOk:w=>!!w.ig,no:'Not that one. Count every go again, turns too.',
 cue:Q=>{const n=igN(Q);return `Count ${n?'all '+n:'every'} goes, turns too. Rock or edge ahead: turn right and stay put. Clear: move one square.`},
 why:T.mcs([
  ['A rock is right in front of the robot. What does the if-else make it do on this go?','turn right and stay on the same square',['jump over the rock','move forward onto the rock'],'The test "rock or edge ahead?" is true, so only the then part runs: turn right. Turning does not move the robot.'],
  ['Repeat 4 times. On go 1 the robot turns. On goes 2, 3 and 4 the way is clear. How many squares does it move?','3',['4','5'],'The turn used up go 1, so only 3 goes were left for moving.'],
  ['Why must you count a turn as one of the goes?','each go runs only one part: turn or move',['turning takes longer than moving','the robot moves while it turns'],'One go round the loop runs either the then part (turn) or the else part (move), never both.'],
  ['The square in front of the robot is clear. Which part of the if-else runs?','the else part: move forward',['the then part: turn right','both parts'],'The test "rock or edge ahead?" is false, so only the else part runs.']])});

/* =================== cond: If, then, else (Year 4) =================== */
const CMC={
 'An if-else instruction runs…':['The test is either true or false, never both at once. True picks the then part, false picks the else part. So how many parts can run?','Can a test be true and false at the same time?'],
 'Choosing what to do depending on a test is called…':['A loop doing things again is called repetition. A variable is a labelled box that holds a value. Which word means choosing?','Repetition means a loop. What is the word for choosing?'],
 'Which is a question a program can test?':['A program can only test things that are true or false. Can a computer check how you feel? Can it check a number?','A program tests things that are true or false.'],
 'What does the symbol > mean?':['Look at the sign: one side is open wide, the other is a point. The open side faces the bigger number. In 7 > 3, which number is bigger?','The open side faces the bigger number.']};
const CMCsay={'What does the symbol > mean?':'Look at the sign: one side is open wide, the other is a point. The open side faces the bigger number. In 7, sign, 3, which number is bigger?'};
const condQ=Q=>{const m=/^cd(.*)$/.exec(Q&&Q.key||'');return m?m[1]:''};
const condParse=q=>{let m;
 if(m=/temperature > (\d+).* is (\d+)\./.exec(q))return{v:+m[2],lim:+m[1],op:'>'};
 if(m=/score ≥ (\d+).* is (\d+)\./.exec(q))return{v:+m[2],lim:+m[1],op:'≥'};
 if(m=/light level < (\d+).* is (\d+)\./.exec(q))return{v:+m[2],lim:+m[1],op:'<'};
 if(m=/speed > (\d+).* at (\d+)\./.exec(q))return{v:+m[2],lim:+m[1],op:'>'};
 if(m=/number is even.*The number is (\d+)\./.exec(q))return{v:+m[1],op:'even'};
 if(m=/dice shows 6.*The dice shows (\d+)\./.exec(q))return{v:+m[1],lim:6,op:'six'};
 if(m=/lives = 0.*Lives = (\d+)\./.exec(q))return{v:+m[1],lim:0,op:'zero'};
 return null};
const OPW={'>':'more than','<':'less than','≥':'more than or equal to'};
const condTest=c=>c.op==='even'?c.v%2===0:c.op==='six'?c.v===6:c.op==='zero'?c.v===0:c.op==='>'?c.v>c.lim:c.op==='<'?c.v<c.lim:c.v>=c.lim;
const condAsk=c=>c.op==='even'?`Can ${c.v} be shared into two equal groups?`:c.op==='six'?`Does the dice show 6? It shows ${c.v}.`:c.op==='zero'?`Is lives exactly 0? Lives is ${c.v}.`:`Is ${c.v} ${OPW[c.op]} ${c.lim}?`;
const condTip=c=>c.op==='even'?`Share ${c.v} counters into two piles in your head. Are any left over?`
 :c.op==='≥'?'≥ means "more than or equal to", so if the two numbers are the same, the test is true.'
 :c.op==='>'?'> means "more than". Careful: if the two numbers are the same, "more than" is false.'
 :c.op==='<'?'< means "less than". Careful: if the two numbers are the same, "less than" is false.'
 :c.op==='six'?'Only a 6 makes this test true.':'Only exactly 0 makes this test true.';
const condTipSay=c=>c.op==='≥'?'The sign with a line under it means more than or equal to, so if the two numbers are the same, the test is true.'
 :c.op==='>'?'The sign means more than. Careful: if the two numbers are the same, more than is false.'
 :c.op==='<'?'The sign means less than. Careful: if the two numbers are the same, less than is false.':condTip(c);
const condWalk=Q=>{const q=condQ(Q),c=q&&condParse(q);const h=wrap(Q.html);const a=A(Q);
 if(!c){const k=strip(Q.say);const d=CMC[k]||['Think back to the lesson: a test is true or false, and only one part of if-else runs.',''];
  return[B(d[0],chips(T.choices(Q).map(T.esc)),CMCsay[k]?{say:CMCsay[k]}:{}),RV(`${strip(Q.why||'')} So the answer is: ${fin(a)}`,'',{say:`${sayS(strip(Q.why||'')).replace(/7 > 3/g,'7, sign, 3')} So the answer is: ${fin(a)}`})]}
 const t=condTest(c);
 const res=c.op==='even'?`${c.v} ${t?'shares':'does not share'} into two equal groups with none left over, so it is ${t?'':'not '}even`
  :c.op==='six'?`It shows ${c.v}, which is ${t?'':'not '}6`:c.op==='zero'?`Lives is ${c.v}, which is ${t?'':'not '}exactly 0`
  :`${c.v} is ${t?'':'not '}${OPW[c.op]} ${c.lim}`;
 return[B(`Put the number into the test and ask it out loud: "${condAsk(c)}" ${condTip(c)}`,h,{say:`Put the number into the test and ask it out loud. ${condAsk(c)} ${condTipSay(c)}`}),
  B('Now decide: true or false? True means only the then part runs. False means only the else part runs. Never both.',h),
  RV(`${res}. So the test is ${t?'true':'false'} and only the ${t?'then':'else'} part runs: ${fin(a)}`,h)]};
reg('cond',{intro:[
  B('If, then, else: the program checks a test, called a condition, that is either true or false. True: only the "then" part runs. False: only the "else" part runs. Choosing which part runs is called selection.',chips(['if true → then','if false → else'])),
  B('Signs in tests: > means more than (7 > 3). < means less than (3 < 7). The open side faces the bigger number. ≥ means more than or equal to, so 10 ≥ 10 is true. = means exactly the same.',chips(['7 > 3','3 < 7','10 ≥ 10 ✔']),
   {say:'Signs in tests. The more-than sign means more than: 7 is more than 3. The less-than sign means less than: 3 is less than 7. The open side faces the bigger number. The sign with a line under it means more than or equal to, so 10 is more than or equal to 10 is true. The equals sign means exactly the same.'}),
  B('A program can only test things that are true or false, like "is the score more than 10?" or "is the number even?" (Even numbers share into two equal groups with none left over.) To run it in your head: put the number in, ask the test out loud, answer true or false, then follow only that part.')],
 walk:condWalk,workOk:w=>!!condParse(condQ(w)),no:'Not that one. Put the number into the test again.',
 cue:Q=>{const c=condParse(condQ(Q));if(!c){const d=Q&&CMC[strip(Q.say)];return d?d[1]:'A test is true or false, and only one part of if-else runs.'}
  return c.op==='even'?'Share the number into two equal groups: any left over?':c.op==='≥'?'Put the number in: is it more than or equal to the limit? Equal counts as true.':c.op==='>'?'Put the number in: is it more than the limit? Equal is not more.':c.op==='<'?'Put the number in: is it less than the limit? Equal is not less.':'Put the number in: is the test true or false? Only that part runs.'},
 why:T.mcs([
  ['A program says: if score is more than or equal to 10, say "You win!", else say "Try again". The score is exactly 10. What happens, and why?','it says "You win!" because 10 is equal to 10, and "or equal to" counts',['it says "Try again" because 10 is not more than 10','it says both, because it is a draw'],'More than or equal to is true when the numbers are the same, so the then part runs.'],
  ['Why does only one part of an if-else ever run?','the test is either true or false, never both',['the computer gets tired after one part','the else part is always skipped'],'True runs the then part, false runs the else part, and a test cannot be both.'],
  ['A program says: if temperature is more than 20, say "Sun hat", else say "Coat". The temperature is 20. Why does it say "Coat"?','20 is not more than 20, it is equal',['20 is more than 20','the else part always runs'],'More than means bigger. 20 is the same as 20, so the test is false and the else part runs.'],
  ['Why is "is the score more than 10?" a test a program can use?','it can only be true or false',['it is a long question','it is a polite question'],'A program needs a test with a true or false answer to choose which part to run.'],
  ['Why is choosing which part of a program runs called selection?','the program selects, or picks, one part to run',['it repeats the part again and again','it stores a value in a box'],'To select means to pick. Repeating is repetition; storing a value uses a variable.']])});

/* =================== search: Searching well (Year 4) =================== */
const SRCH={
 'Which search is best to find out how tall giraffes grow?':['Pick only the words that matter: the animal, and the thing you want to know about it. Is one word enough? Do you need a whole sentence?','Use a few important words: the thing and what you want to know.'],
 'What are keywords in a search?':['Key here means most important, like the key part of a story. What do you put into a search box?','Key means most important.'],
 'Some results say "Ad" or "Sponsored". Why are they there?':['Think about adverts on TV or at a bus stop. Who chooses to put them there, and why?','What is an advert, and who puts it there?'],
 'How does a search engine choose the order of results?':['When you search, which pages would you want to see first: ones that start with A, or ones that help you most?','Which pages would you want to see first?'],
 'Is the first search result always true?':['Who makes web pages? Can a person make a mistake? What could you do to be sure?','Can a web page be wrong?'],
 'What does a search engine do?':['A search engine is a tool you type words into. What do you get back: a list of what?','What do you get back after a search?'],
 'How can you search for an exact phrase?':['In writing, which marks show someone\'s exact words?','Which marks show exact words in writing?'],
 'You search "bat" and get cricket bats, not the animal. What do you do?':['The search engine cannot tell which bat you mean. How could you tell it more?','How can you tell the search engine more?'],
 'Why might two people get different results for the same search?':['Think about searching "parks near me". Would someone in Leeds want the same parks as someone in Brighton?','Think about a search like "parks near me".'],
 'What is the home page of a website?':['Think of a website like a house: home is where you start. Which page do you land on first?','Where does a website start?'],
 'Which is the best way to search for a recipe for pancakes?':['Use the thing and what you want about it. Is one word enough? Do you need a whole sentence?','Use a few important words: the thing and what you want.'],
 'A search for "Brighton weather" shows a box with tomorrow\'s forecast. Where did the search engine get it?':['Can a search engine look at the sky, or guess tomorrow? Where could it find a forecast that someone has already made?','Where could it find a forecast someone has made?']};
reg('search',{intro:[
  B('Search with a few important keywords, not a whole sentence. "hedgehog food" works better than "what do hedgehogs like to eat please". One word, like "animals", is too vague.',chips(['hedgehog','food'])),
  B('If the results are wrong, add a keyword to make it more exact: "bat animal". Speech marks keep an exact phrase together: "Old King Cole".',chips(['bat → bat animal','"exact phrase"'])),
  B('A search engine looks through its huge list of web pages for your keywords, then ranks them: the most useful first, judged by how well they match and how many other sites link to them. Where you are and what you searched before can change the results. Answer boxes, like the weather, come from other websites and services. A website\'s home page is its main front page.',chips(['🔎','1️⃣ 2️⃣ 3️⃣'])),
  B('Results marked "Ad" or "Sponsored" are there because a company paid. Any page can be wrong, so check important facts on two or three good websites.',chips(['Ad = paid','✔ ✔ ✔ check']),{say:'Results marked Ad or Sponsored are there because a company paid. Any page can be wrong, so check important facts on two or three good websites.'})],
 walk:bankWalk(SRCH,'Think back to the lesson: few keywords, check facts, adverts are paid for.'),no:'Not that one. Think about what a search engine does.',
 cue:bankCue(SRCH,'Think about how a search engine finds and ranks pages.'),
 why:T.mcs([
  ['Why does "hedgehog food" work better than "what do hedgehogs like to eat please"?','the search engine looks for important words, and extra words get in the way',['search engines can only read two words','short searches use less electricity'],'Keywords are what the search engine matches in web pages. Words like "please" and "what" do not help it.'],
  ['Why should you check a fact on more than one website?','any website can be wrong, and good websites should agree',['the first website is always an advert','checking makes the internet faster'],'Anyone can make a web page. If two or three good sites say the same, the fact is more likely to be right.'],
  ['Why is a result marked "Ad" not always the best answer?','a company paid for it to be shown',['adverts are always wrong','adverts are made by children'],'It is at the top because someone paid, not because it fits your search best.'],
  ['Why do speech marks help when you search for "Old King Cole"?','they keep those words together, in that order',['they make the search louder','they hide the words'],'Speech marks tell many search engines to find the exact phrase.'],
  ['Why might your results be different from a friend\'s?','search engines use things like where you are and what you searched before',['the internet gives older children better results','your friend typed more slowly'],'Search engines try to give each person useful results, so location and history change them.']])});

/* =================== netsvc: Internet services (Year 4) =================== */
const NET={
 'Which uses the internet to let you see and talk to someone far away?':['Which one needs the internet, and lets you see a face and hear a voice at the same time?','Which one sends a face and a voice?'],
 'Watching a film online while the data keeps arriving, bit by bit, is called…':['Think of water flowing along a river: it keeps coming while you watch. Printing and scanning are about paper.','Think of water that keeps flowing.'],
 'Saving your work "in the cloud" means…':['"The cloud" is just a nickname. Can your work really float in the sky? Think about where the internet keeps things.','"The cloud" is a nickname. Where does the internet keep things?'],
 'What do you need to send someone an email?':['A letter needs something written on the envelope so it reaches the right home. What does an email need?','What tells an email where to go?'],
 'Which symbol is in every email address?':['Picture a grown-up\'s email address. Which sign sits between the name and the rest?','Picture a grown-up\'s email address.'],
 'Several pupils edit the same shared document from home. What is this?':['Lots of pupils, one document, all at once, from different homes. Are they copying? Are they watching a film?','They each add to the same document.'],
 'How do online maps know where the traffic jams are?':['Map makers cannot drive every road every minute. What do lots of drivers carry that knows where it is?','What do drivers carry that knows where it is?'],
 'A school network lets pupils…':['A network joins computers together. What could joined-up computers share?','What can joined-up computers share?'],
 'What is downloading?':['Down means towards you. Where does the file start, and where does it end up?','Down: which way does the file travel?'],
 'What is uploading?':['Up means away from you. Where does the file start, and where does it end up?','Up: which way does the file travel?'],
 'Which of these is NOT an internet service?':['For each choice ask: does it need the internet to work?','Does it need the internet to work?'],
 'Messages, videos and web pages all travel across the internet as…':['Big things are hard to send in one go, so the internet chops them into small pieces. What are those pieces called?','What are the small pieces of data called?'],
 'Online shopping, email and video calls are all…':['Shopping online, emailing, video calling: what do they all need to work?','What do they all need to work?'],
 'Which device sends data to the right computer on a network?':['Which box joins your home devices to the internet and passes each piece of data to the right one?','Which box passes data along a network?']};
reg('netsvc',{intro:[
  B('The internet carries lots of services: email, video calls, online maps, online shopping and shared documents that people work on together. To send an email you need the person\'s email address. Every email address has @ in it, said "at".',chips(['✉️','📹','🗺️','🛒','@']),{say:'The internet carries lots of services: email, video calls, online maps, online shopping and shared documents that people work on together. To send an email you need the person\'s email address. Every email address has the at sign in it.'}),
  B('Everything you send online is chopped into small packets of data. They travel separately and join up again at the end. A router sends each packet to the right computer. A network, like a school\'s, lets computers share files and printers.',chips(['🎬 → 📦📦📦 → 🎬','router'])),
  B('Downloading copies a file down from the internet onto your device. Uploading sends a file up from your device. Streaming plays a film or music while the data keeps arriving, bit by bit.',chips(['⬇️ download','⬆️ upload','▶️ stream'])),
  B('"The cloud" means computers called servers that you reach over the internet, so work saved there can be opened anywhere. Online maps spot traffic jams because phones share where they are and how fast they move. To check if something is an internet service, ask: does it need the internet to work?',chips(['☁️ = servers','📱🚗']))],
 walk:bankWalk(NET,'Think back to the lesson: what does the internet carry, and how?'),no:'Not that one. Think about what travels over the internet.',
 cue:bankCue(NET,'Think about what travels over the internet, and how.'),
 why:T.mcs([
  ['Why is a big video chopped into packets?','small pieces are easier to send, and they join up again at the end',['so it looks smaller on screen','packets make it louder'],'Small packets can each find their own way and are put back together when they arrive.'],
  ['Why is it called downloading when a file comes onto your tablet?','it comes down from the internet to your device',['the file gets smaller','you hold the tablet down low'],'Down means from the internet to you; up means from you to the internet.'],
  ['Why can you open work saved in the cloud on a different computer?','it is kept on servers you can reach over the internet',['clouds follow you about','it is copied onto paper'],'The work is not on your device, so any device with the internet can reach it.'],
  ['Why is a torch not an internet service?','it works without any network',['it is too bright','it is too small'],'An internet service needs the internet to work. A torch only needs a battery.'],
  ['Why does streaming a film need the internet all the way through?','the film keeps arriving bit by bit while you watch',['the whole film is saved first','films need Wi-Fi to be bright'],'When you stream, the next part of the film is still on its way as you watch.']])});
})();
