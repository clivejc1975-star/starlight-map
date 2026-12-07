/* musart wiring: Academy Music School (a-mus), Art Gallery (a-art), Puzzle Chamber (a-rsn).
   Picture-fidelity thread, MUSIC + ART + REASONING worker, 6 Dec 2026. Needs lands/figs-musart-extra.js (loaded before fig-wire-core.js).
   Skill ids and step order are untouched. Generators replaced with PICW.lkGen keep the same question logic, answers and option sets. */
(function(){if(!window.PICW||!window.LK||!LK.LANDS['a-mus'])return;
const K=LK,{rnd,pick,shuffle}=K,F=(k,p)=>PIC.has(k)?PIC.fig(k,p):'';
const row=(...a)=>{a=a.filter(Boolean);return a.length>1?`<div class="pic-row">${a.join('')}</div>`:(a[0]||'')};
/* real image with no caption and a neutral alt, for items where the artist / composer / term is the answer (the credit line can name the artist) */
const img=(k)=>{const h=PIC.img(k,{cap:false});return h?h.replace(/alt="[^"]*"/,'alt="picture"'):''};
const imgIf=(k,re)=>{const m=(window.FIMG||{})[k];return m&&re.test((m.alt||'')+' '+(m.page||''))?img(k):''};
const selfPortrait=()=>imgIf('rembrandt',/self/i)||imgIf('kahlo',/self/i);
const byQ=(land,id,map)=>PICW.lk(land,id,Q=>{const f=map[Q.key];return f?f(Q):''});

/* ================= MUSIC ================= */
const LET='CDEFGAB';const pitchOf=st=>{const n=st+30;return LET[n%7]+Math.floor(n/7)};/* treble step 0 = E4 (bottom line) */
const NN=['C','D','E','F','G','A','B'];const nameOf=st=>NN[(st+2+70)%7];
const DUR={semibreve:'w',minim:'h',crotchet:'q',quaver:'e'};
const n1=k=>F('note1',{d:DUR[k]});
/* m3note: same question (steps -2..9 = C4..G5), now on an engraved stave */
PICW.lkGen('a-mus','m3note',()=>{const st=rnd(-2,9);const a=nameOf(st);const o=shuffle([a,...shuffle(NN.filter(x=>x!==a)).slice(0,3)]);
 return{key:'note'+st,say:'What is the name of this note?',html:`<div class="ac-pic">${F('stave',{notes:[{p:pitchOf(st),d:'q'}],w:250})}</div>`,opts:o,hear:o,ans:o.indexOf(a),wordy:true,why:(st===-2?`This note sits on a short extra line below the stave. That note is middle C.`:st===-1?`This note sits just under the bottom line. The bottom line is E, and one step below E is D.`:st===9?`This note sits just above the top line. The top line is F, and one step above F is G.`:st%2===0?`This note sits on the ${['bottom','second','middle','fourth','top'][st/2]} line. The lines from the bottom up are E, G, B, D, F, so it is ${a}.`:`This note sits in the ${['bottom','second','third','top'][(st-1)/2]} space. The spaces from the bottom up spell FACE: F, A, C, E. So it is ${a}.`)}});
/* m3val: same three question types, Bravura note values */
const VAL={semibreve:'4 beats',minim:'2 beats',crotchet:'1 beat',quaver:'half a beat'};
if(PIC.has('note1'))PICW.lkGen('a-mus','m3val',()=>{const t=rnd(0,2);const ks=Object.keys(VAL);const k=pick(ks);
 if(t===0){const o=shuffle(ks);return{key:'v0'+k,say:'Which note is a '+k+'?',html:'',opts:o.map(n1),ans:o.indexOf(k),why:`This is a ${k}. It lasts ${VAL[k]}.`}}
 if(t===1){const o=shuffle(Object.values(VAL));return{key:'v1'+k,say:'How long does this note last?',html:`<div class="ac-pic">${n1(k)}</div>`,opts:o,hear:o,ans:o.indexOf(VAL[k]),wordy:true,why:`It's a ${k}. It lasts ${VAL[k]}.`}}
 const o=shuffle(ks);return{key:'v2'+k,say:'What is this note called?',html:`<div class="ac-pic">${n1(k)}</div>`,opts:o,hear:o,ans:o.indexOf(k),wordy:true,why:`It's a ${k}. It lasts ${VAL[k]}.`}});
/* m3bar: same sums of minims, crotchets and quavers, written on a stave */
PICW.lkGen('a-mus','m3bar',()=>{const B={semibreve:4,minim:2,crotchet:1,quaver:0.5};let seq,n;
 do{seq=[];n=0;const len=rnd(2,4);for(let i=0;i<len;i++){const k=pick(['minim','crotchet','crotchet','quaver']);seq.push(k);n+=B[k]}}while(n%1!==0||n>6);
 const o=shuffle(shuffle(['1','2','3','4','5','6'].filter(x=>x!==String(n))).slice(0,3).concat(String(n)));
 const notes=seq.map(k=>({p:pick(['G4','A4','B4','C5','D5']),d:DUR[k]}));
 return{key:'bar'+seq.join(),say:'How many beats altogether?',html:`<div class="ac-pic">${F('stave',{notes,w:150+seq.length*62})}</div>`,opts:o,hear:o,ans:o.indexOf(String(n)),wordy:true,why:seq.map((k,i)=>(i?k:k[0].toUpperCase()+k.slice(1))+' '+(B[k]===0.5?'½':B[k])).join(' + ')+` = ${n} ${n===1?'beat':'beats'}.`}});
const S=o=>()=>F('stave',o);const q4=p=>[0,1,2,3].map(()=>({p:p||'B4',d:'q'}));
byQ('a-mus','m3word',{
 'What does forte mean?':S({notes:q4('G4'),dyn:'f',w:330}),'What does piano mean in music?':S({notes:q4('G4'),dyn:'p',w:330}),
 'What does pitch mean?':S({notes:[{p:'C4',d:'q'},{p:'E4',d:'q'},{p:'G4',d:'q'},{p:'C5',d:'q'},{p:'E5',d:'q'},{p:'G5',d:'q'}],w:420}),
 'What do we call the five lines music is written on?':S({notes:[],w:300}),'What do we call the sign at the start of the stave for high notes?':S({notes:[],w:300}),
 'What does crescendo mean?':S({notes:[{p:'E4',d:'q'},{p:'F4',d:'q'},{p:'G4',d:'q'},{p:'A4',d:'q'}],hairpin:'<',w:360}),
 'What does diminuendo mean?':S({notes:[{p:'A4',d:'q'},{p:'G4',d:'q'},{p:'F4',d:'q'},{p:'E4',d:'q'}],hairpin:'>',w:360}),
 'What is a rest in music?':S({notes:[{rest:'q'},{rest:'h'}],w:260}),
 'What separates music into bars?':S({time:'4/4',notes:[...q4('G4'),{p:'A4',d:'h'},{p:'G4',d:'h'}],bars:[3],w:440})});
/* m4time: bars that really add up to the time signature; never a full bar where the count is the answer */
const sig=(time,notes)=>()=>F('stave',{time,notes:notes||[],w:notes&&notes.length?150+notes.length*62:240});
byQ('a-mus','m4time',{
 'In 4/4 time, how many beats are in a bar?':sig('4/4',[{p:'B4',d:'h'},{p:'G4',d:'q'},{p:'A4',d:'q'}]),
 'In 3/4 time, how many beats are in a bar?':sig('3/4',[{p:'B4',d:'h'},{p:'G4',d:'q'}]),
 'In 2/4 time, how many beats are in a bar?':sig('2/4',[{p:'G4',d:'q'},{p:'A4',d:'q'}]),
 'What does the top number of a time signature tell you?':sig('3/4',[{p:'G4',d:'q'},{p:'A4',d:'q'},{p:'B4',d:'q'}]),
 'What does 4 on the bottom of a time signature mean?':sig('2/4',[{p:'G4',d:'q'},{p:'B4',d:'q'}]),
 'In 4/4 time, how many minims fill a bar?':()=>row(sig('4/4')(),n1('minim')),
 'In 3/4 time, how many crotchets fill a bar?':()=>row(sig('3/4')(),n1('crotchet')),
 'In 4/4 time, how many quavers fill a bar?':()=>row(sig('4/4')(),n1('quaver')),
 'In 4/4 time, which single note fills a whole bar?':sig('4/4'),'Which time signature is also called common time?':sig('C'),
 'In 2/4 time, which single note fills a bar?':sig('2/4')});
/* m6thy: sharps, flats, naturals, dynamics, staccato, slur, chord, dotted note */
byQ('a-mus','m6thy',{
 'What does a sharp sign (♯) do to a note?':S({notes:[{p:'F4',d:'q'},{p:'F4',d:'q',acc:'#'}],w:260}),
 'What does a flat sign (♭) do to a note?':S({notes:[{p:'B4',d:'q'},{p:'B4',d:'q',acc:'b'}],w:260}),
 'What does a natural sign (♮) do?':S({notes:[{p:'F4',d:'q',acc:'#'},{p:'F4',d:'q',acc:'n'}],w:260}),
 'What does pp (pianissimo) mean?':S({notes:q4('G4'),dyn:'pp',w:330}),'What does ff (fortissimo) mean?':S({notes:q4('G4'),dyn:'ff',w:330}),
 'What does mf (mezzo forte) mean?':S({notes:q4('G4'),dyn:'mf',w:330}),
 'What does staccato mean?':S({notes:[{p:'G4',d:'q',stac:true},{p:'A4',d:'q',stac:true},{p:'B4',d:'q',stac:true},{p:'G4',d:'q',stac:true}],w:330}),
 'What does legato mean?':()=>F('chord',{chords:[['C4'],['D4'],['E4'],['F4']],slur:true}),
 'What is a chord?':()=>F('chord',{chords:[['C4','E4','G4']]}),'Which notes make a C major chord?':()=>F('chord',{chords:[['C4','E4','G4']]}),
 'What does a dot after a note do?':S({time:'3/4',notes:[{p:'G4',d:'h',dot:true}],w:240})});
/* m4fam: instrument photos (the double bass item shows none: the photo would show the answer) */
byQ('a-mus','m4fam',Object.fromEntries([['violin','violin'],['trumpet','trumpet'],['flute','flute'],['timpani','timpani'],['cello','cello'],['clarinet','clarinet'],['French horn','french_horn'],['xylophone','xylophone'],['oboe','oboe'],['tuba','tuba'],['bassoon','bassoon']].map(([n,k])=>[n==='timpani'?'Which family are the timpani in?':`Which family is the ${n} in?`,()=>PIC.img(k)])));
/* m5comp: composer portraits, no caption (the composer is the answer) */
byQ('a-mus','m5comp',{'Which composer wrote The Four Seasons?':()=>img('vivaldi'),'Which composer kept writing music after he went deaf?':()=>img('beethoven'),
 'Which composer, who wrote music from the age of five, later composed The Magic Flute?':()=>img('mozart'),'Which composer wrote The Planets suite?':()=>img('holst'),'Which composer wrote The Nutcracker ballet?':()=>img('tchaikovsky'),
 'Which composer wrote the Hallelujah chorus in Messiah?':()=>img('handel'),'Which English composer wrote Land of Hope and Glory?':()=>img('elgar'),'Which composer wrote Peter and the Wolf?':()=>img('prokofiev'),
 'Which composer wrote the Brandenburg Concertos?':()=>img('bach'),'Which Polish composer wrote many piano pieces called nocturnes?':()=>img('chopin'),
 'Which composer wrote The Carnival of the Animals?':()=>img('saintsaens'),'Which composer wrote Swan Lake?':()=>img('tchaikovsky')});
/* m5era: periods of Western music to scale. Conventional approximate dates (Medieval c.500-1400, Renaissance 1400-1600, Baroque 1600-1750,
   Classical 1750-1820, Romantic 1820-1900, 20th century 1900-2000): Wikipedia "Dates of classical music eras"; WETA "Guide to the historical periods of classical music". */
const ERA=()=>F('timeline',{from:1000,to:2000,w:640,tick:100,title:'Periods of Western music (approximate dates)',
 spans:[[1000,1400,'Medieval (began c. 500) …'],[1400,1600,'Renaissance'],[1600,1750,'Baroque'],[1750,1820,'Classical'],[1820,1900,'Romantic'],[1900,2000,'20th century']],
 src:'Approximate conventional dates: Wikipedia, Dates of classical music eras (en.wikipedia.org/wiki/Musical_era); WETA, Guide to historical periods of classical music'});
byQ('a-mus','m5era',{'Bach, Vivaldi and Handel were...':ERA,'Mozart and Haydn were...':ERA,'Tchaikovsky and Chopin were...':ERA});

PICW.spec('a-mus','m3note',{subj:'mus',y:3});PICW.spec('a-mus','m3val',{subj:'mus',y:3});PICW.spec('a-mus','m3bar',{subj:'mus',y:3});
PICW.spec('a-mus','m3word',{subj:'mus',y:3,cov:0.55,note:'9 of 13: tempo, allegro, adagio and beat are word meanings with nothing to engrave'});
PICW.spec('a-mus','m4time',{subj:'mus',y:4,cov:0.7,note:'11 of 13: waltz and march items would show the answer as a time signature'});
PICW.spec('a-mus','m6thy',{subj:'mus',y:6,cov:0.7,note:'11 of 13: semitones-in-an-octave and a tempo have no notation that does not give the answer'});
PICW.spec('a-mus','m4fam',{subj:'mus',y:4,cov:0.7,note:'instrument photos (images pending); double bass and conductor items: a photo would show the answer'});
PICW.spec('a-mus','m5comp',{subj:'mus',y:5,cov:0.8,note:'composer portraits, no caption; Britten has no public-domain portrait'});
PICW.spec('a-mus','m5era',{subj:'his',y:5,cov:0.08,note:'3 of 13: the to-scale timeline sits on the which-period-was-this-composer items; on "which came first" and "when was the Classical period" it would print the answer; the rest are definitions (opera, symphony, choir) or pop/jazz facts'});

/* ================= ART ================= */
const MIX={'Red and yellow make...':['red','yellow'],'Blue and yellow make...':['blue','yellow'],'Red and blue make...':['red','blue']};
const wheel=()=>F('colourWheelPlain');
byQ('a-art','a3mix',Object.assign({'Which are the three primary colours in painting?':wheel,'What are orange, green and purple called?':wheel,
 'What do you add to a colour to make a tint?':()=>F('tones',{which:'tint'}),'What do you add to a colour to make a shade?':()=>F('tones',{which:'shade'}),
 'Which is a warm colour?':wheel,'Which is a cool colour?':wheel,'What is the colour opposite red on the colour wheel?':wheel,'What is the colour opposite blue on the colour wheel?':wheel,
 'What is the colour opposite yellow on the colour wheel?':wheel,'Colours opposite each other on the wheel are called...':wheel},
 Object.fromEntries(Object.entries(MIX).map(([q,ab])=>[q,()=>F('paintMix',{ab})]))));
byQ('a-art','a3tool',{'What is shading with lots of crossing lines called?':()=>F('swatch',{k:'cross'}),'What is shading with tiny dots called?':()=>F('swatch',{k:'stipple'}),
 'What do we call how light or dark something is?':()=>F('swatch',{k:'tone'}),
 'What is a drawing of a bowl of fruit or objects called?':()=>img('sunflowers'),'What is a picture of a person called?':()=>img('mona'),
 'What is a picture of countryside called?':()=>img('haywain'),'What is a picture of yourself called?':selfPortrait});
byQ('a-art','a4art',{'Who painted Sunflowers and The Starry Night?':()=>img('starry')||img('sunflowers'),'Who painted the Mona Lisa?':()=>img('mona'),
 'Who painted many pictures of water lilies in his garden?':()=>img('lilies'),'Who painted The Hay Wain, a Suffolk river scene?':()=>img('haywain'),
 'Who painted stormy seas and glowing sunsets, like the one in The Fighting Temeraire?':()=>img('temeraire'),'Which Mexican artist painted many self-portraits with flowers?':()=>img('kahlo'),
 'Which sculptor made smooth curved shapes with holes, like Reclining Figure?':()=>img('moore'),'Who painted the ceiling of the Sistine Chapel?':()=>img('sistine')||img('adam')});
byQ('a-art','a4move',{'Which artists painted light and colour quickly, outdoors?':()=>img('impression'),'What kind of artist was Claude Monet?':()=>img('lilies'),
 'Which period gave us the Mona Lisa?':()=>img('mona'),"What do we call art made of small dots of colour, like Seurat's?":()=>img('seurat'),
 'What is a sculpture?':()=>img('moore')||img('angel'),'What is a self-portrait?':selfPortrait,'What does an architect design?':()=>img('stpauls'),
 "Who designed St Paul's Cathedral in London?":()=>img('stpauls'),'Which designer made famous patterned wallpapers with leaves and birds?':()=>img('morris'),
 'What do we call a painting done on wet plaster?':()=>img('fresco')});
byQ('a-art','a5tech',{'Which paint is see-through and used with lots of water?':()=>img('watercolour'),'Which paint dries very slowly and was used by great painters long ago, like Leonardo?':()=>img('mona'),
 'What is printing?':()=>img('wave'),'What is perspective in drawing?':()=>F('perspectiveQ',{}),'What is the line where the land meets the sky called?':()=>F('perspectiveQ',{hl:'horizon',lines:false}),
 'What is the point where lines meet in the distance in a perspective drawing called?':()=>F('perspectiveQ',{hl:'vp'}),'What part of a picture is nearest to you?':()=>F('perspectiveQ',{hl:'fore',lines:false}),
 'What do we call a 3D artwork carved from stone or modelled in clay?':()=>img('moore')||img('hepworth')});
byQ('a-art','a6his',{'Who painted Girl with a Pearl Earring?':()=>img('pearl'),'Which artist painted The Scream?':()=>img('scream'),
 'Which sculptor made the Angel of the North?':()=>img('angel'),'Which Yorkshire-born sculptor, who worked in St Ives, made smooth abstract forms with holes?':()=>img('hepworth'),
 'Which Japanese artist made the woodblock print The Great Wave?':()=>img('wave'),'Which art gallery in London is in an old power station?':()=>img('tate'),
 'Which Renaissance artist designed flying machines in his notebooks?':()=>img('flying')});
PICW.spec('a-art','a3mix',{subj:'art',y:3,min:3,cov:0.9,note:'colour theory is a diagram topic (level 3); level 4 on the art ladder is for named artworks. Mixing items show paint + paint = ?, not the wheel, so the answer is never printed'});
PICW.spec('a-art','a3tool',{subj:'art',y:3,min:3,cov:0.4,note:'7 of 13: unlabelled shading swatches and real paintings for still life / portrait / landscape / self-portrait (images pending); pencil-grade items show none because a labelled grade scale prints the answer'});
PICW.spec('a-art','a4art',{subj:'art',y:4,cov:0.45,note:'8 of 13 show the real work, no caption. No artwork for Lowry, Picasso, Warhol, O\'Keeffe: in copyright; Matisse\'s The Snail: no image in the set'});
PICW.spec('a-art','a4move',{subj:'art',y:4,cov:0.6,note:'10 of 13. No artwork for Picasso and Warhol: in copyright; the cave-painting item would show the answer'});
PICW.spec('a-art','a5tech',{subj:'art',y:5,min:3,cov:0.45,note:'8 of 13: perspective diagrams (level 3, unlabelled with a red ? on the part asked) and real works (level 4); acrylic, collage, firing, mood board and palette knife have no relevant artwork'});
PICW.spec('a-art','a6his',{subj:'art',y:6,cov:0.4,note:'7 of 13. No artwork for Dalí, Hirst, Pollock, Banksy, Hockney: in copyright; abstract-art item: no suitable image in the set'});

/* ================= REASONING ================= */
/* r3rot: same rule (turn 45° or 90° clockwise each step, 4 shown, find the 5th), drawn shapes in exact steps */
/* audit 7 Dec 2026: Year 3 turns are quarter turns (a right angle), clockwise (d 2) or anticlockwise (d 6); the wrong options are the shape turned the wrong way, not turned again, or turned only an eighth */
PICW.lkGen('a-rsn','r3rot',()=>{const k=pick(['flag','arrow','L']),st=rnd(0,7),d=pick([2,6]);const r=i=>((st+d*i)%8)*45;
 const ans=(st+d*4)%8;const w=[...new Set([(ans+4)%8,(st+d*3)%8,(ans+1)%8,(ans+7)%8])].filter(x=>x!==ans);const o=shuffle([ans,...w.slice(0,3)]);
 return{key:'rot|'+st+d+k,say:'Which shape comes next?',html:`<div class="ac-pic">${F('nvrRotate',{k,seq:[r(0),r(1),r(2),r(3),null]})}</div>`,opts:o.map(x=>F('nvrOpt',{k,r:x*45})),ans:o.indexOf(ans),why:`The shape turns a quarter turn ${d===2?'clockwise':'anticlockwise'} each time, so shape 5 is shape 4 turned a quarter turn ${d===2?'clockwise':'anticlockwise'} once more.`}});
/* r4mat: same Latin-square rule (each row and column has one of each), drawn shapes; the missing cell moves */
const COL={circle:'#e56b6f',square:'#6a9be0',triangle:'#5cb85c',star:'#f2c46d',pentagon:'#c39bd3',hexagon:'#f08a24'};
/* audit 7 Dec 2026 (Year 4): two rules at once. Each row has one of each shape, and each column has its own colour,
   so the answer needs the row (which shape) AND the column (which colour). The wrong options get one rule right and the other wrong. */
const MCOL={red:'#e56b6f',blue:'#6a9be0',green:'#5cb85c',orange:'#f08a24'};
if(PIC.has('nvrGrid'))PICW.lkGen('a-rsn','r4mat',()=>{const SH=Object.keys(COL);const [a,b,c]=shuffle(SH).slice(0,3);const rows=shuffle([[a,b,c],[b,c,a],[c,a,b]]);const cols=shuffle(Object.keys(MCOL)).slice(0,3);
 const mi=rnd(0,2),mj=rnd(0,2),ans=rows[mi][mj],ac=cols[mj];const cellOf=(s,cn)=>({s,c:MCOL[cn]});const grid=rows.map((r,i)=>r.map((s,j)=>i===mi&&j===mj?null:cellOf(s,cols[j])));
 const oc=shuffle(cols.filter(x=>x!==ac)),os=shuffle([a,b,c].filter(x=>x!==ans));
 const op=shuffle([[ans,ac],[ans,oc[0]],[os[0],ac],[os[1],oc[1]]]);const ai=op.findIndex(x=>x[0]===ans&&x[1]===ac);
 return{key:'mat|'+rows.flat().join()+','+cols.join()+mi+mj,say:'Which shape completes the grid? Look along its row and down its column.',html:`<div class="ac-pic">${F('nvrGrid',{grid})}</div>`,
  opts:op.map(([s,cn])=>F('nvrCell',{c:cellOf(s,cn)})),hear:op.map(([s,cn])=>`the ${cn} ${s}`),ans:ai,g:{rows,cols,mi,mj},
  why:`Row ${mi+1} has a ${rows[mi].filter((_,j)=>j!==mj).join(' and a ')}, so the missing shape is a ${ans}. Everything in column ${mj+1} is ${ac}. So it is the ${ac} ${ans}.`}});
/* r5dice: dice nets with only the asked face and a "?" (no other faces, so the answer cannot come from the missing number); solids; clock */
const DN={1:[0,1,0,null,0,0],2:[2,0,0,0,0,null],3:[0,0,3,0,null,0]};
byQ('a-rsn','r5dice',{'On a dice, opposite faces add to 7. What is opposite 1?':()=>F('diceNetQ',{faces:DN[1]}),'On a dice, opposite faces add to 7. What is opposite 2?':()=>F('diceNetQ',{faces:DN[2]}),
 'On a dice, opposite faces add to 7. What is opposite 3?':()=>F('diceNetQ',{faces:DN[3]}),'How many faces does a cube have?':()=>F('solid3d',{k:'cube'}),
 'How many edges does a cube have?':()=>F('solid3d',{k:'cube'}),'How many vertices (corners) does a cube have?':()=>F('solid3d',{k:'cube'}),
 'How many faces does a square-based pyramid have?':()=>F('solid3d',{k:'square-based pyramid'}),'How many edges does a triangular prism have?':()=>F('solid3d',{k:'triangular prism'}),
 'How many faces does a triangular prism have?':()=>F('solid3d',{k:'triangular prism'}),'A clock hand at 12 turns a quarter turn clockwise. Where does it point?':()=>F('clockHand',{at:12}),
 'A clock hand at 3 turns three quarters of a turn clockwise. Where does it point?':()=>F('clockHand',{at:3}),
 'How many edges does a square-based pyramid have?':()=>F('solid3d',{k:'square-based pyramid'}),'How many vertices does a triangular prism have?':()=>F('solid3d',{k:'triangular prism'}),
 'A clock hand at 2 turns 180° clockwise. Where does it point?':()=>F('clockHand',{at:2})});
PICW.spec('a-rsn','r3rot',{subj:'nvr',y:3});PICW.spec('a-rsn','r4mat',{subj:'nvr',y:4});
PICW.spec('a-rsn','r5dice',{subj:'nvr',y:5,cov:0.62,note:'14 of 22: the half-turn, letter-symmetry, two-dice, degrees and pentagonal/hexagonal prism items have no drawing'});
const VR='verbal reasoning: letters, words and codes are the content',NR='numerical reasoning: numbers are the content';
[['r3seq',NR],['r3let',VR],['r3code',VR],['r3ana',VR],['r3odd',VR+' (word categories)'],['r4mach',NR],['r4code',VR],['r4hid',VR],['r5pair',VR],['r5brk',NR],['r5syn',VR],['r5odd',VR+' (word categories)'],['r6code',VR],['r6comp',VR],['r6grid',NR],['r6speed',NR+' (mental arithmetic)']]
 .forEach(([id,why])=>PICW.spec('a-rsn',id,{need:false,why}));
})();
