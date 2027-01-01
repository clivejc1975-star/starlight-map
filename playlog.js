/* Play log (15 Dec 2026, iPad build only). Notes the signals that show something is wrong while she plays, and sends them
   to the family's PRIVATE store (Firebase project starlight-log: the iPad can only ADD entries; nobody can read them back
   through the public API; only the nightly fixer reads them, with a key that is never in this app).
   No camera, no microphone, nothing she types. Her name is replaced by {KID} before anything is stored.
   What it notes:
     errors      script errors and failed promises, with a snapshot of the screen
     voice       every spoken line: recorded clip played, or no recording (robotic live voice), or sound blocked, or cut off
     media       audio/picture files that fail to load
     layout      text or buttons off the screen edge, clipped text, answers below the screen
     taps        what she tapped; a burst of taps in one place (frustration); replay taps
     answers     right / wrong (from the app's own chime and boop), and the same question wrong twice (most have 3 choices: she was guessing)
     idle        a question left untouched for a minute
     report      a grown-up's report: pressing Grown-ups keeps a snapshot of that moment; the grown-ups page has Report a problem
   Everything waits in the iPad's own database (IndexedDB, never the storage her progress uses) and is sent when online.
   Nothing here may ever break the app: every hook is wrapped in try/catch. */
(function(){
'use strict';
var EP='https://firestore.googleapis.com/v1/projects/starlight-log/databases/(default)/documents/inbox';
/* 24 Dec 2026 (found by the nightly run): every entry since the log went live had an EMPTY app version: this file loads before
   pwa.js, which holds the version, and the page itself never names it. So nobody could tell which build she was on. Now the
   version is read when it is known (pwa.js sets window.__APPV; the offline cache name is the fallback) and a 'ver' event says it. */
var APPV='';function appv(){try{if(!APPV){var w=window.__APPV;if(w&&/^sm-[0-9a-f]{10}$/.test(w))APPV=w}if(!APPV){var m=/sm-[0-9a-f]{10}/.exec(document.documentElement.innerHTML);if(m)APPV=m[0]}}catch(e){}return APPV}
function verLater(){try{if(appv()){ev('ver',{app:appv()});return}
 if(window.caches&&caches.keys)caches.keys().then(function(k){if(APPV)return;for(var i=0;i<k.length;i++)if(/^sm-[0-9a-f]{10}$/.test(k[i])){APPV=k[i];ev('ver',{app:appv(),via:'cache'});return}ev('ver',{app:'',via:'none'})}).catch(function(){})}catch(e){}}
if(document.readyState==='complete')setTimeout(verLater,0);else window.addEventListener('load',function(){setTimeout(verLater,0)});
var ON=function(){try{return localStorage.getItem('kid-playlog')!=='off'}catch(e){return true}};
var T0=Date.now(),now=function(){return Date.now()};
var LID=(function(){try{var k=localStorage.getItem('kid-logid');if(!k){k=Math.random().toString(36).slice(2,10)+now().toString(36);localStorage.setItem('kid-logid',k)}return k}catch(e){return 'x'}})();
var SID=now().toString(36)+Math.random().toString(36).slice(2,6);
/* ---------- her name, sealed (16 Dec 2026, the parent gave her name). The public site must never carry her name, so it
   is sealed (AES-GCM) under this iPad's own private random id; only her iPad can open it. Used only when no name was
   typed on the grown-ups page; stores it and reloads once. Made by seal_name.py in the private play-log tools. ---------- */
var SEALS=[{"iv": "U/wQ5550o9EDUzzU", "ct": "XbkVUAYdPCFBOixe/ZOVQnhHktI7fA=="}];
(async function(){try{if(localStorage.getItem('kid-name')||!SEALS.length||!(window.crypto&&crypto.subtle))return;var lid=localStorage.getItem('kid-logid');if(!lid)return;
 var te=new TextEncoder(),b64=function(x){return Uint8Array.from(atob(x),function(c){return c.charCodeAt(0)})};
 var key=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',te.encode(lid+'|starlight-name')),'AES-GCM',false,['decrypt']);
 for(var i=0;i<SEALS.length;i++){try{var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(SEALS[i].iv),additionalData:te.encode('starlight')},key,b64(SEALS[i].ct));
   var n=new TextDecoder().decode(pt).replace(/[{}<>]/g,'').trim();if(!n)continue;localStorage.setItem('kid-name',n);localStorage.setItem('kid-name-src','sealed');
   if(localStorage.getItem('kid-name')===n)location.reload();return}catch(e){}}}catch(e){}})();
/* ---------- her name never leaves the iPad ---------- */
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
/* 16 Dec: only a name typed on the iPad is private. The build's default name ("Star") is not, and scrubbing it turned
   "Starlight" and "Start at the star" into {KID}. A typed name is matched as a whole word only. */
function scrub(s){if(typeof s!=='string')return s;try{var typed=localStorage.getItem('kid-name');var n=typed&&typed.trim();
 if(n&&n.length>1&&n!=='{KID}')s=s.replace(new RegExp('(^|[^A-Za-z\u00C0-\u024F])'+esc(n)+'(?![A-Za-z\u00C0-\u024F])','gi'),'$1{KID}')}catch(e){}return s}
function cut(s,n){s=scrub(String(s==null?'':s));return s.length>n?s.slice(0,n)+'…':s}
/* ---------- the queue: IndexedDB, so it can never fill the storage that keeps her progress ---------- */
var DBP=null;
function db(){return DBP||(DBP=new Promise(function(ok){try{var r=indexedDB.open('starlight-playlog',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('q',{autoIncrement:true})};r.onsuccess=function(){ok(r.result)};r.onerror=function(){ok(null)}}catch(e){ok(null)}}))}
function put(rec){return db().then(function(d){if(!d)return;return new Promise(function(ok){try{var t=d.transaction('q','readwrite');t.objectStore('q').add(rec);t.oncomplete=t.onerror=t.onabort=function(){ok()}}catch(e){ok()}})})}
function all(){return db().then(function(d){if(!d)return [];return new Promise(function(ok){try{var out=[],t=d.transaction('q','readonly'),c=t.objectStore('q').openCursor();
 c.onsuccess=function(){var x=c.result;if(x){out.push({k:x.key,v:x.value});x.continue()}else ok(out)};c.onerror=function(){ok(out)}}catch(e){ok([])}})})}
function del(keys){return db().then(function(d){if(!d||!keys.length)return;return new Promise(function(ok){try{var t=d.transaction('q','readwrite'),s=t.objectStore('q');keys.forEach(function(k){s.delete(k)});t.oncomplete=t.onerror=t.onabort=function(){ok()}}catch(e){ok()}})})}
/* ---------- events ---------- */
/* the app's own current screen (VIEW is set by go() and by startLevel and other screens directly) */
function cv(){try{return String(typeof VIEW!=='undefined'?VIEW:VIEWN)}catch(e){return VIEWN}}
var EV=[],VIEWN='',ARGN='',QN=0,QWRONG=0,LASTTAP=null,SNAPS_TODAY=0,LASTSNAP={};
function ev(type,o){if(!ON())return;o=o||{};o.e=type;o.t=now()-T0;o.v=cv();if(ARGN)o.a=ARGN;EV.push(o);if(window.__plTap)try{window.__plTap.push(o)}catch(x){}if(EV.length>=150)flushEv()}
function flushEv(){if(!EV.length)return Promise.resolve();var b={kind:'ev',sid:SID,t0:T0,ev:EV};EV=[];return put(b)}
/* ---------- the screen, as it is (the nightly run rebuilds it pixel for pixel from the same app version) ---------- */
function insets(){try{var p=document.createElement('div');p.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(p);var c=getComputedStyle(p),r=[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft].map(parseFloat);p.remove();return r}catch(e){return null}}
async function gz(s){try{if(window.CompressionStream){var st=new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'));var ab=await new Response(st).arrayBuffer(),u=new Uint8Array(ab),b='';for(var i=0;i<u.length;i+=32768)b+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return {z:'gz',b:btoa(b)}}}catch(e){}return {z:'',b:s}}
var P0=Promise.resolve();
function snap(reason,extra){try{if(!ON())return P0;var day=new Date().toDateString(),k=reason+'|'+cv()+'|'+ARGN;
 var gr=reason==='report';if(SNAPS_TODAY>=60&&!gr)return P0;if(LASTSNAP[k]&&now()-LASTSNAP[k]<120000&&!gr)return P0;LASTSNAP[k]=now();SNAPS_TODAY++;
 var c=document.documentElement.cloneNode(true);c.querySelectorAll('script,#kgate').forEach(function(n){n.remove()});
 /* what she typed is not kept (inputs keep their length only) */
 c.querySelectorAll('input,textarea').forEach(function(n){var v=n.value||n.getAttribute('value')||'';n.setAttribute('value',v.replace(/./g,'•'));});
 /* live state the cloned HTML loses */
 var live=document.querySelectorAll('#app *'),cl=c.querySelectorAll('#app *');
 for(var i=0;i<live.length&&i<cl.length&&i<4000;i++){var L=live[i];if(L.tagName==='CANVAS'){cl[i].setAttribute('data-pl-canvas',L.width+'x'+L.height)}if(L.scrollTop||L.scrollLeft)cl[i].setAttribute('data-pl-scroll',L.scrollLeft+','+L.scrollTop)}
 var meta={reason:reason,at:now(),w:scrW(),h:scrH(),lw:innerWidth,lh:innerHeight,dpr:devicePixelRatio,sx:scrollX,sy:scrollY,ins:insets(),view:cv(),arg:ARGN,app:appv(),
  orient:(screen.orientation&&screen.orientation.type)||'',ua:navigator.userAgent,extra:extra||null};
 var html=scrub('<!DOCTYPE html>'+c.outerHTML);
 ev('snap',{reason:reason});
 return gz(html).then(function(z){return put({kind:'snap',sid:SID,meta:meta,z:z.z,html:z.b})}).then(function(){schedule(4000)})}catch(e){return P0}}
/* ---------- errors ---------- */
addEventListener('error',function(e){try{
 if(e.target&&e.target!==window&&e.target.tagName){var t=e.target;ev('media',{tag:t.tagName,src:cut(t.currentSrc||t.src||t.href||'',160)});return}
 ev('err',{msg:cut(e.message,300),src:cut(e.filename,120),ln:e.lineno,col:e.colno,stack:cut(e.error&&e.error.stack,1200)});snap('error',{msg:cut(e.message,200)})}catch(x){}},true);
addEventListener('unhandledrejection',function(e){try{var r=e.reason;ev('err',{msg:cut('promise: '+(r&&r.message||r),300),stack:cut(r&&r.stack,1200)});snap('error',{msg:cut(r&&r.message||r,200)})}catch(x){}});
/* ---------- views ---------- */
function setView(v,a){VIEWN=String(v||'');ARGN=a==null?'':cut(typeof a==='object'?JSON.stringify(a):a,60);QWRONG=0;idleArm();setTimeout(layout,700);setTimeout(layout,2500)}
try{if(typeof go==='function'){var go1=go;go=function(v,a){var r=go1.apply(this,arguments);try{ev('view',{to:String(v),arg:cut(a==null?'':typeof a==='object'?JSON.stringify(a):a,60)});setView(v,a)}catch(e){}return r}}}catch(e){}
try{VIEWN=window.VIEW||''}catch(e){}
/* a question screen changes without a view change: watch the answers box */
var lastQ='',RIDS=null,RIDN=0;try{RIDS=new WeakMap()}catch(e){}
/* 22 Dec 2026, third pass (found by tests/midaudit.js): (1) an island question is its question object, not its words: some islands
   ask every question with the same words, so a new question looked like the same one; (2) a ladder or reading question ends when
   the next one is on screen, not when the game counts it done: during the praise the old answers are still showing, and a
   walk-through for the finished question opens there; (3) the reading sound stones, the Next pill and taps on answer slots are not answers (a slot tap reset the miss count, so a
   walk-through after 3 misses looked like one after 2). */
var LRID=-1,LRAW='',LKEY='',LCH=null;
function chNode(){var c=document.querySelector('#choices');return c?(c.firstElementChild||c):null}
function oid(o){if(!RIDS||!o||typeof o!=='object')return 0;var n=RIDS.get(o);if(!n){n=++RIDN;RIDS.set(o,n)}return n}
function qkey(){try{var Q=window.__lkQ;if(Q&&document.querySelector('.lk-q'))return 'K|'+oid(Q)+'|'+String(Q.__tk||'')+'|'+String(Q.say||'').slice(0,60);
 var p=document.querySelector('#app h2, #app .q, #app .prompt, #app #q');
 var r=null;try{r=(typeof R!=='undefined'&&R&&typeof R==='object')?R:null}catch(x){}
 /* a ladder or reading question is one question until it is finished (tile answers change __ans at every tile); a new round is a new R */
 if(r&&(typeof r.q==='number'||typeof r.i==='number')&&document.querySelector('#choices')){var rid=oid(r);
  var raw='L|'+rid+'|'+String(r.w||'')+':'+String(r.s==null?'':r.s)+':'+String(r.q==null?'':r.q)+':'+String(r.i==null?'':r.i);
  var ch=chNode();if(rid!==LRID){LRID=rid;LRAW=raw;LKEY=raw;LCH=ch;return raw}
  if(raw===LRAW){LCH=ch;return LKEY}
  if(ch!==LCH){LRAW=raw;LKEY=raw;LCH=ch}return LKEY}
 var a=window.__ans;return String(a)+'|'+(p?p.textContent.slice(0,60):'')}catch(e){return ''}}
var lastV='';
setInterval(function(){try{var vv=cv();if(vv!==lastV){if(lastV&&vv!==VIEWN)ev('view',{to:vv,via:'direct'});lastV=vv;if(vv!==VIEWN){VIEWN=vv;idleArm()}}}catch(e){}},700);
function tchK(){try{var t=window.__tch;return t?(t.mode||'')+':'+(t.key||'')+':'+t.i:''}catch(e){return ''}}var lastT='';
/* 22 Dec 2026, second pass. A grown-up found the mid-answer tutorial before the log did, because the log could not see it: it
   never recorded a teach card opening or closing, and a hear-button tap that opened one made no boop, so not even a wrong
   answer showed. The log must find every fault itself. Now:
   - every teach card is logged when it opens ('card': why it opened, the question, tiles or steps already done, wrong answers
     before it on this question and in a row, the tap just before it and how long before) and when it closes ('cardx': how,
     beats seen, time open);
   - any card, other overlay, hint strip or spoken teach line that starts while an answer is part-way done is an 'interrupt'
     event with a snapshot (by design a card may open mid-answer only after 3 misses in a row, or from Show me how);
   - wrong and right answers are taken from every route a game reports them (the boop and chime, H.wrong for the islands,
     rWrong for reading, TEACH.res when a question is finished), so a walk-through with no wrong answer before it is
     visible too (triage: certain fault, either the app or the log is wrong). */
var BOOPRUN=0,SHOWT=0,LASTTAPT=0,QT=now(),JUDGET=0,LASTWRONG=0,ACC=0,CARD=null,WHY=null,CTRLT=0;
try{document.addEventListener('click',function(e){try{var t=e.target;if(!t||!t.closest)return;
 if(t.closest('#tchBtn,.tch-b,.tch-card-b'))SHOWT=now();
 if(CARD){if(t.closest('#tX'))CARD.how='x';else if(t.closest('#tNext'))CARD.how='next'}}catch(x){}},true)}catch(e){}
/* tiles or steps already placed in a multi-tap answer (0 when the answer is finished) */
function midPlaced(){try{var d=document,n=0;
 /* only what is on screen: a screen left behind in the page (hidden) is not her answer */
 var V=function(sel){var e=d.querySelector(sel);return e&&e.getClientRects().length?e:null};
 var C=function(sel){return [].filter.call(d.querySelectorAll(sel),function(x){return x.getClientRects().length}).length};
 if(V('#choices .bub.tile-l')||V('#choices.pad')){if(window.__ans!==-2)n+=C('#choices .bub.used')+C('#scene .cs.on')}
 if(V('.lp-tile')){if(window.__tile!==-1)[].forEach.call(d.querySelectorAll('.lp-slot'),function(x){if(x.getClientRects().length&&x.textContent.trim())n++})}
 if(V('#lbT')){if(window.__ans!==undefined)n+=C('#lbS span')}
 if(V('.pl-order')){if(window.__order)n+=C('.pl-order .lk-opt.yes')}
 return n}catch(e){return 0}}
/* any other game: a tap on an answer control that the game neither marks right nor wrong is a step of a part-done answer */
var CHOICE='.bub,.lk-opt,.lp-tile,[data-v],[data-i],[data-p],[data-j],.tile,.key,.lk-opts button,#choices button,#lkO button,#pzO button';
var AREA='#choices,#scene,#lkO,#pzO,.lk-panel,.lk-opts';
/* 29 Dec 2026: 'I read it!' and other big go-on buttons are not a step of an answer (they made false interrupts) */
var NOTCHOICE='#rdone,.big.go,.cnt,.slot,.lp-slot,.stone,.lk-pill,#lpNext,.hearb,.lk-say,.ear2,[data-say],.hear,.say,.lk-hear,#hear,#tch,#tchBtn,.tch-b,.tch-card-b';
/* 26 Dec 2026: tapping the answer she just got right again, during the praise, is not a step of a new answer */
var LASTC=null,LASTCT=0,RIGHTC=null,RIGHTQN=-1;function ckey(c){try{return c.tagName+'|'+(c.getAttribute('data-v')||'')+'|'+(c.textContent||'').trim().slice(0,40)}catch(e){return ''}}
function accTap(el,t){try{if(!el||!el.closest)return;if(el.closest(NOTCHOICE)||isReplay(el)){CTRLT=t;return}var c=el.closest(CHOICE);if(!c||!c.closest(AREA)){if(hit(el))CTRLT=t;return}var qn=QN;
 var ck=ckey(c);if(RIGHTC&&ck===RIGHTC&&qn===RIGHTQN){CTRLT=t;return}LASTC=ck;LASTCT=t;
 setTimeout(function(){try{if(JUDGET<t&&QN===qn&&!window.__tch){ACC++;BOOPRUN=0}}catch(x){}},650)/* a tap core/tapfix.js rescues is judged ~420 ms after the finger lifts */}catch(e){}}
function busy(){syncQ();return {placed:midPlaced(),acc:ACC}}
var ISNAP=-1;
function interrupt(what,o){try{o=o||{};var x={what:what};for(var k in o)if(o[k]!==undefined)x[k]=o[k];ev('interrupt',x);
 if(ISNAP!==QN){ISNAP=QN;snap('interrupt',{what:what,key:o.key||'',placed:o.placed,acc:o.acc,run:o.run})}}catch(e){}}
/* 22 Dec 2026 (found by tests/midaudit.js): the walk-through for a 3rd tile miss opens a few ms BEFORE that miss's boop, so the
   card saw 2 misses and looked like a mid-answer fault. A miss in the first 400 ms of a card is the miss that opened it. */
function markWrong(src){try{var t=now();JUDGET=t;var own=CARD&&!CARD.sent&&t-CARD.t<400;if(window.__tch&&!own){ev('cardwrong',{src:src});return}if(t-LASTWRONG<400)return;LASTWRONG=t;ACC=0;
 BOOPRUN++;QWRONG++;if(own){CARD.run=BOOPRUN;CARD.wq=QWRONG}ev('wrong',{q:cut(lastQ,90),tap:LASTTAP,n:QWRONG,run:BOOPRUN,src:src});if(QWRONG===2)snap('wrong2',{q:cut(lastQ,90)})}catch(e){}}
var LASTRIGHT=0;
/* a right step (a tile in the right place) is not the end of the question: the question change resets the counts */
function markRight(src){try{var t=now();JUDGET=t;BOOPRUN=0;if(LASTC&&t-LASTCT<1500){RIGHTC=LASTC;RIGHTQN=QN}if(window.__tch)return;if(t-LASTRIGHT<1500)return;LASTRIGHT=t;ev('right',{q:cut(lastQ,90),n:QWRONG,src:src})}catch(e){}}
/* teach cards: why each one opened, and what was on screen at that moment */
function openCard(opt,beats){try{var b=busy(),w=WHY&&now()-WHY.t<2000?WHY:null;WHY=null;var show=now()-SHOWT<6000;
 var c={mode:opt.mode||'lesson',key:cut(opt.key||'',80),why:show?'show':w?w.why:'other',full:w&&w.full?1:undefined,n:beats.length,q:cut(lastQ,90),placed:b.placed,acc:b.acc,
  tap:LASTTAP,ms:LASTTAPT?now()-LASTTAPT:undefined,wq:QWRONG,run:BOOPRUN,sinceq:now()-QT,t:now(),i:0,how:'',mid:!!(b.placed||b.acc)};
 if(CARD)closeCard(CARD,'replaced');CARD=c;setTimeout(function(){sendCard(c)},400);return c}catch(e){return null}}
function sendCard(c){try{if(c.sent)return;c.sent=1;
 ev('card',{mode:c.mode,key:c.key,why:c.why,full:c.full,n:c.n,q:c.q,placed:c.placed,acc:c.acc,tap:c.tap,ms:c.ms,wq:c.wq,run:c.run,sinceq:c.sinceq});
 if(c.mid)interrupt('card',{mode:c.mode,key:c.key,why:c.why,placed:c.placed,acc:c.acc,run:c.run,tap:c.tap,ms:c.ms});
 else if(c.mode==='walk'&&c.why!=='show'&&c.wq===0)snap('nowrongcard',{key:c.key,why:c.why})}catch(e){}}
function closeCard(c,how){try{if(!c||c.closed)return;sendCard(c);c.closed=1;if(CARD===c)CARD=null;ev('cardx',{mode:c.mode,key:c.key,how:how||c.how||'other',seen:c.i+1,n:c.n,ms:now()-c.t})}catch(e){}}
setInterval(function(){try{if(CARD&&window.__tch&&window.__tch.i>CARD.i)CARD.i=window.__tch.i}catch(e){}},300);
function hookTeach(){try{var T=window.TEACH;if(!T||!T.play||T.play.__pl)return;var L0=T.lesson,W0=T.walk,P0=T.play,C0=T.close;
 if(L0)T.lesson=function(key,cur,why){WHY={why:why==='show'?'show':why==='again'?'again':'start',t:now()};return L0.apply(this,arguments)};
 if(W0)T.walk=function(key,item,full){WHY={why:'wrong',full:!!full,t:now()};return W0.apply(this,arguments)};
 T.play=function(beats,opt){var c=beats&&beats.length?openCard(opt||{},beats):null;var p=P0.apply(this,arguments);if(c)Promise.resolve(p).then(function(){closeCard(c)},function(){closeCard(c)});return p};T.play.__pl=1;
 if(C0)T.close=function(){var c=CARD;var r=C0.apply(this,arguments);if(c&&!window.__tch)closeCard(c,'closed');return r};
 if(T.res&&!T.res.__pl){var R0=T.res;T.res=function(key,first){if(first)markRight('res');else if(!QWRONG){syncQ();if(!QWRONG)markWrong('res')}/* a custom screen that reports a miss only when the question ends (float or sink) */return R0.apply(this,arguments)};T.res.__pl=1}}catch(e){}}
hookTeach();
/* the islands and reading report wrong answers through their own functions too */
try{if(window.H&&H.wrong&&!H.wrong.__pl){var hw=H.wrong;H.wrong=function(){markWrong('island');return hw.apply(this,arguments)};H.wrong.__pl=1}}catch(e){}
try{if(typeof rWrong==='function'&&!rWrong.__pl){var rw=rWrong;rWrong=function(){markWrong('reading');return rw.apply(this,arguments)};rWrong.__pl=1}}catch(e){}
/* other overlays, and the hint strip, appearing while an answer is part-way done */
var OVS=[],HINT=null,HINTTX='',HINTQ=-1,ovT=0;
function odesc(c){try{return cut((c.tagName||'').toLowerCase()+(c.id?'#'+c.id:'')+(c.className&&typeof c.className==='string'?'.'+c.className.trim().split(/\s+/).slice(0,2).join('.'):''),60)}catch(e){return ''}}
function ovScan(){ovT=0;try{var W=innerWidth,H2=innerHeight,vis=[];
 [].forEach.call(document.body.children,function(c){if(c.id==='tch'||c.id==='app'||c.id==='sky'||c.id==='kgate'||/^(SCRIPT|STYLE|TEMPLATE|LINK)$/.test(c.tagName)||c.hidden)return;
  var cs=getComputedStyle(c);if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden'||cs.pointerEvents==='none')return;var r=c.getBoundingClientRect();if(r.width*r.height<W*H2*0.4)return;vis.push(c)});
 vis.forEach(function(c){if(OVS.indexOf(c)>=0)return;var b=busy(),own=now()-CTRLT<1500,d=odesc(c);ev('overlay',{el:d,placed:b.placed,acc:b.acc,own:own?1:undefined,tap:LASTTAP,ms:LASTTAPT?now()-LASTTAPT:undefined,q:cut(lastQ,90)});
  if((b.placed||b.acc)&&!own)interrupt('overlay',{el:d,placed:b.placed,acc:b.acc,run:BOOPRUN,tap:LASTTAP})});
 OVS.forEach(function(c){if(vis.indexOf(c)<0)ev('overlayx',{el:odesc(c)})});OVS=vis;
 /* the hint strip is re-drawn with the question; only a NEW hint (other words) part-way through an answer is an interruption */
 var h=document.getElementById('tchH');if(h&&h!==HINT){HINT=h;var tx=cut(h.textContent||'',200),b2=busy();if(!(tx===HINTTX&&HINTQ===QN)&&(b2.placed||b2.acc))interrupt('hint',{tx:tx,placed:b2.placed,acc:b2.acc,run:BOOPRUN,tap:LASTTAP});HINTTX=tx;HINTQ=QN}else if(!h)HINT=null}catch(e){}}
try{new MutationObserver(function(){if(!ovT)ovT=setTimeout(ovScan,60)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})}catch(e){}
/* a teach line that starts while an answer is part-way done (and no card already logged for it) */
function teachLine(tx){try{var teach=!!window.__tch||(window.__tchOwn||0)>0;if(!teach)return false;var b=busy();
 if((b.placed||b.acc)&&!(CARD&&CARD.mid))interrupt('line',{tx:cut(tx,120),placed:b.placed,acc:b.acc,run:BOOPRUN,card:CARD?CARD.mode:undefined});return true}catch(e){return false}}
setInterval(function(){try{var t=tchK();if(t!==lastT){lastT=t;if(t)setTimeout(layout,800)}}catch(e){}},700);
/* 22 Dec 2026, blind spots found by the audit (tests/midaudit.js and the play-log README):
   - progress that fails to save: store.js swallows the error, so nothing on screen or in the log showed it
   - the app freezing: a frozen page sends nothing, so a gap in the heartbeat is logged once it comes back */
try{var SI=Storage.prototype.setItem;if(!SI.__pl){Storage.prototype.setItem=function(k,v){try{return SI.call(this,k,v)}catch(e){try{ev('savefail',{k:cut(String(k),40),n:String(v).length,err:cut(e&&e.name||String(e),40)});snap('savefail')}catch(x){}throw e}};Storage.prototype.setItem.__pl=1}}catch(e){}
var BEAT=now(),BEATH=document.hidden;setInterval(function(){try{var t=now(),gap=t-BEAT;if(!document.hidden&&!BEATH&&gap>4000)ev('stall',{ms:gap,q:cut(lastQ,90),card:CARD?CARD.mode:undefined});BEAT=t;BEATH=document.hidden}catch(e){}},1000);
/* the question change is checked again whenever something needs it (a card, hint or overlay at the start of a new question
   must not see the last question's steps), and every 700 ms */
function syncQ(){try{var k=qkey();if(k!==lastQ){lastQ=k;QN++;RIGHTC=null;QWRONG=0;ACC=0;BOOPRUN=0;QT=now();if(k!=='undefined|')ev('q',{q:cut(k,90)});setTimeout(layout,600)}}catch(e){}}
setInterval(syncQ,700);
/* ---------- answers (the app's own sounds: chime = right, boop = wrong). Most questions have 3 choices, so 2 wrong on one question = guessing ---------- */
try{if(typeof tone==='function'){var tone1=tone;tone=function(fs){try{var s=(fs||[]).join(',');
 if(s==='660,880,1320')markRight('chime');else if(s==='330,262')markWrong('boop');else if(s==='700,940')ev('traceok',{})}catch(e){}return tone1.apply(this,arguments)}}}catch(e){}
/* ---------- voice: every line, and what actually played ---------- */
var SPK=0,speaking=0;
try{var N=window.NARR;if(N&&N.speak&&!N.speak.__pl){var sp1=N.speak;N.speak=function(text,lang,isCur,live){var tl=teachLine(text),id=++SPK,t=now(),m0=N.misses.length,ac=(function(){try{return (window.AC&&window.AC.state)||''}catch(e){return ''}})();speaking++;
 return Promise.resolve(sp1.apply(this,arguments)).then(function(r){speaking--;var miss=N.misses.slice(m0);
  var cutoff=!!(isCur&&!isCur());
  ev('say',{id:id,l:lang,teach:tl?1:undefined,tx:cut(text,160),r:r===true?'rec':r==='none'?'none':'part',ms:now()-t,cut:cutoff||undefined,ac:ac!=='running'?ac:undefined,live:miss.length?miss.map(function(x){return cut(x,120)}):undefined});
  if(r==='none')snap('novoice',{tx:cut(text,120)});return r},function(e){speaking--;ev('say',{id:id,tx:cut(text,160),r:'fail',err:cut(e&&e.message||e,120)});throw e})};N.speak.__pl=1}}catch(e){}
/* no recorded narrator (the laptop app, tests): teach lines are seen as they are asked for */
try{if(!window.NARR&&typeof say==='function'&&!say.__pl){var say0=say;say=function(t){teachLine(t);return say0.apply(this,arguments)};for(var k0 in say0)if(Object.prototype.hasOwnProperty.call(say0,k0))say[k0]=say0[k0];say.__pl=1;window.say=say}}catch(e){}
/* lone phoneme recordings (phonics) */
try{if(window.PHA&&PHA.play){var ph1=PHA.play;PHA.play=function(id){return Promise.resolve(ph1.apply(this,arguments)).then(function(r){if(r===false)ev('phfail',{id:String(id)});return r})}}}catch(e){}
/* ---------- taps ---------- */
var TAPS=[];
/* 22 Dec 2026: a tile's own 🔊 hear button is its own control (it was logged as a tap on the tile, so every tile tap looked like a replay) */
var TSEL='.cnt,#scene.cntbox,.hearb,.lk-say,button,a,.bub,[data-v],[onclick],label,input,select,textarea,canvas,.btn,.card,.tile';
function hit(el){try{var b=el&&el.closest&&el.closest(TSEL);return b&&b!==document.body&&b!==document.documentElement?b:null}catch(e){return null}}
function desc(el){try{var b=hit(el)||el;var t=(b.innerText||b.getAttribute('aria-label')||b.getAttribute('title')||'').trim().replace(/\s+/g,' ');
 return cut((b.tagName||'').toLowerCase()+(b.id?'#'+b.id:'')+(b.className&&typeof b.className==='string'?'.'+b.className.trim().split(/\s+/).slice(0,2).join('.'):'')+(b.dataset&&b.dataset.v!=null?'[v='+b.dataset.v+']':'')+(t?' "'+t.slice(0,30)+'"':''),90)}catch(e){return ''}}
/* 16 Dec: a replay is a tap on a replay/sound BUTTON itself, not on a card whose text has a sound icon somewhere in it;
   a drag (tracing a letter, drawing) is a stroke, not a tap, so it is never a dead tap */
var REPLAY=/replay|again|hear|listen|🔊|🔈|🔁/i;
function isReplay(el){try{if(el.closest('.hearb,.lk-say,.ear2'))return true;var b=el.closest('button,a,[role=button]');if(!b||b===document.body)return false;
 /* 22 Dec: an answer tile with its own little 🔊 inside is a tile, not a replay button (only the 🔊 itself is) */
 var tx=(b.innerText||'');if(b.querySelector('.hearb,.lk-say,.ear2'))tx=tx.replace(/\uD83D[\uDD08-\uDD0A]/g,'');
 return REPLAY.test((b.getAttribute('aria-label')||'')+' '+(b.getAttribute('title')||'')+' '+tx.slice(0,40))}catch(e){return false}}
var DOWN=null;
addEventListener('pointerdown',function(e){try{if(!ON())return;idleArm();LASTTAP=desc(e.target);LASTTAPT=now();DOWN={x:e.clientX,y:e.clientY,t:now(),el:e.target}}catch(x){}},true);
addEventListener('pointerup',function(e){try{if(!ON()||!DOWN)return;var d0=DOWN;DOWN=null;var x=Math.round(d0.x),y=Math.round(d0.y);
 var moved=Math.hypot(e.clientX-d0.x,e.clientY-d0.y);var d=desc(d0.el);
 if(moved>12){ev('stroke',{x:x,y:y,len:Math.round(moved),el:d});return}
 var live=!!hit(d0.el);accTap(d0.el,d0.t);
 ev('tap',{x:x,y:y,el:d,dead:live?undefined:1,ms:now()-d0.t,mv:Math.round(moved)||undefined});
 if(isReplay(d0.el))ev('replay',{el:d});
 TAPS.push({t:now(),x:x,y:y});TAPS=TAPS.filter(function(p){return now()-p.t<2000});
 var near=TAPS.filter(function(p){return Math.abs(p.x-x)<70&&Math.abs(p.y-y)<70});
 /* 25 Dec 2026: counting the bunnies one after another is what they are for, not a burst of frustrated taps */
 if(near.length>=5&&!(d0.el.closest&&d0.el.closest('.cnt,#scene.cntbox'))){ev('rage',{x:x,y:y,el:d,n:near.length});snap('rage',{el:d});TAPS=[]}}catch(x){}},true);
addEventListener('pointercancel',function(){DOWN=null},true);
/* 29 Dec 2026: on her iPad some taps on an answer reached the button but never clicked (core/tapfix.js now clicks them).
   Every rescue ('rescued'), late native click dropped ('late') and tap dropped as the tail of a burst onto a new screen
   ('ghost') is logged, and so is iOS's double tap, so the log shows how often iOS swallows a tap. */
document.addEventListener('tapfix',function(e){try{if(!ON())return;var x=e.detail||{};ev('tapfix',{kind:x.kind,el:desc(x.el)})}catch(err){}});
addEventListener('dblclick',function(e){try{if(ON())ev('dbltap',{el:desc(e.target)})}catch(err){}},true);
/* ---------- idle: a question left untouched ---------- */
var idleT=0;
function idleArm(){clearTimeout(idleT);idleT=setTimeout(function(){try{if(document.hidden||!ON())return;if(!document.querySelector('#choices,#lkO,#pzO'))return;if(speaking)return idleArm();ev('idle',{q:cut(lastQ,90)});snap('idle')}catch(e){}},60000)}
document.addEventListener('visibilitychange',function(){ev(document.hidden?'hide':'show');if(document.hidden){flushEv().then(function(){send(true)})}else idleArm()});
/* ---------- layout: anything off the screen or cut off ---------- */
var LAYSEEN={};
function scrW(){try{var v=window.visualViewport;if(v&&v.scale)return Math.round(v.width*v.scale)}catch(e){}return innerWidth}
function scrH(){try{var v=window.visualViewport;if(v&&v.scale)return Math.round(v.height*v.scale)}catch(e){}return innerHeight}
function layout(){try{if(!ON()||document.hidden)return;var W=scrW(),H=scrH(),ins=insets()||[0,0,0,0],out=[];
 var app=document.getElementById('app');if(!app)return;
 /* 16 Dec 2026: lesson cards (#tch) and every other layer on top of the screen are checked too, not just the screen */
 var roots=[app];[].forEach.call(document.body.children,function(c){if(c===app||roots.length>6||/^(SCRIPT|STYLE|TEMPLATE)$/.test(c.tagName)||c.hidden)return;var cs=getComputedStyle(c);if(cs.display==='none'||cs.visibility==='hidden')return;var r=c.getBoundingClientRect();if(r.width&&r.height)roots.push(c)});
 if(document.documentElement.scrollWidth>W+4)out.push({k:'pagewide',sw:document.documentElement.scrollWidth});var docScroll=document.scrollingElement&&document.scrollingElement.scrollHeight>H+4;
 var inScroller=function(el){for(var a=el.parentElement;a&&a!==document.body;a=a.parentElement){var y=getComputedStyle(a).overflowY;if((y==='auto'||y==='scroll')&&a.scrollHeight>a.clientHeight+4)return true}return false};
 var els=[];roots.forEach(function(rt){var l=[].slice.call(rt.querySelectorAll('*'));if(rt!==app&&getComputedStyle(rt).position==='fixed'){l.forEach(function(e){e.__plFixed=1})}els=els.concat(l)});
 for(var i=0;i<els.length&&i<4000;i++){var el=els[i];var r=el.getBoundingClientRect();if(!r.width||!r.height)continue;
  var cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)continue;
  var hasText=el.childNodes.length&&[].some.call(el.childNodes,function(n){return n.nodeType===3&&n.data.trim()});
  var tap=el.matches('button,a,.bub,[data-v],input,select');
  if((hasText||tap)&&(r.right>W+2||r.left<-2))out.push({k:'offx',el:desc(el),r:[r.left|0,r.top|0,r.right|0,r.bottom|0]});
  else if(tap&&(!docScroll||el.__plFixed)&&r.top>H-ins[2]-4&&!inScroller(el))out.push({k:'below',el:desc(el),r:[r.left|0,r.top|0,r.right|0,r.bottom|0]});
  else if(tap&&r.top<ins[0]-2&&r.bottom>0&&cs.position==='fixed')out.push({k:'undersb',el:desc(el)});
  if(hasText&&(cs.overflow==='hidden'||cs.overflowX==='hidden'||cs.textOverflow==='ellipsis')&&el.scrollWidth>el.clientWidth+3)out.push({k:'clip',el:desc(el),sw:el.scrollWidth,cw:el.clientWidth});
  if(out.length>=12)break}
 if(!out.length)return;var key=cv()+'|'+lastQ+'|'+tchK()+'|'+out.map(function(o){return o.k+o.el}).join(';');if(LAYSEEN[key])return;LAYSEEN[key]=1;
 ev('layout',{w:W,h:H,items:out});snap('layout',{items:out.slice(0,5)})}catch(e){}}
addEventListener('resize',function(){clearTimeout(layout.t);layout.t=setTimeout(layout,900)});
/* ---------- grown-ups' report: the moment is caught when the Grown-ups button is pressed (15 Dec: a corner flag covered
   lesson buttons on long pages in flagfit, so there is no new button for her at all). The grown-ups page then offers
   "Report a problem with the screen you just left". ---------- */
var st=document.createElement('style');
st.textContent='#plgrown .plk button{font:inherit;font-size:17px;padding:8px 12px;margin:4px;border-radius:12px;border:0;background:#6a3fb5;color:#fff}#plgrown .plk button.on{background:#e8590c}#plgrown textarea{font:inherit;font-size:16px;width:95%;max-width:560px;height:64px;padding:6px;border:2px solid #b197fc;border-radius:10px}';
document.head.appendChild(st);
var heldSnap=null,MOMENT=null;
addEventListener('pointerdown',function(e){try{if(!ON())return;var g=e.target&&e.target.closest&&e.target.closest('#gu');if(!g||cv()==='parent')return;
 heldSnap={view:cv(),arg:ARGN,q:lastQ,at:now()};MOMENT=snap('report-moment')}catch(x){}},true);
var KINDS=['Voice wrong or robotic','No sound','Wrong word or picture','Marked wrong but was right','Stuck or frozen','Too hard','Too easy','Text off the screen','Other'];
function reportUI(box){var pk={},m=heldSnap&&now()-heldSnap.at<15*60000?heldSnap:null;
 box.innerHTML='<h3>Report a problem</h3><p>'+(m?'About the screen you just left ('+cut(m.view+(m.arg?' '+m.arg:''),40)+', '+Math.max(1,Math.round((now()-m.at)/60000))+' min ago). A snapshot of it was kept.':'No recent screen caught: press Grown-ups on the screen with the problem, then report it here.')+'</p>'+
  '<div class="plk">'+KINDS.map(function(k,i){return '<button type="button" data-i="'+i+'">'+k+'</button>'}).join('')+'</div>'+
  '<p><textarea id="plt" placeholder="What happened? (optional)"></textarea></p><p><button class="big go" id="plsave" type="button">Save report</button></p><p class="note" id="plrm"></p>';
 box.querySelectorAll('.plk button').forEach(function(bt){bt.onclick=function(){var k=bt.dataset.i;pk[k]=!pk[k];bt.classList.toggle('on',!!pk[k])}});
 box.querySelector('#plsave').onclick=function(){var kinds=Object.keys(pk).filter(function(x){return pk[x]}).map(function(x){return KINDS[x]}),note=box.querySelector('#plt').value;
  if(!kinds.length&&!note.trim()){box.querySelector('#plrm').textContent='Pick what went wrong, or write a note.';return}
  ev('report',{kinds:kinds,note:cut(note,600),moment:m});
  Promise.all([MOMENT,flushEv()]).then(function(){return send()}).then(function(){box.querySelector('#plrm').textContent=navigator.onLine?'Saved and sent. It will be looked at tonight.':'Saved. It will be sent when the iPad is online.'});
  pk={};box.querySelectorAll('.plk button').forEach(function(bt){bt.classList.remove('on')});box.querySelector('#plt').value='';heldSnap=null;MOMENT=null}}
/* ---------- sending ---------- */
var sending=false,sendT=0,lastSent=+(localStorage.getItem('kid-playlog-sent')||0);
function schedule(ms){clearTimeout(sendT);sendT=setTimeout(function(){send()},ms)}
function doc(d){return {fields:{k:{stringValue:'sl1'},v:{stringValue:appv().slice(0,40)},i:{stringValue:LID.slice(0,40)},d:{stringValue:d}}}}
async function post(body,keep){var r=await fetch(EP,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:!!keep&&JSON.stringify(body).length<60000,mode:'cors',credentials:'omit',cache:'no-store'});if(!r.ok)throw new Error('store '+r.status);return true}
/* tests run the app on this computer: they never send to the real store unless they ask to (e2e) */
var LOCAL=location.protocol==='file:'||/^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(location.hostname),REALEP=EP;
async function send(keep){if(sending||!ON()||!navigator.onLine)return;if(LOCAL&&EP===REALEP&&!window.__PLAYLOG_REAL)return;sending=true;try{
 var q=await all();if(!q.length)return;
 /* events go up in batches; each snapshot is its own entry (an entry may hold at most 800 kB) */
 var evs=q.filter(function(x){return x.v.kind==='ev'}),sn=q.filter(function(x){return x.v.kind==='snap'});
 var batch=[],size=0,keys=[];
 async function flushB(){if(!batch.length)return;await post(doc(JSON.stringify({kind:'ev',lid:LID,app:appv(),sent:now(),b:batch})),keep);await del(keys);batch=[];keys=[];size=0}
 for(var i=0;i<evs.length;i++){var s=JSON.stringify(evs[i].v);if(s.length>700000){await del([evs[i].k]);continue}if(size+s.length>700000)await flushB();batch.push(evs[i].v);keys.push(evs[i].k);size+=s.length}
 await flushB();
 for(var j=0;j<sn.length;j++){var d=JSON.stringify(sn[j].v);if(d.length>790000){var v=sn[j].v;d=JSON.stringify({kind:'snap',sid:v.sid,meta:v.meta,z:'',html:'',toobig:v.html.length})}
  await post(doc(d),keep&&d.length<60000);await del([sn[j].k])}
 lastSent=now();try{localStorage.setItem('kid-playlog-sent',lastSent)}catch(e){}
 }catch(e){}finally{sending=false}}
/* keep the queue from growing without end if the iPad never goes online: drop the oldest past 3000 entries */
async function trim(){try{var q=await all();if(q.length>3000)await del(q.slice(0,q.length-3000).map(function(x){return x.k}))}catch(e){}}
addEventListener('online',function(){schedule(3000)});
setInterval(function(){flushEv().then(function(){if(!document.hidden)send()})},5*60000);
setInterval(function(){flushEv()},15000);
/* ---------- grown-ups page: on/off, what is waiting, send now ---------- */
try{if(typeof wParent==='function'){var wp1=wParent;wParent=function(){var out=wp1.apply(this,arguments);try{
 var s=document.createElement('section');s.className='band parent kpwa';s.id='plgrown';
 s.innerHTML='<h2>Play log</h2><p>To find and fix problems, this app notes errors, which voice recordings played, anything off the screen, taps and answers, and screen snapshots when something goes wrong. It goes to your own private store, not to anyone else. No camera, no microphone, no name. To report a problem: press Grown-ups on the screen with the problem, then use Report a problem below.</p>'+
  '<p><button class="big" id="plon"></button> <button class="big" id="plsend">Send now</button></p><p class="note" id="plst"></p><div id="plrep"></div>';
 (document.getElementById('app')||document.body).appendChild(s);
 var on=s.querySelector('#plon'),stt=s.querySelector('#plst');
 var draw=function(){on.textContent=ON()?'Play log is ON (tap to turn off)':'Play log is OFF (tap to turn on)';all().then(function(q){stt.textContent=q.length+' waiting to send. '+(lastSent?'Last sent '+new Date(lastSent).toLocaleString()+'.':'Nothing sent yet.')+(navigator.onLine?'':' This iPad is offline.')})};
 on.onclick=function(){try{localStorage.setItem('kid-playlog',ON()?'off':'on')}catch(e){}var rp=s.querySelector('#plrep');if(ON())reportUI(rp);else rp.innerHTML='';draw()};
 s.querySelector('#plsend').onclick=function(){stt.textContent='Sending…';flushEv().then(send).then(draw)};draw();if(ON())reportUI(s.querySelector('#plrep'))}catch(e){}return out}}}catch(e){}
/* ---------- start ---------- */
/* 22 Dec 2026: an app that stopped while she was using it (a crash or a reload, not iOS closing it in the background) shows as
   a start whose last session never went to the background */
var ALIVE='kid-pl-alive';function alive(v){try{localStorage.setItem(ALIVE,v)}catch(e){}}
document.addEventListener('visibilitychange',function(){alive(document.hidden?'0':'1')});addEventListener('pagehide',function(){alive('0')});
function start(){var un=false;try{un=localStorage.getItem(ALIVE)==='1'}catch(e){}alive(document.hidden?'0':'1');if(un)ev('unclean',{});
 ev('start',{app:appv(),w:innerWidth,h:innerHeight,dpr:devicePixelRatio,ua:cut(navigator.userAgent,200),standalone:!!navigator.standalone,online:navigator.onLine,
 voice:(function(){try{return {narr:!!(window.NARR&&NARR.ready&&NARR.ready()),played:NARR.played}}catch(e){return null}})()});trim();schedule(8000);setTimeout(layout,1500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.__playlog={busy:busy,card:function(){return CARD},ev:ev,snap:snap,send:send,flush:flushEv,all:all,layout:layout,ep:function(u){EP=u}};
})();
