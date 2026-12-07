// One-shot fetch of British English (En-uk) word recordings from Wikimedia Commons, for cutting pure phonics sounds.
// Usage: node fetch-phonics.js <outdir>   (Node 18+). Takes about a minute. Writes <outdir>/files/*.ogg and <outdir>/catalog.json
const fs=require('fs'),path=require('path');const out=process.argv[2]||'phonics-src';fs.mkdirSync(path.join(out,'files'),{recursive:true});
const W=`at add apple ant cat hat egg edge bed red it in ink sit on odd off hot dog up us cup sun eight day say play a eat bee tea see key
I eye my pie high oh owe go no so ooze moon food two shoe blue book look good foot are car far star arm or awe saw door four more law
err her fur bird word work ow owl how now cow out oil boy toy noise ear here near dear air hair care there where sure pure tour cure poor
another about ago sofa the cap map web cab rub had bag back kick him am sing ring long fish fun van very zoo zip ship thin think three this that
treasure measure vision chip chair jam jump leg wet yes you`.split(/\s+/).filter(Boolean);
const titles=[...new Set(W)].map(w=>`File:En-uk-${w}.ogg`);const UA='phonics-fetch/1.0 (educational app; contact via GitHub)';
const ok=/^(public domain|pd|cc0|cc[- ]by(-sa)?)/i;const cat=[];
(async()=>{for(let i=0;i<titles.length;i+=50){const q=new URLSearchParams({action:'query',format:'json',prop:'imageinfo',iiprop:'url|extmetadata|size',titles:titles.slice(i,i+50).join('|')});
 const r=await fetch('https://commons.wikimedia.org/w/api.php?'+q,{headers:{'User-Agent':UA}});const j=await r.json();
 for(const p of Object.values(j.query.pages)){if(!p.imageinfo)continue;const ii=p.imageinfo[0],m=ii.extmetadata||{};const lic=(m.LicenseShortName||{}).value||'';if(!ok.test(lic))continue;
  const f=p.title.replace(/^File:/,'').replace(/[^A-Za-z0-9._-]/g,'_');const a=await fetch(ii.url,{headers:{'User-Agent':UA}});if(!a.ok){console.log('fail',p.title,a.status);continue}
  fs.writeFileSync(path.join(out,'files',f),Buffer.from(await a.arrayBuffer()));
  cat.push({file:f,title:p.title,source_url:ii.descriptionurl,licence:lic,licence_url:(m.LicenseUrl||{}).value||'',artist:((m.Artist||{}).value||'').replace(/<[^>]+>/g,'').trim(),description:((m.ImageDescription||{}).value||'').replace(/<[^>]+>/g,'').trim().slice(0,300),duration_s:ii.duration||null,kind:'word'})}}
 fs.writeFileSync(path.join(out,'catalog.json'),JSON.stringify(cat,null,1));console.log('saved',cat.length,'of',titles.length)})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
