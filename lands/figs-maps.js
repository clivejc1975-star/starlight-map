/* Real maps for the picture-fidelity library. Data: window.FGEO (lands/fig-geo.js, Natural Earth, public domain). */
(function(){
const P=PIC,G=()=>window.FGEO;
const SEA='#9fd3f0',LAND='#efe6cf',LINE='#8a7a5a',HL='#ff7a59',RIV='#2f7fd1';
/* map {m:'eu'|'world'|'am'|'uk', hl:[names], dots:[names], dotLabels:true, rivers:[names], lines:[...], wall:true, ukCountries:true} */
P.reg('map',o=>{const g=G()[o.m];const [W,H]=g.vb;let s=`<rect width="${W}" height="${H}" rx="14" fill="${SEA}"/>`;
 const hl=new Set(o.hl||[]);const k={eu:2.1,am:2.6,uk:2.0,world:1.15}[o.m];if(g.bg)for(const d of Object.values(g.bg))s+=`<path d="${d}" fill="#ddd5c0" stroke="${LINE}" stroke-width=".6"/>`;
 for(const [n,d] of Object.entries(g.c)){const on=hl.has(n);const ukcol=o.m==='uk'&&o.ukCountries?({England:'#f3e2b3',Scotland:'#d9ecc4',Wales:'#f5d0c5','Northern Ireland':'#d6d9f2'}[g.reg[n]]||LAND):LAND;
  s+=`<path d="${d}" fill="${on?HL:ukcol}" stroke="${on?'#a33b1d':LINE}" stroke-width="${on?1.6:(o.m==='uk'?0.5:0.8)}" stroke-linejoin="round"/>`}
 /* re-draw highlighted on top so its border is whole */
 for(const n of hl)if(g.c[n])s+=`<path d="${g.c[n]}" fill="none" stroke="#a33b1d" stroke-width="2"/>`;
 for(const r of o.rivers||[])if(g.r[r])s+=`<path d="${g.r[r]}" fill="none" stroke="${RIV}" stroke-width="${o.m==='uk'?2.2:2.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(o.wall&&g.hw)s+=`<polyline points="${g.hw.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#7a1f1f" stroke-width="4" stroke-dasharray="6 3"/>`+P.t(g.hw[2][0]+4,g.hw[2][1]-12,"Hadrian's Wall",{fs:13*k});
 if(o.m==='world'){const y=lat=>(H/2-lat*(H/180)).toFixed(1),x=lon=>(W/2+lon*(W/360)).toFixed(1);const L=o.lines||[];
  const hz=(lat,name,c,dash)=>`<line x1="0" x2="${W}" y1="${y(lat)}" y2="${y(lat)}" stroke="${c}" stroke-width="2"${dash?` stroke-dasharray="${dash}"`:''}/>`+(name?P.t(6,+y(lat)-5,name,{a:'start',fs:13,fill:c,hc:SEA}):'');
  if(L.includes('latlon')){for(let la=-60;la<=60;la+=30)s+=`<line x1="0" x2="${W}" y1="${y(la)}" y2="${y(la)}" stroke="#4a6c8a" stroke-width=".8" stroke-dasharray="2 4"/>`;for(let lo=-150;lo<=180;lo+=30)s+=`<line y1="0" y2="${H}" x1="${x(lo)}" x2="${x(lo)}" stroke="#4a6c8a" stroke-width=".8" stroke-dasharray="2 4"/>`}
  if(L.includes('tz'))for(let lo=-172.5;lo<=180;lo+=15)s+=`<line y1="0" y2="${H}" x1="${x(lo)}" x2="${x(lo)}" stroke="#6a4c93" stroke-width="1" stroke-dasharray="3 3"/>`;
  /* latitudes of the tropics and polar circles: 23.44° and 66.56° (Earth's axial tilt, 2026) */
  if(L.includes('polar'))s+=hz(66.56,o.names===false?'':'Arctic Circle','#2563a8','8 5')+hz(-66.56,o.names===false?'':'Antarctic Circle','#2563a8','8 5');
  if(L.includes('tropics'))s+=hz(23.44,o.names===false?'':'Tropic of Cancer','#b5532a','8 5')+hz(-23.44,o.names===false?'':'Tropic of Capricorn','#b5532a','8 5');
  if(L.includes('equator'))s+=hz(0,o.names===false?'':'Equator','#c0262d');
  if(L.includes('meridian'))s+=`<line y1="0" y2="${H}" x1="${x(0)}" x2="${x(0)}" stroke="#1d6b3a" stroke-width="2.2"/>`+(o.names===false?'':P.t(+x(0)+5,H-10,'Prime Meridian (Greenwich)',{a:'start',fs:13,fill:'#1d6b3a',hc:SEA}));
  if(L.includes('hemi'))s+=P.t(W-8,y(45),'Northern Hemisphere',{a:'end',fs:14,hc:SEA})+P.t(W-8,y(-45),'Southern Hemisphere',{a:'end',fs:14,hc:SEA})}
 for(const d of o.dots||[]){const p=g.p[d];if(!p)continue;const lbl=o.dotLabels===false?'':(o.lbl&&o.lbl[d])||d;const big=(o.star||[]).includes(d);
  s+=big?`<path d="M${p[0]} ${p[1]-9}l2.6 6.2 6.7.5-5.1 4.3 1.6 6.5-5.8-3.5-5.8 3.5 1.6-6.5-5.1-4.3 6.7-.5z" fill="#c0262d" stroke="#fff" stroke-width="1.2"/>`:`<circle cx="${p[0]}" cy="${p[1]}" r="${5*k}" fill="#c0262d" stroke="#fff" stroke-width="${1.6*k}"/>`;
  if(lbl)s+=P.t(p[0]+(p[0]>W*0.75?-9*k:9*k),p[1]+5*k,lbl,{a:p[0]>W*0.75?'end':'start',fs:14*k})}
 if(o.north!==false)s+=`<g transform="translate(${W-34*k},${42*k}) scale(${k})"><path d="M0 -24L8 6L0 0L-8 6Z" fill="#2b2140"/>${P.t(0,22,'N',{fs:15,fw:800,hc:SEA})}</g>`;
 const src={eu:'Natural Earth 1:50m countries (public domain), Lambert azimuthal equal-area',world:'Natural Earth 1:110m countries (public domain), plate carrée: latitude lines are true',am:'Natural Earth 1:50m countries (public domain)',uk:'Natural Earth 1:10m admin-1 (public domain), simplified'}[o.m];
 return P.wrap(W,H,s,{fid:4,kind:'map:'+o.m,src,alt:o.alt||'map',bg:false,cap:o.cap})},'Natural Earth');
})();
