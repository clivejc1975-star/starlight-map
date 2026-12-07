/* ---------- ROBOT GARDEN, Years 3 to 6 (6 Dec 2026) ----------
   KS2 Computing programme of study: design, write and debug programs that meet goals, including controlling or simulating physical
   systems; solve problems by decomposing them; use sequence, selection and repetition; work with variables and input and output;
   use logical reasoning to explain how algorithms work and to find and correct errors; understand networks, the internet and the
   services it provides (the web, communication, collaboration); use search well, know how results are ranked, judge digital content;
   collect, analyse and present data; use technology safely, respectfully and responsibly, and know how to report concerns.
   Appends steps to the Robot Garden land (lands/code.js). New skill ids only: progress for the Reception to Year 2 steps is untouched.
   Every program question is generated and its answer computed by running the program, never typed in by hand. */
(function(){
const K=LK,L=K.LANDS.code;if(!L)return;const {rnd,pick,shuffle}=K;const G=L.G;
const NM={loop:'🔁 Loops',loopfix:'🐞 Fix the loop',net:'🌐 How the internet works',safe2:'🛡️ Respect and reporting',ifgrid:'🔀 If the way is blocked',cond:'❓ If, then, else',
 search:'🔎 Searching well',netsvc:'📡 Internet services',var:'📦 Variables',io:'🎛️ Inputs and outputs',reliable:'🧐 Is it reliable?',respect:'🤝 Responsible online',
 trace:'🧮 Trace the program',debug2:'🪲 Find the bug line',decomp:'🧩 Break it down',sheet:'📊 Spreadsheets',data:'📈 Collect and present data'};
if(L.NAMES)Object.assign(L.NAMES,NM);
{const sk=L.SKN;L.SKN=id=>NM[id]?NM[id].replace(/^\S+ /,''):sk(id)}
L.STEPS.push(
 {id:'c4',name:'Loops',yr:'Year 3',y:3,skills:['loop','loopfix']},
 {id:'c5',name:'The internet and staying safe',yr:'Year 3',y:3,skills:['net','safe2']},
 {id:'c6',name:'If this, then that',yr:'Year 4',y:4,skills:['ifgrid','cond']},
 {id:'c7',name:'Networks and searching well',yr:'Year 4',y:4,skills:['search','netsvc']},
 {id:'c8',name:'Variables, inputs and outputs',yr:'Year 5',y:5,skills:['var','io']},
 {id:'c9',name:'Reliable and responsible online',yr:'Year 5',y:5,skills:['reliable','respect']},
 {id:'c10',name:'Design, write and debug programs',yr:'Year 6',y:6,skills:['trace','debug2','decomp']},
 {id:'c11',name:'Collect and present data',yr:'Year 6',y:6,skills:['sheet','data']});

const DIR={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]},ARW={U:'⬆️',D:'⬇️',L:'⬅️',R:'➡️'},WD={U:'up',D:'down',L:'left',R:'right'};const HEAD=['U','R','D','L'];
const inb=(n,p)=>p[0]>=0&&p[1]>=0&&p[0]<n&&p[1]<n;
const grid=(n,cells,robot,trail,head)=>{const t=new Set((trail||[]).map(p=>p.join(',')));const c=n>=6?52:n>=5?60:70;let h=`<div class="cg" style="--n:${n};--c:${c}px">`;
 for(let r=0;r<n;r++)for(let k=0;k<n;k++){const key=r+','+k;h+=`<span class="cc${t.has(key)?' tr':''}">${cells[key]||''}</span>`}
 return h+`<span class="cbot" style="--r:${robot[0]};--cc:${robot[1]};--h:${(head||0)*90}deg">🤖${head===undefined?'':'<i class="nose">▲</i>'}</span></div>`};
const prog=lines=>`<div class="c36p">${lines.map(l=>`<div style="padding-left:${(l.match(/^ */)[0].length)*14}px">${l.trim()}</div>`).join('')}</div>`;
const mc=(Lst,pre)=>()=>{const[q,a,b,w]=pick(Lst);const o=shuffle([a,...b]);return{key:pre+q,say:q,html:'',opts:o.map(x=>`<small style="font-size:22px">${x}</small>`),hear:o,ans:o.indexOf(a),why:w}};
const numOpts=(ans,cands)=>{const s=[...new Set(cands.filter(x=>x!==ans&&x>=0))];const o=shuffle([ans,...shuffle(s).slice(0,2)]);return o};
const ITEMS=[['🍎','the apple'],['⭐','the star'],['🍓','the strawberry'],['🎈','the balloon'],['🍄','the mushroom'],['🪙','the coin']];

/* ----- Year 3: loops ----- */
const loopPuzzle=()=>{for(;;){const n=5,s=[rnd(0,4),rnd(0,4)],g=[rnd(0,4),rnd(0,4)];const dr=g[0]-s[0],dc=g[1]-s[1];if(Math.abs(dr)<2||Math.abs(dc)<2)continue;
 const hd=dc>0?'R':'L',vd=dr>0?'D':'U',a=Math.abs(dc),b=Math.abs(dr);const across=Math.random()<.5;return{n,s,g,first:across?[hd,a]:[vd,b],second:across?[vd,b]:[hd,a]}}};
const loopTxt=(p)=>`🔁 ${p[1]} time${p[1]===1?'':'s'} ${ARW[p[0]]}`;const loopSay=p=>`repeat ${p[1]} time${p[1]===1?'':'s'} ${WD[p[0]]}`;
const LOOPQ=[['A program says: repeat 4 times, move forward then turn right. What shape does the robot trace?','a square',['a triangle','a straight line'],'Four equal sides and four right turns make a square.'],
 ['Why use a loop instead of writing the same step again and again?','it is shorter and easier to change',['it makes the robot faster','computers cannot read long programs'],'You write the steps once instead of again and again, so the program is shorter, and a change only needs making in one place.'],
 ['Repeat 3 times: clap, stamp. How many claps?','3',['2','6'],'Each time round the loop there is one clap. 3 times round gives 3 claps.'],
 ['Repeat 5 times: jump. How many jumps?','5',['1','10'],'The loop runs the jump 5 times.'],
 ['Repeat 2 times: hop, hop, spin. How many hops?','4',['2','3'],'2 hops each time, 2 times round: 4 hops.'],
 ['Which part of a program repeats some steps?','a loop',['a bug','a variable'],'A loop repeats the steps inside it.'],
 ['A robot draws a triangle with equal sides. How many times should its loop repeat?','3',['4','6'],'A triangle has 3 sides, so the loop repeats 3 times.'],
 ['A robot draws a hexagon with 6 equal sides. Each time round the loop it draws one side and turns. How many times should its loop repeat?','6',['5','8'],'Each time round draws one side, and a hexagon has 6 sides, so the loop repeats 6 times.'],
 ['A loop that never stops is called…','a forever loop',['a bug fix','a short loop'],'A forever loop keeps going until the program is stopped.'],
 ['Repeat 4 times: forward 2. How far does the robot go?','8 squares',['6 squares','4 squares'],'2 squares each time, 4 times: 8 squares.'],
 ['The robot starts facing up. Repeat 3 times: forward 1, turn right. Which way is it facing at the end?','left',['up','right'],'It started facing up and turned right 3 times: right, down, left.'],
 ['In a game, the music plays again and again. What does the program use?','a loop',['a sensor','a password'],'Music that repeats is played in a loop.'],
 ['Repeat 10 times: add 1 to the count, starting at 0. What is the count at the end?','10',['9','11'],'One is added each time round, 10 times.']];
G.loop=()=>{if(Math.random()<.4)return mc(LOOPQ,'lq')();const P=loopPuzzle();const right=[P.first,P.second];
 const wrongs=[[[P.first[0],P.first[1]+1],P.second],[P.first,[P.second[0],P.second[1]-1]],[[P.second[0],P.first[1]],[P.first[0],P.second[1]]],[P.first,[{U:'D',D:'U',L:'R',R:'L'}[P.second[0]],P.second[1]]]].filter(w=>w[0][1]>=1&&w[1][1]>=1).filter(w=>{let p=P.s.slice();for(const[d,k]of w)p=[p[0]+DIR[d][0]*k,p[1]+DIR[d][1]*k];return !(p[0]===P.g[0]&&p[1]===P.g[1])});
 const opts=shuffle([right,...shuffle(wrongs).slice(0,2)]);const cells={[P.g.join(',')]:'🌸'};
 return{key:'lp'+P.s+P.g+P.first,say:'Which program takes the robot to the flower?',html:grid(P.n,cells,P.s),opts:opts.map(o=>`<small style="font-size:22px">${loopTxt(o[0])}<br>then ${loopTxt(o[1])}</small>`),
  hear:opts.map(o=>loopSay(o[0])+', then '+loopSay(o[1])),ans:opts.indexOf(right),why:`Count the squares: the flower is ${P.first[1]} square${P.first[1]===1?'':'s'} ${WD[P.first[0]]}, then ${P.second[1]} square${P.second[1]===1?'':'s'} ${WD[P.second[0]]}. So the program is ${loopSay(P.first)}, then ${loopSay(P.second)}.`}};
G.loopfix=()=>{const P=loopPuzzle();const bugFirst=Math.random()<.5;const bad=bugFirst?P.first[1]+pick([-1,1]):P.second[1]+pick([-1,1]);const fixed=bugFirst?P.first[1]:P.second[1];
 const shown=bugFirst?[[P.first[0],bad],P.second]:[P.first,[P.second[0],bad]];
 const path=[];let p=P.s.slice();for(const[d,k]of[P.first,P.second])for(let i=0;i<k;i++){p=[p[0]+DIR[d][0],p[1]+DIR[d][1]];path.push(p.slice())}
 const cells={[P.g.join(',')]:'🌸'};const opts=numOpts(fixed,[bad,fixed+2,fixed-2,fixed+1,fixed-1].filter(x=>x>=1));const which=bugFirst?'first':'second';
 return{key:'lf'+P.s+P.g+bugFirst+bad,say:`The dotted squares show the way to the flower. The ${which} loop has the wrong number. What should it be?`,
  html:`<div class="cwrap">${grid(P.n,cells,P.s,path)}${prog([loopTxt(shown[0]),loopTxt(shown[1])])}</div>`,opts:opts.map(x=>`<span style="font-size:46px">${x}</span>`),hear:opts.map(String),ans:opts.indexOf(fixed),
  why:`Count the dotted squares going ${WD[(bugFirst?P.first:P.second)[0]]}: there are ${fixed}.`}};

/* ----- Year 3: the internet, respect and reporting ----- */
G.net=mc([['What is the internet?','a huge network of computers joined together around the world',['one very big computer','a website for games'],'The internet joins networks all over the world, so billions of computers, phones and tablets can share information.'],
 ['What is a computer network?','computers joined together so they can share information',['one computer on its own','a kind of keyboard'],'Computers on a network can share files, printers and messages.'],
 ['What is the World Wide Web?','all the web pages you can visit using the internet',['another name for every computer','the cables under the sea'],'The web is one service that runs on the internet. Email and video calls are others.'],
 ['Which program do you use to look at web pages?','a web browser',['a calculator app','a drawing app'],'A browser fetches web pages and shows them.'],
 ['What does a router do at home?','connects your home devices to the internet',['prints your pages','charges your tablet'],'The router links your home network to the internet.'],
 ['Where are websites kept?','on computers called servers',['inside your keyboard','on the glass of your screen'],'Servers store websites and send them to you when you ask.'],
 ['How does a message travel across the internet?','in small packets that are put back together at the end',['in one big piece, by post','carried by a pigeon'],'Data is split into packets. Each packet finds its own way, then they are joined again.'],
 ['Which of these uses the internet?','sending an email',['reading a paper book','drawing with crayons'],'Email travels over the internet.'],
 ['A web address like https://www.bbc.co.uk is called…','a URL',['a password','a packet'],'A URL tells the browser where to find a page.'],
 ['How does most internet data cross the oceans?','through cables on the seabed',['carried by ships in boxes','through the clouds in the sky'],'Very long cables on the sea floor carry most of the data between countries.'],
 ['How does Wi-Fi connect a tablet to the router?','by radio waves',['by a long piece of string','by sound you can hear'],'Wi-Fi uses radio waves, which you cannot see or hear.'],
 ['What is a link on a web page?','words or a picture you tap to go to another page',['a broken page','a kind of virus'],'Links join web pages together into a web.'],
 ['Can two people work on the same online document at once?','yes, if it is shared with both of them',['no, never','only if they sit at one computer'],'A shared document is kept on a server, so everyone it is shared with can open it over the internet and see each change as it is made.'],
 ['What do you tap to go from one web page to another?','a link',['the volume button','the camera'],'A link joins one page to another, so tapping it opens the other page.'],
 ['Which box at home sends out Wi-Fi and joins your home to the internet?','a router',['a kettle','a printer'],'The router sends Wi-Fi radio waves round your home and links it to the internet.'],
 ['You open a web page. Where does the page come from?','a server, over the internet',['from inside the screen glass','from the printer'],'Your browser asks a server for the page, and the server sends it back in packets.']],'nt');
G.safe2=mc([['Someone keeps sending you unkind messages. What should you do?','not reply, keep the messages, and tell a trusted adult',['send unkind messages back','delete everything and tell nobody'],'Replying can make it worse. Keeping the messages shows what happened, so a trusted adult can help stop it.'],
 ['What is cyberbullying?','being unkind to someone again and again using technology',['a robot that bullies people','fixing a broken computer'],'Cyberbullying is bullying online or by phone. Always tell a trusted adult.'],
 ['Which is the strongest password?','three random words and a number, like PurpleTigerSpoon27',['your own first name','password123'],'Long passwords made of random words are hard to guess.'],
 ['A friend asks for your password. What do you say?','no, passwords stay private',['yes, they are your friend','tell them half of it'],'Only you and your grown-ups should know your passwords.'],
 ['How can you report something upsetting on an app or website?','use its report button and tell a trusted adult',['write an angry comment','share it with your class'],'The report button tells the people who run the app or website, so they can take it down. A trusted adult can help you too.'],
 ['Is everything people say about themselves online true?','no, people can pretend to be someone else',['yes, always','only if they use emoji'],'People online are not always who they say they are.'],
 ['Before you post a comment, what should you ask yourself?','would I say this to their face?',['will it get the most likes?','is it in capital letters?'],'Be as kind online as you are face to face.'],
 ['Someone online asks you to keep your chat secret from your parents. What do you do?','tell a trusted adult straight away',['keep the secret','send them a photo'],'A safe person never asks you to keep secrets from your grown-ups.'],
 ['Which of these is personal information?','your address, school and phone number',['your favourite food','your favourite colour'],'Personal information can help a stranger find you. Keep it private.'],
 ['A video is going round of someone being laughed at. What is the right thing to do?','not share it, and tell a trusted adult',['share it with friends','add a laughing face'],'Sharing it spreads the unkindness.'],
 ['Why log out of your account on a shared computer?','so nobody else can use your account',['to save electricity','to make it run faster'],'If you stay logged in, the next person on that computer can get into your account and pretend to be you.'],
 ['A player in an online game asks to meet you. What do you do?','say no and tell a trusted adult',['meet them at the park','give them your address'],'Never meet someone you only know online. Tell a trusted adult.'],
 ['Which of these could you share online, with a grown-up\'s OK?','a picture you drew',['your home address','your password'],'A drawing is fine to share with a grown-up\'s OK, as long as it does not show your name, school or home. An address or password must stay private.']],'s2');

/* ----- Year 4: selection ----- */
/* the robot runs "repeat N: if blocked, turn right, else forward". Answer worked out by running it. */
function ifRun(n,s,h,rocks,N){let p=s.slice(),hd=h,turns=0;const seen=[];for(let i=0;i<N;i++){const d=DIR[HEAD[hd]],q=[p[0]+d[0],p[1]+d[1]];if(!inb(n,q)||rocks.has(q.join(','))){hd=(hd+1)%4;turns++}else p=q;seen.push(p.join(','))}return{p,hd,turns}}
/* audit 7 Dec 2026: the same run, told go by go (for the explanation and the walk-through) */
function ifTrace(n,s,h,rocks,N){let p=s.slice(),hd=h;const out=[];for(let i=0;i<N;i++){const d=DIR[HEAD[hd]],q=[p[0]+d[0],p[1]+d[1]];if(!inb(n,q)||rocks.has(q.join(','))){hd=(hd+1)%4;out.push(`Go ${i+1}: ${inb(n,q)?'a rock':'the edge'} is ahead, so turn right to face ${WD[HEAD[hd]]}`)}else{p=q;out.push(`Go ${i+1}: clear, so move ${WD[HEAD[hd]]}`)}}return out}
G.ifgrid=()=>{for(let g=0;g<500;g++){const n=5,s=[rnd(0,4),rnd(0,4)],h=rnd(0,3),rocks=new Set();while(rocks.size<3){const k=rnd(0,4)+','+rnd(0,4);if(k!==s.join(','))rocks.add(k)}
  const N=rnd(4,7),r=ifRun(n,s,h,rocks,N);if(r.turns<1||r.turns>2||(r.p[0]===s[0]&&r.p[1]===s[1]))continue;const end=r.p;
  const near=[[end[0]+1,end[1]],[end[0]-1,end[1]],[end[0],end[1]+1],[end[0],end[1]-1]].filter(p=>inb(n,p)&&!rocks.has(p.join(','))&&!(p[0]===s[0]&&p[1]===s[1]));if(near.length<2)continue;
  const pts=[end,...shuffle(near).slice(0,2)],it=shuffle(ITEMS).slice(0,3),cells={};rocks.forEach(k=>cells[k]='🪨');pts.forEach((p,i)=>cells[p.join(',')]=it[i][0]);const o=shuffle([0,1,2]);
  return{key:'ig'+s+h+[...rocks]+N,say:'Run the program in your head. The yellow arrow shows which way the robot faces. Where does it stop?',
   html:`<div class="cwrap">${grid(n,cells,s,null,h)}${prog([`🔁 repeat ${N} times:`,' if 🪨 or the edge is ahead','  ↻ turn right',' else','  ⬆️ move forward'])}</div>`,
   opts:o.map(i=>`<span style="font-size:52px">${it[i][0]}</span>`),hear:o.map(i=>it[i][1]),ans:o.indexOf(0),ig:{N,trace:ifTrace(n,s,h,rocks,N),end:it[0][1]},why:`${ifTrace(n,s,h,rocks,N).join('. ')}. That is all ${N} goes, so it stops on ${it[0][1]}.`}}};
const COND=[
 ()=>{const t=rnd(12,28),lim=pick([18,20,22]);const y=t>lim;return{q:`if temperature > ${lim} then say "Sun hat" else say "Coat". The temperature is ${t}.`,a:y?'Sun hat':'Coat',b:[y?'Coat':'Sun hat','Sun hat and Coat'],w:`${t} is ${y?'':'not '}more than ${lim}, so the ${y?'then':'else'} part runs.`}},
 ()=>{const s=rnd(6,14),lim=10;const y=s>=lim;return{q:`if score ≥ ${lim} then say "You win!" else say "Try again". The score is ${s}.`,a:y?'You win!':'Try again',b:[y?'Try again':'You win!','nothing'],w:`${s} is ${y?'':'not '}more than or equal to ${lim}, so the ${y?'then':'else'} part runs.`}},
 ()=>{const l=rnd(5,60),lim=30;const y=l<lim;return{q:`if light level < ${lim} then turn the lamp on else turn the lamp off. The light level is ${l}.`,a:y?'lamp on':'lamp off',b:[y?'lamp off':'lamp on','the lamp flashes'],w:`${l} is ${y?'':'not '}less than ${lim}, so the ${y?'then':'else'} part runs.`}},
 ()=>{const k=rnd(3,30);const y=k%2===0;return{q:`if the number is even then say "even" else say "odd". The number is ${k}.`,a:y?'even':'odd',b:[y?'odd':'even','both'],w:`${k} ${y?'can':'cannot'} be shared into two equal groups with none left over, so it is ${y?'':'not '}even and the ${y?'then':'else'} part runs.`}},
 ()=>{const d=pick([1,2,3,4,5,6,6,6]);const y=d===6;return{q:`if the dice shows 6 then move the counter else wait. The dice shows ${d}.`,a:y?'move the counter':'wait',b:[y?'wait':'move the counter','roll forever'],w:y?'It is a 6, so the then part runs.':`Only a 6 makes the then part run. ${d} is not 6.`}},
 ()=>{const sp=rnd(20,40),lim=30;const y=sp>lim;return{q:`if speed > ${lim} then flash the "Slow down" sign else show a smiley face. A car goes past at ${sp}.`,a:y?'"Slow down"':'smiley face',b:[y?'smiley face':'"Slow down"','both signs'],w:`${sp} is ${y?'':'not '}more than ${lim}, so only the ${y?'then':'else'} part runs.`}},
 ()=>{const m=rnd(0,4);const y=m===0;return{q:`if lives = 0 then show "Game over" else keep playing. Lives = ${m}.`,a:y?'"Game over"':'keep playing',b:[y?'keep playing':'"Game over"','both'],w:y?'Lives is exactly 0, so the then part runs.':`Lives is ${m}, not 0, so the else part runs.`}}];
const CONDMC=[['An if-else instruction runs…','only one of its two parts',['both parts','neither part'],'If the test is true the then part runs, otherwise the else part.'],
 ['Choosing what to do depending on a test is called…','selection',['repetition','a variable'],'Selection means the program picks which instructions to run.'],
 ['Which is a question a program can test?','is the score more than 10?',['what is your favourite song?','how are you feeling today?'],'A program tests things that are true or false.'],
 ['What does the symbol > mean?','more than',['less than','equals'],'The open side faces the bigger number, so 7 > 3 says 7 is more than 3.']];
G.cond=()=>{if(Math.random()<.2)return mc(CONDMC,'cm')();const f=pick(COND)();const o=shuffle([f.a,...f.b]);
 return{key:'cd'+f.q,say:'What does the program do?',html:prog(f.q.replace(/</g,'&lt;').replace(/>/g,'&gt;').split('. ').map((s,i,a)=>i<a.length-1?s:'▶ '+s)),opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o.map(x=>x.replace(/"/g,'')),ans:o.indexOf(f.a),why:f.w}};

/* ----- Year 4: searching well and internet services ----- */
G.search=mc([['Which search is best to find out how tall giraffes grow?','giraffe height',['animals','tell me everything about the world'],'Use a few important keywords: the animal (giraffe) and what you want to know (height).'],
 ['What are keywords in a search?','the important words you type in',['secret passwords','the keys on a piano'],'Keywords are the words that matter most for what you want to find. The search engine looks for them in web pages.'],
 ['Some results say "Ad" or "Sponsored". Why are they there?','a company paid for them to be shown',['they are always the best answer','the search engine checked they are true'],'Adverts are paid for. They are not always the best answer.'],
 ['How does a search engine choose the order of results?','it ranks the pages it thinks are most useful for your words',['alphabetical order','by the colour of each page'],'A search engine ranks pages using things like how well they match and how many other sites link to them.'],
 ['Is the first search result always true?','no, check it on other good websites',['yes, always','only on Mondays'],'Anyone can make a web page, so the top result can be wrong. Check the fact on two or three other good websites.'],
 ['What does a search engine do?','finds web pages that match your words',['builds new websites','repairs computers'],'It searches its huge list of web pages.'],
 ['How can you search for an exact phrase?','put it in "speech marks"',['type it in capital letters','type it backwards'],'Speech marks tell many search engines to keep the words together.'],
 ['You search "bat" and get cricket bats, not the animal. What do you do?','add another keyword, like "bat animal"',['give up','type bat five times'],'More keywords make the search more exact.'],
 ['Why might two people get different results for the same search?','search engines use things like where you are and what you searched before',['the internet is broken','one of them pressed harder'],'Results can change with your location and history.'],
 ['What is the home page of a website?','its main front page',['a page about houses','your bedroom'],'The home page links to the rest of the site.'],
 ['Which is the best way to search for a recipe for pancakes?','pancake recipe',['food','I am hungry what can I do'],'Short, exact keywords work best: the thing (pancake) and what you want (a recipe).'],
 ['A search for "Brighton weather" shows a box with tomorrow\'s forecast. Where did the search engine get it?','from weather forecasters it trusts',['it made it up','from your tablet\'s camera'],'Search engines do not make answers up. They take them from other websites and services, here weather forecasters.']],'se');
G.netsvc=mc([['Which uses the internet to let you see and talk to someone far away?','a video call',['a paper letter','a torch'],'A video call sends your picture and voice over the internet, so you can see and hear each other.'],
 ['Watching a film online while the data keeps arriving, bit by bit, is called…','streaming',['printing','scanning'],'Streaming plays the film as the data arrives.'],
 ['Saving your work "in the cloud" means…','it is saved on servers you reach over the internet',['it floats up into the sky','it is printed on paper'],'The cloud is other people\'s computers, reached over the internet.'],
 ['What do you need to send someone an email?','their email address',['their house key','their phone screen'],'An email address tells the message where to go.'],
 ['Which symbol is in every email address?','@',['#','£'],'@ is said "at", as in name at example dot com.'],
 ['Several pupils edit the same shared document from home. What is this?','working together online',['copying','streaming'],'They are all changing the same document over the internet from different places, so they are working together online.'],
 ['How do online maps know where the traffic jams are?','phones and sat navs share their location over the internet',['map makers drive every road each minute','they guess'],'Lots of devices report how fast they are moving.'],
 ['A school network lets pupils…','share files and printers',['charge their tablets','switch off the internet'],'A network joins the school\'s computers, so they can share files and printers.'],
 ['What is downloading?','copying a file from the internet onto your device',['deleting a file','switching off the router'],'Down: from the internet to you.'],
 ['What is uploading?','sending a file from your device to the internet',['printing a photo','making a file smaller'],'Up: from you to the internet.'],
 ['Which of these is NOT an internet service?','switching on a torch',['email','web pages'],'A torch needs no network at all.'],
 ['Messages, videos and web pages all travel across the internet as…','packets of data',['paper letters','sounds you can hear'],'Everything sent online is chopped into small packets that travel separately and join up again at the end.'],
 ['Online shopping, email and video calls are all…','services that use the internet',['kinds of computer','parts of a keyboard'],'The internet carries many different services.'],
 ['Which device sends data to the right computer on a network?','a router',['a printer','a speaker'],'A router reads where each packet is going and sends it the right way.']],'ns');

/* ----- Year 5: variables, inputs and outputs ----- */
const VARQ=[
 ()=>{const a=rnd(0,10),b=rnd(2,5),n=rnd(2,5),ans=a+b*n;return{l:[`score = ${a}`,`🔁 repeat ${n} times:`,` score = score + ${b}`],ans,c:[ans-b,ans+b,a+b,a+n],w:`Start at ${a} and add ${b} each time round: score goes ${Array.from({length:n+1},(_,i)=>a+b*i).join(', ')}. After ${n} turns, score is ${ans}.`}},
 ()=>{const a=rnd(26,40),b=rnd(2,5),n=rnd(2,5),ans=a-b*n;return{l:[`lives = ${a}`,`🔁 repeat ${n} times:`,` lives = lives − ${b}`],v:'lives',ans,c:[ans+b,ans-b,a-b,a-n],w:`Start at ${a} and take away ${b} each time round: lives goes ${Array.from({length:n+1},(_,i)=>a-b*i).join(', ')}. After ${n} turns, lives is ${ans}.`}},
 ()=>{const x=rnd(2,9),k=rnd(2,6),z=rnd(10,20);return{l:[`x = ${x}`,`y = x + ${k}`,`x = ${z}`],v:'y',ans:x+k,c:[z+k,z,x],w:`y was worked out when x was ${x}, so y = ${x+k}. Changing x afterwards does not change y.`}},
 ()=>{const a=rnd(1,4),n=rnd(2,4),ans=a*2**n;return{l:[`coins = ${a}`,`🔁 repeat ${n} times:`,` coins = coins × 2`],v:'coins',ans,c:[a*2*n,ans/2,ans*2,a+2*n],w:`Start at ${a} and double coins each time round: coins goes ${Array.from({length:n+1},(_,i)=>a*2**i).join(', ')}. After ${n} turns, coins is ${ans}.`}},
 ()=>{const a=rnd(3,9),b=rnd(2,8);return{l:[`a = ${a}`,`b = ${b}`,`a = a + b`,`b = a − b`],v:'b',ans:a,c:[b,a+b,a-b],w:`After line 3, a = ${a+b}. Then b = ${a+b} − ${b} = ${a}.`}},
 ()=>{const n=rnd(3,6);let t=0;for(let i=1;i<=n;i++)t+=i;return{l:['total = 0','count = 1',`🔁 repeat ${n} times:`,' total = total + count',' count = count + 1'],v:'total',ans:t,c:[t-n,t+n+1,n,n*2],w:`Each turn adds count to total, then count goes up by 1: total goes ${Array.from({length:n+1},(_,i)=>i*(i+1)/2).join(', ')}. That is ${n>4?`1 + 2 + … + ${n}`:Array.from({length:n},(_,i)=>i+1).join(' + ')} = ${t}.`}}];
G.var=()=>{const f=pick(VARQ)(),v=f.v||'score';const o=numOpts(f.ans,f.c);
 return{key:'vr'+f.l.join('|'),say:`Trace the program. What is the value of ${v} at the end?`,html:prog(f.l),opts:o.map(x=>`<span style="font-size:44px">${x}</span>`),hear:o.map(String),ans:o.indexOf(f.ans),why:f.w}};
G.io=mc([['Which is an input device?','a keyboard',['a speaker','a printer'],'A keyboard sends the letters you press into the computer, so it is an input. Speakers and printers give things out.'],
 ['Which is an output device?','a screen',['a microphone','a mouse'],'A screen shows you pictures from the computer, so it is an output. Microphones and mice put information in.'],
 ['A heating system measures how warm the room is with a…','sensor',['speaker','printer'],'A temperature sensor measures how warm it is and sends that into the computer, so it is an input.'],
 ['In a game, "when the space key is pressed, jump". What is the key press?','an input',['an output','a loop'],'The key press goes from you into the program, so it is an input.'],
 ['What is a variable?','a named store for a value that can change',['a button on the keyboard','a broken program'],'A variable is like a labelled box, such as score, lives or time, and the value in it can change.'],
 ['In a game, which is best kept in a variable?','the score',['the screen','the keyboard'],'The score changes as you play, so it lives in a variable.'],
 ['In a burglar alarm, which part is the output?','the siren',['the motion sensor','the keypad'],'The sensor is an input. The siren is an output.'],
 ['A tablet\'s touch screen is…','both an input and an output',['only an input','only an output'],'It shows pictures and feels your touch.'],
 ['Which sensor could turn on a light when it gets dark?','a light sensor',['a sound sensor','a tilt sensor'],'When it gets dark, it is less bright, and a light sensor measures how bright it is.'],
 ['What does a microphone do for a computer?','takes in sound',['shows pictures','prints words'],'A microphone picks up sound and sends it into the computer, so it is an input.'],
 ['A games controller buzzes in your hands. That buzz is…','an output',['an input','a variable'],'A tiny motor makes the buzz: an output.'],
 ['Why give a variable a clear name, like lives?','so you know what it stores',['so it runs faster','so it cannot change'],'Clear names make programs easier to read and fix.'],
 ['A step counter in a watch uses which input?','a motion sensor',['a speaker','a screen'],'A motion sensor feels each movement of your arm as you walk. Speakers and screens are outputs.']],'io');

/* ----- Year 5: reliable and responsible ----- */
G.reliable=mc([['How can you check whether a fact online is true?','see if several trustworthy websites agree',['believe the first site you find','check whether it has lots of pictures'],'Good facts can be found on more than one trustworthy site.'],
 ['Which website is most likely to be reliable about an illness?','the NHS website',['a blog with no name on it','a comment under a video'],'Health facts are best from experts such as the NHS.'],
 ['A photo shows a shark swimming down a city street. What should you think?','it could be edited or fake, so check first',['it must be real','share it quickly'],'Photos can be edited on a computer, so check a trusted news website before you believe it or share it.'],
 ['What is fake news?','false stories made to look like real news',['news from long ago','news about toys'],'Fake news is written to trick people.'],
 ['An advert says a toy is "the best in the world". This is…','an opinion meant to make you buy it',['a fact that has been proved','a science test'],'Nobody can check or prove "the best in the world", so it is an opinion. Adverts use words like that to make you want to buy.'],
 ['What helps you judge if a website is reliable?','who wrote it and when it was last updated',['the colour of the page','how big the writing is'],'Check the author, the date and whether they are experts.'],
 ['Some online encyclopedias can be edited by anyone. So you should…','check important facts with another source',['never use them','believe every word'],'Anyone can change those pages, so a mistake could slip in. They are a good place to start, but check important facts with another source.'],
 ['A headline says "You WON\'T BELIEVE this!!!" to make you click. This is called…','clickbait',['a cookie','a URL'],'Clickbait is written to get clicks, not to inform.'],
 ['What is a deepfake?','a fake video, picture or voice made with AI to look like a real person',['a very deep website','a broken video'],'Deepfakes can make people seem to say things they never said.'],
 ['A video star puts "#ad" (hashtag ad) on a post about a product. What does it mean?','a brand paid them, or gave them something, to show it',['they bought it themselves','it is on sale today'],'Hashtag ad means the post is an advert: a brand paid the star, or gave them something, to show the product.'],
 ['Which is a fact, not an opinion?','Paris is the capital of France',['chocolate is the best food','football is boring'],'A fact can be checked and proved.'],
 ['Why might a website only tell one side of a story?','it wants to persuade you or sell something',['websites are only allowed one side','it ran out of space'],'It wants you to think something or buy something, so it only shows the side that helps it.'],
 ['A shocking story is on one unknown website, but no news websites have it. It is probably…','not true',['definitely true','a secret'],'Real big news is reported by many news websites, so a shocking story that none of them have is probably made up.']],'rl');
G.respect=mc([['What is your digital footprint?','everything about you online that others can find',['a shoe print on a tablet','the size of your computer'],'Everything you post, like or share leaves a trail that others can find, like footprints.'],
 ['Why use privacy settings?','to choose who can see what you share',['to make the app faster','to get more followers'],'Privacy settings keep your things for the people you choose.'],
 ['Can you copy a picture from the internet and say you made it?','no, that is pretending someone else\'s work is yours',['yes, everything online is free','yes, if you change its colour'],'Say where it came from. The person who made it owns it.'],
 ['You delete a post. Is it gone for good?','not always, someone may have copied it',['yes, always','yes, after one minute'],'Someone may have saved, shared or screenshotted it before you deleted it, so think before you post.'],
 ['A group chat keeps leaving one person out on purpose. What do you do?','be kind, speak up, and tell a trusted adult',['join in','say nothing ever'],'Leaving someone out on purpose is a kind of bullying.'],
 ['In the UK, which free helpline can children call about worries?','Childline',['a pizza shop','the person upsetting you'],'Childline is a free helpline just for children: you can call them or chat online about any worry.'],
 ['Should you accept friend requests from people you do not know in real life?','no',['yes, all of them','only if they look friendly'],'Only connect with people you really know.'],
 ['Why do many social apps say you must be 13 or older?','to protect younger children and their personal information',['to sell more phones','because younger children type too slowly'],'The law protects the personal information of children under 13, and age rules help keep younger children safe.'],
 ['Before you share a photo of a friend, you should…','ask their permission',['add a funny caption','share it straight away'],'The photo shows them, so they should say yes before anyone else sees it.'],
 ['A website asks to know your location. What is the safe choice?','say no unless a grown-up agrees it is needed',['always say yes','share it with everyone'],'Your location tells people exactly where you are, so it is private. A grown-up can decide if the website really needs it.'],
 ['Your friend left their account logged in. Should you post something as a joke?','no, log them out and tell them',['yes, it is funny','yes, if nobody sees'],'A post from their account looks as if they wrote it, so a joke could upset people or get them into trouble. Logging them out keeps their account safe.'],
 ['What helps if you have been online for hours?','take a break and move about',['keep going all night','turn the brightness up'],'Regular breaks are good for your eyes and body.'],
 ['What does copyright mean?','the person who made something decides who can copy it',['anyone can copy anything','you must write in pen'],'The person who made a picture, song or story owns it, so you need their permission to copy it.']],'rp');

/* ----- Year 6: trace, debug, decompose ----- */
const TRACE=[
 ()=>{let x=rnd(10,30);const k=rnd(3,7),n=rnd(3,4),x0=x,sq=[x];for(let i=0;i<n;i++){x=x%2===0?x/2:x+k;sq.push(x)}return{l:[`x = ${x0}`,`🔁 repeat ${n} times:`,` if x is even then`,`  x = x ÷ 2`,` else`,`  x = x + ${k}`],v:'x',ans:x,w:`Halve x when it is even, add ${k} when it is odd: x goes ${sq.join(', ')}. After ${n} turns, x is ${x}.`}},
 ()=>{const n=rnd(5,9);let t=0;const od=[];for(let i=1;i<=n;i++)if(i%2){t+=i;od.push(i)}return{l:['total = 0',`for each number from 1 to ${n}:`,' if the number is odd then',`  total = total + the number`],v:'total',ans:t,w:`Only the odd numbers are added, the even ones are skipped: ${od.join(' + ')} = ${t}.`}},
 ()=>{const lim=rnd(20,60),st=rnd(2,5);let c=0,x=1;while(x<=lim){x*=st;c++}return{l:['x = 1','count = 0',`🔁 repeat until x > ${lim}:`,`  x = x × ${st}`,'  count = count + 1'],v:'count',ans:c,w:`x goes ${Array.from({length:c},(_,i)=>st**(i+1)).join(', ')}. ${x} is more than ${lim}, so the loop stops. That is ${c} times round, so count is ${c}.`}},
 ()=>{const a=rnd(2,6),b=rnd(7,12);let big=a,sm=b;if(a>b){big=a;sm=b}const m=Math.max(a,b);return{l:[`a = ${a}`,`b = ${b}`,'if a > b then','  biggest = a','else','  biggest = b','biggest = biggest × 2'],v:'biggest',ans:m*2,w:`${a} is not more than ${b}, so biggest = ${b}, then doubled: ${m*2}.`}},
 ()=>{const n=rnd(3,5),k=rnd(2,4);let s=0;for(let i=0;i<n;i++)for(let j=0;j<k;j++)s++;return{l:['stars = 0',`🔁 repeat ${n} times:`,`  🔁 repeat ${k} times:`,'    stars = stars + 1'],v:'stars',ans:n*k,w:`The inner loop runs ${k} times for each of the ${n} outer turns: ${n} × ${k} = ${n*k}.`}}];
G.trace=()=>{const f=pick(TRACE)();const o=numOpts(f.ans,[f.ans+1,f.ans-1,f.ans+2,f.ans*2,f.ans-2]);
 return{key:'tr'+f.l.join('|'),say:`Trace the program. What is the value of ${f.v} at the end?`,html:prog(f.l),opts:o.map(x=>`<span style="font-size:44px">${x}</span>`),hear:o.map(String),ans:o.indexOf(f.ans),why:f.w}};
const BUGS=[
 ()=>{const N=rnd(4,9);const good=['count = 1',`🔁 repeat ${N} times:`,' say count',' count = count + 1'];const fx=[[0,'count = 0','count should start at 1'],[1,`🔁 repeat ${N-1} times:`,`it must repeat ${N} times`],[3,' count = count + 2','it should add 1 each time']];return{goal:`say the numbers 1 to ${N}`,good,fx}},
 ()=>{const S=rnd(3,8);const good=['pen down',`🔁 repeat 4 times:`,` forward ${S}`,' turn right 90°'];const fx=[[1,'🔁 repeat 3 times:','a square has 4 sides'],[3,' turn right 60°','a square has right angles: 90°'],[0,'pen up','the pen must be down to draw']];return{goal:`draw a square with sides of ${S}`,good,fx}},
 ()=>{const N=rnd(3,6);const good=['total = 0','n = 1',`🔁 repeat ${N} times:`,' total = total + n',' n = n + 1'];const fx=[[0,'total = 1','total must start at 0'],[4,' n = n + 2','n should go up by 1'],[3,' total = total + 1','it should add n, not 1']];return{goal:`add up the numbers 1 to ${N}`,good,fx}},
 ()=>{const P=rnd(7,12);const good=['ask for the score',`if score ≥ ${P} then`,' say "Well done!"','else',' say "Keep trying"'];const fx=[[1,`if score > ${P} then`,`a score of exactly ${P} must get "Well done!" too, so the test must be "more than or equal to", not "more than"`],[2,' say "Keep trying"','the then part should praise'],[1,`if score ≥ ${P+5} then`,`it should test ${P}, not ${P+5}`]];return{goal:`say "Well done!" for a score of ${P} or more`,good,fx}},
 ()=>{const good=['set the light to red','wait','set the light to red and amber','wait','set the light to green','wait','set the light to amber'];const fx=[[4,'set the light to amber','after red and amber comes green'],[2,'set the light to green','red and amber comes before green'],[6,'set the light to red and amber','after green comes amber on its own']];return{goal:'run a UK traffic light: red, red and amber, green, amber',good,fx}}];
G.debug2=()=>{const t=pick(BUGS)();const[ln,bad,w]=pick(t.fx);const lines=t.good.slice();lines[ln]=bad;const o=shuffle(lines.map((_,i)=>i)).filter(i=>i!==ln).slice(0,2).concat(ln);const opts=shuffle(o);
 return{key:'db'+t.goal+ln+bad,say:`The program should ${t.goal}. Which line has the bug?`,html:prog(lines.map((l,i)=>`<b>${i+1}</b>&nbsp; ${l.trim()}`).map((l,i)=>' '.repeat((lines[i].match(/^ */)[0].length))+l)),
  opts:opts.map(i=>`<span style="font-size:40px">line ${i+1}</span>`),hear:opts.map(i=>'line '+(i+1)),ans:opts.indexOf(ln),why:`Line ${ln+1}: ${w}.`}};
G.decomp=mc([['In computing, what does decomposition mean?','breaking a big problem into smaller parts',['food going rotten','building a robot'],'Small parts are easier to solve one at a time.'],
 ['You are making a maze game. Which is a sensible way to break it down?','player moves, walls, goal, score',['make the whole game in one go','choose the colours first and stop'],'Each part can be built and tested on its own.'],
 ['Why test a program in small parts?','it is easier to find where a bug is',['it makes the program longer','testing is not needed'],'If only one small part is new, the bug must be in that part.'],
 ['What is a procedure (or function) in a program?','a named set of instructions you can use again',['a kind of bug','a screen'],'Write it once, use it many times.'],
 ['In a flowchart, what does a diamond shape mean?','a decision with a yes or no answer',['the start','an action'],'A diamond asks a yes or no question, and the chart goes one of two ways.'],
 ['In a flowchart, what does a rectangle mean?','an action or instruction',['a decision','the end'],'A rectangle holds one step the program carries out, like "move 10 steps".'],
 ['In a flowchart, what does a rounded shape mean?','start or end',['a loop','a question'],'Rounded shapes start and stop the chart.'],
 ['Why plan an algorithm before you write the code?','to think it through and spot problems early',['plans make code slower','so you never need to test'],'Mistakes found on paper are quick to fix. Hidden in the code, they become bugs.'],
 ['What is abstraction?','leaving out details you do not need',['adding extra details','deleting the program'],'The Tube map leaves out the streets so the lines are clear.'],
 ['Why might engineers test a traffic light program in a simulation first?','it is safe and cheap to test before the real lights',['simulations are always wrong','it is more fun to crash cars'],'Simulations let you find bugs safely.'],
 ['Breaking down "make a cup of tea": which is one smaller part?','boil the water',['be thirsty','own a kitchen'],'Each step is a small job.'],
 ['You spot the same three steps written five times. What should you do?','put them in a loop or a procedure',['copy them five more times','delete them'],'A loop or a procedure lets you write the three steps once and use them five times, so the program is shorter and a fix only needs making in one place.'],
 ['Which tells you a program works as it should?','test it with different inputs',['look at it once','run it with your eyes shut'],'Try ordinary inputs, inputs right at the limits, and wrong inputs.']],'dc');

/* ----- Year 6: data ----- */
const COLS=['A','B','C'];
G.sheet=()=>{const v=[[rnd(2,12),rnd(2,12),rnd(2,12)],[rnd(2,12),rnd(2,12),rnd(2,12)],[rnd(2,12),rnd(2,12),rnd(2,12)]];const cell=(c,r)=>v[r-1][COLS.indexOf(c)];const rc=()=>[pick(COLS),rnd(1,3)];
 /* audit 7 Dec 2026 (computing-dt-5): each kind carries its own symbol note (s) and a worked explanation in words (w) */
 const nm=a=>a.join(''),is2=(a,b)=>`${nm(a)} is ${cell(...a)} and ${nm(b)} is ${cell(...b)}.`;
 const kinds=[()=>{const[a,b]=[rc(),rc()];if(a.join()===b.join())return null;return{f:`=${a.join('')}+${b.join('')}`,ans:cell(...a)+cell(...b),c:[cell(...a)*cell(...b),cell(...a)+cell(...b)+1,cell(...a)],s:'',w:`${is2(a,b)} ${cell(...a)} plus ${cell(...b)} is ${cell(...a)+cell(...b)}.`}},
  ()=>{const c=pick(COLS);return{f:`=SUM(${c}1:${c}3)`,ans:cell(c,1)+cell(c,2)+cell(c,3),c:[cell(c,1)+cell(c,3),cell(c,1)+cell(c,2),cell(c,3)],s:` SUM adds up every cell from ${c}1 to ${c}3.`,w:`SUM adds ${c}1, ${c}2 and ${c}3: ${cell(c,1)} plus ${cell(c,2)} plus ${cell(c,3)} is ${cell(c,1)+cell(c,2)+cell(c,3)}.`}},
  ()=>{const r=rnd(1,3);return{f:`=SUM(A${r}:C${r})`,ans:v[r-1].reduce((a,b)=>a+b,0),c:[v[r-1][0]+v[r-1][2],v[r-1][0]+v[r-1][1],v[r-1][2]],s:` SUM adds up every cell from A${r} to C${r}.`,w:`SUM adds A${r}, B${r} and C${r}: ${v[r-1].join(' plus ')} is ${v[r-1].reduce((a,b)=>a+b,0)}.`}},
  ()=>{const[a,b]=[rc(),rc()];if(a.join()===b.join())return null;return{f:`=${a.join('')}*${b.join('')}`,ans:cell(...a)*cell(...b),c:[cell(...a)+cell(...b),cell(...a)*cell(...b)+cell(...a),cell(...b)],s:' The * sign means times.',w:`${is2(a,b)} ${cell(...a)} times ${cell(...b)} is ${cell(...a)*cell(...b)}.`}},
  ()=>{const[a,b]=[rc(),rc()];if(cell(...a)<=cell(...b))return null;return{f:`=${a.join('')}-${b.join('')}`,ans:cell(...a)-cell(...b),c:[cell(...a)+cell(...b),cell(...b),cell(...a)],s:' The minus sign means take away.',w:`${is2(a,b)} ${cell(...a)} take away ${cell(...b)} is ${cell(...a)-cell(...b)}.`}}];
 let k=null;while(!k)k=pick(kinds)();const o=numOpts(k.ans,k.c.concat([k.ans+1,k.ans-1]));
 const tbl=`<table class="c36s"><tr><th></th>${COLS.map(c=>`<th>${c}</th>`).join('')}</tr>${v.map((r,i)=>`<tr><th>${i+1}</th>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}<tr><th>4</th><td colspan="3" class="f">${k.f}</td></tr></table>`;
 return{key:'sh'+v.flat().join(',')+k.f,say:`What will the formula in row 4 show?${k.s}`,html:tbl,opts:o.map(x=>`<span style="font-size:44px">${x}</span>`),hear:o.map(String),ans:o.indexOf(k.ans),
  why:k.w}};
/* audit 7 Dec 2026 (computing-dt-5): the symbol choices are spoken as words (equals sign, question mark, hash sign) */
G.data=(g=>()=>{const q=g();const SYM={'=':'equals sign','?':'question mark','#':'hash sign'};if(q.hear.some(h=>SYM[h]))q.hear=q.hear.map(h=>SYM[h]||h);return q})(mc([['Which graph best shows how the temperature changes through a day?','a line graph',['a pie chart','a pictogram'],'Line graphs show change over time.'],
 ['Which chart best compares how many pupils have each kind of pet?','a bar chart',['a line graph','a map'],'Bar charts compare groups.'],
 ['Which chart best shows how a whole class gets to school, as parts of the whole?','a pie chart',['a line graph','a timeline'],'Each slice is part of the whole.'],
 ['In a database of animals, all the information about one animal is…','a record',['a field','a chart'],'A record holds everything about one animal, like one card in a card index. A field is one kind of information, like number of legs, for every animal.'],
 ['In a database of animals, "number of legs" for every animal is…','a field',['a record','a formula'],'A field is one kind of information.'],
 ['Putting results in order from smallest to largest is called…','sorting',['deleting','printing'],'Sorting puts records in order.'],
 ['Showing only the animals that can fly is called…','filtering',['sorting','typing'],'A filter hides the records that do not match.'],
 ['In a spreadsheet, the cell in column B, row 3 is called…','B3',['3B','C2'],'Column letter first, then row number.'],
 ['Why use a formula instead of typing the answer yourself?','it updates when the numbers change',['it looks prettier','it stops the numbers changing'],'Change a number and the formula works it out again.'],
 ['A data logger with a temperature sensor…','measures and records the temperature on its own over time',['makes the room warmer','prints a thermometer'],'Data loggers collect readings while you are away.'],
 ['What does every spreadsheet formula start with?','=',['?','#'],'The = sign tells the spreadsheet to work something out.'],
 ['Which survey question is easiest to count the answers to?','Which of these four fruits do you like best?',['Tell me everything about food.','Why do people eat?'],'Questions with set choices give data you can count.'],
 ['Why should the bars on a bar chart start from zero?','so the bars can be compared fairly',['so the chart looks taller','it does not matter'],'Starting higher makes small differences look huge.']],'da'));

/* look */
const st=document.createElement('style');st.textContent=`.c36p{background:#1f2366;border:3px solid #3d4299;border-radius:14px;padding:8px 16px;font:600 22px/1.5 ui-monospace,Menlo,monospace;color:#ffe48a;text-align:left;margin:6px auto;max-width:520px}
.c36s{border-collapse:collapse;margin:0 auto;font:600 24px Fredoka,sans-serif}.c36s td,.c36s th{border:2px solid #3d4299;padding:6px 16px;min-width:52px;text-align:center}.c36s th{background:#2c3180;color:#c8c6ff}.c36s td{background:#fff;color:#1f2366}.c36s td.f{color:#0b6e3a;text-align:left;font-family:ui-monospace,Menlo,monospace}`;document.head.appendChild(st);
L.y36=true;
})();
