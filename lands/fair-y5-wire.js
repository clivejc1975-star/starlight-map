/* append Year 5 steps to the end of each Rainbow Fair stall (append-only keeps saved progress keys). Stalls that don't exist yet are left in Y5.pending. */
Y5.pending=[];for(const [id,steps] of Object.entries(Y5)){if(id==='pending')continue;const f=FAIR.find(x=>x.id===id);if(!f){Y5.pending.push(id);continue}
 for(const s of steps){if(f.steps.some(x=>x.name===s.name))throw new Error('duplicate step name '+id+' '+s.name);f.steps.push(s)}}
