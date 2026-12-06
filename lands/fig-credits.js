/* Grown-ups page: where every picture comes from (licences need the credit shown). Picture-fidelity thread, 6 Dec 2026. */
(function(){if(typeof wParent!=='function')return;const _wp=wParent;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FIXED=[
 ['Maps','Natural Earth (naturalearthdata.com), public domain, via the world-atlas package. Projected and simplified for the app.'],
 ['Music notation','Bravura music font by Steinberg Media Technologies, SIL Open Font Licence 1.1; glyph outlines taken from VexFlow 4.2.3 (MIT licence).'],
 ['Eatwell Guide proportions','Public Health England / Office for Health Improvement and Disparities, Eatwell Guide (gov.uk), Open Government Licence v3.0.'],
 ['Diagrams','All other diagrams are drawn for the app and checked against the source named on each figure (hover or long-press shows it).']];
wParent=function(){_wp();const app=document.getElementById('app')||document.body;const F=window.FIMG||{};
 const imgs=Object.entries(F).sort((a,b)=>String(a[1].alt||a[0]).localeCompare(String(b[1].alt||b[0])));
 const rows=imgs.map(([k,v])=>`<li><b>${esc(v.alt||k)}</b>: ${esc(v.credit||'')}${v.page?` (<a href="${esc(v.page)}" target="_blank" rel="noopener">source</a>`:''}${v.licence_url&&v.licence!=='Public domain'?`, <a href="${esc(v.licence_url)}" target="_blank" rel="noopener">licence</a>`:''}${v.page?')':''}</li>`).join('');
 app.insertAdjacentHTML('beforeend',`<details class="note" id="picCredits"><summary><b>Picture sources and credits</b></summary><p>Pictures get more accurate as the work gets harder: icons at Reception, drawn pictures in Years 1 and 2, accurate labelled diagrams, real maps and real artworks from Year 3. Works by artists still in copyright are not shown.</p><ul>${FIXED.map(([a,b])=>`<li><b>${a}</b>: ${b}</li>`).join('')}</ul>${imgs.length?`<p><b>Photos and artworks (${imgs.length})</b>, from Wikimedia Commons. They are resized to fit, and the flute, clarinet, oboe and bassoon photos are turned sideways. Licence terms are on each source page:</p><ul>${rows}</ul>`:''}</details>`)}})();
