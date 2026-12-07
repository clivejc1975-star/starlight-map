/* audit 7 Dec 2026: fixes for the units in packet maths-measure-shape-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: Rainbow Fair time (f-ti, Reception to Year 5) and the first three shape steps (f-sh). Every unit is replaced whole:
   a method lesson with its own worked example and a TAP on a fresh question; a walk-through on THIS question whose first-miss
   beats stop one step short; a short cue; why-questions about the unit's own idea. Answers shown in walk text use what is
   DISPLAYED on the buttons; the voice gets the spoken form. */
(function(){const T=TEACH,V=T.v,strip=T.strip,A=T.A,N=T.nums;
/* ---------- helpers ---------- */
const EMO=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2B00}-\u{2BFF}]/gu;
const sayify=s=>strip(s).replace(EMO,'').replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ − /g,' take away ').replace(/ \+ /g,' plus ').replace(/ = /g,' is ').replace(/ → /g,', then ').replace(/\s+/g,' ').trim();
const B=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:sayify(o.say||t)}));
const RV=(t,h,o={})=>B(t,h,Object.assign({},o,{reveal:true}));
const ln=it=>strip(it&&it.line||''),bg=it=>strip(it&&it.big||'');
const rc=it=>(it&&it.ch||[]).find(c=>String(c.v)===String(it.ans))||{};
const D=it=>strip(rc(it).h||rc(it).s||'');
/* a reveal that shows the displayed answer and says the spoken one */
const RVA=(it,t,h)=>{const d=D(it),a=A(it);return RV(t,h,{say:d&&a&&d!==a?t.split(d).join(a):t})};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const dark=h=>`<div style="background:#1d2266;border-radius:16px;padding:8px;max-width:100%">${h}</div>`;
const sc=it=>it&&it.scene?dark(`<div class="fscene">${it.scene}</div>`):'';
const chips=a=>V.chips(a);
const pad=h=>String(h).padStart(2,'0');
const fresh=(key,ex,bad)=>{const gen=T.genFor(key);let e=ex;for(let i=0;i<60&&(!e||e.__why||bad(e));i++){try{e=gen()}catch(x){break}}return e};
const tapOn=(ex,o={})=>{const ch=ex.ch||[];const i=ch.findIndex(c=>String(c.v)===String(ex.ans));const t=o.ask||'Your turn. Which is the answer? You choose!';
 return{text:t,say:sayify(o.say||t),html:o.html||'',tap:{opts:ch.map(c=>o.opt?o.opt(c):c.h),ans:i,no:o.no||'Not that one. Use the steps and look again.'}}};
/* lesson = method beats with a worked example of their own, then the first-miss steps on a fresh question, then her TAP(s) */
const lesson=(key,intro,walk,o={})=>ex=>{const out=intro.map(x=>typeof x==='string'?B(x):x);if(!ex)return out;if(o.bad)ex=fresh(key,ex,o.bad);if(!ex)return out;
 let pre=[];try{pre=(walk(ex)||[]).filter(x=>!x.reveal)}catch(e){}if(o.skip)pre=pre.slice(o.skip(ex));out.push(...pre);
 const t=o.tap?o.tap(ex):[tapOn(ex,{ask:o.ask?o.ask(ex):undefined,html:o.html?o.html(ex):'',opt:o.opt})];out.push(...t);return out};
const mc=T.mcs;
const spot=(head,steps,bad,why)=>({say:'Spot the mistake! Which step goes wrong first?',html:`<div style="font-size:22px;margin-bottom:8px">${T.esc(head)}</div><ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${steps.map(t=>`<li>${T.esc(t)}</li>`).join('')}</ol>`,opts:steps.map((_,i)=>'Step '+(i+1)),ans:bad,why});
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pickA=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const fix=(name,spec,w='f-ti')=>T.fix(`L:${w}:${name}`,spec);
/* gerund: "eat lunch" -> "eating lunch" */
const IRR={go:'going',sit:'sitting',run:'running',put:'putting',get:'getting',clap:'clapping',swim:'swimming',see:'seeing'};
const ger=p=>{const [w,...r]=p.split(' ');const g2=IRR[w]||(/[^e]e$/.test(w)?w.slice(0,-1)+'ing':w+'ing');return [g2,...r].join(' ')};
const DAYS7=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const MON12=['January','February','March','April','May','June','July','August','September','October','November','December'];

/* ======================= First, next, last (Reception) ======================= */
{const SEQWHY={'an egg':'A chick grows inside the egg and hatches out. Then it grows up into a hen.','a seed':'The seed goes in the ground. A shoot grows from it. Then the sunflower opens.','wake up':'You wake up, then you eat your breakfast, then you go to school.','eggs':'You crack the eggs into the bowl, you mix it, and then it is baked into a cake.','snow falls':'Snow falls. You build a snowman from the snow. Then the snowman melts.','socks on':'Your shoes go on over your socks. When your shoes are on, you can run outside.','a little shoot':'A little shoot grows into a big tree. Then apples grow on the tree.','a balloon':'You blow the balloon up. Only then can it pop.','dark clouds come':'Dark clouds come. Rain falls from them. When the sun comes out again you can see a rainbow.','sunrise':'The sun rises in the morning. Midday is the middle of the day. Night comes at the end.','wheat':'Flour from wheat is made into bread. Then the bread is made into a sandwich.','a baby':'A baby grows into a child. A child grows into a grown-up.','write a letter':'You write the letter, then you post it, then it arrives.','run the bath':'You run the bath, then you wash in it, then you are cosy and clean.','a caterpillar':'A caterpillar eats leaves to grow. Then it turns into a butterfly.'};
 const parts=it=>{const L=ln(it);return{w:(L.match(/What happens (first|next|last)\?/)||[])[1]||'first',seq:L.split('. What happens')[0].split(', ')}};
 const pics=it=>dark(`<div class="tv-row">${(it.ch||[]).map(c=>`<div style="text-align:center;font-size:20px;color:#fff;margin:0 8px">${c.h}<br>${T.esc(c.s)}</div>`).join('')}</div>`);
 const MEAN={first:'First means at the very start, before the others.',next:'Next means in the middle: after the first one and before the last one.',last:'Last means at the very end, after all the others.'};
 const ASK={first:'Look at each picture. Which one can happen before anything else? The other two need it to happen first.',next:'Find the one that happens at the start and the one that happens at the end. Next is the one left in the middle.',last:'Look at each picture. Which one can only happen when the other two are done?'};
 const walk=it=>{const {w,seq}=parts(it);return[B(`What happens ${w}? ${MEAN[w]}`,pics(it)),B(ASK[w]),RV(`${SEQWHY[seq[0]]||`${cap(seq[0])}, then ${seq[1]}, then ${seq[2]}.`} So the ${w} one is: ${A(it)}.`,pics(it))]};
 fix('First, next, last',{lesson:lesson('L:f-ti:First, next, last',[B('A story happens in order. First is the start. Next is the middle. Last is the end.'),
   B('First a seed goes in the ground. Next a shoot grows. Last a flower opens. The flower cannot come first: it grows from the seed!',chips(['🌰 first','🌱 next','🌷 last']))],walk,
   {bad:e=>/seed/.test(ln(e)),ask:e=>ln(e),opt:c=>`${c.h} ${T.esc(c.s)}`}),walk,
  cue:it=>({first:'First means at the very start. Which one has to happen before the others?',next:'Next is in the middle: after the first one, before the last one.',last:'Last means at the very end. Which one happens after all the others?'})[parts(it).w],
  why:mc([['Why do your socks go on before your shoes?','Your shoes go on over your socks',['Shoes are smaller than socks','It does not matter which goes first'],'Your shoes cover your socks, so the socks have to go on first.'],
   ['Can a snowman melt before it is built?','No: it has to be built first',['Yes: it can melt at any time','Yes: if it is very cold'],'Something has to be there before it can melt. First you build it. Last it melts.'],
   ['A baby, a child, a grown-up. Why is the baby first?','You are a baby before you grow up',['Babies are the biggest','Grown-ups go to bed last'],'Everyone starts as a baby, then grows into a child, then into a grown-up.']])});}

/* ======================= lists that go round: days and months ======================= */
/* first-miss beats for "after X" / "before X" in a list that goes round. They never show the answer. */
const listPre=(list,X,dir,unit,whole)=>{const i=list.indexOf(X),last=list.length-1;
 if(dir==='after'&&i===last)return[B(`${X} is the last ${unit} of the ${whole}.`,chips(['…',...list.slice(last-2,last),`<b>${X}</b>`])),B(`After the last ${unit}, a new ${whole} starts again from the beginning. Which ${unit} does every ${whole} start with?`)];
 if(dir==='before'&&i===0)return[B(`${X} is the first ${unit} of the ${whole}, so nothing comes before it in the list.`),B(`Go back round to the end of the ${whole} before. Which is the last ${unit} of the ${whole}?`)];
 if(dir==='after')return[B(`Say the ${unit}s in order from the start of the ${whole}, and stop at ${X}.`,chips(list.slice(0,i).concat([`<b>${X}</b>`,'?']))),B(`Which ${unit} do you say straight after ${X}?`)];
 return[B(`Say the ${unit}s in order from the start of the ${whole}, up to ${X}.`,chips(list.slice(0,i-1).concat(['?',`<b>${X}</b>`]))),B(`Which ${unit} did you say just before ${X}?`)]};
const listRv=(list,X,dir,unit,whole,a,lead)=>{const i=list.indexOf(X),wrap=(dir==='after'&&i===list.length-1)||(dir==='before'&&i===0);
 const why=wrap?(dir==='after'?`After ${X} a new ${whole} starts, so ${a} comes next.`:`The ${whole} before ended with ${a}, so ${a} comes just before ${X}.`):(dir==='after'?`${X}, ${a}: ${a} comes straight after ${X}.`:`${a}, ${X}: ${a} comes just before ${X}.`);
 return RV((lead?lead+' ':'')+why,chips(list.map(x=>x===a?`<b>${x}</b>`:x)))};

/* ======================= Days of the week (Year 1) ======================= */
{const pr=it=>{const m=ln(it).match(/(after|before) (\w+)/i);return{dir:m[1].toLowerCase(),X:m[2]}};
 const walk=it=>{const {dir,X}=pr(it);return[...listPre(DAYS7,X,dir,'day','week'),listRv(DAYS7,X,dir,'day','week',A(it))]};
 fix('Days of the week',{lesson:lesson('L:f-ti:Days of the week',[B('There are 7 days in a week, always in the same order. After Sunday, the week starts again with Monday.',chips(DAYS7)),
   B('Which day comes before Thursday? Say the days up to Thursday: Monday, Tuesday, Wednesday, Thursday. The day just before Thursday is Wednesday.',chips(['Monday','Tuesday','<b>Wednesday</b>','Thursday']))],walk,
   {bad:e=>/Thursday/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:it=>{const {dir,X}=pr(it);return dir==='before'&&X==='Monday'?'Monday starts the week. Go back round to the end of the week before.':dir==='after'&&X==='Sunday'?'Sunday ends the week. Then a new week starts.':`Say the days in order. Which day comes ${dir==='after'?'straight after':'just before'} ${X}?`},
  why:mc([['What comes after Sunday?','Monday',['Saturday','Sunday again'],'The week goes round. Sunday is the last day, then a new week starts with Monday.'],
   ['How many days are there in a week?','7',['5','10'],'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday: count them and there are 7.'],
   ['Why does Monday come after Sunday?','A new week starts after Sunday',['Monday is the longest day','Sunday is a school day'],'Sunday is the last day of the week. Then the week starts again with Monday.']])});}

/* ======================= Yesterday, today, tomorrow (Year 1) ======================= */
{const ORD=['getting up','breakfast','school starting','lunch','tea time','going to bed'];
 const PART={'getting up':'in the morning, at the very start of the day','breakfast':'in the morning, after you get up','school starting':'in the morning, after breakfast','lunch':'in the middle of the day','tea time':'in the evening, after school','going to bed':'in the evening, at the end of the day'};
 const kind=it=>{const L=ln(it);const m=L.match(/Today is (\w+)/);if(m)return{day:1,X:m[1],tm:/tomorrow/.test(L)};const p=L.match(/(first in the day|later in the day): (.+) or (.+)\?$/);return{day:0,first:/first/.test(p[1]),a:p[2],b:p[3]}};
 const walk=it=>{const k=kind(it),ans=A(it);
  if(k.day){const dir=k.tm?'after':'before';return[B(`Today is ${k.X}. ${k.tm?'Tomorrow is the day after today, so count on one day.':'Yesterday was the day before today, so count back one day.'}`),...listPre(DAYS7,k.X,dir,'day','week'),
   listRv(DAYS7,k.X,dir,'day','week',ans,`${k.tm?'Tomorrow will be':'Yesterday was'} ${ans}.`)]}
  return[B('Think about your day, from getting up in the morning to going to bed at night.'),B(`When in your day is ${k.a}? When is ${k.b}? Which one comes ${k.first?'first':'later'}?`),
   RV(`${cap(k.a)} is ${PART[k.a]||'in your day'}. ${cap(k.b)} is ${PART[k.b]||'in your day'}. So ${ans} comes ${k.first?'first':'later'}.`,chips(ORD.map(x=>x===ans?`<b>${x}</b>`:x)))]};
 fix('Yesterday, today, tomorrow',{lesson:lesson('L:f-ti:Yesterday, today, tomorrow',[B('Yesterday was the day before today. Tomorrow is the day after today.'),
   B('If today is Tuesday, yesterday was Monday and tomorrow will be Wednesday.',chips(['Monday: yesterday','<b>Tuesday: today</b>','Wednesday: tomorrow'])),
   B('Things in one day happen in order too. Getting up is in the morning. Lunch is in the middle of the day. Going to bed is in the evening.')],walk,
   {bad:e=>!/Today is/.test(ln(e))||/Tuesday|Monday|Wednesday/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:it=>{const k=kind(it);return k.day?(k.tm?'Tomorrow is the day after today. Count on one day.':'Yesterday was the day before today. Count back one day.'):'Picture your day, from getting up to going to bed.'},
  why:mc([['Today is Friday. Why is tomorrow Saturday?','Tomorrow is the day after today',['Tomorrow is the day before today','Tomorrow is always Saturday'],'Tomorrow is the day after today, and Saturday comes straight after Friday.'],
   ['Yesterday was Sunday. What day is it today?','Monday',['Saturday','Sunday'],'Today is the day after yesterday. The day after Sunday is Monday.'],
   ['If today is Wednesday, what day was yesterday?','Tuesday',['Thursday','Wednesday'],'Yesterday was the day before today. Tuesday comes just before Wednesday.']])});}

/* ======================= Morning, afternoon, evening (Year 1) ======================= */
{const TODR={'eat breakfast':'You eat breakfast at the start of the day, before lunch.','arrive at school':'You arrive at school before lunch.','see the sun come up':'The sun comes up at the start of the day, before lunch.','brush your teeth after waking up':'You brush your teeth just after you wake up, long before lunch.',"have tea and cake at four o'clock":"Four o'clock is after lunch, before tea time.",'play after lunch':'You play after lunch, before tea time.','have a snack after school':'School finishes after lunch, so a snack after school is after lunch, before tea time.','go home from school':'You go home from school after lunch, before tea time.','have a bath before bed':'A bath before bed is after tea, before bedtime.','have a bedtime story':'A bedtime story is after tea, just before you go to sleep.','put your pyjamas on':'You put your pyjamas on after tea, ready for bed.','say goodnight':'You say goodnight after tea, at the end of the day.'};
 const EVP={'wake up':'in the morning, at the start of the day','eat breakfast':'in the morning, after you wake up','start school':'in the morning, after breakfast','eat lunch':'in the middle of the day','finish school':'in the afternoon, after lunch','eat tea':'after school, at tea time','have a bath':'in the evening, before bed','go to bed':'in the evening, at the end of the day'};
 const kind=it=>{const L=ln(it);const m=L.match(/happens (later|earlier) in the day: (.+), or (.+)\?$/);if(m)return{cmp:1,later:m[1]==='later',a:m[2],b:m[3]};return{cmp:0,t:(L.match(/When do you (.+)\? In the/)||[])[1]||''}};
 const walk=it=>{const k=kind(it),ans=A(it);
  if(k.cmp)return[B(`${k.later?'Later means after.':'Earlier means before.'} Think about when you ${k.a}, and when you ${k.b}.`),B(`Is each one in the morning, the middle of the day, the afternoon or the evening? Which one comes ${k.later?'after':'before'} the other?`),
   RV(`${cap(ger(k.a))} is ${EVP[k.a]||'in your day'}. ${cap(ger(k.b))} is ${EVP[k.b]||'in your day'}. So you ${ans} ${k.later?'later':'earlier'}.`)];
  return[B('Morning is from getting up until lunch. Afternoon is from after lunch until tea time. Evening is after tea, until bedtime.',chips(['🌅 morning','☀️ afternoon','🌙 evening'])),B(`When do you ${k.t}? Before lunch, after lunch, or after tea?`),
   RV(`${TODR[k.t]||''} So it is in the ${ans}.`)]};
 fix('Morning, afternoon, evening',{lesson:lesson('L:f-ti:Morning, afternoon, evening',[B('Morning is from when you wake up until lunch. Afternoon is from after lunch until tea time. Evening is after tea, until bedtime.',chips(['🌅 morning','☀️ afternoon','🌙 evening'])),
   B('When do you get dressed for school? After you wake up, before lunch. So it is in the morning.'),B('Earlier means before. Later means after. Lunch is earlier than tea time.')],walk,{bad:e=>/lunch|tea/.test(ln(e))&&kind(e).cmp,skip:e=>kind(e).cmp?0:1,ask:e=>ln(e)}),walk,
  cue:it=>kind(it).cmp?`${kind(it).later?'Later means after':'Earlier means before'}. When in your day does each one happen?`:'Before lunch is morning. After lunch is afternoon. After tea is evening.',
  why:mc([['Which part of the day comes first?','The morning',['The evening','The afternoon'],'The day starts with the morning. Then comes the afternoon, and then the evening.'],
   ['You come home from school after lunch, before tea. When is that?','The afternoon',['The morning','The evening'],'After lunch and before tea is the afternoon.'],
   ['What comes straight after the afternoon?','The evening',['The morning','Lunch'],'Morning, then afternoon, then evening.']])});}

/* ======================= Seconds, minutes, hours (Year 1) ======================= */
{const DUR={'blink your eyes':'seconds','clap your hands 3 times':'seconds','jump once':'seconds','say your name':'seconds','sneeze':'seconds','brush your teeth':'minutes','eat a bowl of cereal':'minutes','eat your dinner':'minutes','bake a cake':'minutes','listen to a song':'minutes','sleep at night':'hours','climb a big mountain':'hours','go on a long car trip to the seaside':'hours','watch a film at the cinema':'hours'};
 const UR={seconds:'is over very quickly, like a blink',minutes:'takes a little while: longer than a blink, but much shorter than a film',hours:'takes a very long time, like a film or even longer'};
 const yard=t=>[/blink/.test(t)?'a clap':'a blink',/brush your teeth/.test(t)?'eating your breakfast':'brushing your teeth',/film/.test(t)?'a whole school day':'a film at the cinema'];
 const kind=it=>{const L=ln(it);const m=L.match(/takes (less|more) time: (.+), or (.+)\?$/);if(m)return{cmp:1,quick:m[1]==='less',a:m[2],b:m[3]};return{cmp:0,t:(L.match(/How long does it take to (.+)\? Seconds/)||[])[1]||''}};
 const walk=it=>{const k=kind(it),ans=A(it);
  if(k.cmp){const ua=DUR[k.a],ub=DUR[k.b];const ord=['seconds','minutes','hours'];const lo=ord.indexOf(ua)<ord.indexOf(ub)?ua:ub,hi=lo===ua?ub:ua;
   return[B('For each one, think: does it take seconds, minutes or hours?'),B(`Seconds are the shortest, then minutes, and hours are the longest. Which one takes ${k.quick?'less':'more'} time?`),
    RV(`${cap(ger(k.a))} takes ${ua}. ${cap(ger(k.b))} takes ${ub}. ${cap(hi)} are longer than ${lo}, so it takes ${k.quick?'less':'more'} time to ${ans}.`)]}
  const [s,m,h]=yard(k.t);return[B(`Picture yourself doing it: ${ger(k.t)}.`),B(`Is it over as quickly as ${s}? Does it take a little while, like ${m}? Or a very long time, like ${h}?`),
   RV(`${cap(ger(k.t))} ${UR[ans]||''}. So it takes ${ans}.`)]};
 fix('Seconds, minutes, hours',{lesson:lesson('L:f-ti:Seconds, minutes, hours',[B('Seconds are very quick, like a blink or a clap. Minutes are longer, like brushing your teeth. Hours are very long, like a film at the cinema or a whole school day.',chips(['👏 seconds','🪥 minutes','🎬 hours'])),
   B('To choose, picture doing it. How long does it take to have a bath? Longer than a blink, but much shorter than a film. So a bath takes minutes.'),B('A night\'s sleep is lots and lots of hours.')],walk,
   {bad:e=>/blink|clap|brush your teeth|film|sleep/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:it=>{const k=kind(it);if(k.cmp)return'Is each one seconds, minutes or hours? Hours are the longest, seconds the shortest.';const [s,m,h]=yard(k.t);return`Is it as quick as ${s}, a little while like ${m}, or very long like ${h}?`},
  why:mc([['Which is the longest?','An hour',['A minute','A second'],'A minute is lots of seconds, and an hour is lots of minutes. So an hour is the longest.'],
   ['Why do we say a night\'s sleep takes hours, not seconds?','It goes on for a very long time',['It is over very quickly','Sleep does not take any time'],'Seconds are for very quick things. A night\'s sleep goes on for a very long time, so we use hours.'],
   ['Which takes about a second?','A clap',['A film','A school day'],'A clap is over very quickly: about a second.']])});}

/* ======================= reading a clock ======================= */
const tp=it=>T.parseTime(A(it))||T.parseTime(D(it));
/* method beats for reading THIS clock: they stop before the answer; the last beat reveals it */
const clockWalk=(it,o={})=>{const t=tp(it);if(!t)return[B('Look at the long hand first: it tells the minutes.',sc(it)),B('Then the short hand: it tells the hour.'),RVA(it,`It is ${D(it)}.`)];
 const h=t.h,m=t.m,nx=h%12+1,d=D(it);const pic=o.pic||sc(it);const nm=o.nm||(x=>x);const tag=x=>o.nm?` (${x})`:'';
 if(m===0)return[B(`Look at the long hand first. It points straight up to ${nm(12)}, so it is o'clock.`,pic),
  B(h===12?'Now the short hand. Which number is it pointing at? Look carefully: it may be right behind the long hand.':`Now the short hand: which number is it pointing at? Do not read the long hand: it is on ${nm(12)} at every o'clock.`),
  RVA(it,`The short hand points at ${nm(h)}${tag(h)}. So it is ${d}.`)];
 if(m===30)return[B(`Look at the long hand first. It points straight down to ${nm(6)}: it has gone halfway round, so it is half past.`,pic),
  B('Now the short hand. At half past it is halfway between two numbers. Which number has it just gone past? Not the one it is going to!'),
  RVA(it,`The short hand has gone past ${nm(h)}${tag(h)} but has not reached ${nm(nx)}${tag(nx)}. So it is ${d}.`)];
 if(m===15)return[B(`Look at the long hand first. It points to ${nm(3)}: a quarter of the way round, so it is quarter past.`,pic),
  B('For quarter past, the hour is the number the short hand has just gone past. Which number is that?'),
  RVA(it,`The short hand has just gone past ${nm(h)}${tag(h)}. So it is ${d}.`)];
 if(m===45)return[B(`Look at the long hand first. It points to ${nm(9)}: three quarters of the way round, with a quarter of an hour still to go. So it is quarter to.`,pic),
  B('For quarter to, the hour is the number the short hand is coming up to, not the one it has passed. Which number is it nearly at?'),
  RVA(it,`The short hand is nearly at ${nm(nx)}${tag(nx)}, but has not reached it. A quarter of an hour to go until ${nx} o'clock: ${d}.`)];
 const past=m<30,mins=past?m:60-m,k=Math.floor(mins/5),r=mins%5;const cnt=[...Array(k)].map((_,i)=>5*(i+1)).concat([...Array(r)].map((_,i)=>5*k+i+1));
 const side=past?'The long hand is on the right side of the clock, so it is minutes past.':'The long hand is on the left side of the clock, so it is minutes to: we count the minutes left until the next hour.';
 const how=past?(r?'Count in fives from 12, one five for each number, as far as you can without passing the long hand. Then count on the little marks one at a time.':'Count in fives from 12, one five for each number, round to the long hand.')
  :(r?'Count backwards from 12, the other way round: in fives as far as you can without passing the long hand, then count on the little marks one at a time.':'Count backwards from 12, the other way round, in fives: one five for each number, until you reach the long hand.');
 const hr=past?'Then the short hand: which number has it just gone past? That is the hour.':'Then the short hand: which number is it coming up to? For minutes to, that is the hour.';
 return[B(side,pic),B(how),B(hr),RVA(it,`${past?'Count':'Count back'}: ${cnt.join(', ')}. That is ${mins} minute${mins===1?'':'s'} ${past?'past':'to'}. The short hand ${past?`has just gone past ${h}`:`is nearly at ${nx}`}. So it is ${d}.`)]};
const clk=(h,m,o)=>V.clock(h,m,o);

/* ======================= O'clock (Year 1) ======================= */
{const walk=it=>clockWalk(it);
 fix("O'clock",{lesson:lesson("L:f-ti:O'clock",[B('A clock has two hands. The long hand shows the minutes. The short hand shows the hour.'),
   B("When the long hand points straight up to 12, it is o'clock. Then read the number the short hand points at.",clk(3,0)),
   B("Here the long hand is on 12: o'clock. The short hand points at 3. So it is 3 o'clock.")],walk,
   {bad:e=>{const t=tp(e);return !t||t.h===3},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:"Long hand on 12 means o'clock. Which number is the short hand pointing at?",
  why:mc([['On a clock, which hand shows the hour?','The short hand',['The long hand','Both hands'],'The short hand shows the hour. The long hand shows the minutes.'],
   ["At every o'clock time, where is the long hand?",'Pointing up to 12',['Pointing down to 6','On the hour number'],"O'clock means no minutes past the hour, so the long hand is right at the top, on 12."],
   ['The short hand points at 4 and the long hand points at 12. What time is it?',"4 o'clock",["12 o'clock",'Half past 4'],"Read the hour from the short hand: 4. The long hand on 12 means o'clock."]])});}

/* ======================= Half past (Year 1) ======================= */
{const walk=it=>clockWalk(it);
 fix('Half past',{lesson:lesson('L:f-ti:Half past',[B('When the long hand points straight down to 6, it is half past: the long hand has gone halfway round the clock, half an hour.'),
   B('At half past, the short hand is halfway between two numbers. The hour is the number it has just gone past.',clk(4,30)),
   B('Here the long hand is on 6: half past. The short hand is halfway between 4 and 5. It has gone past 4. So it is half past 4.'),
   B("If the long hand points up to 12 instead, it is o'clock.")],walk,
   {bad:e=>{const t=tp(e);return !t||t.m!==30||t.h===4},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:"Is the long hand on 12 (o'clock) or on 6 (half past)? Then look at the short hand.",
  why:mc([['At half past 3, why is the short hand between 3 and 4?','It has moved halfway from 3 to 4',['The clock is broken','It should point at 4'],'The short hand moves a little all the time. Half an hour has gone, so it has moved halfway from 3 to 4.'],
   ['Where does the long hand point at half past?','Down to 6',['Up to 12','To the 3'],'Half past means the long hand has gone halfway round the clock, from 12 down to 6.'],
   ['Why do we call it half past?','The long hand has gone halfway round',['It is half a day','The short hand is on a half'],'In one hour the long hand goes all the way round. Halfway round is half an hour past the hour.']])});}

/* ======================= Set the clock (Year 1) and Set the clock to 5 minutes (Year 2): the clock game guides her itself ======================= */
const setX=it=>ln(it).replace('Make the clock say ','').replace(/\.$/,'');
/* her two taps, the same as the clock game: where the long hand goes, then the short hand */
const tapSet=(ex,longOpts)=>{const {h,m}=ex.clk;const X=setX(ex);const mp=m===0?12:m/5;const lo=longOpts(mp);const so=shuf([h,h%12+1,(h+10)%12+1]);const q1=`Make the clock say ${X}. Where does the long hand go?`;
 const q2=m===0?'Now the short hand. Which number does it point at?':'Now the short hand. Which number has it just gone past?';
 return[{text:q1,say:sayify(q1),html:V.big(X),tap:{opts:lo.map(String),ans:lo.indexOf(mp),no:'Not that one. Past or to? Count in fives from 12.'}},
  {text:q2,say:q2,html:V.big(X),tap:{opts:so.map(String),ans:so.indexOf(h),no:'Not that one. Look at the hour in the time.'}}]};
{const walk=it=>{const {h,m}=it.clk||{h:12,m:0};const X=setX(it);return[B(`${cap(X)}: is it o'clock or half past? That tells you where the long hand goes.`),B("Then the short hand: straight at the hour for o'clock, halfway to the next number for half past."),
  RV(`Long hand ${m?'down to 6':'up to 12'}. Short hand ${m?`halfway between ${h} and ${h%12+1}, just past ${h}`:`straight at ${h}`}. Now the clock says ${X}.`,clk(h,m))]};
 fix('Set the clock',{lesson:lesson('L:f-ti:Set the clock',[B("To set a clock, put the long minute hand first: up to 12 for o'clock, down to 6 for half past."),
   B("Then put the short hour hand. For o'clock it points straight at the hour. For half past it goes halfway to the next number, just past the hour."),
   B('Half past 2: long hand down to 6. Short hand halfway between 2 and 3.',clk(2,30))],()=>[],{bad:e=>!e.clk||(e.clk.h===2&&e.clk.m===30),tap:ex=>tapSet(ex,()=>[12,6,3])}),
  walk,ans:it=>setX(it),
  cue:"Long hand first: 12 for o'clock, 6 for half past. Then the short hand.",
  why:mc([['To set half past 7, where does the long hand go?','Down to 6',['Up to 12','On 7'],'Half past means halfway round: the long hand goes down to 6.'],
   ["To set 9 o'clock, where does the short hand go?",'Straight at 9',['Halfway between 9 and 10','Up to 12'],"At o'clock the short hand points straight at the hour."],
   ['At half past 2, why is the short hand just past 2, not on it?','Half an hour has gone, so it has moved halfway to 3',['The clock is broken',"It is nearly 2 o'clock"],"The short hand moves slowly all the time. Half an hour after 2 o'clock, it is halfway from 2 to 3."]])});}
{const walk=it=>{const {h,m}=it.clk||{h:12,m:0};const X=setX(it);const past=m<=30;const mp=m===0?12:m/5;
  return[B(`${cap(X)}: ${m===0?"it is o'clock, so the long hand goes up to 12.":past?'it is a past time. Count in fives from 12 going round, until you reach the minutes.':'it is a to time. Count in fives backwards from 12, the other way round, until you reach the minutes.'}`),
   B(m===0?'Then the short hand: straight at the hour.':past?'Then the short hand: just past the hour in the time.':'Then the short hand: it has not reached the hour in the time yet, so it goes just past the number before it.'),
   RV(`Long hand on ${mp}. Short hand ${m===0?`straight at ${h}`:`just past ${h}`}. Now the clock says ${X}.`,clk(h,m))]};
 fix('Set the clock to 5 minutes',{lesson:lesson('L:f-ti:Set the clock to 5 minutes',[B('To set the clock, find where the long hand goes first. Is the time past or to?'),
   B('Past: count in fives from 12 going round, until you reach the minutes. To: count in fives backwards from 12, the other way round.'),
   B('20 to 1: count back from 12: 11 is 5, 10 is 10, 9 is 15, 8 is 20. Long hand on 8. The short hand has gone past 12 and is nearly at 1.',clk(12,40)),
   B("O'clock, quarter past, half past and quarter to work the same way: the long hand goes on 12, 3, 6 or 9.")],()=>[],
   {bad:e=>!e.clk||e.clk.m===0||(e.clk.h===12&&e.clk.m===40),tap:ex=>tapSet(ex,mp=>shuf([...new Set([mp,(12-mp)||12,mp%12+1,(mp+5)%12+1])].slice(0,3)))}),
  walk,ans:it=>setX(it),
  cue:"Past or to? Count in fives from 12 to find the long hand's number. Then the short hand.",
  why:mc([['To set 20 to 4, which way do you count from 12?','Backwards, the other way round',['Forwards, the usual way','You do not need to count'],'To times count the minutes left until the next hour, so count backwards from 12: 5, 10, 15, 20 puts the long hand on 8.'],
   ['Where does the long hand go for 10 past?','On 2',['On 10','On 5'],'Count in fives from 12: 5, 10. That is 2 numbers round, so the long hand goes on 2.'],
   ['At 25 to 8, why is the short hand just past 7?',"It is not 8 o'clock yet",["It is 7 o'clock",'The clock is wrong'],"25 to 8 is before 8 o'clock, so the short hand has gone past 7 but has not reached 8."]])});}

/* ======================= Months of the year (Year 1) ======================= */
{const X=it=>(ln(it).match(/after (\w+)/)||[])[1];
 const walk=it=>[...listPre(MON12,X(it),'after','month','year'),listRv(MON12,X(it),'after','month','year',A(it))];
 fix('Months of the year',{lesson:lesson('L:f-ti:Months of the year',[B('There are 12 months in a year, always in the same order. After December, a new year starts with January.',chips(MON12)),
   B('Which month comes after April? Say them in order: January, February, March, April. The next one is May.',chips(['January','February','March','April','<b>May</b>']))],walk,
   {bad:e=>/April/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:it=>X(it)==='December'?'December is the last month. Then a new year starts.':`Say the months in order from January. Which comes straight after ${X(it)}?`,
  why:mc([['What comes after December?','January',['November','December again'],'December is the last month. Then a new year starts with January.'],
   ['How many months are there in a year?','12',['7','10'],'January to December: count them and there are 12.'],
   ['Which month comes before March?','February',['April','May'],'January, February, March: February comes just before March.']])});}

/* ======================= Quarter past and quarter to (Year 2) ======================= */
{const walk=it=>clockWalk(it);
 fix('Quarter past and quarter to',{lesson:lesson('L:f-ti:Quarter past and quarter to',[B("The long hand tells you the kind of time. On 12: o'clock. On 3, a quarter of the way round: quarter past. On 6: half past. On 9, with a quarter of an hour still to go: quarter to.",chips(["12: o'clock",'3: quarter past','6: half past','9: quarter to'])),
   B('For past times, the hour is the number the short hand has just gone past. For quarter to, the hour is the number the short hand is coming up to.'),
   B('Here the long hand is on 9: quarter to. The short hand is nearly at 5, but not there yet. So it is quarter to 5.',clk(4,45))],walk,
   {bad:e=>{const t=tp(e);return !t||(t.m!==15&&t.m!==45)||(t.m===45&&t.h===4)},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:'Long hand on 3: quarter past. On 9: quarter to the next hour. Then find the short hand.',
  why:mc([['At quarter past, why is the long hand on 3?','3 is a quarter of the way round the clock',['3 is the third number',"It is 3 o'clock"],'15 minutes is a quarter of an hour, so the long hand has gone a quarter of the way round: to 3.'],
   ['At quarter to 5, why is the short hand nearly at 5, not on 4?',"It is nearly 5 o'clock",['The clock is slow',"It is 4 o'clock"],"Quarter to 5 is 15 minutes before 5 o'clock, so the short hand is nearly at 5."],
   ['At half past 3, why is the short hand between 3 and 4?','It has moved halfway from 3 to 4',['The clock is broken','It should point at 4'],'The short hand moves a little all the time. Half an hour has gone, so it has moved halfway from 3 to 4.']])});}

/* ======================= Five minutes (Year 2) ======================= */
{const walk=it=>clockWalk(it);
 fix('Five minutes',{lesson:lesson('L:f-ti:Five minutes',[B('Each number on the clock is 5 minutes for the long hand. Count in fives from 12: 1 is 5, 2 is 10, 3 is 15, and so on.'),
   B('If the long hand is on the right side, it is minutes past. Long hand on 4: 5, 10, 15, 20. The short hand has just gone past 7. So it is 20 past 7.',clk(7,20)),
   B('If it is on the left side, it is minutes to: count backwards from 12. Long hand on 8: 11 is 5, 10 is 10, 9 is 15, 8 is 20. The short hand is nearly at 11. So it is 20 to 11.',clk(10,40))],walk,
   {bad:e=>{const t=tp(e);return !t||t.m%15===0||['20 past 7','20 to 11'].includes(D(e))},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:'Right side: count in fives from 12 for minutes past. Left side: count back from 12 for minutes to.',
  why:mc([['Why is each number on the clock 5 minutes for the long hand?','12 jumps of 5 make 60 minutes, once round',['There are 5 hands','5 is in the middle of the clock'],'The long hand goes once round in 60 minutes. 12 jumps of 5 is 60, so each number is 5 more minutes.'],
   ['The long hand is on 8. Is it a past time or a to time?','A to time',['A past time',"An o'clock time"],'8 is on the left side, past the 6, so we count back from 12: it is 20 minutes to.'],
   ['At quarter past, why is the long hand on 3?','3 is a quarter of the way round the clock',['3 is the third number',"It is 3 o'clock"],'15 minutes is a quarter of an hour: 5, 10, 15 takes the long hand to 3.']])});}

/* ======================= Time facts (Year 2) ======================= */
{const fact=it=>{const L=ln(it);return /minutes in an hour/.test(L)?'mh':/hours in a day/.test(L)?'hd':/days in a week/.test(L)?'dw':/half an hour/.test(L)?'hh':/quarter of an hour/.test(L)?'qh':/months/.test(L)?'my':'?'};
 const F={mh:['In one hour the long hand goes once all the way round the clock, past all 12 numbers.','Each number is 5 minutes. Count in fives, one five for each number, all the way round.','5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60. There are 60 minutes in an hour.','The long hand goes once round in an hour: 12 numbers, 5 minutes each. Count in fives.'],
  hd:['A day and a night together make one whole day.','The short hand goes round the clock once from midnight to midday: 12 hours. Then it goes round again from midday to midnight. What is 12 and 12 more?','12 + 12 = 24. There are 24 hours in a day.','The short hand goes round twice in a day: midnight to midday, then midday to midnight.'],
  dw:['Say the days of the week in order.','Hold up a finger for each day as you say it, from Monday to Sunday. How many fingers?','Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday: 7 days in a week.','Say the days of the week and count them on your fingers.'],
  hh:['Half an hour: the long hand goes halfway round the clock, from 12 down to 6.','Count in fives, one five for each number from 1 to 6.','5, 10, 15, 20, 25, 30. There are 30 minutes in half an hour: half of 60.','Half an hour: the long hand goes from 12 to 6. Count in fives.'],
  qh:['A quarter of an hour: the long hand goes a quarter of the way round, from 12 to 3.','Count in fives, one five for each number from 1 to 3.','5, 10, 15. There are 15 minutes in a quarter of an hour.','A quarter of an hour: the long hand goes from 12 to 3. Count in fives.'],
  my:['Say the months of the year in order, starting with January.','Count them on your fingers as you say them, all the way to December.','January, February, March, April, May, June, July, August, September, October, November, December: 12 months in a year.','Say the months from January to December and count them.']};
 const walk=it=>{const f=F[fact(it)];if(!f)return[B('Think where the fact comes from: the clock, or a list you can say.'),B('Count it carefully.'),RV(`It is ${A(it)}.`)];return[B(f[0]),B(f[1]),RV(f[2])]};
 fix('Time facts',{lesson:lesson('L:f-ti:Time facts',[B('Time facts come from things you can count: the hands going round the clock, or the days and months you can say.'),
   B('How many minutes in half an hour? The long hand goes halfway round, from 12 to 6. Count in fives: 5, 10, 15, 20, 25, 30. So 30 minutes.',clk(12,30)),
   B('A whole hour: the long hand goes all the way round. A day: the short hand goes round twice. A week or a year: say the names and count them.')],walk,
   {bad:e=>fact(e)==='hh',ask:e=>ln(e)}),walk,cue:it=>(F[fact(it)]||[0,0,0,'Think where the fact comes from, then count.'])[3],
  why:mc([['The long hand goes once all the way round the clock. How much time has passed?','1 hour',['1 minute','1 day'],'Once round for the long hand is 60 minutes: 1 hour.'],
   ['Which is longer: 30 minutes or 1 hour?','1 hour',['30 minutes','They are the same'],'1 hour is 60 minutes. 30 minutes is only half an hour.'],
   ['Why does a day have 24 hours, not 12?','The short hand goes round the clock twice in a day',['A clock has 24 numbers','Days are longer in summer'],'The short hand goes round once from midnight to midday, 12 hours, and once more from midday to midnight: 24 hours.']])});}

/* ======================= One hour later (Year 2) ======================= */
{const NAME=(h,m)=>{h=((h-1)%12+12)%12+1;const nx=h%12+1;return m===0?`${h} o'clock`:m===15?`quarter past ${h}`:m===30?`half past ${h}`:`quarter to ${nx}`};
 const POS={0:12,15:3,30:6,45:9};
 const info=it=>{const t=tp(it);const add=/Half an hour/i.test(bg(it))?30:60;const tot=((t.h%12)*60+t.m-add+720)%720;return{t,add,h0:Math.floor(tot/60)||12,m0:tot%60}};
 const walk=it=>{const {add,h0,m0}=info(it);const now=NAME(h0,m0),d=D(it),n1=h0%12+1;
  if(add===60)return[B(`It is ${now} now. One hour later, the long hand goes all the way round once and stops where it started. So the minutes part stays the same.`,sc(it)),
   B(`The short hand moves on to the next number. ${m0===0?`Now it points at ${h0}.`:m0===45?`Now it is nearly at ${n1}.`:`Now it has just gone past ${h0}.`} Where will it be one hour later?`),
   RVA(it,`The minutes stay the same and the short hand moves on one number. So one hour after ${now} it is ${d}.`)];
  const m1=(m0+30)%60;const step2={0:'The long hand is now on 6. Has the short hand reached the next number yet?',15:'The long hand is now on 9. Long hand on 9 means quarter to. Which hour is coming up next?',30:'The long hand has gone round past 6 back up to 12. Reaching 12 starts a new hour. What is the new hour?',45:'The long hand has gone past 12 on to 3. Going past 12 starts a new hour. Which number has the short hand just gone past now?'}[m0];
  const why={0:`The long hand is on 6 and the short hand is still between ${h0} and ${n1}.`,15:`15 minutes past ${h0} and 30 minutes more is 45 minutes past ${h0}: 15 minutes before ${n1} o'clock.`,30:`The long hand reaches 12, so the hour moves on to ${n1}.`,45:`The long hand went past 12, so a new hour has started: the short hand has just gone past ${n1}.`}[m0];
  return[B(`It is ${now} now. Half an hour is 30 minutes: the long hand goes halfway round the clock, 6 numbers on, from ${POS[m0]} to ${POS[m1]}.`,sc(it)),B(step2),RVA(it,`${why} So half an hour after ${now} it is ${d}.`)]};
 fix('One hour later',{lesson:lesson('L:f-ti:One hour later',[B('One hour later, the long hand goes all the way round and ends where it started, so the minutes stay the same. The short hand moves on to the next number.',clk(3,30)+clk(4,30)),
   B('Half past 3, one hour later: the long hand is still on 6, and the short hand has moved on from between 3 and 4 to between 4 and 5. So it is half past 4.'),
   B('Half an hour later, the long hand goes halfway round: 6 numbers on.'),
   B('Quarter past 8, half an hour later: the long hand moves from 3 to 9. Long hand on 9 means quarter to, and the next hour is 9. So it is quarter to 9.',clk(8,15)+clk(8,45))],walk,
   {bad:e=>['half past 4','quarter to 9'].includes(D(e)),ask:e=>`${bg(e)} You choose!`,html:e=>sc(e)}),walk,
  cue:it=>info(it).add===60?'One hour later: the long hand goes all the way round. The short hand moves on one number.':'Half an hour later: the long hand goes halfway round, 6 numbers on.',
  why:mc([['One hour later, why is the long hand in the same place?','It goes all the way round in an hour',['It does not move','The clock has stopped'],'In one hour the long hand goes once all the way round, so it ends where it started.'],
   ["It is 3 o'clock. What time is it one hour later?","4 o'clock",["3 o'clock",'Half past 3'],"The long hand goes all the way round back to 12, and the short hand moves on from 3 to 4: 4 o'clock."],
   ['Half an hour later, how far does the long hand go?','Halfway round',['All the way round','One number on'],'Half an hour is 30 minutes: the long hand goes halfway round, 6 numbers on.']])});}

/* ======================= Time to the minute (Year 3) ======================= */
{const walk=it=>clockWalk(it);
 fix('Time to the minute',{lesson:lesson('L:f-ti:Time to the minute',[B('Each number is 5 minutes, and each little mark is 1 minute. Count in fives as far as you can without passing the long hand, then count on the little marks one at a time.'),
   B('Long hand on the right side: minutes past. 3 marks after the 2: 5, 10, then 11, 12, 13. So it is 13 minutes past.',clk(2,13,{ticks:1})),
   B('Long hand on the left side: minutes to. Count backwards from 12, the other way round. 2 marks before the 9: 5, 10, 15, then 16, 17. The short hand is nearly at 5. So it is 17 minutes to 5.',clk(4,43,{ticks:1}))],walk,
   {bad:e=>{const t=tp(e);return !t||t.m%5===0||['13 minutes past 2','17 minutes to 5'].includes(D(e))},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:'Right side: minutes past. Left side: minutes to. Count in fives from 12, then the little marks.',
  why:mc([['Why do we count the little marks one at a time?','Each little mark is 1 minute',['Each little mark is 5 minutes','The little marks are just for show'],'There are 60 little marks round the clock, one for each minute. The numbers are every 5 marks.'],
   ['The long hand points exactly at 9. How many minutes is it to the hour?','15',['45','9'],'From 9 back to 12 is 3 numbers: 5, 10, 15. So it is 15 minutes to: quarter to.'],
   ['Which time is the same as 40 minutes past 6?','20 minutes to 7',['40 minutes to 7','20 minutes to 6'],"40 + 20 = 60. So 40 minutes past 6 is 20 minutes before 7 o'clock."]])});}

/* ======================= Roman numeral clocks (Year 3) ======================= */
{const RN=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];const sp=s=>s.split('').join(' ');
 const isNum=it=>/Which Roman numeral/.test(ln(it));const nOf=it=>N(ln(it))[0];
 const nm=x=>RN[x];
 const RI={I:1,II:2,III:3,IV:4,V:5,VI:6,VII:7,VIII:8,IX:9,X:10,XI:11,XII:12};const sayNum=b=>Object.assign({},b,{say:String(b.say||'').replace(/\b([IVX]+) \((\d+)\)/g,'$2').replace(/\b[IVX]+\b/g,r=>RI[r]?String(RI[r]):r)});
 const walk=it=>{if(!isNum(it))return clockWalk(it,{nm}).map(sayNum);const n=nOf(it),r=RN[n];
  const pre=n===1||n===5||n===10?[B(`Build ${n} from X (10), V (5) and I (1).`),B(`Think of the three numerals I, V and X. One of them means ${n} on its own. Which one?`)]
   :n%5===4?[B(`Build ${n} from X (10), V (5) and I (1).`),B(`${n} is one less than ${n+1}. A small I in front of a bigger numeral takes one away. Which numeral is ${n+1}?`)]
   :[B(`Build ${n} from X (10), V (5) and I (1).`),B(`Start with the biggest numeral that fits in ${n}. Then add an I for each 1 left over.`)];
  const parts=n%5===4?null:(n>=10?[10]:n>=5?[5]:[]).concat(Array(n%5).fill(1));
  const why=n%5===4?`${n} is one less than ${n+1}. ${n+1} is ${RN[n+1]}, and I in front takes one away: ${r}.`:parts.length===1?`${n} has its own numeral: ${r}.`:`${n} is ${parts.join(' + ')}: ${parts.map(p=>p===10?'X':p===5?'V':'I').join(', then ')}.`;
  return[...pre,RV(`${why} So ${n} is ${r}.`,V.big(r),{say:sayify(`${why} So ${n} is ${r}.`).replace(/\b[IVX]{2,}\b/g,sp)})]};
 const romanClock=(h,m)=>typeof clock==='function'?dark(clock(h,m,true)):clk(h,m);
 fix('Roman numeral clocks',{lesson:lesson('L:f-ti:Roman numeral clocks',[B('Roman numerals use letters: I is 1, V is 5, X is 10.',chips(['I = 1','V = 5','X = 10'])),
   B('Side by side, they add: VI is 5 + 1 = 6, and XII is 10 + 2 = 12. A small one before a bigger one takes away: IV is 5 − 1 = 4, and IX is 10 − 1 = 9.',chips(['VI = 6','XII = 12','IV = 4','IX = 9']),{say:'Side by side, they add: V I is 5 plus 1, 6, and X I I is 10 plus 2, 12. A small one before a bigger one takes away: I V is 5 take away 1, 4, and I X is 10 take away 1, 9.'}),
   B('Some clocks write 4 as IIII instead of IV.',null,{say:'Some clocks write 4 as four I\'s instead of I V.'}),
   B('A Roman numeral clock has its numbers in the usual places: XII at the top, III on the right, VI at the bottom and IX on the left. Read the hands in the usual way.',romanClock(2,45),{say:'A Roman numeral clock has its numbers in the usual places: 12 at the top, 3 on the right, 6 at the bottom and 9 on the left. Read the hands in the usual way.'}),
   B('Here the long hand is on IX, which is 9: quarter to. The short hand is nearly at III, which is 3. So it is quarter to 3.',null,{say:'Here the long hand is on I X, which is 9: quarter to. The short hand is nearly at I I I, which is 3. So it is quarter to 3.'})],walk,
   {bad:e=>isNum(e)?[1,4,5,6,9,10,12].includes(nOf(e)):D(e)==='quarter to 3',ask:e=>isNum(e)?ln(e):'So what time is it? You choose!',html:e=>isNum(e)?V.big(bg(e)):sc(e)}),walk,
  cue:it=>isNum(it)?([1,5,10].includes(nOf(it))?'Think of I, V and X. Which one is this number on its own?':'Build it from X (10), V (5) and I (1). A small one before a bigger one takes away.'):'XII is 12, III is 3, VI is 6, IX is 9. Read the long hand first.',
  why:mc([['Why is IV 4?','The I comes before the V, so it takes 1 away: 5 − 1',['I and V add up: 1 + 5','IV is a short way to write 14'],'A small numeral before a bigger one takes away. V is 5, so IV is 5 − 1 = 4.'],
   ['Which Roman numeral is at the top of a clock?','XII',['XI','X'],'The top of a clock is 12. XII is X (10) and II (2): 12.'],
   ['Why is VI 6, not 4?','The I comes after the V, so it adds: 5 + 1',['V means 6','An I always takes away'],'A small numeral after a bigger one adds on. V is 5, so VI is 5 + 1 = 6.']])});}

/* ======================= Morning or afternoon (am, pm) (Year 3) ======================= */
{const EV={'{KID} eats breakfast at 8':'Breakfast is in the morning','{KID} goes to bed at 7':'Bedtime is in the evening','School starts at 9':'School starts in the morning','Tea time is at 5':'Tea time is in the late afternoon','The sun comes up at 7':'The sun comes up in the morning','{KID} has her bath at 6':'Bath time is in the evening','Lunch is at 1':'Lunch at 1 is just after midday','{KID} wakes up at 7':'Waking up is in the morning','The alarm clock rings to wake us up at 6':'The alarm rings in the morning, to wake us up','We go to the park at 3':'Going to the park at 3 is in the afternoon','School finishes at 3':'School finishes in the afternoon','{KID} brushes her teeth before school at 8':'Before school is in the morning','We have a story at bedtime at 7':'Bedtime is in the evening','Snack time at school is at 10':'Snack time at school is in the morning','The owls come out at 9':'Owls come out at night, when it is dark','Swimming lessons start at 11':'Swimming at 11 is in the morning, before lunch'};
 const ev=it=>bg(it).replace(/\s*…$/,'');
 const walk=it=>{const t=ev(it),n=N(t).pop(),am=String(it.ans)==='am';return[B(`${t}. When does that happen in your day?`),
   B('Before midday, from midnight through the morning, is a.m. After midday, through the afternoon and evening until midnight, is p.m.',null,{say:'Before midday, from midnight through the morning, is a m. After midday, through the afternoon and evening until midnight, is p m.'}),
   RV(`${EV[t]||cap(t)}, ${am?'before':'after'} midday. So it is ${n} ${am?'a.m.':'p.m.'}`,V.big(rc(it).h||''),{say:`${EV[t]||t}, ${am?'before':'after'} midday. So it is ${n} ${am?'a m, the morning':'p m, after midday'}.`})]};
 fix('Morning or afternoon (am, pm)',{lesson:lesson('L:f-ti:Morning or afternoon (am, pm)',[B('a.m. means before midday: from midnight, through the night and the morning, until 12 midday.',null,{say:'a m means before midday: from midnight, through the night and the morning, until 12 midday.'}),
   B('p.m. means after midday: from 12 midday, through the afternoon and the evening, until midnight.',chips(['🌅 a.m.: before midday','🌙 p.m.: after midday']),{say:'p m means after midday: from 12 midday, through the afternoon and the evening, until midnight.'}),
   B('Assembly at school is at 10. That is in the morning, before midday: 10 a.m.',null,{say:'Assembly at school is at 10. That is in the morning, before midday: 10 a m.'}),
   B('Dinner is at 6. That is in the evening, after midday: 6 p.m.',null,{say:'Dinner is at 6. That is in the evening, after midday: 6 p m.'})],walk,{ask:e=>ln(e)}),walk,
  cue:'Before midday is a.m. After midday is p.m. When does it happen in your day?',
  why:mc([["Lunch is at 1 o'clock. Why is that 1 p.m.?",'It is after midday',['It is before midday','Lunch is always a.m.'],"Midday is 12 o'clock. 1 o'clock at lunchtime is one hour after midday, so it is p.m."],
   ['What does a.m. mean?','Before midday',['After midday','Only the evening'],'a.m. is from midnight until midday: the night and the morning.'],
   ['{KID} wakes up at 7 and goes to bed at 7. How can both be 7?','One is 7 a.m. and the other is 7 p.m.',['The clock is wrong','They are both 7 a.m.'],'The clock goes round twice a day. 7 in the morning is 7 a.m., and 7 in the evening is 7 p.m.']])});}

/* ======================= 24-hour clock (Year 3) and 12-hour and 24-hour times (Year 4) ======================= */
{const info=it=>{const s=bg(it);const to24=/[ap]\.m\./.test(s);const n=N(s.replace(':',' '));return{s,to24,h:n[0],m:n[1]||0,pm:/p\.m\./.test(s)}};
 const walk=it=>{const {s,to24,h,pm}=info(it);const d=D(it);
  if(to24){const pre=[B(`${s} is ${pm?'p.m., after midday':'a.m., before midday'}. On the 24-hour clock, p.m. times add 12 to the hour, and a.m. times keep their hour. The hour always has two digits.`),
    B(h===12?`Careful with 12. Is 12 ${pm?'p.m.':'a.m.'} midday or midnight?`:pm?`So what is ${h} + 12?`:`So the hour stays the same. How do you write ${h} with two digits?`)];
   const r=h===12?(pm?'12 p.m. is midday, so the hour stays 12.':'12 a.m. is midnight, the start of a new day, so the hour is 00.'):pm?`${h} + 12 = ${h+12}.`:`Before midday the hour stays ${h}: with two digits, ${pad(h)}.`;
   return[...pre,RVA(it,`${r} So ${s} is ${d.replace(/\.$/,'')}.`)]}
  const pre=[B(`Look at the hour: ${pad(h)}. Is it less than 12, or 12 or more?`),B('Less than 12 is a.m.: keep the hour, but 00 is called 12. 12 or more is p.m.: 12 stays 12, and from 13 you take away 12.')];
  const r=h>=13?`${h} is more than 12, so it is p.m.: ${h} − 12 = ${h-12}.`:h===12?'12 is midday, so it is p.m. and the hour stays 12.':h===0?'00 is the hour just after midnight, so it is a.m., and we call it 12.':`${h} is less than 12, so it is a.m. and the hour stays ${h}.`;
  return[...pre,RVA(it,`${r} So ${s} is ${d.replace(/\.$/,'')}.`)]};
 const h24of=e=>{const i=info(e);return i.to24?N(D(e).replace(':',' '))[0]:i.h};
 const common=[['Why does 19:00 mean 7 p.m.?','19 take away 12 is 7, and after 12 means p.m.',['19 means 9 p.m.','1 and 9 make 10, so 10 p.m.'],'The 24-hour clock keeps counting after midday: 13 is 1 p.m., 14 is 2 p.m., and so on, so 19 is 7 p.m. 19 − 12 = 7.'],
  ['What is 12:30 on the 12-hour clock?','12:30 p.m.',['12:30 a.m.','0:30 p.m.'],'12:30 is half an hour after midday, so it is p.m. The hour 12 stays 12.'],
  ['Why is 8 a.m. written 08:00?','24-hour times always use two digits for the hour',['It means zero hours and 8 minutes','08 means p.m.'],'The hour always has two digits, so 8 is written 08: 08:00 is 8 a.m.']];
 const intro=[B('The 24-hour clock keeps counting after 12 midday: 13, 14, 15, all the way to 23. Then at midnight it starts again at 00.'),
   B('To change a p.m. time, add 12 to the hour: 3 p.m. is 3 + 12 = 15, so 15:00. 12 p.m. is midday, so it stays 12:00.',chips(['1 p.m. = 13:00','3 p.m. = 15:00','12 p.m. = 12:00']),{say:'To change a p m time, add 12 to the hour. For 3 p m, 3 plus 12 makes 15, so it is 15 hundred. 12 p m is midday, so it stays 12 hundred.'}),
   B('a.m. times keep their hour, written with two digits: 8 a.m. is 08:00.',null,{say:'a m times keep their hour, written with two digits: 8 a m is oh 8 hundred.'}),
   B('Going back: if the hour is 13 or more, take away 12 and it is p.m. 20:00 is 20 − 12 = 8, so 8 p.m. If the hour is 12, it is p.m. and stays 12. Less than 12 is a.m.',null,{say:'Going back: if the hour is 13 or more, take away 12 and it is p m. For 20 hundred, 20 take away 12 leaves 8, so it is 8 p m. If the hour is 12, it is p m and stays 12. Less than 12 is a m.'})];
 fix('24-hour clock',{lesson:lesson('L:f-ti:24-hour clock',intro,walk,{bad:e=>[1,3,8,12,13,15,20].includes(h24of(e)),ask:e=>`${bg(e)}: which is it? You choose!`,html:e=>V.big(bg(e))}),walk,
  cue:it=>info(it).to24?'p.m.: add 12 to the hour (12 p.m. stays 12). a.m.: keep the hour, with two digits.':'12 or more is p.m.: from 13, take away 12. Less than 12 is a.m.',why:mc(common)});
 const midSpot=()=>{const h=rnd(13,23),m=pickA([5,10,20,25,35,40,50,55]),mm=pad(m);return spot(`What is ${pad(h)}:${mm} as a 12-hour time?`,[`The hour is ${h}. It is 12 or more, so it is p.m.`,`Take away 12: ${h} − 12 = ${h-11}.`,`So ${pad(h)}:${mm} is ${h-11}:${mm} p.m.`],1,`Step 2 should say ${h} − 12 = ${h-12}. So ${pad(h)}:${mm} is ${h-12}:${mm} p.m.`)};
 fix('12-hour and 24-hour times',{lesson:lesson('L:f-ti:12-hour and 24-hour times',[...intro,B('Midnight is 00:00 on the 24-hour clock and 12 a.m. on the 12-hour clock. So 00:25 is 12:25 a.m.')],walk,
   {bad:e=>[0,1,3,8,12,13,15,20].includes(h24of(e)),ask:e=>`${bg(e)}: which is it? You choose!`,html:e=>V.big(bg(e))}),walk,
  cue:it=>info(it).to24?'p.m.: add 12 to the hour (12 p.m. stays 12). a.m.: keep the hour (12 a.m. is 00).':'12 or more is p.m.: from 13, take away 12. Less than 12 is a.m. (00 is 12 a.m.).',
  why:[...mc(common),...mc([['What is 00:15 as a 12-hour time?','12:15 a.m.',['12:15 p.m.','0:15 p.m.'],'00 is the hour just after midnight. On the 12-hour clock it is called 12, and it is a.m.']]),midSpot]});}

/* ======================= Hours, minutes and seconds (Year 4) ======================= */
const SING={hours:'hour',minutes:'minute',seconds:'second',years:'year',weeks:'week',days:'day',months:'month'};
const mulHow=(n,k)=>k===60?`To multiply by 60, multiply by 6, then by 10. What is ${n} × 6?`:k===24?`Split 24 into 20 and 4. Work out ${n} × 20 and ${n} × 4, then add them.`:k===12?`Split 12 into 10 and 2. Work out ${n} × 10 and ${n} × 2, then add them.`:`Use your ${k} times table: what is ${n} × ${k}?`;
const mulDone=(n,k)=>k===60?`${n} × 6 = ${n*6}, so ${n} × 60 = ${n*60}.`:k===24?`${n} × 20 = ${n*20} and ${n} × 4 = ${n*4}. ${n*20} + ${n*4} = ${n*24}.`:k===12?`${n} × 10 = ${n*10} and ${n} × 2 = ${n*2}. ${n*10} + ${n*2} = ${n*12}.`:`${n} × ${k} = ${n*k}.`;
const KOF=(a,b)=>({'hours>minutes':60,'minutes>seconds':60,'days>hours':24,'weeks>days':7,'years>months':12})[a+'>'+b];
{const info=it=>{const m=ln(it).match(/How many (\w+) are in (\d+) (\w+)\?/);return{b:m[1],n:+m[2],a:m[3],k:KOF(m[3],m[1])}};
 const walk=it=>{const {a,b,n,k}=info(it);return[B(`There are ${k} ${b} in 1 ${SING[a]}. So ${n} ${a} is ${n} lots of ${k}: ${n} × ${k}.${k===60?' Careful: it is 60, not 100.':''}`),B(mulHow(n,k)),RV(`${mulDone(n,k)} There are ${n*k} ${b} in ${n} ${a}.`)]};
 fix('Hours, minutes and seconds',{lesson:lesson('L:f-ti:Hours, minutes and seconds',[B('To change a bigger unit of time into a smaller one, multiply by how many of the small unit fit in one big one.'),
   B('Know the facts: 60 seconds in a minute, 60 minutes in an hour, 24 hours in a day, 7 days in a week, 12 months in a year.',chips(['60 seconds = 1 minute','60 minutes = 1 hour','24 hours = 1 day','7 days = 1 week','12 months = 1 year'])),
   B('How many minutes are in 4 hours? 4 × 60. Multiply by 6, then by 10: 4 × 6 = 24, so 4 × 60 = 240 minutes.'),
   B('How many hours are in 5 days? 5 × 24. Split 24 into 20 and 4: 5 × 20 = 100 and 5 × 4 = 20. 100 + 20 = 120 hours.')],walk,
   {bad:e=>['240','120'].includes(String(e.ans)),ask:e=>ln(e)}),walk,
  cue:it=>{const {a,b}=info(it);return`How many ${b} are in 1 ${SING[a]}? Multiply by that.`},
  why:mc([['Why do we multiply to change hours into minutes?','Each hour is 60 minutes, so there are more minutes than hours',['Minutes are bigger than hours','We always add when we change units'],'One hour is 60 minutes, so every hour gives 60 minutes: multiply by 60.'],
   ['How many seconds are in 2 minutes?','120',['200','60'],'1 minute is 60 seconds, not 100. 2 × 60 = 120.'],
   ['Sam says 3 hours is 300 minutes. What went wrong?','Sam used 100 minutes in an hour, not 60',['Nothing: 300 is right','Sam should have added 3 and 60'],'An hour is 60 minutes, so 3 hours is 3 × 60 = 180 minutes.']])});}

/* ======================= Timetables (Year 5) ======================= */
{const hm=x=>`${pad(Math.floor(x/60))}:${pad(x%60)}`;
 const info=it=>{const rows=[...String(it.scene||'').matchAll(/<td[^>]*>([A-Za-z]+)<\/td><td[^>]*>(\d\d):(\d\d)<\/td>/g)].map(m=>[m[1],+m[2]*60+ +m[3]]);const mm=bg(it).match(/(\w+) to (\w+)/);return{r1:mm&&rows.find(r=>r[0]===mm[1]),r2:mm&&rows.find(r=>r[0]===mm[2])}};
 const jumps=(a,b)=>{const nh=Math.ceil(a/60)*60;if(b<=nh||(a%60===0&&b<a+60))return[[a,b]];const j=[];let c=a;if(a%60){j.push([a,nh]);c=nh}while(c+60<=b){j.push([c,c+60]);c+=60}if(c<b)j.push([c,b]);return j};
 const walk=it=>{const {r1,r2}=info(it);if(!r1||!r2)return[B('Find the two stations in the timetable and read both times.'),B("Count on from the first time to the next o'clock, then on to the second time."),RV(`The journey takes ${A(it)}.`)];
  const J=jumps(r1[1],r2[1]);const one=J.length===1;const sameHr=one&&Math.floor(r1[1]/60)===Math.floor((r2[1]-1)/60);
  return[B(`${r1[0]}: the train leaves at ${hm(r1[1])}. ${r2[0]}: it gets there at ${hm(r2[1])}.`,sc(it)),
   B(one?(r2[1]%60?`Both times are in the same hour, so take away the minutes: ${r2[1]%60} − ${r1[1]%60}.`:`Count on from ${hm(r1[1])} to ${hm(r2[1])}, the next o'clock.`):`Count on in jumps: ${J.map(x=>`${hm(x[0])} to ${hm(x[1])}`).join(', then ')}. Work out each jump, then add them.`),
   RV(one?(r2[1]%60?`${r2[1]%60} − ${r1[1]%60} = ${r2[1]-r1[1]}. The journey takes ${A(it)}.`:`${hm(r1[1])} to ${hm(r2[1])} is ${r2[1]-r1[1]} minutes. The journey takes ${A(it)}.`):`${J.map(x=>`${hm(x[0])} to ${hm(x[1])} is ${x[1]-x[0]} minute${x[1]-x[0]===1?'':'s'}`).join('. ')}. ${J.map(x=>x[1]-x[0]).join(' + ')} = ${r2[1]-r1[1]}. The journey takes ${A(it)}.`)]};
 const tSpot=()=>{const m1=rnd(40,55),b=rnd(5,25),t1=`07:${pad(m1)}`,t2=`08:${pad(b)}`,w=60-m1+10;return spot(`A train leaves at ${t1} and arrives at ${t2}. How long is the journey?`,[`Count on from ${t1} to 08:00: ${w} minutes.`,`Count on from 08:00 to ${t2}: ${b} minutes.`,`${w} + ${b} = ${w+b} minutes.`],0,`Step 1 should say ${t1} to 08:00 is ${60-m1} minutes, so the journey takes ${60-m1+b} minutes.`)};
 fix('Timetables',{lesson:lesson('L:f-ti:Timetables',[B('Find the station you leave from and read its time. Then find the station you arrive at and read its time.'),
   B("Count on from the first time to the next o'clock. Then count on to the second time. Add the jumps."),
   B('Leaves 10:42, arrives 11:16. 10:42 to 11:00 is 18 minutes. 11:00 to 11:16 is 16 minutes. 18 + 16 = 34 minutes.',chips(['10:42 → 11:00: 18 minutes','11:00 → 11:16: 16 minutes','18 + 16 = 34'])),
   B('If both times are in the same hour, just take away the minutes: 10:12 to 10:47 is 47 − 12 = 35 minutes.')],walk,
   {ask:e=>ln(e),html:e=>sc(e)}),walk,
  cue:"Read both times. Count on to the next o'clock, then on to the arrival time, and add the jumps.",
  why:[...mc([['Why can you not just take away 07:50 from 08:10 like ordinary numbers?','An hour has 60 minutes, not 100',['You can: the answer is 60 minutes','Times can never be taken away'],'As plain numbers 810 − 750 = 60, but 07:50 to 08:00 is 10 minutes and 08:00 to 08:10 is 10 more: 20 minutes. Hours have 60 minutes, not 100.'],
   ['A train leaves at 09:48 and arrives at 10:05. How long is the journey?','17 minutes',['57 minutes','43 minutes'],'09:48 to 10:00 is 12 minutes. 10:00 to 10:05 is 5 more. 12 + 5 = 17 minutes.']]),tSpot]});}

/* ======================= Converting units of time (Year 5) ======================= */
{const info=it=>{const L=ln(it);let m=L.match(/How many (\w+) are in (\d+) (\w+)\?/);if(m)return{down:1,b:m[1],n:+m[2],a:m[3],k:KOF(m[3],m[1])};m=L.match(/How many (\w+) is (\d+) (\w+)\?/);return{down:0,a:m[1],N:+m[2],b:m[3],k:KOF(m[1],m[3])}};
 const divHow=(N0,k)=>k===60?`To divide by 60, first divide by 6, then make the answer ten times smaller. What is ${N0} ÷ 6?`:(k===24?`Think: how many 24s make ${N0}? Count up in 24s until you reach ${N0}.`:`Think: how many ${k}s make ${N0}? Use your ${k} times table.`);
 const walk=it=>{const i=info(it);if(i.down)return[B(`There are ${i.k} ${i.b} in 1 ${SING[i.a]}. ${cap(i.a)} to ${i.b} is a big unit to a small unit, so multiply: ${i.n} × ${i.k}. There will be more ${i.b} than ${i.a}.`),B(mulHow(i.n,i.k)),RV(`${mulDone(i.n,i.k)} So there are ${i.n*i.k} ${i.b} in ${i.n} ${i.a}.`)];
  const n=i.N/i.k;return[B(`There are ${i.k} ${i.b} in 1 ${SING[i.a]}. ${cap(i.b)} to ${i.a} is a small unit to a big unit, so divide: ${i.N} ÷ ${i.k}. There will be fewer ${i.a} than ${i.b}.`),B(divHow(i.N,i.k)),
   RV(`${i.k===60?`${i.N} ÷ 6 = ${i.N/6}, and ten times smaller is ${n}. So ${i.N} ÷ 60 = ${n}.`:`${i.k} × ${n} = ${i.N}, so ${i.N} ÷ ${i.k} = ${n}.`} So ${i.N} ${i.b} is ${n} ${n===1?SING[i.a]:i.a}.`)]};
 const cSpot=()=>{const n=rnd(2,9),N0=n*60;return spot(`How many hours is ${N0} minutes?`,['There are 60 minutes in 1 hour.','Minutes to hours is a small unit to a big unit, so multiply.',`${N0} × 60 = ${(N0*60).toLocaleString('en-GB')}, so it is ${(N0*60).toLocaleString('en-GB')} hours.`],1,`A small unit to a big unit means divide: ${N0} ÷ 60 = ${n}, so it is ${n} hours.`)};
 fix('Converting units of time',{lesson:lesson('L:f-ti:Converting units of time',[B('Big unit to small unit: multiply, because there will be more of the small unit.'),
   B('Small unit to big unit: divide, because there will be fewer of the big unit.',chips(['hours → minutes: × 60','minutes → hours: ÷ 60'])),
   B('How many minutes are in 7 hours? Big to small, so multiply: 7 × 6 = 42, so 7 × 60 = 420 minutes.'),
   B('How many weeks is 56 days? Small to big, so divide: 7 × 8 = 56, so 56 ÷ 7 = 8 weeks.')],walk,
   {bad:e=>String(e.ans)==='420'||/56 days/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:'Big unit to small unit: multiply. Small unit to big unit: divide.',
  why:[...mc([['Why do we divide to change minutes into hours?','Every 60 minutes make 1 hour, so there are fewer hours',['Hours are smaller than minutes','Dividing always makes a number bigger'],'An hour is a bigger unit. Each group of 60 minutes makes 1 hour, so divide by 60.'],
   ['Is a year exactly 52 weeks?','No: a year is 52 weeks and 1 or 2 days',['Yes, exactly 52 weeks','No: a year is 50 weeks'],'52 × 7 = 364 days, but a year has 365 days, or 366 in a leap year.'],
   ['How many seconds are in 3 minutes?','180',['300','18'],'1 minute is 60 seconds. 3 × 60 = 180.']]),cSpot]});}

/* ======================= SHAPES (f-sh) ======================= */
const svgS=(w,h,inner,px=110)=>`<svg viewBox="0 0 ${w} ${h}" width="${px}" style="max-width:100%">${inner}</svg>`;
const poly=(k,c)=>svgS(160,160,k===0?`<circle cx="80" cy="80" r="62" fill="${c}" stroke="#fff" stroke-width="4"/>`:`<polygon points="${Array.from({length:k},(_,i)=>{const a=i/k*2*Math.PI-Math.PI/2;return `${(80+66*Math.cos(a)).toFixed(1)},${(80+66*Math.sin(a)+(k===3?10:0)).toFixed(1)}`}).join(' ')}" fill="${c}" stroke="#fff" stroke-width="4"/>`);
const rectS=(w,h,c)=>svgS(160,160,`<rect x="${80-w/2}" y="${80-h/2}" width="${w}" height="${h}" fill="${c}" stroke="#fff" stroke-width="4"/>`);
const art=w=>/^[aeiou]/i.test(w)?'an':'a';

/* ---------- Flat shapes (Reception) ---------- */
{const SH2={circle:'It is round all the way round: no straight sides and no corners.',triangle:'It has 3 straight sides: 1, 2, 3.',square:'It has 4 straight sides, and they are all the same length.',rectangle:'It has 4 straight sides: 2 long sides and 2 short sides.'};
 const walk=it=>{const a=A(it);return[B('Look at the shape. Is it round, or does it have straight sides?',sc(it)),
   B('Put your finger on one side and count each straight side once as you go round. If there are 4, look again: are they all the same length, or are 2 long and 2 short?'),
   RV(`${SH2[a]||''} So it is ${art(a)} ${a}.`,sc(it))]};
 fix('Flat shapes',{lesson:lesson('L:f-sh:Flat shapes',[B('Every flat shape has a name. To find it, look at its edge: is it round, or does it have straight sides?',`<div class="tv-row">${poly(0,'#ff6b6b')}${poly(3,'#ff9f43')}${rectS(104,104,'#ffd23d')}${rectS(132,72,'#5fd36b')}</div>`),
   B('Put your finger on one side and touch each straight side once as you count. 3 sides: a triangle. 4 sides: a square or a rectangle. Round with no straight sides: a circle.'),
   B('A square has 4 sides that are all the same length. A rectangle like a door has 4 sides too: 2 long sides and 2 short sides.',`<div class="tv-row">${rectS(104,104,'#ffd23d')}${rectS(132,72,'#5fd36b')}</div>`)],walk,
   {ask:()=>'What shape is this? You choose!',html:e=>sc(e)}),walk,
  cue:'Round, or straight sides? Count the sides. 4 sides: are they all the same length?',
  why:mc([['Why is a circle not a triangle?','A circle is round, with no straight sides',['A circle is bigger','A circle is a different colour'],'A triangle has 3 straight sides. A circle is round all the way round, with no straight sides at all.'],
   ['Why do we touch each side once as we count?','So we do not miss one or count one twice',['To make the shape bigger','Because the sides move'],'Start with your finger on one side and touch each side once as you go round. Then every side is counted just once.'],
   ['What makes a square different from a long rectangle like a door?','All 4 sides of a square are the same length',['A square has 3 sides','A square is round'],"Both have 4 straight sides. A square's sides are all the same length. A door shape has 2 long sides and 2 short sides."]])},'f-sh');}

/* ---------- Position words (Reception) ---------- */
{const POSR={on:'It is sitting on the top of the THING.',under:'It is underneath the THING, lower down, with the THING over it.','next to':'It is at the side of the THING, beside it.',in:'It is inside the THING: the sides of the THING are all round it.',behind:'Part of it is hidden, because the THING is in front of it, covering it up.','in front of':'It is nearer to us, and it covers part of the THING.'};
 const parts=it=>{const L=ln(it);return{an:(L.match(/Where is the (.+?)\?/)||[])[1]||'animal',th:(L.match(/Look at the (\w+)/)||[])[1]||'box'}};
 const walk=it=>{const {an,th}=parts(it),w=String(it.ans);return[B(`Find the ${an}. Then find the ${th}.`,sc(it)),
   B(`Is the ${an} on top, underneath, beside, inside, behind or in front? If the ${th} hides part of the ${an}, it is behind. If the ${an} covers part of the ${th}, it is in front.`),
   RV(`${(POSR[w]||'').split('THING').join(th)} So the ${an} is ${w} the ${th}.`,sc(it))]};
 const exPic=()=>typeof posSvg==='function'?dark(`<div class="fscene">${posSvg('behind','cat','box')}</div>`):'';
 fix('Position words',{lesson:ex=>lesson('L:f-sh:Position words',[B('Position words tell us where something is: on, under, next to, in, behind, in front of.',chips(['on','under','next to','in','behind','in front of'])),
   B('Look for anything hidden. Here the box hides part of the cat, so the cat is behind the box. If the cat covered part of the box, it would be in front of it.',exPic())],walk,
   {bad:e=>String(e.ans)==='behind',ask:e=>`${bg(e)} You choose!`,html:e=>sc(e)})(ex),walk,
  cue:it=>{const {an,th}=parts(it);return`Find the ${an} and the ${th}. Is it on top, underneath, beside, inside, behind or in front?`},
  why:mc([['How do you know a cat is behind a box?','The box hides part of the cat',['The cat is bigger','The cat is on top'],'When something is behind, the thing in front covers part of it, so we cannot see all of it.'],
   ['The cat is sitting on top of the table. Where is it?','On the table',['Under the table','In the table'],'On means sitting on the top of something.'],
   ['Which word means the opposite of on top?','Under',['Next to','Behind'],'On top is higher up. Under is lower down, underneath.']])},'f-sh');}

/* ---------- Solid shapes (Year 1) ---------- */
{const SOL={cube:'All its faces are flat squares, like a dice.',cuboid:'All its faces are flat, and some are long rectangles, like a box.',sphere:'It is curved all over, like a ball, with no flat faces.',cylinder:'It has two flat circles at the ends and a curved side, like a tin of beans.',cone:'It has one flat circle at the bottom and a curved side going up to a point.','square-based pyramid':'It has a square at the bottom and four triangles meeting at a point.'};
 const s3=n=>typeof shape3==='function'?`<div style="display:inline-block;width:96px;text-align:center;color:#fff;font-size:16px">${shape3(n)}<br>${n.replace('square-based ','')}</div>`:n;
 const walk=it=>{const a=A(it);return[B('Look at the shape. Are its faces flat, curved, or some of each?',sc(it)),
   B('Does it have a point? If all its faces are flat, are they all squares, or are some of them long rectangles?'),
   RV(`${SOL[a]||''} So it is ${art(a)} ${a}.`,sc(it))]};
 fix('Solid shapes',{lesson:ex=>lesson('L:f-sh:Solid shapes',[B('Solid shapes are 3D: you can pick them up. To name one, look at its faces. Are they flat or curved? Is there a point?'),
   B('Curved all over: a sphere, like a ball. Two flat circles and a curved side: a cylinder, like a tin. One flat circle and a point: a cone.',dark(`<div class="tv-row">${['sphere','cylinder','cone'].map(s3).join('')}</div>`)),
   B('All flat faces, all squares: a cube, like a dice. All flat, some long rectangles: a cuboid, like a box. A square at the bottom and triangles meeting at a point: a square-based pyramid.',dark(`<div class="tv-row">${['cube','cuboid','square-based pyramid'].map(s3).join('')}</div>`))],walk,
   {ask:()=>'What shape is this? You choose!',html:e=>sc(e)})(ex),walk,
  cue:'Flat faces or curved? Is there a point? Are all the faces squares?',
  why:mc([['Why can a ball roll in every direction?','It is curved all over',['It has flat faces','It has a point'],'A sphere has no flat faces: it is curved all over, so it rolls whichever way you push it.'],
   ["What is the difference between a cube and a cuboid?","A cube's faces are all squares",['A cube is round','A cuboid has no faces'],'Both have 6 flat faces. On a cube they are all squares. A cuboid has some long rectangles.'],
   ['Which shape has a point at the top and a circle at the bottom?','A cone',['A cylinder','A cube'],'A cone has one flat circle and a curved side that goes up to a point.']])},'f-sh');}
})();
