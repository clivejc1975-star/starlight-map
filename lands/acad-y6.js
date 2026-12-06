/* Year 6 science, geography, history, reasoning, music and art. */
ACAD.topic('a-sci',{id:'s6-life',name:'Classification and evolution',y:6,skills:{
 s6cls:{name:'🔬 Classifying living things',items:[
  ['Which scientist invented the two-part naming system for living things?','Carl Linnaeus',['Isaac Newton','Charles Darwin','Marie Curie']],
  ['Humans are called Homo sapiens. What is this kind of name called?','a scientific (binomial) name',['a nickname','a surname','a code word']],
  ['What are tiny living things seen only with a microscope called?','micro-organisms',['minerals','fossils','crystals']],
  ['Which micro-organism makes bread rise?','yeast',['mould','bacteria that cause illness','a virus']],
  ['What grows on old bread and is a kind of fungus?','mould',['yeast','algae','moss']],
  ['Are mushrooms plants?','no, they are fungi',['yes, they are flowers','yes, they are trees','they are animals']],
  ['Which group do spiders belong to?','arachnids',['insects','crustaceans','reptiles']],
  ['Which group do crabs and lobsters belong to?','crustaceans',['insects','arachnids','molluscs']],
  ['Which group do snails and octopuses belong to?','molluscs',['insects','crustaceans','reptiles']],
  ['What do we call the kingdom that includes all animals?','the animal kingdom',['the plant kingdom','the fungi kingdom','the mineral kingdom']],
  ['Which feature puts a whale in the mammal group?','it breathes air and feeds its young milk',['it lives in the sea','it has fins','it is very big']],
  ['Plants that make seeds inside fruit are called...','flowering plants',['ferns','mosses','fungi']],
  ['Which plants reproduce with spores, not seeds?','ferns',['roses','oak trees','sunflowers']]]},
 s6evo:{name:'🧬 Evolution and inheritance',items:[
  ['Who wrote On the Origin of Species?','Charles Darwin',['Carl Linnaeus','Isaac Newton','Alfred the Great']],
  ['Which islands helped Darwin form his ideas, with their finches and tortoises?','the Galápagos Islands',['the Isle of Wight','Orkney','Iceland']],
  ['What is passing features from parents to children called?','inheritance',['evolution','adaptation','migration']],
  ['What is a feature that helps an animal survive in its habitat?','an adaptation',['a fossil','a habitat','a food chain']],
  ['Why do polar bears have thick white fur?','for warmth and camouflage in the snow',['to swim faster','to look friendly','to stay cool']],
  ['Why do cacti have spines instead of leaves?','to lose less water',['to catch fish','to grow taller','to make seeds']],
  ['What is the slow change of living things over many generations?','evolution',['germination','metamorphosis','evaporation']],
  ['What does "survival of the fittest" mean?','the best-suited living things survive and have young',['the strongest gym users win','only big animals live','animals never change']],
  ['How do fossils give evidence for evolution?','they show living things that changed over time',['they show the weather','they prove animals never change','they are made of plastic']],
  ['Why do offspring look similar but not identical to their parents?','they inherit a mix of features from both parents',['they copy their parents','they choose their looks','they are clones']],
  ['Which scientist worked out evolution by natural selection at the same time as Darwin?','Alfred Russel Wallace',['Isaac Newton','Mary Anning','Galileo']],
  ['Which feature helps a woodpecker get insects from trees?','a strong pointed beak',['webbed feet','thick fur','gills']],
  ['Why are giraffes\' long necks useful?','they reach leaves high in trees',['they swim better','they hear better','they keep warm']]]}}});
ACAD.topic('a-sci',{id:'s6-body',name:'Heart, blood and health',y:6,skills:{
 s6hrt:{name:'❤️ The circulatory system',items:[
  ['What pumps blood around the body?','the heart',['the lungs','the brain','the stomach']],
  ['Which blood vessels carry blood away from the heart?','arteries',['veins','capillaries','nerves']],
  ['Which blood vessels carry blood back to the heart?','veins',['arteries','tendons','muscles']],
  ['What are the tiniest blood vessels called?','capillaries',['arteries','veins','bones']],
  ['Where does blood collect oxygen?','in the lungs',['in the stomach','in the bones','in the brain']],
  ['How many chambers does the human heart have?','four',['two','three','six']],
  ['What does blood carry to the muscles?','oxygen and nutrients',['only water','only waste','air bubbles']],
  ['Which waste gas does blood carry back to the lungs?','carbon dioxide',['oxygen','nitrogen','helium']],
  ['What happens to your heart rate when you exercise?','it goes up',['it goes down','it stops','it stays exactly the same']],
  ['Where can you feel your pulse?','your wrist or neck',['your elbow','your hair','your knee cap']],
  ['Who discovered that blood circulates round the body, in 1628?','William Harvey',['Isaac Newton','Charles Darwin','Florence Nightingale']],
  ['Which harmful substance in cigarettes is addictive?','nicotine',['vitamin C','calcium','fibre']],
  ['Why is regular exercise good for the heart?','it makes the heart muscle stronger',['it makes the heart smaller','it stops the blood','it makes bones softer']]]},
 s6lit:{name:'👁️ Light and electricity',items:[
  ['Light travels in...','straight lines',['curves','circles','zigzags']],
  ['How do we see an object?','light from it travels into our eyes',['our eyes send out beams','sound bounces off it','it glows by itself always']],
  ['What happens to light when it goes from air into water?','it bends (refracts)',['it stops','it turns into sound','it gets louder']],
  ['What splits white light into a rainbow?','a prism',['a mirror','a magnet','a battery']],
  ['How many colours are in a rainbow?','seven',['three','five','ten']],
  ['Why does a periscope work?','mirrors reflect light round corners',['light bends round walls','it uses magnets','it uses sound']],
  ['What is the circuit symbol of a cell made of?','a long line and a short line',['a circle with a cross','a zigzag','a square']],
  ['What does a circle with a cross inside show in a circuit diagram?','a bulb (lamp)',['a cell','a switch','a buzzer']],
  ['What happens to a bulb when you add more cells?','it gets brighter',['it gets dimmer','it goes out','it turns blue']],
  ['What happens to bulbs when you add more bulbs on one cell?','they get dimmer',['they get brighter','they explode','nothing changes']],
  ['What is the push of a battery measured in?','volts',['metres','grams','litres']],
  ['Why do we see the Moon?','it reflects light from the Sun',['it makes its own light','it is on fire','street lights shine on it']],
  ['Why are shadows the same shape as the object?','light travels in straight lines',['light bends round objects','shadows are mirrors','the object paints them']]]}}});
ACAD.topic('a-geo',{id:'g6-maps',name:'Grid references and OS maps',y:6,skills:{
 g6grid:{name:'🗺️ Grid references',gen:(()=>{const K=LK;return()=>{const e=K.rnd(10,98),six=Math.random()<.5;let n=K.rnd(10,98);if(n===e)n=e<98?e+1:e-1;const E=six?e*10+K.rnd(1,9):e,N=six?n*10+K.rnd(1,9):n;const a=`${E} ${N}`.replace(' ','');const w=[...new Set([`${N}${E}`,`${E+1}${N}`,`${E}${N+1}`])].filter(x=>x!==a);const o=K.shuffle([a,...w]);
  return{key:'gr'+a,say:`A church is at easting ${E} and northing ${N}. Which is its ${six?'six':'four'}-figure grid reference?`,html:'',opts:o,hear:o.map(x=>x.split('').join(' ')),ans:o.indexOf(a),wordy:true,why:`Along the corridor (eastings) first, then up the stairs (northings): ${a}.`}}})()},
 g6os:{name:'⛪ OS map symbols',items:[
  ['On an OS map, what does a blue line usually show?','a river or stream',['a motorway','a footpath','a railway']],
  ['What do the brown wiggly lines on an OS map show?','contour lines (height)',['rivers','roads','borders']],
  ['If contour lines are very close together, the land is...','steep',['flat','under water','a forest']],
  ['What is a church with a tower shown as on an OS map?','a black square with a cross',['a blue circle','a green tree','a red triangle']],
  ['What does a blue "P" show on an OS map?','parking',['a post office','a pub','a park only']],
  ['What do green dashed lines show on OS Explorer maps?','public footpaths',['rivers','motorways','coastlines']],
  ['Eastings on a map go...','left to right (across)',['up and down','diagonally','round in circles']],
  ['Northings on a map go...','bottom to top (up)',['left to right','diagonally','backwards']],
  ['What does a scale of 1:25,000 mean?','1 cm on the map is 25,000 cm in real life',['1 cm is 25 km','the map is 25 years old','there are 25,000 roads']],
  ['What does the north arrow on a map show?','which way is north',['where the treasure is','the wind direction','the way home']],
  ['What do we call the key that explains a map\'s symbols?','the legend (key)',['the grid','the scale','the compass']],
  ['Which is more detailed: a 1:25,000 map or a 1:250,000 map?','1:25,000',['1:250,000','they are the same','neither']],
  ['What does a triangle with a dot show on an OS map?','a triangulation pillar (high point)',['a church','a campsite','a school']]]}}});
ACAD.topic('a-his',{id:'h6-ancient',name:'Ancient Greece and Egypt',y:6,skills:{
 h6grk:{name:'🏛️ Ancient Greece',items:[
  ['Where did democracy begin?','Athens',['Sparta','Rome','Cairo']],
  ['What does democracy mean?','rule by the people',['rule by one king','rule by soldiers','rule by priests']],
  ['Where were the first Olympic Games held?','Olympia',['Athens','Rome','London']],
  ['Which Greek city-state was famous for its fierce soldiers?','Sparta',['Athens','Corinth','Troy']],
  ['Which wooden trick helped the Greeks win the Trojan War?','the Trojan Horse',['the Trojan Pig','a giant ship','a bridge']],
  ['Which Greek thinker taught Alexander the Great?','Aristotle',['Homer','Zeus','Pythagoras']],
  ['Who wrote the Iliad and the Odyssey?','Homer',['Plato','Socrates','Aesop']],
  ['Which temple stands on the Acropolis in Athens?','the Parthenon',['the Colosseum','the Pantheon in Rome','Stonehenge']],
  ['Who was king of the Greek gods?','Zeus',['Jupiter','Poseidon','Apollo']],
  ['Who was the Greek god of the sea?','Poseidon',['Zeus','Hades','Hermes']],
  ['Which Greek mathematician has a famous theorem about triangles?','Pythagoras',['Homer','Plato','Pericles']],
  ['Which word comes from the Greek for "earth" and "write"?','geography',['history','music','football']],
  ['Who wrote fables like The Tortoise and the Hare?','Aesop',['Homer','Plato','Zeus']]]},
 h6egy:{name:'🏺 Ancient Egypt and beyond',items:[
  ['Which river was the lifeline of Ancient Egypt?','the Nile',['the Amazon','the Thames','the Tigris']],
  ['What was the Egyptian picture writing called?','hieroglyphs',['runes','Latin','cuneiform']],
  ['Which stone helped experts read hieroglyphs?','the Rosetta Stone',['Stonehenge','the Blarney Stone','the Stone of Scone']],
  ['Whose tomb did Howard Carter discover in 1922?','Tutankhamun',['Cleopatra','Ramesses','Caesar']],
  ['Why did Egyptians mummify bodies?','they believed it helped the dead in the afterlife',['to keep them warm','to make them taller','for museums']],
  ['What were Egyptian kings called?','pharaohs',['emperors','sultans','tsars']],
  ['Which is the largest pyramid at Giza?','the Great Pyramid of Khufu',['the Small Pyramid','Stonehenge','the Parthenon']],
  ['Which civilisation in Mexico and Central America built stepped pyramids and had a calendar?','the Maya',['the Vikings','the Romans','the Celts']],
  ['Which West African kingdom was famous for its bronze sculptures?','Benin',['Sparta','Mercia','Wessex']],
  ['Which city was a great centre of learning around AD 900, with its House of Wisdom?','Baghdad',['London','Sparta','Pompeii']],
  ['Which early civilisation grew up between the Tigris and Euphrates rivers?','Sumer',['Benin','the Maya','the Vikings']],
  ['What was Sumerian wedge-shaped writing called?','cuneiform',['hieroglyphs','runes','braille']],
  ['Which Egyptian queen was the last pharaoh?','Cleopatra',['Boudica','Nefertiti','Victoria']]]}}});
(function(){const K=LK,{rnd,pick,shuffle}=K;
const mk=(say,ans,wrongs,html,why)=>{const w=[...new Set(wrongs.map(String))].filter(x=>x!==String(ans));const o=shuffle([String(ans),...shuffle(w).slice(0,3)]);return{key:say+'|'+(html||'')+'|'+ans,say,html:html?`<div class="ac-pic" style="font:800 34px 'Baloo 2',sans-serif;letter-spacing:2px">${html}</div>`:'',opts:o.map(K.esc),hear:o,ans:o.indexOf(String(ans)),wordy:true,why:why||('It\'s '+ans+'.')}};
/* word codes: number code for letters of a word set (ISEB style) */
const WS=[['MEAT','TEAM','MATE'],['STAR','RATS','ARTS'],['LIVE','EVIL','VILE'],['POTS','STOP','SPOT'],['SNAP','PANS','NAPS'],['LAPS','PALS','SLAP'],['TIME','EMIT','ITEM'],['DIET','TIDE','EDIT'],['STEW','WEST','WETS'],['LOOP','POOL','POLO'],['TEAR','RATE','TARE']];
const wcode=()=>{const [a,b]=pick(WS);const L=[...new Set(a.split(''))];const D=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,L.length);const m=Object.fromEntries(L.map((c,i)=>[c,D[i]]));const enc=w=>w.split('').map(c=>m[c]).join('');const ans=enc(b);
 const sw=(x,i)=>x.slice(0,i)+x[i+1]+x[i]+x.slice(i+2);return mk(`The code for ${a} is ${enc(a)}. The same letters make ${b}. What is the code for ${b}?`,ans,[enc(a),ans.split('').reverse().join(''),ans.slice(1)+ans[0],sw(ans,0),sw(ans,1),sw(ans,2)],'',`Match each letter to its number: ${b} is ${ans}.`)};
/* compound words: one word ends the first compound and starts the second (ISEB style); distractors checked by hand */
const CW=[['foot','ball','room',['bow','fly','case']],['sun','light','house',['man','ball','drop']],['tooth','brush','wood',['ball','bag','case']],['snow','man','hole',['bow','bag','light']],['butter','fly','paper',['ball','man','board']],['fire','work','shop',['bow','bag','drop']],['hand','bag','pipe',['ball','light','side']],['door','bell','boy',['ball','case','drop']],['sea','side','walk',['bag','man','fly']],['cup','board','walk',['ball','bag','light']],['rain','drop','let',['bow','man','fly']],['book','case','load',['man','bag','light']],['play','ground','hog',['man','ball','bag']]];
const comp=()=>{const [a,b,c,w]=pick(CW);return mk(`Which word finishes the first word and starts the second?  ${a} ( ? )  and  ( ? ) ${c}`,b,w,`${a} ( ? ) ${c}`,`${a}${b} and ${b}${c}.`)};
/* missing number in a 2x2 grid with a rule */
/* two example rows, so only 'multiply by k' fits both (one row alone also fits an 'add' rule) */
const grid=()=>{const k=rnd(2,6);const [x,x2,y]=shuffle([2,3,4,5,6,7,8,9]).slice(0,3);const ans=y*k;return mk('The numbers in each row follow the same rule. What is the missing number?',ans,[ans+k,y+k,ans-1,y+x*k-x,ans+2*k,ans+1],`${x} → ${x*k}<br>${x2} → ${x2*k}<br>${y} → ?`,`Each number is multiplied by ${k}.`)};
/* speed: timed sets use the existing round; this skill is quick mental arithmetic */
const speed=()=>{const t=rnd(0,3);const a=rnd(12,99),b=rnd(2,9);const [e,r]=t===0?[`${a} × ${b}`,a*b]:t===1?[`${a*b} ÷ ${b}`,a]:t===2?[`${a} + ${b*11}`,a+b*11]:[`${a*10} − ${b*7}`,a*10-b*7];return mk(`Quick! What is ${e}?`,r,[r+1,r-1,r+10,r-10].filter(x=>x>0),'',`${e} = ${r}.`)};
ACAD.topic('a-rsn',{id:'r6-iseb',name:'Pre-test style reasoning',y:6,skills:{r6code:{name:'🔐 Word codes',gen:wcode},r6comp:{name:'🧩 Compound words',gen:comp},r6grid:{name:'🔢 Number rules',gen:grid},r6speed:{name:'⚡ Speed maths',gen:speed}}});
})();
ACAD.topic('a-mus',{id:'m6-theory',name:'Sharps, flats and dynamics',y:6,skills:{
 m6thy:{name:'🎼 Music theory',items:[
  ['What does a sharp sign (♯) do to a note?','raises it by a semitone',['lowers it by a semitone','makes it louder','makes it longer']],
  ['What does a flat sign (♭) do to a note?','lowers it by a semitone',['raises it by a semitone','makes it quieter','makes it shorter']],
  ['What does a natural sign (♮) do?','cancels a sharp or flat',['doubles the note','makes it a rest','makes it a chord']],
  ['What does pp (pianissimo) mean?','very quiet',['very loud','very fast','very slow']],
  ['What does ff (fortissimo) mean?','very loud',['very quiet','medium','slow']],
  ['What does mf (mezzo forte) mean?','moderately loud',['very quiet','very loud','silent']],
  ['What does staccato mean?','short and detached',['smooth and joined','very loud','very slow']],
  ['What does legato mean?','smooth and joined',['short and detached','very loud','very fast']],
  ['How many semitones in an octave?','12',['8','7','10']],
  ['What is a chord?','three or more notes played together',['one note played loudly','a rest','a long note']],
  ['Which notes make a C major chord?','C, E and G',['C, D and E','A, B and C','C, F and A']],
  ['What does a dot after a note do?','adds half its length again',['halves its length','makes it staccato','makes it a rest']],
  ['What does a tempo mean?','go back to the original speed',['stop','play louder','repeat']]]}}});
ACAD.topic('a-art',{id:'a6-history',name:'Art through history',y:6,skills:{
 a6his:{name:'🏛️ Art history',items:[
  ['Which movement did Salvador Dalí belong to, with melting clocks?','Surrealism',['Impressionism','Pop art','Cubism']],
  ['Which British artist is known for a shark preserved in a tank and for spot paintings?','Damien Hirst',['Leonardo da Vinci','Claude Monet','J. M. W. Turner']],
  ['Which artist made dripped and splashed paintings called action painting?','Jackson Pollock',['Michelangelo','Constable','Lowry']],
  ['Who painted Girl with a Pearl Earring?','Johannes Vermeer',['Andy Warhol','Pablo Picasso','Frida Kahlo']],
  ['Which artist painted The Scream?','Edvard Munch',['Monet','Van Gogh','Matisse']],
  ['Which street artist from Bristol is famous but keeps their identity secret?','Banksy',['Turner','Hockney','Constable']],
  ['Which British artist painted bright swimming pools in California?','David Hockney',['Henry Moore','J. M. W. Turner','Lowry']],
  ['Which sculptor made the Angel of the North?','Antony Gormley',['Henry Moore','Barbara Hepworth','Banksy']],
  ['Which Yorkshire-born sculptor, who worked in St Ives, made smooth abstract forms with holes?','Barbara Hepworth',['Antony Gormley','Damien Hirst','Banksy']],
  ['Which Japanese artist made the woodblock print The Great Wave?','Hokusai',['Picasso','Monet','Kahlo']],
  ['What is abstract art?','art that does not try to show things realistically',['art that copies photos exactly','only portraits','only landscapes']],
  ['Which art gallery in London is in an old power station?','Tate Modern',['the National Gallery','the British Museum','the V&A']],
  ['Which Renaissance artist designed flying machines in his notebooks?','Leonardo da Vinci',['Vermeer','Hokusai','Hockney']]]}}});
