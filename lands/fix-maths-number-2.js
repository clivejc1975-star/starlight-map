/* audit 7 Dec 2026: fixes for the units in packet maths-number-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Every unit: a lesson with its own worked example (never the question she taps), then her own TAP on a fresh question;
   a walk-through on THIS question that stops one step short before the reveal; a short method cue; why-questions about this unit. */
(function(){const T=TEACH;
const V=T.v,A=T.A,N=T.nums,strip=T.strip,fmt=T.fmt;
/* speech: symbols said as words, so a UK voice reads the maths naturally */
const SP=s=>strip(s).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]️?/gu,'').replace(/ − /g,' take away ').replace(/(^|[^\w])[−-](?=\d)/g,'$1minus ')
 .replace(/ \+ /g,' plus ').replace(/ = /g,' equals ').replace(/ > /g,' is more than ').replace(/ < /g,' is less than ').replace(/ ?°C/g,' degrees').replace(/, …/g,', and so on').replace(/…/g,'').replace(/\s+/g,' ').trim();
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const pl=(n,one,many)=>`${n} ${n===1?one:(many||one+'s')}`;
const mn=v=>v<0?'−'+fmt(-v):fmt(v);                 /* a true minus sign for negative numbers */
const sayN=v=>v<0?'minus '+fmt(-v):fmt(v);
/* the fresh example she taps at the end of a lesson (the engine draws one that is not the question she is on) */
const freshEx=(key,ex)=>{if(ex&&!ex.__why)return ex;const g=T.genFor(key);for(let i=0;i<20;i++){const e=g&&g();if(e&&!e.__why)return e}return null};
/* her own turn on a Fair question: the question's own scene and choices (as shown on screen), no steps */
const tapOn=(ex,ask,o={})=>{if(!ex||!ex.ch)return null;const i=ex.ch.findIndex(c=>String(c.v)===String(ex.ans));if(i<0)return null;
 const opts=ex.ch.map(c=>{const h=String(c.h);return /</.test(h)?h:T.esc(h.replace(/^-(?=\d)/,'−'))});
 const q0=ask.replace(/^Your turn!\s*/,'');const ln=strip(ex.line||'');
 return{text:ask,say:SP(q0&&ln.includes(q0)?'Your turn! '+ln:ask+' '+ln),html:(o.big===false?'':`<div class="tv-big">${String(ex.big||'').replace(/(^|[\s,(])-(?=\d)/g,'$1−')}</div>`)+(o.scene?`<div style="max-width:620px;margin:auto">${ex.scene||''}</div>`:''),
  tap:{opts,ans:i,no:'Not that one. Use the steps from the example.'}}};
/* her own turn on a taking-away ladder question {a,b} */
const tapSub=(q,sayQ,ans,step)=>{const o=opts(ans,step);return{text:`Your turn: ${q}`,say:SP(`Your turn. ${sayQ}`),html:V.big(q),tap:{opts:o.map(String),ans:o.indexOf(ans),no:'Not that one. Use the steps from the example.'}}};
/* a place-value chart with some columns still empty: cells = [[name, digit or '']] */
const pvC=(cells,hi)=>`<div class="tv-pv">${cells.map(([n,d],i)=>`<div style="${hi===i?'border-color:#ffe48a;background:rgba(255,228,138,.2)':''}"><small>${n}</small><b style="font-size:40px">${d===''?'&nbsp;':d}</b></div>`).join('')}</div>`;
const W20=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const TW=['','ten','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const COLS=['ones','tens','hundreds','thousands'];
/* understanding questions: shown with their symbols, spoken in words */
const why=list=>T.mcs(list).map(g=>()=>{const q=g();q.big=q.say;q.say=SP(q.say);return q});
const P='L:f-pv:';
const sceneBox=s=>s?`<div style="max-width:620px;margin:auto">${s}</div>`:'';

/* ---------- counting on or back in steps (shared by the counting units) ---------- */
const seqParse=it=>{const s=N(String(it.big).replace(/<[^>]+>/g,''));const d=s[1]-s[0],last=s[s.length-1];return{s,d,up:d>0,j:Math.abs(d),last,a:last+d}};
const seqWalk=(it,o={})=>{const {s,up,j,last,a}=seqParse(it);const lo=Math.min(...s,a),hi=Math.max(...s,a);const st=o.step||undefined;
 return[b(`Find the jump: ${mn(s[0])} to ${mn(s[1])} is ${fmt(j)} ${up?'more':'less'}. Check: every jump is the same, so it is counting ${up?'on':'back'} in ${fmt(j)}s.`,V.chips(s.map(mn))),
  b(o.mid?o.mid(last,j,up):`Now make one more jump of ${fmt(j)} from ${mn(last)}: ${up?'add':'take away'} ${fmt(j)}.${j>1?` Careful: jump ${fmt(j)}, not 1.`:''}`,V.nl(lo,hi,[],{marks:[last],step:st})),
  rv(`${mn(last)} ${up?'+':'−'} ${fmt(j)} = ${mn(a)}. The next number is ${mn(a)}.`,V.nl(lo,hi,[[last,a]],{marks:[last],step:st}))]};
/* a worked counting list (start s, jump k, n numbers) that does not hold the answer to the question she taps next */
const exAns=ex=>{try{return ex&&ex.big&&/,/.test(String(ex.big))?seqParse(ex).a:null}catch(e){return null}};
const avoidSeq=(ex,k,n,starts)=>{const a=exAns(ex);for(const s0 of starts){const L=Array.from({length:n},(_,i)=>s0+i*k);if(a===null||!L.includes(a))return L}return Array.from({length:n},(_,i)=>starts[starts.length-1]+i*k)};
const seqCue=it=>`Find the jump between the numbers. Then make one more jump ${seqParse(it).up?'on':'back'} from the last number.`;

/* ================= Reception ================= */

/* ---------- Quick look (no counting) ---------- */
{const K=P+'Quick look (no counting)';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const n=ex?+ex.ans:0;const out=[
  b('Small groups can be seen all at once, without counting. Your eyes learn the patterns, like the dots on a dice.'),
  n!==4?b('Look: a pair and another pair. Two and two make 4, so you just see 4.',V.dots(4,{gap:2})):b('Look: a pair and one more. Two and one make 3, so you just see 3.',V.dots(3,{gap:2})),
  b('So look for pairs first, then see if one is left over.')];
  const t=tapOn(ex,'Your turn! Quick look: how many dots?',{big:false,scene:true});if(t)out.push(t);return out},
 walk:it=>{const n=+A(it);return[
  b('Look again, but do not count one by one. Look for a pattern you know.',V.dots(n,{gap:2})),
  b(n===1?'Is there a pair, or is the dot on its own?':'Can you see a pair, two dots together? Is one left over?'),
  rv(n===1?'One dot on its own: it is 1.':n===2?'One pair: it is 2.':n===3?'A pair and one more: 2 and 1 make 3. It is 3.':n===4?'Two pairs: 2 and 2 make 4. It is 4.':'Two pairs and one more: 4 and 1 make 5. It is 5.',V.dots(n,{gap:2}))]},
 cue:'Do not count one by one. Look for pairs, then any dot left over.',
 why:why([['How can you see 4 dots without counting?','I see two pairs: 2 and 2',['I count them very fast','I guess'],'4 dots are two pairs. 2 and 2 make 4, and your eyes can see the pairs at once.'],
  ['A dice shows 5. What pattern do you see?','4 corners and 1 in the middle',['5 in a long line','2 and 2'],'A dice 5 has a dot in each corner and one in the middle: 4 and 1 make 5.'],
  ['Why do we not need to count 2 dots?','Our eyes see a pair straight away',['2 is too big to count','Dots cannot be counted'],'2 is so small that you just see it: one and one, a pair.']])});}

/* ---------- Count to 20 ---------- */
{const K=P+'Count to 20';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const n=ex?+ex.ans:0;const w=n===13?14:13;const out=[
  b('To count, touch each one once and say one number for each touch. The last number you say tells you how many.'),
  b('Touch and count: 1, 2, 3, 4, 5. The last number is 5, so there are 5.',V.emo('🍓',5,{stage:1})),
  b(`If there are lots, the top frame holds 10. Say 10 for the full frame, then keep counting the rest: 11, 12, 13${w===14?', 14':''}. There are ${w}.`,V.emo('🍓',w,{w:420,size:34}))];
  const t=tapOn(ex,'Your turn!',{scene:true});if(t)out.push(t);return out},
 walk:it=>{const n=+A(it);return[
  b('Let\'s count together. Touch each strawberry once, going along the row, so you do not miss one or count one twice.',V.emo('🍓',n,{stage:1,w:560,size:34})),
  b(n>10?'The top frame is full: that is 10. Now count on from 10, one number for each strawberry that is left, until the last one.':'Say one number for each touch, starting at 1, until the last one.'),
  rv(`The last number you say is ${n}. There are ${n}.`)]},
 cue:it=>+A(it)>10?'The full frame is 10. Count on from 10, touching each one once.':'Touch each strawberry once and say one number for each.',
 why:why([['When you count, what does the last number you say tell you?','How many there are altogether',['Which one is the first','Nothing, you just stop'],'Touch each one once. The last number you say is how many there are.'],
  ['Why do we touch each one once?','So we do not miss one or count one twice',['To make it quicker','So they do not roll away'],'If you touch one twice you say an extra number. If you miss one you say too few.'],
  ['A full frame of 10, and 1 more strawberry. How many?','11',['10','20'],'Count on from 10: one more is 11.']])});}

/* ---------- One more, one less ---------- */
{const K=P+'One more, one less';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const n=ex?N(ex.big)[0]:0;const w=[7,12,15].find(x=>Math.abs(x-n)>1);const out=[
  b('One more is the next number when you count. One less is the number just before.'),
  b(`One more than ${w} is ${w+1}: count on one. One less than ${w} is ${w-1}: count back one.`,V.nl(w-3,w+3,[[w,w+1]],{marks:[w]}))];
  const t=tapOn(ex,'Your turn! Which is the answer?');if(t)out.push(t);return out},
 walk:it=>{const n=N(it.big)[0],more=/more/.test(it.big),a=more?n+1:n-1;const lo=Math.max(0,n-5);return[
  b(`Find ${n} on the number line.`,V.nl(lo,n+5,[],{marks:[n]})),
  b(more?`One more: count on one. Say the next number after ${n}. Careful: more means forwards, not back.`:`One less: count back one. Say the number just before ${n}. Careful: less means back, not forwards.`),
  rv(`${more?'One more':'One less'} than ${n} is ${a}.`,V.nl(lo,n+5,[[n,a]],{marks:[n]}))]},
 cue:it=>{const n=N(it.big)[0];return /more/.test(it.big)?`One more: count on one from ${n}.`:`One less: count back one from ${n}.`},
 why:why([['What is one more than 5?','6, the next number when you count',['4, the number before','5, it stays the same'],'One more is the next number: 5, then 6.'],
  ['What is one less than 5?','4, the number before',['6, the number after','5, it stays the same'],'One less is the number just before: 4 comes before 5.'],
  ['One more than 9 is 10. What is one less than 10?','9',['11','8'],'One less goes back one step: from 10 back to 9.']])});}

/* ---------- Which is more? ---------- */
{const K=P+'Which is more?';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const e=ex?N(ex.big):[];const [p,q]=e.includes(6)||e.includes(9)?[4,7]:[6,9];const out=[
  b('To find which number is more, think about counting. The number you say later when you count is more.'),
  b(`${p} and ${q}: on the number line, ${q} is further along. When you count, you say ${q} after ${p}, so ${q} is more.`,V.nl(0,10,[],{marks:[p,q]}))];
  const t=tapOn(ex,'Your turn! Which is more?',{scene:true});if(t)out.push(t);return out},
 walk:it=>{const [x,y]=N(it.big);const m=Math.max(x,y),s=Math.min(x,y);return[
  b(`Put ${x} and ${y} on the number line.`,V.nl(0,20,[],{marks:[x,y]})),
  b('Which one is further along? When you count, that one comes later, so it is more. Careful: the number said first is not always the bigger one.'),
  rv(`${m} is further along than ${s}, so ${m} is more.`)]},
 cue:'Which number comes later when you count? That one is more.',
 why:why([['Which is more, 3 or 8?','8, because it is further along when you count',['3, because it comes first','They are the same'],'Counting goes 1, 2, 3, … 8. Numbers further along are more.'],
  ['Why is 12 more than 9?','12 comes later when you count',['12 has a 1 in it','9 is an odd number'],'Counting goes 9, 10, 11, 12: 12 comes later, so it is more.'],
  ['One full frame of 10, and a frame with 7. Which is more?','The full frame of 10',['The frame with 7','They are the same'],'10 is more than 7: the frame with 7 still has 3 empty spaces.']])});}

/* ================= Year 1 ================= */

/* ---------- Count forwards and back to 100 ---------- */
{const K=P+'Count forwards and back to 100';
const mid=(last,up)=>{const o=last%10;
 if(up&&last===99)return'99 has 9 ones. One more: the ones go back to 0, and 9 tens become 10 tens.';
 if(up&&o===9)return`${last} has 9 ones. 9 ones and 1 more make a full ten. So the ones digit goes back to 0. What happens to the tens digit?`;
 if(!up&&o===0)return`${last} has 0 ones. To take one away, break a ten into 10 ones: the tens digit goes down one. Then take one from those 10 ones.`;
 return`Look at the ones digit of ${last}: it is ${o}. ${up?'Add one to':'Take one from'} the ones. The tens stay the same.`};
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Counting on, each number is one more. Counting back, each number is one less.'),
  (L=>b(`Counting on, after 9 ones comes a new ten: ${L.join(', ')}.`,V.chips(L.map(String))))(avoidSeq(ex,1,4,[78,58,28])),
  (L=>b(`Counting back, after 0 ones the tens go down: ${L.join(', ')}.`,V.chips(L.map(String))))(avoidSeq(ex,-1,4,[42,72,32]))];
  const t=tapOn(ex,'Your turn! What comes next?');if(t)out.push(t);return out},
 walk:it=>{const {s,up,last,a}=seqParse(it);return[
  b(`Are the numbers going up or down? ${s[0]} to ${s[1]} is one ${up?'more':'less'}, so count ${up?'on':'back'} one from ${last}.`,V.chips(s.map(String))),
  b(mid(last,up)),
  rv(`${last} ${up?'+':'−'} 1 = ${a}. The next number is ${a}.`,V.nl(Math.min(...s,a),Math.max(...s,a),[[last,a]],{marks:[last],step:1}))]},
 cue:it=>seqParse(it).up?'Count on one from the last number. After 9 ones comes a new ten.':'Count back one from the last number. After 0 ones, the tens go down.',
 why:why([['What comes after 39?','40, because after 9 ones comes a new ten',['30','310'],'39 has 9 ones. One more makes 10 ones, which is a new ten: 40.'],
  ['Counting back: 52, 51, 50. What comes next?','49',['40','59'],'After 0 ones, the tens go down one and the ones become 9: 50, then 49.'],
  ['When you count back, does each number get bigger or smaller?','Smaller, by one each time',['Bigger, by one each time','It stays the same'],'Counting back takes one away each time.']])});}

/* ---------- Numbers in words to 20 ---------- */
{const K=P+'Numbers in words to 20';
const teen='teen';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Number words have patterns. Zero to ten are short words to learn. Eleven and twelve are special words.'),
  ...(()=>{const e=ex?(/^\d+$/.test(strip(ex.big))?+strip(ex.big):W20.indexOf(strip(ex.big).toLowerCase())):-1;const u=[6,7,9].find(x=>e!==x&&e!==x+10);return[
  b(`Thirteen to nineteen end in ${teen}, which means ten and some more. ${W20[u+10].replace(/^./,c=>c.toUpperCase())} is ${W20[u]} and ${teen}: 10 and ${u}, so ${u+10}.`,V.chips([`${W20[u]} = ${u}`,`${W20[u+10]} = ${u+10}`])),
  b(`Watch out: in some teen words the first part changes. For 3 it is thir, and for 5 it is fif.${e===20?'':' Twenty is two tens.'}`)]})()];
  const t=tapOn(ex,'Your turn! Which is the answer?');if(t)out.push(t);return out},
 walk:it=>{const w=strip(it.big);
  if(/^\d+$/.test(w)){const n=+w,word=W20[n];
   const tip=n===20?'20 is two tens. Tens words end in ty.':n>=13?`${n} is ten and ${n-10}. So the word ends in ${teen}, and its first part is for ${n-10}.${n===13?' Careful: for 3 it starts with thir.':n===15?' Careful: for 5 it starts with fif.':''}`
    :n>=11?`${n} is ten and ${n-10}, but it does not end in ${teen}: it has its own special word.`:n===10?'10 is one ten. It is a short word with no ending.':n===0?'0 means none at all. It is a short word.':`${n} is less than 10, so its word is short, with no ${teen}.`;
   return[b(`Look at the number: ${n}.`,V.big(w)),b(tip+' Read each word slowly.'),rv(`${n} is ${word}.`)]}
  const n=W20.indexOf(w.toLowerCase());
  if(n>=13&&n<=19){const part=w.replace(/teen$/,'');return[b(`Read it slowly: ${w}. It ends in ${teen}, so it is ten and some more.`,V.big(w)),b(`The first part, ${part}, tells you how many more than ten.`),rv(`${w} is ten and ${n-10}: ${n}.`)]}
  if(n===11||n===12)return[b(`Read it slowly: ${w}. It does not end in ${teen}, but it is one of the two special words just after ten.`,V.big(w)),b('After ten comes eleven, and then twelve.'),rv(`${w} is ${n}: ${n-10} more than ten.`)];
  if(n===20)return[b('Read it slowly: twenty. It ends in ty, and ty means tens.',V.big(w)),b('Twen is for two. How many tens is that?'),rv('Twenty is two tens: 20.')];
  return[b(`Read it slowly: ${w}.`,V.big(w)),b(`There is no ${teen} and no ty at the end, so it is a short word: ten or less.`),rv(`${w} is ${n}.`)]},
 cue:it=>{const w=strip(it.big);if(/^\d+$/.test(w)){const n=+w;return n>=13&&n<20?`${n} is ten and ${n-10}: look for the word ending in teen.`:n===11||n===12?'11 and 12 have special words with no teen.':n===20?'20 is two tens. Tens words end in ty.':'Read each word slowly, sound by sound.'}
  return /teen$/.test(w)?'Teen means ten and some more. The first part tells you how many more.':'Read it slowly. Does it end in teen or ty?'},
 why:why([['What does teen at the end of sixteen mean?','Ten and some more',['Take away ten','Two tens'],'Sixteen is six and teen: ten and six, 16.'],
  ['Which number word does NOT end in teen?','twelve',['fourteen','nineteen'],'Eleven and twelve are special words. Thirteen to nineteen end in teen.'],
  ['Thirteen is ten and how many more?','3',['13','30'],'Thir is for three: thirteen is ten and 3, which is 13.']])});}

/* ---------- Most, fewest, equal ---------- */
{const K=P+'Most, fewest, equal';
const nm=(id,n)=>(n===1&&typeof SG!=='undefined'&&SG[id])||(typeof PL!=='undefined'&&PL[id])||id;
const groups=it=>{const ids=[...new Set([...String(it.scene||'').matchAll(/#s-(\w+)"/g)].map(m=>m[1]))];return ids.map(id=>[id,(String(it.scene).match(new RegExp('#s-'+id+'"','g'))||[]).length])};
const kindOf=it=>/equal/i.test(it.big)?'equal':/most/i.test(it.big)?'most':'fewest';
const askOf=it=>(String(it.big).match(/the (\w+)\?/)||[])[1];
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Count each group, touching each animal once. The most is the group with the biggest number. The fewest is the group with the smallest number. Equal means the same number.'),
  b('2 cats, 5 ducks, 4 bunnies: the ducks have the most, because 5 is the biggest number. The cats have the fewest, because 2 is the smallest.',V.chips(['🐱 2','🦆 5','🐰 4'])),
  b('3 bees and 3 frogs: they are equal, because both groups have 3.',V.chips(['🐝 3','🐸 3']))];
  const t=tapOn(ex,'Your turn! Count each group, then choose.',{scene:true});if(t)out.push(t);return out},
 walk:it=>{const k=kindOf(it),g=groups(it),ask=askOf(it);return[
  b('Count each group. Touch each animal once and say one number for each.',sceneBox(it.scene)),
  b(k==='equal'?`Count the ${ask}. Then find the other group with the same number. Careful: equal does not mean the most.`:k==='most'?'The most is the group with the biggest number. Careful: count them, do not just guess from the pictures.':'The fewest is the group with the smallest number. Careful: fewest means the smallest number, not the biggest.'),
  rv(`${g.length?g.map(([id,n])=>`${n} ${nm(id,n)}`).join(', ')+'. ':''}So the ${A(it)} ${k==='equal'?`have the same number as the ${ask}`:`have the ${k}`}.`)]},
 cue:it=>{const k=kindOf(it);if(k==='equal')return `Count the ${askOf(it)}. Then find another group with the same number.`;
  return k==='most'?'Count each group. The most is the biggest number.':'Count each group. The fewest is the smallest number.'},
 why:why([['Why are 3 cats and 3 bunnies equal?','They have the same number',['They are both animals','They are next to each other'],'Equal means the same number: 3 cats and 3 bunnies.'],
  ['4 ducks, 7 bees, 2 frogs. Which has the fewest?','The frogs',['The bees','The ducks'],'Fewest is the smallest number: 2 is less than 4 and 7.'],
  ['What does most mean?','The group with the biggest number',['The group with the smallest number','Two groups with the same number'],'Count each group. The one with the biggest number has the most.']])});}

/* ---------- One more, one less to 100 ---------- */
{const K=P+'One more, one less to 100';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const n=ex?N(ex.big)[0]:0;const out=[
  b('One more or one less changes the ones digit. The tens only change when you cross a ten.'),
  n!==39&&n!==41?b('One more than 39 is 40: 9 ones and 1 more make a new ten, so the ones become 0 and the tens go up.',V.nl(35,45,[[39,40]],{marks:[39]})):b('One more than 59 is 60: 9 ones and 1 more make a new ten, so the ones become 0 and the tens go up.',V.nl(55,65,[[59,60]],{marks:[59]})),
  n!==56&&n!==54?b('One less than 56 is 55: just the ones go down. The tens stay the same.',V.pv(56,2,0)):b('One less than 73 is 72: just the ones go down. The tens stay the same.',V.pv(73,2,0))];
  const t=tapOn(ex,'Your turn! Which is the answer?');if(t)out.push(t);return out},
 walk:it=>{const n=N(it.big)[0],more=/more/.test(it.big),a=more?n+1:n-1,o=n%10;return[
  b(`Look at the ones digit of ${n}: it is ${o}.`,V.pv(n,2,0)),
  b(more?(o===9?'It is 9. One more makes 10 ones, which is a new ten: the ones become 0 and the tens digit goes up one.':'One more: add one to the ones digit. The tens stay the same. Careful: do not change the tens.')
   :(o===0?'It is 0. One less: break a ten into 10 ones, so the tens digit goes down one. Then take one from those 10 ones.':'One less: take one from the ones digit. The tens stay the same. Careful: do not change the tens.')),
  rv(`${more?'One more':'One less'} than ${n} is ${a}.`,V.pv(a,2,0))]},
 cue:it=>/more/.test(it.big)?'Add one to the ones digit. If it is 9, the tens go up.':'Take one from the ones digit. If it is 0, the tens go down.',
 why:why([['One more than 39 is 40. Why does the tens digit change?','The 9 ones and 1 more make a new ten',['Because 39 is odd','It does not change'],'10 ones make a ten, so 3 tens become 4 tens and the ones become 0.'],
  ['One less than 47. Which digit changes?','The ones: it is 46',['The tens: it is 37','Both digits'],'Taking one away changes the ones digit: 7 becomes 6. The tens stay.'],
  ['What is one less than 60?','59',['50','61'],'60 has 0 ones, so take a ten apart: 5 tens and 9 ones is 59.']])});}

/* ---------- Count in 2s, 5s and 10s ---------- */
{const K=P+'Count in 2s, 5s and 10s';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Counting in 2s, 5s or 10s means jumping that many each time. Find the jump, then make one more jump.'),
  (L=>b(`${L.join(', ')}: each jump is 5. Counting in 5s, the numbers end in 5 or 0.`,V.nl(L[0],L[3],[[L[0],L[1]],[L[1],L[2]],[L[2],L[3]]])))(avoidSeq(ex,5,4,[5,40,15])),
  ((L,M)=>b(`${L.join(', ')}: each jump is 2. ${M.join(', ')}: each jump is 10, so only the tens digit changes.`))(avoidSeq(ex,2,4,[2,12,6]),avoidSeq(ex,10,4,[10,50,20]))];
  const t=tapOn(ex,'Your turn! What comes next?');if(t)out.push(t);return out},
 walk:it=>seqWalk(it),
 cue:seqCue,
 why:why([['Why do the numbers in the 5s count end in 5 or 0?','Two 5s make 10, so every other jump lands on a ten',['Because 5 is odd','Because we start at 1'],'5, 10, 15, 20: two jumps of 5 make 10, so the numbers end in 5, then 0, again and again.'],
  ['Counting in 10s from 30, what comes next?','40',['31','300'],'Counting in 10s adds one ten: 3 tens and 1 more ten make 4 tens, 40.'],
  ['In 2, 4, 6, 8, what is each jump?','2',['1','4'],'2 to 4 is a jump of 2, and 4 to 6 is a jump of 2.']])});}

/* ================= Year 2 ================= */

/* ---------- Tens and ones ---------- */
{const K=P+'Tens and ones';
const typ=it=>/blocks make/.test(it.line||'')?'blocks':/How many tens/i.test((it.sub||'')+(it.line||''))?'tens':'sum';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const e=ex?N(strip(ex.big)+' '+ex.ans):[];const w=e.includes(47)||e.includes(40)||e.includes(4)?63:47;const t=Math.floor(w/10),o=w%10;const out=[
  b(`A two-digit number is tens and ones. In ${w}, the ${t} is in the tens place: ${t} tens, ${t*10}. The ${o} is in the ones place: ${o} ones.`,V.pv(w,2)),
  b(`With blocks, each long stick is a ten. Count the sticks in tens: ${Array.from({length:t},(_,i)=>(i+1)*10).join(', ')}. Then count on the single cubes: ${Array.from({length:o},(_,i)=>t*10+i+1).join(', ')}. So ${w}.`)];
  const t2=ex&&tapOn(ex,'Your turn! Which is the answer?',{scene:typ(ex)==='blocks'});if(t2)out.push(t2);return out},
 walk:it=>{const k=typ(it);
  if(k==='blocks'){const a=+A(it),t=Math.floor(a/10),o=a%10;return[
   b('Count the long sticks first, in tens: 10, 20, 30, and so on. Stop when you run out of sticks. Careful: a stick is 10, not 1.',sceneBox(it.scene)),
   b('Then count on the single cubes, one at a time, from where you stopped. If there are no single cubes, there are 0 ones.'),
   rv(`${pl(t,'ten')} and ${pl(o,'one')} make ${a}.`,V.pv(a,2))]}
  if(k==='tens'){const x=N(it.big)[0],t=Math.floor(x/10),o=x%10;return[
   b('In a two-digit number, the left digit is the tens and the right digit is the ones.',V.big(String(x))),
   b(`Which digit of ${x} is on the left? Careful: the right digit is the ones, not the tens.`),
   rv(`${x} is ${pl(t,'ten')} and ${pl(o,'one')}. So ${x} has ${pl(t,'ten')}.`,V.pv(x,2,1))]}
  const [tt,o]=N(it.big);const t=tt/10;return[
   b(o?`${pl(t,'ten')} ${t===1?'makes':'make'} ${tt}.`:`There ${t===1?'is':'are'} ${pl(t,'ten')}. Each ten is 10.`,pvC([['tens',t],['ones','']],0)),
   b(o?`Now the ${pl(o,'one')}: write the tens digit, then the ones digit. Careful: do not write ${tt} and then ${o}.`:'There are no ones, so the ones digit is 0. Write the tens digit, then the 0.'),
   rv(`${tt} and ${o} make ${tt+o}.`,V.pv(tt+o,2))]},
 cue:it=>{const k=typ(it);return k==='blocks'?'Count the sticks in tens, then count on the single cubes.':k==='tens'?'The tens digit is the one on the left.':'Write the tens digit, then the ones digit.'},
 why:why([['In 47, what is the 4 worth?','40, because it is in the tens place',['4, because it is a 4','47'],'The 4 is in the tens place, so it means 4 tens: 40.'],
  ['What number is 6 tens and 0 ones?','60',['6','600'],'6 tens is 60, and 0 ones adds nothing: 60.'],
  ['A stick of 10 cubes and 3 single cubes. What number?','13',['4','31'],'The stick is one ten, 10, and 3 ones more make 13. 4 would be counting the stick as 1.']])});}

/* ---------- More than, less than (< > =) ---------- */
{const K=P+'More than, less than (< > =)';
const W={'<':'less than','>':'more than','=':'equal to'};
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('To compare two numbers, look at the tens first. More tens means a bigger number. If the tens are the same, look at the ones.'),
  b('&gt; means is more than. &lt; means is less than. The open side of the sign always faces the bigger number. = means equal to: both are the same.',V.big('52 &gt; 48 &nbsp; 48 &lt; 52'),{say:'The sign that opens to the left means is more than. The sign that opens to the right means is less than. The open side always faces the bigger number. Equals means both are the same.'}),
  ...(()=>{const e=ex?N(ex.big):[];const hit=(p,q)=>e.includes(p)&&e.includes(q);const [x,y]=hit(52,48)?[61,58]:[52,48];const [u,v]=hit(36,39)?[24,27]:[36,39];return[
  b(`${x} and ${y}: ${Math.floor(x/10)} tens beats ${Math.floor(y/10)} tens, so ${x} is more than ${y}. We write ${x} &gt; ${y}.`,V.pv(x,2,1)+V.pv(y,2,1),{say:`${x} and ${y}: ${Math.floor(x/10)} tens beats ${Math.floor(y/10)} tens, so ${x} is more than ${y}.`}),
  b(`${u} and ${v}: the tens are the same, so look at the ones. ${u%10} is less than ${v%10}, so ${u} is less than ${v}: ${u} &lt; ${v}.`,V.big(`${u} &lt; ${v}`),{say:`${u} and ${v}: the tens are the same, so look at the ones. ${u%10} is less than ${v%10}, so ${u} is less than ${v}.`})]})()];
  const t=tapOn(ex,'Your turn! Which sign goes in the middle?');if(t)out.push(t);return out},
 walk:it=>{const [x,y]=N(it.big);const tx=Math.floor(x/10),ty=Math.floor(y/10);const s=it.ans;const sym={'<':'&lt;','>':'&gt;','=':'='}[s];return[
  b(`Tens first: ${x} has ${pl(tx,'ten')} and ${y} has ${pl(ty,'ten')}.`,V.pv(x,2,1)+V.pv(y,2,1)),
  b(tx!==ty?`${tx>ty?x:y} has more tens, so it is the bigger number. Now choose the sign whose open side faces the bigger number. Careful: the point goes next to the smaller number.`
   :`The tens are the same, so look at the ones: ${x%10} and ${y%10}. If the ones are the same too, the numbers are equal. If not, the open side faces the bigger number.`),
  rv(`${x} is ${W[s]} ${y}, so ${x} ${sym} ${y}.`,'',{say:`${x} is ${W[s]} ${y}.`})]},
 cue:'Compare the tens first, then the ones. The open side of the sign faces the bigger number.',
 why:why([['In 52 > 48, which way does the sign open?','Its open side faces the bigger number, 52',['Its point faces the bigger number','It does not matter'],'52 > 48 says 52 is more than 48: the wide open side is next to the bigger number.'],
  ['Which is bigger, 52 or 48?','52, because 5 tens is more than 4 tens',['48, because 8 is bigger than 2','They are the same'],'Compare the tens first. 5 tens beats 4 tens, whatever the ones are.'],
  ['What does 37 = 37 mean?','Both numbers are the same',['The first 37 is bigger','Add the two numbers'],'= means equal to: the two numbers are the same.']])});}

/* ---------- Number line ---------- */
{const K=P+'Number line';
const fives=it=>/y1="54"/.test(String(it.scene||''));
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const w=ex&&+ex.ans===30?70:30;const out=[
  b('On a number line, first find what each step between two marks is worth. Then count along in steps from zero.'),
  b(`This line goes from 0 to 100 in 10 equal steps, so each step is worth 10. The arrow is ${w/10} steps from 0: count ${Array.from({length:w/10},(_,i)=>(i+1)*10).join(', ')}. It points to ${w}.`,V.nl(0,100,[],{marks:[w]})),
  b(`If there are small marks halfway between the big marks, each small step is worth 5. ${ex&&+ex.ans===45?'Halfway between 60 and 70 is 65.':'Halfway between 40 and 50 is 45.'}`)];
  const t=tapOn(ex,'Your turn! What number is the arrow pointing to?',{big:false,scene:true});if(t)out.push(t);return out},
 walk:it=>{const v=+A(it),f=fives(it),t=Math.floor(v/10)*10;return[
  b(`The line goes from 0 to 100 in 10 equal big steps. 10 equal steps make 100: how much is each big step worth?${f?' The small marks are halfway between the big marks, so a small step is half of a big step.':''}`,sceneBox(it.scene)),
  b(f?'Count along the big steps from 0, and stop at the last big mark before the arrow. If the arrow is on a small mark, add one small step. Careful: count the jumps, not the mark at 0.':'Count along the steps from 0, one jump at a time, until you reach the arrow. Careful: count the jumps, not the mark at 0.'),
  rv(`Each big step is 10${f?' and each small step is 5':''}. ${t?Array.from({length:t/10},(_,i)=>(i+1)*10).join(', '):'0'}${v%10?`, then a small step of 5: ${t} + 5 = ${v}`:''}. The arrow points to ${v}.`)]},
 cue:it=>fives(it)?'Each big step is 10 and each small step is 5. Count along from 0.':'Each step is 10. Count along in tens from 0 to the arrow.',
 why:why([['A line goes from 0 to 100 in 10 equal steps. What is each step worth?','10',['1','100'],'100 split into 10 equal steps is 10 each.'],
  ['The arrow is halfway between 40 and 50. What number is it?','45',['44','50'],'Halfway between 40 and 50 is 5 more than 40: 45.'],
  ['Why do we count the jumps, not the marks?','The mark at 0 is the start, not a jump',['The marks are too small','Jumps are bigger than marks'],'Start at 0. Each jump adds one step. Counting the mark at 0 too makes you one step too far.']])});}

/* ---------- Estimate on a number line ---------- */
{const K=P+'Estimate on a number line';
const near=v=>{const m=Math.round(v/25)*25,d=v-m;return d===0?`right on ${m}`:Math.abs(d)<=5?`just ${d>0?'after':'before'} ${m}`:`a bit ${d>0?'after':'before'} ${m}`};
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const v=ex?+ex.ans:0;const w=v===80?20:80;const out=[
  b('To estimate, find halfway first. On a line from 0 to 100, halfway is 50. Halfway between 0 and 50 is 25, and halfway between 50 and 100 is 75.',V.nl(0,100,[],{marks:[25,50,75]})),
  b(w===80?'This arrow is after halfway, just after 75. A bit more than 75, so it is about 80.':'This arrow is before halfway, just before 25. A bit less than 25, so it is about 20.',V.nl(0,100,[],{marks:[w===80?75:25,w]}))];
  const t=tapOn(ex,'Your turn! About what number is the arrow pointing to?',{big:false,scene:true});if(t)out.push(t);return out},
 walk:it=>{const v=+it.ans;return[
  b('Find halfway: 50. Is the arrow before halfway, or after it?',sceneBox(it.scene)),
  b('Now use the quarters: 25 is halfway to 50, and 75 is halfway from 50 to 100. Which of 0, 25, 50, 75 or 100 is the arrow closest to? Is it a bit before or a bit after?'),
  rv(`The arrow is ${v<50?'before':v>50?'after':'right on'} halfway, ${near(v)}. So it is about ${v}.`,V.nl(0,100,[],{marks:[v]}))]},
 cue:'Find halfway (50) first. Is the arrow before or after it? Then use 25 and 75.',
 why:why([['On a line from 0 to 100, where is 50?','Exactly halfway',['Near the start','Near the end'],'50 is half of 100, so it is in the middle.'],
  ['An arrow is a little before halfway on a 0 to 100 line. About what number is it?','About 45',['About 20','About 90'],'A little before 50 is just under 50: about 45.'],
  ['Why do we find halfway first?','It tells us if the number is less or more than 50',['It is always the answer','The arrow is always there'],'Halfway splits the line: before it, the number is less than 50; after it, more than 50.']])});}

/* ---------- Odd or even ---------- */
{const K=P+'Odd or even';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const n=ex?N(ex.big)[0]:0;const s=n===7?9:7,bg=n===58?34:58;const out=[
  b('Even numbers make pairs with none left over. Odd numbers have one left over.'),
  b(`${s}: pair them up. ${s===7?'Three':'Four'} pairs and one on its own, so ${s} is odd.`,V.dots(s,{gap:2})),
  b(`For bigger numbers, just look at the ones digit. 0, 2, 4, 6 or 8 means even. 1, 3, 5, 7 or 9 means odd. ${bg} ends in ${bg%10}, so ${bg} is even.`)];
  const t=tapOn(ex,'Your turn! Odd or even?');if(t)out.push(t);return out},
 walk:it=>{const n=N(it.big)[0],ev=n%2===0,w=ev?'even':'odd';
  if(n<=20)return[b(`Pair them up: ${n}.`,V.dots(n,{gap:2})),b('Do they all make pairs, or is one left on its own?'),rv(`${n} makes ${pl(Math.floor(n/2),'pair')}${ev?' with none left over':' and one left over'}, so ${n} is ${w}.`)];
  return[b(`Look at the ones digit of ${n}: it is ${n%10}.`,V.pv(n,2,0)),b('Is that digit 0, 2, 4, 6 or 8, or is it 1, 3, 5, 7 or 9? Careful: only the ones digit matters, not the tens.'),rv(`${n%10} is ${w}, so ${n} is ${w}.`)]},
 cue:it=>N(it.big)[0]>20?'Look only at the ones digit: 0, 2, 4, 6 and 8 are even.':'Pair them up. Is one left over?',
 why:why([['Is 16 odd or even?','Even, because its ones digit, 6, is even',['Odd, because 1 is odd','Odd, because 16 is big'],'Only the ones digit tells you odd or even.'],
  ['Why is 7 odd?','When you pair up 7, one is left over',['Because 7 is big','Because it comes after 6'],'7 is 3 pairs and 1 more: one is left on its own, so 7 is odd.'],
  ['Is 43 odd or even?','Odd, because its ones digit, 3, is odd',['Even, because 4 is even','Even, because 43 is big'],'Only the ones digit tells you: 3 is odd, so 43 is odd.']])});}

/* ---------- Numbers in words to 100 ---------- */
{const K=P+'Numbers in words to 100';
const wval=w=>{w=w.toLowerCase();if(w==='one hundred')return 100;const p=w.split('-');const t=TW.indexOf(p[0]);return t*10+(p[1]?W20.indexOf(p[1]):0)};
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const e=ex?(/^\d+$/.test(strip(ex.big))?+strip(ex.big):wval(strip(ex.big))):0;const w=e===62?35:62;const ww=w===62?'sixty-two':'thirty-five';const out=[
  b('Two-digit number words say the tens first, then the ones. A little line called a hyphen joins them.'),
  b(`Tens words end in ty: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. Forty has no u. Ty means tens, but teen means ten and some more: ${e===60?'seventy is 70, seventeen is 17':'sixty is 60, sixteen is 16'}.`),
  b(`${ww.charAt(0).toUpperCase()+ww.slice(1)} = ${w-w%10} + ${w%10} = ${w}.`,V.big(`${ww} = ${w}`))];
  const t=tapOn(ex,'Your turn! Which is the answer?');if(t)out.push(t);return out},
 walk:it=>{const w=strip(it.big);
  if(/^\d+$/.test(w)){const n=+w,t=Math.floor(n/10),o=n%10;
   if(n===100)return[b('100 is ten tens.',V.big(w)),b('It is not a tens word ending in ty: it has its own word, with hundred in it.'),rv('100 is one hundred.')];
   if(n===10)return[b('10 is one ten.',V.big(w)),b('It is a short word of its own, with no ty and no teen.'),rv('10 is ten.')];
   return[b(o?`Split ${n} into tens and ones: ${t*10} and ${o}.`:`${n} is ${t} tens and 0 ones.`,V.pv(n,2)),
    b(o?`Say the tens word for ${t*10}, then a hyphen, then the ones word for ${o}. Careful: tens words end in ty, not teen.${t===4?' And forty has no u.':''}`:`There are no ones, so you need only the tens word, ending in ty.${t===4?' Careful: the tens word for 4 tens has no u.':''}`),
    rv(`${n} is ${A(it)}.`)]}
  const n=wval(w);const p=w.split('-');
  if(p[1])return[b(`Read the tens word first: ${p[0]}. It tells you the tens digit.`,V.big(w)),b(`Then read the ones word after the hyphen: ${p[1]}. It tells you the ones digit. Careful: write the tens digit first.`),rv(`${p[0]} is ${n-n%10} and ${p[1]} is ${n%10}, so ${w} is ${n}.`)];
  if(n===100)return[b('Read it: one hundred.',V.big(w)),b('One hundred is ten tens.'),rv('One hundred is 100.')];
  if(n===10)return[b('Read it: ten.',V.big(w)),b('Ten is one ten and no ones.'),rv('Ten is 10.')];
  return[b(`Read it: ${w}. It is a tens word on its own, ending in ty.`,V.big(w)),b('There is no hyphen and no ones word, so the ones digit is 0. How many tens is it?'),rv(`${w} is ${n/10} tens: ${n}.`)]},
 cue:it=>/^\d+$/.test(strip(it.big))?(+strip(it.big)%10===0||+strip(it.big)<20?'Say the number out loud, then find the word that matches. Check every letter.':'Say the tens part first, then the ones word, joined by a hyphen.'):'The first word tells you the tens. The word after the hyphen tells you the ones.',
 why:why([['In sixty-two, what does sixty tell you?','6 tens, 60',['6 ones','62'],'The first word is the tens: sixty is 6 tens.'],
  ['How do you write 40 in words?','forty',['fourty','fourteen'],'Forty has no u. Ty means tens; fourteen is 14.'],
  ['Which word means 17?','seventeen',['seventy','seven'],'Teen means ten and some more: seventeen is 10 and 7. Seventy is 7 tens, 70.']])});}

/* ---------- Count in 3s ---------- */
{const K=P+'Count in 3s';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Counting in 3s: add 3 each time. Counting back in 3s: take away 3 each time.'),
  (L=>b(`${L.join(', ')}: each jump is 3. To check a jump, count on 3 in ones: from ${L[1]}, say ${L[1]+1}, ${L[1]+2}, ${L[2]}.`,V.nl(L[0],L[3],[[L[0],L[1]],[L[1],L[2]],[L[2],L[3]]],{step:1})))(avoidSeq(ex,3,4,[12,21,3])),
  (L=>b(`Counting back: ${L.join(', ')}: take away 3 each time.`))(avoidSeq(ex,-3,3,[30,36,24]))];
  const t=tapOn(ex,'Your turn! What comes next?');if(t)out.push(t);return out},
 walk:it=>seqWalk(it),
 cue:seqCue,
 why:why([['Counting back in 3s from 15, what comes next?','12',['18','14'],'Counting back takes away 3: 15 take away 3 is 12.'],
  ['How can you check a jump of 3?','Count on 3 in ones: from 9, say 10, 11, 12',['Add 1','Count in 10s'],'A jump of 3 is the same as counting on 3 ones.'],
  ['Is 20 in the 3s count?','No: 18 and 21 are, but 20 is not',['Yes, 20 is even','Yes, every number is'],'The 3s go 15, 18, 21: 20 is between 18 and 21, so it is not in the count.']])});}

/* ================= Year 3 ================= */

/* ---------- Hundreds, tens and ones (place value) ---------- */
{const K=P+'Hundreds, tens and ones';
const parts=it=>{const [h,t,o]=N(it.big);return{h:h/100,t:t/10,o}};
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const e=ex?+ex.ans:0;const out=[
  b('Three-digit numbers have hundreds, tens and ones. Write each digit in its own column: hundreds, then tens, then ones.'),
  e!==342?b('3 hundreds, 4 tens and 2 ones: write 3 in the hundreds, 4 in the tens and 2 in the ones. That is 342.',V.pv(342,3)):b('6 hundreds, 1 ten and 8 ones: write 6 in the hundreds, 1 in the tens and 8 in the ones. That is 618.',V.pv(618,3)),
  (([h,o])=>b(`If there are no tens, write 0 in the tens column. ${h} hundreds and ${o} ones is ${h}0${o}, not ${h}${o}.`,pvC([['hundreds',h],['tens',0],['ones',o]],1)))(e===507?[8,3]:[5,7])];
  const t=tapOn(ex,'Your turn! What number is that?');if(t)out.push(t);return out},
 walk:it=>{const {h,t,o}=parts(it);const n=h*100+t*10+o;return[
  b(`${pl(h,'hundred')}: write ${h} in the hundreds column.`,pvC([['hundreds',h],['tens',''],['ones','']],0)),
  b(`Now ${pl(t,'ten')} in the tens column and ${pl(o,'one')} in the ones column.${t===0?' There are no tens, so write 0 there: do not leave a gap.':''}${o===0?' There are no ones, so write 0 in the ones.':''}`,pvC([['hundreds',h],['tens','?'],['ones','?']],1)),
  rv(`Read it: ${n}.`,V.pv(n,3))]},
 cue:'Write each digit in its column: hundreds, then tens, then ones. Use 0 for an empty column.',
 why:why([['Why does the 3 in 352 mean 300?','It is in the hundreds column',['Because 3 is a small digit','Because it is first'],'The column tells you the value: the 3 is in the hundreds column, so it is 3 hundreds, 300.'],
  ['Which is bigger, 289 or 301?','301, because 3 hundreds is more than 2 hundreds',['289, because its digits are bigger','They are the same'],'Compare the hundreds first: 3 hundreds beats 2 hundreds.'],
  ['4 hundreds and 6 ones. What number is that?','406',['46','460'],'There are no tens, so write 0 in the tens column: 406.']])});}

/* ---------- 10 or 100 more or less ---------- */
{const K=P+'10 or 100 more or less';
const prs=it=>{const [m,n]=N(it.big);const more=/more/.test(it.big);const p=m===100?2:1;return{m,n,more,p,a:more?n+m:n-m,d:Math.floor(n/m)%10,col:COLS[p],unit:m===100?'hundred':'ten',next:COLS[p+1]}};
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('10 more or 10 less changes the tens digit. 100 more or 100 less changes the hundreds digit. The other digits stay the same, unless you go past 9 or below 0.'),
  ...(()=>{const e=ex?N(ex.big)[1]:0;const n=e===352?463:352,c=e===395?296:395;const H=Math.floor(n/100),Tt=Math.floor(n/10)%10;return[
  b(`100 more than ${n}: the hundreds digit, ${H}, becomes ${H+1}. So ${n+100}. 10 less than ${n}: the tens digit, ${Tt}, becomes ${Tt-1}. So ${n-10}.`,V.pv(n,3,2)),
  b(`Crossing: 10 more than ${c}. The tens digit is 9. 9 tens and 1 more ten make 10 tens, which is a new hundred: the tens become 0 and the hundreds go up one. So ${c+10}.`,V.pv(c+10,3,1))]})()];
  const t=tapOn(ex,'Your turn! Which is the answer?');if(t)out.push(t);return out},
 walk:it=>{const {m,n,more,p,a,d,col,unit,next}=prs(it);return[
  b(`${m} is one ${unit}. Find the ${col} digit of ${n}: it is ${d}.`,V.pv(n,3,p)),
  b(more&&d===9?`It is 9. One more ${unit} makes 10 ${unit}s, which is 1 ${next.replace(/s$/,'')}: write 0 in the ${col} and add 1 to the ${next} digit.`
   :!more&&d===0?`It is 0, so there are no ${col} to take. Exchange: take 1 from the ${next} digit to make 10 ${col}, then take 1 away.`
   :`${more?'Add':'Take'} 1 ${more?'to':'from'} the ${col} digit. The other digits stay the same. Careful: change the ${col} digit, not the ${p===1?'hundreds':'tens'} or the ones.`),
  rv(`${m} ${more?'more':'less'} than ${n} is ${a}.`,V.pv(a,3,p))]},
 cue:it=>{const {more,col,unit}=prs(it);return `One ${unit} ${more?'more':'less'}: change the ${col} digit. Watch out if it is ${more?'9':'0'}.`},
 why:why([['Why does 10 more than 730 change only the tens digit?','10 is one ten, so only the tens go up',['Because 730 is big','Because it has 0 ones'],'Adding one ten adds 1 to the tens digit: 3 tens become 4 tens, so 740.'],
  ['What is 10 more than 395?','405',['305','495'],'9 tens and 1 more ten make 10 tens, which is a new hundred: 3 hundreds become 4 and the tens become 0.'],
  ['What is 100 less than 642?','542',['632','742'],'100 less takes 1 from the hundreds digit: 6 becomes 5. The tens and ones stay the same.']])});}

/* ---------- Biggest number to 1000 ---------- */
{const K=P+'Biggest number to 1000';
const cols3=['Hundreds','Tens','Ones'];
const cmp=c=>{let live=c.slice();const out=[];for(let i=0;i<3;i++){const dg=x=>+String(x)[i];const best=Math.max(...live.map(dg));const keep=live.filter(x=>dg(x)===best);
 out.push(`${cols3[i]}: ${live.map(x=>`${x} has ${dg(x)}`).join(', ')}.${keep.length>1?` ${keep.join(' and ')} tie on the ${cols3[i].toLowerCase()}, so look at the next column.`:''}`);if(keep.length===1)break;live=keep}return out};
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('To compare three-digit numbers, look at the hundreds first: the most hundreds wins. If the hundreds are the same, compare the tens. Then the ones.'),
  ...(()=>{const c=ex?T.choices(ex).map(Number):[];const [p,q]=c.includes(512)&&c.includes(498)?[634,587]:[512,498];const [u,v]=c.includes(672)&&c.includes(652)?[845,815]:[672,652];return[
  b(`${p} and ${q}: ${Math.floor(p/100)} hundreds beats ${Math.floor(q/100)} hundreds, so ${p} is bigger, even though ${q} has bigger tens and ones.`,V.pv(p,3,2)+V.pv(q,3,2)),
  b(`${u} and ${v}: the hundreds are the same. Compare the tens: ${Math.floor(u/10)%10} tens beats ${Math.floor(v/10)%10} tens, so ${u} is bigger.`,V.pv(u,3,1)+V.pv(v,3,1))]})()];
  const t=tapOn(ex,'Your turn! Which number is the biggest?');if(t)out.push(t);return out},
 walk:it=>{const c=T.choices(it).map(Number);return[
  b('Compare from the left: hundreds first. Which number has the most hundreds?',V.chips(c.map(String))),
  b('If two numbers share the most hundreds, compare their tens, then their ones. Careful: a big digit in the ones does not beat more hundreds.'),
  rv(`${cmp(c).join(' ')} So ${A(it)} is the biggest.`)]},
 cue:'Compare the hundreds first. If they are the same, compare the tens, then the ones.',
 why:why([['Why is 512 bigger than 498?','5 hundreds is more than 4 hundreds',['Because 8 is bigger than 2','Because 498 has bigger digits'],'Hundreds are worth the most, so compare them first: 5 hundreds beats 4 hundreds.'],
  ['Which is bigger, 672 or 652?','672',['652','They are the same'],'The hundreds are the same, so compare the tens: 7 tens beats 5 tens.'],
  ['Which is the biggest: 389, 412 or 398?','412',['398','389'],'412 has 4 hundreds; the other two have only 3 hundreds.']])});}

/* ---------- Count in 4s, 8s, 50s and 100s ---------- */
{const K=P+'Count in 4s, 8s, 50s and 100s';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Find the jump, then keep adding it. When you count back, take it away instead.'),
  b('The 4s count is double the 2s count: 2, 4, 6 doubled are 4, 8, 12. The 8s count is double the 4s: 4, 8, 12 doubled are 8, 16, 24.',V.chips(['2 → 4','4 → 8','6 → 12'])),
  b('50s: two 50s make 100, so every second number in the 50s count is a whole hundred. 100s: only the hundreds digit changes, one more hundred each time.'),
  (L=>b(`${L.slice(0,4).join(', ')}: each jump is 4, so the next number is ${L[3]} + 4 = ${L[4]}.`,V.nl(L[0],L[4],[[L[0],L[1]],[L[1],L[2]],[L[2],L[3]],[L[3],L[4]]],{step:4})))(avoidSeq(ex,4,5,[16,32,8]))];
  const t=tapOn(ex,'Your turn! What comes next?');if(t)out.push(t);return out},
 walk:it=>seqWalk(it,{step:seqParse(it).j}),
 cue:seqCue,
 why:why([['Why does counting in 50s always end in 50 or 00?','Two 50s make 100',['Because 50 is even','Because 5 is odd'],'50, 100, 150, 200: every two jumps of 50 make another hundred, so the endings go 50, 00, 50, 00.'],
  ['How do the 4s help with the 8s?','Each number in the 8s count is double the 4s',['Add 4 to each number in the 4s','They do not help'],'4, 8, 12 doubled is 8, 16, 24: the 8s count.'],
  ['Counting back in 100s from 700, what comes next?','600',['690','699'],'Counting back in 100s takes 1 from the hundreds digit: 7 hundreds become 6 hundreds.']])});}

/* ================= Year 4 ================= */

/* ---------- Count in 6s, 7s, 9s, 25s and 1000s ---------- */
{const K=P+'Count in 6s, 7s, 9s, 25s and 1000s';
const mid=(last,j)=>j===9?`Now add 9 to ${fmt(last)}: add 10, then take away 1.`:j===25?`Now add 25 to ${fmt(last)}: add 20, then 5 more.`:j===1000?`Now add 1,000 to ${fmt(last)}: only the thousands digit changes.`
 :`Now add ${j} to ${fmt(last)}: make the next ten first, then add the rest. Careful: jump ${j}, not 1.`;
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Find the jump, then add it on. Each count has a quick way.'),
  b('9s: add 10, then take away 1. 18 + 9: 18 + 10 = 28, and take away 1 is 27.'),
  b('6s and 7s: make the next ten first. 36 + 7: 36 + 4 = 40, then 3 more is 43.'),
  b('25s: add 20, then 5 more. Two 25s make 50, like two quarters make a half. 1,000s: only the thousands digit changes: 6,500 + 1,000 = 7,500.')];
  const t=tapOn(ex,'Your turn! What comes next?');if(t)out.push(t);return out},
 walk:it=>{const {j}=seqParse(it);return seqWalk(it,{mid,step:j>=25?j:undefined})},
 cue:it=>{const {j}=seqParse(it);return j===9?'Find the jump. To add 9, add 10 and take away 1.':j===25?'Find the jump. 25s go like quarters: 25, 50, 75, 100.':j===1000?'Find the jump. Adding 1,000 changes only the thousands digit.':'Find the jump. Make the next ten first, then add the rest.'},
 why:why([['How can you add 9 quickly?','Add 10, then take away 1',['Add 1, then take away 10','Add 9, then add 1'],'9 is one less than 10: 27 + 10 = 37, and take away 1 is 36.'],
  ['Counting in 25s: 25, 50, 75. What comes next?','100',['80','125'],'Four 25s make 100, like four quarters make a whole.'],
  ['Counting in 1,000s from 6,000, which digit changes?','The thousands digit',['The ones digit','Every digit'],'Adding 1,000 adds one to the thousands digit: 6,000 then 7,000.']])});}

/* ---------- 1000 more or less ---------- */
{const K=P+'1000 more or less';
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('1,000 more or 1,000 less changes the thousands digit. The hundreds, tens and ones stay the same.'),
  ...(()=>{const e=ex?N(ex.big).pop():0;const n=e===4256?3481:4256,m=e===1562?1375:1562;return[
  b(`1,000 more than ${fmt(n)}: the thousands digit, ${Math.floor(n/1000)}, becomes ${Math.floor(n/1000)+1}. So ${fmt(n+1000)}.`,V.pv(n,4,3)),
  b(`1,000 less than ${fmt(m)}: the thousands digit, 1, becomes 0. We do not write a 0 at the front, so it is ${m-1000}.`,V.pv(m-1000,4,3))]})()];
  const t=tapOn(ex,'Your turn! Which is the answer?');if(t)out.push(t);return out},
 walk:it=>{const n=N(it.big).pop(),more=/more/.test(it.big),a=more?n+1000:n-1000,d=Math.floor(n/1000)%10;return[
  b(`Find the thousands digit of ${fmt(n)}: it is ${d}.`,V.pv(n,4,3)),
  b(`${more?'Add':'Take'} 1 ${more?'to':'from'} the thousands digit. The hundreds, tens and ones stay the same. Careful: do not change the hundreds or the tens.${!more&&d===1?' If the thousands digit becomes 0, you do not write it.':''}`),
  rv(`${fmt(n)} ${more?'+':'−'} 1,000 = ${fmt(a)}.`,V.pv(a,4,3))]},
 cue:it=>`1,000 ${/more/.test(it.big)?'more':'less'}: change only the thousands digit.`,
 why:why([['Why does 1,000 more than 3,456 change only the 3?','The 3 is in the thousands column, and 1,000 is one thousand',['Because 3 is the smallest digit','Because it is first'],'Adding one thousand adds 1 to the thousands digit: 4,456. The other columns do not change.'],
  ['What is 1,000 less than 1,250?','250',['1,150','1,240'],'The thousands digit 1 becomes 0, and we do not write a 0 at the front: 250.'],
  ['What is 1,000 more than 6,999?','7,999',['7,000','6,000'],'Only the thousands digit changes: 6 becomes 7. The 999 stays: 7,999.']])});}

/* ---------- Negative numbers ---------- */
{const K=P+'Negative numbers';
const isSeq=it=>/,/.test(strip(it.big));
const nl1=(lo,hi,j,m)=>V.nl(lo,hi,j,{marks:m,step:1});
T.fix(K,{
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Numbers below zero are negative. On a thermometer they go down from 0: 2, 1, 0, −1, −2. The further below zero, the colder it is.',nl1(-5,5,[],[0])),
  ...(()=>{const e=ex&&!isSeq(ex)?N(strip(ex.big)):[];const [p,q]=e[0]===3&&e[1]===5?[2,6]:[3,5];const r=e[0]===-2&&e[1]===4?-1:-2;return[
  b(`${p} degrees, then ${q} degrees colder. Count back ${p} to reach 0, then the other ${q-p} below zero: ${Array.from({length:q-p},(_,i)=>mn(-i-1)).join(', ')}. So it is ${mn(p-q)} degrees.`,nl1(-5,5,[[p,0],[0,p-q]],[p])),
  b(`Starting below zero: ${mn(r)} degrees, then 4 degrees colder. Count back 4 from ${mn(r)}: ${[1,2,3,4].map(i=>mn(r-i)).join(', ')}. So ${mn(r-4)} degrees.`),
  b('Counting back in steps goes through zero the same way. In 7s: 14, 7, 0, −7, −14.')]})()];
  const t=tapOn(ex,'Your turn! Which is the answer?');if(t)out.push(t);return out},
 walk:it=>{if(isSeq(it))return seqWalk(it,{mid:(last,j)=>last===0?`Now take away ${j} from 0. That takes you below zero, into the negative numbers.`:`Now make one more jump of ${j} back from ${mn(last)}. Keep counting back through zero if you reach it.`});
  const [s,d]=N(strip(it.big)),a=s-d;const lo=Math.min(a,0)-1,hi=Math.max(s,0)+1;
  const step=s>0&&a<0?`Colder means count back. Count back ${s} to reach 0, then count back the other ${d-s} below zero, one at a time.`
   :s>0?`Colder means count back. Count back ${d}, one at a time.`:s===0?`Colder means count back. You are at 0, so count back ${d} below zero, one at a time.`
   :`Colder means count back. You are already below zero, so count back ${d} more: the numbers get further from zero.`;
  return[b(`Start at ${mn(s)} on the thermometer.`,nl1(lo,hi,[],[s])),
   b(step+' Careful: colder never means count on.'),
   rv(`${mn(s)} − ${d} = ${mn(a)}. It is ${mn(a)} degrees.`,nl1(lo,hi,s>0&&a<0?[[s,0],[0,a]]:[[s,a]],[s]),{say:`${sayN(s)} take away ${d} is ${sayN(a)}. It is ${sayN(a)} degrees.`})]},
 cue:it=>{if(isSeq(it))return 'Find the jump. Keep counting back past 0 into the negative numbers.';const [s,d]=N(strip(it.big));return `Colder means count back ${d} from ${mn(s)}. Go below 0 if you need to.`},
 why:why([['Which is colder, minus 5 degrees or minus 2 degrees?','Minus 5 degrees, because it is further below zero',['Minus 2 degrees, because 2 is smaller','They are the same'],'Below zero, the further down the thermometer, the colder: minus 5 is 3 steps below minus 2.'],
  ['It is 2 degrees. It gets 5 degrees colder. What is it now?','Minus 3 degrees',['3 degrees','Minus 7 degrees'],'Count back 2 to reach 0, then the other 3 below zero: minus 1, minus 2, minus 3.'],
  ['Counting back in 5s: 10, 5, 0. What comes next?','Minus 5',['5','Minus 10'],'Keep taking away 5 through zero: 0 take away 5 is minus 5.']])});}

/* ================= taking-away ladder ================= */

/* ---------- How many more? (difference) ---------- */
{const K='L:sub:How many more? (difference)';
T.fix(K,{ans:it=>String(it.a-it.b),
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('The difference is how many more one number is than another. Count up from the smaller number to the bigger one, and count the jumps.'),
  ...(()=>{const same=(x,y)=>ex&&ex.a===x&&ex.b===y;const [a1,b1]=same(12,8)?[11,7]:[12,8];const [a2,b2]=same(15,6)?[16,7]:[15,6];return[
  b(`How many more is ${a1} than ${b1}? Start at ${b1}, but do not count the ${b1}: say ${Array.from({length:a1-b1},(_,i)=>b1+i+1).join(', ')}. That is ${a1-b1} jumps, so ${a1} is ${a1-b1} more than ${b1}.`,V.nl(5,15,Array.from({length:a1-b1},(_,i)=>[b1+i,b1+i+1]),{marks:[b1,a1]})),
  b(`For a bigger gap, jump to 10 first. How many more is ${a2} than ${b2}? ${b2} to 10 is ${10-b2} jumps, then 10 to ${a2} is ${a2-10} jumps. ${10-b2} + ${a2-10} = ${a2-b2}.`,V.nl(5,20,[[b2,10],[10,a2]],{marks:[b2]}))]})()];
  if(ex)out.push(tapSub(`How many more is ${ex.a} than ${ex.b}?`,`How many more is ${ex.a} than ${ex.b}?`,ex.a-ex.b,1));return out},
 walk:it=>{const {a,b:s}=it,d=a-s;const br=s<10&&a>10&&d!==10;/* audit: when the difference is 10, bridging through 10 would name the answer */return[
  b(`How many more is ${a} than ${s}? Put both numbers on the line: ${s} and ${a}.`,V.nl(0,20,[],{marks:[s,a]})),
  b(br?`Count up from ${s} to 10: that is ${pl(10-s,'jump')}. Now count the jumps from 10 to ${a}, and add the two parts.`
   :`Start at ${s} and count up to ${a}, saying the numbers after ${s}. Count your jumps. Careful: do not count the ${s} itself.`,V.nl(0,20,[],{marks:[s]})),
  rv(`${s} to ${a} is ${pl(d,'jump')}. The difference is ${d}: ${a} is ${d} more than ${s}.`,V.nl(0,20,br?[[s,10],[10,a]]:[[s,a]],{marks:[s]}))]},
 cue:it=>it.b<10&&it.a>10&&it.a-it.b!==10?`Count up from ${it.b} to 10, then from 10 to ${it.a}. Add the jumps.`:`Count up from ${it.b} to ${it.a}. Count the jumps, not the ${it.b}.`,
 why:why([['Why do we count up from the smaller number?','The jumps between the two numbers are the difference',['Because we always start at the bottom','To make the answer bigger'],'The difference is the gap: start at the smaller number and count the jumps up to the bigger one.'],
  ['How many more is 9 than 6?','3',['4','15'],'Start at 6 and count up: 7, 8, 9. That is 3 jumps. 15 is 9 + 6, which is adding, not the difference.'],
  ['Counting up from 8 to 11, why do we not count the 8?','The 8 is where we start, not a jump',['8 is too small','We should count it'],'The jumps are 9, 10, 11: 3 jumps. Counting the 8 too gives 4, one too many.']])});}

/* ---------- Take from 100 ---------- */
{const K='L:sub:Take from 100';
T.fix(K,{ans:it=>String(100-it.b),
 lesson:ex=>{ex=freshEx(K,ex);const x=ex?ex.b:0;const w=x===64?58:64,nt=Math.ceil(w/10)*10,v=x===70?60:70;const out=[
  b('To take a number from 100, count UP from that number to 100. Make the next ten first, then count on in tens.'),
  b(`100 − ${w}: ${w} to ${nt} is ${nt-w}. ${nt} to 100 is ${(100-nt)/10} tens, ${100-nt}. ${nt-w} + ${100-nt} = ${100-w}.`,V.nl(Math.floor(w/10)*10,100,[[w,nt],[nt,100]],{marks:[w]})),
  b(`If the number is already a ten, just count the tens. 100 − ${v}: ${Array.from({length:(100-v)/10},(_,i)=>v+10*(i+1)).join(', ')} is ${(100-v)/10} tens, so ${100-v}.`),
  b(`Check by adding back: ${100-w} + ${w} = 100.`)];
  if(ex)out.push(tapSub(`100 − ${ex.b} = ?`,`100 take away ${ex.b}. What is left?`,100-ex.b,10));return out},
 walk:it=>{const x=it.b,nt=Math.ceil(x/10)*10,lo=Math.floor(x/10)*10;return[
  b(`100 − ${x}: count up from ${x} to 100.`,V.nl(lo,100,[],{marks:[x]})),
  ...(x%10?[b(`First make the next ten: ${x} to ${nt} is ${nt-x}.`,V.nl(lo,100,[[x,nt]],{marks:[x]}))]:[]),
  b(`${x%10?'Then c':'C'}ount on in tens from ${nt} to 100. How many tens is that?${x%10?' Add it to the first jump.':''} Careful: check that your answer and ${x} make 100.`),
  rv(`${x%10?`${nt-x} + ${100-nt} = ${100-x}`:`${pl((100-x)/10,'ten')} is ${100-x}`}. So 100 − ${x} = ${100-x}.`,V.nl(lo,100,x%10?[[x,nt],[nt,100]]:[[x,100]],{marks:[x]}))]},
 cue:it=>it.b%10?`Count up from ${it.b} to the next ten, then in tens to 100.`:`Count up in tens from ${it.b} to 100.`,
 why:why([['Counting up from 64 to 100, why do we stop at 70 first?','From a ten, the next jumps are easy tens',['Because 70 is the answer','Because we cannot go past 70'],'64 to 70 is 6. Then 70 to 100 is three tens, 30. 6 + 30 = 36.'],
  ['How can you check 100 − 64 = 36?','Add back: 36 + 64 = 100',['Take 36 away from 64','Count to 100 in ones'],'Adding is the opposite of taking away: 36 + 64 makes 100, so 36 is right.'],
  ['Is 100 − 64 equal to 46?','No: 46 + 64 is 110, not 100',['Yes, the digits swap round','Yes, because 6 and 4 make 10'],'Check by adding: 46 + 64 = 110. The right answer is 36, because 36 + 64 = 100.']])});}

/* ---------- Hundreds, tens and ones (taking away) ---------- */
{const K='L:sub:Hundreds, tens and ones';
const prs=it=>{const m=it.b>=100?100:it.b>=10?10:1,p=m===100?2:m===10?1:0;return{m,p,nm:COLS[p],un:['one','ten','hundred'][p],k:it.b/m,d:Math.floor(it.a/m)%10,nx:COLS[p+1],nxu:['ten','hundred','thousand'][p],nd:Math.floor(it.a/m/10)%10}};
T.fix(K,{ans:it=>String(it.a-it.b),
 lesson:ex=>{ex=freshEx(K,ex);const out=[
  b('Look at what you take away: ones, tens or hundreds. Only that column changes, unless there are not enough.'),
  ...(()=>{const same=(x,y)=>ex&&ex.a===x&&ex.b===y;const [p,q]=same(475,200)?[586,300]:[475,200];const [u,v]=same(782,90)?[653,80]:[782,90];const H=Math.floor(u/100),Tt=Math.floor(u/10)%10,k=v/10;return[
  b(`${p} − ${q}: ${q} is ${q/100} hundreds. ${Math.floor(p/100)} hundreds take away ${q/100} hundreds leaves ${Math.floor(p/100)-q/100} hundreds. The tens and ones stay the same, so ${p-q}.`,V.col(p,q,'-')),
  b(`${u} − ${v}: ${v} is ${k} tens, but ${u} has only ${Tt} tens. Not enough, so exchange 1 hundred for 10 tens: now there are ${H-1} hundreds and ${Tt+10} tens. ${Tt+10} tens take away ${k} tens leaves ${Tt+10-k} tens. So ${u-v}.`,V.col(u,v,'-'))]})()];
  if(ex)out.push(tapSub(`${ex.a} − ${ex.b} = ?`,`${ex.a} take away ${ex.b}.`,ex.a-ex.b,prs(ex).m));return out},
 walk:it=>{const {p,nm,un,k,d,nx,nxu,nd}=prs(it);const {a,b:s}=it;return[
  b(`${a} − ${s}: ${s} is ${pl(k,un)}. Look at the ${nm} digit of ${a}: it is ${d}.`,V.pv(a,3,p)),
  b(d>=k?`Take ${k} from ${d} and write the result in the ${nm} column. The other digits stay the same. Careful: change only the ${nm} column.`
   :nd===0?`${d} is less than ${k}, so there are not enough ${nm}. The ${nx} digit is 0, so exchange 1 hundred for 10 tens first, then 1 ten for 10 ones: now there are ${d+10} ones. Take away ${k}.`
   :`${d} is less than ${k}, so there are not enough ${nm}. Exchange 1 ${nxu} for 10 ${nm}: the ${nx} digit goes down from ${nd} to ${nd-1}, and there are now ${d+10} ${nm}. Take away ${k}.`,V.col(a,s,'-',0)),
  rv(`${d>=k?`${d} − ${k} = ${d-k}`:`${d+10} − ${k} = ${d+10-k}`}. So ${a} − ${s} = ${a-s}.`,V.col(a,s,'-'))]},
 cue:it=>{const {k,un,nm}=prs(it);return `${it.b} is ${pl(k,un)}: only the ${nm} column changes, unless there are not enough.`},
 why:why([['In 782 − 90, why do we exchange a hundred?','8 tens is not enough to take away 9 tens',['Because 90 is a big number','Because 782 is even'],'You cannot take 9 tens from 8 tens, so change 1 hundred into 10 tens: 18 tens take away 9 tens leaves 9 tens.'],
  ['What is 670 − 400?','270',['630','230'],'400 is 4 hundreds: 6 hundreds take away 4 hundreds leaves 2 hundreds. The tens and ones stay: 270.'],
  ['How can you check 456 − 30 = 426?','Add back: 426 + 30 = 456',['Take away 30 again','Add 456 and 30'],'Adding undoes taking away: if 426 + 30 makes 456, the answer is right.']])});}
})();
