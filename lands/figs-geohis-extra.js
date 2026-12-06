/* Geography and history extra figures (geohis worker, 6 Dec 2026). Loads after figs-hum.js and fig-geo.js.
   Unlabelled "question" versions of labelled diagrams (so a label never prints the answer), an OS-style grid with
   six-figure tenths, contour and scale figures, KS1 drawn scenes and plan maps, and a few extra plate-carree points. */
(function(){
const P=PIC,t=P.t,W=(w,h,s,o)=>P.wrap(w,h,s,o);const INK='#2b2140';
/* extra world points: the world map is plate carree (x = W/2 + lon*W/360, y = H/2 - lat*H/180), so a point is exact from lon/lat */
const G=window.FGEO;if(G&&G.world){const [Wd,Hd]=G.world.vb;const pc=(lo,la)=>[+(Wd/2+lo*Wd/360).toFixed(1),+(Hd/2-la*Hd/180).toFixed(1)];
 Object.assign(G.world.p,{Nairobi:pc(36.82,-1.29),Serengeti:pc(34.83,-2.33),Siberia:pc(100,70),Mumbai:pc(72.88,19.08)})}
const ring=(x,y,r=16)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c0262d" stroke-width="3.5" stroke-dasharray="5 3"/>`;

/* ---- compass rose: only N, E, S, W printed; the in-between points are left for the child; optional red "facing" arrow ---- */
P.reg('compass4',o=>{const cx=150,cy=150;let s='';const pts=[['N',0],['NE',45],['E',90],['SE',135],['S',180],['SW',225],['W',270],['NW',315]];
 pts.forEach(([n,a])=>{const big=a%90===0,L=big?110:72,r=a*Math.PI/180;s+=`<path d="M${cx} ${cy}L${(cx+11*Math.sin(r+Math.PI/2)).toFixed(1)} ${(cy-11*Math.cos(r+Math.PI/2)).toFixed(1)}L${(cx+L*Math.sin(r)).toFixed(1)} ${(cy-L*Math.cos(r)).toFixed(1)}Z" fill="${big?INK:'#8a7a5a'}"/><path d="M${cx} ${cy}L${(cx+11*Math.sin(r-Math.PI/2)).toFixed(1)} ${(cy-11*Math.cos(r-Math.PI/2)).toFixed(1)}L${(cx+L*Math.sin(r)).toFixed(1)} ${(cy-L*Math.cos(r)).toFixed(1)}Z" fill="${big?'#6a6280':'#c8bfa3'}"/>`;
  if(big)s+=t((cx+(L+20)*Math.sin(r)).toFixed(1),(cy-(L+20)*Math.cos(r)+6).toFixed(1),n,{fs:20,fw:800})});
 if(o.face){const a=pts.find(p=>p[0]===o.face)[1]*Math.PI/180;s+=P.arrow(cx,cy,cx+92*Math.sin(a),cy-92*Math.cos(a),{c:'#c0262d',w:5,h:16})+t(cx,318,'red arrow: the way you face at the start',{fs:12,it:true})}
 s+=`<circle cx="${cx}" cy="${cy}" r="8" fill="#fdf8ee" stroke="${INK}" stroke-width="2"/>`;
 return W(300,o.face?330:300,s,{kind:'compass4',alt:'eight-point compass rose',src:'Eight-point compass rose (N, NE, E, SE, S, SW, W, NW)'})});

/* ---- river course, unlabelled; o.mark rings one feature ---- */
const RIVM={source:[70,50],mouth:[590,278],tributary:[240,80],meander:[300,170],estuary:[560,270],floodplain:[430,262],oxbow:[300,262]};
P.reg('riverQ',o=>{let s=`<rect width="620" height="330" rx="14" fill="#e8f1d8"/><path d="M0 0 L190 0 L150 90 L60 110 L0 90Z" fill="#b9a98a"/><path d="M40 20 l20 -14 18 14Z M90 18 l22 -16 20 16Z" fill="#fff" stroke="#8a7a5a"/>`;
 s+=`<path d="M470 330 L620 200 L620 330Z" fill="#5ea7de"/>`;
 s+=`<path d="M210 215 C260 240 330 230 380 200 C420 180 450 240 500 270 L480 300 C430 280 400 220 370 240 C320 270 250 270 200 240Z" fill="#cfe2a5" opacity=".7"/>`;
 s+=`<path d="M70 50 C100 90 120 100 170 120 C230 140 200 190 260 200 C330 210 300 140 370 150 C430 160 400 230 470 250 C520 262 560 270 600 280" fill="none" stroke="#3a86c8" stroke-width="7" stroke-linecap="round"/>`;
 s+=`<path d="M240 40 C250 80 250 120 218 176" fill="none" stroke="#3a86c8" stroke-width="4"/><path d="M280 260 C300 240 330 250 320 270 C310 290 280 285 280 260Z" fill="none" stroke="#3a86c8" stroke-width="4"/>`;
 if(o.mark&&RIVM[o.mark]){const [x,y]=RIVM[o.mark];s+=ring(x,y,o.mark==='floodplain'||o.mark==='meander'?34:22)}
 return W(620,330,s,{kind:'riverQ',alt:'a river from the hills to the sea',src:'River landforms from source to mouth (KS2 geography), unlabelled',bg:false})});

/* ---- volcano cross-section, unlabelled; o.mark rings one part ---- */
const VOLM={crater:[280,72,26],lava:[380,200,30],vent:[280,180,24],magma:[280,300,40],ash:[300,36,40]};
P.reg('volcanoQ',o=>{let s=`<rect width="560" height="330" rx="14" fill="#dff0fb"/><rect y="250" width="560" height="80" fill="#a88f5c"/><path d="M80 250 L250 70 L310 70 L480 250Z" fill="#8c7b6a" stroke="${INK}" stroke-width="2"/>`;
 for(let i=0;i<4;i++)s+=`<path d="M${120+i*20} ${250-i*45} L${440-i*20} ${250-i*45}" stroke="#6f6152" stroke-width="1" stroke-dasharray="3 4"/>`;
 s+=`<ellipse cx="280" cy="300" rx="90" ry="22" fill="#ff6b2b" stroke="#a33b1d" stroke-width="2"/><path d="M272 280 L268 72 L292 72 L288 280Z" fill="#ff6b2b"/><path d="M320 150 C360 160 380 190 395 235" stroke="#ff6b2b" stroke-width="8" fill="none"/>`;
 s+=`<g fill="#7b7b7b" opacity=".85"><circle cx="270" cy="40" r="22"/><circle cx="300" cy="28" r="26"/><circle cx="330" cy="44" r="20"/></g>`;
 if(o.mark&&VOLM[o.mark]){const [x,y,r]=VOLM[o.mark];s+=ring(x,y,r)}
 return W(560,330,s,{kind:'volcanoQ',alt:'inside a volcano',src:'Composite volcano cross-section (KS2 geography), unlabelled',bg:false})});

/* ---- OS-style grid: 4 squares each way, real 4- and 6-figure readings (eastings first). feat [[E,N,key]]: 4-figure =
   square's south-west corner (symbol drawn in the middle of the square); 6-figure = exact point in tenths. ---- */
const osym=(k,x,y)=>{const f=P.fig('osSym',{k});const m=f.match(/fill="#fdf8ee"\/>([\s\S]*)<\/svg>/);return `<g transform="translate(${(x-80).toFixed(1)} ${(y-55).toFixed(1)})">${m?m[1]:''}</g>`};
P.reg('osGridQ',o=>{const e0=o.e0,n0=o.n0,N=4,u=90,x0=56,y0=20,six=!!o.six;let s=`<rect x="${x0}" y="${y0}" width="${N*u}" height="${N*u}" fill="#fffef4"/>`;
 /* a stream (OS blue), drawn first so symbols sit on top */
 s+=`<path d="M${x0} ${y0+300} C${x0+80} ${y0+262} ${x0+150} ${y0+312} ${x0+N*u} ${y0+250}" fill="none" stroke="#2f8be0" stroke-width="4"/>`;
 for(let i=0;i<=N;i++){s+=`<line x1="${x0+i*u}" y1="${y0}" x2="${x0+i*u}" y2="${y0+N*u}" stroke="#2f6fb5" stroke-width="1.6"/><line x1="${x0}" y1="${y0+i*u}" x2="${x0+N*u}" y2="${y0+i*u}" stroke="#2f6fb5" stroke-width="1.6"/>`;
  s+=t(x0+i*u,y0+N*u+20,String(e0+i).padStart(2,'0'),{fs:15,fw:800,fill:'#2f6fb5'})+t(x0-10,y0+(N-i)*u+5,String(n0+i).padStart(2,'0'),{fs:15,fw:800,fill:'#2f6fb5',a:'end'})}
 if(six&&o.at){const ex=Math.floor(o.at[0]/10)-e0,ny=Math.floor(o.at[1]/10)-n0;for(let i=1;i<10;i++){const X=x0+ex*u+i*u/10,Y=y0+(N-ny)*u-i*u/10;
  s+=`<line x1="${X}" y1="${y0+N*u}" x2="${X}" y2="${y0+N*u-(i===5?12:7)}" stroke="#2f6fb5" stroke-width="1.2"/><line x1="${X}" y1="${y0+(N-ny)*u}" x2="${X}" y2="${y0+(N-ny-1)*u}" stroke="#2f6fb5" stroke-width=".5" stroke-dasharray="2 3"/>`;
  s+=`<line x1="${x0}" y1="${Y}" x2="${x0+(i===5?12:7)}" y2="${Y}" stroke="#2f6fb5" stroke-width="1.2"/><line x1="${x0+ex*u}" y1="${Y}" x2="${x0+(ex+1)*u}" y2="${Y}" stroke="#2f6fb5" stroke-width=".5" stroke-dasharray="2 3"/>`}}
 for(const [E,Nn,k] of o.feat||[]){const px=six?x0+(E-e0*10)*u/10:x0+(E-e0)*u+u/2,py=six?y0+N*u-(Nn-n0*10)*u/10:y0+N*u-((Nn-n0)*u+u/2);s+=osym(k,px,py)}
 if(o.words!==false)s+=t(x0+N*u/2,y0+N*u+44,'eastings (along the corridor first) →',{fs:12})+`<text x="16" y="${y0+N*u/2}" font-size="12" font-weight="600" fill="${INK}" transform="rotate(-90 16 ${y0+N*u/2})" text-anchor="middle">northings (then up the stairs) →</text>`;
 if(o.north)s+=`<g transform="translate(${x0+N*u+24} 44)"><path d="M0 -20L7 6L0 0L-7 6Z" fill="${INK}"/>${t(0,22,'N',{fs:14,fw:800})}</g>`;
 return W(470,440,s,{kind:'osGridQ',alt:'grid map',src:'Ordnance Survey National Grid convention: eastings (across) first, then northings (up); 6-figure = tenths of a square'})});

/* ---- contours in plan: close lines on the west side (steep), wide apart on the east (gentle). Heights in metres. ---- */
P.reg('contours',o=>{let s=`<rect width="420" height="260" rx="14" fill="#fffef4"/>`;
 /* west edges 8 px apart (steep), east edges 60 px apart (gentle) */
 [[30,390,100],[38,330,82],[46,270,66],[54,210,50],[62,150,36]].forEach(([w,e,ry],i)=>{s+=`<ellipse cx="${(w+e)/2}" cy="130" rx="${(e-w)/2}" ry="${ry}" fill="none" stroke="#c87533" stroke-width="2"/>`+t(e-6,134,String(50+i*50),{fs:11,fill:'#c87533',a:'end'})});
 s+=t(330,28,'heights in metres',{fs:12,it:true})+t(40,250,'W',{fs:13,fw:800})+t(390,250,'E',{fs:13,fw:800});
 return W(420,260,s,{kind:'contours',alt:'contour lines',src:'OS contour convention: brown lines join places of equal height; 50 m interval here'})});
/* ---- scale bars and north arrow ---- */
P.reg('scaleBar',o=>{const sc=o.scales||[25000];let s='';sc.forEach((d,i)=>{const cmPerKm=100000/d,px=38;const y=46+i*70;/* 1 cm drawn as 38 px */
  s+=t(20,y-14,`Scale 1 : ${d.toLocaleString('en-GB').replace(/,/g,' ')}`,{a:'start',fs:14,fw:700});
  const L=cmPerKm*px;s+=`<rect x="20" y="${y}" width="${L.toFixed(1)}" height="10" fill="${INK}"/><path d="M20 ${y-4}v18M${(20+L).toFixed(1)} ${y-4}v18" stroke="${INK}" stroke-width="1.5"/>`+t(20,y+30,'0',{fs:12})+t(20+L+8,y+9,`1 km (${cmPerKm} cm on the map)`,{a:'start',fs:12})});
 if(o.north)s+=`<g transform="translate(440 ${sc.length*70-4})"><path d="M0 -26L9 8L0 0L-9 8Z" fill="${INK}"/>${t(0,28,'N',{fs:16,fw:800})}</g>`;
 return W(480,40+sc.length*70,s,{kind:'scaleBar',alt:'map scale bar',src:'Map scale: 1:25 000 means 1 cm = 25 000 cm = 250 m, so 4 cm = 1 km; 1:250 000 means 0.4 cm = 1 km'})});
/* ---- KS1 geography words: small drawn scenes (no words in the picture) ---- */
const SK='#cfe9f7',GR='#9ccf72',SEA='#4f9fdc',SAND='#f3d98b';
const tree=(x,y,r=12)=>`<rect x="${x-2}" y="${y}" width="4" height="${r}" fill="#7a5230"/><circle cx="${x}" cy="${y-2}" r="${r}" fill="#3c9a46"/>`;
const house=(x,y,w=26,c='#e9a06b')=>`<rect x="${x}" y="${y}" width="${w}" height="${w*0.8}" fill="${c}" stroke="${INK}" stroke-width="1"/><path d="M${x-3} ${y}L${x+w/2} ${y-w*0.55}L${x+w+3} ${y}Z" fill="#b5483b" stroke="${INK}" stroke-width="1"/><rect x="${x+w*0.4}" y="${y+w*0.4}" width="${w*0.22}" height="${w*0.4}" fill="#5b3a29"/>`;
const waves=(y,c='#fff')=>`<path d="M10 ${y} q8 -5 16 0 t16 0 M60 ${y+8} q8 -5 16 0 t16 0 M110 ${y-2} q8 -5 16 0 t16 0" stroke="${c}" stroke-width="2" fill="none"/>`;
const SCN={
 beach:`<rect width="160" height="40" fill="${SK}"/><rect y="40" width="160" height="18" fill="${SEA}"/><path d="M0 58 Q60 50 160 60 L160 120 L0 120Z" fill="${SAND}"/><circle cx="30" cy="96" r="3" fill="#c9b07a"/><circle cx="120" cy="104" r="4" fill="#c9b07a"/><path d="M90 108 L96 80" stroke="#7a5230" stroke-width="2"/><path d="M78 84 Q96 64 114 84Z" fill="#e85d75"/><rect x="30" y="74" width="22" height="16" fill="#f39c12" rx="2"/><path d="M36 74 q5 -8 10 0" stroke="#f39c12" stroke-width="2" fill="none"/><circle cx="130" cy="20" r="10" fill="#ffd43b"/>`,
 cliff:`<rect width="160" height="120" fill="${SK}"/><rect y="80" width="160" height="40" fill="${SEA}"/>${waves(98)}<path d="M0 30 L70 30 L74 50 L68 70 L76 120 L0 120Z" fill="#a8916b" stroke="#6f5d42" stroke-width="1.5"/><path d="M0 26 L72 26 L70 32 L0 32Z" fill="${GR}"/><path d="M20 50 l20 4 M10 80 l30 -4 M40 100 l20 2" stroke="#6f5d42" stroke-width="1.5"/>`,
 forest:`<rect width="160" height="120" fill="${SK}"/><rect y="90" width="160" height="30" fill="${GR}"/>${[[14,70],[36,64],[58,72],[80,62],[102,70],[124,64],[146,72],[25,90],[69,92],[113,90],[150,92]].map(([x,y])=>tree(x,y,14)).join('')}`,
 mountain:`<rect width="160" height="120" fill="${SK}"/><path d="M0 120 L55 24 L80 60 L105 14 L160 120Z" fill="#8d8d9a" stroke="#5c5c68" stroke-width="1.5"/><path d="M45 42 L55 24 L65 42 L58 38 L52 44Z M95 32 L105 14 L116 34 L108 30 L101 36Z" fill="#fff"/><rect y="108" width="160" height="12" fill="${GR}"/>`,
 river:`<rect width="160" height="120" fill="${GR}"/><path d="M20 0 C30 30 90 30 80 60 C70 90 120 100 130 120" stroke="${SEA}" stroke-width="16" fill="none"/>${tree(30,70)}${tree(130,40)}${tree(120,70,10)}`,
 sea:`<rect width="160" height="44" fill="${SK}"/><rect y="44" width="160" height="76" fill="${SEA}"/>${waves(60)}${waves(84)}${waves(106)}<path d="M100 40 l14 0 -4 6 -8 0Z M107 40 v-14 l8 10Z" fill="#fff" stroke="${INK}" stroke-width="1"/>`,
 island:`<rect width="160" height="120" fill="${SEA}"/>${waves(20)}${waves(104)}<ellipse cx="80" cy="72" rx="46" ry="18" fill="${SAND}"/><ellipse cx="80" cy="68" rx="30" ry="10" fill="${GR}"/><path d="M80 66 Q76 46 84 34" stroke="#7a5230" stroke-width="4" fill="none"/><path d="M84 34 q-18 -4 -24 8 M84 34 q16 -6 24 6 M84 34 q-6 -14 -18 -14 M84 34 q8 -14 20 -12" stroke="#3c9a46" stroke-width="5" fill="none"/>`,
 soil:`<rect width="160" height="34" fill="${SK}"/><rect y="34" width="160" height="86" fill="#7b5534"/><rect y="30" width="160" height="6" fill="${GR}"/><path d="M80 30 v-18 M80 18 q-10 -10 -16 -2 M80 14 q10 -10 16 -2" stroke="#3c9a46" stroke-width="3" fill="none"/><path d="M80 36 v20 M80 44 l-10 10 M80 48 l10 8" stroke="#e8d7b0" stroke-width="2" fill="none"/>${[[20,60],[130,80],[50,100],[110,104],[30,90]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#a89a8a"/>`).join('')}<path d="M100 66 q6 -6 12 0 t12 0" stroke="#e58a9b" stroke-width="4" fill="none"/>`,
 valley:`<rect width="160" height="120" fill="${SK}"/><path d="M0 20 Q40 30 70 96 L90 96 Q120 30 160 24 L160 120 L0 120Z" fill="#7fb85a"/><path d="M0 20 Q40 30 70 96 L0 120Z" fill="#6aa34a"/><path d="M74 96 Q80 108 86 120" stroke="${SEA}" stroke-width="8" fill="none"/>${house(96,86,14)}`,
 hill:`<rect width="160" height="120" fill="${SK}"/><path d="M0 110 Q80 10 160 110 L160 120 L0 120Z" fill="${GR}" stroke="#6aa34a" stroke-width="2"/>${tree(120,78,8)}<circle cx="30" cy="22" r="10" fill="#ffd43b"/>`,
 city:`<rect width="160" height="120" fill="${SK}"/>${[[6,40,22],[30,20,20],[52,50,18],[100,30,22],[124,10,18],[144,46,14]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${120-y}" fill="#8aa1b8" stroke="${INK}" stroke-width="1"/>`+Array.from({length:Math.floor((110-y)/14)},(_,i)=>`<rect x="${x+4}" y="${y+6+i*14}" width="${w-8}" height="6" fill="#ffe9a8"/>`).join('')).join('')}<rect x="72" y="60" width="26" height="60" fill="#d8c8a8" stroke="${INK}"/><path d="M72 60 L85 30 L98 60Z" fill="#b49a6a" stroke="${INK}"/><path d="M85 30 v-12 M80 22 h10" stroke="${INK}" stroke-width="2"/>`,
 village:`<rect width="160" height="120" fill="${SK}"/><rect y="70" width="160" height="50" fill="${GR}"/>${house(14,82)}${house(110,86)}<rect x="56" y="58" width="30" height="34" fill="#d8c8a8" stroke="${INK}"/><rect x="74" y="40" width="12" height="18" fill="#d8c8a8" stroke="${INK}"/><path d="M74 40 L80 18 L86 40Z" fill="#8d8d9a" stroke="${INK}"/>${tree(140,74,9)}`,
 factory:`<rect width="160" height="120" fill="${SK}"/><path d="M10 120 V60 L35 44 V60 L60 44 V60 L85 44 V60 L110 44 V120Z" fill="#b8b2a6" stroke="${INK}" stroke-width="1.2"/><rect x="118" y="20" width="16" height="100" fill="#9b5b46" stroke="${INK}"/><circle cx="128" cy="12" r="8" fill="#bbb"/><circle cx="140" cy="6" r="6" fill="#ccc"/>${[20,46,72].map(x=>`<rect x="${x}" y="80" width="16" height="12" fill="#ffe9a8"/>`).join('')}`,
 farm:`<rect width="160" height="50" fill="${SK}"/><rect y="50" width="160" height="70" fill="#d9c27a"/>${[60,72,84,96,108].map(y=>`<path d="M0 ${y} L160 ${y+6}" stroke="#b89b4a" stroke-width="2"/>`).join('')}<path d="M18 70 V40 L40 26 L62 40 V70Z" fill="#c0392b" stroke="${INK}"/><rect x="32" y="50" width="16" height="20" fill="#fff"/><path d="M90 70 h60 M90 62 h60 M96 58 v16 M116 58 v16 M136 58 v16" stroke="#7a5230" stroke-width="2"/>`,
 office:`<rect width="160" height="120" fill="#efe6d8"/><rect y="86" width="160" height="34" fill="#c9b79a"/><rect x="30" y="64" width="100" height="8" fill="#8a5a2b"/><rect x="36" y="72" width="6" height="40" fill="#8a5a2b"/><rect x="118" y="72" width="6" height="40" fill="#8a5a2b"/><rect x="62" y="30" width="40" height="28" rx="3" fill="#333"/><rect x="66" y="34" width="32" height="20" fill="#7fc4f0"/><rect x="78" y="58" width="8" height="6" fill="#333"/><rect x="20" y="10" width="40" height="16" fill="#cfe9f7" stroke="#999"/><rect x="100" y="10" width="40" height="16" fill="#cfe9f7" stroke="#999"/>`,
 harbour:`<rect width="160" height="40" fill="${SK}"/><rect y="40" width="160" height="80" fill="${SEA}"/><path d="M0 40 H40 V100 Q80 112 120 100 V70 H134 V112 Q80 126 26 112 V40Z" fill="#a89a8a" stroke="#6f6152"/><path d="M60 78 l24 0 -4 6 -16 0Z M72 78 v-16 l9 12Z" fill="#fff" stroke="${INK}" stroke-width="1"/><path d="M84 90 l18 0 -3 5 -12 0Z" fill="#e85d75" stroke="${INK}" stroke-width="1"/>${house(4,22,16)}`,
 shop:`<rect width="160" height="120" fill="#efe6d8"/><rect x="20" y="30" width="120" height="90" fill="#f7f1e3" stroke="${INK}"/><path d="M14 30 H146 L140 48 H20Z" fill="#e85d75"/>${[0,1,2,3,4,5].map(i=>`<path d="M${22+i*20} 30 h10 l-2 18 h-10Z" fill="#fff"/>`).join('')}<rect x="30" y="58" width="56" height="40" fill="#cfe9f7" stroke="${INK}"/><circle cx="44" cy="84" r="6" fill="#f39c12"/><circle cx="60" cy="86" r="6" fill="#e74c3c"/><rect x="96" y="58" width="32" height="62" fill="#8a5a2b"/>`,
 town:`<rect width="160" height="120" fill="${SK}"/><rect y="96" width="160" height="24" fill="#999"/><path d="M0 108 H160" stroke="#fff" stroke-dasharray="8 6" stroke-width="2"/>${house(6,74,22)}${house(34,70,24,'#d9b38c')}<rect x="64" y="52" width="30" height="44" fill="#c9a07a" stroke="${INK}"/><rect x="68" y="58" width="8" height="8" fill="#ffe9a8"/><rect x="82" y="58" width="8" height="8" fill="#ffe9a8"/>${house(100,72,24,'#e9a06b')}<rect x="130" y="60" width="26" height="36" fill="#8aa1b8" stroke="${INK}"/>`,
 port:`<rect width="160" height="50" fill="${SK}"/><rect y="50" width="160" height="70" fill="${SEA}"/><rect x="0" y="40" width="40" height="80" fill="#a89a8a"/><path d="M20 40 V8 H70 M60 8 V30" stroke="#e5a100" stroke-width="4" fill="none"/><path d="M50 74 H156 L146 96 H58Z" fill="#2c3e50"/>${[[60,'#c0392b'],[78,'#2980b9'],[96,'#27ae60'],[114,'#f39c12'],[60,'#2980b9',1],[78,'#f39c12',1],[96,'#c0392b',1]].map(([x,c,r])=>`<rect x="${x}" y="${r?50:62}" width="16" height="12" fill="${c}" stroke="${INK}" stroke-width=".8"/>`).join('')}<rect x="132" y="56" width="14" height="18" fill="#fff" stroke="${INK}"/>`};
P.reg('ks1scene',o=>W(160,120,SCN[o.k]||'',{kind:'ks1scene',fid:2,alt:'a picture',src:'Drawn scene (KS1 geography vocabulary)',bg:false,pw:o.pw||160,ph:o.ph||120}));
P.ks1sceneKeys=Object.keys(SCN);

/* ---- KS1 plan map: 3x3 squares seen from above, north at the top, drawn map symbols and a key ---- */
const PS={church:(x,y)=>`<rect x="${x-14}" y="${y-10}" width="28" height="20" fill="#d8c8a8" stroke="${INK}"/><path d="M${x} ${y-8}v16M${x-6} ${y-3}h12" stroke="${INK}" stroke-width="3"/>`,
 school:(x,y)=>`<rect x="${x-16}" y="${y-12}" width="32" height="24" fill="#f2c46d" stroke="${INK}"/><rect x="${x-4}" y="${y-4}" width="8" height="8" fill="#fff" stroke="${INK}"/><path d="M${x-16} ${y+12}h32" stroke="${INK}"/><circle cx="${x+10}" cy="${y-6}" r="3" fill="#c0262d"/>`,
 shop:(x,y)=>`<rect x="${x-14}" y="${y-10}" width="28" height="20" fill="#e85d75" stroke="${INK}"/><path d="M${x-14} ${y-2}h28" stroke="#fff" stroke-width="3" stroke-dasharray="4 3"/>`,
 park:(x,y)=>`<rect x="${x-18}" y="${y-16}" width="36" height="32" rx="4" fill="#9ccf72"/>${[[-8,-6],[6,-8],[-2,6],[9,6]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="5" fill="#3c9a46"/>`).join('')}`,
 house:(x,y)=>`<rect x="${x-12}" y="${y-12}" width="24" height="24" fill="#b5483b" stroke="${INK}"/><path d="M${x-12} ${y}h24" stroke="#7a2a28" stroke-width="3"/>`,
 station:(x,y)=>`<path d="M${x-22} ${y-5}h44M${x-22} ${y+5}h44" stroke="${INK}" stroke-width="2.5"/>${[-18,-10,-2,6,14].map(a=>`<path d="M${x+a} ${y-8}v16" stroke="${INK}" stroke-width="2"/>`).join('')}<rect x="${x-10}" y="${y-18}" width="20" height="8" fill="#6a9be0" stroke="${INK}"/>`,
 pond:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="16" fill="#4cc9f0" stroke="#2a7fa8" stroke-width="3"/>`};
const PSN={church:'church',school:'school',shop:'shop',park:'park',house:'house',station:'station',pond:'pond'};
P.reg('planMap',o=>{const c=o.cells,u=80,x0=20,y0=36;let s=`<rect x="${x0}" y="${y0}" width="${3*u}" height="${3*u}" fill="#e7f2d4" stroke="#8a7a5a"/>`;
 for(let i=1;i<3;i++)s+=`<path d="M${x0+i*u} ${y0}v${3*u}M${x0} ${y0+i*u}h${3*u}" stroke="#c8bfa3" stroke-dasharray="3 3"/>`;
 c.forEach((k,i)=>{if(!k)return;const x=x0+(i%3)*u+u/2,y=y0+Math.floor(i/3)*u+u/2;s+=PS[k]?PS[k](x,y):t(x,y+12,k,{fs:34,halo:false})});
 s+=`<g transform="translate(${x0+3*u+40} 60)"><path d="M0 -22L9 8L0 1L-9 8Z" fill="${INK}"/>${t(0,26,'N',{fs:18,fw:800})}</g>`;
 if(o.key!==false){const ks=c.filter(k=>PS[k]);s+=t(x0+3*u+20,110,'Key',{a:'start',fs:14,fw:800});ks.forEach((k,i)=>{const y=136+i*34;s+=`<g transform="translate(${x0+3*u+42} ${y}) scale(.7)">${PS[k](0,0)}</g>`+t(x0+3*u+64,y+5,PSN[k],{a:'start',fs:13})})}
 return W(x0+3*u+150,y0+3*u+14,s,{kind:'planMap',fid:o.fid||3,alt:'map from above, north at the top',src:'Plan (bird\'s-eye) map with a key, north at the top (KS1 geography)'})});

/* ---- bird's-eye view explained: side view and the view from above ---- */
P.reg('birdsEye',o=>{let s=`<rect width="400" height="220" rx="14" fill="#cfe9f7"/><rect y="170" width="200" height="50" fill="#9ccf72"/>`;
 s+=`<rect x="60" y="120" width="80" height="50" fill="#e9a06b" stroke="${INK}"/><path d="M52 120 L100 84 L148 120Z" fill="#b5483b" stroke="${INK}"/>`;
 s+=`<path d="M92 30 q8 -8 16 0 q8 -8 16 0" stroke="${INK}" stroke-width="3" fill="none"/><path d="M108 38 L100 80" stroke="#c0262d" stroke-width="2" stroke-dasharray="5 4"/>`;
 s+=`<rect x="200" y="0" width="200" height="220" fill="#e7f2d4"/><rect x="250" y="60" width="100" height="90" fill="#b5483b" stroke="${INK}"/><path d="M250 105h100" stroke="#7a2a28" stroke-width="4"/>`;
 return W(400,220,s,{kind:'birdsEye',fid:2,alt:'a house from the side and from above',src:'Plan view versus side view of a house',bg:false})});
})();
