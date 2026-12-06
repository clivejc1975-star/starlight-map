/* Extra maths diagrams for the Rainbow Fair (maths worker, 6 Dec 2026). Every figure is drawn from the numbers in the question:
   number lines are to scale, bar models are in proportion, angles are true angles, protractor and pie sectors are exact.
   Loads after figs-maths.js. Kinds: numLine, tens, partWhole, groups, circleQ, polyAngle, quadAngles, protractor, pie,
   mapScale, cubeStack, thermo2, fracBar, para2, tri2, array. */
(function(){
const P=PIC,t=P.t;const INK='#2b2140',RED='#c0262d',BL='#2563a8',GR='#1d6b3a',FILL='#cfe3fb',PINK='#f4a6c6';
const W=(w,h,s,o)=>P.wrap(w,h,s,Object.assign({src:'Drawn exactly from the numbers in the question'},o));
const rad=d=>d*Math.PI/180,f=v=>(+v).toFixed(1);
const qbox=(x,y,s='?',c=BL)=>`<rect x="${f(x-17)}" y="${f(y-17)}" width="34" height="30" rx="6" fill="#fff" stroke="${c}" stroke-width="2.5"/>`+t(x,y+5,s,{fs:19,fw:800,fill:c,halo:false});

/* number line for counting sequences. vals: the sequence in order (last one is asked), drawn to scale with jumps. */
P.reg('numLine',o=>{const v=o.vals,ask=o.ask??v.length-1,lo=Math.min(...v),hi=Math.max(...v),k=Math.abs(v[1]-v[0])||1;const pad=k*0.6,L=40,R=480;
 const X=x=>L+(x-(lo-pad))/(hi-lo+2*pad)*(R-L),y=120;let s=`<line x1="${L-14}" y1="${y}" x2="${R+14}" y2="${y}" stroke="${INK}" stroke-width="3"/>`+P.arrow(R+4,y,R+22,y,{w:3,h:10})+P.arrow(L-4,y,L-22,y,{w:3,h:10});
 const unit=(hi-lo)/k<=12&&k<=5&&(hi-lo+2*pad)<=40;if(unit)for(let x=Math.ceil(lo-pad);x<=hi+pad;x++)s+=`<line x1="${f(X(x))}" y1="${y-7}" x2="${f(X(x))}" y2="${y+7}" stroke="${INK}" stroke-width="1.5"/>`;
 v.forEach((x,i)=>{s+=`<line x1="${f(X(x))}" y1="${y-13}" x2="${f(X(x))}" y2="${y+13}" stroke="${INK}" stroke-width="3"/>`;s+=i===ask?qbox(X(x),y+38):t(f(X(x)),y+42,String(x),{fs:18,fw:700})});
 for(let i=1;i<v.length;i++){const a=X(v[i-1]),b=X(v[i]),m=(a+b)/2,hgt=Math.min(46,Math.abs(b-a)*0.55);s+=`<path d="M${f(a)} ${y-14} Q${f(m)} ${f(y-14-hgt*2)} ${f(b)} ${y-14}" fill="none" stroke="${i===ask?BL:RED}" stroke-width="2.5"${i===ask?' stroke-dasharray="6 4"':''}/>`+P.arrow(b-(b>a?6:-6),y-20,b,y-14,{c:i===ask?BL:RED,w:2.5,h:9})+t(f(m),f(y-20-hgt),(v[i]>v[i-1]?'+':'−')+Math.abs(v[i]-v[i-1]),{fs:14,fw:700,fill:i===ask?BL:RED})}
 return W(520,190,s,{kind:'numLine',alt:'number line'})});

/* base-ten blocks: tens rods (10 unit squares each) and ones. ns: one or two numbers (compare). */
P.reg('tens',o=>{const ns=o.ns||[o.n];const two=ns.length>1,u=two?11:14;let s='',x0=20;const h=10*u;
 ns.forEach((n,gi)=>{const T=Math.floor(n/10),O=n%10;let x=two?20+gi*255:(520-(T*(u+6)+(O?2*(u+3)+10:0)))/2;const y=30;
  for(let i=0;i<T;i++){for(let j=0;j<10;j++)s+=`<rect x="${x}" y="${y+j*u}" width="${u}" height="${u}" fill="#7fb6f0" stroke="${INK}" stroke-width="1.2"/>`;s+=`<rect x="${x}" y="${y}" width="${u}" height="${h}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;x+=u+6}
  x+=8;for(let i=0;i<O;i++)s+=`<rect x="${x+(i%2)*(u+3)}" y="${y+h-u-Math.floor(i/2)*(u+3)}" width="${u}" height="${u}" fill="#f6c453" stroke="${INK}" stroke-width="1.6"/>`;
  if(two)s+=t(20+gi*255+110,y+h+34,String(n),{fs:22,fw:800})});
 if(two)s+=`<line x1="260" y1="20" x2="260" y2="200" stroke="#d8cfb8" stroke-width="2" stroke-dasharray="5 5"/>`;
 s+=t(two?260:260,two?226:196,'blue rod = 10   ·   yellow cube = 1',{fs:13,fw:600});
 return W(520,two?240:210,s,{kind:'tens',alt:'base ten blocks',src:'Base-ten blocks: each rod is 10 unit cubes'})});

/* part-whole bar model. whole: number or '?'; parts: [[value or '?', true size for drawing]] */
P.reg('partWhole',o=>{const parts=o.parts,tot=parts.reduce((a,p)=>a+p[1],0),L=40,R=480,X=v=>L+v/tot*(R-L);let s='',acc=0;
 s+=`<rect x="${L}" y="40" width="${R-L}" height="50" rx="4" fill="${o.whole==='?'?'#fff':'#dbe8f8'}" stroke="${INK}" stroke-width="2.5"/>`+(o.whole==='?'?qbox(260,70):t(260,72,String(o.whole),{fs:20,fw:800}));
 const cols=['#f6c453','#f4a6c6','#a8dcb0','#c9b8f0'];
 parts.forEach(([v,w],i)=>{const a=X(acc),b=X(acc+w);s+=`<rect x="${f(a)}" y="100" width="${f(b-a)}" height="50" fill="${v==='?'?'#fff':cols[i%4]}" stroke="${INK}" stroke-width="2.5"/>`+(v==='?'?qbox((a+b)/2,130):t(f((a+b)/2),132,String(v),{fs:20,fw:800}));acc+=w});
 if(o.note)s+=t(260,180,o.note,{fs:14,fw:600});
 return W(520,o.note?196:170,s,{kind:'partWhole',alt:'part-whole bar model',src:'Bar model (part-whole), drawn in proportion to the numbers'})});
/* equal groups bar: n boxes of `each` (either can be '?'); whole on top. If n is unknown, one group is drawn and the rest left open. */
P.reg('groups',o=>{const L=40,R=480;let s=`<rect x="${L}" y="40" width="${R-L}" height="46" rx="4" fill="${o.whole==='?'?'#fff':'#dbe8f8'}" stroke="${INK}" stroke-width="2.5"/>`+(o.whole==='?'?qbox(260,68):t(260,70,String(o.whole),{fs:20,fw:800}));
 if(o.n==='?'){const w=(R-L)*o.each/o.total;s+=`<rect x="${L}" y="96" width="${f(w)}" height="46" fill="#f6c453" stroke="${INK}" stroke-width="2.5"/>`+t(f(L+w/2),126,String(o.each),{fs:18,fw:800})+`<rect x="${f(L+w)}" y="96" width="${f(R-L-w)}" height="46" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-dasharray="7 5"/>`+t(f(L+w+(R-L-w)/2),126,`how many groups of ${o.each}?`,{fs:15,fw:700,fill:BL})}
 else{const w=(R-L)/o.n;for(let i=0;i<o.n;i++)s+=`<rect x="${f(L+i*w)}" y="96" width="${f(w)}" height="46" fill="${o.each==='?'?'#fff':'#f6c453'}" stroke="${INK}" stroke-width="2.5"/>`+(o.each==='?'?t(f(L+i*w+w/2),126,'?',{fs:18,fw:800,fill:BL}):t(f(L+i*w+w/2),126,String(o.each),{fs:o.n>8?14:18,fw:800}));
  s+=t(260,170,`${o.n} equal groups`,{fs:14,fw:600})}
 return W(520,186,s,{kind:'groups',alt:'equal groups bar model',src:'Bar model (equal groups), drawn in proportion'})});

/* circle with parts. parts: [[part,label,colour]] part = centre|radius|diameter|chord|arc|sector|circumference. Labels can be '?' */
P.reg('circleQ',o=>{const cx=220,cy=160,r=120;let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${FILL}" stroke="${INK}" stroke-width="3"/>`;
 const pt=a=>[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))];let lab='';
 for(const [p,l,c0] of o.parts){const c=c0||RED;
  if(p==='circumference'){s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="6"/>`;lab+=P.lab(f(pt(35)[0]),f(pt(35)[1]),400,30,l,{fill:c,fs:18,fw:800})}
  if(p==='radius'){const [x,y]=pt(-35);s+=`<line x1="${cx}" y1="${cy}" x2="${f(x)}" y2="${f(y)}" stroke="${c}" stroke-width="5"/>`;lab+=t(cx+60,cy+50,l,{fill:c,fs:18,fw:800})}
  if(p==='diameter'){s+=`<line x1="${cx-r}" y1="${cy}" x2="${cx+r}" y2="${cy}" stroke="${c}" stroke-width="5"/>`;lab+=t(cx-50,cy-12,l,{fill:c,fs:18,fw:800})}
  if(p==='chord'){const [x1,y1]=pt(150),[x2,y2]=pt(60);s+=`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="5"/>`;lab+=t(f((x1+x2)/2+18),f((y1+y2)/2+26),l,{fill:c,fs:18,fw:800})}
  if(p==='arc'){const [x1,y1]=pt(200),[x2,y2]=pt(250);s+=`<path d="M${f(x1)} ${f(y1)} A${r} ${r} 0 0 0 ${f(x2)} ${f(y2)}" fill="none" stroke="${c}" stroke-width="7"/>`;lab+=P.lab(f(pt(225)[0]),f(pt(225)[1]),40,300,l,{fill:c,fs:18,fw:800})}
  if(p==='sector'){const [x1,y1]=pt(10),[x2,y2]=pt(70);s+=`<path d="M${cx} ${cy} L${f(x1)} ${f(y1)} A${r} ${r} 0 0 0 ${f(x2)} ${f(y2)} Z" fill="${PINK}" stroke="${c}" stroke-width="4"/>`;lab+=t(f(cx+70*Math.cos(rad(40))),f(cy-70*Math.sin(rad(40))+6),l,{fill:c,fs:18,fw:800})}
  if(p==='centre'){lab+=P.lab(cx,cy,400,250,l,{fill:c,fs:18,fw:800})}}
 s+=`<circle cx="${cx}" cy="${cy}" r="5" fill="${INK}"/>`+lab;
 return W(520,310,s,{kind:'circleQ',alt:'circle',src:'Parts of a circle (centre, radius, diameter, chord, arc, sector, circumference)'})});

/* regular polygon with one inside angle marked ? (true shape) */
P.reg('polyAngle',o=>{const n=o.n,cx=260,cy=165,R=125,rot=-90-(n%2?0:180/n);const pts=[...Array(n)].map((_,i)=>[cx+R*Math.cos(rad(rot+i*360/n)),cy+R*Math.sin(rad(rot+i*360/n))]);
 let s=`<path d="M${pts.map(p=>p.map(f).join(' ')).join('L')}Z" fill="${FILL}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
 const lo=pts.reduce((b,p,i)=>p[1]>pts[b][1]+0.5||(Math.abs(p[1]-pts[b][1])<0.5&&p[0]<pts[b][0])?i:b,0);s+=vArc(pts[lo],pts[(lo+1)%n],pts[(lo+n-1)%n],30,BL)+vLab(pts[lo],pts[(lo+1)%n],pts[(lo+n-1)%n],52,'?',BL,20);
 return W(520,320,s,{kind:'polyAngle',alt:'regular polygon',src:'Regular polygon: all sides and all angles equal, drawn exactly'})});
/* arc inside angle at vertex V between points A and B (interior < 180) */
function vArc(V,A,B,r,c){const a1=Math.atan2(A[1]-V[1],A[0]-V[0]),a2=Math.atan2(B[1]-V[1],B[0]-V[0]);let d=a2-a1;while(d<=-Math.PI)d+=2*Math.PI;while(d>Math.PI)d-=2*Math.PI;
 const x1=V[0]+r*Math.cos(a1),y1=V[1]+r*Math.sin(a1),x2=V[0]+r*Math.cos(a2),y2=V[1]+r*Math.sin(a2);return `<path d="M${f(x1)} ${f(y1)} A${r} ${r} 0 0 ${d>0?1:0} ${f(x2)} ${f(y2)}" fill="none" stroke="${c}" stroke-width="2.5"/>`}
function vLab(V,A,B,r,s,c,fs=16){const a1=Math.atan2(A[1]-V[1],A[0]-V[0]),a2=Math.atan2(B[1]-V[1],B[0]-V[0]);let d=a2-a1;while(d<=-Math.PI)d+=2*Math.PI;while(d>Math.PI)d-=2*Math.PI;const m=a1+d/2;
 return t(f(V[0]+r*Math.cos(m)),f(V[1]+r*Math.sin(m)+5),s,{fs,fw:800,fill:c})}
/* quadrilateral with three given inside angles and the fourth asked. Angles are true. */
P.reg('quadAngles',o=>{const [A,B,C]=o.abc,D=360-A-B-C;if(D<=0||D>=180||A>=180||B>=180||C>=180)return '';
 const dirs=[0,180-B,360-B-C,540-B-C-D].map(rad);/* P0 (angle A) -> P1 (B) -> P2 (C) -> P3 (D) -> P0, turning anticlockwise (y up) */
 let best=null;for(const L0 of [1,1.2,0.9,1.4,0.8])for(const L1 of [0.8,1,0.7,1.2,0.6]){const ex=-(L0*Math.cos(dirs[0])+L1*Math.cos(dirs[1])),ey=-(L0*Math.sin(dirs[0])+L1*Math.sin(dirs[1]));
  const a=Math.cos(dirs[2]),b=Math.cos(dirs[3]),c=Math.sin(dirs[2]),d=Math.sin(dirs[3]),det=a*d-b*c;if(Math.abs(det)<1e-6)continue;const L2=(ex*d-b*ey)/det,L3=(a*ey-c*ex)/det;
  if(L2>0.35&&L3>0.35){const m=Math.max(L0,L1,L2,L3)/Math.min(L0,L1,L2,L3);if(!best||m<best.m)best={m,L:[L0,L1,L2,L3]}}}
 if(!best)return '';let x=0,y=0;const pts=[[0,0]];for(let i=0;i<3;i++){x+=best.L[i]*Math.cos(dirs[i]);y+=best.L[i]*Math.sin(dirs[i]);pts.push([x,y])}
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),sc=Math.min(380/(Math.max(...xs)-Math.min(...xs)),220/(Math.max(...ys)-Math.min(...ys)));
 const S=pts.map(([px,py])=>[260+(px-(Math.max(...xs)+Math.min(...xs))/2)*sc,160-(py-(Math.max(...ys)+Math.min(...ys))/2)*sc]);
 let s=`<path d="M${S.map(p=>p.map(f).join(' ')).join('L')}Z" fill="${FILL}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;const ang=[A,B,C,D];
 for(let i=0;i<4;i++){const V=S[i],nx=S[(i+1)%4],pv=S[(i+3)%4],c=i===3?BL:RED;s+=vArc(V,nx,pv,26,c)+vLab(V,nx,pv,i===3?50:54,i===3?'?':ang[i]+'°',c,i===3?20:15)}
 return W(520,320,s,{kind:'quadAngles',alt:'quadrilateral',src:'Quadrilateral constructed from its angles (angles sum to 360°)'})});

/* protractor, 1° graduations, outer scale 0 at right, inner scale 0 at left, with the angle drawn exactly */
P.reg('protractor',o=>{const a=o.deg,cx=260,cy=250,R=210;let s=`<path d="M${cx-R} ${cy} A${R} ${R} 0 0 1 ${cx+R} ${cy} Z" fill="#eef5ff" fill-opacity=".85" stroke="${INK}" stroke-width="2.5"/>`;
 for(let k=0;k<=180;k++){const q=rad(k),l=k%10===0?18:k%5===0?12:7;s+=`<line x1="${f(cx+R*Math.cos(q))}" y1="${f(cy-R*Math.sin(q))}" x2="${f(cx+(R-l)*Math.cos(q))}" y2="${f(cy-(R-l)*Math.sin(q))}" stroke="${INK}" stroke-width="${k%10?1:1.8}"/>`;
  if(k%10===0){s+=t(f(cx+(R-32)*Math.cos(q)),f(cy-(R-32)*Math.sin(q)+5),String(k),{fs:13,fw:700,halo:false});s+=t(f(cx+(R-56)*Math.cos(q)),f(cy-(R-56)*Math.sin(q)+4),String(180-k),{fs:11,fw:500,fill:'#6b6480',halo:false})}}
 s+=`<line x1="${cx-R}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="${INK}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>`;
 s+=`<line x1="${cx}" y1="${cy}" x2="${cx+R+20}" y2="${cy}" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${f(cx+(R+20)*Math.cos(rad(a)))}" y2="${f(cy-(R+20)*Math.sin(rad(a)))}" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>`;
 s+=`<path d="M${cx+40} ${cy} A40 40 0 0 0 ${f(cx+40*Math.cos(rad(a)))} ${f(cy-40*Math.sin(rad(a)))}" fill="none" stroke="${RED}" stroke-width="2.5"/>`;
 return W(520,280,s,{kind:'protractor',alt:'protractor measuring an angle',src:'Standard 180° protractor: 1° marks, two scales'})});

/* pie chart, sectors drawn clockwise from 12 o'clock with exact angles. sectors: [[deg,colour,label]] mark: index of sector to mark its angle */
P.reg('pie',o=>{const cx=200,cy=165,r=130;let s='',a0=0;const pt=a=>[cx+r*Math.sin(rad(a)),cy-r*Math.cos(rad(a))];
 o.sectors.forEach(([d,c,l],i)=>{const [x0,y0]=pt(a0),[x1,y1]=pt(a0+d);s+=d>=360?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`:`<path d="M${cx} ${cy}L${f(x0)} ${f(y0)}A${r} ${r} 0 ${d>180?1:0} 1 ${f(x1)} ${f(y1)}Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const m=a0+d/2;if(l)s+=t(f(cx+r*0.62*Math.sin(rad(m))),f(cy-r*0.62*Math.cos(rad(m))+5),l,{fs:15,fw:800});
  if(o.mark===i){const rr=34,[ax,ay]=[cx+rr*Math.sin(rad(a0)),cy-rr*Math.cos(rad(a0))],[bx,by]=[cx+rr*Math.sin(rad(a0+d)),cy-rr*Math.cos(rad(a0+d))];s+=`<path d="M${f(ax)} ${f(ay)}A${rr} ${rr} 0 ${d>180?1:0} 1 ${f(bx)} ${f(by)}" fill="none" stroke="${INK}" stroke-width="2.5"/>`+t(f(cx+(rr+22)*Math.sin(rad(m))),f(cy-(rr+22)*Math.cos(rad(m))+5),d+'°',{fs:15,fw:800})}
  a0+=d});
 if(o.key)s+=t(430,40,o.key,{fs:15,fw:700});
 return W(520,330,s,{kind:'pie',alt:'pie chart',src:'Pie chart: sector angle = share of 360°, drawn exactly'})});

/* map scale: two places `cm` apart on a 1 cm grid with a scale bar */
P.reg('mapScale',o=>{const cm=o.cm,km=o.km,u=Math.min(46,400/cm),L=(520-cm*u)/2,y=110;let s='';
 for(let i=0;i<=cm;i++)s+=`<line x1="${f(L+i*u)}" y1="${y+40}" x2="${f(L+i*u)}" y2="${y+56}" stroke="${INK}" stroke-width="2"/>`+t(f(L+i*u),y+74,String(i),{fs:12});
 s+=`<rect x="${f(L-8)}" y="${y+40}" width="${f(cm*u+16)}" height="0.1" stroke="${INK}" stroke-width="2"/>`+t(f(L+cm*u+22),y+74,'cm',{fs:12,a:'start'});
 s+=`<line x1="${f(L)}" y1="${y}" x2="${f(L+cm*u)}" y2="${y}" stroke="${BL}" stroke-width="3" stroke-dasharray="8 5"/><circle cx="${f(L)}" cy="${y}" r="9" fill="${RED}" stroke="#fff" stroke-width="2"/><circle cx="${f(L+cm*u)}" cy="${y}" r="9" fill="${RED}" stroke="#fff" stroke-width="2"/>`+t(f(L),y-18,'town A',{fs:14})+t(f(L+cm*u),y-18,'town B',{fs:14})+t(f(L+cm*u/2),y-42,'? km',{fs:17,fw:800,fill:BL});
 s+=`<rect x="30" y="218" width="${u}" height="10" fill="${INK}"/>`+t(f(36+u),228,`1 cm on the map = ${km} km`,{fs:14,fw:700,a:'start'});
 return W(520,250,s,{kind:'mapScale',alt:'map with a scale',src:'Map scale: every centimetre on the map stands for the same real distance'})});

/* cuboid built from unit cubes, oblique projection, unit grid on the three visible faces */
P.reg('cubeStack',o=>{const [l,w,h]=o.lwh;const sc=Math.min(300/(l+w*0.5),210/(h+w*0.5)),u=sc,d=u*0.5;const x0=(520-(l*u+w*d))/2,y0=30+w*d;let s='';
 const front=(i,j)=>`<rect x="${f(x0+i*u)}" y="${f(y0+(h-1-j)*u)}" width="${f(u)}" height="${f(u)}" fill="#cfe3fb" stroke="${INK}" stroke-width="1.5"/>`;
 for(let i=0;i<l;i++)for(let j=0;j<h;j++)s+=front(i,j);
 for(let i=0;i<l;i++)for(let k=0;k<w;k++){const x=x0+i*u+k*d,y=y0-k*d;s+=`<path d="M${f(x)} ${f(y)}L${f(x+u)} ${f(y)}L${f(x+u+d)} ${f(y-d)}L${f(x+d)} ${f(y-d)}Z" fill="#e4effc" stroke="${INK}" stroke-width="1.5"/>`}
 for(let j=0;j<h;j++)for(let k=0;k<w;k++){const x=x0+l*u+k*d,y=y0+(h-1-j)*u-k*d;s+=`<path d="M${f(x)} ${f(y)}L${f(x+d)} ${f(y-d)}L${f(x+d)} ${f(y-d+u)}L${f(x)} ${f(y+u)}Z" fill="#b7d3f5" stroke="${INK}" stroke-width="1.5"/>`}
 s+=t(f(x0+l*u/2),f(y0+h*u+24),`${l} long`,{fs:15,fw:700})+t(f(x0-8),f(y0+h*u/2+5),`${h} high`,{fs:15,fw:700,a:'end'})+t(f(x0+l*u+w*d/2+12),f(y0+h*u-w*d/2+14),`${w} wide`,{fs:15,fw:700,a:'start'});
 return W(520,300,s,{kind:'cubeStack',alt:'cuboid made of cubes',src:'Cuboid of 1 cm cubes, drawn to the counts in the question'})});

/* thermometer scale (°C), every degree marked; v = liquid level (or null), marks: [[value,label,colour]] */
P.reg('thermo2',o=>{const lo=o.lo??-15,hi=o.hi??15;const Y=v=>285-(v-lo)/(hi-lo)*260,x=200;
 let s=`<rect x="${x-10}" y="14" width="20" height="282" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="304" r="18" fill="${o.v==null?'#fff':'#e53935'}" stroke="${INK}" stroke-width="2"/>`;
 if(o.v!=null)s+=`<rect x="${x-5}" y="${f(Y(o.v))}" width="10" height="${f(300-Y(o.v))}" fill="#e53935"/>`;
 for(let v=lo;v<=hi;v++){const big=v%5===0;s+=`<line x1="${x+10}" y1="${f(Y(v))}" x2="${x+(big?28:18)}" y2="${f(Y(v))}" stroke="${INK}" stroke-width="${big?2:1}"/>`;if(big)s+=t(x+34,f(Y(v)+5),v+'°C',{a:'start',fs:13,fw:v===0?800:600})}
 for(const [v,l,c] of o.marks||[])s+=`<path d="M${x-14} ${f(Y(v))} l-14 -8 v16z" fill="${c||BL}"/>`+t(x-34,f(Y(v)+5),l,{a:'end',fs:15,fw:700,fill:c||BL});
 return W(420,330,s,{kind:'thermo2',alt:'thermometer',src:'Celsius thermometer, 1 degree marks'})});

/* fraction bar with two coloured parts (a then b) out of d */
P.reg('fracBar',o=>{const d=o.d,[a,b]=o.ab,L=30,R=490,w=(R-L)/d;let s='';for(let i=0;i<d;i++)s+=`<rect x="${f(L+i*w)}" y="50" width="${f(w)}" height="70" fill="${i<a?'#8f7bff':i<a+b?'#f48fb1':'#fff6e6'}" stroke="${INK}" stroke-width="2.5"/>`;
 s+=t(f(L+a*w/2),150,`${a} ${o.name||''}`.trim(),{fs:15,fw:700,fill:'#5a3fd6'})+t(f(L+a*w+b*w/2),150,`${b} ${o.name||''}`.trim(),{fs:15,fw:700,fill:'#c2185b'});
 return W(520,170,s,{kind:'fracBar',alt:'fraction bar',src:'Fraction bar: equal parts'})});

/* parallelogram with base b and perpendicular height h, base edge truly b (figs-maths 'area' para draws the base too short) */
P.reg('para2',o=>{const b=o.b,h=o.h,u=o.u||'cm';const shF=0.35;const sc=Math.min(330/(b+h*shF),190/h),bw=b*sc,hh=h*sc,sh=h*shF*sc,x=(520-bw-sh)/2,y=40+(210-hh)/2;
 let s=`<path d="M${f(x)} ${f(y+hh)}L${f(x+bw)} ${f(y+hh)}L${f(x+bw+sh)} ${f(y)}L${f(x+sh)} ${f(y)}Z" fill="${FILL}" stroke="${INK}" stroke-width="3"/><line x1="${f(x+sh)}" y1="${f(y)}" x2="${f(x+sh)}" y2="${f(y+hh)}" stroke="${RED}" stroke-width="2.5" stroke-dasharray="6 4"/>`;
 s+=`<path d="M${f(x+sh)} ${f(y+hh-12)}h12v12" fill="none" stroke="${RED}" stroke-width="2"/>`+t(f(x+bw/2),f(y+hh+24),`base ${b} ${u}`,{fs:16,fw:700})+t(f(x+sh+8),f(y+hh/2),`height ${h} ${u}`,{fs:15,fw:700,a:'start',fill:RED});
 return W(520,300,s,{kind:'para2',alt:'parallelogram with base and height'})});
/* triangle from two angles A (left) and B (right), third asked; scaled to fit whatever the angles (figs-maths 'triAngles' runs off the canvas for wide obtuse angles) */
P.reg('tri2',o=>{const [A,B]=o.ab,C=180-A-B;if(C<=0)return '';const c=1,b=Math.sin(rad(B))/Math.sin(rad(C)),apx=b*Math.cos(rad(A)),apy=b*Math.sin(rad(A));
 const pts=[[0,0],[c,0],[apx,apy]],xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),mnx=Math.min(...xs),mxx=Math.max(...xs),sc=Math.min(400/(mxx-mnx),210/Math.max(...ys));
 const S=pts.map(([x,y])=>[260+(x-(mnx+mxx)/2)*sc,265-y*sc]);let s=`<path d="M${S.map(p=>p.map(f).join(' ')).join('L')}Z" fill="${FILL}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
 const ang=[A,B,C];for(let i=0;i<3;i++){const V=S[i],nx=S[(i+1)%3],pv=S[(i+2)%3],c2=i===2?BL:RED,small=ang[i]<35;s+=vArc(V,nx,pv,small?40:26,c2)+vLab(V,nx,pv,small?66:52,i===2?'?':ang[i]+'°',c2,i===2?20:15)}
 return W(520,290,s,{kind:'tri2',alt:'triangle',src:'Triangle constructed from its angles (angles sum to 180°)'})});
/* array of dots: r rows and c columns (multiplication in any order) */
P.reg('array',o=>{const r=o.r,c=o.c,g=Math.min(34,380/c,190/r),x0=(520-(c-1)*g)/2+20,y0=40;let s='';
 for(let i=0;i<r;i++)for(let j=0;j<c;j++)s+=`<circle cx="${f(x0+j*g)}" cy="${f(y0+i*g)}" r="${f(g*0.36)}" fill="#f48fb1" stroke="${INK}" stroke-width="1.5"/>`;
 s+=t(f(x0-g),f(y0+(r-1)*g/2+5),`${r} rows`,{fs:15,fw:700,a:'end'})+t(f(x0+(c-1)*g/2),f(y0+(r-1)*g+g*0.36+24),`${c} in each row`,{fs:15,fw:700});
 return W(520,f(y0+(r-1)*g+g*0.36+40),s,{kind:'array',alt:'array of dots',src:'Array: rows × columns, drawn dot for dot'})});
})();
