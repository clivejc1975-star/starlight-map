/* audit 7 Dec 2026: fixes for the units in packet computing-dt-5 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:code:decomp, K:code:sheet, K:code:data (Year 6), K:make:tool (Reception), K:make:join, K:make:pickmat, K:make:food (Year 1).
   The fact units get a lesson that teaches every kind of question in the bank, a worked example, and a TAP on a scenario that is not in the bank;
   a walk-through written for each question (method and likely mistake first, the answer only in the reveal); a cue for each question;
   and understanding questions about the unit's own idea. */
(function(){const T=TEACH;if(!window.LK)return;
const V=T.v,A=T.A,strip=T.strip;
/* the voice reads words, not emoji or symbols */
const sayClean=t=>strip(t).replace(/\p{Extended_Pictographic}️?/gu,'').replace(/[▭◇⬭]/g,'').replace(/\s+([:,.!?])/g,'$1').replace(/\s+/g,' ').trim();
const b=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:sayClean(o.say||text)}));
const rv=(text,html,o={})=>b(text,html,Object.assign({reveal:true},o));
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
const mc=(q,a,w,why)=>()=>{const o=shuf([a,...w]);return{say:q,opts:o,ans:o.indexOf(a),why}};
const optRow=it=>it&&it.opts?`<div class="tv-row">${it.opts.map(o=>`<span class="tv-chip">${o}</span>`).join('')}</div>`:'';
const qText=it=>strip(it&&it.say||'');
const endP=s=>/[.?!]["”]?$/.test(s)?s:s+'.';
/* a fact unit: Q = {question text: [cue, first-miss method beat, reason]} */
const factUnit=(key,o)=>{if(!T.U[key])return;
 const walk=it=>{const e=o.Q[qText(it)];const a=A(it);
  if(!e)return[b(o.gen,optRow(it)),rv(`So the answer is: ${endP(a)}`)];
  const r=endP(e[2]);const has=strip(r).toLowerCase().includes(strip(a).toLowerCase());
  return[b(e[1],optRow(it)),rv(has?r:`${r} So the answer is: ${endP(a)}`)]};
 const lesson=()=>[...o.intro,...o.work,{text:o.tap.text,say:sayClean(o.tap.say||o.tap.text),html:o.tap.html||'',tap:{opts:o.tap.opts,ans:o.tap.ans,no:o.tap.no||'Not that one. Ask the question again: what must it do?'}}];
 T.fix(key,{lesson,walk,cue:it=>{const e=it&&o.Q[qText(it)];return e?e[0]:o.gen},why:o.why})};

/* =========================== K:code:decomp (Year 6) =========================== */
factUnit('K:code:decomp',{gen:'Which idea is this question about: parts, details, repeats, flowchart shapes or testing?',
 intro:[b('Decomposition means breaking a big problem into smaller parts. Then you build and test each part on its own.',V.chips(['🏅 sports day app','= races','scores','timetable','prizes']),{say:'Decomposition means breaking a big problem into smaller parts. Then you build and test each part on its own. A sports day app breaks into races, scores, a timetable and prizes.'}),
  b('Abstraction means leaving out the details you do not need, so the important part is clear. The Tube map shows the stations and lines, but leaves out the streets.'),
  b('When the same steps repeat, put them in a loop. A procedure (or function) is a set of steps with a name, so you can use them again and again.'),
  b('Plan before you code, with a flowchart. A rounded shape starts or ends it. A rectangle is an action, like "move 10 steps". A diamond is a decision: it asks a yes or no question.',V.chips(['⬭ start or end','▭ action','◇ decision']),{say:'Plan before you code, with a flowchart. A rounded shape starts or ends it. A rectangle is an action, like move 10 steps. A diamond is a decision: it asks a yes or no question.'}),
  b('Test each small part as you build it. Try lots of different inputs. Test anything dangerous in a simulation first.')],
 work:[b('Watch me break one down: "Make a quiz game." The parts are: the questions, checking each answer, the score, and the end screen. Each part is small enough to build and test on its own.',V.chips(['❓ questions','✔️ check','🔢 score','🏁 end screen']),{say:'Watch me break one down: make a quiz game. The parts are: the questions, checking each answer, the score, and the end screen. Each part is small enough to build and test on its own.'})],
 tap:{text:'Your turn. You are writing a program that draws a house. What is a good way to start?',opts:['write all of it in one go','break it into parts: walls, roof, door, windows','choose the colours and stop'],ans:1,no:'Not that one. Which choice splits the big job into parts?'},
 Q:{'In computing, what does decomposition mean?':['De-compose means take apart. What gets taken apart?','To de-compose something is to take it apart. In computing, what do we take apart, and into what? Careful: for food, decompose means going rotten, but this question is about computing.','Decomposition means breaking a big problem into smaller parts, so each part is easier to solve.'],
  'You are making a maze game. Which is a sensible way to break it down?':['Look for the choice that splits the game into parts.','To break a game down, list the separate parts you could build one at a time. Which choice is a list of parts? Doing it all in one go is not breaking it down.','Player moves, walls, goal and score are separate parts, and each one can be built and tested on its own.'],
  'Why test a program in small parts?':['If something goes wrong, where would you look?','Imagine your whole program fails. If you tested everything at once, the bug could be anywhere. What if you had tested it one small part at a time?','Test one small part at a time. If something fails, the bug must be in that part. So it is easier to find.'],
  'What is a procedure (or function) in a program?':['A procedure has a name. What do you do with it?','Think of a procedure called "draw square". You write its steps once and give them a name. What can you do with that name later?','A procedure is a named set of instructions you can use again: write the steps once, then use the name every time you need them.'],
  'In a flowchart, what does a diamond shape mean?':['Which flowchart shape has two ways out?','Two arrows come out of a diamond, and the program follows only one of them. What has to happen at the diamond before it can choose?','A diamond asks a question, like "Is it raining?". The answer is yes or no, and the program follows that arrow: a decision with a yes or no answer.'],
  'In a flowchart, what does a rectangle mean?':['What is written inside rectangles, like "move 10 steps"?','Rectangles are the most common shape in a flowchart. Read what goes inside them, like "boil the water" or "move 10 steps". Is that asking a question, starting the chart, or something else?','A rectangle holds one step the program carries out, like "move 10 steps": an action or instruction.'],
  'In a flowchart, what does a rounded shape mean?':['Where do the rounded shapes sit in a flowchart?','Look at where the rounded shapes go in a flowchart: right at the top and right at the bottom. What happens at the top and at the bottom of a flowchart?','A rounded shape marks where the flowchart starts and where it stops: start or end.'],
  'Why plan an algorithm before you write the code?':['When is a mistake quickest to fix?','A mistake in a plan can be rubbed out in seconds. The same mistake hidden in a long program is a bug you have to hunt for. So when is the best time to find a problem?','Planning first lets you think it through and spot problems early, on paper, before they become bugs in your code.'],
  'What is abstraction?':['Think of the Tube map. What does it leave out?','Abstraction is not the same as decomposition. Think of the Tube map: it shows stations and lines, but not the streets, houses or trees. What has the map maker done with those details?','Abstraction means leaving out details you do not need, so the important part is clear. The Tube map leaves out the streets so the lines are clear.'],
  'Why might engineers test a traffic light program in a simulation first?':['What could go wrong if you tested on a real road?','A simulation is a pretend version on a computer. If the program has a bug and you test it on a real road, what could happen? What if it goes wrong in the pretend version?','In a simulation a bug causes no crashes and costs nothing. So it is safe and cheap to test there first.'],
  'Breaking down "make a cup of tea": which is one smaller part?':['Which choice is a job you could do as one step?','A smaller part is one job you can actually do, one step of making the tea. Is being thirsty a job? Is owning a kitchen a step?','Boil the water is one small job, one step of making tea. The other two are not steps at all.'],
  'You spot the same three steps written five times. What should you do?':['Repeated steps: is there a way to write them only once?','When the same steps are written again and again, the program gets long and hard to check. Which choice lets you write the steps only once?','A loop repeats steps, and a procedure names steps so you can use them again. Either way you write them once: put them in a loop or a procedure.'],
  'Which tells you a program works as it should?':['How can you be sure it works every time, not just once?','A program that works for one input might fail for another. Think of a quiz that asks for your age. What should you try typing in to check it properly?','Test it with different inputs: an ordinary one like 9, ones at the limits like 0 or 100, and a wrong one like "cat". If it copes with all of them, it works as it should.']},
 why:[mc('Why do programmers break a big problem into parts?','Each small part is easier to build and test',['Big problems are more fun','It makes the program longer'],'A small part has fewer steps. So you can get it working and test it. Then move on to the next part.'),
  mc('What is the difference between decomposition and abstraction?','Decomposition splits a problem into parts; abstraction leaves out details you do not need',['They mean the same thing','Abstraction splits a problem into parts; decomposition leaves out details'],'Decomposition is breaking a problem into parts. Abstraction is hiding detail, like the Tube map hiding the streets.'),
  mc('Why test each part as soon as you build it, not all at the end?','If a test fails, the bug must be in the part you just added',['Testing at the end is always quicker','Small parts never have bugs'],'When only one part is new, you know exactly where to look for the bug.'),
  mc('A flowchart box says "Is it raining?". Why is it a diamond, not a rectangle?','It asks a yes or no question, so the chart splits two ways',['Diamonds are for the first step','Rectangles cannot hold words'],'Rectangles hold actions. A question needs the decision shape, so the flowchart can go two different ways.')]});

/* =========================== K:code:sheet (Year 6) =========================== */
{const COLS=['A','B','C'];
 const tbl=(v,f,hi=[])=>`<table class="c36s"><tr><th></th>${COLS.map(c=>`<th>${c}</th>`).join('')}</tr>${v.map((r,i)=>`<tr><th>${i+1}</th>${r.map((x,j)=>`<td${hi.includes(COLS[j]+(i+1))?' style="background:#ffe48a"':''}>${x}</td>`).join('')}</tr>`).join('')}${f?`<tr><th>4</th><td colspan="3" class="f">${f}</td></tr>`:''}</table>`;
 const parse=it=>{const m=/^sh([\d,]+)(=.+)$/.exec(it&&it.key||'');if(!m)return null;const n=m[1].split(',').map(Number);if(n.length!==9)return null;
  const v=[n.slice(0,3),n.slice(3,6),n.slice(6,9)];const val=c=>v[+c[1]-1][COLS.indexOf(c[0])];const f=m[2];let s;
  if((s=/^=SUM\(([A-C])(\d):([A-C])(\d)\)$/.exec(f))){const cells=s[1]===s[3]?[1,2,3].map(r=>s[1]+r):COLS.map(c=>c+s[2]);const xs=cells.map(val);return{v,f,op:'sum',a:cells[0],z:cells[2],cells,xs,ans:xs.reduce((p,q)=>p+q,0)}}
  if((s=/^=([A-C]\d)([+*-])([A-C]\d)$/.exec(f))){const cells=[s[1],s[3]],xs=cells.map(val),op=s[2];return{v,f,op,cells,xs,ans:op==='+'?xs[0]+xs[1]:op==='*'?xs[0]*xs[1]:xs[0]-xs[1]}}
  return null};
 const sayF=f=>f.replace(/^=SUM\(([A-C]\d):([A-C]\d)\)$/,'equals SUM of $1 to $2').replace(/^=/,'equals ').replace(/\*/g,' times ').replace(/\+/g,' plus ').replace(/-/g,' take away ').replace(/\s+/g,' ');
 const SYM={'+':'+','*':'×','-':'−'},WORD={'+':'plus','*':'times','-':'take away'};
 const walk=it=>{const P=parse(it);if(!P)return[b('Find each cell the formula names: column letter first, then row number. Write each number in, then work it out.'),rv(`So the formula shows ${A(it)}.`)];
  const find=P.cells.map((c,i)=>`${c} is ${P.xs[i]}`).join(', ');
  if(P.op==='sum'){const mid=P.cells[1];return[
   b(`The formula is ${P.f}. SUM adds up every cell from ${P.a} to ${P.z}, so that is ${P.cells.join(', ')}. Find each one, column letter first, then row number: ${find}.`,tbl(P.v,P.f,P.cells),{say:`The formula is ${sayF(P.f)}. SUM adds up every cell from ${P.a} to ${P.z}, so that is ${P.cells.join(', ')}. Find each one: ${find}.`}),
   b(`Now add all three: ${P.xs.join(' + ')}. Careful: do not leave out ${mid}, the cell in the middle of the range.`,'',{say:`Now add all three: ${P.xs.join(' plus ')}. Careful: do not leave out ${mid}, the cell in the middle of the range.`}),
   rv(`${P.xs.join(' + ')} = ${P.ans}. So the formula shows ${P.ans}.`,'',{say:`${P.xs.join(' plus ')} is ${P.ans}. So the formula shows ${P.ans}.`})]}
  const warn=P.op==='+'?['The + sign means add, so do not times them.','The plus sign means add, so do not times them.']:P.op==='*'?['The * sign means times, so do not add them.','The star sign means times, so do not add them.']:['The minus sign means take away: the first cell take away the second.','The minus sign means take away: the first cell take away the second.'];
  return[b(`The formula is ${P.f}. Find each cell, column letter first, then row number: ${find}.`,tbl(P.v,P.f,P.cells),{say:`The formula is ${sayF(P.f)}. Find each cell, column letter first, then row number: ${find}.`}),
   b(`${warn[0]} Now work out ${P.xs[0]} ${SYM[P.op]} ${P.xs[1]}.`,'',{say:`${warn[1]} Now work out ${P.xs[0]} ${WORD[P.op]} ${P.xs[1]}.`}),
   rv(`${P.xs[0]} ${SYM[P.op]} ${P.xs[1]} = ${P.ans}. So the formula shows ${P.ans}.`,'',{say:`${P.xs[0]} ${WORD[P.op]} ${P.xs[1]} is ${P.ans}. So the formula shows ${P.ans}.`})]};
 const cue=it=>{const P=parse(it);if(!P)return 'Find each cell: column letter first, then row number. Then work it out.';
  return P.op==='sum'?'SUM adds every cell in the range, including the one in the middle.':P.op==='*'?'Find each cell: column letter, then row number. The * sign means times.':P.op==='-'?'Find each cell: column letter, then row number. Then take the second away from the first.':'Find each cell: column letter, then row number. Then add them.'};
 const G=[[3,6,2],[5,4,6],[8,1,9]];
 if(T.U['K:code:sheet'])T.fix('K:code:sheet',{
  lesson:()=>[b('A spreadsheet is a grid of cells. A cell is named by its column letter first, then its row number. The yellow cell is in column B, row 2, so it is called B2.',tbl(G,'',['B2'])),
   b('A formula starts with =. It tells the spreadsheet to work something out. To work out a formula, find each cell it names and write its number in: =A1+C2 is 3 + 6 = 9.',tbl(G,'=A1+C2',['A1','C2']),{say:'A formula starts with an equals sign. It tells the spreadsheet to work something out. To work out a formula, find each cell it names and write its number in. Equals A1 plus C2: A1 is 3 and C2 is 6, and 3 plus 6 is 9.'}),
   b('In a formula, * means times and - means take away. =B2*C1: B2 is 4 and C1 is 2, so 4 × 2 = 8. =A3-B1: A3 is 8 and B1 is 6, so 8 − 6 = 2.',tbl(G,'',['B2','C1']),{say:'In a formula, the star sign means times, and the minus sign means take away. Equals B2 times C1: B2 is 4 and C1 is 2, so 4 times 2 is 8. Equals A3 take away B1: A3 is 8 and B1 is 6, so 8 take away 6 is 2.'}),
   b('SUM adds up every cell in a range. =SUM(A1:A3) means A1, A2 and A3, including A2 in the middle: 3 + 5 + 8 = 16. =SUM(A2:C2) adds along row 2: 5 + 4 + 6 = 15.',tbl(G,'=SUM(A1:A3)',['A1','A2','A3']),{say:'SUM adds up every cell in a range. Equals SUM of A1 to A3 means A1, A2 and A3, including A2 in the middle: 3 plus 5 plus 8 is 16. Equals SUM of A2 to C2 adds along row 2: 5 plus 4 plus 6 is 15.'}),
   {text:'Your turn. What will =SUM(B1:B3) show? Find each cell first.',say:'Your turn. What will equals SUM of B1 to B3 show? Find each cell first.',html:tbl(G,'=SUM(B1:B3)'),tap:{opts:['11','7','10'],ans:0,no:'Not that one. B1, B2 and B3: did you add all three?'}}],
  walk,cue,
  why:[mc('What does =SUM(A1:A3) add up?','A1, A2 and A3',['only A1 and A3','A1 three times'],'A1:A3 is a range: every cell from A1 to A3, so A2 in the middle is included too.'),
   mc('Which cell is in column C, row 2?','C2',['2C','B3'],'A cell name gives the column letter first, then the row number.'),
   mc('A1 is 6 and B1 is 3. What does =A1*B1 show?','18',['9','63'],'The * sign means times: 6 × 3 = 18. Adding them would give 9.'),
   mc('Why does a formula give a new answer when you change a number in one of its cells?','It works the answer out again from the cells it names',['You have to type the answer in again','The numbers in a spreadsheet are random'],'A formula uses whatever is in its cells, so when a cell changes, it works the answer out again.')]});
}

/* =========================== K:code:data (Year 6) =========================== */
const DB=V.table([['Name','Legs','Can fly'],['robin','2','yes'],['cat','4','no'],['bee','6','yes']],{head:true,fs:22});
factUnit('K:code:data',{gen:'Which idea is this: a chart, a database, sorting and filtering, a spreadsheet, a data logger or a survey?',
 intro:[b('Choose the chart for the job. A bar chart compares groups. A line graph shows how one thing changes over time. A pie chart shows the parts of one whole. The bars on a bar chart start at zero, so they compare fairly.',V.chips(['📊 compare groups','📈 change over time','🥧 parts of a whole'])),
  b('A database is like a table. Each row is a record: everything about one thing. Each column is a field: one kind of information, kept for every record.',DB),
  b('Sorting puts the records in order, like fewest legs to most legs. Filtering shows only the records that match a rule, like "can fly", and hides the rest.'),
  b('In a spreadsheet, a cell is named by its column letter, then its row number, like C2. A formula starts with = and works the answer out from the cells, so it updates when a number changes.',V.chips(['C2','=A1+B1']),{say:'In a spreadsheet, each cell has a name. It is the column letter, then the row number, like C2. A formula starts with an equals sign. It works the answer out from the cells. So it changes when a number changes.'}),
  b('A data logger uses a sensor to take readings by itself, again and again, over time. And a survey question with a few set choices gives answers you can count.')],
 work:[b('Watch me: a library list puts its books in A to Z order by title. Every book is still there, just in a new order. So that is sorting.')],
 tap:{text:'Your turn. The library computer now shows only the books by Roald Dahl and hides all the others. What is that called?',opts:['sorting','filtering','a record'],ans:1,no:'Not that one. Are some books hidden, or just put in order?'},
 Q:{'Which graph best shows how the temperature changes through a day?':['Is it comparing groups, or showing change over time?','The temperature goes up and down as the day goes on. Is this comparing different groups, or showing how one thing changes over time? Which chart is made for that?','Line graphs show how something changes over time, so a line graph shows the temperature through the day.'],
  'Which chart best compares how many pupils have each kind of pet?':['Is it comparing groups, or showing change over time?','Each kind of pet is a separate group: cats, dogs, fish. Are you comparing groups, or showing change over time? Which chart is made for that?','Bar charts compare groups: one bar for each kind of pet, so a bar chart.'],
  'Which chart best shows how a whole class gets to school, as parts of the whole?':['Which chart shows the parts of one whole?','The whole class is one whole, split into walkers, car riders and bus riders. Which chart is a circle cut into slices, one slice for each part?','A pie chart is a circle cut into slices, and each slice is part of the whole class.'],
  'In a database of animals, all the information about one animal is…':['Is it everything about one thing, or one kind of information?','Picture the database as a table. Each row holds everything about one animal. Each column is one kind of information, like "number of legs". Which word means a whole row: everything about one thing?','One row, with everything about one animal, is a record. A field is just one kind of information.'],
  'In a database of animals, "number of legs" for every animal is…':['Is it everything about one thing, or one kind of information?','Picture the database as a table. "Number of legs" is one column: one kind of information, kept for every animal. A whole row about one animal is a record. So what is one column called?','One kind of information, kept for every record, is a field. "Number of legs" is a field.'],
  'Putting results in order from smallest to largest is called…':['Is it putting things in order, or hiding some?','Smallest to largest is about order. Nothing is hidden: everything is still there, just moved. Which word means putting records in order?','Putting records in order, like smallest to largest, is sorting.'],
  'Showing only the animals that can fly is called…':['Is it putting things in order, or hiding the ones that do not match?','Only the animals that can fly are shown: the rest are hidden, not moved into order. Sorting only changes the order. Which word means hiding the records that do not match?','A filter hides the records that do not match a rule, so showing only the fliers is filtering.'],
  'In a spreadsheet, the cell in column B, row 3 is called…':['Column letter first, then row number.','A cell name is the column letter first, then the row number, like A1 or C2. Which choice follows that pattern, with the right column and the right row?','Column B, row 3: letter first, then number, so the cell is B3. 3B has them the wrong way round.'],
  'Why use a formula instead of typing the answer yourself?':['What happens if a number in one of the cells changes?','Imagine you type the total in yourself, then one of the numbers changes. Your typed total is now wrong. A formula looks at its cells every time. What does it do when a cell changes?','A formula works the answer out again from its cells, so it updates when the numbers change. A typed answer does not.'],
  'A data logger with a temperature sensor…':['A sensor senses. A log is a record kept over time.','A sensor senses things, like a thermometer. A log is a record written down over time. So what does a data logger with a temperature sensor do, even when nobody is there?','A data logger takes readings again and again by itself and saves them: it measures and records the temperature on its own over time.'],
  'What does every spreadsheet formula start with?':['Which sign tells the spreadsheet to work something out?','Think of the formulas in the lesson, like the one that added A1 and B1. Which sign did every one of them start with?','Every formula starts with the equals sign, =. It tells the spreadsheet to work something out.'],
  'Which survey question is easiest to count the answers to?':['Which question has a few set answers you can count?','To count answers, everyone has to choose from the same few choices. Which question has set choices? Which ones would get long answers, all different?','"Which of these four fruits do you like best?" has set choices, so you can count how many people chose each fruit.'],
  'Why should the bars on a bar chart start from zero?':['What happens to small differences if the bars start higher up?','Imagine two bars, 50 and 52. If the bars start at 48, not 0, the 52 bar looks twice as tall as the 50 bar. Is that a fair picture of the numbers?','Starting at zero keeps each bar the true height, so the bars can be compared fairly.']},
 why:[mc('Why is a line graph good for showing the temperature through a day?','It shows how one thing changes over time',['It compares different groups','It shows parts of a whole'],'The line joins readings taken one after another, so you can see the temperature rise and fall.'),
  mc('What is the difference between a record and a field?','A record is everything about one thing; a field is one kind of information',['They are the same thing','A field is everything about one thing; a record is one kind of information'],'In a table, a record is a row (one animal) and a field is a column (like "number of legs").'),
  mc('Why does a bar chart that starts at 40, not 0, mislead you?','Small differences look much bigger than they are',['The bars are the wrong colour','It cannot show numbers over 40'],'Cutting off the bottom of the bars makes a small gap look huge, so the bars no longer compare fairly.'),
  mc('Why is a survey question with set choices easier to count?','Everyone picks from the same few answers, so you can tally each one',['It is shorter to read','Nobody can answer it'],'With set choices, you count how many picked each one. Free answers are all different, so they are hard to count.')]});

/* =========================== Maker Workshop =========================== */
/* K:make:tool (Reception) */
factUnit('K:make:tool',{gen:'What job do you need to do?',
 intro:[b('Every tool has a job. First ask: what job do I need to do?'),
  b('Scissors cut. Glue makes things stick. A ruler measures, and helps you draw straight lines.',V.chips(['✂️ cut','🧴 stick','📏 measure'])),
  b('A spoon stirs. A rolling pin rolls dough flat. A hammer hits nails, with a grown-up.',V.chips(['🥄 stir','🪵 roll','🔨 hit'])),
  b('A hole punch makes holes. A paintbrush paints. A grater grates cheese. A ruler measures.',V.chips(['🕳️ holes','🖌️ paint','🧀 grate','📎 hold'])),
  b('Carry scissors closed, with the points down, and walk.')],
 work:[b('I want to cut a ribbon. Scissors cut. So I use the scissors!',V.chips(['🎀 ribbon','✂️']))],
 tap:{text:'Your turn. You want to stir your soup. What is the job? Which tool?',opts:['📏 a ruler','🥄 a spoon','✂️ scissors'],ans:1,no:'Not that one. The job is stirring. Which tool stirs?'},
 Q:{'Which tool cuts paper?':['What is the job? Cutting. Which one has blades?','What is the job? Cutting the paper. Which of these has two sharp blades that snip?','Scissors have two blades. Snip! Scissors cut paper.'],
  'What do you use to stick paper together?':['What is the job? Sticking. Which one is sticky?','The job is sticking paper. Which one is sticky?','Glue is sticky, so glue holds the paper together.'],
  'Which tool draws a straight line?':['Which one has a long, straight edge?','The job is a straight line. Which one has a long, straight edge?','A ruler has a long, straight edge. Hold it still and draw along it: a ruler.'],
  'Which tool rolls dough flat?':['Which one is long and round, for rolling?','The job is rolling dough flat. Which one is long and round?','It is long and round. It rolls the dough flat: a rolling pin.'],
  'Which tool stirs a cake mixture?':['What is the job? Stirring round and round.','The job is stirring the mix. Which one can you stir with?','It is long and strong. It stirs the mix: a wooden spoon.'],
  'Which tool knocks in a nail?':['Which one is heavy and hard, for hitting?','The job is hitting a nail. Which one is heavy and hard?','It is heavy and hard. It hits the nail in: a hammer. Only with a grown-up!'],
  'Which tool makes holes in paper?':['What is the job? Making holes.','The job is making a hole in paper. Which one do you press down?','You press it down. It cuts a round hole: a hole punch.'],
  'Which tool do you paint a picture with?':['Which one can hold paint?','What is the job? Painting. Which one has soft hairs that pick up paint?','It has soft hairs that hold the paint: a paintbrush.'],
  'Which tool grates cheese?':['What is the job? Grating: making tiny strips.','The job is grating cheese. Which one has lots of little sharp holes?','It has little sharp holes: a grater. Keep your fingers away!'],
  'How do you carry scissors safely?':['How do you keep the sharp points safe?','Scissors have sharp points. How do you keep the points safe?','Closed, points down, and walk. Then the sharp points cannot hurt anyone.'],
  'Which tool measures how long something is?':['What is the job? Measuring.','The job is measuring. Which one has numbers on it?','A ruler has numbers on it. It tells you how long things are.'],
  'Which holds papers together and slides off again?':['Which one holds papers but comes off again?','The job is holding papers together. Which one slides on and off?','It slides on and holds the papers. Then it slides off: a paper clip.']},
 why:[mc('You need to cut paper. Which tool do you pick?','scissors',['a spoon','a ruler'],'Think of the job. The job is cutting. Scissors cut.'),
  mc('What do scissors have two of?','sharp blades',['wheels','lids'],'The two blades close. Snip! They cut the paper.'),
  mc('What does a rolling pin do to dough?','makes it flat',['cuts it','cooks it'],'It rolls over the dough. It presses it flat.'),
  mc('You walk with scissors. Which way do the points go?','down',['up','at a friend'],'The points are sharp. Keep them down so they do not hurt anyone.')]});

/* K:make:join (Year 1) */
factUnit('K:make:join',{gen:'Must it move, come undone, or be strong?',
 intro:[b('A join holds things together. Must it move? Must it come undone? Must it be strong?'),
  b('Must it turn round? A split pin. Must it come undone? A paper clip. Must it open like a door? A tape hinge.',V.chips(['📌 turn','📎 undo','🚪 hinge'])),
  b('For paper, a stapler. For thin paper, a glue stick. For fabric, a needle and thread.'),
  b('For boxes, strong tape. For wood, nails. Lego clicks together. A hot glue gun is for grown-ups.')],
 work:[b('I want to join two bits of felt. Felt is fabric. So I sew it with a needle and thread.',V.chips(['🧵 sew']))],
 tap:{text:'Your turn. You make a card robot. Its arms must wave. Which join?',opts:['glue','staples','a split pin'],ans:2,no:'Not that one. The arms must turn round. Which join lets them turn?'},
 Q:{"Which join lets a puppet's arm move round?":['Must it move round, or stay still?','The arm must turn. Glue keeps it still. Which join lets it turn?','It holds two bits, but they can still turn: a split pin.'],
  'How do you join two bits of fabric?':['Fabric is soft and bendy. Which join goes through it?','Look at the edges of your clothes. How are they joined?','Sewing makes a strong join. It bends with the fabric.'],
  'Which join can you undo easily and use again?':['Which join slides off without tearing?','Glue stays stuck. Which join can slide off?','It slides on and off. It does not tear the paper: a paper clip.'],
  'What joins two cardboard boxes quickly and strongly?':['Which join holds a box fast?','Boxes are big. A split pin is for things that turn. Which join do you put straight on?','Strong tape sticks straight on and holds the boxes firmly: quick and strong.'],
  'Which join is best for sticking tissue paper on card?':['Tissue paper is thin. Which join will not tear it?','Tissue paper is thin. It tears. Which join will not make a hole?','It sticks and does not tear the paper: a glue stick.'],
  'Which join needs a grown-up because it gets hot?':['Which of these gets hot when you use it?','A glue stick is cool. Which one gets hot?','A glue gun melts glue, so it gets hot. Only grown-ups use a glue gun.'],
  'How can you join two sheets of paper without glue?':['Which one can go through both sheets and hold them?','A crayon just draws. Which one goes through the paper?','It pushes a staple through the paper: with a stapler.'],
  'A join is wobbly. What do you do?':['What would make the join hold better?','The join is wobbly. Will it help to shake it? What will make it hold?','Now it holds: add more tape or a stronger join.'],
  'A flap must open like a door. How do you join it?':['The flap must swing open and shut, like a door.','A door is joined on one side. Which join is on just one edge?','Tape along one edge makes a tape hinge: the flap stays on and swings open and shut.'],
  'How do Lego bricks join together?':['Lego bricks have bumps on top. What do they do?','A Lego brick has bumps on top. You press two together. What happens?','The bumps fit into the holes. They click together. You can pull them apart too.'],
  'What joins wood to wood?':['Wood is hard and heavy. Which join is made for wood?','Wood is hard and heavy. Which join is strong enough?','Wood needs a strong join: nails or wood glue, with a grown-up.'],
  'How do you make paper into a tube?':['What stops rolled-up paper springing open?','A tube is round. How do you make paper round? What stops it opening?','Roll it and tape the edge. The tape stops it opening.']},
 why:[mc('A robot arm must turn. What do you join it with?','a split pin',['glue','tape'],'A split pin holds it in one place. So it can turn round.'),
  mc('A stapler goes into tissue paper. What does it do?','makes a hole',['cleans it','warms it'],'Tissue paper is thin. So we use a glue stick.'),
  mc('You join two things. What do you think of first?','what it must do',['how shiny it is','how new it is'],'Must it move? Must it be strong? Think of that first.'),
  mc('You want your papers apart again later. What do you use?','a paper clip',['glue','a stapler'],'A paper clip slides off. Glue stays stuck.')]});

/* K:make:pickmat (Year 1) */
factUnit('K:make:pickmat',{gen:'What must the material be? Soft, stiff, waterproof, see-through, bendy, light or shiny?',
 intro:[b('What must it be? Soft or stiff? Warm or shiny? Must it keep water out?'),
  b('Waterproof: plastic. Stiff and strong: thick card or lolly sticks. Soft and warm: fabric, felt or wool.',V.chips(['☔ plastic','📦 thick card','🧶 wool'])),
  b('See-through: clear plastic. Bendy: string. Light: thin paper. Shiny: foil. A box is card.'),
  b('Old boxes are great for models: reusing them makes less rubbish, and they are free.')],
 work:[b('I want a sail for a toy boat. Paper goes soggy. Plastic does not. So I pick plastic.',V.chips(['⛵ sail','☔ waterproof','🪶 light']))],
 tap:{text:'Your turn. You make a scarf for a teddy. Which material?',opts:['thick card','tin foil','fabric'],ans:2,no:'Not that one. A scarf must be soft and bendy.'},
 Q:{"What is best for a puppet's soft body?":['What must it be? Soft and bendy.','Your hand goes in the puppet. Card is stiff. Which one is soft?','Felt is soft and bendy. It is good for a puppet.'],
  'A box must be stiff. What do you make it from?':['What must it be? Stiff, so it keeps its shape.','A box must hold its shape. Tissue paper and wool flop over. Which material is stiff?','Thick card is stiff. So the box is strong.'],
  'What is best for a raincoat for a teddy?':['What must it be? Waterproof: it keeps water out.','A raincoat must keep rain out. Paper goes soggy. Which one keeps water out?','Plastic is waterproof: water runs off it, so the teddy stays dry.'],
  'What is best for a boat that floats?':['It must float and keep water out.','A boat must float. A stone sinks. Paper goes soggy. Which one floats?','A plastic tub keeps water out. It floats too.'],
  'You want to see through a window. What do you make it from?':['What must it be? See-through.','You look out of a window. Which one can you see through?','You can see through clear plastic. So it makes a good window.'],
  "What is best for a teddy's warm blanket?":['What must it be? Soft and warm.','A blanket must be soft and warm. Foil is cold. Which one is soft?','Wool is soft and warm. It makes a cosy blanket.'],
  'What is best for a strong bridge model?':['What must it be? Stiff and strong.','A bridge must be stiff. String is floppy. Which one is stiff and strong?','Lolly sticks are stiff and strong. So the bridge is strong too.'],
  'What is best for making a necklace?':['What must it be? Bendy, to go round your neck.','It goes round your neck. Card is stiff. Which one is bendy?','String is bendy. So it can go round your neck.'],
  'What would make a shiny robot?':['What must it be? Shiny.','Which one is shiny, like a mirror?','Tin foil is shiny, so it makes a shiny robot.'],
  'What is best for a kite that must be light?':['Which would be easy for the wind to lift?','The wind lifts a kite. So is it heavy or light?','Thin plastic is light. The wind can lift it.'],
  'What material are most junk-model boxes made of?':['Think of a cereal box. Is it heavy? Can you tear it?','Think of a cereal box. Can you see through it? Is it heavy? Can you tear it?','Cereal boxes, like most junk-model boxes, are made of card: thin, stiff and light.'],
  'You make a robot from old boxes. Why is that good?':['You throw an old box away. What happens to it?','You can throw a box away. Or you can make a robot with it. Which is better?','Reusing a box means less rubbish, and it costs nothing: it makes less rubbish and is free.']},
 why:[mc("Why would you NOT make a teddy's raincoat from paper?",'Paper is not waterproof',['Paper is too shiny','Paper is too heavy'],'A raincoat must keep water out. Paper goes soggy.'),
  mc('A box must be stiff. What do you pick?','thick card',['tissue paper','wool'],'Thick card is stiff. Tissue paper flops.'),
  mc('You pick a material. What do you ask first?','What must it do?',['Is it pretty?','Is it big?'],'A raincoat must keep water out. A blanket must be warm. The job comes first.'),
  mc('The wind must lift a kite. What do you make it from?','thin plastic',['wood','stone'],'Thin plastic is light. Wood and stone are heavy.')]});

/* K:make:food (Year 1) */
factUnit('K:make:food',{gen:'Did it grow on a plant, or did an animal give it to us?',
 intro:[b('Food comes from plants or animals. Did it grow? Or did an animal give it to us?'),
  b('From animals: milk from cows, eggs from hens, honey from bees. Cheese and butter are made from milk.',V.chips(['🐄 milk','🐔 eggs','🐝 honey'])),
  b('Bread is made from wheat. Chips are made from potatoes. Wheat and potatoes are plants.',V.chips(['🌾 bread','🥔 chips','🍎 fruit'])),
  b('Apples grow on trees. Carrots grow under the ground. Peas grow in pods.')],
 work:[b('Yoghurt is made from milk. Milk comes from cows. So it comes from an animal.',V.chips(['🥣 yoghurt','🥛','🐄']))],
 tap:{text:'Your turn. Strawberry jam is made from strawberries. Does it come from a plant or an animal?',opts:['🐄 an animal','🌱 a plant'],ans:1,no:'Not that one. Do strawberries grow, or does an animal give them?'},
 Q:{'Where does most of our milk come from?':['Which farm animal is milked every day?','A hen lays eggs. A bee makes honey. Which one gives us milk?','Most of our milk comes from cows. Farmers milk them every day.'],
  'Where do the eggs we eat for breakfast come from?':['Eggs are laid by birds. Which one is a bird?','Birds lay eggs. Which one is a bird?','Hens are birds, and hens lay the eggs we eat.'],
  'What is bread made from?':['Bread is made from flour. Where does flour come from?','Bread is made from flour. Flour is made from a plant in a field. Which one?','Wheat makes flour. Flour makes bread.'],
  'What are chips made from?':['Chips come from a vegetable that grows under the ground.','Chips come from a vegetable. It grows under the ground. Which one?','Chips are cut from potatoes, which grow under the ground.'],
  'Who makes honey?':['Which one visits flowers?','Honey comes from the sweet juice in flowers. What flies from flower to flower?','Bees collect nectar from flowers and make it into honey.'],
  'What is cheese made from?':['Cheese comes from an animal. What do we get from cows?','Cheese comes from an animal. What do we get from cows?','Cheese is made from milk. The milk goes thick. Then it is pressed.'],
  'Where do apples grow?':['Do apples grow up high, or under the ground?','Apples hang up high. Where do apples grow?','Apples grow on trees: apple trees.'],
  'Where do carrots grow?':['Which part of the carrot plant do we eat?','We eat the root of a carrot. Where do roots grow?','A carrot is a root. Roots grow under the ground.'],
  'Which food comes from a plant?':['Which one grew on a plant?','An egg comes from a hen. Cheese is made from milk. Which one grew on a plant?','Bananas grow on a plant. So a banana comes from a plant.'],
  'Which food comes from an animal?':['Which one did an animal give us?','A carrot grows. Wheat grows. Which one comes from an animal?','Hens lay eggs. So an egg comes from an animal.'],
  'What is butter made from?':['Butter comes from an animal. Which choice does too?','Corn grows. Oranges grow. Which one comes from an animal?','Butter is made from milk. You shake the cream a lot. It turns into butter.'],
  'Where do peas grow?':['Where are peas hidden before we pick them?','Peas are seeds. They grow in a green case. Where are they?','Peas grow in pods on a plant. Open a pod and the peas are inside.']},
 why:[mc('Cheese is made from milk. Where does milk come from?','a cow',['a tree','a rock'],'A cow gives us milk. So cheese comes from an animal.'),
  mc('A carrot grew in the ground. What is it from?','a plant',['an animal','a rock'],'Did it grow? Then it comes from a plant.'),
  mc('Bread is made from flour. What makes flour?','wheat',['eggs','milk'],'Wheat is a plant. So bread comes from a plant.'),
  mc('Who makes honey?','bees',['cows','trees'],'Bees get juice from flowers. They turn it into honey.')]});
})();
