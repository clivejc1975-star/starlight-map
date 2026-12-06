/* Year 3 geography and history (NC 2014 KS2). */
(function(){
const EU=[['France','Paris'],['Spain','Madrid'],['Italy','Rome'],['Germany','Berlin'],['Portugal','Lisbon'],['Greece','Athens'],['Ireland','Dublin'],['Norway','Oslo'],['Sweden','Stockholm'],['Denmark','Copenhagen'],['Poland','Warsaw'],['Austria','Vienna'],['Belgium','Brussels'],['the Netherlands','Amsterdam'],['Switzerland','Bern'],['Finland','Helsinki'],['Hungary','Budapest'],['the Czech Republic','Prague']];
const capQ=EU.map(([c,k])=>['What is the capital city of '+c+'?',k,EU.filter(x=>x[1]!==k).map(x=>x[1])]);
const ctyQ=EU.map(([c,k])=>[k+' is the capital city of which country?',c,EU.filter(x=>x[0]!==c).map(x=>x[0])]);
ACAD.topic('a-geo',{id:'g3-europe',name:'Countries of Europe',y:3,skills:{
 g3cap:{name:'🏛️ European capitals',items:capQ},
 g3cty:{name:'🗺️ Which country?',items:ctyQ},
 g3euf:{name:'⛰️ Europe facts',items:[
  ['Which is the longest river in Europe?','the Volga',['the Thames','the Seine','the Shannon']],
  ['Which mountains run between France and Italy and through Switzerland?','the Alps',['the Pennines','the Andes','the Rockies']],
  ['Which sea lies between Europe and Africa?','the Mediterranean Sea',['the Red Sea','the Caspian Sea','the Dead Sea']],
  ['Which is the biggest country that is completely in Europe?','Ukraine',['Belgium','Ireland','Portugal']],
  ['Which tunnel joins England and France?','the Channel Tunnel',['the Severn Tunnel','the Suez Canal','the Panama Canal']],
  ['Which country is shaped like a boot?','Italy',['Spain','Norway','Poland']],
  ['Which country is famous for fjords?','Norway',['the Netherlands','Belgium','Hungary']],
  ['Which river flows through Paris?','the Seine',['the Thames','the Danube','the Tiber']],
  ['Which river flows through Vienna and Budapest?','the Danube',['the Seine','the Thames','the Shannon']],
  ['Which volcano is on the island of Sicily?','Mount Etna',['Ben Nevis','Mont Blanc','Snowdon']],
  ['What is the highest mountain in the Alps?','Mont Blanc',['Ben Nevis','Snowdon','Mount Etna']],
  ['Which country is very flat with many windmills and canals?','the Netherlands',['Switzerland','Norway','Austria']],
  ['Which ocean lies to the west of Europe?','the Atlantic Ocean',['the Pacific Ocean','the Indian Ocean','the Southern Ocean']]]}}});
ACAD.topic('a-geo',{id:'g3-uk',name:'Counties and cities of the UK',y:3,skills:{
 g3ukc:{name:'🏙️ UK cities',items:[
  ['Which city is the capital of Scotland?','Edinburgh',['Glasgow','Cardiff','Belfast']],
  ['Which city is the capital of Wales?','Cardiff',['Swansea','Edinburgh','Belfast']],
  ['Which city is the capital of Northern Ireland?','Belfast',['Dublin','Cardiff','Edinburgh']],
  ['Which is the biggest city in Scotland?','Glasgow',['Edinburgh','Aberdeen','Inverness']],
  ['Which city in Norfolk has a famous cathedral and castle?','Norwich',['York','Bath','Leeds']],
  ['Which city is famous for its university and punting on the River Cam?','Cambridge',['Oxford','Bristol','Leeds']],
  ['Which city is called the City of Dreaming Spires?','Oxford',['Cambridge','Manchester','Hull']],
  ['Which city had a Roman and a Viking past and is called Jorvik?','York',['Bath','Norwich','Belfast']],
  ['Which city is named after its Roman baths?','Bath',['York','Chester','Leeds']],
  ['Which city is the second biggest in England?','Birmingham',['Norwich','Bath','Exeter']],
  ['Which city is on the River Mersey?','Liverpool',['Leeds','Bristol','Norwich']],
  ['Which city has the Clifton Suspension Bridge?','Bristol',['Leeds','Norwich','York']],
  ['Which city is the capital of the whole United Kingdom?','London',['Birmingham','Edinburgh','Manchester']]]},
 g3cou:{name:'🌾 Counties',items:[
  ['Bury St Edmunds is in which county?','Suffolk',['Kent','Devon','Cornwall']],
  ['Norwich is in which county?','Norfolk',['Suffolk','Essex','Kent']],
  ['Ipswich is in which county?','Suffolk',['Norfolk','Devon','Cumbria']],
  ['Which county is at the far south-west tip of England?','Cornwall',['Kent','Norfolk','Yorkshire']],
  ['Which county is called the Garden of England?','Kent',['Cornwall','Cumbria','Essex']],
  ['Which is the biggest county in England?','North Yorkshire',['Rutland','Norfolk','Kent']],
  ['Which county is home to the city of Lincoln?','Lincolnshire',['Devon','Kent','Cornwall']],
  ['The Lake District is in which county?','Cumbria',['Kent','Suffolk','Essex']],
  ['Which county has the Norfolk Broads?','Norfolk',['Cornwall','Cumbria','Kent']],
  ['Which county lies just south of Suffolk?','Essex',['Norfolk','Cornwall','Cumbria']],
  ['Cambridge is in which county?','Cambridgeshire',['Oxfordshire','Kent','Cornwall']],
  ['Exeter is in which county?','Devon',['Norfolk','Essex','Cumbria']],
  ['What is a county?','an area of a country with its own local council',['a type of mountain','a small river','a capital city']]]}}});
ACAD.topic('a-geo',{id:'g3-earth',name:'Compass and the globe',y:3,skills:{
 g3cmp:{name:'🧭 Eight-point compass',items:[
  ['What is halfway between north and east?','north-east',['south-west','north-west','south-east']],
  ['What is halfway between south and west?','south-west',['north-east','south-east','north-west']],
  ['What is halfway between north and west?','north-west',['south-east','north-east','south-west']],
  ['What is halfway between south and east?','south-east',['north-west','south-west','north-east']],
  ['What is the opposite of north-east?','south-west',['north-west','south-east','east']],
  ['What is the opposite of north-west?','south-east',['south-west','north-east','west']],
  ['What is the opposite of west?','east',['north','south','north-west']],
  ['Facing north, you turn a quarter turn clockwise. Which way do you face?','east',['west','south','north-west']],
  ['Facing east, you turn a half turn. Which way do you face?','west',['north','south','east']],
  ['Facing south, you turn a quarter turn clockwise. Which way do you face?','west',['east','north','south-east']],
  ['Facing north, you turn an eighth of a turn clockwise. Which way do you face?','north-east',['north-west','east','south']],
  ['Scotland is in which direction from England?','north',['south','east','west']],
  ['France is in which direction from England?','south',['north','west','north-west']],
  ['Wales is in which direction from England?','west',['east','north-east','south-east']]]},
 g3glb:{name:'🌍 Equator and hemispheres',items:[
  ['What is the imaginary line around the middle of the Earth?','the equator',['the North Pole','the Prime Meridian','the Arctic Circle']],
  ['The half of the Earth north of the equator is called...','the Northern Hemisphere',['the Southern Hemisphere','the Tropics','the Arctic']],
  ['Is the UK in the Northern or Southern Hemisphere?','the Northern Hemisphere',['the Southern Hemisphere','on the equator','in the Tropics']],
  ['Is Australia in the Northern or Southern Hemisphere?','the Southern Hemisphere',['the Northern Hemisphere','on the Prime Meridian','in the Arctic']],
  ['Which line passes through Greenwich in London?','the Prime Meridian',['the equator','the Tropic of Cancer','the Arctic Circle']],
  ['Lines that go across a globe, east to west, are lines of...','latitude',['longitude','attitude','altitude']],
  ['Lines that run from pole to pole are lines of...','longitude',['latitude','equators','tropics']],
  ['Which tropic is north of the equator?','the Tropic of Cancer',['the Tropic of Capricorn','the Antarctic Circle','the Prime Meridian']],
  ['Which tropic is south of the equator?','the Tropic of Capricorn',['the Tropic of Cancer','the Arctic Circle','the Prime Meridian']],
  ['What is the weather usually like near the equator?','hot all year',['freezing all year','snowy every winter','cold and dark']],
  ['When it is summer in the UK, what season is it in Australia?','winter',['summer','spring','autumn']],
  ['Which circle surrounds the North Pole region?','the Arctic Circle',['the Antarctic Circle','the equator','the Tropic of Capricorn']],
  ['How many hemispheres does the equator split the Earth into?','two',['three','four','six']]]}}});

ACAD.topic('a-his',{id:'h3-stone',name:'Stone Age to Iron Age',y:3,skills:{
 h3ord:{name:'⏳ Order the ages',items:[
  ['Which came first?','the Stone Age',['the Bronze Age','the Iron Age','the Roman invasion']],
  ['Which came after the Stone Age?','the Bronze Age',['the Iron Age','the Romans','the Vikings']],
  ['Which came after the Bronze Age?','the Iron Age',['the Stone Age','the Ice Age','the Victorians']],
  ['Who invaded Britain at the end of the Iron Age?','the Romans',['the Vikings','the Normans','the Victorians']],
  ['What are the three parts of the Stone Age?','Old, Middle and New Stone Age',['Bronze, Iron and Gold Age','Early, Late and Last','Ice, Fire and Water']],
  ['What is the Old Stone Age also called?','the Palaeolithic',['the Neolithic','the Mesolithic','the Victorian']],
  ['What is the New Stone Age also called?','the Neolithic',['the Palaeolithic','the Mesolithic','the Iron Age']],
  ['What is the Middle Stone Age also called?','the Mesolithic',['the Neolithic','the Palaeolithic','the Bronze Age']],
  ['When did farming begin in Britain?','in the New Stone Age',['in the Iron Age','in the Old Stone Age','in Roman times']],
  ['What does BC mean?','before Christ',['before cars','big castle','British crown']],
  ['Which is longer ago: 3000 BC or 500 BC?','3000 BC',['500 BC','they are the same','neither']],
  ['Bronze is made by mixing copper with...','tin',['iron','gold','silver']],
  ['Why were iron tools better than bronze tools?','iron is harder and iron ore is easier to find',['iron is softer','iron is gold coloured','iron floats']]]},
 h3life:{name:'🏹 Life long ago',items:[
  ['What did Old Stone Age people do for food?','hunted and gathered',['went to shops','grew wheat in big farms','fished with nets from boats only']],
  ['What were early Stone Age tools made from?','flint',['iron','plastic','bronze']],
  ['What is Skara Brae?','a Stone Age village in Orkney',['a Roman fort','a Viking ship','an Iron Age coin']],
  ['What is Stonehenge?','a Stone Age monument of huge stones',['a Roman town','a Viking village','a Victorian railway']],
  ['In which county is Stonehenge?','Wiltshire',['Norfolk','Kent','Cumbria']],
  ['What were Iron Age hilltop forts called?','hill forts',['castles','pyramids','skyscrapers']],
  ['What did Iron Age people live in?','roundhouses',['tower blocks','igloos','castles']],
  ['What were roundhouse roofs made of?','thatch',['glass','slate tiles','metal']],
  ['Which Iron Age queen of the Iceni fought the Romans?','Boudica',['Victoria','Elizabeth','Cleopatra']],
  ['The Iceni tribe lived in which part of Britain?','Norfolk and Suffolk',['Cornwall','Scotland','Wales']],
  ['What are flint mines near Thetford called?','Grimes Graves',['Stonehenge','Skara Brae','Hadrian\'s Wall']],
  ['Why did people build monuments like Stonehenge?','we think for ceremonies and the seasons',['as a shop','as a school','as a car park']],
  ['What did Iron Age people start to use for buying things?','coins',['credit cards','paper notes','shells only']]]}}});
})();
