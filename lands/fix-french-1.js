/* audit 7 Dec 2026: fixes for the units in packet french-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Chats with Lapin, Year 3 and 4: words (w-hello, w-num, w-col, w-ani, w-fam, w-food, w-body), chats (c-hello, c-num, c-col, c-ani,
   c-fam, c-food, c-body), read (r-words) and write (e-words).
   - Every lesson now shows ALL the words the bank asks (picture, French, English), teaches the method, works one example fully,
     and ends on a TAP about a DIFFERENT word or chat.
   - Walk-throughs: the first-miss beats give a clue (what the thing does, its parts, a sound pattern, the grammar step) but never
     the meaning or the reply; the reveal gives the answer and why.
   - Voice rule (as in teach-lapin.js): a beat whose `say` is French has lang:'fr'. English beats never put French in `say`.
   - Understanding questions are about each unit's own idea; French appears only in the picture, never in what the English voice reads. */
(function(){const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,esc=T.esc;
if(!window.LK||!LK.LANDS.lapin)return;
const pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
const fb=(fr,html,o={})=>b(o.text||`« ${fr} »`,html,Object.assign({say:fr,lang:'fr'},o));
const frv=(fr,html,o={})=>fb(fr,html,Object.assign({reveal:true},o));
const en=(text,say,html)=>b(text,html,{say:say||text});
const big=s=>`<div class="tv-big" style="color:#ffd0e4">${s}</div>`;
const bun=(w,clue)=>`<div class="tv-row"><span style="font-size:80px">🐰</span><span class="tv-big" style="color:#ffd0e4">« ${esc(w)} »</span>${clue?`<span style="font-size:60px">${clue}</span>`:''}</div>`;
const cap1=s=>s[0].toUpperCase()+s.slice(1);
const quiet=s=>s.replace(/["«»]/g,'');
const mean=w=>/\s/.test(w)?'Those words mean':'That word means';
const NUMW=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'];
const NAME=()=>(window.H&&H.S&&H.S.childName)||'{KID}';
const AGE=()=>Math.min((window.H&&H.S&&H.S.age)||4,10);
const clueOf=it=>{const m=/<span class="lp-clue">([\s\S]*)<\/span><\/div>\s*$/.exec((it&&it.html)||'');return m?m[1]:''};

/* ================= words: [French, English, picture, clue (caption), clue (English voice), memory hook (caption), hook (English voice)] =================
   The clue never says the meaning: it says what the thing does or looks like, or what a part of the word means. The hook comes with the answer. */
const COLS=[['rouge','rouge','red','#ff4d5e'],['bleu','bleue','blue','#3b8cff'],['jaune','jaune','yellow','#ffd43b'],['vert','verte','green','#40c057'],['rose','rose','pink','#ff8cc6'],['orange','orange','orange','#ff922b'],['violet','violette','purple','#9c6bff'],['noir','noire','black','#222'],['blanc','blanche','white','#fff']];
const sw=c=>`<i class="lp-sw" style="background:${c}"></i>`;
const CCLUE={rouge:['It is the colour of a fire engine.','Picture red rosy cheeks.'],bleu:['It is the colour of the sky on a sunny day.','It sounds a bit like "blue".','It sounds a bit like blue.'],jaune:['It is the colour of a banana.','Picture a big yellow sun.'],vert:['It is the colour of grass.','Picture very green grass.'],rose:['It is the colour of a flamingo.','Like a pink rose.'],orange:['It is the colour of a carrot.','It is spelled just like orange in English!'],violet:['There is a small flower called a violet. What colour is it?','Violets are small purple flowers.'],noir:['It is the colour of the sky at night.','Picture the black night sky.'],blanc:['It is the colour of snow.','It sounds a bit like "blank", and a blank page is white.','It sounds a bit like blank, and a blank page is white.']};
const WD={
 hello:[['bonjour','hello','👋😀','Break it into two parts: « bon » means good, and « jour » means day.','Break it into two parts. The first part means good, and the second part means day.','Good day! You say it with a smile when you arrive.'],
  ['au revoir','goodbye','👋🚪','« revoir » means see again. When do you say "see you again"?','The last part means see again. When do you say: see you again?','See you again! You say it at the door when you leave.'],
  ['merci','thank you','🙏','You say it when someone gives you a present.','You say it when someone gives you a present.','It sounds a bit like "mercy".','It sounds a bit like mercy.'],
  ['oui','yes','👍','Lapin nods his head when he says it.','Lapin nods his head when he says it.','It sounds just like "we".','It sounds just like we.'],
  ['non','no','🙅‍♀️','Lapin shakes his head when he says it.','Lapin shakes his head when he says it.','It sounds like "no", with an n on the end.','It sounds like no, with an n on the end.'],
  ['bonne nuit','good night','🛌','The second word, « nuit », means night. When do you say it?','The second word means night. When do you say it?','You say it at bedtime.']],
 col:COLS.map(c=>{const k=CCLUE[c[0]];return[c[0],c[2],sw(c[3]),k[0],k[0],k[1],k[2]||k[1]]}),
 ani:[['le chat','the cat','🐱','This animal says miaow.','This animal says miaow.','« chat » sounds like "sha": the t is silent.','It sounds like sha. The t at the end is silent.'],
  ['le chien','the dog','🐶','This animal says woof and wags its tail.','This animal says woof and wags its tail.','Woof woof!'],
  ['le lapin','the rabbit','🐇',"That is Lapin's own name! What animal is Lapin?","That is Lapin's own name! What animal is Lapin?",'Lapin is a rabbit!'],
  ['le cheval','the horse','🐴','You can ride this animal. It goes clip clop.','You can ride this animal. It goes clip clop.','Clip clop!'],
  ['le poisson','the fish','🐟','This animal swims and has fins.','This animal swims and has fins.','Splash!'],
  ["l'oiseau",'the bird','🐦','This animal has wings and sings in the trees.','This animal has wings and sings in the trees.','Tweet tweet!'],
  ['la souris','the mouse','🐭','This animal is tiny and squeaks.','This animal is tiny and squeaks.','Squeak!'],
  ['la licorne','the unicorn','🦄','The end of the word, « corne », means horn. Which animal has one horn?','The end of the word means horn. Which animal has one horn?','The one with a horn!'],
  ['le cochon','the pig','🐷','This animal says oink and rolls in mud.','This animal says oink and rolls in mud.','Oink!'],
  ['la vache','the cow','🐮','This animal says moo and gives us milk.','This animal says moo and gives us milk.','Moo!']],
 fam:[['maman','mum','👩💗👧','It starts with "ma", so it is a woman. It does not end in "ee", so it is not a grandparent.','It starts with ma, so it is a woman. It does not end in an ee sound, so it is not a grandparent.','It sounds like "mama".','It sounds like mama.'],
  ['papa','dad','👨💗👧','It starts with "pa", so it is a man. It does not end in "ee", so it is not a grandparent.','It starts with pa, so it is a man. It does not end in an ee sound, so it is not a grandparent.','Lots of children call their dad papa too.'],
  ['mon frère','my brother','👧🤝👦','« mon » means my. « frère » is a boy who has the same mum and dad as you.','The first word means my. The second word is a boy who has the same mum and dad as you.','A boy who has the same mum and dad as you is your brother.'],
  ['ma sœur','my sister','👧🤝👧','« ma » means my. « sœur » is a girl who has the same mum and dad as you.','The first word means my. The second word is a girl who has the same mum and dad as you.','A girl who has the same mum and dad as you is your sister.'],
  ['le bébé','the baby','👶','Say it slowly: bé-bé. Which English word does it sound like?','Say it slowly. Which English word does it sound like?','It sounds like "baby".','It sounds like baby.'],
  ['mamie','granny','👵','It starts with "ma", so it is a woman. It ends in "ee": what does that ending tell you?','It starts with ma, so it is a woman. It ends in an ee sound. What does that ending tell you?','The "ee" ending is for grandparents.'],
  ['papi','grandad','👴','It starts with "pa", so it is a man. It ends in "ee": what does that ending tell you?','It starts with pa, so it is a man. It ends in an ee sound. What does that ending tell you?','The "ee" ending is for grandparents.']],
 food:[['une pomme','an apple','🍎','It is a crunchy fruit that can be red or green.','It is a crunchy fruit that can be red or green.','Crunch!'],
  ['une banane','a banana','🍌','Say it slowly: ba-nane. Which English fruit does it sound like?','Say it slowly. Which English fruit does it sound like?','It sounds like "banana".','It sounds like banana.'],
  ['une fraise','a strawberry','🍓','It is a small red fruit with tiny seeds on the outside.','It is a small red fruit with tiny seeds on the outside.','Small, red and sweet.'],
  ['du pain','some bread','🍞','You make sandwiches and toast with it.','You make sandwiches and toast with it.','Yum, a sandwich!'],
  ['du fromage','some cheese','🧀','Mice love it, and it can go in a sandwich.','Mice love it, and it can go in a sandwich.','Mice love it!'],
  ['un gâteau','a cake','🎂','You have one on your birthday, with candles.','You have one on your birthday, with candles.','A birthday treat.'],
  ['une glace','an ice cream','🍦','The same word also means ice. Which food is a cold, icy treat?','The same word also means ice. Which food is a cold, icy treat?','A cold, icy treat!'],
  ['du lait','some milk','🥛','It is a white drink that comes from a cow.','It is a white drink that comes from a cow.','A drink from a cow.']],
 body:[['la tête','the head','<span class="lp-head">🧒</span>','It is right at the top of you. Touch it!','It is right at the top of you. Touch it!','Touch your head!'],
  ['les yeux','the eyes','👀','You see with them. You have two.','You see with them. You have two.','Blink your eyes!'],
  ['le nez','the nose','👃','You smell with it.','You smell with it.','Touch your nose!'],
  ['la bouche','the mouth','👄','You eat and talk with it.','You eat and talk with it.','Open your mouth!'],
  ['les oreilles','the ears','👂👂','You hear with them. You have two.','You hear with them. You have two.','Wiggle your ears!'],
  ['la main','the hand','✋','You wave and hold things with it.','You wave and hold things with it.','Wave your hand!'],
  ['le pied','the foot','🦶','You stand on it, and your shoe goes on it.','You stand on it, and your shoe goes on it.','Stamp your foot!'],
  ['le bras','the arm','💪','It goes from your shoulder to your hand.','It goes from your shoulder to your hand.','Stretch your arm!'],
  ['la jambe','the leg','🦵','It goes from your hip down to your foot.','It goes from your hip down to your foot.','Kick your leg!']]};
WD.num=NUMW.slice(1).map((w,i)=>[w,String(i+1),`<b class="lp-n">${i+1}</b>`]);
const ROW={};Object.keys(WD).forEach(t=>WD[t].forEach(r=>ROW[r[0]]={t,fr:r[0],en:r[1],pic:r[2],clue:r[3]||'',clueSay:r[4]||r[3]||'',hook:r[5]||'',hookSay:quiet(r[6]||r[5]||'')}));
/* how she tells two look-alike answers apart */
const MIX={bonjour:'Two pictures show a wave: the smiling one is for when you arrive, the one at the door is for when you leave.','au revoir':'Two pictures show a wave: the smiling one is for when you arrive, the one at the door is for when you leave.',maman:'Careful: « mamie » also starts with "ma".',papa:'Careful: « papi » also starts with "pa".',mamie:'Careful: « maman » also starts with "ma", but it does not end in "ee".',papi:'Careful: « papa » also starts with "pa", but it does not end in "ee".'};
const MIXSAY={bonjour:'Two pictures show a wave. The smiling one is for when you arrive, the one at the door is for when you leave.','au revoir':'Two pictures show a wave. The smiling one is for when you arrive, the one at the door is for when you leave.',maman:'Careful: another family word also starts with ma.',papa:'Careful: another family word also starts with pa.',mamie:'Careful: the word for mum also starts with ma, but it does not end in ee.',papi:'Careful: the word for dad also starts with pa, but it does not end in ee.'};
const TINTRO={hello:['first chatting words: hello, goodbye, thank you, yes, no and good night','first chatting words'],num:['numbers from one to ten','numbers'],col:['colour words','colour words'],ani:['animal words','animal words'],fam:['family words','family words'],food:['food words','food words'],body:['body words','body words']};
/* the method, per topic: [caption, English voice] */
const TMETHOD={
 hello:['Listen to the word, say it with Lapin, and think what it means. Stuck? Break it into parts, or think when you would say it.','Listen to the word, say it with Lapin, and think what it means. Stuck? Break it into parts, or think when you would say it.'],
 num:['To work out a number word, count in French on your fingers: « un, deux, trois … », one finger for each word. Stop when you say Lapin\'s word. Your fingers show the number.','To work out a number word, count in French on your fingers, one finger for each word. Stop when you say Lapin\'s word. Your fingers show the number.'],
 col:['Listen to the word, say it with Lapin, and think what it means. Stuck? Think of something that is always that colour.','Listen to the word, say it with Lapin, and think what it means. Stuck? Think of something that is always that colour.'],
 ani:['Listen to the word, say it with Lapin, and think what it means. Stuck? Think what the animal does or says.','Listen to the word, say it with Lapin, and think what it means. Stuck? Think what the animal does or says.'],
 fam:['Listen to how the word starts and ends. Words that start with "ma" are women, and "pa" are men. An "ee" sound at the end (mamie, papi) means a grandparent. « mon » and « ma » both mean my.','Listen to how the word starts and ends. Words that start with ma are women, and pa are men. An ee sound at the end means a grandparent. Two little words both mean my.'],
 food:['Listen to the word, say it with Lapin, and think what it means. The little word in front means a (« un », « une ») or some (« du »). Stuck? Think what the food looks or tastes like.','Listen to the word, say it with Lapin, and think what it means. The little word in front means a, or some. Stuck? Think what the food looks or tastes like.'],
 body:['Listen to the word, say it with Lapin, and touch that part of your body. « le », « la » and « les » all mean the: « les » is for more than one, like your two eyes.','Listen to the word, say it with Lapin, and touch that part of your body. The little word in front means the.']};
const grid=rows=>`<div class="tv-row" style="flex-wrap:wrap;max-width:620px">${rows.map(r=>`<span style="display:inline-flex;flex-direction:column;align-items:center;gap:2px;margin:4px 8px;min-width:88px"><span style="font-size:40px;line-height:1.1">${r[2]}</span><b style="font-size:20px">${esc(r[0])}</b>${/^\d+$/.test(r[1])?'':`<small style="font-size:16px">${esc(r[1])}</small>`}</span>`).join('')}</div>`;
const pickPic=it=>`<div style="max-width:260px;display:flex;justify-content:center">${it.opts[it.ans]}</div>`;
const tapOf=(it,cap)=>({text:cap,say:cap,html:bun(it.frWord||''),tap:{opts:it.opts.map(o=>`<span style="display:inline-flex;align-items:center;justify-content:center;font-size:44px">${o}</span>`),ans:it.ans,no:'Not that one. Say the word again and think what it means.'}});
const countChips=n=>V.chips(NUMW.slice(1,n+1).map((x,i)=>`${i+1} ${x}`));

/* the walk on a word: first miss = the word and a clue; second miss = the meaning, the hook and the picture */
const wordWalk=it=>{const w=it.frWord,d=ROW[w];
 if(!d)return[en('Listen to Lapin again. Say the word yourself and think what it means.'),rv(`It is this picture: ${A(it)}`,pickPic(it),{say:'It is this picture.'})];
 if(d.t==='num'){const n=+d.en;return[fb(w,bun(w),{text:`Lapin says « ${w} ».`}),
  en(`Count in French on your fingers, one finger for each word: « ${NUMW.slice(1).join(', ')} ». Stop when you say « ${w} ».`,'Count in French on your fingers, one finger for each word. Stop when you say the word Lapin said.',V.chips(NUMW.slice(1).map(esc))),
  en('How many fingers are up? Find that number.','How many fingers are up? Find that number.',V.emo('✋',1)),
  rv(`« ${NUMW.slice(1,n+1).join(', ')} »: that is ${n} ${n===1?'finger':'fingers'}. So « ${w} » means ${A(it)}.`,countChips(n),{say:`That is ${n} ${n===1?'finger':'fingers'}. So the word means ${n}.`})]}
 const out=[fb(w,bun(w),{text:`Lapin says « ${w} ».`}),en(d.clue,d.clueSay)];
 if(MIX[w])out.push(en(MIX[w],MIXSAY[w]));
 out.push(d.t==='col'?rv(`« ${w} » means ${d.en}. ${d.hook} This is the colour ${d.en}.`,pickPic(it),{say:`${mean(w)} ${d.en}. ${d.hookSay}`})
  :rv(`« ${w} » means ${d.en}. ${d.hook} This picture shows ${d.en}: ${A(it)}`,pickPic(it),{say:`${mean(w)} ${d.en}. ${d.hookSay}`}));return out};
/* a worked example on another word (all of it, so she sees the method reach the answer) */
const wordDemo=(t,w)=>{const d=ROW[w];
 if(t==='num'){const n=+d.en;return[fb(w,bun(w),{text:`Watch me first. Lapin says « ${w} ».`}),
  fb(NUMW.slice(1,n+1).join(', '),countChips(n),{text:`I count on my fingers: « ${NUMW.slice(1,n+1).join(', ')} ». Stop!`}),
  en(`That is ${n} fingers, so « ${w} » means ${n}.`,`That is ${n} fingers, so the word means ${n}.`,`<b class="lp-n">${n}</b>`)]}
 return[fb(w,bun(w),{text:`Watch me first. Lapin says « ${w} ».`}),en(d.clue,d.clueSay),
  en(`So « ${w} » means ${d.en}. ${d.hook}`,`So ${mean(w).toLowerCase()} ${d.en}. ${d.hookSay}`,`<span style="font-size:70px">${d.pic}</span>`)]};
const wordLesson=t=>ex=>{const rows=WD[t],w0=ex&&ex.frWord;
 const halves=rows.length>6?[rows.slice(0,Math.ceil(rows.length/2)),rows.slice(Math.ceil(rows.length/2))]:[rows];
 const out=[en(`Lapin only speaks French. Let's learn his ${TINTRO[t][0]}. Each word has a picture.`,`Lapin only speaks French. Let's learn his ${TINTRO[t][1]}. Each word has a picture.`,grid(rows))];
 halves.forEach(h=>out.push(fb(h.map(r=>r[0]).join(', '),grid(h),{text:'Say them with Lapin: '+h.map(r=>`« ${r[0]} »`).join(' ')})));
 if(t==='hello')out.push(en(MIX.bonjour,MIXSAY.bonjour,grid(rows.slice(0,2))));
 out.push(en(TMETHOD[t][0],TMETHOD[t][1],t==='num'?V.emo('✋',1):''));
 const pool=t==='num'?['trois','cinq','six','sept','huit'].filter(x=>x!==w0):rows.map(r=>r[0]).filter(x=>x!==w0);
 out.push(...wordDemo(t,pk(pool)));
 if(!ex||!ex.opts)return out;
 out.push(fb(w0,bun(w0),{text:`Your turn! Lapin says « ${w0} ».`}));
 out.push(tapOf(ex,t==='num'?'Which number is it? You choose!':'Which picture is it? You choose!'));return out};
const wordCue=t=>it=>{const w=it&&it.frWord;if(!w)return t==='num'?'Count in French on your fingers until you reach the word Lapin says.':'Say the word to yourself and think what it means. Then find its picture.';
 if(t==='num')return `Count in French on your fingers, from « un » up to « ${w} ». How many fingers?`;
 return `Say « ${w} » to yourself. What does it mean? Then find its picture.`};

/* ================= chats ================= */
const FRU={'🍎':['pommes','apples'],'⭐':['étoiles','stars'],'🦄':['licornes','unicorns'],'🍓':['fraises','strawberries']};
const COLITEMS=[['la fraise',0,'f','strawberry'],['la banane',2,'f','banana'],['la grenouille',3,'f','frog'],['la mer',1,'f','sea'],['le cochon',4,'m','pig'],['la feuille',3,'f','leaf'],['le citron',2,'m','lemon'],['la licorne',8,'f','unicorn'],['le chat',7,'m','cat']];
const BODYMAP={'la tête':'à la tête','les yeux':'aux yeux','le nez':'au nez','la bouche':'à la bouche','les oreilles':'aux oreilles','la main':'à la main','le pied':'au pied','le bras':'au bras','la jambe':'à la jambe'};
const ART={'le':'un','la':'une',"l'":'un'};
const aniSay=s=>{const m=s.match(/^(le |la |l')(.*)$/);return `C'est ${ART[m[1].trim()]} ${m[2]}.`};
const others=(t,w,n=2)=>shuf(WD[t].filter(x=>x[0]!==w)).slice(0,n);
const byPic=(t,c)=>WD[t].find(x=>x[2]===c);
/* info for one chat: q, qEn, see, tip [caption, voice] (method, no answer), right, rightEn, wrong[], why [caption, voice] (the reason, with the reveal), cue */
const CH={
 hello:it=>{const q=it.speak,nm=NAME();const H0={
   "Bonjour ! Comment tu t'appelles ?":['Hello! What is your name?','',['Lapin wants to know your name. Find the reply that tells him your name. Careful: « J\'ai … ans » tells your age, not your name.','Lapin wants to know your name. Find the reply that tells him your name. Careful: one reply tells your age, not your name.'],`Je m'appelle ${nm}.`,`My name is ${nm}.`,[`J'ai ${NUMW[AGE()]} ans.`,'Au revoir !'],['« Je m\'appelle » means "my name is", so it answers his question.','The first part means my name is, so it answers his question.']],
   'Ça va ?':['How are you?','a smiley face',['Lapin wants to know how you are. The smiley face is a clue. Find the reply that tells him how you feel. The other replies tell a name or a colour.','Lapin wants to know how you are. The smiley face is a clue. Find the reply that tells him how you feel. The other replies tell a name or a colour.'],'Ça va bien, merci !','I am fine, thank you!',["Je m'appelle Lapin.",'Il est rouge.'],['« bien » means well, and « merci » means thank you: it tells him you are fine.','The middle word means well, and the last word means thank you. It tells him you are fine.']],
   'Au revoir !':['Goodbye!','someone waving goodbye at the door',['Lapin is saying goodbye. When someone says goodbye, you say goodbye back. Careful: « Bonjour ! » is hello, for when you arrive.','Lapin is saying goodbye. When someone says goodbye, you say goodbye back. Careful: one reply means hello, which is for when you arrive.'],'Au revoir, Lapin !','Goodbye, Lapin!',['Bonjour !','Oui, merci.'],['You say goodbye back, and add his name.','You say goodbye back, and add his name.']],
   'Tu veux une carotte ?':['Would you like a carrot?','a carrot',['Lapin is offering you a carrot. A polite answer says yes and please. Careful: « Bonne nuit ! » means good night.','Lapin is offering you a carrot. A polite answer says yes and please. Careful: one reply means good night.'],"Oui, s'il te plaît !",'Yes, please!',['Bonne nuit !','Je suis triste.'],['« oui » means yes, and « s\'il te plaît » means please.','The first word means yes, and the rest means please.']]}[q];
  if(!H0)return null;return{q,qEn:H0[0],see:H0[1],tip:H0[2],right:H0[3],rightEn:H0[4],wrong:H0[5],why:H0[6],cue:H0[2][1].split('. ').slice(0,2).join('. ')+'.'}},
 num:it=>{const q=it.speak;if(/âge/.test(q)){const a=AGE();return{q,qEn:'How old are you?',see:'a birthday cake',tip:['Lapin wants to know how old you are. « J\'ai … ans » means "I am … years old". Find the reply with the French number for your age.','Lapin wants to know how old you are. Find the reply that says how old you are, with the French number for your age.'],right:`J'ai ${NUMW[a]} ans.`,rightEn:`I am ${a} years old.`,wrong:[`J'ai ${NUMW[a>8?a-2:a+2]} ans.`,`Je m'appelle ${NAME()}.`],why:[`You are ${a}, and « ${NUMW[a]} » means ${a}.`,`You are ${a}, so the reply has the French word for ${a}.`],cue:'Lapin wants to know how old you are. Find the reply with your age in French.'}}
  const c=clueOf(it);const f=Object.keys(FRU).find(k=>c.includes(k));if(!f)return null;const n=c.split(f).length-1;const fw=FRU[f];
  const w=[n-1,n+1].filter(x=>x>=2&&x<=10).map(x=>`${cap1(NUMW[x])} ${fw[0]}.`);
  return{q,qEn:`How many ${fw[1]}?`,see:'',tip:['Count them in French, touching each one and saying one number for each. The last number you say is how many.','Count them in French, touching each one and saying one number for each. The last number you say is how many.'],right:`${cap1(NUMW[n])} ${fw[0]}.`,rightEn:`${n} ${fw[1]}.`,wrong:w,count:n,emoji:f,why:[`The last number you say is « ${NUMW[n]} », so there are ${n} ${fw[1]}.`,`The last number you say is ${n}, so there are ${n} ${fw[1]}.`],cue:'Count the pictures in French, one number for each. The last number you say is how many.'}},
 col:it=>{const q=it.speak;const r=COLITEMS.find(x=>q.includes(x[0]+' ?'));if(!r)return null;const[n,ci,g,enN]=r;const C=COLS[ci];const pro=g==='f'?'Elle':'Il';const form=c=>g==='f'?c[1]:c[0];
  const tip=g==='f'?[`Look at the picture: what colour is it? « ${n} » starts with la, so it is a girl word: the reply starts « Elle est », and the colour takes its girl ending.`,'Look at the picture: what colour is it? This is a girl word, so the reply starts with the word for she, and the colour takes its girl ending.']
   :[`Look at the picture: what colour is it? « ${n} » starts with le, so it is a boy word: the reply starts « Il est », and the colour stays as it is.`,'Look at the picture: what colour is it? This is a boy word, so the reply starts with the word for he, and the colour stays as it is.'];
  const why=g==='m'?[`The ${enN} is ${C[2]}: « ${C[0]} ». It is a boy word, so the colour stays « ${C[0]} ».`,`The ${enN} is ${C[2]}. It is a boy word, so the colour word stays as it is.`]
   :C[1]===C[0]?[`The ${enN} is ${C[2]}: « ${C[0]} ». It is a girl word, but « ${C[0]} » already ends in e, so it stays the same.`,`The ${enN} is ${C[2]}. It is a girl word, but this colour word already ends in e, so it stays the same.`]
   :C[1]===C[0]+'e'?[`The ${enN} is ${C[2]}: « ${C[0]} ». It is a girl word, so « ${C[0]} » adds an e: « ${C[1]} ».`,`The ${enN} is ${C[2]}. It is a girl word, so the colour word adds an e.`]
   :[`The ${enN} is ${C[2]}: « ${C[0]} ». It is a girl word, and this colour changes its ending: « ${C[0]} » becomes « ${C[1]} ».`,`The ${enN} is ${C[2]}. It is a girl word, and this colour word changes its ending for girl words.`];
  return{q,qEn:`What colour is the ${enN}?`,see:'',tip,right:`${pro} est ${form(C)}.`,rightEn:`It is ${C[2]}.`,wrong:shuf(COLS.filter((c,i)=>i!==ci&&!(ci===8&&(i===4||i===6)))).slice(0,2).map(c=>`${pro} est ${form(c)}.`),why,cue:`What colour is it in the picture? « ${n} » is a ${g==='f'?'girl':'boy'} word.`}},
 ani:it=>{const c=clueOf(it);const r=byPic('ani',c);if(!r)return null;const aEn=r[1].replace(/^the /,'a ');const art=r[0].match(/^(le |la |l')/)[1].trim();const right=aniSay(r[0]);
  const rule=art==='la'?'« la » changes to « une »':art==='le'?'« le » changes to « un »':`with « l' » you have to remember: « ${r[0].slice(2)} » is a boy word, so it is « un »`;
  const ruleSay=art==='la'?'It is a girl word, so it takes the girl word for "a".':art==='le'?'It is a boy word, so it takes the boy word for "a".':'You cannot hear if it is a boy or girl word, so you have to remember: it is a boy word, so it takes the boy word for "a".';
  return{q:it.speak,qEn:'What is it?',see:'',tip:['Which animal is in the picture? Think of its French name. Every reply starts « C\'est », "it is", so look at the animal word.','Which animal is in the picture? Think of its French name. Every reply starts with the words for it is, so look at the animal word.'],right,rightEn:`It is ${aEn}.`,wrong:others('ani',r[0]).map(x=>aniSay(x[0])),
   why:[`The picture shows ${r[1]}: « ${r[0]} ». To say "a", ${rule}.`,`The picture shows ${r[1]}. ${ruleSay}`],cue:'Which animal is it? Find the reply with its French name.'}},
 fam:it=>{const c=clueOf(it);const r=byPic('fam',c);if(!r)return null;return{q:it.speak,qEn:'Who is it?',see:'',tip:['Who is in the picture? Think of the French word for that person. Every reply starts « C\'est », "it is", so look at the person word.','Who is in the picture? Think of the French word for that person. Every reply starts with the words for it is, so look at the person word.'],right:`C'est ${r[0]}.`,rightEn:`It is ${r[1]}.`,wrong:others('fam',r[0]).map(x=>`C'est ${x[0]}.`),why:[`The picture shows ${r[1]}: « ${r[0]} ».`,`The picture shows ${r[1]}.`],cue:'Who is in the picture? Find the reply with the French word for that person.'}},
 food:it=>{const c=clueOf(it).replace('💭','');const r=byPic('food',c);if(!r)return null;const s=x=>`Je voudrais ${x}, s'il te plaît.`;return{q:it.speak,qEn:'What do you want?',see:'',tip:['Look in the thought bubble: what would you like? Every reply starts « Je voudrais », "I would like", so look at the food word.','Look in the thought bubble: what would you like? Every reply starts with the words for I would like, so look at the food word.'],right:s(r[0]),rightEn:`I would like ${r[1]}, please.`,wrong:others('food',r[0]).map(x=>s(x[0])),why:[`The thought bubble shows ${r[1]}: « ${r[0]} ».`,`The thought bubble shows ${r[1]}.`],cue:'What is in the thought bubble? Find the reply that asks for it.'}},
 body:it=>{const c=clueOf(it).replace('🩹','');const r0=byPic('body',c);if(!r0)return null;const part=r0[1].replace(/^the /,'');const pl=/^les /.test(r0[0]);const art=r0[0].split(' ')[0];
  const rule=art==='le'?'« à » + « le » join to make « au »':art==='les'?'« à » + « les » join to make « aux »':'« à la » stays as it is';
  const ruleSay=art==='le'?'It is a boy word, so the two little words join into one.':art==='les'?'There are two of them, so the little words join into the word for more than one.':'It is a girl word, so the little words stay as they are.';
  return{q:it.speak,qEn:'Where does it hurt?',see:'a plaster',tip:['Which part of the body has the plaster? Think of its French word. Every reply starts « J\'ai mal », "it hurts", so look at the body word.','Which part of the body has the plaster? Think of its French word. Every reply starts with the words for it hurts, so look at the body word.'],right:`J'ai mal ${BODYMAP[r0[0]]}.`,rightEn:`My ${part} ${pl?'hurt':'hurts'}.`,wrong:others('body',r0[0]).map(x=>`J'ai mal ${BODYMAP[x[0]]}.`),
   why:[`The plaster is on your ${part}: « ${r0[0]} ». After « J'ai mal », ${rule}.`,`The plaster is on your ${part}. ${ruleSay}`],cue:'Where is the plaster? Find the reply with that part of the body.'}}};
const asks=q=>/\?\s*$/.test(q)?'asks':'says';
const info=(t,it)=>{try{return CH[t](it)}catch(e){return null}};
const chatWalk=t=>it=>{const c=info(t,it);const cl=clueOf(it);
 if(!c)return[en('Listen to what Lapin asks, and look at the picture for a clue.'),en('Find the reply that answers his question.'),rv('Tap the reply that answers Lapin, then say it out loud.')];
 const out=[fb(c.q,bun(c.q),{text:`Lapin ${asks(c.q)}: « ${c.q} »`}),
  en(`That means: "${c.qEn}"${c.see?` The picture shows ${c.see}.`:''}`,`That means: ${c.qEn}${c.see?` The picture shows ${c.see}.`:''}`,cl?`<span style="font-size:60px">${cl}</span>`:''),
  en(c.tip[0],c.tip[1])];
 if(c.count&&c.emoji)out.push(fb(NUMW.slice(1,c.count+1).join(', '),V.emo(c.emoji,c.count,{stage:1}),{text:NUMW.slice(1,c.count+1).join(', '),reveal:true}));
 out.push(frv(c.right,`<div style="font-size:24px">"${esc(c.rightEn)}"</div>`,{text:`« ${c.right} »`}));
 out.push(rv(`« ${c.right} » means "${c.rightEn}" ${c.why[0]}`,'',{say:`That means: ${c.rightEn} ${c.why[1]}`}));return out};
/* what each chat topic teaches before the worked example: [caption, English voice, picture] */
const tbl=rows=>V.table(rows,{fs:20});
const CTEACH={
 hello:[['Here is what Lapin says to you, and what it means.','Here is what Lapin says to you, and what it means.',tbl([["« Comment tu t'appelles ? »",'What is your name?'],['« Ça va ? »','How are you?'],['« Tu veux … ? »','Would you like …?'],['« Au revoir ! »','Goodbye!']])],
  ['And here are some words for your replies.','And here are some words for your replies.',tbl([["« Je m'appelle … »",'My name is …'],['« bien »','well, fine'],['« merci »','thank you'],["« s'il te plaît »",'please'],["« J'ai … ans »",'I am … years old']])]],
 num:[['Lapin asks two kinds of number question.','Lapin asks two kinds of number question.',tbl([['« Tu as quel âge ? »','How old are you?',"« J'ai … ans. » I am … years old."],['« Combien de … ? »','How many …?','Count them, then say the number and the thing.']])],
  ['To count in French, touch each thing and say one number for each. The last number you say is how many.','To count in French, touch each thing and say one number for each. The last number you say is how many.',V.chips(NUMW.slice(1).map(esc))]],
 col:[['« De quelle couleur est … ? » means "What colour is …?". Look at the picture to see the colour.','Lapin asks what colour something is. Look at the picture to see the colour.',''],
  ['Every French word is a boy word (« le ») or a girl word (« la »). For a boy word the reply starts « Il est ». For a girl word it starts « Elle est ».','Every French word is a boy word or a girl word. For a boy word the reply starts with the word for he. For a girl word it starts with the word for she.',tbl([['« le citron »','« Il est … »'],['« la fraise »','« Elle est … »']])],
  ['With a girl word, most colours add an e. Some change a little more. A colour that already ends in e stays the same, and « orange » never changes.','With a girl word, most colours add an e. Some change a little more. A colour that already ends in e stays the same, and orange never changes.',tbl([['vert → verte','bleu → bleue','noir → noire'],['violet → violette','blanc → blanche',''],['rouge → rouge','jaune → jaune','rose → rose']])]],
 ani:[['« Qu\'est-ce que c\'est ? » means "What is it?". You answer « C\'est … », "It is …".','Lapin asks: what is it? You answer with the words for it is, then the animal.',''],
  ['To say "a", the little word changes: « le » becomes « un », and « la » becomes « une ». With « l\' » you have to remember: « l\'oiseau » is a boy word, so it is « un oiseau ».','To say "a", the little word changes. The boy word for "the" becomes the boy word for "a", and the girl word for "the" becomes the girl word for "a". Some words start with l, and then you have to remember if they are a boy or a girl word.',tbl([['le chat','→ un chat'],['la vache','→ une vache'],["l'oiseau",'→ un oiseau']])]],
 fam:[['« Qui est-ce ? » means "Who is it?". You answer « C\'est … », "It is …", then the person.','Lapin asks: who is it? You answer with the words for it is, then the person.',tbl([['« Qui est-ce ? »','Who is it?'],["« C'est … »",'It is …']])],
  ['Use the family words you learned. Keep their little words: « mon frère », « ma sœur », « le bébé ».','Use the family words you learned, and keep their little words.',grid(WD.fam)]],
 food:[['« Qu\'est-ce que tu veux ? » means "What do you want?". The polite answer is « Je voudrais …, s\'il te plaît », "I would like …, please".','Lapin asks what you want. The polite answer is: I would like, then the food, then please.',tbl([["« Qu'est-ce que tu veux ? »",'What do you want?'],['« Je voudrais … »','I would like …'],["« s'il te plaît »",'please']])],
  ['Keep the food word\'s little word: « une pomme », « un gâteau », « du pain ».','Keep the little word that goes with the food.',grid(WD.food)]],
 body:[['Lapin is a doctor today. « Où as-tu mal ? » means "Where does it hurt?". You answer « J\'ai mal … », "it hurts …", then the body part.','Lapin is a doctor today. He asks where it hurts. You answer with the words for it hurts, then the body part.',tbl([['« Où as-tu mal ? »','Where does it hurt?'],["« J'ai mal … »",'It hurts …']])],
  ['After « J\'ai mal », the little words join up: « à » + « le » makes « au », « à » + « les » makes « aux », and « à la » stays.','After the words for it hurts, the little words join up. For a boy word they make one short word. For a girl word they stay as they are. For more than one, they make a different short word.',tbl([['le nez','→ au nez'],['les yeux','→ aux yeux'],['la tête','→ à la tête']])]]};
/* a worked example drawn from the unit's own generator, never the chat she then taps */
const chatDemo=(key,t,ex)=>{const g=T.genFor(key);if(!g)return null;const sig=it=>(it&&it.speak||'')+'|'+clueOf(it);let d=null;
 for(let i=0;i<30;i++){let e;try{e=g()}catch(x){break}if(!e||e.__why)continue;if(!ex||sig(e)!==sig(ex)){if(info(t,e)){d=e;if(!(t==='num'&&ex&&/âge/.test(ex.speak)&&/âge/.test(e.speak)))break}}}return d};
const chatLesson=(t,key)=>ex=>{const out=[en('Lapin asks a question in French. First work out what he wants to know. Then look at the picture for a clue. Then pick the reply that answers him.','Lapin asks a question in French. First work out what he wants to know. Then look at the picture for a clue. Then pick the reply that answers him.','<span style="font-size:80px">🐰💬</span>')];
 (CTEACH[t]||[]).forEach(x=>out.push(en(x[0],x[1],x[2])));
 const d=chatDemo(key,t,ex);if(d){const di=info(t,d);const w=chatWalk(t)(d);w[0]=fb(di.q,bun(di.q),{text:`Watch me first. Lapin ${asks(di.q)}: « ${di.q} »`});out.push(...w.map(x=>Object.assign({},x,{reveal:false})))}
 const c=ex?info(t,ex):null;if(!c)return out;
 out.push(fb(c.q,bun(c.q,clueOf(ex)),{text:`Your turn! Lapin ${asks(c.q)}: « ${c.q} »`}));
 const o=shuf([c.right,...c.wrong.slice(0,2)]);
 out.push({text:'Which reply answers Lapin? You choose!',say:'Which reply answers Lapin? You choose!',html:bun(c.q,clueOf(ex)),tap:{opts:o.map(x=>`<span style="font-size:24px">« ${esc(x)} »</span>`),ans:o.indexOf(c.right),no:'Not that one. What does Lapin want to know?'}});return out};
const chatCue=t=>it=>{const c=it?info(t,it):null;return c?c.cue:'What does Lapin want to know? Look at the picture, then find the reply that answers him.'};

/* ================= read and write: French letter sounds ================= */
/* [pattern, read caption, read voice, write caption, write voice] */
const SOUND=[[/ch/,'"ch" says "sh".','c h says sh.','The "sh" sound is written c h.','The sh sound is written c h.'],
 [/eau/,'"eau" says "oh".','e a u says oh.','The "oh" sound here is written e a u.','The oh sound here is written e a u.'],
 [/oi/,'"oi" says "wa".','o i says wa.','The "wa" sound is written o i.','The wa sound is written o i.'],
 [/ou/,'"ou" says "oo", like in "zoo".','o u says oo, like in zoo.','The "oo" sound is written o u.','The oo sound is written o u.'],
 [/eu/,'"eu" sounds like the "er" in "her", with round lips.','e u sounds like the er in her, with round lips.','The "er" sound with round lips is written e u.','The er sound with round lips is written e u.'],
 [/au/,'"au" says "oh".','a u says oh.','The "oh" sound here is written a u.','The oh sound here is written a u.'],
 [/ui/,'"ui" says "wee".','u i says wee.','The "wee" sound is written u i.','The wee sound is written u i.'],
 [/qu/,'"qu" says "k".','q u says k.','The "k" sound at the start is written q u.','The k sound at the start is written q u.'],
 [/on(?![nmaeiouy])/,'"on" is a nose sound: you do not say the n.','o n is a nose sound. You do not say the n.','The nose sound "on" is written o n.','The nose sound on is written o n.'],
 [/(an|en)(?![nmaeiouy])/,'"an" and "en" are nose sounds: you do not say the n.','a n and e n are nose sounds. You do not say the n.','That nose sound is written with an n you do not say.','That nose sound is written with an n you do not say.'],
 [/in(?![nmaeiouy])/,'"in" is a nose sound: you do not say the n.','i n is a nose sound. You do not say the n.','The nose sound "in" is written i n.','The nose sound in is written i n.']];
const SILENT={deux:'The x at the end is silent.',trois:'The s at the end is silent.',vert:'The t at the end is silent.',chat:'The t at the end is silent.',souris:'The s at the end is silent.',blanc:'The c at the end is silent.',sept:'The p is silent: say "set".',huit:'The h is silent.',six:'The x says "s" here.',dix:'The x says "s" here.',jaune:'The e at the end is silent.',rouge:'The e at the end is silent.',rose:'The e at the end is silent, and the s says "z".',orange:'The e at the end is silent.',vache:'The e at the end is silent.',cinq:'The q at the end is said, like a k.',oui:'Say it all in one go: "wee".',violet:'The t at the end is silent.',noir:'The r at the end is said.',licorne:'The e at the end is silent.',merci:'The c before i says "s".',quatre:'The e at the end is silent.',bonjour:'The j says "zh", like the s in "treasure".','bonne nuit':'The e at the end of bonne is silent.',neuf:'The f at the end is said.',cheval:'The l at the end is said.',poisson:'The double s says "s".','au revoir':'The r at the end is said.'};
const WSILENT={deux:'There is a silent x at the end.',trois:'There is a silent s at the end.',vert:'There is a silent t at the end.',chat:'There is a silent t at the end.',souris:'There is a silent s at the end.',sept:'There is a silent p in the middle.',huit:'There is a silent h at the start.',six:'The "s" sound at the end is written x.',dix:'The "s" sound at the end is written x.',jaune:'There is a silent e at the end.',rouge:'There is a silent e at the end.',vache:'There is a silent e at the end.',quatre:'There is a silent e at the end.',cinq:'The "k" sound at the end is written q.',merci:'The "s" sound is written c.',poisson:'The "s" sound is written with two s letters.',oui:'It is only three letters.'};
const core=w=>w.replace(/^(le |la |l')/,'');
const tipsFor=(w,mode)=>{const cw=core(w);const k=mode==='w'?WSILENT[cw]:(SILENT[w]||SILENT[cw]);const t=[],sy=[];if(k){t.push(k);sy.push(quiet(k))}
 for(const s of SOUND){if(t.length>=3)break;const r=s[0];if(!r.test(cw))continue;if(r.source==='ou'&&/oui/.test(cw))continue;if(r.source==='ui'&&/oui/.test(cw))continue;if(r.source==='au'&&/eau/.test(cw))continue;if(r.source==='qu'&&!/^qu/.test(cw))continue;
  t.push(mode==='w'?s[3]:s[1]);sy.push(mode==='w'?s[4]:s[2])}
 t.say=sy.join(' ');return t};
const TOPN={hello:'hello and goodbye words',num:'number words',col:'colour words',ani:'animal words'};
const readOf=it=>String((it&&it.key)||'').replace(/^r/,'');
const readWalk=it=>{const w=readOf(it);const d=ROW[w];
 if(!d)return[en('Read the word slowly, sound by sound, then blend the sounds.'),rv(`It is this picture: ${A(it)}`,pickPic(it),{say:'It is this picture.'})];
 const tp=tipsFor(w,'r');
 return[en('Read it slowly, one sound at a time. French letters can make different sounds from English ones.','Read it slowly, one sound at a time. French letters can make different sounds from English ones.',big(esc(w))),
  en(tp.length?'Watch out! '+tp.join(' '):'Say each sound, then blend them together.',tp.length?'Watch out! '+tp.say:'Say each sound, then blend them together.',big(esc(w))),
  en(`Blend the sounds and say the word. It is one of Lapin's ${TOPN[d.t]}. What does it mean?`,`Blend the sounds and say the word. It is one of Lapin's ${TOPN[d.t]}. What does it mean?`,big(esc(w))),
  fb(w,big(esc(w)),{text:`Blended, it says « ${w} ».`,reveal:true}),
  rv(`« ${w} » means ${d.en}. It is this picture: ${A(it)}`,pickPic(it),{say:`${mean(w)} ${d.en}. It is this picture.`})]};
const RSOUNDS=V.table([['ch','sh'],['ou','oo'],['oi','wa'],['au, eau','oh'],['qu','k'],['ui','wee'],['eu','er (round lips)'],['on, an, en, in','nose sounds: no n']],{fs:20});
const RDEMO=['le chat','noir','le poisson','trois','bonjour','la vache','rouge'];
const readLesson=ex=>{const w0=readOf(ex);
 const out=[en('No sound this time: you read the French word yourself. Say each sound, blend them, then think what it means.','No sound this time. You read the French word yourself. Say each sound, blend them, then think what it means.',''),
  en('Some French letters make different sounds from English ones. Learn these letter teams.','Some French letters make different sounds from English ones. Learn these letter teams. c h says sh. o u says oo. o i says wa. a u says oh. q u says k. u i says wee. Some are nose sounds, where you do not say the n.',RSOUNDS),
  en('Lots of letters at the very end of a French word are silent, like the t at the end of « chat ».','Lots of letters at the very end of a French word are silent, like the t at the end of the word for cat.',big('cha<span style="opacity:.35">t</span>'))];
 const dw=pk(RDEMO.filter(x=>x!==w0)),dd=ROW[dw],tp=tipsFor(dw,'r');
 out.push(en(`Watch me first: « ${dw} ». ${tp.join(' ')}`,`Watch me first. ${tp.say}`,big(esc(dw))),
  fb(dw,big(esc(dw)),{text:`Blend it: « ${dw} »`}),
  en(`It is one of Lapin's ${TOPN[dd.t]}: « ${dw} » means ${dd.en}.`,`It is one of Lapin's ${TOPN[dd.t]}. ${mean(dw)} ${dd.en}.`,`<span style="font-size:70px">${dd.pic}</span>`));
 if(!ex||!ex.opts)return out;
 out.push({text:'Your turn! Read it, blend it, and think what it means. Which one is it? You choose!',say:'Your turn! Read it, blend it, and think what it means. Which one is it? You choose!',html:big(esc(w0)),tap:{opts:ex.opts.map(o=>`<span style="display:inline-flex;align-items:center;justify-content:center;font-size:44px">${o}</span>`),ans:ex.ans,no:'Not that one. Sound it out again.'}});return out};

const CHUNK={bonjour:'b|on|j|ou|r',merci:'m|e|r|c|i',oui:'ou|i',non:'n|on',deux:'d|eu|x',trois:'t|r|oi|s',quatre:'qu|a|t|r|e',cinq:'c|in|q',six:'s|i|x',sept:'s|e|p|t',huit:'h|ui|t',dix:'d|i|x',rouge:'r|ou|g|e',bleu:'b|l|eu',jaune:'j|au|n|e',vert:'v|e|r|t',noir:'n|oi|r',chat:'ch|a|t',chien:'ch|i|en',lapin:'l|a|p|in',cheval:'ch|e|v|a|l',poisson:'p|oi|ss|on',vache:'v|a|ch|e',cochon:'c|o|ch|on',souris:'s|ou|r|i|s'};
const writeOf=it=>{const w=String((it&&it.key)||'').replace(/^e/,'');const sp=String((it&&it.speak)||w);const art=sp.length>w.length?sp.slice(0,sp.length-w.length).trim():'';return{w,art,sp}};
const boxes=n=>V.chips(Array.from({length:n},()=>'&nbsp;&nbsp;'));
const writeWalk=it=>{const{w,art,sp}=writeOf(it);const ch=(CHUNK[w]||[...w].join('|')).split('|');const tp=tipsFor(w,'w');
 return[fb(sp,big(art?esc(art)+' …':'…'),{text:'Listen: « '+sp+' »'}),
  en(`Say it slowly and catch each sound. It has ${ch.length} parts: a sound, or a silent letter. One box for each.`,`Say it slowly and catch each sound. It has ${ch.length} parts. One box for each.`,boxes(ch.length)),
  en(tp.length?'Watch out! '+tp.join(' '):'Now write the letters for each sound, in order, from the first sound to the last.',tp.length?'Watch out! '+tp.say:'Now write the letters for each sound, in order, from the first sound to the last.',boxes(ch.length)),
  rv(`Sound by sound: ${ch.join(' | ')}. It is spelled ${[...w].join(' ')}: ${w}.`,V.chips(ch.map(esc)),{say:`It is spelled ${[...w].join(', ')}.`})]};
const misspell=w=>{const s=new Set();if(w.length>3)s.add(w.slice(0,-1));if(w.length>3){const a=[...w];[a[1],a[2]]=[a[2],a[1]];s.add(a.join(''))}s.add(w+'e');s.delete(w);return[...s].slice(0,2)};
const WDEMO=[['chat','le','🐱'],['noir','','<i class="lp-sw" style="background:#222"></i>'],['trois','','<b class="lp-n">3</b>'],['vache','la','🐮'],['rouge','','<i class="lp-sw" style="background:#ff4d5e"></i>']];
const writeLesson=ex=>{const{w}=writeOf(ex||{});
 const out=[en('To write a French word: say it slowly, catch each sound, and write the letters for that sound. Then remember any silent letters.','To write a French word, say it slowly, catch each sound, and write the letters for that sound. Then remember any silent letters.',''),
  en('Some sounds are written with two or three letters in French.','Some sounds are written with two or three letters in French. The sh sound is c h. The oo sound is o u. The wa sound is o i. The oh sound is a u, or e a u. Nose sounds have an n you do not say.',V.table([['sh','ch'],['oo','ou'],['wa','oi'],['oh','au, eau'],['nose sounds','on, an, en, in']],{fs:20})),
  en('Some French letters are silent: you write them, but you do not say them. Like the t at the end of « chat ».','Some French letters are silent. You write them, but you do not say them. Like the t at the end of the word for cat.',big('cha<span style="opacity:.35">t</span>'))];
 const dm=pk(WDEMO.filter(x=>x[0]!==w)),dch=CHUNK[dm[0]].split('|'),dtp=tipsFor(dm[0],'w');
 out.push(fb((dm[1]?dm[1]+' ':'')+dm[0],`<span style="font-size:70px">${dm[2]}</span>`,{text:`Watch me first: « ${(dm[1]?dm[1]+' ':'')+dm[0]} »`}),
  en(`I catch each part: ${dch.join(' | ')}. ${dtp.join(' ')}`,`I catch each part, one at a time. ${dtp.say}`,V.chips(dch.map(esc))),
  en(`So it is spelled ${[...dm[0]].join(' ')}: ${dm[0]}.`,`So it is spelled ${[...dm[0]].join(', ')}.`,big(esc(dm[0]))));
 if(!ex)return out;const{art,sp}=writeOf(ex);const ch=(CHUNK[w]||[...w].join('|')).split('|');
 const pic=(/font-size:90px;line-height:1">([\s\S]*?)<\/span>/.exec(ex.html||'')||[])[1]||'';
 out.push(fb(sp,`<span style="font-size:70px">${pic}</span>`+boxes(ch.length),{text:`Your turn! Listen: « ${sp} ». Catch each sound.`}));
 const o=shuf([w,...misspell(w)]);
 out.push({text:'Which spelling is right? You choose!',say:'Which spelling is right? You choose!',html:`<span style="font-size:70px">${pic}</span>`+(art?big(esc(art)+' …'):''),tap:{opts:o.map(esc),ans:o.indexOf(w),no:'Not that one. Check every sound, and the silent letters.'}});return out};

/* ================= understanding questions (French only in the picture) ================= */
const fq=(say,frHtml,right,wrong,why)=>()=>{const o=shuf([right,...wrong]);return{say,html:big(frHtml),opts:o,ans:o.indexOf(right),why}};
const meanQ=t=>()=>{const r=pk(WD[t]);const ow=shuf(WD[t].filter(x=>x[1]!==r[1])).slice(0,2).map(x=>x[1]);const o=shuf([r[1],...ow]);const d=ROW[r[0]];
 return{say:'Read the French. What does it mean?',html:big('« '+esc(r[0])+' »'),opts:o,ans:o.indexOf(r[1]),why:t==='num'?`Count up in French: it is word number ${r[1]}, so it means ${r[1]}.`:`It means ${r[1]}. ${d&&d.hookSay?d.hookSay:''}`.trim()}};
const WHY={
 'w-hello':[fq('When do you say these French words?','« bonne nuit »','at bedtime',['in the morning','when someone gives you a present'],'They mean good night, so you say them at bedtime.'),
  fq('Why does this word mean hello?','« bon + jour »','The two parts mean good and day: good day',['It is the French word for a wave','It means goodbye'],'The first part means good, the second means day: good day, hello!'),
  fq('The last part of these words means see again. What do they mean?','« au revoir »','goodbye',['hello','thank you'],'You say see you again when you leave, so these words mean goodbye.'),meanQ('hello')],
 'w-num':[T.mc('How can you work out what a French number word means?','Count up in French on your fingers until you reach it',['Guess from how long the word is','Pick the English number it sounds most like'],'Counting in order from one, one finger for each word, finds any number up to ten.'),
  ()=>{const n=3+Math.floor(Math.random()*6);const o=shuf([String(n),String(n-1),String(n+1)]);return{say:'You count up to this word in French, one finger for each word. How many fingers are up?',html:big('« '+NUMW.slice(1,n+1).join(', ')+' »'),opts:o,ans:o.indexOf(String(n)),why:`There are ${n} words in the count, one finger for each, so the last word means ${n}.`}},meanQ('num')],
 'w-col':[fq('There is a small flower with this name. What colour is it?','« violet »','purple',['blue','yellow'],'A violet is a small purple flower, so this word means purple.'),
  fq('Which clue helps you remember this colour?','« blanc »','It sounds like blank, and a blank page is white',['It sounds like black','It looks like the word blue'],'It sounds like blank, and a blank page is white. It does not mean black: black is a different word.'),meanQ('col')],
 'w-ani':[fq('The little words in front of these animals both mean the same English word. Which one?','« le chat · la vache »','the',['a','and'],'Both mean the. One goes with boy words, the other with girl words.'),
  fq('The end of this word means horn. Which animal is it?','« la licorne »','the unicorn',['the horse','the pig'],'A unicorn is the animal with one horn, so this word means the unicorn.'),meanQ('ani')],
 'w-fam':[fq('The little words in front of these family words both mean the same English word. Which one?','« mon frère · ma sœur »','my',['the','and'],'Both mean my. One goes with boy words, the other with girl words.'),
  fq('These start like the words for mum and dad, but end in an ee sound. Who are they?','« mamie · papi »','granny and grandad',['mum and dad','brother and sister'],'The ee sound at the end makes the words for mum and dad into granny and grandad.'),meanQ('fam')],
 'w-food':[fq('What does this mean?','« du pain »','some bread',['no bread','a bread knife'],'The little word in front means some, and the next word means bread.'),
  fq('This word also means ice. Which food is it?','« une glace »','an ice cream',['a cake','some milk'],'The same word means ice, and an ice cream is a cold, icy treat.'),meanQ('food')],
 'w-body':[fq('Why do these two start with les, not le or la?','« les yeux · les oreilles »','You have two of them, and les is for more than one',['They are girl words','They are on your head'],'le and la are for one thing. les is for more than one: two eyes, two ears.'),meanQ('body')],
 'c-hello':[fq('Lapin asks this. What does he want to know?','« Ça va ? »','How you are',['Your name','How old you are'],'It means: how are you? So he wants to know how you are.'),
  fq('Lapin asks this. Which reply answers him?','« Comment tu t\'appelles ? »','One that tells him your name',['One that says goodbye','One that tells him your age'],'It means: what is your name? So the reply must tell him your name.'),
  fq('Lapin offers you a carrot. Why is this a good reply?','« Oui, s\'il te plaît ! »','It says yes, please',['It says no, thank you','It says good night'],'The first word means yes and the rest means please, so it accepts the carrot politely.')],
 'c-num':[fq('Lapin asks this. What does he want to know?','« Tu as quel âge ? »','How old you are',['How many apples there are','What your name is'],'It means: how old are you? So you answer with your age.'),
  T.mc('You count the stars in French, touching each one. Why is the last number you say the answer?','It tells you how many you counted altogether',['It is the biggest number in French','It is the number Lapin likes best'],'Each star gets one number, so the last number you say is how many stars there are altogether.'),
  fq('What does this reply mean?','« J\'ai cinq ans. »','I am 5 years old.',['I have 5 apples.','It is 5 o\'clock.'],'Word for word it says I have five years: that is how French says your age.')],
 'c-col':[fq('The frog is a girl word in French. Why does the colour end in e here?','« La grenouille ? Elle est verte. »','With a girl word, this colour adds an e',['Frogs are always green','It is a spelling mistake'],'Colour words agree with the word they describe. With a girl word most colours add an e, like green here. A few change more, like white, and colours already ending in e stay the same.'),
  fq('The strawberry is a girl word too. Why does this colour not change?','« La fraise ? Elle est rouge. »','It already ends in e',['Red never changes in any language','Red is only for boy words'],'A colour that already ends in e stays the same for girl words.'),
  fq('Why does this reply start with the word for he, not she?','« Le citron ? Il est jaune. »','The lemon is a boy word',['Lemons are yellow','That word means yellow'],'The lemon has le in front, so it is a boy word, and boy words take the word for he.')],
 'c-ani':[fq('What does this mean?','« C\'est une vache. »','It is a cow.',['I like cows.','The cow is big.'],'The first part means it is, and the next part means a cow.'),
  fq('The pig is a boy word. Which little word means "a" in front of it?','« le cochon → ? cochon »','un',['une','la'],'For "a", boy words take un and girl words take une.'),
  fq('This word starts with l, so you cannot hear if it is a boy or girl word. How do you choose the word for "a"?','« l\'oiseau »','Remember if it is a boy or girl word',['Always use the girl word','Leave out the word for "a"'],'With an l word you have to remember. Bird is a boy word, so it takes the boy word for "a".')],
 'c-fam':[fq('Lapin asks this. What does he want to know?','« Qui est-ce ? »','Who it is',['Where it is','What colour it is'],'It means: who is it? So you answer with a person.'),
  fq('What does this reply mean?','« C\'est ma sœur. »','It is my sister.',['I have a sister.','My sister is tall.'],'The first part means it is, and the rest means my sister.')],
 'c-food':[fq('Why say these words when you ask for food?','« s\'il te plaît »','They mean please, so it is polite',['They mean no thank you','They mean I am hungry'],'They mean please. Asking politely matters in every language.'),
  fq('What does this mean?','« Je voudrais du lait, s\'il te plaît. »','I would like some milk, please.',['I do not like milk.','The milk is cold.'],'The first part means I would like, then some milk, then please.'),
  fq('Lapin asks this. What does he want to know?','« Qu\'est-ce que tu veux ? »','What you want',['Who you are','Where it hurts'],'It means: what do you want? So you say what you would like.')],
 'c-body':[fq('What does this mean?','« J\'ai mal à la tête. »','My head hurts.',['I have a big head.','Touch your head.'],'The first part means it hurts, and the last part means the head: my head hurts.'),
  fq('Look at the little words. Why is it au here?','« le nez → J\'ai mal au nez. »','Two little words join together before a boy word',['Nose is a girl word','It means nose'],'Before a boy word the two little words always join into one short word. Girl words keep them apart.'),
  fq('Lapin asks this. What does he want to know?','« Où as-tu mal ? »','Where it hurts',['How old you are','What you want'],'It means: where does it hurt? So you answer with the part of your body that hurts.')],
 'r-words':[T.mc('Lots of French words end in a letter you do not say. Which letters are often silent?','Letters at the very end of a word',['The first letter of a word','Every letter in the middle'],'Many last letters are silent, like the t at the end of the word for cat.'),
  fq('In French, what sound do these two letters make?','<b>ch</b>at · <b>ch</b>ien','sh',['k','ch, like in chips'],'In French those two letters say sh.'),
  T.mc('You read a French word you do not know. What is the best thing to do?','Say each sound, blend them, then think which word it is',['Read it like an English word','Skip it and guess the picture'],'French letters make French sounds, so you say each sound, blend them, and then you can hear which word it is.')],
 'e-words':[T.mc('Why do you still write a silent letter?','It is part of the spelling, even if you cannot hear it',['It makes the word longer','You do not need to write it'],'Silent letters belong to the word. Readers need them to know which word it is.'),
  T.mc('What is the best way to spell a French word?','Say it slowly, write each sound\'s letters, then add any silent letters',['Write the letters in any order','Copy an English word'],'Sound by sound, in order, gives you the letters you can hear. Then you add the silent letters you have learned, like the t at the end of the word for cat.'),
  fq('In French, how do you write the sh sound?','« chat · chien »','c h',['s h','s'],'In French the sh sound is written c h.')]};

const step=id=>id.slice(2);
['w-hello','w-num','w-col','w-ani','w-fam','w-food','w-body'].forEach(id=>{const t=step(id);T.fix(`K:lapin:${id}`,{lesson:wordLesson(t),walk:wordWalk,cue:wordCue(t),why:WHY[id]})});
['c-hello','c-num','c-col','c-ani','c-fam','c-food','c-body'].forEach(id=>{const t=step(id),key=`K:lapin:${id}`;T.fix(key,{lesson:chatLesson(t,key),walk:chatWalk(t),cue:chatCue(t),why:WHY[id]})});
T.fix('K:lapin:r-words',{lesson:readLesson,walk:readWalk,cue:it=>{const w=readOf(it);return w?'Say each sound in « '+w+' », then blend them. Which word is it? What does it mean?':'Say each sound, blend them, then think what the word means.'},why:WHY['r-words']});
T.fix('K:lapin:e-words',{lesson:writeLesson,walk:writeWalk,cue:'Say it slowly and catch each sound. Then remember the silent letters.',why:WHY['e-words']});
})();
