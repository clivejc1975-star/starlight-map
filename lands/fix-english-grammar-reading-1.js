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
const countBeat=it=>{const ws=wordsOf(it),s=sent(it);return b(`Say it out loud. Count the words: ${ws.length}. One box for each word.`,boxes(ws,0),{say:`Say it: ${s} That is ${ws.length} words. One box for each word.`})};
const firstTap=it=>{const ws=wordsOf(it);return tap('Which word comes first? It has the capital letter.',ws[0],ws.slice(1),{no:'Which word starts with a capital letter?'})};
const restBeat=it=>{const ws=wordsOf(it);return b(`${ws[0]} goes in the first box. Then put each word in the next box. The full stop goes last.`,boxes(ws,1))};
const lastTap=it=>{const ws=wordsOf(it);return tap('Which word goes in the last box?',ws[ws.length-1],ws.slice(0,-1),{html:boxes(ws,1),no:'Say the sentence. Which word do you say last?'})};
/* a builder lesson: worked example, then a NEW sentence (named on screen) built with her, ending on a tap */
const buildLes=(intro,mid)=>ex=>{const out=intro.map(x=>typeof x==='string'?b(x):x);if(!ex||!ex.seq)return out;const ws=wordsOf(ex),s=sent(ex);
 out.push(b('Now you build a new sentence. Listen.',(picOf(ex)||'')+boxes(ws,0),{say:`Now you build a new sentence. Listen: ${s}`}),countBeat(ex),firstTap(ex),...(mid?mid(ex):[]),lastTap(ex));return out};

mk('Build a short sentence',{
 lesson:buildLes([
  'A sentence starts with a capital letter. It ends with a full stop.',
  b('Watch me build one: I can sit. Three words, so three boxes, then the full stop.',boxes(['I','can','sit'],0),{say:'Watch me build one. I can sit. Three words, so three boxes, then the full stop.'}),
  b('I has the capital letter. So I is first. Then can. Then sit.',V.chips(['<b>I</b>','can','sit','<b>.</b>']))]),
 w:it=>{const s=sent(it),ws=wordsOf(it);return[countBeat(it),firstTap(it),restBeat(it),rv(`${s} The words are in order. The full stop is last.`,q(esc(s)))]},
 cue:'Say it out loud. The capital letter goes first. The full stop goes last.',
 q:[['I can run. What goes at the end?','A full stop',['A capital letter','A comma'],'A sentence ends with a full stop.'],
  ['How does a sentence start?','With a capital letter',['With a full stop','With a small letter'],'The first word has a capital letter. Like in The dog is big.'],
  ['I can run. Which word do you say first?','I',['can','run'],'Say it out loud. You say I first. So I goes first.']]});

mk('Build a sentence about a picture',{
 lesson:buildLes([
  'Look at the picture. Say the sentence. Some words do not belong. Leave them out.',
  b('Watch me: a picture of a fish. The fish can swim. Four words, then a full stop.','<div style="font-size:60px">🐟</div>'+boxes(['The','fish','can','swim'],0),{say:'Watch me. A picture of a fish. The fish can swim. Four words, then a full stop.'}),
  b('The has a capital letter. So The is first. We do not say hat. So leave hat out.',V.chips(['<b>The</b>','fish','can','swim','<b>.</b>','<s>hat</s>']))],
  ex=>{const ws=wordsOf(ex),extra=(ex.tiles||[]).filter(t=>!ex.seq.includes(t));return extra.length?[tap('Which word is NOT in the sentence?',extra[0],ws.slice(1),{no:'Say the sentence again. Which word do you not say?'})]:[]}),
 w:it=>{const s=sent(it),ws=wordsOf(it),extra=(it.tiles||[]).filter(t=>!it.seq.includes(t));return[
  b('Look at the picture. What can you see?',picOf(it)||q('🖼️'),{say:'Look at the picture. What can you see?'}),countBeat(it),firstTap(it),
  ...(extra.length?[b(`Some words are not in the sentence: ${extra.join(' and ')}. Leave them out.`)]:[]),restBeat(it),
  rv(`${s} It matches the picture. The words are in order.`,q(esc(s)))]},
 cue:'Say the sentence first. Then build it. Leave out words you do not say.',
 q:[['The cat can sit. Which word goes first?','The',['cat','sit'],'Say it out loud. You say The first.'],
  ['Which word needs a capital letter?','The first word',['The last word','Every word'],'The first word has a capital letter. So do names.'],
  ['There is one word left over. What do you do?','Leave it out',['Put it last','Put it first'],'You did not say that word. So leave it out.']]});

mk('Build a longer sentence with because',{
 lesson:buildLes([
  'Because joins two parts: what happened, and why it happened.',
  b('Watch me: I put on my coat because it was windy.',V.chips(['I put on my coat','<b>because</b>','it was windy<b>.</b>']),{say:'Watch me. I put on my coat because it was windy.'}),
  b('What happened? I put on my coat. Why? It was windy. Because goes in the middle.',q('I put on my coat <b>because</b> it was windy<b>.</b>'))],
  ex=>[tap('Which word joins the two parts?','because',['but','or','and'],{no:'Which word gives a reason?'})]),
 w:it=>{const s=sent(it),[p1,p2]=s.replace(/\.$/,'').split(' because ');return[countBeat(it),firstTap(it),
  b('Find the two parts: what happened, and why it happened. The joining word goes between them.'),
  tap('Which word joins the two parts?','because',['but','or','and'],{no:'Which word gives a reason?'}),
  restBeat(it),
  rv(`${s} What happened? ${p1}. Why? ${cap(p2)}. Because joins them.`,q(hl(s,'because')))]},
 cue:'Say it out loud. What happened goes first, then because, then why. The full stop goes last.',
 q:[['I had a nap because I was tired. Why did I nap?','I was tired',['I was happy','I was hot'],'The word because tells you why.'],
  ['Which one is right?','I had a nap because I was tired.',['I had a nap because.','Because nap I tired was.'],'Because comes before the reason. The reason is: I was tired.']]});

/* ---------- capital letter and full stop ---------- */
mk('Capital letter and full stop',{
 i:['A sentence starts with a capital letter. It ends with a full stop.',
  b('The first one has a small t. The second has no full stop. The third is right.',lines(['<b>t</b>he fox is red. ✗','The fox is red ✗','<b>T</b>he fox is red<b>.</b> ✓']))],
 w:it=>{const r=A(it),o=T.choices(it);const nc=o.find(x=>x!==r&&x[0]!==x[0].toUpperCase()),ns=o.find(x=>x!==r&&!/[.]$/.test(x));return[
  b('Check two things in each one: the first letter, and the mark at the end.'),
  b('Look at the first letters. Which ones start with a capital letter?',lines(o.map(x=>`<b>${esc(x[0])}</b>${esc(x.slice(1))}`))),
  b('Now look at the ends. Which ones finish with a full stop?',lines(o.map(x=>/\.$/.test(x)?`${esc(x.slice(0,-1))}<b>.</b>`:`${esc(x)} <small>(no mark)</small>`))),
  rv(`${r} It has a capital letter. It has a full stop.`,q(`<b>${esc(r[0])}</b>${esc(r.slice(1,-1))}<b>.</b>`),{say:`${r} It has a capital letter. It has a full stop.`})]},
 lo:{ask:'So which one has both? You choose!'},
 cue:'Check each one: a capital letter at the start? A full stop at the end?',
 q:[['the sun is hot. What is wrong?','No capital letter',['No full stop','No words'],'A sentence starts with a capital letter. So write The.'],
  ['My hat is red What is missing?','A full stop',['A capital letter','A question mark'],'A sentence ends with a full stop.']]});

/* ---------- capitals for names and I ---------- */
const DAYM=/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)$/;
const PLACE=/^(London|Paris|Leeds|Wales|Spain|York)$/;
const capsOf=r=>{const ws=r.replace(/[.?!,]/g,'').split(' ');const rest=ws.slice(1);
 return{first:ws[0],days:rest.filter(x=>DAYM.test(x)),places:rest.filter(x=>PLACE.test(x)),people:rest.filter(x=>/^[A-Z]/.test(x)&&x!=='I'&&!DAYM.test(x)&&!PLACE.test(x)),hasI:rest.includes('I')}};
const capsSay=r=>{const c=capsOf(r);const p=[`First word: ${c.first}${c.first==='I'?' (and I is always a capital)':''}.`];
 if(c.people.length)p.push(`Name${c.people.length>1?'s':''}: ${c.people.join(', ')}.`);if(c.places.length)p.push(`Place: ${c.places.join(', ')}.`);if(c.days.length)p.push(`${/day$/.test(c.days[0])?'Day':'Month'}: ${c.days.join(', ')}.`);if(c.hasI)p.push('And the word I.');return p.join(' ')};
const boldCaps=r=>r.split(' ').map(x=>/^[A-Z]/.test(x)?`<b>${esc(x[0])}</b>${esc(x.slice(1))}`:esc(x)).join(' ');
mk('Capitals for names and I',{
 i:['The first word has a capital. Names have a capital. Days have a capital. I has a capital.',
  b('On is the first word. Tuesday is a day. Ella and York are names. They all have capitals.',q(boldCaps('On Tuesday Ella and I went to York.')))],
 w:it=>{const r=A(it);return[b('Look for the first word, names, days and the word I.'),
  b('Here it is with no capitals at all. Which words need a capital?',q(esc(r.toLowerCase()))),
  rv(`${r} ${capsSay(r)}`,q(boldCaps(r)))]},
 lo:{ask:'So which one has all the capitals right? You choose!'},
 cue:'Look for the first word, names, days and the word I.',
 q:[['Which one is right?','I live in Paris.',['I live in paris.','i live in Paris.'],'Paris is a place. Names of places have a capital letter.'],
  ['Which needs a capital letter?','the word I',['the word cat','the word and'],'The word I always has a capital letter.'],
  ['Which one is right?','Monday',['monday','monDay'],'Monday is a day. Days have a capital letter.']]});

/* ---------- full stop, question mark, exclamation mark ---------- */
const PUNC={'.':'full stop','?':'question mark','!':'exclamation mark'};
mk('Full stop, question mark, exclamation mark',{
 i:['A question asks. It needs a question mark. A big feeling needs an exclamation mark. Telling needs a full stop.',
  b('Can you hop? That asks. What a big wave! That is a big feeling. I like pears. That tells.',lines(['Can you hop<b>?</b>','What a big wave<b>!</b>','I like pears<b>.</b>']))],
 w:it=>{const s=big(it).replace('…','').trim(),a=it.ans;const ws=s.split(' ');
  const why=a==='?'?'It wants an answer: someone has to reply.':a==='!'?`It has a big feeling. It does not ask. It is about ${/^How/.test(s)?'how '+ws[1]+' someone is':/^What an? /.test(s)?'the '+s.replace(/^What an? /,''):'something'}.`:'It does not ask. It has no big feeling. It just tells you.';
  return[b('Read it out loud. Does it ask? Does it tell? Or is it a big feeling?',q(esc(s)+' …')),
  b(`It starts with ${ws.slice(0,2).join(' ')}. Read to the end. Does it want an answer?`),
  rv(`${s}${a} ${why} So it needs ${a==='!'?'an':'a'} ${PUNC[a]}.`,q(esc(s)+`<b>${a}</b>`),{say:`${s}. ${why} So it needs ${a==='!'?'an':'a'} ${PUNC[a]}.`})]},
 cue:'Is it asking, telling, or showing surprise or strong feeling?',
 q:[['Why does "Where is my hat" need a question mark?','It is asking something',['It is short','It is about a hat'],'Where is my hat? That asks. So it has a question mark.'],
  ['Which one ends with an exclamation mark?','What a lovely day',['I had a picnic','Can you swim'],'What a lovely day! That is a big feeling. So it has an exclamation mark.']]});

/* ---------- join with and ---------- */
mk('Join with and',{
 i:['We can join two sentences with the word and.',
  b('I like jam. I like ham. Put in and: I like jam and I like ham.',q('I like jam <b>and</b> I like ham<b>.</b>'),{say:'I like jam. I like ham. Put in and. I like jam and I like ham.'}),
  b('We can make it short: I like jam and ham.',q('I like jam <b>and</b> ham<b>.</b>'))],
 w:it=>{const l=LN(it).replace(' Which joins them with and?',''),i=l.indexOf('. ')+1,s1=l.slice(0,i),s2=l.slice(i+1),r=A(it),w=others(it)[0]||'';
  const nw=x=>x.split(/\s+/).filter(Boolean).length,short=nw(r)<nw(s1)+nw(s2);const ra=r.split(' and ')[1]||'',wa=w.split(/ and /i)[1]||'',r0=ra.split(' ')[0],w0=wa.split(' ')[0];
  const f=[];if(/\. and/i.test(w))f.push('a full stop too soon');if(!/\.$/.test(w))f.push('no full stop');if(/^[A-Z]/.test(ra)&&/^[a-z]/.test(wa))f.push(`a small letter on ${r0}`);if(/^[a-z]/.test(ra)&&/^[A-Z]/.test(wa)&&w0!=='I')f.push(`a capital letter by mistake: ${w0}`);
  return[b('Two sentences.',V.chips([esc(s1),esc(s2)])),
  b('Take out the middle full stop. Put in and. Only names and I keep a capital.'),
  b('Look at the middle. Is there a full stop? There should be just one, at the end.'),
  rv(`${r} It has one full stop at the end.${f.length?` The other one has ${f.join('. It has ')}.`:''}`,q(hl(r,' and ')))]},
 lo:{askHtml:ex=>`<div class="tv-big">${esc(LN(ex).replace(' Which joins them with and?',''))}</div>`},
 cue:'One sentence needs one full stop, at the very end. Check the middle, the end and the capitals.',
 q:[['We join two sentences with and. How many full stops do we need?','1',['2','0'],'It is one sentence now. So it has one full stop, at the end.'],
  ['Which is right?','We ran and jumped.',['We ran. and jumped.','We ran and. jumped'],'There is one full stop, at the end.']]});

/* ---------- joining words (gap fill) ---------- */
const MEAN={because:'tells you why',or:'gives a choice',but:'shows a change',when:'tells you the time',if:'means one thing needs the other',that:'tells you what someone thinks or says',
 before:'tells you it happens earlier',after:'tells you it happens later',while:'means at the same time',so:'tells you what happened as a result'};
const gapWalk=ask=>it=>{const a=A(it),o=others(it),r=strip(it.right);const soThat=a==='that'&&/\bso \w+ …/.test(big(it));return[
 b('Read the two parts on each side of the gap.',q(esc(big(it)))),
 b(ask),
 rv(`${r} ${cap(a)} ${soThat?'tells you what happened next':MEAN[a]}. So ${a} fits.`,q(hl(r,a)))]};
mk('Joining words: but, or, because, when',{
 i:['<b>Because</b> tells you why. <b>But</b> shows a change. <b>Or</b> gives a choice. <b>When</b> tells you the time.',
  b('I had a bath … I was muddy. Muddy is the reason. So the word is because.',q('I had a bath <b>because</b> I was muddy.'),{say:'I had a bath, gap, I was muddy. Muddy is the reason. So the word is because.'})],
 w:gapWalk('Look at the second part. Is it a reason? A choice? A change? A time?'),
 cue:'Read it with the gap. Is the second part a reason? A choice? A change? A time?',
 q:[['Which word gives a choice?','or',['because','when'],'Milk or juice? Or gives you a choice between two things.'],
  ['Which word gives a reason?','because',['or','but'],'Because tells you why: I had a bath because I was muddy. Being muddy is the reason.']]});
mk('Joining words: if and that',{
 i:['You can go out <b>if</b> the rain stops. I think <b>that</b> it will snow.',
  b('That can come after so: I was so hungry that I ate two buns.',q('I was so hungry <b>that</b> I ate two buns.')),
  b('We can fly the kite … it is windy. No wind, no kite. So the word is if.',q('We can fly the kite <b>if</b> it is windy.'),{say:'We can fly the kite, gap, it is windy. No wind, no kite. So the word is if.'})],
 w:gapWalk('Does one thing need the other? Then use if. Does it tell us what someone thinks or says? Then it is the other word.'),
 cue:'Does one thing only happen when another does? Or is it what someone knows, says, thinks or hopes?',
 q:[['Which word fits: You can swim … you wear armbands.','if',['that','but'],'You can only swim when you wear armbands, so if.'],
  ['I think … it will snow. Which word fits?','that',['or','but'],'After think, know or say, we use that.'],
  ['You can play if you finish. When can you play?','When you finish',['Now','Never'],'First you finish. Then you can play.']]});
mk('Time and cause words: before, after, while, so',{
 i:['<b>Before</b> and <b>after</b> tell you the order. <b>While</b> means at the same time. <b>So</b> tells you what happened as a result. <b>Because</b> gives the reason.',
  b('Watch me: It was snowing, … we built a snowman. First came the snow. Then came the snowman. So the word is so.',q('It was snowing, <b>so</b> we built a snowman.'),{say:'Watch me. It was snowing, gap, we built a snowman. First came the snow. Then came the snowman. So the word is so.'})],
 w:gapWalk('Ask: is it about the order, which came first? Two things at the same time? A result? Or a reason?'),
 cue:'Read it with the gap. Is it about the order, the same time, a result, or a reason?',
 q:[['Which word means at the same time?','while',['so','before'],'Dad read while I played: both things happened at once.'],
  ['Which word tells you a result?','so',['while','after'],'It was sunny, so we went to the beach: going to the beach was the result.']]});

/* ---------- past tense ---------- */
mk('Past tense',{
 i:['Yesterday means it has already happened. So the doing word changes.',
  b('Most words add ed: play, played. Some change: run, ran. Some change y to i: carry, carried.',V.chips(['play → play<b>ed</b>','run → <b>ran</b>','carry → carr<b>ied</b>'])),
  b('Yesterday I … in the garden. The word is play. Add ed: played.',q('<b>Yesterday</b> I play<b>ed</b> in the garden.'),{say:'Yesterday I, gap, in the garden. The word is play. Add ed. Played.'})],
 w:it=>{const s=big(it),a=A(it),o=others(it),base=o.slice().sort((x,y)=>x.length-y.length)[0]||'';const tc=(s.match(/^(Yesterday|Last \w+|This morning|On \w+)/)||[s.split(' ').slice(0,2).join(' ')])[0];
  const yi=a===base.slice(0,-1)+'ied',regular=a===base+'ed'||a===base+'d'||yi;const bad=o.find(x=>x!==base)||'';
  const badWhy=/ing$/.test(bad)?`${cap(bad)} would need was: was ${bad}.`:yi?`${cap(bad)} is not right. Change y to i first.`:`${cap(bad)} is not right. The word ${base} ${regular?'adds ed':'changes'}.`;
  return[b(`Find the time clue: ${tc}. It already happened.`,q(hl(s,tc))),
  b(`It has already happened. How does ${base} change?`),
  rv(`${strip(it.right)} ${yi?`${cap(base)} ends in y. Change y to i. Then add ed: ${a}.`:regular?`Add ed to ${base}: ${a}.`:`${cap(base)} changes. It becomes ${a}.`} ${badWhy}`,q(hl(strip(it.right),a)))]},
 cue:'Find the time clue. Does the verb add ed, or does it change?',
 q:[['Yesterday I … to the park. Which word fits?','went',['go','goed'],'Go changes to went.'],
  ['Yesterday I went to the park. Which word tells you when?','Yesterday',['I','park'],'Yesterday tells you when. It has already happened.']]});

/* ---------- is running, was running ---------- */
const NOWW=/^(Look|Listen|Shh|Hurry up)$/;
mk('Is running, was running',{
 i:['<b>Am</b>, <b>is</b> and <b>are</b> say it is happening now: I am, she is, they are. <b>Was</b> and <b>were</b> say it was happening before: he was, we were. Then add ing.',
  b('Look! The cat … (jump). It is happening now. There is one cat. So: is jumping.',q('Look! The cat <b>is jumping</b>.'),{say:'Look! The cat, gap. It is happening now. There is one cat. So, is jumping.'}),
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
 i:['Put a comma between the things in a list. Put and before the last thing. No comma there.',
  b('I packed a towel, a spade and a bucket. Put a comma after towel. Put and before bucket.',q('I packed a towel<b>,</b> a spade <b>and</b> a bucket.'))],
 w:it=>{const r=A(it),{pre,items}=listOf(r),n=items.length;return[
  b(pre?`The list starts after ${pre}. No comma there.`:'Find the list. Here it comes first in the sentence.'),
  b(`There are ${n} things in the list. The last two have and. The others have a comma.`),
  rv(`${r} ${n-2===1?'One comma':(n-2)+' commas'}. Then and before ${items[n-1]}.`,q(esc(r).replace(/,/g,'<b>,</b>').replace(' and ',' <b>and</b> ')))]},
 cue:'Put a comma between the things. The last two have and.',
 q:[['Is there a comma before and in a list?','No, and does the job',['Yes, always','Only in long lists'],'Red, pink and purple. The word and joins the last two. So no comma there.'],
  ['eggs milk and flour. How many commas do we need?','1',['2','3'],'Put one comma after eggs. Then and before flour.'],
  ['I saw a cow, a pig and a hen. What is first in the list?','a cow',['a pig','I'],'The list is a cow, a pig and a hen.']]});

/* ---------- whose is it ---------- */
const ownOf=r=>{const i=r.indexOf("'s");return[r.slice(0,i),r.slice(i+3)]};
mk("Whose is it? (the cat's bowl)",{
 i:["Who does it belong to? Write the name. Then an apostrophe and s.",
  b("Watch me: the lead belongs to the puppy. The owner is the puppy, then apostrophe s, then lead: the puppy's lead.",V.chips(['the puppy',"<b>'s</b>",'lead'])),
  b("An apostrophe is up high. A comma is down low.",q("puppy<b>'</b>s ✓ &nbsp; puppy<b>,</b>s ✗"),{say:'An apostrophe is up high. A comma is down low.'})],
 w:it=>{const r=A(it),[own,th]=ownOf(r);return[
  b(`Who is the owner? ${cap(own)}. What belongs to ${own}? The ${th}.`),
  b('Look at the little mark. Is it up high? Is it down low? Or is there no mark?',V.chips([esc(own),'?',esc(th)])),
  rv(`${cap(r)}. ${own}, then apostrophe s, then ${th}.`,q(esc(r).replace("'s","<b>'s</b>")))]},
 lo:{askHtml:ex=>{const [o,t]=ownOf(A(ex));return `<div class="tv-big">The ${esc(t)} belongs to ${esc(o)}.</div>`}},
 cue:'Owner, then an apostrophe and s, then the thing. Look for the apostrophe up high, not a comma.',
 q:[["What does the apostrophe in the dog's ball show?",'The ball belongs to the dog',['There are lots of dogs','A letter is missing'],"The apostrophe and s show the ball belongs to the dog."],
  ["Which is right?","Ella's pen",['Ellas pen',"Ella,s pen"],"Apostrophe and s show the pen belongs to Ella. A comma is the wrong mark."]]});

/* ---------- describing words (builder) ---------- */
const phraseCount=it=>{const ws=it.seq;return b(`Say it out loud. Count the words: ${ws.length}.`,boxes(ws,0,false),{say:`Say it: ${ws.join(' ')}. That is ${ws.length} words.`})};
mk('Describing words',{
 lesson:ex=>{const out=[b('Some words tell you what a thing is like. They go before the thing: a tall green tree.'),
   b('A tall green tree. Tree is the thing. So tree goes last.',V.chips(['a','<b>tall</b>','<b>green</b>','tree']))];
  if(!ex||!ex.seq)return out;const ws=ex.seq,n=ws[ws.length-1];
  out.push(b('Now you build a new one. Listen.',(picOf(ex)||'')+boxes(ws,0,false),{say:`Now you build a new one. Listen: ${ws.join(' ')}.`}),phraseCount(ex),
   tap('What is the thing? It goes last.',n,ws.slice(0,-1),{no:'Which word names the thing in the picture?'}),
   tap('Which word goes first?',ws[0],ws.slice(1),{html:boxes(ws,0,false),no:'Say it again. Which word do you say first?'}));return out},
 w:it=>{const ws=it.seq,n=ws[ws.length-1],adj=ws.slice(1,-1);return[phraseCount(it),
  tap('What is the thing? It goes last.',n,ws.slice(0,-1),{no:'Which word names the thing?'}),
  b(`${cap(ws[0])} goes first. Next come the describing words, in the order you say them. The thing goes last.`,boxes(ws,1,false)),
  rv(`${cap(ws.join(' '))}. ${cap(n)} is the thing. So it goes last.`,q(ws.map((x,i)=>i>0&&i<ws.length-1?`<b>${esc(x)}</b>`:esc(x)).join(' ')))]},
 cue:'Find the thing: it goes last. The describing words go just before it.',
 q:[['In "a fluffy white bunny", where do fluffy and white go?','Before bunny, the thing they describe',['After the full stop','At the very end'],'Fluffy and white tell you about the bunny. So bunny goes last.'],
  ['Which word is a describing word?','sparkly',['unicorn','the'],'Sparkly tells you what something is like.']]});

/* ---------- nouns, verbs, adjectives, adverbs ---------- */
const WCL={'The fluffy cat slept.':['cat','slept'],'A tiny bird sang sweetly.':['bird','sang'],'The brave knight rode quickly.':['knight','rode'],'A shiny shell sparkled.':['shell','sparkled'],'The old dog barked loudly.':['dog','barked'],'A huge wave crashed.':['wave','crashed'],
 'The happy pony galloped.':['pony','galloped'],'The red kite flew high.':['kite','flew'],'The baby giggled happily.':['baby','giggled'],'The cold wind blew.':['wind','blew'],'The sleepy owl hooted softly.':['owl','hooted'],'The little frog jumped.':['frog','jumped']};
const ASK={noun:'A noun names a person, place, animal or thing. Try the in front of each word: which one makes sense?',verb:'A verb is a doing word. Ask: what happened?',adjective:'An adjective describes a noun. Find the noun, then ask: what is it like?',adverb:'An adverb tells you how something was done. Ask: how did it happen? Many adverbs end in ly.'};
const KIND=a=>/^(baby|knight)$/.test(a)?'a person':/^(cat|bird|dog|pony|owl|frog)$/.test(a)?'an animal':'a thing';
mk('Nouns, verbs, adjectives, adverbs',{
 i:['A noun is a thing. A verb is a doing word. An adjective tells what it is like. An adverb tells how.',
  b('The tired horse walked slowly. Horse is the noun. Walked is the verb. Tired is the adjective. Slowly is the adverb.',V.table([['tired','adjective'],['horse','noun'],['walked','verb'],['slowly','adverb']]))],
 w:it=>{const cls=big(it).replace('Find the ',''),s=LN(it).split(' Which')[0],a=A(it),[nn,vb]=WCL[s]||['',''];
  const why={noun:`it names ${KIND(a)}, and the ${a} makes sense.`,verb:`it is what happened.`,adjective:`it tells you what the ${nn} is like.`,adverb:`it tells you how the ${nn} ${vb}.`}[cls];
  return[b(`Read the sentence. We need the ${cls}.`,q(esc(s))),b(ASK[cls]),rv(`${cap(a)} is the ${cls}: ${why}`,q(hl(s,a)))]},
 lo:{askHtml:ex=>`<div class="tv-big">${esc(LN(ex).split(' Which')[0])}</div><div style="font-size:24px">${esc(big(ex))}</div>`},
 cue:it=>ASK[big(it).replace('Find the ','')]||'Read the sentence. Ask what job each word does.',
 q:[['Which word is a verb in "The dog barked"?','barked',['dog','The'],'Barked is what the dog did, so it is the verb.'],
  ['What does an adverb tell you?','How something is done',['What a thing is called','Who is doing it'],'Quickly, softly, happily: an adverb tells you how.']]});

/* ---------- statement, question, command, exclamation ---------- */
mk('Statement, question, command or exclamation',{
 i:['A statement tells. A question asks. A command says do it. An exclamation starts with What or How.',
  b('Close the gate. That says do it. So it is a command. What a big wave that is! That is an exclamation.',lines(['<b>Close</b> the gate.','<b>What</b> a big wave that is<b>!</b>']))],
 w:it=>{const s=big(it),a=A(it),w0=s.split(/[ ,]/)[0];const why={question:/^How/.test(s)?'It starts with How. But it asks. So it is a question.':'It asks something and ends with a question mark: it wants an answer.',
   command:`It starts with ${w0.toLowerCase()}. It tells you to do it.`,exclamation:`It starts with ${w0}. It is a big feeling. It ends with an exclamation mark.`,statement:'It just tells you something, and ends with a full stop.'}[a];
  return[b('Look at the start and the end of the sentence.',q(esc(s))),
  b('Does it tell? Does it ask? Does it say do it? Or is it a big feeling?'),
  rv(`It's ${a==='exclamation'?'an':'a'} ${a}. ${why}`)]},
 cue:'Look at the first word and the end mark. Does it tell, ask, give an order, or show strong feeling?',
 q:[['Feed the cat. What kind of sentence is it?','command',['question','statement'],'It tells you to do it. So it is a command.'],
  ['How old are you? What kind of sentence is it?','question',['exclamation','command'],'It asks. It wants an answer. So it is a question.']]});

/* ---------- speech marks ---------- */
mk('Speech marks',{
 i:['Speech marks go round the words someone says. Look at the end of those words. The comma or full stop goes inside the speech marks too.',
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
  rv(`${cap(a)} ${w}. ${ANS[w]||(a==='an'?`${cap(w)} starts with a vowel sound.`:`${cap(w)} does not start with a vowel sound.`)} So it is ${a}.`,q(`<b>${a}</b> ${esc(w)}`))]},
 cue:'Say the word. Does it start with a vowel sound? Listen to the sound, not just the letter.',
 q:[['Why is it an hour?','The h is silent',['Hour starts with h','It is a time word'],'You hear a vowel sound first. We go by the sound, not the letter.'],
  ['Why is it a unicorn, not an unicorn?','Unicorn starts with a you sound',['It is a magic animal','It starts with u'],'The u says you. That is not a vowel sound.']]});

/* ---------- has and have ---------- */
const PRON={'The bird':'it','Mum':'she','The snow':'it','{KID}':'she'};
const PART=[['eaten','ate'],['seen','saw'],['written','wrote'],['flown','flew'],['gone','went'],['made','make']];
mk('Has and have (present perfect)',{
 i:['<b>Has</b> goes with he, she and it, or one person like Mum. <b>Have</b> goes with I, you, we and they.',
  b('After has or have, use the verb that fits. I have eaten, not ate. She has gone, not went. They have seen, not saw.',V.chips(['have <b>eaten</b>','has <b>gone</b>','have <b>seen</b>'])),
  b('Watch me: The cat … slept. You could say it instead of the cat, so has: The cat has slept.',q('The cat <b>has</b> slept.'),{say:'Watch me. The cat, gap, slept. You could say it instead of the cat, so has. The cat has slept.'})],
 w:it=>{const s=big(it),subj=s.split('…')[0].trim(),a=A(it),aux=a.split(' ')[0],vb=a.split(' ').slice(1).join(' ');const sl=/^(She|He|We|They|You)$/.test(subj)?subj.toLowerCase():subj;
  const ex=PART.filter(x=>x[0]!==vb).slice(0,2);const bad=others(it);return[
  b(`Who is it about? ${subj}.`,q(hl(s,subj))),
  b(`Which group is ${sl} in: he, she or it? Or I, you, we and they?`),
  ...(vb?[b(`Then check the verb after has or have. Pick the one that fits, like ${ex.map(x=>`${x[0]} (not ${x[1]})`).join(' and ')}.`)]:[]),
  rv(`${strip(it.right)} ${PRON[subj]?`You could say ${PRON[subj]} instead of ${subj.replace(/^The/,'the')}, so has.`:/^(I|you|we|they)$/i.test(subj)?`${subj} goes with have.`:`${subj} goes with has.`}${vb?` And ${vb} is the form that goes after ${aux}.`:''} Not ${bad.join(' or ')}.`,q(hl(strip(it.right),a)))]},
 cue:'Who is it about? Is that he, she or it, or I, you, we or they? Then check the verb form after the gap.',
 q:[['Which goes with I?','have',['has','having'],'I have, you have, we have, they have.'],
  ['Which is right?','He has eaten.',['He have eaten.','He has ate.'],'He takes has. And eaten, not ate, goes after has.']]});

/* ---------- headings ---------- */
mk('Headings',{
 i:['A heading tells you what the whole piece of writing is about. The best heading fits every sentence, not just one part.',
  b('Watch me: Hedgehogs sleep through the winter. In spring they wake up. They look for beetles. Beetles fits only one part. Every sentence is about hedgehogs. So the best heading is Hedgehogs.',lines(['<b>Hedgehogs</b> ✓','Beetles: only one part','Foxes: not in it']))],
 w:it=>{const a=A(it),o=others(it),t=strip(it.scene).toLowerCase();const inT=x=>t.includes(x.toLowerCase().split(' ').pop().replace(/s$/,''));return[
  b('Read it. What is every sentence about?',q(esc(strip(it.scene)))),
  b('Now try each heading. Does it fit ALL of the writing? Or only one small part? Or is it about something the writing never talks about?'),
  rv(`The best heading is ${a}: every sentence is about that. ${o.map(x=>inT(x)?`${x} fits only one part.`:`${x} is not what the writing is about.`).join(' ')}`)]},
 lo:{askHtml:ex=>`<div style="font-size:24px">${esc(strip(ex.scene))}</div><div class="tv-big">Best heading?</div>`},
 cue:'What is every sentence about? The best heading fits all of it.',
 q:[['What does a heading do?','Tells you what the writing is about',['Lists the hard words','Says who wrote it'],'A heading sums up what the whole piece is about.'],
  ['Some writing is about a frog\'s whole life. Why is "Tadpoles" not the best heading?','It fits only one part of the writing',['It is too long','It has no capital letter'],'A heading must fit all of the writing, not just one part of it.']]});

/* ---------- fronted adverbials ---------- */
const FAK=f=>/^(Later|After|Before|Early|Once|All of a sudden|During)/.test(f)?'when':/^(In |Under|Across|At the)/.test(f)?'where':'how';
mk('Fronted adverbials',{
 i:['A fronted adverbial comes at the start of a sentence. It tells you when, where or how. A comma goes straight after it.',
  b('Watch me. At the top of the hill, we ate our picnic. "We ate our picnic" makes sense on its own. "At the top of the hill" tells you where. So the comma goes after hill.',q('<b>At the top of the hill</b>, we ate our picnic.'))],
 w:it=>{const comma=big(it)==='Where does the comma go?';const s=comma?A(it):big(it);const f=s.split(', ')[0],m=s.slice(f.length+2).replace(/\.$/,'');
  return comma?[b('Read each sentence. Find the main part: the words that make sense on their own, saying who did what.',lines(T.choices(it).map(esc))),
   b('The comma goes straight after the fronted adverbial, just where the main part begins. Not in the middle of the adverbial, and not in the middle of the main part.'),
   rv(`${s} ${cap(m)} is the main part. ${f} tells you ${FAK(f)}. So the comma goes straight after it.`,q(`<b>${esc(f)}</b>, ${esc(m)}.`))]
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
  b('Describing words go just before the noun. Extra detail goes after it, starting with a word like in, on, near or with. Which one has every part in the right place?'),
  rv(`${cap(a)}: ${bf} before ${noun}, and ${af} after it. In the others, the describing words or the extra detail are in the wrong place.`,q(ws.map((x,j)=>j===i?esc(x):`<b>${esc(x)}</b>`).join(' ')))]},
 cue:'Find the noun. Describing words go before it; extra detail goes after it.',
 q:[['What makes a noun phrase expanded?','Extra detail before or after the noun',['It is in capitals','It has a full stop'],'Look at "the old wooden ship with torn sails". Old and wooden come before ship. With torn sails comes after it.'],
  ['Which is an expanded noun phrase?','the tiny blue butterfly',['the butterfly','a butterfly'],'Tiny and blue add detail before the noun butterfly.']]});

/* ---------- Standard English ---------- */
const SER={'We were late.':'We goes with were, not was.','I did my homework.':'Did is the past of do. Done needs have: I have done it.','They were playing.':'They goes with were, not was.','I saw the film.':'Saw is the past of see. Seen needs have: I have seen it.',
 'She did it.':'Did is the past of do. Done needs has: she has done it.','Those books are mine.':'Use those, not them, before a noun: those books.',"I haven't got any.":"One not is enough: haven't got any. Haven't got none says not twice.",'He was running.':'He goes with was, not were.',
 'We went home.':'Went is the past of go. Gone needs have: we have gone.','You were right.':'You goes with were, even for one person.','I ran home.':'Run changes to ran. Runned is not Standard English.','They have eaten.':'After have, use eaten: they have eaten. (They ate is fine without have.)','I wrote a letter.':'Write changes to wrote. Writ is not Standard English.'};
mk('Standard English',{
 i:['Standard English is the kind we use in school writing. Some ways people talk at home, like we was, are not Standard English.',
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
  b('Swap them for a pronoun. Who is doing it? Use he, she, it or they. Who does it belong to? Use his, her, its, their or our.'),
  rv(`${r} ${cap(x)} stands for ${y}. Saying ${y} again is clumsy. Them does not fit here.`,q(hl(r,x)))]},
 cue:'Which words are repeated? Swap them for a pronoun: the one doing it, or the one it belongs to.',
 q:[['Why use a pronoun?','So we do not repeat the same noun',['To make it longer','To add a capital letter'],'"Lily said she liked horses" sounds better than "Lily said Lily liked horses".'],
  ['Which pronoun replaces "the dog\'s"?','its',['it\'s','their'],'Its means belonging to it, with no apostrophe.']]});
})();
