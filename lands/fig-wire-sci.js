/* Science + body picture wiring (science worker, 6 Dec 2026).
   Academy science room a-sci (Years 3-6), Greenhouse 'green', Potion Lab 'lab' and the Clinic 'clinic' (Years R-2).
   Each question gets the figure that matches its text. Give-away rule: no figure prints or highlights the answer word and no figure
   simply draws the answer to a "how/why" question; answer words are replaced by "?" or the figure is left out.
   Real images (PIC.img) are used where they cannot give the answer away, with an accurate drawn fallback where one exists.
   New figure kinds live in lands/figs-sci-extra.js (teethNames, musclesQ, skel, gut, heart4, seed, rockform, rays, shadowQ, lightpass,
   forceScene, magnetsQ, statesQ, tester, lifestages, invert, habitat, microhab). Figures are looked up when a question is made,
   so the load order of that file does not matter. */
(function(){
if(!window.PICW||!window.PIC||!window.LK)return;
const W=PICW,F=(k,o)=>PIC.has(k)?PIC.fig(k,o):'',I=(k,o)=>PIC.img(k,o);
/* edit the words of a figure: rules [[regex on the label text, replacement or null to drop it]] */
const words=(h,rules)=>h.replace(/(<text[^>]*>)([^<]*)(<\/text>)/g,(all,a,txt,b)=>{for(const [re,rep] of rules)if(re.test(txt))return rep===null?'':a+rep+b;return all});
const noWords=h=>words(h,[[/./,null]]).replace(/<line [^>]*stroke-width="1.6"\/><circle [^>]*r="2.6" fill="#2b2140"\/>/g,'');
const row=hs=>{hs=hs.filter(Boolean);return hs.length>1?`<div class="pic-row">${hs.join('')}</div>`:(hs[0]||'')};
const cap=(h,c)=>h&&h.replace(/<\/figure>$/,`<figcaption>${c}</figcaption></figure>`);
/* rule table: first regex that matches the question text wins */
const rules=(land,id,list)=>W.lk(land,id,Q=>{const k=String(Q.key||Q.say||'');for(const [re,fn] of list){const m=k.match(re);if(m)return fn(Q,m,k)||''}return ''});
const optsText=Q=>(Q.hear||Q.opts||[]).map(o=>String(o).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').trim());
const sci=(id,y,cov,o={})=>W.spec('a-sci',id,Object.assign({subj:'sci',y,need:true,cov},o));
const body=(id,y,cov,o={})=>W.spec('a-sci',id,Object.assign({subj:'body',y,need:true,cov},o));
const no=(land,id,subj,y,why)=>W.spec(land,id,{subj,y,need:false,why});

/* ================= Year 3 ================= */
rules('a-sci','s3pjob',[
 [/^Which part/,()=>F('plant')],                                   // labelled plant: the question asks the job, the label gives only the name
 [/leaves need|gas do leaves|plant food made in the leaves|gas do plants give/,()=>F('plant',{hl:'leaves'})],
 [/carries water up/,()=>F('plant')],
 [/white flower stands in blue water/,()=>F('plant',{hl:'stem'})],
 [/need from the soil/,()=>F('plant',{hl:'roots'})]]);
sci('s3pjob',3,0.8);   // 13 of 14 (dark cupboard: none)

rules('a-sci','s3plife',[
 [/pollen moves from one flower|carries pollen|After pollination|nectar/,()=>F('flower')],
 [/dandelion/,()=>F('seed',{s:'dandelion'})],[/sycamore/,()=>F('seed',{s:'sycamore'})],[/berry/,()=>F('seed',{s:'berry'})],
 [/coconut/,()=>F('seed',{s:'coconut'})],[/burdock/,()=>F('seed',{s:'burdock'})]]);
sci('s3plife',3,0.48);  // 9 of 14: pollen (the flower diagram labels it), germination, life-cycle order, why spread, what a seed needs: none

rules('a-sci','s3food',[[/^(?!Plants make their own food|Why do animals need)/,()=>F('eatwell')]]);
body('s3food',3,0.75);  // 11 of 13 read the Eatwell Guide

const SK={ribs:/protect the heart and lungs/,skull:/protects the brain/,femur:/longest bone/,spine:/backbone also called/};
rules('a-sci','s3bone',[
 ...Object.entries(SK).map(([b,re])=>[re,()=>F('skel',{hl:b,hide:b})]),   // drawn skeleton, the asked bone shown as "?" (a labelled diagram would print it)
 [/all the bones in a body/,()=>F('skel',{labels:false})],
 [/muscles move bones|bend your arm/,()=>F('musclesQ',{bent:true})],
 [/How many bones|three jobs|two bones meet/,()=>I('skeleton')||F('skel')]]);
body('s3bone',3,0.65);  // 10 of 13 (beetle, jellyfish, horse: none)

const ROCK=['granite','chalk','marble','sandstone','slate','basalt'],Cap=s=>s[0].toUpperCase()+s.slice(1);
rules('a-sci','s3rock',[
 [/hot magma cools/,()=>F('rockform',{hl:'igneous'})],[/layers of sand and mud/,()=>F('rockform',{hl:'sedimentary'})],[/changed by heat and pressure/,()=>F('rockform',{hl:'metamorphic'})],
 [/^(Granite|Chalk|Marble|Sandstone|Slate)\b/,(Q,m)=>I(m[1].toLowerCase(),{cap:m[1]})],
 [/^Why is slate/,()=>I('slate',{cap:'Slate'})],
 [/hot liquid rock under the ground/,()=>words(F('volcano'),[[/^magma chamber$/,'?']])],
 [/lets water soak|volcanic lava|hardest to scratch/,Q=>{const r=optsText(Q).filter(o=>ROCK.includes(o));return row((r.length>1?r:ROCK).map(o=>I(o,{cap:Cap(o)})))}  /* never a single captioned photo: that would print the answer */]]);
sci('s3rock',3,0.85);   // 13 of 13 with the rock photos; 4 drawn (rock formation x3, magma)

rules('a-sci','s3foss',[
 [/^What is a fossil|In which type of rock are fossils|Which part of an animal usually|on a hill|oldest layer/,()=>F('fossil')],
 [/fossil hunter/,()=>I('anning',{cap:false})],
 [/ammonite/,()=>I('ammonite')],
 [/What is soil made from/,()=>F('layers')]]);
sci('s3foss',3,0.45);    // 8 of 13 with the photos (6 drawn); humus, earthworm, soils, "buried quickly" would be read off a figure

rules('a-sci','s3lite',[[/Is the Moon a light source/,()=>I('moon')]]);
no('a-sci','s3lite','sci',3,'light concepts asked in words: a ray diagram for these questions would show the answer (straight lines, reflection, how we see); only the Moon item carries a photo');

rules('a-sci','s3shad',[
 [/lets all light through|lets some light through|lets no light through|^Tracing paper|^A window pane/,()=>F('lightpass')],
 [/torch moves closer/,()=>F('shadowQ',{m:'closer'})],[/torch moves away/,()=>F('shadowQ',{m:'away'})],[/shadow of a ball/,()=>F('shadowQ',{m:'ball'})]]);
sci('s3shad',3,0.5);    // 8 of 13 (what makes a shadow, darkest, which side, midday, morning: a figure would show the answer)

rules('a-sci','s3forc',[
 [/Opening a drawer/,()=>F('forceScene',{m:'drawer'})],[/Kicking a ball/,()=>F('forceScene',{m:'kick'})],
 [/slows things down when surfaces rub|rougher ramp/,()=>F('forceScene',{m:'rough'})],[/toy car travel furthest/,()=>F('forceScene',{m:'ramp'})],
 [/pulls things down to the ground/,()=>F('forceScene',{m:'fall'})]]);
sci('s3forc',3,0.35);    // 6 of 12

rules('a-sci','s3mag',[
 [/north pole and a south pole will/,()=>F('magnetsQ',{a:'N',b:'S'})],[/Two north poles/,()=>F('magnetsQ',{a:'N',b:'N'})],[/Two south poles/,()=>F('magnetsQ',{a:'S',b:'S'})],
 [/without touching/,()=>F('magnetsQ',{m:'distance'})]]);
sci('s3mag',3,0.15);    // 4 of 13: the rest name objects and metals in words

/* ================= Year 4 ================= */
rules('a-sci','s4key',[[/backbone|^Which group has|^Which group lives|^Which group breathes|^An? (whale|frog|snake|bat|snail)/,()=>F('key')]]);
sci('s4key',4,0.75);    // reading the branching key is the skill; 12 of 14 (insect and spider legs: a drawing would show the count)

no('a-sci','s4env','sci',4,'habitat change and conservation: cause-and-effect reasoning in words (floods, hedgerows, plastic, reserves); a picture would be decoration, not information');

const ORG=[[/digestion start/,'mouth'],[/tube carries food/,'oes'],[/churned up with acid/,'stomach'],[/nutrients absorbed/,'small'],[/water taken back/,'large']];
rules('a-sci','s4dig',[
 [/teeth are|Herbivores/,()=>F('teethNames')],
 ...ORG.map(([re,k])=>[re,()=>F('gut',{hl:k,hide:k})]),          // drawn gut, the asked organ shown as "?" (a labelled diagram would print it)
 [/What does saliva do/,()=>I('digestive')||F('gut')]]);
body('s4dig',4,0.6);   // 10 of 13 (sets of teeth, decay, brushing: none)

const CH=k=>{const m=k.match(/In ([a-z]+(?:, [a-z]+)+), (?:which|what)/);return m?m[1].split(', '):['grass','rabbit','fox']};
const chain=(c,o={})=>words(F('chain',{chain:c,roles:c.map(()=>'')}),[[/^→ means/,o.arrows?null:'→ means "is eaten by" (the energy passes along)'],[/^Sun: energy$/,null]]);
rules('a-sci','s4chain',[
 [/Where does the energy/,()=>''],
 [/arrows in a food chain mean/,()=>chain(['grass','rabbit','fox'],{arrows:1})],
 [/^In [a-z]+, /,(Q,m,k)=>chain(CH(k))],
 [/./,()=>chain(['grass','rabbit','fox'])]]);
sci('s4chain',4,0.8);   // 12 of 13; role words (producer, predator) are not printed

const ST=[[/solid turning into a liquid/,'melt'],[/liquid turning into a solid/,'freeze'],[/liquid turning into a gas|puddles dry up/,'evap'],[/gas turning back into a liquid|cold window/,'cond']];
rules('a-sci','s4state',[
 [/keeps its own shape|shape of its container|spreads out to fill/,()=>F('statesQ',{names:false})],
 [/^(Ice|Steam) is water as a/,()=>F('statesQ',{names:false,subs:1})],
 ...ST.map(([re,a])=>[re,()=>F('statesQ',{subs:1,changes:1,ask:a})]),
 [/water (freeze|boil)\?/,()=>F('statesQ',{subs:1,changes:1})],
 [/Sand can be poured/,()=>F('statesQ',{})]]);
sci('s4state',4,0.85);  // 14 of 14

rules('a-sci','s4cycle',[[/^(?!Why do clothes|When is evaporation fastest|What is water vapour)/,()=>noWords(F('watercycle'))]]);
sci('s4cycle',4,0.6);  // 9 of 12, labels removed so the stage names are not printed

rules('a-sci','s4snd',[
 [/What makes a sound|How does sound reach|Hitting a drum harder|What is pitch/,()=>noWords(F('sound'))],
 [/string makes a/,()=>F('sound')],
 [/part of the ear vibrates/,()=>I('ear')||noWords(F('sound'))]]);
sci('s4snd',4,0.35);    // 7 of 13

const circ=parts=>noWords(F('circuit',{parts}));
rules('a-sci','s4circ',[
 [/need to light a bulb|cell \(battery\) for/,()=>circ(['cell','lamp','switchClosed'])],
 [/What does a switch do/,()=>circ(['cell','lamp','switchOpen'])],
 [/electrical (conductor|insulator)\?/,()=>F('tester',{obj:'?'})],
 [/Is a coin/,()=>F('tester',{obj:'a coin'})],[/Is a rubber band/,()=>F('tester',{obj:'a rubber band'})],
 [/second cell/,()=>circ(['cell','lamp','cell','switchClosed'])]]);
sci('s4circ',4,0.4);    // 8 of 13

no('a-sci','s4fair','sci',4,'working scientifically: reasoning about variables, predictions and conclusions in words; equipment pictures would show the answer (thermometer, stopwatch, hand lens, force meter)');

/* bar chart drawn from the numbers in the question, so it always matches exactly */
const parseBars=k=>{const m=k.match(/^([^:]+):\s*(.+?)\.\s/);if(!m)return null;let unit='';
 const data=m[2].split(/,\s*/).map(s=>{const x=s.trim().match(/^(.*?)\s*(\d+(?:\.\d+)?)\s*(cm|min|ml|m|clips)?(?:\s+away)?$/);if(!x)return null;if(x[3]&&!unit)unit=x[3];
  return [x[1].replace(/\b(was heard|picked up)\b/g,'').replace(/^(a|an|the)\s+/,'').trim(),+x[2]]});
 if(data.some(d=>!d||!d[0]))return null;return {title:m[1].trim(),data,unit:{cm:'cm',min:'minutes',ml:'ml',m:'metres',clips:'paper clips'}[unit]||''}};
rules('a-sci','s4results',[
 [/bar chart shows how many birds/,()=>F('bars',{title:'Birds seen each day (an example)',unit:'birds',data:[['Mon',4],['Tue',7],['Wed',3],['Thu',5],['Fri',2]]})],
 [/^[^:]+: .*\d/,(Q,m,k)=>{const b=parseBars(k);return b?F('bars',b):''}]]);
sci('s4results',4,0.8); // 12 of 13 (the line-graph item has no numbers)

/* ================= Year 5 ================= */
rules('a-sci','s5cyc',[
 [/stages of a butterfly/,()=>noWords(F('lc-butterfly'))],[/big change in body shape/,()=>noWords(F('lc-frog'))],
 [/Sexual reproduction in plants|part of the flower (makes|catches) pollen/,()=>F('flower')]]);
sci('s5cyc',5,0.22);    // 5 of 13 (frog stages, mammals, birds, platypus, runners, Goodall, Attenborough: a picture would show or name the answer)

rules('a-sci','s5age',[[/straight after childhood|Teenagers are going through|child's body changes into an adult/,()=>F('lifestages',{hl:2,hide:[2]})]]);
body('s5age',5,0.15);   // 3 of 12: order of stages, old age and gestation would be read straight off a picture

const SEP=[['filter','filtering'],['evaporate','evaporating'],['magnet','a magnet'],['sieve','a sieve']];
rules('a-sci','s5mat',[[/^How can you (get|separate)/,()=>row(SEP.map(([m,c])=>cap(noWords(F('separate',{m})),c)))]]);
sci('s5mat',5,0.15);    // 4 of 14: all four methods side by side so the picture does not pick one

rules('a-sci','s5sp',[
 [/closest to the Sun|largest planet|famous for its rings|Red Planet|furthest from the Sun|hottest planet|How many planets/,()=>noWords(F('solar'))],
 [/spin once/,()=>words(F('daynight'),[[/Earth spins once/,null]])],
 [/Moon take to orbit/,()=>I('moon')]]);
sci('s5sp',5,0.45);     // 9 of 14 (8 drawn)

rules('a-sci','s5frc',[
 [/pulls objects towards the Earth/,()=>F('forceScene',{m:'fall'})],
 [/apple fall/,()=>I('newton',{cap:false})],
 [/lever helps you lift/,()=>words(F('machines',{m:'lever'}),[[/^A lever:/,null],[/^effort/,'effort']])],
 [/fixed point a lever turns on/,()=>words(F('machines',{m:'lever'}),[[/^A lever:/,null],[/^pivot/,'?']])],
 [/big gear turns a small gear/,()=>words(F('machines',{m:'gears'}),[[/^1 turn of the big gear/,null]])]]);
sci('s5frc',5,0.22);    // 5 of 13 (4 drawn); the stock 'machines' air figure draws air resistance pointing down, so the parachute item is left without

no('a-sci','s5props','sci',5,'comparing materials: the options are everyday materials named in words; a picture of each would show the property asked about');

/* ================= Year 6 ================= */
rules('a-sci','s6cls',[
 [/two-part naming system/,()=>I('linnaeus',{cap:false})],
 [/Homo sapiens/,()=>words(F('taxonomy'),[[/binomial/,null]])],
 [/spiders belong/,()=>F('invert',{a:'spider'})],[/crabs and lobsters/,()=>F('invert',{a:'crab'})],[/snails and octopuses/,()=>F('invert',{a:'snail'})]]);
sci('s6cls',6,0.2);     // 5 of 13 (4 drawn)

rules('a-sci','s6evo',[
 [/On the Origin of Species/,()=>I('darwin',{cap:false})],
 [/finches and tortoises|survival of the fittest|slow change of living things/,()=>I('finches',{cap:false})],
 [/fossils give evidence/,()=>F('fossil')]]);
sci('s6evo',6,0.22);    // 5 of 13 with the photos; only the fossil item is drawn

const circL=q=>words(F('circulation'),[[/oxygen|arteries|veins|carbon|from the heart|bring it back/,null],...(q?[[q,'?']]:[])]);
rules('a-sci','s6hrt',[
 [/pumps blood around/,()=>circL(/^heart$/)],
 [/carry blood away|carry blood back|carry to the muscles|waste gas/,()=>circL()],
 [/collect oxygen/,()=>circL(/^lungs$/)],
 [/How many chambers/,()=>I('heart')||F('heart4')],
 [/in 1628/,()=>I('harvey',{cap:false})]]);
body('s6hrt',6,0.4);    // 8 of 13 (7 drawn)

rules('a-sci','s6lit',[
 [/symbol of a cell|circle with a cross/,()=>circ(['cell','lamp','switchClosed'])],
 [/add more cells/,()=>circ(['cell','lamp','cell','switchClosed'])],
 [/add more bulbs/,()=>circ(['cell','lamp','switchClosed','lamp'])],
 [/Why do we see the Moon/,()=>I('moon')],
 [/shadows the same shape/,()=>F('shadowQ',{m:'ball'})]]);
sci('s6lit',6,0.25);    // 6 of 13 (5 drawn); straight lines, refraction, prism, rainbow, periscope, how we see would be read off a diagram

/* ================= KS1: Greenhouse, Potion Lab, Clinic ================= */
W.lk('green','habitat',Q=>{const m=String(Q.say||'').match(/lives in the (.+)\?/);return m?F('habitat',{h:m[1]}):''},{replace:true});
W.lk('green','micro',()=>F('microhab'));
const k1=(land,id,subj,y,o={})=>W.spec(land,id,Object.assign({subj,y,need:true},o));
k1('green','parts','sci',1);k1('green','needs','sci',1);k1('green','seasons','sci',1);k1('green','trees','sci',1);k1('green','weather','sci',1);
no('green','daylen','sci',1,'day length and seasons asked in words; a season picture would show the answer');
k1('green','habitat','sci',2);k1('green','micro','sci',2);
no('green','alive','sci',2,'the answer buttons are the pictures (pick the living thing); a separate figure would add nothing');
no('green','chain','sci',2,'the question is itself a picture food chain (emoji with arrows) and the answers are pictures');
no('green','grow','sci',2,'each answer button carries its own picture; a drawn seed-to-plant figure would show the answer');
k1('lab','mat','sci',1);k1('lab','prop','sci',1);k1('lab','float','sci',1);k1('lab','use','sci',2);
no('lab','change','sci',2,'the answer buttons are the pictures (pick what bends, twists, squashes, stretches)');
k1('clinic','body','body',1);
k1('clinic','senses','body',1,{min:1});  // Year 1 senses: the cue (lemon, bell, flower) and the answer buttons (eyes, ears, nose...) are emoji, the right level for Year 1; the drawn body is in clinic/body
no('clinic','health','body',2,'the answer buttons are the pictures (healthy snack, toothbrush, thermometer); a figure would show the answer');
no('clinic','grow','body',2,'ordering life stages: the answers are the pictures, and a drawn life-stage strip would show the order');
})();
