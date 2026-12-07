/* audit 7 Dec 2026: fixes for the units in packet computing-dt-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:code:safe, K:code:turn, K:code:repeat, K:code:files (Robot Garden, Years 1-2), K:code:loop, K:code:loopfix, K:code:net (Year 3).
   Every walk is about THIS question: a first-miss beat that applies the method and names the likely mistake without giving the answer,
   then a reveal beat with the answer and the reason. Every cue is a short method reminder for this question. Voice text never reads emoji. */
(function(){const T=TEACH;if(!window.LK||!LK.LANDS.code)return;
const V=T.v,A=T.A,esc=T.esc,strip=T.strip;
const SAYEMO={'⬆️':'up','⬇️':'down','⬅️':'left','➡️':'right','↺':'turn left','↻':'turn right','🔁':'repeat'};
const sayClean=t=>strip(t).replace(/⬆️|⬇️|⬅️|➡️|↺|↻|🔁/g,m=>SAYEMO[m]).replace(/\p{Extended_Pictographic}️?/gu,'').replace(/\s+([:,.!?])/g,'$1').replace(/\s+/g,' ').trim();
const b=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:sayClean(o.say||text)}));
const rv=(text,html,o={})=>b(text,html,Object.assign({reveal:true},o));
const steps=a=>`<div style="text-align:left;font-size:24px;line-height:1.45">${a.map(x=>`<div class="ts">${x}</div>`).join('')}</div>`;
const tap=(text,html,opts,ans,no)=>({text,say:sayClean(text),html,tap:{opts:opts.map(esc),ans,no}});
const mc=(say,right,wrong,why,html)=>T.mc(say,right,wrong,why,html);
/* a fact bank: table[question] = [first-miss beat (method for THIS question, names the mistake, no answer), cue] ; the reveal uses the item's own reason */
const bankWalk=(tab,dflt)=>it=>{const r=tab[it.say]||[dflt,''];const ch=T.choices(it);
 return[b(r[0],ch.length?V.chips(ch.map(esc)):''),rv(`${it.why?it.why+' ':''}So the answer is: ${A(it)}.`)]};
const bankCue=(tab,dflt)=>it=>it&&tab[it.say]?tab[it.say][1]:dflt;

/* grids (same drawing as the game) */
const DIR={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]},ARW={U:'⬆️',D:'⬇️',L:'⬅️',R:'➡️'},WD={U:'up',D:'down',L:'left',R:'right'};
const grid=(n,cells,robot,trail,head)=>{const t=new Set((trail||[]).map(p=>p.join(',')));let h=`<div class="cg" style="--n:${n};--c:${n>=5?62:72}px">`;
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){const k=r+','+c;h+=`<span class="cc${t.has(k)?' tr':''}">${cells[k]||''}</span>`}
 return h+`<span class="cbot" style="--r:${robot[0]};--cc:${robot[1]};--h:${(head||0)*90}deg">🤖${head===undefined?'':'<i class="nose">▲</i>'}</span></div>`};
/* read a game grid back from its html (cells in row order; the robot is an overlay) */
const readGrid=html=>{const s=String(html||'');const n=+((/--n:(\d+)/.exec(s)||[])[1]||4);const cells={},trail=[];let i=0;
 for(const m of s.matchAll(/<span class="cc( tr)?"(?: data-rc="[^"]*")?>([^<]*)<\/span>/g)){const k=Math.floor(i/n)+','+(i%n);if(m[2])cells[k]=m[2];if(m[1])trail.push(k);i++}
 const rb=/--r:(\d+);--cc:(\d+);--h:(-?\d+)deg/.exec(s)||[0,0,0,0];return{n,cells,trail,robot:[+rb[1],+rb[2]],h:((Math.round(+rb[3]/90)%4)+4)%4}};
const findCell=(G,e)=>{const k=Object.keys(G.cells).find(k=>G.cells[k]===e);return k?k.split(',').map(Number):null};
const pathOf=(s,legs)=>{const out=[];let p=s.slice();for(const[d,k]of legs)for(let i=0;i<k;i++){p=[p[0]+DIR[d][0],p[1]+DIR[d][1]];out.push(p.slice())}return out};

/* =================== K:code:safe (Year 1) =================== */
const SAFE_T={
 'A game asks for your home address. What do you do?':['Your address tells people where you live. Typing it in, or making one up, still means talking to a game you do not know. Who could check it for you?','Is your address private? Who could check for you?'],
 'Something online makes you feel scared or sad. What do you do?':['Keeping it secret leaves you alone with the worry. Who could help you feel safe again?','Who can help when you feel worried?'],
 'Who should know your password?':['A password is like a key to your things. If friends or anyone who asks know it, they could get in. Who should have the key?','A password is like a key. Who should have it?'],
 'Which is private information?':['Ask of each one: could this help a stranger find me? A favourite colour could not.','Could it help a stranger find you?'],
 'A message says "Click here to win a prize!" What do you do?':['Prize messages are often tricks. Clicking first, even if you tell someone afterwards, can already let the trick in. When should you ask for help: before or after?','Could it be a trick? Before or after you click?'],
 'Someone you do not know wants to chat online. What do you do?':['Online, you cannot see who someone really is. Chatting or sending a photo gives a stranger things about you. Who should know about it?','Do you know who they really are?'],
 'How should you talk to people online?':['A real person reads your words. Would you say it to them in the playground?','Would you say it in real life?'],
 'Can you take a photo of a friend and put it online without asking?':['It is your friend\'s picture too, and pictures online can stay there for a long time. Who should you check with first?','Whose picture is it? Who should you ask?'],
 'A pop-up says your tablet has a virus. What do you do?':['Pop-ups like that are often tricks. Tapping it, even to fix it, can be what lets the trouble in. What is safer than tapping?','Could it be a trick? What is safer than tapping?'],
 'Who can you tell if something online worries you?':['Think of the people who look after you. Would nobody, or the person who sent it, really help?','Who looks after you?'],
 'Should you put your school\'s name online?':['Your school is where you are every day. Could its name help a stranger find you?','Could it help a stranger find you?'],
 'Should you share where you are right now online?':['If people online know where you are right now, could a stranger come and find you?','Could it help a stranger find you?'],
 'Someone online asks you for a photo of yourself. What do you do?':['A photo of you is private, like your name. Sending one gives it to someone you cannot see. What is the safe thing to do, and who should know?','Is a photo of you private?'],
 'Someone online asks you to keep a secret from your grown-ups. What do you do?':['Safe people do not ask you to keep secrets from your grown-ups. So is keeping it a good idea?','Should a safe person ask for secrets?'],
 'A game asks you to buy something. What do you do?':['Buying uses real money that belongs to your grown-ups. Who should decide?','Whose money is it?'],
 'A video makes you feel upset. What can you do?':['You do not have to keep watching something that upsets you. What could you do, and who could help?','Can you stop it? Who can help?']};
T.fix('K:code:safe',{
 lesson:[b('Some things about you are private. You keep them to yourself online: your full name, your address, your phone number, your school, your passwords and where you are.',V.chips(['🏠 address','📞 phone','🏫 school','🔑 password','📍 where you are'])),
  b('Why? Online, you cannot see who someone really is. Private things could help a stranger find you, or get into your things.'),
  b('The safety rule: if something online asks for private things, or makes you worried, STOP. Do not tap or type. Tell a grown-up you trust.',V.chips(['🛑 stop','🙋 tell a grown-up'])),
  b('Tricks often say "Click here!" or "Your tablet has a virus!". Tapping is what lets a trick in, so ask a grown-up first.'),
  b('Be kind online, just like in real life: a real person reads your words. Ask before you share a picture of someone.'),
  tap('A friend sends you a mean message about someone in your class. What do you do?','',['send it to everyone','tell a grown-up and do not send it on','send a mean one back'],1,'Not that one. Would that be kind, and would it help?')],
 walk:bankWalk(SAFE_T,'Think about each choice: is it kind, and does it keep private things private?'),
 cue:bankCue(SAFE_T,'Is it private? Is it kind? Who could help?'),
 why:[mc('Why is your address private?','It could help a stranger find where you live',['It is too long to type','Games do not like addresses'],'Private things are things that could help a stranger find you or get into your things. Your address says exactly where you live.'),
  mc('Why should you ask a grown-up before you tap a pop-up?','It could be a trick that lets in a virus',['Pop-ups are always prizes','Grown-ups like pop-ups'],'Pop-ups that say "virus" or "prize" are often tricks. Tapping is what lets them in, so a grown-up should check first.'),
  mc('Why should you be kind online?','A real person reads your words and can be hurt',['Nobody can see you, so it does not matter','Kind words type faster'],'Behind every message is a real person with real feelings, just like in the playground.'),
  mc('Why keep your password secret?','Anyone who knows it can get into your things',['It makes the tablet faster','Passwords are boring'],'A password is like a key. Only you and your grown-ups should have it.'),
  mc('What is the safety rule when something online worries you?','Stop and tell a grown-up you trust',['Keep it secret','Reply to it'],'A trusted grown-up can always help. It is never your fault.')]});

/* =================== K:code:files (Year 2) =================== */
const FILES_T={
 'You want to finish your drawing tomorrow. What do you do?':['Which choice keeps your drawing, so it is still there tomorrow? Deleting it and switching off without saving both lose it.','What keeps your work for next time?'],
 'Where can you keep lots of saved files together?':['Think of a drawer that keeps your things together. The bin is for things you throw away, and a mixed-up screen is hard to search. Which is the computer\'s drawer?','What is like a drawer for files?'],
 'Your photos are all mixed up. How can you find the beach ones quickly?':['Deleting them or taking more does not sort them. How could you keep the beach ones together, in one place with a clear name?','How can you keep them together?'],
 'You made a mistake typing. Which button takes it back?':['Print makes a paper copy. Save keeps your work as it is, mistake and all. Which button takes back your last change?','Think what each button does.'],
 'How do you make a picture bigger on a tablet?':['Pinching two fingers together makes a picture smaller. What is the opposite move?','Pinch makes it smaller. What makes it bigger?'],
 'Which name helps you find your story later?':['Read each name. Which one tells you what is inside before you open it?','Which name says what is inside?'],
 'What does "delete" do?':['You press delete when you do not want something any more. Does it copy it, make it bigger, or something else?','What happens to things you do not want?'],
 'How can you change the colour of words you have typed?':['The computer needs to know WHICH words to change. What must you do to them first, before you pick a colour?','Show the computer which words first.'],
 'Where do deleted files often go first?':['Many computers keep deleted files for a while, just in case you change your mind. Where do things you throw away go?','Where do things you throw away go?'],
 'What can you use a tablet to make?':['A tablet makes things on its screen. Can it make real things you can eat or ride?','On the screen, or real things?'],
 'You took a photo of a beetle for a science project. How do you find it later?':['Where does a tablet keep the photos it takes? The bin is for deleted things, and taking it again makes a new photo.','Where does the tablet keep its photos?'],
 'Why give a file a good name?':['Imagine a long list of files all called "untitled". Which name would help you?','Think of a long list of files.'],
 'You deleted a picture by mistake. Where might you find it?':['Many computers keep deleted files for a while, just in case. Where do things you throw away go?','Where do things you throw away go?'],
 'You saved your story in the Stories folder. Where do you look for it?':['You find a file in the place where you saved it. Which folder did you save it in?','Where did you save it?'],
 'You pressed undo once. What happens?':['Undo takes back only one thing each time you press it. Which change would that be?','How much does one undo take back?']};
T.fix('K:code:files',{
 lesson:[b('Save your work so you can open it again later. Switching off without saving loses it.',V.chips(['💾 save'])),
  b('Give a file a name that says what is inside. "Cat Poem" tells you what it is before you open it. "asdf" tells you nothing.'),
  b('Folders keep files together, like a drawer keeps your things together. Look for a file in the folder you saved it in. A tablet keeps its photos in the photo album.',V.chips(['📁 folder','🖼️ photo album'])),
  b('Undo takes back your last change. Delete takes a file away, so check first! Many computers put deleted files in the bin first, so you can get them back.',V.chips(['↩️ undo','🗑️ bin'])),
  b('To change words, select them first, then pick a colour. On a tablet, spread two fingers apart to make a picture bigger, and pinch them together to make it smaller. You can make pictures, stories and music on a tablet.'),
  tap('Which name helps you find your rocket drawing later?','',['qwerty','Rocket Drawing','picture 12'],1,'Not that one. Which name tells you what is inside?')],
 walk:bankWalk(FILES_T,'Think about what each choice would really do to your work.'),
 cue:bankCue(FILES_T,'What would keep your work safe and easy to find?'),
 why:[mc('Why check before you press delete?','You might lose work you wanted',['It makes the file bigger','It prints the file'],'Delete takes the file away. If it was work you wanted, you might not get it back.'),
  mc('Why do we put files in folders?','So files that go together are kept together and easy to find',['So the computer gets heavier','So the files get lost'],'A folder is like a drawer: everything for one job is in one place.'),
  mc('Why must you select words before you change their colour?','So the computer knows which words to change',['Selecting deletes them','So the screen turns off'],'The computer changes only the words you have selected.'),
  mc('Why do many computers put deleted files in the bin first?','So you can get them back if you made a mistake',['So they print','So they get bigger'],'The bin keeps deleted files for a while, just in case.')]});

/* =================== K:code:turn (Year 2): the game's trace-and-debug walk, with its wording fixed =================== */
{const O=T.U['K:code:turn'];const oLesson=O.lesson,oWalk=O.walk;
 /* in this unit ⬆️ means forward, so the voice says "forward", never "up" */
 const sayT=t=>sayClean(String(t||'').replace(/⬆️\s*forward/g,'forward').replace(/⬆️/g,'forward'));
 const fixTxt=t=>String(t||'').replace(/yellow nose points/g,'yellow arrow points').replace(/its nose point/g,'its yellow arrow point').replace(/ Go round the rock\./,' If the rock is in the way, go round it.');
 const where=it=>{try{const G=readGrid(it.html);const f=findCell(G,'🌸');if(!f)return '';const dr=f[0]-G.robot[0],dc=f[1]-G.robot[1];const p=[];
  if(dr)p.push(`${Math.abs(dr)} square${Math.abs(dr)===1?'':'s'} ${dr>0?'down':'up'}`);if(dc)p.push(`${Math.abs(dc)} square${Math.abs(dc)===1?'':'s'} ${dc>0?'right':'left'}`);
  return p.length?` The flower is ${p.join(' and ')} from the robot.`:''}catch(e){return ''}};
 const fixBeat=(x,it)=>{const y=Object.assign({},x);y.text=fixTxt(x.text);y.say=sayT(fixTxt(x.say||x.text));
  if(/^Plan it:/.test(y.text)){y.text=y.text.replace(/^(Plan it: the robot faces \w+\.)/,`$1${where(it)}`)+' Remember: ⬆️ forward goes the way the yellow arrow points, not always up the screen.';y.say=sayT(y.text)}
  if(y.tap&&y.tap.no)y.tap=Object.assign({},y.tap,{no:fixTxt(y.tap.no)});return y};
 T.patch('K:code:turn',{
  lesson:ex=>{const out=(oLesson(ex)||[]).map(x=>fixBeat(x,ex));if(out[0])out[0]=b('This robot can only go FORWARD, the way its yellow arrow points. To change direction it turns on the spot: ↺ turn left or ↻ turn right. A turn does not move it to a new square.',out[0].html,{say:'This robot can only go forward, the way its yellow arrow points. To change direction it turns on the spot: turn left or turn right. A turn does not move it to a new square.'});
   const last=out[out.length-1];if(last&&last.tap&&/fewest/.test(last.text)){const q='What is the smallest number of instructions that gets the robot to the flower?';
    out.splice(out.length-1,1,b('Count every instruction, turns too. ↻ ⬆️ ⬆️ is 3 instructions: 1 turn and 2 forwards.',V.chips(['↻','⬆️','⬆️','= 3']),{say:'Count every instruction, turns too. Turn right, forward, forward is 3 instructions: 1 turn and 2 forwards.'}),Object.assign({},last,{text:q,say:q}))}
   return out},
  walk:it=>(oWalk(it)||[]).map(x=>fixBeat(x,it)),
  cue:'Which way is the yellow arrow pointing? Turn on the spot until it points the way you need, then go forward.',
  why:[mc('The robot faces right. It turns left. Which way does it face now?','up',['down','left'],'Turning left is a quarter turn the other way to a clock. From facing right, it ends up facing up.',V.chips(['➡️','then ↺'])),
   mc('Does a turn move the robot to a new square?','No, it turns on the spot',['Yes, one square','Yes, two squares'],'A turn only changes the way it faces. Forward moves it.'),
   mc('A program is: turn right, forward, forward. How many instructions is that?','3',['2','1'],'Turns are instructions too: 1 turn and 2 forwards make 3.',`<div class="cprog big">↻ ⬆️ ⬆️</div>`),
   mc('The robot faces down. Which way does forward take it?','down',['up','left'],'Forward always goes the way the robot is facing. Facing down, forward goes down the screen.')]})}

/* =================== K:code:repeat (Year 2) =================== */
{const SYM={U:'⬆️',D:'⬇️',L:'⬅️',R:'➡️'},SAYW={U:'up',D:'down',L:'left',R:'right'};
 const RPW={'➡️':'right','⬆️':'up','⬇️':'down','⬅️':'left','👏':'clap','🦘':'jump','🦶':'stamp'};
 const ITN={'🍎':'the apple','🍌':'the banana','⭐':'the star','🍓':'the strawberry','🧁':'the cake','🎈':'the balloon','🍄':'the mushroom','🪙':'the coin'};
 const progLine=p=>`<div class="cprog">${p.map(s=>`<span>${SYM[s]}</span>`).join('')}</div>`;
 const wrap=(...h)=>`<div class="cwrap">${h.join('')}</div>`;
 const isArw=s=>/➡️|⬆️|⬇️|⬅️/.test(s);
 const rpWalk=it=>{const a=it.key.slice(2).split(' ');const k=a.length,s=a[0],w=RPW[s]||'';
  const row=`<div class="cprog big">${a.map(x=>`<span>${x}</span>`).join('')}</div>`;
  return[b(`Look at the program. Point to each ${isArw(s)?'arrow':'picture'} and count them, one at a time. Check they are all the same instruction: a different one cannot go in the repeat.`,row),
   rv(`Count them: ${a.map((_,i)=>i+1).join(', ')}. There are ${k} the same, so the program is 🔁 ${k} times ${s}${isArw(s)?'':' '+w}.`,`<div class="cprog big">${a.map((x,i)=>`<span>${x}<small style="font-size:16px">${i+1}</small></span>`).join('')}</div><div class="cprog big">🔁 ${k} times ${s}</div>`,
    {say:`Count them: ${a.map((_,i)=>i+1).join(', ')}. There are ${k} the same, so the program is: repeat ${k} times ${w}.`})]};
 const prWalk=it=>{const m=/^pr(\d+),(\d+)([UDLR]+)$/.exec(it.key||'');const G=readGrid(it.html);
  if(!m)return[b('Put your finger on the robot. Move one square for each arrow, in order.'),rv(`So the answer is: ${A(it)}.`)];
  const start=[+m[1],+m[2]],prog=m[3].split('');const k=prog.filter(x=>x===prog[0]).length,d=prog[0],last=prog.length>k?prog[prog.length-1]:null;
  const r=LK.LANDS.code.runAbs(G.n,start,prog,new Set());const end=r.path[r.path.length-1];const mid=r.path[k];
  const counts=Array.from({length:k},(_,i)=>i+1).join(', ');
  const out=[b(`Put your finger on the robot. 🔁 ${k} times ${SYM[d]} means: move one square ${SAYW[d]}, ${k} times.${last?` Then do ${SYM[last]} once.`:''}`,wrap(grid(G.n,G.cells,start),progLine(prog)),
    {say:`Put your finger on the robot. Repeat ${k} times ${SAYW[d]} means: move one square ${SAYW[d]}, ${k} times.${last?` Then move one square ${SAYW[last]}.`:''}`})];
  if(last)out.push(b(`Move your finger one square ${SAYW[d]} each time round, counting ${counts}. The first move goes onto the next square, not the robot's own. Now do the last arrow, ${SYM[last]}: one square ${SAYW[last]}. Which picture is your finger on?`,wrap(grid(G.n,G.cells,mid,r.path.slice(1,k+1)),steps(Array.from({length:k},(_,i)=>`${i+1}. ${SYM[d]} one square ${SAYW[d]}`)))));
  else out.push(b(`Move your finger one square ${SAYW[d]} each time round, counting ${counts}. The first move goes onto the next square, not the robot's own. Which picture is your finger on?`,grid(G.n,G.cells,start)));
  out.push(rv(`It stops on ${G.cells[end.join(',')]||''}: ${A(it)}.`,grid(G.n,G.cells,end,r.path.slice(1)),{say:`It stops on ${ITN[G.cells[end.join(',')]]||A(it)}.`}));return out};
 const walk=it=>/^rp/.test(it.key||'')?rpWalk(it):prWalk(it);
 const intro=[b('Repeat means do it again. Instead of ➡️ ➡️ ➡️, a program can say 🔁 3 times ➡️.',`<div class="cprog big">➡️ ➡️ ➡️ = 🔁 3 times ➡️</div>`,{say:'Repeat means do it again. Instead of right, right, right, a program can say: repeat 3 times right.'}),
  b('To write a repeat, count the instructions that are the same. That number goes in the repeat.'),
  b('In this game each arrow moves the robot one square that way: up, down, left or right. It does not need to turn first.',V.chips(['⬆️ up','➡️ right','⬇️ down','⬅️ left'])),
  b('To follow a repeat, move your finger one square each time round. If it says "then", do that arrow last.')];
 T.fix('K:code:repeat',{
  lesson:ex=>{const out=intro.slice();if(!ex)return out;let w=[];try{w=walk(ex)}catch(e){}out.push(...w.filter(x=>!x.reveal));
   const rp=/^rp/.test(ex.key||'');if(ex.opts&&ex.ans!=null){const q=rp?'So which program is it? You choose!':'So where does it stop? You choose!';
    out.push({text:q,say:q,html:rp?'':ex.html,tap:{opts:ex.opts.map(String),ans:ex.ans,no:'Not that one. Look at the steps again.'}})}
   else out.push(...w.filter(x=>x.reveal));return out},
  walk,
  cue:it=>it&&/^rp/.test(it.key||'')?'Point to each one and count the ones that are the same.':(it&&/ then /.test(it.html||'')?'Finger on the robot: one square for each time round, then the last arrow.':'Finger on the robot: one square for each time round.'),
  why:[mc('Why use repeat in a program?','It makes the program shorter and easier to read',['It makes the robot go backwards','It deletes the program'],'One repeat can replace lots of the same instruction, so there is less to write and to check.'),
   mc('What does repeat 3 times up do?','up, up, up',['up, up, up, up','up'],'Repeat 3 times means do it 3 times: up, up, up.',`<div class="cprog big">🔁 3 times ⬆️</div>`),
   mc('Repeat 4 times right, then down. How many squares does the robot move?','5',['4','2'],'4 squares right, then 1 more down: 4 + 1 = 5 squares.',`<div class="cprog big">🔁 4 times ➡️ then ⬇️</div>`)]})}

/* =================== K:code:loop (Year 3) =================== */
const LOOP_T={
 'A program says: repeat 4 times, move forward then turn right. What shape does the robot trace?':['Each time round, the robot draws one side and makes a right-angle turn. 4 times round: how many sides, and what kind of corners?','How many sides? What kind of corners?'],
 'Why use a loop instead of writing the same step again and again?':['Think about writing the same step 10 times, then having to change it. What does a loop save you? Speed is not the reason: the robot moves at the same speed.','What does a loop save you from writing?'],
 'Repeat 3 times: clap, stamp. How many claps?':['How many claps are inside the loop each time round? Count that many claps for every time round. Do not count the stamps.','Claps inside the loop, for each time round.'],
 'Repeat 5 times: jump. How many jumps?':['There is one jump inside the loop. Count one jump for each time round.','One jump each time round.'],
 'Repeat 2 times: hop, hop, spin. How many hops?':['How many hops are inside the loop? How many times does it go round? Add the hops once for each time round, and do not count the spins.','Hops inside the loop, for each time round.'],
 'Which part of a program repeats some steps?':['A bug is a mistake. A variable stores a value. Which part makes steps happen again?','Which part makes steps happen again?'],
 'A robot draws a triangle with equal sides. How many times should its loop repeat?':['Each time round, the robot draws one side and turns. How many sides does a triangle have?','One side each time round.'],
 'A robot draws a hexagon with 6 equal sides. Each time round the loop it draws one side and turns. How many times should its loop repeat?':['Each time round draws one side. How many times round to draw every side once?','One side each time round.'],
 'A loop that never stops is called…':['Think of a loop with no number: it goes round and round until someone stops the program. What would you call that?','A loop with no end.'],
 'Repeat 4 times: forward 2. How far does the robot go?':['Each time round the robot goes 2 squares. Add 2 squares for every time round.','Squares each time, for each time round.'],
 'The robot starts facing up. Repeat 3 times: forward 1, turn right. Which way is it facing at the end?':['Start facing up. Each right turn is a quarter turn clockwise: the first turn makes it face right. Say one way for each turn until you have done 3 turns.','One quarter turn clockwise for each time round.'],
 'In a game, the music plays again and again. What does the program use?':['The music starts again by itself, again and again. Which part of a program makes things repeat? A sensor senses and a password keeps things secret.','What makes things happen again and again?'],
 'Repeat 10 times: add 1 to the count, starting at 0. What is the count at the end?':['The count starts at 0. Each time round, add 1. How many times does it go round, so how many 1s are added?','Start at 0, add 1 each time round.']};
{const lpWalk=it=>{const G=readGrid(it.html);const f=findCell(G,'🌸');const m=/([UDLR]),(\d+)$/.exec(it.key||'');
  if(!f||!m)return[b('Put your finger on the robot. Count the squares along each straight part to the flower.'),rv(`So the answer is: ${A(it)}.`)];
  const s=G.robot,dr=f[0]-s[0],dc=f[1]-s[1];const hd=dc>0?'R':'L',vd=dr>0?'D':'U';const first=m[1];const legs=(first==='L'||first==='R')?[[hd,Math.abs(dc)],[vd,Math.abs(dr)]]:[[vd,Math.abs(dr)],[hd,Math.abs(dc)]];
  const tr=pathOf(s,legs);
  return[b('Put your finger on the robot and find the flower. Is the flower up or down from the robot? Left or right?',grid(G.n,G.cells,s)),
   b('Count the squares along each straight part, one at a time. Do not count the robot\'s own square. Then check each choice: the right numbers AND the right arrows, in the order the choice says.',grid(G.n,G.cells,s)),
   rv(`The flower is ${legs.map(([d,k])=>`${k} squares ${WD[d]}`).join(' and ')}. One loop for each straight part, so the program is: ${A(it)}.`,grid(G.n,G.cells,s,tr))]};
 const loopWalk=it=>/^lp/.test(it.key||'')?lpWalk(it):bankWalk(LOOP_T,'Think about what happens each time round the loop, then how many times it goes round.')(it);
 const ex=grid(5,{'1,3':'🌸'},[3,0],pathOf([3,0],[['R',3],['U',2]]));
 T.fix('K:code:loop',{
  lesson:[b('A loop repeats the instructions inside it. "Repeat 3 times: right" does right, right, right. You write it once, so the program is shorter and easier to check and change.',V.chips(['🔁 3 times ➡️','= ➡️ ➡️ ➡️']),{say:'A loop repeats the instructions inside it. Repeat 3 times right does right, then right, then right. You write it once, so the program is shorter and easier to check and change.'}),
   b('In the grid puzzles, up, down, left and right move the robot one square that way. Put your finger on the robot and count the squares along one straight part of the path, then the next. Do not count the robot\'s own square. One loop for each straight part.',ex),
   b('Here the flower is 3 squares right and 2 squares up: repeat 3 times right, then repeat 2 times up.',`<div class="cwrap">${ex}<div class="cprog" style="flex-direction:column">🔁 3 times ➡️<br>🔁 2 times ⬆️</div></div>`),
   b('Some loops have more than one instruction inside. "Repeat 2 times: jump, jump, clap" does jump, jump, clap, jump, jump, clap. To count the jumps: 2 jumps each time round, 2 times round: 2 + 2 = 4 jumps.',steps(['1st time: jump, jump, clap','2nd time: jump, jump, clap','jumps: 2 + 2 = 4'])),
   b('To draw a shape with equal sides, each time round the robot goes forward (one side) and turns. Repeat once for every side: a square has 4 sides, so repeat 4 times. Each right turn is a quarter turn clockwise: up, right, down, left.',V.chips(['➡️↻','➡️↻','➡️↻','➡️↻','= ⬜']),{say:'To draw a shape with equal sides, each time round the robot goes forward, one side, and turns. Repeat once for every side: a square has 4 sides, so repeat 4 times. Each right turn is a quarter turn clockwise: up, right, down, left.'}),
   b('A loop that never stops is called a forever loop. Games use loops for things that happen again and again.'),
   tap('Repeat 3 times: step, step, clap. How many steps?','',['3','6','9'],1,'Not that one. How many steps are inside the loop? Count them once for each time round.')],
  walk:loopWalk,
  cue:it=>it&&/^lp/.test(it.key||'')?'Count each straight part of the path. One loop for each part.':bankCue(LOOP_T,'What happens each time round? How many times round?')(it),
  why:[mc('Why does the flower program need two loops?','The path has two straight parts',['Robots like loops','The flower is far away'],'Each straight part goes one way, so it needs its own loop: one loop for across and one for up or down.'),
   mc('A square program says: repeat 4 times, forward then turn right. Why 4?','A square has 4 sides, and each time round draws one side',['Robots always repeat 4 times','4 is an even number'],'Each time round the loop draws one side and turns, so a 4-sided shape needs 4 times round.'),
   mc('Repeat 3 times: hop, hop. Why is the answer 6 hops, not 2?','There are 2 hops each time round, and it goes round 3 times',['The loop only runs once','Hops count double'],'The 2 hops happen every time round: 2 + 2 + 2 = 6.'),
   mc('When you count squares for a loop, why do you not count the robot\'s own square?','The robot is already there, so it does not move onto it',['It is a different colour','Robots cannot count'],'Each repeat moves the robot onto a new square, so only the squares it moves onto count.')]})}

/* =================== K:code:loopfix (Year 3) =================== */
{const info=it=>{const G=readGrid(it.html);const f=findCell(G,'🌸');const lines=[...String(it.html||'').matchAll(/<div style="padding-left:\d+px">([^<]*)<\/div>/g)].map(m=>m[1].trim());
  const L=lines.map(t=>{const m=/🔁 (\d+) times? (⬆️|⬇️|⬅️|➡️)/.exec(t);return m?{n:+m[1],d:Object.keys(ARW).find(k=>ARW[k]===m[2])}:null});
  const which=(/The (first|second) loop/.exec(it.say||'')||[])[1]||'first';if(!f||L.length<2||!L[0]||!L[1])return null;
  const s=G.robot,need=d=>d==='U'||d==='D'?Math.abs(f[0]-s[0]):Math.abs(f[1]-s[1]);const i=which==='first'?0:1;
  return{G,s,f,L,which,i,d:L[i].d,shown:L[i].n,fix:need(L[i].d)}};
 const walk=it=>{const P=info(it);if(!P)return[b('Look at the loop with the wrong number. Count the dotted squares going that way.'),rv(`So the answer is: ${A(it)}.`)];
  const tr=P.G.trail.map(k=>k.split(',').map(Number));const tm=n=>`time${n===1?'':'s'}`;
  const pic=box=>`<div class="cwrap">${grid(P.G.n,P.G.cells,P.s,tr)}<div class="cprog" style="flex-direction:column">${P.L.map((l,j)=>`<span style="${j===P.i?'outline:3px solid #ff5fa2':''}">🔁 ${j===P.i&&box?box:l.n} ${j===P.i&&box?'times':tm(l.n)} ${ARW[l.d]}</span>`).join('')}</div></div>`;
  const w=WD[P.d],first=P.which==='first';
  return[b(`Look at the ${P.which} loop: it goes ${w} ${ARW[P.d]}. ${first?'Put your finger on the robot.':'Put your finger on the corner, where the first straight part ends.'}`,pic(),{say:`Look at the ${P.which} loop: it goes ${w}. ${first?'Put your finger on the robot.':'Put your finger on the corner, where the first straight part ends.'}`}),
   b(`Now count only the dotted squares going ${w}, one at a time, until the path ${first?'turns the corner':'reaches the flower'}. ${first?'Do not count the robot\'s own square.':'Do not count the corner again: it belongs to the first loop.'} Is it really ${P.shown}?`,pic('?')),
   rv(`There ${P.fix===1?'is':'are'} ${P.fix} dotted square${P.fix===1?'':'s'} going ${w}, so the ${P.which} loop should say 🔁 ${P.fix} ${tm(P.fix)} ${ARW[P.d]}, not ${P.shown}.`,pic(String(P.fix)))]};
 const intro=[b('A loop number says how many times to repeat. To check it, count the dotted squares the robot really goes in that direction.',V.chips(['🔁 ? times ⬇️','count the dotted squares going down'])),
  b('Count one straight part at a time. The first loop goes from the robot to the corner. The second loop starts at the corner and goes to the flower.'),
  b('Two traps: do not count the robot\'s own square, and do not count the corner twice. The corner belongs to the first straight part.')];
 T.fix('K:code:loopfix',{
  lesson:ex=>{const out=intro.slice();if(!ex)return out;let w=[];try{w=walk(ex)}catch(e){}out.push(...w.filter(x=>!x.reveal));
   if(ex.opts&&ex.ans!=null)out.push({text:'So what should the number be? You choose!',say:'So what should the number be? You choose!',html:'',tap:{opts:ex.opts.map(String),ans:ex.ans,no:'Not that one. Count the dotted squares again, one at a time.'}});return out},
  walk,
  cue:it=>{const P=it&&!it.__why&&info(it);return P?`Count only the dotted squares going ${WD[P.d]} for the ${P.which} loop.`:'Count the dotted squares along that straight part.'},
  why:[mc('A loop says repeat 5 times down, but there are only 3 dotted squares going down. What is wrong?','The number: it should be 3',['The arrow should point up','Nothing, 5 is fine'],'The loop must repeat once for each square. 5 would take the robot 2 squares past the end of that part.',`<div class="cprog">🔁 5 times ⬇️</div>`),
   mc('A loop says repeat 4 times right, but the dotted path goes right for 3 squares. What will the robot do?','Go one square too far',['Stop one square short','Land exactly on the path'],'4 is one more than 3, so the robot goes one square past the end of that straight part.'),
   mc('Where do you start counting for the second loop?','At the corner where the first straight part ends',['At the robot again','At the flower'],'The second loop starts where the first one stops, so count on from the corner.'),
   mc('Why do you not count the square the robot starts on?','The robot is already there, so it does not move onto it',['It has no dots','It is always wrong'],'A loop counts moves. Each move goes onto a new square, so only the squares the robot moves onto count.')]})}

/* =================== K:code:net (Year 3) =================== */
const NET_T={
 'What is the internet?':['Is the internet one machine, or lots of machines joined together? How far does it reach?','One machine, or lots joined together?'],
 'What is a computer network?':['A network is about joining things. Can one computer on its own share anything?','What does a network join?'],
 'What is the World Wide Web?':['The web is made of pages. Is it every computer, the cables, or the pages you can visit?','What is the web made of?'],
 'Which program do you use to look at web pages?':['A calculator app does sums and a drawing app draws. Which program fetches web pages from servers and shows them?','Which program shows web pages?'],
 'What does a router do at home?':['Where does the router sit? Between the things in your home and the outside world. Printing and charging happen right next to you, so which job fits a box in that place?','The router sits between your home and the internet.'],
 'Where are websites kept?':['A website must be kept on a computer somewhere, ready to send to anyone who asks. Is that your keyboard or your screen, or a special computer far away?','Where could a website be stored, ready to send?'],
 'How does a message travel across the internet?':['Think about the picture in the lesson: does a message travel as one big piece, or is it cut up and joined again?','One big piece, or lots of small pieces?'],
 'Which of these uses the internet?':['Which one needs a connection to other computers? A paper book and crayons need nothing at all.','Which one needs other computers?'],
 'A web address like https://www.bbc.co.uk is called…':['A web address tells your browser which page to fetch. Its short name is three letters. A password and a packet are something else.','What is the name for a web address?'],
 'How does most internet data cross the oceans?':['Data needs something to travel along between countries. Ships are far too slow, and clouds are just water. What could run along the sea floor?','What could carry data along the sea floor?'],
 'How does Wi-Fi connect a tablet to the router?':['Wi-Fi has no wires. It travels through the air, and you cannot see it or hear it. What kind of waves do that?','No wires, silent and invisible: what waves?'],
 'What is a link on a web page?':['What joins one web page to another? Think about what happens when you tap it.','What joins web pages together?'],
 'Can two people work on the same online document at once?':['An online document is kept on a server. Anyone it is shared with can open it from their own computer. So what is the answer, and when?','Who is it shared with?'],
 'What do you tap to go from one web page to another?':['Something on a page joins it to another page. The volume button and the camera do not.','What joins one page to another?'],
 'Which box at home sends out Wi-Fi and joins your home to the internet?':['A kettle heats water and a printer makes paper copies. Which box links your home to the internet?','Which box links your home to the internet?'],
 'You open a web page. Where does the page come from?':['Websites are kept on special computers far away. Your browser asks one of them for the page. What are those computers called?','Where are websites kept?']};
T.fix('K:code:net',{
 lesson:[b('The internet is billions of computers, phones and tablets joined together all round the world, by cables and by Wi-Fi. Computers joined together make a network, and the internet joins networks together.',V.chips(['💻','🔌','🌍'])),
  b('At home, a box called a router joins your home to the internet. Wi-Fi sends data between your tablet and the router by radio waves, which you cannot see or hear.',V.chips(['📱','〰️','📶 router','🌍'])),
  b('Websites are kept on computers called servers. A web browser is the program you use to look at web pages. A web address, called a URL (like https://www.bbc.co.uk), tells the browser which page to fetch.'),
  b('The World Wide Web is all the web pages you can visit using the internet. Links join one page to another. Email and video calls use the internet too, but they are not web pages.'),
  b('Messages are split into small packets. Each packet finds its own way through routers and cables, some of them under the sea, and they are put back together at the end.',V.chips(['✉️ → 📦📦📦 → ✉️'])),
  tap('You type https://www.bbc.co.uk into your web browser. What happens next?','',['the tablet prints the page','the browser asks a server for that page','the router switches off'],1,'Not that one. Where are websites kept, and what does the browser do?')],
 walk:bankWalk(NET_T,'Think about what each part of the internet does.'),
 cue:bankCue(NET_T,'Think about what each part of the internet does.'),
 why:[mc('Why are messages split into packets?','If one route is busy, the packets can go other ways',['Packets look nicer','Big messages are not allowed'],'Small packets can each find their own way through the network, then they are put back together at the end.'),
  mc('Why do you need a web browser?','It fetches web pages from servers and shows them',['It charges your tablet','It is the internet itself'],'Web pages are kept on servers. The browser asks for them and shows them on your screen.'),
  mc('Is the World Wide Web the same as the internet?','No: the web is the pages, the internet is the network that carries them',['Yes, they are the same thing','No: the web is the cables under the sea'],'The internet is the network of computers. The web is one service that uses it. Email and video calls are others.'),
  mc('Why does Wi-Fi at home need a router?','The router links the Wi-Fi in your home to the internet',['The router makes the screen brighter','Wi-Fi only works with string'],'Your tablet talks to the router by radio waves, and the router passes the data on to the internet.')]});
})();
