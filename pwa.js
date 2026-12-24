/* Standalone iPad build only: offline app, grown-up gate, name, backup and restore. Loaded last. */
(function(){
 var APPV='sm-91026f94b3';window.__APPV=APPV;/* 24 Dec 2026: the play log reads the app version from here (it loads before this file) */
 if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
  navigator.serviceWorker.register('sw.js').catch(function(){})}
/* 17 Dec 2026 (her play log): iOS kept the app alive in the background overnight. At 06:31 she came back to the lesson card
   she had left the evening before, still on the old version (the fix for that card had gone live 4 hours earlier), tapped it
   9 times and left. After 30 minutes away the app now looks for an update and starts again on the map (progress is saved
   as she goes). kid-resume-ms shortens the wait for tests only. */
(function(){var hidAt=0,LONG=+(localStorage.getItem('kid-resume-ms')||1800000);
 document.addEventListener('visibilitychange',function(){if(document.hidden){hidAt=Date.now();return}
  if(!hidAt||Date.now()-hidAt<LONG){hidAt=0;return}hidAt=0;
  var done=false,fin=function(){if(done)return;done=true;try{location.replace(location.pathname)}catch(e){location.reload()}};
  setTimeout(fin,15000);
  try{if(!('serviceWorker' in navigator)){fin();return}
   navigator.serviceWorker.getRegistration().then(function(r){if(!r){fin();return}navigator.serviceWorker.addEventListener('controllerchange',fin);
    r.update().then(function(){var w=r.installing||r.waiting;if(!w){fin();return}w.addEventListener('statechange',function(){if(w.state==='activated'||w.state==='redundant')fin()})},fin)},fin)}catch(e){fin()}})})();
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
   s.innerHTML='<h2>This iPad</h2><p>Progress is saved on this iPad only.'+(window.__playlog?' A private play log goes to your own store so problems can be fixed (see Play log below). No AI runs in this app.':' Nothing is sent anywhere, and there is no AI in this app.')+(persisted===false?' <b>Safari has not promised to keep the data, so back up often.</b>':'')+'</p>'+
    '<h3>Name</h3><p><input type="text" id="kn" maxlength="20" autocomplete="off"> <button class="big" id="kns">Save name</button></p>'+
    '<h3>Backup</h3><p>'+(lb?('Last backup: '+(days===0?'today':days===1?'yesterday':days+' days ago')+'.'):'<b>Never backed up.</b>')+' A backup is one small file. Keep it in Files or AirDrop it to your laptop. If the iPad is reset, restore it here.</p>'+
    '<p><button class="big go" id="kbk">Back up progress</button> <label class="big" style="display:inline-block;cursor:pointer"><input type="file" id="kre" accept=".json,application/json" hidden><span class="btnlike">Restore from a backup</span></label></p><p class="note" id="kmsg"></p>'+
    '<h3>Transfer code</h3><p>If you were given a transfer code, type it here to bring progress across from another device. It replaces the progress on this iPad.</p><p><input type="text" id="kcode" maxlength="16" autocomplete="off" autocapitalize="off" spellcheck="false"> <button class="big" id="ktc">Bring progress across</button></p>'+
    '<p class="note">App version '+APPV+'. It updates itself the next time it opens with internet.</p>';
   var app=document.getElementById('app')||document.body;app.appendChild(s);
   var kn=s.querySelector('#kn');kn.value=localStorage.getItem('kid-name')||'';
   var msg=function(t){s.querySelector('#kmsg').textContent=t};
   s.querySelector('#kns').onclick=function(){var v=kn.value.trim().replace(/[{}<>]/g,'');if(!v)return;localStorage.setItem('kid-name',v);KIDNAME=v;msg('Saved. Reloading…');setTimeout(function(){location.reload()},600)};
   s.querySelector('#kbk').onclick=function(){backup(msg)};
   s.querySelector('#ktc').onclick=async function(){var c=(s.querySelector('#kcode').value||'').trim().toLowerCase().replace(/[^a-z0-9]/g,'');if(c.length<6){msg('Type the code exactly as given.');return}
    msg('Fetching…');try{var r=await fetch('transfer/'+c+'.json',{cache:'no-store'});if(!r.ok)throw 0;restore(new Blob([await r.text()]),msg)}catch(e){msg(navigator.onLine?'No transfer found for that code.':'You need the internet for a transfer code.')}};
   s.querySelector('#kre').onchange=function(e){var f=e.target.files&&e.target.files[0];if(f)restore(f,msg)};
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
