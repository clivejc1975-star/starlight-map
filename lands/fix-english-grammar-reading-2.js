/* audit 7 Dec 2026: fixes for the units in packet english-grammar-reading-2 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Grammar (f-sn), Word Wizards (f-rw), Poetry Corner (f-po) and Reading Rainbow Road stages R:0 to R:2.
   Every walk-through stops one step short before its reveal beat; every lesson works the method on an example that is not in the question bank,
   then lets her tap a fresh bank question; every unit has a short method cue for the hint strip. */
(function(){const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,strip=T.strip,esc=T.esc;
const LN=it=>strip(it&&it.line||'');
const big=it=>strip(it&&it.big||'');
const opts=it=>T.choices(it);
const others=it=>opts(it).filter(x=>x!==A(it));
const q=s=>`<div class="tv-eq" style="font-size:30px">${s}</div>`;
const hl=(s,part)=>{const i=part?s.indexOf(part):-1;return i<0?esc(s):esc(s.slice(0,i))+'<b>'+esc(part)+'</b>'+esc(s.slice(i+part.length))};
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const lc=s=>s?s[0].toLowerCase()+s.slice(1):s;
const an=w=>/^[aeiou]/i.test(w)?'an':'a';
const dot=s=>/[.!?]$/.test(s)?s:s+'.';
/* the choices as a list, in the order she sees them (never right-answer first) */
const choiceTable=it=>V.table(opts(it).map(x=>[esc(x)]));
/* a lesson: the concept beats, then the method on a fresh example (only its non-reveal beats), then she taps the answer herself */
const les=(intro,walk,o={})=>ex=>{const out=(intro||[]).map(x=>typeof x==='string'?b(x):x);if(!ex||!walk)return out;let w=[];try{w=walk(ex)||[]}catch(e){}
 out.push(...w.filter(x=>!x.reveal));const ch=opts(ex),a=A(ex);
 if(ch.length>=2&&a&&ch.includes(a)){const op=ch.slice(0,4);const ask=typeof o.ask==='function'?o.ask(ex):(o.ask||'So which is the answer? You choose!');
  out.push({text:ask,say:strip(ask),html:o.html?o.html(ex):`<div class="tv-big">${esc(big(ex))}</div>`,tap:{opts:op.map(esc),ans:op.indexOf(a),no:'Not that one. Look at the steps again.'}})}
 else out.push(...w.filter(x=>x.reveal));return out};
const fixL=(lad,name,s)=>T.fix(`L:${lad}:${name}`,{lesson:s.lesson||les(s.i,s.w,s.o||{}),walk:s.w,cue:s.cue,why:T.mcs(s.q)});
const diffW=(r,w)=>{const A0=r.split(' '),B0=w.split(' ');let i=0;while(i<A0.length&&A0[i]===B0[i])i++;let j=0;while(j<A0.length-i&&A0[A0.length-1-j]===B0[B0.length-1-j])j++;const c=x=>x.replace(/[.,!?]+$/,'');return[c(A0.slice(i,A0.length-j).join(' ')),c(B0.slice(i,B0.length-j).join(' '))]};

/* =============== sentences and grammar (f-sn) =============== */

/* ---------- Punctuating speech (Year 4) ---------- */
const PUNC={'.':'full stop','?':'question mark','!':'exclamation mark',',':'comma'};
const speechParts=r=>{const m=r.match(/"([^"]+)"/)||['',''];const inside=m[1],end=inside.slice(-1),said=inside.replace(/[,.!?]$/,'');const first=!r.startsWith('"');
 const phr=first?r.slice(0,r.indexOf('"')).replace(/,\s*$/,'').trim():r.slice(r.lastIndexOf('"')+1).replace(/[.!?]$/,'').trim();
 const ws=phr.split(' '),speaker=first?ws.slice(0,-1).join(' '):ws.slice(1).join(' ');return{said,end,first,speaker,phr}};
fixL('f-sn','Punctuating speech',{
 i:['Speech marks go round the words someone says out loud. The mark at the end of those words goes inside the speech marks too.',
  b('When the speaker comes after the speech, the spoken words end with a comma, a question mark or an exclamation mark, never a full stop. The full stop comes at the very end.',q('<b>"</b>Time for bed<b>,"</b> said Dad.')),
  b('A question mark or an exclamation mark does the comma\'s job, so there is no comma as well.',q('<b>"</b>Help<b>!"</b> cried Max.')),
  b('When the speaker comes first, put a comma after the speaker, before the speech marks.',q('Mia called<b>,</b> <b>"</b>Wait for me!<b>"</b>'))],
 w:it=>{const r=A(it),p=speechParts(r);let why;
  if(p.first)why=`The speaker comes first, so there is a comma after ${p.phr}, before the speech marks. The ${PUNC[p.end]} goes inside the speech marks.`;
  else if(p.end===',')why=`The speaker comes after the speech, so the spoken words end with a comma, not a full stop, inside the speech marks. The full stop goes at the very end, after ${p.phr}.`;
  else why=`The spoken words are ${p.end==='?'?'a question':'an exclamation'}, so the ${PUNC[p.end]} goes inside the speech marks. It does the comma's job. The full stop goes at the very end.`;
  return[b('Find the words that are said out loud.',q(esc(p.said)),{say:`Find the words that are said out loud: ${p.said}`}),
   b(`Who is speaking? ${cap(p.speaker)}. Does the speaker come before the speech, or after it?`),
   b('Are the spoken words asking, exclaiming or telling? Which mark ends them, and does it go inside or outside the speech marks?',choiceTable(it)),
   rv(`${r} ${why}`,q(esc(r).replace(/&quot;/g,'<b>&quot;</b>')))]},
 o:{ask:'Which one is punctuated correctly? You choose!',html:ex=>`<div class="tv-big">${esc(big(ex))}</div>`},
 cue:'Find the words said out loud. Their end mark goes inside the speech marks. Is the speaker before or after?',
 q:[['In "We won," said the team, why is there a comma, not a full stop, after won?','The sentence carries on after the speech',['Commas look nicer','It is a question'],'The sentence is not finished yet: said the team comes next. A full stop would end it too early.'],
  ['Which is right?','Grandpa said, "Wash your hands."',['Grandpa said "Wash your hands".','Grandpa said, Wash your hands."'],'The speaker comes first, so a comma goes after said. The full stop belongs to the spoken words, so it goes inside the speech marks.'],
  ['Which is right?','"Can we go?" asked Mia.',['"Can we go"? asked Mia.','"Can we go?," asked Mia.'],'The question mark belongs to the spoken words, so it goes inside. It does the comma\'s job, so there is no comma.']]});

/* ---------- Determiners (Year 4) ---------- */
const DDESC={a:'for one thing that starts with a consonant sound',an:'for one thing that starts with a vowel sound',this:'for one thing',that:'for one thing',these:'for more than one',those:'for more than one',some:'for things we cannot count one by one',two:'for more than one: it is a number',three:'for more than one: it is a number'};
const detNoun=s=>(s.split('…')[1]||'').trim().split(' ')[0].replace(/[.!?,;:]/g,'');
fixL('f-sn','Determiners',{
 i:['A determiner comes just before a noun. It tells you which one, or how many: a, an, the, this, that, these, those, some, or a number.',
  b('Step 1: look at the noun after the gap. Is it one thing, or more than one?',V.chips(['this <b>dog</b>','these <b>dogs</b>'])),
  b('One thing: a, an, this or that. More than one: these, those, or a number. this and these are close by; that and those are further away.',V.chips(['<b>this</b> cup','<b>that</b> cup over there','<b>these</b> cups','<b>those</b> cups over there'])),
  b('a or an? Say the noun. A vowel sound at the start takes an. Any other sound takes a. Listen, don\'t just look: an egg, a unicorn.',V.chips(['<b>an</b> egg','<b>a</b> unicorn'])),
  b('Things you cannot count one by one, like sand or milk, take some.',V.chips(['<b>some</b> sand','<b>some</b> milk']))],
 w:it=>{const s=big(it),a=A(it),al=a.toLowerCase(),nx=detNoun(s),pre=[b(`Look at the noun after the gap: ${nx}.`,q(esc(s)))];
  if(al==='a'||al==='an')pre.push(b(`Say ${nx} out loud. Listen to the very first sound. Is it a vowel sound?`));
  else if(al==='some')pre.push(b(`Can you count ${nx} one by one?`));
  else pre.push(b(`Is ${nx} one thing, or more than one? Then check which choices go with that.`));
  let why;if(al==='an')why=`The word ${nx} starts with a vowel sound, so we write an.`;else if(al==='a')why=nx==='unicorn'?'The word unicorn starts with a you sound. That is not a vowel sound, so we write a.':`The word ${nx} starts with a consonant sound, so we write a.`;
  else if(al==='some')why=`We cannot count ${nx} one by one, so we write some.`;
  else{const pl=/^(these|those|two|three)$/.test(al);why=`The word ${nx} means ${pl?'more than one':'one thing'}, so ${al} fits.`+(/not that one/.test(s)?' The words not that one tell you it is the one close by: this.':'')}
  const oth=others(it).map(o=>`We use ${o.toLowerCase()} ${DDESC[o.toLowerCase()]||'somewhere else'}.`).join(' ');
  return[...pre,rv(`${dot(strip(it.right))} ${why} ${oth}`,q(hl(strip(it.right),a)))]},
 o:{ask:'Which determiner fits? You choose!',html:ex=>q(esc(big(ex)))},
 cue:it=>{const a=A(it).toLowerCase();return /^(a|an)$/.test(a)?'Say the noun after the gap. Does it start with a vowel sound?':a==='some'?'Can you count the noun after the gap one by one?':'Is the noun after the gap one thing or more than one?'},
 q:[['Which goes with eggs: this or these?','these',['this','an'],'eggs is more than one, so these. this is for one thing.'],
  ['Why do we say an owl?','owl starts with a vowel sound',['owls are birds','it is a short word'],'We say an before a vowel sound, and owl starts with one.'],
  ['Why do we say some rice, not a rice?','We do not count rice one grain at a time',['rice is white','a is only for animals'],'rice is a thing we do not count one by one, so we use some.']]});

/* ---------- Word classes (Year 4) ---------- */
const WTEST={noun:'Does it name a person, place or thing?',verb:'Does it show an action, something someone did?',adjective:'Does it describe a noun, saying what it is like?',adverb:'Does it tell you how something was done?',pronoun:'Does it stand in for a name, like she or they do?',preposition:'Does it come before a noun to show where something is, like in the box?'};
const WCR={sleepy:'The word sleepy tells you what the cat is like, so it is an adjective.',quickly:'The word quickly tells you how she ran, so it is an adverb.',She:'The word She stands in for a girl\'s name, so it is a pronoun.',apples:'The word apples names things, so it is a noun.',flew:'The word flew is what the bird did, so it is a verb.',in:'The word in comes before the rain and tells you where we played, so it is a preposition.',happily:'The word happily tells you how he smiled, so it is an adverb.',fierce:'The word fierce tells you what the dragon is like, so it is an adjective.',They:'The word They stands in for the names of some people, so it is a pronoun.',dog:'The word dog names an animal, so it is a noun.',kicked:'The word kicked is what Ben did, so it is a verb.',under:'The word under comes before the bed and tells you where the cat hid, so it is a preposition.'};
const wcParse=it=>{const m=LN(it).match(/In "(.*)", what kind of word is (\w+)\?/)||[];return{s:m[1]||'',w:m[2]||''}};
fixL('f-sn','Word classes',{
 i:['Every word has a job in its sentence. To find a word\'s class, ask what job it does here.',
  b('A noun names a person, place or thing. A verb shows an action. An adjective describes a noun. An adverb tells you how something was done.'),
  b('A pronoun stands in for a name: she, he, it, they. A preposition comes before a noun and shows where or when: in, on, under, after.'),
  b('The little owl hooted softly from the tree.',V.table([['little','adjective: what the owl is like'],['owl','noun: names a thing'],['hooted','verb: what it did'],['softly','adverb: how it hooted'],['from','preposition: where']])),
  b('Look at the job, not just the ending. friendly ends in ly, but in a friendly dog it describes the dog, so it is an adjective.')],
 w:it=>{const {s,w}=wcParse(it),a=A(it);return[b(`Read the sentence. Look at how the word ${w} is used.`,q(hl(s,w))),
  b('Ask the question for each choice:',V.table(opts(it).map(o=>[o,WTEST[o]||'']))),
  rv(WCR[w]||`${w} is ${an(a)} ${a}.`,q(hl(s,w)))]},
 o:{ask:ex=>`What kind of word is ${wcParse(ex).w}? You choose!`,html:ex=>{const p=wcParse(ex);return q(hl(p.s,p.w))}},
 cue:'What job does the word do in this sentence: name, action, describe, how, stand in for a name, or where?',
 q:[['What is a pronoun?','A word that stands in for a noun',['A describing word','A doing word'],'she, they and it stand in for names, so we do not repeat them.'],
  ['Why is friendly an adjective, even though it ends in ly?','It describes a noun: a friendly dog',['All ly words are nouns','It is a long word'],'friendly tells you what the dog is like. Look at the job a word does, not just its ending.'],
  ['In "The fox ran across the field", what kind of word is across?','a preposition',['a verb','a noun'],'across comes before the field and tells you where the fox ran.']]});

/* ---------- Relative clauses (Year 5) ---------- */
fixL('f-sn','Relative clauses',{
 i:['A relative clause adds information about a noun. It starts with a word like who, which, where, when, whose or that.',
  b('Ask: what is the clause about? A person: who. A thing: which. A time: when. Something that belongs to the noun: whose.',V.chips(['person: <b>who</b>','thing: <b>which</b>','time: <b>when</b>','belongs: <b>whose</b>'])),
  b('A place, when the clause says what happens in that place: where. This is the beach where we found a crab: we found a crab at that beach.',q('This is the beach <b>where</b> we found a crab.')),
  b('that works for people, animals or things, but only when there are no commas round the clause.',q('The shop <b>that</b> sells sweets is shut.')),
  b('Worked example: The kite, which was red, flew high. The clause tells us about the kite, a thing, so which.',q('The kite, <b>which</b> was red, flew high.'))],
 w:it=>{const s=big(it),a=A(it),nn=s.split('…')[0].replace(/,\s*$/,'').trim().split(' ').pop(),after=(s.split('…')[1]||'').trim().split(' ')[0];
  const why={who:`The ${nn} is a person, so who.`,which:`The ${nn} is a thing, so which. After a comma we use which, not that.`,that:'There are no commas round the clause, so that fits: it works for people, animals and things.',
   where:`The ${nn} is a place, and the clause says what happens in that place, so where.`,when:`The ${nn} is a time, so when.`,whose:`The ${after} belongs to the ${nn}, so whose.`}[a]||'';
  return[b(`What does the clause tell us more about? The ${nn}.`,q(esc(s))),b(`Is the ${nn} a person, a thing, a place or a time? Or does something in the clause belong to the ${nn}?`),
   rv(`${strip(it.right)} ${why}`,q(hl(strip(it.right),a)))]},
 o:{ask:'Which word fits? You choose!',html:ex=>q(esc(big(ex)))},
 cue:'Is the clause about a person, a thing, a place, a time, or what someone owns?',
 q:[['Which word starts a relative clause about a place?','where',['who','which'],'where is for places: This is the house where I was born means I was born in that house.'],
  ['Which word shows belonging?','whose',['who','which'],'whose shows that something belongs to the noun: in The dog, whose tail was wagging, ran up, the tail belongs to the dog.'],
  ['Why is it "The man who fixed our roof", not "The man which fixed our roof"?','who is for people',['which is for people','man is a place'],'The man is a person, so the clause starts with who. which is for things.']]});

/* ---------- Modal verbs and adverbs of possibility (Year 5) ---------- */
const SCALE=['might','may','could','perhaps','possibly','maybe','should','probably','will','must','definitely','certainly','surely'];
const MMEAN={must:'shows it is certain: it has to be true',might:'shows it is only possible',definitely:'shows it is certain',perhaps:'shows it is only possible',probably:'shows it is likely, but not certain'};
const scaleHtml=skip=>{const w=SCALE.filter(x=>!skip.includes(x));return `<div class="tv-row"><span class="tv-chip">possible ◀</span>${w.map(x=>`<span class="tv-chip">${x}</span>`).join('')}<span class="tv-chip">▶ certain</span></div>`};
const modType=s=>/^Which word is a modal verb\?$/.test(s)?'id':/most certain/.test(s)?'most':/least certain/.test(s)?'least':/^"It (might|will)/.test(s)?'how':/high possibility/.test(s)?'likely':/certain\?$/.test(s)?'certain':'possible';
fixL('f-sn','Modal verbs and adverbs of possibility',{
 i:['Modal verbs go in front of another verb: can, could, may, might, shall, should, will, would, must. Test: put the word before go. can go makes sense. blue go does not.',
  b('Modal verbs and adverbs like perhaps, probably and definitely show how sure we are. Put them on a scale, from possible to certain.',scaleHtml([])),
  b('Worked example: which word shows it is certain, maybe or certainly? certainly is at the certain end of the scale. maybe is at the possible end.',V.chips(['maybe: possible','certainly: certain']))],
 w:it=>{const s=big(it),a=A(it),t=modType(s),o=opts(it),skip=o.join(' ').split(/\W+/).concat(s.split(/\W+/)).map(x=>x.toLowerCase());
  if(t==='id')return[b('A modal verb goes in front of another verb. Try each choice in front of go.',choiceTable(it)),b('Which one makes sense before go?'),
   rv(`The words ${a} go make sense, so ${a} is a modal verb. ${others(it).map(x=>x+' go').join(' and ')}: those do not make sense.`)];
  if(t==='how'){const w=s.match(/"It (might|will)/)[1];return[b(`Find the word that shows how sure: ${w}.`,q(hl(s,w))),b(`Where does ${w} go on the scale? Look at the words near it.`,scaleHtml(skip)),
   rv(w==='might'?'might is at the possible end: it might snow, or it might not. So it is possible but not certain.':'will is at the certain end: it is going to happen. So it is certain.')]}
  if(t==='most'||t==='least')return[b('Find the words in each sentence that show how sure.',choiceTable(it)),b(`Which sentence has the ${t==='most'?'strongest, most certain':'weakest, least certain'} words?`,scaleHtml(skip)),
   rv(t==='most'?`will and definitely are both at the certain end. So the most certain sentence is: ${a}`:`might and possibly are both at the possible end. So the least certain sentence is: ${a}`)];
  const end=t==='certain'?'certain end':t==='likely'?'likely part, near the certain end but not at it':'possible end';
  return[b('Put each choice on the scale, from possible to certain.',scaleHtml(skip)),b(`Which choice belongs at the ${end}?`,choiceTable(it)),rv(`The word ${a} ${MMEAN[a]||''}. So the answer is ${a}.`)]},
 o:{ask:ex=>strip(big(ex))+' You choose!',html:ex=>q(esc(big(ex)))},
 cue:it=>modType(big(it))==='id'?'A modal verb goes in front of another verb. Try each word before go.':'Line up the choices from least sure to most sure.',
 q:[['Which is more certain: might or will?','will',['might','they are the same'],'will says it is going to happen. might says it may or may not happen.'],
  ['Why is perhaps not a modal verb?','It cannot go straight in front of a verb like go',['It is too short','It shows something is certain'],'Modal verbs sit right before another verb: might go, could go. perhaps go makes no sense, so perhaps is an adverb.'],
  ['Which sentence is the least sure?','It could possibly rain.',['It will rain.','It is definitely raining.'],'could and possibly are both at the possible end of the scale.']]});

/* ---------- Parenthesis (Year 5) ---------- */
const parEx=s=>s.includes('(')?(s.match(/\((.*?)\)/)||['',''])[1]:s.includes('–')?(s.match(/– (.*?) –/)||['',''])[1]:(s.match(/, (.*?),/)||['',''])[1];
fixL('f-sn','Parenthesis',{
 i:['Parenthesis is extra information added to a sentence. Take it out, and the sentence still makes sense.',
  b('It can go in brackets ( ), between a pair of dashes – –, or between a pair of commas , ,',V.table([['brackets','Our dog <b>(</b>a spaniel<b>)</b> loves mud.'],['dashes','Our dog <b>–</b> a spaniel <b>–</b> loves mud.'],['commas','Our dog<b>,</b> a spaniel<b>,</b> loves mud.']],{fs:22}),{say:'It can go in brackets, between a pair of dashes, or between a pair of commas.'}),
  b('Method: find the extra information, check the sentence still works without it, then look at the marks on each side of it.')],
 w:it=>{const s=big(it),a=A(it),ex=parEx(s);const rest=s.replace(' ('+ex+')','').replace(' – '+ex+' –','').replace(', '+ex+',','');
  const look={brackets:'curved brackets',dashes:'straight dashes',commas:'commas'}[a]||a;
  return[b(`Find the extra information: ${ex}. Take it out: ${rest} It still makes sense.`,q(hl(s,ex))),
   b('Now look at the marks on each side of the extra information. Are they curved brackets, straight dashes, or commas?',q(esc(s))),
   rv(`The marks on each side are ${look}. So the extra information is marked with ${a}.`)]},
 o:{ask:'What marks the extra information? You choose!',html:ex=>q(esc(big(ex)))},
 cue:'Find the extra information, then look at the marks on each side of it.',
 q:[['What is parenthesis?','Extra information you could take out',['The main verb','A question'],'Take it out and the sentence still makes sense, so it is extra.'],
  ['Which marks can show parenthesis?','brackets, dashes or commas',['full stops only','question marks'],'All three can hold extra information, as long as they come in a pair, one on each side.']]});

/* ---------- Commas for clarity (Year 5) ---------- */
const CLW={"Let's eat, Grandma!":['Is Grandma being spoken to, or being eaten?','We are talking to Grandma, so a comma goes before her name. Without it, it sounds like we are going to eat Grandma!'],
 'After the match, the players rested.':['Which words at the start tell you when? Where does that opening part end?','After the match tells you when. The opening part ends after match, so the comma goes there.'],
 'I like cooking, my family and my pets.':['Is this a list of three things I like, or does it say I cook my family?','It is a list: cooking, my family and my pets. The comma after cooking stops it sounding like cooking my family!'],
 'Before we eat, the dog needs walking.':['Where does the opening part, about when, end?','Before we eat tells you when. The comma goes after eat. Without it, it sounds like we are going to eat the dog!'],
 'While the girls were singing, the band played.':['Where does the opening part, about when, end?','While the girls were singing is the opening part, so the comma goes after singing.'],
 'Yes, I would love to.':['Which word at the start is the answer?','Yes is the answer word at the start, so the comma goes straight after Yes.'],
 'However, it rained all day.':['Which linking word starts the sentence?','However starts the sentence, so the comma goes straight after it.'],
 'If you are cold, wear a jumper.':['Where does the if part end?','If you are cold is the opening part. The comma goes after cold, before wear a jumper.'],
 'Sadly, the shop was shut.':['Which word at the start tells you how the writer feels?','Sadly is the opening word, so the comma goes straight after it.'],
 'When it stopped, the rain left puddles.':['Where does the when part end?','When it stopped is the opening part, so the comma goes after stopped.'],
 'Slowly, the tortoise crossed the road.':['Which word at the start tells you how?','Slowly tells you how, so the comma goes straight after it.'],
 'Tom, the captain, scored twice.':['Which words are extra information about Tom?','The words the captain are extra information about Tom, so they have a comma on each side.']};
fixL('f-sn','Commas for clarity',{
 i:['A comma helps the reader. It shows where one part of a sentence ends, so the meaning is clear.',
  b('After an opening part that tells you when, where, how or if:',q('After lunch<b>,</b> we played outside.')),
  b('Before the name of the person you are talking to:',q('Time to go<b>,</b> Sam!')),
  b('On each side of extra information:',q('My aunt<b>,</b> a vet<b>,</b> lives in York.')),
  b('Test: read each one out loud, pausing at each comma. The right one sounds natural and means what it should. Let\'s cook, Dad! is talking to Dad. Let\'s cook Dad! means cooking Dad!',V.chips(["Let's cook<b>,</b> Dad!","Let's cook Dad!"]))],
 w:it=>{const r=A(it),c=CLW[r]||['Where does each part of the sentence end?',strip(it.help||'')];return[b('Read each one out loud, pausing at each comma.',choiceTable(it)),b(c[0]),rv(`${r} ${c[1]}`)]},
 o:{ask:'Which one makes the meaning clear? You choose!',html:ex=>choiceTable(ex)},
 cue:'Read each one out loud, pausing at each comma. Which one makes the meaning clear?',
 q:[['Why put a comma in "Let\'s cook, Mum!"?','It shows we are talking to Mum',['It makes it longer','It is a list'],'Without the comma, it sounds as if we are going to cook Mum!'],
  ['Where does the comma go?','After school, we went swimming.',['After, school we went swimming.','After school we, went swimming.'],'After school is the opening part that tells you when. The comma goes where it ends.']]});

/* ---------- Linking ideas across paragraphs (Year 5) ---------- */
const MEANJ={Next:'tells you the next step',However:'shows a change of direction, a contrast','As a result':'tells you what happened because of the first part','In contrast':'shows a difference',Eventually:'means in the end, after a long time',Afterwards:'means later, after that',Instead:'means in place of that',Otherwise:'means if not',Nevertheless:'means even though that happened',Meanwhile:'means at the same time',
 'Even so':'means even though that is true',Then:'tells you what happened next',Firstly:'starts a list of points',Therefore:'means because of that',Because:'needs another part after it in the same sentence, so it cannot sit alone before a comma',Although:'needs another part after it in the same sentence, so it cannot sit alone before a comma','Because of':'needs a thing after it, like because of the rain'};
fixL('f-sn','Linking ideas across paragraphs',{
 i:['Linking adverbials join one idea to the next. They can start a sentence, or start a new paragraph, so the writing flows. Each one has a job.',
  b('Order and time: Firstly, Next, Then, Afterwards, Eventually, Meanwhile. Result: As a result, Therefore. Contrast, a change of direction: However, In contrast, Nevertheless, Even so, Instead. If not: Otherwise.'),
  b('Because and Although cannot sit alone before a comma like this. They need another part after them in the same sentence.'),
  b('Method: read the first part, then ask what the second part is doing. It was snowing. Therefore, school was closed. The closing happened because of the snow: a result.',q('It was snowing. <b>Therefore</b>, school was closed.'))],
 w:it=>{const a=A(it),o=opts(it);const weak=o.some(x=>/^(Because|Although|Because of)$/.test(x));
  return[b('Read the first part. What is the second part doing: a later step, a result, a contrast, or happening at the same time?',q(esc(big(it)))),
   b(`Now read the sentence with each choice in the gap.${weak?' Remember: Because and Although cannot sit alone before a comma.':''}`,choiceTable(it)),
   rv(`${strip(it.right)} ${a} ${MEANJ[a]||''}. `+(()=>{const o=others(it),bw=o.filter(x=>/^(Because|Although)$/.test(x)),rest=o.filter(x=>!bw.includes(x));return[...(bw.length?[`${bw.join(' and ')} ${bw.length>1?'need':'needs'} another part after ${bw.length>1?'them':'it'} in the same sentence, so ${bw.length>1?'they':'it'} cannot sit alone before a comma`]:[]),...rest.map(x=>`${x} ${MEANJ[x]||'does not fit'}`)].join('. ')+'.'})(),q(hl(strip(it.right),a)))]},
 o:{ask:'Which word or phrase fits best? You choose!',html:ex=>q(esc(big(ex)))},
 cue:'Is the second part a later step, a result, a contrast, or happening at the same time?',
 q:[['Which one shows a contrast, a change of direction?','However',['As a result','Firstly'],'However tells you the next part goes a different way from what you expected: It was raining. However, we went out.'],
  ['Which one shows a result?','As a result',['Meanwhile','In contrast'],'As a result tells you the next part happened because of the first part.']]});

/* ---------- Active and passive (Year 6) ---------- */
const PASL=[['The cat chased the mouse.','The mouse was chased by the cat.'],['The chef cooked the meal.','The meal was cooked by the chef.'],['Tom broke the window.','The window was broken by Tom.'],['The wind blew the leaves.','The leaves were blown by the wind.'],['The dog ate the cake.','The cake was eaten by the dog.'],['Maya wrote the letter.','The letter was written by Maya.'],['The king opened the bridge.','The bridge was opened by the king.'],['Bees make honey.','Honey is made by bees.'],['The storm damaged the roof.','The roof was damaged by the storm.'],['The children planted the trees.','The trees were planted by the children.'],['The fox stole the eggs.','The eggs were stolen by the fox.'],['Grandma knitted the scarf.','The scarf was knitted by Grandma.']];
const PV=p=>{const m=p.match(/^(.*?) (was|were|is) (\w+) by (.*)\.$/);return m?{thing:m[1],aux:m[2],pp:m[3],doer:m[4]}:null};
const actParts=a=>{const pr=PASL.find(x=>x[0]===a);const v=pr&&PV(pr[1]);if(!v)return null;const rest=a.slice(v.doer.length+1).replace(/\.$/,'');return{doer:cap(v.doer),verb:rest.split(' ')[0],thing:rest.split(' ').slice(1).join(' ')}};
const apIs=it=>/passive version/.test(LN(it));
const apSent=it=>LN(it).replace(/^Is this sentence active or passive\? /,'');
fixL('f-sn','Active and passive',{
 i:['In an active sentence, the doer comes first, then the action: The girl painted the fence.',
  b('In a passive sentence, the thing the action is done to comes first. Then was, were or is, and the action word (painted, eaten, stolen). The doer can come after by.',V.chips(['<b>The fence</b>','was painted','by the girl'])),
  b('A passive sentence can leave out the doer: The fence was painted. It is still passive.'),
  b('To make a sentence passive: find the doer and the thing. Put the thing first, add was or were and the action word, then by and the doer. The baby dropped the cup becomes The cup was dropped by the baby.',V.chips(['The baby dropped the cup','→','The cup was dropped by the baby']))],
 w:it=>{const a=A(it);
  if(apIs(it)){const v=PV(a)||{thing:'',aux:'',pp:'',doer:''};return[b(`Who does the action? ${cap(v.doer)}. What is it done to? ${cap(lc(v.thing))}.`,q(esc(big(it)))),
   b('In a passive sentence, the thing it is done to comes first, then was, were or is and the action word, and the doer goes after by. Which choice does that?',choiceTable(it)),
   rv(`${a} ${cap(lc(v.thing))} ${v.aux==='were'?'come':'comes'} first, then ${v.aux} ${v.pp}, then by ${v.doer}.`,q(esc(a)))]}
  const s=apSent(it),v=PV(s),ap=v?null:actParts(s);const first=v?v.thing:ap?ap.doer:s.split(' ').slice(0,2).join(' ');
  return[b('What comes first: the doer, or the thing the action is done to?',q(esc(s))),
   b(`Look at the start: ${first}. Is that the doer, or the thing the action is done to? Look for was, were or is with an action word.`),
   rv(v?`${cap(lc(v.thing))} ${v.aux==='were'?'do not do the action: they have':'does not do the action: it has'} it done to ${v.aux==='were'?'them':'it'} (${v.aux} ${v.pp}), and the doer, ${v.doer}, comes after by. So it is passive.`:ap?`${ap.doer} ${/^(The children|Bees)$/.test(ap.doer)?'do':'does'} the action: ${ap.doer} ${ap.verb} ${ap.thing}. The doer comes first, so it is active.`:`It's ${a}.`)]},
 o:{ask:ex=>apIs(ex)?'Which is the passive version? You choose!':'Active or passive? You choose!',html:ex=>q(esc(apIs(ex)?big(ex):apSent(ex)))},
 cue:it=>apIs(it)?'Find the doer and the thing it is done to. In a passive sentence, which comes first?':'Does the first thing do the action, or have it done to it?',
 q:[['In "The kite was flown by Dad", who did the flying?','Dad',['the kite','nobody'],'In a passive sentence, the doer comes after by: by Dad.'],
  ['Which one is passive?','The door was opened by Gran.',['Gran opened the door.','Gran is opening the door.'],'The door comes first and has the action done to it: was opened, then by Gran.'],
  ['Which one is passive, even without by?','The vase was broken.',['Sam broke the vase.','Sam is breaking the vase.'],'The vase comes first and has the action done to it: was broken. A passive sentence does not have to say who did it.']]});

/* ---------- The subjunctive (Year 6) ---------- */
const subTrig=s=>(s.match(/\b(require|insist|suggested|demand|vital)\b/)||[])[1];
fixL('f-sn','The subjunctive',{
 i:['The subjunctive is a very formal way to write about imagined or wished-for things, and about demands.',
  b('Imagined or wished for, not real: use were, even with I, he, she or it.',V.table([['If I were a bird, I would fly.'],['I wish Gran were here.']])),
  b('Sometimes Were starts the sentence instead of If: Were we to lose, we would still smile. That means If we were to lose.'),
  b('After words like insist, demand, suggest, require and it is vital that, use the plain verb, with no s: Mum insists that Tom tidy his room.',q('Mum insists that Tom <b>tidy</b> his room.')),
  b('If it is about something real, was is fine: If he was at home, he heard the bell. The subjunctive is only for imagined things and demands.')],
 w:it=>{const r=A(it),w=others(it)[0]||'',[x,y]=diffW(r,w),o=opts(it);const pair=o.indexOf(r)<o.indexOf(w)?`${x} or ${y}`:`${y} or ${x}`;const tg=subTrig(r);
  return[b(`Spot the difference between the two sentences: ${pair}.`,choiceTable(it)),
   b(tg?`Look for the word that makes it a demand or a must: ${tg}. After a word like that, which form does the formal subjunctive use?`:'Is the sentence about something real, or something imagined or wished for? Which form does the formal subjunctive use then?'),
   rv(tg?`${r} After ${tg}, the formal subjunctive uses the plain verb ${x}, not ${y}.`:/^Were /.test(r)?`${r} Were I to win means If I were to win. It is imagined, so the formal subjunctive uses Were, not Was.`:`${r} It is imagined or wished for, not real, so the formal subjunctive uses were, not was.`)]},
 o:{ask:'Which sentence uses the formal subjunctive? You choose!',html:ex=>choiceTable(ex)},
 cue:'Spot the one word that is different. Is it something imagined or wished for, or a demand?',
 q:[['Which uses the formal subjunctive?','If I were a giant, I would step over hills.',['If I was a giant, I would step over hills.','If I am a giant, I would step over hills.'],'A giant is imagined, not real, so the subjunctive uses were.'],
  ['Which uses the formal subjunctive?','The coach insists that she rest.',['The coach insists that she rests.','The coach insists that she rested.'],'After insist, the formal subjunctive uses the plain verb with no s: rest.']]});

/* ---------- Formal and informal (Year 6) ---------- */
const fiParse=it=>{const m=LN(it).match(/the (formal|informal) word for "(.*)"\?/)||[];return{k:m[1],w:m[2]}};
fixL('f-sn','Formal and informal',{
 i:['Formal words suit serious writing: a letter to a headteacher, a report, a speech. Everyday, informal words suit chatting with friends.',
  b('Pairs that mean the same thing:',V.table([['everyday','formal'],['let','permit'],['give','provide'],['end','conclude']],{head:true})),
  b('Method: first find the word that means the same. Then ask: would I write it in a letter to a headteacher, or say it to a friend in the playground?'),
  b('Worked example: what is the formal word for show? demonstrate means the same, and it sounds like a report: The experiment demonstrates that plants need light.')],
 w:it=>{const {k,w}=fiParse(it),a=A(it);return[b(`Which choice means the same as ${w}? Try each one in a sentence.`,choiceTable(it)),
   b(k==='formal'?'Is it a word you would write in a letter to a headteacher?':'Is it a word you would say to a friend in the playground?'),
   rv(`The word ${a} means the same as ${w}, and it is the ${k} one${k==='formal'?', so it suits a letter to a headteacher':', so it suits chatting with friends'}. The ${k} word for ${w} is ${a}.`)]},
 o:{ask:ex=>strip(LN(ex))+' You choose!',html:ex=>q(esc(LN(ex)))},
 cue:it=>fiParse(it).k==='formal'?'Find the word that means the same. Would you write it to a headteacher?':'Find the word that means the same. Would you say it to a friend?',
 q:[['Which is the most formal?','request',['ask for','grab'],'request is formal: we write it in letters. ask for is everyday, and grab does not mean the same.'],
  ['When should you use formal words?','In a letter to a headteacher',['In a text to a friend','When playing'],'Formal writing suits serious readers and serious jobs.']]});

/* ---------- Semicolons, colons and dashes (Year 6) ---------- */
fixL('f-sn','Semicolons, colons and dashes',{
 i:['A semicolon joins two full sentences that are closely linked.',b('Ali likes tea; Ben likes juice.',q('Ali likes tea<b>;</b> Ben likes juice.')),
  b('A semicolon can also split list items that already have commas inside them.',q('We met Jo, our coach<b>;</b> Sam, our captain<b>;</b> and Kim, our keeper.')),
  b('A colon comes after a full sentence, to introduce a list or an explanation.',q('I need three things<b>:</b> a map, a torch and a snack.')),
  b('A dash can join two linked parts, a little less formally than a semicolon.',q('We ran <b>–</b> the bus was coming.')),
  b('Method: look at what comes before and after the mark. A comma on its own cannot join two full sentences.')],
 w:it=>{const r=A(it);let why;
  if(r.includes(';'))why=r.split(';').length>2?'The list items already have commas inside them, so semicolons separate the items.':'Both halves are full sentences and they are closely linked, so a semicolon joins them. A comma cannot join two full sentences.';
  else if(r.includes(':')){const aft=r.split(':')[1];why=/,| and /.test(aft)?'The part before is a full sentence, and the part after is a list, so a colon introduces it.':'The part before is a full sentence, and the part after explains it, so a colon introduces it.'}
  else why='Both parts are full sentences that are linked. Without a mark they run into each other, so a dash joins them.';
  return[b('Look at where the two choices are different.',choiceTable(it)),
   b('What comes before the mark, and what comes after it? Is each part a full sentence? Is the second part a list or an explanation?'),rv(`${r} ${why}`)]},
 o:{ask:'Which is punctuated correctly? You choose!',html:ex=>choiceTable(ex)},
 cue:'Look at what comes before and after the mark. Two full sentences, or a list or explanation after a full sentence?',
 q:[['What does a colon often introduce?','A list or an explanation',['A question','A name'],'After a full sentence, a colon introduces a list or an explanation: I need three things: a map, a torch and a snack.'],
  ['Why "Ali likes tea; Ben likes juice."?','Two full, linked sentences are joined',['It is a list','It is a question'],'Each half is a full sentence. A comma alone cannot join them, but a semicolon can.']]});

/* ---------- Hyphens to avoid confusion (Year 6) ---------- */
const HYALT={'a man-eating shark':'a man eating shark could mean a man who is eating a shark','a little-used path':'a little used path could mean a small path that someone has used','twenty-odd students':'twenty odd students could mean twenty strange students','a long-legged spider':'a long legged spider could mean a long spider that has legs',
 're-cover the sofa':'recover the sofa means get the sofa back, or make it better','a hot-water bottle':'a hot water bottle could mean a water bottle that is hot','a fast-moving river':'a fast moving river could be read as a river that is fast and is also moving','a well-behaved pupil':'a well behaved pupil could mean a pupil who is well, not ill, and behaved',
 'a small-animal vet':'a small animal vet could mean a vet who is small','a heavy-metal detector':'a heavy metal detector could mean a metal detector that is heavy','re-sign the letter':'resign means leave a job, so resign the letter means something quite different','a three-year-old horse':'a three year old horse is muddled: the three words need to be joined to give the horse\'s age'};
const hyM=it=>(LN(it).match(/means "(.*)"\?/)||[])[1]||big(it);
fixL('f-sn','Hyphens to avoid confusion',{
 i:['A hyphen joins words that work together to describe something, so the meaning is clear.',
  b('a big-cat keeper looks after lions and tigers. a big cat keeper is a big person who keeps cats!',V.chips(['a big<b>-</b>cat keeper','a big cat keeper'])),
  b('A hyphen after re can show it means again, so it is not read as a different word: re-form means form again. reform means change something to make it better.',V.chips(['re<b>-</b>form','reform'])),
  b('Method: read the meaning you want. Which words must work together to give it? Join those with a hyphen.')],
 w:it=>{const a=A(it),m=hyM(it);return[b(`We want: ${m}. Read each choice. Which words need to work together to give that meaning?`,choiceTable(it)),
   b('Now read the one without a hyphen. What else could it mean?'),
   rv(`${cap(a)} means ${m}. ${cap(HYALT[a]||'Without the hyphen, the meaning is not clear')}.`)]},
 o:{ask:ex=>`Which phrase means ${hyM(ex)}? You choose!`,html:ex=>q(esc(hyM(ex)))},
 cue:'Which words must work together to give that meaning? Those words are joined.',
 q:[['What does the hyphen do in a man-eating shark?','Joins man and eating so they describe the shark together',['Shows a pause','Shows a list'],'man-eating describes the shark: a shark that eats people.'],
  ['What does re-form the team mean?','form the team again',['make the team better','break up the team'],'The hyphen shows re means again: form it again. reform, with no hyphen, means change something to make it better.']]});

/* ---------- Synonyms and antonyms (Year 6) ---------- */
const SYF={enormous:'The elephant was ___.',ancient:'We explored an ___ castle.',furious:'Dad was ___ about the mess.',timid:'The ___ kitten hid under the bed.',swift:'The ___ horse won the race.',vivid:'She wore a ___ red coat.',generous:'Gran is very ___ with her sweets.',fragile:'Be careful: the glass is ___.',hostile:'The ___ dog growled at us.',abundant:'There was ___ fruit on the trees.',reluctant:'Tom was ___ to go to bed.',transparent:'The window glass is ___.',meticulous:'She is a ___ painter who checks every line.'};
const synParse=it=>{const m=LN(it).match(/an? (synonym|antonym) of "(.*)"\?/)||[];return{k:m[1],w:m[2]}};
const putIn=(w,x)=>{const f=SYF[w]||'It was ___.';return f.replace(/\ban? ___/,()=>an(x)+' '+x).replace('___',x)};
fixL('f-sn','Synonyms and antonyms',{
 i:['A synonym means the same, or nearly the same. An antonym means the opposite.',
  b('Test: put the word in a sentence, then swap in each choice. Does the meaning stay the same, or flip to the opposite?'),
  b('The brave knight rode on. The courageous knight rode on: the same meaning, so courageous is a synonym of brave. The cowardly knight rode on: the opposite, so cowardly is an antonym.',V.chips(['brave','= courageous','≠ cowardly']))],
 w:it=>{const {k,w}=synParse(it),a=A(it);return[b(`Read it with ${w}: ${putIn(w,w)}`,q(esc(putIn(w,w)))),
   b(`Now swap in each choice. Which one ${k==='synonym'?'keeps the same meaning':'makes it mean the opposite'}?`,choiceTable(it)),
   rv(`${putIn(w,a)} ${k==='synonym'?'That means the same':'That means the opposite'}, so ${a} is ${an(k)} ${k} of ${w}.`)]},
 o:{ask:ex=>strip(LN(ex))+' You choose!',html:ex=>q(esc(LN(ex)))},
 cue:it=>synParse(it).k==='synonym'?'Put each choice in a sentence instead of the word. Which keeps the same meaning?':'Put each choice in a sentence instead of the word. Which gives the opposite meaning?',
 q:[['What is a synonym of happy?','cheerful',['sad','sleepy'],'The cheerful girl smiled means the same as the happy girl smiled.'],
  ['What is an antonym of noisy?','quiet',['loud','busy'],'A quiet room is the opposite of a noisy room.']]});

/* ---------- Subject and object (Year 6) ---------- */
const soParse=it=>{const m=LN(it).match(/In "(.*)", what is the (subject|object)\?/)||[],s=(m[1]||'').replace(/\.$/,''),k=m[2],a=A(it);let subj,vb,obj;
 if(k==='subject'){subj=a;const rest=s.slice(a.length).trim().split(' ');vb=rest[0];obj=rest.slice(1).join(' ')}else{obj=a;const pre=s.slice(0,s.lastIndexOf(a)).trim().split(' ');vb=pre.pop();subj=pre.join(' ')}
 return{s,k,a,subj,vb,obj}};
const lcThe=s=>String(s).replace(/^(The|A|Our) /,m=>m.toLowerCase());
fixL('f-sn','Subject and object',{
 i:['The subject is the person or thing that does the verb. The object is the person or thing the verb is done to.',
  b('Method: find the verb first. Ask who or what did it: that is the subject. Ask what it was done to: that is the object.'),
  b('The girl kicked the ball. Verb: kicked. Who kicked? The girl: the subject. Kicked what? The ball: the object.',V.chips(['<b>The girl</b> (subject)','kicked (verb)','<b>the ball</b> (object)'])),
  b('These sentences are all active: the subject does the action. In a passive sentence, like The ball was kicked, the subject has the action done to it.')],
 w:it=>{const p=soParse(it);return[b(`Find the verb, the action word: ${p.vb}.`,q(hl(p.s+'.',p.vb))),
   b(p.k==='subject'?`Ask: who or what ${p.vb} ${lcThe(p.obj)}?`:`Ask: ${cap(lcThe(p.subj))} ${p.vb} what?`),
   rv(`${cap(lcThe(p.subj))} ${p.vb} ${lcThe(p.obj)}. ${cap(lcThe(p.subj))} did the action: the subject. ${cap(lcThe(p.obj))} had it done to it: the object. So the ${p.k} is ${lcThe(p.a)}.`)]},
 o:{ask:ex=>strip(LN(ex))+' You choose!',html:ex=>q(esc(LN(ex)))},
 cue:it=>soParse(it).k==='subject'?'Find the verb. Then ask: who or what did it?':'Find the verb. Then ask: what was it done to?',
 q:[['In "Mia painted a picture", what is the object?','a picture',['Mia','painted'],'a picture is what was painted, so it is the object.'],
  ['In "The cat chased the mouse", what does the subject do?','The action',['Nothing','It describes'],'The cat does the chasing, so the cat is the subject.']]});

/* ---------- Bullet points and ellipsis (Year 6) ---------- */
const BUL={'When a bullet point is a full sentence, it starts with a capital letter and ends with a full stop.':['Think of a list of full sentences. Does each one still need its capital letter and full stop?','A full sentence keeps its capital letter and full stop, even in a bullet list.'],
 'Bullet points help organise a list clearly.':['Think of a shopping list with bullets. Is it easier or harder to read than one long sentence?','Bullets split a list into neat, separate points, so they organise it clearly.'],
 'Bullet points must all be in the same style.':['Would a list be easy to read if some bullets were single words and some were long sentences?','Keep every bullet in the same style, so the list is easy to read.'],
 'Bullet points are only for stories.':['Where have you seen bullet points: in stories, or in instructions and notes?','Bullet points are used in instructions, notes and reports. Stories hardly ever use them.'],
 'You should mix full sentences and single words in one list.':['Does mixing styles make a list easier or harder to read?','Mixing styles is confusing. Keep one style in a list.'],
 'A colon often comes before a bulleted list.':['Think of "You will need" at the top of a list. Which mark comes after need?','A colon often introduces the list, as in You will need: and then the bullets.'],
 'Bullet points make text harder to read.':['Is a list with bullets quicker to read than a long paragraph?','Bullets make text easier to read quickly.'],
 'Bullet points are useful in instructions and notes.':['Think of a recipe. How does it list the things you need?','Instructions and notes often use bullets, because each step or item stands out.'],
 'Every bullet point must be a whole paragraph.':['How long are most bullet points: a few words, or a whole paragraph?','Bullet points are usually short: a word, a phrase or a sentence.'],
 'Bullet points can be words, phrases or sentences, used consistently.':['Can a bullet point be one word? A short phrase? A sentence? What matters most?','Any of these work, as long as every bullet in the list uses the same style.'],
 'You never need bullet points in non-fiction.':['Think of an information book or a recipe. Do they ever use bullet points?','Non-fiction, like recipes and information books, often uses bullet points.'],
 'An ellipsis (…) shows words are missing or a pause.':['Read this: I opened the door… and screamed! What do the three dots do?','The three dots show a pause, or that some words have been left out.']};
const sayDots=s=>String(s).replace(/\s*\(…\)/g,', three dots,').replace(/…/g,', ');
fixL('f-sn','Bullet points and ellipsis',{
 lesson:[b('Bullet points split information into short, separate points. We use them in instructions, notes and reports.',q('You will need<b>:</b><br>• a pen<br>• a ruler<br>• a rubber')),
  b('A colon often comes before the list. Keep every bullet in the same style: all single words, or all full sentences. A full sentence keeps its capital letter and full stop.'),
  b('An ellipsis is three dots (…). It shows a pause, or that some words have been left out.',q('I was so… scared.'),{say:'An ellipsis is three dots. It shows a pause, or that some words have been left out.'}),
  b('Method for true or false: think of a real example, like a recipe or a story, and check whether the statement fits it.'),
  {text:'True or false? In "Wait… what was that?" the three dots show a pause.',say:'True or false? In, Wait, what was that? the three dots show a pause.',html:q('Wait… what was that?'),tap:{opts:['true','false'],ans:0,no:'Read it out loud. Do you stop for a moment at the dots?'}}],
 w:it=>{const s=LN(it),a=A(it),c=BUL[s]||['Think of a real example, like a recipe or a story. Does the statement fit it?',''];
  return[b('Read the statement carefully.',q(esc(s)),{say:'Read the statement carefully. '+sayDots(s)}),b(c[0],'',{say:sayDots(c[0])}),rv(`It is ${a}. ${c[1]}`,'',{say:sayDots(`It is ${a}. ${c[1]}`)})]},
 cue:'Think of a real example, like a recipe or an information book. Does the statement fit it?',
 q:[['Why keep bullet points in one style?','It makes the list easy to read',['It looks longer','It is a law'],'When every bullet looks the same, the reader can scan the list quickly.'],
  ['What does an ellipsis show?','A pause or missing words',['A question','The end of a list'],'Three dots show a pause, or that some words have been left out.']]});

/* =============== Word Wizards (f-rw) =============== */
const gs=w=>typeof gsplit==='function'?gsplit(w):[...w];
const phs=g=>typeof phText==='function'?phText(g):((typeof PH0!=='undefined'&&PH0[g])||g);
const REALM={chip:'A chip is a piece of fried potato.',moon:'The moon shines in the night sky.',sheep:'A sheep is a woolly farm animal.',torch:'A torch is a light you can carry.',rain:'Rain falls from the clouds.',fork:'You eat with a fork.',coin:'A coin is a piece of money.',night:'Night is when it is dark.',boat:'A boat floats on water.',shark:'A shark is a big fish.',farm:'Cows and sheep live on a farm.',hook:'You hang your coat on a hook.',thin:'thin is the opposite of thick.',ring:'You wear a ring on your finger.',shop:'You buy things in a shop.',fizz:'Fizzy drinks fizz.',
 crown:'A king wears a crown.',float:'A boat can float on water.',spoil:'Rain can spoil a picnic.',stream:'A stream is a little river.',clown:'A clown makes you laugh.',shrimp:'A shrimp is a tiny sea animal.',toast:'Toast is crunchy, warm bread.',frown:'A frown is a cross face.',tray:'You carry cups on a tray.',grape:'A grape is a small, round fruit.',smile:'A smile is a happy face.',burst:'A balloon can burst.',cloud:'A cloud floats in the sky.',bright:'The sun is bright.',twist:'You twist a lid to open it.',spray:'Waves spray water on the rocks.'};
const pscWalk=it=>{const w=strip(it.big),g=gs(w),alien=it.ans==='alien';return[
 b('Say each sound.',V.chips(g.map(esc)),{say:`Say each sound: ${PHA.from(w,g).filter(Boolean).join(', ')}.`}),
 b(`Now push the sounds together: ${w}.`,q(`<b>${esc(w)}</b>`),{say:`Now push them together. ${PHA.from(w,g).filter(Boolean).join(', ')}. ${w}.`}),
 b(`Is ${w} a word you know? Does it mean something? Have you heard it before?`),
 rv(alien?`No. ${w} does not mean anything. It is made up: an alien word.`:`Yes! ${w} is a real word. ${REALM[w]||''}`,q(alien?'👽':'🏆'))]};
const pscIntro=(real,alien,rs)=>[b(`${real.join(', ')}… ${real.join('')}. Do you know ${real.join('')}? Yes! ${rs} A real word.`,V.chips(real.map(esc)),{say:`${PHA.from(real.join(''),real).filter(Boolean).join(', ')}. ${real.join('')}! Do you know ${real.join('')}? Yes! ${rs} A real word.`}),
 b(`${alien.join(', ')}… ${alien.join('')}. Does ${alien.join('')} mean anything? No. It is made up: an alien word!`,V.chips(alien.map(esc)),{say:`${PHA.from(alien.join(''),alien).filter(Boolean).join(', ')}. ${alien.join('')}! Does it mean anything? No. It is made up: an alien word!`})];
const pscO={ask:'Is it a real word, or an alien word? You choose!',html:ex=>`<div class="tv-big">${esc(strip(ex.big))}</div>`};
fixL('f-rw','Real or alien? (Phase 2 and 3 sounds)',{i:['Alien words are made-up words. We read them just like real words: say each sound, then blend.',...pscIntro(['sh','e','d'],['l','o','m'],'A shed is a little hut in the garden.')],w:pscWalk,o:pscO,
 cue:'Say each sound, then blend. Is it a word you know?',
 q:[['How do you read an alien word?','Say each sound, then blend them',['Guess from the first letter','Skip it'],'Alien words follow the same sound rules as real words.'],
  ['What should you do with a word you do not know?','Still say each sound and blend it',['Change it into a word you know','Skip it'],'Read every word sound by sound, then blend. Then ask: does it mean anything?']]});
fixL('f-rw','Real or alien? (Phase 4 and 5 sounds)',{i:['Longer words have two or three sounds side by side, and special sounds like ai, oa and ou. Find the sounds first, then blend.',...pscIntro(['t','r','ai','n'],['s','t','r','oa','m'],'A train runs on a track.')],w:pscWalk,o:pscO,
 cue:'Find every sound, then blend. Is it a word you know?',
 q:[['In "sploid", which letters make one sound?','oi',['sp','ld'],'oi is one sound, like in coin.'],
  ['Why read every sound in a word like blurst?','So you do not miss the sounds side by side at the start or end',['Because it is short','So it rhymes'],'b-l-ur-s-t: every sound matters.']]});

const PMEAN={dis:'not, or the opposite',mis:'wrongly, or badly',in:'not',im:'not',il:'not',ir:'not',re:'again',sub:'under',super:'above, or very great',anti:'against, or the opposite',auto:'by itself',inter:'between'};
const PEX={dis:'dislike',mis:'misspell',in:'incomplete',im:'impatient',il:'illogical',ir:'irresponsible',re:'replay',sub:'subheading',super:'superhero',anti:'antifreeze',auto:'automatic',inter:'internet'};
const affParts=it=>{const P=big(it).split('·').map(x=>x.trim());return{w:LN(it).split('.')[0],P}};
fixL('f-rw','Word parts: beginnings (dis, mis, re, sub…)',{
 i:['A beginning (prefix) goes in front of a root word and changes its meaning. Find the prefix, then the root word.',
  b('Some prefixes and what they mean:',V.table([['dis, in, im, il, ir','not, or the opposite'],['mis','wrongly, or badly'],['re','again'],['sub','under'],['super','above, or very great'],['anti','against, or the opposite'],['auto','by itself'],['inter','between']],{fs:20})),
  b('un + kind: un means not, so unkind means not kind.',V.chips(['un','+','kind']))],
 w:it=>{const {w,P}=affParts(it),pre=P[0],root=P[1],a=A(it);return[
  b(`Split ${w} into parts: ${pre} + ${root}.`,V.chips([esc(pre),'+',esc(root)])),
  b(`What does ${pre} mean? Think of another word that starts with ${pre}: ${PEX[pre]||''}.`),
  rv(`${pre} means ${PMEAN[pre]||''}. ${w} is ${pre} + ${root}, so ${w} means ${a}.`)]},
 o:{ask:ex=>`What does ${affParts(ex).w} mean? You choose!`,html:ex=>`<div class="tv-big">${esc(big(ex))}</div>`},
 cue:'Split the word into the beginning and the root word. What does the beginning mean?',
 q:[['What does dis mean in dislike?','not',['again','under'],'dislike means not like.'],['What does re mean in replay?','again',['not','under'],'replay means play again.']]});

const ROOTW={gently:'gentle',happily:'happy',sadly:'sad',quickly:'quick',admiration:'admire',preparation:'prepare',invitation:'invite',information:'inform',nervous:'nerve',famous:'fame',joyous:'joy',poisonous:'poison',dangerous:'danger',electrician:'electric',musician:'music',magician:'magic'};
const SMEAN={ly:'means in that way',ous:'means full of',cian:'means a person who does it',ation:'turns a doing word into a thing'};
const SEX={ly:'slowly',ous:'mountainous',cian:'optician',ation:'decoration'};
const SRV={famous:'Someone famous is full of fame: lots of people know about them.',nervous:'Someone nervous is full of nerves.',information:'The word information names what you get when someone informs you.',invitation:'An invitation is the thing that invites you.',preparation:'The word preparation names what you do when you prepare.',admiration:'The word admiration names what you feel when you admire someone.'};
fixL('f-rw','Word parts: endings (ly, ous, cian, ation)',{
 i:['An ending (suffix) goes after a root word and changes its meaning. Find the root word, then the ending.',
  b('Some endings and what they mean:',V.table([['ly','in that way: slow + ly = slowly, in a slow way'],['ous','full of: mountain + ous = mountainous, full of mountains'],['cian','a person who does a job: an optician checks your eyes'],['ation','turns a doing word into a thing: decorate → decoration']],{fs:20})),
  b('Sometimes the root word changes a little first: a final e drops (fame → famous), and y changes to i (happy → happily).')],
 w:it=>{const {w,P}=affParts(it),a=A(it),suf=P[1],root=ROOTW[w]||P[0];
  const note=suf==='cian'?` The c of ${root} stays, so the ending is spelt cian.`:/le$/.test(root)&&suf==='ly'?` The le of ${root} changes to ly.`:/e$/.test(root)?` The e at the end of ${root} drops first.`:/y$/.test(root)?` The y of ${root} changes to i.`:'';
  return[b(`Split ${w}: the root word is ${root}, and the ending is ${suf}.${note}`,V.chips([esc(root),'+',esc(suf)])),
   b(`What does ${suf} add? Think of another word with it: ${SEX[suf]}.`),
   rv(`The ending ${suf} ${SMEAN[suf]}. ${SRV[w]?SRV[w]+' ':''}So ${w} means ${a}.`)]},
 o:{ask:ex=>`What does ${affParts(ex).w} mean? You choose!`,html:ex=>`<div class="tv-big">${esc(big(ex))}</div>`},
 cue:'Find the root word and the ending. What does the ending mean?',
 q:[['What does ous mean in mountainous?','full of',['without','again'],'mountainous means full of mountains.'],['What does cian tell you in optician?','It is a person who does a job',['It is a place','It is in the past'],'An optician is a person who checks eyes.'],
  ['What does ation do in decoration?','It turns decorate into a thing',['It makes it mean not','It makes it happen again'],'decorate is a doing word. decoration is a thing that decorates.']]});

/* =============== Poetry Corner (f-po) =============== */
const onset=w=>(w.match(/^[^aeiou]*/)||[''])[0];
const rime=w=>w.slice(onset(w).length);
const lastW=l=>strip(l).replace(/[^A-Za-z' -]+$/,'').split(' ').pop().replace(/[^A-Za-z']/g,'');
const RHP=['you|through','i|by','tree|sea','star|are','high|sky','boat|note','way|day','river|ever','men|again','light|night','candlelight|night','honey|money'];
const rhymes=(x,y)=>{x=x.toLowerCase();y=y.toLowerCase();return x!==y&&(x.slice(-2)===y.slice(-2)||RHP.includes(x+'|'+y)||RHP.includes(y+'|'+x))};
const poemLines=it=>[...String(it.scene||'').matchAll(/<span>(.*?)<\/span>/g)].map(m=>m[1]);
const rtW=it=>(big(it).match(/with (\w+)/)||[])[1]||'';
fixL('f-po','Rhyme time',{
 i:['Words rhyme when they sound the same at the end. Take off the first sound and listen to what is left.',
  b('pig: p… ig. wig: w… ig. Same ending: they rhyme!',V.chips(['p|<b>ig</b>','w|<b>ig</b>']),{say:'pig, ig. wig, ig. They sound the same at the end. They rhyme!'})],
 w:it=>{const w=rtW(it),a=A(it);return[
  b(`Say ${w}. Take off the first sound. Listen to the end.`,q(`${esc(onset(w))}|<b>${esc(rime(w))}</b>`),{say:`${w}. Take off the first sound. What is left?`}),
  b(`Now say each word after ${w}. Which one sounds the same at the end?`,V.chips(opts(it).map(esc)),{say:`Try each one: ${opts(it).map(x=>w+', '+x).join('. ')}. Which one sounds the same at the end?`}),
  rv(`${w} and ${a} rhyme! They sound the same at the end.`,V.chips([esc(w),esc(a)]))]},
 o:{ask:ex=>`What rhymes with ${rtW(ex)}? You choose!`,html:ex=>`<div class="tv-big">${esc(big(ex))}</div>`},
 cue:'Take off the first sound. Which word sounds the same at the end?',
 q:[['What makes two words rhyme?','They sound the same at the end',['They start with the same letter','They are both long'],'pig and wig both end with ig.'],['Which pair rhymes?','pen and hen',['pen and cup','pen and pig'],'pen and hen both end with en.']]});

const PCLUE={spoon:'The dish ran away with something you find next to a dish in the kitchen.',fun:'Why did the little dog laugh? Something made it happy.',laughed:'What does a dog do when something is funny?',moon:'What did the cow jump over? Something high up in the night sky.',wind:'Look at the title of the poem.',trembling:'How do leaves move when the wind passes? They shake.',heads:'What do the trees bow down, the way people bow?',around:'The rain falls everywhere, all …',here:'Are the umbrellas close to us, or far away at sea?',sea:'Where did the Owl and the Pussy-cat go in their boat?'};
fixL('f-po','Learn a poem by heart',{
 i:['To learn a poem by heart, say it out loud lots of times. Rhymes help you remember the missing words.',
  b('Jack and Jill went up the… hill! Jill and hill rhyme, so hill is easy to remember.',q('Jack and <b>Jill</b><br>Went up the <b>hill</b>'))],
 w:it=>{const L=poemLines(it),li=L.findIndex(x=>x.includes('<u>?</u>')),w=A(it);const pr=L.filter((x,i)=>i!==li&&rhymes(lastW(x),w)).map(lastW)[0]||(w==='money'?'honey':'');
  const line=strip(it.right).replace(/[,;:]$/,'');
  return[b('Say the poem from the start of the line, out loud.',String(it.scene||'')),
   b(pr?`Listen: the missing word rhymes with ${pr}.`:(PCLUE[w]||'Say the whole line. Which word makes sense here?')),
   rv(`${dot(line)} The missing word is ${w}.${pr?` It rhymes with ${pr}.`:''}`,q(hl(strip(it.right),w)))]},
 o:{ask:'Which word is missing? You choose!',html:ex=>String(ex.scene||'')},
 cue:'Say the poem out loud up to the gap. Which word fits the rhyme and the meaning?',
 q:[['What helps you remember the next word in a poem?','The rhyme and the rhythm',['The title','The page number'],'Rhyming words and the beat help your memory.'],['How do people learn poems by heart?','Say them out loud again and again',['Read them once','Only read the title'],'Saying a poem many times fixes it in your memory.']]});

fixL('f-po','Which line comes next?',{
 i:['Say the poem in your head from the start. Rhymes and the beat help you find the next line.',
  b('Hickory, dickory, dock, the mouse ran up the… clock! dock and clock rhyme.',q('Hickory, dickory, <b>dock</b>,<br>The mouse ran up the <b>clock</b>.'))],
 w:it=>{const L=poemLines(it).filter(x=>!x.includes('<u>')),a=A(it),prev=strip(L[L.length-1]||'');const pr=L.find(x=>rhymes(lastW(x),lastW(a)));
  return[b('Say the poem from the start, in your head.',String(it.scene||'')),
   b(pr?`The next line ends with a different word that rhymes with ${lastW(pr)}. Which choice from this poem does that?`:`Say it up to "${prev.replace(/[,;:]$/,'')}". Which line comes straight after it? A line from later in the poem, or from another poem, does not come next.`),
   rv(`${dot(a.replace(/[,;:]$/,''))} ${pr?`The word ${lastW(a)} rhymes with ${lastW(pr)}.`:`It comes straight after "${prev.replace(/[,;:]$/,'')}" in the poem.`}`,q(esc(a)))]},
 o:{ask:'Which line comes next? You choose!',html:ex=>String(ex.scene||'')},
 cue:'Say the poem from the start in your head. Listen for the rhyme.',
 q:[['Why do rhymes help you remember a poem?','The rhyming word is easy to predict',['They make it longer','They change the title'],'When you know a rhyme is coming, the word pops into your head.'],['What should you do first to find the next line?','Say the poem from the start',['Guess','Read the last line only'],'Starting from the beginning keeps the rhythm going.']]});

const POETS='Christina Rossetti wrote about nature: the wind, colours, a caterpillar. Robert Louis Stevenson wrote about a child\'s day: rain, bedtime, boats. Edward Lear wrote funny nonsense poems. Jane Taylor wrote a famous poem about the night sky. Old nursery rhymes are traditional: nobody knows who wrote them.';
const pdType=it=>{const B=big(it);return B==='Find the rhyme'?'rhyme':B==='Which line comes back?'?'back':'who'};
fixL('f-po','Poem detective',{
 i:['Poem detectives look closely: which words rhyme? Which lines come back? Who wrote it?',
  b('Rhymes are usually at the ends of lines. Hickory, dickory, dock, the mouse ran up the clock: dock and clock rhyme.',q('Hickory, dickory, <b>dock</b>,<br>The mouse ran up the <b>clock</b>.')),
  b('Some lines come back. In the whole song, Twinkle, twinkle, little star comes again at the end, like a chorus.'),
  b('Every poem has a poet. Old nursery rhymes are traditional: nobody knows who first wrote them.')],
 w:it=>{const B=big(it),a=A(it),t=pdType(it);
  if(t==='rhyme'){const L=poemLines(it);return[b('Look at the last word of each line.',V.chips(L.map(x=>esc(lastW(x))))),b('Say them out loud. Which two sound the same at the end?'),rv(`${a} rhyme! They sound the same at the end.`)]}
  if(t==='back')return[b('Look at the first line of each verse.',String(it.scene||'')),b('Which line is exactly the same in both verses?'),rv(`${a} It starts both verses. It comes back, like a chorus.`)];
  return[b(`Think back to the poem ${B}${/[?!.]$/.test(B)?'':'.'} What is it about?`),b('Clues: '+POETS),rv(/Nobody knows|traditional/i.test(a)?`${a}. ${B} is so old that nobody knows who first wrote it.`:`${B} is by ${a}.`)]},
 o:{ask:ex=>{const t=pdType(ex);return t==='rhyme'?'Which two words rhyme? You choose!':t==='back'?'Which line is said in both verses? You choose!':strip(LN(ex))+' You choose!'},html:ex=>pdType(ex)==='who'?`<div class="tv-big">${esc(big(ex))}</div>`:String(ex.scene||'')},
 cue:it=>({rhyme:'Look at the last word of each line. Which two sound the same at the end?',back:'Look at how each verse starts.',who:'What is the poem about? Which poet wrote poems like that?'})[pdType(it)],
 q:[['Where do rhyming words usually sit in a poem?','At the ends of lines',['At the start of lines','In the title'],'Look at the last word of each line.'],['What is a chorus in a poem or song?','A line or verse that comes back again',['The first word','The poet\'s name'],'Repeated lines make a poem easy to join in with.']]});

/* =============== Reading Rainbow Road: R:0, R:1, R:2 =============== */
if(typeof RSTG!=='undefined'){
 const rb=(t,o)=>`<span class="tv-chip" style="min-width:52px;border-radius:50%;padding:10px 14px;font-size:34px;${o?'background:#ffe48a;color:#2b2350':''}">${esc(t)}</span>`;
 const row=a=>`<div class="tv-row">${a.join('')}</div>`;
 const pickOther=(items,ex,ok)=>{const pool=items.filter(x=>(!ex||x.w!==ex.w)&&(!ok||ok(x)));return pool[Math.floor(Math.random()*pool.length)]||items[0]};
 /* R:0 Little words: blending CVC words; the worked example is never the word she is about to read */
 const w0=T.U['R:0'].walk;
 T.patch('R:0',{lesson:ex=>[b('Letters make sounds. Say each sound, then push them together. That is blending!'),
   b('s, i, t… sit!',row(['s','i','t'].map(x=>rb(x))),{say:`${['s','i','t'].map(phs).join(', ')}. Push them together: sit!`}),
   ...w0(pickOther(RSTG[0].items,ex))],
  cue:'Say each sound, then push them together.'});
 /* R:1 Sound buddies: two letters, one sound; the worked example has a two-letter sound */
 const w1=T.U['R:1'].walk;
 T.patch('R:1',{lesson:ex=>[b('Some sounds need two letters. Two letters, one sound!'),
   b('sh, e, d… shed! s and h make sh.',row(['sh','e','d'].map(x=>rb(x,x==='sh'))),{say:`${['sh','e','d'].map(phs).join(', ')}. shed! s and h together make one sound.`}),
   ...w1(pickOther(RSTG[1].items,ex,x=>gs(x.w).some(g=>g.length>1)))],
  cue:'Look for two letters that make one sound. Say each sound, then push them together.'});
 /* R:2 Tricky words 1: the tricky bit for THIS word, shown in sound chunks (th e, not t h e) */
 const RN={I:{m:[0,1],note:'This word is just one letter. It says its name, I, and it is always a capital letter.',one:true},
  and:{m:[1,3],note:'The n and d sit side by side at the end. Say them both: a, n, d.'}};
 const TKr=()=>T.trick||{};
 const chunksOf=w=>w==='I'?['I']:gs(w);
 const trickNote=w=>{if(RN[w])return RN[w];const d=TKr()[w]||TKr()[w.toLowerCase()];if(!d)return null;return{m:d.m&&d.m[0]?[d.m[0][0],d.m[0][1]]:null,note:d.note}};
 const chunkRow=(w,m)=>{let i=0;return row(chunksOf(w).map(c=>{const s=i,e=i+c.length;i=e;return rb(c,m&&s<m[1]&&e>m[0])}))};
 const w2=it=>{const w=it.w,d=trickNote(w),items=RSTG[2].items.map(x=>x.w).filter(x=>x!==w);
  const oth=items.filter(x=>Math.abs(x.length-w.length)<=1).sort(()=>Math.random()-.5).concat(items.slice().sort(()=>Math.random()-.5)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,2);
  const op=[w,...oth].sort(()=>Math.random()-.5);
  return[b(d&&d.one?`${w}. Look at this word.`:`${w}. Some of this word sounds out the usual way. Look for the tricky bit.`,chunkRow(w,null),{say:d&&d.one?`${w}. Look at this word.`:`${w}. Some of this word sounds out. Let's find the tricky bit.`}),
   d?b(`The tricky bit: ${d.note.replace(/^The tricky bit: /,'')}`,chunkRow(w,d.m)):b('This word does not sound out the usual way. Look at the whole word and say it.',chunkRow(w,null)),
   {text:`Find ${w}.`,say:`Can you find the word ${w}?`,html:'',tap:{opts:op.map(esc),ans:op.indexOf(w),no:'Look at the tricky bit again.'}},
   rv(`${w}! Look at the whole word, and remember the tricky bit.`,`<div class="tv-big">${esc(w)}</div>`)]};
 T.patch('R:2',{walk:w2,lesson:ex=>[b('Tricky words have a tricky bit. We sound out what we can, and learn the tricky bit by heart.'),
   b('said: s, then ai says e, then d. The ai is the tricky bit.',row(['s','ai','d'].map(x=>rb(x,x==='ai'))),{say:'said. ⟦s⟧, then the a i says eh, then ⟦d⟧. That is the tricky bit.'}),
   ...w2(pickOther(RSTG[2].items,ex))],
  cue:'Look for the tricky bit, then say the whole word.'});
}
})();
