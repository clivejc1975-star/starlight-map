/* audit 7 Dec 2026: fixes for the units in packet maths-measure-shape-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix.
   Units: Rainbow Fair Year 6 angle and coordinate steps (f-sh) and the Measure Mill steps from Reception to Year 5 (f-me).
   Every unit is replaced whole: a method lesson with its own worked example (numbers outside the question bank where the bank allows),
   then the first-miss steps on a fresh question, then her TAP; a walk-through on THIS question whose first-miss beats stop one step short
   and whose reveal names the likely mistake; a short method cue (the hint strip); why-questions about the unit's own idea.
   Text shows symbols (cm, kg, °C, ×); the voice gets words (centimetres, kilograms, degrees Celsius, times). */
(function(){const T=TEACH,V=T.v,strip=T.strip,A=T.A,N=T.nums;
/* ---------- helpers ---------- */
const EMO=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2B00}-\u{2BFF}]/gu;
const UNW={mm:['millimetre','millimetres'],cm:['centimetre','centimetres'],m:['metre','metres'],km:['kilometre','kilometres'],g:['gram','grams'],kg:['kilogram','kilograms'],ml:['millilitre','millilitres'],l:['litre','litres']};
const one=n=>+String(n).replace(/,/g,'')===1;
const sayify=s=>{let t=String(s??'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/ < /g,' is less than ').replace(/ > /g,' is more than ');
 t=strip(t).replace(EMO,'');
 t=t.replace(/(\d[\d,.]*)\s?(cm|m)²/g,(x,n,u)=>`${n} square ${UNW[u][one(n)?0:1]}`).replace(/\bcm²/g,'square centimetres').replace(/\bm²/g,'square metres')
  .replace(/(\d[\d,.]*)\s?°C/g,(x,n)=>`${n} ${one(n)?'degree':'degrees'} Celsius`).replace(/°C/g,'degrees Celsius')
  .replace(/(\d[\d,.]*)°/g,(x,n)=>`${n} ${one(n)?'degree':'degrees'}`)
  .replace(/(\d[\d,.]*) (mm|cm|km|kg|ml|m|g|l)\b/g,(x,n,u)=>`${n} ${UNW[u][one(n)?0:1]}`)
  .replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ − /g,' take away ').replace(/ \+ /g,' plus ').replace(/ = /g,' equals ').replace(/ ≈ /g,' is about ')
  .replace(/−(\d)/g,'minus $1').replace(/ → /g,', then ').replace(/½/g,'a half').replace(/\s+/g,' ').trim();return t};
const B=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:sayify(o.say||t)}));
const RV=(t,h,o={})=>B(t,h,Object.assign({},o,{reveal:true}));
const ln=it=>strip(it&&it.line||''),bg=it=>strip(it&&it.big||'');
const rc=it=>(it&&it.ch||[]).find(c=>String(c.v)===String(it.ans))||{};
const D=it=>strip(rc(it).h||rc(it).s||'');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const pl=(n,w,p)=>`${n} ${n===1?w:(p||w+'s')}`;
const dark=h=>`<div style="background:#1d2266;border-radius:16px;padding:8px;max-width:100%">${h}</div>`;
const sc=it=>it&&it.scene?dark(`<div class="fscene">${it.scene}</div>`):'';
const chips=a=>V.chips(a);
const allCh=it=>dark(`<div class="tv-row">${(it.ch||[]).map(c=>`<div style="max-width:220px">${c.h}</div>`).join('')}</div>`);
const chHtml=it=>dark(`<div style="max-width:300px;margin:auto">${rc(it).h||''}</div>`);
const ASK=ex=>`${sc(ex)}<div class="tv-big">${T.esc(bg(ex))}</div>`;
const fresh=(key,ex,bad)=>{const gen=T.genFor(key);let e=ex;for(let i=0;i<60&&(!e||e.__why||bad(e));i++){try{e=gen()}catch(x){break}}return e};
const tapOn=(ex,o={})=>{const ch=ex.ch||[];const i=ch.findIndex(c=>String(c.v)===String(ex.ans));const t=o.ask||'Your turn. Which is the answer? You choose!';
 return{text:t,say:sayify(o.say||t),html:o.html===undefined?ASK(ex):o.html,tap:{opts:ch.map(c=>o.opt?o.opt(c):c.h),ans:i,no:o.no||'Not that one. Use the steps and look again.'}}};
/* lesson = method beats with a worked example of their own, then the first-miss steps on a fresh question, then her TAP */
const lesson=(key,intro,walk,o={})=>ex=>{const out=intro.map(x=>typeof x==='string'?B(x):x);if(!ex)return out;if(o.bad)ex=fresh(key,ex,o.bad);if(!ex||ex.__why)return out;
 let pre=[];try{pre=(walk(ex)||[]).filter(x=>!x.reveal)}catch(e){}out.push(...pre);
 out.push(tapOn(ex,{ask:o.ask?o.ask(ex):undefined,html:o.html?o.html(ex):undefined,opt:o.opt}));return out};
const mc=T.mcs;
const W0=f=>it=>!it||it.__why?'':f(it);
const fix=(w,name,spec)=>T.fix(`L:${w}:${name}`,spec);
const svg=(w,h,inner,px=110)=>`<svg viewBox="0 0 ${w} ${h}" width="${px}" style="max-width:100%">${inner}</svg>`;
const upto=(a,n,st=1)=>Array.from({length:n},(_,i)=>a+(i+1)*st);

/* ======================= f-sh: Angles in triangles and polygons (Year 6) ======================= */
{const POLN={'equilateral triangle':3,square:4,'regular pentagon':5,'regular hexagon':6,'regular octagon':8,'regular nonagon':9,'regular decagon':10,'regular dodecagon':12};
 const kind=it=>{const s=bg(it);if(POLN[s])return 'reg';return N(s).length>=3?'quad':'tri'};
 const walk=it=>{const s=bg(it),n=N(s),k=kind(it),a=D(it);
  if(k==='reg'){const m=POLN[s],tot=(m-2)*180,ea=tot/m,F=T.fmt;
   if(m===3)return[B('An equilateral triangle has 3 equal angles, and the angles of any triangle add up to 180 degrees.',sc(it)),B('Share the 180 degrees equally between the 3 angles.'),RV(`180 ÷ 3 = 60°. Each inside angle is ${a}.`)];
   return[B(`A ${s} has ${m} sides and ${m} equal angles. From one corner, draw lines to the other corners: it splits into ${m} − 2 = ${pl(m-2,'triangle')}.`,sc(it)),
    B(`Each triangle has 180 degrees, so the angles add up to ${m-2} × 180. Then share that total equally between the ${m} angles.`),
    RV(`${m-2} × 180 = ${F(tot)}°, and ${F(tot)} ÷ ${m} = ${ea}°. Each inside angle is ${a}. Not 360 ÷ ${m} = ${+(360/m).toFixed(1)}°: that is the turn at each corner from outside, not the angle inside.`)]}
  if(k==='tri'){const t=n[0]+n[1];return[B('The three angles inside a triangle add up to 180 degrees.',sc(it)),B(`Add the two angles you know: ${n[0]} + ${n[1]}. Then take that total away from 180.`),
   RV(`${n[0]} + ${n[1]} = ${t}, and 180 − ${t} = ${180-t}°. Check: ${n[0]} + ${n[1]} + ${180-t} = 180. The third angle is ${a}. Use 180 for a triangle, not 360.`)]}
  const t=n[0]+n[1]+n[2];return[B('A quadrilateral splits into 2 triangles, so its four angles add up to 2 × 180 = 360 degrees.',sc(it)),B(`Add the three angles you know: ${n[0]} + ${n[1]} + ${n[2]}. Then take that total away from 360.`),
   RV(`${n[0]} + ${n[1]} + ${n[2]} = ${t}, and 360 − ${t} = ${360-t}°. The fourth angle is ${a}. Use 360 for four sides, not 180.`)]};
 fix('f-sh','Angles in triangles and polygons',{lesson:lesson('L:f-sh:Angles in triangles and polygons',[
   B('The angles inside a triangle add up to 180°. Tear off the three corners and put them side by side: they make a straight line, and a straight line is 180°.',chips(['triangle: 180°'])),
   B('To find a missing angle, add the angles you know, then take the total away from 180. Triangle with 40° and 75°: 40 + 75 = 115, and 180 − 115 = 65°.',chips(['40 + 75 = 115','180 − 115 = 65°'])),
   B('Any polygon splits into triangles if you draw lines from one corner. A shape with n sides makes n − 2 triangles. A quadrilateral makes 2 triangles, so its angles add up to 2 × 180 = 360°.',chips(['4 sides: 2 triangles: 360°','5 sides: 3 triangles: 540°'])),
   B('Quadrilateral with 50°, 130° and 100°: 50 + 130 + 100 = 280, and 360 − 280 = 80°.',chips(['50 + 130 + 100 = 280','360 − 280 = 80°'])),
   B('In a regular polygon all the angles are equal. A regular shape with 20 sides makes 18 triangles: 18 × 180 = 3,240°. Share it between 20 angles: 3,240 ÷ 20 = 162°.',chips(['20 sides: 18 triangles','18 × 180 = 3,240°','3,240 ÷ 20 = 162°']))],walk),walk,
  cue:W0(it=>({tri:'The three angles of a triangle add up to 180 degrees. Add the two you know, then take that from 180.',quad:'The four angles of a quadrilateral add up to 360 degrees. Add the three you know, then take that from 360.',reg:'Split it into triangles from one corner: (sides − 2) × 180 is the total. Then share it between the equal angles.'})[kind(it)]),
  why:mc([['Why do the angles in a triangle add up to 180°?','The three corners make a straight line',['Because a triangle has 3 sides','Because every angle in a triangle is 60°'],'Tear the corners off any triangle and line them up. They always make a straight line, which is 180°. Only an equilateral triangle has three 60° angles.'],
   ['Why do the angles in a quadrilateral add up to 360°?','It splits into 2 triangles: 2 × 180 = 360',['Because every angle in it is 90°','Because it has 4 sides'],'Two triangles, each with 180°, make 360°. Only rectangles and squares have four 90° angles.'],
   ['A pentagon splits into 3 triangles from one corner. What do its five angles add up to?','540°',['360°','900°'],'3 triangles × 180° = 540°.'],
   ['A regular polygon has equal angles. Why is each one not just 360 ÷ the number of sides?','360 ÷ sides is the turn outside',['It is: 360 ÷ sides is the inside angle','Because regular polygons have no inside angles'],'360 ÷ sides is the turn at each corner from outside. The inside angles share (sides − 2) × 180.']])});}

/* ======================= f-sh: Vertically opposite angles (Year 6) ======================= */
{const opp=it=>/vertically opposite/.test(ln(it));
 const walk=it=>{const a=N(bg(it))[0],r=D(it);
  if(opp(it))return[B(`Find the angle of ${a}°. Now find the angle facing it across the crossing point: that is the vertically opposite angle.`,sc(it)),
   B('Think back to the lesson: are vertically opposite angles equal, or do they add up to 180 degrees?'),
   RV(`Vertically opposite angles are equal, so it is ${a}°. Not 180 − ${a} = ${180-a}°: that is the angle next to it.`)];
  return[B(`Find the angle of ${a}°. The angle next to it sits with it on one straight line.`,sc(it)),B(`Angles on a straight line add up to 180 degrees. Take ${a} away from 180.`),
   RV(`180 − ${a} = ${180-a}°. Not ${a}°: that is the angle opposite.`)]};
 fix('f-sh','Vertically opposite angles',{lesson:lesson('L:f-sh:Vertically opposite angles',[
   B('When two straight lines cross, they make 4 angles round the crossing point. The two angles that face each other across the crossing point are called vertically opposite angles.',chips(['facing: vertically opposite','side by side: on a straight line'])),
   B('"Vertically" here means they share the same vertex, the crossing point. It does not mean one is above the other.'),
   B('Two rules. Vertically opposite angles are equal. Angles next to each other sit on a straight line, so they add up to 180°.'),
   B('Why do opposite angles match? One angle is 20°. The angle next to it is 180 − 20 = 160°. The opposite angle is next to that one too. 180 − 160 = 20°. So the two opposite angles are both 20°.',chips(['20° and 160°','opposite: 20°']))],walk),walk,
  cue:W0(it=>opp(it)?'Find the angle facing it across the crossing point. Are facing angles equal, or do they make 180 degrees?':'The two angles sit on one straight line. What do angles on a straight line add up to?'),
  why:mc([['Why are vertically opposite angles equal?','Each one makes 180° with the same angle next to it',['Because one is above the other','Because all four angles are always equal'],'Both angles sit on a straight line with the same neighbour, so each is 180° take away that neighbour: they must match.'],
   ['Two straight lines cross. One angle is 90°. What are the other three?','All 90°',['90°, 180° and 90°','45°, 45° and 90°'],'The angle next to 90° is 180 − 90 = 90°, and opposite angles are equal, so all four are 90°.'],
   ['What does "vertically" mean in "vertically opposite"?','They meet at the same vertex, the crossing point',['One angle is above the other','They are both right angles'],'A vertex is a point where lines meet. Vertically opposite angles face each other across that point.']])});}

/* ======================= f-sh: Coordinates in four quadrants (Year 6) ======================= */
{const dot=(it,r)=>{const m=String(it.scene).match(new RegExp(`<circle cx="([\\d.]+)" cy="([\\d.]+)" r="${r}" fill="#ff5fa2"`));return m?[+m[1],+m[2]]:null};
 const sg=n=>n<0?'−'+(-n):String(n);
 const xy=it=>{const d=dot(it,7);return d?[Math.round((d[0]-150)/20),Math.round((150-d[1])/20)]:N(D(it))};
 const walk=it=>{const [x,y]=xy(it);
  return[B('Start at the origin, (0, 0), where the two axes cross. Go across along the x-axis until you are right above or below the dot. Count the steps: left or right?',sc(it)),
   B('Then go up or down to the dot. Count the steps: up or down? Left and down are negative. Across comes first in the brackets.'),
   RV(`${Math.abs(x)} to the ${x>0?'right':'left'}, so x is ${sg(x)}. Then ${Math.abs(y)} ${y>0?'up':'down'}, so y is ${sg(y)}. Across first: (${sg(x)}, ${sg(y)}).${x!==y?` Not (${sg(y)}, ${sg(x)}): that swaps the order.`:''}`)]};
 fix('f-sh','Coordinates in four quadrants',{lesson:lesson('L:f-sh:Coordinates in four quadrants',[
   B('The x-axis goes across and the y-axis goes up and down. They cross at the origin, (0, 0).'),
   B('A point is written (x, y). The first number, x, is how far across: right is positive, left is negative. The second number, y, is how far up or down: up is positive, down is negative.',chips(['(x, y)','x: across','y: up or down'])),
   B('Always across first, then up or down. Left 3 and up 2 is (−3, 2). Right 4 and down 1 is (4, −1).',chips(['left 3, up 2: (−3, 2)','right 4, down 1: (4, −1)']))],walk),walk,
  cue:'Start at (0, 0). Go across first to find x, then up or down to find y. Left and down are negative.',
  why:mc([['Why does the order of the numbers in (3, −2) matter?','Across comes first, then up or down',['It does not matter: they are the same point','The bigger number always goes first'],'(3, −2) is 3 right and 2 down. (−2, 3) is 2 left and 3 up. That is a different place.'],
   ['A point is to the left of the y-axis. What do you know about its x?','It is negative',['It is positive','It is 0'],'Left of the y-axis means going left from the origin, and left is negative.'],
   ['Where is the point (0, 0)?','Where the two axes cross: the origin',['In the top right corner','At the bottom left of the grid'],'(0, 0) means no steps across and no steps up or down, so it is the crossing point, the origin.']])});}

/* ======================= f-me: Longer or shorter (Reception) ======================= */
{const RB=(w,c)=>svg(300,30,`<rect x="5" y="5" width="${w}" height="20" rx="10" fill="${c}"/>`,300);
 const walk=it=>{const lng=/longer/.test(bg(it));return[B('Both ribbons start in the same place.',allCh(it)),B(`Look at where each ribbon ends. The ${lng?'longer one goes further':'shorter one stops first'}.`),
  RV(`So it is ${A(it)}: it ${lng?'goes further':'stops first'}.`,chHtml(it))]};
 fix('f-me','Longer or shorter',{lesson:lesson('L:f-me:Longer or shorter',[
   B('Start them at the same place, like a race. Now look at the other end.'),
   B('The yellow one goes further. So it is longer. The green one stops first. So it is shorter.',`<div style="display:flex;flex-direction:column;gap:8px">${RB(260,'#ffd23d')}${RB(150,'#5fd36b')}</div>`)],walk,
   {html:ex=>`<div class="tv-big">${T.esc(bg(ex))}</div>`,ask:ex=>`Your turn. ${bg(ex)} You choose!`}),walk,
  cue:W0(it=>/longer/.test(bg(it))?'Both start at the same place. The longer one goes further.':'Both start at the same place. The shorter one stops first.'),
  why:mc([['Two ribbons race. Do they start at the same place?','Yes',['No'],'Start at the same place. Then see which goes further.'],
   ['A ribbon stops first. Is it longer or shorter?','Shorter',['Longer'],'It stops first. So it is shorter.'],
   ['The pink ribbon goes further than the blue one. Which is longer?','Pink',['Blue','The same'],'The one that goes further is longer.']])});}

/* ======================= f-me: Heavier or lighter (Year 1) ======================= */
{const info=it=>{const hv=/heavier/.test(bg(it));const m=String(it.scene).match(/href="#s-(\w+)" x="25"/);const leftAns=!!(m&&m[1]===String(it.ans));const tilt=String(it.scene).match(/rotate\((-?\d+) 150 115\)/);const leftDown=tilt?+tilt[1]<0:null;return{hv,leftAns,leftDown}};
 const walk=it=>{const {hv,leftAns,leftDown}=info(it);
  return[B('This is like a seesaw. Which side has gone down?',sc(it)),
   B(`Down is heavier. Up is lighter. We want the ${hv?'heavier':'lighter'} one. Is it down or up?`),
   RV(`${leftDown===null?'':`The ${leftDown?'left':'right'} side has gone down. `}So the ${hv?'heavier':'lighter'} one is ${A(it)}, on the ${leftAns?'left':'right'}.`,chHtml(it))]};
 fix('f-me','Heavier or lighter',{lesson:lesson('L:f-me:Heavier or lighter',[
   B('A balance is like a seesaw. The heavier side goes down. The lighter side goes up.',chips(['⬇️ heavier','⬆️ lighter'])),
   B('The teddy goes down. So the teddy is heavier. The feather goes up. So it is lighter.',chips(['🧸 down: heavier','🪶 up: lighter'])),
   B('If both sides stay level, they weigh the same.')],walk,{ask:ex=>`Your turn. ${bg(ex)} You choose!`,html:ex=>sc(ex),opt:c=>String(c.h).replace('<svg ','<svg style="width:80px;height:80px" ')}),walk,
  cue:'Look at the balance. Down means heavier. Up means lighter.',
  why:mc([['A big child sits on a seesaw. Does that side go down or up?','Down',['Up'],'Heavy things push down more. So that side goes down.'],
   ['Both sides are level. What does that mean?','They weigh the same',['The left is heavier','The right is heavier'],'No side goes down. So they weigh the same.'],
   ['A stone goes down. A balloon goes up. Which is heavier?','The stone',['The balloon','They are the same'],'Down is heavier. A big thing can be light!']])});}

/* ======================= f-me: Full or empty (Year 1) ======================= */
{const DEF={full:'Full means right up to the top.',empty:'Empty means nothing inside.','half full':'Half full means halfway up.','nearly full':'Nearly full means close to the top.','nearly empty':'Nearly empty means just a little bit left.'};
 const kind=it=>bg(it).replace(/^Which is /,'').replace(/\?$/,'');
 const jar=(f,col)=>svg(70,110,`<rect x="8" y="8" width="54" height="94" rx="8" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="3"/><rect x="11" y="${11+88*(1-f)}" width="48" height="${88*f}" rx="5" fill="${col}"/>`,70);
 const walk=it=>{const k=kind(it);return[B(`We want the one that is ${k}. Look at how high the colour comes in each one.`,allCh(it)),B(DEF[k]||'Compare how high the colour comes.'),
  RV(`${DEF[k]||''} This one is ${k}.`,chHtml(it),{say:`${DEF[k]||''} So this one is ${k}: ${A(it)}.`})]};
 fix('f-me','Full or empty',{lesson:lesson('L:f-me:Full or empty',[
   B('Look how high the water comes.'),
   B('Right to the top: full. Nothing in it: empty. Halfway up: half full.',`<div class="tv-row">${[[1,'full'],[.5,'half full'],[0,'empty']].map(([f,t])=>`<div style="text-align:center;color:#fff;font-size:20px">${jar(f,'#7fd6ff')}<br>${t}</div>`).join('')}</div>`),
   B('Almost at the top, but not quite: nearly full. Just a little bit at the bottom: nearly empty.',`<div class="tv-row">${[[.75,'nearly full'],[.18,'nearly empty']].map(([f,t])=>`<div style="text-align:center;color:#fff;font-size:20px">${jar(f,'#7fd6ff')}<br>${t}</div>`).join('')}</div>`)],walk,
   {ask:ex=>`Your turn. ${bg(ex)} You choose!`,html:ex=>''}),walk,
  cue:W0(it=>`${DEF[kind(it)]||''} Look how high the water comes in each one.`.trim()),
  why:mc([['The drink comes right up to the top. Is the jug full or empty?','Full',['Empty'],'Full means right up to the top.'],
   ['There is a tiny bit of juice at the bottom. What is it?','Nearly empty',['Nearly full','Full'],'Nearly empty means just a little bit is left.'],
   ['Half full. How high does the water come?','Halfway up',['To the top','There is none'],'Half full is in the middle.']])});}

/* ======================= f-me: Measure with cubes (Year 1) ======================= */
{const obj=it=>(ln(it).match(/long is (.+)\?/)||[])[1]||'it';
 const walk=it=>{const n=+A(it),o=obj(it);return[B(`Start at one end of ${o}. The cubes go along under it with no gaps.`,sc(it)),B('Touch each cube and count. Go on to the other end.'),
  RV(`${Array.from({length:n},(_,i)=>i+1).join(', ')}. ${cap(o)} is ${n} cubes long.`)]};
 fix('f-me','Measure with cubes',{lesson:lesson('L:f-me:Measure with cubes',[
   B('Line up cubes from one end to the other. No gaps, and no cubes hanging over the end.'),
   B('Then touch each cube once and count. The last number you say is how long it is.'),
   B('Cubes under a spoon: 1, 2, 3, 4, 5. The spoon is 5 cubes long.',V.emo('🟦',5,{stage:1}),{say:'Cubes under a spoon: one, two, three, four, five. The spoon is 5 cubes long.'})],walk),walk,
  cue:'Start at one end. Touch each cube once and count to the other end.',
  why:mc([['We measure with cubes. Can we leave gaps?','No',['Yes'],'Put the cubes close together. Then we measure all of it.'],
   ['We touch 1, 2, 3, 4, 5 cubes. How long is it?','5 cubes',['1 cube','10 cubes'],'The last number you say is how long it is.'],
   ['A pencil is 6 cubes long. A pen is 9 cubes long. Which is longer?','The pen',['The pencil','The same'],'9 is more than 6. So the pen is longer.']])});}

/* ======================= f-me: Read a ruler (Year 2) ======================= */
{const walk=it=>{const n=+N(A(it))[0];return[B('The pencil starts at 0. The number at the end is how long it is.',sc(it)),
  B('Look at the end of the pencil. Which number is it on?'),
  RV(`The end is on ${n}. So the pencil is ${n} cm long.`)]};
 fix('f-me','Read a ruler',{lesson:lesson('L:f-me:Read a ruler',[
   B('Put one end of the thing at 0 on the ruler: not at the edge of the ruler, and not at 1.'),
   B('Then look straight down from the other end. The number there is how many centimetres long it is.'),
   B('This crayon starts at 0. It ends at 8. So it is 8 cm long.',V.nl(0,10,[[0,8,'8 cm']]))],walk),walk,
  cue:'The pencil starts at 0. Look straight down from its tip and read the number.',
  why:mc([['We measure with a ruler. Where do we start?','At 0',['At 1','At the end'],'Start at 0. Then the number at the end is right.'],
   ['A pencil starts at 1 and ends at 7. How long is it?','6 cm',['7 cm','8 cm'],'Count the spaces from 1 to 7. There are 6.'],
   ['A pencil starts at 0 and ends at 9. How long is it?','9 cm',['8 cm','10 cm'],'Start at 0. Read the number at the end.']])});}

/* ======================= f-me: Read the scales (Year 2) ======================= */
{const stp=it=>N(it.help)[0]||1;
 const walk=it=>{const st=stp(it),v=+N(A(it))[0];return[B(`Read the numbers on the scale: 0, ${st}, ${2*st}, ${3*st}... They go up in ${st}s.`,sc(it)),
  B(`Follow the pink pointer to the numbers. If you need to, count in ${st}s from 0.`),
  RV(`${Array.from({length:Math.round(v/st)},(_,i)=>(i+1)*st).join(', ')}. The pointer is on ${v}, so the scale shows ${v} kg.`)]};
 fix('f-me','Read the scales',{lesson:lesson('L:f-me:Read the scales',[
   B('First look at the numbers on the scale. What do they go up in? 0, 2, 4, 6: they go up in 2s.'),
   B('Now follow the pointer. Which number is it on?'),
   B('This scale goes up in 10s. The pointer is on the third mark after 0: 10, 20, 30. It shows 30 kg.',V.nl(0,50,[],{step:10,marks:[30]}))],walk),walk,
  cue:W0(it=>`The numbers go up in ${stp(it)}s. Follow the pink pointer to the number it points at.`),
  why:mc([['The marks on a scale go 0, 2, 4, 6. What do we count in?','2s',['5s','10s'],'Each mark is 2 more than the last one.'],
   ['A scale goes 0, 5, 10, 15. What comes after 10?','15',['11','10'],'The numbers go up in 5s. After 10 comes 15.'],
   ['A scale goes 0, 10, 20. The pointer is halfway from 10 to 20. What does it show?','15',['11','25'],'Halfway from 10 to 20 is 5 more than 10. That is 15.']])});}

/* ======================= f-me: Read a jug (Year 2) ======================= */
{const walk=it=>{const v=+N(A(it))[0],H=Math.floor(v/100)*100,half=v%100===50;
  return[B('Find the top of the potion. Look straight across to the marks on the side.',sc(it)),
   B('Is the top on a big line or a small mark? A big line is 100. A small mark is 50 more.'),
   RV(half?(H?`It is on the small mark after ${H}. ${H} + 50 = ${v}. So it is ${v} ml.`:`It is on the small mark before 100. Half of 100 is 50. So it is ${v} ml.`):`The top is level with the ${v} line. There are ${v} ml.`)]};
 fix('f-me','Read a jug',{lesson:lesson('L:f-me:Read a jug',[
   B('The big lines go up in 100s: 100, 200, 300.'),
   B('The small mark halfway between two big lines is 50 more. Halfway from 600 to 700 is 650.',V.nl(500,800,[],{step:50,marks:[650]})),
   B('Find the top of the water. Read the big line. If it is on a small mark, add 50.')],walk),walk,
  cue:'Find the top of the potion and look across. Big lines go up in 100s. A small halfway mark is 50 more.',
  why:mc([['What is halfway from 100 to 200?','150',['101','110'],'Half of 100 is 50. 100 + 50 = 150.'],
   ['The potion comes up to the 300 line. How much is there?','300 ml',['30 ml','3 ml'],'Look at the top of the potion. Read the number on that line.'],
   ['The potion is right on the 400 line. How much is there?','400 ml',['450 ml','4 ml'],'Right on a labelled line: read the label, 400 millilitres.']])});}

/* ======================= f-me: Thermometer (Year 2) ======================= */
{const walk=it=>{const v=+N(A(it))[0],L=Math.floor(v/10)*10,k=(v-L)/2;
  return[B('Find the top of the red line.',sc(it)),
   B(k?'Find the number below the top. Count on in 2s, one for each small mark.':'Is the top of the red line right on a label? If it is, read the label.'),
   RV(k?`The label below is ${L}°C. Count on ${pl(k,'mark')} in 2s: ${upto(L,k,2).join(', ')}. It is ${v}°C.`:`The top is on ${v}. So it is ${v}°C.`)]};
 fix('f-me','Thermometer',{lesson:lesson('L:f-me:Thermometer',[
   B('The numbers go up in 10s. There are 5 small steps from 0 to 10. So each step is 2.'),
   B('Find the top of the red line. Find the number below it. Count on in 2s.'),
   B('Three marks above 10°C: 12, 14, 16. It is 16°C.',V.nl(10,20,[[10,12],[12,14],[14,16]],{step:2}))],walk),walk,
  cue:'Each small mark is 2 degrees. Find the number below the top. Count on in 2s.',
  why:mc([['5 small steps make 10 degrees. How big is one step?','2 degrees',['1 degree','5 degrees'],'Count in 2s: 2, 4, 6, 8, 10. That is 5 steps.'],
   ['The red line is 2 marks above 30°C. What does it show?','34°C',['32°C','40°C'],'Each mark is 2 degrees. Count on: 32, 34.'],
   ['Which is warmer, 18°C or 24°C?','24°C',['18°C'],'24 is a bigger number. So it is warmer.']])});}

/* ======================= f-me: Compare measures (< > =) (Year 2) ======================= */
{const UN={cm:'centimetres',kg:'kilograms',ml:'millilitres'};const SYM={'<':'&lt;','>':'&gt;','=':'='};const WORD={'<':'less than','>':'more than','=':'equal to'};
 const tens=n=>`${Math.floor(n/10)} ${Math.floor(n/10)===1?'ten':'tens'}`;
 const walk=it=>{const [a,c]=N(bg(it));const u=(bg(it).match(/^\d+ (\S+)/)||[])[1]||'';const s=String(it.ans);
  return[B(`They are both in ${UN[u]||u}. So look at the numbers: ${a} and ${c}.`),
   B(a===c?'Look carefully at both numbers, digit by digit. Is one bigger, or are they the same?':Math.floor(a/10)!==Math.floor(c/10)?`Tens first: ${a} has ${tens(a)}, and ${c} has ${tens(c)}. Which has more tens?`:`They have the same tens. So look at the ones: ${a%10} and ${c%10}.`),
   RV(`${a} ${u} ${SYM[s]} ${c} ${u}: ${a} ${u} is ${WORD[s]} ${c} ${u}.${s==='='?'':' The open side of the sign faces the bigger number.'}`,'',{say:`${a} ${UN[u]||u} is ${WORD[s]} ${c} ${UN[u]||u}.${s==='='?'':' The open side of the sign faces the bigger number.'}`})]};
 fix('f-me','Compare measures (< > =)',{lesson:lesson('L:f-me:Compare measures (< > =)',[
   B('Three signs: &lt; means less than, &gt; means more than, = means equal to. The wide, open side faces the bigger number.',chips(['5 &lt; 9','9 &gt; 5','7 = 7']),{say:'The open side faces the bigger number. The point faces the smaller one. Equals means the same.'}),
   B('63 cm and 48 cm. Look at the tens. 6 tens is more than 4 tens. So 63 cm &gt; 48 cm.',chips(['63 cm &gt; 48 cm']),{say:'63 cm and 48 cm. Look at the tens. 6 tens is more than 4 tens. So 63 cm is more.'}),
   B('If the tens are the same, compare the ones: 71 kg and 74 kg. 1 one is less than 4 ones, so 71 kg &lt; 74 kg.',chips(['71 kg &lt; 74 kg']),{say:'71 kg and 74 kg have the same tens. 1 is less than 4. So 71 kg is less.'})],walk,
   {opt:c=>`${T.esc(c.h)} <small style="font-size:16px">${T.esc(c.s)}</small>`}),walk,
  cue:'Same units, so compare the numbers: tens first, then ones. The open side of the sign faces the bigger number.',
  why:mc([['Look at the sign. The open side faces 52. What does it mean?','more than',['less than','equal to'],'52 is bigger than 37. The open side faces the bigger number.','<div class="tv-big">52 kg &gt; 37 kg</div>'],
   ['Which is longer, 45 cm or 38 cm?','45 cm',['38 cm','The same'],'Look at the tens. 4 tens is more than 3 tens.'],
   ['Which is more, 64 ml or 61 ml?','64 ml',['61 ml','The same'],'The tens are the same. Look at the ones. 4 is more than 1.']])});}

/* ======================= f-me: Which unit? (Year 2) ======================= */
{const KIND={centimetres:'a length',metres:'a length',grams:'a weight',kilograms:'a weight',millilitres:'how much something holds',litres:'how much something holds','degrees Celsius':'how hot or cold something is'};
 const KMEAS={centimetres:'measure length',metres:'measure length',grams:'measure weight',kilograms:'measure weight',millilitres:'measure how much something holds',litres:'measure how much something holds','degrees Celsius':'measure how hot or cold it is'};
 const thing=it=>(ln(it).match(/for (.+)\?/)||[])[1]||'it';
 const walk=it=>{const a=A(it),t=thing(it);
  return[B(`We want to measure ${t}. Is it how long, how heavy, how much or how hot?`,sc(it)),
   B('Now look at each choice and ask: what does this unit measure? Pick the one that matches.'),
   RV(`${cap(t)}: ${KIND[a]||'what we measure'}. So we use ${a}.`)]};
 fix('f-me','Which unit?',{lesson:lesson('L:f-me:Which unit?',[
   B('First ask: what are we measuring? How long, how heavy, how much it holds, or how hot?',chips(['long: cm, m','heavy: g, kg','holds: ml, l','hot: °C']),{say:'How long is in centimetres and metres. How heavy is in grams and kilograms. How much is in litres.'}),
   B('Then pick a unit of that kind. Small things get small units, big things get big units.'),
   B('A toothbrush is short, so centimetres. A playground is long, so metres. A grape is light, so grams.')],walk),walk,
  cue:'What are we measuring: how long, how heavy, how much it holds, or how hot? Pick the unit for that.',
  why:mc([['How do we measure a long playground?','In metres',['In centimetres','In kilograms'],'Metres are big. They are good for long things.'],
   ['Which one tells you how heavy something is?','kilograms',['litres','metres'],'Kilograms are for heavy things. Litres are for water. Metres are for how long.'],
   ['A paddling pool holds lots of water. What do we use?','litres',['millilitres','kilograms'],'A litre is big. A millilitre is just a few drops.']])});}

/* ======================= f-me: Millimetres (Year 3) ======================= */
{const walk=it=>{const [cm,mm]=N(it.help);const v=cm*10+mm;
  return[B(`The bar goes past the ${cm} centimetre mark. Each centimetre is 10 millimetres. So ${cm} centimetres is ${cm} × 10 = ${cm*10} mm.`,sc(it)),
   B(`Now count the tiny spaces after the ${cm}. Stop at the end of the bar. Add them on.`),
   RV(`There ${mm===1?'is 1 more millimetre':`are ${mm} more millimetres`}: ${cm*10} + ${mm} = ${v} mm. Not ${mm*10+cm}: the ${cm} whole centimetres are the tens.`)]};
 fix('f-me','Millimetres',{lesson:lesson('L:f-me:Millimetres',[
   B('A ruler has numbered centimetre marks. Small marks split each centimetre into 10 tiny equal spaces. Each tiny space is 1 millimetre, so 1 cm = 10 mm.'),
   B('Careful: between two centimetre numbers there are 9 small marks but 10 tiny spaces. Count the spaces. The slightly longer mark in the middle is 5 mm.'),
   B('A bar ends 7 tiny spaces after the 1: 1 × 10 = 10, and 10 + 7 = 17 mm.',chips(['1 cm = 10 mm','+ 7 mm','17 mm']))],walk),walk,
  cue:'Count the whole centimetres and times by 10. Then count on the tiny spaces after the last centimetre.',
  why:mc([['Why is 1 centimetre the same as 10 millimetres?','1 cm is split into 10 tiny spaces',['A ruler has 10 centimetres','Millimetres are bigger'],'Ten tiny millimetre spaces fit exactly into one centimetre.'],
   ['A bar is 1 cm and 4 mm long. How many millimetres is that?','14 mm',['5 mm','41 mm'],'1 cm is 10 mm, and 10 + 4 = 14 mm.'],
   ['Between 3 cm and 4 cm there are 9 small marks. How many millimetres is it from 3 cm to 4 cm?','10 mm: count the spaces, not the marks',['9 mm','1 mm'],'9 marks cut the centimetre into 10 spaces, and each space is 1 mm.']])});}

/* ======================= f-me: Metres and centimetres (Year 3) ======================= */
{const walk=it=>{const n=N(ln(it));const m=n[0],c=n[1]||0;const v=m*100+c;
  if(c)return[B(m===1?'Change the metre first: 1 metre is 100 centimetres.':`Change the metres first. Each metre is 100 centimetres, so ${m} metres is ${m} lots of 100.`),B(`Then add the ${c} extra centimetres.`),
   RV(`${m} × 100 = ${m*100}, and ${m*100} + ${c} = ${v} cm. Not ${m*10+c}: a metre is 100 centimetres, not 10.`)];
  return[B('1 metre is 100 centimetres.'),B(`So ${pl(m,'metre')} is ${m} lots of 100 centimetres. Count in hundreds, or times by 100.`),RV(`${m} × 100 = ${v}. So it is ${v} cm.`)]};
 fix('f-me','Metres and centimetres',{lesson:lesson('L:f-me:Metres and centimetres',[
   B('1 metre is 100 centimetres. A metre stick is 100 cm long.'),
   B('To change metres and centimetres into centimetres: change the metres first (times by 100), then add the extra centimetres.'),
   B('6 m 35 cm: 6 × 100 = 600, then 600 + 35 = 635 cm.',chips(['6 m = 600 cm','+ 35 cm','635 cm']))],walk),walk,
  cue:'Each metre is 100 centimetres. Change the metres first, then add the extra centimetres.',
  why:mc([['Why do we times by 100 to change metres into centimetres?','Each metre is 100 centimetres',['Each metre is 10 centimetres','Centimetres are bigger than metres'],'Every metre turns into 100 centimetres, so we need 100 times as many.'],
   ['Is 2 m 5 cm the same as 205 cm or 250 cm?','205 cm',['250 cm','25 cm'],'2 m is 200 cm, and 200 + 5 = 205 cm.'],
   ['Which is longer: 1 m 50 cm or 105 cm?','1 m 50 cm',['105 cm','They are the same'],'1 m 50 cm is 150 cm, and 150 is more than 105.']])});}

/* ======================= f-me: Grams and kilograms (Year 3) ======================= */
{const kind=it=>{const l=ln(it);return /Read the scale/.test(l)?'scale':/How many grams are in/.test(l)?'conv':'est'};
 const walk=it=>{const l=ln(it),k=kind(it);
  if(k==='scale'){const st=N(it.help)[0],v=+N(A(it))[0],n=Math.round(v/st);
   return[B(`The labels go up in ${2*st}s. There is one mark halfway between two labels. What is each mark worth?`,sc(it)),
    B('Now count the marks from 0 to the pointer. Go up by that much each time. Is the pointer on a label? Then just read it.'),
    RV(v%(2*st)===0?`The pointer is right on the ${v} label, so it shows ${v} g. (Each mark is half of ${2*st}, which is ${st} g.)`:`Each mark is half of ${2*st}: ${st} g. Count ${pl(n,'mark')}: ${upto(0,n,st).join(', ')}. It shows ${v} g.`)]}
  if(k==='conv'){const kg=N(l)[0],half=/half/.test(l),g=kg*1000+(half?500:0);
   return[B('1 kilogram is 1000 grams, so times the kilograms by 1000.'),B(half?`${kg} ${kg===1?'kilogram':'kilograms'} is ${kg} lots of 1000 grams. Then half a kilogram is 500 grams more.`:`So ${kg} kilograms is ${kg} lots of 1000 grams.`),
    RV(`${kg} × 1000 = ${kg*1000}${half?`, and ${kg*1000} + 500 = ${g}`:''}. So it is ${g} g. Not ${kg*100+(half?50:0)}: a kilogram is 1000 grams, not 100.`)]}
  const t=(l.match(/heavy is (.+)\?/)||[])[1]||'it';const kgA=/kg/.test(D(it));
  return[B(`Picture holding ${t}. Is it heavy, like a bag of sugar or heavier? Or light, like a few paper clips?`),B('Heavy things are weighed in kilograms. Light things are weighed in grams. Look at the unit in each choice.'),
   RV(`${cap(t)} is ${kgA?'heavy, so we use kilograms':'light, so we use grams'}: about ${D(it)}.`)]};
 fix('f-me','Grams and kilograms',{lesson:lesson('L:f-me:Grams and kilograms',[
   B('1 kilogram is 1000 grams. A bag of sugar is about 1 kilogram. A paper clip is about 1 gram.',chips(['1 kg = 1000 g','bag of sugar ≈ 1 kg','paper clip ≈ 1 g']),{say:'1 kilogram is 1000 grams. A bag of sugar is about 1 kilogram. A paper clip is about 1 gram.'}),
   B('1 kg is 1000 g. So 10 kg is 10 × 1000 = 10000 g. Half a kilogram is 500 g. So 10 and a half kilograms is 10500 g.'),
   B('On a scale, first work out what each mark is worth. Labels 0, 20, 40 with one mark between: each mark is 10 g. Pointer 7 marks after 0: 10, 20, 30, 40, 50, 60, 70. It shows 70 g.',V.nl(0,80,[],{step:10,marks:[70]})),
   B('To guess a weight, compare with things you know: as heavy as a bag of sugar or more, use kilograms; light like a few paper clips, use grams.')],walk),walk,
  cue:W0(it=>({scale:'What is each mark worth? Then count the marks from 0 to the pointer.',conv:/half/.test(ln(it))?'1 kilogram is 1000 grams. Times the kilograms by 1000, then add 500 for the half.':'1 kilogram is 1000 grams. Times the kilograms by 1000.',est:'Is it heavy, like a bag of sugar? Use kilograms. Is it light, like a paper clip? Use grams.'})[kind(it)]),
  why:mc([['Why is 3 kg the same as 3000 g, not 300 g?','1 kg is 1000 grams',['1 kg is 100 grams','Grams are heavier than kilograms'],'1 kg is 1000 grams. So 3 kg is 3 lots of 1000.'],
   ['Half a kilogram is how many grams?','500 g',['50 g','5 g'],'1 kilogram is 1000 grams, and half of 1000 is 500.'],
   ['Which would you weigh in grams?','A grape',['A bike','A sofa'],'A grape is light, like a paper clip or two, so grams. Bikes and sofas are heavy: kilograms.']])});}

/* ======================= f-me: Convert units (Year 4) ======================= */
{const CONV={km:{m:1000},m:{cm:100,mm:1000},cm:{mm:10},kg:{g:1000},l:{ml:1000}};
 const NM={km:'kilometres',m:'metres',cm:'centimetres',mm:'millimetres',kg:'kilograms',g:'grams',l:'litres',ml:'millilitres'};
 const NM1={km:'kilometre',m:'metre',cm:'centimetre',mm:'millimetre',kg:'kilogram',g:'gram',l:'litre',ml:'millilitre'};
 const parse=it=>{const m=bg(it).match(/^([\d.,]+) (\w+) = \? (\w+)$/);if(!m)return null;const n=T.num(m[1]),a=m[2],c=m[3];const down=!!(CONV[a]&&CONV[a][c]);const k=down?CONV[a][c]:CONV[c][a];return{n,a,c,down,k}};
 const walk=it=>{const p=parse(it);if(!p)return[B('Which unit is bigger? Big to small: multiply. Small to big: divide.'),RV(`The answer is ${A(it)}.`)];const {n,a,c,down,k}=p;
  if(down){const v=n*k;return[B(`1 ${NM1[a]} = ${k} ${NM[c]}.`),B(`${cap(NM[a])} to ${NM[c]} is big to small. So there will be more of them. Multiply ${n} by ${k}.`),
   RV(`${n} × ${k} = ${v}. So ${n} ${a} = ${v} ${c}. Not ${n*k/10}: 1 ${NM1[a]} is ${k} ${NM[c]}.`)]}
  const v=n/k;return[B(`1 ${NM1[c]} = ${k} ${NM[a]}.`),B(`${cap(NM[a])} to ${NM[c]} is small to big. So there will be fewer of them. Divide ${n} by ${k}.`),
   RV(`${n} ÷ ${k} = ${v}. So ${n} ${a} = ${v} ${c}. Check: ${v} × ${k} = ${n}.`)]};
 fix('f-me','Convert units',{lesson:lesson('L:f-me:Convert units',[
   B('Key facts: 1 km = 1000 m. 1 m = 100 cm. 1 cm = 10 mm. 1 kg = 1000 g. 1 litre = 1000 ml.',chips(['1 km = 1000 m','1 m = 100 cm','1 cm = 10 mm','1 kg = 1000 g','1 l = 1000 ml']),{say:'1 kilometre is 1000 metres. 1 metre is 100 centimetres. 1 centimetre is 10 millimetres. 1 kilogram is 1000 grams. 1 litre is 1000 millilitres.'}),
   B('Big unit to small unit: multiply. Each big unit holds many small ones, so the number gets bigger. 12 kg = 12 × 1000 = 12000 g.'),
   B('Small unit to big unit: divide. It takes many small units to make one big one, so the number gets smaller. 1200 cm = 1200 ÷ 100 = 12 m.',chips(['big → small: ×','small → big: ÷']),{say:'Small unit to big unit: divide. It takes many small units to make one big one, so the number gets smaller. 1200 centimetres divided by 100 is 12 metres.'})],walk),walk,
  cue:W0(it=>{const p=parse(it);if(!p)return 'Big unit to small unit: multiply. Small unit to big unit: divide.';return p.down?`Big unit to small unit: multiply. 1 ${p.a} = ${p.k} ${p.c}.`:`Small unit to big unit: divide. 1 ${p.c} = ${p.k} ${p.a}.`}),
  why:mc([['Changing kilograms into grams, should the number get bigger or smaller?','Bigger, because each kilogram is 1000 grams',['Smaller, because grams are tiny','It stays the same'],'Small units fit many times into a big one, so you need more of them.'],
   ['Why do we divide to change centimetres into metres?','100 centimetres make 1 metre',['Because metres are smaller','We always divide'],'A metre is the bigger unit. So it takes fewer of them. Divide by 100.'],
   ['How many millimetres are in 1 centimetre?','10',['100','1000'],'Each centimetre is split into 10 tiny millimetre spaces.']])});}

/* ======================= f-me: Perimeter of shapes (Year 4) ======================= */
{const walk=it=>{const [w,h]=N(ln(it));const P=2*(w+h);
  return[B(`Opposite sides of a rectangle are equal, so the four sides are ${w}, ${h}, ${w} and ${h} cm.`,sc(it)),B('Add the two lengths, add the two widths, then add those two answers together.'),
   RV(`${w} + ${w} = ${2*w}, ${h} + ${h} = ${2*h}, and ${2*w} + ${2*h} = ${P} cm. Not ${w*h}: multiplying gives the area. Not ${w+h}: that is only two sides.`)]};
 fix('f-me','Perimeter of shapes',{lesson:lesson('L:f-me:Perimeter of shapes',[
   B('The perimeter is the distance all the way round the edge of a shape.'),
   B('A rectangle has two lengths and two widths, because opposite sides are equal. Add all four sides.'),
   B('15 cm by 3 cm: 15 + 15 = 30, 3 + 3 = 6, and 30 + 6 = 36 cm.',chips(['15 + 15 = 30','3 + 3 = 6','30 + 6 = 36 cm']))],walk),walk,
  cue:'Perimeter: add all four sides. A rectangle has two lengths and two widths.',
  why:mc([['Why do we add the length twice for a rectangle?','A rectangle has two lengths, on opposite sides',['Because perimeter is always double','To make the answer bigger'],'Opposite sides of a rectangle are equal: two lengths and two widths.'],
   ['What is the perimeter of a shape?','The distance all the way round its edge',['The space inside it','The number of corners it has'],'Perimeter is the edge; the space inside is the area.'],
   ['A square has sides of 5 cm. What is its perimeter?','20 cm',['25 cm','10 cm'],'4 equal sides: 5 + 5 + 5 + 5 = 20 cm. 25 would be the area.']])});}

/* ======================= f-me: Area by counting squares (Year 4) ======================= */
{const grid=(cols,rows,cells,u=22)=>{let t='';for(let i=0;i<=cols;i++)t+=`<line x1="${10+i*u}" y1="10" x2="${10+i*u}" y2="${10+rows*u}" stroke="rgba(255,255,255,.3)"/>`;for(let j=0;j<=rows;j++)t+=`<line x1="10" y1="${10+j*u}" x2="${10+cols*u}" y2="${10+j*u}" stroke="rgba(255,255,255,.3)"/>`;
  cells.forEach(([x,y])=>t+=`<rect x="${10+x*u}" y="${10+y*u}" width="${u}" height="${u}" fill="#8f7bff" stroke="#fff" stroke-width="1.5"/>`);return dark(svg(20+cols*u,20+rows*u,t,Math.min(320,Math.round((20+cols*u)*1.4))))};
 const rows=it=>{const ys=[...String(it.scene).matchAll(/<rect x="(\d+)" y="(\d+)" width="28" height="28" fill="#8f7bff"/g)].map(m=>+m[2]);const r={};ys.forEach(y=>r[y]=(r[y]||0)+1);return Object.keys(r).sort((a,c)=>a-c).map(y=>r[y])};
 const walk=it=>{const rs=rows(it),a=A(it);
  return[B('Count the purple squares one row at a time, from the top.',sc(it)),B(rs.length?`There ${rs.length===1?'is 1 row':`are ${rs.length} rows`}. Count the squares in each row, then add the rows together.`:'Count every purple square, row by row.'),
   RV(rs.length?`Row by row: ${rs.join(', then ')}. ${rs.length>1?rs.join(' + ')+' = ':''}${a}. The area is ${a} square centimetres. Not the distance round the edge: that is the perimeter.`:`There are ${a} squares. The area is ${a} square centimetres.`)]};
 fix('f-me','Area by counting squares',{lesson:lesson('L:f-me:Area by counting squares',[
   B('Area is how much flat space a shape covers. We count the squares that cover it. Each square here is 1 square centimetre.'),
   B('Count row by row, from the top. Then you do not miss a square. Add up the rows.'),
   B('There are 3 rows, with 6 squares in each: 6 + 6 + 6 = 18 square centimetres. Equal rows can be multiplied too: 3 × 6 = 18.',grid(8,5,[1,2,3].flatMap(y=>[1,2,3,4,5,6].map(x=>[x,y]))))],walk),walk,
  cue:'Count the purple squares one row at a time, from the top, then add the rows.',
  why:mc([['Why do we count the squares row by row?','So we count every square once, and none twice',['Because rows are bigger','To make the area larger'],'Going row by row is a careful order, so no square is missed or counted twice.'],
   ['What does the area of a shape tell you?','How many squares cover it',['How far it is round the edge','How many corners it has'],'Area is the space inside. The distance round the edge is the perimeter.'],
   ['A shape has 3 rows with 4 squares in each. What is its area?','12 square centimetres',['7 square centimetres','14 square centimetres'],'4 + 4 + 4 = 12, or 3 × 4 = 12. 14 is the perimeter, not the area.']])});}

/* ======================= f-me: Metric conversions (Year 5) ======================= */
{const CONV={km:{m:1000},m:{cm:100,mm:1000},cm:{mm:10},kg:{g:1000},l:{ml:1000}};
 const NM={km:'kilometres',m:'metres',cm:'centimetres',mm:'millimetres',kg:'kilograms',g:'grams',l:'litres',ml:'millilitres'};
 const NM1={km:'kilometre',m:'metre',cm:'centimetre',mm:'millimetre',kg:'kilogram',g:'gram',l:'litre',ml:'millilitre'};
 const PL={10:1,100:2,1000:3};const f=T.fmt;const pc=p=>['','one place','two places','three places'][p];
 const parse=it=>{const m=bg(it).match(/^([\d.,]+) (\w+) = \? (\w+)$/);if(!m)return null;const n=T.num(m[1]),a=m[2],c=m[3];const down=!!(CONV[a]&&CONV[a][c]);const k=down?CONV[a][c]:CONV[c][a];return{n,a,c,down,k,p:PL[k]}};
 const walk=it=>{const q=parse(it);if(!q)return[B('Big unit to small: multiply. Small unit to big: divide.'),RV(`The answer is ${A(it)}.`)];const {n,a,c,down,k,p}=q;
  if(down){const v=+(n*k).toFixed(3);return[B(`1 ${NM1[a]} = ${f(k)} ${NM[c]}.`),B(`${cap(NM[a])} to ${NM[c]}: a big unit to a small unit, so multiply by ${f(k)}. Move every digit ${pc(p)} to the left.`),
   RV(`${f(n)} × ${f(k)} = ${f(v)}: the digits move ${pc(p)} left, ${f(n)} → ${f(v)}. So ${f(n)} ${a} = ${f(v)} ${c}. Not ${f(+(v/10).toFixed(3))} or ${f(+(v*10).toFixed(3))}: count the places.`)]}
  const v=+(n/k).toFixed(3);return[B(`1 ${NM1[c]} = ${f(k)} ${NM[a]}.`),B(`${cap(NM[a])} to ${NM[c]}: a small unit to a big unit, so divide by ${f(k)}. Move every digit ${pc(p)} to the right.`),
   RV(`${f(n)} ÷ ${f(k)} = ${f(v)}: the digits move ${pc(p)} right, ${f(n)} → ${f(v)}. So ${f(n)} ${a} = ${f(v)} ${c}. Not ${f(+(v*10).toFixed(3))} or ${f(+(v/10).toFixed(3))}: count the places.`)]};
 fix('f-me','Metric conversions',{lesson:lesson('L:f-me:Metric conversions',[
   B('Facts: 1 km = 1,000 m. 1 m = 100 cm. 1 m = 1,000 mm. 1 cm = 10 mm. 1 kg = 1,000 g. 1 litre = 1,000 ml.',chips(['1 km = 1,000 m','1 m = 100 cm','1 cm = 10 mm','1 kg = 1,000 g','1 l = 1,000 ml']),{say:'1 kilometre is 1,000 metres. 1 metre is 100 centimetres, or 1,000 millimetres. 1 centimetre is 10 millimetres. 1 kilogram is 1,000 grams. 1 litre is 1,000 millilitres.'}),
   B('To multiply by 10, 100 or 1,000, move every digit 1, 2 or 3 places to the left. To divide, move them 1, 2 or 3 places to the right.'),
   B('Big unit to small unit: multiply. 4.25 km = 4.25 × 1,000 = 4,250 m: the digits move 3 places left.',chips(['4.25 km','× 1,000','4,250 m']),{say:'Big unit to small unit: multiply. 4.25 kilometres times 1,000 is 4,250 metres: the digits move 3 places left.'}),
   B('Small unit to big unit: divide. 375 cm = 375 ÷ 100 = 3.75 m: the digits move 2 places right.',chips(['375 cm','÷ 100','3.75 m']),{say:'Small unit to big unit: divide. 375 centimetres divided by 100 is 3.75 metres: the digits move 2 places right.'})],walk),walk,
  cue:W0(it=>{const q=parse(it);if(!q)return 'Big unit to small unit: multiply. Small unit to big unit: divide.';return q.down?`Big unit to small unit: multiply by ${f(q.k)}, so the digits move ${pc(q.p)} to the left.`:`Small unit to big unit: divide by ${f(q.k)}, so the digits move ${pc(q.p)} to the right.`}),
  why:mc([['Why is 7.45 km = 7,450 m, and not 74.5 m?','Multiply by 1,000. The digits move 3 places left',['Multiply by 10: the digits move 1 place left','Divide by 1,000, because metres are smaller'],'Kilometres to metres is big to small, so multiply by 1,000, not 10.'],
   ['To change grams into kilograms, which way do the digits move?','3 places to the right: we divide by 1,000',['3 places to the left: we multiply by 1,000','They do not move'],'Grams to kilograms is small to big, so there are fewer: divide by 1,000.'],
   ['What is 0.75 litres in millilitres?','750 ml',['75 ml','7,500 ml'],'1 litre is 1,000 ml: 0.75 × 1,000 = 750 ml.']])});}

/* ======================= f-me: Imperial units (Year 5) ======================= */
{const IMPW={'About how many centimetres in 1 inch?':['A foot is about as long as a school ruler, 30 cm, and it has 12 inches.','Share the 30 cm between the 12 inches: 30 ÷ 12.','30 ÷ 12 = 2.5, so 1 inch is about 2.5 cm.'],
 'About how many kilograms in 1 pound?':['A bag of sugar weighs 1 kilogram.','It takes a little more than 2 pounds to balance the bag of sugar.','So 1 pound is a little less than half a kilogram: about half a kilogram.'],
 'About how many litres in 1 pint?':['Picture a 1 litre bottle and a pint of milk.','A little less than 2 pints fill the litre bottle.','So 1 pint is a little more than half a litre: about half a litre.'],
 'About how many centimetres in 1 foot?':['1 foot is 12 inches, and 1 inch is about 2.5 cm.','12 lots of 2.5: 10 × 2.5 = 25, and 2 × 2.5 = 5. Add them.','25 + 5 = 30, so 1 foot is about 30 cm, like a school ruler.'],
 'How many inches in 1 foot?':['Inches and feet both measure length. A foot is the bigger one.','A foot is about as long as a school ruler. Count the inch marks along the inch edge of a ruler.','There are 12 inches in 1 foot.'],
 'How many pounds in 1 stone?':['Pounds and stone both measure weight. A stone is the bigger one. It is a fact to learn.','A trick to remember it: think of two weeks. How many days is that?','Two weeks is 14 days, and 14 pounds make 1 stone.'],
 'How many ounces in 1 pound?':['Ounces and pounds both measure weight. An ounce is tiny.','Cut a pound in half, then in half again, and again, and again. Each of the smallest pieces is 1 ounce. How many pieces?','2 × 2 × 2 × 2 = 16 pieces, so 16 ounces make 1 pound.'],
 'How many pints in 1 gallon?':['A pint is about a big glass of milk. A gallon is a big container, about 4 and a half litres.','There is an old step in between: 2 pints make a quart, and 4 quarts make a gallon.','4 × 2 = 8, so 8 pints make 1 gallon.'],
 'About how many kilometres in 1 mile?':['5 miles is about 8 kilometres.','Share both by 5 to find 1 mile: 8 ÷ 5.','8 ÷ 5 = 1.6, so 1 mile is about 1.6 km.'],
 'Which unit do UK road signs use to show how far it is to the next town?':['Picture a road sign at the side of a UK road: a town name and how far away it is.','The UK did not change those signs to metric units. Which choice is an imperial unit for long distances?','UK road signs show distances in miles, and speed limits in miles per hour.'],
 'Which is longer, 1 metre or 1 yard?':['1 yard is 3 feet, and 1 foot is about 30 cm.','3 × 30 = 90, so a yard is about 90 cm. A metre is 100 cm.','100 cm is more than 90 cm, so 1 metre is a bit longer.'],
 'How many feet in 1 yard?':['A yard is about one big stride. A foot is about one school ruler.','Lay rulers end to end along a yard stick. How many fit?','3 rulers fit, so 3 feet make 1 yard.']};
 const walk=it=>{const f=IMPW[bg(it)]||['Which two units are we linking? Which is the bigger one?','Use the facts from the lesson.',''];return[B(f[0]),B(f[1]),RV(f[2]&&f[2].includes(D(it))?f[2]:`${f[2]} The answer is ${D(it)}.`.trim())]};
 fix('f-me','Imperial units',{lesson:()=>[
   B('Imperial units are old units still used in the UK. Length: inches, feet, yards and miles. Weight: ounces, pounds and stone. Here a pound is a weight, not £1 of money. Liquid: pints and gallons.',undefined,{say:'Imperial units are old units still used in the UK. Length: inches, feet, yards and miles. Weight: ounces, pounds and stone. Here a pound is a weight, not one pound of money. Liquid: pints and gallons.'}),
   B('Facts to learn: 12 inches = 1 foot. 3 feet = 1 yard. 16 ounces = 1 pound. 14 pounds = 1 stone. 8 pints = 1 gallon.',chips(['12 in = 1 ft','3 ft = 1 yd','16 oz = 1 lb','14 lb = 1 stone','8 pints = 1 gallon']),{say:'12 inches make 1 foot. 3 feet make 1 yard. 16 ounces make 1 pound. 14 pounds make 1 stone. 8 pints make 1 gallon.'}),
   B('Rough links to metric units, where ≈ means "is about": 1 inch ≈ 2.5 cm. 1 foot ≈ 30 cm. 1 mile ≈ 1.6 km. 1 pound is a bit less than half a kilogram. 1 pint is a bit more than half a litre.',undefined,{say:'1 inch is about 2 and a half centimetres. 1 foot is about 30 centimetres. 1 mile is about 1.6 kilometres. 1 pound is a bit less than half a kilogram. 1 pint is a bit more than half a litre.'}),
   B('To use a link, multiply. About how many centimetres in 2 feet? 1 foot ≈ 30 cm, so 2 feet ≈ 2 × 30 = 60 cm.',chips(['1 ft ≈ 30 cm','2 × 30 = 60','2 ft ≈ 60 cm']),{say:'To use a link, multiply. About how many centimetres in 2 feet? 1 foot is about 30 centimetres, so 2 feet is about 2 times 30, which is 60 centimetres.'}),
   {text:'Your turn. About how many centimetres in 4 inches?',say:'Your turn. About how many centimetres in 4 inches? 1 inch is about 2 and a half centimetres.',html:chips(['1 in ≈ 2.5 cm','4 in ≈ ? cm']),tap:{opts:['4 cm','10 cm','40 cm'],ans:1,no:'Not that one. 1 inch is about 2.5 cm. What is 4 lots of 2.5?'}}],
  walk,cue:W0(it=>(IMPW[bg(it)]||['Use the imperial facts and links from the lesson.'])[0]),
  why:mc([['Why do we say a mile is ABOUT 1.6 km?','1 mile is really a bit more than 1.6 km',['Because miles change size','Because it is exactly 1.6 km'],'1 mile is 1.609344 km. Rounded to one decimal place, that is 1.6 km.'],
   ['Which is heavier: 1 pound or 1 kilogram?','1 kilogram',['1 pound','They are the same'],'1 kilogram is about 2.2 pounds, so a kilogram is heavier.'],
   ['Which holds more: 1 pint or 1 litre?','1 litre',['1 pint','They are the same'],'1 pint is about 0.57 litres, a bit more than half a litre, so a litre is more.']])});}

/* ======================= f-me: Perimeter of composite shapes (Year 5) ======================= */
{const walk=it=>{const [W,H]=N(ln(it));const P=2*(W+H);
  return[B(`The across sides: the top is ${W} m. The two short ones underneath add up to ${W} m too.`,sc(it)),
   B(`The up-and-down sides: the left is ${H} m. The two short ones on the right add up to ${H} m too. Now add all the sides.`),
   RV(`${W} + ${W} = ${2*W}, ${H} + ${H} = ${2*H}, and ${2*W} + ${2*H} = ${P} m. Not ${W*H}: that is the area of the full rectangle, not the distance round.`)]};
 fix('f-me','Perimeter of composite shapes',{lesson:lesson('L:f-me:Perimeter of composite shapes',[
   B('An L-shape has 6 sides. Often only two are labelled: the top and the left side.'),
   B('The two short across sides add up to the top. The two short up-and-down sides add up to the left side. They are the full rectangle\'s sides, just moved in.'),
   B('So the perimeter of the L-shape is the same as the full rectangle round it: top + top + left + left.'),
   B('Top 15 m and left 9 m: 15 + 15 = 30, 9 + 9 = 18, and 30 + 18 = 48 m.',chips(['15 + 15 = 30','9 + 9 = 18','30 + 18 = 48 m']))],walk),walk,
  cue:'The short sides add up to the long ones. So add the top twice and the left side twice.',
  why:mc([['This L-shape fits inside a rectangle. Why is the perimeter the same?','The short sides just move inwards',['Because the L-shape has the same area','Because all its sides are equal'],'We cut a corner out. Two sides move inwards. They still add up to the top and the left side.'],
   ['An L-shape is 15 m across the top and 7 m down the left side. What is its perimeter?','44 m',['22 m','30 m'],'15 + 15 + 7 + 7 = 44 m. 22 m is only two sides, and 30 m is only the two across sides.'],
   ['How many sides does an L-shape have?','6',['4','8'],'Count round it: top, right, a short across side, a short up-and-down side, bottom, left: 6 sides.']])});}

/* ======================= f-me: Area of rectangles (Year 5) ======================= */
{const walk=it=>{const [w,h]=N(bg(it));const u=/cm/.test(bg(it))?'cm':'m';
  return[B(`Picture it covered in 1 ${u} squares: ${h} rows with ${w} squares in each row.`,sc(it)),B(`Equal rows make an array, so multiply: area = length × width = ${w} × ${h}.`),
   RV(`${w} × ${h} = ${w*h}, so the area is ${w*h} ${u}². Not ${2*(w+h)}: adding all the sides gives the perimeter.`)]};
 fix('f-me','Area of rectangles',{lesson:lesson('L:f-me:Area of rectangles',[
   B('Area is the space a flat shape covers, counted in squares. A square 1 cm by 1 cm is 1 square centimetre, written 1 cm². For big things we use square metres, written m².',undefined,{say:'Area is the space a flat shape covers. We count it in squares. A square 1 centimetre by 1 centimetre is 1 square centimetre. We write it as c m with a small 2 up high. For big things we use square metres.'}),
   B('A rectangle is rows of equal squares, so we do not need to count them one by one: area = length × width.'),
   B('16 cm by 3 cm: 3 rows of 16 squares. 16 × 3 = 48, so the area is 48 cm².',chips(['3 rows of 16','16 × 3 = 48','48 cm²'])),
   B('Careful: perimeter adds the sides. Area multiplies them.')],walk),walk,
  cue:'Area of a rectangle = length × width. Multiply the two sides.',
  why:mc([['Why can we multiply to find the area of a rectangle?','It is 4 rows of 6 squares',['Because area means adding the sides','Because a rectangle has 4 sides'],'Equal rows make an array. So multiply rows × squares in each row.'],
   ['What does this unit mean?','Square centimetres: how many 1 cm squares cover it',['Centimetres times 2','Two centimetres'],'The little 2 means square: each unit is a 1 cm by 1 cm square.','<div class="tv-big">cm²</div>'],
   ['A rectangle is 20 m by 3 m. What is its area?','60 m²',['23 m²','46 m²'],'20 × 3 = 60 square metres. 23 is just 20 + 3, and 46 is the perimeter in metres.']])});}
})();
