/* Standalone iPad build only: offline app, grown-up gate, name, backup and restore. Loaded last. */
(function(){
 var APPV='sm-3b74a916d3';
 if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
  navigator.serviceWorker.register('sw.js').catch(function(){})}
 var persisted=null;
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(function(p){persisted=p})}catch(e){}
 try{syncNote='Saved on this iPad.'}catch(e){}

 /* grown-up gate: after the hold, a sum a young child can't do yet. Open for 10 minutes once passed. */
 var gateUntil=0,ov=document.createElement('div');ov.id='kgate';ov.hidden=true;document.body.appendChild(ov);
 var st=document.createElement('style');st.textContent='#kgate{position:fixed;inset:0;z-index:9999;background:rgba(20,14,50,.86);display:flex;align-items:center;justify-content:center;font-family:Fredoka,sans-serif}#kgate[hidden]{display:none}#kgate .b{background:#fff;border-radius:22px;padding:26px 30px;max-width:420px;text-align:center;color:#2a2160}#kgate input{font-size:30px;width:160px;text-align:center;padding:8px;border:3px solid #b197fc;border-radius:14px;margin:12px}#kgate button{font:inherit;font-size:20px;padding:10px 20px;margin:6px;border-radius:14px;border:0;background:#6a3fb5;color:#fff}#kgate button.no{background:#ddd;color:#333}.kpwa input[type=text]{font:inherit;font-size:20px;padding:8px;border-radius:10px;border:2px solid #b197fc;width:200px}.kpwa button{margin:4px}';document.head.appendChild(st);
 function gate(ok){var a=12+Math.floor(Math.random()*30),b=13+Math.floor(Math.random()*20);
  ov.innerHTML='<div class="b"><h2>Grown-ups only</h2><p>What is '+a+' × '+b+'?</p><input id="kga" inputmode="numeric" autocomplete="off"><br><button id="kgo">Open</button><button class="no" id="kgx">Cancel</button><p id="kgm"></p></div>';ov.hidden=false;
  var i=document.getElementById('kga');setTimeout(function(){i.focus()},50);
  document.getElementById('kgx').onclick=function(){ov.hidden=true;ov.innerHTML=''};
  document.getElementById('kgo').onclick=function(){if(+i.value===a*b){ov.hidden=true;ov.innerHTML='';gateUntil=Date.now()+600000;ok()}else{document.getElementById('kgm').textContent='Not quite. Try again.';i.value=''}}}
 window.__kgate={pass:function(){gateUntil=Date.now()+600000}};
 var go0=go;go=function(v){var args=arguments,self=this;if(v==='parent'&&VIEW!=='parent'&&Date.now()>gateUntil&&!window.__TEST_NOGATE){gate(function(){go0.apply(self,args)});return}return go0.apply(this,arguments)};

 /* backup and restore: every key this app keeps on the iPad */
 function allData(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o}
 function stamp(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
 async function backup(msg){var data={app:'starlight-map',v:1,at:new Date().toISOString(),version:APPV,data:allData()};delete data.data['kid-lastbackup'];
  var name='starlight-backup-'+stamp()+'.json',blob=new Blob([JSON.stringify(data)],{type:'application/json'}),file=null;try{file=new File([blob],name,{type:'application/json'})}catch(e){}
  try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Starlight Map backup'});localStorage.setItem('kid-lastbackup',Date.now());msg('Backup shared. Save it to Files or AirDrop it to your laptop.');return}}catch(e){if(e&&e.name==='AbortError'){msg('Backup cancelled.');return}}
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000);localStorage.setItem('kid-lastbackup',Date.now());msg('Backup saved as '+name+'.')}
 function restore(f,msg){var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result);if(!j||j.app!=='starlight-map'||!j.data)throw 0;
   var keep=localStorage.getItem('kid-name');Object.keys(j.data).forEach(function(k){localStorage.setItem(k,j.data[k])});if(!j.data['kid-name']&&keep)localStorage.setItem('kid-name',keep);
   msg('Restored. Reloading…');setTimeout(function(){location.reload()},800)}catch(e){msg('That file is not a Starlight Map backup.')}};r.readAsText(f)}
 var wp0=wParent;wParent=function(){var out=wp0.apply(this,arguments);try{
   var lb=+localStorage.getItem('kid-lastbackup')||0,days=lb?Math.floor((Date.now()-lb)/864e5):null;
   var s=document.createElement('section');s.className='band parent kpwa';
   s.innerHTML='<h2>This iPad</h2><p>Progress is saved on this iPad only. Nothing is sent anywhere, and there is no AI in this app.'+(persisted===false?' <b>Safari has not promised to keep the data, so back up often.</b>':'')+'</p>'+
    '<h3>Name</h3><p><input type="text" id="kn" maxlength="20" autocomplete="off"> <button class="big" id="kns">Save name</button></p>'+
    '<h3>Backup</h3><p>'+(lb?('Last backup: '+(days===0?'today':days===1?'yesterday':days+' days ago')+'.'):'<b>Never backed up.</b>')+' A backup is one small file. Keep it in Files or AirDrop it to your laptop. If the iPad is reset, restore it here.</p>'+
    '<p><button class="big go" id="kbk">Back up progress</button> <label class="big" style="display:inline-block;cursor:pointer"><input type="file" id="kre" accept=".json,application/json" hidden><span class="btnlike">Restore from a backup</span></label></p><p class="note" id="kmsg"></p>'+
    '<h3>Transfer code</h3><p>If you were given a transfer code, type it here to bring progress across from another device. It replaces the progress on this iPad.</p><p><input type="text" id="kcode" maxlength="16" autocomplete="off" autocapitalize="off" spellcheck="false"> <button class="big" id="ktc">Bring progress across</button></p>'+
    '<p class="note">App version '+APPV+'. It updates itself the next time it opens with internet.</p>'+
    '<h3>Voice check</h3><div id="kvc"><p class="note">Checking…</p></div><p><button class="big" id="kvr">Start the count again</button></p>';
   var app=document.getElementById('app')||document.body;app.appendChild(s);
   var kn=s.querySelector('#kn');kn.value=localStorage.getItem('kid-name')||'';
   var msg=function(t){s.querySelector('#kmsg').textContent=t};
   s.querySelector('#kns').onclick=function(){var v=kn.value.trim().replace(/[{}<>]/g,'');if(!v)return;localStorage.setItem('kid-name',v);KIDNAME=v;msg('Saved. Reloading…');setTimeout(function(){location.reload()},600)};
   s.querySelector('#kbk').onclick=function(){backup(msg)};
   s.querySelector('#ktc').onclick=async function(){var c=(s.querySelector('#kcode').value||'').trim().toLowerCase().replace(/[^a-z0-9]/g,'');if(c.length<6){msg('Type the code exactly as given.');return}
    msg('Fetching…');try{var r=await fetch('transfer/'+c+'.json',{cache:'no-store'});if(!r.ok)throw 0;restore(new Blob([await r.text()]),msg)}catch(e){msg(navigator.onLine?'No transfer found for that code.':'You need the internet for a transfer code.')}};
   s.querySelector('#kre').onchange=function(e){var f=e.target.files&&e.target.files[0];if(f)restore(f,msg)};
   /* voice check (14 Dec 2026): facts about the recorded narrator on this iPad, so a wrong voice can be explained, not guessed */
   var WHYTXT={'pack-offline':'voice pack not on this iPad yet, and no internet','pack-failed':'voice pack could not be fetched','decode':'recording could not be decoded','no-audio':'no audio on this device','unrecorded':'this sentence has no recording','no-index':'the list of recordings did not load','unknown':'unknown'};
   var why=function(k){return k.indexOf('asleep')===0?'iPad audio was asleep ('+k.slice(7)+')':(WHYTXT[k]||k)};
   var esc=function(t){return String(t).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})};
   var mb=function(n){return n==null?'?':(n>=1e9?(n/1e9).toFixed(1)+' GB':Math.round(n/1e6)+' MB')};
   var vc=function(){var box=s.querySelector('#kvc');if(!window.NARR||!NARR.diag){box.innerHTML='<p class="note">No recorded narrator in this build.</p>';return}
    NARR.diag().then(function(d){var c=d.counts,fb=0,h='';Object.keys(c.fb).forEach(function(k){fb+=c.fb[k]});
     h+='<p>Voice packs on this iPad: <b>'+(d.packsHere==null?'?':d.packsHere)+' of '+(d.packsTotal==null?'?':d.packsTotal)+'</b>. Storage used: '+mb(d.usage)+' of '+mb(d.quota)+'. Internet: '+(d.online===false?'off':'on')+'.</p>';
     h+='<p>Audio right now: <b>'+esc(d.audio)+'</b>. Built-in voice used when a recording cannot play: <b>'+esc(d.liveVoice||'none found')+'</b>.</p>';
     h+='<p>Since '+new Date(c.since).toLocaleString('en-GB')+': recorded voice spoke <b>'+c.ok+'</b> sentences, built-in voice took over <b>'+fb+'</b> times.</p>';
     var ks=Object.keys(c.fb).sort(function(a,b){return c.fb[b]-c.fb[a]});
     if(ks.length){h+='<p>Why it took over:</p><ul>';ks.forEach(function(k){h+='<li>'+c.fb[k]+' × '+esc(why(k))+'</li>'});h+='</ul>'}
     var ws=Object.keys(c.by);if(ws.length){h+='<p>By section (recorded / built-in): '+ws.map(function(w){return esc(w)+' '+c.by[w].ok+' / '+c.by[w].fb}).join(', ')+'</p>'}
     if(c.last.length){h+='<p>Latest:</p><ul>';c.last.slice().reverse().forEach(function(x){h+='<li>['+esc(x.w)+'] '+esc(why(x.why))+(x.t?': “'+esc(x.t)+'”':'')+'</li>'});h+='</ul>'}
     box.innerHTML=h}).catch(function(){box.innerHTML='<p class="note">Voice check failed.</p>'})};
   vc();s.querySelector('#kvr').onclick=function(){try{NARR.diagReset()}catch(e){}vc()};
  }catch(e){}return out};
})();

/* her name in speech (8 Dec 2026): the build writes {KID} in place of the name and kid.js swaps it back on screen. Spoken
   text is swapped here, at the very outside of say() and frSay(), so every layer inside sees the same words as the screen,
   as on the laptop: the read-aloud layer (core/literacy.js) compared "Je m'appelle {KID}." with the card showing
   her name and read the card a second time (littest on the iPad build); the recorded narrator finds the name itself. */
(function(){
 function outer(name){var f=window[name];if(typeof f!=='function'||f.__kid)return;
  var w=function(t){var a=Array.prototype.slice.call(arguments);if(typeof t==='string'&&typeof kidify==='function')a[0]=kidify(t);return f.apply(this,a)};
  for(var k in f)if(Object.prototype.hasOwnProperty.call(f,k))w[k]=f[k];   /* keeps __lit / __narr, so no layer wraps twice */
  w.__kid=true;try{window[name]=w}catch(e){}
  try{if(name==='say')say=w;else if(name==='frSay')frSay=w}catch(e){}}
 outer('say');outer('frSay');
})();
