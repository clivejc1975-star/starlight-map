/* ---------- tap to count (25 Dec 2026) ----------
   Her play log: she tapped every bunny to count, even for 17 + 1, and the pictures ignored her, while the lessons say
   "touch each one and count". Every picture of separate things that a question, hint or lesson asks her to count now
   answers her taps, the way that step's own lesson counts it (never by her age):
   - count all: each one lights up and says 1, 2, 3...  ("Add within 5", animals in a row, cubes, sides, squares...)
   - count on: a group she already knows lights up whole and says its number, then each other thing counts on from it
     (every later bunny sum starts from the bigger group; a full ten frame is 10; block sums start from the first number)
   - count in values: coins, tens, tally gates, rows of an array, pictures worth 2, 5 or 10
   - count back: "Take away within 10" and past ten: each duckling's empty ring says the next number down
   - share: one tap gives one to every group, and says the round (half, quarter, third, plates)
   A thing is never counted twice: tapped again it says its own number again. When all are counted and she has stopped for
   4 seconds, a tap starts afresh (not sooner: she taps along the row and must not wipe her count by going on).
   NOT countable, on purpose: "Quick look" (its aim is to see the number without counting), rulers, clocks, scales, jugs,
   number lines and bar charts (read, not counted), the "Find the coin" pictures (one of each coin, to name),
   solid shapes and box volumes (some parts are hidden),
   pictures inside answer buttons (a tap there is her answer), and fact pictures (planets, skeleton, music notes).
   A set: {u:[{els,v}], pre:[units lit together first], from, dir, label}. SETS are found from what is drawn, so the same code
   serves the question and its lesson card. Tests: tests/counttest.js. */
(function(root){
/* never her own number labels: they are drawn inside the pictures */
const $$=(s,r)=>[...(r||document).querySelectorAll(s)].filter(e=>!e.closest('.cntn,.cntl')),one=els=>({els:[].concat(els),v:1});
const units=(els,v)=>els.map(e=>({els:[].concat(e),v:v||1}));
const set=(u,o)=>Object.assign({u,pre:[],from:0,dir:1,label:String},o);
const num=(e,a)=>+e.getAttribute(a),NS='http://www.w3.org/2000/svg';
/* a thing's own words, without the number her tap put on it (finding the things again part-way through a count must give the same things) */
const txt=e=>{const l=e.querySelector('.cntl,.cntn');return (l?e.textContent.slice(0,e.textContent.length-l.textContent.length):e.textContent).trim()};
const chunk=(a,k)=>{const o=[];for(let i=0;i<a.length;i+=k)o.push(a.slice(i,i+k));return o};
const by=(a,f)=>{const m=new Map();a.forEach(x=>{const k=f(x);m.has(k)?m.get(k).push(x):m.set(k,[x])});return [...m.entries()].sort((x,y)=>x[0]-y[0]).map(x=>x[1])};
/* a full ten frame is 10; the rest count on */
const tens=els=>{const u=units(els);return set(u,els.length>10?{pre:u.slice(0,10)}:{})};
const whole=els=>{const u=units(els);return set(u,{pre:u})};
/* the step on screen: {w, name, L, it}; it only for her question, not for a lesson's own example */
const step=card=>{try{if(card){const k=(root.__tch&&__tch.key)||'',m=/^L:([^:]+):(.*)$/.exec(k);return m?{key:k,w:m[1],name:m[2]}:{key:k,w:k[0]==='T'?'T':'',name:''}}
 if(!R||!R.items||!LADS[R.w])return{w:R&&R.w||'',name:''};const x=R.items[R.q];if(!x||!x.it)return{w:'',name:''};const L=LADS[R.w][x.s];return{w:R.w,name:L.name,L,it:x.it.__why?null:x.it}}catch(e){return{w:'',name:''}}};

/* ---- Bunny Meadow and Moonlight Pond pictures ---- */
function meadow(m,q){const all=$$('.cell',m),{a,b}=q.it;
 if(q.w==='add'){if(q.L.miss)return[whole(all.slice(0,a)),set(units(all.slice(a)))];
  const u=units(all);return[set(u,q.L.all?{}:{pre:b>a?u.slice(a):u.slice(0,a)})]}
 if(q.L.diff){const d=$$('.cell',m).filter(c=>c.querySelector('use[href="#s-duck"]')),n=all.filter(c=>!d.includes(c));return[whole(d.slice(0,b)),set(units(d.slice(b))),whole(n)]}
 const left=all.slice(0,a-b),gone=units(all.slice(a-b));
 if(q.L.miss)return[whole(left),set(gone)];
 const back=!/^(Take away within 5|Take from 10|Halves)$/.test(q.name);
 return[tens(left),set(gone,back?{from:a,dir:-1}:{})]}

/* ---- pictures known by how they are drawn ---- */
const SHARE={'Half of an amount':2,'Quarter of an amount':4,'A third of an amount':3};
function scene(r,q){const out=[],w=q.w,line=(q.it&&q.it.line)||'';
 for(const f of $$('.frames',r)){if(f.closest('.meadow,.pond')&&q.it)continue;if(f.querySelector('.frames'))continue;const c=$$('.cell',f);if(!c.length)continue;
  /* its number is printed beside it, or said in the question: she knows it, so it lights up whole */
  out.push(f.parentElement.querySelector(':scope > .lbl')||q.name==='One more, one less'?whole(c):tens(c))}
 for(const p of $$('.pile',r)){if(p.closest('button'))continue;const s=$$('.sp',p);if(!s.length)continue;const k=SHARE[q.name]||(q.name==='Share it fairly'?$$('.plate',p.parentElement).length:0);
  if(k>1&&!p.closest('.frow'))out.push(set(chunk(s,k).map(one),{deal:1}));else out.push(set(units(s)))}
 for(const p of $$('.plate',r)){const s=$$(':scope > .sp, :scope > i',p);if(s.length)out.push(set(units(s)))}
 for(const p of $$('.pairs',r))out.push(set([...p.children].map(x=>({els:$$('.sp',x),v:$$('.sp',x).length})).filter(x=>x.v)));
 for(const p of $$('.arr',r)){const s=$$(':scope > .sp',p);if(s.length){const c=+(/repeat\((\d+)/.exec(p.getAttribute('style')||'')||[0,s.length])[1],rows=chunk(s,c);
   if(/each row/.test(line))rows.forEach(x=>out.push(set(units(x))));else out.push(set(rows.map(x=>({els:x,v:/how many rows/i.test(line)?1:c}))))}
  const a=$$(':scope > .arow.in',p);if(a.length)out.push(set(a.map(x=>({els:[x],v:$$('i',x).length})),{bare:1}))}
 {const key=+((r.querySelector('.key')||{}).textContent||'').replace(/^.*=/,'')||1;
 for(const t of $$('table.chart tr',r)){const s=$$('td:last-child .sp',t);if(s.length)out.push(set(units(s,key)))}
 for(const t of new Set($$('.t5,.t1',r).map(x=>x.parentElement)))out.push(set($$('.t5,.t1',t).map(x=>({els:[x],v:x.classList.contains('t5')?5:1}))))}
 for(const c of $$('.coins',r)){const s=$$('.coin',c);if(s.length<2)continue;const val=x=>{const t=txt(x);return t[0]==='£'?[+t.slice(1),1]:[parseInt(t),0]};
  const P=s.filter(x=>val(x)[1]),p=s.filter(x=>!val(x)[1]);if(P.length)out.push(set(P.map(x=>({els:[x],v:val(x)[0]})),{label:n=>'£'+n}));if(p.length)out.push(set(p.map(x=>({els:[x],v:val(x)[0]})),{label:n=>n+'p'}))}
 for(const b of $$('.blocks',r)){const tags=$$('.bset',b).map(t=>[...t.children].map(x=>({els:[x],v:x.classList.contains('hund')?100:x.classList.contains('ten')?10:1})));if(!tags.length)continue;const sum=t=>t.reduce((n,x)=>n+x.v,0);
  const pre=tags.length===1?(q.name==='Tens and ones'||!q.w?[]:tags[0]):tags.length===2?tags[0]:tags.slice().sort((x,y)=>sum(y)-sum(x))[0];out.push(set(tags.flat(),{pre}))}
 for(const f of $$('figure[data-kind="tens"] svg',r)){const sq=$$('rect',f).filter(x=>/^#(7fb6f0|f6c453)$/i.test(x.getAttribute('fill')||'')),mid=(f.viewBox.baseVal.width||520)/2;
  const parts=/^More than, less than/.test(q.name)?[sq.filter(x=>num(x,'x')<mid),sq.filter(x=>num(x,'x')>=mid)]:[sq];
  for(const p of parts){const rods=by(p.filter(x=>/7fb6f0/i.test(x.getAttribute('fill'))),x=>num(x,'x')).flatMap(c=>chunk(c.sort((x,y)=>num(x,'y')-num(y,'y')),10));const u=rods.map(x=>({els:x,v:10})).concat(units(p.filter(x=>/f6c453/i.test(x.getAttribute('fill')))));if(u.length)out.push(set(u))}}
 for(const f of $$('figure[data-kind="array"] svg',r)){const x=by($$('circle',f),e=>num(e,'cy'));if(x.length)out.push(set(x.map(c=>({els:c,v:c.length}))))}
 if(q.name==='Odd or even')for(const f of $$('svg.fs',r)){const x=$$('rect',f);if(x.length)out.push(set(x.map(e=>({els:[e],v:num(e,'height')>50?10:1}))))}
 if(q.name==='Measure with cubes')for(const f of $$('svg.fs',r)){const x=$$('rect',f).filter(e=>num(e,'width')===32&&num(e,'height')===32);if(x.length)out.push(set(units(x)))}
 if(q.name==='Area by counting squares')for(const f of $$('svg',r)){const x=$$('rect',f).filter(e=>/^#8f7bff$/i.test(e.getAttribute('fill')||''));if(x.length)out.push(set(units(x)))}
 if(/^(Block diagrams|How many more\?)$/.test(q.name)&&w==='f-st')for(const f of $$('svg.fs',r))for(const c of by($$('rect',f).filter(e=>/^#4aa8ff$/i.test(e.getAttribute('fill')||'')&&num(e,'height')<=20),e=>num(e,'x')))out.push(set(units(c.sort((x,y)=>num(y,'y')-num(x,'y')))));
 /* fractions: count the coloured parts, then carry on round for all the parts */
 if(w==='f-fr'&&/^(Three quarters|Two quarters is a half|Tenths|Add fractions|Which fraction is bigger\?|Equivalent fractions)$/.test(q.name))for(const f of $$('svg',r)){if(f.closest('.sp'))continue;
  const p=$$('path,rect',f).filter(e=>e.getAttribute('stroke')&&e.getAttribute('fill')!=='none');if(p.length>1)out.push(set(units(p)))}
 if(w==='f-sh'&&/^(Count the sides|Count the corners|Flat shapes)$/.test(q.name))for(const f of $$('svg',r)){if(f.classList.contains('sp'))continue;const x=edges(f,q.name==='Count the corners');if(x.length)out.push(set(units(x)))}
 return out}
/* sides and corners have no part of their own in the drawing: each gets a touch line or spot laid exactly over it */
function edges(svg,corner){const old=$$('.cside',svg);if(old.length)return old;const s=svg.querySelector('polygon,g > rect,:scope > rect');if(!s||$$('polygon,rect',svg).length!==1)return[];
 let p;if(s.tagName==='polygon')p=(s.getAttribute('points')||'').trim().split(/\s+/).map(x=>x.split(',').map(Number));else{const x=num(s,'x'),y=num(s,'y'),W=num(s,'width'),H=num(s,'height');p=[[x,y],[x+W,y],[x+W,y+H],[x,y+H]]}
 return p.map((a,i)=>{const b=p[(i+1)%p.length],e=document.createElementNS(NS,corner?'circle':'line');
  if(corner){e.setAttribute('cx',a[0]);e.setAttribute('cy',a[1]);e.setAttribute('r',9)}else{e.setAttribute('x1',a[0]);e.setAttribute('y1',a[1]);e.setAttribute('x2',b[0]);e.setAttribute('y2',b[1])}
  e.setAttribute('class','cside');s.parentNode.appendChild(e);return e})}
/* the dotted way to the flower (Fix the loop): each straight run is one loop, so each run counts its own squares */
function trail(g){const c=$$('.cc',g),n=Math.round(Math.sqrt(c.length)),bot=g.querySelector('.cbot');if(!bot||!$$('.cc.tr',g).length)return[];
 const st=bot.getAttribute('style'),at=k=>+(new RegExp('--'+k+':\\s*(-?\\d+)').exec(st)||[0,0])[1];let r=at('r'),k=at('cc'),dir='',runs=[];const seen=new Set([r*n+k]);
 for(;;){const nx=[[0,1],[0,-1],[1,0],[-1,0]].map(d=>({d:d.join(),r:r+d[0],k:k+d[1]})).filter(x=>x.r>=0&&x.k>=0&&x.r<n&&x.k<n&&!seen.has(x.r*n+x.k)&&c[x.r*n+x.k].classList.contains('tr')).sort((x,y)=>(y.d===dir)-(x.d===dir))[0];if(!nx)break;
  r=nx.r;k=nx.k;seen.add(r*n+k);if(nx.d!==dir){runs.push([]);dir=nx.d}runs.at(-1).push(c[r*n+k])}
 return runs.map(x=>set(units(x)))}
/* ---- a lesson card's own drawings: rows of one kind of picture, dots, rows of dots ---- */
const PICT=/^\p{Extended_Pictographic}\uFE0F?$|^⬜$/u,GAP=/⬜|💨/;
function cardArt(v,q){const out=[],done=new Set();
 const rows=$$('.tv-row',v).map(r=>({r,s:[...r.children].filter(x=>x.tagName==='SPAN'&&!x.querySelector(':scope > :not(.cntl)')&&PICT.test(txt(x)))})).filter(x=>x.s.length&&x.s.length===x.r.children.length);
 const kind=x=>new Set(x.s.map(txt).filter(t=>!GAP.test(t)));
 for(const x of rows){if(done.has(x.r)||kind(x).size>1)continue;let s=x.s.slice(),n=x.r;done.add(x.r);
  for(;;){const p=n.nextElementSibling,m=p&&p.nextElementSibling;if(!p||p.textContent.trim()!=='+'||!m)break;const y=rows.find(z=>z.r===m);if(!y||[...kind(y)][0]!==[...kind(x)][0])break;s=s.concat(y.s);done.add(m);n=m}
  const full=s.filter(e=>!GAP.test(txt(e))),gap=s.filter(e=>GAP.test(txt(e)));if(full.length)out.push(set(units(full)));if(gap.length)out.push(set(units(gap)))}
 /* steps already numbered: 1, 2, 3 beside each picture */
 for(const r of $$('.tv-row',v)){const s=[...r.children].filter(x=>x.classList.contains('tv-eq'));if(s.length&&s.length===r.children.length&&s.every((x,i)=>/^\p{Extended_Pictographic}\uFE0F? \d+$/u.test(txt(x))&&+txt(x).split(' ')[1]===i+1))out.push(set(units(s),{bare:1}))}
 for(const r of $$('.tv-row,div',v)){const s=[...r.children];if(s.length<2||!s.every(x=>x.tagName==='SPAN'&&!txt(x)&&/border-radius:\s*50%/.test(x.getAttribute('style')||'')))continue;
  const g=/grid-template-columns:\s*repeat\((\d+)/.exec(r.getAttribute('style')||'');out.push(g?set(chunk(s,+g[1]).map(x=>({els:x,v:x.length}))):set(units(s)))}
 return out}
function find(r){const card=r.classList.contains('tch-vis'),q=step(card);let out=[];
 if(!card&&r.id!=='scene'){for(const p of $$('.pz-seq.grow .pz-many',r))out.push(set(units([...p.children])));for(const g of $$('.cg',r))out.push(...trail(g));return out}
 if(card&&!/^(L:(add|sub|f-)|T:)/.test(q.key||''))return $$('.cg',r).flatMap(trail);
 if(q.name==='Quick look (no counting)')return[];
 if(q.it&&(q.w==='add'||q.w==='sub')){const m=r.querySelector('.meadow,.pond');if(m)return meadow(m,q)}
 out=scene(r,q);if(card)out=out.concat(cardArt(r,q));return out}

/* ---- finding, marking, tapping ---- */
const ROOTS='#scene, #tch .tch-vis, .lk-panel, .lk .pz-seq.grow, .cwrap',keep=new WeakMap();
const sig=s=>s.u.flatMap(x=>x.els);
function prep(){for(const r of $$(ROOTS)){let S;try{S=find(r)}catch(e){S=[];(COUNT.errs=COUNT.errs||[]).push(String(e&&e.stack||e))}
  S=S.filter(s=>s.u.length).map(s=>{const a=sig(s),k=keep.get(a[0]);if(k&&sig(k).length===a.length&&sig(k).every((x,i)=>x===a[i]))return k;s.n=s.from;s.k=0;s.t=0;s.root=r;keep.set(a[0],s);
   s.u.forEach(x=>x.els.forEach(e=>{e.classList.add('cnt');if(!(e instanceof SVGElement)||e.ownerSVGElement===null)e.setAttribute('role','button')}));return s});
  r.__cnt=S;r.classList.toggle('cntbox',S.length>0)}}
const inner=e=>e instanceof SVGElement&&e.ownerSVGElement;
/* a number's full size, not its size part-way through popping in */
const box=b=>{b.style.animation='none';return b.getBoundingClientRect()};
function label(x,t,s){unlabel(x);const e=x.els.at(-1);let b;
 if(!(e instanceof SVGElement)){b=document.createElement('em');b.className='cntl';b.textContent=t;e.appendChild(b)}
 else{const svg=inner(e)||e,vb=svg.viewBox.baseVal,W=vb.width||100,px=(svg.getBoundingClientRect().width||W)/W,sc=((window.__fit&&+(/scale\(([\d.]+)/.exec(document.getElementById('app').style.transform)||[0,1])[1])||1),fs=(inner(e)?17:15)*sc/px;let cx,cy;
  if(inner(e)){const g=e.getBBox(),p=svg.createSVGPoint();p.x=g.x+g.width/2;p.y=g.y+g.height/2;const q=p.matrixTransform(svg.getScreenCTM().inverse().multiply(e.getScreenCTM()));cx=q.x;cy=q.y;if(x.els.length>1)cy+=0}
  else{cx=W-fs*.62;cy=vb.height-fs*.6}
  const w=fs*(.62*t.length+.5);cx=Math.min(vb.x+W-w/2,Math.max(vb.x+w/2,cx));b=document.createElementNS(NS,'g');b.setAttribute('class','cntn');
  b.innerHTML=`<rect x="${cx-w/2}" y="${cy-fs*.62}" width="${w}" height="${fs*1.24}" rx="${fs*.45}" fill="#ffe48a"/><text x="${cx}" y="${cy+fs*.36}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#3b2a00" data-cnt="1">${t}</text>`;svg.appendChild(b)}
 x.b=b;
 /* on thin things (tally strokes, single cubes) numbers would pile up on each other: any older number the new one touches goes */
 if(s){const r=box(b);b.style.animation='';s.u.forEach(y=>{if(y===x||!y.b)return;const q=box(y.b);if(q.left<r.right-1&&r.left<q.right-1&&q.top<r.bottom-1&&r.top<q.bottom-1)unlabel(y)})}}
const unlabel=x=>{x.b&&x.b.remove();x.b=null};
const clear=s=>{s.n=s.from;s.k=0;s.u.forEach(x=>{x.on=0;x.at=null;unlabel(x);x.els.forEach(e=>e.classList.remove('on','grp','hopnow','d0','d1','d2','d3'))})};
let chain=Promise.resolve(),waiting=[];
const live=s=>{if(!s.root.isConnected||!s.u[0].els[0].isConnected)return false;if(s.root.closest('#tch'))return !!root.__tch;if(root.__tch)return false;
 return !document.querySelector('#choices .yes, #lkO .yes, #pzO .yes')};
/* the light, the number and a note come at once; the voice waits its turn (core/talkq.js) and the picture hops as its number is said */
function speak(s,n,els){const key=els.at(-1);if(waiting.includes(key))return;waiting.push(key);const card=!!s.root.closest('#tch');if(!card&&root.PACE&&PACE.hush)PACE.hush();
 chain=chain.then(async()=>{while(live(s)&&root.TALKQ&&TALKQ.busy())await wait(50);waiting=waiting.filter(x=>x!==key);if(!live(s))return;
  els.forEach(e=>{if(inner(e))return;e.classList.remove('hopnow');void e.getBoundingClientRect();e.classList.add('hopnow')});
  const L=root.LIT;let p;if(L)L.self=true;if(card)root.__tchOwn=(root.__tchOwn||0)+1;try{p=say(String(n))}finally{if(L)L.self=false;if(card)root.__tchOwn--}await p}).catch(()=>{})}
function light(s,xs,cls){xs.forEach(x=>{x.on=1;s.n+=x.v*s.dir;x.els.forEach((e,i)=>e.classList.add('on',...(s.deal?['d'+i%4]:cls?[cls]:[])))});xs.forEach(x=>x.at=s.n);s.k++;
 const x=xs.at(-1),els=xs.flatMap(y=>y.els);if(!s.bare)label(x,s.label(s.n),s);tone([420+Math.min(s.k,20)*24],.1);speak(s,s.n,els)}
function tap(s,x){const gap=Date.now()-s.t;s.t=Date.now();if(gap>4000&&s.u.every(y=>y.on))clear(s);
 if(x.on){const same=s.u.filter(y=>y.at===x.at);tone([420+Math.min(s.k,20)*24],.1);speak(s,x.at,same.flatMap(y=>y.els));return}
 if(s.n===s.from&&!s.k&&s.pre.length)light(s,s.pre,'grp');
 if(!x.on)light(s,[x])}
const dist=(r,x,y)=>Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));
/* the thing under her finger, or the nearest one within a small finger-slip (coins, cubes and block sticks are thin) */
function at(e){const t=e.target;if(!t||!t.closest||t.closest('button'))return null;let r=t.closest('.cntbox');while(r&&!r.__cnt)r=r.parentElement&&r.parentElement.closest('.cntbox');if(!r)return null;
 for(const s of r.__cnt)for(const x of s.u)if(x.els.some(y=>y===t||y.contains(t))&&!x.els[0].classList.contains('cside'))return[s,x];
 if(!e.clientX&&!e.clientY)for(const s of r.__cnt)for(const x of s.u)if(x.els.includes(t))return[s,x];
 let b=null,bd=20;for(const s of r.__cnt)for(const x of s.u)for(const y of x.els){let d;if(y.tagName==='line'){const m=y.getScreenCTM(),P=(a,c)=>{const p=y.ownerSVGElement.createSVGPoint();p.x=num(y,a);p.y=num(y,c);return p.matrixTransform(m)},A=P('x1','y1'),B=P('x2','y2'),L=(B.x-A.x)**2+(B.y-A.y)**2,k=Math.max(0,Math.min(1,((e.clientX-A.x)*(B.x-A.x)+(e.clientY-A.y)*(B.y-A.y))/L));d=Math.hypot(e.clientX-A.x-k*(B.x-A.x),e.clientY-A.y-k*(B.y-A.y))-12}
  else d=dist(y.getBoundingClientRect(),e.clientX,e.clientY);if(d<bd){bd=d;b=[s,x]}}
 return b}
document.addEventListener('click',e=>{const h=at(e);if(!h||!live(h[0]))return;tap(h[0],h[1])},true);
const COUNT=root.COUNT={prep,at,tap,clear,sets:r=>{prep();return(r||document.getElementById('scene')).__cnt||[]}};
let pend=false;new MutationObserver(()=>{if(pend)return;pend=true;queueMicrotask(()=>{pend=false;prep()})}).observe(document.body,{childList:true,subtree:true});
const st=document.createElement('style');st.textContent=`.cntbox,.cnt{cursor:pointer}.cnt{touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.cnt:not(.cell):not(svg *){position:relative}
.cnt.on{--cc:#ffe48a;--cb:rgba(255,228,138,.32)}.cnt.on.grp,.cnt.on.d0{--cc:#ff5fa2;--cb:rgba(255,95,162,.38)}.cnt.on.d1{--cc:#4aa8ff;--cb:rgba(74,168,255,.42)}.cnt.on.d2{--cc:#2fc79c;--cb:rgba(47,199,156,.42)}.cnt.on.d3{--cc:#ffe48a;--cb:rgba(255,228,138,.32)}
.cnt.on:not(svg *){background-color:var(--cb);box-shadow:0 0 0 3px var(--cc),0 0 14px var(--cc);border-radius:12px}
.cell.cnt.on.empty{border-radius:50%}
svg .cnt.on:not(.cside){stroke:#ff2f86;stroke-width:3.5px}
.cside{stroke:transparent;stroke-width:16;stroke-linecap:round;fill:transparent}line.cside.on{stroke:#ffd23d;stroke-width:8}circle.cside.on{fill:#ffd23d;stroke:#3b2a00;stroke-width:2}
.cntl{position:absolute;bottom:-6px;right:-4px;z-index:2;font:700 21px/1.25 Fredoka,sans-serif;letter-spacing:0;color:#3b2a00;background:#ffe48a;border-radius:10px;padding:0 6px;pointer-events:none;animation:popin .3s}
.cntn{pointer-events:none}svg.sp.cnt{overflow:visible}
.cnt.hopnow{animation:bounce .45s}`;document.head.appendChild(st);prep();
})(window);
