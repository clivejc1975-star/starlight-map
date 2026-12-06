/* ---------- Computing and D&T, Years 3 to 6 on the dashboard (6 Dec 2026) ----------
   Replaces the "not in app yet" cells that core/curr-ct.js left for Years 3 to 6. Each line is taught by the step named in brackets. */
{const T=true;const rows=CURR.flatMap(g=>g.rows);const set=(id,y,cells)=>{const r=rows.find(x=>x.id===id);if(!r)throw new Error('curr-ct36: no row '+id);r.y[y]=cells.map(c=>[c,T])};
 set('comp',3,['Programs with sequence and repetition (Loops)','How the internet works (The internet and staying safe)','Respectful online, and how to report worries']);
 set('comp',4,['Programs with selection: if, then, else','Networks, internet services and working together online','Search well: keywords, adverts and how results are ranked']);
 set('comp',5,['Variables in programs','Inputs, outputs and sensors','Judge what is reliable online','Digital footprint, privacy and copyright']);
 set('comp',6,['Trace and debug larger programs','Decompose problems, flowcharts and simulation','Collect and present data: spreadsheets, databases, charts']);
 set('dt',3,['Shell structures and nets','Levers and linkages','Tools, annotated sketches, prototypes and design criteria']);
 set('dt',4,['Electrical circuits and switches in products','Seasonal food, and how food is grown, reared, caught and processed','Textiles: stitches, pattern pieces and fastenings']);
 set('dt',5,['Gears, pulleys and cams','Frame structures and bridges','Famous designers and inventors']);
 set('dt',6,['Programming and controlling products','Cook savoury dishes and scale recipes','Food safety and the Eatwell Guide']);}
