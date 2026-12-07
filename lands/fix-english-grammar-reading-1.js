/* audit 7 Dec 2026: fixes for the units in packet english-grammar-reading-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Sentence Stars (f-sn), Reception to Year 4. Every unit is replaced whole:
   - the lesson opens with a fully worked example that is NOT in the question bank, then applies the method to a fresh bank item and stops one step short, so her last beat is a TAP she works out;
   - walk(item) is about THIS sentence, its first-miss beats never state the answer (or show the finished sentence), and its reveal beat gives the answer and the reason, naming the likely mistake;
   - cue = one short method reminder, never the answer;
   - why questions are about this unit's idea, with one defensible answer and an explanation that explains.
   Grammar words that start a sentence are capitalised or put in bold, so the app's own text keeps the capital-letter rule it teaches. */
(function(){const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,strip=T.strip;
/* element-text escape: quotes stay as real speech marks (T.esc turns them into &quot;, which is fine on screen but not in the text checks) */
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const K=n=>'L:f-sn:'+n;
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i);
const big=it=>strip(it&&it.big||'');
const LN=it=>strip(it&&it.line||'');
const others=it=>T.choices(it).filter(x=>x!==A(it));
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const q=s=>`<div class="tv-eq" style="font-size:30px">${s}</div>`;
const lines=a=>`<div class="tv-row" style="flex-direction:column;align-items:flex-start;font-size:26px;gap:6px">${a.map(x=>`<div>${x}</div>`).join('')}</div>`;
const hl=(s,part)=>{const i=s.indexOf(part);return i<0?esc(s):esc(s.slice(0,i))+'<b>'+esc(part)+'</b>'+esc(s.slice(i+part.length))};
const tap=(text,right,wrong,o={})=>{const op=sh(uniq([right,...wrong.filter(x=>x!==right)]).slice(0,3));return{text,say:strip(o.say||text),html:o.html,tap:{opts:op.map(esc),ans:op.indexOf(right),no:o.no||'Not that one. Look again.'}}};
const B=x=>typeof x==='string'?b(x,undefined,{say:x.replace(/<[^>]+>/g,'')}):x;
/* the lesson: intro (with a worked example not in the bank), then the walk's first-miss beats on a fresh bank item, then her TAP on that item (as T.les, with element-text escaping) */
const les=(intro,walk,o={})=>ex=>{const out=(intro||[]).map(B);if(!ex||!walk)return out;let w=[];try{w=walk(ex)||[]}catch(e){}
 const pre=w.filter(x=>!x.reveal),ch=T.choices(ex),a=A(ex);out.push(...pre);
 if(ch.length>=2&&a&&ch.includes(a)){const opts=ch.slice(0,4);const ask=o.ask||'So which is the answer? You choose!';out.push({text:ask,say:ask,html:o.askHtml?o.askHtml(ex):`<div class="tv-big">${esc(strip(ex.big||ex.say||''))}</div>`,tap:{opts:opts.map(esc),ans:opts.indexOf(a),no:'Not that one. Look at the steps again.'}})}
 else out.push(...w.filter(x=>x.reveal));return out};
const mk=(key,s)=>T.fix(K(key),{lesson:s.lesson||les(s.i,s.w,s.lo||{}),walk:s.w,cue:s.cue,why:T.mcs(s.q)});

/* ---------- builder steps (tap the word tiles in order) ---------- */
const sent=it=>(it.seq||[]).join(' ').replace(/ ([.?!,])/g,'$1');
const wordsOf=it=>(it.seq||[]).filter(x=>!/^[.?!,]$/.test(x));
/* boxes for the words: the first `fill` words shown, the rest empty, then the full stop box */
const boxes=(ws,fill,stop=true)=>`<div class="tv-row">${ws.map((w,i)=>`<span class="tv-chip" style="min-width:64px">${i<fill?esc(w):'&nbsp;'}</span>`).join('')}${stop?'<span class="tv-chip" style="min-width:40px"><b>.</b></span>':''}</div>`;
const picOf=it=>it&&it.pic&&typeof spr==='function'?`<div style="width:120px;height:120px">${spr(it.pic,'sp')}</div>`:'';
const countBeat=it=>{const ws=wordsOf(it),s=sent(it);return b(`Say it out loud. Count the words: ${ws.length}. One box for each word.`,boxes(ws,0),{say:`Say it out loud: ${s} That is ${ws.length} words. One box for each word.`})};
const firstTap=it=>{const ws=wordsOf(it);return tap('Which word comes first? It has the capital letter.',ws[0],ws.slice(1),{no:'Look for the word that starts with a capital letter.'})};
const restBeat=it=>{const ws=wordsOf(it);return b(`${ws[0]} goes in the first box. Say the sentence again and put each word in the next box, in the order you say it. The full stop goes at the very end.`,boxes(ws,1))};
const lastTap=it=>{const ws=wordsOf(it);return tap('Which word goes in the last box, just before the full stop?',ws[ws.length-1],ws.slice(0,-1),{html:boxes(ws,1),no:'Say the sentence. Which word do you say last?'})};
/* a builder lesson: worked example, then a NEW sentence (named on screen) built with her, ending on a tap */
const buildLes=(intro,mid)=>ex=>{const out=intro.map(x=>typeof x==='string'?b(x):x);if(!ex||!ex.seq)return out;const ws=wordsOf(ex),s=sent(ex);
 out.push(b('Now you build a new sentence. Listen.',(picOf(ex)||'')+boxes(ws,0),{say:`Now you build a new sentence. Listen: ${s}`}),countBeat(ex),firstTap(ex),...(mid?mid(ex):[]),lastTap(ex));return out};

mk('Build a short sentence',{
 lesson:buildLes([
  'A sentence is a group of words that makes sense. It starts with a capital letter and ends with a full stop.',
  b('Watch me build one: I can sit. Three words, so three boxes, then the full stop.',boxes(['I','can','sit'],0),{say:'Watch me build one. I can sit. Three words, so three boxes, then the full stop.'}),
  b('I is first: it has the capital letter. Then can, then sit, in the order I say them. The full stop goes last.',V.chips(['<b>I</b>','can','sit','<b>.</b>']))]),
 w:it=>{const s=sent(it),ws=wordsOf(it);return[countBeat(it),firstTap(it),restBeat(it),rv(`${s} It starts with a capital letter, the words go in the order we say them, and it ends with a full stop.`,q(esc(s)))]},
 cue:'Say it out loud. The word with the capital letter goes first. The full stop goes last.',
 q:[['What goes at the end of a telling sentence, like I can run?','A full stop',['A capital letter','A comma'],'A telling sentence ends with a full stop: I can run.'],
  ['How does a sentence start?','With a capital letter',['With a full stop','With a small letter'],'The first word starts with a capital letter, like the T in The dog is big.'],
  ['Why do we say the sentence out loud before we build it?','To hear the order of the words',['To make it louder','To skip a word'],'When you say it, you hear which word comes first, next and last.']]});

mk('Build a sentence about a picture',{
 lesson:buildLes([
  'Look at the picture. Say the sentence about it, then build it word by word. Some words do not belong in the sentence: leave them out.',
  b('Watch me: a picture of a fish. The fish can swim. Four words, then a full stop.','<div style="font-size:60px">🐟</div>'+boxes(['The','fish','can','swim'],0),{say:'Watch me. A picture of a fish. The fish can swim. Four words, then a full stop.'}),
  b('The has the capital letter, so it goes first. Then fish, can, swim. A word like hat is not in the sentence, so I leave it out.',V.chips(['<b>The</b>','fish','can','swim','<b>.</b>','<s>hat</s>']))],
  ex=>{const ws=wordsOf(ex),extra=(ex.tiles||[]).filter(t=>!ex.seq.includes(t));return extra.length?[tap('Which word is NOT in the sentence?',extra[0],ws.slice(1),{no:'Say the sentence again. Which word do you not say?'})]:[]}),
 w:it=>{const s=sent(it),ws=wordsOf(it),extra=(it.tiles||[]).filter(t=>!it.seq.includes(t));return[
  b('Look at the picture. What can you see?',picOf(it)||q('🖼️'),{say:'Look at the picture. What can you see?'}),countBeat(it),firstTap(it),
  ...(extra.length?[b(`Some words are not in the sentence: ${extra.join(' and ')}. Leave them out.`)]:[]),restBeat(it),
  rv(`${s} It matches the picture. It starts with a capital letter, the words go in the order we say them, and it ends with a full stop.`,q(esc(s)))]},
 cue:'Say the sentence about the picture first. Capital letter first, full stop last, and leave out words you do not say.',
 q:[['What should you do before you build a sentence?','Say it out loud first',['Pick any word','Start with the full stop'],'Saying it first helps you hear the order of the words.'],
  ['Which words get a capital letter?','The first word, names, and the word I',['The last word','Every word'],'The first word of a sentence gets a capital letter. So do names, and the word I.'],
  ['There is a word left over when you build. What do you do?','Leave it out: it is not in the sentence',['Put it at the end','Put it first'],'Only the words you say go in the sentence. A spare word is left out.']]});

mk('Build a longer sentence with because',{
 lesson:buildLes([
  'Because joins two parts: what happened, and why it happened.',
  b('Watch me: I put on my coat because it was windy.',V.chips(['I put on my coat','<b>because</b>','it was windy<b>.</b>']),{say:'Watch me. I put on my coat because it was windy.'}),
  b('What happened? I put on my coat. Why? It was windy. Because goes in the middle, and the full stop goes at the very end.',q('I put on my coat <b>because</b> it was windy<b>.</b>'))],
  ex=>[tap('Which word joins the two parts?','because',['but','or','and'],{no:'Which word gives a reason?'})]),
 w:it=>{const s=sent(it),[p1,p2]=s.replace(/\.$/,'').split(' because ');return[countBeat(it),firstTap(it),
  b('Find the two parts: what happened, and why it happened. The joining word goes between them.'),
  tap('Which word joins the two parts?','because',['but','or','and'],{no:'Which word gives a reason?'}),
  restBeat(it),
  rv(`${s} What happened? ${p1}. Why? ${cap(p2)}. Because joins them, and the full stop goes at the end.`,q(hl(s,'because')))]},
 cue:'Say it out loud. What happened goes first, then because, then why. The full stop goes last.',
 q:[['What does because tell you?','Why something happened',['When it happened','Where it happened'],'Because gives a reason: I put on my coat because it was windy.'],
  ['Which sentence uses because correctly?','I had a nap because I was tired.',['I had a nap because.','Because I nap tired was.'],'The part after because gives the reason, and it makes sense.']]});

/* ---------- capital letter and full stop ---------- */
mk('Capital letter and full stop',{
 i:['Every sentence needs two things: a capital letter at the start and a full stop at the end.',
  b('Watch me check three. The first starts with a small t: wrong. The second has no full stop: wrong. The third has a capital T and a full stop: right.',lines(['<b>t</b>he fox is red. ✗','The fox is red ✗','<b>T</b>he fox is red<b>.</b> ✓']))],
 w:it=>{const r=A(it),o=T.choices(it);const nc=o.find(x=>x!==r&&x[0]!==x[0].toUpperCase()),ns=o.find(x=>x!==r&&!/[.]$/.test(x));return[
  b('Check two things in each one: the first letter, and the mark at the end.'),
  b('Look at the first letters. Which ones start with a capital letter?',lines(o.map(x=>`<b>${esc(x[0])}</b>${esc(x.slice(1))}`))),
  b('Now look at the ends. Which ones finish with a full stop?',lines(o.map(x=>/\.$/.test(x)?`${esc(x.slice(0,-1))}<b>.</b>`:`${esc(x)} <small>(no mark)</small>`))),
  rv(`${r} It has both: a capital letter (${r[0]}) at the start and a full stop at the end.${nc?` "${nc}" starts with a small ${nc[0]}.`:''}${ns?` "${ns}" has no full stop.`:''}`,q(`<b>${esc(r[0])}</b>${esc(r.slice(1,-1))}<b>.</b>`),{say:`${r} It has both: a capital letter at the start and a full stop at the end. The others are each missing one.`})]},
 lo:{ask:'So which one has both? You choose!'},
 cue:'Check each one: a capital letter at the start? A full stop at the end?',
 q:[['Why is "the sun is hot." wrong?','It needs a capital T at the start',['It needs a comma','It is too short'],'Every sentence starts with a capital letter, so the first word needs a capital T.'],
  ['What is missing from "My hat is red"?','A full stop',['A capital letter','A question mark'],'It has a capital M, but no full stop at the end.']]});

/* ---------- capitals for names and I ---------- */
const DAYM=/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)$/;
const PLACE=/^(London|Paris|Leeds|Wales|Spain|York)$/;
const capsOf=r=>{const ws=r.replace(/[.?!,]/g,'').split(' ');const rest=ws.slice(1);
 return{first:ws[0],days:rest.filter(x=>DAYM.test(x)),places:rest.filter(x=>PLACE.test(x)),people:rest.filter(x=>/^[A-Z]/.test(x)&&x!=='I'&&!DAYM.test(x)&&!PLACE.test(x)),hasI:rest.includes('I')}};
const capsSay=r=>{const c=capsOf(r);const p=[`First word: ${c.first}${c.first==='I'?' (and I is always a capital)':''}.`];
 if(c.people.length)p.push(`Name${c.people.length>1?'s':''}: ${c.people.join(', ')}.`);if(c.places.length)p.push(`Place: ${c.places.join(', ')}.`);if(c.days.length)p.push(`${/day$/.test(c.days[0])?'Day':'Month'}: ${c.days.join(', ')}.`);if(c.hasI)p.push('And the word I.');return p.join(' ')};
const boldCaps=r=>r.split(' ').map(x=>/^[A-Z]/.test(x)?`<b>${esc(x[0])}</b>${esc(x.slice(1))}`:esc(x)).join(' ');
mk('Capitals for names and I',{
 i:['Capital letters go on four kinds of word: the first word of a sentence, names of people and places, days and months, and the word I.',
  b('Watch me: On Tuesday Ella and I went to York. First word: On. Day: Tuesday. Name: Ella. Place: York. And the word I.',q(boldCaps('On Tuesday Ella and I went to York.')))],
 w:it=>{const r=A(it);return[b('Look for the four kinds of word: the first word, names of people and places, days and months, and the word I.'),
  b('Here it is with no capitals at all. Which words need a capital?',q(esc(r.toLowerCase()))),
  rv(`${r} ${capsSay(r)}`,q(boldCaps(r)))]},
 lo:{ask:'So which one has all the capitals right? You choose!'},
 cue:'Check the first word, names of people and places, days and months, and the word I.',
 q:[['Why does Paris have a capital P?','It is the name of a place',['It is a long word','It is at the end'],'Names of people and places always have capital letters.'],
  ['Which needs a capital letter?','the word I',['the word cat','the word and'],'The word I is always a capital letter, wherever it is in the sentence.'],
  ['Why does Monday have a capital M?','It is the name of a day',['It is a long word','It is the first word'],'Days of the week and months of the year always start with a capital letter.']]});

/* ---------- full stop, question mark, exclamation mark ---------- */
const PUNC={'.':'full stop','?':'question mark','!':'exclamation mark'};
mk('Full stop, question mark, exclamation mark',{
 i:['A question asks something. It ends with a question mark. An exclamation shows surprise or strong feeling. It ends with an exclamation mark. A telling sentence ends with a full stop.',
  b('Watch me. Can you hop asks something: question mark. What a big wave shows strong feeling: exclamation mark. I like pears just tells you something: full stop.',lines(['Can you hop<b>?</b>','What a big wave<b>!</b>','I like pears<b>.</b>']))],
 w:it=>{const s=big(it).replace('…','').trim(),a=it.ans;const ws=s.split(' ');
  const why=a==='?'?'It wants an answer: someone has to reply.':a==='!'?`It does not want an answer. It shows strong feeling about ${/^How/.test(s)?'how '+ws[1]+' someone is':/^What an? /.test(s)?'the '+s.replace(/^What an? /,''):'something'}.`:'It does not ask anything, and it is not surprised or excited. It just tells you something.';
  return[b('Read it out loud. Is it asking something, telling you something, or showing surprise or strong feeling?',q(esc(s)+' …')),
  b(`Look at the first words: ${ws.slice(0,2).join(' ')}. Words like where, who and can often start a question, but What and How can start an exclamation too. Read to the end: does it want an answer?`),
  rv(`${s}${a} ${why} So it needs ${a==='!'?'an':'a'} ${PUNC[a]}.`,q(esc(s)+`<b>${a}</b>`),{say:`${s}. ${why} So it needs ${a==='!'?'an':'a'} ${PUNC[a]}.`})]},
 cue:'Is it asking, telling, or showing surprise or strong feeling?',
 q:[['Why does "Where is my hat" need a question mark?','It is asking something',['It is short','It is about a hat'],'Where starts a question: it wants an answer, so it ends with a question mark.'],
  ['Which one ends with an exclamation mark?','What a lovely day',['I had a picnic','Can you swim'],'What a lovely day shows strong feeling, so it ends with an exclamation mark.']]});

/* ---------- join with and ---------- */
mk('Join with and',{
 i:['You can join two short sentences with and to make one longer sentence.',
  b('Watch me: I like jam. I like ham. The full stop in the middle goes, and the word and goes there: I like jam and I like ham.',q('I like jam <b>and</b> I like ham<b>.</b>'),{say:'Watch me. I like jam. I like ham. The full stop in the middle goes, and the word and goes there. I like jam and I like ham.'}),
  b('We can leave out words that would be said twice: I like jam and ham. One sentence, so one full stop, at the very end.',q('I like jam <b>and</b> ham<b>.</b>'))],
 w:it=>{const l=LN(it).replace(' Which joins them with and?',''),i=l.indexOf('. ')+1,s1=l.slice(0,i),s2=l.slice(i+1),r=A(it),w=others(it)[0]||'';
  const nw=x=>x.split(/\s+/).filter(Boolean).length,short=nw(r)<nw(s1)+nw(s2);const ra=r.split(' and ')[1]||'',wa=w.split(/ and /i)[1]||'',r0=ra.split(' ')[0],w0=wa.split(' ')[0];
  const f=[];if(/\. and/i.test(w))f.push('a full stop in the middle');if(!/\.$/.test(w))f.push('no full stop at the end');if(/^[A-Z]/.test(ra)&&/^[a-z]/.test(wa))f.push(`a small letter on ${r0}`);if(/^[a-z]/.test(ra)&&/^[A-Z]/.test(wa)&&w0!=='I')f.push(`a capital letter it does not need on ${w0}`);
  return[b('Two sentences.',V.chips([esc(s1),esc(s2)])),
  b('To join them, the middle full stop becomes and. Words said twice can be left out. The second part keeps a capital letter only for a name or I.'),
  b('Now check each answer: is there a full stop in the middle? Is there one full stop at the very end? Are the capitals right?'),
  rv(`${r} One sentence, one full stop at the end.${short?' The words said twice are left out.':''}${/^[A-Z]/.test(ra)?` ${r0} keeps a capital letter because ${r0==='I'?'I is always a capital':'it is a name'}.`:''}${f.length?` The other one has ${f.join(' and ')}.`:''}`,q(hl(r,' and ')))]},
 lo:{askHtml:ex=>`<div class="tv-big">${esc(LN(ex).replace(' Which joins them with and?',''))}</div>`},
 cue:'One sentence needs one full stop, at the very end. Check the middle, the end and the capitals.',
 q:[['What happens to the full stop in the middle when you join with and?','It goes, and the word "and" takes its place',['It stays','It moves to the start'],'There is only one sentence now, so there is only one full stop, at the very end.'],
  ['Which is right?','We ran and jumped.',['We ran. and jumped.','We ran and. jumped'],'One sentence, so one full stop, at the end.']]});

/* ---------- joining words (gap fill) ---------- */
const MEAN={because:'gives a reason',or:'gives a choice',but:'shows a difference or a surprise',when:'tells you the time it happens',if:'means only when something else happens',that:'joins on what someone knows, says, thinks or hopes',
 before:'tells you it happens earlier',after:'tells you it happens later',while:'means at the same time',so:'tells you what happened as a result'};
const gapWalk=ask=>it=>{const a=A(it),o=others(it),r=strip(it.right);const soThat=a==='that'&&/\bso \w+ …/.test(big(it));return[
 b('Read the two parts on each side of the gap.',q(esc(big(it)))),
 b(ask),
 rv(`${r} ${cap(a)} ${soThat?'comes after so …: it tells you what happened because of it':MEAN[a]}, and that fits. ${cap(o.join(' and '))} ${o.length>1?'do':'does'} not make sense here: ${o.map(x=>`${x} ${MEAN[x]||'does not fit'}`).join(', and ')}.`,q(hl(r,a)))]};
mk('Joining words: but, or, because, when',{
 i:['Joining words link two ideas. <b>Because</b> gives a reason. <b>But</b> shows a difference. <b>Or</b> gives a choice. <b>When</b> tells you the time. <b>If</b> means only when something else happens. <b>That</b> joins on what someone knows or says.',
  b('Watch me: I had a bath … I was muddy. The second part says why I had a bath. That is a reason, so the word is because.',q('I had a bath <b>because</b> I was muddy.'),{say:'Watch me. I had a bath, gap, I was muddy. The second part says why I had a bath. That is a reason, so the word is because.'})],
 w:gapWalk('How are the two parts linked? Is the second part a reason, a choice, a difference, a time, an "only if", or what someone knows?'),
 cue:'Read it with the gap. Is the second part a reason, a choice, a difference, a time, an "only if", or what someone knows?',
 q:[['Which word gives a choice?','or',['because','when'],'Milk or juice? Or gives you a choice between two things.'],
  ['Which word gives a reason?','because',['or','but'],'Because tells you why: I had a bath because I was muddy. Being muddy is the reason.']]});
mk('Joining words: if and that',{
 i:['<b>If</b> means one thing only happens when another thing happens: You can go out if it stops raining. <b>That</b> joins on what someone knows, says, thinks or hopes: I think that it will snow.',
  b('That can also come after so: I was so hungry that I ate two buns. It tells you what happened because of it.',q('I was so hungry <b>that</b> I ate two buns.')),
  b('Watch me: We can fly the kite … it is windy. The kite only flies when it is windy, so the word is if.',q('We can fly the kite <b>if</b> it is windy.'),{say:'Watch me. We can fly the kite, gap, it is windy. The kite only flies when it is windy, so the word is if.'})],
 w:gapWalk('Ask: does one thing only happen when another thing happens? Is the second part what someone knows, says, thinks or hopes? Or does it come after so …?'),
 cue:'Does one thing only happen when another does? Or is it what someone knows, says, thinks or hopes?',
 q:[['Which word fits: You can swim … you wear armbands.','if',['that','but'],'You can only swim when you wear armbands, so if.'],
  ['Why is it "I think that it will snow"?','That joins on what someone thinks',['That is a naming word','If is too short'],'After think, know, say or hope, that joins on what is thought or said.'],
  ['What does if tell you in "You can play if you finish"?','You can only play when you finish',['You are playing now','You have finished already'],'If means the first thing only happens when the second thing happens.']]});
mk('Time and cause words: before, after, while, so',{
 i:['<b>Before</b> and <b>after</b> tell you the order. <b>While</b> means at the same time. <b>So</b> tells you what happened as a result. <b>Because</b> gives the reason.',
  b('Watch me: It was snowing, … we built a snowman. Building the snowman happened as a result of the snow, so the word is so.',q('It was snowing, <b>so</b> we built a snowman.'),{say:'Watch me. It was snowing, gap, we built a snowman. Building the snowman happened as a result of the snow, so the word is so.'})],
 w:gapWalk('Ask: is it about the order, which came first? Two things at the same time? A result? Or a reason?'),
 cue:'Read it with the gap. Is it about the order, the same time, a result, or a reason?',
 q:[['Which word means at the same time?','while',['so','before'],'Dad read while I played: both things happened at once.'],
  ['Which word tells you a result?','so',['while','after'],'It was sunny, so we went to the beach: going to the beach was the result.']]});

/* ---------- past tense ---------- */
mk('Past tense',{
 i:['Time words like yesterday and last week tell you it already happened, so the verb must be in the past.',
  b('Most verbs add ed: play → played. Some verbs change instead: run → ran. A verb ending in y can change y to i and add ed: carry → carried.',V.chips(['play → play<b>ed</b>','run → <b>ran</b>','carry → carr<b>ied</b>'])),
  b('Watch me: Yesterday I … in the garden. The verb is play. Yesterday is the time clue, and play adds ed: Yesterday I played in the garden.',q('<b>Yesterday</b> I play<b>ed</b> in the garden.'),{say:'Watch me. Yesterday I, gap, in the garden. The verb is play. Yesterday is the time clue, and play adds ed. Yesterday I played in the garden.'})],
 w:it=>{const s=big(it),a=A(it),o=others(it),base=o.slice().sort((x,y)=>x.length-y.length)[0]||'';const tc=(s.match(/^(Yesterday|Last \w+|This morning|On \w+)/)||[s.split(' ').slice(0,2).join(' ')])[0];
  const yi=a===base.slice(0,-1)+'ied',regular=a===base+'ed'||a===base+'d'||yi;const bad=o.find(x=>x!==base)||'';
  const badWhy=/ing$/.test(bad)?`${cap(bad)} would need was: was ${bad}.`:yi?`${cap(bad)} is not right: the y changes to i first.`:`${cap(bad)} is wrong here: the verb ${base} ${regular?'adds ed':'changes'} instead.`;
  return[b(`Find the time clue: ${tc}. It already happened.`,q(hl(s,tc))),
  b(`So the verb ${base} must go into the past. Does it just add ed, or is it one of the verbs that change?`),
  rv(`${strip(it.right)} ${yi?`The verb ${base} ends in y, so change y to i and add ed: ${a}.`:regular?`The verb ${base} adds ed: ${a}.`:`The verb ${base} changes in the past: ${a}.`} ${badWhy}`,q(hl(strip(it.right),a)))]},
 cue:'Find the time clue. Does the verb add ed, or does it change?',
 q:[['Why is "Yesterday I goed" wrong?','go is irregular: the past is went',['It should be go','Yesterday needs a capital'],'Some verbs change instead of adding ed: go → went.'],
  ['In "Yesterday I went to the park", which word is the time clue?','Yesterday',['I','park'],'Yesterday tells you when: it already happened.']]});

/* ---------- is running, was running ---------- */
const NOWW=/^(Look|Listen|Shh|Hurry up)$/;
mk('Is running, was running',{
 i:['<b>Am</b>, <b>is</b> and <b>are</b> say it is happening now: I am, she is, they are. <b>Was</b> and <b>were</b> say it was happening before: he was, we were. Then add ing to the verb.',
  b('Watch me: Look! The cat … (jump). Look! tells you it is happening now. The cat is one, so is: The cat is jumping.',q('Look! The cat <b>is jumping</b>.'),{say:'Watch me. Look! The cat, gap. Look tells you it is happening now. The cat is one, so is. The cat is jumping.'}),
  b('Last night, the owls … (hoot). Last night was before. The owls are more than one, so were: The owls were hooting.',q('Last night, the owls <b>were hooting</b>.'))],
 w:it=>{const s=big(it),a=A(it),aux=a.split(' ')[0],now=/^(am|is|are)$/.test(aux);const tc=s.split(/[,!]/)[0];const subj=s.split('…')[0].replace(tc,'').replace(/^[,!]\s*/,'').trim();const shout=NOWW.test(tc);
  const who=subj==='I'?'I goes with am':/^(we|they|you)$/i.test(subj)?`${cap(subj)} goes with ${now?'are':'were'}`:/[^su]s$/.test(subj.split(' ').pop())?`${cap(subj)}: more than one, so ${now?'are':'were'}`:`${cap(subj)}: just one, so ${now?'is':'was'}`;
  return[b(`${shout?`Find the clue: ${tc}!`:`Find the time clue: ${tc}.`} Is it happening now, or was it happening before?`,q(hl(s,tc))),
  b(`Who is doing it? ${cap(subj)}. Is that I, just one, or more than one?`),
  rv(`${strip(it.right)} ${shout?`${tc}! means`:`${tc} tells you`} it ${now?'is happening now':'was happening before'}. ${who}.`,q(hl(strip(it.right),a)))]},
 cue:'Find the time clue: now or before? Then who: I, just one, or more than one?',
 q:[['Which shows it is happening right now?','is singing',['was singing','sang'],'Is plus ing: happening now.'],
  ['Yesterday, they ___ playing. Which fits?','were',['are','is'],'Yesterday means the past, and they takes were.'],
  ['Which word goes with I for something happening now?','am',['is','are'],'I am reading: I always goes with am.']]});

/* ---------- commas in a list ---------- */
const LISTP={'I like red, pink and purple.':'I like','We need eggs, milk and flour.':'We need','She has a cat, a dog and a pony.':'She has','I saw a cow, a pig and a hen.':'I saw','Pack a hat, a coat and boots.':'Pack',
 'We ate jelly, cake and ice cream.':'We ate','Ben, Amy and Leo came to tea.':'','The flag is red, white and blue.':'The flag is','I can hop, skip and jump.':'I can','Get apples, pears and plums.':'Get',
 'My bag has a pen, a book and a snack.':'My bag has','Dogs, cats and rabbits are pets.':'','I saw the sun, the moon and a star.':'I saw','We played tag, hopscotch and football.':'We played'};
const POSTL={'Ben, Amy and Leo came to tea.':' came to tea','Dogs, cats and rabbits are pets.':' are pets'};
const listOf=r=>{const pre=LISTP[r]||'';let body=r.replace(/\.$/,'').slice(pre.length).trim();const post=POSTL[r]||'';if(post)body=body.slice(0,body.length-post.length);return{pre,items:body.split(/, | and /)}};
mk('Commas in a list',{
 i:['In a list, put a comma after each thing, except the last two things: they are joined by and. No comma before and.',
  b('Watch me: I packed a towel, a spade and a bucket. The list starts after I packed. Three things: a comma after a towel, then and before a bucket.',q('I packed a towel<b>,</b> a spade <b>and</b> a bucket.'))],
 w:it=>{const r=A(it),{pre,items}=listOf(r),n=items.length;return[
  b(pre?`Find where the list starts. The words before it, ${pre}, are not in the list.`:'Find the list. Here it comes first in the sentence.'),
  b(`There are ${n} things in the list. How many commas does it need, and where? Remember: no comma before and${pre?`, and none after ${pre}`:''}.`),
  rv(`${r} ${['','','Two','Three','Four','Five'][n]||n} things: ${n-2===1?'one comma':(n-2)+' commas'} after ${items.slice(0,n-2).join(', ')}, then and before ${items[n-1]}.${pre?` No comma after ${pre}: the list has not started yet.`:''} No comma next to and.`,q(esc(r).replace(/,/g,'<b>,</b>').replace(' and ',' <b>and</b> ')))]},
 cue:'Find where the list starts. A comma goes between the things, and the last two are joined by and.',
 q:[['Is there a comma before and in a list?','No, and does the job',['Yes, always','Only in long lists'],'In a list like red, pink and purple, and joins the last two things, so no comma goes before it.'],
  ['How many commas does a list of three things need, like eggs milk and flour?','1',['2','3'],'Three things: one comma after eggs, then and before flour.'],
  ['Where does the list start in "I saw a cow, a pig and a hen"?','At a cow',['At I','At saw'],'I saw comes before the list, so there is no comma after saw.']]});

/* ---------- whose is it ---------- */
const ownOf=r=>{const i=r.indexOf("'s");return[r.slice(0,i),r.slice(i+3)]};
mk("Whose is it? (the cat's bowl)",{
 i:["To show that something belongs to someone, write the owner, then an apostrophe and s, then the thing.",
  b("Watch me: the lead belongs to the puppy. The owner is the puppy, then apostrophe s, then lead: the puppy's lead.",V.chips(['the puppy',"<b>'s</b>",'lead'])),
  b("The apostrophe is a little mark up high, like a comma floating in the air. A comma sits down low on the line.",q("puppy<b>'</b>s ✓ &nbsp; puppy<b>,</b>s ✗"),{say:'The apostrophe is a little mark up high, like a comma floating in the air. A comma sits down low on the line.'})],
 w:it=>{const r=A(it),[own,th]=ownOf(r);return[
  b(`Who is the owner? ${cap(own)}. What belongs to ${own}? The ${th}.`),
  b('Write the owner, then an apostrophe and s, then the thing. Look at the little mark in each one: is it an apostrophe up high, a comma down low, or nothing?',V.chips([esc(own),'?',esc(th)])),
  rv(`${cap(r)}: ${own}, then apostrophe s, then ${th}. Without the apostrophe it does not show who owns it, and a comma is the wrong mark.`,q(esc(r).replace("'s","<b>'s</b>")))]},
 lo:{askHtml:ex=>{const [o,t]=ownOf(A(ex));return `<div class="tv-big">The ${esc(t)} belongs to ${esc(o)}.</div>`}},
 cue:'Owner, then an apostrophe and s, then the thing. Look for the apostrophe up high, not a comma.',
 q:[["What does the apostrophe in the dog's ball show?",'The ball belongs to the dog',['There are lots of dogs','A letter is missing'],"The apostrophe and s show the ball belongs to the dog."],
  ["Which is right?","Ella's pen",['Ellas pen',"Ella,s pen"],"Apostrophe and s show the pen belongs to Ella. A comma is the wrong mark."]]});

/* ---------- describing words (builder) ---------- */
const phraseCount=it=>{const ws=it.seq;return b(`Say it out loud. Count the words: ${ws.length}.`,boxes(ws,0,false),{say:`Say it out loud: ${ws.join(' ')}. That is ${ws.length} words.`})};
mk('Describing words',{
 lesson:ex=>{const out=[b('Describing words (adjectives) tell you what something is like. In a phrase like a tall green tree, they go just before the thing they describe.'),
   b('Watch me: a tall green tree. The thing is tree, so it goes last. Tall and green describe it, so they go just before it.',V.chips(['a','<b>tall</b>','<b>green</b>','tree']))];
  if(!ex||!ex.seq)return out;const ws=ex.seq,n=ws[ws.length-1];
  out.push(b('Now you build a new one. Listen.',(picOf(ex)||'')+boxes(ws,0,false),{say:`Now you build a new one. Listen: ${ws.join(' ')}.`}),phraseCount(ex),
   tap('What is the thing? It goes last.',n,ws.slice(0,-1),{no:'Which word names the thing in the picture?'}),
   tap('Which word goes first?',ws[0],ws.slice(1),{html:boxes(ws,0,false),no:'Say it again. Which word do you say first?'}));return out},
 w:it=>{const ws=it.seq,n=ws[ws.length-1],adj=ws.slice(1,-1);return[phraseCount(it),
  tap('What is the thing? It goes last.',n,ws.slice(0,-1),{no:'Which word names the thing?'}),
  b(`${cap(ws[0])} goes first. Next come the describing words, in the order you say them. The thing goes last.`,boxes(ws,1,false)),
  rv(`${cap(ws.join(' '))}: ${adj.join(' and ')} describe the ${n}, so they go just before it.`,q(ws.map((x,i)=>i>0&&i<ws.length-1?`<b>${esc(x)}</b>`:esc(x)).join(' ')))]},
 cue:'Find the thing: it goes last. The describing words go just before it.',
 q:[['In "a fluffy white bunny", where do fluffy and white go?','Before bunny, the thing they describe',['After the full stop','At the very end'],'Fluffy and white describe the bunny, so they go just before it.'],
  ['Which word is a describing word?','sparkly',['unicorn','the'],'Sparkly tells you what something is like.']]});

/* ---------- nouns, verbs, adjectives, adverbs ---------- */
const WCL={'The fluffy cat slept.':['cat','slept'],'A tiny bird sang sweetly.':['bird','sang'],'The brave knight rode quickly.':['knight','rode'],'A shiny shell sparkled.':['shell','sparkled'],'The old dog barked loudly.':['dog','barked'],'A huge wave crashed.':['wave','crashed'],
 'The happy pony galloped.':['pony','galloped'],'The red kite flew high.':['kite','flew'],'The baby giggled happily.':['baby','giggled'],'The cold wind blew.':['wind','blew'],'The sleepy owl hooted softly.':['owl','hooted'],'The little frog jumped.':['frog','jumped']};
const ASK={noun:'A noun names a person, place, animal or thing. Try the in front of each word: which one makes sense?',verb:'A verb is a doing word. Ask: what happened?',adjective:'An adjective describes a noun. Find the noun, then ask: what is it like?',adverb:'An adverb tells you how something was done. Ask: how did it happen? Many adverbs end in ly.'};
const KIND=a=>/^(baby|knight)$/.test(a)?'a person':/^(cat|bird|dog|pony|owl|frog)$/.test(a)?'an animal':'a thing';
mk('Nouns, verbs, adjectives, adverbs',{
 i:['A noun names a person, place, animal or thing. A verb is a doing word. An adjective describes a noun. An adverb tells you how something is done.',
  b('Watch me: The tired horse walked slowly. Horse is the noun. Walked is the verb: it is what happened. Tired is the adjective: it tells you what the horse is like. Slowly is the adverb: it tells you how it walked.',V.table([['tired','adjective'],['horse','noun'],['walked','verb'],['slowly','adverb']]))],
 w:it=>{const cls=big(it).replace('Find the ',''),s=LN(it).split(' Which')[0],a=A(it),[nn,vb]=WCL[s]||['',''];
  const why={noun:`it names ${KIND(a)}, and the ${a} makes sense.`,verb:`it is what happened.`,adjective:`it tells you what the ${nn} is like.`,adverb:`it tells you how the ${nn} ${vb}.`}[cls];
  return[b(`Read the sentence. We need the ${cls}.`,q(esc(s))),b(ASK[cls]),rv(`${cap(a)} is the ${cls}: ${why}`,q(hl(s,a)))]},
 lo:{askHtml:ex=>`<div class="tv-big">${esc(LN(ex).split(' Which')[0])}</div><div style="font-size:24px">${esc(big(ex))}</div>`},
 cue:it=>ASK[big(it).replace('Find the ','')]||'Read the sentence. Ask what job each word does.',
 q:[['Which word is a verb in "The dog barked"?','barked',['dog','The'],'Barked is what the dog did, so it is the verb.'],
  ['What does an adverb tell you?','How something is done',['What a thing is called','Who is doing it'],'Quickly, softly, happily: an adverb tells you how.']]});

/* ---------- statement, question, command, exclamation ---------- */
mk('Statement, question, command or exclamation',{
 i:['There are four kinds of sentence. A statement tells you something. A question asks something. A command tells you to do something: it starts with a bossy verb. An exclamation starts with What or How, has a verb, and ends with an exclamation mark.',
  b('Watch me. Close the gate starts with the bossy verb close: a command. What a big wave that is starts with What and shows strong feeling: an exclamation.',lines(['<b>Close</b> the gate.','<b>What</b> a big wave that is<b>!</b>']))],
 w:it=>{const s=big(it),a=A(it),w0=s.split(/[ ,]/)[0];const why={question:/^How/.test(s)?'It starts with How, but it asks something and ends with a question mark, so it is a question.':'It asks something and ends with a question mark: it wants an answer.',
   command:`It starts with a bossy verb, ${w0.toLowerCase()}, and tells you to do something.`,exclamation:`It starts with ${w0}, has a verb, shows strong feeling and ends with an exclamation mark.`,statement:'It just tells you something, and ends with a full stop.'}[a];
  return[b('Look at the start and the end of the sentence.',q(esc(s))),
  b('Ask: does it tell you something? Does it ask something? Does it tell you to do something? Or does it start with What or How and show strong feeling?'),
  rv(`It's ${a==='exclamation'?'an':'a'} ${a}. ${why}`)]},
 cue:'Look at the first word and the end mark. Does it tell, ask, give an order, or show strong feeling?',
 q:[['What kind of sentence is "Feed the cat."?','command',['question','statement'],'It starts with a bossy verb, feed, and tells you to do something.'],
  ['Why is "How old are you?" a question, not an exclamation?','It asks something and ends with a question mark',['It starts with How','It is short'],'Some exclamations start with How too, but this one asks something and wants an answer.']]});

/* ---------- speech marks ---------- */
mk('Speech marks',{
 i:['Speech marks go round the words someone says. The comma, full stop, question mark or exclamation mark at the end of those words goes inside the speech marks too.',
  b('Watch me: "Time to go," said Dad. The words Dad says are Time to go. The comma that ends them is inside the speech marks.',q('<b>"</b>Time to go,<b>"</b> said Dad.')),
  b('When the speaker comes first, put a comma before the speech marks open: Gran asked, "Is it snowing?"',q('Gran asked<b>,</b> <b>"</b>Is it snowing?<b>"</b>'))],
 w:it=>{const r=A(it),m=r.match(/"([^"]+)"/)||['',''];const said=m[1].replace(/[,.!?]$/,''),end=m[1].slice(-1);const plain=r.replace(/"/g,'').replace(/[,.!?](?= )/g,'').replace(/\s+/g,' ');
  const endN=end===','?'comma':PUNC[end]||'mark';return[
  b('Here it is with no speech marks. Which words are actually said out loud?',q(esc(plain))),
  b('Speech marks go round those words. The mark that ends the spoken words goes inside the closing speech marks. If the speaker comes first, a comma goes before the speech marks open.'),
  rv(`${r} The spoken words are: ${said}. So the speech marks go round them, and the ${endN} goes inside.${r.indexOf('"')>0?' The comma before the speech marks comes straight after the speaker.':''}`,q(esc(r).replace(/"/g,'<b>"</b>')))]},
 cue:'Find the words that are said out loud. Speech marks go round them, with their end mark inside.',
 q:[['What goes inside the speech marks?','The words that are said, and their punctuation',['The name of the speaker','Only the first word'],'In "Come here," said Mum, the words Come here and the comma go inside.'],
  ['Where does the question mark go? Can I play asked Ben','Inside the speech marks, straight after play',['After asked','After Ben'],'The question mark belongs to the spoken words, so it goes inside: "Can I play?" asked Ben.']]});

/* ---------- new paragraph ---------- */
const paraSent=it=>[...String(it.scene||'').matchAll(/<span>\d+\. (.*?)<\/span>/g)].map(x=>x[1]);
const PCH=[[/^(The next \w+|That night|Three weeks later|When [^,]+|After school|One winter)/,'the time changes'],[/^At last/,'the time and the place change'],[/^Meanwhile/,'the place changes'],[/^On the moon/,'the place changes'],[/^(Owls also|Bees also)/,'the topic changes']];
mk('New paragraph',{
 i:['Start a new paragraph when the time, the place, or the topic changes.',
  b('Watch me. Sentence 3 starts with Later that evening: a time change. So the new paragraph starts at sentence 3.',lines(['1. Tom played in the snow.','2. He made a snowman.','3. <b>Later that evening</b>, he drank hot chocolate.']),{say:'Watch me. Tom played in the snow. He made a snowman. Later that evening, he drank hot chocolate. Sentence 3 starts with Later that evening: a time change. So the new paragraph starts at sentence 3.'})],
 w:it=>{const ss=paraSent(it),k=+it.ans,s=ss[k-1]||'';const m=PCH.find(p=>p[0].test(s));const opener=m?(s.match(m[0])||[''])[0]:'';return[
  b('Read each sentence. Look for a change of time, place or topic.',lines(ss.map((x,i)=>`${i+1}. ${esc(x)}`))),
  b('Look at how each sentence starts. Words like Later that evening or On Monday change the time. A new place, or a new thing to talk about, is a change too. Which sentence starts something new?'),
  rv(`Start at sentence ${k}: ${s} ${opener?`It starts with ${opener}: ${m[1]}.`:'Something new starts here.'} The sentences before it are about what came first.`,q(hl(s,opener||s)))]},
 lo:{askHtml:ex=>lines(paraSent(ex).map((x,i)=>`${i+1}. ${esc(x)}`))},
 cue:'Look at how each sentence starts. Where does the time, the place or the topic change?',
 q:[['When do you start a new paragraph?','When the time, place or topic changes',['After every sentence','When the page is full'],'A paragraph holds one time, place or idea. When that changes, a new paragraph starts.'],
  ['Which words often start a new paragraph?','The next morning',['and','because'],'A time change like The next morning starts a new paragraph.']]});

/* ---------- a or an ---------- */
const ANS={hour:'The h is silent, so hour starts with the vowel sound ow.','honest girl':'The h is silent, so honest starts with a vowel sound.',unicorn:'Unicorn starts with a you sound. That is not a vowel sound.',uniform:'Uniform starts with a you sound. That is not a vowel sound.','useful tool':'Useful starts with a you sound. That is not a vowel sound.',
 island:'The s is silent: island starts with the vowel sound eye.','ice cream':'Ice starts with the vowel sound eye.',house:'House starts with an h sound. That is not a vowel sound.'};
mk('a or an',{
 i:['Use an before a word that starts with a vowel sound. Use a before any other sound. Listen to the sound, not just the letter.',
  b('Watch me: an octopus (it starts with a vowel sound). A horse (it starts with an h sound). A unicycle (it starts with a you sound, which is not a vowel sound).',V.chips(['<b>an</b> octopus','<b>a</b> horse','<b>a</b> unicycle']))],
 w:it=>{const w=big(it).replace('…','').trim(),a=it.ans;return[b(`Say ${w} out loud. Listen to the very first sound.`),
  b('Is it a vowel sound, like the start of apple, egg, igloo, orange or up? Or is it another sound?'),
  rv(`${cap(a)} ${w}. ${ANS[w]||(a==='an'?`${cap(w)} starts with a vowel sound.`:`${cap(w)} starts with a sound that is not a vowel sound.`)} So it is ${a}.`,q(`<b>${a}</b> ${esc(w)}`))]},
 cue:'Say the word. Does it start with a vowel sound? Listen to the sound, not just the letter.',
 q:[['Why is it an hour?','The h is silent, so it starts with a vowel sound',['Hour starts with h','It is a time word'],'We go by the sound, not the letter.'],
  ['Why is it a unicorn, not an unicorn?','Unicorn starts with a you sound',['It is a magic animal','It starts with u'],'The u here says you, which is not a vowel sound.']]});

/* ---------- has and have ---------- */
const PRON={'The bird':'it','Mum':'she','The snow':'it','{KID}':'she'};
const PART=[['eaten','ate'],['seen','saw'],['written','wrote'],['flown','flew'],['gone','went'],['made','make']];
mk('Has and have (present perfect)',{
 i:['<b>Has</b> goes with he, she, it, or one person or thing (Mum, the dog). <b>Have</b> goes with I, you, we and they, even when I or you is just one person.',
  b('After has or have, use the verb form that fits: I have eaten (not ate), she has gone (not went), they have seen (not saw).',V.chips(['have <b>eaten</b>','has <b>gone</b>','have <b>seen</b>'])),
  b('Watch me: The cat … slept. You could say it instead of the cat, so has: The cat has slept.',q('The cat <b>has</b> slept.'),{say:'Watch me. The cat, gap, slept. You could say it instead of the cat, so has. The cat has slept.'})],
 w:it=>{const s=big(it),subj=s.split('…')[0].trim(),a=A(it),aux=a.split(' ')[0],vb=a.split(' ').slice(1).join(' ');const sl=/^(She|He|We|They|You)$/.test(subj)?subj.toLowerCase():subj;
  const ex=PART.filter(x=>x[0]!==vb).slice(0,2);const bad=others(it);return[
  b(`Who is it about? ${subj}.`,q(hl(s,subj))),
  b(`Which group is ${sl} in: he, she or it? Or I, you, we and they?`),
  ...(vb?[b(`Then check the verb after has or have. It must be the form that fits, like ${ex.map(x=>`${x[0]} (not ${x[1]})`).join(' and ')}.`)]:[]),
  rv(`${strip(it.right)} ${PRON[subj]?`You could say ${PRON[subj]} instead of ${subj.replace(/^The/,'the')}, so has.`:/^(I|you|we|they)$/i.test(subj)?`${subj} goes with have.`:`${subj} goes with has.`}${vb?` And ${vb} is the form that goes after ${aux}.`:''} Not ${bad.join(' or ')}.`,q(hl(strip(it.right),a)))]},
 cue:'Who is it about? Is that he, she or it, or I, you, we or they? Then check the verb form after the gap.',
 q:[['Which goes with I?','have',['has','having'],'I have, you have, we have, they have.'],
  ['Which is right?','He has eaten.',['He have eaten.','He has ate.'],'He takes has. And eaten, not ate, goes after has.']]});

/* ---------- headings ---------- */
mk('Headings',{
 i:['A heading tells you what the whole piece of writing is about. The best heading fits every sentence, not just one part.',
  b('Watch me: Hedgehogs sleep through the winter. In spring they wake up hungry and look for slugs and beetles. Beetles fits only one part. Foxes are not in it at all. Every sentence is about hedgehogs, so the best heading is Hedgehogs.',lines(['<b>Hedgehogs</b> ✓','Beetles: only one part','Foxes: not in it']))],
 w:it=>{const a=A(it),o=others(it),t=strip(it.scene).toLowerCase();const inT=x=>t.includes(x.toLowerCase().split(' ').pop().replace(/s$/,''));return[
  b('Read it. What is every sentence about?',q(esc(strip(it.scene)))),
  b('Now try each heading. Does it fit ALL of the writing? Or only one small part? Or is it about something the writing never talks about?'),
  rv(`The best heading is ${a}: every sentence is about that. ${o.map(x=>inT(x)?`${x} fits only one part.`:`${x} is not what the writing is about.`).join(' ')}`)]},
 lo:{askHtml:ex=>`<div style="font-size:24px">${esc(strip(ex.scene))}</div><div class="tv-big">Best heading?</div>`},
 cue:'What is every sentence about? The best heading fits all of it.',
 q:[['What does a heading do?','Tells you what the writing is about',['Lists the hard words','Says who wrote it'],'A heading sums up what the whole piece is about.'],
  ['Why is "Tadpoles" not the best heading for writing about a frog\'s whole life cycle?','It fits only one part of the writing',['It is too long','It has no capital letter'],'A heading must fit all of the writing, not just one part of it.']]});

/* ---------- fronted adverbials ---------- */
const FAK=f=>/^(Later|After|Before|Early|Once|All of a sudden|During)/.test(f)?'when':/^(In |Under|Across|At the)/.test(f)?'where':'how';
mk('Fronted adverbials',{
 i:['A fronted adverbial comes at the start of a sentence and tells you when, where or how. A comma goes straight after it.',
  b('Watch me: At the top of the hill, we ate our picnic. The main part, we ate our picnic, makes sense on its own. At the top of the hill comes in front and tells you where. So the comma goes after hill.',q('<b>At the top of the hill</b>, we ate our picnic.'))],
 w:it=>{const comma=big(it)==='Where does the comma go?';const s=comma?A(it):big(it);const f=s.split(', ')[0],m=s.slice(f.length+2).replace(/\.$/,'');
  return comma?[b('Read each sentence. Find the main part: the words that make sense on their own, saying who did what.',lines(T.choices(it).map(esc))),
   b('The comma goes straight after the fronted adverbial, just where the main part begins. Not in the middle of the adverbial, and not in the middle of the main part.'),
   rv(`${s} ${cap(m)} is the main part. ${f} comes in front and tells you ${FAK(f)}, so the comma goes straight after it.`,q(`<b>${esc(f)}</b>, ${esc(m)}.`))]
  :[b('Read the sentence. Find the main part: the words that make sense on their own, saying who did what.',q(esc(s))),
   b('Now look at the words in front of the main part. Do they tell you when, where or how? Take the whole group of words, not just the first word.'),
   rv(`${f} is the fronted adverbial. It comes in front of the main part, ${m}, and tells you ${FAK(f)}.`,q(`<b>${esc(f)}</b>, ${esc(m)}.`))]},
 cue:'Find the main part that makes sense on its own. The words in front of it are the fronted adverbial.',
 q:[['Where does the comma go with a fronted adverbial?','Straight after the fronted adverbial',['At the end','Before the first word'],'The comma separates the fronted adverbial from the main part: At the top of the hill, we ate our picnic.'],
  ['What does "Under the bridge" tell you?','where',['when','who'],'It tells you the place, so it tells you where.']]});

/* ---------- expanded noun phrases ---------- */
mk('Expanded noun phrases',{
 i:['An expanded noun phrase adds detail to a noun: describing words before it, extra information after it, or both.',
  b('Watch me: the cat becomes the sleepy black cat on the windowsill. Sleepy and black go before the noun cat. On the windowsill goes after it.',q('the <b>sleepy black</b> cat <b>on the windowsill</b>'))],
 w:it=>{const n=big(it),a=A(it),noun=n.split(' ').pop(),ws=a.split(' '),i=ws.indexOf(noun),bf=ws.slice(1,i).join(' '),af=ws.slice(i+1).join(' ');return[
  b(`The noun is ${noun}. Find it in each one.`,lines(T.choices(it).map(x=>hl(x,noun)))),
  b('Describing words go just before the noun. Extra detail goes after it, for example a group of words beginning in, on, near or with. Which one has every part in the right place?'),
  rv(`${cap(a)}: ${bf} before ${noun}, and ${af} after it. In the others, the describing words or the extra detail are in the wrong place.`,q(ws.map((x,j)=>j===i?esc(x):`<b>${esc(x)}</b>`).join(' ')))]},
 cue:'Find the noun. Describing words go before it; extra detail goes after it.',
 q:[['What makes a noun phrase expanded?','Extra detail before or after the noun',['It is in capitals','It has a full stop'],'In "the old wooden ship with torn sails", old and wooden come before ship and with torn sails comes after it: that extra detail expands it.'],
  ['Which is an expanded noun phrase?','the tiny blue butterfly',['the butterfly','a butterfly'],'Tiny and blue add detail before the noun butterfly.']]});

/* ---------- Standard English ---------- */
const SER={'We were late.':'We goes with were, not was.','I did my homework.':'Did is the past of do. Done needs have: I have done it.','They were playing.':'They goes with were, not was.','I saw the film.':'Saw is the past of see. Seen needs have: I have seen it.',
 'She did it.':'Did is the past of do. Done needs has: she has done it.','Those books are mine.':'Use those, not them, before a noun: those books.',"I haven't got any.":"One not is enough: haven't got any. Haven't got none says not twice.",'He was running.':'He goes with was, not were.',
 'We went home.':'Went is the past of go. Gone needs have: we have gone.','You were right.':'You goes with were, even for one person.','I ran home.':'Run changes to ran. Runned is not Standard English.','They have eaten.':'After have, use eaten: they have eaten. (They ate is fine without have.)','I wrote a letter.':'Write changes to wrote. Writ is not Standard English.'};
mk('Standard English',{
 i:['Standard English is the kind of English we use in school writing and when we speak formally. Some ways people talk at home, like we was, are not Standard English.',
  b('Watch me. The girls means more than one girl, so it takes were: The girls were singing. Done needs have, so without have it is did: I did my drawing.',lines(['<s>The girls was singing.</s> → The girls <b>were</b> singing.','<s>I done my drawing.</s> → I <b>did</b> my drawing.']))],
 w:it=>{const r=A(it),w=others(it)[0]||'';return[b('Read both. Find the words that are different.',V.table([[esc(r)],[esc(w)]])),
  b('Check who is doing it, and whether there is a have. Which one would you write in a school report?'),
  rv(`${r} ${SER[r]||'That is the Standard English way.'}`)]},
 cue:'Find the words that are different. Check who is doing it, and whether there is a have.',
 q:[['Which is Standard English?','I did it.',['I done it.','I does it.'],'Did is the past of do. Done needs have: I have done it.'],
  ['Which is Standard English?','They were playing.',['They was playing.','They be playing.'],'They goes with were.']]});

/* ---------- pronouns ---------- */
const diffW=(r,w)=>{const A0=r.split(' '),B0=w.split(' ');let i=0;while(i<A0.length&&A0[i]===B0[i])i++;let j=0;while(j<A0.length-i&&A0[A0.length-1-j]===B0[B0.length-1-j])j++;const c=x=>x.replace(/[.,!?]+$/,'');return[c(A0.slice(i,A0.length-j).join(' ')),c(B0.slice(i,B0.length-j).join(' '))]};
mk('Pronouns to avoid repeating',{
 i:['Instead of saying a name again, use a pronoun. For the one doing it: he, she, it, they. For the one it belongs to: his, her, its, their.',
  b("Watch me: Dad washed Dad's car. Dad's is said twice. The car belongs to Dad, so: Dad washed his car.",q("Dad washed <b>his</b> car."))],
 w:it=>{const r=A(it),w=big(it),[x,y]=diffW(r,w);return[b(`Which words are said twice? ${/ /.test(y)?`The words ${y} repeat`:`The word ${y} repeats`} what we have already said.`,q(hl(w,y))),
  b('Swap them for a pronoun. Is it the one doing it (he, she, it, they), or the one something belongs to (his, her, its, their, our)?'),
  rv(`${r} ${cap(x)} stands for ${y}. Saying ${y} again is clumsy, and them cannot do the action or go before a thing, so those do not fit.`,q(hl(r,x)))]},
 cue:'Which words are repeated? Swap them for a pronoun: the one doing it, or the one it belongs to.',
 q:[['Why use a pronoun?','So we do not repeat the same noun',['To make it longer','To add a capital letter'],'"Lily said she liked horses" sounds better than "Lily said Lily liked horses".'],
  ['Which pronoun replaces "the dog\'s"?','its',['it\'s','their'],'Its means belonging to it, with no apostrophe.']]});
})();
