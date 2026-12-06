/* ---------- Art Studio and Sing-along Stage (6 Dec 2026)
   Art Studio (inside Draw With Me): Reception colour mixing, Year 1 painting and sculpture, Year 2 texture.
   Sing-along Stage (inside Orchestra Castle): Reception rhymes and songs, Year 1 singing.
   What the app marks: colour mixing, colour and painting knowledge, sculpture knowledge, texture words and marks, finishing rhymes, naming a tune, and matching the shape of a tune (pitch listening).
   What it cannot mark: her own painting, her model, and her singing voice. Those are practised here (paint mode, a make-it card, sing-along with the words lighting up) but never counted. */
(function(){
const K=LK,{rnd,pick,shuffle}=K;
/* ---------- Art Studio ---------- */
const AS={id:'studio',name:'Art Studio',icon:'🖌️',what:'Colour, painting, sculpture, texture',hidden:true,row:'art',covers:'Art: EYFS creating with materials, KS1 painting, sculpture, colour and texture',
 STEPS:[{id:'a0',name:'Colour mixing',yr:'Reception',y:0,skills:['mix']},{id:'a1',name:'Painting',yr:'Year 1',y:1,skills:['paint']},{id:'a2',name:'Sculpture',yr:'Year 1',y:1,skills:['sculpt']},{id:'ar',name:'Artists and makers',yr:'Year 1',y:1,skills:['artists','makers']},{id:'a3',name:'Texture',yr:'Year 2',y:2,skills:['texture']}]};
const ASN={artists:'👩‍🎨 Artists',makers:'🏺 Makers and designers',mix:'🎨 Colour mixing',paint:'🖌️ Painting',sculpt:'🗿 Sculpture',texture:'🪨 Texture'};
const POT={red:'#e8202a',yellow:'#ffd21f',blue:'#1f5fe0',white:'#ffffff',black:'#1a1a1a'};
const MIXES=[[['red','yellow'],'orange','#ff8a1f'],[['blue','yellow'],'green','#3cae3c'],[['red','blue'],'purple','#7d3cc8'],[['red','white'],'pink','#ff9ccc'],[['blue','white'],'light blue','#8fc3ff'],[['black','white'],'grey','#9a9a9a']];
const blob=(c,n)=>`<span class="as-pot" style="--c:${c}"></span><small>${n}</small>`;
const AG={};
AG.mix=()=>{const[m,res,hex]=pick(MIXES);if(Math.random()<.5){const wrong=shuffle(MIXES.filter(x=>x[1]!==res)).slice(0,2);const o=shuffle([[res,hex],...wrong.map(x=>[x[1],x[2]])]);
  return{key:'mq'+res,say:`If you mix ${m[0]} and ${m[1]}, what colour do you get?`,html:`<div class="as-eq">${blob(POT[m[0]],m[0])}<b>+</b>${blob(POT[m[1]],m[1])}<b>=</b><span class="as-pot q">?</span></div>`,opts:o.map(x=>blob(x[1],x[0])),hear:o.map(x=>x[0]),ans:o.findIndex(x=>x[0]===res),why:`${m[0]} and ${m[1]} make ${res}.`}}
 return{key:'mk'+res,say:`Make ${res}! Tap two paint pots to mix them.`,html:`<div class="as-eq"><span class="as-pot big" style="--c:${hex}"></span><small style="font-size:26px">${res}</small></div>`,why:`${m[0]} and ${m[1]} make ${res}.`,
  mount:(box,answer)=>{let sel=[],first=true;window.__ans=-1;const names=Object.keys(POT);box.innerHTML=`<div class="as-pots">${names.map(n=>`<button class="lk-opt as-p" data-n="${n}">${blob(POT[n],n)}</button>`).join('')}</div><div class="as-bowl" id="asBowl"></div>`;
   window.__next=()=>{const want=m.filter(x=>!sel.includes(x))[0];const b=box.querySelector(`.as-p[data-n="${want}"]`);b&&b.click()};
   K.$$('.as-p',box).forEach(b=>b.onclick=()=>{if(sel.includes(b.dataset.n))return;sel.push(b.dataset.n);b.classList.add('glow');if(sel.length<2)return;
    const ok=m.every(x=>sel.includes(x));const got=MIXES.find(x=>x[0].every(y=>sel.includes(y)));K.$('#asBowl',box).innerHTML=`<span class="as-pot big" style="--c:${got?got[2]:'#6b4a2b'}"></span><small>${got?got[1]:'a muddy brown'}</small>`;
    if(ok){window.__next=null;H.right();answer(first)}else{H.wrong();first=false;H.say(`That makes ${got?got[1]:'a muddy brown'}. Try again!`);setTimeout(()=>{sel=[];K.$$('.as-p',box).forEach(x=>x.classList.remove('glow'));K.$('#asBowl',box).innerHTML=''},900)}})}}};
const PAINTQ=[['Which three are the primary colours?','red, yellow and blue',['red, green and pink','orange, purple and green'],'Red, yellow and blue are primary colours. You mix them to make the others.'],
 ['Which is a warm colour, like the sun?','orange',['blue','green'],'Red, orange and yellow are warm colours.'],['Which is a cool colour, like the sea?','blue',['red','orange'],'Blue, green and purple are cool colours.'],
 ['How do you make a colour lighter?','add white',['add black','add water to the floor'],'Adding white makes a tint: a lighter colour.'],['How do you make a colour darker?','add a little black',['add white','add yellow'],'A little black makes a shade: a darker colour.'],
 ['Which brush is best for painting a big sky?','a big fat brush',['a tiny thin brush','a toothbrush'],'Big areas need a big brush.'],['Which brush is best for painting a tiny ladybird?','a thin brush',['a big fat brush','a sponge roller'],'Small details need a thin brush.'],
 ['What should you do before you change colour?','wash your brush',['lick your brush','throw the brush away'],'Wash the brush in water so the colours stay clean.'],['What do red and yellow make?','orange',['green','grey'],'Red and yellow make orange.'],
 ['Which colours would you use for a sunset?','red, orange and pink',['black and grey','green and brown'],'Sunsets glow with warm colours.'],['What is a palette for?','mixing paints',['drinking water','drying pictures'],'You mix your paints on a palette.'],
 ['Vincent van Gogh painted swirly stars. What is the painting called?','The Starry Night',['The Big Cake','Sunny Monday'],'The Starry Night by Vincent van Gogh.'],['Claude Monet painted lots of water lilies. Where did they grow?','in a pond',['in the snow','on a mountain'],'Monet painted the water lilies in his garden pond.']];
const SCULPTQ=[['Which one is a sculpture?','🗿',['🖼️','📷'],'A sculpture is a 3D artwork you can walk round. A painting and a photo are flat.'],['What is a sculpture?','art you can walk all the way round',['a flat picture on paper','a song'],'Sculptures are 3D: they have height, width and depth.'],
 ['What can you make a sculpture from?','clay',['air','sunshine'],'Clay, stone, wood and metal are all used for sculpture.'],['A carver starts with a big block of stone. What do they do?','chip pieces away',['glue pieces on','paint it flat'],'Carving takes material away.'],
 ['Modelling clay means…','squeezing and adding clay to build a shape',['cutting paper','drawing with a pencil'],'Modelling adds and shapes the material.'],['The Angel of the North is a giant metal sculpture. Who made it?','Antony Gormley',['Vincent van Gogh','Beatrix Potter'],'Antony Gormley made the Angel of the North in Gateshead.'],
 ['Barbara Hepworth made smooth sculptures with something special in them. What?','holes',['wheels','windows with curtains'],'Barbara Hepworth was famous for holes that let you see through her sculptures.'],['Henry Moore made big curvy sculptures of people doing what?','lying down and resting',['riding bikes','juggling'],'Henry Moore\'s reclining figures are lying down.'],
 ['Which tool helps you shape clay?','a clay tool',['a paintbrush','a ruler'],'Clay tools cut, smooth and press patterns.'],['What keeps clay from drying out?','wrapping it up',['leaving it in the sun','putting it in the oven at once'],'Wrap clay in plastic so it stays soft.'],
 ['The Statue of Liberty is a sculpture. What is it holding up?','a torch',['an umbrella','a balloon'],'She holds up a torch.'],['Which material is a sculpture of a robot most likely made from?','metal',['jelly','paper tissues'],'Metal is strong and shiny.']];
const TEX=[['rough','🪨',['🥚','🫧']],['smooth','🥚',['🪨','🌵']],['fluffy','🐑',['🪨','🔩']],['spiky','🌵',['🧸','🥚']],['soft','🧸',['🪨','🌵']],['shiny','💎',['🧱','🐑']],['sticky','🍯',['🧱','💎']],['furry','🐻',['🐟','🥚']],['prickly','🦔',['🐑','🫧']],['bumpy','🐊',['🥚','🫧']],['hard','🧱',['🧸','🐑']],['slimy','🐌',['🧱','🐑']]];
const MARK={dots:'<circle cx="20" cy="20" r="3"/><circle cx="40" cy="14" r="3"/><circle cx="58" cy="26" r="3"/><circle cx="26" cy="42" r="3"/><circle cx="48" cy="44" r="3"/><circle cx="66" cy="50" r="3"/><circle cx="14" cy="60" r="3"/><circle cx="38" cy="64" r="3"/>',
 hatch:'<path d="M5 15L75 15M5 30L75 30M5 45L75 45M5 60L75 60M15 5L15 70M35 5L35 70M55 5L55 70" stroke-width="3"/>',wavy:'<path d="M5 20q10-10 20 0t20 0t20 0M5 40q10-10 20 0t20 0t20 0M5 60q10-10 20 0t20 0t20 0" fill="none" stroke-width="3"/>',zig:'<path d="M5 30l10-15 10 15 10-15 10 15 10-15 10 15M5 60l10-15 10 15 10-15 10 15 10-15 10 15" fill="none" stroke-width="3"/>'};
const MARKQ=[['dots','Which marks would show a sandy, speckled texture?','Lots of little dots, called stippling, look speckly like sand.'],['hatch','Which marks are called cross-hatching?','Cross-hatching is lines that cross over each other.'],['wavy','Which marks would show water rippling?','Wavy lines look like ripples on water.'],['zig','Which marks would show a spiky, jagged texture?','Zigzags look sharp and spiky.']];
const msvg=k=>`<svg viewBox="0 0 80 75" width="110" height="100" fill="#2a2160" stroke="#2a2160">${MARK[k]}</svg>`;
AG.texture=()=>{const r=Math.random();if(r<.6){const[w,e,o]=pick(TEX);const opts=shuffle([e,...o]);return{key:'tx'+w,say:`Which one feels ${w}?`,html:'',opts,ans:opts.indexOf(e),why:`The ${{'🪨':'rock','🥚':'egg','🐑':'sheep','🌵':'cactus','🧸':'teddy','💎':'jewel','🍯':'honey','🐻':'bear','🦔':'hedgehog','🐊':'crocodile','🧱':'brick','🐌':'snail'}[e]} feels ${w}.`}}
 if(r<.85){const[k,q,w]=pick(MARKQ);const o=shuffle(Object.keys(MARK));return{key:'mk'+k,say:q,html:'',opts:o.map(msvg),ans:o.indexOf(k),why:w}}
 const t=pick([['A rubbing is made by putting paper on a bumpy surface and…','rubbing a crayon over it',['pouring water on it','cutting it up']],['To show the texture of tree bark you could…','make a crayon rubbing of the bark',['paint it all black','use a ruler']],['Which word describes a texture?','bumpy',['blue','tall']]]);const o=shuffle([t[1],...t[2]]);return{key:'tq'+t[0],say:t[0],html:'',opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(t[1]),why:t[1]}};
const mcText=L=>()=>{const[q,a,b,w]=pick(L);const o=shuffle([a,...b]);const pic=/^\p{Extended_Pictographic}/u.test(a);return{key:q,say:q,html:'',opts:o.map(x=>pic?x:`<small style="font-size:24px">${x}</small>`),hear:pic?null:o,ans:o.indexOf(a),why:w}};
AG.paint=mcText(PAINTQ);
/* KS1 art: "learn about the work of a range of artists, craft makers and designers" (6 Dec 2026). Facts only; no copyrighted pictures. */
const ARTQ=[['Who painted bright yellow sunflowers in a vase?','Vincent van Gogh',['Claude Monet','Leonardo da Vinci'],'Vincent van Gogh painted Sunflowers, with thick swirly brushstrokes.'],
 ['Who painted a swirling night sky full of stars, called The Starry Night?','Vincent van Gogh',['Piet Mondrian','Beatrix Potter'],'Van Gogh painted The Starry Night.'],
 ['Who painted the water lilies in his garden pond in France, again and again?','Claude Monet',['Vincent van Gogh','Henri Matisse'],'Claude Monet painted his water lilies many times, in different light.'],
 ['Who painted the Mona Lisa, the lady with the mysterious smile?','Leonardo da Vinci',['Claude Monet','L. S. Lowry'],'Leonardo da Vinci painted the Mona Lisa over 500 years ago.'],
 ['Who painted straight black lines with squares of red, yellow and blue?','Piet Mondrian',['Vincent van Gogh','Claude Monet'],'Piet Mondrian used only straight lines and primary colours.'],
 ['Who painted circles inside squares in bright colours?','Wassily Kandinsky',['Leonardo da Vinci','Beatrix Potter'],'Wassily Kandinsky loved circles and bright colours. He said colours were like music.'],
 ['Who cut out shapes from painted paper to make pictures, like The Snail?','Henri Matisse',['Leonardo da Vinci','Claude Monet'],'When he was old, Henri Matisse "drew with scissors", cutting shapes from painted paper.'],
 ['Who made the famous print of a giant wave, with Mount Fuji far behind?','Katsushika Hokusai',['Piet Mondrian','Vincent van Gogh'],'Hokusai made The Great Wave in Japan, carved on wooden blocks and printed.'],
 ['Who painted busy towns full of little "matchstick" people?','L. S. Lowry',['Claude Monet','Henri Matisse'],'L. S. Lowry painted crowds of people in the towns of the north of England.'],
 ['Who drew and painted Peter Rabbit for her own books?','Beatrix Potter',['Henri Matisse','Barbara Hepworth'],'Beatrix Potter wrote and illustrated The Tale of Peter Rabbit.'],
 ['Who carved smooth sculptures with holes right through them?','Barbara Hepworth',['Beatrix Potter','L. S. Lowry'],'Barbara Hepworth made smooth stone and bronze sculptures with holes you can look through.'],
 ['Who makes art outdoors from leaves, stones, sticks and ice?','Andy Goldsworthy',['Leonardo da Vinci','Claude Monet'],'Andy Goldsworthy makes art in nature, and lets the weather change it.']];
const MAKERQ=[['Who designed wallpaper and fabric covered in flowers, leaves and birds?','William Morris',['Josiah Wedgwood','Antoni Gaudí'],'William Morris designed patterns from nature for wallpaper and curtains.'],
 ['Who made pottery painted in bright, bold colours and patterns?','Clarice Cliff',['William Morris','Alexander Calder'],'Clarice Cliff painted bright, cheerful pottery.'],
 ['Who made pale blue pottery with white raised pictures on it?','Josiah Wedgwood',['Clarice Cliff','Antoni Gaudí'],'Josiah Wedgwood made blue and white jasperware.'],
 ['Who designed buildings in Barcelona with wavy walls covered in mosaics?','Antoni Gaudí',['William Morris','Clarice Cliff'],'Antoni Gaudí designed curvy buildings decorated with broken tile mosaics.'],
 ['Who made mobiles: sculptures that hang and move in the air?','Alexander Calder',['Josiah Wedgwood','William Morris'],'Alexander Calder invented the mobile.'],
 ['What does a designer do?','plans how things will look and work',['only paints pictures','sells food'],'Designers plan things like clothes, chairs, buildings and patterns.'],
 ['What does a potter make?','pots and bowls from clay',['paintings on canvas','wooden chairs'],'A potter shapes clay, then fires it in a hot kiln.'],
 ['What does a weaver make?','cloth, by crossing threads over and under',['pots from clay','statues from stone'],'A weaver makes cloth on a loom.'],
 ['What does an architect design?','buildings',['wallpaper','hats'],'An architect designs buildings.'],
 ['What is a mosaic made from?','lots of small pieces of tile, glass or stone',['one big piece of wood','paint and water'],'A mosaic is a picture made of many small pieces.'],
 ['What is a printed repeating pattern on wallpaper called?','a pattern',['a sculpture','a portrait'],'A pattern repeats again and again.'],
 ['What does a sculptor make?','3D art you can walk around',['flat paintings only','music'],'A sculptor carves or models 3D art.']];
AG.artists=mcText(ARTQ);AG.makers=mcText(MAKERQ);
AG.sculpt=mcText(SCULPTQ);
AS.G=AG;AS.SKN=id=>ASN[id].replace(/^\S+ /,'');
const asCfg=app=>({G:AG,chip:id=>ASN[id],back:()=>AS.open(app),endTitle:'Beautiful work!',endIcon:'🖌️'});
const MAKE={ar:'Make it! Look at a painting by one of these artists in a book or online, then make your own in the same style.',a1:'Make it! Paint a picture with only warm colours, then one with only cool colours.',a2:'Make it! With playdough or clay, make an animal you can walk all the way round. Squeeze, pinch and roll.',a3:'Make it! Put paper on a tree, a coin or a brick and rub a crayon over it. What texture appears?',a0:'Make it! Mix two paints on a plate. What new colour did you make?'};
AS.open=app=>{app.innerHTML=`<div class="lk"><h2>🖌️ Art Studio</h2><p class="lede">Mix colours, paint, sculpt and feel textures.</p><div class="lk-row" style="margin-bottom:12px"><button class="lk-big" id="asGo">🎨 Let's create!</button><button class="lk-pill" id="asPaint">🖌️ Paint a picture</button><button class="lk-pill" id="asBk">↩ Draw With Me</button></div>${K.stepCards(AS,id=>ASN[id])}
 <p class="lede as-make" id="asMake"></p></div>`;K.$('#asGo').onclick=()=>K.round(app,AS,K.curStep(AS),asCfg(app));K.$('#asBk').onclick=()=>LK.LANDS.draw.open(app);K.$('#asPaint').onclick=()=>LK.LANDS.draw.demo(app,'free');
 K.$('#asMake').textContent='🧺 Off screen: '+MAKE[AS.STEPS[K.curStep(AS)].id];
 K.$$('.lk-step',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(!K.stepOpen(AS,i)){H.say('Finish the one before first!');return}K.round(app,AS,i,asCfg(app))});H.say('Welcome to the Art Studio!')};
AS.demo=(app,id)=>K.round(app,AS,0,asCfg(app),[{id,check:false}]);
K.register(AS);K.feed(AS);

/* ---------- Sing-along Stage ---------- */
const SG={id:'songs',name:'Sing-along Stage',icon:'🎤',what:'Rhymes, songs and singing',hidden:true,row:'mus',covers:'Music: EYFS sing songs and rhymes, KS1 use their voices expressively; pitch listening',
 STEPS:[{id:'s0',name:'Rhymes and songs',yr:'Reception',y:0,skills:['rhyme','tune']},{id:'s1',name:'Sing it',yr:'Year 1',y:1,skills:['shape','sing']}]};
const SGN={rhyme:'📜 Finish the rhyme',tune:'🎶 Which song?',shape:'📈 Shape of the tune',sing:'🎤 Sing high, sing low'};
/* traditional rhymes (public domain): line, missing word, picture, wrong pictures */
const RHY=[['Twinkle, twinkle, little …','star','⭐',['🌙','☀️']],['Humpty Dumpty sat on a …','wall','🧱',['🪑','🛏️']],['Baa, baa, black sheep, have you any …','wool','🧶',['🥛','🧀']],['Hickory, dickory, dock, the mouse ran up the …','clock','🕰️',['🌳','🪜']],['Jack and Jill went up the hill to fetch a pail of …','water','💧',['🍎','🥛']],['Incy Wincy Spider climbed up the water spout. Down came the …','rain','🌧️',['❄️','☀️']],
 ['Hey diddle diddle, the cat and the …','fiddle','🎻',['🥁','🎺']],['Mary had a little …','lamb','🐑',['🐶','🐱']],['Little Bo-Peep has lost her …','sheep','🐑',['🐄','🐖']],['Row, row, row your …','boat','⛵',['🚗','🚂']],['Old MacDonald had a …','farm','🚜',['🏰','🚀']],['Hot cross …','buns','🍞',['🍕','🍦']],['Little Miss Muffet sat on a …','tuffet','🪑',['🧱','🛁']],['Polly, put the kettle on, we\'ll all have …','tea','🫖',['🍕','🍦']],['Sing a song of sixpence, a pocket full of …','rye','🌾',['🍬','🔑']],['The grand old Duke of York, he had ten thousand …','men','💂',['🐑','🐦']]];
const MEL={star:[0,0,7,7,9,9,7],lamb:[4,2,0,2,4,4,4],buns:[4,2,0,4,2,0],boat:[0,0,0,2,4],farm:[7,7,7,2,4,4,2],wool:[0,0,7,7,9,9,7]};
const SONGS=[['star','Twinkle, Twinkle','⭐'],['lamb','Mary Had a Little Lamb','🐑'],['buns','Hot Cross Buns','🍞'],['boat','Row, Row, Row Your Boat','⛵'],['farm','Old MacDonald','🚜']];
const VOX=['flute','violin','clarinet','xylophone','orchestral_harp','trumpet'];
const SGG={};
SGG.rhyme=()=>{const[l,w,e,o]=pick(RHY);const opts=shuffle([e,...o]);return{key:'rh'+w,say:`Finish the rhyme! ${l}`,html:`<p class="lk-q" style="font-size:30px">${l}</p>`,opts,ans:opts.indexOf(e),why:`${l.replace('…',w)}!`,yes:`Yes! ${l.replace('…',w)}`}};
const playM=(k,n)=>{try{return LK.LANDS.orc.playNotes(k,n,.45)}catch(e){return null}};
SGG.tune=()=>{const s=pick(SONGS),k=pick(VOX);const o=shuffle([s,...shuffle(SONGS.filter(x=>x!==s)).slice(0,2)]);return{key:'tn'+s[0]+k,say:'Listen to the tune. Which song is it?',html:'<button class="lk-pill" id="sgHear">🔊 Play it again</button>',
 mount:(box,answer)=>{const play=()=>playM(k,MEL[s[0]]);K.ask(box,{opts:o.map(x=>`<span style="font-size:52px">${x[2]}</span><small>${x[1]}</small>`),ans:o.indexOf(s),why:`It was ${s[1]}.`},answer);setTimeout(play,900);K.$('#sgHear').onclick=play},why:`It was ${s[1]}.`}};
/* shape of a tune: hear three notes, pick the dot picture that goes the same way */
const SHAPES=[[0,4,7],[7,4,0],[0,7,0],[7,0,7],[0,0,7],[7,7,0],[4,4,4],[0,4,0]];
const dots=n=>`<svg viewBox="0 0 120 80" width="150" height="100">${n.map((s,i)=>`<circle cx="${20+i*40}" cy="${68-s*7}" r="11" fill="#ffe48a"/>`).join('')}</svg>`;
SGG.shape=()=>{const n=pick(SHAPES),k=pick(VOX);const o=shuffle([n,...shuffle(SHAPES.filter(x=>x.join()!==n.join())).slice(0,2)]);return{key:'sh'+n.join()+k,say:'Listen to three notes. Which picture shows the tune? High notes are at the top.',html:'<button class="lk-pill" id="sgHear">🔊 Play it again</button>',
 mount:(box,answer)=>{const play=()=>playM(k,n);K.ask(box,{opts:o.map(dots),ans:o.indexOf(n),why:'Follow the notes: up means higher, down means lower.'},answer);setTimeout(play,900);K.$('#sgHear').onclick=play},why:'Follow the notes: up means higher, down means lower.'}};
const SINGQ=[['A mouse squeaks. Would you sing it high or low?','high',['low']],['A giant stomps. Would you sing it high or low?','low',['high']],['A tiny bird tweets. High or low?','high',['low']],['A big bear growls. High or low?','low',['high']],['When you sing a lullaby, do you sing loud or quiet?','quiet',['loud']],['When you sing Happy Birthday at a party, do you sing happy or sad?','happy',['sad']],
 ['To sing well, how should you stand?','tall, with your shoulders relaxed',['curled up in a ball']],['What should you do before you start a song?','take a deep breath',['hold your breath until the end']],['An echo song: what do you do?','sing back what you hear',['stay silent']],['A cuckoo calls "cuck-oo". Does the second note go up or down?','down',['up']],['When a song gets faster and faster, what is that called?','speeding up',['getting quieter']],['A fire engine siren goes up and down. Can your voice slide up and down too?','yes',['no']]];
SGG.sing=()=>{const[q,a,b]=pick(SINGQ);const o=shuffle([a,...b]);return{key:'sg'+q,say:q,html:'',opts:o.map(x=>`<small style="font-size:24px">${x}</small>`),hear:o,ans:o.indexOf(a),why:`${a[0].toUpperCase()+a.slice(1)}.`}};
SG.G=SGG;SG.SKN=id=>SGN[id].replace(/^\S+ /,'');
const sgCfg=app=>({G:SGG,chip:id=>SGN[id],back:()=>SG.open(app),endTitle:'Encore!',endIcon:'🎤'});
/* sing-along: words light up in time with the tune (practice only, not marked) */
const LYR={star:['Twin','kle','twin','kle','lit','tle','star'],lamb:['Ma','ry','had','a','lit','tle','lamb'],buns:['Hot','cross','buns','hot','cross','buns'],boat:['Row','row','row','your','boat'],farm:['Old','Mac','Don','ald','had','a','farm']};
function singAlong(app){const s=pick(SONGS);app.innerHTML=`<div class="lk"><h2>🎤 Sing along!</h2><p class="lede">${s[2]} ${s[1]}. Sing the words as they light up.</p><p class="sg-ly">${LYR[s[0]].map((w,i)=>`<span id="sgw${i}">${w}</span>`).join(' ')}</p><div class="lk-row"><button class="lk-big" id="sgPlay">▶️ Play</button><button class="lk-pill" id="sgBk">↩ Back</button></div></div>`;
 K.$('#sgBk').onclick=()=>SG.open(app);K.$('#sgPlay').onclick=()=>{playM('flute',MEL[s[0]]);LYR[s[0]].forEach((_,i)=>setTimeout(()=>{K.$$('.sg-ly span',app).forEach(x=>x.classList.remove('on'));const w=K.$('#sgw'+i,app);w&&w.classList.add('on')},150+i*450))};H.say(`Let's sing ${s[1]}!`)}
SG.open=app=>{app.innerHTML=`<div class="lk"><h2>🎤 Sing-along Stage</h2><p class="lede">Rhymes, songs and singing.</p><div class="lk-row" style="margin-bottom:12px"><button class="lk-big" id="sgGo">🎶 Let's go!</button><button class="lk-pill" id="sgSA">🎤 Sing along</button><button class="lk-pill" id="sgBk">↩ Orchestra Castle</button></div>${K.stepCards(SG,id=>SGN[id])}</div>`;
 K.$('#sgGo').onclick=()=>K.round(app,SG,K.curStep(SG),sgCfg(app));K.$('#sgSA').onclick=()=>singAlong(app);K.$('#sgBk').onclick=()=>LK.LANDS.orc.open(app);
 K.$$('.lk-step',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(!K.stepOpen(SG,i)){H.say('Finish the one before first!');return}K.round(app,SG,i,sgCfg(app))});H.say('Welcome to the Sing-along Stage!')};
SG.demo=(app,id)=>K.round(app,SG,0,sgCfg(app),[{id,check:false}]);
K.register(SG);K.feed(SG);
/* doors: a button in Draw With Me and in Orchestra Castle */
const door=(land,id,label,to)=>{const L0=K.LANDS[land];const o=L0.open;L0.open=app=>{o(app);const h=app.querySelector('h2');if(!h)return;h.insertAdjacentHTML('afterend',`<div class="lk-row" style="margin:4px 0 8px"><button class="lk-pill on" id="${id}">${label}</button></div>`);K.$('#'+id).onclick=()=>{K.LANDS[to].open(app)}}};
door('draw','toStudio','🖌️ Art Studio: mixing, painting, sculpture, texture','studio');door('orc','toSongs','🎤 Sing-along Stage: rhymes and songs','songs');
const css=`.as-pot{display:inline-block;width:70px;height:70px;border-radius:50%;background:var(--c);border:4px solid #fff7e0}.as-pot.big{width:110px;height:110px}.as-pot.q{background:#3d4299;display:inline-grid;place-items:center}.as-pot.q:after{content:'?';font:800 40px 'Baloo 2';color:#ffe48a}
.as-eq{display:flex;align-items:center;gap:14px;justify-content:center;font:800 40px 'Baloo 2'}.as-eq small{display:block}.as-pots{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}.as-bowl{display:flex;flex-direction:column;align-items:center;min-height:120px;margin-top:10px}
.as-make{font-size:18px;margin-top:14px}.sg-ly{font:800 44px 'Baloo 2';color:#c8c6ff}.sg-ly span.on{color:#ffe48a;text-shadow:0 0 18px rgba(255,220,120,.8)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();
