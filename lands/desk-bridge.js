/* Writing Desk marking bridge (6 Dec 2026). The parent chose "Claude marks writing, you approve".
   Her iPad has no AI and makes no network call, so marking travels by FILE, carried by the grown-up:
   1. iPad grown-ups page: "Send writing to be marked" saves starlight-writing-<date>.json (share sheet: AirDrop, Mail, Files).
   2. Laptop (the Claude version): grown-ups page "Mark writing from the iPad" opens that file, Claude marks each piece,
      the grown-up approves a band (or leaves it for later), then "Save marks for the iPad" saves starlight-marks-<date>.json.
   3. iPad grown-ups page: "Load marks from the laptop" applies them. Approved bands count, same rule as acad-desk (expected or above passes).
   Pieces are matched by task id + the time she finished it, so a file can be loaded twice safely.
   Lives in its own file so acad-desk.js (Year 3 to 6 thread) stays untouched. Loaded right after acad-desk.js. */
(function(){if(!window.__APPROVALS||!window.LK)return;
const K=LK,A=window.__APPROVALS,BANDS=A.BANDS;
const hasClaude=()=>!!(window.claude&&window.claude.use);
const subs=()=>{const s=K.st('a-wri');s.subs=s.subs||[];return s.subs};
const keyOf=x=>x.id+'@'+x.at;
const day=()=>new Date().toISOString().slice(0,10);
const NM=id=>{try{return K.LANDS['a-wri'].NM[id]||id}catch(e){return id}};
async function saveFile(name,obj,msg){const text=JSON.stringify(obj);
 if(hasClaude()){try{const dl=await claude.use('downloads');if(dl){await dl.save({filename:name,data:text});msg('Saved '+name+'.');return true}}catch(e){if(e&&e.code==='declined'){msg('Not saved.');return false}}}
 const blob=new Blob([text],{type:'application/json'});let file=null;try{file=new File([blob],name,{type:'application/json'})}catch(e){}
 try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});msg('Shared '+name+'.');return true}}catch(e){if(e&&e.name==='AbortError'){msg('Cancelled.');return false}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);msg('Saved '+name+'.');return true}
function readFile(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{try{res(JSON.parse(r.result))}catch(e){rej(e)}};r.onerror=rej;r.readAsText(f)})}
/* pieces out of a writing file, or out of a full iPad backup */
function piecesFrom(j){if(j&&j.app==='starlight-writing'&&Array.isArray(j.pieces))return j.pieces;
 if(j&&j.app==='starlight-map'&&j.data){for(const k of Object.keys(j.data)){try{const S2=JSON.parse(j.data[k]);const w=S2&&S2.lands&&S2.lands['a-wri'];if(w&&w.subs)return w.subs.filter(x=>!x.ok).map(x=>({id:x.id,at:x.at,text:x.text}))}catch(e){}}}
 return null}
/* ---- iPad side: send pieces out, apply marks back ---- */
function applyMarks(j){if(!j||j.app!=='starlight-marks'||!Array.isArray(j.marks))return -1;let n=0;const S=subs();
 j.marks.forEach(m=>{const x=S.find(s=>keyOf(s)===m.key);if(!x||x.ok)return;
  if(m.mark&&typeof m.mark.band==='number')x.mark={band:Math.max(0,Math.min(3,m.mark.band|0)),strengths:(m.mark.strengths||[]).slice(0,2).map(String),next:(m.mark.next||[]).slice(0,2).map(String)};
  if(typeof m.approved==='number'){x.ok=true;x.band=Math.max(0,Math.min(3,m.approved|0));x.approvedAt=m.approvedAt||Date.now();const k=K.sk('a-wri',x.id);if(x.band>=2){k.done=true;k.chk=null}}
  n++});H.save();return n}
function ipadPanel(box,refresh){const pend=subs().filter(x=>!x.ok),unmarked=pend.filter(x=>!x.mark);
 box.innerHTML=`<h3>✍️ Marking by Claude on your laptop</h3><p>This iPad has no AI. ${pend.length?`${pend.length} piece${pend.length>1?'s':''} waiting${unmarked.length?`, ${unmarked.length} not marked yet`:''}.`:'Nothing waiting.'} Send the writing to your laptop, open the Starlight Map there, and use <b>Mark writing from the iPad</b>. Then bring the marks file back here.</p>
 <div class="lk-row"><button class="lk-pill on" id="dbSend" ${pend.length?'':'disabled'}>📤 Send writing to be marked</button><label class="lk-pill" style="cursor:pointer"><input type="file" id="dbLoad" accept=".json,application/json" hidden>📥 Load marks from the laptop</label></div><p class="note" id="dbMsg"></p>`;
 const msg=t=>box.querySelector('#dbMsg').textContent=t;
 box.querySelector('#dbSend').onclick=()=>saveFile('starlight-writing-'+day()+'.json',{app:'starlight-writing',v:1,at:new Date().toISOString(),pieces:pend.map(x=>({id:x.id,at:x.at,text:x.text}))},msg);
 box.querySelector('#dbLoad').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;let n=-1;try{n=applyMarks(await readFile(f))}catch(err){}if(n<0){msg('That file is not a marks file from the laptop.');return}refresh();box.querySelector('#dbMsg').textContent=n?`Loaded marks for ${n} piece${n>1?'s':''}.`:'Those marks were already loaded.'}}
/* ---- laptop side: Claude marks, grown-up approves, marks go back ---- */
const IBX='starlight-marking-inbox';
const inbox=()=>{try{return JSON.parse(localStorage.getItem(IBX))||[]}catch(e){return[]}};
const setInbox=v=>{try{localStorage.setItem(IBX,JSON.stringify(v))}catch(e){}};
function laptopPanel(box){const ib=inbox();
 box.innerHTML=`<h3>📥 Mark writing from the iPad</h3><p>Open the writing file sent from her iPad. Claude marks each piece; you choose the band. Then save the marks file and load it on the iPad.</p>
 <div class="lk-row"><label class="lk-pill on" style="cursor:pointer"><input type="file" id="dbIn" accept=".json,application/json" hidden>📂 Open writing from the iPad</label>${ib.length?'<button class="lk-pill on" id="dbOut">💾 Save marks for the iPad</button><button class="lk-pill" id="dbClr">Clear this list</button>':''}</div><p class="note" id="dbMsg"></p><div id="dbList"></div>`;
 const msg=t=>box.querySelector('#dbMsg').textContent=t,list=box.querySelector('#dbList');
 list.innerHTML=ib.map((p,i)=>`<div class="ap-w"><b></b><p class="ap-t"></p><p class="dbm"></p><ul></ul><div class="lk-row">${BANDS.map((b,k)=>`<button class="lk-pill ${p.approved===k?'on':''}" data-i="${i}" data-b="${k}">${b}</button>`).join('')}</div></div>`).join('');
 [...list.querySelectorAll('.ap-w')].forEach((w,i)=>{const p=ib[i];w.querySelector('b').textContent=NM(p.id);w.querySelector('.ap-t').textContent=p.text;
  w.querySelector('.dbm').textContent=p.mark?`Claude's mark: ${BANDS[p.mark.band]}.`+(typeof p.approved==='number'?` You approved: ${BANDS[p.approved]}.`:' Tap a band to approve.'):(p.err?'Claude could not mark this one. Choose a band yourself.':'Marking…');
  const ul=w.querySelector('ul');if(p.mark){p.mark.strengths.forEach(s=>{const li=document.createElement('li');li.textContent='👍 '+s;ul.appendChild(li)});p.mark.next.forEach(s=>{const li=document.createElement('li');li.textContent='➡️ '+s;ul.appendChild(li)})}});
 list.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const v=inbox();const p=v[+b.dataset.i];p.approved=+b.dataset.b;p.approvedAt=Date.now();setInbox(v);laptopPanel(box)});
 const out=box.querySelector('#dbOut');if(out)out.onclick=()=>saveFile('starlight-marks-'+day()+'.json',{app:'starlight-marks',v:1,at:new Date().toISOString(),marks:inbox().map(p=>({key:p.key,mark:p.mark||null,approved:typeof p.approved==='number'?p.approved:undefined,approvedAt:p.approvedAt}))},msg);
 const clr=box.querySelector('#dbClr');if(clr)clr.onclick=()=>{setInbox([]);laptopPanel(box)};
 box.querySelector('#dbIn').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;let ps=null;try{ps=piecesFrom(await readFile(f))}catch(err){}
  if(!ps){msg('That file is not writing from the iPad.');return}
  const v=inbox();let added=0;ps.forEach(p=>{const key=p.id+'@'+p.at;if(!v.find(x=>x.key===key)){v.push({key,id:p.id,at:p.at,text:String(p.text||'').slice(0,20000),mark:null});added++}});setInbox(v);
  msg(added?`Opened ${added} new piece${added>1?'s':''}. Claude is marking…`:'Those pieces are already here.');laptopPanel(box);
  for(const p of inbox().filter(x=>!x.mark&&!x.err)){let m=null;try{m=await A.mark({id:p.id,text:p.text})}catch(err){}const v2=inbox(),q=v2.find(x=>x.key===p.key);if(!q)continue;if(m)q.mark=m;else q.err=true;setInbox(v2);laptopPanel(box)}
  box.querySelector('#dbMsg').textContent='Marked. Choose a band for each, then save the marks for the iPad.'}}
/* mount under the approvals panel, in its own box so the panel's own redraws never wipe it */
const r0=A.render;A.render=function(el){const out=r0.apply(this,arguments);try{let box=el.parentNode&&el.parentNode.querySelector(':scope > .db-box');
 if(!box){box=document.createElement('div');box.className='db-box ap';el.parentNode.insertBefore(box,el.nextSibling)}
 const refresh=()=>{r0(el);hasClaude()?laptopPanel(box):ipadPanel(box,refresh)};hasClaude()?laptopPanel(box):ipadPanel(box,refresh)}catch(e){}return out};
window.__DESKBRIDGE={applyMarks,piecesFrom,inbox,keyOf};
})();
