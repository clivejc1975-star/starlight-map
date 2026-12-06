/* Maths diagrams for Year 3 to Year 6 geometry, measures and ratio. Drawn to the real numbers in the question:
   angles are true angles, shapes are in proportion, grids are real coordinate grids. */
(function(){
const P=PIC,t=P.t,W=(w,h,s,o)=>P.wrap(w,h,s,Object.assign({src:'Drawn exactly from the numbers in the question'},o));const INK='#2b2140',BL='#2563a8',FILL='#cfe3fb';
const rad=d=>d*Math.PI/180,f=v=>v.toFixed(1);
const arc=(cx,cy,r,a0,a1,c='#c0262d')=>{/* angles in degrees, measured anticlockwise from +x, screen y down */const x0=cx+r*Math.cos(rad(a0)),y0=cy-r*Math.sin(rad(a0)),x1=cx+r*Math.cos(rad(a1)),y1=cy-r*Math.sin(rad(a1));const big=((a1-a0+360)%360)>180?1:0;return `<path d="M${f(x0)} ${f(y0)} A${r} ${r} 0 ${big} 0 ${f(x1)} ${f(y1)}" fill="none" stroke="${c}" stroke-width="2.5"/>`};
const rightMark=(x,y,a,s=16)=>{const ux=Math.cos(rad(a)),uy=-Math.sin(rad(a)),vx=Math.cos(rad(a+90)),vy=-Math.sin(rad(a+90));return `<path d="M${f(x+ux*s)} ${f(y+uy*s)} L${f(x+ux*s+vx*s)} ${f(y+uy*s+vy*s)} L${f(x+vx*s)} ${f(y+vy*s)}" fill="none" stroke="#c0262d" stroke-width="2.5"/>`};
const ray=(x,y,a,L)=>`<line x1="${x}" y1="${y}" x2="${f(x+L*Math.cos(rad(a)))}" y2="${f(y-L*Math.sin(rad(a)))}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
const albl=(x,y,mid,r,s)=>t(f(x+r*Math.cos(rad(mid))),f(y-r*Math.sin(rad(mid))+5),s,{fs:16,fw:700,fill:'#c0262d'});

/* one angle of `deg` degrees (true size) */
P.reg('angle',o=>{const d=o.deg||60,x=o.reflex||d>180?260:120,y=d>180?160:230;let s=ray(x,y,0,200)+ray(x,y,d,200);
 s+=d===90?rightMark(x,y,0,22):arc(x,y,d>180?40:50,0,d);s+=o.label===false?'':albl(x,y,d/2,d>180?62:78,o.label||(d+'°'));
 return W(o.w||420,o.h||(d>180?320:270),s,{kind:'angle',alt:'an angle'})});
/* angles on a straight line (a + ? = 180) or around a point (a + b + ? = 360) */
P.reg('lineAngles',o=>{const a=o.a||70,cx=260,cy=200;let s=`<line x1="40" y1="${cy}" x2="480" y2="${cy}" stroke="${INK}" stroke-width="4"/>`+ray(cx,cy,180-a,180);
 s+=arc(cx,cy,46,180-a,180)+arc(cx,cy,34,0,180-a,'#2563a8')+albl(cx,cy,180-a/2,72,a+'°')+t(f(cx+58*Math.cos(rad((180-a)/2))),f(cy-58*Math.sin(rad((180-a)/2))+5),'?',{fs:20,fw:800,fill:'#2563a8'});
 return W(520,240,s,{kind:'lineAngles',alt:'angles on a straight line'})});
P.reg('pointAngles',o=>{const [a,b]=o.ab||[100,120],cx=260,cy=170;let s=ray(cx,cy,0,140)+ray(cx,cy,a,140)+ray(cx,cy,a+b,140);
 s+=arc(cx,cy,40,0,a)+albl(cx,cy,a/2,64,a+'°')+arc(cx,cy,48,a,a+b,'#1d6b3a')+t(f(cx+74*Math.cos(rad(a+b/2))),f(cy-74*Math.sin(rad(a+b/2))+5),b+'°',{fs:16,fw:700,fill:'#1d6b3a'})+arc(cx,cy,32,a+b,360,'#2563a8')+t(f(cx+56*Math.cos(rad((a+b+360)/2))),f(cy-56*Math.sin(rad((a+b+360)/2))+5),'?',{fs:20,fw:800,fill:'#2563a8'});
 return W(520,340,s,{kind:'pointAngles',alt:'angles around a point'})});
/* vertically opposite: two straight lines crossing at a true angle */
P.reg('cross',o=>{const a=o.a||50,cx=260,cy=160,L=170;let s=`<line x1="${cx-L}" y1="${cy}" x2="${cx+L}" y2="${cy}" stroke="${INK}" stroke-width="4"/><line x1="${f(cx-L*Math.cos(rad(a)))}" y1="${f(cy+L*Math.sin(rad(a)))}" x2="${f(cx+L*Math.cos(rad(a)))}" y2="${f(cy-L*Math.sin(rad(a)))}" stroke="${INK}" stroke-width="4"/>`;
 s+=arc(cx,cy,42,0,a)+albl(cx,cy,a/2,66,a+'°');const q=o.ask==='opp'?[180,180+a]:[a,180];s+=arc(cx,cy,34,q[0],q[1],'#2563a8')+t(f(cx+58*Math.cos(rad((q[0]+q[1])/2))),f(cy-58*Math.sin(rad((q[0]+q[1])/2))+5),'?',{fs:20,fw:800,fill:'#2563a8'});
 return W(520,320,s,{kind:'cross',alt:'two crossing lines'})});
/* triangle with two given angles at the base, drawn exactly */
P.reg('triAngles',o=>{const [A,B]=o.ab||[60,60],C=180-A-B;const base=300;/* apex from base angles */const ta=Math.tan(rad(A)),tb=Math.tan(rad(B));const xa=base*tb/(ta+tb),h=xa*ta;
 const mn=Math.min(0,xa),mx=Math.max(base,xa);const sc=Math.min(1,200/h,400/(mx-mn));const bx=(520-(mx-mn)*sc)/2-mn*sc,by=250;const X=[bx,by],Y=[bx+base*sc,by],Z=[bx+xa*sc,by-h*sc];
 let s=`<path d="M${f(X[0])} ${f(X[1])}L${f(Y[0])} ${f(Y[1])}L${f(Z[0])} ${f(Z[1])}Z" fill="${FILL}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
 const angZ=Math.atan2(-(X[1]-Z[1]),X[0]-Z[0])*180/Math.PI,angZ2=Math.atan2(-(Y[1]-Z[1]),Y[0]-Z[0])*180/Math.PI;
 s+=arc(X[0],X[1],34,0,A)+albl(X[0],X[1],A/2,56,A+'°')+arc(Y[0],Y[1],34,180-B,180)+albl(Y[0],Y[1],180-B/2,56,B+'°');
 s+=arc(Z[0],Z[1],28,Math.min((angZ+360)%360,(angZ2+360)%360),Math.max((angZ+360)%360,(angZ2+360)%360),'#2563a8')+t(f(Z[0]),f(Z[1]+(C>60?48:60)),'?',{fs:20,fw:800,fill:'#2563a8'});
 return W(520,280,s,{kind:'triAngles',alt:'triangle'})});

/* named 2D shapes, drawn to their definitions */
const SH={'equilateral triangle':[[0,-1],[0.866,0.5],[-0.866,0.5]],'isosceles triangle':[[0,-1.1],[0.55,0.6],[-0.55,0.6]],'scalene triangle':[[-0.2,-0.9],[1.0,0.6],[-0.8,0.45]],'right-angled triangle':[[-0.7,-0.9],[-0.7,0.6],[0.9,0.6]],
 square:[[-0.7,-0.7],[0.7,-0.7],[0.7,0.7],[-0.7,0.7]],rectangle:[[-1.0,-0.55],[1.0,-0.55],[1.0,0.55],[-1.0,0.55]],rhombus:[[0,-0.95],[0.6,0],[0,0.95],[-0.6,0]],trapezium:[[-0.5,-0.55],[0.5,-0.55],[1.0,0.55],[-1.0,0.55]],
 parallelogram:[[-0.6,-0.55],[1.0,-0.55],[0.6,0.55],[-1.0,0.55]],kite:[[0,-0.95],[0.55,-0.3],[0,0.95],[-0.55,-0.3]]};
const reg=n=>[...Array(n)].map((_,i)=>[Math.cos(rad(-90+i*360/n)),Math.sin(rad(-90+i*360/n))]);
SH['regular pentagon']=reg(5);SH['regular hexagon']=reg(6);SH['regular octagon']=reg(8);SH['hexagon (regular)']=reg(6);
SH['irregular pentagon']=[[0,-1],[0.9,-0.4],[0.6,0.8],[-0.4,0.7],[-0.95,-0.2]];
P.reg('shape',o=>{const n=o.name;let s='';const sc=110,cx=260,cy=150;
 if(n==='circle')s=`<circle cx="${cx}" cy="${cy}" r="${sc}" fill="${FILL}" stroke="${INK}" stroke-width="3.5"/>`;
 else{const pts=SH[n];if(!pts)return '';s=`<path d="M${pts.map(([x,y])=>f(cx+x*sc)+' '+f(cy+y*sc)).join('L')}Z" fill="${FILL}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
  if(n==='right-angled triangle')s+=rightMark(cx-0.7*sc,cy+0.6*sc,0,18);if(n==='square'||n==='rectangle')[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(()=>{});}
 return W(520,300,s,{kind:'shape',alt:n})});

/* nets of 3D shapes, drawn correctly (each folds into the named solid) */
P.reg('net',o=>{const k=o.solid;const u=46;let s='';const sq=(x,y,w=u,h=u)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/>`;
 const poly=(pts)=>`<path d="M${pts.map(p=>p.map(f).join(' ')).join('L')}Z" fill="${FILL}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
 const tri=(x1,y1,x2,y2,out=1,tall=0.866)=>{const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L*out,ny=dx/L*out,h=L*tall;return poly([[x1,y1],[x2,y2],[mx+nx*h,my+ny*h]])};
 const ngon=(cx,cy,n,r,rot=0)=>[...Array(n)].map((_,i)=>[cx+r*Math.cos(rad(rot+i*360/n)),cy+r*Math.sin(rad(rot+i*360/n))]);
 const X=150,Y=60;
 if(k==='cube'){s+=sq(X+u,Y)+sq(X,Y+u)+sq(X+u,Y+u)+sq(X+2*u,Y+u)+sq(X+3*u,Y+u)+sq(X+u,Y+2*u)}
 else if(k==='cuboid'){const a=60,b=34;s+=sq(X+b,Y-6,a,b)+sq(X,Y+b-6,b,80)+sq(X+b,Y+b-6,a,80)+sq(X+b+a,Y+b-6,b,80)+sq(X+2*b+a,Y+b-6,a,80)+sq(X+b,Y+b+74,a,b)}
 else if(k==='triangular prism'){const x=140,y=110,w=70,h=80;s+=sq(x,y,w,h)+sq(x+w,y,w,h)+sq(x+2*w,y,w,h)+tri(x+w,y,x+2*w,y,-1).replace('M','M')+tri(x+w,y+h,x+2*w,y+h,1)}
 else if(k==='square-based pyramid'){const x=210,y=110,a=80;s+=sq(x,y,a,a)+tri(x,y,x+a,y,-1)+tri(x+a,y,x+a,y+a,-1)+tri(x+a,y+a,x,y+a,-1)+tri(x,y+a,x,y,-1)}
 else if(k==='tetrahedron'){const a=110,x=205,y=230;s+=poly([[x,y],[x+a,y],[x+a/2,y-a*0.866]])+tri(x,y,x+a,y,1)+tri(x+a,y,x+a/2,y-a*0.866,1)+tri(x+a/2,y-a*0.866,x,y,1)}
 else if(k==='octahedron'){/* octahedron = triangular antiprism: band of 6 triangles + top face + bottom face */const a=66,h=a*0.866,x0=130,y0=200;
  for(let i=0;i<6;i++){const x=x0+i*a/2;s+=i%2===0?poly([[x,y0],[x+a,y0],[x+a/2,y0-h]]):poly([[x,y0-h],[x+a,y0-h],[x+a/2,y0]])}
  s+=poly([[x0+a/2,y0-h],[x0+1.5*a,y0-h],[x0+a,y0-2*h]])+poly([[x0+2*a,y0],[x0+3*a,y0],[x0+2.5*a,y0+h]])}
 else if(k==='cylinder'){s+=sq(135,110,251,90)+`<circle cx="200" cy="${110-40}" r="40" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/><circle cx="300" cy="${200+40}" r="40" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/>`}
 else if(k==='cone'){const cx=200,cy=40,R=150,ang=120;s+=`<path d="M${cx} ${cy} L${f(cx+R*Math.cos(rad(90-ang/2)))} ${f(cy+R*Math.sin(rad(90-ang/2)))} A${R} ${R} 0 0 1 ${f(cx+R*Math.cos(rad(90+ang/2)))} ${f(cy+R*Math.sin(rad(90+ang/2)))}Z" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy+R+R*ang/360}" r="${R*ang/360}" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/>`}
 else if(/prism/.test(k)){const n=k.startsWith('hex')?6:5;const w=44,h=90,x=520/2-n*w/2,y=120;for(let i=0;i<n;i++)s+=sq(x+i*w,y,w,h);const r=w/(2*Math.sin(Math.PI/n)),ap=w/(2*Math.tan(Math.PI/n));s+=poly(ngon(x+w*1.5,y-ap,n,r,90+180/n))+poly(ngon(x+w*(n-1.5),y+h+ap,n,r,-90+180/n))}
 else if(/based pyramid/.test(k)){const n=k.startsWith('hex')?6:5;const a=56,cx=260,cy=160,r=a/(2*Math.sin(Math.PI/n));const pts=ngon(cx,cy,n,r,-90);s+=poly(pts);for(let i=0;i<n;i++){const [x1,y1]=pts[i],[x2,y2]=pts[(i+1)%n];s+=tri(x1,y1,x2,y2,-1,n===6?1.3:0.866)}}
 return W(520,320,s,{kind:'net',alt:'net of a 3D shape',src:'Standard nets of 3D shapes'})});

/* coordinate grid (first quadrant or four quadrants) with points, translation arrow, reflection axis */
P.reg('grid',o=>{const four=!!o.four,n=o.n||(four?8:10),u=four?16:26,ox=four?260:60,oy=four?170:290;let s='';
 const X=x=>ox+x*u,Y=y=>oy-y*u;const lo=four?-n:0;
 for(let i=lo;i<=n;i++){s+=`<line x1="${X(i)}" y1="${Y(lo)}" x2="${X(i)}" y2="${Y(n)}" stroke="#d8cfb8"/><line x1="${X(lo)}" y1="${Y(i)}" x2="${X(n)}" y2="${Y(i)}" stroke="#d8cfb8"/>`;if(i%(four?2:1)===0&&i!==0)s+=t(X(i),oy+16,String(i),{fs:11})+t(ox-8,Y(i)+4,String(i),{fs:11,a:'end'})}
 s+=`<line x1="${X(lo)}" y1="${oy}" x2="${X(n)+8}" y2="${oy}" stroke="${INK}" stroke-width="2.5"/><line x1="${ox}" y1="${Y(lo)}" x2="${ox}" y2="${Y(n)-8}" stroke="${INK}" stroke-width="2.5"/>`+t(X(n)+16,oy+5,'x',{fs:14,it:true})+t(ox,Y(n)-14,'y',{fs:14,it:true})+t(ox-8,oy+16,'0',{fs:11,a:'end'});
 if(o.mirror==='y')s+=`<line x1="${ox}" y1="${Y(lo)}" x2="${ox}" y2="${Y(n)}" stroke="#c0262d" stroke-width="3" stroke-dasharray="7 4"/>`;
 if(o.mirror==='x')s+=`<line x1="${X(lo)}" y1="${oy}" x2="${X(n)}" y2="${oy}" stroke="#c0262d" stroke-width="3" stroke-dasharray="7 4"/>`;
 for(const [x,y,l] of o.pts||[])s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="#c0262d" stroke="#fff" stroke-width="2"/>`+(l?t(X(x)+10,Y(y)-8,l,{a:'start',fs:14}):'');
 if(o.move){const [x,y,dx,dy]=o.move;s+=P.arrow(X(x),Y(y),X(x+dx),Y(y),{c:BL,w:3,dash:'6 4'})+P.arrow(X(x+dx),Y(y),X(x+dx),Y(y+dy),{c:BL,w:3,dash:'6 4'})}
 const Wd=four?520:340;return W(Wd,four?320:320,s,{kind:'grid',alt:'coordinate grid'})});

/* circle parts */
P.reg('circle',o=>{const cx=200,cy=160,r=120,hl=o.hl||'radius';let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${FILL}" stroke="${hl==='circumference'?'#c0262d':INK}" stroke-width="${hl==='circumference'?5:3}"/><circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>`;
 if(hl==='diameter')s+=`<line x1="${cx-r}" y1="${cy}" x2="${cx+r}" y2="${cy}" stroke="#c0262d" stroke-width="4"/>`+t(cx,cy-12,o.label||'diameter',{fs:16,fw:700,fill:'#c0262d'});
 else s+=`<line x1="${cx}" y1="${cy}" x2="${f(cx+r*Math.cos(rad(-35)))}" y2="${f(cy+r*Math.sin(rad(-35)))}" stroke="#c0262d" stroke-width="4"/>`+t(cx+52,cy-40,o.label||'radius',{fs:16,fw:700,fill:'#c0262d'});
 s+=P.lab(cx,cy,360,250,'centre')+t(400,40,hl==='circumference'?'circumference: the distance all the way round':'diameter = 2 × radius',{fs:13});
 return W(520,300,s,{kind:'circle',alt:'parts of a circle'})});

/* rectangle / triangle / parallelogram / composite with dimensions, in proportion */
P.reg('area',o=>{const ty=o.type||'rect',b=o.b||6,h=o.h||4,u=o.u||'cm';const sc=Math.min(340/b,200/h),bw=b*sc,hh=h*sc,x=(520-bw)/2,y=40+(220-hh)/2;let s='';
 if(ty==='rect')s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(bw)}" height="${f(hh)}" fill="${FILL}" stroke="${INK}" stroke-width="3"/>`+t(f(x+bw/2),f(y+hh+24),`${b} ${u}`,{fs:16,fw:700})+t(f(x+bw+8),f(y+hh/2+5),`${h} ${u}`,{fs:16,fw:700,a:'start'});
 if(ty==='tri'){const ax=x+bw*0.35;s+=`<path d="M${f(x)} ${f(y+hh)}L${f(x+bw)} ${f(y+hh)}L${f(ax)} ${f(y)}Z" fill="${FILL}" stroke="${INK}" stroke-width="3"/><line x1="${f(ax)}" y1="${f(y)}" x2="${f(ax)}" y2="${f(y+hh)}" stroke="#c0262d" stroke-width="2.5" stroke-dasharray="6 4"/>`+rightMark(ax,y+hh,0,12)+t(f(x+bw/2),f(y+hh+24),`base ${b} ${u}`,{fs:16,fw:700})+t(f(ax+8),f(y+hh/2),`height ${h} ${u}`,{fs:15,fw:700,a:'start',fill:'#c0262d'})}
 if(ty==='para'){const k=Math.min(1,280/bw),bw2=bw*k,H=hh*k,sh=Math.min(bw2*0.25,60),X=(520-bw2-sh)/2,Y=40+(220-H)/2;s+=`<path d="M${f(X)} ${f(Y+H)}L${f(X+bw2)} ${f(Y+H)}L${f(X+bw2+sh)} ${f(Y)}L${f(X+sh)} ${f(Y)}Z" fill="${FILL}" stroke="${INK}" stroke-width="3"/><line x1="${f(X+sh)}" y1="${f(Y)}" x2="${f(X+sh)}" y2="${f(Y+H)}" stroke="#c0262d" stroke-width="2.5" stroke-dasharray="6 4"/>`+rightMark(X+sh,Y+H,0,12)+t(f(X+bw2/2),f(Y+H+24),`base ${b} ${u}`,{fs:16,fw:700})+t(f(X+sh+8),f(Y+H/2),`height ${h} ${u}`,{fs:15,fw:700,a:'start',fill:'#c0262d'})}
 return W(520,300,s,{kind:'area',alt:'shape with measurements'})});
/* cuboid in cabinet projection, edges labelled */
P.reg('cuboid',o=>{const [l,w,h]=o.lwh||[5,3,2],u=o.u||'cm';const sc=Math.min(260/(l+w*0.5),200/(h+w*0.5)),L=l*sc,H=h*sc,D=w*sc*0.5;const x=(520-L-D)/2,y=40+D;
 let s=`<path d="M${f(x)} ${f(y)}L${f(x+L)} ${f(y)}L${f(x+L)} ${f(y+H)}L${f(x)} ${f(y+H)}Z" fill="${FILL}" stroke="${INK}" stroke-width="3"/><path d="M${f(x)} ${f(y)}L${f(x+D)} ${f(y-D)}L${f(x+L+D)} ${f(y-D)}L${f(x+L)} ${f(y)}Z" fill="#e4effc" stroke="${INK}" stroke-width="3"/><path d="M${f(x+L)} ${f(y)}L${f(x+L+D)} ${f(y-D)}L${f(x+L+D)} ${f(y+H-D)}L${f(x+L)} ${f(y+H)}Z" fill="#b7d3f5" stroke="${INK}" stroke-width="3"/>`;
 s+=t(f(x+L/2),f(y+H+24),`${l} ${u}`,{fs:16,fw:700})+t(f(x+L+D/2+10),f(y+H-D/2+18),`${w} ${u}`,{fs:16,fw:700,a:'start'})+t(f(x-8),f(y+H/2+5),`${h} ${u}`,{fs:16,fw:700,a:'end'});
 return W(520,310,s,{kind:'cuboid',alt:'cuboid'})});
/* ratio bar model */
P.reg('barModel',o=>{const [a,b]=o.ab||[2,3];const names=o.names||['red','blue'],cols=['#e56b6f','#6a9be0'];const n=a+b,u=Math.min(60,400/n),x0=110+(400-n*u)/2;let x=x0,s='';
 [[a,0],[b,1]].forEach(([k,i])=>{for(let j=0;j<k;j++){s+=`<rect x="${f(x)}" y="${80+i*70}" width="${f(u)}" height="44" fill="${cols[i]}" stroke="${INK}" stroke-width="2"/>`;x+=u}x=x0;s+=t(f(x-10),f(108+i*70),names[i],{fs:15,fw:700,a:'end'})});
 s+=t(260,50,`${a} : ${b}`,{fs:20,fw:800})+t(260,230,o.note||'each box is the same amount',{fs:13});
 return W(520,250,s,{kind:'barModel',alt:'bar model for a ratio'})});
/* scale factor: original and enlarged rectangles */
P.reg('enlarge',o=>{const [w,h,k]=o.whk||[3,2,2];const sc=Math.min(240/(w*k),180/(h*k));let s=`<rect x="30" y="${260-h*sc}" width="${w*sc}" height="${h*sc}" fill="${FILL}" stroke="${INK}" stroke-width="3"/>`+t(30+w*sc/2,280,`${w} cm`,{fs:14})+t(36+w*sc,256-h*sc/2,`${h} cm`,{fs:14,a:'start'});
 s+=`<rect x="${100+w*sc}" y="${260-h*k*sc}" width="${w*k*sc}" height="${h*k*sc}" fill="#e4effc" stroke="${INK}" stroke-width="3"/>`+t(100+w*sc+w*k*sc/2,280,'?',{fs:18,fw:800,fill:'#2563a8'})+t(100+w*sc+w*k*sc/2,250-h*k*sc,`× ${k}`,{fs:18,fw:800,fill:'#c0262d'});
 return W(520,300,s,{kind:'enlarge',alt:'enlargement'})});
/* vertical thermometer / number line for negative numbers */
P.reg('thermo',o=>{const [a,b]=o.ab||[-5,10];const lo=Math.min(-15,Math.floor(Math.min(a,b)/5)*5-5),hi=Math.max(15,Math.ceil(Math.max(a,b)/5)*5+5);const Y=v=>280-(v-lo)/(hi-lo)*250,x=200;
 let s=`<rect x="${x-10}" y="20" width="20" height="270" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="296" r="18" fill="#e53935" stroke="${INK}" stroke-width="2"/><rect x="${x-5}" y="${Y(Math.max(a,b))}" width="10" height="${290-Y(Math.max(a,b))}" fill="#e53935"/>`;
 for(let v=lo;v<=hi;v+=1){const big=v%5===0;s+=`<line x1="${x+10}" y1="${f(Y(v))}" x2="${x+(big?28:18)}" y2="${f(Y(v))}" stroke="${INK}" stroke-width="${big?2:1}"/>`;if(big)s+=t(x+34,f(Y(v)+5),v+'°C',{a:'start',fs:13,fw:v===0?800:600})}
 for(const [v,c,l] of [[a,'#2563a8',o.la||''],[b,'#c0262d',o.lb||'']])s+=`<path d="M${x-14} ${f(Y(v))} l-14 -8 v16z" fill="${c}"/>`+t(x-34,f(Y(v)+5),l||(v+'°C'),{a:'end',fs:14,fw:700,fill:c});
 return W(420,330,s,{kind:'thermo',alt:'thermometer'})});
})();
