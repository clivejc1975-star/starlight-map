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
 const W=other(key,ex,o.same);if(W){let w=[];try{w=walk(W)||[]}catch(e){}if(w.length)out.push(B(`Let me show you one. ${strip(W.say)}`,askH(W)),...w)}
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
const HCLUE=[[/float/,'Which home is built to sit on the water without sinking?'],[/camping/,'When you go camping, you carry your home with you and put it up in a field. It folds up small.'],
 [/on top of each other/,'Look for one tall building with lots of windows: one home above another.'],[/wheels/,'Which home could a car pull along the road? Look for wheels.'],
 [/kings and queens/,'Long ago, kings and queens needed big, strong homes with thick stone walls and towers.'],[/straw/,'Look at the roofs. Which small, simple home has a roof of dry grass stalks?'],
 [/bird/,'A bird lays eggs. It needs a cosy, safe place up in a tree, made of twigs.'],[/dog/,'A pet dog can sleep in its own little wooden house, with a round door.'],
 [/fish/,'A fish can only live in water. Which home is full of water?'],[/horse/,'A horse is big. It needs a building on a farm with a wide door.'],
 [/spider/,'A spider makes its own home from thin, sticky silk threads.'],[/rabbit/,'A rabbit digs into the ground to hide and keep safe.']];
const hClue=Q=>{const c=HCLUE.find(([re])=>re.test(Q.say||''));return c?c[1]:'Who lives there, or what does the home need to do?'};
reg('homes',{intro:[
  B('There are lots of kinds of home. Each home fits who lives in it, or what it needs to do.'),
  B('A houseboat floats on a river. A caravan has wheels. You take a tent when you go camping. A block of flats has lots of homes, one on top of another.',cards([[HP.houseboat,'houseboat'],[HP.caravan,'caravan'],['⛺','tent'],['🏢','block of flats']])),
  B('Long ago, kings and queens lived in castles. A hut is a small, simple home. Some huts have a roof made of straw.',cards([['🏰','castle'],['🛖','hut']])),
  B('Animals have homes too. A bird builds a nest. A dog has a kennel. A pet fish lives in a fish tank. A horse lives in a stable. A spider spins a web. A rabbit digs a burrow.',cards([['🪺','nest'],[HP.kennel,'kennel'],[HP.tank,'fish tank'],[HP.stable,'stable'],['🕸️','web'],['🕳️','burrow']])),
  B('To choose, ask: who lives there? What does the home need to do? Then find the home that fits.')],
 same:(x,y)=>x.key===y.key,
 walk:Q=>[B('Think: who lives there, or what does the home need to do?'),B(hClue(Q)+' Look at each picture. Which one fits?'),fin(Q)],
 cue:Q=>hClue(Q),
 why:[mc('Why does a caravan have wheels?','So a car can pull it to new places',['So it can float','So it can fly'],'A caravan is a home on wheels. A car tows it to a new place, like a campsite.'),
  mc('Why does a rabbit live in a burrow?','It digs under the ground to hide and keep safe',['It likes to swim','It lives up in the trees'],'A rabbit digs a burrow, a hole under the ground. It can hide there from foxes.'),
  mc('Why does a bird build a nest?','To keep its eggs and chicks safe',['To keep its car in','To float on the river'],'A bird lays eggs. The nest keeps the eggs and the baby birds safe and warm.')]});

/* =================== CELEBRATIONS (Reception) =================== */
const FD={Christmas:['🎄','a tree with lights and a star','Christmas is in winter, in December. What do people put up in their homes and decorate?','It is a tree with lights and a star on top.'],
 Diwali:['🪔','a diya lamp','Diwali is the festival of lights. What gives a little flame of light?','It is a little clay lamp with a flame, called a diya.'],
 Eid:['🌙','a crescent moon','People look up at the night sky to know when Eid begins.','It is a thin, curved new moon, called a crescent moon.'],
 'Chinese New Year':['🐉','a dragon dance','At Chinese New Year, people dance in the street inside a long, long animal costume.','It is a dragon, like the long dragon costume in a street dance.'],
 Hanukkah:['🕎','a menorah with candles','At Hanukkah, Jewish families light one more candle each night, for eight nights.','It is a menorah: a candle holder for the candles, lit one more each night.'],
 Easter:['🐣','eggs and chicks','Easter is in spring, when new life begins.','It is a baby chick, hatching out of an egg.'],
 'a birthday':['🎂','a cake with candles','On your birthday, you make a wish and blow.','It is a cake with candles on top.'],
 'Bonfire Night':['🎆','fireworks','On Bonfire Night, look up at the bangs and bright colours in the dark sky.','They are fireworks, bursting in the sky.'],
 Holi:['🎨','coloured powder','At Holi, people get covered in bright colours.','It is bright colours, like the coloured powder people throw.'],
 'Harvest Festival':['🌾','crops from the fields','At Harvest Festival, people give thanks for the food that grew in the fields.','It is a bundle of wheat, a crop from the fields.']};
const festOf=Q=>{const k=String(Q.key||'');if(/^f[ep]/.test(k))return k.slice(2);const n=m1(/goes with (.+)\?/,Q.say);return n||''};
const fp=Q=>/^fp/.test(String(Q.key||''))||/celebration has this/.test(Q.say||'');
reg('celebrate',{intro:[
  B('People celebrate special days in different ways. Each special day has its own special things.'),
  B('Christmas: a tree with lights. Diwali: little lamps called diyas. Eid: a crescent moon. Easter: eggs and chicks. A birthday: a cake with candles.',cards([['🎄','Christmas'],['🪔','Diwali'],['🌙','Eid'],['🐣','Easter'],['🎂','birthday']])),
  B('Bonfire Night: fireworks. Hanukkah: a menorah with candles. Holi: coloured powder. Harvest Festival: crops from the fields. Chinese New Year: a dragon dance.',cards([['🎆','Bonfire Night'],['🕎','Hanukkah'],['🎨','Holi'],['🌾','Harvest'],['🐉','Chinese New Year']])),
  B('To choose, think: on which special day do people have this? What do they do on that day?')],
 same:(x,y)=>festOf(x)===festOf(y),
 walk:Q=>{const f=festOf(Q),d=FD[f];if(fp(Q))return[B(`Look at the picture. ${d?d[3]:'What is it?'}`,Q.html),B('Now think: on which special day do people have this?'),fin(Q)];
  return[B(d?d[2]:'Think about that special day. What do people do?'),B(`Now look at each picture. Which one goes with ${f}?`),fin(Q)]},
 cue:Q=>{const d=FD[festOf(Q)];return fp(Q)?'Say what the picture is. Which special day has it?':(d?d[2]:'Think about what people do on that special day.')},
 why:[mc('Why is Diwali called the festival of lights?','People light lamps and candles',['It is in the summer','People throw coloured powder'],'At Diwali people light little clay lamps called diyas, and candles, to fill their homes with light.'),
  mc('Why do people share eggs at Easter?','Eggs are a sign of new life in spring',['Eggs are a sign of winter','Eggs make the sky light up'],'Easter is in spring. Chicks hatch from eggs, so eggs stand for new life.')]});

/* =================== PLACES NEAR ME (Reception) =================== */
const NCLUE=[[/sandcastle/,'You build it out of sand, right next to the sea.'],[/waves/,'Waves are water rolling in from the sea.'],[/shells/,'Shells come from sea animals. Where does the sea wash them up?'],
 [/swings|slide/,'It is in a playground, where children play on the grass.'],[/sheep/,'Sheep eat grass in big fields, and a farmer looks after them.'],[/cow/,'Cows give us milk, and a farmer looks after them.'],
 [/tractor/,'A tractor works in the fields. A farmer drives it.'],[/shops/,'Where do lots of people go to buy things, along busy streets?'],[/bus stop/,'Buses drive along busy streets, past lots of shops.'],
 [/postbox/,'You post letters on a busy street, near the shops.'],[/squirrel/,'Squirrels climb trees and live high up in them, where trees are everywhere.'],[/trees/,'Which place is full of trees, so many that they grow close together?'],
 [/mushroom/,'Mushrooms grow on damp, shady ground, under lots and lots of trees.']];
const nClue=Q=>{const c=NCLUE.find(([re])=>re.test(Q.say||''));return c?c[1]:'Where have you seen it?'};
reg('near',{intro:[
  B('Different places have different things.'),
  B('The beach is by the sea, with sand and shells. The park has a playground. The farm has fields and farm animals. The town has lots of shops and buses. The woods have lots of trees growing close together.',cards([['🏖️','beach'],['⛲🌳','park'],['🌾','farm'],['🏙️','town'],['🌲🌲','woods']])),
  B('To choose, think: where have you seen it? What else is there? Then find that place.')],
 same:(x,y)=>x.key===y.key||A(x)===A(y),
 walk:Q=>{const t=m1(/find (.+)\?/,Q.say)||'it';return[B(`Think: where have you seen ${t}?`,Q.html),B(nClue(Q)+' Look at each place. Which one has it?'),fin(Q)]},
 cue:Q=>nClue(Q),
 why:[mc('Why would you find waves at the beach?','The beach is next to the sea',['The beach is in the town','Waves live in trees'],'Waves come from the sea, and the beach is right next to the sea.'),
  mc('Why would you find a tractor on a farm?','It works in the fields',['It sells things in shops','It swims in the sea'],'A farmer drives a tractor in the fields, to plough the soil and pull heavy loads.')]});

/* =================== UK COUNTRIES (Year 1) =================== */
const UKN=['England','Scotland','Wales','Northern Ireland'];
const UKH={England:'the biggest country, at the bottom',Scotland:'the country at the top',Wales:'the smaller country sticking out on the left side of England','Northern Ireland':'the country across the sea, on the left, on the island of Ireland'};
const UKMISS={Scotland:'Scotland is joined to England. It is not across the sea.',England:'England is joined to both Scotland and Wales.',Wales:'Wales is joined to England, but it is much smaller than England, and it is not at the top.','Northern Ireland':'Northern Ireland is not joined to England, Scotland or Wales. There is sea in between.'};
const ukOf=Q=>m1(/Tap (.+?) on/,Q.say);
reg('ukc',{intro:[
  B('The United Kingdom has four countries: England, Scotland, Wales and Northern Ireland.',ukMap()),
  B('Find each one by where it is. Scotland is at the top. England is the biggest, at the bottom. Wales sticks out on the left side of England. Northern Ireland is across the sea, on the left, on the island of Ireland.',ukMap({labels:true})),
  B('To find a country, ask: is it at the top, at the bottom, on the left, or across the sea?')],
 same:(x,y)=>ukOf(x)===ukOf(y),
 tap:ex=>{const c=ukOf(ex);return UKN.includes(c)?choose('Your turn! Which country is glowing?',ukMap({glow:c}),UKN,c):null},
 walk:Q=>{const c=ukOf(Q);return[B('The UK has four countries. Look at the four shapes: one at the top, a big one at the bottom, a smaller one on its left, and one across the sea.',ukMap()),
  B(UKMISS[c]?`${UKMISS[c]} Which shape is ${c}?`:`Which shape is ${c}?`),RV(`${c} is ${UKH[c]||'here'}. Tap it!`,ukMap({glow:c}))]},
 cue:Q=>{const c=ukOf(Q);return `Where is ${c}: at the top, at the bottom, on the left, or across the sea?`},
 why:[mc('How many countries are in the United Kingdom?','4',['2','7'],'England, Scotland, Wales and Northern Ireland: four countries.'),
  mc('Which country of the UK is across the sea from the other three?','Northern Ireland',['Wales','Scotland'],'Northern Ireland is on the island of Ireland. The Irish Sea is between it and Great Britain.')]});

/* =================== CAPITAL CITIES (Year 1) =================== */
const CAPS={England:['London','🎡','London has Big Ben and a giant wheel by the river.','Its capital is the biggest city in the UK, in the south-east of England, on a big river.'],
 Scotland:['Edinburgh','🏰','Edinburgh has a castle on a big rock.','Its capital is on the east side of Scotland, near the sea.'],
 Wales:['Cardiff','🐉','Remember the red dragon on the flag of Wales: the dragon picture goes with Cardiff.','Its capital is in the south of Wales, by the sea.'],
 'Northern Ireland':['Belfast','🚢','Big ships, like the Titanic, were built in Belfast.','Its capital is on the east side of Northern Ireland, by the sea.']};
const capOf=Q=>m1(/capital city of (.+)\?/,Q.say);
const capDot=c=>{const p=CAPS[c]&&M.ukCaps&&M.ukCaps[CAPS[c][0]];return p?ukMap({glow:c,dot:p}):ukMap({glow:c})};
reg('caps',{intro:[
  B('A capital city is the city where a country is run from. The country\'s leaders meet there to make the rules.'),
  B('Each country in the UK has its own capital city. The dots show where they are.',ukMap({caps:true})),
  B('England: London, with Big Ben and a giant wheel. Scotland: Edinburgh, with a castle on a big rock.',cards([['🎡','London'],['🏰','Edinburgh']])),
  B('Wales: Cardiff. Wales has a red dragon on its flag. Northern Ireland: Belfast, where big ships like the Titanic were built.',cards([['🐉','Cardiff'],['🚢','Belfast']])),
  B('To answer, find the country on the map. The dot is its capital. Then remember the picture clue.')],
 same:(x,y)=>capOf(x)===capOf(y),
 walk:Q=>{const c=capOf(Q),d=CAPS[c];return[B(`Find ${c} on the map. It is glowing. The dot shows its capital city.`,capDot(c)),
  B(`${d?d[3]:'Think of its capital.'} Which city is it?`),RV(`The capital of ${c} is ${d?d[0]:A(Q)}. ${d?d[2]:''}`,ansH(Q))]},
 cue:Q=>`Find ${capOf(Q)||'the country'} on the map. Remember the picture clue for its capital.`,
 why:[mc('What is a capital city?','The city where a country is run from',['Any small village','A city by the sea'],'A capital city is where the country\'s leaders meet to make the rules.'),
  mc('What is the capital city of the whole United Kingdom?','London',['Cardiff','Edinburgh'],'London is the capital of England and of the whole UK. The UK Parliament meets there.')]});

/* =================== COMPASS (Year 1) =================== */
const DIRS={north:['up','up from'],east:['to the right','to the right of'],south:['down','down from'],west:['to the left','to the left of']};
const ROSE=big('⬆️N ➡️E ⬇️S ⬅️W',40);
const dirOf=Q=>m1(/What is (\w+) of/,Q.say);
reg('compass',{intro:[
  B('A compass shows four directions: north, east, south and west.',ROSE),
  B('On a map, north is at the top. Then go round clockwise, the way a clock\'s hands go: north, east, south, west. To remember the order, say: Never Eat Shredded Wheat!',ROSE),
  B('So north is up, east is to the right, south is down, and west is to the left. Find the direction, then look that way from the middle.')],
 same:(x,y)=>dirOf(x)===dirOf(y),
 walk:Q=>{const d=dirOf(Q),D=DIRS[d]||['that way','that way from'];const ew=d==='east'||d==='west';
  return[B(`The question says ${d}. Find ${d} on the compass. Which way does it point: up, down, left or right?`,Q.html),
   B(ew?'Careful: east and west are easy to mix up. Go round clockwise from north at the top: north, east, south, west. Then look that way from the fox.':'Then look that way from the fox, to the very next square.'),
   fin(Object.assign({},Q,{why:`${cap(d)} is ${D[0]} on this map, so look ${D[1]} the fox.`}),'So it is')]},
 cue:Q=>`Find ${dirOf(Q)} on the compass. Which way does it point from the fox?`,
 why:[mc('Which helps you remember north, east, south, west?','Never Eat Shredded Wheat',['Red, yellow, blue','One, two, three'],'The first letters, N, E, S and W, give the order going round clockwise from the top.'),
  mc('If north is up, where is south?','down',['up','left'],'South is opposite north, so if north is up, south is down.'),
  mc('If north is up, where is west?','to the left',['to the right','up'],'Go round clockwise: north is up, east is right, south is down, west is left.')]});

/* =================== LAND AND SEA WORDS, TOWN AND COUNTRY WORDS (Year 1) =================== */
const PH={beach:['🏖️','sand or pebbles beside the sea','"sand or pebbles" and "beside the sea"','This is the sand or pebbles at the edge of the sea, where you can build sandcastles.'],
 cliff:['🪨','a high, steep rock wall by the sea','"steep rock wall" and "by the sea"','A mountain is high too, but its sides slope. This is a steep wall of rock, right by the sea.'],
 forest:['🌲','a big area full of trees','"full of trees"','This is lots and lots of trees, all growing together.'],
 mountain:['⛰️','a very high hill','"very high"','This is not a small rise in the land. It is very, very high.'],
 river:['🏞️','water flowing across the land to the sea','"flowing across the land"','The sea is a big area of salty water. This water flows across the land.'],
 sea:['🌊','a big area of salty water','"big area of salty water"','A river flows across the land. This is a big area of salty water.'],
 island:['🏝️','land with water all around it','"water all around"','Look for land with water on every side.'],
 soil:['🟫','the earth that plants grow in','"plants grow in"','Plants push their roots down into it. It is brown, and you can dig it.'],
 valley:['🏔️','low land between hills','"low land" and "between hills"','A hill rises up. This is the low land in between.'],
 hill:['🌾','land that rises up, lower than a mountain','"rises up" and "lower than a mountain"','A mountain is very high. This land only rises up a little.']};
const HU={city:['🏙️','a very big, busy place, bigger than a town','"very big" and "bigger than a town"','A town is smaller than this. This place is the biggest of all.'],
 village:['🏡','a small place with a few houses, a church and maybe a shop','"small place" and "a few houses"','A town and a city are much bigger. This place is small.'],
 factory:['🏭','a building where things are made','"things are made"','Here, machines and workers make things.'],
 farm:['🚜','a place where food is grown and animals are kept','"food is grown" and "animals"','Food grows in the fields here, and animals are kept.'],
 office:['🏢','a place where people work at desks','"work at desks"','People work here sitting at desks, with computers and phones.'],
 harbour:['⚓','a place by the shore where boats stay safe','"boats stay safe"','Boats shelter here from the big waves, safe by the shore.'],
 shop:['🏪','a place where you buy things','"buy things"','Here you pay money and take things home.'],
 town:['🏘️','a place bigger than a village, but smaller than a city','"bigger than a village" and "smaller than a city"','A village is smaller, and a city is bigger. This place is in the middle.'],
 port:['🚢','a place where big ships load and unload','"big ships" and "load and unload"','Big ships come here to load and unload what they carry.']};
const art=w=>w==='soil'?'soil':(/^[aeiou]/.test(w)?'an ':'a ')+w;
const wordOf=(L,Q)=>{const d=m1(/^Which word means (.+)\?$/,strip(Q.say));if(d){const w=Object.keys(L).find(k=>L[k][1]===d);return{w,mode:'d'}}
 const p=m1(/shows (?:an? )?(\w+)\?/,Q.say);return{w:p,mode:'p'}};
const wordSpec=(L,intro,why)=>({intro,same:(x,y)=>wordOf(L,x).w===wordOf(L,y).w,
 walk:Q=>{const{w,mode}=wordOf(L,Q),d=L[w];if(!d)return[B('Say each word and what it means. Which one matches?'),fin(Q)];
  if(mode==='d')return[B(`Listen for the clue words: ${d[2]}.`,Q.html),B(`${d[3]} Which word means that?`),fin(Q)];
  return[B(`What does ${art(w)} look like? ${cap(art(w))} is ${d[1]}.`),B('Look at each picture. Which one matches that meaning?'),fin(Q)]},
 cue:Q=>{const{w,mode}=wordOf(L,Q),d=L[w];if(!d)return 'Say each word and what it means.';return mode==='d'?`Listen for the clue words: ${d[2]}.`:`${cap(art(w))} is ${d[1]}. Find that picture.`},
 why});
const wl=(L,ws)=>ws.map(w=>`${cap(art(w))} is ${L[w][1]}.`).join(' ');
reg('physw',wordSpec(PH,[
  B('Geographers have special words for the land and the sea. Each word has a meaning.'),
  B(wl(PH,['beach','cliff','sea','island']),scenes(['beach','cliff','sea','island'].map(w=>[PH[w][0],w]))),
  B(wl(PH,['hill','mountain','valley','river']),scenes(['hill','mountain','valley','river'].map(w=>[PH[w][0],w]))),
  B(wl(PH,['forest','soil']),scenes(['forest','soil'].map(w=>[PH[w][0],w]))),
  B('To choose, listen to the meaning and pick out its clue words, like "salty water" or "between hills". Then find the word that matches.')],
 [mc('What is the difference between a hill and a mountain?','A mountain is much higher',['A hill is higher','A mountain is wet'],'A mountain is a very high hill. A hill only rises up a little.'),
  mc('What is an island?','Land with water all around it',['A big area of trees','A river'],'An island is surrounded by water. Great Britain is an island!')]));
reg('humw',wordSpec(HU,[
  B('Some words are about places people build and use. Each word has a meaning.'),
  B('A village is a small place with a few houses, a church and maybe a shop. A town is bigger than a village. A city is a very big, busy place, bigger than a town.',scenes(['village','town','city'].map(w=>[HU[w][0],w]))),
  B(wl(HU,['farm','factory','office','shop']),scenes(['farm','factory','office','shop'].map(w=>[HU[w][0],w]))),
  B(wl(HU,['harbour','port']),scenes(['harbour','port'].map(w=>[HU[w][0],w]))),
  B('To choose, listen to the meaning and pick out its clue words, like "things are made" or "big ships". Then find the word that matches.')],
 [mc('Which is biggest?','a city',['a village','a town'],'A village is small, a town is bigger, and a city is the biggest.'),
  mc('Where are things made?','a factory',['an office','a harbour'],'A factory is a building where machines and workers make things.')]));

/* =================== SEAS AROUND THE UK (Year 2) =================== */
const SEAP={'North Sea':'The dot is on the right of the map, to the east of Britain.','Irish Sea':'The dot is in the sea between Great Britain and Ireland.','English Channel':'The dot is at the bottom, south of England, near France.','Atlantic Ocean':'The dot is far out on the left, past Scotland and Ireland, in the open ocean. Careful: the Irish Sea is west too, but it is the narrow sea between the two islands.'};
const seaOf=Q=>A(Q);
const SDOTS=()=>{const s=M.ukSeas||{};return [['North Sea','1'],['Irish Sea','2'],['English Channel','3'],['Atlantic Ocean','4']].filter(([n])=>s[n]).map(([n,t])=>[s[n][0],s[n][1],t])};
reg('seas',{intro:[
  B('Great Britain is an island, so it has sea all around it. Each sea has a name.',ukMap()),
  B('1 is the North Sea, to the east. 2 is the Irish Sea, between Great Britain and Ireland. 3 is the English Channel, to the south, between England and France. 4 is the Atlantic Ocean, the huge open ocean far out to the west.',ukMap({dots:SDOTS()})),
  B('To name a sea, look where the dot is: east, south, between Britain and Ireland, or far out west?')],
 same:(x,y)=>seaOf(x)===seaOf(y),
 walk:Q=>[B('Find the pink dot. Is it east of Britain, south by France, between Britain and Ireland, or far out to the west?',Q.html),B(`${SEAP[seaOf(Q)]||'Look at the land on each side of the dot.'} Which sea is there?`),fin(Q)],
 cue:'Where is the dot: east, south by France, between Britain and Ireland, or far out west?',
 why:[mc('Which sea lies between England and France?','the English Channel',['the Irish Sea','the North Sea'],'The English Channel is the sea to the south of England, with France on the other side.'),
  mc('Why is the Atlantic called an ocean, not a sea?','It is much bigger and deeper',['It is fresh water','It is very small'],'An ocean is a huge area of salty water, far bigger and deeper than a sea.')]});

/* =================== CONTINENTS (Year 2) =================== */
const CN=['Africa','Antarctica','Asia','Europe','North America','South America','Oceania'];
const CONH={Africa:'the big continent just below Europe, with the Equator across its middle',Antarctica:'the icy land all along the very bottom, round the South Pole',Asia:'the biggest continent, to the right of Europe',Europe:'the small continent at the top in the middle. The UK is in Europe','North America':'the top one of the two continents on the left','South America':'the bottom one of the two continents on the left',Oceania:'at the bottom on the right, with Australia and lots of islands'};
const CMISS={Europe:'The UK is in Europe. Find the UK first, at the top in the middle of the map.',Asia:'Asia is the biggest continent. Find the biggest shape of land.',Africa:'Find Europe first, at the top in the middle. Then look just below it.',
 'North America':'Find the two continents on the left of the map. Is North America the top one or the bottom one?','South America':'Find the two continents on the left of the map. Is South America the top one or the bottom one?',
 Oceania:'Find Asia, the biggest. Oceania is not joined to it. Look below it and to the right, for Australia.',Antarctica:'Antarctica is round the South Pole. Where is south on a map?'};
const contOf=Q=>m1(/Tap (.+?) on/,Q.say);
reg('cont',{intro:[
  B('The world has seven continents: huge areas of land. Africa, Antarctica, Asia, Europe, North America, South America and Oceania.',worldMap({labels:true})),
  B('The UK is in Europe. Europe is small, at the top in the middle. Asia is the biggest, to the right of Europe. Africa is just below Europe.',worldMap({labels:true})),
  B('North America is at the top on the left, and South America is below it. Oceania, with Australia, is at the bottom on the right. Antarctica is the icy land along the very bottom.',worldMap({labels:true})),
  B('To find a continent, ask: is it at the top or the bottom? On the left, in the middle, or on the right? What is next to it?')],
 same:(x,y)=>contOf(x)===contOf(y),
 tap:ex=>{const c=contOf(ex);if(!CN.includes(c))return null;const o=[c,...CN.filter(x=>x!==c).sort(()=>Math.random()-.5).slice(0,3)];return choose('Your turn! Which continent is glowing?',worldMap({glow:c}),o,c)},
 walk:Q=>{const c=contOf(Q);return[B('Look at the big shapes of land on the world map.',worldMap()),B(CMISS[c]||`Where is ${c}?`),RV(`${c} is ${CONH[c]||'here'}. Tap it!`,worldMap({glow:c}))]},
 cue:Q=>`Where is ${contOf(Q)}: top or bottom? Left, middle or right? What is next to it?`,
 why:[mc('How many continents are there?','7',['4','12'],'There are seven continents: Africa, Antarctica, Asia, Europe, North America, South America and Oceania.'),
  mc('Which is the biggest continent?','Asia',['Europe','Oceania'],'Asia has more land than any other continent, and more people live there than anywhere else.')]});

/* =================== OCEANS (Year 2) =================== */
const OCP={'Pacific Ocean':'The dot is on the far left, to the left of North and South America. Careful: the Atlantic is on the other side of the Americas.','Atlantic Ocean':'The Americas are on the left of the dot. Europe and Africa are on its right.','Indian Ocean':'Asia is above the dot. Africa is on its left and Australia is on its right.','Arctic Ocean':'The dot is at the very top of the world, near the North Pole.','Southern Ocean':'The dot is near the very bottom, next to icy Antarctica.'};
reg('ocean',{intro:[
  B('There are five oceans: the Pacific, the Atlantic, the Indian, the Arctic and the Southern Ocean.',worldMap({oceans:true})),
  B('Find each one by the land around it. The Pacific is the biggest, between the Americas and Asia. The Atlantic is between the Americas and Europe and Africa. The Indian Ocean is below Asia, between Africa and Australia.',worldMap({oceans:true})),
  B('The Arctic Ocean is at the very top, round the North Pole. The Southern Ocean goes all the way round Antarctica, at the bottom.',worldMap({oceans:true})),
  B('To name an ocean, look at the land on each side of the dot.')],
 same:(x,y)=>A(x)===A(y),
 walk:Q=>[B('Find the pink dot. Which land is on each side of it?',Q.html),B(`${OCP[A(Q)]||'Look at the land around the dot.'} Which ocean is there?`),fin(Q)],
 cue:'Find the dot. Which land is on each side of it?',
 why:[mc('Which ocean is the biggest?','the Pacific Ocean',['the Arctic Ocean','the Indian Ocean'],'The Pacific is the biggest and deepest ocean. It is bigger than all the land on Earth put together.'),
  mc('Which ocean is between the UK and America?','the Atlantic Ocean',['the Indian Ocean','the Southern Ocean'],'The Atlantic Ocean lies between Europe, where the UK is, and the Americas.')]});

/* =================== HOT AND COLD PLACES (Year 2) =================== */
const HC=[[/hottest/,'Find the Equator, the line round the middle of the Earth.','Where does the sun shine most strongly: round the middle, or at the top and the bottom?','Where does the sun shine most strongly?'],
 [/coldest/,'Find the North Pole at the top of the Earth and the South Pole at the bottom.','Where is the sun weakest, so there is ice all year? The seaside can feel chilly, but it is not frozen all year.','Where is the sun weakest, with ice all year?'],
 [/very cold/,'Very cold places are near the poles, with ice and snow.','Which animal has thick fur, so it can live on the ice?','Which animal is made for ice and snow?'],
 [/hot and dry/,'Hot, dry places are deserts, with sand and hardly any rain.','Penguins and polar bears like the cold. Which animal can go a long time without a drink?','Which animal can manage with very little water?'],
 [/winter/,'Think about winter where you live, in the UK.','Is it hot then? Does it rain a lot?','Think of a winter day where you live.']];
const hc=Q=>HC.find(([re])=>re.test(Q.say||''));
reg('hotcold',{intro:[
  B('The Equator is an imaginary line round the middle of the Earth.',worldMap({equator:true,poles:true})),
  B('Near the Equator the sun is high in the sky all year, so it is hot. Near the North and South Poles the sun is low and weak, so it is freezing.',big('🌴☀️ &nbsp; 🧊🐧')),
  B('Animals live where their bodies suit the weather. Polar bears have thick fur for the icy Arctic. Camels can go a long time without water, so they live in hot, dry deserts, where it hardly ever rains.',big('🐻‍❄️ &nbsp; 🐪')),
  B('In the UK, winters are often cold, wet and windy. Summers are warmer.',big('🌧️')),
  B('To choose, ask: is it near the Equator, or near a pole? Hot or cold? Wet or dry?')],
 same:(x,y)=>x.say===y.say,
 walk:Q=>{const h=hc(Q);if(!h)return[B('Is it near the Equator, or near a pole? Hot or cold?'),fin(Q)];return[B(h[1],Q.html||worldMap({equator:true,poles:true})),B(h[2]),fin(Q)]},
 cue:Q=>{const h=hc(Q);return h?h[3]:'Is it near the Equator, or near a pole?'},
 why:[mc('Why is it hot near the Equator?','The sun is strongest there',['It is near the sea','There are never any clouds'],'Near the Equator the sun is high in the sky all year, so its heat is strongest there.'),
  mc('Why do polar bears have thick fur?','To keep warm in the icy Arctic',['To keep cool in the desert','To help them climb trees'],'Polar bears live on the ice near the North Pole. Thick fur and fat keep them warm.')]});
})();
