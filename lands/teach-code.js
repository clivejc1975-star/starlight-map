/* Lessons and walk-throughs: Robot Garden (LK land 'code', Computing) and Maker Workshop (LK land 'make', Design and technology).
   Programming skills teach by tracing: put your finger on the robot and follow the program one instruction at a time.
   On a wrong run of 'prog' or 'turn', the walk traces HER program (read from the screen) to the first step that goes wrong,
   then plans a working program. The game's own reset-on-wrong still happens underneath.
   Each land registers only if it is loaded, so this file is safe on builds without them. */
(function(){
const T=TEACH,V=T.v,A=T.A,esc=T.esc;
/* the voice reads words, not emoji: arrows become their direction, other pictures are dropped from what is said */
const SAYEMO={'⬆️':'up','⬇️':'down','⬅️':'left','➡️':'right','↺':'','↻':'','🔁':'repeat'};
const sayClean=t=>T.strip(t).replace(/⬆️|⬇️|⬅️|➡️|↺|↻|🔁/g,m=>SAYEMO[m]).replace(/\p{Extended_Pictographic}\uFE0F?/gu,'').replace(/\s+([:,.!?])/g,'$1').replace(/\s+/g,' ').trim();
const b=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:sayClean(o.say||text)}));
const rv=(text,html,o={})=>b(text,html,Object.assign({reveal:true},o));
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
const steps=a=>`<div style="text-align:left;font-size:24px;line-height:1.45">${a.map(x=>`<div class="ts">${x}</div>`).join('')}</div>`;

/* ---------- facts: a method beat from the lesson, check each choice, then the reason and the answer ---------- */
const factWalk=(beats,cue)=>it=>{const a=A(it);const q=T.Q(it);const best=T.bestBeat(beats,q+' '+a);const ch=T.choices(it);
 return[best?b(best.text,best.html,{say:best.say}):b(cue||'Think about what each answer would really do.'),
  b(`${it.say} Check each choice: which one really fits?`,V.chips(ch.map(esc))),
  rv(`${it.why?it.why+' ':''}So the answer is: ${a}.`)]};
/* "which reason explains it": real reasons sampled from the skill's own generator */
const reasonQ=key=>()=>{const g=T.genFor(key);const seen=new Map();for(let i=0;i<60&&seen.size<12;i++){let it;try{it=g()}catch(e){break}if(!it||it.__why||!it.why||/<svg/.test(String(it.opts&&it.opts[0])))continue;const a=A(it);if(a&&!seen.has(it.say))seen.set(it.say,{q:it.say,a,w:it.why})}
 const all=shuf([...seen.values()]);const it=all[0];const kw=t=>new Set((String(t).toLowerCase().match(/[a-z]{4,}/g)||[]).map(w=>w.replace(/(ing|er|es|s)$/,'')));const mine=it?kw(it.q+' '+it.a+' '+it.w):new Set();
 /* a wrong reason must not share a content word with this question, so it is clearly about something else */
 const wr=it?[...new Set(all.slice(1).map(x=>x.w).filter(w=>w!==it.w&&![...kw(w)].some(k=>mine.has(k))))].slice(0,2):[];
 if(!it||wr.length<2)return{say:'Why do we check every answer before choosing?',opts:['To pick the one that really fits','To finish faster','Because the first one is always right'],ans:0,why:'Checking each answer stops silly mistakes.'};
 const o=shuf([it.w,...wr]);return{say:`${it.q} The answer is ${it.a}. Which reason explains it?`,opts:o,ans:o.indexOf(it.w),why:it.w}};
const fact=(key,intro,why,o={})=>{const beats=intro.map(x=>typeof x==='string'?b(x):x);const walk=o.walk||factWalk(beats,o.cue);
 return T.add(key,Object.assign({lesson:o.lesson||T.les(beats,o.walk?walk:it=>walk(it).slice(1)),walk,cue:o.cue,why:[...(o.noReason?[]:[reasonQ(key)]),...(why||[])]},o.spec||{}))};

/* =================== Robot Garden =================== */
const CL=LK.LANDS.code;
if(CL){
{const st=document.createElement('style');st.textContent='#tch .cg{flex:none}#tch .cwrap{max-width:100%}#tch .cwrap>div:not(.cg){flex:1 1 auto;min-width:0}';document.head.appendChild(st)}
const DIR={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]};const HEAD=['U','R','D','L'];
const SYM={U:'⬆️',D:'⬇️',L:'⬅️',R:'➡️',F:'⬆️',TL:'↺',TR:'↻'};const SAYW={U:'up',D:'down',L:'left',R:'right',F:'forward',TL:'turn left',TR:'turn right'};
const FACE=['up','right','down','left'];
const cpx=n=>n>=5?62:72;
const grid=(n,cells,robot,trail,head)=>{const t=new Set((trail||[]).map(p=>p.join(',')));let h=`<div class="cg" style="--n:${n};--c:${cpx(n)}px">`;
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){const k=r+','+c;h+=`<span class="cc${t.has(k)?' tr':''}">${cells[k]||''}</span>`}
 return h+`<span class="cbot" style="--r:${robot[0]};--cc:${robot[1]};--h:${(head||0)*90}deg">🤖${head===undefined?'':'<i class="nose">▲</i>'}</span></div>`};
const parseGrid=html=>{const n=+((/--n:(\d+)/.exec(html)||[])[1]||4);const cells={},trail=[];
 for(const m of String(html).matchAll(/<span class="cc( tr)?" data-rc="(\d+),(\d+)">([^<]*)<\/span>/g)){if(m[4])cells[m[2]+','+m[3]]=m[4];if(m[1])trail.push([+m[2],+m[3]])}
 const rb=/--r:(\d+);--cc:(\d+);--h:(-?\d+)deg/.exec(html)||[0,0,0,0];return{n,cells,trail,robot:[+rb[1],+rb[2]],h:Math.round(+rb[3]/90)%4,nose:/class="nose"/.test(html)}};
const progLine=p=>`<div class="cprog">${p.map(s=>`<span>${SYM[s]}</span>`).join('')}</div>`;
const wrap=(...h)=>`<div class="cwrap">${h.join('')}</div>`;

/* ---- program the robot: trace, find the bug, plan, fix ---- */
const herProg=(it,rel)=>{try{if(window.__lkQ!==it)return null;const sp=[...document.querySelectorAll('#lkO .cprog span')].map(s=>s.textContent.trim());if(!sp.length)return null;
 const back=rel?{'⬆️':'F','↺':'TL','↻':'TR'}:{'⬆️':'U','➡️':'R','⬇️':'D','⬅️':'L'};const p=sp.map(s=>back[s]);return p.every(Boolean)?p:null}catch(e){return null}};
const progInfo=(it,rel)=>{const G=parseGrid(it.html);const goal=Object.keys(G.cells).find(k=>G.cells[k]==='🌸').split(',').map(Number);const rocks=new Set(Object.keys(G.cells).filter(k=>G.cells[k]==='🪨'));
 const h0=rel?G.h:0;const sol=CL.solve(G.n,G.robot,goal,rocks,rel,h0)||[];return{n:G.n,cells:G.cells,start:G.robot,goal,rocks,h0,sol}};
/* run a program and describe each instruction */
const trace=(P,prog,rel)=>{let p=P.start.slice(),h=P.h0;const lines=[],path=[p.slice()];let bump=-1;
 for(let i=0;i<prog.length;i++){const s=prog[i];
  if(s==='TL'||s==='TR'){h=(h+(s==='TL'?3:1))%4;lines.push(`${i+1}. ${SYM[s]} ${SAYW[s]}: now it faces ${FACE[h]}.`);continue}
  const d=rel?DIR[HEAD[h]]:DIR[s];const q=[p[0]+d[0],p[1]+d[1]];const out=q[0]<0||q[1]<0||q[0]>=P.n||q[1]>=P.n;
  if(out||P.rocks.has(q.join(','))){bump=i;lines.push(`${i+1}. ${SYM[s]} ${SAYW[s]}: bump! ${out?'The edge of the garden':'A rock'} is in the way.`);break}
  p=q;path.push(p.slice());lines.push(`${i+1}. ${SYM[s]} ${rel?'forward, one square '+FACE[h]:SAYW[s]+' one square'}.`)}
 return{lines,path,end:p,h,bump,ok:bump<0&&p[0]===P.goal[0]&&p[1]===P.goal[1]}};
const progWalk=rel=>it=>{const P=progInfo(it,rel);const g0=grid(P.n,P.cells,P.start,null,rel?P.h0:undefined);const out=[];
 const her=herProg(it,rel);
 if(her&&her.length){const t=trace(P,her,rel);const gh=grid(P.n,P.cells,t.end,t.path.slice(1),rel?t.h:undefined);
  out.push(b('Let\'s debug it like a programmer. Put your finger on the robot and follow YOUR program, one instruction at a time.',wrap(g0,progLine(her))));
  /* the first instruction that does not bring the robot one step nearer the flower is the first bug */
  const dist=(q,h)=>{const s0=CL.solve(P.n,q,P.goal,P.rocks,rel,h);return s0?s0.length:99};let off=-1,pp=P.start.slice(),hh=P.h0,dd=dist(pp,hh);
  for(let i=0;i<her.length&&i!==t.bump;i++){const s=her[i];if(s==='TL'||s==='TR')hh=(hh+(s==='TL'?3:1))%4;else{const d=rel?DIR[HEAD[hh]]:DIR[s];pp=[pp[0]+d[0],pp[1]+d[1]]}const nd=dist(pp,hh);if(nd>=dd){off=i;break}dd=nd}
  const left=dist(t.end,t.h);
  const turnBug=off>=0&&/^T/.test(her[off]);
  const bug=off>=0&&(t.bump<0||off<t.bump)?`Instruction ${off+1} ${SYM[her[off]]} ${turnBug?'turns the robot the wrong way':'takes the robot away from the flower'}. That is the first bug: keep the instructions before it, and fix it from there.`
   :t.bump>=0?`Instruction ${t.bump+1} is the bug: it bumps. Keep the instructions before it, and fix it from there.`:t.ok?'This one works!':`Every instruction helped, but the program stops too soon: the robot needs ${left} more ${rel?'instruction':'arrow'}${left===1?'':'s'} to reach the flower. Add ${left===1?'it':'them'}!`;
  const bugSay=off>=0&&(t.bump<0||off<t.bump)?bug.replace(SYM[her[off]],SAYW[her[off]]):bug;
  out.push(b(bug,wrap(gh,steps(t.lines.map(esc))),{say:bugSay}))}
 else out.push(b('Put your finger on the robot. Each instruction moves it, or turns it, one step at a time.',g0));
 const dr=P.goal[0]-P.start[0],dc=P.goal[1]-P.start[1];
 if(!rel){const parts=[];if(dr)parts.push(`${Math.abs(dr)} ${dr>0?'down':'up'}`);if(dc)parts.push(`${Math.abs(dc)} ${dc>0?'right':'left'}`);
  out.push(b(`Plan it: count the squares to the flower. It is ${parts.join(' and ')}. That is one arrow for each square: ${P.sol.length} arrows.`,g0))}
 else out.push(b(`Plan it: the robot faces ${FACE[P.h0]}. Turn it on the spot until it faces the way you need, then go forward one square at a time.${P.rocks.size?' Go round the rock.':''}`,g0));
 const ts=trace(P,P.sol,rel);
 out.push(rv(`A program that works: ${P.sol.map(s=>SYM[s]).join(' ')}. Check it: the robot lands on the flower. Now press the arrows and Go!`,wrap(grid(P.n,P.cells,ts.end,ts.path.slice(1),rel?ts.h:undefined),steps(ts.lines.map(esc))),{say:'Here is a program that works. Follow it with your finger: the robot lands on the flower. Now press the arrows and Go!'}));
 return out};
const progLesson=rel=>ex=>{const out=rel?[b('This robot can only go FORWARD, the way its yellow nose points. To change direction it turns on the spot: ↺ turn left or ↻ turn right.',V.chips(['⬆️ forward','↺ turn left','↻ turn right'])),
  {text:'The robot faces up. The flower is on its right. What should it do first?',say:'The robot faces up. The flower is on its right. What should it do first?',html:grid(2,{'0,1':'🌸'},[0,0],null,0),tap:{opts:['⬆️ forward','↻ turn right','↺ turn left'],ans:1,no:'Not that one. Which way must its nose point?'}}]
 :[b('A program is a list of instructions. The robot does them in order, one at a time. Each arrow moves it one square.',V.chips(['⬆️ up','➡️ right','⬇️ down','⬅️ left'])),
  {text:'The flower is one square to the right of the robot. Which arrow?',say:'The flower is one square to the right of the robot. Which arrow?',html:grid(2,{'0,1':'🌸'},[0,0]),tap:{opts:['⬆️','➡️','⬇️','⬅️'],ans:1,no:'Not that one. Which way is the flower?'}}];
 if(!ex||!ex.html)return out;const w=progWalk(rel)(ex);out.push(...w.filter(x=>!x.reveal));
 const n=progInfo(ex,rel).sol.length;const o=[...new Set([n-1,n,n+1].filter(x=>x>0))];
 out.push({text:'What is the fewest instructions that can reach the flower?',say:'What is the fewest instructions that can reach the flower?',html:ex.html,tap:{opts:o.map(String),ans:o.indexOf(n),no:'Count again: one for each square, and one for each turn.'}});return out};

/* ---- predict: follow the program with your finger ---- */
const predWalk=it=>{const m=/^pr(\d+),(\d+)([UDLR]+)$/.exec(it.key||'');const G=parseGrid(it.html);
 if(!m)return[b('Put your finger on the robot. Move one square for each arrow.'),rv(`It stops at ${A(it)}.`)];
 const start=[+m[1],+m[2]],prog=m[3].split('');const r=CL.runAbs(G.n,start,prog,new Set());const end=r.path[r.path.length-1];
 const rep=/🔁/.test(it.html);const k=prog.filter(x=>x===prog[0]).length;
 const lines=prog.map((s,i)=>`${i+1}. ${SYM[s]} one square ${SAYW[s]}`);
 const out=[b(rep?`Repeat means do it again. ${'🔁 '+k+' times '+SYM[prog[0]]} is the same as ${Array(k).fill(SYM[prog[0]]).join(' ')}. Put your finger on the robot.`:'Put your finger on the robot. Read the program from left to right: one square for each arrow.',wrap(grid(G.n,G.cells,start),progLine(prog)))];
 if(prog.length>1)out.push(b(`Move your finger: ${lines.slice(0,-1).join(', ')}. Now the last arrow.`,wrap(grid(G.n,G.cells,r.path[r.path.length-2],r.path.slice(1,-1)),steps(lines.slice(0,-1)))));
 else out.push(b(`The arrow ${SYM[prog[0]]} means one square ${SAYW[prog[0]]}. Look at the square next to the robot, ${SAYW[prog[0]]==='up'?'above it':SAYW[prog[0]]==='down'?'below it':'on its '+SAYW[prog[0]]}.`,grid(G.n,G.cells,start)));
 out.push(rv(`The last arrow ${SYM[prog[prog.length-1]]} takes it to ${G.cells[end.join(',')]||''}: ${A(it)}.`,grid(G.n,G.cells,end,r.path.slice(1)),{say:`The last arrow takes it to ${A(it)}.`}));return out};

/* ---- find the bug: check every arrow against the dotted path ---- */
const dbgWalk=it=>{const m=/^dbg(\d),(\d)(\d),(\d)([UDLR]+)$/.exec(it.key||'');const G=parseGrid(it.html);
 if(!m)return[b('Follow the dotted squares one at a time. Check each arrow.'),rv(`The bug is ${A(it)}.`)];
 const start=[+m[1],+m[2]],bug=m[5].split('');const tr=new Set(G.trail.map(p=>p.join(',')));const seen=new Set([start.join(',')]);let p=start.slice();const good=[];
 for(let i=0;i<bug.length;i++){const nx=Object.keys(DIR).map(d=>[d,[p[0]+DIR[d][0],p[1]+DIR[d][1]]]).find(([d,q])=>tr.has(q.join(','))&&!seen.has(q.join(',')));if(!nx)break;good.push(nx[0]);seen.add(nx[1].join(','));p=nx[1]}
 let bi=bug.findIndex((s,i)=>s!==good[i]);if(bi<0)bi=it.ans;
 const checks=bug.slice(0,bi).map((s,i)=>`Step ${i+1} ${SYM[s]} ${SAYW[s]}: onto the next dotted square ✓`);
 return[b('Debugging: put your finger on the robot. Check each step, one at a time: does it go onto the next dotted square?',G.trail.length?it.html:''),
  b(checks.length?`${checks.length===1?'Step 1 is':checks.length===2?'Steps 1 and 2 are':'Steps 1 to '+checks.length+' are'} right. Now check step ${bi+1} carefully.`:'Check step 1 first: where is the next dotted square?',steps(checks.length?checks:['Step 1: which way is the next dotted square?'])),
  rv(`Step ${bi+1}, ${SAYW[bug[bi]]}: that is the bug! ${SYM[bug[bi]]} goes ${SAYW[bug[bi]]}, but the next dotted square is ${SAYW[good[bi]]||'another way'}. Fix it to ${SYM[good[bi]]||''}.`,steps([...checks,`Step ${bi+1} ${SYM[bug[bi]]} ✗ should be ${SYM[good[bi]]||'?'} ${SAYW[good[bi]]||''}`]))]};

/* ---- steps in order ---- */
const orderWalk=it=>{const m=/^First (.*), next (.*), last (.*)\. Steps/.exec(it.why||'');const w=(/comes (first|next|last)\?/.exec(it.say)||[])[1]||'first';const t=it.say.split('.')[0];
 const ord=m?[m[1],m[2],m[3]]:[];const ch=T.choices(it);
 return[b(`${t}: picture yourself doing it. What has to happen before anything else can?`,V.chips(ch.map(esc))),
  b(`Try each step as the ${w} one. Does it make sense there, or would something be missing?`),
  rv(`In order: ${ord.map((x,i)=>`${i+1}. ${x}`).join(' ')} So the ${w} step is: ${A(it)}.`,ord.length?steps(ord.map((x,i)=>`${i+1}. ${esc(x)}`)):'',{say:`In order: first ${ord[0]||''}, next ${ord[1]||''}, last ${ord[2]||''}. So the ${w} step is: ${A(it)}.`})]};

/* ---- repeat ---- */
const repWalk=it=>{if(!/^rp/.test(it.key||''))return predWalk(it);const a=it.key.slice(2).split(' ');const k=a.length,s=a[0];
 return[b('Look at the program. Are all the instructions the same?',`<div class="cprog big">${a.join(' ')}</div>`),
  b(`Count them: ${a.map((_,i)=>i+1).join(', ')}. ${k} of the same, so we can repeat it ${k} times.`,`<div class="cprog big">${a.map((x,i)=>`<span>${x}<small style="font-size:16px">${i+1}</small></span>`).join('')}</div>`),
  rv(`So the program is: repeat ${k} times ${s}.`,`<div class="cprog big">🔁 ${k} times ${s}</div>`,{say:`So the program is: repeat ${k} times.`})]};

const add=(id,spec)=>T.add(`K:code:${id}`,spec);
add('order',{lesson:T.les(['An algorithm is a list of steps in the right order. Ask: what has to happen FIRST, before anything else can?',b('Getting dressed: vest first, then your top, then your coat. A coat under your top would be silly!',steps(['1. 👕 vest','2. 👚 top','3. 🧥 coat']))],orderWalk),
 walk:orderWalk,cue:'What has to happen first?',why:[T.mc('Why does the order of steps matter?','Some steps only work after others',['It does not matter','Longer steps go first'],'You cannot put on shoes before socks: each step needs the ones before it.'),T.mc('What do we call a set of steps in the right order?','an algorithm',['a bug','a battery'],'Steps in order to do a job make an algorithm.')]});
add('arrow1',{lesson:T.les(['Each arrow moves the robot ONE square, the way the arrow points.',b('To predict, put your finger on the robot and move it one square for the arrow.',grid(3,{'0,1':'⭐'},[1,1]))],predWalk,{ask:'So where will it be? You choose!'}),
 walk:predWalk,cue:'Finger on the robot. One square for the arrow.',why:[T.mc('How far does the robot go for one arrow?','one square',['to the edge','two squares'],'Each arrow is one square.'),T.mc('The robot is under a star. It moves one square up. Where is it now?','on the star',['under the star','next to the star'],'Up means towards the top: one square up takes it onto the star.')]});
add('predict',{lesson:T.les(['To predict where the robot stops, follow the program with your finger: one square for each arrow, in order.',b('Say each arrow out loud as you move: up, right, right.',progLine(['U','R','R']))],predWalk,{ask:'So where will it stop? You choose!'}),
 walk:predWalk,cue:'Move your finger one square for each arrow.',why:[T.mc('Why predict before you press Go?','To spot bugs before the program runs',['To make the robot faster','Predicting changes the program'],'Predicting means you can spot a mistake before it happens.'),T.mc('How do you predict where the robot stops?','Follow the arrows one at a time with your finger',['Look at the last arrow only','Guess'],'Every arrow moves it, so follow them all in order.')]});
add('debug',{lesson:T.les(['A bug is a mistake in a program. Debugging means finding it and fixing it.',b('Follow the program one step at a time. The first step that goes the wrong way is the bug.',steps(['Step 1 ✓','Step 2 ✓','Step 3 ✗ the bug!']))],dbgWalk,{ask:'So which step is the bug? You choose!'}),
 walk:dbgWalk,cue:'Check each step against the dotted path, one at a time.',why:[T.mc('What is the best way to find a bug?','Check each step in order, one at a time',['Delete the whole program','Press Go again and hope'],'Tracing step by step shows exactly where it goes wrong.'),T.mc('What does debugging mean?','finding and fixing mistakes',['catching insects','switching it off'],'A bug is a mistake. Debugging is finding and fixing it.')]});
add('prog',{lesson:progLesson(false),walk:progWalk(false),cue:'Count the squares to the flower: one arrow for each square.',why:[T.mc('The robot stops one square before the flower. What is the bug?','The program needs one more arrow',['The robot is broken','The flower moved'],'Each arrow is one square. One square short means one arrow is missing.'),T.mc('Your program went wrong. What should you do?','Follow it one arrow at a time to find the bug, then fix it',['Start again with random arrows','Give up'],'Tracing the program finds the exact step to fix. Keep the arrows that worked.')]});
add('turn',{lesson:progLesson(true),walk:progWalk(true),cue:'Which way is the nose pointing? Turn first, then go forward.',why:[T.mc('The robot faces right. It does ↺ turn left. Which way does it face now?','up',['down','left'],'Turning left from facing right points it up.'),T.mc('Does a turn move the robot to a new square?','No, it turns on the spot',['Yes, one square','Yes, two squares'],'A turn only changes the way it faces. Forward moves it.')]});
add('repeat',{lesson:T.les(['Repeat means do it again. Instead of ➡️ ➡️ ➡️, a program can say 🔁 3 times ➡️.',b('Count the arrows that are the same. That number goes in the repeat.',`<div class="cprog big">➡️ ➡️ ➡️ = 🔁 3 times ➡️</div>`)],repWalk,{ask:'So which is it? You choose!'}),
 walk:repWalk,cue:'Count the arrows that are the same.',why:[T.mc('Why use repeat in a program?','It makes the program shorter and easier to read',['It makes the robot go backwards','It deletes the program'],'One repeat can replace lots of the same instruction.'),T.mc('What does 🔁 3 times ⬆️ do?','⬆️ ⬆️ ⬆️',['⬆️','⬆️ ⬆️ ⬆️ ⬆️'],'Repeat 3 times means do it 3 times.')]});
fact('K:code:algo',['An algorithm is a list of steps in the right order to do a job. A program is an algorithm written for a computer.',b('Computers do EXACTLY what they are told. "Move 3 squares forward" works. "Go over there" does not.'),b('A bug is a mistake in a program. Finding and fixing it is called debugging.')],
 [T.mc('Why must a program be exact?','A computer cannot guess what you meant',['Computers like long words','It makes it louder'],'A computer follows each instruction exactly, so it must be precise.')],{cue:'Think: what does a computer need to follow?'});
fact('K:code:tech',['Technology is something people made to help us do a job. Many have a tiny computer inside.',b('Ask: did people make it? Does it help us? A tree or a leaf grows in nature, so it is not technology.',V.chips(['💻 made','📱 made','🚦 made','🌳 nature'])),b('Computers are all around us: at the shops, the bank, on the roads, and at the doctor\'s.')],
 [T.mc('Which question helps you decide if something is technology?','Did people make it to help do a job?',['Is it green?','Is it heavy?'],'Technology is made by people to help us.')],{cue:'Did people make it to help do a job?'});
fact('K:code:safe',['Some things about you are private: your full name, address, school, passwords and where you are.',b('The safety rule: if something online asks for private things, or makes you worried, STOP and tell a grown-up you trust.'),b('Be kind online, just like in real life. Ask before you share a picture of someone.')],
 [T.mc('What is the safety rule when something online worries you?','Stop and tell a grown-up you trust',['Keep it secret','Reply to it'],'A trusted grown-up can always help. It is never your fault.')],{cue:'Is it private? Does it worry you? Tell a grown-up.'});
fact('K:code:files',['Save your work so you can open it again later. Give it a name that says what is inside.',b('Folders keep files together, like a drawer. Undo takes back your last change. Delete takes something away, so check first!')],
 [T.mc('Why give a file a clear name like "My Dragon Story"?','So you can find it again',['So it gets lost','So it prints faster'],'A clear name tells you what is inside.')],{cue:'What would keep your work safe and easy to find?'});
}

/* =================== Maker Workshop =================== */
const MK=LK.LANDS.make;
if(MK){
const m=id=>`K:make:${id}`;
fact(m('tool'),['Every tool has a job. Ask yourself: what job do I need to do? Cut, stick, measure, mix or roll?',b('Scissors cut. Glue sticks. A ruler measures and draws straight lines. A whisk mixes. A rolling pin rolls dough.',V.chips(['✂️ cut','🧴 stick','📏 measure','🥄 mix'])),b('Carry scissors closed, with the points down, and walk.')],
 [T.mc('How do you choose the right tool?','Think about the job it must do',['Pick the biggest one','Pick your favourite colour'],'Each tool is made for a job, so start with the job.')],{cue:'What job do you need to do?'});
fact(m('join'),['A join holds things together. Choose the join for what it must do.',b('Must it move round? A split pin. Must it come undone? A paper clip. Fabric? Sew it. Boxes, quickly? Tape. A flap like a door? A tape hinge.'),b('A hot glue gun is for grown-ups only.')],
 [T.mc('You want a puppet\'s arm to swing. Which join?','a split pin',['glue','staples'],'A split pin holds the parts but still lets them turn.'),T.mc('What should you think about first when choosing a join?','What the join must do',['Which join is shiniest','Which join is newest'],'Moving, undoing, strong or quick: the job decides the join.')],{cue:'Must it move, come undone, or be strong?'});
fact(m('pickmat'),['Choose a material by what it must do. Ask: must it be soft, stiff, waterproof, see-through, light or shiny?',b('Waterproof: plastic. Stiff: thick card or lolly sticks. Soft and warm: fabric or wool. See-through: clear plastic. Shiny: foil.')],
 [T.mc('Why would you NOT make a teddy\'s raincoat from paper?','Paper is not waterproof',['Paper is too shiny','Paper is too heavy'],'A raincoat must keep water out, so it needs a waterproof material.')],{cue:'What must the material be? Soft, stiff, waterproof?'});
fact(m('food'),['All our food comes from plants or animals.',b('From animals: milk and cheese from cows, eggs from hens, honey from bees.',V.chips(['🐄 milk','🐔 eggs','🐝 honey'])),b('From plants: bread from wheat, chips from potatoes, and all fruit and vegetables.',V.chips(['🌾 bread','🥔 chips','🍎 fruit']))],
 [T.mc('Cheese is made from milk. So where does cheese come from in the end?','an animal, like a cow',['a plant','a factory only'],'Cheese is made from milk, and milk comes from cows (or goats and sheep).')],{cue:'Did it come from a plant or an animal?'});
fact(m('healthy'),['Before you cook, always wash your hands. Clean hands keep germs out of food.',b('A healthy plate: lots of fruit and vegetables, some starchy food like bread or pasta, some protein like beans, fish or eggs, and water to drink.'),b('Sweets and fizzy drinks are treats, for sometimes. Try for at least five portions of fruit and vegetables a day.')],
 [T.mc('Why do we eat lots of different foods?','Different foods give our bodies different things they need',['So every meal looks the same','Because one food has everything'],'A varied diet gives energy, helps us grow, and keeps us well.')],{cue:'Is it clean, safe and good for your body?'});
/* structures: three picture questions draw towers and bridges; their speaker labels are fixed (see report), so the walk names the right one from the question key */
const SLAB={'st-tower':['the wide, low tower','A wide base and a low shape make a structure stable. Tall thin and top-heavy towers topple.'],'st-tri':['the triangle shape','A triangle with a wide base is very hard to push over.'],'st-br':['the bridge with triangles under it','Triangles under a bridge make it strongest. Folding helps too. A flat sheet bends.']};
const SINTRO=['A structure must stand up and carry weight. Three tricks make it strong: a WIDE base, TRIANGLES, and FOLDING or ROLLING.',b('Wide base: it does not tip over. Triangles: they do not squash out of shape. Folds and tubes: card gets much stiffer.',V.chips(['🔺 triangles','▭ wide base','📜 tube'])),b('Heavy things go at the bottom, not the top.')];
const sbeats=SINTRO.map(x=>typeof x==='string'?b(x):x);const sfact=factWalk(sbeats,'Look for a wide base, triangles, or folds.');
const structWalk=it=>{const S=SLAB[it.key];if(!S)return sfact(it);
 return[b('Look at each one. Which has a wide base? Which uses triangles? Which is heavy at the top?',`<div class="tv-row">${it.opts.join('')}</div>`),
  b('A wide base and triangles make it strong and stable. Heavy at the top, or thin and flat, makes it weak.'),
  rv(`${S[1]} So it is ${S[0]}.`,`<div style="max-width:200px">${it.opts[it.ans]}</div>`)]};
fact(m('struct'),SINTRO,[T.mc('Why do pylons and cranes use lots of triangles?','Triangles do not squash out of shape',['Triangles look pretty','Triangles are lighter than air'],'A triangle keeps its shape when pushed, so the structure stays strong.'),T.mc('How can you stop a tower falling over?','Make the base wider',['Make the top heavier','Make it thinner'],'A wider base makes it more stable.')],
 {walk:structWalk,cue:'Look for a wide base, triangles, or folds.',lesson:ex=>{const intro=sbeats.slice();if(!ex)return intro;if(!SLAB[ex.key])return T.les(SINTRO,it=>sfact(it).slice(1))(ex);
  return[...intro,...structWalk(ex).filter(x=>!x.reveal),{text:'So which one? You choose!',say:'So which one? You choose!',html:'',tap:{opts:ex.opts.map(o=>`<div style="max-width:140px">${o}</div>`),ans:ex.ans,no:'Not that one. Look for the wide base and triangles.'}}]},
  noReason:true,spec:{noAns:true}});
fact(m('mech'),['Mechanisms make things move. There are three to know.',b('A LEVER turns on a pivot, like a see-saw: push one end down, the other goes up. A SLIDER moves in a straight line, like a drawer.',V.chips(['⚖️ lever','↔️ slider','🛞 wheel and axle'])),b('A WHEEL turns round on a rod called an AXLE, like on a toy car or a bike.')],
 [T.mc('How can you tell a slider from a lever?','A slider moves in a straight line, a lever turns on a pivot',['A slider is always red','A lever has wheels'],'Watch how it moves: straight along means slider, turning about a point means lever.')],{cue:'Does it turn on a pivot, slide in a line, or roll round?'});
fact(m('design'),['Designers work in steps: design it, make it, test it, then improve it.',b('Design: who is it for, and what must it do? Those are the design criteria.',steps(['1. Design','2. Make','3. Test','4. Improve'])),b('Judge a product by asking: does it do its job well for the person it is for?')],
 [T.mc('Your boat sinks when you test it. What is the best next step?','Find out why, change the design and test again',['Paint it','Throw it away'],'Testing shows what to improve. Then test again.'),T.mc('What are design criteria?','The things your design must do',['A type of glue','The colour of the pencil'],'Criteria are the rules your design must meet, like "easy to open".')],{cue:'Who is it for? What must it do?'});
}
})();
