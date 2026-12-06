/* Lessons and walk-throughs for the island lands: Puzzle Castle, Potion Lab, Greenhouse, Orchestra Castle, Dr {KID}'s Clinic,
   Map Room, Time Tower, Animal Hall, Draw With Me, Art Studio and Sing-along Stage. Keys K:<land>:<skill id>.
   Mostly Reception to Year 2: short captions, emoji pictures, and a tap at the end of every lesson. */
(function(){
const T=TEACH,V=T.v,b=T.b,rv=T.rv,strip=T.strip,A=T.A,mcs=T.mcs;
const norm=s=>strip(s).toLowerCase().replace(/number /g,'').replace(/[,\s]/g,'').replace(/−/g,'-');
const D=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d};
const isPic=s=>!!s&&!/[a-z0-9]/i.test(s);
const big=(h,fs=60)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const ansH=Q=>Q&&Array.isArray(Q.opts)&&Q.opts[Q.ans]!=null?`<div class="tv-row" style="font-size:64px">${Q.opts[Q.ans]}</div>`:'';
const tap=(text,html,opts,ans,no)=>({text,say:strip(text),html,tap:{opts,ans,no:no||'Not that one. Have another look!'}});
const ask=ex=>ex.html?ex.html:`<div class="tv-big" style="font-size:34px">${ex.say}</div>`;
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const m1=(re,s,i=1)=>{const m=re.exec(s||'');return m?m[i]:''};
/* the last beat: the reason, then the answer (spoken without the emoji, which the voice cannot read well) */
/* small grammar repairs for reasons built from content templates ("A island", "Ants lives", "lives in a farm") */
const GFIX=[[/(?<![\w-])([Aa]) (?=(?:[aei]|o(?!ne)|u(?!n[iy]|s[eu]))[a-z])/g,'$1n '],[/\bAnts lives\b/g,'Ants live'],[/\bA soil is\b/g,'Soil is'],[/\bFrogspawn lives\b/g,'Frogspawn is found'],[/\blives in a farm\b/g,'lives on a farm'],[/\bat the woods\b/g,'in the woods'],[/\bat the park\b/g,'in the park'],[/\bat the town\b/g,'in the town']];
const tidy=s=>cap(GFIX.reduce((t,[re,r])=>t.replace(re,r),s||''));
const fin=(Q,lead='So the answer is')=>{const a0=A(Q),w=tidy(strip(Q.why||''));let text;
 const a=a0&&/^(At|Near|In|On|From) [a-z]/.test(a0)?a0[0].toLowerCase()+a0.slice(1):a0;
 if(!a)text=w||'Now you know!';else if(w&&norm(w).includes(norm(a)))text=w;else text=`${w?w+' ':''}${lead} ${a}.`;
 const o={};if(a&&isPic(a))o.say=strip(text.split(a).join('this one'));return rv(text,ansH(Q),o)};
/* a lesson: intro beats, the method on a fresh example, then she taps the answer herself */
const les=intro=>walk=>ex=>{const out=(intro||[]).map(x=>typeof x==='string'?b(x):x);if(!ex||ex.__why)return out;let w=[];try{w=walk(ex)||[]}catch(e){}
 out.push(...w.filter(x=>!x.reveal));
 if(Array.isArray(ex.opts)&&ex.opts.length>=2&&ex.ans>=0&&ex.ans<ex.opts.length&&!ex.mount){let idx=ex.opts.map((_,i)=>i);
  if(idx.length>4)idx=[ex.ans,...idx.filter(i=>i!==ex.ans).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
  out.push(tap('So which one is it? You choose!',ask(ex),idx.map(i=>ex.opts[i]),idx.indexOf(ex.ans),'Not that one. Look at the steps again.'))}
 else out.push(...w.filter(x=>x.reveal));
 return out};
/* an understanding question that was asked in place of a real one */
const whyWalk=Q=>[b('Think back to what we learned.'),rv(strip(Q.why||'')||'Now you know!')];
const reg=(land,id,spec)=>{const walk=Q=>Q&&Q.__why?whyWalk(Q):spec.walk(Q);
 return T.add(`K:${land}:${id}`,{y:spec.y,lesson:les(spec.intro)(walk),walk,why:spec.why,
  cue:Q=>{try{const w=walk(Q);return w&&w[0]&&w[0].text}catch(e){return ''}}})};

/* =================== PUZZLE CASTLE =================== */
const seqOf=Q=>[...D(Q.html).querySelectorAll('.pz-seq > span:not(.q)')].map(s=>s.textContent.trim());
const period=s=>{for(let p=1;p<s.length;p++)if(s.every((x,i)=>x===s[i%p]))return p;return s.length};
const box=h=>`<span class="ts" style="display:inline-block;border:3px solid #ffe48a;border-radius:14px;padding:2px 8px;margin:3px">${h}</span>`;
const patWalk=Q=>{const s=seqOf(Q),p=period(s),u=s.slice(0,p),a=A(Q),nx=u[s.length%p];
 const out=[b('Say it out loud, and touch each one as you go.',big(s.map(x=>`<span class="ts">${x}</span>`).join(' '),52)),
  b(`Find the part that repeats: ${u.join(' ')}. Again and again!`,big(Array.from({length:Math.ceil(s.length/p)},(_,k)=>box(s.slice(k*p,k*p+p).join(' '))).join(''),44),{say:'Find the part that repeats. It comes again and again!'}),
  b(s.length%p?'The last group is not finished yet. What comes next in the group?':'The last group is finished, so the pattern starts again from the beginning.')];
 if(nx===a)out.push(rv(`So next comes ${a}.`,big(s.join(' ')+' '+`<b>${a}</b>`,48),{say:'So next comes this one.'}));else out.push(fin(Q));return out};
const numsOf=Q=>[...D(Q.html).querySelectorAll('.pz-seq > span:not(.q)')].map(s=>+s.textContent);
const sg=x=>(x>=0?'+':'−')+Math.abs(x);
const numWalk=Q=>{const s=numsOf(Q),a=+A(Q),L=s[s.length-1],d=s.slice(1).map((x,i)=>x-s[i]);let first,rule,calc,val;
 if(d.every(x=>x===d[0])){first=b('Look at the jump from each number to the next.',V.chips(d.map(sg)));rule=`It goes ${d[0]>0?'up':'down'} by ${Math.abs(d[0])} every time.`;val=L+d[0];calc=`${L} ${d[0]>0?'+':'−'} ${Math.abs(d[0])} = ${val}`}
 else if(s.every((x,i)=>!i||x===s[i-1]*2)){first=b('The jumps keep getting bigger. Is each number double the one before?',V.chips(s.slice(1).map((x,i)=>`${s[i]} + ${s[i]} = ${x}`)));rule='Each number is double the one before.';val=L*2;calc=`${L} + ${L} = ${val}`}
 else if(s.every((x,i)=>!i||x*2===s[i-1])){first=b('The numbers get smaller fast. Is each one half of the one before?',V.chips(s.slice(1).map((x,i)=>`half of ${s[i]} is ${x}`)));rule='Each number is half the one before.';val=L/2;calc=`half of ${L} is ${val}`}
 else if(d.length>=2&&d.every((x,i)=>!i||x===d[i-1]+1)){first=b('Look at the jump from each number to the next.',V.chips(d.map(sg)));rule='The jumps get one bigger each time.';val=L+d[d.length-1]+1;calc=`${L} + ${d[d.length-1]+1} = ${val}`}
 else if(s.length===5&&s[2]===s[0]+1&&s[4]===s[0]+2&&s[1]/s[0]===s[3]/s[2]){const k=s[1]/s[0];first=b('This one is tricky. Look at every other number.',V.chips([s[0],s[2],s[4]]));rule=`${s[0]}, ${s[2]}, ${s[4]} count up by one. After each one comes the same number times ${k}.`;val=s[4]*k;calc=`${s[4]} × ${k} = ${val}`}
 if(val!==a||!first)return[b('Look at how each number changes to the next one.',V.chips(s)),b('Find the rule, then use it once more.'),fin(Q)];
 return[first,b(rule),rv(`${calc}. So next is ${a}.`,V.big(`${s.join(', ')}, ${a}`))]};
const growWalk=Q=>{const c=[...D(Q.html).querySelectorAll('.pz-seq.grow > span:not(.q)')].map(s=>s.querySelectorAll('i').length),a=A(Q),g=c[1]-c[0],n=c[c.length-1]+g;
 return[b(`Count each picture group: ${c.join(', ')}.`,V.chips(c)),b(`It grows by ${g} each time.`,V.chips(c.slice(1).map((x,i)=>`${c[i]} ${sg(g)} = ${x}`))),
  rv(`${c[c.length-1]} + ${g} = ${n}. So next is ${n}: ${a}`,ansH(Q),{say:`${c[c.length-1]} add ${g} makes ${n}. So next comes ${n}.`})]};
const nextWalk=Q=>/pz-seq grow/.test(Q.html)?growWalk(Q):/pz-seq num/.test(Q.html)?numWalk(Q):patWalk(Q);
const oddWalk=Q=>{const w=strip(Q.why||'');
 if(/different colour/.test(Q.say))return[b('Say the colour of each one out loud.'),b('Three are the same colour. Which one is different?'),fin(Q,'So the different one is')];
 if(/sides/.test(Q.say))return[b('Count the sides of each shape. Touch each side as you count.'),b('Three shapes have the same number of sides. One does not.'),fin(Q,'So the odd one out is')];
 if(/number/.test(Q.say)&&/even|odd/.test(w))return[b('Look at the last digit of each number.',V.chips(Q.opts)),b('Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.'),
  rv(`${w} So the odd one out is ${A(Q)}.`,V.chips(Q.opts.map(x=>`${x}: ${x%2?'odd':'even'}`)))];
 const tt=+m1(/in the (\d+) times table/,w);
 if(/number/.test(Q.say)&&tt){const a=A(Q),ins=Q.opts.filter(x=>String(x)!==a),top=Math.max(...Q.opts.map(Number));
  const cnt=Array.from({length:13},(_,i)=>(i+1)*tt).filter(x=>x<=top+tt);
  return[b('Three numbers are in the same times table. Try counting in 3s, 4s, 5s and 10s.',V.chips(Q.opts)),
   b(`Count in ${tt}s. Which of the numbers do you say?`,V.chips(cnt)),
   rv(`${ins[0]}, ${ins[1]} and ${ins[2]} are in the ${tt} times table. ${a} is not. So the odd one out is ${a}.`,V.chips(Q.opts.map(x=>`${x} ${String(x)===a?'✗':'✓'}`)))]}
 if(/number/.test(Q.say))return[b('Try the times tables you know: 3s, 4s, 5s and 10s.',V.chips(Q.opts)),b('Three numbers are in the same table. Which one is not?'),fin(Q,'So the odd one out is')];
 return[b('Name each picture out loud.'),b('Which group do three of them belong to? Find the one that does not fit.'),fin(Q,'So the odd one out is')]};
const anOf=Q=>[...D(Q.html).querySelectorAll('.pz-an > span:not(.q)')].map(s=>s.textContent.trim());
const goesWalk=Q=>{if(/same colour/.test(Q.say)){const c=m1(/both (\w+)/,Q.why),t=seqOf(Q)[0]||'';
  return[b('What colour is this one?',big(t,90),{say:'What colour is this one?'}),b(`It is ${c}. Now look for something else that is ${c}.`),fin(Q,'So it is')]}
 const[p0,p1,q0]=anOf(Q);const opp=/opposite/.test(Q.say);
 return[b(opp?`Look at the first pair: ${p0} and ${p1}. They are opposites.`:`Look at the first pair: ${p0} and ${p1}. How do they go together?`,big(`${p0} → ${p1}`),{say:opp?'Look at the first pair. They are opposites.':'Look at the first pair. How do they go together?'}),
  b(opp?`What is the opposite of ${q0}?`:`Now find what goes with ${q0} in the same way.`,big(`${q0} → ?`),{say:opp?'Now, what is the opposite of the last one?':'Now find what goes with the last one, in the same way.'}),fin(Q,`So ${q0} goes with`)]};
const goldGoes=Q=>{const m=/(\d+) goes to (\d+)\. (\d+) goes to (\d+)\. So (\d+) goes to/.exec(Q.say);
 if(m){const[,a,fa,a2,fa2,x]=m.map(Number),r=m1(/The rule is ([^.]+)\./,Q.why),ans=A(Q);
  const how={double:`${x} + ${x} = ${ans}`,half:`half of ${x} is ${ans}`,'add ten':`${x} + 10 = ${ans}`,'add five':`${x} + 5 = ${ans}`}[r]||`${x} → ${ans}`;
  return[b(`${a} goes to ${fa}. What happened? Try adding, doubling or halving.`,V.big(`${a} → ${fa}`)),b(`Check it with ${a2} → ${fa2}. The rule is: ${r}.`,V.big(`${a2} → ${fa2}`)),rv(`Use the same rule: ${how}.`,V.big(`${x} → ${ans}`))]}
 const p=/A (\w+) has a baby called an? (\w+)\. An? (\w+) has/.exec(Q.say);
 if(p)return[b(`What is the link? A ${p[2]} is a baby ${p[1]}.`),b(`So we need the name for a baby ${p[3]}.`),fin(Q,'It is a')];
 return[b('Look at the first pair. How are they linked?'),b('Use the same link on the last one.'),fin(Q)]};
const codeWalk=Q=>{const d=D(Q.html);const key={};d.querySelectorAll('.pz-key span').forEach(s=>{const l=s.querySelector('b');if(l)key[s.firstChild.textContent.trim()]=l.textContent.trim()});
 const sec=[...d.querySelectorAll('.pz-seq span')].map(s=>s.textContent.trim()),ls=sec.map(x=>key[x]||'?'),w=ls.join(''),a=A(Q);
 return[b('Look at the key. Each picture stands for a letter.',d.querySelector('.pz-key')?d.querySelector('.pz-key').outerHTML:''),
  b('Swap each picture in the secret word for its letter.',V.steps(sec.map((x,i)=>`${x} = ${ls[i]}`)),{say:`Swap each picture for its letter: ${ls.join(', ')}.`}),
  rv(`${ls.join(', ')} spells ${w}! So the picture is ${a}.`,ansH(Q),{say:`${ls.join(', ')} spells ${w}!`})]};
const goldCode=Q=>{if(/A is 1/.test(Q.say)){const wd=m1(/What is ([A-Z ]+)\?/,Q.say).replace(/\s/g,''),ls=wd.split('');const n=l=>l.charCodeAt(0)-64;const mx=Math.max(...ls.map(n));
  return[b('Each letter is its place in the alphabet. A is 1, B is 2, C is 3, and so on.',V.chips(Array.from({length:Math.min(mx,26)},(_,i)=>`${String.fromCharCode(65+i)} ${i+1}`))),
   b(`Count along the alphabet for each letter of ${ls.join(' ')}.`),rv(`${ls.map(l=>`${l} is ${n(l)}`).join(', ')}. So it is ${A(Q)}.`,V.big(A(Q)))]}
 const d=D(Q.html);const cells=[...d.querySelectorAll('.pz-board span')];const st=cells.findIndex(c=>c.classList.contains('st'));const mv=[...d.querySelectorAll('.pz-moves span')].map(s=>s.textContent.trim());
 const DIR={'➡️':[0,1],'⬅️':[0,-1],'⬇️':[1,0],'⬆️':[-1,0]};let r=Math.floor(st/4),c=st%4;const path=[];mv.forEach(m=>{const v=DIR[m]||[0,0];r+=v[0];c+=v[1];path.push(r*4+c)});
 const board=k=>`<div style="display:grid;grid-template-columns:repeat(4,58px);gap:5px">${cells.map((x,i)=>{const at=path.slice(0,k).lastIndexOf(i);return `<span style="height:58px;border-radius:12px;display:grid;place-items:center;font-size:32px;background:${i===st?'#ff5fa2':at>=0?'#3d7a5f':'#2a2f86'};position:relative">${x.textContent}${at>=0?`<b style="position:absolute;top:-4px;right:2px;font-size:16px;color:#ffe48a">${at+1}</b>`:''}</span>`}).join('')}</div>`;
 const end=cells[path[path.length-1]];const a=A(Q);
 const out=[b('Find Fox on the pink square. Do one arrow at a time.',Q.html),b(`The arrows say: ${mv.join(' ')}. Move one square for each arrow.`,board(Math.max(1,path.length-1)),{say:'Move one square for each arrow, in order.'})];
 out.push(end&&end.textContent.trim()===a?rv(`Fox lands on ${a}.`,board(path.length),{say:'Fox lands on this one.'}):fin(Q));return out};
const gridWalk=Q=>{const s=Q.say;
 if(/one of each shape/.test(s))return[b('Every row needs one of each shape. Look at the row with the gap.'),b('Which shape is that row missing? Check the column too.'),fin(Q)];
 if(/three things change/i.test(s))return[b('Look down: each row has its own shape. Use the bottom row\'s shape.'),b('Look along: the shapes get bigger, so the gap needs the biggest. Each row has every colour once. Which colour is missing?'),fin(Q)];
 if(/turns/.test(s))return[b('Look along a row: the shape turns a quarter turn each step.'),b('The gap is in the bottom row, so use that row\'s colour. Turn the shape next to the gap one more quarter turn.'),fin(Q)];
 if(/pz-many/.test(Q.html))return[b('Look along a row: count the pictures. 1, 2, 3!'),b('Look down: each row has a different picture. Which picture is in the last row?'),fin(Q,'So it is')];
 return[b('Look along the top row. What stays the same? The colour!'),b('Look down a column. What stays the same? The shape!'),fin(Q)]};
const PZW={
 next:mcs([['How do you find what comes next in a pattern?','Find the part that repeats, then carry on',['Pick your favourite picture','Choose the first one you see'],'A pattern repeats. Find the repeating part and keep it going.'],
  ['In 2, 4, 6, 8, what is the jump each time?','+2',['+1','+4'],'Each number is 2 more than the one before.']]),
 odd:mcs([['How do you find the odd one out?','Find what most of them share, then spot the one that does not',['Pick the biggest one','Pick the one on the end'],'Three things share something. The odd one out is the one that does not.']]),
 goes:mcs([['A glove goes on a hand. A sock goes on a…?','foot',['hat','spoon'],'A glove is worn on your hand and a sock on your foot. It is the same link.']]),
 code:mcs([['How do you crack a picture code?','Swap each picture for its letter from the key',['Guess any word','Count the pictures'],'The key tells you which letter each picture stands for.']]),
 grid:mcs([['In a magic square, where do you look for clues?','Along the rows and down the columns',['Only at the corners','Outside the square'],'Rows and columns each follow a rule. Use both to find the missing one.']])};
const PZI={next:['Patterns repeat, like a song. Let\'s find out what comes next together!'],odd:['Odd one out: three things are the same in some way. One is different.'],
 goes:['Some things go together, like a key and a lock. Let\'s find the link!'],code:['A secret code! Each picture stands for something. The key tells you what.'],grid:['A magic square has a rule along and a rule down. Be a detective!']};
const PZF={next:nextWalk,odd:oddWalk,goes:goesWalk,code:codeWalk,grid:gridWalk};
['b','s','g'].forEach(t=>['next','odd','goes','code','grid'].forEach(k=>reg('puz',`${t}-${k}`,{intro:PZI[k],why:PZW[k],
 walk:t==='g'&&k==='goes'?goldGoes:t==='g'&&k==='code'?goldCode:PZF[k]})));
reg('puz','p-next',{intro:[b('A pattern goes round and round. Say it with me: cat, dog, cat, dog…',big('🐱 🐶 🐱 🐶 <b>?</b>')),tap('What comes next?',big('🐱 🐶 🐱 🐶 ?'),['🐱','🐶'],0,'Say it again: cat, dog, cat, dog, …')],walk:patWalk,why:PZW.next});
reg('puz','p-odd',{intro:[tap('Three are red. Which one is a different colour?','',['🍎','🍓','🍌','🍒'],2,'That one is red. Find the one that is not red.')],walk:oddWalk,
 why:mcs([['An apple, a strawberry, a cherry and a banana. Which one is a different colour?','banana',['apple','cherry'],'Apples, strawberries and cherries are red. A banana is yellow.']])});
reg('puz','p-goes',{intro:[b('First say its colour. Then find another thing that colour.'),tap('Which one is the same colour as the frog?',big('🐸',90),['🍓','🥦','🍌'],1,'Is that green, like the frog?')],walk:goesWalk,
 why:mcs([['What colour are broccoli and a frog?','green',['red','blue'],'Broccoli and the frog in the picture are both green.']])});

/* =================== POTION LAB =================== */
const MATH='Metal is shiny and cold. Wood comes from trees. Glass is see-through. Fabric is soft. Paper is thin. Plastic is light and bendy. Rock is hard and heavy.';
const MATP={metal:'Metal is shiny and cold.',wood:'Wood comes from trees.',glass:'Glass is see-through.',fabric:'Fabric is soft.',paper:'Paper is thin.',plastic:'Plastic is light and bendy.',rock:'Rock is hard and heavy.'};
reg('lab','mat',{intro:[b('Everything is made of a material: wood, metal, plastic, glass, fabric, paper or rock.',big('🪵 🥄 🪣 🪟 🧦 📄 🪨',46)),
  tap('A spoon is shiny and hard. What is it made of?',big('🥄',90),['metal','fabric','paper'],0,'Is that shiny and hard?')],
 walk:Q=>{const n=m1(/the (.+) made of/,Q.say)||'thing',os=(Q.opts||[]).map(x=>strip(x).trim()).filter(x=>MATP[x]);
  return[b(`Imagine holding the ${n}. Is it hard or soft? Shiny? See-through? Heavy?`,Q.html),b(os.length?os.map(x=>MATP[x]).join(' '):MATH),fin(Q)]},
 why:mcs([['How can you tell something is made of glass?','You can see through it',['It is soft and fluffy','It bends easily'],'Glass is hard and see-through.'],
  ['Where does wood come from?','trees',['rocks','sheep'],'Wood is cut from the trunks and branches of trees.']])});
const PROP={'see-through':'See-through means you can see right through it, like a window.',soft:'Soft means it squashes when you press it.',bendy:'Bendy means it bends without breaking.',shiny:'Shiny means light bounces off it, like a mirror.',waterproof:'Waterproof means water cannot get through it.',hard:'Hard means you cannot squash it.'};
reg('lab','prop',{intro:['Scientists test things! We can test if something is soft, hard, shiny or see-through.',tap('Which one is soft?','',['🪨','🧸','🔑'],1,'Would that squash if you pressed it?')],
 walk:Q=>{const p=m1(/one is ([a-z-]+)/,Q.say);return[b(`What does ${p||'it'} mean?`+(PROP[p]?' '+PROP[p]:'')),b('Now test each one in your head. Press it, bend it, look through it.'),fin(Q)]},
 why:mcs([['What does waterproof mean?','Water cannot get through it',['It is made of water','It floats'],'Waterproof things, like wellies and umbrellas, keep water out.'],
  ['Why is a spoon shiny?','It is made of metal',['It is made of fabric','It is soft'],'Metal is shiny: light bounces off it.']])});
reg('lab','float',{intro:['Some things float on top of the water. Some things sink to the bottom.',b('Heavy for its size, like metal or stone: it sinks. Light, or full of air: it floats.',big('🪨⬇️ &nbsp; 🪶⬆️')),
  tap('Will a feather float or sink?',big('🪶',90),['☁️ float','⚓ sink'],0,'A feather is very light. Try again!')],
 walk:Q=>{const n=m1(/Will the (.+?) float/,Q.say)||'thing';return[b(`Think about the ${n}. Is it heavy for its size, like metal or stone? Or light, or full of air?`),b('Heavy for its size: it sinks. Light or full of air: it floats. Guess, then watch the test!'),rv(strip(Q.why)||'Watch the test to find out!')]},
 why:mcs([['Why does a ball float?','It is full of air',['It is heavy','It is made of metal'],'Things full of air are light for their size, so they float.'],
  ['A key and a leaf go in the water. Which one sinks?','the key',['the leaf','neither'],'A metal key is heavy for its size, so it sinks. A leaf is light, so it floats.']])});
reg('lab','use',{intro:['We choose a material that is right for the job.',b('An umbrella must keep you dry, so it needs a waterproof material.',big('☂️')),
  tap('Which is best for a window?',big('🪟',90),['glass','wood','fabric'],0,'Could you see through that?')],
 walk:Q=>{const t=m1(/making (.+)\?/,Q.say)||'it';return[b(`What does ${t} need to do? Keep you dry? Be strong? Let light through? Be soft?`,Q.html),b('Now check each material. Which one does that job best?'),fin(Q)]},
 why:mcs([['Why is a teapot not made of chocolate?','Chocolate would melt',['Chocolate is too blue','Chocolate is see-through'],'A chocolate teapot would melt when hot water went in.'],
  ['Why are windows made of glass?','You can see through it',['It is soft','It is fluffy'],'Glass is see-through, so light comes in and you can see out.']])});
reg('lab','change',{intro:['Some things change shape when we squash, bend, twist or stretch them.',tap('Which one can you squash?','',['🪨','🧽','🔑'],1,'Could you squash that in your hand?')],
 walk:Q=>{const v=m1(/can you (\w+)/,Q.say)||'squash';return[b(`Pretend to ${v} each one with your hands.`),b('Hard things like rock and metal stay the same. Soft or bendy things change shape.'),fin(Q)]},
 why:mcs([['Why can you not squash a rock?','It is too hard',['It is too soft','It is too small'],'Rock is hard and stiff, so it keeps its shape.']])});

/* =================== GREENHOUSE =================== */
reg('green','nlook',{intro:['Living things are plants or animals.',b('Plants grow in the ground. Animals move about and eat.',big('🌻 &nbsp; 🐞')),tap('Is a snail a plant or an animal?',big('🐌',90),['plant','animal'],1,'Does a snail move about?')],
 walk:Q=>[b('Ask: does it grow in the ground? Then it is a plant.',Q.html),b('Does it move about and eat? Then it is an animal. If it does neither, it is not alive.'),fin(Q)],
 why:mcs([['Why is a tree a plant?','It grows in the ground',['It moves about','It barks'],'Trees grow from seeds in the soil. They are plants.'],['Why is a teddy not an animal?','It is not alive',['It is too soft','It is brown'],'A teddy does not eat, grow or breathe. It is not alive.']])});
reg('green','melt',{intro:['Heat and cold can change things!',b('Warm makes ice melt into water. Cold makes water freeze into ice.',big('🧊 ➡️ 💧')),tap('What happens to a snowman in the sun?',big('☃️☀️'),['it melts','it grows'],0,'The sun is warm. What does warm do to snow?')],
 walk:Q=>{const hot=/warm|sun|hot|boil|cook|burn|fastest/i.test(Q.say);return[b(hot?'Is it getting hotter or colder? Hotter!':'Is it getting hotter or colder? Colder!'),b(hot?'Heat makes things melt, dry up or change.':'Cold makes water freeze and things go hard.'),fin(Q)]},
 why:mcs([['Why does ice melt in your hand?','Your hand is warm',['Your hand is cold','Ice is soft'],'Warmth makes ice melt into water.'],['What makes water turn into ice?','very cold, like a freezer',['sunshine','stirring it'],'Water freezes when it gets very cold.']])});
const ENVH={'snow and ice':'Snow and ice: thick fur keeps out the cold.','a hot desert':'Hot desert: very little water.','a rainforest':'Rainforest: hot, wet and full of trees.','the sea':'The sea: for swimmers.','a farm':'A farm: animals that farmers keep.','the woods':'The woods: trees and hedges.'};
reg('green','where',{intro:['Animals live where their bodies suit the place.',b('A polar bear has thick fur, so it lives on the snow and ice.',big('🐻‍❄️ ❄️')),tap('Where does a fish live?',big('🐟',90),['🌊 the sea','🏜️ a desert'],0,'Can a fish breathe out of water?')],
 walk:Q=>{const n=m1(/does (.+) live/,Q.say)||'it',hs=(Q.hear||[]).filter(x=>ENVH[x]);return[b(`Think about ${n}. Does it need to keep warm, or cool? Does it swim?`,Q.html),b(hs.length?hs.map(x=>ENVH[x]).join(' '):'Thick fur suits ice. Fins suit water. Humps and big feet suit the desert.'),fin(Q)]},
 why:mcs([['Why does a camel live in the desert?','Its body copes with heat and little water',['It loves snow','It needs to swim'],'Camels can go a long time without water, so the desert suits them.']])});
const PRT='Roots: under the ground. Stem: holds the plant up. Leaves: green and flat. Flower: at the top.';
reg('green','parts',{intro:[b('A plant has four main parts.',big('🌸<br>🍃<br>🌿<br>🟫')),b(PRT),tap('Which part is under the ground?','',['roots','flower','leaf'],0,'Which part do you not see? It hides under the soil.')],
 walk:Q=>{const p=m1(/Tap (?:the |a )?(\w+) on/,Q.say);return Q.mount?[b(`Where ${p==='roots'?'are':'is'} the ${p} on a plant?`),b(PRT),rv(`${strip(Q.why)} Tap the ${p}!`)]:[b('Look at the glowing part. Where is it on the plant?',Q.html),b(PRT),fin(Q)]},
 why:mcs([['What do roots do?','Drink water and hold the plant still',['Make seeds','Catch the sunlight'],'Roots take up water and hold the plant in the ground.'],['What do leaves do?','Catch sunlight to make food',['Hold the plant in the soil','Smell nice for bees'],'Leaves use sunlight to make food for the plant.']])});
reg('green','needs',{intro:['Plants need water, light and warmth to grow.',b('No water? The plant droops. No light? It goes pale.',big('💧 ☀️ 🌡️ ➡️ 🌻')),tap('What does a plant need to drink?','',['💧','🥤','🍫'],0,'What do we give plants from a watering can?')],
 walk:Q=>{const q=Q.say||'';const tip=/\beat\b/.test(q)?'We eat lots of plant parts: roots, leaves, seeds and fruit. Which picture came from a plant?'
  :/seed|baby plant|first|grow into/.test(q)?'A plant starts as a seed. A shoot and roots grow out, then a seedling, then a grown plant.'
  :/dark|no water/.test(q)?'No light? The plant goes pale and droopy. No water? It dries up and droops.'
  :/watering/.test(q)?'Only living plants need watering. Which one is a plant?'
  :'Plants need water, light and warmth to grow.';
  return[b('Think like a gardener. What does a plant need, and how does it grow?'),b(tip),fin(Q)]},
 why:mcs([['Why do plants grow well by a sunny window?','They get lots of light',['It is quieter there','Windows have water'],'Plants need light to make their food.'],['What happens to a plant with no water?','It droops and dries up',['It grows faster','It turns blue'],'Plants need water to stay alive.']])});
reg('green','seasons',{intro:['There are four seasons: spring, summer, autumn and winter. Then round again!',b('Spring: flowers and lambs. Summer: hot and sunny. Autumn: falling leaves. Winter: cold and snowy.',big('🌷 ☀️ 🍂 ❄️')),tap('Which season has snowmen?',big('⛄',90),['❄️ winter','☀️ summer'],0,'When is it cold enough for snow?')],
 walk:Q=>{const s=m1(/comes after (\w+)/,Q.say);if(s)return[b('The seasons go round in a circle: spring, summer, autumn, winter.',big('🌷 ➡️ ☀️ ➡️ 🍂 ➡️ ❄️',44)),b(`Find ${s}, then move one step on.`),fin(Q)];
  const cl=D(Q.html).textContent.trim();return[b(`Look at each clue: ${cl}. When do you see these?`,Q.html,{say:'Look at each clue. When do you see these?'}),b('Spring: flowers and lambs. Summer: hot and sunny. Autumn: falling leaves. Winter: cold and snowy.'),fin(Q)]},
 why:mcs([['Which season comes after winter?','spring',['autumn','summer'],'Spring, summer, autumn, winter, and round again. After winter comes spring.'],['Why do we wear scarves in winter?','It is cold',['It is hot','It is sunny'],'Winter is the coldest season, so we wrap up warm.']])});
reg('green','trees',{intro:['Trees change through the year.',b('Some trees drop their leaves in autumn. Evergreen trees stay green all year.',big('🌳 ➡️ 🍂 &nbsp; 🌲')),tap('Which tree stays green in winter?','',['🌲','🍂'],0,'Evergreen means always green.')],
 walk:Q=>{const q=Q.say||'';const tip=/animal/.test(q)?'Think about where each animal lives. Which one could climb a tree?'
  :/fruit|grows on|coconut/.test(q)?'Fruits and nuts grow up high on trees. Carrots and potatoes grow under the ground.'
  :/wood/.test(q)?'Think about logs and planks. What were they cut from?'
  :'Evergreen trees keep their leaves all year. Deciduous trees drop them in autumn and grow new ones in spring.';
  return[b('Picture trees through the year: blossom in spring, green in summer, falling leaves in autumn, bare in winter.'),b(tip),fin(Q)]},
 why:mcs([['What does evergreen mean?','It keeps its leaves all year',['It is always tall','It grows apples'],'Evergreen trees, like pines, stay green all year.'],['Why do leaves fall in autumn?','The tree is getting ready for winter',['The leaves are too heavy','Birds pull them off'],'Deciduous trees drop their leaves before the cold winter.']])});
reg('green','weather',{intro:['Weather is what the sky is doing today.',b('Sunny, rainy, snowy, windy, cloudy, foggy or stormy.',big('☀️ 🌧️ ❄️ 🌬️ ☁️ 🌫️ ⛈️',44)),tap('What do you need on a rainy day?','',['☂️','🧴'],0,'What keeps the rain off?')],
 walk:Q=>{const w=m1(/It is (.+?) today/,Q.say);if(w)return[b(`Think about ${w} weather. What would keep you safe and comfy?`),b('Wet: keep dry. Cold: keep warm. Sunny and hot: keep cool and protect your skin.'),fin(Q)];
  return[b('Look at the picture. Is the sun out? Is something falling? Is the air blowing?',Q.html),b('Drops: rainy. Flakes: snowy. Sun: sunny. Blowing air: windy. Grey clouds: cloudy. Lightning: stormy. Mist: foggy.'),fin(Q)]},
 why:mcs([['Why do you wear sun cream on a sunny day?','To keep your skin safe',['To keep warm','To keep dry'],'Sun cream protects your skin from the strong sun.']])});
reg('green','daylen',{intro:['The days change length through the year.',b('Summer days are long and light. Winter days are short and dark.',big('☀️🕗 &nbsp; 🌙🕓')),tap('In which season is it light at bedtime?','',['summer','winter'],0,'When are the days long?')],
 walk:Q=>[b(/day|dark|light|sun|bedtime/.test(Q.say)?'Think about the sky at bedtime in summer, and in winter.':'Think about what you see outside in each season.'),b('Summer: long, light days. Winter: short, dark days. Spring: new life. Autumn: leaves fall.'),fin(Q)],
 why:mcs([['Why is it often dark after school in winter?','Winter days are short',['The sun is broken','Clouds are bigger'],'In winter the sun goes down early, so days are short.']])});
const HABH={pond:'A pond is fresh water. Look for an animal that swims, paddles or hops in and out.',woodland:'Woodland has trees and hedges. Look for an animal that nests or hides there.',ocean:'The ocean is deep, salty water. Look for an animal that swims all the time.',desert:'A desert is hot and dry. Look for an animal that needs very little water.',icy:'It is freezing there. Look for an animal with thick fat and feathers or fur.',rainforest:'A rainforest is hot, wet and full of tall trees. Look for a climber or a bright bird.'};
reg('green','habitat',{intro:['A habitat is the place an animal lives. It has the food and shelter the animal needs.',tap('Who lives in the pond?',big('🪷',80),['🦆','🐪'],0,'Which one can swim?')],
 walk:Q=>{const h=m1(/lives in the (.+)\?/,Q.say)||'place';const k=Object.keys(HABH).find(x=>h.includes(x));return[b(`Picture the ${h}. Is it wet or dry? Hot or cold?`,Q.html),b(k?HABH[k]:'Which animal\'s body suits it? Fins for water, thick fur for ice, humps for the desert.'),fin(Q)]},
 why:mcs([['What is a habitat?','The place an animal lives',['What an animal eats','A baby animal'],'A habitat gives an animal food, water and shelter.'],['Why do penguins live where it is icy?','Their feathers and fat keep them warm',['They like hot sand','They cannot swim'],'Penguins have thick fat and feathers, so cold suits them.']])});
reg('green','alive',{intro:['Living things grow, eat and breathe.',b('Some things were alive once, like a fallen leaf. Some were never alive, like a brick.',big('🐞 &nbsp; 🍂 &nbsp; 🧱')),tap('Which one is alive?','',['🧱','🐶','🥄'],1,'Which one eats and grows?')],
 walk:Q=>{const k=/never/.test(Q.say)?'never':/once/.test(Q.say)?'dead':'alive';return[b('Living things grow, eat and breathe.'),
  b({alive:'Look for the one that is growing and breathing right now.',dead:'Look for something that came from a living thing, like a leaf, a shell, wood or a bone.',never:'Look for something that was made, or is a rock. It never grew or ate.'}[k]),fin(Q)]},
 why:mcs([['Why was a wooden log once alive?','It came from a tree',['It is brown','It is heavy'],'Wood comes from trees, which are living things.'],['Why was a rock never alive?','It never grew, ate or breathed',['It is grey','It is hard to lift'],'Rocks do not grow, eat or breathe.']])});
reg('green','chain',{intro:['A food chain shows who eats what. The arrow means "is eaten by".',b('Grass is eaten by a rabbit. A rabbit is eaten by a fox.',big('🌿 → 🐇 → 🦊')),tap('What does every food chain start with?','',['🌿 a plant','🦊 a fox'],0,'Who is at the start?')],
 walk:Q=>{const c=[...D(Q.html).querySelectorAll('.lb-chain span')].map(s=>s.classList.contains('q')?'?':s.textContent.trim()),i=c.indexOf('?');const be=c[i-1],af=c[i+1];
  return[b('Start at the plant. Follow each arrow: it means "is eaten by".',Q.html),b(af?`What eats the ${be}, and is eaten by the ${af}?`:`What eats the ${be}?`,'',{say:af?'What eats the one before, and is eaten by the one after?':'What eats the one before?'}),fin(Q)]},
 why:mcs([['In a food chain, what does the arrow mean?','is eaten by',['is friends with','lives next to'],'Each arrow points to the animal that eats it.'],['Why do food chains start with a plant?','Plants make their own food from sunlight',['Plants are the biggest','Plants can run away'],'Plants use sunlight to make food, then animals eat them.']])});
reg('green','grow',{intro:['Plants grow from seeds and bulbs.',b('Seed, then seedling, then a grown plant with flowers.',big('🌰 ➡️ 🌱 ➡️ 🌻')),tap('What comes first?','',['🌱','🌰','🌻'],1,'What do we plant in the soil?')],
 walk:Q=>[b('Think about how a plant starts: from a seed or a bulb, then a seedling, then a grown plant.'),b('Plants need water, light and warmth. Bees carry pollen so new seeds can grow.'),fin(Q)],
 why:mcs([['Why do bees visit flowers?','To drink nectar, and they carry pollen',['To sleep','To paint them'],'Bees drink nectar and carry pollen from flower to flower, so seeds can grow.'],['What grows from an acorn?','an oak tree',['a tulip','a sunflower'],'An acorn is the seed of an oak tree.']])});
reg('green','micro',{intro:['Minibeasts live in tiny homes called microhabitats.',b('Woodlice and slugs hide under logs and stones, where it is damp and dark.',big('🪵 🪨')),tap('Where does a worm live?',big('🪱',80),['in the soil','on a sunny path'],0,'Worms burrow. Where?')],
 walk:Q=>{const n=m1(/find (.+)\?/,Q.say);return[b(n?`Think about ${n}. Where would ${/s$/.test(n)?'they':'it'} find food and stay safe?`:'Think about where minibeasts hide from the hot sun.',Q.html),b('Damp and dark: under logs, stones and leaves. Sunny flowers: for nectar drinkers. Water: for eggs that need a pond.'),fin(Q)]},
 why:mcs([['What is a microhabitat?','A tiny home, like under a log',['A huge forest','A kind of minibeast'],'A microhabitat is a very small place where minibeasts live.']])});

/* =================== ORCHESTRA CASTLE =================== */
const CLAP={'ta':'👏','ti-ti':'👏👏','ta-a':'👏〰️','rest':'🤫'};
const patOf=Q=>(m1(/(?:went|goes) (.+)\./,Q.why)||'').split(/,\s*/).filter(Boolean);
const claps=p=>V.steps(p.map(x=>`${CLAP[x]||'👏'} ${x}`));
const RHI=()=>['Ta is one clap. Ti-ti is two quick claps. Ta-a is one long note. The squiggle is a rest: stay quiet!',b('Ta, ta, ti-ti, ta.',big('👏 👏 👏👏 👏'))];
reg('orc','beat',{intro:['A steady beat is like a ticking clock. Tick, tick, tick: the gaps are all the same.',b('Clap with me: one, two, three, four. Not too fast, not too slow.',big('👏 · 👏 · 👏 · 👏')),
  tap('Which one is a steady beat?','',['👏 · 👏 · 👏 · 👏','👏👏👏 · · 👏'],0,'Steady means the same gap every time.')],
 walk:Q=>[b('Listen to the count first. Feel it in your body, like a ticking clock.'),b('Tap the drum just as each note lights up. Keep the gaps the same.'),rv(strip(Q.why)||'Keep it steady!')],
 why:mcs([['What does a steady beat sound like?','The same gap every time, like a clock',['Fast, then slow, then fast','One big bang'],'A steady beat keeps the same gap between each tap.']])});
reg('orc','echo',{intro:['An echo copies what it hears. Listen, then play it back!',...RHI(),tap('Ti-ti is…','',['two quick claps','one long clap'],0,'Say ti-ti: two little sounds!')],
 walk:Q=>{const p=patOf(Q);return[b('Listen first. Say the words in your head: ta for one clap, ti-ti for two quick claps.'),b('Now say it while you clap it.',claps(p)),rv(`${strip(Q.why)} Copy it on the drum!`)]},
 why:mcs([['What do you do in an echo game?','Copy what you hear',['Stay silent','Play something new'],'An echo plays back exactly what it heard.']])});
reg('orc','read',{intro:['Music can be written down! Each sign tells you what to play.',...RHI(),tap('What does a rest mean?','',['stay quiet','play loudly'],0,'The squiggle means rest.')],
 walk:Q=>{const p=patOf(Q);return[b('Read the notes from left to right, like a book.'),b('Say each one, then play it: ta is one, ti-ti is two quick, ta-a is long, rest is quiet.',claps(p)),rv(`${strip(Q.why)} Play it when each note lights up.`)]},
 why:mcs([['How long is ta-a?','Two beats long',['Half a beat','No beats at all'],'Ta-a is a long note. It lasts for two beats.'],['What do you do on a rest?','Stay quiet for a beat',['Play twice','Shout'],'A rest is a silent beat.']])});
reg('orc','match',{intro:['Let\'s match what we hear to what we see.',...RHI(),tap('Which one is ta, ti-ti?','',['👏 👏👏','👏👏 👏'],0,'Ta first: one clap. Then ti-ti: two quick ones.')],
 walk:Q=>{const p=patOf(Q);return[b('Listen and clap it back. Say ta and ti-ti as you clap.'),b('Read each picture out loud. Which one sounds the same?'),rv(strip(Q.why),claps(p))]},
 why:mcs([['How do you match a rhythm to its notes?','Say each picture out loud and listen',['Count the colours','Pick the longest row'],'Saying ta and ti-ti for each picture shows which one sounds the same.']])});
const FAMS='Strings: you bow or pluck the strings. Woodwind: you blow into it. Brass: shiny metal, you buzz your lips. Percussion: you hit or shake it.';
reg('orc','family',{intro:['The orchestra has four families of instruments.',b(FAMS,big('🎻 🌬️ 🎺 🥁')),tap('You hit a drum. Which family is it?','',['🥁 percussion','🎻 strings'],0,'Hit or shake: that is percussion!')],
 walk:Q=>{const n=m1(/This is the (.+?)\./,Q.say)||'instrument';return[b(`Look at the ${n}. How do you play it?`,Q.html),b(FAMS),fin(Q)]},
 why:mcs([['Why is a trumpet in the brass family?','It is metal and you buzz your lips',['You hit it','It has strings'],'Brass instruments are played by buzzing your lips.'],['How do you play a percussion instrument?','Hit it or shake it',['Blow into it','Bow it'],'Drums, xylophones and bells are all hit or shaken.']])});
reg('orc','highlow',{intro:['High notes are squeaky, like a mouse. Low notes are deep, like a bear.',b('Sing it! Squeak up high. Now growl down low.',big('🐭⬆️ &nbsp; 🐻⬇️')),tap('Is a bear\'s growl high or low?','',['⬆️ high','⬇️ low'],1,'A big bear has a deep voice.')],
 walk:Q=>{const k=Q.key||'';const up=/true$/.test(k),dn=/false$/.test(k);return[b('Listen to the first note. Hum it.'),b('Now the second. Did your voice go up like a mouse, or down like a bear?'),
  rv(up?'It went up, so the second note was higher.':dn?'It went down, so the second note was lower.':'Follow it with your voice: up is higher, down is lower.')]},
 why:mcs([['A mouse squeaks and a bear growls. Which is higher?','the mouse',['the bear','they are the same'],'Small things often make high sounds. The squeak is higher.']])});
const FOF={violin:'strings',cello:'strings','double bass':'strings',harp:'strings',flute:'woodwind',clarinet:'woodwind',oboe:'woodwind',bassoon:'woodwind',trumpet:'brass','French horn':'brass',trombone:'brass',tuba:'brass',timpani:'percussion',xylophone:'percussion',glockenspiel:'percussion','tubular bells':'percussion'};
reg('orc','name',{intro:['Every instrument has its own voice.',b('Strings sing. Woodwind sounds breathy. Brass is bold and buzzy. Percussion pings and bangs.',big('🎻 🌬️ 🎺 🥁')),tap('Which one bangs?','',['🥁','🎻'],0,'Which do you hit?')],
 walk:Q=>{const n=m1(/That was the (.+?)\./,Q.why);const f=FOF[n];return[b('Listen. Is it high or low? Does it buzz, sing, ping or sound breathy?'),b('Think of the families: strings sing, woodwind breathe, brass buzz, percussion ping and bang.'),rv(f?`${strip(Q.why)} It is in the ${f} family.`:strip(Q.why))]},
 why:mcs([['Which family has a bold, buzzy sound?','brass',['strings','woodwind'],'Brass players buzz their lips, so brass sounds bold and buzzy.']])});
reg('orc','updown',{intro:['A tune can climb up like stairs, slide down, or stay on one note.',b('Move your hand with the tune. Up, up, up! Down, down, down!',big('📈 📉 ➡️')),tap('Do, re, mi, fa, so goes…','',['📈 up','📉 down'],0,'Each note is higher than the last.')],
 walk:Q=>{const k=m1(/(up|down|same)$/,Q.key||'');return[b('Follow the tune with your hand. Lift it up when the notes go higher.'),b('Drop it when they go lower. Keep it flat if they stay on one note.'),
  rv(k==='same'?'It stayed on the same note.':k?`It went ${k}.`:'Your hand shows the way: up, down or the same.')]},
 why:mcs([['If every note is higher than the one before, the tune goes…','up',['down','nowhere'],'Higher and higher notes make the tune climb up.']])});
reg('orc','size',{intro:['In each family, the instruments are different sizes.',b('Big instruments play low notes. Small instruments play high notes.',big('🎻 small, high &nbsp; 🎻🎻 big, low',36)),tap('A tuba is huge. Does it play high or low?','',['low','high'],0,'Big instruments play low.')],
 walk:Q=>{const low=/lowest/.test(Q.say);return[b(`We want the ${low?'lowest':'highest'} notes.`),b(low?'Big instruments play low. Find the biggest one.':'Small instruments play high. Find the smallest one.'),fin(Q)]},
 why:mcs([['Why does a double bass play low notes?','It is very big',['It is very small','It is shiny'],'Big instruments have long strings or tubes, which make low notes.']])});

/* =================== DR WILLOW'S CLINIC =================== */
const WHERE={head:'at the very top',eyes:'on the face, for seeing',ears:'on each side of the head',nose:'in the middle of the face',mouth:'under the nose',neck:'between the head and the body',shoulders:'at the top of the arms',tummy:'in the middle of the body',arms:'on each side of the body',elbow:'where the arm bends',hands:'at the end of the arms',knees:'where the legs bend',legs:'under the body',feet:'at the very bottom'};
reg('clinic','body',{intro:['Doctors need to know the parts of the body.',b('Point to them on you! Head, shoulders, knees and toes.',big('🙆 🦵 🦶')),tap('Where are your knees?','',['where your legs bend','on your face'],0,'Bend your leg. Where does it bend?')],
 walk:Q=>{const p=m1(/Tap the (.+?)\./,Q.say);return[b(`Where ${/s$|feet/.test(p)?'are':'is'} your own ${p}? Point to ${/s$|feet/.test(p)?'them':'it'} on you first!`),b(WHERE[p]?`The ${p}: ${WHERE[p]}. Find the same place on your patient.`:'Find the same place on your patient.'),rv(`${strip(Q.why)} Tap the ${p}!`)]},
 why:mcs([['Where is your elbow?','Where your arm bends',['On your foot','On your head'],'The elbow is the joint in the middle of your arm.']])});
reg('clinic','senses',{intro:['We have five senses: see, hear, smell, taste and touch.',b('Eyes see. Ears hear. Nose smells. Tongue tastes. Skin and hands touch.',big('👀 👂 👃 👅 ✋')),tap('What do you hear with?','',['👂','👅'],0,'Which part listens?')],
 walk:Q=>{const v=m1(/helps you (.+)\?/,Q.say)||m1(/use to (\w+)/,Q.say);return[b(`Which body part does the job: ${v||'this'}?`,Q.html),b('Eyes see. Ears hear. Nose smells. Tongue tastes. Skin and hands touch.'),fin(Q)]},
 why:mcs([['Which sense do you use to enjoy music?','hearing',['taste','smell'],'You hear music with your ears.'],['How many senses do we have?','5',['2','10'],'See, hear, smell, taste and touch: five senses.']])});
reg('clinic','health',{intro:['Healthy habits keep our bodies strong.',b('Healthy food, water, sleep, exercise and clean hands.',big('🍎 💧 🛏️ 🏃 🧼')),tap('Which is the healthiest snack?','',['🍎','🍭'],0,'Which one grows on a tree?')],
 walk:Q=>[b(/doctor|temperature|heart/.test(Q.say)?'Think about how your body works, and how doctors check it.':'Ask: does this keep my body clean, strong and well?'),b('Healthy food, water, sleep, exercise and washing keep us well. Sweets are only now and then.'),fin(Q)],
 why:mcs([['Why do we wash our hands before eating?','To wash away germs',['To make them smell','To warm them up'],'Washing gets rid of germs that could make us poorly.'],['Why is water the best drink?','It keeps your body working well',['It is sweet','It has sugar in'],'Water has no sugar and helps every part of your body.']])});
reg('clinic','grow',{intro:['People grow and change.',b('A baby grows into a child, then a grown-up, then an old person.',big('👶 ➡️ 🧒 ➡️ 🧑 ➡️ 🧓')),tap('Who is the youngest?','',['👶','🧓'],0,'Who is the littlest?')],
 walk:Q=>{if(Q.mount)return[b('Who is the youngest? Find the baby first.'),b('Then the next oldest: child, grown-up, old person.',big('👶 ➡️ 🧒 ➡️ 🧑 ➡️ 🧓')),rv(strip(Q.why))];
  const f=m1(/^An? (.+?) grows/,Q.say);return[b('People grow in order: baby, child, grown-up, old person.',big('👶 ➡️ 🧒 ➡️ 🧑 ➡️ 🧓')),b(`Find the ${f||'first one'} and take one step on.`),fin(Q)]},
 why:mcs([['What does a child grow into?','a grown-up',['a baby','a puppy'],'Children grow up into adults.']])});

/* =================== MAP ROOM =================== */
reg('maproom','homes',{intro:['There are lots of kinds of home!',b('A houseboat floats. A caravan has wheels. A tent goes camping. A nest is for a bird.',big('🚤 🚐 ⛺ 🪺')),tap('Which home is for a bird?','',['🪺','🏢'],0,'Birds build this with twigs.')],
 walk:Q=>{const x=m1(/home for an? (\w+)/,Q.say);return[b(x?`Who lives there? A ${x}. What does a ${x} need?`:'Listen for the clue: floats? wheels? camping? lots of floors?'),b('Find the home that fits the clue.'),fin(Q)]},
 why:mcs([['Why does a caravan have wheels?','So it can be pulled to new places',['So it can float','So it can fly'],'A caravan is a home you can tow behind a car.']])});
reg('maproom','celebrate',{intro:['People celebrate special days in different ways.',b('Christmas: a tree. Diwali: lamps. Eid: a crescent moon. Easter: eggs. Bonfire Night: fireworks.',big('🎄 🪔 🌙 🐣 🎆')),tap('Which one goes with a birthday?','',['🎂','🎃'],0,'What has candles to blow out?')],
 walk:Q=>[b('Each celebration has its own special things. Think about what you see then.'),b('Christmas: a tree. Diwali: lamps. Eid: a crescent moon. Easter: eggs. Hanukkah: a menorah. Holi: coloured powder. Harvest: crops.'),fin(Q)],
 why:mcs([['Why is Diwali called the festival of lights?','People light lamps and candles',['It is in summer','It has no lights'],'At Diwali people light diya lamps to celebrate.']])});
reg('maproom','near',{intro:['Different places have different things.',b('The beach has sand and waves. The park has swings. The farm has animals. The town has shops. The woods have trees.',big('🏖️ 🛝 🚜 🏙️ 🌲')),tap('Where would you find a tractor?','',['🚜 the farm','🏖️ the beach'],0,'Tractors work in fields.')],
 walk:Q=>{const t=m1(/find (.+)\?/,Q.say)||'it';return[b(`Think: where have you seen ${t}?`,Q.html),b('Beach: sand and waves. Park: swings and ponds. Farm: animals and tractors. Town: shops and buses. Woods: trees and squirrels.'),fin(Q)]},
 why:mcs([['Why would you find waves at the beach?','The beach is next to the sea',['The beach is in town','Waves live in trees'],'Waves come from the sea, and the beach is by the sea.']])});
const UKH={England:'the biggest part, at the bottom',Scotland:'at the top',Wales:'on the left side of England, sticking out to the west','Northern Ireland':'on the island to the left, across the sea'};
reg('maproom','ukc',{intro:['The United Kingdom has four countries: England, Scotland, Wales and Northern Ireland.',b('Scotland is at the top. England is the biggest. Wales is on the left of England. Northern Ireland is across the sea.'),tap('Which country is at the top?','',['Scotland','Wales'],0,'Look at the very top of the map.')],
 walk:Q=>{const c=m1(/Tap (.+) on/,Q.say);return[b('The UK has four countries. Look at the shapes on the map.'),b(UKH[c]?`${c} is ${UKH[c]}.`:'Find it on the map.'),rv(`${strip(Q.why)} Tap it!`)]},
 why:mcs([['How many countries are in the United Kingdom?','4',['2','7'],'England, Scotland, Wales and Northern Ireland: four countries.']])});
const CAPH={England:'It has Big Ben and the London Eye.',Scotland:'It has a castle on a big rock.',Wales:'Think of the red dragon on the Welsh flag.','Northern Ireland':'Big ships, like the Titanic, were built there.'};
reg('maproom','caps',{intro:['A capital city is a country\'s most important city.',b('London, Edinburgh, Cardiff and Belfast are the four capitals of the UK.',big('🎡 🏰 🐉 🚢')),tap('What is the capital of England?','',['London','Cardiff'],0,'It has Big Ben!')],
 walk:Q=>{const c=m1(/capital city of (.+)\?/,Q.say);return[b(`Find ${c} on the map. It is glowing.`,Q.html),b(CAPH[c]||'Think of its biggest, most important city.'),fin(Q)]},
 why:mcs([['What is a capital city?','The most important city of a country',['Any small village','A city by the sea'],'The capital is where the country is run from.']])});
const DIRH={north:'up',east:'to the right',south:'down',west:'to the left'};
const compWalk=who=>Q=>{const d=m1(/What is (\w+) of/,Q.say);return[b('North is at the top. Go clockwise: north, east, south, west. Never Eat Shredded Wheat!',big('⬆️N ➡️E ⬇️S ⬅️W',40)),
 b(`${cap(d)||'That way'} is ${DIRH[d]||'that way'}. Look ${DIRH[d]||'that way'} from the ${who}.`,Q.html),fin(Q,'So it is')]};
reg('maproom','compass',{intro:['A compass shows four directions.',b('North, east, south, west. Remember: Never Eat Shredded Wheat!',big('⬆️N ➡️E ⬇️S ⬅️W',40)),tap('On a map, north is usually…','',['⬆️ up','⬇️ down'],0,'North is at the top.')],
 walk:compWalk('fox'),why:mcs([['Which helps you remember north, east, south, west?','Never Eat Shredded Wheat',['Red, yellow, blue','One, two, three'],'The first letters, N, E, S, W, go round clockwise.'],['If north is up, where is south?','down',['up','left'],'South is opposite north.']])});
reg('maproom','physw',{intro:['Geographers have special words for the land and sea.',b('Beach, cliff, forest, hill, mountain, river, sea, island, valley and soil.',big('🏖️ 🪨 🌲 ⛰️ 🏞️ 🌊 🏝️',44)),tap('Which is land with water all around it?','',['🏝️ island','🌲 forest'],0,'Water all around!')],
 walk:Q=>{const w=m1(/shows an? (\w+)\?/,Q.say);return w?[b(`Think: what does a ${w} look like?`),b('Look at each picture. Which one matches?'),fin(Q)]:[b('Look at the picture and say what you see.',Q.html),b('Now listen to the meaning again. Which word matches it?'),fin(Q)]},
 why:mcs([['What is the difference between a hill and a mountain?','A mountain is much higher',['A hill is higher','A mountain is wet'],'Mountains are very high. Hills are lower.'],['What is an island?','Land with water all around it',['A big area of trees','A river'],'An island is surrounded by water. Great Britain is an island!']])});
reg('maproom','humw',{intro:['Some words are about places people build.',b('City, town, village, farm, factory, office, shop, harbour and port.',big('🏙️ 🏘️ 🏡 🚜 🏭 🏢 🏪 ⚓',44)),tap('Where are things made?','',['🏭 factory','🏡 village'],0,'Machines make things there.')],
 walk:Q=>{const w=m1(/shows an? (\w+)\?/,Q.say);return w?[b(`Think: what is a ${w} for?`),b('Look at each picture. Which one matches?'),fin(Q)]:[b('Look at the picture and say what you see.',Q.html),b('Now listen to the meaning again. Which word matches it?'),fin(Q)]},
 why:mcs([['Which is biggest?','a city',['a village','a town'],'A village is small, a town is bigger, and a city is biggest.']])});
const SEAH='North Sea: east of Britain. Irish Sea: between Britain and Ireland. English Channel: south, by France. Atlantic Ocean: far out west.';
reg('maproom','seas',{intro:['The UK is surrounded by sea.',b(SEAH),tap('Which sea is between Britain and Ireland?','',['Irish Sea','North Sea'],0,'Its name has a clue!')],
 walk:Q=>[b('Find the pink dot. Is it to the east, the west or the south of Britain?',Q.html),b(SEAH),fin(Q)],
 why:mcs([['Which sea lies between England and France?','the English Channel',['the Irish Sea','the North Sea'],'The English Channel separates England from France.']])});
const CONH={Africa:'the big one in the middle, below Europe',Antarctica:'all along the very bottom, icy and cold',Asia:'the biggest, on the right',Europe:'small, at the top in the middle. The UK is in Europe','North America':'at the top on the left','South America':'below North America, on the left',Oceania:'at the bottom right, with Australia'};
reg('maproom','cont',{intro:['The world has seven continents: huge pieces of land.',b('Africa, Antarctica, Asia, Europe, North America, South America and Oceania.',big('🌍 🌎 🌏')),tap('Which continent do we live in?','',['Europe','Africa'],0,'The UK is in this one.')],
 walk:Q=>{const c=m1(/Tap (.+) on/,Q.say);return[b('Look at the big shapes of land on the world map.'),b(CONH[c]?`${c} is ${CONH[c]}.`:'Find its shape.'),rv(`${strip(Q.why)} Tap it!`)]},
 why:mcs([['How many continents are there?','7',['4','12'],'There are seven continents.'],['Which is the biggest continent?','Asia',['Europe','Oceania'],'Asia is the biggest continent.']])});
const OCH='Pacific: biggest, between the Americas and Asia. Atlantic: between the Americas and Europe. Indian: below Asia. Arctic: the top. Southern: round Antarctica.';
reg('maproom','ocean',{intro:['There are five oceans.',b(OCH),tap('Which ocean is at the very top, near the North Pole?','',['Arctic Ocean','Indian Ocean'],0,'It is icy and cold.')],
 walk:Q=>[b('Find the pink dot. Which land is it next to?',Q.html),b(OCH),fin(Q)],
 why:mcs([['Which ocean is the biggest?','the Pacific Ocean',['the Arctic Ocean','the Indian Ocean'],'The Pacific is the biggest and deepest ocean.']])});
reg('maproom','hotcold',{intro:['The Equator is an imaginary line round the middle of the Earth.',b('Near the Equator it is hot. At the North and South Poles it is freezing.',big('🌴☀️ &nbsp; 🧊🐧')),tap('Where is it coldest?','',['at the poles','near the Equator'],0,'Think of ice and penguins.')],
 walk:Q=>[b('Near the Equator, in the middle of the Earth, the sun is strongest.',Q.html),b('The poles, at the top and the bottom, are the coldest places.'),fin(Q)],
 why:mcs([['Why is it hot near the Equator?','The sun is strongest there',['It is near the sea','There are never any clouds'],'The sun shines most strongly on the middle of the Earth.']])});
reg('maproom','aerial',{intro:['A bird\'s-eye view shows things from above, like a bird flying over.',b('From above, a round table looks like a circle. A house shows its roof.',big('🦅 ⬇️ ⭕')),tap('From above, what shape is a football?','',['⭕ circle','🔺 triangle'],0,'A ball is round from every side.')],
 walk:Q=>[b('Imagine you are a bird, flying high and looking down.',Q.html),b('From above you see the tops of things: roofs, circles, lines and stripes.'),fin(Q)],
 why:mcs([['Why do maps show places from above?','So you can see where everything is',['So they look scary','Because birds draw them'],'A view from above shows where things are next to each other.']])});
reg('maproom','mapdir',{intro:['Maps use north, east, south and west.',b('North is at the top. East is right. South is down. West is left.',big('⬆️N ➡️E ⬇️S ⬅️W',40)),tap('On this map, west is…','',['⬅️ left','➡️ right'],0,'Never Eat Shredded Wheat: west is last, on the left.')],
 walk:compWalk('pond'),why:mcs([['If north is at the top of a map, where is east?','to the right',['to the left','at the bottom'],'Going clockwise: north is up, east is right.']])});
reg('maproom','kenya',{intro:['Let\'s compare two places: Norfolk, in England, and Kenya, in Africa.',b('Kenya is on the Equator: hot all year, with a rainy season and a dry season. Norfolk has four seasons and the North Sea.',big('🇬🇧 &nbsp; 🇰🇪')),tap('Where could you see wild giraffes?','',['🇰🇪 Kenya','🇬🇧 Norfolk'],0,'Giraffes live wild in Africa.')],
 walk:Q=>[b('Kenya: in Africa, on the Equator, hot, with the Indian Ocean, savannah animals and tea farms.',Q.html),b('Norfolk: in England, flat, with four seasons, the North Sea and the Broads. Some things are true of both!'),fin(Q)],
 why:mcs([['Why is Kenya hot all year?','It is on the Equator',['It is near the North Pole','It is in the sea'],'Places on the Equator are hot all year round.']])});

/* =================== TIME TOWER =================== */
reg('time','helpers',{intro:['Lots of people help us every day.',b('A firefighter puts out fires. A doctor helps poorly people. A vet helps poorly animals.',big('🧑‍🚒 🧑‍⚕️ 🐾')),tap('Who brings letters?','',['📮 a postman or postwoman','🧑‍🌾 a farmer'],0,'Letters come through the door…')],
 walk:Q=>[b('Listen to the job. Who does that every day?'),b('Think about what each helper wears or uses.'),fin(Q)],
 why:mcs([['Who should you call if there is a fire?','firefighters',['a baker','a teacher'],'Firefighters put out fires and keep us safe.']])});
reg('time','mylife',{intro:['You have grown and changed since you were a baby!',b('Babies drink milk and crawl. Now you can run, read and ride a scooter.',big('👶🍼 ➡️ 🧒🛴')),tap('Which did you do as a baby?','',['🍼 drink from a bottle','📚 read a book'],0,'Babies cannot read yet.')],
 walk:Q=>{const baby=/when you were a baby/.test(Q.say);return[b(baby?'Think about a tiny baby. What can a baby do?':'Think about what you can do now that a baby cannot.'),b('Babies drink milk, crawl and are carried. As you grow you can run, read, write and ride.'),
  baby?fin(Q):rv(`A baby cannot do that yet, but you can now! So the answer is: ${A(Q)}.`,ansH(Q))]},
 why:mcs([['Why can a baby not ride a scooter?','A baby is too little',['Scooters are for dogs','A baby is too tall'],'Babies have not learned to stand and balance yet.']])});
reg('time','story',{intro:['Long, long ago there were no phones, cars or electric lights.',b('Stories from long ago have castles, kings, knights and candles.',big('🏰 👑 🕯️ &nbsp; 📱 🚗 💡')),tap('Which is from long ago?','',['🕯️','💡'],0,'Before electricity, people used this.')],
 walk:Q=>[b(/long, long ago\?/.test(Q.say)?'Long ago there was no electricity, so no phones, cars or computers.':'Today we have electricity: phones, cars, computers and lights.'),b('Look for the one that belongs to that time.'),fin(Q)],
 why:mcs([['Why were there no phones long ago?','They had not been invented yet',['People did not like talking','Phones were too big to carry'],'Phones were invented much later.']])});
reg('time','oldnew',{intro:['Things change over time.',b('Long ago: candles and letters. Today: light bulbs and emails.',big('🕯️ ➡️ 💡 &nbsp; ✉️ ➡️ 📧')),tap('Which light is from long ago?','',['🕯️','💡'],0,'Before electricity…')],
 walk:Q=>{const old=/long ago/.test(Q.say);return[b('Look at both. Which looks older?'),b('Old things often use fire, horses or paper. New things often use electricity and screens.'),fin(Q,old?'So the old one is':'So the new one is')]},
 why:mcs([['Why do we use light bulbs now, not candles?','Light bulbs are safer and brighter',['Candles were too big','Candles are new'],'Electric light is brighter and safer than a flame.']])});
reg('time','people',{intro:['Some people from the past are famous for brave or clever things.',b('Florence Nightingale and Mary Seacole were nurses. Neil Armstrong walked on the Moon.',big('👩‍⚕️ 👩🏾‍⚕️ 👨‍🚀')),tap('Who walked on the Moon?','',['👨‍🚀 Neil Armstrong','📔 Samuel Pepys'],0,'He was an astronaut.')],
 walk:Q=>[b('Listen to the clue: what did this person do?',Q.html),b('Nurses: Florence Nightingale and Mary Seacole. Moon: Neil Armstrong. Diary: Samuel Pepys. Rescue in a storm: Grace Darling. First aeroplane: the Wright brothers.'),fin(Q)],
 why:mcs([['Why is Florence Nightingale remembered?','She cared for hurt soldiers',['She flew a plane','She walked on the Moon'],'She nursed soldiers and carried a lamp at night.']])});
reg('time','order',{intro:['We can put things in order, from long ago to now.',b('Horse, then steam train, then car, then rocket.',big('🐴 ➡️ 🚂 ➡️ 🚗 ➡️ 🚀')),tap('Which came first?','',['🕯️ candle','💡 light bulb'],0,'Which is older?')],
 walk:Q=>[b('Find the oldest first. Things with no engines and no electricity are oldest.'),b('Then tap the next newest, and the next, until you reach today.'),rv(strip(Q.why))],
 why:mcs([['When putting things in time order, what goes first?','the oldest',['the newest','the biggest'],'Time order starts long ago and moves towards now.']])});
reg('time','events',{intro:['Let\'s remember some famous events.',b('In 1666 the Great Fire of London started in a bakery on Pudding Lane.',big('🍞🔥')),tap('Where did the Great Fire start?','',['🍞 a bakery','🏰 a castle'],0,'On Pudding Lane, where they made bread.')],
 walk:Q=>{const y=m1(/(1666|1969|1903)/,Q.say)||(/Great Fire|Pepys|Pudding/.test(Q.say)?'1666':'');if(/spread/.test(Q.say))return[b('Think back to the story of the Great Fire of London.'),b('Think about what the houses were made of, and how close together they were.'),fin(Q)];
  return[b('Think back to the story.'),b({'1666':'In 1666 London had wooden houses, close together, and no fire engines. Samuel Pepys wrote about it in his diary.','1969':'Going to the Moon needs a rocket.','1903':'The first aeroplane was small and simple.'}[y]||'Think about what people had at that time.'),fin(Q)]},
 why:mcs([['Why did the Great Fire spread so fast?','Houses were wooden and close together',['It was snowing','The houses were brick'],'Wood burns easily, and the houses nearly touched.']])});
reg('time','local',{intro:['Norfolk and Suffolk have exciting history!',b('Boudica fought the Romans. Nelson was born in Norfolk. A king\'s ship was buried at Sutton Hoo.',big('⚔️ ⚓ 👑')),tap('Who fought the Romans?','',['Boudica','Horatio Nelson'],0,'She was queen of the Iceni.')],
 walk:Q=>[b('This is about Norfolk and Suffolk long ago. Listen for the clue words.'),b('Iceni and Romans: Boudica. Admiral and Trafalgar: Nelson. Nurse: Edith Cavell. Ship burial: Sutton Hoo. Stone Age mines: flint.'),fin(Q)],
 why:mcs([['Why did Stone Age people dig for flint?','To make sharp tools',['To make sweets','To build cars'],'Flint can be chipped into sharp tools.']])});

/* =================== ANIMAL HALL =================== */
reg('animals','groups',{intro:['Animals belong to groups.',b('Mammals have fur and feed babies milk. Birds have feathers. Fish have gills. Reptiles have dry scales. Amphibians live in water and on land.',big('🐾 🐦 🐡 🐊 🐸')),tap('Which group has feathers?','',['bird','fish'],0,'Feathers are for…')],
 walk:Q=>[b('Look at its body. Fur? Feathers? Scales? Does it live in water?',Q.html),b('Mammals: fur and milk. Birds: feathers. Fish: gills and fins. Reptiles: dry scales. Amphibians: start in water, then land too.'),fin(Q)],
 why:mcs([['Why is a whale a mammal, not a fish?','It breathes air and feeds its babies milk',['It is big','It lives in the sea'],'Whales breathe air and feed their babies milk, like all mammals.'],['Why is a penguin a bird?','It has feathers and lays eggs',['It swims','It is black and white'],'All birds have feathers, even ones that cannot fly.']])});
reg('animals','diet',{intro:['Animals eat different foods.',b('Meat only: carnivore. Plants only: herbivore. Both: omnivore.',big('🥩 🌿 🍽️')),tap('A cow eats grass. What is it?','',['🌿 herbivore','🥩 carnivore'],0,'Grass is a plant.')],
 walk:Q=>[b('Think: does this animal hunt? Does it munch plants? Or both?',Q.html),b('Meat only: carnivore. Plants only: herbivore. Both: omnivore.'),fin(Q)],
 why:mcs([['What is an omnivore?','An animal that eats meat and plants',['An animal that eats only meat','An animal that never eats'],'Omnivores, like bears and pigs, eat both.']])});
reg('animals','features',{intro:['Animals are covered in different things.',b('Fur, feathers, scales or a shell.',big('🐇 🦉 🐍 🐌')),tap('Which one has feathers?','',['🦉','🐍'],0,'Birds have feathers.')],
 walk:Q=>{const c=m1(/covered in (.+)\?/,Q.say);return[b(`What ${/s$/.test(c||'')?'do':'does'} ${c||'it'} look and feel like?`),b('Imagine stroking each animal. Which one fits?'),fin(Q)]},
 why:mcs([['Which animals have feathers?','birds',['fish','dogs'],'Only birds have feathers.']])});
reg('animals','babies',{intro:['Baby animals have their own names, and they grow up.',b('A kitten grows into a cat. A puppy grows into a dog. A tadpole grows into a frog.',big('🐱 ➡️ 🐈 &nbsp; 🐶 ➡️ 🐕')),tap('A caterpillar grows into a…','',['🦋','🐸'],0,'It makes a cocoon, then flies away!')],
 walk:Q=>{if(Q.mount)return[b('What comes first? An egg!'),b('Then the baby hatches out, and it grows up.'),rv(strip(Q.why))];
  return[b('Animal babies have their own names: kitten, puppy, chick, tadpole, caterpillar.',Q.html),b(/grows up/.test(Q.say)?'Think: what does this baby grow into?':'Think: what is this animal\'s baby called?'),fin(Q)]},
 why:mcs([['What does a tadpole grow into?','a frog',['a fish','a duck'],'Tadpoles grow legs and become frogs.']])});

/* =================== DRAW WITH ME (no question generator: the lesson and walk teach the drawing method) =================== */
const DRW={
 lines:{intro:['Drawing starts with lines! Straight lines, curvy lines and zigzags.',b('Start at the green spot. Follow the dots slowly with your finger.',big('〰️ ➖ ⚡')),tap('Which line is a zigzag?','',['⚡','〰️'],0,'Zig, zag: sharp points!')],
  steps:[['Put your finger on the green spot.',big('🟢')],['Follow the dots slowly, all the way to the end.',big('🟢 · · · · ⭐')]],end:'Lines make pictures: curves make rainbows, zigzags make mountains.',
  why:mcs([['Which line would you use for pointy mountains?','a zigzag',['a circle','a dot'],'Zigzags go up and down in sharp points, like mountain tops.'],['What makes a rainbow shape?','a big curve',['a straight line','a square'],'A rainbow is a curve, like an arch.']])},
 shapes:{intro:['Lots of pictures are made from shapes!',b('A sun is a circle. A house is a square with a triangle roof.',big('⭕ ➡️ ☀️ &nbsp; 🟥🔺 ➡️ 🏠')),tap('Which shape is a roof?','',['🔺','⭕'],0,'A roof is pointy at the top.')],
  steps:[['Look at the picture. What shapes can you see?',big('🏠')],['Draw the biggest shape first, then add the little ones.',big('🟥 ➡️ 🔺 ➡️ 🚪')]],end:'Big shapes first, then small details. That is how artists build a picture.',
  why:mcs([['Which shape is the sun?','a circle',['a triangle','a square'],'The sun is round, so we start with a circle.'],['Why draw the biggest shape first?','The small parts fit around it',['It is quicker to rub out','Small shapes are boring'],'The big shape is the base. Ears, eyes and doors go on it.']])},
 animals:{intro:['Animals are made of shapes too!',b('A kitten: a circle head, two triangle ears and a smile.',big('⭕ 🔺🔺 ➡️ 🐱')),tap('Which shape makes a fish\'s tail?','',['🔺','⭕'],0,'A tail is pointy.')],
  steps:[['Start with a big circle or oval for the head or body.',big('⭕')],['Add triangles for ears and tails, then eyes and a smile.',big('🔺 👀 🙂')]],end:'Circle or oval first, then ears, eyes and a smile. Now it is an animal friend!',
  why:mcs([['What shape is a kitten\'s ear?','a triangle',['a circle','a square'],'Kitten ears are pointy, like triangles.']])},
 detail:{intro:['Symmetry means both sides match, like a mirror.',b('A butterfly: draw a wing on one side, then the same wing on the other side.',big('🦋')),tap('Which one has two matching sides?','',['🦋','🐌'],0,'Fold it in half. Do the sides match?')],
  steps:[['Draw a line down the middle.',big('｜')],['Draw one side. Then draw the same on the other side, like a mirror.',big('◀️｜▶️')]],end:'Both sides match. That is symmetry!',
  why:mcs([['What is symmetry?','When both sides match, like a mirror',['When it is all one colour','When it is very small'],'A symmetrical picture is the same on both sides of the middle line.']])}};
Object.entries(DRW).forEach(([id,d])=>{const walk=()=>[...d.steps.map(x=>b(x[0],x[1])),rv(d.end)];
 T.add(`K:draw:${id}`,{y:id==='lines'||id==='shapes'?1:2,lesson:[...d.intro.map(x=>typeof x==='string'?b(x):x),...walk()],walk,why:d.why,cue:d.steps[0][0]})});

/* =================== ART STUDIO =================== */
const MIXH='Red and yellow make orange. Blue and yellow make green. Red and blue make purple. Add white to make it lighter.';
reg('studio','mix',{intro:['Let\'s mix colours! Two paints make a new colour.',b('Red and yellow make orange!',big('🔴 + 🟡 = 🟠')),tap('Blue and yellow make…','',['🟢 green','🟣 purple'],0,'Think of grass: blue and yellow.')],
 walk:Q=>{if(Q.mount){const t=m1(/Make ([a-z ]+)!/,Q.say);return[b(`Which two colours make ${t||'it'}?`),b(MIXH),rv(`${cap(strip(Q.why))} Tap those two pots.`)]}
  const m=/mix (\w+) and (\w+)/.exec(Q.say);return[b(m?`Put ${m[1]} and ${m[2]} together in your head.`:'Put the two colours together in your head.',Q.html),b(MIXH),fin(Q)]},
 why:mcs([['Why is white added to red to make pink?','White makes colours lighter',['White makes colours darker','White is a primary colour'],'Adding white makes a lighter colour, called a tint.'],['What do red and blue make?','purple',['green','orange'],'Red and blue mix to make purple.']])});
reg('studio','paint',{intro:['Painters choose colours and brushes carefully.',b('Big brush for big spaces, thin brush for tiny details. Wash your brush between colours.',big('🖌️ 🎨 💧')),tap('Which colour is warm, like the sun?','',['orange','blue'],0,'Warm colours are red, orange and yellow.')],
 walk:Q=>[b('Think like a painter. What would you see or do in the studio?'),b('Primary colours: red, yellow, blue. Warm: red, orange, yellow. Cool: blue, green, purple. White makes lighter, black makes darker.'),fin(Q)],
 why:mcs([['Why do we wash the brush before a new colour?','To keep the colours clean',['To make it dry','To make it smell nice'],'Old paint on the brush would muddy the new colour.']])});
reg('studio','sculpt',{intro:['A sculpture is art you can walk all the way round.',b('Painting is flat. Sculpture is 3D: it has height, width and depth.',big('🖼️ &nbsp; 🗿')),tap('Which one is a sculpture?','',['🗿','🖼️'],0,'Which one could you walk round?')],
 walk:Q=>[b('Think: sculptures are 3D, made from clay, stone, wood or metal.'),b('Modelling adds clay. Carving chips material away.'),fin(Q)],
 why:mcs([['What is the difference between modelling and carving?','Modelling adds, carving takes away',['They are the same','Carving adds, modelling takes away'],'Modelling builds up clay. Carving chips stone or wood away.']])});
reg('studio','artists',{intro:['Famous artists each have their own style.',b('Van Gogh painted swirly stars and sunflowers. Monet painted water lilies. Mondrian painted squares and lines.',big('🌻 🌌 🪷 🟥')),tap('Who painted sunflowers?','',['Vincent van Gogh','Beatrix Potter'],0,'He also painted The Starry Night.')],
 walk:Q=>[b('Listen to the clue: what did the artist make?'),b('Think of each artist\'s style: swirls, water lilies, squares, cut-out shapes, matchstick people, or nature art.'),fin(Q)],
 why:mcs([['How did Henri Matisse make The Snail?','He cut shapes from painted paper',['He carved it from stone','He took a photo'],'Matisse "drew with scissors", cutting shapes from painted paper.']])});
reg('studio','makers',{intro:['Makers and designers create useful and beautiful things.',b('A potter makes pots from clay. A designer plans how things look and work.',big('🏺 ✏️ 🪑')),tap('What does a potter use?','',['clay','glass'],0,'Pots are made from…')],
 walk:Q=>[b('Listen to the clue: what does this maker make, or use?'),b('Potters use clay. Designers plan clothes, chairs and patterns. Weavers make cloth.'),fin(Q)],
 why:mcs([['What does a designer do?','Plans how things will look and work',['Only paints pictures','Sells food'],'Designers plan things like clothes, chairs, buildings and patterns.']])});
reg('studio','texture',{intro:['Texture is how something feels when you touch it.',b('Rough, smooth, spiky, soft, bumpy, sticky.',big('🪨 🥚 🌵 🧸 🐊 🍯')),tap('Which one feels spiky?','',['🌵','🥚'],0,'Ouch! Which one is prickly?')],
 walk:Q=>{const t=m1(/feels (\w+)\?/,Q.say);return[b(t?`What does ${t} feel like?`:'Texture is how something feels to touch.'),b('Imagine stroking each one with your finger.'),fin(Q)]},
 why:mcs([['Which word describes a texture?','bumpy',['blue','tall'],'Bumpy tells you how it feels. Blue is a colour. Tall is a size.'],['How do you make a crayon rubbing?','Put paper on a bumpy surface and rub a crayon over it',['Pour water on paper','Cut paper into strips'],'The bumps show through as a pattern on the paper.']])});

/* =================== SING-ALONG STAGE =================== */
reg('songs','rhyme',{intro:['Let\'s finish the rhymes!',b('Say it with me: Twinkle, twinkle, little… star!',big('⭐')),tap('Humpty Dumpty sat on a…','',['🧱 wall','🛏️ bed'],0,'He had a great fall from it!')],
 walk:Q=>[b('Say the rhyme out loud. Sing it if you know it!',Q.html),b('Which word finishes the line? Listen for the rhyme.'),fin(Q)],
 why:mcs([['Why do rhymes help us remember?','The ending sounds match',['They are very long','They have no words'],'Words that sound the same at the end are easy to remember.']])});
reg('songs','tune',{intro:['Every song has its own tune.',b('Hum Twinkle, Twinkle. Now hum Row, Row, Row Your Boat. They sound different!',big('⭐ ⛵')),tap('Which song starts low and jumps up high?','',['⭐ Twinkle, Twinkle','⛵ Row, Row, Row Your Boat'],0,'Twin-kle, twin-kle: it jumps up!')],
 walk:Q=>[b('Hum along. How does the tune start?'),b('Try singing the words of each song to it. Which words fit?'),rv(strip(Q.why))],
 why:mcs([['How can you work out which song a tune is?','Hum it and try the words',['Count to ten','Look at the colours'],'If the words fit the tune, you have found the song.']])});
reg('songs','shape',{intro:['Tunes have shapes! High notes go at the top, low notes at the bottom.',b('Low, middle, high goes up the picture.',big('⚫ ⬆️ ⚫ ⬆️ ⚫')),tap('Three notes go up and up. Which picture?','',['📈','📉'],0,'Each note is higher than the last.')],
 walk:Q=>{const n=(m1(/^sh([\d,]+)/,Q.key||'')||'').split(',').filter(Boolean).map(Number);const w=(x,y)=>y>x?'went up':y<x?'went down':'stayed the same';
  return[b('Listen to each note. Is it higher or lower than the one before?'),b('Higher notes go up the picture. Lower notes go down.'),rv(n.length===3?(n[0]===n[1]&&n[1]===n[2]?'All three notes stayed the same. Find the flat row of dots.':`First it ${w(n[0],n[1])}, then it ${w(n[1],n[2])}. Find the dots that do that.`):strip(Q.why))]},
 why:mcs([['On a tune picture, where do high notes go?','at the top',['at the bottom','off the page'],'Higher notes are drawn higher up.']])});
reg('songs','sing',{intro:['Our voices can sing high or low, loud or quiet.',b('A mouse squeaks high. A giant booms low. A lullaby is soft and quiet.',big('🐭 ⬆️ &nbsp; 🧌 ⬇️ &nbsp; 😴 🤫')),tap('Would you sing a mouse high or low?','',['high','low'],0,'Squeak, squeak!')],
 walk:Q=>{const q=Q.say||'';const tip=/stand|breath/.test(q)?'Singers need lots of air. Stand tall, relax and breathe in deeply.'
  :/cuckoo|siren|slide/.test(q)?'Sing it yourself and feel your voice move. Up is higher, down is lower.'
  :/faster|slower/.test(q)?'Music can speed up or slow down, get louder or get quieter.'
  :/echo/.test(q)?'An echo copies what it hears.'
  :'Small things sound high. Big things sound low. Sleepy songs are quiet. Party songs are happy.';
  return[b('Think about the sound. Is it tiny or huge? Gentle or happy?'),b(tip),fin(Q)]},
 why:mcs([['Why do we sing a lullaby quietly?','To help a baby sleep',['To wake everyone up','Because it is fast'],'Lullabies are soft and gentle for bedtime.']])});
})();
