/* Lapin's Grammar Café: Year 5 and Year 6 French (KS2 Languages: grammar basics, sentences, short writing by tiles).
   Its own hidden LK land 'lapin2' (progress keyed by skill id). Opens only after every Chats with Lapin step is mastered (mastery-gated ladder).
   English helper line is read by the English voice, then the French is read by the French voice (never English TTS on French). */
(function(){const K=LK,{rnd,pick,shuffle}=K;
const fr=t=>H.say(t,{lang:'fr'});
const L={id:'lapin2',name:"Lapin's Grammar Café",icon:'☕',what:'French grammar',hidden:true,row:'fre',covers:'French: KS2 Languages Year 5 and 6 grammar and writing',STEPS:[
 {id:'c1',name:'Le, la, les and un, une',y:5,yr:'KS2 Year 5',skills:['g-art','g-plu']},
 {id:'c2',name:'Être, avoir, aller',y:5,yr:'KS2 Year 5',skills:['g-etre','g-avoir','g-aller']},
 {id:'c3',name:'Describing words and saying not',y:5,yr:'KS2 Year 5',skills:['g-adj','g-neg']},
 {id:'c4',name:'Verbs in -er and the near future',y:6,yr:'KS2 Year 6',skills:['g-er','g-fut']},
 {id:'c5',name:'Mon, ma, mes and opinions',y:6,yr:'KS2 Year 6',skills:['g-poss','g-opin']},
 {id:'c6',name:'Build French sentences',y:6,yr:'KS2 Year 6',skills:['g-build']}],G:{}};
const NM={'g-art':'Articles','g-plu':'Plurals','g-etre':'Être (to be)','g-avoir':'Avoir (to have)','g-aller':'Aller (to go)','g-adj':'Adjective agreement','g-neg':'Ne … pas','g-er':'-er verbs','g-fut':'Near future','g-poss':'Mon, ma, mes','g-opin':'Opinions','g-build':'Sentence builder'};
L.SKN=id=>NM[id];
/* q(en, frSpeak, answer, wrongs) → question whose options say themselves in French */
const q=(en,speak,a,w,why,html)=>{const o=shuffle([a,...shuffle(w.filter(x=>x!==a)).slice(0,3)]);return{key:en+'|'+speak,say:en,speak,html:html||(speak?`<div class="ac-pic" style="font:700 34px Fredoka,sans-serif;color:#ffd0e4">« ${K.esc(speak)} »</div>`:''),opts:o.map(K.esc),ans:o.indexOf(a),wordy:true,fro:o,why:why||`C'est « ${a} ».`,selfSpeak:true,reshuffle:true,
 mount(box,answer){const me=this;let done=false;H.say(me.say).then(()=>{if(!done&&window.__lkQ===me&&me.speak)fr(me.speak)});K.ask(box,Object.assign({},me,{hear:null}),f=>{done=true;answer(f)});
  K.$$('.lk-opt',box).forEach((b,i)=>{const s=document.createElement('span');s.className='lk-say';s.textContent='🔊';s.addEventListener('click',e=>{e.stopPropagation();/* 30 Dec 2026: "What does this mean?" has English answers ("I am going to play."): they were read in the French voice */me.say==='What does this mean?'?H.say(me.fro[i]):fr(me.fro[i])},true);b.appendChild(s)})}}};
const NOUN=[['chat','m','cat'],['chien','m','dog'],['maison','f','house'],['pomme','f','apple'],['livre','m','book'],['table','f','table'],['cheval','m','horse'],['fleur','f','flower'],['jardin','m','garden'],['voiture','f','car'],['gâteau','m','cake'],['robe','f','dress'],['lapin','m','rabbit'],['plage','f','beach']];
const G=L.G;
/* audit 7 Dec 2026 (french-2): the clue shows the noun with its other little word, so she can tell its gender (the method), and the English voice reads only English */
G['g-art']=()=>{const [n,g,e]=pick(NOUN);const def=Math.random()<.5;const a=def?(g==='m'?'le':'la'):(g==='m'?'un':'une');const clue=def?(g==='m'?'un':'une'):(g==='m'?'le':'la');const ea=/^[aeiou]/.test(e)?'an':'a';const gw=g==='m'?'masculine':'feminine';
 return q(`Lapin knows "${def?ea+' '+e:'the '+e}". How do you say "${def?'the '+e:ea+' '+e}"?`,`${clue} ${n}`,a,def?['le','la','les']:['un','une','des'],`The French word for ${e} is ${gw}, so we use the ${gw} word for "${def?'the':ea}".`,`<div class="ac-pic" style="font:700 34px Fredoka,sans-serif;color:#ffd0e4">« ${K.esc(clue+' '+n)} » → « … ${K.esc(n)} »</div>`)};
const PL=[['le chat','les chats'],['la pomme','les pommes'],['le livre','les livres'],['la fleur','les fleurs'],['le cheval','les chevaux'],['le gâteau','les gâteaux'],['la maison','les maisons'],['le jardin','les jardins'],['la robe','les robes'],['le lapin','les lapins'],['la voiture','les voitures'],['le chien','les chiens'],['l\'oiseau','les oiseaux'],['le château','les châteaux'],['le journal','les journaux'],['la porte','les portes']];
G['g-plu']=()=>{const [s,p]=pick(PL);const stem=p.replace(/^les /,'');const n=s.replace(/^(le|la|l') ?/,'');return q(`What is the plural of ${s}?`,s,p,['les '+n,'la '+stem,'le '+stem,p.replace(/x$/,'s')],`More than one: the little word changes. ${/eau$/.test(n)?'A word ending in e a u adds an x':/al$/.test(n)?'This word ends in a l. That changes to a u x':'The noun adds an s that you cannot hear'}.`)};
const ETRE=[['je','suis'],['tu','es'],['il','est'],['elle','est'],['nous','sommes'],['vous','êtes'],['ils','sont'],['elles','sont']];
const AVOIR=[['j\'','ai'],['tu','as'],['il','a'],['elle','a'],['nous','avons'],['vous','avez'],['ils','ont'],['elles','ont']];
const ALLER=[['je','vais'],['tu','vas'],['il','va'],['elle','va'],['nous','allons'],['vous','allez'],['ils','vont'],['elles','vont']];
const conj=(T,verb,en)=>()=>{const [p,f]=pick(T);const all=[...new Set(T.map(x=>x[1]))];const ctx={etre:[['ici','here'],['à la maison','at home'],['dans le jardin','in the garden']],avoir:[['un chat','a cat'],['faim','hungry'],['sept ans','seven years old']],aller:[['à l\'école','to school'],['au parc','to the park'],['à la plage','to the beach']]}[verb];const [c,ce]=pick(ctx);
 /* the reason is read by the English voice: an English meaning, never French */
 const E={je:['I','am','have','go'],"j'":['I','am','have','go'],tu:['You','are','have','go'],il:['He','is','has','goes'],elle:['She','is','has','goes'],nous:['We','are','have','go'],vous:['You','are','have','go'],ils:['They','are','have','go'],elles:['They','are','have','go']}[p];
 /* audit 7 Dec 2026 (hear-13/14): the reason says the verb changes for each person and which meaning this form has, not only a translation */
 const s=E[0]==='I'?'I':E[0].toLowerCase(),pp=p==="j'"?'je':p,vn=verb==='etre'?'Être':verb==='avoir'?'Avoir':'Aller',mean=`${vn} changes for each person. The form that goes with ${pp} means "${s} ${verb==='etre'?E[1]:verb==='aller'?E[3]:E[2]}"`;
 const why=verb==='etre'?`${mean}: ${s} ${E[1]} ${ce}.`:verb==='aller'?`${mean}: ${s} ${E[3]} ${ce}.`:c==='un chat'?`${mean}: ${s} ${E[2]} a cat.`:c==='faim'?`${mean}. In French you "have" hunger, so "${s} ${E[2]} hunger" means ${s} ${E[1]} hungry.`:`${mean}. In French you "have" your years, so "${s} ${E[2]} seven years" means ${s} ${E[1]} seven years old.`;
 return q(`Which form of ${verb==='etre'?'être':verb} goes with ${p==="j'"?"j' (je)":p}? (${en})`,`${p}${p.endsWith("'")?'':' '}… ${c}`,f,all,why)};
G['g-etre']=conj(ETRE,'etre','to be');G['g-avoir']=conj(AVOIR,'avoir','to have');G['g-aller']=conj(ALLER,'aller','to go');
const ADJ=[['petit','petite','petits','petites','small'],['grand','grande','grands','grandes','big'],['noir','noire','noirs','noires','black'],['vert','verte','verts','vertes','green'],['joli','jolie','jolis','jolies','pretty'],['bleu','bleue','bleus','bleues','blue']];
/* audit 7 Dec 2026 (french-2): colours only with nouns that can really be that colour; the reason is English for the English voice */
const COLN={noir:['chat','chien','livre','table','voiture','robe','lapin'],vert:['pomme','livre','table','jardin','voiture','robe'],bleu:['livre','table','voiture','robe','fleur','maison']};
G['g-adj']=()=>{const A=pick(ADJ);const [n,g,e]=pick(NOUN.filter(x=>!['cheval','gâteau'].includes(x[0])&&(!COLN[A[0]]||COLN[A[0]].includes(x[0]))));const pl=Math.random()<.4;const idx=(g==='f'?1:0)+(pl?2:0);const art=pl?'les':(g==='m'?'le':'la');const noun=pl?n+'s':n;const a=A[idx];
 const eP=/(s|sh|ch|x)$/.test(e)?e+'es':e+'s';const E=pl?eP:e;return q(`Which word fits? ${pl?'The '+eP+' are':'The '+e+' is'} ${A[4]}.`,`${art} ${noun} est${pl?' … ':' '}…`.replace('est … …','sont …'),a,A.slice(0,4),`${E[0].toUpperCase()+E.slice(1)}: ${g==='f'?'feminine':'masculine'}, and ${pl?'more than one':'just one'}, so ${g==='f'&&pl?'add e and s':g==='f'?'add e':pl?'add s':'no ending is added'}.`,`<div class="ac-pic" style="font:700 34px Fredoka,sans-serif;color:#ffd0e4">« ${art} ${noun} ${pl?'sont':'est'} … »</div>`)};
const NEG=[['Je mange.','Je ne mange pas.'],['J\'aime le lait.','Je n\'aime pas le lait.'],['Il joue.','Il ne joue pas.'],['Nous dansons.','Nous ne dansons pas.'],['Elle chante.','Elle ne chante pas.'],['Tu nages.','Tu ne nages pas.'],['Je suis fatiguée.','Je ne suis pas fatiguée.'],['Il a un chien.','Il n\'a pas de chien.'],['Vous parlez.','Vous ne parlez pas.'],['Ils regardent la télé.','Ils ne regardent pas la télé.'],['C\'est grand.','Ce n\'est pas grand.'],['J\'habite ici.','Je n\'habite pas ici.']];
G['g-neg']=()=>{const [p,n]=pick(NEG);const v=n.split(' ');const w=[n.replace(/ne |n'/,'').replace(' pas',''),p.replace('.',' pas.'),'Pas '+p.charAt(0).toLowerCase()+p.slice(1),n.replace(' pas','')];const vw=/n'/.test(n),de=/pas de /.test(n);return q('How do you say NOT? Make this sentence negative, using both little words.',p,n,w,`The two little words for not wrap around the verb${vw?'. The verb starts with a vowel sound, so the first one shortens':''}${de?'. After not, the word for "a" changes too':''}.`)};
const ER=[['jouer','to play'],['danser','to dance'],['chanter','to sing'],['aimer','to like'],['parler','to speak'],['regarder','to watch'],['manger','to eat'],['nager','to swim'],['habiter','to live (in a place)'],['écouter','to listen']];
const END={je:'e',tu:'es',il:'e',elle:'e',nous:'ons',vous:'ez',ils:'ent',elles:'ent'};
const erF=(v,p)=>{const st=v.slice(0,-2);let e=END[p];if(p==='nous'&&/g$/.test(st))e='eons';return st+e};
/* audit 7 Dec 2026 (french-2): je becomes j' before a vowel or a silent h (j'habite); the question starts with a capital; the reason is English for the English voice */
const ERW={je:['I','e'],tu:['you (one person)','e s'],il:['he','e'],elle:['she','e'],nous:['we','o n s'],vous:['you (more than one, or polite)','e z'],ils:['they','e n t'],elles:['they','e n t']};
G['g-er']=()=>{const [v,en]=pick(ER);const p=pick(Object.keys(END));const a=erF(v,p);const pr=(p==='je'&&/^[aeéiouh]/.test(a))?"j'":p;const opts=[...new Set(Object.keys(END).map(x=>erF(v,x)))];const soft=p==='nous'&&/geons$/.test(a);
 return q(`This verb means ${en}. Which form goes with ${p}?`,v,a,opts.concat([v]),`For ${ERW[p][0]}, chop off the e r and add ${ERW[p][1]}.${soft?' The stem ends in g, so an e stays before o n s to keep the g soft.':''}${pr==="j'"?' The verb starts with a vowel sound, so the word for I shortens.':''}`,`<div class="ac-pic" style="font:700 34px Fredoka,sans-serif;color:#ffd0e4">« ${K.esc(pr)}${pr.endsWith("'")?'':' '}… » <span style="font-size:22px;color:#9fd8ff">(${K.esc(v)})</span></div>`)};
const FUT=[['Je vais jouer.','I am going to play.'],['Tu vas manger.','You are going to eat.'],['Il va nager.','He is going to swim.'],['Elle va danser.','She is going to dance.'],['Nous allons chanter.','We are going to sing.'],['Vous allez regarder.','You are going to watch.'],['Ils vont parler.','They are going to speak.'],['Je vais lire.','I am going to read.'],['Elle va dormir.','She is going to sleep.'],['Nous allons partir.','We are going to leave.'],['Tu vas écrire.','You are going to write.'],['Il va voyager.','He is going to travel.'],
 ['Je vais manger.','I am going to eat.'],['Elle va chanter.','She is going to sing.'],['Nous allons jouer.','We are going to play.'],['Vous allez danser.','You are going to dance.'],['Elles vont nager.','They are going to swim.'],['Tu vas lire.','You are going to read.'],['Il va dormir.','He is going to sleep.']];
/* audit 7 Dec 2026 (french-3): wrong options now test the form of aller (Ils va parler), and say who "you"/"they" is */
const FUTA={je:'vais',tu:'vas',il:'va',elle:'va',nous:'allons',vous:'allez',ils:'vont',elles:'vont'},FUTE={je:'suis',tu:'es',il:'est',elle:'est',nous:'sommes',vous:'êtes',ils:'sont',elles:'sont'};
const FUTS={je:'I am',tu:'You are',il:'He is',elle:'She is',nous:'We are',vous:'You are',ils:'They are',elles:'They are'},FUTWHO={tu:' (to one friend)',vous:' (to a group)',ils:' (about some boys)',elles:' (about some girls)'};
G['g-fut']=()=>{const [f,e]=pick(FUT);const ps=f.replace('.','').split(' ');const p=ps[0].toLowerCase(),v=ps[2];const op=x=>x.split(' going')[0];
 if(Math.random()<.5){const same=shuffle(FUT.filter(x=>x[0]!==f&&op(x[1])===op(e)).map(x=>x[1])).slice(0,2);const other=shuffle([...new Set(Object.values(FUTS))].filter(s=>s!==op(e)).map(s=>s+' going '+e.split(' going ')[1]));
  return q('What does this mean?',f,e,[...new Set([...same,...other])].filter(x=>x!==e).slice(0,3),`${ps[0]} ${ps[1]} means "${op(e).replace(/^(You|He|She|We|They)\b/,m=>m.toLowerCase())} going", and ${v} means "to ${e.split(' going to ')[1].replace('.','')}". Together: ${e}`)}
 return q(`How do you say${FUTWHO[p]||''}: ${e}`,'',f,[`${ps[0]} ${pick(Object.values(FUTA).filter(x=>x!==ps[1]))} ${v}.`,`${ps[0]} ${v} ${ps[1]}.`,Math.random()<.5?`${ps[0]} ${ps[1]}.`:`${ps[0]} ${FUTE[p]} ${v}.`],`${f} With ${p}, aller is ${ps[1]}, then the whole verb: ${v}.`)};
/* audit 7 Dec 2026 (french-3): the noun is shown with its le / la / les / l' (the clue the lesson teaches); more vowel-sound nouns (m* masculine, f* feminine) */
const POS=[['chat','m','le'],['maison','f','la'],['livres','p','les'],['chien','m','le'],['robe','f','la'],['chaussures','p','les'],['frère','m','le'],['sœur','f','la'],['parents','p','les'],['vélo','m','le'],['école','f*',"l'"],['amis','p','les'],
 ['ami','m*',"l'"],['oncle','m*',"l'"],['histoire','f*',"l'"],['sœurs','p','les'],['mère','f','la'],['père','m','le'],['tante','f','la']];
G['g-poss']=()=>{const [n,g,ar]=pick(POS);const a=g==='p'?'mes':g==='f'?'ma':'mon';const N=n[0].toUpperCase()+n.slice(1);
 const why=g==='f*'?`${N} is feminine, but it starts with a vowel${/^h/.test(n)?' sound (the h is silent)':''}, so it's mon ${n}.`:g==='m*'?`${N} is masculine and starts with a vowel, so it's mon ${n}.`:g==='p'?`Les ${n}: more than one, so it's mes ${n}.`:`${N} is ${g==='m'?'masculine':'feminine'} (${ar} ${n}), so it's ${a} ${n}.`;
 return q(`Which word means "my" before ${n}?`,`… ${n}`,a,['mon','ma','mes'],why,`<div class="ac-pic" style="font:700 34px Fredoka,sans-serif;color:#ffd0e4">« ${K.esc(ar+(ar.endsWith("'")?'':' ')+n)} » → « … ${K.esc(n)} »</div>`)};
const OP=[['J\'adore le chocolat.','I love chocolate.'],['Je n\'aime pas les araignées.','I don\'t like spiders.'],['J\'aime le football parce que c\'est amusant.','I like football because it\'s fun.'],['Je déteste la pluie.','I hate the rain.'],['Je préfère les chats.','I prefer cats.'],['C\'est génial !','It\'s great!'],['C\'est ennuyeux.','It\'s boring.'],['J\'aime lire parce que c\'est intéressant.','I like reading because it\'s interesting.'],['Je n\'aime pas le brocoli parce que c\'est dégoûtant.','I don\'t like broccoli because it\'s disgusting.'],['J\'aime bien la musique.','I quite like music.'],['C\'est difficile.','It\'s difficult.'],['J\'adore les chevaux !','I love horses!'],
 ['Je déteste le brocoli.','I hate broccoli.'],['Je préfère le chocolat.','I prefer chocolate.'],['J\'aime bien les chiens.','I quite like dogs.'],['C\'est amusant !','It\'s fun!'],['J\'adore la musique parce que c\'est amusant.','I love music because it\'s fun.']];
/* audit 7 Dec 2026 (french-3): wrong options start the same way where possible (two "I love ..." options), so the feeling word alone is not the answer */
const opOf=e=>/^It's/.test(e)?"It's":e.split(' ').slice(0,2).join(' ');
/* audit 7 Dec 2026 (hear-lines): the why glosses the key chunks instead of only repeating the answer */
const OPF=[["J'adore",'I love'],["Je n'aime pas","I don't like"],["J'aime bien",'I quite like'],["J'aime",'I like'],['Je déteste','I hate'],['Je préfère','I prefer']];
const OPD={'génial':'great','ennuyeux':'boring','difficile':'difficult','amusant':'fun','intéressant':'interesting','dégoûtant':'disgusting'};
const opWhy=(f,e)=>{const w=OPF.find(x=>f.startsWith(x[0]));const d=Object.keys(OPD).find(k=>f.includes(k));const p=[];
 if(w)p.push(`« ${w[0]} » means ${w[1]}`);else p.push(`« C'est » means it's`);
 if(/parce que/.test(f))p.push('« parce que » means because');
 if(d)p.push(`« ${d} » means ${OPD[d]}`);
 return `${p.slice(0,-1).join(', ')}${p.length>1?' and ':''}${p[p.length-1]}. So « ${f.replace(/\s*[.!]$/,'')} » means: ${e}`};
G['g-opin']=()=>{const [f,e]=pick(OP);const same=shuffle(OP.filter(x=>x[0]!==f&&opOf(x[1])===opOf(e)).map(x=>x[1])).slice(0,2);const rest=shuffle(OP.filter(x=>x[0]!==f&&!same.includes(x[1])).map(x=>x[1]));
 return q('What does this mean?',f,e,same.concat(rest).slice(0,3),opWhy(f,e))};
/* sentence builder: tap French word tiles in order (auto-marked writing) */
const SB=[['I have a black cat.','J\'ai un chat noir .'],['She is going to the beach.','Elle va à la plage .'],['We like apples.','Nous aimons les pommes .'],['My sister is small.','Ma sœur est petite .'],['I don\'t like the rain.','Je n\'aime pas la pluie .'],['The house is big.','La maison est grande .'],['He is going to play.','Il va jouer .'],['I live in England.','J\'habite en Angleterre .'],['My dog is brown.','Mon chien est marron .'],['They (the boys) are happy.','Ils sont contents .'],['I love horses.','J\'adore les chevaux .'],['You (one friend) are going to sing.','Tu vas chanter .']];
/* audit 7 Dec 2026 (hear-lines): the why gives the rule that builds each sentence, not only the sentence */
const SBW={'I have a black cat.':'In French the colour goes after the noun: chat noir, not noir chat.',
 'She is going to the beach.':'With elle (she), aller (to go) is va. Plage is feminine, so "to the beach" is à la plage.',
 'We like apples.':'With nous (we), aimer (to like) is aimons, and French needs les (the) before pommes.',
 'My sister is small.':'Sœur is feminine, so "my" is ma, and petit adds an e to agree: petite.',
 "I don't like the rain.":"Ne and pas go either side of the verb aime, and ne shortens to n' before a vowel.",
 'The house is big.':'Maison is feminine, so "the" is la, and grand adds an e to agree: grande.',
 'He is going to play.':'With il (he), aller (to go) is va, then the whole verb jouer (to play).',
 'I live in England.':"Habiter starts with a silent h, so je shortens to j'. England is a feminine country, so \"in\" is en.",
 'My dog is brown.':'Chien is masculine, so "my" is mon. Marron never changes its ending.',
 'They (the boys) are happy.':'Ils (they) goes with sont (are), and content adds an s for more than one: contents.',
 'I love horses.':"J'adore means I love. Cheval changes to chevaux when there is more than one.",
 'You (one friend) are going to sing.':'One friend is tu, and tu goes with vas (are going), then the whole verb chanter (to sing).'};
G['g-build']=()=>{const [e,f]=pick(SB);const seq=f.split(' ');const extra=shuffle(['le','une','est','sont','mes','vais','pas','très'].filter(x=>!seq.includes(x))).slice(0,2);
 return{key:'b|'+e,say:`Build it in French: ${e}`,speak:f.replace(' .','.'),selfSpeak:true,html:'',why:SBW[e]?`${SBW[e]} So: ${f.replace(' .','.')}`:`${f.replace(' .','.')}`,
  mount(box,answer){const me=this;H.say(me.say);let pos=0,first=true;const tiles=shuffle(seq.concat(extra));
   box.innerHTML=`<div class="lp-build" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:14px"><div id="lbS" style="min-height:70px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center;font:700 30px Fredoka;color:#ffd0e4"></div><div id="lbT" style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center"></div></div>`;
   const T=K.$('#lbT',box),Sx=K.$('#lbS',box);T.innerHTML=tiles.map((t,i)=>`<button class="lk-opt word" data-t="${i}" style="min-width:96px;min-height:80px;font-size:30px">${K.esc(t)}</button>`).join('');window.__ans=seq[0];window.__build=seq;
   K.$$('button',T).forEach(b=>b.onclick=()=>{const t=tiles[+b.dataset.t];if(t===seq[pos]){b.disabled=true;b.style.visibility='hidden';Sx.insertAdjacentHTML('beforeend',`<span>${K.esc(t)}</span>`);fr(t==='.'?'':t);pos++;window.__ans=seq[pos];if(pos===seq.length){H.right();fr(me.speak).then(()=>answer(first))}}
    else{first=false;H.wrong();b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);H.say('Not that word yet.')}})}}};
const NOTE=()=>`<p class="lede">Lapin's café opens once you have finished every chat with Lapin.</p>`;
const lapDone=()=>{const P=LK.LANDS.lapin;return !P||H.S.unlockAll||!!(LK.force&&LK.force.land==='lapin2')||/* 14 Dec: a grown-up's one tap from the dashboard */P.STEPS.every((_,i)=>LK.stepPassed?LK.stepPassed(P,i):P.STEPS[i].skills.every(id=>{const k=LK.sk('lapin',id);return !!(k.done||k.chk)}))};/* competency only (parent rule 6 Dec): every Lapin step passed, no later-day wait */
L.open=app=>{const open=lapDone();app.innerHTML=`<div class="lk"><div class="lk-row"><span style="font-size:90px">☕</span><div><h2>Lapin's Grammar Café</h2><p class="lede" style="margin:0">How French works: words that agree, verbs that change.</p></div></div>
 ${open?`<div style="margin:14px 0"><button class="lk-big" id="lcGo">☕ Carry on</button></div>${K.stepCards(L,id=>NM[id])}`:NOTE()}</div>`;H.say(open?"Bienvenue au café ! Welcome to Lapin's Grammar Café.":"Finish your chats with Lapin first, then the café opens.");if(!open)return;
 const cfg={G,chip:id=>NM[id],back:()=>L.open(app),endTitle:'Bravo !',endIcon:'☕',praise:['Très bien !','Bravo !','Super !','Parfait !'],praiseLang:'fr'};
 K.$('#lcGo').onclick=()=>K.round(app,L,K.curStep(L),cfg);K.$$('.lk-step',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(!K.stepOpen(L,i)){H.say('Finish the one before first!');return}K.round(app,L,i,cfg)})};
L.Y={};K.register(L);K.feed(L);window.__CAFE={L,lapDone};
})();
