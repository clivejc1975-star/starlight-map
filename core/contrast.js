/* core/contrast.js: every piece of child-facing text must reach WCAG 4.5:1 against everything behind it (tests/contrasttest.js).
   Loaded last, so these rules win over each land's own styles.
   1. Colour fixes for text that was too pale for its background (the parent 14 Dec: "That letter is in yellow and very hard to see").
   2. Locked tiles, steps and books no longer fade their TEXT with opacity; they go grey instead (grey keeps the brightness, so the words stay readable).
   3. Every label inside a picture (SVG text) gets a thin halo in black or white, whichever stands out more from its colour,
      so a label is readable whatever part of the picture it sits on. */
(function(){
const css=`
/* the code-breaking key and poems are cream cards inside the dark lesson card: their letters must be dark, not the lesson gold */
.tch-vis .pz-key b,.lk .pz-key b{color:#2a2160!important}
.tch-vis .poem b{color:#b0306a!important}
.poem u{color:#c2185b!important;border-bottom-color:#c2185b!important}
/* big pink buttons: deeper pink so the white words stand out */
.lk-big,.tch-go{background:linear-gradient(#d0267a,#a8165f)!important}
.tch-card.old .tch-go{background:#2d4a8a!important}
.oc-drum{background:radial-gradient(circle at 50% 40%,#c2185b,#a8165f 60%,#7a1048)!important}
.ck.go{background:#1e7a3e!important}
/* take-away lily pads: dark green numbers on a lighter pad */
.w-sub .bub{color:#0f3b1f!important;background:radial-gradient(circle at 40% 35%,#a8f0a4,#6fd07f)!important;text-shadow:none!important}
/* stepping stones (reading sounds and the times-table bridge): a deeper blue so the cream letters stand out */
.stone{background:radial-gradient(circle at 40% 30%,#4a50b8,#2f3490 80%)}
.stone.lit{background:radial-gradient(circle at 40% 30%,#fff6c4,#ffc44d 80%)}
.bridge .stone.here b{background:#2f3490;border-radius:14px;padding:0 10px}
/* storybook title and page number on the cream page */
.rtitle,.rpn{color:#5a4e8c!important}
/* locked things: grey instead of faded, so the words stay readable */
.tile.lock,.rbk.lock,.lk-step.lock,.dw-les.lock,.wtile.lock{opacity:1!important;filter:grayscale(.85)}
.tile.lock .num{color:#fff7e0!important}
/* wrong answers she has already tried: grey and crossed out, but still readable (they used to fade almost to nothing) */
.bub.no{opacity:1!important;filter:grayscale(1)}
.lk-opt.no,.lk-opt.gone,.tch-opt.no,.ryn.no,.rword.gone{opacity:.8!important;filter:grayscale(1)}
.bub.no span,.lk-opt.no,.lk-opt.gone,.tch-opt.no,.ryn.no,.rword.gone{text-decoration:line-through 3px}
/* the stable number sits over the roof: give it its own dark badge */
.stable .badge{background:#1f2366;border-radius:16px;padding:0 12px;line-height:1.2}
`;
const st=document.createElement('style');st.id='contrast-fix';st.textContent=css;
const add=()=>document.head.appendChild(st);/* re-append keeps it last even if a land adds styles later */
add();document.addEventListener('DOMContentLoaded',add);window.addEventListener('load',add);

/* picture labels: halo */
const P=c=>{const m=String(c).match(/rgba?\(([^)]+)\)/);if(!m)return null;const a=m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);return a};
const lin=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};const L=c=>.2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2]);
const halo=t=>{if(t.closest('[data-adult],.band.parent,#sky'))return;const cs=getComputedStyle(t);const f=P(cs.fill);if(!f||(f.length>3&&f[3]===0))return;
 const key=cs.fill;if(t.__halo===key)return;
 t.__halo=key;const l=L(f),hw=(1.05)/(l+.05),hb=(l+.05)/.05;
 t.style.stroke=hw>=hb?'#fff':'#000';t.style.strokeWidth='.22em';t.style.strokeLinejoin='round';t.style.paintOrder='stroke fill';t.style.strokeOpacity='1'};
let q=new Set(),pend=false;
const run=()=>{pend=false;const a=[...q];q=new Set();for(const n of a){if(!n.isConnected)continue;if(n.tagName==='text'||n.tagName==='tspan'&&false)halo(n);else if(n.querySelectorAll)n.querySelectorAll('svg text').forEach(halo)}};
const soon=n=>{q.add(n);if(!pend){pend=true;requestAnimationFrame(run);setTimeout(run,60)}};
window.__HALO=()=>{document.querySelectorAll('svg text').forEach(halo)};
const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(n=>{if(n.nodeType===1)soon(n)});else if(m.target.nodeType===1&&m.attributeName!=='style')soon(m.target)}});
const start=()=>{mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','fill']});soon(document.body)};
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
