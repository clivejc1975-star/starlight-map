/* audit 7 Dec 2026: fixes for the units in packet maths-measure-shape-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Rainbow Fair shapes (f-sh), Year 1 to Year 6. Every unit: a lesson that teaches the method on a worked example that is not her TAP,
   a walk-through about THIS question whose first-miss part never states the answer, a short cue, and why-questions about this unit's own idea. */
(function(){const T=TEACH;
const V=T.v,A=T.A,N=T.nums,str=T.strip,esc=T.esc;
/* speech: symbols said as words, so a UK voice reads the maths naturally */
const SP=s=>str(s).replace(/\b1°/g,'1 degree').replace(/(\d)°/g,'$1 degrees').replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − /g,' minus ').replace(/ = /g,' equals ').replace(/ → /g,' to ');
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const art=w=>/^[aeiou]/i.test(w)?'an':'a';
const upto=n=>Array.from({length:n},(_,i)=>i+1).join(', ');
const pl=(n,one,many)=>`${n} ${n===1?one:(many||one+'s')}`;
const ln=it=>str(it.line),bg=it=>str(it.big);
/* pictures (as in teach-shme.js) */
const dark=h=>`<div style="background:#1d2266;border-radius:16px;padding:8px;max-width:100%">${h}</div>`;
const sc=it=>it&&it.scene?dark(`<div class="fscene">${it.scene}</div>`):'';
const allCh=it=>dark(`<div class="tv-row">${(it.ch||[]).map(c=>`<div style="max-width:220px">${c.h}</div>`).join('')}</div>`);
const svg=(w,h,inner,px=110)=>`<svg viewBox="0 0 ${w} ${h}" width="${px}" style="max-width:100%">${inner}</svg>`;
const poly=(k,c)=>svg(160,160,k===0?`<circle cx="80" cy="80" r="62" fill="${c}" stroke="#fff" stroke-width="4"/>`:`<polygon points="${Array.from({length:k},(_,i)=>{const a=i/k*2*Math.PI-Math.PI/2;return `${(80+66*Math.cos(a)).toFixed(1)},${(80+66*Math.sin(a)+(k===3?10:0)).toFixed(1)}`}).join(' ')}" fill="${c}" stroke="#fff" stroke-width="4"/>`);
const rectS=(w,h,c)=>svg(160,160,`<rect x="${80-w/2}" y="${80-h/2}" width="${w}" height="${h}" fill="${c}" stroke="#fff" stroke-width="4"/>`);
const angS=a=>{const r=a*Math.PI/180;return svg(200,130,`<line x1="30" y1="110" x2="180" y2="110" stroke="#ffe48a" stroke-width="6" stroke-linecap="round"/><line x1="30" y1="110" x2="${(30+110*Math.cos(r)).toFixed(1)}" y2="${(110-110*Math.sin(r)).toFixed(1)}" stroke="#ffe48a" stroke-width="6" stroke-linecap="round"/>${a===90?'<rect x="30" y="86" width="24" height="24" fill="none" stroke="#ff8fc0" stroke-width="3"/>':`<path d="M60 110 A30 30 0 0 0 ${(30+30*Math.cos(r)).toFixed(1)} ${(110-30*Math.sin(r)).toFixed(1)}" fill="none" stroke="#ff8fc0" stroke-width="3"/>`}`,150)};
const lab=(h,t)=>`<div style="text-align:center">${h}<div style="font-size:20px;color:#fff">${t}</div></div>`;
const row=a=>`<div class="tv-row">${a.join('')}</div>`;
const grid=(cols,rows,cells,u=22)=>{let t='';for(let i=0;i<=cols;i++)t+=`<line x1="${10+i*u}" y1="10" x2="${10+i*u}" y2="${10+rows*u}" stroke="rgba(255,255,255,.3)"/>`;for(let j=0;j<=rows;j++)t+=`<line x1="10" y1="${10+j*u}" x2="${10+cols*u}" y2="${10+j*u}" stroke="rgba(255,255,255,.3)"/>`;
 cells.forEach(([x,y])=>t+=`<rect x="${10+x*u}" y="${10+y*u}" width="${u}" height="${u}" fill="#8f7bff" stroke="#fff" stroke-width="1.5"/>`);return dark(svg(20+cols*u,20+rows*u,t,Math.min(320,Math.round((20+cols*u)*1.4))))};
const coordPic=(x,y)=>{const u=26,ox=34,oy=220;let t='';for(let i=0;i<=7;i++)t+=`<line x1="${ox+i*u}" y1="${oy}" x2="${ox+i*u}" y2="${oy-7*u}" stroke="rgba(255,255,255,.3)"/><line x1="${ox}" y1="${oy-i*u}" x2="${ox+7*u}" y2="${oy-i*u}" stroke="rgba(255,255,255,.3)"/><text x="${ox+i*u}" y="${oy+18}" fill="#fff" font-size="13" text-anchor="middle">${i}</text><text x="${ox-12}" y="${oy-i*u+5}" fill="#fff" font-size="13" text-anchor="middle">${i}</text>`;
 t+=`<path d="M${ox} ${oy} H${ox+x*u} V${oy-y*u}" fill="none" stroke="#ffe48a" stroke-width="3" stroke-dasharray="6 4"/><circle cx="${ox+x*u}" cy="${oy-y*u}" r="7" fill="#ff5fa2"/>`;return dark(svg(240,240,t,260))};
/* the lesson's own example: a fresh question from the same generator that is not her current question and not the worked example */
const same=(a,c)=>!!a&&!!c&&str(JSON.stringify([a.big,a.line,a.scene,a.ans]))===str(JSON.stringify([c.big,c.line,c.scene,c.ans]));
const fresh=(key,ex,bad)=>{const cur=T.ladItem&&T.ladItem();const g=T.genFor(key);let e=ex;for(let i=0;i<60&&(!e||e.__why||(bad&&bad(e))||same(e,cur));i++){try{e=g()}catch(x){return null}}return e&&!e.__why&&!(bad&&bad(e))?e:null};
/* her own turn: the example's question with its real choices (pictures stay pictures) */
const tapOn=(ex,ask)=>{const ch=ex.ch||[];const opts=ch.map(c=>/<svg|<img/.test(String(c.h))?String(c.h):esc(str(c.s||c.h)));const ans=ch.findIndex(c=>String(c.v)===String(ex.ans));
 return{text:ask,say:SP(ex.line?'Your turn! '+str(ex.line):ask),html:`${sc(ex)}<div class="tv-big">${esc(str(ex.big||''))}</div>`,tap:{opts,ans,no:'Not that one. Use the steps you have just seen.'}}};
/* lesson = intro beats, then the walk's first steps on a fresh example, then her TAP */
const L=(key,intro,walk,o={})=>exIn=>{const out=intro.map(x=>typeof x==='string'?b(x):x);const ex=fresh(key,exIn,o.avoid);if(!ex)return out;
 let w=[];try{w=walk(ex).filter(x=>!x.reveal)}catch(e){}out.push(...w);out.push(tapOn(ex,o.ask||'Your turn! Which is the answer?'));return out};
const K=n=>'L:f-sh:'+n;
const fix=(n,spec)=>T.fix(K(n),spec);

/* ======================= Year 1: Turns ======================= */
const TURN={'quarter turn':'The arrow now points right. The pink path goes a quarter of the way round.','half turn':'The arrow now points down. The pink path goes halfway round.','three-quarter turn':'The arrow now points left. The pink path goes three quarters of the way round: past right, past down, to left. Careful: pointing left is not a quarter turn when you turn clockwise.','whole turn':'The arrow points up again, but the pink path goes all the way round, so it did turn: four quarters.'};
const turnPic=d=>{const P=a=>[70+62*Math.sin(a*Math.PI/180),70-62*Math.cos(a*Math.PI/180)].map(z=>+z.toFixed(1));const [x1,y1]=P(Math.min(d,180)),[x2,y2]=P(d),t=d*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
 const ar=(r,p)=>svg(140,140,`${p?`<path d="M70 8 A62 62 0 0 1 ${x1} ${y1}${d>180?` A62 62 0 0 1 ${x2} ${y2}`:''}" fill="none" stroke="#ff5fa2" stroke-width="4" stroke-dasharray="8 6"/><polygon points="${(x2+9*c).toFixed(1)},${(y2+9*s).toFixed(1)} ${(x2-7*s-2*c).toFixed(1)},${(y2+7*c-2*s).toFixed(1)} ${(x2+7*s-2*c).toFixed(1)},${(y2-7*c-2*s).toFixed(1)}" fill="#ff5fa2"/>`:''}<g transform="translate(10 10) rotate(${r} 60 60)"><polygon points="60,10 85,50 70,50 70,105 50,105 50,50 35,50" fill="#ffd23d" stroke="#fff" stroke-width="3"/></g>`,120);
 return dark(row([ar(0),'<b style="font-size:30px;color:#fff">→</b>',ar(d,1)]))};
const turnWalk=it=>[b('The first arrow points up. Now look at the second arrow, and follow the pink path from the top.',sc(it)),
 b('Move your finger clockwise along the path: from up, to right, to down, to left, and back to up. Count how many quarters of the way round the path goes before it stops.'),
 rv(`${TURN[A(it)]||''} It is a ${A(it)}.`)];
fix('Turns',{lesson:L(K('Turns'),[
  b('A turn tells us how far something goes round. Clockwise means turning the same way as the hands of a clock.',V.clock(12,15)),
  b('Start with the arrow pointing up and turn it clockwise. Pointing right: a quarter turn. Pointing down: a half turn. Pointing left: a three-quarter turn. All the way round to up again: a whole turn.',V.chips(['⬆️ start','➡️ quarter turn','⬇️ half turn','⬅️ three-quarter turn','⬆️ whole turn'])),
  b('Here the pink path goes from up, past right, and stops pointing down. That is two quarters: a half turn.',turnPic(180))],turnWalk,{avoid:e=>A(e)==='half turn',ask:'Your turn! Which turn is it?'}),
 walk:turnWalk,
 cue:'Follow the pink path clockwise from up: right, down, left, up. Where does it stop?',
 why:T.mcs([['Why is a half turn the same as two quarter turns?','Each quarter turn goes a quarter of the way round, and two quarters make a half',['Because a half turn is shorter','Because the arrow points up'],'Two quarter turns take the arrow from up to right, then from right to down. That is halfway round: a half turn.'],
  ['An arrow points up. It makes a whole turn. Where does it point now?','Up again',['Down','Right'],'A whole turn goes all the way round, so the arrow ends where it started: pointing up.'],
  ['An arrow points up. It makes a quarter turn clockwise. Where does it point now?','Right',['Down','Left'],'Clockwise from up, the first quarter of the way round takes the arrow to the right.']])});

/* ======================= Year 2: Count the sides / corners ======================= */
const name2=it=>(ln(it).match(/this (\w+)/)||[])[1]||'shape';
const sidesWalk=it=>{const n=+A(it),s=name2(it);return[b(`Put your finger on one side of the ${s} and remember where you started.`,sc(it)),
 b('Go round the shape, counting each straight side once. Stop when you get back to the side you started on: do not count it again.'),
 rv(`${upto(n)}. The ${s} has ${n} sides.`)]};
fix('Count the sides',{lesson:L(K('Count the sides'),[
  b('A side is a straight edge of a flat shape. To count the sides, put your finger on one side, then go round, counting each side once, until you are back where you started.'),
  b('Here is a pentagon. Start at one side and go round: 1, 2, 3, 4, 5. A pentagon has 5 sides.',poly(5,'#4aa8ff'))],sidesWalk,{avoid:e=>name2(e)==='pentagon',ask:'Your turn! How many sides?'}),
 walk:sidesWalk,
 cue:'Put your finger on one side and go round, counting each side once.',
 why:T.mcs([['Does a big triangle have more sides than a small triangle?','No: every triangle has 3 sides, whatever its size',['Yes: bigger shapes have more sides','Yes: a big triangle has 4 sides'],'Size does not change the number of sides. Every triangle has 3 straight sides.'],
  ['Why do we remember the side where we started?','So we know when to stop, and do not count a side twice',['So the shape stays still','To make the shape bigger'],'If you forget where you started, you might go round again and count some sides twice.'],
  ['What is a side of a flat shape?','A straight edge',['A corner, where two edges meet','The middle of the shape'],'A side is a straight edge. A corner is where two sides meet.']])});
const cornersWalk=it=>{const n=+A(it),s=name2(it);return[b(`Find a corner of the ${s}, where two sides meet. Start there and remember it.`,sc(it)),
 b('Go round, touching each corner once, until you are back at the corner you started on.'),
 rv(`${upto(n)}. The ${s} has ${n} corners, called vertices.`)]};
fix('Count the corners',{lesson:L(K('Count the corners'),[
  b('A corner is a point where two sides meet. One corner is called a vertex. More than one are called vertices.'),
  b('To count them, put your finger on one corner and go round, touching each corner once, until you are back at the start.'),
  b('Here is a triangle: 1, 2, 3. A triangle has 3 vertices.',poly(3,'#ff9f43'))],cornersWalk,{avoid:e=>name2(e)==='triangle',ask:'Your turn! How many corners?'}),
 walk:cornersWalk,
 cue:'Start at one corner and go round, touching each corner once.',
 why:T.mcs([['A flat shape has 6 sides. How many corners does it have?','6',['3','12'],'Going round a flat shape you meet a side, then a corner, then a side, then a corner. They take turns, so a flat shape has as many corners as sides.'],
  ['Why do we touch each corner once as we count?','So we do not miss a corner or count one twice',['To make the corners pointy','Because corners move'],'Touching each corner once, and stopping where you started, keeps the count right.'],
  ['What is another name for corners?','Vertices',['Faces','Sides'],'One corner is a vertex. More than one are vertices.']])});

/* ======================= Year 2: solid shapes ======================= */
const solN=it=>(ln(it).match(/does an? (.+?) have/)||[])[1]||'';
const FACEW={cube:['Count the faces in pairs: the top and the bottom, the front and the back, the left side and the right side.','Each pair is 2 faces. How many pairs are there?','2 + 2 + 2 = 6 faces. If you got 3, you only counted the faces you can see: the back, the bottom and one side are hidden.'],
 cuboid:['Count the faces in pairs: the top and the bottom, the front and the back, the left side and the right side.','Each pair is 2 faces. How many pairs are there?','2 + 2 + 2 = 6 faces. If you got 3, you only counted the faces you can see: the back, the bottom and one side are hidden.'],
 'square-based pyramid':['Look underneath first: the bottom is a square face.','Now count the triangle faces going up to the point. Do not forget the one at the back.','1 square + 4 triangles: 1 + 4 = 5 faces.'],
 'triangular prism':['Count the triangle faces: there is one at each end. Remember the end you cannot see.','Now count the rectangle faces going round the middle, including the one underneath.','2 triangles + 3 rectangles: 2 + 3 = 5 faces.']};
const facesWalk=it=>{const f=FACEW[solN(it)]||['Count the faces you can see.','Now picture the hidden faces at the back and underneath, and count them too.',`It has ${A(it)} faces.`];return[b(f[0],sc(it)),b(f[1]),rv(`${f[2]} So the answer is ${A(it)}.`)]};
fix('Faces of solid shapes',{lesson:L(K('Faces of solid shapes'),[
  b('A face is a flat surface of a solid shape. Some faces are hidden at the back and underneath, so count those too.'),
  b('Method: count the faces you can see, then picture the shape from the back and from underneath. Faces opposite each other often come in pairs.'),
  b('A dice is a cube. Top and bottom: 2. Front and back: 2 more. Left and right sides: 2 more. 2 + 2 + 2 = 6 faces.',V.chips(['top + bottom = 2','front + back = 2','left + right = 2','6 faces']))],facesWalk,{avoid:e=>/cube|cuboid/.test(solN(e)),ask:'Your turn! How many faces?'}),
 walk:facesWalk,
 cue:'Count the faces you can see, then picture the hidden ones at the back and underneath.',
 why:T.mcs([['Why do we picture the back of a solid shape when we count its faces?','Some faces are hidden, and we must count them too',['The faces at the back do not count','To make it look bigger'],'From the front you cannot see every face. You can only see 3 faces of a dice at once, but it has 6.'],
  ['Which solid shape has no flat faces?','A sphere',['A cube','A cuboid'],'A sphere, like a ball, is curved all over, so it has no flat faces.'],
  ['A cube and a cuboid both have 6 faces. What is different about them?','All the faces of a cube are squares; a cuboid has long rectangle faces',['A cuboid has more faces','A cube has curved faces'],'Both have 6 flat faces. On a cube they are all squares the same size. A cuboid has some long rectangle faces.']])});

const EDG={cube:['Count the edges in groups. Round the top square: 4 edges.','Round the bottom square: 4 more. Going up the sides: 4 more.','4 + 4 + 4 = 12 edges.'],cuboid:['Count the edges in groups. Round the top: 4 edges.','Round the bottom: 4 more. Going up the sides: 4 more.','4 + 4 + 4 = 12 edges.'],
 'square-based pyramid':['Count the edges in groups. Round the square bottom: 4 edges.','Going up to the point: 4 more.','4 + 4 = 8 edges.'],'triangular prism':['Count the edges in groups. Round each triangle end: 3 + 3.','The long edges joining the two ends: 3 more.','3 + 3 + 3 = 9 edges.']};
const VTX={cube:['Count the corners in groups. On the top: 4 corners.','On the bottom: 4 more.','4 + 4 = 8 vertices.'],cuboid:['Count the corners in groups. On the top: 4 corners.','On the bottom: 4 more.','4 + 4 = 8 vertices.'],
 'square-based pyramid':['Count the corners in groups. Round the square bottom: 4 corners.','At the very top: 1 more.','4 + 1 = 5 vertices.'],'triangular prism':['Count the corners in groups. On one triangle end: 3 corners.','On the other end: 3 more.','3 + 3 = 6 vertices.']};
const EVN={cube:['4 + 4 + 4 = 12 edges','4 + 4 = 8 vertices'],'square-based pyramid':['4 + 4 = 8 edges','4 + 1 = 5 vertices'],'triangular prism':['3 + 3 + 3 = 9 edges','3 + 3 = 6 vertices']};
const EVHOW={cube:['4 round the top, 4 round the bottom and 4 going up','4 on the top and 4 on the bottom'],'square-based pyramid':['4 round the square bottom and 4 going up to the point','4 round the square bottom and 1 at the top'],'triangular prism':['3 round each triangle end and 3 joining the ends','3 on each triangle end']};
const evWalk=it=>{const l=ln(it);const m=l.match(/Which shape has (\d+) (edges|vertices)/);
 if(m){const ed=m[2]==='edges',k=ed?0:1,want=+m[1],a=A(it);const other=Object.keys(EVN).find(x=>x!==a&&(it.ch||[]).some(c=>c.v===x))||Object.keys(EVN).find(x=>x!==a);
  return[b(`We want the shape with ${want} ${m[2]}. Count the ${m[2]} of each shape, one shape at a time.`,allCh(it)),
   b(`For example, the ${other}: ${EVHOW[other][k]}. ${EVN[other][k]}. That is not ${want}, so it is not the ${other}. Now count the other shapes the same way.`),
   rv(`${Object.keys(EVN).map(x=>`${cap(x)}: ${EVN[x][k]}`).join('. ')}. So the ${a} has ${want} ${m[2]}.`)]}
 const f=(/edges/.test(bg(it))?EDG:VTX)[solN(it)]||['Count them in groups.','Do not forget the hidden ones at the back.',`There are ${A(it)}.`];return[b(f[0],sc(it)),b(f[1]+' Now add the groups.'),rv(`${f[2]} So the answer is ${A(it)}.`)]};
fix('Edges and vertices',{lesson:L(K('Edges and vertices'),[
  b('An edge is a straight line where two faces of a solid shape meet. A vertex is a corner, where edges meet. More than one vertex are called vertices.'),
  b('Count them in groups, so you do not miss the hidden ones at the back.'),
  b('A square-based pyramid. Edges: 4 round the square bottom, and 4 going up to the point. 4 + 4 = 8 edges.',V.chips(['4 round the bottom','4 up to the point','8 edges'])),
  b('Its vertices: 4 corners round the square bottom, and 1 at the top. 4 + 1 = 5 vertices.',V.chips(['4 round the bottom','1 at the top','5 vertices']))],evWalk,
  {avoid:e=>/pyramid/.test(solN(e))||A(e)==='square-based pyramid',ask:'Your turn! Which is the answer?'}),
 walk:evWalk,
 cue:it=>{const m=ln(it).match(/Which shape has (\d+) (edges|vertices)/);if(m)return `Count the ${m[2]} of each shape in groups, then find the one with ${m[1]}.`;return /edges/.test(bg(it))?'Count the edges in groups: round the top, round the bottom, then the ones joining them.':'Count the corners in groups: on the top, on the bottom, or at the point.'},
 why:T.mcs([['What is an edge of a solid shape?','A line where two faces meet',['A flat surface','A point at the top'],'Faces are the flat surfaces. Where two faces meet you get an edge, and where edges meet you get a vertex.'],
  ['A pentagonal prism has a pentagon at each end. How many vertices does it have?','10',['5','7'],'Count in groups: 5 corners on one pentagon end and 5 on the other. 5 + 5 = 10 vertices.'],
  ['Why do we count edges in groups, like round the top, round the bottom, then the ones going up?','So we count every edge once, even the hidden ones',['Because edges are curved','To make the number bigger'],'Some edges are at the back, where we cannot see them. Counting in groups makes sure none are missed or counted twice.']])});

const FACEOF={cylinder:'2 flat circle faces and a curved surface',cone:'1 flat circle face and a curved surface',cube:'6 square faces','square-based pyramid':'1 square face and 4 triangle faces',cuboid:'6 faces, and some are long rectangles','triangular prism':'2 triangle faces and 3 rectangle faces'};
const ffWalk=it=>{const l=ln(it);const m=l.match(/Which solid shape has a (\w+) face/);
 if(m)return[b(`We want a solid shape with a ${m[1]} face. Look at the flat faces of each shape, one shape at a time.`,allCh(it)),
  b(`For each shape ask: is any of its flat faces a ${m[1]}? Curved surfaces do not count: only flat faces.`),
  rv(`${(it.ch||[]).map(c=>`The ${c.v} has ${FACEOF[c.v]}.`).join(' ')} So the answer is the ${A(it)}.`)];
 const p=l.match(/Dip (one face|one long face|one end|the flat bottom) of an? (.+?) in paint/)||[];
 return[b(`Picture ${p[1]||'one face'} of the ${p[2]||'shape'} pressing on the paper.`,sc(it)),b('The print has exactly the same shape as that flat face. Is it round, or does it have 3 sides, or 4 sides? If it has 4 sides, are they all the same length?'),rv(`${it.help} So it prints a ${A(it)}.`)]};
fix('Flat faces on solid shapes',{lesson:L(K('Flat faces on solid shapes'),[
  b('The flat faces of solid shapes are flat shapes you know: circles, squares, rectangles and triangles.'),
  b('If you dip a flat face in paint and press it on paper, the print has the same shape as that face. The flat end of a tin, which is a cylinder, prints a circle.',V.chips(['🥫 cylinder end: circle'])),
  b('A square is a special rectangle with all 4 sides the same length. A long face, with two long sides and two short sides, is called a rectangle.',`<div class="tv-row">${rectS(104,104,'#ffd23d')}${rectS(132,72,'#5fd36b')}</div>`)],ffWalk,
  {avoid:e=>A(e)==='cylinder'||/of a cylinder/.test(ln(e)),ask:'Your turn! Which is the answer?'}),
 walk:ffWalk,
 cue:it=>{const m=ln(it).match(/Which solid shape has a (\w+) face/);return m?`Look at the flat faces of each shape. Which one has a ${m[1]} face?`:'The print has the same shape as the flat face you dip. Count its sides.'},
 why:T.mcs([['Why does the end of a tin print a circle?','The flat end of a cylinder is a circle, and a print has the shape of the face',['Tins are round all over','Paint makes every print round'],'A print copies the face that touches the paper. The end of a tin is a flat circle, so it prints a circle.'],
  ['Which solid shape can print a triangle?','A triangular prism',['A cube','A cylinder'],'The two ends of a triangular prism are triangles. A cube prints squares, and a cylinder prints circles.'],
  ['Can you make a flat print with a sphere?','No: a sphere has no flat faces',['Yes: a square','Yes: a triangle'],'A sphere is curved all over. It has no flat face to press on the paper, so it only makes a small dot.']])});

const SOLW={cube:'It has 6 flat faces, and they are all squares the same size. So it is a cube.',cuboid:'It has 6 flat faces, and some of them are long rectangles, not squares. So it is a cuboid, not a cube.',sphere:'It is curved all over, with no flat faces. So it is a sphere.',
 cylinder:'It has two flat circle ends and a curved side. So it is a cylinder.',cone:'It has a circle at one end and a curved side that comes to a point at the other end. So it is a cone.',
 'triangular prism':'It has two triangle ends with rectangles between them. So it is a triangular prism.','square-based pyramid':'It has a square at the bottom and four triangles that meet at a point at the top. So it is a square-based pyramid.'};
const objT=it=>(ln(it).match(/shape is (.+)\?$/)||[])[1]||'it';
const objWalk=it=>[b(`Picture ${objT(it)} and think about its whole shape, all the way round.`,sc(it)),
 b('Are its faces flat or curved? Does it come to a point? Are its flat faces circles, triangles, squares, or long rectangles?'),rv(SOLW[A(it)]||`So it is ${art(A(it))} ${A(it)}.`)];
fix('Shapes in everyday things',{lesson:L(K('Shapes in everyday things'),[
  b('Solid shapes are also called 3D shapes. Lots of everyday things are solid shapes. To name one, look at its faces: flat or curved? Does it come to a point? Are the flat faces circles, triangles, squares or long rectangles?'),
  b('A football is curved all over, with no flat faces: a sphere. A tin of beans has two flat circle ends and a curved side: a cylinder.',V.chips(['⚽ sphere','🥫 cylinder'])),
  b('A dice has 6 square faces, all the same: a cube. A box with long rectangle faces is a cuboid. A cone has a circle at one end and a curved side that comes to a point.',V.chips(['🎲 cube','📦 cuboid','🥳 cone']))],objWalk,
  {avoid:e=>/^(A football|A tin of beans|A dice|A party hat|A cereal box)$/.test(bg(e)),ask:'Your turn! What solid shape is it?'}),
 walk:objWalk,
 cue:'Look at its faces: flat or curved? Does it come to a point? Squares, or long rectangles?',
 why:T.mcs([['Why can a ball roll any way, but a box cannot?','A ball is curved all over; a box has flat faces',['A ball is lighter','A box is bigger'],'A sphere has no flat faces, so it rolls in any direction. A cuboid sits still on a flat face.'],
  ['A shoe box and a sugar cube both have 6 flat faces. Why is the sugar cube a cube?','All its faces are squares the same size',['It is smaller','It is sweet'],'A cube has 6 square faces, all the same. A shoe box has long rectangle faces, so it is a cuboid.'],
  ['A drinks can rolls on its side, and it can also stand up. Why?','It has a curved side and two flat circle ends',['It is heavy','It is full'],'A cylinder rolls on its curved side and stands on one of its flat circle ends.']])});

/* ======================= Year 2: symmetry, turning, patterns ======================= */
const HEART='<path d="M80 140 L25 80 A30 30 0 0 1 80 45 A30 30 0 0 1 135 80Z"/>';
const heartPic=dark(svg(160,160,`<g fill="#ff8fc0" stroke="#fff" stroke-width="3">${HEART}</g><g stroke="#ff5fa2" stroke-width="4" stroke-dasharray="8 6"><line x1="80" y1="5" x2="80" y2="155"/></g>`,150));
const symWalk=it=>{const y=A(it)==='yes';return[b('Imagine folding the shape along the dashed pink line.',sc(it)),
 b('Look at one half. When you fold, would it land exactly on the other half, with nothing sticking out and no gaps?'),
 rv(y?'Yes: the two halves match exactly, so the dashed line is a line of symmetry.':'No: when you fold it, part of one half sticks out past the other half, so the dashed line is not a line of symmetry. Two halves can be the same size and still not match when folded.')]};
fix('Line of symmetry',{lesson:L(K('Line of symmetry'),[
  b('A line of symmetry is a fold line. It is also called a mirror line. If you fold the shape along it, the two halves match exactly, with nothing sticking out.'),
  b('This heart folded along the dashed line: the left half lands exactly on the right half. So the dashed line is a line of symmetry. Folded across the middle instead, the top and bottom would not match.',heartPic)],symWalk,
  {avoid:e=>String(e.scene).includes('M80 140 L25 80'),ask:'Your turn! Is the dashed line a line of symmetry?'}),
 walk:symWalk,
 cue:'Imagine folding along the dashed line. Do the two halves land exactly on each other?',
 why:T.mcs([['How can you check a line of symmetry?','Fold along it: both halves must match exactly',['Measure the line','Count the corners'],'A line of symmetry is a fold line where the two halves match exactly.'],
  ['Why must nothing stick out when you fold along a line of symmetry?','Both halves must be exactly the same shape and size, on top of each other',['Because folding makes it smaller','Because the line must be straight'],'If any part sticks out, the halves are not the same, so the fold line is not a line of symmetry.'],
  ['What is another name for a line of symmetry?','A mirror line',['A number line','A straight edge'],'Stand a mirror on a line of symmetry and the reflection shows the other half exactly. That is why it is also called a mirror line.']])});

const cwWalk=it=>{const cw=A(it)==='clockwise';return[b('Put your finger on the tail of the arrow and follow it round to the arrow head.',sc(it)),
 b('Imagine a clock face behind it. Is your finger going the same way as the clock hands, 12, 3, 6, 9? Or the other way, 12, 9, 6, 3?'),
 rv(cw?'It goes the same way as the hands of a clock, so it is clockwise. Remember, along the bottom of a clock the hands go to the left, and that is still clockwise.':'It goes the opposite way to the hands of a clock, so it is anticlockwise.')]};
fix('Clockwise or anticlockwise',{lesson:L(K('Clockwise or anticlockwise'),[
  b('Clockwise means turning the same way as the hands of a clock: from 12 round to 3, down to 6, round to 9, and back up to 12.',V.clock(12,15)),
  b('Anticlockwise is the opposite way: from 12 round to 9, down to 6, round to 3, and back to 12.'),
  b('To check an arrow, follow it from its tail to its head with your finger. Imagine a clock behind it. Is your finger going 12, 3, 6, 9? Then it is clockwise. Going 12, 9, 6, 3? Then it is anticlockwise.')],cwWalk,{ask:'Your turn! Which way is the arrow turning?'}),
 walk:cwWalk,
 cue:'Follow the arrow from its tail to its head. Is that the way clock hands go: 12, 3, 6, 9?',
 why:T.mcs([['The hands of a clock go from 12 to 3. Which way is that?','Clockwise',['Anticlockwise','Neither'],'Clockwise means the same way as the hands of a clock, and they go from 12 to 3.'],
  ['Along the bottom of a clock, the hands go from 6 to 9. Which way is that?','Clockwise, even though they move to the left',['Anticlockwise, because they move to the left','Neither'],'Clock hands go 12, 3, 6, 9 all the way round. Moving from 6 to 9 is part of that, so it is still clockwise.'],
  ['What does anticlockwise mean?','Turning the opposite way to the hands of a clock',['Turning the same way as the hands of a clock','Not turning at all'],'Anti means against. Anticlockwise turns against the way the clock hands go: 12, 9, 6, 3.']])});

const PCOL={'#ff6b6b':'circle','#ff9f43':'triangle','#ffd23d':'square','#5fd36b':'hexagon'};
const patOf=it=>{const cs=[...String(it.scene).matchAll(/fill="(#[0-9a-f]{6})" stroke="#fff"/g)].map(m=>PCOL[m[1]]).filter(Boolean);let u=null;for(const k of [2,3])if(cs.length>=k*2&&cs.every((x,i)=>x===cs[i%k])){u=cs.slice(0,k);break}return{cs,u}};
const patWalk=it=>{const {u}=patOf(it);return[b('Point to each shape in turn and say its name out loud.',sc(it)),
 b(`Listen for the part that repeats: ${u?`it has ${u.length} shapes, then it starts again`:'find where the pattern starts again'}. The last shape before the question mark finishes that part. So which shape starts the part again?`),
 rv(u?`The part that repeats is ${u.join(', ')}. It has just ended with ${u[u.length-1]}, so it starts again with ${A(it)}.`:`So next comes ${A(it)}.`)]};
const patPic=dark(`<div class="tv-row">${[0,1,0,1,0,1].map(i=>i?rectS(104,104,'#ffd23d'):poly(0,'#ff6b6b')).join('')}<b style="font-size:40px;color:#fff">?</b></div>`);
fix('What comes next?',{lesson:L(K('What comes next?'),[
  b('A repeating pattern has a part that repeats again and again. Find that part, then keep saying it.'),
  b('Circle, square, circle, square, circle, square. The part that repeats is circle, square. It has just ended with square, so it starts again: next is circle.',patPic)],patWalk,
  {avoid:e=>{const u=patOf(e).u;return !!u&&u.join()==='circle,square'},ask:'Your turn! What comes next?'}),
 walk:patWalk,
 cue:'Find the part that repeats. When it ends, it starts again from its first shape.',
 why:T.mcs([['In a repeating pattern, what comes after the last shape of the part that repeats?','The first shape of that part, because it starts again',['Nothing: the pattern stops','The last shape again'],'A repeating pattern says the same part again and again, so after its last shape comes its first shape.'],
  ['Star, moon, moon, star, moon, moon. What comes next?','Star',['Moon','Sun'],'The part that repeats is star, moon, moon. It has just ended, so it starts again with star.'],
  ['How can you find the part that repeats?','Say the pattern out loud and listen for where it starts again',['Count all the shapes','Look only at the last shape'],'Saying it out loud helps you hear the part that comes again and again.']])});

/* ======================= Year 3 ======================= */
const raKind=it=>it&&it.ch&&it.ch.some(c=>c.v==='smaller')?'cmp':/^Right angles in a/.test(bg(it))?'turn':'find';
const raWalk=it=>{const k=raKind(it);
 if(k==='find'){const c=(it.ch||[]).find(c=>String(c.v)===String(it.ans));return[b('Look at each angle. Imagine the corner of a book fitting into it, with one edge along one arm.',allCh(it)),
  b('Is the angle too narrow for the book corner, too wide, or does it fit exactly?'),rv(`${c&&c.s?c.s[0].toUpperCase()+c.s.slice(1):'This one'} fits the square corner exactly: it is a right angle. The others are narrower or wider.`,dark(`<div style="max-width:300px;margin:auto">${c?c.h:''}</div>`))]}
 if(k==='cmp'){const a=it.ans;return[b('Imagine the corner of a book in the angle, with one edge along one arm.',sc(it)),
  b('Where is the other arm? Inside the book corner means smaller. Exactly along its edge means a right angle. Outside it means bigger.'),
  rv(a==='right'?'The other arm lies exactly along the edge of the book corner: it is a right angle.':a==='smaller'?'The other arm is inside the book corner, so the angle is smaller than a right angle.':'The other arm is outside the book corner, so the angle is bigger than a right angle.')]}
 const tn=(bg(it).match(/in a (.+)$/)||[])[1]||'turn',n=+A(it);return[b('A quarter turn is one right angle.'),b(`How many quarter turns make a ${tn}? Count them: each quarter turn is one right angle.`),rv(`A ${tn} is ${n} quarter turns, so it is ${n} right angles.`)]};
const raLesson=()=>{const out=[b('A right angle is a square corner, like the corner of a book or a page. We mark it with a little square.',dark(angS(90))),
  b('To check an angle, fit the corner of a book into it, with one edge along one arm. If it fits exactly, it is a right angle. Narrower is smaller than a right angle. Wider is bigger than a right angle.',dark(row([lab(angS(45),'smaller'),lab(angS(90),'right angle'),lab(angS(135),'bigger')]))),
  b('A quarter turn is one right angle. To find how many right angles are in a turn, count its quarter turns. A three-quarter turn is 3 quarter turns, so it is 3 right angles.')];
 const o=[30,60,135,150].sort(()=>Math.random()-.5).slice(0,2).concat(90).sort(()=>Math.random()-.5);
 out.push({text:'Your turn! Which one is a right angle?',say:'Your turn! Which one is a right angle? Imagine the corner of a book in each one.',html:'',tap:{opts:o.map(a=>dark(angS(a))),ans:o.indexOf(90),no:'Not that one. Imagine the corner of a book in it.'}});return out};
fix('Right angles',{lesson:raLesson,walk:raWalk,
 cue:it=>({find:'Imagine the corner of a book in each angle. Which one fits exactly?',cmp:'Fit a book corner into the angle. Is the other arm inside it, on its edge, or outside it?',turn:'A quarter turn is one right angle. Count the quarter turns.'})[raKind(it)],
 why:T.mcs([['Why can the corner of a book check a right angle?','A book corner is a square corner, exactly a right angle',['Books are big','Every corner is a right angle'],'Book corners are made square, so if an angle fits a book corner exactly, it is a right angle.'],
  ['An angle is wider than the corner of a book. What do we call it?','Bigger than a right angle',['Smaller than a right angle','A right angle'],'If the other arm is outside the book corner, the angle has opened more than a square corner: it is bigger than a right angle.'],
  ['Where can you find a right angle in a classroom?','The corner of a window',['The edge of a round clock','The middle of a ball'],'Window, door and book corners are square corners: right angles. Round things have no corners.']])});

const ppWalk=it=>{const p=A(it)==='parallel';return[b('Look at the two lines. Imagine making them much longer, in both directions. Would they ever meet?',sc(it)),
 b('If they never meet, they are parallel. If they meet or cross, check the corner with the corner of a book: is it a square corner?'),
 rv(p?'These stay the same distance apart and never meet, even when the picture is turned: they are parallel.':'These cross and make square corners, right angles, even when the picture is turned: they are perpendicular.')]};
fix('Parallel or perpendicular',{lesson:L(K('Parallel or perpendicular'),[
  b('Parallel lines go the same way and stay the same distance apart. They never meet, like train tracks.'),
  b('Perpendicular lines meet or cross at a right angle, a square corner, like the two lines of the letter L or of a plus sign.',V.chips(['= parallel','+ perpendicular','L perpendicular']),{say:'Perpendicular lines meet or cross at a right angle, a square corner, like the two lines of the letter L or of a plus sign. An equals sign has parallel lines.'}),
  b('To check: imagine making the lines longer. If they would never meet, they are parallel. If they meet with a square corner, they are perpendicular. Turning the picture round does not change the answer.')],ppWalk,{ask:'Your turn! Parallel or perpendicular?'}),
 walk:ppWalk,
 cue:'Would the lines ever meet if you made them longer? If they meet, is the corner square?',
 why:T.mcs([['Why are train tracks parallel?','They stay the same distance apart and never meet',['They cross each other','They make a square corner'],'If train tracks got closer or further apart, the train could not run on them. They stay the same distance apart, so they are parallel.'],
  ['Two lines make the letter L. Are they perpendicular?','Yes: they meet at a right angle',['No: they do not cross','No: they are parallel'],'Perpendicular lines only need to meet at a right angle. They do not have to cross.'],
  ['Two parallel lines are both turned round together. Are they still parallel?','Yes: they still stay the same distance apart',['No: turned lines cannot be parallel','Only if they go across'],'Turning both lines together does not change the gap between them, so they are still parallel.']])});

const perWalk=it=>{const [w,h]=N(it.help);const p=2*(w+h);return[b(`Count the squares along the top: ${w}, so the top is ${w} cm. Count the squares down one side: ${h}, so the side is ${h} cm.`,sc(it)),
 b(`Opposite sides of a rectangle are the same, so the four sides are ${w}, ${h}, ${w} and ${h}. Add them: ${w} + ${h} + ${w} + ${h}.`),
 rv(`${w} + ${h} + ${w} + ${h} = ${p}. The perimeter is ${p} centimetres. Not ${w+h}: that is only two of the sides.${w*h!==p&&w*h!==w+h?` And not ${w*h}: that counts the squares inside, which is the area.`:''}`)]};
const perMistake=()=>{let w,h;do{w=2+Math.floor(Math.random()*6);h=1+Math.floor(Math.random()*4)}while(w===h);const p=2*(w+h),bad=p+(Math.random()<.5?1:-1)*(Math.random()<.5?1:2);
 const L2=[`Top: ${pl(w,'square')}, so ${w} cm. Side: ${pl(h,'square')}, so ${h} cm.`,`The four sides are ${w}, ${h}, ${w} and ${h} cm.`,`${w} + ${h} + ${w} + ${h} = ${bad}, so the perimeter is ${bad} cm.`];
 return{say:`Spot the mistake! A rectangle is ${pl(w,'square')} long and ${pl(h,'square')} tall. Which step went wrong?`,html:`<div style="font-size:22px;margin-bottom:8px">Perimeter of a rectangle ${pl(w,'square')} long and ${pl(h,'square')} tall</div><ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${L2.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`,opts:['Step 1','Step 2','Step 3'],ans:2,why:`Step 3 should say: ${w} + ${h} + ${w} + ${h} = ${p}, so the perimeter is ${p} cm.`}};
fix('Perimeter',{lesson:L(K('Perimeter'),[
  b('Perimeter is the distance all the way round the outside of a shape. To find it, add the lengths of all the sides.'),
  b('On this squared paper, each small square has sides 1 centimetre long. Count the squares along each side to find its length. Do not count the squares inside: that is the area, not the perimeter.'),
  b('A rectangle 4 squares long and 2 squares tall: the sides are 4, 2, 4 and 2 centimetres. 4 + 2 + 4 + 2 = 12 centimetres.',grid(6,4,[[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[4,2]])),
  b('Opposite sides of a rectangle are the same length, so count two sides and use each one twice.')],perWalk,
  {avoid:e=>{const [w,h]=N(e.help);return w===4&&h===2},ask:'Your turn! What is the perimeter?'}),
 walk:perWalk,
 cue:'Count the squares along the top and down one side. Then add all four sides.',
 why:[...T.mcs([['Why can we count just two sides of a rectangle to find its perimeter?','Opposite sides of a rectangle are the same length',['All four sides are always the same','The other two sides do not count'],'The top matches the bottom and the two sides match, so you can use each length twice.'],
  ['Is the perimeter the squares inside a shape, or the distance round the outside?','The distance round the outside',['The squares inside','Only the longest side'],'The perimeter goes all the way round the edge. Counting the squares inside gives the area.']]),perMistake]});

/* ======================= Year 4 ======================= */
const aorWalk=it=>{const a=A(it);return[b('Imagine the corner of a book in the angle, with one edge along the bottom arm.',sc(it)),
 b('Is the gap between the arms narrower than the book corner, exactly the same, or wider? Look at the gap, not at how long the arms are.'),
 rv(a==='right'?'It fits the square corner exactly: it is a right angle.':a==='acute'?'It is narrower than a square corner, so it is smaller than a right angle: it is acute.':'It is wider than a square corner, but less than a straight line: it is obtuse.')]};
fix('Acute, obtuse and right angles',{lesson:L(K('Acute, obtuse and right angles'),[
  b('Compare every angle with a right angle, a square corner.'),
  b('Smaller than a right angle: acute. Exactly a right angle: right. Bigger than a right angle, but less than a straight line: obtuse.',dark(row([lab(angS(45),'acute'),lab(angS(90),'right'),lab(angS(135),'obtuse')]))),
  b('The arms can be long or short: only the size of the gap between them counts.')],aorWalk,{ask:'Your turn! Acute, right or obtuse?'}),
 walk:aorWalk,
 cue:'Compare it with a square corner: narrower, exactly the same, or wider?',
 why:T.mcs([['Why is the angle between the hands at 4 o\'clock obtuse?','It is bigger than a right angle but less than a straight line',['It is smaller than a right angle','It is exactly a right angle'],'At 3 o\'clock the hands make a right angle, and at 6 o\'clock a straight line. 4 o\'clock is in between, so the angle is obtuse.'],
  ['Does making the arms of an angle longer change its size?','No: the size is how far the arms are turned apart',['Yes: longer arms make a bigger angle','Yes: it becomes obtuse'],'An angle measures the turn between the arms, not how long they are.'],
  ['Which is an acute angle?','The angle between the hands at 1 o\'clock',['The angle between the hands at 3 o\'clock','The angle between the hands at 6 o\'clock'],'At 1 o\'clock the hands are close together, less than a right angle. At 3 o\'clock they make a right angle, and at 6 o\'clock a straight line.']])});

const KIND={'equilateral triangle':'An equilateral triangle has 3 equal sides.','isosceles triangle':'An isosceles triangle has 2 equal sides.','scalene triangle':'A scalene triangle has no equal sides.','right-angled triangle':'A right-angled triangle has one right angle, a square corner. Its other two angles are smaller.',
 square:'A square has 4 equal sides and 4 right angles.',rectangle:'A rectangle has 4 right angles.',rhombus:'A rhombus has 4 equal sides.',trapezium:'A trapezium has exactly 1 pair of parallel sides.',parallelogram:'A parallelogram has 2 pairs of parallel sides.',kite:'A kite has 2 pairs of equal sides next to each other.'};
const P2='has 2 pairs of parallel sides';
const NOT={'equilateral triangle':{'scalene triangle':'a scalene triangle has no equal sides','right-angled triangle':'a triangle with 3 equal sides has no right angle, so a right-angled triangle never has 3 equal sides'},
 'isosceles triangle':{'equilateral triangle':'an equilateral triangle has 3 equal sides, not exactly 2','scalene triangle':'a scalene triangle has no equal sides'},
 'scalene triangle':{'equilateral triangle':'an equilateral triangle has 3 equal sides','isosceles triangle':'an isosceles triangle has 2 equal sides'},
 rectangle:{square:'a square has all 4 sides equal',rhombus:'a rhombus has all 4 sides equal',trapezium:'a trapezium never has 4 right angles, because then it would have 2 pairs of parallel sides',kite:'a kite with 4 right angles is a square, with all its sides equal'},
 rhombus:{square:'a square has 4 right angles',rectangle:'a rectangle has 4 right angles',trapezium:'a trapezium never has 4 equal sides, because then it would have 2 pairs of parallel sides'},
 trapezium:{square:'a square '+P2,rectangle:'a rectangle '+P2,rhombus:'a rhombus '+P2,parallelogram:'a parallelogram '+P2,kite:'a kite has either no parallel sides or 2 pairs, never exactly 1'},
 parallelogram:{square:'a square has right angles',rectangle:'a rectangle has right angles',rhombus:'a rhombus has all 4 sides equal',trapezium:'a trapezium has only 1 pair of parallel sides',kite:'a kite with 2 pairs of parallel sides is a rhombus, with all its sides equal'},
 kite:{square:'a square has all 4 sides equal',rhombus:'a rhombus has all 4 sides equal',rectangle:'the sides next to each other in a rectangle are equal only when it is a square, with all 4 sides equal',parallelogram:'in a parallelogram the equal sides are opposite each other; if sides next to each other are equal too, it is a rhombus, with all 4 sides equal',trapezium:'a trapezium never has 2 pairs of equal sides next to each other'}};
const kindWalk=it=>{const l=ln(it);let m=l.match(/Which is true of every (.+?)\?/);
 if(m){const n=m[1];return[b(`What do we know about every ${n}? Think about its sides and its angles.`),b(`Read each choice. Is it true for EVERY ${n}? A choice that is only sometimes true, or never true, is not the answer.`),rv(`${KIND[n]||''} So the answer is: ${A(it).replace(/^It /,'it ')}. The other two choices are never true of ${art(n)} ${n}.`)]}
 m=l.match(/has (.+)\?$/);const a=A(it);const others=(it.ch||[]).map(c=>c.v).filter(v=>v!==a);
 return[b(`The clue is: it has ${m?m[1]:'these sides and angles'}. Check each choice against the clue.`),b('Picture each shape and check its sides and its angles. Cross out any shape that can never fit the clue.'),
  rv(`${KIND[a]||''} The others never fit the clue: ${others.map(o=>(NOT[a]||{})[o]).filter(Boolean).join('; ')}. So the answer is the ${a}.`)]};
fix('Kinds of triangle and quadrilateral',{lesson:()=>[
  b('To name a triangle or a four-sided shape (a quadrilateral), check its sides (are any equal? are any parallel?) and its angles (are there right angles?).'),
  b('Triangles. Equilateral: 3 equal sides. Isosceles: 2 equal sides. Scalene: no equal sides. Right-angled: one right angle.',V.chips(['equilateral: 3 equal sides','isosceles: 2 equal sides','scalene: no equal sides','right-angled: a right angle'])),
  b('Quadrilaterals. Square: 4 equal sides and 4 right angles. Rectangle: 4 right angles. Rhombus: 4 equal sides. Parallelogram: 2 pairs of parallel sides. Trapezium: exactly 1 pair of parallel sides. Kite: 2 pairs of equal sides next to each other.',V.chips(['square','rectangle','rhombus','parallelogram','trapezium','kite'])),
  b('Some shapes belong to more than one family. A square has 4 right angles, so it is also a rectangle. So when you choose, check that your answer is true EVERY time, and that the other choices can never fit.'),
  {text:'Your turn! A shape has 4 equal sides and 4 right angles. Which other name also fits it?',say:'Your turn! A shape has 4 equal sides and 4 right angles. Which other name also fits it?',html:'',tap:{opts:['scalene triangle','rhombus','trapezium'],ans:1,no:'Not that one. Which family has 4 equal sides?'}}],
 walk:kindWalk,
 cue:it=>{const m=ln(it).match(/Which is true of every (.+?)\?/);return m?`Which fact is true for every ${m[1]}? Check the sides and the angles.`:'Check each shape\'s sides and angles against the clue. Cross out the ones that can never fit.'},
 why:T.mcs([['Why is a square also a rhombus?','It has 4 equal sides, like every rhombus',['It has 4 right angles','It has no parallel sides'],'A rhombus is a four-sided shape with 4 equal sides. A square has 4 equal sides, so it is a special rhombus that also has right angles.'],
  ['You cut a square from corner to corner. What kind of triangle is each half?','A right-angled triangle with 2 equal sides',['An equilateral triangle','A scalene triangle'],'Each half keeps one square corner, so it is right-angled, and two of its sides are sides of the square, so they are equal. It is right-angled and isosceles.'],
  ['What does parallel mean?','Always the same distance apart, never meeting',['Meeting at a right angle','The same length'],'Parallel sides go the same way and never meet, like train tracks.']])});

const dot=(it,r)=>{const m=String(it.scene).match(new RegExp(`<circle cx="([\\d.]+)" cy="([\\d.]+)" r="${r}" fill="#ff5fa2"`));return m?[+m[1],+m[2]]:null};
const coXY=it=>{const d=dot(it,8);return d?[Math.round((d[0]-40)/30),Math.round((260-d[1])/30)]:N(A(it))};
const coWalk=it=>{const [x,y]=coXY(it);return[b('Start at 0 in the bottom corner. Go along the bottom until you are right under the dot, and count how far along you go.',sc(it)),
 b('Now go straight up to the dot and count how far up. Write the along number first, then the up number, in brackets.'),
 rv(`Along ${x}, then up ${y}: (${x}, ${y}).${x!==y?` Not (${y}, ${x}): that would be along ${y} and up ${x}.`:''}`)]};
const coMistake=()=>{let x,y;do{x=1+Math.floor(Math.random()*6);y=1+Math.floor(Math.random()*6)}while(x===y);
 const L2=[`Go along the bottom to under the dot: along ${x}.`,`Go up to the dot: up ${y}.`,`Along ${x}, then up ${y}: (${y}, ${x}).`];
 return{say:'Spot the mistake! Which step went wrong?',html:`<div style="font-size:22px;margin-bottom:8px">Where is the dot?</div>${coordPic(x,y)}<ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${L2.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`,opts:['Step 1','Step 2','Step 3'],ans:2,why:`Step 3 should say: along ${x}, then up ${y}: (${x}, ${y}). The along number always comes first.`}};
fix('Coordinates',{lesson:L(K('Coordinates'),[
  b('Coordinates tell us where a point is on a grid. Start at 0 in the corner. Go along the bottom first, then up: along the corridor, then up the stairs.'),
  b('(3, 2) means: along 3, then up 2. The first number is always along, and the second is always up.',coordPic(3,2)),
  b('Careful: (2, 3) is a different place: along 2 and up 3. The order matters.')],coWalk,
  {avoid:e=>{const [x,y]=coXY(e);return (x===3&&y===2)||(x===2&&y===3)},ask:'Your turn! Where is the dot?'}),
 walk:coWalk,
 cue:'Along the bottom first, then up. Write the along number, then the up number.',
 why:[...T.mcs([['Why must we always go along first, then up?','So everyone means the same point: (3, 2) and (2, 3) are different places',['Because along is easier','It does not matter which comes first'],'If some people went up first, (3, 2) could mean two different places. Along first, then up, means everyone finds the same point.'],
  ['A point is at (0, 4). Where is it?','On the up line, 4 up from the corner',['On the bottom line, 4 along','In the middle of the grid'],'Along 0 means you do not move along at all, so the point is on the up line, 4 squares up.']]),coMistake]});

const trParse=it=>{const l=ln(it);const p=l.match(/\((-?\d+), (-?\d+)\)/),mv=l.match(/(\d+) (right|left) and (\d+) (up|down)/);return{x:+p[1],y:+p[2],n1:+mv[1],d1:mv[2],n2:+mv[3],d2:mv[4]}};
const trWalk=it=>{const {x,y,n1,d1,n2,d2}=trParse(it);const o1=d1==='right'?'+':'−',o2=d2==='up'?'+':'−',nx=d1==='right'?x+n1:x-n1,ny=d2==='up'?y+n2:y-n2;
 return[b(`${cap(d1)} ${n1} changes the first number. ${d1==='right'?'Right means add':'Left means take away'}: ${x} ${o1} ${n1}.`,sc(it)),
  b(`${cap(d2)} ${n2} changes the second number. ${d2==='up'?'Up means add':'Down means take away'}: ${y} ${o2} ${n2}.`),
  rv(`${x} ${o1} ${n1} = ${nx}, and ${y} ${o2} ${n2} = ${ny}. So the point is now at (${nx}, ${ny}). Right and left always change the first number, and up and down the second.`)]};
fix('Translations',{lesson:L(K('Translations'),[
  b('A translation slides a shape, or a point, to a new place. The shape does not turn, flip or change size: it only slides.'),
  b('Moving right or left changes the first number, the along number. Moving up or down changes the second number, the up number. On the grid, the line along the bottom is labelled x and the line up the side is labelled y.'),
  b('Example: move (2, 3) 4 right and 1 down. Right 4: 2 + 4 = 6. Down 1: 3 − 1 = 2. It lands on (6, 2).',V.chips(['first number: 2 + 4 = 6','second number: 3 − 1 = 2','(6, 2)']))],trWalk,{ask:'Your turn! Where is the point now?'}),
 walk:trWalk,
 cue:'Right and left change the first number. Up and down change the second.',
 why:T.mcs([['A point moves 3 up. Which number changes?','The second number',['The first number','Both numbers'],'Up and down change the second number, the up number. The along number stays the same.'],
  ['Does a translation turn or flip a shape?','No: it only slides it',['Yes: it turns it','Yes: it flips it'],'In a translation every point moves the same distance in the same direction, so the shape does not turn, flip or change size.'],
  ['A point moves 2 left. What happens to its first number?','It goes down by 2',['It goes up by 2','It stays the same'],'Left takes you back towards 0 along the bottom, so take 2 away from the first number.']])});

const LSPRE={square:'Try each fold: top to bottom, side to side, and corner to corner both ways. Count the folds where the halves match.',rectangle:'Try top to bottom, side to side, and corner to corner. Which folds make the halves match?','equilateral triangle':'All its sides are equal. Try folding from each corner to the middle of the opposite side. Count the folds that work.','isosceles triangle':'Try folding down the middle, between the two equal sides. Then try folding the other ways.',
 'regular pentagon':'It is regular: all its sides and angles are equal. A regular shape has as many lines of symmetry as sides. Count its sides.','regular hexagon':'It is regular: all its sides and angles are equal. A regular shape has as many lines of symmetry as sides. Count its sides.','regular octagon':'It is regular: all its sides and angles are equal. A regular shape has as many lines of symmetry as sides. Count its sides.',
 circle:'Fold it through the centre one way, then another way, then another. Do you ever run out of ways?','scalene triangle':'All three sides are different lengths. Try folding it in different ways: do the halves ever match?',kite:'Try folding along the long line through its top and bottom points. Then try folding it across.',parallelogram:'It is slanted. Try folding it top to bottom, side to side and corner to corner. Do the halves match?',rhombus:'Try folding it corner to corner, both ways. Then try top to bottom and side to side.'};
const LSYM={square:'Top to bottom, side to side, and both corner-to-corner folds all work: 4 folds.',rectangle:'Top to bottom and side to side work. Corner to corner does not: the corners stick out. That makes 2 folds.','equilateral triangle':'Each fold from a corner to the middle of the opposite side works: 3 folds.','isosceles triangle':'Only the fold down the middle, between the two equal sides, works: 1 fold.',
 'regular pentagon':'It has 5 equal sides, and a regular shape has one line of symmetry for each side.','regular hexagon':'It has 6 equal sides, and a regular shape has one line of symmetry for each side.','regular octagon':'It has 8 equal sides, and a regular shape has one line of symmetry for each side.',circle:'Every fold through the centre works, in any direction.',
 'scalene triangle':'All the sides are different, so no fold makes the halves match: 0 folds.',kite:'Only the fold along the long line through the middle works: 1 fold.',parallelogram:'Corner to corner looks as if it might work, but the corners stick out. No fold makes the halves match: 0 folds.',rhombus:'Both corner-to-corner folds work. Top to bottom and side to side do not. That makes 2 folds.'};
const lsWalk=it=>{const n=bg(it),k=A(it);return[b(`Picture this ${n}. Try folding it in different ways.`,sc(it)),b(LSPRE[n]||'Try every fold: top to bottom, side to side and corner to corner.'),
 rv(`${LSYM[n]||''} `+(k==='more than you can count'?'So the answer is more than you can count: a circle has endless lines of symmetry.':`So this ${n} has ${k==='1'?'1 line of symmetry':k+' lines of symmetry'}.`))]};
fix('Lines of symmetry',{lesson:L(K('Lines of symmetry'),[
  b('A line of symmetry is a fold line: fold the shape along it and the two halves match exactly. Count every different fold that works.'),
  b('A rectangle: fold top to bottom, and the halves match. Fold side to side, and they match. Fold corner to corner, and the corners stick out, so that does not work. A rectangle has 2 lines of symmetry.',rectS(132,72,'#5fd36b')),
  b('A regular shape has all its sides equal and all its angles equal. It has as many lines of symmetry as it has sides, so a regular shape with 7 sides has 7 lines of symmetry.'),
  b('A circle can be folded in half through its centre in any direction, so it has more lines of symmetry than you can count.')],lsWalk,
  {avoid:e=>/^(rectangle|circle)$/.test(bg(e)),ask:'Your turn! How many lines of symmetry?'}),
 walk:lsWalk,
 cue:'Try every fold: top to bottom, side to side, corner to corner. Count only the folds where the halves match.',
 why:T.mcs([['Why is corner to corner not a line of symmetry of a rectangle?','When you fold it, the halves do not land on each other: the corners stick out',['A rectangle is too long','Rectangles cannot be folded'],'Folding a rectangle corner to corner gives two triangles the same size, but they do not land on each other, so it is not a line of symmetry.'],
  ['A regular shape has 7 equal sides and 7 equal angles. How many lines of symmetry does it have?','7',['1','14'],'A regular shape has as many lines of symmetry as it has sides.'],
  ['Why does a scalene triangle have no lines of symmetry?','All its sides are different lengths, so no fold makes the halves match',['It has 3 sides','It is too small'],'For a fold to work, the two halves must match. With three different sides, every fold leaves part of one half sticking out.']])});

/* ======================= Year 5 ======================= */
const PROT=d=>V.pic('protractor',{deg:d})||'';
const mdWalk=it=>{const a=parseInt(A(it));const L0=Math.floor(a/10)*10;return[b('The bottom arm lies along the 0 on the outer row of numbers, so read the outer row. First, is the angle smaller or bigger than a right angle?',sc(it)),
 b('Find the last ten that the other arm passed on the outer row. Then count on the small marks: each small mark is 1 degree, and the longer mark halfway between two tens is 5.'),
 rv(`It is ${a<90?'smaller than':a>90?'bigger than':'exactly'} a right angle. The arm ${a%10?`passed ${L0} and stops on the longer 5 mark: ${L0} + 5 = ${a}`:`stops right on ${a}`}. The angle is ${a}°.${180-a!==a?` Not ${180-a}°: that is the inner row, which starts at 0 on the other side.`:''}`)]};
fix('Measure angles in degrees',{lesson:L(K('Measure angles in degrees'),[
  b('A protractor measures angles in degrees (°). Put its centre on the corner of the angle, with one arm along the 0 line.'),
  b('A protractor has two rows of numbers. Use the row that starts at 0 on the arm along the line. Here the arm lies along the 0 on the right, so we read the outer row.',PROT(40)),
  b('First decide: is the angle smaller or bigger than a right angle, 90°? That tells you whether the answer is under or over 90, so you cannot read the wrong row.'),
  b('Then find the last ten that the other arm passed, and count on the small marks. Each small mark is 1 degree, and the longer mark halfway between two tens is 5.'),
  b('Here the angle is smaller than a right angle, and the other arm is on 40 on the outer row: 40°. The inner row says 140 there, but that row starts at 0 on the left, so it is not ours.',PROT(40))],mdWalk,
  {avoid:e=>parseInt(A(e))===40,ask:'Your turn! How big is the angle?'}),
 walk:mdWalk,
 cue:'Read the row that starts at 0 on the bottom arm. Is the angle more or less than 90°?',
 why:T.mcs([['Why do we check if the angle is smaller or bigger than a right angle first?','So we know if the answer is under or over 90°, and read the right row',['To draw it more quickly','Because every angle is 90°'],'A protractor has two rows of numbers. If the angle is clearly smaller than a right angle, the answer must be under 90°, so a reading like 140° comes from the wrong row.'],
  ['An angle reads 40° on one row of a protractor and 140° on the other. It is smaller than a right angle. Which is right?','40°',['140°','180°'],'Smaller than a right angle means less than 90°, so it is 40°. 140° is the reading on the other row.'],
  ['Where do you put the centre of the protractor?','On the corner of the angle, the vertex',['On the end of one arm','Anywhere on the angle'],'The centre must sit on the vertex, with one arm along the 0 line, or the reading will be wrong.']])});

const alWalk=it=>{const n=N(bg(it));if(n.length===2){const a=n[0];return[b('The two angles sit on a straight line, so together they make 180°.',sc(it)),b(`Take the angle you know away from 180: 180 − ${a}.`),rv(`180 − ${a} = ${180-a}°. Check: ${a} + ${180-a} = 180. Not ${360-a}°: 360 is for angles all the way round a point.`)]}
 const s=n[0]+n[1];return[b('The three angles go all the way round a point, so together they make 360°.',sc(it)),b(`Add the two you know: ${n[0]} + ${n[1]} = ${s}. Then take that away from 360: 360 − ${s}.`),rv(`360 − ${s} = ${360-s}°. Check: ${n[0]} + ${n[1]} + ${360-s} = 360.`)]};
fix('Angles on a line and around a point',{lesson:L(K('Angles on a line and around a point'),[
  b('Angles on a straight line add up to 180°, because a straight line is half a turn. Angles all the way round a point add up to 360°, a whole turn.'),
  b('On a line: one angle is 70°. The other is 180 − 70 = 110°.',V.pic('lineAngles',{a:70})||''),
  b('Round a point: two angles are 100° and 120°. Add them: 100 + 120 = 220. Then 360 − 220 = 140°.',V.pic('pointAngles',{ab:[100,120]})||''),
  b('Check your answer: all the angles must add up to 180 on a line, or 360 round a point.')],alWalk,
  {avoid:e=>{const n=N(bg(e));return (n.length===2&&n[0]===70)||(n[0]===100&&n[1]===120)},ask:'Your turn! What is the missing angle?'}),
 walk:alWalk,
 cue:it=>N(bg(it)).length===2?'Angles on a straight line add up to 180°. Take away the one you know.':'Angles round a point add up to 360°. Add the two you know, then take that from 360.',
 why:T.mcs([['Why do angles on a straight line add up to 180°?','A straight line is a half turn, and a half turn is 180°',['Because there are always two angles','Because 180 is a big number'],'A whole turn is 360°, so half a turn, a straight line, is 180°.'],
  ['Why do angles round a point add up to 360°?','Going all the way round is a whole turn, and a whole turn is 360°',['Because there are always three angles','Because 360 is a big number'],'However many angles there are, together they go all the way round the point: one whole turn, 360°.'],
  ['Two equal angles sit on a straight line. How big is each one?','90°',['180°','45°'],'Together they make 180°, so each one is half of 180: 90°. They are right angles.']])});

const arWalk=it=>{const a=N(bg(it))[0];return[b(`Compare ${a}° with the first fence, 90°: is it less, exactly the same, or more?`,sc(it)),
 b('If it is more than 90°, compare it with the second fence, 180°: is it less or more? Then use the fences from the lesson to name it.'),
 rv(a<90?`${a} is less than 90, so ${a}° is acute.`:a===90?'It is exactly 90°, so it is a right angle.':a<180?`${a} is more than 90 but less than 180, so ${a}° is obtuse.`:`${a} is more than 180, so ${a}° is reflex: it goes more than half a turn, the long way round.`)]};
fix('Acute, obtuse and reflex',{lesson:L(K('Acute, obtuse and reflex'),[
  b('Use 90° and 180° as fences. Less than 90°: acute. Exactly 90°: right. Between 90° and 180°: obtuse. More than 180°: reflex.',V.chips(['less than 90°: acute','exactly 90°: right','90° to 180°: obtuse','more than 180°: reflex'])),
  b('Exactly 180° is a straight line: half a turn.'),
  b('First compare with 90. If the angle is more than 90, compare it with 180. For example, 45° is less than 90, so it is acute. 250° is more than 180, so it is reflex.')],arWalk,
  {avoid:e=>/^(45|250)°/.test(bg(e)),ask:'Your turn! What kind of angle is it?'}),
 walk:arWalk,
 cue:'Compare it with 90° first, then with 180°.',
 why:T.mcs([['Why is 200° a reflex angle?','It is more than half a turn, 180°',['It is less than 90°','It is exactly a right angle'],'Reflex angles are bigger than a straight line, 180°. 200 is more than 180.'],
  ['An angle is exactly 180°. What does it look like?','A straight line',['A square corner','A very small gap'],'180° is half a turn, so the two arms point opposite ways and make a straight line.'],
  ['Which of these angles is obtuse?','150°',['30°','210°'],'150° is more than 90° but less than 180°, so it is obtuse. 30° is acute and 210° is reflex.']])});

const REG={'A pentagon with every side 4 cm and every angle 108°':'Every side is 4 cm, so the sides are all equal. Every angle is 108°, so the angles are all equal.','A rectangle that is not a square':'All its angles are right angles, but its sides are not all equal: two are long and two are short.','A square':'All 4 sides are equal, and all 4 angles are right angles.','An equilateral triangle':'All 3 sides are equal, and all 3 angles are equal too.','A scalene triangle':'None of its sides are equal.',
 'A hexagon with every side 3 cm and every angle 120°':'Every side is 3 cm and every angle is 120°, so the sides are all equal and the angles are all equal.','A kite with two short sides and two long sides':'Its sides are not all equal: two are short and two are long.','A rhombus that is not a square':'Its sides are all equal, but its angles are not: two are wide and two are narrow.',
 'An octagon with every side 2 cm but angles of different sizes':'Its sides are all equal, but its angles are not all equal.','A pentagon with angles all 108° but sides of different lengths':'Its angles are all equal, but its sides are not all equal.',
 'A right-angled triangle':'One angle is a right angle and the other two are smaller, so its angles are not all equal.','A trapezium':'It has only 1 pair of parallel sides, so its sides and angles cannot all be equal.','A parallelogram that is not a rectangle':'Its angles are not all equal: two are wide and two are narrow.'};
const regWalk=it=>{const s=bg(it);return[b(`${s}. Check 1: are ALL its sides equal?`,sc(it)),b('Check 2: are ALL its angles equal? It is regular only if both checks pass. If either check fails, it is irregular.'),
 rv(`${REG[s]||''} ${A(it)==='regular'?'Both checks pass, so it is regular.':'At least one check fails, so it is irregular.'}`)]};
fix('Regular and irregular polygons',{lesson:L(K('Regular and irregular polygons'),[
  b('A polygon is a flat shape with straight sides. It is regular only if ALL its sides are equal AND ALL its angles are equal. If either check fails, it is irregular.'),
  b('A heptagon with every side 2 cm and every angle the same size: all the sides are equal, and all the angles are equal. Both checks pass, so it is regular.',poly(7,'#7cd6ff')),
  b('A shape with sides 6, 2, 6 and 2 cm and four right angles: the angles are all equal, but the sides are not. One check fails, so it is irregular.',rectS(132,52,'#5fd36b'))],regWalk,
  {avoid:e=>/rectangle/.test(bg(e)),ask:'Your turn! Regular or irregular?'}),
 walk:regWalk,
 cue:'Two checks: are ALL the sides equal, and are ALL the angles equal?',
 why:T.mcs([['Why is a rectangle that is not a square irregular?','Its angles are all equal, but its sides are not',['Its angles are not equal','It has 4 sides'],'A rectangle has 4 right angles, so its angles pass the check. But two sides are long and two are short, so its sides fail.'],
  ['A shape has all its sides equal. Is that enough to make it regular?','No: all its angles must be equal too',['Yes, always','Only if it is big'],'A rhombus that is not a square has all its sides equal, but its angles are not all equal, so it is irregular.'],
  ['A stop sign is a regular octagon. What does that tell you?','All 8 sides are equal and all 8 angles are equal',['It has 8 right angles','Only its sides are equal'],'Regular means both checks pass: every side is the same length and every angle is the same size.']])});

const NET={cube:'6 squares, all the same: each square folds into one face of a cube.','triangular prism':'The 2 triangles are the matching ends, and the 3 rectangles join them.','square-based pyramid':'The square is the base, and the 4 triangles fold up to meet at a point.',tetrahedron:'All 4 pieces are triangles: one is the base and three fold up to a point. That is a tetrahedron.',
 cylinder:'The 2 circles are the flat ends, and the rectangle rolls round between them to make the curved surface.',cuboid:'6 rectangles in pairs: top and bottom, front and back, two sides.',cone:'The circle is the base, and the fan shape curls round into a point to make the curved surface.','hexagonal prism':'The 2 hexagons are the matching ends, and the 6 rectangles join them round the sides.',
 'pentagonal prism':'The 2 pentagons are the matching ends, and the 5 rectangles join them round the sides.','pentagonal-based pyramid':'The pentagon is the base, and the 5 triangles fold up to meet at a point.',octahedron:'All 8 pieces are triangles. They fold into an octahedron, like two pyramids joined at their bases.','hexagonal-based pyramid':'The hexagon is the base, and the 6 triangles fold up to meet at a point.'};
const netQ=it=>{const s=bg(it);if(/circle/.test(s))return 'A piece that rolls up makes a curved surface. Does a rectangle roll into a tube between two circles, or does a fan shape curl into a point?';
 if(/^\d+ (equilateral )?triangles$/.test(s))return 'Every piece is a triangle. Count them: each triangle becomes one face.';
 if(/squares$|^6 rectangles$/.test(s))return 'Every piece has 4 sides. Are they all squares the same size, or are some long rectangles?';
 return 'Are there two matching ends joined by rectangles (a prism)? Or one base with triangles that fold up to meet at a point (a pyramid)? What shape are the ends or the base?'};
const netWalk=it=>[b(`Look at the pieces: ${bg(it)}. Each flat piece becomes one face.`,sc(it)),b(netQ(it)),rv(`${NET[A(it)]||''} So it folds into ${art(A(it))} ${A(it)}.`)];
fix('Shapes from nets',{lesson:L(K('Shapes from nets'),[
  b('A net is a flat shape that folds up into a solid shape. Each flat piece becomes one face. A piece that rolls round, like a rectangle round two circles, becomes a curved surface.'),
  b('A prism has two matching ends joined by rectangles: the ends name it. A pyramid has one base with triangles that fold up to meet at a point: the base names it.',V.chips(['ends + rectangles: prism','base + triangles to a point: pyramid'])),
  b('Example: a net of 2 octagons and 8 rectangles has two matching octagon ends joined by rectangles, so it folds into an octagonal prism.'),
  b('Curved shapes: 2 circles and a rectangle that rolls round between them make a cylinder. A circle and a fan shape that curls into a point make a cone. All triangles? Count them: 4 make a tetrahedron, 8 make an octahedron.')],netWalk,
  {avoid:e=>/cylinder|cone|tetrahedron|octahedron/.test(A(e)),ask:'Your turn! Which 3D shape does it fold into?'}),
 walk:netWalk,
 cue:'Two matching ends joined by rectangles make a prism. One base with triangles meeting at a point makes a pyramid.',
 why:T.mcs([['Why does the net of a cube need 6 squares?','A cube has 6 faces, and each square folds into one face',['Every net has 6 pieces','Squares are easy to fold'],'Each piece of a net becomes one face. A cube has 6 square faces, so its net has 6 squares.'],
  ['A net has 2 octagons and 8 rectangles. Why does it make a prism, not a pyramid?','It has two matching ends joined by rectangles',['It has more than 6 pieces','It has no triangles, so it stays flat'],'A pyramid has one base and triangles meeting at a point. Two matching ends joined by rectangles make a prism.'],
  ['In the net of a cylinder, what does the rectangle become?','The curved surface, rolled round into a tube',['One of the flat ends','Nothing: it is cut off'],'The 2 circles are the flat ends. The rectangle rolls round to join them, making the curved surface.']])});

const rfWalk=it=>{const r=it.rf||{};const P=(a,c)=>`(${a}, ${c})`;
 if(r.k===0||r.k===1){const v=r.k===0,c=v?r.x:r.y,m=r.m,d=Math.abs(m-c),before=c<m,img=2*m-c,ax=v?'first':'second';
  return[b(`The mirror line goes straight ${v?'up':'across'} through ${m}. The point P is at ${P(r.x,r.y)}. A mirror line that goes ${v?'up':'across'} only changes the ${ax} number.`,sc(it)),
   b(`How far is P from the mirror line? ${before?`${m} − ${c}`:`${c} − ${m}`}. The image is the same distance away on the other side, so go that far past the line.`),
   rv(`P is ${pl(d,'square')} from the line, so its image is ${pl(d,'square')} past it on the other side: ${m} ${before?'+':'−'} ${d} = ${img}. The ${v?'second':'first'} number stays ${v?r.y:r.x}. It lands on ${v?P(img,r.y):P(r.x,img)}. Do not count the mirror line itself as a square.`)]}
 const {x,y,dx,dy}=r;const o1=dx>0?'+':'−',o2=dy>0?'+':'−';
 return[b(`The pink corner starts at ${P(x,y)}. ${dx>0?'Right':'Left'} ${Math.abs(dx)} changes the first number: ${x} ${o1} ${Math.abs(dx)}.`,sc(it)),
  b(`${dy>0?'Up':'Down'} ${Math.abs(dy)} changes the second number: ${y} ${o2} ${Math.abs(dy)}.`),
  rv(`${x} ${o1} ${Math.abs(dx)} = ${x+dx}, and ${y} ${o2} ${Math.abs(dy)} = ${y+dy}. The pink corner is now at ${P(x+dx,y+dy)}. The whole triangle slides the same way, without turning.`)]};
const rfPic=(()=>{const u=20,ox=24,oy=196,X=v=>ox+v*u,Y=v=>oy-v*u;let t='';for(let i=0;i<=9;i++)t+=`<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(9)}" stroke="rgba(255,255,255,.25)"/><line x1="${X(0)}" y1="${Y(i)}" x2="${X(9)}" y2="${Y(i)}" stroke="rgba(255,255,255,.25)"/><text x="${X(i)}" y="${oy+16}" fill="#fff" font-size="11" text-anchor="middle">${i}</text>`;
 t+=`<line x1="${X(5)}" y1="${Y(0)}" x2="${X(5)}" y2="${Y(9)}" stroke="#7cd6ff" stroke-width="4" stroke-dasharray="8 5"/><circle cx="${X(3)}" cy="${Y(6)}" r="6" fill="#ff5fa2"/><circle cx="${X(7)}" cy="${Y(6)}" r="6" fill="#ffe48a"/><path d="M${X(3)} ${Y(6)-12} H${X(7)}" stroke="#ffe48a" stroke-width="2" stroke-dasharray="4 3"/>`;return dark(svg(220,220,t,240))})();
fix('Reflection and translation',{lesson:L(K('Reflection and translation'),[
  b('Reflection: a mirror line flips a point to the other side. The new point is called the image. The image is the same distance from the mirror line as the point, on the other side.'),
  b('The x-axis is the number line along the bottom of the grid, and the y-axis is the number line up the side. A mirror line that goes straight up changes only the first number. A mirror line that goes straight across changes only the second number.'),
  b('Example: the mirror line goes up through 5. The point (3, 6) is 2 squares to the left of it, so its image is 2 squares to the right: 5 + 2 = 7. The second number stays 6. The image is (7, 6).',rfPic),
  b('Translation: the shape slides without turning or flipping. Right and left change the first number, and up and down change the second. Every corner moves the same way.')],rfWalk,
  {avoid:e=>{const r=e.rf||{};return r.k===0&&r.m===5&&r.x===3&&r.y===6},ask:'Your turn! Where does it land?'}),
 walk:rfWalk,
 cue:it=>{const r=it.rf||{};return r.k===0?'Count the squares from the point to the mirror line, then the same number past it. Only the first number changes.':r.k===1?'Count the squares from the point to the mirror line, then the same number past it. Only the second number changes.':'Right and left change the first number. Up and down change the second.'},
 why:T.mcs([['After a reflection, how far is the image from the mirror line?','The same distance as the point, on the other side',['Twice as far','Exactly on the mirror line'],'A mirror shows things as far behind it as they are in front. So the image is the same distance away, on the other side.'],
  ['A mirror line goes straight up. Why does the second number stay the same?','The mirror flips left and right only, so the height does not change',['Because the point does not move','Because the first number is bigger'],'Reflecting in a mirror line that goes up moves the point across, not up or down, so its up number stays the same.'],
  ['After a translation, is the shape the same size?','Yes: it only slides to a new place',['No: it gets bigger','No: it is flipped over'],'A translation moves every point the same distance in the same direction. The shape does not change size, turn or flip.']])});

/* ======================= Year 6 ======================= */
const CW={circumference:'the distance all the way round the circle',radius:'a straight line from the centre to the edge',diameter:'a straight line right across the circle, through the centre',centre:'the point in the very middle',arc:'a curved part of the circumference',chord:'a straight line from one point on the edge to another. This one does not go through the centre, so it is a chord but not a diameter',sector:'a slice between two radii, like a slice of pizza'};
const pcWalk=it=>{const s=bg(it);const n=N(s)[0];
 if(/^r =/.test(s))return[b('The diameter goes right across the circle, through the centre.',sc(it)),b(`That is two radii end to end: ${n} + ${n}, or 2 × ${n}.`),rv(`2 × ${n} = ${2*n} cm. The diameter is ${2*n} cm.${n%2===0?` Not ${n/2} cm: halving takes you from the diameter to the radius.`:''}`)];
 if(/^d =/.test(s))return[b('The radius goes from the centre to the edge: halfway across.',sc(it)),b(`So halve the diameter: ${n} ÷ 2.`),rv(`${n} ÷ 2 = ${n/2} cm. The radius is ${n/2} cm. Not ${2*n} cm: doubling takes you from the radius to the diameter.`)];
 const clue=ln(it).replace(/ What is it called\?$/,'');return[b(`Read the clue: ${clue}`,sc(it)),b('Is it a point, a straight line, the length all the way round, a curved part of the edge, or a slice of the inside? Match it to the circle words from the lesson.'),
  rv(`The ${A(it)} is ${CW[A(it)]||''}. So the answer is the ${A(it)}.`)]};
fix('Parts of a circle',{lesson:L(K('Parts of a circle'),[
  b('The centre is the point in the middle of a circle. The radius is a straight line from the centre to the edge. The diameter goes right across, through the centre. The circumference is the distance all the way round.',V.pic('circleQ',{parts:[['radius','radius'],['diameter','diameter']]})||''),
  b('A chord is a straight line from one point on the edge to another. The diameter is the longest chord. An arc is a curved part of the circumference. A sector is a slice between two radii, like a slice of pizza.',V.pic('circleQ',{parts:[['chord','chord'],['arc','arc'],['sector','sector']]})||''),
  b('The diameter is two radii end to end, so the diameter is 2 × the radius, and the radius is the diameter ÷ 2.',V.chips(['d = 2 × r','r = d ÷ 2'])),
  b('Example: a radius of 7 cm gives a diameter of 7 × 2 = 14 cm. A diameter of 18 cm gives a radius of 18 ÷ 2 = 9 cm.')],pcWalk,
  {avoid:e=>/^(r = 7|d = 18|d = 14) cm/.test(bg(e)),ask:'Your turn! Which is the answer?'}),
 walk:pcWalk,
 cue:it=>{const s=bg(it);return /^r =/.test(s)?'The diameter is two radii end to end.':/^d =/.test(s)?'The radius is half of the diameter.':'Is it a point, a straight line, the edge, part of the edge, or a slice?'},
 why:T.mcs([['Why is the diameter twice the radius?','It is two radii end to end, through the centre',['The diameter is curved','The radius goes all the way round'],'From the edge to the centre is one radius, and from the centre to the other edge is another. So the diameter is 2 radii.'],
  ['Is a diameter also a chord?','Yes: it joins two points on the edge, and it goes through the centre',['No: a chord can never go through the centre','No: a diameter is curved'],'A chord is any straight line joining two points on the circle. The diameter is the longest chord, the one through the centre.'],
  ['What is the difference between an arc and a sector?','An arc is part of the edge; a sector is a slice of the inside',['They are the same','A sector is a straight line'],'An arc is a curved piece of the circumference. A sector is the slice between two radii and an arc.']])});
})();
