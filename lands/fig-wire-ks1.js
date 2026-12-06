/* ks1 wiring: Reception to Year 2 lands (puz, orc, animals, studio, songs, code, make) and the French lands (lapin, lapin2).
   Picture-fidelity thread, MUSIC + ART + REASONING worker, 6 Dec 2026. Needs lands/figs-musart-extra.js ('rhythm', 'mechanism').
   Skill ids and step order are untouched. Where a spec sets min below the ladder, the note says why (the ladder rung is about
   diagrams or artworks; the picture in that step is an everyday object, where an icon is a true picture). */
(function(){if(!window.PICW||!window.LK)return;const has=l=>!!(LK.LANDS[l]&&LK.LANDS[l].G);
const F=(k,p)=>PIC.has(k)?PIC.fig(k,p):'';const sp=(l,id,o)=>{if(has(l)&&LK.LANDS[l].G[id])PICW.spec(l,id,o)};
const img=k=>{const h=PIC.img(k,{cap:false});return h?h.replace(/alt="[^"]*"/,'alt="picture"'):''};
const NOPIC=why=>({need:false,why});

/* ---------- Orchestra (orc) ---------- */
if(has('orc')){
 const W2N={'ta':'ta','ti-ti':'titi','rest':'rest','ta-a':'taa'};
 /* read (Year 2): real rhythm notation (4/4, crotchet, beamed quavers, crotchet rest, minim) above the tap-along cards */
 PICW.lk('orc','read',Q=>{const pat=String(Q.key||'').replace(/^read/,'').split(',').filter(x=>W2N[x]||x==='titi'||x==='taa');return pat.length?`<div style="display:flex;justify-content:center">${F('rhythm',{pat})}</div>`:''},{replace:true});
 /* match (Year 2): each answer card shows the rhythm in real notation (parsed from the card itself, so it always matches) */
 PICW.lk('orc','match',Q=>{const m0=Q.mount;if(!m0)return '';Q.mount=(box,ans)=>{m0(box,ans);box.querySelectorAll('.lk-opt .oc-rhy').forEach(r=>{const pat=[...r.querySelectorAll('.oc-beat b')].map(b=>W2N[b.textContent.trim()]).filter(Boolean);if(pat.length&&PIC.has('rhythm'))r.outerHTML=F('rhythm',{pat,sm:true})})};return ''});
 /* size (Year 2): instrument photos where we have them, else the existing drawing */
 const IK={'violin':'violin','cello':'cello','double bass':'double_bass','flute':'flute','oboe':'oboe','clarinet':'clarinet','bassoon':'bassoon','trumpet':'trumpet','French horn':'french_horn','tuba':'tuba'};
 PICW.lk('orc','size',Q=>{Q.opts=(Q.opts||[]).map(o=>{const m=/<small>([^<]+)<\/small>/.exec(o);const k=m&&IK[m[1]];const ph=k?PIC.img(k,{cap:false}):'';return ph?ph.replace('<figure class="pic','<figure style="max-width:150px" class="pic')+`<small>${m[1]}</small>`:o});return ''});
 sp('orc','beat',{subj:'mus',y:1});sp('orc','echo',{subj:'mus',y:1});sp('orc','family',{subj:'mus',y:1});
 sp('orc','highlow',NOPIC('listening: she answers from the sound; the arrows are only answer buttons'));
 sp('orc','read',{subj:'mus',y:2});sp('orc','match',{subj:'mus',y:2});
 sp('orc','name',NOPIC('listening: she names the instrument from its sound; the drawn instruments are labelled answer buttons'));
 sp('orc','updown',NOPIC('listening: she hears the tune go up or down; the icons are answer buttons'));
 sp('orc','size',{subj:'mus',y:2,min:2,note:'instrument pictures, not notation (the level-3 music rung is for notation): drawn instruments in true relative size, photos where the image set has them'});}

/* ---------- Studio (art, Year 1-2) ---------- */
if(has('studio')){
 const AQ={'Who painted bright yellow sunflowers in a vase?':'sunflowers','Who painted a swirling night sky full of stars, called The Starry Night?':'starry',
  'Who painted the water lilies in his garden pond in France, again and again?':'lilies','Who painted the Mona Lisa, the lady with the mysterious smile?':'mona',
  'Who made the famous print of a giant wave, with Mount Fuji far behind?':'wave','Who carved smooth sculptures with holes right through them?':'hepworth'};
 PICW.lk('studio','artists',Q=>AQ[Q.key]?img(AQ[Q.key]):'');
 PICW.lk('studio','makers',Q=>Q.key==='Who designed wallpaper and fabric covered in flowers, leaves and birds?'?img('morris'):'');
 sp('studio','artists',{subj:'art',y:1,cov:0.35,note:'6 of 12 show the real work, no caption (images pending). None for Lowry, Goldsworthy: in copyright. Mondrian, Kandinsky, Matisse (The Snail) and Beatrix Potter are public domain but have no image in the set: add keys to raise this'});
 sp('studio','makers',{subj:'art',y:1,cov:0.015,note:'1 of 12 (Morris wallpaper). Clarice Cliff and Calder: in copyright; Wedgwood and Gaudí: no image in the set; the rest are what-does-a-maker-do word questions'});
 sp('studio','paint',NOPIC('painting know-how (brushes, warm and cool, washing the brush): answers are words, no artwork is named'));
 sp('studio','sculpt',NOPIC('sculpting know-how (clay, tools): answers are words, no artwork is named'));
 sp('studio','texture',{subj:'art',y:2,min:1,cov:0.5,note:'texture words with everyday objects (icons) and drawn mark-making; no artwork is named, so the level-4 artwork rung does not apply'});}

/* ---------- Songs ---------- */
sp('songs','shape',{subj:'mus',y:1});
sp('songs','sing',NOPIC('singing choices (happy or sad, high or low): words are the content'));

/* ---------- Animals (science, Year 1-2) ---------- */
sp('animals','groups',{subj:'sci',y:1});sp('animals','diet',{subj:'sci',y:1});sp('animals','features',{subj:'sci',y:1});
sp('animals','babies',{subj:'sci',y:2,min:1,cov:0.7,note:'familiar animals and their young: an icon is a true picture of a puppy, dog, chick or butterfly (the tadpole is drawn); there is no structure to label at this level'});

/* ---------- Puzzles (Detective, Year 1 to 7+ entry) ---------- */
const OBJ='picture-object puzzle: the pictures are everyday things (icons); the reasoning is about categories and sequences, not shape, so precision adds nothing';
sp('puz','b-next',{subj:'nvr',y:1,min:1,cov:0.35,note:OBJ+'; about half are number sequences with no picture'});
sp('puz','b-odd',{subj:'nvr',y:1,min:1,note:OBJ});sp('puz','b-goes',{subj:'nvr',y:1,min:1,note:OBJ});
sp('puz','b-code',{subj:'nvr',y:1,min:1,note:'picture code key: the icons are symbols to match, the content is the letters'});
sp('puz','b-grid',{subj:'nvr',y:1});
sp('puz','s-next',{subj:'nvr',y:2,min:1,cov:0.15,note:OBJ+'; most are number sequences with no picture'});
sp('puz','s-odd',{subj:'nvr',y:2,min:1,cov:0.65,note:OBJ});sp('puz','s-goes',{subj:'nvr',y:2,min:1,note:OBJ+' (opposites)'});
sp('puz','s-code',{subj:'nvr',y:2,min:1,note:'picture code key: the icons are symbols to match, the content is the letters'});
sp('puz','s-grid',{subj:'nvr',y:2,min:1,cov:0.8,note:'counting grids use icons for the things counted; shape grids are drawn'});
sp('puz','g-next',NOPIC('number sequences: numbers are the content'));
sp('puz','g-odd',{subj:'nvr',y:2,min:1,cov:0.5,note:OBJ+'; a third are number odd-one-outs with no picture'});
sp('puz','g-goes',NOPIC('number and word analogies: numbers and words are the content'));
sp('puz','g-code',{subj:'nvr',y:2,min:1,cov:0.25,note:'A=1 letter codes need no picture; the arrow-board items use icons for the squares'});
sp('puz','g-grid',{subj:'nvr',y:2});

/* ---------- French (lapin, lapin2): a picture is a meaning cue; an icon is enough at every level (LADDER.lang) ---------- */
if(has('lapin'))for(const st of LK.LANDS.lapin.STEPS){const y=+(/Year (\d)/.exec(st.yr||'')||[0,st.y||3])[1];for(const id of st.skills)sp('lapin',id,{subj:'lang',y})}
if(has('lapin2'))for(const st of LK.LANDS.lapin2.STEPS){const y=+(/Year (\d)/.exec(st.yr||'')||[0,st.y||5])[1];for(const id of st.skills)sp('lapin2',id,id==='g-build'?NOPIC('French sentence building: words are the content'):{subj:'lang',y})}

/* ---------- Computing (code.js, another thread) ---------- */
if(has('code')){
 /* the robot board is a CSS-drawn grid of exact squares (level 2, drawn); only the pieces on it are icons. Mark it so the checker can see it. */
 for(const id of ['prog','debug','predict','turn','repeat'])PICW.lk('code',id,Q=>{if(/class="cg"/.test(Q.html||''))Q.html=`<div data-fid="2" data-kind="robotGrid" data-src="code.js: CSS grid of equal squares">${Q.html}</div>`;return ''});
 sp('code','prog',{subj:'comp',y:1});sp('code','debug',{subj:'comp',y:1});sp('code','predict',{subj:'comp',y:1});
 sp('code','turn',{subj:'comp',y:2});sp('code','repeat',{subj:'comp',y:2,min:1,note:'"which program does the same" items are programs written as symbol cards (arrows, claps): the symbols are the content; the robot-board items are drawn (level 2)'});
 sp('code','algo',NOPIC('algorithms as ideas: words are the content'));sp('code','safe',NOPIC('online safety: words are the content'));
 sp('code','files',NOPIC('saving and finding files: words are the content'));
 sp('code','tech',{subj:'comp',y:1,min:1,note:'everyday technology objects (camera, TV, scanner): an icon is a true picture of the object'});}

/* ---------- Design and technology (make.js, another thread) ---------- */
if(has('make')){
 /* mech (Year 2): lever, wheel-and-axle and slider answers get a small drawing of the mechanism */
 const MK=[[/^⚖️/,'lever'],[/^🛞/,'wheel'],[/^↔️/,'slider']];
 PICW.lk('make','mech',Q=>{Q.opts=(Q.opts||[]).map(o=>{const m=/^<span style="font-size:48px">([^<]+)<\/span>/.exec(o);if(!m)return o;const k=MK.find(([re])=>re.test(m[1]));return k&&PIC.has('mechanism')?o.replace(m[0],F('mechanism',{k:k[1]})):o});
  /* "which object uses it" items: draw the mechanism the question names (never the answer object) */
  if(!Q.opts.some(o=>/data-kind="mechanism"/.test(o))){const q=String(Q.say||Q.key);const k=/lever|pivot/i.test(q)?'lever':/wheel|axle/i.test(q)?'wheel':/slid/i.test(q)?'slider':'';if(k)return F('mechanism',{k})}return ''});
 sp('make','mech',{subj:'dt',y:2,cov:0.7,note:'answers naming a lever, wheel and axle or slider are drawn; "which object uses it" items draw the mechanism named in the question (the answer objects stay icons)'});
 sp('make','struct',{subj:'dt',y:2,cov:0.35,note:'the paper-bridge items are drawn; shape and brick-pattern items are word answers'});
 sp('make','join',NOPIC('joining know-how: words are the content'));sp('make','pickmat',NOPIC('choosing materials: words are the content'));
 sp('make','healthy',NOPIC('healthy eating and food safety: words are the content'));sp('make','design',NOPIC('designing and judging: words are the content'));
 sp('make','food',{subj:'dt',y:1,min:1,note:'where food comes from: foods, animals and plants as icons are true pictures of them'});}
})();
