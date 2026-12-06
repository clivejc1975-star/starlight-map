/* Extra figures for music, art and reasoning (picture-fidelity thread, MUSIC + ART + REASONING worker, 6 Dec 2026).
   Loads after figs-music.js and figs-hum.js (needs PIC and window.FGLY).
   Kinds: note1, rhythm, chord, colourWheelPlain, paintMix, tones, swatch, perspectiveQ, nvrGrid, nvrCell, diceNetQ, solid3d, clockHand, mechanism. */
(function(){
const P=PIC,t=P.t,W=(w,h,s,o)=>P.wrap(w,h,s,o);const INK='#1d1a24',NK='#2b2140';const f=n=>(+n).toFixed(1);
const G=()=>window.FGLY||{};
const glyph=(k,x,y,g,fill=INK)=>{const q=G()[k];if(!q)return '';return `<path d="${q.d}" transform="translate(${f(x)} ${f(y)}) scale(${g/360})" fill="${fill}"/>`};
const hwOf=(k,g)=>((G()[k]||{w:420}).w)*g/360;
const LET='CDEFGAB';const stepT=p=>{const m=/^([A-G])(\d)$/.exec(p);return LET.indexOf(m[1])+7*(+m[2])-(LET.indexOf('E')+28)};

/* ---- one note value on its own (no stave), Bravura glyphs, stem up on the right ---- */
P.reg('note1',o=>{const g=o.g||22,d=o.d||'q',x=34,y=96;let s='';const hk=d==='w'?'noteheadWhole':d==='h'?'noteheadHalf':'noteheadBlack';s+=glyph(hk,x,y,g);
 if(d!=='w'){const sx=x+hwOf('noteheadBlack',g)-1;s+=`<line x1="${f(sx)}" x2="${f(sx)}" y1="${y-2}" y2="${f(y-3.5*g)}" stroke="${INK}" stroke-width="2.2"/>`;if(d==='e')s+=glyph('flag8thUp',sx-1.1,y-3.5*g,g)}
 if(o.dot)s+=glyph('augmentationDot',x+hwOf(hk,g)+g*0.5,y,g);
 return W(o.w||110,124,s,{kind:'note1',alt:'a musical note',src:'Engraved with Bravura (SMuFL) glyphs; standard note values',bg:'#fffdf6',pw:o.pw||96,ph:o.ph||108})});

/* ---- rhythm on a one-line percussion stave in 4/4: ta = crotchet, titi = two beamed quavers, rest = crotchet rest, taa = minim ---- */
P.reg('rhythm',o=>{const g=o.g||16,pat=o.pat||['ta','ta','titi','ta'],U=o.u||70,y=o.sm?56:66;const beats=pat.reduce((a,n)=>a+(n==='taa'?2:1),0);
 const x0=o.time===false?20:62,Wd=x0+beats*U+34;let s=`<line x1="10" x2="${Wd-12}" y1="${y}" y2="${y}" stroke="${INK}" stroke-width="1.6"/>`;
 if(o.time!==false){s+=glyph('timeSig4',22,y-g,g)+glyph('timeSig4',22,y+g,g)}
 const hw=hwOf('noteheadBlack',g),stem=3.5*g;let x=x0,b=0;
 pat.forEach(n=>{if(n==='rest')s+=glyph('restQuarter',x+2,y,g);
  else if(n==='titi'){const x2=x+U*0.5;[x,x2].forEach(nx=>{s+=glyph('noteheadBlack',nx,y,g)+`<line x1="${f(nx+hw-0.9)}" x2="${f(nx+hw-0.9)}" y1="${y-2}" y2="${f(y-stem)}" stroke="${INK}" stroke-width="1.8"/>`});
   s+=`<path d="M${f(x+hw-1.8)} ${f(y-stem)}L${f(x2+hw)} ${f(y-stem)}L${f(x2+hw)} ${f(y-stem+g*0.5)}L${f(x+hw-1.8)} ${f(y-stem+g*0.5)}Z" fill="${INK}"/>`}
  else{const k=n==='taa'?'noteheadHalf':'noteheadBlack';s+=glyph(k,x,y,g)+`<line x1="${f(x+hw-0.9)}" x2="${f(x+hw-0.9)}" y1="${y-2}" y2="${f(y-stem)}" stroke="${INK}" stroke-width="1.8"/>`}
  const w=n==='taa'?2:1;x+=w*U;b+=w});
 s+=`<line x1="${Wd-18}" x2="${Wd-18}" y1="${y-g*2}" y2="${y+g*2}" stroke="${INK}" stroke-width="1.6"/><line x1="${Wd-13}" x2="${Wd-13}" y1="${y-g*2}" y2="${y+g*2}" stroke="${INK}" stroke-width="4"/>`;
 return W(Wd,o.sm?92:110,s,{kind:'rhythm',alt:'rhythm in music notation',src:'Standard rhythm notation (crotchet, beamed quavers, crotchet rest, minim), engraved with Bravura (SMuFL) glyphs',bg:'#fffdf6',pw:o.sm?Math.round(Wd*0.8):Wd,ph:o.sm?74:110})});

/* ---- treble stave with stacked chords (semibreves) or single notes; optional slur over consecutive notes ---- */
P.reg('chord',o=>{const g=o.g||16,top=50,ys=s=>top+4*g-s*g/2,ch=o.chords||[['C4','E4','G4']];const Wd=o.w||Math.max(260,130+ch.length*70);let s='';
 for(let i=0;i<5;i++)s+=`<line x1="12" x2="${Wd-14}" y1="${ys(i*2)}" y2="${ys(i*2)}" stroke="${INK}" stroke-width="1.6"/>`;
 s+=`<line x1="12" x2="12" y1="${ys(8)}" y2="${ys(0)}" stroke="${INK}" stroke-width="1.6"/>`+glyph('gClef',22,ys(2),g);
 const x0=22+g*4.2,sp=(Wd-x0-40)/ch.length,hw=hwOf('noteheadWhole',g);
 ch.forEach((c,i)=>{const nx=x0+i*sp+sp*0.25;let lo=99;c.forEach(p=>{const st=stepT(p);lo=Math.min(lo,st);s+=glyph('noteheadWhole',nx,ys(st),g)});
  for(let l=-2;l>=lo;l-=2)s+=`<line x1="${f(nx-g*0.4)}" x2="${f(nx+hw+g*0.4)}" y1="${ys(l)}" y2="${ys(l)}" stroke="${INK}" stroke-width="1.6"/>`});
 s+=`<line x1="${Wd-18}" x2="${Wd-18}" y1="${ys(8)}" y2="${ys(0)}" stroke="${INK}" stroke-width="1.6"/><line x1="${Wd-13}" x2="${Wd-13}" y1="${ys(8)}" y2="${ys(0)}" stroke="${INK}" stroke-width="4"/>`;
 if(o.slur){const a=x0+sp*0.25+hw/2,b=x0+(ch.length-1)*sp+sp*0.25+hw/2,yy=ys(-4);s+=`<path d="M${f(a)} ${yy}Q${f((a+b)/2)} ${yy+30} ${f(b)} ${yy}Q${f((a+b)/2)} ${yy+24} ${f(a)} ${yy}Z" fill="${INK}"/>`}
 return W(Wd,top+4*g+(o.slur?70:50),s,{kind:'chord',alt:'notes on a treble stave',src:'Treble clef: bottom line E4, middle C on the first ledger line below; engraved with Bravura (SMuFL) glyphs',bg:'#fffdf6'})});

/* ---- painter's (RYB) colour wheel without the text panel, so it never prints an answer ---- */
const RYB=[['red','#e03a3e'],['orange','#f08a24'],['yellow','#f7d230'],['green','#3fa34d'],['blue','#2f6fc6'],['purple','#7b4fa8']];
P.reg('colourWheelPlain',o=>{const cx=160,cy=160,r=135;let s='';
 RYB.forEach(([n,c],i)=>{const a0=(i*60-120)*Math.PI/180,a1=((i+1)*60-120)*Math.PI/180;s+=`<path d="M${cx} ${cy}L${f(cx+r*Math.cos(a0))} ${f(cy+r*Math.sin(a0))}A${r} ${r} 0 0 1 ${f(cx+r*Math.cos(a1))} ${f(cy+r*Math.sin(a1))}Z" fill="${c}" stroke="#fff" stroke-width="3"/>`;const m=(a0+a1)/2;
  if(o.names!==false)s+=t(f(cx+(r*0.68)*Math.cos(m)),f(cy+(r*0.68)*Math.sin(m)+5),n,{fs:15,fw:700,fill:'#fff',halo:false})});
 s+=`<circle cx="${cx}" cy="${cy}" r="30" fill="#fdf8ee"/>`;
 return W(320,320,s,{kind:'colourWheelPlain',alt:"painter's colour wheel",src:"Traditional painter's (RYB) colour wheel: red, orange, yellow, green, blue, purple"})});
/* ---- paint mixing: blob + blob = ? ---- */
const blob=(x,y,c,r=46)=>`<path d="M${x-r} ${y}C${x-r} ${y-r*0.8} ${x-r*0.3} ${y-r} ${x+r*0.2} ${y-r*0.95}C${x+r} ${y-r*0.9} ${x+r*1.05} ${y-r*0.2} ${x+r*0.9} ${y+r*0.3}C${x+r*0.8} ${y+r} ${x-r*0.2} ${y+r*1.05} ${x-r*0.6} ${y+r*0.75}C${x-r} ${y+r*0.5} ${x-r} ${y+r*0.2} ${x-r} ${y}Z" fill="${c}" stroke="#555" stroke-width="2"/>`;
P.reg('paintMix',o=>{const C=Object.fromEntries(RYB.concat([['white','#ffffff'],['black','#222222']]));const [a,b]=o.ab||['red','yellow'];
 let s=blob(70,80,C[a])+t(70,160,a,{fs:16,fw:700})+t(150,90,'+',{fs:34,fw:800})+blob(230,80,C[b])+t(230,160,b,{fs:16,fw:700})+t(310,90,'=',{fs:34,fw:800});
 s+=`<circle cx="400" cy="80" r="46" fill="#fff" stroke="#555" stroke-width="2.5" stroke-dasharray="7 5"/>`+t(400,94,'?',{fs:38,fw:800,fill:'#c0262d'});
 return W(470,180,s,{kind:'paintMix',alt:'mixing two paints',src:"Painter's (RYB) colour mixing"})});
/* ---- tints or shades of red ---- */
P.reg('tones',o=>{const tint=o.which!=='shade';const cs=tint?['#e03a3e','#e9696c','#f19a9c','#f8cbcc']:['#e03a3e','#a92b2f','#701d1f','#3a0f10'];let s='';
 cs.forEach((c,i)=>s+=`<rect x="${20+i*100}" y="30" width="88" height="88" rx="8" fill="${c}" stroke="#999"/>`);
 s+=P.arrow(40,140,400,140,{w:2.5})+t(210,172,tint?'tints of red':'shades of red',{fs:15,fw:700});
 return W(430,190,s,{kind:'tones',alt:tint?'tints of red':'shades of red',src:'Tint = hue + white; shade = hue + black (standard colour theory)'})});
/* ---- one unlabelled pencil-mark swatch: hatch, cross, stipple, blend, tone ---- */
P.reg('swatch',o=>{const k=o.k||'hatch';let s='',id='sw'+k;const hatch=a=>{let d='';for(let i=-160;i<320;i+=9)d+=`M${i} 0 L${f(i+160*Math.tan(a))} 160 `;return `<path d="${d}" stroke="#333" stroke-width="1.4" clip-path="url(#${id})"/>`};
 s+=`<clipPath id="${id}"><rect x="0" y="0" width="160" height="160"/></clipPath>`;
 if(k==='tone'){['#f2f2f2','#cfcfcf','#a8a8a8','#7d7d7d','#525252','#262626'].forEach((c,i)=>s+=`<rect x="${10+i*62}" y="20" width="58" height="80" fill="${c}" stroke="#999"/>`);return W(390,120,s,{kind:'swatch',alt:'tonal scale',src:'Tonal scale from light to dark (standard drawing exercise)'})}
 let inner='';if(k==='hatch')inner=hatch(0.5);else if(k==='cross')inner=hatch(0.5)+hatch(-0.5);else if(k==='stipple'){let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<700;i++){const x=rn()*154+3,y=rn()*154+3;if(rn()<0.25+0.75*(x/160))inner+=`<circle cx="${f(x)}" cy="${f(y)}" r="1.5" fill="#333"/>`}}
 else inner=`<defs><linearGradient id="bl2" x1="0" x2="1"><stop offset="0" stop-color="#222"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect width="160" height="160" fill="url(#bl2)"/>`;
 s+=`<g transform="translate(20 20)"><rect width="160" height="160" rx="6" fill="#fff" stroke="#bbb"/>${inner}</g>`;
 return W(200,200,s,{kind:'swatch',alt:'pencil shading marks',src:'Standard pencil shading techniques (hatching, cross-hatching, stippling, blending)'})});
/* ---- one-point perspective with NO labels; o.hl marks the part asked about with a red "?" ---- */
P.reg('perspectiveQ',o=>{const vx=300,vy=120,R='#c0262d';let s=`<rect width="560" height="120" rx="14" fill="#cfe9f7"/><rect y="120" width="560" height="200" fill="#d9e7b8"/><line x1="0" y1="${vy}" x2="560" y2="${vy}" stroke="${o.hl==='horizon'?R:NK}" stroke-width="${o.hl==='horizon'?5:2}"/>`;
 s+=`<path d="M120 320 L${vx-6} ${vy} L${vx+6} ${vy} L480 320Z" fill="#bfb6a3"/>`;
 if(o.lines!==false)for(const [x,y] of [[60,320],[500,320],[130,40],[470,40]])s+=`<line x1="${x}" y1="${y}" x2="${vx}" y2="${vy}" stroke="#8a7a5a" stroke-width="1.2" stroke-dasharray="6 5"/>`;
 const tree=(x,y)=>{const h=(y-vy)*0.55,w=h*0.16;return `<rect x="${f(x-w/2)}" y="${f(y-h)}" width="${f(w)}" height="${f(h)}" fill="#8a5a2b"/><circle cx="${f(x)}" cy="${f(y-h)}" r="${f(h*0.42)}" fill="#3c9a46"/>`};
 [60,150,210,250].forEach(x=>{const y=300-(x-20)*0.643;s+=tree(x,y)+tree(2*vx-x,y)});
 if(o.hl==='vp')s+=`<circle cx="${vx}" cy="${vy}" r="9" fill="${R}" stroke="#fff" stroke-width="2"/>`+P.arrow(380,60,vx+10,vy-8,{c:R})+t(392,58,'?',{fs:30,fw:800,fill:R,a:'start'});
 if(o.hl==='horizon')s+=P.arrow(520,60,520,vy-6,{c:R})+t(520,48,'?',{fs:30,fw:800,fill:R});
 if(o.hl==='fore')s+=`<rect x="8" y="240" width="544" height="72" rx="10" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="10 6"/>`+t(280,285,'?',{fs:34,fw:800,fill:R});
 return W(560,320,s,{kind:'perspectiveQ',alt:'one-point perspective drawing',src:'One-point linear perspective: parallel lines meet at a vanishing point on the horizon line',bg:false})});

/* ---- NVR: precisely drawn shapes in a 3x3 grid (row and column rules) ---- */
const SHP={circle:c=>`<circle cx="0" cy="0" r="24" fill="${c}" stroke="${NK}" stroke-width="2.5"/>`,
 square:c=>`<rect x="-22" y="-22" width="44" height="44" fill="${c}" stroke="${NK}" stroke-width="2.5"/>`,
 triangle:c=>`<path d="M0 -26L25 18L-25 18Z" fill="${c}" stroke="${NK}" stroke-width="2.5" stroke-linejoin="round"/>`,
 star:c=>{let d='';for(let i=0;i<10;i++){const r=i%2?11:27,a=(i*36-90)*Math.PI/180;d+=(i?'L':'M')+f(r*Math.cos(a))+' '+f(r*Math.sin(a))}return `<path d="${d}Z" fill="${c}" stroke="${NK}" stroke-width="2.5" stroke-linejoin="round"/>`},
 pentagon:c=>{let d='';for(let i=0;i<5;i++){const a=(i*72-90)*Math.PI/180;d+=(i?'L':'M')+f(25*Math.cos(a))+' '+f(25*Math.sin(a))}return `<path d="${d}Z" fill="${c}" stroke="${NK}" stroke-width="2.5" stroke-linejoin="round"/>`},
 hexagon:c=>{let d='';for(let i=0;i<6;i++){const a=(i*60)*Math.PI/180;d+=(i?'L':'M')+f(25*Math.cos(a))+' '+f(25*Math.sin(a))}return `<path d="${d}Z" fill="${c}" stroke="${NK}" stroke-width="2.5" stroke-linejoin="round"/>`}};
P.NVRS=Object.keys(SHP);
const cell=(c,x,y)=>c?`<g transform="translate(${x} ${y}) rotate(${c.r||0})">${SHP[c.s](c.c||'#6a9be0')}</g>`:t(x,y+11,'?',{fs:32,fw:800,fill:'#c0262d'});
P.reg('nvrGrid',o=>{const g=o.grid;let s='';g.forEach((row,i)=>row.forEach((c,j)=>{s+=`<rect x="${14+j*84}" y="${14+i*84}" width="80" height="80" rx="6" fill="#fff" stroke="#bbb" stroke-width="1.5"/>`+cell(c,54+j*84,54+i*84)}));
 return W(28+g[0].length*84,28+g.length*84,s,{kind:'nvrGrid',alt:'grid of shapes',src:'Non-verbal reasoning matrix: regular shapes drawn exactly'})});
P.reg('nvrCell',o=>W(90,90,`<rect x="4" y="4" width="82" height="82" rx="8" fill="#fff" stroke="#bbb"/>`+cell(o.c,45,45),{kind:'nvrCell',alt:o.c?o.c.s:'shape',src:'NVR option',pw:84,ph:84}));

/* ---- dice net (cross) with blanks: 0 = blank face, null = "?" face; opposite pairs top/bottom, left/right, centre/far-right ---- */
P.reg('diceNetQ',o=>{const u=62,X=40,Y=14;const PIPS={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.22],[.75,.22],[.25,.5],[.75,.5],[.25,.78],[.75,.78]]};
 const face=(n,x,y)=>`<rect x="${x}" y="${y}" width="${u}" height="${u}" rx="6" fill="${n===null?'#fff4f4':'#fff'}" stroke="${NK}" stroke-width="2.5"/>`+(n===null?t(x+u/2,y+u/2+10,'?',{fs:28,fw:800,fill:'#c0262d'}):(PIPS[n]||[]).map(([a,b])=>`<circle cx="${f(x+a*u)}" cy="${f(y+b*u)}" r="5.5" fill="${NK}"/>`).join(''));
 const F=o.faces||[0,0,0,0,0,0];const s=face(F[0],X+u,Y)+face(F[1],X,Y+u)+face(F[2],X+u,Y+u)+face(F[3],X+2*u,Y+u)+face(F[4],X+3*u,Y+u)+face(F[5],X+u,Y+2*u);
 return W(X*2+4*u,Y*2+3*u,s,{kind:'diceNetQ',alt:'net of a dice',src:'Cross net of a cube; standard die: opposite faces sum to 7'})});

/* ---- 3D solids as wireframes, hidden edges dashed (oblique projection) ---- */
P.reg('solid3d',o=>{const k=o.k||'cube';const ln=(a,b,h)=>`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${NK}" stroke-width="${h?1.8:3}"${h?' stroke-dasharray="7 6"':''}/>`;let s='',V,E;const dx=60,dy=-45;
 if(k==='cube'){const a=130,x=90,y=210;const b=[[x,y],[x+a,y],[x+a,y-a],[x,y-a]];const bk=b.map(([p,q])=>[p+dx,q+dy]);V=[...b,...bk];
  E=[[0,1],[1,2],[2,3],[3,0],[5,6],[6,7],[1,5],[2,6],[3,7]].map(([i,j])=>ln(V[i],V[j]))+[[4,5],[4,7],[0,4]].map(([i,j])=>ln(V[i],V[j],1)).join('');
  s=`<path d="M${b.map(p=>p.map(f).join(' ')).join('L')}Z" fill="#e4effc"/>`+E}
 else if(k==='square-based pyramid'){const a=170,x=70,y=220;const B=[[x,y],[x+a,y],[x+a+dx,y+dy],[x+dx,y+dy]],A=[x+(a+dx)/2,y-170];
  s=`<path d="M${f(B[0][0])} ${B[0][1]}L${f(B[1][0])} ${B[1][1]}L${f(A[0])} ${A[1]}Z" fill="#e4effc"/>`+ln(B[0],B[1])+ln(B[1],B[2])+ln(B[2],B[3],1)+ln(B[3],B[0],1)+ln(B[0],A)+ln(B[1],A)+ln(B[2],A)+ln(B[3],A,1)}
 else{/* triangular prism lying on a rectangular face */const x=60,y=215,L=200,w=110;const T=[[x,y],[x+w,y],[x+w/2,y-95]];const T2=T.map(([p,q])=>[p+L*0.55+dx*0.3,q+dy]);
  s=`<path d="M${T.map(p=>p.map(f).join(' ')).join('L')}Z" fill="#e4effc"/>`+ln(T[0],T[1])+ln(T[1],T[2])+ln(T[2],T[0])+ln(T2[1],T2[2])+ln(T2[0],T2[1],1)+ln(T2[2],T2[0],1)+ln(T[1],T2[1])+ln(T[2],T2[2])+ln(T[0],T2[0],1)}
 return W(380,250,s,{kind:'solid3d',alt:k,src:'Standard 3D solid drawn with hidden edges dashed'})});

/* ---- clock face with one hand (for turning questions) and a clockwise arrow ---- */
P.reg('clockHand',o=>{const cx=130,cy=130,r=105,h=o.at||12;let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${NK}" stroke-width="4"/>`;
 for(let i=1;i<=12;i++){const a=(i*30-90)*Math.PI/180;s+=t(f(cx+(r-22)*Math.cos(a)),f(cy+(r-22)*Math.sin(a)+7),String(i),{fs:20,fw:700,halo:false})}
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?r-6:r-11;s+=`<line x1="${f(cx+r1*Math.sin(a))}" y1="${f(cy-r1*Math.cos(a))}" x2="${f(cx+(r-2)*Math.sin(a))}" y2="${f(cy-(r-2)*Math.cos(a))}" stroke="${NK}" stroke-width="${i%5?1:2.5}"/>`}
 const a=(h%12)*30*Math.PI/180;s+=P.arrow(cx,cy,f(cx+(r-34)*Math.sin(a)),f(cy-(r-34)*Math.cos(a)),{w:6,c:'#c0262d',h:18})+`<circle cx="${cx}" cy="${cy}" r="7" fill="${NK}"/>`;
 s+=`<path d="M278 70 A52 52 0 0 1 318 130" fill="none" stroke="${NK}" stroke-width="3"/>`+P.arrow(318,118,318,134,{w:3,h:12})+t(300,160,'clockwise',{fs:14});
 return W(360,262,s,{kind:'clockHand',alt:'clock face with one hand',src:'Analogue clock face; clockwise = the way the hands move'})});

/* ---- simple mechanisms (KS1 D&T): lever on a pivot, wheel and axle, slider in a slot ---- */
P.reg('mechanism',o=>{const k=o.k;let s='';
 if(k==='lever'){s=`<path d="M100 150 L130 110 L160 150Z" fill="#f2c46d" stroke="${NK}" stroke-width="2.5"/><g transform="rotate(-14 130 108)"><rect x="20" y="100" width="220" height="14" rx="5" fill="#a0703c" stroke="${NK}" stroke-width="2.5"/></g><circle cx="130" cy="108" r="5" fill="${NK}"/>`+P.arrow(40,80,40,128,{w:3})+P.arrow(222,90,222,46,{w:3})}
 else if(k==='wheel'){s=`<rect x="50" y="70" width="160" height="34" rx="6" fill="#6a9be0" stroke="${NK}" stroke-width="2.5"/><line x1="40" y1="122" x2="220" y2="122" stroke="${NK}" stroke-width="4"/>`+[70,190].map(x=>`<circle cx="${x}" cy="122" r="24" fill="#555" stroke="${NK}" stroke-width="2.5"/><circle cx="${x}" cy="122" r="7" fill="#ddd" stroke="${NK}" stroke-width="2"/>`).join('')+`<path d="M58 92 A26 26 0 0 1 96 104" fill="none" stroke="#c0262d" stroke-width="2.5"/>`}
 else{s=`<rect x="20" y="40" width="220" height="110" rx="6" fill="#fdf0d0" stroke="${NK}" stroke-width="2.5"/><rect x="50" y="86" width="160" height="14" rx="7" fill="#fff" stroke="${NK}" stroke-width="2"/><rect x="104" y="70" width="36" height="46" rx="4" fill="#6a9be0" stroke="${NK}" stroke-width="2.5"/>`+P.arrow(150,130,210,130,{w:3})+P.arrow(94,130,40,130,{w:3})}
 return W(260,170,s,{kind:'mechanism',alt:k==='lever'?'lever on a pivot':k==='wheel'?'wheels on an axle':'slider in a slot',fid:2,src:'KS1 D&T mechanisms: lever and pivot, wheel and axle, slider',pw:150,ph:98})});
})();
