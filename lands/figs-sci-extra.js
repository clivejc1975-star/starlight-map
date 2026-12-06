/* Science + body extra figures (science worker, 6 Dec 2026). Loads after figs-sci.js and figs-sci2.js.
   Every fact drawn here is listed with its source in data-src. Variants of existing figures ("...Q") hide words that would give an answer away. */
(function(){
const P=PIC,t=P.t,lab=P.lab,ar=P.arrow,W=(w,h,s,o)=>P.wrap(w,h,s,o);
const INK='#2b2140',GRN='#3c9a46',DG='#2a6e33',BONE='#f3ead2',BONEL='#8a7a5a';
const noText=h=>h.replace(/<text[^>]*>[^<]*<\/text>/g,'');

/* ---- teeth with names only (the jobs are hidden, so "which teeth tear?" is not printed) ---- */
P.reg('teethNames',o=>P.fig('teeth').replace(/: (cut|tear|crush|grind) \(/g,' (').replace('data-kind="teeth"','data-kind="teethNames"'));

/* ---- biceps and triceps with the answer words hidden (no "can only pull", no "shorter, fatter") ---- */
P.reg('musclesQ',o=>{let h=P.fig('muscles',{bent:o.bent!==false});
 h=h.replace(/biceps: contracts \(shorter, fatter\)|biceps: relaxes/,'biceps').replace(/triceps: relaxes|triceps: contracts/,'triceps').replace(/<text[^>]*>Muscles can only PULL[^<]*<\/text>/,'');
 return h.replace('data-kind="muscles"','data-kind="musclesQ"')});

/* ---- human skeleton, front view, labelled (KS2) ---- */
P.reg('skel',o=>{const hl=o.hl,L=o.labels!==false;const B=k=>hl===k?'#ffb199':BONE;let s='';
 const bone=(x1,y1,x2,y2,w,k)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BONEL}" stroke-width="${w+3}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${B(k)}" stroke-width="${w}" stroke-linecap="round"/>`;
 // skull and jaw
 s+=`<ellipse cx="200" cy="52" rx="30" ry="34" fill="${B('skull')}" stroke="${BONEL}" stroke-width="2"/><ellipse cx="189" cy="52" rx="7" ry="8" fill="${INK}"/><ellipse cx="211" cy="52" rx="7" ry="8" fill="${INK}"/><path d="M196 66 L200 60 L204 66Z" fill="${INK}"/>`;
 s+=`<path d="M180 76 Q200 100 220 76 L216 88 Q200 104 184 88Z" fill="${B('skull')}" stroke="${BONEL}" stroke-width="2"/>`;
 // spine: vertebrae from neck to pelvis
 for(let i=0;i<20;i++){const y=96+i*10.5;s+=`<rect x="${194}" y="${y}" width="12" height="8" rx="3" fill="${B('spine')}" stroke="${BONEL}" stroke-width="1.4"/>`}
 // collarbones
 s+=bone(196,120,148,128,6,'clav')+bone(204,120,252,128,6,'clav');
 // ribs: 12 pairs, drawn as curves from spine
 for(let i=0;i<10;i++){const y=134+i*10,w=46-Math.abs(i-4)*2.2;s+=`<path d="M194 ${y} C${194-w} ${y-6} ${194-w-4} ${y+14} ${194-w/1.6} ${y+16}" fill="none" stroke="${BONEL}" stroke-width="5"/><path d="M194 ${y} C${194-w} ${y-6} ${194-w-4} ${y+14} ${194-w/1.6} ${y+16}" fill="none" stroke="${B('ribs')}" stroke-width="3"/><path d="M206 ${y} C${206+w} ${y-6} ${206+w+4} ${y+14} ${206+w/1.6} ${y+16}" fill="none" stroke="${BONEL}" stroke-width="5"/><path d="M206 ${y} C${206+w} ${y-6} ${206+w+4} ${y+14} ${206+w/1.6} ${y+16}" fill="none" stroke="${B('ribs')}" stroke-width="3"/>`}
 // pelvis
 s+=`<path d="M162 304 C160 282 186 280 200 300 C214 280 240 282 238 304 C236 326 218 336 200 332 C182 336 164 326 162 304Z" fill="${B('pelvis')}" stroke="${BONEL}" stroke-width="2"/><circle cx="184" cy="314" r="7" fill="#fdf8ee"/><circle cx="216" cy="314" r="7" fill="#fdf8ee"/>`;
 // arms: humerus, radius and ulna, hand
 s+=bone(150,132,132,226,9,'humerus')+bone(250,132,268,226,9,'humerus');
 s+=bone(130,230,116,316,5,'fore')+bone(138,230,126,318,5,'fore')+bone(270,230,284,316,5,'fore')+bone(262,230,274,318,5,'fore');
 for(const [x,d] of [[120,-1],[280,1]])for(let f=0;f<4;f++)s+=bone(x+f*3*d,324,x+f*3*d+d*(f-1.5)*3,350,2.5,'hand');
 // legs: femur, kneecap, tibia and fibula, foot
 s+=bone(178,334,166,452,12,'femur')+bone(222,334,234,452,12,'femur');
 s+=`<circle cx="165" cy="462" r="8" fill="${B('knee')}" stroke="${BONEL}" stroke-width="2"/><circle cx="235" cy="462" r="8" fill="${B('knee')}" stroke="${BONEL}" stroke-width="2"/>`;
 s+=bone(164,474,162,572,8,'tibia')+bone(174,476,172,568,4,'fib')+bone(236,474,238,572,8,'tibia')+bone(226,476,228,568,4,'fib');
 s+=`<path d="M150 578 L176 576 L180 590 L142 592Z" fill="${BONE}" stroke="${BONEL}" stroke-width="2"/><path d="M250 578 L224 576 L220 590 L258 592Z" fill="${BONE}" stroke="${BONEL}" stroke-width="2"/>`;
 if(L){const g=(n,k)=>hl&&o.hide===k?'?':n;
  s+=lab(226,40,300,30,g('skull','skull'))+lab(240,160,300,150,g('ribs (ribcage)','ribs'))+lab(206,250,300,240,g('spine (backbone)','spine'))+lab(232,300,300,300,g('pelvis','pelvis'))
   +lab(258,180,300,196,g('humerus','humerus'))+lab(230,400,300,400,g('femur (thigh bone)','femur'))+lab(235,462,300,462,g('kneecap','knee'))+lab(236,520,300,520,g('tibia (shin bone)','tibia'))
   +lab(150,128,90,110,g('collarbone','clav'))+lab(124,280,70,270,g('radius and ulna','fore'))+(o.note?t(200,612,'The adult skeleton has 206 bones. Joints are where bones meet.',{fs:13}):'');}
 return W(420,625,s,{kind:'skel',alt:'The human skeleton',src:'Human skeleton, front view: bone names as in KS2 science (NHS / BBC Bitesize); adult total 206 bones'})});

/* ---- human digestive system, labelled (KS2) ---- */
P.reg('gut',o=>{const hl=o.hl,L=o.labels!==false;const C=(k,c)=>hl===k?'#ff7a59':c;let s='';
 // head outline and body outline
 s+=`<path d="M150 20 C110 20 100 60 112 92 C118 110 140 120 160 120 L160 150 C110 160 80 190 80 240 L80 520 L320 520 L320 240 C320 190 290 160 240 150 L240 120 C262 116 286 102 290 80 C294 40 260 18 200 18Z" fill="#fbe3cf" stroke="#c9a27e" stroke-width="2"/>`;
 // mouth and oesophagus
 s+=`<path d="M232 84 Q244 92 256 84" stroke="#9b2c2c" stroke-width="4" fill="none"/>`;
 s+=`<path d="M244 92 C230 110 206 130 204 170 L204 250 C204 262 210 270 218 272" stroke="${C('oes','#e9967a')}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
 // liver (body's right = viewer's left), stomach (body's left = viewer's right)
 s+=`<path d="M100 258 C120 236 196 236 208 256 C200 286 160 300 104 290Z" fill="#9b3d3d" opacity=".75"/>`;
 s+=`<path d="M214 262 C230 240 284 246 288 280 C292 316 262 330 236 322 C222 318 214 304 222 292 C230 282 222 272 214 262Z" fill="${C('stomach','#f19a8f')}" stroke="#9b2c2c" stroke-width="2"/>`;
 // large intestine frame: ascending (viewer's left), transverse, descending (viewer's right), rectum
 s+=`<path d="M136 462 L128 352 C128 336 140 330 156 330 L262 330 C276 330 284 338 284 352 L282 460 C282 476 262 484 240 484 L214 484" stroke="${C('large','#c98b5b')}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=`<path d="M214 484 L208 506" stroke="${C('large','#c98b5b')}" stroke-width="16" stroke-linecap="round"/><circle cx="208" cy="512" r="4" fill="${INK}"/>`;
 // small intestine coiled in the middle
 let d='M228 320';for(let r=0;r<5;r++){const y=356+r*22;d+=` C${r%2?250:160} ${y-4} ${r%2?160:250} ${y-4} ${r%2?168:244} ${y+8}`}
 s+=`<path d="${d} C210 470 160 470 140 462" stroke="${C('small','#f6c48f')}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 if(L){const g=(n,k)=>o.hide===k?'?':n;
  s+=lab(244,88,330,70,g('mouth','mouth'))+lab(206,180,330,170,g('oesophagus (food pipe)','oes'))+lab(150,262,40,232,g('liver','liver'),{a:'end'})+lab(270,290,330,270,g('stomach','stomach'))
   +lab(200,400,330,410,g('small intestine','small'))+lab(282,380,330,350,g('large intestine','large'))+lab(208,510,330,500,g('anus','anus'));}
 return W(560,540,s,{kind:'gut',alt:'The human digestive system',src:'Digestive system, KS2: mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus; liver on the body\'s right (NHS, BBC Bitesize)'})});

/* ---- the heart: four chambers, valves and the big blood vessels (schematic, front view: the body's right is on the viewer's left) ---- */
P.reg('heart4',o=>{const R='#d63031',B='#2e5aac',L=o.labels!==false;let s='<g transform="translate(60 0)">';
 s+=`<path d="M130 120 C110 120 92 140 96 170 C100 230 160 290 230 330 C300 290 360 230 364 170 C368 140 350 120 330 120 Z" fill="#f6d5d5" stroke="${INK}" stroke-width="2.5"/>`;
 s+=`<rect x="110" y="128" width="104" height="72" rx="16" fill="#c7d6f2" stroke="${INK}" stroke-width="2"/><rect x="246" y="128" width="104" height="72" rx="16" fill="#f6c1c1" stroke="${INK}" stroke-width="2"/>`;
 s+=`<path d="M110 214 L214 214 L214 300 C170 280 120 240 110 214Z" fill="#a9bfe8" stroke="${INK}" stroke-width="2"/><path d="M246 214 L350 214 C340 240 290 280 246 310Z" fill="#ef9a9a" stroke="${INK}" stroke-width="2"/>`;
 s+=`<rect x="222" y="128" width="16" height="190" fill="#e8c9c9" stroke="${INK}" stroke-width="1.5"/>`;
 s+=`<path d="M140 204 L162 212 L184 204 M276 204 L298 212 L320 204" stroke="${INK}" stroke-width="3" fill="none"/>`;
 // vena cava into the right atrium; pulmonary veins into the left atrium
 s+=`<rect x="122" y="40" width="26" height="92" fill="${B}" stroke="${INK}"/><path d="M350 150 L410 130" stroke="${R}" stroke-width="14"/>`;
 // pulmonary artery leaves the right ventricle, aorta leaves the left ventricle (drawn passing in front of the atria)
 s+=`<path d="M196 250 L196 120 C196 80 176 64 140 30" stroke="${B}" stroke-width="18" fill="none" stroke-opacity=".9"/><path d="M196 250 L196 120 C196 80 176 64 140 30" stroke="${INK}" stroke-width="1" fill="none" stroke-dasharray="0"/>`;
 s+=`<path d="M264 250 L264 110 C264 40 340 30 360 80 L360 110" stroke="${R}" stroke-width="20" fill="none" stroke-opacity=".9"/>`;
 s+=t(148,170,'right',{fs:12})+t(148,185,'atrium',{fs:12})+t(314,170,'left',{fs:12,halo:false})+t(314,185,'atrium',{fs:12,halo:false})+t(150,236,'right',{fs:12})+t(150,251,'ventricle',{fs:12})+t(318,240,'left',{fs:12})+t(318,255,'ventricle',{fs:12});
 if(L){s+=lab(135,96,60,96,'vena cava (from body)',{fs:12})+lab(150,40,60,30,'pulmonary artery (to lungs)',{fs:12})+lab(330,46,410,30,'aorta (to body)',{fs:12})+lab(400,134,420,170,'pulmonary vein',{fs:12})+t(424,190,'(from lungs)',{fs:12,a:'start'})+lab(230,300,300,350,'muscle wall (septum)',{fs:12})+lab(162,210,60,330,'valves stop blood flowing back',{fs:12});}
 s+=t(230,384,'Front view: the heart\'s right side is on your left.',{fs:13})+'</g>'+t(290,404,'blue: blood low in oxygen · red: blood rich in oxygen',{fs:13});
 return W(600,420,s,{kind:'heart4',alt:'The four chambers of the heart',src:'Human heart: 4 chambers (2 atria, 2 ventricles), septum, valves; vena cava into right atrium, pulmonary artery from right ventricle, pulmonary veins into left atrium, aorta from left ventricle (BBC Bitesize KS3, British Heart Foundation)'})});

/* ---- seeds and fruits built for spreading (the method is not written: the child reasons from the shape) ---- */
P.reg('seed',o=>{const k=o.s||'dandelion';let s='',cap='',src='';
 if(k==='dandelion'){s+=`<ellipse cx="260" cy="250" rx="6" ry="20" fill="#8a5a2b"/><line x1="260" y1="230" x2="260" y2="130" stroke="#bdb39a" stroke-width="2"/>`;for(let a=-80;a<=80;a+=8){const r=a*Math.PI/180;s+=`<line x1="260" y1="130" x2="${(260+90*Math.sin(r)).toFixed(1)}" y2="${(130-60*Math.cos(r)).toFixed(1)}" stroke="#d7d0bd" stroke-width="1.5"/>`}
  s+=lab(266,250,340,260,'seed')+lab(262,180,340,190,'thin stalk')+lab(300,90,370,60,'fine, fluffy hairs');cap='A dandelion seed';src='Dandelion achene with pappus (Taraxacum officinale)'}
 if(k==='sycamore'){s+=`<g transform="translate(260 200)"><ellipse cx="-14" cy="0" rx="14" ry="11" fill="#8a6b3a"/><ellipse cx="14" cy="0" rx="14" ry="11" fill="#8a6b3a"/><path d="M-20 -6 C-60 -40 -120 -70 -150 -50 C-130 -20 -60 0 -24 8Z" fill="#c9b27a" stroke="#7a5f2f" stroke-width="2"/><path d="M20 -6 C60 -40 120 -70 150 -50 C130 -20 60 0 24 8Z" fill="#c9b27a" stroke="#7a5f2f" stroke-width="2"/>${[-1,1].map(d=>[0,1,2].map(i=>`<path d="M${d*24} ${2-i*4} C${d*60} ${-16-i*8} ${d*100} ${-36-i*8} ${d*140} ${-48}" stroke="#a08a55" fill="none"/>`).join('')).join('')}</g>`;
  s+=lab(246,200,200,290,'seed')+lab(170,170,120,110,'thin, flat wing');cap='A sycamore fruit: two seeds, each with a wing';src='Sycamore (Acer pseudoplatanus) double samara'}
 if(k==='berry'){s+=`<path d="M260 60 C240 90 230 110 220 140 M260 60 C270 100 290 120 300 140 M260 60 C258 110 258 140 258 160" stroke="#5a7a2a" stroke-width="3" fill="none"/>`;for(const [x,y] of [[220,160],[300,160],[258,180],[238,200],[282,200]])s+=`<circle cx="${x}" cy="${y}" r="22" fill="#b0283c" stroke="#6b1020" stroke-width="2"/><circle cx="${x-7}" cy="${y-7}" r="5" fill="#fff" opacity=".5"/>`;
  s+=`<g transform="translate(400 180)"><circle r="40" fill="#e0627a" stroke="#6b1020" stroke-width="2"/><ellipse cx="-12" cy="-6" rx="6" ry="10" fill="#f6efd8" stroke="#8a7a5a"/><ellipse cx="12" cy="4" rx="6" ry="10" fill="#f6efd8" stroke="#8a7a5a"/></g>`+lab(400,180,330,262,'seeds inside the soft fruit',{a:'middle'})+t(400,122,'cut open',{fs:13});cap='Berries: juicy fruit with seeds inside';src='Fleshy fruits (berries) contain seeds'}
 if(k==='coconut'){s+=`<g transform="translate(220 180)"><ellipse rx="110" ry="90" fill="#7a5a2b" stroke="${INK}" stroke-width="2"/><ellipse rx="84" ry="66" fill="#c8a96b"/>${[...Array(14)].map((_,i)=>`<path d="M${-80+i*12} -50 C${-70+i*12} 0 ${-80+i*12} 40 ${-70+i*12} 58" stroke="#a6844a" fill="none"/>`).join('')}<ellipse rx="52" ry="44" fill="#5b3b1a" stroke="${INK}" stroke-width="2"/><ellipse rx="44" ry="36" fill="#fffaf0"/><ellipse rx="34" ry="26" fill="#eaf4f8"/></g>`;
  s+=lab(310,150,350,90,'thick husk of light fibres')+lab(260,176,350,180,'hard shell')+lab(220,186,350,240,'seed: white flesh and')+t(354,262,'coconut water',{a:'start'});cap='A coconut cut in half';src='Coconut (Cocos nucifera): fibrous mesocarp husk, endocarp shell, seed'}
 if(k==='burdock'){s+=`<g transform="translate(260 180)"><circle r="44" fill="#8a6b4a" stroke="${INK}" stroke-width="2"/>${[...Array(28)].map((_,i)=>{const a=i/28*2*Math.PI;const x=Math.cos(a),y=Math.sin(a);return `<path d="M${(44*x).toFixed(1)} ${(44*y).toFixed(1)} L${(74*x).toFixed(1)} ${(74*y).toFixed(1)} q${(6*-y).toFixed(1)} ${(6*x).toFixed(1)} ${(-4*x).toFixed(1)} ${(-4*y).toFixed(1)}" stroke="#6b4f2a" stroke-width="2.5" fill="none"/>`}).join('')}</g>`;
  s+=lab(318,140,340,80,'spines end in tiny hooks')+lab(260,180,370,250,'seeds inside the burr');cap='A burdock burr';src='Burdock (Arctium) burr: hooked bracts'}
 s+=t(260,330,cap,{fs:15,fw:700});
 return W(520,345,s,{kind:'seed',alt:cap,src})});

/* ---- how the three kinds of rock form (type names are not printed) ---- */
P.reg('rockform',o=>{const hl=o.hl;let s='';const pan=(i,k,title,inner)=>`<g transform="translate(${10+i*172} 20)"><rect width="160" height="230" rx="10" fill="#fff" stroke="${hl===k?'#ff7a59':INK}" stroke-width="${hl===k?5:1.5}"/>${inner}</g>`+title.split('|').map((l,j)=>t(90+i*172,276+j*17,l,{fs:13})).join('');
 s+=pan(0,'igneous','hot magma or lava|cools and hardens',`<path d="M20 230 L20 120 L60 60 L100 60 L140 120 L140 230Z" fill="#8c7b6a"/><path d="M70 60 C72 120 60 170 80 230 L90 230 C96 170 86 120 90 60Z" fill="#ff7a29"/><path d="M60 60 C70 30 90 30 100 60" fill="#ff7a29"/>`+[...Array(14)].map((_,j)=>`<rect x="${22+(j*37)%110}" y="${150+(j*23)%70}" width="9" height="7" fill="${['#e8e1d6','#3a3530','#d9a8a0'][j%3]}"/>`).join('')+t(80,24,'crystals form',{fs:12}));
 s+=pan(1,'sedimentary','layers of sand and mud|pressed together',`<rect x="0" y="0" width="160" height="70" rx="10" fill="#9fd3f0"/>`+[0,1,2,3,4,5].map(j=>`<rect x="0" y="${70+j*26}" width="160" height="26" fill="${['#e8d6a8','#d9c38f','#c9b07a','#b7a06c','#a88f5c','#97804f'][j]}"/>`).join('')+`<g fill="#7a6a4a">${[...Array(10)].map((_,j)=>`<circle cx="${20+j*14}" cy="${60+(j%3)*3}" r="2"/>`).join('')}</g>`+ar(80,8,80,48,{w:2}));
 s+=pan(2,'metamorphic','rock changed by great|heat and pressure',`<rect x="10" y="60" width="140" height="120" fill="#8c8c99"/>${[0,1,2,3,4,5].map(j=>`<path d="M10 ${74+j*18} C50 ${66+j*18} 100 ${84+j*18} 150 ${72+j*18}" stroke="#5c5c6a" stroke-width="3" fill="none"/>`).join('')}`+ar(80,14,80,56,{w:4,c:'#c0262d'})+ar(80,226,80,184,{w:4,c:'#c0262d'})+`<path d="M30 200 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0" stroke="#ff7a29" stroke-width="4" fill="none"/>`);
 return W(530,320,s,{kind:'rockform',alt:'How rocks form',src:'Rock types (KS2): igneous from cooled magma/lava, sedimentary from compacted layers of sediment, metamorphic from rock changed by heat and pressure (BGS)'})});

/* ---- light rays: source -> object -> eye (no sentences, so "straight lines" or "reflects" are not printed) ---- */
const sun=(x,y,r=22)=>`<g transform="translate(${x} ${y})">${[0,45,90,135,180,225,270,315].map(a=>`<line x1="0" y1="${-r-4}" x2="0" y2="${-r-14}" stroke="#f5a623" stroke-width="4" transform="rotate(${a})"/>`).join('')}<circle r="${r}" fill="#ffd23d" stroke="#f5a623" stroke-width="3"/></g>`;
const eye=(x,y)=>`<g transform="translate(${x} ${y}) scale(-1 1)"><path d="M-26 0 C-12 -16 12 -16 26 0 C12 16 -12 16 -26 0Z" fill="#fff" stroke="${INK}" stroke-width="2"/><circle r="9" fill="#5b8bd6"/><circle r="4" fill="${INK}"/></g>`;
P.reg('rays',o=>{const ob=o.obj||'book';let s=sun(60,70)+t(60,128,'Sun',{fs:14,fw:700});const Y='#f5a623';
 if(ob==='book')s+=`<rect x="230" y="190" width="70" height="90" rx="6" fill="#e56b6f" stroke="#9b2c2c" stroke-width="2"/>`+t(265,300,'book',{fs:14});
 if(ob==='moon')s=`<rect width="520" height="300" rx="14" fill="#0e1235"/>`+sun(60,70)+t(60,128,'Sun',{fs:14,fw:700,fill:'#fff',hc:'#0e1235'})+`<circle cx="265" cy="235" r="34" fill="#d8d8d0"/><circle cx="252" cy="226" r="6" fill="#bdbdb4"/><circle cx="276" cy="246" r="8" fill="#bdbdb4"/>`+t(265,292,'Moon',{fs:14,fill:'#fff',hc:'#0e1235'});
 if(ob==='mirror')s+=`<rect x="250" y="180" width="14" height="100" fill="#cfe3f5" stroke="${INK}" stroke-width="2" transform="rotate(-30 257 230)"/>`+t(265,300,'mirror',{fs:14});
 s+=ar(85,92,ob==='moon'?240:228,ob==='moon'?212:192,{c:Y})+ar(ob==='moon'?292:298,ob==='moon'?212:192,420,130,{c:Y})+eye(450,120)+t(450,92,'eye',{fs:14,fw:700,fill:ob==='moon'?'#fff':INK,hc:ob==='moon'?'#0e1235':'#fdf8ee'});
 return W(520,310,s,{kind:'rays',alt:'A ray of light from the Sun to the '+ob+' and into an eye',src:'KS2 ray diagram: light travels in straight lines from a source; objects are seen when light from them enters the eye',bg:ob==='moon'?false:undefined})});

/* ---- shadows: torch, object and screen; the result is shown as "?" when it is the answer ---- */
P.reg('shadowQ',o=>{const m=o.m||'make';const tx=m==='closer'?120:m==='away'?190:90;let s=`<rect x="440" y="30" width="16" height="250" fill="#d9d2c0"/>`+t(448,300,'screen',{fs:13});
 const torch=x=>`<g transform="translate(${x} 160)"><rect x="-30" y="-14" width="44" height="28" rx="6" fill="#6a7fdb" stroke="${INK}"/><path d="M14 -14 L30 -22 L30 22 L14 14Z" fill="#ffd23d" stroke="${INK}"/></g>`;
 const ball=m==='ball';const obj=ball?`<circle cx="270" cy="160" r="26" fill="#e56b6f" stroke="${INK}" stroke-width="2"/>`+t(270,206,'ball',{fs:13}):`<g transform="translate(270 160)"><circle cy="-34" r="12" fill="#8a5a2b"/><rect x="-14" y="-22" width="28" height="44" rx="8" fill="#8a5a2b"/><path d="M-8 22 L-12 52 M8 22 L12 52" stroke="#8a5a2b" stroke-width="7"/></g>`+t(270,234,'puppet',{fs:13});
 if(m==='closer'||m==='away'){const from=m==='closer'?90:200,to=m==='closer'?200:90;s+=torch(from).replace('<g ','<g opacity=".3" ')+torch(to)+ar(from+(to>from?30:-30),200,to+(to>from?-30:30),200,{w:2.5,h:10})+t(145,226,m==='closer'?'the torch moves closer':'the torch moves away',{fs:13})}
 else s+=torch(tx)+t(tx,200,'torch',{fs:13});
 s+=obj;
 if(m==='make')s+=`<path d="M440 96 L440 214 Q446 212 456 214 L456 96Z" fill="#3a3550"/><line x1="${tx+30}" y1="160" x2="440" y2="96" stroke="#f5a623" stroke-dasharray="5 4"/><line x1="${tx+30}" y1="160" x2="440" y2="214" stroke="#f5a623" stroke-dasharray="5 4"/>`+t(400,86,'shadow',{fs:13});
 else s+=`<rect x="420" y="130" width="56" height="60" rx="8" fill="#fff" stroke="#ff5fa2" stroke-width="3" stroke-dasharray="6 4"/>`+t(448,170,'?',{fs:30,fw:800,fill:'#ff5fa2',halo:false})+t(448,120,'shadow',{fs:13});
 return W(520,320,s,{kind:'shadowQ',alt:'Torch, object and screen',src:'Shadows: an opaque object blocks light travelling in straight lines; nearer the source, bigger shadow'})});

/* ---- how much light gets through: glass, tracing paper, wood (property names not printed) ---- */
P.reg('lightpass',o=>{let s='';const rows=[['glass window','#cfe9f7',.15,1],['tracing paper','#f4f1e8',.6,.45],['wood','#a8763e',1,0]];
 rows.forEach(([n,c,op,thr],i)=>{const y=40+i*92;s+=`<g transform="translate(40 ${y})"><rect x="-26" y="10" width="40" height="26" rx="6" fill="#6a7fdb" stroke="${INK}"/><path d="M14 10 L28 4 L28 42 L14 36Z" fill="#ffd23d" stroke="${INK}"/></g>`+ar(80,y+23,226,y+23,{c:'#f5a623',w:5})+`<rect x="232" y="${y-4}" width="22" height="54" fill="${c}" stroke="${INK}" stroke-width="1.5" opacity="${Math.max(op,.5)}"/>`+t(243,y+68,n,{fs:13});
  if(thr>0)s+=ar(258,y+23,420,y+23,{c:'#f5a623',w:thr>.5?5:2.5,dash:thr>.5?'':'6 5'});
  s+=`<rect x="430" y="${y-4}" width="60" height="54" rx="6" fill="${thr>.8?'#fffbe0':thr>0?'#d8d3bf':'#3a3550'}" stroke="${INK}"/>`});
 s+=t(460,24,'wall behind',{fs:13})+t(150,24,'torch light',{fs:13});
 return W(520,320,s,{kind:'lightpass',alt:'Light shining at glass, tracing paper and wood',src:'Transparent (glass) lets light through, translucent (tracing paper) some, opaque (wood) none'})});

/* ---- pushes and pulls in everyday scenes (force names not printed) ---- */
P.reg('forceScene',o=>{const m=o.m||'drawer';let s='';
 if(m==='drawer'){s+=`<rect x="200" y="60" width="200" height="200" fill="#c79a62" stroke="${INK}" stroke-width="2"/><rect x="150" y="120" width="230" height="70" fill="#deb887" stroke="${INK}" stroke-width="2"/><rect x="140" y="146" width="30" height="16" rx="6" fill="#7a5a2b"/>`+`<path d="M60 150 C80 140 120 140 140 150 L140 160 C120 168 80 168 60 160Z" fill="#f2c9a0" stroke="${INK}"/>`+ar(140,210,50,210,{c:'#c0262d',w:5})+t(260,40,'Opening a drawer',{fs:15,fw:700})}
 if(m==='kick'){s+=`<rect x="0" y="250" width="520" height="70" fill="#7fb069"/><path d="M150 120 L190 230 L236 236 L238 250 L178 252 L130 130Z" fill="#5fa8ff" stroke="${INK}" stroke-width="2"/><path d="M178 236 L240 236 L244 252 L176 254Z" fill="#333"/><circle cx="276" cy="228" r="24" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M262 216 l12 -6 12 8 -4 12 -14 0Z" fill="${INK}"/>`+ar(306,228,420,228,{c:'#c0262d',w:5})+t(260,40,'Kicking a ball',{fs:15,fw:700})}
 if(m==='ramp'||m==='rough'){const rough=m==='rough';s+=`<path d="M20 120 L220 250 L20 250Z" fill="#d9c38f" stroke="${INK}" stroke-width="2"/>`+(rough?`<path d="M20 120 ${[...Array(20)].map((_,i)=>`L${20+i*10} ${120+i*6.5-(i%2?4:0)}`).join(' ')} L220 250" stroke="#6b4a2a" stroke-width="3" fill="none"/>`:'')+`<rect x="220" y="244" width="290" height="10" fill="${rough?'#b5793f':'#cfe9f7'}"/><g transform="translate(60 140) rotate(33)"><rect x="-22" y="-26" width="44" height="18" rx="5" fill="#e56b6f" stroke="${INK}"/><circle cx="-12" cy="-6" r="7" fill="${INK}"/><circle cx="12" cy="-6" r="7" fill="${INK}"/></g>`+ar(240,276,500,276,{w:2,dash:'6 5'})+t(370,300,'how far will it roll?',{fs:13})+t(260,40,rough?'A car rolls down a rough ramp':'A toy car rolls down a ramp',{fs:15,fw:700})}
 if(m==='fall'){s+=`<path d="M60 60 C120 20 220 30 260 70 L250 90 L60 90Z" fill="#5cb85c"/><rect x="140" y="80" width="20" height="200" fill="#8a5a2b"/><rect x="0" y="280" width="520" height="40" fill="#7fb069"/><circle cx="330" cy="130" r="18" fill="#e53935"/><path d="M330 112 l4 -10" stroke="#5a3a17" stroke-width="3"/>`+ar(330,160,330,262,{c:'#1d6b3a',w:5})+t(260,26,'An apple falls from a tree',{fs:15,fw:700})}
 return W(520,320,s,{kind:'forceScene',alt:m,src:'KS2 forces: a force is a push or a pull; arrows show its direction'})});

/* ---- magnets facing each other: what happens is shown as "?" ---- */
const bar=(x,y,a,b)=>`<g transform="translate(${x} ${y})"><rect width="80" height="40" fill="${a==='N'?'#e56b6f':'#6a9be0'}"/><rect x="80" width="80" height="40" fill="${a==='N'?'#6a9be0':'#e56b6f'}"/>${t(40,27,a,{fs:20,fw:800,fill:'#fff',halo:false})}${t(120,27,b,{fs:20,fw:800,fill:'#fff',halo:false})}</g>`;
P.reg('magnetsQ',o=>{let s='';
 if(o.m==='distance'){s+=bar(60,120,'S','N')+`<path d="M300 126 L360 126 L360 154 L300 154 Z" fill="none" stroke="#9e9e9e" stroke-width="5" rx="8"/>`+ar(296,140,244,140,{w:2.5,dash:'5 4'})+t(330,190,'paper clip',{fs:13})+t(260,60,'The magnet is not touching the clip',{fs:15,fw:700})}
 else{const a=o.a||'N',b=o.b||'S';s+=bar(40,110,a==='N'?'S':'N',a)+bar(320,110,b,b==='N'?'S':'N')+`<rect x="226" y="104" width="68" height="52" rx="10" fill="#fff" stroke="#ff5fa2" stroke-width="3" stroke-dasharray="6 4"/>`+t(260,140,'?',{fs:30,fw:800,fill:'#ff5fa2',halo:false})+t(260,70,`${a==='N'?'north':'south'} pole facing ${b==='N'?'north':'south'} pole`,{fs:15,fw:700})}
 return W(520,240,s,{kind:'magnetsQ',alt:'Two magnets',src:'Bar magnets: north (N) and south (S) poles'})});

/* ---- particles in solid, liquid and gas, with optional names and change arrows ("?" for the one asked) ---- */
P.reg('statesQ',o=>{let s='';const names=o.names!==false,sub=o.subs,ask=o.ask;const pbox=(x,title,pts)=>`<rect x="${x}" y="40" width="140" height="130" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>${pts.map(([a,b])=>`<circle cx="${x+a}" cy="${40+b}" r="9" fill="#6a9be0" stroke="${INK}" stroke-width="1"/>`).join('')}`+(title?t(x+70,30,title,{fs:15,fw:700}):'');
 const solid=[];for(let r=0;r<5;r++)for(let c=0;c<6;c++)solid.push([22+c*19.5,32+r*19.5]);
 const liq=[[20,110],[39,112],[58,108],[78,111],[97,109],[116,112],[28,92],[48,90],[68,93],[88,90],[108,92],[38,73],[60,74],[82,72],[104,75],[50,56],[120,90]];
 const gas=[[22,26],[100,20],[64,62],[118,96],[30,104],[80,112],[48,40]];
 s+=pbox(20,names?'solid':'',solid)+pbox(190,names?'liquid':'',liq)+pbox(360,names?'gas':'',gas);
 if(sub)s+=t(90,196,'ice',{fs:15,fw:700})+t(260,196,'water',{fs:15,fw:700})+t(430,196,'water vapour (steam)',{fs:14,fw:700});
 if(o.changes){const L=(k,w)=>ask===k?'?':w;const C=k=>ask===k?'#ff5fa2':INK;
  s+=ar(160,236,190,236,{w:3,c:C('melt')})+t(175,226,L('melt','melting')+(o.temps?' 0 °C':''),{fs:12})+ar(190,262,160,262,{w:3,c:C('freeze')})+t(175,282,L('freeze','freezing'),{fs:12});
  s+=ar(330,236,360,236,{w:3,c:C('evap')})+t(345,226,L('evap','evaporating')+(o.temps?' / boiling 100 °C':''),{fs:12})+ar(360,262,330,262,{w:3,c:C('cond')})+t(345,282,L('cond','condensing'),{fs:12})}
 return W(520,o.changes?300:210,s,{kind:'statesQ',alt:'Particles in a solid, a liquid and a gas',src:'Particle model of solids, liquids and gases; water melts at 0 °C and boils at 100 °C at sea-level pressure'})});

/* ---- testing whether a material conducts: a circuit with a gap (the result is not shown) ---- */
P.reg('tester',o=>{const ob=o.obj||'?';let s=`<path d="M110 70 L410 70 L410 230 L300 230 M220 230 L110 230 L110 70" fill="none" stroke="${INK}" stroke-width="3"/>`;
 s+=`<rect x="232" y="54" width="56" height="32" rx="5" fill="#f2c46d" stroke="${INK}" stroke-width="2"/><rect x="288" y="62" width="8" height="16" fill="#9e9e9e"/>`+t(260,108,'cell',{fs:13});
 s+=`<circle cx="410" cy="150" r="22" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M400 150 q5 -12 10 0 q5 12 10 0" stroke="${INK}" stroke-width="2" fill="none"/>`+t(470,155,'bulb',{fs:13})+t(410,124,'?',{fs:18,fw:800,fill:'#ff5fa2'});
 s+=`<path d="M210 222 l14 8 -14 8Z M310 222 l-14 8 14 8Z" fill="#c0262d"/>`;
 s+=`<rect x="226" y="214" width="68" height="32" rx="8" fill="#fff8e1" stroke="#ff5fa2" stroke-width="2.5" stroke-dasharray="5 4"/>`+t(260,236,ob,{fs:13,fw:700,halo:false})+t(260,276,'Put the material in the gap. Does the bulb light?',{fs:13});
 return W(520,295,s,{kind:'tester',alt:'Testing a material in a circuit',src:'KS2 conductor test: a material completes the circuit only if it conducts electricity'})});

/* ---- human life stages (drawn); hide any label as "?" ---- */
P.reg('lifestages',o=>{const st=[['baby',.42],['child',.62],['teenager (adolescent)',.86],['adult',1],['older adult',.95]];let s='';
 st.forEach(([n,h],i)=>{const x=60+i*100,base=250,H=170*h,hd=10+8*(1-h)*1.2+6;const hi=o.hl===i;
  if(i===0)s+=`<ellipse cx="${x}" cy="${base-24}" rx="30" ry="20" fill="#cfe9f7" stroke="${INK}"/><circle cx="${x-14}" cy="${base-40}" r="15" fill="#f2c9a0" stroke="${INK}"/>`;
  else{const top=base-H;s+=`<circle cx="${x}" cy="${top+hd}" r="${hd}" fill="#f2c9a0" stroke="${INK}"/>`+(i===4?`<path d="M${x-hd} ${top+hd-2} q${hd} -${hd*1.4} ${hd*2} 0" fill="#d8d8d8"/>`:`<path d="M${x-hd} ${top+hd-2} q${hd} -${hd*1.4} ${hd*2} 0" fill="#6b4a2a"/>`)+`<rect x="${x-hd*0.95}" y="${top+2*hd}" width="${hd*1.9}" height="${H*0.42}" rx="6" fill="${['','#ff9cc6','#5fa8ff','#5cb85c','#c39bd3'][i]}" stroke="${INK}"/><path d="M${x-hd*0.5} ${top+2*hd+H*0.42} L${x-hd*0.5} ${base} M${x+hd*0.5} ${top+2*hd+H*0.42} L${x+hd*0.5} ${base}" stroke="${INK}" stroke-width="${hd*0.6}"/>`+(i===4?`<path d="M${x+hd*1.6} ${top+2*hd+10} L${x+hd*1.9} ${base}" stroke="#8a5a2b" stroke-width="4"/>`:'')}
  if(hi)s+=`<rect x="${x-46}" y="60" width="92" height="210" rx="10" fill="none" stroke="#ff5fa2" stroke-width="3" stroke-dasharray="6 4"/>`;
  const lbl=o.hide&&o.hide.includes(i)?'?':n;s+=t(x,base+28,lbl,{fs:lbl.length>12?11:14,fw:700})});
 s+=`<line x1="20" y1="250" x2="510" y2="250" stroke="${INK}" stroke-width="2"/>`+ar(40,300,500,300,{w:2})+t(270,318,'getting older',{fs:13});
 return W(520,330,s,{kind:'lifestages',alt:'Stages of human life',src:'Human life stages (KS2): baby, child, adolescent, adult, older adult (NHS)'})});

/* ---- invertebrate body plans (group name not printed) ---- */
P.reg('invert',o=>{const a=o.a||'spider';let s='',cap='';
 if(a==='spider'){s+=`<ellipse cx="300" cy="170" rx="56" ry="46" fill="#5b4a3a" stroke="${INK}" stroke-width="2"/><ellipse cx="220" cy="170" rx="34" ry="30" fill="#6b5a4a" stroke="${INK}" stroke-width="2"/>`;for(let i=0;i<4;i++)for(const d of [-1,1]){const y0=170+d*8,a1=-50+i*30;s+=`<path d="M${206+i*9} ${y0} L${190+i*9-40+i*20} ${y0+d*60} L${170+i*20-60+i*30} ${y0+d*110}" stroke="${INK}" stroke-width="4" fill="none"/>`}
  s+=lab(310,150,360,80,'back part (abdomen)')+lab(220,158,200,56,'front part (head + thorax)')+t(260,320,'Count: 8 legs, 2 body parts, no antennae, no wings',{fs:13});cap='A garden spider'}
 if(a==='crab'){s+=`<ellipse cx="260" cy="170" rx="90" ry="60" fill="#e56b3a" stroke="${INK}" stroke-width="2"/>`;for(let i=0;i<4;i++)for(const d of [-1,1])s+=`<path d="M${260+d*70} ${180+i*10} L${260+d*(130+i*10)} ${170+i*26} L${260+d*(150+i*14)} ${210+i*26}" stroke="#c4502a" stroke-width="7" fill="none"/>`;
  for(const d of [-1,1])s+=`<path d="M${260+d*60} ${130} L${260+d*100} 80" stroke="#c4502a" stroke-width="9"/><path d="M${260+d*100} 80 C${260+d*130} 50 ${260+d*90} 30 ${260+d*80} 60 L${260+d*100} 80 C${260+d*120} 60 ${260+d*130} 76 ${260+d*100} 80Z" fill="#e56b3a" stroke="${INK}" stroke-width="2"/><path d="M${260+d*10} 112 L${260+d*20} 66 M${260+d*16} 112 L${260+d*40} 76" stroke="${INK}" stroke-width="2"/><circle cx="${260+d*24}" cy="110" r="5" fill="${INK}"/>`;
  s+=lab(300,150,380,240,'hard outer shell')+lab(380,94,420,40,'claws')+t(260,330,'10 legs (2 with claws), hard shell, 2 pairs of antennae; lives in water',{fs:12});cap='A crab'}
 if(a==='snail'){s+=`<path d="M100 250 C120 220 380 220 420 240 C440 250 440 262 420 264 L110 264 C96 264 92 256 100 250Z" fill="#c9a98a" stroke="${INK}" stroke-width="2"/><path d="M400 240 L420 190 M410 242 L440 200" stroke="#a08060" stroke-width="5"/><circle cx="420" cy="188" r="5" fill="${INK}"/><circle cx="440" cy="198" r="5" fill="${INK}"/>`+`<g transform="translate(250 170)"><circle r="76" fill="#b07d4a" stroke="${INK}" stroke-width="2"/><path d="M0 0 C0 -20 26 -20 28 0 C30 30 -14 44 -34 20 C-60 -10 -30 -60 10 -58 C60 -56 80 0 60 40 C40 74 -20 80 -60 50" fill="none" stroke="#6b4a2a" stroke-width="4"/></g>`;
  s+=lab(300,140,420,90,'shell')+lab(200,256,220,306,'soft body on one muscular foot')+lab(440,200,470,150,'tentacles',{a:'end'});cap='A garden snail'}
 s+=t(260,24,cap,{fs:15,fw:700});
 return W(520,345,s,{kind:'invert',alt:cap,src:'Invertebrate body plans: arachnids 8 legs, 2 body parts; crabs (decapod crustaceans) 10 legs, 2 pairs of antennae; molluscs soft body, muscular foot, often a shell (Natural History Museum)'})});

/* ---- KS1 (Year 2) drawn habitat scenes, no animals (the animal is the answer) ---- */
P.reg('habitat',o=>{const h=o.h||'pond';let s='';
 if(h==='pond'){s+=`<rect width="520" height="300" rx="14" fill="#cfeaf7"/><rect y="150" width="520" height="150" fill="#7fb069"/><ellipse cx="260" cy="220" rx="190" ry="60" fill="#5ea7de" stroke="#3a86c8" stroke-width="3"/>`+[[150,210],[330,240],[260,196]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="26" ry="10" fill="#3c9a46"/><circle cx="${x+6}" cy="${y-4}" r="6" fill="#ff9cc6"/>`).join('')+[60,80,440,460].map(x=>`<path d="M${x} 230 L${x+4} 150" stroke="#2a6e33" stroke-width="4"/><ellipse cx="${x+4}" cy="150" rx="5" ry="16" fill="#7a4a2a"/>`).join('')}
 if(h==='woodland'){s+=`<rect width="520" height="300" rx="14" fill="#e3f3fc"/><rect y="230" width="520" height="70" fill="#8fbf6a"/>`+[[70,1],[190,1.2],[330,.9],[450,1.1]].map(([x,k])=>`<rect x="${x-10*k}" y="${230-110*k}" width="${20*k}" height="${110*k}" fill="#8a5a2b"/><circle cx="${x}" cy="${230-130*k}" r="${50*k}" fill="#3c9a46"/><circle cx="${x-30*k}" cy="${230-110*k}" r="${32*k}" fill="#4caf50"/><circle cx="${x+30*k}" cy="${230-110*k}" r="${32*k}" fill="#4caf50"/>`).join('')+[[120,270],[270,262],[400,276]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="8" fill="#b07d4a"/>`).join('')}
 if(h==='ocean'){s+=`<rect width="520" height="300" rx="14" fill="#2a74b8"/><rect width="520" height="60" fill="#cfeaf7"/><path d="M0 60 ${[...Array(14)].map((_,i)=>`q20 -12 40 0`).join(' ')}" fill="none" stroke="#fff" stroke-width="3"/><path d="M0 270 C80 250 160 290 260 266 C360 246 440 286 520 262 L520 300 L0 300Z" fill="#e6d29a"/>`+[60,120,420].map(x=>`<path d="M${x} 280 C${x-10} 240 ${x+10} 220 ${x} 180" stroke="#3c9a46" stroke-width="6" fill="none"/>`).join('')+`<path d="M300 270 l10 -26 10 26Z M340 272 l8 -18 8 18Z" fill="#ff9cc6"/>`}
 if(h==='desert'){s+=`<rect width="520" height="300" rx="14" fill="#fde8b8"/><circle cx="440" cy="60" r="34" fill="#ffcf3d"/><path d="M0 200 C120 150 220 230 320 190 C420 150 480 200 520 190 L520 300 L0 300Z" fill="#e8c27a"/><path d="M0 250 C140 220 300 270 520 240 L520 300 L0 300Z" fill="#d9ad5e"/>`+[[120,190],[380,200]].map(([x,y])=>`<path d="M${x} ${y} L${x} ${y-90} M${x} ${y-50} L${x-24} ${y-50} L${x-24} ${y-74} M${x} ${y-60} L${x+22} ${y-60} L${x+22} ${y-84}" stroke="#3c9a46" stroke-width="14" stroke-linecap="round" fill="none"/>`).join('')}
 if(/icy/.test(h)){s+=`<rect width="520" height="300" rx="14" fill="#dbeefa"/><rect y="200" width="520" height="100" fill="#3a74b8"/><path d="M0 200 L80 120 L160 170 L240 100 L330 180 L420 130 L520 190 L520 220 L0 220Z" fill="#fff" stroke="#b5d3ea" stroke-width="3"/>`+[[100,250],[330,262]].map(([x,y])=>`<path d="M${x} ${y} l60 0 l-10 14 l-44 0Z" fill="#fff" stroke="#b5d3ea"/>`).join('')+[...Array(18)].map((_,i)=>`<circle cx="${(i*67)%520}" cy="${(i*41)%110+10}" r="3" fill="#fff"/>`).join('')}
 if(h==='rainforest'){s+=`<rect width="520" height="300" rx="14" fill="#1f5d33"/>`+[...Array(9)].map((_,i)=>`<rect x="${20+i*58}" y="40" width="${12+(i%3)*4}" height="260" fill="#5a3a1e"/>`).join('')+[...Array(16)].map((_,i)=>`<ellipse cx="${(i*71)%540}" cy="${30+(i%4)*30}" rx="70" ry="30" fill="${['#2f8a3e','#3c9a46','#267a34'][i%3]}"/>`).join('')+[...Array(8)].map((_,i)=>`<path d="M${40+i*60} 120 C${30+i*60} 180 ${60+i*60} 220 ${46+i*60} 280" stroke="#4caf50" stroke-width="3" fill="none"/>`).join('')+`<rect y="270" width="520" height="30" fill="#3b2a14"/>`+[[110,260],[390,256]].map(([x,y])=>`<path d="M${x} ${y} c-30 -10 -40 -30 -36 -40 c14 6 30 20 36 40 c6 -20 22 -34 36 -40 c4 10 -6 30 -36 40Z" fill="#4caf50"/>`).join('')}
 return W(520,300,s,{kind:'habitat',fid:2,alt:h,src:'Drawn habitat scene (KS1 Year 2 habitats)',bg:false})});

/* ---- KS1 (Year 2) garden microhabitats: places only, no minibeasts ---- */
P.reg('microhab',o=>{let s=`<rect width="520" height="320" rx="14" fill="#e3f3fc"/><rect y="150" width="520" height="170" fill="#8fbf6a"/>`;
 // hedge with a web
 s+=`<path d="M0 150 C10 90 60 80 90 100 C110 70 160 80 170 150Z" fill="#2f7a3a"/><g stroke="#fff" stroke-width="1" fill="none"><circle cx="90" cy="118" r="8"/><circle cx="90" cy="118" r="16"/><path d="M70 118 L110 118 M90 98 L90 138 M76 104 L104 132 M104 104 L76 132"/></g>`+t(86,166,'hedge',{fs:12});
 // flowers
 s+=[200,224,248].map((x,i)=>`<path d="M${x} 200 L${x} 160" stroke="${GRN}" stroke-width="3"/><circle cx="${x}" cy="156" r="10" fill="${['#ff9cc6','#ffd23d','#c39bd3'][i]}"/><circle cx="${x}" cy="156" r="4" fill="#b8860b"/>`).join('')+t(224,216,'flowers',{fs:12});
 // cabbage
 s+=`<g transform="translate(320 186)"><ellipse rx="34" ry="20" fill="#7fbf5a" stroke="${DG}"/><path d="M-20 -4 C-10 -24 10 -24 20 -4" stroke="${DG}" fill="none"/></g>`+t(320,222,'cabbage',{fs:12});
 // pond
 s+=`<ellipse cx="440" cy="200" rx="66" ry="24" fill="#5ea7de" stroke="#3a86c8" stroke-width="2"/>`+t(440,240,'pond',{fs:12});
 // log, stone, plant pot, leaf pile, ant hill, soil cutaway
 s+=`<rect x="30" y="246" width="120" height="34" rx="16" fill="#8a5a2b" stroke="#5a3a17" stroke-width="2"/><ellipse cx="150" cy="263" rx="10" ry="17" fill="#c79a62" stroke="#5a3a17"/>`+t(90,300,'rotting log',{fs:12});
 s+=`<path d="M190 280 C190 250 250 244 262 280Z" fill="#9e9e9e" stroke="#6b6b6b" stroke-width="2"/>`+t(226,300,'stone',{fs:12});
 s+=`<path d="M290 252 L340 252 L332 284 L298 284Z" fill="#c4683a" stroke="#7a3a1a" stroke-width="2"/>`+t(316,300,'plant pot',{fs:12});
 s+=[...Array(9)].map((_,i)=>`<ellipse cx="${372+(i%3)*14}" cy="${276-Math.floor(i/3)*7}" rx="10" ry="5" fill="${['#c9772e','#a5622a','#d9a441'][i%3]}" transform="rotate(${i*20} ${372+(i%3)*14} ${276-Math.floor(i/3)*7})"/>`).join('')+t(388,300,'damp leaves',{fs:12});
 s+=`<path d="M440 284 C450 262 480 262 490 284Z" fill="#b07d4a"/>`+t(466,300,'ant nest',{fs:12});
 return W(520,320,s,{kind:'microhab',fid:2,alt:'Garden microhabitats',src:'Drawn garden: hedge, flowers, cabbage, pond, log, stone, plant pot, leaf litter, ant nest (KS1 microhabitats)',bg:false})});
})();
