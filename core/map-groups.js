/* ---------- map groups: the home map shows three big places, not nine lands ----------
   Numbers holds the maths lands, Words holds reading, spelling and writing, Adventure Isles holds the six new lands.
   A 4-year-old sees three choices plus Today's adventure. Tapping a place opens its own small map. */
const GROUPS={
 num:{name:'Numbers',what:'Maths',icon:'star',disc:'#ff8a3d',ring:'#ffe0c7',lands:['add','sub','mul','div','fair'],
  say:'Numbers! Adding, taking away, times tables, sharing and the Rainbow Fair.',
  tall:{add:[330,400,1.3],sub:[950,400,1.3],mul:[330,830,1.3],div:[950,830,1.3],fair:[640,1220,1.1]},
  pos:{add:[210,560,.95],sub:[470,520,.95],mul:[720,470,.95],div:[965,420,.95],fair:[1100,650,.65]}},
 wrd:{name:'Words',what:'Reading and writing',icon:'book',disc:'#ff7eb6',ring:'#ffe0ef',lands:['rea','bee','wri'],
  say:'Words! Reading, spelling and writing.',
  tall:{rea:[330,450,1.4],wri:[950,450,1.4],bee:[640,920,1.4]},
  pos:{rea:[290,500,1],bee:[640,560,1],wri:[990,500,1]}}
};
for(const [k,G] of Object.entries(GROUPS))WORLDS['g-'+k]={name:G.name,what:G.what,icon:G.icon,disc:G.disc,ring:G.ring,sign:''};
let CURGRP=null,HOMEBTN=false;
const TALL=()=>innerHeight>innerWidth*1.05;
/* portrait iPad: a taller map, discs in two columns, no hills or trail across the middle */
function tallMap(pos){const svg=mapSVG(pos,false).replace('viewBox="0 170 1280 630"','viewBox="0 200 1280 1300"').replace(/<path d="M0 700[^>]*>/,'').replace(/<path d="M0 760[^>]*>/,'');return svg}
function openLand(w){
 if(w.startsWith('g-')){go('grp',w.slice(2));say(GROUPS[w.slice(2)].say);return}
 if(w==='fair'){go('fair');say('Rainbow Fair! Seven stalls of maths magic.');return}
 if(w==='bee'){go('bee');say('Bee Garden! Spelling and sentences.');return}
 go('world',w);const W=WORLDS[w];say(`${W.what}! Welcome to ${W.name}.`)}
function bindDiscs(){app.querySelectorAll('.wd').forEach(g=>{g.addEventListener('click',()=>openLand(g.dataset.w));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLand(g.dataset.w)}})})}
{const _wp=worldProg;
 worldProg=function(w){if(w.startsWith('g-')){let d=0,n=0;GROUPS[w.slice(2)].lands.forEach(x=>{const[a,b]=_wp(x);d+=a;n+=b});return[d,n]}return _wp(w)}}
{const _home=home;
 home=function(){CURGRP=null;_home();
  const lede=app.querySelector('.maphead .lede');if(lede)lede.textContent=lede.textContent.replace('Tap a land to play!','Where shall we go?');
  const wrap=app.querySelector('.mapwrap');if(!wrap)return;
  if(TALL()){wrap.innerHTML=tallMap({'g-num':[340,480,1.6],'g-wrd':[940,480,1.6],isl:[640,1000,1.6]});const me=$('#me');if(me)me.remove();bindDiscs();return}
  wrap.innerHTML=mapSVG({'g-num':[250,520,1.1],'g-wrd':[640,480,1.1],isl:[1030,520,1.1]});
  try{const p=piecesDone(),tr=$('#trail'),L=tr.getTotalLength(),pt=tr.getPointAtLength(L*Math.min(1,p/TOTAL));$('#me').setAttribute('transform',`translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`)}catch(e){$('#me').setAttribute('transform','translate(90,720)')}
  bindDiscs()}}
function grpView(k){const G=GROUPS[k];if(!G)return go('home');CURGRP=k;setGround(null);const[d,n]=worldProg('g-'+k);
 app.innerHTML=`<section class="band" style="padding-top:14px;padding-bottom:0"><div class="maphead"><div><h2>${G.name}</h2><p class="lede" style="margin:0">${d} of ${n} steps learned. Tap a land to play!</p></div><div class="mh-r"><button class="pill" id="gbk">${ico('back')} Back to the map</button></div></div><div class="mapwrap">${TALL()?tallMap(G.tall):mapSVG(G.pos,false)}</div></section>`;
 const me=$('#me');if(me)me.remove();
 $('#gbk').onclick=()=>go('home');bindDiscs()}
{const _go=go;
 go=function(v,a){
  if(v==='grp'){stopTalk();endRounds();R=null;VIEW=v;ARG=a;document.body.dataset.v=v;window.scrollTo(0,0);hud();return grpView(a)}
  // leaving a land with its own back button returns to that land's place on the map, not the top
  if(v==='home'&&!HOMEBTN&&CURGRP&&['world','table','fair','bee','wstage'].includes(VIEW))return go('grp',CURGRP);
  HOMEBTN=false;return _go(v,a)}}
{const b=$('#homeBtn'),_h=b.onclick;b.onclick=e=>{HOMEBTN=true;CURGRP=VIEW==='land'?CURGRP:null;_h(e)}}
window.__GROUPS={GROUPS,go:(v,a)=>go(v,a)};
/* test hook: find a land's disc, opening its place on the map first if needed */
window.__wd=w=>{let e=document.querySelector(`.wd[data-w="${w}"]`);if(e)return e;const k=Object.keys(GROUPS).find(k=>GROUPS[k].lands.includes(w));if(k){go('grp',k);e=document.querySelector(`.wd[data-w="${w}"]`)}return e};
/* turning the iPad redraws the map in the right shape */
{let t=0,was=TALL();addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{const now=TALL();if(now!==was&&(VIEW==='home'||VIEW==='grp')){was=now;go(VIEW,ARG)}was=now},250)})}
