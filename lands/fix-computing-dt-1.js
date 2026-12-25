/* audit 7 Dec 2026: fixes for the units in packet computing-dt-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:code:order, arrow1, prog, algo, debug, predict, tech. */
(function(){const T=TEACH;const CL=window.LK&&LK.LANDS&&LK.LANDS.code;if(!CL||!T.U['K:code:order'])return;
const V=T.v,A=T.A,esc=T.esc;
/* the voice reads words, not emoji */
const SAYEMO={'⬆️':'up','⬇️':'down','⬅️':'left','➡️':'right','↺':'','↻':'','🔁':'repeat'};
const sayClean=t=>T.strip(t).replace(/⬆️|⬇️|⬅️|➡️|↺|↻|🔁/g,m=>SAYEMO[m]).replace(/\p{Extended_Pictographic}️?/gu,'').replace(/[✓✗]/g,'').replace(/\s+([:,.!?])/g,'$1').replace(/\s+/g,' ').trim();
const b=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:sayClean(o.say||text)}));
const rv=(text,html,o={})=>b(text,html,Object.assign({reveal:true},o));
const tap=(text,html,opts,ans,no)=>({text,say:sayClean(text),html,tap:{opts,ans,no:no||'Not that one. Look again.'}});
const steps=a=>`<div style="text-align:left;font-size:24px;line-height:1.45">${a.map(x=>`<div class="ts">${x}</div>`).join('')}</div>`;
const DIR={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]};
const SYM={U:'⬆️',D:'⬇️',L:'⬅️',R:'➡️'};const SAYW={U:'up',D:'down',L:'left',R:'right'};
const NEXTW={U:'above',D:'below',L:'to the left',R:'to the right'};
const WHERE={U:'just above the robot',D:'just below the robot',L:'just to the left of the robot',R:'just to the right of the robot'};
const cpx=n=>n>=5?62:72;
const grid=(n,cells,robot,trail)=>{const t=new Set((trail||[]).map(p=>p.join(',')));let h=`<div class="cg" style="--n:${n};--c:${cpx(n)}px">`;
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){const k=r+','+c;h+=`<span class="cc${t.has(k)?' tr':''}">${cells[k]||''}</span>`}
 return h+`<span class="cbot" style="--r:${robot[0]};--cc:${robot[1]};--h:0deg">🤖</span></div>`};
const parseGrid=html=>{const n=+((/--n:(\d+)/.exec(html)||[])[1]||4);const cells={},trail=[];
 for(const m of String(html).matchAll(/<span class="cc( tr)?" data-rc="(\d+),(\d+)">([^<]*)<\/span>/g)){if(m[4])cells[m[2]+','+m[3]]=m[4];if(m[1])trail.push([+m[2],+m[3]])}
 const rb=/--r:(\d+);--cc:(\d+)/.exec(html)||[0,0,0];return{n,cells,trail,robot:[+rb[1],+rb[2]]}};
const progLine=p=>`<div class="cprog">${p.map(s=>`<span>${SYM[s]}</span>`).join('')}</div>`;
const wrap=(...h)=>`<div class="cwrap">${h.join('')}</div>`;
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;

/* =========================== K:code:order (Reception) =========================== */
const ordParse=it=>{const m=/^First (.*?)\. Next (.*?)\. Last (.*?)\./.exec(it.why||'');const w=/comes next\?/.test(it.say||'')?'next':/comes last\?/.test(it.say||'')?'last':'first';
 return{t:String(it.say||'').split('.')[0],w,ord:m?[m[1],m[2],m[3]]:[]}};
const ordAsk={first:'What do you do first?',next:'What do you do now?',last:'Which one is last?'};
const orderWalk=it=>{const{t,w,ord:o}=ordParse(it);const ch=T.choices(it);const a=A(it);
 const pre=w==='first'?[b(`${t}: think how you do it. ${ordAsk.first}`,V.chips(ch.map(esc))),
   b('Try each step at the start. Can you do it yet?')]
  :w==='next'?[b(`${t}: you did the first step: ${o[0]||'the first step'}.`,V.chips(ch.map(esc))),
   b('What do you do straight after that?')]
  :[b(`${t}: think how you do it. Go right to the end.`,V.chips(ch.map(esc))),
   b(`${ordAsk.last} That one is last.`)];
 const why=w==='first'?'you start with it':w==='next'?'it comes after the first step':'it comes at the end';
 return[...pre,rv(`${o.map((x,i)=>`${i+1}. ${x}`).join(', ')}. So the ${w} step is: ${a}.`,o.length?steps(o.map((x,i)=>`${i+1}. ${esc(x)}`)):'',
  {say:`First ${o[0]||''}. Next ${o[1]||''}. Last ${o[2]||''}. So the ${w} step is: ${a}.`})]};
T.fix('K:code:order',{
 lesson:ex=>{const out=[b('An algorithm is a list of steps in order. Think how you do the job.'),
  b('How do you have a bath? First run the water. Next get in and wash. Last, dry with a towel.',steps(['1. 🚰 run the water','2. 🛁 get in and wash','3. 🧺 dry with a towel'])),
  b('First is the step you start with. Next comes after it. Last is at the end.',steps(['first: before the others','next: straight after the first','last: when everything else is done']))];
  if(!ex||!ex.opts)return out;out.push(...orderWalk(ex).filter(x=>!x.reveal));
  out.push({text:'So which is the answer? You choose!',say:'So which is the answer? You choose!',html:`<div class="tv-big">${esc(ex.say)}</div>`,tap:{opts:T.choices(ex).map(esc),ans:ex.ans,no:'Not that one. Picture yourself doing it again.'}});return out},
 walk:orderWalk,
 cue:it=>'Picture yourself doing it. '+ordAsk[ordParse(it||{}).w],
 why:[T.mc('You put on shoes and socks. Which is first?','socks',['shoes','a hat'],'Shoes go on top of socks. So the order matters.'),
  T.mc('What do we call a list of steps in order?','an algorithm',['a bug','a battery'],'A list of steps in order is an algorithm.'),
  T.mc('Sam put his coat on. Then he put his jumper on. What was wrong?','the order',['the coat','nothing'],'The jumper goes on first. Then the coat goes on top.')]});

/* =========================== robot grids: one arrow (Reception) and predict (Year 1) =========================== */
const predInfo=it=>{const m=/^pr(\d+),(\d+)([UDLR]+)$/.exec(it.key||'');if(!m)return null;const G=parseGrid(it.html);const start=[+m[1],+m[2]],prog=m[3].split('');
 const r=CL.runAbs(G.n,start,prog,new Set());return{G,start,prog,path:r.path,end:r.path[r.path.length-1]}};
/* one arrow */
const arrowWalk=it=>{const P=predInfo(it);if(!P)return[b('Put your finger on the robot. Look at the arrow and move one square that way.'),rv(`It lands on ${A(it)}.`)];
 const s=P.prog[0],d=SAYW[s],G=P.G;const emo=G.cells[P.end.join(',')]||'';
 return[b(`Look at the arrow: ${SYM[s]} points ${d}. Put your finger on the robot.`,wrap(grid(G.n,G.cells,P.start),progLine(P.prog)),{say:`Look at the arrow. It points ${d}. Put your finger on the robot.`}),
  b(`Move your finger ONE square ${d}. What is there?`,grid(G.n,G.cells,P.start)),
  rv(`The ${d} arrow ${SYM[s]} goes one square ${d}. It gets to ${emo}: ${A(it)}.`,grid(G.n,G.cells,P.end,P.path.slice(1)),{say:`The ${d} arrow goes one square ${d}. It gets to ${A(it)}.`})]};
T.fix('K:code:arrow1',{
 lesson:ex=>{const out=[b('One arrow is ONE square. Look which way the arrow points.',V.chips(['⬆️ up','⬇️ down','⬅️ left','➡️ right']),{say:'One arrow is one square. It goes the way the arrow points.'}),
  b('This arrow points up. Put your finger on the robot. Move it one square up.',wrap(grid(3,{'0,1':'⭐','1,2':'🍓'},[1,1]),progLine(['U']))),
  b('One square up from the robot is the star. So the robot lands on the star.',grid(3,{'0,1':'⭐','1,2':'🍓'},[0,1],[[0,1]]))];
  if(!ex||!ex.opts)return out;out.push(...arrowWalk(ex).filter(x=>!x.reveal));
  out.push({text:'So where will it be? You choose!',say:'So where will it be? You choose!',html:ex.html,tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Move your finger just one square.'}});return out},
 walk:arrowWalk,
 cue:it=>{const P=it&&predInfo(it);return P?`Put your finger on the robot. Move it one square ${SAYW[P.prog[0]]}.`:'Finger on the robot. Move it one square the way the arrow points.'},
 why:[T.mc('How far does the robot go for one arrow?','one square',['to the edge','two squares'],'One arrow is just one square.'),
  T.mc('The robot is under a star. It goes one square up. Where is it?','on the star',['under the star','next to the star'],'The star is one square up. So the robot gets to the star.')]});

/* predict: several arrows */
const predWalk=it=>{const P=predInfo(it);if(!P)return[b('Put your finger on the robot. Move one square for each arrow, in order.'),rv(`It stops at ${A(it)}.`)];
 const{G,start,prog,path,end}=P;const n=prog.length;const emo=G.cells[end.join(',')]||'';
 const done=prog.slice(0,-1).map((s,i)=>`${i+1}. ${SYM[s]} one square ${SAYW[s]}`);
 const doneSay=prog.slice(0,-1).map((s,i)=>`${['First','Second','Third','Fourth'][i]} arrow: one square ${SAYW[s]}.`).join(' ');
 const out=[b(`Put your finger on the robot. There are ${n} arrows. Move one square for each arrow. Go from left to right.`,wrap(grid(G.n,G.cells,start),progLine(prog)))];
 out.push(b(`Move your finger: ${done.join(', ')}. Now do the last arrow, ${SYM[prog[n-1]]}.`,wrap(grid(G.n,G.cells,path[n-1],path.slice(1,-1)),steps(done)),{say:`Move your finger. ${doneSay} Now do the last arrow: one square ${SAYW[prog[n-1]]}.`}));
 out.push(rv(`The last arrow ${SYM[prog[n-1]]} takes it one square ${SAYW[prog[n-1]]}, to ${emo}: it stops at ${A(it)}.`,grid(G.n,G.cells,end,path.slice(1)),{say:`The last arrow takes it one square ${SAYW[prog[n-1]]}. It stops at ${A(it)}.`}));return out};
T.fix('K:code:predict',{
 lesson:ex=>{const ws={'0,0':'🍎','1,2':'⭐','2,2':'🍌'};const out=[b('Where will the robot stop? Move your finger one square for each arrow. Go from left to right.'),
  b('Try this one: ⬆️ ➡️ ➡️. Say each arrow out loud as you move: up, right, right.',wrap(grid(3,ws,[2,0]),progLine(['U','R','R'])),{say:'Try this one. Say each arrow out loud as you move: up, right, right.'}),
  b('Up. Then right. Then right again. The robot stops on the star.',wrap(grid(3,ws,[1,2],[[1,0],[1,1],[1,2]]),steps(['1. ⬆️ one square up','2. ➡️ one square right','3. ➡️ one square right'])))];
  if(!ex||!ex.opts)return out;out.push(...predWalk(ex).filter(x=>!x.reveal));
  out.push({text:'So where will it stop? You choose!',say:'So where will it stop? You choose!',html:ex.html,tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Follow every arrow again.'}});return out},
 walk:predWalk,
 cue:it=>{const P=it&&predInfo(it);return P?`Put your finger on the robot. There are ${P.prog.length} arrows. Move one square for each.`:'Finger on the robot. Move one square for each arrow, in order.'},
 why:[T.mc('You check the arrows before you press Go. What can you find?','a bug',['a flower','a friend'],'Then you can fix it before the robot moves.'),
  T.mc('Where will the robot stop? What do you do?','Follow each arrow',['Look at one arrow','Shut your eyes'],'Each arrow moves the robot. So follow them all.')]});

/* =========================== K:code:debug (Year 1) =========================== */
const dbgInfo=it=>{const m=/^dbg(\d),(\d)(\d),(\d)([UDLR]+)$/.exec(it.key||'');if(!m)return null;const G=parseGrid(it.html);
 const start=[+m[1],+m[2]],bug=m[5].split('');const tr=new Set(G.trail.map(p=>p.join(',')));const seen=new Set([start.join(',')]);let p=start.slice();const good=[];
 for(let i=0;i<bug.length;i++){const nx=Object.keys(DIR).map(d=>[d,[p[0]+DIR[d][0],p[1]+DIR[d][1]]]).find(([d,q])=>tr.has(q.join(','))&&!seen.has(q.join(',')));if(!nx)break;good.push(nx[0]);seen.add(nx[1].join(','));p=nx[1]}
 let bi=bug.findIndex((s,i)=>s!==good[i]);if(bi<0)bi=it.ans;return{G,start,bug,good,bi}};
const dbgWalk=it=>{const D=dbgInfo(it);if(!D)return[b('Put your finger on the robot. Check each step in order: does it go onto the next dotted square?'),rv(`The bug is ${A(it)}.`)];
 const{bug,good,bi}=D;
 const checks=bug.slice(0,bi).map((s,i)=>`Step ${i+1} ${SYM[s]} ${SAYW[s]} ✓`);
 const g=good[bi];const pre=checks.length?(checks.length===1?'Step 1 is right. ':`Steps 1 to ${checks.length} are right. `):'';
 const pre2=`Start with step 1. Does it go to the next dotted square? Now check the next step. Stop when a step goes the wrong way.`;
 return[b('Put your finger on the robot. Check each step. Does it go to the next dotted square?',it.html),
  b(pre2,progLine(bug)),
  rv(`${pre}The bug is step ${bi+1}, ${SAYW[bug[bi]]} ${SYM[bug[bi]]}. The next dotted square is ${g?NEXTW[g]:'another way'}.${g?` Change it to ${SAYW[g]} ${SYM[g]}.`:''}`,
   steps([...checks,`Step ${bi+1} ${SYM[bug[bi]]} ${SAYW[bug[bi]]} ✗ should be ${g?SYM[g]+' '+SAYW[g]:'?'}`]),
   {say:`${pre}The bug is step ${bi+1}, ${SAYW[bug[bi]]}. The next dotted square is ${g?NEXTW[g]:'another way'}.${g?` Change it to ${SAYW[g]}.`:''}`})]};
T.fix('K:code:debug',{
 lesson:ex=>{const wg=grid(3,{'0,2':'🌸'},[1,0],[[1,1],[1,2],[0,2]]);
  const out=[b('A bug is a mistake in a program. Debugging means finding it and fixing it.'),
   b('The dotted squares show the way. The steps are ➡️ ⬇️ ⬆️. Check each step with your finger.',wrap(wg,progLine(['R','D','U'])),{say:'The dotted squares show the way. The steps are: right, down, up. Check each step with your finger.'}),
   b('Step 1 ➡️ is right ✓. Step 2 ⬇️ goes off the dots ✗. So step 2 is the bug. Change it to ➡️.',steps(['Step 1 ➡️ right ✓','Step 2 ⬇️ down ✗ should be ➡️ right']),{say:'Step 1, right. That is on the dots. Step 2, down. That goes off the dots! So step 2 is the bug. Change it to right.'})];
  if(!ex||!ex.opts)return out;out.push(...dbgWalk(ex).filter(x=>!x.reveal));
  out.push({text:'So which step is the bug? You choose!',say:'So which step is the bug? You choose!',html:ex.html,tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Check each step against the dotted squares.'}});return out},
 walk:dbgWalk,
 cue:'Finger on the robot. Check each step in order: does it go onto the next dotted square?',
 why:[T.mc('You want to find a bug. What do you do?','Check each step',['Delete it all','Press Go again'],'Check each step in order. Then you see which one is wrong.'),
  T.mc('Which step do you check first?','step 1',['the last step','any step'],'The robot starts with step 1. So you do too.'),
  T.mc('You find the bug. What do you change?','just that step',['every step','nothing'],'The other steps work. So just fix the wrong one.')]});

/* =========================== K:code:prog (Year 1) =========================== */
const progInfo=it=>{const G=parseGrid(it.html);const gk=Object.keys(G.cells).find(k=>G.cells[k]==='🌸');const goal=gk?gk.split(',').map(Number):G.robot;
 const sol=CL.solve(G.n,G.robot,goal,new Set(),false,0)||[];return{n:G.n,cells:G.cells,start:G.robot,goal,sol}};
const herProg=it=>{try{if(window.__lkQ!==it)return null;const sp=[...document.querySelectorAll('#lkO .cprog span')].map(s=>s.textContent.trim());if(!sp.length)return null;
 const back={'⬆️':'U','➡️':'R','⬇️':'D','⬅️':'L'};const p=sp.map(s=>back[s]);return p.every(Boolean)?p:null}catch(e){return null}};
const trace=(P,prog)=>{let p=P.start.slice();const lines=[],path=[p.slice()];let bump=-1;
 for(let i=0;i<prog.length;i++){const s=prog[i];const d=DIR[s];const q=[p[0]+d[0],p[1]+d[1]];const out=q[0]<0||q[1]<0||q[0]>=P.n||q[1]>=P.n;
  if(out){bump=i;lines.push(`${i+1}. ${SYM[s]} ${SAYW[s]}: bump! The edge of the garden is in the way.`);break}
  p=q;path.push(p.slice());lines.push(`${i+1}. ${SYM[s]} one square ${SAYW[s]}`)}
 return{lines,path,end:p,bump,ok:bump<0&&p[0]===P.goal[0]&&p[1]===P.goal[1]}};
const progWalk=it=>{const P=progInfo(it);const g0=grid(P.n,P.cells,P.start);const out=[];const her=herProg(it);
 if(her&&her.length){const t=trace(P,her);const gh=grid(P.n,P.cells,t.end,t.path.slice(1));
  out.push(b('Let\'s debug it. Put your finger on the robot and follow YOUR program, one arrow at a time.',wrap(g0,progLine(her))));
  const dist=q=>{const s0=CL.solve(P.n,q,P.goal,new Set(),false,0);return s0?s0.length:99};let off=-1,pp=P.start.slice(),dd=dist(pp);
  for(let i=0;i<her.length&&i!==t.bump;i++){const d=DIR[her[i]];pp=[pp[0]+d[0],pp[1]+d[1]];const nd=dist(pp);if(nd>=dd){off=i;break}dd=nd}
  const left=dist(t.end);
  const bug=off>=0&&(t.bump<0||off<t.bump)?`Arrow ${off+1} ${SYM[her[off]]} takes the robot away from the flower. That is the first mistake: keep the arrows before it, and fix it from there.`
   :t.bump>=0?`Arrow ${t.bump+1} is the mistake: it bumps into the edge. Keep the arrows before it, and fix it from there.`:t.ok?'This one works!':`Every arrow helped, but the program stops too soon: the robot needs ${plural(left,'more arrow')} to reach the flower.`;
  const bugSay=off>=0&&(t.bump<0||off<t.bump)?bug.replace(SYM[her[off]],SAYW[her[off]]):bug;
  out.push(b(bug,wrap(gh,steps(t.lines.map(esc))),{say:bugSay}))}
 else out.push(b('Put your finger on the robot. One arrow is one square.',g0));
 out.push(b('Count the squares to the flower. How many up or down? How many left or right? You need one arrow for each.',g0));
 const dr=P.goal[0]-P.start[0],dc=P.goal[1]-P.start[1];const parts=[];if(dr)parts.push(`${plural(Math.abs(dr),'square')} ${dr>0?'down':'up'}`);if(dc)parts.push(`${plural(Math.abs(dc),'square')} ${dc>0?'right':'left'}`);
 const ts=trace(P,P.sol);
 out.push(rv(`The flower is ${parts.join(' and ')}. That is ${plural(P.sol.length,'arrow')}: ${P.sol.map(s=>SYM[s]).join(' ')}. Now press the arrows and Go!`,wrap(grid(P.n,P.cells,ts.end,ts.path.slice(1)),steps(ts.lines.map(esc))),
  {say:`The flower is ${parts.join(' and ')}. That is ${plural(P.sol.length,'arrow')}: ${P.sol.map(s=>SAYW[s]).join(', ')}. Now press the arrows and Go!`}));
 return out};
T.fix('K:code:prog',{
 lesson:ex=>{const out=[b('A program is a list of steps. The robot does them in order. One arrow is one square.',V.chips(['⬆️ up','➡️ right','⬇️ down','⬅️ left']),{say:'A program is a list of steps. The robot does them in order. One arrow is one square.'}),
  tap('The flower is one square right. Which arrow?',grid(2,{'0,1':'🌸'},[0,0]),['⬆️','➡️','⬇️','⬅️'],1,'Not that one. Which way is the flower?'),
  b('The flower is 1 square up and 2 squares right. That is 3 arrows: ⬆️ ➡️ ➡️.',grid(3,{'0,2':'🌸'},[1,0]),{say:'The flower is 1 square up and 2 squares right. That is 3 arrows: up, right, right.'})];
  if(!ex||!ex.html)return out;out.push(...progWalk(ex).filter(x=>!x.reveal).slice(-1));
  const n=progInfo(ex).sol.length;const o=[...new Set([n-1,n,n+1].filter(x=>x>0))];
  out.push(tap('How few arrows get the robot to the flower?',ex.html,o.map(String),o.indexOf(n),'Count again. You need one arrow for each square.'));return out},
 walk:progWalk,
 cue:'Count the squares to the flower. You need one arrow for each square.',
 why:[T.mc('The robot stops one square before the flower. What is wrong with the program?','One arrow is missing',['The robot is broken','The flower moved'],'Each arrow moves the robot one square. One square short means one arrow is missing.'),
  T.mc('Your program went wrong. What do you do?','Check each arrow',['Give up','Start again'],'Check each arrow. Fix the wrong one. Keep the rest.'),
  T.mc('The flower is 3 squares right. How many arrows do you need?','3',['1','5'],'One arrow is one square. So 3 squares need 3 arrows.')]});

/* =========================== K:code:algo (Year 1) =========================== */
const AW={
 'What is an algorithm?':'Think how you get dressed. Is there a first step? Is there a last step?',
 'A program is…':'A computer cannot think for itself. What does it need, so it knows what to do?',
 'Which instruction is clearest for a robot?':'You are the robot. Do you know which way to go? Do you know when to stop?',
 'Can a computer guess what you mean?':'You tell a robot "go over there". Does it know where?',
 'The robot went the wrong way. What do you do?':'Will it help to shout? Which one makes the program work?',
 'What is a bug in a program?':'A robot has a bug. It is not an insect. The robot went the wrong way. So what is a bug?',
 'What does debugging mean?':'De-bug means take the bugs out. What do you do with a bug?',
 'A robot puts on its shoes. Then it puts on its socks. What is wrong?':'Picture yourself doing those two steps in that order. Can socks go on over your shoes?',
 'Which is a set of instructions?':'Which one tells you what to do, step by step?',
 'What does a robot need to follow?':'A robot cannot think. What tells it each step?',
 'Two programs get to the flower. One has 4 steps. One has 9. Which is better?':'They both get to the flower. Which one has fewer steps?',
 'You want to press Go. What do you do first?':'You want to know where it will stop. What can you do before you press Go?',
 'The robot stopped one square too soon. What do you do?':'It was nearly there. Was a step missing?',
 'You tell a robot to make a jam sandwich. Which is the clearest?':'You are the robot. Which one tells you just what to do?'};
const ACUE={
 'What is an algorithm?':'Think of a recipe: what is it made of?','A program is…':'What does a computer need, to know what to do?',
 'Which instruction is clearest for a robot?':'Which one says which way, and how far?','Can a computer guess what you mean?':'Can a computer guess what you meant?',
 'The robot went the wrong way. What do you do?':'Which choice makes the program work again?','What is a bug in a program?':'In computing, a bug is not an insect.',
 'What does debugging mean?':'De-bug: take the bugs out.','A robot puts on its shoes. Then it puts on its socks. What is wrong?':'Picture doing the steps in that order.',
 'Which is a set of instructions?':'Which one tells you what to do, step by step?','What does a robot need to follow?':'A robot cannot decide for itself. What tells it what to do?',
 'Two programs get to the flower. One has 4 steps. One has 9. Which is better?':'Both work. Which one does it with less work?','You want to press Go. What do you do first?':'How can you check where the robot will stop?',
 'The robot stopped one square too soon. What do you do?':'Was something left out?','You tell a robot to make a jam sandwich. Which is the clearest?':'Which step says exactly what to do?'};
const algoWalk=it=>{const q=it.say;const ch=T.choices(it);
 return[b(AW[q]||'Think about what an algorithm or a program must do. Read each choice slowly.'),
  b(`${q} Read each one. Which one fits?`,V.chips(ch.map(esc))),
  rv(`${it.why?it.why+' ':''}So it is: ${A(it)}.`)]};
T.fix('K:code:algo',{
 lesson:()=>[b('An algorithm is a list of steps. A program tells a robot.',steps(['1. 🍞 get some bread','2. 🍓 spread jam on one','3. 🥪 put bread on top'])),
  b('A robot does EXACTLY what you say. It cannot guess. "Go a bit" is not clear. "Move 2 squares right" is clear.'),
  b('A bug is a mistake. To debug, check each step. Find the wrong one. Fix it.'),
  b('Before you press Go, follow the arrows with your finger. Where will the robot stop? That is called predicting.'),
  b('Do two programs both work? The one with fewer steps is better. It is quick.'),
  tap('Two programs get to the flower. One has 3 steps. One has 7 steps. Which is better?','',['the 3-step one','the 7-step one','they are both bad'],0,'Not that one. Both work, so which one has fewer steps?')],
 walk:algoWalk,
 cue:it=>ACUE[it&&it.say]||'Think: what does a computer need to follow?',
 why:[T.mc('Two steps are right. One is wrong. What do you do?','Fix one step',['Start again','Fix all three'],'Keep the steps that work. Just fix the wrong one.'),
  T.mc('You want a robot to go to the tree. What do you say?','3 squares up',['Go over there','Please go'],'A robot cannot guess. Tell it which way and how many squares.'),
  T.mc('Which one is an algorithm?','a recipe',['an egg','a spoon'],'A recipe is a list of steps in order.')]});

/* =========================== K:code:tech (Year 1) =========================== */
const TW={
 'Which one is technology?':'Did people make it to help us? Or did it grow?',
 'You are at the shop. What reads the price?':'You are at the shops. The till goes beep. What does it beep at?',
 'What gives people money from the bank, using a card?':'Which one could read a bank card? Only something with a computer inside can do that.',
 'What changes colour to stop and start the cars?':'You cross the road. What has lights that change colour?',
 'How might a doctor see inside your body without cutting?':'Which one can see your bones?',
 'What helps a car driver find the way?':'Which one can show the driver where to go?',
 'Which one has a computer inside?':'Which one can run games and make calls?',
 'What do you use to type letters into a computer?':'Letters go IN to the computer. Which part do your fingers press to put letters in?',
 'What makes a paper copy of something on the computer?':'A paper copy comes OUT of the computer. Which part sends things out onto paper?',
 'What lets you hear sounds from a computer?':'Sound comes OUT of the computer, for your ears. Which part sends sound out?',
 'Which of these is NOT technology?':'Ask about each one: did people make it? Which one grew in nature by itself?',
 'How does a microwave oven know when to stop?':'A microwave has a tiny computer in it. How does it know when to stop?',
 'What do you move with your hand to move the pointer?':'Which one is under your hand on the desk? You move it.',
 'What shows you the pictures and words from a computer?':'Pictures come OUT of the computer, for your eyes. Which part shows them?'};
const TCUE={
 'Which one is technology?':'Did people make it to help do a job?','You are at the shop. What reads the price?':'What beeps at the till?',
 'What gives people money from the bank, using a card?':'Which one could read a bank card?','What changes colour to stop and start the cars?':'Which one has a computer that switches its colours?',
 'How might a doctor see inside your body without cutting?':'Which one could see through your skin?','What helps a car driver find the way?':'Which one shows a map?',
 'Which one has a computer inside?':'Which one can run games and apps?','What do you use to type letters into a computer?':'Letters go IN. What do your fingers press?',
 'What makes a paper copy of something on the computer?':'Paper comes OUT. Which part does that?','What lets you hear sounds from a computer?':'Sound comes OUT. Which part does that?',
 'Which of these is NOT technology?':'Did people make it, or did it grow in nature?','How does a microwave oven know when to stop?':'What could count the minutes?',
 'What do you move with your hand to move the pointer?':'What sits under your hand?','What shows you the pictures and words from a computer?':'Pictures come OUT. Which part shows them?'};
const techWalk=it=>{const q=it.say;
 return[b(TW[q]||'Ask: did people make it to help us do a job? What job does each one do?',it.opts?V.chips(it.opts):''),
  rv(`${it.why?it.why+' ':''}So it is: ${A(it)}.`)]};
T.fix('K:code:tech',{
 lesson:()=>[b('Technology is a thing people made to help us. A lot of it has a tiny computer in it.',V.chips(['💻 laptop','📱 phone','🚦 traffic lights'])),
  b('Did people make it? Does it help us? A tree just grows. So a tree is not technology.',V.chips(['💻 made by people','🌳 grows in nature'])),
  b('A keyboard and a mouse put things IN to a computer. A screen, a printer and speakers send things OUT.',V.chips(['⌨️ in','🖱️ in','🖥️ out','🔈 out','🖨️ out'])),
  b('There are computers in shops and on the roads. What do they do?'),
  tap('Which one did people make to help us?','',['⌚ a watch','🌻 a sunflower','🐌 a snail'],0,'Not that one. Did people make it, or did it grow?')],
 walk:techWalk,
 cue:it=>TCUE[it&&it.say]||'Did people make it to help do a job?',
 why:[T.mc('Which one is technology?','a laptop',['a tree','a rock'],'People made the laptop to help us. A tree just grows.'),
  T.mc('How are a keyboard and a printer different?','a printer',['A keyboard is newer','A printer has keys'],'You type letters IN with a keyboard. A printer sends things OUT of the computer onto paper.'),
  T.mc('What do speakers send out?','sound',['paper','letters'],'Speakers send sound OUT to your ears. A screen sends pictures OUT.')]});
})();
