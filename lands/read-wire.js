/* Year 4 to 6 books (6 Dec 2026). STORY is keyed by index: APPEND ONLY, never reorder.
   Each book opens after the Year 3/4 tricky words stage (tw5) AND after the book before it (prev), so the books climb year by year with no jumps. */
{const g=RSTG.findIndex(x=>x.id==='tw5');if(g<0)throw new Error('read-wire: no tw5 stage');let prev=null;
 for(const b of Y4BOOKS.concat(Y56BOOKS)){STORY.push({...b,after:g,prev});prev=STORY.length-1}}
