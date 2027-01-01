/* six-lands bridge: wires the six new lands (window.LK modules) into the Starlight Map. Lives inside the map's main block. */
WORLDS.isl={name:'Adventure Isles',what:'Adventures',icon:'isl',disc:'#19b5a6',ring:'#c4fff6',sign:'✨'};
GROUNDS.isl=['#1d6b74','#134a55'];
const LVOX={fr:null};
function pickFr(){try{const vs=speechSynthesis.getVoices();const fr=vs.filter(v=>/^fr[-_]FR/i.test(v.lang));
 for(const n of['thomas','audrey','aurélie','amélie','marie','denise','vivienne','eloise','henri','google français']){const v=fr.find(v=>v.name.toLowerCase().includes(n));if(v){LVOX.fr=v;return}}
 LVOX.fr=fr[0]||vs.find(v=>/^fr/i.test(v.lang))||null}catch(e){}}
if('speechSynthesis' in window){pickFr();speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',pickFr)}
const inLand=()=>VIEW==='lands'||VIEW==='land';
function frSay(text){return new Promise(res=>{if(!S.voice||!text||!('speechSynthesis' in window))return res();const g=setTimeout(res,2500+text.length*110);
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='fr-FR';u.rate=.85;u.pitch=1.05;if(LVOX.fr)u.voice=LVOX.fr;u.onend=u.onerror=()=>{clearTimeout(g);res()};speechSynthesis.speak(u)}catch(e){clearTimeout(g);res()}})}
window.H={get S(){return S},save,
 /* 29 Dec 2026: «French» inside an English line is said in the French voice (French "why" questions and their cards:
    "Which is right for « la fleur »?", "une", "J'adore" were all said in the English voice) */
 say:(t,o={})=>{if(!inLand())return Promise.resolve();if(o.lang==='fr')return frSay(t);
  /* 30 Dec 2026: an English line in a French land with French words in it ("Which form of être goes with vous?") */
  if(window.TEACH&&TEACH.frAuto&&!/«/.test(String(t||'')))t=TEACH.frAuto(String(t||''));
  if(/«[^»]+»/.test(String(t||''))){const parts=String(t).split(/(«[^»]*»)/).map(x=>x.trim()).filter(x=>/[a-z0-9à-ÿ]/i.test(x));
   return parts.reduce((p,x)=>p.then(()=>x.startsWith('«')?frSay(x.replace(/[«»]/g,'').trim()):say(x.replace(/^[,:.;!?\s]+/,''))),Promise.resolve())}
  return say(t)},
 stop:stopTalk,right:chime,wrong:boop,fanfare,
 addStar(n=1){S.stars+=n;hud();save()},
 home(){go('lands')},
 audio(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC},
 voiceFor:l=>l==='fr'?LVOX.fr:ukVoice};
const ROOMS={pal:['clinic','maproom','time','animals'],lab:['green']};
const LNDS=()=>window.LK?Object.values(LK.LANDS).filter(L=>!L.hidden):[];
const lSkills=L=>{const ids=[];const walk=X=>X.STEPS.forEach(st=>st.skills.forEach(id=>ids.push([X.id,id])));walk(L);(ROOMS[L.id]||[]).forEach(r=>LK.LANDS[r]&&walk(LK.LANDS[r]));return ids};
const allSk=()=>window.LK?Object.values(LK.LANDS).flatMap(L=>L.STEPS.flatMap(st=>st.skills.map(id=>[L.id,id]))):[];
const LTOTAL=()=>allSk().length, LDONE=()=>allSk().filter(([l,id])=>(LK.skPassed?LK.skPassed(l,id):LK.sk(l,id).done)).length;/* 7 Dec: counts PASSED skills (competency), not the later-day check, so progress shows the day she earns it */
function landsHub(){setGround('isl');const Ls=LNDS();
 app.innerHTML=`<section class="band"><h2>✨ Adventure Isles</h2><p class="lede">${['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'][Ls.length]||Ls.length} islands to explore. Tap one!</p><div class="isles">${Ls.map(L=>{const sk=lSkills(L),d=sk.filter(([l,id])=>LK.sk(l,id).done).length;
  return `<button class="isle" data-l="${L.id}"><span class="ie">${L.icon}</span><span class="in">${L.name}</span><span class="iw">${L.what}</span><span class="meter"><i style="width:${window.PSHOW?PSHOW.pct(sk):(sk.length?d/sk.length*100:0)}%"></i></span></button>`}).join('')}</div></section>`;
 app.querySelectorAll('.isle').forEach(b=>b.onclick=()=>{const L=LK.LANDS[b.dataset.l];go('land',L.id)})}  /* the land's own home says its welcome: no second announcement */
function landOpen(id){const L=window.LK&&LK.LANDS[id];if(!L)return go('lands');setGround('isl');app.innerHTML='';L.open(app)}
{const _go=go,_world=world,_wp=worldProg;
 go=function(v,a){if(v==='lands'||v==='land'){stopTalk();endRounds();R=null;VIEW=v;ARG=a;document.body.dataset.v=v;window.scrollTo(0,0);hud();return v==='lands'?landsHub():landOpen(a)}return _go(v,a)};
 world=function(w){if(w==='isl'){VIEW='lands';document.body.dataset.v='lands';return landsHub()}return _world(w)};
 worldProg=function(w){return w==='isl'?[LDONE(),LTOTAL()]:_wp(w)};}
$('#homeBtn').onclick=()=>go(VIEW==='land'?'lands':VIEW==='splash'?'splash':'home');
/* Today's adventure hook: start the next unmastered step of a ladder subject's land. Returns false if there is nothing to start. */
/* each row lists its lands in ladder order: the first with an unfinished step starts (French: Lapin, then the Year 5/6 Grammar Café) */
const LSTART={fre:[['lapin','#lpGo'],['lapin2','#lcGo']]};
window.__LANDSTART=row=>{for(const e of LSTART[row]||[]){const L=window.LK&&LK.LANDS[e[0]];if(!L)continue;if(L.STEPS.every((st,i)=>(LK.stepPassed||LK.stepDone)(L,i)))continue;
 go('land',L.id);const b=app.querySelector(e[1]);if(!b)return false;b.click();return true}return false};
window.__ISLES={landsHub,landOpen,LDONE,LTOTAL,go:(v,a)=>go(v,a)};

