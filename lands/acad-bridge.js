/* Discovery Academy wiring into the Starlight Map: its rooms (incl. Writing Desk and Show a Grown-up) count toward its island's meter. */
if(typeof ROOMS==='object'&&window.ACAD)ROOMS.acad=ACAD.ROOMS.map(r=>r.id).concat(['a-wri','a-show'].filter(id=>window.LK&&LK.LANDS[id]));
if(typeof ROOMS==='object'&&window.LK&&LK.LANDS.lapin2)ROOMS.lapin=(ROOMS.lapin||[]).concat(['lapin2']);
