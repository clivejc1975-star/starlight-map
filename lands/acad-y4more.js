/* Year 4 reasoning, music and art. */
(function(){const K=LK,{rnd,pick,shuffle}=K;
const mk=(say,ans,wrongs,html,why)=>{const w=[...new Set(wrongs.map(String))].filter(x=>x!==String(ans));const o=shuffle([String(ans),...shuffle(w).slice(0,3)]);
 return{key:say+'|'+(html||''),say,html:html?`<div class="ac-pic" style="font:800 38px 'Baloo 2',sans-serif;letter-spacing:3px">${html}</div>`:'',opts:o.map(K.esc),hear:o,ans:o.indexOf(String(ans)),wordy:true,why:why||('It\'s '+ans+'.')}};
/* number machine: two operations */
const mach=()=>{const a=rnd(2,9),x=rnd(2,12),op=rnd(0,1),b=op?rnd(1,15):rnd(1,Math.min(15,x*a-1));const y=op?x*a+b:x*a-b;const s=op?`× ${a} then + ${b}`:`× ${a} then − ${b}`;
 if(Math.random()<.5)return mk(`A machine does ${s}. What comes out if ${x} goes in?`,y,[y+1,y-1,x*a,op?x+a+b:x+a-b,y+a],'', `${x} × ${a} = ${x*a}, then ${op?'add':'take away'} ${b} makes ${y}.`);
 return mk(`A machine does ${s}. ${y} came out. What went in?`,x,[x+1,x-1,x+2,x+3,y-b,y+b].filter(v=>v>0),'',`Work backwards: ${op?'take away':'add'} ${b}, then divide by ${a}. It was ${x}.`)};
/* letter-number codes: A=1, B=2 ... */
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ';const CW=['CAT','DOG','SUN','HAT','PEN','BUS','CUP','FOX','HEN','JAM','MAP','PIG','BED','KITE','FROG','STAR','MOON','FISH','LAMB','DUCK'];
const num=w=>w.split('').map(c=>AB.indexOf(c)+1).join(' ');
const ncode=()=>{const [a,b]=shuffle(CW.slice());if(Math.random()<.5){const ans=num(b);const bad=[b.split('').map(c=>AB.indexOf(c)+2).join(' '),b.split('').map(c=>AB.indexOf(c)).join(' '),num(b.split('').reverse().join(''))];return mk(`If A is 1, B is 2 and C is 3, then ${a} is ${num(a)}. What is ${b}?`,ans,bad,'',`Count each letter's place in the alphabet: ${b} is ${ans}.`)}
 const ans=b;const bad=CW.filter(x=>x!==b&&x.length===b.length);return mk(`If A is 1, B is 2 and C is 3, which word is ${num(b)}?`,ans,bad,'',`${num(b)} spells ${b}.`)};
/* hidden words across two words */
const hidW=[['The bus topped at the gate.','stop'],['I have a pet ant.','tan'],['He ate a pear.','tea'],['We sat in a car.','tin'],['Tom eats a lot.','meat'],['Her ink was blue.','rink'],['The dog ate it.','gate'],['I ate nuts.','ten'],['Help in the garden.','pin'],['Is the nest full?','hen'],['They know Lily.','owl'],['The car moved.','arm'],['The horse ate hay.','seat'],['Keep earrings safe.','pear']];
const hid=()=>{const [s,w]=pick(hidW);const others=['lamp','frog','ship','nest','drum','kite','sock','bell','moon','gate'].filter(o=>!s.toLowerCase().replace(/[^a-z]/g,'').includes(o));return mk(`Find the word hidden across two words: "${s}"`,w,others,'',`Look across the gap between words: ${w} is hidden in "${s}".`)};
/* matrix of shapes (non-verbal) */
const SH=['🔴','🟦','🔺','⭐','🟢','🟨'];
const mat=()=>{const [a,b,c]=shuffle(SH.slice()).slice(0,3);const rows=[[a,b,c],[b,c,a],[c,a,b]];const ans=rows[2][2];return mk('Which shape completes the grid? Each row and column has one of each.',ans,SH.filter(x=>x!==ans),rows.map((r,i)=>r.map((x,j)=>i===2&&j===2?'❓':x).join(' ')).join('<br>'),'Each row and each column has one of each shape.')};
ACAD.topic('a-rsn',{id:'r4-steps',name:'Machines and hidden words',y:4,skills:{r4mach:{name:'⚙️ Number machines',gen:mach},r4code:{name:'🔢 Letter number codes',gen:ncode},r4hid:{name:'🔍 Hidden words',gen:hid},r4mat:{name:'🔳 Shape grids',gen:mat}}});
/* music: bass clef, time signatures, orchestra families */
ACAD.topic('a-mus',{id:'m4-more',name:'Instruments and time signatures',y:4,skills:{
 m4fam:{name:'🎻 Orchestra families',items:[
  ['Which family is the violin in?','strings',['brass','woodwind','percussion']],['Which family is the trumpet in?','brass',['strings','woodwind','percussion']],
  ['Which family is the flute in?','woodwind',['brass','strings','percussion']],['Which family is the timpani in?','percussion',['strings','brass','woodwind']],
  ['Which family is the cello in?','strings',['woodwind','brass','percussion']],['Which family is the clarinet in?','woodwind',['strings','brass','percussion']],
  ['Which family is the French horn in?','brass',['woodwind','strings','percussion']],['Which family is the xylophone in?','percussion',['brass','strings','woodwind']],
  ['Which family is the oboe in?','woodwind',['brass','strings','percussion']],['Which family is the tuba in?','brass',['strings','woodwind','percussion']],
  ['Which is the biggest, lowest instrument of the string family?','the double bass',['the violin','the viola','the harp']],['Who leads the orchestra by waving a baton?','the conductor',['the composer','the soloist','the leader of the brass']],
  ['Which family is the bassoon in?','woodwind',['brass','strings','percussion']]]},
 m4time:{name:'⏱️ Time signatures',items:[
  ['In 4/4 time, how many beats are in a bar?','4',['2','3','6']],['In 3/4 time, how many beats are in a bar?','3',['2','4','6']],['In 2/4 time, how many beats are in a bar?','2',['3','4','6']],
  ['Which time signature is a waltz usually in?','3/4',['4/4','2/4','6/8']],['Which time signature is a march usually in?','2/4',['3/4','5/4','7/8']],['What does the top number of a time signature tell you?','how many beats in a bar',['how loud to play','which note is first','how fast to play']],
  ['What does 4 on the bottom of a time signature mean?','the beat is a crotchet',['the beat is a minim','play four times','play loudly']],['In 4/4 time, how many minims fill a bar?','2',['1','4','3']],['In 3/4 time, how many crotchets fill a bar?','3',['2','4','6']],
  ['In 4/4 time, how many quavers fill a bar?','8',['4','6','2']],['In 4/4 time, which single note fills a whole bar?','a semibreve',['a minim','a crotchet','a quaver']],['Which time signature is also called common time?','4/4',['3/4','2/4','6/8']],
  ['In 2/4 time, which single note fills a bar?','a minim',['a semibreve','a quaver','a crotchet']]]}}});
/* art: great artists (recognise and describe, not imitate) */
ACAD.topic('a-art',{id:'a4-artists',name:'Great artists',y:4,skills:{
 a4art:{name:'🖼️ Who painted it?',items:[
  ['Who painted Sunflowers and The Starry Night?','Vincent van Gogh',['Claude Monet','Pablo Picasso','Leonardo da Vinci']],['Who painted the Mona Lisa?','Leonardo da Vinci',['Vincent van Gogh','Henri Matisse','Frida Kahlo']],
  ['Who painted many pictures of water lilies in his garden?','Claude Monet',['Pablo Picasso','Andy Warhol','L. S. Lowry']],['Who painted busy northern towns full of matchstick people?','L. S. Lowry',['Claude Monet','Leonardo da Vinci','Georgia O\'Keeffe']],
  ['Who made colourful cut-out paper shapes like The Snail?','Henri Matisse',['Vincent van Gogh','J. M. W. Turner','Leonardo da Vinci']],['Who helped start Cubism, painting faces from many sides at once?','Pablo Picasso',['Claude Monet','John Constable','L. S. Lowry']],
  ['Who painted The Hay Wain, a Suffolk river scene?','John Constable',['Pablo Picasso','Andy Warhol','Frida Kahlo']],['Who painted stormy seas and glowing skies, like The Fighting Temeraire?','J. M. W. Turner',['Henri Matisse','Andy Warhol','Frida Kahlo']],
  ['Which Mexican artist painted many self-portraits with flowers?','Frida Kahlo',['Claude Monet','John Constable','Leonardo da Vinci']],['Who made pop art prints of soup cans?','Andy Warhol',['John Constable','Vincent van Gogh','Leonardo da Vinci']],
  ['Who painted giant close-up flowers in America?','Georgia O\'Keeffe',['L. S. Lowry','J. M. W. Turner','Pablo Picasso']],['Which sculptor made smooth curved shapes with holes, like Reclining Figure?','Henry Moore',['Andy Warhol','Claude Monet','Frida Kahlo']],
  ['Who painted the ceiling of the Sistine Chapel?','Michelangelo',['Vincent van Gogh','Andy Warhol','L. S. Lowry']]]},
 a4move:{name:'🖌️ Art movements',items:[
  ['Which artists painted light and colour quickly, outdoors?','the Impressionists',['the Cubists','the Pop artists','the Romans']],['Claude Monet was an...','Impressionist',['Cubist','Pop artist','Ancient Egyptian']],
  ['Pablo Picasso is best known for...','Cubism',['Impressionism','Pop art','cave painting']],['Andy Warhol is best known for...','Pop art',['Cubism','Impressionism','mosaics']],
  ['Where were the oldest paintings found?','on cave walls',['on canvas in shops','on phones','on cars']],['Which period gave us the Mona Lisa?','the Renaissance',['the Stone Age','Pop art','the Victorians']],
  ['What do we call art made of small dots of colour, like Seurat\'s?','pointillism',['cubism','pop art','sculpture']],['What is a sculpture?','a 3D artwork',['a flat drawing','a poem','a song']],
  ['What is a self-portrait?','a picture an artist makes of themselves',['a picture of a dog','a map','a landscape']],['What does an architect design?','buildings',['clothes','songs','gardens only']],
  ['Who designed St Paul\'s Cathedral in London?','Sir Christopher Wren',['Henry Moore','Andy Warhol','Claude Monet']],['Which designer made famous patterned wallpapers with leaves and birds?','William Morris',['Pablo Picasso','L. S. Lowry','J. M. W. Turner']],
  ['What do we call a painting done on wet plaster?','a fresco',['a collage','a print','a mosaic']]]}}});
})();
