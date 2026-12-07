/* audit 7 Dec 2026: fixes for the units in packet french-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:lapin2:g-fut, K:lapin2:g-poss, K:lapin2:g-opin, K:lapin2:g-build (Lapin's Grammar Café, Year 6).
   Every lesson: the method, a worked example that is NOT in the bank, then a TAP on a fresh question.
   Every walk: 1st-miss beats stop one step short; the reveal beat gives the answer and the reason.
   Voice rule (teach-lapin.js): English beats never put French in `say`; French beats are lang:'fr'. */
(function(){const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,esc=T.esc;
const fb=(fr,html,o={})=>b(o.text||`« ${fr} »`,html,Object.assign({say:fr,lang:'fr'},o));
const frv=(fr,html,o={})=>fb(fr,html,Object.assign({reveal:true},o));
const en=(text,say,html)=>b(text,html,{say:say||text});
const big=s=>`<div class="tv-big" style="color:#ffd0e4">${s}</div>`;
const gloss=rows=>V.table(rows.map(r=>[r[0],r[1]]),{fs:24});
const hiTable=(rows,hi)=>`<table style="border-collapse:collapse;font-size:24px;margin:auto">${rows.map((r,i)=>`<tr style="${i===hi?'background:rgba(255,228,138,.3);font-weight:700':''}">${r.map(c=>`<td style="border:2px solid #7cd6ff;padding:5px 12px">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nh=g=>()=>Object.assign(g(),{hear:null});
/* the lesson's last beat: she taps the answer to a fresh question (not the worked example) */
const tapOn=(ex,ask,html)=>{if(!ex)return[];const ch=T.choices(ex),a=A(ex);if(ch.length<2||!ch.includes(a))return[];const o=ch.slice(0,4);
 return[{text:ask,say:ask,html,tap:{opts:o.map(x=>esc(x)),ans:o.indexOf(a),no:'Not that one. Look at the steps again.'}}]};

/* =================== the near future (g-fut) =================== */
const AL=[['je','vais'],['tu','vas'],['il / elle','va'],['nous','allons'],['vous','allez'],['ils / elles','vont']];
const alRow={je:0,tu:1,il:2,elle:2,nous:3,vous:4,ils:5,elles:5};
const alT=hi=>hiTable(AL,hi);
const VB={jouer:'to play',manger:'to eat',nager:'to swim',danser:'to dance',chanter:'to sing',regarder:'to watch',parler:'to speak',lire:'to read',dormir:'to sleep',partir:'to leave',écrire:'to write',voyager:'to travel'};
const WHO={je:'I',tu:'You (one friend)',il:'He',elle:'She',nous:'We',vous:'You (a group)',ils:'They (boys)',elles:'They (girls)'};
const GO={je:'am going',tu:'are going',il:'is going',elle:'is going',nous:'are going',vous:'are going',ils:'are going',elles:'are going'};
const futParts=it=>{const toEn=it.say==='What does this mean?';const f=String(toEn?it.speak:A(it)).trim();const ps=f.replace('.','').split(' ');
 const e=toEn?A(it):String(it.say||'').replace(/^How do you say[^:]*: /,'');return{toEn,f,e,P:ps[0],p:ps[0].toLowerCase(),al:ps[1],v:ps[2]}};
const futWalk=it=>{const x=futParts(it);if(!x.v)return[en('Three parts: who, then a form of aller (to go), then the whole verb.','Three parts: who, then a part of the verb to go, then the whole verb.'),rv(`So it is: ${A(it)}`)];
 const {f,e,P,p,al,v}=x;const ven=VB[v]||'';const full=gloss([[`« ${esc(P)} »`,WHO[p]||P],[`« ${esc(al)} »`,GO[p]||''],[`« ${esc(v)} »`,ven]]);
 if(x.toEn)return[fb(f,big(`« ${esc(f)} »`)),
  en(`Who? « ${P} » = ${(WHO[p]||'').replace(/ \(.*\)$/,'')}. Then « ${al} » is a form of aller: ${GO[p]}.`,`The first word tells you who. The second word is a part of the verb to go, so it means ${GO[p]}.`,gloss([[`« ${esc(P)} »`,WHO[p]||P],[`« ${esc(al)} »`,GO[p]||''],[`« ${esc(v)} »`,'?']])),
  en(`The last word, « ${v} », is the whole verb: it says WHAT is going to happen. What does it mean? Careful: pick the answer with the right person AND the right verb.`,'The last word is the whole verb. It says what is going to happen. What does it mean? Careful: pick the answer with the right person and the right verb.'),
  rv(`« ${f} » means: ${e} « ${v} » = ${ven}.`,full,{say:`It means: ${e}`})];
 return[en(`Three parts: who, then a form of aller (to go), then the whole verb. Split the English: ${e.replace('.','').replace(/ (am|is|are) going /,' | $1 going | ')}.`,'Three parts: who, then a part of the verb to go, then the whole verb. First split the English into those three parts.',V.chips(['who','aller','whole verb'])),
  en(`Who? It is « ${P} ». Now find the form of aller that goes with « ${p} » in the table.`,'Now find who it is, and the part of the verb to go that goes with that person in the table.',alT(-1)),
  en(`Last comes the whole verb (it ends in -er, -ir or -re). Watch out for the wrong form of aller, a form of être (to be), or the whole verb in the wrong place.`,'Last comes the whole verb, which ends in e r, i r or r e. Watch out for the wrong part of the verb to go, a part of the verb to be, or the whole verb in the wrong place.'),
  frv(f,alT(alRow[p]),{text:`« ${f} »: with ${p}, aller is « ${al} », then the whole verb « ${v} » (${ven}).`})]};
const futLesson=ex=>[
 en('To say what is GOING to happen, French uses three parts: who, then a form of aller (to go), then the whole verb (the "to …" form, like jouer = to play). A whole verb ends in -er, -ir or -re.','To say what is going to happen, French uses three parts: who, then a part of the verb to go, then the whole verb, the to form of the verb. A whole verb ends in e r, i r or r e.',V.chips(['who','aller','whole verb'])),
 en('Pick the form of aller that matches who. Tu is "you" for one friend; vous is "you" for a group, or someone you are polite to.','Pick the part of the verb to go that matches who. French has two words for you: one for a single friend, and one for a group or someone you are polite to.',alT(-1)),
 en('Worked example: "They (the boys) are going to dance." Who? They = « ils ». Aller with ils is « vont ». The whole verb: to dance = « danser ».','Let\'s build: they are going to dance. Who is it? Then the part of to go that goes with they, then the whole verb for dance.',gloss([['« ils »','They'],['« vont »','are going'],['« danser »','to dance']])),
 fb('Ils vont danser.',big('« Ils vont danser. »')),
 ...tapOn(ex,ex&&ex.say==='What does this mean?'?'Your turn! What does this mean?':'Your turn! Which is right?',ex&&ex.say==='What does this mean?'?big(`« ${esc(ex.speak||'')} »`):`<div class="tv-big">${esc(ex?ex.say:'')}</div>`)];
const futCue=it=>it&&it.say==='What does this mean?'?'Who is it? The form of aller means "going". Then work out what the whole verb at the end means.':'Who is it? Pick the form of aller that goes with that person, then put the whole verb last.';
T.fix('K:lapin2:g-fut',{lesson:futLesson,walk:futWalk,cue:futCue,
 why:[T.mc('How do you make the near future?','A form of aller, then a whole verb',['A form of être, then a noun','Just add -ons'],'Je vais jouer: a form of aller (vais) plus the whole verb (jouer) means I am going to play.'),
  nh(T.mc('In "Nous allons chanter", which word tells you WHO?','Nous',['allons','chanter'],'Nous means we. Allons is the aller part, and chanter is the whole verb.')),
  T.mc('Why is it « ils vont parler » and not « ils va parler »?','Each person has its own form of aller: ils goes with vont',['Va is only used in questions','Vont means to speak'],'Aller changes with who: il va, but ils vont. So « ils vont parler » means they are going to speak.')]});

/* =================== mon, ma, mes (g-poss) =================== */
const POS={chat:['m','le'],maison:['f','la'],livres:['p','les'],chien:['m','le'],robe:['f','la'],chaussures:['p','les'],'frère':['m','le'],'sœur':['f','la'],parents:['p','les'],'vélo':['m','le'],'école':['f*',"l'"],amis:['p','les'],
 ami:['m*',"l'"],oncle:['m*',"l'"],histoire:['f*',"l'"],'sœurs':['p','les'],'mère':['f','la'],'père':['m','le'],tante:['f','la']};
const POST=hi=>hiTable([['masculine (le)','mon'],['feminine (la)','ma'],['more than one (les)','mes']],hi);
const withArt=(ar,n)=>ar.endsWith("'")?ar+n:ar+' '+n;
const possWalk=it=>{const m=/before (.*)\?$/.exec(it.say||'');const n=m?m[1]:'';const [g,ar]=POS[n]||['m','le'];const a=g==='p'?'mes':g==='f'?'ma':'mon';const row=g==='p'?2:g==='f'?1:0;
 const out=[en(`Look at the little word in front: « ${withArt(ar,n)} ». Check in order: is it more than one? Does it start with a vowel sound? If not, is it masculine (le) or feminine (la)?`,'Look at the little word in front of it. Check in order: is it more than one? Does it start with a vowel sound? If not, is it masculine or feminine?',POST(-1))];
 if(g==='f*')out.push(en(`Careful: « ${n} » is feminine, so you might pick ma. But check its first sound before you choose.`,'Careful: this word is feminine, so you might pick the feminine word. But check its first sound before you choose.'));
 else if(g==='m*')out.push(en(`Careful: « l' » does not tell you masculine or feminine. Check the first sound of « ${n} ».`,'Careful: the little word with an apostrophe does not tell you masculine or feminine. Check the first sound of the word.'));
 else if(g==='p')out.push(en('Careful: with more than one, masculine or feminine does not matter. Find the right row.','Careful: with more than one, masculine or feminine does not matter. Find the right row in the table.'));
 else out.push(en(`Now find the row for « ${ar} » in the table.`,'Now find the row for that little word in the table.'));
 const why=g==='f*'?`« ${n} » starts with a vowel${/^h/.test(n)?' sound (the h is silent)':''}, so it takes mon, even though it is feminine.`:g==='m*'?`« ${n} » is masculine (and starts with a vowel), so it takes mon.`:g==='p'?`« les ${n} » is more than one, so it takes mes.`:`« ${ar} ${n} » is ${g==='m'?'masculine':'feminine'}, so it takes ${a}.`;
 out.push(frv(`${a} ${n}`,POST(row),{text:`« ${a} ${n} »: ${why}`}));return out};
const possLesson=ex=>[
 en('"My" has three forms: mon (masculine), ma (feminine), mes (more than one). The little word in front of the noun (le, la, les or l\') tells you which.','The word for my has three forms: one for masculine words, one for feminine words, and one for more than one. The little word in front of the noun tells you which.',POST(-1)),
 en('Check in this order. 1. More than one (les)? Use mes. 2. One thing that starts with a vowel sound (l\')? Use mon, even if it is feminine, so it is easy to say. 3. Otherwise: le → mon, la → ma.','Check in this order. First: is there more than one? Use the plural word. Second: does one thing start with a vowel sound? Use the masculine word, even if it is feminine, so it is easy to say. Otherwise, follow the little word in front.'),
 en('Worked examples: le jardin → mon jardin; la fleur → ma fleur; les crayons → mes crayons; l\'amie (feminine, but it starts with a vowel) → mon amie.','Here are some worked examples: a garden, a flower, some pencils, and a friend who is a girl. Listen to each one in French.',gloss([['le jardin','mon jardin'],['la fleur','ma fleur'],['les crayons','mes crayons'],["l'amie",'mon amie']])),
 fb('mon jardin, ma fleur, mes crayons, mon amie',V.chips(['mon jardin','ma fleur','mes crayons','mon amie'])),
 ...tapOn(ex,'Your turn! Which word means "my" here?',ex&&ex.html?ex.html:'')];
T.fix('K:lapin2:g-poss',{lesson:possLesson,walk:possWalk,cue:'Check in order: more than one? Starts with a vowel sound? Then is it le (masculine) or la (feminine)?',
 why:[nh(T.mc('Which word for "my" goes with a plural noun?','mes',['mon','ma'],'Mes goes with every plural, masculine or feminine: mes livres, mes sœurs.')),
  T.mc('École is feminine. Why is it mon école?','It starts with a vowel, so mon is easier to say',['École is really masculine','Ma is never used'],'« Ma école » would run two vowel sounds together. So a feminine word for ONE thing that starts with a vowel sound takes mon: mon école, mon histoire. More than one still takes mes: mes écoles.'),
  nh(T.mc('Which is right for « la fleur » (the flower)?','ma fleur',['mon fleur','mes fleur'],'La shows fleur is feminine, and it starts with f, not a vowel, so it is ma fleur.'))]});

/* =================== opinions (g-opin) =================== */
const OPG={"J'adore le chocolat.":[["J'adore",'I love'],['le chocolat','chocolate']],"Je n'aime pas les araignées.":[["Je n'aime pas","I don't like"],['les araignées','spiders']],"J'aime le football parce que c'est amusant.":[["J'aime",'I like'],['le football','football'],['parce que','because'],["c'est amusant","it's fun"]],"Je déteste la pluie.":[['Je déteste','I hate'],['la pluie','the rain']],'Je préfère les chats.':[['Je préfère','I prefer'],['les chats','cats']],"C'est génial !":[["C'est","It's"],['génial','great']],"C'est ennuyeux.":[["C'est","It's"],['ennuyeux','boring']],"J'aime lire parce que c'est intéressant.":[["J'aime",'I like'],['lire','reading'],['parce que','because'],["c'est intéressant","it's interesting"]],"Je n'aime pas le brocoli parce que c'est dégoûtant.":[["Je n'aime pas","I don't like"],['le brocoli','broccoli'],['parce que','because'],["c'est dégoûtant","it's disgusting"]],"J'aime bien la musique.":[["J'aime bien",'I quite like'],['la musique','music']],"C'est difficile.":[["C'est","It's"],['difficile','difficult']],"J'adore les chevaux !":[["J'adore",'I love'],['les chevaux','horses']],
 'Je déteste le brocoli.':[['Je déteste','I hate'],['le brocoli','broccoli']],'Je préfère le chocolat.':[['Je préfère','I prefer'],['le chocolat','chocolate']],"J'aime bien les chiens.":[["J'aime bien",'I quite like'],['les chiens','dogs']],"C'est amusant !":[["C'est","It's"],['amusant','fun']],"J'adore la musique parce que c'est amusant.":[["J'adore",'I love'],['la musique','music'],['parce que','because'],["c'est amusant","it's fun"]]};
const FEEL=[["« J'adore »",'I love'],["« J'aime »",'I like'],["« J'aime bien »",'I quite like'],['« Je préfère »','I prefer'],["« Je n'aime pas »","I don't like"],['« Je déteste »','I hate']];
const DESC=[["« C'est »","It's"],['« génial »','great'],['« amusant »','fun'],['« intéressant »','interesting'],['« ennuyeux »','boring'],['« difficile »','difficult'],['« dégoûtant »','disgusting'],['« parce que »','because']];
const opinWalk=it=>{const f=String(it.speak||'');const g=OPG[f]||[];const e=A(it);const tbl=gloss(g.map(c=>[`« ${esc(c[0])} »`,esc(c[1])]));const q1=gloss(g.map((c,i)=>[`« ${esc(c[0])} »`,i?'?':esc(c[1])]));
 if(!g.length)return[fb(f,big(`« ${esc(f)} »`)),en('Find the feeling words (or C\'est) first, then the rest, chunk by chunk.','Find the feeling words first, then the rest, chunk by chunk.'),rv(`So it means: ${e}`)];
 const rest=g.slice(1).map(c=>`« ${c[0]} »`).join(', ');
 return[fb(f,big(`« ${esc(f)} »`)),
  g[0][0]==="C'est"?en(`Start at the beginning: « C'est » = It's. Careful: more than one answer may start with "It's", so keep going.`,'Start at the beginning. The first chunk means: it is. Careful: more than one answer may start that way, so keep going.',q1)
   :en(`Find the feeling words first: « ${g[0][0]} » = ${g[0][1]}. Careful: more than one answer may start with "${g[0][1]}", so keep going.`,`Find the feeling words first. They mean: ${g[0][1]}. Careful: more than one answer may start that way, so keep going.`,q1),
  en(`Now the rest, chunk by chunk: what ${g.length>2?'do':'does'} ${rest} mean? Pick the answer where every chunk matches.`,'Now the rest, chunk by chunk. What does each chunk mean? Pick the answer where every chunk matches.',q1),
  rv(`So it means: ${e} (${g.map(c=>`« ${c[0]} » = ${c[1]}`).join(', ')})`,tbl,{say:`So it means: ${e}`})]};
const opinLesson=ex=>[
 en('An opinion has parts: how you feel, what about, and why. Find the feeling words first.','An opinion has parts: how you feel, what about, and why. Find the feeling words first. Here they are, from love to hate.',gloss(FEEL)),
 en('Some opinions start with « C\'est » = It\'s, then a describing word. « parce que » = because: it gives the reason.','Some opinions start with the words for it is, then a describing word, like great, fun or boring. The words for because give the reason.',gloss(DESC)),
 fb("J'adore la natation parce que c'est génial.",big("« J'adore la natation parce que c'est génial. »")),
 en("Worked example. Feeling words first: « J'adore » = I love. Then chunk by chunk: « la natation » = swimming, « parce que » = because, « c'est génial » = it's great. So: I love swimming because it's great.","Feeling words first: I love. Then chunk by chunk: swimming, because, it is great. So it means: I love swimming because it's great.",gloss([["« J'adore »",'I love'],['« la natation »','swimming'],['« parce que »','because'],["« c'est génial »","it's great"]])),
 ...tapOn(ex,'Your turn! What does this mean?',big(`« ${esc(ex&&ex.speak||'')} »`))];
T.fix('K:lapin2:g-opin',{lesson:opinLesson,walk:opinWalk,cue:'Find the feeling words (or C\'est) first, then work out the rest chunk by chunk. Parce que = because.',
 why:[T.mc('What does "parce que" do in a sentence?','It gives a reason (because)',['It says no','It asks a question'],'Parce que means because: it adds your reason.'),
  nh(T.mc('Which shows the strongest liking?','J\'adore',['J\'aime bien','Je n\'aime pas'],'J\'adore means I love, stronger than j\'aime (I like) and j\'aime bien (I quite like).')),
  T.mc('In « C\'est ennuyeux », which word gives the opinion?','ennuyeux (boring)',['C\'est (it\'s)','Neither: it is not an opinion'],'C\'est only means it\'s. The describing word after it, ennuyeux (boring), says what you think.')]});

/* =================== build French sentences (g-build) =================== */
const SBG={'I have a black cat.':[["J'ai",'I have'],['un chat','a cat'],['noir','black']],'She is going to the beach.':[['Elle','She'],['va','is going'],['à la plage','to the beach']],'We like apples.':[['Nous','We'],['aimons','like'],['les pommes','apples']],'My sister is small.':[['Ma sœur','My sister'],['est','is'],['petite','small']],"I don't like the rain.":[['Je','I'],["n'aime pas","don't like"],['la pluie','the rain']],'The house is big.':[['La maison','The house'],['est','is'],['grande','big']],'He is going to play.':[['Il','He'],['va','is going'],['jouer','to play']],'I live in England.':[["J'habite",'I live'],['en Angleterre','in England']],'My dog is brown.':[['Mon chien','My dog'],['est','is'],['marron','brown']],'They (the boys) are happy.':[['Ils','They'],['sont','are'],['contents','happy']],'I love horses.':[["J'adore",'I love'],['les chevaux','horses']],'You (one friend) are going to sing.':[['Tu','You'],['vas','are going'],['chanter','to sing']]};
/* one rule per sentence, never the whole French: [caption, English voice] */
const SBTIP={'I have a black cat.':['In French the colour goes AFTER the noun.','In French the colour goes after the noun.'],
 'She is going to the beach.':['Use the form of aller (to go) that goes with she. "To the beach" comes last, and beach (plage) is feminine.','Use the she form of the verb to go. To the beach comes last, and beach is a feminine word.'],
 'We like apples.':['With nous, -er verbs like aimer end in -ons. French also needs a word for "the" before apples.','With we, verbs ending in e r change their ending to o n s. French also needs a word for the before apples.'],
 'My sister is small.':['Sister (sœur) is feminine, so use the feminine word for "my", and small must add -e.','Sister is a feminine word, so use the feminine word for my, and small must add an e.'],
 "I don't like the rain.":["Ne … pas wraps around the verb, and ne becomes n' before a vowel.",'The two words for not wrap around the verb, and the first one shortens to n apostrophe before a vowel.'],
 'The house is big.':['House (maison) is feminine, so use the feminine word for "the", and big must add -e.','House is a feminine word, so use the feminine word for the, and big must add an e.'],
 'He is going to play.':['Use the form of aller (to go) that goes with he, then the whole verb.','Use the he form of the verb to go, then the whole verb.'],
 'I live in England.':["Habiter starts with a silent h, so je shortens to j'. For a feminine country like England, \"in\" is en.",'The verb starts with a silent h, so the word for I shortens. For a feminine country like England, French uses a special little word for in.'],
 'My dog is brown.':['Dog (chien) is masculine, so use the masculine word for "my". « Marron » never changes its ending.','Dog is a masculine word, so use the masculine word for my. The word for brown never changes its ending.'],
 'They (the boys) are happy.':['They are more than one, so use the form of être (to be) that goes with they, and happy adds -s.','They are more than one, so use the they form of the verb to be, and happy adds an s.'],
 'I love horses.':['Love is the strongest feeling word. Cheval ends in -al, so its plural ends in -aux.','Love is the strongest feeling word. The word for horse ends in a l, so its plural ends in a u x.'],
 'You (one friend) are going to sing.':['One friend, so use the friendly word for "you" and its form of aller (to go), then the whole verb.','One friend, so use the friendly word for you, with its part of the verb to go, then the whole verb.']};
/* lesson TAP: the right sentence against two with a typical mistake */
const SBX={'I have a black cat.':["J'ai un noir chat.","J'ai une chat noir."],'She is going to the beach.':['Elle vais à la plage.','Elle va la plage à.'],'We like apples.':['Nous aime les pommes.','Nous aimons pommes.'],'My sister is small.':['Mon sœur est petite.','Ma sœur est petit.'],"I don't like the rain.":["Je n'aime la pluie pas.",'Je pas aime la pluie.'],'The house is big.':['La maison est grand.','Le maison est grande.'],'He is going to play.':['Il vont jouer.','Il jouer va.'],'I live in England.':["J'habite à Angleterre.","J'habite Angleterre en."],'My dog is brown.':['Ma chien est marron.','Mon chien est marrons.'],'They (the boys) are happy.':['Ils est contents.','Ils sont content.'],'I love horses.':["J'adore les chevals.","J'adore chevaux les."],'You (one friend) are going to sing.':['Tu va chanter.','Tu chanter vas.']};
const bEn=it=>String(it&&it.say||'').replace(/^Build it in French: /,'');
const buildWalk=it=>{const e=bEn(it);const g=SBG[e]||[];const f=String(it.speak||'');const tip=SBTIP[e]||['Put the chunks in order: who, then the verb, then the rest.','Put the chunks in order: who, then the verb, then the rest.'];
 return[en(g.length?`Split the English into chunks: ${g.map(c=>c[1]).join(' | ')}. Swap each chunk for French, using the tiles.`:'Split the English into chunks and swap each one for French.','Split the English into chunks, then swap each chunk for its French, using the tiles.',g.length?V.chips(g.map(c=>esc(c[1]))):''),
  en(tip[0],tip[1]),
  frv(f,gloss(g.map(c=>[esc(c[1]),`« ${esc(c[0])} »`])),{text:`« ${f} »: ${g.map(c=>`${c[1]} = « ${c[0]} »`).join(', ')}.`})]};
const buildLesson=ex=>{const e=bEn(ex);const opts=SBX[e]&&ex?[String(ex.speak||''),...SBX[e]].sort(()=>Math.random()-.5):null;
 return[en('To build a sentence: split the English into chunks, swap each chunk for French, then check the word order and the endings.','To build a sentence, split the English into chunks, swap each chunk for French, then check the word order and the endings.',V.chips(['chunk','swap','check'])),
  en('Worked example: "I have a white dog." I have = « J\'ai », a dog = « un chien », white = « blanc ».','Let\'s build: I have a white dog. Swap each chunk for its French.',gloss([['I have',"« J'ai »"],['a dog','« un chien »'],['white','« blanc »']])),
  en('Check the word order: the colour goes AFTER the noun in French: un chien blanc, not un blanc chien.','Now check the word order. In French, the colour goes after the noun.'),
  fb("J'ai un chien blanc.",big("« J'ai un chien blanc. »")),
  en('Check the endings. Describing words agree with the noun: add -e for a feminine noun (grand → grande), add -s for more than one (content → contents).','Now check the endings. Describing words agree with the noun: add an e for a feminine noun, and an s for more than one.',V.chips(['la maison est grande','ils sont contents'])),
  en('Check the verb matches who: il / elle est, ils / elles sont, nous aimons (-ons with nous), je vais, tu vas, il va.','And check the verb matches who is doing it. For example: he is, they are, we like, I am going.',gloss([['il / elle est','he / she is'],['ils / elles sont','they are'],['nous aimons','we like'],['je vais, tu vas, il va','I am going, you are going, he is going']])),
  ...(opts?[{text:`Your turn! Which is the right French for "${e.replace(/\.$/,'')}"?`,say:`Your turn! Which is the right French for: ${e}`,html:`<div class="tv-big">${esc(e)}</div>`,tap:{opts:opts.map(x=>esc(x)),ans:opts.indexOf(String(ex.speak||'')),no:'Not that one. Check the word order and the endings.'}}]:[])]};
T.fix('K:lapin2:g-build',{lesson:buildLesson,walk:buildWalk,cue:it=>(SBTIP[bEn(it)]||['Chunk it, swap each chunk, then check the word order and the endings.'])[0],ans:it=>String(it&&it.speak||''),
 why:[T.mc('What is a good way to build a French sentence?','Swap chunks, then check word order and endings',['Translate each word in English order','Use only nouns'],'Chunk it, swap each chunk, then check the word order (a colour goes after the noun) and the endings (feminine adds -e, more than one adds -s).'),
  T.mc('"I have a green car." Where does verte (green) go?','After voiture: une voiture verte',['Before voiture: une verte voiture','At the start: Verte une voiture'],'In French, colours come after the noun: une voiture verte.')]});
})();
