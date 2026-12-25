/* audit 7 Dec 2026: fixes for the units in packet computing-dt-6 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:make:healthy (Year 1), K:make:struct, K:make:mech, K:make:design (Year 2), K:make:cubenet, K:make:shell, K:make:lever (Year 3).
   Every lesson teaches every kind of question the bank asks, works a fresh example that is not a bank question, and ends on a TAP
   she has to work out (also not a bank question). Every walk is about THIS question: a first-miss beat that applies the method and
   names the likely mistake without giving the answer, then a reveal beat with the answer and the reason. Every cue is a short
   method reminder for this question. The understanding questions are about this unit's idea, each with one defensible answer.
   Cube nets are checked by the same rolling-cube fold as the game (make-y36.js), and the walk names which squares clash in each net. */
(function(){const T=TEACH;if(!window.LK||!LK.LANDS.make)return;
const V=T.v,A=T.A,esc=T.esc,strip=T.strip;
const sayClean=t=>strip(t).replace(/\p{Extended_Pictographic}️?/gu,'').replace(/\s+([:,.!?])/g,'$1').replace(/\s+/g,' ').trim();
const b=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:sayClean(o.say||text)}));
const rv=(text,html,o={})=>b(text,html,Object.assign({reveal:true},o));
/* a lesson TAP: the options are shuffled each time, so the right one is not always in the same place */
const tap=(text,html,opts,ans,no)=>{const o=opts.map((x,i)=>[x,i]).sort(()=>Math.random()-.5);return{text,say:sayClean(text),html,tap:{opts:o.map(x=>x[0]),ans:o.findIndex(x=>x[1]===ans),no:no||'Not that one. Check it again.'}}};
const mc=(say,right,wrong,why,html)=>T.mc(say,right,wrong,why,html);
const steps=a=>`<div style="text-align:left;font-size:24px;line-height:1.45">${a.map(x=>`<div class="ts">${x}</div>`).join('')}</div>`;
const has=k=>T.U[k];
/* a fact bank: tab[question] = [first-miss beat (method for THIS question, names the likely mistake, never the answer), cue] */
const bankWalk=(tab,dflt)=>it=>{const r=tab[strip(it.say)]||[dflt[0],dflt[1]];const ch=T.choices(it);
 return[b(r[0],ch.length?V.chips(ch.map(esc)):''),rv(`${it.why?it.why+' ':''}So it is: ${A(it)}.`)]};
const bankCue=(tab,dflt)=>it=>it&&tab[strip(it.say)]?tab[strip(it.say)][1]:dflt;

/* =================== K:make:healthy (Year 1) =================== */
if(has('K:make:healthy')){
const HT={
 'What should you do before cooking?':['Your hands have germs on them. Germs can make you poorly. How do you get them off?','What gets germs off your hands?'],
 'How many fruit and vegetables should you eat in a day?':['Fruit and vegetables keep us well. Do we need a lot or a little?','Is one portion a day enough to keep you well?'],
 'Which is the best drink to have lots of?':['Fizzy pop has lots of sugar. Milkshake has sugar too. Which drink has none?','Which drink has no sugar?'],
 'Which is a treat to have only sometimes?':['A treat has lots of sugar. Apples and carrots are good every day. Which one is a treat?','Which one is full of sugar?'],
 'Which food helps you grow and repair your body?':['Protein helps you grow. Crisps and lollipops are treats. Which one is protein?','Which choice is a protein food?'],
 'Which food gives you energy for the day?':['Starchy food gives you energy. Ice does not. Which one does?','Which choice is a starchy food?'],
 'What should you do with fruit before you eat it?':['Lots of hands touched the fruit. It may have germs on it. How do you get them off?','What gets dirt off fruit?'],
 'You want to cut fruit. What do you do?':['A knife is sharp. Which way keeps your fingers safe?','Which way keeps your fingers away from the blade?'],
 'You eat just chips. Is that good for you?':['Each food does its own job. Can just one food do it all?','Does one food do every job?'],
 'The use-by date on the food has gone. What do you do?':['The use-by date is the last safe day. After that, there may be germs in it. Is it safe?','Is it safe to eat after the use-by date?'],
 'The cake is in the hot oven. What does a grown-up put on?':['Hot things burn. You need a thick thing on your hands. Which one is thick?','What keeps the heat off your hands?'],
 'Which dinner is good for you?':['You need some of each kind of food. Is just one kind good?','Does it have some of each kind of food?']};
T.fix('K:make:healthy',{
 lesson:()=>[
  b('Wash your hands before you cook. Wash fruit before you eat it. Then the germs are gone.',V.chips(['🧼 hands','🍎 fruit'])),
  b('A grown-up takes hot things out of the oven. A grown-up helps you cut. Keep your fingers away from the knife.',V.chips(['🧤 oven gloves','🌉 bridge hold'])),
  b('Look for the use-by date on the packet. It is the last safe day. After that, do not eat it.'),
  b('Fruit and vegetables keep us well. Eat five a day. Bread, rice and pasta give us energy. Beans, fish and eggs help us grow.',V.chips(['🥦 keep well','🍞 energy','🥚 grow'])),
  b('Eat lots of fruit, vegetables and bread. Eat some fish or eggs. Sweets and crisps are treats. Water is the best drink.'),
  b('A lolly is sugar. So is a chocolate bar. A banana is fruit. Which is best every day? The banana.',V.chips(['🍭 lolly','🍌 banana','🍫 chocolate bar'])),
  tap('Your turn. Which lunch is the healthiest? Check each one.','<div class="tv-big">Which lunch is the healthiest?</div>',['a cheese sandwich, an apple and water','crisps, sweets and fizzy pop','just a chocolate bar'],0,'Not that one. Does it have lots of sugar? Look for fruit, starchy food and water.')],
 walk:bankWalk(HT,['Ask: is it clean, safe and good for your body? Check each choice.','Is it clean, safe and good for your body?']),
 cue:bankCue(HT,'Is it clean, safe and good for your body?'),
 why:[mc('You wash your hands before you cook. What comes off?','germs',['fingers','nails'],'Germs can get into food. They make people poorly.'),
  mc('Sweets have lots of sugar. What can sugar hurt?','your teeth',['your hair','your toes'],'So sweets are for now and then.'),
  mc('What does bread give you?','energy',['germs','rain'],'Bread and pasta are starchy. You use the energy to run and play.'),
  mc('The use-by date has gone. Do you eat it?','No',['Yes','Just a bit'],'It may have germs in it. You could get poorly.')]});
}

/* =================== K:make:struct (Year 2) =================== */
if(has('K:make:struct')){
const SP={
 'st-tower':['A thin bottom tips over. A heavy top tips over. Which one is wide at the bottom?','Look at the bottom of each tower: is it wide?'],
 'st-tri':['Look at the bottom of each shape. Which one is wide at the bottom and thin at the top?','Which one sits on a wide base?'],
 'st-br':['You push down on the middle of a bridge. A flat sheet bends. Which bridge will not bend?','Which bridge has something under it that will not squash?']};
const ST={
 'How can you make card stiff?':['Wet card is floppy. What can you do with your hands to make card stiff?','Which choice stops the card bending?'],
 'Which shape makes structures like pylons and cranes strong?':['A crane has lots of metal bars. Push a square and it goes flat. Which shape does not?','Which shape does not squash when it is pushed?'],
 'A tower keeps falling over. What could you do?':['A thin tower tips over. What could you change at the bottom?','Look at the bottom of the tower.'],
 'Why are tall buildings built on deep foundations?':['Foundations are a strong base in the ground. The wind blows a tall building. What does the base stop?','What does a strong base stop a building doing?'],
 'Which is a structure?':['A structure is a thing we build. It can hold a load. Which one is that?','Is it built to hold its shape and carry weight?'],
 'You make a tower of paper cups. What makes it strong?':['What does the tower stand on? Is it thin, wobbly, or wide and flat?','What is the tower standing on?'],
 'Which is the strongest way to build a brick wall?':['A tall pile of bricks tips over. Look at a real wall. How do the bricks go?','How are the bricks laid in a real wall?'],
 'Why does a tent have triangle shapes?':['A tent stands up in the wind. What shape is it?','What does the tent\'s shape need to do?'],
 'Standing up, which holds more weight: flat paper or paper rolled into a tube?':['A flat sheet of paper flops over. You roll it up. Is it stiffer now?','Does rolling paper make it floppier or stiffer?']};
const sWalk=it=>{const P=SP[it.key];if(P){const a=A(it);const pic=`<div class="tv-row">${it.opts.join('')}</div>`;
  return[b(P[0],pic),rv(`${it.why} So it is ${a}.`,`<div style="max-width:200px">${it.opts[it.ans]}</div>`)]}
 return bankWalk(ST,['Look for a wide base, triangles, or folds. Check each choice.',''])(it)};
const chair=(k)=>`<svg viewBox="0 0 120 120" width="110" height="110">${k==='wide'?'<rect x="30" y="50" width="60" height="10" fill="#4cc9f0" stroke="#3b2448" stroke-width="3"/><line x1="34" y1="60" x2="12" y2="112" stroke="#3b2448" stroke-width="6"/><line x1="86" y1="60" x2="108" y2="112" stroke="#3b2448" stroke-width="6"/>':k==='one'?'<rect x="30" y="50" width="60" height="10" fill="#ff5fa2" stroke="#3b2448" stroke-width="3"/><line x1="60" y1="60" x2="60" y2="112" stroke="#3b2448" stroke-width="4"/>':'<rect x="20" y="10" width="80" height="40" fill="#b388ff" stroke="#3b2448" stroke-width="3"/><rect x="40" y="50" width="40" height="10" fill="#ffd166" stroke="#3b2448" stroke-width="3"/><line x1="50" y1="60" x2="50" y2="112" stroke="#3b2448" stroke-width="4"/><line x1="70" y1="60" x2="70" y2="112" stroke="#3b2448" stroke-width="4"/>'}<line x1="0" y1="114" x2="120" y2="114" stroke="#3b2448" stroke-width="3"/></svg>`;
T.fix('K:make:struct',{
 lesson:()=>[
  b('A structure is a thing we build, like a bridge. How do we make it strong?'),
  b('Trick 1: make the bottom WIDE. Then it is hard to tip over. Put heavy things low down. Tall buildings have a strong base in the ground.',V.chips(['▭ wide base','⬇️ heavy at the bottom'])),
  b('Trick 2: use TRIANGLES. Push a square and it goes flat. Push a triangle and it stays the same. A crane is made of triangles.',V.chips(['🔺 keeps its shape','◻️ squashes'])),
  b('Trick 3: FOLD it or ROLL it. Flat card bends. Folded card is stiff. Trick 4: lay each brick over a gap.',V.chips(['📜 tube','〰️ zigzag','🧱 overlap'])),
  b('A shelf must hold a book. Flat paper bends. Wet paper is floppy. A zigzag has folds, so it does not bend. The zigzag shelf holds the book.'),
  tap('Your turn. Which teddy chair will not tip over?','<div class="tv-big">Which chair will not tip over?</div>',[chair('wide'),chair('one'),chair('top')],0,'Not that one. Look at the bottom: is it wide? Is it heavy at the top?')],
 walk:sWalk,
 cue:it=>it&&SP[it.key]?SP[it.key][1]:bankCue(ST,'Look for a wide base, triangles, or folds.')(it),
 why:[mc('Which tower is hard to tip over?','a wide one',['a thin one','a wobbly one'],'A wide base is hard to tip over.'),
  mc('You push a triangle. What does it do?','stays the same',['goes flat','rolls away'],'A triangle is strong. So we build cranes with triangles.'),
  mc('You fold card into a zigzag. What is it now?','stiff',['wet','floppy'],'The folds stop it bending.')]});
}

/* =================== K:make:mech (Year 2) =================== */
if(has('K:make:mech')){
const MT={
 'A see-saw goes up and down on a pivot. What mechanism is it?':['It turns about one point in the middle. It does not roll. What is it?','Does it turn about a point, slide, or roll?'],
 'A toy car rolls along. What helps it roll?':['Look under the toy car. What goes round and round on a rod?','What goes round and round under the car?'],
 'You pull a tab in a book. A picture slides across. What is it?':['Pull the tab. The picture goes in a straight line. What is it?','Does it move in a straight line, turn or roll?'],
 'Which has a wheel and axle?':['Look at each choice: which one has round parts that roll round on rods? Does a book or a spoon roll?','Which one has wheels that roll?'],
 'Which uses a lever?':['A lever is a bar that turns about a point. Which one has a long handle like that?','Which one is a bar that turns about a point?'],
 'Which uses a slider?':['A slider goes in a straight line. A wheel goes round. Which one goes straight?','Which one moves straight along?'],
 'What does an axle do?':['An axle is a rod in the middle of a wheel. What does the wheel do on it?','What does the wheel do on the rod?'],
 'What does a lever need to move round?':['A lever turns about one point, like a see-saw. What is that point called?','What is the fixed point a lever turns about?'],
 'Which uses wheels and an axle?':['Wheels and an axle roll round. Does a kite or a glove roll along on wheels? Check each choice.','Which choice has wheels that turn on rods?'],
 'You push a strip. A paper bird flaps its wings. What makes them move?':['Push the strip. The wings turn about a pin. What is it?','Does it turn about a pin, or roll round?'],
 'Which mechanism helps a wheelbarrow carry heavy things?':['A wheelbarrow has a wheel at the front. What does the wheel do?','What does the wheel let the barrow do?'],
 'A drawer moves in and out. What mechanism is it?':['Pull a drawer out. Push it back in. It goes in a straight line. What is it?','Does it move in a straight line, turn or roll?']};
T.fix('K:make:mech',{
 lesson:()=>[
  b('A mechanism is a part that makes something move. To name one, watch HOW it moves.'),
  b('Does it TURN about one point? It is a LEVER. The point is the PIVOT. A see-saw is a lever.',V.chips(['⚖️ lever','📍 pivot'])),
  b('Does it go in a STRAIGHT LINE? It is a SLIDER, like the zip on your coat.',V.chips(['↔️ slider'])),
  b('Does it ROLL round? It is a WHEEL. It turns on a rod. The rod is an AXLE.',V.chips(['🛞 wheel and axle'])),
  b('Look at a garden roller. The big drum goes round and round on a rod. So it is a wheel and axle.'),
  tap('Your turn. A shower curtain moves along its rail. What mechanism is it?','<div class="tv-big">A shower curtain moves along its rail. What is it?</div>',['a slider','a lever','a wheel and axle'],0,'Not that one. Does the curtain turn, roll, or go in a straight line?')],
 walk:bankWalk(MT,['Watch how it moves: does it turn about a pivot, slide in a line, or roll round?','Does it turn about a pivot, slide in a line, or roll round?']),
 cue:bankCue(MT,'Does it turn about a pivot, slide in a line, or roll round?'),
 why:[mc('Which one goes in a straight line?','a slider',['a lever','a wheel'],'A slider goes straight. A lever turns. A wheel goes round.'),
  mc('What turns round on an axle?','a wheel',['a seat','a door'],'The wheels turn on the axles. So the car can roll.'),
  mc('A see-saw turns about its middle. What is it?','a lever',['a slider','a wheel'],'A lever is a bar that turns about a pivot.')]});
}

/* =================== K:make:design (Year 2) =================== */
if(has('K:make:design')){
const DT={
 'What does a designer do first?':['You cannot make it yet. What must you know first?','What do you need to know before you start?'],
 'What order do makers work in?':['You cannot test it before you make it. Which order works?','Can you test something that is not made yet?'],
 'A lunch box for a 5-year-old must be easy to open. Which is best?':['The box is for a 5-year-old. It must be easy to open. Which one is easy?','Check each one: is it easy for small hands to open?'],
 'You test your boat and it sinks. What do you do?':['The boat sank. Paint will not help. What could you change?','What would make the next test go better?'],
 'You draw it before you make it. What does a drawing do?':['You draw it first. Then you make it. How does the drawing help?','What does a plan help you do?'],
 'A chair for a teddy must hold its weight. How do you check?':['The criterion is "hold the teddy\'s weight". Can colour or smell tell you if it holds weight? Which test really checks that?','Which test checks what it must do?'],
 'You made a cup. Which one do you ask?':['A product is made to do a job. Being big or expensive does not mean it works. Which question checks the job?','Which question checks the job it was made for?'],
 'A bag must be waterproof. Which material fits the criterion?':['It must keep water out. Paper and tissue get wet. Which one does not?','What happens to each material when it gets wet?'],
 'What is a design criterion?':['It must be "easy to open". It must be "waterproof". What do we call that?','Think of "waterproof". What kind of thing is that?'],
 'Your puppet\'s arm falls off. What could you improve?':['The arm fell off. More paint will not hold it on. What will?','Which part failed?'],
 'Who might you ask what they think of your design?':['You made it for someone. Who knows best whether it works for them?','Who did you make it for?'],
 'You want to make a toy. You look at toys in a shop. What do you get?':['Copying exactly is not designing, and breaking things helps nobody. What can you learn from things that already work?','What can you learn from things that already work?']};
T.fix('K:make:design',{
 lesson:()=>[
  b('There are four steps. You do them in this order.',steps(['1. Design: who is it for? What must it do? Draw a plan.','2. Make: build it.','3. Test: try it out.','4. Improve: fix what did not work, then test again.'])),
  b('What must it do? That is a CRITERION, like "easy to open". Two or more are CRITERIA.'),
  b('Look at things that are made already. They give you ideas. Then draw your plan.'),
  b('Does it do its job well? Ask the person who will use it. Did a bit go wrong? Make that bit better.'),
  b('Sam made a kite. It fell down. Sam looks at it. The tail is too heavy. So he makes the tail lighter. Then he tests it again.'),
  tap('Your turn. A pencil case must keep pencils from falling out. Which is a design criterion for it?','<div class="tv-big">Which is a design criterion?</div>',['it must close tightly','it is my favourite','it was made on a Monday'],0,'Not that one. A criterion is something the design must DO.')],
 walk:bankWalk(DT,['Ask: who is it for, and what must it do? Check each choice against that.','Who is it for? What must it do?']),
 cue:bankCue(DT,'Who is it for? What must it do?'),
 why:[mc('You make a boat. Then you test it. What do you find out?','if it works',['your name','what day it is'],'Then you know what to make better.'),
  mc('A box is for a small child. What must it be?','easy to open',['very heavy','hard to open'],'Think who it is for. Then make it right for them.'),
  mc('Which one comes first?','make it',['test it','paint over it'],'You cannot test it before you make it.')]});
}

/* =================== K:make:cubenet (Year 3) =================== */
if(has('K:make:cubenet')){
const OPP=f=>5-f;const FN=['base','front','right','left','back','lid'];const ORD=['first','second','third'];
/* roll a cube over the net from its most-joined square (the base): each square gets the face that lands on it */
const fold=sq=>{const key=p=>p.join(',');const set=new Set(sq.map(key));const nb=p=>[[0,1],[0,-1],[1,0],[-1,0]].filter(d=>set.has(key([p[0]+d[0],p[1]+d[1]]))).length;
 const s0=sq.slice().sort((a,c)=>nb(c)-nb(a))[0];const st={};st[key(s0)]=[0,1,2];const q=[s0];
 while(q.length){const p=q.shift(),[bt,n,e]=st[key(p)];for(const[dr,dc,f]of[[0,1,()=>[e,n,OPP(bt)]],[0,-1,()=>[OPP(e),n,bt]],[1,0,()=>[OPP(n),bt,e]],[-1,0,()=>[n,OPP(bt),e]]]){const np=[p[0]+dr,p[1]+dc],k=key(np);if(!set.has(k)||st[k])continue;st[k]=f();q.push(np)}}
 return sq.map(p=>st[key(p)][0])};
const block=sq=>{const s=new Set(sq.map(p=>p.join(',')));return sq.some(([r,c])=>s.has(r+','+(c+1))&&s.has((r+1)+','+c)&&s.has((r+1)+','+(c+1)))};
/* mode: 'plain' | 'base' (mark the base square) | 'all' (name every face, clashes in red) */
const net=(sq,mode)=>{const s=40,f=fold(sq);const cnt={};f.forEach(x=>cnt[x]=(cnt[x]||0)+1);const w=Math.max(...sq.map(p=>p[1]))+1,h=Math.max(...sq.map(p=>p[0]))+1;
 return`<svg width="${w*s+4}" height="${h*s+4}" viewBox="-2 -2 ${w*s+4} ${h*s+4}">${sq.map((p,i)=>{const bad=mode==='all'&&cnt[f[i]]>1;const lab=mode==='all'?FN[f[i]]:mode==='base'&&f[i]===0?'base':'';
  return`<rect x="${p[1]*s}" y="${p[0]*s}" width="${s}" height="${s}" fill="${bad?'#ff9aa8':mode!=='plain'&&f[i]===0?'#bfe6ff':'#ffe7a8'}" stroke="#3b2448" stroke-width="2"/>${lab?`<text x="${p[1]*s+s/2}" y="${p[0]*s+s/2+4}" font-size="11" text-anchor="middle" fill="#3b2448" font-family="sans-serif">${lab}</text>`:''}`}).join('')}</svg>`};
const nets3=(L,mode)=>`<div class="tv-row" style="gap:14px;align-items:flex-start">${L.map((n,i)=>`<div style="text-align:center">${net(n,mode)}<div style="font-size:16px">${ORD[i]}</div></div>`).join('')}</div>`;
const parse=it=>{try{const L=JSON.parse(String(it.key).slice(2));return Array.isArray(L)&&L.length===3?L:null}catch(e){return null}};
const verdict=(sq,i)=>{const f=fold(sq);const cnt={};f.forEach(x=>cnt[x]=(cnt[x]||0)+1);const twice=Object.keys(cnt).filter(k=>cnt[k]>1).map(k=>FN[k]);
 if(!twice.length)return`The ${ORD[i]} net: no squares share a face.`;
 const one=twice.length===1&&cnt[FN.indexOf(twice[0])]===2;
 const many=twice.length===1?`${cnt[FN.indexOf(twice[0])]} squares share the ${twice[0]}`:`squares share the ${twice.join(' and the ')}`;
 return`The ${ORD[i]} net: ${one?'two squares share the '+twice[0]:many}.`};
const cWalk=it=>{const L=parse(it);const a=A(it);
 if(!L)return[b('Pick a square in the middle as the base and fold the rest up in your head. Do two squares land on the same face?'),rv(`${it.why||''} So it is: ${a}.`)];
 return[b('All three nets have 6 squares. Fold each one in your head. Start from the blue square. Do two squares land on the same face? Then it is not a cube net.',nets3(L,'base')),
  rv(`${L.map(verdict).join(' ')} So it is: ${a}.`,nets3(L,'all'))]};
const GOOD=[[0,1],[1,0],[1,1],[1,2],[2,1],[3,1]],BAD=[[0,0],[0,1],[1,0],[1,1],[2,1],[3,1]];
const TAPN=[[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0]],[[0,0],[1,0],[1,1],[1,2],[1,3],[2,3]],[[0,0],[0,1],[1,1],[1,2],[2,1],[2,2]]];
T.fix('K:make:cubenet',{
 lesson:()=>[
  b('A cube has 6 square faces: a base, a lid and 4 sides. A cube net is 6 squares that fold up. Each square covers a DIFFERENT face.',V.chips(['6 squares','6 different faces'])),
  b('6 squares is not enough. Check the net. Pick a square in the middle for the base. Fold up the squares next to it. They are the sides. Then fold the rest.',net(GOOD,'base')),
  b('This net works. The base has 4 squares round it. They fold up to make the sides. The last square folds over the top for the lid. 6 squares, 6 different faces!',net(GOOD,'all')),
  b('This net has a 2 by 2 block. Fold it. Two squares land on the red face. One face is left open. It is not a cube net. A 2 by 2 block never works.',net(BAD,'all')),
  tap('Your turn. Fold each net in your head. Which one folds into a cube?','<div class="tv-big">Which net folds into a cube?</div>',TAPN.map(n=>net(n,'plain')),1,'Not that one. Pick a base and fold: do two squares land on the same face?')],
 walk:cWalk,
 cue:'Pick a base square and fold the rest up in your head. Do two squares land on the same face?',
 why:[mc('Why is a row of 6 squares not a cube net?','Two faces stay open',['It has too many squares','Cubes cannot have nets'],'Fold a row round. Squares 1 to 4 make a tube. Squares 5 and 6 go round again. So the two ends of the tube stay open.'),
  mc('How many squares must a cube net have?','6',['4','8'],'A cube has 6 faces, and each square of the net covers one face.'),
  mc('A net has a 2 by 2 block. Why can it never fold into a cube?','Only 3 faces meet at a corner',['The block is too heavy to fold','A cube has no square faces'],'Look at a corner of a cube: three faces meet there. Four squares round one point cannot all fold onto a cube corner.')]});
}

/* =================== K:make:shell (Year 3) =================== */
if(has('K:make:shell')){
const SH={
 'What is a shell structure?':['Shell or frame? A frame is made of struts with gaps between them. A solid block is not hollow at all. Which choice is hollow with a thin outside?','Is it hollow with a thin outside, or made of struts?'],
 'Which of these is a frame structure?':['A frame is made of thin struts joined together, with gaps between them. An egg and a drinks can are hollow with a thin skin all round. Which choice is built from struts?','Which one is made of struts with gaps?'],
 'The flaps on a net that you glue down are called…':['Lids and hinges open and close. Which word is for the small flaps you glue?','Lids and hinges open. Which word is for a flap you glue down?'],
 'Before folding card neatly, you should…':['Wet card goes soggy. If you cut along the fold, the net splits. Press a line into the card first. Which choice does that?','How do you make a neat line to fold on, without cutting?'],
 'Why is corrugated card so strong for its weight?':['Corrugated card is not metal, and it is light, not heavy. Look at its edge: what is in the middle?','Look at the edge: what is in the middle?'],
 'A cube net is made of six squares. It folds into…':['Count the faces. A pyramid has triangle faces and a cylinder has round ends. Which shape has 6 square faces?','Which shape has 6 square faces?'],
 'A net of two triangles and three rectangles folds into…':['The two triangles are the ends, and the three rectangles join them. A cube has only squares, and a cone has a round base. Which shape has two triangle ends?','Which shape has two triangle ends?'],
 'Why is a paper tube stronger than a flat sheet of the same paper?':['Tubes are not heavier, and it is still the same paper. So only the shape changed. What does a tube\'s round wall do with a push?','Only the shape changed. What does a tube do with a push?'],
 'What must good packaging do?':['Think about a box of eggs in a shop. What would happen if it fell apart? How would you know what is inside? Which choice does both jobs?','Think of an egg box: what jobs does it do?'],
 'How can you make the corners of a card box stronger?':['Corners are where faces are joined, so they are the weak spots. Cutting or wetting makes them weaker. How could you add strength at a join?','How could you add strength at a join?'],
 'Which is a natural shell structure?':['Natural means not made by people. A web is threads with gaps. A tree trunk is solid. Which is hollow with a hard case?','Which is hollow with a hard outer case?'],
 'Why draw the net on the inside of the card?':['Fold the box. Which side can you see? Which side is hidden?','Which side is hidden when the box is folded?'],
 'Which is the safest way to score card?':['Scoring only presses a line into the card; it does not need a sharp edge. A knife on your knee and your teeth are both dangerous. Which way keeps sharp edges away from you?','Which way keeps sharp edges away from you?']};
const prism='<svg width="200" height="172" viewBox="0 0 200 172"><g fill="#ffe7a8" stroke="#3b2448" stroke-width="2"><rect x="10" y="56" width="60" height="60"/><rect x="70" y="56" width="60" height="60"/><rect x="130" y="56" width="60" height="60"/><polygon points="70,56 130,56 100,4"/><polygon points="70,116 130,116 100,168"/></g></svg>';
T.fix('K:make:shell',{
 lesson:()=>[
  b('A SHELL structure is hollow with a thin skin. A box, an egg and a snail shell are shells. A FRAME structure is made of bars with gaps. A climbing frame is a frame.',V.chips(['📦 shell','🥚 shell','🧗 frame'])),
  b('A net is a flat shape that folds into a 3D shape. Six squares can fold into a cube. Two triangles and three rectangles fold into a tent shape. It is called a triangular prism.',prism),
  b('Draw the net on the inside of the card. Cut it out. Score the fold lines. Fold it. Then glue the small flaps, called tabs. To score, press a line with the back of the scissors.',steps(['1. Draw on the inside','2. Cut out','3. Score the folds','4. Fold','5. Glue the tabs'])),
  b('Shape makes thin card strong. A flat sheet bends. Rolled into a tube, it is much stronger. Corrugated card has a wavy layer inside. That stops it bending. Card triangles make corners stronger.'),
  b('Packaging has two jobs. It keeps the product safe. It tells people what is inside.'),
  b('Let\'s try one. Which is a shell: a bicycle frame, a football or a ladder? The frame and the ladder are bars. A football is hollow with a thin skin. So the football is a shell.'),
  tap('Your turn. A net has 4 triangles and 1 square. What does it fold into?','<div class="tv-big">4 triangles and 1 square fold into…</div>',['a square-based pyramid','a cube','a cylinder'],0,'Not that one. Which shape has a square base and triangle sides?')],
 walk:bankWalk(SH,['Shell or frame? Check each choice against what you learned.','Shell or frame?']),
 cue:bankCue(SH,'Is it hollow with a thin skin, or made of struts?'),
 why:[mc('Why is an egg strong even though its shell is thin?','Its curved shape spreads a push all round the shell',['Its shell is very thick','Eggs are made of metal'],'A curved shell shares a push all over. So even a thin shell can be strong.'),
  mc('Why do we score card before folding it?','So the card folds neatly along a straight line',['So the card becomes waterproof','So the net is cut out'],'The scored line is pressed in. So the card bends just there. The fold is straight.'),
  mc('Why do nets have tabs?','They give the faces something to be glued to',['They make the box heavier','They hide the pencil lines'],'Each tab folds under the next face. Glue holds it there.')]});
}

/* =================== K:make:lever (Year 3) =================== */
if(has('K:make:lever')){
const LV={
 'What is the pivot of a lever?':['A lever is a bar that turns. When it turns, one point stays still and everything else moves round it. Is that the heaviest end, the handle, or something else?','Which point stays still when it turns?'],
 'Which of these is a lever?':['A lever is a bar that turns about a fixed point. A drawer slides in a straight line, and a marble just rolls. Which choice is a bar turning about a point?','Which one is a bar turning about a point?'],
 'Where is the pivot on a pair of scissors?':['Open and close the scissors. The tips move, and the finger holes move. Which part stays still while the blades turn?','Which part stays still when the blades open and close?'],
 'You lift a heavy box with a long lever. Where is it easiest to push?':['Think of a door. It is hard to push near the hinges. It is easy near the handle. The hinge is the pivot. So where on a lever is a push easiest?','Is a door easier to push near the hinge or far from it?'],
 'On a wheelbarrow, what is the pivot?':['Lift the handles of a wheelbarrow. Your hands move up and the load moves up. Which part stays on the ground in one place while the barrow tips?','Which part stays still while the barrow tips?'],
 'A grown-up and a small child want to balance on a see-saw. What should happen?':['Far from the pivot, a person turns the see-saw more; near it, less. The grown-up is heavier, so they turn it more. Who should move in to make it fair?','Who turns the see-saw more: the heavier or the lighter person?'],
 'A lever has a pivot, a load and…':['The pivot is where it turns. The load is what it moves. What do you give to make it move?','What do you give a lever to make it move?'],
 'Which helps you prise the lid off a tin of paint?':['To lift a lid, you need a stiff bar. A sponge squashes. Paper bends. Which is left?','Which one is a stiff bar that will not bend?'],
 'What is a pair of pliers?':['Look at pliers: two bars cross at a pin, and each bar turns about that pin. What do we call a bar that turns about a pin?','Each half turns about a pin. What is that?'],
 'A crowbar rests on a small stone and lifts a heavy rock. Where is the pivot?':['The crowbar turns as you push it down. Your hand moves, and the rock moves up. Which point stays still while the bar turns?','Which point stays still while the bar turns?']};
const lWalk=it=>{const m=/^lg([LR])(up|down)$/.exec(it.key||'');
 if(m){const side=m[1]==='L'?'left':'right',other=m[1]==='L'?'right':'left';
  return[b(`Put your finger on the pivot. It is in the middle of the bar. The ${side} end is pushed ${m[2]}. Does the ${other} end go the same way, or the opposite way?`,it.html),
   rv(`${it.why} So it is: ${A(it)}.`,it.html)]}
 return bankWalk(LV,['Find the pivot: which point stays still while the lever turns?','Which point stays still while it turns?'])(it)};
const spoon='<svg width="260" height="120" viewBox="0 0 260 120"><rect x="140" y="70" width="100" height="44" fill="#9fb3d1" stroke="#3b2448" stroke-width="2"/><rect x="150" y="60" width="80" height="10" fill="#d9d9d9" stroke="#3b2448" stroke-width="2"/><line x1="20" y1="30" x2="175" y2="66" stroke="#a0703c" stroke-width="8" stroke-linecap="round"/><circle cx="140" cy="68" r="5" fill="#d62d5c"/><text x="104" y="96" font-size="13" fill="#3b2448" font-family="sans-serif">pivot</text></svg>';
T.fix('K:make:lever',{
 lesson:()=>[
  b('A lever is a bar that turns about a fixed point called the PIVOT. The push or pull you give is the EFFORT. The thing the lever moves is the LOAD.',V.chips(['▲ pivot','✋ effort','📦 load'])),
  b('To find the pivot, ask: which point stays still? On a see-saw it is the middle. On a door it is the hinge. Tongs are two levers joined at one pivot.'),
  b('Is the pivot in the middle? Then the ends move opposite ways, like a see-saw. Is the pivot at one end? Then the whole bar swings the same way, like a box lid.'),
  b('Push far from the pivot. Then you need less effort. So a door is easy to push at the handle. It is hard near the hinges. On a see-saw, the heavier person sits nearer the pivot.'),
  b('Let\'s try one. A spoon lifts the lid of a tin. The rim is the pivot. Push the handle down. The tip goes the opposite way: up. A small push lifts the stiff lid.',spoon),
  tap('Your turn. A nutcracker has two handles joined by a pin at one end. Where is the pivot?','<div class="tv-big">Where is the pivot on a nutcracker?</div>',['the pin at the end','the nut','your hand'],0,'Not that one. Which point stays still while the handles turn?')],
 walk:lWalk,
 cue:it=>/^lg/.test(it&&it.key||'')?'Find the pivot. Does the other end go the same way or the opposite way?':bankCue(LV,'Which point stays still while the lever turns?')(it),
 why:[mc('Why do the two ends of a see-saw move opposite ways?','The pivot is between them',['The ends are different colours','The bar bends in the middle'],'The bar turns about the pivot in its middle. One side goes down. The other side goes up.'),
  mc('Why is it easier to push a lever far from the pivot?','A push far from the pivot has a bigger turning effect',['The bar is lighter at the end','The load gets smaller'],'Push far from the pivot. Then a small push can move a big load.'),
  mc('Why are scissors two levers?','Each blade is a bar that turns',['They have two finger holes','They are made of metal'],'A lever is a bar that turns about a pivot. Both halves of the scissors turn about the screw.')]});
}
})();
