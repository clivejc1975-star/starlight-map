/* audit 7 Dec 2026: fixes for the units in packet french-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Units: K:lapin:w-feel, K:lapin:c-feel, K:lapin2:g-art, g-plu, g-etre, g-avoir, g-aller, g-adj, g-neg, g-er.
   Rules kept from teach-lapin.js: a beat whose say is French has lang:'fr'; English beats never put French in say (the French stays on screen).
   Every lesson works an example that is NOT the question she then taps, and ends on a TAP of a fresh question.
   First-miss beats stop one step short; the reveal beats give the answer and the reason. */
(function(){const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,esc=T.esc;
const pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
const fb=(fr,html,o={})=>b(o.text||`« ${fr} »`,html,Object.assign({say:fr,lang:'fr'},o));
const frv=(fr,html,o={})=>fb(fr,html,Object.assign({reveal:true},o));
const en=(text,say,html)=>b(text,html,{say:say||text});
const big=s=>`<div class="tv-big" style="color:#ffd0e4">${s}</div>`;
const bun=w=>`<div class="tv-row"><span style="font-size:80px">🐰</span><span class="tv-big" style="color:#ffd0e4">« ${esc(w)} »</span></div>`;
const cap1=s=>s?s[0].toUpperCase()+s.slice(1):s;
const nh=g=>()=>Object.assign(g(),{hear:null});
const fq=(say,frHtml,right,wrong,why)=>()=>{const o=shuf([right,...wrong]);return{say,html:big(frHtml),opts:o,ans:o.indexOf(right),why}};
const hiTable=(rows,hi,head)=>`<table style="border-collapse:collapse;font-size:24px;margin:auto">${head?`<tr>${head.map(h=>`<td style="padding:4px 12px;color:#9fd8ff;font-size:18px">${h}</td>`).join('')}</tr>`:''}${rows.map((r,i)=>`<tr style="${i===hi?'background:rgba(255,228,138,.3);font-weight:700':''}">${r.map(c=>`<td style="border:2px solid #7cd6ff;padding:5px 12px">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const gen=key=>{const g=T.genFor(key);try{return g?g():null}catch(e){return null}};
/* the lesson's last beat: her own tap on a fresh bank question (French options, no English speaker) */
const tapEx=(ex,no)=>({text:`Your turn! ${ex.say} You choose!`,say:`Your turn! ${ex.say} You choose!`,html:ex.html||'',
 tap:{opts:(ex.fro||[]).map(x=>`<span style="font-size:30px">${esc(x)}</span>`),ans:ex.ans,no:no||'Not that one. Look at the steps again.'}});

/* 29 Dec 2026: answers and verb stems in these walk-through lines are marked « » so they are said in the French voice (found by
   capturing every spoken line: "the answer is une." and "jou + e" were said in the English voice) */
/* =================== Chats with Lapin: feelings =================== */
const FEEL=[['contente','happy','😀','Big smile!'],['triste','sad','😢','A little tear.'],['fatiguée','tired','🥱','Big yawn!'],['en colère','angry','😠','Cross face!'],['malade','poorly','🤒','Feeling ill.']];
const byW=w=>FEEL.find(r=>r[0]===w),byF=f=>FEEL.find(r=>r[2]===f);
const faces=(rows,lab)=>`<div class="tv-row">${rows.map(r=>`<span style="display:inline-flex;flex-direction:column;align-items:center;gap:4px;margin:0 8px"><span style="font-size:44px">${r[2]}</span>${lab===false?'':`<small style="font-size:20px">${esc(r[0])}</small>`}</span>`).join('')}</div>`;
const gloss=rows=>hiTable(rows.map(r=>[`« ${esc(r[0])} »`,`<span style="font-size:34px">${r[2]}</span>`,r[1]]),-1);
const STRAT=T.mc('You hear a French word you do not know. What is the best thing to do?','Listen again and look for a clue in the picture',['Guess without listening','Give up straight away'],'Listening again and using clues is how language detectives work it out.');
const GIRL=fq('A girl says this about herself. Why does the feeling word end in e?','« Je suis contente. »','Girls add an e to many describing words',['Every French word ends in e','It means very happy'],'When a girl describes herself, many describing words add an e. A boy says the word without it.');
const meanFeel=()=>{const r=pk(FEEL);const ow=shuf(FEEL.filter(x=>x[1]!==r[1])).slice(0,2).map(x=>x[1]);const o=shuf([r[1],...ow]);return{say:'Read the French. What does it mean?',html:big('« '+esc(r[0])+' »'),opts:o,ans:o.indexOf(r[1]),why:`It means ${r[1]}. ${r[3]}`}};

/* words: hear it, remember what it means, find the face */
const wfWalk=it=>{const w=it&&it.frWord,d=byW(w);
 if(!d)return[en('Listen to Lapin again. Think what the word means, then find its face.'),rv(`It is this picture: ${A(it)}`,'',{say:'It is this picture.'})];
 const two=shuf((it.opts||[]).filter((o,i)=>i!==it.ans).map(byF).filter(Boolean)).slice(0,2);
 const out=[fb(w,bun(w),{text:`Lapin says « ${w} ».`})];
 if(two.length===2)out.push(en(`Think back to the feeling words. « ${w} » is not ${two[0][2]}: that is « ${two[0][0]} », ${two[0][1]}. And it is not ${two[1][2]}: that is « ${two[1][0]} », ${two[1][1]}. So which of the other faces is it?`,
  `Think back to the feeling words. Lapin's word is not ${two[0][1]}, and it is not ${two[1][1]}. Those faces have other words. So which of the other faces is it?`,faces(two)));
 else out.push(en('Think back to the feeling words. Which face did that word go with?','Think back to the feeling words. Which face did that word go with?',faces(FEEL,false)));
 out.push(rv(`« ${w} » means ${d[1]}. ${d[3]} This face looks ${d[1]}: ${d[2]}`,`<span style="font-size:70px">${d[2]}</span>`,{say:`That word means ${d[1]}. ${d[3]} This face looks ${d[1]}.`}));return out};
const wfLesson=ex=>{if(!ex||!ex.opts||!byW(ex.frWord))ex=gen('K:lapin:w-feel');
 const out=[en("Lapin only speaks French. Let's meet the five feeling words: listen, say each one with Lapin, then match it to its face.","Lapin only speaks French. Let's meet the five feeling words. Listen, say each one with Lapin, then match it to its face.",faces(FEEL)),
  fb(FEEL.map(r=>r[0]).join(', '),faces(FEEL),{text:'Say them with Lapin: '+FEEL.map(r=>`« ${r[0]} »`).join(' ')}),
  en('Each word has its own face. Look at each one: happy, sad, tired, angry and poorly.','Each word has its own face. Look at each one: happy, sad, tired, angry, and poorly.',gloss(FEEL))];
 if(!ex||!byW(ex.frWord))return out;
 const x=pk(FEEL.filter(r=>r[0]!==ex.frWord));
 out.push(fb(x[0],bun(x[0]),{text:`Watch me first. Lapin says « ${x[0]} ».`}),
  en(`« ${x[0]} » means ${x[1]}. ${x[3]} So I find the ${x[1]} face: ${x[2]}`,`That word means ${x[1]}. ${x[3]} So I find the ${x[1]} face.`,`<span style="font-size:70px">${x[2]}</span>`),
  fb(ex.frWord,bun(ex.frWord),{text:`Your turn! Lapin says « ${ex.frWord} ».`}),
  {text:'Which picture is it? You choose!',say:'Which picture is it? You choose!',html:bun(ex.frWord),tap:{opts:ex.opts.map(o=>`<span style="display:inline-flex;align-items:center;justify-content:center;font-size:44px">${o}</span>`),ans:ex.ans,no:'Not that one. Listen again: which feeling is it?'}});
 return out};
T.fix('K:lapin:w-feel',{lesson:wfLesson,walk:wfWalk,cue:"Listen to Lapin's word. Which feeling is it? Find that face.",why:[meanFeel,GIRL,STRAT]});

/* chats: Lapin asks how you are; reply « Je suis » + the feeling word that matches the face */
const clueOf=it=>{const m=/<span class="lp-clue">([\s\S]*)<\/span><\/div>\s*$/.exec(it&&it.html||'');return m?m[1]:''};
const CQ='Comment ça va ?';
const cfWalk=it=>{const d=byF(clueOf(it));
 if(!d)return[fb(CQ,bun(CQ),{text:`Lapin asks: « ${CQ} »`}),en('That means "How are you?" Look at the face, then find « Je suis » and the matching feeling word.','That means: how are you? Look at the face, then find the reply with the matching feeling word.'),rv('Tap the reply whose feeling word matches the face.')];
 return[fb(CQ,bun(CQ),{text:`Lapin asks: « ${CQ} »`}),
  en('That means "How are you?" You answer with « Je suis … », which means "I am …", and then a feeling word.','That means: how are you? You answer with the words for I am, and then a feeling word.'),
  en(`Look at the face in the picture: it looks ${d[1]}. All the replies start with « Je suis », so only the feeling word is different. Which feeling word means ${d[1]}?`,`Look at the face in the picture. It looks ${d[1]}. All the replies start the same way, so only the feeling word is different. Which feeling word means ${d[1]}?`,`<span style="font-size:60px">${d[2]}</span>`),
  frv(`Je suis ${d[0]}.`,`<div style="font-size:26px">« Je suis ${esc(d[0])}. » = "I am ${d[1]}."</div>`,{text:`« Je suis ${d[0]}. » means "I am ${d[1]}." The face looks ${d[1]}, and « ${d[0]} » means ${d[1]}.`})]};
const cfLesson=ex=>{let d=byF(clueOf(ex));if(!d){const e2=gen('K:lapin:c-feel');d=byF(clueOf(e2))||pk(FEEL)}
 const x=pk(FEEL.filter(r=>r!==d));
 const opts=shuf([d,...shuf(FEEL.filter(r=>r!==d&&r!==x)).slice(0,1),x]).map(r=>`Je suis ${r[0]}.`);
 return[en('Lapin asks a question in French. What does he want to know? Look at the picture. Pick the reply that answers him.','Lapin asks a question in French. What does he want to know? Look at the picture. Pick the reply that answers him.',`<span style="font-size:80px">🐰💬</span>`),
  fb(CQ,bun(CQ),{text:`Lapin asks: « ${CQ} »`}),
  en('That means "How are you?" Answer with « Je suis … » ("I am …") and the feeling word that matches the face.','That means: how are you? Answer with the words for I am, and then the feeling word that matches the face.',gloss(FEEL)),
  en(`Watch me first. This face looks ${x[1]}: ${x[2]} The feeling word for ${x[1]} is « ${x[0]} ».`,`Watch me first. This face looks ${x[1]}. I find the feeling word for ${x[1]}.`,`<span style="font-size:60px">${x[2]}</span>`),
  fb(`Je suis ${x[0]}.`,big(`« Je suis ${esc(x[0])}. »`),{text:`So I say: « Je suis ${x[0]}. »`}),
  en('A girl adds an e to some feeling words: « contente », « fatiguée ». A boy says « content », « fatigué ».','A girl adds an e to some feeling words, like happy and tired. A boy says them without the e.'),
  {text:`Your turn! Look at this face: ${d[2]} Which reply answers Lapin? You choose!`,say:'Your turn! Look at this face. Which reply answers Lapin? You choose!',html:`<div class="tv-row">${bun(CQ)}<span style="font-size:60px">${d[2]}</span></div>`,
   tap:{opts:opts.map(o=>`<span style="font-size:24px">« ${esc(o)} »</span>`),ans:opts.indexOf(`Je suis ${d[0]}.`),no:'Not that one. Which feeling does the face show?'}}]};
T.fix('K:lapin:c-feel',{lesson:cfLesson,walk:cfWalk,cue:'Lapin asks how you are. Look at the face, then find the reply with the feeling word that matches it.',
 why:[fq('Lapin asks this. What does he want to know?','« Comment ça va ? »','How you are',['Your name','How old you are'],'Those words mean "How are you?", so he wants to know how you feel.'),
  T.mc('Lapin asks how you are. Every reply starts the same way. What do you change to match the picture?','The feeling word at the end',['The first word','Nothing: every reply is right'],'The start means I am. The feeling word at the end must match the face in the picture.'),
  GIRL]});

/* =================== Lapin's Grammar Café =================== */
const GW=g=>g==='m'?'masculine':'feminine';

/* ---- le, la, un, une ---- */
const ARTT=hi=>hiTable([['masculine','le','un'],['feminine','la','une'],['plural (more than one)','les','des']],hi,['','"the"','"a" (plural: "some")']);
const artOf=it=>{const s=String(it&&it.speak||'').split(' ');const clue=s[0],n=s.slice(1).join(' ');const g=clue==='un'||clue==='le'?'m':'f';const def=/say "the /.test(it&&it.say||'');return{clue,n,g,def,col:def?'the':'a',a:def?(g==='m'?'le':'la'):(g==='m'?'un':'une')}};
const artWalk=it=>{const o=artOf(it);if(!o.n)return[en('Is the noun masculine or feminine? Then find the right column in the table.'),rv(`So it is ${A(it)}.`)];
 return[en(`Look at the clue: « ${o.clue} ${o.n} ». Find « ${o.clue} » in the table. Is it in the masculine row or the feminine row?`,'Look at the clue. Find its little word in the table. Is it in the masculine row, or the feminine row?',ARTT(-1)),
  en(`Now we need "${o.col}". Stay in that row and move to the "${o.col}" column. Careful: « les » and « des » are only for more than one.`,`Now we need the word for ${o.col}. Stay in that row and move to that column. Careful: the bottom row is only for more than one.`,ARTT(-1)),
  b(`« ${o.clue} » is ${GW(o.g)}, so « ${o.n} » is ${GW(o.g)}. The ${GW(o.g)} row, the "${o.col}" column: ${o.a}.`,ARTT(o.g==='m'?0:1),{say:`The clue word is ${GW(o.g)}, so this noun is ${GW(o.g)} too. Go along the ${GW(o.g)} row to the column for ${o.col==='the'?'the word the':'the word a'}.`,reveal:true}),
  frv(`${o.a} ${o.n}`,big(`« ${o.a} ${esc(o.n)} »`),{text:`« ${o.a} ${o.n} »: the answer is « ${o.a} ».`})]};
const artLesson=ex=>{if(!ex||!ex.fro)ex=gen('K:lapin2:g-art');
 const out=[en('Every French noun is masculine or feminine. The little words for "the" and "a" change to match.','Every French noun is masculine or feminine. The French words that mean the, and a, change to match.',ARTT(-1)),
  fb('le chat, un chat, la maison, une maison',V.chips(['le chat','un chat','la maison','une maison']),{text:'« le chat », « un chat »: masculine. « la maison », « une maison »: feminine.'}),
  en('How do you know which? Learn each noun with its little word. « le » or « un » in front: masculine. « la » or « une » in front: feminine.','How do you know which? Learn each noun with its little word. The little word in front tells you if the noun is masculine or feminine.',ARTT(-1)),
  en('Watch me. Lapin knows « une porte » (a door). I want "the door". « une » is in the feminine row, so « porte » is feminine.','Watch me. Lapin knows the words for a door. I want the door. The little word is in the feminine row, so door is feminine.',ARTT(1)),
  fb('la porte',ARTT(1),{text:'Feminine row, "the" column: « la porte ».'})];
 if(ex)out.push(tapEx(ex));return out};
T.fix('K:lapin2:g-art',{lesson:artLesson,walk:artWalk,cue:it=>{const o=artOf(it);return o.n?`Is « ${o.clue} » masculine or feminine? Stay in that row and find the "${o.col}" column.`:'Is the noun masculine or feminine? Then find the right column.'},
 why:[T.mc('How do you choose the right word for "the"?','Know whether the noun is masculine or feminine',['Big things take one word, small things the other','Always use the same word'],'Every French noun is masculine or feminine. Learn each noun with its little word, and the little word tells you which.'),
  nh(T.mc('Which little word means "a" for a feminine noun?','une',['un','les'],'It is in the feminine row, in the "a" column of the table.')),
  nh(T.mc('Which little word means "the" for more than one?','les',['le','la'],'The bottom row of the table is for more than one, masculine or feminine.'))]});

/* ---- plurals ---- */
const RULES=V.chips(['most nouns: add s','-eau: add x','-al: → -aux']);
const plWalk=it=>{const m=/plural of (.*)\?$/.exec(it&&it.say||'');const s=m?m[1]:'';const p=it&&it.fro?it.fro[it.ans]:A(it);const am=/^(le |la |l')/.exec(s);if(!am)return[en('Change the little word for more than one, then the noun.'),rv(`So it is ${A(it)}.`)];
 const art=am[1].trim(),n=s.slice(am[1].length);const k=/eau$/.test(n)?'eau':/al$/.test(n)?'al':'s';
 const care={s:'Careful: you cannot hear that s, so it is easy to forget to write it.',eau:'Careful: -eau words do not add s.',al:'Careful: -al words do not just add s.'}[k];
 const careSay={s:'Careful: you cannot hear the plural s, so it is easy to forget to write it.',eau:'Careful: words ending in e a u do not add an s.',al:'Careful: words ending in a l do not just add an s.'}[k];
 return[en(`Step 1: the little word. « ${art} » is "the" for one thing. Which little word is "the" for more than one?`,'Step one: the little word. Which word for the do we use for more than one?',V.chips(['le','la',"l'"])),
  en(`Step 2: the noun. Look at how « ${n} » ends. Does it end in -eau, in -al, or in something else? Use the rule for that ending. ${care}`,`Step two: the noun. Look at how it ends. Does it end in e a u, in a l, or in something else? Use the rule for that ending. ${careSay}`,RULES),
  b(`« ${art} » becomes « les ». ${k==='eau'?`« ${n} » ends in -eau, so it adds x.`:k==='al'?`« ${n} » ends in -al, so -al changes to -aux.`:`« ${n} » does not end in -eau or -al, so it just adds s.`}`,RULES,{say:`The little word becomes the plural word for the. ${k==='eau'?'This noun ends in e a u, so it adds an x.':k==='al'?'This noun ends in a l, so that ending changes to a u x.':'This noun does not end in e a u or a l, so it just adds an s.'}`,reveal:true}),
  frv(p,big(`« ${esc(s)} » → « ${esc(p)} »`),{text:`« ${p} »`})]};
const plLesson=ex=>{if(!ex||!ex.fro)ex=gen('K:lapin2:g-plu');
 const out=[en("To make a plural there are two steps. Step 1: the little word. « le », « la » and « l' » all become « les ».",'To make a plural there are two steps. Step one: the little word. Whichever word for the is in front, for more than one it becomes the same plural word. Listen to Lapin.',V.chips(['le → les','la → les',"l' → les"])),
  fb('le chat, les chats',big('« le chat » → « les chats »'),{text:'Listen: « le chat », « les chats ». You hear the plural in the little word.'}),
  en('Step 2: the noun. Most nouns add s: you cannot hear it, but you must write it. Nouns ending in -eau add x. Most nouns ending in -al change -al to -aux.','Step two: the noun. Most nouns add an s: you cannot hear it, but you must write it. Nouns ending in e a u add an x. Most nouns ending in a l change that ending to a u x.',RULES),
  en("Watch me. « la table » → « les tables »: just add s. « le bateau » (boat) → « les bateaux »: -eau adds x. « l'animal » → « les animaux »: -al becomes -aux.",'Watch me. Table just adds an s. Boat ends in e a u, so it adds an x. Animal ends in a l, so that ending changes to a u x.',V.chips(['la table → les tables','le bateau → les bateaux',"l'animal → les animaux"]))];
 if(ex)out.push(tapEx(ex));return out};
T.fix('K:lapin2:g-plu',{lesson:plLesson,walk:plWalk,cue:it=>{const m=/plural of (?:le |la |l')?(.*)\?$/.exec(it&&it.say||'');return `Change the little word for more than one. Then look at how ${m?`« ${m[1]} »`:'the noun'} ends.`},
 why:[T.mc('Most French plurals add s. Can you hear the s?','No, it is silent, but you must write it',['Yes, it is said loudly','Only at the start of a sentence'],'The plural s is silent. You hear the plural in the little word for the.'),
  T.mc('A noun ends in e a u. What happens in the plural?','It adds an x',['It adds an s','Nothing changes'],'Nouns ending in e a u add an x in the plural, not an s.'),
  T.mc('A noun ends in a l, like the word for horse. What usually happens in the plural?','The a l changes to a u x',['It adds an s','It adds an x after the l'],'Most nouns ending in a l change that ending to a u x in the plural.')]});

/* ---- être, avoir, aller ---- */
const sp_=p=>p.endsWith("'")?'':' ';
const CONJ={etre:{name:'être',en:'to be',rows:[['je','suis','I am'],['tu','es','you are'],['il','est','he is'],['elle','est','she is'],['nous','sommes','we are'],['vous','êtes','you are'],['ils','sont','they are'],['elles','sont','they are']]},
 avoir:{name:'avoir',en:'to have',rows:[["j'",'ai','I have'],['tu','as','you have'],['il','a','he has'],['elle','a','she has'],['nous','avons','we have'],['vous','avez','you have'],['ils','ont','they have'],['elles','ont','they have']]},
 aller:{name:'aller',en:'to go',rows:[['je','vais','I go'],['tu','vas','you go'],['il','va','he goes'],['elle','va','she goes'],['nous','allons','we go'],['vous','allez','you go'],['ils','vont','they go'],['elles','vont','they go']]}};
const WHO={je:['I','I'],"j'":['I','I'],tu:['you (one person you know well)','you, for one person you know well'],il:['he','he'],elle:['she','she'],nous:['we','we'],vous:['you (more than one person, or someone you are polite to)','you, for more than one person, or to be polite'],ils:['they (boys, or a mixed group)','they'],elles:['they (all girls)','they, for all girls']};
const CAUT={il:["« il » sounds just like « ils », but « il » is one person.",'Careful: the words for he and they sound the same, but this one is just one person.'],
 ils:["« ils » sounds just like « il », but the s means more than one, so it has a different form.",'Careful: the words for they and he sound the same. But this one is more than one. So it has a different form.'],
 elle:["« elle » has the same form as « il ».",'Careful: she has the same form as he.'],elles:["« elles » has the same form as « ils ».",'Careful: they, for girls, has the same form as they, for boys.'],
 tu:["« tu » and « vous » both mean you: « tu » is for one person you know well.",'Careful: there are two words for you. This one is for one person you know well.'],
 vous:["« vous » and « tu » both mean you: « vous » is for more than one, or to be polite.",'Careful: there are two words for you. This one is for more than one person, or to be polite.']};
const form=r=>r[0]+sp_(r[0])+r[1];
/* table: each person with its form; rows from `hide` on show only the person (so a first-miss table never shows the answer) */
const cTbl=(C,hi,hide)=>hiTable(C.rows.map((r,i)=>[hide!=null&&i>=hide?`${esc(r[0])}${sp_(r[0])}<b>?</b>`:`${esc(r[0])}${sp_(r[0])}<b>${esc(r[1])}</b>`,r[2]]),hi);
const CTX={'ici':'here','à la maison':'at home','dans le jardin':'in the garden','un chat':'a cat','faim':'hungry','sept ans':'seven years old',"à l'école":'to school','au parc':'to the park','à la plage':'to the beach'};
const conjOf=(v,it)=>{const C=CONJ[v];const parts=String(it&&it.speak||'').split('…');const p=parts[0].trim();const c=(parts[1]||'').trim();const i=C.rows.findIndex(r=>r[0]===p);return{C,p,c,i,row:C.rows[i]}};
const enSent=(v,row,c)=>{const ce=CTX[c];if(!ce)return '';const S=cap1(row[2].split(' ')[0]),vb=row[2].split(' ').slice(1).join(' ');const be={I:'am',He:'is',She:'is'}[S]||'are';
 if(v==='avoir'&&c==='faim')return `${S} ${be} hungry (in French you "have" hunger)`;if(v==='avoir'&&c==='sept ans')return `${S} ${be} seven years old (in French you "have" your years)`;return `${S} ${vb} ${ce}`};
const conjWalk=v=>it=>{const o=conjOf(v,it);if(!o.row)return[en('Find the person in the table, then go along its row.'),rv(`So it is ${A(it)}.`)];
 const{C,p,c,i,row}=o;const first=C.rows.findIndex(r=>r[1]===row[1]);const sent=`${form(row)}${c?' '+c:''}`;const es=enSent(v,row,c);const ca=CAUT[p];
 const out=[fb(p,cTbl(C,-1,first),{text:`First find the person: « ${p} ».`}),
  en(`« ${p} » means ${WHO[p][0]}.${ca?' '+ca[0]:''}`,`That word means ${WHO[p][1]}.${ca?' '+ca[1]:''}`,cTbl(C,-1,first))];
 if(first>0)out.push(fb(C.rows.slice(0,first).map(form).join(', '),cTbl(C,-1,first),{text:`Say the chant with Lapin: « ${C.rows.slice(0,first).map(form).join(', ')}, … ». What comes next?`}));
 else out.push(en(`« ${p} » is the very first line of the chant. How does the chant start?`,'This person is the very first line of the chant. How does the chant start?',cTbl(C,-1,0)));
 out.push(b(`Go along the « ${p} » row: « ${form(row)} » = ${row[2]}. The answer is ${row[1]}.`,cTbl(C,i),{say:`Go along that row. It means ${row[2]}.`,reveal:true}),
  frv(sent,big(`« ${esc(cap1(sent))}. »`),{text:`« ${cap1(sent)}. »${es?` = ${es}.`:''}`}));return out};
const conjLesson=v=>ex=>{const C=CONJ[v];const key='K:lapin2:g-'+v;if(!ex||!ex.fro||!conjOf(v,ex).row)ex=gen(key);const o=ex?conjOf(v,ex):null;
 const out=[en(`${cap1(C.name)} means ${C.en}. It is irregular: each person has its own form, so we learn its table and chant it.`,`This verb means ${C.en}. It is irregular: each person has its own form, so we learn its table, and chant it.`,cTbl(C,-1)),
  fb(C.rows.map(form).join(', '),cTbl(C,-1),{text:'Chant it with Lapin: « '+C.rows.map(form).join(', ')+' »'})];
 if(v==='avoir')out.push(en("Two things to know. « je » becomes « j' » before a vowel, so we write « j'ai ». And French uses avoir for age and hunger: « j'ai sept ans » = I am seven (I have seven years); « tu as faim » = you are hungry (you have hunger).",'Two things to know. The word for I shortens before a vowel, and takes an apostrophe. And French uses this verb for age and for being hungry: you have your years, and you have hunger.',cTbl(C,-1)));
 if(o&&o.row){const cand=C.rows.map((r,k)=>k).filter(k=>C.rows[k][1]!==o.row[1]&&C.rows[k][0]!==o.p);const k=pk(cand);const r=C.rows[k];
  out.push(fb(r[0],cTbl(C,-1),{text:`Watch me. First find the person: « ${r[0]} ».`}),
   en(`« ${r[0]} » means ${WHO[r[0]][0]}. Go along its row: « ${form(r)} » = ${r[2]}.`,`That word means ${WHO[r[0]][1]}. Go along its row. It means ${r[2]}.`,cTbl(C,k)),
   fb(form(r),big(`« ${esc(form(r))} »`),{text:`So it is « ${form(r)} ».`}),
   tapEx(ex))}
 return out};
const conjCue=v=>it=>{const o=conjOf(v,it);return o.row?`Find « ${o.p} » in the table, or say the chant up to it.`:'Find the person in the table, or say the chant up to it.'};
T.fix('K:lapin2:g-etre',{lesson:conjLesson('etre'),walk:conjWalk('etre'),cue:conjCue('etre'),
 why:[T.mc('Why do we learn the verb to be as a table?','It is irregular, so each form is different',['It follows the e r pattern','It never changes'],'It is irregular: every person has its own form, so we chant the table until we know it.'),
  fq('What does this verb mean?','« être »','to be',['to have','to go'],'It means to be. The first line of its chant means I am.')]});
T.fix('K:lapin2:g-avoir',{lesson:conjLesson('avoir'),walk:conjWalk('avoir'),cue:conjCue('avoir'),
 why:[T.mc('In French, how do you say you are 7?','You say you have 7 years',['You say you are 7, like in English','You say you go 7'],'French uses the verb to have for age: you have your years.'),
  fq('Look at the French. Why is there an apostrophe?',"« j'ai »",'The word for I shortens before a vowel',['It shows a name','It is a spelling mistake'],'Before a vowel, the word for I loses its e and takes an apostrophe.')]});
T.fix('K:lapin2:g-aller',{lesson:conjLesson('aller'),walk:conjWalk('aller'),cue:conjCue('aller'),
 why:[fq('What does this verb mean?','« aller »','to go',['to have','to be'],'It means to go. The first line of its chant means I go.'),
  T.mc('This verb ends in e r. Why can we not just chop off the e r and add the usual endings?','It is irregular: most of its forms are different',['It is too short','It is only used for school'],'Only the we form and the you form for more than one start like the whole verb. The others are quite different, so we learn its table.')]});

/* ---- describing words that agree ---- */
const ADJ=[['petit','petite','petits','petites','small'],['grand','grande','grands','grandes','big'],['noir','noire','noirs','noires','black'],['vert','verte','verts','vertes','green'],['joli','jolie','jolis','jolies','pretty'],['bleu','bleue','bleus','bleues','blue']];
const NG={chat:'m',chien:'m',livre:'m',jardin:'m',lapin:'m',maison:'f',pomme:'f',table:'f',fleur:'f',voiture:'f',robe:'f',plage:'f'};
const adjT=(R,hi,hide)=>hiTable([['one',R[0],R[1]],['more than one',R[2],R[3]]].map((r,i)=>r.map((c,j)=>j&&hide&&(i||j>1)?'?':j&&(i*2+j-1)===hi?`<b style="font-size:30px">${c}</b>`:c)),-1,['','masculine','feminine']);
/* hide: a first-miss table shows only the plain form (masculine, one), so she adds the endings herself */
const adjOf=it=>{const m=/« (le|la|les) (\S+) (est|sont) … »/.exec(it&&it.html||'');const em=/(?:is|are) (\w+)\.$/.exec(it&&it.say||'');const R=em&&ADJ.find(r=>r[4]===em[1]);if(!m||!R)return null;
 const art=m[1],noun=m[2],verb=m[3],pl=art==='les';const base=pl?noun.replace(/s$/,''):noun;const g=NG[base]||(art==='la'?'f':'m');const idx=(g==='f'?1:0)+(pl?2:0);return{art,noun,verb,pl,base,g,idx,R,a:R[idx]}};
const adjWalk=it=>{const o=adjOf(it);if(!o)return[en('Is the noun masculine or feminine? One, or more than one? Then add the endings.'),rv(`So it is ${A(it)}.`)];
 const{art,noun,verb,pl,base,g,idx,R,a}=o;const sg=g==='m'?'le':'la';const steps=g==='f'&&pl?'add e and s':g==='f'?'add e':pl?'add s':'no ending to add';
 return[en(`Is « ${base} » masculine or feminine? ${pl?`« les » does not tell you, so think of just one: « ${sg} ${base} ».`:`The little word « ${art} » tells you.`}`,`First: is the noun masculine or feminine? ${pl?'The plural little word does not tell you, so think of the word for just one.':'The little word in front tells you.'}`,adjT(R,-1,1)),
  en('One, or more than one? « est » means "is": one. « sont » means "are": more than one.','One, or more than one? Look at the verb. Is means one, and are means more than one.',adjT(R,-1,1)),
  en(`Now start from the plain word in the table (masculine, one) and add the endings you need. Careful: feminine and more than one needs both endings, e and s.`,'Now start with the plain word and add the endings you need. Careful: feminine and more than one needs both endings, e and s.',adjT(R,-1,1)),
  b(`« ${sg} ${base} » is ${GW(g)}, and « ${verb} » means ${pl?'more than one':'just one'}: ${R[0]}, ${steps}: « ${a} ».`,adjT(R,idx),{say:`The noun is ${GW(g)}, and there is ${pl?'more than one':'just one'}. So, ${steps}.`,reveal:true}),
  frv(`${cap1(art)} ${noun} ${verb} ${a}.`,big(`« ${esc(cap1(art))} ${esc(noun)} ${verb} ${a}. »`),{text:`« ${cap1(art)} ${noun} ${verb} ${a}. »: the answer is « ${a} ».`})]};
const ADJW=[{s:'Les chiens sont grands.',k:'m2',t:'« chien » is masculine (« le chien »), and « sont » means more than one: grand + s = « grands ».',say:'Dog is masculine, and there is more than one, so add an s.'},
 {s:'Le livre est bleu.',k:'m1',t:'« livre » is masculine (« le livre »), and « est » means just one: no ending to add, so it stays « bleu ».',say:'Book is masculine, and there is just one, so we add no ending.'},
 {s:'Les robes sont jolies.',k:'f2',t:'« robe » is feminine (« la robe »): add e. « sont » means more than one: add s. joli + e + s = « jolies ».',say:'Dress is feminine, so add an e. And there is more than one, so add an s as well.'},
 {s:'Les maisons sont petites.',k:'f2',t:'« maison » is feminine (« la maison »): add e. « sont » means more than one: add s. petit + e + s = « petites ».',say:'House is feminine, so add an e. And there is more than one, so add an s as well.'},
 {s:'Le jardin est vert.',k:'m1',t:'« jardin » is masculine (« le jardin »), and « est » means just one: no ending to add, so it stays « vert ».',say:'Garden is masculine, and there is just one, so we add no ending.'},
 {s:'La robe est noire.',k:'f1',t:'« robe » is feminine (« la robe »), and « est » means just one: noir + e = « noire ».',say:'Dress is feminine, and there is just one, so add an e.'}];
const adjLesson=ex=>{if(!ex||!ex.fro||!adjOf(ex))ex=gen('K:lapin2:g-adj');const o=ex&&adjOf(ex);const ek=o?(o.g==='f'?'f':'m')+(o.pl?'2':'1'):'';
 const w=pk(ADJW.filter(x=>x.k!==ek&&(!o||!x.s.toLowerCase().includes(o.base)&&!x.s.includes(o.R[0]))))||ADJW[0];const IR=o&&o.R[0]==='petit'?ADJ[4]:ADJ[0];const intro=`Le chat est ${IR[0]}. La maison est ${IR[1]}.`;
 const out=[en('French describing words agree with their noun. Feminine: add e. More than one: add s. Feminine and more than one: add es.','French describing words agree with their noun. Feminine: add an e. More than one: add an s. Feminine and more than one: add e s.',adjT(IR,-1)),
  fb(intro,V.chips(intro.split(/(?<=\.) /))),
  en('To choose: 1. Is the noun masculine or feminine? With « les », think of just one: « le » or « la »? 2. One, or more than one? « est » = is: one. « sont » = are: more than one. 3. Add the endings.','To choose: first, is the noun masculine or feminine? With the plural little word, think of just one. Second, one or more than one? Is means one, are means more than one. Third, add the endings.',adjT(IR,-1)),
  en('Remember the café nouns. Masculine: « le chat, le chien, le livre, le jardin, le lapin ». Feminine: « la maison, la pomme, la table, la fleur, la voiture, la robe, la plage ».','Remember which café nouns are masculine and which are feminine. Look at their little words.',V.chips(['le chat','le chien','le livre','le jardin','le lapin','la maison','la pomme','la table','la fleur','la voiture','la robe','la plage'])),
  en(`Watch me: « ${w.s.replace(/\S+\.$/,'…')} » ${w.t}`,`Watch me. ${w.say}`,''),
  fb(w.s,big(`« ${esc(w.s)} »`)),
  fb('un chat noir',big('« un chat noir »'),{text:'One more thing: with no « est », most colours come straight after the noun: « un chat noir » = a black cat.'})];
 if(ex)out.push(tapEx(ex));return out};
T.fix('K:lapin2:g-adj',{lesson:adjLesson,walk:adjWalk,cue:it=>{const o=adjOf(it);return o?`Is « ${o.base} » masculine or feminine? One, or more than one? Then add the endings.`:'Is the noun masculine or feminine? One, or more than one? Then add the endings.'},
 why:[T.mc('A describing word goes with a feminine noun. What usually happens?','It adds e',['It adds x','It never changes'],'Describing words agree: feminine adds e, and more than one adds s.'),
  T.mc('Where do most colours go in French?','After the noun',['Before the noun, like in English','Before the verb'],'A black cat in French is cat, then black: the colour comes after the noun.'),
  T.mc('The houses are small. Which endings does small need?','e and s',['Just s','No ending'],'House is feminine, so add e, and there is more than one, so add s as well.')]});

/* ---- ne … pas ---- */
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const negOf=it=>{const p=String(it&&it.speak||'');const n=it&&it.fro?it.fro[it.ans]:A(it);const m=/(?:ne |n')(\S+) pas/.exec(n);const verb=m?m[1]:'';
 return{p,n,verb,vw:/n'/.test(n),h:/^h/.test(verb),de:/pas de /.test(n),short:/^(j|c)'/i.test(p)?(/^j/i.test(p)?'je':'ce'):''}};
const negWalk=it=>{const o=negOf(it);if(!o.verb)return[en('Find the verb, then wrap it: ne just before it, pas just after it.'),rv(`So it is ${A(it)}.`)];
 const{p,n,verb,vw,h,de,short}=o;
 const out=[en(`Find the verb (the doing word) in « ${p} »: it is « ${verb} ».`,'First find the verb, the doing word.',big(esc(p).replace(new RegExp('(^|\\s|\')'+reEsc(esc(verb))+'(?=[\\s.])'),`$1<b>${esc(verb)}</b>`))),
  en('Now wrap the verb in « ne … pas »: « ne » just before the verb, « pas » just after it.','Now wrap the verb in the two little words for not: one just before it, and one just after it.',V.chips(['ne','…','pas']))];
 if(vw)out.push(en(`« ${verb} » starts with ${h?'a silent h':'a vowel'}. What happens to « ne » before a vowel sound?`,`This verb starts with ${h?'a silent h':'a vowel'}. What happens to the first little word before a vowel sound?`));
 if(short)out.push(en(`« ${p.slice(0,2)} » is short for « ${short} ». When « ne » comes in between, « ${short} » comes back in full.`,'The first word is a short form. When the little word for not comes in between, it comes back in full.'));
 if(de)out.push(en('After « pas », « un » and « une » change. What do they become?','After the word for not, the word for a changes. What does it become?'));
 out.push(frv(n,big(`« ${esc(n)} »`),{text:`« ${n} »: ${vw?"n'":'ne'} just before « ${verb} » and pas just after it${vw?`, because « ${verb} » starts with ${h?'a silent h':'a vowel'}`:''}${short?`; « ${short} » comes back in full`:''}${de?'; after pas, « un » becomes « de »':''}.`}));return out};
const negLesson=ex=>{if(!ex||!ex.fro)ex=gen('K:lapin2:g-neg');
 const out=[en('To say NOT in French, wrap the verb in two little words: « ne » just before it and « pas » just after it.','To say not in French, wrap the verb in two little words: one just before it, and one just after it. Listen to Lapin.',V.chips(['Je danse → Je <b>ne</b> danse <b>pas</b>'])),
  fb('Je danse. Je ne danse pas.',big('« Je <b>ne</b> danse <b>pas</b>. »')),
  fb("Elle aime le chocolat. Elle n'aime pas le chocolat.",big("« Elle <b>n'</b>aime <b>pas</b> le chocolat. »"),{text:"Before a vowel or a silent h, « ne » shortens to « n' »: « Elle n'aime pas le chocolat. »"}),
  fb("J'écoute. Je n'écoute pas. C'est petit. Ce n'est pas petit.",V.chips(["J'écoute → Je <b>n'</b>écoute <b>pas</b>","C'est petit → Ce <b>n'</b>est <b>pas</b> petit"]),{text:"If the sentence starts with « J' » or « C' », the full « je » or « ce » comes back: « Je n'écoute pas. » « Ce n'est pas petit. »"}),
  fb("J'ai un chat. Je n'ai pas de chat.",big("« Je n'ai pas <b>de</b> chat. »"),{text:"After « pas », « un » and « une » become « de »: « J'ai un chat. » → « Je n'ai pas de chat. »"})];
 if(ex)out.push(tapEx(ex));return out};
T.fix('K:lapin2:g-neg',{lesson:negLesson,walk:negWalk,cue:it=>{const o=negOf(it);return o.p?`Find the verb in « ${o.p} », then wrap it: ne just before, pas just after.`:'Find the verb, then wrap it: ne just before, pas just after.'},
 why:[T.mc('Where do the two little words for not go?','Around the verb: one just before it, one just after it',['Both at the start','Both at the end'],'One goes just before the verb and the other just after it, so they wrap around it.'),
  fq('Look at the French. Why does the first little word lose its e here?',"« Je n'aime pas »",'The verb starts with a vowel',['The verb is a name','It is a typing mistake'],'Before a vowel or a silent h, the first little word loses its e and takes an apostrophe.'),
  fq('Look at the French. Why does the word for "a" change?',"« Il a un chien. » → « Il n'a pas de chien. »",'It always changes after the word for not',['Dog is a feminine word','It is a typing mistake'],'After the word for not, the words for a change: not a dog means no dog.')]});

/* ---- -er verbs ---- */
const END={je:'e',tu:'es',il:'e',elle:'e',nous:'ons',vous:'ez',ils:'ent',elles:'ent'};
const endT=hi=>hiTable(Object.keys(END).map(k=>[k,'-'+END[k]]),Object.keys(END).indexOf(hi));
const erOf=it=>{const m=/goes with (\S+)\?$/.exec(it&&it.say||'');const v=String(it&&it.speak||'');if(!m||!/er$/.test(v))return null;const p=m[1],st=v.slice(0,-2);const soft=p==='nous'&&/g$/.test(st);const e=soft?'eons':END[p];const a=st+e;const pr=p==='je'&&/^[aeéiouh]/.test(a)?"j'":p;return{v,p,st,soft,e,a,pr}};
const SILENT=['je','tu','il','elle','ils','elles'];
const erWalk=it=>{const o=erOf(it);if(!o)return[en('Chop off -er, then add the ending for the person.'),rv(`So it is ${A(it)}.`)];
 const{v,p,st,soft,e,a,pr}=o;
 const out=[en(`Chop -er off the verb to find the stem: « ${st}- ».`,'First chop the e r ending off the verb to find the stem.',big(`${esc(st)}<span class="tv-x">er</span> → ${esc(st)}-`)),
  en(`Now find the ending for « ${p} » in the table and add it to the stem.${SILENT.includes(p)?' Careful: the endings -e, -es and -ent all sound the same, so choose by the person, not by the sound.':''}`,`Now find the ending for this person in the table, and add it to the stem.${SILENT.includes(p)?' Careful: several endings sound the same, so choose by the person, not by the sound.':''}`,endT(-1))];
 if(soft)out.push(en('Watch out: the stem ends in g, and the ending starts with o. What must go between them to keep the g soft?','Watch out: the stem ends in g, and the ending starts with an o. What must go between them to keep the g sound soft?'));
 if(pr==="j'")out.push(en(`« ${st}… » starts with a vowel sound${/^h/.test(st)?' (the h is silent)':''}, so « je » shortens to « j' ».`,'The verb starts with a vowel sound, so the word for I shortens and takes an apostrophe.'));
 out.push(frv(`${pr}${sp_(pr)}${a}`,big(`${esc(st)} + ${esc(e)} = <b>${esc(a)}</b>`),{text:`« ${pr}${sp_(pr)}${a} »: « ${st} » + ${String(e).replace(/^-/,'').split('').join(' ')}${soft?' (the e keeps the g soft)':''}. The answer is « ${a} ».`}));return out};
const erLesson=ex=>{if(!ex||!ex.fro||!erOf(ex))ex=gen('K:lapin2:g-er');
 const out=[en('Most French verbs end in -er. Chop off -er to get the stem, then add the ending for the person.','Most French verbs end in e r. Chop that off to get the stem, then add the ending for the person.',endT('')),
  fb('je marche, tu marches, il marche, nous marchons, vous marchez, ils marchent',V.chips(['je marche','tu marches','il marche','nous marchons','vous marchez','ils marchent']),{text:'« marcher » means to walk. Listen: « je marche, tu marches, il marche, nous marchons, vous marchez, ils marchent ». The endings -e, -es and -ent are silent.'}),
  en('Watch me: « marcher » with « vous ». Chop off -er: « march- ». The « vous » ending is -ez: « vous marchez ».','Watch me. Chop the e r off the verb for walk, to get the stem. Then add the ending for you, more than one: e z.',big('march<span class="tv-x">er</span> + ez = <b>marchez</b>')),
  en("Two traps. With « nous », a stem ending in g keeps an e: « nous rangeons » (we tidy up). Before a vowel or a silent h, « je » becomes « j' »: « j'arrive » (I arrive).",'Two traps. With we, a stem ending in g keeps an e before the ending. And before a vowel or a silent h, the word for I shortens.',V.chips(['nous rang<b>e</b>ons',"<b>j'</b>arrive"]))];
 if(ex)out.push(tapEx(ex));return out};
T.fix('K:lapin2:g-er',{lesson:erLesson,walk:erWalk,cue:it=>{const o=erOf(it);return o?`Chop -er off the verb to find the stem, then add the ending for « ${o.p} ».`:'Chop -er off the verb, then add the ending for the person.'},
 why:[T.mc('How do you make the form for I of an -er verb?','Take off the e r, then add e',['Add o n s','Keep the e r'],'Chop off the e r to find the stem, then add the ending for the person. For I, it is e.'),
  T.mc('You say the forms for I, you (one person) and they of the verb to play. What do you notice?','They all sound the same',['They all sound different','Only the they form is said'],'Those endings are silent, so the forms sound the same. You choose the spelling by the person.'),
  T.mc('Why do we write an extra e in the we form of the verb to eat?','It keeps the g sound soft before o',['It makes the word longer','Every we form has it'],'Before o, a g would sound hard, so an e stays after it to keep it soft.')]});
})();
