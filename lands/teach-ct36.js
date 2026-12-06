/* Lessons and walk-throughs for Computing (Robot Garden, 'code') and D&T (Maker Workshop, 'make') Years 3 to 6:
   the 35 skills in lands/code-y36.js and lands/make-y36.js. Inert when those skills are not loaded.
   Walk on a wrong answer: a method beat from the lesson, then her own question worked with the game's own method line
   with the answer hidden ("?"), then (second miss / last beat) the full method and the answer. */
(function(){
const T=TEACH,V=T.v,A=T.A,esc=T.esc,strip=T.strip;
if(!window.LK||!LK.LANDS.code&&!LK.LANDS.make)return;
const b=(text,html,o={})=>T.b(text,html,o);
const rv=(text,html,o={})=>T.b(text,html,Object.assign({reveal:true},o));
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
const box=h=>`<div style="max-width:100%;overflow:auto">${h}</div>`;
const steps=a=>`<div style="text-align:left;font-size:23px;line-height:1.45">${a.map(x=>`<div class="ts">${x}</div>`).join('')}</div>`;
/* hide the answer inside the game's own method line, so a first-miss walk shows the working but not the result */
const reTok=s=>new RegExp('(^|[^0-9A-Za-z£])'+String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![0-9A-Za-z])','gi');
const mask=(line,a)=>{if(!line)return '';const t=strip(a).trim();if(!t)return line;return String(line).replace(reTok(t),'$1?').replace(/\?\./g,'?')};
const has=(skill,land)=>LK.LANDS[land]&&LK.LANDS[land].G&&LK.LANDS[land].G[skill];
/* "which reason explains it": real reasons from the skill's own generator */
const reasonQ=key=>()=>{const g=T.genFor(key);const seen=new Map();for(let i=0;i<60&&seen.size<12;i++){let it;try{it=g()}catch(e){break}if(!it||it.__why||!it.why||/<svg/.test(String(it.opts&&it.opts[0])))continue;const a=A(it);if(a&&!seen.has(it.why))seen.set(it.why,{q:strip(it.say),a:strip(a),w:it.why})}
 const all=shuf([...seen.values()]);const it=all[0];const wr=it?[...new Set(all.slice(1).map(x=>x.w).filter(w=>w!==it.w&&!w.includes(it.a)))].slice(0,2):[];
 if(!it||wr.length<2)return{say:'Why do we check every answer before choosing?',opts:['To pick the one that really fits','To finish faster','Because the first one is always right'],ans:0,why:'Checking each answer stops silly mistakes.'};
 const o=shuf([it.w,...wr]);return{say:`${it.q} The answer is ${it.a}. Which reason explains it?`,opts:o,ans:o.indexOf(it.w),why:it.w}};
const mc=(q,a,w,why)=>()=>{const o=shuf([a,...w]);return{say:q,opts:o,ans:o.indexOf(a),why}};
/* the walk: method beat, her question worked with the answer hidden, then the answer */
const mkWalk=(beats,how)=>it=>{const a=A(it);const q=strip(it.say)+' '+strip(String(a));const best=T.bestBeat(beats,q)||beats[0];
 const pic=it.html?box(it.html):'';const line=it.why||'';
 const mid=how?how(it):(line&&mask(line,a)!==line?`Work it out: ${mask(line,a)}`:`${strip(it.say)} Check each choice against the rule. Which one really fits?`);
 const ch=T.choices(it).filter(x=>!/<svg/.test(x));
 return[b(best.text,best.html,{say:best.say}),b(mid,pic||(ch.length?V.chips(ch.map(esc)):''),{say:strip(mid)}),
  rv(`${line?line+' ':''}So the answer is: ${/<svg/.test(String(a))?'this one':strip(String(a))}.`,/<svg/.test(String(a))?box(a):pic)]};
const add=(land,id,intro,o={})=>{if(!has(id,land))return;const key=`K:${land}:${id}`;const beats=intro.map(x=>typeof x==='string'?b(x):x);const walk=mkWalk(beats,o.how);
 T.add(key,{lesson:T.les(beats,it=>walk(it).slice(1),o.les||{}),walk,cue:o.cue||beats[0].text,why:[...(o.noReason?[]:[reasonQ(key)]),...(o.why||[])]})};
const num=s=>(String(s).match(/\d+(\.\d+)?/g)||[]).map(Number);

/* =================== Computing =================== */
add('code','loop',[b('A loop repeats instructions. "Repeat 3 times ➡️" is the same as ➡️ ➡️ ➡️, but shorter and easier to check.',V.chips(['🔁 3 times ➡️','= ➡️ ➡️ ➡️'])),
 b('To use a loop, count the squares in a straight line. One loop for each straight part of the path.',V.chips(['2 up → 🔁 2 times ⬆️','4 right → 🔁 4 times ➡️'])),
 b('Repeat 4 times "forward, turn right" makes 4 equal sides with 4 right turns: a square.',V.chips(['➡️↻','➡️↻','➡️↻','➡️↻','= ⬜']))],
 {why:[mc('Why use a loop instead of writing the same arrow again and again?','The program is shorter and easier to check',['The robot goes faster','Loops are always right'],'A loop says "do it again" so you write it once.')]});
add('code','loopfix',[b('A loop number says how many times to repeat. To check it, count the squares the robot really has to go in that direction.',V.chips(['🔁 ? times ⬇️','count the dotted squares going down'])),
 b('Count one straight part of the dotted path at a time. The first loop is the first straight part, the second loop is the next one.')],
 {how:it=>`Find the loop with the wrong number. Put your finger on the robot and count the dotted squares in that direction, one at a time.`,
  why:[mc('A loop says repeat 5 times ⬇️ but there are only 3 dotted squares going down. What is wrong?','The number: it should be 3',['The arrow should be ⬆️','Nothing, 5 is fine'],'The loop must repeat once for each square.')]});
add('code','net',[b('The internet is millions of computers joined together, all round the world. The world wide web is the web pages you can visit on it.',V.chips(['💻','🔌','🌍'])),
 b('Messages are split into small packets. Each packet finds its own way, through routers and undersea cables, and they are joined back together at the end.',V.chips(['✉️ → 📦📦📦 → ✉️'])),
 b('A link joins one web page to another. A router connects your home to the internet.')]);
add('code','safe2',[b('Online, keep yourself safe: never share where you live or go to school, and never meet someone you only know online.',V.chips(['🏠✖️','🏫✖️','🤝✖️'])),
 b('If anything worries or upsets you, stop, use the report button, and tell a trusted adult. Being unkind online again and again is cyberbullying.',V.chips(['🛑','🚩 report','🧑‍🏫 tell']))]);
add('code','ifgrid',[b('An "if" lets a program decide. Here, each time round the loop the robot looks at the square ahead.',V.chips(['if blocked → turn right','else → move forward'])),
 b('Run it like the robot: one go at a time. Look ahead. Blocked? Turn right (that uses up a go). Clear? Move one square. Count your goes.')],
 {how:it=>`Put your finger on the robot. ${mask(it.why||'',A(it))} Say each go out loud: look, then turn or move.`});
add('code','cond',[b('If, then, else: the program checks a condition. If it is true, only the "then" part runs. If it is false, only the "else" part runs.',V.chips(['if true → then','if false → else'])),
 b('Put the number into the condition and say it out loud. ≥ means "more than or equal to". = means exactly the same.',V.chips(['13 ≥ 10 ✔','9 ≥ 10 ✖']))],
 {how:it=>`Read the condition, put the number in, and decide: true or false? ${mask(it.why||'',A(it))}`});
add('code','search',[b('Search with a few important keywords, not a whole sentence. "giraffe height" works better than "how tall do giraffes grow please".',V.chips(['giraffe','height'])),
 b('If the results are wrong, add a keyword to make it more exact. Speech marks keep a phrase together.',V.chips(['bat → bat animal','"exact phrase"']))]);
add('code','netsvc',[b('Lots of everyday things are internet services: email, video calls, online maps, saving in the cloud.',V.chips(['✉️','📹','🗺️','☁️'])),
 b('"The cloud" means computers called servers that you reach over the internet. A network shares things like files and printers.')]);
add('code','var',[b('A variable is a labelled box that holds a value. "score = 6" puts 6 in the box called score.',V.chips(['score','6'])),
 b('To trace a program, write the variable down and change it after every line, and every time round a loop.',steps(['score = 6','repeat 2: score = score + 4','→ 10, then 14']))],
 {how:it=>`Trace it: write the variable down, then change it after each line or each time round the loop. ${mask(it.why||'',A(it))}`});
add('code','io',[b('Inputs put information into a computer: keyboards, microphones and sensors. Outputs come out of it: screens, speakers, sirens, motors.',V.chips(['⌨️ 🎤 🌡️ in','🖥️ 🔊 🚨 out'])),
 b('A variable stores a value that can change, like the score or the time left.')]);
add('code','reliable',[b('Not everything online is true. Pictures and videos can be edited, and some sites can be changed by anyone.',V.chips(['📷✂️','❓'])),
 b('Check important facts on several trustworthy sites. A fact can be checked and proved; an opinion is what someone thinks.')]);
add('code','respect',[b('Be kind and fair online. Ask before you share a picture of someone, and never use someone else\'s account.',V.chips(['🙋 ask first','🔒'])),
 b('Use privacy settings, only connect with people you really know, and talk to a trusted adult or Childline (0800 1111) about worries.')]);
add('code','trace',[b('Tracing means running the program in your head, line by line, writing down each variable as it changes.',steps(['x = 1','repeat 3: x = x × 2','→ 2, 4, 8'])),
 b('For a loop inside a loop, the inside one runs all the way through for every turn of the outside one: 3 turns × 4 = 12.')],
 {how:it=>`Trace it line by line and write each value down. ${mask(it.why||'',A(it))}`});
add('code','debug2',[b('To find a bug, read what the program SHOULD do, then check each line against it, from the top.',V.chips(['goal','line 1 ✔','line 2 ✔','line 3 ✖'])),
 b('Common bugs: a counter starting at the wrong number, adding the wrong amount, the wrong angle or the wrong number of repeats.')],
 {how:it=>`Read the goal again. Now check the lines one at a time: does this line do what the goal needs? Stop at the first line that does not.`});
add('code','decomp',[b('Decomposition means breaking a big problem into small parts you can build and test one at a time.',V.chips(['🎮 maze game','= player','walls','goal','score'])),
 b('Plan with a flowchart before coding: rectangles are actions, diamonds are yes or no decisions.',V.chips(['▭ do','◇ ask']))]);
add('code','sheet',[b('A spreadsheet cell is named by its column letter, then its row number: B3 is column B, row 3.',V.chips(['B3 = column B, row 3'])),
 b('A formula starts with =. To work it out, find each cell it names, write its number in, then do the sum. * means times.',V.chips(['=A1+B1','=A2*2']))],
 {how:it=>`Find each cell in the formula: column letter first, then row number. Write each number in, then do the sum.`});
add('code','data',[b('Choose the right chart: bar charts compare groups, line graphs show change over time. Bars start at zero so they compare fairly.',V.chips(['📊 compare','📈 over time'])),
 b('In a database, one record holds everything about one thing. A spreadsheet formula starts with =.')]);

/* =================== Design and technology =================== */
add('make','cubenet',[b('A cube has 6 faces, so a cube net has 6 squares, and every square must fold onto a DIFFERENT face.',V.chips(['6 squares','6 faces'])),
 b('Fold it in your head: pick one square as the bottom and fold the others up round it. If two squares would land on the same face, it is not a cube net. Four in a row with one on each side always works.')],
 {how:()=>'Count the squares in each net: it must be 6. Then fold each net in your head: pick a bottom, fold the rest up. Do two squares land on the same face?',noReason:true,
  why:[mc('Why is a row of 6 squares not a cube net?','The end squares would fold onto the same face, and two faces stay open',['It has too many squares','Cubes cannot have nets'],'Folding a row of 6 wraps round like a tube: squares 1 and 5 meet, and nothing covers the ends.'),
   mc('How many squares must a cube net have?','6',['4','8'],'A cube has 6 faces, one square for each.')]});
add('make','shell',[b('A shell structure is hollow with a thin outer skin, like a box or an egg. A frame structure is made of struts, like a pylon.',V.chips(['📦 shell','🗼 frame'])),
 b('To make a box from a net: draw on the inside, score the fold lines with a ruler, then glue the tabs.')]);
add('make','lever',[b('A lever is a bar that turns about a point called the pivot.',V.chips(['⟋ bar','▲ pivot'])),
 b('Because it turns about the pivot, the two ends move opposite ways: push one end down and the other goes up, like a see-saw.',V.chips(['⬇️ one end','⬆️ other end']))],
 {how:it=>`Find the pivot. Which end is pushed, and which way? The other end is on the far side of the pivot, so it moves the opposite way.`});
add('make','link',[b('A linkage is levers joined together to change a movement: its direction, or how big it is.',V.chips(['lever + lever','= linkage'])),
 b('A fixed pivot pins a lever to the card so it turns on the spot. A loose pivot joins two levers and moves with them. A slider moves in a straight line.')]);
add('make','ktool',[b('Use the right tool: a junior hacksaw cuts dowel, a bench hook or clamp holds the wood, PVA glue joins paper, card and wood.',V.chips(['🪚','🗜️','🧴'])),
 b('Stay safe: goggles for sawing and drilling, a grown-up for the hot glue gun, and measure twice so you cut once.')]);
add('make','plan',[b('Designers plan for the user, the person the product is for. They look at existing products for ideas.',V.chips(['👤 user','🔍 research'])),
 b('Make a quick prototype to test the idea, then improve it: design, make, test, improve. Exploded diagrams and cross-sections show how it fits together inside.')]);
add('make','circuit',[b('A bulb lights only when there is a cell (battery) and a complete loop of wire, with any switch closed.',V.chips(['🔋','➰ complete loop','🔘 closed'])),
 b('To check a circuit, put your finger on the cell and go all the way round the loop. Is there a cell? A gap? An open switch?')],
 {how:it=>`Put your finger on the cell and go round the loop. Check three things: is there a cell, is the loop complete, is the switch closed?`});
add('make','circmc',[b('Electricity flows only round a complete loop. A switch opens and closes a gap in the loop.',V.chips(['closed = on','open = off'])),
 b('Metals like foil are conductors; rubber and plastic are insulators. A motor turns electricity into turning movement.')]);
add('make','season',[b('British food is in season when it grows here naturally: soft fruit and runner beans in summer, apples and pumpkins in autumn, leeks in winter.',V.chips(['☀️ strawberries','🍂 apples','❄️ leeks'])),
 b('Out of season, food is flown or shipped from warmer countries, or grown in heated glasshouses.')]);
add('make','origin',[b('Every food comes from a plant or an animal: chocolate from cocoa beans, pasta from durum wheat, cheese and butter from milk.',V.chips(['🌱 plant','🐄 animal'])),
 b('Some foods are changed before we eat them: churning cream makes butter, pressing milk curds makes cheese.')]);
add('make','stitch',[b('Running stitch goes in and out with gaps: quick but not strong. Back stitch goes back to fill each gap: strong. Blanket stitch neatens an edge.',V.chips(['- - - running','——— back','⌐⌐⌐ blanket'])),
 b('Pin a pattern piece to the fabric before cutting, and leave a seam allowance between the stitches and the edge.')]);
add('make','gear',[b('When gears mesh, the same number of teeth pass on both. Count the teeth that go past: turns × teeth on the driver.',V.chips(['4 turns × 20 teeth','= 80 teeth'])),
 b('Then share those teeth out: each turn of the other gear uses up its own number of teeth. 80 teeth ÷ 10 teeth = 8 turns.'),
 b('A straight belt turns both pulleys the same way. A crossed belt turns them opposite ways.')],
 {how:it=>{const n=num(it.say);if(/teeth/.test(it.say)&&n.length>=3){const [a,t,c]=n;return `Count the teeth that go past: ${t} turns × ${a} teeth = ${t*a} teeth. Now share them: ${t*a} ÷ ${c} = ? turns.`}return `Follow the belt from the first pulley to the second. Is it straight or crossed?`}});
add('make','cam',[b('A cam turns, and the follower resting on it rises and falls: turning movement becomes up-and-down movement.',V.chips(['⟳ cam','⇅ follower'])),
 b('A small gear turning a big gear makes it turn more slowly, but with more force. Gears are in bikes, clocks and whisks.')]);
add('make','frame',[b('Triangles make frames strong: a triangle cannot change shape without bending a side.',V.chips(['△ strong','▭ wobbles'])),
 b('Bridges: a beam is a deck on supports, an arch pushes its load out and down, a suspension bridge hangs from cables between towers. Struts resist squashing; ties resist stretching.')]);
add('make','invent',[b('Great designers and inventors solved real problems: Joseph Swan\'s light bulb, John Logie Baird\'s television, Mary Anderson\'s windscreen wiper.',V.chips(['💡','📺','🚗'])),
 b('Alec Issigonis designed the Mini, Margaret Calvert designed Britain\'s road signs, and Ada Lovelace wrote what is often called the first computer program.')]);
add('make','control',[b('A control program uses inputs (sensors) to decide what outputs (lights, fans, motors) do.',V.chips(['🌡️ in','→ decide','→ 🌀 out'])),
 b('Pick the sensor that measures what matters: temperature for a fan, moisture for a plant, distance for a buggy. Loops repeat sequences like traffic lights.')]);
add('make','cook',[b('Cook safely: check use-by dates, cook chicken until it is hot all the way through, and wash your hands.',V.chips(['📅','🌡️','🧼'])),
 b('Cook healthily: the Eatwell Guide says fruit and vegetables and starchy foods should make up most of what we eat. Use herbs instead of lots of salt.')]);
add('make','scale',[b('To scale a recipe, find the amount for ONE person first: divide by the number of people it serves.',V.chips(['300 g for 4','÷ 4 = 75 g for 1'])),
 b('Then multiply by the number of people you are cooking for: 75 g × 6 = 450 g.')],
 {how:it=>{const n=num(it.say);if(n.length>=3){const [p,q,m]=n;const unit=/ g\b/.test(it.say)?' g':'';return `For 1 person: ${q}${unit} ÷ ${p} = ${q/p}${unit}. Now multiply by ${m}: ${q/p}${unit} × ${m} = ?`}return 'Find the amount for one person first, then multiply.'}});
})();
