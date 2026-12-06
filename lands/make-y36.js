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
 ['Why is corrugated card so strong for its weight?','its wavy middle layer stiffens it',['it is made of metal','it is very heavy'],'The ripples work like lots of tiny beams.'],
 ['A net made of six squares can fold into…','a cube',['a pyramid','a cylinder'],'Six square faces make a cube.'],
 ['A net of two triangles and three rectangles folds into…','a triangular prism',['a cube','a cone'],'Two triangle ends joined by three rectangles.'],
 ['Why is a paper tube stronger than a flat sheet of the same paper?','its shape spreads the load around it',['tubes are heavier','paper changes when rolled'],'Shape adds strength without adding material.'],
 ['What must good packaging do?','protect the product and tell people about it',['be as big as possible','fall apart quickly'],'Packaging protects, informs and attracts buyers.'],
 ['How can you make the corners of a card box stronger?','glue small card triangles or strips inside them',['cut the corners off','make the card wet'],'Extra card at the joins reinforces them.'],
 ['Which is a natural shell structure?','a snail shell',['a spider\'s web','a tree trunk'],'A snail shell is a hard, hollow outer case.'],
 ['Why draw the net on the inside of the card?','so the pencil lines do not show on the outside',['so it folds by itself','it uses less glue'],'Decorate the outside, draw on the inside.'],
 ['Which is safer for scoring card?','a ruler and the back of the scissors, held by a grown-up',['a sharp knife on your knee','your teeth'],'Score along a ruler, carefully.']],'sl');

/* ----- Year 3: levers and linkages ----- */
const leverSvg=(push,side,pivot)=>{const W=300,y=70,px=pivot==='mid'?150:pivot==='left'?30:270;const ax=side==='L'?40:260;
 const arrow=push==='down'?`<path d="M${ax} ${y-56} v34" stroke="#d62d5c" stroke-width="6" marker-end="url(#ah)"/>`:`<path d="M${ax} ${y+50} v-34" stroke="#d62d5c" stroke-width="6" marker-end="url(#ah)"/>`;
 return`<svg width="${W}" height="150" viewBox="0 0 ${W} 150"><defs><marker id="ah" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="#d62d5c"/></marker></defs><rect x="20" y="${y-6}" width="260" height="12" rx="4" fill="#c58b4b" stroke="#3b2448" stroke-width="2"/><path d="M${px-18} ${y+46}L${px} ${y+6}L${px+18} ${y+46}z" fill="#8fa3c8" stroke="#3b2448" stroke-width="2"/>${arrow}</svg>`};
const LEVQ=[['What is the pivot of a lever?','the point it turns around',['the heaviest end','the handle'],'A lever turns about its pivot.'],
 ['Which of these is a lever?','a see-saw',['a ball','a pillow'],'A see-saw is a long bar turning on a pivot.'],
 ['Where is the pivot on a pair of scissors?','where the two blades are joined',['at the tips','in the finger holes'],'The screw in the middle is the pivot.'],
 ['To lift a heavy box with a long lever, where is it easiest to push?','far from the pivot',['right next to the pivot','on top of the box'],'The further from the pivot you push, the less force you need.'],
 ['On a wheelbarrow, what is the pivot?','the wheel',['the handles','the load'],'The barrow turns about its wheel.'],
 ['A grown-up and a small child want to balance on a see-saw. What should happen?','the grown-up sits nearer the pivot',['the child sits nearer the pivot','they can never balance'],'The heavier person needs a shorter distance from the pivot.'],
 ['A lever has a pivot, a load and…','an effort, the push or pull you give it',['a battery','a wheel'],'Effort moves the load about the pivot.'],
 ['Which helps you prise the lid off a tin of paint?','a flat screwdriver used as a lever',['a sponge','a ruler made of paper'],'The rim of the tin is the pivot.'],
 ['What are a pair of pliers?','two levers joined at a pivot',['one long spring','a kind of wheel'],'Squeeze the handles and the jaws close hard.'],
 ['A crowbar lifts a heavy rock. Where is the pivot?','the small stone it rests on near the rock',['the person\'s hand','the top of the rock'],'A small push far away gives a big lift close to the pivot.']];
G.lever=()=>{if(Math.random()<.3)return mc(LEVQ,'lv')();const side=pick(['L','R']),push=pick(['down','up']);const other=side==='L'?'right':'left',ans=push==='down'?'up':'down';const o=shuffle(['up','down','it does not move']);
 return{key:'lg'+side+push,say:`The ${side==='L'?'left':'right'} end is pushed ${push}. Which way does the ${other} end move?`,html:leverSvg(push,side,'mid'),opts:o.map(x=>`<small style="font-size:26px">${x}</small>`),hear:o,ans:o.indexOf(ans),
  why:`A lever turns about its pivot, so the ends move opposite ways: one goes ${push}, the other goes ${ans}.`}};
G.link=mc([['What is a linkage?','levers joined together to change a movement',['a long piece of string','a kind of glue'],'Linked levers can change direction or size of movement.'],
 ['What can join two card levers so they still turn?','a paper fastener (split pin)',['a staple','sticky tape all over'],'A split pin lets the joint turn.'],
 ['A fixed pivot is…','pinned to the background so the lever turns on the spot',['not pinned to anything','glued so nothing moves'],'A fixed pivot holds the lever in place while it turns.'],
 ['A loose pivot is…','a joint between two levers that moves with them',['a pivot that has fallen out','glue on the back'],'Loose pivots let the linkage move as a whole.'],
 ['What happens when you squeeze the handles of lazy tongs (a scissor linkage)?','the end shoots out a long way',['nothing moves','the handles get longer'],'Lots of crossed levers make a small movement bigger.'],
 ['A linkage can change a movement so that…','pushing one way makes another part move the opposite way',['things get heavier','the card changes colour'],'Linkages change direction.'],
 ['How does a slider move?','in a straight line, back and forth',['round and round','it does not move'],'Sliders slide. Levers turn.'],
 ['Which product uses linked levers?','a folding ironing board',['a plate','a sock'],'Its legs are levers joined with pivots.'],
 ['A pop-up card has a mouth that opens when you pull a tab. What is inside?','a lever and pivot',['a battery','a magnet'],'Pulling the tab turns a lever about its pivot.'],
 ['Why must a pivot hole not be too tight?','the lever must turn freely',['so it falls apart','so glue can get in'],'A tight pivot sticks.'],
 ['Which is a lever you use in the kitchen?','a bottle opener',['a bowl','a tea towel'],'It turns about the edge of the cap.'],
 ['A car\'s windscreen wipers swing back and forth. What changes the motor\'s turning into that swing?','a linkage',['a battery','a cushion'],'Linked levers turn rotation into a swinging movement.'],
 ['Pushing down near the pivot of a long lever moves the far end…','a long way',['not at all','only sideways'],'A small movement near the pivot gives a big movement at the end.']],'lk');

/* ----- Year 3: tools and planning ----- */
G.ktool=mc([['Which tool cuts wooden dowel?','a junior hacksaw',['scissors','a hole punch'],'A junior hacksaw cuts dowel and strip wood.'],
 ['What holds wood still on the table while you saw?','a bench hook',['a ruler','a glue stick'],'Hold the wood against the bench hook, or clamp it.'],
 ['Which tool makes a neat hole in card for a split pin?','a hole punch',['a hammer','a paintbrush'],'A hole punch makes a clean round hole.'],
 ['Why must you only use a glue gun with a grown-up?','the nozzle and glue get very hot',['it is very heavy','it makes a loud noise'],'Hot glue can burn.'],
 ['What is sandpaper for?','smoothing rough edges',['sticking things together','measuring'],'Sand away from you, along the wood.'],
 ['Which glue is good for joining paper, card and wood?','PVA glue',['water','jam'],'PVA dries clear and strong.'],
 ['What does a G-clamp do?','holds pieces tightly while glue dries',['cuts wood','measures angles'],'Clamps hold pieces still.'],
 ['How should you carry scissors?','closed, holding the blades',['open, pointing forward','by one finger loop, swinging them'],'Closed and points down.'],
 ['Masking tape is useful because…','it holds things for now and peels off easily',['it is permanent','it is very sticky glue'],'Good for holding parts while you test.'],
 ['What should you wear when sawing or drilling?','safety goggles',['a scarf','gloves made of tissue'],'Goggles protect your eyes from dust.'],
 ['Before cutting, why measure twice?','so you only cut once, in the right place',['to waste time','because rulers are wrong'],'Measure twice, cut once.'],
 ['Which tool marks a straight line square across a piece of wood?','a try square',['a sponge','a hacksaw'],'A try square makes lines at right angles to the edge.'],
 ['Which is best to make a strong right-angle joint in a wooden frame?','glue a card triangle over the corner',['tape it loosely','hold it with your hand'],'Card triangles reinforce corner joints.']],'kt');
G.plan=mc([['What are design criteria?','the list of things the product must do',['the colours you like','the price of the glue'],'Criteria are the targets your design must meet.'],
 ['Why make a prototype?','to test an idea before making the final product',['because it is the final product','to throw away the design'],'A quick model shows problems early.'],
 ['What is an annotated sketch?','a drawing with labels and notes',['a coloured photo','a finished product'],'Labels explain materials, sizes and how it works.'],
 ['Who is the user of a product?','the person it is made for',['the shop','the factory'],'Design for the user.'],
 ['What does evaluating a product mean?','testing it against the criteria and saying how to improve it',['painting it','selling it'],'Ask: did it meet each criterion?'],
 ['What does an exploded diagram show?','the parts pulled apart so you can see how they fit together',['a product after an accident','a very large drawing'],'Each part is drawn a little apart from the others.'],
 ['What does a cross-section drawing show?','what it looks like inside if you cut through it',['the back of the product','a crossed-out design'],'A cross-section shows the inside.'],
 ['What does CAD stand for?','computer-aided design',['cut and draw','card and dowel'],'CAD software draws designs on a computer.'],
 ['What is a pattern piece?','a template for cutting out fabric',['a piece of wallpaper','a type of stitch'],'Pin the pattern piece on fabric and cut round it.'],
 ['You are designing a pencil case for a friend. What should you do first?','ask the friend what they need',['buy the most expensive fabric','start sewing'],'Find out what the user wants.'],
 ['Why look at products in shops before designing?','to see what works and get ideas',['to copy one exactly','to find the cheapest'],'Existing products teach you about good design.'],
 ['What should you list before you start making?','the materials, tools and steps',['your favourite songs','the people in your class'],'A plan makes making go smoothly.'],
 ['Your prototype bridge sags. What do you do next?','change the design and test it again',['give up','paint it'],'Design, make, test, improve.']],'pl');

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
 const f=pick(['open','gap','nocell']);const o=shuffle(['open','gap','nocell']);return{key:'cw'+f,say:'Why will this bulb not light?',html:circSvg(f),opts:o.map(x=>`<small style="font-size:24px">${WHY[x]}</small>`),hear:o.map(x=>WHY[x]),ans:o.indexOf(f),why:`Look round the loop: ${WHY[f]}.`}};
G.circmc=mc([['When does electricity flow round a circuit?','when it is a complete loop',['when it has a gap','when the wires are red'],'Any gap stops the flow.'],
 ['What does a switch do?','opens and closes a gap in the circuit',['makes more electricity','stores electricity'],'Closed: on. Open: off.'],
 ['Which material lets electricity flow through it?','aluminium foil',['plastic','wood'],'Metals are good conductors.'],
 ['Which material is an electrical insulator?','rubber',['copper','steel'],'Insulators stop electricity flowing.'],
 ['A pressure pad switch is good for…','a burglar alarm under a doormat',['a ceiling light','a torch'],'Stepping on it closes the circuit.'],
 ['What turns a reed switch on?','a magnet',['water','sunlight'],'A magnet pulls the reeds together.'],
 ['What does a buzzer turn electricity into?','sound',['light','movement'],'Buzzers are outputs that make sound.'],
 ['What does a motor turn electricity into?','turning movement',['sound','heat for cooking'],'Motors spin. They drive wheels and fans.'],
 ['What must you never use for experiments?','mains electricity from the wall sockets',['a battery','a bulb'],'Mains electricity can kill. Use cells only.'],
 ['What happens to a bulb if you add another cell in the circuit?','it gets brighter',['it gets dimmer','it changes colour'],'More cells push more electricity.'],
 ['Which switch stays on until you press it again?','a toggle switch',['a push-to-make switch','a reed switch with no magnet'],'Toggle switches flip between on and off.'],
 ['Which product uses a push-to-make switch?','a doorbell',['a light that stays on','a fridge door'],'It only rings while you press.'],
 ['In a circuit diagram, what does a circle with a cross in it show?','a bulb',['a cell','a switch'],'Circuit symbols are the same everywhere.']],'cm');

/* ----- Year 4: seasonal food and where food comes from ----- */
const SEAS=[['strawberries','summer'],['raspberries','summer'],['runner beans','summer'],['apples','autumn'],['pumpkins','autumn'],['asparagus','spring'],['Brussels sprouts','winter'],['leeks','winter'],['parsnips','winter']];
const SEASMC=[['Why is it good to eat food that is in season locally?','it is fresher and has not travelled far',['it is always blue','it never goes off'],'Local seasonal food travels fewer food miles.'],
 ['What are food miles?','how far food travels from where it is grown to your plate',['how far you walk to the shop','the length of a supermarket'],'Food grown far away travels many miles.'],
 ['Why are bananas not grown on British farms?','they need a hot climate all year',['British people do not like them','bananas grow under the sea'],'Bananas grow in hot countries, such as in the Caribbean and Central America.'],
 ['How can we eat strawberries in winter in the UK?','they are flown or shipped from warmer countries, or grown in heated glasshouses',['they grow in the snow','they are made in factories'],'Out-of-season food comes from far away or from glasshouses.']];
G.season=()=>{if(Math.random()<.3)return mc(SEASMC,'sm')();const[f,s]=pick(SEAS);const o=shuffle(['spring','summer','autumn','winter']).filter(x=>x!==s).slice(0,2).concat(s);const op=shuffle(o);
 return{key:'ss'+f,say:`When are British ${f} in season?`,html:'',opts:op.map(x=>`<span style="font-size:44px">${{spring:'🌷',summer:'☀️',autumn:'🍂',winter:'❄️'}[x]}</span><small>${x}</small>`),hear:op,ans:op.indexOf(s),why:`British ${f} are at their best in ${s}.`}};
G.origin=mc([['How is flour made?','by grinding (milling) wheat grains',['by squeezing potatoes','by drying milk'],'A mill grinds the grain into flour.'],
 ['What is cheese made from?','milk',['flour','eggs'],'Milk is thickened and pressed to make cheese.'],
 ['Beef comes from cattle that are…','reared on farms',['caught at sea','grown in fields'],'Reared means raised as farm animals.'],
 ['How do we get cod?','it is caught at sea',['it is grown on trees','it is reared in barns'],'Fishing boats catch cod.'],
 ['Where does most rice grow?','in flooded fields called paddies',['on tall trees','in deserts'],'Rice plants grow in water.'],
 ['Sugar grown on British farms comes from…','sugar beet',['potatoes','milk'],'Sugar beet is grown in the east of England. Sugar cane only grows in hot countries.'],
 ['How is butter made?','by churning cream',['by melting cheese','by squeezing olives'],'Churning shakes the fat into butter.'],
 ['What is most dried pasta made from?','durum wheat and water',['rice and milk','potatoes and sugar'],'Durum is a hard kind of wheat.'],
 ['What is chocolate made from?','cocoa beans',['coffee beans','baked beans'],'Cocoa beans grow in pods on cacao trees in hot countries.'],
 ['Which food has been processed?','crisps',['an apple picked from a tree','a raw carrot'],'Crisps are sliced, fried and flavoured in a factory.'],
 ['Bacon comes from…','pigs',['cows','sheep'],'Pigs are reared for pork, ham and bacon.'],
 ['Where does tea grow?','on bushes in warm, wet places like India and Kenya',['in English ponds','on rose bushes'],'Tea leaves are picked, dried and packed.'],
 ['Many salmon sold in UK shops are…','farmed in large pens in the sea',['grown on bushes','caught in rivers by bears'],'Fish farms raise salmon in sea pens.']],'or');

/* ----- Year 4: textiles ----- */
G.stitch=mc([['What does running stitch look like?','in and out in a line, with gaps between',['one long loop','tiny knots only'],'Running stitch is quick, but not the strongest.'],
 ['Which stitch is stronger and has no gaps?','back stitch',['running stitch','tacking stitch'],'Back stitch goes back to fill each gap.'],
 ['What is blanket stitch used for?','finishing and neatening an edge',['joining two buttons','tying a knot'],'It loops round the edge of the fabric.'],
 ['What is a seam allowance?','the gap between the stitches and the edge of the fabric',['the cost of the fabric','how long the thread is'],'It stops the stitches pulling off the edge.'],
 ['Why tie a knot in the end of the thread?','to stop it pulling through the fabric',['to make it shorter','to change its colour'],'The knot anchors the first stitch.'],
 ['Why is felt good for beginners?','its edges do not fray',['it is see-through','it is waterproof'],'Felt does not unravel when cut.'],
 ['Why keep fabric scissors only for fabric?','paper makes them blunt',['they are too small for paper','fabric is magic'],'Sharp scissors cut fabric cleanly.'],
 ['Why turn a bag inside out after sewing it?','to hide the seams inside',['to make it bigger','to undo the stitches'],'The rough edges go on the inside.'],
 ['What does a thimble do?','protects your finger when you push the needle',['holds the thread','cuts the fabric'],'It goes on the finger that pushes.'],
 ['Which fastening could close a purse?','a press stud',['a paper clip','a staple'],'Press studs, buttons and Velcro are fastenings.'],
 ['Where does the thread go in a needle?','through the eye',['round the point','under the handle'],'The eye is the hole at the top.'],
 ['What do you pin to fabric before cutting it out?','a pattern piece',['a photo','a ruler'],'The pattern piece gives the right shape.'],
 ['Which material is a textile?','cotton',['glass','clay'],'Textiles are fabrics made from fibres.']],'st');

/* ----- Year 5: gears, pulleys and cams ----- */
G.gear=()=>{const r=Math.random();if(r<.45){for(;;){const A=pick([8,10,12,15,16,20,24,30,40]),B=pick([8,10,12,15,16,20,24,30,40]),N=rnd(1,6);if(A===B||(N*A)%B||N*A/B>24)continue;const ans=N*A/B;
  const o=numOpts(ans,[N,N*B/A|0,ans+1,ans*2,ans-1]);return{key:'gr'+A+B+N,say:`A driver gear with ${A} teeth turns ${N} time${N>1?'s':''}. It turns a gear with ${B} teeth. How many times does that gear turn?`,html:`<div style="font-size:60px">⚙️⚙️</div>`,opts:o.map(x=>`<span style="font-size:44px">${x}</span>`),hear:o.map(String),ans:o.indexOf(ans),
   why:`${N} × ${A} = ${N*A} teeth go past. ${N*A} ÷ ${B} = ${ans} turn${ans>1?'s':''}.`}}}
 if(r<.75){const k=rnd(2,6);const ans=k%2?'clockwise':'anticlockwise';const o=shuffle(['clockwise','anticlockwise','it does not turn']);return{key:'gd'+k,say:`${k} gears are in a row, each touching the next. The first turns clockwise. Which way does gear ${k} turn?`,html:`<div style="font-size:52px">${'⚙️'.repeat(k)}</div>`,opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(ans),why:`Touching gears turn opposite ways, so they take turns: odd-numbered gears clockwise, even-numbered gears anticlockwise. Gear ${k} turns ${ans}.`}}
 const crossed=Math.random()<.5,big=Math.random()<.5;const q=pick(['dir','speed']);if(q==='dir'){const ans=crossed?'the opposite way':'the same way';const o=shuffle(['the same way','the opposite way','it does not turn']);
  return{key:'pd'+crossed,say:`Two pulleys are joined by a ${crossed?'crossed':'straight'} belt. How does the second pulley turn?`,html:`<div style="font-size:30px">${crossed?'◯ ✕ ◯':'◯ ═ ◯'}</div>`,opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(ans),why:crossed?'A crossed belt makes the pulleys turn opposite ways.':'A straight belt keeps them turning the same way.'}}
 const ans=big?'slower':'faster';const o=shuffle(['faster','slower','the same speed']);return{key:'ps'+big,say:`A ${big?'small':'big'} pulley drives a ${big?'big':'small'} pulley with a belt. How does the second one turn?`,html:'',opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(ans),why:big?'The big pulley has a longer edge to go round, so it turns slower.':'The small pulley has a shorter edge, so it turns faster.'}};
G.cam=mc([['What does a cam do?','changes turning movement into up-and-down movement',['makes electricity','stops a wheel'],'As the cam turns, the follower rises and falls.'],
 ['What is the part that rests on the cam and moves up and down?','the follower',['the axle','the handle'],'The follower rides on the cam.'],
 ['What movement does a round cam with its axle off-centre give?','a smooth rise and fall',['a sudden drop','no movement'],'An off-centre circle is called an eccentric cam.'],
 ['What movement does a snail (drop) cam give?','a slow rise, then a sudden drop',['a smooth rise and fall','spinning on the spot'],'The step in the snail shape makes the drop.'],
 ['What movement does a pear-shaped cam give?','still for part of the turn, then a rise and fall',['a fast spin','a sudden drop every time'],'The round part keeps the follower still.'],
 ['A toy with a crank handle and cams that make figures move is called…','an automaton',['a pulley','a circuit'],'Automata have been made for hundreds of years.'],
 ['What turns the cams in a cam toy?','an axle turned by a handle (crank)',['a battery inside each cam','gravity alone'],'Turn the crank, the axle turns, the cams turn.'],
 ['What is a pulley?','a wheel with a groove for a belt or rope',['a gear with no teeth on it at all','a kind of switch'],'Pulleys and belts pass turning to another wheel.'],
 ['Where would you find gears?','in a bicycle',['in a sandwich','in a pillow'],'Bike gears make pedalling easier or faster.'],
 ['What does a bicycle chain do?','links the pedal gear to the back wheel gear',['stops the bike','holds the seat on'],'The chain carries the turning from pedals to wheel.'],
 ['Two gears that touch each other turn…','opposite ways',['the same way','not at all'],'Meshing teeth push each other round the opposite way.'],
 ['A small gear turns a big gear. The big gear turns…','more slowly',['faster','not at all'],'Fewer teeth driving more teeth: slower, but with more force.'],
 ['Why would a cam toy\'s follower get stuck?','it rubs on its guide, so it cannot slide freely',['the cam is too colourful','the handle is too long'],'The follower needs a smooth guide.']],'cmm');

/* ----- Year 5: frames, designers ----- */
G.frame=mc([['What is a frame structure?','struts joined together, like a skeleton',['a hollow box','a solid block'],'Pylons, bike frames and roofs are frame structures.'],
 ['Why add a diagonal strut to a square frame?','it makes triangles, so the frame cannot squash out of shape',['it makes it heavier for fun','it looks nicer'],'Triangles are rigid.'],
 ['Which shape is strongest in a frame?','a triangle',['a square','a circle'],'A triangle cannot change shape without bending a side.'],
 ['A frame made of triangles is called…','a truss',['a shell','a cam'],'Trusses hold up roofs and bridges.'],
 ['Which kind of bridge hangs its road from cables strung between tall towers?','a suspension bridge',['a beam bridge','an arch bridge'],'The Clifton Suspension Bridge in Bristol is one.'],
 ['What is a beam bridge?','a flat deck resting on supports',['a bridge hanging from cables','a curved stone bridge'],'The simplest bridge: a plank over a stream.'],
 ['An arch bridge pushes its load…','outwards and down into the ground at each end',['up into the sky','into the cables'],'The arch is squashed, and stone is strong when squashed.'],
 ['The Forth Bridge in Scotland is…','a cantilever railway bridge',['a rope bridge','a floating bridge'],'It opened in 1890 and is still used by trains.'],
 ['What is the load on a structure?','the weight or force it must hold',['its colour','its name'],'Design for the biggest load it will meet.'],
 ['Which helps a tall structure not fall over?','a wide base',['a pointy bottom','being very light at the bottom'],'A wide base keeps it stable.'],
 ['The Eiffel Tower is…','a frame structure made of iron',['a shell structure made of stone','made of wood'],'It is a lattice of iron struts.'],
 ['How can you make a straw frame stiffer?','add diagonal straws to make triangles',['use fewer straws','make it taller'],'Triangulate it.'],
 ['What is a strut?','a bar that pushes back against being squashed',['a rope that pulls','a kind of glue'],'Struts resist squashing. Ties resist stretching.']],'fr');
const INV=[['James Dyson','the bagless cyclone vacuum cleaner','invented the bagless cyclone vacuum cleaner'],['Tim Berners-Lee','inventing the World Wide Web','invented the World Wide Web'],
 ['Isambard Kingdom Brunel','the Great Western Railway and the Clifton Suspension Bridge','designed the Clifton Suspension Bridge'],['Joseph Swan','one of the first working electric light bulbs','made one of the first working electric light bulbs'],
 ['John Logie Baird','the first working television','showed the first working television'],['Mary Anderson','the windscreen wiper','invented the windscreen wiper'],
 ['Margaret Calvert','designing Britain\'s road signs, with Jock Kinneir','designed Britain\'s road signs'],['Alec Issigonis','designing the Mini car','designed the Mini car'],
 ['Josephine Cochrane','the first successful dishwasher','invented the first successful dishwasher'],['Stephanie Kwolek','Kevlar, a fibre strong enough for protective vests','invented Kevlar'],
 ['Trevor Baylis','the wind-up radio','invented the wind-up radio'],['Thomas Heatherwick','the cauldron for the London 2012 Olympics','designed the London 2012 Olympic cauldron'],
 ['William Morris','patterned wallpapers and fabrics','designed famous patterned wallpapers and fabrics'],['Ada Lovelace','writing what is often called the first computer program','wrote what is often called the first computer program'],
 ['Alexander Graham Bell','the telephone','is famous for inventing the telephone']];
G.invent=()=>{const[n,what,who]=pick(INV);const others=shuffle(INV.filter(x=>x[0]!==n)).slice(0,2);if(Math.random()<.5){const o=shuffle([what,...others.map(x=>x[1])]);
  return{key:'iv1'+n,say:`What is ${n} known for?`,html:'',opts:o.map(x=>`<small style="font-size:22px">${x}</small>`),hear:o,ans:o.indexOf(what),why:`${n} ${who}.`}}
 const o=shuffle([n,...others.map(x=>x[0])]);return{key:'iv2'+n,say:`Who ${who}?`,html:'',opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(n),why:`${n} ${who}.`}};

/* ----- Year 6: control, cooking ----- */
G.control=mc([['A night light should come on when it gets dark. Which input does it need?','a light sensor',['a buzzer','a motor'],'The sensor measures light. The program decides.'],
 ['"If the light level is low, turn on the lamp." What kind of instruction is this?','selection (if)',['a loop','a variable'],'The program chooses using a test.'],
 ['A greenhouse fan should switch on when it gets too hot. Which sensor?','a temperature sensor',['a sound sensor','a light sensor'],'Measure the temperature, then switch the fan.'],
 ['In a programmed buggy, what makes the wheels turn?','a motor (an output)',['a sensor (an input)','the screen'],'Motors are outputs.'],
 ['What is a microcontroller, like a micro:bit?','a small computer that controls a product',['a tiny microphone','a kind of battery'],'It reads inputs and switches outputs.'],
 ['What is monitoring?','using sensors to measure something over time',['watching TV','switching off'],'Weather stations monitor temperature and rain.'],
 ['Automatic shop doors open when someone comes near. What do they sense?','movement',['smell','taste'],'A motion sensor triggers the motor.'],
 ['Why test a control program with a small light first?','it is easy to see if it works, and safe',['lights are more expensive','motors cannot be programmed'],'Test small, then connect the real output.'],
 ['A UK traffic light goes red, red and amber, green, amber, and back to red. What does its program use?','a loop that repeats the sequence',['a light sensor only','no program at all'],'The sequence repeats forever.'],
 ['A car\'s rain sensor switches on…','the windscreen wipers',['the radio','the horn'],'Sensors let products react on their own.'],
 ['A sensor in a plant pot tells you when to water. What does it measure?','how wet the soil is',['how tall the plant is','the colour of the leaves'],'A moisture sensor.'],
 ['A thermostat keeps a room warm by…','measuring the temperature and switching the heating on or off',['always heating','opening the windows'],'It reads the sensor and decides again and again.'],
 ['A buggy should stop before it hits a wall. Which input helps?','a distance sensor',['a speaker','a light bulb'],'It measures how far away the wall is.']],'co');
G.cook=mc([['What does simmer mean?','cook in liquid that bubbles gently, just below boiling',['cook in a very hot oven','freeze quickly'],'Turn the heat down until it just bubbles.'],
 ['What is the bridge hold?','hold the food with your hand like a bridge and cut underneath it',['stand on a bridge to cook','cut towards your hand'],'Fingers stay out of the way.'],
 ['What is the claw grip?','curl your fingertips under and slice in front of them',['grab the knife blade','hold food flat with your palm'],'Your knuckles guide the knife.'],
 ['Why use a separate chopping board for raw meat?','so germs do not spread to other food',['raw meat is heavier','to keep it warm'],'Raw meat can carry germs.'],
 ['How do you know chicken is cooked?','it is hot all the way through, with no pink meat and clear juices',['it is brown on top','it has been in the pan for one minute'],'Undercooked chicken can make you ill.'],
 ['What does a use-by date tell you?','do not eat it after this date',['it tastes best before this date','when it was made'],'Use-by is about safety. Best before is about quality.'],
 ['In the Eatwell Guide, which two groups should make up most of what we eat?','fruit and vegetables, and starchy foods',['sweets and crisps','butter and oils'],'Each is about a third of what we eat.'],
 ['Which is a savoury dish?','vegetable soup',['jam tart','fruit salad'],'Savoury means not sweet.'],
 ['When must you wash your hands when cooking?','before you start, and after touching raw meat',['only at the end','never'],'Clean hands stop germs spreading.'],
 ['Which of these are good protein foods for vegetarians?','beans, lentils and eggs',['crisps and biscuits','jam and honey'],'Protein helps the body grow and repair.'],
 ['Why flavour food with herbs instead of lots of salt?','too much salt is bad for your heart',['herbs are always cheaper','salt makes food cold'],'Herbs and spices add flavour without salt.'],
 ['How cold should a fridge be?','5 °C or colder',['20 °C','50 °C'],'Cold slows the growth of germs.'],
 ['What does grilling do?','cooks food with strong heat from above',['cooks food in water','keeps food cold'],'Turn the food so both sides cook.'],
 ['What does kneading bread dough do?','stretches it so the bread is light and springy',['makes it sweet','cooks it'],'Kneading stretches the gluten in the flour.']],'ck');
const REC=[['pasta','g',100],['rice','g',75],['carrots','',1],['potatoes','',2],['milk','ml',150],['grated cheese','g',25],['onions','',1],['lentils','g',50],['tinned tomatoes','g',100]];
G.scale=()=>{const[f,u,per]=pick(REC);const p=pick([2,4]),q=pick([1,2,3,6,8].filter(x=>x!==p));const base=per*p,ans=per*q;const fmt=x=>u?`${x} ${u}`:`${x}`;
 const o=numOpts(ans,[base+q-p,base*q,ans+per,ans-per,base,ans*2,ans+2*per,per+q]);
 return{key:'sc'+f+p+q,say:`A recipe for ${p} people needs ${fmt(base)}${u?' of':''} ${f}. How much for ${q} ${q===1?'person':'people'}?`,html:'',opts:o.map(x=>`<span style="font-size:36px">${fmt(x)}</span>`),hear:o.map(x=>u==='g'?x+' grams':u==='ml'?x+' millilitres':String(x)),ans:o.indexOf(ans),
  why:`For 1 person: ${fmt(base)} ÷ ${p} = ${fmt(per)}. For ${q}: ${fmt(per)} × ${q} = ${fmt(ans)}.`}};
L.y36=true;
})();
