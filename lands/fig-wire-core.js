/* Picture-fidelity wiring and spec (loads after every land and after figs-*.js, before the fig-wire-*.js subject files).
   Never renames a step or skill and never changes step order: it only adds a figure to the question a generator already makes,
   or (for a step whose question is about a diagram) swaps the generator for one that draws the diagram, under the SAME skill id.

   THE LADDER (parent's rule, 6 Dec 2026): fidelity follows the level of the CONTENT, not her age.
     levels: 0 none, 1 emoji/icon, 2 drawn picture, 3 accurate labelled diagram, 4 real source (photo, artwork, real map data).
   LADDER[subject][year] is the minimum level for a step that NEEDS a picture. Year index: 0 Reception ... 6 Year 6.
   Steps that do not need a picture are declared with need:false and a reason (e.g. maths number work moves to symbols on purpose). */
(function(){
const LADDER={
 sci:  [1,1,2,3,3,3,3],   // science: childlike pictures first, accurate labelled diagrams from Year 3
 body: [1,2,2,3,3,3,3],   // human body: real anatomy from Year 3 (skeleton, digestion, heart)
 geo:  [1,2,3,4,4,4,4],   // maps: real map data from Year 2 world maps on
 his:  [1,1,2,3,3,3,3],   // history: to-scale timelines and real sources (artefacts, documents) from Year 3
 art:  [1,4,4,4,4,4,4],   // art: when an artist or artwork is named, show the real work (where copyright allows)
 mus:  [1,1,3,3,3,3,3],   // music: real engraved notation from Year 2
 nvr:  [1,2,2,3,3,3,3],   // reasoning shapes: precisely drawn figures from Year 3
 geom: [1,2,2,3,3,3,3],   // maths geometry, measures, statistics: exact diagrams from Year 3
 lang: [1,1,1,1,1,1,1],   // French vocabulary: a picture is a meaning cue; emoji is enough
 comp: [1,2,2,2,2,2,2], dt:[1,2,2,3,3,3,3]};
const SPEC={};            // key 'land/skill' -> {subj, y, need, min, cov, why}
const W=window.PICW={LADDER,SPEC,
 /* declare what a step needs. need:false requires why. */
 spec(land,id,o){SPEC[land+'/'+id]=Object.assign({need:true,cov:0.8},o);if(o.need===false&&!o.why)throw new Error('PICW.spec: need:false needs a why '+land+'/'+id)},
 /* add a figure to an LK land skill. fn(Q) returns figure HTML or '' (Q.key / Q.say hold the question). mode 'before' puts it above existing html. */
 lk(land,id,fn,o={}){const L=LK.LANDS[land];if(!L||!L.G||!L.G[id])throw new Error('PICW.lk: no skill '+land+'/'+id);const g0=L.G[id];
  L.G[id]=function(){const Q=g0.apply(this,arguments);try{const f=fn(Q);if(f)Q.html=o.replace?f:(Q.html?(o.after?Q.html+f:f+Q.html):f)}catch(e){console.warn('PICW',land,id,e)}return Q};L.G[id].__pic=1;return g0},
 /* replace an LK generator (same skill id, same progress key) */
 lkGen(land,id,gen){const L=LK.LANDS[land];if(!L||!L.G[id])throw new Error('PICW.lkGen: no skill '+land+'/'+id);L.G[id]=gen;L.G[id].__pic=1;if(L.BANK)delete L.BANK[id]},
 /* add a figure to a Rainbow Fair / Bee step, found by stall id and step NAME (names are the progress keys, never renamed) */
 fair(stall,name,fn,o={}){const f=STALLS.find(x=>x.id===stall);const st=f&&f.steps.find(x=>x.name===name);if(!st)throw new Error('PICW.fair: no step '+stall+'/'+name);const g0=st.gen;
  st.gen=function(){const Q=g0.apply(this,arguments);try{const h=fn(Q);if(h)Q.scene=o.replace||!Q.scene?h:(o.after?Q.scene+h:h+Q.scene)}catch(e){console.warn('PICW',stall,name,e)}return Q};st.gen.__pic=1},
 /* level of the best figure in an HTML string: data-fid wins; plain svg = 2; emoji only = 1; nothing = 0 */
 level(html){html=String(html||'');const m=[...html.matchAll(/data-fid="(\d)"/g)].map(x=>+x[1]);if(m.length)return Math.max(...m);if(/<svg|<img/.test(html))return 2;if(/\p{Extended_Pictographic}/u.test(html.replace(/<[^>]+>/g,'')))return 1;return 0}};
})();
