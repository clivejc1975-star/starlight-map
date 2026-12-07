/* Discovery Academy: Year 3 to Year 6 breadth subjects (science, geography, history, reasoning, music, art).
   Built by the "Year 3 to 6" thread, 6 Dec 2026. Loads after lands/kit.js. Content files (acad-*.js) load after this one
   and call ACAD.topic(room, {id, name, y, skills:{skillId:{name, items|gen}}}).
   Progress is keyed by LK skill id: ids are prefixed per room, unique, and must never be renamed or reused.
   A bank item is [question, rightAnswer, [wrongAnswers...], optionalPictureHTML, optionalWhy].
   Pictures are only used where the picture cannot teach the wrong word. */
(function(){
const K=LK;
const ROOMS=[
 {id:'a-sci',name:'Science Lab',icon:'🔬',row:'sci',lede:'Experiments, living things and how the world works.'},
 {id:'a-geo',name:'Map Room',icon:'🧭',row:'geo',lede:'Countries, rivers, mountains and maps.'},
 {id:'a-his',name:'Time Gallery',icon:'🏺',row:'his',lede:'From the Stone Age to the ancient world.'},
 {id:'a-rsn',name:'Puzzle Chamber',icon:'🧩',row:'reason',lede:'Codes, patterns and brain-stretchers.'},
 {id:'a-mus',name:'Music School',icon:'🎼',row:'mus',lede:'Read music, hear the great composers.'},
 {id:'a-art',name:'Art Gallery',icon:'🖼️',row:'art',lede:'Great artists and how they worked.'}];
const YR=y=>['Reception','Year 1','Year 2','Year 3','Year 4','Year 5','Year 6'][y];
const R={};
ROOMS.forEach(r=>{const L={id:r.id,name:r.name,icon:r.icon,what:r.lede,hidden:true,row:r.row,STEPS:[],G:{},NM:{},Y:{},covers:'',
 SKN:id=>(L.NM[id]||id).replace(/^\S+ /,'')};R[r.id]={r,L};L.open=app=>roomHome(app,r.id);K.register(L);K.feed(L)});
const HUB={id:'acad',name:'Discovery Academy',icon:'🏛️',what:'Year 3 to 6 discoveries',STEPS:[],G:{},covers:'Year 3 to 6 science, geography, history, reasoning, music and art'};
K.register(HUB);

/* bank -> generator. 12+ distinct questions per skill is checked by the tests. */
const fromBank=items=>()=>{const it=K.pick(items);const [q,a,w,pic,why,sayAs]=it;const wr=K.shuffle(w).slice(0,3);const opts=K.shuffle([a,...wr]);
 return{key:q,say:q,sayAs:sayAs||null,html:pic||'',opts:opts.map(o=>K.esc(o)),hear:opts,ans:opts.indexOf(a),wordy:true,why:why||('It\'s '+a+'.')}};
window.ACAD={ROOMS,R,fromBank,
 topic(room,t){const L=R[room].L;const ids=Object.keys(t.skills);
  ids.forEach(id=>{const s=t.skills[id];if(L.G[id])throw new Error('duplicate skill '+room+'/'+id);
   L.G[id]=s.gen||fromBank(s.items);L.NM[id]=s.name;L.Y[id]=t.y;L.BANK=L.BANK||{};if(s.items)L.BANK[id]=s.items});
  L.STEPS.push({id:t.id,name:t.name,y:t.y,yr:YR(t.y),skills:ids});
  /* within a room, steps stay in year order: insert after the last step of the same or an earlier year */
  L.STEPS.sort((a,b)=>a.y-b.y)}};

function roomHome(app,id){const {r,L}=R[id];
 app.innerHTML=`<div class="lk ac-${id}"><h2>${r.icon} ${r.name}</h2><p class="lede">${r.lede}</p>
 <div class="lk-row" style="margin-bottom:14px"><button class="lk-pill" id="acBack">↩ Academy</button><button class="lk-big" id="acGo">▶ Carry on</button></div>${K.stepCards(L,x=>L.NM[x])}</div>`;
 const cfg={G:L.G,chip:x=>L.NM[x],back:()=>roomHome(app,id),endTitle:'Well done!',endIcon:r.icon};
 K.$('#acBack').onclick=()=>hub(app);
 K.$('#acGo').onclick=()=>K.round(app,L,K.curStep(L),cfg);
 K.$$('.lk-step',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(!K.stepOpen(L,i)){H.say('Finish the one before first!');return}K.round(app,L,i,cfg)})}
function hub(app){const extra=[['a-wri','✍️','Writing Desk'],['a-show','🌟','Show a Grown-up']].filter(x=>LK.LANDS[x[0]]);const rooms=ROOMS.filter(r=>R[r.id].L.STEPS.length);
 app.innerHTML=`<div class="lk"><h2>🏛️ Discovery Academy</h2><p class="lede">Pick a room to explore.</p><div class="ac-rooms">${rooms.map(r=>{const L=R[r.id].L,sk=L.STEPS.flatMap(s=>s.skills),d=sk.filter(x=>K.skPassed(L.id,x)).length;/* 7 Dec: competency, not the later-day check */
  return `<button class="ac-room" data-r="${r.id}"><span class="ie">${r.icon}</span><b>${r.name}</b><small>${d} of ${sk.length} learned</small>${window.PSHOW?PSHOW.bar(sk.map(x=>[L.id,x])):''}</button>`}).join('')}${extra.map(([id,ic,nm])=>{const L=LK.LANDS[id],sk=L.STEPS.flatMap(s=>s.skills),d=sk.filter(x=>K.sk(id,x).done).length;return `<button class="ac-room" data-r="${id}"><span class="ie">${ic}</span><b>${nm}</b><small>${d} of ${sk.length} done</small></button>`}).join('')}</div></div>`;
 K.$$('.ac-room',app).forEach(b=>b.onclick=()=>{const id=b.dataset.r;if(ACAD.custom&&ACAD.custom[id]){ACAD.custom[id](app);H.say(LK.LANDS[id].name);return}roomHome(app,id);H.say(R[id].r.name)})}
HUB.open=app=>{hub(app);H.say('Welcome to the Discovery Academy. Pick a room.')};
HUB.room=(app,id)=>roomHome(app,id);
const st=document.createElement('style');st.textContent=`
.ac-rooms{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;width:min(980px,100%)}
.ac-room{border-radius:26px;background:rgba(31,35,102,.92);border:4px solid #3d4299;padding:18px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;min-height:150px}
.ac-room .ie{font-size:60px;line-height:1}.ac-room b{font:800 26px 'Baloo 2',sans-serif;color:#ffe48a}.ac-room small{font-size:16px;color:#c8c6ff}
.ac-pic{font-size:20px;color:#e6e4ff;text-align:center}.ac-pic svg{max-width:100%;height:auto}`;document.head.appendChild(st);
})();
