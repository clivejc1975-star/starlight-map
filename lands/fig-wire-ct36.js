/* Picture-fidelity wiring for Computing and D&T Years 3-6 (code-y36.js, make-y36.js). Picture-fidelity thread, 6 Dec 2026.
   Needs lands/figs-ct-extra.js. Skill ids untouched. Figures never print the answer (labels become "?"). */
(function(){if(!window.PICW||!window.LK)return;const L=LK.LANDS;const has=(l,id)=>L[l]&&L[l].G&&L[l].G[id];
const F=(k,o)=>PIC.has(k)?PIC.fig(k,o):'';const NO=why=>({need:false,why});const sp=(l,id,o)=>{if(has(l,id))PICW.spec(l,id,o)};
const img=k=>{const h=PIC.img(k,{cap:false});return h||''};
const rules=(l,id,list)=>{if(!has(l,id))return;PICW.lk(l,id,Q=>{const say=Q.say||'';for(const [re,fn] of list){const m=re.exec(say);if(m)return fn(Q,m)}return ''})};
const tagGrid=(l,id,kind,src)=>{if(has(l,id))PICW.lk(l,id,Q=>{if(/class="cg"|<svg/.test(Q.html||'')&&!/data-fid/.test(Q.html))Q.html=`<div data-fid="2" data-kind="${kind}" data-src="${src}">${Q.html}</div>`;return ''})};
const tagFid=(l,id,fid,kind,src)=>{if(!has(l,id))return;const g0=L[l].G[id];L[l].G[id]=function(){const Q=g0.apply(this,arguments);const wrap=h=>/<svg/.test(h||'')&&!/data-fid/.test(h)?`<div data-fid="${fid}" data-kind="${kind}" data-src="${src}">${h}</div>`:h;Q.html=wrap(Q.html);if(Q.opts)Q.opts=Q.opts.map(wrap);if(Q.mount){const m0=Q.mount;Q.mount=(box,a)=>{m0(box,a);box.querySelectorAll('svg').forEach(sv=>{if(!sv.closest('[data-fid]')){const d=document.createElement('div');d.setAttribute('data-fid',fid);d.setAttribute('data-kind',kind);sv.replaceWith(d);d.appendChild(sv)}})}}return Q};L[l].G[id].__pic=1};

/* ---------- Computing ---------- */
for(const id of ['loop','loopfix','ifgrid'])tagGrid('code',id,'robotGrid','code-y36.js: square grid, robot path drawn exactly');
sp('code','loop',{subj:'comp',y:3,cov:0.55,note:'robot-grid items drawn exactly; "why use a loop" items are ideas in words'});
sp('code','loopfix',{subj:'comp',y:3});sp('code','ifgrid',{subj:'comp',y:4});sp('code','cond',NO('selection: the program blocks (if, then, else) are the content'));
rules('code','net',[[/Wi-Fi/,()=>F('network',{q:'wifi'})],[/router do/,()=>F('network',{})],[/seabed|cross the oceans/,()=>F('network',{q:'cable'})],[/Where are websites kept/,()=>F('network',{q:'server'})],[/What is the internet\?|computer network\?/,()=>F('network',{})],[/packets|travel across the internet/,()=>F('network',{packets:true,q:'packets'})]]);
sp('code','net',{subj:'comp',y:3,cov:0.3,note:'network diagram for the 6 items about how networks work (router, Wi-Fi, servers, seabed cables, packets); URLs, browsers and links are words'});
/* 15 Dec: the router item lives in netsvc, not search (search has no router question), so search is words only */
sp('code','search',NO('searching is a words skill: keywords, ranking, ads and checking results are ideas, and none has a true diagram'));
rules('code','netsvc',[[/in the cloud/,()=>F('network',{q:'server'})],[/sends data to the right computer|passes each piece of data|passes data along a network/,()=>F('network',{q:'router'})]]);
sp('code','netsvc',{subj:'comp',y:4,cov:0.12,note:'cloud item (server) and router item (router shown as ?) have the network diagram; the packets item gets none because the diagram would show the answer; other services are named in words'});
rules('code','decomp',[[/rectangle mean/,()=>F('flowchart',{q:'rect'})],[/rounded shape mean/,()=>F('flowchart',{q:'term'})],[/diamond shape mean/,()=>F('flowchart',{q:'diamond'})]]);
sp('code','decomp',{subj:'comp',y:6,cov:0.18,note:'flowchart symbols drawn for the 3 flowchart items; decomposition and abstraction are ideas in words'});
sp('code','safe2',NO('online safety: words are the content'));sp('code','reliable',NO('judging what you read online: words are the content'));
sp('code','respect',NO('respectful and safe behaviour online: words are the content'));sp('code','io',NO('everyday input and output devices named in words'));
sp('code','data',NO('database and data-logging ideas: words are the content'));
sp('code','var',NO('the program listing is the content: she traces the code'));sp('code','trace',NO('the program listing is the content: she traces the code'));
sp('code','debug2',NO('the program listing is the content: she finds the bug'));sp('code','sheet',NO('the spreadsheet table itself is shown: the cells and formula are the content'));

/* ---------- D&T ---------- */
tagFid('make','cubenet',3,'cubeNet','make-y36.js: hexomino nets checked by a fold simulation');sp('make','cubenet',{subj:'dt',y:3});
tagFid('make','circuit',3,'circuitDiagram','make-y36.js: KS2 circuit symbols (cell, lamp, switch)');sp('make','circuit',{subj:'dt',y:4});
tagFid('make','lever',3,'leverDiagram','make-y36.js: lever on a pivot');sp('make','lever',{subj:'dt',y:3,cov:0.6,note:'the lever-motion items are drawn; "which is a lever" items name everyday objects'});
rules('make','shell',[[/two triangles and three rectangles/,()=>F('net',{solid:'triangular prism'})],[/six squares/,()=>F('net',{solid:'cube'})]]);
sp('make','shell',{subj:'dt',y:3,cov:0.12,note:'nets drawn for the two net items; packaging and card-craft know-how is words'});
rules('make','link',[[/fixed pivot is/,()=>F('linkage',{q:'fixed'})],[/loose pivot is/,()=>F('linkage',{q:'loose'})],[/What is a linkage\?|change a movement so that/,()=>F('linkage',{})]]);
sp('make','link',{subj:'dt',y:3,cov:0.18,note:'linkage diagram for pivots and what a linkage is; products named in words'});
sp('make','ktool',NO('naming tools and safe use: the tools are named in words (a drawn tool would be the answer)'));
sp('make','plan',NO('design process ideas: words are the content'));
rules('make','circmc',[[/circle with a cross/,()=>F('symbolQ',{k:'lamp'})],[/complete loop|What does a switch do/,()=>F('circuit',{parts:['cell','lamp','switchOpen']})],[/add another cell/,()=>F('circuit',{parts:['cell','cell','lamp']})]]);
sp('make','circmc',{subj:'dt',y:4,cov:0.15,note:'circuit diagrams for the symbol, switch, loop and extra-cell items; materials and products are words'});
sp('make','season',NO('food seasons and food miles: words are the content'));sp('make','origin',NO('where food comes from: words are the content'));
rules('make','stitch',[[/blanket stitch used for/,()=>F('stitch',{ks:['blanket']})]]);
sp('make','stitch',{subj:'dt',y:4,cov:0.04,note:'blanket stitch along an edge is drawn; "which stitch has no gaps" and "what does running stitch look like" get none, because the picture would be the answer; tools and fabric know-how are words'});
rules('make','gear',[[/(\d+) teeth turns \d+ times?\. It turns a gear with (\d+) teeth/,(Q,m)=>F('gears',{teeth:[+m[1],+m[2]]})],[/(\d+) gears are in a row/,(Q,m)=>F('gearRow',{n:+m[1]})],[/crossed belt/,()=>F('pulleys',{crossed:true})],[/straight belt/,()=>F('pulleys',{})],[/small pulley drives a big/,()=>F('pulleys',{r:[18,40]})],[/big pulley drives a small/,()=>F('pulleys',{r:[40,18]})]]);
sp('make','gear',{subj:'dt',y:5,cov:0.9,note:'every item drawn: two gears with exact tooth counts, a gear train with only the first gear turning marked, pulleys with straight or crossed belts (direction never drawn on the driven one)'});
rules('make','cam',[[/pear-shaped cam give/,()=>F('cams',{ks:['pear'],names:false})],[/round cam with its axle off-centre/,()=>F('cams',{ks:['round'],names:false})],[/snail \(drop\) cam give/,()=>F('cams',{ks:['snail'],names:false})],[/rests on the cam/,()=>F('cams',{ks:['round'],parts:true,q:'follower',names:false})],[/What does a cam do\?/,()=>F('cams',{})]]);
sp('make','cam',{subj:'dt',y:5,cov:0.3,note:'cam profiles with followers for the 5 cam items; gears, pulleys and chains are words here (the gear step draws gears)'});
rules('make','frame',[[/diagonal strut|straw frame stiffer|strongest in a frame/,()=>F('frameBrace',{words:false})],[/beam bridge/,()=>F('bridge',{k:'beam'})],[/hangs its road from cables/,()=>F('bridge',{k:'suspension'})],[/arch bridge pushes/,()=>F('bridge',{k:'arch'})],[/Eiffel Tower/,()=>F('bridge',{k:'tower'})]]);
sp('make','frame',{subj:'dt',y:5,cov:0.45,note:'frames and bridges drawn (no cantilever drawing: a simple one would be inaccurate); load and base items are words'});
const INV={brunel:/Brunel/,baird:/Baird|first working television/,lovelace:/Lovelace|first computer program/,bell:/Graham Bell|telephone/,swan:/Joseph Swan|light bulb/,bernerslee:/Berners-Lee|World Wide Web/,dyson:/Dyson|cyclone vacuum/,heatherwick:/Heatherwick|cauldron/,calvert:/Calvert|road signs/,kwolek:/Kwolek|Kevlar/,cochrane:/Cochrane|dishwasher/,anderson:/Mary Anderson|windscreen wiper/,baylis:/Baylis|wind-up radio/,wmorris:/William Morris|wallpapers and fabrics/};
if(has('make','invent'))PICW.lk('make','invent',Q=>{const say=Q.say||'';for(const [k,re] of Object.entries(INV))if(re.test(say)&&/known for\?$/.test(say))return img(k);return ''});
sp('make','invent',{subj:'dt',y:5,min:4,cov:0.35,note:'"What is X known for?" items show a real portrait (the name is in the question); "Who invented ...?" items get no portrait, because the face would be the answer'});
rules('make','control',[[/light sensor|gets dark/,()=>F('control',{parts:['light sensor','micro:bit','lamp'],q:'input'})],[/temperature sensor|too hot/,()=>F('control',{parts:['temperature sensor','micro:bit','fan'],q:'input'})],[/thermostat/,()=>F('control',{parts:['temperature sensor','thermostat','heating'],q:'process'})],[/makes the wheels turn/,()=>F('control',{parts:['distance sensor','micro:bit','motor'],q:'output'})],[/distance sensor|hits a wall/,()=>F('control',{parts:['distance sensor','micro:bit','motor'],q:'input'})],[/microcontroller/,()=>F('control',{parts:['button','micro:bit','buzzer'],q:'process'})]]);
sp('make','control',{subj:'dt',y:6,cov:0.3,note:'input-process-output diagrams for the sensor and microcontroller items, with the asked part as "?"'});
sp('make','cook',NO('cooking know-how and food safety: words are the content'));sp('make','scale',NO('scaling a recipe is number work: the numbers are the content'));
})();
