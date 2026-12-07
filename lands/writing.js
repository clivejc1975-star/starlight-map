/* ---------- Star Writing: letter shapes ---------- */
/* LETTERS. Box: ascender/cap 70, x-height 170, baseline 300, descender 380.
   Lowercase: continuous cursive, matched to the Twinkl sheet from {KID}'s school (looped b f h k l, no f crossbar). Every main stroke starts on the line at (0,300) with a lead-in (the first C)
   and ends at (w,300), or at x-height (w,175) for top-exit letters (o b r v w). x = extra strokes after the word.
   Print capitals: UK print style, separate strokes. Cursive capitals: j = index of the stroke that joins on to the
   next letter (null = no join, the next letter starts with its own lead-in after a gap). */
const LOW={
 a:{p:'M 0 300 C 20 250 70 172 150 178 C 120 165 67 172 64 235 C 62 300 137 312 167 245 L 170 172 L 170 282 C 172 300 195 302 222 300',w:222},
 b:{p:'M 0 300 C 60 300 130 170 122 105 C 116 62 80 64 82 108 L 86 285 C 96 310 168 308 168 240 C 168 185 105 175 88 212 C 110 182 150 176 200 176',w:200,top:1},
 c:{p:'M 0 300 C 20 250 70 172 150 178 C 120 165 67 172 64 235 C 62 302 140 312 205 300',w:205},
 d:{p:'M 0 300 C 20 250 70 172 150 178 C 120 165 67 172 64 235 C 62 300 137 312 167 245 L 170 72 L 170 282 C 172 300 195 302 222 300',w:222},
 e:{p:'M 0 300 C 50 300 110 262 150 238 C 178 220 168 175 122 175 C 80 175 62 215 64 245 C 66 300 140 312 205 300',w:205,pt:'M 0 175 C 30 180 50 218 92 236 C 138 242 150 198 112 180 C 72 166 44 206 48 246 C 52 300 130 312 190 300',wt:190},
 f:{p:'M 0 300 C 60 300 150 180 178 92 C 172 62 128 62 125 110 L 125 368 C 124 400 88 398 92 368 C 97 338 160 308 210 300',w:210},
 g:{p:'M 0 300 C 20 250 70 172 150 178 C 120 165 67 172 64 235 C 62 300 137 312 167 245 L 170 172 L 170 360 C 170 398 110 398 112 365 C 114 335 170 310 225 300',w:225},
 h:{p:'M 0 300 C 60 300 130 170 122 105 C 116 62 80 64 82 108 L 86 298 L 86 218 C 101 178 162 165 165 218 L 165 282 C 167 300 190 302 215 300',w:215},
 i:{p:'M 0 300 C 30 300 60 230 75 172 L 75 282 C 77 300 100 302 125 300',w:125,x:['M 75 122 L 75 126']},
 j:{p:'M 0 300 C 30 300 60 230 75 172 L 75 360 C 75 398 20 398 22 365 C 25 335 75 310 125 300',w:125,x:['M 75 122 L 75 126']},
 k:{p:'M 0 300 C 60 300 130 170 122 105 C 116 62 80 64 82 108 L 86 298 L 86 228 C 111 175 168 180 152 215 C 142 238 105 240 96 238 C 122 246 140 272 150 290 C 155 300 175 302 200 300',w:200},
 l:{p:'M 0 300 C 60 300 130 170 122 105 C 116 62 80 64 82 108 L 86 282 C 88 300 110 302 140 300',w:140},
 m:{p:'M 0 300 C 25 300 45 230 50 172 L 50 298 L 50 218 C 62 180 108 170 110 218 L 110 298 L 110 218 C 122 180 168 170 170 218 L 170 282 C 172 300 195 302 220 300',w:220},
 n:{p:'M 0 300 C 25 300 45 230 50 172 L 50 298 L 50 218 C 65 180 125 165 130 218 L 130 282 C 132 300 155 302 180 300',w:180},
 o:{p:'M 0 300 C 20 250 70 172 140 176 C 110 168 64 185 64 238 C 64 300 168 305 166 232 C 165 195 152 177 140 176 C 165 175 190 175 215 175',w:215,top:1},
 p:{p:'M 0 300 C 25 300 45 230 50 172 L 50 380 L 50 218 C 70 175 142 172 142 238 C 142 302 75 306 55 286 C 90 302 132 302 175 300',w:175},
 q:{p:'M 0 300 C 20 250 70 172 150 178 C 120 165 67 172 64 235 C 62 300 137 312 167 245 L 170 172 L 170 378 C 175 345 200 312 232 300',w:232},
 r:{p:'M 0 300 C 25 300 45 230 50 172 L 50 298 L 50 218 C 70 182 100 172 140 178',w:140,top:1},
 s:{p:'M 0 300 C 40 300 90 230 115 172 C 150 205 172 240 162 272 C 152 305 98 305 78 285 C 100 302 150 302 190 300',w:190,
    pt:'M 0 175 C 20 200 30 262 48 285 C 70 262 98 215 115 172 C 150 205 172 240 162 272 C 152 305 98 305 78 285 C 100 302 150 302 190 300',wt:190},/* audit: own from-the-top join (Horse drew a backwards c) */
 t:{p:'M 0 300 C 35 300 70 200 85 100 L 85 282 C 87 300 110 302 140 300',w:140,x:['M 52 172 L 125 172']},
 u:{p:'M 0 300 C 25 300 50 220 55 172 L 55 258 C 55 308 128 310 135 250 L 135 172 L 135 282 C 137 300 160 302 185 300',w:185},
 v:{p:'M 0 300 C 25 300 40 220 45 172 L 90 298 L 135 172 C 155 180 175 177 200 175',w:200,top:1},
 w:{p:'M 0 300 C 25 300 40 220 45 172 L 80 298 L 115 205 L 150 298 L 185 172 C 205 180 225 177 250 175',w:250,top:1},
 x:{p:'M 0 300 C 30 300 50 220 62 172 L 150 296 C 160 302 180 302 200 300',w:200,x:['M 150 172 L 62 298']},
 y:{p:'M 0 300 C 25 300 50 220 55 172 L 55 258 C 55 308 128 310 135 250 L 135 172 L 135 360 C 135 398 80 398 82 365 C 85 335 135 310 185 300',w:185},
 z:{p:'M 0 300 C 25 300 45 220 55 172 L 150 172 L 55 298 L 150 298 C 165 300 182 300 200 300',w:200}
};
const CAP={ // UK print capitals
 A:{s:['M 100 70 L 20 300','M 100 70 L 180 300','M 50 215 L 150 215'],w:200},
 B:{s:['M 30 70 L 30 300','M 30 70 C 175 70 175 182 30 182 C 190 182 190 300 30 300'],w:185},
 C:{s:['M 178 110 C 140 55 30 60 28 185 C 26 310 140 315 180 262'],w:205},
 D:{s:['M 30 70 L 30 300','M 30 70 C 235 70 235 300 30 300'],w:205},
 E:{s:['M 30 70 L 30 300','M 30 70 L 160 70','M 30 185 L 140 185','M 30 300 L 160 300'],w:180},
 F:{s:['M 30 70 L 30 300','M 30 70 L 160 70','M 30 185 L 140 185'],w:175},
 G:{s:['M 178 110 C 140 55 30 60 28 185 C 26 310 150 315 180 250 L 180 198 L 120 198'],w:210},
 H:{s:['M 30 70 L 30 300','M 170 70 L 170 300','M 30 185 L 170 185'],w:200},
 I:{s:['M 60 70 L 60 300'],w:120},
 J:{s:['M 130 70 L 130 245 C 130 315 40 315 30 255'],w:165},
 K:{s:['M 30 70 L 30 300','M 165 70 L 30 205','M 78 158 L 170 300'],w:190},
 L:{s:['M 30 70 L 30 300 L 155 300'],w:170},
 M:{s:['M 25 300 L 25 70 L 110 220 L 195 70 L 195 300'],w:220},
 N:{s:['M 30 300 L 30 70 L 170 300 L 170 70'],w:200},
 O:{s:['M 110 70 C 0 70 0 300 110 300 C 220 300 220 70 110 70'],w:220},
 P:{s:['M 30 70 L 30 300','M 30 70 C 180 70 180 192 30 192'],w:175},
 Q:{s:['M 110 70 C 0 70 0 300 110 300 C 220 300 220 70 110 70','M 125 240 L 195 312'],w:220},
 R:{s:['M 30 70 L 30 300','M 30 70 C 180 70 180 192 30 192 L 160 300'],w:185},
 S:{s:['M 165 105 C 140 60 40 60 40 120 C 40 185 165 175 165 245 C 165 312 50 315 30 265'],w:195},
 T:{s:['M 100 70 L 100 300','M 20 70 L 180 70'],w:200},
 U:{s:['M 30 70 L 30 220 C 30 315 170 315 170 220 L 170 70'],w:200},
 V:{s:['M 20 70 L 100 300 L 180 70'],w:200},
 W:{s:['M 15 70 L 65 300 L 120 125 L 175 300 L 225 70'],w:240},
 X:{s:['M 25 70 L 175 300','M 175 70 L 25 300'],w:200},
 Y:{s:['M 25 70 L 100 185 L 175 70','M 100 185 L 100 300'],w:200},
 Z:{s:['M 25 70 L 175 70 L 25 300 L 175 300'],w:200}
};
const CUR={ // cursive capitals
 A:{s:['M 15 300 C 50 300 95 160 115 70 C 125 140 150 260 165 290 C 170 300 185 300 205 300','M 70 205 L 150 205'],j:0,w:205},
 B:{s:['M 45 75 C 50 150 50 230 40 300','M 45 75 C 170 55 178 172 58 182 C 205 178 200 312 40 300'],j:null,w:195},
 C:{s:['M 178 105 C 150 55 40 60 35 185 C 30 300 120 312 165 290 C 178 284 188 296 210 300'],j:0,w:210},
 D:{s:['M 58 75 C 55 150 58 250 42 292 C 32 310 12 292 30 284 C 120 292 205 280 205 180 C 205 80 100 55 40 88'],j:null,w:215},
 E:{s:['M 165 100 C 145 58 62 62 66 120 C 70 168 118 180 142 180 C 62 180 30 215 35 255 C 40 312 140 310 185 290 C 195 295 205 300 222 300'],j:0,w:222},
 F:{s:['M 45 85 C 90 65 150 82 195 65','M 122 75 C 118 150 112 250 92 292 C 80 312 50 305 45 285','M 72 188 L 152 188'],j:null,w:205},
 G:{s:['M 178 105 C 150 55 40 60 35 185 C 30 300 130 312 165 262 L 170 205 L 170 360 C 170 400 110 398 112 365 C 115 335 170 310 228 300'],j:0,w:228},
 H:{s:['M 42 70 C 46 150 46 230 36 300','M 20 192 C 80 175 130 202 178 186','M 165 70 C 160 150 160 230 165 288 C 168 300 185 302 205 300'],j:2,w:205},
 I:{s:['M 40 80 C 70 62 120 62 150 72','M 98 72 C 95 150 96 240 84 288 C 78 305 50 305 40 290 C 62 302 112 302 155 300'],j:1,w:155},
 J:{s:['M 145 70 C 140 150 140 260 135 330 C 130 398 50 398 56 352 C 62 315 122 300 185 300'],j:0,w:185},
 K:{s:['M 45 70 C 50 150 48 230 40 300','M 178 75 C 122 120 82 170 52 190 C 92 200 130 250 150 288 C 156 300 172 302 195 300'],j:1,w:195},
 L:{s:['M 145 92 C 135 60 88 64 88 112 C 88 200 72 270 42 290 C 30 300 18 284 42 280 C 92 300 150 302 195 300'],j:0,w:195},
 M:{s:['M 20 300 C 35 230 42 150 50 70 C 70 150 90 200 108 222 C 125 200 145 150 165 70 C 168 150 170 250 178 288 C 182 300 198 302 220 300'],j:0,w:220},
 N:{s:['M 25 300 C 35 230 40 150 45 70 C 80 150 120 230 152 300 C 156 230 160 150 168 70'],j:null,w:195},
 O:{s:['M 110 70 C 0 70 0 300 110 300 C 220 300 220 70 110 70 C 88 74 84 98 112 100'],j:null,w:220},
 P:{s:['M 45 70 C 50 150 48 230 40 300','M 45 75 C 200 52 200 202 52 192'],j:null,w:180},
 Q:{s:['M 110 70 C 0 70 0 300 110 300 C 220 300 220 70 110 70','M 95 255 C 140 300 172 312 215 300'],j:1,w:215},
 R:{s:['M 45 70 C 50 150 48 230 40 300','M 45 75 C 200 52 200 202 58 192 C 102 202 130 258 150 288 C 156 300 175 302 198 300'],j:1,w:198},
 S:{s:['M 170 102 C 145 58 50 60 50 120 C 50 185 168 175 168 245 C 168 312 60 318 32 272'],j:null,w:200},
 T:{s:['M 22 88 C 62 64 140 78 188 64','M 112 74 C 108 150 108 250 88 292 C 76 312 46 305 42 285'],j:null,w:200},
 U:{s:['M 30 75 C 30 160 28 255 92 298 C 150 302 165 220 165 72 L 165 282 C 167 300 187 302 210 300'],j:0,w:210},
 V:{s:['M 20 75 C 52 150 80 230 100 300 C 120 230 150 150 185 70'],j:null,w:205},
 W:{s:['M 15 75 L 62 300 L 118 132 L 172 300 L 228 70'],j:null,w:245},
 X:{s:['M 25 75 C 80 150 122 230 178 300','M 178 75 L 25 300'],j:null,w:205},
 Y:{s:['M 25 75 C 25 150 42 222 90 222 C 140 222 160 150 162 75 L 162 360 C 162 398 102 398 104 365 C 107 335 162 310 218 300'],j:0,w:218},
 Z:{s:['M 30 82 C 70 66 140 76 178 70 L 30 300 C 80 290 130 310 182 300 C 192 300 200 300 212 300'],j:0,w:212}
};
/* path helpers: only absolute M L C commands with x y pairs */
function shiftPath(d,dx,dy=0){const t=d.trim().split(/\s+/);let out=[],n=0;for(const tok of t){if(/^[MLC]$/.test(tok)){out.push(tok);n=0}else{out.push(String(+(+tok+(n%2?dy:dx)).toFixed(1)));n++}}return out.join(' ')}
function endPt(d){const t=d.trim().split(/\s+/);return[+t[t.length-2],+t[t.length-1]]}
function dropMove(d){return d.trim().replace(/^M\s+\S+\s+\S+\s*/,'')}
function fromTop(d){ // replace the lead-in so it starts at x-height (after o b r v w)
 const t=d.trim().split(/\s+/); // M 0 300 C a b c d ex ey ...
 const ex=+t[8],ey=+t[9];return `M 0 175 C ${(ex*.45).toFixed(1)} 175 ${(ex*.8).toFixed(1)} ${((175+ey)/2).toFixed(1)} ${ex} ${ey} `+t.slice(10).join(' ')}
/* build a writing item into strokes in one coordinate space. kind: low|cap|pair|word|cword. returns {strokes:[d],w} */
function build(kind,text){
 if(kind==='cap'){const c=CAP[text];return{strokes:c.s.slice(),w:c.w}}
 if(kind==='ccap'){const c=CUR[text];return{strokes:c.s.slice(),w:c.w}}
 if(kind==='low'){const l=LOW[text];return{strokes:[l.p,...(l.x||[])],w:l.w}}
 if(kind==='pair'){const c=CAP[text.toUpperCase()],l=LOW[text.toLowerCase()],gap=50;return{strokes:[...c.s,shiftPath(l.p,c.w+gap),...(l.x||[]).map(x=>shiftPath(x,c.w+gap))],w:c.w+gap+l.w}}
 // words
 let x=0,main='',before=[],after=[],extras=[],chars=[...text],prevTop=false;
 if(kind==='cword'){const c=CUR[chars[0]];chars=chars.slice(1);
  /* 7 Dec 2026: UK schemes never join a capital to the next letter, so the capital is written first and the word starts with its own lead-in */
  before=c.s.slice();x=c.w+40;}
 for(const ch of chars){const l=LOW[ch];let p=prevTop?(l.pt||fromTop(l.p)):l.p;p=shiftPath(p,x);
  if(!main)main=p;else main+=' '+dropMove(p);
  (l.x||[]).forEach(e=>extras.push(shiftPath(e,x)));const lw=prevTop&&l.wt?l.wt:l.w;prevTop=!!l.top;x+=lw}
 return{strokes:[...before,main,...after,...extras],w:x}
}

/* ---------- Star Writing: curriculum ---------- */
const FAM='cadgoqesfltijuyrnmhbkpvwxz'.split(''); // UK families: curly caterpillar, long ladder, one-armed robot, zigzag
const LW={a:'apple',b:'bunny',c:'cat',d:'duck',e:'elephant',f:'fairy',g:'goat',h:'heart',i:'igloo',j:'jelly',k:'kitten',l:'lion',m:'moon',n:'nest',o:'octopus',p:'princess',q:'queen',r:'rainbow',s:'star',t:'tiger',u:'umbrella',v:'violet',w:'whale',x:'fox',y:'yo-yo',z:'zebra'};
/* audit: a letter's picture must start with that letter's SOUND, or be the plain reward star */
const LSP={b:'bun',c:'cat',d:'duck',s:'star',r:'rain',h:'heart'};
const WWORDS=['at','in','up','it','an','cat','sun','dog','hen','pig','cup','bed','fox','owl','zoo','bee','mum','dad','star','moon','cake','frog','duck','fairy','queen','rainbow','unicorn'];
const CWORDS=['Apple','Bunny','Cat','Duck','Elf','Fairy','Gem','Horse','Ice','Jelly','Kitten','Lion','Moon','Nest','Owl','Pony','Queen','Rainbow','Star','Tiger','Unicorn','Violet','Window','Xylophone','Yak','Zebra'];
const AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const WSTG=[
 {id:'low',name:'Little letters',icon:'star',items:FAM.map(t=>({k:'low',t}))},
 {id:'pair',name:'Big and little',icon:'crown',items:AZ.map(t=>({k:'pair',t}))},
 {id:'word',name:'Joining words',icon:'rain',items:WWORDS.map(t=>({k:'word',t}))},
 {id:'ccap',name:'Fancy capitals',icon:'heart',items:AZ.map(t=>({k:'ccap',t}))},
 {id:'cword',name:'Fancy words',icon:'uni',items:CWORDS.map(t=>({k:'cword',t}))}
];
const WTOTAL=WSTG.reduce((s,g)=>s+g.items.length,0), WROUNDS=3;
const wkey=(s,i)=>s+'-'+i, WT=(s,i)=>S.wri.t[wkey(s,i)]||(S.wri.t[wkey(s,i)]={r:0,h:0,d:0});
const wDoneN=s=>WSTG[s].items.filter((_,i)=>S.wri.t[wkey(s,i)]?.d).length;
const wAllDone=()=>WSTG.reduce((n,_,s)=>n+wDoneN(s),0);
const wStageOpen=s=>S.unlockAll||s===0||wDoneN(s-1)>=WSTG[s-1].items.length;
const wItemOpen=(s,i)=>wStageOpen(s)&&(S.unlockAll||i===0||!!S.wri.t[wkey(s,i-1)]?.d);
const wLabel=it=>it.k==='pair'?it.t+' '+it.t.toLowerCase():it.t;
function wSpoken(it){const t=it.t,l=t.toLowerCase();
 if(it.k==='low')return t==='x'?'x. You hear x at the end of fox.':`${t}. ${t} for ${LW[t]}.`;
 if(it.k==='pair')return `Big ${t} and little ${l}. ${t} for ${LW[l]}.`;
 if(it.k==='ccap')return `Fancy big ${t}.`;
 return t+'.'}
const wSprite=it=>it.k==='low'||it.k==='pair'?(LSP[it.t.toLowerCase()]||'star'):({cat:'cat',duck:'duck',unicorn:'uni',star:'star',rainbow:'rain',queen:'crown',cake:'cake',Bunny:'bun',Cat:'cat',Duck:'duck',Gem:'gem',Unicorn:'uni',Star:'star',Rainbow:'rain',Queen:'crown',Window:'star'}[it.t]||'star');
const wGlyph=it=>{const b=build(it.k,it.t);return `<svg class="gl" viewBox="-30 40 ${b.w+60} 360" aria-hidden="true">${b.strokes.map(d=>`<path d="${d}"/>`).join('')}</svg>`};

/* ---------- Star Writing: screens ---------- */
function wLand(){setGround('wri');
 const tiles=WSTG.map((g,s)=>{const open=wStageOpen(s),d=wDoneN(s),n=g.items.length,c=RB[(s*2+1)%7];
  return `<button class="tile ${open?'':'lock'}" style="--c:${c}" data-s="${s}">${d>=n?spr('crown','sp cr'):''}${open?'':`<svg class="lk"><use href="#i-lock"/></svg>`}${spr(g.icon)}<span class="nm" style="font-size:22px">${g.name}</span><span class="meter"><i style="width:${d/n*100}%"></i></span><span class="nm" style="font-size:15px;color:var(--soft)">${d} of ${n}</span></button>`}).join('');
 app.innerHTML=`<section class="band"><h2>Writing ✎ Star Writing</h2><p class="lede">Join the stars to write. Little letters first, then big ones, then joined-up words.</p><div class="tiles">${tiles}</div>
 <div class="row" style="margin-top:22px"><button class="pill" id="bk">${ico('back')} Back to the map</button></div></section>`;
 $('#bk').onclick=()=>go('home');
 app.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{const s=+b.dataset.s;if(b.classList.contains('lock')){say(`Finish ${WSTG[s-1].name} first!`);b.animate([{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'none'}],300);return}go('wstage',s);say(WSTG[s].name+'! Pick one to write.')})}
function wstage(s){setGround('wri');const g=WSTG[s];
 const tiles=g.items.map((it,i)=>{const open=wItemOpen(s,i),t=S.wri.t[wkey(s,i)],c=RB[i%7];
  return `<button class="tile wtile ${open?'':'lock'}" style="--c:${c}" data-i="${i}" aria-label="${wLabel(it)}">${t&&t.d?spr('crown','sp cr'):''}${open?'':`<svg class="lk"><use href="#i-lock"/></svg>`}${wGlyph(it)}<span class="nm">${wLabel(it)}</span></button>`}).join('');
 app.innerHTML=`<section class="band"><h2>${g.name}</h2><p class="lede">${wDoneN(s)} of ${g.items.length} done. Each one is three goes: watch and join the stars, join them again, then try on your own.</p><div class="tiles">${tiles}</div>
 <div class="row" style="margin-top:22px"><button class="pill" id="bk">${ico('back')} Back to Star Writing</button></div></section>`;
 $('#bk').onclick=()=>go('world','wri');
 app.querySelectorAll('.wtile').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(b.classList.contains('lock')){say('Write the one before first!');b.animate([{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'none'}],300);return}wStart(s,i)})}

/* ---------- Star Writing: tracing engine ---------- */
const NS='http://www.w3.org/2000/svg';
const sv=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const svUse=(id,x,y,s,p)=>sv('use',{href:'#s-'+id,x:x-s/2,y:y-s/2,width:s,height:s},p);
function samplePath(d,step=3){const svg=sv('svg',{width:0,height:0,style:'position:absolute'});const p=sv('path',{d},svg);document.body.appendChild(svg);const n=p.getTotalLength(),pts=[];for(let l=0;l<n;l+=step){const q=p.getPointAtLength(l);pts.push([q.x,q.y])}const q=p.getPointAtLength(n);pts.push([q.x,q.y]);svg.remove();return{pts,len:n}}
function wGuides(p,x0,x1,paper){const c=paper?['#9ec5ff','#ffb3cf','#6b8fd6','#9ec5ff']:['rgba(200,198,255,.22)','rgba(255,122,184,.45)','rgba(255,228,138,.65)','rgba(200,198,255,.22)'];
 [[70,0,2,'8 8'],[170,1,3,'10 8'],[300,2,4,''],[380,3,2,'8 8']].forEach(([y,i,w,da])=>sv('line',{x1:x0,x2:x1,y1:y,y2:y,stroke:c[i],'stroke-width':w,'stroke-dasharray':da},p))}
/* mode 0: stars + demo, 1: stars, 2: on your own (start star only) */
function Tracer(box,item,mode,cb){
 const b=build(item.k,item.t),W=b.w;box.innerHTML='';
 const svg=sv('svg',{viewBox:`-40 30 ${W+80} 380`,role:'img','aria-label':'Join the stars to write '+wLabel(item)},box);
 wGuides(svg,-40,W+40);
 const T={svg,mode,si:0,i:0,on:false,done:false,help:0,strokes:[]};
 const gLane=sv('g',{},svg),gInk=sv('g',{},svg),gStar=sv('g',{},svg),gTop=sv('g',{},svg),placed=[];
 b.strokes.forEach((d,si)=>{const s=samplePath(d);s.d=d;s.tap=s.len<12;T.strokes.push(s);
  sv('path',{d,fill:'none',stroke:mode===2?'rgba(200,198,255,.12)':'rgba(200,198,255,.2)','stroke-width':mode===2?30:4,'stroke-dasharray':mode===2?'':'3 10','stroke-linecap':'round','stroke-linejoin':'round'},gLane);
  s.prog=sv('path',{d,fill:'none',stroke:'url(#wrb)','stroke-width':12,'stroke-linecap':'round','stroke-linejoin':'round',filter:'url(#wglow)','stroke-dasharray':`0 ${s.len+20}`},gInk);
  s.st=[];if(s.tap){const[x,y]=s.pts[0];const g=sv('g',{},gStar);svUse('star',x,y,34,g);s.st.push({idx:s.pts.length-1,e:g});return}
  const n=Math.max(3,Math.round(s.len/36));
  for(let k=0;k<=n;k++){const idx=Math.round(k/n*(s.pts.length-1));const[x,y]=s.pts[idx];
   if(mode===2&&k>0)continue;
   if(k>0&&k<n&&placed.some(q=>Math.hypot(q[0]-x,q[1]-y)<24))continue;placed.push([x,y]);
   const g=sv('g',{},gStar);svUse('star',x,y,k===0?44:28,g);s.st.push({idx,e:g})}});
 const marks=sv('g',{},svg);
 T.draw=()=>{marks.innerHTML='';T.strokes.forEach((s,si)=>s.st.forEach(o=>o.e.classList.remove('wpulse')));if(T.done)return;
  const s=T.strokes[T.si],[x,y]=s.pts[T.i];
  if(T.i===0){sv('circle',{cx:x-28,cy:y-30,r:15,fill:'#ff5fa2'},marks);const t=sv('text',{x:x-28,y:y-24,'text-anchor':'middle','font-size':18,'font-weight':700,fill:'#fff','font-family':'Fredoka'},marks);t.textContent=T.si+1;
   if(!s.tap&&s.pts.length>12){const a=s.pts[Math.min(s.pts.length-1,10)],c=s.pts[Math.min(s.pts.length-1,14)],ang=Math.atan2(c[1]-a[1],c[0]-a[0])*180/Math.PI;
    const ar=sv('g',{transform:`translate(${a[0]},${a[1]}) rotate(${ang})`},marks);sv('path',{d:'M -9 -11 L 8 0 L -9 11',fill:'none',stroke:'#ff5fa2','stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'},ar)}}
  const nx=s.st.find(o=>o.idx>T.i)||s.st[0];if(T.i===0)s.st[0].e.classList.add('wpulse');else if(nx)nx.e.classList.add('wpulse');
  if(T.on)sv('circle',{cx:x,cy:y,r:10,fill:'#fff',opacity:.9},marks)};
 const scale=()=>{try{return svg.getScreenCTM().a||1}catch(e){return 1}};
 const tol=()=>Math.max(30,(T.ptype==='touch'?36:26)/scale());
 const local=ev=>{const m=svg.getScreenCTM().inverse(),p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(m);return[p.x,p.y]};
 const dist=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]);
 let tipT=0;const tip=(txt)=>{T.help++;const el=box.parentNode.querySelector('.wtip');if(el){el.textContent=txt;el.classList.add('on');clearTimeout(tipT);tipT=setTimeout(()=>el.classList.remove('on'),2200)}cb.hint&&cb.hint(txt)};
 function lit(s){s.prog.setAttribute('stroke-dasharray',`${Math.min(s.len,T.i*3)} ${s.len+20}`);s.st.forEach(o=>{if(o.idx<=T.i&&!o.lit){o.lit=1;o.e.classList.add('wpop');o.e.setAttribute('filter','url(#wglow)')}})}
 function strokeDone(){const s=T.strokes[T.si];s.prog.setAttribute('stroke-dasharray',`${s.len+20} 0`);s.st.forEach(o=>{if(!o.lit){o.lit=1;o.e.classList.add('wpop')}});
  T.on=false;T.si++;T.i=0;cb.stroke&&cb.stroke();if(T.si>=T.strokes.length){T.done=true;T.si=T.strokes.length-1;T.draw();cb.done(T.help);return}T.draw()}
 function advance(p){const s=T.strokes[T.si],tl=tol(),win=Math.ceil(2.2*tl/3);let best=-1,bd=tl;
  for(let j=T.i;j<Math.min(s.pts.length,T.i+win);j++){const dd=dist(p,s.pts[j]);if(dd<bd){bd=dd;best=j}}
  if(best>T.i){T.i=best;lit(s);T.draw()}
  if((s.pts.length-1-T.i)*3<=tl*0.6)strokeDone();/* audit: stopping ~10px short used to leave her stuck with no message */
  else if(best<0&&dist(p,s.pts[T.i])>tl*3.2){T.on=false;T.draw();tip(T.mouse&&S.stick?'Oops! Click the twinkly star to carry on':'Oops! Go back to the twinkly star');}}
 svg.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});svg.addEventListener('touchstart',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
 const palm=ev=>ev.pointerType==='touch'&&((T.on&&T.ptype==='pen')||Date.now()-(window.__penAt||0)<1500||(ev.width>70&&ev.height>70));
 const penMark=ev=>{if(ev.pointerType==='pen')window.__penAt=Date.now()};['pointerdown','pointermove','pointerup'].forEach(t=>svg.addEventListener(t,penMark,true));
 svg.addEventListener('pointerdown',ev=>{if(T.done||T.demo||palm(ev))return;if(T.on&&T.pid!=null&&ev.pointerId!==T.pid)return;ev.preventDefault();T.ptype=ev.pointerType;const p=local(ev),s=T.strokes[T.si];
  if(dist(p,s.pts[T.i])<tol()*1.6){if(s.tap){T.i=s.pts.length-1;lit(s);strokeDone();return}T.on=true;T.pid=ev.pointerId;T.mouse=ev.pointerType==='mouse';try{if(!(T.mouse&&S.stick))svg.setPointerCapture(ev.pointerId)}catch(e){}T.draw()}
  else tip('Start at the twinkly star!')});
 svg.addEventListener('pointermove',ev=>{if(!T.on||T.done||ev.pointerId!==T.pid)return;if(ev.pointerType==='pen'&&ev.buttons===0)return;const evs=ev.getCoalescedEvents?ev.getCoalescedEvents():[];for(const e of(evs.length?evs:[ev])){if(!T.on||T.done)break;advance(local(e))}});
 const up=ev=>{if(ev.pointerId!==T.pid)return;if(T.on&&(ev.type==='pointercancel'||!(T.mouse&&S.stick))){T.on=false;T.draw()}};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 T.screenPts=si=>{const m=svg.getScreenCTM();return T.strokes[si].pts.map(([x,y])=>{const q=new DOMPoint(x,y).matrixTransform(m);return[q.x,q.y]})};
 T.playDemo=async()=>{if(T.demo)return;T.demo=true;const tok=R,tot=T.strokes.reduce((a,s)=>a+s.len,0),ms=Math.min(6,7000/tot)*(window.__fast?0.04:1);
  const rev=[],rider=sv('g',{},gTop);
  for(const s of T.strokes){const r=sv('path',{d:s.d,fill:'none',stroke:'#fff6c8','stroke-width':14,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.85,'stroke-dasharray':`0 ${s.len+20}`},gTop);rev.push(r);
   const t0=performance.now();await new Promise(res=>{const f=()=>{if(R!==tok||!svg.isConnected)return res();const k=Math.min(1,(performance.now()-t0)/(s.len*ms||1));r.setAttribute('stroke-dasharray',`${s.len*k} ${s.len+20}`);const idx=Math.round(k*(s.pts.length-1)),[x,y]=s.pts[idx];rider.innerHTML='';svUse('uni',x+10,y-34,88,rider);if(k>=1)res();else requestAnimationFrame(f)};f()});
   await wait(window.__fast?20:250)}
  await wait(window.__fast?20:500);rev.forEach(r=>r.remove());rider.remove();T.demo=false;T.demoDone=true;T.draw()};
 T.draw();return T}

/* ---------- Star Writing: play ---------- */
function wStart(s,i){const it=WSTG[s].items[i];R={w:'wri',s,i,it,q:0,got:0,len:WROUNDS,help:0};VIEW='play';document.body.dataset.v='wplay';setGround(null);
 app.innerHTML=`<section class="band play w-wri"><div class="ptop"><button class="icon" id="pback" aria-label="Back">${ico('back')}</button><div class="ppips" id="pp"></div><button class="icon" id="hear" aria-label="Hear it">${ico('ear')}</button></div>
 <p class="wprompt" id="prompt"></p><p class="sub" id="sub"></p><div class="wb"><div class="wtip"></div><div id="wbox"></div></div>
 <div class="wctl"><button class="big" id="watch">${ico('wand')} Watch the unicorn</button><button class="big" id="restart">${ico('arc')} Start again</button></div><div id="choices"></div></section>`;
 $('#pback').onclick=()=>go('wstage',s);$('#hear').onclick=()=>R&&say(R.line);
 $('#watch').onclick=()=>R&&R.T&&R.T.playDemo();$('#restart').onclick=()=>R&&wRound();
 wRound()}
function wRound(){const tok=R,it=R.it,m=R.q;pips();
 $('#prompt').textContent=wLabel(it);
 let sub=['Watch the unicorn, then join the stars!','Join the stars again!','Now on your own! Start at the star.'][m];if(innerHeight>innerWidth&&build(it.k,it.t).w>620)sub+=' Turn the iPad sideways to make it bigger.';$('#sub').textContent=sub;
 R.line=m===0?`${wSpoken(it)} Watch the unicorn write it. Then join the stars, starting at the twinkly star.`:m===1?`Lovely! Join the stars again.`:`Now on your own! Start at the star and follow the path.`;
 R.T=Tracer($('#wbox'),it,m===2?2:1,{done:h=>wRoundDone(h),stroke:()=>tone([700,940],.07),hint:t=>{const n=Date.now();if(!R.lastHint||n-R.lastHint>4000){R.lastHint=n;say(t.replace('Oops! ',''))}}});
 window.__wt=R.T;
 (async()=>{await say(R.line);if(R!==tok)return;if(m===0&&R.q===0&&R.T&&!R.T.on&&R.T.si===0&&R.T.i===0)R.T.playDemo()})()}
async function wRoundDone(h){const tok=R;R.help+=h;S.stars++;R.got++;R.q++;const t=WT(R.s,R.i);t.r++;t.h+=h;save();hud();pips();chime();
 const g=sv('g',{class:'wpop'},R.T.svg);const vb=R.T.svg.viewBox.baseVal;svUse(wSprite(R.it),vb.x+vb.width-70,110,110,g);
 $('#sub').textContent=praise();await Promise.all([say(praise()),wait(1500)]);if(R!==tok)return;
 if(R.q<R.len)wRound();else wFinish()}
function wFinish(){const r=R,t=WT(r.s,r.i),g=WSTG[r.s];let sticker=null,title='All done!',line='';t.d=1;
 const id='w-'+r.s;if(wDoneN(r.s)>=g.items.length&&!S.stickers.includes(id)){sticker=id;S.stickers.push(id)}
 if(sticker){title=r.s===WSTG.length-1?'Writing star!':'New sticker!';line=`Amazing, {KID}! You finished ${g.name}! Here is a sticker for your book.${r.s<WSTG.length-1?' '+WSTG[r.s+1].name+' is open!':''}`}
 else line=`Brilliant writing! Now ask a grown-up for a sheet, and write ${wLabel(r.it)} with a real pencil.`;
 save();celebrate(title,line,sticker,r.got,()=>go('wstage',r.s));
 const yay=$('#yay');if(yay){yay.insertAdjacentHTML('afterend',`<button class="big" id="wprint" style="margin-left:12px">${ico('heart')} Paper sheet</button>`);$('#wprint').onclick=()=>{ov.hidden=true;ov.innerHTML='';wSheet(r.it,()=>go('wstage',r.s))}}}

/* ---------- Star Writing: printable sheet ---------- */
function wSheet(it,back){const b=build(it.k,it.t),gap=60,cell=b.w+gap,per=Math.max(1,Math.floor(1200/cell)),rowH=360;
 let rows='';for(let r=0;r<5;r++){let g=`<g transform="translate(0,${r*rowH})">`;const ln=[[70,'#9ec5ff',2,'8 8'],[170,'#ffb3cf',2,'10 8'],[300,'#6b8fd6',3,''],[380,'#9ec5ff',2,'8 8']];
  g+=ln.map(([y,c,w,da])=>`<line x1="0" x2="1240" y1="${y}" y2="${y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${da}"/>`).join('');
  for(let k=0;k<per;k++){const x=20+k*cell;const model=r===0&&k===0,ghost=r<4;
   g+=`<g transform="translate(${x},0)">`;b.strokes.forEach((d,si)=>{const m=d.trim().split(/\s+/);
    if(ghost)g+=`<path d="${d}" fill="none" stroke="${model?'#7a6aa8':'#c4c4c4'}" stroke-width="${model?12:11}" stroke-linecap="round" stroke-linejoin="round" ${model?'':'stroke-dasharray="1 22"'}/>`;
    g+=`<circle cx="${m[1]}" cy="${m[2]}" r="11" fill="#ff5fa2"/>`;if(model||r===4)g+=`<text x="${+m[1]-30}" y="${+m[2]-14}" font-size="26" font-weight="700" fill="#ff5fa2" font-family="Fredoka">${si+1}</text>`});g+='</g>'}
  rows+=g+'</g>'}
 ov.innerHTML=`<div class="sheet"><h3>${spr(wSprite(it))}Write ${wLabel(it)}</h3><p>Start at the pink dot and follow the numbers. Trace the grey dots, then write your own on the last line.</p><svg class="rows" viewBox="0 30 1240 ${5*rowH}">${rows}</svg>
 <div class="sheetbar"><button class="big go" id="sp">${ico('heart')} Save to print</button><button class="big" id="sc">Close</button></div><p class="note" id="sn" style="text-align:center"></p></div>`;
 ov.hidden=false;
 const fileHTML=()=>`<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Write ${wLabel(it)}</title><style>@page{size:A4 portrait;margin:12mm}body{margin:0;font-family:'Trebuchet MS',sans-serif;color:#222}h1{font-size:26px;color:#6a3fb5;margin:0 0 4px}p{margin:0 0 10px;font-size:14px;color:#555}svg{width:100%;height:auto}</style></head><body><h1>Write ${wLabel(it)}</h1><p>Start at the pink dot and follow the numbers. Trace the grey dots, then write your own on the last line.</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 30 1240 ${5*rowH}">${rows.replace(/font-family="Fredoka"/g,'font-family="Trebuchet MS,sans-serif"')}</svg></body></html>`;
 $('#sp').onclick=async()=>{const n=$('#sn');let dl=null;try{dl=window.claude&&claude.use?await claude.use('downloads'):null}catch(e){}
  if(dl){try{await dl.save({filename:`writing-${wLabel(it).replace(/[^A-Za-z]+/g,'-')}.html`,data:fileHTML()});n.textContent='Saved. Open the file and print it from your browser (A4).'}catch(e){n.textContent=e&&e.code==='declined'?'Not saved.':'This viewer could not save the file. Take a screenshot of the sheet and print that instead.'}return}
  try{window.print();n.textContent='If no print window opened, take a screenshot of the sheet and print that instead.'}catch(e){n.textContent='Printing is blocked here. Take a screenshot of the sheet and print that instead.'}};
 $('#sc').onclick=()=>{ov.hidden=true;ov.innerHTML='';back&&back()}}
