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
const ordParse=it=>{const m=/^First (.*), next (.*), last (.*)\. Steps/.exec(it.why||'');const w=/comes next\?/.test(it.say||'')?'next':/comes last\?/.test(it.say||'')?'last':'first';
 return{t:String(it.say||'').split('.')[0],w,ord:m?[m[1],m[2],m[3]]:[]}};
const ordAsk={first:'Which step has to happen before the others can?',next:'The first step is done. Which step can you do now?',last:'Which step can only happen when the others are done?'};
const orderWalk=it=>{const{t,w,ord:o}=ordParse(it);const ch=T.choices(it);const a=A(it);
 const pre=w==='first'?[b(`${t}: picture yourself doing it, right from the start. ${ordAsk.first}`,V.chips(ch.map(esc))),
   b('Try each step at the very start. If something would be missing, it cannot be first.')]
  :w==='next'?[b(`${t}: you have already done the first step: ${o[0]||'the first step'}. Picture yourself after that.`,V.chips(ch.map(esc))),
   b('Which step can you do straight after that? The step that finishes the job has to wait until the very end.')]
  :[b(`${t}: picture yourself doing it, all the way to the end.`,V.chips(ch.map(esc))),
   b(`${ordAsk.last} That one is last. Do not pick a step that has to happen before the others.`)];
 const why=w==='first'?'the other steps need it done first':w==='next'?`it comes straight after the first step`:'it can only happen when the others are done';
 return[...pre,rv(`In order: ${o.map((x,i)=>`${i+1}. ${x}`).join(', ')}. So the ${w} step is: ${a}, because ${why}.`,o.length?steps(o.map((x,i)=>`${i+1}. ${esc(x)}`)):'',
  {say:`In order: first ${o[0]||''}, next ${o[1]||''}, last ${o[2]||''}. So the ${w} step is: ${a}, because ${why}.`})]};
T.fix('K:code:order',{
 lesson:ex=>{const out=[b('An algorithm is a list of steps in the right order. To put steps in order, picture yourself doing the job.'),
  b('Having a bath: you cannot get in before the water is in, and you dry yourself when you get out. So the order is: run the water, get in and wash, dry with a towel.',steps(['1. 🚰 run the water','2. 🛁 get in and wash','3. 🧺 dry with a towel'])),
  b('First is the step that has to happen before the others can. Next is the step that comes straight after it. Last is the step that can only happen when the others are done.',steps(['first: before the others','next: straight after the first','last: when everything else is done']))];
  if(!ex||!ex.opts)return out;out.push(...orderWalk(ex).filter(x=>!x.reveal));
  out.push({text:'So which is the answer? You choose!',say:'So which is the answer? You choose!',html:`<div class="tv-big">${esc(ex.say)}</div>`,tap:{opts:T.choices(ex).map(esc),ans:ex.ans,no:'Not that one. Picture yourself doing it again.'}});return out},
 walk:orderWalk,
 cue:it=>'Picture yourself doing it. '+ordAsk[ordParse(it||{}).w],
 why:[T.mc('Why does the order of steps matter?','Some steps only work after others',['It does not matter','Longer steps go first'],'You cannot put on shoes before socks: each step needs the ones before it.'),
  T.mc('What do we call a set of steps in the right order?','an algorithm',['a bug','a battery'],'Steps in the right order to do a job make an algorithm.'),
  T.mc('Sam put on his coat, then his jumper. What went wrong?','The steps were in the wrong order',['He used the wrong coat','Nothing went wrong'],'The jumper has to go on first, so the coat can go over it. The steps were right, but the order was wrong.')]});

/* =========================== robot grids: one arrow (Reception) and predict (Year 1) =========================== */
const predInfo=it=>{const m=/^pr(\d+),(\d+)([UDLR]+)$/.exec(it.key||'');if(!m)return null;const G=parseGrid(it.html);const start=[+m[1],+m[2]],prog=m[3].split('');
 const r=CL.runAbs(G.n,start,prog,new Set());return{G,start,prog,path:r.path,end:r.path[r.path.length-1]}};
/* one arrow */
const arrowWalk=it=>{const P=predInfo(it);if(!P)return[b('Put your finger on the robot. Look at the arrow and move one square that way.'),rv(`It lands on ${A(it)}.`)];
 const s=P.prog[0],d=SAYW[s],G=P.G;const emo=G.cells[P.end.join(',')]||'';
 return[b(`Look at the arrow: ${SYM[s]} points ${d}. Put your finger on the robot.`,wrap(grid(G.n,G.cells,P.start),progLine(P.prog)),{say:`Look at the arrow. It points ${d}. Put your finger on the robot.`}),
  b(`Now move your finger ONE square ${d}, to the square ${WHERE[s]}. Not two squares: one arrow is one square. What is on that square?`,grid(G.n,G.cells,P.start)),
  rv(`The ${d} arrow ${SYM[s]} takes the robot one square ${d}, to ${emo}: ${A(it)}.`,grid(G.n,G.cells,P.end,P.path.slice(1)),{say:`The ${d} arrow takes the robot one square ${d}, to ${A(it)}.`})]};
T.fix('K:code:arrow1',{
 lesson:ex=>{const out=[b('Each arrow moves the robot ONE square, the way the arrow points.',V.chips(['⬆️ up','⬇️ down','⬅️ left','➡️ right']),{say:'Each arrow moves the robot one square, the way the arrow points: up, down, left or right.'}),
  b('Here the arrow points up. Put your finger on the robot and move it one square up.',wrap(grid(3,{'0,1':'⭐','1,2':'🍓'},[1,1]),progLine(['U']))),
  b('One square up from the robot is the star. So the robot lands on the star.',grid(3,{'0,1':'⭐','1,2':'🍓'},[0,1],[[0,1]]))];
  if(!ex||!ex.opts)return out;out.push(...arrowWalk(ex).filter(x=>!x.reveal));
  out.push({text:'So where will it be? You choose!',say:'So where will it be? You choose!',html:ex.html,tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Move your finger just one square.'}});return out},
 walk:arrowWalk,
 cue:it=>{const P=it&&predInfo(it);return P?`Finger on the robot. Move it one square ${SAYW[P.prog[0]]}, the way the arrow points.`:'Finger on the robot. Move it one square the way the arrow points.'},
 why:[T.mc('How far does the robot go for one arrow?','one square',['to the edge','two squares'],'Each arrow moves the robot just one square, however big the garden is.'),
  T.mc('The robot is under a star. It moves one square up. Where is it now?','on the star',['under the star','next to the star'],'Up means towards the top. The star is in the square just above, so one square up takes the robot onto the star.')]});

/* predict: several arrows */
const predWalk=it=>{const P=predInfo(it);if(!P)return[b('Put your finger on the robot. Move one square for each arrow, in order.'),rv(`It stops at ${A(it)}.`)];
 const{G,start,prog,path,end}=P;const n=prog.length;const emo=G.cells[end.join(',')]||'';
 const done=prog.slice(0,-1).map((s,i)=>`${i+1}. ${SYM[s]} one square ${SAYW[s]}`);
 const doneSay=prog.slice(0,-1).map((s,i)=>`${['First','Second','Third','Fourth'][i]} arrow: one square ${SAYW[s]}.`).join(' ');
 const out=[b(`Put your finger on the robot. The program has ${n} arrows. Read them from left to right, and move one square for each arrow. Do not skip any.`,wrap(grid(G.n,G.cells,start),progLine(prog)))];
 out.push(b(`Move your finger: ${done.join(', ')}. Now you do the last arrow, ${SYM[prog[n-1]]}.`,wrap(grid(G.n,G.cells,path[n-1],path.slice(1,-1)),steps(done)),{say:`Move your finger. ${doneSay} Now you do the last arrow: one square ${SAYW[prog[n-1]]}.`}));
 out.push(rv(`The last arrow ${SYM[prog[n-1]]} takes it one square ${SAYW[prog[n-1]]}, to ${emo}: it stops at ${A(it)}.`,grid(G.n,G.cells,end,path.slice(1)),{say:`The last arrow takes it one square ${SAYW[prog[n-1]]}. It stops at ${A(it)}.`}));return out};
T.fix('K:code:predict',{
 lesson:ex=>{const ws={'0,0':'🍎','1,2':'⭐','2,2':'🍌'};const out=[b('To predict where the robot stops, follow the program with your finger: one square for each arrow, in order, from left to right.'),
  b('Try this one: ⬆️ ➡️ ➡️. Say each arrow out loud as you move: up, right, right.',wrap(grid(3,ws,[2,0]),progLine(['U','R','R'])),{say:'Try this one. Say each arrow out loud as you move: up, right, right.'}),
  b('Up: one square up. Right: one square right. Right again: one more square right. The robot stops on the star.',wrap(grid(3,ws,[1,2],[[1,0],[1,1],[1,2]]),steps(['1. ⬆️ one square up','2. ➡️ one square right','3. ➡️ one square right'])))];
  if(!ex||!ex.opts)return out;out.push(...predWalk(ex).filter(x=>!x.reveal));
  out.push({text:'So where will it stop? You choose!',say:'So where will it stop? You choose!',html:ex.html,tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Follow every arrow again.'}});return out},
 walk:predWalk,
 cue:it=>{const P=it&&predInfo(it);return P?`Finger on the robot. Move one square for each of the ${P.prog.length} arrows, in order.`:'Finger on the robot. Move one square for each arrow, in order.'},
 why:[T.mc('Why predict before you press Go?','To spot bugs before the program runs',['To make the robot faster','Predicting changes the program'],'If you follow the arrows first, you can see a mistake before the robot moves, and fix it.'),
  T.mc('How do you predict where the robot stops?','Follow the arrows one at a time with your finger',['Look at the last arrow only','Guess'],'Every arrow moves the robot, so you must follow them all, in order.')]});

/* =========================== K:code:debug (Year 1) =========================== */
const dbgInfo=it=>{const m=/^dbg(\d),(\d)(\d),(\d)([UDLR]+)$/.exec(it.key||'');if(!m)return null;const G=parseGrid(it.html);
 const start=[+m[1],+m[2]],bug=m[5].split('');const tr=new Set(G.trail.map(p=>p.join(',')));const seen=new Set([start.join(',')]);let p=start.slice();const good=[];
 for(let i=0;i<bug.length;i++){const nx=Object.keys(DIR).map(d=>[d,[p[0]+DIR[d][0],p[1]+DIR[d][1]]]).find(([d,q])=>tr.has(q.join(','))&&!seen.has(q.join(',')));if(!nx)break;good.push(nx[0]);seen.add(nx[1].join(','));p=nx[1]}
 let bi=bug.findIndex((s,i)=>s!==good[i]);if(bi<0)bi=it.ans;return{G,start,bug,good,bi}};
const dbgWalk=it=>{const D=dbgInfo(it);if(!D)return[b('Put your finger on the robot. Check each step in order: does it go onto the next dotted square?'),rv(`The bug is ${A(it)}.`)];
 const{bug,good,bi}=D;
 const checks=bug.slice(0,bi).map((s,i)=>`Step ${i+1} ${SYM[s]} ${SAYW[s]} ✓`);
 const g=good[bi];const pre=checks.length?(checks.length===1?'Step 1 is right. ':`Steps 1 to ${checks.length} are right. `):'';
 const pre2=`Start with step 1. Where is the first dotted square: up, down, left or right of the robot? Does step 1 go that way? Keep going, step by step, until a step leaves the dotted squares. Check every step: do not just pick the last one.`;
 return[b('Debugging: put your finger on the robot. Check each step, one at a time: does it go onto the next dotted square?',it.html),
  b(pre2,progLine(bug)),
  rv(`${pre}Step ${bi+1}, ${SAYW[bug[bi]]}: that is the bug! The ${SAYW[bug[bi]]} arrow ${SYM[bug[bi]]} goes ${SAYW[bug[bi]]}, but the next dotted square is ${g?NEXTW[g]:'another way'}.${g?` Change it to the ${SAYW[g]} arrow ${SYM[g]}.`:''}`,
   steps([...checks,`Step ${bi+1} ${SYM[bug[bi]]} ${SAYW[bug[bi]]} ✗ should be ${g?SYM[g]+' '+SAYW[g]:'?'}`]),
   {say:`${pre}Step ${bi+1}, ${SAYW[bug[bi]]}: that is the bug! The ${SAYW[bug[bi]]} arrow goes ${SAYW[bug[bi]]}, but the next dotted square is ${g?NEXTW[g]:'another way'}.${g?` Change it to the ${SAYW[g]} arrow.`:''}`})]};
T.fix('K:code:debug',{
 lesson:ex=>{const wg=grid(3,{'0,2':'🌸'},[1,0],[[1,1],[1,2],[0,2]]);
  const out=[b('A bug is a mistake in a program. Debugging means finding it and fixing it.'),
   b('The dotted squares show the way. This program is ➡️ ⬇️ ⬆️. Put your finger on the robot and check each step against the dotted squares.',wrap(wg,progLine(['R','D','U'])),{say:'The dotted squares show the way. This program is: right, down, up. Put your finger on the robot and check each step against the dotted squares.'}),
   b('Step 1 ➡️ goes onto a dotted square ✓. Step 2 ⬇️ goes off the dotted squares ✗. The next dotted square is to the right, so step 2 is the bug. Change it to ➡️.',steps(['Step 1 ➡️ right ✓','Step 2 ⬇️ down ✗ should be ➡️ right']),{say:'Step 1, right, goes onto a dotted square. Step 2, down, goes off the dotted squares! The next dotted square is to the right, so step 2 is the bug. Change it to the right arrow.'})];
  if(!ex||!ex.opts)return out;out.push(...dbgWalk(ex).filter(x=>!x.reveal));
  out.push({text:'So which step is the bug? You choose!',say:'So which step is the bug? You choose!',html:ex.html,tap:{opts:ex.opts,ans:ex.ans,no:'Not that one. Check each step against the dotted squares.'}});return out},
 walk:dbgWalk,
 cue:'Finger on the robot. Check each step in order: does it go onto the next dotted square?',
 why:[T.mc('What is the best way to find a bug?','Check each step in order, one at a time',['Delete the whole program','Press Go again and hope'],'Tracing step by step shows exactly where it goes wrong.'),
  T.mc('Why do you check the steps in order, starting with step 1?','Each step starts where the step before it stopped',['Step 1 is always the bug','It is quicker to guess'],'The robot does the steps one after another, so you only know where a step goes if you know where the steps before it stopped.'),
  T.mc('You find the bug. What do you change?','Just the wrong step',['Every step','Nothing'],'The other steps already work, so you only fix the step with the mistake.')]});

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
 else out.push(b('Put your finger on the robot. Each arrow moves it one square, one arrow at a time.',g0));
 out.push(b('Plan it: count the squares from the robot to the flower. How many squares up or down? How many squares left or right? You need one arrow for each square.',g0));
 const dr=P.goal[0]-P.start[0],dc=P.goal[1]-P.start[1];const parts=[];if(dr)parts.push(`${plural(Math.abs(dr),'square')} ${dr>0?'down':'up'}`);if(dc)parts.push(`${plural(Math.abs(dc),'square')} ${dc>0?'right':'left'}`);
 const ts=trace(P,P.sol);
 out.push(rv(`The flower is ${parts.join(' and ')}: that is ${plural(P.sol.length,'arrow')}. A program that works: ${P.sol.map(s=>SYM[s]).join(' ')}. Check it: the robot lands on the flower. Now press the arrows and Go!`,wrap(grid(P.n,P.cells,ts.end,ts.path.slice(1)),steps(ts.lines.map(esc))),
  {say:`The flower is ${parts.join(' and ')}: that is ${plural(P.sol.length,'arrow')}. Here is a program that works: ${P.sol.map(s=>SAYW[s]).join(', ')}. Follow it with your finger: the robot lands on the flower. Now press the arrows and Go!`}));
 return out};
T.fix('K:code:prog',{
 lesson:ex=>{const out=[b('A program is a list of instructions. The robot does them in order, one at a time. Each arrow moves it one square.',V.chips(['⬆️ up','➡️ right','⬇️ down','⬅️ left']),{say:'A program is a list of instructions. The robot does them in order, one at a time. Each arrow moves it one square: up, right, down or left.'}),
  tap('The flower is one square to the right of the robot. Which arrow?',grid(2,{'0,1':'🌸'},[0,0]),['⬆️','➡️','⬇️','⬅️'],1,'Not that one. Which way is the flower?'),
  b('A longer one: the flower is 1 square up and 2 squares right. Count the squares: that is 3 arrows, ⬆️ ➡️ ➡️.',grid(3,{'0,2':'🌸'},[1,0]),{say:'A longer one: the flower is 1 square up and 2 squares right. Count the squares: that is 3 arrows: up, right, right.'})];
  if(!ex||!ex.html)return out;out.push(...progWalk(ex).filter(x=>!x.reveal).slice(-1));
  const n=progInfo(ex).sol.length;const o=[...new Set([n-1,n,n+1].filter(x=>x>0))];
  out.push(tap('What is the smallest number of arrows that gets the robot to this flower?',ex.html,o.map(String),o.indexOf(n),'Count again: one arrow for each square up or down, and each square left or right.'));return out},
 walk:progWalk,
 cue:'Count the squares to the flower, up or down and left or right: one arrow for each square.',
 why:[T.mc('The robot stops one square before the flower. What is wrong with the program?','One arrow is missing',['The robot is broken','The flower moved'],'Each arrow moves the robot one square. One square short means one arrow is missing.'),
  T.mc('Your program went wrong. What should you do?','Follow it one arrow at a time to find the mistake, then fix it',['Start again with random arrows','Give up'],'Following the program one arrow at a time finds the exact arrow to fix. Keep the arrows that worked.'),
  T.mc('The flower is 3 squares to the right. Why do you need 3 arrows?','Each arrow moves the robot only one square',['Robots like the number 3','One arrow moves it to the edge'],'One arrow is one square, so 3 squares need 3 arrows.')]});

/* =========================== K:code:algo (Year 1) =========================== */
const AW={
 'What is an algorithm?':'Think of a recipe, or the steps for getting dressed. What is it made of, and does the order matter?',
 'A program is…':'A computer cannot think for itself. What does it need, so it knows what to do?',
 'Which instruction is clearest for a robot?':'Imagine you are the robot. For each instruction, would you know which way to go and exactly when to stop?',
 'Why must instructions for a computer be exact?':'Imagine telling a robot "go over there". Can it know where "there" is? Can a computer guess what you meant?',
 'The robot went the wrong way. What do you do?':'Would shouting change the program? Would throwing it away keep the steps that worked? Which choice makes the program work?',
 'What is a bug in a program?':'In computing, a bug is not an insect. The robot went the wrong way because of a bug. So what must the bug be?',
 'What does debugging mean?':'Think about the word: de-bug, take the bugs out. What is a bug in a program, and what do you do with it?',
 'You tell a robot "put on your shoes, then your socks". What goes wrong?':'Picture yourself doing those two steps in that order. Can socks go on over your shoes?',
 'Which is a set of instructions?':'Which one tells you what to do, step by step, in order?',
 'What does a robot need to follow?':'A robot cannot decide what to do by itself. What gives it its instructions, one step at a time?',
 'Two programs both reach the flower. One has 4 steps, one has 9. Which is better?':'Both programs reach the flower, so both work. Which one does the job with less work, and has fewer places for a mistake?',
 'Before you press Go, what is good to do?':'If you check a program first, you can spot a mistake before the robot moves. How can you check where it will stop?',
 'The robot stopped one square too early. What do you do?':'It was nearly there. Were the steps it did wrong, or was something left out?',
 'Which step is clearest for making a jam sandwich?':'Imagine a robot reading each step. Which one says exactly what to do, and what to do it to?'};
const ACUE={
 'What is an algorithm?':'Think of a recipe: what is it made of?','A program is…':'What does a computer need, to know what to do?',
 'Which instruction is clearest for a robot?':'Which one says which way, and how far?','Why must instructions for a computer be exact?':'Can a computer guess what you meant?',
 'The robot went the wrong way. What do you do?':'Which choice makes the program work again?','What is a bug in a program?':'In computing, a bug is not an insect.',
 'What does debugging mean?':'De-bug: take the bugs out.','You tell a robot "put on your shoes, then your socks". What goes wrong?':'Picture doing the steps in that order.',
 'Which is a set of instructions?':'Which one tells you what to do, step by step?','What does a robot need to follow?':'A robot cannot decide for itself. What tells it what to do?',
 'Two programs both reach the flower. One has 4 steps, one has 9. Which is better?':'Both work. Which one does it with less work?','Before you press Go, what is good to do?':'How can you check where the robot will stop?',
 'The robot stopped one square too early. What do you do?':'Was something left out?','Which step is clearest for making a jam sandwich?':'Which step says exactly what to do?'};
const algoWalk=it=>{const q=it.say;const ch=T.choices(it);
 return[b(AW[q]||'Think about what an algorithm or a program must do. Read each choice slowly.'),
  b(`${q} Read each choice. Which one really fits?`,V.chips(ch.map(esc))),
  rv(`${it.why?it.why+' ':''}So the answer is: ${A(it)}.`)]};
T.fix('K:code:algo',{
 lesson:()=>[b('An algorithm is a list of steps in the right order to do a job, like a recipe. A program is an algorithm written for a computer or a robot.',steps(['1. 🍞 take two slices of bread','2. 🍓 spread jam on one','3. 🥪 put the other slice on top'])),
  b('Computers and robots do EXACTLY what they are told. They cannot guess. "Go a bit that way" is not clear: how far is a bit? "Move 2 squares right" is exact.'),
  b('A bug is a mistake in a program. To debug, follow the program one step at a time, find the step that goes wrong, and fix just that step.'),
  b('Before you press Go, follow the arrows with your finger to see where the robot will stop. That is called predicting.'),
  b('If two programs both work, the one with fewer steps is better: it is quicker, and there are fewer places for a mistake. A program with 5 steps beats one with 8 steps that does the same job.'),
  tap('Two programs both get the robot to the flower. One has 3 steps, one has 7 steps. Which is better?','',['the 3-step one','the 7-step one','they are both bad'],0,'Not that one. Both work, so which one has fewer steps?')],
 walk:algoWalk,
 cue:it=>ACUE[it&&it.say]||'Think: what does a computer need to follow?',
 why:[T.mc('Why fix the wrong step instead of throwing the whole program away?','The other steps already work',['Robots like new programs','Throwing it away is always quicker'],'Only one step is wrong. Fix that one, and the steps that already work can stay.'),
  T.mc('A robot is told "go to the tree". Why might it not get there?','It does not know which way or how far to go',['Robots do not like trees','It is too tired'],'A robot cannot guess. It needs exact steps: which way to go, and how many squares.'),
  T.mc('Why is a recipe an algorithm?','It gives steps in order to do a job',['It is about food','It is written on paper'],'An algorithm is any list of steps in the right order to do a job. A recipe is one.')]});

/* =========================== K:code:tech (Year 1) =========================== */
const TW={
 'Which one is technology?':'Ask about each one: did people make it to help us do a job? Or did it grow or live in nature?',
 'What reads the prices of your shopping at the supermarket till?':'Think about the till at the shops. What beeps as each thing goes past, so the computer knows the price?',
 'What gives people money from the bank, using a card?':'Which one could read a bank card? Only something with a computer inside can do that.',
 'What changes colour to stop and start the cars?':'Think about crossing the road. Which one has a computer inside that switches its colours on time?',
 'How might a doctor see inside your body without cutting?':'Which one could see through your skin, all the way to your bones?',
 'What helps a car driver find the way?':'Which one can show a map and tell the driver where to turn?',
 'Which one has a computer inside?':'Which one can run games and apps, and make calls? Things that can do that have a computer inside.',
 'What do you use to type letters into a computer?':'Letters go IN to the computer. Which part do your fingers press to put letters in?',
 'What makes a paper copy of something on the computer?':'A paper copy comes OUT of the computer. Which part sends things out onto paper?',
 'What lets you hear sounds from a computer?':'Sound comes OUT of the computer, for your ears. Which part sends sound out?',
 'Which of these is NOT technology?':'Ask about each one: did people make it? Which one grew in nature by itself?',
 'How does a microwave oven know when to stop?':'A microwave has a tiny computer inside. What could it use to count the minutes while it cooks?',
 'What do you move with your hand to move the pointer on a computer screen?':'Which part sits under your hand on the desk, and puts your moves IN to the computer?',
 'What shows you the pictures and words from a computer?':'Pictures come OUT of the computer, for your eyes. Which part shows them?'};
const TCUE={
 'Which one is technology?':'Did people make it to help do a job?','What reads the prices of your shopping at the supermarket till?':'What beeps at the till?',
 'What gives people money from the bank, using a card?':'Which one could read a bank card?','What changes colour to stop and start the cars?':'Which one has a computer that switches its colours?',
 'How might a doctor see inside your body without cutting?':'Which one could see through your skin?','What helps a car driver find the way?':'Which one shows a map?',
 'Which one has a computer inside?':'Which one can run games and apps?','What do you use to type letters into a computer?':'Letters go IN. What do your fingers press?',
 'What makes a paper copy of something on the computer?':'Paper comes OUT. Which part does that?','What lets you hear sounds from a computer?':'Sound comes OUT. Which part does that?',
 'Which of these is NOT technology?':'Did people make it, or did it grow in nature?','How does a microwave oven know when to stop?':'What could count the minutes?',
 'What do you move with your hand to move the pointer on a computer screen?':'What sits under your hand?','What shows you the pictures and words from a computer?':'Pictures come OUT. Which part shows them?'};
const techWalk=it=>{const q=it.say;
 return[b(TW[q]||'Ask: did people make it to help us do a job? What job does each one do?',it.opts?V.chips(it.opts):''),
  rv(`${it.why?it.why+' ':''}So the answer is: ${A(it)}.`)]};
T.fix('K:code:tech',{
 lesson:()=>[b('Technology is something people made to help us do a job. Many kinds have a tiny computer inside.',V.chips(['💻 laptop','📱 phone','🚦 traffic lights'])),
  b('To decide, ask two questions. Did people make it? Does it help us do a job? A tree grows in nature, so it is not technology.',V.chips(['💻 made by people','🌳 grows in nature'])),
  b('Some parts put things IN to a computer: a keyboard for letters, a mouse to move the pointer. Some parts send things OUT: a screen to see, speakers to hear, a printer for paper.',V.chips(['⌨️ in','🖱️ in','🖥️ out','🔈 out','🖨️ out'])),
  b('Computers are all around us: at the shops, the bank, on the roads and at the doctor\'s. Ask: what job does it do?'),
  tap('Which of these did people make to help us do a job?','',['⌚ a watch','🌻 a sunflower','🐌 a snail'],0,'Not that one. Did people make it, or did it grow?')],
 walk:techWalk,
 cue:it=>TCUE[it&&it.say]||'Did people make it to help do a job?',
 why:[T.mc('Why is a laptop technology, but a tree is not?','People made the laptop to do a job',['A laptop is heavier','A tree is green'],'Technology is made by people to help us. A tree grows by itself in nature.'),
  T.mc('How are a keyboard and a printer different?','A keyboard puts things in, a printer sends things out',['A keyboard is newer','A printer has keys'],'You type letters IN with a keyboard. A printer sends things OUT of the computer onto paper.'),
  T.mc('Why are speakers and a screen both called OUT parts of a computer?','They send things out of the computer to you',['They are both black','You type letters on them'],'Speakers send sound out to your ears, and a screen sends pictures out to your eyes.')]});
})();
