/* Science diagrams, part 2 (Year 4 to Year 6). */
(function(){
const P=PIC,t=P.t,lab=P.lab,ar=P.arrow,W=(w,h,s,o)=>P.wrap(w,h,s,o);const INK='#2b2140';
const box=(x,y,w,h,txt,c='#fff',fs=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}" stroke="${INK}" stroke-width="1.6"/>`+txt.split('|').map((l,i,a)=>t(x+w/2,y+h/2+5+(i-(a.length-1)/2)*16,l,{fs,halo:false})).join('');

/* ---- vertebrate classification key (yes/no branching) ---- */
P.reg('key',o=>{let s='';const Y='#d9f2d0',N='#f9d9d0';
 s+=box(190,10,140,40,'Does it have|a backbone?','#fff3c4');
 s+=`<path d="M230 50 L120 80 M290 50 L420 80" stroke="${INK}" stroke-width="2"/>`+t(160,64,'yes',{fs:12})+t(370,64,'no',{fs:12});
 s+=box(360,80,130,36,'invertebrate|(insects, spiders, snails)',N,11);
 s+=box(55,80,130,40,'Does it have|feathers?','#fff3c4');
 s+=`<path d="M90 120 L50 150 M150 120 L190 150" stroke="${INK}" stroke-width="2"/>`+t(58,136,'yes',{fs:12})+t(180,136,'no',{fs:12});
 s+=box(5,150,80,30,'bird',Y);s+=box(140,150,130,40,'Does it have|fur or hair?','#fff3c4');
 s+=`<path d="M170 190 L130 220 M240 190 L290 220" stroke="${INK}" stroke-width="2"/>`+t(138,206,'yes',{fs:12})+t(280,206,'no',{fs:12});
 s+=box(85,220,90,30,'mammal',Y);s+=box(240,220,140,40,'Does it have|gills and fins?','#fff3c4');
 s+=`<path d="M270 260 L230 290 M350 260 L390 290" stroke="${INK}" stroke-width="2"/>`+t(238,276,'yes',{fs:12})+t(382,276,'no',{fs:12});
 s+=box(185,290,90,30,'fish',Y);s+=box(330,290,170,40,'Dry scales? reptile|Damp smooth skin? amphibian','#fff3c4',11);
 return W(520,340,s,{kind:'key',alt:'A branching key for vertebrates',src:'Vertebrate classes: mammals, birds, fish, reptiles, amphibians'})});

/* ---- adult human teeth: upper jaw, 32 teeth (per quarter: 2 incisors, 1 canine, 2 premolars, 3 molars) ---- */
P.reg('teeth',o=>{let s='';const cx=260,cy=290;const types=['incisor','incisor','canine','premolar','premolar','molar','molar','molar'];
 const col={incisor:'#7fb3e0',canine:'#e56b6f',premolar:'#f2c46d',molar:'#5cb85c'};
 for(const side of [-1,1])types.forEach((ty,i)=>{const a=(side*(6+i*10.6))*Math.PI/180,R=170+i*4;const x=cx+R*Math.sin(a)*1.15,y=cy-R*Math.cos(a)*1.18;const sz=ty==='molar'?17:ty==='premolar'?13:ty==='canine'?11:10;
  s+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a*180/Math.PI).toFixed(1)})">${ty==='canine'?`<path d="M0 -14 L10 6 L-10 6Z" fill="${col[ty]}" stroke="${INK}" stroke-width="1.5"/>`:ty==='incisor'?`<rect x="-11" y="-7" width="22" height="13" rx="3" fill="${col[ty]}" stroke="${INK}" stroke-width="1.5"/>`:`<rect x="${-sz}" y="${-sz*0.8}" width="${2*sz}" height="${1.6*sz}" rx="${sz*0.5}" fill="${col[ty]}" stroke="${INK}" stroke-width="1.5"/>`}</g>`});
 s+=t(cx,cy-40,'upper jaw, seen from below',{fs:14});
 [['incisors: cut (8)',col.incisor],['canines: tear (4)',col.canine],['premolars: crush (8)',col.premolar],['molars: grind (12)',col.molar]].forEach(([n,c],i)=>{s+=`<rect x="${[14,138,252,384][i]}" y="318" width="14" height="14" rx="3" fill="${c}" stroke="${INK}"/>`+t([32,156,270,402][i],330,n,{a:'start',fs:11})});
 return W(520,345,s,{kind:'teeth',alt:'The 32 adult teeth',src:'Adult human dentition: 8 incisors, 4 canines, 8 premolars, 12 molars (incl. wisdom teeth) = 32'})});

/* ---- food chain: arrows mean "is eaten by" (energy flows) ---- */
P.reg('chain',o=>{const ch=o.chain||['grass','rabbit','fox'];const roles=o.roles||ch.map((_,i)=>i===0?'producer':i===ch.length-1?'top predator':i===1?'prey / herbivore':'predator');
 const n=ch.length,w=520,gap=(w-40)/n;let s=sunSmall(36,40)+t(36,82,'Sun: energy',{fs:12});
 ch.forEach((c,i)=>{const x=20+gap*i+gap/2;s+=box(x-gap/2+8,120,gap-16,52,c,i===0?'#d9f2d0':'#fff',14)+t(x,196,roles[i],{fs:12,it:true});if(i<n-1)s+=ar(x+gap/2-8,146,x+gap/2+8,146,{w:3})});
 s+=ar(50,60,20+gap/2,118,{c:'#f5a623',w:2,dash:'5 4'})+t(260,250,'→ means "is eaten by" (the energy passes along)',{fs:14});
 return W(520,270,s,{kind:'chain',alt:'Food chain',src:'Food chain convention: arrows point from food to eater'})});
const sunSmall=(x,y)=>`<g transform="translate(${x} ${y})">${[0,60,120,180,240,300].map(a=>`<line y1="-18" y2="-26" stroke="#f5a623" stroke-width="3" transform="rotate(${a})"/>`).join('')}<circle r="15" fill="#ffd23d" stroke="#f5a623" stroke-width="2"/></g>`;

/* ---- particles in solids, liquids and gases + changes of state for water ---- */
P.reg('states',o=>{let s='';const pbox=(x,title,pts)=>`<rect x="${x}" y="40" width="140" height="130" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>${pts.map(([a,b])=>`<circle cx="${x+a}" cy="${40+b}" r="9" fill="#6a9be0" stroke="${INK}" stroke-width="1"/>`).join('')}`+t(x+70,30,title,{fs:15,fw:700});
 const solid=[];for(let r=0;r<5;r++)for(let c=0;c<6;c++)solid.push([22+c*19.5,32+r*19.5]);
 const liq=[[20,110],[39,112],[58,108],[78,111],[97,109],[116,112],[28,92],[48,90],[68,93],[88,90],[108,92],[38,73],[60,74],[82,72],[104,75],[50,56],[120,90]];
 const gas=[[22,26],[100,20],[64,62],[118,96],[30,104],[80,112],[48,40]];
 s+=pbox(20,'solid',solid)+pbox(190,'liquid',liq)+pbox(360,'gas',gas);
 s+=t(90,190,'packed, keeps its shape',{fs:12})+t(260,190,'close, flows, takes the',{fs:12})+t(260,205,'shape of its container',{fs:12})+t(430,190,'far apart, spreads',{fs:12})+t(430,205,'to fill any space',{fs:12});
 s+=ar(162,240,188,240,{w:2.5})+t(175,232,'melting 0 °C',{fs:12})+ar(188,262,162,262,{w:2.5})+t(175,280,'freezing',{fs:12});
 s+=ar(332,240,358,240,{w:2.5})+t(345,232,'evaporating / boiling 100 °C',{fs:12})+ar(358,262,332,262,{w:2.5})+t(345,280,'condensing',{fs:12});
 s+=t(90,250,'ice',{fs:15,fw:700})+t(260,250,'water',{fs:15,fw:700})+t(430,250,'water vapour',{fs:15,fw:700});
 return W(520,300,s,{kind:'states',alt:'Solids, liquids and gases',src:'Particle model; water melts at 0 °C and boils at 100 °C at sea-level pressure'})});

/* ---- water cycle ---- */
P.reg('watercycle',o=>{let s=`<rect x="0" y="0" width="520" height="330" rx="14" fill="#e3f3fc"/><path d="M0 270 L230 270 C260 260 280 230 320 180 L380 110 L440 170 L520 140 L520 330 L0 330Z" fill="#c9b07a"/><path d="M0 268 L235 268 L235 330 L0 330Z" fill="#5ea7de"/>`;
 s+=`<path d="M300 270 C330 262 350 280 380 272 C420 262 470 300 520 290" stroke="#3a86c8" stroke-width="5" fill="none"/>`;
 s+=sunSmall(50,46);
 s+=`<g fill="#fff" stroke="#9aa9b8" stroke-width="2"><path d="M250 80 a22 22 0 0 1 40 -14 a26 26 0 0 1 46 8 a20 20 0 0 1 4 38 h-86 a18 18 0 0 1 -4 -32Z"/><path d="M380 60 a18 18 0 0 1 32 -10 a22 22 0 0 1 38 8 a16 16 0 0 1 2 30 h-70 a15 15 0 0 1 -2 -28Z"/></g>`;
 s+=`<g stroke="#3a86c8" stroke-width="2.5">${[400,415,430,445,460].map((x,i)=>`<line x1="${x}" y1="${98+i%2*6}" x2="${x-6}" y2="${120+i%2*6}"/>`).join('')}</g>`;
 s+=`<g stroke="#f5a623" stroke-width="2.5" fill="none" stroke-dasharray="4 4"><path d="M90 250 C100 200 120 160 150 130"/><path d="M140 250 C150 200 170 160 200 130"/></g>`+ar(196,134,206,124,{c:'#f5a623',w:2.5});
 s+=t(110,170,'1. evaporation',{fs:15,fw:700})+t(110,188,"Sun heats the sea",{fs:12});
 s+=t(300,40,'2. condensation',{fs:15,fw:700})+t(300,58,'vapour cools into clouds',{fs:12,a:'middle'});
 s+=t(470,140,'3. precipitation',{fs:15,fw:700,a:'end'})+t(470,156,'rain, snow, sleet, hail',{fs:12,a:'end'});
 s+=t(390,315,'4. collection: rivers flow back to the sea',{fs:14,fw:700})+ar(300,290,250,276,{c:'#3a86c8',w:3});
 s+=ar(330,90,360,80,{w:2,c:'#6b7b8c'});
 return W(520,330,s,{kind:'watercycle',alt:'The water cycle',src:'Water cycle: evaporation, condensation, precipitation, collection',bg:false})});

/* ---- sound: vibration travels through air to the eardrum; pitch and volume waves ---- */
P.reg('sound',o=>{let s=`<rect x="30" y="80" width="80" height="60" rx="8" fill="#e56b6f" stroke="${INK}" stroke-width="2"/><ellipse cx="70" cy="80" rx="40" ry="10" fill="#f3ead2" stroke="${INK}" stroke-width="2"/>`+t(70,165,'drum skin vibrates',{fs:12});
 for(let i=0;i<5;i++)s+=`<path d="M${130+i*34} 60 q14 50 0 100" fill="none" stroke="#6a7fdb" stroke-width="${3-i*0.4}"/>`;
 s+=t(210,40,'vibrations travel through the air',{fs:13});
 s+=`<path d="M330 70 C380 50 410 90 400 120 C392 140 370 140 372 160 C374 176 350 178 344 160" fill="#f2c9a0" stroke="${INK}" stroke-width="2"/>`+t(370,200,'ear: the eardrum',{fs:12})+t(370,215,'inside it vibrates',{fs:12});
 const wave=(x,y,f,a,title)=>{let d=`M${x} ${y}`;for(let i=0;i<=200;i+=2)d+=` L${x+i} ${(y-a*Math.sin(i/200*f*2*Math.PI)).toFixed(1)}`;return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2"/>`+t(x+100,y+a+18,title,{fs:12})};
 s+=wave(20,240,2,24,'low pitch (slow vibrations)')+wave(280,240,7,24,'high pitch (fast vibrations)');
 return W(520,300,s,{kind:'sound',alt:'How sound travels',src:'Sound is vibration; higher frequency means higher pitch; larger amplitude means louder'})});

/* ---- circuits: pictorial (Y4) and with symbols (Y6, BS EN 60617 style used in UK schools) ---- */
const SYM={cell:(x,y)=>`<line x1="${x-6}" y1="${y-16}" x2="${x-6}" y2="${y+16}" stroke="${INK}" stroke-width="2.5"/><line x1="${x+6}" y1="${y-8}" x2="${x+6}" y2="${y+8}" stroke="${INK}" stroke-width="6"/>`,
 lamp:(x,y)=>`<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M${x-10} ${y-10}L${x+10} ${y+10}M${x+10} ${y-10}L${x-10} ${y+10}" stroke="${INK}" stroke-width="2.5"/>`,
 switchOpen:(x,y)=>`<circle cx="${x-14}" cy="${y}" r="3" fill="${INK}"/><circle cx="${x+14}" cy="${y}" r="3" fill="${INK}"/><line x1="${x-14}" y1="${y}" x2="${x+12}" y2="${y-14}" stroke="${INK}" stroke-width="2.5"/>`,
 switchClosed:(x,y)=>`<circle cx="${x-14}" cy="${y}" r="3" fill="${INK}"/><circle cx="${x+14}" cy="${y}" r="3" fill="${INK}"/><line x1="${x-14}" y1="${y}" x2="${x+14}" y2="${y}" stroke="${INK}" stroke-width="2.5"/>`,
 buzzer:(x,y)=>`<path d="M${x-14} ${y-2} A14 14 0 0 1 ${x+14} ${y-2} Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><line x1="${x-7}" y1="${y-2}" x2="${x-7}" y2="${y+14}" stroke="${INK}" stroke-width="2.5"/><line x1="${x+7}" y1="${y-2}" x2="${x+7}" y2="${y+14}" stroke="${INK}" stroke-width="2.5"/>`,
 motor:(x,y)=>`<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${INK}" stroke-width="2.5"/>${t(x,y+6,'M',{fs:16,fw:800,halo:false})}`};
P.reg('circuitSymbols',o=>{const items=[['cell','cell'],['battery (2 cells)','battery'],['bulb (lamp)','lamp'],['switch (open)','switchOpen'],['switch (closed)','switchClosed'],['buzzer','buzzer'],['motor','motor'],['wire','wire']];let s='';
 items.forEach(([n,k],i)=>{const x=70+(i%4)*125,y=60+Math.floor(i/4)*120;s+=`<line x1="${x-40}" y1="${y}" x2="${x+40}" y2="${y}" stroke="${INK}" stroke-width="2.5"/>`;
  if(k==='battery')s+=`<rect x="${x-24}" y="${y-18}" width="48" height="36" fill="#fdf8ee"/>`+SYM.cell(x-10,y)+SYM.cell(x+12,y);else if(k!=='wire'){s+=`<rect x="${x-20}" y="${y-18}" width="40" height="36" fill="#fdf8ee"/>`+SYM[k](x,y)}
  s+=t(x,y+44,n,{fs:13})});
 return W(520,270,s,{kind:'circuitSymbols',alt:'Circuit symbols',src:'Circuit symbols as taught in UK KS2 (BS EN 60617 style)'})});
P.reg('circuit',o=>{const parts=o.parts||['cell','lamp','switchClosed'];const open=parts.includes('switchOpen');let s='';
 const X0=110,X1=410,Y0=70,Y1=230;s+=`<rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
 const slots=[[ (X0+X1)/2,Y0],[X1,(Y0+Y1)/2],[(X0+X1)/2,Y1],[X0,(Y0+Y1)/2]];
 parts.forEach((p,i)=>{const [x,y]=slots[i];const vert=i%2===1;s+=`<rect x="${x-22}" y="${y-22}" width="44" height="44" fill="#fdf8ee"/>`;s+=vert?`<g transform="rotate(90 ${x} ${y})">${SYM[p](x,y)}</g>`:SYM[p](x,y)});
 if(parts.filter(p=>p==='lamp').length&&!open)for(const [i,p] of parts.entries())if(p==='lamp'){const [x,y]=slots[i];s+=`<circle cx="${x}" cy="${y}" r="24" fill="#ffd23d" opacity=".35"/>`}
 s+=t(260,275,open?'The switch is open: there is a gap, so no current flows.':'Complete loop: current flows and the bulb lights.',{fs:14});
 return W(520,295,s,{kind:'circuit',alt:'Circuit diagram',src:'Series circuit drawn with standard symbols'})});

/* ---- bar chart drawn from real numbers in the question (so it is always exact) ---- */
P.reg('bars',o=>{const d=o.data||[['A',3],['B',5]];const unit=o.unit||'';const max=Math.max(...d.map(x=>x[1]));const step=[1,2,5,10,20,25,50,100,200].find(s=>max/s<=6)||100;const top=Math.ceil(max/step)*step;
 const x0=70,y0=250,H=200,bw=Math.min(80,(420/d.length)-20);let s=`<line x1="${x0}" y1="${y0}" x2="500" y2="${y0}" stroke="${INK}" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0-H-10}" stroke="${INK}" stroke-width="2"/>`;
 for(let v=0;v<=top;v+=step){const y=y0-v/top*H;s+=`<line x1="${x0-5}" y1="${y}" x2="500" y2="${y}" stroke="#d8cfb8" stroke-width="1"/>`+t(x0-9,y+5,String(v),{a:'end',fs:13})}
 d.forEach(([n,v],i)=>{const x=x0+20+i*(420/d.length);s+=`<rect x="${x}" y="${y0-v/top*H}" width="${bw}" height="${v/top*H}" fill="${['#6a9be0','#5cb85c','#f2c46d','#e56b6f','#c39bd3'][i%5]}" stroke="${INK}" stroke-width="1.2"/>`+t(x+bw/2,y0+20,n,{fs:13})});
 s+=t(24,y0-H/2,unit,{fs:13,a:'middle'}).replace('<text','<text transform="rotate(-90 24 '+(y0-H/2)+')"')+t(285,22,o.title||'',{fs:15,fw:700});
 return W(520,290,s,{kind:'bars',alt:o.title||'bar chart',src:'Drawn from the numbers in the question'})});

/* ---- separating mixtures ---- */
P.reg('separate',o=>{const m=o.m||'filter';let s='';
 if(m==='filter'){s+=`<path d="M200 60 L320 60 L270 140 L270 180 L250 180 L250 140Z" fill="#e8e3d6" stroke="${INK}" stroke-width="2"/><path d="M212 66 L308 66 L262 136Z" fill="#fff" stroke="#9aa9b8" stroke-width="1.5"/><path d="M228 80 L292 80 L262 120Z" fill="#d9c38f"/>`+`<path d="M210 200 L310 200 L300 300 L220 300Z" fill="#cfe9f7" stroke="${INK}" stroke-width="2"/><path d="M222 250 L298 250 L300 300 L220 300Z" fill="#9fd3f0"/>`+lab(262,100,330,90,'sand stays in the',{fs:12})+t(334,110,'filter paper',{fs:12,a:'start'})+lab(280,270,330,260,'water passes',{fs:12})+t(334,280,'through',{fs:12,a:'start'})+t(260,30,'Filtering: separates an insoluble solid from a liquid',{fs:14,fw:700})}
 if(m==='evaporate'){s+=`<path d="M190 120 C190 170 330 170 330 120Z" fill="#f3f3f3" stroke="${INK}" stroke-width="2"/><path d="M200 130 C210 155 310 155 320 130Z" fill="#cfe9f7"/>`+`<g fill="#fff" stroke="#9aa9b8">${[0,1,2].map(i=>`<path d="M${230+i*30} 100 c-8 -14 8 -20 0 -34" fill="none" stroke="#9aa9b8" stroke-width="2"/>`).join('')}</g>`+`<path d="M230 200 L290 200 L280 240 L240 240Z" fill="#ff9f43" stroke="${INK}"/>`+t(260,226,'heat',{fs:12,halo:false})+lab(260,146,340,160,'salt crystals',{fs:12})+t(344,176,'are left behind',{fs:12,a:'start'})+lab(260,80,340,70,'water evaporates',{fs:12})+t(260,30,'Evaporating: gets a dissolved solid back',{fs:14,fw:700})}
 if(m==='sieve'){s+=`<ellipse cx="260" cy="120" rx="110" ry="24" fill="#cfc6b0" stroke="${INK}" stroke-width="2"/><g stroke="#8a7a5a">${[-80,-60,-40,-20,0,20,40,60,80].map(d=>`<line x1="${260+d}" y1="${100}" x2="${260+d}" y2="${142}"/>`).join('')}</g>`+[...Array(9)].map((_,i)=>`<ellipse cx="${200+i*14}" cy="${112+(i%2)*6}" rx="6" ry="3" fill="#fff" stroke="#9a8a6a"/>`).join('')+`<g fill="#c9b994">${[...Array(20)].map((_,i)=>`<circle cx="${210+(i*23)%110}" cy="${170+(i*17)%80}" r="2"/>`).join('')}</g>`+lab(240,112,380,80,'rice stays',{fs:12})+t(384,100,'in the sieve',{fs:12,a:'start'})+lab(250,200,380,210,'flour falls',{fs:12})+t(384,230,'through the holes',{fs:12,a:'start'})+t(260,30,'Sieving: separates big bits from small bits',{fs:14,fw:700})}
 if(m==='magnet'){s+=`<path d="M200 70 L200 150 A60 60 0 0 0 320 150 L320 70 L290 70 L290 150 A30 30 0 0 1 230 150 L230 70Z" fill="#e56b6f" stroke="${INK}" stroke-width="2"/><rect x="200" y="70" width="30" height="20" fill="#cfd4da"/><rect x="290" y="70" width="30" height="20" fill="#cfd4da"/>`+`<g stroke="#555" stroke-width="2">${[...Array(10)].map((_,i)=>`<line x1="${232+i*6}" y1="${215+(i%3)*4}" x2="${238+i*6}" y2="${222+(i%3)*4}"/>`).join('')}</g><path d="M150 270 L370 270" stroke="#d9c38f" stroke-width="22"/>`+lab(262,218,350,200,'iron filings',{fs:12})+t(354,220,'jump to the magnet',{fs:12,a:'start'})+lab(330,270,380,256,'sand stays behind',{fs:12})+t(260,30,'A magnet pulls out magnetic metals',{fs:14,fw:700})}
 return W(520,320,s,{kind:'separate',alt:'Separating mixtures',src:'KS2 separating: filtering, sieving, evaporating, magnetism'})});

/* ---- solar system: true order, relative planet sizes (diameters vs Earth, NASA) ---- */
const PL=[['Mercury',0.383,'#9e9e9e'],['Venus',0.949,'#e7c48a'],['Earth',1,'#4a90d9'],['Mars',0.532,'#c1440e'],['Jupiter',11.21,'#d8b48a'],['Saturn',9.45,'#e3cf9a'],['Uranus',4.01,'#9fe3e8'],['Neptune',3.88,'#4f6fd8']];
P.reg('solar',o=>{let s=`<rect width="620" height="300" rx="14" fill="#0e1235"/><circle cx="-210" cy="150" r="260" fill="#ffcf3d"/>`+t(20,40,'Sun',{a:'start',fs:16,fw:700,fill:'#2b2140',hc:'#ffcf3d'});
 let x=78;PL.forEach(([n,d,c],i)=>{const r=Math.max(2.5,d*4.6);x+=i===0?0:Math.max(44,(r+(PL[i-1][1]*4.6))+(n==="Saturn"||PL[i-1][0]==="Saturn"?30:16));s+=`<circle cx="${x}" cy="150" r="${r}" fill="${c}"/>`+(n==='Saturn'?`<ellipse cx="${x}" cy="150" rx="${r*1.55}" ry="${r*0.35}" fill="none" stroke="#e3cf9a" stroke-width="3"/>`:'')+t(x,150+Math.max(r,8)+20,n,{fs:13,fill:'#fff',hc:'#0e1235'})+t(x,150-Math.max(r,8)-10,String(i+1),{fs:12,fill:'#c8c6ff',hc:'#0e1235'})});
 s+=t(310,285,'Planet sizes to scale with each other. Distances are NOT to scale.',{fs:12,fill:'#fff',hc:'#0e1235'});
 return W(620,300,s,{kind:'solar',alt:'The eight planets in order from the Sun',src:'NASA planetary fact sheet: equatorial diameters relative to Earth',bg:false})});
/* day and night: Earth spins on its axis */
P.reg('daynight',o=>{let s=`<rect width="520" height="280" rx="14" fill="#0e1235"/><circle cx="40" cy="140" r="60" fill="#ffcf3d"/>`;for(let i=0;i<5;i++)s+=`<line x1="110" y1="${80+i*30}" x2="250" y2="${80+i*30}" stroke="#ffcf3d" stroke-width="2" stroke-dasharray="6 6"/>`;
 s+=`<circle cx="340" cy="140" r="80" fill="#4a90d9"/><path d="M340 60 A80 80 0 0 1 340 220Z" fill="#0b1a3a" opacity=".75"/><line x1="320" y1="50" x2="360" y2="230" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/>`;
 s+=t(290,140,'day',{fs:16,fw:700,fill:'#fff',hc:'#4a90d9'})+t(390,140,'night',{fs:16,fw:700,fill:'#fff',hc:'#0b1a3a'})+t(340,262,'Earth spins once every 24 hours (west to east)',{fs:13,fill:'#fff',hc:'#0e1235'})+t(450,60,'axis',{fs:13,fill:'#fff',hc:'#0e1235'});
 s+=`<path d="M270 70 A90 30 0 0 0 410 70" fill="none" stroke="#fff" stroke-width="2"/>`+ar(400,74,412,68,{c:'#fff',w:2,h:9});
 return W(520,280,s,{kind:'daynight',alt:'Day and night',src:'Earth rotates on its tilted axis once in about 24 hours',bg:false})});

/* ---- simple machines ---- */
P.reg('machines',o=>{const m=o.m||'lever';let s='';
 if(m==='lever'){s+=`<line x1="60" y1="200" x2="460" y2="140" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M320 168 L300 230 L340 230Z" fill="#6a7fdb" stroke="${INK}" stroke-width="2"/>`+`<rect x="400" y="96" width="50" height="40" fill="#9e9e9e" stroke="${INK}" stroke-width="2"/>`+lab(320,180,340,270,'pivot (fulcrum)')+t(425,90,'load',{fs:14,fw:700})+ar(90,130,90,190,{c:'#c0262d',w:4})+t(90,120,'effort (small push)',{fs:14,fw:700})+t(260,30,'A lever: a long arm on a pivot lifts a heavy load with less effort',{fs:13})}
 if(m==='pulley'){s+=`<line x1="100" y1="30" x2="420" y2="30" stroke="${INK}" stroke-width="6"/><line x1="260" y1="30" x2="260" y2="60" stroke="${INK}" stroke-width="3"/><circle cx="260" cy="90" r="30" fill="#cfd4da" stroke="${INK}" stroke-width="3"/><circle cx="260" cy="90" r="5" fill="${INK}"/><line x1="230" y1="90" x2="230" y2="250" stroke="#8a5a2b" stroke-width="3"/><line x1="290" y1="90" x2="290" y2="200" stroke="#8a5a2b" stroke-width="3"/><rect x="265" y="200" width="50" height="50" fill="#9e9e9e" stroke="${INK}" stroke-width="2"/>`+t(290,280,'load',{fs:14,fw:700})+ar(230,200,230,270,{c:'#c0262d',w:3})+t(170,280,'pull down',{fs:14,fw:700})+ar(290,195,290,150,{c:'#1d6b3a',w:3})+t(370,90,'wheel and rope',{fs:14})+t(370,140,'load goes up',{fs:13})}
 if(m==='gears'){const gear=(cx,cy,r,n,c,rot=0)=>{let d='';for(let i=0;i<n;i++){const a=(i/n)*2*Math.PI+rot,b=a+Math.PI/n;d+=`${i?'L':'M'}${(cx+(r+8)*Math.cos(a)).toFixed(1)} ${(cy+(r+8)*Math.sin(a)).toFixed(1)}L${(cx+(r+8)*Math.cos(b-0.12)).toFixed(1)} ${(cy+(r+8)*Math.sin(b-0.12)).toFixed(1)}L${(cx+r*Math.cos(b)).toFixed(1)} ${(cy+r*Math.sin(b)).toFixed(1)}L${(cx+r*Math.cos(b+Math.PI/n)).toFixed(1)} ${(cy+r*Math.sin(b+Math.PI/n)).toFixed(1)}`}return `<path d="${d}Z" fill="${c}" stroke="${INK}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="6" fill="${INK}"/>`};
  s+=gear(180,160,90,24,'#f2c46d')+gear(180+90+8+45+4,160,45,12,'#6a9be0',0.13);
  s+=t(180,290,'big gear: 24 teeth',{fs:14})+t(330,240,'small gear: 12 teeth',{fs:14})+t(260,30,'1 turn of the big gear = 2 turns of the small gear (faster)',{fs:13});
  s+=`<path d="M120 80 A90 90 0 0 1 220 70" fill="none" stroke="#c0262d" stroke-width="3"/>`+ar(214,68,226,72,{c:'#c0262d',w:3,h:9})+`<path d="M350 105 A55 55 0 0 0 290 120" fill="none" stroke="#c0262d" stroke-width="3"/>`+ar(296,116,286,126,{c:'#c0262d',w:3,h:9})}
 if(m==='air'){s+=`<path d="M160 70 C160 20 360 20 360 70Z" fill="#ff9cc6" stroke="${INK}" stroke-width="2"/><g stroke="${INK}" stroke-width="1.5"><line x1="160" y1="70" x2="250" y2="170"/><line x1="360" y1="70" x2="270" y2="170"/><line x1="260" y1="40" x2="260" y2="170"/></g><circle cx="260" cy="185" r="16" fill="#f2c9a0" stroke="${INK}"/><rect x="246" y="200" width="28" height="40" rx="6" fill="#6a9be0" stroke="${INK}"/>`+ar(260,64,260,6,{c:'#2563a8',w:4})+ar(260,250,260,305,{c:'#1d6b3a',w:4})+t(330,24,'air resistance (up)',{fs:14,a:'start'})+t(290,290,'gravity (down)',{fs:14,a:'start'})}
 return W(520,310,s,{kind:'machines',alt:m,src:'KS2 forces and simple machines'})});

/* ---- classification hierarchy (Linnaeus) ---- */
P.reg('taxonomy',o=>{const lv=[['Kingdom','Animalia'],['Phylum','Chordata'],['Class','Mammalia'],['Order','Primates'],['Family','Hominidae'],['Genus','Homo'],['Species','sapiens']];let s=t(260,26,'How Linnaeus sorted living things: humans',{fs:15,fw:700});
 lv.forEach(([a,b],i)=>{const w=440-i*50,x=260-w/2,y=40+i*38;s+=`<rect x="${x}" y="${y}" width="${w}" height="32" rx="6" fill="${['#e3f2fd','#e8f5e9','#fff8e1','#fce4ec','#ede7f6','#e0f7fa','#fff3e0'][i]}" stroke="${INK}"/>`+t(260,y+21,`${a}: ${b}`,{fs:14,halo:false})});
 s+=t(260,322,'Scientific (binomial) name: Homo sapiens = genus + species',{fs:13,it:true});
 return W(520,335,s,{kind:'taxonomy',alt:'Classification levels',src:'Linnaean ranks; Homo sapiens classification'})});

/* ---- double circulation schematic ---- */
P.reg('circulation',o=>{let s='';const R='#d63031',B='#2e5aac';
 s+=`<rect x="200" y="20" width="120" height="50" rx="20" fill="#f6c1c1" stroke="${INK}"/>`+t(260,50,'lungs',{fs:15,fw:700,halo:false});
 s+=`<rect x="200" y="250" width="120" height="50" rx="20" fill="#f3e2b3" stroke="${INK}"/>`+t(260,272,'body: muscles',{fs:13,fw:700,halo:false})+t(260,288,'and organs',{fs:13,fw:700,halo:false});
 s+=`<path d="M220 120 C200 120 195 140 210 160 L260 200 L310 160 C325 140 320 120 300 120 C285 120 270 128 260 140 C250 128 235 120 220 120Z" fill="#e17055" stroke="${INK}" stroke-width="2"/>`+t(260,160,'heart',{fs:14,fw:700,fill:'#fff',halo:false});
 s+=`<path d="M235 125 C180 110 170 80 205 60" stroke="${B}" stroke-width="5" fill="none"/>`+ar(208,62,212,56,{c:B,w:5});
 s+=`<path d="M315 60 C350 80 345 110 290 125" stroke="${R}" stroke-width="5" fill="none"/>`+ar(296,124,288,126,{c:R,w:5});
 s+=`<path d="M300 180 C380 190 380 240 320 262" stroke="${R}" stroke-width="5" fill="none"/>`+ar(326,260,318,264,{c:R,w:5});
 s+=`<path d="M200 262 C140 240 140 190 222 178" stroke="${B}" stroke-width="5" fill="none"/>`+ar(216,179,226,177,{c:B,w:5});
 s+=t(420,110,'red: blood rich in oxygen',{fs:13,fill:R})+t(420,130,'(arteries carry it away',{fs:12})+t(420,146,'from the heart)',{fs:12});
 s+=t(100,110,'blue: oxygen used up,',{fs:13,fill:B})+t(100,126,'carries carbon dioxide',{fs:12})+t(100,142,'(veins bring it back)',{fs:12});
 return W(520,315,s,{kind:'circulation',alt:'The double circulation',src:'Double circulation: right heart to lungs, left heart to body; arteries away, veins back'})});

/* ---- light: refraction, prism spectrum, periscope ---- */
P.reg('light6',o=>{const m=o.m||'prism';let s='';
 if(m==='prism'){s+=`<path d="M220 60 L300 220 L140 220Z" fill="#e3f3fc" stroke="${INK}" stroke-width="2.5"/>`+`<line x1="40" y1="150" x2="190" y2="150" stroke="#fff" stroke-width="5"/><line x1="40" y1="150" x2="190" y2="150" stroke="#888" stroke-width="1"/>`+t(80,140,'white light',{fs:13});
  ['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#3949ab','#8e24aa'].forEach((c,i)=>{s+=`<line x1="250" y1="${150+i*2}" x2="480" y2="${120+i*14}" stroke="${c}" stroke-width="4"/>`});
  s+=t(420,108,'red, orange, yellow, green,',{fs:12})+t(420,224,'blue, indigo, violet',{fs:12})+t(220,250,'a prism splits white light into a spectrum',{fs:14,fw:700})}
 if(m==='refract'){s+=`<rect x="20" y="150" width="480" height="140" fill="#9fd3f0"/>`+t(470,175,'water',{fs:13,a:'end',hc:'#9fd3f0'})+t(470,60,'air',{fs:13,a:'end'})+`<line x1="260" y1="40" x2="260" y2="280" stroke="${INK}" stroke-dasharray="5 5"/>`+ar(120,20,258,148,{c:'#f5a623',w:3})+ar(262,152,330,280,{c:'#f5a623',w:3})+`<line x1="262" y1="152" x2="400" y2="280" stroke="#f5a623" stroke-dasharray="4 5"/>`+t(390,250,'without bending',{fs:12})+t(160,300,'light bends (refracts) as it goes into water',{fs:14,fw:700})}
 if(m==='periscope'){s+=`<path d="M200 40 L280 40 L280 250 L200 250Z" fill="#cfd4da" stroke="${INK}" stroke-width="2"/><line x1="205" y1="45" x2="275" y2="115" stroke="#5b8bd6" stroke-width="6"/><line x1="205" y1="175" x2="275" y2="245" stroke="#5b8bd6" stroke-width="6"/>`+ar(60,80,236,80,{c:'#f5a623',w:3})+ar(240,84,240,206,{c:'#f5a623',w:3})+ar(244,210,400,210,{c:'#f5a623',w:3})+lab(250,95,330,60,'mirror')+lab(250,225,330,270,'mirror')+t(60,66,'light from the object',{fs:12,a:'start'})+t(420,200,'eye',{fs:13,fw:700})}
 return W(520,310,s,{kind:'light6',alt:m,src:'KS2 light: refraction, dispersion by a prism, periscope mirrors at 45°'})});
})();
