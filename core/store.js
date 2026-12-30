/* ---------- saved progress ---------- */
const KEY='starlight-v2';
const fresh=()=>({v:2,updated:0,stars:0,stickers:[],voice:true,engine:'auto',rate:0.95,unlockAll:false,add:{lvl:0,ok:{},bad:{}},sub:{lvl:0,ok:{},bad:{}},mul:{},div:{},miss:[],wri:{t:{}},rea:{k:{},st:{},band:'Red',ph:{}},stick:true,lad:{},rec:2026});
let S=fresh();
const adopt=j=>{if(j&&j.v===2){const f=fresh();S=Object.assign(f,j);for(const w of['add','sub','wri','rea'])S[w]=Object.assign(f[w],S[w]||{});S.lad=S.lad||{};/* the parent 6 Dec: nothing opens without proof. The old Unlock everything switch is gone; a saved 'on' is switched off (automated tests may still set it) */if(!navigator.webdriver)S.unlockAll=false;try{migrate()}catch(e){}return true}return false};
try{adopt(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const TB=(w,k)=>S[w]['k'+k]||(S[w]['k'+k]={done:0,f:{}});
/* 29 Dec 2026: a fact is known when right first time and never missed; once missed, it needs two right (was two for every fact, 24 questions a table) */
const factOK=e=>!!e&&(e.ok>=2||e.ok>=1&&!e.bad);
const known=(w,k)=>range(12).filter(i=>factOK(TB(w,k).f['n'+(i+1)])).length;
/* 6 Dec: stalls (f-…) are counted separately on the map, so only adding and taking away here (they were counted twice) */
const piecesDone=()=>Object.keys(LADS).filter(w=>!w.startsWith('f-')).reduce((s,w)=>s+nPassed(w),0)+ORDER.reduce((s,k)=>s+TB('mul',k).done+TB('div',k).done,0);
const tableOpen=(w,k)=>{if(S.unlockAll)return true;const i=ix(k);if(w==='mul')return passed('add',TREQ[k])&&(i===0||TB('mul',ORDER[i-1]).done>=3);return TB('mul',k).done>=3};
let DB=null,syncNote='Saved on this laptop.',dbTimer=0;
function save(){S.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 if(DB){clearTimeout(dbTimer);dbTimer=setTimeout(()=>{DB.set(JSON.parse(JSON.stringify(S))).then(()=>{syncNote='Saved to your Claude account and this laptop.'},()=>{syncNote='Saved on this laptop. The account copy did not save just now.'})},1500)}}
function noteMiss(q){S.miss.unshift(q);S.miss=S.miss.slice(0,30)}

