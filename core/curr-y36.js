/* Dashboard cells for Years 3 to 6 (6 Dec 2026), replacing the old one-line summaries with the NC 2014 statutory lines.
   T only where a step in the app teaches that line; the step's name is in brackets where it differs.
   (tick) = a grown-up ticks it after she shows them; (Writing Desk) = Claude marks it and a grown-up approves. Loads after every land. */
(function(){const T=1;const row=id=>CURR.flatMap(g=>g.rows).find(r=>r.id===id);
const set=(id,y,cells)=>{const r=row(id);if(!r)throw new Error('curr-y36: no row '+id);r.y[y]=cells.map(c=>[c,T])};
const addSrc=(id,ext)=>{const r=row(id),f=r.src;r.src=()=>{const a=f()||[],b=ext.flatMap(e=>extUnits(e)||[]);return a.length||b.length?a.concat(b):null}};
/* Maths */
set('pv',4,['Count in 6s, 7s, 9s, 25s and 1000s','1000 more or less','Negative numbers','Place value in four-digit numbers','Order and compare numbers beyond 1000','Round to 10, 100 or 1000','Roman numerals to 100']);
set('pv',5,['Numbers to 1,000,000','Count in powers of 10','Negative numbers in context','Round to 100,000 (Rounding big numbers)','Roman numerals to 1000 and years']);
set('pv',6,['Numbers to 10,000,000','Round any whole number','Calculate across zero']);
set('as',4,['Column adding and taking away to 4 digits','Estimate and check with the inverse','Two-step problems']);
set('as',5,['Column methods with more than 4 digits','Mental adding and taking away with big numbers','Round to check answers','Multi-step problems']);
set('as',6,['Order of operations','Estimate first, then check','Multi-step problems in context (Remainders in context, Unequal sharing problems)']);
set('md',4,['All tables to 12 × 12','Times 0, times 1 and divide by 1','Multiply three numbers','Factor pairs','Short multiplication','Scaling and correspondence problems']);
set('md',5,['Factors, multiples and common factors','Prime numbers and prime factors','Square and cube numbers','Long multiplication','Short division with remainders','Times and divide by 10, 100 and 1000']);
set('md',6,['Long division','Remainders in context','Common multiples, factors and primes']);
set('fr',4,['Equivalent fractions (Fraction families)','Count in hundredths','Non-unit fractions of amounts','Add and take away fractions','Tenths and hundredths as decimals, including ¼, ½ and ¾','Divide by 10 and 100','Round decimals to a whole number','Compare decimals']);
set('fr',5,['Compare and order fractions','Mixed numbers and improper fractions','Add fractions with related denominators','Multiply fractions by whole numbers','Decimals as fractions','Thousandths and three decimal places','Round decimals','Percentages']);
set('fr',6,['Simplify fractions','Add and take away different denominators','Multiply fractions','Divide fractions by whole numbers','Fractions to decimals','Multiply decimals','Division with decimal answers']);
set('mo',4,['Money with decimals']);set('mo',5,['Money problems with decimals']);
set('ti',4,['12-hour and 24-hour times','Hours, minutes and seconds']);
set('ti',5,['Timetables','Converting units of time']);
set('sh',4,['Acute, obtuse and right angles','Kinds of triangle and quadrilateral','Coordinates in the first quadrant','Translations','Lines of symmetry']);
set('sh',5,['Measure angles in degrees','Angles on a line and around a point','Acute, obtuse and reflex','Regular and irregular polygons','Shapes from nets','Reflection and translation']);
set('sh',6,['Parts of a circle','Angles in triangles and polygons','Vertically opposite angles','Coordinates in four quadrants','Draw shapes to exact sizes (tick)']);
set('me',4,['Convert units','Perimeter of shapes','Area by counting squares']);
set('me',5,['Metric conversions','Imperial units','Perimeter of composite shapes','Area of rectangles','Volume and capacity']);
set('me',6,['Miles and kilometres','Area of triangles and parallelograms','Volume of cuboids','Same area, different perimeter']);
set('st',4,['Bar chart problems']);
set('st',5,['Line graphs','Timetables']);
set('st',6,['Pie charts','The mean']);
{const g=CURR.find(x=>x.g==='Maths'),i=g.rows.findIndex(r=>r.id==='fr');
 if(!row('ra'))g.rows.splice(i+1,0,{id:'ra',n:'Ratio and algebra',src:()=>fairUnits('ra'),y:[null,null,null,null,null,null,
  [['Ratio',T],['Scale factors',T],['Percentages of amounts',T],['Unequal sharing problems',T],['Formulae',T],['Linear sequences',T],['Missing numbers and two unknowns',T]]]})}
addSrc('sh',['sh']);
/* English */
set('ph',4,['Read words with the Year 4 prefixes: in-, il-, im-, ir-, sub-, inter-, super-, anti-, auto-']);
set('ph',5,['Read unfamiliar words using roots, prefixes and suffixes (Year 5 and 6 word lists)']);
set('ph',6,['Word roots from Greek and Latin']);
set('rc',4,['Inference with evidence','Words in context','How a text is organised','Retrieve and record from non-fiction','Recite a poem by heart (tick)']);
set('rc',5,['Summarise main ideas across paragraphs','Figurative language','Fact and opinion','Predict from details']);
set('rc',6,['Compare texts (Two Accounts of the Titanic)','The author\'s choice of words','Language from another time (The Tyger)','Perform a speech or poem (tick)']);
set('hw',4,['Joined, legible writing (tick)']);
set('hw',5,['Quick and neat joined writing (tick)']);
set('hw',6,['Her own fluent style (tick)']);
set('sp',4,['Not words: in-, il-, im-, ir-','Prefixes: sub-, inter-, super-, anti-, auto-','ch, gue, que and sc words','ei, eigh and ey words','Apostrophes with plurals','Year 4 homophones']);
set('sp',5,['-cious and -tious','-cial and -tial','-ant or -ent','-able and -ible, -ably and -ibly','Adding endings to fer words','ie and ei','ough words','Silent letters','Year 5 and 6 word list','Year 5 and 6 homophones']);
set('sp',6,['-ance, -ancy, -ence and -ency','Hyphens after co- and re-','Tricky plurals','Word roots from Greek and Latin','Tricky Year 6 spellings']);
set('wc',4,['Fronted adverbials','Expanded noun phrases','Standard English','Pronouns to avoid repeating','Punctuating speech','Determiners','Word classes','Paragraphs around a theme (Writing Desk)']);
set('wc',5,['Relative clauses','Modal verbs and adverbs of possibility','Parenthesis','Commas for clarity','Linking ideas across paragraphs','Writing for an audience and purpose (Writing Desk)']);
set('wc',6,['Active and passive','The subjunctive','Formal and informal','Semicolons, colons and dashes','Hyphens to avoid confusion','Synonyms and antonyms','Subject and object','Bullet points and ellipsis','Choosing a style on purpose (Writing Desk)']);
row('wc').y[3]=(row('wc').y[3]||[]).concat([['Plan and write her own stories and letters (Writing Desk)',T]]);
addSrc('rc',['rc']);
/* word reading in Years 4-6 is taught by these Bee spelling steps (prefixes, the Year 5/6 word lists, word roots): feed them to the phonics row too */
{const r=row('ph'),f=r.src,PH=/^(Not words: in, il, im, ir|Prefixes: sub, inter, super, anti, auto|Year 5 and 6 word list \d|Word roots from Greek and Latin)$/;
 r.src=()=>{const a=f()||[],b=fairUnits('sp').filter(u=>PH.test(u.name));return a.length||b.length?a.concat(b):null}}addSrc('hw',['hw']);addSrc('wc',['wc']);
/* Other subjects */
set('sci',3,['Plants: parts, water and life cycles','Food groups, skeletons and muscles','Rocks, fossils and soil','Light and shadows','Forces and magnets']);
set('sci',4,['Grouping living things and classification keys','Teeth, digestion and food chains','Solids, liquids, gases and the water cycle','Sound','Electricity and circuits','Fair tests and reading results (Working like a scientist)']);
set('sci',5,['Life cycles','Growing older','Properties of materials','Dissolving and separating','Earth and space','Forces: gravity, friction, levers and pulleys']);
set('sci',6,['Classifying living things','Evolution and inheritance','The heart, blood and health','Light and electricity']);
set('geo',3,['Countries and capitals of Europe','UK counties and cities','Eight-point compass','Equator, hemispheres and tropics']);
set('geo',4,['Rivers','Mountains, volcanoes and earthquakes','Climate zones and biomes']);
set('geo',5,['North and South America','Time zones and trade','Fieldwork: map your street (tick)']);
set('geo',6,['Four- and six-figure grid references','OS map symbols']);
set('his',3,['Stone Age to Iron Age']);
set('his',4,['Romans in Britain']);
set('his',5,['Anglo-Saxons and Scots','Vikings to 1066']);
set('his',6,['Ancient Greece','Ancient Egypt and other early civilisations','A non-European society: Baghdad, Maya or Benin','Kings, queens and Parliament since 1066']);
set('fre',5,['Masculine and feminine, the and a','Plurals','être, avoir and aller','Adjectives that agree','Saying no: ne … pas']);
set('fre',6,['-er verbs','The near future (aller + verb)','My and your: mon, ma, mes','Giving opinions','Build French sentences']);
set('art',3,['Colour mixing','Sketching words','Sketchbook: draw a leaf three ways (tick)']);
set('art',4,['Great artists','Art movements']);
set('art',5,['Techniques and materials','Paint in the style of an artist (tick)']);
set('art',6,['Art through history','Make a sculpture (tick)']);
set('reason',3,['Number and letter patterns','Secret codes','Word links, odd one out and turning shapes']);
set('reason',4,['Number machines','Letter and number codes','Hidden words','Shape grids']);
set('reason',5,['Letter pairs and number rules (11+ style)','Synonyms and antonyms','Dice faces (spatial)']);
set('reason',6,['Word codes and compound words (pre-test style)','Number rules','Speed maths']);
set('mus',3,['Notes on the stave','How long notes last','Beats in a bar','Music words','Sing a song from memory (tick)']);
set('mus',4,['Orchestra families','Time signatures','Compose a 4-bar rhythm (tick)']);
set('mus',5,['Great composers','Musical periods']);
set('mus',6,['Sharps, flats and dynamics','Perform a piece of music (tick)']);
})();
