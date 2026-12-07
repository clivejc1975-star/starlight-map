/* ---------- MAKER WORKSHOP, Years 3 to 6 (6 Dec 2026) ----------
   KS2 Design and technology programme of study: research and design criteria for a user; annotated sketches, cross-sections, exploded
   diagrams, prototypes, pattern pieces, CAD; choose tools and materials (construction, textiles, electrical, ingredients); judge existing
   products and their own against criteria; key designers and inventors; strengthen, stiffen and reinforce structures; mechanical systems
   (levers, linkages, gears, pulleys, cams); electrical systems (series circuits, switches, bulbs, buzzers, motors); program, monitor and
   control products; healthy diet, prepare and cook mainly savoury dishes, seasonality, and how ingredients are grown, reared, caught, processed.
   Appends steps to the Maker Workshop (lands/make.js). New skill ids only. Her actual making stays off screen and is not marked. */
(function(){
const K=LK,L=K.LANDS.make;if(!L)return;const {rnd,pick,shuffle}=K;const G=L.G;
const NM={cubenet:'🧊 Nets that fold',shell:'📦 Shell structures',lever:'⚖️ Levers',link:'🔗 Linkages',ktool:'🪚 Workshop tools',plan:'📝 Plan and prototype',
 circuit:'💡 Will it light?',circmc:'🔌 Circuits and switches',season:'🍓 Food in season',origin:'🌾 Grown, reared, caught',stitch:'🧵 Textiles and stitches',
 gear:'⚙️ Gears and pulleys',cam:'🎠 Cams',frame:'🌉 Frames and bridges',invent:'💭 Designers and inventors',control:'🤖 Control a product',cook:'🍳 Savoury cooking',scale:'⚖️ Scale a recipe'};
if(L.NAMES)Object.assign(L.NAMES,NM);
{const sk=L.SKN;L.SKN=id=>NM[id]?NM[id].replace(/^\S+ /,''):sk(id)}
L.STEPS.push(
 {id:'d6',name:'Shell structures and nets',yr:'Year 3',y:3,skills:['cubenet','shell']},
 {id:'d7',name:'Levers and linkages',yr:'Year 3',y:3,skills:['lever','link']},
 {id:'d8',name:'Tools, plans and prototypes',yr:'Year 3',y:3,skills:['ktool','plan']},
 {id:'d9',name:'Electrical circuits',yr:'Year 4',y:4,skills:['circuit','circmc']},
 {id:'d10',name:'Seasonal food',yr:'Year 4',y:4,skills:['season','origin']},
 {id:'d11',name:'Textiles and stitches',yr:'Year 4',y:4,skills:['stitch']},
 {id:'d12',name:'Gears, pulleys and cams',yr:'Year 5',y:5,skills:['gear','cam']},
 {id:'d13',name:'Frame structures and bridges',yr:'Year 5',y:5,skills:['frame']},
 {id:'d14',name:'Famous designers and inventors',yr:'Year 5',y:5,skills:['invent']},
 {id:'d15',name:'Programming and controlling products',yr:'Year 6',y:6,skills:['control']},
 {id:'d16',name:'Cook savoury dishes',yr:'Year 6',y:6,skills:['cook','scale']});
if(L.MAKE)Object.assign(L.MAKE,{
 d6:'Make it! Draw a cuboid net with tabs on card, score the folds with a ruler, and glue it into a gift box. Decorate the outside first.',
 d7:'Make it! Make a card with a moving part: two card strips joined by paper fasteners, one pinned to the card as a fixed pivot.',
 d8:'Make it! Design a bookmark for a friend: ask what they like, write three design criteria, sketch and label it, make it, then check it against the criteria.',
 d9:'Make it! With a grown-up, build a circuit with a battery pack, a bulb and a switch made from a paper clip and two split pins.',
 d10:'Make it! Visit a shop or market and find three fruits or vegetables grown in the UK this season. Make a seasonal salad with a grown-up.',
 d11:'Make it! Sew a felt bookmark or pouch: running stitch first, then try back stitch and a blanket stitch edge.',
 d12:'Make it! Make a cam toy: a box with a dowel axle, a card cam and a follower that makes a figure bob up and down.',
 d13:'Make it! Build a bridge from straws and tape that spans two books. Add triangles until it holds a cup of coins.',
 d14:'Make it! Pick an inventor from this step, find one of their designs at home or online with a grown-up, and draw how it works.',
 d15:'Make it! If you have a micro:bit or similar, program it so a light comes on when it gets dark. Otherwise, draw the flowchart.',
 d16:'Make it! With a grown-up, cook a vegetable soup or a pasta sauce: peel, chop with the bridge and claw holds, simmer, and taste.'});
const mc=(Lst,pre)=>()=>{const[q,a,b,w]=pick(Lst);const o=shuffle([a,...b]);return{key:pre+q,say:q,html:'',opts:o.map(x=>`<small style="font-size:22px">${x}</small>`),hear:o,ans:o.indexOf(a),why:w}};
const numOpts=(ans,c)=>shuffle([ans,...shuffle([...new Set(c.filter(x=>x!==ans&&x>0))]).slice(0,2)]);

/* ----- Year 3: nets. A net is tested by rolling a cube over it: it folds into a cube only if all six squares land on different faces. ----- */
const OPP=f=>5-f;
function foldsToCube(sq){const key=p=>p.join(',');const set=new Set(sq.map(key));const st={};st[key(sq[0])]=[0,1,2];const q=[sq[0]];
 while(q.length){const p=q.shift(),[b,n,e]=st[key(p)];for(const[dr,dc,nb]of[[0,1,()=>[e,n,OPP(b)]],[0,-1,()=>[OPP(e),n,b]],[1,0,()=>[OPP(n),b,e]],[-1,0,()=>[n,OPP(b),e]]]){const np=[p[0]+dr,p[1]+dc],k=key(np);if(!set.has(k)||st[k])continue;st[k]=nb();q.push(np)}}
 return new Set(Object.values(st).map(s=>s[0])).size===6}
const norm=sq=>{const r0=Math.min(...sq.map(p=>p[0])),c0=Math.min(...sq.map(p=>p[1]));return sq.map(p=>[p[0]-r0,p[1]-c0]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
function hexomino(){const sq=[[0,0]];const has=(r,c)=>sq.some(p=>p[0]===r&&p[1]===c);while(sq.length<6){const p=pick(sq),d=pick([[0,1],[0,-1],[1,0],[-1,0]]),np=[p[0]+d[0],p[1]+d[1]];if(!has(...np))sq.push(np)}return norm(sq)}
const netSvg=sq=>{const s=30,w=Math.max(...sq.map(p=>p[1]))+1,h=Math.max(...sq.map(p=>p[0]))+1;return`<svg width="${w*s+4}" height="${h*s+4}" viewBox="-2 -2 ${w*s+4} ${h*s+4}">${sq.map(p=>`<rect x="${p[1]*s}" y="${p[0]*s}" width="${s}" height="${s}" fill="#ffe7a8" stroke="#3b2448" stroke-width="2"/>`).join('')}</svg>`};
L.foldsToCube=foldsToCube;
G.cubenet=()=>{let good=null;const bad=[];const seen=new Set();for(let g=0;g<400&&(!good||bad.length<2);g++){const h=hexomino();const k=JSON.stringify(h);if(seen.has(k))continue;seen.add(k);if(foldsToCube(h)){if(!good)good=h}else if(bad.length<2)bad.push(h)}
 const o=shuffle([good,...bad]);return{key:'cn'+JSON.stringify(o),say:'Which net folds up into a cube?',html:'',opts:o.map(netSvg),hear:['the first net','the second net','the third net'],ans:o.indexOf(good),
  why:'Fold it in your head: each square must become a different face. Two squares that would land on the same face mean it is not a cube net.'}};
G.shell=mc([['What is a shell structure?','a hollow structure with a thin outer layer, like a box or an egg',['a frame made of struts','a solid block of wood'],'Shells hold their shape with a thin outer skin.'],
 ['Which of these is a frame structure?','an electricity pylon',['an egg','a drinks can'],'A pylon is made of struts joined together.'],
 ['The flaps on a net that you glue down are called…','tabs',['lids','hinges'],'Tabs hold the faces together.'],
 ['Before folding card neatly, you should…','score along the fold line',['wet the card','cut along the fold'],'Scoring with a ruler makes a crisp fold.'],
 ['Why is corrugated card so strong for its weight?','its wavy middle layer stiffens it',['it is made of metal','it is very heavy'],'The wavy layer is glued between two flat sheets. The waves stop the card bending, but they are mostly air, so it stays light.'],
 ['A cube net is made of six squares. It folds into…','a cube',['a pyramid','a cylinder'],'A cube has 6 faces and every face is a square, so 6 squares fold into a cube. A pyramid has triangle faces and a cylinder has round ends.'],
 ['A net of two triangles and three rectangles folds into…','a triangular prism',['a cube','a cone'],'Two triangle ends joined by three rectangles.'],
 ['Why is a paper tube stronger than a flat sheet of the same paper?','its shape spreads the load around it',['tubes are heavier','paper changes when rolled'],'A flat sheet bends easily. Rolled into a tube, a push is shared all the way round the curved wall, so the same paper stands up and holds weight.'],
 ['What must good packaging do?','protect the product and tell people about it',['be as big as possible','fall apart quickly'],'Without protection the product could get broken, and without words and pictures nobody would know what is inside.'],
 ['How can you make the corners of a card box stronger?','glue small card triangles or strips inside them',['cut the corners off','make the card wet'],'Extra card at the joins reinforces them.'],
 ['Which is a natural shell structure?','a snail shell',['a spider\'s web','a tree trunk'],'A snail shell is a hard, hollow outer case.'],
 ['Why draw the net on the inside of the card?','so the pencil lines do not show on the outside',['so it folds by itself','it uses less glue'],'The inside is hidden when the box is folded, so the pencil lines are hidden too, and the outside stays clean to decorate.'],
 ['Which is the safest way to score card?','with a grown-up helping, run the blunt back of the scissors along a ruler',['with a sharp knife on your knee','with your teeth'],'The blunt back of the scissors presses a line without cutting you or the card, and the ruler keeps it straight.']],'sl');

/* ----- Year 3: levers and linkages ----- */
const leverSvg=(push,side,pivot)=>{const W=300,y=70,px=pivot==='mid'?150:pivot==='left'?30:270;const ax=side==='L'?40:260;
 const arrow=push==='down'?`<path d="M${ax} ${y-56} v34" stroke="#d62d5c" stroke-width="6" marker-end="url(#ah)"/>`:`<path d="M${ax} ${y+50} v-34" stroke="#d62d5c" stroke-width="6" marker-end="url(#ah)"/>`;
 return`<svg width="${W}" height="150" viewBox="0 0 ${W} 150"><defs><marker id="ah" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="#d62d5c"/></marker></defs><rect x="20" y="${y-6}" width="260" height="12" rx="4" fill="#c58b4b" stroke="#3b2448" stroke-width="2"/><path d="M${px-18} ${y+46}L${px} ${y+6}L${px+18} ${y+46}z" fill="#8fa3c8" stroke="#3b2448" stroke-width="2"/>${arrow}</svg>`};
const LEVQ=[['What is the pivot of a lever?','the point it turns around',['the heaviest end','the handle'],'The pivot is the fixed point a lever turns around. It stays still while the rest of the bar moves.'],
 ['Which of these is a lever?','a bottle opener lifting a cap',['a drawer sliding shut','a marble'],'The opener is a bar that turns on the top of the cap, its pivot, so it is a lever. A drawer slides in a straight line, and a marble just rolls.'],
 ['Where is the pivot on a pair of scissors?','where the two blades are joined',['at the tips','in the finger holes'],'The screw in the middle is the pivot.'],
 ['To lift a heavy box with a long lever, where is it easiest to push?','far from the pivot',['right next to the pivot','on top of the box'],'The further from the pivot you push, the less force you need.'],
 ['On a wheelbarrow, what is the pivot?','the wheel',['the handles','the load'],'When you lift the handles, the barrow turns about the wheel, which stays in one place on the ground. So the wheel is the pivot.'],
 ['A grown-up and a small child want to balance on a see-saw. What should happen?','the grown-up sits nearer the pivot',['the child sits nearer the pivot','they can never balance'],'The further from the pivot you sit, the more you turn the see-saw. So the heavier grown-up sits nearer the pivot to balance the light child.'],
 ['A lever has a pivot, a load and…','an effort, the push or pull you give it',['a battery','a wheel'],'Effort moves the load about the pivot.'],
 ['Which helps you prise the lid off a tin of paint?','a flat screwdriver used as a lever',['a sponge','a ruler made of paper'],'The rim of the tin is the pivot.'],
 ['What is a pair of pliers?','two levers joined at a pivot',['one long spring','a kind of wheel'],'Each half is a bar (a handle and a jaw) that turns about the same pin, the pivot. A bar turning on a pivot is a lever, so pliers are two levers.'],
 ['A crowbar rests on a small stone and lifts a heavy rock. Where is the pivot?','the small stone it rests on near the rock',['the person\'s hand','the top of the rock'],'The bar turns on the stone, so the stone is the pivot. A small push far from the pivot makes a big force close to it, strong enough to lift the rock.']];
G.lever=()=>{if(Math.random()<.3)return mc(LEVQ,'lv')();const side=pick(['L','R']),push=pick(['down','up']);const other=side==='L'?'right':'left',ans=push==='down'?'up':'down';const o=shuffle(['up','down','it does not move']);
 return{key:'lg'+side+push,say:`The ${side==='L'?'left':'right'} end is pushed ${push}. Which way does the ${other} end move?`,html:leverSvg(push,side,'mid'),opts:o.map(x=>`<small style="font-size:26px">${x}</small>`),hear:o,ans:o.indexOf(ans),
  why:`The pivot is in the middle, between the two ends, so the bar turns about it and the ends move opposite ways: one goes ${push}, the other goes ${ans}.`}};
G.link=mc([['What is a linkage?','levers joined together to change a movement',['a long piece of string','a kind of glue'],'Linked levers can change direction or size of movement.'],
 ['What can join two card levers so they still turn?','a paper fastener (split pin)',['a staple','sticky tape all over'],'A split pin lets the joint turn.'],
 ['A fixed pivot is…','pinned to the card behind so the lever turns on the spot',['not pinned to anything','glued so nothing moves'],'A fixed pivot holds the lever in place while it turns.'],
 ['A loose pivot is…','a joint between two levers that moves with them',['a pivot that has fallen out','glue on the back'],'Loose pivots let the linkage move as a whole.'],
 ['What happens when you squeeze the handles of lazy tongs (a scissor linkage)?','the end shoots out a long way',['nothing moves','the handles get longer'],'Lots of crossed levers make a small movement bigger.'],
 ['A linkage can change a movement so that…','pushing one way makes another part move the opposite way',['things get heavier','the card changes colour'],'Linkages change direction.'],
 ['How does a slider move?','in a straight line, back and forth',['round and round','it does not move'],'Sliders slide. Levers turn.'],
 ['Which product uses linked levers?','a folding ironing board',['a plate','a sock'],'Its legs are levers joined with pivots.'],
 ['A pop-up card has a mouth that opens when you pull a tab. What is inside?','a lever and pivot',['a battery','a magnet'],'Pulling the tab turns a lever about its pivot.'],
 ['Why must a pivot hole not be too tight?','the lever must turn freely',['so it falls apart','so glue can get in'],'If the hole grips the split pin, the lever rubs and cannot turn.'],
 ['Which is a lever you use in the kitchen?','a bottle opener',['a bowl','a tea towel'],'It rests on top of the cap and turns about that point, so lifting the handle levers the cap off.'],
 ['A car\'s windscreen wipers swing back and forth. What changes the motor\'s turning into that swing?','a linkage',['a battery','a cushion'],'Linked levers turn rotation into a swinging movement.'],
 ['You push down a little near the pivot of a long lever. The far end moves…','much further than your hand',['not at all','only sideways'],'The far end is further from the pivot, so it swings through a bigger distance than your hand.'],
 ['In a linkage, which part stays in one place while the lever turns round it?','a fixed pivot',['a loose pivot','a slider'],'A fixed pivot is pinned to the card behind, so it stays put while the lever turns.'],
 ['Lazy tongs, a folding ironing board and windscreen wipers all use…','levers joined at pivots',['magnets','elastic bands'],'Each one has levers joined at pivots that move together: a linkage.']],'lk');

/* ----- Year 3: tools and planning ----- */
G.ktool=mc([['Which tool cuts wooden dowel?','a junior hacksaw',['scissors','a hole punch'],'A junior hacksaw cuts dowel and strip wood.'],
 ['What holds wood still on the table while you saw?','a bench hook',['a ruler','a glue stick'],'Its lip hooks over the table edge, so the wood pushed against it cannot slide.'],
 ['Which tool makes a neat hole in card for a split pin?','a hole punch',['a hammer','a paintbrush'],'A hole punch makes a clean round hole.'],
 ['Why must you only use a glue gun with a grown-up?','the nozzle and glue get very hot',['it is very heavy','it makes a loud noise'],'Hot glue can burn.'],
 ['What is sandpaper for?','smoothing rough edges',['sticking things together','measuring'],'Its rough grit rubs away bumps and splinters.'],
 ['Which glue is good for joining paper, card and wood?','PVA glue',['water','jam'],'PVA dries clear and strong.'],
 ['What does a G-clamp do?','holds pieces tightly while glue dries',['cuts wood','measures angles'],'A G-clamp squeezes the pieces together and holds them still, so the glue can set without them slipping.'],
 ['How should you carry scissors?','closed, holding the blades',['open, pointing forward','by one finger loop, swinging them'],'Closed blades held in your hand, points down, cannot cut anyone if you trip.'],
 ['Masking tape is useful because…','it holds things for now and peels off easily',['it is permanent','it is very sticky glue'],'Masking tape sticks well enough to hold parts while you test, then peels off without tearing, so you can move them.'],
 ['What should you wear when sawing or drilling?','safety goggles',['a scarf','gloves made of tissue'],'Goggles protect your eyes from dust.'],
 ['Before cutting, why measure twice?','so you only cut once, in the right place',['to waste time','because rulers are wrong'],'Checking again catches a mistake before you cut, so you do not waste wood.'],
 ['Which tool marks a straight line square across a piece of wood?','a try square',['a sponge','a hacksaw'],'A try square makes lines at right angles to the edge.'],
 ['Which is best to make a strong right-angle joint in a wooden frame?','glue a card triangle over the corner',['tape it loosely','hold it with your hand'],'The card triangle is glued across both pieces of wood, so it holds the corner square and spreads the load. Tape or a hand would let it wobble.'],
 ['When you saw, where should your other hand be?','holding the wood, well away from the blade',['just in front of the blade','on top of the saw blade'],'The saw teeth cannot reach a hand kept well away from the blade.'],
 ['What should you do with a tool when you have finished with it?','put it back safely where it belongs',['leave it on the floor','leave it at the edge of the table'],'A tool left lying about can trip someone, fall or cut a hand.']],'kt');
G.plan=mc([['What are design criteria?','the list of things the product must do',['the colours you like','the price of the glue'],'Criteria are the targets your design must meet.'],
 ['Why make a prototype?','to test an idea before making the final product',['because it is the final product','to throw away the design'],'A quick model shows problems early.'],
 ['What is an annotated sketch?','a drawing with labels and notes',['a coloured photo','a finished product'],'Labels explain materials, sizes and how it works.'],
 ['Who is the user of a product?','the person it is made for',['the shop','the factory'],'The user is the person who will use the product, so you design it to suit them.'],
 ['What does evaluating a product mean?','testing it against the criteria and saying how to improve it',['painting it','selling it'],'Ask: did it meet each criterion?'],
 ['What does an exploded diagram show?','the parts pulled apart so you can see how they fit together',['a product after an accident','a very large drawing'],'Each part is drawn a little apart from the others.'],
 ['What does a cross-section drawing show?','what it looks like inside if you cut through it',['the back of the product','a crossed-out design'],'It is drawn as if the product were sliced through, so you can see inside.'],
 ['What does CAD stand for?','computer-aided design',['cut and draw','card and dowel'],'The three letters stand for computer, aided (helped) and design: designing with help from a computer.'],
 ['What is a pattern piece?','a template for cutting out fabric',['a piece of wallpaper','a type of stitch'],'Pin the pattern piece on fabric and cut round it.'],
 ['You are designing a pencil case for a friend. What should you do first?','ask the friend what they need',['buy the most expensive fabric','start sewing'],'Find out what the user wants.'],
 ['Why look at products in shops before designing?','to see what works and get ideas',['to copy one exactly','to find the cheapest'],'Existing products teach you about good design.'],
 ['What should you list before you start making?','the materials, tools and steps',['your favourite songs','the people in your class'],'A plan makes making go smoothly.'],
 ['Your prototype bridge sags. What do you do next?','change the design and test it again',['give up','paint it'],'Design, make, test, improve.'],
 ['Which is a design criterion for a lunch box?','it must keep the sandwich from getting squashed',['it was made on a Tuesday','the maker likes blue'],'A criterion says what the product must do for its user.'],
 ['What is the best way to test a paper bridge prototype?','put small weights on it and see how much it holds',['look at it and guess','paint it a nice colour'],'A good test checks the job the product has to do.']],'pl');

/* ----- Year 4: circuits, drawn as circuit diagrams ----- */
const circSvg=fault=>{const W=240,H=150,x0=20,x1=220,y0=24,y1=126;let s=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" stroke="#3b2448" stroke-width="3" fill="none">`;
 const line=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`;
 /* top: cell */ if(fault==='nocell')s+=line(x0,y0,x1,y0);else s+=line(x0,y0,112,y0)+line(128,y0,x1,y0)+`<line x1="112" y1="${y0-18}" x2="112" y2="${y0+18}"/><line x1="128" y1="${y0-9}" x2="128" y2="${y0+9}" stroke-width="7"/>`;
 /* right: lamp */ s+=line(x1,y0,x1,58)+line(x1,92,x1,y1)+`<circle cx="${x1}" cy="75" r="17" fill="#fffbe6"/><line x1="${x1-12}" y1="63" x2="${x1+12}" y2="87"/><line x1="${x1+12}" y1="63" x2="${x1-12}" y2="87"/>`;
 /* bottom: switch */ s+=line(x1,y1,140,y1)+line(96,y1,x0,y1)+`<circle cx="140" cy="${y1}" r="4" fill="#3b2448"/><circle cx="96" cy="${y1}" r="4" fill="#3b2448"/>`+(fault==='open'?line(96,y1,134,y1-24):line(96,y1,140,y1));
 /* left: wire, maybe broken */ s+=fault==='gap'?line(x0,y1,x0,90)+line(x0,62,x0,y0):line(x0,y1,x0,y0);return s+'</svg>'};
const WHY={open:'the switch is open',gap:'there is a gap in the wire',nocell:'there is no cell (battery)'};
G.circuit=()=>{if(Math.random()<.5){const faults=shuffle(['open','gap','nocell']).slice(0,2);const o=shuffle(['ok',...faults]);
  return{key:'ci'+o.join(),say:'Which circuit will make the bulb light?',html:'',opts:o.map(circSvg),hear:['the first circuit','the second circuit','the third circuit'],ans:o.indexOf('ok'),why:'The bulb lights only when there is a cell and a complete loop, with the switch closed.'}}
 const f=pick(['open','gap','nocell']);const o=shuffle(['open','gap','nocell']);return{key:'cw'+f,say:'Why will this bulb not light?',html:circSvg(f),opts:o.map(x=>`<small style="font-size:24px">${WHY[x]}</small>`),hear:o.map(x=>WHY[x]),ans:o.indexOf(f),why:{open:'An open switch leaves a gap in the loop, so electricity cannot get round.',gap:'Electricity cannot jump across a gap in the wire, so it cannot get round the loop.',nocell:'Without a cell, nothing pushes the electricity round the loop.'}[f]}};
G.circmc=mc([['When does electricity flow round a circuit?','when it is a complete loop',['when it has a gap','when the wires are red'],'Any gap stops the flow.'],
 ['What does a switch do?','opens and closes a gap in the circuit',['makes more electricity','stores electricity'],'Closed: on. Open: off.'],
 ['Which material lets electricity flow through it?','aluminium foil',['plastic','wood'],'Metals are good conductors.'],
 ['Which material is an electrical insulator?','rubber',['copper','steel'],'Insulators stop electricity flowing.'],
 ['A pressure pad switch is good for…','a burglar alarm under a doormat',['a ceiling light','a torch'],'Stepping on it closes the circuit.'],
 ['What turns a reed switch on?','a magnet',['water','sunlight'],'A magnet pulls the reeds together.'],
 ['What does a buzzer turn electricity into?','sound',['light','movement'],'Buzzers are outputs that make sound.'],
 ['What does a motor turn electricity into?','turning movement',['sound','heat for cooking'],'Motors spin. They drive wheels and fans.'],
 ['What must you never use for experiments?','mains electricity from the wall sockets',['a battery','a bulb'],'Mains electricity can kill. Use cells only.'],
 ['What happens to a bulb if you add another cell in a line with the first one?','it gets brighter',['it gets dimmer','it changes colour'],'Two cells in a line give the electricity a bigger push, so the bulb glows brighter.'],
 ['Which switch stays on until you flip it back?','a toggle switch',['a push-to-make switch','a reed switch with no magnet'],'Toggle switches flip between on and off, and stay where you leave them.'],
 ['Which product uses a push-to-make switch?','a doorbell',['a ceiling light','a desk fan that stays on'],'It only rings while you press.'],
 ['In a circuit diagram, what does a circle with a cross in it show?','a bulb',['a cell','a switch'],'In circuit diagrams, a circle with a cross is the symbol for a bulb (lamp).'],
 ['What does a bulb turn electricity into?','light',['sound','turning movement'],'A bulb glows: it turns electricity into light (and some heat).'],
 ['Why are wires covered in plastic?','plastic is an insulator, so the electricity stays in the metal wire',['plastic makes the electricity go faster','plastic is a good conductor'],'The plastic coat keeps the electricity in the metal and away from your fingers.']],'cm');

/* ----- Year 4: seasonal food and where food comes from ----- */
/* audit 7 Dec 2026: the wrong seasons offered are only seasons when that British crop is NOT picked (no shoulder season such as autumn raspberries or autumn leeks); asparagus is singular */
const SEAS=[['strawberries','summer',['winter','spring'],'Strawberries need warm sunshine to ripen.'],['raspberries','summer',['winter','spring'],'Raspberries are soft fruit that need warm sunshine to ripen.'],
 ['runner beans','summer',['winter','spring'],'Frost kills runner bean plants, so they grow and are picked in the warm months.'],['cherries','summer',['winter','spring'],'Cherries are soft fruit that ripen in the warm summer sun.'],
 ['apples','autumn',['spring','summer'],'Apples grow slowly on the tree all summer and are ripe to pick as the leaves start to fall.'],['pumpkins','autumn',['spring','summer'],'Pumpkins grow all summer and are picked when they are big and orange, as the leaves fall.'],
 ['asparagus','spring',['autumn','winter'],'Asparagus spears are new shoots that push up out of the ground after winter.',1],['Brussels sprouts','winter',['spring','summer'],'Brussels sprouts are hardy: they stand in the cold fields, and frost makes them sweeter.'],
 ['leeks','winter',['spring','summer'],'Leeks are hardy and can stay in the cold ground until they are dug up.'],['parsnips','winter',['spring','summer'],'Parsnips stay in the cold ground, and frost makes them sweeter.']];
const SEASMC=[['Why is it good to eat food that is in season locally?','it is fresher and has not travelled far',['it is always blue','it never goes off'],'Local seasonal food travels fewer food miles.'],
 ['What are food miles?','how far food travels from where it is grown to your plate',['how far you walk to the shop','the length of a supermarket'],'Food grown far away travels many miles.'],
 ['Why are bananas not grown on British farms?','they need a hot climate all year',['British people do not like them','bananas grow under the sea'],'Banana plants need warmth all year, and frost harms them. British winters are too cold, so bananas grow in hot places like the Caribbean and Central America.'],
 ['How can we eat strawberries in winter in the UK?','they are flown or shipped from warmer countries, or grown in heated glasshouses',['they grow in the snow','they are made in factories'],'Out-of-season food comes from far away or from glasshouses.']];
G.season=()=>{if(Math.random()<.3)return mc(SEASMC,'sm')();const[f,s,d,r,one]=pick(SEAS);const op=shuffle(d.concat(s));
 return{key:'ss'+f,say:one?`When is British ${f} at its best?`:`When are British ${f} at their best?`,html:'',opts:op.map(x=>`<span style="font-size:44px">${{spring:'🌷',summer:'☀️',autumn:'🍂',winter:'❄️'}[x]}</span><small>${x}</small>`),hear:op,ans:op.indexOf(s),why:`${r} So British ${f} ${one?'is':'are'} at ${one?'its':'their'} best in ${s}.`}};
G.origin=mc([['How is flour made?','by grinding (milling) wheat grains',['by squeezing potatoes','by drying milk'],'A mill grinds the grain into flour.'],
 ['What is cheese made from?','milk',['flour','eggs'],'Milk is thickened and pressed to make cheese.'],
 ['Beef comes from cattle that are…','reared on farms',['caught at sea','grown on trees'],'Reared means raised as farm animals.'],
 ['How do we get cod?','it is caught at sea',['it is grown on trees','it is reared in barns'],'Fishing boats catch cod.'],
 ['Where does most rice grow?','in flooded fields called paddies',['on tall trees','in deserts'],'Rice grows well with its roots in shallow water, so farmers flood the fields, called paddies, while it grows.'],
 ['Sugar made in Britain comes from a crop called…','sugar beet',['potatoes','milk'],'Sugar beet is grown in the east of England. Sugar cane only grows in hot countries.'],
 ['How is butter made?','by churning cream',['by melting cheese','by squeezing olives'],'Churning shakes the fat into butter.'],
 ['What is most dried pasta made from?','durum wheat and water',['rice and milk','potatoes and sugar'],'Durum is a hard wheat: it makes a firm dough that keeps its shape when it is dried and cooked.'],
 ['What is chocolate made from?','cocoa beans',['coffee beans','baked beans'],'Cocoa beans grow in pods on cacao trees in hot countries.'],
 ['Which food has been processed?','crisps',['an apple picked from a tree','a raw carrot'],'Crisps are sliced, fried and flavoured in a factory.'],
 ['Bacon comes from…','pigs',['cows','sheep'],'Pigs are reared for pork, ham and bacon.'],
 ['Where does tea grow?','on bushes in warm, wet places like India and Kenya',['in English ponds','on rose bushes'],'Tea bushes need warm weather and lots of rain all year.'],
 ['Many salmon sold in UK shops are…','farmed in large pens in the sea',['grown on bushes','caught in rivers by bears'],'Fish farms raise salmon in sea pens.'],
 ['Eggs come from hens that are…','reared on farms',['caught at sea','grown on bushes'],'Reared means raised and looked after by farmers. Hens live on farms, where farmers feed them and collect their eggs.'],
 ['Which of these is caught, not grown or reared?','mackerel',['carrots','lamb'],'Mackerel are wild fish, caught at sea by fishing boats.']],'or');

/* ----- Year 4: textiles ----- */
G.stitch=mc([['What does running stitch look like?','in and out in a line, with gaps between',['one long loop','tiny knots only'],'Running stitch is quick, but not the strongest.'],
 ['Which stitch is the strongest and has no gaps?','back stitch',['running stitch','tacking stitch'],'Back stitch goes back to fill each gap.'],
 ['What is blanket stitch used for?','finishing and neatening an edge',['joining two buttons','tying a knot'],'It loops round the edge of the fabric.'],
 ['What is a seam allowance?','the gap between the stitches and the edge of the fabric',['the cost of the fabric','how long the thread is'],'It stops the stitches pulling off the edge.'],
 ['Why tie a knot in the end of the thread?','to stop it pulling through the fabric',['to make it shorter','to change its colour'],'The knot is bigger than the hole the needle makes, so the thread cannot pull out.'],
 ['Why is felt good for beginners?','its edges do not fray',['it is see-through','it is waterproof'],'Felt is made of fibres pressed together, not woven threads, so its cut edges do not unravel.'],
 ['Why keep fabric scissors only for fabric?','paper makes them blunt',['they are too small for paper','paper makes them rusty'],'Cutting paper wears down the blades. Blunt scissors chew fabric instead of cutting it cleanly.'],
 ['You sew a bag with its inside facing out. Why turn it the right way out at the end?','to hide the seams inside',['to make it bigger','to undo the stitches'],'The seams and rough edges end up on the inside, so the outside looks neat.'],
 ['What does a thimble do?','protects your finger when you push the needle',['holds the thread','cuts the fabric'],'Its hard cap takes the push of the needle, so the needle cannot hurt your finger.'],
 ['Which fastening could close a purse?','a press stud',['a paper clip','a staple'],'A press stud is made to close fabric and open again and again. Staples and paper clips are for paper.'],
 ['Where does the thread go in a needle?','through the eye',['round the point','under the handle'],'The eye is the hole at the top.'],
 ['What do you pin to fabric before cutting it out?','a pattern piece',['a photo','a ruler'],'The pattern piece gives the right shape.'],
 ['Which material is a textile?','cotton',['glass','clay'],'A textile is a fabric made from fibres. Cotton fibres grow on the cotton plant and are spun into thread and woven into cloth. Glass and clay are not made of fibres.']],'st');

/* ----- Year 5: gears, pulleys and cams ----- */
G.gear=()=>{const r=Math.random();if(r<.45){for(;;){const A=pick([8,10,12,15,16,20,24,30,40]),B=pick([8,10,12,15,16,20,24,30,40]),N=rnd(1,6);if(A===B||(N*A)%B||N*A/B>24)continue;const ans=N*A/B;
  const o=numOpts(ans,[N,N*B/A|0,ans+1,ans*2,ans-1]);return{key:'gr'+A+B+N,say:`A driver gear with ${A} teeth turns ${N} time${N>1?'s':''}. It turns a gear with ${B} teeth. How many times does that gear turn?`,html:`<div style="font-size:60px">⚙️⚙️</div>`,opts:o.map(x=>`<span style="font-size:44px">${x}</span>`),hear:o.map(String),ans:o.indexOf(ans),
   why:`${N} × ${A} = ${N*A} teeth go past. ${N*A} ÷ ${B} = ${ans} turn${ans>1?'s':''}.`}}}
 if(r<.75){const k=rnd(2,6);const ans=k%2?'clockwise':'anticlockwise';const o=shuffle(['clockwise','anticlockwise','it does not turn']);return{key:'gd'+k,say:`${k} gears are in a row, each touching the next. The first turns clockwise. Which way does gear ${k} turn?`,html:`<div style="font-size:52px">${'⚙️'.repeat(k)}</div>`,opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(ans),why:`Touching gears turn opposite ways, so they take turns: odd-numbered gears clockwise, even-numbered gears anticlockwise. Gear ${k} turns ${ans}.`}}
 const crossed=Math.random()<.5,big=Math.random()<.5;const q=pick(['dir','speed']);if(q==='dir'){const ans=crossed?'the opposite way':'the same way';const o=shuffle(['the same way','the opposite way','it does not turn']);
  return{key:'pd'+crossed,say:`Two pulleys are joined by a ${crossed?'crossed':'straight'} belt. Which way does the second pulley turn?`,html:`<div style="font-size:30px">${crossed?'◯ ✕ ◯':'◯ ═ ◯'}</div>`,opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(ans),why:crossed?'A crossed belt makes the pulleys turn opposite ways.':'A straight belt keeps them turning the same way.'}}
 const ans=big?'slower':'faster';const o=shuffle(['faster','slower','the same speed']);return{key:'ps'+big,say:`A ${big?'small':'big'} pulley drives a ${big?'big':'small'} pulley with a belt. How fast does the second pulley turn, compared with the first?`,html:'',opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(ans),why:big?'The big pulley has a longer edge to go round, so it turns slower.':'The small pulley has a shorter edge, so it turns faster.'}};
G.cam=mc([['What does a cam do?','changes turning movement into up-and-down movement',['makes electricity','stops a wheel'],'As the cam turns, the follower rises and falls.'],
 ['What is the part that rests on the cam and moves up and down?','the follower',['the axle','the handle'],'It rests on the cam and follows the shape of its edge, so it is called the follower.'],
 ['What movement does a round cam with its axle off-centre give?','a smooth rise and fall',['a sudden drop','no movement'],'Its edge gets further from the axle little by little, then nearer little by little, with no steps. This is an eccentric cam.'],
 ['What movement does a snail (drop) cam give?','a slow rise, then a sudden drop',['a smooth rise and fall','spinning on the spot'],'The step in the snail shape makes the drop.'],
 ['What movement does a pear-shaped cam give?','still for part of the turn, then a rise and fall',['a fast spin','a sudden drop every time'],'The round part keeps the follower still.'],
 ['A toy with a crank handle and cams that make figures move is called…','an automaton',['a pulley','a circuit'],'An automaton is a model that seems to move by itself when you turn its handle: the word means "moves by itself". Two or more are called automata.'],
 ['What turns the cams in a cam toy?','an axle turned by a handle (crank)',['a battery inside each cam','gravity alone'],'Turn the crank, the axle turns, the cams turn.'],
 ['What is a pulley?','a wheel with a groove for a belt or rope',['a kind of spring','a kind of switch'],'The groove holds the belt or rope, so it does not slip off as the wheel turns.'],
 ['Where would you find gears?','in a bicycle',['in a sandwich','in a pillow'],'Bike gears make pedalling easier or faster.'],
 ['What does a bicycle chain do?','links the pedal gear to the back wheel gear',['stops the bike','holds the seat on'],'The chain carries the turning from pedals to wheel.'],
 ['Two gears that touch each other turn…','opposite ways',['the same way','not at all'],'Meshing teeth push each other round the opposite way.'],
 ['A small gear turns a big gear. The big gear turns…','more slowly',['faster','not at all'],'Fewer teeth driving more teeth: slower, but with more force.'],
 ['Why would a cam toy\'s follower get stuck?','it rubs on its guide, so it cannot slide freely',['the cam is too colourful','the handle is too long'],'The follower needs a smooth guide.']],'cmm');

/* ----- Year 5: frames, designers ----- */
G.frame=mc([['What is a frame structure?','struts joined together, like a skeleton',['a hollow box','a solid block'],'Thin bars are joined at their ends with gaps between, like a skeleton. Pylons and bike frames are frame structures.'],
 ['Why add a diagonal strut to a square frame?','it makes triangles, so the frame cannot squash out of shape',['it makes it heavier for fun','it looks nicer'],'Triangles are rigid.'],
 ['Which shape is strongest in a frame?','a triangle',['a square','a circle'],'A triangle cannot change shape without bending a side.'],
 ['A frame made of triangles is called…','a truss',['a shell','a cam'],'A truss is a frame of struts joined in triangles. Triangles cannot squash out of shape, so trusses hold up roofs and bridges.'],
 ['Which kind of bridge hangs its road from cables strung between tall towers?','a suspension bridge',['a beam bridge','an arch bridge'],'The Humber Bridge and the Severn Bridge are suspension bridges.'],
 ['What is a beam bridge?','a flat deck resting on supports',['a bridge hanging from cables','a curved stone bridge'],'The simplest bridge: a plank over a stream.'],
 ['An arch bridge pushes its load…','outwards and down into the ground at each end',['up into the sky','into the cables'],'The load squashes the arch, and its curve passes that push outwards and down into the ground at each end. That is why an arch bridge needs strong ends.'],
 ['The Forth Bridge in Scotland is…','a cantilever railway bridge',['a rope bridge','a floating bridge'],'Huge arms reach out from each of its three towers: arms held at one end like this are cantilevers. It opened in 1890 and trains still cross it.'],
 ['What is the load on a structure?','the weight or force it must hold',['its colour','its name'],'A load is anything pressing or pulling on it: people, cars, snow, wind, even its own weight.'],
 ['Which helps a tall structure not fall over?','a wide base',['a pointy bottom','being very light at the bottom'],'A wide base keeps it stable.'],
 ['The Eiffel Tower is…','a frame structure made of iron',['a shell structure made of stone','made of wood'],'It is a lattice of iron struts.'],
 ['How can you make a straw frame stiffer?','add diagonal straws to make triangles',['use fewer straws','make it taller'],'Diagonal straws split each square into triangles, and triangles cannot change shape.'],
 ['What is a strut?','a bar that pushes back against being squashed',['a rope that pulls','a kind of glue'],'Struts resist squashing. Ties resist stretching.']],'fr');
const INV=[['James Dyson','the bagless cyclone vacuum cleaner','invented the bagless cyclone vacuum cleaner'],['Tim Berners-Lee','inventing the World Wide Web','invented the World Wide Web'],
 ['Isambard Kingdom Brunel','the Great Western Railway and the Clifton Suspension Bridge','was the engineer of the Great Western Railway and designed the Clifton Suspension Bridge'],['Joseph Swan','one of the first working electric light bulbs','made one of the first working electric light bulbs'],
 ['John Logie Baird','the first working television','showed the first working television'],['Mary Anderson','the windscreen wiper','invented the windscreen wiper'],
 ['Margaret Calvert','designing Britain\'s road signs, with Jock Kinneir','designed Britain\'s road signs'],['Alec Issigonis','designing the Mini car','designed the Mini car'],
 ['Josephine Cochrane','the first successful dishwasher','invented the first successful dishwasher'],['Stephanie Kwolek','Kevlar, a fibre strong enough for body armour','invented Kevlar'],
 ['Trevor Baylis','the wind-up radio','invented the wind-up radio'],['Thomas Heatherwick','the cauldron for the London 2012 Olympics','designed the London 2012 Olympic cauldron'],
 ['William Morris','patterned wallpapers and fabrics','designed famous patterned wallpapers and fabrics'],['Ada Lovelace','writing what is often called the first computer program','wrote what is often called the first computer program'],
 ['Alexander Graham Bell','the telephone','is famous for inventing the telephone']];
/* audit 7 Dec 2026 (hear-lines): each why adds a fact to remember the person by, not only the answer (Britannica, Science Museum, olympics.com) */
const INVF={'James Dyson':'He built 5,127 test versions before his design worked.',
 'Tim Berners-Lee':'He came up with it in 1989, while working at CERN in Switzerland, so scientists could share information through links.',
 'Isambard Kingdom Brunel':'The railway runs from London to Bristol, and the bridge crosses the Avon Gorge in Bristol.',
 'Joseph Swan':'In 1880 his house in Gateshead became one of the first homes lit by electric light bulbs.',
 'John Logie Baird':'He was a Scottish inventor, and he showed moving pictures on a screen in London in 1926.',
 'Mary Anderson':'She saw a tram driver in New York struggling to see through the snow, and she was given a patent for her wiper in 1903.',
 'Margaret Calvert':'With Jock Kinneir she made the clear lettering and picture signs still used on British roads today.',
 'Alec Issigonis':'The Mini, first sold in 1959, was small outside but roomy inside, because its engine was turned sideways.',
 'Josephine Cochrane':'She wanted a machine that washed dishes without chipping them, and she was given a patent for it in 1886.',
 'Stephanie Kwolek':'She was a chemist who discovered it in 1965. For its weight, it is about five times stronger than steel.',
 'Trevor Baylis':'He wanted people with no electricity or batteries to hear health messages on the radio, so you power his radio by winding it up.',
 'Thomas Heatherwick':'It had 204 copper petals, one for each team, which rose up and joined into one flame.',
 'William Morris':'He was a Victorian designer, and many of his patterns show flowers, leaves and birds.',
 'Ada Lovelace':'In 1843 she wrote steps for Charles Babbage\'s Analytical Engine, a computer that was planned but never built.',
 'Alexander Graham Bell':'He was born in Edinburgh, and he was given a patent for the telephone in 1876.'};
const invWhy=(n,who)=>`${n} ${who}.${INVF[n]?' '+INVF[n]:''}`;
G.invent=()=>{const[n,what,who]=pick(INV);const others=shuffle(INV.filter(x=>x[0]!==n)).slice(0,2);if(Math.random()<.5){const o=shuffle([what,...others.map(x=>x[1])]);
  return{key:'iv1'+n,say:`What is ${n} known for?`,html:'',opts:o.map(x=>`<small style="font-size:22px">${x}</small>`),hear:o,ans:o.indexOf(what),why:invWhy(n,who)}}
 const o=shuffle([n,...others.map(x=>x[0])]);return{key:'iv2'+n,say:`Who ${who}?`,html:'',opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(n),why:invWhy(n,who)}};

/* ----- Year 6: control, cooking ----- */
G.control=mc([['A night light should come on when it gets dark. Which input does it need?','a light sensor',['a buzzer','a motor'],'The sensor measures light. The program decides.'],
 ['"If the light level is low, turn on the lamp." What kind of instruction is this?','selection (if)',['a loop','a variable'],'The program chooses using a test.'],
 ['A greenhouse fan should switch on when it gets too hot. Which sensor?','a temperature sensor',['a sound sensor','a light sensor'],'The fan must react to heat, so the program needs a sensor that measures the temperature.'],
 ['In a programmed buggy, what makes the wheels turn?','a motor (an output)',['a sensor (an input)','the screen'],'The program switches the motor on, and the motor makes the turning movement that spins the wheels.'],
 ['What is a microcontroller?','a small computer that controls a product',['a tiny microphone','a kind of battery'],'It reads inputs and switches outputs.'],
 ['What is monitoring?','using sensors to measure something over time',['watching TV','switching off'],'Sensors take readings again and again, so you can see how something changes, like a weather station recording the temperature every hour.'],
 ['Automatic shop doors open when someone comes near. What do they sense?','movement',['smell','taste'],'A motion sensor triggers the motor.'],
 ['Why test a control program with a small light first?','it is easy to see if it works, and safe',['lights are more expensive','motors cannot be programmed'],'Test small, then connect the real output.'],
 ['A UK traffic light goes red, red and amber, green, amber, and back to red. What does its program use?','a loop that repeats the sequence',['a light sensor only','no program at all'],'The same sequence of colours repeats again and again.'],
 ['A car\'s rain sensor switches on…','the windscreen wipers',['the radio','the horn'],'Sensors let products react on their own.'],
 ['A sensor in a plant pot tells you when to water. What does it measure?','how wet the soil is',['how tall the plant is','the colour of the leaves'],'A moisture sensor measures how wet the soil is. Dry soil means it is time to water.'],
 ['A thermostat keeps a room warm by…','measuring the temperature and switching the heating on or off',['always heating','opening the windows'],'It reads the sensor and decides again and again.'],
 ['A buggy should stop before it hits a wall. Which input helps?','a distance sensor',['a speaker','a light bulb'],'It measures how far away the wall is.']],'co');
/* audit 7 Dec 2026 (computing-dt-9): explanations that explain, same-topic distractors, 3 more questions; the voice says "degrees Celsius" */
G.cook=(g=>()=>{const Q=g();Q.hear=Q.hear.map(x=>x.replace(/(\d+) °C/g,'$1 degrees Celsius'));return Q})(mc([['What does simmer mean?','cook in liquid that bubbles gently, just below boiling',['cook in a very hot oven','boil the liquid as fast as you can'],'Simmering is gentler than boiling: small, slow bubbles, just below boiling point.'],
 ['What is the bridge hold?','hold the food with your hand like a bridge and cut underneath it',['stand on a bridge to cook','cut towards your hand'],'Your hand makes an arch over the food and the knife goes under the arch, so your fingers stay out of the way.'],
 ['What is the claw grip?','curl your fingertips under and slice in front of them',['grab the knife blade','hold food flat with your palm'],'Tucked-in fingertips are safe from the blade, and the side of the knife rests against your knuckles.'],
 ['Why use a separate chopping board for raw meat?','so germs do not spread to other food',['raw meat is heavier','to keep it warm'],'Raw meat can carry germs. A separate board stops them getting onto food that will not be cooked, like salad.'],
 ['How do you know chicken is cooked?','it is hot all the way through, with no pink meat and clear juices',['it is brown on top','it has been in the pan for one minute'],'The middle of the chicken cooks last. If the middle is steaming hot, with no pink meat and clear juices, the germs have been killed.'],
 ['What does a use-by date tell you?','do not eat it after this date',['it tastes best before this date','when it was made'],'Use-by is about safety: after it, the food could make you ill even if it looks fine. Best before is only about quality.'],
 ['What does a best-before date tell you?','the food is at its best before this date',['you must throw it away the next day','the day the food was made'],'Best before is about quality: the food is nicest before then. Use-by is the safety date.'],
 ['In the Eatwell Guide, which two groups should make up most of what we eat?','fruit and vegetables, and starchy foods',['sweets and crisps','butter and oils'],'The Eatwell Guide shows each of these groups as just over a third of what we should eat, because they give us energy, vitamins and fibre.'],
 ['Which is a savoury dish?','vegetable soup',['jam tart','fruit salad'],'Savoury food is not sweet: it tastes salty, cheesy or spicy. Jam tart and fruit salad are sweet.'],
 ['When must you wash your hands when cooking?','before you start, and after touching raw meat',['only at the end','never'],'Washing before you start and after touching raw meat stops germs getting into the food.'],
 ['Which of these are good protein foods for vegetarians?','beans, lentils and eggs',['crisps and biscuits','jam and honey'],'Beans, lentils and eggs are full of protein and are not meat or fish, so vegetarians can eat them.'],
 ['Why flavour food with herbs instead of lots of salt?','too much salt is bad for your heart',['herbs are always cheaper','salt makes food cold'],'Too much salt raises blood pressure, which is bad for your heart. Herbs and spices add flavour without salt.'],
 ['How cold should a fridge be?','5 °C or colder',['20 °C','50 °C'],'Cold slows the growth of germs. 20 degrees is room temperature, and 50 degrees is hot.'],
 ['What is the safe way to defrost frozen meat?','in the fridge',['on a warm windowsill','in a sink of hot water'],'In the fridge the meat stays cold while it thaws, so germs cannot grow quickly.'],
 ['What does grilling do?','cooks food with strong heat from above',['cooks food in water','cooks food in hot oil in a pan'],'A grill\'s heater is at the top, so the heat comes down onto the food. That is why you turn the food over.'],
 ['What does frying mean?','cooking food in a little hot oil in a pan',['cooking food in bubbling water','cooking food under heat from above'],'In frying, the hot oil in the pan cooks the food. Water is boiling or simmering, and heat from above is grilling.'],
 ['What does kneading bread dough do?','stretches it so the bread is light and springy',['makes it sweet','cooks it'],'Kneading stretches the gluten in the flour, so the dough can hold the air bubbles that make bread light.']],'ck'));
/* audit 7 Dec 2026 (computing-dt-9): things you count ask "How many" and answer with the noun; onions and carrots are not 1 per person;
   wrong choices come from real mistakes (forgot to divide, forgot to multiply, left it unchanged, added people, one person out); the voice reads words, not g, ml, ÷, × */
const REC=[['pasta','g',100],['rice','g',75],['carrots','',0.5,'carrot'],['potatoes','',2,'potato'],['milk','ml',150],['grated cheese','g',25],['onions','',0.5,'onion'],['lentils','g',50],['tinned tomatoes','g',100]];
G.scale=()=>{const[f,u,per,one]=pick(REC);const p=pick([2,4]),q=pick([1,2,3,6,8].filter(x=>x!==p&&Number.isInteger(per*x)));const base=per*p,ans=per*q;
 const fmt=x=>u?`${x} ${u}`:x===0.5?`½ ${one}`:`${x} ${x===1?one:f}`;
 const sp=x=>u==='g'?`${x} ${x===1?'gram':'grams'}`:u==='ml'?`${x} ${x===1?'millilitre':'millilitres'}`:x===0.5?`half ${/^[aeiou]/.test(one)?'an':'a'} ${one}`:`${x} ${x===1?one:f}`;
 const o=numOpts(ans,(q===1?[base,base*p,ans*2]:[base*q,per,base,...(u?[]:[base+q-p]),ans+per,ans-per]).filter(x=>Number.isInteger(x)));
 return{key:'sc'+f+p+q,say:`A recipe for ${p} people needs ${u?sp(base)+' of '+f:sp(base)}. ${u?'How much':'How many '+f} for ${q} ${q===1?'person':'people'}?`,html:'',opts:o.map(x=>`<span style="font-size:36px">${fmt(x)}</span>`),hear:o.map(sp),ans:o.indexOf(ans),
  why:q===1?`For 1 person, share ${sp(base)} equally between ${p}: ${sp(base)} divided by ${p} is ${sp(per)}.`:`For 1 person: ${sp(base)} divided by ${p} is ${sp(per)}. For ${q} people: ${sp(per)} times ${q} is ${sp(ans)}.`}};
L.y36=true;
})();
