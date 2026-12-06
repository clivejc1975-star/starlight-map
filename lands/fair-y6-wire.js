/* append Year 6 steps to each Rainbow Fair stall (append-only). Ratio and algebra get their own new stall 'ra' (Pattern Tower).
   A stall that doesn't exist yet (wm before the merge) is left in Y6.pending. */
if(!FAIR.find(x=>x.id==='ra')){const st={id:'ra',name:'Pattern Tower',what:'Ratio and algebra',icon:'gem',steps:[]};FAIR.push(st);if(typeof STALLS!=='undefined'&&!STALLS.includes(st))STALLS.splice(FAIR.length-1,0,st);LADS['f-ra']=st.steps}
Y6.pending=[];for(const [id,steps] of Object.entries(Y6)){if(id==='pending')continue;const f=FAIR.find(x=>x.id===id);if(!f){Y6.pending.push(id);continue}
 for(const s of steps){if(f.steps.some(x=>x.name===s.name))throw new Error('duplicate step name '+id+' '+s.name);f.steps.push(s)}}
