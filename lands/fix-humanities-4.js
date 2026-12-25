/* audit 7 Dec 2026: fixes for the units in packet humanities-4 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:a-geo:g4bio, g5am, g5tz, g6grid, g6os and K:a-his:h3ord, h3life, h4rom, h4leg.
   Every bank question gets its own cue (a method reminder with no answer in it), a walk-through about THIS question
   (cue, then the likely mistake, then a reveal with the answer and the reason), and the lesson ends on a fresh TAP that is
   not a bank question and is not stated in the lesson. Understanding questions test each unit's own idea. */
(function(){const T=TEACH,V=T.v,strip=T.strip,A=T.A;
/* speech: read a map scale "1:25,000" as "1 to 25,000" */
const spk=s=>strip(s).replace(/\b(\d+):([\d,]+)\b/g,'$1 to $2');
const b=(t,h,o={})=>T.b(t,h,Object.assign({},o,{say:spk(o.say||t)}));
const rv=(t,h,o={})=>b(t,h,Object.assign({},o,{reveal:true}));
const C=V.chips;
const tl=rows=>`<div style="display:flex;flex-direction:column;gap:6px;font-size:22px;text-align:left">${rows.map(([d,t])=>`<div class="ts"><b style="display:inline-block;min-width:130px">${d}</b> ${t}</div>`).join('')}</div>`;
const card=(...ls)=>`<div style="text-align:left;font-size:23px;line-height:1.45;max-width:780px">${ls.map(l=>`<div class="ts" style="margin:3px 0">${l}</div>`).join('')}</div>`;
const tap=(text,html,opts,ans,o={})=>({text,say:spk(o.say||text),html,tap:{opts:opts.map(T.esc),ans,no:'Not that one. Look at the steps again.'}});
const end=s=>/[.!?]$/.test(s)?'':'.';
const sym=k=>{try{return window.PIC&&PIC.has&&PIC.has('osSym')?PIC.fig('osSym',{k}).replace('<figure class="pic"','<figure class="pic" style="display:inline-flex;vertical-align:middle"').replace(/width="160" height="110"/,'width="96" height="66"'):''}catch(e){return ''}};
/* a bank unit: items = {'exact question text': [cue, mistake (string, array or ''), reason]} */
const KB=(key,{lesson,items,cue0,why})=>{
 const qOf=Q=>Q&&(Q.key||Q.say)||'';
 const because={};for(const q of Object.keys(items))because[q]=items[q][2];
 /* the spoken explanation after a miss (bank field 4) is the reason, not the bare "It's X." default */
 if(/^K:a-geo:(g4bio|g5am|g5tz)$/.test(key)){const [,ld,id]=key.split(':');const L=LK.LANDS[ld];(L&&L.BANK&&L.BANK[id]||[]).forEach(it=>{if(items[it[0]])it[4]=items[it[0]][2]})}
 const walk=Q=>{const it=items[qOf(Q)];const a=A(Q);
  if(!it)return[b('Think it through: '+cue0),rv(`So the answer is: ${a}${end(a)}`)];
  const [c,m,r]=it;const ms=(Array.isArray(m)?m:[m]).filter(Boolean);
  return[b('Think it through: '+c),...ms.map(x=>b(x)),rv(`So the answer is: ${a}${end(a)} ${r}`)]};
 const cue=Q=>{if(Q&&Q.__why)return 'Read each reason. Which one really explains it, not just repeats it?';const it=items[qOf(Q)];return it?it[0]:cue0};
 return T.fix(key,{lesson,walk,cue,because,why:T.mcs(why)})};

/* ======================= g4bio: Climate zones and biomes (Year 4) ======================= */
KB('K:a-geo:g4bio',{
 lesson:[
  b('Climate zones go in bands round the Earth. The middle, near the equator, is the tropical zone. It is hot. The poles are the polar zones. They are cold. In between is the temperate zone. The UK is there.',C(['polar','temperate','tropical','temperate','polar'])),
  b('A biome is a big area with its own weather, plants and animals. To work out a biome, ask two questions: how hot is it, and how much rain falls?',C(['🌡️ how hot?','🌧️ how much rain?'])),
  b('Tropical rainforest is hot and wet all year. It has very tall trees. The Amazon is the biggest. Desert is dry. The Sahara is the biggest hot one. Savanna is grassland with a few trees. Zebras live there.',C(['hot + wet: rainforest','hot + dry: desert','hot + dry season: savanna'])),
  b('Very cold, with frozen ground called permafrost: tundra. Roots cannot dig into frozen ground, so no tall trees grow there.',C(['cold + frozen ground: tundra'])),
  b('Mild and rainy, like the UK: temperate deciduous forest. Before people cleared the land, oak and ash woods covered most of the UK. Deciduous trees drop their leaves in autumn; evergreen trees, like pines, stay green all year.',C(['🍂 deciduous','🌲 evergreen'])),
  b('Animals live where they fit. Polar bears live in the Arctic, in the far north. Almost all penguins live in the far south, around Antarctica. They never meet!',C(['🐻‍❄️ far north','🐧 far south'])),
  b('Let\'s try one. Singapore is very close to the equator. Which climate zone is it in? The equator gets the most heat from the Sun. So it is hot all year. Singapore is in the tropical zone.',card('Where is it? By the equator.','The middle band: hottest.','Singapore: tropical ✓')),
  tap('Your turn. Monkeys, parrots and jaguars live among giant trees. It is hot and rains nearly every day. Which biome is it?',C(['🐒 🦜 🐆']),['desert','tropical rainforest','tundra','savanna'],1)],
 cue0:'Ask two questions: how hot is it, and how much rain falls?',
 items:{
  "Which biome is hot and very dry?":['Ask the two questions: how hot is it, and how much rain falls? Very dry means almost no rain, so very few plants grow.','Rainforest is hot too, but it is soaking wet. Tundra is cold.','Deserts get very little rain, so they are dry, and hot deserts bake in the sun.'],
  "Which biome is hot and very wet with tall trees?":['Hot, with lots of rain all year, makes plants grow huge. Which biome is full of giant trees?','A desert is hot but dry, and the tundra is cold.','Tropical rainforests lie near the equator: hot and rainy all year, with very tall trees.'],
  "Which biome is cold with frozen ground and no tall trees?":['Frozen ground means it is cold all year. Roots cannot dig into ice, so tall trees cannot grow.','Rainforest, savanna and desert are all hot places.','Tundra is cold, with frozen ground called permafrost, so tall trees cannot grow deep roots.'],
  "Which biome has grasses, few trees, and animals like zebras?":['Zebras eat grass. Which biome is hot grassland with only a few trees?','A rainforest has too many trees for zebras. The tundra is far too cold.','Savanna is tropical grassland with a few scattered trees, home to zebras, giraffes and lions.'],
  "Before people cleared the land, which biome covered most of the UK?":['The UK is not hot and not frozen: it is mild and rainy. Which biome fits a mild, rainy place?','A rainforest needs heat all year, and the UK is not that hot.','Long ago, most of the UK was covered in woods. The trees drop their leaves in autumn. That is temperate deciduous forest.'],
  "Which is the largest hot desert in the world?":['A hot desert is hot and dry. Which choice is a desert, not a rainforest, an icy place or mountains?','The Amazon is a rainforest, and the Arctic is cold, not hot.','The Sahara, in North Africa, is the largest hot desert. Antarctica is the largest cold one.'],
  "Which is the largest rainforest in the world?":['Which choice is a rainforest? Cross out the deserts first.','The Sahara and the Gobi are deserts, so they are not rainforests.','The Amazon rainforest, in South America, is the largest rainforest on Earth.'],
  "Where do polar bears live?":['Polar bears need sea ice and cold all year. Which choice is icy, and in the far north?','Antarctica is icy too, but it is in the far south, where the penguins live.','Polar bears live in the Arctic, around the North Pole.'],
  "Where do most penguins live?":['Penguins and polar bears live at opposite ends of the Earth. Polar bears live in the far north.','The polar bears\' home is in the far north, so it is not the penguins\' home.','Almost all penguins live in the Southern Hemisphere, many around Antarctica. None live in the Arctic.'],
  "What are the trees in a deciduous forest like in winter?":['Deciduous trees change with the seasons. What happens to their leaves in autumn?','The trees that stay green all year are evergreens, a different kind.','Deciduous trees drop their leaves in autumn and stand bare all winter.'],
  "Which climate zone is near the equator?":['The Sun heats the middle of the Earth the most. Which zone is the hot band?','Polar and arctic mean icy cold, at the ends of the Earth. Temperate is the band in between.','The tropical zone lies around the equator. It is hot there all year.'],
  "Which climate zone is the UK in?":['The UK is not hot all year and not icy all year. Which zone is the band in between?','Tropical is the hot band and polar is the icy band.','The UK lies between the equator and the North Pole, in the temperate zone: not too hot, not too cold, with rain at any time of year.'],
  "Which climate zone is around the poles?":['The poles get the least heat from the Sun, so they are icy all year. Which zone is the icy band?','Tropical and equatorial both mean the hot middle of the Earth.','The polar zones are around the North and South Poles, where it is cold all year.']},
 why:[
  ['Why do tall trees not grow on the tundra?','The ground is frozen, so roots cannot grow deep',['It is too hot','Animals eat them all'],'Tundra has permafrost: frozen ground that roots cannot get into.'],
  ['Why is it hot all year near the equator?','The Sun shines most strongly on the middle of the Earth',['It is closer to the Moon','It has more volcanoes'],'Near the equator the Sun is high in the sky all year. So its heat is strongest there.'],
  ['Why is the UK in the temperate zone?','It lies between the hot tropics and the icy North Pole',['It is on the equator','It is next to the South Pole'],'The UK is between the hot middle of the Earth and the icy pole. So it is not very hot or very cold.'],
  ['Which two things decide what biome a place has?','How hot it is and how much rain falls',['How many people live there','How big the country is'],'Heat and rain decide which plants can grow, and the plants and animals make the biome.']]});

/* ======================= g5am: North and South America (Year 5) ======================= */
KB('K:a-geo:g5am',{
 lesson:[
  b('In the Americas, the capital is often not the biggest city. A capital is where the government meets, and these were chosen or built for that.',C(['USA: Washington, D.C. (biggest: New York)','Canada: Ottawa (biggest: Toronto)','Brazil: Brasília (biggest: São Paulo)'])),
  b('More capitals: Mexico City in Mexico, Buenos Aires in Argentina, Lima in Peru, Santiago in Chile and Quito in Ecuador. Hook: Mexico City has its country\'s name inside it.',C(['Mexico City','Buenos Aires','Lima','Santiago','Quito'])),
  b('Mountains run down the west side of both continents: the Rocky Mountains in North America, and the Andes in South America, the longest mountain range on land.',C(['Rockies: North America','Andes: South America'])),
  b('Brazil is the biggest country in South America: it covers almost half of it. Brazilians speak Portuguese because Portugal ruled Brazil for about 300 years. Most other South American countries speak Spanish. Chile is long and thin, between the Andes and the Pacific Ocean.',C(['Brazil: Portuguese','most others: Spanish','Chile: long and thin'])),
  b('Landmarks: the Panama Canal cuts across Central America to join the Atlantic and Pacific Oceans. Niagara Falls is a huge waterfall on the border of the USA and Canada.',C(['Panama Canal','Niagara Falls'])),
  b('Let\'s try one. What is the capital of Venezuela: Lima, Buenos Aires or Caracas? Step 1: cross out the capitals you know belong to other countries. Lima is Peru\'s and Buenos Aires is Argentina\'s. Step 2: the one left is Caracas.',card('Capital of Venezuela?','<span class="tv-x">Lima</span> is Peru. <span class="tv-x">Buenos Aires</span> is Argentina.','<span class="tv-ok">Caracas</span> is left. ✓')),
  tap('Your turn. What is the capital of Colombia? Cross out the ones you know.',C(['Colombia']),['Ottawa','Lima','Bogotá','Buenos Aires'],2)],
 cue0:'Cross out the answers you know belong somewhere else. Which one is left?',
 items:{
  "What is the capital of the USA?":['In the Americas the capital is often not the biggest city. A capital is where the government meets.','New York is the biggest US city, but being biggest does not make a city the capital.','Washington, D.C. is the US capital, where the White House is. New York is bigger, but it is not the capital.'],
  "What is the capital of Canada?":['Canada is one of the countries whose capital is not its biggest city. Which capital did you learn for Canada?','Toronto is Canada\'s biggest city, but it is not the capital.','Ottawa is Canada\'s capital, even though Toronto is the biggest city.'],
  "What is the capital of Brazil?":['Brazil\'s capital is not its biggest city. It is a new city, built in the middle of the country.','Rio de Janeiro and São Paulo are Brazil\'s biggest cities, and Lima is in Peru.','Brasília was built in the middle of Brazil and became its capital in 1960. Rio and São Paulo are bigger.'],
  "What is the capital of Argentina?":['Cross out the capitals you know belong to other countries.','Santiago is the capital of Chile, not Argentina.','Buenos Aires, on the River Plate, is Argentina\'s capital. Santiago is Chile\'s and Quito is Ecuador\'s.'],
  "What is the capital of Mexico?":['Use the hook: some capitals have their country\'s name inside them.','Cancún is a famous beach resort in Mexico, but it is not the capital.','Mexico City is the capital of Mexico: the country\'s name is in the city\'s name.'],
  "What is the capital of Peru?":['Cross out the capitals you know belong to other countries. Quito is Ecuador\'s capital.','Santiago is Chile\'s capital, not Peru\'s.','Lima, on the Pacific coast, is Peru\'s capital. Quito is the capital of Ecuador and Caracas is the capital of Venezuela.'],
  "Which mountain range runs down the west of South America?":['Two great ranges run down the west of the Americas, one in each continent. Which one belongs to the south?','The Rockies are the range in North America, not South America.','The Andes run down the whole west side of South America: the longest mountain range on land.'],
  "Which mountain range runs down the west of North America?":['Two great ranges run down the west of the Americas, one in each continent. Which one belongs to the north?','The Andes are the range in South America, not North America.','The Rocky Mountains run down the west of North America, through Canada and the USA.'],
  "Which is the biggest country in South America?":['The biggest country covers almost half of South America, and its people speak Portuguese.','Chile is long, but it is very thin, so it is not big.','Brazil covers almost half of South America, so it is the biggest country there.'],
  "Which long thin country runs down the Pacific coast of South America?":['Look for the country squeezed between the Andes and the Pacific Ocean, on the west side.','Brazil is wide, not thin, and it is on the Atlantic side.','Chile is long and thin, squeezed between the Andes and the Pacific Ocean.'],
  "Which language is spoken in Brazil?":['Brazil was ruled for about 300 years by a country in Europe, and its language stayed.','Spanish is spoken in most of South America, but Brazil is different.','Brazil was ruled by Portugal for about 300 years, so Brazilians speak Portuguese.'],
  "Which canal joins the Atlantic and Pacific Oceans?":['The canal cuts across the thin strip of land in Central America, between the two oceans.','The Suez Canal is in Egypt, and the Grand Union Canal is in England.','The Panama Canal cuts across Panama in Central America, linking the Atlantic and the Pacific.'],
  "Which huge waterfall is on the border of the USA and Canada?":['This waterfall is on a river between two of the Great Lakes, close to Toronto.','Victoria Falls is in Africa, and Angel Falls is in Venezuela.','Niagara Falls lies on the border of the USA and Canada. Victoria Falls is in Africa.']},
 why:[
  ['Why do people in Brazil speak Portuguese?','Brazil was ruled by Portugal for a long time',['Brazil is next to Portugal','Portuguese is spoken in all of South America'],'Portugal ruled Brazil for about 300 years, so its language stayed. Most other South American countries speak Spanish.'],
  ['New York is the biggest city in the USA. Why is it not the capital?','The capital is where the government meets, and that is Washington, D.C.',['New York is in Canada','New York is too small'],'A capital is the city where the government meets. The USA chose Washington, D.C. for that, so its biggest city is not its capital.'],
  ['What is the best way to find a capital you have never learned?','Cross out the capitals you know belong to other countries',['Pick the biggest city you have heard of','Pick the longest name'],'In the Americas the biggest city is often not the capital, so guessing the biggest city fails. Crossing out the ones you know leaves the right one.'],
  ['Why is the Panama Canal so useful to ships?','They can take a short cut between the two oceans',['It is the longest river in the world','It brings water to farms in Canada'],'Before the canal, ships had to sail all the way round South America. The canal is a short cut between the two oceans.']]});

/* ======================= g5tz: Time zones and trade (Year 5) ======================= */
KB('K:a-geo:g5tz',{
 lesson:[
  b('The Earth spins from west to east, so the Sun rises over places in the east first. Each place sets its clocks by its own Sun.',C(['🌍 spins → east'])),
  b('Places east of the UK are ahead. Their clocks are later. Places west of the UK are behind. In winter, at noon in London it is 7 in the morning in New York. It is 9 in the evening in Tokyo.',C(['New York (west): 7 am','London: noon','Tokyo (east): 9 pm'])),
  b('Time zones are counted from Greenwich, in London, on the 0 degree line. Its winter time is Greenwich Mean Time, or GMT. Wide countries have many time zones: Russia has eleven.',C(['Greenwich: 0°','GMT','Russia: 11 zones']),{say:'Time zones are counted from Greenwich, in London, on the 0 degree line. Its winter time is Greenwich Mean Time, or G M T. Wide countries have many time zones: Russia has eleven.'}),
  b('Trade means buying and selling goods between countries. Exports go out: ex means out, like an exit. Imports come in: im sounds like in. The UK imports bananas, because they need a hot, tropical climate.',C(['exports ➡️ out','imports ⬅️ in'])),
  b('Fair trade means farmers are paid a fair price for crops like cocoa, coffee and bananas.',C(['fair trade: a fair price'])),
  b('Land use: towns and cities are urban land (urb- comes from the Latin word for a city). The countryside is rural land. Rural fields ploughed for crops are arable land.',C(['urban: towns, cities','rural: countryside','arable: crop fields'])),
  b('Let\'s try one. It is noon in London. Is it earlier or later in Los Angeles? Los Angeles is far to the west. The Sun gets there later. So it is earlier there: in winter, 4 in the morning.',card('Los Angeles: west of London','West → behind','Earlier ✓')),
  tap('Your turn. Sydney, in Australia, is far to the east of London. When it is noon in London, is it earlier or later in Sydney?',C(['London 🕛','Sydney ?']),['earlier','later','the same'],1)],
 cue0:'East is ahead (later); west is behind (earlier).',
 items:{
  "Why do different countries have different times?":['Think about sunrise. The Earth turns: does the Sun rise everywhere at the same time?','Countries do not just pick any time: each one sets its clocks by its own Sun.','The Earth turns. So the Sun rises over different places at different times. Clocks are set to match.'],
  "When it is noon in London, is it earlier or later in New York?":['Is New York east or west of London? Remember: east is ahead, west is behind.',['New York is across the Atlantic Ocean, to the west of London.','Places to the west see the Sun after London does. Are their clocks ahead or behind?'],'New York is west of London, so its clocks are behind: at noon in London it is 7 in the morning in New York in winter.'],
  "When it is noon in London, is it earlier or later in Tokyo?":['Is Tokyo east or west of London? Remember: east is ahead, west is behind.',['Tokyo, in Japan, is far to the east of London.','Places to the east see the Sun before London does. Are their clocks ahead or behind?'],'Tokyo is far to the east, so the Sun reaches it first and its clocks are ahead: at noon in London it is 9 in the evening in Tokyo in winter.'],
  "The clock time used in the UK in winter is called...":['Time zones are counted from a place in London, on the 0 degree line. The UK uses that place\'s time in winter.','Pacific Time is used on the west coast of the USA, not in the UK.','Greenwich Mean Time is the time at Greenwich, in London, on the 0 degree line. The UK uses it in winter, and other time zones are counted from it.'],
  "How many time zones does Russia have?":['Russia is the widest country in the world, from Europe all the way to the Pacific Ocean. Wide countries need many time zones.','Each time zone is a band about 15 degrees wide, and Russia stretches nearly halfway round the world.','Russia is so wide, stretching from Europe to the Pacific, that it has eleven time zones.'],
  "What do we call buying and selling goods between countries?":['Think of shops, but between whole countries: one country sells goods and another buys them.','Tourism is people visiting places, not buying and selling goods.','Trade means buying and selling goods, between people or between countries.'],
  "What are goods sold to other countries called?":['Goods sold abroad go out of the country. Which word starts with a part that means out, like an exit?','Exits is a real word, but it means ways out of a building, not goods.','Exports go out of a country. Hook: ex means out, like an exit.'],
  "What are goods bought from other countries called?":['Goods bought from abroad come in to the country. Which word starts with a sound like in?','Exports go out of a country, so they are the opposite.','Imports come into a country. Hook: im sounds like in.'],
  "Bananas eaten in the UK are mostly...":['Can bananas grow in the cool UK? If not, they must come from other countries.','Exported would mean the UK sends them out to other countries.','Bananas need a hot, tropical climate, so the UK imports them from countries like Colombia and Costa Rica.'],
  "What is fair trade?":['Both words are clues: trade is buying and selling, and fair means just and right. Who should be treated fairly?','Giving goods away free is not trade at all.','Fair trade means farmers get a fair price for crops like cocoa, coffee and bananas.'],
  "What is land used for growing crops called?":['Crops grow in ploughed fields in the countryside. Which special word did you learn for crop fields?','Urban land has towns and cities, not crops.','Arable land is ploughed for crops like wheat and barley. Pasture is grass for animals.'],
  "What do we call land covered with towns and cities?":['Which land word comes from the Latin word for a city?','Rural means countryside, so it is the opposite.','Urban means towns and cities. It comes from urbs, the Latin word for a city.'],
  "What do we call countryside land?":['Which land word did you learn for countryside, the opposite of towns and cities?','Urban means towns and cities, so it is the opposite.','Rural means the countryside, with farms, fields and villages.']},
 why:[
  ['Why is it later in Tokyo than in London?','Tokyo is further east, so the Sun reaches it first',['Tokyo has faster clocks','Japan chose a different calendar'],'Places to the east see the Sun first, so their clocks are ahead.'],
  ['Why does the UK import bananas?','Bananas need a hot climate, and the UK is too cool',['The UK has too many bananas','Bananas grow best in snow'],'Banana plants need heat all year, so the UK buys them from tropical countries.'],
  ['Why do some people choose fair trade chocolate?','So the cocoa farmers are paid a fair price',['Because it is always free','Because it is made in the UK'],'Fair trade means the farmers who grow the cocoa get a fair price for their work.'],
  ['Why does Russia have so many time zones?','The Sun rises at very different times across it',['It has more clocks than other countries','It is close to the North Pole'],'Russia stretches nearly halfway round the world. So the Sun rises in the east hours before the west.'],
  ['Is arable land urban or rural?','Rural, because crop fields are in the countryside',['Urban, because crops grow in cities','Neither, because it is under the sea'],'Arable land is fields for crops. Fields are in the countryside. So it is rural land.']]});

/* ======================= g6os: OS map symbols (Year 6) ======================= */
KB('K:a-geo:g6os',{
 lesson:[
  b('Ordnance Survey (OS) maps use colours. On an OS Explorer map: blue for water, brown contour lines for height, and green dashed lines for public footpaths.',C(['blue: water','brown: height','green dashes: footpaths'])),
  b('Each contour line joins places at the same height. Lines close together: the height changes fast, so the land is steep. Lines far apart: the land is gentle or flat.',C(['close: steep','far apart: gentle'])),
  b('The key explains every symbol. It is also called the legend. A black square with a cross is a church with a tower. A black circle with a cross is a church with a spire. A blue P is parking. A blue triangle with a dot marks a high point.',`<div class="tv-row">${['church_tower','church_spire','parking','trig'].map(sym).join('')}</div>`),
  b('The grid: easting numbers get bigger as you go right (east); northing numbers get bigger as you go up (north). The north arrow shows which way is north, so you can turn the map to match the land.',C(['eastings → east','northings ↑ north'])),
  b('Scale: 1:25,000 means 1 cm on the map stands for 25,000 cm in real life. 100 cm make 1 m, so that is 250 m.',C(['1 cm = 25,000 cm = 250 m'])),
  b('Comparing scales: on a 1:250,000 map, 1 cm stands for 250,000 cm, which is 2.5 km. Each centimetre squeezes in ten times more land, so there is less room for detail.',C(['1:25,000: 1 cm = 250 m','1:250,000: 1 cm = 2.5 km'])),
  b('Let\'s try one. On a 1:50,000 map, how far is 1 cm in real life? Step 1: 1 cm on the map stands for 50,000 cm. Step 2: divide by 100 to change centimetres to metres: 50,000 ÷ 100 = 500. So 1 cm is 500 m.',card('1 cm → 50,000 cm','50,000 ÷ 100 = 500','1 cm = 500 m ✓'),{say:'Let\'s try one. On a 1 to 50,000 map, how far is 1 centimetre in real life? Step 1: 1 centimetre on the map stands for 50,000 centimetres. Step 2: divide by 100 to change centimetres to metres: 50,000 divided by 100 is 500. So 1 centimetre is 500 metres.'}),
  tap('Your turn. On one side of a hill, the contour lines are far apart. What is that side of the hill like?',C(['— — —','far apart']),['a steep slope','a gentle slope','a river'],1)],
 cue0:'Use the key: each colour and symbol on an OS map has one job.',
 items:{
  "On an OS map, what does a blue line usually show?":['Each colour on an OS map has a job. What is blue used for, as a thin wiggly line?','Footpaths are green dashes on OS Explorer maps, and railways are black.','OS maps use blue for water, so a thin blue line is a stream or river.'],
  "What do the brown wiggly lines on an OS map show?":['Each colour on an OS map has a job. What did you learn brown lines are for?','Rivers are blue, so these brown lines are not rivers.','Brown contour lines join places that are the same height above sea level.'],
  "If contour lines are very close together, the land is...":['Each contour line is a step up in height. Many steps close together: does the land climb quickly or slowly?','Flat land has its contour lines far apart, or none at all.','Close contour lines mean the height changes a lot in a short distance, so the slope is steep.'],
  "What is a church with a tower shown as on an OS map?":['Church symbols on OS maps are black and carry a cross. Which shape matches a tower, and which a pointed spire?','A church with a spire is the round one, so that is not the tower.','A church with a tower is a black square with a cross. A church with a spire is a black circle with a cross.'],
  "What does a blue \"P\" show on an OS map?":['Think of road signs: what does a white P on a blue sign mean?','A post office is shown by the letters PO, and a pub by PH.','A blue P is the symbol for parking, just like on road signs.'],
  "What do green dashed lines show on OS Explorer maps?":['Green dashes are routes people are allowed to walk along. What are those called?','Rivers are blue, so green dashes are not rivers.','On OS Explorer maps, public footpaths are shown as green dashed lines.'],
  "Easting numbers on a map get bigger as you go...":['Eastings are named after a direction. Which way is east on a map?','Up the map is north: that is where northing numbers grow.','Easting numbers get bigger as you go east, to the right across the map. The easting lines themselves run up and down.'],
  "Northing numbers on a map get bigger as you go...":['Northings are named after a direction. Which way is north on a map?','To the right is east: that is where easting numbers grow.','Northing numbers get bigger as you go north, up the map. The northing lines themselves run across.'],
  "What does a scale of 1:25,000 mean?":['In a scale, the first number is the map and the second number is real life, in the same unit.','It is not 25 km: 25,000 cm is only 250 m.','1:25,000 means each 1 cm on the map stands for 25,000 cm in real life. That is 250 metres.'],
  "What does the north arrow on a map show?":['A map can be turned round. What does the arrow help you find, so the map matches the land?','The wind changes all the time, so a printed arrow cannot show it.','The north arrow shows which way is north, so you can turn the map to match the land.'],
  "What is another name for a map's key?":['The key has a second, grander name. It sounds like a word for a famous old story.','The grid is the squares on the map, and the scale tells you distances.','The key is also called the legend: it lists every symbol and says what it means.'],
  "Which is more detailed: a 1:25,000 map or a 1:250,000 map?":['Work out how much land 1 cm covers on each map. Less land in each centimetre leaves room for more detail.','A bigger second number does not mean more detail: it means more land squeezed into each centimetre.','On a 1:25,000 map, 1 cm is 250 m; on a 1:250,000 map, 1 cm is 2.5 km. Each centimetre covers less land on the 1:25,000 map, so it can show more detail.'],
  "What does a triangle with a dot show on an OS map?":['This blue symbol marks a concrete post that map makers used, usually on a hill top.','A church is a black shape with a cross, not a triangle.','A blue triangle with a dot marks a triangulation pillar, a concrete post surveyors used, usually on a high point.']},
 why:[
  ['Why are contour lines close together on a steep hill?','The height changes a lot in a short distance',['The hill has more paths','The map is zoomed out'],'Each line is a step in height, so many lines close together means a steep climb.'],
  ['Why does a 1:25,000 map show more detail than a 1:250,000 map?','Each centimetre covers less land, so there is room to draw more',['It is printed in more colours','It is a newer map'],'On a 1:25,000 map, 1 cm is only 250 m. So small things like footpaths and buildings fit.'],
  ['Why do maps use symbols instead of writing words everywhere?','Symbols are small and quick to read, and the key explains them',['Words are not allowed on maps','Symbols show the height of the land'],'A tiny symbol takes up far less room than a word, and the key tells you what each one means.'],
  ['Easting lines run up and down the map. So why are they called eastings?','Their numbers get bigger as you go east',['They point to the east','They are only on maps of eastern England'],'An easting tells you how far east a place is. So the numbers grow as you go right.']]});

/* ======================= g6grid: Grid references (Year 6) ======================= */
const GKEY='K:a-geo:g6grid';
const dig=s=>String(s).split('').join(' ');
const gp=it=>{const g=String(A(it)).replace(/\D/g,'');const h=g.length/2;const six=/six-figure/.test(strip(it&&it.say||''))||g.length===6;
 const m=/Find the (.+?) on the map/.exec(strip(it&&it.say||''));return{E:g.slice(0,h),N:g.slice(h),six,sym:m?m[1]:'symbol'}};
const gwalk=it=>{const {E,N,six,sym}=gp(it);
 if(six){const e2=E.slice(0,2),n2=N.slice(0,2);
  return[b(`Find the ${sym} on the map. Go along the corridor first. Read the number of the grid line just to its left. Now picture that square split into ten strips. How many tenths across is it? Put that digit after the line number.`,it.html),
   b('Then up the stairs: the grid line just below it, read up the side, then how many tenths up. That is the three-figure northing. Write the easting first: a common slip is to put the northing first.'),
   rv(`The line on the left is ${e2} and the ${sym} is ${E[2]} tenths across: easting ${E}. The line below is ${n2} and it is ${N[2]} tenths up: northing ${N}. So the grid reference is ${E}${N}.`,C(['➡️ '+E,'⬆️ '+N]),{say:`The line on the left is ${e2} and the ${sym} is ${E[2]} tenths across: easting ${dig(E)}. The line below is ${n2} and it is ${N[2]} tenths up: northing ${dig(N)}. So the grid reference is ${dig(E+N)}.`})]}
 return[b(`Find the ${sym} on the map. Along the corridor first: put your finger on the ${sym} and slide it left to the first grid line. Read that line's number along the bottom: that is the easting.`,it.html),
  b(`Then up the stairs. Slide down from the ${sym} to the first grid line below it. Read its number up the side. That is the northing. These two lines meet at the bottom-left corner of the square. Write the easting first.`),
  rv(`The line on the left is ${E} and the line below is ${N}. Easting first, then northing: so the grid reference is ${E}${N}.`,C(['➡️ '+E,'⬆️ '+N]),{say:`The line on the left is ${E} and the line below is ${N}. Easting first, then northing: so the grid reference is ${dig(E+N)}.`})]};
T.fix(GKEY,{
 lesson:ex=>{const out=[
  b('A grid reference finds a place on a map. Remember: along the corridor, then up the stairs. The easting (across) comes first, then the northing (up).',C(['➡️ eastings first','⬆️ northings second'])),
  b('Eastings are the numbers along the bottom: they get bigger as you go east. Northings are the numbers up the side: they get bigger as you go north.',C(['bottom: eastings','side: northings'])),
  b('Four figures name a whole square. Use its bottom-left corner: the line on the left gives the easting, the line below gives the northing.',C(['line on the left: 45','line below: 67','→ 4567']),{say:'Four figures name a whole square. Use its bottom-left corner: the line on the left gives the easting, the line below gives the northing. For example, easting 45 and northing 67 give the grid reference four, five, six, seven.'}),
  b('Six figures find a spot inside the square. Split the square into ten strips each way. After the easting line, add how many tenths across; after the northing line, add how many tenths up.',C(['45 + 3 tenths → 453','67 + 8 tenths → 678','→ 453678']),{say:'Six figures find a spot inside the square. Split the square into ten strips each way. After the easting line, add how many tenths across; after the northing line, add how many tenths up. For example, easting 453 and northing 678 give four, five, three, six, seven, eight.'})];
  const g=T.genFor(GKEY);let w=null;
  if(g&&ex){const k0=ex.key;const six=gp(ex).six;for(let i=0;i<40;i++){let x;try{x=g()}catch(e){break}if(x&&!x.__why&&x.key!==k0&&gp(x).six===six){w=x;break}}}
  if(w){const ws=gwalk(w).map(x=>Object.assign({},x,{reveal:false}));ws[0]=Object.assign({},ws[0],{text:'Let\'s try one together. '+ws[0].text,say:'Let\'s try one together. '+ws[0].say});out.push(...ws)}
  if(ex&&Array.isArray(ex.opts)&&ex.ans>=0)out.push(tap(`Your turn, on a new map. ${strip(ex.say)}`,ex.html,ex.opts.map(strip),ex.ans));
  return out},
 walk:gwalk,
 cue:it=>{if(!it||it.__why)return 'Along the corridor, then up the stairs: easting first, then northing.';const {six,sym}=gp(it);
  return six?`Easting first: the line to the left of the ${sym}, then how many tenths across. Then the line below it, then how many tenths up.`
   :`Easting first: the grid line on the left of the ${sym}, read along the bottom. Then the line below it, read up the side.`},
 why:T.mcs([['Which number comes first in a grid reference?','The easting (along the corridor)',['The northing (up the stairs)','The bigger number'],'Along the corridor, then up the stairs: eastings first.'],
  ['Why does a six-figure grid reference have more digits than a four-figure one?','It points to a smaller spot inside the square',['It is for bigger maps','It shows the height'],'The extra digits split the square into tenths, so the place is found more exactly.'],
  ['For a four-figure grid reference, which corner of the square do you use?','The bottom-left corner',['The top-right corner','The middle of the square'],'The line on the left gives the easting. The line below gives the northing. They meet at the bottom-left corner.']])});

/* ======================= h3ord: Order the ages (Year 3) ======================= */
const tlAges=tl([['Stone Age','tools of stone'],['Bronze Age','copper + tin'],['Iron Age','iron'],['AD 43','Romans invade']]);
KB('K:a-his:h3ord',{
 lesson:[
  b('We name these long-ago times after what people made their tools from: first stone, then bronze, then iron. The Iron Age in Britain ended when the Romans invaded in AD 43.',tlAges),
  b('Stone tools are easy to make. For bronze, you melt copper and a little tin. Iron needs a much hotter fire. So iron came last. Stone, Bronze, Iron: "Some Bears Itch".',C(['Stone','Bronze','Iron'])),
  b('The Stone Age had three parts. Lithic means stone. Palaeo means old, meso means middle and neo means new. Farming began in the New Stone Age, the Neolithic.',C(['Palaeolithic: old','Mesolithic: middle','Neolithic: new'])),
  b('BC means before Christ. BC years count down to the year 1. So a bigger BC number is longer ago. Then come the AD years.',C(['4000 BC','→','1000 BC','→','AD 1'])),
  b('Let\'s try one. Which is longer ago: 800 BC or 2500 BC? They are both BC. The bigger BC number is longer ago. So it is 2500 BC.',card('800 BC or 2500 BC?','BC counts backwards.','Bigger number: 2500 BC ✓')),
  tap('Your turn. Which is longer ago: 1200 BC or 4000 BC?',C(['1200 BC','4000 BC']),['1200 BC','4000 BC','they are the same'],1)],
 cue0:'Stone, then bronze, then iron: "Some Bears Itch".',
 items:{
  "Which of these came first?":['Before people had metal, what did they make their tools from?','Bronze and iron are metals, and people had to learn how to make them.','The Stone Age came first, then the Bronze Age, then the Iron Age. Hook: Stone, Bronze, Iron, "Some Bears Itch".'],
  "Which age came straight after the Stone Age?":['Say the hook "Some Bears Itch". Each word starts like one of the ages, in time order.','The Iron Age came too, but later: people needed an even hotter fire to make iron.','After the Stone Age, people learned to make bronze. So the Bronze Age came next.'],
  "Which age came straight after the Bronze Age?":['Say the hook "Some Bears Itch". Each word starts like one of the ages, in time order.','The Stone Age came before the Bronze Age, not after it.','Iron needs a much hotter fire than copper. So the Iron Age came after the Bronze Age.'],
  "Who invaded Britain at the end of the Iron Age?":['The Iron Age in Britain ended in AD 43. Which of these people came to Britain that long ago?','The Victorians lived much later: less than 200 years ago.','The Romans came in AD 43. That ended the Iron Age in much of Britain.'],
  "What are the three parts of the Stone Age?":['The three parts are named palaeo, meso and neo. What do those word parts mean?','Bronze and Iron are separate ages, not parts of the Stone Age.','The Stone Age had three parts: Old (Palaeolithic), Middle (Mesolithic) and New (Neolithic).'],
  "What is the Old Stone Age also called?":['Which word part means old: palaeo, meso or neo?','Neo means new, so the Neolithic is not the old one.','"Palaeo" means old and "lithic" means stone: the Palaeolithic is the Old Stone Age.'],
  "What is the New Stone Age also called?":['Which word part means new: palaeo, meso or neo?','Palaeo means old, so the Palaeolithic is not the new one.','"Neo" means new: the Neolithic is the New Stone Age.'],
  "What is the Middle Stone Age also called?":['Which word part means middle: palaeo, meso or neo?','Neo means new, so the Neolithic is not the middle one.','"Meso" means middle: the Mesolithic is the Middle Stone Age.'],
  "When did farming begin in Britain?":['Did the very first Stone Age people farm, or hunt and gather? Farming came later, but long before metal tools.','Roman times are far too late: farming began thousands of years before the Romans came.','Farming reached Britain about 6,000 years ago, in the New Stone Age.'],
  "What does BC mean?":['BC years are counted back from the birth of Jesus. What do the two letters stand for?','"Big castle" and "British crown" just happen to start with B and C.','BC means "before Christ": years counted back from the birth of Jesus.'],
  "Which is longer ago: 3000 BC or 500 BC?":['BC years count backwards towards the year 1. Is a bigger BC number nearer to us or further back?','With BC years, the smaller number is the later one.','BC years count backwards, so the bigger BC number is longer ago: 3000 BC came before 500 BC.'],
  "Bronze is made by mixing copper with...":['Bronze is copper mixed with a little of another metal. Cornwall had lots of it.','Iron came later, in the Iron Age. It is not in bronze.','Bronze is copper mixed with a little tin. Cornwall had lots of tin.'],
  "Why were iron tools better than bronze tools?":['Think about two things. Was it easy to find? Was it hard enough to make a good tool?','A softer tool would be worse, not better.','You can find iron in many places. People learned to make it very hard. So iron tools were better.']},
 why:[
  ['Why is 3000 BC longer ago than 500 BC?','BC years count backwards, so bigger means earlier',['Bigger numbers are always later','They are the same'],'BC years count down to the year 1. So the bigger BC number is longer ago.'],
  ['Why do we call it the Bronze Age?','People made their tools and weapons from bronze',['Everything was brown','People won bronze medals'],'Each age is named after what people made their tools from.'],
  ['Why did the Iron Age come after the Bronze Age?','Iron needs a much hotter fire',['People forgot how to make bronze','Iron was brought by the Romans'],'You need fire to get metal out of rock. Iron needs a much hotter fire. So people learned it later.'],
  ['What does "lithic" mean in Neolithic and Palaeolithic?','stone',['new','metal'],'Lithic means stone: Neolithic is New Stone Age and Palaeolithic is Old Stone Age.']]});

/* ======================= h3life: Life long ago (Year 3) ======================= */
KB('K:a-his:h3life',{
 lesson:[
  b('How do we know? Nobody wrote anything down, so archaeologists study what people left behind: tools, houses and bones.',C(['🦴 bones','🪓 tools','🏠 houses'])),
  b('In the Old Stone Age there were no farms: people hunted animals and gathered berries, nuts and roots. Farming began in the New Stone Age.',C(['🏹 hunting','🫐 gathering','🌾 farming later'])),
  b('Stone Age tools were made of flint. Flint is a hard stone with sharp edges. At first people picked it up. Later they dug mines for it. Grimes Graves in Norfolk is a flint mine.',C(['flint','Grimes Graves'])),
  b('Skara Brae is a stone village in Orkney. Stonehenge is a circle of huge stones. It lines up with the midsummer sunrise. We think people met there for special days.',C(['Skara Brae: Orkney','Stonehenge: Wiltshire'])),
  b('Iron Age people lived in roundhouses. The walls were sticks and mud. The roofs were straw. They built hill forts with banks and ditches. Later they made coins.',C(['roundhouse','thatch','hill fort','coins'])),
  b('Boudica was queen of the Iceni. They lived in Norfolk and Suffolk. She fought the Romans.',C(['Boudica','Iceni: Norfolk and Suffolk'])),
  b('Let\'s try one. Why did people build forts on hills? From the top, you can see enemies far away. And it is slow and hard to climb up. So a hill was easy to defend.',card('See enemies coming ✓','Attackers must climb ✓','Easy to defend ✓')),
  tap('Your turn. Someone digs up a sharp axe. It is made of hard stone. It has no metal. Which time is it from?',C(['🪓 stone axe head']),['the Iron Age','the Stone Age','Roman times'],1)],
 cue0:'Think about what people used and made at that time.',
 items:{
  "What did Old Stone Age people do for food?":['There were no farms yet in the Old Stone Age. How else could people find food?','Big wheat farms came later, in the New Stone Age.','Old Stone Age people had no farms: they hunted animals and gathered berries, nuts and roots.'],
  "What were early Stone Age tools made from?":['Early Stone Age tools were made of a hard stone with sharp edges.','Plastic was only invented about 150 years ago.','Flint is a hard stone that breaks into sharp edges: perfect for axes, knives and arrowheads.'],
  "What is Skara Brae?":['Skara Brae has stone beds and shelves. It is on an island in the far north of Scotland. People lived there about 5,000 years ago.','The Romans never ruled that far north, so it is not a Roman fort.','Skara Brae is a New Stone Age village in Orkney. Its stone beds are still there.'],
  "What is Stonehenge?":['People began it about 5,000 years ago. That is long before the Romans or the Vikings.','Nobody lived inside it, so it is not a town or a village.','Stonehenge is a great circle of huge stones. People began it in the Stone Age.'],
  "In which county is Stonehenge?":['Stonehenge stands on Salisbury Plain, in the south-west of England.','Norfolk is in the east of England, where the Iceni lived.','Stonehenge stands on Salisbury Plain, in Wiltshire.'],
  "What did Iron Age people build on hilltops, ringed with banks and ditches?":['Iron Age people built these to keep their villages safe from attack. The name says where they are and what they are.','Castles came much later, after 1066.','Iron Age people built hill forts: hilltops ringed with banks and ditches, easy to defend.'],
  "What did Iron Age people live in?":['Archaeologists find rings of post holes where Iron Age homes stood. What shape were the houses?','Castles and tower blocks came much, much later.','Iron Age families lived in roundhouses with walls of wattle and daub.'],
  "What were roundhouse roofs made of?":['The roofs were made of plants, straw or reeds, tied on in thick bundles. What is that kind of roof called?','Glass and metal sheets were far too hard to make for a whole roof.','Roundhouse roofs were thatched with straw or reeds, which kept the rain out.'],
  "Which Iron Age queen of the Iceni fought the Romans?":['The Iceni queen lived about 2,000 years ago, in what is now Norfolk.','Victoria and Elizabeth were queens of England much, much later.','Boudica was queen of the Iceni. They fought the Romans.'],
  "The Iceni tribe lived in which part of Britain?":['Boudica\'s army attacked Colchester, in Essex, first, because it was close to Iceni land. Which choice is in the east of England, near Essex?','Cornwall is far away, in the south-west of England.','The Iceni lived in the land that is now Norfolk and north Suffolk.'],
  "What are flint mines near Thetford called?":['These are New Stone Age flint mines near Thetford, in Norfolk. Which place did you learn is in Norfolk?','Stonehenge is in Wiltshire, a long way from Norfolk.','Grimes Graves, near Thetford in Norfolk, is a field of Stone Age flint mines.'],
  "Why did people build monuments like Stonehenge?":['Stonehenge lines up with the midsummer sunrise and the midwinter sunset. What might that be for?','There are no houses or shops inside the circle.','Stonehenge lines up with the midsummer sunrise. So we think people met there on special days.'],
  "What did Iron Age people start to use for buying things?":['Late in the Iron Age, people made metal money with pictures on it.','Credit cards are very modern: about 70 years old.','Late in the Iron Age, tribes such as the Iceni made their own coins.']},
 why:[
  ['Nobody wrote about Stone Age life. How do we know about it?','From things people left behind',['From their diaries','From photographs'],'People dig up old tools and houses, like the houses at Skara Brae.'],
  ['Why was flint so good for making tools?','It breaks into very sharp edges',['It is soft and bendy','It is light like plastic'],'Flint is hard. Chip it, and it breaks with sharp edges. They can cut.'],
  ['Why did Old Stone Age people move from place to place?','They followed their food',['They liked going on holiday','Their farms kept moving'],'They had no farms. So they went where the animals and plants were.'],
  ['Why were roundhouse roofs made of straw?','Straw keeps the rain out',['Straw is very heavy','Straw was the best colour'],'Straw and reeds grew all around. Thick straw keeps the rain out.']]});

/* ======================= h4rom: The Roman invasion (Year 4) ======================= */
KB('K:a-his:h4rom',{
 lesson:[
  b('Julius Caesar came in 55 and 54 BC, but went home. Emperor Claudius conquered Britain in AD 43. Boudica fought back in AD 60. Hadrian\'s Wall was begun in AD 122. The Romans left around AD 410.',tl([['55 BC','Julius Caesar comes, then leaves'],['AD 43','Claudius conquers'],['AD 60/61','Boudica\'s revolt'],['AD 122','Hadrian\'s Wall begun'],['AD 410','Romans leave']])),
  b('Roman names for towns: Londinium is London, Camulodunum is Colchester, Eboracum is York, Aquae Sulis is Bath. Camulodunum was the first Roman capital.',C(['Londinium: London','Camulodunum: Colchester','Eboracum: York','Aquae Sulis: Bath'])),
  b('The army: a legionary was a trained foot soldier. About 5,000 legionaries made a legion. They spoke Latin.',C(['legionary: one soldier','legion: about 5,000','Latin'])),
  b('Boudica was queen of the Iceni. She burnt Colchester first. It was the Roman capital. Then she burnt London and St Albans. In the end, the Romans beat her.',C(['Colchester','London','St Albans'])),
  b('Hadrian\'s Wall runs right across northern England, from coast to coast. It marked the edge of Roman Britain, and soldiers watched over the tribes to the north.',C(['coast to coast','edge of Roman Britain'])),
  b('Let\'s try one. Which came first: Caesar\'s visit in 55 BC, or Claudius\'s conquest in AD 43? BC years come before AD years. So Caesar came first, nearly 100 years earlier.',card('55 BC or AD 43?','BC comes before AD.','55 BC ✓')),
  tap('Your turn. A Roman fort was built in AD 80, and a Roman villa in AD 300. Which was built first?',C(['fort: AD 80','villa: AD 300']),['the villa','the fort','both in the same year'],1)],
 cue0:'Put the events on the timeline: Caesar, Claudius, Boudica, Hadrian, then the Romans leave.',
 items:{
  "Which Roman leader first came to Britain in 55 BC?":['BC comes before AD. Which famous Roman general came to Britain in 55 BC and then went home?','Boudica was a British queen, not a Roman leader.','Julius Caesar came to Britain in 55 and 54 BC. But he went home without conquering it.'],
  "Which emperor conquered Britain in AD 43?":['Julius Caesar came first but went home. Which emperor sent the army that came back in AD 43 and stayed?','Alfred was an Anglo-Saxon king, hundreds of years later.','Emperor Claudius sent the army that conquered Britain in AD 43.'],
  "Which British queen led a revolt against the Romans?":['This queen led the Iceni tribe, in what is now Norfolk, about 2,000 years ago.','Victoria and Elizabeth were queens of England much, much later.','Boudica, queen of the Iceni, fought the Romans in AD 60 or 61.'],
  "Which Roman town did Boudica burn first?":['Boudica attacked the Roman capital first, because it was close to Iceni land in the east.','York and Chester are far to the north and west of the Iceni lands.','Boudica\'s army burnt Colchester first, the Roman capital, then London and St Albans.'],
  "What did the Romans call London?":['Say each Roman name out loud. Which one sounds most like a town on the Thames?','Jorvik is the Viking name for York.','The Romans founded Londinium by the Thames, and our name London comes from it.'],
  "What did the Romans call Colchester?":['Cross out the Roman names you know belong to other towns.','Londinium is London, and Aquae Sulis is Bath.','Camulodunum, now Colchester, was the first Roman capital of Britain.'],
  "Which wall did the Romans build across northern England?":['The wall is named after a Roman emperor. He ordered it to be built in AD 122.','The Great Wall is in China, and Offa\'s Dyke was built later by an Anglo-Saxon king.','Emperor Hadrian had a wall built right across northern England, from coast to coast.'],
  "Why was Hadrian's Wall built?":['The wall marked the edge of Roman Britain. Who lived on the other side?','Think about the soldiers standing on top of it. What were they watching for?','Hadrian\'s Wall marked the edge of Roman Britain. Soldiers could watch the tribes to the north.'],
  "When did the Romans leave Britain?":['The Romans ruled Britain for nearly 400 years after they arrived in AD 43.','AD 43 is when they arrived, not when they left.','Roman rule in Britain ended around AD 410, when the army was needed to defend Rome.'],
  "What was a Roman soldier called?":['A Roman foot soldier served in a legion. His name sounds like the group he served in.','Knights came much later, in the Middle Ages, and samurai were in Japan.','A legionary was a trained Roman foot soldier who served in a legion.'],
  "What was a group of about 5,000 Roman soldiers called?":['Think of what a Roman foot soldier was called. The name of his big group is hidden inside that word.','A navy fights at sea, in ships, not on land.','A legion had about 5,000 soldiers, split into groups of 80 called centuries.'],
  "Which language did the Romans speak?":['Their word for water was aqua. Their word for road was via.','English did not exist yet: it grew hundreds of years later.','The Romans spoke Latin, and lots of English words come from it.'],
  "Which Roman leader was in charge of Britain when Boudica rebelled?":['In AD 60, Britain was run by a governor sent by the emperor. Which name did you learn for the man who defeated Boudica?','Julius Caesar had died over 100 years before Boudica\'s revolt.','Suetonius Paulinus was the Roman governor of Britain, and his army defeated Boudica.']},
 why:[
  ['Why did Boudica\'s army attack Colchester first?','It was the Roman capital, close to Iceni land',['It was the biggest city in Scotland','It had no walls because it was Viking'],'Camulodunum (Colchester) was the Roman capital, near the Iceni in East Anglia.'],
  ['Why did the Romans leave Britain around AD 410?','Their army was needed to defend Rome and the empire',['They had finished building all the roads','Britain became too hot'],'Rome itself was under attack. So the soldiers were called home.'],
  ['Which came first, 55 BC or AD 43, and why?','55 BC, because BC years come before AD years',['AD 43, because 43 is smaller','They are the same year'],'BC years come before the year 1. AD years come after it. So 55 BC came nearly 100 years before AD 43.'],
  ['Why was Hadrian\'s Wall built right across the country, from coast to coast?','So nobody could walk round it into Roman Britain',['So soldiers could go swimming at both ends','Because the Romans liked long walks'],'The wall reaches the sea at both ends. So nobody could walk round it.']]});

/* ======================= h4leg: What the Romans left (Year 4) ======================= */
KB('K:a-his:h4leg',{
 lesson:[
  b('The Romans left us things we still use. Roads: they ran as straight as possible, the shortest way, so armies and carts moved fast.',C(['straight roads'])),
  b('Water: aqueducts were channels and bridges that sloped gently downhill to carry fresh water into towns. At Bath, the Romans built baths around natural hot springs, and called the town Aquae Sulis.',C(['aqueducts','Bath: Aquae Sulis'])),
  b('Buildings: a villa was a big country house with a courtyard. The forum was the town square and market. Gladiators fought in an amphitheatre. Floors had mosaics: pictures made of tiny tiles.',C(['villa','forum','amphitheatre','mosaic'])),
  b('The Romans spoke Latin. They wrote numbers with letters. I is 1, V is 5 and X is 10. July is named after Julius Caesar. August is named after the emperor Augustus.',C(['I = 1','V = 5','X = 10','July: Julius','August: Augustus'])),
  b('Gods: Jupiter was king of the gods, and Mars was the god of war. Planets are named after them.',C(['Jupiter: king','Mars: war'])),
  b('Let\'s try one. What number is the Roman numeral XII? Step 1: X is 10 and each I is 1. Step 2: add them up: 10 + 1 + 1 = 12. So XII is 12.',card('XII = X + I + I','10 + 1 + 1','= 12 ✓'),{say:'Let\'s try one. What number is the Roman numeral X I I? Step 1: X is 10 and each I is 1. Step 2: add them up: 10 plus 1 plus 1 is 12. So X I I is 12.'}),
  tap('Your turn. What number is the Roman numeral VII?',C(['VII']),['6','12','7','2'],2,{say:'Your turn. What number is the Roman numeral V I I?'})],
 cue0:'Think about what the Romans built, wrote and believed.',
 items:{
  "Why were Roman roads so useful?":['Think about the shape of a Roman road. Who needed to travel quickly?','Curved roads are longer, so they are slower, not faster.','Roman roads were as straight as possible. That is the shortest way. So soldiers could travel quickly.'],
  "Which Roman town was built around natural hot springs?":['Its Roman name was Aquae Sulis, "the waters of Sulis". Today the town is named after what the Romans built there.','Leeds and Norwich have no hot springs.','Bath has natural hot springs, and the Romans built great baths around them.'],
  "What did the Romans call Bath?":['Cross out the Roman names you know belong to other towns. Londinium is London.','Eboracum is York, not Bath.','Aquae Sulis means "the waters of Sulis", the goddess of the hot spring at Bath.'],
  "What were Roman floor pictures made of tiny tiles called?":['These floor pictures are made of thousands of tiny stone tiles. Which word did you learn for a tile picture?','Tapestries are woven from thread and hang on walls.','Mosaics are pictures made from thousands of tiny tiles called tesserae.'],
  "How did the Romans write numbers?":['Look at a clock with I, V and X on it. Whose way of writing numbers is that?','The digits 0 to 9 reached Europe much later, so the Romans did not use them.','The Romans wrote numbers with letters: I, V, X, L, C, D and M. We call them Roman numerals.'],
  "Which Roman structures carried water to towns?":['Water flows downhill. The Romans built gently sloping channels, and tall bridges to carry them across valleys.','Railways came about 1,800 years later.','Aqueducts were channels and bridges that carried fresh water downhill into towns.'],
  "Which month is named after Julius Caesar?":['Say "Julius" slowly. Which month starts with the same sound?','March is named after Mars, the god of war.','July is named after Julius Caesar: Julius, July.'],
  "Which month is named after the emperor Augustus?":['Say "Augustus" slowly. Which month name is hiding inside it?','October comes from the Latin word for eight: it was once the eighth month.','August is named after Augustus, the first Roman emperor.'],
  "What was a Roman house with a courtyard in the countryside called?":['Rich Romans had big country houses with courtyards, mosaics and their own baths. What were they called?','Roundhouses were Iron Age homes, and castles came after 1066.','A villa was a big Roman country house. It often had mosaics and its own baths.'],
  "Where did Romans watch gladiators fight?":['Gladiators needed an oval arena with rows of seats all round for the crowd.','A temple was for the gods, not for fights.','Gladiators fought in an amphitheatre: an oval arena with rows of seats all round.'],
  "What was the town square and market in a Roman town called?":['Every Roman town had an open square at its heart, for markets and meetings.','A villa was a house in the countryside, not in town.','The forum was the open square in the middle of a Roman town. People went there for markets.'],
  "Which Roman god was king of the gods?":['The king of the gods shares his name with the biggest planet.','Mars was the god of war, not the king.','Jupiter was king of the Roman gods, like Zeus for the Greeks. The biggest planet is named after him.'],
  "Which Roman god was the god of war?":['The red planet is named after the god of war. Red is the colour of battle.','Jupiter was king of the gods, not the god of war.','Mars was the Roman god of war; the red planet is named after him.']},
 why:[
  ['Why did the Romans build straight roads?','So soldiers could move quickly',['To look pretty','Because they had no maps'],'Straight roads are the shortest way, so armies and traders moved fast.'],
  ['Why did aqueducts slope gently downhill all the way?','Water flows downhill on its own, with no pumps',['To make them look pretty','So boats could sail up them'],'The Romans had no electric pumps. A gentle slope let the water run all the way to the town.'],
  ['How do you work out a Roman numeral like XII?','Add up the letters',['Multiply the letters','Count the letters'],'X is 10 and each I is 1. 10 plus 1 plus 1 is 12.'],
  ['Why do many English words come from Latin?','The Romans brought Latin here',['Latin was invented in England','The Vikings spoke Latin'],'The Romans brought Latin to Britain. People went on using it for hundreds of years.']]});
})();
