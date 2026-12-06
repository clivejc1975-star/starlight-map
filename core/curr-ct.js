/* ---------- Dashboard rows for Computing and Design and technology (6 Dec 2026, the parent's choice) ----------
   Added as rows in "Other subjects", fed by Robot Garden (row 'comp') and Maker Workshop (row 'dt').
   Reception to Year 2 are built. Years 3 to 6 are honest "not in app yet" until they are built. */
{const T=true,F=false;const g=CURR.find(x=>x.g==='Other subjects');
 if(g&&!g.rows.some(r=>r.id==='comp'))g.rows.push(
 {id:'comp',src:()=>extUnits('comp'),n:'Computing',y:[[['Follow and give steps in order',T]],[['Algorithms: exact steps in order',T],['Program a robot',T],['Find and fix bugs',T],['Predict what a program does',T],['Technology around us',T],['Staying safe online',T]],[['Turns and repeats',T],['Save, find and change your work',T]],
  [['Programs with sequence and repetition',F],['How the internet works',F]],[['Programs with selection (if)',F],['Networks and searching well',F]],[['Variables in programs',F],['Judge what is reliable online',F]],[['Design, write and debug larger programs',F],['Collect and present data',F]]]},
 {id:'dt',src:()=>extUnits('dt'),n:'Design and technology',y:[[['Tools and materials',T]],[['Join it',T],['Choose materials',T],['Where food comes from and healthy cooking',T],['Making it for real (off-screen make-it cards, not marked)',T]],[['Strong structures',T],['Levers, sliders, wheels and axles',T],['Design to criteria and judge products',T]],
  [['Shell structures and nets',F],['Levers and linkages',F]],[['Electrical circuits in products',F],['Seasonal food',F]],[['Gears, pulleys and cams',F],['Famous designers and inventors',F]],[['Programming and controlling products',F],['Cook savoury dishes',F]]]});}
/* the isles hub said "Six islands": count them instead */
{const _lh=landsHub;landsHub=function(){_lh();const p=app.querySelector('.band .lede');if(p)p.textContent=`${LNDS().length} islands to explore. Tap one!`}}
