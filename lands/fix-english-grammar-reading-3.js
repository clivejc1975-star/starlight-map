/* audit 7 Dec 2026: fixes for the units in packet english-grammar-reading-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Reading stages R:3 to R:15 (RSTG in lands/reading.js). Every lesson: a worked example on a word or sentence that is not her question,
   then a TAP on a different item she works out herself. Walks are about THIS item and stop one step short until the reveal.
   Cues (hint strip) are one method reminder for THIS item, never the word itself. Sounds come from the app's own sound table (phText),
   so lessons say each sound exactly as the game's stepping stones do (a grown-up can tune them on the Sounds page). */
(function(){const T=TEACH;if(typeof RSTG==='undefined')return;
const b=T.b,rv=T.rv,esc=T.esc;
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const ph=g=>typeof phText==='function'?phText(g):((typeof PH0!=='undefined'&&PH0[g])||g);
const EX={coin:'🪙',plug:'🔌',meat:'🍖',wave:'🌊',shopping:'🛍️',knot:'🪢',cloudy:'☁️',bird:'🐦',house:'🏠'};
const emo=w=>(typeof EMO!=='undefined'&&EMO[w])||EX[w]||'';
const an=w=>/^[aeiou]/i.test(w)?'an':'a';
/* letter names, for speech: a lone "a" is read as "uh" by a UK voice, so letters are spoken by name */
const LN={a:'ay',b:'bee',c:'see',d:'dee',e:'ee',f:'ef',g:'jee',h:'aitch',i:'eye',j:'jay',k:'kay',l:'el',m:'em',n:'en',o:'oh',p:'pee',q:'queue',r:'ar',s:'ess',t:'tee',u:'you',v:'vee',w:'double you',x:'ex',y:'why',z:'zed'};
const lsay=g=>{const a=[...g.toLowerCase()].map(c=>LN[c]||c);return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]};
const stone=(t,on)=>`<span class="tv-chip" style="min-width:52px;border-radius:50%;padding:10px 14px;font-size:34px;${on?'background:#ffe48a;color:#2b2350':''}">${esc(t)}</span>`;
const row=a=>`<div class="tv-row">${a.join('')}</div>`;
const big=h=>`<div class="tv-big">${h}</div>`;
const S=id=>RSTG.findIndex(g=>g.id===id);
const vowel=c=>'aeiou'.includes(c);
const NUM=['','one','two','three','four'];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* ---------- word stages: the stepping stones of one item ---------- */
const parts=(s,it)=>{const ch=it.c?it.c.map(z=>z.split('=')):null;
 const gs=ch?ch.map(z=>z[0]):RSTG[s].split&&typeof gsplitE==='function'?gsplitE(it.w):gsplit(it.w);
 const SS=PHA.stage(it,gs);
 return gs.map((g,i)=>({show:g==='_e'?'e':g.replace(/_e$/,''),say:SS[i],split:/._e$/.test(g),silent:g==='_e'||!!(ch&&ch[i].length>1&&ch[i][1]==='')}))};
const said=P=>P.filter(p=>p.say).map(p=>p.say);
const isPart=P=>P.some(p=>p.show.length>1&&!p.silent&&(typeof PH0==='undefined'||PH0[p.show]===undefined));
const nS=(n,u)=>`${n} ${u||'sound'}${n===1?'':'s'}`;
/* "Say each sound" beat (the stones are on screen; a quiet stone is named). Chunked words say "part". */
const sayEach=(P,hi)=>{const S1=said(P),q=P.filter(p=>!p.say),u=isPart(P)?'part':'sound';
 const t=q.length?`There are ${P.length} stones. Say each ${u}: ${nS(S1.length,u)}. The ${q.map(p=>p.show).join(' and ')} stone${q.length>1?'s are':' is'} quiet: no sound.`:S1.length===1?`This word has just 1 ${u}. Say it.`:`Say each ${u}: ${nS(S1.length,u)}.`;
 return b(t,row(P.map((p,i)=>stone(p.show,hi&&hi(p,i)))),{say:`Say each ${u}. ${S1.join(', ')}.`})};
const push=P=>{const u=isPart(P)?'parts':'sounds';return b(`Now push the ${u} together, faster and faster.`,big(P.map(p=>esc(p.show)).join(' · ')+' → ?'),{say:`${said(P).join(', ')}. Faster! ${said(P).join(' ')}.`})};
const picTap=(w,d,say,no)=>{const ch=sh([w,...(d||[]).slice(0,2)]);return{text:'Which picture is it?',say:say+' Which picture is it?',html:'',tap:{opts:ch.map(x=>emo(x)||esc(x)),ans:ch.indexOf(w),no:no||'Say the sounds again, then push them together.'}}};
const blendRv=(P,w,why)=>rv(`${P.map(p=>p.show).join('-')}… ${w}!${why?' '+why:''}`,big(`${emo(w)} ${esc(w)}`),{say:`${said(P).join(', ')}. ${w}!${why?' '+sayFix(why):''}`});
/* a sound made by two or three letters: "ai: two letters, one sound, ay." (letters spoken by name) */
const lsay2=g=>g.length===2&&g[0]===g[1]?`two ${LN[g[0]]} letters`:lsay(g);
const ds=x=>x.replace(/([^aeiou])\1+$/,'$1').replace(/^([^aeiou]+)uh$/,'$1');
const multiBeat=(P,ms,warn)=>{const w1=warn?` Don't say ${ms.length>1?'their':'its'} letters one by one.`:'';
 return b(ms.map(p=>`${p.show}: ${NUM[p.show.length]} letters, one sound, ${ds(p.say)}.`).join(' ')+w1,row(P.map(p=>stone(p.show,ms.includes(p)))),{say:ms.map(p=>`${lsay2(p.show)} make one sound together: ${p.say}.`).join(' ')+w1})};
const says=ms=>ms.map(p=>p.show===p.say?`${p.show} is one sound`:`${p.show} says ${ds(p.say)}`).join(', and ')+'.';

/* a word stage: cfg = {intro:[beats], demo:()=>[beats], demoWord, focus(P,it)->{hi,beats,mistake,short,shortSay,why,cue}, why:[mc rows]} */
function wordUnit(id,cfg){const s=S(id);if(s<0)return;const key=`R:${s}`;if(!T.U[key])return;const items=RSTG[s].items;
 const walk=it=>{const P=parts(s,it),f=cfg.focus(P,it)||{};const out=[sayEach(P,f.hi)];
  if(f.beats)out.push(...f.beats);
  if(f.mistake)out.push(b(f.mistake[0],'',{say:f.mistake[1]||f.mistake[0]}));
  out.push(push(P));
  out.push(picTap(it.w,it.d,said(P).join(' ')+'.'));
  out.push(blendRv(P,it.w,f.why));return out};
 const lesson=ex=>{const out=cfg.intro.map(x=>typeof x==='string'?b(x):x).concat(cfg.demo());
  const pool=items.filter(x=>x!==ex&&(!ex||x.w!==ex.w)&&x.w!==cfg.demoWord);const B=pick(pool.length?pool:items);const P=parts(s,B),f=cfg.focus(P,B)||{};
  out.push(b(`Your turn! Say each ${isPart(P)?'part':'sound'}${f.short?'. '+f.short:''}. Then push them together.`,row(P.map((p,i)=>stone(p.show,f.hi&&f.hi(p,i)))),{say:`Your turn. ${said(P).join(', ')}.${f.shortSay?' '+f.shortSay:''} Push them together.`}));
  out.push(picTap(B.w,B.d,said(P).join(' ')+'.'));return out};
 T.fix(key,{lesson,walk,why:T.mcs(cfg.why),ans:it=>it.w,cue:it=>{const f=cfg.focus(parts(s,it),it)||{};return f.cue||cfg.cue}})}

/* ---------- R:3 Long sounds (Phase 3, Reception) and R:7 Rainbow sounds (Phase 5, Year 1) ---------- */
const longFocus=(P,it)=>{const ms=P.filter(p=>p.show.length>1);if(!ms.length)return{};const g=ms[0];
 return{hi:p=>ms.includes(p),beats:[multiBeat(P,ms,true)],short:ms.map(p=>`${p.show} is one sound`).join(', '),shortSay:ms.map(p=>`${lsay2(p.show)} make one sound, ${p.say}.`).join(' '),
  why:says(ms),
  cue:g.show===it.w?`${cap(NUM[g.show.length])} letters, one sound. Say it, then find the picture.`:`${ms.map(p=>p.show).join(' and ')}: ${ms.length>1?'each is one sound':'one sound'}. Say each sound, then push them together.`}};
wordUnit('p3',{demoWord:'coin',
 intro:['Some sounds are long. Two or three letters can make one sound.'],
 demo:()=>{const P=[{show:'c',say:ph('c')},{show:'oi',say:ph('oi')},{show:'n',say:ph('n')}];
  return[b(`Look: c, oi, n. oi is two letters that make one sound: ${ph('oi')}.`,row(P.map(p=>stone(p.show,p.show==='oi'))),{say:`${lsay('oi')} make one sound together: ${ph('oi')}.`}),
   b('Say each sound: 3 sounds. Push them together: c-oi-n… coin!',big(`${emo('coin')} coin`),{say:`${said(P).join(', ')}. Faster! coin!`})]},
 focus:longFocus,cue:'Say each sound, then push them together.',
 why:[['In the word rain, which sound do you hear in the middle?','ay',['ee','oo'],'In rain, ai makes one long sound: ay. r, ay, n… rain.'],
  ['What do you do after you say each sound?','Push the sounds together',['Say them backwards','Stop and guess'],'Pushing the sounds together is called blending: c, oi, n… coin!'],
  ['How do you read a new word?','Say each sound, then push them together',['Look at the picture only','Guess from the first letter'],'Every sound matters. Say each one, then push them together.']]});

wordUnit('p5',{demoWord:'meat',
 intro:['More sounds with two letters: ou, ie, ea, oy, ir, aw, ue and more. Two letters, one sound!'],
 demo:()=>{const P=[{show:'m',say:ph('m')},{show:'ea',say:ph('ea')},{show:'t',say:ph('t')}];
  return[b(`Look: m, ea, t. ea is two letters that make one sound: ${ph('ea')}.`,row(P.map(p=>stone(p.show,p.show==='ea'))),{say:`${lsay('ea')} make one sound together: ${ph('ea')}.`}),
   b('Say each sound: 3 sounds. Push them together: m-ea-t… meat!',big(`${emo('meat')} meat`),{say:`${said(P).join(', ')}. Faster! meat!`})]},
 focus:longFocus,cue:'Say each sound, then push them together.',
 why:[['In the word cloud, which sound do you hear in the middle?','ow',['oo','oh'],'In cloud, ou makes one sound: ow. c, l, ow, d… cloud.'],
  ['What do you do after you say each sound?','Push the sounds together',['Say them backwards','Stop and guess'],'Pushing the sounds together is called blending: m, ee, t… meat!'],
  ['How do you read a new word?','Say each sound, then push them together',['Guess from the first letter','Look at the picture only'],'Every sound matters. Then push them together.']]});

/* ---------- R:5 Big blends (Phase 4, Reception) ---------- */
const cons=p=>p&&p.show.length===1&&!vowel(p.show);
const blendFocus=(P,it)=>{const pr=[];if(cons(P[0])&&cons(P[1]))pr.push([0,1]);const n=P.length;if(n>3&&cons(P[n-2])&&cons(P[n-1]))pr.push([n-2,n-1]);
 const ms=P.filter(p=>p.show.length>1);const inP=i=>pr.some(x=>x.includes(i));
 const txt=pr.map(([x,y])=>`${P[x].show} and ${P[y].show}`);const sy=pr.map(([x,y])=>`${P[x].say} and ${P[y].say}`);
 const beats=[];if(pr.length)beats.push(b(`${txt.join(', and ')} sit side by side. Say both sounds: don't miss one!`,row(P.map((p,i)=>stone(p.show,inP(i)))),{say:`${sy.join(', and ')} sit side by side. Say both sounds. Don't miss one!`}));
 if(ms.length)beats.push(multiBeat(P,ms));
 return{hi:(p,i)=>inP(i),beats,short:txt.length?`${txt.join(', ')}: say both`:'',shortSay:sy.length?`${sy.join(', ')}: say both.`:'',
  why:pr.length?`${txt.join(' and ')}: two sounds side by side, and you say them both.`:'',
  cue:pr.length?`${txt.join(', and ')} sit side by side: say both sounds, then push them all together.`:'Say every sound, then push them together.'}};
wordUnit('p4',{demoWord:'plug',
 intro:['Some words have two sounds side by side at the start or the end. Say them both!'],
 demo:()=>{const P=['p','l','u','g'].map(x=>({show:x,say:ph(x)}));
  return[b('Look: p, l, u, g. p and l sit side by side. Say them both.',row(P.map((p,i)=>stone(p.show,i<2))),{say:`${P.map(p=>p.say).join(', ')}. ${P[0].say} and ${P[1].say}: say them both.`}),
   b('Push them together: p-l-u-g… plug! If you miss the l, you get pug.',big(`${emo('plug')} plug`),{say:`${said(P).join(', ')}. Faster! plug! If you miss the ${P[1].say}, you get pug.`})]},
 focus:blendFocus,cue:'Say every sound, then push them together.',
 why:[['In frog, which two sounds at the very start do you say together?','f and r',['r and o','o and g'],'f and r sit side by side at the start. Say them both: f, r, o, g… frog.'],
  ['What do you do after you say each sound?','Push the sounds together',['Stop and guess','Say them backwards'],'Pushing the sounds together is called blending: p, l, u, g… plug!'],
  ['How do you read a new word?','Say each sound, then push them together',['Look at the picture only','Guess from the first letter'],'Every sound matters. Then push them together.']]});

/* ---------- R:8 Magic e (split digraphs, Year 1) ---------- */
const splitFocus=(P,it)=>{const v=P.find(p=>p.split),ms=P.filter(p=>p.show.length>1&&!p.split);const beats=[];
 if(v)beats.push(b(`The e at the end is quiet. It jumps back over one letter and makes the ${v.show} say its name: ${v.say}.`,row(P.map(p=>stone(p.show,p.split||p.silent))),{say:`The ee at the end makes no sound. It jumps back and makes the letter ${LN[v.show]} say its name: ${v.say}.`}));
 if(ms.length)beats.push(multiBeat(P,ms));
 const extra=ms.length?' '+ms.map(p=>`${p.show} says ${ds(p.say)}.`).join(' '):'';
 return{hi:p=>p.split||p.silent,beats,short:v?`The e is quiet. It makes the ${v.show} say ${v.say}`:'',shortSay:v?`The ee at the end is quiet. It makes the letter ${LN[v.show]} say ${v.say}.`:'',
  mistake:v?[`Don't say the e at the end. The ${v.show} says its name here, not its short sound.`,`Don't say the ee at the end. The letter ${LN[v.show]} says its name here, not its short sound.`]:null,
  why:v?`The e is quiet and makes the ${v.show} say ${v.say}.${extra}`:'',
  cue:v?`The e at the end is quiet. It makes the ${v.show} say its name, ${v.say}.${extra}`:'Say each sound, then push them together.'}};
wordUnit('split',{demoWord:'wave',
 intro:['Magic e! An e at the end of a word is quiet. It jumps back over one letter and makes the letter before it (a, e, i, o or u) say its name.'],
 demo:()=>{const P=[{show:'w',say:ph('w')},{show:'a',say:PHA.mk('ai'),split:true},{show:'v',say:ph('v')},{show:'e',say:'',silent:true}];
  return[b('Look: w, a, v, e. There are 4 stones, but the e is quiet. It makes the a say its name: ay.',row(P.map(p=>stone(p.show,p.split||p.silent))),{say:'There are 4 stones, but the ee is quiet. It makes the letter ay say its name: ay.'}),
   b('Say each sound: 3 sounds. Push them together: w-a-v-e… wave!',big(`${emo('wave')} wave`),{say:`${said(P).join(', ')}. Faster! wave!`})]},
 focus:splitFocus,cue:'The e at the end is quiet. It makes the letter before it say its name.',
 why:[['What does the magic e do?','It makes the letter before it say its name',['It says e very loudly','Nothing at all'],'In wave, the e is quiet but makes the a say ay.'],
  ['What do you do after you say each sound?','Push the sounds together',['Say them backwards','Stop and guess'],'Pushing the sounds together is called blending: w, ay, v… wave!'],
  ['How do you read a new word?','Say each sound, then push them together',['Look at the picture only','Guess from the first letter'],'Every sound matters. Then push them together.']]});

/* ---------- R:12 Sneaky spellings (Year 2) ---------- */
const SNK={bridge:['dge says j at the end.','dee, jee and ee say juh at the end.',['dge']],
 knife:['kn says n: the k is quiet. The e at the end is quiet too, and makes the i say eye.','kay and en say ⟦n⟧: the kay is quiet. The ee at the end is quiet too, and makes the letter eye say its name.',['kn','e']],
 write:['wr says r: the w is quiet. The e at the end is quiet too, and makes the i say eye.','double you and ar say ⟦r⟧: the double you is quiet. The ee at the end is quiet too, and makes the letter eye say its name.',['wr','e']],
 thumb:['mb says m: the b is quiet.','em and bee say ⟦m⟧: the bee is quiet.',['mb']],
 dolphin:['ph says f.','pee and aitch say ⟦f⟧.',['ph']],
 elephant:['ph says f, and the middle e says uh.','pee and aitch say ⟦f⟧, and the middle ee says uh.',['phant','e']],
 trophy:['ph says f, and the y at the end says ee.','pee and aitch say ⟦f⟧, and the why at the end says ee.',['phy']],
 pencil:['c before i says s.','see before eye says ⟦s⟧.',['cil']],
 circle:['The first c comes before i, so it says s. The second c says k.','The first see comes before eye, so it says ⟦s⟧. The second see says ⟦k⟧.',['cir','cle']],
 mice:['i says eye here, and ce at the end says s.','eye says its name here, and see, ee at the end says ⟦s⟧.',['i','ce']],
 baby:['The a says ay, and the y at the end says ee.','The letter ay says its name, and the why at the end says ee.',['ba','by']],
 lolly:['The y at the end says ee.','The why at the end says ee.',['ly']],
 monkey:['The o says u, and ey at the end says ee.','The oh says uh, and ee, why at the end says ee.',['mon','key']],
 key:['ey says ee.','ee and why say ee.',['ey']],
 watch:['tch says ch. After w, the a says o.','tee, see and aitch say ⟦ch⟧. After double you, the letter ay says o.',['a','tch']],
 house:['ou says ow, and se at the end says s.','oh and you say ow, and ess, ee at the end says ⟦s⟧.',['ou','se']]};
const sneakFocus=(P,it)=>{const n=SNK[it.w];const hiP=p=>!!n&&n[2].includes(p.show);
 return{hi:hiP,beats:n?[b(`Look for the sneaky spelling: ${n[0]}`,row(P.map(p=>stone(p.show,hiP(p)))),{say:`Look for the sneaky spelling. ${n[1]}`})]:[],short:n?n[0].replace(/\.$/,''):'',shortSay:n?n[1]:'',why:n?n[0]:'',cue:n?`Sneaky spelling: ${n[0]} Then push it all together.`:'Look for the sneaky spelling, then push the sounds together.'}};
wordUnit('y2alt',{demoWord:'knot',
 intro:['Some sounds have sneaky spellings. kn and wr at the start say n and r. dge and tch at the end say j and ch. ph says f, mb says m, and y or ey at the end can say ee.'],
 demo:()=>{const P=[{show:'kn',say:ph('kn')},{show:'o',say:ph('o')},{show:'t',say:ph('t')}];
  return[b('Look: kn, o, t. kn says n: the k is quiet.',row(P.map(p=>stone(p.show,p.show==='kn'))),{say:'kay and en say ⟦n⟧. The kay is quiet.'}),
   b('Say each sound: 3 sounds. Push them together: kn-o-t… knot!',big(`${emo('knot')} knot`),{say:`${said(P).join(', ')}. Faster! knot!`})]},
 focus:sneakFocus,cue:'Look for the sneaky spelling, then push the sounds together.',
 why:[['In knife, which letter at the start is quiet?','k',['n','f'],'kn says n. The k at the start is silent.'],
  ['What do you do after you say each sound?','Push the sounds together',['Stop and guess','Say them backwards'],'Pushing the sounds together is called blending: kn, o, t… knot!'],
  ['In dolphin, what do the letters ph say?','f',['p','h'],'ph is two letters that make one sound: f.']]});

/* ---------- part stages: root word, beginning, ending ---------- */
function partUnit(id,cfg){const s=S(id);if(s<0)return;const key=`R:${s}`;if(!T.U[key])return;const items=RSTG[s].items;
 const walk=it=>{const P=parts(s,it),f=cfg.focus(P,it);const out=[];
  out.push(b(f.split[0],row(P.map((p,i)=>stone(p.show,f.hi(p,i)))),{say:f.split[1]||f.split[0]}));
  out.push(...f.rules.map(r=>b(r[0],'',{say:r[1]||r[0]})));
  out.push(b('Now say each part, then push the parts together.',big(P.map(p=>esc(p.show)).join(' · ')+' → ?'),{say:`${said(P).join(', ')}. Push them together.`}));
  out.push(picTap(it.w,it.d,said(P).join(', ')+'.','Read the root word, then the ending, then push them together.'));
  out.push(rv(`${f.sum}… ${it.w}! ${f.why}`,big(`${emo(it.w)} ${esc(it.w)}`),{say:`${it.w}! ${sayFix(f.why)}`}));return out};
 const lesson=ex=>{const out=cfg.intro.map(x=>typeof x==='string'?b(x):x).concat(cfg.demo());
  const pool=items.filter(x=>x!==ex&&(!ex||x.w!==ex.w));const B=pick(pool.length?pool:items);const P=parts(s,B),f=cfg.focus(P,B);
  out.push(b(`Your turn! ${f.split[0]} ${f.rules.length?f.rules[0][0]:''}`.trim(),row(P.map((p,i)=>stone(p.show,f.hi(p,i)))),{say:`Your turn. ${f.split[1]||f.split[0]} ${f.rules.length?(f.rules[0][1]||f.rules[0][0]):''} ${said(P).join(', ')}.`}));
  out.push(picTap(B.w,B.d,said(P).join(', ')+'.','Read the root word, then the ending, then push them together.'));return out};
 T.fix(key,{lesson,walk,why:T.mcs(cfg.why),ans:it=>it.w,cue:it=>cfg.focus(parts(s,it),it).cue})}

/* R:11 Word endings (Year 2): -ing, -s, -es, -ies, and doubling */
const endFocus=(P,it)=>{const end=P[P.length-1].show,dbl=P.find(p=>p.silent);const yi=end==='es'&&/i$/.test(P[0].show);
 const root=yi?P[0].show.replace(/i$/,'y'):P[0].show;const rules=[];let why,cue;
 if(dbl){rules.push([`The root word ends in one short vowel and one consonant, so we double the last letter before ing: ${P[0].show} + ${dbl.show} + ing.`,'The root word ends in one short vowel sound and one consonant, so we double the last letter before ing.']);
  why=`We double the ${dbl.show}, then add ing.`;cue='Find the root word, then the ending ing. The last letter of the root is doubled.'}
 else if(yi){rules.push([`The root word ends in y. The y changes to i, then we add es.`,'The root word ends in why. The why changes to eye, then we add ee, ess.']);why=`More than one ${root}: change y to i, then add es.`;cue='Find the root word. Its y changed to i before the ending es.'}
 else if(end==='es'){rules.push(['es on the end says iz. It means more than one.','ee, ess on the end says iz. It means more than one.']);why=`More than one ${root}: add es.`;cue='Find the root word, then the ending es. es means more than one.'}
 else if(end==='s'){rules.push(['s on the end means more than one.','ess on the end means more than one.']);why=`More than one ${root}: add s.`;cue='Find the root word, then the ending s. s means more than one.'}
 else{rules.push(['ing on the end means doing it now.']);why=`${root} + ing: doing it now.`;cue='Find the root word, then the ending ing.'}
 const sum=yi?`${root} → ${P[0].show} + ${end}`:P.map(p=>p.show).join(' + ');
 return{split:['Find the root word first. Then find the ending.'],hi:(p,i)=>i===0,rules,why,cue,sum}};
partUnit('y2end',{
 intro:['Some words are a root word with an ending on it. Read the root word, then the ending.',
  b('Endings: ing (doing it now), s and es (more than one). Sometimes the root word changes a little first.',row(['ing','s','es'].map(x=>stone(x,true))),{say:'Endings: ing, for doing it now. ess and ee ess, for more than one. Sometimes the root word changes a little first.'})],
 demo:()=>[b('Look: shop + p + ing. The root word is shop. We double the p, then add ing.',row([stone('shop',true),stone('p'),stone('ing')]),{say:'The root word is shop. We double the pee, then add ing.'}),
  b('Push the parts together: shop-ping… shopping!',big(`${emo('shopping')} shopping`),{say:'shop, ping. shopping!'}),
  b('More than one lolly? The y changes to i, then add es: lollies.',big('🍭🍭 lolly → lolli + es'),{say:'More than one lolly? The why changes to eye, then add ee ess: lollies.'})],
 focus:endFocus,
 why:[['How do you read running?','Read run, then ing',['Read it backwards','Guess it'],'Spot the root word run. The n is doubled, then comes the ending ing: running.'],
  ['What does es mean in boxes?','More than one',['Doing it now','Not'],'box + es: more than one box.'],
  ['How do you read a long word with an ending?','Find the root word, then the ending',['Guess from the first letter','Look at the picture only'],'Read the root word first, then the ending, then push the parts together.']]});

/* R:14 Word parts (Year 3): prefixes un- and re-, suffixes -y, -ful, -er */
const PRE={un:['not, or undo','un at the start means not, or undo.'],re:['again, or back','re at the start means again, or back.','ree at the start means again, or back.']};
const SUF={y:['y at the end makes a describing word: full of it, or like it.','why at the end makes a describing word: full of it, or like it.'],ful:['ful at the end means full of. It has just one l.','ful at the end means full of. It has just one el.'],er:['er at the end can mean a person who does it.']};
const GLOSS={sunny:'full of sun',snowy:'with lots of snow',windy:'with lots of wind',foggy:'full of fog',rainy:'with lots of rain',unhappy:'not happy',unlock:'undo the lock: open it',sleepy:'ready for sleep',painful:'full of pain: it hurts',colourful:'full of colours',painter:'a person who paints',farmer:'a person who farms',teacher:'a person who teaches',builder:'a person who builds',rewind:'wind it back',replay:'play it again'};
const partFocus=(P,it)=>{const pre=PRE[P[0].show]?P[0].show:null;const sf=P[P.length-1].show;const suf=SUF[sf]&&P.length>1?sf:null;const dbl=P.find(p=>p.silent);
 const rootI=pre?1:0;const root=P[rootI].show;const rules=[];
 if(pre)rules.push([PRE[pre][1],PRE[pre][2]]);
 if(dbl)rules.push([`We double the last letter of the root word before y: ${root} + ${dbl.show} + y.`,'We double the last letter of the root word before why.']);
 if(suf)rules.push(SUF[suf]);
 const lbl=pre&&suf?'the beginning, the root word and the ending':pre?'the beginning, then the root word':'the root word, then the ending';
 return{split:[`Split it into parts: ${lbl}.`],hi:(p,i)=>i===rootI,rules,sum:P.map(p=>p.show).join(' + '),why:GLOSS[it.w]?`It means ${GLOSS[it.w]}.`:'',
  cue:pre?`Find the beginning ${pre}: it means ${PRE[pre][0]}. Then read the root word.`:dbl?'Find the root word, then the ending y. The last letter of the root is doubled.':suf?`Find the root word, then the ending ${suf}. ${SUF[suf][0]}`:'Find the root word, then the ending.'}};
partUnit('y3pre',{
 intro:['Long words can be split into parts: a beginning (a prefix), a root word, and an ending (a suffix). Each part changes the meaning.',
  b('un + kind = unkind: not kind. re + build = rebuild: build again. help + ful = helpful: full of help.',row([stone('un',true),stone('re',true),stone('ful',true)]),{say:'un, kind: unkind, not kind. ree, build: rebuild, build again. help, ful: helpful, full of help.'})],
 demo:()=>[b('Look: cloud + y. The root word is cloud. y at the end makes a describing word.',row([stone('cloud',true),stone('y')]),{say:'The root word is cloud. why at the end makes a describing word.'}),
  b('Push the parts together: cloud-y… cloudy! Full of clouds.',big(`${emo('cloudy')} cloudy`),{say:'cloud, ee. cloudy! Full of clouds.'})],
 focus:partFocus,
 why:[['What does un mean in unhappy?','not',['very','again'],'unhappy means not happy.'],
  ['What does re mean in replay?','again',['not','full of'],'replay means play again.'],
  ['What does er mean in farmer?','a person who does it',['more than one','not'],'A farmer is a person who farms.'],
  ['How do you read a long new word?','Find the beginning, the root word and the ending',['Guess from the first letter','Look at the picture only'],'Split it into parts, read each part, then push them together.']]});

/* ---------- tricky word stages ---------- */
const TK=()=>T.trick||{};
/* notes made true, and never naming the word itself (so a cue cannot give the word away) */
const NOTE={have:'English words hardly ever end in v, so we add an e. The a stays short.',
 love:'The o says u, and English words hardly ever end in v, so we add an e.',
 today:'Two little words joined together: to and day.',
 their:'th, then eir says air. It means belonging to them.',
 whole:'The w is silent. It means all of it.',
 breath:'The eh sound is spelt ea, with no e on the end. This one is the noun (a thing).',
 breathe:'The ee sound is spelt ea, with an e on the end. This one is the verb (a doing word).',
 separate:'There is a rat in the middle: sep-a-rat-e.',
 often:'The t is usually silent.',
 possess:'Double s, twice.',
 says:'The sound “eh” is spelt ay, and the s at the end sounds like z.',
 heard:'The sound “er” is spelt ear. It comes from the word hear.',
 length:'It comes from long: ng, then th.',
 strength:'It comes from strong: ng, then th.',
 natural:'It comes from nature. The t says ch.',
 probably:'It comes from probable: le changes to ly.',
 various:'It comes from vary: the y changes to i.',
 woman:'Just one person: the o says oo, and it ends in an.',
 women:'More than one: the o says i, and it ends in en.',
 address:'Two parts: ad and dress. So there is a double d, and dress ends in double s. Two letters the same make one sound.'};
/* clues for words whose tricky bit is nearly the whole spelling: a sound clue, not the letters */
const CLUE={oh:'It sounds just like the name of the letter o. Look for a short word with a quiet letter at the end.',
 Mr:'It is the short way to write Mister. It starts with a capital letter.',
 Mrs:'It is the short way to write Missis. It starts with a capital letter. Check the last letter.',
 eye:'It sounds like the name of the letter i, but it has three letters.',
 eyes:'It sounds like eye with a z sound at the end. The eye sound has a tricky spelling.',
 one:'It starts with a w sound, but there is no w in it.',
 who:'It starts with an h sound and ends with an oo sound. The tricky bit is at the start.'};
const CLUESAY={oh:'It sounds just like the name of the letter oh. Look for a short word with a quiet letter at the end.',eye:'It sounds like the name of the letter eye, but it has three letters.'};
const tidy=n=>n.replace(/\b([Tt])he (eh|ee|oo|or|er|ay|air|ear|eye|ar|i|sh|k|s|f|w|r|j) sound\b/g,(m,t,x)=>`${t}he sound “${x}”`);
const note=w=>{const d=TK()[w]||TK()[w.toLowerCase()];return tidy(NOTE[w]||(d&&d.note)||'Say each part slowly. Find the part that is not spelt the way it sounds.')};
const marks=w=>{const d=TK()[w]||TK()[w.toLowerCase()];return d&&d.m||[]};
const tiles=(w,m)=>`<div class="tv-row">${[...w].map((c,i)=>`<span class="tv-chip" style="min-width:40px;font-size:36px;${m.some(([a,e])=>i>=a&&i<e)?'background:#ffe48a;color:#2b2350':''}">${esc(c)}</span>`).join('')}</div>`;
const bits=w=>{const m=marks(w);const n=m.reduce((s,[a,e])=>s+e-a,0);if(CLUE[w]||!m.length||n/w.length>0.7)return'';const ch=m.map(([a,e])=>w.slice(a,e)),nt=note(w).toLowerCase();
 if(!ch.every(c=>new RegExp('\\b'+c.toLowerCase()+'\\b').test(nt)))return'';return row(ch.map(c=>stone(c,true)))};
const clue=w=>CLUE[w]||`Tricky bit: ${note(w)}`;
/* speech for a note: letters by name, sounds as sounds, so a UK voice reads "the a says o" as "the letter ay says o, as in hot" */
const GR='ai ay ea ee ie oa oo ou ow oi oy ue ew aw au ar or ur er ir eir ere oul ough augh eigh igh wh kn wr ph mb gh ch sh th tch dge ey ei eo ui ce se ge le tion cial ed es ss ll ff dd cc pp rr mm tt al ly ful ure oor ear ui qu cy ng'.split(' ');
const SND={a:'a, as in cat',e:'eh',i:'ih',o:'o, as in hot',u:'uh'};
const snd=x=>x.length===1&&PHA.LEX[x]?PHA.mk(PHA.LEX[x]):(SND[x]||x);
const REAL=['or','ear','ow','er','ay','ar','oo','ee','air','al','ure','ere'];
const sayFix=t=>{const K=[],keep=m=>'\uE000'+(K.push(m)-1)+'\uE001';return _sayFix(t,keep).replace(/\uE000(\d+)\uE001/g,(m,i)=>K[+i])};
const _sayFix=(t,keep)=>t.replace(/⟦[^⟧]*⟧/g,keep).replace(/“|”/g,'')
 .replace(/\bspelt ([A-Za-z]+)\b/g,(m,g)=>`spelt ${lsay(g)}`)
 .replace(/\b(ends in|end is|ends with) ([a-z]{1,4})\b/g,(m,e,g)=>REAL.includes(g)?m:`${e} ${lsay(g)}`)
 .replace(/\bjust ([a-z])\b/g,(m,x)=>`just ${LN[x]}`)
 .replace(/\b(says|say) ([a-z]{2,3})\b/g,(m,v,x)=>PH0[x]&&x.length>1?`${v} ${keep(ph(x))}`:m)
 .replace(/\b([a-z]{2,4}) (says|say)\b/g,(m,g,v)=>GR.includes(g)?`${lsay(g)} say`:m)
 .replace(/\b([a-z]{2,4}) at the end\b/g,(m,g)=>GR.includes(g)?`${lsay(g)} at the end`:m).replace(/( and [a-z]+ at the end) says\b/g,'$1 say')
 .replace(/\bsound ([a-z])\b(?!')/g,(m,x)=>`sound ${keep(snd(x))}`)
 .replace(/\b(the|The) ([a-z])\b(?!')/g,(m,th,x)=>`${th} letter ${LN[x]}`)
 .replace(/\b(says|say) ([a-z])\b(?!')/g,(m,v,x)=>`${v} ${keep(snd(x))}`)
 .replace(/\b(an?) ([a-z])\b(?!')/g,(m,ar,x)=>`${/^[aeio]/.test(LN[x])?'an':'a'} ${LN[x]}`)
 .replace(/\b(double|Double) ([a-z])\b/g,(m,d,x)=>`${d} ${LN[x]}`)
 .replace(/(\b(?:says|say|sound) )?\b([a-z]{2,4})\b/g,(m,pre,g)=>pre||REAL.includes(g)||!GR.includes(g)?m:lsay(g))
 .replace(/(?<!')\b([b-hj-z])\b(?!')/g,(m,x)=>LN[x]);
const others=(s,w,n)=>{const pool=RSTG[s].items.map(x=>x.w).filter(x=>x!==w);return sh(pool.filter(x=>Math.abs(x.length-w.length)<=1)).concat(sh(pool)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,n)};
const findTap=(w,opts)=>({text:'Find the word you hear.',say:`Find the word: ${w}.`,html:'',tap:{opts:opts.map(esc),ans:opts.indexOf(w),no:'Say the word slowly, then check the whole word, not just the first letter.'}});
function trickUnit(id,cfg){const s=S(id);if(s<0)return;const key=`R:${s}`;if(!T.U[key])return;const items=RSTG[s].items;
 const walk=it=>{const w=it.w;let opts=null;try{const bt=[...document.querySelectorAll('#choices .rword')].map(x=>x.dataset.v);if(bt.includes(w))opts=bt}catch(e){}
  if(!opts)opts=sh([w,...others(s,w,2)]);
  return[b('Listen to the word and say it slowly. Then read each word on the buttons. Check the whole word, not just the first letter.','',{say:`Listen: ${w}. Say it slowly. Then read each word on the buttons, and check the whole word, not just the first letter.`}),
   b(clue(w),bits(w),{say:CLUESAY[w]||sayFix(clue(w))}),
   findTap(w,opts),
   rv(`${w}! ${note(w)} Look at the whole word, and remember the tricky bit.`,tiles(w,marks(w)),{say:`${w}! ${sayFix(note(w))} Look at the whole word, and remember the tricky bit.`})]};
 const lesson=ex=>{const A=cfg.demo.find(x=>!ex||x!==ex.w)||cfg.demo[0];
  const pool=items.map(x=>x.w).filter(x=>x!==A&&(!ex||x!==ex.w));const B=pick(pool);
  return cfg.intro.map(x=>typeof x==='string'?b(x):x).concat([
   b(`Look: ${A}. Sound out what you can.`,tiles(A,[]),{say:`${A}. Let's sound out what we can.`}),
   b(`Tricky bit: ${note(A)}`,tiles(A,marks(A)),{say:`The tricky bit. ${sayFix(note(A))}`}),
   b(`So this word is ${A}. Learn the tricky bit by heart.`,big(esc(A)),{say:`So this word is ${A}. Learn the tricky bit by heart.`}),
   b(`Your turn! Listen to the word. ${clue(B)}`,bits(B),{say:`Your turn. Listen: ${B}. ${CLUESAY[B]||sayFix(clue(B))}`}),
   findTap(B,sh([B,...others(s,B,2)]))])};
 T.fix(key,{lesson,walk,why:T.mcs(cfg.why),ans:it=>it.w,cue:it=>clue(it.w)})}
const trickIntro=y=>[y>=3?'Some words have a part that is not spelt the way it sounds. Sound out what you can, then learn the tricky part by heart.':'Tricky words have a tricky bit. We sound out what we can, and learn the tricky bit by heart.'];
trickUnit('tw2',{demo:['said','like','were'],intro:trickIntro(0),
 why:[['What is a tricky word?','A word with a bit you cannot sound out the usual way',['A very long word','A word with no letters'],'In said, the ai says eh, not ay. That is the tricky bit.'],
  ['How do we learn a tricky word?','Find the tricky bit and remember it',['Skip it','Read only the first letter'],'Sound out the easy parts, then learn the tricky bit by heart, like the ai in said.']]});
trickUnit('tw3',{demo:['could','people','water'],intro:trickIntro(1),
 why:[['What is a tricky word?','A word with a bit you cannot sound out the usual way',['A very long word','A word with no letters'],'In could, oul says oo and the l is silent. That is the tricky bit.'],
  ['How do we learn a tricky word?','Find the tricky bit and remember it',['Skip it','Read only the first letter'],'Sound out the easy parts, then learn the tricky bit by heart, like the oul in could.'],
  ['In laughed, what do the letters gh say?','f',['g','nothing'],'In laughed, au says ar, gh says f, and ed says t.']]});
trickUnit('tw4',{demo:['door','great','climb'],intro:trickIntro(2),
 why:[['What is a tricky word?','A word with a part that is not spelt the usual way',['A very long word','A word with no vowels'],'In door, the sound “or” is spelt oor. That is the tricky bit.'],
  ['How do we learn a tricky word?','Find the tricky bit and remember it',['Skip it','Read only the first letter'],'Sound out the easy parts, then learn the tricky bit by heart, like the oor in door.'],
  ['In cold, gold and told, what does the o say?','its name, oh',['o, as in hot','oo, as in moon'],'Before ld, the o says its name: oh. c-o-l-d, cold.']]});
trickUnit('tw5',{demo:['island','accident','straight'],intro:trickIntro(3),
 why:[['What helps you read a long tricky word?','Split it into beats, then check the tricky part',['Guess from the first letter','Read only the end'],'Say it in beats, like is-land, and spot the tricky part: the s is silent.'],
  ['In island, which letter is silent?','s',['l','d'],'is-land: the s is silent. It sounds like eye-land.'],
  ['In accident, what does the second c say?','s',['k','ch'],'ac-ci-dent: the first c says k, and the second c says s because i comes after it.']]});

/* ---------- sentence stages ---------- */
const scene=(a,bb,rel)=>`<div class="rscene ${rel}" style="margin:0 auto"><span class="rb">${emo(bb)}</span><span class="ra">${emo(a)}</span></div>`;
const isT=w=>typeof isTricky==='function'?isTricky(w):false;
const words=s=>s.split(/\s+/);
const clean=x=>x.toLowerCase().replace(/[^a-z']/g,'');
const chips=(ws,on)=>row(ws.map(x=>`<span class="tv-chip" style="font-size:30px;${isT(x)?'border:3px solid #ff8fc0;':''}${on&&on(x)?'background:#ffe48a;color:#2b2350':''}">${esc(x)}</span>`));
const sayWords=s=>words(s).map(clean).join(', ');
const lastNoun=s=>clean(words(s).slice(-1)[0]);
const subj=s=>clean(words(s)[1]||'');
const ynTap=(text,say,html,yes)=>({text,say,html,tap:{opts:['yes','no'],ans:yes?0:1,no:'Read the words again, then look carefully at the picture.'}});
/* R:4 Silly sentences (Reception) */
(function(){const s=S('sent');if(s<0||!T.U[`R:${s}`])return;
 const soundOut=k=>{const g=typeof gsplit==='function'?gsplit(k):[...k];return b(`Sound out ${k}: ${g.join('-')}… ${k}!`,row(g.map(x=>stone(x))),{say:`${PHA.from(k,g).filter(Boolean).join(', ')}. ${k}!`})};
 const walk=it=>{const ws=words(it.s),noun=lastNoun(it.s),sb=subj(it.s),tk=ws.filter(isT).map(clean);const out=[b('Read it one word at a time. Point to each word.',chips(ws),{say:sayWords(it.s)})];
  out.push(soundOut(sb));
  if(tk.length)out.push(b(`The words with pink edges are tricky words: ${[...new Set(tk)].join(', ')}. We know them by heart.`,chips(ws)));
  out.push(b('Now read it smoothly, like talking.',`<div class="tv-eq" style="font-size:30px">${esc(it.s)}</div>`,{say:it.s}));
  out.push(b(`Check the picture. Find each thing the words name. Is there ${an(sb)} ${sb}? Is there ${an(noun)} ${noun}? Where are they?`));
  out.push(ynTap('Does the picture match the words?','Does the picture match the words?',scene(it.a,it.b,it.rel),it.yes));
  out.push(rv(it.yes?`yes: the picture matches. ${it.s}`:`no: the words say ${noun}, but the picture shows ${an(it.b)} ${it.b}.`,scene(it.a,it.b,it.rel)));return out};
 const lesson=ex=>[b('Read a sentence one word at a time. Then read it smoothly, and check the picture shows what the words say.'),
   b('A dog is on a log.',chips(words('A dog is on a log.')),{say:'a, dog, is, on, a, log.'}),
   b('Sound out dog: d-o-g… dog! Sound out log: l-o-g… log!',row(['d','o','g'].map(x=>stone(x))),{say:`${['d','o','g'].map(ph).join(', ')}. dog! ${['l','o','g'].map(ph).join(', ')}. log!`}),
   b('Check the picture: is there a dog? Yes. Is there a log? Yes. Is the dog on the log? Yes. So it matches!',scene('dog','log','on')),
   b('If one thing is wrong, it does not match. A dog is in a box? There is no box here, so no!',scene('dog','log','on')),
   ynTap('Your turn! A cat is on a bus. Does the picture match?','Your turn! a, cat, is, on, a, bus. Does the picture match?',`${chips(words('A cat is on a bus.'))}${scene('cat','bed','on')}`,false)];
 T.fix(`R:${s}`,{lesson,walk,ans:it=>it.yes?'yes':'no',cue:it=>`Read each word. Then find the ${subj(it.s)} and the ${lastNoun(it.s)} in the picture.`,
  why:T.mcs([['How do you read a sentence?','One word at a time, then all together',['All at once, fast','Only the first word'],'Point to each word, then read it smoothly, like talking.'],
   ['Why do we check the picture?','To check it shows what the words say',['To count the colours','To skip reading'],'Reading is about meaning. The picture must show what the words say.']])})})();

/* R:10 Super sentences (Year 2): every word matters, the little words most of all */
(function(){const s=S('y2s');if(s<0||!T.U[`R:${s}`])return;
 const KEY=['in','on','onto','under','over','into',"didn't",'not','too'];
 const NO={"The bee didn't land on the flower.":"didn't means did not. The words say the bee did not land on the flower, but the picture shows the bee on the flower.",
  'The kitten is hiding under the bed.':'the words say under the bed, but the picture shows the kitten on top of the bed.',
  'The snail was too slow to reach the cake.':'too slow to reach means the snail never got to the cake. But the picture shows the snail on the cake.'};
 const keys=s1=>[...new Set(words(s1).map(clean).filter(x=>KEY.includes(x)))];
 const walk=it=>{const ws=words(it.s),k=keys(it.s);const out=[b('Read the whole sentence, one word at a time.',chips(ws),{say:it.s})];
  out.push(b(k.length?`Look hard at the little words: ${k.join(', ')}. They tell you where things are, or what did or did not happen.`:'Find who the sentence is about, and what they are doing.',chips(ws,x=>KEY.includes(clean(x)))));
  out.push(b('Don\'t just look for the things in the picture. Check the picture shows what the words say about them.'));
  out.push(ynTap('Does the picture match the words?','Does the picture match the words?',scene(it.a,it.b,it.rel),it.yes));
  out.push(rv(it.yes?`yes: the picture matches. ${it.s}`:`no: ${NO[it.s]||`the words say ${it.s} The picture does not show that.`}`,scene(it.a,it.b,it.rel)));return out};
 const lesson=ex=>[b('Read the whole sentence, then check that the picture shows exactly what it says. Little words like under, over, not and didn\'t can change everything.'),
  b('The dog is sleeping under the bed.',chips(words('The dog is sleeping under the bed.'),x=>clean(x)==='under'),{say:'The dog is sleeping under the bed.'}),
  b('Check: there is a dog and a bed. But the dog is on the bed, not under it. So the picture does not match.',scene('dog','bed','on')),
  ynTap('Your turn! The bird is flying over the house. Does the picture match?','Your turn! The bird is flying over the house. Does the picture match?',`${chips(words('The bird is flying over the house.'),x=>clean(x)==='over')}${scene('bird','house','over')}`,true)];
 T.fix(`R:${s}`,{lesson,walk,ans:it=>it.yes?'yes':'no',cue:it=>{const k=keys(it.s);return k.length?`Read every word. Check the little word${k.length>1?'s':''} ${k.join(', ')} against the picture.`:'Read every word. Does the picture show what the words say?'},
  why:T.mcs([['Why do we check the picture?','To check it shows what we read',['To count the colours','To skip reading'],'Reading is about meaning. The picture must show what the words say.'],
   ['The dog did not jump in the pond. Which words tell you it did not happen?','did not',['the dog','the pond'],'did not tells you it did not happen. A picture of the dog in the pond would not match.'],
   ['How do you read a sentence in Year 2?','Read it all, then check every word',['Read the first word only','Look at the picture, then guess'],'Every word matters: little words like under or not change the meaning.']])})})();
})();
