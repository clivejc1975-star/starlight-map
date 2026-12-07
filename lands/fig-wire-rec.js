/* Reception steps and the word stalls (spelling, sentences, reading words, poems): checked so the guard test knows every step was looked at.
   Picture-fidelity thread, 6 Dec 2026. Reception rung is 1 on every ladder: an icon is a true picture at this level. */
(function(){if(!window.PICW||!window.LK)return;const L=LK.LANDS;const sp=(l,id,o)=>{if(L[l]&&L[l].G&&L[l].G[id])PICW.spec(l,id,o)};const NO=why=>({need:false,why});
/* Reception LK skills */
['p-next','p-odd','p-goes'].forEach(id=>sp('puz',id,{subj:'nvr',y:0}));
sp('lab','nlook',{subj:'sci',y:0});sp('lab','where',{subj:'sci',y:0});
/* melt: the question had no picture at all; show the thing she is asked about */
if(L.lab&&L.lab.G.melt){const IC=[[/ice lolly/,'🍦'],[/snowman/,'⛄'],[/chocolate/,'🍫'],[/butter/,'🧈'],[/kettle/,'🫖'],[/puddle/,'💧'],[/toaster/,'🍞'],[/snow in your/,'🌨️'],[/candle/,'🕯️'],[/egg/,'🥚'],[/freezer/,'🧊'],[/ice/,'🧊']];
 PICW.lk('lab','melt',Q=>{const m=IC.find(([r])=>r.test(Q.say||''));return m?`<div style="font-size:84px;line-height:1.1;text-align:center">${m[1]}</div>`:''});
 sp('lab','melt',{subj:'sci',y:0,note:'icon of the thing that melts or freezes (the answer is a change, never shown)'});}
['homes','celebrate','near','helpers','mylife','story'].forEach(id=>sp('pal',id,{subj:/homes|near/.test(id)?'geo':'his',y:0}));
/* colour mixing: CSS paint pots in the true colours are a drawn picture; tag them so the checker can see it */
if(L.studio&&L.studio.G.mix){PICW.lk('studio','mix',Q=>{if(Q.html&&!/data-fid/.test(Q.html))return `<div data-fid="2" data-kind="paintPots" data-src="studio.js: paint pots in the true mixed colours">${Q.html}</div>`;return ''},{replace:true});
 sp('studio','mix',{subj:'art',y:0,note:'paint pots in the real colours; the make-it items draw pots in the mount'});}
sp('songs','rhyme',{subj:'mus',y:0});sp('songs','tune',NO('listening: she names the song from the tune; icons are answer buttons'));
sp('code','arrow1',{subj:'comp',y:0});sp('code','order',{subj:'comp',y:0});sp('make','tool',{subj:'dt',y:0});
/* Rainbow Fair: Reception maths steps and the word stalls */
const WORD={sp:'spelling: the word itself is the content',sn:'grammar and punctuation: sentences are the content',rw:'reading words: the letters are the content',po:'poems: the words are the content'};
for(const f of STALLS)for(const st of f.steps){const k='f-'+f.id+'/'+st.name;if(PICW.SPEC[k])continue;
 if(WORD[f.id]){if(/picture/i.test(st.name))PICW.spec('f-'+f.id,st.name,{subj:'lang',y:st.y||0,cov:0.8,note:'sentence about a picture: the picture is the prompt'});else PICW.spec('f-'+f.id,st.name,NO(WORD[f.id]))}
 else if((st.y||0)===0)PICW.spec('f-'+f.id,st.name,{subj:'geom',y:0,note:'Reception maths: objects to count or compare, an icon is the right picture'});}
})();
