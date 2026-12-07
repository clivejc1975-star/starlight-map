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
 return[b(r[0],ch.length?V.chips(ch.map(esc)):''),rv(`${it.why?it.why+' ':''}So the answer is: ${A(it)}.`)]};
const bankCue=(tab,dflt)=>it=>it&&tab[strip(it.say)]?tab[strip(it.say)][1]:dflt;

/* =================== K:make:healthy (Year 1) =================== */
if(has('K:make:healthy')){
const HT={
 'What should you do before cooking?':['Germs on your hands can get into food and make people poorly. Jumping or putting a coat on does not change your hands. Which choice gets the germs off?','What gets germs off your hands?'],
 'How many portions of fruit and vegetables should we try to eat each day?':['Fruit and vegetables keep us well, so we need several portions every day. One a day is not enough, and none is even worse. Which choice gives you lots?','Is one portion a day enough to keep you well?'],
 'Which is the best drink to have lots of?':['Fizzy pop and milkshake taste nice, but they have lots of sugar, which harms your teeth. Which drink has no sugar at all?','Which drink has no sugar?'],
 'Which is a treat to have only sometimes?':['A treat is a food with lots of sugar, so we only have it sometimes. Apples and carrots are fruit and vegetables, good to eat every day. Which one is full of sugar?','Which one is full of sugar?'],
 'Which food helps you grow and repair your body?':['Protein foods help you grow and mend. Crisps have lots of salt and lollipops have lots of sugar: they are treats. Which choice is protein food?','Which choice is a protein food?'],
 'Which food gives you energy for the day?':['Starchy foods give you energy. Salt and ice cubes give you no energy at all. Which choice is a starchy food?','Which choice is a starchy food?'],
 'What should you do with fruit before you eat it?':['Fruit has been picked, packed and touched by lots of hands, so it may have dirt and germs on its skin. Which choice gets them off?','What gets dirt off fruit?'],
 'How do you cut soft fruit safely?':['A knife is sharp, so you need a grown-up and a way to keep your fingers away from the blade. Waving a knife or cutting on your lap is how people get hurt. Which choice keeps your fingers safe?','Which way keeps your fingers away from the blade?'],
 'Why do we eat lots of different foods?':['Each kind of food does a different job: giving energy, helping you grow, keeping you well. Could one food do every job?','Does one food do every job?'],
 'What should you do if food is past its use-by date?':['The use-by date is the last day the food is safe to eat. After it, germs may have grown in it, even if it looks fine. Would it be safe for you, or for a friend?','Is it safe to eat after the use-by date?'],
 'Which tool keeps your hands safe when you take hot things out of the oven?':['Hot things burn. You need something thick that keeps the heat off your hands. A thin paper towel or a spoon would not. Which choice is thick enough?','What keeps the heat off your hands?'],
 'What makes a healthy plate?':['A healthy plate has some of each kind of food, because each kind does a different job. Is a plate of only one food healthy?','Does it have some of each kind of food?']};
T.fix('K:make:healthy',{
 lesson:()=>[
  b('Cooking starts with being clean. Wash your hands before you cook, and wash fruit and vegetables before you eat them. Washing gets dirt and germs off.',V.chips(['🧼 hands','🍎 fruit'])),
  b('Stay safe. A grown-up takes hot things out of the oven with thick oven gloves. To cut soft fruit, a grown-up helps: make a bridge with your hand over the fruit and cut under the bridge, so the knife stays away from your fingers.',V.chips(['🧤 oven gloves','🌉 bridge hold'])),
  b('Look for the use-by date on the packet. It is the last day the food is safe to eat. After that day, do not eat it, even if it looks fine.'),
  b('Foods do different jobs. Fruit and vegetables keep us well: try for at least five portions a day. Starchy food like bread, rice and pasta gives energy. Protein like beans, fish and eggs helps us grow and mend.',V.chips(['🥦 keep well','🍞 energy','🥚 grow'])),
  b('A healthy plate has lots of fruit, vegetables and starchy food, some protein, and a little milk or cheese. Sweets, crisps and fizzy drinks have lots of sugar or salt, so they are treats, for sometimes. Water is the best everyday drink.'),
  b('Let\'s try one. Which is the best snack for every day: a lolly, a banana or a chocolate bar? Check each one. A lolly is mostly sugar. A chocolate bar has lots of sugar too. A banana is a fruit, one of your five a day. So the banana is the best everyday snack.',V.chips(['🍭 lolly','🍌 banana','🍫 chocolate bar'])),
  tap('Your turn. Which lunch is the healthiest? Check each one.','<div class="tv-big">Which lunch is the healthiest?</div>',['a cheese sandwich, an apple and water','crisps, sweets and fizzy pop','just a chocolate bar'],0,'Not that one. Does it have lots of sugar? Look for fruit, starchy food and water.')],
 walk:bankWalk(HT,['Ask: is it clean, safe and good for your body? Check each choice.','Is it clean, safe and good for your body?']),
 cue:bankCue(HT,'Is it clean, safe and good for your body?'),
 why:[mc('Why do we wash our hands before we cook?','To get germs off, so they do not get into the food',['To make our hands warm','So the food tastes sweeter'],'Germs on our hands can get into food and make people poorly. Washing gets them off.'),
  mc('Why are sweets a treat for sometimes, not for every day?','They have lots of sugar, which is bad for our teeth',['They are too small to eat','They are always green'],'Lots of sugar harms our teeth, so we keep sweets for now and then.'),
  mc('Why do we eat starchy food like bread and pasta?','It gives us energy',['It cleans our teeth','It keeps us cold'],'Starchy foods give our bodies energy to run, play and think.'),
  mc('Why should you not eat food after its use-by date?','Germs may have grown in it, and they could make you poorly',['It will taste too sweet','It gets too heavy to lift'],'The use-by date is the last safe day. After it, germs can grow in the food even if it looks fine.')]});
}

/* =================== K:make:struct (Year 2) =================== */
if(has('K:make:struct')){
const SP={
 'st-tower':['Look at the bottom of each tower. A tower tips over when its base is narrow, or when the heavy part is up at the top. Which one has a wide bottom and nothing heavy up high?','Look at the bottom of each tower: is it wide?'],
 'st-tri':['Look at what each shape stands on. A thin shape on a narrow base tips easily, and so does a shape that is heavy at the top. Which one sits on a wide base and gets narrower as it goes up?','Which one sits on a wide base?'],
 'st-br':['Weight pushes down on the middle of a bridge. A flat sheet bends there, and a cut sheet has nothing in the middle at all. Which bridge has something underneath that keeps its shape when it is pushed?','Which bridge has something under it that will not squash?']};
const ST={
 'How can you make a sheet of card stiffer?':['Wet card goes floppy, and cutting it in half only makes it smaller. What could you do to the card with your hands so that it stops bending?','Which choice stops the card bending?'],
 'Which shape makes structures like pylons and cranes strong?':['Pylons and cranes are made of lots of metal bars. Push a square and it squashes flat. Which shape keeps its shape when it is pushed?','Which shape does not squash when it is pushed?'],
 'A tower keeps falling over. What could you do?':['A tower falls when it tips over the edge of its base. A heavy top or a thin tower tips even more easily. What could you change at the bottom?','Look at the bottom of the tower.'],
 'Why are tall buildings built on deep foundations?':['Foundations are the strong base dug into the ground under a building. Think of a tall building in strong wind. What does a strong base stop it doing?','What does a strong base stop a building doing?'],
 'Which is a structure?':['A structure is built to hold its shape and carry weight. Can you build it, or put things on it? Check each choice.','Is it built to hold its shape and carry weight?'],
 'What would make a paper cup tower stronger?':['A tower tips over when it stands on something narrow or shaky. Look at each choice: what is the tower standing on, and is that narrow, shaky, or wide and steady?','What is the tower standing on?'],
 'Which is the strongest way to build a brick wall?':['A single tall pile of bricks tips over, and gaps leave weak spots. Look at a real brick wall outside: how are the bricks laid?','How are the bricks laid in a real wall?'],
 'Why does a tent have triangle shapes?':['A tent must stand up in the wind without squashing flat. Its colour and softness do not hold it up. What is special about the shape?','What does the tent\'s shape need to do?'],
 'Standing up, which holds more weight: flat paper or paper rolled into a tube?':['Stand a flat sheet of paper on its edge and it flops over. What happens when you roll the same paper up: does it get floppier or stiffer?','Does rolling paper make it floppier or stiffer?']};
const sWalk=it=>{const P=SP[it.key];if(P){const a=A(it);const pic=`<div class="tv-row">${it.opts.join('')}</div>`;
  return[b(P[0],pic),rv(`${it.why} So it is ${a}.`,`<div style="max-width:200px">${it.opts[it.ans]}</div>`)]}
 return bankWalk(ST,['Look for a wide base, triangles, or folds. Check each choice.',''])(it)};
const chair=(k)=>`<svg viewBox="0 0 120 120" width="110" height="110">${k==='wide'?'<rect x="30" y="50" width="60" height="10" fill="#4cc9f0" stroke="#3b2448" stroke-width="3"/><line x1="34" y1="60" x2="12" y2="112" stroke="#3b2448" stroke-width="6"/><line x1="86" y1="60" x2="108" y2="112" stroke="#3b2448" stroke-width="6"/>':k==='one'?'<rect x="30" y="50" width="60" height="10" fill="#ff5fa2" stroke="#3b2448" stroke-width="3"/><line x1="60" y1="60" x2="60" y2="112" stroke="#3b2448" stroke-width="4"/>':'<rect x="20" y="10" width="80" height="40" fill="#b388ff" stroke="#3b2448" stroke-width="3"/><rect x="40" y="50" width="40" height="10" fill="#ffd166" stroke="#3b2448" stroke-width="3"/><line x1="50" y1="60" x2="50" y2="112" stroke="#3b2448" stroke-width="4"/><line x1="70" y1="60" x2="70" y2="112" stroke="#3b2448" stroke-width="4"/>'}<line x1="0" y1="114" x2="120" y2="114" stroke="#3b2448" stroke-width="3"/></svg>`;
T.fix('K:make:struct',{
 lesson:()=>[
  b('A structure is something built to hold its shape and carry weight, like a bridge, a tower or a tent. Four tricks make a structure strong.'),
  b('Trick 1: a WIDE base. A tower with a wide bottom is hard to tip over. Keep heavy things at the bottom, not the top. Tall buildings stand on deep foundations: a strong base dug into the ground, so they do not topple or sink.',V.chips(['▭ wide base','⬇️ heavy at the bottom'])),
  b('Trick 2: TRIANGLES. Push a square and it squashes flat. Push a triangle and it keeps its shape. That is why pylons, cranes and tents use triangles.',V.chips(['🔺 keeps its shape','◻️ squashes'])),
  b('Trick 3: FOLD or ROLL it. A flat card bends, but fold it into a zigzag or roll it into a tube and it gets much stiffer. Trick 4: lay bricks overlapping, so each brick sits across the join below it and the weight spreads out.',V.chips(['📜 tube','〰️ zigzag','🧱 overlap'])),
  b('Let\'s try one. Which shelf will hold a heavy book: a flat sheet of paper, the same paper folded into a zigzag, or a wet sheet? Flat paper bends in the middle, and wet paper goes floppy. The folds stop the paper bending. So the zigzag shelf holds the book.'),
  tap('Your turn. Which teddy chair will not tip over?','<div class="tv-big">Which chair will not tip over?</div>',[chair('wide'),chair('one'),chair('top')],0,'Not that one. Look at the bottom: is it wide? Is it heavy at the top?')],
 walk:sWalk,
 cue:it=>it&&SP[it.key]?SP[it.key][1]:bankCue(ST,'Look for a wide base, triangles, or folds.')(it),
 why:[mc('Why does a wider base stop a tower falling over?','It is harder to tip it over the edge of a wide base',['It makes the tower lighter','It makes the tower taller'],'To fall, a tower must tip past the edge of its base. A wide base puts that edge further away, so it is much harder to tip.'),
  mc('Why do pylons and cranes use lots of triangles?','Triangles do not squash out of shape',['Triangles look pretty','Triangles are lighter than air'],'A triangle keeps its shape when it is pushed, so the structure stays strong.'),
  mc('Why does folding card into a zigzag make it stiffer?','The folds stop it bending in the middle',['The folds make it heavier','Folding turns it into a new material'],'Each fold stands up like a little wall, so the card cannot bend easily any more.')]});
}

/* =================== K:make:mech (Year 2) =================== */
if(has('K:make:mech')){
const MT={
 'A see-saw goes up and down on a pivot. What mechanism is it?':['Watch how it moves: it turns about one fixed point in the middle. It does not roll along or slide in a line. Which mechanism turns about a pivot?','Does it turn about a point, slide, or roll?'],
 'A toy car rolls along. What helps it roll?':['Watch the toy car: the round parts under it go round and round on rods as it rolls. Which choice turns round on a rod?','What goes round and round under the car?'],
 'In a pop-up book you pull a tab and a picture moves across. What is it?':['The picture moves across in a straight line when you pull the tab. It does not turn or roll. Which mechanism moves in a straight line?','Does it move in a straight line, turn or roll?'],
 'Which has a wheel and axle?':['Look at each choice: which one has round parts that roll round on rods? Does a book or a spoon roll?','Which one has wheels that roll?'],
 'Which uses a lever?':['A lever is a bar that turns about a fixed point. Can a sock or an apple turn about a point? Look for the one with a long handle that rocks on a point.','Which one is a bar that turns about a point?'],
 'Which uses a slider?':['A slider moves along in a straight line. A big wheel goes round, and a see-saw turns about its middle. Which one moves straight along?','Which one moves straight along?'],
 'What does an axle do?':['An axle is the rod through the middle of a wheel. Does a rod paint, or make a noise? What does the wheel do on it?','What does the wheel do on the rod?'],
 'What does a lever need to move round?':['A lever turns about one fixed point, like the middle of a see-saw. Water and batteries do not hold a lever up. What is that fixed point called?','What is the fixed point a lever turns about?'],
 'Which uses wheels and an axle?':['Wheels and an axle roll round. Does a kite or a glove roll along on wheels? Check each choice.','Which choice has wheels that turn on rods?'],
 'A picture of a bird flaps its wings when you push a strip up and down. What makes it move?':['When you push the strip, the wings turn about a split pin. Wheels roll round, and ice does nothing. Which mechanism turns about a pin?','Does it turn about a pin, or roll round?'],
 'Which mechanism helps a wheelbarrow carry heavy things?':['A wheelbarrow has one wheel at the front. A slider moves in a line, and "nothing" cannot help. What does the wheel let the barrow do?','What does the wheel let the barrow do?'],
 'A drawer moves in and out. What mechanism is it?':['Pull a drawer out and push it back: it moves along in a straight line. It does not turn about a point or roll round. Which mechanism moves in a straight line?','Does it move in a straight line, turn or roll?']};
T.fix('K:make:mech',{
 lesson:()=>[
  b('A mechanism is a part that makes something move. To name one, watch HOW it moves.'),
  b('Does it TURN about one fixed point? That is a LEVER, and the point is called the PIVOT. A claw hammer is a lever: its head rocks on the wood, which is the pivot, so pushing the handle down lifts the nail out.',V.chips(['⚖️ lever','📍 pivot'])),
  b('Does it move along in a STRAIGHT LINE? That is a SLIDER, like the zip on your coat going up and down.',V.chips(['↔️ slider'])),
  b('Does it ROLL round? That is a WHEEL turning on a rod called an AXLE. The axle lets the wheel turn, like on a pram or a skateboard.',V.chips(['🛞 wheel and axle'])),
  b('Let\'s try one. A garden roller rolls along the grass. Watch it: the big drum goes round and round on a rod through its middle. Going round on a rod means a wheel and axle.'),
  tap('Your turn. A shower curtain moves along its rail. What mechanism is it?','<div class="tv-big">A shower curtain moves along its rail. What is it?</div>',['a slider','a lever','a wheel and axle'],0,'Not that one. Does the curtain turn about a point, roll round, or move straight along?')],
 walk:bankWalk(MT,['Watch how it moves: does it turn about a pivot, slide in a line, or roll round?','Does it turn about a pivot, slide in a line, or roll round?']),
 cue:bankCue(MT,'Does it turn about a pivot, slide in a line, or roll round?'),
 why:[mc('How can you tell a slider from a lever?','A slider moves in a straight line, a lever turns about a pivot',['A slider is always red','A lever has wheels'],'Watch how it moves: straight along means slider, turning about a point means lever.'),
  mc('Why does a toy car need axles?','The wheels turn round on them, so the car can roll',['They make the car heavier','They stop the wheels turning'],'An axle is the rod the wheel turns on. Without it the wheels could not go round.'),
  mc('Why is a see-saw a lever?','It is a bar that turns about a pivot',['It rolls along on wheels','It slides in a straight line'],'A lever is a bar that turns about a fixed point. A see-saw turns about its middle.')]});
}

/* =================== K:make:design (Year 2) =================== */
if(has('K:make:design')){
const DT={
 'What do designers do first?':['You cannot cut or paint until you know what you are making. What must you decide before anything else?','What do you need to know before you start?'],
 'What order do makers work in?':['Can you test something before it is made? Can you make it before you know what to make? Put the three steps in the only order that works.','Can you test something that is not made yet?'],
 'A lunch box for a 5-year-old must be easy to open. Which is best?':['The criterion is "easy to open" for a 5-year-old. Could small hands undo 6 tiny clips? Would they always have a key? Check each box against the criterion.','Check each one: is it easy for small hands to open?'],
 'You test your boat and it sinks. What do you do?':['A test that fails tells you something must change. Giving up fixes nothing, and new paint will not stop it sinking. What would make the next boat better?','What would make the next test go better?'],
 'Why draw your design before you make it?':['A drawing comes before the making. Does it let you skip the making? Is wasting paper ever a reason? What does a plan help you do?','What does a plan help you do?'],
 'A chair for a teddy must hold its weight. How do you check?':['The criterion is "hold the teddy\'s weight". Can colour or smell tell you if it holds weight? Which test really checks that?','Which test checks what it must do?'],
 'Which question helps you judge a product?':['A product is made to do a job. Being big or expensive does not mean it works. Which question checks the job?','Which question checks the job it was made for?'],
 'A bag must be waterproof. Which material fits the criterion?':['The criterion is "waterproof": water must not get through. Think about what happens to paper and tissue when they get wet.','What happens to each material when it gets wet?'],
 'What is a design criterion?':['A criterion is not a tool or a thing you draw with. Think of "easy to open" or "waterproof": what are those?','Think of "waterproof". What kind of thing is that?'],
 'Your puppet\'s arm falls off. What could you improve?':['Look at what went wrong: the arm fell off. Where was it attached to the body? More colours or a bigger puppet will not hold an arm on.','Which part failed?'],
 'Who might you ask what they think of your design?':['You made it for someone. Who knows best whether it works for them?','Who did you make it for?'],
 'Why look at products that already exist?':['Copying exactly is not designing, and breaking things helps nobody. What can you learn from things that already work?','What can you learn from things that already work?']};
T.fix('K:make:design',{
 lesson:()=>[
  b('Designers work in four steps, always in this order, because each step needs the one before it.',steps(['1. Design: who is it for? What must it do? Draw a plan.','2. Make: build it.','3. Test: try it out.','4. Improve: fix what did not work, then test again.'])),
  b('Each thing a design must do is a design CRITERION, like "easy to open" or "waterproof". Two or more are called CRITERIA. Choose materials and parts that meet them.'),
  b('Before you make, look at products that already exist for ideas, and draw your design so you can plan it and show it to other people.'),
  b('To judge a product, ask: does it do its job well for the person it is for? Ask that person what they think. When a test fails, find the part that failed and improve that part.'),
  b('Let\'s try one. Sam\'s kite must fly in the wind. He tests it and it falls straight down. Sam does not give up, and he does not just paint it. He looks for the part that failed: the tail is too heavy. He makes the tail lighter and tests again.'),
  tap('Your turn. A pencil case must keep pencils from falling out. Which is a design criterion for it?','<div class="tv-big">Which is a design criterion?</div>',['it must close tightly','it is my favourite','it was made on a Monday'],0,'Not that one. A criterion is something the design must DO.')],
 walk:bankWalk(DT,['Ask: who is it for, and what must it do? Check each choice against that.','Who is it for? What must it do?']),
 cue:bankCue(DT,'Who is it for? What must it do?'),
 why:[mc('Why do we test a design before we finish?','To find out what needs improving',['To make it look nicer','Because testing makes it bigger'],'A test shows what works and what does not, so you know what to improve.'),
  mc('Why do designers ask who the product is for?','Different people need different things from it',['So they can write a name on it','Because every product must be for a grown-up'],'A lunch box for a small child must be easy to open; one for a grown-up may not need to be. The user decides the criteria.'),
  mc('Why must you make something before you test it?','You can only try out something that exists',['Testing is always the first step','Making is quicker than testing'],'A test means trying the real thing, so it has to be made first.')]});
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
 if(!twice.length)return`In the ${ORD[i]} net every square lands on a different face.`;
 const one=twice.length===1&&cnt[FN.indexOf(twice[0])]===2;
 const many=twice.length===1?`${cnt[FN.indexOf(twice[0])]} squares all land on the ${twice[0]}`:`squares land twice on the ${twice.join(' and on the ')}`;
 return`In the ${ORD[i]} net ${one?'two squares both land on the '+twice[0]+', so one face is left open':many+', so some faces are left open'}${block(sq)?' (it has a 2 by 2 block)':''}.`};
const cWalk=it=>{const L=parse(it);const a=A(it);
 if(!L)return[b('Pick a square in the middle as the base and fold the rest up in your head. Do two squares land on the same face?'),rv(`${it.why||''} So the answer is: ${a}.`)];
 return[b('All three nets have 6 squares, so counting cannot tell you: that is the usual mistake. Fold each one in your head. Start from the blue base square and fold up the squares touching it as sides, then fold the rest. Watch for two squares landing on the same face. A 2 by 2 block of squares never folds into a cube.',nets3(L,'base')),
  rv(`${L.map(verdict).join(' ')} So the answer is: ${a}.`,nets3(L,'all'))]};
const GOOD=[[0,1],[1,0],[1,1],[1,2],[2,1],[3,1]],BAD=[[0,0],[0,1],[1,0],[1,1],[2,1],[3,1]];
const TAPN=[[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0]],[[0,0],[1,0],[1,1],[1,2],[1,3],[2,3]],[[0,0],[0,1],[1,1],[1,2],[2,1],[2,2]]];
T.fix('K:make:cubenet',{
 lesson:()=>[
  b('A cube has 6 square faces: a base, a lid and 4 sides. A cube net is 6 squares that fold up so that each square covers a DIFFERENT face.',V.chips(['6 squares','6 different faces'])),
  b('Having 6 squares is not enough. To check a net, pick a square in the middle as the base. Fold up the squares touching it: they become sides. Then keep folding the rest, one square at a time.',net(GOOD,'base')),
  b('This net works. The base has 4 squares round it, so they fold up as front, back, left and right. The last square folds over the top as the lid. 6 squares, 6 different faces: it is a cube net!',net(GOOD,'all')),
  b('This net has a 2 by 2 block. Fold it: two squares both land on the same face (red), so one face is left open. It is not a cube net. A 2 by 2 block never works, because only 3 faces of a cube meet at a corner, not 4.',net(BAD,'all')),
  tap('Your turn. Fold each net in your head. Which one folds into a cube?','<div class="tv-big">Which net folds into a cube?</div>',TAPN.map(n=>net(n,'plain')),1,'Not that one. Pick a base and fold: do two squares land on the same face?')],
 walk:cWalk,
 cue:'Pick a base square and fold the rest up in your head. Do two squares land on the same face?',
 why:[mc('Why is a row of 6 squares not a cube net?','Rolled up, squares 5 and 6 land on squares 1 and 2, and two faces stay open',['It has too many squares','Cubes cannot have nets'],'Fold a row round: squares 1 to 4 make a tube. Square 5 lands back on square 1 and square 6 on square 2, so the two ends of the tube are never covered.'),
  mc('How many squares must a cube net have?','6',['4','8'],'A cube has 6 faces, and each square of the net covers one face.'),
  mc('Why can a net with a 2 by 2 block of squares never fold into a cube?','Four squares meet at one corner, but only three faces of a cube meet at a corner',['The block is too heavy to fold','A cube has no square faces'],'Look at a corner of a cube: three faces meet there. Four squares round one point cannot all fold onto a cube corner.')]});
}

/* =================== K:make:shell (Year 3) =================== */
if(has('K:make:shell')){
const SH={
 'What is a shell structure?':['Shell or frame? A frame is made of struts with gaps between them. A solid block is not hollow at all. Which choice is hollow with a thin outside?','Is it hollow with a thin outside, or made of struts?'],
 'Which of these is a frame structure?':['A frame is made of thin struts joined together, with gaps between them. An egg and a drinks can are hollow with a thin skin all round. Which choice is built from struts?','Which one is made of struts with gaps?'],
 'The flaps on a net that you glue down are called…':['Lids and hinges open and close. Which word is for the small flaps round the edge of a net that get glued under the next face?','Lids and hinges open. Which word is for a flap you glue down?'],
 'Before folding card neatly, you should…':['Wetting card makes it soggy, and cutting along a fold line splits the net in two. To fold neatly you press a line into the card first, without cutting. Which choice does that?','How do you make a neat line to fold on, without cutting?'],
 'Why is corrugated card so strong for its weight?':['Corrugated card is not metal, and it is light, not heavy. Look at its edge: what is in the middle?','Look at the edge: what is in the middle?'],
 'A cube net is made of six squares. It folds into…':['Count the faces. A pyramid has triangle faces and a cylinder has round ends. Which shape has 6 square faces?','Which shape has 6 square faces?'],
 'A net of two triangles and three rectangles folds into…':['The two triangles are the ends, and the three rectangles join them. A cube has only squares, and a cone has a round base. Which shape has two triangle ends?','Which shape has two triangle ends?'],
 'Why is a paper tube stronger than a flat sheet of the same paper?':['Tubes are not heavier, and it is still the same paper. So only the shape changed. What does a tube\'s round wall do with a push?','Only the shape changed. What does a tube do with a push?'],
 'What must good packaging do?':['Think about a box of eggs in a shop. What would happen if it fell apart? How would you know what is inside? Which choice does both jobs?','Think of an egg box: what jobs does it do?'],
 'How can you make the corners of a card box stronger?':['Corners are where faces are joined, so they are the weak spots. Cutting or wetting makes them weaker. How could you add strength at a join?','How could you add strength at a join?'],
 'Which is a natural shell structure?':['Natural means not made by people. A web is threads with gaps, like a frame, and a tree trunk is solid. Which is hollow with a hard outer case?','Which is hollow with a hard outer case?'],
 'Why draw the net on the inside of the card?':['Once the box is folded, which side can you see and which side is hidden? The card does not fold itself, and pencil does not change the glue.','Which side is hidden when the box is folded?'],
 'Which is the safest way to score card?':['Scoring only presses a line into the card; it does not need a sharp edge. A knife on your knee and your teeth are both dangerous. Which way keeps sharp edges away from you?','Which way keeps sharp edges away from you?']};
const prism='<svg width="200" height="172" viewBox="0 0 200 172"><g fill="#ffe7a8" stroke="#3b2448" stroke-width="2"><rect x="10" y="56" width="60" height="60"/><rect x="70" y="56" width="60" height="60"/><rect x="130" y="56" width="60" height="60"/><polygon points="70,56 130,56 100,4"/><polygon points="70,116 130,116 100,168"/></g></svg>';
T.fix('K:make:shell',{
 lesson:()=>[
  b('A SHELL structure is hollow with a thin outer skin, like a box, an egg or a snail shell. A FRAME structure is made of struts (thin rods or bars) joined together with gaps between them, like a climbing frame.',V.chips(['📦 shell','🥚 shell','🧗 frame'])),
  b('A net is a flat shape that folds up into a 3D shape. Six squares in the right pattern fold into a cube. Two triangles and three rectangles fold into a triangular prism, shaped like a tent.',prism),
  b('To make a box from a net: draw it on the inside of the card, so the lines are hidden, cut it out, score the fold lines, fold, then glue the small flaps, called tabs. To score, a grown-up helps you run the blunt back of the scissors along a ruler.',steps(['1. Draw on the inside','2. Cut out','3. Score the folds','4. Fold','5. Glue the tabs'])),
  b('Shape makes thin card strong. A flat sheet bends, but rolled into a tube a push is shared all the way round. Corrugated card has a wavy layer inside that stops it bending. Corners get stronger with small card triangles or strips glued inside.'),
  b('Packaging has two jobs: protect the product so it does not break, and tell people about it, like what it is and how to use it.'),
  b('Let\'s try one. Which is a shell structure: a bicycle frame, a football, or a ladder? A bicycle frame and a ladder are bars joined with gaps, so they are frames. A football is hollow with a thin skin all round, so the football is a shell structure.'),
  tap('Your turn. A net has 4 triangles and 1 square. What does it fold into?','<div class="tv-big">4 triangles and 1 square fold into…</div>',['a square-based pyramid','a cube','a cylinder'],0,'Not that one. Which shape has a square base and triangle sides?')],
 walk:bankWalk(SH,['Shell or frame? Check each choice against what you learned.','Shell or frame?']),
 cue:bankCue(SH,'Is it hollow with a thin skin, or made of struts?'),
 why:[mc('Why is an egg strong even though its shell is thin?','Its curved shape spreads a push all round the shell',['Its shell is very thick','Eggs are made of metal'],'A curved shell shares a push over its whole surface, so even a thin shell can be strong.'),
  mc('Why do we score card before folding it?','So the card folds neatly along a straight line',['So the card becomes waterproof','So the net is cut out'],'The scored line is pressed in, so the card bends exactly there and the fold is crisp and straight.'),
  mc('Why do nets have tabs?','They give the faces something to be glued to',['They make the box heavier','They hide the pencil lines'],'Each tab folds under the next face and is glued to it, which holds the box together.')]});
}

/* =================== K:make:lever (Year 3) =================== */
if(has('K:make:lever')){
const LV={
 'What is the pivot of a lever?':['A lever is a bar that turns. When it turns, one point stays still and everything else moves round it. Is that the heaviest end, the handle, or something else?','Which point stays still when it turns?'],
 'Which of these is a lever?':['A lever is a bar that turns about a fixed point. A drawer slides in a straight line, and a marble just rolls. Which choice is a bar turning about a point?','Which one is a bar turning about a point?'],
 'Where is the pivot on a pair of scissors?':['Open and close the scissors. The tips move, and the finger holes move. Which part stays still while the blades turn?','Which part stays still when the blades open and close?'],
 'To lift a heavy box with a long lever, where is it easiest to push?':['Think of a door: it is hard to push near the hinges and easy near the handle. The hinge is the door\'s pivot. Pushing on top of the box does not use the lever at all. So where on a lever is a push easiest?','Is a door easier to push near the hinge or far from it?'],
 'On a wheelbarrow, what is the pivot?':['Lift the handles of a wheelbarrow. Your hands move up and the load moves up. Which part stays on the ground in one place while the barrow tips?','Which part stays still while the barrow tips?'],
 'A grown-up and a small child want to balance on a see-saw. What should happen?':['Far from the pivot, a person turns the see-saw more; near it, less. The grown-up is heavier, so they turn it more. Who should move in to make it fair?','Who turns the see-saw more: the heavier or the lighter person?'],
 'A lever has a pivot, a load and…':['The pivot is the point it turns on, and the load is what it moves. What is the third part: the thing you give to make it move?','What do you give a lever to make it move?'],
 'Which helps you prise the lid off a tin of paint?':['To prise a lid up you need a stiff bar to push down on, with the rim of the tin as the pivot. A sponge squashes, and paper bends.','Which one is a stiff bar that will not bend?'],
 'What is a pair of pliers?':['Look at pliers: two bars cross at a pin, and each bar turns about that pin. What do we call a bar that turns about a pin?','Each half turns about a pin. What is that?'],
 'A crowbar rests on a small stone and lifts a heavy rock. Where is the pivot?':['The crowbar turns as you push it down. Your hand moves, and the rock moves up. Which point stays still while the bar turns?','Which point stays still while the bar turns?']};
const lWalk=it=>{const m=/^lg([LR])(up|down)$/.exec(it.key||'');
 if(m){const side=m[1]==='L'?'left':'right',other=m[1]==='L'?'right':'left';
  return[b(`Put your finger on the pivot: it is in the middle of the bar. The ${side} end is pushed ${m[2]}. The bar is one stiff piece turning about the pivot, so the ${other} end cannot stay still. Does it go the same way, or the opposite way?`,it.html),
   rv(`${it.why} So the answer is: ${A(it)}.`,it.html)]}
 return bankWalk(LV,['Find the pivot: which point stays still while the lever turns?','Which point stays still while it turns?'])(it)};
const spoon='<svg width="260" height="120" viewBox="0 0 260 120"><rect x="140" y="70" width="100" height="44" fill="#9fb3d1" stroke="#3b2448" stroke-width="2"/><rect x="150" y="60" width="80" height="10" fill="#d9d9d9" stroke="#3b2448" stroke-width="2"/><line x1="20" y1="30" x2="175" y2="66" stroke="#a0703c" stroke-width="8" stroke-linecap="round"/><circle cx="140" cy="68" r="5" fill="#d62d5c"/><text x="104" y="96" font-size="13" fill="#3b2448" font-family="sans-serif">pivot</text></svg>';
T.fix('K:make:lever',{
 lesson:()=>[
  b('A lever is a bar that turns about a fixed point called the PIVOT. The push or pull you give is the EFFORT. The thing the lever moves is the LOAD.',V.chips(['▲ pivot','✋ effort','📦 load'])),
  b('To find the pivot, ask: which point stays still while the rest turns? On a see-saw it is the middle. On a door it is the hinge. Some tools, like nutcrackers and tongs, are two levers joined at one pivot.'),
  b('When the pivot is in the middle, between the two ends, the ends move opposite ways, like a see-saw. When the pivot is at one end, like a box lid on its hinge, the whole bar swings the same way.'),
  b('Distance matters. The further from the pivot you push, the less effort you need: a small push far away makes a big force near the pivot. That is why a door is easy to push at the handle and hard near the hinges. To balance a see-saw, the heavier person sits closer to the pivot.'),
  b('Let\'s try one. A spoon lifts the lid of a tin. The rim of the tin is the pivot, in between the handle and the lid. Push the handle down, and the tip under the lid goes the opposite way: up. The long handle means a small push lifts the stiff lid.',spoon),
  tap('Your turn. A nutcracker has two handles joined by a pin at one end. Where is the pivot?','<div class="tv-big">Where is the pivot on a nutcracker?</div>',['the pin at the end','the nut','your hand'],0,'Not that one. Which point stays still while the handles turn?')],
 walk:lWalk,
 cue:it=>/^lg/.test(it&&it.key||'')?'Find the pivot. Does the other end go the same way or the opposite way?':bankCue(LV,'Which point stays still while the lever turns?')(it),
 why:[mc('Why do the two ends of a see-saw move opposite ways?','The pivot is between them, so as one end turns down the other turns up',['The ends are different colours','The bar bends in the middle'],'The stiff bar turns about the pivot in its middle, so one side goes down while the other side goes up.'),
  mc('Why is it easier to push a lever far from the pivot?','A push far from the pivot has a bigger turning effect',['The bar is lighter at the end','The load gets smaller'],'The further from the pivot you push, the more turning effect your push has, so a small push can move a big load.'),
  mc('Why are scissors two levers?','Each blade and its handle is a bar that turns about the same pivot',['They have two finger holes','They are made of metal'],'A lever is a bar turning about a pivot. Each half of the scissors is a bar, and both turn about the screw in the middle.')]});
}
})();
