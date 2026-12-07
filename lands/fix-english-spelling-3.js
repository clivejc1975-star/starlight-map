/* audit 7 Dec 2026: fixes for the units in packet english-spelling-3 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Bee Garden spelling, Years 5 and 6: the statutory word lists 2 and 3, Tricky Year 6 spellings, homophones, ance/ancy/ence/ency,
   tricky plurals, Greek and Latin roots, hyphens after co- and re-.
   Every unit: a worked example on a word that is not in the unit, then her own example with the method stopping one step short,
   then a TAP; a walk-through about THIS question that never shows the answer before the reveal; a short cue; why-questions on the unit's own words. */
(function(){const T=TEACH;
const V=T.v,strip=T.strip,esc=T.esc,A=T.A;
const b=T.b,rv=T.rv;
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const GOLD='background:#ffe48a;color:#2b2350';
const parseMk=s=>{let w='',m=[],st=-1;for(const c of s){if(c==='['){st=w.length}else if(c===']'){m.push([st,w.length])}else w+=c}return{w,m}};
/* the word as letter tiles: marked letters glow; hide=true shows only the marked letters (the tricky part), never the whole word */
const tiles=(w,marks=[],hide=false)=>{const on=i=>marks.some(([s,e])=>i>=s&&i<e);
 return `<div class="tv-row">${[...w].map((c,i)=>`<span class="tv-chip" style="min-width:34px;${on(i)?GOLD:''}">${hide&&!on(i)?'&nbsp;':esc(c)}</span>`).join('')}</div>`};
const claps=n=>V.emo('👏',n,{size:40});
const spelt=w=>[...w].join('-');
const big=it=>strip(it&&it.big||'');
const tapBeat=(ask,opts,ans,html,no)=>({text:ask,say:ask,html,tap:{opts:opts.map(esc),ans:opts.indexOf(ans),no:no||'Not that one. Look at the steps again.'}});

/* ================= statutory spelling words (Years 5 and 6) =================
   word | beats as written | beats as a UK voice should say them | [tricky part] | the tricky bit (never the whole word) | two wrong spellings for the TAP */
const SW={};
`accommodate|ac-com-mo-date|ack, kom, ⟦er⟧, date|a[cc]o[mm]odate|It is big enough to hold two pairs: a double c and a double m.|accomodate,acommodate
embarrass|em-bar-rass|em, bar, russ|emba[rr]a[ss]|Two pairs of double letters: a double r and a double s.|embarass,embarras
environment|en-vi-ron-ment|en, vye, run, ment|enviro[n]ment|There is an n you hardly hear, just before the ment at the end.|enviroment,envirnment
equipment|e-quip-ment|ih, kwip, ment|e[qu]ipment|equip, then ment. The kw sound is spelt qu, and equip keeps one p.|equippment,ekwipment
especially|es-pe-cial-ly|ess, pesh, ul, ee|[e]spe[ci]a[ll]y|It starts with es, not ex. The middle sounds like special, and adding ly makes a double l.|expecially,especialy
exaggerate|ex-ag-ger-ate|ig, zaj, ⟦er⟧, rate|exa[gg]e[r]ate|A double g, even though you hear a j sound, and only one r.|exagerate,exaggerrate
excellent|ex-cel-lent|ek, sell, unt|ex[c]e[ll]ent|A c hides after the x, then a double l. It ends in ent.|exellent,excelent
existence|ex-is-tence|ig, ziss, tunce|exist[ence]|exist, then the ending. The ending has an e, not an a.|existance,existense
explanation|ex-pla-na-tion|ek, spluh, nay, shun|expl[a]nation|explain drops its i when it becomes this word.|explaination,explanasion
familiar|fa-mil-i-ar|⟦f+er⟧, mill, ee, ⟦er⟧|fami[l][iar]|One l, and it ends in iar, not ier.|familier,famillar
foreign|for-eign|forr, un|for[eig]n|The end has a silent g, like the g in reign, and the e comes before the i.|foriegn,forein
forty|for-ty|for, tee|f[o]rty|four drops its u in this word.|fourty,forti
frequently|fre-quent-ly|free, kwunt, lee|fre[qu]ent[ly]|frequent, then ly. The kw sound is spelt qu.|frequantly,freqently
government|gov-ern-ment|guv, urn, ment|gover[n]ment|govern, then ment. Don't lose the n you hardly hear.|goverment,govenment
guarantee|guar-an-tee|garr, un, tee|g[u]arant[ee]|A silent u after the g, and it ends in a double e.|garantee,guarentee
harass|har-ass|harr, uss|ha[r]a[ss]|Only one r, but a double s.|harrass,harras
hindrance|hin-drance|hin, druns|hin[dr]ance|Think of hinder: the e between the d and the r drops out, so d and r sit together.|hinderance,hindrence
identity|i-den-ti-ty|eye, den, tit, ee|identi[ty]|Four beats, and it ends in ity: say every beat.|identaty,idenity
immediately|im-me-di-ate-ly|im, ee, dee, ut, lee|i[mm]edi[ate]ly|A double m, and immediate keeps its e before ly.|imediately,immediatly
individual|in-di-vid-u-al|in, dih, vij, oo, ul|individ[ual]|The j sound is spelt d, and it ends in ual.|indivijual,individule
interfere|in-ter-fere|in, ⟦t+er⟧, fear|inter[fere]|inter, then the end: it sounds like fear but is spelt ere.|interfear,interfeer
interrupt|in-ter-rupt|in, ⟦t+er⟧, rupt|inte[rr]upt|inter, then rupt. Put them together and you get a double r.|interupt,intterupt
language|lan-guage|lang, gwij|lan[gu]a[ge]|The letter u comes after the g, and the end sounds like ij but is spelt age.|langauge,languige
leisure|lei-sure|lezh, ⟦er⟧|l[ei][s]ure|ei says eh here, and the zh sound is spelt s.|liesure,leasure
lightning|light-ning|lite, ning|light[n]ing|light, then ning. There is no e in the middle: that would be a different word.|lightnig,litening
marvellous|mar-vel-lous|mah, ⟦v+er⟧, luss|marve[ll]ous|marvel, then ous. In British English the l doubles.|marvellus,marverlous
mischievous|mis-chie-vous|miss, chiv, uss|mischie[v]ous|Think of mischief: the f changes to v. Only three beats, so no extra i before ous.|mischievious,mischevous
muscle|mus-cle|muss, ul|mus[c]le|A silent c after the s, and it ends in le.|mussle,muscel
necessary|nec-es-sar-y|ness, ⟦er⟧, ⟦s+er⟧, ree|ne[c]e[ss]ary|One c and a double s, like a shirt with one collar and two sleeves.|neccessary,necesary
neighbour|neigh-bour|nay, ⟦b+er⟧|n[eigh]b[our]|The ay sound is spelt eigh, as in eight, and the end is spelt our.|neihbour,naybour
nuisance|nui-sance|nyoo, sunce|n[ui]s[ance]|The yoo sound is spelt ui, and it ends in ance.|nuisence,newsance
occupy|oc-cu-py|ock, yoo, pie|o[cc]up[y]|A double c, and the pie sound at the end is spelt py.|ocupy,occupie
occur|oc-cur|⟦er⟧, kur|o[cc]u[r]|A double c, but only one r at the end.|ocur,occurr
opportunity|op-por-tu-ni-ty|op, ⟦er⟧, tyoo, nit, ee|o[pp]ortunity|A double p, then say all five beats.|oportunity,opportunaty
parliament|par-lia-ment|par, ⟦l+er⟧, ment|parl[ia]ment|After the l come two vowels you hardly hear: first i, then a.|parlament,parliment
persuade|per-suade|⟦p+er⟧, swade|pers[ua]de|The way sound is spelt ua.|perswade,persuaid
physical|phys-i-cal|fiz, ih, kul|[ph][y]sical|The f sound is spelt ph, and the short i sound after it is spelt y.|fysical,phisical
prejudice|prej-u-dice|prej, oo, diss|pre[j]ud[ice]|pre, then j, not dj. The end says iss but is spelt ice.|predjudice,prejudise
privilege|priv-i-lege|priv, ill, ij|privil[e]g[e]|There is no d before the g, and the end is spelt with two e's: one before the g, one after.|priviledge,privelege
profession|pro-fes-sion|pruh, fesh, un|pro[f]e[ss]ion|Only one f, then a double s before ion.|proffession,profesion
programme|pro-gramme|pro, gram|progra[mme]|In British English, the TV kind ends in mme: a double m and an e.|programm,programe
pronunciation|pro-nun-ci-a-tion|pruh, nun, see, ay, shun|pronun[ci]ation|pronounce drops its o here: the middle says nun, not noun.|pronounciation,pronunsiation
queue|queue|kyoo|[q]ueue|After the q, the yoo sound takes four letters, all vowels, taking turns.|que,queu
recognise|rec-og-nise|reck, ug, nize|reco[g]ni[s]e|Don't forget the g you hardly hear, and in British English it ends in ise.|reconise,reckognise
recommend|rec-om-mend|reck, ⟦er⟧, mend|re[c]o[mm]end|Only one c, but a double m.|reccomend,recomend
relevant|rel-e-vant|rell, ⟦er⟧, vunt|rel[e]v[ant]|The middle letter is e, and it ends in ant.|relevent,revelant
restaurant|res-tau-rant|ress, ⟦t+er⟧, ront|rest[au]r[ant]|There is an au in the middle that you hardly hear, and it ends in ant.|resturant,restaurent
rhyme|rhyme|rime|r[h][y]me|A silent h after the r, the eye sound is spelt y, and there is an e at the end.|ryhme,rhime
rhythm|rhy-thm|rith, um|r[h][y]thm|No a, e, i, o or u at all: a silent h after the r, and the i sound is spelt y.|rythm,rhythum
sacrifice|sac-ri-fice|sack, rih, fice|sacr[i]f[ice]|The middle vowel is i, not ‘a’ or ‘e’, and it ends in ice.|sacrafice,sacrifise
secretary|sec-re-tar-y|seck, ⟦r+er⟧, ⟦t+er⟧, ree|secr[e]tary|Think of secret: keep its e, then add ary.|secratary,secetary
shoulder|shoul-der|shole, ⟦d+er⟧|sh[oul]der|The oh sound is spelt oul, with a quiet l.|sholder,showlder
signature|sig-na-ture|sig, ⟦n+er⟧, ⟦ch+er⟧|si[g]na[ture]|Think of sign: here you can hear the g. The end is spelt ture.|signiture,sygnature
sincere|sin-cere|sin, seer|sin[c][ere]|The s sound in the middle is spelt c, and the end sounds like ear but is spelt ere.|sinsere,sincear
soldier|sol-dier|sole, ⟦j+er⟧|sol[di]er|The j sound is spelt di.|soljer,soldjer
stomach|stom-ach|stum, uck|st[o]m[ach]|The o says u, and the uck sound at the end is spelt ach.|stomack,stumach
sufficient|suf-fi-cient|⟦s+er⟧, fish, unt|su[ff]i[ci]ent|A double f, and the sh sound is spelt ci.|suficient,sufficent
suggest|sug-gest|⟦s+er⟧, jest|su[gg]est|A double g, even though the second g says j.|sugest,suggjest
symbol|sym-bol|sim, bul|s[y]mb[o]l|The i sound is spelt y, and it ends in ol.|simbol,symbel
system|sys-tem|siss, tum|s[y]stem|The i sound is spelt y.|sistem,systum
temperature|tem-per-a-ture|tem, ⟦p+er⟧, ⟦r+er⟧, ⟦ch+er⟧|temper[a]ture|Think of temper, then an a you hardly hear, then ture.|temprature,temperture
thorough|thor-ough|⟦th+er⟧, ⟦r+er⟧|thor[ough]|It starts like thor, and the uh sound at the end is spelt ough.|thorogh,thurough
twelfth|twelfth|twelfth|twel[f]th|twelve changes its ve to f, then adds th.|twelth,twelvth
variety|va-ri-e-ty|⟦v+er⟧, rye, ⟦er⟧, tee|var[i]e[ty]|Think of vary: the y changes to i before the ending.|vareity,varity
vegetable|veg-e-ta-ble|vej, ⟦er⟧, ⟦t+er⟧, bul|veg[e]t[able]|There is an e straight after veg, even though many people skip it. It ends in able.|vegtable,vegetible
vehicle|ve-hi-cle|vee, ih, kul|ve[h]i[cle]|There is a silent h in the middle, and it ends in cle.|veicle,vehical
yacht|yacht|yot|ya[ch]t|It sounds like yot, but there is a silent ch before the t.|yot,yaht
conscience|con-science|kon, shunce|con[sc]ience|Think of con, then science: the s and c sit together.|consience,conshence
definite|def-i-nite|deff, ih, nut|def[i]n[i]te|Think of finite, which means having an end: it is hiding inside.|definate,defenite`.split('\n').forEach(l=>{const [w,sy,sp,mk,note,wr]=l.split('|');const p=parseMk(mk);if(p.w!==w)throw new Error('fix-es3 marks '+w);SW[w]={w,sy:sy.split('-'),sp,m:p.m,note,wrong:wr.split(',')}});
const swInfo=w=>SW[w]||{w,sy:[w],sp:w,m:[],note:'Say each part slowly. Find the part that is not spelt the way it sounds.',wrong:[]};
const clapBeat=d=>d.sy.length>1?b(`Say it slowly and clap the beats: ${d.sy.length} claps.`,claps(d.sy.length),{say:`Say it slowly and clap: ${d.sp}. ${d.sy.length} claps.`})
 :b('Say it slowly, in a spelling voice: say every sound you can, even the quiet ones.',null,{say:`Say it slowly, in a spelling voice: ${d.sp}.`});
const trickBeat=d=>b('The tricky bit: '+d.note,tiles(d.w,d.m,true));
const spellReveal=d=>rv(`So we spell it ${spelt(d.w)}: ${d.w}.${d.sy.length>1?` Beats: ${d.sy.join('-')}.`:''}`,tiles(d.w,d.m,false),{say:`${d.w}: ${[...d.w].join(', ')}.`});
const spellWalk=it=>{const d=swInfo(it.word);return[clapBeat(d),trickBeat(d),spellReveal(d)]};
const spellCue=it=>{const d=swInfo(it&&it.word);return (d.sy.length>1?`Clap it: ${d.sy.length} beats. `:'Say it slowly, sound by sound. ')+'Tricky bit: '+d.note};
const sayWord=w=>typeof say1==='function'?say1(w):w+'.';
/* lesson: what the method is; a fully worked word that is not in this unit; then her own word, method one step short, then she picks the spelling */
const spellLesson=(worked)=>ex=>{const d=swInfo(worked),out=[
 b('These are words every Year 5 and 6 pupil learns to spell. Two steps: clap the beats, then find the tricky bit, the part that is not spelt the way it sounds.'),
 b(`Watch me with ${worked}. Clap it: ${d.sy.join(', ')}. ${d.sy.length} beats.`,claps(d.sy.length),{say:`Watch me with ${worked}. Clap it: ${d.sp}. ${d.sy.length} beats.`}),
 b(`The tricky bit: ${d.note} So ${worked} is spelt ${spelt(worked)}.`,tiles(worked,d.m,false),{say:`The tricky bit: ${d.note} So ${worked} is spelt ${[...worked].join(', ')}.`})];
 if(!ex||!ex.word||!SW[ex.word])return out;const e=SW[ex.word];
 out.push(b('Now your word. Listen carefully.',null,{say:`Now your word. ${sayWord(e.w)}`}),clapBeat(e),trickBeat(e));
 const op=sh([e.w,...e.wrong.slice(0,2)]);
 out.push(Object.assign(tapBeat('Which spelling is right? You choose!',op,e.w,tiles(e.w,e.m,true),'Not that one. Check the tricky bit again.'),{say:`Which is the right spelling of ${e.w}? You choose!`}));
 return out};
const spellUnit=(worked,why)=>({lesson:spellLesson(worked),walk:spellWalk,cue:spellCue,why:T.mcs(why)});
T.fix('L:f-sp:Year 5 and 6 word list 2',spellUnit('accommodate',[
 ['Which memory trick helps you spell necessary?','A shirt has one collar and two sleeves: one c, two s\'s',['Two collars and one sleeve: two c\'s, one s','Only the first half is tricky'],'A shirt has one collar (one c) and two sleeves (two s\'s). So necessary has one c and a double s.'],
 ['Which word helps you spell mischievous?','mischief, with the f changed to v',['mistake','chive'],'Take mischief and add ous: the f becomes v, like leaf becomes leaves. It has only three beats, mis-chie-vous, so there is no extra i.'],
 ['Why is there no e between the d and the r in hindrance?','The e in hinder drops out in hindrance',['There is no e in hinder','Words ending in ance never have an e'],'The word hinder has an e before the r, but in hindrance it drops out. Say it: hin-drance has only two beats.']]));
T.fix('L:f-sp:Year 5 and 6 word list 3',spellUnit('embarrass',[
 ['Why does secretary have an e after the r?','It comes from secret, which keeps its e',['It sounds like eh','Every long word has one'],'Take secret and add ary: secretary. Keep the e from secret, even though you hardly hear it.'],
 ['Why is it pronunciation, not pronounciation?','The o drops out: the middle says nun, not noun',['Because it is a noun','Both spellings are right'],'The word pronounce has noun in it, but pronunciation says pro-nun-ci-a-tion, so the o goes.'],
 ['How can you remember the y in physical?','The short i sound after ph is spelt y, as in gym',['There are no vowels in physical','The y says eye'],'Say phys-i-cal: ph says f, and the short i sound is spelt y, just like in gym and system.']]));
T.fix('L:f-sp:Tricky Year 6 spellings',spellUnit('necessary',[
 ['Why is it definite, not definate?','It has finite inside it',['It sounds like ate','Because it is a long word'],'Take de and add finite: finite ends in ite, so definite does too.'],
 ['How is the end of privilege spelt?','It ends in lege, with no d',['It ends in ledge, like a window ledge','It ends in lidge'],'It sounds like lij, but there is no d: priv-i-lege.'],
 ['Which memory trick helps with accommodate?','It is big enough to hold two c\'s and two m\'s',['It has one of each','Only the m is doubled'],'To accommodate means to have room for. The word has room for a double c and a double m.']]));

/* ================= Year 5 and 6 homophones ================= */
const HM={aisle:'a path between rows of seats',isle:'an island',allowed:'let, or given permission',aloud:'out loud, so people can hear',stationary:'standing still, not moving',stationery:'pens, paper and things for writing',
 steel:'a strong metal',steal:'to take something that is not yours',cereal:'a breakfast food made from grain',serial:'a story told in parts',guessed:'gave an answer without being sure (from guess)',guest:'a visitor',
 morning:'the early part of the day',mourning:'being very sad because someone has died',past:'by or beyond, or the time before now',passed:'went by, or handed over (a doing word, from pass)',
 whose:'belonging to which person',"who's":'short for who is',principal:'the head of a college, or the most important',principle:'a rule or a belief',bridle:'the straps on a horse\'s head',bridal:'to do with a bride',
 threw:'sent flying with your arm (from throw)',through:'in one side and out of the other',herd:'a group of animals',heard:'listened (from hear)',medal:'a prize for winning',meddle:'to interfere'};
const cap=w=>w.charAt(0).toUpperCase()+w.slice(1);
const mean=w=>HM[String(w).toLowerCase()]||'';
const homPair=it=>{const a=A(it),o=T.choices(it).find(x=>x!==a)||'';return[a,o]};
const homNote=it=>{const B=big(it);if(/went … the/.test(B))return' Look for the doing word: the sentence already has one, went.';if(/^She … the salt/.test(B))return' Is the missing word what she did, the doing word?';return''};
const homWalk=it=>{const [a,o]=homPair(it);const pr=[a,o].sort();const s=strip(it.right||'');return[
 b(`The words ${pr[0]} and ${pr[1]} sound alike, but they are spelt differently and mean different things.`,V.chips(pr.map(esc))),
 b(`Here is what they mean. ${cap(pr[0])}: ${mean(pr[0])}. ${cap(pr[1])}: ${mean(pr[1])}.`,V.table(pr.map(x=>[esc(x),esc(mean(x))]))),
 b('Read the sentence. Which meaning does it need?'+homNote(it),V.big(esc(big(it)))),
 rv(`${s} The sentence needs the meaning “${mean(a).replace(/ \(.*\)$/,'')}”, so it is ${a}.`,V.big(esc(s)))]};
T.fix('L:f-sp:Year 5 and 6 homophones',{
 lesson:ex=>{const out=[b('Homophones sound the same, but they are spelt differently and mean different things. To choose, work out which meaning the sentence needs.'),
  b('Watch me with this sentence: She won a gold …',V.big('She won a gold …'),{say:'Watch me with this sentence: She won a gold, blank.'}),
  b('Here, medal means a prize for winning, and meddle means to interfere. A prize fits, so it is medal: She won a gold medal.',V.table([['medal','a prize for winning'],['meddle','to interfere']])),
  b('Some pairs only sound almost the same. The noun advice is a thing you give: Take my advice. The verb advise is a doing word, and it ends with a z sound: I advise you to rest.',V.chips(['advi<b>c</b>e (noun)','advi<b>s</b>e (verb)']))];
  if(!ex||!ex.ch)return out;const w=homWalk(ex).filter(x=>!x.reveal);out.push(b('Now you try.'),...w);
  const op=T.choices(ex);out.push(tapBeat('So which spelling fits? You choose!',op,A(ex),V.big(esc(big(ex)))));return out},
 walk:homWalk,
 cue:it=>{const [a,o]=homPair(it);const pr=[a,o].sort();const sm=x=>mean(x).replace(/ \(.*\)$/,'');return `Which meaning does the sentence need: “${sm(pr[0])}” or “${sm(pr[1])}”?`},
 why:T.mcs([
  ['Which is the verb, the doing word: advice or advise?','advise',['advice','both'],'The doing word is advise: I advise you to rest. The thing you give is advice: good advice. Listen: advise ends with a z sound.'],
  ['Which word fills the gap? Read the poem …','aloud',['allowed','alowed'],'Read it out loud, so people can hear: aloud. The word allowed means given permission, and alowed is not a word.'],
  ['How can you remember that stationery means pens and paper?','stationery has an e, like envelopes',['stationery has an a, like a car','They mean the same thing'],'Remember stationery with an e: e for envelopes, pens and paper. Stationary with an a means standing still, like a car at a red light.']])});

/* ================= ance, ancy, ence and ency ================= */
/* the helper word for each, asked as a clue so the first miss never names the answer */
const ANC={appearance:{h:null,clue:'Is there a word appearant or appearent? Neither is a real word, so there is no helper word here.',why:'There is no helper word, so this one is learned. Memory trick: appear starts with a, and so does its ending: appear + ance = appearance.'},
 tolerance:{h:'tolerant',clue:'What do we call someone who puts up with things calmly? They are toler…'},
 assistance:{h:'assistant',clue:'What do we call a helper in a classroom? A teaching assist…'},
 hesitancy:{h:'hesitant',clue:'What do we call someone who is not sure and holds back? They are hesit…'},
 expectancy:{h:'expectant',clue:'What do we call someone who is waiting for something to happen? They are expect…'},
 innocence:{h:'innocent',clue:'What do we call someone who did nothing wrong? They are innoc…'},
 confidence:{h:'confident',clue:'What do we call someone who feels sure they can do it? They are confid…'},
 obedience:{h:'obedient',clue:'What do we call a dog that does what it is told? It is obedi…'},
 frequency:{h:'frequent',clue:'What do we call something that happens very often? It is frequ…'},
 emergency:{h:'emergent',clue:'The helper word here is a rare one: emergent, which means just starting to come out. Look at how it ends.'},
 independence:{h:'independent',clue:'What do we call someone who can do things on their own? They are independ…'},
 substance:{h:'substantial',clue:'Think of substantial, which means large: you can clearly hear an ‘a’ in it, sub-STAN-shul.',why:'The helper word substantial has a clear a sound, so the ending has an a: substance.'},
 urgency:{h:'urgent',clue:'What do we call a job that must be done right now? It is urg…'}};
const ancEnd=w=>(w.match(/(ancy|ency|ance|ence)$/)||[''])[0];
const ancWalk=it=>{const w=A(it),d=ANC[w]||{clue:'Look for a related word that ends in ant or ent.'},e=ancEnd(w),st=w.slice(0,w.length-e.length);
 const why=d.why||(d.h?`The helper word ${d.h} has ${d.h.match(/(ant|ent)$/)[0]}, so the ending has ${e[0]==='a'?'an a':'an e'}: ${w}.`:`So it is ${w}.`);return[
 b('Find a related word that ends in ant or ent. Its vowel, ‘a’ or ‘e’, tells you the vowel in the ending.'),
 b(d.clue,V.big(esc(st+'…')),{say:d.clue.replace(/\s*\w+…/,' what?')}),
 b(d.h?'Does the helper word end in ant or ent? Then choose the ending with the same vowel.':'With no helper word, you have to remember this one.'),
 rv(why,V.big(esc(st)+'<b>'+esc(e)+'</b>'))]};
T.fix('L:f-sp:ance, ancy, ence and ency',{
 lesson:ex=>{const out=[b('Many nouns end in ance, ancy, ence or ency. To choose ‘a’ or ‘e’, look for a related word that ends in ant or ent. It has the same vowel.'),
  b('Watch me. Important ends in ant, so the noun is importance. Different ends in ent, so the noun is difference. Vacant has ant, so vacancy has an a too.',V.chips(['import<b>ant</b> → import<b>ance</b>','differ<b>ent</b> → differ<b>ence</b>','vac<b>ant</b> → vac<b>ancy</b>'])),
  b('If there is no related word, the spelling has to be learned.')];
  if(!ex||!ex.ch)return out;out.push(b('Now you try.'),...ancWalk(ex).filter(x=>!x.reveal));
  out.push(tapBeat('So which spelling is right? You choose!',T.choices(ex),A(ex),V.big(esc(big(ex)))));return out},
 walk:ancWalk,
 cue:it=>{const d=ANC[A(it)];return d&&d.h?'Find the helper word ending in ant or ent. '+d.clue:'Is there a related word ending in ant or ent? If not, this one has to be learned.'},
 why:T.mcs([
  ['Why is it confidence, not confidance?','The helper word confident ends in ent',['It sounds like dance','Every word uses ence'],'The helper word confident ends in ent, and an ent word gives ence or ency. So confidence has an e.'],
  ['Which spelling matches hesitant?','hesitancy',['hesitency','hesitence'],'The word hesitant ends in ant, so its noun has an a: hesitancy.'],
  ['What helps you choose between ance and ence?','A related word ending in ant or ent',['How long the word is','The first letter of the word'],'Tolerant gives tolerance, and innocent gives innocence. The related word has the same vowel.']])});

/* ================= tricky plurals ================= */
const PF={wolf:'v',knife:'v',leaf:'v',half:'v',loaf:'v',thief:'v',chief:'f',cliff:'f'};
const OES=['potato','tomato','hero','echo'];
const plKind=w=>w in PF?'f':/o$/.test(w)?'o':/is$/.test(w)?'is':'';
const plWalk=it=>{const w=big(it),a=A(it),k=plKind(w);
 if(k==='f')return[b(`The word ${w} ends in ${/fe$/.test(w)?'fe':'f'}. Say the plural out loud: two …`,null,{say:`The word ${w} ends in ${/fe$/.test(w)?'f e':'f'}. Say the plural out loud: two what?`}),
  b('Listen to the end. Do you hear an f sound or a v sound?'),
  b('If you hear v, change the f or fe to ves. If you hear f, just add s.'),
  rv(PF[w]==='v'?`You hear a v sound, so ${/fe$/.test(w)?'fe':'f'} changes to ves: one ${w}, two ${a}.`:`You hear an f sound, so just add s: one ${w}, two ${a}.`)];
 if(k==='o')return[b(`The word ${w} ends in o. Saying the plural out loud will not help: s and es sound the same here.`),
  b('Most words ending in o just add s, like radios and zoos. A small group adds es, and you learn which ones.'),
  b(`Is ${w} one of the small es group from the lesson?`),
  rv(OES.includes(w)?`Yes: ${w} is in the es group (potato, tomato, hero, echo). One ${w}, two ${a}.`:`No: ${w} is not in the es group, so it just adds s. One ${w}, two ${a}.`)];
 return[b(`The word ${w} ends in is. Words like this come from Greek.`),b('In these words, the is at the end changes to es: one axis, two axes.'),b(`Now do the same with ${w}.`),rv(`The is changes to es: one ${w}, two ${a}.`)]};
T.fix('L:f-sp:Tricky plurals',{
 lesson:ex=>{const out=[b('Most plurals just add s. Three groups are trickier.'),
  b('1. Words ending in f or fe: say the plural out loud. Hear a v? Change f or fe to ves: calf becomes calves, and wife becomes wives. Hear an f? Just add s: roof becomes roofs.',V.chips(['cal<b>ves</b>','wi<b>ves</b>','roof<b>s</b>'])),
  b('2. Words ending in o: s and es sound the same, so you have to learn them. Most just add s: radios, zoos. A small group adds es: potato, tomato, hero and echo.',V.chips(['potato','tomato','hero','echo'])),
  b('3. Words ending in is come from Greek: the is changes to es. One axis, two axes.',V.chips(['ax<b>is</b> → ax<b>es</b>']))];
  if(!ex||!ex.ch)return out;out.push(b('Now you try.'),...plWalk(ex).filter(x=>!x.reveal));
  out.push(tapBeat('So which plural is right? You choose!',T.choices(ex),A(ex),V.big(esc(big(ex)))));return out},
 walk:plWalk,
 cue:it=>{const w=big(it),k=plKind(w);return k==='f'?'Say the plural out loud: do you hear an f sound or a v sound at the end?':k==='o'?'Most words ending in o just add s. Is this one in the small group that adds es?':'Words ending in is come from Greek: what happens to the is?'},
 why:T.mcs([
  ['Why is it chiefs, not chieves?','You hear an f sound when you say chiefs',['Every word ending in f adds ves','Chiefs are important people'],'Say it: chiefs. You hear f, so just add s. In leaves you hear v, so the f changes to ves.'],
  ['Why is it potatoes, not potatos?','Potato is one of the few o words that add es',['Every word ending in o adds es','Potatoes are vegetables'],'Most o words just add s (pianos, photos), but a few, like potato, tomato, hero and echo, add es. These have to be learned.'],
  ['Why does crisis become crises?','In Greek words ending in is, the is changes to es',['Add es to every word','The spelling crises is wrong'],'The word crisis comes from Greek. The is changes to es: crisis, crises; oasis, oases.']])});

/* ================= word roots from Greek and Latin ================= */
const RT={tele:{ws:'telescope, telephone',ask:'What can you see with a telescope? Who do you talk to on a telephone: someone next to you, or someone a long way off?',why:'a telescope sees things a long way off, and a telephone lets you talk to someone a long way off'},
 graph:{ws:'autograph, paragraph',ask:'What does a footballer do when you ask for an autograph? What do you do to make a paragraph?',why:'an autograph is your name written by you, and a paragraph is a block of writing'},
 bio:{ws:'biology, biography',ask:'Biology is the science of plants and animals. What do all plants and animals have? A biography tells the story of someone\'s …',why:'biology studies living things, and a biography tells the story of a life'},
 aqua:{ws:'aquarium, aquatic',ask:'What do fish swim in, in an aquarium? Where do aquatic animals live?',why:'an aquarium is a tank of water, and aquatic animals live in water'},
 micro:{ws:'microscope, microchip',ask:'What size are the things a microscope helps you see? What size is a microchip?',why:'a microscope shows tiny things, and a microchip is a tiny chip'},
 phone:{ws:'telephone, headphones',ask:'What does a telephone carry to your ear? What do headphones play?',why:'a telephone carries voices to your ear, and headphones play music'},
 port:{ws:'transport, portable',ask:'Transport moves people and things from place to place. A portable radio is easy to … around.',why:'transport moves things, and a portable radio is easy to carry'},
 manu:{ws:'manual, manicure',ask:'What do you hold a pen with to write a manuscript? A manicure makes your nails look nice: on which part of your body?',why:'a manuscript was written with a pen in your hand, and a manicure looks after the nails on your hands. The script part means written'},
 dict:{ws:'dictionary, predict',ask:'A dictionary tells you what words mean and how to … them. When you predict, you … what will happen before it does.',why:'a dictionary shows how to say words, and to predict is to say what will happen'},
 vis:{ws:'visible, invisible, vision',ask:'If something is invisible, what can you not do to it? What do your eyes give you, if you have good vision?',why:'something visible can be seen, and something invisible cannot be seen'},
 aud:{ws:'audience, audio',ask:'What does an audience do at a concert? Is an audiobook one you read, or one you listen to?',why:'an audience listens to a show, and an audiobook is one you listen to'},
 geo:{ws:'geography, geology',ask:'Geography is about the places on our planet, and geology is about its rocks. What is our planet called?',why:'geography and geology are both about our planet'},
 chron:{ws:'chronological, chronicle',ask:'Chronological order puts events in the order they happened. What does a clock measure?',why:'chronological order is about when things happened, and a chronicle is a record of events in order'}};
const rootOf=it=>{const m=strip(it&&it.line||'').match(/root (\w+) is in (\w+)/)||[];return{r:m[1]||big(it),w:m[2]||''}};
const rootWalk=it=>{const {r,w}=rootOf(it),d=RT[r]||{ws:w,ask:'What do these words share?',why:'these words share that meaning'},a=A(it);return[
 b(`Think of other words with ${r} in them: ${d.ws}.`,V.chips(d.ws.split(', ').map(x=>x.replace(r,`<b>${esc(r)}</b>`)))),
 b(d.ask),
 b(`What do all the ${r} words share? That shared meaning is what ${r} means.`),
 rv(`So ${r} means ${a}: ${d.why}.`)]};
T.fix('L:f-sp:Word roots from Greek and Latin',{
 lesson:ex=>{const out=[b('A root is the main part of a word that carries its meaning. Many English roots come from Greek or Latin.'),
  b('To find what a root means, think of other words that have it, and ask what they share.'),
  b('Watch me with tri. A tricycle has three wheels, a triangle has three sides, and triplets are three babies. They all share three, so tri means three.',V.chips(['<b>tri</b>cycle','<b>tri</b>angle','<b>tri</b>plets'])),
  b('Roots help spelling too: tri is spelt t-r-i in all of those words.')];
  if(!ex||!ex.ch)return out;out.push(b('Now you try.'),...rootWalk(ex).filter(x=>!x.reveal));
  out.push(tapBeat(`So what does ${rootOf(ex).r} mean? You choose!`,T.choices(ex),A(ex),V.big(esc(big(ex)))));return out},
 walk:rootWalk,
 cue:it=>{const {r}=rootOf(it),d=RT[r];return d?`Think of other words with ${r}: ${d.ws}. What do they share?`:'Think of other words with this root. What do they share?'},
 why:T.mcs([
  ['What does aqua mean in aquarium?','water',['glass','fish'],'Aqua is Latin for water: an aquarium is a tank of water, and aquatic animals live in water.'],
  ['How can knowing a root help your spelling?','The root is usually spelt the same in each word, so you already know that part',['Roots make words shorter','Roots do not help with spelling'],'The root tele is spelt t-e-l-e in telescope, television and telephone. Learn it once and you can spell that part of each word.'],
  ['Which word shares a root with audience?','audio',['autumn','attic'],'The root aud means hear: an audience hears a show, and audio is sound you hear.']])});

/* ================= hyphens after co- and re- ================= */
/* again-form: [its meaning, the joined word, the joined word's meaning] */
const HY={'re-sign':['sign again','resign','leave a job'],'re-form':['form again','reform','change something to make it better'],'re-sort':['sort again','resort','a holiday place'],
 're-mark':['mark again','remark','say something'],'re-press':['press again','repress','hold back a feeling'],'re-creation':['making something again','recreation','playing and relaxing in your free time'],
 're-collect':['collect again','recollect','remember'],'re-treat':['treat again','retreat','move back, away from danger'],'re-present':['present again','represent','stand for, or speak for'],
 're-fuse':['fit a new fuse','refuse','say no']};
const VOW={'re-enter':['re','enter','e'],'co-own':['co','own','o']};
const hyForm=a=>a.includes('-')?a:Object.keys(HY).find(k=>HY[k][1]===a);
const hyWalk=it=>{const a=A(it),s=strip(it.right||'');
 if(VOW[a]){const [p,r,v]=VOW[a];return[b('Join the two parts and look where they meet.'),
  b(`Join ${p} and ${r}: which letters would sit side by side?`,V.chips([esc(p),'+',esc(r)])),
  b('When two of the same vowel would bump together, a hyphen goes between them. A space is never right.'),
  rv(`Joining ${p} and ${r} would put two ${v}'s together, so we write ${a}. ${s}`)]}
 const f=hyForm(a),d=HY[f];if(!d)return[b('Read the sentence. Which meaning fits?',V.big(esc(big(it)))),rv(`${s} So it is ${a}.`)];
 const m=a===f?d[0]:d[2];
 return[b('Read the sentence and work out what it needs.',V.big(esc(big(it)))),
  b(`Does it mean ${d[0]}, or ${d[2]}?`),
  b('Here both spellings are real words. The one with the hyphen means again; the joined-up one has the other meaning. A space in the middle is never right.'),
  rv(`${s} It means ${m}, so it is ${a}.`)]};
T.fix('L:f-sp:Hyphens after co- and re-',{
 lesson:ex=>{const out=[b('A hyphen after re or co does two jobs.'),
  b('Job 1: it shows which meaning you want. To re-cover the sofa means to cover it again. To recover from a cold means to get better. Most re words, like redo, need no hyphen: we only add one when the joined-up word already means something else.',V.chips(['re-cover: cover again','recover: get better'])),
  b('Job 2: it stops two of the same vowel bumping together: co-ordinate and co-own (o next to o), re-enter (e next to e).',V.chips(['co-ordinate','co-own','re-enter'])),
  b('A space is never right: re and co are never written as words on their own.')];
  if(!ex||!ex.ch)return out;out.push(b('Now you try.'),...hyWalk(ex).filter(x=>!x.reveal));
  out.push(tapBeat('So which word fits? You choose!',T.choices(ex),A(ex),V.big(esc(big(ex)))));return out},
 walk:hyWalk,
 cue:it=>{const a=A(it);if(VOW[a])return 'Join the two parts: would two of the same vowel bump together?';const d=HY[hyForm(a)];return d?`Does it mean ${d[0]}, or ${d[2]}? Here the hyphen form means again.`:'Which meaning fits the sentence?'},
 why:T.mcs([
  ['Why is re-enter spelt with a hyphen?','It stops two e\'s bumping together',['All re words have one','It means enter badly'],'Joining re and enter would put e next to e, which is hard to read, so a hyphen goes between them: re-enter.'],
  ['Why does re-sign (sign again) need a hyphen?','Without it, it is resign, which means leave a job',['Every word starting with re has a hyphen','The hyphen makes it louder'],'With the hyphen, re-sign means sign again. The hyphen shows it is re + sign, not the word resign, which means leave a job.'],
  ['Why is co-own spelt with a hyphen?','It stops two o\'s bumping together',['Every co word has a hyphen','It means own badly'],'Joining co and own would put o next to o, so a hyphen goes between them: co-own.']])});
})();
