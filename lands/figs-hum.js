/* History, geography, art and reasoning diagrams. */
(function(){
const P=PIC,t=P.t,lab=P.lab,ar=P.arrow,W=(w,h,s,o)=>P.wrap(w,h,s,o);const INK='#2b2140';
/* ---- timeline drawn to scale: events [[year,label,colour?]], spans [[from,to,label,colour]]. BC years are negative. ---- */
P.reg('timeline',o=>{const a=o.from,b=o.to,Wd=o.w||620,x0=30,x1=Wd-30,X=y=>x0+(y-a)/(b-a)*(x1-x0);const fy=y=>y<0?`${-y} BC`:((o.ad||a<0)&&y>0&&y<1000?`AD ${y}`:String(y));let s=`<line x1="${x0}" y1="150" x2="${x1}" y2="150" stroke="${INK}" stroke-width="3"/>`;
 const tick=o.tick||((b-a)>4000?1000:(b-a)>1500?250:(b-a)>500?100:(b-a)>200?50:10);for(let y=Math.ceil(a/tick)*tick;y<=b;y+=tick){s+=`<line x1="${X(y).toFixed(1)}" y1="144" x2="${X(y).toFixed(1)}" y2="156" stroke="${INK}" stroke-width="1.5"/>`+t(X(y),174,y===0?'0':fy(y),{fs:11})}
 if(a<0&&b>0)s+=`<line x1="${X(0)}" y1="120" x2="${X(0)}" y2="160" stroke="#c0262d" stroke-width="2" stroke-dasharray="4 3"/>`+t(X(0)+4,140,'BC | AD',{fs:10,fill:'#c0262d',a:'start'});
 (o.spans||[]).forEach(([f,tt,l,c],i)=>{const y=96-(i%2)*30;s+=`<rect x="${X(f).toFixed(1)}" y="${y}" width="${Math.max(3,X(tt)-X(f)).toFixed(1)}" height="22" rx="5" fill="${c||['#f2c46d','#e56b6f','#6a9be0','#5cb85c','#c39bd3'][i%5]}" stroke="${INK}"/>`+t((X(f)+X(tt))/2,y+16,l,{fs:12})});
 (o.events||[]).forEach(([y,l],i)=>{const up=i%2===0,yy=up?205:240;s+=`<circle cx="${X(y).toFixed(1)}" cy="150" r="6" fill="#c0262d" stroke="#fff" stroke-width="1.5"/><line x1="${X(y).toFixed(1)}" y1="156" x2="${X(y).toFixed(1)}" y2="${yy-14}" stroke="#c0262d" stroke-width="1.2"/>`+t(Math.min(Wd-50,Math.max(50,X(y))),yy,l,{fs:12,fw:700})+t(Math.min(Wd-50,Math.max(50,X(y))),yy+14,fy(y),{fs:11})});
 if(o.title)s+=t(Wd/2,26,o.title,{fs:15,fw:700});s+=t(Wd-30,282,'drawn to scale',{fs:10,a:'end',it:true});
 return W(Wd,290,s,{kind:'timeline',alt:o.title||'timeline',src:o.src||'Dates: standard UK history references'})});
/* ---- compass rose (8 points) ---- */
P.reg('compass',o=>{const cx=170,cy=170;let s='';const pts=[['N',0],['NE',45],['E',90],['SE',135],['S',180],['SW',225],['W',270],['NW',315]];const full={N:'north',NE:'north-east',E:'east',SE:'south-east',S:'south',SW:'south-west',W:'west',NW:'north-west'};
 pts.forEach(([n,a])=>{const big=a%90===0,L=big?120:80,r=a*Math.PI/180;s+=`<path d="M${cx} ${cy}L${(cx+12*Math.sin(r+Math.PI/2)).toFixed(1)} ${(cy-12*Math.cos(r+Math.PI/2)).toFixed(1)}L${(cx+L*Math.sin(r)).toFixed(1)} ${(cy-L*Math.cos(r)).toFixed(1)}Z" fill="${big?INK:'#8a7a5a'}"/><path d="M${cx} ${cy}L${(cx+12*Math.sin(r-Math.PI/2)).toFixed(1)} ${(cy-12*Math.cos(r-Math.PI/2)).toFixed(1)}L${(cx+L*Math.sin(r)).toFixed(1)} ${(cy-L*Math.cos(r)).toFixed(1)}Z" fill="${big?'#6a6280':'#c8bfa3'}"/>`;
  if(o.labels!==false)s+=t((cx+(L+22)*Math.sin(r)).toFixed(1),(cy-(L+22)*Math.cos(r)+5).toFixed(1),n,{fs:big?18:14,fw:800})});
 s+=`<circle cx="${cx}" cy="${cy}" r="8" fill="#fdf8ee" stroke="${INK}" stroke-width="2"/>`;
 if(o.labels!==false)s+=pts.map(([n],i)=>t(360,40+i*34,`${n} = ${full[n]}`,{a:'start',fs:14})).join('');
 return W(560,340,s,{kind:'compass',alt:'eight-point compass',src:'Eight-point compass rose'})});
/* ---- river course from source to mouth ---- */
P.reg('river',o=>{let s=`<rect width="620" height="330" rx="14" fill="#e8f1d8"/><path d="M0 0 L190 0 L150 90 L60 110 L0 90Z" fill="#b9a98a"/><path d="M40 20 l20 -14 18 14Z M90 18 l22 -16 20 16Z" fill="#fff" stroke="#8a7a5a"/>`;
 s+=`<path d="M470 330 L620 200 L620 330Z" fill="#5ea7de"/>`;
 s+=`<path d="M70 50 C100 90 120 100 170 120 C230 140 200 190 260 200 C330 210 300 140 370 150 C430 160 400 230 470 250 C520 262 560 270 600 280" fill="none" stroke="#3a86c8" stroke-width="7" stroke-linecap="round"/>`;
 s+=`<path d="M240 40 C250 80 250 120 218 176" fill="none" stroke="#3a86c8" stroke-width="4"/>`;
 s+=`<path d="M280 260 C300 240 330 250 320 270 C310 290 280 285 280 260Z" fill="none" stroke="#3a86c8" stroke-width="4"/>`;
 s+=`<path d="M210 215 C260 240 330 230 380 200 C420 180 450 240 500 270 L480 300 C430 280 400 220 370 240 C320 270 250 270 200 240Z" fill="#cfe2a5" opacity=".7"/>`;
 s+=lab(70,50,120,30,'source (in the hills)')+lab(236,120,290,90,'tributary')+lab(300,170,360,110,'meander')+lab(300,262,240,300,'ox-bow lake')+lab(420,250,330,318,'floodplain')+lab(560,272,520,190,'estuary / mouth')+t(560,310,'sea',{fs:15,fw:700,hc:'#5ea7de'});
 s+=t(170,250,'water always flows downhill',{fs:13,it:true});
 return W(620,330,s,{kind:'river',alt:'Course of a river',src:'River landforms from source to mouth (KS2 geography)',bg:false})});
/* ---- volcano cross-section and plate boundary ---- */
P.reg('volcano',o=>{let s=`<rect width="560" height="330" rx="14" fill="#dff0fb"/><rect y="250" width="560" height="80" fill="#a88f5c"/><path d="M80 250 L250 70 L310 70 L480 250Z" fill="#8c7b6a" stroke="${INK}" stroke-width="2"/>`;
 for(let i=0;i<4;i++)s+=`<path d="M${120+i*20} ${250-i*45} L${440-i*20} ${250-i*45}" stroke="#6f6152" stroke-width="1" stroke-dasharray="3 4"/>`;
 s+=`<ellipse cx="280" cy="300" rx="90" ry="22" fill="#ff6b2b" stroke="#a33b1d" stroke-width="2"/><path d="M272 280 L268 72 L292 72 L288 280Z" fill="#ff6b2b"/><path d="M320 150 C360 160 380 190 395 235" stroke="#ff6b2b" stroke-width="8" fill="none"/>`;
 s+=`<g fill="#7b7b7b" opacity=".85"><circle cx="270" cy="40" r="22"/><circle cx="300" cy="28" r="26"/><circle cx="330" cy="44" r="20"/></g>`;
 s+=lab(300,30,400,30,'ash cloud')+lab(280,70,140,52,'crater')+lab(280,180,150,170,'main vent')+lab(370,180,460,150,'lava flow')+lab(280,300,420,300,'magma chamber')+lab(400,215,420,232,'layers of old')+t(424,252,'lava and ash',{a:'start'});
 return W(560,330,s,{kind:'volcano',alt:'Inside a volcano',src:'Composite volcano cross-section (KS2 geography)',bg:false})});
/* ---- OS map conventional signs (OS Explorer 1:25 000 style) ---- */
const OSS={church_tower:(x,y)=>`<rect x="${x-6}" y="${y-2}" width="12" height="12" fill="#111"/><path d="M${x} ${y-14}v12M${x-5} ${y-9}h10" stroke="#111" stroke-width="2.5"/>`,
 church_spire:(x,y)=>`<circle cx="${x}" cy="${y+4}" r="6" fill="#111"/><path d="M${x} ${y-14}v12M${x-5} ${y-9}h10" stroke="#111" stroke-width="2.5"/>`,
 parking:(x,y)=>`<rect x="${x-9}" y="${y-9}" width="18" height="18" fill="#1d5fbf"/>${t(x,y+6,'P',{fs:15,fw:800,fill:'#fff',halo:false})}`,
 trig:(x,y)=>`<path d="M${x} ${y-10}L${x+10} ${y+8}L${x-10} ${y+8}Z" fill="none" stroke="#1d5fbf" stroke-width="2.5"/><circle cx="${x}" cy="${y+2}" r="2.5" fill="#1d5fbf"/>`,
 footpath:(x,y)=>`<line x1="${x-24}" y1="${y}" x2="${x+24}" y2="${y}" stroke="#2e9b3e" stroke-width="3" stroke-dasharray="6 4"/>`,
 river:(x,y)=>`<path d="M${x-24} ${y+4} C${x-10} ${y-8} ${x+6} ${y+10} ${x+24} ${y-4}" fill="none" stroke="#2f8be0" stroke-width="3.5"/>`,
 contour:(x,y)=>`<path d="M${x-24} ${y+6} C${x-10} ${y-10} ${x+10} ${y-10} ${x+24} ${y+6}" fill="none" stroke="#c87533" stroke-width="1.8"/><path d="M${x-14} ${y+6} C${x-6} ${y-2} ${x+6} ${y-2} ${x+14} ${y+6}" fill="none" stroke="#c87533" stroke-width="1.8"/>`,
 pub:(x,y)=>t(x,y+6,'PH',{fs:15,fw:800,fill:'#111',halo:false}),school:(x,y)=>t(x,y+6,'Sch',{fs:14,fw:700,fill:'#111',halo:false}),
 campsite:(x,y)=>`<path d="M${x} ${y-10}L${x+11} ${y+8}L${x-11} ${y+8}Z" fill="#1d5fbf"/><path d="M${x} ${y-2}L${x+4} ${y+8}L${x-4} ${y+8}Z" fill="#fff"/>`,
 wood:(x,y)=>`<g fill="#7cc576">${[[-10,-4],[4,-8],[10,4],[-4,6]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="6"/>`).join('')}</g>`};
const OSN={church_tower:'place of worship|with a tower',church_spire:'place of worship with a|spire, minaret or dome',parking:'parking',trig:'triangulation pillar',footpath:'public footpath',river:'river or stream',contour:'contour lines (height)',pub:'public house (pub)',school:'school',campsite:'campsite',wood:'woodland'};
P.reg('osKey',o=>{const ks=o.keys||Object.keys(OSN);let s=t(260,26,'Ordnance Survey map key (legend)',{fs:15,fw:700});ks.forEach((k,i)=>{const col=i%2,row=Math.floor(i/2),x=40+col*250,y=62+row*46;s+=`<rect x="${x-30}" y="${y-20}" width="60" height="40" rx="6" fill="#fffef8" stroke="#d8cfb8"/>`+OSS[k](x,y)+OSN[k].split('|').map((l,j,A)=>t(x+38,y+5+(j-(A.length-1)/2)*14,l,{a:'start',fs:12})).join('')});
 return W(520,Math.ceil(ks.length/2)*46+60,s,{kind:'osKey',alt:'OS map symbols',src:'Ordnance Survey Explorer 1:25 000 conventional signs (redrawn)'})});
P.reg('osSym',o=>W(160,110,OSS[o.k](80,55),{kind:'osSym',alt:'an OS map symbol',src:'Ordnance Survey Explorer conventional sign (redrawn)'}));
/* ---- OS-style grid map: 4-figure and 6-figure grid references are real readings of this grid ---- */
P.reg('osGrid',o=>{const e0=o.e0||30,n0=o.n0||10,N=4,u=90,x0=50,y0=20;let s=`<rect x="${x0}" y="${y0}" width="${N*u}" height="${N*u}" fill="#fffef4"/>`;
 for(let i=0;i<=N;i++){s+=`<line x1="${x0+i*u}" y1="${y0}" x2="${x0+i*u}" y2="${y0+N*u}" stroke="#2f6fb5" stroke-width="1.6"/><line x1="${x0}" y1="${y0+i*u}" x2="${x0+N*u}" y2="${y0+i*u}" stroke="#2f6fb5" stroke-width="1.6"/>`;if(i<N||true){s+=t(x0+i*u,y0+N*u+20,String(e0+i).padStart(2,'0'),{fs:14,fw:700,fill:'#2f6fb5'})+t(x0-10,y0+(N-i)*u+5,String(n0+i).padStart(2,'0'),{fs:14,fw:700,fill:'#2f6fb5',a:'end'})}}
 s+=`<path d="M${x0} ${y0+290} C${x0+80} ${y0+250} ${x0+150} ${y0+300} ${x0+N*u} ${y0+240}" fill="none" stroke="#2f8be0" stroke-width="4"/>`;
 if(o.six)for(let i=1;i<10;i++)s+=`<line x1="${x0+(o.at[0]-e0*10>=0?Math.floor((o.at[0]/10-e0))*u:0)+i*u/10}" y1="${y0+N*u}" x2="${x0+(Math.floor(o.at[0]/10-e0))*u+i*u/10}" y2="${y0+N*u-8}" stroke="#2f6fb5" stroke-width="1"/>`;
 for(const f of o.feat||[]){const [E,Nn,k]=f;const px=x0+(E-e0*(o.six?10:1))*(o.six?u/10:1)*(o.six?1:u)+(o.six?0:u/2),py=y0+N*u-((Nn-n0*(o.six?10:1))*(o.six?u/10:u)+(o.six?0:u/2));s+=OSS[k](px,py)}
 s+=t(x0+N*u/2,y0+N*u+44,'eastings (along the corridor first) →',{fs:12})+`<text x="18" y="${y0+N*u/2}" font-size="12" font-weight="600" fill="${INK}" transform="rotate(-90 18 ${y0+N*u/2})" text-anchor="middle">northings (then up the stairs) →</text>`;
 return W(460,440,s,{kind:'osGrid',alt:'grid map',src:'Ordnance Survey National Grid convention: eastings then northings'})});
/* ---- painter's colour wheel (RYB) ---- */
P.reg('colourWheel',o=>{const C=[['red','#e03a3e'],['orange','#f08a24'],['yellow','#f7d230'],['green','#3fa34d'],['blue','#2f6fc6'],['purple','#7b4fa8']];const cx=170,cy=170,r=130;let s='';
 C.forEach(([n,c],i)=>{const a0=(i*60-120)*Math.PI/180,a1=((i+1)*60-120)*Math.PI/180;s+=`<path d="M${cx} ${cy}L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)}Z" fill="${c}" stroke="#fff" stroke-width="3"/>`;const m=(a0+a1)/2;s+=t((cx+(r*0.68)*Math.cos(m)).toFixed(1),(cy+(r*0.68)*Math.sin(m)+5).toFixed(1),n,{fs:14,fw:700,fill:'#fff',halo:false})});
 s+=`<circle cx="${cx}" cy="${cy}" r="34" fill="#fdf8ee"/>`;
 s+=t(330,60,'Primary: red, yellow, blue',{a:'start',fs:14,fw:700})+t(330,84,'Secondary: orange, green, purple',{a:'start',fs:14})+t(330,118,'Opposite colours are',{a:'start',fs:14})+t(330,136,'complementary:',{a:'start',fs:14})+t(330,160,'red and green, blue and orange,',{a:'start',fs:13})+t(330,178,'yellow and purple',{a:'start',fs:13});
 s+=t(330,220,'Tint = colour + white',{a:'start',fs:14})+t(330,244,'Shade = colour + black',{a:'start',fs:14});
 [['#e03a3e',0],['#ec8a8c',1],['#f5c2c3',2]].forEach(([c,i])=>s+=`<rect x="${330+i*36}" y="${256}" width="32" height="20" fill="${c}"/>`);[['#e03a3e',0],['#9a2427',1],['#4d1213',2]].forEach(([c,i])=>s+=`<rect x="${330+i*36}" y="${282}" width="32" height="20" fill="${c}"/>`);
 return W(560,340,s,{kind:'colourWheel',alt:"painter's colour wheel",src:"Traditional painter's (RYB) colour wheel"})});
/* ---- pencil shading techniques and pencil grades ---- */
P.reg('shading',o=>{let s='';const sw=(x,title,inner)=>`<g transform="translate(${x} 40)"><rect width="110" height="110" rx="6" fill="#fff" stroke="#bbb"/>${inner}</g>`+t(x+55,172,title,{fs:13,fw:700});
 const hatch=(a)=>{let d='';for(let i=-110;i<220;i+=9)d+=`M${i} 0 L${i+110*Math.tan(a)} 110 `;return `<clipPath id="cp${Math.round(a*100)}"><rect width="110" height="110"/></clipPath><path d="${d}" stroke="#333" stroke-width="1.3" clip-path="url(#cp${Math.round(a*100)})"/>`};
 let dots='',sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<420;i++){const x=rn()*104+3,y=rn()*104+3;if(rn()<(x/110))dots+=`<circle cx="${x}" cy="${y}" r="1.3" fill="#333"/>`}
 s+=sw(10,'hatching',hatch(0.5))+sw(135,'cross-hatching',hatch(0.5)+hatch(-0.5))+sw(260,'stippling',dots)+sw(385,'blending',`<defs><linearGradient id="bl" x1="0" x2="1"><stop offset="0" stop-color="#222"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect width="110" height="110" rx="6" fill="url(#bl)"/>`);
 const gr=['4H','2H','HB','2B','4B','6B'];gr.forEach((g,i)=>{s+=`<rect x="${20+i*80}" y="210" width="70" height="26" fill="#${['d8d8d8','bdbdbd','999999','6e6e6e','474747','222222'][i]}"/>`+t(55+i*80,256,g,{fs:14,fw:700})});s+=t(260,286,'H = hard and light · B = soft and dark',{fs:13});
 return W(520,300,s,{kind:'shading',alt:'shading techniques',src:'Standard drawing techniques; graphite grades H (hard) to B (black)'})});
/* ---- one-point perspective ---- */
P.reg('perspective',o=>{const vx=300,vy=120;let s=`<rect width="560" height="120" rx="14" fill="#cfe9f7"/><rect y="120" width="560" height="200" fill="#d9e7b8"/><line x1="0" y1="${vy}" x2="560" y2="${vy}" stroke="${INK}" stroke-width="2"/>`;
 s+=`<path d="M120 320 L${vx-6} ${vy} L${vx+6} ${vy} L480 320Z" fill="#bfb6a3"/>`;
 for(const [x,y] of [[60,320],[500,320],[130,40],[470,40]])s+=`<line x1="${x}" y1="${y}" x2="${vx}" y2="${vy}" stroke="#c0262d" stroke-width="1.4" stroke-dasharray="6 5"/>`;
 [[70,190,60],[150,160,34],[200,142,18]].forEach(([x,y,h])=>{s+=`<rect x="${x}" y="${y-h*2}" width="${h*0.4}" height="${h*2}" fill="#8a5a2b"/><circle cx="${x+h*0.2}" cy="${y-h*2}" r="${h*0.7}" fill="#3c9a46"/>`});
 s+=`<circle cx="${vx}" cy="${vy}" r="6" fill="#c0262d"/>`+lab(vx,vy,380,70,'vanishing point')+lab(520,vy,520,100,'horizon line',{a:'end'})+t(110,300,'foreground',{fs:13,fw:700})+t(250,150,'background',{fs:12});
 return W(560,320,s,{kind:'perspective',alt:'one-point perspective',src:'One-point linear perspective',bg:false})});
/* ---- NVR shapes for reasoning: rotation in exact steps ---- */
const nvrShape=(k,rot,x,y,s=1)=>{const body={flag:`<path d="M-4 28 L-4 -30 L26 -18 L-4 -6" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="-4" cy="28" r="6" fill="${INK}"/>`,
 arrow:`<path d="M0 -30 L18 -8 L7 -8 L7 28 L-7 28 L-7 -8 L-18 -8Z" fill="#6a9be0" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="16" r="4" fill="#fff"/>`,
 L:`<path d="M-16 -28 L0 -28 L0 12 L22 12 L22 28 L-16 28Z" fill="#f2c46d" stroke="${INK}" stroke-width="2.5"/>`}[k];return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}</g>`};
P.reg('nvrRotate',o=>{const k=o.k||'flag',seq=o.seq||[0,90,180,270];let s='';seq.forEach((r,i)=>{s+=`<rect x="${20+i*100}" y="20" width="84" height="84" rx="8" fill="#fff" stroke="#bbb"/>`+(r===null?t(62+i*100,72,'?',{fs:30,fw:800,fill:'#c0262d'}):nvrShape(k,r,62+i*100,62))});return W(20+seq.length*100,124,s,{kind:'nvrRotate',alt:'shapes turning',src:'Non-verbal reasoning rotation sequence, exact 45° or 90° steps'})});
P.reg('nvrOpt',o=>W(100,100,`<rect x="6" y="6" width="88" height="88" rx="8" fill="#fff" stroke="#bbb"/>`+nvrShape(o.k||'flag',o.r||0,50,50),{kind:'nvrOpt',alt:'shape',src:'NVR option'}));
/* ---- dice: opposite faces add to 7 (standard die); net of a die ---- */
P.reg('diceNet',o=>{const u=62,X=150,Y=20;const pip=(n,x,y)=>{const P_={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.22],[.75,.22],[.25,.5],[.75,.5],[.25,.78],[.75,.78]]}[n];return `<rect x="${x}" y="${y}" width="${u}" height="${u}" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+(n===null?t(x+u/2,y+u/2+10,'?',{fs:28,fw:800,fill:'#c0262d'}):P_.map(([a,b])=>`<circle cx="${x+a*u}" cy="${y+b*u}" r="5.5" fill="${INK}"/>`).join(''))};
 const f=o.faces||[2,1,3,6,4,5];/* cross net: top, left, centre, right, far-right, bottom. opposite pairs: top/bottom, left/right, centre/far-right */
 let s=pip(f[0],X+u,Y)+pip(f[1],X,Y+u)+pip(f[2],X+u,Y+u)+pip(f[3],X+2*u,Y+u)+pip(f[4],X+3*u,Y+u)+pip(f[5],X+u,Y+2*u);
 s+=t(260,Y+3*u+30,'On a normal dice, opposite faces add up to 7.',{fs:13});
 return W(520,Y+3*u+44,s,{kind:'diceNet',alt:'net of a dice',src:'Standard die: opposite faces sum to 7'})});
})();
