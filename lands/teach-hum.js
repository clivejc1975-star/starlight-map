/* Lessons, walk-throughs and understanding questions for the Discovery Academy humanities, reasoning and grown-up rooms:
   a-geo Map Room, a-his Time Gallery, a-rsn Puzzle Chamber, a-wri Writing Desk, a-show Show a Grown-up.
   Bank skills use T.bank with a reason for every question (keyed by the exact question text).
   Puzzle generators get a walk that solves THIS puzzle step by step (letter shifts letter by letter, rules tested line by line). */
(function(){
const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,esc=T.esc,strip=T.strip;
const LD=id=>LK.LANDS[id];
const yOf=(room,id)=>{const L=LD(room);return L&&L.Y?L.Y[id]:undefined};
const beats=xs=>xs.map(x=>typeof x==='string'?b(x):x);
const card=(...ls)=>`<div style="text-align:left;font-size:23px;line-height:1.45;max-width:780px">${ls.map(l=>`<div class="ts" style="margin:3px 0">${l}</div>`).join('')}</div>`;
const tl=rows=>`<div style="display:flex;flex-direction:column;gap:6px;font-size:22px;text-align:left">${rows.map(([d,t])=>`<div class="ts"><b style="display:inline-block;min-width:130px">${d}</b> ${t}</div>`).join('')}</div>`;
const ask=ex=>`${ex.html||''}<div style="font-size:24px;margin-top:6px">${esc(strip(ex.say))}</div>`;
const BANK=(room,id,lesson,because,why)=>T.bank(`K:${room}:${id}`,{y:yOf(room,id),lesson:beats(lesson),because,why:why||[]});
const GEN=(room,id,intro,walk,why)=>{const key=`K:${room}:${id}`;T.add(key,{y:yOf(room,id),lesson:T.les(intro,walk,{askHtml:ask}),walk,cue:it=>{const w=walk(it);return w&&w[0]&&w[0].text},why:typeof why==='function'?why(key):why})};
const C=V.chips;

/* ======================= MAP ROOM (a-geo) ======================= */
BANK('a-geo','g3cap',[
 b('Every country has a capital city, where its government meets.',C(['France → Paris','Spain → Madrid','Italy → Rome','Germany → Berlin'])),
 b('Memory hooks help. bERlin and gERmany both hide "er". Brussels and Belgium both begin with B.',C(['bERlin · gERmany','Brussels · Belgium','PORTugal → Lisbon, a port'])),
 b('Stuck? Cross out capitals you know belong to other countries. The one left is usually right.',card('Capital of Portugal?','<span class="tv-x">Paris</span> is France. <span class="tv-x">Rome</span> is Italy. <span class="tv-x">Oslo</span> is Norway.','<span class="tv-ok">Lisbon</span> is left. ✓')),
 b('Picture the map. From west to east: Lisbon, Madrid, Paris, Berlin, Warsaw.',C(['Lisbon','Madrid','Paris','Berlin','Warsaw']))
],{
 "What is the capital city of France?":"The Eiffel Tower stands in Paris, the capital of France, on the River Seine.",
 "What is the capital city of Spain?":"Madrid sits right in the middle of Spain. Hook: Madrid is the heart of Spain.",
 "What is the capital city of Italy?":"Rome, home of the Colosseum, is the capital of Italy. People say all roads lead to Rome.",
 "What is the capital city of Germany?":"Berlin is Germany's capital and biggest city. Hook: bERlin and gERmany both hide 'er'.",
 "What is the capital city of Portugal?":"Lisbon is a port on Portugal's Atlantic coast. Hook: PORTugal has a port for its capital.",
 "What is the capital city of Greece?":"Athens is named after the goddess Athena, and it is the capital of Greece.",
 "What is the capital city of Ireland?":"Dublin, on the River Liffey, is the capital of Ireland. Belfast is in Northern Ireland, part of the UK.",
 "What is the capital city of Norway?":"Oslo sits at the top of a long fjord and is Norway's capital. Hook: an O in Norway, and two in Oslo.",
 "What is the capital city of Sweden?":"Stockholm is built on fourteen islands and is Sweden's capital. Hook: Sweden and Stockholm both start with S.",
 "What is the capital city of Denmark?":"Copenhagen, home of the Little Mermaid statue, is the capital of Denmark.",
 "What is the capital city of Poland?":"Warsaw, on the River Vistula, is the capital of Poland.",
 "What is the capital city of Austria?":"Vienna, on the River Danube, is Austria's capital, where Mozart lived and worked.",
 "What is the capital city of Belgium?":"Brussels is Belgium's capital. Hook: Brussels sprouts and Belgium both begin with B.",
 "What is the capital city of the Netherlands?":"Amsterdam, the city of canals, is the capital of the Netherlands, though the government meets in The Hague.",
 "What is the capital city of Switzerland?":"Bern is Switzerland's capital, even though Zurich and Geneva are bigger. A bear is the symbol of Bern.",
 "What is the capital city of Finland?":"Helsinki is Finland's capital, on the Baltic Sea. Hook: fINland and helsINki both hide 'in'.",
 "What is the capital city of Hungary?":"Budapest grew from towns called Buda and Pest, on either side of the Danube, in Hungary.",
 "What is the capital city of the Czech Republic?":"Prague, with its castle and Charles Bridge, is the capital of the Czech Republic."},T.mcs([
 ['Ben has never heard of Bern. Which is the best way to work out the capital of Switzerland?','Cross out the capitals he knows belong to other countries',['Pick the longest name','Always pick the first answer'],'Crossing out the ones you know (elimination) leaves the right one.'],
 ['Which hook helps you remember the capital of Germany?','bERlin and gERmany both hide "er"',['Berlin starts with B like Belgium','Berlin is by the sea'],'bERlin and gERmany share "er", so they go together.']]));
BANK('a-geo','g3cty',[
 b('Turn it round: if you know the capital, find its country.',C(['Paris → France','Rome → Italy','Madrid → Spain'])),
 b('Use the same hooks: Brussels and Belgium both begin with B. Stockholm and Sweden both begin with S.',C(['Brussels · Belgium','Stockholm · Sweden'])),
 b('Use clues in the name: Athens is named after Athena, a Greek goddess, so it is in Greece.',C(['Athens → Athena → Greece'])),
 b('Cross out countries whose capitals you already know. The one left is the answer.',card('Warsaw is the capital of...','<span class="tv-x">France</span> has Paris. <span class="tv-x">Spain</span> has Madrid.','<span class="tv-ok">Poland</span> ✓'))
],{
 "Paris is the capital city of which country?":"Paris, city of the Eiffel Tower, is the capital of France.",
 "Madrid is the capital city of which country?":"Madrid is in the very middle of Spain and is its capital.",
 "Rome is the capital city of which country?":"Rome, city of the Colosseum, is in Italy, the boot-shaped country.",
 "Berlin is the capital city of which country?":"Berlin is Germany's biggest city and its capital. Hook: bERlin and gERmany both hide 'er'.",
 "Lisbon is the capital city of which country?":"Lisbon is a port on the Atlantic coast of Portugal. Hook: PORTugal's capital is a port.",
 "Athens is the capital city of which country?":"Athens is named after Athena, a Greek goddess, so it is in Greece.",
 "Dublin is the capital city of which country?":"Dublin is on the east coast of the island of Ireland and is the capital of Ireland.",
 "Oslo is the capital city of which country?":"Oslo sits at the head of a fjord in Norway, the land of fjords.",
 "Stockholm is the capital city of which country?":"Stockholm is built on islands in Sweden. Hook: Stockholm and Sweden both start with S.",
 "Copenhagen is the capital city of which country?":"Copenhagen, home of the Little Mermaid statue, is in Denmark.",
 "Warsaw is the capital city of which country?":"Warsaw lies on the River Vistula in Poland, and is its capital.",
 "Vienna is the capital city of which country?":"Vienna is Austria's capital, the city where Mozart lived and worked.",
 "Brussels is the capital city of which country?":"Brussels is in Belgium. Hook: Brussels sprouts and Belgium both begin with B.",
 "Amsterdam is the capital city of which country?":"Amsterdam, the city of canals, is the capital of the Netherlands.",
 "Bern is the capital city of which country?":"Bern is the capital of Switzerland. A bear is the symbol of Bern, and it is on the city's flag.",
 "Helsinki is the capital city of which country?":"Helsinki is on the Baltic coast of Finland. Hook: fINland and helsINki both hide 'in'.",
 "Budapest is the capital city of which country?":"Budapest grew from Buda and Pest, two towns on the Danube in Hungary.",
 "Prague is the capital city of which country?":"Prague, with its castle and Charles Bridge, is in the Czech Republic."},T.mcs([
 ['Why is "Which country is Paris in?" the same fact as "What is the capital of France?"','It is the same pair, turned round',['They are different facts','Paris is in two countries'],'France and Paris are one pair: you can ask it either way.']]));
BANK('a-geo','g3euf',[
 b('Europe has great rivers. The Volga is the longest. The Seine flows through Paris, the Danube through Vienna and Budapest.',C(['Volga: longest','Seine: Paris','Danube: Vienna, Budapest'])),
 b('Mountains: the Alps, with Mont Blanc the highest peak. Mount Etna is a volcano on Sicily.',C(['Alps','Mont Blanc','Etna 🌋'])),
 b('Seas: the Atlantic Ocean lies west. The Mediterranean Sea lies south, between Europe and Africa. The Channel Tunnel joins England and France.',C(['Atlantic: west','Mediterranean: south'])),
 b('Country shapes: Italy is a boot. Norway has fjords. The Netherlands is flat, with windmills and canals.',C(['Italy 👢','Norway: fjords','Netherlands: flat']))
],{
 "Which is the longest river in Europe?":"The Volga, in Russia, is about 3,500 km long: far longer than the Thames, the Seine or the Shannon.",
 "Which mountains run between France and Italy and through Switzerland?":"The Alps are Europe's great mountain range, through France, Italy, Switzerland and Austria. The Andes and Rockies are in the Americas.",
 "Which sea lies between Europe and Africa?":"The Mediterranean Sea has Europe along its north side and Africa along its south side.",
 "Which is the biggest country that is completely in Europe?":"Ukraine is the biggest country lying wholly in Europe. Russia is bigger, but most of it is in Asia.",
 "Which tunnel joins England and France?":"The Channel Tunnel runs under the English Channel, from Folkestone in Kent to near Calais in France.",
 "Which country is shaped like a boot?":"On a map, Italy is long with a heel and a toe, like a boot about to kick Sicily.",
 "Which country is famous for fjords?":"Norway's coast is cut by fjords: long, deep sea inlets carved out by glaciers.",
 "Which river flows through Paris?":"The Seine flows through the middle of Paris. The Thames is London's river.",
 "Which river flows through Vienna and Budapest?":"The Danube flows east across Europe, through Vienna and Budapest, to the Black Sea.",
 "Which volcano is on the island of Sicily?":"Mount Etna on Sicily is one of Europe's most active volcanoes. Ben Nevis and Snowdon are in Britain, and Mont Blanc is in the Alps.",
 "What is the highest mountain in the Alps?":"Mont Blanc, the 'white mountain', is the highest peak in the Alps, on the border of France and Italy.",
 "Which country is very flat with many windmills and canals?":"Much of the Netherlands is flat and low, some of it below sea level, so windmills once pumped water into canals.",
 "Which ocean lies to the west of Europe?":"The Atlantic Ocean lies west of Europe. The Pacific is on the far side of the Americas."},T.mcs([
 ['Why does Norway have fjords?','Glaciers carved deep valleys that the sea filled',['People dug them for boats','Rivers in deserts made them'],'Fjords are deep valleys carved by glaciers, then flooded by the sea.']]));
BANK('a-geo','g3ukc',[
 b('The UK has four countries, each with a capital: London, Edinburgh, Cardiff and Belfast.',C(['England: London','Scotland: Edinburgh','Wales: Cardiff','N. Ireland: Belfast'])),
 b('A capital is not always the biggest city. Glasgow is bigger than Edinburgh, but Edinburgh is the capital.',C(['Glasgow: biggest','Edinburgh: capital'])),
 b('Rivers give clues: Liverpool is on the Mersey, Cambridge on the Cam, London on the Thames.',C(['Mersey: Liverpool','Cam: Cambridge','Thames: London'])),
 b('History gives clues too: Bath had Roman baths, and York was the Vikings\' Jorvik.',C(['Bath: Roman baths','York: Jorvik']))
],{
 "Which city is the capital of Scotland?":"Edinburgh, with its castle on a rock, is Scotland's capital, even though Glasgow is bigger.",
 "Which city is the capital of Wales?":"Cardiff, in south Wales, is the capital of Wales. Swansea is a Welsh city too, but not the capital.",
 "Which city is the capital of Northern Ireland?":"Belfast is the capital of Northern Ireland. Dublin is the capital of Ireland, a different country.",
 "Which is the biggest city in Scotland?":"Glasgow has more people than any other Scottish city, though Edinburgh is the capital.",
 "Which city in Norfolk has a famous cathedral and castle?":"Norwich is the city of Norfolk, with a Norman cathedral and castle. Hook: NORwich, NORfolk.",
 "Which city is famous for its university and punting on the River Cam?":"Cambridge is famous for its university, and students punt along the River Cam. Hook: CAMbridge is on the Cam.",
 "Which city is called the City of Dreaming Spires?":"Oxford's old college towers and spires gave it the name 'the city of dreaming spires'.",
 "Which city had a Roman and a Viking past and is called Jorvik?":"York was Eboracum to the Romans and Jorvik to the Vikings.",
 "Which city is named after its Roman baths?":"Bath is named after the baths the Romans built over its hot springs.",
 "Which city is the second biggest in England?":"After London, Birmingham has more people than any other city in England.",
 "Which city is on the River Mersey?":"Liverpool stands on the River Mersey, and ferries cross the Mersey there.",
 "Which city has the Clifton Suspension Bridge?":"The Clifton Suspension Bridge, designed by Brunel, crosses the Avon Gorge in Bristol.",
 "Which city is the capital of the whole United Kingdom?":"London is the capital of the whole UK: Parliament meets there and the King lives there."},T.mcs([
 ['Glasgow is the biggest city in Scotland. Why is it not the capital?','The capital is where the government is: Edinburgh',['The biggest city is always the capital','Glasgow is in England'],'A capital is where the government meets, not always the biggest city.']]));
BANK('a-geo','g3cou',[
 b('England is split into counties. Many are named after their main town: Lincoln, Lincolnshire.',C(['Lincoln → Lincolnshire','Cambridge → Cambridgeshire'])),
 b('East Anglia hook: Norfolk is the North folk, Suffolk the South folk. Essex is below Suffolk.',C(['Norfolk ⬆️','Suffolk','Essex ⬇️'])),
 b('Corners of England: Cornwall at the south-west tip, Kent the Garden of England in the south-east, Cumbria with the Lake District in the north-west.',C(['Cornwall: SW tip','Kent: garden','Cumbria: lakes'])),
 b('North Yorkshire is the biggest county in England. A county has its own local council.',C(['North Yorkshire: biggest']))
],{
 "Bury St Edmunds is in which county?":"Bury St Edmunds is a market town in west Suffolk.",
 "Norwich is in which county?":"Norwich is the county town of Norfolk. Both start with N-O-R.",
 "Ipswich is in which county?":"Ipswich is the county town of Suffolk, on the River Orwell.",
 "Which county is at the far south-west tip of England?":"Cornwall is the long point at the south-west end of England, ending at Land's End.",
 "Which county is called the Garden of England?":"Kent has so many orchards and hop fields that it is called the Garden of England.",
 "Which is the biggest county in England?":"North Yorkshire is the biggest county in England, far bigger than Kent or Norfolk. Tiny Rutland is one of the smallest.",
 "Which county is home to the city of Lincoln?":"Lincolnshire is named after its city: Lincoln plus 'shire'.",
 "The Lake District is in which county?":"The Lake District, with England's highest mountains, is in Cumbria in the north-west.",
 "Which county has the Norfolk Broads?":"The name gives it away: the Norfolk Broads are in Norfolk. They are lakes made from flooded old peat diggings.",
 "Which county lies just south of Suffolk?":"Essex lies just south of Suffolk, across the River Stour.",
 "Cambridge is in which county?":"Cambridge gives its name to its county: Cambridge plus 'shire'.",
 "Exeter is in which county?":"Exeter is the county town of Devon, in the south-west, next door to Cornwall.",
 "What is a county?":"A county is an area of a country with its own local council, like Suffolk or Kent."},T.mcs([
 ['Which hook helps you remember that Norfolk is north of Suffolk?','The names mean North folk and South folk',['Norfolk is in Scotland','They were named at random'],'The old names mean the north people and the south people of East Anglia.']]));
BANK('a-geo','g3cmp',[
 b('Clockwise round the compass: north, east, south, west. Hook: Never Eat Shredded Wheat.',C(['N','E','S','W'])),
 b('Between two main points, say north or south first: north-east, south-east, south-west, north-west.',C(['NE','SE','SW','NW'])),
 b('The opposite direction: swap both parts. North-east becomes south-west.',C(['NE ↔ SW','NW ↔ SE','E ↔ W'])),
 b('Turning: a quarter turn moves one main point. A half turn faces the opposite way. An eighth goes halfway.',C(['¼: N → E','½: E → W','⅛: N → NE']))
],{
 "What is halfway between north and east?":"North-east sits between north and east. We always say north or south first.",
 "What is halfway between south and west?":"South-west sits between south and west on the compass.",
 "What is halfway between north and west?":"North-west sits between north and west on the compass.",
 "What is halfway between south and east?":"South-east sits between south and east on the compass.",
 "What is the opposite of north-east?":"For the opposite, swap both parts: north becomes south and east becomes west. That gives south-west.",
 "What is the opposite of north-west?":"Swap both parts: north becomes south and west becomes east. That gives south-east.",
 "What is the opposite of west?":"West and east face each other across the middle of the compass.",
 "Facing north, you turn a quarter turn clockwise. Which way do you face?":"Clockwise goes north, east, south, west. A quarter turn is one step on: north to east.",
 "Facing east, you turn a half turn. Which way do you face?":"A half turn means facing the opposite way, and the opposite of east is west.",
 "Facing south, you turn a quarter turn clockwise. Which way do you face?":"Clockwise goes north, east, south, west. One step on from south is west.",
 "Facing north, you turn an eighth of a turn clockwise. Which way do you face?":"An eighth of a turn is half of a quarter turn: halfway from north to east is north-east.",
 "Scotland is in which direction from England?":"Scotland is at the top of Great Britain, so it is north of England.",
 "France is in which direction from England?":"France is across the English Channel, below England on a map, so it is south.",
 "Wales is in which direction from England?":"Wales is on the left of England on a map, so it is to the west."},T.mcs([
 ['How do you find the opposite of north-west?','Swap both parts: south-east',['Swap only the first part: south-west','Turn a quarter turn'],'Opposite means swapping north for south and west for east.'],
 ['Which way is clockwise from north?','East',['West','South'],'Clockwise goes north, east, south, west.']]));
BANK('a-geo','g3glb',[
 b('The equator is a line round the Earth\'s middle. The UK is in the Northern Hemisphere; Australia is in the Southern Hemisphere.',C(['Northern Hemisphere','— equator —','Southern Hemisphere'])),
 b('Lines across are latitude: "lat is flat". Lines from pole to pole are longitude: they are long.',C(['latitude: across','longitude: pole to pole'])),
 b('The Prime Meridian, 0 degrees longitude, runs through Greenwich in London.',C(['Greenwich: 0°'])),
 b('Tropic of Cancer to the north, Tropic of Capricorn to the south. Near the equator it is hot all year.',C(['Cancer: north','Capricorn: south'])),
 b('The seasons are opposite in the two halves. UK summer is Australian winter.',C(['UK ☀️ summer','Australia ❄️ winter']))
],{
 "What is the imaginary line around the middle of the Earth?":"The equator is an imaginary line round the Earth's middle, halfway between the North and South Poles.",
 "The half of the Earth north of the equator is called...":"'Hemi' means half: the northern half of the Earth, above the equator, is the Northern Hemisphere.",
 "Is the UK in the Northern or Southern Hemisphere?":"The UK is far north of the equator, so it is in the Northern Hemisphere.",
 "Is Australia in the Northern or Southern Hemisphere?":"Australia lies south of the equator, so it is in the Southern Hemisphere.",
 "Which line passes through Greenwich in London?":"The Prime Meridian, 0 degrees longitude, runs through the Royal Observatory at Greenwich.",
 "Lines that go across a globe, east to west, are lines of...":"Lines of latitude go across, like rungs of a ladder. Hook: 'lat' is flat.",
 "Lines that run from pole to pole are lines of...":"Lines of longitude are long: they run all the way from the North Pole to the South Pole.",
 "Which tropic is north of the equator?":"The Tropic of Cancer runs about 23 degrees north of the equator, through the Sahara and India.",
 "Which tropic is south of the equator?":"The Tropic of Capricorn runs about 23 degrees south of the equator, through Australia, southern Africa and South America.",
 "What is the weather usually like near the equator?":"Near the equator the Sun is high in the sky all year round, so it stays hot.",
 "When it is summer in the UK, what season is it in Australia?":"When the north half of the Earth tilts towards the Sun, the south half tilts away, so the seasons are opposite.",
 "Which circle surrounds the North Pole region?":"The Arctic Circle surrounds the North Pole region. The Antarctic Circle is round the South Pole.",
 "How many hemispheres does the equator split the Earth into?":"The equator cuts the Earth into two halves: the Northern and the Southern Hemisphere."},T.mcs([
 ['Why are the seasons opposite in the UK and Australia?','The Earth is tilted, so one half leans towards the Sun while the other leans away',['Australia is closer to the Moon','The UK has more rain'],'The tilt means the two hemispheres take turns leaning towards the Sun.']]));
BANK('a-geo','g4riv',[
 b('Follow a river: it begins at its source and ends at its mouth, at the sea.',C(['source ⛰️','→','mouth 🌊'])),
 b('On the way, tributaries join it. It loops in meanders across its floodplain.',C(['tributary','meander','floodplain'])),
 b('Near the sea, the river widens into an estuary, where it meets the tide.',C(['estuary'])),
 b('Water flows downhill. It wears away banks (erosion) and carries mud, sand and pebbles.',C(['downhill','erosion'])),
 b('Big rivers: the Severn is the UK\'s longest. The Thames flows through London. The Nile and the Amazon are the world\'s longest.',C(['Severn','Thames','Nile','Amazon']))
],{
 "Where does a river begin?":"A river begins at its source, often a spring or a boggy patch high in the hills.",
 "Where does a river meet the sea?":"A river ends at its mouth, where it flows out into the sea.",
 "What is a smaller river that joins a bigger one called?":"A tributary is a smaller river or stream that flows into a bigger one.",
 "What is a big bend in a river called?":"A meander is a big loop in a river, made as the water wears away the outside of each bend.",
 "What is the wide part where a river meets the tide?":"An estuary is the wide mouth of a river, where fresh river water mixes with the salty tide.",
 "Which is the longest river in the UK?":"The River Severn is about 354 km long, a little longer than the Thames.",
 "Which river flows through London?":"The Thames flows through the middle of London, past the Houses of Parliament.",
 "Which is one of the two longest rivers in the world?":"The Nile in Africa and the Amazon in South America are the two longest rivers in the world.",
 "Which great river flows through the South American rainforest?":"The Amazon flows across South America through the biggest rainforest on Earth.",
 "What is the land a river flows across and floods called?":"A floodplain is the flat land beside a river that gets covered with water when the river floods.",
 "What do rivers carry down to the sea?":"Flowing water picks up mud, sand and pebbles and carries them downstream to the sea.",
 "What wears away a river's banks?":"Erosion means wearing away: fast water, and the stones it carries, wear away a river's banks.",
 "Which way does a river always flow?":"Gravity pulls water downhill, so a river always flows from high ground to lower ground."},T.mcs([
 ['Why does a river flow towards the sea?','Water flows downhill, and the sea is the lowest place',['The sea pulls rivers in','Fish swim it there'],'Gravity pulls water downhill, all the way to the sea.']]));
BANK('a-geo','g4mtn',[
 b('Highest mountains: Everest in the world, Ben Nevis in the UK, Scafell Pike in England, Snowdon in Wales.',C(['Everest 8,849 m','Ben Nevis 1,345 m','Snowdon 1,085 m','Scafell Pike 978 m'])),
 b('Hook: Ben is the big boss of Britain. Snowdon is in Wales; Scafell Pike is in England\'s Lake District.',C(['Ben Nevis: UK top'])),
 b('A volcano: magma rises and pours out of the crater as lava. Vesuvius buried the Roman town of Pompeii.',C(['magma ⬆️','crater','lava'])),
 b('The crust is made of tectonic plates. When they move, we get earthquakes and sometimes tsunamis.',C(['plates move','earthquake','tsunami']))
],{
 "What is the highest mountain in the world?":"Mount Everest, in the Himalayas, is about 8,849 m high: the highest mountain on Earth.",
 "What is the highest mountain in the UK?":"Ben Nevis in Scotland is 1,345 m high, the highest mountain in the whole UK.",
 "What is the highest mountain in Wales?":"Snowdon, or Yr Wyddfa, is 1,085 m high: the highest mountain in Wales.",
 "What is the highest mountain in England?":"Scafell Pike in the Lake District is 978 m high: the highest mountain in England.",
 "In which mountain range is Everest?":"Everest is in the Himalayas, on the border of Nepal and China.",
 "What is the opening at the top of a volcano called?":"The crater is the bowl-shaped opening at the top of a volcano.",
 "What is magma called once it pours out of a volcano?":"Melted rock is called magma while it is underground and lava once it comes out.",
 "A volcano that has erupted recently and could erupt again soon is called...":"Active means it has erupted recently and could erupt again. Dormant means sleeping; extinct means finished.",
 "Which Roman town was buried by Mount Vesuvius?":"In AD 79, Mount Vesuvius erupted and buried the Roman town of Pompeii in ash.",
 "What are the giant moving pieces of the Earth's crust called?":"The Earth's crust is broken into huge pieces called tectonic plates, which move very slowly.",
 "What causes most earthquakes?":"When tectonic plates push, pull or slide past each other, they jolt and the ground shakes.",
 "What scale measures earthquakes?":"The Richter scale measures how strong an earthquake is. The Beaufort scale is for wind.",
 "What is a giant sea wave caused by an earthquake?":"An earthquake under the sea can shove the water up into a giant wave called a tsunami."},T.mcs([
 ['What is the difference between magma and lava?','Magma is underground; lava has come out',['Lava is cold','They are different rocks'],'It is the same melted rock: magma underground, lava once it erupts.']]));
BANK('a-geo','g4bio',[
 b('Climate zones go in bands: tropical near the equator, temperate in the middle, polar at the poles.',C(['polar','temperate','tropical','temperate','polar'])),
 b('Biomes depend on heat and rain. Hot and wet: rainforest. Hot and dry: desert. Frozen ground: tundra. Grasses and zebras: savanna.',C(['rainforest','desert','tundra','savanna'])),
 b('Largest: the Sahara is the biggest hot desert. The Amazon is the biggest rainforest.',C(['Sahara','Amazon'])),
 b('Polar bears live in the Arctic, in the north. Penguins live in the south. They never meet!',C(['🐻‍❄️ Arctic','🐧 Antarctica'])),
 b('In winter, deciduous trees lose their leaves. Evergreen trees stay green.',C(['🍂 deciduous','🌲 evergreen']))
],{
 "Which biome is hot and very dry?":"Deserts get very little rain, so they are dry, and hot deserts bake in the sun.",
 "Which biome is hot and very wet with tall trees?":"Tropical rainforests lie near the equator: hot and rainy all year, with very tall trees.",
 "Which biome is cold with frozen ground and no tall trees?":"Tundra is cold, with frozen ground called permafrost, so tall trees cannot grow deep roots.",
 "Which biome has grasses, few trees, and animals like zebras?":"Savanna is tropical grassland with a few scattered trees, home to zebras, giraffes and lions.",
 "Which biome covers most of the UK naturally?":"Before people cleared it, most of the UK was covered in oak and ash woods that drop their leaves: temperate deciduous forest.",
 "Which is the largest hot desert in the world?":"The Sahara, in North Africa, is the largest hot desert. Antarctica is the largest cold one.",
 "Which is the largest rainforest in the world?":"The Amazon rainforest in South America is the largest rainforest on Earth.",
 "Where do polar bears live?":"Polar bears live in the Arctic, around the North Pole. They never meet penguins.",
 "Where do most penguins live?":"Most penguins live in the Southern Hemisphere, many around Antarctica. None live in the Arctic.",
 "What are the trees in a deciduous forest like in winter?":"Deciduous trees drop their leaves in autumn and stand bare all winter.",
 "Which climate zone is near the equator?":"The tropical zone lies around the equator, between the Tropic of Cancer and the Tropic of Capricorn.",
 "Which climate zone is the UK in?":"The UK has a temperate climate: not too hot, not too cold, with rain at any time of year.",
 "Which climate zone is around the poles?":"The polar zones are around the North and South Poles, where it is cold all year."},T.mcs([
 ['Why do tall trees not grow on the tundra?','The ground is frozen, so roots cannot grow deep',['It is too hot','Animals eat them all'],'Tundra has permafrost: frozen ground that roots cannot get into.']]));
BANK('a-geo','g5am',[
 b('In the Americas, the capital is often not the biggest city: Washington, D.C., Ottawa and Brasília.',C(['USA: Washington, D.C.','Canada: Ottawa','Brazil: Brasília'])),
 b('More capitals: Mexico City, Buenos Aires in Argentina, Lima in Peru.',C(['Mexico City','Buenos Aires','Lima'])),
 b('Mountains run down the west side: the Rockies in North America, the Andes in South America.',C(['Rockies: north','Andes: south'])),
 b('Landmarks: the Panama Canal joins the Atlantic and Pacific Oceans. Niagara Falls is a huge waterfall on the USA and Canada border.',C(['Panama Canal','Niagara Falls'])),
 b('Brazil is the biggest South American country, and speaks Portuguese. Chile is long and thin.',C(['Brazil: Portuguese','Chile: long, thin']))
],{
 "What is the capital of the USA?":"Washington, D.C. is the US capital, where the White House is. New York is bigger, but it is not the capital.",
 "What is the capital of Canada?":"Ottawa is Canada's capital, even though Toronto is the biggest city.",
 "What is the capital of Brazil?":"Brasília was built in the middle of Brazil and became its capital in 1960. Rio and São Paulo are bigger.",
 "What is the capital of Argentina?":"Buenos Aires, on the River Plate, is Argentina's capital. Santiago is the capital of Chile.",
 "What is the capital of Mexico?":"Mexico City is the capital of Mexico. Hook: the country's name is in the city's name.",
 "What is the capital of Peru?":"Lima, on the Pacific coast, is Peru's capital. Quito is the capital of Ecuador.",
 "Which mountain range runs down the west of South America?":"The Andes run down the whole west side of South America: the longest mountain range on land.",
 "Which mountain range runs down the west of North America?":"The Rocky Mountains run down the west of North America, through Canada and the USA.",
 "Which is the biggest country in South America?":"Brazil covers almost half of South America, so it is the biggest country there.",
 "Which long thin country runs down the Pacific coast of South America?":"Chile is long and thin, squeezed between the Andes and the Pacific Ocean.",
 "Which language is spoken in Brazil?":"Brazil was ruled by Portugal for 300 years, so Brazilians speak Portuguese.",
 "Which canal joins the Atlantic and Pacific Oceans?":"The Panama Canal cuts across Panama in Central America, linking the Atlantic and the Pacific.",
 "Which huge waterfall is on the border of the USA and Canada?":"Niagara Falls lies on the border of the USA and Canada. Victoria Falls is in Africa."},T.mcs([
 ['Why do people in Brazil speak Portuguese?','Brazil was ruled by Portugal for a long time',['Brazil is next to Portugal','Portuguese is spoken in all of South America'],'Portugal colonised Brazil, so its language stayed. Most other South American countries speak Spanish.']]));
BANK('a-geo','g5tz',[
 b('The Earth spins from west to east, so places further east see the Sun rise first.',C(['🌍 spins → east'])),
 b('Places to the east are ahead, so their clocks are later. Places to the west are behind: earlier.',C(['New York: earlier','London: noon','Tokyo: later'])),
 b('Time zones are counted from Greenwich Mean Time, at Greenwich in London.',C(['GMT'])),
 b('Trade: imports come in (like the bananas eaten in the UK), exports go out, like an exit. Land can be urban, rural or arable.',C(['imports ⬅️','exports ➡️','urban','rural','arable']))
],{
 "Why do different countries have different times?":"The Earth spins, so the Sun rises over different places at different times, and each place sets its clocks to match.",
 "When it is noon in London, is it earlier or later in New York?":"The Sun reaches places in the east first. New York is west of London, so its clocks are behind: earlier.",
 "When it is noon in London, is it earlier or later in Tokyo?":"Tokyo is far to the east, so the Sun reaches it first and its clocks are ahead: later.",
 "The clock time at Greenwich, used in the UK in winter, is called...":"Greenwich Mean Time is the time at Greenwich, on the 0 degree line. Other time zones are counted from it.",
 "How many time zones does Russia have?":"Russia is so wide, stretching from Europe to the Pacific, that it has eleven time zones.",
 "What do we call buying and selling goods between countries?":"Trade means buying and selling goods, between people or between countries.",
 "What are goods sold to other countries called?":"Exports go out of a country. Hook: 'ex' means out, like an exit.",
 "What are goods bought from other countries called?":"Imports come into a country. Hook: 'im' sounds like 'in'.",
 "Bananas eaten in the UK are mostly...":"Bananas need a hot, tropical climate, so the UK imports them from countries like Colombia and Costa Rica.",
 "What is fair trade?":"Fair trade means farmers get a fair price for crops like cocoa, coffee and bananas.",
 "What is land used for growing crops called?":"Arable land is ploughed for crops like wheat and barley. Pasture is grass for animals.",
 "What do we call land covered with towns and cities?":"Urban means towns and cities. It comes from the Latin word for a city.",
 "What do we call countryside land?":"Rural means the countryside, with farms, fields and villages."},T.mcs([
 ['Why is it later in Tokyo than in London?','Tokyo is further east, so the Sun reaches it first',['Tokyo has faster clocks','Japan chose a different calendar'],'Places to the east see the Sun first, so their clocks are ahead.']]));
BANK('a-geo','g6os',[
 b('An OS map uses colours: blue for water, brown contour lines for height, green dashed lines for footpaths.',C(['blue: water','brown: height','green dashes: paths'])),
 b('Contour lines close together mean steep land. Far apart means gentle or flat.',C(['close: steep','far apart: flat'])),
 b('The key (legend) explains each symbol. The north arrow shows north.',C(['⛪ church','P parking','▲ trig pillar'])),
 b('Scale 1:25,000 means 1 cm on the map is 25,000 cm, or 250 m, in real life.',C(['1 cm = 250 m']))
],{
 "On an OS map, what does a blue line usually show?":"OS maps use blue for water, so a thin blue line is a stream or river.",
 "What do the brown wiggly lines on an OS map show?":"Brown contour lines join places that are the same height above sea level.",
 "If contour lines are very close together, the land is...":"Close contour lines mean the height changes a lot in a short distance, so the slope is steep.",
 "What is a church with a tower shown as on an OS map?":"A church with a tower is a black square with a cross. A church with a spire is a black circle with a cross.",
 "What does a blue \"P\" show on an OS map?":"A blue P is the symbol for parking, just like on road signs.",
 "What do green dashed lines show on OS Explorer maps?":"On OS Explorer maps, public footpaths are shown as green dashed lines.",
 "Eastings on a map go...":"Eastings are numbered across the map, getting bigger as you go east: left to right.",
 "Northings on a map go...":"Northings are numbered up the map, getting bigger as you go north: bottom to top.",
 "What does a scale of 1:25,000 mean?":"1:25,000 means each 1 cm on the map stands for 25,000 cm in real life. That is 250 metres.",
 "What does the north arrow on a map show?":"The north arrow shows which way is north, so you can turn the map to match the land.",
 "What do we call the key that explains a map's symbols?":"The key, also called the legend, lists every symbol and says what it means.",
 "Which is more detailed: a 1:25,000 map or a 1:250,000 map?":"On a 1:25,000 map, each centimetre covers less land than on a 1:250,000 map, so there is room for more detail.",
 "What does a triangle with a dot show on an OS map?":"A blue triangle with a dot marks a triangulation pillar, a concrete post surveyors used, usually on a high point."},T.mcs([
 ['Why are contour lines close together on a steep hill?','The height changes a lot in a short distance',['The hill has more paths','The map is zoomed out'],'Each line is a step in height, so many lines close together means a steep climb.']]));
GEN('a-geo','g6grid',[
 b('A grid reference finds a place on a map. Along the corridor, then up the stairs.',C(['➡️ eastings first','⬆️ northings second'])),
 b('Eastings are the numbers across the bottom. Northings are the numbers up the side.',C(['easting 45','northing 67','→ 4567']))
],it=>{const m=strip(it.say).match(/easting (\d+) and northing (\d+)\. Which is its (\w+)-figure/)||[];let E=m[1],N=m[2];
 if(!E){const g=String(A(it)).replace(/\D/g,'');if(g.length>=4&&g.length%2===0){E=g.slice(0,g.length/2);N=g.slice(g.length/2)}}
 if(E&&E.length===3){const e2=E.slice(0,2),n2=N.slice(0,2);
  return[b('Along the corridor, then up the stairs: the easting always comes first. Six figures means tenths of a square.',it.html),
   b(`Find the square: the line on its left is ${e2}. Then count tenths across to the place: ${e2} and ${E[2]} tenths, so the easting is ${E}. Now do the same going up.`,C(['➡️ '+E,'⬆️ ?'])),
   rv(`Up the side: the line below it is ${n2}, then ${N[2]} tenths up, so the northing is ${N}. The grid reference is ${E}${N}.`,C([E,N]))]}
 return[b(`Along the corridor, then up the stairs: the easting always comes first.`,C(['➡️ easting','⬆️ northing'])),
  b(`The easting is ${E}. Write it down first.`,C([E,'?'])),
  rv(`Then the northing, ${N}: ${E}${N}. The grid reference is ${E}${N}.`,C([E,N]))]},
 T.mcs([['Which number comes first in a grid reference?','The easting (along the corridor)',['The northing (up the stairs)','The bigger number'],'Along the corridor, then up the stairs: eastings first.'],
  ['Why does a six-figure grid reference have more digits than a four-figure one?','It points to a smaller spot inside the square',['It is for bigger maps','It shows the height'],'The extra digits split the square into tenths, so the place is found more exactly.']]));

/* ======================= TIME GALLERY (a-his) ======================= */
BANK('a-his','h3ord',[
 b('Put the ages in order on a timeline: Stone Age, Bronze Age, Iron Age, then the Romans invade Britain.',tl([['Stone Age','tools of stone'],['Bronze Age','copper + tin'],['Iron Age','harder iron'],['AD 43','Romans invade']])),
 b('Hook: Stone, Bronze, Iron: "Some Bears Itch".',C(['Stone','Bronze','Iron'])),
 b('The Stone Age had three parts. Palaeo means old, meso means middle, neo means new.',C(['Palaeolithic: old','Mesolithic: middle','Neolithic: new'])),
 b('BC years count down towards the year 1. So 3000 BC is longer ago than 500 BC.',C(['3000 BC','→','500 BC','→','AD 1']))
],{
 "Which came first?":"The Stone Age came first, then the Bronze Age, then the Iron Age. Hook: Stone, Bronze, Iron, 'Some Bears Itch'.",
 "Which came after the Stone Age?":"After the Stone Age, people learned to make bronze, so the Bronze Age came next.",
 "Which came after the Bronze Age?":"Getting iron out of rock needs a much hotter fire than copper, so the Iron Age came after the Bronze Age.",
 "Who invaded Britain at the end of the Iron Age?":"The Romans invaded in AD 43, which ended the Iron Age in much of Britain.",
 "What are the three parts of the Stone Age?":"The Stone Age had three parts: Old (Palaeolithic), Middle (Mesolithic) and New (Neolithic).",
 "What is the Old Stone Age also called?":"'Palaeo' means old and 'lithic' means stone: the Palaeolithic is the Old Stone Age.",
 "What is the New Stone Age also called?":"'Neo' means new: the Neolithic is the New Stone Age.",
 "What is the Middle Stone Age also called?":"'Meso' means middle: the Mesolithic is the Middle Stone Age.",
 "When did farming begin in Britain?":"Farming reached Britain about 6,000 years ago, in the New Stone Age.",
 "What does BC mean?":"BC means 'before Christ': years counted back from the birth of Jesus.",
 "Which is longer ago: 3000 BC or 500 BC?":"BC years count backwards, so the bigger BC number is longer ago: 3000 BC came before 500 BC.",
 "Bronze is made by mixing copper with...":"Bronze is copper mixed with a little tin. Cornwall had lots of tin.",
 "Why were iron tools better than bronze tools?":"Iron is harder than bronze, and iron ore is found in many places, so iron tools were stronger and easier to come by."},T.mcs([
 ['Why is 3000 BC longer ago than 500 BC?','BC years count backwards, so bigger means earlier',['Bigger numbers are always later','They are the same'],'BC years count down towards the year 1, so the bigger BC number is further back.']]));
BANK('a-his','h3life',[
 b('Old Stone Age people hunted and gathered. In the New Stone Age, farming began.',C(['🏹 hunting','🫐 gathering','🌾 farming'])),
 b('Tools were made of flint, dug from mines like Grimes Graves in Norfolk.',C(['flint','Grimes Graves'])),
 b('Stone Age places: Skara Brae village in Orkney, and Stonehenge in Wiltshire.',C(['Skara Brae','Stonehenge'])),
 b('Iron Age people lived in thatched roundhouses, built hill forts and made coins. Boudica was queen of the Iceni.',C(['roundhouse','hill fort','coins','Boudica']))
],{
 "What did Old Stone Age people do for food?":"Old Stone Age people had no farms: they hunted animals and gathered berries, nuts and roots.",
 "What were early Stone Age tools made from?":"Flint is a hard stone that breaks into sharp edges: perfect for axes, knives and arrowheads.",
 "What is Skara Brae?":"Skara Brae is a New Stone Age village in Orkney, with stone beds and dressers still standing.",
 "What is Stonehenge?":"Stonehenge is a great circle of huge standing stones, begun in the Stone Age about 5,000 years ago.",
 "In which county is Stonehenge?":"Stonehenge stands on Salisbury Plain, in Wiltshire.",
 "What were Iron Age hilltop forts called?":"Iron Age people built hill forts: hilltops ringed with banks and ditches, easy to defend.",
 "What did Iron Age people live in?":"Iron Age families lived in roundhouses with walls of wattle and daub.",
 "What were roundhouse roofs made of?":"Roundhouse roofs were thatched with straw or reeds, which kept the rain out.",
 "Which Iron Age queen of the Iceni fought the Romans?":"Boudica was queen of the Iceni, who rose up against the Romans in AD 60 or 61.",
 "The Iceni tribe lived in which part of Britain?":"The Iceni lived in the land that is now Norfolk and north Suffolk.",
 "What are flint mines near Thetford called?":"Grimes Graves, near Thetford in Norfolk, is a field of Stone Age flint mines.",
 "Why did people build monuments like Stonehenge?":"Stonehenge lines up with the midsummer sunrise and midwinter sunset, so we think it was for ceremonies and marking the seasons.",
 "What did Iron Age people start to use for buying things?":"Late in the Iron Age, tribes such as the Iceni made their own coins."},T.mcs([
 ['How do we know about Stone Age life when nobody wrote it down?','From things people left behind, like tools and houses',['From their diaries','From photographs'],'Archaeologists study objects and buildings, like the houses at Skara Brae.']]));
BANK('a-his','h4rom',[
 b('Roman Britain in order: Caesar visited, Claudius conquered in AD 43, Boudica rebelled, Hadrian built his wall, and the Romans left.',tl([['55 BC','Julius Caesar visits'],['AD 43','Claudius conquers'],['AD 60/61','Boudica\'s revolt'],['AD 122','Hadrian\'s Wall begun'],['AD 410','Romans leave']])),
 b('Roman names for towns: Londinium is London, Camulodunum is Colchester, Eboracum is York, Aquae Sulis is Bath.',C(['Londinium','Camulodunum','Eboracum','Aquae Sulis'])),
 b('Soldiers: a legionary served in a legion of about 5,000 men. They all spoke Latin.',C(['legionary','legion','Latin'])),
 b('Boudica burnt Colchester, London and St Albans, but the governor Suetonius Paulinus defeated her.',C(['Boudica','Suetonius Paulinus']))
],{
 "Which Roman leader first came to Britain in 55 BC?":"Julius Caesar came to Britain in 55 and 54 BC, but he went home without conquering it.",
 "Which emperor conquered Britain in AD 43?":"Emperor Claudius sent the army that conquered Britain in AD 43.",
 "Which queen led a revolt against the Romans?":"Boudica, queen of the Iceni, led a great revolt against the Romans in AD 60 or 61.",
 "Which Roman town did Boudica burn first?":"Boudica's army burnt Colchester first, then London and St Albans.",
 "What did the Romans call London?":"The Romans founded Londinium by the Thames, and our name London comes from it.",
 "What did the Romans call Colchester?":"Camulodunum, now Colchester, was the first Roman capital of Britain.",
 "Which wall did the Romans build across northern England?":"Emperor Hadrian had a wall built right across northern England, from coast to coast.",
 "Why was Hadrian's Wall built?":"Hadrian's Wall marked the edge of Roman Britain and let soldiers watch over the tribes to the north.",
 "When did the Romans leave Britain?":"Roman rule in Britain ended around AD 410, when the army was needed to defend Rome.",
 "What was a Roman soldier called?":"A legionary was a trained Roman foot soldier who served in a legion.",
 "What was a group of about 5,000 Roman soldiers called?":"A legion had about 5,000 soldiers, split into groups of 80 called centuries.",
 "Which language did the Romans speak?":"The Romans spoke Latin, and lots of English words come from it.",
 "Which Roman leader was in charge of Britain when Boudica rebelled?":"Suetonius Paulinus was the Roman governor of Britain, and his army defeated Boudica."},T.mcs([
 ['Why did Boudica\'s army attack Colchester first?','It was the Roman capital, close to Iceni land',['It was the biggest city in Scotland','It had no walls because it was Viking'],'Camulodunum (Colchester) was the Roman capital, near the Iceni in East Anglia.']]));
BANK('a-his','h4leg',[
 b('The Romans left us roads, baths and aqueducts.',C(['straight roads','baths','aqueducts'])),
 b('Their buildings: villas in the country, a forum in town, and amphitheatres for gladiators. Floors had mosaics.',C(['villa','forum','amphitheatre','mosaic'])),
 b('Their words and numbers: Latin, Roman numerals, and months named after July\'s Julius and August\'s Augustus.',C(['I V X L C D M','July: Julius','August: Augustus'])),
 b('Their gods: Jupiter was king, and Mars was god of war.',C(['Jupiter','Mars']))
],{
 "Why were Roman roads so useful?":"Roman roads ran as straight as possible, so soldiers and carts could travel quickly.",
 "Which Roman city is famous for its hot baths?":"Bath has natural hot springs, and the Romans built baths around them.",
 "What did the Romans call Bath?":"Aquae Sulis means 'the waters of Sulis', the goddess of the hot spring at Bath.",
 "What were Roman floor pictures made of tiny tiles called?":"Mosaics are pictures made from thousands of tiny tiles called tesserae.",
 "How did the Romans count?":"Romans wrote numbers with letters: I, V, X, L, C, D and M.",
 "Which Roman invention carried water to towns?":"Aqueducts were channels and bridges that carried fresh water downhill into towns.",
 "Which month is named after Julius Caesar?":"July is named after Julius Caesar: Julius, July.",
 "Which month is named after the emperor Augustus?":"August is named after Augustus, the first Roman emperor.",
 "What was a Roman house with a courtyard in the countryside called?":"A villa was a big Roman country house, often with a courtyard, mosaics and its own baths.",
 "Where did Romans watch gladiators fight?":"Gladiators fought in an amphitheatre: an oval arena with rows of seats all round.",
 "What was the town square and market in a Roman town called?":"The forum was the open square at the heart of a Roman town, for markets and meetings.",
 "Which Roman god was king of the gods?":"Jupiter was king of the Roman gods, like Zeus for the Greeks.",
 "Which Roman god was the god of war?":"Mars was the Roman god of war; the red planet is named after him."},T.mcs([
 ['Why did the Romans build straight roads?','So soldiers could move quickly',['To look pretty','Because they had no maps'],'Straight roads are the shortest way, so armies and traders moved fast.']]));
BANK('a-his','h5sax',[
 b('The Anglo-Saxons came from northern Germany and Denmark after the Romans left. The Scots tribe came from Ireland and settled in Scotland.',C(['Angles','Saxons','Jutes'])),
 b('They made kingdoms: Wessex, Mercia, Northumbria and East Anglia.',C(['Wessex','Mercia','Northumbria','East Anglia'])),
 b('Famous names: King Offa built a dyke. Alfred the Great fought the Vikings. Bede wrote a history.',C(['Offa','Alfred','Bede'])),
 b('Treasures and tales: the Sutton Hoo ship burial in Suffolk, and the poem Beowulf.',C(['Sutton Hoo','Beowulf'])),
 b('Christianity spread from AD 597. Crimes were punished with a fine called wergild.',C(['AD 597','wergild']))
],{
 "Where did the Anglo-Saxons come from?":"The Anglo-Saxons were Angles, Saxons and Jutes who sailed from northern Germany and Denmark.",
 "Which tribe from Ireland settled in Scotland and gave it its name?":"The Scots came over from Ireland and settled in the west of Scotland, which was named after them.",
 "What is the famous Anglo-Saxon ship burial in Suffolk called?":"Sutton Hoo, near Woodbridge in Suffolk, is where an Anglo-Saxon king was buried in a ship.",
 "What was found at Sutton Hoo?":"In 1939, diggers at Sutton Hoo found a ship burial with a king's helmet, sword and gold treasure.",
 "Which Anglo-Saxon kingdom was in the East of England?":"East Anglia was the kingdom of the East Angles, covering Norfolk and Suffolk.",
 "Which king of Wessex fought the Vikings and is called \"the Great\"?":"Alfred, king of Wessex, beat the Vikings at Edington in 878 and built fortified towns called burhs.",
 "Which monk wrote the first history of the English people?":"Bede, a monk at Jarrow, wrote a history of the English people in about AD 731.",
 "What did Anglo-Saxons call their village leaders' great halls?":"A lord's great hall was called a mead hall, after the honey drink served at feasts.",
 "What were Anglo-Saxon warriors' loyal followers called?":"A thane was a warrior who served a lord or king, and was given land in return.",
 "What is the Anglo-Saxon poem about the hero who fights Grendel?":"Beowulf is an Old English poem in which the hero Beowulf fights the monster Grendel.",
 "Which Anglo-Saxon king built a giant ditch on the Welsh border?":"King Offa of Mercia built Offa's Dyke, a long bank and ditch along the border with Wales.",
 "Which religion spread through Anglo-Saxon England after AD 597?":"In AD 597, St Augustine came from Rome to Kent, and Christianity spread from there.",
 "What were Anglo-Saxon fines for crimes called?":"Wergild means 'man price': a fine paid to a victim's family instead of revenge."},T.mcs([
 ['Why was a king buried in a ship at Sutton Hoo?','To show he was important and help him on his journey after death',['Because ships were cheaper than graves','To hide him from the Romans'],'A ship burial with treasure showed great power, and belief in a journey after death.']]));
BANK('a-his','h5vik',[
 b('The Vikings came from Scandinavia in longships. They raided Lindisfarne in AD 793.',C(['Scandinavia','longships','793 Lindisfarne'])),
 b('They settled in the Danelaw and called York Jorvik. Danegeld was paid to make them go.',C(['Danelaw','Jorvik','Danegeld'])),
 b('1066 timeline: Harold wins at Stamford Bridge, then William wins at Hastings. The Bayeux Tapestry tells the story.',tl([['Sept 1066','Stamford Bridge: Harold wins'],['Oct 1066','Hastings: William wins'],['','Bayeux Tapestry']])),
 b('Cnut, a Viking king, ruled England, Denmark and Norway. Norse gods: Odin was chief and Thor had a hammer. Thursday is Thor\'s day.',C(['Odin','Thor 🔨','Thursday']))
],{
 "Where did the Vikings come from?":"The Vikings came from Scandinavia: Norway, Sweden and Denmark.",
 "Which monastery did Vikings raid in AD 793?":"In AD 793, Vikings raided the monastery on Lindisfarne, Holy Island, off Northumberland.",
 "What did the Vikings call York?":"The Vikings captured York in 866 and called it Jorvik.",
 "What was the area of England ruled by the Vikings called?":"After Alfred made peace with the Viking leader Guthrum, the Vikings ruled the north and east: the Danelaw.",
 "What were Viking ships called?":"Viking longships were long and narrow, with oars and a sail, so they could cross seas and row up rivers.",
 "What was money paid to Vikings to stop raids called?":"Danegeld means 'Danes' money': silver paid to Viking raiders to make them go away.",
 "Which Viking king ruled England, Denmark and Norway?":"Cnut became king of England in 1016, and later king of Denmark and Norway too.",
 "Which battle in 1066 did William of Normandy win?":"William of Normandy won the Battle of Hastings in October 1066. Stamford Bridge was Harold's win, weeks earlier.",
 "Which English king died at the Battle of Hastings?":"King Harold Godwinson was killed at Hastings, so William became king.",
 "Which famous embroidery tells the story of 1066?":"The Bayeux Tapestry is a 70-metre embroidery that tells the story of the Norman Conquest.",
 "Which Norse god carried a hammer?":"Thor, the god of thunder, carried a hammer called Mjolnir.",
 "Which Norse god was chief of the gods?":"Odin, the one-eyed All-father, was chief of the Norse gods.",
 "Which day of the week is named after Thor?":"Thursday is Thor's day. Wednesday is Woden's day, another name for Odin."},T.mcs([
 ['Why could Viking longships raid places far inland?','They were light and shallow, so they could sail up rivers',['They could fly','They had engines'],'Longships sat low and shallow in the water, so they could go up rivers.']]));
BANK('a-his','h6grk',[
 b('Ancient Greece was made of city-states. Athens began democracy. Sparta trained soldiers.',C(['Athens: democracy','Sparta: soldiers'])),
 b('Word clues: demos means people, kratos means rule. Geo means earth, graphy means writing.',C(['demo + cracy','geo + graphy'])),
 b('Great Greeks: Homer, Aristotle, Pythagoras, Aesop.',C(['Homer: poems','Aristotle: thinker','Pythagoras: maths','Aesop: fables'])),
 b('Places and gods: Olympia held the first Olympics. The Parthenon is in Athens. Zeus was king, Poseidon the sea god.',C(['Olympia','Parthenon','Zeus','Poseidon']))
],{
 "Where did democracy begin?":"Athens began democracy around 508 BC, when citizens met to vote on decisions.",
 "What does democracy mean?":"'Demos' means people and 'kratos' means power: rule by the people.",
 "Where were the first Olympic Games held?":"The first Olympic Games were held at Olympia in 776 BC, in honour of Zeus.",
 "Which Greek city-state was famous for its fierce soldiers?":"Spartan boys left home at seven to train as soldiers.",
 "Which wooden trick helped the Greeks win the Trojan War?":"Greek soldiers hid inside a giant wooden horse, and the Trojans pulled it into their city.",
 "Which Greek thinker taught Alexander the Great?":"Aristotle, a great thinker, was the tutor of the young Alexander the Great.",
 "Who wrote the Iliad and the Odyssey?":"The poet Homer is said to have composed the Iliad and the Odyssey.",
 "Which temple stands on the Acropolis in Athens?":"The Parthenon, a temple to the goddess Athena, stands on the Acropolis hill in Athens.",
 "Who was king of the Greek gods?":"Zeus ruled the Greek gods from Mount Olympus. Jupiter was the Roman name for him.",
 "Who was the Greek god of the sea?":"Poseidon ruled the sea and carried a three-pronged trident.",
 "Which Greek mathematician has a famous theorem about triangles?":"Pythagoras's theorem is about the sides of right-angled triangles.",
 "Which word comes from the Greek for \"earth\" and \"write\"?":"'Geo' means earth and 'graphy' means writing or drawing, so geography is writing about the Earth.",
 "Who wrote fables like The Tortoise and the Hare?":"Aesop was a Greek storyteller whose fables, like The Tortoise and the Hare, end with a lesson."},T.mcs([
 ['Why is our word "democracy" Greek?','Democracy began in ancient Athens',['The Romans invented it','It was named after a king called Demo'],'The Athenians invented democracy and gave it a Greek name: rule by the people.']]));
BANK('a-his','h6egy',[
 b('Ancient Egypt grew up along the River Nile, which flooded and made the land rich.',C(['🌊 Nile','🌾 farms'])),
 b('Egyptians wrote in hieroglyphs. The Rosetta Stone helped us read them.',C(['hieroglyphs','Rosetta Stone'])),
 b('Pharaohs were buried in pyramids and tombs, as mummies for the afterlife. Howard Carter found Tutankhamun.',C(['pharaoh','pyramid','mummy','Tutankhamun'])),
 b('Other civilisations: Sumer, with wedge-shaped writing, the Maya in Central America, Benin in West Africa, and Baghdad\'s House of Wisdom.',C(['Sumer: cuneiform','Maya','Benin','Baghdad']))
],{
 "Which river was the lifeline of Ancient Egypt?":"The Nile flooded every year and left rich black mud for farming in the middle of the desert.",
 "What was the Egyptian picture writing called?":"Hieroglyphs are Egyptian picture writing. The word means 'sacred carvings'.",
 "Which stone helped experts read hieroglyphs?":"The Rosetta Stone has the same message in hieroglyphs and in Greek, so experts could crack the code.",
 "Whose tomb did Howard Carter discover in 1922?":"In 1922 Howard Carter found the tomb of the boy king Tutankhamun, full of treasure.",
 "Why did Egyptians mummify bodies?":"Egyptians believed the dead needed their bodies in the afterlife, so they preserved them.",
 "What were Egyptian kings called?":"The kings of Egypt were called pharaohs; the word means 'great house'.",
 "Which is the largest pyramid at Giza?":"The Great Pyramid at Giza was built for the pharaoh Khufu, about 4,500 years ago.",
 "Which civilisation in Mexico and Central America built stepped pyramids and had a calendar?":"The Maya of Mexico and Central America built stepped pyramids and kept a famous calendar.",
 "Which West African kingdom was famous for its bronze sculptures?":"The Kingdom of Benin, in what is now Nigeria, made the famous Benin Bronzes.",
 "Which city was a great centre of learning around AD 900, with its House of Wisdom?":"Baghdad's House of Wisdom gathered scholars and books from across the world.",
 "Which early civilisation grew up between the Tigris and Euphrates rivers?":"Sumer grew up in Mesopotamia, which means 'between the rivers': the Tigris and the Euphrates.",
 "What was Sumerian wedge-shaped writing called?":"Cuneiform means 'wedge-shaped': Sumerians pressed a cut reed into wet clay.",
 "Which Egyptian queen was the last pharaoh?":"Cleopatra was the last pharaoh; after she died in 30 BC, Rome took over Egypt."},T.mcs([
 ['Why was the Nile so important to Ancient Egypt?','Its floods left rich soil for farming in the desert',['It was full of gold','It kept the Romans away for ever'],'Without the Nile\'s yearly flood, Egypt would have been almost all desert.']]));
BANK('a-his','h6crown',[
 b('Monarchs in order: William the Conqueror, King John and Magna Carta, the Tudors, Charles I, Victoria, then Elizabeth II.',tl([['1066','William the Conqueror'],['1215','King John, Magna Carta'],['1500s','Tudors: Henry VIII, Elizabeth I'],['1649','Charles I executed'],['1837–1901','Victoria'],['1952–2022','Elizabeth II']])),
 b('Royal families: Normans, then later the Tudors, then the Stuarts. After the Civil War, Oliver Cromwell ruled as Lord Protector.',C(['Normans','Tudors','Stuarts'])),
 b('To put events in order, find each date, then sort from smallest to biggest.',C(['1215','1500s','1800s']))
],{
 "Who won the Battle of Hastings in 1066?":"William of Normandy beat Harold at Hastings in 1066, so he is called William the Conqueror.",
 "Which king ordered the Domesday Book, a great survey of England?":"William the Conqueror ordered the Domesday Book in 1085 to find out who owned what in England.",
 "Which king was made to agree to Magna Carta in 1215?":"Angry barons made King John agree to Magna Carta at Runnymede in 1215.",
 "What did Magna Carta say about the king?":"Magna Carta said that even the king had to obey the law.",
 "Which king broke away from the Pope and started the Church of England?":"Henry VIII broke with the Pope so he could end his first marriage, and made himself head of the Church of England.",
 "Who was the last Tudor monarch?":"Elizabeth I had no children, so the Tudor line ended when she died in 1603.",
 "Which king was executed in 1649 after losing the Civil War?":"Charles I lost the Civil War to Parliament and was executed in 1649.",
 "Who ruled England as Lord Protector after the Civil War?":"Oliver Cromwell led Parliament's army and ruled as Lord Protector from 1653.",
 "Which queen reigned for 63 years and gave her name to an age?":"Victoria reigned from 1837 to 1901, 63 years, so we call it the Victorian age.",
 "Who is the longest-reigning British monarch, at 70 years?":"Elizabeth II reigned from 1952 to 2022, 70 years: longer than any other British monarch.",
 "Put these in order, earliest first.":"Magna Carta was in 1215, Henry VIII reigned in the 1500s, and Victoria in the 1800s.",
 "Which royal family did Henry VIII and Elizabeth I belong to?":"Henry VIII and his daughter Elizabeth I were both Tudors.",
 "Which family ruled during the Civil War?":"Charles I was a Stuart king; the Stuarts came after the Tudors."},T.mcs([
 ['Why was Magna Carta so important?','It said even the king must obey the law',['It made John king','It ended the Civil War'],'Magna Carta set the idea that nobody, not even the king, is above the law.']]));
BANK('a-his','h6parl',[
 b('Parliament grew step by step: Magna Carta, the Gunpowder Plot, the Civil War, the Bill of Rights, the first Prime Minister, votes for women.',tl([['1215','Magna Carta'],['1265','de Montfort\'s parliament'],['1605','Gunpowder Plot'],['1642–51','Civil War'],['1689','Bill of Rights'],['1721','Walpole, first PM'],['1918','some women vote']])),
 b('Parliament has two Houses: the Commons, with elected MPs, and the Lords.',C(['House of Commons','House of Lords'])),
 b('Civil War sides: Cavaliers for the king, Roundheads for Parliament. Parliament won.',C(['Cavaliers 👑','Roundheads'])),
 b('Democracy: people vote for who makes the laws. The suffragettes fought for women\'s votes.',C(['democracy','suffragettes']))
],{
 "What are the two Houses of Parliament?":"Parliament has two Houses: the elected House of Commons and the House of Lords.",
 "In the Civil War, who fought against King Charles I?":"In the Civil War, Parliament's Roundheads fought King Charles I's Cavaliers.",
 "What did Guy Fawkes plot to blow up in 1605?":"In 1605 Guy Fawkes and other plotters hid barrels of gunpowder under the Houses of Parliament.",
 "Why do we light bonfires on 5 November?":"Bonfire Night remembers that the Gunpowder Plot failed and King James I was safe.",
 "After 1688, the Bill of Rights meant the monarch...":"The Bill of Rights, after 1688, said the monarch must rule with Parliament and could not ignore its laws.",
 "Who is usually called the first Prime Minister?":"Robert Walpole led the government from 1721, so he is usually called the first Prime Minister.",
 "Who runs the government today?":"Today the Prime Minister leads the government. The King's role is mostly ceremonial.",
 "Who are elected to sit in the House of Commons?":"Voters in each area elect a Member of Parliament to sit in the House of Commons.",
 "In which year could some women first vote in a UK general election?":"In 1918 some women over 30 could vote; from 1928 all women over 21 could.",
 "Who campaigned for women to get the vote?":"The suffragettes, led by Emmeline Pankhurst, campaigned for women to get the vote.",
 "In 1265, who called a parliament that included people from towns?":"Simon de Montfort's parliament of 1265 included men from towns as well as lords and bishops.",
 "What do we call government where people choose who makes the laws?":"In a democracy, people vote to choose who makes the laws.",
 "Which side wore long hair and fine clothes in the Civil War?":"The king's side, the Cavaliers, wore long hair and fine clothes. Many Roundheads cut their hair short."},T.mcs([
 ['Why do we elect MPs?','So that the people choose who makes the laws',['So the King can choose friends','To run the schools'],'In a democracy, voters choose MPs to make laws for them.']]));

/* ======================= PUZZLE CHAMBER (a-rsn) ======================= */
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ',P=c=>AB.indexOf(String(c).toUpperCase()),Lt=i=>AB[((i%26)+26)%26];
const abc=(marks={})=>`<div style="display:flex;flex-wrap:wrap;gap:2px;justify-content:center;font:700 19px Fredoka,sans-serif;max-width:800px">${AB.split('').map((c,i)=>`<span style="width:27px;text-align:center;border-radius:6px;padding:2px 0;${marks[c]?'background:#ffe48a;color:#23233a':''}">${c}<br><small style="font-size:11px">${i+1}</small></span>`).join('')}</div>`;
const mk=s=>Object.fromEntries(String(s).split('').map(c=>[c,1]));
const arrow=(a,c)=>`${a} → ${c}`;
/* r3seq: number patterns */
GEN('a-rsn','r3seq',[
 b('To find the next number, look at the jump between each pair of numbers.',C(['3','+4','7','+4','11','+4','15'])),
 b('The jump might stay the same, grow each time, or the numbers might double.',C(['+4 +4 +4','+1 +2 +3','×2 ×2 ×2']))
],it=>{const n=T.nums(strip(it.html));const d=n.slice(1).map((x,i)=>x-n[i]);let rule,next,show;
 if(n[0]&&n.slice(1).every((x,i)=>x===n[i]*2)){rule='double each time';next=n[3]*2;show=n.slice(1).map((x,i)=>`${n[i]} × 2 = ${x}`)}
 else if(d.every(x=>x===d[0])){const k=d[0];rule=k>0?`add ${k} each time`:`take away ${-k} each time`;next=n[3]+k;show=n.slice(1).map((x,i)=>`${n[i]} ${k>0?'+':'−'} ${Math.abs(k)} = ${x}`)}
 else{const g=d[1]-d[0];rule=`the jump grows by ${g} each time: +${d.join(', +')}`;next=n[3]+d[2]+g;show=n.slice(1).map((x,i)=>`${n[i]} + ${d[i]} = ${x}`)}
 return[b(`Find the jumps: ${show.join(',  ')}.`,V.steps(show)),b(`The rule is: ${rule}.`),
  rv(rule.startsWith('double')?`${n[3]} × 2 = ${next}. The next number is ${next}.`:`${n[3]} ${next>=n[3]?'+':'−'} ${Math.abs(next-n[3])} = ${next}. The next number is ${next}.`,C([...n.map(String),String(next)]))]},
 key=>[...T.mcs([
  ['What should you look at first in a number pattern?','The jump between each pair of numbers',['The biggest number','The first digit only'],'The jumps show the rule.'],
  ['In 2, 4, 8, 16 the jumps are 2, 4, 8. What is the rule?','Double each time',['Add 2 each time','Add 4 each time'],'Each number is twice the one before.']]),T.mistake(key)]);
/* r3let: letter patterns */
GEN('a-rsn','r3let',[
 b('Letter patterns jump along the alphabet. Count the jump from one letter to the next.',abc(mk('ACEG'))),
 b('A, C, E, G: A to C is 2 steps (B, C). Each jump is 2, so from G count on 2: H, I. Next is I.',C(['A','C','E','G','I']))
],it=>{const L=(strip(it.html).match(/\b[A-Z]\b/g)||[]).slice(0,4);const d=P(L[1])-P(L[0]);const nx=Lt(P(L[3])+d);
 const cnt=(a,k)=>Array.from({length:k},(_,i)=>Lt(P(a)+i+1)).join(', ');
 return[b(`Count the jump: from ${L[0]} to ${L[1]} is ${d} step${d>1?'s':''} (${cnt(L[0],d)}).`,abc(mk(L.join('')))),
  b(`Check: ${L[1]} to ${L[2]} is ${d} too, and ${L[2]} to ${L[3]}. Every jump is ${d}.`),
  rv(`From ${L[3]} count on ${d}: ${cnt(L[3],d)}. The next letter is ${nx}.`,abc(mk(L.join('')+nx)))]},
 T.mcs([['How do you find the next letter in D, F, H, J?','Count the jump between letters, then jump again',['Pick a vowel','Go back to A'],'D to F is 2 each time, so J jumps 2 to L.'],
  ['In B, E, H, K the jump is...','3',['2','4'],'B to E: C, D, E is 3 steps.']]));
/* r3code: secret codes, shift each letter */
GEN('a-rsn','r3code',[
 b('In a shift code, every letter moves the same number of places along the alphabet.',abc(mk('CD'))),
 b('If CAT is DBU: C → D, A → B, T → U. Each letter moves 1 along.',C(['C → D','A → B','T → U']))
],it=>{const m=strip(it.say).match(/If (\w+) is written as (\w+), how is (\w+) written/)||[];const a=m[1]||'',ea=m[2]||'',w=m[3]||'';const n=(P(ea[0])-P(a[0])+26)%26;
 const out=w.split('').map(c=>Lt(P(c)+n)).join('');const wrap=w.split('').some(c=>P(c)+n>25);
 return[b(`Work out the shift: ${a.split('').map((c,i)=>arrow(c,ea[i])).join(', ')}. Each letter moves ${n} along.`,C(a.split('').map((c,i)=>arrow(c,ea[i])))),
  b(`Now move each letter of ${w} ${n} along. Start with ${w[0]}: ${w[0]} → ${out[0]}.${wrap?' After Z, go back to A.':''}`,abc(mk(w[0]+out[0]))),
  rv(`${w.split('').map((c,i)=>arrow(c,out[i])).join(', ')}. So ${w} is written as ${out}.`,C(w.split('').map((c,i)=>arrow(c,out[i]))))]},
 T.mcs([['In a shift code, why must you check every letter of the first word?','To be sure every letter moves the same amount',['Only the first letter matters','To count the vowels'],'Checking each letter proves the rule before you use it.'],
  ['If every letter moves 1 along, what does Z become?','A',['Y','Z'],'After Z the alphabet starts again at A.']]));
/* r3ana: word links (analogies) */
const ANW={puppy:['A puppy is a young dog.','A kitten is a young ...','A kitten is a young cat.'],hot:['Hot is the opposite of cold.','Up is the opposite of ...','Up is the opposite of down.'],
 hand:['You wear a glove on your hand.','You wear a ... on your foot.','You wear a sock on your foot.'],bird:['A bird lives in a nest.','A bee lives in a ...','A bee lives in a hive.'],
 day:['Day is the opposite of night.','Summer is the opposite of ...','Summer is the opposite of winter.'],cow:['A baby cow is a calf.','A baby sheep is a ...','A baby sheep is a lamb.'],
 fish:['A fish can swim.','A bird can ...','A bird can fly.'],pen:['You use a pen to write.','You use a knife to ...','You use a knife to cut.'],
 big:['Big is the opposite of small.','Tall is the opposite of ...','Tall is the opposite of short.'],eye:['You use your eye to see.','You use your ear to ...','You use your ear to hear.'],
 author:['An author makes a book.','A painter makes a ...','A painter makes a picture.'],three:['A triangle has three sides.','A ... has four sides.','A square has four sides.'],
 ice:['Ice is cold.','Fire is ...','Fire is hot.'],doctor:['A doctor works in a hospital.','A teacher works in a ...','A teacher works in a school.'],
 wheel:['A wheel helps a car move.','A wing helps a ... move.','A wing helps an aeroplane move.']};
GEN('a-rsn','r3ana',[
 b('Word links: find how the first two words go together. Make a little sentence.',C(['puppy','dog'])),
 b('"A puppy is a young dog." Use the same sentence for the next pair: "A kitten is a young cat."',C(['puppy → dog','kitten → cat']))
],it=>{const m=strip(it.say).match(/^(.+?) is to (.+?) as (.+?) is to/)||[];const a=m[1],bb=m[2],c=m[3],ans=A(it);const s=ANW[a]||[`${a} goes with ${bb}.`,`${c} goes with ...`,`${c} goes with ${ans}.`];
 return[b(`Make a sentence that links ${a} and ${bb}: "${s[0]}"`,C([a,'→',bb])),b(`Use the same sentence for ${c}: "${s[1]}"`,C([c,'→','?'])),rv(`"${s[2]}" So the answer is ${ans}.`,C([c,'→',ans]))]},
 T.mcs([['What is the best way to solve "hot is to cold as up is to..."?','Find the link (opposites), then use it again',['Pick a word that rhymes','Pick the longest word'],'Hot and cold are opposites, so up goes with its opposite: down.'],
  ['"Cow is to calf as sheep is to..." What is the link?','The second word is the baby',['The second word is food','They both say moo'],'A calf is a baby cow, so we want a baby sheep: a lamb.']]));
/* r3odd: odd one out */
const OOD={carrot:['fruits','a carrot is a vegetable'],circle:['colours','a circle is a shape'],oak:['animals','an oak is a tree'],March:['days of the week','March is a month'],
 rose:['trees','a rose is a flower'],drum:['string instruments','a drum has no strings: you hit it'],bat:['birds','a bat is a mammal'],whale:['fish','a whale is a mammal that breathes air'],
 cube:['flat shapes','a cube is a solid 3-D shape'],chair:['ways to move','a chair is a thing, not an action'],sad:['words that mean happy','sad means the opposite'],Paris:['countries','Paris is a city']};
GEN('a-rsn','r3odd',[
 b('Odd one out: say what each word is. Find the group that most of them belong to.',C(['apple','pear','plum','carrot'])),
 b('Apple, pear and plum are fruits. A carrot is a vegetable, so carrot is the odd one out.',C(['🍎','🍐','🫐','🥕']))
],it=>{const a=A(it);const o=OOD[a]||['the same kind of thing',`${a} is different`];const others=T.choices(it).filter(x=>x!==a);
 return[b('Say what each word is. Which group do most of them belong to?',C(T.choices(it))),b(`Three of them are ${o[0]}. Check each one: is it one of the ${o[0]}?`),
  rv(`${others.join(', ')} are ${o[0]}, but ${o[1]}. The odd one out is ${a}.`,C([...others,`<b>${esc(a)}</b>`]))]},
 T.mcs([['How do you find the odd one out?','Find the group most belong to, then the one that does not fit',['Pick the shortest word','Pick the first word'],'Name the group first; the odd one is the word outside it.']]));
/* r3rot: turning arrows */
const ARR=['⬆️','↗️','➡️','↘️','⬇️','↙️','⬅️','↖️'],ANM=['up','up and right','right','down and right','down','down and left','left','up and left'];
GEN('a-rsn','r3rot',[
 b('Watch how each arrow turns. Clockwise means the way clock hands go.',`<div style="font-size:54px">⬆️ ➡️ ⬇️ ⬅️</div>`),
 b('Up to right is a quarter turn. Up to up-and-right is an eighth of a turn.',C(['⬆️ → ➡️ : ¼','⬆️ → ↗️ : ⅛']))
],it=>{const km=/^rot\|(\d)(\d)([A-Za-z]+)$/.exec(it.key||'');
 /* drawn shapes (picture build): the key carries start, step and shape */
 if(km&&window.PIC&&PIC.has&&PIC.has('nvrRotate')){const st=+km[1],d=+km[2],k=km[3];const r=i=>((st+d*i)%8)*45;const fr=d===1?'an eighth of a turn':'a quarter turn';const deg=d*45;
  return[b(`Look at shape 1, then shape 2. Find the dot and follow it: the shape turns ${fr} (${deg}°) clockwise.`,`<div class="ac-pic">${PIC.fig('nvrRotate',{k,seq:[r(0),r(1),null,null,null]})}</div>`),
   b(`Check it is the same turn every time: shape 2 to 3, shape 3 to 4. So turn shape 4 ${fr} clockwise once more.`,it.html),
   rv(`Shape 5 is shape 4 turned ${fr} clockwise. The answer is this one.`,`<div class="ac-pic">${PIC.fig('nvrRotate',{k,seq:[r(0),r(1),r(2),r(3),r(4)]})}</div>`)]}
 const h=String(it.html||'');let s=ARR.map((x,i)=>[h.indexOf(x),i]).filter(x=>x[0]>=0).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);const lm=/^rot\|(\d)(\d)$/.exec(it.key||'');if(lm&&s.length<4){const st=+lm[1],dd=+lm[2];s=[0,1,2,3].map(i=>(st+dd*i)%8)}const d=(s[1]-s[0]+8)%8;const nx=(s[3]+d)%8;const fr=d===1?'an eighth of a turn':d===2?'a quarter turn':`${d} eighths of a turn`;
 return[b(`Arrow 1 points ${ANM[s[0]]}. Arrow 2 points ${ANM[s[1]]}. That is ${fr} clockwise.`,`<div style="font-size:54px">${ARR[s[0]]} → ${ARR[s[1]]}</div>`),
  b(`Each arrow turns ${fr} clockwise. The last arrow points ${ANM[s[3]]}. Turn it once more.`,`<div style="font-size:54px">${s.map(i=>ARR[i]).join(' ')} ❓</div>`),
  rv(`It turns to ${ARR[nx]}, pointing ${ANM[nx]}. The answer is ${ARR[nx]}.`,`<div style="font-size:54px">${s.map(i=>ARR[i]).join(' ')} ${ARR[nx]}</div>`)]},
 T.mcs([['Which way is clockwise?','The way the hands of a clock move',['The opposite way to clock hands','Straight up'],'Clockwise follows the clock hands: 12, 3, 6, 9.'],
  ['An arrow pointing up turns a half turn. Where does it point?','Down',['Right','Up'],'A half turn faces the opposite way.']]));
/* r4mach: number machines */
GEN('a-rsn','r4mach',[
 b('A number machine does its steps in order. In goes a number, out comes the answer.',C(['5','× 3','15','+ 2','17'])),
 b('To go backwards, undo the last step first, with the opposite: + becomes −, × becomes ÷.',C(['17','− 2','15','÷ 3','5']))
],it=>{const s=strip(it.say).replace(/−/g,'-');const m=s.match(/× (\d+) then ([+-]) (\d+)/)||[];const a=+m[1],op=m[2],bb=+m[3];
 const f=s.match(/if (\d+) goes in/);if(f){const x=+f[1],p=x*a,y=op==='+'?p+bb:p-bb;
  return[b(`First step: ${x} × ${a} = ${p}.`,C([String(x),`× ${a}`,String(p)])),b(`Second step: ${op==='+'?'add':'take away'} ${bb}.`,C([String(p),`${op==='+'?'+':'−'} ${bb}`,'?'])),rv(`${p} ${op==='+'?'+':'−'} ${bb} = ${y}. Out comes ${y}.`,C([String(x),`× ${a}`,String(p),`${op==='+'?'+':'−'} ${bb}`,String(y)]))]}
 const y=+(s.match(/(\d+) came out/)||[])[1];const p=op==='+'?y-bb:y+bb,x=p/a;
 return[b(`Work backwards. Undo the last step first: undo ${op==='+'?'+':'−'} ${bb} by ${op==='+'?'taking away':'adding'} ${bb}.`,C([String(y),`${op==='+'?'−':'+'} ${bb}`,'?'])),
  b(`${y} ${op==='+'?'−':'+'} ${bb} = ${p}.`),rv(`Now undo × ${a}: ${p} ÷ ${a} = ${x}. ${x} went in.`,C([String(y),`${op==='+'?'−':'+'} ${bb}`,String(p),`÷ ${a}`,String(x)]))]},
 key=>[...T.mcs([['To work a machine backwards, what do you undo first?','The last step',['The first step','Nothing: just guess'],'Like taking off shoes before socks: undo the last thing first.'],
  ['What is the opposite of × 4?','÷ 4',['− 4','+ 4'],'Dividing by 4 undoes multiplying by 4.']]),T.mistake(key)]);
/* r4code: letter number codes */
const LM=[5,10,15,20,25];
const lmk=c=>{const n=P(c)+1;const m=LM.reduce((p,q)=>Math.abs(q-n)<Math.abs(p-n)?q:p);const dd=n-m;return dd===0?`${c} is ${n}`:Math.abs(dd)>2?`${c} is ${n}`:`${c} is ${n} (${Math.abs(dd)} ${dd>0?'after':'before'} ${AB[m-1]}, ${m})`};
GEN('a-rsn','r4code',[
 b('A is 1, B is 2, C is 3... Each letter is its place in the alphabet.',abc(mk('EJOTY'))),
 b('Handy landmarks: E is 5, J is 10, O is 15, T is 20, Y is 25. Count on or back from the nearest one.',C(['E 5','J 10','O 15','T 20','Y 25']))
],it=>{const s=strip(it.say);const f=s.match(/What is (\w+)\?/);
 if(f){const w=f[1];const ns=w.split('').map(c=>P(c)+1);
  return[b('Use the alphabet: A is 1. Landmarks: E is 5, J is 10, O is 15, T is 20, Y is 25.',abc(mk(w))),b(`Do one letter at a time. ${lmk(w[0])}.`),
   rv(`${w.split('').map(lmk).join('. ')}. So ${w} is ${ns.join(' ')}.`,C(w.split('').map((c,i)=>`${c} = ${ns[i]}`)))]}
 const ns=T.nums((s.match(/word is ([\d ]+)\?/)||[])[1]||'');const w=ns.map(n=>AB[n-1]).join('');
 return[b('Turn each number back into a letter. Landmarks: E is 5, J is 10, O is 15, T is 20, Y is 25.',abc(mk(w))),b(`Start with ${ns[0]}: ${lmk(w[0])}.`),
  rv(`${ns.map((n,i)=>`${n} is ${w[i]}`).join(', ')}. The word is ${w}.`,C(ns.map((n,i)=>`${n} = ${w[i]}`)))]},
 T.mcs([['Why is it useful to know that J is 10?','You can count on or back from it instead of from A',['J is the most common letter','Every word has a J'],'Landmarks like E 5, J 10, O 15 save counting all the way from A.'],
  ['If A is 1, what is E?','5',['4','6'],'A 1, B 2, C 3, D 4, E 5.']]));
/* r4hid: hidden words */
GEN('a-rsn','r4hid',[
 b('A hidden word starts at the end of one word and carries on into the next.',card('The bu<b>s top</b>ped at the gate.')),
 b('Read the letters without the gaps, then look across each gap: "bus topped" hides STOP.',C(['bus | topped','s + top = stop']))
],it=>{const s=(strip(it.say).match(/"(.+)"/)||[])[1]||'';const w=A(it).toLowerCase();const words=s.split(' ');const lets=[];words.forEach((x,wi)=>x.toLowerCase().replace(/[^a-z]/g,'').split('').forEach(c=>lets.push(wi)));
 const joined=words.map(x=>x.toLowerCase().replace(/[^a-z]/g,'')).join('');let at=-1;for(let i=joined.indexOf(w);i>=0;i=joined.indexOf(w,i+1)){if(lets[i]!==lets[i+w.length-1]){at=i;break}}if(at<0)at=joined.indexOf(w);
 const w1=lets[at],w2=lets[at+w.length-1];let k=0;const hi=s.split('').map(ch=>{if(!/[a-z]/i.test(ch))return esc(ch);const on=k>=at&&k<at+w.length;k++;return on?`<b>${esc(ch)}</b>`:esc(ch)}).join('');
 return[b('Read the letters with the gaps taken out.',`<div style="font-size:26px;letter-spacing:2px">${esc(joined)}</div>`),
  b('Now slide along each gap: look at the end of one word and the start of the next.',C(words.slice(0,-1).map((x,i)=>`${esc(x)} | ${esc(words[i+1])}`))),
  rv(`"${words.slice(w1,w2+1).join(' ')}" hides ${w}. The answer is ${w}.`,card(hi))]},
 T.mcs([['Where do hidden words hide?','Across the gap between two words',['Only at the start of the sentence','Inside one long word'],'The hidden word uses the end of one word and the start of the next.'],
  ['Which word is hidden in "I have a pet ant"?','tan',['pen','ant'],'pe-t an-t: t-a-n crosses the gap. "ant" is a whole word, so it is not hidden.']]));
/* r4mat: shape grids */
GEN('a-rsn','r4mat',[
 b('In a shape grid, each row and each column has one of each shape.',`<div style="font-size:44px;line-height:1.2">🔴 🟦 🔺<br>🟦 🔺 🔴<br>🔺 🔴 ❓</div>`),
 b('The bottom row has 🔺 and 🔴. The missing one is 🟦. Check the column: 🔺, 🔴, 🟦, all different.',`<div style="font-size:44px;line-height:1.2">🔴 🟦 🔺<br>🟦 🔺 🔴<br>🔺 🔴 🟦</div>`)
],it=>{const mm=/^mat\|([a-z,]+?)(\d)(\d)$/.exec(it.key||'');
 if(mm){const cells=mm[1].split(',');const mi=+mm[2],mj=+mm[3];const R=[0,1,2].map(i=>cells.slice(i*3,i*3+3));const row=R[mi].filter((_,j)=>j!==mj),col=R.map(r=>r[mj]).filter((_,i)=>i!==mi);const miss=R[mi][mj];
  return[b(`Each row has one of each shape. Find the gap: row ${mi+1}, column ${mj+1}.`,it.html),
   b(`Row ${mi+1} already has a ${row[0]} and a ${row[1]}. Column ${mj+1} already has a ${col[0]} and a ${col[1]}. Which shape is in neither?`,it.html),
   rv(`The ${miss} is missing from both. The answer is the ${miss}.`,A(it))]}
 const rows=String(it.html||'').replace(/<div[^>]*>|<\/div>/g,'').split('<br>').map(r=>strip(r).split(' ').filter(Boolean));const top=rows[0],bot=rows[2];const miss=top.find(x=>!bot.includes(x))||A(it);
 const g=r=>`<div style="font-size:44px;line-height:1.2">${r.map(x=>x.join(' ')).join('<br>')}</div>`;
 return[b(`Each row has one of each shape. The top row has ${top.join(' ')}.`,g(rows)),b(`The bottom row already has ${bot[0]} and ${bot[1]}. Which shape from the top row is missing?`),
  rv(`${miss} is missing. Check the last column: ${rows[0][2]}, ${rows[1][2]}, ${miss}, all different. The answer is ${miss}.`,g([rows[0],rows[1],[bot[0],bot[1],miss]]))]},
 T.mcs([['Why can the missing shape not be one already in its row?','Each row has one of each shape, with no repeats',['Shapes can repeat','Rows do not matter, only colours'],'The rule is one of each in every row and column.']]));
/* r5pair: letter pairs */
GEN('a-rsn','r5pair',[
 b('Letter pairs have two patterns at once. Follow the first letters, then the second letters, separately.',C(['AZ','BY','CX','DW'])),
 b('First letters: A, B, C, D go forward 1. Second letters: Z, Y, X, W go back 1. Next: EV.',C(['A B C D → E','Z Y X W → V']))
],it=>{const ps=strip(it.html).split(/\s+/).filter(x=>/^[A-Z]{2}$/.test(x)).slice(0,4);const f=ps.map(x=>x[0]),s=ps.map(x=>x[1]);
 const st=(a,c)=>{let d=(P(c)-P(a)+26)%26;if(d>13)d-=26;return d};const da=st(f[0],f[1]),db=st(s[0],s[1]);const nf=Lt(P(f[3])+da),ns=Lt(P(s[3])+db);
 const say=d=>d>0?`jumps ${d} forward`:`goes back ${-d}`;const wr=(xs,d)=>xs.some(c=>P(c)+d>25||P(c)+d<0)?(d>0?' After Z, go round to A.':' Before A, go round to Z.'):'';
 return[b(`First letters: ${f.join(', ')}. Each one ${say(da)}.${wr(f,da)}`,abc(mk(f.join('')))),b(`Second letters: ${s.join(', ')}. Each one ${say(db)}.${wr(s,db)}`,abc(mk(s.join('')))),
  rv(`Next first letter: ${f[3]} → ${nf}. Next second letter: ${s[3]} → ${ns}. The next pair is ${nf}${ns}.`,C([...ps,`<b>${nf}${ns}</b>`]))]},
 T.mcs([['How should you solve a letter-pair series?','Follow the first letters and the second letters separately',['Read each pair as a word','Only look at the last pair'],'Each position has its own pattern, so split them up.']]));
/* r5brk: number rules in brackets */
const RULES=[['add them',(x,y)=>x+y,(x,y)=>`${x} + ${y}`],['multiply them',(x,y)=>x*y,(x,y)=>`${x} × ${y}`],['double the first, then add the second',(x,y)=>2*x+y,(x,y)=>`${x} × 2 + ${y}`]];
GEN('a-rsn','r5brk',[
 b('The middle number is made from the two outside numbers. Try a rule on the first line.',card('3 (7) 4','5 (11) 6','2 ( ? ) 8')),
 b('3 + 4 = 7 ✓. Check line 2: 5 + 6 = 11 ✓. So line 3 is 2 + 8 = 10.',C(['3 + 4 = 7 ✓','5 + 6 = 11 ✓','2 + 8 = 10']))
],it=>{const t=strip(it.html);const rows=[...t.matchAll(/(\d+) \(\s*(\d+|\?)\s*\) (\d+)/g)].map(m=>[+m[1],m[2],+m[3]]);const ans=+A(it);
 const [r1,r2,r3]=rows;const fits=R=>R[1](r1[0],r1[2])===+r1[1]&&R[1](r2[0],r2[2])===+r2[1];const rule=RULES.find(R=>fits(R)&&R[1](r3[0],r3[2])===ans)||RULES.find(fits)||RULES[0];
 const tries=[];for(const R of RULES){const v=R[1](r1[0],r1[2]);tries.push(`${R[2](r1[0],r1[2])} = ${v} ${v===+r1[1]?'✓':'✗'}`);if(R===rule)break}
 return[b(`Line 1 is ${r1[0]} (${r1[1]}) ${r1[2]}. Try rules until one makes ${r1[1]}: ${tries.join(';  ')}.`,V.steps(tries)),
  b(`Check it on line 2: ${rule[2](r2[0],r2[2])} = ${rule[1](r2[0],r2[2])} ✓. The rule is: ${rule[0]}.`),
  rv(`Line 3: ${rule[2](r3[0],r3[2])} = ${rule[1](r3[0],r3[2])}. The missing number is ${rule[1](r3[0],r3[2])}.`)]},
 T.mcs([['Why check your rule on the second line too?','A rule might fit one line by luck',['The second line is always wrong','To make it take longer'],'2 (4) 2 fits both adding and multiplying, so a second line shows which rule is real.']]));
/* r5syn: synonyms and antonyms */
const FR={big:'The elephant is ___.',happy:'I feel ___ today.',quick:'The runner is ___.',brave:'The firefighter was ___.',ancient:'The castle is ___.',shout:'Please do not ___ in the library.',begin:'The race will ___ at noon.',
 huge:'The whale is ___.',difficult:'This puzzle is ___.',wealthy:'The king is ___.',silent:'The library is ___.',damp:'The towel is ___.',generous:'My friend is ___.',vanish:'The magician made the rabbit ___.'};
GEN('a-rsn','r5syn',[
 b('Synonyms mean nearly the SAME. Antonyms mean the OPPOSITE.',C(['big = large','big ↔ small'])),
 b('Test each choice in a sentence. "The elephant is big" and "The elephant is large" mean the same, so large is a synonym.',C(['The elephant is big.','The elephant is large. ✓']))
],it=>{const s=strip(it.say);const same=/SAME/.test(s);const w=(s.match(/"(\w+)"/)||[])[1];const ans=A(it);const fr=FR[w]||'___';const put=x=>fr.replace('___',x);
 return[b(same?`SAME means a synonym: a word you could swap in without changing the meaning.`:`OPPOSITE means an antonym: a word that flips the meaning.`),
  b(`Put "${w}" in a sentence: "${put(w)}" Now try each choice in its place. Any that make no sense are out.`,C(T.choices(it).map(x=>esc(put(x))))),
  rv(`"${put(ans)}" ${same?'means the same':'means the opposite'}. The answer is ${ans}.`)]},
 T.mcs([['What is an antonym?','A word with the opposite meaning',['A word with the same meaning','A word that rhymes'],'Hot and cold are antonyms.'],
  ['How can you test if two words are synonyms?','Swap one for the other in a sentence and see if the meaning stays',['See if they start with the same letter','Count their letters'],'If the sentence still means the same, they are synonyms.']]));
/* r5odd: odd one out (harder) */
const OD2={circle:['solid 3-D shapes','a circle is flat'],flute:['string instruments','a flute is a woodwind instrument'],Moon:['planets','the Moon is a moon: it goes round the Earth'],
 Everest:['rivers','Everest is a mountain'],Spain:['capital cities','Spain is a country'],rose:['trees','a rose is a flower'],glass:['metals','glass is not a metal'],
 shark:['mammals','a shark is a fish'],cube:['flat 2-D shapes','a cube is a solid 3-D shape'],bat:['birds','a bat is a mammal'],nine:['numbers in the 4 times table','nine is not in the 4 times table'],
 comma:['word classes (kinds of word)','a comma is a punctuation mark'],June:['days of the week','June is a month']};
GEN('a-rsn','r5odd',[
 b('Name the group most of the words belong to. Be exact: "planets", not just "space things".',C(['Mercury','Venus','Mars','Moon'])),
 b('Mercury, Venus and Mars are planets. The Moon goes round the Earth, so the Moon is the odd one out.',C(['🪐','🪐','🪐','🌙']))
],it=>{const a=A(it);const o=OD2[a]||['the same kind of thing',`${a} is different`];const others=T.choices(it).filter(x=>x!==a);
 return[b('Say exactly what each one is. Find the group that most of them share.',C(T.choices(it))),b(`Three of them are ${o[0]}. Test each one against that group.`),
  rv(`${others.join(', ')} are ${o[0]}, but ${o[1]}. The odd one out is ${a}.`)]},
 T.mcs([['Penguin, robin, sparrow, bat. Why is bat the odd one out, not penguin?','A penguin is a bird; a bat is a mammal',['Penguins cannot fly, so penguin is odd','Bat is the shortest word'],'The group is birds. Penguins are birds even though they cannot fly.']]));
BANK('a-rsn','r5dice',[
 b('On a dice, opposite faces always add to 7: 1 and 6, 2 and 5, 3 and 4.',C(['1 + 6','2 + 5','3 + 4'])),
 b('Count faces, edges and vertices in groups: a cube has 4 edges on top, 4 on the bottom, 4 up the sides.',C(['faces: 6','edges: 12','vertices: 8'])),
 b('Prisms and pyramids: count the ends or base first, then the sides.',C(['triangular prism: 5 faces, 9 edges','square pyramid: 5 faces'])),
 b('Turning: a quarter turn is 3 hours on a clock. A half turn turns a shape upside down.',C(['¼ turn: 12 → 3','½ turn: top → bottom']))
],{
 "On a dice, opposite faces add to 7. What is opposite 1?":"Opposite faces make 7, so the face opposite 1 is 7 − 1 = 6.",
 "On a dice, opposite faces add to 7. What is opposite 2?":"Opposite faces make 7: 7 − 2 = 5.",
 "On a dice, opposite faces add to 7. What is opposite 3?":"Opposite faces make 7: 7 − 3 = 4.",
 "How many faces does a cube have?":"A cube has 6 square faces: top, bottom and four sides, just like a dice.",
 "How many edges does a cube have?":"A cube has 4 edges round the top, 4 round the bottom and 4 going up the sides: 12.",
 "How many vertices (corners) does a cube have?":"A cube has 4 corners on top and 4 on the bottom: 8 vertices.",
 "How many faces does a square-based pyramid have?":"A square-based pyramid has 1 square base and 4 triangle faces: 5 faces.",
 "How many edges does a triangular prism have?":"A triangular prism has 3 edges round each triangle end, plus 3 joining the ends: 9.",
 "How many faces does a triangular prism have?":"A triangular prism has 2 triangle ends and 3 rectangle sides: 5 faces.",
 "A shape is turned a half turn. Its top is now at the...":"A half turn turns a shape upside down, so the top ends up at the bottom.",
 "A clock hand at 12 turns a quarter turn clockwise. Where does it point?":"A quarter turn clockwise moves a clock hand on 3 hours: from 12 to 3.",
 "A clock hand at 3 turns three quarters clockwise. Where does it point?":"Three quarter turns: 3 to 6, then 6 to 9, then 9 to 12.",
 "Which letter looks the same after a half turn?":"Turn an S upside down and it is still an S. R, F and G look different.",
 "Which capital letter has a vertical line of symmetry?":"A fold line straight down the middle of A makes two matching halves."},T.mcs([['Why do we count a cube\'s edges in groups (top, bottom, sides)?','So we do not miss or double-count any',['Because cubes have no edges','It is faster to guess'],'Counting in groups keeps track: 4 + 4 + 4 = 12.']]));
/* r6code: word codes */
GEN('a-rsn','r6code',[
 b('The same letters make both words, so each letter keeps its number.',C(['M = 3','E = 7','A = 1','T = 9'])),
 b('MEAT is 3719. TEAM uses the same letters: T 9, E 7, A 1, M 3. So TEAM is 9713.',C(['T 9','E 7','A 1','M 3']))
],it=>{const m=strip(it.say).match(/code for (\w+) is (\d+)\. The same letters make (\w+)/)||[];const a=m[1]||'',code=m[2]||'',w=m[3]||'';const mp={};a.split('').forEach((c,i)=>mp[c]=code[i]);const out=w.split('').map(c=>mp[c]).join('');
 return[b(`Match each letter of ${a} to its number: ${a.split('').map((c,i)=>`${c} = ${code[i]}`).join(', ')}.`,C(a.split('').map((c,i)=>`${c} = ${code[i]}`))),
  b(`Now spell ${w} letter by letter. ${w[0]} is ${mp[w[0]]}.`),
  rv(`${w.split('').map(c=>`${c} ${mp[c]}`).join(', ')}. So ${w} is ${out}.`,C(w.split('').map(c=>`${c} = ${mp[c]}`)))]},
 T.mcs([['Why can you work out the code for a new word made of the same letters?','Each letter always has the same number',['The code changes each time','You must guess the first digit'],'A letter keeps its number, so you just look each one up.']]));
/* r6comp: compound words */
GEN('a-rsn','r6comp',[
 b('One word must finish the first word AND start the second word.',C(['foot ( ? )','( ? ) room'])),
 b('Try "ball": foot + ball = football ✓, ball + room = ballroom ✓. Both work, so it is ball.',C(['football ✓','ballroom ✓']))
],it=>{const m=strip(it.say).match(/second\?\s+(\S+) \( \? \)\s+and\s+\( \? \) (\S+)/)||[];const a=m[1]||'',c=m[2]||'';const ans=A(it);
 return[b(`The missing word must make a real word after "${a}" and a real word before "${c}".`,C([`${esc(a)} ( ? )`,`( ? ) ${esc(c)}`])),
  b('Try each choice on both sides. It must work twice.',C(T.choices(it).map(x=>`${esc(a)}${esc(x)} · ${esc(x)}${esc(c)}`))),
  rv(`${a} + ${ans} = ${a}${ans}, and ${ans} + ${c} = ${ans}${c}. Both are real words, so the answer is ${ans}.`)]},
 T.mcs([['Why must you test the word on BOTH sides?','Some words fit one side but not the other',['One side is enough','The second side never matters'],'Rain + bow makes rainbow, but "bowlet" is not a word, so bow is wrong for rain ( ? ) let.']]));
/* r6grid: number rules */
GEN('a-rsn','r6grid',[
 b('Find the rule that turns the first number into the second. Look for a times table first.',card('4 → 12','7 → ?')),
 b('4 × 3 = 12, so the rule is × 3. Then 7 × 3 = 21.',C(['4 × 3 = 12','7 × 3 = 21']))
],it=>{const n=T.nums(strip(it.html));const x=n[0],xk=n[1],y=n[n.length-1];const k=xk/x;const rows=[];for(let i=0;i+1<n.length-1;i+=2)rows.push(`${n[i]} → ${n[i+1]}`);
 const chk=n.length>=5?` Check it on the next row: ${n[2]} × ${k} = ${n[3]}. It works.`:'';
 return[b(`Look at the first row: ${x} becomes ${xk}.`,card(...rows,`${y} → ?`)),b(`Which times table? ${x} × ${k} = ${xk}. The rule is × ${k}.${chk}`),rv(`Use the same rule: ${y} × ${k} = ${y*k}. The missing number is ${y*k}.`)]},
 key=>[...T.mcs([['Why use exactly the same rule on the last row?','The question says every row follows the same rule',['Each row has its own rule','So the answer is bigger'],'One rule for every row: find it on a row you know, check it on another, then use it.']]),T.mistake(key)]);
/* r6speed: speed maths */
GEN('a-rsn','r6speed',[
 b('Speed maths: split numbers into tens and ones, and work in easy chunks.',C(['34 × 7','= 30 × 7 + 4 × 7','= 210 + 28 = 238'])),
 b('Adding or taking away: do the tens first, then the ones. 450 − 56: 450 − 50 = 400, then − 6 = 394.',C(['450 − 50 = 400','400 − 6 = 394']))
],it=>{const m=strip(it.say).match(/What is (\d+) ([×÷+−-]) (\d+)\?/)||[];const p=+m[1],op=m[2],q=+m[3];
 if(op==='×'){const t=Math.floor(p/10)*10,u=p%10;
  return[b(`Split ${p} into ${t} and ${u}.`),b(`${t} × ${q} = ${t*q}. ${u} × ${q} = ${u*q}.`),rv(`${t*q} + ${u*q} = ${p*q}. So ${p} × ${q} = ${p*q}.`)]}
 if(op==='÷'){const r=p/q,t=Math.floor(r/10)*10,u=r%10;
  return[b(`Split ${p} into chunks you can divide by ${q}: ${t*q} and ${u*q}.`),b(`${t*q} ÷ ${q} = ${t}. ${u*q} ÷ ${q} = ${u}.`),rv(`${t} + ${u} = ${r}. So ${p} ÷ ${q} = ${r}.`)]}
 if(op==='+'){const t=Math.floor(q/10)*10,u=q%10;
  return[b(`Add the tens of ${q} first: ${p} + ${t} = ${p+t}.`),b(`Then add the ones: ${u}.`),rv(`${p+t} + ${u} = ${p+q}. So ${p} + ${q} = ${p+q}.`)]}
 const t=Math.floor(q/10)*10,u=q%10;
 return[b(`Take away the tens of ${q} first: ${p} − ${t} = ${p-t}.`),b(`Then take away the ones: ${u}.`),rv(`${p-t} − ${u} = ${p-q}. So ${p} − ${q} = ${p-q}.`)]},
 key=>[...T.mcs([['Why split 34 × 7 into 30 × 7 and 4 × 7?','Two easy facts are quicker than one hard one',['Because 34 is odd','It changes the answer'],'30 × 7 = 210 and 4 × 7 = 28 are easy, and 210 + 28 = 238.']]),T.mistake(key)]);

/* ======================= WRITING DESK (a-wri) ======================= */
/* Each task: a short model of the text type with its features shown, a checklist walk-through, and a "why this feature" question. */
const WR=(id,lesson,checks,why)=>T.add(`K:a-wri:${id}`,{y:yOf('a-wri',id),lesson:beats(lesson),
 walk:()=>[...checks.map((c,i)=>b(`Check ${i+1}: ${c}`)),rv('Tick every check, read it aloud, and fix anything that sounds wrong. Then show a grown-up!')],
 cue:checks[0],why:T.mcs(why)});
WR('w3story',[
 b('A story has a beginning, a middle with a problem, and an ending.',C(['Beginning','Problem','Ending'])),
 b('Here is a model. Look for joining words like when and because, and speech inside inverted commas.',card('<b>Beginning:</b> Mia found a tiny green door in the garden wall.','<b>Middle:</b> <b>When</b> she opened it, a fox said, <b>“</b>You’re late!<b>”</b> Mia gasped <b>because</b> foxes don’t talk.','<b>End:</b> Mia ran home, <b>although</b> she promised to come back.')),
 b('Start a new paragraph for each part: beginning, middle and end. Then check your spellings.',C(['¶ beginning','¶ middle','¶ end']))
],['Does your story have a beginning, a problem and an ending?','Have you joined ideas with when, if, because or although?','Is each part in its own paragraph?','Are the words people say inside inverted commas?','Have you checked your spellings?'],[
 ['Why do we put speech inside inverted commas?','To show the exact words someone says',['To make the page look neat','To show where a paragraph ends'],'Inverted commas wrap round the exact words a character speaks.'],
 ['Why does a story need a problem in the middle?','It makes the reader want to find out what happens',['So the story is shorter','Because every story has a fox'],'A problem builds excitement until it is solved at the end.']]);
WR('w3letter',[
 b('A letter has your address and the date at the top right, a greeting, paragraphs, and a sign-off.',card('<div style="text-align:right">12 Oak Lane, Bury<br>6 December</div>','<b>Dear</b> Julia Donaldson,')),
 b('Say what you enjoyed and why. Then ask your questions, each with a question mark.',card('I loved The Gruffalo <b>because</b> the mouse was so clever.','<b>How</b> do you think of your rhymes<b>?</b>','<b>Which</b> of your books is your favourite<b>?</b>')),
 b('End with a sign-off and your name.',card('<b>Best wishes,</b>','{KID}'))
],['Is your address and the date at the top right?','Did you start with Dear and the author\'s name?','Did you say what you enjoyed, and why?','Did you ask two questions, each ending with a question mark?','Did you sign off with Best wishes or Yours sincerely, and your name?'],[
 ['Why does a letter include your address?','So the person knows where to send a reply',['To make it longer','Because the postman reads it first'],'Your address tells the author where to write back.'],
 ['Why should a question end with a question mark?','It shows the reader you are asking something',['It shows you are shouting','It ends every sentence'],'A question mark tells the reader it is a question.']]);
WR('w4report',[
 b('A report gives facts about one subject. It has a heading, an introduction and paragraphs with subheadings.',card('<b>Red Pandas</b> (heading)','Red pandas are small mammals that live in the mountain forests of the Himalayas. (introduction)')),
 b('Each paragraph has one theme. Write in the present tense and use proper words.',card('<b>Habitat</b>','They live high in cool bamboo forests.','<b>Diet</b>','Red pandas eat mostly bamboo leaves.')),
 b('Fronted adverbials and expanded noun phrases add detail. Finish with an amazing fact.',card('<b>In winter,</b> they curl up and use their <b>long, bushy, ringed tail</b> as a blanket!'))
],['Does your report have a heading and an introduction?','Is each paragraph about one theme, like habitat, diet and an amazing fact?','Is it written in the present tense, with facts, not a story?','Have you used a fronted adverbial with a comma, like "In winter,"?','Have you used pronouns (they, it) so you do not repeat the animal\'s name every time?'],[
 ['Why does a report use subheadings?','They help the reader find information quickly',['They make it rhyme','They tell a story'],'Subheadings show what each paragraph is about.'],
 ['Why is a report written in the present tense?','The facts are true now',['It happened long ago','Reports are about the future'],'Red pandas eat bamboo now, so we say "eat", not "ate".']]);
WR('w4story',[
 b('A story with speech: start a new line each time a different person speaks.',card('<b>“</b>We need to get inside<b>!”</b> Sam shouted.','<b>“</b>But the boat is still out there<b>,”</b> cried Lily.')),
 b('Punctuate speech: inverted commas round the words, and a comma, ! or ? before the closing ones.',C(['“...,” said Lily.','“...!” Sam shouted.'])),
 b('Use fronted adverbials and expanded noun phrases to build the storm.',card('<b>As the sky turned black,</b> <b>huge, icy raindrops</b> hammered on the roof.'))
],['Does the storm change everything in your story?','Does each new speaker start on a new line?','Are the spoken words inside inverted commas, with a comma, ! or ? before the closing ones?','Have you used fronted adverbials, with a comma after them?','Have you used expanded noun phrases, like "huge, icy raindrops"?'],[
 ['Why start a new line when a new character speaks?','So the reader can tell who is speaking',['To use more paper','Because speech must rhyme'],'A new line for each speaker keeps a conversation clear.'],
 ['Why use a fronted adverbial like "As the sky turned black,"?','It tells the reader when or how something happens',['It ends the sentence','It shows someone is speaking'],'Fronted adverbials set the scene at the start of a sentence.']]);
WR('w5persuade',[
 b('Persuasive writing tries to change someone\'s mind. Know your audience: here it is the council, so be polite and formal.',card('Dear Councillors,','I am writing to ask you to build a new park in our town.')),
 b('Give at least three reasons, each in its own paragraph. Use modal verbs like should, could and must.',card('<b>Firstly,</b> children <b>need</b> a safe place to play.','<b>Furthermore,</b> a park <b>could</b> bring wildlife back.')),
 b('Answer an argument against you. Relative clauses add detail.',card('<b>Some people say</b> a park costs too much. <b>However,</b> a park, <b>which lasts for years,</b> is good value.'))
],['Is it written to the council, in a polite, formal style?','Have you given at least three reasons, each in its own paragraph?','Have you answered one argument against you?','Have you used modal verbs like should, could or must?','Have you used a relative clause (which, who, where) or brackets for extra detail?','Do your paragraphs link with words like Firstly, Furthermore and Finally?'],[
 ['Why answer an argument against your idea?','It shows you have thought about it, so the reader trusts you more',['It makes your letter shorter','It changes your mind'],'Answering the other side makes your argument stronger.'],
 ['Why use modal verbs like "should" or "must"?','They show how strongly you feel',['They tell a story','They show something happened in the past'],'"Must" sounds certain; "could" shows possibility.']]);
WR('w5myth',[
 b('A myth is an ancient-style story that explains something in nature, often with gods or magical creatures.',C(['why the sea is salty','how the river got its voice'])),
 b('A model opening. Notice the relative clause and the brackets for extra detail.',card('Long ago, the river was silent. The goddess Mara, <b>who loved songs</b>, wept (<b>for she missed the music</b>).')),
 b('Build a problem or quest, then end by explaining the thing in nature.',card('<b>And that is why,</b> to this day, the river sings as it runs over the stones.'))
],['Does your myth explain something in nature?','Is there a god, spirit or magical creature?','Is there a problem or a quest in the middle?','Have you used a relative clause (who, which) or brackets for extra detail?','Do your paragraphs link, with words like Later or Meanwhile?','Does the ending explain "why, to this day..."?'],[
 ['Why does a myth end with "and that is why..."?','It explains the thing in nature the story is about',['To start a new story','Because myths are true'],'Myths were told to explain how things in nature came to be.'],
 ['Why use brackets in a sentence?','To add extra information that could be left out',['To show someone speaking','To end a paragraph'],'Brackets add parenthesis: extra detail the sentence still works without.']]);
WR('w6balance',[
 b('A balanced argument gives both sides fairly, then your conclusion. The title is often a question.',card('<b>Should zoos exist?</b>','Introduction: Zoos are places where wild animals are kept so people can see them.')),
 b('One paragraph for the arguments for, one for the arguments against. Use formal language and the passive voice.',card('<b>On one hand,</b> rare animals <b>are protected</b> by breeding programmes.','<b>On the other hand,</b> it <b>is argued</b> that cages are cruel; animals need space.')),
 b('Conclusion: weigh up both sides and give your view.',card('<b>In conclusion,</b> I believe good zoos should exist, but only if animals have room to roam.'))
],['Does it open with the question and a short introduction?','Have you given arguments for, in one paragraph?','Have you given arguments against, in another?','Is the language formal, with the passive voice, like "it is argued that"?','Have you used a range of punctuation: semicolons, colons and dashes?','Does your conclusion weigh up both sides and give your view?'],[
 ['Why does a balanced argument give both sides?','So the reader can judge fairly before reading your view',['To confuse the reader','Because one side is always wrong'],'Showing both sides is what makes it balanced and fair.'],
 ['Why use "it is argued that" instead of "I think"?','It sounds formal and impersonal',['It is shorter','It is about the past'],'The passive voice keeps a balanced argument formal and fair.']]);
WR('w6diary',[
 b('A diary is written in the first person (I, we) and the past tense, about your day and your feelings.',card('<b>Dear Diary,</b>','<b>Today I</b> helped Mother at the bath house in Aquae Sulis.')),
 b('Use real history facts to make it believable: Latin words, gods, villas, mosaics.',card('The hypocaust heated the floor so much that I wore wooden sandals. Father made an offering to the goddess Sulis Minerva.')),
 b('Diaries are chatty and show feelings. Vary your sentences. Some are short. Others are longer and add detail.',card('I was terrified. When the soldier marched past, his armour clanking, I hid behind a pillar!'))
],['Did you start with a date or Dear Diary?','Is it in the first person (I, we) and the past tense?','Have you described your feelings?','Have you used real facts about Roman Britain?','Have you varied your sentence openings and lengths?'],[
 ['Why is a diary written in the first person?','The writer is telling their own story',['It is about someone else','Diaries must be formal'],'"I" shows the reader the writer\'s own thoughts and feelings.'],
 ['Why include real Roman facts in your diary?','They make it believable and show what you know',['To make it shorter','Because diaries are reports'],'Facts like the hypocaust and Sulis Minerva bring Roman Britain to life.']]);

/* ======================= SHOW A GROWN-UP (a-show) ======================= */
const SH=(id,steps,intro,why)=>T.add(`K:a-show:${id}`,{y:yOf('a-show',id),lesson:beats([b(intro),...steps.map((s,i)=>b(`Step ${i+1}: ${s[0]}`,s[1]?C(s[1]):undefined))]),
 walk:()=>[...steps.map((s,i)=>b(`Step ${i+1}: ${s[0]}`)),rv('Now you are ready. Show a grown-up, and ask them for a tick!')],cue:steps[0][0],why:T.mcs(why)});
SH('t3sketch',[['Look closely at a real leaf: its shape, its veins, its edge.',['🍃 shape','veins','edge']],['Pencil: draw the outline lightly, then the veins. Press harder for dark shading.',['✏️ light','✏️ dark']],['Charcoal: make bold lines, then smudge with a finger for shadow.',['bold','smudge']],['Colour: look for the real colours. Layer light colours first, then darker ones.',['🟢','🟡','🟤']]],
 'Draw the same leaf three ways and see how each material changes it.',[['Why draw the same leaf three ways?','To see how each material gives a different look',['Because one drawing is never enough','To use up the paper'],'Pencil, charcoal and colour each make different marks.'],['How do you make a pencil line darker?','Press harder or go over it again',['Use a ruler','Draw faster'],'More pressure leaves more graphite.']]);
SH('t3sing',[['Listen to the song a few times.',['🎧']],['Learn one line at a time. Say the words, then sing them.',['line 1','line 2']],['Sing along with the recording, then without it.',['🎤']],['Stand tall and take a big breath before each line.',['🧍','🌬️']],['Sing it to a grown-up from memory.',['🌟']]],
 'Learn a song by heart, step by step.',[['Why learn a song one line at a time?','Small chunks are easier to remember',['So it is shorter','Because songs only have one line'],'Learning in chunks, then joining them, helps memory.'],['Why stand tall when you sing?','It gives your lungs room for breath',['It makes you taller','So you can see the words'],'Good posture helps you breathe and sing clearly.']]);
SH('t4poem',[['Choose a poem of at least 12 lines. Read it aloud and talk about what it means.',['📜']],['Learn one verse at a time: read it, cover it, say it, check it.',['read','cover','say','check']],['Add a new verse each day, and say the whole poem from the start.',['day 1','day 2','day 3']],['Practise expression: pause at commas and full stops, and change your voice for feelings.',[', pause','. stop']],['Perform it to a grown-up, looking at them as you speak.',['🌟']]],
 'Learn a poem by heart and perform it.',[['Why pause at full stops and commas?','It helps listeners follow the meaning',['To catch your breath only','Because poems have no meaning'],'Punctuation shows where ideas end, so pauses make it clear.'],['Why understand the poem before learning it?','Meaning helps you remember it and say it with feeling',['It makes it shorter','You do not need to'],'Knowing what it means helps the words stick and the expression fit.']]);
SH('t4compose',[['Use 4/4 time: four beats in every bar.',['4/4']],['Know your notes: a crotchet is 1 beat, a minim is 2, and two quavers make 1.',['♩ = 1','𝅗𝅥 = 2','♫ = 1']],['Write four bars. Make each bar add up to exactly 4 beats.',['♩ ♩ 𝅗𝅥','♫ ♫ ♩ ♩']],['Clap it, counting 1, 2, 3, 4 in your head.',['👏']],['Clap it to a grown-up and show them what you wrote.',['🌟']]],
 'Compose your own 4-bar rhythm.',[['Why must each bar of 4/4 add up to 4 beats?','The time signature says there are 4 beats in every bar',['So it looks tidy','Because there are 4 bars'],'The top number of 4/4 is the beats in each bar.'],['How many beats are two quavers worth?','1',['2','4'],'A quaver is half a beat, so two make one.']]);
SH('t4hand',[['Sit up, feet flat, and hold your pencil lightly between thumb and first finger.',['🧍','✏️']],['Choose a short poem and copy it line by line.',['📜']],['Join every letter with a flowing stroke.',['joined']],['Keep letters the same size, sitting on the line. Tall letters go up, tails go down.',['h k l','g y p']],['Check it: every letter joined, neat, and on the line.',['✓']]],
 'Copy a poem in your best joined handwriting.',[['Why do we join our letters?','It makes writing faster and more flowing',['It uses less ink','So nobody can read it'],'Joined writing flows, so you can write quicker and neater.'],['Why keep letters sitting on the line?','It makes writing easy to read',['It saves paper','So it looks bigger'],'Even letters on the line are clear for the reader.']]);
SH('t5paint',[['Choose an artist from the Art Gallery, like Van Gogh, Monet or Matisse.',['🖼️']],['Look closely: what colours do they use? What brush marks? What subjects?',['colours','brush marks','subject']],['Sketch your picture lightly first.',['✏️']],['Paint it in their style: swirly thick strokes for Van Gogh, soft dabs of light for Monet.',['🖌️']],['Show a grown-up and tell them which artist inspired you and how.',['🌟']]],
 'Paint a picture in the style of a famous artist.',[['Why study the artist\'s brush marks?','Brush marks are part of an artist\'s style',['To count the brushes','Because colour never matters'],'Van Gogh\'s thick swirls and Monet\'s soft dabs are how we recognise them.']]);
SH('t5field',[['Walk your street with a grown-up. Notice houses, trees, shops, crossings and post boxes.',['🏠','🌳','📮']],['Draw the shape of the road first, from above, like a bird.',['🐦 bird\'s-eye view']],['Add simple symbols for what you saw.',['■ house','● tree']],['Make a key that explains each symbol.',['key']],['Add a north arrow and a title.',['⬆️ N','title']]],
 'Make a map of your street, like a real geographer.',[['Why does a map need a key?','So people know what each symbol means',['To lock the map','To make it colourful'],'The key explains the symbols, like an OS map\'s legend.'],['Why do maps show places from above?','So everything can be shown in the right place',['Because birds made them','It is easier to colour'],'A bird\'s-eye view shows how places fit together.']]);
SH('t5hand',[['Choose a page from a book.',['📖']],['Set a timer for three minutes.',['⏱️ 3:00']],['Copy it in joined writing. Keep going, and keep it readable.',['joined']],['When the timer stops, count your words.',['🔢']],['Check: could someone else read every word? Try to beat your count next time.',['✓']]],
 'Write quickly AND neatly for three minutes.',[['Why practise writing quickly but neatly?','So you can write lots in tests and still be read',['Speed is all that matters','Neatness is all that matters'],'Fast writing is only useful if others can still read it.']]);
SH('t6perform',[['Choose a short famous speech or poem, and find out what it means.',['🎭']],['Learn it in sections, saying each section from memory.',['part 1','part 2']],['Mark the words to stress, and where to pause.',['stress','pause']],['Practise volume and pace: loud and slow for big moments, quieter for gentle ones.',['🔊','🔉']],['Perform it, standing tall and looking at your audience.',['🌟']]],
 'Perform a speech with expression.',[['Why look at your audience as you speak?','It holds their attention and makes you sound confident',['So you can read the words off them','It is not important'],'Eye contact keeps listeners with you.'],['Why speak slowly at important moments?','It gives the words weight and time to sink in',['To make it shorter','To hide mistakes'],'Pace and pauses make key words stand out.']]);
SH('t6sculpt',[['Look at Henry Moore and Barbara Hepworth: smooth, curving shapes, often with holes.',['🗿']],['Sketch two or three ideas from different sides.',['✏️']],['Shape the clay: roll and pinch it, or cut and fold card.',['clay','card']],['Carve or press a hole right through, and smooth the surface.',['○']],['Let it dry, then show a grown-up from every side.',['🌟']]],
 'Make a sculpture inspired by Moore or Hepworth.',[['Why did Barbara Hepworth put holes in her sculptures?','To let light and space become part of the shape',['To save clay','So they were lighter to carry'],'Hepworth pierced her forms so the space inside mattered as much as the solid.'],['Why sketch a sculpture from different sides?','Sculptures are seen from all round',['Sketching is faster than sculpting','Only the front matters'],'A sculpture is 3-D, so plan every side.']]);
SH('t6music',[['Choose a piece you can sing or play.',['🎹','🎤']],['Practise slowly in small sections, then join them.',['slow','join']],['Keep a steady beat. Try it with a metronome.',['⏱️']],['Add dynamics: loud and quiet, as the music says.',['f','p']],['Perform it to a grown-up and take a bow.',['🙇']]],
 'Practise and perform a piece of music.',[['Why practise slowly first?','So you learn the right notes before speeding up',['Because slow music is better','To make it last longer'],'Slow practice builds accuracy; speed comes later.'],['What do dynamics tell you?','How loud or quiet to play',['How fast to play','Which instrument to use'],'Forte (f) means loud; piano (p) means quiet.']]);
SH('t6draw',[['Use a ruler to draw a line exactly 8 cm long.',['📏 8 cm']],['Put the protractor\'s centre on one end of the line, with its baseline along the line.',['📐']],['Count up from 0 on the scale that starts on your line, and mark 50°.',['50°']],['Draw a line from the end through your mark, and measure 6 cm along it.',['📏 6 cm']],['Join the two loose ends with a ruler to finish the triangle.',['△']]],
 'Draw a triangle to exact sizes with a ruler and protractor.',[['Why must the protractor\'s centre sit exactly on the end of the line?','The angle is measured from that point',['So it does not slip','It looks neater'],'The angle opens out from the corner, so the centre must be on it.'],['Why count from the 0 that sits on your line?','So you read the right scale and get 50°, not 130°',['Either 0 works','The scales are the same'],'Protractors have two scales; start from the 0 on your line.']]);
SH('t6hand',[['Write in your own fluent, joined style.',['joined']],['Keep the slant and size the same all the way through.',['/ / /']],['Choose when to print instead: labels, captions, forms.',['LABEL']],['Leave clear spaces between words.',['word  word']],['Read it back: is every word easy to read?',['✓']]],
 'Develop your own handwriting style.',[['When is it better to print than to join?','For labels and captions, so they are very clear',['For long stories','Never'],'Printed letters are clearest for short labels and forms.'],['Why keep the same slant all the way through?','It makes writing look even and easy to read',['It is faster to change','Slant shows feelings'],'A steady slant keeps handwriting tidy and readable.']]);
})();
