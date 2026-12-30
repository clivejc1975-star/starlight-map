
/* Draw With Me (art): step-by-step guided drawing from shapes, tracing is checked,
   then a tap-to-fill colouring reward on a clean copy of her picture, free drawing, and a gallery. */
(function(){
const K=LK,{pick,shuffle}=K;
const L={id:'draw',name:'Draw With Me',icon:'🎨',what:'Drawing and colouring',row:'art',
 covers:'Art KS1 (Y1 and Y2): line, shape, form, pattern, symmetry, colour',
 STEPS:[{id:'d1',name:'Magic lines',yr:'Year 1',y:1,skills:['lines']},{id:'d2',name:'Shape pictures',yr:'Year 1',y:1,skills:['shapes']},{id:'d3',name:'Animal friends',yr:'Year 2',y:2,skills:['animals']},{id:'d4',name:'Patterns and mirrors',yr:'Year 2',y:2,skills:['detail']}]};
const SKN={lines:'Lines and curves',shapes:'Shapes',animals:'Animals from shapes',detail:'Symmetry and pattern'};
/* drawing box is 640 x 440. Each step: [what to say, svg path] */
const circ=(cx,cy,r)=>`M${cx} ${cy-r}A${r} ${r} 0 1 1 ${cx-.1} ${cy-r}`;
const oval=(cx,cy,rx,ry)=>`M${cx} ${cy-ry}A${rx} ${ry} 0 1 1 ${cx-.1} ${cy-ry}`;
const LES={
 lines:[{n:'Rainbow',e:'🌈',s:[['A big curve for the top of the rainbow.','M110 330Q320 20 530 330'],['Another curve, just inside.','M160 330Q320 90 480 330'],['And a little one.','M210 330Q320 160 430 330']]},
  {n:'Rain',e:'🌧️',s:[['A fluffy cloud. Bump, bump, bump!','M150 170Q160 90 240 110Q290 40 360 100Q450 80 470 170Z'],['Rain drops. Straight down!','M220 220L210 290'],['Another one.','M310 220L300 290'],['And one more.','M400 220L390 290']]},
  {n:'Mountains',e:'⛰️',s:[['Zig, zag, zig, zag! Pointy mountains.','M70 360L170 160L260 300L350 110L450 300L560 180'],['A wavy river at the bottom.','M70 400Q140 370 210 400T350 400T490 400T600 400']]},
  {n:'Snail',e:'🐌',s:[['A spiral shell. Round and round, getting smaller.','M420 230A90 90 0 0 0 240 230A70 70 0 0 0 380 230A50 50 0 0 0 280 230A30 30 0 0 0 340 230A10 10 0 0 0 320 230'],['The snail\'s body along the bottom.','M150 330L500 330Q540 330 540 290'],['Two feelers.','M500 300L480 220M520 295L540 215']]}],
 shapes:[{n:'Sunshine',e:'☀️',s:[['A big circle for the sun.',circ(320,220,90)],['A sunbeam at the top.','M320 110L320 40'],['One at the bottom.','M320 330L320 400'],['One on the left.','M210 220L140 220'],['One on the right.','M430 220L500 220']]},
  {n:'House',e:'🏠',s:[['A big box shape for the house.','M200 200L440 200L440 400L200 400Z'],['A triangle for the roof.','M180 200L320 80L460 200'],['A door.','M290 400L290 310L350 310L350 400']]},
  {n:'Ice cream',e:'🍦',s:[['A triangle cone, pointing down.','M230 210L410 210L320 410Z'],['A round scoop on top.','M230 210Q230 90 320 90Q410 90 410 210']]},
  {n:'Balloon',e:'🎈',s:[['An oval for the balloon.',oval(320,170,90,115)],['A little knot.','M308 300L332 300L320 285Z'],['A wiggly string.','M320 300Q290 340 320 370T320 430']]}],
 animals:[{n:'Kitten',e:'🐱',s:[['A big circle for the head.',circ(320,250,120)],['A triangle ear.','M225 180L240 70L300 135'],['Another ear.','M340 135L400 70L415 180'],['Two eyes.','M270 225L270 245M370 225L370 245'],['A happy smile.','M280 300Q320 330 360 300']]},
  {n:'Fish',e:'🐟',s:[['An oval for the body.',oval(290,220,150,90)],['A triangle tail.','M440 220L540 150L540 290Z'],['A round eye.',circ(210,200,14)],['A smiley mouth.','M150 240Q170 250 185 238']]},
  {n:'Unicorn',e:'🦄',s:[['An oval head.',oval(300,260,110,90)],['A pointy horn.','M300 170L330 40L355 180'],['An ear.','M240 190L230 120L275 175'],['An eye.','M300 250L300 270'],['A curly mane.','M410 230Q470 200 440 270Q500 270 450 330']]},
  {n:'Owl',e:'🦉',s:[['A big oval body.',oval(320,240,130,170)],['Two big round eyes.',circ(270,190,38)+circ(370,190,38)],['A little beak.','M305 240L335 240L320 270Z'],['Two pointy ear tufts.','M220 110L240 60L270 95M370 95L400 60L420 110']]}],
 detail:[{n:'Butterfly',e:'🦋',s:[['A long body down the middle.','M320 110L320 350'],['A wing on the left.','M315 220Q180 50 140 170Q150 240 315 230'],['The same wing on the right, like a mirror.','M325 220Q460 50 500 170Q490 240 325 230'],['A lower wing on the left.','M315 240Q190 260 200 340Q260 370 315 260'],['And the mirror one on the right.','M325 240Q450 260 440 340Q380 370 325 260']]},
  {n:'Flower',e:'🌸',s:[['A circle in the middle.',circ(320,180,40)],['A petal on top.',oval(320,95,30,45)],['A petal on each side.',oval(235,180,45,30)+oval(405,180,45,30)],['A petal at the bottom.',oval(320,265,30,45)],['A long stem.','M320 310L320 420']]},
  {n:'Star',e:'⭐',s:[['A star, all in one line. Start at the green spot and follow the dots!','M320 70L365 190L490 190L390 265L430 390L320 315L210 390L250 265L150 190L275 190Z']]},
  {n:'Crown',e:'👑',s:[['The bottom of the crown.','M170 360L470 360'],['Zig zag points across the top.','M170 360L170 160L245 260L320 130L395 260L470 160L470 360'],['Round jewels.',circ(245,320,16)+circ(320,320,16)+circ(395,320,16)]]}]};
const PAL=['#ff5f7e','#ffa94d','#ffe066','#69db7c','#4dabf7','#b197fc','#ff8cc6','#8a5a36','#ffffff','#2a2160'];
const BRUSH={crayon:{w:9,a:.95,e:'🖍️'},paint:{w:18,a:.8,e:'🖌️'},glitter:{w:14,a:1,e:'✨'}};

/* ---------- helpers ---------- */
function sample(d,step=8){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width','0');s.setAttribute('height','0');s.style.position='absolute';document.body.appendChild(s);
 const pts=[];d.split(/(?=M)/).forEach(seg=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',seg);s.appendChild(p);const len=p.getTotalLength();for(let l=0;l<=len;l+=step){const q=p.getPointAtLength(l);pts.push([q.x,q.y])}});s.remove();return pts}
function judge(guide,strokes){const mine=strokes.flat();if(mine.length<2)return{ok:false,cov:0,stray:1};const near=(p,set,r)=>set.some(q=>(p[0]-q[0])**2+(p[1]-q[1])**2<=r*r);
 const len=a=>a.reduce((s,q,i)=>i?s+Math.hypot(q[0]-a[i-1][0],q[1]-a[i-1][1]):0,0);const ink=strokes.reduce((s,a)=>s+len(a),0);/* audit: a dense scribble passed 47/57 steps; cap the ink */
 const cov=guide.filter(g=>near(g,mine,30)).length/guide.length;const stray=mine.filter(m=>!near(m,guide,42)).length/mine.length;return{ok:cov>=.8&&stray<=.3&&ink<=2.5*len(guide)+150,cov,stray,ink}}

/* ---------- canvas with pointer drawing ---------- */
function canvasBox(host,{onStroke,brush,colour}){const W=640,Hh=440;const dpr=Math.min(2,window.devicePixelRatio||1);
 host.innerHTML=`<div class="dw-paper"><canvas class="dw-c" width="${W*dpr}" height="${Hh*dpr}"></canvas><svg class="dw-g" viewBox="0 0 ${W} ${Hh}"></svg></div>`;
 const c=K.$('canvas',host),g=K.$('svg',host),x=c.getContext('2d');x.scale(dpr,dpr);x.lineCap='round';x.lineJoin='round';
 const st={brush:brush||'crayon',colour:colour||'#ff5fa2',on:true,cur:null,strokes:[]};
 const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*Hh/r.height]};
 const dot=(a,b)=>{const B=BRUSH[st.brush];x.globalAlpha=B.a;x.strokeStyle=st.colour;x.lineWidth=B.w;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();
  if(st.brush==='glitter'){x.globalAlpha=1;for(let i=0;i<2;i++){x.fillStyle=pick(['#fff','#ffe48a','#ffd0e4']);x.fillRect(b[0]+(Math.random()-.5)*16,b[1]+(Math.random()-.5)*16,2.5,2.5)}}x.globalAlpha=1};
 c.addEventListener('pointerdown',e=>{if(!st.on||st.cur)return;e.preventDefault();st.pid=e.pointerId;c.setPointerCapture(e.pointerId);/* audit: one finger/pencil at a time; a palm or 2nd finger is ignored */const p=pos(e);st.cur=[p,[p[0]+.1,p[1]+.1]];dot(p,[p[0]+.1,p[1]+.1])});
 c.addEventListener('pointermove',e=>{if(!st.cur||e.pointerId!==st.pid)return;e.preventDefault();const p=pos(e),l=st.cur[st.cur.length-1];if((p[0]-l[0])**2+(p[1]-l[1])**2<4)return;dot(l,p);st.cur.push(p)});
 const up=e=>{if(!st.cur||e.pointerId!==st.pid)return;const s=st.cur;st.cur=null;st.strokes.push(s);onStroke&&onStroke(s)};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 return{c,g,x,st,W,H:Hh,clear(){x.clearRect(0,0,W,Hh);st.strokes=[]}}}

/* scanline flood fill for colouring */
function flood(cv,sx,sy,hex){const x=cv.getContext('2d');const w=cv.width,h=cv.height;const img=x.getImageData(0,0,w,h),d=img.data;const i0=(sy*w+sx)*4;const t=[d[i0],d[i0+1],d[i0+2],d[i0+3]];
 const r=parseInt(hex.slice(1,3),16),gg=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);if(Math.abs(t[0]-r)<4&&Math.abs(t[1]-gg)<4&&Math.abs(t[2]-b)<4)return;
 const same=i=>Math.abs(d[i]-t[0])+Math.abs(d[i+1]-t[1])+Math.abs(d[i+2]-t[2])+Math.abs(d[i+3]-t[3])<90;const stack=[[sx,sy]];let n=0;
 while(stack.length){let[px,py]=stack.pop();let i=(py*w+px)*4;while(py>=0&&same(i)){py--;i-=w*4}py++;i+=w*4;let L=false,R=false;
  while(py<h&&same(i)){d[i]=r;d[i+1]=gg;d[i+2]=b;d[i+3]=255;n++;if(px>0){if(same(i-4)){if(!L){stack.push([px-1,py]);L=true}}else L=false}if(px<w-1){if(same(i+4)){if(!R){stack.push([px+1,py]);R=true}}else R=false}py++;i+=w*4}}
 x.putImageData(img,0,0);return n}

/* ---------- screens ---------- */
const an=w=>(/^(?:[aeio]|u(?!ni))/i.test(w)?'an ':'a ')+w;
const css=`.dw-paper{position:relative;width:min(640px,62vw,calc((100vh - 340px)*1.4545));aspect-ratio:640/440;background:#fffdf6;border-radius:26px;box-shadow:0 8px 30px rgba(0,0,0,.45);overflow:hidden;touch-action:none}
.dw-c{position:absolute;inset:0;width:100%;height:100%;touch-action:none;z-index:2}.dw-g{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
.dw-g.top{z-index:3}
.dw-wrap{display:flex;gap:16px;align-items:center}
@media (orientation:portrait){.dw-wrap{flex-direction:column}.dw-paper{width:min(94vw,calc((100vh - 430px)*1.4545))}.dw-tools{flex-direction:row;flex-wrap:wrap;justify-content:center}.dw-pots{grid-template-columns:repeat(8,50px)}}/* audit: portrait iPad drew on a 508px card with half the screen empty */.dw-tools{display:flex;flex-direction:column;gap:10px}.dw-tools button{width:66px;height:66px;border-radius:18px;background:rgba(31,35,102,.92);border:3px solid #3d4299;font-size:32px;cursor:pointer}.dw-tools button.on{border-color:#ffe48a;box-shadow:0 0 14px rgba(255,220,120,.5)}
.dw-pots{display:grid;grid-template-columns:repeat(2,50px);gap:8px}.dw-pots button{width:50px;height:50px;border-radius:50%;border:4px solid #fff7e0;cursor:pointer}.dw-pots button.on{outline:5px solid #ffe48a;outline-offset:2px}
.dw-steps{display:flex;gap:8px;margin-bottom:8px}.dw-steps i{width:40px;height:14px;border-radius:8px;background:#3d4299}.dw-steps i.on{background:#6ee7a8}.dw-steps i.now{background:#ff5fa2}
.dw-lessons{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:min(900px,100%);margin-top:10px}.dw-les{border-radius:22px;border:3px solid #3d4299;background:rgba(31,35,102,.92);padding:10px;font-size:56px;cursor:pointer;display:flex;flex-direction:column;align-items:center}.dw-les small{font:700 18px Fredoka;color:#ffe48a}.dw-les.lock{opacity:.4}
.dw-gal{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:16px}.dw-gal img{width:150px;border-radius:14px;border:3px solid #ffe48a;background:#fffdf6}
.dw-stamps{display:flex;gap:8px;margin-top:10px}.dw-stamps button{width:58px;height:58px;border-radius:16px;background:rgba(31,35,102,.92);border:3px solid #3d4299;font-size:30px}.dw-stamps button.on{border-color:#ffe48a}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const skillOfStep=i=>L.STEPS[i].skills[0];
/* pictures stay on this device only (kept out of the synced progress so it stays small) */
const GKEY='starlight-gallery';let GAL=null;
function gallery(){if(GAL)return GAL;try{GAL=JSON.parse(localStorage.getItem(GKEY))||[]}catch(e){GAL=[]}const S=K.st('draw');if(S.gal){GAL=S.gal.concat(GAL).slice(0,12);delete S.gal;galSave()}return GAL}
function galSave(){try{localStorage.setItem(GKEY,JSON.stringify(GAL))}catch(e){}}
L.open=app=>{const ci=K.curStep(L);
 app.innerHTML=`<div class="lk"><h2>🎨 Draw With Me</h2><p class="lede">Follow the dots to draw, then colour it in!</p>
 ${K.stepCards(L,id=>SKN[id])}<div class="lk-row" style="margin-top:14px"><button class="lk-pill" id="dwFree">✏️ Free drawing</button></div>
 ${gallery().length?`<div class="dw-gal">${gallery().map(s=>`<img src="${s}" alt="">`).join('')}</div>`:''}</div>`;
 K.$$('.lk-step',app).forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(!K.stepOpen(L,i)){H.say('Finish the one before first!');return}lessons(app,i)});
 K.$('#dwFree').onclick=()=>free(app);H.say('Welcome to Draw With Me! Pick what to draw.')};
function lessons(app,si){const sk=skillOfStep(si);app.innerHTML=`<div class="lk"><h2>${L.STEPS[si].name}</h2><p class="lede">What shall we draw?</p><div class="dw-lessons">${LES[sk].map((l,i)=>`<button class="dw-les" data-i="${i}">${l.e}<small>${l.n}</small></button>`).join('')}</div><div class="lk-row" style="margin-top:14px"><button class="lk-pill" id="dwBk">↩ Back</button></div></div>`;
 K.$('#dwBk').onclick=()=>L.open(app);K.$$('.dw-les',app).forEach(b=>b.onclick=()=>guided(app,si,LES[sk][+b.dataset.i]))}

/* guided drawing: one shape at a time, checked */
function guided(app,si,les){const sk=skillOfStep(si);let k=0,first=true,tries=0;
 app.innerHTML=`<div class="lk">${K.topbar()}<div class="dw-steps" id="dwS"></div><p class="lk-q" id="dwQ"></p><div class="dw-wrap"><div id="dwBox"></div><div class="dw-tools"><button id="dwUndo" aria-label="Try again">↺</button></div></div></div>`;
 const B=canvasBox(K.$('#dwBox'),{onStroke:()=>check()});let line='';K.wireTop(()=>lessons(app,si),()=>line);
 const pips=()=>K.$('#dwS').innerHTML=les.s.map((_,i)=>`<i class="${i<k?'on':i===k?'now':''}"></i>`).join('');
 let guide=[],mark=0;
 const show=()=>{pips();const[t,d]=les.s[k];line=t;K.$('#dwQ').textContent=t;H.say(t);guide=sample(d);window.__guide=guide;mark=B.st.strokes.length;first=true;tries=0;
  B.g.innerHTML=les.s.slice(0,k).map(s=>`<path d="${s[1]}" fill="none" stroke="#ff5fa2" stroke-width="0"/>`).join('')+`<path d="${d}" fill="none" stroke="#c8c3e8" stroke-width="7" stroke-dasharray="3 13" stroke-linecap="round"/>`+
   `<circle cx="${guide[0][0]}" cy="${guide[0][1]}" r="13" fill="#6ee7a8" stroke="#fff" stroke-width="3"/>`};
 const check=()=>{const mine=B.st.strokes.slice(mark);const r=judge(guide,mine);window.__judge=r;
  if(r.ok){if(K.checkDue(L.id,sk))K.recCheck(L.id,sk,first);else K.rec(L.id,sk,first);if(first)H.addStar(1);H.right();k++;
   if(k>=les.s.length){/* 29 Dec 2026: one finished drawing completes the tile */if(!K.skPassed(L.id,sk)){K.sk(L.id,sk).chk={due:K.today(),r:[],weak:1};H.save()}window.__guide=null;return colour(app,si,les)}H.say(pick(['Lovely!','Beautiful line!','Perfect!','Well done!'])).then(()=>{});setTimeout(show,700)}
  else if(mine.length>=3||(mine.length&&r.stray>.6)){first=false;tries++;redo(true)}};
 const redo=(auto)=>{/* wipe just this step's lines */const keep=B.st.strokes.slice(0,mark);B.clear();keep.forEach(s=>{B.st.strokes.push(s);for(let i=1;i<s.length;i++){B.x.strokeStyle='#ff5fa2';B.x.lineWidth=9;B.x.beginPath();B.x.moveTo(...s[i-1]);B.x.lineTo(...s[i]);B.x.stroke()}});
  if(auto)H.say('Let\'s try that one again. Follow the dots from the green spot.')};
 K.$('#dwUndo').onclick=()=>{first=false;redo(false)};
 show()}

/* the reward: tap-to-fill colouring of a clean copy of what she drew */
function colour(app,si,les){H.fanfare();const done=()=>K.$('#dwSave')&&K.$('#dwSave').click();
 app.innerHTML=`<div class="lk"><p class="lk-q">You drew ${an(les.n.toLowerCase())}! Now tap a colour, then tap your picture to colour it in.</p><div class="dw-wrap"><div class="dw-pots" id="dwP">${PAL.map((c,i)=>`<button style="background:${c}" data-c="${c}" class="${i===0?'on':''}"></button>`).join('')}</div><div id="dwBox"></div></div>
 <div class="lk-row" style="gap:20px;margin-top:8px"><div class="dw-stamps" id="dwT" style="margin:0">${['🎨','⭐','💖','🌸','🦋','✨'].map((s,i)=>`<button class="${i===0?'on':''}" data-s="${s}">${s}</button>`).join('')}</div>
 <button class="lk-big" id="dwSave">⭐ Finished!</button><button class="lk-pill" id="dwOwn">✏️ Now draw it on my own</button></div></div>`;
 const B=canvasBox(K.$('#dwBox'),{});B.st.on=false;const dpr=B.c.width/B.W;
 /* clean outline */B.x.lineWidth=7;B.x.strokeStyle='#2a2160';les.s.forEach(([,d])=>{d.split(/(?=M)/).forEach(seg=>B.x.stroke(new Path2D(seg)))});
 let col=PAL[0],tool='🎨';window.__colourTap=(px,py)=>tapAt(px,py);
 K.$$('#dwP button').forEach(b=>b.onclick=()=>{K.$$('#dwP button').forEach(x=>x.classList.remove('on'));b.classList.add('on');col=b.dataset.c;tool='🎨';K.$$('#dwT button').forEach(x=>x.classList.toggle('on',x.dataset.s==='🎨'))});
 K.$$('#dwT button').forEach(b=>b.onclick=()=>{K.$$('#dwT button').forEach(x=>x.classList.remove('on'));b.classList.add('on');tool=b.dataset.s});
 const tapAt=(px,py)=>{if(tool==='🎨'){const n=flood(B.c,Math.round(px*dpr),Math.round(py*dpr),col);if(n)H.right&&tone()}else{B.x.font='44px serif';B.x.textAlign='center';B.x.textBaseline='middle';B.x.fillText(tool,px,py)}};
 const tone=()=>{};
 B.c.addEventListener('pointerdown',e=>{const r=B.c.getBoundingClientRect();tapAt((e.clientX-r.left)*B.W/r.width,(e.clientY-r.top)*B.H/r.height)});
 K.$('#dwSave').onclick=()=>{save(B.c);H.say('What a beautiful picture! It\'s in your gallery now.');L.open(app)};
 K.$('#dwOwn').onclick=()=>{save(B.c);free(app,les)};
 H.say(`You drew ${an(les.n.toLowerCase())}! Now colour it in.`)}
function save(cv){const t=document.createElement('canvas');t.width=240;t.height=165;const x=t.getContext('2d');x.fillStyle='#fffdf6';x.fillRect(0,0,240,165);x.drawImage(cv,0,0,240,165);const g=gallery();g.unshift(t.toDataURL('image/jpeg',.7));g.splice(12);galSave()}

/* free drawing, with brushes and the fill bucket */
function free(app,les){app.innerHTML=`<div class="lk"><p class="lk-q">${les?`Draw your own ${les.n.toLowerCase()}! Look: ${les.e}`:'Draw anything you like!'}</p><div class="dw-wrap"><div class="dw-pots" id="dwP">${PAL.map((c,i)=>`<button style="background:${c}" data-c="${c}" class="${i===6?'on':''}"></button>`).join('')}</div><div id="dwBox"></div>
 <div class="dw-tools" id="dwB">${Object.entries(BRUSH).map(([k,b],i)=>`<button data-b="${k}" class="${i===0?'on':''}">${b.e}</button>`).join('')}<button data-b="fill">🪣</button><button id="dwClr">🧽</button></div></div>
 <div class="lk-row" style="margin-top:10px"><button class="lk-big" id="dwSave">⭐ Finished!</button><button class="lk-pill" id="dwBk">↩ Back</button></div></div>`;
 const B=canvasBox(K.$('#dwBox'),{brush:'crayon',colour:PAL[6]});const dpr=B.c.width/B.W;let fill=false;
 K.$$('#dwP button').forEach(b=>b.onclick=()=>{K.$$('#dwP button').forEach(x=>x.classList.remove('on'));b.classList.add('on');B.st.colour=b.dataset.c});
 K.$$('#dwB [data-b]').forEach(b=>b.onclick=()=>{K.$$('#dwB [data-b]').forEach(x=>x.classList.remove('on'));b.classList.add('on');fill=b.dataset.b==='fill';B.st.on=!fill;if(!fill)B.st.brush=b.dataset.b});
 B.c.addEventListener('pointerdown',e=>{if(!fill)return;const r=B.c.getBoundingClientRect();flood(B.c,Math.round((e.clientX-r.left)*B.W/r.width*dpr),Math.round((e.clientY-r.top)*B.H/r.height*dpr),B.st.colour)});
 K.$('#dwClr').onclick=()=>B.clear();K.$('#dwSave').onclick=()=>{save(B.c);H.say('Lovely! It\'s in your gallery.');L.open(app)};K.$('#dwBk').onclick=()=>L.open(app);
 H.say(les?`Now draw your own ${les.n.toLowerCase()}!`:'Draw anything you like!')}

L.G={};L.SKN=id=>SKN[id];L.LES=LES;L.judge=judge;L.sample=sample;L.flood=flood;
L.demo=(app,id)=>{if(id==='home')return L.open(app);if(id==='free')return free(app);const[sk,i,mode]=id.split(':');const si=L.STEPS.findIndex(s=>s.skills[0]===sk);const les=LES[sk][+i||0];if(mode==='colour')return colour(app,si,les);guided(app,si,les)};
L.guided=guided;L.colour=colour;
K.register(L);K.feed(L);
})();

