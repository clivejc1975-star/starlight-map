/* Science diagrams (KS2 level and up), picture-fidelity library. Every fact drawn here is listed with its source in data-src. */
(function(){
const P=PIC,t=P.t,lab=P.lab,ar=P.arrow,W=(w,h,s,o)=>P.wrap(w,h,s,o);
const INK='#2b2140',GRN='#3c9a46',DG='#2a6e33',BRN='#8a5a2b',SKY='#cfe9f7';

/* ---- flowering plant, labelled (roots, stem, leaf, flower) ---- */
P.reg('plant',o=>{const hl=o.hl;const c=k=>hl===k?'#ff7a59':null;
 let s=`<rect x="0" y="250" width="520" height="90" fill="#c9a57a"/><rect x="0" y="246" width="520" height="8" fill="#7fb069"/>`;
 // roots: branching, drawn below soil
 s+=`<g stroke="${c('roots')||'#e8d9b0'}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M200 250 C200 280 190 300 170 325"/><path d="M200 250 C204 285 214 305 236 328"/><path d="M200 262 C185 272 165 276 148 292"/><path d="M200 266 C220 276 242 280 258 296"/><path d="M190 300 C180 304 172 312 166 318"/><path d="M211 298 C222 306 228 312 232 318"/></g>`;
 // stem
 s+=`<path d="M200 250 C198 200 203 150 200 92" stroke="${c('stem')||GRN}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 // leaves with midrib and veins
 const leaf=(x,y,dir,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${dir} 1)"><path d="M0 0 C25 -28 70 -24 92 0 C70 22 25 26 0 0Z" fill="${c('leaves')||'#5cb85c'}" stroke="${DG}" stroke-width="2"/><path d="M0 0 L90 0 M30 0 L45 -12 M30 0 L45 12 M55 0 L70 -10 M55 0 L70 10" stroke="${DG}" stroke-width="1.5" fill="none"/></g>`;
 s+=leaf(200,205,1,-20)+leaf(200,165,-1,-18);
 // flower: petals, centre
 s+=`<g transform="translate(200 80)">${[0,60,120,180,240,300].map(a=>`<ellipse rx="15" ry="30" cy="-28" transform="rotate(${a})" fill="${c('flower')||'#ff9cc6'}" stroke="#b8467a" stroke-width="2"/>`).join('')}<circle r="14" fill="#ffd23d" stroke="#b8860b" stroke-width="2"/></g>`;
 const L=o.labels!==false;
 if(L)s+=lab(228,72,330,50,'flower')+lab(270,195,340,170,'leaf')+lab(203,232,340,232,'stem')+lab(232,318,340,312,'roots')+t(60,280,'soil',{fs:16,fill:'#5a3a17',hc:'#c9a57a'});
 return W(520,340,s,{kind:'plant',alt:'Parts of a flowering plant',src:'Standard KS2 plant diagram: roots, stem, leaves, flower'})});

/* ---- flower cut in half: stamen (anther, filament), carpel (stigma, style, ovary), petal, sepal ---- */
P.reg('flower',o=>{let s='';
 s+=`<path d="M260 300 L260 240" stroke="${GRN}" stroke-width="10"/>`;
 s+=`<path d="M210 238 C215 250 240 256 260 256 C280 256 305 250 310 238Z" fill="#7fb069" stroke="${DG}" stroke-width="2"/>`; // receptacle
 s+=`<path d="M216 240 C190 236 168 214 172 196 C186 206 204 222 222 232Z M304 240 C330 236 352 214 348 196 C334 206 316 222 298 232Z" fill="#5cb85c" stroke="${DG}" stroke-width="2"/>`; //sepals
 s+=`<path d="M226 236 C180 200 160 120 196 80 C214 120 230 180 240 232Z M294 236 C340 200 360 120 324 80 C306 120 290 180 280 232Z" fill="#ff9cc6" stroke="#b8467a" stroke-width="2"/>`; // petals
 s+=`<path d="M244 240 C236 226 238 208 252 200 L268 200 C282 208 284 226 276 240Z" fill="#a5d6a7" stroke="${DG}" stroke-width="2"/>`; //ovary
 s+=`<circle cx="254" cy="222" r="4" fill="#fff" stroke="${DG}"/><circle cx="266" cy="226" r="4" fill="#fff" stroke="${DG}"/><circle cx="259" cy="232" r="4" fill="#fff" stroke="${DG}"/>`; //ovules
 s+=`<path d="M260 200 L260 130" stroke="#7fb069" stroke-width="6"/><path d="M248 130 C250 118 270 118 272 130Z" fill="#c5e1a5" stroke="${DG}" stroke-width="2"/>`; //style,stigma
 s+=`<path d="M246 236 C230 200 222 170 214 140 M274 236 C290 200 298 170 306 140" stroke="#e8c27a" stroke-width="3" fill="none"/><ellipse cx="212" cy="134" rx="9" ry="13" fill="#ffd23d" stroke="#b8860b" stroke-width="2"/><ellipse cx="308" cy="134" rx="9" ry="13" fill="#ffd23d" stroke="#b8860b" stroke-width="2"/>`;
 s+=`<g fill="#ffd23d">${[[196,118],[202,110],[320,116],[314,108],[190,128]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>`;
 s+=lab(260,124,340,36,'stigma')+lab(260,165,350,84,'style')+lab(272,222,410,232,'ovary')+lab(316,134,410,134,'anther')+lab(300,190,410,184,'filament')+lab(198,112,80,60,'pollen')+lab(178,150,60,140,'petal')+lab(184,208,60,215,'sepal');
 s+=t(260,322,'carpel = stigma + style + ovary   ·   stamen = anther + filament',{fs:13});
 return W(520,335,s,{kind:'flower',alt:'Parts of a flower',src:'KS2/KS3 flower structure: stamen (anther, filament), carpel (stigma, style, ovary)'})});

/* ---- life cycle ring ---- */
const ring=(kind,stages,title,src)=>P.reg(kind,o=>{const n=stages.length,cx=260,cy=200,R=118;let s=t(cx,26,title,{fs:18,fw:700});
 const pos=stages.map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+R*Math.cos(a),cy+R*Math.sin(a)]});
 stages.forEach((st,i)=>{const [x,y]=pos[i],[x2,y2]=pos[(i+1)%n];const a0=Math.atan2(y-cy,x-cx),a1=Math.atan2(y2-cy,x2-cx);
  const m=(a0+((a1-a0+2*Math.PI)%(2*Math.PI))/2);const ax=cx+(R+2)*Math.cos(m),ay=cy+(R+2)*Math.sin(m);
  s+=`<path d="M${(cx+R*Math.cos(a0+0.32)).toFixed(1)} ${(cy+R*Math.sin(a0+0.32)).toFixed(1)} A${R} ${R} 0 0 1 ${(cx+R*Math.cos(a0+(2*Math.PI/n)-0.32)).toFixed(1)} ${(cy+R*Math.sin(a0+(2*Math.PI/n)-0.32)).toFixed(1)}" fill="none" stroke="${INK}" stroke-width="2.5" marker-end="url(#ah)"/>`});
 stages.forEach((st,i)=>{const [x,y]=pos[i];s+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="34" fill="#fff" stroke="${INK}" stroke-width="2"/>${st[1]}</g>`+t(x,y+52,st[0],{fs:15,fw:700})});
 return W(520,385,`<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${INK}"/></marker></defs>`+s,{kind,alt:title,src})});
const egg=(c='#f6f1d6')=>`<ellipse rx="10" ry="13" fill="${c}" stroke="#8a7a5a" stroke-width="2"/>`;
ring('lc-butterfly',[['egg',`<ellipse rx="7" ry="9" fill="#f6f1d6" stroke="#8a7a5a" stroke-width="2"/><ellipse cx="9" cy="6" rx="5" ry="7" fill="#f6f1d6" stroke="#8a7a5a"/>`],['caterpillar (larva)',`<g fill="#7fb069" stroke="${DG}">${[-18,-9,0,9,18].map(x=>`<circle cx="${x}" cy="0" r="7"/>`).join('')}</g><circle cx="22" cy="-3" r="2" fill="${INK}"/>`],['chrysalis (pupa)',`<path d="M0 -26 C12 -14 12 14 0 24 C-12 14 -12 -14 0 -26Z" fill="#b5a36a" stroke="#6b5a2a" stroke-width="2"/>`],['adult butterfly',`<path d="M0 0 C-26 -30 -30 -4 -6 4 C-26 10 -18 28 0 8 C18 28 26 10 6 4 C30 -4 26 -30 0 0Z" fill="#ff9f43" stroke="#7a3b00" stroke-width="1.8"/><line x1="0" y1="-12" x2="0" y2="14" stroke="${INK}" stroke-width="3"/>`]],'Butterfly: complete metamorphosis','Complete metamorphosis: egg, larva, pupa, adult');
ring('lc-frog',[['frogspawn',`<g fill="#e0f0ff" stroke="#4a6c8a">${[[-10,-6],[6,-8],[-2,6],[12,6],[-14,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/><circle cx="${x}" cy="${y}" r="2" fill="${INK}"/>`).join('')}</g>`],['tadpole',`<ellipse cx="-6" rx="11" ry="9" fill="#5b5b45"/><path d="M4 0 C16 -8 22 6 30 -2" stroke="#5b5b45" stroke-width="4" fill="none"/>`],['froglet',`<ellipse rx="12" ry="9" fill="#6fae4a"/><path d="M8 2 C18 4 22 10 26 6" stroke="#6fae4a" stroke-width="4" fill="none"/><path d="M-8 6 l-8 10 M6 7 l6 10" stroke="#6fae4a" stroke-width="3"/>`],['adult frog',`<ellipse rx="18" ry="12" fill="#4f9d3a"/><circle cx="-8" cy="-11" r="5" fill="#4f9d3a"/><circle cx="8" cy="-11" r="5" fill="#4f9d3a"/><circle cx="-8" cy="-12" r="2" fill="${INK}"/><circle cx="8" cy="-12" r="2" fill="${INK}"/><path d="M-16 6 l-10 12 M16 6 l10 12" stroke="#4f9d3a" stroke-width="4"/>`]],'Frog: amphibian life cycle','Amphibian metamorphosis: spawn, tadpole, froglet, adult');
ring('lc-bird',[['egg',egg()],['chick hatches',`<path d="M-14 6 C-14 -18 14 -18 14 6Z" fill="#ffe066" stroke="#b8860b" stroke-width="2"/><path d="M-16 6 l6 -6 6 6 6 -6 6 6 6 -6 2 6 C10 22 -10 22 -16 6Z" fill="#f6f1d6" stroke="#8a7a5a" stroke-width="1.6"/><path d="M12 -8 l8 2 -8 3Z" fill="#ff9f43"/>`],['young bird',`<ellipse rx="14" ry="10" fill="#9c8b6e"/><circle cx="12" cy="-8" r="7" fill="#9c8b6e"/><path d="M18 -8 l8 2 -8 2Z" fill="#ff9f43"/>`],['adult bird',`<ellipse rx="18" ry="11" fill="#6a7fdb"/><circle cx="15" cy="-9" r="8" fill="#6a7fdb"/><path d="M22 -9 l9 2 -9 3Z" fill="#ff9f43"/><path d="M-14 -2 l-14 -6 4 10Z" fill="#4a5fb0"/>`]],'Bird: life cycle','Birds lay hard-shelled eggs');
ring('lc-mammal',[['baby (born live, fed milk)',`<circle cy="-4" r="10" fill="#f2c9a0"/><ellipse cy="12" rx="13" ry="9" fill="#cfe9f7"/>`],['child',`<circle cy="-12" r="8" fill="#f2c9a0"/><rect x="-7" y="-4" width="14" height="18" rx="5" fill="#ff9cc6"/>`],['adolescent',`<circle cy="-15" r="7" fill="#f2c9a0"/><rect x="-7" y="-8" width="14" height="24" rx="5" fill="#5fa8ff"/>`],['adult',`<circle cy="-16" r="7" fill="#f2c9a0"/><rect x="-8" y="-9" width="16" height="27" rx="5" fill="#7fb069"/>`]],'Human (mammal) life cycle','Mammals give birth to live young and feed them milk');
ring('lc-plant',[['seed',`<ellipse rx="9" ry="13" fill="#b07d4a" stroke="#6b4a2a" stroke-width="2"/>`],['germination',`<ellipse cy="8" rx="9" ry="12" fill="#b07d4a"/><path d="M0 0 C0 -12 4 -16 8 -20" stroke="${GRN}" stroke-width="3" fill="none"/><path d="M0 18 l-4 8 M0 18 l4 8" stroke="#e8d9b0" stroke-width="2"/>`],['seedling',`<path d="M0 22 L0 -6" stroke="${GRN}" stroke-width="3"/><path d="M0 -6 C-14 -18 -20 -6 0 -6 C20 -6 14 -18 0 -6" fill="#5cb85c"/>`],['flowering plant',`<path d="M0 24 L0 -8" stroke="${GRN}" stroke-width="3"/><circle cy="-14" r="9" fill="#ff9cc6"/><circle cy="-14" r="4" fill="#ffd23d"/><path d="M0 8 C-12 0 -14 10 0 8" fill="#5cb85c"/>`],['pollination',`<circle r="11" fill="#ff9cc6"/><circle r="5" fill="#ffd23d"/><ellipse cx="18" cy="-14" rx="7" ry="5" fill="#ffd23d" stroke="${INK}"/><path d="M14 -14 h8" stroke="${INK}" stroke-width="2"/>`],['seed dispersal',`<circle cx="-6" cy="8" r="3" fill="#b07d4a"/><path d="M-6 8 L10 -14" stroke="#8a7a5a"/><g stroke="#8a7a5a">${[0,40,80,120,160,200,240,280,320].map(a=>`<line x1="10" y1="-14" x2="${(10+9*Math.cos(a*Math.PI/180)).toFixed(1)}" y2="${(-14+9*Math.sin(a*Math.PI/180)).toFixed(1)}"/>`).join('')}</g>`]],'Flowering plant life cycle','KS2 flowering plant life cycle');

/* ---- Eatwell Guide proportions (gov.uk, 2016): fruit & veg 40%, starchy carbohydrates 38%, protein 12%, dairy 8%, oils 1% ---- */
P.reg('eatwell',o=>{const seg=[['Fruit and vegetables',40,'#5cb85c'],['Potatoes, bread, rice, pasta',38,'#f2c46d'],['Beans, fish, eggs, meat (protein)',12,'#e56b6f'],['Dairy and alternatives',8,'#7fb3e0'],['Oils and spreads',1,'#c39bd3']];
 const cx=150,cy=165,r=130;let a=-Math.PI/2,s='',tot=99;
 seg.forEach(([n,p,c],i)=>{const a2=a+p/tot*2*Math.PI;s+=`<path d="M${cx} ${cy}L${(cx+r*Math.cos(a)).toFixed(1)} ${(cy+r*Math.sin(a)).toFixed(1)}A${r} ${r} 0 ${a2-a>Math.PI?1:0} 1 ${(cx+r*Math.cos(a2)).toFixed(1)} ${(cy+r*Math.sin(a2)).toFixed(1)}Z" fill="${c}" stroke="#fff" stroke-width="3"/>`;
  s+=`<rect x="300" y="${40+i*48}" width="22" height="22" rx="4" fill="${c}"/>`+t(330,56+i*48,`${n}: ${p}%`,{a:'start',fs:13});a=a2});
 s+=t(300,300,'Foods high in fat, salt and sugar: eat less often,',{a:'start',fs:12})+t(300,316,'in small amounts (outside the plate).',{a:'start',fs:12});
 return W(620,335,s,{kind:'eatwell',alt:'The Eatwell Guide',src:'Eatwell Guide proportions, gov.uk (Public Health England 2016): 40/38/12/8/1%'})});

/* ---- arm muscles: biceps and triceps, antagonistic pair ---- */
P.reg('muscles',o=>{const bent=o.bent!==false;let s='';
 // upper arm bone (humerus) and forearm bones
 s+=`<rect x="70" y="150" width="190" height="16" rx="8" fill="#f3ead2" stroke="#8a7a5a" stroke-width="2"/>`;
 s+=bent?`<g transform="rotate(-62 262 158)"><rect x="262" y="146" width="180" height="11" rx="5" fill="#f3ead2" stroke="#8a7a5a" stroke-width="2"/><rect x="262" y="160" width="180" height="9" rx="4" fill="#f3ead2" stroke="#8a7a5a" stroke-width="2"/></g>`:`<rect x="262" y="146" width="190" height="11" rx="5" fill="#f3ead2" stroke="#8a7a5a" stroke-width="2"/><rect x="262" y="160" width="190" height="9" rx="4" fill="#f3ead2" stroke="#8a7a5a" stroke-width="2"/>`;
 s+=`<circle cx="262" cy="158" r="13" fill="#e8dcc0" stroke="#8a7a5a" stroke-width="2"/>`;
 // biceps (front/top) and triceps (back/bottom)
 s+=bent?`<path d="M90 148 C130 88 230 86 262 120 C272 132 285 120 290 108" fill="#e56b6f" stroke="#9b2c2c" stroke-width="2"/>`:`<path d="M90 148 C140 126 220 126 262 146 L300 146" fill="#e56b6f" stroke="#9b2c2c" stroke-width="2"/>`;
 s+=bent?`<path d="M90 168 C140 186 220 186 262 170" fill="#f4a3a6" stroke="#9b2c2c" stroke-width="2"/>`:`<path d="M90 168 C140 200 220 200 262 172 L250 168Z" fill="#f4a3a6" stroke="#9b2c2c" stroke-width="2"/>`;
 s+=lab(170,104,300,36,bent?'biceps: contracts (shorter, fatter)':'biceps: relaxes')+lab(200,184,330,268,bent?'triceps: relaxes':'triceps: contracts')+lab(262,158,330,230,'elbow joint')+lab(130,158,150,250,'humerus (bone)');
 s+=t(260,26,'Muscles can only PULL. They work in pairs to move a joint.',{fs:14});
 return W(520,305,s,{kind:'muscles',alt:'Biceps and triceps move the elbow',src:'Antagonistic muscle pair (KS2/KS3)'})});

/* ---- fossil formation: 4 stages ---- */
P.reg('fossil',o=>{let s='';const step=(i,title,inner)=>`<g transform="translate(${12+i*128} 20)"><rect width="118" height="250" rx="10" fill="${SKY}" stroke="${INK}" stroke-width="1.5"/>${inner}${t(59,272,(i+1)+'. '+title.split('|')[0],{fs:12})}${title.includes('|')?t(59,288,title.split('|')[1],{fs:12}):''}</g>`;
 const water=`<rect x="0" y="0" width="118" height="120" rx="10" fill="#9fd3f0"/>`,sand=(h,c)=>`<rect x="0" y="${250-h}" width="118" height="${h}" fill="${c}"/>`;
 const bones=(y,c='#f3ead2')=>`<g fill="${c}" stroke="#8a7a5a"><ellipse cx="40" cy="${y}" rx="12" ry="5"/><rect x="50" y="${y-2}" width="40" height="4"/>${[56,64,72,80].map(x=>`<rect x="${x}" y="${y-9}" width="3" height="18"/>`).join('')}</g>`;
 s+=step(0,'animal dies|in the sea',water+sand(130,'#d9c38f')+`<g transform="translate(30 116)"><path d="M0 0 C10 -10 40 -10 56 0 C40 8 10 8 0 0Z" fill="#7fb3e0" stroke="${INK}"/></g>`);
 s+=step(1,'buried by|sand and mud',water+sand(130,'#d9c38f')+`<rect x="0" y="108" width="118" height="16" fill="#b7a06c"/>`+bones(116));
 s+=step(2,'layers press|down: rock',`<rect x="0" y="0" width="118" height="250" rx="10" fill="#9fd3f0"/>`+[0,1,2,3,4].map(i=>`<rect x="0" y="${40+i*24}" width="118" height="24" fill="${['#e8d6a8','#d9c38f','#c9b07a','#b7a06c','#a88f5c'][i]}"/>`).join('')+sand(90,'#9a8350')+bones(180,'#d1c7a8'));
 s+=step(3,'rock wears|away: fossil!',`<rect x="0" y="0" width="118" height="250" rx="10" fill="${SKY}"/><path d="M0 150 L118 130 L118 250 L0 250Z" fill="#a88f5c"/>`+bones(170,'#6b5a3a'));
 return W(530,320,s,{kind:'fossil',alt:'How a fossil forms',src:'KS2 fossilisation sequence: death, burial in sediment, rock layers form, erosion exposes fossil'})});

/* ---- soil / rock layers ---- */
P.reg('layers',o=>{const L=[['topsoil (with humus)','#5a3a1e',50],['subsoil','#9a6b3c',60],['weathered rock','#b8a07a',60],['bedrock','#8c8c8c',80]];let y=40,s=`<rect x="40" y="10" width="260" height="30" fill="#7fb069"/>`;
 L.forEach(([n,c,h],i)=>{s+=`<rect x="40" y="${y}" width="260" height="${h}" fill="${c}"/>`+lab(300,y+h/2,330,y+h/2,n);y+=h});
 s+=t(170,y+24,o.oldest?'oldest layers are at the bottom':'',{fs:14});
 s+=`<path d="M120 56 c8 -6 16 6 24 0 s16 6 24 0" stroke="#e8a0a0" stroke-width="4" fill="none"/>`+lab(150,56,150,26,'earthworm',{a:'middle'});
 return W(520,y+40,s,{kind:'layers',alt:'Soil layers',src:'Soil profile: topsoil, subsoil, weathered rock, bedrock'})});

/* ---- light: source -> object -> eye; mirror reflection; shadow ---- */
const sun=(x,y,r=22)=>`<g transform="translate(${x} ${y})">${[0,45,90,135,180,225,270,315].map(a=>`<line x1="0" y1="${-r-4}" x2="0" y2="${-r-14}" stroke="#f5a623" stroke-width="4" transform="rotate(${a})"/>`).join('')}<circle r="${r}" fill="#ffd23d" stroke="#f5a623" stroke-width="3"/></g>`;
const eye=(x,y,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1)"><path d="M-26 0 C-12 -16 12 -16 26 0 C12 16 -12 16 -26 0Z" fill="#fff" stroke="${INK}" stroke-width="2"/><circle r="9" fill="#5b8bd6"/><circle r="4" fill="${INK}"/></g>`;
P.reg('see',o=>{let s=sun(60,70)+`<rect x="230" y="190" width="70" height="90" rx="6" fill="#e56b6f" stroke="#9b2c2c" stroke-width="2"/>`+t(265,240,'book',{fs:14,fill:'#fff',halo:false})+eye(450,120,true);
 s+=ar(85,92,228,192,{c:'#f5a623'})+ar(298,192,420,130,{c:'#f5a623'});
 s+=t(140,170,'light travels in straight lines',{fs:13})+t(380,200,'reflects into the eye',{fs:13});
 s+=t(60,130,'light source',{fs:14,fw:700})+t(450,90,'eye',{fs:14,fw:700});
 return W(520,300,s,{kind:'see',alt:'We see objects when light reflects off them into our eyes',src:'KS2 ray diagram: source, object, eye'})});
P.reg('shadow',o=>{const near=!!o.near;const tx=near?150:60,big=near?1.9:1.25;let s=`<rect x="440" y="20" width="16" height="280" fill="#d9d2c0"/>`+t(448,316,'screen',{fs:13});
 s+=`<g transform="translate(${tx} 160)"><rect x="-30" y="-14" width="44" height="28" rx="6" fill="#6a7fdb" stroke="${INK}"/><path d="M14 -14 L30 -22 L30 22 L14 14Z" fill="#ffd23d" stroke="${INK}"/></g>`+t(tx,200,'torch',{fs:13});
 s+=`<rect x="250" y="130" width="26" height="60" rx="4" fill="#8a5a2b" stroke="${INK}"/>`+t(263,215,'opaque object',{fs:13});
 const h=30*big*2.1;s+=`<rect x="440" y="${160-h}" width="16" height="${2*h}" fill="#3a3550"/>`+t(400,160-h-6,'shadow',{fs:13});
 s+=`<line x1="${tx+30}" y1="160" x2="440" y2="${160-h}" stroke="#f5a623" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="${tx+30}" y1="160" x2="440" y2="${160+h}" stroke="#f5a623" stroke-width="1.5" stroke-dasharray="5 4"/>`;
 s+=t(260,40,near?'Torch closer: bigger shadow':'Torch further away: smaller shadow',{fs:15,fw:700});
 return W(520,330,s,{kind:'shadow',alt:'How a shadow forms',src:'Shadows: opaque object blocks light; size depends on distance from source'})});

/* ---- forces: push, pull, friction, gravity arrows ---- */
P.reg('forces',o=>{let s=`<rect x="20" y="230" width="480" height="20" fill="#b9a27a"/>`;
 s+=`<rect x="200" y="160" width="110" height="70" rx="8" fill="#6a7fdb" stroke="${INK}" stroke-width="2"/>`+t(255,200,'box',{fs:15,fill:'#fff',halo:false});
 s+=ar(80,195,195,195,{c:'#c0262d',w:5})+t(130,182,'push',{fs:15,fw:700});
 s+=ar(420,195,320,195,{c:'#2563a8',w:3,dash:'6 4'})+t(380,182,'friction',{fs:15,fw:700})+t(380,216,'(slows it down)',{fs:12});
 s+=ar(255,236,255,300,{c:'#1d6b3a',w:4})+t(300,292,'gravity (weight)',{fs:14,a:'start'});
 s+=t(260,40,'Forces are measured in newtons (N)',{fs:15});
 return W(520,320,s,{kind:'forces',alt:'Push, friction and gravity on a box',src:'KS2 forces: arrows show direction; friction opposes motion'})});

/* ---- magnets: attract / repel, field lines ---- */
const bar=(x,y,a='N',b='S')=>`<g transform="translate(${x} ${y})"><rect width="60" height="30" fill="${a==='N'?'#e56b6f':'#6a9be0'}"/><rect x="60" width="60" height="30" fill="${a==='N'?'#6a9be0':'#e56b6f'}"/>${t(30,21,a,{fs:16,fw:800,fill:'#fff',halo:false})}${t(90,21,b,{fs:16,fw:800,fill:'#fff',halo:false})}</g>`;
P.reg('magnets',o=>{let s=bar(20,50)+bar(170,50)+t(160,40,'N and S: attract (pull together)',{fs:14,a:'start'})+ar(142,65,156,65,{c:INK,w:2,h:8})+ar(168,65,156,65,{c:INK,w:2,h:8});
 s+=bar(20,140,'S','N')+bar(190,140,'N','S');
 s+=t(170,130,'N and N: repel (push apart)',{fs:14,a:'start'})+ar(150,155,128,155,{c:INK,w:2,h:8})+ar(172,155,194,155,{c:INK,w:2,h:8});
 // field lines around one magnet
 s+=bar(330,245);for(const k of [1,2,3])s+=`<path d="M330 260 C${330-20*k} ${260-34*k} ${450+20*k} ${260-34*k} 450 260" fill="none" stroke="#8a7a5a" stroke-dasharray="4 3"/><path d="M330 260 C${330-20*k} ${260+34*k} ${450+20*k} ${260+34*k} 450 260" fill="none" stroke="#8a7a5a" stroke-dasharray="4 3"/>`;
 s+=t(390,200,'magnetic field',{fs:13});
 return W(520,340,s,{kind:'magnets',alt:'Magnet poles attract and repel',src:'Like poles repel, unlike poles attract; field lines run N to S'})});
})();
