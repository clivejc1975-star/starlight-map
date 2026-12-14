
/* {KID}'s new lands: shared kit.
   Needs a host object window.H = {S, save(), say(text,{lang}), right(), wrong(), fanfare(), home(), addStar(n)}.
   In the Starlight Map the host is wired to its own S/save/say; in harness.html it is a stand-in. */
(function(){
const K=window.LK={};
K.$=(s,r)=>(r||document).querySelector(s);
K.$$=(s,r)=>[...(r||document).querySelectorAll(s)];
K.rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
K.pick=a=>a[Math.floor(Math.random()*a.length)];
K.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
K.wait=ms=>new Promise(r=>setTimeout(r,ms*(window.__fast?0.04:1)));
K.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
K.today=()=>{const d=window.__today?new Date(window.__today):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
K.LANDS={};
K.register=L=>{K.LANDS[L.id]=L};

/* ---------- progress and mastery ----------
   Every land has STEPS: [{id,name,yr,skills:[ids]}]. A skill is mastered when
   9 of her last 10 first-try answers are right AND she then gets a 3-question check right on a later day. */
K.st=land=>{const S=H.S;S.lands=S.lands||{};return S.lands[land]||(S.lands[land]={sk:{},seen:{}})};
K.sk=(land,id)=>{const L=K.st(land);return L.sk[id]||(L.sk[id]={h:[],done:false,chk:null,n:0})};
K.rec=(land,id,ok)=>{const s=K.sk(land,id);s.n++;s.h.push(ok?1:0);if(s.h.length>10)s.h.shift();
 if(!s.done&&!s.chk&&s.h.length>=10&&s.h.reduce((a,b)=>a+b,0)>=9){const d=new Date(window.__today||Date.now());d.setDate(d.getDate()+1);s.chk={due:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),r:[]}}
 H.save()};
K.checkDue=(land,id)=>{const s=K.sk(land,id);return !s.done&&s.chk&&K.today()>=s.chk.due};
K.recCheck=(land,id,ok)=>{const s=K.sk(land,id);if(!s.chk)return;s.chk.r.push(ok?1:0);
 if(!ok){s.chk=null;s.h=s.h.slice(-5)} // missed the later-day check: earn it again
 else if(s.chk.r.length>=3){s.done=true;s.chk=null}
 H.save()};
K.stepDone=(L,i)=>L.STEPS[i].skills.every(id=>K.sk(L.id,id).done);
/* 6 Dec: a step she has already started stays open when a new step is slotted in before it */
/* parent rule 6 Dec 2026: content opens on competency only, never on age, school year or the calendar. The next step opens as soon as
   every skill of this one is PASSED (9 of the last 10 right first time), the same rule as the maths ladders. The later-day check still
   comes, to make a skill secure, but it no longer holds the next step back. */
K.skPassed=(land,id)=>{const k=K.sk(land,id);return !!(k.done||k.chk)};
K.stepPassed=(L,i)=>L.STEPS[i].skills.every(id=>K.skPassed(L.id,id));
K.stepOpen=(L,i)=>!!(K.force&&K.force.land===L.id&&K.force.si===i)||H.S.unlockAll||i===0||K.stepPassed(L,i-1)||L.STEPS[i].skills.some(id=>K.sk(L.id,id).h.length>0);
K.curStep=L=>{let i=0;while(i<L.STEPS.length-1&&K.stepPassed(L,i))i++;return i};
K.skillLabel=(land,id)=>{const s=K.sk(land,id);if(s.done)return 'mastered';if(s.chk)return 'check '+(K.today()>=s.chk.due?'today':'tomorrow');return s.h.reduce((a,b)=>a+b,0)+' of last '+s.h.length};
/* feed for the grown-ups' progress page: one row per step, with its school year */
window.__LANDS=()=>Object.values(K.LANDS).map(L=>({id:L.id,name:L.name,covers:L.covers,notCovered:L.notCovered||'',steps:L.STEPS.map((st,i)=>({id:st.id,name:st.name,yr:st.yr,open:K.stepOpen(L,i),skills:st.skills.length,mastered:st.skills.filter(id=>K.sk(L.id,id).done).length}))}));

/* ---------- shared look ---------- */
const css=`
.lk{position:relative;min-height:calc(100vh - 90px);padding:14px 3vw 40px;color:#fff7e0;font-family:Fredoka,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center}
.lk h2{font:800 40px 'Baloo 2',Fredoka,sans-serif;margin:4px 0;color:#ffe48a;text-shadow:0 0 18px rgba(255,220,120,.5);text-align:center}
.lk .lede{font-size:21px;color:#c8c6ff;margin:0 0 14px;text-align:center}
.lk button{font-family:inherit;color:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.lk-row{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap}
.lk-top{width:100%;display:flex;align-items:center;gap:12px;margin-bottom:6px}
.lk-ic{width:62px;height:62px;border-radius:50%;border:3px solid #3d4299;background:#1f2366;font-size:28px;display:grid;place-items:center;flex:none;cursor:pointer}
.lk-ic.say{background:radial-gradient(circle at 50% 40%,#fff3b0,#ffb547 75%);border-color:#ffe48a}
.lk-pips{flex:1;display:flex;gap:8px;justify-content:center}.lk-pips i{width:46px;height:14px;border-radius:8px;background:#3d4299}.lk-pips i.on{background:#ffe48a}.lk-pips i.now{background:#ff5fa2}
.lk-q{font-size:27px;color:#e6e4ff;text-align:center;margin:4px 0 12px;max-width:900px;line-height:1.3}
.lk-q b{color:#ffe48a}
.lk-panel{border-radius:28px;background:rgba(31,35,102,.92);border:4px solid #3d4299;padding:16px 22px}
.lk-opts{display:flex;gap:18px;flex-wrap:wrap;justify-content:center;margin-top:18px}
.lk-opt{min-width:132px;min-height:132px;padding:10px 14px;border-radius:28px;background:rgba(31,35,102,.95);border:4px solid #3d4299;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:64px;line-height:1.05;cursor:pointer;transition:transform .15s,opacity .3s}
.lk-opt small{font:700 22px Fredoka,sans-serif;margin-top:6px;color:#fff7e0}
.lk-opt.word{font:800 42px 'Baloo 2',Fredoka,sans-serif}
.lk-opt:active{transform:scale(.95)}
.lk-opt.yes{border-color:#6ee7a8;box-shadow:0 0 34px rgba(110,231,168,.75)}
.lk-opt.no{opacity:.3;animation:lkshake .35s}
.lk-opt.glow{border-color:#ffe48a;box-shadow:0 0 34px rgba(255,228,138,.8)}
.lk-opt.gone{opacity:.15}
@keyframes lkshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.lk-big{font:800 30px 'Baloo 2',Fredoka,sans-serif;padding:16px 38px;border-radius:40px;border:4px solid #ffe48a;background:linear-gradient(#ff7ab8,#ff4f98);color:#fff;box-shadow:0 0 30px rgba(255,95,162,.55);cursor:pointer}
.lk-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 18px;border-radius:24px;background:#1f2366;border:3px solid #3d4299;font:600 19px Fredoka,sans-serif;color:#c8c6ff;cursor:pointer}
.lk-pill.on{border-color:#ffe48a;color:#ffe48a}
.lk-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;width:min(980px,100%)}
.lk-step{border-radius:26px;background:rgba(31,35,102,.92);border:4px solid #3d4299;padding:14px 18px;text-align:left;cursor:pointer;position:relative}
.lk-step.open{border-color:#ffe48a}.lk-step.lock{opacity:.5}
.lk-step .lit-num{float:right;font:800 30px 'Baloo 2',sans-serif;color:#ffe48a;margin-left:8px}
.lk-step h3{margin:0;font:800 26px 'Baloo 2',sans-serif;color:#ffe48a}
.lk-step .yr{font-size:15px;color:#ffb3d6;font-weight:600}
.lk-step .sk{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}.lk-step .sk span{font-size:15px;padding:3px 10px;border-radius:14px;background:#2a2f86;color:#c8c6ff}.lk-step .sk span.m{background:#2f7a5f;color:#dfffee}.lk-step .sk span.c{background:#7a5a2f;color:#fff0cc}
.lk-say{position:absolute;top:-18px;right:-18px;z-index:2;box-shadow:0 2px 8px rgba(0,0,0,.4);width:46px;height:46px;border-radius:50%;background:#ffb547;font-size:20px;display:grid;place-items:center;border:none}
.lk-done{text-align:center}
.lk-done .big{font-size:120px;line-height:1}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- a simple question round ----------
   Q = {say, html, opts:[html], ans:index, why, wordy:boolean, chip}
   onAnswer(first) is called once she gets it right. */
K.ask=(box,Q,onRight)=>{let first=true,wrong=0,lock=false;window.__ans=Q.ans;
 box.innerHTML=Q.opts.map((o,i)=>`<button class="lk-opt${Q.wordy?' word':''}" data-i="${i}" style="position:relative">${Q.hear?`<span class="lk-say" data-h="${i}">🔊</span>`:''}${o}</button>`).join('');
 if(Q.hear)K.$$('.lk-say',box).forEach(h=>{h.addEventListener('click',e=>{e.stopPropagation();H.say(Q.hear[+h.dataset.h])},true)});
 K.$$('.lk-opt',box).forEach(b=>b.onclick=async(e)=>{if(e&&e.target&&e.target.closest&&e.target.closest('.lk-say'))return;if(lock||b.disabled)return;const i=+b.dataset.i;
  if(i===Q.ans){lock=true;b.classList.add('yes');H.right();K.$$('.lk-opt',box).forEach(x=>{if(x!==b)x.classList.add('gone')});onRight(first)}
  else{b.classList.add('no');b.disabled=true;H.wrong();first=false;wrong++;
   if(wrong>=2){K.$$('.lk-opt',box)[Q.ans].classList.add('glow');H.say(Q.why||'This one!')}else H.say('Not that one. Have another look.')}})};
K.topbar=(onBack,pips,line)=>`<div class="lk-top"><button class="lk-ic" id="lkBack" aria-label="Back">↩</button><div class="lk-pips">${pips||''}</div><button class="lk-ic say" id="lkSay" aria-label="Say it again">🔊</button></div>`;
K.wireTop=(onBack,getLine)=>{K.$('#lkBack').onclick=onBack;K.$('#lkSay').onclick=()=>H.say(getLine())};
K.pips=(n,q)=>Array.from({length:n},(_,i)=>`<i class="${i<q?'on':i===q?'now':''}"></i>`).join('');

/* step cards for a land's home screen */
/* literacy 7 Dec: a numbered badge (and a glow on the next one to play) so she can find her way without reading the card */
K.stepCards=(L,skillNames)=>{const nx=L.STEPS.findIndex((s,i)=>K.stepOpen(L,i)&&!s.skills.every(id=>K.sk(L.id,id).done));return `<div class="lk-steps">${L.STEPS.map((s,i)=>{const open=K.stepOpen(L,i),m=s.skills.filter(id=>K.sk(L.id,id).done).length;
 return `<button class="lk-step ${open?'open':'lock'}${i===nx?' lit-next':''}" data-step="${i}"><span class="lit-num">${m===s.skills.length?'👑':open?(i===nx?'⭐':'')+(i+1):'🔒'}</span><div class="yr">${s.yr}</div><h3>${s.name}</h3><div class="lit-prog" style="font-size:16px;color:#c8c6ff">${m} of ${s.skills.length} mastered</div><div class="sk">${s.skills.map(id=>{const k=K.sk(L.id,id);return `<span class="${k.done?'m':k.chk?'c':''}">${k.done?'✓ ':k.chk?'⏳ ':''}${skillNames(id)}</span>`}).join('')}</div></button>`}).join('')}</div>`};

/* pick the skill to practise next inside a step: due checks first, then weakest */
/* 14 Dec 2026 (the parent: open a missing lesson straight from the grown-ups dashboard): while the dashboard opens one skill,
   the round practises THAT skill (a due check of it first). K.focus is set and cleared around one synchronous tap, so it never leaks. */
K.focusPlan=(land,skills,n)=>{const f=K.focus;if(!f||f.land!==land||!skills.includes(f.id))return null;const out=[];
 if(K.checkDue(land,f.id))for(let i=0;i<3;i++)out.push({id:f.id,check:true});while(out.length<(n||5))out.push({id:f.id,check:false});return out};
K.plan=(land,skills,n)=>{const fp=K.focusPlan(land,skills,n);if(fp)return fp;const out=[];const L0=K.LANDS[land];const all=L0?[...new Set(skills.concat(L0.STEPS.flatMap(x=>x.skills)))]:skills;/* a check that is due comes up wherever she is in the land */const due=skills.filter(id=>K.checkDue(land,id)).concat(all.filter(id=>!skills.includes(id)&&K.checkDue(land,id)));
 if(due.length){const id=due[0];for(let i=0;i<3;i++)out.push({id,check:true})}
 const todo=skills.filter(id=>!K.sk(land,id).done&&!K.sk(land,id).chk);const pool=todo.length?todo:skills;
 const sc=id=>{const h=K.sk(land,id).h;return h.length?h.reduce((a,b)=>a+b,0)/h.length:0};
 const order=K.shuffle(pool).sort((a,b)=>sc(a)-sc(b));let k=0;while(out.length<n){out.push({id:order[k%order.length],check:false});k++}
 return out.slice(0,Math.max(n,out.length))};
})();

/* ---------- generic round runner used by the quiz-style lands ----------
   cfg = {G:{skillId:()=>Q}, n:5, chip:id=>'label', praise:[...], back:()=>{}, endTitle, endIcon, onEnd(R)}
   A generator may return Q.mount(box,answer) instead of opts: call answer(firstTry) when she gets it right. */
(function(){const K=LK;
/* no repeats: an item is never asked twice in a round, and the items asked in her last rounds are avoided until the pool runs out.
   Only an item she got wrong comes back, three questions later, with its answers shuffled. */
K.qkey=Q=>{const t=(Q.key||((Q.say||'')+'#'+(Q.html||'')+'#'+(Q.opts&&Q.opts[Q.ans]!=null?Q.opts[Q.ans]:'')));let h=5381;for(let i=0;i<t.length;i++)h=((h*33)^t.charCodeAt(i))>>>0;return h.toString(36)};
K.fresh=(L,id,G,used)=>{const st=K.st(L.id),rec=st.recent||(st.recent=[]);let best=null,bs=Infinity;
 for(let i=0;i<40;i++){const Q=G[id](),k=K.qkey(Q);const sc=used.has(k)?1e9:rec.lastIndexOf(k);if(sc<bs){best=Q;best.__k=k;bs=sc}if(sc<0)break}
 best.__dup=bs===1e9;used.add(best.__k);rec.push(best.__k);if(rec.length>40)rec.splice(0,rec.length-40);return best};
/* audit 5 Dec: the speaker buttons (hear) are shuffled WITH the cards (they used to say another card's name); a mount that renders from `this` can be reshuffled too */
K.again=Q=>{if(!Q.opts||(Q.mount&&!Q.reshuffle))return null;const idx=K.shuffle(Q.opts.map((_,i)=>i));return Object.assign({},Q,{opts:idx.map(i=>Q.opts[i]),hear:Array.isArray(Q.hear)?idx.map(i=>Q.hear[i]):Q.hear,ans:idx.indexOf(Q.ans)})};
K.round=(app,L,si,cfg,force)=>{const step=L.STEPS[si];const plan=(K.focusPlan(L.id,step.skills,cfg.n||(force&&force.length)||5)||force||K.plan(L.id,step.skills,cfg.n||5)).slice();const R={q:0,got:0,plan,line:'',used:new Set()};L.R=R;
 const next=()=>{if(L.R!==R)return;if(R.q>=R.plan.length)return finish();const it=R.plan[R.q];let Q=it.again||K.fresh(L,it.id,cfg.G,R.used);
  /* audit: if this skill has no unused question left, practise another skill of the step instead of asking the same thing again */
  if(!it.again&&Q.__dup){for(const o of K.shuffle(step.skills.filter(x=>x!==it.id&&cfg.G[x]))){const Q2=K.fresh(L,o,cfg.G,R.used);if(!Q2.__dup){Q=Q2;it.id=o;break}}}R.line=Q.sayAs||Q.say;window.__lkQ=Q;
  app.innerHTML=`<div class="lk ${cfg.cls||''}">${K.topbar(null,K.pips(R.plan.length,R.q))}<div class="pz-chip lk-chip">${it.check?'⭐ Memory check · ':''}${cfg.chip(it.id)}</div>
   <p class="lk-q">${Q.say}</p>${Q.html?`<div class="lk-panel">${Q.html}</div>`:''}<div class="lk-opts" id="lkO"></div></div>`;
  K.wireTop(()=>{L.R=null;cfg.back()},()=>R.line);if(!Q.selfSpeak)H.say(Q.sayAs||Q.say,Q.lang?{lang:Q.lang}:{});
  const answered=async first=>{if(L.R!==R)return;if(it.check)K.recCheck(L.id,it.id,first);else K.rec(L.id,it.id,first);if(first){R.got++;H.addStar(1)}
   else if(!it.again&&!it.check){const a=K.again(Q);if(a)R.plan.splice(Math.min(R.q+3,R.plan.length),0,{id:it.id,check:false,again:a})}
   await Promise.all([H.say(first?(Q.yes||K.pick(cfg.praise||['Brilliant!','Yes!','Clever you!','Spot on!'])):(Q.why||'Now you know!'),first&&cfg.praiseLang?{lang:cfg.praiseLang}:{}),K.wait(first?1300:1800)]);if(!first&&cfg.afterWrong&&L.R===R)await cfg.afterWrong(Q);R.q++;next()};
  if(Q.mount)Q.mount(K.$('#lkO'),answered);else K.ask(K.$('#lkO'),Q,answered)};
 const finish=()=>{H.fanfare();app.innerHTML=`<div class="lk lk-done"><div class="pz-box" style="font-size:130px;line-height:1">${cfg.endIcon||'🏆'}</div><h2>${cfg.endTitle||'Well done!'}</h2><p class="lede">${R.got} of ${R.plan.length} right first time.</p><div class="lk-row"><button class="lk-big" id="lkA">🔁 Play again</button><button class="lk-pill" id="lkB">↩ Back</button></div></div>`;
  K.$('#lkA').onclick=()=>K.round(app,L,si,cfg,L.plan?L.plan(si):undefined);/* audit: replay the step she chose, with the land's own plan */K.$('#lkB').onclick=()=>cfg.back();H.say(`${cfg.endTitle||'Well done'}! ${R.got} right first time.`);cfg.onEnd&&cfg.onEnd(R)};
 next()};
const st=document.createElement('style');st.textContent='.lk-chip{display:inline-block;padding:4px 14px;border-radius:16px;background:#1f2366;border:3px solid #3d4299;color:#ffe48a;font-weight:600;margin-bottom:6px}';document.head.appendChild(st);
})();

/* ---------- feed for the grown-ups' dashboard (contract agreed with the "two years ahead" thread) ----------
   Each land: L.row (default dashboard row), optional L.RW[skill]=row, step.y = school year index (0 Reception, 1 Year 1...), optional L.Y[skill]=y. */
LK.feed=L=>{(window.__PROGRESS=window.__PROGRESS||[]);const rows=new Set([L.row,...Object.values(L.RW||{})]);
 rows.forEach(row=>window.__PROGRESS.push({row,land:L.id,units:()=>L.STEPS.flatMap(st=>st.skills.filter(id=>((L.RW||{})[id]||L.row)===row).map(id=>{const s=LK.sk(L.id,id);
  return{y:(L.Y||{})[id]??st.y,name:(L.SKN?L.SKN(id):id)+' ('+L.name+')',pas:s.done||!!s.chk,sec:s.done,go:{t:'K',land:L.id,si:L.STEPS.indexOf(st),id}}}))}))};


/* 14 Dec 2026: open one skill's lesson from the grown-ups dashboard, in ONE tap: the land opens, its own step card is tapped
   (so the land's own round, teaching and Back button are used), and the round practises that skill. A grown-up's tap may open a
   step she has not reached yet: no age or date is involved, and nothing else unlocks (the override lasts for this tap only). */
LK.openSkill=(land,si,id)=>{const L=LK.LANDS[land];if(!L||!L.STEPS[si])return false;LK.force={land,si};LK.focus={land,si,id};let ok=false;
 try{window.__ISLES.go('land',land);const app=document.getElementById('app');
  const c=land==='a-wri'?app.querySelector(`[data-w="${id}"]`):land==='a-show'?app.querySelector(`[data-t="${id}"]`):app.querySelector(`.lk-step[data-step="${si}"]`);
  if(c){c.click();ok=true}}finally{LK.force=null;LK.focus=null}return ok};
