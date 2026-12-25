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
{const SEQWHY={'an egg':'A chick grows inside the egg and hatches out. Then it grows up into a hen.','a seed':'The seed goes in the ground. A shoot grows from it. Then the sunflower opens.','wake up':'You wake up. Then you eat breakfast. Then you go to school.','eggs':'You crack the eggs. You mix them. Then you bake the cake.','snow falls':'Snow falls. You build a snowman from the snow. Then the snowman melts.','socks on':'Your shoes go on over your socks. When your shoes are on, you can run outside.','a little shoot':'A little shoot grows into a big tree. Then apples grow on the tree.','a balloon':'You blow the balloon up. Only then can it pop.','dark clouds come':'Dark clouds come. Rain falls. Then you see a rainbow.','sunrise':'The sun comes up. Then it is midday. Then it is night.','wheat':'Flour from wheat is made into bread. Then the bread is made into a sandwich.','a baby':'A baby grows into a child. A child grows into a grown-up.','write a letter':'You write the letter. You post it. Then it gets there.','run the bath':'You run the bath. You wash. Then you are cosy and clean.','a caterpillar':'A caterpillar eats leaves to grow. Then it turns into a butterfly.'};
 const parts=it=>{const L=ln(it);return{w:(L.match(/What happens (first|next|last)\?/)||[])[1]||'first',seq:L.split('. What happens')[0].split(', ')}};
 const pics=it=>dark(`<div class="tv-row">${(it.ch||[]).map(c=>`<div style="text-align:center;font-size:20px;color:#fff;margin:0 8px">${c.h}<br>${T.esc(c.s)}</div>`).join('')}</div>`);
 const MEAN={first:'First means at the very start, before the others.',next:'Next means in the middle: after the first one and before the last one.',last:'Last means at the very end.'};
 const ASK={first:'Look at each picture. Which one is the start?',next:'Find the start. Find the end. Next is the one in the middle.',last:'Look at each picture. Which one is the end?'};
 const walk=it=>{const {w,seq}=parts(it);return[B(`What happens ${w}? ${MEAN[w]}`,pics(it)),B(ASK[w]),RV(`${SEQWHY[seq[0]]||`${cap(seq[0])}, then ${seq[1]}, then ${seq[2]}.`} The ${w} one is: ${A(it)}.`,pics(it))]};
 fix('First, next, last',{lesson:lesson('L:f-ti:First, next, last',[B('First is the start. Next is the middle. Last is the end.'),
   B('First, plant a seed. Next, a shoot grows. Last, a flower opens.',chips(['🌰 first','🌱 next','🌷 last']))],walk,
   {bad:e=>/seed/.test(ln(e)),ask:e=>ln(e),opt:c=>`${c.h} ${T.esc(c.s)}`}),walk,
  cue:it=>({first:'First means at the very start. Which one has to happen before the others?',next:'Next is in the middle: after the first one, before the last one.',last:'Last means at the very end. Which one happens after all the others?'})[parts(it).w],
  why:mc([['What do you put on first?','Socks',['Shoes'],'Shoes go over your socks. So socks go on first.'],
   ['What comes first?','Build a snowman',['The snowman melts'],'First you build it. Last it melts.'],
   ['What comes first?','A baby',['A child','A grown-up'],'First you are a baby. Next you are a child. Last you are a grown-up.']])});}

/* ======================= lists that go round: days and months ======================= */
/* first-miss beats for "after X" / "before X" in a list that goes round. They never show the answer. */
const listPre=(list,X,dir,unit,whole)=>{const i=list.indexOf(X),last=list.length-1;
 if(dir==='after'&&i===last)return[B(`${X} is the last ${unit} of the ${whole}.`,chips(['…',...list.slice(last-2,last),`<b>${X}</b>`])),B(`After the last ${unit}, a new ${whole} starts. What is the first ${unit}?`)];
 if(dir==='before'&&i===0)return[B(`${X} is the first ${unit} of the ${whole}. So look at the end.`),B(`Go back round to the end of the ${whole} before. Which is the last ${unit} of the ${whole}?`)];
 if(dir==='after')return[B(`Say the ${unit}s in order. Stop at ${X}.`,chips(list.slice(0,i).concat([`<b>${X}</b>`,'?']))),B(`Which ${unit} do you say straight after ${X}?`)];
 return[B(`Say the ${unit}s in order. Stop at ${X}.`,chips(list.slice(0,i-1).concat(['?',`<b>${X}</b>`]))),B(`Which ${unit} did you say just before ${X}?`)]};
const listRv=(list,X,dir,unit,whole,a,lead)=>{const i=list.indexOf(X),wrap=(dir==='after'&&i===list.length-1)||(dir==='before'&&i===0);
 const why=wrap?(dir==='after'?`After ${X} a new ${whole} starts, so ${a} comes next.`:`The last ${whole} ended with ${a}. So ${a} comes before ${X}.`):(dir==='after'?`${a} comes after ${X}.`:`${a} comes before ${X}.`);
 return RV((lead?lead+' ':'')+why,chips(list.map(x=>x===a?`<b>${x}</b>`:x)))};

/* ======================= Days of the week (Year 1) ======================= */
{const pr=it=>{const m=ln(it).match(/(after|before) (\w+)/i);return{dir:m[1].toLowerCase(),X:m[2]}};
 const walk=it=>{const {dir,X}=pr(it);return[...listPre(DAYS7,X,dir,'day','week'),listRv(DAYS7,X,dir,'day','week',A(it))]};
 fix('Days of the week',{lesson:lesson('L:f-ti:Days of the week',[B('A week has 7 days. They always go in order. After Sunday comes Monday.',chips(DAYS7)),
   B('Say the days: Monday, Tuesday, Wednesday, Thursday. Wednesday comes before Thursday.',chips(['Monday','Tuesday','<b>Wednesday</b>','Thursday']))],walk,
   {bad:e=>/Thursday/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:it=>{const {dir,X}=pr(it);return dir==='before'&&X==='Monday'?'Monday starts the week. Go back round to the end of the week before.':dir==='after'&&X==='Sunday'?'Sunday ends the week. Then a new week starts.':`Say the days in order. Which day comes ${dir==='after'?'straight after':'just before'} ${X}?`},
  why:mc([['What comes after Sunday?','Monday',['Saturday','Sunday'],'Sunday is the last day. Then a new week starts with Monday.'],
   ['How many days are there in a week?','7',['5','10'],'Say the days and count them. There are 7.'],
   ['What is the first day of the school week?','Monday',['Friday','Sunday'],'A new school week starts on Monday.']])});}

/* ======================= Yesterday, today, tomorrow (Year 1) ======================= */
{const ORD=['getting up','breakfast','school starting','lunch','tea time','going to bed'];
 const PART={'getting up':'at the start of the day','breakfast':'after you get up','school starting':'after breakfast','lunch':'in the middle of the day','tea time':'after school','going to bed':'at the end of the day'};
 const kind=it=>{const L=ln(it);const m=L.match(/Today is (\w+)/);if(m)return{day:1,X:m[1],tm:/tomorrow/.test(L)};const p=L.match(/(first in the day|later in the day): (.+) or (.+)\?$/);return{day:0,first:/first/.test(p[1]),a:p[2],b:p[3]}};
 const walk=it=>{const k=kind(it),ans=A(it);
  if(k.day){const dir=k.tm?'after':'before';return[B(`Today is ${k.X}. ${k.tm?'Tomorrow is the next day. So count on one day.':'Yesterday is the day before. So count back one day.'}`),...listPre(DAYS7,k.X,dir,'day','week'),
   listRv(DAYS7,k.X,dir,'day','week',ans,`${k.tm?'Tomorrow will be':'Yesterday was'} ${ans}.`)]}
  return[B('Think about your day. You get up. You go to bed.'),B(`When in your day is ${k.a}? When is ${k.b}? Which one comes ${k.first?'first':'later'}?`),
   RV(`${cap(k.a)} is ${PART[k.a]||'in your day'}. ${cap(k.b)} is ${PART[k.b]||'in your day'}. So it is ${ans}.`,chips(ORD.map(x=>x===ans?`<b>${x}</b>`:x)))]};
 fix('Yesterday, today, tomorrow',{lesson:lesson('L:f-ti:Yesterday, today, tomorrow',[B('Yesterday was the day before today. Tomorrow is the day after today.'),
   B('Today is Tuesday. Yesterday was Monday. Tomorrow is Wednesday.',chips(['Monday: yesterday','<b>Tuesday: today</b>','Wednesday: tomorrow'])),
   B('First you get up. Then you have lunch. Then you go to bed.')],walk,
   {bad:e=>!/Today is/.test(ln(e))||/Tuesday|Monday|Wednesday/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:it=>{const k=kind(it);return k.day?(k.tm?'Tomorrow is the day after today. Count on one day.':'Yesterday was the day before today. Count back one day.'):'Picture your day, from getting up to going to bed.'},
  why:mc([['Today is Friday. What is tomorrow?','Saturday',['Thursday','Sunday'],'Tomorrow is the next day. After Friday comes Saturday.'],
   ['Yesterday was Sunday. What day is it today?','Monday',['Saturday','Sunday'],'Today comes after yesterday. After Sunday comes Monday.'],
   ['Today is Wednesday. What day was yesterday?','Tuesday',['Thursday','Wednesday'],'Yesterday is the day before. Tuesday comes before Wednesday.']])});}

/* ======================= Morning, afternoon, evening (Year 1) ======================= */
{const TODR={'eat breakfast':'You eat breakfast before lunch.','arrive at school':'You arrive at school before lunch.','see the sun come up':'The sun comes up before lunch.','brush your teeth after waking up':'You brush your teeth when you wake up.',"have tea and cake at four o'clock":"Four o'clock is after lunch, before tea time.",'play after lunch':'You play after lunch, before tea time.','have a snack after school':'School ends after lunch. Then you have a snack.','go home from school':'You go home from school after lunch, before tea time.','have a bath before bed':'A bath before bed is after tea, before bedtime.','have a bedtime story':'A bedtime story is after tea.','put your pyjamas on':'You put your pyjamas on after tea, ready for bed.','say goodnight':'You say goodnight after tea.'};
 const EVP={'wake up':'at the start of the day','eat breakfast':'after you wake up','start school':'after breakfast','eat lunch':'in the middle of the day','finish school':'after lunch','eat tea':'after school','have a bath':'before bed','go to bed':'at the end of the day'};
 const kind=it=>{const L=ln(it);const m=L.match(/happens (later|earlier) in the day: (.+), or (.+)\?$/);if(m)return{cmp:1,later:m[1]==='later',a:m[2],b:m[3]};return{cmp:0,t:(L.match(/When do you (.+)\? In the/)||[])[1]||''}};
 const walk=it=>{const k=kind(it),ans=A(it);
  if(k.cmp)return[B(`${k.later?'Later means after.':'Earlier means before.'} When do you ${k.a}? When do you ${k.b}?`),B(`Think about your day. Which one comes ${k.later?'after':'before'} the other?`),
   RV(`You ${k.a} ${EVP[k.a]||'in your day'}. You ${k.b} ${EVP[k.b]||'in your day'}. So it is ${ans}.`)];
  return[B('Morning is before lunch. Afternoon is after lunch. Evening is after tea.',chips(['🌅 morning','☀️ afternoon','🌙 evening'])),B(`When do you ${k.t}? Before lunch, after lunch, or after tea?`),
   RV(`${TODR[k.t]||''} So it is in the ${ans}.`)]};
 fix('Morning, afternoon, evening',{lesson:lesson('L:f-ti:Morning, afternoon, evening',[B('Morning is before lunch. Afternoon is after lunch. Evening is after tea.',chips(['🌅 morning','☀️ afternoon','🌙 evening'])),
   B('You get dressed when you wake up. That is before lunch. So it is morning.'),B('Earlier means before. Later means after. Lunch is earlier than tea time.')],walk,{bad:e=>/lunch|tea/.test(ln(e))&&kind(e).cmp,skip:e=>kind(e).cmp?0:1,ask:e=>ln(e)}),walk,
  cue:it=>kind(it).cmp?`${kind(it).later?'Later means after':'Earlier means before'}. When in your day does each one happen?`:'Before lunch is morning. After lunch is afternoon. After tea is evening.',
  why:mc([['Which part of the day comes first?','The morning',['The evening','The afternoon'],'The day starts with the morning. Then comes the afternoon, and then the evening.'],
   ['You come home from school after lunch, before tea. When is that?','The afternoon',['The morning','The evening'],'After lunch and before tea is the afternoon.'],
   ['What comes straight after the afternoon?','The evening',['The morning','Lunch'],'Morning, then afternoon, then evening.']])});}

/* ======================= Seconds, minutes, hours (Year 1) ======================= */
{const DUR={'blink your eyes':'seconds','clap your hands 3 times':'seconds','jump once':'seconds','say your name':'seconds','sneeze':'seconds','brush your teeth':'minutes','eat a bowl of cereal':'minutes','eat your dinner':'minutes','bake a cake':'minutes','listen to a song':'minutes','sleep at night':'hours','climb a big mountain':'hours','drive a long way':'hours','watch a film':'hours'};
 const UR={seconds:'is quick, like a blink',minutes:'takes a little while',hours:'takes a very long time'};
 const yard=t=>[/blink/.test(t)?'a clap':'a blink',/brush your teeth/.test(t)?'eating your breakfast':'brushing your teeth',/film/.test(t)?'a whole school day':'a film at the cinema'];
 const kind=it=>{const L=ln(it);const m=L.match(/takes (less|more) time: (.+), or (.+)\?$/);if(m)return{cmp:1,quick:m[1]==='less',a:m[2],b:m[3]};return{cmp:0,t:(L.match(/How long does it take to (.+)\? Seconds/)||[])[1]||''}};
 const walk=it=>{const k=kind(it),ans=A(it);
  if(k.cmp){const ua=DUR[k.a],ub=DUR[k.b];const ord=['seconds','minutes','hours'];const lo=ord.indexOf(ua)<ord.indexOf(ub)?ua:ub,hi=lo===ua?ub:ua;
   return[B('For each one, think: does it take seconds, minutes or hours?'),B(`Seconds are short. Minutes are longer. Hours are very long. Which takes ${k.quick?'less':'more'} time?`),
    RV(`One takes ${ua}. One takes ${ub}. So it is ${ans}.`)]}
  const [s,m,h]=yard(k.t);return[B(`Picture yourself doing it: ${ger(k.t)}.`),B(`Is it quick, like ${s}? Is it longer, like ${m}? Is it very long, like ${h}?`),
   RV(`It ${UR[ans]||''}. So it takes ${ans}.`)]};
 fix('Seconds, minutes, hours',{lesson:lesson('L:f-ti:Seconds, minutes, hours',[B('A clap takes a second. Brushing your teeth takes minutes. A school day takes hours.',chips(['👏 seconds','🪥 minutes','🎬 hours'])),
   B('A bath is longer than a clap. It is shorter than a film. So it takes minutes.'),B('A night\'s sleep is lots and lots of hours.')],walk,
   {bad:e=>/blink|clap|brush your teeth|film|sleep/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:it=>{const k=kind(it);if(k.cmp)return'Is each one seconds, minutes or hours? Hours are the longest, seconds the shortest.';const [s,m,h]=yard(k.t);return`Is it quick, like ${s}? Or longer, like ${m}? Or very long, like ${h}?`},
  why:mc([['Which is the longest?','An hour',['A minute','A second'],'Lots of minutes make one hour. So an hour is the longest.'],
   ['You sleep all night. Does that take seconds or hours?','Hours',['Seconds'],'You sleep for a very long time. So it takes hours.'],
   ['Which takes about a second?','A clap',['A film','A school day'],'A clap is very quick.']])});}

/* ======================= reading a clock ======================= */
const tp=it=>T.parseTime(A(it))||T.parseTime(D(it));
/* method beats for reading THIS clock: they stop before the answer; the last beat reveals it */
const clockWalk=(it,o={})=>{const t=tp(it);if(!t)return[B('Look at the long hand first. It tells the minutes.',sc(it)),B('Now the short hand. It tells the hour.'),RVA(it,`It is ${D(it)}.`)];
 const h=t.h,m=t.m,nx=h%12+1,d=D(it);const pic=o.pic||sc(it);const nm=o.nm||(x=>x);const tag=x=>o.nm?` (${x})`:'';
 if(m===0)return[B(`Look at the long hand first. It points straight up to ${nm(12)}, so it is o'clock.`,pic),
  B(h===12?'Now the short hand. Look carefully. Which number is it on?':`Now the short hand. Which number is it on? The long hand is on ${nm(12)}.`),
  RVA(it,`The short hand is on ${nm(h)}${tag(h)}. So it is ${d}.`)];
 if(m===30)return[B(`The long hand points down to ${nm(6)}. So it is half past.`,pic),
  B('Now the short hand. Which number has it just gone past?'),
  RVA(it,`The short hand has gone past ${nm(h)}${tag(h)}. So it is ${d}.`)];
 if(m===15)return[B(`Look at the long hand first. It points to ${nm(3)}: a quarter of the way round, so it is quarter past.`,pic),
  B('Look at the short hand. Which number has it just gone past?'),
  RVA(it,`The short hand has gone past ${nm(h)}${tag(h)}. So it is ${d}.`)];
 if(m===45)return[B(`The long hand points to ${nm(9)}. So it is quarter to.`,pic),
  B('Look at the short hand. Which number is it nearly at?'),
  RVA(it,`The short hand is nearly at ${nm(nx)}${tag(nx)}. So it is ${d}.`)];
 const past=m<30,mins=past?m:60-m,k=Math.floor(mins/5),r=mins%5;const cnt=[...Array(k)].map((_,i)=>5*(i+1)).concat([...Array(r)].map((_,i)=>5*k+i+1));
 const side=past?'The long hand is on the right side. So it is minutes past.':'The long hand is on the left side. So it is minutes to.';
 const how=past?(r?'Count in fives from 12, one five for each number. Stop before you pass the long hand. Then count on the little marks.':'Start at 12. Count in fives, round to the long hand.')
  :(r?'Count back from 12, the other way round. Count in fives. Stop before you pass the long hand. Then count on the little marks.':'Count backwards from 12, the other way round, in fives: one five for each number, until you reach the long hand.');
 const hr=past?'Then the short hand: which number has it just gone past? That is the hour.':'Then the short hand: which number is it coming up to? For minutes to, that is the hour.';
 return[B(side,pic),B(how),B(hr),RVA(it,`${past?'Count':'Count back'}: ${cnt.join(', ')}. The short hand is ${past?`just past ${h}`:`nearly at ${nx}`}. So it is ${d}.`)]};
const clk=(h,m,o)=>V.clock(h,m,o);

/* ======================= O'clock (Year 1) ======================= */
{const walk=it=>clockWalk(it);
 fix("O'clock",{lesson:lesson("L:f-ti:O'clock",[B('A clock has two hands. The long hand shows the minutes. The short hand shows the hour.'),
   B("The long hand points up to 12. That means o'clock. The short hand tells the hour.",clk(3,0)),
   B("The long hand is on 12. The short hand is on 3. It is 3 o'clock.")],walk,
   {bad:e=>{const t=tp(e);return !t||t.h===3},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:"Long hand on 12 means o'clock. Which number is the short hand pointing at?",
  why:mc([['Which hand shows the hour?','The short hand',['The long hand','Both hands'],'The short hand is for hours. The long hand is for minutes.'],
   ["It is 5 o'clock. Where is the long hand?",'On 12',['On 6','On 5'],"At o'clock, the long hand points up to 12."],
   ['The short hand is on 4. The long hand is on 12. What time is it?',"4 o'clock",["12 o'clock",'Half past 4'],"The short hand says 4. The long hand says o'clock."]])});}

/* ======================= Half past (Year 1) ======================= */
{const walk=it=>clockWalk(it);
 fix('Half past',{lesson:lesson('L:f-ti:Half past',[B('The long hand points down to 6. That means half past. It has gone halfway round.'),
   B('The short hand is between two numbers. Look for the one it has gone past.',clk(4,30)),
   B('The long hand is on 6. The short hand is past 4. So it is half past 4.'),
   B("If the long hand is on 12, it is o'clock.")],walk,
   {bad:e=>{const t=tp(e);return !t||t.m!==30||t.h===4},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:"Is the long hand on 12 or 6? Then look at the short hand.",
  why:mc([['It is half past 3. Which number has the short hand just gone past?','3',['4','6'],'It has gone past 3. It is on its way to 4.'],
   ['It is half past. Where is the long hand?','On 6',['On 12','On 3'],'The long hand is halfway round. So it is on 6.'],
   ['At half past, how far round has the long hand gone?','Halfway',['All the way','Not at all'],'It goes from 12 down to 6. That is halfway round.']])});}

/* ======================= Set the clock (Year 1) and Set the clock to 5 minutes (Year 2): the clock game guides her itself ======================= */
const setX=it=>ln(it).replace('Make the clock say ','').replace(/\.$/,'');
/* her two taps, the same as the clock game: where the long hand goes, then the short hand */
const tapSet=(ex,longOpts)=>{const {h,m}=ex.clk;const X=setX(ex);const mp=m===0?12:m/5;const lo=longOpts(mp);const so=shuf([h,h%12+1,(h+10)%12+1]);const q1=`Make the clock say ${X}. Where does the long hand go?`;
 const q2=m===0?'Now the short hand. Which number does it point at?':'Now the short hand. Which number has it just gone past?';
 return[{text:q1,say:sayify(q1),html:V.big(X),tap:{opts:lo.map(String),ans:lo.indexOf(mp),no:'Not that one. Past or to? Count in fives from 12.'}},
  {text:q2,say:q2,html:V.big(X),tap:{opts:so.map(String),ans:so.indexOf(h),no:'Not that one. Look at the hour in the time.'}}]};
{const walk=it=>{const {h,m}=it.clk||{h:12,m:0};const X=setX(it);return[B(`${cap(X)}: is it o'clock or half past? That tells you where the long hand goes.`),B("Now the short hand. At o'clock, put it on the hour. At half past, put it just after."),
  RV(`The long hand goes ${m?'down to 6':'up to 12'}. The short hand goes ${m?`just past ${h}`:`on ${h}`}.`,clk(h,m))]};
 fix('Set the clock',{lesson:lesson('L:f-ti:Set the clock',[B("Put the long hand first. O'clock is up to 12. Half past is down to 6."),
   B("Then put the short hand. At o'clock, it is on the hour. At half past, just after."),
   B('Half past 2: long hand down to 6. Short hand halfway between 2 and 3.',clk(2,30))],()=>[],{bad:e=>!e.clk||(e.clk.h===2&&e.clk.m===30),tap:ex=>tapSet(ex,()=>[12,6,3])}),
  walk,ans:it=>setX(it),
  cue:"Long hand first: 12 for o'clock, 6 for half past. Then the short hand.",
  why:mc([['Set half past 7. Where does the long hand go?','On 6',['On 12','On 7'],'At half past, the long hand goes down to 6.'],
   ["Set 9 o'clock. Where does the short hand go?",'On 9',['On 6','On 12'],"At o'clock, the short hand is on the hour."],
   ['It is half past 2. Is the short hand just past 2?','Yes',['No'],"The short hand moves too. It goes from 2 to 3."]])});}
{const walk=it=>{const {h,m}=it.clk||{h:12,m:0};const X=setX(it);const past=m<=30;const mp=m===0?12:m/5;
  return[B(`${cap(X)}. ${m===0?"It is o'clock. So the long hand goes up to 12.":past?'It is past. Count on in fives from 12.':'It is to. Count back in fives from 12.'}`),
   B(m===0?'Now the short hand. Put it on the hour.':past?'Now the short hand. Put it just past the hour.':'Now the short hand. It is not there yet. Put it just before the hour.'),
   RV(`The long hand is on ${mp}. The short hand is ${m===0?`on ${h}`:`just past ${h}`}. Now it is ${X}.`,clk(h,m))]};
 fix('Set the clock to 5 minutes',{lesson:lesson('L:f-ti:Set the clock to 5 minutes',[B('To set the clock, find where the long hand goes first. Is the time past or to?'),
   B('For past, count on in fives from 12. For to, count back in fives from 12.'),
   B('20 to 1. Count back: 5, 10, 15, 20. The long hand goes on 8. The short hand is nearly at 1.',clk(12,40)),
   B("You know these ones. The long hand goes on 12, 3, 6 or 9.")],()=>[],
   {bad:e=>!e.clk||e.clk.m===0||(e.clk.h===12&&e.clk.m===40),tap:ex=>tapSet(ex,mp=>shuf([...new Set([mp,(12-mp)||12,mp%12+1,(mp+5)%12+1])].slice(0,3)))}),
  walk,ans:it=>setX(it),
  cue:"Past or to? Count in fives from 12 to find the long hand's number. Then the short hand.",
  why:mc([['Set 20 to 4. Do we count on or back from 12?','Count back',['Count on'],'It is to, so count back: 5, 10, 15, 20. That is number 8.'],
   ['Set 10 past 3. Where does the long hand go?','On 2',['On 10','On 5'],'Count in fives from 12: 5, 10. That is number 2.'],
   ['It is 25 to 8. Is it 8 o\'clock yet?',"No",["Yes"],"It is before 8. So the short hand has not got to 8."]])});}

/* ======================= Months of the year (Year 1) ======================= */
{const X=it=>(ln(it).match(/after (\w+)/)||[])[1];
 const walk=it=>[...listPre(MON12,X(it),'after','month','year'),listRv(MON12,X(it),'after','month','year',A(it))];
 fix('Months of the year',{lesson:lesson('L:f-ti:Months of the year',[B('A year has 12 months. They go in order. After December comes January.',chips(MON12)),
   B('Which month comes after April? Say them in order: January, February, March, April. The next one is May.',chips(['January','February','March','April','<b>May</b>']))],walk,
   {bad:e=>/April/.test(ln(e)),ask:e=>ln(e)}),walk,
  cue:it=>X(it)==='December'?'December is the last month. Then a new year starts.':`Say the months in order from January. Which comes straight after ${X(it)}?`,
  why:mc([['What comes after December?','January',['November','December again'],'December is the last month. Then a new year starts with January.'],
   ['How many months are there in a year?','12',['7','10'],'January to December: count them and there are 12.'],
   ['Which month comes before March?','February',['April','May'],'January, February, March: February comes just before March.']])});}

/* ======================= Quarter past and quarter to (Year 2) ======================= */
{const walk=it=>clockWalk(it);
 fix('Quarter past and quarter to',{lesson:lesson('L:f-ti:Quarter past and quarter to',[B("12 is o'clock. 3 is quarter past. 6 is half past. 9 is quarter to.",chips(["12: o'clock",'3: quarter past','6: half past','9: quarter to'])),
   B('Past: look at the number the short hand has gone past. To: look at the next number.'),
   B('The long hand is on 9. That is quarter to. The short hand is nearly at 5.',clk(4,45))],walk,
   {bad:e=>{const t=tp(e);return !t||(t.m!==15&&t.m!==45)||(t.m===45&&t.h===4)},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:'Long hand on 3: quarter past. On 9: quarter to the next hour. Then find the short hand.',
  why:mc([['It is quarter past. Where is the long hand?','On 3',['On 6',"On 9"],'3 is a quarter of the way round.'],
   ['It is quarter to 5. Which number is the short hand nearly at?',"5",['3',"9"],"It is nearly 5 o'clock. So the short hand is nearly at 5."],
   ['It is half past 3. Which number has the short hand just gone past?','3',['4','6'],'It has gone past 3. It is on its way to 4.']])});}

/* ======================= Five minutes (Year 2) ======================= */
{const walk=it=>clockWalk(it);
 fix('Five minutes',{lesson:lesson('L:f-ti:Five minutes',[B('Each number is 5 minutes for the long hand. Count from 12: 5, 10, 15.'),
   B('The right side is past. Count: 5, 10, 15, 20. The short hand is past 7. So it is 20 past 7.',clk(7,20)),
   B('The left side is to. Count back: 5, 10, 15, 20. The short hand is nearly at 11. So it is 20 to 11.',clk(10,40))],walk,
   {bad:e=>{const t=tp(e);return !t||t.m%15===0||['20 past 7','20 to 11'].includes(D(e))},ask:()=>'So what time is it? You choose!',html:e=>sc(e)}),walk,
  cue:'Right side: count in fives from 12 for minutes past. Left side: count back from 12 for minutes to.',
  why:mc([['The long hand goes from 12 to 1. How many minutes is that?','5',['1','12'],'Each number is 5 minutes. We count in fives.'],
   ['The long hand is on 8. Is it past or to?','To',['Past'],'8 is on the left side. The left side is to.'],
   ['It is quarter past. Where is the long hand?','On 3',['On 6',"On 9"],'Count: 5, 10, 15. That is 3 numbers. So it is on 3.']])});}

/* ======================= Time facts (Year 2) ======================= */
{const fact=it=>{const L=ln(it);return /minutes in an hour/.test(L)?'mh':/hours in a day/.test(L)?'hd':/days in a week/.test(L)?'dw':/half an hour/.test(L)?'hh':/quarter of an hour/.test(L)?'qh':/months/.test(L)?'my':'?'};
 const F={mh:['In one hour, the long hand goes all the way round.','Each number is 5 minutes. Count in fives, all the way round.','5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60. There are 60 minutes in an hour.','The long hand goes once round in an hour: 12 numbers, 5 minutes each. Count in fives.'],
  hd:['A day and a night together make one whole day.','The short hand goes round two times in a day. Each time is 12 hours. What is 12 + 12?','12 + 12 = 24. There are 24 hours in a day.','The short hand goes round twice in a day: midnight to midday, then midday to midnight.'],
  dw:['Say the days of the week in order.','Say the days. Put up a finger for each one. How many fingers?','Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday: 7 days in a week.','Say the days. Count them on your fingers.'],
  hh:['In half an hour, it goes from 12 to 6.','Count in fives, from 1 to 6.','5, 10, 15, 20, 25, 30. There are 30 minutes in half an hour: half of 60.','Half an hour: the long hand goes from 12 to 6. Count in fives.'],
  qh:['In a quarter of an hour, it goes from 12 to 3.','Count in fives, from 1 to 3.','5, 10, 15. There are 15 minutes in a quarter of an hour.','A quarter of an hour: the long hand goes from 12 to 3. Count in fives.'],
  my:['Say the months of the year in order, starting with January.','Say the months. Count them on your fingers.','Say all the months, from January to December. There are 12.','Say the months from January to December and count them.']};
 const walk=it=>{const f=F[fact(it)];if(!f)return[B('Think of the clock. Or say the list and count.'),B('Count it carefully.'),RV(`It is ${A(it)}.`)];return[B(f[0]),B(f[1]),RV(f[2])]};
 fix('Time facts',{lesson:lesson('L:f-ti:Time facts',[B('Think of the clock. Or say the days and count them.'),
   B('Half an hour goes from 12 to 6. Count: 5, 10, 15, 20, 25, 30. So 30 minutes.',clk(12,30)),
   B('For an hour, go all the way round. For a week or a year, say the names.')],walk,
   {bad:e=>fact(e)==='hh',ask:e=>ln(e)}),walk,cue:it=>(F[fact(it)]||[0,0,0,'Think where the fact comes from, then count.'])[3],
  why:mc([['The long hand goes all the way round. How long is that?','1 hour',['1 minute','1 day'],'All the way round is 60 minutes. That is 1 hour.'],
   ['Which is longer, 30 minutes or 1 hour?','1 hour',['30 minutes','The same'],'1 hour is 60 minutes. 30 minutes is half of that.'],
   ['How many hours are in one day?','24',['12','60'],'The short hand goes round two times. 12 + 12 = 24.']])});}

/* ======================= One hour later (Year 2) ======================= */
{const NAME=(h,m)=>{h=((h-1)%12+12)%12+1;const nx=h%12+1;return m===0?`${h} o'clock`:m===15?`quarter past ${h}`:m===30?`half past ${h}`:`quarter to ${nx}`};
 const POS={0:12,15:3,30:6,45:9};
 const info=it=>{const t=tp(it);const add=/Half an hour/i.test(bg(it))?30:60;const tot=((t.h%12)*60+t.m-add+720)%720;return{t,add,h0:Math.floor(tot/60)||12,m0:tot%60}};
 const walk=it=>{const {add,h0,m0}=info(it);const now=NAME(h0,m0),d=D(it),n1=h0%12+1;
  if(add===60)return[B(`It is ${now}. In one hour, the long hand goes all the way round. So the minutes stay the same.`,sc(it)),
   B(`Now look at the short hand. ${m0===0?`It is on ${h0}.`:m0===45?`It is nearly at ${n1}.`:`It is just past ${h0}.`} It moves on one number. Where is it now?`),
   RVA(it,`The short hand moves on one number. So it is ${d}.`)];
  const m1=(m0+30)%60;const step2={0:'The long hand is now on 6. Has the short hand reached the next number yet?',15:'The long hand is now on 9. Long hand on 9 means quarter to. Which hour is coming up next?',30:'The long hand is back up at 12. That is a new hour. What is the hour now?',45:'The long hand went past 12. That is a new hour. What is the hour now?'}[m0];
  const why={0:`The long hand is on 6. The short hand is just past ${h0}.`,15:`15 minutes and 30 minutes is 45 minutes. That is quarter to ${n1}.`,30:`The long hand is on 12. So the hour is now ${n1}.`,45:`The long hand went past 12. So the hour is now ${n1}.`}[m0];
  return[B(`It is ${now}. In half an hour, the long hand goes halfway round. It goes to ${POS[m1]}.`,sc(it)),B(step2),RVA(it,`${why} So it is ${d}.`)]};
 fix('One hour later',{lesson:lesson('L:f-ti:One hour later',[B('The long hand is back in the same place. The short hand moves on one number.',clk(3,30)+clk(4,30)),
   B('It is half past 3. One hour on, the short hand is past 4. So it is half past 4.'),
   B('Half an hour later, the long hand goes halfway round: 6 numbers on.'),
   B('It is quarter past 8. Half an hour on, the long hand is on 9. So it is quarter to 9.',clk(8,15)+clk(8,45))],walk,
   {bad:e=>['half past 4','quarter to 9'].includes(D(e)),ask:e=>`${bg(e)} You choose!`,html:e=>sc(e)}),walk,
  cue:it=>info(it).add===60?'One hour later: the long hand goes all the way round. The short hand moves on one number.':'Half an hour later: the long hand goes halfway round, 6 numbers on.',
  why:mc([['One hour on, where is the long hand?','In the same place',['Halfway round','One number on'],'It goes all the way round. Then it is back where it was.'],
   ["It is 3 o'clock. What time is it one hour later?","4 o'clock",["3 o'clock",'Half past 3'],"The short hand moves on one number, from 3 to 4."],
   ['Half an hour on, how far does the long hand go?','Halfway round',['All the way round','One number on'],'Half an hour is halfway round.']])});}

/* ======================= Time to the minute (Year 3) ======================= */
{const walk=it=>clockWalk(it);
 fix('Time to the minute',{lesson:lesson('L:f-ti:Time to the minute',[B('Each number is 5 minutes. Each little mark is 1 minute. Count in fives first. Then count on the little marks.'),
   B('Long hand on the right side: minutes past. 3 marks after the 2: 5, 10, then 11, 12, 13. So it is 13 minutes past.',clk(2,13,{ticks:1})),
   B('The long hand is on the left. So it is minutes to. Count back from 12: 5, 10, 15, then 16, 17. The short hand is nearly at 5. So it is 17 minutes to 5.',clk(4,43,{ticks:1}))],walk,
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
   B('Side by side, they add: VI is 5 + 1 = 6, and XII is 10 + 2 = 12. A small one before a bigger one takes away: IV is 5 − 1 = 4, and IX is 10 − 1 = 9.',chips(['VI = 6','XII = 12','IV = 4','IX = 9']),{say:'V I is 5 plus 1. That is 6. X I I is 10 plus 2. That is 12. A small one first takes away. I V is 5 take away 1. That is 4. I X is 10 take away 1. That is 9.'}),
   B('Some clocks write 4 as IIII instead of IV.',null,{say:'Some clocks write 4 as four I\'s instead of I V.'}),
   B('The numbers are in the usual places. XII is at the top. III is on the right. VI is at the bottom. IX is on the left. Read the hands in the usual way.',romanClock(2,45),{say:'The numbers are in the usual places. 12 is at the top. 3 is on the right. 6 is at the bottom. 9 is on the left. Read the hands in the usual way.'}),
   B('Here the long hand is on IX, which is 9: quarter to. The short hand is nearly at III, which is 3. So it is quarter to 3.',null,{say:'Here the long hand is on I X, which is 9: quarter to. The short hand is nearly at I I I, which is 3. So it is quarter to 3.'})],walk,
   {bad:e=>isNum(e)?[1,4,5,6,9,10,12].includes(nOf(e)):D(e)==='quarter to 3',ask:e=>isNum(e)?ln(e):'So what time is it? You choose!',html:e=>isNum(e)?V.big(bg(e)):sc(e)}),walk,
  cue:it=>isNum(it)?([1,5,10].includes(nOf(it))?'Think of I, V and X. Which one is this number on its own?':'Build it from X (10), V (5) and I (1). A small one before a bigger one takes away.'):'XII is 12, III is 3, VI is 6, IX is 9. Read the long hand first.',
  why:mc([['Why is IV 4?','It is 5 − 1',['It is 1 + 5','It is a short way to write 14'],'I comes before V. So it takes 1 away. 5 − 1 = 4.'],
   ['Which Roman numeral is at the top of a clock?','XII',['XI','X'],'The top of a clock is 12. XII is X (10) and II (2): 12.'],
   ['Why is VI 6, not 4?','It is 5 + 1',['V means 6','An I always takes away'],'I comes after V. So it adds 1. 5 + 1 = 6.']])});}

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
   ['{KID} wakes up at 7. She goes to bed at 7. How can both be 7?','One is a.m. and one is p.m.',['The clock is wrong','They are both a.m.'],'The clock goes round twice a day. 7 in the morning is 7 a.m. 7 in the evening is 7 p.m.']])});}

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
 const common=[['Why does 19:00 mean 7 p.m.?','19 take away 12 is 7',['19 means 9 p.m.','1 and 9 make 10'],'After midday the clock keeps counting. 13 is 1 p.m. 14 is 2 p.m. 19 − 12 = 7. So 19 is 7 p.m.'],
  ['What is 12:30 on the 12-hour clock?','12:30 p.m.',['12:30 a.m.','0:30 p.m.'],'12:30 is half an hour after midday, so it is p.m. The hour 12 stays 12.'],
  ['Why is 8 a.m. written 08:00?','24-hour times always use two digits for the hour',['It means zero hours and 8 minutes','08 means p.m.'],'The hour always has two digits, so 8 is written 08: 08:00 is 8 a.m.']];
 const intro=[B('The 24-hour clock keeps counting after 12 midday: 13, 14, 15, all the way to 23. Then at midnight it starts again at 00.'),
   B('To change a p.m. time, add 12 to the hour: 3 p.m. is 3 + 12 = 15, so 15:00. 12 p.m. is midday, so it stays 12:00.',chips(['1 p.m. = 13:00','3 p.m. = 15:00','12 p.m. = 12:00']),{say:'To change a p m time, add 12 to the hour. For 3 p m, 3 plus 12 makes 15, so it is 15 hundred. 12 p m is midday, so it stays 12 hundred.'}),
   B('a.m. times keep their hour, written with two digits: 8 a.m. is 08:00.',null,{say:'a m times keep their hour, written with two digits: 8 a m is oh 8 hundred.'}),
   B('Is the hour 13 or more? Take away 12. It is p.m. 20 − 12 = 8. So 20:00 is 8 p.m. 12 stays 12. It is p.m. too. Less than 12 is a.m.',null,{say:'Is the hour 13 or more? Take away 12. It is p m. 20 take away 12 leaves 8. So 20 hundred is 8 p m. 12 stays 12. It is p m too. Less than 12 is a m.'})];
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
 const walk=it=>{const {a,b,n,k}=info(it);return[B(`There are ${k} ${b} in 1 ${SING[a]}. So ${n} ${a} is ${n} lots of ${k}: ${n} × ${k}.${k===60?' Careful: it is 60, not 100.':''}`),B(mulHow(n,k)),RV(`${mulDone(n,k)} So ${n} ${a} is ${n*k} ${b}.`)]};
 fix('Hours, minutes and seconds',{lesson:lesson('L:f-ti:Hours, minutes and seconds',[B('To change a big unit of time into a small one, multiply. How many of the small unit fit in one big one?'),
   B('Remember: 60 seconds in a minute, 60 minutes in an hour, 24 hours in a day. 7 days in a week. 12 months in a year.',chips(['60 seconds = 1 minute','60 minutes = 1 hour','24 hours = 1 day','7 days = 1 week','12 months = 1 year'])),
   B('How many minutes are in 4 hours? 4 × 60. Multiply by 6, then by 10: 4 × 6 = 24, so 4 × 60 = 240 minutes.'),
   B('How many hours are in 5 days? 5 × 24. Split 24 into 20 and 4: 5 × 20 = 100 and 5 × 4 = 20. 100 + 20 = 120 hours.')],walk,
   {bad:e=>['240','120'].includes(String(e.ans)),ask:e=>ln(e)}),walk,
  cue:it=>{const {a,b}=info(it);return`How many ${b} are in 1 ${SING[a]}? Multiply by that.`},
  why:mc([['Why do we multiply to change hours into minutes?','Each hour is 60 minutes',['Minutes are bigger than hours','We always add when we change units'],'One hour is 60 minutes. So multiply by 60.'],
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
  why:[...mc([['Why can you not just take away 07:50 from 08:10 like ordinary numbers?','An hour has 60 minutes, not 100',['You can: the answer is 60 minutes','Times can never be taken away'],'07:50 to 08:00 is 10 minutes. 08:00 to 08:10 is 10 more. That makes 20 minutes. An hour has 60 minutes, not 100. So we cannot just do 810 − 750.'],
   ['A train leaves at 09:48 and arrives at 10:05. How long is the journey?','17 minutes',['57 minutes','43 minutes'],'09:48 to 10:00 is 12 minutes. 10:00 to 10:05 is 5 more. 12 + 5 = 17 minutes.']]),tSpot]});}

/* ======================= Converting units of time (Year 5) ======================= */
{const info=it=>{const L=ln(it);let m=L.match(/How many (\w+) are in (\d+) (\w+)\?/);if(m)return{down:1,b:m[1],n:+m[2],a:m[3],k:KOF(m[3],m[1])};m=L.match(/How many (\w+) is (\d+) (\w+)\?/);return{down:0,a:m[1],N:+m[2],b:m[3],k:KOF(m[1],m[3])}};
 const divHow=(N0,k)=>k===60?`To divide by 60, first divide by 6, then make the answer ten times smaller. What is ${N0} ÷ 6?`:(k===24?`Think: how many 24s make ${N0}? Count up in 24s until you reach ${N0}.`:`Think: how many ${k}s make ${N0}? Use your ${k} times table.`);
 const walk=it=>{const i=info(it);if(i.down)return[B(`There are ${i.k} ${i.b} in 1 ${SING[i.a]}. ${cap(i.a)} to ${i.b} is a big unit to a small unit, so multiply: ${i.n} × ${i.k}. There will be more ${i.b} than ${i.a}.`),B(mulHow(i.n,i.k)),RV(`${mulDone(i.n,i.k)} So there are ${i.n*i.k} ${i.b} in ${i.n} ${i.a}.`)];
  const n=i.N/i.k;return[B(`There are ${i.k} ${i.b} in 1 ${SING[i.a]}. ${cap(i.b)} to ${i.a} is a small unit to a big unit, so divide: ${i.N} ÷ ${i.k}. There will be fewer ${i.a} than ${i.b}.`),B(divHow(i.N,i.k)),
   RV(`${i.k===60?`${i.N} ÷ 6 = ${i.N/6}. Ten times smaller is ${n}. So ${i.N} ÷ 60 = ${n}.`:`${i.k} × ${n} = ${i.N}. So ${i.N} ÷ ${i.k} = ${n}.`} So ${i.N} ${i.b} is ${n} ${n===1?SING[i.a]:i.a}.`)]};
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
{const SH2={circle:'It is round. It has no corners.',triangle:'It has 3 sides.',square:'It has 4 sides. They are all the same length.',rectangle:'It has 2 long sides and 2 short sides.'};
 const walk=it=>{const a=A(it);return[B('Look at the shape. Is it round, or does it have straight sides?',sc(it)),
   B('Count each side as you go round. Are there 4? Are they all the same?'),
   RV(`${SH2[a]||''} So it is ${art(a)} ${a}.`,sc(it))]};
 fix('Flat shapes',{lesson:lesson('L:f-sh:Flat shapes',[B('Look at the shape. Is it round? Or does it have straight sides?',`<div class="tv-row">${poly(0,'#ff6b6b')}${poly(3,'#ff9f43')}${rectS(104,104,'#ffd23d')}${rectS(132,72,'#5fd36b')}</div>`),
   B('Count the sides. 3 is a triangle. 4 is a square or rectangle. Round is a circle.'),
   B('A square has 4 sides, all the same. A rectangle has 2 long and 2 short.',`<div class="tv-row">${rectS(104,104,'#ffd23d')}${rectS(132,72,'#5fd36b')}</div>`)],walk,
   {ask:()=>'What shape is this? You choose!',html:e=>sc(e)}),walk,
  cue:'Round, or straight sides? Count the sides. 4 sides: are they all the same length?',
  why:mc([['Which shape is round?','A circle',['A triangle','A square'],'A circle is round. It has no straight sides.'],
   ['How many sides does a triangle have?','3',['4','0'],'Touch each side and count: 1, 2, 3.'],
   ['Which shape has 4 sides, all the same?','A square',['A circle','A triangle'],"A square has 4 sides. They are all the same length."]])},'f-sh');}

/* ---------- Position words (Reception) ---------- */
{const POSR={on:'It is on the top.',under:'It is down below.','next to':'It is at the side.',in:'It is inside.',behind:'The THING hides some of it.','in front of':'It hides some of the THING.'};
 const parts=it=>{const L=ln(it);return{an:(L.match(/Where is the (.+?)\?/)||[])[1]||'animal',th:(L.match(/Look at the (\w+)/)||[])[1]||'box'}};
 const walk=it=>{const {an,th}=parts(it),w=String(it.ans);return[B(`Find the ${an}. Then find the ${th}.`,sc(it)),
   B(`Look at the ${an}. Now look at the ${th}. Where is the ${an}?`),
   RV(`${(POSR[w]||'').split('THING').join(th)} So the ${an} is ${w} the ${th}.`,sc(it))]};
 const exPic=()=>typeof posSvg==='function'?dark(`<div class="fscene">${posSvg('behind','cat','box')}</div>`):'';
 fix('Position words',{lesson:ex=>lesson('L:f-sh:Position words',[B('Position words tell us where something is: on, under, next to, in, behind, in front of.',chips(['on','under','next to','in','behind','in front of'])),
   B('Look: the box hides some of the cat. So the cat is behind the box.',exPic())],walk,
   {bad:e=>String(e.ans)==='behind',ask:e=>`${bg(e)} You choose!`,html:e=>sc(e)})(ex),walk,
  cue:it=>{const {an,th}=parts(it);return`Find the ${an}. Find the ${th}. Where is the ${an}?`},
  why:mc([['The box hides some of the cat. Where is the cat?','Behind the box',['On the box','In front'],'The box is in front. So the cat is behind it.'],
   ['The cat sits on top of the table. Where is it?','On the table',['Under the table','In the table'],'On means on the top of something.'],
   ['What is the opposite of on top?','Under',['Next to','Behind'],'On top is up high. Under is down low.']])},'f-sh');}

/* ---------- Solid shapes (Year 1) ---------- */
{const SOL={cube:'All its faces are squares, like a dice.',cuboid:'All the faces are flat. Some are long.',sphere:'It is round all over, like a ball.',cylinder:'It has a flat circle at each end, like a tin.',cone:'It has one flat circle. It goes up to a point.','square-based pyramid':'It has a square at the bottom, called the base. It has 4 triangles.'};
 const s3=n=>typeof shape3==='function'?`<div style="display:inline-block;width:96px;text-align:center;color:#fff;font-size:16px">${shape3(n)}<br>${n.replace('square-based ','')}</div>`:n;
 const walk=it=>{const a=A(it);return[B('Look at the shape. Are its faces flat, curved, or some of each?',sc(it)),
   B('Does it have a point? Is it flat or round? Are all the faces squares?'),
   RV(`${SOL[a]||''} So it is ${art(a)} ${a}.`,sc(it))]};
 fix('Solid shapes',{lesson:ex=>lesson('L:f-sh:Solid shapes',[B('You can pick up a solid shape. Look at its faces. Are they flat or curved?'),
   B('A sphere is a ball. A cylinder is like a tin. A cone has a point.',dark(`<div class="tv-row">${['sphere','cylinder','cone'].map(s3).join('')}</div>`)),
   B('A cube is like a dice. A cuboid is like a box. A pyramid has a square and a point.',dark(`<div class="tv-row">${['cube','cuboid','square-based pyramid'].map(s3).join('')}</div>`))],walk,
   {ask:()=>'What shape is this? You choose!',html:e=>sc(e)})(ex),walk,
  cue:'Flat faces or curved? Is there a point? Are all the faces squares?',
  why:mc([['Which shape rolls every way?','A sphere',['A cube','A cone'],'A sphere is a ball. It is round all over.'],
   ["Which shape is all squares?","A cube",['A cuboid','A cone'],'A cube has 6 square faces. A cuboid has some long ones.'],
   ['It has a point and a circle. What is it?','A cone',['A cylinder','A cube'],'A cone has one flat circle. It goes up to a point.']])},'f-sh');}
})();
