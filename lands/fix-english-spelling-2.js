/* audit 7 Dec 2026: fixes for the units in packet english-spelling-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Rules applied to every unit: the worked steps before her tap (and the first-miss walk-through) never state or show the answer;
   spelling walks show the word with the tricky part as a gold gap (never the whole word) and name the rule only in the reveal;
   the voice never reads syllable fragments on their own (a UK voice misreads "tion", "cle", "is"), it says the whole word;
   every unit has a short method cue for the hint strip. */
(function(){const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,strip=T.strip,esc=T.esc,TK=T.trick||{};
const K=n=>'L:f-sp:'+n;
/* the voice spells out letter groups letter by letter (a UK voice reads "cious" or "ough" as nonsense); display text is unchanged */
const sayFix=t=>String(t||'').replace(/\b(scious|cious|tious|cial|tial|ough|eigh|que|gue|ible|ation|cian|ssion|sion|tion|ture|ness|ment|oul|ous|ui|eo|ea|ai|ei|ie|ey|ly|sc|ial|ual|ue|eur|aigh|augh|igh|ience|ence|ance|ary|dge)\b/g,m=>[...m].join(', ')).replace(/\bsure says\b/g,'s, u, r, e says').replace(/\bspelt sure\b/g,'spelt s, u, r, e');
const SF=bs=>bs&&bs.map(x=>typeof x==='string'?b(x):x).map(x=>Object.assign({},x,{say:sayFix(x.say||strip(x.text||''))}));
const FIX=(key,spec)=>{const o=Object.assign({},spec);const L=o.lesson,W=o.walk;if(W)o.walk=it=>SF(W(it));if(L)o.lesson=typeof L==='function'?ex=>SF(L(ex)):SF(L);return T.fix(key,o)};
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const LN=it=>strip(it&&it.line||'');
const BIG=it=>strip(it&&it.big||'');
const others=it=>T.choices(it).filter(x=>x!==A(it));
const GOLD='background:#ffe48a;color:#2b2350';
const parseMk=s=>{let w='',m=[],st=-1;for(const c of s){if(c==='['){st=w.length}else if(c===']'){m.push([st,w.length])}else w+=c}return{w,m}};
const findMk=(w,c,from=0)=>{const i=w.indexOf(c,from);return i<0?[]:[[i,i+c.length]]};
const endMk=(w,c)=>w.endsWith(c)?[[w.length-c.length,w.length]]:findMk(w,c);
const inM=(m,i)=>m.some(([s,e])=>i>=s&&i<e);
/* the whole word, marked letters gold */
const tiles=(w,m=[])=>`<div class="tv-row">${[...w].map((c,i)=>`<span class="tv-chip" style="min-width:34px;${inM(m,i)?GOLD:''}">${esc(c)}</span>`).join('')}</div>`;
/* the word with the marked part as empty gold boxes: she sees where the tricky part is, not what it is */
const gapT=(w,m=[])=>`<div class="tv-row">${[...w].map((c,i)=>`<span class="tv-chip" style="min-width:34px;${inM(m,i)?GOLD:''}">${inM(m,i)?'&nbsp;':esc(c)}</span>`).join('')}</div>`;
const claps=n=>V.emo('👏',n,{size:40});
const q=s=>`<div class="tv-eq" style="font-size:30px">${s}</div>`;
/* the answer in bold; trailing punctuation goes inside the bold so no gap can appear before it */
const hl=(s,part)=>{const i=s.indexOf(part);if(i<0)return esc(s);let j=i+part.length;while(j<s.length&&/[.,!?]/.test(s[j]))j++;return esc(s.slice(0,i))+'<b>'+esc(s.slice(i,j))+'</b>'+esc(s.slice(j))};
const spelt=w=>[...w].join('-');
const letters=w=>[...w].join(', ');
const tap=(text,html,opts,right,no,say)=>{const op=sh(opts);return{text,say:say||text,html,tap:{opts:op.map(esc),ans:op.indexOf(right),no:no||'Not that one. Think about the rule.'}}};
/* beat counts for words that are not in the tricky-word list */
const NB={};`station fiction motion nation section potion lotion action fraction mention caption portion location sadness careful hopeless badly playful kindness helpless payment darkness useful softly thankful cheerful
vicious precious conscious gracious spacious cautious malice
special social facial crucial partial martial glacial
enough although thorough borough
island solemn thistle wrestle knuckle honest whistle autumn listen
machine brochure chalet moustache chorus chemist echo antique unique science crescent scissors anchor
neighbour obey survey eighteen
subway`.split(/\s+/).forEach(w=>NB[w]=2);
`addition enjoyment delicious suspicious ambitious fictitious nutritious infectious official essential initial parachute character discipline fascinate submarine subheading interact superstar autograph reindeer`.split(/\s+/).forEach(w=>NB[w]=3);
`artificial confidential residential beneficial intercity supermarket superhero antiseptic anticlockwise superstitious repetitious`.split(/\s+/).forEach(w=>NB[w]=4);
NB.reindeer=2;NB.international=5;NB.autobiography=6;
const beats=w=>{const d=TK[w];return d&&d.sy?d.sy.length:NB[w]||1};
/* step 1 of every spelling walk: say the WHOLE word slowly (the voice never reads a syllable fragment alone) */
const sayIt=w=>{const n=beats(w);return n>1?b(`Say it slowly and clap the beats: ${n} claps.`,claps(n),{say:`Say it slowly and clap the beats: ${w}. ${n} claps.`}):b('Say it slowly, in your spelling voice. Listen to every sound.',null,{say:`Say it slowly, in your spelling voice: ${w}.`})};
/* a spelling walk: o = {m: tricky marks, ask: question about the gold gap (no letters), opts: wrong letter groups for a gap tap, note: the rule (reveal only)} */
const spellW=(it,o)=>{const w=it.word||A(it),m=o.m||[],out=[sayIt(w)];
 const gm=o.opts?m.slice(0,1):m;
 out.push(b(o.ask,gapT(w,gm)));
 if(o.opts&&gm.length){const ch=w.slice(gm[0][0],gm[0][1]);out.push(tap('Which letters go in the gold gap?',gapT(w,gm),[ch,...o.opts.filter(x=>x!==ch)].slice(0,3),ch,'Not that one. Say the word again and think about the rule.','Which letters go in the gold gap? You choose!'))}
 out.push(rv(`${o.note} So we spell it ${spelt(w)}.`,tiles(w,m),{say:`${strip(o.noteSay||o.note)} So we spell it: ${w}. ${letters(w)}.`}));
 return out};
/* tricky-word walks (word-list units): notes from the shared tricky-word list, with fixes for this packet */
const NOTE={again:'The end is spelt ai, like in rain, even when we say it a-gen.',
 breathe:'The ee sound is spelt ea, and there is an e on the end. breathe, with an e, is the doing word: breathe in. breath, with no e, is the thing: take a deep breath.',
 breath:'The eh sound is spelt ea, and there is no e on the end. breath is the thing: take a deep breath. breathe, with an e, is the doing word.',
 bicycle:'bi means two, and its i says eye. Then cy: the c says s, and the y makes a short i sound, like in sit.',
 forward:'The second part is spelt ward, like in towards, even though we say it quickly.',
 forwards:'forward and s. The second part is spelt ward, like in towards, even though we say it quickly.',
 island:'The s is silent: we write it but we do not say it.'};
const trick=w=>{const d=TK[w];return{m:d?d.m:[],note:NOTE[w]||(d?d.note:'Learn the part that is not spelt the way it sounds.'),alts:d&&d.alts}};
const trickWalk=y=>it=>{const w=it.word,t=trick(w);return spellW(it,{m:t.m,note:'This is the tricky bit. '+t.note,
 ask:y<=2?'The gold gap is the tricky bit: the part that is not spelt the way it sounds. Say that part slowly.':'The gold gap is the tricky part. Say the word slowly in your spelling voice. Which letters go in the gap? Is any letter doubled or silent?',
 opts:y<=2&&t.alts?t.alts:null})};
const trickCue=it=>{const w=it&&it.word||'';const n=beats(w);return `Say it slowly${n>1?` and clap the ${n} beats`:''}. Which part is not spelt the way it sounds? That is the tricky bit.`};
/* a worked tricky-word example for a lesson (a word from another list, so it is not one of her questions) */
const worked=(mkd,extra)=>{const p=parseMk(mkd),w=p.w,n=beats(w);return[b(`Watch me learn ${w}. First I say it slowly${n>1?` and clap the beats: ${n} claps`:''}.`,n>1?claps(n):null),
 b(`Then I find the tricky part and learn it. ${extra}`,tiles(w,p.m))]};
const whichTap=(say,word,wrongs,no)=>tap(say,null,[word,...wrongs],word,no||'Not that one. Say it slowly in beats and listen for every part.');

/* ======================= Year 2 ======================= */

/* ---- Changing words: hiking, hopped ---- */
{const parse=it=>{const a=A(it),g=BIG(it).match(/^(\w+)\s*\+\s*(\w+)/);let r,e;if(g){r=g[1];e=g[2]}else{r=BIG(it).split('→')[0].trim();e=/ing$/.test(a)?'ing':/ed$/.test(a)?'ed':/est$/.test(a)?'est':/er$/.test(a)?'er':'y'}
  let rule;if(/e$/.test(r))rule='drop';else if(/[^aeiou]y$/.test(r)&&a.startsWith(r.slice(0,-1)+'i'))rule='y';else rule='dbl';
  const root=rule==='drop'?r.slice(0,-1):rule==='y'?r.slice(0,-1)+'i':r+r.slice(-1);return{a,r,e,rule,root}};
 const walk=it=>{const {a,r,e,rule,root}=parse(it),L=r.slice(-1),v=(r.match(/[aeiou](?=[^aeiou]$)/)||[''])[0];
  const ask=rule==='drop'?`${r} ends in e, and the ending ${e} ${e==='y'?'works like a vowel':'starts with a vowel'}. Which rule fits? What happens to the e?`
   :rule==='y'?`${r} ends in ${r.slice(-2,-1)}, then y: a consonant, then y. Which rule fits? What happens to the y?`
   :`${r} has one short vowel, ${v}, and ends in one consonant, ${L}. The ending ${e} starts with a vowel. Which rule fits? What happens to the ${L}?`;
  const why=rule==='drop'?`Drop the e: ${root} + ${e} = ${a}. Keeping the e is the usual mistake.`
   :rule==='y'?`Change the y to i: ${root} + ${e} = ${a}.`
   :`Double the ${L}: ${root} + ${e} = ${a}. With only one ${L}, the ${v} would say its name.`;
  return[b(`We are adding ${e} to ${r}. Look at the end of ${r}.`,tiles(r,[[r.length-1,r.length]])),b(ask),rv(why,V.chips([esc(root),'+',esc(e)]))]};
 FIX(K('Changing words: hiking, hopped'),{
  lesson:T.les(['When we add an ending that starts with a vowel, like ing, ed, er or y, the root word sometimes changes. Look at the end of the root word to choose the rule.',
   b('Rule 1: the word ends in e. Drop the e: make → making.',V.chips(['mak<s>e</s>','+','ing']),{say:'Rule 1: the word ends in e. Drop the e: make becomes making.'}),
   b('Rule 2: one short vowel, then one consonant at the end. Double the last letter: clap → clapped.',V.chips(['cla<b>pp</b>','+','ed']),{say:'Rule 2: one short vowel, then one consonant at the end. Double the last letter: clap becomes clapped.'}),
   b('Rule 3: a consonant, then y. Change the y to i: try → tried. But keep the y before ing: trying.',V.chips(['tr<b>i</b>','+','ed']),{say:'Rule 3: a consonant, then y. Change the y to i: try becomes tried. But keep the y before ing: trying.'})],walk),
  walk,
  cue:it=>{const {r}=parse(it);return `Look at the end of ${r}. Does it end in e, in a consonant and y, or in one short vowel and one consonant?`},
  why:T.mcs([['Why does hop become hopping?','Short vowel and one consonant at the end: double it',['Drop the e','Change y to i'],'hop has a short o, so the p doubles: hopping. With one p it would say hoping.'],
   ['Why does bake become baking?','Drop the e before an ending that starts with a vowel',['Double the k','Change y to i'],'bake ends in e, and ing starts with a vowel, so the e goes.'],
   ['Why does carry become carried?','Consonant then y: change the y to i',['Double the r','Drop the e'],'carry ends in r then y, so the y becomes i before ed.']])})}

/* ---- ment, ness, ful, less, ly ---- */
{const SUF={ment:['ment turns a doing word into a thing.',['mint','mant']],ness:['ness turns a describing word into a thing.',['nes','nis']],ful:['ful means full of, and it has only one l.',['full','fool']],less:['less means without.',['les','lis']],ly:['ly tells you how something is done.',['lee','ley']]};
 const suf=w=>['ment','ness','ful','less','ly'].find(x=>w.endsWith(x))||'';
 const walk=it=>{const w=it.word,s=suf(w),r=w.slice(0,-s.length);
  return spellW(it,{m:endMk(w,s),ask:`Find the root word: ${r}. It stays the same. The gold gap is the ending. Which letters spell it?`,opts:SUF[s][1],
   note:`${SUF[s][0]} ${r} + ${s} = ${w}: the root word ${r} does not change.`,noteSay:`${SUF[s][0]} ${r}, and ${s}. The root word ${r} does not change.`})};
 FIX(K('ment, ness, ful, less, ly'),{
  lesson:['These endings start with a consonant, so they usually go straight onto the root word, with no change.',
   b('agree + ment = agreement. good + ness = goodness. thank + ful = thankful. home + less = homeless. slow + ly = slowly.',V.table([['agree','ment'],['good','ness'],['thank','ful'],['home','less'],['slow','ly']]),{say:'agree, and ment: agreement. good, and ness: goodness. thank, and ful: thankful. home, and less: homeless. slow, and ly: slowly.'}),
   b('Remember: the ending ful has only one l, even though the word full has two.',V.chips(['thank<b>ful</b>'])),
   b('One change to watch: if the root word ends in a consonant and y, change the y to i: happy → happiness, happily.',V.chips(['happ<b>i</b>ness','happ<b>i</b>ly']),{say:'One change to watch: if the root word ends in a consonant and y, change the y to i: happy becomes happiness, and happily.'}),
   tap('Your turn. cheer + ful: which letters go in the gold gap?',gapT('cheerful',[[5,8]]),['ful','full','fool'],'ful','Not that one. The ending ful has only one l.','Your turn. cheer, and ful. Which letters go in the gold gap?')],
  walk,
  cue:it=>{const w=it&&it.word||'',s=suf(w);return `Find the root word, ${w.slice(0,-s.length||undefined)}, and spell it first. Then add the ending.`},
  why:T.mcs([['How many l\'s are in the ending of careful?','One: ful',['Two: full','None'],'The word full has two l\'s, but the ending ful has only one.'],
   ['What does less mean in hopeless?','without',['more','very'],'hopeless means without hope.'],
   ['Why is it happiness, not happyness?','happy ends in a consonant and y, so the y changes to i',['ness always needs an i','It is a mistake'],'p then y: change the y to i, then add ness.']])})}

/* ---- Contractions ---- */
{const parts=it=>{const full=BIG(it).split('=')[0].trim(),a=A(it);const f=full.replace(/ /g,''),s=a.replace("'",'');let i=0;while(i<s.length&&f[i]===s[i])i++;let j=0;while(j<s.length-i&&f[f.length-1-j]===s[s.length-1-j])j++;return{full,a,f,i,j,gone:f.slice(i,f.length-j)}};
 const walk=it=>{const {full,a,f,i,j,gone}=parts(it),one=gone.length===1,two=full.includes(' ');
  return[two?b(`Push the two words together: ${full} → ${f}.`,q(esc(f)),{say:`Push the two words together, with no space between them: ${full}.`}):b(`${full} is already one word.`,q(esc(f))),
   b(`Say it the short way. Which letter${one?'':'s'} do we leave out?`,q(esc(f))),
   rv(`We leave out ${one?'':'the letters '}${gone}. The apostrophe goes exactly where ${one?'it was':'they were'}: ${a}.${two?' Not between the two words, and not at the end.':''}`,q(esc(f.slice(0,i))+`<s>${esc(gone)}</s>`+esc(f.slice(f.length-j))+' → '+esc(a)))]};
 FIX(K("Contractions: can't, don't"),{
  lesson:T.les(['A contraction squashes two words into one. We leave out some letters, and an apostrophe sits where they were.',
   b("should not → shouldn't. The o in not is left out, and the apostrophe takes its place.",V.chips(['should not','→',"shouldn<b>'</b>t"]),{say:"should not becomes shouldn't. The o in not is left out, and the apostrophe takes its place."}),
   b("you will → you'll. Two letters, w and i, are left out. One apostrophe takes their place.",V.chips(['you will','→',"you<b>'</b>ll"]),{say:"you will becomes you'll. Two letters, w and i, are left out. One apostrophe takes their place."})],walk),
  walk,
  cue:it=>{const {full}=parts(it);return `Say ${full} the short way. Which letters go, and where does the apostrophe sit?`},
  why:T.mcs([["In don't, why is the apostrophe between n and t?",'It shows where the o of not was',['It goes at the end of words','It means more than one'],"do not → don't: the apostrophe sits where the missing o was."],
   ["What does can't stand for?",'cannot',['can it','can to'],"can't is short for cannot. The apostrophe sits where n and o were."]])})}

/* ---- tion ---- */
{const walk=it=>{const w=it.word;return spellW(it,{m:endMk(w,'tion'),ask:'The gold gap is the shun sound at the end. How do we usually spell the shun sound at the end of a word?',opts:['shun','sion'],
  note:'The shun sound at the end of a word is usually spelt tion.',noteSay:'The shun sound at the end of a word is usually spelt t, i, o, n.'})};
 FIX(K('tion'),{
  lesson:['The shun sound at the end of a word is usually spelt tion: four letters, t, i, o, n.',
   b('Watch me spell addition. I clap the beats: 3 claps. The last beat says shun, so I write tion.',tiles('addition',[[4,8]]),{say:'Watch me spell addition. I clap the beats: 3 claps. The last beat says shun, so I write t, i, o, n.'}),
   tap('Your turn. location: which letters go in the gold gap?',gapT('location',[[4,8]]),['tion','shun','sion'],'tion','Not that one. The shun sound at the end is usually spelt t, i, o, n.','Your turn. location. Which letters go in the gold gap?')],
  walk,
  cue:'Clap the beats. How do we usually spell the shun sound at the end of a word?',
  why:T.mcs([['How is the shun sound at the end of station spelt?','tion',['shun','son'],'tion says shun: station, action, motion.'],['Which word is spelt right?','motion',['moshun','motian'],'mo-tion: tion says shun.']])})}

/* ---- Homophones (Years 2, 3, 4) ---- */
const HM={see:'to look with your eyes',sea:'the big salty water',here:'in this place',hear:'to listen with your ears',one:'the number 1',won:'came first, from win',sun:'the star that lights up the sky',son:'a boy who is someone\'s child',bear:'a big furry animal',bare:'with nothing on',blew:'pushed out air, from blow',blue:'a colour',knight:'a soldier in armour',night:'when it is dark',two:'the number 2',to:'towards somewhere',their:'belonging to them',there:'in that place',bee:'an insect that buzzes',be:'a word we use in I will be good',
 accept:'to take something you are offered',except:'apart from',brake:'the thing that stops a bike',break:'to smash',fare:'the price of a ride',fair:'right and equal',great:'very good, or very big',grate:'to shred food',grown:'got bigger',groan:'a sad moaning sound',mail:'letters and parcels',male:'a boy or a man',mane:'the long hair on a horse\'s neck',main:'the most important',meet:'to get together',meat:'food from animals',medal:'a prize for winning',meddle:'to interfere',missed:'did not catch',mist:'thin cloud near the ground',piece:'a part of something',peace:'calm, with no fighting',plane:'an aeroplane',plain:'simple and ordinary',reign:'the time a king or queen rules',rain:'water falling from clouds',seen:'looked at, from see',scene:'a place where something happens',weather:'rain, sun, wind and so on',whether:'if',whose:'asks who something belongs to',"who's":'short for who is, or who has',bury:'to put under the ground',berry:'a small fruit',
 affect:'to change something (a doing word, a verb)',effect:'the result of a change (a thing, a noun)',rein:'the strap used to steer a horse',heal:'to get better',heel:'the back of your foot'};
const NEAR=['accept','except','affect','effect'];
const lc=w=>w==='I'?w:w.toLowerCase();
const mean=w=>HM[lc(w)]||'';
const homWalk=it=>{const a=A(it),o=others(it)[0]||'',la=lc(a),lo=lc(o),s=strip(it.right||'');const near=NEAR.includes(la);
 return[b(`${la} and ${lo} sound ${near?'nearly ':''}the same, but they mean different things.`,V.chips([esc(la),esc(lo)])),
  b(`${la}: ${mean(a)}. ${lo}: ${mean(o)}.`,V.table([[esc(la),esc(mean(a))],[esc(lo),esc(mean(o))]])),
  b('Read the sentence again. Which meaning fits the gap?',q(esc(BIG(it).replace('…','___')))),
  rv(`${s} In this sentence the word means ${mean(a)}, so it is ${la}.${a!==la?` It starts the sentence, so it has a capital letter: ${a}.`:''}`,q(hl(s,a)))]};
const homCue=it=>{const c=T.choices(it).map(lc);return c.length>=2?`Is it ${c[0]} or ${c[1]}? Say what each one means, then read the sentence again.`:'Say what each word means, then read the sentence again.'};
FIX(K('Homophones'),{
 lesson:T.les(['Homophones sound the same, but they have different spellings and different meanings. The sentence tells you which one to use.',
  b('At night it is dark. A knight wears armour. night and knight sound the same, but they mean different things.',V.chips(['night 🌙','knight 🛡️'])),
  b('So first think what each word means. Then read the sentence and choose the meaning that fits.')],homWalk),
 walk:homWalk,cue:homCue,
 why:T.mcs([['What is a homophone?','A word that sounds the same as another but means something different',['A word that rhymes','A very long word'],'see and sea sound the same, but mean different things.'],['How do you choose the right homophone?','Think about what the sentence means',['Pick the shorter one','Pick the first one'],'The meaning of the sentence tells you which spelling to use.']])});
FIX(K('Year 3 homophones'),{
 lesson:T.les(['Homophones sound the same, or nearly the same. The meaning of the sentence tells you the spelling.',
  b('The brake on my bike squeaks. Try not to break the glass. brake stops a bike; break means to smash.',V.chips(['brake 🚲','break 💥'])),
  b('Some pairs sound nearly the same, like accept and except. Check the meaning in the same way.')],homWalk),
 walk:homWalk,cue:homCue,
 why:T.mcs([['How do you choose between piece and peace?','Think about the meaning: a part, or calm',['Pick the shorter one','They mean the same'],'piece is a part of something. peace is calm, with no fighting.'],['Which sentence is right?','I have seen that film.',['I have scene that film.','I have sean that film.'],'seen comes from see. A scene is a place where something happens.']])});
FIX(K('Year 4 homophones'),{
 lesson:T.les(['Homophones sound the same, or nearly the same. Read the whole sentence and ask what the word means there.',
  b('For some pairs, ask: is it a doing word (a verb) or a thing (a noun)? Noise can affect your sleep: affect is the doing word. The noise had a big effect: effect is the thing.',V.chips(['affect: verb','effect: noun'])),
  b("The word who's is short for who is or who has. The word whose asks who something belongs to.",V.chips(["who's = who is","whose = belongs to"]))],homWalk),
 walk:homWalk,cue:homCue,
 why:T.mcs([["Who's or whose: which means who is?","who's",['whose','whos'],"The apostrophe in who's shows the missing i of is."],['Which is a noun: affect or effect?','effect',['affect','both'],'An effect is a result. To affect is to change something.']])});

/* ---- Year 2 tricky words ---- */
FIX(K('Year 2 tricky words'),{
 lesson:['Year 2 tricky words: sound out the parts you can, then find the tricky bit and learn it.',
  ...worked('c[oul]d','In could, the oo sound is spelt oul, and the l is silent.'),
  tap('Your turn. would rhymes with could. Which letters go in the gold gap?',gapT('would',[[1,4]]),['oul','oo','u'],'oul','Not that one. would is spelt like could.')],
 walk:trickWalk(2),cue:trickCue,
 why:T.mcs([['In could, would and should, which letter is silent?','l',['d','c'],'oul says oo, and the l is silent.'],['Why is find spelt with just i?','Before nd, the i says its name',['It is a mistake','Because of the f'],'Before nd and ld, the i often says eye: find, kind, child.']])});

/* ======================= Year 3 and 4 ======================= */
const Y34L=(wkMk,wkNote,tw,twWrong,why1)=>({
 lesson:['To learn a long word: say it in beats, spot the tricky part, then learn that part.',...worked(wkMk,wkNote),
  whichTap(`Your turn. Say ${tw} slowly in beats. Which spelling is right?`,tw,twWrong)],
 walk:trickWalk(3),cue:trickCue,
 why:T.mcs([['What is the best way to learn a long tricky word?','Break it into beats and learn the tricky part',['Copy it once','Guess it each time'],'Say it in beats, find the tricky part, then practise it.'],why1])});
FIX(K('Year 3 and 4 words: accident to February'),Y34L('sep[a]rate','The middle is a, not e: there is a rat in separate.','library',['libary','librery'],
 ['In February, which letter is often missed?','The first r: Feb-ru-ar-y',['The F','The y'],'Say it in beats, Feb-ru-ar-y, so you hear the r after the b.']));
FIX(K('Year 3 and 4 words: forward to occasion'),Y34L('a[cc]ident','There is a double c: the first c says k and the second says s.','different',['diffrent','diferent'],
 ['In library, which letter is often missed?','The first r: li-brar-y',['The b','The y'],'Say it in beats, li-brar-y, so you hear the r after the b.']));
FIX(K('Year 3 and 4 words: occasionally to women'),Y34L('o[cc]a[s]ion','There is a double c, but only one s.','February',['Febuary','Febrary'],
 ['In separate, which letter is often wrong?','The middle a: sep-a-rate',['The s','The t'],'Remember: there is a rat in separate.']));

/* ---- Prefixes: dis, mis, in, im, il, ir, re, sub (Year 3) ---- */
{const PM3={dis:'not, or the opposite',mis:'wrongly, or badly',in:'not',im:'not',il:'not',ir:'not',re:'again, or back',sub:'under, or below'};
 const LET={in:'Before most letters, it stays in.',im:'Before m or p, it becomes im.',il:'Before l, it becomes il.',ir:'Before r, it becomes ir.'};
 const parse=it=>{const p=A(it),r=BIG(it).replace(/…|\+/g,'').trim(),w=strip(it.right||'').replace(/!$/,'')||p+r;const mm=LN(it).match(/means (.+?)\?$/);return{p,r,w,mean:mm?mm[1]:''}};
 const walk=it=>{const {p,r,w,mean}=parse(it),nf=['in','im','il','ir'].includes(p);
  return[b(`${mean?`We need a word that means ${mean}. `:''}The root word is ${r}. It does not change.`,tiles(r)),
   b(`Which beginning means ${PM3[p]}?${nf?` More than one form means not: look at the first letter of ${r}, ${r[0]}.`:''}`,tiles(r,[[0,1]])),
   rv(`${p} means ${PM3[p]}.${nf?' '+LET[p]:''} ${p} + ${r} = ${w}.`,V.chips([`<b>${esc(p)}</b>`,'+',esc(r),'=',esc(w)]))]};
 FIX(K('Prefixes: dis, mis, in, im, il, ir, re, sub'),{
  lesson:T.les(['A prefix goes on the front of a root word and changes its meaning. The root word does not change.',
   b('dis means not, or the opposite: dis + like = dislike. mis means wrongly: mis + lead = mislead.',V.chips(['<b>dis</b>like','<b>mis</b>lead'])),
   b('re means again, or back: re + write = rewrite. sub means under: sub + way = subway.',V.chips(['<b>re</b>write','<b>sub</b>way'])),
   b('in means not: in + visible = invisible. It becomes il before l, im before m or p, and ir before r.',V.chips(['<b>in</b>visible','<b>il</b>logical','<b>im</b>polite','<b>ir</b>resistible'])),
   b('To choose, think what the new word means. Then pick the beginning with that meaning.')],walk),
  walk,
  cue:it=>{const {r,mean}=parse(it);return mean?`The root word is ${r}. Which beginning gives the meaning ${mean}?`:`The root word is ${r}. Which beginning fits?`},
  why:T.mcs([['Why does misspell have a double s?','mis ends in s and spell starts with s, and nothing changes',['It is a mistake','Double letters look nice'],'mis + spell: the prefix and the root word both keep their letters.'],
   ['Why is it illegal, not inlegal?','Before l, the not prefix is il',['It sounds ill','Legal starts with i'],'il goes before l, im before m or p, ir before r.'],
   ['What does re mean in rebuild?','again',['not','under'],'rebuild means build again.']])})}

/* ---- Endings: ous, ation, ly, cian, sion, ture, sure ---- */
{const END={famous:['fame','The root word is fame. The end says us. What happens to the e of fame, and how is the us ending spelt?','fame loses its e, and the us ending is spelt ous: famous.'],
  nervous:['nerve','The root word is nerve. The end says us. What happens to the e of nerve, and how is the us ending spelt?','nerve loses its e, and the us ending is spelt ous: nervous.'],
  dangerous:['danger','The root word is danger. Add the us ending. How is the us ending of a describing word spelt?','danger + ous = dangerous.'],
  enormous:['','There is no root word here. Listen to the end: us. How is the us ending of a describing word spelt?','The us ending is still spelt ous: enormous.'],
  information:['inform','The root word is inform. The end says ay-shun. Which ending is that?','inform + ation = information.'],
  preparation:['prepare','The root word is prepare. Add the ay-shun ending. What happens to the e of prepare?','prepare loses its e, then add ation: preparation.'],
  sadly:['sad','The root word is sad. Add the lee ending. Does sad change?','sad + ly = sadly. Nothing changes.'],
  happily:['happy','The root word is happy. It ends in a consonant and y. What happens to the y before ly?','Change the y to i, then add ly: happily.'],
  gently:['gentle','The root word is gentle. It ends in le. What happens to the le?','gentle ends in le, so the le changes to ly: gently.'],
  musician:['music','The root word is music. It ends in c, and the new word means a person. Which shun ending is that?','music + ian = musician. The c of music stays, so the ending is spelt cian.'],
  magician:['magic','The root word is magic. It ends in c, and the new word means a person. Which shun ending is that?','magic + ian = magician. The c of magic stays, so the ending is spelt cian.'],
  television:['televise','The root word is televise. The end says zhun. Which spelling says zhun?','televise becomes television: sion says zhun.'],
  division:['divide','The root word is divide. The end says zhun. Which spelling says zhun?','divide becomes division: sion says zhun.'],
  permission:['permit','The root word is permit. It ends in mit. Which shun ending goes with mit?','permit becomes permission: after mit, the ending is ssion.'],
  treasure:['','Listen to the end: the zhuh sound. Which ending says zhuh?','The zhuh sound at the end is spelt sure: treasure.'],
  measure:['','Listen to the end: the zhuh sound. Which ending says zhuh?','The zhuh sound at the end is spelt sure: measure.'],
  adventure:['','Listen to the end: the chuh sound. Which ending says chuh?','The chuh sound at the end is spelt ture: adventure.'],
  picture:['','Listen to the end: the chuh sound. Which ending says chuh?','The chuh sound at the end is spelt ture: picture.']};
 const MIS={famous:'famus',nervous:'nervus',dangerous:'dangerus',enormous:'enormus'};
 const walk=it=>{const a=A(it),d=END[a]||['','Find the root word, then listen to the end. Which ending makes that sound?',`So it is ${a}.`];
  return[b('Find the root word, if there is one, and listen to the end of the word.',null,{say:`Find the root word, if there is one, and listen to the end of the word: ${a}.`}),b(d[1]),
   rv(d[2]+(MIS[a]?` Not ${MIS[a]}: the ending always has the o.`:''),tiles(a,endMk(a,(a.match(/(ous|ation|ly|cian|ssion|sion|ture|sure)$/)||[''])[0])))]};
 FIX(K('Endings: ous, ation, ly, cian, sion, ture, sure'),{
  lesson:T.les(['An ending goes on the end of a root word. Find the root word, then listen to the end of the word to choose the spelling.',
   b('ous says us at the end of a describing word: poison + ous = poisonous. If the root word ends in e, the e usually goes.',V.chips(['poison<b>ous</b>'])),
   b('ation turns a doing word into a thing: admire + ation = admiration. The e of admire goes.',V.chips(['admir<b>ation</b>'])),
   b('ly tells you how: quick + ly = quickly. A consonant and y changes y to i: easy → easily. A word ending in le changes le to ly: simple → simply.',V.chips(['quick<b>ly</b>','eas<b>ily</b>','simp<b>ly</b>']),{say:'ly tells you how: quick, and ly: quickly. A consonant and y changes y to i: easy becomes easily. A word ending in le changes le to ly: simple becomes simply.'}),
   b('cian says shun for a person, when the root word ends in c: electric → electrician.',V.chips(['electri<b>cian</b>']),{say:'c, i, a, n says shun for a person, when the root word ends in c: electric becomes electrician.'}),
   b('sion often says zhun: decide → decision. After a root word ending in mit or ss, use ssion, which says shun: admit → admission.',V.chips(['deci<b>sion</b>','admi<b>ssion</b>']),{say:'s, i, o, n often says zhun: decide becomes decision. After a root word ending in mit or double s, use double s, i, o, n, which says shun: admit becomes admission.'}),
   b('ture says chuh at the end: nature, creature. sure says zhuh at the end: pleasure.',V.chips(['na<b>ture</b>','plea<b>sure</b>']))],walk),
  walk,
  cue:it=>{const d=END[A(it)];return d&&d[0]?`Think of the root word, ${d[0]}. Then listen to the end: which ending spells that sound?`:'Listen to the end of the word. Which ending spells that sound?'},
  why:T.mcs([['Why is musician spelt with cian, not tion?','It is a person, and the root music ends in c',['It is a job in a shop','Because of the m'],'music ends in c and a musician is a person, so the ending is cian. The c of music stays.'],
   ['How do you add ly to happy?','Change the y to i: happily',['Just add ly: happyly','Drop the y: haply'],'happy ends in a consonant and y, so the y becomes i before ly.'],
   ['Which ending says zhuh, as in treasure?','sure',['ture','sion'],'treasure, measure, pleasure: the zhuh sound at the end is spelt sure.']])})}

/* ---- Not words: in, il, im, ir (Year 4) ---- */
{const parse=it=>{const w=(LN(it).match(/not (\w+)\?/)||[])[1]||BIG(it),a=A(it);return{w,a,p:a.slice(0,2)}};
 const RULE={il:'Before l, in becomes il.',im:'Before m or p, in becomes im.',ir:'Before r, in becomes ir.',in:'Before other letters, it stays in.'};
 const walk=it=>{const {w,a,p}=parse(it);
  return[b(`We need the word that means not ${w}. The prefix in means not, and it changes to match the first letter of the root word.`),
   b(`Look at the first letter of ${w}: ${w[0]}. Which one goes before ${w[0]}: in, il, im or ir?`,tiles(w,[[0,1]])),
   rv(`${RULE[p]} ${p} + ${w} = ${a}.${(p==='il'||p==='ir'||(p==='im'&&w[0]==='m'))?` Both ${w[0]}'s stay, so there is a double ${w[0]}.`:''}`,tiles(a,[[0,2]]))]};
 FIX(K('Not words: in, il, im, ir'),{
  lesson:T.les(['The prefix in can mean not. It changes to match the first letter of the root word, so the word is easy to say.',
   b('Before l, use il: logical → illogical. Before m or p, use im: polite → impolite. Before r, use ir: resistible → irresistible. Before other letters, keep in: edible → inedible.',V.table([['<b>il</b>logical','before l'],['<b>im</b>polite','before m or p'],['<b>ir</b>resistible','before r'],['<b>in</b>edible','other letters']]),{say:'Before l, use il: logical becomes illogical. Before m or p, use im: polite becomes impolite. Before r, use ir: resistible becomes irresistible. Before other letters, keep in: edible becomes inedible.'}),
   b('Some other words use un to mean not, like unhappy. That is a different prefix. In this step, every word takes in, il, im or ir.')],walk),
  walk,
  cue:it=>{const {w}=parse(it);return `Look at the first letter of ${w}. Which form of in goes before that letter?`},
  why:T.mcs([['Why is it impossible, not inpossible?','Before p, the prefix is im',['It sounds nicer','Possible starts with i'],'im goes before m or p.'],['Why does irregular have a double r?','ir + regular: the prefix ends in r and the root starts with r',['It is a mistake','All long words have double r'],'Nothing is dropped, so both r\'s stay.']])})}

/* ---- Prefixes: sub, inter, super, anti, auto (Year 4) ---- */
{const PM={sub:'under',inter:'between',super:'above, or more than usual',anti:'against, or the opposite',auto:'self, or by itself'};
 const PRE2=[['sub','way'],['sub','marine'],['sub','heading'],['inter','national'],['inter','city'],['inter','act'],['super','market'],['super','star'],['super','hero'],['anti','septic'],['anti','clockwise'],['auto','biography'],['auto','graph']];
 const WM={subway:'a path or tunnel under a road',submarine:'a boat that goes under the sea',subheading:'a small heading under the main heading',international:'between nations',intercity:'between cities',interact:'to act with each other',supermarket:'a very big shop',superstar:'a star who is more famous than usual',superhero:'a hero with powers above everyone else',antiseptic:'something that works against germs',anticlockwise:'the opposite way to a clock\'s hands',autobiography:'the story of your life, written by yourself',autograph:'your name, written by yourself'};
 const RW={septic:'septic (which means full of germs)'};
 const walk=it=>{if(it.build){const w=it.word,pr=PRE2.find(x=>x[0]+x[1]===w)||['',w];
   return spellW(it,{m:[[0,pr[0].length]],ask:`The root word is ${pr[1]}. The gold gap is a beginning that means ${PM[pr[0]]}. Which prefix is it, and how is it spelt?`,
    note:`${pr[0]} means ${PM[pr[0]]}. ${pr[0]} + ${pr[1]} = ${w}: ${WM[w]||''}. Nothing changes where they join.`,noteSay:`${pr[0]} means ${PM[pr[0]]}. ${pr[0]}, and ${pr[1]}, make ${w}: ${WM[w]||''}. Nothing changes where they join.`})}
  const w=(LN(it).match(/part of (\w+) is/)||[])[1]||BIG(it),p=A(it),r=w.slice(p.length);
  return[b('A prefix is a beginning added to the front of a root word. The root word is a word on its own.'),
   b(`Which part of ${w} is a word on its own? Cover the beginning and look at what is left.`,tiles(w)),
   rv(`${RW[r]||r} is the root word, so ${p} is the prefix. It means ${PM[p]}: ${w} is ${WM[w]||''}. Not ${p+r[0]}: the ${r[0]} belongs to ${r}.`,tiles(w,[[0,p.length]]))]};
 FIX(K('Prefixes: sub, inter, super, anti, auto'),{
  lesson:['A prefix has a meaning. sub means under, inter means between, super means above or more than usual, anti means against, and auto means self.',
   b('To find the prefix, find the root word first. In subtitle, title is a word on its own, so sub is the prefix. Subtitles are words under the picture.',V.chips(['<b>sub</b>','+','title'])),
   b('To spell a word with a prefix, spell the prefix, then the root word. Nothing changes where they join: auto + pilot = autopilot.',V.chips(['<b>auto</b>','+','pilot'])),
   tap('Your turn. Which part of antifreeze is the prefix?',q('antifreeze'),['anti','freeze','antif'],'anti','Not that one. Find the part that is a word on its own first.')],
  walk,
  cue:it=>it&&it.build?'Split it: the beginning, then the root word. Spell the beginning, then the root word.':'Find the root word: the part that is a word on its own. What is left at the front?',
  why:T.mcs([['What does inter mean in international?','between',['under','against'],'international means between nations.'],['What does auto mean in autograph?','self',['car','above'],'An autograph is your name written by yourself.']])})}

/* ---- ch, gue, que and sc words (Year 4) ---- */
{const G=[[['chef','machine','brochure','chalet','parachute','moustache'],'ch','The gold gap makes the sh sound. This word came from French. How do French words spell sh?','Here ch says sh. Words like this came to English from French.'],
  [['scheme','chorus','chemist','echo','character','school'],'ch','The gold gap makes the k sound. This word came from Greek. How do Greek words often spell k?','Here ch says k. Words like this came to English from Greek.'],
  [['league','tongue','plague'],'gue','The gold gap is the g sound at the very end. This word uses a French spelling. Which letters?','The g sound at the end is spelt gue. This spelling came from French.'],
  [['antique','unique','cheque'],'que','The gold gap is the k sound at the very end. This word uses a French spelling. Which letters?','The k sound at the end is spelt que. This spelling came from French.'],
  [['science','scene','discipline','fascinate','crescent','scissors'],'sc','The gold gap makes the s sound. This word came from Latin. Which two letters spell s here?','Here sc says s. These words came from Latin.']];
 const grp=w=>G.find(x=>x[0].includes(w))||[[],'ch','The gold gap is the tricky part. Which letters go there?','Learn the tricky part.'];
 const walk=it=>{const w=it.word,g=grp(w);let m=g[1]==='gue'||g[1]==='que'?endMk(w,g[1]):findMk(w,g[1]);let ask=g[2],note=g[3];
  if(w==='chalet'){m=[[0,2],[5,6]];ask+=' One more letter, at the end, is silent.';note='Here ch says sh, and the t at the end is silent: we say shal-ay. This word came from French.'}
  return spellW(it,{m,ask,note})};
 FIX(K('ch, gue, que and sc words'),{
  lesson:['Some spellings came into English from other languages. Knowing where a word came from helps you spell it.',
   b('ch says sh in words from French: chef, machine. ch says k in words from Greek: chorus, school.',V.chips(['<b>ch</b>ef','<b>ch</b>orus'])),
   b('gue at the end says g, and que at the end says k. Both are French spellings: catalogue, boutique.',V.chips(['catalo<b>gue</b>','bouti<b>que</b>'])),
   b('sc says s in some words from Latin: science, scene.',V.chips(['<b>sc</b>ience','<b>sc</b>ene'])),
   tap('Your turn. anchor comes from Greek, and its middle says k. Which letters go in the gold gap?',gapT('anchor',[[2,4]]),['ch','k','ck'],'ch','Not that one. In words from Greek, the k sound is often spelt ch.')],
  walk,
  cue:'Think where the word came from: French, Greek or Latin. That tells you how the tricky sound is spelt.',
  why:T.mcs([['Why does ch say sh in chef?','The word came from French',['It is a mistake','Because it is short'],'French words like chef, machine and parachute use ch for sh.'],['What does sc say in science?','s',['sk','sh'],'In science and scene, sc says s.'],
   ['What sound does que make at the end of antique?','k',['kw','kyoo'],'que at the end says k: antique, unique, cheque.']])})}

/* ---- ei, eigh and ey words (Year 4) ---- */
{const walk=it=>{const w=it.word;const c=['eigh','ei','ey'].find(x=>w.includes(x))||'ei';const i=w.indexOf(c);
  const tip={eigh:w==='eight'?'eight is the key word for this spelling: weigh, sleigh and neighbour use it too.':'eigh is the spelling in eight, so link this word with eight.',ey:'ey often comes at the end of a word.',ei:'ei often sits in the middle of a word.'}[c];
  return spellW(it,{m:w==='reign'?[[1,4]]:[[i,i+c.length]],ask:`The gold gap is the ay sound${w==='reign'?', and one silent letter':''}. Is the ay sound spelt ei, eigh or ey in this word?`,
   note:`The ay sound here is spelt ${c}. ${tip}${w==='reign'?' The g is silent too.':''}`})};
 FIX(K('ei, eigh and ey words'),{
  lesson:['The ay sound can be spelt ei, eigh or ey. These have to be learnt, but there are clues.',
   b('ey often comes at the end of a word: prey.',V.chips(['pr<b>ey</b>'])),
   b('eigh: think of eight. A horse says neigh.',V.chips(['<b>eigh</b>t','n<b>eigh</b>'])),
   b('ei often sits in the middle of a word: veil.',V.chips(['v<b>ei</b>l'])),
   tap('Your turn. reindeer: the ay sound is in the middle. Which letters go in the gold gap?',gapT('reindeer',[[1,3]]),['ei','ai','ay'],'ei','Not that one. In the middle, this word uses the spelling in veil.')],
  walk,
  cue:'The ay sound can be spelt ei, eigh or ey. Picture the word: which one does it use?',
  why:T.mcs([['Which spelling of the ay sound is in eight?','eigh',['ai','ay'],'eight, weigh, sleigh: the ay sound is spelt eigh.'],['Which word uses ey for the ay sound?','they',['rain','weigh'],'they ends in ey. rain uses ai, and weigh uses eigh.']])})}

/* ---- Apostrophes with plurals (Year 4) ---- */
{const parse=it=>{const a=A(it),who=BIG(it).replace(/^Belonging to /,''),own=a.split(' ')[1]||'',pl=own.replace(/'s?$/,''),ends=own.endsWith("s'");const sing=(who.match(/^more than one (\w+)/)||[])[1]||'';return{a,who,pl,ends,sing}};
 const walk=it=>{const {a,who,pl,ends,sing}=parse(it);
  return[b(`Who owns them? ${who[0].toUpperCase()+who.slice(1)}. Write that word first: ${pl}.`,tiles(pl)),
   b(`Does ${pl} end in s? That tells you where the apostrophe goes.`,tiles(pl,[[pl.length-1,pl.length]])),
   rv(ends?`${pl} ends in s, so add just an apostrophe after the s: ${a}.${sing?` ${sing}'s would mean only one ${sing}.`:''}`:`${pl} does not end in s, so add an apostrophe and s: ${a}. ${pl} is already plural without an s, so do not add an s before the apostrophe.`,q(esc(a)))]};
 FIX(K('Apostrophes with plurals'),{
  lesson:T.les(['To show that something belongs to more than one, write the plural first. Then look at its last letter.',
   b("If the plural ends in s, just add an apostrophe after the s: birds → the birds' nests.",V.chips(["birds<b>'</b>"]),{say:"If the plural ends in s, just add an apostrophe after the s: birds, the birds' nests."}),
   b("If the plural does not end in s, add an apostrophe and s: geese → the geese's eggs.",V.chips(["geese<b>'s</b>"]),{say:"If the plural does not end in s, add an apostrophe and s: geese, the geese's eggs."}),
   b("Compare: One bird's nest. Two birds' nests. The geese's eggs.",V.chips(["bird<b>'s</b>","birds<b>'</b>","geese<b>'s</b>"]))],walk),
  walk,
  cue:'Who owns them? Write that plural word first. Does it end in s?',
  why:T.mcs([["Two girls own the coats. Why is it the girls' coats, not the girl's coats?",'More than one girl, and girls ends in s',['There is one girl','Coats is plural'],"girl's is one girl. girls' is more than one girl: the plural girls ends in s, so the apostrophe goes after the s."],
   ["Why is it the children's toys?",'children does not end in s, so add apostrophe s',['There is one child','It is a mistake'],"children is already plural without an s, so we add 's."]])})}

/* ======================= Year 5 and 6 ======================= */

/* ---- cious and tious ---- */
{const CI={vicious:['vice','vice ends in ce, so the ending is cious.'],gracious:['grace','grace ends in ce, so the ending is cious.'],spacious:['space','space ends in ce, so the ending is cious.'],suspicious:['suspicion','suspicion has a c before the shun sound, so keep the c: cious.'],
  ambitious:['ambition','ambition has tion, so the ending is tious.'],cautious:['caution','caution has tion, so the ending is tious.'],fictitious:['fiction','fiction has tion, so the ending is tious.'],nutritious:['nutrition','nutrition has tion, so the ending is tious.'],infectious:['infection','infection has tion, so the ending is tious.'],
  precious:['','No root word helps with precious. Learn it: the shus sound is spelt cious.'],delicious:['','No root word helps with delicious. Learn it: the shus sound is spelt cious.'],conscious:['','conscious has no root word to help. Learn it: the sh sound is spelt sci, then ous.']};
 const walk=it=>{const w=it.word,d=CI[w]||['','Learn this one.'],e=w.endsWith('scious')?'scious':w.endsWith('tious')?'tious':'cious';
  return spellW(it,{m:endMk(w,e),ask:d[0]?`The gold gap is the shus sound at the end. Think of the root word: ${d[0]}. Does it end in ce, or does it have tion?`:'The gold gap is the shus sound at the end. Is there a root word to help? If not, picture the word: cious or tious?',note:d[1]})};
 FIX(K('cious and tious'),{
  lesson:['The shus sound at the end is spelt cious or tious. Look at the root word to choose.',
   b('If the root word ends in ce, use cious: malice → malicious.',V.chips(['mali<b>ce</b>','→','mali<b>cious</b>']),{say:'If the root word ends in c, e, use c, i, o, u, s: malice becomes malicious.'}),
   b('If the root word has tion, use tious: superstition → superstitious.',V.chips(['supersti<b>tion</b>','→','supersti<b>tious</b>']),{say:'If the root word has t, i, o, n, use t, i, o, u, s: superstition becomes superstitious.'}),
   b('Some words have no root word to help, like precious. Those have to be learnt.'),
   tap('Your turn. repetition becomes repetitious. Which ending goes in the gold gap?',gapT('repetitious',[[6,11]]),['tious','cious','shus'],'tious','Not that one. Look at the root word: repetition has tion.')],
  walk,
  cue:it=>{const d=CI[it&&it.word];return d&&d[0]?`Think of the root word, ${d[0]}. Does it end in ce, or have tion?`:'Is there a root word to help? If not, picture the word: cious or tious?'},
  why:T.mcs([['Why is it gracious, with cious?','The root grace ends in ce',['It sounds like shus','It is a long word'],'A root ending in ce gives cious: grace, gracious.'],['Why is it cautious, with tious?','The root caution has tion',['It is a feeling','Because of the au'],'A root with tion gives tious: caution, cautious.']])})}

/* ---- cial and tial ---- */
{const walk=it=>{const w=it.word,e=w.endsWith('tial')?'tial':'cial',p=w[w.length-5],vow=/[aeiou]/.test(p);
  return spellW(it,{m:endMk(w,e),ask:`The gold gap is the shul sound at the end. Look at the letter just before it: ${p}. Is it a vowel or a consonant?`,
   note:w==='initial'?'initial breaks the rule: a vowel, i, comes before, but it is tial. Learn it.':`The letter before is ${p}, ${vow?'a vowel, so the ending is cial':'a consonant, so the ending is tial'}.`})};
 FIX(K('cial and tial'),{
  lesson:['cial or tial? Look at the letter just before the shul sound.',
   b('A vowel just before: usually cial. benefi + cial = beneficial (the letter before is i).',V.chips(['benefi<b>cial</b>'])),
   b('A consonant just before: usually tial. poten + tial = potential (the letter before is n).',V.chips(['poten<b>tial</b>'])),
   b('A few words break the rule, like initial, financial and commercial. Learn those.'),
   tap('Your turn. glacial: the letter before the shul sound is a, a vowel. Which ending goes in the gold gap?',gapT('glacial',[[3,7]]),['cial','tial','shal'],'cial','Not that one. After a vowel, the ending is usually cial.')],
  walk,
  cue:'Look at the letter just before the shul sound. Is it a vowel or a consonant?',
  why:T.mcs([['Why is special spelt with cial?','A vowel, e, comes just before the ending',['It is a feeling','Because of sp'],'After a vowel we usually write cial.'],['Which word breaks the cial and tial rule?','initial',['partial','social'],'initial has a vowel before tial, so it breaks the rule.']])})}

/* ---- ant or ent ---- */
{const AE={observant:['Think of a related word: observation. Does it have ation?','observation has ation, so the ending is ant: observant.'],
  hesitant:['Think of a related word: hesitation. Does it have ation?','hesitation has ation, so the ending is ant: hesitant.'],
  tolerant:['Think of a related word: toleration. Does it have ation?','toleration has ation, so the ending is ant: tolerant.'],
  innocent:['Look at the letter just before the ending: c. Does it say k or s here?','The c says s: a soft c. After a soft c, use ent: innocent.'],
  decent:['Look at the letter just before the ending: c. Does it say k or s here?','The c says s: a soft c. After a soft c, use ent: decent. (decant is a different word: it means to pour.)'],
  frequent:['Look at the letters just before the ending: qu. Which ending comes after qu?','After qu, use ent: frequent.'],
  subsequent:['Look at the letters just before the ending: qu. Which ending comes after qu?','After qu, use ent: subsequent.'],
  confident:['Think of a related word: confidential. Can you hear the e clearly in it?','confidential has a clear e sound, so the ending is ent: confident. (A confidant, with ant, is a person you tell secrets to.)'],
  obedient:['None of the clues helps with this word. Picture it: which spelling looks right?','obedient has to be learnt: o-be-di-ent, ending in ent.'],
  independent:['None of the clues helps with this word. Picture it: which spelling looks right?','independent has to be learnt: in-de-pen-dent, ending in ent.'],
  relevant:['None of the clues helps with this word. Picture it: which spelling looks right?','relevant has to be learnt: rel-e-vant, ending in ant.'],
  elegant:['None of the clues helps with this word. Picture it: which spelling looks right?','elegant has to be learnt: el-e-gant, ending in ant.']};
 const walk=it=>{const w=A(it),d=AE[w]||['Is there a clue?',`So it is ${w}.`];
  return[b('The end sounds the same either way, so look for a clue: a related word with ation, a soft c or g or a qu before the ending, or a related word where you can hear the e clearly.'),
   b(d[0]),rv(d[1],tiles(w,endMk(w,w.slice(-3))))]};
 FIX(K('ant or ent'),{
  lesson:T.les(['ant or ent? The end sounds the same, so look for a clue.',
   b('Clue 1: a related word with ation means ant: expectation → expectant.',V.chips(['expect<b>ation</b>','→','expect<b>ant</b>']),{say:'Clue 1: a related word with ation means ant: expectation, so expectant.'}),
   b('Clue 2: after a soft c (saying s), a soft g (saying j) or qu, use ent: recent, urgent.',V.chips(['re<b>c</b>ent','ur<b>g</b>ent'])),
   b('Clue 3: a related word where you can hear the e clearly means ent: residential → resident.',V.chips(['resid<b>e</b>ntial','→','resid<b>ent</b>']),{say:'Clue 3: a related word where you can hear the e clearly means ent: residential, so resident.'}),
   b('If there is no clue, the word has to be learnt.')],walk),
  walk,
  cue:'Look for a clue: a related word with ation, a soft c or g or qu before the ending, or a related word with a clear e sound.',
  why:T.mcs([['Why is it hesitant, not hesitent?','There is the word hesitation, so ant',['It sounds like ant','All words end in ant'],'A related word with ation usually means ant.'],
   ['Why is innocent spelt with ent?','The c before the ending is soft: it says s',['It sounds like a tent','innocent is a long word'],'After a soft c, saying s, we use ent: innocent, decent.']])})}

/* ---- able and ible ---- */
{const AB={adorable:['ador','Is ador a whole word, or a word that has lost its last letter?','ador is adore without its e. adore is a word, so the ending is able: adorable.'],
  reliable:['reli','Is reli a whole word, or a word that has changed its last letter?','reli is rely with the y changed to i. rely is a word, so the ending is able: reliable.'],
  valuable:['valu','Is valu a whole word, or a word that has lost its last letter?','valu is value without its e. value is a word, so the ending is able: valuable. The e goes, so it is not valueable.'],
  comfortable:['comfort','Is comfort a whole word?','comfort is a whole word, so the ending is able: comfortable.'],
  understandable:['understand','Is understand a whole word?','understand is a whole word, so the ending is able: understandable.'],
  enjoyable:['enjoy','Is enjoy a whole word?','enjoy is a whole word, so the ending is able: enjoyable.'],
  noticeable:['notice','Is notice a whole word?','notice is a whole word, so the ending is able. Keep the e so the c still says s: noticeable.'],
  possible:['poss','Is poss a whole word?','poss is not a word, so the ending is ible: possible.'],
  horrible:['horr','Is horr a whole word?','horr is not a word, so the ending is ible: horrible.'],
  terrible:['terr','Is terr a whole word?','terr is not a word, so the ending is ible: terrible.'],
  visible:['vis','Is vis a whole word?','vis is not a word, so the ending is ible: visible.'],
  incredible:['incred','Is incred a whole word?','incred is not a word, so the ending is ible: incredible.'],
  sensible:['sens','Is sens a whole word, or a word that has lost its last letter? Careful: a few words break the rule.','sens is sense without its e, so you might expect able. But sensible breaks the rule: it takes ible. Learn it.']};
 const walk=it=>{const w=A(it),d=AB[w]||[w.slice(0,-4),'Is what is left a whole word?',`So it is ${w}.`];
  return[b('Take off the ending and look at what is left.',tiles(d[0])),b(d[1],tiles(d[0])),rv(d[2],tiles(w,[[w.length-4,w.length]]))]};
 FIX(K('able and ible'),{
  lesson:T.les(['able or ible? Take off the ending and look at what is left.',
   b('If a whole word is left, it is usually able: depend + able = dependable.',V.chips(['depend','+','<b>able</b>'])),
   b('It still counts if the word lost its e or changed y to i: excite → excitable, envy → enviable.',V.chips(['excit<b>able</b>','envi<b>able</b>']),{say:'It still counts if the word lost its e or changed y to i: excite becomes excitable, envy becomes enviable.'}),
   b('If what is left is not a word, it is usually ible: aud + ible = audible.',V.chips(['aud','+','<b>ible</b>'])),
   b('A few words break the rule, like sensible. Learn those.')],walk),
  walk,
  cue:'Take off the ending. Is what is left a whole word, or a word that has lost its last letter?',
  why:T.mcs([['Why is enjoyable spelt with able?','enjoy is a whole word',['It sounds like able','All words use able'],'A whole root word usually takes able.'],['Why does noticeable keep its e?','So the c still says s',['To make it longer','It is a mistake'],'Without the e, the c before a would say k.']])})}

/* ---- ie and ei ---- */
{const EXC=['protein','seize'];
 const walk=it=>{const w=A(it),i=w.search(/ie|ei/),afterC=w[i-1]==='c',exc=EXC.includes(w);
  return[b('Find the ee sound. Is there a c just before it?',gapT(w,[[i,i+2]]),{say:`Find the ee sound in ${w}. Is there a c just before it?`}),
   b(exc?'There is no c just before it. But a few words break the rule. Is this one of the rule-breakers you learnt?':afterC?'Yes, a c comes just before it. Which comes first after c, e or i?':'No, there is no c just before it. Which comes first, i or e?',gapT(w,[[i,i+2]])),
   rv(exc?`${w} breaks the rule: it is ei with no c. Learn it: ${w}.`:afterC?`After c, the ee sound is spelt ei: ${w}.`:`No c, so it is i before e: ${w}.`,tiles(w,[[i,i+2]]))]};
 FIX(K('ie and ei'),{
  lesson:T.les(['When the sound is ee, write i before e, except after c.',
   b('No c before the ee sound: i before e. thief.',V.chips(['th<b>ie</b>f'])),
   b('A c just before the ee sound: e before i. deceit.',V.chips(['de<b>cei</b>t'])),
   b('A few words break the rule. Learn them: protein and seize.',V.chips(['prot<b>ei</b>n','s<b>ei</b>ze']))],walk),
  walk,
  cue:'Find the ee sound. Is there a c just before it? And is this one of the rule-breakers?',
  why:T.mcs([['Why is it receive, not recieve?','After c, the ee sound is spelt ei',['Because of the v','It is a mistake'],'i before e, except after c: receive, ceiling.'],['Which word breaks the rule?','protein',['field','ceiling'],'protein has ei with no c before it.']])})}

/* ---- ough words ---- */
{const OUGH={ought:'or',bought:'or',thought:'or',nought:'or',brought:'or',fought:'or',rough:'uff',tough:'uff',enough:'uff',cough:'off',though:'oh',although:'oh',dough:'oh',through:'oo',thorough:'uh',borough:'uh',plough:'ow',bough:'ow'};
 const FAM={or:['bought','thought','fought','ought'],uff:['rough','tough','enough'],off:['trough'],oh:['dough','though'],oo:[],uh:['thorough','borough'],ow:['plough','bough']};
 const walk=it=>{const w=it.word,s=OUGH[w]||'',fam=(FAM[s]||[]).filter(x=>x!==w&&!(w==='although'&&x==='though'));
  return spellW(it,{m:findMk(w,'ough'),ask:`The gold gap says ${s} in this word. Which letters spell it here? Think of the family it belongs to.`,
   note:`Here ough says ${s}${fam.length?`, like in ${fam[0]}`:''}.${s==='oo'?' through is one to learn: very few words have ough saying oo.':''}`})};
 FIX(K('ough words'),{
  lesson:['The letters ough can make at least seven different sounds. Learn the words in families that sound the same.',
   b('bought, thought, fought: here ough says or.',V.chips(['b<b>ough</b>t','th<b>ough</b>t','f<b>ough</b>t'])),
   b('rough, tough, enough: here ough says uff. dough and though: here ough says oh.',V.chips(['r<b>ough</b>','t<b>ough</b>','d<b>ough</b>'])),
   tap('Your turn. Which word has ough saying the same sound as in tough?',null,['rough','dough','bought'],'rough','Not that one. Say them out loud: which one rhymes with tough?')],
  walk,
  cue:'Listen to the sound the ough part makes in this word. Which family does it belong to?',
  why:T.mcs([['What does ough say in tough?','uff',['or','oh'],'rough, tough, enough: ough says uff.'],['Which word has ough saying or?','bought',['dough','plough'],'bought, thought, ought: ough says or.']])})}

/* ---- Silent letters ---- */
{const SIL={doubt:['dou[b]t','The b is silent.'],island:['i[s]land','The s is silent.'],lamb:['lam[b]','The b after m is silent.'],solemn:['solem[n]','The n after m is silent.'],thistle:['this[t]le','The t is silent.'],knight:['[k]ni[gh]t','The k is silent, and so is the gh: igh says eye.'],
  wrestle:['[w]res[t]le','The w and the t are silent.'],gnome:['[g]nome','The g is silent: gn says n.'],knuckle:['[k]nuckle','The first k is silent: kn says n. Later, ck says k.'],honest:['[h]onest','The h is silent: it starts with the o sound.'],
  whistle:['w[h]is[t]le','Two letters are silent: the h after the w, and the t.'],rhyme:['r[h]yme','The h is silent, and the y says eye.'],autumn:['autum[n]','The n after m is silent.'],debt:['de[b]t','The b is silent.']};
 const walk=it=>{const w=it.word,d=SIL[w];if(!d)return spellW(it,{m:[],ask:'One letter is written but not said. Which?',note:'Learn the silent letter.'});const p=parseMk(d[0]);
  const n=p.m.reduce((s,[a,e])=>s+(e-a),0);
  return spellW(it,{m:p.m,ask:`${n>1?`${n} letters`:'One letter'} in the gold gap${n>1?'s are':' is'} silent: we write ${n>1?'them':'it'} but we do not say ${n>1?'them':'it'}. Which?`,note:d[1]})};
 FIX(K('Silent letters'),{
  lesson:['Some letters are written but not said. Many are left over from how words were said long ago.',
   b('climb: the b after m is silent. comb and thumb are the same.',tiles('climb',[[4,5]])),
   b('To spell a word with a silent letter, say it in your spelling voice, sounding the silent letter too: clim-b.'),
   tap('Your turn. listen has a silent letter. Which letter goes in the gold gap?',gapT('listen',[[3,4]]),['t','s','n'],'t','Not that one. Say it in your spelling voice: lis-ten.')],
  walk,
  cue:'Say it slowly in your spelling voice. Which letter do we write but not say?',
  why:T.mcs([['Which letter is silent in knight?','k (and the gh)',['n','t'],'kn says n, and igh says eye.'],['Why does doubt have a b?','It came from an old Latin word with b',['It says b','It is a mistake'],'doubt comes from the Latin word dubitare. Writers added the b to match it, but it was never said.']])})}

/* ---- Adding endings to fer words ---- */
{const ST={referring:'re-FER-ring',referred:'re-FERRED',referral:'re-FER-ral',preferring:'pre-FER-ring',preferred:'pre-FERRED',transferring:'trans-FER-ring',transferred:'trans-FERRED',inferring:'in-FER-ring',
  reference:'REF-er-ence',preference:'PREF-er-ence',referee:'ref-er-EE',transference:'TRANS-fer-ence',conference:'CON-fer-ence',inference:'IN-fer-ence'};
 const walk=it=>{const [r,e]=BIG(it).split('+').map(x=>x.trim()),a=A(it),dbl=/rr/.test(a);
  return[b(`Join ${r} and ${e}, and say the new word out loud.`,V.chips([esc(r),'+',esc(e)]),{say:`Join ${r} and ${e}, and say the new word out loud: ${a}.`}),
   b('Which part is said most strongly? Is it still fer, or has the strong part moved away from fer?'),
   rv(dbl?`${ST[a]||a}: fer stays strong, so double the r: ${a}.`:`${ST[a]||a}: the strong part moves away from fer, so keep one r: ${a}.`,tiles(a,dbl?findMk(a,'rr'):findMk(a,'r',a.indexOf('fer'))))]};
 FIX(K('Adding endings to fer words'),{
  lesson:T.les(['When you add an ending to a word that ends in fer, say the new word out loud and listen for the strong part.',
   b('If fer is still the strong part, double the r: con-FER-ring, so conferring.',V.chips(['confe<b>rr</b>ing']),{say:'If fer is still the strong part, double the r: conferring.'}),
   b('If the strong part moves away from fer, keep one r: DEF-er-ence, so deference.',V.chips(['defe<b>r</b>ence']),{say:'If the strong part moves away from fer, keep one r: deference.'})],walk),
  walk,
  cue:'Say the new word out loud. Is fer still the strong part?',
  why:T.mcs([['Why is it preferring with double r?','The fer is still stressed',['Because of ing','All fer words double'],'pre-FER-ring: the stress stays on fer, so double the r.'],['Why is it reference with one r?','The stress moves to the start: REF-er-ence',['It is a noun','It is short'],'When the stress moves off fer, keep one r.']])})}

/* ---- Year 5 and 6 word list 1 ---- */
FIX(K('Year 5 and 6 word list 1'),{
 lesson:['Learn these Year 5 and 6 words by breaking them into beats and spotting the trap.',...worked('emba[rr]a[ss]','embarrass has a double r AND a double s.'),
  whichTap('Your turn. Say environment slowly in beats. Which spelling is right?','environment',['enviroment','envirnment'],'Not that one. Say every beat: en-vi-ron-ment. Don\'t miss the n.')],
 walk:trickWalk(5),cue:trickCue,
 why:T.mcs([['What is a helpful way to remember how to spell accommodate?','It has room for two c\'s and two m\'s',['It has one c and one m','Only learn the first half'],'accommodate: double c and double m. It is big enough to accommodate both.'],
  ['Why is it definite, not definate?','It has finite inside it',['It sounds like ate','It is a mistake'],'de-finite: think of finite.']])});
})();
