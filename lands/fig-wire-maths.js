/* maths wiring (Rainbow Fair maths stalls pv fr mo ti sh me st gp wm ra, every step Year 1 and up). Maths worker, 6 Dec 2026.
   CPA rule (concrete, pictorial, abstract): Year 1-2 number work gets pictures (number lines, base-ten blocks, bar models);
   number, fraction and algebra work from Year 3 moves to symbols ON PURPOSE (need:false). Geometry, measures and statistics
   get exact diagrams drawn from the numbers in the question (subj 'geom', LADDER level 3 from Year 3).
   Existing Fair diagrams at Year 3+ that were checked and found exact are tagged data-fid="3" with what was checked. */
(function(){
if(typeof PICW==='undefined'||typeof STALLS==='undefined')return;
/* until index.html carries the tag: <script src="lands/figs-maths-extra.js"></script> (after figs-maths.js) */
const MATHS=['pv','fr','mo','ti','sh','me','st','gp','wm','ra'];
const F=(k,p)=>PIC.fig(k,p);
const nums=s=>(String(s).replace(/<[^>]+>/g,' ').replace(/−/g,'-').match(/-?\d+(\.\d+)?/g)||[]).map(Number);
const fair=(st,name,fn,o)=>PICW.fair(st,name,fn,o);
const spec=(st,name,o)=>PICW.spec('f-'+st,name,Object.assign({subj:'geom'},o));
/* need:false reasons */
const NUM='number work: abstract symbols are the goal at this level (CPA)';
const R={num:NUM,
 words:'number words: reading the word is the skill; a counting picture would replace the reading',
 cal:'order of days, months and daily events: the words are the content',
 timew:'everyday time language: the words are the content',
 facts:'facts to recall about time and measures: the words and numbers are the content',
 conv:'unit conversion: number work in symbols is the goal at this level (CPA)',
 note:'time notation (12-hour, 24-hour, a.m./p.m.): the written notation is the content',
 cmp:'comparing numbers with units: the symbols < > = are the content',
 unit:'choosing a unit: the unit words are the content',
 clock:'interactive: she puts the hands on a drawn clock face (clock widget, exact hand positions incl. hour-hand drift); the scene shows only the time words',
 money:'money calculation: number work in symbols is the goal at this level (CPA)',
 stat:'statistics calculation (mean): abstract numbers are the goal at this level (CPA)',
 alg:'algebra and ratio arithmetic in symbols: abstract symbols are the goal at this level (CPA)'};
const NOPIC={
 pv:{'Numbers in words to 20':'words','Numbers in words to 100':'words','Hundreds, tens and ones':'num','10 or 100 more or less':'num','Biggest number to 1000':'num','Count in 4s, 8s, 50s and 100s':'num',
  'Count in 6s, 7s, 9s, 25s and 1000s':'num','1000 more or less':'num','Thousands, hundreds, tens and ones':'num','Order numbers beyond 1000':'num','Round to 10, 100 or 1000':'num','Roman numerals to 100':'num',
  'Numbers to a million':'num','Powers of 10 steps':'num','Rounding big numbers':'num','Roman numerals to 1000 and years':'num','Numbers to ten million':'num','Round any number':'num','Calculate across zero':'num'},
 fr:{'Fractions of amounts':'num'},
 mo:{'Adding money':'money','Change from £5':'money','Money with decimals':'money','Money problems with decimals':'money'},
 ti:{'Morning, afternoon, evening':'timew','Days of the week':'cal','Yesterday, today, tomorrow':'cal','Months of the year':'cal','Seconds, minutes, hours':'timew','Set the clock':'clock','Set the clock to 5 minutes':'clock','Time facts':'facts',
  'Morning or afternoon (am, pm)':'note','24-hour clock':'note','12-hour and 24-hour times':'note','Hours, minutes and seconds':'conv','Converting units of time':'conv'},
 me:{'Compare measures (< > =)':'cmp','Which unit?':'unit','Metres and centimetres':'conv','Convert units':'conv','Metric conversions':'conv','Imperial units':'facts','Miles and kilometres':'conv'},
 st:{'The mean':'stat'},
 ra:{'Percentages of amounts':'num','Unequal sharing problems':'alg','Formulae':'alg','Linear sequences':'alg','Missing numbers and two unknowns':'alg'}};
/* fr Year 4+, gp/wm Year 3+ are all number work */

/* tag an existing, checked diagram as an exact diagram (level 3) */
const tagS=(h,src)=>String(h).replace(/<(svg|table)\b/,`<$1 data-fid="3" data-src="${PIC.esc(src)}"`);
const tag=(st,name,src,where='scene')=>fair(st,name,Q=>{if(where==='ch')(Q.ch||[]).forEach(c=>{if(c&&c.h)c.h=tagS(c.h,src)});else if(Q.scene)Q.scene=tagS(Q.scene,src);return ''});
const SPEC_O={};const sp=(st,name,o)=>{SPEC_O[st+'/'+name]=o};

/* ---------- Year 1-2: pictorial number work ---------- */
const seqLine=Q=>{const v=nums(Q.big);v.push(+Q.ans);return v.length>=3?F('numLine',{vals:v}):''};
fair('pv','Count forwards and back to 100',seqLine,{after:true});
fair('pv','Count in 2s, 5s and 10s',seqLine,{after:true});
fair('pv','Count in 3s',seqLine,{after:true});
fair('pv','One more, one less to 100',Q=>F('tens',{n:nums(Q.big)[0]}));
fair('pv','Tens and ones',Q=>{if(Q.scene)return '';const v=nums(Q.big);return F('tens',{n:v.length>1?v[0]+v[1]:v[0]})});
sp('pv','Tens and ones',{cov:0.45,why:"a third of questions ('What number do the blocks make?') already draw base-ten blocks in HTML; the other two thirds get an SVG base-ten figure"});
fair('pv','More than, less than (< > =)',Q=>F('tens',{ns:nums(Q.big).slice(0,2)}));
fair('gp','Any order: 3 × 4 = 4 × 3',Q=>{if(Q.scene||/÷/.test(Q.big))return '';const [a,k]=nums(Q.big);return F('array',{r:Math.min(a,k),c:Math.max(a,k)})});
sp('gp','Any order: 3 × 4 = 4 × 3',{cov:0.5,why:"the 'is a ÷ b the same as b ÷ a?' third is about symbols (division does not commute); the times questions show an array"});
fair('wm','Story sums: adding and taking away',Q=>{const [x,y]=nums(Q.line),a=+Q.ans;
 return a===x+y?F('partWhole',{whole:'?',parts:[[x,x],[y,y]]}):F('partWhole',{whole:x,parts:[[y,y],['?',a]]})},{after:true});
fair('wm','Fact families: + and −',Q=>{const v=nums(Q.big);if(v.length<3)return '';const [a,b,c]=v;return F('partWhole',{whole:c,parts:[[a,a],[b,b]]})});
fair('gp','Story sums: times and sharing',Q=>{const L=Q.line,[p,q]=nums(L);
 if(/shared between/.test(L))return F('groups',{whole:p,n:q,each:'?'});
 if(/ of \d+\./.test(L))return F('groups',{whole:p,n:'?',each:q,total:p});
 const firstIsEach=/^Each|hops/.test(L);const n=firstIsEach?q:p,each=firstIsEach?p:q;return F('groups',{whole:'?',n,each})},{after:true});

/* ---------- Year 3+: tag checked diagrams ---------- */
tag('ti','Time to the minute','Checked: 60 minute marks, hour hand at (h + m/60) × 30°, minute hand at m × 6°');
tag('ti','Roman numeral clocks','Checked: Roman numerals I to XII at 30° steps, hands at true positions incl. hour-hand drift');
sp('ti','Roman numeral clocks',{cov:0.35,why:"half the questions are 'Which Roman numeral means n?' (symbol recall, no clock needed)"});
tag('ti','Timetables','Checked: every time is the previous time plus the stated gap; stations in real line order (Norwich, Diss, Stowmarket, Ipswich, Colchester)');
tag('sh','Right angles','Checked: each choice is drawn at its true angle (90° and the distractors)','ch');tag('sh','Right angles','Checked: the angle and the turn are drawn at their true size');/* audit 7 Dec: scene pictures for the new Year 3 angle questions */
tag('sh','Parallel or perpendicular','Checked: parallel lines equal direction, perpendicular lines at 90°');
tag('sh','Perimeter','Checked: rectangle drawn on 1 cm squares at the stated width and height');
tag('sh','Acute, obtuse and right angles','Checked: angle drawn at its true size');
tag('sh','Coordinates','Checked: unit grid, dot exactly at (x, y)');
tag('sh','Coordinates in four quadrants','Checked: equal unit axes, dot exactly at (x, y)');
tag('me','Millimetres','Checked: 10 cm ruler with 1 mm marks, bar from 0 to the stated length');
tag('me','Grams and kilograms','Checked: dial marks equally spaced, pointer at the true value');
sp('me','Grams and kilograms',{cov:0.2,why:"only the 'read the scale' third has a dial; estimating and converting grams are number/word questions"});
tag('me','Area by counting squares','Checked: unit squares, area = number of shaded squares');
tag('me','Perimeter of composite shapes','Checked: L-shape drawn to scale on equal axes, outer sides as stated');
tag('st','Bar charts','Checked: bar heights match the values on the scale');
tag('st','Tables','Checked: table values are the data asked about');
tag('st','Bar chart problems','Checked: bar heights match the values on the scale (steps of 5)');
tag('st','Line graphs','Checked: points plotted at their true values on an even scale');
tag('fr','Which fraction is bigger?','Checked: bars the same length, each cut into equal parts');
tag('fr','Tenths','Checked: bar cut into 10 equal parts');
tag('fr','Equivalent fractions','Checked: both bars the same length, equal parts');
fair('fr','Add fractions',Q=>{const m=[...String(Q.big).matchAll(/<b>(\d+)<\/b><i>(\d+)<\/i>/g)].map(x=>[+x[1],+x[2]]);if(m.length<2)return '';return F('fracBar',{d:m[0][1],ab:[m[0][0],m[1][0]]})},{replace:true});

/* ---------- Year 3+: shape ---------- */
const SHN=['equilateral triangle','isosceles triangle','scalene triangle','right-angled triangle','square','rectangle','rhombus','trapezium','parallelogram','kite','regular pentagon','regular hexagon','regular octagon','circle'];
fair('sh','Kinds of triangle and quadrilateral',Q=>{const n=SHN.includes(Q.ans)?Q.ans:String(Q.big).replace(/^An? /,'');return SHN.includes(n)?F('shape',{name:n}):''});
fair('sh','Translations',Q=>{const [x,y]=nums(Q.line);return F('grid',{pts:[[x,y,'start']]})});
fair('sh','Lines of symmetry',Q=>F('shape',{name:String(Q.big).trim()}));
const REG={'A rhombus that is not a square':'rhombus','A right-angled triangle':'right-angled triangle','A pentagon with every side 4 cm and every angle 108°':'regular pentagon',
 'A hexagon with every side 3 cm and every angle 120°':'regular hexagon','A kite with two short sides and two long sides':'kite','A parallelogram that is not a rectangle':'parallelogram','An equilateral triangle':'equilateral triangle','A trapezium':'trapezium','A scalene triangle':'scalene triangle','A rectangle that is not a square':'rectangle','A square':'square'};
fair('sh','Regular and irregular polygons',Q=>REG[Q.big]?F('shape',{name:REG[Q.big]}):'');
fair('sh','Shapes from nets',Q=>F('net',{solid:Q.ans}));
fair('sh','Measure angles in degrees',Q=>F('protractor',{deg:parseInt(Q.ans)}),{replace:true});
fair('sh','Angles on a line and around a point',Q=>{const v=nums(Q.big);return /360/.test(Q.big)?F('pointAngles',{ab:[v[0],v[1]]}):F('lineAngles',{a:v[0]})});
fair('sh','Acute, obtuse and reflex',Q=>{const d=nums(Q.big)[0];return F('angle',{deg:d,w:520,h:d>180?370:270})});
/* audit 7 Dec 2026: 'Reflection and translation' (Year 5) now draws its own first-quadrant grid with the mirror line or the triangle, so no axes picture is added here */
const CW=['arc','radius','sector','centre','chord','circumference','diameter'];
fair('sh','Parts of a circle',Q=>{const L=Q.line,v=nums(L);
 if(/diameter of \d+/.test(L))return F('circleQ',{parts:[['diameter',v[0]+' cm'],['radius','?','#2563a8']]});
 if(/radius of \d+/.test(L))return F('circleQ',{parts:[['radius',v[0]+' cm'],['diameter','?','#2563a8']]});
 return CW.includes(Q.ans)?F('circleQ',{parts:[[Q.ans,'?','#c0262d']]}):''});
const NG={'equilateral triangle':3,square:4,'regular pentagon':5,'regular hexagon':6,'regular octagon':8,'regular nonagon':9,'regular decagon':10,'regular dodecagon':12};
fair('sh','Angles in triangles and polygons',Q=>{const v=nums(Q.big);if(NG[Q.big])return F('polyAngle',{n:NG[Q.big]});if(v.length===2)return F('tri2',{ab:v});if(v.length===3)return F('quadAngles',{abc:v});return ''});
fair('sh','Vertically opposite angles',Q=>F('cross',{a:nums(Q.big)[0],ask:/vertically opposite/.test(Q.line)?'opp':'adj'}));

/* ---------- Year 3+: measures ---------- */
fair('me','Perimeter of shapes',Q=>{const [w,h]=nums(Q.line);return F('area',{type:'rect',b:w,h,u:'cm'})},{replace:true});
fair('me','Area of rectangles',Q=>{const [b,h]=nums(Q.big);const u=/cm/.test(Q.big)?'cm':'m';return F('area',{type:'rect',b,h,u})});
fair('me','Volume and capacity',Q=>/cubes/.test(Q.line)?F('cubeStack',{lwh:nums(Q.big).slice(0,3)}):'');
sp('me','Volume and capacity',{cov:0.35,why:"half the questions build a box from 1 cm cubes (drawn cube by cube); the other half estimate capacity of everyday things in words"});
fair('me','Area of triangles and parallelograms',Q=>{const [b,h]=nums(Q.line);return /triangle/i.test(Q.line)?F('area',{type:'tri',b,h,u:'cm'}):F('para2',{b,h,u:'cm'})});
fair('me','Volume of cuboids',Q=>{const v=nums(Q.line);const u=/\d+ m /.test(Q.line)?'m':'cm';return F('cuboid',{lwh:v.slice(0,3),u})});
fair('me','Same area, different perimeter',Q=>{const v=nums(Q.line);if(v.length>=5)return `<div style="display:flex;gap:16px;justify-content:center;align-items:flex-end;flex-wrap:wrap">${F('area',{type:'rect',b:v[2],h:v[1],u:'cm'})}${F('area',{type:'rect',b:v[4],h:v[3],u:'cm'})}</div>`;return F('area',{type:'rect',b:v[2],h:v[1],u:'cm'})});

/* ---------- Year 4+: negative numbers (number line / thermometer) ---------- */
fair('pv','Negative numbers',Q=>{if(/colder/.test(Q.line)){const [s]=nums(Q.big);return F('thermo2',{lo:-15,hi:10,v:s,marks:[[s,'now '+s+'°C','#2563a8']]})}return seqLine(Q)},{after:true});
fair('pv','Negative numbers in context',Q=>{const v=nums(Q.big);if(/warmer/.test(Q.line))return F('thermo2',{lo:-15,hi:15,marks:[[v[0],v[0]+'°C','#2563a8'],[v[1],v[1]+'°C','#c0262d']]});
 return F('thermo2',{lo:Math.min(-15,Math.floor(Math.min(...v)/5)*5),hi:Math.max(15,Math.ceil(Math.max(...v)/5)*5)})});

/* ---------- Year 6: statistics and ratio ---------- */
fair('st','Pie charts',Q=>{const v=nums(Q.big);if(/Half/.test(Q.big))return F('pie',{sectors:[[180,'#a8dcb0','football'],[180,'#e6e0f0','']]});
 return F('pie',{sectors:[[v[0],'#f48fb1',''],[360-v[0],'#8fc1f0','']],mark:0})},{replace:true});
fair('ra','Ratio',Q=>{const v=nums(Q.big);if(/in the ratio/.test(Q.big))return F('barModel',{ab:[v[1],v[2]],names:['1st','2nd'],note:`${v[0]} sweets shared in the ratio ${v[1]} : ${v[2]}`});return F('barModel',{ab:[v[0],v[1]],names:['red','blue']})});
fair('ra','Scale factors',Q=>{const L=Q.line,v=nums(L);if(/map/.test(L))return F('mapScale',{km:v[1],cm:v[2]});
 const side=+(L.match(/the (\d+) cm side/)||[])[1],[w,h,k]=v;return F('enlarge',{whk:[side,side===w?h:w,k]})});

/* ---------- spec every maths step, Year 1 and up ---------- */
for(const st of MATHS){const S=STALLS.find(x=>x.id===st);if(!S)continue;for(const s of S.steps){if(!(s.y>=1))continue;const nm=s.name;
 const r=(NOPIC[st]||{})[nm]||((st==='gp'||st==='wm')&&s.y>=3?'num':0)||(st==='fr'&&s.y>=4?'num':0);
 if(r){spec(st,nm,{y:s.y,need:false,why:R[r]});continue}
 const o=SPEC_O[st+'/'+nm]||{};spec(st,nm,Object.assign({y:s.y,need:true},o))}}
})();
