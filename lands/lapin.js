
/* Chats with Lapin (French). Each topic: "meet the words" (hear a French word, tap the picture),
   then chats (Lapin asks, she picks the right reply, then says it aloud and can hear herself next to Lapin).
   No English benchmark before Year 3, so steps are tagged KS2 Year 3 and Year 4. */
(function(){
const K=LK,{rnd,pick,shuffle}=K;
const L={id:'lapin',name:'Chats with Lapin',icon:'🐰',what:'French',row:'fre',
 covers:'French: KS2 Languages (Year 3 to 4) listening, speaking, vocabulary',
 STEPS:[{id:'f1',name:'Bonjour, Lapin !',yr:'KS2 Year 3',y:3,skills:['w-hello','c-hello','w-num','c-num']},{id:'f2',name:'Colours and animals',yr:'KS2 Year 3',y:3,skills:['w-col','c-col','w-ani','c-ani']},
  {id:'frw',name:'Read and write',yr:'KS2 Year 3',y:3,skills:['r-words','e-words']},
  {id:'f3',name:'Family and food',yr:'KS2 Year 4',y:4,skills:['w-fam','c-fam','w-food','c-food']},{id:'f4',name:'Me and my body',yr:'KS2 Year 4',y:4,skills:['w-body','c-body','w-feel','c-feel']}]};
const TOPIC={words:'✏️ Read and write',hello:'👋 Hello and goodbye',num:'🔢 Numbers',col:'🎨 Colours',ani:'🐾 Animals',fam:'👪 Family',food:'🍓 Food',body:'🙂 My body',feel:'😀 Feelings'};
const NAME=id=>id==='r-words'?'Read French words':id==='e-words'?'Write French words':(id[0]==='w'?'Words: ':'Chat: ')+TOPIC[id.slice(2)].replace(/^\S+ /,'');
const fr=t=>H.say(t,{lang:'fr'});

/* ---------- words ---------- */
const NUMW=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'];
const COL=[['rouge','rouge','#ff4d5e'],['bleu','bleue','#3b8cff'],['jaune','jaune','#ffd43b'],['vert','verte','#40c057'],['rose','rose','#ff8cc6'],['orange','orange','#ff922b'],['violet','violette','#9c6bff'],['noir','noire','#222'],['blanc','blanche','#fff']];
const W={
 hello:[['bonjour','👋😀'],['au revoir','👋🚪'],['merci','🙏'],['oui','👍'],['non','🙅‍♀️'],['bonne nuit','🛌']],
 num:NUMW.slice(1).map((w,i)=>[w,`<b class="lp-n">${i+1}</b>`]),
 col:COL.map(c=>[c[0],`<i class="lp-sw" style="background:${c[2]}"></i>`]),
 ani:[['le chat','🐱'],['le chien','🐶'],['le lapin','🐇'],['le cheval','🐴'],['le poisson','🐟'],["l'oiseau",'🐦'],['la souris','🐭'],['la licorne','🦄'],['le cochon','🐷'],['la vache','🐮']],
 fam:[['maman','👩💗👧'],['papa','👨💗👧'],['mon frère','👧🤝👦'],['ma sœur','👧🤝👧'],['le bébé','👶'],['mamie','👵'],['papi','👴']],
 food:[['une pomme','🍎'],['une banane','🍌'],['une fraise','🍓'],['du pain','🍞'],['du fromage','🧀'],['un gâteau','🎂'],['une glace','🍦'],['du lait','🥛']],
 body:[['la tête','<span class="lp-head">🧒</span>'],['les yeux','👀'],['le nez','👃'],['la bouche','👄'],['les oreilles','👂👂'],['la main','✋'],['le pied','🦶'],['le bras','💪'],['la jambe','🦵']],
 feel:[['contente','😀'],['triste','😢'],['fatiguée','🥱'],['en colère','😠'],['malade','🤒']]};
const G={};
Object.keys(W).forEach(t=>{G['w-'+t]=()=>{const[w,p]=pick(W[t]);const o=shuffle([[w,p],...shuffle(W[t].filter(x=>x[0]!==w)).slice(0,3)]);
 return{say:t==='num'?'Listen to Lapin. Which number is it?':'Listen to Lapin. Which picture is it?',speak:w,html:`<div class="lp-ask"><span class="lp-bun">🐰</span><button class="lp-bub" id="lpRe">🔊 <i>« ${K.esc(w)} »</i></button></div>`,opts:o.map(x=>x[1]),ans:o.findIndex(x=>x[0]===w),why:'This is the one. Listen again.',yes:'Très bien !',frWord:w}}});

/* ---------- chats: [Lapin's line, picture clue, right reply, wrong replies] ---------- */
const age=()=>(H.S.age||4);
const C={
 hello:()=>pick([['Bonjour ! Comment tu t\'appelles ?','',`Je m'appelle ${H.S.childName||'{KID}'}.`,[`J'ai ${NUMW[age()]} ans.`,'Au revoir !']],
  ['Ça va ?','😀','Ça va bien, merci !',['Je m\'appelle Lapin.','Il est rouge.']],['Au revoir !','👋🚪','Au revoir, Lapin !',['Bonjour !','Oui, merci.']],['Tu veux une carotte ?','🥕','Oui, s\'il te plaît !',['Bonne nuit !','Je suis triste.']]]),
 num:()=>{if(Math.random()<.35)return['Tu as quel âge ?','🎂',`J'ai ${NUMW[age()]} ans.`,[`J'ai ${NUMW[age()>8?age()-2:age()+2]} ans.`,`Je m'appelle ${H.S.childName||'{KID}'}.`]];
  const n=rnd(2,10),f=pick(['🍎','⭐','🦄','🍓']);const fw={'🍎':'pommes','⭐':'étoiles','🦄':'licornes','🍓':'fraises'}[f];const w=shuffle([1,2,-1,-2].map(d=>n+d).filter(x=>x>=2&&x<=10)).slice(0,2);
  return[`Combien ${/^[aeiouéè]/.test(fw)?"d'":'de '}${fw} ?`,f.repeat(n),`${NUMW[n][0].toUpperCase()+NUMW[n].slice(1)} ${fw}.`,w.map(x=>`${NUMW[x][0].toUpperCase()+NUMW[x].slice(1)} ${fw}.`)]},
 col:()=>{const items=[['la fraise','🍓',0,'f'],['la banane','🍌',2,'f'],['la grenouille','🐸',3,'f'],['la mer','🌊',1,'f'],['le cochon','🐷',4,'m'],['la feuille','🍃',3,'f'],['le citron','🍋',2,'m'],['la licorne','🦄',8,'f',[4,6]],['le chat','🐈‍⬛',7,'m']];
  const[n,e,ci,g,no]=pick(items);const form=c=>g==='f'?c[1]:c[0];const pro=g==='f'?'Elle':'Il';const wrong=shuffle(COL.filter((c,i)=>i!==ci&&!(no||[]).includes(i))).slice(0,2);/* audit: the unicorn's mane is pink and purple, so those can't be 'wrong' */
  return[`De quelle couleur est ${n} ?`,e,`${pro} est ${form(COL[ci])}.`,wrong.map(c=>`${pro} est ${form(c)}.`)]},
 ani:()=>{const art={'le':'un','la':'une',"l'":'un'};const[w,e]=pick(W.ani);const sp=s=>{const m=s.match(/^(le |la |l')(.*)$/);return `C'est ${art[m[1].trim()]} ${m[2]}.`};const wr=shuffle(W.ani.filter(x=>x[0]!==w)).slice(0,2);
  return['Qu\'est-ce que c\'est ?',e,sp(w),wr.map(x=>sp(x[0]))]},
 fam:()=>{const[w,e]=pick(W.fam);const s=x=>`C'est ${x}.`;return['Qui est-ce ?',e,s(w),shuffle(W.fam.filter(x=>x[0]!==w)).slice(0,2).map(x=>s(x[0]))]},
 food:()=>{const[w,e]=pick(W.food);const s=x=>`Je voudrais ${x.replace(/^du /,'du ')}, s'il te plaît.`;return['Qu\'est-ce que tu veux ?','💭'+e,s(w),shuffle(W.food.filter(x=>x[0]!==w)).slice(0,2).map(x=>s(x[0]))]},
 body:()=>{const map={'la tête':'à la tête','les yeux':'aux yeux','le nez':'au nez','la bouche':'à la bouche','les oreilles':'aux oreilles','la main':'à la main','le pied':'au pied','le bras':'au bras','la jambe':'à la jambe'};
  const[w,e]=pick(W.body);const s=x=>`J'ai mal ${map[x]}.`;return['Où as-tu mal ?',e+'🩹',s(w),shuffle(W.body.filter(x=>x[0]!==w)).slice(0,2).map(x=>s(x[0]))]},
 feel:()=>{const[w,e]=pick(W.feel);const s=x=>`Je suis ${x}.`;return['Comment ça va ?',e,s(w),shuffle(W.feel.filter(x=>x[0]!==w)).slice(0,2).map(x=>s(x[0]))]}};
Object.keys(C).forEach(t=>{G['c-'+t]=()=>{const[q,clue,right,wrong]=C[t]();const o=shuffle([right,...wrong]);
 return{say:'Lapin asks you something. Which is the right answer?',speak:q,html:`<div class="lp-ask"><span class="lp-bun">🐰</span><button class="lp-bub" id="lpRe">🔊 <i>« ${K.esc(q)} »</i></button>${clue?`<span class="lp-clue">${clue}</span>`:''}</div>`,
  mount:(box,answer)=>chatMount(box,o,o.indexOf(right),right,answer),why:'',frWord:q}}});

/* reply cards (each has its own 🔊), then "say it out loud" with record and play back */
let REC=null;
function chatMount(box,o,ans,right,answer){box.innerHTML=o.map((r,i)=>`<button class="lk-opt word lp-rep" data-i="${i}" style="position:relative"><span class="lk-say" data-h="${i}">🔊</span><i>« ${K.esc(r)} »</i></button>`).join('');
 window.__ans=ans;let first=true,lock=false;
 K.$$('.lk-say',box).forEach(h=>h.addEventListener('click',e=>{e.stopPropagation();fr(o[+h.dataset.h])},true));
 K.$$('.lp-rep',box).forEach(b=>b.onclick=async e=>{if(e.target.closest('.lk-say')||lock||b.disabled)return;const i=+b.dataset.i;
  if(i!==ans){b.classList.add('no');b.disabled=true;H.wrong();first=false;H.say('Not quite. Listen again.');return}
  lock=true;b.classList.add('yes');H.right();K.$$('.lp-rep',box).forEach(x=>{if(x!==b)x.classList.add('gone')});await fr(right);
  sayIt(box,right,()=>answer(first))})}
function sayIt(box,line,next){const can=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
 const p=document.createElement('div');p.className='lp-mic';p.innerHTML=`<div class="lp-line">Your turn! Say: <i>« ${K.esc(line)} »</i></div><div class="lk-row">${can?'<button class="lp-rec" id="lpRec">🎤</button><button class="lk-pill" id="lpPlay" disabled>▶️ Hear me and Lapin</button>':'<span style="font-size:20px">🗣️ Say it out loud to Lapin!</span>'}<button class="lk-pill on" id="lpNext">Next ➡️</button></div>`;
 box.appendChild(p);H.say('Your turn! Say it out loud.');let url=null;
 const nx=()=>{window.__next=null;if(url)URL.revokeObjectURL(url);next()};window.__next=nx;K.$('#lpNext').onclick=nx;
 if(!can)return;
 K.$('#lpRec').onclick=async()=>{const b=K.$('#lpRec');try{H.stop&&H.stop();const s=REC||(REC=await navigator.mediaDevices.getUserMedia({audio:true}));const mr=new MediaRecorder(s);const ch=[];mr.ondataavailable=e=>ch.push(e.data);
  mr.onstop=()=>{url=URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/mp4'}));b.classList.remove('on');b.textContent='🎤';K.$('#lpPlay').disabled=false};
  b.classList.add('on');b.textContent='⏺️';mr.start();setTimeout(()=>mr.state==='recording'&&mr.stop(),3500)}
  catch(e){b.replaceWith(Object.assign(document.createElement('span'),{textContent:'🗣️ Say it out loud to Lapin!',style:'font-size:20px'}))}};
 K.$('#lpPlay').onclick=async()=>{if(!url)return;const a=new Audio(url);await new Promise(r=>{a.onended=r;a.onerror=r;a.play().catch(r)});await K.wait(300);await fr(line)}}

/* ---------- Year 3 read and write (6 Dec 2026): read a written French word and pick its picture (no sound, so she must read it);
   then write a word: see the picture, build the French word from letter tiles. */
const RW_POOL=['hello','num','col','ani'].flatMap(t=>W[t].map(x=>[x[0],x[1],t]));
G['r-words']=()=>{const[w,p,t]=pick(RW_POOL);const o=shuffle([[w,p],...shuffle(W[t].filter(x=>x[0]!==w)).slice(0,3)]);
 return{say:t==='num'?'Read the French word. Which number is it?':'Read the French word. Which picture is it?',html:`<div class="lp-ask"><span class="lp-bun">🐰</span><span class="lp-bub lp-read">${K.esc(w)}</span></div>`,opts:o.map(x=>x[1]),ans:o.findIndex(x=>x[0]===w),why:'This is the one. Read it again slowly, sound by sound.',yes:'Très bien !',key:'r'+w}};
const SPELL=[['bonjour','👋😀',''],['merci','🙏',''],['oui','👍',''],['non','🙅‍♀️',''],['deux','<b class="lp-n">2</b>',''],['trois','<b class="lp-n">3</b>',''],['quatre','<b class="lp-n">4</b>',''],['cinq','<b class="lp-n">5</b>',''],['six','<b class="lp-n">6</b>',''],['sept','<b class="lp-n">7</b>',''],['huit','<b class="lp-n">8</b>',''],['dix','<b class="lp-n">10</b>',''],['rouge','<i class="lp-sw" style="background:#ff4d5e"></i>',''],['bleu','<i class="lp-sw" style="background:#3b8cff"></i>',''],['jaune','<i class="lp-sw" style="background:#ffd43b"></i>',''],['vert','<i class="lp-sw" style="background:#40c057"></i>',''],['noir','<i class="lp-sw" style="background:#222"></i>',''],['chat','🐱','le'],['chien','🐶','le'],['lapin','🐇','le'],['cheval','🐴','le'],['poisson','🐟','le'],['vache','🐮','la'],['cochon','🐷','le'],['souris','🐭','la']];
G['e-words']=()=>{const[w,p,art]=pick(SPELL);const ls=[...w],extra=shuffle([...'aeioustrnlcp'].filter(c=>!w.includes(c))).slice(0,2);
 return{say:`Write it in French! ${art?'Build the word after '+art+'.':'Build the word.'}`,speak:(art?art+' ':'')+w,html:`<div class="lp-ask"><span style="font-size:90px;line-height:1">${p}</span><button class="lp-bub" id="lpRe">🔊 <i>${art?art+' …':'…'}</i></button></div>`,key:'e'+w,why:`It is spelled ${ls.join(', ')}.`,
  mount:(box,answer)=>{let pos=0,first=true;const tiles=shuffle(ls.concat(extra));window.__ans=-1;
   box.innerHTML=`<div class="lp-spell">${art?`<span class="lp-art">${art}</span>`:''}${ls.map((_,i)=>`<span class="lp-slot" id="lps${i}"></span>`).join('')}</div><div class="lp-tiles">${tiles.map((c,i)=>`<button class="lk-opt word lp-tile" data-i="${i}">${c}</button>`).join('')}</div>`;
   const setAns=()=>{const bs=K.$$('.lp-tile',box);window.__tile=bs.findIndex(b=>!b.disabled&&tiles[+b.dataset.i]===ls[pos]);window.__next=()=>{const t=K.$$('.lp-tile',box)[window.__tile];t&&t.click()}};setAns();
   K.$$('.lp-tile',box).forEach(b=>b.onclick=()=>{if(b.disabled||pos>=ls.length)return;const c=tiles[+b.dataset.i];
    if(c===ls[pos]){K.$('#lps'+pos,box).textContent=c;b.disabled=true;b.classList.add('gone');pos++;if(pos>=ls.length){window.__tile=-1;window.__next=null;H.right();fr(w);answer(first)}else setAns()}
    else{b.classList.add('no');setTimeout(()=>{b.className='lk-opt word lp-tile'},400);H.wrong();first=false;const g=K.$$('.lp-tile',box)[window.__tile];g&&g.classList.add('glow')}})}}};

/* plan: words first for each topic; a topic's chats join once its words are passed (PROVE, core/util.js). Topics take turns, so the same kind of question never comes three times running (29 Dec) */
function plan(si){const step=L.STEPS[si];if(step.id==='frw')return K.plan(L.id,step.skills,6);const out=[];const topics=[...new Set(step.skills.map(id=>id.slice(2)))];
 const due=L.STEPS.flatMap(s=>s.skills).filter(id=>K.checkDue(L.id,id)).sort((a,b)=>(K.sk(L.id,b).chk.weak||0)-(K.sk(L.id,a).chk.weak||0));due.slice(0,1).forEach(id=>{for(let i=0;i<3;i++)out.push({id,check:true})});
 const passed=t=>{const s=K.sk(L.id,'w-'+t);return s.done||!!s.chk};
 const per=topics.map(t=>{const w='w-'+t,c='c-'+t,q=[];if(!passed(t))q.push({id:w},{id:w},{id:w});else{if(!K.skPassed(L.id,c))q.push({id:c},{id:c},{id:c});else if(!K.sk(L.id,c).done)q.push({id:c});if(!K.sk(L.id,w).done)q.push({id:w})}return q});
 for(let i=0;i<3;i++)per.forEach(q=>q[i]&&out.push(q[i]));
 if(out.length<5)topics.forEach(t=>out.push({id:'c-'+t}));return out.slice(0,6).map(x=>({check:false,...x}))}

const css=`.lp-ask{display:flex;align-items:center;gap:18px;justify-content:center}.lp-bun{font-size:110px;line-height:1}
.lk .lp-bub{position:relative;background:#fff7e0;color:#2a2160;border:none;border-radius:28px;padding:16px 24px;font:700 32px Fredoka,sans-serif;cursor:pointer}.lp-bub i{font-style:normal}
.lp-bub:before{content:'';position:absolute;left:-20px;top:30px;border:12px solid transparent;border-right:20px solid #fff7e0}
.lp-clue{font-size:70px;max-width:330px;line-height:1.05;text-align:center}
.lp-rep{min-width:280px;max-width:420px;font:700 26px Fredoka,sans-serif!important;color:#ffd0e4;padding:22px 20px 18px}.lp-rep i{font-style:normal}
.lp-head{display:inline-block;border:5px dashed #ffe48a;border-radius:50%;padding:4px 8px;line-height:1}.lp-n{font:800 70px 'Baloo 2',sans-serif;color:#ffe48a}.lp-sw{display:block;width:90px;height:90px;border-radius:50%;border:4px solid #fff7e0}
.lp-mic{width:100%;margin-top:16px;display:flex;flex-direction:column;align-items:center;gap:12px}.lp-line{font-size:24px}.lp-line i{font-style:normal;color:#ffd0e4;font-weight:700}
.lp-rec{width:84px;height:84px;border-radius:50%;border:none;background:radial-gradient(circle at 50% 40%,#ff9cc6,#ff5fa2 75%);font-size:40px;box-shadow:0 0 24px rgba(255,95,162,.6)}.lp-rec.on{animation:lprec 1s infinite alternate}@keyframes lprec{to{box-shadow:0 0 50px #ff5fa2}}
.lp-read{font-size:44px!important;cursor:default}.lp-spell{display:flex;gap:6px;justify-content:center;align-items:center;margin-bottom:12px}.lp-art{font:800 38px 'Baloo 2',sans-serif;color:#ffd0e4;margin-right:10px}.lp-slot{width:52px;height:62px;border-bottom:5px solid #ffe48a;font:800 42px 'Baloo 2',sans-serif;color:#fff7e0;display:grid;place-items:center}.lp-tiles{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.lk .lp-tile{min-width:76px;min-height:76px;font-size:40px;padding:4px}
.lp-topics{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:12px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const cfg=app=>({G,chip:NAME,back:()=>L.open(app),endTitle:'Bravo !',endIcon:'🐰',praise:['Très bien !','Bravo !','Super !','Parfait !'],praiseLang:'fr',afterWrong:q=>q.speak?fr(q.speak):null,onEnd:()=>fr('Bravo ! À bientôt !')});
/* French audio for each question: Lapin speaks after the English helper line */
/* audit 5 Dec: English helper line first, THEN Lapin's French (the old 1.4 s timer cut the English off, and overlapped with the Claude voice). The mount reads `this`, so a reshuffled retry shows its own order. */
const G2={};Object.keys(G).forEach(k=>{G2[k]=()=>{const q=G[k]();const m=q.mount;q.selfSpeak=true;q.reshuffle=!m;q.mount=function(box,answer){const me=this;let done=false;H.say(me.say).then(()=>{if(!done&&window.__lkQ===me)fr(me.speak)});const re=K.$('#lpRe');if(re)re.onclick=()=>fr(me.speak);
  const ans=f=>{done=true;answer(f)};if(m)m.call(me,box,ans);else K.ask(box,me,ans)};return q}});
L.open=app=>{const ci=K.curStep(L);
 app.innerHTML=`<div class="lk"><div class="lk-row"><span style="font-size:96px">🐰</span><div><h2>Chats with Lapin</h2><p class="lede" style="margin:0">Lapin only speaks French. Can you understand?</p></div></div>
 <div style="margin:14px 0"><button class="lk-big" id="lpGo">💬 Chat with Lapin</button>${window.__CAFE?` <button class="lk-pill" id="lpCafe">☕ Grammar Café${window.__CAFE.lapDone()?'':' 🔒'}</button>`:''}</div>${K.stepCards(L,NAME)}</div>`;
 const cafe=K.$('#lpCafe');if(cafe)cafe.onclick=()=>{H.stop();app.innerHTML='';LK.LANDS.lapin2.open(app)};
 K.$('#lpGo').onclick=()=>K.round(app,L,ci,{...cfg(app),G:G2},plan(ci));
 K.$$('.lk-step',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(!K.stepOpen(L,i)){H.say('Finish the one before first!');return}K.round(app,L,i,{...cfg(app),G:G2},plan(i))});
 H.say('Lapin is waiting to chat with you!').then(()=>fr('Bonjour {KID} !'))};
L.G=G2;L.SKN=NAME;L.plan=plan;L.canAsk=id=>id[0]!=='c'||!L.STEPS.some(s=>s.skills.includes('w-'+id.slice(2)))||K.skPassed(L.id,'w-'+id.slice(2));/* a topic's chats wait for its words */
L.demo=(app,id)=>K.round(app,L,0,{...cfg(app),G:G2},[{id,check:false}]);
K.register(L);K.feed(L);
})();

