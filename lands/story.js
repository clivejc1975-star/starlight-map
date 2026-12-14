/* ---------- STORY STUDIO (6 Dec 2026): her own writing, in Bee Garden.
   Year 1: her own sentence about a picture. Year 2: a three-page story (beginning, middle, end) from a story spark.
   The app checks what it can check fairly: capital letters, end marks, spaces between words, i on its own, length, and in Year 2 a joining word and the past tense.
   It cannot judge spelling or ideas, so every piece is saved to her Story Book and listed on the grown-ups page for a grown-up to read with her.
   A step is passed after 5 sentences (Year 1) or 3 stories (Year 2) that pass the checks, written on at least 2 different days; secure after 10 sentences or 5 stories on 3 or more days. */
const STO=()=>S.sto||(S.sto={items:[]});
const stoDay=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const PICS=[['🦄🌈','a unicorn and a rainbow'],['🐶⚽','a dog with a ball'],['🐱🧶','a cat and some wool'],['🏰👑','a castle and a crown'],['🐸🌧️','a frog in the rain'],['🚀🌙','a rocket and the moon'],['🐝🌻','a bee on a flower'],['🎂🎈','a birthday party'],['🐳🌊','a whale in the sea'],['🦊🌲','a fox in the woods'],['⛄❄️','a snowman'],['🐉🔥','a dragon'],['🧁🍓','cakes and strawberries'],['🐧🧊','a penguin on the ice'],['🦋🌸','a butterfly and a flower'],['🚂🌄','a train in the hills']];
const HERO=[['🦄','a unicorn'],['🐉','a dragon'],['🧜‍♀️','a mermaid'],['🤴','a prince'],['👸','a princess'],['🦊','a fox'],['🐰','a bunny'],['🧙‍♀️','a witch']];
const PLACE=[['🏰','a castle'],['🌊','the sea'],['🌲','a forest'],['🌙','the moon'],['🏝️','an island'],['🏔️','a snowy mountain'],['🌋','a volcano'],['🎪','a fair']];
const PROB=[['👑','a lost crown'],['⛈️','a big storm'],['🍰','a missing cake'],['🗝️','a locked door'],['🐣','a lost baby animal'],['🌉','a broken bridge'],['😴','a giant who will not wake up'],['🎁','a mystery present']];
const JOIN=/\b(and|but|because|when|so|or|if|that|then|after|before|while)\b/i;
const IRREG='went saw was were had came said ran ate made found took got flew fell gave told knew thought felt sat stood swam sang drank woke began brought caught bought heard left lost met put read rode saw slept spoke threw won wore wrote drew built became hid cried tried ate'.split(' ');
const isPast=w=>/^[a-z]{3,}ed$/i.test(w)||IRREG.includes(w.toLowerCase());
const sents=t=>t.trim().replace(/([.!?])\s+/g,'$1\n').split('\n').filter(Boolean);/* no look-behind: older iPad Safari cannot parse it */
/* the checks: [ok, hint to say and show] */
function stoChecks(t,y2){const out=[],ss=sents(t),wds=t.trim().split(/\s+/).filter(Boolean);
 out.push([wds.length>=(y2?4:3),'Write a bit more: at least '+(y2?4:3)+' words.']);
 out.push([/^[A-Z]/.test(t.trim()),'Start with a capital letter.']);
 out.push([/[.!?]$/.test(t.trim()),'End with a full stop, a question mark or an exclamation mark.']);
 out.push([ss.every(s=>/^["']?[A-Z]/.test(s)),'Every sentence starts with a capital letter.']);
 out.push([!/(^|\s)i(\s|[.!?,']|$)/.test(t),'When you mean yourself, I is always a capital.']);
 out.push([!/[a-z][.!?,][a-z]/i.test(t)&&!/\s{2,}/.test(t)&&!/\S{15,}/.test(t),'Leave a space between words, like a finger space.']);
 if(y2){out.push([JOIN.test(t),'Use a joining word, like and, but, because, when or so.']);out.push([wds.some(isPast),'Tell it in the past: went, saw, jumped, had.'])}
 return out}
const stoN=(kind)=>STO().items.filter(x=>x.k===kind&&x.ok);
const stoDays=(kind)=>new Set(stoN(kind).map(x=>x.d)).size;
const stoPas=kind=>kind==='s'?stoN('s').length>=5&&stoDays('s')>=2:stoN('st').length>=3&&stoDays('st')>=2;
const stoSec=kind=>kind==='s'?stoN('s').length>=10&&stoDays('s')>=3:stoN('st').length>=5&&stoDays('st')>=3;
const storyUnits=()=>[{y:1,name:'Write own sentences (Story Studio)',pas:stoPas('s'),sec:stoSec('s'),go:{t:'S',kind:'s'}},{y:2,name:'Write a short story (Story Studio)',pas:stoPas('st'),sec:stoSec('st'),go:{t:'S',kind:'st'}}];
/* the big alphabet keyboard: one-shot capital key, space, marks, rub out */
function kbHTML(){const rows=['abcdefghi','jklmnopqr','stuvwxyz'];
 return `<div class="so-kb">${rows.map(r=>`<div class="so-kr">${[...r].map(c=>`<button class="so-ky" data-k="${c}">${c}</button>`).join('')}</div>`).join('')}<div class="so-kr"><button class="so-ky wide" data-k="CAP">⇧ Capital</button><button class="so-ky sp" data-k=" ">space</button><button class="so-ky" data-k=".">.</button><button class="so-ky" data-k="?">?</button><button class="so-ky" data-k="!">!</button><button class="so-ky" data-k=",">,</button><button class="so-ky" data-k="'">'</button><button class="so-ky wide" data-k="DEL">⌫</button></div></div>`}
function kbBind(get,set,onCap){let cap=false;app.querySelectorAll('.so-ky').forEach(b=>b.onclick=()=>{const k=b.dataset.k;let t=get();
 if(k==='CAP'){cap=!cap;app.querySelectorAll('.so-ky[data-k="CAP"]').forEach(x=>x.classList.toggle('on',cap));app.querySelectorAll('.so-ky').forEach(x=>{if(/^[a-z]$/.test(x.dataset.k))x.textContent=cap?x.dataset.k.toUpperCase():x.dataset.k});return}
 if(k==='DEL')t=t.slice(0,-1);else if(/^[a-z]$/.test(k)){t+=cap?k.toUpperCase():k;if(cap){cap=false;app.querySelectorAll('.so-ky').forEach(x=>{if(/^[a-z]$/.test(x.dataset.k))x.textContent=x.dataset.k});app.querySelectorAll('.so-ky[data-k="CAP"]').forEach(x=>x.classList.remove('on'))}}else t+=k;
 set(t);tone([600],.04)})}
const WBANK=['the','a','I','was','is','my','said','to','and','went','they','he','she','we','saw','because','when','then','very','one','day','happy','big','little'];
function stoHome(){window.scrollTo(0,0);setGround('base');VIEW='sto';document.body.dataset.v='sto';const nS=stoN('s').length,nT=stoN('st').length;
 app.innerHTML=`<section class="band"><h2>Story Studio ✏️</h2><p class="lede">Write your very own sentences and stories!</p><div class="tiles">
 <button class="tile" style="--c:#ff9f43" id="sto1">${stoPas('s')?spr('crown','sp cr'):''}<span class="emo">🖼️</span><span class="nm">My own sentence</span><span class="nm" style="font-size:16px;opacity:.8">Year 1 · ${nS} written</span></button>
 <button class="tile ${stoPas('s')||S.unlockAll||nT?'':'lock'}" style="--c:#8f7bff" id="sto2">${stoPas('st')?spr('crown','sp cr'):''}<span class="emo">📖</span><span class="nm">My own story</span><span class="nm" style="font-size:16px;opacity:.8">Year 2 · ${nT} written</span></button>
 <button class="tile" style="--c:#2fc79c" id="sto3"><span class="emo">📚</span><span class="nm">My Story Book</span><span class="nm" style="font-size:16px;opacity:.8">${STO().items.length} pieces</span></button></div>
 <div class="row" style="margin-top:22px"><button class="pill" id="bkf">${ico('back')} Back to Bee Garden</button></div></section>`;
 $('#bkf').onclick=()=>go('bee');$('#sto1').onclick=()=>stoPick();$('#sto3').onclick=()=>stoBook();
 $('#sto2').onclick=()=>{if($('#sto2').classList.contains('lock')){say('Write five of your own sentences first, on two different days!');return}stoSpark()}}
function stoPick(){const ps=shuffle(PICS).slice(0,3);app.innerHTML=`<section class="band"><h2>Pick a picture</h2><p class="lede">What would you like to write about?</p><div class="tiles">${ps.map((p,i)=>`<button class="tile" style="--c:${RB[i*2]}" data-i="${i}"><span class="emo" style="font-size:80px">${p[0]}</span></button>`).join('')}</div></section>`;
 say('Pick a picture to write about.');app.querySelectorAll('.tile').forEach(b=>b.onclick=()=>stoWrite({k:'s',pic:ps[+b.dataset.i]}))}
function stoSpark(){const sp={hero:pick(HERO),place:pick(PLACE),prob:pick(PROB)};
 app.innerHTML=`<section class="band"><h2>Your story spark ✨</h2><p class="lede">Your story has ${sp.hero[1]}, ${sp.place[1]} and ${sp.prob[1]}.</p><div class="row spark">${[sp.hero,sp.place,sp.prob].map(x=>`<span class="emo" style="font-size:96px">${x[0]}</span>`).join('')}</div><div class="row" style="margin-top:20px"><button class="big go" id="spgo">Let's write!</button><button class="big" id="spnew">🎲 New spark</button></div></section>`;
 say(`Your story has ${sp.hero[1]}, ${sp.place[1]} and ${sp.prob[1]}.`);$('#spnew').onclick=stoSpark;$('#spgo').onclick=()=>stoWrite({k:'st',sp,pg:0,pages:[]})}
const STPG=[['Beginning','Who is in your story, and where are they?'],['Middle','What goes wrong?'],['End','How is it fixed? How does your story end?']];
function stoWrite(w){window.scrollTo(0,0);setGround('base');VIEW='sto';document.body.dataset.v='sto';let txt=w.cur||'',firstCheck=w.first??true;const y2=w.k==='st';const pg=y2?STPG[w.pg]:null;
 const q=y2?`${pg[0]}: ${pg[1]}`:`Write a sentence about ${w.pic[1]}.`;
 app.innerHTML=`<section class="band sto"><div class="ptop"><button class="icon" id="pback" aria-label="Back">${ico('back')}</button><div class="ppips">${y2?STPG.map((_,i)=>`<i class="${i<w.pg?'on':''}"></i>`).join(''):''}</div><button class="icon" id="hear" aria-label="Say it again">${ico('ear')}</button></div>
 <div class="stoq"><span class="emo">${y2?[w.sp.hero,w.sp.place,w.sp.prob].map(x=>x[0]).join(''):w.pic[0]}</span><p class="prompt" style="font-size:30px">${q}</p></div>
 ${y2&&w.pages.length?`<p class="stoprev">${w.pages.map(escH).join(' ')}</p>`:''}
 <div class="stot" id="stot" aria-live="polite"></div><div class="stoh" id="stoh"></div>
 <div class="so-wbank">${WBANK.map(x=>`<button class="so-wb" data-w="${x}">${x}</button>`).join('')}</div>${kbHTML()}
 <div class="row" style="margin-top:10px"><button class="pill" id="stohear">🔊 Read it to me</button><button class="big go" id="stochk">✓ Check it</button></div></section>`;
 const show=()=>{$('#stot').innerHTML=escH(txt)+'<i class="caret"></i>'};show();say(q);
 const set=t=>{txt=t.slice(0,y2?240:160);show()};kbBind(()=>txt,set);
 app.querySelectorAll('.so-wb').forEach(b=>b.onclick=()=>{const wd=b.dataset.w;set(txt+(txt&&!/\s$/.test(txt)?' ':'')+(!txt.trim()||/[.!?]\s*$/.test(txt)?wd[0].toUpperCase()+wd.slice(1):wd))});
 $('#pback').onclick=()=>stoHome();$('#hear').onclick=()=>say(q);$('#stohear').onclick=()=>say(txt||'Nothing written yet.');
 $('#stochk').onclick=async()=>{let ck=stoChecks(txt,false);if(y2&&w.pg===2)ck=ck.concat(stoChecks(w.pages.concat(txt).join(' '),true).slice(-2).map(c=>[c[0],'Somewhere in your story: '+c[1][0].toLowerCase()+c[1].slice(1)]));const _c=ck,bad=ck.filter(c=>!c[0]);window.__stoBad=bad.map(b=>b[1]);
  if(bad.length){firstCheck=false;$('#stoh').innerHTML=bad.map(b=>`<span>⭐ ${b[1]}</span>`).join('');boop();say(bad[0][1]);return}
  chime();$('#stoh').innerHTML='<span class="ok">✓ Brilliant writing!</span>';
  if(y2&&w.pg<2){w.pages.push(txt.trim());await say('Brilliant! Here is your page. '+txt);stoWrite({k:'st',sp:w.sp,pg:w.pg+1,pages:w.pages,first:firstCheck});return}
  const it=y2?{k:'st',d:stoDay(),pages:w.pages.concat(txt.trim()),pic:[w.sp.hero[0],w.sp.place[0],w.sp.prob[0]].join(''),ok:true,first:firstCheck}:{k:'s',d:stoDay(),text:txt.trim(),pic:w.pic[0],ok:true,first:firstCheck};
  const was=stoPas(it.k);STO().items.push(it);S.stars+=y2?5:2;save();hud();
  const fin=y2?it.pages.join(' '):it.text;await say(`${y2?'Here is your story':'Here is your sentence'}. ${fin}`);
  if(!was&&stoPas(it.k))celebrate('Step passed!',y2?'You are a real story writer!':'You are a real writer!',null,y2?5:2,stoHome);else celebrate(y2?'Story saved!':'Sentence saved!','It is in your Story Book.',null,y2?5:2,stoHome)}}
function stoBook(){const its=[...STO().items].reverse();app.innerHTML=`<section class="band"><h2>My Story Book 📚</h2><div class="stobook">${its.length?its.map((x,i)=>`<button class="stopg" data-i="${i}"><span class="emo">${x.pic}</span><span>${escH(x.k==='st'?x.pages.join(' '):x.text)}</span><small>${x.d}</small></button>`).join(''):'<p class="lede">Nothing yet. Write your first sentence!</p>'}</div><div class="row" style="margin-top:22px"><button class="pill" id="bkf">${ico('back')} Back</button></div></section>`;
 $('#bkf').onclick=stoHome;app.querySelectorAll('.stopg').forEach(b=>b.onclick=()=>{const x=its[+b.dataset.i];say(x.k==='st'?x.pages.join(' '):x.text)})}
/* Bee Garden home gets a Story Studio tile; the grown-ups page lists her writing for a grown-up to read */
{const _bw=beeWorld;beeWorld=function(){_bw();const t=app.querySelector('.tiles');if(!t)return;
 t.insertAdjacentHTML('beforeend',`<button class="tile" style="--c:#ff9f43" id="stoT">${stoPas('st')?spr('crown','sp cr'):''}<span class="emo">✏️</span><span class="nm">Story Studio</span><span class="nm" style="font-size:16px;opacity:.8">Write your own</span><span class="meter"><i style="width:${(stoPas('s')+stoPas('st'))*50}%"></i></span></button>`);
 $('#stoT').onclick=()=>{stoHome();say('Story Studio! Write your very own sentences and stories.')}}}
{const _wp=wParent;wParent=function(){_wp();const h=[...app.querySelectorAll('h3')].find(x=>/^Recent questions/.test(x.textContent));if(!h)return;const its=[...STO().items].reverse().slice(0,20);
 h.insertAdjacentHTML('beforebegin',`<h3>Her own writing (Story Studio)</h3><p class="note">The app checks capital letters, full stops, spaces between words and capital I, and in Year 2 stories a joining word and the past tense. It cannot judge spelling, handwriting or ideas, so please read these with her. Year 1 is passed after 5 checked sentences on 2 different days; Year 2 after 3 checked stories on 2 days.</p>${its.length?`<table class="stack"><thead><tr><th>Date</th><th>Picture</th><th>What she wrote</th></tr></thead><tbody>${its.map(x=>`<tr><td>${x.d}</td><td>${x.pic}</td><td>${escH(x.k==='st'?x.pages.join(' / '):x.text)}</td></tr>`).join('')}</tbody></table>`:'<p>Nothing written yet.</p>'}`)}}
{const _go=go;go=function(v,a){if(v==='sto')return stoHome();return _go(v,a)}}
window.__STO={stoChecks,storyUnits,stoHome,stoWrite,STO};
