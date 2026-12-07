/* Geography + history picture wiring (geohis worker, 6 Dec 2026).
   Academy rooms a-geo (Y3-6) and a-his (Y3-6); palace rooms maproom and time (KS1).
   Needs lands/figs-geohis-extra.js (compass4, riverQ, volcanoQ, osGridQ, contours, scaleBar, ks1scene, planMap, birdsEye).
   Give-away rule: a map never prints the answer (dots unlabelled / highlight only), timelines hide ('?') any span or event whose
   name shares a word with one of the options on screen, and drop any event whose year is an option. Real images use a blank caption
   (credit only) so the caption never names the answer. */
(function(){
if(!window.PICW||!window.PIC)return;
const W=PICW,K=LK,F=(k,p)=>PIC.fig(k,p),has=k=>PIC.has(k);
const M=(m,p)=>F('map',Object.assign({m},p||{}));
const IMG=(k,fb)=>PIC.img(k,{cap:' '})||(typeof fb==='function'?fb():fb||'');
const txt=h=>String(h).replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
const optsOf=Q=>(Q.hear&&Q.hear.length?Q.hear:(Q.opts||[])).map(x=>txt(x)).filter(Boolean);
/* ---- give-away filter for timelines ---- */
const STOP=new Set('the a an of and in on at to by for with from is was were age ages king queen first great old new middle late early last about only who what which'.split(' '));
const words=s=>String(s).toLowerCase().replace(/[^a-z0-9' ]/g,' ').split(/\s+/).map(w=>w.replace(/'s$/,'').replace(/'/g,'')).filter(w=>w.length>=4&&!STOP.has(w)).map(w=>w.length>4?w.replace(/s$/,''):w);
const clash=(label,opts)=>{const lw=words(label);return opts.some(o=>{const ow=words(o);return lw.some(w=>ow.includes(w))})};
const yearIn=(y,opts)=>opts.some(o=>new RegExp('(^|\\D)'+Math.abs(y)+'(\\D|$)').test(o));
const TL=(set,Q,extra)=>{const o=optsOf(Q);const S=Object.assign({},set,extra||{});
 S.spans=(S.spans||[]).map(([a,b,l,c])=>[a,b,clash(l,o)?'?':l,c]);
 S.events=(S.events||[]).filter(([y])=>!yearIn(y,o)).map(([y,l])=>[y,clash(l,o)?'?':l]);
 if(S.title&&clash(S.title,o))S.title='Timeline';
 return F('timeline',S)};
/* ---- verified timelines (sources in src) ---- */
const T={
 pre:{from:-10000,to:200,title:'Britain: Middle Stone Age to the Romans (the Old Stone Age began far earlier, off this line)',
  spans:[[-9700,-4000,'Middle Stone Age'],[-4000,-2500,'New Stone Age'],[-2500,-800,'Bronze Age'],[-800,43,'Iron Age']],events:[[-3000,'Stonehenge begun'],[43,'Romans invade']],
  src:'Historic England prehistory timeline: Mesolithic 9700-4000 BC, Neolithic 4000-2500 BC, Bronze Age 2500-800 BC, Iron Age 800 BC-AD 43 (historicengland.org.uk); English Heritage: first Stonehenge c. 3000 BC'},
 rom:{from:-100,to:450,title:'Romans in Britain',spans:[[43,410,'Roman Britain']],events:[[-55,'Caesar lands'],[43,'Claudius invades'],[60,"Boudica's revolt"],[122,"Hadrian's Wall"],[410,'Roman rule ends']],
  src:'roman-britain.co.uk Roman Britain timeline: Caesar 55 BC, Claudian invasion AD 43, Boudica AD 60-61, Hadrian\'s Wall begun AD 122, end of Roman rule c. AD 410'},
 sax:{from:400,to:1100,title:'Anglo-Saxon England',spans:[[757,796,'Offa'],[871,899,'Alfred']],events:[[410,'Roman rule ends'],[597,'Augustine lands in Kent'],[731,"Bede's history"],[793,'Lindisfarne raided'],[1066,'Battle of Hastings']],
  src:'CSUN Timeline of Anglo-Saxon England (597 Augustine, 731 Bede, 793 Lindisfarne, Alfred 871-899, 1066); Britannica: Offa king of Mercia 757-796'},
 vik:{from:750,to:1100,title:'Vikings and Anglo-Saxons',spans:[[871,899,'Alfred'],[1016,1035,'Cnut']],events:[[793,'Lindisfarne raided'],[865,'Great Army lands'],[1066,'Battle of Hastings']],
  src:'CSUN Timeline of Anglo-Saxon England (793 Lindisfarne, Alfred 871-899, Cnut king 1016, 1066); Britannica: Great Heathen Army 865, Cnut died 1035'},
 grk:{from:-800,to:-300,title:'Ancient Greece',spans:[[-570,-490,'Pythagoras (c.)'],[-384,-322,'Aristotle'],[-356,-323,'Alexander the Great']],events:[[-776,'first Olympic Games'],[-508,'democracy begins in Athens'],[-432,'Parthenon finished']],
  src:'World History Encyclopedia Athens timeline (Cleisthenes c. 508 BC, Parthenon 447-432 BC, Aristotle 384-322 BC); Britannica: first recorded Olympic Games 776 BC, Pythagoras c. 570-c. 490 BC, Alexander 356-323 BC'},
 egy:{from:-3200,to:0,title:'Ancient Egypt',spans:[[-3100,-30,'rule of the pharaohs']],events:[[-2560,'Great Pyramid built'],[-1323,'Tutankhamun dies'],[-196,'Rosetta Stone carved'],[-30,'Cleopatra dies']],
  src:'World History Encyclopedia: Great Pyramid c. 2560 BC; Britannica: Egypt unified c. 3100 BC, Tutankhamun d. c. 1323 BC, Cleopatra d. 30 BC; British Museum: Rosetta Stone 196 BC'},
 crown:{from:1000,to:2030,title:'Kings and queens of England',spans:[[1485,1603,'Tudors'],[1603,1714,'Stuarts'],[1837,1901,'Victoria'],[1952,2022,'Elizabeth II']],events:[[1066,'Battle of Hastings'],[1215,'Magna Carta'],[1534,'Church of England'],[1649,'Charles I executed']],
  src:'royal.uk and Britannica: Tudors 1485-1603, Stuarts 1603-1714, Magna Carta 1215, Act of Supremacy 1534, Charles I executed 1649, Victoria 1837-1901, Elizabeth II 1952-2022'},
 parl:{from:1200,to:2030,title:'Parliament through time',spans:[[1642,1651,'Civil War']],events:[[1265,"de Montfort's Parliament"],[1605,'Gunpowder Plot'],[1689,'Bill of Rights'],[1721,'Walpole'],[1918,'some women vote']],
  src:'UK Parliament (parliament.uk) living heritage: Simon de Montfort 1265, Gunpowder Plot 1605, Civil War 1642-1651, Bill of Rights 1689, Walpole 1721, Representation of the People Act 1918'},
 ks1:{from:1600,to:2030,title:'Famous events',events:[[1666,'Great Fire of London'],[1903,'first aeroplane flight'],[1969,'first Moon landing']],
  src:'Museum of London: Great Fire 2-6 Sept 1666; Smithsonian: Wright Flyer 17 Dec 1903; NASA: Apollo 11 landed 20 July 1969'}};
/* bank wiring: rules [regex, Q=>html]; first match wins; fallback fb(Q) */
const bank=(land,id,rules,fb)=>W.lk(land,id,Q=>{const k=Q.key||Q.say||'';for(const [re,fn] of rules)if(re.test(k))return fn(Q);return fb?fb(Q):''});

/* ===================== GEOGRAPHY (a-geo) ===================== */
const EUC={France:'France',Spain:'Spain',Italy:'Italy',Germany:'Germany',Portugal:'Portugal',Greece:'Greece',Ireland:'Ireland',Norway:'Norway',Sweden:'Sweden',Denmark:'Denmark',Poland:'Poland',Austria:'Austria',Belgium:'Belgium','the Netherlands':'Netherlands',Switzerland:'Switzerland',Finland:'Finland',Hungary:'Hungary','the Czech Republic':'Czechia'};
const CAP={France:'Paris',Spain:'Madrid',Italy:'Rome',Germany:'Berlin',Portugal:'Lisbon',Greece:'Athens',Ireland:'Dublin',Norway:'Oslo',Sweden:'Stockholm',Denmark:'Copenhagen',Poland:'Warsaw',Austria:'Vienna',Belgium:'Brussels','the Netherlands':'Amsterdam',Switzerland:'Bern',Finland:'Helsinki',Hungary:'Budapest','the Czech Republic':'Prague'};
/* g3cap: country highlighted, its capital as an UNLABELLED dot */
W.lk('a-geo','g3cap',Q=>{const m=/capital city of (.+)\?/.exec(Q.key);const c=m&&m[1];if(!CAP[c])return '';return M('eu',{hl:[EUC[c]],dots:[CAP[c]],dotLabels:false,alt:'map of Europe'})});
/* g3cty: the city dot LABELLED, no country highlighted */
W.lk('a-geo','g3cty',Q=>{const m=/^(\S+) is the capital/.exec(Q.key);return m?M('eu',{dots:[m[1]],alt:'map of Europe'}):''});
const RIVS=['Volga','Danube','Seine','Rhine','Thames'];
const FOUR='The four countries in the answers are shaded.';
bank('a-geo','g3euf',[
 [/longest river/,()=>M('eu',{rivers:RIVS,cap:'Some of Europe\'s big rivers (blue)'})],
 [/mountains run between France/,()=>M('eu',{dots:['Alps'],dotLabels:false})],
 [/sea lies between Europe and Africa/,()=>M('eu',{})],
 [/biggest country that is completely/,()=>M('eu',{hl:['Ukraine','Belgium','Ireland','Portugal'],cap:FOUR})],
 [/tunnel joins England and France/,()=>M('eu',{hl:['United Kingdom','France']})],
 [/shaped like a boot/,()=>M('eu',{hl:['Italy','Spain','Norway','Poland'],cap:FOUR})],
 [/fjords/,()=>M('eu',{hl:['Norway','Netherlands','Belgium','Hungary'],cap:FOUR})],
 [/through Paris/,()=>M('eu',{dots:['Paris'],rivers:['Seine','Danube','Thames']})],
 [/Vienna and Budapest/,()=>M('eu',{dots:['Vienna','Budapest'],rivers:['Danube','Seine','Thames']})],
 [/Sicily/,()=>M('eu',{dots:['Mount Etna'],dotLabels:false})],
 [/highest mountain in the Alps/,()=>M('eu',{dots:['Mont Blanc'],dotLabels:false})],
 [/windmills/,()=>M('eu',{hl:['Netherlands','Switzerland','Norway','Austria'],cap:FOUR})],
 [/ocean lies to the west/,()=>M('eu',{})]]);
const UKD={Edinburgh:1,Cardiff:1,Belfast:1,Glasgow:1,Norwich:1,Cambridge:1,Oxford:1,York:1,Bath:1,Birmingham:1,Liverpool:1,Bristol:1,London:1};
/* g3ukc: the answer city as an unlabelled dot on the UK with its four countries tinted */
W.lk('a-geo','g3ukc',Q=>{const a=Q.hear&&Q.hear[Q.ans];if(!UKD[a])return '';const o={ukCountries:true,dots:[a],dotLabels:false,alt:'map of the United Kingdom'};if(a==='Norwich')o.hl=['Norfolk'];return M('uk',o)});
bank('a-geo','g3cou',[
 [/^Bury St Edmunds/,()=>M('uk',{hl:['Suffolk'],dots:['Bury St Edmunds']})],
 [/^Norwich/,()=>M('uk',{hl:['Norfolk'],dots:['Norwich']})],
 [/^Ipswich/,()=>M('uk',{hl:['Suffolk'],dots:['Ipswich']})],
 [/south-west tip/,()=>M('uk',{hl:['Cornwall']})],
 [/Garden of England/,()=>M('uk',{hl:['Kent']})],
 [/biggest county/,()=>M('uk',{hl:['North Yorkshire','Rutland','Norfolk','Kent'],cap:'The four counties in the answers are shaded.'})],
 [/Lincoln\?/,()=>M('uk',{hl:['Lincolnshire'],dots:['Lincoln']})],
 [/Lake District/,()=>M('uk',{hl:['Cumbria']})],
 [/Norfolk Broads/,()=>M('uk',{hl:['Norfolk']})],
 [/south of Suffolk/,()=>M('uk',{hl:['Suffolk'],cap:'Suffolk is shaded.'})],
 [/^Cambridge/,()=>M('uk',{hl:['Cambridgeshire'],dots:['Cambridge']})],
 [/^Exeter/,()=>M('uk',{hl:['Devon'],dots:['Exeter']})],
 [/What is a county/,()=>M('uk',{cap:'The thin lines show the counties and council areas of the UK.'})]]);
const FACE={north:'N','north-east':'NE',east:'E','south-east':'SE',south:'S','south-west':'SW',west:'W','north-west':'NW'};
bank('a-geo','g3cmp',[
 [/^Facing (\S+),/,Q=>F('compass4',{face:FACE[/^Facing (\S+),/.exec(Q.key)[1]]})],
 [/Scotland is in which direction|Wales is in which direction/,()=>M('uk',{ukCountries:true})],
 [/France is in which direction/,()=>M('eu',{hl:['United Kingdom','France']})]],()=>has('compass4')?F('compass4',{}):'');
bank('a-geo','g3glb',[
 [/imaginary line around the middle/,()=>M('world',{lines:['equator'],names:false})],
 [/half of the Earth north/,()=>M('world',{lines:['equator'],names:false})],
 [/the UK in\?/,()=>M('world',{lines:['equator'],hl:['United Kingdom']})],
 [/Australia in\?/,()=>M('world',{lines:['equator'],hl:['Australia']})],
 [/Greenwich/,()=>M('world',{lines:['equator','tropics','meridian'],names:false,dots:['Greenwich']})],
 [/across a globe|pole to pole/,()=>M('world',{lines:['latlon']})],
 [/Which tropic/,()=>M('world',{lines:['equator','tropics'],names:false,cap:'Solid line: the equator. Dashed lines: the two tropics.'})],
 [/weather usually like near the equator/,()=>M('world',{lines:['equator']})],
 [/summer in the UK/,()=>M('world',{lines:['equator'],hl:['United Kingdom','Australia']})],
 [/surrounds the North Pole/,()=>M('world',{lines:['equator','tropics','polar'],names:false})],
 [/How many hemispheres/,()=>M('world',{lines:['equator']})]]);
const RQ=mark=>has('riverQ')?F('riverQ',{mark}):'';
bank('a-geo','g4riv',[
 [/river begin/,()=>RQ('source')],[/meet the sea/,()=>RQ('mouth')],[/smaller river that joins/,()=>RQ('tributary')],[/big bend/,()=>RQ('meander')],
 [/wide part where a river meets/,()=>RQ('estuary')],[/floods called/,()=>RQ('floodplain')],
 [/longest river in the UK/,()=>M('uk',{rivers:['Thames','Severn','Trent'],ukCountries:true,cap:'Three long rivers of Great Britain (blue)'})],
 [/flows through London/,()=>M('uk',{rivers:['Thames','Severn','Trent'],dots:['London']})],
 [/two longest rivers in the world/,()=>M('world',{rivers:['Nile','Amazon','Mississippi'],cap:'Three of the world\'s great rivers (blue)'})],
 [/South American rainforest/,()=>M('world',{rivers:['Nile','Amazon','Mississippi']})]],()=>RQ(null));
const VQ=mark=>has('volcanoQ')?F('volcanoQ',{mark}):'';
bank('a-geo','g4mtn',[
 [/highest mountain in the world/,()=>M('world',{dots:['Everest'],dotLabels:false})],
 [/highest mountain in the UK/,()=>M('uk',{ukCountries:true,dots:['Ben Nevis'],dotLabels:false})],
 [/highest mountain in Wales/,()=>M('uk',{ukCountries:true,dots:['Snowdon'],dotLabels:false})],
 [/highest mountain in England/,()=>M('uk',{ukCountries:true,dots:['Scafell Pike'],dotLabels:false})],
 [/Everest\?/,()=>M('world',{dots:['Everest']})],
 [/opening at the top/,()=>VQ('crater')],[/pours out of a volcano/,()=>VQ('lava')],
 [/erupted recently/,()=>F('volcano',{})],
 [/Vesuvius/,()=>M('eu',{dots:['Vesuvius','Pompeii'],lbl:{Pompeii:' '},cap:'Red dots: Mount Vesuvius and the buried town.'})]]);
bank('a-geo','g4bio',[
 [/hot and very dry/,()=>M('world',{lines:['equator','tropics'],dots:['Sahara'],dotLabels:false})],
 [/hot and very wet/,()=>M('world',{lines:['equator'],dots:['Amazon'],dotLabels:false})],
 [/frozen ground/,()=>M('world',{lines:['polar'],names:false,dots:['Siberia'],dotLabels:false})],
 [/zebras/,()=>M('world',{lines:['equator'],dots:['Serengeti'],dotLabels:false})],
 [/covers most of the UK|covered most of the UK/,()=>M('world',{hl:['United Kingdom']})],
 [/largest hot desert/,()=>M('world',{dots:['Sahara'],dotLabels:false})],
 [/largest rainforest/,()=>M('world',{dots:['Amazon'],dotLabels:false})],
 [/polar bears|penguins/,()=>M('world',{lines:['polar'],names:false})],
 [/climate zone is near the equator|around the poles/,()=>M('world',{lines:['equator','tropics','polar'],names:false})],
 [/climate zone is the UK/,()=>M('world',{lines:['tropics','polar'],names:false,hl:['United Kingdom']})]]);
const AMC={Canada:'Ottawa',Brazil:'Brasília',Argentina:'Buenos Aires',Mexico:'Mexico City',Peru:'Lima'};
bank('a-geo','g5am',[
 [/capital of the USA/,()=>M('am',{hl:['United States of America'],dots:['Washington'],dotLabels:false})],
 [/capital of (Canada|Brazil|Argentina|Mexico|Peru)/,Q=>{const c=/capital of (\w+)/.exec(Q.key)[1];return M('am',{hl:[c],dots:[AMC[c]],dotLabels:false})}],
 [/west of South America/,()=>M('am',{dots:['Andes'],dotLabels:false})],
 [/west of North America/,()=>M('am',{dots:['Rockies'],dotLabels:false})],
 [/biggest country in South America/,()=>M('am',{hl:['Brazil','Chile','Peru','Uruguay'],cap:FOUR})],
 [/long thin country/,()=>M('am',{hl:['Chile','Brazil','Paraguay','Bolivia'],cap:FOUR})],
 [/language is spoken in Brazil/,()=>M('am',{hl:['Brazil']})],
 [/canal joins/,()=>M('am',{dots:['Panama Canal'],dotLabels:false})],
 [/waterfall/,()=>M('am',{hl:['United States of America','Canada'],dots:['Niagara Falls'],dotLabels:false})]]);
bank('a-geo','g5tz',[
 [/different countries have different times/,()=>M('world',{lines:['tz','equator'],names:false,dots:['London','New York','Tokyo']})],
 [/New York|Tokyo/,()=>M('world',{lines:['tz'],dots:['London','New York','Tokyo'],cap:'Dashed lines: 15° time-zone bands. The Earth turns from west to east.'})],
 [/line through Greenwich/,()=>M('world',{lines:['meridian'],names:false,dots:['Greenwich']})],
 /* audit 7 Dec reworded this item: the 0° line through London, unlabelled (a 'Greenwich' label would print the answer) */
 [/clock time used in the UK in winter/,()=>M('world',{lines:['meridian','tz'],names:false,dots:['London']})],
 [/Russia/,()=>M('world',{hl:['Russia']})]]);
/* g6grid: a real grid with a real OS symbol; read eastings (along) first, then northings (up) */
const GSYM={church_tower:'church with a tower',church_spire:'church with a spire',parking:'car park',trig:'triangulation pillar',pub:'pub',school:'school',campsite:'campsite'};
W.lkGen('a-geo','g6grid',()=>{const six=Math.random()<.5,e0=K.rnd(10,95),n0=K.rnd(10,95);const ks=K.shuffle(Object.keys(GSYM)).slice(0,3);
 const sq=K.shuffle([...Array(16).keys()]).slice(0,3).map(i=>[i%4,Math.floor(i/4)]);
 const pt=([x,y])=>six?[(e0+x)*10+K.rnd(2,8),(n0+y)*10+K.rnd(2,8)]:[e0+x,n0+y];const P=sq.map(pt);const [E,N]=P[0];
 const a=`${E}${N}`;const w=[...new Set([`${N}${E}`,`${E+1}${N}`,`${E}${N+1}`,`${E-1}${N}`,`${E}${N-1}`])].filter(x=>x!==a).slice(0,3);const o=K.shuffle([a,...w]);
 const sym=F('osSym',{k:ks[0]}).replace('<figure class="pic"','<figure class="pic" style="display:inline-flex;vertical-align:middle"').replace(/width="160" height="110"/,'width="96" height="66"');
 const g={e0,n0,six,at:six?P[0]:null,feat:P.map((p,i)=>[p[0],p[1],ks[i]]),words:true,north:true};const html=F(has('osGridQ')?'osGridQ':'osGrid',g)+`<div style="display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700">Find this symbol: ${sym}</div>`;
 return{key:'gr'+a,say:`Find the ${GSYM[ks[0]]} on the map. What is its ${six?'six':'four'}-figure grid reference?`,html,opts:o,hear:o.map(x=>x.split('').join(' ')),ans:o.indexOf(a),wordy:true,
  why:six?`Eastings first: along the bottom to ${String(E).slice(0,2)} and ${String(E).slice(2)} tenths, then northings up to ${String(N).slice(0,2)} and ${String(N).slice(2)} tenths: ${a.split('').join(' ')}.`:`Use the bottom-left corner of the square. Eastings first (along the corridor): ${E}, then northings (up the stairs): ${N}. So ${a.split('').join(' ')}.`}});
const keyNoTitle=ks=>F('osKey',ks?{keys:ks}:{}).replace('Ordnance Survey map key (legend)','Ordnance Survey Explorer symbols');
bank('a-geo','g6os',[
 [/blue line/,()=>F('osSym',{k:'river'})],
 [/brown wiggly/,()=>F('osSym',{k:'contour'})],
 [/contour lines are very close/,()=>has('contours')?F('contours',{}):''],
 [/church with a tower/,()=>keyNoTitle(['parking','footpath','trig','pub','school','campsite'])],
 [/blue .P./,()=>F('osSym',{k:'parking'})],
 [/green dashed/,()=>F('osSym',{k:'footpath'})],
 [/^Easting|^Northing/,()=>has('osGridQ')?F('osGridQ',{e0:K.rnd(10,95),n0:K.rnd(10,95),feat:[],words:false}):''],
 [/scale of 1:25,000 mean/,()=>has('scaleBar')?F('scaleBar',{scales:[25000]}):''],
 [/north arrow/,()=>has('scaleBar')?F('scaleBar',{scales:[25000],north:true}):''],
 [/key that explains|name for a map's key/,()=>keyNoTitle()],
 [/more detailed/,()=>has('scaleBar')?F('scaleBar',{scales:[25000,250000]}):''],
 [/triangle with a dot/,()=>F('osSym',{k:'trig'})]]);

/* ===================== HISTORY (a-his) ===================== */
bank('a-his','h3ord',[
 [/longer ago: 3000 BC or 500 BC/,()=>F('timeline',{from:-3500,to:0,events:[[-3000,''],[-500,'']],title:'Two dates on a timeline',src:'To-scale timeline'})],
 [/copper|iron tools better/,()=>''],
 [/./,Q=>TL(T.pre,Q)]]);
bank('a-his','h3life',[
 [/Old Stone Age people do for food|early Stone Age tools/,Q=>IMG('handaxe',()=>TL(T.pre,Q))],
 [/What is Skara Brae/,()=>IMG('skarabrae',()=>M('uk',{dots:['Skara Brae'],dotLabels:false,cap:'Skara Brae is at the red dot.'}))],
 [/What is Stonehenge|Why did people build monuments/,Q=>IMG('stonehenge',()=>TL(T.pre,Q))],
 [/county is Stonehenge/,()=>M('uk',{dots:['Stonehenge']})],
 [/hilltop forts|build on hilltops/,Q=>IMG('hillfort',()=>TL(T.pre,Q))],
 [/Iron Age people live in|roundhouse roofs/,Q=>IMG('roundhouse',()=>TL(T.pre,Q))],
 [/queen of the Iceni/,()=>M('uk',{hl:['Norfolk','Suffolk'],dots:['Colchester','London','St Albans'],dotLabels:false,cap:'Shaded: the Iceni lands. Dots: the Roman towns she attacked.'})],
 [/Iceni tribe lived/,()=>M('uk',{ukCountries:true,dots:['Norwich','Ipswich'],dotLabels:false})],
 [/flint mines/,()=>IMG('grimes',()=>M('uk',{dots:['Grimes Graves'],dotLabels:false}))],
 [/./,Q=>TL(T.pre,Q)]]);
const ROMT=['London','Colchester','St Albans','York','Bath','Chester','Lincoln','Exeter'];
bank('a-his','h4rom',[
 [/queen led a revolt/,Q=>IMG('boudica',()=>TL(T.rom,Q))],
 [/Boudica burn first/,()=>M('uk',{hl:['Norfolk','Suffolk'],dots:['Colchester','London','St Albans'],dotLabels:false,cap:'Shaded: Iceni lands. Dots: three Roman towns.'})],
 [/call London/,()=>M('uk',{dots:ROMT,cap:'Roman towns in Britain (modern names)'})],
 [/call Colchester/,()=>M('uk',{dots:['Colchester','London'],cap:'Modern names'})],
 [/Which wall did the Romans build/,()=>M('uk',{wall:true,ukCountries:true}).replace(/<text[^>]*>Hadrian's Wall<\/text>/,'')],
 [/Why was Hadrian's Wall built/,()=>IMG('hadrian',()=>M('uk',{wall:true,ukCountries:true}))],
 [/Roman soldier called|5,000 Roman soldiers/,Q=>IMG('legionary',()=>TL(T.rom,Q))],
 [/./,Q=>TL(T.rom,Q)]]);
bank('a-his','h4leg',[
 [/famous for its hot baths|natural hot springs/,()=>IMG('baths',()=>M('uk',{dots:['Bath'],dotLabels:false}))],
 [/call Bath/,()=>IMG('baths',()=>M('uk',{dots:['Bath']}))],
 [/floor pictures/,Q=>IMG('mosaic',()=>TL(T.rom,Q))],
 [/carried water/,Q=>IMG('aqueduct',()=>TL(T.rom,Q))],
 [/watch gladiators/,Q=>IMG('colosseum',()=>TL(T.rom,Q))],
 [/./,Q=>TL(T.rom,Q)]]);
bank('a-his','h5sax',[
 [/Where did the Anglo-Saxons come from/,()=>M('eu',{hl:['Germany','Denmark','United Kingdom'],cap:'Shaded: Britain and the lands across the North Sea.'})],
 [/ship burial in Suffolk/,()=>M('uk',{hl:['Suffolk'],dots:['Sutton Hoo'],dotLabels:false})],
 [/found at Sutton Hoo/,()=>M('uk',{hl:['Suffolk'],dots:['Sutton Hoo']})],
 [/kingdom was in the east/i,()=>M('uk',{hl:['Norfolk','Suffolk']})],
 [/./,Q=>TL(T.sax,Q)]]);
bank('a-his','h5vik',[
 [/Where did the Vikings come from/,()=>M('eu',{hl:['Norway','Sweden','Denmark'],cap:'Shaded: the Vikings\' homelands.'})],
 [/raid in AD 793/,()=>IMG('lindisfarne',()=>M('uk',{dots:['Lindisfarne'],dotLabels:false}))],
 [/call York/,()=>M('uk',{dots:['York']})],
 [/Viking ships called/,Q=>IMG('longship',()=>TL(T.vik,Q))],
 [/William of Normandy win/,()=>M('uk',{dots:['Hastings'],dotLabels:false,ukCountries:true})],
 [/embroidery/,Q=>IMG('bayeux',()=>TL(T.vik,Q))],
 [/./,Q=>TL(T.vik,Q)]]);
bank('a-his','h6grk',[
 [/democracy begin/,()=>IMG('parthenon',()=>M('eu',{hl:['Greece'],dots:['Athens','Sparta','Olympia'],dotLabels:false}))],
 [/first Olympic Games/,()=>M('eu',{hl:['Greece'],dots:['Olympia','Athens','Sparta'],dotLabels:false})],
 [/fierce soldiers/,()=>M('eu',{hl:['Greece'],dots:['Sparta','Athens'],dotLabels:false})],
 [/Trojan War/,()=>M('eu',{hl:['Greece','Turkey'],dots:['Troy','Athens']})],
 [/Acropolis/,()=>IMG('parthenon',()=>M('eu',{dots:['Athens']}))],
 [/./,Q=>TL(T.grk,Q)]]);
bank('a-his','h6egy',[
 [/lifeline of Ancient Egypt/,()=>M('world',{hl:['Egypt'],rivers:['Nile']})],
 [/picture writing/,Q=>IMG('hieroglyphs',()=>TL(T.egy,Q))],
 [/read hieroglyphs/,()=>IMG('rosetta',()=>M('world',{hl:['Egypt'],dots:['Rosetta'],dotLabels:false}))],
 [/Howard Carter/,()=>IMG('tutankhamun',()=>M('world',{hl:['Egypt'],dots:['Valley of the Kings']}))],
 [/largest pyramid/,()=>IMG('pyramid',()=>M('world',{hl:['Egypt'],dots:['Giza']}))],
 [/stepped pyramids/,()=>M('world',{hl:['Mexico'],dots:['Chichen Itza'],dotLabels:false})],
 [/West African kingdom/,()=>M('world',{dots:['Benin City'],dotLabels:false})],
 [/House of Wisdom/,()=>M('world',{dots:['Baghdad'],dotLabels:false})],
 [/Tigris and Euphrates/,()=>M('world',{hl:['Iraq'],dots:['Ur'],dotLabels:false})],
 [/wedge-shaped/,()=>IMG('cuneiform',()=>M('world',{hl:['Iraq'],dots:['Ur'],dotLabels:false}))],
 [/./,Q=>TL(T.egy,Q)]]);
bank('a-his','h6crown',[
 [/Domesday Book/,Q=>IMG('domesday',()=>TL(T.crown,Q))],
 [/What did Magna Carta say/,Q=>IMG('magnacarta',()=>TL(T.crown,Q))],
 [/./,Q=>TL(T.crown,Q)]]);
bank('a-his','h6parl',[
 [/two Houses of Parliament/,Q=>IMG('parliament',()=>TL(T.parl,Q))],
 [/./,Q=>TL(T.parl,Q)]]);

/* ===================== KS1 palace: Map Room ===================== */
const NE='Natural Earth (public domain) outlines, palace map data lands/maps-data.js';
const realWrap=h=>h?`<div data-fid="4" data-kind="map:ks1" data-src="${NE}">${h}</div>`:h;
const tagMount=Q=>{const m0=Q.mount;if(!m0)return;Q.mount=function(box){const r=m0.apply(this,arguments);const sv=box.querySelector('svg');if(sv){sv.setAttribute('data-fid','4');sv.setAttribute('data-src',NE)}return r}};
const LM=LK.LANDS;const pal=(id,fn)=>{if(LM.maproom&&LM.maproom.G&&LM.maproom.G[id])W.lk('maproom',id,fn)};const tim=(id,fn)=>{if(LM.time&&LM.time.G&&LM.time.G[id])W.lk('time',id,fn)};
pal('ukc',Q=>{tagMount(Q);return ''});pal('cont',Q=>{tagMount(Q);return ''});
pal('caps',Q=>{Q.html=realWrap(Q.html);return ''});pal('seas',Q=>{Q.html=realWrap(Q.html);return ''});pal('ocean',Q=>{Q.html=realWrap(Q.html);return ''});
pal('hotcold',Q=>{if(Q.html){Q.html=realWrap(Q.html);return ''}
 if(/very cold/.test(Q.say))return M('world',{lines:['polar','equator']});if(/hot and dry/.test(Q.say))return M('world',{lines:['equator','tropics']});return M('world',{hl:['United Kingdom'],lines:['equator']})});
const cellsOf=h=>[...String(h).matchAll(/<span>(.*?)<\/span>/g)].map(m=>m[1]);
pal('compass',Q=>{const c=cellsOf(Q.html);if(c.length!==9||!has('planMap'))return '';Q.html=F('planMap',{cells:c,key:false,fid:2});return ''});
const PSK={'⛪':'church','🏫':'school','🏪':'shop','🌳':'park','🏠':'house','🚉':'station','💧':'pond'};
pal('mapdir',Q=>{const c=cellsOf(Q.html);if(c.length!==9||!has('planMap'))return '';Q.html=F('planMap',{cells:c.map(x=>x?PSK[x]||x:''),key:true,fid:3});return ''});
const SCE={'🏖️':'beach','🪨':'cliff','🌲':'forest','⛰️':'mountain','🏞️':'river','🌊':'sea','🏝️':'island','🟫':'soil','🏔️':'valley','🌾':'hill','🏙️':'city','🏡':'village','🏭':'factory','🚜':'farm','🏢':'office','⚓':'harbour','🏪':'shop','🏘️':'town','🚢':'port'};
const scene=(e,pw,ph)=>SCE[e]&&has('ks1scene')?F('ks1scene',{k:SCE[e],pw,ph}):'';
const emo=o=>(/>([^<]*)<\/span>/.exec(o)||[])[1];
const sceneQ=Q=>{if(!has('ks1scene'))return '';const big=/<div class="pl-big">(.*?)<\/div>/.exec(Q.html||'');if(big&&SCE[big[1]]){Q.html=`<div style="display:flex;justify-content:center">${scene(big[1],240,180)}</div>`;return ''}
 if(Q.opts&&Q.opts.length&&Q.opts.every(o=>SCE[emo(o)]))Q.opts=Q.opts.map(o=>scene(emo(o),150,112));return ''};
pal('physw',sceneQ);pal('humw',sceneQ);
pal('aerial',Q=>{if(Q.key==='aerwhy'&&has('birdsEye'))Q.html=F('birdsEye',{});return ''});
pal('kenya',Q=>{Q.html=M('world',{hl:['Kenya','United Kingdom'],dots:['Norwich','Nairobi'],lbl:{Norwich:'Norfolk',Nairobi:'Kenya'}});return ''});

/* ===================== KS1 palace: Time Tower ===================== */
tim('events',Q=>TL(T.ks1,Q));
tim('local',Q=>{const s=Q.say||'';
 if(/Sutton Hoo/.test(s))return M('uk',{hl:['Suffolk'],dots:['Sutton Hoo']});
 if(/Norwich Cathedral/.test(s))return M('uk',{hl:['Norfolk'],dots:['Norwich']});
 if(/Grime/.test(s))return M('uk',{hl:['Norfolk'],dots:['Grimes Graves'],lbl:{'Grimes Graves':"Grime's Graves"}});
 if(/Nelson's Column/.test(s))return M('uk',{ukCountries:true,dots:['London'],dotLabels:false});
 if(/Trafalgar|sea battle/.test(s))return F('timeline',{from:1750,to:1810,events:[[1758,'Nelson born in Norfolk'],[1805,"Nelson's last battle"]],title:'Horatio Nelson',src:'Royal Museums Greenwich: Nelson born 29 Sept 1758, killed at Trafalgar 21 Oct 1805'});
 if(/Iceni/.test(s))return M('uk',{hl:['Norfolk','Suffolk']});
 return M('uk',{hl:['Norfolk'],cap:'Norfolk is shaded.'})});

/* ===================== SPEC ===================== */
const S=(land,id,o)=>W.spec(land,id,o);
['g3cap','g3cty','g3euf','g3ukc','g3cou','g3glb'].forEach(id=>S('a-geo',id,{subj:'geo',y:3}));
S('a-geo','g3cmp',{subj:'geo',y:3,min:3,note:'compass rose is a diagram; turns and opposites use a rose with only N E S W printed; country directions use real maps'});
S('a-geo','g4riv',{subj:'geo',y:4,min:3,note:'landform items use an unlabelled river diagram with the feature ringed; named rivers use real maps (level 4)'});
S('a-geo','g4mtn',{subj:'geo',y:4,min:3,cov:0.6,note:'9 of 13 items: maps for named peaks and Pompeii, unlabelled volcano section for crater/lava; plate tectonics, Richter scale and tsunami items have no accurate figure in the library yet'});
S('a-geo','g4bio',{subj:'geo',y:4,cov:0.8,note:'every item gets a real world map except "trees in winter" (no relevant map)'});
S('a-geo','g5am',{subj:'geo',y:5});
S('a-geo','g5tz',{subj:'geo',y:5,cov:0.25,note:'5 of 13 items are about time zones and get a real map; the trade and land-use vocabulary items (exports, fair trade, arable, urban, rural) have no relevant map'});
S('a-geo','g6grid',{subj:'geo',y:6,min:3,cov:1,note:'OS-style grid with redrawn OS symbols (no licensed OS tiles); the grid reading is exact'});
S('a-geo','g6os',{subj:'geo',y:6,min:3,cov:0.9,note:'OS conventional signs redrawn (no licensed OS tiles)'});
['h3ord','h3life','h4rom','h4leg','h5sax','h5vik','h6grk','h6egy','h6crown','h6parl'].forEach(id=>S('a-his',id,{subj:'his',y:+id[1],cov:id==='h3ord'?0.75:0.9}));
S('maproom','ukc',{subj:'geo',y:1});S('maproom','caps',{subj:'geo',y:1});S('maproom','compass',{subj:'geo',y:1});S('maproom','physw',{subj:'geo',y:1});S('maproom','humw',{subj:'geo',y:1});
['seas','cont','ocean','hotcold','mapdir','kenya'].forEach(id=>S('maproom',id,{subj:'geo',y:2}));
S('maproom','aerial',{subj:'geo',y:2,min:2,note:'the plan-view drawing is the question; labelling it would print the answer'});
S('time','oldnew',{subj:'his',y:1});S('time','people',{subj:'his',y:1});
S('time','order',{subj:'his',y:2,min:1,note:'ordering task: the picture cards are the answer options; a dated or to-scale picture would give the order away'});
S('time','events',{subj:'his',y:2});S('time','local',{subj:'his',y:2});
})();
