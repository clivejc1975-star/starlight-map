/* ---------- navigation ---------- */
let VIEW='splash',ARG=null,R=null;
function hud(){$('#starN').textContent=String(S.stars)}
/* audit 5 Dec: leaving a page ends any isles round, so a late answer can't put a question back over the page she went to */
function endRounds(){try{for(const L of Object.values(window.LK&&LK.LANDS||{}))L.R=null}catch(e){}}
function go(v,a){stopTalk();endRounds();R=null;VIEW=v;ARG=a;document.body.dataset.v=v;window.scrollTo(0,0);hud();({splash,home,world,table,stickers,parent:wParent,wstage,fair:fairWorld,bee:beeWorld})[v](a)}
$('#homeBtn').onclick=()=>go(VIEW==='splash'?'splash':'home');
{let t=0;const b=$('#gu');const st=e=>{e.preventDefault();clearTimeout(t);try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('hold');t=setTimeout(()=>{b.classList.remove('hold');go('parent')},1500)};const en=()=>{clearTimeout(t);b.classList.remove('hold')};b.addEventListener('pointerdown',st);['pointerup','pointerleave','pointercancel'].forEach(x=>b.addEventListener(x,en));b.addEventListener('contextmenu',e=>e.preventDefault());b.onclick=()=>{if(VIEW!=='parent')say('Ask a grown-up to press and hold.')}}

const GROUNDS={base:['#232769','#171a4d'],add:['#2a8a6a','#1e6b52'],sub:['#1d4f8f','#143a6b'],mul:['#2b2f7a','#1c1f5c'],div:['#4a2f6e','#2f1d4f'],wri:['#3b2f7a','#251d5c'],rea:['#5a2f7a','#3d1f5c']};
function setGround(w){const g=$('#ground');if(!w){g.innerHTML='';return}const[a,b]=GROUNDS[w]||GROUNDS.base;g.innerHTML=`<svg viewBox="0 0 1280 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 Q320 20 640 70 T1280 50 V300 H0Z" fill="${a}"/><path d="M0 200 Q400 120 800 170 T1280 160 V300 H0Z" fill="${b}"/></svg>`}
const TRAIL='M90 720 C260 640 260 520 420 500 S640 600 760 470 S900 300 1080 330';
const ISLPOS=window.__ISLPOS||[118,335];
function mapSVG(only,trail=true){const pos=only||{isl:ISLPOS,add:[250,600],sub:[520,500],mul:[800,430],div:[1080,300],wri:[300,292],rea:[585,258],fair:[995,655],bee:[1165,585],...(window.__MAPPOS||{})};
 const discs=Object.entries(pos).map(([w,[x,y]])=>{const W=WORLDS[w],[d,n]=worldProg(w),C=2*Math.PI*104;
  return `<g class="wd" data-w="${w}" transform="translate(${x},${y})${only&&only[w][2]?' scale('+only[w][2]+')':w==='fair'||w==='bee'?' scale(.62)':w==='wri'?' scale(.8)':w==='rea'?' scale(.72)':w==='isl'?' scale(.7)':''}" tabindex="0" role="button" aria-label="${W.what}"><circle r="124" fill="${W.disc}" opacity=".16"/><circle r="104" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="10"/><circle r="104" fill="none" stroke="#ffe48a" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(C*d/n).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90)"/><circle class="disc" r="90" fill="${W.disc}" stroke="${W.ring}" stroke-width="5"/><use href="#s-${W.icon}" x="-62" y="-68" width="124" height="124"/><text class="wl" y="150">${W.name} ${W.sign}</text><text class="ws" y="180">${W.what}: ${d} of ${n} steps</text></g>`}).join('');
 return `<svg class="map" viewBox="0 170 1280 630" preserveAspectRatio="xMidYMax slice" role="group" aria-label="Map of {KID}'s lands"><path d="M0 700 Q300 560 640 640 T1280 560 V800 H0Z" fill="#232769"/><path d="M0 760 Q360 660 700 730 T1280 680 V800 H0Z" fill="#171a4d"/>${trail?'':'<!--'}<path id="trail" d="${TRAIL}" fill="none" stroke="#ffe48a" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round" opacity=".9"/>${trail?'':'-->'}${discs}<g id="me"><g class="me"><use href="#s-uni" x="-50" y="-98" width="100" height="100"/></g></g></svg>`}

function splash(){setGround('base');app.innerHTML=`<section class="band hero">${spr('uni','sp big')}<h2>{KID}'s Starlight Map</h2><p class="lede">Adding, taking away, times tables, sharing, writing and reading, under the stars.</p><button class="play-big" id="pl">▶ Play!</button></section>`;
 $('#pl').onclick=()=>{tone([523,784]);go('home');say('Hello {KID}! Welcome to your Starlight Map. Where shall we go tonight?')}}

function worldProg(w){if(w==='wri')return[wAllDone(),WTOTAL];if(w==='rea')return[rAllDone()+(LADS['f-rw']?nPassed('f-rw'):0),RSTG.reduce((n,g)=>n+g.items.length,0)+STORY.length+(LADS['f-rw']?LADS['f-rw'].length:0)];if(w==='bee'){let d=0,n=0;BEE.forEach(f=>{d+=nPassed('f-'+f.id);n+=f.steps.length});return[d,n]}if(w==='fair'){let d=0,n=0;FAIR.forEach(f=>{d+=nPassed('f-'+f.id);n+=f.steps.length});return[d,n]}if(LADS[w])return[nPassed(w),LADS[w].length];let d=0;ORDER.forEach(k=>d+=TB(w,k).done);return[d,ORDER.length*(w==='mul'?3:2)]}
function home(){setGround(null);const p=piecesDone();
 app.innerHTML=`<section class="band" style="padding-top:14px;padding-bottom:0"><div class="maphead"><div><h2>{KID}'s Starlight Map</h2><p class="lede" style="margin:0">${p+wAllDone()+rAllDone()+LDONE()+STALLS.reduce((s,f)=>s+nPassed('f-'+f.id),0)} of ${TOTAL+WTOTAL+RSTG.reduce((n,g)=>n+g.items.length,0)+STORY.length+LTOTAL()+STALLS.reduce((s,f)=>s+f.steps.length,0)} steps learned. Tap a land to play!</p></div><div class="mh-r"><button class="big go tadvb" id="tadv">${spr('uni','sp')} Today's adventure!</button><button class="pill" id="stk">${spr('heart')} My stickers (${S.stickers.length})</button></div></div><div class="mapwrap">${mapSVG()}</div></section>`;
 $('#tadv').onclick=()=>adventure();
 try{const tr=$('#trail'),L=tr.getTotalLength(),pt=tr.getPointAtLength(L*Math.min(1,p/TOTAL));$('#me').setAttribute('transform',`translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`)}catch(e){$('#me').setAttribute('transform','translate(90,720)')}
 const open=w=>{if(w==='fair'){go('fair');say('Rainbow Fair! Seven stalls of maths magic.');return}if(w==='bee'){go('bee');say('Bee Garden! Spelling and sentences.');return}go('world',w);const W=WORLDS[w];say(`${W.what}! Welcome to ${W.name}.`)};
 app.querySelectorAll('.wd').forEach(g=>{g.addEventListener('click',()=>open(g.dataset.w));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(g.dataset.w)}})});
 $('#stk').onclick=()=>{go('stickers');say('Your sticker book!')}}

function world(w){if(w==='wri')return wLand();if(w==='rea')return rLand();if(w==='fair')return fairWorld();if(w==='bee')return beeWorld();const FW=w.startsWith('f-')?STALLS.find(f=>'f-'+f.id===w):null;setGround(FW?'base':w);const W=FW?{what:FW.what,sign:'✦',name:FW.name}:WORLDS[w];let tiles='';
 if(LADS[w]){const L=LADS[w];
  tiles=L.map((l,i)=>{const open=stepOpen(w,i),s=ST(w,i),done=!!s.p,c=RB[i%7],ok=s.h.slice(-10).reduce((a,b)=>a+b,0);
   return `<button class="tile ${open?'':'lock'}" style="--c:${c}" data-i="${i}">${done?spr('crown','sp cr'):''}${open?'':`<svg class="lk"><use href="#i-lock"/></svg>`}<span class="num">${i+1}</span><span class="nm">${l.name}</span><span class="meter"><i style="width:${done?100:ok/9*100}%"></i></span></button>`}).join('')}
 else{const st=w==='mul'?MSTG:DSTG;
  tiles=ORDER.map((k,i)=>{const open=tableOpen(w,k),t=TB(w,k),c=RB[i%7];
   return `<button class="tile ${open?'':'lock'}" style="--c:${c}" data-k="${k}">${t.done>=st.length?spr('crown','sp cr'):''}${open?'':`<svg class="lk"><use href="#i-lock"/></svg>`}<span class="num">${k}</span><span class="nm">${NAMES[k]}</span><span class="pips">${st.map((_,s)=>`<i class="${s<t.done?'on':''}"></i>`).join('')}</span></button>`}).join('')}
 const hint=w==='div'?'Each sharing island opens when you finish the same times table in Unicorn Castle.':w==='mul'?(passed('add',4)?'Start with 2, 10 and 5. The tricky ones come last.':'The castle opens when you finish Add within 20 in Bunny Meadow.'):'Finish a step to open the next one.';
 app.innerHTML=`<section class="band"><h2>${W.what} ${W.sign} ${W.name}</h2><p class="lede">${hint}</p><div class="tiles">${tiles}</div>${FW?`<div class="row" style="margin-top:22px"><button class="pill" id="bkf">${ico('back')} Back to ${FW.land==='bee'?'Bee Garden':FW.land==='rea'?'Rainbow Road':'Rainbow Fair'}</button></div>`:''}</section>`;if(FW)$('#bkf').onclick=()=>FW.land==='rea'?go('world','rea'):go(FW.land==='bee'?'bee':'fair');
 app.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{
  if(b.dataset.i!==undefined){const i=+b.dataset.i;if(b.classList.contains('lock')){say(window.LIT&&!LIT.gateOK(w,i)?'This one opens when you can read more words on Rainbow Road!':'Finish the step before first!');b.animate([{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'none'}],300);return}startLevel(w,i)}
  else{const k=+b.dataset.k;if(b.classList.contains('lock')){say(w==='div'?`Finish the ${k} times table in Unicorn Castle first!`:!passed('add',TREQ[k])?`First finish ${ADD[TREQ[k]].name} in Bunny Meadow!`:'Finish the island before first!');b.animate([{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'none'}],300);return}go('table',{w,k});say(`The ${k} times table. ${NAMES[k]}! Pick a game.`)}})}

function table({w,k}){setGround(w);const st=w==='mul'?MSTG:DSTG,t=TB(w,k);
 app.innerHTML=`<section class="band"><h2>${w==='mul'?'The '+k+' times table':'Sharing by '+k}</h2><p class="lede">${NAMES[k]}${w==='mul'?` · ${known('mul',k)} of 12 magic stars sparkle`:` · ${known('div',k)} of 12 feast plates done`}</p>
 <div class="tiles">${st.map((s,i)=>{const open=S.unlockAll||i<=t.done;return `<button class="tile stage ${open?'':'lock'}" style="--c:${RB[(i*2)%7]}" data-s="${i}">${i<t.done?spr('crown','sp cr'):''}${open?'':`<svg class="lk"><use href="#i-lock"/></svg>`}${spr(s.icon(k))}<span class="nm" style="font-size:22px">${s.name}</span></button>`}).join('')}</div>
 <div class="row" style="margin-top:22px"><button class="pill" id="bk">${ico('back')} Back to ${WORLDS[w].name}</button></div></section>`;
 $('#bk').onclick=()=>go('world',w);
 app.querySelectorAll('.stage').forEach(b=>b.onclick=()=>{const s=+b.dataset.s;if(b.classList.contains('lock')){say(`Play ${st[t.done].name} first!`);return}startStage(w,k,s)})}

