/* Year 4 reasoning, music and art. */
(function(){const K=LK,{rnd,pick,shuffle}=K;
const mk=(say,ans,wrongs,html,why)=>{const w=[...new Set(wrongs.map(String))].filter(x=>x!==String(ans));const o=shuffle([String(ans),...shuffle(w).slice(0,3)]);
 return{key:say+'|'+(html||''),say,html:html?`<div class="ac-pic" style="font:800 38px 'Baloo 2',sans-serif;letter-spacing:3px">${html}</div>`:'',opts:o.map(K.esc),hear:o,ans:o.indexOf(String(ans)),wordy:true,why:why||('It\'s '+ans+'.')}};
/* number machine: two operations */
const mach=()=>{const a=rnd(2,9),x=rnd(2,12),op=rnd(0,1),b=op?rnd(1,15):rnd(1,Math.min(15,x*a-1));const y=op?x*a+b:x*a-b;const s=op?`× ${a} then + ${b}`:`× ${a} then − ${b}`;
 if(Math.random()<.5)return mk(`A machine does ${s}. What comes out if ${x} goes in?`,y,[y+1,y-1,x*a,op?x+a+b:x+a-b,y+a].filter(v=>v>0),'', `First ${x} × ${a} = ${x*a}. Then ${x*a} ${op?'+':'−'} ${b} = ${y}. So out comes ${y}.`);
 return mk(`A machine does ${s}. ${y} came out. What went in?`,x,[x+1,x-1,x+2,x+3,y-b,y+b].filter(v=>v>0),'',`Work backwards, undoing the last step first: ${y} ${op?'−':'+'} ${b} = ${x*a}, then ${x*a} ÷ ${a} = ${x}. So ${x} went in.`)};
/* letter-number codes: A=1, B=2 ... */
/* audit 7 Dec 2026: each word has near-miss words with the same first letter and length, so every number must be decoded;
   numbers are shown and spoken with commas ("19, 20, 1, 18"); late letters (V, W, X, Y, Z) are used too */
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const CWN={CAT:['CAP','COT','CUT'],DOG:['DIG','DOT','DUG'],SUN:['SUM','SIN','SAT'],HAT:['HIT','HOT','HUT'],PEN:['PIN','PET','PAN'],BUS:['BUN','BAG','BET'],CUP:['CAP','CUT','COP'],
 FOX:['FIX','FAN','FOG'],HEN:['HEM','HAT','HUG'],JAM:['JAR','JOG','JET'],MAP:['MOP','MAT','MUD'],PIG:['PEG','PIT','PIN'],BED:['BAD','BID','BEG'],KITE:['KILT','KIND','KISS'],
 FROG:['FROM','FLAG','FREE'],STAR:['STAY','STIR','SOAR'],MOON:['MOOD','MOAN','MOST'],FISH:['FIST','FUSS','FIGS'],LAMB:['LAMP','LIMB','LAME'],DUCK:['DOCK','DUSK','DECK'],
 WEB:['WET','WAG','WIG'],VAN:['VET','VAT','VOW'],BOX:['BOY','BOG','BUY'],ZIP:['ZAP','ZOO','ZAG'],YAK:['YAM','YES','YET'],WAVE:['WAKE','WIPE','WOVE'],TOY:['TOP','TRY','TEA'],YELL:['YELP','YARD','YOLK']};
const CW=Object.keys(CWN);
const num=w=>w.split('').map(c=>AB.indexOf(c)+1).join(', ');
const ncode=()=>{const [a,b]=shuffle(CW.slice());if(Math.random()<.5){const ns=b.split('').map(c=>AB.indexOf(c)+1);const ans=ns.join(', ');const L=ns.length-1;
  const tw=(i,d)=>{const m=ns.slice();m[i]=m[i]+d>26||m[i]+d<1?m[i]-d:m[i]+d;return m.join(', ')};
  const bad=[tw(1,1),tw(L,-1),ns[L]!==ns[L-1]?[...ns.slice(0,L-1),ns[L],ns[L-1]].join(', '):tw(L-1,2),tw(L,2)];
  return mk(`If A is 1, B is 2 and C is 3, then ${a} is ${num(a)}. What is ${b}?`,ans,bad,'',`Count each letter's place in the alphabet: ${b.split('').map((c,i)=>`${c} is ${ns[i]}`).join(', ')}. So ${b} is ${ans}.`)}
 const ans=b;const bad=CWN[b];return mk(`If A is 1, B is 2 and C is 3, which word is ${num(b)}?`,ans,bad,'',`${b.split('').map(c=>`${AB.indexOf(c)+1} is ${c}`).join(', ')}. So ${num(b)} spells ${b}.`)};
/* hidden words across two words */
/* audit 7 Dec 2026: every sentence was checked letter by letter so that only ONE real word crosses a gap; the traps are whole words
   from the sentence, or a word hiding INSIDE one word, so she has to check that the letters really cross the gap */
const hidW=[['I fed my pet ant.','tan',['ant','pet','fed']],['His top is red.','stop',['top','his','red']],['The dog ate it.','gate',['dog','ate','the']],
 ['Her ink was blue.','rink',['ink','was','blue']],['They know Lily.','owl',['know','now','Lily']],['The car moved.','arm',['car','move','the']],
 ['I ate nuts.','ten',['ate','nuts','nut']],['The cows ate.','sat',['cows','cow','ate']],['The dog ran fast.','gran',['ran','dog','fast']],
 ['Did you sit in?','tin',['sit','you','did']],['The sun is hot.','shot',['hot','sun','the']],
 ['My lamb ate grass.','bat',['lamb','ate','grass']],['Pop in later.','pin',['pop','later','ate']],['Stop it now.','pit',['top','stop','now']]];
const hid=()=>{const [s,w,traps]=pick(hidW);const it=mk(`Find the word hidden across two words: "${s}"`,w,traps,'','');
 const ws=s.split(' ');const lo=x=>x.toLowerCase().replace(/[^a-z]/g,'');const j=ws.map(lo).join('');const own=[];ws.forEach((x,i)=>lo(x).split('').forEach(()=>own.push(i)));
 let at=-1;for(let i=j.indexOf(w);i>=0;i=j.indexOf(w,i+1))if(own[i]!==own[i+w.length-1]){at=i;break}
 const pair=ws.slice(own[at],own[at+w.length-1]+1).map(lo).join(' ');it.why=`Look across the gap: in "${pair}", the letters ${w.split('').join('-')} cross from one word into the next. So the hidden word is ${w}.`;return it};
/* matrix of shapes (non-verbal) */
const SH=['🔴','🟦','🔺','⭐','🟢','🟨'];
const mat=()=>{const [a,b,c]=shuffle(SH.slice()).slice(0,3);const rows=[[a,b,c],[b,c,a],[c,a,b]];const ans=rows[2][2];return mk('Which shape completes the grid? Each row and column has one of each.',ans,SH.filter(x=>x!==ans),rows.map((r,i)=>r.map((x,j)=>i===2&&j===2?'❓':x).join(' ')).join('<br>'),'Each row and each column has one of each shape.')};
ACAD.topic('a-rsn',{id:'r4-steps',name:'Machines and hidden words',y:4,skills:{r4mach:{name:'⚙️ Number machines',gen:mach},r4code:{name:'🔢 Letter number codes',gen:ncode},r4hid:{name:'🔍 Hidden words',gen:hid},r4mat:{name:'🔳 Shape grids',gen:mat}}});
/* music: bass clef, time signatures, orchestra families */
ACAD.topic('a-mus',{id:'m4-more',name:'Instruments and time signatures',y:4,skills:{
 m4fam:{name:'🎻 Orchestra families',items:[
  ['Which family is the violin in?','strings',['brass','woodwind','percussion'],'','You play a violin by drawing a bow across its strings, or plucking them. Instruments played on strings are in the strings family.'],['Which family is the trumpet in?','brass',['strings','woodwind','percussion'],'','You play a trumpet by buzzing your lips into a metal mouthpiece. Instruments played that way are in the brass family.'],
  ['Which family is the flute in?','woodwind',['brass','strings','percussion'],'','You play a flute by blowing across a hole. Most flutes are metal, but the family goes by how the sound is made, and blowing across a hole makes it woodwind.'],['Which family are the timpani in?','percussion',['strings','brass','woodwind'],'','Timpani are big drums shaped like bowls, and you hit them with sticks. Instruments you hit, shake or scrape are percussion.'],
  ['Which family is the cello in?','strings',['woodwind','brass','percussion'],'','You play a cello by drawing a bow across its strings, or plucking them, so it is in the strings family.'],['Which family is the clarinet in?','woodwind',['strings','brass','percussion'],'','You play a clarinet by blowing through a mouthpiece with a thin reed on it. Reed instruments like this are woodwind.'],
  ['Which family is the French horn in?','brass',['woodwind','strings','percussion'],'','You play a French horn by buzzing your lips into a metal mouthpiece, so it is in the brass family.'],['Which family is the xylophone in?','percussion',['brass','strings','woodwind'],'','You play a xylophone by hitting its wooden bars with beaters. Instruments you hit are percussion.'],
  ['Which family is the oboe in?','woodwind',['brass','strings','percussion'],'','You play an oboe by blowing through a double reed, two thin reeds tied together. Reed instruments are woodwind.'],['Which family is the tuba in?','brass',['strings','woodwind','percussion'],'','You play a tuba by buzzing your lips into a big metal mouthpiece. It is the lowest instrument of the brass family.'],
  ['Which is the biggest, lowest instrument of the string family?','the double bass',['the violin','the viola','the cello'],'','In the string family, the bigger the instrument, the lower it sounds. The double bass is so tall that players stand up or sit on a high stool, so it is the biggest and lowest.'],['Who leads the orchestra by waving a baton?','the conductor',['the composer','the soloist','the leader of the brass'],'','The conductor stands at the front and waves a baton, a thin stick, to show the beat and keep every player together.'],
  ['Which family is the bassoon in?','woodwind',['brass','strings','percussion'],'','You play a bassoon by blowing through a double reed, like an oboe, so it is woodwind. It plays the low notes of the woodwind family.']]},
 m4time:{name:'⏱️ Time signatures',items:[
  ['In 4/4 time, how many beats are in a bar?','4',['2','3','6'],'','The top number of a time signature tells you how many beats are in each bar. In four-four time the top number is 4, so there are 4 beats.'],['In 3/4 time, how many beats are in a bar?','3',['2','4','6'],'','The top number of a time signature tells you how many beats are in each bar. In three-four time the top number is 3, so there are 3 beats.'],['In 2/4 time, how many beats are in a bar?','2',['3','4','6'],'','The top number of a time signature tells you how many beats are in each bar. In two-four time the top number is 2, so there are 2 beats.'],
  ['Which time signature is a waltz usually in?','3/4',['4/4','2/4','6/8'],'','A waltz is a dance that goes ONE, two, three, ONE, two, three. That is 3 beats in a bar, so it is three-four time.'],['Which time signature is a march usually in?','2/4',['3/4','5/4','7/8'],'','A march goes left, right, left, right, one beat for each foot. That is 2 beats in a bar, so it is often two-four time.'],['What does the top number of a time signature tell you?','how many beats in a bar',['how loud to play','which note is first','how fast to play'],'','The top number counts the beats in every bar. In three-four time there are 3 beats in a bar, and in four-four time there are 4.'],
  ['What does 4 on the bottom of a time signature mean?','the beat is a crotchet',['the beat is a minim','play four times','play loudly'],'','The bottom number tells you which note is one beat. A 4 means a quarter of a semibreve, which is a crotchet, so each beat is a crotchet.'],['In 4/4 time, how many minims fill a bar?','2',['1','4','3'],'','A bar of four-four time has 4 beats, and a minim lasts 2 beats. 2 + 2 = 4, so 2 minims fill the bar.'],['In 3/4 time, how many crotchets fill a bar?','3',['2','4','6'],'','A bar of three-four time has 3 beats, and a crotchet lasts 1 beat. 1 + 1 + 1 = 3, so 3 crotchets fill the bar.'],
  ['In 4/4 time, how many quavers fill a bar?','8',['4','6','2'],'','A quaver lasts half a beat, so 2 quavers make 1 beat. A bar of four-four time has 4 beats, and 4 × 2 = 8, so 8 quavers fill the bar.'],['In 4/4 time, which single note fills a whole bar?','a semibreve',['a minim','a crotchet','a quaver'],'','A bar of four-four time has 4 beats, and a semibreve lasts 4 beats, so one semibreve fills the whole bar.'],['Which time signature is also called common time?','4/4',['3/4','2/4','6/8'],'','Four beats in a bar is the most common time in music, so four-four is called common time. It is sometimes written as a big C.'],
  ['In 2/4 time, which single note fills a bar?','a minim',['a semibreve','a quaver','a crotchet'],'','A bar of two-four time has 2 beats, and a minim lasts 2 beats, so one minim fills the bar.']]}}});
/* art: great artists (recognise and describe, not imitate) */
ACAD.topic('a-art',{id:'a4-artists',name:'Great artists',y:4,skills:{
 a4art:{name:'🖼️ Who painted it?',items:[
  ['Who painted Sunflowers and The Starry Night?','Vincent van Gogh',['Claude Monet','Pablo Picasso','Leonardo da Vinci']],['Who painted the Mona Lisa?','Leonardo da Vinci',['Vincent van Gogh','Henri Matisse','Frida Kahlo']],
  ['Who painted many pictures of water lilies in his garden?','Claude Monet',['Pablo Picasso','Andy Warhol','L. S. Lowry']],['Who painted busy northern towns full of matchstick people?','L. S. Lowry',['Claude Monet','Leonardo da Vinci','Georgia O\'Keeffe']],
  ['Who made colourful cut-out paper shapes like The Snail?','Henri Matisse',['Vincent van Gogh','J. M. W. Turner','Leonardo da Vinci']],['Who helped start Cubism, painting faces from many sides at once?','Pablo Picasso',['Claude Monet','John Constable','L. S. Lowry']],
  ['Who painted The Hay Wain, a Suffolk river scene?','John Constable',['Pablo Picasso','Andy Warhol','Frida Kahlo']],['Who painted stormy seas and glowing sunsets, like the one in The Fighting Temeraire?','J. M. W. Turner',['Henri Matisse','Andy Warhol','Frida Kahlo']],
  ['Which Mexican artist painted many self-portraits with flowers?','Frida Kahlo',['Claude Monet','John Constable','Leonardo da Vinci']],['Who made pop art prints of soup cans?','Andy Warhol',['John Constable','Vincent van Gogh','Leonardo da Vinci']],
  ['Who painted giant close-up flowers in America?','Georgia O\'Keeffe',['L. S. Lowry','J. M. W. Turner','Pablo Picasso']],['Which sculptor made smooth curved shapes with holes, like Reclining Figure?','Henry Moore',['Andy Warhol','Claude Monet','Frida Kahlo']],
  ['Who painted the ceiling of the Sistine Chapel?','Michelangelo',['Vincent van Gogh','Andy Warhol','L. S. Lowry']]]},
 a4move:{name:'🖌️ Art movements',items:[
  ['Which artists painted light and colour quickly, outdoors?','the Impressionists',['the Cubists','the Pop artists','the Romans']],['What kind of artist was Claude Monet?','an Impressionist',['a Cubist','a Pop artist','a cave painter']],
  ['Pablo Picasso is best known for...','Cubism',['Impressionism','Pop art','cave painting']],['Andy Warhol is best known for...','Pop art',['Cubism','Impressionism','mosaics']],
  ['Where were the oldest paintings found?','on cave walls',['on canvas in shops','on phones','on cars']],['Which period gave us the Mona Lisa?','the Renaissance',['the Stone Age','Pop art','the Victorians']],
  ['What do we call art made of small dots of colour, like Seurat\'s?','pointillism',['Cubism','Pop art','sculpture']],['What is a sculpture?','a 3D artwork',['a flat drawing','a poem','a song']],
  ['What is a self-portrait?','a picture an artist makes of themselves',['a picture of a dog','a map','a landscape']],['What does an architect design?','buildings',['clothes','songs','gardens only']],
  ['Who designed St Paul\'s Cathedral in London?','Sir Christopher Wren',['Henry Moore','Andy Warhol','Claude Monet']],['Which designer made famous patterned wallpapers with leaves and birds?','William Morris',['Pablo Picasso','L. S. Lowry','J. M. W. Turner']],
  ['What do we call a painting done on wet plaster?','a fresco',['a collage','a print','a mosaic']]]}}});
})();
