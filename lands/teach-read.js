/* Lessons and walk-throughs for the Reading Rainbow Road stages (RSTG in lands/reading.js, Little Wandle order). Keys R:<stage index>.
   Words: tap each sound, push the sounds together (blend), then find the picture.
   Tricky words: most of the word sounds out; learn the tricky bit by heart (notes shared with teach-eng.js as TEACH.trick).
   Sentences: read one word at a time, say it smoothly, then check the picture.
   Tiny, playful beats for a four-year-old. Example words avoid the RP long-a words (bath, grass, path). */
(function(){
if(typeof RSTG==='undefined')return;
const T=TEACH,V=T.v,b=T.b,rv=T.rv,strip=T.strip,esc=T.esc;
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const an=w=>/^[aeiou]/i.test(w)?'an':'a';
const ph=g=>typeof phText==='function'?phText(g):((typeof PH0!=='undefined'&&PH0[g])||g);
const emo=w=>(typeof EMO!=='undefined'&&EMO[w])||'';
const stone=(t,on)=>`<span class="tv-chip" style="min-width:52px;border-radius:50%;padding:10px 14px;font-size:34px;${on?'background:#ffe48a;color:#2b2350':''}">${esc(t)}</span>`;
const row=a=>`<div class="tv-row">${a.join('')}</div>`;

/* the sounds of one word item, as the stepping stones show them */
const parts=(s,it)=>{const ch=it.c?it.c.map(z=>z.split('=')):null;
 const gs=ch?ch.map(z=>z[0]):RSTG[s].split&&typeof gsplitE==='function'?gsplitE(it.w):typeof gsplit==='function'?gsplit(it.w):[...it.w];const SS=PHA.stage(it,gs);
 return gs.map((g,i)=>({show:g==='_e'?'e':g.replace(/_e$/,''),say:SS[i],split:g.includes('_'),silent:g==='_e'||(ch&&ch[i].length>1&&ch[i][1]===''),custom:!!(ch&&ch[i].length>1)}))};

const wordWalk=s=>it=>{const P=parts(s,it),w=it.w,said=P.filter(p=>p.say).map(p=>p.say);const out=[];
 const isParts=it.c&&/^(y2end|y3pre)$/.test(RSTG[s].id),quietN=P.length-said.length;
 out.push(b(isParts?`Tap each part: ${P.length} parts.`:`Tap each sound: ${said.length} sound${said.length===1?'':'s'}.`+(quietN?` ${quietN===1?'One stone is':quietN+' stones are'} quiet.`:''),row(P.map(p=>stone(p.show))),{say:isParts?`Say each part. ${said.join(', ')}.`:`Say each sound. ${said.join(', ')}.`}));
 const multi=P.filter(p=>p.show.length>1&&!p.split&&!it.c);
 if(P.some(p=>p.split))out.push(b(`The e at the end is quiet. It jumps back and makes the ${P.find(p=>p.split).show} say its name: ${P.find(p=>p.split).say}.`,row(P.map(p=>stone(p.show,p.split||p.silent))),{say:`The e at the end makes no sound. It makes the ${P.find(p=>p.split).show} say ${P.find(p=>p.split).say}.`}));
 else if(it.c&&/^(y2end|y3pre)$/.test(RSTG[s].id))out.push(b(`Find the root word, then the extra part: ${P.map(p=>p.show).join(' + ')}.`,row(P.map((p,i)=>stone(p.show,i===P.findIndex(q=>q.show.length>2))))));
 else if(it.c){const big=P.filter(p=>p.show.length>1&&!p.silent&&(p.custom||(typeof PH0!=='undefined'&&PH0[p.show]))),quiet=P.filter(p=>p.silent);if(big.length||quiet.length)out.push(b((big.length?`Look for the sneaky chunks: ${big.map(p=>p.show).join(', ')}.`:'')+(quiet.length?` The ${quiet.map(p=>p.show).join(' and ')} at the end is quiet.`:''),row(P.map(p=>stone(p.show,p.show.length>1||p.silent))),{say:`${big.map(p=>p.show.split('').join(' ')+' says '+p.say).join('. ')}.${quiet.length?' The '+quiet.map(p=>p.show).join(' and ')+' is quiet.':''}`}))}
 else if(multi.length)out.push(b(`${multi.map(p=>p.show).join(' and ')}: ${multi.length>1?'each is':''} two letters, one sound!`.replace(':  two',': two'),row(P.map(p=>stone(p.show,p.show.length>1))),{say:multi.map(p=>`${p.show.split('').join(' ')} makes one sound, ${p.say}.`).join(' ')}));
 out.push(b('Now push the sounds together, faster and faster.',`<div class="tv-big">${P.map(p=>esc(p.show)).join(' · ')} → ?</div>`,{say:`${said.join(', ')}. Faster! ${said.join(' ')}.`}));
 const ch=sh([w,...(it.d||[]).slice(0,2)]);
 out.push({text:'Which picture is it?',say:`${said.join(' ')}. Which picture is it?`,html:'',tap:{opts:ch.map(x=>emo(x)||esc(x)),ans:ch.indexOf(w),no:'Say the sounds again, then push them together.'}});
 out.push(rv(`${P.map(p=>p.show).join('-')}… ${w}!`,`<div class="tv-big">${emo(w)} ${esc(w)}</div>`,{say:`${said.join(', ')}. ${w}!`}));
 return out};

const TK=()=>T.trick||{};
const trickyWalk=s=>it=>{const w=it.w,d=TK()[w]||TK()[w.toLowerCase()];const pool=RSTG[s].items.map(x=>x.w).filter(x=>x!==w);const others=sh(pool.filter(x=>Math.abs(x.length-w.length)<=1)).concat(sh(pool)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,2);
 const tl=m=>`<div class="tv-row">${[...w].map((c,i)=>`<span class="tv-chip" style="min-width:40px;font-size:36px;${m.some(([a,e])=>i>=a&&i<e)?'background:#ffe48a;color:#2b2350':''}">${esc(c)}</span>`).join('')}</div>`;
 const out=[b(`${w}. Some of this word sounds out. Look for the tricky bit.`,tl([]),{say:`${w}. Some of this word sounds out. Let's find the tricky bit.`})];
 out.push(d?b(`The tricky bit: ${d.note}`,tl(d.m)):b('This word does not sound out the usual way. Look at the whole word and say it.',tl([])));
 const op=sh([w,...others]);out.push({text:`Find ${w}.`,say:`Can you find the word ${w}?`,html:'',tap:{opts:op.map(esc),ans:op.indexOf(w),no:'Look at the tricky bit again.'}});
 out.push(rv(`${w}! Look at the whole word, and remember the tricky bit.`,`<div class="tv-big">${esc(w)}</div>`));
 return out};

const isT=w=>typeof isTricky==='function'?isTricky(w):false;
const sentWalk=s=>it=>{const ws=it.s.split(/\s+/),whole=RSTG[s].whole;const a=it.a,bb=it.b;
 const out=[b('Read it one word at a time. Point to each word.',row(ws.map(x=>`<span class="tv-chip" style="font-size:30px;${isT(x)?'border:3px solid #ff8fc0':''}">${esc(x)}</span>`)),{say:ws.join('. ')})];
 if(!whole){const key=ws.map(x=>x.toLowerCase().replace(/[^a-z]/g,'')).find(x=>x===a)||ws.map(x=>x.toLowerCase().replace(/[^a-z]/g,'')).find(x=>x.length>=3&&!isT(x));
  if(key&&typeof gsplit==='function'){const g=gsplit(key);out.push(b(`Sound out ${key}: ${g.join('-')}. ${key}!`,row(g.map(x=>stone(x))),{say:`${PHA.from(key,g).filter(Boolean).join(', ')}. ${key}!`}))}
  if(ws.some(isT))out.push(b('The words with pink edges are tricky words. We know them by heart.',row(ws.map(x=>`<span class="tv-chip" style="font-size:30px;${isT(x)?'border:3px solid #ff8fc0':''}">${esc(x)}</span>`))))}
 out.push(b('Now read it smoothly, like talking.',`<div class="tv-eq" style="font-size:30px">${esc(it.s)}</div>`,{say:it.s}));
 out.push({text:'Look at the picture. Does it match the words?',say:'Look at the picture. Does it match the words?',html:`<div class="tv-big">${emo(bb)} ${emo(a)}</div>`,tap:{opts:['yes','no'],ans:it.yes?0:1,no:'Read the words again, then look carefully.'}});
 out.push(rv(it.yes?`yes: the picture matches. ${it.s}`:`no: the words say ${it.s} But the picture shows the ${a} ${it.rel} the ${bb}.`));
 return out};

/* ---------- stage intros ---------- */
const IN={
 p2a:['Every letter makes a sound. Say each sound, then push them together. That is blending!',b('c, a, t… cat!',row(['c','a','t'].map(x=>stone(x))),{say:'⟦k⟧, ⟦a⟧, ⟦t⟧. Push them together: cat!'})],
 p2b:['Some sounds need two letters. Two letters, one sound!',b('sh, i, p… ship! s and h make sh.',row(['sh','i','p'].map(x=>stone(x,x==='sh'))),{say:'⟦sh⟧, ⟦i⟧, ⟦p⟧. ship! s and h together say ⟦sh⟧.'})],
 p3:['Some sounds are long. Two or three letters make one long sound.',b('r, ai, n… rain! a and i make ay.',row(['r','ai','n'].map(x=>stone(x,x==='ai'))),{say:'⟦r⟧, ⟦ai⟧, ⟦n⟧. rain!'})],
 p4:['Some words have two sounds side by side at the start or end. Say them both!',b('f, r, o, g… frog! Don\'t forget the r.',row(['f','r','o','g'].map(x=>stone(x,x==='f'||x==='r'))),{say:'⟦f⟧, ⟦r⟧, ⟦o⟧, ⟦g⟧. frog!'})],
 p5:['More two-letter sounds! ou, ie, ea, oy, ir and friends.',b('c, l, ou, d… cloud! o and u say ow.',row(['c','l','ou','d'].map(x=>stone(x,x==='ou'))),{say:'⟦k⟧, ⟦l⟧, ⟦ow⟧, ⟦d⟧. cloud!'})],
 split:['Magic e! The e at the end is quiet. It jumps back over one letter and makes the vowel say its name.',b('c, a-e, k… cake! The a says ay.',row(['c','a','k','e'].map(x=>stone(x,x==='a'||x==='e'))),{say:'⟦k⟧, ⟦ai⟧, ⟦k⟧. cake! The magic e makes the a say ⟦ai⟧.'})],
 y2end:['Long words have a root word and an ending. Read the root, then the ending.',b('run + ning… running!',row(['run','ning'].map(x=>stone(x))),{say:'run, ning. running!'})],
 y2alt:['Some sounds have sneaky spellings. kn says n, wr says r, ph says f.',b('kn, i-e, f… knife! The k is quiet.',row(['kn','i','f','e'].map(x=>stone(x,x==='kn'))),{say:'⟦n⟧, ⟦igh⟧, ⟦f⟧. knife! The k is quiet.'})],
 y3pre:['Split long words into parts: a beginning, a root word, an ending.',b('un + hap + py… unhappy!',row(['un','hap','py'].map(x=>stone(x))),{say:'un, hap, pee. unhappy!'})],
 tricky:['Tricky words have a tricky bit. We sound out what we can, and learn the tricky bit by heart.',b('the: th, then the e says uh.',row(['th','e'].map(x=>stone(x,x==='e'))),{say:'the. ⟦dh⟧, then the e says ⟦er⟧. That is the tricky bit.'})],
 sent:['Read a sentence one word at a time. Then read it smoothly and check the picture.',b('A cat is on a bed. 🐱🛏️',`<div class="tv-eq" style="font-size:30px">A cat is on a bed.</div>`)]};
const WHY={
 word:[['What do you do after you say each sound?','Push the sounds together',['Say them backwards','Stop and guess'],'Blending: c, a, t… cat!'],['How do you read a new word?','Say each sound, then blend',['Look at the picture only','Guess from the first letter'],'Every sound matters. Then push them together.']],
 p2b:[['How many sounds do s and h make together?','one: sh',['two','none'],'Two letters, one sound: sh.']],
 p3:[['In rain, what do a and i say together?','ay',['a','i'],'ai is one long sound: ay.']],
 p4:[['In frog, which two sounds sit side by side?','f and r',['o and g','r and o'],'f, r: say them both. f-r-o-g.']],
 p5:[['In cloud, what do o and u say together?','ow',['oo','o'],'ou says ow, like in cloud and out.']],
 split:[['What does the magic e do?','It makes the vowel say its name',['It says e very loudly','Nothing at all'],'In cake, the e is quiet but makes the a say ay.']],
 y2end:[['How do you read running?','Read run, then ning',['Read it backwards','Guess it'],'Spot the root word first: run + ning.']],
 y2alt:[['In knife, which letter is quiet?','k',['n','f'],'kn says n. The k is silent.']],
 y3pre:[['What does un mean in unhappy?','not',['very','again'],'unhappy means not happy.']],
 tricky:[['What is a tricky word?','A word with a bit you cannot sound out',['A very long word','A word with no letters'],'In the, the e says uh: that is the tricky bit.'],['How do we learn a tricky word?','Find the tricky bit and remember it',['Skip it','Read only the first letter'],'Look at the whole word and spot the tricky bit.']],
 sent:[['How do you read a sentence?','One word at a time, then all together',['All at once, fast','Only the first word'],'Point to each word, then read it smoothly.'],['Why do we check the picture?','To make sure the words make sense',['To count the colours','To skip reading'],'Reading is about meaning. Does the picture match the words?']]};

RSTG.forEach((g,s)=>{const key=`R:${s}`;const kind=g.kind,tid=kind==='tricky'?'tricky':kind==='sent'?'sent':g.id;
 const walk=kind==='word'?wordWalk(s):kind==='tricky'?trickyWalk(s):sentWalk(s);
 const intro=(IN[tid]||IN[kind==='word'?'p2a':tid]||[]).map(x=>typeof x==='string'?b(x):x);
 const ok=x=>x&&g.items.includes(x);
 const lesson=ex=>{const it=ok(ex)?ex:g.items[Math.floor(Math.random()*g.items.length)];let w=[];try{w=walk(it)}catch(e){}return intro.concat(w)};
 const why=T.mcs((kind==='word'?(WHY[g.id]||[]).concat(WHY.word):WHY[tid]).slice(0,3));
 T.add(key,{y:g.yr==='Reception'?0:g.yr==='Year 1'?1:g.yr==='Year 2'?2:3,lesson,walk,why,cue:kind==='word'?'Say each sound, then push them together.':kind==='tricky'?'Look for the tricky bit.':'Read one word at a time.'})});
/* lets the "Show me how" button find the reading stage she is on */
if(!window.__readKey)window.__readKey=()=>{try{return R&&R.w==='rea'&&R.kind!=='story'&&typeof R.s==='number'?`R:${R.s}`:null}catch(e){return null}};
})();
