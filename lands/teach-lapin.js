/* Lessons and walk-throughs: Chats with Lapin (LK land 'lapin', French words, chats, read and write)
   and Lapin's Grammar Café (LK land 'lapin2', Year 5 and 6 French grammar).
   Voice rule: a beat whose `say` is French has lang:'fr' (the French voice reads it). English beats never put French in `say`:
   the French stays on screen in the caption or picture, and the English voice says "that word" or the meaning. */
(function(){
const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,esc=T.esc;
const pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
/* a French beat: the caption shows the French, the French voice says it */
const fb=(fr,html,o={})=>b(o.text||`« ${fr} »`,html,Object.assign({say:fr,lang:'fr'},o));
const frv=(fr,html,o={})=>fb(fr,html,Object.assign({reveal:true},o));
/* an English beat: the caption may show French, the voice says English only */
const en=(text,say,html)=>b(text,html,{say:say||text});
const big=s=>`<div class="tv-big" style="color:#ffd0e4">${s}</div>`;
const gloss=rows=>V.table(rows.map(r=>[r[0],r[1]]),{fs:24});
const bun=w=>`<div class="tv-row"><span style="font-size:80px">🐰</span><span class="tv-big" style="color:#ffd0e4">« ${esc(w)} »</span></div>`;
const cap1=s=>s[0].toUpperCase()+s.slice(1);
const quiet=s=>s.replace(/["«»]/g,'');

/* =================== Chats with Lapin =================== */
const NUMW=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'];
const COLS=[['rouge','rouge','red','#ff4d5e'],['bleu','bleue','blue','#3b8cff'],['jaune','jaune','yellow','#ffd43b'],['vert','verte','green','#40c057'],['rose','rose','pink','#ff8cc6'],['orange','orange','orange','#ff922b'],['violet','violette','purple','#9c6bff'],['noir','noire','black','#222'],['blanc','blanche','white','#fff']];
const sw=c=>`<i class="lp-sw" style="background:${c}"></i>`;
/* word -> [French, English meaning, picture, memory hook (caption), memory hook (English voice, if the caption has French)] */
const CHOOK={rouge:'Picture red rosy cheeks.',bleu:'It sounds a bit like "blue".',jaune:'Picture a big yellow sun.',vert:'Picture very green grass.',rose:'Like a pink rose.',orange:'Spelled just like orange in English!',violet:'Like violet flowers, which are purple.',noir:'Picture the black night sky.',blanc:'A blank page is white.'};
const WD={
 hello:[['bonjour','hello','👋😀','bon = good, jour = day. Good day!','The first part means good, and the second part means day. Good day!'],['au revoir','goodbye','👋🚪','revoir = see again. See you again!','It means: until I see you again.'],['merci','thank you','🙏','It sounds a bit like "mercy".'],['oui','yes','👍','It sounds just like "we".'],['non','no','🙅‍♀️','It sounds like "no", with an n on the end.'],['bonne nuit','good night','🛌','nuit = night.','The second word means night.']],
 col:COLS.map(c=>[c[0],c[2],sw(c[3]),CHOOK[c[0]]]),
 ani:[['le chat','the cat','🐱','It sounds like "sha".'],['le chien','the dog','🐶','Woof woof!'],['le lapin','the rabbit','🐰','That is Lapin\'s own name: he is a rabbit!'],['le cheval','the horse','🐴','Clip clop!'],['le poisson','the fish','🐟','It swims.'],["l'oiseau",'the bird','🐦','It flies and sings.'],['la souris','the mouse','🐭','Squeak!'],['la licorne','the unicorn','🦄','corne = horn: the one with a horn!','Listen for the part that means horn.'],['le cochon','the pig','🐷','Oink!'],['la vache','the cow','🐮','Moo!']],
 fam:[['maman','mum','👩💗👧','It sounds like "mama".'],['papa','dad','👨💗👧','It sounds like "papa".'],['mon frère','my brother','👧🤝👦','frère = brother.','The second word means brother.'],['ma sœur','my sister','👧🤝👧','sœur = sister.','The second word means sister.'],['le bébé','the baby','👶','It sounds like "baby".'],['mamie','granny','👵','Like "mama", for granny.'],['papi','grandad','👴','Like "papa", for grandad.']],
 food:[['une pomme','an apple','🍎','Crunch!'],['une banane','a banana','🍌','It sounds like "banana".'],['une fraise','a strawberry','🍓','Small, red and sweet.'],['du pain','some bread','🍞','Yum, toast!'],['du fromage','some cheese','🧀','Mice love it!'],['un gâteau','a cake','🎂','A birthday treat.'],['une glace','an ice cream','🍦','glace also means ice: an ice cream!','The same word also means ice. An ice cream!'],['du lait','some milk','🥛','A drink from a cow.']],
 body:[['la tête','the head','<span class="lp-head">🧒</span>','Touch your head!'],['les yeux','the eyes','👀','Blink your eyes!'],['le nez','the nose','👃','Touch your nose!'],['la bouche','the mouth','👄','Open your mouth!'],['les oreilles','the ears','👂👂','Wiggle your ears!'],['la main','the hand','✋','Wave your hand!'],['le pied','the foot','🦶','Stamp your foot!'],['le bras','the arm','💪','Stretch your arm!'],['la jambe','the leg','🦵','Kick your leg!']],
 feel:[['contente','happy','😀','Big smile!'],['triste','sad','😢','A little tear.'],['fatiguée','tired','🥱','Big yawn!'],['en colère','angry','😠','Cross face!'],['malade','poorly','🤒','Feeling ill.']]};
WD.num=NUMW.slice(1).map((w,i)=>[w,String(i+1),`<b class="lp-n">${i+1}</b>`,'']);
const ALLW={};Object.keys(WD).forEach(t=>WD[t].forEach(r=>ALLW[r[0]]={t,w:r[0],en:r[1],pic:r[2],hook:r[3]||'',hookSay:r[4]||r[3]||''}));
const TNAME={hello:'hello and goodbye',num:'number',col:'colour',ani:'animal',fam:'family',food:'food',body:'body',feel:'feeling'};
const pickPic=it=>`<div style="max-width:260px;display:flex;justify-content:center">${it.opts[it.ans]}</div>`;
const pickTap=(it,cap,html)=>({text:cap||'Which picture is it? You choose!',say:cap||'Which picture is it? You choose!',html:html||bun(it.frWord||''),tap:{opts:it.opts.map(o=>`<span style="display:inline-flex;align-items:center;justify-content:center;font-size:44px">${o}</span>`),ans:it.ans,no:'Not that one. Listen again.'}});

/* ---- words: hear it, think what it means, find the picture ---- */
const wordWalk=it=>{const w=it.frWord,d=ALLW[w];if(!d)return[en('Listen to Lapin again. Think what the word means.'),rv(`It is this picture: ${A(it)}`,pickPic(it),{say:'It is this picture.'})];
 if(d.t==='num'){const n=+d.en;return[fb(w,bun(w),{text:`Lapin says « ${w} ».`}),
  en('Count in French on your fingers, from one, until you reach the word Lapin said.','Count in French on your fingers, from one, until you reach the word Lapin said.',V.emo('✋',1)),
  fb(NUMW.slice(1,n+1).join(', '),V.chips(NUMW.slice(1,n+1).map((x,i)=>`${i+1} ${x}`)),{text:NUMW.slice(1,n+1).join(', ')}),
  rv(`That was finger number ${n}. So it is ${A(it)}.`,`<b class="lp-n">${n}</b>`,{say:`That was finger number ${n}.`})]}
 return[fb(w,bun(w),{text:`Lapin says « ${w} ».`}),
  en(`« ${w} » means ${d.en}. ${d.hook}`,`That word means ${d.en}. ${quiet(d.hookSay)}`),
  d.t==='col'?rv(`This colour is ${d.en}.`,pickPic(it),{say:`This colour is ${d.en}.`}):d.t==='feel'?rv(`This face looks ${d.en}: ${A(it)}`,pickPic(it),{say:`This face looks ${d.en}.`}):rv(`This picture shows ${d.en}: ${A(it)}`,pickPic(it),{say:`This picture shows ${d.en}.`})]};
const wordLesson=t=>ex=>{const ws=WD[t].slice(0,4);
 const out=[en(`Lapin only speaks French. Let's meet the ${TNAME[t]} words: listen, say it with Lapin, then match it to its picture.`,`Lapin only speaks French. Let's meet the ${TNAME[t]} words. Listen, say it with Lapin, then match it to its picture.`,`<div class="tv-row">${ws.map(r=>`<span style="display:inline-flex;flex-direction:column;align-items:center;gap:4px;margin:0 8px"><span style="font-size:44px">${r[2]}</span><small style="font-size:20px">${esc(r[0])}</small></span>`).join('')}</div>`),
  fb(ws.map(r=>r[0]).join(', '),`<div class="tv-row">${ws.map(r=>`<span class="tv-chip">${esc(r[0])}</span>`).join('')}</div>`,{text:'Say them with Lapin: '+ws.map(r=>`« ${r[0]} »`).join(' ')})];
 if(!ex||!ex.opts)return out;out.push(...wordWalk(ex).filter(x=>!x.reveal));out.push(pickTap(ex));return out};

/* ---- chats: what did Lapin ask, what does the picture show, which reply fits ---- */
const NAME=()=>(window.H&&H.S&&H.S.childName)||'{KID}';
const AGE=()=>Math.min((window.H&&H.S&&H.S.age)||4,10);
const clueOf=it=>{const m=/<span class="lp-clue">([\s\S]*)<\/span><\/div>\s*$/.exec(it.html||'');return m?m[1]:''};
const FRU={'🍎':['pommes','apples'],'⭐':['étoiles','stars'],'🦄':['licornes','unicorns'],'🍓':['fraises','strawberries']};
const COLITEMS=[['la fraise',0,'f','strawberry'],['la banane',2,'f','banana'],['la grenouille',3,'f','frog'],['la mer',1,'f','sea'],['le cochon',4,'m','pig'],['la feuille',3,'f','leaf'],['le citron',2,'m','lemon'],['la licorne',8,'f','unicorn'],['le chat',7,'m','cat']];
const BODYMAP={'la tête':'à la tête','les yeux':'aux yeux','le nez':'au nez','la bouche':'à la bouche','les oreilles':'aux oreilles','la main':'à la main','le pied':'au pied','le bras':'au bras','la jambe':'à la jambe'};
const ART={'le':'un','la':'une',"l'":'un'};
const aniSay=s=>{const m=s.match(/^(le |la |l')(.*)$/);return `C'est ${ART[m[1].trim()]} ${m[2]}.`};
const others=(t,w,n=2)=>shuf(WD[t].filter(x=>x[0]!==w)).slice(0,n);
/* chat info: q (Lapin's line), qEn, see (what the picture shows), tip [caption, English voice], right, rightEn, wrong[] */
const CH={
 hello:it=>{const q=it.speak,nm=NAME();const H0={
   "Bonjour ! Comment tu t'appelles ?":['Hello! What is your name?','',['Lapin wants to know your name. « Je m\'appelle… » means "My name is…".','Lapin wants to know your name. Find the reply that says: my name is.'],`Je m'appelle ${nm}.`,`My name is ${nm}.`,[`J'ai ${NUMW[AGE()]} ans.`,'Au revoir !']],
   'Ça va ?':['How are you?','a smiley face',['« Ça va bien » means "I am fine".','Find the reply that says: I am fine, thank you.'],'Ça va bien, merci !','I am fine, thank you!',["Je m'appelle Lapin.",'Il est rouge.']],
   'Au revoir !':['Goodbye!','someone leaving',['When someone says goodbye, say goodbye back!','When someone says goodbye, say goodbye back.'],'Au revoir, Lapin !','Goodbye, Lapin!',['Bonjour !','Oui, merci.']],
   'Tu veux une carotte ?':['Would you like a carrot?','a carrot',['Lapin is offering you something. Say yes please: « Oui, s\'il te plaît ».','Lapin is offering you something. Find the reply that says: yes please.'],"Oui, s'il te plaît !",'Yes, please!',['Bonne nuit !','Je suis triste.']]}[q];
  if(!H0)return null;return{q,qEn:H0[0],see:H0[1],tip:H0[2],right:H0[3],rightEn:H0[4],wrong:H0[5]}},
 num:it=>{const q=it.speak;if(/âge/.test(q)){const a=AGE();return{q,qEn:'How old are you?',see:'a birthday cake',tip:[`« J'ai … ans » means "I am … years old". You are ${a}: « ${NUMW[a]} ».`,`Find the reply that says: I am ${a} years old.`],right:`J'ai ${NUMW[a]} ans.`,rightEn:`I am ${a} years old.`,wrong:[`J'ai ${NUMW[Math.min(a+2,10)]} ans.`,`Je m'appelle ${NAME()}.`]}}
  const c=clueOf(it);const f=Object.keys(FRU).find(k=>c.includes(k));if(!f)return null;const n=c.split(f).length-1;const fw=FRU[f];
  const w=[n-1,n+1].filter(x=>x>=2&&x<=10).map(x=>`${cap1(NUMW[x])} ${fw[0]}.`);
  return{q,qEn:'How many?',see:`some ${fw[1]}`,tip:[`Count them in French, touching each one. The last number you say is how many: « ${NUMW[n]} ».`,'Count them in French, touching each one. The last number you say is how many.'],right:`${cap1(NUMW[n])} ${fw[0]}.`,rightEn:`${n} ${fw[1]}.`,wrong:w,count:n,emoji:f}},
 col:it=>{const q=it.speak;const r=COLITEMS.find(x=>q.includes(x[0]+' ?'));if(!r)return null;const[n,ci,g,enN]=r;const C=COLS[ci];const pro=g==='f'?'Elle':'Il';const form=c=>g==='f'?c[1]:c[0];
  const tip=g==='f'?(C[1]===C[0]+'e'?[`« ${n} » is a girl word, so say « Elle est », and the colour adds an e: ${C[0]} → ${C[1]}.`,'It is a girl word in French, so the reply starts with the word for she, and the colour adds an e on the end.']:C[1]!==C[0]?[`« ${n} » is a girl word, so say « Elle est ». This colour changes its ending for girl words: ${C[0]} → ${C[1]}.`,'It is a girl word in French, so the reply starts with the word for she. This colour changes its ending for girl words.']:[`« ${n} » is a girl word, so say « Elle est ». ${cap1(C[0])} already ends in e, so it stays the same.`,'It is a girl word in French, so the reply starts with the word for she. This colour already ends in e, so it stays the same.'])
   :[`« ${n} » is a boy word, so say « Il est ${C[0]} ».`,'It is a boy word in French, so the reply starts with the word for he, and the colour stays as it is.'];
  return{q,qEn:`What colour is the ${enN}?`,see:`the ${enN} is ${C[2]}`,tip,right:`${pro} est ${form(C)}.`,rightEn:`It is ${C[2]}.`,wrong:shuf(COLS.filter((c,i)=>i!==ci&&!(ci===8&&(i===4||i===6)))).slice(0,2).map(c=>`${pro} est ${form(c)}.`)}},
 ani:it=>{const c=clueOf(it);const r=WD.ani.find(x=>x[2]===c);if(!r)return null;const aEn=r[1].replace(/^the /,'a ');return{q:it.speak,qEn:'What is it?',see:aEn,tip:[`To say "It is ${aEn}", start with « C'est ». The word for "the" changes to the word for "a": le or l' becomes un, la becomes une.`,`To say it is ${aEn}, start with the words for it is. Then the word for the changes to the word for a.`],right:aniSay(r[0]),rightEn:`It is ${aEn}.`,wrong:others('ani',r[0]).map(x=>aniSay(x[0]))}},
 fam:it=>{const c=clueOf(it);const r=WD.fam.find(x=>x[2]===c);if(!r)return null;return{q:it.speak,qEn:'Who is it?',see:r[1],tip:[`The picture shows ${r[1]}: « ${r[0]} ». « C'est » means "It is".`,`The picture shows ${r[1]}. Find the reply that says: it is ${r[1]}.`],right:`C'est ${r[0]}.`,rightEn:`It is ${r[1]}.`,wrong:others('fam',r[0]).map(x=>`C'est ${x[0]}.`)}},
 food:it=>{const c=clueOf(it).replace('💭','');const r=WD.food.find(x=>x[2]===c);if(!r)return null;const s=x=>`Je voudrais ${x}, s'il te plaît.`;return{q:it.speak,qEn:'What would you like?',see:r[1],tip:[`The thought bubble shows ${r[1]}: « ${r[0]} ». « Je voudrais » means "I would like".`,`The thought bubble shows ${r[1]}. Find the reply that says: I would like ${r[1]}, please.`],right:s(r[0]),rightEn:`I would like ${r[1]}, please.`,wrong:others('food',r[0]).map(x=>s(x[0]))}},
 body:it=>{const c=clueOf(it).replace('🩹','');const r0=WD.body.find(x=>x[2]===c);if(!r0)return null;const r=[r0[0],r0[1].replace(/^the /,'')];const s=x=>`J'ai mal ${BODYMAP[x]}.`;const pl=/s$/.test(r[1]);
  return{q:it.speak,qEn:'Doctor Lapin: Where does it hurt?',see:`your ${r[1]}`,tip:[`« J'ai mal à… » means "I have a pain in my…". The picture shows your ${r[1]}: « ${r[0]} ».`,`The picture shows your ${r[1]}. Find the reply that says: my ${r[1]} ${pl?'hurt':'hurts'}.`],right:s(r[0]),rightEn:`My ${r[1]} ${pl?'hurt':'hurts'}.`,wrong:others('body',r[0]).map(x=>s(x[0]))}},
 feel:it=>{const c=clueOf(it);const r=WD.feel.find(x=>x[2]===c);if(!r)return null;const s=x=>`Je suis ${x}.`;return{q:it.speak,qEn:'How are you?',see:`${/^[aeiou]/.test(r[1])?'an':'a'} ${r[1]} face`,tip:[`The face looks ${r[1]}: « ${r[0]} ». « Je suis » means "I am".`,`The face looks ${r[1]}. Find the reply that says: I am ${r[1]}.`],right:s(r[0]),rightEn:`I am ${r[1]}.`,wrong:others('feel',r[0]).map(x=>s(x[0]))}}};
const chatWalk=t=>it=>{let c=null;try{c=CH[t](it)}catch(e){}
 if(!c)return[en('Listen to what Lapin asks. Then find the reply that answers it.'),en('Look at the picture for a clue.'),rv('Tap the reply that answers Lapin, then say it out loud.')];
 const cl=clueOf(it);
 const out=[fb(c.q,bun(c.q),{text:`Lapin asks: « ${c.q} »`}),
  en(`That means: "${c.qEn}"${c.see?` The picture shows ${c.see}.`:''}`,`That means: ${c.qEn}${c.see?` The picture shows ${c.see}.`:''}`,cl?`<span style="font-size:60px">${cl}</span>`:'')];
 if(c.count&&c.emoji)out.push(fb(NUMW.slice(1,c.count+1).join(', '),V.emo(c.emoji,c.count,{stage:1}),{text:NUMW.slice(1,c.count+1).join(', ')}));
 out.push(en(c.tip[0],c.tip[1]));
 out.push(frv(c.right,`<div style="font-size:24px">"${esc(c.rightEn)}"</div>`,{text:`« ${c.right} »`}));return out};
const chatLesson=t=>ex=>{const out=[en('Lapin asks a question in French. Listen for what he wants to know, look at the picture, then pick the reply that answers him.','Lapin asks a question in French. Listen for what he wants to know, look at the picture, then pick the reply that answers him.',`<span style="font-size:80px">🐰💬</span>`)];
 if(!ex)return out;let c=null;try{c=CH[t](ex)}catch(e){}const w=chatWalk(t)(ex);out.push(...w.filter(x=>!x.reveal));
 if(c){const o=shuf([c.right,...c.wrong.slice(0,2)]);out.push({text:'Which reply answers Lapin? You choose!',say:'Which reply answers Lapin? You choose!',html:bun(c.q),tap:{opts:o.map(x=>`<span style="font-size:24px">« ${esc(x)} »</span>`),ans:o.indexOf(c.right),no:'Not that one. What did Lapin ask?'}});
  out.push(fb(c.right,big(`« ${esc(c.right)} »`),{text:`Now say it with Lapin: « ${c.right} »`}))}
 else out.push(...w.filter(x=>x.reveal));return out};

/* ---- read: sound it out with French letter sounds ---- */
/* [pattern, caption, English voice: letters spelled out so the English voice does not read them as a word] */
const SOUND=[[/ch/,'In French, "ch" says "sh".','In French, c h says sh.'],[/eau/,'"eau" says "oh".','e a u says oh.'],[/ou/,'"ou" says "oo", like in "zoo".','o u says oo, like in zoo.'],[/oi/,'"oi" says "wa".','o i says wa.'],[/eu/,'"eu" sounds like "uh".','e u sounds like uh.'],[/au/,'"au" says "oh".','a u says oh.'],[/ui/,'"ui" says "wee".','u i says wee.'],[/qu/,'"qu" says "k".','q u says k.']];
const SILENT={deux:'The x at the end is silent.',trois:'The s at the end is silent.',vert:'The t at the end is silent.','le chat':'The t at the end is silent.',chat:'The t at the end is silent.','la souris':'The s at the end is silent.',souris:'The s at the end is silent.',blanc:'The c at the end is silent.',sept:'The p is silent: say "set".',huit:'The h is silent.',six:'The x says "s" here.',dix:'The x says "s" here.',jaune:'The e at the end is silent.',rouge:'The e at the end is silent.',rose:'The e at the end is silent.',orange:'The e at the end is silent.','la vache':'The e at the end is silent.',vache:'The e at the end is silent.',cinq:'The q at the end is said, like a k.',oui:'Say it all in one go: "wee".'};
/* tips for a word: [captions], with .say holding the English-voice versions */
const tipsFor=w=>{const t=[],sy=[];const k=SILENT[w];if(k){t.push(k);sy.push(quiet(k))}const core=w.replace(/^(le |la |l')/,'');for(const[r,s,v]of SOUND){if(t.length>=2)break;if(r.test(core)&&!(/^(ou|ui)$/.test(r.source)&&/oui/.test(core))&&!(r.source==='au'&&/eau/.test(core))){t.push(s);sy.push(v)}}t.say=sy.join(' ');return t};
const readWalk=it=>{const w=String(it.key||'').replace(/^r/,'');const d=ALLW[w];
 if(!d)return[en('Read the word slowly, sound by sound.'),rv(`It is this picture: ${A(it)}`,pickPic(it),{say:'It is this picture.'})];
 const tp=tipsFor(w);
 return[en('Read it slowly, one sound at a time. French letters can make different sounds from English ones.','Read it slowly, one sound at a time. French letters can make different sounds from English ones.',big(esc(w))),
  en(tp.length?tp.join(' '):'Say each sound, then blend them together.',tp.length?tp.say:'Say each sound, then blend them together.',big(esc(w))),
  fb(w,big(esc(w)),{text:`Blend it: « ${w} »`}),
  rv(`« ${w} » means ${d.en}. It is this picture: ${A(it)}`,pickPic(it),{say:`That word means ${d.en}. It is this picture.`})]};
const readLesson=ex=>{const out=[en('No sound this time: you read the French word yourself. Say each sound, blend them, then think what it means.','No sound this time. You read the French word yourself. Say each sound, blend them, then think what it means.',big('chat')),
 en('Watch out: "ch" says "sh", and the t at the end is silent.','Watch out: the c h says sh, and the t at the end is silent.',big('<b>ch</b>a<span style="opacity:.35">t</span>')),
 fb('chat',big('chat 🐱'),{text:'« chat » 🐱'})];
 if(!ex||!ex.opts)return out;out.push(...readWalk(ex).filter(x=>!x.reveal));out.push(pickTap(ex,'Which picture is it? You choose!',big(esc(String(ex.key||'').replace(/^r/,'')))));return out};

/* ---- write: say it slowly, catch each sound, find its letters ---- */
const CHUNK={bonjour:'bon|jour',merci:'mer|ci',oui:'oui',non:'non',deux:'d|eu|x',trois:'t|r|oi|s',quatre:'qu|a|t|r|e',cinq:'c|in|q',six:'s|i|x',sept:'s|e|p|t',huit:'h|ui|t',dix:'d|i|x',rouge:'r|ou|g|e',bleu:'b|l|eu',jaune:'j|au|n|e',vert:'v|e|r|t',noir:'n|oi|r',chat:'ch|a|t',chien:'ch|i|en',lapin:'l|a|p|in',cheval:'ch|e|v|a|l',poisson:'p|oi|ss|on',vache:'v|a|ch|e',cochon:'c|o|ch|on',souris:'s|ou|r|i|s'};
const writeOf=it=>{const w=String(it.key||'').replace(/^e/,'');const sp=String(it.speak||w);const art=sp.length>w.length?sp.slice(0,sp.length-w.length).trim():'';return{w,art,sp}};
const writeWalk=it=>{const{w,art,sp}=writeOf(it);const ch=(CHUNK[w]||w).split('|');const tp=tipsFor(w);
 return[fb(sp,big(art?esc(art)+' …':'…'),{text:'Listen: « '+sp+' »'}),
  en('Say it slowly and catch each sound. Each sound has its letters.','Say it slowly and catch each sound. Each sound has its letters.',V.chips(ch.map(esc))),
  en(tp.length?'Watch out! '+tp.join(' '):'Now find the letters in order, from the first sound to the last.',tp.length?'Watch out for the tricky letters! '+tp.say:'Now find the letters in order, from the first sound to the last.',V.chips(ch.map(esc))),
  rv(`It is spelled ${[...w].join(' ')}: ${w}.`,big(esc(w)),{say:'Here it is, letter by letter.'})]};
const misspell=w=>{const s=new Set();if(w.length>3)s.add(w.slice(0,-1));if(w.length>3){const a=[...w];[a[1],a[2]]=[a[2],a[1]];s.add(a.join(''))}s.add(w+'e');s.delete(w);return[...s].slice(0,2)};
const writeLesson=ex=>{const out=[en('To write a French word: say it slowly, catch each sound, and write the letters for that sound.','To write a French word, say it slowly, catch each sound, and write the letters for that sound.',V.chips(['ch','a','t'])),
 en('Some French letters are silent: you write them, but you do not say them. Like the t at the end of « chat ».','Some French letters are silent. You write them, but you do not say them. Like the t at the end of the word for cat.',big('cha<span style="opacity:.35">t</span> 🐱'))];
 if(!ex)return out;out.push(...writeWalk(ex).filter(x=>!x.reveal));const{w}=writeOf(ex);const o=shuf([w,...misspell(w)]);
 out.push({text:'Which spelling is right? You choose!',say:'Which spelling is right? You choose!',html:'',tap:{opts:o.map(esc),ans:o.indexOf(w),no:'Not that one. Check every sound, and the silent letters.'}});return out};

/* ---- understanding questions. The English voice reads say, options and why, so French appears only in the picture. ---- */
const fq=(say,frHtml,right,wrong,why)=>()=>{const o=shuf([right,...wrong]);return{say,html:big(frHtml),opts:o,ans:o.indexOf(right),why}};
const meanQ=t=>()=>{const r=pk(WD[t]);const ow=shuf(WD[t].filter(x=>x[1]!==r[1])).slice(0,2).map(x=>x[1]);const o=shuf([r[1],...ow]);return{say:'Read the French. What does it mean?',html:big('« '+esc(r[0])+' »'),opts:o,ans:o.indexOf(r[1]),why:`It means ${r[1]}.`}};
const STRAT=T.mc('You hear a French word you do not know. What is the best thing to do?','Listen again and look for a clue in the picture',['Guess without listening','Give up straight away'],'Listening again and using clues is how language detectives work it out.');
const LWHY={
 hello:[fq('When do you say these French words?','« bonne nuit »','at bedtime',['in the morning','when someone gives you a present'],'They mean good night, so you say them at bedtime.'),fq('Why does this word mean hello?','« bon + jour »','The two parts mean good and day: good day',['It is the French word for a wave','It means goodbye'],'The first part means good, the second means day: good day, hello!'),meanQ('hello')],
 num:[T.mc('How can you work out what a French number means?','Count up in French on your fingers until you reach it',['Guess a big number','Count backwards from a hundred'],'Counting in order from one finds any number up to ten.'),meanQ('num')],
 col:[fq('The frog is a girl word in French. Why does the colour end in e here?','« La grenouille ? Elle est verte. »','Girl words make the colour add an e',['Frogs are always green','It is a spelling mistake'],'Describing words agree: with a girl word the colour adds an e, unless it already ends in e.'),fq('The strawberry is a girl word too. Why does this colour not change?','« La fraise ? Elle est rouge. »','It already ends in e',['Red never changes in any language','Red is only for boy words'],'A colour that already ends in e stays the same for girl words.'),meanQ('col')],
 ani:[fq('These two little words mean the same English word. Which?','« le chat · la vache »','the',['a','and'],'Both mean the. One goes with boy words, the other with girl words.'),fq('What does this mean?','« C\'est un chien. »','It is a dog.',['I like dogs.','The dog is big.'],'The first part means it is, and the next part means a dog.'),meanQ('ani')],
 fam:[fq('These two little words mean the same English word. Which?','« mon frère · ma sœur »','my',['the','and'],'Both mean my. One goes with boy words, the other with girl words.'),meanQ('fam')],
 food:[fq('What does this mean?','« du pain »','some bread',['no bread','a bread knife'],'The little word in front means some.'),fq('Why say these words when you ask for food?','« s\'il te plaît »','They mean please, so it is polite',['They mean no thank you','They mean I am hungry'],'They mean please. Asking politely matters in every language.'),meanQ('food')],
 body:[fq('What does this mean?','« J\'ai mal à la tête. »','My head hurts.',['I have a big head.','Touch your head.'],'The first part means it hurts, and the last part means the head.'),meanQ('body')],
 feel:[fq('A girl says this about herself. Why does the feeling word end in e?','« Je suis contente. »','Girls add an e to many describing words',['Every French word ends in e','It means very happy'],'When a girl describes herself, many describing words add an e.'),meanQ('feel')]};
const RWHY=[T.mc('Lots of French words end in a letter you do not say. Which letters are often silent?','Letters at the very end of a word',['The first letter of a word','Every vowel'],'Many last letters are silent, like the t at the end of the word for cat.'),
 fq('In French, what sound do these two letters make?','<b>ch</b>at · <b>ch</b>ien','sh',['k','ch, like in chips'],'In French those two letters say sh.'),STRAT];
const EWHY=[T.mc('Why do you still write a silent letter?','It is part of the spelling, even if you cannot hear it',['It makes the word longer','You don\'t need to write it'],'Silent letters belong to the word. Readers need them to know which word it is.'),
 T.mc('What is the best way to spell a French word?','Say it slowly, catch each sound, then write its letters',['Write the letters in any order','Copy an English word'],'Sound by sound, in order, is how we spell.')];

LK.LANDS.lapin.STEPS.flatMap(s=>s.skills).forEach(id=>{const key=`K:lapin:${id}`;const t=id.slice(2);
 if(id==='r-words')return T.add(key,{lesson:readLesson,walk:readWalk,cue:'Sound it out: say each sound, then blend.',why:RWHY});
 if(id==='e-words')return T.add(key,{lesson:writeLesson,walk:writeWalk,cue:'Say it slowly. One sound at a time.',why:EWHY});
 if(id[0]==='w')return T.add(key,{lesson:wordLesson(t),walk:wordWalk,cue:'Listen, think what it means, then find the picture.',why:[...(LWHY[t]||[]),STRAT]});
 T.add(key,{lesson:chatLesson(t),walk:chatWalk(t),cue:'What does Lapin want to know? Look at the picture.',why:[...(LWHY[t]||[]),STRAT]})});

/* =================== Lapin's Grammar Café =================== */
const NOUN={chat:['m','cat'],chien:['m','dog'],maison:['f','house'],pomme:['f','apple'],livre:['m','book'],table:['f','table'],cheval:['m','horse'],fleur:['f','flower'],jardin:['m','garden'],voiture:['f','car'],'gâteau':['m','cake'],robe:['f','dress'],lapin:['m','rabbit'],plage:['f','beach']};
const GWs=g=>g==='m'?'masculine':'feminine';
const hiTable=(rows,hi,head)=>`<table style="border-collapse:collapse;font-size:24px;margin:auto">${head?`<tr>${head.map(h=>`<td style="padding:4px 12px;color:#9fd8ff;font-size:18px">${h}</td>`).join('')}</tr>`:''}${rows.map((r,i)=>`<tr style="${i===hi?'background:rgba(255,228,138,.3);font-weight:700':''}">${r.map(c=>`<td style="border:2px solid #7cd6ff;padding:5px 12px">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const lesQ=(intro,walk)=>T.les(intro,walk,{ask:'So which is right? You choose!'});
const sp_=p=>p.endsWith("'")?'':' ';

/* le, la, un, une */
const ARTT=hi=>hiTable([['masculine','le','un'],['feminine','la','une'],['plural','les','des']],hi,['','the','a']);
const artWalk=it=>{const n=String(it.speak||'');const def=/"the"/.test(it.say);const N0=NOUN[n]||['m',''];const g=N0[0];const a=def?(g==='m'?'le':'la'):(g==='m'?'un':'une');
 return[en(`First: is « ${n} » (${N0[1]}) masculine or feminine? It is ${GWs(g)}.`,`First: is the word for ${N0[1]} masculine or feminine? It is ${GWs(g)}.`,ARTT(-1)),
  en(`We need "${def?'the':'a'}". Go along the ${GWs(g)} row to the "${def?'the':'a'}" column.`,`We need the word for ${def?'the':'a'}. Go along the ${GWs(g)} row to that column.`,ARTT(g==='m'?0:1)),
  frv(`${a} ${n}`,big(`« ${a} ${esc(n)} »`),{text:`« ${a} ${n} »: the answer is ${a}.`})]};
/* plurals */
const PL={'le chat':'les chats','la pomme':'les pommes','le livre':'les livres','la fleur':'les fleurs','le cheval':'les chevaux','le gâteau':'les gâteaux','la maison':'les maisons','le jardin':'les jardins','la robe':'les robes','le lapin':'les lapins','la voiture':'les voitures','le chien':'les chiens',"l'oiseau":'les oiseaux'};
const plWalk=it=>{const m=/plural of (.*)\?$/.exec(it.say||'');const s=m?m[1]:'';const p=PL[s]||A(it);const n=s.replace(/^(le |la |l')/,'');
 const rule=/eau$/.test(n)?[`« ${n} » ends in -eau, so it adds x, not s.`,'This word ends in e a u, so it adds an x, not an s.']:/al$/.test(n)?[`« ${n} » ends in -al, so -al changes to -aux.`,'This word ends in a l, so that ending changes to a u x.']:['Most nouns just add s. You cannot hear it, but you must write it.','Most nouns just add an s. You cannot hear it, but you must write it.'];
 return[en(`Step 1: the little word. le, la and l' all become les.`,'Step one: the little word. All the words for the change to the plural one.',V.chips(['le → les','la → les',"l' → les"])),
  en('Step 2: the noun. '+rule[0],'Step two: the noun. '+rule[1],big(esc(n)+' → ?')),
  frv(p,big(`« ${esc(s)} » → « ${esc(p)} »`),{text:`« ${p} »`})]};

/* être, avoir, aller */
const CONJ={etre:{name:'être',en:'to be',rows:[['je','suis','I am'],['tu','es','you are'],['il','est','he is'],['elle','est','she is'],['nous','sommes','we are'],['vous','êtes','you are'],['ils','sont','they are'],['elles','sont','they are']]},
 avoir:{name:'avoir',en:'to have',rows:[["j'",'ai','I have'],['tu','as','you have'],['il','a','he has'],['elle','a','she has'],['nous','avons','we have'],['vous','avez','you have'],['ils','ont','they have'],['elles','ont','they have']]},
 aller:{name:'aller',en:'to go',rows:[['je','vais','I go'],['tu','vas','you go'],['il','va','he goes'],['elle','va','she goes'],['nous','allons','we go'],['vous','allez','you go'],['ils','vont','they go'],['elles','vont','they go']]}};
/* être + describing word agrees with the person (the question shows the plain form) */
const agree=(p,c)=>{if(c!=='content'&&c!=='grand')return c;const f=p==='elle'||p==='elles',pl=['nous','vous','ils','elles'].includes(p);return c+(f?'e':'')+(pl?'s':'')};
const conjWalk=v=>it=>{const C=CONJ[v];const parts=String(it.speak||'').split('…');const p=parts[0].trim();const c=(parts[1]||'').trim();let i=C.rows.findIndex(r=>r[0]===p);if(i<0)i=0;const row=C.rows[i];
 const who=row[2].split(' ')[0];const tbl=hi=>hiTable(C.rows,hi);const sent=`${row[0]}${sp_(row[0])}${row[1]}${c?' '+(v==='etre'?agree(row[0],c):c):''}`;
 return[en(`${cap1(C.name)} (${C.en}) is irregular, so we learn its table. First find the person: « ${row[0]} » means ${who}.`,`This verb is irregular, so we learn its table. First find the person. It means ${who}.`,tbl(-1)),
  en(`Go along the « ${row[0]} » row: ${row[2]} = « ${row[0]}${sp_(row[0])}${row[1]} ».`,`Go along that row. It means ${row[2]}.`,tbl(i)),
  frv(sent,big(`« ${esc(sent)} »`),{text:`« ${sent} »: the answer is ${row[1]}.`})]};
const conjLesson=v=>{const C=CONJ[v];return lesQ([en(`${cap1(C.name)} means ${C.en}. It is irregular: each person has its own form, so we learn the table.`,`This verb means ${C.en}. It is irregular: each person has its own form, so we learn the table.`,hiTable(C.rows,-1)),
 fb(C.rows.map(r=>r[0]+sp_(r[0])+r[1]).join(', '),hiTable(C.rows,-1),{text:'Chant it with Lapin: « '+C.rows.map(r=>r[0]+sp_(r[0])+r[1]).join(', ')+' »'})],conjWalk(v))};

/* describing words that agree */
const ADJ=[['petit','petite','petits','petites','small'],['grand','grande','grands','grandes','big'],['noir','noire','noirs','noires','black'],['vert','verte','verts','vertes','green'],['joli','jolie','jolis','jolies','pretty'],['bleu','bleue','bleus','bleues','blue']];
const adjT=(R,hi)=>hiTable([['one',R[0],R[1]],['more than one',R[2],R[3]]].map((r,i)=>r.map((c,j)=>j&&(i*2+j-1)===hi?`<b style="font-size:30px">${c}</b>`:c)),-1,['','masculine','feminine']);
const adjWalk=it=>{const m=/« (le|la|les) (\S+) (est|sont) … »/.exec(it.html||'');const em=/are (\w+)\.$/.exec(it.say||'');const R=em&&ADJ.find(r=>r[4]===em[1]);
 if(!m||!R)return[en('Check: is the noun masculine or feminine? One, or more than one?'),rv(`So it is ${A(it)}.`)];
 const art=m[1],noun=m[2],verb=m[3],pl=art==='les';const base=pl?noun.replace(/s$/,''):noun;const g=(NOUN[base]||[art==='la'?'f':'m'])[0];const idx=(g==='f'?1:0)+(pl?2:0);const a=R[idx];
 return[en(`Is « ${base} » masculine or feminine? It is ${GWs(g)}.`,`First: is the noun masculine or feminine? It is ${GWs(g)}.`,adjT(R,-1)),
  en(pl?'One or more than one? More than one: « les … sont ».':'One or more than one? Just one.',pl?'One, or more than one? More than one.':'One, or more than one? Just one.',adjT(R,-1)),
  en(`Start with ${R[0]}. ${g==='f'?'Feminine: add e. ':''}${pl?'More than one: add s. ':''}${g==='m'&&!pl?'Masculine and just one: no change.':''}`,`Start with the plain form. ${g==='f'?'Feminine: add an e. ':''}${pl?'More than one: add an s. ':''}${g==='m'&&!pl?'Masculine and just one: no change.':''}`,adjT(R,idx)),
  frv(`${art} ${noun} ${verb} ${a}`,big(`« ${art} ${esc(noun)} ${verb} ${a} »`),{text:`« ${art} ${noun} ${verb} ${a} »: the answer is ${a}.`})]};

/* ne … pas */
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const negWalk=it=>{const p=String(it.speak||'');const n=A(it);const m=/(?:ne |n')(\S+) pas/.exec(n);const verb=m?m[1]:'';const vowel=/n'/.test(n);const de=/pas de /.test(n);
 const out=[en(`Find the verb (the doing word) in « ${p} »: it is « ${verb} ».`,'First find the verb, the doing word.',big(verb?esc(p).replace(new RegExp('(^|\\s|\')'+reEsc(esc(verb))+'(?=[\\s.])'),`$1<b>${esc(verb)}</b>`):esc(p))),
  en(`Wrap it: ne before the verb, pas after it.${vowel?` The verb starts with a vowel, so ne shortens to n'.`:''}`,`Now wrap the verb: one little word before it, and the word for not after it.${vowel?' The verb starts with a vowel, so the first little word loses its e and takes an apostrophe.':''}`,V.chips([vowel?"n'":'ne',esc(verb),'pas']))];
 if(/^c'/i.test(p)&&/^ce n'/i.test(n))out.push(en(`« C' » is short for « ce ». Wrap the verb and ce comes back: « ce n'est pas ».`,'The first little word is short for a longer one. When we wrap the verb, the longer form comes back.'));
 if(de)out.push(en(`After pas, un changes to de: « pas de chien ».`,'After the word for not, the word for a changes to a little word that sounds like duh.'));
 out.push(frv(n,big(`« ${esc(n)} »`),{text:`« ${n} »`}));return out};

/* -er verbs */
const END={je:'e',tu:'es',il:'e',elle:'e',nous:'ons',vous:'ez',ils:'ent',elles:'ent'};
const endT=hi=>hiTable(Object.keys(END).map(k=>[k,'-'+END[k]]),Object.keys(END).indexOf(hi));
const erWalk=it=>{const m=/^(\S+) means (.*)\. Which form goes with (\S+)\?$/.exec(it.say||'');if(!m)return[en('Chop off -er, then add the ending for the person.'),rv(`So it is ${A(it)}.`)];
 const v=m[1],p=m[3],st=v.slice(0,-2);const soft=p==='nous'&&/g$/.test(st);const e=soft?'eons':END[p];const a=st+e;const pr=(p==='je'&&/^[aeéiouh]/.test(a))?"j'":p;
 const out=[en(`Chop -er off « ${v} » to find the stem: « ${st}- ».`,'First chop the e r ending off the verb to find the stem.',big(`${esc(st)}<span class="tv-x">er</span> → ${esc(st)}-`)),
  en(`Now add the ending for « ${p} »: -${END[p]}.`,'Now find the ending for this person in the table, and add it to the stem.',endT(p))];
 if(soft)out.push(en(`Watch out: the stem ends in g, so keep an e before -ons. That keeps the g soft: « ${a} ».`,'Watch out: the stem ends in g, so we keep an e before the ending. That keeps the g sound soft.'));
 if(pr==="j'")out.push(en(`« ${a} » starts with a vowel sound${/^h/.test(a)?' (the h is silent)':''}, so je shortens to j'.`,'The verb starts with a vowel sound, so the word for I shortens and takes an apostrophe.'));
 out.push(frv(`${pr}${sp_(pr)}${a}`,big(`${esc(st)} + ${esc(e)} = <b>${esc(a)}</b>`),{text:`« ${pr}${sp_(pr)}${a} »: the answer is ${a}.`}));return out};

/* the near future */
const FUT=[['Je vais jouer.','I am going to play.'],['Tu vas manger.','You are going to eat.'],['Il va nager.','He is going to swim.'],['Elle va danser.','She is going to dance.'],['Nous allons chanter.','We are going to sing.'],['Vous allez regarder.','You are going to watch.'],['Ils vont parler.','They are going to speak.'],['Je vais lire.','I am going to read.'],['Elle va dormir.','She is going to sleep.'],['Nous allons partir.','We are going to leave.'],['Tu vas écrire.','You are going to write.'],['Il va voyager.','He is going to travel.']];
const futWalk=it=>{const toEn=it.say==='What does this mean?';const row=toEn?FUT.find(x=>x[0]===it.speak):FUT.find(x=>'How do you say: '+x[1]===it.say);
 if(!row)return[en('The near future: a form of aller, then a whole verb.'),rv(`So it is: ${A(it)}`)];
 const[f,e]=row;const ps=f.replace('.','').split(' '),es=e.replace('.','').split(' ');const chunks=[[ps[0],es[0]],[ps[1],es.slice(1,3).join(' ')],[ps[2],es.slice(3).join(' ')]];
 const tbl=gloss(chunks.map(c=>[`« ${esc(c[0])} »`,esc(c[1])]));
 const out=[en('The near future has three parts: who, then a form of aller (to go), then the whole verb, ending in -er, -ir or -re.','The near future has three parts: who, then a part of the verb to go, then the whole verb.',V.chips(chunks.map(c=>esc(c[0])))),
  en(`${chunks.map(c=>`« ${c[0]} » = ${c[1]}`).join(', ')}.`,`The parts mean: ${chunks.map(c=>c[1]).join(', ')}.`,tbl)];
 if(toEn){out.unshift(fb(f,big(`« ${esc(f)} »`)));out.push(rv(`« ${f} » means: ${e}`,tbl,{say:`It means: ${e}`}))}
 else out.push(frv(f,big(`« ${esc(f)} »`),{text:`« ${f} »`}));return out};

/* mon, ma, mes */
const POS={chat:'m',maison:'f',livres:'p',chien:'m',robe:'f',chaussures:'p','frère':'m','sœur':'f',parents:'p','vélo':'m','école':'f*',amis:'p'};
const POST=hi=>hiTable([['masculine','mon'],['feminine','ma'],['plural','mes']],hi);
const possWalk=it=>{const m=/before (.*)\?$/.exec(it.say||'');const n=m?m[1]:'';const g=POS[n]||'m';const a=g==='m'||g==='f*'?'mon':g==='f'?'ma':'mes';const desc=g==='p'?'plural (more than one)':g==='m'?'masculine':'feminine';
 const out=[en(`Is « ${n} » masculine, feminine or plural? It is ${desc}.`,`First: is the word masculine, feminine, or more than one? It is ${desc}.`,POST(-1))];
 if(g==='f*')out.push(en(`But « ${n} » starts with a vowel. Then we use mon, even for a feminine word, so it is easy to say.`,'But it starts with a vowel. Then we use the masculine word, even for a feminine word, so it is easy to say.',POST(0)));
 else out.push(en(`So go to the ${g==='p'?'plural':desc} row: ${a}.`,`So go to the ${g==='p'?'plural':desc} row.`,POST(g==='p'?2:g==='f'?1:0)));
 out.push(frv(`${a} ${n}`,big(`« ${a} ${esc(n)} »`),{text:`« ${a} ${n} »: the answer is ${a}.`}));return out};

/* opinions */
const OPG={"J'adore le chocolat.":[["J'adore",'I love'],['le chocolat','chocolate']],"Je n'aime pas les araignées.":[["Je n'aime pas","I don't like"],['les araignées','spiders']],"J'aime le football parce que c'est amusant.":[["J'aime",'I like'],['le football','football'],['parce que','because'],["c'est amusant","it's fun"]],"Je déteste la pluie.":[['Je déteste','I hate'],['la pluie','the rain']],'Je préfère les chats.':[['Je préfère','I prefer'],['les chats','cats']],"C'est génial !":[["C'est","It's"],['génial','great']],"C'est ennuyeux.":[["C'est","It's"],['ennuyeux','boring']],"J'aime lire parce que c'est intéressant.":[["J'aime",'I like'],['lire','reading'],['parce que','because'],["c'est intéressant","it's interesting"]],"Je n'aime pas le brocoli parce que c'est dégoûtant.":[["Je n'aime pas","I don't like"],['le brocoli','broccoli'],['parce que','because'],["c'est dégoûtant","it's disgusting"]],"J'aime bien la musique.":[["J'aime bien",'I quite like'],['la musique','music']],"C'est difficile.":[["C'est","It's"],['difficile','difficult']],"J'adore les chevaux !":[["J'adore",'I love'],['les chevaux','horses']]};
const opinWalk=it=>{const f=String(it.speak||'');const g=OPG[f]||[];const e=A(it);const tbl=gloss(g.map(c=>[`« ${esc(c[0])} »`,esc(c[1])]));
 return[fb(f,big(`« ${esc(f)} »`)),
  ...(g.length&&g[0][0]==="C'est"?[en(`Start at the beginning: « C'est » = It's.`,'Start at the beginning. The first chunk means: it is.',gloss([[`« C'est »`,"It's"]])),
   en(`The opinion word comes next: ${g.slice(1).map(c=>`« ${c[0]} » = ${c[1]}`).join(', ')}.`,`The opinion word comes next. It means: ${g.slice(1).map(c=>c[1]).join(', ')}.`,tbl)]
  :[en(g.length?`Find the opinion words first: « ${g[0][0]} » = ${g[0][1]}.`:'Find the opinion words first.',g.length?`Find the opinion words first. They mean: ${g[0][1]}.`:'Find the opinion words first.',g.length?gloss([[`« ${esc(g[0][0])} »`,esc(g[0][1])]]):''),
  en(g.length>1?`Then the rest, chunk by chunk: ${g.slice(1).map(c=>`« ${c[0]} » = ${c[1]}`).join(', ')}.`:'Then the rest, chunk by chunk.',g.length>1?`Then the rest, chunk by chunk: ${g.slice(1).map(c=>c[1]).join(', ')}.`:'Then the rest, chunk by chunk.',tbl)]),
  rv(`So it means: ${e}`,tbl,{say:`So it means: ${e}`})]};

/* sentence builder */
const SBG={'I have a black cat.':[["J'ai",'I have'],['un chat','a cat'],['noir','black']],'She is going to the beach.':[['Elle','She'],['va','is going'],['à la plage','to the beach']],'We like apples.':[['Nous','We'],['aimons','like'],['les pommes','apples']],'My sister is small.':[['Ma sœur','My sister'],['est','is'],['petite','small']],"I don't like the rain.":[['Je','I'],["n'aime pas","don't like"],['la pluie','the rain']],'The house is big.':[['La maison','The house'],['est','is'],['grande','big']],'He is going to play.':[['Il','He'],['va','is going'],['jouer','to play']],'I live in England.':[["J'habite",'I live'],['en Angleterre','in England']],'My dog is brown.':[['Mon chien','My dog'],['est','is'],['marron','brown']],'They are happy.':[['Ils','They'],['sont','are'],['contents','happy']],'I love horses.':[["J'adore",'I love'],['les chevaux','horses']],'You are going to sing.':[['Tu','You'],['vas','are going'],['chanter','to sing']]};
const SBTIP={'I have a black cat.':['The colour goes AFTER the noun in French: un chat noir.','In French the colour goes after the noun.'],'My sister is small.':['Sister is feminine, so ma, and small adds e: petite.','Sister is feminine, so we use the feminine word for my, and small adds an e.'],'The house is big.':['House is feminine, so la, and big adds e: grande.','House is feminine, so big adds an e.'],"I don't like the rain.":['ne … pas wraps the verb, and ne becomes n\' before a vowel.','The two words for not wrap around the verb.'],'They are happy.':['They are more than one, so happy adds s: contents.','They are more than one, so happy adds an s.'],'My dog is brown.':['marron never changes its ending.','The word for brown never changes its ending.'],'We like apples.':['With nous, -er verbs end in -ons: aimons.','With we, the verb ends in o n s.'],'I live in England.':["Before a vowel sound, je shortens to j': j'habite.",'The word for I shortens before a vowel sound.'],'She is going to the beach.':['Va is the elle form of aller (to go).','This is the she form of the verb to go.'],'He is going to play.':['Il va, then the whole verb: jouer.','The he form of to go, then the whole verb.'],'You are going to sing.':['Tu vas, then the whole verb: chanter.','The you form of to go, then the whole verb.'],'I love horses.':['Cheval ends in -al, so the plural is chevaux.','The word for horse ends in a l, so its plural ends in a u x.']};
const buildWalk=it=>{const e=String(it.say||'').replace(/^Build it in French: /,'');const g=SBG[e]||[];const f=String(it.speak||'');const tip=SBTIP[e]||['Put the chunks in order: who, then the verb, then the rest.','Put the chunks in order: who, then the verb, then the rest.'];
 return[en(g.length?`Split the English into chunks and swap each one: ${g.map(c=>`${c[1]} = « ${c[0]} »`).join(', ')}.`:'Split the English into chunks and swap each one for French.','Split the English into chunks, and swap each chunk for its French.',gloss(g.map(c=>[esc(c[1]),`« ${esc(c[0])} »`]))),
  en(tip[0],tip[1]),
  frv(f,big(`« ${esc(f)} »`),{text:`« ${f} »`})]};

/* understanding questions */
/* options that are French words: no English speaker buttons on them */
const nh=g=>()=>Object.assign(g(),{hear:null});
const GWHY={
 'g-art':[T.mc('How do you choose between le and la?','Know whether the noun is masculine or feminine',['Le is for big things, la for small things','Always use le'],'Every French noun is masculine or feminine. Learn each noun with its le or la.'),nh(T.mc('Which little word means "a" for a feminine noun?','une',['un','les'],'Un is for masculine nouns and une is for feminine nouns.'))],
 'g-plu':[T.mc('Most French plurals add s. Can you hear the s?','No, it is silent, but you must write it',['Yes, it is said loudly','Only at the start of a sentence'],'The plural s is silent. You hear the plural in les.'),T.mc('What happens to a word ending in -eau, like gâteau, in the plural?','It adds x: gâteaux',['It adds s: gâteaus','It adds es: gâteaues'],'Words ending in -eau add x in the plural.')],
 'g-etre':[T.mc('Why do we learn être as a table?','It is irregular, so each form is different',['It follows the -er pattern','It never changes'],'Être is irregular: suis, es, est, sommes, êtes, sont.'),T.mc('What does être mean?','to be',['to have','to go'],'Être means to be: je suis means I am.')],
 'g-avoir':[T.mc('In French, how do you say you are 7?','With avoir: "I have 7 years"',['With être: "I am 7"','With aller: "I go 7"'],'French uses avoir for age: j\'ai sept ans.'),T.mc('Why is it j\'ai and not je ai?','Je shortens to j\' before a vowel',['Ai is a name','It is a spelling mistake'],'Before a vowel, je loses its e and takes an apostrophe.')],
 'g-aller':[T.mc('What does aller mean?','to go',['to have','to be'],'Aller means to go: je vais à l\'école means I go to school.'),T.mc('What else can aller help you say?','What is going to happen (the near future)',['What happened yesterday','Your name'],'A form of aller plus a whole verb makes the near future: je vais jouer.')],
 'g-adj':[T.mc('A describing word goes with a feminine noun. What usually happens?','It adds e',['It adds x','It never changes'],'Describing words agree: feminine adds e, plural adds s.'),T.mc('Where do most colours go in French?','After the noun',['Before the noun','At the end of the sentence'],'French says un chat noir: the colour comes after the noun.')],
 'g-neg':[T.mc('Where do ne and pas go?','Around the verb',['Both at the start','Both at the end'],'Ne goes before the verb and pas goes after it.'),T.mc('Why is it n\'aime and not ne aime?','Ne shortens to n\' before a vowel',['Aime is a name','It is a typing mistake'],'Before a vowel, ne loses its e and takes an apostrophe.')],
 'g-er':[T.mc('How do you make the je form of an -er verb?','Take off -er, add e',['Add -ons','Keep the -er'],'Chop off -er to find the stem, then add the ending for the person.'),T.mc('Je joue, tu joues, ils jouent. What do you notice when you say them?','They all sound the same',['They all sound different','Only ils is said'],'The endings -e, -es and -ent are silent, so these forms sound the same.')],
 'g-fut':[T.mc('How do you make the near future?','A form of aller, then a whole verb',['A form of être, then a noun','Just add -ons'],'Je vais jouer: a form of aller (vais) plus the whole verb (jouer) means I am going to play.'),nh(T.mc('In "Nous allons chanter", which word tells you WHO?','Nous',['allons','chanter'],'Nous means we. Allons is the aller part, and chanter is the whole verb.'))],
 'g-poss':[nh(T.mc('Which word for "my" goes with a plural noun?','mes',['mon','ma'],'Mes goes with all plurals: mes livres, mes amis.')),T.mc('École is feminine. Why is it mon école?','It starts with a vowel, so mon is easier to say',['École is really masculine','Ma is never used'],'Before a vowel, feminine words take mon, to make them easy to say.')],
 'g-opin':[T.mc('What does "parce que" do in a sentence?','It gives a reason (because)',['It says no','It asks a question'],'Parce que means because: it adds your reason.'),nh(T.mc('Which shows the strongest liking?','J\'adore',['J\'aime bien','Je n\'aime pas'],'J\'adore means I love, stronger than j\'aime (I like) and j\'aime bien (I quite like).'))],
 'g-build':[T.mc('What is a good way to build a French sentence?','Swap chunks, then check word order and endings',['Translate each word in English order','Use only nouns'],'Chunk it, swap each chunk, then check the colour comes after the noun and the endings agree.'),T.mc('"I have a black cat." Where does noir go?','After chat: un chat noir',['Before chat: un noir chat','At the start: Noir un chat'],'In French most colours come after the noun.')]};
const INTRO={
 'g-art':[en('Every French noun is masculine or feminine. The words for "the" and "a" change to match.','Every French noun is masculine or feminine. The words for the and a change to match.',ARTT(-1)),fb('le chat, la maison, un chat, une maison',V.chips(['le chat','la maison','un chat','une maison']))],
 'g-plu':[en('To make a plural: change the little word to les, then add s to the noun (you cannot hear it). Words ending in -eau add x, and -al changes to -aux.','To make a plural, change the little word to the plural one, then add an s to the noun. You cannot hear it. Some endings change in a different way.',V.chips(['le chat → les chats','le gâteau → les gâteaux','le cheval → les chevaux'])),fb('le chat, les chats',big('« les chats »'))],
 'g-adj':[en('French describing words agree with their noun. Feminine: add e. More than one: add s. Both: add es.','French describing words agree with their noun. Feminine: add an e. More than one: add an s. Both: add e s.',adjT(ADJ[0],-1)),fb('le chat est petit. La maison est petite.',V.chips(['le chat est petit','la maison est petite']))],
 'g-neg':[en('To say NOT in French, wrap the verb: ne before it, pas after it. Before a vowel, ne becomes n\'.','To say not in French, wrap the verb: one little word before it, and the word for not after it.',V.chips(['Je mange → Je <b>ne</b> mange <b>pas</b>'])),fb('Je mange. Je ne mange pas.',big('« Je ne mange pas. »'))],
 'g-er':[en('Most French verbs end in -er. Chop off -er to get the stem, then add the ending for the person.','Most French verbs end in e r. Chop that off to get the stem, then add the ending for the person.',endT('')),fb('je joue, nous jouons, vous jouez',V.chips(['je joue','nous jouons','vous jouez']))],
 'g-fut':[en('To say what is GOING to happen: a form of aller, then the whole verb.','To say what is going to happen, use a part of the verb to go, then the whole verb.',gloss([['« Je vais »','I am going'],['« jouer »','to play']])),fb('Je vais jouer.',big('« Je vais jouer. »'))],
 'g-poss':[en('"My" has three forms: mon (masculine), ma (feminine), mes (plural). One thing starting with a vowel always takes mon.','My has three forms: one for masculine, one for feminine, and one for plural.',POST(-1)),fb('mon chat, ma maison, mes livres',V.chips(['mon chat','ma maison','mes livres']))],
 'g-opin':[en('An opinion has parts: how you feel, what about, and why (parce que = because). Find the feeling words first.','An opinion has parts: how you feel, what about, and why. Find the feeling words first.',gloss([["« J'adore »",'I love'],["« J'aime »",'I like'],["« Je n'aime pas »","I don't like"],['« Je déteste »','I hate'],['« parce que »','because']])),fb("J'adore le chocolat.",big("« J'adore le chocolat. »"))],
 'g-build':[en('To build a sentence: split the English into chunks, swap each chunk for French, then check the word order and the endings.','To build a sentence, split the English into chunks, swap each chunk for French, then check the word order and the endings.',gloss([['I have',"« J'ai »"],['a cat','« un chat »'],['black','« noir »']])),fb("J'ai un chat noir.",big("« J'ai un chat noir. »"))]};
const GWALK={'g-art':artWalk,'g-plu':plWalk,'g-adj':adjWalk,'g-neg':negWalk,'g-er':erWalk,'g-fut':futWalk,'g-poss':possWalk,'g-opin':opinWalk,'g-build':buildWalk,'g-etre':conjWalk('etre'),'g-avoir':conjWalk('avoir'),'g-aller':conjWalk('aller')};
LK.LANDS.lapin2.STEPS.flatMap(s=>s.skills).forEach(id=>{const key=`K:lapin2:${id}`;const v={'g-etre':'etre','g-avoir':'avoir','g-aller':'aller'}[id];
 T.add(key,{y:5,lesson:v?conjLesson(v):lesQ(INTRO[id],GWALK[id]),walk:GWALK[id],cue:(INTRO[id]||[{}])[0].text,why:GWHY[id]})});
})();
