/* audit 7 Dec 2026: fixes for the units in packet maths-measure-shape-4 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Rainbow Fair measures (f-me, Years 5-6), charts (f-st, Years 2-6) and Picnic Party groups (f-gp, Reception to Year 2).
   Every unit: a lesson that teaches the method (for every kind of question the step asks) on a worked example of its own, then her TAP on a fresh
   question; a walk-through about THIS question whose first-miss part stops one step short of the answer; a short cue for the hint strip;
   and why-questions about this unit's own idea (spot-the-mistake questions plant exactly one error she can find from what is on screen). */
(function(){const T=TEACH;
const V=T.v,A=T.A,N=T.nums,str=T.strip,esc=T.esc;
/* speech: symbols and short units said as words, so a UK voice reads them naturally */
const SP=s=>str(s).replace(/\b0?(\d{1,2}):00\b/g,(m,h)=>`${+h<10?'oh ':''}${+h} hundred`).replace(/(\d) ?°C\b/g,'$1 degrees Celsius').replace(/\b1°/g,'1 degree').replace(/(\d)°/g,'$1 degrees')
 .replace(/(\d) ?cm²/g,'$1 square centimetres').replace(/(\d) ?cm³/g,'$1 cubic centimetres').replace(/(\d) ?m³/g,'$1 cubic metres').replace(/\bcm²/g,'square centimetres').replace(/\bcm³/g,'cubic centimetres').replace(/\bm³/g,'cubic metres')
 .replace(/(\d) ?ml\b/g,'$1 millilitres').replace(/ \(ml\)/g,'').replace(/(\d) ?km\b/g,'$1 kilometres').replace(/\bkm\b/g,'kilometres').replace(/(\d) ?cm\b/g,'$1 centimetres')
 .replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ \+ /g,' plus ').replace(/ − /g,' take away ').replace(/ = /g,' equals ')
 .replace(/\b1 (centimetre|kilometre|millilitre|litre|degree|square centimetre|cubic centimetre|cubic metre)s\b/g,'1 $1').replace(/\s+/g,' ').trim();
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:SP(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({reveal:true},o));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const upto=n=>Array.from({length:n},(_,i)=>i+1).join(', ');
const steps=(k,n)=>Array.from({length:n},(_,i)=>k*(i+1)).join(', ');
const ord=n=>{const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
const ln=it=>str(it.line),bg=it=>str(it.big);
const rnd=(a,c)=>a+Math.floor(Math.random()*(c-a+1));
const pickA=a=>a[Math.floor(Math.random()*a.length)];
const off=(v,d=1)=>v-d>0&&Math.random()<.5?v-d:v+d;
const mc=T.mcs;
/* pictures */
const dark=h=>`<div style="background:#1d2266;border-radius:16px;padding:8px;max-width:100%">${h}</div>`;
const sc=it=>it&&it.scene?dark(`<div class="fscene">${it.scene}</div>`):'';
const chips=a=>V.chips(a);
const SING={unicorns:'unicorn',bunnies:'bunny',kittens:'kitten',ducklings:'duckling',cupcakes:'cupcake',strawberries:'strawberry',stars:'star',gems:'gem'};
const nn=(n,pl)=>`${n} ${n===1?(SING[pl]||pl):pl}`;
const isAre=n=>n===1?'is':'are';
const anim=it=>(bg(it).match(/How many (?:more )?(\w+)\?/)||[])[1]||'';
/* the lesson's own example: a fresh question that is not her current question and not the intro's worked example */
const same=(a,c)=>!!a&&!!c&&str(JSON.stringify([a.big,a.line,a.scene,a.ans]))===str(JSON.stringify([c.big,c.line,c.scene,c.ans]));
const fresh=(key,ex,bad)=>{const cur=T.ladItem&&T.ladItem();const g=T.genFor(key);let e=ex;for(let i=0;i<80&&(!e||e.__why||(bad&&bad(e))||same(e,cur));i++){try{e=g()}catch(x){return null}}return e&&!e.__why&&!(bad&&bad(e))?e:null};
const tapOn=(ex,ask)=>{const ch=ex.ch||[];const opts=ch.map(c=>/<svg|<img/.test(String(c.h))?String(c.h):esc(str(c.h||c.s)));const ans=ch.findIndex(c=>String(c.v)===String(ex.ans));
 return{text:ask,say:SP(ex.line?'Your turn! '+str(ex.line):ask),html:`${sc(ex)}<div class="tv-big">${esc(str(ex.big||''))}</div>`,tap:{opts,ans,no:'Not that one. Use the steps you have just seen.'}}};
const L=(key,intro,walk,o={})=>exIn=>{const out=intro.map(x=>typeof x==='string'?b(x):x);const ex=fresh(key,exIn,o.avoid);if(!ex)return out;
 let w=[];try{w=walk(ex).filter(x=>!x.reveal)}catch(e){}out.push(...w);out.push(tapOn(ex,o.ask||'Your turn! Which is the answer?'));return out};
/* spot the mistake: exactly one step is wrong (later steps follow on from it), and she can find it from the steps and the picture shown */
const spot=(head,lines,bad,why,pic)=>({say:'Spot the mistake! Which step goes wrong first?',html:`${pic||''}<div style="font-size:22px;margin:8px 0">${esc(head)}</div><ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${lines.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`,opts:lines.map((_,i)=>'Step '+(i+1)),ans:bad,why});
const exOf=(key,ok)=>{const g=T.genFor(key);for(let i=0;i<80;i++){const e=g();if(e&&!e.__why&&(!ok||ok(e)))return e}return null};
const K=(w,n)=>`L:${w}:${n}`;
const fix=(key,spec)=>T.fix(key,spec);

/* =============================== MEASURES (f-me) =============================== */

/* ---------- Volume and capacity (Year 5) ---------- */
{const key=K('f-me','Volume and capacity');
 const CMP={'a teaspoon':['A teaspoon holds far less than a glass: just a tiny sip.','A teaspoon holds about 5 millilitres: a tiny amount.'],
  'a mug':['A mug is cup-sized. It holds about as much as a glass, or a little more.','A mug holds about 250 millilitres: a little more than a glass.'],
  'a fizzy drink can':['A can fits in your hand. It holds a bit more than a glass, but much less than a juice carton.','A can holds about 330 millilitres: about a third of a litre.'],
  'a big milk bottle':['A big milk bottle is a bit bigger than a juice carton, and much smaller than a bucket.','A big milk bottle holds about 2 litres: as much as two juice cartons.'],
  'a bucket':['A bucket is much bigger than a juice carton: you could pour lots of cartons into it. But it is much smaller than a bath.','A bucket holds about 10 litres: ten juice cartons.'],
  'a bath':['A bath is huge. It holds lots and lots of buckets of water.','A bath holds about 150 litres: a great many juice cartons.']};
 const cubes=it=>/cubes/.test(ln(it));
 const dims=it=>N(ln(it)).slice(-3);
 const walk=it=>{if(cubes(it)){const [l,w,h]=dims(it),lay=l*w,v=+A(it);return[b(`One layer is ${l} long and ${w} wide: ${l} × ${w} cubes cover the bottom.`),
   b(`There are ${h} layers, one for each centimetre high, and every layer is the same. So times the layer by ${h}. Do not add the three numbers: adding does not count the cubes.`),
   rv(`${l} × ${w} = ${lay}, and ${lay} × ${h} = ${v}. There are ${v} cubes.`)]}
  const o=(ln(it).match(/does (.+) hold/)||[])[1]||'';const c=CMP[o]||['Compare it with a glass and a juice carton.',''];
  return[b('Is it tiny, cup-sized, bucket-sized or bath-sized? Compare it with things you know: a glass holds about 200 ml, and a juice carton holds 1 litre.'),b(c[0]),rv(`So it holds about ${A(it)}. ${c[1]}`)]};
 fix(key,{lesson:L(key,[b('Volume is how much space something takes up. We can count it in cubes: find the cubes in one layer, then times by the number of layers.'),
   b('A box 3 cubes long, 2 wide and 4 high: one layer is 3 × 2 = 6 cubes. There are 4 layers: 6 × 4 = 24 cubes.',chips(['one layer: 3 × 2 = 6','4 layers: 6 × 4 = 24'])),
   b('Capacity is how much a container can hold. We measure it in millilitres (ml) and litres. 1 litre is 1000 ml.'),
   b('To estimate a capacity, compare with things you know. A glass holds about 200 ml. A juice carton holds 1 litre.',chips(['🥛 glass: about 200 ml','🧃 juice carton: 1 litre','1 litre = 1000 ml']))],walk,{avoid:e=>e.ans==='24'}),walk,
  cue:it=>cubes(it)?'Find the cubes in one layer, then times by the number of layers.':'Compare it with a glass (about 200 ml) and a juice carton (1 litre). Smaller, about the same, or much bigger?',
  why:[...mc([['Why do we times the cubes in one layer by the number of layers?','Every layer has the same number of cubes',['The top layer has the most cubes','Because we add the length, width and height'],'The layers are equal groups of cubes, and equal groups means times.'],
   ['Which is more: 1 litre or 300 ml?','1 litre, because 1 litre is 1000 ml',['300 ml, because 300 is bigger than 1','They are the same'],'Change them into the same unit first: 1 litre is 1000 ml, and 1000 ml is more than 300 ml.'],
   ['Which holds about 1 litre?','A juice carton',['A teaspoon','A bath'],'A teaspoon holds about 5 ml and a bath well over 100 litres. A juice carton holds 1 litre.']]),
   ()=>{const l=rnd(2,6),w=rnd(2,5),h=rnd(2,5),lay=l*w;const bad=pickA([0,2]);const lay2=bad===0?off(lay):lay;const v2=bad===2?off(lay2*h,h):lay2*h;
    return spot(`A box is built from 1-centimetre cubes: ${l} long, ${w} wide and ${h} high. How many cubes?`,[`One layer: ${l} × ${w} = ${lay2} cubes.`,`There are ${h} layers.`,`${lay2} × ${h} = ${v2} cubes.`],bad,`Step ${bad+1} should say ${bad===0?`${l} × ${w} = ${lay}`:`${lay} × ${h} = ${lay*h}`}. The box has ${lay*h} cubes.`)}]});}

/* ---------- Miles and kilometres (Year 6) ---------- */
{const key=K('f-me','Miles and kilometres');
 const toKm=it=>/how many kilometres/.test(ln(it));
 const walk=it=>{const n=N(bg(it))[0];if(toKm(it)){const lots=n/5;return[b('5 miles is about 8 km.'),
   b(`How many lots of 5 miles are in ${n} miles? ${n} ÷ 5 = ${lots}. Each lot is about 8 km, so times ${lots} by 8. A kilometre is shorter than a mile, so the answer must be more than ${n}.`),
   rv(`${lots} × 8 = ${A(it)}. ${n} miles is about ${A(it)} km.`)]}
  const lots=n/8;return[b('8 km is about 5 miles.'),
   b(`How many lots of 8 km are in ${n} km? ${n} ÷ 8 = ${lots}. Each lot is about 5 miles, so times ${lots} by 5. A mile is longer than a kilometre, so the answer must be less than ${n}.`),
   rv(`${lots} × 5 = ${A(it)}. ${n} km is about ${A(it)} miles.`)]};
 fix(key,{lesson:L(key,[b('5 miles is about 8 kilometres. To convert, count how many lots of 5 miles (or of 8 km) there are, then change each lot.'),
   b('Miles to km: 25 miles is 25 ÷ 5 = 5 lots of 5 miles. Each lot is about 8 km, so 5 × 8 = 40 km.',chips(['25 ÷ 5 = 5 lots','5 × 8 = 40 km'])),
   b('Km to miles: 32 km is 32 ÷ 8 = 4 lots of 8 km. Each lot is about 5 miles, so 4 × 5 = 20 miles.',chips(['32 ÷ 8 = 4 lots','4 × 5 = 20 miles'])),
   b('Check your answer: a kilometre is shorter than a mile, so there are always more kilometres than miles for the same distance.')],walk,{avoid:e=>[25,40,32,20].includes(N(bg(e))[0])}),walk,
  cue:it=>toKm(it)?'Count the lots of 5 miles. Each lot is about 8 km.':'Count the lots of 8 km. Each lot is about 5 miles.',
  why:[...mc([['Why is the number of kilometres bigger than the number of miles for the same distance?','A kilometre is shorter than a mile, so more of them fit',['A kilometre is longer than a mile','Kilometres are newer than miles'],'1 mile is about 1.6 km. Shorter steps mean you need more of them to go the same distance.'],
   ['To change 40 miles into kilometres, why do we work out 40 ÷ 5 first?','To find how many lots of 5 miles there are',['Because there are 5 km in a mile','To make the answer smaller'],'Each lot of 5 miles is about 8 km. 40 ÷ 5 = 8 lots, so 40 miles is about 8 × 8 = 64 km.']]),
   ()=>{const m=rnd(2,12)*5,k=m*8/5,lots=m/5;const bad=pickA([1,2]);const l2=bad===1?off(lots):lots,k2=bad===2?off(l2*8,8):l2*8;
    return spot(`About how many kilometres is ${m} miles?`,['5 miles is about 8 km.',`${m} ÷ 5 = ${l2} lots of 5 miles.`,`${l2} × 8 = ${k2}, so ${m} miles is about ${k2} km.`],bad,`Step ${bad+1} should say ${bad===1?`${m} ÷ 5 = ${lots}`:`${lots} × 8 = ${k}`}. ${m} miles is about ${k} km.`)}]});}

/* ---------- Area of triangles and parallelograms (Year 6) ---------- */
{const key=K('f-me','Area of triangles and parallelograms');
 const tri=it=>/triangle/.test(ln(it));
 const PIC=dark(`<svg viewBox="0 0 300 150" width="300" style="max-width:100%"><polygon points="20,130 200,130 270,30 90,30" fill="#4aa8ff" stroke="#fff" stroke-width="3"/><line x1="90" y1="30" x2="90" y2="130" stroke="#ffe48a" stroke-width="4" stroke-dasharray="8 6"/><rect x="90" y="112" width="18" height="18" fill="none" stroke="#ffe48a" stroke-width="3"/><text x="110" y="148" fill="#fff" font-size="16" text-anchor="middle">base</text><text x="96" y="85" fill="#ffe48a" font-size="16">height</text><text x="232" y="96" fill="#ff8fc0" font-size="15">slanted side</text></svg>`);
 const walk=it=>{const [B,H]=N(ln(it));const a=+N(A(it))[0];if(tri(it))return[b('A triangle is half of a parallelogram with the same base and height.'),
   b(`First the parallelogram: base × height = ${B} × ${H}. Then halve it, because the triangle is only half. Forgetting to halve is the usual mistake.`),
   rv(`${B} × ${H} = ${B*H}, and half of ${B*H} is ${a}. The area is ${A(it)}.`)];
  return[b('Cut the slanted end off and slide it to the other side: it makes a rectangle with the same base and height.'),
   b(`So the area is base × height: ${B} × ${H}. Use the straight-up height, and do not halve: halving is only for triangles.`),
   rv(`${B} × ${H} = ${a}. The area is ${A(it)}.`)]};
 fix(key,{lesson:L(key,[b('The height of a parallelogram or a triangle is the straight-up distance from the base, at a right angle to it. It is not the slanted side.',PIC),
   b('A parallelogram can be cut and slid into a rectangle with the same base and height. So its area is base × height.'),
   b('Two copies of a triangle fit together to make a parallelogram with the same base and height. So the triangle is half: base × height ÷ 2.'),
   b('Example: base 6 cm and height 5 cm. Parallelogram: 6 × 5 = 30 cm². Triangle: half of 30 = 15 cm².',chips(['parallelogram: 6 × 5 = 30 cm²','triangle: 30 ÷ 2 = 15 cm²']))],walk,{avoid:e=>{const [B,H]=N(ln(e));return B*H===30}}),walk,
  cue:it=>tri(it)?'Base × height, then halve: a triangle is half of a parallelogram.':'Base × the straight-up height. Do not use the slanted side.',
  why:[...mc([['Why do we halve base × height for a triangle?','Two copies of the triangle make a parallelogram with the same base and height',['Because a triangle has 3 sides, not 4','Because the height is always half the base'],'Two matching triangles fit together into a parallelogram. The parallelogram is base × height, so one triangle is half of it.'],
   ['Why can we use base × height for a parallelogram?','Cutting off the slanted end and sliding it across makes a rectangle',['Because all its sides are the same length','Because the slanted side is the height'],'The rectangle has the same base and the same height, and its area is base × height.'],
   ['Which length is the height of a parallelogram?','The straight-up distance, at a right angle to the base',['The slanted side','The longest side'],'The height is measured at a right angle to the base. The slanted side is longer than the height.']]),
   ()=>{let B,H;do{B=rnd(2,14);H=rnd(2,12)}while((B*H)%2);const p=B*H,t=p/2;const bad=pickA([1,2]);const p2=bad===1?off(p,2):p,t2=bad===2?off(p2/2):p2/2;
    return spot(`A triangle has a base of ${B} cm and a height of ${H} cm. What is its area?`,['A triangle is half of a parallelogram with the same base and height.',`${B} × ${H} = ${p2}.`,`Half of ${p2} is ${t2}, so the area is ${t2} cm².`],bad,`Step ${bad+1} should say ${bad===1?`${B} × ${H} = ${p}`:`half of ${p} is ${t}`}. The area is ${t} cm².`)}]});}

/* ---------- Volume of cuboids (Year 6) ---------- */
{const key=K('f-me','Volume of cuboids');
 const walk=it=>{const [l,w,h]=N(bg(it));const v=l*w*h;return[b(`Bottom layer: length × width = ${l} × ${w}. That is how many cubes cover the bottom.`),
   b(`The height is ${h}, so there are ${h} equal layers: times the bottom layer by ${h}. Times, do not add: adding the sides does not count the cubes.`),
   rv(`${l} × ${w} = ${l*w}, and ${l*w} × ${h} = ${v}. The volume is ${A(it)}.`)]};
 fix(key,{lesson:L(key,[b('Volume counts how many cubes fit inside. A cube 1 cm long, 1 cm wide and 1 cm high is 1 cubic centimetre, written 1 cm³. With metres, it is cubic metres, m³.'),
   b('Volume of a cuboid = length × width × height. Find the bottom layer first (length × width), then times by the height: the number of layers.'),
   b('Example: 5 cm long, 3 cm wide, 2 cm high. Bottom layer: 5 × 3 = 15 cubes. 2 layers: 15 × 2 = 30 cm³.',chips(['5 × 3 = 15','15 × 2 = 30 cm³']))],walk,{avoid:e=>/^30 /.test(A(e))}),walk,
  cue:'Bottom layer first: length × width. Then times by the height.',
  why:[...mc([['Why is volume measured in cm³?','It counts cubes that are 1 cm long, 1 cm wide and 1 cm high',['It counts the squares on one face','It measures the distance round the edge'],'Each 1 cm cube is one cubic centimetre, so the number of cubes is the volume in cm³.'],
   ['Why do we times the bottom layer by the height?','The height tells us how many equal layers there are',['The height is always the biggest number','To find the area of the top'],'Each layer has the same number of cubes as the bottom one, and the height says how many layers there are.']]),
   ()=>{const l=rnd(2,12),w=rnd(2,9),h=rnd(2,9),lay=l*w;const bad=pickA([0,2]);const lay2=bad===0?off(lay):lay,v2=bad===2?off(lay2*h,h):lay2*h;
    return spot(`A cuboid is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume?`,[`Bottom layer: ${l} × ${w} = ${lay2}.`,`There are ${h} layers.`,`${lay2} × ${h} = ${v2}, so the volume is ${v2} cm³.`],bad,`Step ${bad+1} should say ${bad===0?`${l} × ${w} = ${lay}`:`${lay} × ${h} = ${lay*h}`}. The volume is ${lay*h} cm³.`)}]});}

/* ---------- Same area, different perimeter (Year 6) ---------- */
{const key=K('f-me','Same area, different perimeter');
 const cmp=it=>/Which one/.test(ln(it));
 const walk=it=>{const n=N(ln(it));if(cmp(it)){const [Ar,a,c,d,e]=n;const pa=2*(a+c),pd=2*(d+e);return[b(`Both rectangles have an area of ${Ar} cm². That does not mean their perimeters are the same.`,sc(it)),
   b(`Add the four sides of each one: ${a} + ${c} + ${a} + ${c}, and ${d} + ${e} + ${d} + ${e}. Which total is bigger?`),
   rv(`${a} cm by ${c} cm: ${pa} cm. ${d} cm by ${e} cm: ${pd} cm. So ${A(it)} has the longer perimeter: the longer, thinner rectangle goes further round.`)]}
  const [Ar,a,c]=n;return[b(`The four sides are ${a}, ${c}, ${a} and ${c} cm. Perimeter means add all four.`,sc(it)),
   b(`One length and one width: ${a} + ${c}. There are two of each, so double it. Do not multiply ${a} × ${c}: that gives the area, not the perimeter.`),
   rv(`${a} + ${c} = ${a+c}, and 2 × ${a+c} = ${2*(a+c)}. The perimeter is ${A(it)}.`)]};
 fix(key,{lesson:L(key,[b('Area is the space inside a shape: count the squares, or length × width. Perimeter is the distance round the edge: add all four sides.'),
   b('Rectangles with the same area can have different perimeters. Area 12 cm²: 3 cm by 4 cm has perimeter 3 + 4 + 3 + 4 = 14 cm. 2 cm by 6 cm has perimeter 2 + 6 + 2 + 6 = 16 cm.',chips(['3 by 4: 14 cm','2 by 6: 16 cm','both 12 cm²'])),
   b('The long, thin rectangle has the longer perimeter. The closer a rectangle is to a square, the shorter its perimeter.')],walk,{avoid:e=>N(ln(e))[0]===12}),walk,
  cue:it=>cmp(it)?'Work out each perimeter: add all four sides. Then compare.':'Perimeter: add all four sides, two lengths and two widths. Do not multiply.',
  why:[...mc([['Can two rectangles with the same area have different perimeters?','Yes: 1 cm by 12 cm and 3 cm by 4 cm both have area 12 cm², but perimeters 26 cm and 14 cm',['No: the same area always means the same perimeter','Only if one of them is a square'],'Area counts the squares inside; perimeter goes round the edge. A long, thin shape has more edge.'],
   ['Which rectangle with an area of 16 cm² has the shortest perimeter?','4 cm by 4 cm, the square',['1 cm by 16 cm','2 cm by 8 cm'],'Perimeters: 4 by 4 is 16 cm, 2 by 8 is 20 cm, 1 by 16 is 34 cm. The square is shortest.'],
   ['Why do we add, not multiply, to find a perimeter?','Perimeter is the distance round the edge, so we add the sides',['Multiplying only works for squares','Adding gives the area'],'Walking round a shape, you go along each side once. Multiplying length × width gives the area instead.']]),
   ()=>{const Ar=pickA([12,16,18,20,24,36]);const P=[];for(let i=1;i*i<=Ar;i++)if(Ar%i===0)P.push([i,Ar/i]);const [a,c]=pickA(P);const s=a+c,p=2*s;const bad=pickA([1,2]);const s2=bad===1?off(s):s,p2=bad===2?off(2*s2,2):2*s2;
    return spot(`A rectangle with an area of ${Ar} cm² is ${a} cm by ${c} cm. What is its perimeter?`,[`The sides are ${a}, ${c}, ${a} and ${c} cm.`,`${a} + ${c} = ${s2}.`,`2 × ${s2} = ${p2}, so the perimeter is ${p2} cm.`],bad,`Step ${bad+1} should say ${bad===1?`${a} + ${c} = ${s}`:`2 × ${s} = ${p}`}. The perimeter is ${p} cm.`)}]});}

/* =============================== CHARTS (f-st) =============================== */
const TALLY=n=>`<span style="font:700 34px monospace;letter-spacing:2px;color:#fff">${'<span class="t5">||||</span>'.repeat(Math.floor(n/5))}${'<span class="t1">|</span>'.repeat(n%5)}</span>`;

/* ---------- Tally charts (Year 2) ---------- */
{const key=K('f-st','Tally charts');
 const walk=it=>{const n=+A(it),g=Math.floor(n/5),r=n%5,an=anim(it);
  return[b(`Find the row for the ${an}.`,sc(it)),
   b(g===1&&!r?'This row is one gate. Count every line in it, and do not forget the line across.':g?'A gate is 4 lines standing up and 1 across. Count the gates in fives first, then count on the single lines one at a time.':'There are no gates in this row. Touch each single line once and count.'),
   rv(`${g?`${steps(5,g)}${r?`, then ${Array.from({length:r},(_,i)=>g*5+i+1).join(', ')}`:''}`:upto(n)}. There are ${n} ${an}.`)]};
 fix(key,{lesson:L(key,[b('In a tally, each line is 1. The fifth line goes across the other four to make a gate of 5.',dark(TALLY(5))),
   b('Count the gates in fives, then count on the single lines. Two gates and 3 lines: 5, 10, then 11, 12, 13. That is 13.',dark(TALLY(13)))],walk,{avoid:e=>e.ans==='13'}),walk,
  cue:it=>`Find the ${anim(it)} row. Count the gates in fives, then count on the single lines.`,
  why:mc([['In a tally, why is the fifth line drawn across the other four?','It makes a gate of 5, so we can count in fives',['It means stop counting','It is a mistake'],'Gates of five are quick to count: 5, 10, 15, then the single lines.'],
   ['How many does one gate show?','5: four lines and one across',['4: count the lines standing up','1: it is one gate'],'The line across counts too: 4 + 1 = 5.'],
   ['Why do we count the gates first?','Each gate is 5, so we can count in fives and then count on',['The gates are at the end of the row','The single lines do not count'],'Counting in fives is quicker than counting every line one by one.']])});}

/* ---------- Pictograms (Year 2) ---------- */
{const key=K('f-st','Pictograms');
 const walk=it=>{const n=+A(it),an=anim(it);return[b(`Find the row for the ${an}.`,sc(it)),
   b('Touch each picture in that row once and say one number for each. Do not skip one or count one twice.'),
   rv(`${upto(n)}. There ${isAre(n)} ${nn(n,an)}.`)]};
 fix(key,{lesson:L(key,[b('A pictogram shows things as pictures. Here each picture is 1 thing.'),
   b('Find the row, then touch each picture once as you count. 1, 2, 3, 4, 5: there are 5 bunnies.',V.emo('🐰',5,{stage:1}))],walk,{avoid:e=>e.ans==='5'}),walk,
  cue:it=>`Find the ${anim(it)} row. Touch each picture once as you count.`,
  why:mc([['Why do we touch each picture once as we count?','So we do not miss one or count one twice',['To make the pictures bigger','So the pictures do not move'],'Touching each picture once keeps the count right.'],
   ['How can you tell which row has the most?','It is the row with the most pictures',['It is always the top row','It is the row with the biggest animal'],'Each picture is 1, so more pictures means more.'],
   ['Each picture is 1. A row has 4 pictures. How many does it show?','4',['1','5'],'One picture for each thing: 4 pictures show 4.']])});}

/* ---------- Pictograms where one picture is 2, 5 or 10 (Year 2) ---------- */
{const key=K('f-st','Pictograms where one picture is 2, 5 or 10');
 const kOf=it=>N(ln(it))[0];
 const walk=it=>{const k=kOf(it),n=+A(it),p=Math.round(n/k),an=anim(it);return[b(`Read the key first: one picture means ${k}.`,sc(it)),
   b(`Find the ${an} row and count its pictures. Then count in ${k}s, saying one number for each picture. Do not just count the pictures: each one is worth ${k}.`),
   rv(`${p} picture${p===1?'':'s'}: ${steps(k,p)}. There are ${n} ${an}.`)]};
 fix(key,{lesson:L(key,[b('Always read the key first. It tells you what one picture is worth.'),
   b('If one picture is worth 5, count in 5s, one number for each picture. 3 pictures: 5, 10, 15. So 3 pictures are worth 15.',chips(['1 picture = 5','3 pictures: 5, 10, 15']))],walk,{avoid:e=>e.ans==='15'}),walk,
  cue:it=>`Read the key: one picture is ${kOf(it)}. Count in ${kOf(it)}s, one number for each picture.`,
  why:mc([['Why must you read the key on a pictogram?','One picture might stand for more than one',['The key shows the colours','It tells you the title'],'If one picture is 5, three pictures are 15, not 3.'],
   ['One picture means 2. Why do we count in 2s?','Each picture is worth 2',['Because there are 2 rows','Because 2 is the smallest number'],'Every picture stands for 2 things, so each picture adds 2 more.'],
   ['One picture means 10. A row has 4 pictures. How many does it show?','40: 10, 20, 30, 40',['4: one for each picture','14: 10 and 4 more'],'Count in tens, one ten for each picture: 10, 20, 30, 40.']])});}

/* ---------- Block diagrams (Year 2) ---------- */
{const key=K('f-st','Block diagrams');
 const walk=it=>{const n=+A(it),an=anim(it);return[b(`Find the column for the ${an}.`,sc(it)),
   b('Go to the top block of that column and look straight across to the numbers on the side. Or count the blocks from the bottom, one number for each block.'),
   rv(`The top block lines up with ${n}. There ${isAre(n)} ${nn(n,an)}.`)]};
 fix(key,{lesson:L(key,[b('In a block diagram, each block is 1. The blocks stand in columns, one column for each kind of animal.'),
   b('To read a column, count the blocks from the bottom. Or go to the top block and look straight across to the numbers. Here the top block lines up with 4, so there are 4.',`<div style="display:flex;flex-direction:column-reverse;gap:4px;align-items:center">${'<span style="width:44px;height:30px;background:#7cd6ff;border:2px solid #fff;border-radius:4px;display:block"></span>'.repeat(4)}</div>`)],walk,{avoid:e=>e.ans==='4'}),walk,
  cue:it=>`Find the ${anim(it)} column. Go to the top block, then look across to the numbers.`,
  why:mc([['Why can you read across from the top block?','Each block is 1, so the top block lines up with how many there are',['The top block is always the biggest','The numbers are the names of the animals'],'The blocks start at 0 and go up one at a time, so the top one lines up with the total.'],
   ['One column has 6 blocks and another has 4. Which shows more?','The one with 6 blocks: it is taller',['The one with 4 blocks','They show the same'],'Each block is 1, so the taller column shows more.'],
   ['In a block diagram, what does one block stand for?','1 thing',['10 things','The name of the column'],'Each block is one thing, so counting the blocks gives the number.']])});}

/* ---------- How many more? (Year 2) ---------- */
{const key=K('f-st','How many more?');
 const walk=it=>{const [a,c]=N(it.help);const an=(bg(it).match(/more (\w+)/)||[])[1]||'',bn=(ln(it).match(/than (\w+)/)||[])[1]||'';const d=a-c;
  return[b(`Read both columns: how many ${an}, and how many ${bn}?`,sc(it)),
   b('How many more means the difference. Count up from the smaller number to the bigger one, one jump at a time, and count the jumps. Or take the smaller number away from the bigger one.'),
   rv(`${cap(nn(a,an))} and ${nn(c,bn)}. Count up from ${c}: ${Array.from({length:d},(_,i)=>c+i+1).join(', ')}. That is ${d} jump${d===1?'':'s'}, so ${a} − ${c} = ${d}. There ${isAre(d)} ${d} more ${d===1?(SING[an]||an):an}.`)]};
 fix(key,{lesson:L(key,[b('"How many more" means find the difference between two numbers.'),
   b('8 bunnies and 5 kittens. Count up from 5 to 8: 6, 7, 8. That is 3 jumps, so there are 3 more bunnies. 8 − 5 = 3.',V.nl(4,9,[[5,6],[6,7],[7,8]],{marks:[5]}))],walk,{avoid:e=>e.ans==='3'}),walk,
  cue:'Read both columns. Then count up from the smaller number to the bigger one.',
  why:mc([['Why do we count up from the smaller number to find how many more?','The jumps show the extra that the bigger one has',['To find how many there are altogether','Because the smaller number is the answer'],'The difference is the gap between the two numbers. Counting the jumps across the gap finds it.'],
   ['How many more is 7 than 4?','3: count up 5, 6, 7',['11: 7 + 4','4: the smaller number'],'From 4, count 5, 6, 7: that is 3 jumps.'],
   ['Which sum finds how many more 9 is than 6?','9 − 6',['9 + 6','6 + 9'],'Take the smaller number away from the bigger one: 9 − 6 = 3.']])});}

/* ---------- Bar charts (Year 3) ---------- */
{const key=K('f-st','Bar charts');
 const stOf=it=>N(ln(it)).pop();
 const walk=it=>{const st=stOf(it),n=+A(it),k=Math.round(n/st),an=anim(it);return[b(`Look at the numbers on the side first: they go up in ${st}s.`,sc(it)),
   b(`Go to the top of the ${an} bar, then straight across to the numbers. Count the lines above 0 in ${st}s until you reach the top of the bar.`),
   rv(`It reaches the ${ord(k)} line above 0: ${steps(st,k)}. There ${isAre(n)} ${nn(n,an)}.`)]};
 fix(key,{lesson:L(key,[b('First check what the numbers on the side go up in. It might be 2s, 5s or 10s, not 1s.'),
   b('Then go to the top of the bar and straight across to the numbers. Here they go up in 5s, and the bar reaches the 4th line above 0: 5, 10, 15, 20. So it shows 20.',chips(['scale: 5s','4th line: 5, 10, 15, 20']))],walk,{avoid:e=>e.ans==='20'}),walk,
  cue:it=>`The numbers go up in ${stOf(it)}s. Go to the top of the ${anim(it)} bar, then straight across.`,
  why:[...mc([['On a bar chart, why do you go across from the top of the bar to the scale?','The number it lines up with is how many the bar shows',['To find the name of the bar','Because all the bars are the same'],'The top of the bar lines up with a number on the scale: that is its value.'],
   ['Why must you check what the numbers go up in?','Each line might be worth 2, 5 or 10, not 1',['To find the tallest bar','Because the numbers always go up in 1s'],'If the lines go up in 5s, a bar 3 lines high shows 15, not 3.']]),
   ()=>{const ex=exOf(key);const st=stOf(ex),n=+A(ex),k=n/st,an=anim(ex);const bad=pickA([0,1,2]);const st2=bad===0?(st===10?5:st*2):st,k2=bad===1?off(k):k,n2=bad===2?off(k2*st2,st2):k2*st2;
    return spot(`How many ${an}?`,[`The numbers go up in ${st2}s.`,`The ${an} bar reaches the ${ord(k2)} line above 0.`,`${k2} lot${k2===1?'':'s'} of ${st2} is ${n2}. There are ${n2} ${an}.`],bad,
     `Step ${bad+1} is wrong. The numbers go up in ${st}s and the bar reaches the ${ord(k)} line: ${k} lot${k===1?'':'s'} of ${st} is ${n}.`,sc(ex))}]});}

/* ---------- Tables (Year 3) ---------- */
{const key=K('f-st','Tables');
 const parse=it=>({rows:[...String(it.scene).matchAll(/<tr><td>(\w+)<\/td><td>(\d+)<\/td><td>(\d+)<\/td><\/tr>/g)].map(m=>[m[1],+m[2],+m[3]]),hd:[...String(it.scene).matchAll(/<th>(\w+)<\/th>/g)].map(m=>m[1])});
 const kind=it=>/altogether/.test(bg(it))?1:/^Most/.test(bg(it))?2:0;
 const walk=it=>{const {rows,hd}=parse(it),k=kind(it),B=bg(it);
  if(k===2){const col=(B.match(/^Most: (\w+)\?/)||[])[1]||hd[1];const c=hd.indexOf(col);const mx=Math.max(...rows.map(r=>r[c]));
   return[b(`Look down the ${col} column. Read the number for each class.`,sc(it)),b('Find the biggest number in that column. Then look along its row to the class name.'),
    rv(`${rows.map(r=>`${r[0]}: ${r[c]}`).join('. ')}. The biggest is ${mx}, so ${A(it)} has the most.`)]}
  const rn=B.split(/[: ]/)[0];const r=rows.find(x=>x[0]===rn)||[rn,0,0];
  if(k===1)return[b(`Find the ${rn} row.`,sc(it)),b(`Read both numbers along it: one under ${hd[1]} and one under ${hd[2]}. Altogether means add them.`),
   rv(`${r[1]} + ${r[2]} = ${A(it)}. There are ${A(it)} children in ${rn} class altogether.`)];
  const col=(B.match(/: (\w+)\?/)||[])[1]||'';const c=hd.indexOf(col);
  return[b(`Find the ${rn} row first.`,sc(it)),b(`Now go along the ${rn} row until you are under ${col}. Read the number where the row and the column meet.`),
   rv(`The ${rn} row and the ${col} column meet at ${r[c]}. The answer is ${A(it)}.`)]};
 fix(key,{lesson:L(key,[b('A table has rows going across and columns going down. To read it, find the row, then go along to the column. Where they meet is the answer.'),
   b('Badgers row, Dogs column: they meet at 8.',V.table([['Class','Cats','Dogs'],['Owls','4','9'],['Badgers','6','8']],{head:1})),
   b('"Altogether" means add the numbers along a row: Badgers has 6 + 8 = 14. "The most" means look down a column for the biggest number: in the Dogs column, 9 is the biggest, so Owls.')],walk,{avoid:e=>['8','14','Owls'].includes(e.ans)}),walk,
  cue:it=>{const B=bg(it),k=kind(it);if(k===2)return`Look down the ${(B.match(/^Most: (\w+)\?/)||[])[1]} column for the biggest number.`;const rn=B.split(/[: ]/)[0];return k===1?`Find the ${rn} row and add its two numbers.`:`Find the ${rn} row, then go along to the ${(B.match(/: (\w+)\?/)||[])[1]} column.`},
  why:[...mc([['Why do you find the row first and then go along to the column?','The answer is where the row and the column meet',['The biggest number is always the answer','The column names are the answers'],'Each number belongs to one row and one column. Find both, and read where they cross.'],
   ['In a table, which way does a row go?','Across, from left to right',['Down, from top to bottom','Round in a circle'],'Rows go across, like a row of seats. Columns go down.']]),
   ()=>{const ex=exOf(key,e=>kind(e)===1);const {rows}=parse(ex);const rn=bg(ex).split(' ')[0];const r=rows.find(x=>x[0]===rn);const bad=pickA([1,2]);const x2=bad===1?off(r[1]):r[1],s2=bad===2?off(x2+r[2]):x2+r[2];
    return spot(`How many children are in ${rn} class altogether?`,[`Find the ${rn} row.`,`Read along it: ${x2} and ${r[2]}.`,`${x2} + ${r[2]} = ${s2}.`],bad,`Step ${bad+1} is wrong. The ${rn} row says ${r[1]} and ${r[2]}, and ${r[1]} + ${r[2]} = ${r[1]+r[2]}.`,sc(ex))}]});}

/* ---------- Bar chart problems (Year 4) ---------- */
{const key=K('f-st','Bar chart problems');
 const DAYL=['Mon','Tue','Wed','Thu','Fri'],DAYW=['Monday','Tuesday','Wednesday','Thursday','Friday'];
 const bars=it=>[...String(it.scene).matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="36" height="([\d.]+)" fill="#4aa8ff"/g)].map(m=>Math.round(+m[2]*5/24));
 const info=it=>{const ds=(bg(it).match(/(Mon|Tue|Wed|Thu|Fri)/g)||[]).map(d=>DAYL.indexOf(d));const v=bars(it);return{v:ds.map(i=>v[i]),w:ds.map(i=>DAYW[i]),diff:/difference/.test(bg(it))}};
 const walk=it=>{const {v,w,diff}=info(it);const hi=v[0]>=v[1]?0:1,lo=1-hi;
  return[b(`The scale goes up in 5s. Find the ${w[0]} bar and the ${w[1]} bar, and go straight across from the top of each to the scale.`,sc(it)),
   b(diff?'How many more means the difference: take the smaller number away from the bigger one.':'Altogether means add the two numbers.'),
   rv(diff?`${w[hi]} is ${v[hi]} and ${w[lo]} is ${v[lo]}. ${v[hi]} − ${v[lo]} = ${A(it)}. ${w[hi]} sold ${A(it)} more.`:`${w[0]} is ${v[0]} and ${w[1]} is ${v[1]}. ${v[0]} + ${v[1]} = ${A(it)}. That is ${A(it)} ice creams altogether.`)]};
 fix(key,{lesson:L(key,[b('First read each bar carefully against the scale. Then decide what the question wants.'),
   b('"Altogether" means add. "How many more" or "the difference" means take the smaller number away from the bigger one.'),
   b('Example: Monday 25 and Tuesday 40. Altogether: 25 + 40 = 65. How many more on Tuesday: 40 − 25 = 15.',chips(['altogether: 25 + 40 = 65','how many more: 40 − 25 = 15']))],walk,{avoid:e=>['65','15'].includes(e.ans)}),walk,
  cue:it=>info(it).diff?'Read both bars on the scale, then take the smaller away from the bigger.':'Read both bars on the scale, then add them.',
  why:[...mc([['Friday sold more ice creams than Monday. To find how many more, what do you do?','Take Monday\'s number away from Friday\'s',['Add the two numbers','Take Friday\'s number away from Monday\'s'],'How many more is the difference: the bigger number take away the smaller one.'],
   ['Why must you read the scale before reading a bar?','Each line can be worth more than 1, like 5',['To see which bar is the tallest','The scale shows the days'],'If each line is 5, a bar 4 lines high shows 20, not 4.']]),
   ()=>{const ex=exOf(key);const {v,w}=info(ex);const bad=pickA([0,1,2]);const a2=bad===0?off(v[0],5):v[0],c2=bad===1?off(v[1],5):v[1],s2=bad===2?off(a2+c2,5):a2+c2;
    return spot(`How many ice creams were sold on ${w[0]} and ${w[1]} altogether?`,[`${w[0]} is ${a2}.`,`${w[1]} is ${c2}.`,`${a2} + ${c2} = ${s2}.`],bad,`Step ${bad+1} is wrong. ${w[0]} is ${v[0]} and ${w[1]} is ${v[1]}, so the total is ${v[0]+v[1]}.`,sc(ex))}]});}

/* ---------- Line graphs (Year 5) ---------- */
{const key=K('f-st','Line graphs');
 const H=[6,8,10,12,14,16,18];
 const vals=it=>{const pts=(String(it.scene).match(/<polyline points="([^"]+)"/)||[])[1];return pts?pts.split(' ').map(p=>Math.round((220-+p.split(',')[1])/10)):[]};
 const warm=it=>/warmest/.test(ln(it));
 const tOf=it=>(bg(it).match(/(\d\d:00)/)||[])[1]||'';
 const walk=it=>{const V2=vals(it);if(warm(it)){const m=Math.max(...V2);return[b('The warmest time is the highest point on the line.',sc(it)),
   b('Find the highest dot. Then go straight down from it to the time along the bottom.'),
   rv(`The highest dot is at ${m} °C. Straight down from it is ${A(it)}, so it was warmest at ${A(it)}.`)]}
  const t=tOf(it),v=V2[H.indexOf(parseInt(t,10))];
  return[b(`Find ${t} along the bottom. Go straight up to the dot on the line.`,sc(it)),
   b('Now go straight across to the scale. The labels go up in 2s, and there is a line for every degree, so a line between two labels is 1 more than the label below it.'),
   rv(v%2?`The dot is on the line just above the ${v-1} °C label: ${v-1} + 1 = ${v}. It was ${v} °C.`:`The dot is level with the ${v} °C label. It was ${v} °C.`,'',{say:`${v%2?`The dot is on the line just above the ${v-1} degrees label: ${v-1} plus 1 equals ${v}. `:`The dot is level with the ${v} degrees label. `}It was ${A(it)}.`})]};
 fix(key,{lesson:L(key,[b('A line graph shows how something changes over time. Here it is the temperature in a garden through the day.'),
   b('To read it, go up from the time to the dot on the line, then straight across to the scale. Check the scale first: here the labels go up in 2s, with a line for every degree.'),
   b('Example: on another day, the dot at 10:00 is one line above the 14 °C label, so it was 15 °C.'),
   b('The warmest time is the highest dot. Go straight down from it to read the time.')],walk,{avoid:e=>e.ans==='15'}),walk,
  cue:it=>warm(it)?'Find the highest dot, then go straight down to the time.':`Go up from ${tOf(it)} to the dot, then across to the scale. The labels go up in 2s.`,
  why:[...mc([['Why do we go straight up from the time, then straight across?','So we read the temperature at exactly that time',['To find the warmest time of the day','Because the line always goes up'],'Going straight up keeps us on that time; going straight across lines the dot up with its number on the scale.'],
   ['The labels go up in 2s, with a line for every degree. A dot is one line above the 8 °C label. What does it show?','9 °C',['10 °C','8 °C'],'Each line is 1 degree, so one line above 8 °C is 9 °C.'],
   ['On this graph, how do you find the warmest time?','Find the highest dot and go straight down to the time',['Find the last dot on the right','Find the lowest dot'],'Higher on the graph means a higher temperature, so the highest dot is the warmest.']]),
   ()=>{const ex=exOf(key,e=>!warm(e));const t=tOf(ex),v=vals(ex)[H.indexOf(parseInt(t,10))];const bad=pickA([1,2]);const v1=bad===1?off(v,2):v,v2=bad===2?off(v1,2):v1;
    return spot(`What was the temperature at ${t}?`,[`Find ${t} along the bottom and go straight up to the dot.`,`Go straight across: the dot is level with ${v1} °C.`,`So at ${t} it was ${v2} °C.`],bad,`Step ${bad+1} is wrong. The dot at ${t} is level with ${v} °C, so it was ${v} °C.`,sc(ex))}]});}

/* ---------- Pie charts (Year 6) ---------- */
{const key=K('f-st','Pie charts');
 const FW={2:'one half',3:'one third',4:'one quarter',6:'one sixth',8:'one eighth',12:'one twelfth'};
 const half=it=>/Half/.test(ln(it));
 const walk=it=>{const n=N(ln(it)),tot=n[0];if(half(it))return[b(`The whole pie stands for all ${tot} children.`),b('Half of the circle is half of the children: divide the total by 2.'),rv(`${tot} ÷ 2 = ${A(it)}. Half is ${A(it)} children.`)];
  const deg=n[1],p=360/deg;return[b(`The whole circle is 360° and stands for all ${tot} children.`,sc(it)),
   b(`How many ${deg}° slices fit in 360°? 360 ÷ ${deg} = ${p}, so the slice is ${FW[p]} of the pie. Now find ${FW[p]} of ${tot}: divide ${tot} by ${p}.`),
   rv(`${tot} ÷ ${p} = ${A(it)}. The pink slice is ${A(it)} children.`)]};
 fix(key,{lesson:L(key,[b('A pie chart is a circle cut into slices. The whole circle, 360°, stands for everyone.'),
   b('To find how many a slice shows: work out what fraction of 360° the slice is, then find that fraction of the total.'),
   b('Example: a 90° slice. 360 ÷ 90 = 4, so it is one quarter of the pie. If the pie shows 40 children, one quarter is 40 ÷ 4 = 10 children.',chips(['360 ÷ 90 = 4: one quarter','40 ÷ 4 = 10']))],walk,{avoid:e=>e.ans==='10'}),walk,
  cue:it=>half(it)?'Half the pie is half of the total.':`How many ${N(ln(it))[1]}° slices fit in 360°? Find that fraction of ${N(ln(it))[0]}.`,
  why:[...mc([['Why do we compare the angle of a slice with 360°?','The whole circle is 360°, and it stands for everyone',['Because every slice is 360°','Because 360 is the number of children'],'A slice\'s share of 360° is its share of the total.'],
   ['A pie chart shows 60 children. A slice is 180°. How many children is it?','30, because 180° is half the circle',['180, the same as the angle','120, because 180 − 60 = 120'],'180° is half of 360°, so the slice is half of 60: 30 children.']]),
   ()=>{const ex=exOf(key,e=>!half(e));const [tot,deg]=N(ln(ex));const p=360/deg,n=tot/p;const nb=off(n);
    return spot(`A pie chart shows ${tot} children. The pink slice is ${deg}°. How many children is that?`,[`The whole circle, 360°, stands for ${tot} children.`,`360 ÷ ${deg} = ${p}, so the slice is ${FW[p]} of the pie.`,`${tot} ÷ ${p} = ${nb} children.`],2,`Step 3 should say ${tot} ÷ ${p} = ${n}. The slice is ${n} children.`)}]});}

/* ---------- The mean (Year 6) ---------- */
{const key=K('f-st','The mean');
 const walk=it=>{const v=N(bg(it)),s=v.reduce((a,c)=>a+c,0),k=v.length;return[b(`First add all the numbers: ${v.join(' + ')}.`),
   b(`There are ${k} numbers, so share the total out equally: divide it by ${k}.`),
   rv(`${v.join(' + ')} = ${s}, and ${s} ÷ ${k} = ${A(it)}. The mean is ${A(it)}.`)]};
 fix(key,{lesson:L(key,[b('The mean shares everything out equally. Add all the numbers, then divide the total by how many numbers there are.'),
   b('Example: the mean of 2, 9 and 4. Add: 2 + 9 + 4 = 15. There are 3 numbers: 15 ÷ 3 = 5. The mean is 5.',chips(['add: 15','how many: 3','15 ÷ 3 = 5'])),
   b('Check: the mean is always between the smallest and the biggest number.')],walk,{avoid:e=>e.ans==='5'}),walk,
  cue:'Add all the numbers, then divide the total by how many numbers there are.',
  why:[...mc([['Why do we divide by how many numbers there are to find the mean?','We are sharing the total out equally between them',['To make the answer smaller','Because the mean is always the middle number'],'The mean is what each would get if the total were shared out fairly.'],
   ['Can the mean be a number that is not in the list?','Yes: the mean of 1, 2 and 6 is 3',['No, it must be one of the numbers','No, it must be the middle number'],'1 + 2 + 6 = 9, and 9 ÷ 3 = 3. 3 is not in the list.'],
   ['The mean of 4 numbers is 5. What is their total?','20, because 4 × 5 = 20',['9, because 5 + 4 = 9','5, the same as the mean'],'The mean shares the total equally, so the total is 4 lots of 5.']]),
   ()=>{const ex=exOf(key);const v=N(bg(ex)),k=v.length,s=v.reduce((a,c)=>a+c,0),m=s/k;const bad=pickA([0,2]);const s2=bad===0?off(s,k):s,m2=bad===2?off(s2/k):s2/k;
    return spot(`What is the mean of ${v.join(', ')}?`,[`${v.join(' + ')} = ${s2}.`,`There are ${k} numbers.`,`${s2} ÷ ${k} = ${m2}, so the mean is ${m2}.`],bad,`Step ${bad+1} should say ${bad===0?`${v.join(' + ')} = ${s}`:`${s} ÷ ${k} = ${m}`}. The mean is ${m}.`)}]});}

/* =============================== PICNIC PARTY (f-gp) =============================== */
const EMO={strawberries:'🍓',cupcakes:'🧁',stars:'⭐',gems:'💎'};

/* ---------- Share it fairly (Reception) ---------- */
{const key=K('f-gp','Share it fairly');
 const isFair=it=>/Is it fair/.test(ln(it));
 const plates=(p,e,em)=>`<div class="tv-row">${Array.from({length:p},()=>`<div style="border:3px solid #ffe48a;border-radius:50%;padding:8px;min-width:90px;min-height:60px">${e?V.emo(em,e,{size:30,w:140}):''}</div>`).join('')}</div>`;
 const walk=it=>{if(isFair(it)){const n=N(it.right),fair=A(it).startsWith('yes');const a=n[0],c=fair?n[0]:n[1];
   return[b('Count the things on each plate.',sc(it)),b('Does each plate have the same number? Fair means they all have the same.'),
    rv(fair?`${a} and ${c}: the same. So yes, it is fair.`:`${a} and ${c}: not the same. So no, it is not fair.`)]}
  const [n,p]=N(bg(it)),e=n/p;const noun=(ln(it).match(/^Share \d+ (\w+)/)||[])[1]||'strawberries';const em=EMO[noun]||'🍓';
  return[b(`We have ${n} ${noun} to share onto ${p} plates.`,V.emo(em,n,{w:420,size:36})),
   b('Give one to each plate. Then go round again, and again, until there are none left. Then count one plate.',`${plates(p,1,em)}${n>p?`<div style="margin-top:6px">${V.emo(em,n-p,{w:420,size:30})}</div>`:''}`),
   rv(`Count one plate: ${upto(e)}. Each plate gets ${e}.`,plates(p,e,em))]};
 fix(key,{lesson:L(key,[b('Sharing fairly means everyone gets the same.'),
   b('Give one to each plate, then go round again, until there are none left.'),
   b('4 biscuits on 2 plates: one for this plate, one for that plate. Again: one, one. Now each plate has 2. Fair!',`<div class="tv-row">${V.emo('🍪',2,{size:36,w:120})}<span style="width:24px"></span>${V.emo('🍪',2,{size:36,w:120})}</div>`)],walk,{avoid:e=>e.ans==='2'}),walk,
  cue:it=>isFair(it)?'Count each plate. Fair means they all have the same.':'Give one to each plate, then go round again until none are left.',
  why:mc([['What does sharing fairly mean?','Everyone gets the same number',['The biggest gets the most','Everyone gets one, and someone keeps the rest'],'Fair means equal: every plate has the same.'],
   ['Why do we give one to each plate, then go round again?','So every plate gets the same',['So the first plate gets the most','So we finish faster'],'Going round one at a time keeps the plates even.'],
   ['One plate has 3 strawberries and one has 2. Is it fair?','No: 3 and 2 are not the same',['Yes: they both have strawberries','Yes: 3 is more'],'Fair means the same number on every plate, and 3 is not the same as 2.']])});}

/* ---------- Arrays (Year 1) ---------- */
{const key=K('f-gp','Arrays');
 const info=it=>{const s=String(it.scene),c=+((s.match(/repeat\((\d+),auto\)/)||[])[1]||0),tot=(s.match(/<use href="#s-/g)||[]).length;return{c,r:c?tot/c:0}};
 const kind=it=>{const l=ln(it);return/rows of/.test(l)?0:/How many rows/.test(l)?1:2};
 const walk=it=>{const l=ln(it),k=kind(it),{c,r}=info(it);
  if(k===0){const [R,C]=N(l);return[b(`There are ${R} rows, with ${C} in each row.`,sc(it)),b(`Count in ${C}s, saying one number for each row. Put your finger on each row as you go.`),rv(`${steps(C,R)}. ${R} rows of ${C} make ${A(it)}.`)]}
  if(k===1)return[b('A row goes across, from left to right.',sc(it)),b('Put your finger on the top row. Move down one row at a time and count the rows.'),rv(`${upto(r||+A(it))}. There are ${A(it)} rows.`)];
  return[b('Find the top row. It goes across, from left to right.',sc(it)),b('Touch each one in that row and count. Every row has the same number.'),rv(`${upto(c||+A(it))}. There are ${A(it)} in each row.`)]};
 fix(key,{lesson:L(key,[b('An array is things set out in rows. A row goes across. Every row has the same number.'),
   b('To count the rows, put your finger on the top row and move down: 1, 2, 3. There are 3 rows. To count along a row, touch each one: 5 in each row.',V.arr(3,5)),
   b('To count them all, count in 5s, one row at a time: 5, 10, 15.')],walk,{avoid:e=>['3','5','15'].includes(e.ans)}),walk,
  cue:it=>{const k=kind(it);return k===0?`Count in ${N(ln(it))[1]}s, one row at a time.`:k===1?'A row goes across. Put your finger on the top row and count down.':'Count along one row, from left to right.'},
  why:mc([['Why can we count an array in 5s when each row has 5?','Every row has the same number, 5',['Because there are 5 rows','Because 5 is a big number'],'Each row is a group of 5, so we add 5 more for each row.'],
   ['Which way does a row go?','Across, from left to right',['Down, from top to bottom','Round in a circle'],'A row goes across, like a row of seats. Count the rows from top to bottom.'],
   ['Are 2 rows of 5 the same number as 5 rows of 2?','Yes: both make 10',['No: 2 rows of 5 is more','No: 5 rows of 2 is more'],'Turn the array round and nothing is added or taken away: 5, 10 and 2, 4, 6, 8, 10.']])});}

/* ---------- Any order: 3 × 4 = 4 × 3 (Year 2) ---------- */
{const key=K('f-gp','Any order: 3 × 4 = 4 × 3');
 const kind=it=>{const l=ln(it);return/divided by/.test(l)?2:/Which is the same/.test(l)?1:0};
 const walk=it=>{const l=ln(it),k=kind(it);
  if(k===2){const [x,y]=N(l);return[b(`${x} ÷ ${y}: share ${x} into ${y} equal groups. How many in each group?`),b(`Now ${y} ÷ ${x}: share just ${y} into ${x} groups. Can every group get even 1?`),
   rv(`${x} ÷ ${y} = ${x/y}, but ${y} ÷ ${x} is not even 1 each. They are different, so no. Division cannot be swapped round.`)]}
  if(k===1){const [x,y]=N(bg(it));return[b(`${x} × ${y} means ${x} lots of ${y}. Picture it as an array.`),b('Turn the array round. Which choice shows the same two numbers, still with times, swapped round?'),
   rv(`${y} × ${x} is ${y} lots of ${x}: the same array turned round, so it is the same number. ${x} + ${y} is adding, and ${x} × ${x} uses different numbers. So the answer is ${y} × ${x}.`)]}
  const [x,y,z]=N(bg(it));return[b(`${x} × ${y} = ${z}. Now we want ${y} × ${x}: the same two numbers, swapped round.`,sc(it)),b('Picture the array and turn it round. Have any been added or taken away?'),
   rv(`No: turning it round keeps them all. So ${y} × ${x} = ${A(it)} too.`)]};
 fix(key,{lesson:L(key,[b('You can times two numbers in any order. 3 rows of 4 is the same as 4 rows of 3: just turn the array round.',`<div class="tv-row">${V.arr(3,4,{s:20})}<span style="width:24px"></span>${V.arr(4,3,{s:20})}</div>`),
   b('3 × 4 = 12 and 4 × 3 = 12. Turning the array round does not add or take away any.'),
   b('Division is different. 12 ÷ 3 = 4: share 12 into 3 groups. But 3 ÷ 12 means share just 3 into 12 groups: not even 1 each. So you cannot swap the numbers in a division.')],walk),walk,
  cue:it=>['Turn the array round: the same two numbers, swapped. Does the total change?','Which one has the same two numbers, still with times, swapped round?','Try sharing both ways. Do you get the same each time?'][kind(it)],
  why:mc([['Why is 3 × 4 the same as 4 × 3?','An array of 3 rows of 4, turned round, is 4 rows of 3',['Because 3 + 4 = 7','They are not the same'],'Turning the array round does not change how many there are.'],
   ['Can you swap the numbers in a division, like 12 ÷ 3?','No: 12 ÷ 3 is 4, but 3 ÷ 12 is not even 1',['Yes, always, like times','Yes, if the numbers are even'],'Times can be swapped round. Division cannot.'],
   ['Which is the same as 5 × 2?','2 × 5',['5 + 2','5 × 5'],'Swapping the numbers in a times keeps the answer: both are 10.']])});}

/* ---------- Story sums: times and sharing (Year 2) ---------- */
{const key=K('f-gp','Story sums: times and sharing');
 const kind=it=>{const l=ln(it);return/shared between/.test(l)?1:/(?:bags|teams) of \d+/.test(l)?2:0};
 const parts=it=>{const l=ln(it),n=N(l);if(kind(it))return{tot:n[0],g:n[1]};const firstEach=/^Each|hops/.test(l);return{groups:firstEach?n[1]:n[0],each:firstEach?n[0]:n[1]}};
 const walk=it=>{const k=kind(it),p=parts(it);
  const m1=ln(it).match(/\d+ (\w+) are shared between \d+ (\w+)/)||['','things','groups'],m2=ln(it).match(/\d+ (\w+) (?:go|get) into (\w+) of/)||['','things','groups'];
  if(k===1){const {tot,g}=p;const per=tot/g;return[b(`${tot} ${m1[1]} are shared equally between ${g} ${m1[2]}. Sharing equally means divide: ${tot} ÷ ${g}.`),
   b(`Each time round, every one of the ${g} ${m1[2]} gets one more, so ${g} are given out. Count in ${g}s up to ${tot}, and count the jumps.`),
   rv(`${steps(g,per)}. That is ${per} jumps, so ${tot} ÷ ${g} = ${per}. Each gets ${A(it)}.`)]}
  if(k===2){const {tot,g}=p;const n=tot/g;return[b(`${tot} ${m2[1]} go into ${m2[2]} of ${g}. We know the total and the size of each group, so divide: how many ${g}s make ${tot}?`),
   b(`Count in ${g}s up to ${tot}, and count the jumps. Each jump is one of the ${m2[2]}.`),
   rv(`${steps(g,n)}. That is ${n} jumps, so ${tot} ÷ ${g} = ${A(it)}.`)]}
  const {groups,each}=p;return[b(`There are ${groups} equal groups with ${each} in each. We want the total, so times: ${groups} × ${each}.`,groups*each<=50?V.arr(groups,each,{s:18}):''),
   b(`Count in ${each}s, saying one number for each group.`),
   rv(`${steps(each,groups)}. ${groups} × ${each} = ${A(it)}.`)]};
 fix(key,{lesson:L(key,[b('Look for equal groups. If you know how many groups and how many in each, times to find the total.'),
   b('4 bags with 5 sweets in each: count in 5s, once for each bag: 5, 10, 15, 20. 4 × 5 = 20.',V.arr(4,5,{s:20})),
   b('If you know the total, divide. 15 sweets shared between 5 friends: each time round, 5 are given out. Count in 5s to 15: 5, 10, 15. That is 3 jumps, so each friend gets 3.')],walk,{avoid:e=>['20','3'].includes(e.ans)}),walk,
  cue:it=>{const k=kind(it),p=parts(it);return k===1?`Sharing means divide. Count in ${p.g}s up to ${p.tot}, and count the jumps.`:k===2?`How many ${p.g}s make ${p.tot}? Count in ${p.g}s and count the jumps.`:`Equal groups: count in ${p.each}s, once for each group.`},
  why:mc([['How do you know a story is a times story?','There are equal groups and you want the total',['It has two numbers in it','It says "shared"'],'Equal groups and a missing total means times.'],
   ['In "20 sweets go into bags of 5", why do we divide?','We know the total and the size of each group',['Because 20 is bigger than 5','Because bags hold sweets'],'When the total is known and we want the number of groups, we divide: 20 ÷ 5 = 4 bags.'],
   ['What does "shared equally" mean?','Everyone gets the same number',['The first one gets the most','Everyone gets one and the rest are left over'],'Equal means the same, so every friend gets the same amount.']])});}
})();
