/* ---------- Pure phonics sounds from real recordings ----------
   Text-to-speech cannot say a lone sound: stops come out as "buh", "kuh", and a lone "a" or "ay" is read as a letter name.
   So every one of the 44 English phonemes plays from a recording (lands/phonics-sounds.js, credits in PHCRED).
   A phoneme is written inside spoken text as a marker: ⟦k⟧ plays the k recording, ⟦k+s⟧ plays k then s with no gap (x).
   say() in core/voice.js splits the text and plays markers from the recordings, words through the voice. */
const PHA=(()=>{
 const IDS=['b','d','f','g','h','j','k','l','m','n','ng','p','r','s','sh','t','ch','th','dh','v','w','y','z','zh',
  'a','e','i','o','u','ai','ee','igh','oa','oo','oo2','ar','or','ur','ow','oi','ear','air','ure','er'];
 /* what each sound is, for grown-ups (Little Wandle style example words) */
 const NAME={b:'b (bat)',d:'d (dog)',f:'f (fish)',g:'g (go)',h:'h (hat)',j:'j (jam)',k:'c, k, ck (cat, kit, duck)',l:'l (leg)',m:'m (man)',n:'n (net)',ng:'ng (ring)',p:'p (pan)',r:'r (rat)',s:'s (sun)',sh:'sh (ship)',t:'t (tap)',ch:'ch (chip)',th:'th (thin)',dh:'th (this)',v:'v (van)',w:'w (web)',y:'y (yes)',z:'z (zip)',zh:'s (treasure)',
  a:'a (cat)',e:'e (bed)',i:'i (pin)',o:'o (dog)',u:'u (sun)',ai:'ai, ay, a-e (rain, day, cake)',ee:'ee, ea (bee, leaf)',igh:'igh, ie, i-e (night, pie, kite)',oa:'oa, o-e (boat, bone)',oo:'oo (moon)',oo2:'oo (book)',ar:'ar (car)',or:'or, aw (fork, paw)',ur:'ur, ir (fur, bird)',ow:'ow, ou (cow, cloud)',oi:'oi, oy (coin, boy)',ear:'ear (ear)',air:'air (chair)',ure:'ure (sure)',er:'er (letter)'};
 /* grapheme -> sound(s); '+' joins sounds said as one chunk, '' is silent */
 const G={a:'a',b:'b',c:'k',d:'d',e:'e',f:'f',g:'g',h:'h',i:'i',j:'j',k:'k',l:'l',m:'m',n:'n',o:'o',p:'p',q:'k',r:'r',s:'s',t:'t',u:'u',v:'v',w:'w',x:'k+s',y:'y',z:'z',
  ck:'k',ll:'l',ss:'s',ff:'f',zz:'z',qu:'k+w',sh:'sh',ch:'ch',th:'th',ng:'ng',nk:'ng+k',ai:'ai',ee:'ee',igh:'igh',oa:'oa',oo:'oo',ar:'ar',or:'or',ur:'ur',ow:'ow',oi:'oi',er:'er',air:'air',ear:'ear',ure:'ure',
  ph:'f',dge:'j',kn:'n',wr:'r',mb:'m',gn:'n',tch:'ch',ey:'ee',eigh:'ai',au:'or',a_e:'ai',e_e:'ee',i_e:'igh',o_e:'oa',u_e:'y+oo',yoo:'y+oo',_e:'',
  ay:'ai',ou:'ow',ie:'igh',ea:'ee',oy:'oi',ir:'ur',ue:'oo',aw:'or',ew:'oo',wh:'w'};
 /* words whose sounds are not the plain grapheme sounds (checked against a pronouncing dictionary by tests/phonics.js).
    Each entry: graphemes separated by spaces, 'g:sound' where the grapheme says something else, 'g:-' when it is silent. */
 const W={were:'w ere:ur',there:'th:dh ere:air',where:'wh:w ere:air',wood:'w oo:oo2 d',good:'g oo:oo2 d',hood:'h oo:oo2 d',stood:'s t oo:oo2 d',wool:'w oo:oo2 l',collar:'c o ll ar:er',dollar:'d o ll ar:er',sugar:'s:sh u:oo2 g ar:er',made:'m a_e:ai d _e',came:'c a_e:ai m _e',gave:'g a_e:ai v _e',kite:'k i_e:igh t _e',white:'wh i_e:igh t _e',
  over:'o:oa v er',sofa:'s o:oa f a:er',snapped:'s n a pp:p e:- d:t',looked:'l oo:oo2 k e:- d:t',called:'c a:or ll e:- d',
  dusty:'d u s t y:ee',wash:'w a:o sh',then:'th:dh e n',bear:'b ear:air',
  this:'th:dh i s',that:'th:dh a t',them:'th:dh e m',with:'w i th:dh',book:'b oo:oo2 k',look:'l oo:oo2 k',good:'g oo:oo2 d',foot:'f oo:oo2 t',
  snow:'s n ow:oa',blow:'b l ow:oa',grow:'g r ow:oa',slow:'s l ow:oa',show:'sh ow:oa',bread:'b r ea:e d',head:'h ea:e d',field:'f ie:ee l d',
  new:'n ew:y+oo',few:'f ew:y+oo',cue:'c ue:y+oo',a:'a:er',these:'th:dh e_e:ee s:z',hook:'h oo:oo2 k'};
 const mk=ids=>ids?`⟦${ids}⟧`:'';
 const parse=w=>W[w]?W[w].split(' ').map(t=>{const [g,s]=t.split(':');return {g,ids:s===undefined?(G[g]===undefined?g:G[g]):(s==='-'?'':s)}}):null;
 /* the sounds of a word, for sounding out: [{g, ids}] */
 /* general English rules for words with no W entry (the dictionary check in tests/phonics.js is the gate) */
 const CONS=/^[bcdfgklmnpstvz]$/,VL={a:'ai',e:'ee',i:'igh',o:'oa',u:'yoo'},VOICELESS=/^(p|k|c|ck|s|ss|sh|ch|tch|f|ff|th|x)$/,NOTED=['shed','sled','sped','bled','fled','bred','red','bed','fed','led','wed'];
 const fix=(w,a)=>{a=a.map(x=>({...x}));const n=()=>a.length,isV=g=>/^[aeiou]/.test(g||'');
  /* doubled consonant letters are one sound: pp, nn, tt, dd, gg, mm, bb, rr */
  for(let i=a.length-1;i>0;i--)if(a[i].g===a[i-1].g&&/^[bdgmnprt]$/.test(a[i].g)){a[i-1]={g:a[i].g+a[i].g,ids:a[i].ids};a.splice(i,1)}
  /* -ed: after t/d it is "id", after a voiceless sound "t", else "d" (not bed, red...) */
  let L=n();if(L>=4&&a[L-2].g==='e'&&a[L-1].g==='d'&&!NOTED.includes(w)){const pr=a[L-3].g;
   if(/^(t|d|tt|dd)$/.test(pr)){a[L-2].ids='i'}else{a[L-2].ids='';if(VOICELESS.test(pr))a[L-1].ids='t'}}
  /* split digraph: vowel, one consonant, final e (or e + s): bake, kite, hole, waves */
  L=n();let end=L-1;if(a[end]&&a[end].g==='s'&&L>=5)end--;
  if(end>=2&&a[end].g==='e'&&CONS.test(a[end-1].g)&&VL[a[end-2].g]&&(end<3||!isV(a[end-3].g))){const v=a[end-2].g;a[end-2]={g:v+'_e',ids:VL[v]==='yoo'?'y+oo':VL[v]};a[end].ids='';if(a[end].g==='e')a[end].g='_e';if(end===a.length-2&&!/^[ptkf]$/.test(a[end-1].g))a[end+1].ids='z'}
  /* r with a final e: here (ear), more (or), care (air) */
  else if(end>=1&&end===a.length-1&&a[end].g==='e'&&/^(er|or|ar)$/.test(a[end-1].g)&&(end<2||!isV(a[end-2].g))){a[end-1].ids={er:'ear',or:'or',ar:'air'}[a[end-1].g];a[end].ids=''}
  /* silent final e after a vowel team + consonant: mouse, house */
  else if(end>=2&&a[end].g==='e'&&CONS.test(a[end-1].g)&&a[end-2].g.length>1&&isV(a[end-2].g))a[end].ids='';
  /* final y after a consonant: "ee" in longer words (puppy, dusty), "igh" in short ones (my, fly) */
  L=n();if(L>=2&&a[L-1].g==='y'&&!isV(a[L-2].g))a[L-1].ids=a.slice(0,L-1).some(x=>isV(x.g))?'ee':'igh';
  /* oo before k says the short oo (book, took) */
  a.forEach((x,i)=>{if(x.g==='oo'&&a[i+1]&&/^k/.test(a[i+1].g))x.ids='oo2'});
  /* w + or says ur (worm, word, work) */
  a.forEach((x,i)=>{if(x.g==='or'&&i>0&&a[i-1].g==='w')x.ids='ur'});
  /* o before ld/lt says oa (cold, old, bolt) */
  a.forEach((x,i)=>{if(x.g==='o'&&a[i+1]&&a[i+1].g==='l'&&a[i+2]&&/^(d|t)$/.test(a[i+2].g)&&i+3===a.length)x.ids='oa'});
  return a};
 const word=(w,split)=>{w=String(w||'').toLowerCase();const p=parse(w);if(p)return p;
  const gs=split||(typeof gsplit==='function'?gsplit(w):[...w]);return fix(w,gs.map(g=>({g,ids:G[g]===undefined?g:G[g]})))};
 /* recordings: base64 mp3 in window.PH_SOUNDS, decoded once */
 const BUF={};let SRC=null;
 const ctx=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
 async function buf(id){if(BUF[id])return BUF[id];const b64=window.PH_SOUNDS&&window.PH_SOUNDS[id];if(!b64)return null;const c=ctx();if(!c)return null;
  const bin=atob(b64),arr=new Uint8Array(bin.length);for(let j=0;j<bin.length;j++)arr[j]=bin.charCodeAt(j);
  BUF[id]=await new Promise((ok,no)=>{try{const p=c.decodeAudioData(arr.buffer,ok,no);p&&p.then&&p.then(ok,no)}catch(e){no(e)}}).catch(()=>null);return BUF[id]}
 function stop(){try{SRC&&SRC.stop()}catch(e){}SRC=null}
 /* play one sound; resolves when it has finished (never hangs) */
 async function play(id){window.__phlog&&window.__phlog.push(id);const b=await buf(id);const c=AC;if(!b||!c){await new Promise(r=>setTimeout(r,250));return false}
  return new Promise(res=>{let fin=false;const done=()=>{if(!fin){fin=true;clearTimeout(g);res(true)}};const g=setTimeout(done,b.duration*1000+400);
   try{const s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.onended=done;stop();SRC=s;s.start()}catch(e){done()}})}
 /* text with markers -> parts */
 const parts=t=>String(t).split(/(⟦[^⟧]*⟧)/).filter(x=>x!=='').map(x=>x[0]==='⟦'?{ph:x.slice(1,-1).split('|')[0].split('+').filter(Boolean)}:{t:x});
 /* show markers as plain letters (for any caption) */
 const plain=t=>typeof t!=='string'?t:t.replace(/⟦([^⟧|]*)(?:\|([^⟧]*))?⟧/g,(m,ids,show)=>show!==undefined?show:ids.split('+').join(''));
 /* sound names written in teaching text ("the a says o", "the eh sound", "sounds like uh") -> recordings.
    'oo' here is the long oo (moon); lines about book, put, could say "the short oo". */
 const LEX={a:'a',e:'e',i:'i',o:'o',u:'u',eh:'e',ih:'i',uh:'er',ay:'ai',ee:'ee',eye:'igh',igh:'igh',oh:'oa',oa:'oa',oo:'oo',ow:'ow',oy:'oi',oi:'oi',
  ar:'ar',or:'or',ur:'ur',air:'air',ear:'ear',ure:'ure',yoo:'y+oo',zhuh:'zh',chuh:'ch',juh:'j',shhh:'sh',sss:'s',
  buh:'b',kuh:'k',duh:'d',guh:'g',puh:'p',tuh:'t',wuh:'w',yuh:'y',huh:'h',kwuh:'k+w',thhh:'th',fff:'f',lll:'l',mmm:'m',nnn:'n',rrr:'r',vvv:'v',zzz:'z',
  b:'b',d:'d',f:'f',g:'g',h:'h',j:'j',k:'k',l:'l',m:'m',n:'n',p:'p',r:'r',s:'s',t:'t',v:'v',w:'w',z:'z',sh:'sh',ch:'ch',zh:'zh',ng:'ng',ks:'k+s',kw:'k+w'};
 const NEXT=`(?=$|[.,!?;:)'"]|\\s+(?:here|at|and|then|in|like|because|before|after|not|when|but|so|is|as|or)\\b)`;
 const R1=new RegExp(`(\\b(?:says?|sounds? like|vowel sound)\\s+)(["']?)([a-z]{1,4})\\2${NEXT}`,'gi');
 const R2=/(\b[Tt]he\s+)(["']?)([a-z]{1,4})\2(\s+sound\b)/g;
 const R3=/(\bnot\s+)(eh|ih|uh|ay|ee|eye|oh|oo|ow|oy|ar|or|ur)(?=[.,!?;:])/gi;
 const auto=t=>{if(typeof t!=='string'||!/sound|say/i.test(t))return t;
  return t.replace(/(^|[\s,.(:])([aeiou])(,?\s+(?:like|as) in\b)/g,(m,a,x,z)=>a+mk(LEX[x])+z).replace(/(\bshort\s+)(["']?)oo\2(?=$|[\s.,!?;:)])/gi,(m,a)=>a+mk('oo2')).replace(R3,(m,a,x)=>a+mk(LEX[x.toLowerCase()])).replace(R1,(m,a,q,x)=>LEX[x.toLowerCase()]?a+mk(LEX[x.toLowerCase()]):m).replace(R2,(m,a,q,x,z)=>LEX[x.toLowerCase()]?a+mk(LEX[x.toLowerCase()])+z:m)};
 /* an answer option to "what does the a say?" is a sound, not a word */
 const optSay=(q,o)=>/\bsays?\b[^?]*\?\s*$/i.test(String(q||''))&&LEX[String(o).trim().toLowerCase()]?mk(LEX[String(o).trim().toLowerCase()]):o;
 /* what each stepping stone says. Custom chunks 'g=say' (reading.js word lists): a sound name plays its recording, a syllable goes to the voice. */
 const CUST={uh:'er',sss:'s',zzz:'z',fff:'f',ee:'ee',eye:'igh',o:'o',iz:'i+z',er:'er'};
 const stage=(it,gs)=>{if(it.c)return it.c.map(z=>{const k=z.indexOf('='),g=k<0?z:z.slice(0,k),v=k<0?undefined:z.slice(k+1);
   if(v===undefined)return G[g]!==undefined?mk(G[g]):g;if(v==='')return '';return CUST[v]?mk(CUST[v]):v});
  const p=parse(String(it.w).toLowerCase());if(p&&p.length===gs.length&&p.every((x,i)=>x.g===gs[i]))return p.map(x=>mk(x.ids));
  return gs.map(g=>mk(G[g]===undefined?g:G[g]))};
 /* sounds for a grapheme list from another splitter (teach-eng spelling walks): a W entry of the same length wins */
 const VS={a:'a_e',e:'e_e',i:'i_e',o:'o_e',u:'u_e'};
 const from=(w,gs)=>{const p=parse(String(w).toLowerCase());const n=gs.length;
  /* a split digraph the splitter left as letters (grape, frape): vowel, one consonant, final e */
  if(!p&&n>=3&&gs[n-1]==='e'&&VS[gs[n-3]]&&/^[bcdfgklmnprstvz]$/.test(gs[n-2]))gs=gs.slice(0,n-3).concat([VS[gs[n-3]],gs[n-2],'_e']);
  const r=(p&&p.length===gs.length)?p.map(x=>x.ids):gs.map(g=>G[g]===undefined?g:G[g]);
  window.__phtrace&&window.__phtrace.push([String(w).toLowerCase(),r.filter(Boolean).join('+')]);return r.map(mk)};
 /* credits for the recordings (licences ask for attribution) */
 const creditsHTML=()=>{const C=window.PH_CRED||{};const by={};Object.keys(C).forEach(id=>{const c=C[id];const k=[c.artist,c.licence,c.licence_url].join('|');(by[k]=by[k]||{c,ids:[]}).ids.push(id)});
  const e=x=>String(x||'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  return `<div class="rsnd-cred"><b>Sound recordings</b><ul>${Object.values(by).map(({c,ids})=>`<li>${ids.map(i=>e(NAME[i]||i).split(' (')[0]).join(', ')}: ${e(c.artist)}, ${e(c.source||'')} (${e(c.licence)}${c.changes?', '+e(c.changes):''})</li>`).join('')}</ul></div>`};
 return {creditsHTML,IDS,NAME,G,W,LEX,CUST,stage,from,mk,word,play,stop,parts,plain,auto,optSay,has:t=>/⟦/.test(String(t||'')),
  g:g=>G[g]===undefined?g:mk(G[g]),
  /* sound markers for a whole word, comma separated: "⟦k⟧, ⟦a⟧, ⟦t⟧" */
  sayWord:(w,split)=>word(w,split).filter(x=>x.ids).map(x=>mk(x.ids)).join(', ')};
})();
window.PHA=PHA;
