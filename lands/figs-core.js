/* Picture fidelity library (thread "Raise picture quality as content gets harder", 6 Dec 2026).
   Parent's rule: supporting pictures get more detailed and more accurate as the CONTENT gets harder, in every subject.
   Fidelity levels (data-fid on every figure):
     1 emoji or icon  ·  2 drawn picture  ·  3 accurate labelled diagram (checked against a source, listed in data-src)
     4 real source: photograph, real artwork, real map data, real historical document.
   API (shared with the "Teach the method" thread): PIC.has(kind), PIC.fig(kind, params) -> HTML string, PIC.draw(kind, params, el).
   Every figure is a self-contained string, so it works inside LK rounds, Fair scenes and teach overlays. */
(function(){
const PIC=window.PIC={K:{},SRC:{}};
PIC.reg=(kind,fn,src)=>{PIC.K[kind]=fn;if(src)PIC.SRC[kind]=src};
PIC.has=k=>!!PIC.K[k];
PIC.fig=(k,p)=>{const f=PIC.K[k];if(!f)throw new Error('PIC: no figure '+k);return f(p||{})};
PIC.draw=(k,p,el)=>{el.innerHTML=PIC.fig(k,p);return el.firstElementChild};
PIC.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* wrap an SVG body as a figure. Diagrams are drawn as textbook plates: dark ink on warm paper, so labels read clearly. */
PIC.wrap=(w,h,inner,o={})=>`<figure class="pic${o.cls?' '+o.cls:''}" data-fid="${o.fid||3}" data-kind="${o.kind||''}" data-src="${PIC.esc(o.src||'')}"><svg viewBox="0 0 ${w} ${h}" width="${o.pw||w}" height="${o.ph||h}" role="img" aria-label="${PIC.esc(o.alt||o.kind||'diagram')}" font-family="Fredoka, system-ui, sans-serif">${o.bg===false?'':`<rect width="${w}" height="${h}" rx="14" fill="${o.bg||'#fdf8ee'}"/>`}${inner}</svg>${o.cap?`<figcaption>${o.cap}</figcaption>`:''}</figure>`;
/* text helper: label with white halo so it stays readable over lines */
PIC.t=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||15}" font-weight="${o.fw||600}" fill="${o.fill||'#2b2140'}" text-anchor="${o.a||'middle'}"${o.halo===false?'':` paint-order="stroke" stroke="${o.hc||'#fdf8ee'}" stroke-width="4" stroke-linejoin="round"`}${o.it?' font-style="italic"':''}>${PIC.esc(s)}</text>`;
/* leader line + label */
PIC.lab=(x1,y1,x2,y2,s,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2b2140" stroke-width="1.6"/><circle cx="${x1}" cy="${y1}" r="2.6" fill="#2b2140"/>`+PIC.t(x2+(o.a==='end'?-4:o.a==='middle'?0:4),y2+5,s,Object.assign({a:x2<x1?'end':'start'},o));
PIC.arrow=(x1,y1,x2,y2,o={})=>{const c=o.c||'#2b2140',w=o.w||3,a=Math.atan2(y2-y1,x2-x1),L=o.h||12;
 return `<line x1="${x1}" y1="${y1}" x2="${(x2-Math.cos(a)*L*.6).toFixed(1)}" y2="${(y2-Math.sin(a)*L*.6).toFixed(1)}" stroke="${c}" stroke-width="${w}"${o.dash?` stroke-dasharray="${o.dash}"`:''}/><path d="M${x2} ${y2}L${(x2-L*Math.cos(a-0.45)).toFixed(1)} ${(y2-L*Math.sin(a-0.45)).toFixed(1)}L${(x2-L*Math.cos(a+0.45)).toFixed(1)} ${(y2-L*Math.sin(a+0.45)).toFixed(1)}Z" fill="${c}"/>`};
/* real images (fid 4): files in img/, licence records in window.FIMG (lands/fig-img.js), credited on the grown-ups page */
PIC.img=(key,o={})=>{const m=(window.FIMG||{})[key];if(!m)return '';const cr=m.credit||'';
 return `<figure class="pic pic-img${o.cls?' '+o.cls:''}" data-fid="4" data-kind="img" data-src="${PIC.esc(m.page||'')}"><img src="img/${m.file}" alt="${PIC.esc(o.alt||'picture')}" width="${m.w}" height="${m.h}">${o.cap!==false?`<figcaption>${typeof o.cap==='string'?PIC.esc(o.cap):''}<small>${PIC.esc(cr)}</small></figcaption>`:''}</figure>`};
PIC.hasImg=k=>!!(window.FIMG||{})[k];
const css=`.pic{margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:4px;max-width:100%}
.pic svg{max-width:100%;height:auto;max-height:min(38vh,300px);display:block}
.pic-img img{max-width:min(100%,520px);max-height:min(36vh,300px);width:auto;height:auto;border-radius:12px;border:3px solid #fdf8ee;background:#fdf8ee;display:block}
.pic figcaption{font-size:15px;color:#e6e4ff;text-align:center;line-height:1.25}.pic figcaption small{display:block;font-size:11px;color:#a9a7d8}
.lk-panel .pic+.pic{margin-top:8px}.pic-row{display:flex;gap:8px;justify-content:center;flex-wrap:nowrap;align-items:flex-start;max-width:100%}.pic-row>.pic{flex:1 1 0;min-width:0}.pic-row .pic svg,.pic-row .pic-img img{max-height:min(24vh,180px);max-width:100%}
@media (max-height:760px){.pic svg{max-height:30vh}.pic-img img{max-height:28vh}.pic-row .pic svg,.pic-row .pic-img img{max-height:20vh}}
@media (max-height:700px){.pic svg{max-height:22vh}.pic-img img{max-height:22vh}.pic-row .pic svg,.pic-row .pic-img img{max-height:16vh}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();
