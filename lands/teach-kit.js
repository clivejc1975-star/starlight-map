/* Teaching kit: helpers and method pictures shared by the lessons (teach-*.js). Loads after core/teach.js.
   Pictures use the picture thread's window.PIC when it offers the kind, and fall back to these simple drawings. */
(function(){
const T=TEACH,strip=T.strip;
const fmt=n=>{n=+n;return (n<0?'-':'')+Math.abs(n).toLocaleString('en-GB',{maximumFractionDigits:6})};
const num=s=>+String(s).replace(/,/g,'').replace(/−/g,'-');
const nums=s=>(String(s).replace(/−/g,'-').match(/-?\d[\d,]*(\.\d+)?/g)||[]).map(x=>+x.replace(/,/g,''));
T.fmt=fmt;T.num=num;T.nums=nums;
/* the item's right answer as text, whatever engine it came from */
T.A=it=>{if(!it)return '';if(it.ch){const c=it.ch.find(c=>String(c.v)===String(it.ans));return strip(c?c.s||c.h:'')}if(it.opts)return strip(it.hear&&it.hear[it.ans]||it.opts[it.ans]);if(it.seq)return it.word||it.seq.join(' ');if(typeof it.sum==='string'||typeof it.sum==='number')return strip(it.word||it.sum);return ''};
T.Q=it=>it?strip([it.big,it.sub,it.line,it.say].filter(Boolean).join(' · ')):'';
T.choices=it=>it&&it.ch?it.ch.map(c=>strip(c.s||c.h)):it&&it.opts?it.opts.map((o,i)=>strip(it.hear&&it.hear[i]||o)):[];
/* beats */
T.b=(text,html,o={})=>Object.assign({text,say:strip(o.say||text),html},o);
T.rv=(text,html,o={})=>T.b(text,html,Object.assign({reveal:true},o));
/* a lesson from a concept intro + the walk-through on a fresh example. Her last step is to choose the answer herself. */
T.les=(intro,walk,o={})=>ex=>{const out=(intro||[]).map(x=>typeof x==='string'?T.b(x):x);if(!ex||!walk)return out;let w=[];try{w=walk(ex)||[]}catch(e){}
 const pre=w.filter(x=>!x.reveal),ch=T.choices(ex),a=T.A(ex);
 out.push(...pre);
 if(ch.length>=2&&a&&ch.includes(a)&&!o.noTap){const opts=ch.slice(0,4);out.push({text:o.ask||'So which is the answer? You choose!',say:o.ask||'So which is the answer? You choose!',html:o.askHtml?o.askHtml(ex):`<div class="tv-big">${strip(ex.big||ex.say||'')}</div>`,tap:{opts:opts.map(x=>T.esc(x)),ans:opts.indexOf(a),no:'Not that one. Look at the steps again.'}})}
 else out.push(...w.filter(x=>x.reveal));
 return out};
T.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* walk-through from lines: [text, html?] ... the last line reveals */
T.lines=(arr,o={})=>arr.filter(Boolean).map((x,i,a)=>{const [t,h]=Array.isArray(x)?x:[x];return T.b(t,h,{reveal:i===a.length-1&&!o.noReveal})});
/* spot the mistake: a worked method with one wrong line. Works for any walk whose lines end in a result. */
T.mistake=(key,o={})=>()=>{const g=T.genFor(key);let ex,w;for(let k=0;k<30;k++){ex=g();if(ex&&!ex.__why){try{w=T.U[key].walk(ex)}catch(e){w=null}if(w&&w.filter(x=>/\d/.test(strip(x.text))).length>=2)break}w=null}
 if(!w)return T.fallbackWhy(key,ex);
 const L=w.map(x=>strip(x.text)).filter(Boolean);const cand=L.map((t,i)=>i).filter(i=>/\d/.test(L[i]));const bad=cand[Math.floor(Math.random()*cand.length)];
 const m=[...L[bad].matchAll(/-?\d[\d,]*(\.\d+)?/g)].pop();const v=num(m[0]);const nv=Number.isInteger(v)?v+(Math.random()<.5?1:-1)*(Math.abs(v)>=100?10:1):+(v+0.1).toFixed(3);
 const wrongLine=L[bad].slice(0,m.index)+fmt(nv)+L[bad].slice(m.index+m[0].length);const L2=L.slice();L2[bad]=wrongLine;
 const opts=L2.map((_,i)=>'Step '+(i+1));
 return{say:'Spot the mistake! Which step went wrong?',html:`<div style="font-size:22px;margin-bottom:8px">${T.esc(T.Q(ex))}</div><ol style="text-align:left;font-size:22px;line-height:1.5;margin:0">${L2.map(t=>`<li>${T.esc(t)}</li>`).join('')}</ol>`,
  opts,ans:bad,why:`Step ${bad+1} should say: ${L[bad]}`}};
T.fallbackWhy=(key,ex)=>{const a=T.A(ex),ch=T.choices(ex).filter(x=>x!==a);return{say:`Ben says the answer to "${T.Q(ex)}" is ${ch[0]}. Is Ben right?`,opts:['Yes, Ben is right','No, it is '+a],ans:1,why:'Work it through step by step: it is '+a+'.'}};
/* "which is true" understanding question from a list of [statement, true?] */
T.tf=(say,rows)=>()=>{const t=rows.filter(r=>r[1]),f=rows.filter(r=>!r[1]);const right=t[Math.floor(Math.random()*t.length)];const wrong=f.sort(()=>Math.random()-.5).slice(0,2);
 const opts=[right,...wrong].sort(()=>Math.random()-.5);return{say,opts:opts.map(r=>r[0]),ans:opts.indexOf(right),why:right[2]||right[0]}};
/* a fixed multiple-choice understanding question: [say, right, [wrong...], because] */
T.mc=(say,right,wrong,why,html)=>()=>{const opts=[right,...wrong].sort(()=>Math.random()-.5);return{say,html,opts,ans:opts.indexOf(right),why}};
T.mcs=list=>list.map(x=>T.mc(...x));

/* ---------- pictures ---------- */
const V=T.v={};
const pic=(kind,p)=>window.PIC&&PIC.has&&PIC.has(kind)?PIC.fig(kind,p):null;
V.chips=(a,cls='')=>`<div class="tv-row">${a.map(x=>`<span class="tv-chip ${cls}">${x}</span>`).join('')}</div>`;
V.steps=a=>`<div class="tv-row" style="flex-direction:column">${a.map(x=>`<div class="ts tv-eq">${x}</div>`).join('')}</div>`;
V.big=s=>`<div class="tv-big">${s}</div>`;
V.nl=(from,to,jumps=[],o={})=>{const P=pic('numberLine',{from,to,jumps,marks:o.marks});if(P)return P;
 const W=760,H=150,x=v=>40+(v-from)/(to-from||1)*(W-80);const tick=o.step||(()=>{const r=to-from;return r<=20?1:r<=100?10:r<=1000?100:Math.pow(10,Math.floor(Math.log10(r))-0)})();
 let s=`<svg class="tv-nl" viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%"><line x1="30" y1="110" x2="${W-30}" y2="110" stroke="#c8c6ff" stroke-width="4"/>`;
 const hot=[...(o.marks||[]),...jumps.map(j=>j[1])].map(x);for(let v=Math.ceil(from/tick)*tick;v<=to;v+=tick)s+=`<line x1="${x(v)}" y1="100" x2="${x(v)}" y2="120" stroke="#c8c6ff" stroke-width="3"/>${(to-from)/tick<=20&&!hot.some(h=>Math.abs(h-x(v))<34)?`<text x="${x(v)}" y="143" fill="#e6e4ff" font-size="20" text-anchor="middle">${fmt(v)}</text>`:''}`;
 (o.marks||[]).forEach(v=>s+=`<circle cx="${x(v)}" cy="110" r="9" fill="#ff5fa2"/><text x="${x(v)}" y="143" fill="#ffe48a" font-size="21" font-weight="700" text-anchor="middle">${fmt(v)}</text>`);
 jumps.forEach((j,i)=>{const a=x(j[0]),b=x(j[1]),m=(a+b)/2,h=Math.min(80,20+Math.abs(b-a)/3);s+=`<g class="ts"><path d="M${a} 104 Q${m} ${104-h*1.6} ${b} 104" fill="none" stroke="${['#ffe48a','#7cd6ff','#ff8fc0','#7dffb0'][i%4]}" stroke-width="4"/><text x="${m}" y="${100-h*0.85}" fill="#fff" font-size="22" font-weight="700" text-anchor="middle">${j[2]||((j[1]>j[0]?'+':'−')+fmt(Math.abs(j[1]-j[0])))}</text><circle cx="${b}" cy="110" r="8" fill="#ffe48a"/><text x="${b}" y="143" fill="#ffe48a" font-size="20" font-weight="700" text-anchor="middle">${fmt(j[1])}</text></g>`});
 return s+'</svg>'};
V.pv=(n,cols,hi)=>{const P=pic('placeValue',{n,cols,hi});if(P)return P;const names=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];
 const d=String(Math.abs(Math.trunc(n))).split('');const k=Math.max(cols||0,d.length);while(d.length<k)d.unshift('');
 return `<div class="tv-pv">${d.map((x,i)=>{const p=k-1-i;return `<div style="${hi===p?'border-color:#ffe48a;background:rgba(255,228,138,.2)':''}"><small>${names[p]}</small><b style="font-size:40px">${x}</b></div>`}).join('')}</div>`};
/* column method: op '+' shows carries, op '-' shows exchanges; upTo = how many result columns to show (from the right) */
V.col=(a,b,op,upTo)=>{const r=op==='+'?a+b:a-b;const n=Math.max(String(a).length,String(b).length,String(r).length);
 const D=x=>String(x).padStart(n,' ').split('');const da=D(a),db=D(b),dr=D(r);const show=upTo===undefined?n:upTo;const mark=Array(n).fill('');
 if(op==='+'){let c=0;for(let i=n-1;i>=0;i--){const s=(+da[i]||0)+(+db[i]||0)+c;c=s>=10?1:0;if(c&&i>0&&n-i<=show)mark[i-1]='1'}}
 else{const x=da.map(v=>+v||0);for(let i=n-1;i>=0;i--){if(n-i>show)break;if(x[i]<(+db[i]||0)){let j=i-1;while(j>=0&&x[j]===0)j--;if(j<0)break;x[j]--;mark[j]=String(x[j]);for(let k=j+1;k<i;k++){x[k]=9;mark[k]='9'}x[i]+=10;mark[i]=String(x[i])}}}
 const td=(v,c='')=>`<td class="${c}">${v===' '?'':v}</td>`;
 return `<table class="tv-col"><tr>${td('','cy')}${mark.map(v=>td(v,'cy')).join('')}</tr><tr>${td('')}${da.map(v=>td(v)).join('')}</tr><tr>${td(op==='+'?'+':'−')}${db.map(v=>td(v)).join('')}</tr><tr class="ln">${td('')}${dr.map((v,i)=>td(n-i<=show?v:'')).join('')}</tr></table>`};
V.frac=(n,d,o={})=>{const P=pic('fractionBar',{n,d,shade:n});if(P)return P;const w=Math.min(600,Math.max(240,d*60));
 return `<svg viewBox="0 0 ${w+10} 80" width="${w+10}" style="max-width:100%">${Array.from({length:d},(_,i)=>`<rect x="${5+i*w/d}" y="10" width="${w/d}" height="56" fill="${i<n?o.c||'#ff8fc0':'#262b7a'}" stroke="#fff" stroke-width="3"/>`).join('')}</svg>`};
V.dots=(n,o={})=>`<div class="tv-row" style="max-width:${o.w||420}px">${Array.from({length:n},(_,i)=>`<span style="width:${o.s||34}px;height:${o.s||34}px;border-radius:50%;background:${(o.c||[])[i]||'#ffe48a'};display:inline-block;${i&&o.gap&&i%o.gap===0?'margin-left:18px':''}"></span>`).join('')}</div>`;
V.arr=(r,c,o={})=>`<div style="display:grid;grid-template-columns:repeat(${c},${o.s||26}px);gap:6px">${Array.from({length:r*c},(_,i)=>`<span style="width:${o.s||26}px;height:${o.s||26}px;border-radius:50%;background:${['#ff8fc0','#ffe48a','#7cd6ff','#7dffb0'][Math.floor(i/c)%4]}"></span>`).join('')}</div>`;
V.bar=(parts,total)=>{const P=pic('barModel',{parts,total});if(P)return P;const sum=parts.reduce((s,p)=>s+(+p.v||1),0);
 return `<div style="width:min(680px,100%)">${total!==undefined?`<div style="border:3px solid #ffe48a;border-radius:10px;padding:6px;text-align:center;font-size:26px;margin-bottom:6px">${total}</div>`:''}<div style="display:flex;gap:4px">${parts.map((p,i)=>`<div style="flex:${+p.v||1};border:3px solid #7cd6ff;border-radius:10px;padding:8px 4px;text-align:center;font-size:24px;background:${['rgba(255,143,192,.25)','rgba(124,214,255,.25)','rgba(255,228,138,.25)','rgba(125,255,176,.25)'][i%4]}">${p.label??p.v}</div>`).join('')}</div></div>`};
V.clock=(h,m,o={})=>{const P=pic('clock',{h,m});if(P)return P;const a=m*6,b=(h%12)*30+m/2;
 return `<svg viewBox="0 0 200 200" width="${o.w||190}"><circle cx="100" cy="100" r="92" fill="#fff8e6" stroke="#ff8fc0" stroke-width="8"/>${Array.from({length:12},(_,i)=>{const t=(i+1)*30*Math.PI/180;return `<text x="${100+72*Math.sin(t)}" y="${108-72*Math.cos(t)}" font-size="19" font-weight="700" text-anchor="middle" fill="#2b2350">${i+1}</text>`}).join('')}${o.ticks?Array.from({length:60},(_,i)=>{const t=i*6*Math.PI/180;return `<line x1="${100+86*Math.sin(t)}" y1="${100-86*Math.cos(t)}" x2="${100+(i%5?82:78)*Math.sin(t)}" y2="${100-(i%5?82:78)*Math.cos(t)}" stroke="#2b2350" stroke-width="${i%5?1:2}"/>`}).join(''):''}<line x1="100" y1="100" x2="${100+46*Math.sin(b*Math.PI/180)}" y2="${100-46*Math.cos(b*Math.PI/180)}" stroke="#2b2350" stroke-width="9" stroke-linecap="round"/><line x1="100" y1="100" x2="${100+70*Math.sin(a*Math.PI/180)}" y2="${100-70*Math.cos(a*Math.PI/180)}" stroke="#ff4f98" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#2b2350"/></svg>`};
V.emo=(e,n,o={})=>`<div class="tv-row" style="font-size:${o.size||44}px;max-width:${o.w||520}px">${Array.from({length:n},(_,i)=>`<span class="${o.stage?'ts':''}" style="${o.fade&&i>=o.fade?'opacity:.25':''}">${Array.isArray(e)?e[i]:e}</span>`).join('')}</div>`;
V.table=(rows,o={})=>`<table style="border-collapse:collapse;font-size:${o.fs||24}px;margin:auto">${rows.map((r,i)=>`<tr>${r.map(c=>`<td style="border:2px solid #7cd6ff;padding:6px 12px;${i===0&&o.head?'font-weight:700;color:#ffe48a':''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
V.pic=pic;
})();
/* ---------- knowledge skills (Academy banks and other fact questions) ----------
   T.bank(key,{y, lesson:[beats], because:{'exact question text':'the reason, in one or two short sentences'}, why:[...]})
   Wrong answer: the lesson beat that best matches the question (method or memory hook), then the reason, then the answer.
   Understanding: "why is it X?" with the real reason against reasons from other questions, plus any authored why questions. */
(function(){const T=TEACH,strip=T.strip;
const STOP=new Set('the a an and or of to in is are was what which who why how do does did for on at by with it its this that from as be can you your into than then their they there these those most many much one'.split(' '));
const kw=s=>new Set(strip(s).toLowerCase().match(/[a-z]{3,}/g)?.filter(w=>!STOP.has(w)).map(w=>w.replace(/(ing|es|s)$/,''))||[]);
T.bestBeat=(beats,text)=>{const k=kw(text);let best=null,bs=0;for(const x of beats){const kb=kw((x.text||'')+' '+(x.say||''));let s=0;k.forEach(w=>{if(kb.has(w))s++});if(s>bs){bs=s;best=x}}return best};
T.bank=(key,spec)=>{const qOf=Q=>Q.key||Q.say;
 const walk=Q=>{const a=T.A(Q),q=qOf(Q);const bc=spec.because&&spec.because[q];const beats=(spec.lesson||[]).map(x=>typeof x==='string'?T.b(x):x);const best=T.bestBeat(beats,q+' '+a);
  const out=[];if(best)out.push(T.b(best.text,best.html,{say:best.say}));else out.push(T.b(spec.cue||'Think about what you learned. Which answer fits best?'));
  if(bc)out.push(T.b('Think it through: '+bc));
  out.push(T.rv(`So the answer is: ${a}.`));return out};
 const whyAuto=()=>{const L=LK.LANDS[key.split(':')[1]];const id=key.split(':')[2];const items=(L&&L.BANK&&L.BANK[id]||[]).filter(it=>spec.because&&spec.because[it[0]]);
  if(items.length<3)return T.mc('Why do we check each answer before choosing?','So we pick the one that really fits',['To finish faster','Because the first one is always right'],'Checking each answer stops silly mistakes.')();
  const sh=items.slice().sort(()=>Math.random()-.5);const it=sh[0];const right=spec.because[it[0]];const wr=sh.slice(1).map(x=>spec.because[x[0]]).filter(x=>x!==right).slice(0,2);
  const opts=[right,...wr].sort(()=>Math.random()-.5);return{say:`${it[0]} The answer is ${it[1]}. Which reason explains it?`,opts,ans:opts.indexOf(right),why:right}};
 return T.add(key,{y:spec.y,lesson:spec.lesson,walk,cue:spec.cue,because:spec.because,why:[whyAuto,...(spec.why||[])]})};
})();
