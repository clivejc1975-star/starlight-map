/* audit 7 Dec 2026: fixes for the units in packet english-spelling-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Bee Garden spelling, Reception to Year 2 (L:f-sp:*). One shared shape for every build-spelling walk:
   1. say it slowly (sounds counted, or beats clapped), 2. what to listen for, said as a sound and never written as the answer letters,
   3. a TAP on the tricky part, shown as an empty gold gap (the letters are never on screen before she taps),
   4. [reveal] the rule for THIS word and the whole word letter by letter.
   Lessons: the rule with a worked example that is NOT in the step's question bank, then the same steps on a second word
   that is not in the bank either, ending on her TAP. The hint strip shows only a short cue, never the letters. */
(function(){const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,strip=T.strip,esc=T.esc;
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const big=it=>strip(it&&it.big||'');
const opts=it=>T.choices(it);
const spelt=w=>[...w].join('-');
const letters=w=>[...w].join(', ');
const VOW='aeiou';

/* ---------- pictures ---------- */
const GOLD='background:#ffe48a;color:#2b2350';
const tiles=(w,marks=[])=>{const on=i=>marks.some(([s,e])=>i>=s&&i<e);
 return `<div class="tv-row">${[...w].map((c,i)=>`<span class="tv-chip" style="min-width:34px;${on(i)?GOLD:''}">${esc(c)}</span>`).join('')}</div>`};
/* the word as empty boxes: the tricky part is ONE gold "?" box (so its length is not given away); show = letters that may be shown */
const gapPic=(w,m,show=[])=>{const g=m&&m[0]||[0,0];let out='';for(let i=0;i<w.length;i++){
  if(i===g[0]){out+=`<span class="tv-chip" style="min-width:46px;${GOLD}">?</span>`;i=g[1]-1;continue}
  out+=`<span class="tv-chip" style="min-width:34px">${show.includes(i)?esc(w[i]):'&nbsp;'}</span>`}
 return `<div class="tv-row">${out}</div>`};
const claps=n=>V.emo('👏',n,{size:40});
const dots=n=>V.emo('🔵',n,{size:34});

/* ---------- sounds ---------- */
/* graphemes (nk is NOT one grapheme: n says ng before k, then k; NC Year 1 "/ŋ/ spelt n before k") */
const SG=['tch','dge','igh','air','ear','sh','ch','th','ng','ck','ph','wh','qu','kn','gn','wr','ll','ss','ff','zz','ai','ay','ee','ea','oa','oo','ar','or','ur','er','ir','ow','ou','oi','oy','ie','ue','ew','aw','ey'];
const NOMAGIC=['have','give','live','love','glove','come','some','one','done','gone','there','here','where','were','are','sure','none','once'];
const SOV={walk:['w','or','k'],talk:['t','or','k'],chalk:['ch','or','k'],know:['kn','oa'],love:['l','u','v'],glove:['g','l','u','v'],live:['l','i','v'],give:['g','i','v'],these:['th','e_e','z'],new:['n','yoo'],dance:['d','ar','n','s']};
const sounds=w=>{w=w.toLowerCase();if(SOV[w])return SOV[w].slice();const out=[];let i=0;while(i<w.length){const g=SG.find(x=>w.startsWith(x,i))||w[i];out.push(g);i+=g.length}
 if(out.length>=2&&out[out.length-1]==='e'&&(!NOMAGIC.includes(w)||/ve$/.test(w))&&(out.length>=3||/[cg]e$/.test(w))){out.pop();const n=out.length-1;if(out[n]==='g')out[n]='j';else if(out[n]==='c')out[n]='s';
  const v=out.length-2;if(!NOMAGIC.includes(w)&&/^[aeiou]$/.test(out[v]||'')&&!/[aeiou]/.test(out[v+1]))out[v]+='_e'}
 out.forEach((g,k)=>{const pw=out[k-1],nx=out[k+1]||'';
  if(g==='c'&&/^[eiy]/.test(nx))out[k]='s';
  else if(g==='n'&&nx==='k')out[k]='ng';
  else if(g==='a'&&nx==='ll')out[k]='or';
  else if(g==='a'&&(pw==='w'||pw==='qu')&&!['g','x','ck','ng'].includes(nx))out[k]='o';
  else if(g==='or'&&pw==='w')out[k]='ur';
  else if(g==='ar'&&pw==='w')out[k]='or'});
 return out};
/* phonemes for counting: x is k + s, qu is k + w */
const phon=w=>sounds(w).flatMap(g=>g==='x'?['k','s']:g==='qu'?['k','w']:[g]);
/* how a UK voice should say each sound: short vowels with a key word, so a lone "a" is not read as "ay" or "uh" */
const PHS={a:'a like in cat',e:'e like in egg',i:'i like in ink',o:'o like in on',u:'u like in up',b:'buh',c:'kuh',d:'duh',f:'fff',g:'guh',h:'huh',j:'juh',k:'kuh',l:'lll',m:'mmm',n:'nnn',p:'puh',r:'rrr',s:'sss',t:'tuh',v:'vvv',w:'wuh',y:'yuh',z:'zzz',x:'ks',
 ck:'kuh',ll:'lll',ss:'sss',ff:'fff',zz:'zzz',qu:'kwuh',sh:'shhh',ch:'chuh',th:'thhh',ng:'ng',ai:'ay',ee:'ee',igh:'eye',oa:'oh',oo:'oo',ar:'ah',or:'or',ur:'er',ow:'ow',oi:'oy',er:'er',air:'air',ear:'ear',ph:'fff',dge:'juh',kn:'nnn',gn:'nnn',wr:'rrr',tch:'chuh',ey:'ee',
 a_e:'ay',e_e:'ee',i_e:'eye',o_e:'oh',u_e:'yoo',ay:'ay',ou:'ow',ie:'eye',ea:'ee',oy:'oy',ir:'er',ue:'oo',aw:'or',ew:'oo',wh:'wuh',yoo:'yoo'};
const PS=g=>PHS[g]||g;
/* beats (syllables) for longer words, and how the voice should say each beat */
const SYL={};`kitch-en kit-ten fam-i-ly fun-ny hap-py par-ty sun-ny ver-y pup-py Mon-day Tues-day Wed-nes-day Thurs-day Fri-day Sat-ur-day Sun-day cit-y fan-cy pen-cil wan-der to-wards oth-er moth-er broth-er smoth-er noth-ing don-key mon-key hon-ey chim-ney val-ley al-ways tel-e-vi-sion trea-sure plea-sure u-su-al ta-ble ap-ple lit-tle cam-el tun-nel met-al ped-al fos-sil bot-tle puz-zle trav-el mid-dle tick-le shov-el bar-rel wal-let wor-ship to-day in-to peo-ple`.split(/\s+/).forEach(s=>SYL[s.replace(/-/g,'')]=s.split('-'));
const SYS={mother:['muh','ther'],other:['uh','ther'],brother:['bruh','ther'],smother:['smuh','ther'],nothing:['nuh','thing'],monkey:['mung','kee'],donkey:['dong','kee'],honey:['huh','nee'],chimney:['chim','nee'],valley:['val','ee'],always:['orl','ways'],
 treasure:['treh','zhuh'],pleasure:['pleh','zhuh'],usual:['yoo','zhoo','ul'],television:['tel','eh','vi','zhun'],table:['tay','bul'],apple:['ap','ul'],little:['lit','ul'],camel:['cam','ul'],tunnel:['tun','ul'],metal:['met','ul'],pedal:['ped','ul'],fossil:['foss','ul'],bottle:['bot','ul'],puzzle:['puz','ul'],travel:['trav','ul'],
 middle:['mid','ul'],tickle:['tick','ul'],shovel:['shuv','ul'],barrel:['ba','rul'],pencil:['pen','sul'],city:['sit','ee'],fancy:['fan','see'],wander:['won','der'],towards:['tuh','wordz'],wallet:['wol','it'],worship:['wur','ship'],
 Monday:['Mun','day'],Tuesday:['Tyooz','day'],Wednesday:['Wed','nez','day'],Thursday:['Thurz','day'],Friday:['Fry','day'],Saturday:['Sat','ur','day'],Sunday:['Sun','day'],
 kitchen:['kitch','en'],kitten:['kit','en'],very:['veh','ree'],party:['par','tee'],happy:['hap','ee'],funny:['fun','ee'],sunny:['sun','ee'],family:['fam','i','lee'],puppy:['pup','ee'],today:['tuh','day'],people:['pee','pul'],into:['in','too']};
/* first beat: count the sounds, or clap the beats */
const countBeat=w=>{const sy=SYL[w];if(sy&&sy.length>1){const s=SYS[w]||sy;return b(`Say it slowly and clap the beats: ${sy.length} claps.`,claps(sy.length),{say:`Say it slowly and clap: ${s.join(', ')}. ${sy.length} claps.`})}
 const p=phon(w);return b(`Say it slowly. Count the sounds: ${p.length}.`,dots(p.length),{say:`Say it slowly: ${p.map(PS).join(', ')}. ${p.length} sounds.`})};

/* ---------- the build-spelling walk ----------
   o = {m: marks for the reveal, first: beat that replaces the count, pre: [beats], taps: [{q, qs, opts:[right,...wrong], m, show, no}], why, whySay} */
const tapBeat=(w,t,m)=>{const op=sh(t.opts);return{text:t.q||'Which spelling goes in the gap?',say:t.qs||t.q||'Which spelling goes in the gold gap? You choose!',html:gapPic(w,t.m||m,t.show||[]),tap:{opts:op.map(esc),ans:op.indexOf(t.opts[0]),no:t.no||'Not that one. Listen again, and think about the rule.'}}};
const BW=(w,o)=>{const out=[o.first||countBeat(w)];(o.pre||[]).forEach(x=>out.push(typeof x==='string'?b(x):x));
 (o.taps||[]).forEach(t=>{if(t.before)out.push(t.before);out.push(tapBeat(w,t,o.m))});
 out.push(rv(w.length===1?`${o.why} So we write it: ${w}.`:`${o.why} So we spell it ${spelt(w)}: ${w}.`,tiles(w,o.m||[]),{say:`${o.whySay||o.why} ${w}. ${letters(w)}. ${w}.`}));return out};
/* lesson for a "Spell the word" step: the rule with an example outside the bank, then her own try on another word outside the bank, ending on her TAP */
const lesBuild=(intro,practice,walkW)=>()=>{const out=intro.map(x=>typeof x==='string'?b(x):x);const w=pick(practice);
 out.push(b('Now you try one.',null,{say:`Now you try one. The word is ${w}.`}));out.push(...walkW(w).filter(x=>!x.reveal));return out};
const lc=s=>/^I\b/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1);
const mcs=T.mcs;
const SP=(key,o)=>{const walkW=w=>BW(w,o.info(w));T.fix(key,{lesson:lesBuild(o.intro,o.practice,walkW),walk:it=>walkW(it.word),cue:o.cue,why:mcs(o.q)})};
const posOf=(w,m)=>m[0][0]===0?'start':m[0][1]>=w.length?'end':'middle';
const firstOf=(w,list)=>{for(const c of list.slice().sort((a,b)=>b.length-a.length)){const i=w.indexOf(c);if(i>=0)return{c,m:[[i,i+c.length]]}}return{c:'',m:[]}};

/* ======================= Reception ======================= */

/* Three-letter words: one letter for each sound; taps on the first and the middle sound (the vowel is the usual slip) */
const VKEY={a:'cat',e:'egg',i:'ink',o:'on',u:'up'};
SP('L:f-sp:Three-letter words',{
 intro:['To spell a word, say it slowly and listen for each sound. Then write one letter for each sound.',
  b('cat: c, a, t. Three sounds, three letters.',V.chips(['c','a','t']),{say:'cat. kuh, a like in cat, tuh. Three sounds, three letters: c, a, t.'})],
 practice:['pen','hop','sun','map','bed','rug'],
 info:w=>{const p=sounds(w),x=/x$/.test(w);const SAMEL={c:'k',k:'c',g:'j',j:'g',s:'cz',z:'s'};const firstNo=sh('bcdfghjklmnprstvwz'.split('').filter(c=>c!==w[0]&&!(SAMEL[w[0]]||'').includes(c))).slice(0,2);const vNo=sh(VOW.split('').filter(c=>c!==w[1])).slice(0,2);
  return{m:[],
   taps:[{q:'Which letter makes the first sound?',qs:`Which letter makes the first sound, ${PS(p[0])}?`,opts:[w[0],...firstNo],m:[[0,1]],no:'Listen to the first sound again.'},
    {q:'Which letter makes the middle sound?',qs:`Which letter makes the middle sound, ${PS(w[1])}?`,opts:[w[1],...vNo],m:[[1,2]],no:`Listen again: it is the sound at the start of ${VKEY[w[1]]==='cat'?'ant':VKEY[w[1]]}.`},
    ...(x?[{q:'The last two sounds, k and s, are spelt with ONE letter. Which one?',qs:'The last two sounds, kuh and sss, are spelt with one letter. Which one?',opts:['x','s','k'],m:[[2,3]],no:'Which one letter says k and s together?'}]:[])],
   why:x?`${w[0]} for the first sound, ${w[1]} for the middle sound, and x for the k and s sounds together.`:`One letter for each sound: ${letters(w)}.`}},
 cue:it=>/x$/.test(it&&it.word||'')?'Say it slowly. Listen to the end: one letter spells two sounds there.':'Say it slowly. Write one letter for each sound.',
 q:[['How do we spell a short word like sat?','Say each sound and write a letter for each one',['Guess the letters','Write the first letter only'],'Say it slowly: s, a, t. Each sound gets its own letter.'],
  ['How many letters does cat have?','3, one for each sound',['2','5'],'Say it slowly: c, a, t. Three sounds, so three letters.'],
  ['Which letter makes the middle sound in hen?','e',['a','i'],'Say it slowly: h, e, n. The middle sound is e, like in egg.']]});

/* sh, ch, th, ng, ck: one sound, two letters */
const DG={sh:{n:'shhh',no:['s','ch']},ch:{n:'chuh',no:['c','sh']},th:{n:'thhh',no:['t','sh']},ng:{n:'ng',no:['n','gn']},ck:{n:'kuh',no:['k','c']}};
SP('L:f-sp:sh, ch, th, ng, ck',{
 intro:['Some sounds need two letters. Two letters, one sound!',
  b('shed: sh, e, d. The sh sound is spelt with s and h together.',tiles('shed',[[0,2]]),{say:'shed. shhh, e like in egg, duh. The shhh sound is spelt with s and h together.'}),
  b('Five pairs to learn: sh, ch, th, ng and ck. Each pair makes one sound.',V.chips(['sh','ch','th','ng','ck']),{say:'Five pairs to learn: s h, c h, t h, n g, and c k. Each pair makes one sound.'}),
  b('ck comes at the end, straight after a short, quick sound, like the o in lock.',tiles('lock',[[2,4]]),{say:'c k comes at the end, straight after a short, quick sound, like the o in lock.'})],
 practice:['chop','bath','king','shut','neck'],
 info:w=>{const f=firstOf(w,['sh','ch','th','ng','ck']),d=DG[f.c],pos=posOf(w,f.m);
  const pre=f.c==='ck'?b('Listen to the sound at the end. It comes straight after a short, quick sound. It needs two letters.',null,{say:'Listen to the kuh sound at the end. It comes straight after a short, quick sound. It needs two letters.'})
   :b(`Listen to the sound at the ${pos}. It is one sound, but it needs two letters.`,null,{say:`Listen to the ${d.n} sound at the ${pos}. It is one sound, but it needs two letters.`});
  const v=w[w.length-3];
  return{m:f.m,pre:[pre],taps:[{q:'Which letters spell that sound?',qs:'Which letters spell that sound? You choose!',opts:[f.c,...d.no]}],
   why:f.c==='ck'?`Straight after the short ${v} sound, the k sound at the end is spelt c and k together: ck.`:`The ${d.n} sound is spelt with two letters, ${f.c[0]} and ${f.c[1]}: ${f.c}.`,
   whySay:f.c==='ck'?`Straight after the short vowel, like in ${VKEY[v]}, the kuh sound at the end is spelt c and k together.`:`The ${d.n} sound is spelt with two letters, ${f.c[0]} and ${f.c[1]}.`}},
 cue:'Say it slowly. Which sound needs two letters?',
 q:[['How many sounds does sh make?','One sound, from two letters',['Two sounds','No sound'],'s and h together make one sound: sh, as in ship.'],
  ['Duck ends with the k sound. How do we spell it?','ck, because it comes straight after a short, quick sound',['k on its own','c on its own'],'In duck, the k sound comes straight after the short u sound, so it is spelt ck.'],
  ['Which letters make the first sound in chip?','ch',['c','sh'],'Say it slowly: ch, i, p. The first sound is ch, spelt with c and h.']]});

/* ai, ee, igh, oa, oo, ar, or: a long sound needs two or three letters (distractors make a different sound, so the choice can be worked out) */
const LG={ai:{n:'ay',no:['a','oa']},ee:{n:'ee',no:['e','oo']},igh:{n:'eye',no:['i','ai']},oa:{n:'oh',no:['o','ai']},oo:{n:'oo',no:['o','ee']},ar:{n:'ar',ns:'ah',no:['a','or']},or:{n:'or',no:['o','ar']}};
SP('L:f-sp:ai, ee, igh, oa, oo, ar, or',{
 intro:['Some sounds are long. A long sound often needs two or three letters: ai, ee, igh, oa, oo, ar and or.',
  b('goat: g, oa, t. In goat, the long oh sound is spelt oa.',tiles('goat',[[1,3]]),{say:'goat. guh, oh, tuh. In goat, the long oh sound is spelt o, a.'}),
  b('Listen for the long sound. Then pick the letters that make that sound.',V.chips(['ai: ay','ee: ee','igh: eye','oa: oh','oo: oo','ar: ar','or: or']),{say:'Listen for the long sound. Then pick the letters that make that sound. a i says ay. e e says ee. i g h says eye. o a says oh. o o says oo. a r says ah. o r says or.'})],
 practice:['sail','week','road','pool','park','corn','right'],
 info:w=>{const f=firstOf(w,Object.keys(LG)),d=LG[f.c],pos=posOf(w,f.m);const where=pos==='end'?' at the end':pos==='start'?' at the start':' in the middle';
  return{m:f.m,pre:[b(`Listen to the long sound${where}. It needs more than one letter.`,null,{say:`Listen to the long ${d.ns||d.n} sound${where}. It needs more than one letter.`})],
   taps:[{q:'Which letters spell that long sound?',qs:`Which letters spell the ${d.ns||d.n} sound? You choose!`,opts:[f.c,...d.no]}],
   why:`In ${w}, the long ${d.n} sound is spelt ${f.c}.`,whySay:`In ${w}, the long ${d.ns||d.n} sound is spelt ${[...f.c].join(', ')}.`}},
 cue:'Say it slowly. Which long sound needs two or three letters?',
 q:[['In night, which letters make the eye sound?','igh',['i','n'],'igh: three letters, one sound, like in light and night.'],
  ['Why is rain not spelt ran?','rain has the long ay sound, spelt ai; ran has a short sound',['rain is a longer word','rain is wet'],'Say them: ran, rain. In rain the sound is long, ay, so it needs two letters: ai.'],
  ['Which word has the long oo sound?','moon',['mop','man'],'moon: m, oo, n. The two o letters together make the long oo sound.']]});

/* tricky words (Reception and Year 1): the tricky sound is NAMED, never spelt, before her tap */
const TS={the:'the uh sound at the end',to:'the oo sound at the end',I:'the whole word: it is just one letter',no:'the oh sound at the end',go:'the oh sound at the end',so:'the oh sound at the end',into:'the oo sound at the end',
 he:'the ee sound at the end',she:'the ee sound at the end',we:'the ee sound at the end',me:'the ee sound at the end',be:'the ee sound at the end',was:'the end: it sounds like oz',you:'the oo sound at the end',they:'the ay sound at the end',
 all:'the whole word: it sounds like orl',are:'the whole word: it sounds like ar',my:'the eye sound at the end',by:'the eye sound at the end',her:'the er sound at the end',
 a:'the whole word: it is just one letter, and often sounds like uh',do:'the oo sound at the end',today:'the oo sound in the first beat',of:'the whole word: it sounds like ov',said:'the eh sound in the middle',says:'the eh sound in the middle',were:'the er sound at the end',
 is:'the z sound at the end',his:'the z sound at the end',has:'the z sound at the end',your:'the or sound at the end',here:'the ear sound at the end',there:'the air sound at the end',where:'the w sound at the start',
 love:'the uh sound in the middle',come:'the uh sound in the middle',some:'the uh sound in the middle',one:'the start: it sounds like wuh, but there is no w',once:'the start: it sounds like wuh, but there is no w',ask:'the ar sound at the start',friend:'the eh sound in the middle',
 school:'the k sound after the s',put:'the oo sound in the middle',push:'the oo sound in the middle',pull:'the oo sound in the middle',full:'the oo sound in the middle',house:'the ow sound in the middle',our:'the whole word: it sounds like ow-er',
 little:'the end: the t sound, then the ul sound',people:'the ee sound in the first beat',oh:'the whole word: it sounds like oh',could:'the oo sound in the middle'};
/* gap options: no option may make a different real word that sounds the same (too, bee, bye, hear, yew, sow...) */
const TALT={the:['u','a'],to:['u','ew'],I:['i'],no:['oa','ow'],go:['oa','ow'],so:['oa','oe'],into:['too','tu'],he:['ee','ea'],she:['ee','ea'],we:['ea','ie'],me:['ee','ea'],be:['ea','ey'],was:['oz','oss'],you:['oo','u'],they:['ay','a'],all:['orl','ol'],are:['ar','ah'],my:['igh','i'],by:['igh','i'],her:['ur','ir'],
 a:['u','ah'],do:['oo','u'],today:['oo','u'],of:['ov','uv'],said:['e','ea'],says:['e','ai'],were:['er','ur'],is:['z','zz'],his:['z','zz'],has:['z','zz'],your:['or','oor'],here:['eer','ier'],there:['air','are'],where:['w','hw'],
 love:['u','oo'],come:['u','oo'],some:['u','oo'],one:['w','wo'],once:['w','wo'],ask:['ar','ah'],friend:['e','ea'],school:['k','c'],put:['oo','ou'],push:['oo','ou'],pull:['oo','ou'],full:['oo','ou'],house:['ow','o'],our:['owr','ower'],little:['tel','tul'],people:['ee','e'],oh:['o','oe'],could:['oo','u']};
/* notes for the reveal; words that sound like another word say which one this is */
const TNOTE={here:'In here, meaning this place, the ear sound is spelt ere. (hear, with your ears, is a different word.)',there:'In there, meaning that place, the air sound is spelt ere.',to:'The o says oo here. (too and two are different words.)',
 be:'The e says its name, ee. (bee, the insect, is a different word.)',by:'The y says eye at the end. (bye, as in goodbye, is a different word.)',no:'The o says its name, oh. Nothing else is needed.',so:'The o says its name, oh. Nothing else is needed.',
 one:'There is no w: it starts with o and ends with e.',once:'There is no w: it starts with o, and the s sound at the end is spelt ce.',our:'It sounds like ow-er, but it is spelt our. (hour is a different word.)',
 the:'The e says uh here.',was:'The a says o, and the s says z.',all:'The a says or, and there are two letters l.',a:'Just one letter. It often sounds like uh.',were:'After w, the er sound here is spelt ere.',
 love:'The o says uh, and English words hardly ever end in v, so we add e.'};
const SAMEW=['to','be','by','no','so','one','our','here','there','I'];
const tricky=w=>{const d=T.trick[w]||{m:[[0,w.length]],note:'Learn this word by heart.'};const ch=w.slice(d.m[0][0],d.m[0][1]);
 const note=TNOTE[w]||d.note;const sy=SYL[w];
 return{m:d.m,first:sy&&sy.length>1?countBeat(w):b('Say it slowly, one sound at a time. Sound out the parts you can.',null,{say:`Say it slowly, one sound at a time: ${w}. Sound out the parts you can.`}),
  pre:[...(SAMEW.includes(w)?[b('Listen to the sentence. It tells you which word this is.')]:[]),b(`The tricky bit is ${TS[w]||'the part that is not spelt the way it sounds'}. Which spelling does this word use?`)],
  taps:[{q:'Which spelling goes in the gap?',opts:[ch,...(TALT[w]||[]).filter(x=>x!==ch)].slice(0,3),no:'Not that one. This is a tricky word: picture how it looks.'}],
  why:`The tricky bit: ${lc(note)}`}};
SP('L:f-sp:Reception tricky words',{
 intro:['Tricky words have a part that is not spelt the way it sounds. Sound out the easy parts, then learn the tricky bit by heart.',
  b('of: it sounds like ov, but the v sound is spelt f. The f is the tricky bit.',tiles('of',[[1,2]]),{say:'of. It sounds like ov, but the vvv sound is spelt f. The f is the tricky bit.'})],
 practice:['do','so','his','by'],info:tricky,
 cue:'Sound out the parts you can. Then remember the tricky bit.',
 q:[['What is a tricky word?','A word with a part that is not spelt the way it sounds',['A very long word','A word with no vowels'],'In the word "the", the e says uh, not eh. That is the tricky bit we learn by heart.'],
  ['How do we learn a tricky word?','Find the tricky bit and practise it',['Skip it','Only say the first letter'],'Spot the tricky bit, like the o in to, which says oo, and remember it.']]});

/* ======================= Year 1 ======================= */

/* Alphabet order: three kinds of question, all taught in the lesson */
const ABC='abcdefghijklmnopqrstuvwxyz';
const row=(from,to,o={})=>V.chips(ABC.slice(Math.max(0,from),Math.min(26,to)).split('').map((c,k)=>{const i=Math.max(0,from)+k;return i===o.q?'?':(o.hi||[]).includes(c)?`<b>${c}</b>`:c}));
const abcKind=it=>{const B=big(it);return B==='ABC order'?'words':B.startsWith('…')?'before':'after'};
T.fix('L:f-sp:Alphabet order',{
 lesson:()=>{const ws=sh(['pen','mat','rug']);const op=sh(ws.slice());return[
  b('The alphabet has 26 letters, always in the same order. Sing it to find your place.'),
  b('What comes next? Sing up to the letter, then say the next one: a, b, c… after c comes d.',row(0,4,{hi:['d']}),{say:'What comes next? Sing up to the letter, then say the next one. a, b, c. After c comes d.'}),
  b('What comes before? Sing up to the letter and stop. The one you sang just before it is the answer: e, f, g… f comes just before g.',row(4,7,{hi:['f']}),{say:'What comes before? Sing up to the letter and stop. The one you sang just before it is the answer. e, f, g. f comes just before g.'}),
  b('Which word comes first? Look only at the first letter of each word: frog, duck. d comes before f, so duck comes first.',V.chips(['<b>f</b>rog','<b>d</b>uck'])),
  {text:`Your turn. Which word comes first in alphabetical order: ${ws.join(', ')}?`,say:`Your turn. Which word comes first in alphabetical order: ${ws.join(', ')}? Look at the first letters.`,html:V.chips(ws.map(w=>`<b>${w[0]}</b>${w.slice(1)}`)),
   tap:{opts:op,ans:op.indexOf('mat'),no:'Look only at the first letters: p, m and r. Which do you sing first?'}}]},
 walk:it=>{const B=big(it),a=A(it),k=abcKind(it);
  if(k==='words'){const ws=opts(it);const fl=ws.map(w=>w[0]);return[b('Look only at the first letter of each word.',V.table(ws.map(w=>[esc(w),`<b>${w[0]}</b>`]))),
   b(`Find these letters in the alphabet: ${fl.join(', ')}. Which one do you reach first when you sing from the start?`,row(0,26,{hi:fl})),
   b('Don\'t choose by how long the word is, or by its last letter. Only the first letter counts.'),
   rv(`${a} comes first, because ${a[0]} comes before ${ws.filter(x=>x!==a).map(x=>x[0]).join(' and ')} in the alphabet.`)]}
  if(k==='before'){const x=B.replace('…','').trim(),i=ABC.indexOf(x);return[b(`Sing the alphabet slowly and stop at ${x}.`,row(i-4,i+1,{hi:[x],q:i-1})),
   b(`Which letter did you sing just before ${x}? Not the one after it.`),rv(`${a} comes just before ${x}: ${ABC.slice(Math.max(0,i-2),i+1).split('').join(', ')}.`,row(i-4,i+1,{hi:[a]}))]}
  const s=B.replace('…','').split(',').map(x=>x.trim()).filter(Boolean),l=s[s.length-1],i=ABC.indexOf(l);
  return[b(`Sing the alphabet up to ${l}.`,row(i-3,i+2,{hi:[l],q:i+1})),b(`What comes straight after ${l}? Not the letter before it: the next one you sing.`),rv(`${s.join(', ')}, ${a}! ${a} comes straight after ${l}.`,row(i-3,i+2,{hi:[a]}))]},
 cue:it=>({words:'Look only at the first letter of each word. Which comes earliest in the alphabet?',before:'Sing the alphabet up to that letter. Which letter did you sing just before it?',after:'Sing the alphabet up to the last letter. What comes straight after it?'})[abcKind(it)],
 why:mcs([['How do you put words in alphabetical order?','Look at the first letter of each word',['Look at the last letter','Count the letters'],'The word whose first letter comes earliest in the alphabet goes first.'],
  ['Ben says umbrella comes before apple, because umbrella is a longer word. Is he right?','No: a comes before u, so apple comes first',['Yes: longer words come first','Yes: umbrella has more letters'],'Only the first letters matter: a for apple, u for umbrella. a comes first in the alphabet, whatever the length of the word.'],
  ['Which letter comes just after m?','n',['l','o'],'Sing it: k, l, m, n. After m comes n. l comes before m.']])});

/* Longer words: two sounds side by side */
SP('L:f-sp:Longer words: frog, jump',{
 intro:['Some words have two sounds side by side, like f and r in frog. Say both, and write both!',
  b('clap: c, l, a, p. The c and l sit side by side at the start. Don\'t lose the l.',tiles('clap',[[0,2]]),{say:'clap. kuh, lll, a like in cat, puh. The c and the l sit side by side at the start. Don\'t lose the l.'})],
 practice:['snap','grin','belt','pond','step'],
 info:w=>{const m0=w.match(/^[^aeiou]{2,}/),m1=w.match(/[^aeiou]{2,}$/);const atStart=!!m0;const c=atStart?m0[0]:m1[0];const m=atStart?[[0,c.length]]:[[w.length-c.length,w.length]];
  const ps=sounds(c).map(PS);
  return{m,pre:[b(`Listen to the ${atStart?'start':'end'}: two sounds sit side by side. Say both.`,null,{say:`Listen to the ${atStart?'start':'end'}: ${ps.join(', ')}. Two sounds sit side by side. Say both.`})],
   taps:[{q:'Which letters go in the gap?',qs:'Which letters go in the gold gap? You choose!',opts:[c,c[0],c[1]],no:'Say it slowly again. Can you hear both sounds?'}],
   why:`Two sounds sit side by side at the ${atStart?'start':'end'}: ${c[0]} and ${c[1]}. We say both, and write both.`}},
 cue:'Say it slowly. Listen for two sounds side by side, and write both.',
 q:[['Why is frog harder to spell than fog?','It has two sounds side by side, f and r',['It has more vowels','It ends in g'],'In frog, f and r sit side by side. Say both sounds, so you write both letters.'],
  ['How many sounds are in jump?','4: j, u, m, p',['3','2'],'Listen carefully at the end: m and p are both there.']]});

/* ff, ll, ss, zz, ck: usually doubled after a short vowel (NC Y1, with its exceptions) */
const FL={ff:'f',ll:'l',ss:'s',zz:'z'};
SP('L:f-sp:ff, ll, ss, zz, ck',{
 intro:['The vowels are a, e, i, o and u. A short vowel is the quick sound, like the e in bed.',
  'In a short word, straight after a short vowel, f, l, s and z at the end are usually doubled. The k sound is spelt ck.',
  b('well: w, e, ll. Short e, so the l is doubled. lock: short o, so ck.',V.chips(['we<b>ll</b>','lo<b>ck</b>'])),
  'A few words break the rule: if, us, bus and yes have just one letter.'],
 practice:['puff','miss','fuzz','pick'],
 info:w=>{const c=['ff','ll','ss','zz','ck'].find(x=>w.endsWith(x));const v=w[w.length-3];const m=[[w.length-2,w.length]];
  return c==='ck'?{m,pre:[b('Listen to the k sound at the end. Is the vowel sound just before it short?',null,{say:`Listen to the kuh sound at the end. Is the vowel sound just before it short, like in ${VKEY[v]}?`})],
    taps:[{q:'Which letters spell the k sound at the end?',qs:'Which letters spell the kuh sound at the end? You choose!',opts:['ck','k','c']}],why:`Straight after the short ${v}, the k sound at the end is spelt ck.`,whySay:`The vowel is short, like in ${VKEY[v]}. Straight after it, the kuh sound at the end is spelt c, k.`}
   :{m,pre:[b('Listen to the last sound. Is the vowel sound just before it short? Remember the rule for f, l, s and z.',null,{say:`Listen to the last sound, ${PS(FL[c])}. Is the vowel sound just before it short, like in ${VKEY[v]}? Remember the rule for f, l, s and z.`})],
    taps:[{q:'Which spelling goes in the gap?',opts:[c,FL[c]],no:'Is the vowel short? Then think about the rule.'}],why:`Short ${v}, then the ${FL[c]} sound at the end of a short word: double it, ${c}.`,whySay:`The vowel is short, like in ${VKEY[v]}. Then the ${PS(FL[c])} sound at the end of a short word: double it.`}},
 cue:'Is the vowel sound short? Remember the rule for f, l, s, z and k at the end of a short word.',
 q:[['Why does bell end in ll?','After a short vowel, f, l, s and z at the end of a short word are usually doubled',['Because it is a sound word','Because b is first'],'Short e, then the l sound at the end: double it. Most short words do this: bell, kiss, off, buzz. A few, like bus and yes, don\'t.'],
  ['Which word follows the doubling rule?','hill',['hil','hilll'],'hill: short i, then ll. Two letters l, not one or three.']]});

/* ay, ou, ie, ea, oy, ir, ue, ew, aw, wh: honest about which choices a rule decides and which are learnt in families */
const P5={ay:{no:['ai','a'],pre:'Listen to the long vowel sound. Where does it sit? It comes at the very end of the word.',ps:'Listen to the ay sound. Where does it sit? It comes at the very end of the word.',why:'At the end of a word, the ay sound is usually spelt ay. (ai goes in the middle, as in rain.)'},
 ou:{no:['ow','o'],pre:'Listen to the ow sound. Is it at the end of the word, or at the start or in the middle?',why:w=>`The ow sound is ${w.startsWith('ou')?'at the start':'in the middle'} of ${w}. There it is often spelt ou. (ow is often at the end, as in cow and how.)`},
 ie:{no:['igh','y'],pre:'Listen to the eye sound at the end of this short word. Picture the word: it belongs to the same family as lie.',why:'In pie, tie and lie, the eye sound at the end is spelt ie. Learn this family.'},
 ea:{no:['ee','e'],pre:'Listen for the ee sound. This word uses a different spelling from see and tree.',why:w=>w==='sea'?'sea, the big salty water, spells the ee sound ea. (see, with your eyes, is a different word.)':`In ${w}, the ee sound is spelt ea, like in sea and seat.`},
 oy:{no:['oi','o'],pre:'Listen to the vowel sound. Where does it sit? It comes at the very end of the word.',ps:'Listen to the oy sound. Where does it sit? It comes at the very end of the word.',why:'At the end of a word, the oy sound is spelt oy. (oi goes in the middle, as in coin.)'},
 ir:{no:['ur','er'],pre:'Listen for the er sound in the middle. Picture the word: it belongs to the same family as first and shirt.',why:'In girl, bird, first and shirt, the er sound is spelt ir. Learn this family.'},
 ue:{no:['ew','oo'],pre:'Listen to the sentence: this word is the colour. Listen for the oo sound at the end.',why:'blue, the colour, ends in ue, like clue and glue. (blew, what the wind did, is a different word.)'},
 ew:{no:['ue','oo'],pre:'Listen for the yoo sound at the end. Picture the word: it belongs to the same family as few and stew.',why:'In new, few and stew, the yoo sound at the end is spelt ew.'},
 aw:{no:['or','au'],pre:'Listen: where does the or sound sit? It comes at the very end of the word.',why:'At the end of a word, the or sound is often spelt aw: saw, paw, draw.'},
 wh:{no:['w','h'],pre:w=>w==='when'?'Listen for the w sound at the start. This word is a question word.':'Listen for the w sound at the start. Picture the word: it belongs to the same family as whale and wheel.',why:w=>w==='when'?'Many question words start with wh: what, when, where, why and which. when is one of them.':`In ${w}, the w sound is spelt wh, like whale and wheel.`}};
const fv=(f,w)=>typeof f==='function'?f(w):f;
SP('L:f-sp:ay, ou, ie, ea, oy, ir, ue, ew, aw, wh',{
 intro:['Some sounds have more than one spelling. Sometimes where the sound sits tells you which to use. Sometimes you learn the words in families.',
  b('tray: the ay sound is at the very end, so it is spelt ay. rain: the ay sound is in the middle, so it is spelt ai.',V.chips(['tr<b>ay</b>','r<b>ai</b>n'])),
  b('shirt, first, third: the er sound is spelt ir in all of them. Learn them as a family.',V.chips(['sh<b>ir</b>t','f<b>ir</b>st','th<b>ir</b>d']))],
 practice:['stay','joy','paw','whip'],
 info:w=>{const f=firstOf(w,Object.keys(P5)),d=P5[f.c];const p=fv(d.pre,w);
  return{m:f.m,pre:[b(p,null,{say:d.ps||p})],taps:[{q:'Which spelling goes in the gap?',opts:[f.c,...d.no]}],why:fv(d.why,w)}},
 cue:'Say it slowly. Where does the tricky sound sit: at the start, in the middle or at the end?',
 q:[['Why is day spelt with ay, not ai?','The ay sound is at the end of the word',['It is a short word','ai is never used'],'ay comes at the end of a word (day, play). ai sits in the middle (rain).'],
  ['How do we spell boy?','boy',['boi','bou'],'At the end of a word, the oy sound is spelt oy. oi goes in the middle, as in coin.']]});

/* Magic e: the vowel says its name because of the e on the end. Distractors: the vowel alone (short), or another vowel with e (wrong sound) */
const VN={a:'ay',e:'ee',i:'eye',o:'oh',u:'yoo'};
const SHORTW={a:'cap',e:'pet',i:'bit',o:'hop',u:'cub'};
const OTHERV={a:'o',e:'a',i:'a',o:'a',u:'o'};
SP('L:f-sp:Magic e: make, like, home',{
 intro:['A magic e at the end jumps back over one letter and makes the vowel say its name.',
  b('kit, add e: kite. The e on the end makes the i say its name, eye.',V.chips(['kit','→','kit<b>e</b>']),{say:'kit. Add e: kite. The e on the end makes the i say its name, eye.'}),
  b('cap, add e: cape. Now the vowel says ay.',V.chips(['cap','→','cap<b>e</b>']),{say:'cap. Add e: cape. Now the vowel says ay.'})],
 practice:['cone','lake','five','mule'],
 info:w=>{const mm=w.match(/([aeiou])([^aeiou])e$/);const v=mm[1],i=w.length-3;
  return{m:[[i,i+1],[w.length-1,w.length]],
   pre:[b(`Listen to the vowel sound: it says its name, ${VN[v]}. On its own, it would be short, like in ${SHORTW[v]}. What makes it say its name?`)],
   taps:[{q:'Which spelling makes the long sound here?',qs:`Which spelling makes the ${VN[v]} sound here? You choose!`,opts:[`${v}-e`,v,`${OTHERV[v]}-e`],m:[[i,i+1]],no:'Listen: which vowel says its name here? And what makes it long?'}],
   why:`The e at the end makes the ${v} say its name, ${VN[v]}: ${v}-e.`}},
 cue:'Listen: does the vowel say its name? What makes it do that?',
 q:[['What does the magic e do?','It makes the vowel say its name',['It says e out loud','It makes the word mean more than one'],'In cake, the e is silent, but it makes the a say ay.'],
  ['Which word has a magic e?','bike',['bit','bed'],'bike: i, k, e. The e makes the i say eye.']]});

/* tch, ve, nk, k and y: each rule taught with its own example */
const TCHI=w=>{
 if(/tch/.test(w)){const i=w.indexOf('tch'),v=w[i-1];return{m:[[i,i+3]],pre:[b('Listen to the ch sound. Is the vowel sound just before it short?',null,{say:`Listen to the chuh sound. Is the vowel sound just before it short, like in ${VKEY[v]}?`})],
  taps:[{q:'Which letters spell the ch sound?',qs:'Which letters spell the chuh sound? You choose!',opts:['tch','ch','sh']}],why:`Straight after the short ${v}, the ch sound is usually spelt tch.`,whySay:`Straight after the short vowel, like in ${VKEY[v]}, the chuh sound is usually spelt t, c, h.`}}
 if(/ve$/.test(w)){const taps=[],pre=[];const lv=/love$/.test(w);
  if(lv)taps.push({before:b('Careful: the uh sound in the middle has a surprise spelling, the same as in come and some.'),q:'Which letter spells the uh sound?',qs:'Which letter spells the uh sound? You choose!',opts:['o','u','oo'],m:[[w.length-3,w.length-2]]});
  taps.push({before:b(`${lv?'Now listen':'Listen'} to the last sound. Can an English word end with just v?`,null,{say:`${lv?'Now listen':'Listen'} to the last sound, vvv. Can an English word end with just v?`}),q:'Which letters go at the end?',qs:'Which letters go at the end? You choose!',opts:['ve','v','f'],m:[[w.length-2,w.length]]});
  return{m:lv?[[w.length-3,w.length-2],[w.length-2,w.length]]:[[w.length-2,w.length]],pre,taps,why:(lv?'The uh sound is spelt o, like in come and some. ':'')+'English words hardly ever end in v, so we add e: ve.'}}
 if(/nk/.test(w)){const i=w.indexOf('nk');return{m:[[i,i+2]],pre:[b('Listen to the end: the ng sound, then k.',null,{say:'Listen to the end: ng, then kuh.'})],taps:[{q:'Which letters spell the end?',qs:'Which letters spell the end? You choose!',opts:['nk','ngk','nc']}],why:'Before k, the ng sound is spelt with just n: nk.'}}
 if(/y$/.test(w)){return{m:[[w.length-1,w.length]],pre:[b('Listen to the ee sound at the very end. This word has more than one beat.')],taps:[{q:'Which spelling goes in the gap?',opts:['y','ee','ey']}],why:'At the end of a word with more than one beat, the ee sound is usually spelt y.'}}
 const i=w.indexOf('k');return{m:[[i,i+1]],pre:[b(`Listen to the k sound. The sound straight after it is ${w[i+1]}.`,null,{say:`Listen to the kuh sound. The sound straight after it is ${PS(w[i+1])}.`})],
  taps:[{q:'Which letter spells the k sound here?',qs:'Which letter spells the kuh sound here? You choose!',opts:['k','c','ck']}],why:'Before e, i or y, the k sound is spelt k, not c: a c there would say s.'}};
const tchKind=w=>/tch/.test(w)?'tch':/ve$/.test(w)?'ve':/nk/.test(w)?'nk':/y$/.test(w)?'y':'k';
SP('L:f-sp:tch, ve, nk, k and y',{
 intro:['Five spelling rules. Each one has an example.',
  b('witch: short i, then the ch sound, so it is spelt tch. A few words, like much, such, rich and which, just use ch.',V.chips(['wi<b>tch</b>'])),
  b('five: English words hardly ever end in v, so we add e.',V.chips(['fi<b>ve</b>'])),
  b('wink: before k, the ng sound is spelt n.',V.chips(['wi<b>nk</b>']),{say:'wink. Before k, the ng sound is spelt n.'}),
  b('kid: before e, i or y, the k sound is spelt k, not c.',V.chips(['<b>k</b>id'])),
  b('puppy: at the end of a word with more than one beat, the ee sound is usually spelt y. In short words like my, the y says eye.',V.chips(['pupp<b>y</b>']))],
 practice:['witch','five','wink','kid','puppy','ditch'],info:TCHI,
 cue:it=>({tch:'Is the vowel sound before the ch sound short?',ve:'Listen to the last sound. Can an English word end in just v?',nk:'Listen to the end: the ng sound, then k.',k:'Which letter spells the k sound before e, i or y?',y:'Listen to the ee sound at the end of a word with more than one beat.'})[tchKind(it&&it.word||'')],
 q:[['Why does have end in e?','English words hardly ever end in v',['The a says ay','It is a long word'],'have, give, live: we add e because English words hardly ever end in v.'],
  ['Why is catch spelt with tch?','The ch sound comes straight after a short vowel',['It is at the start','It is a long word'],'Short vowel, then the ch sound: usually tch, like catch and fetch. A few words, like much and rich, are different.'],
  ['Why is party spelt with y at the end?','At the end of a longer word, the ee sound is usually spelt y',['y always says ee','The word is about fun'],'party has two beats, so the ee sound at the end is spelt y. In short words like my, the y says eye.']]});

/* Adding s and es: the extra beat test (NC Y1), z included */
T.fix('L:f-sp:Adding s and es',{
 lesson:()=>{const op=sh(['peaches','peachs']);return[b('To make more than one, most words just add s: one coat, two coats.',V.chips(['coat','+','s'])),
  b('Say the plural. If you hear an extra beat at the end, add es. That happens after s, x, z, sh and ch: one buzz, two buzzes. buzz-es.',V.chips(['buzz','+','es']),{say:'Say the plural. If you hear an extra beat at the end, add e s. That happens after s, x, z, s h and c h. One buzz, two buzzes. Buzz, es.'}),
  b('Your turn: one peach, two … Look at the end of peach. Does it end in s, x, z, sh or ch?',tiles('peach',[[3,5]])),
  {text:'Which is the right spelling?',say:'One peach, two peaches. Which is the right spelling?',html:V.big('One peach, two …'),tap:{opts:op,ans:op.indexOf('peaches'),no:'peach ends in ch, and peaches has an extra beat.'}}]},
 walk:it=>{const a=(big(it).match(/One (\w+)/)||[])[1]||'',p=A(it);const e=(a.match(/(sh|ch|ss|zz|s|x|z)$/)||[''])[0];const es=p.endsWith('es')&&!!e;
  return[b(`Look at the end of ${a}.`,tiles(a,[[a.length-(e.length||1),a.length]])),
   b(`Does ${a} end in s, x, z, sh or ch? Say the plural out loud. Can you hear an extra beat at the end?`),
   rv(es?`${a} ends in ${e==='ss'?'s':e==='zz'?'z':e}, and you can hear an extra beat. So we add es: ${p}.`:`${a} does not end in s, x, z, sh or ch, and there is no extra beat. So we just add s: ${p}.`,V.chips([esc(a),'+',es?'es':'s']))]},
 cue:'Look at the end of the word. Can you hear an extra beat when you say the plural?',
 why:mcs([['Why is it foxes, not foxs?','fox ends in x, so we add es',['Fox is a long word','All animals add es'],'After s, x, z, sh or ch we add es, and you can hear the extra beat: fox-es.'],
  ['Which plural just adds s?','cats',['boxes','dishes'],'cat does not end in s, x, z, sh or ch, and cats has no extra beat, so it just adds s.']])});

/* Adding ing, ed, er: root word + ending; the ending is chosen from the meaning, never shown first */
const EDS=r=>/[td]$/.test(r)?'id':/(p|k|s|sh|ch|f|x|ck)$/.test(r)?'t':'d';
const ERM={buzzer:'a thing that buzzes',quicker:'more quick',longer:'more long',farmer:'a person who farms'};
const morphFirst=(w,r)=>b('Split it: the root word, then the ending.',V.chips([esc(r),'+','?']),{say:`${w}. Split it: ${r}, and an ending.`});
const keys=n=>[...Array(n).keys()];
SP('L:f-sp:Adding ing, ed, er',{
 intro:['Find the root word, then add the ending. For these words the root word does not change.',
  b('look + ing = looking: it is happening now.',V.chips(['look','+','ing'])),
  b('walk + ed = walked: it already happened. The ending sounds like t, but when we add it to a root word we write ed.',V.chips(['walk','+','ed'])),
  b('teach + er = teacher: a person who teaches.',V.chips(['teach','+','er']))],
 practice:['melted','farmer','camping'],
 info:w=>{const m=w.match(/^(.*?)(ing|ed|er)$/),r=m[1],s=m[2];
  const pre={ing:'It tells us it is happening now. Which ending shows that?',ed:'It tells us it already happened. You might hear t, d or id at the end. Which ending shows the past?',er:/^more/.test(ERM[w]||'')?'It means more. Which ending shows that?':'It means a person or thing that does it. Which ending shows that?'}[s];
  return{m:[[r.length,w.length]],first:morphFirst(w,r),pre:[b(pre)],taps:[{q:'Which ending goes in the gap?',qs:'Which ending goes in the gold gap? You choose!',opts:[s,...{ing:['in','eng'],ed:['t','d'],er:['a','ur']}[s]],show:keys(r.length)}],
   why:s==='ed'?`The root word ${r} stays the same, and we add ed. Here it sounds like ${EDS(r)}, but when we add the past ending to a root word we write ed.`:s==='er'?`${w} means ${ERM[w]||'a person or thing that does it'}. The root word ${r} stays the same: just add er.`:`The root word ${r} stays the same: just add ing.`}},
 cue:'Split it: the root word, then the ending. Does the root word change?',
 q:[['Why is helped spelt with ed, not t?','We add the past ending ed to help, even though it sounds like t',['Because help ends in p','Because it is a tricky word'],'ed can sound like t, d or id, but when we add it to a root word we still write ed: helped, played, rested.'],
  ['What is the root word in jumping?','jump',['ing','jumpi'],'jumping = jump + ing.']]});

/* Adding er and est (describing words) */
SP('L:f-sp:Adding er and est',{
 intro:['On a describing word, er means more and est means the most. Add them to the root word.',
  b('rich, richer, richest. richer means more rich. richest means the most rich.',V.chips(['rich','richer','richest']))],
 practice:['neater','greenest','thicker','neatest'],
 info:w=>{const m=w.match(/^(.*?)(er|est)$/),r=m[1],e=m[2];
  return{m:[[r.length,w.length]],first:morphFirst(w,r),pre:[b(`Does it mean more ${r}, or the most ${r}?`)],
   taps:[{q:'Which ending goes in the gap?',qs:'Which ending goes in the gold gap? You choose!',opts:e==='er'?['er','est','a']:['est','er','ist'],show:keys(r.length)}],
   why:`${w} means ${e==='er'?'more':'the most'} ${r}, so we add ${e}. The root word ${r} stays the same.`}},
 cue:'Split it: the root word, then the ending. Does it mean more, or the most?',
 q:[['What does est mean in tallest?','the most',['more','not'],'tall, taller (more tall), tallest (the most tall).'],
  ['Which is spelt right?','quicker',['quickker','quikker'],'quick + er: the root word quick does not change.']]});

/* un- words: un means not, or doing the opposite */
const UNM={happy:'not happy',fair:'not fair',kind:'not kind',well:'not well',safe:'not safe',seen:'not seen',hurt:'not hurt',tidy:'not tidy',
 do:'to take back what was done',lock:'to open the lock',zip:'to open the zip',pack:'to take things out of a bag',tie:'to open a knot',load:'to take the load off',plug:'to pull out the plug',fold:'to open out something folded',wrap:'to take the wrapping off'};
SP('L:f-sp:un- words',{
 intro:['un at the front of a word means not, or doing the opposite. The root word does not change.',
  b('un + tidy = untidy: not tidy.',V.chips(['un','+','tidy'])),
  b('un + wrap = unwrap: to take the wrapping off.',V.chips(['un','+','wrap']))],
 practice:['unseen','unfold','unhurt'],
 info:w=>{const r=w.slice(2),mean=UNM[r]||'not '+r;return{m:[[0,2]],first:b('Split it: the beginning, then the root word.',V.chips(['?','+',esc(r)]),{say:`${w}. Split it: a beginning, and ${r}.`}),
  pre:[b(`It means ${mean}. Which beginning means not, or doing the opposite?`)],
  taps:[{q:'Which beginning goes in the gap?',qs:'Which beginning goes in the gold gap? You choose!',opts:['un','on','an'],show:keys(w.length).slice(2)}],
  why:`un means ${/^not/.test(mean)?'not':'doing the opposite'}: ${w} means ${mean}. The root word ${r} does not change.`}},
 cue:'Split it: the beginning, then the root word.',
 q:[['What does un mean in unhappy?','not',['very','again'],'unhappy means not happy.'],
  ['What does unlock mean?','to open the lock',['to lock again','to lock very tight'],'un can mean doing the opposite: unlock, untie, unzip.']]});

/* Compound words: two question kinds (spell it, or find the two words) */
const COMPL=[['foot','ball'],['play','ground'],['farm','yard'],['bed','room'],['black','berry'],['sun','flower'],['rain','bow'],['snow','man'],['tooth','brush'],['butter','fly'],['class','room'],['bath','room'],['cup','cake'],['star','fish'],['lady','bird'],['tea','pot'],['white','board'],['sun','shine'],['pan','cake'],['sun','set']];
const compOf=w=>COMPL.find(([a,c])=>a+c===w)||[w.slice(0,Math.ceil(w.length/2)),w.slice(Math.ceil(w.length/2))];
T.fix('L:f-sp:Compound words',{
 lesson:()=>{const op=sh(['pan + cake','pan + ball','pan + room']);return[b('A compound word is two whole words joined. Spell each part the way you always do, and join them with no gap.'),
  b('sun + set = sunset. sun and set are both real words.',V.chips(['sun','+','set'])),
  b('To find the two words, look for a whole word at the start. Then check: is what is left over a real word too?'),
  {text:'Your turn. Which two words join to make pancake?',say:'Your turn. Which two words join to make pancake?',html:V.big('pancake'),tap:{opts:op,ans:op.indexOf('pan + cake'),no:'Find pan at the start. What is left over?'}}]},
 walk:it=>{if(it.build){const [a,c]=compOf(it.word);const op=sh(['as one word, with no gap','as two words, with a gap','with a dash in the middle']);
   return[b('This word is two whole words joined. Say each one.',V.chips(['?','+','?']),{say:`This word is two whole words joined: ${a}, and ${c}. Say each one.`}),
    b('Spell the first word the way you always do. Then spell the second word.'),
    {text:'How do we write a compound word?',say:'How do we write a compound word? You choose!',tap:{opts:op,ans:op.indexOf('as one word, with no gap'),no:'The two words join up into one word.'}},
    rv(`${a} + ${c} = ${it.word}. Spell each word the way you always do, and join them with no gap: ${spelt(it.word)}.`,V.chips([esc(a),'+',esc(c)]),{say:`${a}, and ${c}, make ${it.word}. ${letters(it.word)}.`})]}
  const w=big(it);const a=A(it);const [x,y]=a.split(' + ');
  return[b(`Look for a whole word at the start of ${w}.`,tiles(w,[[0,x.length]])),b('What is left over? Say it. Is it a real word? Does it match one of the answers?'),
   rv(`${x} + ${y} = ${w}. Both parts are real words.`,V.chips([esc(x),'+',esc(y)]))]},
 cue:it=>it&&it.build?'Spell the first word, then the second word. Nothing changes where they join.':'Find a whole word at the start. Is what is left over a real word too?',
 why:mcs([['What is a compound word?','Two whole words joined together',['A word with a capital letter','A word that rhymes'],'football = foot + ball. Each part is a real word.'],
  ['Which is a compound word?','rainbow',['rabbit','robin'],'rain + bow: both parts are real words, and together they make the meaning. rabbit and robin cannot be split into two real words that make their meaning.']])});

/* Days of the week */
const DY={Monday:{m:[[1,2]],no:['u','oo'],pre:'Listen to the first beat. The uh sound in it has a surprise spelling.',why:'Monday is the Moon\'s day, so the uh sound is spelt o: Mon, then day.'},
 Tuesday:{m:[[1,3]],no:['oo','ew'],pre:'Listen to the first beat: the yoo sound.',why:'The yoo sound in Tuesday is spelt ue: Tues, then day.'},
 Wednesday:{m:[[2,6]],no:['ns','nes'],pre:'When we say it normally, some letters are silent. Say it in your spelling voice, every part, to hear them all.',ps:'When we say it normally, Wenz-day, some letters are silent. Say it in your spelling voice to hear them all: Wed, nes, day.',why:'When we say it normally, Wenz-day, we don\'t hear the d or the e. In your spelling voice, Wed-nes-day, you hear them all.'},
 Thursday:{m:[[2,4]],no:['er','ir'],pre:'Listen to the first beat: the er sound.',why:'In Thursday the er sound is spelt ur: Thurs, then day.'},
 Friday:{m:[[2,3]],no:['igh','y'],pre:'Listen to the first beat: the eye sound.',why:'In Friday the eye sound is spelt with just i: Fri, then day.'},
 Saturday:{m:[[3,5]],no:['er','a'],pre:'Saturday is named after the planet Saturn. Say it in your spelling voice: Sat, then the middle beat, then day.',ps:'Saturday is named after the planet Saturn. Say it in your spelling voice: Sat, ur, day.',why:'Saturday is Saturn\'s day, so the middle beat is spelt ur, like in Saturn: Sat-ur-day.'},
 Sunday:{m:[[0,1]],no:['s'],q:'Which letter goes in the gap: a capital S or a small s?',pre:'Days of the week are names.',why:'Days of the week are names, so Sunday starts with a capital S: Sun, then day.'}};
const dayInfo=w=>{const d=DY[w];const ch=w.slice(d.m[0][0],d.m[0][1]);return{m:d.m,pre:[b('Every day starts with a capital letter and ends in day.'),b(d.pre,null,{say:d.ps||d.pre})],
 taps:[{q:d.q||'Which spelling goes in the gap?',opts:[ch,...d.no]}],why:d.why}};
T.fix('L:f-sp:Days of the week',{
 lesson:ex=>{let cur=null;try{cur=T.ladItem&&T.ladItem()}catch(e){}const cw=cur&&cur.word;const days=Object.keys(DY);
  const w=ex&&ex.word&&DY[ex.word]&&ex.word!==cw?ex.word:days.find(d=>d!==cw&&d!=='Monday');const wx=['Monday','Friday','Tuesday'].find(d=>d!==w&&d!==cw);const x=DY[wx];
  return[b('Every day of the week starts with a capital letter and ends in day.'),
   b(`${wx}: ${x.why}`,tiles(wx,[[0,1],x.m[0],[wx.length-3,wx.length]])),
   b('Now you try one.',null,{say:`Now you try one. The day is ${w}.`}),...BW(w,Object.assign(dayInfo(w),{pre:dayInfo(w).pre.slice(1)})).filter(z=>!z.reveal)]},
 walk:it=>BW(it.word,dayInfo(it.word)),
 cue:'Days start with a capital letter and end in day. Say it in your spelling voice.',
 why:mcs([['Why does Monday start with a capital M?','Days of the week are names',['It is a long word','It is the first day'],'Days of the week are names, so they always start with a capital letter.'],
  ['What do all the days end with?','day',['week','dy'],'Monday, Tuesday… Sunday: they all end in day.']])});

SP('L:f-sp:Year 1 tricky words',{
 intro:['Most of a tricky word sounds out. One part is tricky: learn that part by heart.',
  b('people: p, then the ee sound is spelt eo, then p, then le. eo is the tricky bit.',tiles('people',[[1,3]]),{say:'people. puh, then the ee sound is spelt e, o, then puh, then l, e. e, o is the tricky bit.'})],
 practice:['little','oh','could'],info:tricky,
 cue:'Sound out the parts you can. Then remember the tricky bit.',
 q:[['How should you learn a tricky word like said?','Sound out the easy parts and remember the tricky bit',['Guess','Learn only the first letter'],'In said, s and d are easy. The tricky bit is ai, which says eh.'],
  ['In was, what is tricky?','The a says o and the s says z',['The w','Nothing'],'w-a-s: the a says o and the s says z.']]});

/* ======================= Year 2 ======================= */

/* dge and ge */
SP('L:f-sp:dge and ge',{
 intro:['The vowels are a, e, i, o and u. A short vowel is quick, like the sound in cat. A long vowel says its name, like the sound in cake.',
  'The j sound at the end: dge straight after a short vowel. ge after a long vowel, or after a consonant (any letter that is not a vowel).',
  b('fridge: short i, so dge. change: n comes before it, so ge.',V.chips(['fri<b>dge</b>','chan<b>ge</b>']))],
 practice:['ledge','nudge','hinge','wage'],
 info:w=>{const d=/dge$/.test(w);const p=w[w.length-(d?4:3)];const kind=d?'short':VOW.includes(p)?'long':'cons';
  return{m:[[w.length-(d?3:2),w.length]],pre:[b('Listen to the sound just before the j sound at the end. Is it a short vowel, a long vowel, or a consonant?',null,{say:'Listen to the sound just before the juh sound at the end. Is it a short vowel, a long vowel, or a consonant?'})],
   taps:[{q:'Which letters spell the j sound at the end?',qs:'Which letters spell the juh sound at the end? You choose!',opts:d?['dge','ge','j']:['ge','dge','j']}],
   why:kind==='short'?`After the short ${p}, the j sound at the end is spelt dge.`:kind==='long'?`After the long ${p}, which says its name, the j sound at the end is spelt ge.`:`After ${p}, a consonant, the j sound at the end is spelt ge.`}},
 cue:'Listen to the sound just before the j sound at the end. Short vowel, long vowel, or consonant?',
 q:[['Why is it badge, not bage?','After a short vowel, the j sound at the end is spelt dge',['Because b is first','Because it is a long word'],'Short a, then dge: badge, edge, bridge.'],
  ['Why is huge spelt with ge?','The u is long: it says its name, so ge',['Because it is big','Because of the h'],'After a long vowel or a consonant we use ge: huge, page, large.']]});

/* Soft c: c says s before e, i or y. Distractors spell a k sound there, so the rule decides */
SP('L:f-sp:Soft c: ice, city',{
 intro:['c usually says k, as in cat. But straight before e, i or y, c says s.',
  b('circus: the first c comes before i, so it says s. The second c comes before u, so it says k.',tiles('circus',[[0,1],[3,4]]),{say:'circus. The first c comes before i, so it says sss. The second c comes before u, so it says kuh.'}),
  'Lots of words that end in the s sound after a long vowel are spelt ce: dice, slice, juice. We learn them.'],
 practice:['lace','cent','prince'],
 info:w=>{const i=w.search(/c[eiy]/),n=w[i+1];const nn=n==='e'?'an e':n==='i'?'an i':'a y';
  return{m:[[i,i+2]],pre:[b(`Listen for the s sound. It comes straight before ${nn}. Which letters say s there?`,null,{say:`Listen for the sss sound. It comes straight before ${nn}. Which letters say sss there?`})],
   taps:[{q:'Which spelling goes in the gap?',opts:['c'+n,'k'+n,'ck'+n],no:'k and ck always say k. Which letter can say s before e, i or y?'}],
   why:`c before ${n} says s, so the s sound here is spelt c: ${'c'+n}.`}},
 cue:'Listen for the s sound. Does it come straight before e, i or y?',
 q:[['Why does the c in city say s?','It comes before i',['It is at the start','It is a capital'],'c before e, i or y says s: city, ice, fancy.'],
  ['Which c says k?','cat',['cell','city'],'In cat, the c comes before a, so it says k.']]});

/* kn, gn and wr: silent first letters; words that sound like another word are told apart by the sentence */
const KNSAME={knot:'not, as in "I am not tired",',knit:'nit',know:'no',write:'right',wrap:'rap'};
SP('L:f-sp:kn, gn and wr',{
 intro:['Some old words keep a silent letter at the start. Long ago people said it. Now we only write it.',
  b('knife: the k is silent, so kn says n. wriggle: the w is silent, so wr says r. gnaw (to chew): the g is silent, so gn says n.',V.chips(['<b>k</b>nife','<b>w</b>riggle','<b>g</b>naw'])),
  'kn is the most common. gn is only in a few words, like gnaw.'],
 practice:['kneel','wrote','knelt'],
 info:w=>{const c=w.slice(0,2);return{m:[[0,2]],pre:[...(KNSAME[w]?[b('Listen to the sentence. It tells you which word this is.')]:[]),b(`This word starts with a silent letter. Listen to the first sound: ${c==='wr'?'r':'n'}.`,null,{say:`This word starts with a silent letter. Listen to the first sound, ${c==='wr'?'rrr':'nnn'}.`})],
  taps:[{q:'Which letters go in the gap?',qs:'Which letters go in the gold gap? You choose!',opts:c==='wr'?['wr','r','rr']:c==='kn'?['kn','gn','n']:['gn','kn','n']}],
  why:{kn:'The k is silent: kn says n.',gn:'The g is silent: gn says n.',wr:'The w is silent: wr says r.'}[c]+(KNSAME[w]?` (${KNSAME[w]} is a different word.)`:'')}},
 cue:'Listen to the sentence. Does this word start with a silent letter?',
 q:[['Why is there a k in knee?','It is a silent letter, from long ago',['It says k loudly','It is a mistake'],'Long ago people said the k. Now it is silent, but we still write it.'],
  ['Which word has a silent w?','write',['wet','web'],'In write, wr says r.']]});

/* After w: tendencies (NC Y2), so "often" */
SP('L:f-sp:After w: want, word, war',{
 intro:['After w, some sounds often have a surprise spelling.',
  b('wasp: after w, the o sound is often spelt with the letter a.',tiles('wasp',[[1,2]]),{say:'wasp. After w, the o sound is often spelt with the letter a.'}),
  b('worse: after w, the er sound is often spelt or. swarm: after w, the or sound is often spelt ar.',V.chips(['w<b>or</b>se','sw<b>ar</b>m']))],
 practice:['wallet','dwarf','worship'],
 info:w=>{if(/wor/.test(w)){const i=w.indexOf('or');return{m:[[i,i+2]],pre:[b('Listen to the er sound straight after w. Remember: after w, it often has a surprise spelling.')],taps:[{q:'Which spelling goes in the gap?',opts:['or','er','ur']}],why:'After w, the er sound is often spelt or: word, work, worm.'}}
  if(/war/.test(w)){const i=w.indexOf('ar');return{m:[[i,i+2]],pre:[b('Listen to the or sound straight after w. Remember: after w, it often has a surprise spelling.')],taps:[{q:'Which spelling goes in the gap?',opts:['ar','or','aw']}],why:'After w, the or sound is often spelt ar: war, warm, towards.'}}
  const i=w.search(/(w|qu)a/);const q=w[i]==='q';const j=i+(q?2:1);
  return{m:[[j,j+1]],pre:[b(`Listen to the o sound straight after ${q?'qu':'w'}. Remember: after ${q?'qu':'w'}, it often has a surprise spelling.`,null,{say:`Listen to the o sound, like in on, straight after ${q?'kwuh':'wuh'}. Remember: after ${q?'q u':'w'}, it often has a surprise spelling.`})],
   taps:[{q:'Which letter goes in the gap?',opts:['a','o','u']}],why:`After ${q?'qu':'w'}, the o sound is often spelt with the letter a: ${q?'squash, squad':'want, watch, swan'}.`}},
 cue:'Listen to the sound straight after the w. Remember what often happens after w.',
 q:[['In want, what does the letter a say?','o',['ay','ar'],'After w, the o sound is often spelt with the letter a: want, watch, swan.'],
  ['Why is word spelt with or?','After w, the er sound is often spelt or',['Because it rhymes with door','Because it is short'],'word, work, worm, world: after w, the er sound is often spelt or.']]});

/* mother, key, ball, treasure: small groups of words to learn */
SP('L:f-sp:mother, key, ball, treasure',{
 intro:['Some sounds have a surprising spelling in a small group of words. Learn the group.',
  b('cover: the uh sound is spelt o. turkey: the ee sound at the end is spelt ey.',V.chips(['c<b>o</b>ver','turk<b>ey</b>']),{say:'cover: the uh sound is spelt o. turkey: the ee sound at the end is spelt e, y.'}),
  b('small: before l, the or sound is spelt with the letter a. measure: the s makes a zh sound.',V.chips(['sm<b>a</b>ll','mea<b>s</b>ure']),{say:'small: before l, the or sound is spelt with the letter a. measure: the s makes the soft buzzing sound in the middle.'})],
 practice:['honey','chalk','pleasure','smother'],
 info:w=>{if(/ey$/.test(w))return{m:[[w.length-2,w.length]],pre:[b('Listen to the ee sound at the end. This word is one of a small group with a surprise spelling.')],taps:[{q:'Which spelling goes in the gap?',opts:['ey','y','ee']}],
   why:'In key, donkey, monkey, chimney, valley and honey, the ee sound at the end is spelt ey. Most longer words use y, so learn these few.'};
  if(/s(ure|ual|ion)/.test(w)){const i=w.search(/s(ure|ual|ion)/);return{m:[[i,i+1]],pre:[b('Listen for the zh sound in the middle, like in measure.',null,{say:'Listen for the soft buzzing sound in the middle, like in measure.'})],taps:[{q:'Which letter makes that sound?',qs:'Which letter makes that soft buzzing sound? You choose!',opts:['s','z','j']}],
   why:'Here the s makes the zh sound, as in measure and treasure.',whySay:'Here the s makes the soft buzzing sound, as in measure and treasure.'}}
  if(/alk$/.test(w)){const i=w.indexOf('al');return{m:[[i,i+2]],pre:[b('Listen to the or sound in the middle. It has a surprise spelling.')],taps:[{q:'Which spelling goes in the gap?',opts:['al','or','aw']}],why:'In walk, talk and chalk, the or sound is spelt al, and the l is silent.'}}
  if(/^(all|ball|call|always|stall)$/.test(w)){const i=w.indexOf('al');return{m:[[i,i+1]],pre:[b('Listen to the or sound. It comes just before the l sound.')],taps:[{q:'Which spelling goes in the gap?',opts:['a','or','aw']}],why:w==='always'?'always starts like all: before l, the or sound is spelt with the letter a.':'Before l, the or sound is often spelt with the letter a, like all, ball and tall.'}}
  const i=w.indexOf('o');return{m:[[i,i+1]],pre:[b('Listen to the uh sound. It has a surprise spelling here.')],taps:[{q:'Which letter goes in the gap?',qs:'Which letter spells the uh sound? You choose!',opts:['o','u','a']}],why:'The uh sound is spelt o here, like in mother, brother and other.'}},
 cue:'Say it slowly. Which part has a surprise spelling?',
 q:[['In key, how is the ee sound spelt?','ey',['ee','y'],'key, donkey, monkey: in these few words the ee sound at the end is spelt ey.'],
  ['In ball and walk, what sound does the letter a make?','or',['a','ay'],'Before l, the or sound is often spelt with the letter a: all, ball, walk, talk.']]});

/* le, el, al, il */
SP('L:f-sp:le, el, al, il',{
 intro:['The ul sound at the end has four main spellings: le, el, al and il. le is the most common.',
  b('candle (le), kennel (el), petal (al), nostril (il).',V.chips(['cand<b>le</b>','kenn<b>el</b>','pet<b>al</b>','nostr<b>il</b>'])),
  'After m, n, r, s, v or w it is often el. al and il are rarer: learn those words.'],
 practice:['middle','tickle','shovel','barrel'],
 info:w=>{const c=w.slice(-2),k=w.length-3,dbl=c==='le'&&w[k]===w[k-1];
  return{m:[[w.length-2,w.length]],pre:[b('Listen to the ul sound at the end. Look at the letter just before it.',null,{say:`Listen to the ul sound at the end. The sound just before it is ${PS(w[k])}.`})],
   taps:[{q:'Which spelling goes in the gap?',opts:[c,...['le','el','al','il'].filter(x=>x!==c)],show:[k],no:'Think: le is the most common, and el often comes after m, n, r, s, v or w.'}],
   why:{le:'le is the most common spelling of the ul sound at the end.'+(dbl?` The short vowel comes before one ${w[k]} sound, so we write it twice: ${w[k]+w[k]}.`:''),el:`After ${w[k]}, the ul sound is often spelt el.`,al:`${w} ends in al. Not many words do, so learn it: metal, pedal, petal.`,il:`${w} ends in il. Only a few words do, so learn it: pencil, fossil, nostril.`}[c]}},
 cue:'Listen to the ul sound at the end. Which letter comes just before it?',
 q:[['Which is the most common way to spell the ul sound at the end?','le',['il','al'],'Most words use le: table, apple, little.'],
  ['Why is it camel, not camle?','After m, the ul sound is often spelt el',['Camels are animals','It is a short word'],'After m, n, r, s, v or w we often use el: camel, tunnel, travel.']]});

/* Words with ies */
T.fix('L:f-sp:Words with ies',{
 lesson:()=>{const op=sh(['bodies','bodys','bodis']);return[b('If the letter before the y is not a, e, i, o or u, change the y to i, then add es.'),
  b('lolly: l comes before the y. So change the y to i, then add es: lollies.',V.chips(['loll<b>y</b>','→','loll<b>ies</b>'])),
  b('toy: o comes before the y. o is one of a, e, i, o, u, so we just add s: toys.',V.chips(['to<b>y</b>','→','toy<b>s</b>'])),
  b('Your turn: one body, two … Look at the letter just before the y.',tiles('body',[[2,3]])),
  {text:'Which is the right spelling?',say:'One body, two bodies. Which is the right spelling?',html:V.big('One body, two …'),tap:{opts:op,ans:op.indexOf('bodies'),no:'d comes before the y, so the y changes to i, then es.'}}]},
 walk:it=>{const a=(big(it).match(/One (\w+)/)||[])[1]||'',p=A(it),c=a.slice(-2,-1);
  return[b(`Look at the letter just before the y in ${a}.`,tiles(a,[[a.length-2,a.length-1]])),b('Is it a, e, i, o or u? If it is not, what happens to the y?'),
   rv(`${a} has ${c} before the y, and ${c} is not a, e, i, o or u. So change the y to i, then add es: ${p}.`,V.chips([esc(a.slice(0,-1))+'<b>i</b>','+','es']))]},
 cue:'Look at the letter just before the y. Is it a, e, i, o or u?',
 why:mcs([['Why is it babies, not babys?','b comes before the y, so change y to i and add es',['Babies are small','All words add ies'],'baby: b is not a, e, i, o or u, so the y becomes i, then es. (toy has o before the y, so it is toys.)'],
  ['Which plural is right?','ponies',['ponys','poneys'],'pony: n before the y, so change the y to i and add es.']])});
})();
