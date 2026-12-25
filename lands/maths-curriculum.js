/* ---------- curriculum ---------- */
const ORDER=[2,10,5,4,8,3,6,9,11,12,7];
const TYEAR={2:2,10:2,5:2,4:3,8:3,3:3,6:4,9:4,11:4,12:4,7:4};
const TREQ={2:4,10:4,5:4,4:10,8:10,3:10,6:12,9:12,11:12,12:12,7:12};
const RB=['#ff6b6b','#ff9f43','#ffd23d','#5fd36b','#4aa8ff','#8f7bff','#e06bff'];
const NAMES={1:'Sparkle Meadow',2:'Bunny Hill',10:'Rainbow Falls',5:'Kitten Cove',11:'Moonbeam Castle',3:'Cupcake Castle',4:'Duckling Palace',9:'Glitter Grotto',6:'Strawberry Garden',7:'Starlight Tower',8:'Crystal Caves',12:'The Rainbow Palace'};
const CRE=['uni','bun','cat','duck'],TRE=['cake','berry','gem','star'];
const PL={uni:'unicorns',bun:'bunnies',cat:'kittens',duck:'ducklings',cake:'cupcakes',berry:'strawberries',gem:'gems',star:'stars'};
const SG={uni:'unicorn',bun:'bunny',cat:'kitten',duck:'duckling',cake:'cupcake',berry:'strawberry',gem:'gem',star:'star'};
const ix=k=>ORDER.indexOf(k), cre=k=>CRE[ix(k)%4], tre=k=>TRE[ix(k)%4];
const pick=a=>a[rnd(0,a.length-1)];
/* all: her bunny taps count every bunny (that step's lesson teaches counting all). Every later step counts on: see core/count.js. */
/* Adding and taking away: small steps, each tagged with its school year (0 Reception, 1 Year 1, ...).
   Sources: England National Curriculum 2014 and DfE ready-to-progress criteria (1AS, 2AS, 3AS). */
const ADD=[
 {name:'Add within 5',y:0,all:true,gen:()=>{const s=rnd(2,5),a=rnd(1,s-1);return{a,b:s-a}}},
 {name:'Add within 10',y:0,gen:()=>{const s=rnd(4,10),a=rnd(1,s-1);return{a,b:s-a}}},
 {name:'Number bonds to 10',y:0,miss:10,gen:()=>{const a=rnd(1,9);return{a,b:10-a}}},
 {name:'Doubles',y:1,gen:()=>{const a=rnd(1,10);return{a,b:a}}},
 {name:'Add within 20',y:1,gen:()=>{const o=rnd(0,7);return{a:10+o,b:rnd(1,9-o)}}},
 {name:'Missing numbers to 20',y:1,miss:true,gen:()=>{const t=rnd(11,20),b=rnd(2,Math.min(9,t-2));return{a:t-b,b,t}}},
 {name:'Cross ten',y:2,gen:()=>{const a=rnd(5,9);return{a,b:rnd(11-a,9)}}},
 {name:'Add tens',y:2,big:true,gen:()=>{const a=rnd(1,8)*10;return{a,b:rnd(1,(100-a)/10)*10}}},
 {name:'Two-digit + ones',y:2,big:true,gen:()=>{const o=rnd(0,7);return{a:rnd(1,9)*10+o,b:rnd(1,9-o)}}},
 {name:'Two-digit + tens',y:2,big:true,gen:()=>{const a=rnd(11,79);return{a,b:rnd(1,Math.floor((99-a)/10))*10}}},
 {name:'Two-digit + ones across ten',y:2,big:true,gen:()=>{const o=rnd(2,9);return{a:rnd(1,8)*10+o,b:rnd(10-o,9)}}},
 {name:'Two-digit + two-digit',y:2,big:true,gen:()=>{const oa=rnd(0,8),ob=rnd(1,9-oa),ta=rnd(1,8),tb=rnd(1,9-ta);return{a:ta*10+oa,b:tb*10+ob}}},
 {name:'Two-digit + two-digit across ten',y:2,big:true,gen:()=>{const oa=rnd(1,9),ob=rnd(10-oa,9),ta=rnd(1,7),tb=rnd(1,8-ta);return{a:ta*10+oa,b:tb*10+ob}}},
 {name:'Three small numbers',y:2,three:true,gen:()=>({a:rnd(2,9),b:rnd(2,9),c:rnd(2,9)})},
 {name:'Make 100',y:3,big:true,miss:100,gen:()=>{const a=Math.random()<.4?rnd(1,9)*10:rnd(11,89);return{a,b:100-a}}},
 {name:'Hundreds, tens and ones',y:3,big:true,gen:()=>{const m=pick([1,10,100]),a=rnd(100,799);return{a,b:rnd(1,Math.min(9,Math.floor((999-a)/m)))*m}}}
];
const SUB=[
 {name:'Take away within 5',y:0,gen:()=>{const a=rnd(2,5);return{a,b:rnd(1,a-1)}}},
 {name:'Take away within 10',y:0,gen:()=>{const a=rnd(4,10);return{a,b:rnd(1,a-1)}}},
 {name:'Take from 10',y:0,gen:()=>({a:10,b:rnd(1,9)})},
 {name:'Halves',y:1,gen:()=>{const h=rnd(1,10);return{a:h*2,b:h}}},
 {name:'Take away within 20',y:1,gen:()=>{const o=rnd(1,9);return{a:10+o,b:rnd(1,o)}}},
 {name:'Missing numbers to 20',y:1,miss:true,gen:()=>{const a=rnd(11,20);return{a,b:rnd(2,Math.min(9,a-2))}}},
 {name:'Cross ten',y:2,gen:()=>{const o=rnd(1,8);return{a:10+o,b:rnd(o+1,9)}}},
 {name:'Take away tens',y:2,big:true,gen:()=>{const a=rnd(2,10)*10;return{a,b:rnd(1,a/10-1)*10}}},
 {name:'Two-digit − ones',y:2,big:true,gen:()=>{const o=rnd(1,9);return{a:rnd(2,9)*10+o,b:rnd(1,o)}}},
 {name:'Two-digit − tens',y:2,big:true,gen:()=>{const t=rnd(2,9);return{a:t*10+rnd(1,9),b:rnd(1,t-1)*10}}},
 {name:'Two-digit − ones across ten',y:2,big:true,gen:()=>{const o=rnd(0,8);return{a:rnd(2,9)*10+o,b:rnd(o+1,9)}}},
 {name:'Two-digit − two-digit',y:2,big:true,gen:()=>{const ta=rnd(3,9),oa=rnd(1,9);return{a:ta*10+oa,b:rnd(1,ta-1)*10+rnd(1,oa)}}},
 {name:'Two-digit − two-digit across ten',y:2,big:true,gen:()=>{const ta=rnd(3,9),oa=rnd(0,8);return{a:ta*10+oa,b:rnd(1,ta-2)*10+rnd(oa+1,9)}}},
 {name:'How many more? (difference)',y:2,diff:true,gen:()=>{const a=rnd(8,20);return{a,b:rnd(2,a-2)}}},
 {name:'Take from 100',y:3,big:true,gen:()=>({a:100,b:Math.random()<.4?rnd(1,9)*10:rnd(11,89)})},
 {name:'Hundreds, tens and ones',y:3,big:true,gen:()=>{const m=pick([1,10,100]),a=rnd(200,999);return{a,b:rnd(1,Math.min(9,Math.floor((a-100)/m)))*m}}}
];

const MSTG=[{id:'groups',name:'Stables',icon:k=>cre(k),len:5},{id:'bridge',name:'Rainbow Bridge',icon:()=> 'rain',len:3},{id:'mul',name:'Magic Stars',icon:()=>'star',len:6}];
const DSTG=[{id:'share',name:'Tea Party',icon:k=>tre(k),len:4},{id:'div',name:'Royal Feast',icon:()=>'crown',len:6}];
const WORLDS={
 add:{name:'Bunny Meadow',what:'Adding',icon:'bun',disc:'#2fc79c',ring:'#bff7e4',sign:'+'},
 sub:{name:'Moonlight Pond',what:'Taking away',icon:'duck',disc:'#3d9cff',ring:'#cfe6ff',sign:'−'},
 mul:{name:'Unicorn Castle',what:'Times tables',icon:'uni',disc:'#ff5fa2',ring:'#ffd0e4',sign:'×'},
 div:{name:'Princess Palace',what:'Sharing',icon:'crown',disc:'#ffb800',ring:'#fff0b8',sign:'÷'},
 wri:{name:'Star Writing',what:'Writing',icon:'pen',disc:'#8f7bff',ring:'#e0d6ff',sign:'✎'},
 fair:{name:'Rainbow Fair',what:'More maths',icon:'rain',disc:'#e06bff',ring:'#f6d0ff',sign:'✦'},
 bee:{name:'Bee Garden',what:'Spelling',icon:'heart',disc:'#ffb547',ring:'#ffe6b8',sign:'✿'},
 rea:{name:'Rainbow Road',what:'Reading',icon:'book',disc:'#ff7eb6',ring:'#ffe0ef',sign:'📖'}
};
const TOTAL=ADD.length+SUB.length+ORDER.length*(MSTG.length+DSTG.length);/* fair steps added to the star total in home() */

