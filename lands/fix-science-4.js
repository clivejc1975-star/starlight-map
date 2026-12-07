/* audit 7 Dec 2026: fixes for the units in packet science-4 (see /mnt/project-files/{kid}-lessonaudit/). Uses TEACH.fix / TEACH.patch.
   Science Lab (a-sci): s3lite, s3shad, s3forc, s3mag (Year 3); s4key, s4env, s4dig, s4chain, s4state, s4cycle (Year 4).
   Each lesson teaches every idea the bank asks about, works one example that is not in the bank, and ends with a tap on a new
   question she has to apply the ideas to. Walk-throughs are about THIS question: the first miss gets a clue that names the
   likely mistake and stops one step short; the reveal gives the reason and the answer. The hint strip is a short clue that
   never holds the answer. The reasons come from the bank items themselves (5th element, lands/acad-sci3.js and acad-sci4.js),
   so the spoken explanation after a question and the reveal say the same thing. Understanding questions are authored per unit,
   each with one defensible answer. Speech never reads emoji, arrows or the degree sign. */
(function(){const T=TEACH,strip=T.strip;
const noE=s=>String(s||'').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍⃣]/gu,'').replace(/→/g,', ').replace(/(\d+) ?°C/g,'$1 degrees Celsius').replace(/\s+([.,!?:;])/g,'$1').replace(/,\s*,/g,',').replace(/\s+/g,' ').trim();
const B=(text,html,o={})=>T.b(text,html,Object.assign({},o,{say:noE(strip(o.say||text))}));
const RV=(text,html,o={})=>B(text,html,Object.assign({},o,{reveal:true}));
/* pictures */
const E=(s,sz)=>`<div style="font-size:${sz||52}px;line-height:1.3">${s}</div>`;
const lab=a=>`<div class="tv-row">${a.map(([e,t])=>`<div style="text-align:center;margin:4px 10px"><div style="font-size:46px;line-height:1.2">${e}</div><div style="font-size:19px;font-weight:600">${t}</div></div>`).join('')}</div>`;
const arrow=(a,sym='→')=>`<div class="tv-row" style="font-size:22px">${a.map(([e,t])=>`<div style="text-align:center;margin:2px 4px"><div style="font-size:44px">${e}</div><div style="font-weight:600">${t}</div></div>`).join(`<span style="font-size:34px">${sym}</span>`)}</div>`;
const chips=a=>`<div class="tv-row" style="flex-wrap:wrap;justify-content:center">${a.map(x=>`<span style="display:inline-block;margin:4px 6px;padding:6px 14px;border:2px solid #c9b98f;border-radius:14px;font-size:22px;font-weight:600">${x}</span>`).join('')}</div>`;
const big=t=>`<div class="tv-big" style="font-size:30px;line-height:1.3">${t}</div>`;
const fig=(k,o,fb)=>window.PIC&&PIC.has&&PIC.has(k)?PIC.fig(k,o||{}):(fb||'');
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto"><rect width="${w}" height="${h}" rx="14" fill="#fffdf6"/>${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||18}" font-weight="${o.w||600}" fill="${o.c||'#2b2350'}" text-anchor="${o.a||'middle'}" font-family="Fredoka,sans-serif">${t}</text>`;
const shadowPic=near=>{const ox=near?150:230,h=near?110:62;return svg(460,200,`<circle cx="40" cy="100" r="18" fill="#ffd34d"/><path d="M58 100 L${ox} ${100-(near?22:14)} M58 100 L${ox} ${100+(near?22:14)}" stroke="#ffd34d" stroke-width="3" opacity=".7"/>
 <rect x="${ox}" y="${100-(near?22:14)}" width="14" height="${near?44:28}" rx="4" fill="#8a5a2b"/><rect x="400" y="20" width="10" height="160" fill="#999"/>
 <rect x="384" y="${100-h/2}" width="16" height="${h}" rx="4" fill="#333" opacity=".8"/>${tx(40,150,'torch')}${tx(ox+7,175,'object')}${tx(392,195,near?'big shadow':'small shadow')}`)};
/* a food chain with the Sun shining on the producer (no "is eaten by" arrow from the Sun) */
const chainPic=list=>`<div style="text-align:center"><div style="font-size:40px;line-height:1">☀️</div><div style="font-size:17px;font-weight:600;margin-bottom:2px">sunlight shines on the plant</div>${arrow(list)}</div>`;

const MC=(say,right,wrong,why,cue)=>()=>{const opts=[right,...wrong].sort(()=>Math.random()-.5);return{say,opts,ans:opts.indexOf(right),why,cue}};
const BANK=id=>{const L=window.LK&&LK.LANDS&&LK.LANDS['a-sci'];return L&&L.BANK&&L.BANK[id]||[]};
const reg=(id,u)=>{const key='K:a-sci:'+id;const items=BANK(id);
 const because={};items.forEach(it=>{because[it[0]]=it[4]||''});
 const miss=items.filter(it=>!u.C[it[0]]||!it[4]).map(it=>it[0]);if(miss.length)console.warn('fix-science-4: '+id+' has no clue or reason for',miss);
 const qOf=Q=>Q&&(Q.key||Q.say)||'';
 const walk=Q=>{const q=qOf(Q),a=T.A(Q),c=u.C[q];const why=because[q]||strip(Q&&Q.why||'');
  const out=[B('Think it through: '+(c?c[1]:u.gen))];
  out.push(RV(`${why?why+' ':''}So the answer is: ${a}.`));return out};
 const cue=Q=>{if(!Q)return '';if(Q.__why)return Q.cue||'';const c=u.C[qOf(Q)];return c?c[0]:''};
 const lesson=()=>{const out=u.intro.map(([t,h,s])=>B(t,h,s?(typeof s==='string'?{say:s}:s):{}));
  const [eq,et,er,eh]=u.ex;out.push(B('Let me show you one. '+eq,eh||big(eq)),B('Think it through: '+et),B(er));
  const [tq,tr,tw,th]=u.tap;const opts=[tr,...tw].sort(()=>Math.random()-.5);
  out.push({text:'Your turn! '+tq,say:noE('Your turn! '+tq),html:th||big(tq),tap:{opts:opts.map(T.esc),ans:opts.indexOf(tr),no:'Not that one. Think about what we learned, and look again.'}});return out};
 return T.fix(key,{lesson,walk,cue,because,why:u.why.map(w=>MC(...w))})};

/* =================== Year 3: light =================== */
reg('s3lite',{gen:'which idea from the lesson fits this question?',
 intro:[
  ['We need light to see. With no light at all, it is dark and we cannot see anything. Darkness is simply the absence of light.',E('💡👀')],
  ['A light source makes its own light, like the Sun, a candle, a torch or a lamp. The Moon and mirrors are not light sources: they only reflect light that comes from something else.',lab([['☀️','source'],['🕯️','source'],['🌕','reflects'],['🪞','reflects']])],
  ['Light travels in straight lines, so it cannot bend round corners. We see a book when light from a lamp bounces off it and travels into our eyes.',E('💡 ➡️ 📖 ➡️ 👀',44)],
  ['Smooth, shiny surfaces reflect light best. Rough surfaces scatter it, and dark ones soak it up. Reflective strips on a cyclist send car headlight beams straight back to the driver, so the cyclist is seen in the dark.',lab([['🪞','shiny: reflects well'],['🧶','rough: scatters'],['🚲✨','strips: seen at night']])],
  ['The Sun is the brightest light in our sky. It is a star, much closer to us than any other star. Never look straight at the Sun, not even with sunglasses on: its light can damage your eyes. On bright days, sunglasses help protect your eyes.',lab([['☀️','never stare'],['🕶️','for bright days']])]],
 ex:['Is a shiny spoon a light source?','in a dark cupboard, does the spoon shine at all? It only shines when light from somewhere else hits it.','So a shiny spoon is not a light source. It only reflects light.'],
 tap:['You are in a room with no windows, and the lamp is switched off. Why can you not see your book?','there is no light to bounce off it into your eyes',['the book has gone to sleep','your eyes only work outside','books only show in the daytime']],
 C:{
  'What do we need in order to see things?':['Think of a room at night with the lamp off. What is missing?','in a room at night with the lamp off, you cannot see your toys, even though sound and wind are still there. What does seeing need?'],
  'What is darkness?':['Darkness is what you get when something is missing. What?','darkness is not a thing you can add, like paint or smoke. It is what is left when something is taken away. What is taken away when you switch the lamp off?'],
  'Which of these is a light source?':['Which one makes its own light, not just bounces it?','the Moon and a mirror only bounce back light from somewhere else, and a window only lets it through. Which one makes its own light?'],
  'Is the Moon a light source?':['Does the Moon make light, or bounce back light from something else?','the Moon is a big rock. Rocks do not glow by themselves. Where could the Moon\'s shine come from?'],
  'Which of these is NOT a light source?':['Which one would stay dark in a dark room?','switch off every lamp and close the curtains. A candle, a torch and a lamp still shine. Which one would stay dark?'],
  'What does a mirror do to light?':['Shine a torch at a mirror. Where does the beam go?','shine a torch at a mirror. The beam does not vanish, and the mirror does not make any new light. The beam comes bouncing back. What is the science word for bouncing light back?'],
  'Which surface reflects light best?':['Think of a mirror and a fluffy rug. Which bounces light back?','a mirror bounces light back neatly. Rough, furry and dark surfaces scatter light or soak it up. Which choice is most like a mirror?'],
  'Why do cyclists wear reflective strips?':['At night, what light shines on a cyclist?','at night, car headlights shine on the cyclist. The strips do not make light, keep anyone warm or go faster. What do they do with the headlights\' beams?'],
  'Why should we never look straight at the Sun?':['How strong is sunlight?','sunlight is so strong it can hurt. Which part of you would it hurt if you stared at the Sun?'],
  'What helps protect our eyes on a bright, sunny day?':['What do people wear over their eyes on sunny days?','a torch and a magnifying glass add light, and a mirror bounces it into your eyes. What do people wear over their eyes on sunny days to block some light?'],
  'Light travels in...':['Can a torch beam bend round a corner?','shine a torch across a dark room. Does the beam wiggle, spin or zigzag, or does it go one way without bending?'],
  'How do we see a book in a lit room?':['Does the book make light? Then where does the light come from?','a book makes no light, and our eyes do not shine. The lamp lights the room. Where does the lamp\'s light go after it hits the book?'],
  'Which is the brightest light source in our sky?':['Which one lights up the whole sky in the daytime?','the Moon only reflects light, a street lamp lights one street, and other stars look like tiny dots. Which one lights up the whole sky in the daytime?']},
 why:[
  ['Why can we see the Moon at night?','It reflects light from the Sun',['It makes its own light','Street lights shine on it'],'The Moon is a rock with no light of its own. Sunlight bounces off it and travels to our eyes.','Does the Moon make light, or bounce it?'],
  ['Why can a torch beam not light up what is round a corner?','Light travels in straight lines',['The torch is too weak','Corners soak up all the light'],'A torch beam goes straight. It cannot bend round the corner, so the light never reaches what is round there.','Think about the path a beam takes.'],
  ['Why does a mirror shine in a sunny room but not in a dark cupboard?','It only reflects light and makes none of its own',['It switches itself off in the dark','Cupboards are too cold for mirrors'],'A mirror is not a light source. With no light to bounce back, it looks dark.','Is a mirror a light source?'],
  ['Why should you never look at the Sun, even with sunglasses on?','Sunlight is strong enough to damage your eyes for good',['The Sun would get cross','Sunglasses make the Sun brighter'],'Sunglasses only block some light. Sunlight is so strong that staring at the Sun can harm your eyes for good.','How strong is sunlight?'],
  ['Why is a white T-shirt easier to see at night than a black one?','White reflects more light into our eyes',['Black makes its own darkness','White makes its own light'],'Light colours reflect more of the light that hits them, so more light reaches our eyes. Dark colours soak light up.','Which colour bounces back more light?']]});

/* =================== Year 3: shadows =================== */
reg('s3shad',{gen:'which idea about light and shadows fits this question?',
 intro:[
  ['Light travels in straight lines, so it cannot bend round an object. When an object blocks the light, a dark shadow forms behind it, with the same outline as the object.',shadowPic(false)],
  ['Materials let different amounts of light through. Transparent materials, like glass, let light straight through: you can see clearly through them. Translucent materials, like tracing paper, let some light through: things behind look blurry. Opaque materials, like wood, let no light through.',lab([['🪟','transparent: see clearly'],['📜','translucent: blurry'],['🪵','opaque: see nothing']])],
  ['The less light a material lets through, the darker its shadow. Opaque things make the darkest shadows.',E('🪵 ⬛ &nbsp; 📜 ▒ &nbsp; 🪟 ⬜',40)],
  ['Move the torch closer to the object, and the shadow gets bigger. Move the torch away, and the shadow gets smaller.',shadowPic(true)],
  ['Outside, the Sun is the light. At midday it is high, so shadows are short. In the morning and evening it is low, so shadows are long. A shadow always falls on the side away from the light.',E('🌅 long … ☀️ short … 🌇 long',40)]],
 ex:['A clear plastic bottle: is it transparent, translucent or opaque?','can you see clearly through it? Yes: you can read words through clear plastic.','So clear plastic is transparent.'],
 tap:['A frosted bathroom window lets light in, but you cannot see clearly through it. What is it?','translucent',['transparent','opaque','magnetic']],
 C:{
  'What makes a shadow?':['Stand in front of a torch. What does your body do to the light?','stand between a torch and a wall. Your body is in the way of the beam, and light cannot bend round you. What happens to the light that hits you?'],
  'Which material makes the darkest shadow?':['The less light gets through, the darker the shadow.','the darkest shadow comes from the material that lets the least light through. You can see through glass, clear film and air. Which one can you not see through at all?'],
  'What is a material that lets all light through called?':['Which word means see-through, like glass?','we learned three words: one means see clearly, one means blurry, and one means see nothing. Careful: translucent only lets some light through. Which word goes with glass?'],
  'What is a material that lets some light through called?':['Which word goes with tracing paper: blurry, not clear?','some light gets through, but things behind look blurry, like tracing paper. Careful: transparent means you see clearly. Which word means blurry?'],
  'What is a material that lets no light through called?':['Which word goes with wood: you see nothing through it?','glass lets light through, and tracing paper lets a little through. Wood lets none through. Which word did we use for wood?'],
  'Tracing paper is...':['Can you see clearly through tracing paper, a little, or not at all?','hold tracing paper up to a window. You see blurry shapes, not a clear picture. Clear means transparent and nothing means opaque. Which word means a little?'],
  'A window pane is...':['Can you see clearly through a window?','look out of a window: you can see the garden clearly. Careful: translucent only means blurry. Which word means you see clearly through something?'],
  'A torch moves closer to a puppet. The shadow gets...':['Closer to the torch, the puppet blocks more of the beam.','the torch beam spreads out like a cone. Close to the torch, the puppet blocks a wide part of the cone. Does the dark patch grow or shrink?'],
  'A torch moves away from a puppet. The shadow gets...':['Further from the torch, the puppet blocks less of the beam.','the torch beam spreads out like a cone. Far from the torch, the puppet blocks only a narrow part of it. Does the dark patch grow or shrink?'],
  'When is your shadow shortest on a sunny day?':['When is the Sun highest in the sky?','shadows are short when the Sun shines down from high above. At what time of day is the Sun highest? It is not up at all at midnight.'],
  'Why is your shadow long in the early morning?':['Where is the Sun early in the morning: high or low?','just after sunrise, the Sun has only just come up over the edge of the land, and its light comes from the side. Where in the sky is it?'],
  'A shadow is always on which side of the object?':['Light comes from one side. Where does it get blocked?','light comes from the torch and hits the front of the object. It cannot get through. Is the dark patch on the torch\'s side, or behind?'],
  'What shape is the shadow of a ball?':['What shape is a ball\'s outline from any side?','a shadow has the same outline as the object. Look at a ball from the front, the side or the top. What flat shape is its outline?']},
 why:[
  ['Why is a shadow the same shape as the object?','Light travels in straight lines, so it is blocked in the object\'s outline',['Shadows copy what they see','The object paints it'],'Straight light rays are stopped exactly at the edge of the object, so the dark patch has the same outline.','How does light travel?'],
  ['Why does a wooden block make a darker shadow than tracing paper?','Wood lets no light through',['Wood is heavier','Wood is colder'],'Wood is opaque, so no light gets through. Tracing paper lets some light through, so its shadow is paler.','How much light gets through each one?'],
  ['Why is your shadow short at midday?','The Sun is high, shining down from above',['The Sun is further away at midday','Shadows get tired by lunchtime'],'When light comes from high above, your body blocks only a small patch on the ground, so the shadow is short.','Where is the Sun at midday?'],
  ['Why does a puppet\'s shadow grow when the torch moves closer?','The puppet blocks a wider spread of the beam',['The puppet gets bigger','The wall moves nearer'],'The beam spreads out from the torch. Close to the torch, the puppet blocks a wide part of it, so the shadow is bigger.','How does the beam spread out?'],
  ['Why does your shadow point away from the Sun?','Your body blocks the sunlight, so the dark patch is on the far side',['Shadows are scared of the Sun','The wind blows it that way'],'Light comes from the Sun and cannot pass through you, so the shadow forms on the side away from the Sun.','Where does the light get blocked?']]});

/* =================== Year 3: forces =================== */
reg('s3forc',{gen:'which idea about forces fits this question?',
 intro:[
  ['A force is a push or a pull. A push moves something away from you. A pull moves something towards you.',lab([['🛒','push: away'],['🐕','pull: towards']])],
  ['Forces can make things start moving, stop, speed up, slow down, change direction or change shape. A catch stops a ball. A squeeze changes the shape of clay.',E('⚾🧤 &nbsp; ✊🟠',44)],
  ['Friction is a force between two surfaces that rub together. It slows moving things down. Rough surfaces, like carpet, make more friction than smooth ones, like ice.',lab([['🧊','smooth: little friction'],['🟫','carpet: lots']])],
  ['Sometimes we want more friction: grippy soles, bike brakes, and grit or sand on an icy path. Sometimes we want less: oil on a bike chain, or a smooth slide.',lab([['👟','grip: more'],['🚲','brakes: more'],['🛢️','oil: less']])],
  ['Some forces only work when things touch, like friction or your hand pushing a door. Magnets are different: they can push and pull without touching.',E('✋🚪 &nbsp; 🧲 … 📎',44)],
  ['To find out which floor has the most friction, do a fair test: roll the same car down the same ramp each time, and change only the floor.',E('🚗 ↘ 🟫 🧊 🟩',44)]],
 ex:['A sledge slides fast on snow, then slows down when it reaches grass. Why?','grass is rougher than snow, and rougher surfaces make more friction.','So the sledge slows on the grass because there is more friction there.'],
 tap:['A toy car rolls off a ramp onto a bath towel and stops quickly. Which force slows it down?','friction',['magnetism','sound','light']],
 C:{
  'Opening a drawer is a...':['Does the drawer move towards you or away from you?','when you open a drawer, which way does it move: away from you, or towards you? Which force moves things towards you?'],
  'Kicking a ball is a...':['Does the ball move towards you or away from you?','when you kick, your foot sends the ball away from you. Which force moves things away?'],
  'What is the force that slows things down when surfaces rub?':['Rub your hands together fast. What force do you feel?','rub your hands together. It is hard to make them slide fast, and they get warm. The force between rubbing surfaces has a special name. Careful: magnets do not need to rub.'],
  'On which surface would a toy car travel furthest?':['Which surface is the least rough?','rough surfaces make more friction and slow the car down sooner. Carpet, grass and sand are all rough. Which surface is the least rough?'],
  'Why do trainers have grippy soles?':['Do we want trainers to slip or to grip?','in a race you do not want to slip over. Grippy soles rub hard on the ground. Does that make more friction or less?'],
  'Why do we put oil on a squeaky bike chain?':['Oil is slippery. What does slippery do to rubbing?','the squeak comes from metal parts rubbing. Oil is slippery. Does slippery make the rubbing force bigger or smaller?'],
  'Which needs MORE friction to work well?':['Which one has to slow something down?','slides, ice skates and water slides are fun because you glide. Which one has to slow something down to do its job?'],
  'Which of these forces only works if things touch?':['Which one has to touch to work?','magnets can push and pull across a gap, without touching. Three choices are magnets. Look for the one that has to touch.'],
  'A force can make an object...':['What happens when you kick a ball, or squash clay?','kick a still ball, and it moves. Catch it, and it is still again. Squash some clay. Which choice matches all of that?'],
  'Why do people spread grit or sand on an icy path?':['Ice is very smooth. What would help shoes grip?','ice is so smooth that shoes and tyres slide. Grit and sand are rough. What does a rough surface give you more of?'],
  'A rougher ramp makes a car go...':['Rough surfaces make more friction. Does the car slow sooner or later?','a rough ramp rubs on the wheels more, so there is more friction. More friction slows the car sooner. Does it go further, or not as far?'],
  'You test how far a toy car rolls on different floors. What must stay the same each time?':['In a fair test, only the thing you are testing changes.','you are testing the floors, so the floor is the one thing you change. Everything else that could change how far the car rolls must stay the same. Which choice could change how far it rolls?']},
 why:[
  ['Why does a toy car go further on ice than on carpet?','Ice is smooth, so there is less friction',['Ice is colder','Carpet pulls cars backwards'],'Less friction means less force slowing the car down, so it keeps rolling further.','Which surface rubs less?'],
  ['Why do bike brakes need lots of friction?','Friction slows the wheel, so the bike stops',['Friction makes the bike lighter','Friction keeps the rider warm'],'Brakes rub on the wheel. The more friction, the faster the wheel slows and the bike stops.','What do brakes have to do?'],
  ['Why does oil stop a bike chain squeaking?','It makes the parts slippery, so there is less friction',['It makes the chain heavier','It glues the parts together'],'The squeak comes from metal rubbing on metal. Oil lets the parts slide, so they rub less.','Is oil slippery or grippy?'],
  ['Why is opening a drawer a pull?','You move the drawer towards you',['The drawer is made of wood','You use only one hand'],'A pull moves something towards you. Opening a drawer brings it towards you.','Which way does the drawer move?'],
  ['Why do we use the same car each time in a fair test of floors?','So only the floor changes, and we know it made the difference',['So the test is quicker','Because cars do not like change'],'If we changed the car too, we could not tell whether the car or the floor made the difference.','What should change in a fair test?']]});

/* =================== Year 3: magnets =================== */
reg('s3mag',{gen:'which idea about magnets fits this question?',
 intro:[
  ['Magnets attract some metals: iron, nickel and cobalt. Steel is mostly iron, so it is magnetic too. Most metals, like aluminium, copper and gold, are not magnetic. Plastic, wood and glass are not magnetic either.',lab([['📎','steel clip: yes'],['🔑','steel key: yes'],['💍','gold ring: no'],['🥄','plastic spoon: no']])],
  ['Every magnet has two ends called poles: a north pole and a south pole. Its pull is strongest at the poles. Different poles attract. The same poles repel, pushing apart.',E('N S ➡️⬅️ N S &nbsp;&nbsp; N S ⬅️➡️ S N',34)],
  ['Magnets come in different shapes. A bar magnet is a straight bar. A horseshoe magnet is bent round like a U. There are ring magnets and disc magnets too.',chips(['bar ▬','horseshoe 🧲','ring ◯','disc ●'])],
  ['Magnets act at a distance: they can pull without touching, even through paper and card.',E('🧲 … 📄 … 📎')],
  ['Magnets are useful. A fridge door seal has a magnetic strip that holds the door shut. A compass needle is a tiny magnet: it lines up with the Earth\'s magnetism and points north.',lab([['🚪','fridge seal'],['🧭','compass']])]],
 ex:['Will a magnet pick up a steel spoon?','steel is mostly iron, and iron is a magnetic metal.','So yes: a magnet attracts a steel spoon.'],
 tap:['You hold two magnets so that a south pole faces a north pole. What happens?','they pull together',['they push apart','nothing happens','they get hot']],
 C:{
  'Which of these is attracted to a magnet?':['Which one is made of a magnetic metal?','plastic, wood and glass are not metals at all. Which one is made of a metal that magnets attract?'],
  'Which of these is NOT attracted to a magnet?':['Steel is mostly iron. Which metal here is not magnetic?','iron is magnetic, and steel is mostly iron, so three of these are attracted. Which one is made of a metal that is not magnetic?'],
  'Which metals are magnetic?':['Only a few metals are magnetic. Which group has iron in it?','most metals are not magnetic, so "all metals" is wrong. Steel is attracted because it is mostly iron. Which choice has iron in it?'],
  'What are the two ends of a magnet called?':['The ends are named after directions on a compass.','a compass needle is a tiny magnet that always points the same way round the Earth. The ends of a magnet are named after the top and bottom of the Earth.'],
  'A north pole and a south pole will...':['Are these poles the same or different?','north and south are different poles. Do different poles pull together or push apart?'],
  'Two north poles will...':['Are these poles the same or different?','two north poles are the same. Do the same poles pull together or push apart?'],
  'Two south poles will...':['Are these poles the same or different?','two south poles are the same. Do the same poles pull together or push apart?'],
  'Can a magnet work through paper?':['Can a magnet pull across a gap without touching?','a magnet can pull a paper clip across a small gap. Thin paper is like a very small gap. Does the pull get through?'],
  'Is every metal magnetic?':['Is an aluminium can attracted to a magnet?','a magnet picks up an iron nail. Does it pick up an aluminium can, or a gold ring?'],
  'A compass needle is a tiny magnet that points...':['What do people use a compass to find?','the Earth acts like a giant magnet, and the needle lines up with it. Walkers use a compass to find their way. Which direction is at the top of every compass?'],
  'Magnets can pull without touching. This is called acting at a...':['What word means the gap between two things?','the magnet pulls the paper clip from across a gap. Which word means how far apart two things are?'],
  'Which object uses a magnet?':['Which one holds tight against steel?','a wooden spoon, a glass jar and a cotton sock have no magnet in them. Which one holds tight against a steel frame?'],
  'Which magnet shape looks like a U?':['What does a horse wear on its hooves? What shape is it?','a bar magnet is straight, and ring and disc magnets are round. Which magnet is bent into a U, like the shoe a horse wears?']},
 why:[
  ['Why does a compass needle point north?','It is a magnet lining up with the Earth\'s magnetism',['The wind blows it','North is downhill'],'The Earth acts like a giant magnet, and the needle is a tiny magnet, so it lines up with the Earth.','What is a compass needle made of?'],
  ['Why does a magnet pick up a steel paper clip but not an aluminium can?','Steel is mostly iron, which is magnetic, and aluminium is not',['The can is too big','Paper clips are sticky'],'Only a few metals are magnetic. Iron is one, and steel is mostly iron. Aluminium is not magnetic.','Which metal is magnetic?'],
  ['Why do two north poles push apart?','Poles that are the same repel each other',['North poles are heavier','The magnets are too cold'],'The same poles repel and different poles attract, so two north poles push apart.','Same poles or different poles?'],
  ['Why is a U-shaped magnet called a horseshoe magnet?','A horseshoe is shaped like a U',['Horses made the first magnets','It can only pick up horseshoes'],'It is named after its shape: it looks like the U-shaped shoe a horse wears.','What shape is a horse\'s shoe?'],
  ['Why does a magnet still pick up a paper clip through a sheet of paper?','Its pull acts at a distance and passes through thin paper',['The paper becomes magnetic','The paper clip jumps by itself'],'A magnet does not need to touch. Its pull reaches across a gap and through thin things like paper.','Does a magnet need to touch?']]});

/* =================== Year 4: classification keys =================== */
const KEY=fig('key',{},'');
reg('s4key',{gen:'which group fits these clues?',
 intro:[
  ['We sort living things into groups. Animals with a backbone are vertebrates. Animals without a backbone are invertebrates, like worms and insects.',lab([['🐟','backbone: vertebrate'],['🐛','no backbone: invertebrate']])],
  ['Vertebrates are in five groups. Mammals have fur or hair and feed their babies milk. Birds have feathers and lay hard-shelled eggs. Fish have gills and fins.',lab([['🐄','mammals'],['🐦','birds'],['🐟','fish']])],
  ['Reptiles have dry, scaly skin and lay eggs on land. Amphibians start life in water, can live on land as adults, and have smooth, damp skin.',lab([['🦎','reptile: dry scales'],['💧','amphibian: damp skin']])],
  ['Insects have six legs and three body parts. Arachnids, like spiders, have eight legs and two body parts.',lab([['🐜','6 legs: insect'],['🕷️','8 legs: arachnid']])],
  ['A classification key asks yes or no questions, one at a time. Start at the top, answer each question, and follow the line until you reach a name.',KEY||E('❓ ➡️ yes / no ➡️ ❓')]],
 ex:['Use the key for a robin.','backbone? Yes. Feathers? Yes. That line ends at bird.','So a robin is a bird.',KEY?big('Use the key for a robin.')+KEY:''],
 tap:['Use the key. A rabbit has a backbone, no feathers, and fur. What is it?','a mammal',['a bird','a fish','an invertebrate'],KEY?big('A rabbit has a backbone, no feathers, and fur.')+KEY:''],
 C:{
  'An animal has a backbone. What is it called?':['The backbone is made of bones called vertebrae.','the small bones in a backbone are called vertebrae, and the group name comes from them. Careful: "in" at the start of a word means "not".'],
  'An animal has no backbone. What is it called?':['"In" at the start of a word can mean "not".','animals with a backbone are vertebrates. This animal has no backbone. Which word starts with "in", meaning "not"?'],
  'Which group has feathers and lays eggs?':['Which animals have feathers?','fish and amphibians lay eggs too, but they have no feathers. Only one group has feathers. Think of a robin.'],
  'Which group has fur and feeds its babies milk?':['Think of a cat feeding her kittens.','reptiles and birds lay eggs and have no fur, and insects make no milk. Which group has fur and makes milk, like a cat or a cow?'],
  'Which group has dry scaly skin and lays eggs on land?':['Think of a lizard.','amphibians have damp skin, and fish lay their eggs in water. Which group has dry scales, like a lizard?'],
  'Which group lives in water and on land, with smooth damp skin?':['Think of a frog: a tadpole in a pond, then hopping on land.','a frog starts as a tadpole in a pond, then hops about on land with damp skin. Careful: reptiles have dry scales. Which group is a frog in?'],
  'Which group breathes with gills and has fins?':['Which animals swim with fins all their life?','gills take oxygen out of water, and fins help with swimming. Amphibians lose their gills when they grow up. Which group keeps gills and fins all its life?'],
  'How many legs does an insect have?':['Count the legs on an ant: three on each side.','an ant has three legs on each side of its body. How many is that altogether? Careful: spiders are not insects.'],
  'How many legs does a spider have?':['Spiders are arachnids, not insects.','a spider is not an insect, so it is not the insect number. A spider has four legs on each side. How many is that altogether?'],
  'A whale is...':['Does a whale breathe air and feed its baby milk?','a whale lives in the sea, but that does not make it a fish. It breathes air through a blowhole and feeds its baby milk. Which group does that?'],
  'A frog is...':['Is a frog\'s skin dry and scaly, or smooth and damp?','a frog starts life as a tadpole in water, then lives on land. Its skin is smooth and damp, not scaly. Which group fits?'],
  'A snake is...':['Is a snake\'s skin dry and scaly, or damp?','a snake has no legs, but it does have a backbone. Its skin is dry and scaly. Careful: amphibians have damp skin. Which group has dry scales?'],
  'A bat is...':['Does a bat have feathers or fur?','a bat flies, but it has no feathers, so it is not a bird. It has fur and feeds its babies milk. Which group is that?'],
  'A snail is...':['Does a snail have a backbone inside its soft body?','a snail has a hard shell, but inside it the body is soft, with no bones. What do we call animals with no backbone?'],
  'Use the key. A newt has a backbone, no feathers, no fur, no gills or fins, and smooth damp skin. What is it?':['Follow the key: answer each question, one at a time.','start at the top of the key. Backbone? Yes. Feathers? No. Fur? No. Gills and fins? No. Now read the last box: which group has smooth damp skin?'],
  'Use the key. A shark has a backbone, no feathers and no fur, but it has gills and fins. What is it?':['Follow the key: answer each question, one at a time.','start at the top of the key. Backbone? Yes. Feathers? No. Fur? No. Gills and fins? Yes. Where does that line end?']},
 why:[
  ['Why is a whale a mammal, not a fish?','It breathes air and feeds its baby milk',['It lives in the sea','It is very big'],'Living in water does not make an animal a fish. Mammals breathe air and feed their babies milk, and whales do both.','What do mammals do?'],
  ['Why is a bat a mammal and not a bird?','It has fur and feeds its babies milk',['It flies at night','It hangs upside down'],'Birds have feathers. Bats have fur and feed their babies milk, so they are mammals, even though they fly.','Feathers or fur?'],
  ['Why is a spider not an insect?','It has eight legs, and insects have six',['It is too small','It lives in a web'],'Insects have six legs and three body parts. Spiders have eight legs and two body parts, so they are arachnids.','Count the legs.'],
  ['Why does a classification key ask yes or no questions?','Each answer splits the living things into two smaller groups',['Animals can only say yes or no','It makes the key longer'],'Each yes or no answer sends you down one of two lines, so the group gets smaller until one name is left.','What happens to the group at each question?'],
  ['Why is a snake a reptile, not an amphibian?','Its skin is dry and scaly, not damp',['It has no legs','It is very long'],'Reptiles have dry, scaly skin. Amphibians have smooth, damp skin. A snake\'s skin is dry and scaly.','What is its skin like?']]});

/* =================== Year 4: changing habitats =================== */
reg('s4env',{gen:'how does this change help or harm the living things there?',
 intro:[
  ['Habitats can change. Some changes are natural, like floods, storms and droughts. Some are made by people, like building roads and cutting down forests.',lab([['🌊','flood: natural'],['🛣️','road: people'],['🪓','felling: people']])],
  ['When a habitat is lost or split up, animals lose their homes and food. A road can cut a habitat in two. Plastic and litter can trap animals, or be swallowed.',E('🌳🛣️🌳 &nbsp; 🐢🛍️',44)],
  ['If very few of a living thing are left, it is endangered, like the tiger. If none are left anywhere in the world, it is extinct, like the dodo.',lab([['🐯','endangered'],['🦤','extinct']])],
  ['People can help: plant hedgerows, dig ponds, make nature reserves where wildlife is protected, cut holes in fences for hedgehogs, and recycle to make less waste.',E('🌳🐸🦔♻️')],
  ['Bees and other insects carry pollen between flowers. That is called pollination, and many of our fruit and vegetable crops need it to grow.',E('🐝🌸 ➡️ 🍎🍓',44)]],
 ex:['A farmer fills in a pond to make a car park. Is that good or bad for wildlife?','frogs lay their eggs in ponds, and birds and insects drink there. A car park gives them nothing.','So it is bad: the animals lose part of their habitat.'],
 tap:['A town plants a long row of bushes and trees between two woods. How does this help wildlife?','animals get food, shelter and a safe path',['it keeps all animals out','it makes the woods smaller','it stops the rain']],
 C:{
  'Which is a natural change that can harm a habitat?':['Which one happens without people making it?','nature reserves, new ponds and planted trees are all made by people, and they help wildlife. Which change happens by itself, after heavy rain?'],
  'Which human action helps wildlife?':['Which one gives animals food and shelter?','dropping litter, draining ponds and cutting down forests all take things away from wildlife. Which one gives animals food, shelter and a safe path?'],
  'Why are cleared rainforests a danger to animals?':['What do the trees give the animals living there?','monkeys, birds and insects live in the rainforest trees and eat their fruit and leaves. What happens to all that when the trees are cut down?'],
  'What can plastic in the sea do to animals?':['Is plastic good or dangerous for sea animals?','a turtle can mistake a plastic bag for a jellyfish, and a seal can swim into an old net. Is that good for them, or dangerous?'],
  'What is a nature reserve?':['"Reserve" means kept safe.','to reserve something means to keep it safe. What would a place kept safe for nature be?'],
  'Why is a garden pond good for wildlife?':['Which animals need water to drink or lay eggs in?','think about who visits a pond. Who lays eggs in water? Who comes down to drink? Who lives on the water\'s surface?'],
  'What happens to a habitat when a road is built through it?':['A road cuts across the land. What happens to the habitat?','a road cuts straight across a wood. Animals on one side cannot safely reach the other side. What happens to their habitat?'],
  'Why do bees matter to us?':['What do bees carry from flower to flower?','bees visit flowers and carry yellow pollen from one to the next. Apples and strawberries cannot grow without that. What job do bees do for farmers?'],
  'What do we call a plant or animal at risk of dying out?':['Are there still a few left, or none at all?','this living thing still has a few left, but very few. Careful: extinct means none are left at all. Which word means it is in danger?'],
  'What do we call an animal that has died out completely?':['Are there a few left, or none at all?','none are left anywhere in the world, like the dodo. Careful: endangered means a few are still left. Which word means gone for ever?'],
  'Why are hedgehogs helped by holes in garden fences?':['How far does a hedgehog walk each night?','a hedgehog walks a long way each night looking for food and a mate. A solid fence blocks its path. What does a hole let it do?'],
  'Which of these helps habitats?':['Which choice means less rubbish ends up outside?','litter, pollution and plastic bags all end up in habitats and harm animals. Which choice makes less rubbish?']},
 why:[
  ['Why does a road through a wood harm wildlife?','It splits the habitat, and animals crossing it can be killed',['Roads make the trees grow faster','Animals like the smell of cars'],'A road cuts the wood into smaller pieces. Animals that try to cross can be hit by cars.','What happens when animals try to cross?'],
  ['Why do holes in garden fences help hedgehogs?','Hedgehogs need to roam between gardens to find food',['Hedgehogs sleep in the holes all winter','The holes keep foxes away'],'Hedgehogs walk a long way each night. Holes let them move from garden to garden to find food and mates.','How far do hedgehogs walk?'],
  ['Why is it worrying when an animal becomes endangered?','So few are left that it could die out for ever',['It means there are too many of them','It means the animal is dangerous'],'Endangered means very few are left. If they all die, the animal becomes extinct and can never come back.','What does endangered mean?'],
  ['Why would fewer bees mean less fruit?','Many fruit flowers need bees to pollinate them',['Bees make fruit taste sweet','Bees water the plants'],'Fruit grows only after a flower is pollinated. Bees carry the pollen, so fewer bees means fewer fruits.','What job do bees do?'],
  ['Why does planting trees help after a forest is cut down?','Trees give animals homes and food again',['Trees make the soil colder','Trees scare predators away'],'Animals lost their homes and food when the trees went. New trees slowly give them back.','What did the animals lose?']]});

/* =================== Year 4: teeth and digestion =================== */
const GUT=fig('gut',{},'');
const TEETH=fig('teeth',{},'');
reg('s4dig',{gen:'which part of the body, or which kind of tooth, does this job?',
 intro:[
  ['We have different teeth for different jobs. Incisors at the front are thin and sharp, for cutting. Canines are long and pointed, for tearing. Molars at the back are wide and bumpy, for grinding.',TEETH||lab([['🔪','incisors: cut'],['🔺','canines: tear'],['⚙️','molars: grind']])],
  ['Animals have teeth that match their food. Herbivores eat only plants. Carnivores eat only meat. Plants need lots of grinding, and meat needs tearing.',lab([['🐄','herbivore: plants'],['🦁','carnivore: meat']])],
  ['Digestion starts in the mouth. Teeth chew food into small pieces, and saliva makes it wet and soft and starts to break it down.',E('👄🦷💧')],
  ['Next, the oesophagus, the food pipe, squeezes food down to the stomach. The stomach churns it with acid. The small intestine takes nutrients into the blood. The large intestine soaks up water from the waste.',GUT||chips(['mouth','oesophagus','stomach','small intestine','large intestine'])],
  ['We grow two sets of teeth: milk teeth, then adult teeth. Sugar feeds the bacteria in plaque, which make acid that rots teeth. Brush for two minutes, twice a day.',E('🪥🦷⏱️')]],
 ex:['A horse eats grass and hay. Which teeth does it need lots of?','grass and hay are tough plants that need lots of grinding. Which teeth are wide and bumpy, for grinding?','So a horse has lots of molars.'],
 tap:['A tiger eats meat. Which teeth help it grip and tear the meat?','canines',['molars','incisors','milk teeth']],
 C:{
  'Which teeth are sharp and pointed for tearing?':['Think of a dog\'s long, pointed teeth.','incisors are thin like a chisel, and molars are wide and bumpy. Which teeth are long and pointed, like a dog\'s fangs?'],
  'Which teeth are thin and sharp, for cutting food at the front?':['Which teeth do you bite into an apple with?','bite into an apple. The teeth right at the front cut off the piece. Careful: canines are pointed, and molars are at the back. What are the front teeth called?'],
  'Which teeth are big and flat for grinding?':['Which teeth are at the back of your mouth?','feel the teeth at the very back of your mouth with your tongue. They are wide and bumpy, for grinding. What are they called?'],
  'Where does digestion start?':['Where does food go first?','before food reaches your stomach, it is already being chewed and made wet with saliva. Where does that happen?'],
  'Which tube carries food from the mouth to the stomach?':['It is also called the food pipe.','two tubes go down your throat. The windpipe carries air to your lungs. What is the proper name of the food pipe?'],
  'Where is food churned up with acid?':['Which bag-like part squeezes and churns food?','after the food pipe, food lands in a stretchy bag with strong muscles and acid. Careful: the liver does not churn food. What is the bag called?'],
  'Where are most nutrients absorbed into the blood?':['Which long, thin tube comes straight after the stomach?','after the stomach, food goes into a very long, thin tube. Its walls pass the nutrients into the blood. Which part is that?'],
  'Where is water taken back from waste food?':['Which part comes last, after the nutrients are taken?','nutrients are taken first, in the long, thin tube. Then the waste moves on into a wider tube, which soaks up the water. Careful: the small intestine is the thin one. Which part is wider?'],
  'What does saliva do?':['What happens to a dry cracker when you chew it?','chew a dry cracker for a while. It goes soft and mushy, and it starts to taste a little sweet. What is the saliva doing to it?'],
  'How many sets of teeth do humans grow?':['Think of milk teeth, then adult teeth.','as a child you have milk teeth. They fall out, and adult teeth grow. After that, no more grow. Count the sets.'],
  'What causes tooth decay?':['What do the bacteria on teeth feed on?','a sticky layer of bacteria builds up on teeth. The bacteria feed on sweet things and make acid. Which choice names the sticky layer and the sweet food?'],
  'How long should you brush your teeth for?':['Long enough to clean every tooth, but not for ages.','ten seconds is too quick to clean every tooth. Ten minutes, or an hour, is far too long. Which choice is in between?'],
  'Herbivores, like cows, eat only plants. Which teeth do they have lots of?':['Grass needs lots of grinding. Which teeth grind?','cows chew grass round and round all day. They do not tear meat, so pointed teeth are not much use. Which teeth grind?']},
 why:[
  ['Why do cows have lots of molars?','They grind tough grass all day',['They need them to drink','They tear meat'],'Grass is tough and must be ground up, and molars are the grinding teeth.','What do cows eat?'],
  ['Why do we have canines as well as molars?','Different teeth do different jobs: tearing and grinding',['Spare teeth in case some fall out','Canines help us whistle'],'Canines grip and tear food, and molars grind it, so we need both.','What job does each tooth do?'],
  ['Why does sugar lead to holes in teeth?','Bacteria in plaque feed on sugar and make acid',['Sugar is hard and cracks teeth','Sugar freezes teeth'],'The acid made by the bacteria slowly dissolves the hard outside of the tooth, making a hole.','What do the bacteria make?'],
  ['Why is the small intestine so long?','A long tube gives more time and space to take nutrients into the blood',['So food can turn round','So it can store water'],'The longer the tube, the more of its wall touches the food, so more nutrients pass into the blood.','What does the small intestine take in?'],
  ['Why does the large intestine take water back?','So the body does not lose too much water',['To make food taste better','To grow new teeth'],'The body needs water. Taking it back from the waste stops us losing too much.','What does the body need to keep?']]});

/* =================== Year 4: food chains =================== */
reg('s4chain',{gen:'who eats whom in this chain?',
 intro:[
  ['A food chain shows what eats what. It starts with a producer: a living thing that makes its own food using sunlight, like a green plant or seaweed.',chainPic([['🌿','grass'],['🐇','rabbit'],['🦊','fox']])],
  ['The arrows mean "is eaten by". Each arrow points from the food to the eater, showing which way the energy goes. The energy first comes from the Sun.',E('🌿 ➡️ 🐇',46),{say:'The arrows mean is eaten by. Each arrow points from the food to the eater, showing which way the energy goes. The energy first comes from the Sun.'}],
  ['A predator is an animal that hunts and eats other animals. The animals it hunts are its prey. An owl is a predator, and a mouse is its prey.',lab([['🦉','predator'],['🐁','prey']])],
  ['Herbivores eat only plants. Carnivores eat only meat. Omnivores eat both. The names give clues: "herb" means plant, "carn" means meat, and "omni" means all.',lab([['🐄','herbivore'],['🦁','carnivore'],['🦡','omnivore']])],
  ['Every link matters. If one animal in a chain disappears, the animals that eat it have less food.',E('🌿 ➡️ ❌ ➡️ 🦊',44)]],
 ex:['In grass → slug → thrush → hawk, which is the producer, and which animal is the thrush\'s prey?','grass makes its own food from sunlight, so it is the producer. The arrow from the slug points to the thrush, so the thrush eats the slug.','So the grass is the producer, and the slug is the thrush\'s prey.',chainPic([['🌿','grass'],['🐌','slug'],['🐦','thrush'],['🦅','hawk']])],
 tap:['In nettle → caterpillar → blue tit → sparrowhawk, which animal hunts the blue tit?','the sparrowhawk',['the caterpillar','the nettle','the Sun'],chainPic([['🌿','nettle'],['🐛','caterpillar'],['🐦','blue tit'],['🦅','sparrowhawk']])],
 C:{
  'What does every food chain start with?':['What makes its own food from sunlight?','every animal in a chain eats something else. So the chain must start with something that makes its own food using sunlight. Careful: a predator eats other animals.'],
  'What is a producer?':['"Produce" means make.','to produce means to make. Grass does not eat anything. So how does it get its food?'],
  'What is a predator?':['Think of an owl and a mouse. What does the owl do?','an owl swoops down on a mouse. The owl is the predator, and the mouse is the prey. What does the owl do to the mouse?'],
  'What is prey?':['Think of an owl and a mouse. What happens to the mouse?','an owl swoops down on a mouse. The mouse is the prey. What happens to the mouse?'],
  'In grass, rabbit, fox, which is the predator?':['Which animal hunts another animal here?','grass is a plant. The rabbit eats the grass, and something hunts the rabbit. Which one does the hunting?'],
  'In leaf, caterpillar, bird, which is the producer?':['Which one makes its own food from sunlight?','the caterpillar eats, and the bird eats. The Sun gives energy, but it is not a living thing. Which living thing makes its own food?'],
  'In seaweed, winkle, crab, gull, what eats the crab?':['Find the crab. What comes after it in the chain?','each living thing is eaten by the next one along. Find the crab in the list. What comes straight after it?'],
  'What do the arrows in a food chain mean?':['The arrow points from the food to the eater.','in grass → rabbit, the arrow points from the grass to the rabbit. Read it out: the grass ... the rabbit. Careful: the grass does not eat the rabbit. Which words fit?'],
  'What is an animal that eats only plants?':['"Herb" means plant.','each name has a clue at the start: "herb" means plant, "carn" means meat and "omni" means all. Which name means plant-eater?'],
  'What is an animal that eats only meat?':['"Carn" means meat.','each name has a clue at the start: "herb" means plant, "carn" means meat and "omni" means all. Which name means meat-eater?'],
  'What is an animal that eats plants and meat?':['"Omni" means all.','each name has a clue at the start: "herb" means plant, "carn" means meat and "omni" means all. Which name means it eats plants and meat?'],
  'Where does the energy in a food chain first come from?':['How do plants make their food?','plants make their food using light. Where does that light come from in the daytime?'],
  'If all the rabbits vanished, what would happen to the foxes?':['What do foxes eat?','foxes hunt rabbits to eat. If there were no rabbits left, what would the foxes be short of? Careful: foxes cannot live on grass.']},
 why:[
  ['Why does every food chain start with a producer?','Producers make their own food from sunlight',['Plants are the biggest','Animals are scared of plants'],'Animals cannot make their own food, so every chain needs something at the start that can: a plant or seaweed using sunlight.','What can producers do that animals cannot?'],
  ['Why is the fox the predator in the food chain grass, rabbit, fox?','It hunts and eats the rabbit',['It is the biggest animal','It eats the grass'],'A predator hunts and eats other animals. The fox hunts the rabbit.','What does the fox do to the rabbit?'],
  ['Why would foxes go hungry if all the rabbits vanished?','Rabbits are the foxes\' food',['Foxes eat grass','Rabbits keep foxes warm'],'In this chain the foxes get their food by eating rabbits. No rabbits means less food for foxes.','What do foxes eat?'],
  ['Why does the arrow point from the grass to the rabbit?','The grass is eaten by the rabbit, so the energy goes that way',['The rabbit grows into grass','The grass chases the rabbit'],'Arrows point from the food to the eater. The energy in the grass passes to the rabbit that eats it.','Which way does the energy go?'],
  ['Why is a badger an omnivore?','It eats both plants and animals',['It eats only worms','It hunts at night'],'Badgers eat worms and other small animals, and also fruit, nuts and roots. Eating both makes them omnivores.','What does "omni" mean?']]});

/* =================== Year 4: states of matter =================== */
reg('s4state',{gen:'is it a solid, a liquid or a gas, and is it being heated or cooled?',
 intro:[
  ['Most materials are a solid, a liquid or a gas. Water can be all three: solid ice, liquid water, and a gas called water vapour, or steam.',lab([['🧊','solid'],['💧','liquid'],['♨️','gas']])],
  ['A solid, like a brick, keeps its own shape. A liquid, like milk, flows and takes the shape of its container, but the amount stays the same. A gas, like the air in a balloon, spreads out to fill any space.',lab([['🧱','keeps its shape'],['🥛','takes the shape'],['🎈','fills the space']])],
  ['Some things are tricky. Sand pours, but each grain is a tiny solid that keeps its own shape, so sand is a solid.',E('⏳')],
  ['Heating and cooling change the state. Melting: solid to liquid. Freezing: liquid to solid. Evaporating: liquid to gas. Condensing: gas to liquid.',chips(['melting: solid → liquid','freezing: liquid → solid','evaporating: liquid → gas','condensing: gas → liquid'])],
  ['Water freezes at 0 °C and boils at 100 °C. We measure temperature in degrees Celsius.',E('🌡️ 0 °C 🧊 &nbsp; 100 °C ♨️',40),{say:'Water freezes at zero degrees Celsius and boils at one hundred degrees Celsius. We measure temperature in degrees Celsius.'}]],
 ex:['Chocolate goes runny in a hot car. What is happening?','the chocolate starts as a solid, and the heat turns it into a liquid.','Solid to liquid is melting, so the chocolate is melting.'],
 tap:['Wet washing hangs on a line on a sunny day. By the afternoon it is dry. Where did the water go?','it evaporated into the air',['it froze','it condensed','it melted']],
 C:{
  'Which keeps its own shape?':['Think of a brick, milk in a glass, and air in a balloon.','put a brick in a box: it stays brick-shaped. Pour milk into a box: it spreads to fit. Which kind of material stays the same shape?'],
  'Which takes the shape of its container but stays the same amount?':['Pour milk from a jug into a bowl. What happens?','pour milk from a jug into a bowl. It changes shape to fit the bowl, but there is just as much milk. Careful: a gas spreads out to fill all the space. Which kind of material is milk?'],
  'Which spreads out to fill any space?':['Think of air in a balloon.','blow into a balloon. The air spreads out to fill the whole balloon, whatever its shape. Which kind of material is air?'],
  'Ice is water as a...':['Does ice keep its shape?','an ice cube is hard and keeps its shape in your hand, until it warms up. Which state keeps its shape?'],
  'Steam is water as a...':['What happens to water when it boils?','boil a kettle. The water turns into something invisible that spreads out into the air. Which state spreads out into the air?'],
  'What do we call a solid turning into a liquid?':['Think of an ice cube in a warm hand.','an ice cube in your warm hand turns into a little puddle of water: solid to liquid. What do we call that?'],
  'What do we call a liquid turning into a solid?':['Think of water in the freezer.','put water in the freezer and it turns into ice: liquid to solid. What do we call that?'],
  'What do we call a liquid turning into a gas?':['Think of a puddle drying up in the sun.','a puddle dries up on a warm day. The water turns into a gas that goes into the air. Careful: condensing is the other way round. What do we call liquid to gas?'],
  'What do we call a gas turning back into a liquid?':['Think of drops on a cold bathroom mirror.','after a hot bath, drops form on the cold mirror: water vapour, a gas, turns back into a liquid. Careful: evaporating is the other way round. What do we call gas to liquid?'],
  'At what temperature does water freeze?':['Ice forms when water gets very cold. Which is the coldest choice?','water boils at 100 degrees Celsius, which is far too hot for ice. Ice forms when water gets very cold. Which is the coldest temperature in the choices?'],
  'At what temperature does water boil?':['Boiling water is very, very hot. Which is the hottest choice?','water freezes at 0 degrees Celsius, and your body is about 37 degrees. Boiling water is much hotter than you. Which is the hottest temperature in the choices?'],
  'Why do puddles dry up on a sunny day?':['The Sun warms the puddle. Where does the water go?','the Sun warms the puddle. The ground soaks up a little, but most of the water goes up into the air as a gas. What is liquid to gas called?'],
  'Why does a cold window get wet in a warm kitchen?':['What is in warm kitchen air that you cannot see?','cooking puts invisible water vapour into the warm air. When it touches the cold glass, it cools down. What happens to a gas when it cools?'],
  'Sand can be poured. Is it a liquid?':['Look closely at one grain of sand.','look at one grain of sand through a magnifying glass. Does it keep its own shape, or does it flow?']},
 why:[
  ['Why is sand not a liquid, even though you can pour it?','Each grain is a tiny solid that keeps its shape',['It is a liquid when dry','It is a gas'],'A liquid flows and takes any shape. Each grain of sand keeps its own shape; the grains only pour because they are small.','Look at one grain.'],
  ['Why does a cold can from the fridge get wet on the outside?','Water vapour in the air condenses on the cold can',['Water leaks through the metal','The can is melting'],'The air has invisible water vapour in it. When it touches the cold can, it cools and turns back into liquid drops.','What is in the air that you cannot see?'],
  ['Why does a puddle dry up faster on a hot day?','Heat makes the water evaporate faster',['The ground gets thirstier when it is hot','The water freezes'],'Heat gives the water more energy, so it turns into water vapour more quickly.','What does heat do to water?'],
  ['Why is orange juice a liquid?','It flows and takes the shape of its cup',['It is cold','It is orange'],'Liquids flow and take the shape of their container, but keep the same amount. Juice does that.','What does juice do when you pour it?'],
  ['Why does an ice lolly melt on a sunny day?','Heat turns the solid ice into a liquid',['The Sun freezes it','Ice lollies are a gas'],'Warming a solid can turn it into a liquid. That change is melting.','Is it heated or cooled?']]});

/* =================== Year 4: the water cycle =================== */
reg('s4cycle',{gen:'which stage of the water cycle is this?',
 intro:[
  ['The water cycle: the same water goes round and round. It has four stages: evaporation, condensation, precipitation and collection.',arrow([['☀️🌊','evaporation'],['☁️','condensation'],['🌧️','precipitation'],['🏞️','collection']])],
  ['Evaporation: the Sun heats water in seas, lakes and puddles, and it rises as water vapour, a gas. Plants give off water from their leaves too. Warm, windy weather makes evaporation faster.',E('☀️ ➡️ 🌊 ⬆️ &nbsp; 🌿⬆️',44)],
  ['Condensation: high up the air is cold, so the water vapour cools and turns into tiny drops of water. Lots of tiny drops make clouds.',E('♨️ ➡️ ☁️')],
  ['Precipitation: water falls from the clouds as rain, snow, sleet or hail.',E('🌧️ 🌨️')],
  ['Collection: the water runs into rivers, lakes and seas, or soaks into the ground and flows underground. Then it evaporates again. The water you drink has been round the cycle for millions of years.',E('🏞️ ➡️ 🌊 ➡️ ☀️',44)]],
 ex:['Hail falls from a storm cloud. Which stage of the water cycle is that?','hail falls from a cloud, just like rain and snow.','So hail is precipitation.'],
 tap:['A bathroom mirror steams up with drops after a hot shower. Which stage of the water cycle is this like?','condensation',['evaporation','precipitation','collection']],
 C:{
  'What makes water evaporate from the sea?':['What warms the sea on a summer day?','water evaporates faster when it is warmed. The Moon gives no heat, and wind on its own is not enough. What warms the sea?'],
  'Water vapour cools high up. What does it form?':['What do you see high in the sky that is made of tiny drops?','when water vapour cools, it turns into tiny drops of water. Millions of tiny drops floating high in the sky make something white or grey. What is it?'],
  'What do we call rain, snow, sleet and hail?':['Which stage is about water falling from the sky?','rain, snow, sleet and hail all fall from the sky. The four stages are rising up, making clouds, falling down and gathering. Which stage is falling down?'],
  'After rain falls, where does the water collect?':['Where does rainwater run to?','rain falls on hills and runs downhill. It does not go straight back to the sky. Where does running water end up?'],
  'What is the right order of the water cycle?':['Start with the Sun heating the sea.','first the Sun heats the sea and the water rises. Next it cools into clouds. Then it falls. Last it gathers in rivers and seas. Match each step to its name.'],
  'Why do clothes dry faster on a warm, windy day?':['Warmth and wind help water turn into a gas.','warmth gives the water in the clothes more energy, and the wind carries the damp air away. Does the water turn into a gas more quickly or more slowly?'],
  'What is water vapour?':['Water can be solid, liquid or gas. Which one is invisible in the air?','ice is the solid, and the water in a glass is the liquid. When water evaporates, it becomes invisible and mixes into the air. Which state is that?'],
  'Plants give off water from their leaves. This adds to...':['Where does water go when it rises into the air?','the water from leaves evaporates into the air, just like water from the sea. Later it makes clouds and falls as rain. Which cycle is that part of?'],
  'Is the water you drink new?':['Does the water cycle make new water, or use the same water again?','water evaporates, makes clouds, falls and collects, again and again. No new water is made. So how old could the water in your glass be?'],
  'When is evaporation fastest?':['When do puddles dry up quickest?','think of a puddle on a cold, cloudy day and a puddle on a sunny summer day. Which one dries up first?'],
  'Where in the water cycle does snow belong?':['Snow falls out of clouds. Which stage is about falling?','snow falls out of clouds, just like rain and hail. Which stage is water falling down?'],
  'What happens to rain that soaks into the ground?':['Water keeps moving, even under the ground.','water soaks down through soil and cracks in rock. It does not vanish, and it cannot jump straight back up. Where could it slowly flow?']},
 why:[
  ['Why do clothes dry faster on a warm, windy day?','Warmth and wind make water evaporate faster',['The wind squeezes them dry','Warm air is wetter'],'Warmth gives the water energy to turn into vapour, and wind carries the damp air away.','What helps water turn into a gas?'],
  ['Why do clouds form high in the sky?','The air is cold up there, so water vapour condenses into drops',['The wind blows dust up there','The Sun makes clouds out of light'],'Water vapour cools as it rises. Cold vapour condenses into tiny drops, and the drops make clouds.','Is it warm or cold high up?'],
  ['Why is snow part of precipitation?','It is water falling from clouds',['It is water rising into the air','It is water soaking into the ground'],'Precipitation means any water falling from clouds: rain, snow, sleet or hail.','Is snow going up or coming down?'],
  ['Why does the Earth not run out of water?','The same water goes round and round the cycle',['Factories make new water','Clouds make new water out of nothing'],'Water is not used up. It evaporates, condenses, falls and collects, again and again.','Is new water ever made?'],
  ['Why does rain end up in the sea?','Water runs downhill into rivers, and rivers flow to the sea',['The wind blows all of it there','Fish pull it in'],'Rain falls on the land and runs downhill into streams and rivers, which flow to the sea.','Which way does water run?']]});
})();
