/* Year 3 music (reading notation) and art (colour theory and sketchbook words). */
(function(){const K=LK,{rnd,pick,shuffle}=K;
/* treble staff: step 0 = E4 (bottom line). Steps -2..9 = C4..G5 */
const NN=['C','D','E','F','G','A','B'];const nameOf=st=>NN[(st+2+7*10)%7];
const staff=(st,head)=>{const y0=150,gap=14;const ys=s=>y0-s*gap/2;let s=`<svg viewBox="0 0 260 190" width="300" height="219"><rect width="260" height="190" rx="16" fill="#fffdf6"/>`;
 for(let i=0;i<5;i++)s+=`<line x1="20" x2="240" y1="${ys(i*2)}" y2="${ys(i*2)}" stroke="#333" stroke-width="2"/>`;
 s+=`<path d="M58 ${ys(-1)}c-6 4-12 2-12-4s8-8 12-2l-6-${gap*6}c-2-10 8-14 10-6s-8 18-18 30-10 26 6 28 16-10 8-18-16-4-14 4" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>`;
 if(st<=-2)s+=`<line x1="138" x2="182" y1="${ys(-2)}" y2="${ys(-2)}" stroke="#333" stroke-width="2"/>`;
 const y=ys(st);s+=`<ellipse cx="160" cy="${y}" rx="10" ry="7.5" transform="rotate(-20 160 ${y})" fill="${head||'#333'}"/>`;
 s+=st<4?`<line x1="169" x2="169" y1="${y}" y2="${y-48}" stroke="#333" stroke-width="2.4"/>`:`<line x1="151" x2="151" y1="${y}" y2="${y+48}" stroke="#333" stroke-width="2.4"/>`;
 return s+'</svg>'};
const noteQ=()=>{const st=rnd(-2,9);const a=nameOf(st);const o=shuffle([a,...shuffle(NN.filter(x=>x!==a)).slice(0,3)]);
 return{key:'note'+st,say:'What is the name of this note?',html:`<div class="ac-pic">${staff(st)}</div>`,opts:o,hear:o,ans:o.indexOf(a),wordy:true,why:(st===-2?`This note sits on a short extra line below the stave. That note is middle C.`:st===-1?`This note sits just under the bottom line. The bottom line is E, and one step below E is D.`:st===9?`This note sits just above the top line. The top line is F, and one step above F is G.`:st%2===0?`This note sits on the ${['bottom','second','middle','fourth','top'][st/2]} line. The lines from the bottom up are E, G, B, D, F, so it is ${a}.`:`This note sits in the ${['bottom','second','third','top'][(st-1)/2]} space. The spaces from the bottom up spell FACE: F, A, C, E. So it is ${a}.`)}};
/* note values drawn as svg */
const sym=(k)=>{const h=(fill)=>`<ellipse cx="30" cy="60" rx="11" ry="8" transform="rotate(-20 30 60)" fill="${fill?'#333':'#fffdf6'}" stroke="#333" stroke-width="3"/>`;
 const stem='<line x1="40" x2="40" y1="58" y2="12" stroke="#333" stroke-width="3"/>';
 const g={semibreve:h(0),minim:h(0)+stem,crotchet:h(1)+stem,quaver:h(1)+stem+'<path d="M40 12c4 14 18 18 14 34" stroke="#333" stroke-width="3.5" fill="none"/>'}[k];
 return `<svg viewBox="0 0 70 80" width="96" height="110"><rect width="70" height="80" rx="12" fill="#fffdf6"/>${g}</svg>`};
const VAL={semibreve:'4 beats',minim:'2 beats',crotchet:'1 beat',quaver:'half a beat'};
const valQ=()=>{const t=rnd(0,2);const ks=Object.keys(VAL);const k=pick(ks);
 if(t===0){const o=shuffle(ks);return{key:'v0'+k,say:'Which note is a '+k+'?',html:'',opts:o.map(sym),ans:o.indexOf(k),why:`This is a ${k}. It lasts ${VAL[k]}.`}}
 if(t===1){const o=shuffle(Object.values(VAL));return{key:'v1'+k,say:'How long does this note last?',html:`<div class="ac-pic">${sym(k)}</div>`,opts:o,hear:o,ans:o.indexOf(VAL[k]),wordy:true,why:`It's a ${k}. It lasts ${VAL[k]}.`}}
 const o=shuffle(ks);return{key:'v2'+k,say:'What is this note called?',html:`<div class="ac-pic">${sym(k)}</div>`,opts:o,hear:o,ans:o.indexOf(k),wordy:true,why:`It's a ${k}. It lasts ${VAL[k]}.`}};
/* add the beats in a bar of two notes */
const barQ=()=>{const B={semibreve:4,minim:2,crotchet:1,quaver:0.5};let seq,n;
 do{seq=[];n=0;const len=rnd(2,4);for(let i=0;i<len;i++){const k=pick(['minim','crotchet','crotchet','quaver']);seq.push(k);n+=B[k]}}while(n%1!==0||n>6);
 const o=shuffle(shuffle(['1','2','3','4','5','6'].filter(x=>x!==String(n))).slice(0,3).concat(String(n)));
 return{key:'bar'+seq.join(),say:'How many beats altogether?',html:`<div class="ac-pic">${seq.map(sym).join(' ')}</div>`,opts:o,hear:o,ans:o.indexOf(String(n)),wordy:true,why:seq.map((k,i)=>(i?k:k[0].toUpperCase()+k.slice(1))+' '+(B[k]===0.5?'½':B[k])).join(' + ')+` = ${n} ${n===1?'beat':'beats'}.`}};
ACAD.topic('a-mus',{id:'m3-read',name:'Reading music',y:3,skills:{
 m3note:{name:'🎼 Notes on the stave',gen:noteQ},m3val:{name:'🎵 How long notes last',gen:valQ},m3bar:{name:'🥁 Beats in a bar',gen:barQ},
 m3word:{name:'📖 Music words',items:[
  ['What does forte mean?','loud',['quiet','fast','slow'],'','Forte is the Italian word for strong. In music it tells you to play loudly. It is written as a letter f.'],['What does piano mean in music?','quiet',['loud','fast','high'],'','Piano is the Italian word for soft. In music it tells you to play quietly. It is written as a letter p.'],
  ['What does tempo mean?','the speed of the music',['how loud it is','how high it is','the words'],'','Tempo is the Italian word for time. In music it means how fast or slow the music goes: its speed.'],['What does pitch mean?','how high or low a sound is',['how fast it is','how loud it is','how long it is'],'','A bird\'s tweet has a high pitch and a big drum has a low pitch. Pitch is how high or low a sound is, not how loud.'],
  ['What do we call the five lines music is written on?','the stave',['the bar','the clef','the beat'],'','Music is written on five lines with four spaces between them. Together they are called the stave.'],['What do we call the sign at the start of the stave for high notes?','the treble clef',['the bass clef','a rest','a bar line'],'','Treble means high. The treble clef sits at the start of the stave for high notes. The bass clef is for low notes.'],
  ['What does crescendo mean?','getting louder',['getting quieter','getting faster','stopping'],'','Crescendo is Italian for growing. In music the sound grows, so it gets louder bit by bit.'],['What does diminuendo mean?','getting quieter',['getting louder','getting faster','getting higher'],'','Diminuendo is Italian for getting smaller. In music the sound gets smaller, so it gets quieter bit by bit.'],
  ['What is a rest in music?','a silence',['a loud note','a fast note','a long word'],'','A rest is a sign that tells you to stop playing for a beat or more. The music has a short silence, then goes on.'],['What does allegro mean?','fast and lively',['slow','very quiet','very loud'],'','Allegro is the Italian word for cheerful. In music it tells you to play fast and lively.'],
  ['What does adagio mean?','slow',['fast','loud','short'],'','Adagio is Italian for at ease. In music it tells you to play slowly and calmly.'],['What separates music into bars?','bar lines',['clefs','rests','stems'],'','A bar line is a line drawn straight down the stave. Bar lines split the music into equal parts called bars.'],
  ['What is the pulse of the music called?','the beat',['the stave','the clef','the lyric'],'','The pulse is the steady count you can clap or tap your foot to, like a heartbeat. In music we call it the beat.']]}}});
ACAD.topic('a-art',{id:'a3-colour',name:'Colour and sketchbooks',y:3,skills:{
 a3mix:{name:'🎨 Mixing colours',items:[
  ['Which are the three primary colours in painting?','red, yellow and blue',['red, green and purple','orange, green and purple','black, white and grey']],
  ['Red and yellow make...','orange',['green','purple','brown']],['Blue and yellow make...','green',['orange','purple','pink']],['Red and blue make...','purple',['green','orange','yellow']],
  ['What are orange, green and purple called?','secondary colours',['primary colours','neutral colours','tints']],
  ['What do you add to a colour to make a tint?','white',['black','green','red']],['What do you add to a colour to make a shade?','black',['white','yellow','glue']],
  ['Which is a warm colour?','orange',['blue','green','purple']],['Which is a cool colour?','blue',['red','orange','yellow']],
  ['What is the colour opposite red on the colour wheel?','green',['orange','pink','purple']],['What is the colour opposite blue on the colour wheel?','orange',['green','purple','red']],
  ['What is the colour opposite yellow on the colour wheel?','purple',['green','orange','red']],['Colours opposite each other on the wheel are called...','complementary',['primary','tints','shades']]]},
 a3tool:{name:'✏️ Sketching words',items:[
  ['What is a sketchbook for?','trying out ideas and practising',['only finished paintings','writing sums','pressing flowers only']],
  ['Which pencil makes the darkest line?','6B',['2H','4H','HB']],['Which pencil makes the lightest line?','4H',['6B','4B','2B']],
  ['What is shading with lots of crossing lines called?','cross-hatching',['stippling','blending','smudging']],['What is shading with tiny dots called?','stippling',['hatching','blending','scribbling']],
  ['What is a drawing of a bowl of fruit or objects called?','a still life',['a portrait','a landscape','a sculpture']],['What is a picture of a person called?','a portrait',['a landscape','a still life','a seascape']],
  ['What is a picture of countryside called?','a landscape',['a portrait','a still life','a self-portrait']],['What is a picture of yourself called?','a self-portrait',['a landscape','a still life','a mural']],
  ['Which tool smudges charcoal or pastel?','a blending stump',['a ruler','a stapler','a sponge roller']],['What is the outside edge of a shape called in drawing?','the outline',['the shade','the tint','the texture']],
  ['What do we call how something feels, like rough or smooth?','texture',['tone','colour','line']],['What do we call how light or dark something is?','tone',['texture','pattern','shape']]]}}});
})();
