/* audit 7 Dec 2026: fixes for the units in packet humanities-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:a-geo:g3cap g3cty g3euf g3ukc g3cou g3cmp g3glb g4riv g4mtn (Map Room fact banks).
   Every unit is replaced whole (T.fix) with:
   - a lesson that teaches every kind of question in the bank, shows a worked example on a case that is NOT in the bank,
     and ends with a TAP she has to work out (by crossing out, or by using a rule from the lesson) whose answer no beat states;
   - a walk-through per question: a clue about THIS question (never the answer), the usual trap where there is one,
     then a [REVEAL] beat with the answer and the reason;
   - a cue per question (the hint strip): the same clue, never the answer;
   - understanding questions written for this unit (the old auto "which reason explains it?" items only tested word-matching);
   - the spoken explanation after a miss (bank item field 4) is the reason, not just "It's X.". */
(function(){const T=TEACH,b=T.b,esc=T.esc,strip=T.strip;
const C=T.v.chips;
const card=(...ls)=>`<div style="text-align:left;font-size:23px;line-height:1.45;max-width:780px">${ls.map(l=>`<div class="ts" style="margin:3px 0">${l}</div>`).join('')}</div>`;
const X=s=>`<span class="tv-x">${s}</span>`,OK=s=>`<span class="tv-ok">${s}</span>`;
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const fig=(k,p,fb)=>{try{if(window.PIC&&PIC.has&&PIC.has(k))return PIC.fig(k,p)}catch(e){}return fb||''};
/* speech: units and names a UK voice would misread */
const SP=s=>strip(s).replace(/Yr Wyddfa/g,'ur with-va').replace(/Scafell/g,'Scaw-fell').replace(/(\d) m\b/g,'$1 metres').replace(/(\d) km\b/g,'$1 kilometres').replace(/\bAD (\d+)/g,'A D $1');
const B=(t,h)=>b(t,h,{say:SP(t)});
const RV=(t,h)=>b(t,h,{say:SP(t),reveal:true});
/* the lesson's last beat: a question she works out herself */
const TAP=(text,q,right,wrong)=>{const o=shuf([right,...wrong]);return{text,say:SP(text+' '+q),html:`<div style="font-size:26px;font-weight:700">${esc(q)}</div>`,tap:{opts:o.map(esc),ans:o.indexOf(right),no:'Not that one. Use the steps you just learned.'}}};
const qOf=Q=>Q&&(Q.key||Q.say)||'';
/* D: {question: {c: clue for THIS question (no answer), t: the usual trap (optional, no answer), r: the reason (states the answer)}} */
const UNIT=(id,o)=>{const key='K:a-geo:'+id,D=o.items;
 const because={};for(const q in D)because[q]=D[q].r;
 const L=LK.LANDS['a-geo'];(L&&L.BANK&&L.BANK[id]||[]).forEach(it=>{const d=D[it[0]];if(d)it[4]=d.r});
 const walk=Q=>{const q=qOf(Q),a=T.A(Q),d=D[q];
  if(!d)return[B(o.method),RV(`So the answer is ${a}.`)];
  const out=[B(d.c)];const x=o.extra&&o.extra(Q,d);if(x)out.push(B(x));if(d.t)out.push(B(d.t));
  out.push(RV(`So the answer is ${a}. ${d.r}`));return out};
 T.fix(key,{lesson:o.lesson,walk,cue:Q=>{const d=D[qOf(Q)];return d?d.c:o.method},because,why:T.mcs(o.why)})};

/* ======================= European capitals and countries ======================= */
const EU=[['France','Paris'],['Spain','Madrid'],['Italy','Rome'],['Germany','Berlin'],['Portugal','Lisbon'],['Greece','Athens'],['Ireland','Dublin'],['Norway','Oslo'],['Sweden','Stockholm'],['Denmark','Copenhagen'],['Poland','Warsaw'],['Austria','Vienna'],['Belgium','Brussels'],['the Netherlands','Amsterdam'],['Switzerland','Bern'],['Finland','Helsinki'],['Hungary','Budapest'],['the Czech Republic','Prague']];
const CAP={},CTY={};EU.forEach(([c,k])=>{CAP[c]=k;CTY[k]=c});
const ANCH=['France','Spain','Italy','Germany'];                       /* stated in the lesson: used to cross out */
const HOOKED=['Portugal','Greece','Belgium','Hungary','Switzerland'];    /* taught by a hook in the lesson */
const FREE=EU.map(x=>x[0]).filter(c=>!ANCH.includes(c)&&!HOOKED.includes(c)); /* never stated: the lesson TAP is one of these */
const pickFree=c=>FREE.includes(c)?c:FREE[Math.floor(Math.random()*FREE.length)];

UNIT('g3cap',{method:'Cross out the capitals you know belong to other countries.',
 lesson:ex=>{const m=/capital city of (.+)\?/.exec(qOf(ex));const c=pickFree(m&&m[1]);
  return[
  B('A capital city is a country\'s most important city. The government usually meets there. Start with four big ones: Paris is the capital of France, Madrid of Spain, Rome of Italy and Berlin of Germany.',C(['France → Paris','Spain → Madrid','Italy → Rome','Germany → Berlin'])),
  B('Memory hooks help. Portugal begins with "port", and its capital, Lisbon, is a big port. Athens is named after Athena, a goddess of the ancient Greeks: it is the capital of Greece. Brussels sprouts are named after Brussels, the capital of Belgium.',C(['Portugal → Lisbon, a port','Greece → Athens (Athena)','Belgium → Brussels (sprouts)'])),
  B('Budapest, the capital of Hungary, grew from two towns, Buda and Pest, on each side of the River Danube. And a capital is not always the biggest city: Zurich is the biggest city in Switzerland, but the government meets in Bern, the city with a bear on its flag.',C(['Hungary → Buda + Pest','Switzerland → Bern 🐻'])),
  B('Stuck? Cross out the capitals you know belong to other countries. Example: what is the capital of Croatia: Paris, Rome or Zagreb?',card('Capital of Croatia?',`${X('Paris')} is the capital of France. ${X('Rome')} is the capital of Italy.`,`${OK('Zagreb')} is left, so Zagreb is the capital of Croatia. ✓`)),
  TAP('Your turn. You have not learned this one yet, so cross out the capitals you know.',`What is the capital city of ${c}?`,CAP[c],shuf(ANCH.map(x=>CAP[x])).slice(0,3))]},
 extra:(Q,d)=>{const a=T.A(Q),m=/capital city of (.+)\?/.exec(qOf(Q));const w=(Q.hear||[]).find(x=>x!==a&&CTY[x]);return m&&w?`Cross out what you know: ${w} is the capital of ${CTY[w]}, not of ${m[1]}.`:''},
 items:{
 'What is the capital city of France?':{c:'France\'s capital stands on the River Seine and is home to the Eiffel Tower.',r:'Paris, home of the Eiffel Tower, is the capital of France. It stands on the River Seine.'},
 'What is the capital city of Spain?':{c:'Spain\'s capital sits right in the middle of the country.',r:'Madrid sits in the very middle of Spain, like a heart, and is its capital.'},
 'What is the capital city of Italy?':{c:'Italy\'s capital is home to the Colosseum, built long ago by the ancient Romans.',r:'Rome, home of the Colosseum, is the capital of Italy. The ancient Romans were named after their city.'},
 'What is the capital city of Germany?':{c:'Germany\'s capital is also its biggest city. Long ago a wall split this city in two.',t:'Careful: Bern also begins with B, E, R, but Bern is in Switzerland.',r:'Berlin is Germany\'s capital and its biggest city. The Berlin Wall split the city in two until 1989.'},
 'What is the capital city of Portugal?':{c:'Portugal begins with "port": its capital is a big port on the Atlantic coast.',r:'Lisbon is a big port on Portugal\'s Atlantic coast, and it is Portugal\'s capital.'},
 'What is the capital city of Greece?':{c:'Greece\'s capital is named after Athena, a goddess of the ancient Greeks.',r:'Athens is named after the goddess Athena, and it is the capital of Greece.'},
 'What is the capital city of Ireland?':{c:'Ireland\'s capital stands on the River Liffey, on the east coast of the island.',r:'Dublin, on the River Liffey, is the capital of Ireland.'},
 'What is the capital city of Norway?':{c:'Norway is the land of fjords: its capital sits at the top of a long fjord.',r:'Oslo sits at the top of a long fjord and is Norway\'s capital.'},
 'What is the capital city of Sweden?':{c:'Sweden\'s capital is built on fourteen islands.',r:'Stockholm, built on fourteen islands, is the capital of Sweden.'},
 'What is the capital city of Denmark?':{c:'Denmark\'s capital is home to the famous Little Mermaid statue.',r:'Copenhagen, home of the Little Mermaid statue, is the capital of Denmark.'},
 'What is the capital city of Poland?':{c:'Poland\'s capital stands on the River Vistula, Poland\'s longest river.',r:'Warsaw, on the River Vistula, is the capital of Poland.'},
 'What is the capital city of Austria?':{c:'Austria\'s capital is on the River Danube. The composer Mozart lived and worked there.',r:'Vienna, on the River Danube, is Austria\'s capital. Mozart lived and worked there.'},
 'What is the capital city of Belgium?':{c:'Belgium\'s capital gave its name to a little green vegetable: the sprout.',r:'Brussels is Belgium\'s capital. Hook: Brussels sprouts are named after it.'},
 'What is the capital city of the Netherlands?':{c:'The capital of the Netherlands is famous for its canals.',t:'Careful: the government meets in The Hague, but The Hague is not the capital.',r:'Amsterdam, the city of canals, is the capital of the Netherlands, even though the government meets in The Hague.'},
 'What is the capital city of Switzerland?':{c:'Switzerland\'s capital has a bear on its flag.',t:'Careful: Zurich is the biggest Swiss city, but it is not the capital.',r:'Bern is the capital of Switzerland: the government meets there, even though Zurich and Geneva are bigger. A bear is the symbol of Bern.'},
 'What is the capital city of Finland?':{c:'Finland\'s capital is a port on the Baltic Sea, and its name begins with H.',r:'Helsinki, a port on the Baltic Sea, is the capital of Finland.'},
 'What is the capital city of Hungary?':{c:'Hungary\'s capital grew from two towns on either side of the River Danube. Its name joins their two names together.',r:'Budapest is the capital of Hungary. It grew from two towns, Buda and Pest, on either side of the River Danube.'},
 'What is the capital city of the Czech Republic?':{c:'The Czech Republic\'s capital has a famous castle and the old stone Charles Bridge.',r:'Prague, with its castle and Charles Bridge, is the capital of the Czech Republic.'}},
 why:[
 ['Ben has never heard of Bern. Which is the best way to work out the capital of Switzerland?','Cross out the capitals he knows belong to other countries',['Pick the longest name','Always pick the first answer'],'Crossing out the ones you know (elimination) leaves the right one.'],
 ['Zurich is the biggest city in Switzerland. Why is Bern the capital?','The government meets in Bern',['The capital is always the biggest city','Bern is by the sea'],'A capital is where the government meets. It is not always the biggest city, and Switzerland has no sea coast at all.'],
 ['Which hook helps you remember the capital of Portugal?','Portugal begins with "port", and Lisbon is a big port',['Lisbon and Portugal have the same number of letters','Lisbon is the coldest city in Europe'],'Lisbon is a big port on the Atlantic, and Portugal begins with "port". (Lisbon has 6 letters and Portugal has 8.)'],
 ['Berlin and Bern both begin with B, E, R. Which clue tells you Berlin is the capital of Germany?','Berlin is Germany\'s biggest city, once split in two by a wall',['Berlin has a bear on its flag','Berlin is in the mountains of Switzerland'],'The Berlin Wall split Germany\'s biggest city. The bear and the Swiss mountains belong to Bern.']]});

UNIT('g3cty',{method:'Cross out the countries whose capitals you already know.',
 lesson:ex=>{const m=/^(.+) is the capital city/.exec(qOf(ex));const c=pickFree(m&&CTY[m[1]]);
  return[
  B('Turn it round. "Paris is the capital of which country?" asks about the same pair as "What is the capital of France?". If you know the pair, you can answer it from either end.',C(['Paris ↔ France','Madrid ↔ Spain','Rome ↔ Italy','Berlin ↔ Germany'])),
  B('Hooks work both ways. Athens is named after Athena, a goddess of the ancient Greeks, and Athens is the capital of Greece. Lisbon is a big port, and Portugal begins with "port".',C(['Athens → Athena → Greece','Lisbon, a port → Portugal'])),
  B('More hooks: Brussels and Belgium both begin with B. Budapest grew from two towns, Buda and Pest: it is the capital of Hungary. Bern has a bear on its flag: it is the capital of Switzerland.',C(['Brussels → Belgium','Budapest → Hungary','Bern 🐻 → Switzerland'])),
  B('Stuck? Cross out the countries whose capitals you already know. Example: Zagreb is the capital of which country: France, Italy or Croatia?',card('Zagreb is the capital of...',`${X('France')} has Paris. ${X('Italy')} has Rome.`,`${OK('Croatia')} is left, so Zagreb is the capital of Croatia. ✓`)),
  TAP('Your turn. You have not learned this one yet, so cross out the countries whose capitals you know.',`${CAP[c]} is the capital city of which country?`,c,shuf(ANCH.slice()).slice(0,3))]},
 extra:(Q,d)=>{const a=T.A(Q),m=/^(.+) is the capital city/.exec(qOf(Q));const w=(Q.hear||[]).find(x=>x!==a&&CAP[x]);return m&&w?`Cross out what you know: the capital of ${w} is ${CAP[w]}, not ${m[1]}.`:''},
 items:{
 'Paris is the capital city of which country?':{c:'Paris is home to the Eiffel Tower, and the people there speak French.',r:'Paris, home of the Eiffel Tower, is the capital of France.'},
 'Madrid is the capital city of which country?':{c:'Madrid sits right in the middle of a big, sunny country next to Portugal.',r:'Madrid is in the very middle of Spain and is its capital.'},
 'Rome is the capital city of which country?':{c:'Rome has the Colosseum, and its country is shaped like a boot.',r:'Rome, city of the Colosseum, is the capital of Italy, the boot-shaped country.'},
 'Berlin is the capital city of which country?':{c:'Berlin is the biggest city of its country, and the people there speak German.',r:'Berlin is Germany\'s capital and its biggest city.'},
 'Lisbon is the capital city of which country?':{c:'Lisbon is a big port. Which country\'s name begins with "port"?',r:'Lisbon is a port on the Atlantic coast of Portugal, and it is Portugal\'s capital.'},
 'Athens is the capital city of which country?':{c:'Athens is named after Athena, a goddess of the ancient Greeks.',r:'Athens is named after Athena, a goddess of the ancient Greeks, and it is the capital of Greece.'},
 'Dublin is the capital city of which country?':{c:'Dublin is on the River Liffey, on an island to the west of Great Britain.',r:'Dublin, on the River Liffey, is the capital of Ireland.'},
 'Oslo is the capital city of which country?':{c:'Oslo sits at the top of a long fjord. Which country is famous for fjords?',r:'Oslo sits at the top of a long fjord in Norway, the land of fjords, and it is Norway\'s capital.'},
 'Stockholm is the capital city of which country?':{c:'Stockholm is built on fourteen islands, in a country between Norway and Finland.',r:'Stockholm, built on fourteen islands, is the capital of Sweden.'},
 'Copenhagen is the capital city of which country?':{c:'Copenhagen is home to the Little Mermaid statue, in the country where Lego was invented.',r:'Copenhagen, home of the Little Mermaid statue, is the capital of Denmark.'},
 'Warsaw is the capital city of which country?':{c:'Warsaw is on the River Vistula. Its country lies east of Germany, on the Baltic Sea coast.',r:'Warsaw, on the River Vistula, is the capital of Poland.'},
 'Vienna is the capital city of which country?':{c:'Vienna is on the River Danube, and Mozart lived and worked there. Its country\'s name begins with A.',r:'Vienna is the capital of Austria. Mozart lived and worked there.'},
 'Brussels is the capital city of which country?':{c:'Brussels sprouts are named after this city. Its country\'s name begins with B, like Brussels.',r:'Brussels is the capital of Belgium. Hook: Brussels and Belgium both begin with B.'},
 'Amsterdam is the capital city of which country?':{c:'Amsterdam is the city of canals, in a flat, low country famous for windmills.',r:'Amsterdam, the city of canals, is the capital of the Netherlands.'},
 'Bern is the capital city of which country?':{c:'Bern has a bear on its flag. Its country is full of mountains and lakes, and its biggest city is Zurich.',r:'Bern is the capital of Switzerland: the government meets there. A bear is the symbol of Bern.'},
 'Helsinki is the capital city of which country?':{c:'Helsinki is a port on the Baltic Sea, in a country of thousands of lakes, east of Sweden.',r:'Helsinki, on the Baltic Sea, is the capital of Finland.'},
 'Budapest is the capital city of which country?':{c:'Budapest grew from two towns, Buda and Pest, on the River Danube. Its country\'s name begins with H.',r:'Budapest is the capital of Hungary. It grew from Buda and Pest, two towns on the Danube.'},
 'Prague is the capital city of which country?':{c:'Prague has a famous castle and the Charles Bridge. Its country is next to Germany, Poland and Austria.',r:'Prague, with its castle and Charles Bridge, is the capital of the Czech Republic.'}},
 why:[
 ['Why is "Paris is the capital of which country?" the same fact as "What is the capital of France?"','It is the same pair, turned round',['They are different facts','Paris is in two countries'],'Paris and France are one pair, a capital and its country. You can ask about the pair from either end.'],
 ['Lyon is a big city in France. Is Lyon the capital of France?','No: France has only one capital, and it is Paris',['Yes: every big city is a capital','Yes: Lyon is in France'],'Being in a country does not make a city its capital. Each country has one capital: France\'s is Paris.'],
 ['You do not know which country Oslo is the capital of. What is the best thing to do?','Cross out the countries whose capitals you already know',['Pick the country with the longest name','Pick the first country'],'Crossing out the ones you know leaves fewer to choose from, and often only the right one.'],
 ['Which clue tells you that Athens is in Greece?','It is named after Athena, a goddess of the ancient Greeks',['It begins with A','It is the biggest city in Europe'],'Athena was a goddess of the ancient Greeks, and her city, Athens, is the capital of Greece.']]});

/* ======================= Europe facts ======================= */
UNIT('g3euf',{method:'Use what you know to cross out the answers that belong somewhere else.',
 lesson:()=>[
  B('Rivers: the Volga, in Russia, is the longest river in Europe. Big cities often stand on a river: the Seine flows through Paris, the Danube through Vienna and Budapest, and the Thames through London.',C(['Volga: longest','Seine: Paris','Danube: Vienna, Budapest','Thames: London'])),
  B('Mountains: the Alps are Europe\'s great mountain range, running through France, Italy, Switzerland and Austria. Mont Blanc is the highest mountain in the Alps. Mount Etna is a volcano on the island of Sicily.',C(['Alps','Mont Blanc: top of the Alps','Etna: volcano, Sicily'])),
  B('Seas and oceans: the Atlantic Ocean lies to the west of Europe, and the Mediterranean Sea lies to the south, between Europe and Africa. Under the English Channel, the Channel Tunnel joins England and France.',C(['Atlantic: west','Mediterranean: south','Channel Tunnel: England ↔ France'])),
  B('Countries: Italy is shaped like a boot. Norway has fjords, long sea inlets carved by glaciers. The Netherlands is flat, with windmills and canals. Russia is the biggest country, but most of it is in Asia, so the biggest country completely in Europe is Ukraine.',C(['Italy: boot','Norway: fjords','Netherlands: flat','Ukraine: biggest all in Europe'])),
  B('Stuck? Use what you know to cross out. Example: which river flows through Berlin: the Thames, the Seine or the Spree?',card('Which river flows through Berlin?',`${X('The Thames')} is London\'s river. ${X('The Seine')} is Paris\'s river.`,`${OK('The Spree')} is left, so the Spree flows through Berlin. ✓`)),
  TAP('Your turn. You have not learned this one yet, so cross out the rivers you know.','Which river flows through Rome?','the Tiber',['the Thames','the Seine','the Danube'])],
 items:{
 'Which is the longest river in Europe?':{c:'Think of the biggest country of all, Russia: Europe\'s longest river flows through it to the Caspian Sea.',t:'Careful: the Thames, the Seine and the Shannon are much shorter.',r:'The Volga, in Russia, is Europe\'s longest river. It is about 3,500 km long, far longer than the Thames, the Seine or the Shannon.'},
 'Which mountains run between France and Italy and through Switzerland?':{c:'These are Europe\'s great snowy mountains, with ski slopes in Switzerland and Austria.',t:'Careful: the Andes and the Rockies are in the Americas, and the Pennines are in England.',r:'The Alps run through France, Italy, Switzerland and Austria. They are Europe\'s great mountain range.'},
 'Which sea lies between Europe and Africa?':{c:'Look at a map: this warm sea has Europe along its north side and Africa along its south side.',t:'Careful: the Red Sea lies between Africa and Asia.',r:'The Mediterranean Sea lies between Europe and Africa.'},
 'Which is the biggest country that is completely in Europe?':{c:'Russia is bigger, but most of Russia is in Asia. Look for the biggest country that is all in Europe, east of Poland.',r:'Ukraine is the biggest country lying completely in Europe. Russia is bigger, but most of Russia is in Asia.'},
 'Which tunnel joins England and France?':{c:'A narrow strip of sea lies between England and France. The tunnel is named after that strip of sea.',t:'Careful: the Suez and Panama Canals are far away, and the Severn Tunnel goes under the River Severn.',r:'The Channel Tunnel runs under the English Channel, from Folkestone in Kent to near Calais in France.'},
 'Which country is shaped like a boot?':{c:'Look on a map for a long country with a heel and a toe, sticking out into the Mediterranean Sea.',r:'Italy is shaped like a boot, with a heel and a toe, about to kick the island of Sicily.'},
 'Which country is famous for fjords?':{c:'Fjords are long, deep sea inlets carved by glaciers. Look for a cold, mountainous country in the far north of Europe.',r:'Norway\'s coast is cut by fjords: long, deep sea inlets carved out by glaciers.'},
 'Which river flows through Paris?':{c:'Paris\'s river begins with S.',t:'Careful: the Thames is London\'s river.',r:'The Seine flows through the middle of Paris. The Thames is London\'s river.'},
 'Which river flows through Vienna and Budapest?':{c:'Vienna and Budapest stand on one long river that flows east across Europe to the Black Sea.',r:'The Danube flows through Vienna and Budapest on its way to the Black Sea.'},
 'Which volcano is on the island of Sicily?':{c:'Sicily is the island at the toe of Italy\'s boot. Its volcano is one of the most active in Europe.',t:'Careful: Ben Nevis and Snowdon are mountains in Britain, not volcanoes.',r:'Mount Etna, on Sicily, is one of Europe\'s most active volcanoes.'},
 'What is the highest mountain in the Alps?':{c:'This mountain\'s French name means "white mountain". It stands where France and Italy meet.',t:'Careful: Ben Nevis and Snowdon are in Britain, and Etna is a volcano on Sicily.',r:'Mont Blanc, the "white mountain", is the highest peak in the Alps, on the border of France and Italy.'},
 'Which country is very flat with many windmills and canals?':{c:'Look for a low, flat country by the North Sea, where windmills once pumped water off the land.',r:'Much of the Netherlands is flat and low, some of it below sea level, so windmills once pumped water off the land into canals.'},
 'Which ocean lies to the west of Europe?':{c:'Look west from Europe: this ocean lies between Europe and the Americas.',t:'Careful: the Pacific Ocean is on the far side of the Americas.',r:'The Atlantic Ocean lies to the west of Europe, between Europe and the Americas.'}},
 why:[
 ['Why does Norway have fjords?','Glaciers carved deep valleys that the sea filled',['People dug them for boats','Rivers in deserts made them'],'Fjords are deep valleys carved by glaciers, then flooded by the sea.'],
 ['Russia is bigger than Ukraine. Why is Ukraine called the biggest country completely in Europe?','Most of Russia is in Asia, not Europe',['Russia is an island','Ukraine is getting bigger'],'Russia stretches far into Asia, so Ukraine is the biggest country lying wholly in Europe.'],
 ['Why did the Netherlands need so many windmills?','Much of the land is low and flat, so windmills pumped water off it',['To make the wind blow','To keep the canals frozen'],'Windmills drove pumps that lifted water off the low land into canals and rivers.'],
 ['Which clue helps you find Italy on a map of Europe?','It is shaped like a boot',['It is the biggest country in Europe','It is in the far north'],'Italy\'s long shape, with a heel and a toe, looks like a boot.']]});

/* ======================= UK cities ======================= */
UNIT('g3ukc',{method:'Use the clues you learned: capitals, rivers, famous sights and history.',
 lesson:()=>[
  B('The UK has four countries, and each has a capital city: Edinburgh for Scotland, Cardiff for Wales, Belfast for Northern Ireland and London for England. London is also the capital of the whole UK.',C(['Scotland: Edinburgh','Wales: Cardiff','N. Ireland: Belfast','England and the UK: London'])),
  B('A capital is where the government meets. It is not always the biggest city: Glasgow is bigger than Edinburgh. In England, London is the biggest city and Birmingham is the second biggest.',C(['Glasgow: biggest in Scotland','Edinburgh: capital','Birmingham: 2nd in England'])),
  B('Rivers give clues: Liverpool is on the Mersey, London is on the Thames, and Cambridge is on the Cam, where people go punting.',C(['Mersey: Liverpool','Thames: London','Cam: Cambridge'])),
  B('Famous sights: Bristol has Brunel\'s Clifton Suspension Bridge. Oxford is the city of dreaming spires. Norwich, in Norfolk, has a Norman cathedral and castle.',C(['Bristol: bridge','Oxford: spires','Norwich: cathedral, castle'])),
  B('History gives clues too: Bath is named after the baths the Romans built there, and York was called Jorvik by the Vikings.',C(['Bath: Roman baths','York: Jorvik'])),
  B('Stuck? Cross out what you know. Example: which city is on the River Tyne: Liverpool, London or Newcastle?',card('Which city is on the River Tyne?',`${X('Liverpool')} is on the Mersey. ${X('London')} is on the Thames.`,`${OK('Newcastle')} is left: it is on the Tyne. ✓`)),
  TAP('Your turn. Cross out the capitals you know.','Which of these cities is NOT a capital city?','Manchester',['London','Cardiff','Belfast'])],
 items:{
 'Which city is the capital of Scotland?':{c:'Scotland\'s capital has a castle on a rock, and Scotland\'s government meets there.',t:'Careful: Glasgow is Scotland\'s biggest city, but it is not the capital.',r:'Edinburgh, with its castle on a rock, is Scotland\'s capital, even though Glasgow is bigger.'},
 'Which city is the capital of Wales?':{c:'The capital of Wales is by the sea in south Wales, and its name begins with C.',t:'Careful: Swansea is a Welsh city too, but it is not the capital.',r:'Cardiff, in south Wales, is the capital of Wales.'},
 'Which city is the capital of Northern Ireland?':{c:'Northern Ireland is part of the UK. Its capital begins with B.',t:'Careful: Dublin is the capital of Ireland, a different country.',r:'Belfast is the capital of Northern Ireland. Dublin is the capital of Ireland, a different country.'},
 'Which is the biggest city in Scotland?':{c:'Remember: the capital is not always the biggest city. Scotland\'s biggest city is in the west, on the River Clyde.',t:'Careful: Edinburgh is the capital, but it is not the biggest.',r:'Glasgow has more people than any other Scottish city, though Edinburgh is the capital.'},
 'Which city in Norfolk has a famous cathedral and castle?':{c:'Norfolk\'s city begins with the same three letters as Norfolk.',r:'Norwich is the city of Norfolk, with a Norman cathedral and castle. Hook: Norwich and Norfolk both begin with N, O, R.'},
 'Which city is famous for its university and punting on the River Cam?':{c:'The river\'s name, Cam, is also how this city\'s name begins.',t:'Careful: Oxford has a famous university too, but Oxford is on the Thames.',r:'Cambridge is famous for its university, and people go punting on the River Cam. Hook: Cambridge and the Cam begin the same way.'},
 'Which city is called the City of Dreaming Spires?':{c:'This city has the oldest university in England, with old college towers and spires.',r:'Oxford is the city of dreaming spires: the poet Matthew Arnold named it after its old college towers and spires.'},
 'Which city had a Roman past and was called Jorvik by the Vikings?':{c:'Say Jorvik slowly: Yor-vik. Which city\'s name sounds like the start of it?',r:'York was called Eboracum by the Romans and Jorvik by the Vikings.'},
 'Which city is named after its Roman baths?':{c:'Read the question again: the city has the same name as what the Romans built over its hot springs.',r:'Bath is named after the baths the Romans built over its hot springs.'},
 'Which city is the second biggest in England?':{c:'London is the biggest city in England. The next biggest is in the Midlands, in the middle of England.',r:'After London, Birmingham has more people than any other city in England.'},
 'Which city is on the River Mersey?':{c:'The Mersey flows into the sea in north-west England. Which city stands where it reaches the sea?',r:'Liverpool stands on the River Mersey, and ferries cross the Mersey there.'},
 'Which city has the Clifton Suspension Bridge?':{c:'The engineer Brunel designed this bridge over the Avon Gorge, in a big city in the south-west of England.',r:'The Clifton Suspension Bridge, designed by Brunel, crosses the Avon Gorge in Bristol.'},
 'Which city is the capital of the whole United Kingdom?':{c:'The capital of the whole UK is also the capital of England. Parliament meets there, beside the River Thames.',t:'Careful: Edinburgh is the capital of Scotland only.',r:'London is the capital of the whole UK, and of England. Parliament meets there.'}},
 why:[
 ['Glasgow is the biggest city in Scotland. Why is it not the capital?','The capital is where the government meets, and that is Edinburgh',['The biggest city is always the capital','Glasgow is in England'],'A capital is where the government meets. It is not always the biggest city.'],
 ['London is the capital of England. What else is it the capital of?','The whole United Kingdom',['Scotland','Wales'],'London is the capital of England and of the whole UK: Parliament meets there.'],
 ['Which clue helps you find the city on the River Cam?','Cambridge begins with "Cam", like the river',['Cambridge is in Scotland','Cambridge is the capital of England'],'The river and the city both begin with C, A, M, so they go together.'],
 ['Which clue tells you that Bath has a Roman past?','It is named after the baths the Romans built there',['It is a city in England','It is by the sea'],'The Romans built baths over the hot springs, and the city is named after them. Bath is not by the sea.']]});

/* ======================= Counties ======================= */
UNIT('g3cou',{method:'Use the county clues: names, the East Anglia hook, and the corners of England.',
 lesson:()=>[
  B('England is split into areas called counties, such as Kent, Devon and Norfolk. Many counties have their own county council, which looks after things like schools and roads.',C(['Kent','Devon','Norfolk','Suffolk'])),
  B('Many counties are named after their main town. Lincoln gives Lincolnshire: add "shire", an old word for county.',C(['Lincoln + shire','→ Lincolnshire'])),
  B('East Anglia hook: Norfolk was the land of the North folk, and Suffolk the land of the South folk. Norwich is in Norfolk. Ipswich and Bury St Edmunds are in Suffolk. Essex is just south of Suffolk.',C(['Norfolk: north','Suffolk: south','Essex: below Suffolk'])),
  B('Corners of England: Cornwall is at the south-west tip, with Devon, home of Exeter, next door. Kent, the Garden of England, is in the south-east. Cumbria, with the Lake District, is in the north-west.',C(['Cornwall: SW tip','Devon: Exeter','Kent: garden','Cumbria: lakes'])),
  B('Sizes: North Yorkshire is the biggest county in England. Tiny Rutland is one of the smallest.',C(['North Yorkshire: biggest','Rutland: tiny'])),
  B('Example: Bedford is in which county? Use the name: Bedford plus "shire" gives Bedfordshire.',C(['Bedford + shire','= Bedfordshire ✓'])),
  TAP('Your turn. Use the name rule.','Oxford is in which county?','Oxfordshire',['Kent','Devon','Norfolk'])],
 items:{
 'Bury St Edmunds is in which county?':{c:'Bury St Edmunds is in East Anglia, in the same county as Ipswich, just south of Norfolk.',r:'Bury St Edmunds is a market town in west Suffolk.'},
 'Norwich is in which county?':{c:'Norwich and its county both begin with the same three letters.',t:'Careful: Suffolk is the county to the south.',r:'Norwich is the county town of Norfolk, where the county council meets. Hook: Norwich and Norfolk both begin with N, O, R.'},
 'Ipswich is in which county?':{c:'Ipswich is in East Anglia, on the River Orwell, in the land of the South folk.',t:'Careful: Norfolk is the county to the north.',r:'Ipswich is the county town of Suffolk, on the River Orwell.'},
 'Which county is at the far south-west tip of England?':{c:'Look at the long point that sticks out at the bottom left of England, ending at Land\'s End.',r:'Cornwall is the long point at the south-west tip of England, ending at Land\'s End.'},
 'Which county is called the Garden of England?':{c:'This south-east county, close to France, is full of orchards and hop fields.',r:'Kent has so many orchards and hop fields that it is called the Garden of England.'},
 'Which is the biggest county in England?':{c:'Look in the north of England for a big county of moors and dales that stretches from the hills to the sea.',t:'Careful: Rutland is one of the smallest counties.',r:'North Yorkshire is the biggest county in England, far bigger than Kent or Norfolk. Tiny Rutland is one of the smallest.'},
 'Which county is home to the city of Lincoln?':{c:'Many counties are named after their main town: add "shire", an old word for county.',r:'Lincolnshire is named after its city: Lincoln plus "shire".'},
 'The Lake District is in which county?':{c:'The Lake District is in the north-west corner of England, next to Scotland.',r:'The Lake District, with England\'s highest mountains, is in Cumbria, in the north-west.'},
 'Which county has the Norfolk Broads?':{c:'Read the question again: the name of the Broads tells you the county.',r:'The Norfolk Broads are mostly in Norfolk, with a small part in Suffolk. They are lakes made from flooded old peat diggings.'},
 'Which county lies just south of Suffolk?':{c:'Look below Suffolk, across the River Stour, towards London.',t:'Careful: Norfolk is north of Suffolk, not south.',r:'Essex lies just south of Suffolk, across the River Stour.'},
 'Cambridge is in which county?':{c:'Many counties are named after their main town: add "shire", an old word for county.',t:'Careful: Oxfordshire is named after Oxford, a different city.',r:'Cambridge is in Cambridgeshire: the county is named after its city, Cambridge plus "shire".'},
 'Exeter is in which county?':{c:'Exeter is in the south-west of England, in the county next door to Cornwall.',r:'Exeter is the county town of Devon, in the south-west, next door to Cornwall.'},
 'What is a county?':{c:'Think of Kent or Devon: what kind of place are they?',r:'A county is one of the areas a country is split into, like Kent or Devon. Many counties have their own county council.'}},
 why:[
 ['Which hook helps you remember that Norfolk is north of Suffolk?','The names mean North folk and South folk',['Norfolk is in Scotland','They were named at random'],'The old names mean the north people and the south people of East Anglia.'],
 ['Why is Lincolnshire called Lincolnshire?','It is named after its main city, Lincoln, plus "shire"',['It is shaped like the letter L','It is the biggest county'],'Many counties are named after their main town. "Shire" is an old word for county.'],
 ['Why is Kent called the Garden of England?','It has lots of orchards and hop fields',['It is the smallest county','It has more rain than anywhere else'],'Kent\'s many orchards and hop farms gave it the name.'],
 ['Ipswich is in East Anglia, just south of Norfolk. Which hook helps you find its county?','Suffolk was the land of the South folk',['Ipswich and Suffolk rhyme','Suffolk is at the far south-west tip of England'],'Suffolk, the South folk, is the county just south of Norfolk. Cornwall is at the south-west tip.']]});

/* ======================= Compass ======================= */
const HALF={c:'Say north or south first, then east or west.',t:'Careful: we never say "east-north" or "west-south".'};
UNIT('g3cmp',{method:'Clockwise: north, east, south, west. Say north or south first.',
 lesson:()=>[
  B('Clockwise round the compass: north, east, south, west. Hook: Never Eat Shredded Wheat.',fig('compass4',{},C(['N','E','S','W']))),
  B('On a map, north is at the top, south at the bottom, east on the right and west on the left. Example: Land\'s End is at the bottom left of England, so it is in the south-west.',C(['top: north','bottom: south','right: east','left: west'])),
  B('Halfway between two main points: say north or south first, then east or west. Halfway between north and west is north-west.',C(['N + W → NW'])),
  B('Opposite directions: swap both parts. North swaps with south, and east swaps with west. Example: the opposite of south-east is north-west.',C(['S → N','E → W','SE ↔ NW'])),
  B('Turning clockwise: a quarter turn moves on one main point, like west to north. A half turn faces the opposite way, like north to south. An eighth of a turn goes halfway to the next main point, like east to south-east.',C(['¼: W → N','½: N → S','⅛: E → SE'])),
  TAP('Your turn. Swap both parts.','What is the opposite of south-west?','north-east',['south-east','north-west','west'])],
 items:{
 'What is halfway between north and east?':Object.assign({r:'North-east sits halfway between north and east. We always say north or south first.'},HALF),
 'What is halfway between south and west?':Object.assign({r:'South-west sits halfway between south and west. We always say north or south first.'},HALF),
 'What is halfway between north and west?':Object.assign({r:'North-west sits halfway between north and west. We always say north or south first.'},HALF),
 'What is halfway between south and east?':Object.assign({r:'South-east sits halfway between south and east. We always say north or south first.'},HALF),
 'What is the opposite of north-east?':{c:'For the opposite, swap both parts: north swaps with south, and east swaps with west.',t:'Careful: swap both parts, not just one.',r:'Swap both parts: north becomes south and east becomes west, so the opposite of north-east is south-west.'},
 'What is the opposite of north-west?':{c:'For the opposite, swap both parts: north swaps with south, and west swaps with east.',t:'Careful: swap both parts, not just one.',r:'Swap both parts: north becomes south and west becomes east, so the opposite of north-west is south-east.'},
 'What is the opposite of west?':{c:'The opposite is straight across the middle of the compass.',r:'East and west face each other across the compass, so the opposite of west is east.'},
 'Facing north, you turn a quarter turn clockwise. Which way do you face?':{c:'Clockwise order round the compass: N, E, S, W. A quarter turn moves on one main point from where you start.',r:'Clockwise goes north, east, south, west. A quarter turn from north moves one step on, to east.'},
 'Facing east, you turn a half turn. Which way do you face?':{c:'A half turn means you end up facing the opposite way.',r:'A half turn faces the opposite way, and the opposite of east is west.'},
 'Facing south, you turn a quarter turn clockwise. Which way do you face?':{c:'Clockwise order round the compass: N, E, S, W, then back to N. A quarter turn moves on one main point from where you start.',t:'Careful: clockwise is the way a clock\'s hands move.',r:'Clockwise goes north, east, south, west. A quarter turn from south moves one step on, to west.'},
 'Facing north, you turn an eighth of a turn clockwise. Which way do you face?':{c:'An eighth of a turn is half a quarter turn: it stops halfway to the next main point.',r:'An eighth of a turn goes halfway from north to east, so you face north-east.'},
 'Scotland is in which direction from England?':{c:'Find Scotland on the map: is it above or below England? Then remember which direction is at the top of a map.',r:'Scotland is at the top of Great Britain, above England on a map, so it is north of England.'},
 'France is in which direction from England?':{c:'Find France on the map, across the sea: is it above or below England? Then remember which direction is at the bottom of a map.',r:'France is across the English Channel, below England on a map, so it is south of England.'},
 'Wales is in which direction from England?':{c:'Find Wales on the map: is it on the left or the right of England? Then remember which direction is on the left of a map.',r:'Wales is on the left of England on a map, so it is to the west.'}},
 why:[
 ['Turning clockwise, which main point comes straight after north?','East',['South','West'],'Clockwise goes north, east, south, west, so east comes straight after north.'],
 ['How do you find the opposite of north-west?','Swap both parts: south-east',['Swap only the first part: south-west','Turn a quarter turn: north-east'],'Opposite means swapping north for south and west for east: south-east.'],
 ['Why do we say "north-east" and not "east-north"?','We always say north or south first',['East is more important than north','North-east is a different direction'],'The rule is: north or south comes first, then east or west.'],
 ['On a map, which way is north?','Towards the top',['Towards the bottom','Towards the left'],'Maps are usually drawn with north at the top, so up the map is north.']]});

/* ======================= Equator and hemispheres ======================= */
const geo=window.FGEO&&FGEO.world&&FGEO.world.c||{};
UNIT('g3glb',{method:'Find the equator first: is it above or below?',
 lesson:()=>[
  B('The equator is an imaginary line round the middle of the Earth. It cuts the Earth into two halves called hemispheres: "hemi" means half.',fig('map',{m:'world',lines:['equator'],names:false},C(['Northern Hemisphere','— equator —','Southern Hemisphere']))),
  B('The half north of the equator is the Northern Hemisphere. The half south of it is the Southern Hemisphere. To find a country\'s half, look on a globe: is it above or below the equator?',C(['above: Northern','below: Southern'])),
  B('Example: Egypt, in Africa, is above the equator on the globe, so Egypt is in the Northern Hemisphere.',geo.Egypt?fig('map',{m:'world',lines:['equator'],hl:['Egypt']}):C(['Egypt: above the equator','→ Northern Hemisphere'])),
  B('Lines across the globe, from east to west, are lines of latitude. Hook: "lat" is flat. Lines from the North Pole to the South Pole are lines of longitude: they run the long way, from top to bottom.',C(['latitude: across','longitude: pole to pole'])),
  B('The Prime Meridian is the line of 0 degrees longitude. It runs through Greenwich in London. "Prime" means first: the other lines of longitude are measured from it.',C(['Greenwich: 0°'])),
  B('Two tropics: the Tropic of Cancer is north of the equator and the Tropic of Capricorn is south of it. From the top of the map down, their names are in alphabetical order. Between them, near the equator, the Sun is high in the sky all year, so it is hot all year.',C(['Cancer: north','Capricorn: south','hot near the equator'])),
  B('Round the North Pole region is the Arctic Circle. Round the South Pole region is the Antarctic Circle.',C(['Arctic Circle: north','Antarctic Circle: south'])),
  B('The Earth is tilted. When the northern half leans towards the Sun, it has summer, and the southern half, leaning away, has winter. So the seasons in the two halves are opposite.',C(['north leans in: summer','south leans away: winter'])),
  TAP('Your turn. The UK is in the northern half and Australia is in the southern half.','When it is winter in the UK, what season is it in Australia?','summer',['winter','spring','autumn'])],
 items:{
 'What is the imaginary line around the middle of the Earth?':{c:'It is an imaginary line exactly halfway between the North Pole and the South Pole.',r:'The equator is an imaginary line round the middle of the Earth, halfway between the North and South Poles.'},
 'The half of the Earth north of the equator is called...':{c:'"Hemi" means half, and "sphere" means ball. Which half lies north of the equator?',r:'"Hemi" means half: the northern half of the Earth, above the equator, is the Northern Hemisphere.'},
 'Which part of the Earth is the UK in?':{c:'Find the UK on the globe. Is it above or below the equator?',r:'The UK is far north of the equator, so it is in the Northern Hemisphere.'},
 'Which part of the Earth is Australia in?':{c:'Find Australia on the globe. Is it above or below the equator?',r:'Australia lies south of the equator, so it is in the Southern Hemisphere.'},
 'Which line passes through Greenwich in London?':{c:'This line is 0 degrees longitude, the first line that all the others are measured from.',r:'The Prime Meridian, 0 degrees longitude, runs through the Royal Observatory at Greenwich.'},
 'Lines that go across a globe, east to west, are lines of...':{c:'Hook: lines going across lie flat, like the rungs of a ladder. Which word sounds like "flat"?',r:'Lines of latitude go across, like the rungs of a ladder. Hook: "lat" is flat.'},
 'Lines that run from pole to pole are lines of...':{c:'These lines run the long way round the globe, from the North Pole to the South Pole.',r:'Lines of longitude run the long way, from the North Pole to the South Pole. Hook: longitude, the long way.'},
 'Which tropic is north of the equator?':{c:'Look at the two tropics: from the top of the map down, their names are in alphabetical order.',r:'The Tropic of Cancer runs about 23 degrees north of the equator, through the Sahara and India. Cancer comes before Capricorn in the alphabet, and it is the one at the top.'},
 'Which tropic is south of the equator?':{c:'Look at the two tropics: from the top of the map down, their names are in alphabetical order. Which comes second?',r:'The Tropic of Capricorn runs about 23 degrees south of the equator, through Australia, southern Africa and South America.'},
 'What is the weather usually like near the equator?':{c:'Think about the Sun: near the equator it is high in the sky in every month of the year.',r:'Near the equator the Sun is high in the sky all year round, so it is hot all year.'},
 'When it is summer in the UK, what season is it in Australia?':{c:'The UK and Australia are in different halves of the Earth, and the two halves take turns to lean towards the Sun.',r:'When it is summer in the UK, it is winter in Australia. When the northern half leans towards the Sun, the southern half leans away, so the seasons are opposite.'},
 'Which circle surrounds the North Pole region?':{c:'Polar bears live inside this circle, in the far north.',t:'Careful: the circle round the South Pole has "Ant" at the start of its name.',r:'The Arctic Circle surrounds the North Pole region. The Antarctic Circle is round the South Pole.'},
 'How many hemispheres does the equator split the Earth into?':{c:'"Hemi" means half. How many halves make a whole?',r:'The equator cuts the Earth into two halves: the Northern and the Southern Hemisphere.'}},
 why:[
 ['Why are the seasons opposite in the UK and Australia?','The Earth is tilted, so one half leans towards the Sun while the other leans away',['Australia is closer to the Moon','The UK has more rain'],'The tilt means the two hemispheres take turns leaning towards the Sun.'],
 ['Why is it hot all year near the equator?','The Sun is high in the sky there all year round',['It is closer to the Moon','It never has clouds'],'Near the equator the Sun is high overhead in every season, so it stays hot.'],
 ['Why are the two halves of the Earth called hemispheres?','"Hemi" means half, and a sphere is a ball',['They were named after a scientist','They are shaped like a hem'],'A hemisphere is half of a sphere, so the equator splits the Earth into two hemispheres.'],
 ['What is the difference between lines of latitude and lines of longitude?','Latitude lines go across; longitude lines run from pole to pole',['Latitude lines are only in the sea','There is no difference'],'Hook: "lat" is flat, and lines of longitude run the long way, from the North Pole to the South Pole.']]});

/* ======================= Rivers ======================= */
UNIT('g4riv',{method:'Follow the river from its source in the hills down to its mouth at the sea.',
 lesson:()=>[
  B('A river begins at its source, often a spring high in the hills. It ends at its mouth, where it flows into the sea. Water always flows downhill, pulled by gravity, so a river runs from high ground down to the sea.',fig('riverQ',{mark:'source'},C(['source ⛰️','→','mouth 🌊']))),
  B('On the way, smaller rivers and streams called tributaries join it. Lower down, it swings in big bends called meanders across its floodplain: the flat land beside the river that is covered with water when the river floods.',fig('riverQ',{mark:'meander'},C(['tributary','meander','floodplain']))),
  B('Near the sea, the river widens into an estuary, where fresh river water mixes with the salty tide.',fig('riverQ',{mark:'estuary'},C(['estuary']))),
  B('Fast water, and the stones it carries, wear away the river\'s banks. This wearing away is called erosion. The river carries mud, sand and pebbles down to the sea.',C(['erosion: wearing away','mud, sand, pebbles'])),
  B('Big rivers: the Severn is the UK\'s longest river, and the Thames flows through London. The Nile in Africa and the Amazon in South America are the two longest rivers in the world. The Amazon flows through the South American rainforest.',C(['Severn: UK longest','Thames: London','Nile','Amazon'])),
  B('Example: a little stream runs down a hill and flows into the River Wye. What is the stream? It joins a bigger river, so it is a tributary of the Wye.',C(['stream → River Wye','= tributary ✓'])),
  TAP('Your turn. Use the river words.','Mia follows a river uphill until it bubbles out of the ground as a spring. Where is she?','at its source',['at its mouth','at a meander','at an estuary'])],
 items:{
 'Where does a river begin?':{c:'Think of where a river starts, often as a spring high in the hills.',t:'Careful: the mouth is the other end, at the sea.',r:'A river begins at its source, often a spring or a boggy patch high in the hills.'},
 'Where does a river meet the sea?':{c:'This end of the river is named after a part of your face that opens.',t:'Careful: the source is the other end, in the hills.',r:'A river ends at its mouth, where it flows out into the sea.'},
 'What is a smaller river that joins a bigger one called?':{c:'Small streams and rivers that flow into a bigger river have a special name. It begins with T.',r:'A tributary is a smaller river or stream that flows into a bigger one.'},
 'What is a big bend in a river called?':{c:'Lower down, a river swings from side to side in big loops. The word begins with M.',r:'A meander is a big bend or loop in a river. The water wears away the outside of each bend, so the loops grow.'},
 'What is the wide part where a river meets the tide?':{c:'Near the sea the river gets wide, and salty tide water mixes with the river water. The word begins with E.',r:'An estuary is the wide mouth of a river, where fresh river water mixes with the salty tide.'},
 'Which is the longest river in the UK?':{c:'The UK\'s longest river starts in the Welsh mountains and flows out into the Bristol Channel.',t:'Careful: the Thames is more famous, but it is a little shorter.',r:'The River Severn is about 354 km long, a little longer than the Thames, which is about 346 km.'},
 'Which river flows through London?':{c:'London\'s river flows past the Houses of Parliament and under Tower Bridge.',r:'The River Thames flows through the middle of London, past the Houses of Parliament.'},
 'Which is one of the two longest rivers in the world?':{c:'One of the two longest rivers flows north through Africa, past the pyramids of Egypt.',r:'The Nile, in Africa, and the Amazon, in South America, are the two longest rivers in the world.'},
 'Which great river flows through the South American rainforest?':{c:'This river shares its name with the biggest rainforest on Earth.',r:'The Amazon flows across South America through the Amazon rainforest, the biggest rainforest on Earth.'},
 'What is the land a river flows across and floods called?':{c:'Think of the flat land beside a river that gets covered in water when the river is too full.',r:'A floodplain is the flat land beside a river that gets covered with water when the river floods.'},
 'What do rivers carry down to the sea?':{c:'Think of what you find on the bottom of a river and on a muddy riverbank.',r:'Flowing water picks up mud, sand and pebbles and carries them downstream to the sea.'},
 'What wears away a river\'s banks?':{c:'Wearing away is called erosion. What in a river is moving and strong enough to wear away its banks?',r:'Fast-flowing water, and the stones it carries, wear away a river\'s banks. This wearing away is called erosion.'},
 'Which way does a river always flow?':{c:'Think of which way a ball rolls when you let go of it on a hill.',r:'Gravity pulls water downhill, so a river always flows from high ground to lower ground.'}},
 why:[
 ['Why does a river flow towards the sea?','Water flows downhill, and the sea is the lowest place',['The sea pulls rivers in','The wind blows the water there'],'Gravity pulls water downhill, all the way down to the sea.'],
 ['Why do meanders get bigger over time?','The water wears away the outside of each bend',['Fish push the banks outwards','Rain falls only on the bends'],'Water flows fastest round the outside of a bend, so it wears that bank away and the loop grows.'],
 ['Why is the water in an estuary a little salty?','The salty sea tide comes in and mixes with the river water',['Fish make it salty','All rivers are salty'],'In an estuary, salty sea water from the tide mixes with fresh river water.'],
 ['Why is a floodplain flat, with good soil for farming?','Each flood spreads a new layer of mud over it',['Farmers flatten it with rollers','Nothing ever grows there'],'Every flood leaves fresh mud (silt) on the land, building it up flat and making the soil rich for crops.']]});

/* ======================= Mountains, volcanoes, earthquakes ======================= */
UNIT('g4mtn',{method:'Use the mountain facts and the volcano and earthquake words from the lesson.',
 lesson:()=>[
  B('The highest mountain in the world is Mount Everest, about 8,849 m high, in the Himalayas in Asia.',C(['Everest 8,849 m','Himalayas'])),
  B('In the UK: Ben Nevis, in Scotland, is the highest of all, at 1,345 m. Snowdon, or Yr Wyddfa, is the highest in Wales, at 1,085 m. Scafell Pike, in the Lake District, is the highest in England, at 978 m. Hook: Ben is the big boss of Britain.',C(['Ben Nevis 1,345 m','Snowdon 1,085 m','Scafell Pike 978 m'])),
  B('A volcano: hot melted rock called magma rises from deep underground. It pours out of the crater, the opening at the top. Once it is out, we call it lava.',fig('volcano',{},C(['magma ⬆️','crater','lava']))),
  B('A volcano can be active (it has erupted recently and could erupt again), dormant (sleeping for a long time, but it could wake up) or extinct (finished for ever). In AD 79, Mount Vesuvius in Italy erupted and buried the Roman town of Pompeii.',C(['active','dormant','extinct','Vesuvius: Pompeii'])),
  B('The Earth\'s crust is broken into giant pieces called tectonic plates. When they push, pull or slide past each other, the ground shakes: an earthquake. An earthquake under the sea can push up a giant wave called a tsunami.',C(['plates move','earthquake','tsunami'])),
  B('Scientists measure how strong an earthquake is on a scale. The most famous is the Richter scale. The Beaufort scale is for wind, and Celsius is for temperature.',C(['earthquakes: Richter','wind: Beaufort','temperature: Celsius'])),
  B('Example: Arthur\'s Seat in Edinburgh is an old volcano. It last erupted millions of years ago and will never erupt again. So it is extinct.',C(['never again','= extinct ✓'])),
  TAP('Your turn. Use the three volcano words.','A volcano has not erupted for hundreds of years, but it could wake up one day. What kind of volcano is it?','dormant',['active','extinct','a crater'])],
 items:{
 'What is the highest mountain in the world?':{c:'The world\'s highest mountain is in the Himalayas, on the border of Nepal and China.',t:'Careful: Ben Nevis and Snowdon are only the highest in Britain.',r:'Mount Everest, in the Himalayas, is about 8,849 m high: the highest mountain on Earth.'},
 'What is the highest mountain in the UK?':{c:'The highest mountain in the whole UK is in Scotland. Hook: it is the big boss of Britain.',t:'Careful: Everest is not in the UK.',r:'Ben Nevis, in Scotland, is 1,345 m high: the highest mountain in the whole UK.'},
 'What is the highest mountain in Wales?':{c:'Wales\'s highest mountain is in north Wales. Its Welsh name is Yr Wyddfa.',r:'Snowdon, or Yr Wyddfa, is 1,085 m high: the highest mountain in Wales.'},
 'What is the highest mountain in England?':{c:'England\'s highest mountain is in the Lake District, in Cumbria.',t:'Careful: Ben Nevis is in Scotland, not England.',r:'Scafell Pike, in the Lake District, is 978 m high: the highest mountain in England.'},
 'In which mountain range is Everest?':{c:'Everest is in Asia, on the border of Nepal and China, in the world\'s highest mountain range.',t:'Careful: the Alps are in Europe and the Andes are in South America.',r:'Everest is in the Himalayas, on the border of Nepal and China.'},
 'What is the opening at the top of a volcano called?':{c:'It is the bowl-shaped hole at the top of the volcano, where the lava comes out.',r:'The crater is the bowl-shaped opening at the top of a volcano.'},
 'What is magma called once it pours out of a volcano?':{c:'Melted rock has one name under the ground and a different name once it comes out.',r:'Melted rock is called magma under the ground and lava once it pours out of a volcano.'},
 'A volcano that has erupted recently and could erupt again soon is called...':{c:'Remember the three volcano words: one means sleeping, one means finished for ever, and one means awake and working.',r:'Active means it has erupted recently and could erupt again. Dormant means sleeping, and extinct means finished.'},
 'Which Roman town was buried by Mount Vesuvius?':{c:'Mount Vesuvius is in southern Italy, near Naples. The town it buried in AD 79 was dug up much later, still full of things people left behind.',r:'In AD 79, Mount Vesuvius erupted and buried the Roman town of Pompeii in ash.'},
 'What are the giant moving pieces of the Earth\'s crust called?':{c:'The Earth\'s crust is cracked into giant pieces, like a cracked eggshell, and the pieces move very slowly.',r:'The Earth\'s crust is broken into huge pieces called tectonic plates, which move very slowly.'},
 'What causes most earthquakes?':{c:'Think about the giant pieces of the Earth\'s crust: what happens when they push or slide past each other?',r:'When tectonic plates push, pull or slide past each other, they jolt and the ground shakes.'},
 'Which famous scale was made to measure how strong earthquakes are?':{c:'The earthquake scale is named after the American scientist who made it in 1935.',t:'Careful: the Beaufort scale is for wind, not earthquakes.',r:'The Richter scale was made in 1935 to measure how strong earthquakes are. Scientists now use a newer scale that works in a similar way.'},
 'What is a giant sea wave caused by an earthquake?':{c:'An earthquake under the sea can shove the water up into a giant wave. Its name is a Japanese word meaning "harbour wave".',r:'An earthquake under the sea can push the water up into a giant wave called a tsunami.'}},
 why:[
 ['What is the difference between magma and lava?','Magma is underground; lava has come out',['Lava is cold','They are different rocks'],'It is the same melted rock: magma underground, lava once it erupts.'],
 ['What is the difference between a dormant and an extinct volcano?','A dormant one could erupt again; an extinct one never will',['A dormant one is always bigger','An extinct one is erupting now'],'Dormant means sleeping, so it could wake up. Extinct means finished for ever.'],
 ['Why do most earthquakes happen near the edges of tectonic plates?','That is where the plates push, pull or slide past each other',['The middle of a plate is too cold','The edges are always under the sea'],'Plates move against each other at their edges, so that is where the ground jolts and shakes.'],
 ['Ben Nevis is in Scotland. Why is it called the highest mountain in the UK, not just in Scotland?','It is higher than every mountain in England, Wales and Northern Ireland too',['Scotland is the biggest country in the UK','It is the oldest mountain in the world'],'At 1,345 m, Ben Nevis is higher than Snowdon, Scafell Pike and every other mountain in the UK.']]});
})();
