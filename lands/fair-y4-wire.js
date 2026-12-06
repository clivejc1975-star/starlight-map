/* append Year 4 steps to the end of each Rainbow Fair stall (append-only keeps saved progress keys). Stalls that don't exist yet are left in Y4.pending. */
Y4.pending=[];for(const [id,steps] of Object.entries(Y4)){if(id==='pending')continue;const f=FAIR.find(x=>x.id===id);if(!f){Y4.pending.push(id);continue}
 for(const s of steps){if(f.steps.some(x=>x.name===s.name))throw new Error('duplicate step name '+id+' '+s.name);f.steps.push(s)}}
