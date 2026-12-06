/* Music notation engraved with real Bravura glyphs (SMuFL). Treble: bottom line E4 = step 0. Bass: bottom line G2 = step 0. */
(function(){
const P=PIC,t=P.t;const G=()=>window.FGLY;const INK='#1d1a24';
const glyph=(k,x,y,g,fill=INK)=>{const q=G()[k];if(!q)return '';const sc=g/360;return `<path d="${q.d}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc})" fill="${fill}"/>`};
const LET='CDEFGAB';
const step=(p,clef)=>{const m=/^([A-G])(\d)$/.exec(p);const n=LET.indexOf(m[1])+7*(+m[2]);return clef==='bass'?n-(LET.indexOf('G')+14):n-(LET.indexOf('E')+28)};
/* stave {clef, time:'3/4'|'C', notes:[{p:'G4',d:'w|h|q|e',acc:'#|b|n',dot:true,stac:true,col,lbl}], bars:[indexes after which to draw a bar line], dyn:'mf', w, key:[...]} */
P.reg('stave',o=>{const g=o.g||16,clef=o.clef||'treble',notes=o.notes||[];const top=70,ys=s=>top+4*g-s*g/2;let x=18;const W=o.w||Math.max(300,140+notes.length*62+(o.time?40:0));
 let s='';for(let i=0;i<5;i++)s+=`<line x1="12" x2="${W-14}" y1="${ys(i*2)}" y2="${ys(i*2)}" stroke="${INK}" stroke-width="1.6"/>`;
 s+=`<line x1="12" x2="12" y1="${ys(8)}" y2="${ys(0)}" stroke="${INK}" stroke-width="1.6"/>`;
 s+=clef==='bass'?glyph('fClef',x+4,ys(6),g):glyph('gClef',x+4,ys(2),g);x+=g*3.4;
 for(const a of o.key||[]){s+=glyph(a.acc==='b'?'accidentalFlat':'accidentalSharp',x,ys(step(a.p,clef)),g);x+=g*1.1}
 if(o.time){if(o.time==='C')s+=glyph('timeSigCommon',x,ys(4),g);else{const [a,b]=o.time.split('/');[...a].forEach((d,i)=>s+=glyph('timeSig'+d,x+i*g*1.8,ys(6),g));[...b].forEach((d,i)=>s+=glyph('timeSig'+d,x+i*g*1.8,ys(2),g))}x+=g*2.8}
 x+=g*0.8;const sp=o.space||(W-x-30)/Math.max(1,notes.length);
 notes.forEach((n,i)=>{const nx=x+i*sp+sp*0.3;if(n.rest){const R={w:['restWhole',6],h:['restHalf',4],q:['restQuarter',4],e:['rest8th',4]}[n.rest];s+=glyph(R[0],nx,ys(R[1]),g,n.col||INK);}
  else{const st=step(n.p,clef),y=ys(st),c=n.col||INK;
   for(let l=-2;l>=st;l-=2)s+=`<line x1="${nx-g*0.4}" x2="${nx+g*1.6}" y1="${ys(l)}" y2="${ys(l)}" stroke="${INK}" stroke-width="1.6"/>`;
   for(let l=10;l<=st;l+=2)s+=`<line x1="${nx-g*0.4}" x2="${nx+g*1.6}" y1="${ys(l)}" y2="${ys(l)}" stroke="${INK}" stroke-width="1.6"/>`;
   if(n.acc)s+=glyph({'#':'accidentalSharp',b:'accidentalFlat',n:'accidentalNatural'}[n.acc],nx-g*1.3,y,g,c);
   s+=glyph(n.d==='w'?'noteheadWhole':n.d==='h'?'noteheadHalf':'noteheadBlack',nx,y,g,c);
   const hw=(G()[n.d==='w'?'noteheadWhole':'noteheadBlack'].w)*g/360;
   if(n.d!=='w'){const up=st<4;const sx=up?nx+hw-0.8:nx+0.8;s+=`<line x1="${sx.toFixed(1)}" x2="${sx.toFixed(1)}" y1="${(y+(up?-2:2)).toFixed(1)}" y2="${(up?y-3.5*g:y+3.5*g).toFixed(1)}" stroke="${c}" stroke-width="1.8"/>`;
    if(n.d==='e')s+=glyph(up?'flag8thUp':'flag8thDown',sx-0.9,up?y-3.5*g:y+3.5*g,g,c)}
   if(n.dot)s+=glyph('augmentationDot',nx+hw+g*0.5,st%2===0?y-g/2:y,g,c);
   if(n.stac)s+=glyph(st<4?'articStaccatoBelow':'articStaccatoAbove',nx+hw/2-g*0.2,st<4?y+g*1.2:y-g*1.2,g,c);
   if(n.lbl)s+=t(nx+hw/2,ys(-5)+6,n.lbl,{fs:14,fw:700,hc:'#fffdf6'})}
  if((o.bars||[]).includes(i))s+=`<line x1="${(nx+sp*0.7).toFixed(1)}" x2="${(nx+sp*0.7).toFixed(1)}" y1="${ys(8)}" y2="${ys(0)}" stroke="${INK}" stroke-width="1.6"/>`});
 s+=`<line x1="${W-18}" x2="${W-18}" y1="${ys(8)}" y2="${ys(0)}" stroke="${INK}" stroke-width="1.6"/><line x1="${W-13}" x2="${W-13}" y1="${ys(8)}" y2="${ys(0)}" stroke="${INK}" stroke-width="4"/>`;
 if(o.dyn){let dx=x;for(const ch of o.dyn){const k={p:'dynamicPiano',f:'dynamicForte',m:'dynamicMezzo'}[ch];s+=glyph(k,dx,ys(-8),g);dx+=G()[k].w*g/360+1}}
 if(o.hairpin){const y=ys(-8)-4,x1=x+60,x2=W-40;s+=o.hairpin==='<'?`<path d="M${x2} ${y-8}L${x1} ${y}L${x2} ${y+8}" fill="none" stroke="${INK}" stroke-width="1.6"/>`:`<path d="M${x1} ${y-8}L${x2} ${y}L${x1} ${y+8}" fill="none" stroke="${INK}" stroke-width="1.6"/>`}
 if(o.cap)s+=t(W/2,22,o.cap,{fs:14,hc:'#fffdf6'});
 return P.wrap(W,top+4*g+(o.dyn||o.hairpin?96:70),s,{kind:'stave',alt:'music notation',src:'Engraved with Bravura (SMuFL) glyphs',bg:'#fffdf6'})});
/* note-value tree: semibreve = 2 minims = 4 crotchets = 8 quavers */
P.reg('noteValues',o=>{const g=13,rows=[['w',1,'semibreve: 4 beats'],['h',2,'minim: 2 beats'],['q',4,'crotchet: 1 beat'],['e',8,'quaver: half a beat']];let s='';
 rows.forEach(([d,n,l],r)=>{const y=40+r*62;for(let i=0;i<n;i++){const x=40+(i+0.5)*(380/n)-6;s+=glyph(d==='w'?'noteheadWhole':d==='h'?'noteheadHalf':'noteheadBlack',x,y,g);if(d!=='w'){s+=`<line x1="${x+G().noteheadBlack.w*g/360-0.8}" x2="${x+G().noteheadBlack.w*g/360-0.8}" y1="${y-2}" y2="${y-3.3*g}" stroke="${INK}" stroke-width="1.6"/>`;if(d==='e')s+=glyph('flag8thUp',x+G().noteheadBlack.w*g/360-1.6,y-3.3*g,g)}}s+=t(430,y+4,l,{a:'start',fs:13})});
 return P.wrap(600,280,s,{kind:'noteValues',alt:'note values',src:'Standard note values in 4/4 (crotchet beat)',bg:'#fffdf6'})});
})();
