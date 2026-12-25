/* audit 7 Dec 2026: fixes for the units in packet humanities-1 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Map Room (Wonder Palace): homes, celebrate, near (Reception); ukc, caps, compass, physw, humw (Year 1); seas, cont, ocean, hotcold (Year 2).
   Every lesson now teaches the facts and the way to find the answer, works one example that is not the one she taps, and ends with her tap.
   Walk-throughs are about this question and stop one step short on the first miss; the reveal gives the answer and the reason.
   The hint strip is a short cue that never holds the answer. Speech never reads emoji. */
(function(){const T=TEACH,V=T.v,strip=T.strip,A=T.A;
const noE=s=>String(s||'').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍⃣]/gu,'').replace(/\s+([.,!?:;])/g,'$1').replace(/\s+/g,' ').trim();
const B=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:noE(strip(o.say||text))}));
const RV=(text,html,o={})=>B(text,html,Object.assign({},o,{reveal:true}));
const norm=s=>strip(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const isPic=s=>!!s&&!/[a-z0-9]/i.test(s);
const m1=(re,s,i=1)=>{const m=re.exec(s||'');return m?m[i]:''};
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const big=(h,fs=56)=>`<div class="tv-row" style="font-size:${fs}px;line-height:1.25">${h}</div>`;
const ansH=Q=>Q&&Array.isArray(Q.opts)&&Q.opts[Q.ans]!=null?`<div class="tv-row" style="font-size:64px">${Q.opts[Q.ans]}</div>`:'';
const askH=ex=>ex.html&&!ex.mount?ex.html:`<div class="tv-big" style="font-size:34px">${ex.say}</div>`;
const card=(pic,lab)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;margin:4px 8px"><span style="font-size:52px;line-height:1.1">${pic}</span><small style="font-size:20px">${lab}</small></span>`;
const cards=list=>`<div class="tv-row" style="flex-wrap:wrap;justify-content:center">${list.map(([p,l])=>card(p,l)).join('')}</div>`;
/* the reveal: the reason, then the answer (a picture answer is spoken as "this one") */
const fin=(Q,lead='So the answer is')=>{const a=A(Q),w=strip(Q.why||'');const has=norm(a)?norm(w).includes(norm(a)):w.includes(a);let t=!a?(w||'Now you know!'):has?w:`${w?w+' ':''}${lead} ${a}.`;
 const say=a&&isPic(a)?t.split(a).join('this one'):t;return RV(t,ansH(Q),{say})};
/* a different item from the same generator, for the worked example */
const other=(key,ex,same)=>{const g=T.genFor(key);if(!g)return null;const sm=same||((x,y)=>A(x)===A(y)||x.say===y.say);
 for(let i=0;i<40;i++){let w;try{w=g()}catch(e){return null}if(w&&!w.__why&&!sm(w,ex))return w}return null};
/* a tap on the example's own choices */
const tapOf=ex=>{if(!Array.isArray(ex.opts)||ex.opts.length<2||!(ex.ans>=0))return null;let idx=ex.opts.map((_,i)=>i);
 if(idx.length>4)idx=[ex.ans,...idx.filter(i=>i!==ex.ans).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
 return{text:`Your turn! ${ex.say}`,say:noE(`Your turn! ${strip(ex.say)}`),html:askH(ex),tap:{opts:idx.map(i=>ex.opts[i]),ans:idx.indexOf(ex.ans),no:'Not that one. Think about the clue again.'}}};
/* lesson: teach the facts and the method, work one example fully, then she taps a different one */
const les=(key,intro,walk,o={})=>ex=>{const out=intro.map(x=>typeof x==='string'?B(x):x);if(!ex||ex.__why)return out;
 const W=other(key,ex,o.same);if(W){let w=[];try{w=walk(W)||[]}catch(e){}if(w.length)out.push(B(`Look at this one. ${strip(W.say)}`,askH(W)),...w)}
 const t=o.tap?o.tap(ex):tapOf(ex);if(t)out.push(t);return out};
const reg=(id,spec)=>{const key='K:maproom:'+id;return T.fix(key,{lesson:les(key,spec.intro,spec.walk,spec),walk:spec.walk,cue:spec.cue,why:spec.why})};
const mc=T.mc;
const choose=(say,html,names,right,no)=>{const o=names.slice().sort(()=>Math.random()-.5);return{text:say,say:noE(say),html,tap:{opts:o,ans:o.indexOf(right),no:no||'Not that one. Look at where it is on the map.'}}};

/* ---------- maps (the palace's own outlines, lands/maps-data.js) ---------- */
const M=window.WMAPS||{};
const UKCOL=['#69db7c','#ffd43b','#ff8cc6','#b197fc'];
const UKLAB={Scotland:[160,255],England:[290,505],Wales:[158,530],'Northern Ireland':[62,388]};
const lab=(x,y,t,fs=20,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${fs}" font-weight="700" text-anchor="${anchor}" fill="#fff" stroke="#0b2a40" stroke-width="5" paint-order="stroke" font-family="Fredoka,sans-serif">${t}</text>`;
const ukMap=(o={})=>{if(!M.uk)return '';const h=o.h||300;return `<svg viewBox="0 0 400 690" width="${Math.round(h*400/690)}" height="${h}" style="max-width:100%"><rect width="400" height="690" rx="20" fill="#174a6e"/>`+
 Object.entries(M.uk).map(([n,d],i)=>`<path d="${d}" fill="${UKCOL[i%4]}" stroke="${o.glow===n?'#fff':'#0b2a40'}" stroke-width="${o.glow===n?6:2}" opacity="${o.glow&&o.glow!==n?.4:1}"/>`).join('')+
 (o.labels?Object.entries(UKLAB).map(([n,[x,y]])=>n==='Northern Ireland'?lab(x,y-8,'Northern',16)+lab(x,y+10,'Ireland',16):lab(x,y,n,n==='Wales'?18:22)).join(''):'')+
 (o.dot?`<circle cx="${o.dot[0]}" cy="${o.dot[1]}" r="14" fill="#ff5fa2" stroke="#fff" stroke-width="4"/>`:'')+
 (o.dots||[]).map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="15" fill="#ff5fa2" stroke="#fff" stroke-width="3"/>${lab(x,y+7,t,20)}`).join('')+
 (o.caps?Object.entries(M.ukCaps||{}).map(([t,[x,y]])=>`<circle cx="${x}" cy="${y}" r="10" fill="#ff5fa2" stroke="#fff" stroke-width="3"/>${lab(x,y+32,t,19)}`).join(''):'')+'</svg>'};
const CC={Africa:'#ffd43b',Antarctica:'#e9f4ff',Asia:'#ff8cc6',Europe:'#b197fc','North America':'#69db7c','South America':'#ffa94d',Oceania:'#4dabf7'};
const CLAB={'North America':[150,78],'South America':[262,272],Europe:[432,82],Africa:[440,205],Asia:[600,95],Oceania:[700,302],Antarctica:[400,384]};
const OLAB={'Pacific Ocean':[66,236,'Pacific'],'Atlantic Ocean':[318,214,'Atlantic'],'Indian Ocean':[590,278,'Indian'],'Arctic Ocean':[440,28,'Arctic'],'Southern Ocean':[560,352,'Southern']};
const worldMap=o=>{o=o||{};if(!M.world)return '';return `<svg viewBox="0 0 800 400" width="660" height="330" style="max-width:100%"><rect width="800" height="400" rx="18" fill="#174a6e"/>`+
 (o.equator?'<path d="M0 200H800" stroke="#ffe48a" stroke-width="3" stroke-dasharray="10 8"/>'+lab(12,192,'Equator',18,'start'):'')+
 Object.entries(M.world).map(([n,d])=>`<path d="${d}" fill="${CC[n]}" stroke="${o.glow===n?'#fff':'#0b2a40'}" stroke-width="${o.glow===n?4:1}" opacity="${o.glow&&o.glow!==n?.35:1}"/>`).join('')+
 (o.labels?Object.entries(CLAB).map(([n,[x,y]])=>lab(x,y,n,19)).join(''):'')+
 (o.oceans?Object.values(OLAB).map(([x,y,t])=>lab(x,y,t,19)).join(''):'')+
 (o.poles?lab(400,16,'North Pole',16)+lab(400,396,'South Pole',16):'')+
 (o.dot?`<circle cx="${o.dot[0]}" cy="${o.dot[1]}" r="13" fill="#ff5fa2" stroke="#fff" stroke-width="4"/>`:'')+'</svg>'};
const scene=(k,e)=>{const p=V.pic&&V.pic('ks1scene',{k,pw:120,ph:90});return p||`<span style="font-size:60px">${e}</span>`};
const scenes=list=>`<div class="tv-row" style="flex-wrap:wrap;justify-content:center;gap:10px">${list.map(([e,w])=>`<span style="display:inline-flex;flex-direction:column;align-items:center">${scene(w,e)}<small style="font-size:20px">${w}</small></span>`).join('')}</div>`;

/* =================== HOMES (Reception) =================== */
const HS=(a,b)=>`<svg viewBox="0 0 64 64" width="1em" height="1em" aria-label="${a}" style="vertical-align:middle">${b}</svg>`;
const HP={houseboat:HS('houseboat','<path d="M2 50q8-4 15 0t15 0t15 0t15 0" stroke="#4cc9f0" stroke-width="4" fill="none"/><path d="M4 38h56l-7 10H11z" fill="#8b5a2b"/><rect x="14" y="22" width="34" height="16" fill="#f4d35e"/><path d="M10 23L31 10L52 23z" fill="#c0504d"/><rect x="19" y="26" width="8" height="6" fill="#7cd6ff"/><rect x="34" y="26" width="7" height="12" fill="#6b3e1f"/>'),
 caravan:HS('caravan','<rect x="4" y="16" width="44" height="28" rx="9" fill="#f6f6f6" stroke="#666" stroke-width="2"/><rect x="10" y="22" width="13" height="9" rx="2" fill="#7cd6ff"/><rect x="29" y="22" width="9" height="19" rx="2" fill="#c0504d"/><path d="M48 38h14" stroke="#666" stroke-width="3"/><circle cx="22" cy="47" r="7" fill="#333"/><circle cx="22" cy="47" r="2.5" fill="#bbb"/>'),
 kennel:HS('kennel','<path d="M8 30L32 10L56 30z" fill="#c0504d"/><rect x="12" y="29" width="40" height="27" fill="#c68642"/><path d="M24 56V44a8 8 0 0 1 16 0v12z" fill="#3b2412"/><rect x="26" y="33" width="12" height="4" rx="2" fill="#ffe48a"/>'),
 tank:HS('fish tank','<rect x="6" y="14" width="52" height="40" rx="3" fill="#bde8f7" stroke="#557" stroke-width="3"/><rect x="6" y="20" width="52" height="34" fill="#4cc9f0" opacity=".55"/><path d="M22 36q8-8 16 0q-8 8-16 0z" fill="#ff8c1a"/><path d="M38 36l7-5v10z" fill="#ff8c1a"/><circle cx="26" cy="35" r="1.5" fill="#222"/><path d="M14 54v-9M18 54v-6M48 54v-8" stroke="#2e8b57" stroke-width="3"/>'),
 stable:HS('stable','<path d="M4 28L32 8L60 28z" fill="#8b2e2e"/><rect x="8" y="27" width="48" height="29" fill="#b5651d"/><rect x="22" y="34" width="20" height="22" fill="#5a3010"/><path d="M22 45h20" stroke="#ffe48a" stroke-width="2"/><path d="M22 34l20 11M42 34L22 45" stroke="#8b5a2b" stroke-width="2"/>')};
/* the clue for each question: what the home must do, or who lives there (never the home's name) */
const HCLUE=[[/float/,'Which home can float on water?'],[/camping/,'You go camping. Which home do you take? It folds up small.'],
 [/on top of each other/,'Look for one tall building with lots of windows: one home above another.'],[/wheels/,'Which home could a car pull along the road? Look for wheels.'],
 [/kings and queens/,'Kings and queens lived in big, strong homes. They had thick walls and towers.'],[/straw/,'Which small home has a roof of dry grass?'],
 [/bird/,'A bird lays eggs. It needs a safe place up in a tree.'],[/dog/,'A pet dog can sleep in its own little house.'],
 [/fish/,'A fish can only live in water. Which home is full of water?'],[/horse/,'A horse is big. It needs a wide door.'],
 [/spider/,'A spider makes its home from thin, sticky thread.'],[/rabbit/,'A rabbit digs in the ground to hide.']];
const hClue=Q=>{const c=HCLUE.find(([re])=>re.test(Q.say||''));return c?c[1]:'Who lives there? What do they need?'};
reg('homes',{intro:[
  B('There are lots of kinds of home. Who lives in each one?'),
  B('A houseboat floats. A caravan has wheels. A tent is for camping. Flats are homes on top of homes.',cards([[HP.houseboat,'houseboat'],[HP.caravan,'caravan'],['⛺','tent'],['🏢','block of flats']])),
  B('Kings and queens lived in castles. A hut is a small home. Some huts have a straw roof.',cards([['🏰','castle'],['🛖','hut']])),
  B('A bird has a nest. A dog has a kennel. A fish has a tank. A horse has a stable. A spider has a web. A rabbit has a burrow.',cards([['🪺','nest'],[HP.kennel,'kennel'],[HP.tank,'fish tank'],[HP.stable,'stable'],['🕸️','web'],['🕳️','burrow']])),
  B('Who lives there? What do they need? Then pick the home.')],
 same:(x,y)=>x.key===y.key,
 walk:Q=>[B('Who lives there? What do they need?'),B(hClue(Q)+' Look at each picture. Which one fits?'),fin(Q)],
 cue:Q=>hClue(Q),
 why:[mc('Why does a caravan have wheels?','A car can pull it',['It can float','It can fly'],'A caravan has wheels. A car pulls it to a new place.'),
  mc('Why does a rabbit live in a burrow?','It digs to hide',['It swims','It lives in a tree'],'A rabbit digs a hole. It is a burrow. The rabbit hides there.'),
  mc('Why does a bird build a nest?','To keep eggs safe',['To keep a car in','To float'],'A bird lays eggs. The nest keeps them safe and warm.')]});

/* =================== CELEBRATIONS (Reception) =================== */
const FD={Christmas:['🎄','a tree with lights','Christmas is in winter. What do people put up at home?','It is a tree with lights and a star.'],
 Diwali:['🪔','a diya lamp','Diwali is the festival of lights. What gives a little flame of light?','It is a little lamp. It is called a diya.'],
 Eid:['🌙','a crescent moon','People look up at the night sky for Eid.','It is a thin, bent moon. It is a crescent moon.'],
 'Chinese New Year':['🐉','a dragon dance','It is Chinese New Year. People dance in a long costume.','It is a dragon. People dance in it.'],
 Hanukkah:['🕎','a menorah with candles','At Hanukkah, people light one more candle each night.','It is a menorah. It holds the candles.'],
 Easter:['🐣','eggs and chicks','Easter is in spring, when new life begins.','It is a baby chick. It hatched from an egg.'],
 'a birthday':['🎂','a cake with candles','On your birthday, you make a wish and blow.','It is a cake with candles on top.'],
 'Bonfire Night':['🎆','fireworks','It is Bonfire Night. Look up! Bang! What do you see?','They are fireworks, bursting in the sky.'],
 Holi:['🎨','coloured powder','At Holi, people get covered in bright colours.','It is bright powder. People throw it at each other.'],
 'Harvest Festival':['🌾','crops from the fields','At Harvest Festival, people say thank you for food.','It is wheat from the fields.']};
const festOf=Q=>{const k=String(Q.key||'');if(/^f[ep]/.test(k))return k.slice(2);const n=m1(/goes with (.+)\?/,Q.say);return n||''};
const fp=Q=>/^fp/.test(String(Q.key||''))||/celebration has this/.test(Q.say||'');
reg('celebrate',{intro:[
  B('People celebrate special days in different ways. Each special day has its own special things.'),
  B('Christmas has a tree. Diwali has lamps. Eid has a moon. Easter has eggs. A birthday has a cake.',cards([['🎄','Christmas'],['🪔','Diwali'],['🌙','Eid'],['🐣','Easter'],['🎂','birthday']])),
  B('Bonfire Night has fireworks. Hanukkah has candles. Holi has bright powder. Harvest has wheat. Chinese New Year has a dragon.',cards([['🎆','Bonfire Night'],['🕎','Hanukkah'],['🎨','Holi'],['🌾','Harvest'],['🐉','Chinese New Year']])),
  B('Think of the special day. What do people do?')],
 same:(x,y)=>festOf(x)===festOf(y),
 walk:Q=>{const f=festOf(Q),d=FD[f];if(fp(Q))return[B(`Look at the picture. ${d?d[3]:'What is it?'}`,Q.html),B('Now think: on which special day do people have this?'),fin(Q)];
  return[B(d?d[2]:'Think about that special day. What do people do?'),B(`Now look at each picture. Which one goes with ${f}?`),fin(Q)]},
 cue:Q=>{const d=FD[festOf(Q)];return fp(Q)?'Say what the picture is. Which special day has it?':(d?d[2]:'Think about what people do on that special day.')},
 why:[mc('Why is Diwali called the festival of lights?','People light lamps',['It is in summer','People throw powder'],'At Diwali people light little lamps. They fill their homes with light.'),
  mc('Why do people share eggs at Easter?','Chicks hatch from eggs',['It is cold','Eggs light up'],'Easter is in spring. Chicks hatch from eggs. Eggs mean new life.')]});

/* =================== PLACES NEAR ME (Reception) =================== */
const NCLUE=[[/sandcastle/,'You make it out of sand, by the sea.'],[/waves/,'Waves are water rolling in from the sea.'],[/shells/,'Shells come from sea animals. Where does the sea wash them up?'],
 [/swings|slide/,'You play on it in the playground.'],[/sheep/,'Sheep eat grass in big fields.'],[/cow/,'Cows give us milk. A farmer looks after them.'],
 [/tractor/,'A tractor works in the fields. A farmer drives it.'],[/shops/,'Where do lots of people go to buy things?'],[/bus stop/,'Buses drive along busy streets, past lots of shops.'],
 [/postbox/,'You post letters near the shops.'],[/squirrel/,'Squirrels climb trees. They live up in them.'],[/trees/,'Which place is full of trees?'],
 [/mushroom/,'Mushrooms grow where it is damp. They grow under lots of trees.']];
const nClue=Q=>{const c=NCLUE.find(([re])=>re.test(Q.say||''));return c?c[1]:'Where have you seen it?'};
reg('near',{intro:[
  B('Different places have different things.'),
  B('The beach is by the sea. The park has a playground. The farm has animals. The town has shops. The woods have trees.',cards([['🏖️','beach'],['⛲🌳','park'],['🌾','farm'],['🏙️','town'],['🌲🌲','woods']])),
  B('To choose, think: where have you seen it? What else is there? Then find that place.')],
 same:(x,y)=>x.key===y.key||A(x)===A(y),
 walk:Q=>{const t=m1(/find (.+)\?/,Q.say)||'it';return[B(`Where have you seen ${t}?`,Q.html),B(nClue(Q)+' Look at each place. Which one has it?'),fin(Q)]},
 cue:Q=>nClue(Q),
 why:[mc('Where do waves come from?','The sea',['The town','The trees'],'Waves come from the sea. The beach is by the sea.'),
  mc('What does a tractor do?','It works in fields',['It sells things','It swims'],'A farmer drives a tractor in the fields. It pulls big loads.')]});

/* =================== UK COUNTRIES (Year 1) =================== */
const UKN=['England','Scotland','Wales','Northern Ireland'];
const UKH={England:'the biggest country, at the bottom',Scotland:'the country at the top',Wales:'the small one on the left of England','Northern Ireland':'the one over the sea, on the left'};
const UKMISS={Scotland:'Scotland is joined to England. It is not across the sea.',England:'England is joined to both Scotland and Wales.',Wales:'Wales is joined to England. It is much smaller.','Northern Ireland':'Northern Ireland is not joined to England, Scotland or Wales. There is sea in between.'};
const ukOf=Q=>m1(/Tap (.+?) on/,Q.say);
reg('ukc',{intro:[
  B('The United Kingdom has four countries: England, Scotland, Wales and Northern Ireland.',ukMap()),
  B('Scotland is at the top. England is the biggest. Wales is on the left of England. Northern Ireland is over the sea.',ukMap({labels:true})),
  B('Is it at the top or the bottom? Is it over the sea?')],
 same:(x,y)=>ukOf(x)===ukOf(y),
 tap:ex=>{const c=ukOf(ex);return UKN.includes(c)?choose('Your turn! Which country is glowing?',ukMap({glow:c}),UKN,c):null},
 walk:Q=>{const c=ukOf(Q);return[B('The UK has four countries. Look at the four shapes.',ukMap()),
  B(UKMISS[c]?`${UKMISS[c]} Which one is ${c}?`:`Which one is ${c}?`),RV(`${c} is ${UKH[c]||'here'}. Tap it!`,ukMap({glow:c}))]},
 cue:Q=>{const c=ukOf(Q);return `Where is ${c}? At the top? At the bottom? On the left? Over the sea?`},
 why:[mc('How many countries are in the UK?','4',['2','7'],'England, Scotland, Wales and Northern Ireland. That is four.'),
  mc('Which one is over the sea?','Northern Ireland',['Wales','Scotland'],'The Irish Sea is in the way. You go by boat or plane.')]});

/* =================== CAPITAL CITIES (Year 1) =================== */
const CAPS={England:['London','🎡','London has Big Ben and a giant wheel.','It is the biggest city in the UK. It is on a big river.'],
 Scotland:['Edinburgh','🏰','Edinburgh has a castle on a big rock.','It is in Scotland, on the right side, near the sea.'],
 Wales:['Cardiff','🐉','Remember the red dragon on the flag of Wales: the dragon picture goes with Cardiff.','It is in Wales, at the bottom, by the sea.'],
 'Northern Ireland':['Belfast','🚢','Big ships, like the Titanic, were built in Belfast.','It is in Northern Ireland, by the sea.']};
const capOf=Q=>m1(/capital city of (.+)\?/,Q.say);
const capDot=c=>{const p=CAPS[c]&&M.ukCaps&&M.ukCaps[CAPS[c][0]];return p?ukMap({glow:c,dot:p}):ukMap({glow:c})};
reg('caps',{intro:[
  B('Each country has a capital city. The leaders meet there to make rules.'),
  B('Each country in the UK has its own capital city. The dots show where they are.',ukMap({caps:true})),
  B('England: London, with Big Ben and a giant wheel. Scotland: Edinburgh, with a castle on a big rock.',cards([['🎡','London'],['🏰','Edinburgh']])),
  B('Wales has Cardiff. Its flag has a red dragon. Northern Ireland has Belfast. Big ships were built there.',cards([['🐉','Cardiff'],['🚢','Belfast']])),
  B('To answer, find the country on the map. The dot is its capital. Then remember the picture clue.')],
 same:(x,y)=>capOf(x)===capOf(y),
 walk:Q=>{const c=capOf(Q),d=CAPS[c];return[B(`Find ${c} on the map. It is glowing. The dot shows its capital city.`,capDot(c)),
  B(`${d?d[3]:'Think of its capital.'} Which city is it?`),RV(`The capital of ${c} is ${d?d[0]:A(Q)}. ${d?d[2]:''}`,ansH(Q))]},
 cue:Q=>`Find ${capOf(Q)||'the country'} on the map. Remember the picture clue for its capital.`,
 why:[mc('Who meets in the capital city?','the leaders',['the cows','the pirates'],'The leaders meet in the capital city. They make the rules.'),
  mc('What is the capital of the whole UK?','London',['Cardiff','Edinburgh'],'London is the capital of England. It is the capital of the UK too.')]});

/* =================== COMPASS (Year 1) =================== */
const DIRS={north:['up','up from'],east:['to the right','to the right of'],south:['down','down from'],west:['to the left','to the left of']};
const ROSE=big('⬆️N ➡️E ⬇️S ⬅️W',40);
const dirOf=Q=>m1(/What is (\w+) of/,Q.say);
reg('compass',{intro:[
  B('A compass shows four directions: north, east, south and west.',ROSE),
  B('North is at the top. Then go round like a clock: north, east, south, west. Say: Never Eat Shredded Wheat!',ROSE),
  B('North is up. East is right. South is down. West is left.')],
 same:(x,y)=>dirOf(x)===dirOf(y),
 walk:Q=>{const d=dirOf(Q),D=DIRS[d]||['that way','that way from'];const ew=d==='east'||d==='west';
  return[B(`Find ${d} on the compass. Is it up, down, left or right?`,Q.html),
   B(ew?'Go round from the top: north, east, south, west. Then look from the fox.':'Then look that way from the fox. Go one square.'),
   fin(Object.assign({},Q,{why:`${cap(d)} is ${D[0]}. So look ${D[1]} the fox.`}),'So it is')]},
 cue:Q=>`Find ${dirOf(Q)} on the compass. Which way does it point from the fox?`,
 why:[mc('Which helps you remember north, east, south, west?','Never Eat Shredded Wheat',['Red, yellow, blue','One, two, three'],'Never Eat Shredded Wheat goes round from the top: N, E, S, W.'),
  mc('If north is up, where is south?','down',['up','left'],'North is up. South is the other way, so it is down.'),
  mc('If north is up, where is west?','to the left',['to the right','up'],'North is up. East is right. South is down. West is left.')]});

/* =================== LAND AND SEA WORDS, TOWN AND COUNTRY WORDS (Year 1) =================== */
const PH={beach:['🏖️','the sand by the sea','"sand or pebbles" and "beside the sea"','You can make sandcastles here, by the sea.'],
 cliff:['🪨','a high wall of rock by the sea','"steep rock wall" and "by the sea"','This is a steep wall of rock. It is by the sea.'],
 forest:['🌲','a big area full of trees','"full of trees"','This is lots and lots of trees, all growing together.'],
 mountain:['⛰️','a very high hill','"very high"','This is not a small rise in the land. It is very, very high.'],
 river:['🏞️','water that runs to the sea','"flowing across the land"','The sea is a big area of salty water. This water flows across the land.'],
 sea:['🌊','a big area of salty water','"big area of salty water"','A river flows across the land. This is a big area of salty water.'],
 island:['🏝️','land with water all around it','"water all around"','Look for land with water on every side.'],
 soil:['🟫','the earth that plants grow in','"plants grow in"','Plants push their roots down into it. It is brown, and you can dig it.'],
 valley:['🏔️','low land between hills','"low land" and "between hills"','A hill rises up. This is the low land in between.'],
 hill:['🌾','land that goes up a bit','"rises up" and "lower than a mountain"','A mountain is very high. This land only rises up a little.']};
const HU={city:['🏙️','a very big, busy place','"very big" and "bigger than a town"','A town is smaller than this. This place is the biggest of all.'],
 village:['🏡','a small place with a few houses','"small place" and "a few houses"','A town is much bigger. A city is too.'],
 factory:['🏭','a building where things are made','"things are made"','Here, machines and workers make things.'],
 farm:['🚜','a place with fields and animals','"food is grown" and "animals"','Food grows in the fields here, and animals are kept.'],
 office:['🏢','a place where people work at desks','"work at desks"','People work here sitting at desks, with computers and phones.'],
 harbour:['⚓','a place where boats stay safe','"boats stay safe"','Boats are safe here from the big waves.'],
 shop:['🏪','a place where you buy things','"buy things"','Here you pay money and take things home.'],
 town:['🏘️','bigger than a village, smaller than a city','"bigger than a village"','A village is small. A city is very big. This is in the middle.'],
 port:['🚢','a place where big ships load and unload','"big ships" and "load and unload"','Big ships stop here to drop off their loads.']};
const art=w=>w==='soil'?'soil':(/^[aeiou]/.test(w)?'an ':'a ')+w;
const wordOf=(L,Q)=>{const d=m1(/^Which word means (.+)\?$/,strip(Q.say));if(d){const w=Object.keys(L).find(k=>L[k][1]===d);return{w,mode:'d'}}
 const p=m1(/shows (?:an? )?(\w+)\?/,Q.say);return{w:p,mode:'p'}};
const wordSpec=(L,intro,why)=>({intro,same:(x,y)=>wordOf(L,x).w===wordOf(L,y).w,
 walk:Q=>{const{w,mode}=wordOf(L,Q),d=L[w];if(!d)return[B('Say each word and what it means. Which one matches?'),fin(Q)];
  if(mode==='d')return[B(`Listen for the clue words: ${d[2]}.`,Q.html),B(`${d[3]} Which word is it?`),fin(Q)];
  return[B(`What is ${art(w)}? It is ${d[1]}.`),B('Look at each picture. Which one matches that meaning?'),fin(Q)]},
 cue:Q=>{const{w,mode}=wordOf(L,Q),d=L[w];if(!d)return 'Say each word and what it means.';return mode==='d'?`Listen for the clue words: ${d[2]}.`:`${cap(art(w))} is ${d[1]}. Find it.`},
 why});
const wl=(L,ws)=>ws.map(w=>`${cap(art(w))} is ${L[w][1]}.`).join(' ');
reg('physw',wordSpec(PH,[
  B('Geographers have special words for the land and the sea. Each word has a meaning.'),
  B(wl(PH,['beach','cliff']),scenes(['beach','cliff'].map(w=>[PH[w][0],w]))),
  B(wl(PH,['sea','island']),scenes(['sea','island'].map(w=>[PH[w][0],w]))),
  B(wl(PH,['hill','mountain']),scenes(['hill','mountain'].map(w=>[PH[w][0],w]))),
  B(wl(PH,['valley','river']),scenes(['valley','river'].map(w=>[PH[w][0],w]))),
  B(wl(PH,['forest','soil']),scenes(['forest','soil'].map(w=>[PH[w][0],w]))),
  B('Listen for the clue words, like "salty water". Then find the word.')],
 [mc('Which one is higher?','a mountain',['a hill','a beach'],'A mountain is very high. A hill is not so high.'),
  mc('An island has water all around it. Which is an island?','Great Britain',['a forest','a river'],'Great Britain has sea all around it.')]));
reg('humw',wordSpec(HU,[
  B('Some words are about places people build and use. Each word has a meaning.'),
  B('A village is small. A town is bigger. A city is the biggest.',scenes(['village','town','city'].map(w=>[HU[w][0],w]))),
  B(wl(HU,['farm','factory']),scenes(['farm','factory'].map(w=>[HU[w][0],w]))),
  B(wl(HU,['office','shop']),scenes(['office','shop'].map(w=>[HU[w][0],w]))),
  B(wl(HU,['harbour','port']),scenes(['harbour','port'].map(w=>[HU[w][0],w]))),
  B('Listen for the clue words, like "big ships". Then find the word.')],
 [mc('Which is biggest?','a city',['a village','a town'],'A village is small. A town is bigger. A city is the biggest.'),
  mc('Where are things made?','a factory',['an office','a harbour'],'People and machines make things in a factory.')]));

/* =================== SEAS AROUND THE UK (Year 2) =================== */
const SEAP={'North Sea':'The dot is on the right of the map. That is east.','Irish Sea':'The dot is between Great Britain and Ireland.','English Channel':'The dot is at the bottom, near France.','Atlantic Ocean':'The dot is far out on the left. It is in the big, open ocean.'};
const seaOf=Q=>A(Q);
const SDOTS=()=>{const s=M.ukSeas||{};return [['North Sea','1'],['Irish Sea','2'],['English Channel','3'],['Atlantic Ocean','4']].filter(([n])=>s[n]).map(([n,t])=>[s[n][0],s[n][1],t])};
reg('seas',{intro:[
  B('Great Britain has sea all around it. Each sea has a name.',ukMap()),
  B('1 is the North Sea. 2 is the Irish Sea. 3 is the English Channel. 4 is the Atlantic Ocean. It is huge.',ukMap({dots:SDOTS()})),
  B('To name a sea, look where the dot is: east, south, between Britain and Ireland, or far out west?')],
 same:(x,y)=>seaOf(x)===seaOf(y),
 walk:Q=>[B('Find the pink dot. Is it left, right, or by France?',Q.html),B(`${SEAP[seaOf(Q)]||'What land is next to the dot?'} Which sea is it?`),fin(Q)],
 cue:'Where is the dot? Left, right, or by France?',
 why:[mc('Which sea is next to France?','the English Channel',['the Irish Sea','the North Sea'],'The English Channel is south of England. France is on the other side.'),
  mc('Which one is bigger, an ocean or a sea?','an ocean',['a sea','the same'],'An ocean is huge and deep. It is much bigger than a sea.')]});

/* =================== CONTINENTS (Year 2) =================== */
const CN=['Africa','Antarctica','Asia','Europe','North America','South America','Oceania'];
const CONH={Africa:'the big one, under Europe',Antarctica:'the icy land at the very bottom',Asia:'the biggest one, on the right of Europe',Europe:'small, at the top in the middle. The UK is in Europe','North America':'on the left, at the top','South America':'on the left, at the bottom',Oceania:'at the bottom, on the right'};
const CMISS={Europe:'The UK is in Europe. Look at the top, in the middle.',Asia:'Asia is the biggest continent. Find the biggest shape of land.',Africa:'Find Europe first, at the top in the middle. Then look just below it.',
 'North America':'Find the two continents on the left of the map. Is North America the top one or the bottom one?','South America':'Find the two continents on the left of the map. Is South America the top one or the bottom one?',
 Oceania:'Find Asia, the biggest. Oceania is not joined to it. Look below it and to the right, for Australia.',Antarctica:'Antarctica is round the South Pole. Where is south on a map?'};
const contOf=Q=>m1(/Tap (.+?) on/,Q.say);
reg('cont',{intro:[
  B('The world has seven continents: huge areas of land. Africa, Antarctica, Asia, Europe, North America, South America and Oceania.',worldMap({labels:true})),
  B('Europe is small. It is at the top, in the middle. Asia is the biggest. Africa is under Europe.',worldMap({labels:true})),
  B('North America is at the top, on the left. South America is under it. Australia is in Oceania. Antarctica is icy, at the very bottom.',worldMap({labels:true})),
  B('Is it at the top or the bottom? On the left or the right?')],
 same:(x,y)=>contOf(x)===contOf(y),
 tap:ex=>{const c=contOf(ex);if(!CN.includes(c))return null;const o=[c,...CN.filter(x=>x!==c).sort(()=>Math.random()-.5).slice(0,3)];return choose('Your turn! Which continent is glowing?',worldMap({glow:c}),o,c)},
 walk:Q=>{const c=contOf(Q);return[B('Look at the big shapes of land.',worldMap()),B(CMISS[c]||`Where is ${c}?`),RV(`${c} is ${CONH[c]||'here'}. Tap it!`,worldMap({glow:c}))]},
 cue:Q=>`Where is ${contOf(Q)}: top or bottom? Left, middle or right? What is next to it?`,
 why:[mc('How many continents are there?','7',['4','12'],'There are seven continents: Africa, Antarctica, Asia, Europe, North America, South America and Oceania.'),
  mc('Which is the biggest continent?','Asia',['Europe','Oceania'],'Asia is the biggest. It has the most people too.')]});

/* =================== OCEANS (Year 2) =================== */
const OCP={'Pacific Ocean':'The dot is on the far left. It is on the left of the Americas.','Atlantic Ocean':'The Americas are on the left. Europe and Africa are on the right.','Indian Ocean':'Asia is above it. Africa is on the left. Australia is on the right.','Arctic Ocean':'The dot is at the very top, near the North Pole.','Southern Ocean':'The dot is at the very bottom, by icy Antarctica.'};
reg('ocean',{intro:[
  B('There are five oceans: Pacific, Atlantic, Indian, Arctic and Southern.',worldMap({oceans:true})),
  B('The Pacific is the biggest. The Atlantic is next to Europe. The Indian Ocean is under Asia.',worldMap({oceans:true})),
  B('The Arctic Ocean is at the very top. The Southern Ocean is at the very bottom.',worldMap({oceans:true})),
  B('What land is next to the dot?')],
 same:(x,y)=>A(x)===A(y),
 walk:Q=>[B('Find the pink dot. Which land is on each side of it?',Q.html),B(`${OCP[A(Q)]||'What land is next to the dot?'} Which ocean is it?`),fin(Q)],
 cue:'Find the dot. Which land is on each side of it?',
 why:[mc('Which ocean is the biggest?','the Pacific Ocean',['the Arctic Ocean','the Indian Ocean'],'The Pacific is the biggest and deepest ocean. It is bigger than all the land on Earth put together.'),
  mc('Which ocean is between the UK and America?','the Atlantic Ocean',['the Indian Ocean','the Southern Ocean'],'The Atlantic has Europe on one side. The Americas are on the other.')]});

/* =================== HOT AND COLD PLACES (Year 2) =================== */
const HC=[[/hottest/,'Find the Equator, the line round the middle of the Earth.','Where does the sun shine most strongly: round the middle, or at the top and the bottom?','Where does the sun shine most strongly?'],
 [/coldest/,'The North Pole is at the top. The South Pole is at the bottom.','Where is there ice all year?','Where is the sun weakest, with ice all year?'],
 [/very cold/,'Very cold places are near the poles, with ice and snow.','Which animal has thick fur for the ice?','Which animal is made for ice and snow?'],
 [/hot and dry/,'Hot, dry places are deserts, with sand and hardly any rain.','Penguins and polar bears like the cold. Which animal can go a long time without a drink?','Which animal can manage with very little water?'],
 [/winter/,'Think about winter where you live, in the UK.','Is it hot then? Does it rain a lot?','Think of a winter day where you live.']];
const hc=Q=>HC.find(([re])=>re.test(Q.say||''));
reg('hotcold',{intro:[
  B('The Equator goes round the middle of the Earth. It is not a real line.',worldMap({equator:true,poles:true})),
  B('It is hot near the Equator. The sun is strong there. It is freezing near the Poles. The sun is weak there.',big('🌴☀️ &nbsp; 🧊🐧')),
  B('A polar bear has thick fur for the ice. A camel needs little water, so it can live in the desert.',big('🐻‍❄️ &nbsp; 🐪')),
  B('In the UK, winters are often cold, wet and windy. Summers are warmer.',big('🌧️')),
  B('To choose, ask: is it near the Equator, or near a pole? Hot or cold? Wet or dry?')],
 same:(x,y)=>x.say===y.say,
 walk:Q=>{const h=hc(Q);if(!h)return[B('Is it near the Equator, or near a pole? Hot or cold?'),fin(Q)];return[B(h[1],Q.html||worldMap({equator:true,poles:true})),B(h[2]),fin(Q)]},
 cue:Q=>{const h=hc(Q);return h?h[3]:'Is it near the Equator, or near a pole?'},
 why:[mc('Where is the sun strongest?','the Equator',['the North Pole','the South Pole'],'The sun is high in the sky at the Equator. So it is hot.'),
  mc('What does thick fur do for a polar bear?','keeps it warm',['keeps it cool','helps it climb'],'Polar bears live on the ice. Fur and fat keep them warm.')]});
})();
