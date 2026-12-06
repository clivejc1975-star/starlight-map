/* Extra figures for Computing and D&T Years 3-6 (picture-fidelity thread, 6 Dec 2026).
   Kinds: network, flowchart, cams, bridge (beam, arch, suspension, tower), frameBrace, stitch, linkage, control, gears, symbolQ.
   Labels that would print the answer are replaced by "?" (param q). Sources in data-src. */
(function(){
const P=PIC,t=P.t,W=(w,h,s,o)=>P.wrap(w,h,s,o);const INK='#2b2140',F='#fdf0d0',B='#6a9be0',R='#c0262d';const f=n=>(+n).toFixed(1);
const L=(q,key,txt)=>q&&(q===key||(Array.isArray(q)&&q.includes(key)))?'?':txt;   // label or "?"
const QC=(q,key)=>q&&(q===key||(Array.isArray(q)&&q.includes(key)))?R:INK;

/* ---- home network: devices -> Wi-Fi -> router -> internet (cables, incl. seabed) -> server ---- */
P.reg('network',o=>{const q=o.q;let s='';
 // laptop
 s+=`<rect x="30" y="70" width="70" height="44" rx="4" fill="#dfe9f7" stroke="${INK}" stroke-width="2.5"/><path d="M20 118 H110 L102 128 H28Z" fill="#c9ccd6" stroke="${INK}" stroke-width="2.5"/>`+t(65,150,L(q,'laptop','laptop'),{fs:14});
 // tablet
 s+=`<rect x="44" y="176" width="44" height="64" rx="6" fill="#dfe9f7" stroke="${INK}" stroke-width="2.5"/><circle cx="66" cy="233" r="2.5" fill="${INK}"/>`+t(66,262,L(q,'tablet','tablet'),{fs:14});
 // wi-fi waves from router to tablet
 for(const r of [14,24,34])s+=`<path d="M${200-r} ${205-r*0.2} A${r} ${r} 0 0 0 ${200-r} ${205+r*0.2}" fill="none" stroke="${QC(q,'wifi')}" stroke-width="2.5" transform="rotate(0)"/>`;
 s+=`<g stroke="${QC(q,'wifi')}" stroke-width="2.5" fill="none">`+[12,22,32].map(r=>`<path d="M${150} ${200-r} Q${150-r*0.9} ${200} ${150} ${200+r}"/>`).join('')+`</g>`+t(150,252,L(q,'wifi','Wi-Fi (radio waves)'),{fs:13});
 // cable laptop-router
 s+=`<line x1="110" y1="122" x2="190" y2="170" stroke="${INK}" stroke-width="3"/>`;
 // router
 s+=`<rect x="180" y="165" width="80" height="34" rx="6" fill="${QC(q,'router')===R?'#ffd9d9':F}" stroke="${QC(q,'router')}" stroke-width="2.5"/>`+[198,210,222].map(x=>`<circle cx="${x}" cy="182" r="3" fill="#2f9e44"/>`).join('')+`<line x1="246" y1="165" x2="252" y2="140" stroke="${INK}" stroke-width="3"/>`+t(220,222,L(q,'router','router'),{fs:14,fill:QC(q,'router')});
 // cable to internet cloud
 s+=`<path d="M260 182 C300 182 300 130 330 130" fill="none" stroke="${INK}" stroke-width="3"/>`;
 s+=`<path d="M330 150 C300 150 300 100 340 100 C345 70 400 65 410 92 C440 80 470 105 455 125 C475 140 455 165 430 158 L340 158 C320 160 315 150 330 150Z" fill="#eef3fb" stroke="${QC(q,'internet')}" stroke-width="2.5"/>`+t(390,130,L(q,'internet','the internet'),{fs:14,fill:QC(q,'internet')});
 // undersea cable
 if(o.sea!==false){s+=`<rect x="300" y="236" width="200" height="40" fill="#bfe1f5"/><path d="M390 158 L390 268 L500 268" fill="none" stroke="${QC(q,'cable')}" stroke-width="3.5"/>`+t(445,262,L(q,'cable','cable on the seabed'),{fs:12,fill:QC(q,'cable')});}
 // server
 s+=`<rect x="470" y="70" width="60" height="86" rx="4" fill="#d9dce6" stroke="${QC(q,'server')}" stroke-width="2.5"/>`+[88,108,128].map(y=>`<line x1="480" y1="${y}" x2="520" y2="${y}" stroke="${INK}" stroke-width="2"/><circle cx="514" cy="${y-6}" r="2.5" fill="#2f9e44"/>`).join('')+`<line x1="455" y1="118" x2="470" y2="118" stroke="${INK}" stroke-width="3"/>`+t(500,176,L(q,'server','server (stores websites)'),{fs:13,fill:QC(q,'server')});
 // packets
 if(o.packets){[[285,165],[305,140],[350,145]].forEach(([x,y],i)=>{s+=`<rect x="${x-9}" y="${y-7}" width="18" height="13" rx="2" fill="#ffe08a" stroke="${INK}" stroke-width="1.5"/>`+t(x,y+4,String(i+1),{fs:9,halo:false})});s+=t(300,40,L(q,'packets','data travels in small numbered packets'),{fs:13})}
 return W(600,290,s,{kind:'network',fid:3,alt:'a home network connected to the internet',src:'Barefoot Computing / BBC Bitesize KS2: how the internet works (devices, Wi-Fi, router, internet, servers, undersea cables, packets)'})});

/* ---- flowchart symbols in a tiny algorithm ---- */
P.reg('flowchart',o=>{const q=o.q;let s='';const hi=k=>q===k?R:INK;
 const term=(y,txt)=>`<rect x="190" y="${y}" width="140" height="40" rx="20" fill="${q==='term'?'#ffd9d9':'#d9f2e3'}" stroke="${hi('term')}" stroke-width="2.5"/>`+t(260,y+26,q==='term'?'?':txt,{fs:15,halo:false});
 s+=term(14,'Start');s+=P.arrow(260,54,260,78);
 s+=`<rect x="185" y="78" width="150" height="40" fill="${q==='rect'?'#ffd9d9':'#dfe9f7'}" stroke="${hi('rect')}" stroke-width="2.5"/>`+t(260,104,q==='rect'?'?':'Boil the kettle',{fs:14,halo:false})+P.arrow(260,118,260,140);
 s+=`<path d="M260 140 L330 180 L260 220 L190 180Z" fill="${q==='diamond'?'#ffd9d9':'#fff2c4'}" stroke="${hi('diamond')}" stroke-width="2.5"/>`+t(260,186,q==='diamond'?'?':'Boiled?',{fs:14,halo:false});
 s+=`<path d="M190 180 H120 V98 H185" fill="none" stroke="${INK}" stroke-width="2.5"/>`+P.arrow(150,98,184,98)+t(140,172,q==='diamond'?'':'no',{fs:13});
 s+=P.arrow(260,220,260,250)+t(276,240,q==='diamond'?'':'yes',{fs:13,a:'start'});
 s+=term(250,'End');
 return W(520,300,s,{kind:'flowchart',fid:3,alt:'a flowchart',src:'BBC Bitesize KS2 Computing: flowchart symbols (terminator, process, decision)'})});

/* ---- cams: profiles with follower, true shapes ---- */
const camPath=(k,cx,cy,r)=>{if(k==='round')return `<circle cx="${cx+12}" cy="${cy}" r="${r}"/>`;
 if(k==='pear')return `<path d="M${cx} ${cy-r} A${r} ${r} 0 1 0 ${cx} ${cy+r} L${cx+r*1.9} ${cy+r*0.35} A${r*0.4} ${r*0.4} 0 0 0 ${cx+r*1.9} ${cy-r*0.35}Z"/>`;
 // snail (drop) cam: radius grows with angle, then a sudden step back
 let d='';for(let i=0;i<=72;i++){const a=i/72*2*Math.PI,rr=r*0.7+r*0.7*(i/72);d+=(i?'L':'M')+f(cx+rr*Math.cos(a))+' '+f(cy+rr*Math.sin(a))}return `<path d="${d}Z"/>`};
const camTop=(k,cx,cy,r)=>k==='round'?cy-Math.sqrt(r*r-144):k==='pear'?cy-r:cy-r*1.225;
P.reg('cams',o=>{const ks=o.ks||['round','pear','snail'],q=o.q;let s='';const n=ks.length,gap=520/n;
 ks.forEach((k,i)=>{const cx=gap*i+gap/2,cy=150,r=34;const top=camTop(k,cx,cy,r);
  s+=`<g fill="${o.hl===k?'#ffd9d9':F}" stroke="${o.hl===k?R:INK}" stroke-width="2.5">${camPath(k,cx,cy,r)}</g><circle cx="${cx}" cy="${cy}" r="5" fill="${INK}"/>`;
  s+=`<rect x="${cx-5}" y="${top-70}" width="10" height="70" fill="#a0703c" stroke="${INK}" stroke-width="2"/><rect x="${cx-16}" y="${top-46}" width="6" height="22" fill="#888"/><rect x="${cx+10}" y="${top-46}" width="6" height="22" fill="#888"/>`;
  if(o.names!==false)s+=t(cx,240,{round:'off-centre round cam',pear:'pear-shaped cam',snail:'snail (drop) cam'}[k],{fs:13});
  if(o.parts&&i===0){s+=P.lab(cx+5,top-50,cx+70,top-60,L(q,'follower','follower'))+P.lab(cx,cy,cx+70,cy+60,L(q,'axle','axle'))+P.lab(cx+25,cy-10,cx+80,cy-20,L(q,'cam','cam'))}});
 return W(520,260,s,{kind:'cams',fid:3,alt:'cams with followers',src:'DATA (Design and Technology Association) KS2 mechanisms: cam profiles and followers'})});

/* ---- bridges and frames ---- */
P.reg('bridge',o=>{const k=o.k||'beam';let s=`<rect x="0" y="210" width="520" height="50" fill="#bfe1f5"/>`;const D=`fill="#a8a29e" stroke="${INK}" stroke-width="2.5"`;
 if(k==='beam')s+=`<rect x="60" y="150" width="400" height="16" ${D}/><rect x="70" y="166" width="20" height="60" ${D}/><rect x="250" y="166" width="20" height="60" ${D}/><rect x="430" y="166" width="20" height="60" ${D}/>`;
 if(k==='arch')s+=`<rect x="60" y="130" width="400" height="16" ${D}/><path d="M80 220 Q260 40 440 220" fill="none" stroke="${INK}" stroke-width="10"/><path d="M80 220 Q260 40 440 220" fill="none" stroke="#a8a29e" stroke-width="6"/>`+[120,170,220,300,350,400].map(x=>`<line x1="${x}" y1="146" x2="${x}" y2="${146+Math.abs(x-260)*0.32+18}" stroke="${INK}" stroke-width="3"/>`).join('');
 if(k==='suspension')s+=`<rect x="20" y="160" width="480" height="12" ${D}/><rect x="140" y="50" width="14" height="180" ${D}/><rect x="366" y="50" width="14" height="180" ${D}/><path d="M20 120 L147 52 Q260 150 373 52 L500 120" fill="none" stroke="${INK}" stroke-width="3"/>`+[180,210,240,260,280,310,340].map(x=>{const y=52+((x-260)**2-113**2)/(113**2)*-98*-1;const yy=150-98*(1-((x-260)/113)**2);return `<line x1="${x}" y1="${f(yy)}" x2="${x}" y2="160" stroke="${INK}" stroke-width="1.5"/>`}).join('');
 if(k==='tower')s=`<path d="M200 250 L250 30 L270 30 L320 250" fill="none" stroke="#8b5a2b" stroke-width="5"/>`+[80,130,180,220].map(y=>{const w=(y-30)/220*60;return `<line x1="${f(250-w)}" y1="${y}" x2="${f(270+w)}" y2="${y}" stroke="#8b5a2b" stroke-width="3"/><line x1="${f(250-w)}" y1="${y}" x2="${f(270+w*0.6)}" y2="${y-40}" stroke="#8b5a2b" stroke-width="2"/>`}).join('')+`<path d="M200 250 Q260 190 320 250" fill="none" stroke="#8b5a2b" stroke-width="4"/>`;
 return W(520,260,s,{kind:'bridge',fid:3,alt:'a structure',src:'DATA KS2 structures: beam, arch and suspension bridges; frame towers'})});
P.reg('frameBrace',o=>{let s='';const sq=(x,braced,sk)=>{const d=sk?30:0;return `<path d="M${x} 200 L${x+120} 200 L${x+120+d} 80 L${x+d} 80 Z" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`+(braced?`<line x1="${x}" y1="200" x2="${x+120}" y2="80" stroke="${R}" stroke-width="6"/>`:'')+[[x,200],[x+120,200],[x+120+d,80],[x+d,80]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#fdf8ee" stroke="${INK}" stroke-width="2.5"/>`).join('')};
 s+=sq(40,false,true)+P.arrow(240,60,200,80,{c:'#2563a8'})+sq(320,true,false)+P.arrow(470,60,440,80,{c:'#2563a8'});
 if(o.words!==false)s+=t(110,240,'square frame',{fs:13})+t(380,240,'with a diagonal strut',{fs:13});
 return W(520,260,s,{kind:'frameBrace',fid:3,alt:'square frame and braced frame under a push',src:'DATA KS2 structures: triangulation stiffens a frame'})});

/* ---- textile stitches (true appearance on the front of the fabric) ---- */
P.reg('stitch',o=>{const ks=o.ks||['running','back'];let s='';const n=ks.length;
 ks.forEach((k,i)=>{const y0=40+i*(220/n),x0=40;s+=`<rect x="${x0-10}" y="${y0-14}" width="460" height="${Math.min(60,200/n)}" fill="#f7e1d0" stroke="${INK}" stroke-width="1.5" rx="4"/>`;const y=y0+8;
  if(k==='running')for(let x=x0;x<x0+420;x+=40)s+=`<line x1="${x}" y1="${y}" x2="${x+22}" y2="${y}" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`;
  if(k==='back')for(let x=x0;x<x0+420;x+=26)s+=`<line x1="${x}" y1="${y}" x2="${x+24}" y2="${y}" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`;
  if(k==='blanket'){s+=`<line x1="${x0-10}" y1="${y+22}" x2="${x0+450}" y2="${y+22}" stroke="${INK}" stroke-width="2"/>`;for(let x=x0;x<x0+420;x+=30)s+=`<path d="M${x} ${y-6} L${x} ${y+22} L${x+30} ${y+22}" fill="none" stroke="${R}" stroke-width="3.5" stroke-linecap="round"/>`}
  if(o.names)s+=t(x0+215,y0+Math.min(60,200/n)-4,{running:'running stitch',back:'back stitch',blanket:'blanket stitch along the edge'}[k],{fs:12})});
 return W(520,260,s,{kind:'stitch',fid:3,alt:'stitches on fabric',src:'DATA KS2 textiles: running, back and blanket stitch'})});

/* ---- linkage: fixed pivot pinned to the card, loose pivot joining two levers ---- */
P.reg('linkage',o=>{const q=o.q;let s=`<rect x="20" y="20" width="480" height="230" rx="8" fill="#fdf0d0" stroke="${INK}" stroke-width="2"/>`;
 s+=`<rect x="80" y="120" width="220" height="18" rx="9" fill="#9ec5ef" stroke="${INK}" stroke-width="2.5" transform="rotate(-8 190 129)"/><rect x="280" y="80" width="18" height="140" rx="9" fill="#f2a6c4" stroke="${INK}" stroke-width="2.5" transform="rotate(10 289 150)"/>`;
 s+=`<circle cx="190" cy="129" r="7" fill="${INK}"/><circle cx="292" cy="114" r="6" fill="#fdf8ee" stroke="${INK}" stroke-width="2.5"/>`;
 s+=P.lab(190,129,200,215,L(q,'fixed','fixed pivot (pinned to the card)'),{fs:12})+P.lab(292,114,360,60,L(q,'loose','loose pivot (joins two levers)'),{fs:12});
 s+=P.arrow(95,160,95,195,{c:'#2563a8'});
 return W(520,270,s,{kind:'linkage',fid:3,alt:'a lever linkage',src:'DATA KS2 mechanisms: levers and linkages, fixed and loose pivots'})});

/* ---- control system: input -> microcontroller -> output ---- */
P.reg('control',o=>{const [i,c,out]=o.parts||['light sensor','micro:bit','lamp'],q=o.q;let s='';const box=(x,txt,lab,qk)=>`<rect x="${x}" y="90" width="140" height="70" rx="10" fill="${q===qk?'#ffd9d9':F}" stroke="${q===qk?R:INK}" stroke-width="2.5"/>`+t(x+70,130,q===qk?'?':txt,{fs:14})+t(x+70,185,lab,{fs:12,fill:'#555'});
 s+=box(20,i,'INPUT','input')+P.arrow(160,125,190,125)+box(190,c,'PROCESS','process')+P.arrow(330,125,360,125)+box(360,out,'OUTPUT','output');
 return W(520,220,s,{kind:'control',fid:3,alt:'input, process, output',src:'BBC Bitesize KS2: control systems (input, process, output)'})});

/* ---- two meshing gears with exact tooth counts ---- */
P.reg('gears',o=>{const [n1,n2]=o.teeth||[20,10];let s='';const m=4.2;const r1=n1*m/2,r2=n2*m/2;const cx1=40+r1+10,cy=150,cx2=cx1+r1+r2+2;
 const gear=(cx,r,n,fill,off)=>{let d='';for(let k=0;k<n;k++){const a=(k/n)*2*Math.PI+off,da=Math.PI/n;const p=(ang,rr)=>f(cx+rr*Math.cos(ang))+' '+f(cy+rr*Math.sin(ang));d+=(k?'L':'M')+p(a-da*0.5,r-4)+'L'+p(a-da*0.3,r+5)+'L'+p(a+da*0.3,r+5)+'L'+p(a+da*0.5,r-4)+'L'+p(a+da*1.5,r-4)}return `<path d="${d}Z" fill="${fill}" stroke="${INK}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="5" fill="${INK}"/>`};
 s+=gear(cx1,r1,n1,'#9ec5ef',0)+gear(cx2,r2,n2,'#f2c46d',Math.PI/n2);
 s+=t(cx1,cy+r1+28,`${n1} teeth (driver)`,{fs:13})+t(cx2,cy+r2+28,`${n2} teeth`,{fs:13});
 s+=`<path d="M${cx1-r1*0.6} ${cy-r1-14} A${r1+14} ${r1+14} 0 0 1 ${cx1+r1*0.6} ${cy-r1-14}" fill="none" stroke="#2563a8" stroke-width="3"/>`+P.arrow(cx1+r1*0.5,cy-r1-16,cx1+r1*0.62,cy-r1-12,{c:'#2563a8'});
 return W(Math.max(360,cx2+r2+40),Math.max(260,cy+Math.max(r1,r2)+50),s,{kind:'gears',fid:3,alt:'two gears meshing',src:'Tooth counts drawn exactly; meshing gears turn opposite ways (DATA KS2 mechanisms)'})});

/* ---- one circuit symbol, unlabelled ---- */
P.reg('symbolQ',o=>{const k=o.k||'lamp';let s=`<line x1="60" y1="80" x2="200" y2="80" stroke="${INK}" stroke-width="3"/><line x1="320" y1="80" x2="460" y2="80" stroke="${INK}" stroke-width="3"/>`;
 if(k==='lamp')s+=`<circle cx="260" cy="80" r="30" fill="#fff" stroke="${INK}" stroke-width="3"/><line x1="239" y1="59" x2="281" y2="101" stroke="${INK}" stroke-width="3"/><line x1="281" y1="59" x2="239" y2="101" stroke="${INK}" stroke-width="3"/><line x1="200" y1="80" x2="230" y2="80" stroke="${INK}" stroke-width="3"/><line x1="290" y1="80" x2="320" y2="80" stroke="${INK}" stroke-width="3"/>`;
 return W(520,160,s,{kind:'symbolQ',fid:3,alt:'a circuit symbol',src:'BS EN 60617 circuit symbols as taught at KS2'})});

/* ---- a row of meshing gears: only the first one's turn is shown ---- */
P.reg('gearRow',o=>{const n=Math.max(2,Math.min(6,o.n||3));const r=36,gap=2*r+4;let s='';const x0=(560-(n-1)*gap)/2;
 for(let i=0;i<n;i++){const cx=x0+i*gap,cy=110,nt=12;let d='';for(let k=0;k<nt;k++){const a=k/nt*2*Math.PI+(i%2?Math.PI/nt:0),da=Math.PI/nt;const p=(ang,rr)=>f(cx+rr*Math.cos(ang))+' '+f(cy+rr*Math.sin(ang));d+=(k?'L':'M')+p(a-da*0.5,r-5)+'L'+p(a-da*0.3,r+3)+'L'+p(a+da*0.3,r+3)+'L'+p(a+da*0.5,r-5)+'L'+p(a+da*1.5,r-5)}
  s+=`<path d="${d}Z" fill="${i===0?'#9ec5ef':'#f2c46d'}" stroke="${INK}" stroke-width="2"/><circle cx="${f(cx)}" cy="${cy}" r="5" fill="${INK}"/>`+t(f(cx),cy+r+26,'gear '+(i+1),{fs:13})}
 s+=`<path d="M${f(x0-r*0.7)} ${110-r-12} A${r+14} ${r+14} 0 0 1 ${f(x0+r*0.7)} ${110-r-12}" fill="none" stroke="#2563a8" stroke-width="3"/>`+P.arrow(x0+r*0.55,110-r-14,x0+r*0.72,110-r-8,{c:'#2563a8'})+t(f(x0),40,'clockwise',{fs:12,fill:'#2563a8'});
 return W(560,190,s,{kind:'gearRow',fid:3,alt:'a row of gears',src:'Meshing gears turn in opposite directions (DATA KS2 mechanisms)'})});
/* ---- two pulleys and a belt (straight or crossed); only the driver's turn is shown ---- */
P.reg('pulleys',o=>{const [r1,r2]=o.r||[30,30];const c1=[140,120],c2=[380,120];let s='';
 if(o.crossed)s+=`<line x1="${c1[0]}" y1="${c1[1]-r1}" x2="${c2[0]}" y2="${c2[1]+r2}" stroke="#555" stroke-width="5"/><line x1="${c1[0]}" y1="${c1[1]+r1}" x2="${c2[0]}" y2="${c2[1]-r2}" stroke="#555" stroke-width="5"/>`;
 else s+=`<line x1="${c1[0]}" y1="${c1[1]-r1}" x2="${c2[0]}" y2="${c2[1]-r2}" stroke="#555" stroke-width="5"/><line x1="${c1[0]}" y1="${c1[1]+r1}" x2="${c2[0]}" y2="${c2[1]+r2}" stroke="#555" stroke-width="5"/>`;
 s+=[[c1,r1,'#9ec5ef'],[c2,r2,'#f2c46d']].map(([c,r,fl])=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${fl}" stroke="${INK}" stroke-width="2.5"/><circle cx="${c[0]}" cy="${c[1]}" r="5" fill="${INK}"/>`).join('');
 s+=`<path d="M${c1[0]-r1*0.7} ${c1[1]-r1-12} A${r1+14} ${r1+14} 0 0 1 ${c1[0]+r1*0.7} ${c1[1]-r1-12}" fill="none" stroke="#2563a8" stroke-width="3"/>`+P.arrow(c1[0]+r1*0.55,c1[1]-r1-14,c1[0]+r1*0.72,c1[1]-r1-8,{c:'#2563a8'})+t(c1[0],c1[1]+Math.max(r1,r2)+34,'driver',{fs:13})+t(c2[0],c2[1]+Math.max(r1,r2)+34,'second pulley',{fs:13});
 return W(520,220,s,{kind:'pulleys',fid:3,alt:'two pulleys joined by a belt',src:'DATA KS2 mechanisms: pulleys and belts (a crossed belt reverses the direction)'})});
})();
