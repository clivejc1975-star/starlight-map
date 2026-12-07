/* audit 7 Dec 2026: fixes for the units in packet reasoning-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Puzzle Castle (Silver: s-code, s-grid; Gold: g-next, g-odd, g-goes, g-code, g-grid) and the Year 3 Puzzle Chamber (r3seq, r3let, r3code).
   Every unit: a lesson that teaches each kind of question the unit asks, on worked examples that are not her TAP and not bank items,
   a walk-through about THIS question whose first-miss part stops one step short of the answer, a short cue, and why-questions about this unit's idea.
   Content changes that go with these (lands/puzzles.js, lands/acad-rsn3.js) are marked "audit 7 Dec" there. */
(function(){const T=TEACH;
const V=T.v,A=T.A,str=T.strip,C=V.chips;
/* speech: symbols said as words, so a UK voice reads them naturally */
const SP=s=>str(s).replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − /g,' take away ').replace(/ → /g,' goes to ').replace(/ = /g,' equals ').replace(/\s+/g,' ').trim();
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const tap=(text,html,opts,ans,no,say)=>({text,say:SP(say||text),html,tap:{opts,ans,no:no||'Not that one. Look at the steps again.'}});
const D=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d};
const big=(h,fs=56)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const ansH=Q=>Q&&Array.isArray(Q.opts)&&Q.opts[Q.ans]!=null?`<div class="tv-row" style="font-size:64px">${Q.opts[Q.ans]}</div>`:'';
const noWhy=f=>Q=>{if(!Q)return '';if(Q.__why)return 'Think back to the lesson. What did we do first, and why?';try{return f(Q)||'Think back to the lesson. What did we do first?'}catch(e){return 'Think back to the lesson. What did we do first?'}};/* audit 7 Dec: never an empty hint strip */

/* ---------- Puzzle Castle pictures (the same markup and styles as lands/puzzles.js) ---------- */
const COL={red:'#ff5f7e',blue:'#4dabf7',green:'#69db7c',gold:'#ffd43b',purple:'#b197fc'};
function starPath(r){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r*1.05;d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+' '+(Math.sin(a)*rr).toFixed(1)}return d+'Z'}
function shape(k,c,size=1,rot=0){const s=34*size,f=COL[c],st='stroke="#fff7e0" stroke-width="3" stroke-linejoin="round"';
 const p={circle:`<circle r="${s}" fill="${f}" ${st}/>`,square:`<rect x="${-s}" y="${-s}" width="${2*s}" height="${2*s}" rx="6" fill="${f}" ${st}/>`,
  tri:`<path d="M0 ${-s*1.1}L${s*1.05} ${s*.8}L${-s*1.05} ${s*.8}Z" fill="${f}" ${st}/>`,
  star:`<path d="${starPath(s)}" fill="${f}" ${st}/>`,heart:`<path d="M0 ${s*.9}C${-s*1.4} 0 ${-s*.9} ${-s*1.2} 0 ${-s*.4}C${s*.9} ${-s*1.2} ${s*1.4} 0 0 ${s*.9}Z" fill="${f}" ${st}/>`,
  arrow:`<path d="M0 ${-s*1.1}L${s*.8} ${-s*.1}H${s*.3}V${s*1}H${-s*.3}V${-s*.1}H${-s*.8}Z" fill="${f}" ${st}/>`}[k];
 return `<svg width="96" height="96" viewBox="-48 -48 96 96"><g transform="rotate(${rot})">${p}</g></svg>`}
const poly=(n,c,rot=0)=>{const pts=[];for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n+rot;pts.push((Math.cos(a)*36).toFixed(0)+','+(Math.sin(a)*36).toFixed(0))}return `<svg width="84" height="84" viewBox="-48 -48 96 96"><polygon points="${pts.join(' ')}" fill="${COL[c]}" stroke="#fff7e0" stroke-width="3" stroke-linejoin="round"/></svg>`};
const many=(e,n)=>`<span class="pz-many" style="grid-template-columns:repeat(${n<=3?n:n===4?2:n<=6?3:n<=8?4:5},auto);font-size:${n>=3?24:32}px">${Array.from({length:n},()=>`<i>${e}</i>`).join('')}</span>`;
const gridH=(cells,n)=>`<div class="pz-grid" style="grid-template-columns:repeat(${n},104px)">${cells.map(c=>c===null?'<div class="pz-c q">?</div>':`<div class="pz-c">${c}</div>`).join('')}</div>`;
const keyH=pairs=>`<div class="pz-key">${pairs.map(([s,l])=>`<span>${s}<b>${l}</b></span>`).join('')}</div>`;
const secH=a=>`<div class="pz-seq">${a.map(x=>`<span>${x}</span>`).join('')}</div>`;
const seqH=a=>`<div class="pz-seq num">${a.map(x=>x==='?'?'<span class="q">?</span>':`<span>${x}</span>`).join('')}</div>`;
const anH=(cls,parts)=>`<div class="pz-an ${cls}">${parts.map(x=>x==='→'?'<b>→</b>':/^(as|and|so)$/.test(x)?`<i>${x}</i>`:x==='?'?'<span class="q">?</span>':`<span>${x}</span>`).join('')}</div>`;

/* =================== s-code: picture codes (Year 2) =================== */
const codeParse=Q=>{const d=D(Q.html);const key={};d.querySelectorAll('.pz-key span').forEach(s=>{const l=s.querySelector('b');if(l)key[s.firstChild.textContent.trim()]=l.textContent.trim()});
 const sec=[...d.querySelectorAll('.pz-seq span')].map(s=>s.textContent.trim());return{sec,ls:sec.map(x=>key[x]||'?'),kh:(d.querySelector('.pz-key')||{}).outerHTML||''}};
/* letters are spoken as capitals, so the voice says the letter name (a lone "a" can be read as "uh") */
const LSAY=ls=>ls.map(x=>x.toUpperCase()).join(', ');
const K1=[['🟣','b'],['🐚','o'],['🔶','i'],['🌸','e'],['⚡','r'],['🍄','d']];
T.fix('K:puz:s-code',{
 lesson:()=>[
  b('A secret code! In the key, each picture stands for a letter.',keyH(K1)),
  b('To crack a secret word, take one picture at a time. Find it in the key and say its letter.',keyH(K1)+secH(['🟣','🔶','⚡','🍄'])),
  b('🟣 is b, 🔶 is i, ⚡ is r, 🍄 is d. Now read the letters together: b, i, r, d spells bird!',V.steps(['🟣 = b','🔶 = i','⚡ = r','🍄 = d'])+big('🐦',70),
   {say:'The first picture is B, then I, then R, then D. B, I, R, D spells bird!'}),
  tap('Your turn! Use the key to crack this code. Which picture is it?',keyH([['🌸','g'],['🔷','b'],['🍀','o'],['🟩','a'],['💗','t'],['🔺','c']])+secH(['🔷','🍀','🟩','💗']),
   ['🐐','⛵','🧥','🥾'],1,'Not that one. Swap each picture for its letter, one at a time, then read the word.')],
 walk:Q=>{const{sec,ls,kh}=codeParse(Q);const w=ls.join('');
  return[b('Look at the key. Each picture stands for a letter.',kh),
   b(`Start with the first picture, ${sec[0]}. Find it in the key: it stands for ${ls[0]}. Now do the same for each of the other pictures, in order.`,V.steps(sec.map((x,i)=>`${x} = ${i?'?':ls[0]}`)),
    {say:`Start with the first picture. Find it in the key: it stands for ${ls[0].toUpperCase()}. Now do the same for each of the other pictures, in order.`}),
   b('Careful: use every letter, in order. Do not guess the word from the first letter alone.'),
   rv(`${ls.join(', ')} spells ${w}! So the picture is ${A(Q)}.`,V.steps(sec.map((x,i)=>`${x} = ${ls[i]}`))+ansH(Q),{say:`${LSAY(ls)} spells ${w}!`})]},
 cue:noWhy(Q=>{const{sec}=codeParse(Q);return `Start with ${sec[0]}: find it in the key and say its letter. Do each picture in order, then read the word.`}),
 why:T.mcs([['How do you crack a picture code?','Swap each picture for its letter from the key',['Guess any word','Count the pictures'],'The key tells you which letter each picture stands for. Swap them one at a time, in order, then read the word.']]).concat([
  ()=>{const opts=['up','pu','uu'].sort(()=>Math.random()-.5);return{say:'The key says the flower is u and the shell is p. What do the flower and then the shell spell?',html:keyH([['🌸','u'],['🐚','p']])+secH(['🌸','🐚']),opts,ans:opts.indexOf('up'),why:'The flower is u and the shell is p, so in that order they spell up.'}}])});

/* =================== s-grid: pattern grids (Year 2) =================== */
const cg=(em,cn,gap)=>{const c=[];em.forEach(e=>cn.forEach(n=>c.push(many(e,n))));if(gap!=null)c[gap]=null;return c};
const LAT=(sh,col,gap)=>{const rows=[[0,1,2],[1,2,0],[2,0,1]];const c=rows.flat().map(i=>shape(sh[i],col));if(gap!=null)c[gap]=null;return c};
const EMW={'💗':['heart','hearts'],'⭐':['star','stars'],'🌙':['moon','moons'],'🌸':['flower','flowers'],'🍀':['clover','clovers']};
T.fix('K:puz:s-grid',{
 lesson:()=>[
  b('A pattern grid has a rule along each row and a rule down each column. Find both rules, then fill the gap.'),
  b('Along each row, count the pictures: 1, 2, 3. Down each column, the picture changes: every row has its own picture.',gridH(cg(['🐞','🍎','🎈'],[1,2,3],4),3)),
  b('The gap is in the apple row, in the column of 2s. So it needs 2 apples.',gridH(cg(['🐞','🍎','🎈'],[1,2,3]),3)),
  b('Some grids have one of each shape in every row and every column. Look at the row with the gap: which shape is not there yet?',gridH(LAT(['circle','square','star'],'purple',5),3)),
  b('That row has a square and a star, so the circle is missing. Its column has no circle yet either.',gridH(LAT(['circle','square','star'],'purple'),3)),
  tap('Your turn! Look along the rows and down. What goes in the gap?',gridH(cg(['🐟','🍩','🚗'],[3,2,1],6),3),[many('🚗',1),many('🚗',3),many('🍩',3),many('🚗',2)],1,
   'Not that one. Count along a row, then use the picture from the gap\'s row.')],
 walk:Q=>{const p=Q.pz||{};
  if(p.type==='count'){const[one,lots]=EMW[p.em[p.row]]||['picture','pictures'],n=p.cn[p.col];
   return[b('Look along a full row and count the pictures in each box. Every row follows the same counting rule.',Q.html),
    b('Now look at the gap. Which picture belongs in its row? How many pictures are in the other boxes of its column? Careful: use the picture from the gap\'s own row.'),
    rv(`Along every row it goes ${p.cn.join(', ')}, and the gap's row is all ${lots}. The gap is in the column of ${n}s, so it needs ${n} ${n===1?one:lots}: ${A(Q)}.`,ansH(Q),{say:`Along every row it goes ${p.cn.join(', ')}, and the gap's row is all ${lots}. The gap is in the column of ${n}s, so it needs ${n} ${n===1?one:lots}.`})]}
  if(p.type==='latin')return[b('Every row and every column has one of each shape. Look at the row with the gap.',Q.html),
   b(`The shapes in this grid are a ${p.shapes[0]}, a ${p.shapes[1]} and a ${p.shapes[2]}. Which one is not in the gap's row yet? Check its column too.`),
   rv(`This row already has a ${p.have[0]} and a ${p.have[1]}, so the missing shape is the ${p.gone}. Its column has no ${p.gone} yet either.`,ansH(Q))];
  return[b('Look along a row. What is the rule?',Q.html),b('Now look down a column. What is the rule?'),rv(`${str(Q.why||'')} So it is this one.`,ansH(Q))]},
 cue:noWhy(Q=>Q.pz&&Q.pz.type==='latin'?'Find the shape that is not yet in the gap\'s row or column.':'Count along a row to find the number rule, then use the picture from the gap\'s row.'),
 why:T.mcs([['In a pattern grid, where do you look for clues?','Along the rows and down the columns',['Only at the corners','Outside the grid'],'Each row follows a rule and each column follows a rule. Use both to work out the gap.'],
  ['A grid has one circle, one star and one heart in every row. A row has a circle and a heart. What is missing from that row?','the star',['the circle','the heart'],'Every row needs one of each shape. That row already has a circle and a heart, so it needs the star.']])});

/* =================== g-next: number patterns (Gold) =================== */
const numsOf=Q=>[...D(Q.html).querySelectorAll('.pz-seq > span:not(.q)')].map(s=>+s.textContent);
const sg=x=>(x>=0?'+':'−')+Math.abs(x);
const turns=s=>s.length===5&&s[2]===s[0]+1&&s[4]===s[0]+2&&s[0]&&s[1]/s[0]===s[3]/s[2];
T.fix('K:puz:g-next',{
 lesson:()=>[
  b('Number patterns follow a rule. Find the rule from one number to the next, then use it once more.'),
  b('The same jump: 40, 35, 30, 25. Every jump is take away 5, so next is 25 − 5 = 20.',C(['40','−5','35','−5','30','−5','25','−5','<b>20</b>'])),
  b('A growing jump: 10, 11, 13, 16. The jumps are +1, +2, +3, so the next jump is +4: 16 + 4 = 20.',C(['10','+1','11','+2','13','+3','16','+4','<b>20</b>'])),
  b('Double or half: in 5, 10, 20, 40 each number is double the one before, so next is 80. In 40, 20, 10 each number is half the one before, so next is 5.',C(['5','10','20','40','<b>80</b>'])+C(['40','20','10','<b>5</b>'])),
  b('Two patterns taking turns: 1, 3, 2, 6, 3. Look at every other number: 1, 2, 3 count up. After each one comes that number times 3. So next is 3 × 3 = 9.',C(['<b>1</b>','3','<b>2</b>','6','<b>3</b>','9'])),
  tap('Your turn! What number comes next? 7, 8, 10, 13, ?',seqH([7,8,10,13,'?']),['16','17','26','14'],1,'Not that one. Find the jump from each number to the next. Is it the same, or does it grow?')],
 walk:Q=>{const s=numsOf(Q),a=+A(Q),L=s[s.length-1],d=s.slice(1).map((x,i)=>x-s[i]);let pre,calc,val;
  if(turns(s)){const k=s[1]/s[0];val=s[4]*k;calc=`${s[4]} × ${k} = ${val}`;
   pre=[b('This one is tricky. Look at every other number.',C([s[0],s[2],s[4]].map(String))),
    b(`${s[0]}, ${s[2]}, ${s[4]} count up by 1, and after each one comes that number times ${k}: ${s[0]} × ${k} = ${s[1]} and ${s[2]} × ${k} = ${s[3]}. Careful: the next number is not ${s[4]+1}. After ${s[4]} comes ${s[4]} times ${k}.`)]}
  else if(d.every(x=>x===d[0])){const k=d[0];val=L+k;calc=`${L} ${k>0?'+':'−'} ${Math.abs(k)} = ${val}`;
   pre=[b('Look at the jump from each number to the next.',C(d.map(sg))),b(`Every jump is the same: ${k>0?'add':'take away'} ${Math.abs(k)} each time. Now do one more jump from the last number, ${L}.`)]}
  else if(s.every((x,i)=>!i||x===s[i-1]*2)){val=L*2;calc=`${L} + ${L} = ${val}`;
   pre=[b('The jumps keep getting bigger, so it is not the same jump. Is each number double the one before?',C(s.slice(1).map((x,i)=>`${s[i]} + ${s[i]} = ${x}`))),b(`Each number is double the one before. Now double the last number, ${L}.`)]}
  else if(s.every((x,i)=>!i||x*2===s[i-1])){val=L/2;calc=`Half of ${L} is ${val}`;
   pre=[b('The numbers get smaller fast. Is each one half of the one before?',C(s.slice(1).map((x,i)=>`half of ${s[i]} is ${x}`))),b(`Each number is half the one before. Now find half of the last number, ${L}.`)]}
  else if(d.length>=2&&d.every((x,i)=>!i||x===d[i-1]+1)){const j=d[d.length-1]+1;val=L+j;calc=`${L} + ${j} = ${val}`;
   pre=[b('Look at the jump from each number to the next.',C(d.map(sg))),b(`The jumps grow by 1 each time. Careful: the next jump is not ${sg(d[d.length-1])} again. It is one more. Add it to the last number, ${L}.`)]}
  if(!pre||val!==a)return[b('Look at how each number changes to the next one.',C(s.map(String))),b('Find the rule, then use it once more.'),rv(`${str(Q.why||'')} So next is ${a}.`,seqH([...s,a]))];
  return[...pre,rv(`${calc}. So next is ${a}.`,seqH([...s,a]))]},
 cue:noWhy(Q=>turns(numsOf(Q))?'Look at every other number. Two patterns may take turns.':'Find how each number changes to the next. Is the jump the same, does it grow, or does each number double or halve?'),
 why:T.mcs([['How do you find what comes next in a number pattern?','Find the rule from one number to the next, then use it again',['Pick your favourite number','Choose the biggest number'],'The rule might be the same jump, a growing jump, doubling, halving or two patterns taking turns. Find it, then use it once more.'],
  ['In 7, 14, 28, what is the rule?','Each number is double the one before',['Add 7 each time','Add 14 each time'],'7 + 7 = 14 and 14 + 14 = 28. The jumps are 7, then 14, so it is not the same jump: each number is double the one before.'],
  ['In 1, 4, 2, 8, 3, which numbers count up by 1?','1, 2, 3',['4, 8','1, 4, 2'],'Look at every other number: 1, 2, 3 count up by 1. The numbers in between are each one times 4.']])});

/* =================== g-odd: odd one out (Gold) =================== */
const THINK=[[/penguin/,'Think about how each bird moves. Which one cannot do what the others do?'],[/shark/,'Think about how each one breathes. Which ones are mammals that breathe air?'],
 [/snail/,'Think about how each one moves. Which ones have wings?'],[/carrot/,'Think about where each one grows: above the ground, or under it?'],[/mirror/,'Think about light. Which ones make their own light?']];
const oddKind=Q=>{const w=str(Q.why||'');const tt=+((/in the (\d+) times table/.exec(w)||/in the (\d+) times table/.exec(str(Q.say||''))||[])[1]||0);return tt?{k:'num',tt}:/sides/.test(Q.say||'')?{k:'sides'}:{k:'think',hint:(THINK.find(x=>x[0].test(w))||[0,'Which group do three of them belong to?'])[1]}};
T.fix('K:puz:g-odd',{
 lesson:()=>[
  b('Odd one out: three of them share something, and one does not. First find what the three share.'),
  b('Numbers: try counting in threes, fours, fives and tens. Here, count in fives: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60. You say 25, 35 and 55, but you never say 62. So 62 is the odd one out.',C(['25','35','55','62'])),
  b('Shapes: count the sides of each one. Here three shapes have 4 sides and one has 3, so the triangle is the odd one out.',`<div class="tv-row">${poly(4,'blue')}${poly(4,'green',Math.PI/4)}${poly(3,'gold')}${poly(4,'red')}</div>`),
  b('Pictures: say what each one is. A car, a bus and a bike go on roads. A boat goes on water, so the boat is the odd one out.',big('🚗 🚌 🚲 ⛵')),
  tap('Your turn! Which number is the odd one out? Try counting in threes, fours, fives and tens.',C(['16','28','44','70']),['16','28','44','70'],3,'Not that one. Count in fours: which number do you never say?')],
 walk:Q=>{const o=oddKind(Q),a=A(Q);
  if(o.k==='num'){const ins=Q.opts.filter(x=>String(x)!==a),top=Math.max(...Q.opts.map(Number));const cnt=Array.from({length:13},(_,i)=>(i+1)*o.tt).filter(x=>x<=top+o.tt);
   return[b('Three numbers are in the same times table. Try counting in threes, fours, fives and tens.',C(Q.opts.map(String))),
    b(`Count in ${({3:'threes',4:'fours',5:'fives',10:'tens'})[o.tt]||o.tt+'s'}, and listen for each number. Which one do you never say?`,C(cnt.map(String))),
    rv(`${ins[0]}, ${ins[1]} and ${ins[2]} are in the ${o.tt} times table. ${a} is not. So the odd one out is ${a}.`,C(Q.opts.map(x=>`${x} ${String(x)===a?'✗':'✓'}`)))]}
  if(o.k==='sides')return[b('Count the sides of each shape. Touch each side as you count.',`<div class="tv-row">${Q.opts.join('')}</div>`),
   b('Three shapes have the same number of sides. Which one has a different number?'),rv(`${str(Q.why)} So the odd one out is this one.`,ansH(Q))];
  return[b('Name each picture out loud.',big(Q.opts.join(' ')),{say:'Name each picture out loud.'}),b(o.hint),rv(`${str(Q.why)} So the odd one out is ${a}.`,ansH(Q),{say:`${str(Q.why)} So the odd one out is this one.`})]},
 cue:noWhy(Q=>{const o=oddKind(Q);return o.k==='num'?'Three numbers are in the same times table. Count in threes, fours, fives and tens to find it.':o.k==='sides'?'Count the sides of each shape.':o.hint}),
 why:T.mcs([['How do you find the odd one out?','Find what most of them share, then spot the one that does not',['Pick the biggest one','Pick the one on the end'],'Three things share something. The odd one out is the one that does not.'],
  ['Which number is not in the 5 times table?','42',['35','50'],'Count in fives: 35, 40, 45, 50. You say 35 and 50, but not 42. Numbers in the 5 times table end in 0 or 5.']])});

/* =================== g-goes: goes with (Gold) =================== */
const BP={kitten:'cat',puppy:'dog',calf:'cow',chick:'hen',tadpole:'frog',lamb:'sheep',foal:'horse',cub:'bear'};
const goesNum=Q=>/(\d+) goes to (\d+)\. (\d+) goes to (\d+)\. So (\d+) goes to/.exec(Q.say||'');
const goesBaby=Q=>/A (\w+) has a baby called an? (\w+)\. An? (\w+) has/.exec(Q.say||'');
T.fix('K:puz:g-goes',{
 lesson:()=>[
  b('Some things go together. Find the link between the first pair, then use the same link on the last one.'),
  b('Words: a duck goes with a duckling. A duckling is a baby duck, so the link is "baby". So a goat goes with a baby goat, which is called a kid.',anH('word',['duck','→','duckling','as','goat','→','kid'])),
  b('Numbers: 3 goes to 6, and 5 goes to 10. What happened? Try adding, doubling or halving. 3 + 3 = 6 and 5 + 5 = 10, so the rule is: double it. It works for both pairs, so 7 goes to 7 + 7 = 14.',anH('num',['3','→','6','and','5','→','10','so','7','→','14'])),
  tap('Your turn! 4 goes to 14. 9 goes to 19. So 6 goes to what?',anH('num',['4','→','14','and','9','→','19','so','6','→','?']),['12','16','26','15'],1,'Not that one. What happened to 4 to make 14? Check it with 9 and 19.')],
 walk:Q=>{const m=goesNum(Q);
  if(m){const[,a,fa,a2,fa2,x]=m.map(Number),ans=A(Q),r=(/The rule is:? ([^.]+)\./.exec(Q.why||'')||[])[1]||'';
   const how={'double it':`${x} + ${x} = ${ans}`,double:`${x} + ${x} = ${ans}`,'halve it':`half of ${x} is ${ans}`,half:`half of ${x} is ${ans}`,'add ten':`${x} + 10 = ${ans}`,'add five':`${x} + 5 = ${ans}`}[r]||`${x} → ${ans}`;
   return[b(`${a} goes to ${fa}. What happened? Did it add, double or halve?`,V.big(`${a} → ${fa}`)),
    b(`Test your idea on the second pair: ${a2} goes to ${fa2}. The rule must work for both pairs. Careful: adding and doubling can look the same with only one pair.`,V.big(`${a2} → ${fa2}`)),
    rv(`The rule is: ${r}. It works for ${a} → ${fa} and for ${a2} → ${fa2}. So ${how}, and ${x} goes to ${ans}.`,V.big(`${x} → ${ans}`))]}
  const p=goesBaby(Q);
  if(p){const ans=A(Q),ds=(Q.opts||[]).filter(x=>x!==ans&&BP[x]).slice(0,2);
   return[b(`What is the link? A ${p[2]} is a baby ${p[1]}.`),
    b(`So we need the word for a baby ${p[3]}.${ds.length===2?` Rule some out: a ${ds[0]} is a baby ${BP[ds[0]]}, and a ${ds[1]} is a baby ${BP[ds[1]]}.`:''}`),
    rv(`A baby ${p[3]} is a ${ans}. It is the same link: the second word is the baby.`,V.big(ans))]}
  return[b('Look at the first pair. How are they linked?'),b('Use the same link on the last one.'),rv(`${str(Q.why||'')}`,ansH(Q))]},
 cue:noWhy(Q=>{const p=goesBaby(Q);return goesNum(Q)?'Find what happens to the first number to make the second. Check that it works for both pairs.':p?`A ${p[2]} is a baby ${p[1]}. Find the word for a baby ${p[3]}.`:'Find the link in the first pair, then use it on the last one.'}),
 why:T.mcs([['How do you solve "3 goes to 6, 5 goes to 10, so 7 goes to what?"','Find a rule that works for both pairs, then use it on 7',['Add 3, because 3 goes to 6','Pick the biggest number'],'Adding 3 works for 3 and 6, but not for 5 and 10. Doubling works for both pairs, so 7 goes to 14.'],
  ['Sheep goes with lamb. What is the link?','A lamb is a baby sheep',['A lamb is bigger than a sheep','They both live in the sea'],'A lamb is a baby sheep. So for "cow goes with ...", you would look for a baby cow: a calf.']])});

/* =================== g-code: number codes and arrow routes (Gold) =================== */
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const abc=(marks={},upto=26)=>`<div style="display:flex;flex-wrap:wrap;gap:2px;justify-content:center;font:700 19px Fredoka,sans-serif;max-width:800px">${AB.slice(0,upto).split('').map((c,i)=>`<span style="width:30px;text-align:center;border-radius:6px;padding:2px 0;${marks[c]?'background:#ffe48a;color:#23233a':''}">${c}<br><small style="font-size:12px">${i+1}</small></span>`).join('')}</div>`;
const mk=s=>Object.fromEntries(String(s).replace(/\s/g,'').split('').map(c=>[c,1]));
const nOf=l=>l.charCodeAt(0)-64;
const DIRW={'➡️':'right','⬅️':'left','⬇️':'down','⬆️':'up'};
const B3=['🍎','🐸','🌸','🎈','🦊','🍄','🐚','🦋','🍩'];
const board3=(path=[])=>`<div style="display:grid;grid-template-columns:repeat(3,64px);gap:6px">${B3.map((x,i)=>{const at=path.indexOf(i);return `<span style="height:64px;border-radius:12px;display:grid;place-items:center;font-size:36px;background:${i===4?'#ff5fa2':at>=0?'#3d7a5f':'#2a2f86'};position:relative">${x}${at>=0?`<b style="position:absolute;top:-4px;right:3px;font-size:16px;color:#ffe48a">${at+1}</b>`:''}</span>`}).join('')}</div>`;
const LA=s=>SP(s).replace(/(^|[.!?] )A(?= is \d)/g,'$1The letter A').replace(/(, |: )A(?= is \d)/g,'$1the letter A');
const codeWord=Q=>(/What is ([A-Z ]+)\?/.exec(Q.say||'')||[])[1];
T.fix('K:puz:g-code',{
 lesson:()=>[
  b('Two kinds of secret case! In the number code, each letter is its place in the alphabet: A is 1, B is 2, C is 3, and so on.',abc(mk('ABC')),{say:LA('Two kinds of secret case! In the number code, each letter is its place in the alphabet: A is 1, B is 2, C is 3, and so on.')}),
  b('D O G: count along the alphabet. D is 4, O is 15, G is 7. So D O G is 4 15 7. Keep the numbers in the same order as the letters.',C(['D 4','O 15','G 7'])),
  tap('Your turn! What is H E N in the number code?',abc({},14),['14 5 8','8 5 14','9 6 15','8 6 14'],1,'Not that one. Count along the alphabet for H, then E, then N, in that order.'),
  b('In the arrow case, Detective Fox moves one square for each arrow, in order. Do one arrow at a time.',`<div class="tv-row">${board3()}<div style="font-size:44px">➡️ ⬇️</div></div>`,{say:'In the arrow case, Detective Fox moves one square for each arrow, in order. Do one arrow at a time.'}),
  b('The arrows are right, then down. Fox moves one square right to the mushroom, then one square down to the doughnut.',board3([5,8])),
  tap('Your turn! Fox follows these arrows: up, then right. Where does Fox end up?',`<div class="tv-row">${board3()}<div style="font-size:44px">⬆️ ➡️</div></div>`,['🐸','🌸','🍄','🎈'],1,'Not that one. Move one square up first, then one square right.')],
 walk:Q=>{const wd=codeWord(Q);
  if(wd){const ls=wd.replace(/\s/g,'').split(''),a=A(Q),mx=Math.max(...ls.map(nOf));
   return[b('Each letter is its place in the alphabet. A is 1, B is 2, C is 3, and so on.',abc(mk(ls.join('')),Math.max(mx,5)),{say:LA('Each letter is its place in the alphabet. A is 1, B is 2, C is 3, and so on.')}),
    b(`Count along the alphabet for each letter of ${ls.join(' ')}. Start with ${ls[0]}: ${ls[0]} is ${nOf(ls[0])}. Keep the numbers in the same order as the letters.`,C(ls.map((l,i)=>`${l} ${i?'?':nOf(l)}`))),
    rv(`${ls.map(l=>`${l} is ${nOf(l)}`).join(', ')}. So ${ls.join(' ')} is ${a}.`,V.big(a),{say:LA(`${ls.map(l=>`${l} is ${nOf(l)}`).join(', ')}. So ${ls.join(' ')} is ${a}.`)})]}
  const d=D(Q.html);const cells=[...d.querySelectorAll('.pz-board span')];const st=cells.findIndex(c=>c.classList.contains('st'));const mv=[...d.querySelectorAll('.pz-moves span')].map(s=>s.textContent.trim());
  const DV={'➡️':[0,1],'⬅️':[0,-1],'⬇️':[1,0],'⬆️':[-1,0]};let r=Math.floor(st/4),c=st%4;const path=[];mv.forEach(m=>{const v=DV[m]||[0,0];r+=v[0];c+=v[1];path.push(r*4+c)});
  const board=k=>`<div style="display:grid;grid-template-columns:repeat(4,58px);gap:5px">${cells.map((x,i)=>{const at=path.slice(0,k).lastIndexOf(i);return `<span style="height:58px;border-radius:12px;display:grid;place-items:center;font-size:32px;background:${i===st?'#ff5fa2':at>=0?'#3d7a5f':'#2a2f86'};position:relative">${x.textContent}${at>=0?`<b style="position:absolute;top:-4px;right:2px;font-size:16px;color:#ffe48a">${at+1}</b>`:''}</span>`}).join('')}</div>`;
  const a=A(Q),end=cells[path[path.length-1]],ws=mv.map(m=>DIRW[m]||'');
  if(st<0||!mv.length||!end||end.textContent.trim()!==a)return[b('Find Fox on the pink square. Do one arrow at a time.',Q.html),b('Move one square for each arrow, in order.'),rv(`${str(Q.why||'')} So it is this one.`,ansH(Q))];
  return[b('Find Fox on the pink square. Do one arrow at a time.',Q.html),
   b(`The first arrow points ${ws[0]}, so Fox moves one square ${ws[0]}, to square 1. Now do the other arrows the same way. Careful: only one square for each arrow.`,board(1)),
   rv(`The arrows say ${ws.join(', then ')}. Fox lands on ${a}.`,board(path.length),{say:`The arrows say ${ws.join(', then ')}. Fox lands on this one.`})]},
 cue:noWhy(Q=>{const wd=codeWord(Q);return wd?`Count along the alphabet for each letter of ${wd.trim()}, in order.`:'Start at Fox. Move one square for each arrow, in order.'}),
 why:T.mcs([['How do you turn a word into this number code?','Find each letter\'s place in the alphabet',['Count the letters in the word','Guess any number'],'Each letter becomes the number of its place in the alphabet: the letter A is 1, B is 2, C is 3, and so on.'],
  ['Fox is on a square and the arrow points up. Where does Fox go?','One square up',['One square down','Two squares up'],'Each arrow moves Fox one square, the way the arrow points.']])});

/* =================== g-grid: pattern grids that turn, grow and change colour (Gold) =================== */
const TG=(sh,cs,gap)=>{const c=[];for(let r=0;r<3;r++)for(let k=0;k<3;k++)c.push(shape(sh,cs[r],1,((r+k)*90)%360));if(gap!=null)c[gap]=null;return c};
const SG=(sh,cs,gap)=>{const sz=[.55,.8,1.1];const c=[];for(let r=0;r<3;r++)for(let k=0;k<3;k++)c.push(shape(sh[r],cs[(r+k)%3],sz[k]));if(gap!=null)c[gap]=null;return c};
T.fix('K:puz:g-grid',{
 lesson:()=>[
  b('A pattern grid has a rule along each row and a rule down each column. Find both rules, then use them on the gap.'),
  b('Some shapes turn. A quarter turn clockwise is like a clock hand going from 12 to 3.',`<div class="tv-row">${[0,90,180,270].map(r=>shape('arrow','gold',1,r)).join('')}</div>`),
  b('Here the arrow turns a quarter turn clockwise each step along a row. Each row starts one quarter turn further round than the row above.',gridH(TG('arrow',['red','blue','green']),3)),
  b('Other grids change the shape, the size and the colour. Each row has its own shape, the shapes get bigger along each row, and every row and column has each colour once.',gridH(SG(['circle','square','star'],['red','blue','purple'],5),3)),
  b('So this gap needs the shape of its row (a square), the size of its column (big), and the colour its row does not have yet (red). It is a big red square.',gridH(SG(['circle','square','star'],['red','blue','purple']),3)),
  tap('Your turn! What goes in the gap?',gridH(TG('tri',['purple','gold','green'],7),3),[shape('tri','green',1,180),shape('tri','green',1,270),shape('tri','green',1,0),shape('tri','purple',1,270)],1,
   'Not that one. Find the shape just before the gap and turn it one more quarter turn clockwise.')],
 walk:Q=>{const p=Q.pz||{};
  if(p.type==='turn'){const{row:r,col:c}=p;const where=c>0?'the shape just before the gap in its row, and turn it one more quarter turn clockwise':r>0?'the shape just above the gap, and turn it one more quarter turn clockwise':'the shape just after the gap, and turn it back one quarter turn, the other way';
   return[b('Look along a row: the shape turns a quarter turn clockwise each step, like a clock hand going from 12 to 3. Each row starts one quarter turn further round than the row above.',Q.html),
    b(`The gap is in the ${p.colour} row. Find ${where}. Careful: clockwise is the way clock hands go.`),
    rv(`Along each row the shape turns a quarter turn clockwise each step, so the gap is the ${p.colour} ${p.shape} turned like this.`,ansH(Q))]}
  if(p.type==='size')return[b('Take one rule at a time. Shape: every row has its own shape. Size: along each row the shapes get bigger. Colour: every row and every column has each colour once.',Q.html),
   b('So the gap needs the shape of its row, the size of its column, and the colour that its row does not have yet. Careful: check all three.'),
   rv(`The gap's row has ${p.shape}s, its column has ${p.size} shapes, and its row is missing ${p.colour}. So the gap is a ${p.size} ${p.colour} ${p.shape}.`,ansH(Q))];
  return[b('Look along a row. What is the rule?',Q.html),b('Now look down a column. What is the rule?'),rv(`${str(Q.why||'')} So it is this one.`,ansH(Q))]},
 cue:noWhy(Q=>Q.pz&&Q.pz.type==='turn'?'Find how far the shape turns each step, then turn the shape next to the gap.':'Find the rule for the shape, the size and the colour, one at a time.'),
 why:T.mcs([['In a pattern grid, where do you look for clues?','Along the rows and down the columns',['Only at the corners','Outside the grid'],'Each row follows a rule and each column follows a rule. Use both to work out the gap.'],
  ['An arrow points up. It turns a quarter turn clockwise. Where does it point now?','Right',['Left','Down'],'Clockwise is the way clock hands go. A quarter turn takes the hand from 12 to 3, so up turns to right.']])});

/* =================== Puzzle Chamber, Year 3 (a-rsn) =================== */
const P=c=>AB.indexOf(String(c).toUpperCase()),Lt=i=>AB[((i%26)+26)%26];
const sp=w=>String(w).split('').join(' ');
/* r3seq: number patterns */
const seqWalk=it=>{const n=T.nums(str(it.html)).slice(0,4);const d=n.slice(1).map((x,i)=>x-n[i]);let rule,next,show,step;
 if(n[0]&&n.slice(1).every((x,i)=>x===n[i]*2)){rule='double each time';next=n[3]*2;show=n.slice(1).map((x,i)=>`${n[i]} × 2 = ${x}`);step=`Now double the last number, ${n[3]}.`}
 else if(d.every(x=>x===d[0])){const k=d[0];rule=k>0?`add ${k} each time`:`take away ${-k} each time`;next=n[3]+k;show=n.slice(1).map((x,i)=>`${n[i]} ${k>0?'+':'−'} ${Math.abs(k)} = ${x}`);step=`Now ${k>0?'add':'take away'} ${Math.abs(k)} once more, from ${n[3]}.`}
 else{const g=d[1]-d[0];rule=`the jump grows by ${g} each time`;next=n[3]+d[2]+g;show=n.slice(1).map((x,i)=>`${n[i]} + ${d[i]} = ${x}`);step='Careful: the next jump is not the same as the last one. It is one more.'}
 return[b(`${rule.startsWith('double')?'Compare each number with the one before':'Find the jumps'}: ${show.join(', ')}.`,V.steps(show)),b(`The rule is: ${rule}. ${step}`),
  rv(rule.startsWith('double')?`${n[3]} × 2 = ${next}. The next number is ${next}.`:`${n[3]} ${next>=n[3]?'+':'−'} ${Math.abs(next-n[3])} = ${next}. The next number is ${next}.`,C([...n.map(String),String(next)]))]};
T.fix('K:a-rsn:r3seq',{
 lesson:()=>[
  b('To find the next number, look at the jump from each number to the next.',C(['3','+4','7','+4','11','+4','15'])),
  b('The jump can stay the same, going up or going down. It can grow each time. Or each number can be double the one before.',C(['+4 +4 +4','−3 −3 −3','+1 +2 +3','×2 ×2 ×2'])),
  b('Look at 6, 7, 9, 12. The jumps are +1, +2, +3. They grow by 1 each time, so the next jump is +4: 12 + 4 = 16.',C(['6','+1','7','+2','9','+3','12','+4','<b>16</b>'])),
  b('Now 5, 10, 20, 40. The jumps are 5, 10, 20, so they are not the same. Each number is double the one before: 40 × 2 = 80.',C(['5','×2','10','×2','20','×2','40','×2','<b>80</b>'])),
  tap('Your turn! What number comes next? 61, 53, 45, 37, ?',C(['61','53','45','37','?']),['29','31','27','39'],0,'Not that one. Find the jump from each number to the next, then do one more jump.')],
 walk:seqWalk,
 cue:noWhy(()=>'Find the jump from each number to the next. Is it the same, or does it change?'),
 why:T.mcs([['What should you look at first in a number pattern?','The jump between each pair of numbers',['The biggest number','The first digit only'],'The jumps show the rule.'],
  ['In 2, 4, 8, 16 the jumps are 2, 4, 8. What is the rule?','Double each time',['Add 2 each time','Add 4 each time'],'Each number is twice the one before.'],
  ['In 6, 7, 9, 12, 16 the jumps are +1, +2, +3, +4. What is the next jump?','+5',['+4','+1'],'The jumps grow by 1 each time, so after +4 comes +5.']]).concat([T.mistake('K:a-rsn:r3seq')])});
/* letters: a lone A is said as "the letter A", so the voice never reads it as the word "a" */
const LSP=s=>SP(s).replace(/^A(?![A-Za-z'])/,'The letter A').replace(/([^A-Za-z'])A(?![A-Za-z'])/g,'$1the letter A');
const bL=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:LSP(o.say||t)}));
const rvL=(t,h,o={})=>bL(t,h,Object.assign({reveal:true},o));
/* r3let: letter patterns */
const letWalk=it=>{const L=(str(it.html).match(/\b[A-Z]\b/g)||[]).slice(0,4);const d=P(L[1])-P(L[0]);const nx=Lt(P(L[3])+d);
 const cnt=(a,k)=>Array.from({length:k},(_,i)=>Lt(P(a)+i+1)).join(', ');
 return[bL(`Count the jump: from ${L[0]} to ${L[1]} is ${d} step${d>1?'s':''} (${cnt(L[0],d)}). Do not count the letter you start on.`,abc(mk(L.join('')))),
  bL(`Check: ${L[1]} to ${L[2]} is ${d} too, and ${L[2]} to ${L[3]}. Every jump is ${d}, so count on ${d} from ${L[3]}.`),
  rvL(`From ${L[3]} count on ${d}: ${cnt(L[3],d)}. The next letter is ${nx}.`,abc(mk(L.join('')+nx)))]};
T.fix('K:a-rsn:r3let',{
 lesson:()=>[
  bL('Letter patterns jump along the alphabet. Count the jump from one letter to the next.',abc()),
  bL('M, O, Q, S: M to O is 2 steps (N, O). Every jump is 2, so from S count on 2: T, U. The next letter is U.',abc(mk('MOQSU'))),
  bL('Jumps can be 3 too. N, Q, T, W: N to Q is 3 steps (O, P, Q). From W count on 3: X, Y, Z. The next letter is Z.',abc(mk('NQTWZ'))),
  tap('Your turn! Which letter comes next? L, N, P, R, ?',C(['L','N','P','R','?']),['S','T','U','V'],1,'Not that one. Count the steps from L to N, then jump that many from R.')],
 walk:letWalk,
 cue:noWhy(it=>{const L=(str(it.html).match(/\b[A-Z]\b/g)||[]).slice(0,2);return `Count the steps from ${L[0]} to ${L[1]}. Check that every jump is the same, then jump once more.`}),
 why:T.mcs([['How do you find the next letter in P, R, T, V?','Count the jump between letters, then jump again',['Pick a vowel','Go back to A'],'Every jump is 2: P to R, R to T, T to V. From V count on 2: W, X. So the next letter is X.'],
  ['In O, R, U, X the jump is...','3',['2','4'],'O to R is 3 steps: P, Q, R. R to U and U to X are 3 steps too.']])});
/* r3code: shift codes (codes are shown and spoken letter by letter: N Q I) */
const codeM=it=>{const m=str(it.say).match(/If (\w+) is written as ([A-Z](?: [A-Z])*), how is (\w+) written/)||[];return{a:m[1]||'',ea:(m[2]||'').replace(/ /g,''),w:m[3]||''}};
const pairs=(x,y)=>x.split('').map((c,i)=>`${c} → ${y[i]}`);
T.fix('K:a-rsn:r3code',{
 lesson:()=>[
  bL('In a shift code, every letter moves the same number of places along the alphabet.',abc(mk('BD'))),
  bL('If BIG is written as D K I: B → D, I → K, G → I. Every letter moves 2 along. Check every letter, so you are sure of the rule.',C(pairs('BIG','DKI')),
   {say:'If BIG is written as D, K, I: B goes to D, I goes to K, G goes to I. Every letter moves 2 along. Check every letter, so you are sure of the rule.'}),
  bL('Now use the same shift on a new word. MUD moves 2 along: M → O, U → W, D → F. So MUD is written as O W F.',C(pairs('MUD','OWF'))),
  bL('After Z, start again at A. So Y moves 2 along to A, and Z moves 2 along to B.',abc(mk('YZAB'))),
  tap('Your turn! If ANT is written as B O U, how is ZIP written?',V.big('ANT = B O U<br>ZIP = ?'),['A J Q','Y H O','B K R','Z I P'],0,'Not that one. How far does A move to get to B? Move every letter of ZIP the same way.')],
 walk:it=>{const{a,ea,w}=codeM(it);const n=(P(ea[0])-P(a[0])+26)%26;const out=w.split('').map(c=>Lt(P(c)+n)).join('');const wrap=w.split('').some(c=>P(c)+n>25);
  return[bL(`Work out the shift: ${pairs(a,ea).join(', ')}. Each letter moves ${n} along.`,C(pairs(a,ea))),
   bL(`Now move each letter of ${w} ${n} along. Start with ${w[0]}: ${w[0]} → ${out[0]}. Then move the other letters the same way.${wrap?' After Z, start again at A.':''} Careful: move forwards along the alphabet, not backwards.`,abc(mk(w[0]+out[0]))),
   rvL(`${pairs(w,out).join(', ')}. So ${w} is written as ${sp(out)}.`,C(pairs(w,out)))]},
 cue:noWhy(it=>{const{a,ea,w}=codeM(it);return a&&w?`Count how many places ${a[0]} moves to get to ${ea[0]}. Then move every letter of ${w} the same number of places.`:''}),
 why:T.mcs([['In a shift code, why must you check every letter of the first word?','To be sure every letter moves the same amount',['Only the first letter matters','To count the vowels'],'Checking each letter proves the rule before you use it.'],
  ['If every letter moves 1 along, what does Z become?','A',['Y','Z'],'After Z the alphabet starts again at A.']])});
})();
