/* ---------- RAINBOW ROAD, part 3 (7 Dec 2026, reading thread)
   1. (Sounding out a tapped word is owned by the phonics thread: PHA.word and its W list in core/phonics.js.)
   2. Four more Year 1 decodable books and five more Year 2 books (Year 2 had only five). APPEND ONLY: STORY is index-keyed.
   3. Shelf shows books in year order (display only), with three re-read dots per book (Little Wandle reads each book three times).
   4. Grown-ups page: a read-aloud fluency check (the app cannot hear her, so a grown-up listens and taps any word she misreads). */
/* ---------- 2. books ---------- */
{const at=id=>{const i=RSTG.findIndex(x=>x.id===id);if(i<0)throw new Error('read-more: no stage '+id);return i};
 const lastOf=yr=>{let k=null;STORY.forEach((b,i)=>{if((b.yr||RSTG[b.after].yr)===yr)k=i});return k};
 let prev=lastOf('Year 1');const tw3=at('tw3');
 const Y1=[
 {t:'Pip and Rex Make a Cake',p:[
  ['Pip and Rex made a cake for Gran.','🦄🦖🎂','Who was the cake for?',['Gran','Rex','the queen'],'retrieve'],
  ['They put in jam, cream and a big ripe plum.','🍓🥛🍒','What did they put in the cake?',['jam, cream and a plum','mud and sticks','fish and chips'],'retrieve'],
  ['Rex was in a rush. He did not wait for it to bake.','🦖⏰','What do you think will happen to the cake?',['it will be flat and runny','it will fly away','it will sing a song'],'predict'],
  ['The cake was flat and runny. Rex felt sad.','🎂💧😢','Why was the cake flat?',['Rex did not wait for it to bake','Gran sat on it','it was too big'],'infer'],
  ['Pip and Rex made a new cake, and this time they did wait.','🦄🦖⏳','What did Pip and Rex learn?',['to wait for a cake to bake','to eat fast','to hide cakes'],'theme'],
  ['Gran said it was the best cake she had ever had.','👵🎂😋','Did Gran like the cake?',true]]},
 {t:'Pip at the Beach',p:[
  ['Pip and Mum went to the beach on a hot day.','🦄🏖️☀️','Where did Pip go?',['the beach','the shop','the zoo'],'retrieve'],
  ['Pip dug a deep pit in the sand and made a moat.','🦄🏝️','What did Pip make?',['a moat','a cake','a kite'],'retrieve'],
  ['Then the waves came up the beach. Swish, swish!','🌊🌊','What do you think the waves will do to the moat?',['fill it with sea','turn it pink','eat it up'],'predict'],
  ['The moat filled up with the sea.','🌊🏝️','What filled the moat?',['the sea','milk','rain'],'retrieve'],
  ['Pip got a pail and made a big sand tower.','🏖️🏰','What did Pip do first?',['dug a pit','made a tower','went home'],'sequence'],
  ['At the end of the day, the tide took the tower. "That was fun!" said Pip.','🌅🌊','Was Pip cross at the end?',false,'infer']]},
 {t:'Jay and the Lost Puppy',p:[
  ['Jay found a little puppy in the park.','👧🐶🌳','Where did Jay find the puppy?',['in the park','in a box','at school'],'retrieve'],
  ['The puppy had no collar, and it was cold and wet.','🐶🌧️','How do you think the puppy felt?',['cold and scared','hot and happy','sleepy and full'],'infer'],
  ['Jay put the puppy in her coat to keep it snug.','👧🧥🐶','Why did Jay put it in her coat?',['to keep it snug','to hide it from Mum','to make it sing'],'infer'],
  ['Jay and Dad put up a note: Found! A brown puppy.','📝🐶','What do you think will happen next?',['the owner will see the note','the puppy will fly','the note will shout'],'predict'],
  ['Then a girl came running up. "Pepper! You are safe!"','👧🏃🐶','What was the puppy called?',['Pepper','Jay','Spot'],'retrieve'],
  ['The girl gave Jay a hug and a big thank you.','🤗💛','What is this story about?',['helping someone who is lost','winning a race','a birthday party'],'theme']]},
 {t:'Hoot the Night Owl',p:[
  ['Hoot the owl woke up at night.','🦉🌙','When did Hoot wake up?',['at night','at lunch','at ten in the morning'],'retrieve'],
  ['The moon was bright and the night sky was clear.','🌕✨','What was in the sky?',['a bright moon','a hot sun','a rainbow'],'retrieve'],
  ['Hoot flew over the wood to look for food.','🦉🌲🌲','Why did Hoot fly over the wood?',['to look for food','to go to school','to find a hat'],'infer'],
  ['She saw a mouse by a tree root, but it ran into a hole.','🐭🌳🕳️','Where did the mouse go?',['into a hole','up a tree','into a pond'],'retrieve'],
  ['Hoot sat on a high twig and had a think.','🦉🌿💭','What do you think Hoot will do now?',['wait for the mouse to come out','go to sleep','fly to the moon'],'predict'],
  ['Hoot waited and waited, but the mouse was too smart for her. Hoot had a worm for tea.','🦉🐛','Did Hoot catch the mouse?',false,'infer']]}];
 for(const b of Y1){STORY.push({...b,after:tw3,prev});prev=STORY.length-1}

 prev=lastOf('Year 2');const y2=[at('y2s'),at('y2end'),at('y2alt'),at('tw4'),at('tw4')];
 const Y2=[
 {t:"Grandad's Allotment",p:[
  ['Every Saturday, Ruby helped Grandad at his allotment. They grew carrots, beans and enormous pumpkins.','👧👴🥕🎃','What did they grow?',['carrots, beans and pumpkins','apples and pears','roses and tulips'],'retrieve'],
  ['This week, something had been nibbling the lettuces. There were holes in every leaf.','🥬🕳️','What do you think had been nibbling the lettuces?',['a hungry animal','the rain','Grandad'],'infer'],
  ['Ruby spotted a shiny, silvery trail leading under a flowerpot.','✨🌱','What do you think is under the flowerpot?',['a snail','a lion','a sandwich'],'predict'],
  ['She lifted the pot. Underneath were three fat snails, fast asleep.','🐌🐌🐌','How many snails were under the pot?',['three','one','ten'],'retrieve'],
  ['"We could get rid of them," said Grandad, "but snails have to eat too."','👴🐌','How does Grandad feel about the snails?',['he wants to be kind to them','he is scared of them','he wants to sell them'],'infer'],
  ['So Ruby carried them to the wild corner, where the nettles grew, and left them a lettuce of their very own.','👧🌿🥬','What happened last?',['Ruby moved the snails to the wild corner','Ruby found the silvery trail','the snails ate the lettuces'],'sequence'],
  ['Grandad smiled. "Now everybody has a dinner," he said.','👴😊','What is the big idea of this story?',['being kind to small creatures','winning a race','going on holiday'],'theme']]},
 {t:'How a Butterfly Grows',p:[
  ['A butterfly starts life as a tiny egg, laid on the underside of a leaf.','🥚🍃','Fill in the fact file. What does a butterfly start as?',['a tiny egg','a seed','a feather'],'record','Stage 1'],
  ['A caterpillar hatches from the egg. It eats and eats, and grows bigger every day.','🐛🍃','What hatches from the egg?',['a caterpillar','a chick','a tadpole'],'record','Stage 2'],
  ['When it is fully grown, the caterpillar makes a hard case around itself. This case is called a chrysalis.','🟫','What is the hard case called?',['a chrysalis','a shell','a nest'],'record','Stage 3'],
  ['Inside the chrysalis, the caterpillar\'s body changes completely. Nobody can see it happening.','🔒','Why can nobody see the change happening?',['it happens inside the chrysalis','it only happens at night','it is too fast'],'infer'],
  ['After a few weeks, a butterfly crawls out and dries its crumpled wings in the sun.','🦋☀️','Fill in the fact file. What does the new butterfly do first?',['dries its wings','lays eggs','eats a leaf'],'record','Stage 4'],
  ['Then it flies off to find flowers, and before long the whole life cycle starts again.','🦋🌸','Which stage comes straight after the egg?',['caterpillar','chrysalis','butterfly'],'sequence']]},
 {t:'The Storm on the Hill',p:[
  ['Kit and her brother Sam were building a den in the woods when the sky turned dark grey.','👧👦🌲⛺','What were Kit and Sam doing?',['building a den','swimming','baking a cake'],'retrieve'],
  ['A low rumble rolled across the hills. Sam grabbed Kit\'s hand.','⛈️✋','Why did Sam grab Kit\'s hand?',['he was frightened of the thunder','he wanted to dance','he had lost his hat'],'infer'],
  ['"We should go home," said Kit, "but the track will be slippery."','👧🥾','What do you think they will do?',['walk home carefully','climb a tree','sleep in the den'],'predict'],
  ['They held hands and walked slowly, taking care on the muddy slope.','👫⛰️','How did they walk?',['slowly and carefully','quickly','backwards'],'retrieve'],
  ['Halfway down, they spotted a lamb stuck in a ditch, bleating loudly.','🐑','What did they find?',['a lamb','a puppy','a fox'],'retrieve'],
  ['Together they pulled it free and carried it to the farm, where the farmer thanked them with mugs of hot chocolate.','🐑🏡☕','What happened before they found the lamb?',['they walked down the slope','they drank hot chocolate','they reached the farm'],'sequence'],
  ['That night Sam said, "I wasn\'t really scared, you know." Kit just smiled.','🌙😊','Why do you think Kit smiled?',['she knew Sam had been scared','she was hungry','she wanted to go out again'],'infer']]},
 {t:"Mabel's Poem",p:[
  ['Mabel had to stand up and read a poem in assembly. Her tummy felt full of butterflies.','👧📜🦋','What does "full of butterflies" mean here?',['she felt nervous','she had eaten butterflies','she was hungry'],'infer'],
  ['At breakfast she could not eat a thing. "What if I forget the words?" she whispered.','🥣😟','Why could Mabel not eat her breakfast?',['she was worried','she did not like it','she was asleep'],'infer'],
  ['Her big sister said, "Practise on the cat." So Mabel read her poem to Pickle.','👭🐱','Who did Mabel practise on first?',['the cat','her teacher','the postman'],'retrieve'],
  ['Then she read it to her toy rabbit, then to the goldfish, and then to Dad.','🐰🐟👨','Who did she read it to last?',['Dad','the goldfish','the cat'],'sequence'],
  ['In assembly, Mabel\'s knees wobbled, but she looked at the back wall and began.','🏫😬','What do you think will happen next?',['she will read the poem','she will run away','she will sing a song'],'predict'],
  ['She did not forget a single word. Everybody clapped, and Mabel\'s butterflies flew away.','👏😊','What is the message of this story?',['practising helps when you feel nervous','cats like poems','assemblies are boring'],'theme']]},
 {t:'Princess Ada and the Leaky Roof',p:[
  ['Princess Ada lived in a tall castle with a roof that leaked whenever it rained.','👸🏰🌧️','What was wrong with the castle?',['the roof leaked','the door was stuck','it had no windows'],'retrieve'],
  ['The king sent for builders, but they all shook their heads. "Too high," they said.','👑👷','Why did the builders say no?',['the roof was too high for them','they were asleep','they wanted cake'],'infer'],
  ['Ada studied the roof from her window. She drew plans, crossed them out and drew again.','👸✏️📐','What does this tell us about Ada?',['she does not give up','she is lazy','she hates drawing'],'infer'],
  ['At last she had an idea. She asked the castle crows to carry up the slates, one at a time.','🐦🧱','Who carried the slates up to the roof?',['the crows','the king','the builders'],'retrieve'],
  ['In return, Ada promised the crows a warm, dry nest under the eaves, out of the rain.','🏠🏰','What are the eaves?',['the edges of a roof','a kind of bird','a type of cake'],'infer'],
  ['When the next storm came, not one drop fell inside. The king called Ada the cleverest builder in the land.','⛈️🏰👑','What is the big idea of this story?',['clever thinking can solve a big problem','kings are always right','crows are scary'],'theme']]}];
 Y2.forEach((b,i)=>{STORY.push({...b,whole:true,yr:'Year 2',after:y2[i],prev});prev=STORY.length-1})}

/* ---------- 3. shelf order and re-reads ---------- */
const YORD={'Reception':0,'Year 1':1,'Year 2':2,'Year 3':3,'Year 4':4,'Year 5':5,'Year 6':6};
const byr=i=>YORD[STORY[i].yr||RSTG[STORY[i].after].yr]??9;
{const _rl=rLand;rLand=function(){_rl();const sh=app.querySelector('.rbooks');if(!sh)return;
 const bs=[...sh.querySelectorAll('.rbk')];bs.sort((a,b)=>byr(+a.dataset.b)-byr(+b.dataset.b)||(+a.dataset.b)-(+b.dataset.b)).forEach(b=>sh.appendChild(b));
 const rr=S.rea.rr||{};bs.forEach(b=>{const n=Math.min(3,rr[b.dataset.b]||(S.rea.st[b.dataset.b]?1:0));if(!S.rea.st[b.dataset.b])return;
  b.insertAdjacentHTML('beforeend',`<span class="rrd" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`)})}}
{const _rs=rStory;rStory=function(s){_rs(s);const n=(S.rea.rr||{})[s]||(S.rea.st[s]?1:0);
 if(n===1)rLine(`Read it again, nice and smooth, like a storyteller. ${STORY[s].t}.`);else if(n===2)rLine(`Third time! Read it with lots of expression. ${STORY[s].t}.`)}}
{const _rd=rStoryDone;rStoryDone=function(){const s=R&&R.s;if(s!=null){const rr=S.rea.rr||(S.rea.rr={});rr[s]=(rr[s]||(S.rea.st[s]?1:0))+1}_rd()}}
{const st=document.createElement('style');st.textContent=`.rbk{position:relative}.rrd{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);display:flex;gap:5px}.rrd i{width:11px;height:11px;border-radius:50%;border:2px solid #fff;background:rgba(255,255,255,.25)}.rrd i.on{background:#ffd84d}
.flo .cel{max-width:900px;width:94vw}.flo .ftext{font-size:26px;line-height:1.7;text-align:left;margin:12px 0}.flo .ftext button{font:inherit;background:none;border:0;padding:2px 3px;border-radius:8px;color:inherit;cursor:pointer;touch-action:manipulation}.flo .ftext button.bad{background:#ff8a8a;color:#3a0000;text-decoration:line-through}.flo select{font-size:20px;padding:8px;border-radius:10px;max-width:100%}`;document.head.appendChild(st)}

/* ---------- 4. grown-up read-aloud fluency check ---------- */
const FLU_TARGET=90; // words a minute: the DfE reading framework's end-of-Year-2 marker
function rFluBooks(){return STORY.map((b,i)=>i).filter(i=>STORY[i].whole&&(S.rea.st[i]||rStoryOpen(i))).sort((a,b)=>byr(a)-byr(b)||a-b)}
function rFluCheck(){const list=rFluBooks();if(!list.length){alertBox('No Year 2 books are open yet. The fluency check uses Year 2 and later books, which open as she works through Rainbow Road.');return}
 let bi=list.filter(i=>S.rea.st[i]).pop();if(bi==null)bi=list[0];let t0=0,tm=null;const bad=new Set();
 const ov=document.createElement('div');ov.className='offer flo';ov.id='flo';document.body.appendChild(ov);
 const close=()=>{clearInterval(tm);ov.remove();go('parent')};
 const draw=()=>{const words=STORY[bi].p.map(p=>p[0]).join(' ').split(/\s+/);
  ov.innerHTML=`<div class="cel"><h3>Read-aloud fluency check</h3><p class="note">Choose a book she has read before. Tap <b>Start</b> as she begins reading aloud. If she misreads or skips a word, or you have to tell her it, tap that word (tap again to undo). Tap <b>Finished</b> when she reads the last word.</p>
  <p><select id="flob">${list.map(i=>`<option value="${i}" ${i===bi?'selected':''}>${escH(STORY[i].t)} (${STORY[i].yr||RSTG[STORY[i].after].yr})</option>`).join('')}</select></p>
  <div class="ftext" id="ftx">${words.map((w,i)=>`<button data-i="${i}" class="${bad.has(i)?'bad':''}">${escH(w)}</button>`).join(' ')}</div>
  <p class="note" id="fclk">${t0?'Reading…':`${words.length} words`}</p>
  <div class="row"><button class="big go" id="flgo">${t0?'Finished':'Start'}</button><button class="pill" id="flx">Close</button></div></div>`;
  $('#flob').onchange=e=>{if(t0)return;bi=+e.target.value;bad.clear();draw()};
  ov.querySelectorAll('#ftx button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;bad.has(i)?bad.delete(i):bad.add(i);b.classList.toggle('bad')});
  $('#flx').onclick=close;
  $('#flgo').onclick=()=>{if(!t0){t0=Date.now();$('#flgo').textContent='Finished';$('#flob').disabled=true;tm=setInterval(()=>{const c=$('#fclk');if(c)c.textContent=`Reading… ${Math.round((Date.now()-t0)/1000)} seconds`},1000);return}
   clearInterval(tm);const sec=Math.max(1,(Date.now()-t0)/1000),n=words.length,ok=n-bad.size,wcpm=Math.round(ok/sec*60),acc=Math.round(ok/n*100);
   (S.rea.flu=S.rea.flu||[]).push({d:new Date().toISOString().slice(0,10),b:bi,t:STORY[bi].t,sec:Math.round(sec),n,err:bad.size,wcpm,acc});S.rea.flu=S.rea.flu.slice(-30);save();
   ov.innerHTML=`<div class="cel"><h3>Fluency check done</h3><p><b>${wcpm}</b> words correct a minute, <b>${acc}%</b> accurate (${bad.size} of ${n} words missed, ${Math.round(sec)} seconds).</p>
   <p class="note">${rFluVerdict(wcpm,acc)}</p>${bad.size?`<p class="note">Words to practise: ${[...bad].sort((a,b)=>a-b).map(i=>escH(words[i].replace(/[^A-Za-z']/g,''))).join(', ')}</p>`:''}<button class="big go" id="flx2">Close</button></div>`;$('#flx2').onclick=close}};
 draw()}
function rFluVerdict(w,a){if(a<95)return 'Under 95% accurate: this book is still hard work for her. Re-read it together a few more times before timing again; accuracy comes before speed.';
 if(w>=FLU_TARGET)return `At or above ${FLU_TARGET} words a minute with good accuracy: that is the usual end-of-Year-2 marker for fluent reading.`;
 return `Accurate, and building speed. The end-of-Year-2 marker is about ${FLU_TARGET} words a minute. Re-reading the same book three times is the quickest way to build smooth reading.`}
function alertBox(msg){const ov=document.createElement('div');ov.className='offer';ov.innerHTML=`<div class="cel"><p>${escH(msg)}</p><button class="big go">OK</button></div>`;document.body.appendChild(ov);ov.querySelector('button').onclick=()=>ov.remove()}
window.__RFLU=()=>JSON.parse(JSON.stringify(S.rea.flu||[]));
window.__rFluCheck=rFluCheck;
{const _wp=wParent;wParent=function(){_wp();const sec=[...app.querySelectorAll('h3')].find(h=>/^Reading$/.test(h.textContent));if(!sec)return;const f=S.rea.flu||[],l=f.at(-1);
 sec.insertAdjacentHTML('afterend',`<p class="note"><b>Read-aloud fluency check.</b> The reading speed below is only a rough guide, because the app cannot hear her and only times her taps. This check is the real measure: she reads a book aloud to you, you tap any word she misreads, and the app works out words correct a minute and accuracy. Use a book she has already read. ${l?`Last check: <b>${l.wcpm}</b> words a minute, ${l.acc}% accurate, on ${escH(l.t)} (${l.d}).${f.length>1?` Check before: ${f.at(-2).wcpm} words a minute.`:''}`:'Not done yet.'}</p><div class="ctl"><button id="flugo">Start a read-aloud fluency check (about 2 minutes)</button></div>`);
 $('#flugo').onclick=rFluCheck}}
