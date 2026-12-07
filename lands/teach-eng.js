/* Lessons and walk-throughs for Bee Garden spelling (f-sp) and sentences (f-sn), Word Wizards (f-rw) and Poetry Corner (f-po).
   Spelling walks teach the rule or pattern for THIS word: say it slowly (sounds or claps), the tricky part shown on its own,
   a tap on the right letters for younger steps, then the whole word letter by letter.
   Grammar walks apply the rule to THIS sentence: find the verb, ask who is doing it, check the time words, and so on. */
(function(){
const T=TEACH,V=T.v,b=T.b,rv=T.rv,A=T.A,strip=T.strip,esc=T.esc;
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const an=w=>/^[aeiou]/i.test(w)?'an':'a';
const LN=it=>strip(it&&it.line||'');
const big=it=>strip(it&&it.big||'');
const opts=it=>T.choices(it);
const others=it=>opts(it).filter(x=>x!==A(it));
const q=s=>`<div class="tv-eq" style="font-size:30px">${s}</div>`;
const hl=(s,part)=>{const i=s.indexOf(part);return i<0?esc(s):esc(s.slice(0,i))+'<b>'+esc(part)+'</b>'+esc(s.slice(i+part.length))};
const before=(s,mark)=>{const i=s.indexOf(mark);return i<0?s:s.slice(0,i)};

/* ---------- spelling pictures ---------- */
const GOLD='background:#ffe48a;color:#2b2350';
/* the word as letter tiles: marked letters glow; hide=true shows only the marked letters (the tricky part) */
const tiles=(w,marks=[],hide=false)=>{const on=i=>marks.some(([s,e])=>i>=s&&i<e);
 return `<div class="tv-row">${[...w].map((c,i)=>`<span class="tv-chip" style="min-width:34px;${on(i)?GOLD:''}">${hide&&!on(i)?'&nbsp;':esc(c)}</span>`).join('')}</div>`};
const claps=n=>V.emo('👏',n,{size:40});
const soundDots=n=>V.emo('🔵',n,{size:34});
/* a word with [tricky] parts marked in brackets */
const parseMk=s=>{let w='',m=[],st=-1;for(const c of s){if(c==='['){st=w.length}else if(c===']'){m.push([st,w.length])}else w+=c}return{w,m}};
const findMk=(w,chunk,from=0)=>{const i=w.indexOf(chunk,from);return i<0?[]:[[i,i+chunk.length]]};
const endMk=(w,chunk)=>w.endsWith(chunk)?[[w.length-chunk.length,w.length]]:findMk(w,chunk);
const chunkOf=(w,m)=>m&&m.length?w.slice(m[0][0],m[0][1]):'';

/* graphemes for sounding out a one-beat word */
const SG=['tch','dge','igh','eigh','air','ear','sh','ch','th','ng','nk','ck','ph','wh','qu','kn','gn','wr','mb','ll','ss','ff','zz','ai','ay','ee','ea','oa','oo','ar','or','ur','er','ir','ow','ou','oi','oy','ie','ue','ew','aw','au','ey'];
const NOMAGIC=['have','give','live','love','glove','come','some','one','done','gone','there','here','where','were','are','sure','none','once','house','mouse','please'];
/* the sounds as they are said (graphemes, or the sound where the letters say something else: the a in want says o) */
const SOV={walk:['w','or','k'],talk:['t','or','k'],know:['kn','oa'],love:['l','u','v'],glove:['g','l','u','v'],these:['th','e_e','z'],new:['n','yoo'],dance:['d','ar','n','s']};
const sounds=w=>{w=w.toLowerCase();if(SOV[w])return SOV[w];const out=[];let i=0;while(i<w.length){const g=SG.find(x=>w.startsWith(x,i))||w[i];out.push(g);i+=g.length}
 if(out.length>=2&&out[out.length-1]==='e'&&(!NOMAGIC.includes(w)||/ve$/.test(w))&&(out.length>=3||/[cg]e$/.test(w))){out.pop();const n=out.length-1;if(out[n]==='g')out[n]='j';else if(out[n]==='c')out[n]='s';
  const v=out.length-2;if(!NOMAGIC.includes(w)&&/^[aeiou]$/.test(out[v]||'')&&!/[aeiou]/.test(out[v+1]))out[v]+='_e'}
 out.forEach((g,k)=>{const pw=out[k-1],nx=out[k+1]||'';
  if(g==='c'&&/^[eiy]/.test(nx))out[k]='s';
  else if(g==='a'&&nx==='ll')out[k]='or';
  else if(g==='a'&&(pw==='w'||pw==='qu')&&!['g','x','ck','ng'].includes(nx))out[k]='o';
  else if(g==='or'&&pw==='w')out[k]='ur';
  else if(g==='ar'&&pw==='w')out[k]='or'});
 return out};
/* each sound plays from its recording (core/phonics.js) */
const PHV=g=>PHA.g(g);
const spelt=w=>[...w].join('-');

/* syllables for longer words in the pattern steps */
const SYL={};`kitch-en kit-ten fam-i-ly fun-ny hap-py par-ty sun-ny ver-y Mon-day Tues-day Wed-nes-day Thurs-day Fri-day Sat-ur-day Sun-day cit-y fan-cy pen-cil wan-der to-wards oth-er moth-er broth-er noth-ing don-key mon-key chim-ney val-ley al-ways tel-e-vi-sion trea-sure u-su-al ta-ble ap-ple lit-tle cam-el tun-nel met-al ped-al fos-sil bot-tle puz-zle trav-el sta-tion fic-tion mo-tion na-tion sec-tion po-tion lo-tion ac-tion frac-tion men-tion cap-tion por-tion ma-chine bro-chure cha-let par-a-chute mous-tache cho-rus chem-ist ech-o char-ac-ter an-tique u-nique sci-ence dis-ci-pline fas-ci-nate cres-cent scis-sors neigh-bour o-bey sur-vey eigh-teen vi-cious pre-cious con-scious de-li-cious sus-pi-cious gra-cious spa-cious am-bi-tious cau-tious fic-ti-tious nu-tri-tious in-fec-tious of-fi-cial spe-cial ar-ti-fi-cial so-cial fa-cial cru-cial par-tial con-fi-den-tial es-sen-tial in-i-tial mar-tial res-i-den-tial al-though bor-ough thor-ough e-nough is-land sol-emn this-tle wres-tle knuck-le hon-est whis-tle au-tumn`.split(/\s+/).forEach(s=>SYL[s.replace(/-/g,'')]=s.split('-'));

/* ---------- tricky words: [tricky part] | syllables | the tricky bit | other spellings to tap (younger lists) ---------- */
const TK={};
`th[e]||The e says uh here, not eh.|u,a
t[o]||The o says oo here.|oo,u
[I]||I is always a capital letter, even on its own.|i
n[o]||The o says its name, oh. Nothing else is needed.|oa,ow
g[o]||The o says its name, oh. Nothing else is needed.|oa,ow
in[to]|in-to|Two little words joined: in and to. The o says oo.|too,tu
h[e]||The e says its name, ee.|ee,ea
sh[e]||sh, then the e says its name, ee.|ee,ea
w[e]||The e says its name, ee.|ee,ea
m[e]||The e says its name, ee.|ee,ea
b[e]||The e says its name, ee.|ee,ea
w[as]||The a says o, and the s says z.|oz,oss
y[ou]||The oo sound is spelt ou.|oo,ew
th[ey]||The ay sound at the end is spelt ey.|ay,ai
[all]||The a says or, and there are two l's.|orl,ol
[are]||It sounds like ar, but there is an e on the end.|ar,ah
m[y]||The y says eye at the end.|igh,i
h[er]||The er sound is spelt er.|ur,ir
[a]||Just one letter. It often sounds like uh.|u,ah
d[o]||The o says oo.|oo,ue
t[o]day|to-day|to and day joined. The o says oo.|oo,u
[of]||The f says v here. Just o and f.|ov,uv
s[ai]d||The eh sound is spelt ai.|e,ea
s[ay]s||The eh sound is spelt ay, and the s says z.|e,ai
w[ere]||The er sound is spelt ere.|er,ur
i[s]||The s says z.|z,zz
hi[s]||The s says z.|z,zz
ha[s]||The s says z.|z,zz
y[our]||It starts like you, then add r.|or,oor
b[y]||The y says eye at the end.|igh,ie
h[ere]||The ear sound is spelt ere.|ear,eer
th[ere]||The air sound is spelt ere.|air,are
[wh][ere]||It starts with wh, and the air sound is spelt ere.|w,h
l[o]v[e]||The o says u, and no English word ends in v, so we add e.|u,oo
c[o]m[e]||The o says u, and there is an e on the end.|u,oo
s[o]m[e]||The o says u, and there is an e on the end.|u,oo
[o]n[e]||It sounds like won, but it starts with o and ends with e.|w,wo
[o]n[ce]||It starts like one. The s sound at the end is spelt ce.|w,wo
[a]sk||The a says ar here, but we write just a.|ar,ah
fr[ie]nd||The eh sound is spelt ie.|e,ea
s[ch]ool||The k sound is spelt ch.|k,c
p[u]t||The u says the short oo here.|oo,o
p[u]sh||The u says the short oo here.|oo,o
p[u][ll]||The u says the short oo, and the l is doubled.|oo,o
f[u][ll]||The u says the short oo, and the l is doubled.|oo,o
h[ou]s[e]||ou says ow, and there is an e on the end.|ow,o
[our]||It sounds like ow-er, but it is spelt our.|owr,ower
s[o]||The o says its name, oh.|oa,ow
l[i]k[e]||The e on the end makes the i say its name, eye.|igh,y
li[ttle]|lit-tle|Double t, and the end is spelt le.|tel,tul
[wh]en||wh says w here.|w,h
[wh][a]t||wh says w, and the a says o.|w,h
[ou]t||ou says ow.|ow,o
ha[ve]||No English word ends in v, so we add e. The a stays short.|v,f
[a]nd||Sound it out: a, n, d. Every sound is there.|e,u
a[s]||The s says z.|z,zz
[oh]||Just o and h. The h is silent.|o,oe
th[eir]||th, then eir says air. Their means belonging to them.|air,ere
p[eo]p[le]|peo-ple|The ee sound is spelt eo, and the end is le.|ee,e
[M]r||Short for Mister: a capital M, then r.|m
[M]rs||Short for Missis: a capital M, then r and s.|m
look[ed]||look and ed. The ed says t.|t,d
call[ed]||call and ed. The ed says d.|d,t
ask[ed]||ask and ed. The ed says t.|t,d
c[oul]d||The oo sound is spelt oul. The l is silent.|oo,u
w[a]t[er]|wa-ter|The a says or.|or,au
[wh][o]||wh says h here, and the o says oo.|h,w
ag[ai]n|a-gain|The end is spelt ai, like in said.|e,ay
th[ough]t||ough says or here.|or,aw
thr[ough]||ough says oo here.|oo,ew
w[or]k||After w, the er sound is spelt or.|er,ur
m[ou]s[e]||ou says ow, and se at the end says s.|ow,o
m[a]ny|ma-ny|The a says eh.|e,ai
l[au][gh][ed]||au says ar, gh says f, and ed says t.|ar,a
be[cau]se|be-cause|The middle is spelt au, and se says z.|cos,coz
di[ff]er[ent]|dif-fer-ent|Double f, and it ends in ent.|f,ph
[a]ny|a-ny|The a says eh.|e,ai
[eye]s||The eye sound is spelt e, y, e. Then add s.|i,igh
fr[ie]nds||friend and s. The eh sound is spelt ie.|e,ea
pl[ea][se]||ea says ee, and se says z.|ee,e
[s]ure||The sh sound is spelt s.|sh,ch
p[ure]||ure says yoor.|oor,uer
d[oor]||The or sound is spelt oor.|or,ore
fl[oor]||The or sound is spelt oor.|or,ore
p[oor]||The or sound is spelt oor.|or,ore
f[i]nd||Before nd, the i says its name, eye.|igh,y
k[i]nd||Before nd, the i says its name, eye.|igh,y
m[i]nd||Before nd, the i says its name, eye.|igh,y
beh[i]nd|be-hind|be and hind. Before nd, the i says eye.|igh,y
ch[i]ld||Before ld, the i says its name, eye.|igh,y
chil[dren]|chil-dren|child and ren. The i is short here.|drin,drun
w[i]ld||Before ld, the i says its name, eye.|igh,y
cl[i]m[b]||The i says eye, and the b at the end is silent.|igh,y
m[o]st||Before st, the o says its name, oh.|oa,ow
[o]nly|on-ly|The o says its name, oh.|oa,ow
b[o]th||Before th, the o says its name, oh.|oa,ow
[o]ld||Before ld, the o says its name, oh.|oa,ow
c[o]ld||Before ld, the o says its name, oh.|oa,ow
g[o]ld||Before ld, the o says its name, oh.|oa,ow
h[o]ld||Before ld, the o says its name, oh.|oa,ow
t[o]ld||Before ld, the o says its name, oh.|oa,ow
ev[er]y|ev-er-y|Say it in three parts, ev-er-y, so you don't miss the er.|r,ur
ev[er]ybody|ev-er-y-bod-y|every and body joined. Don't miss the er in every.|r,ur
[e]ven|e-ven|The first e says its name, ee.|ee,ea
gr[ea]t||The ay sound is spelt ea.|ai,ay
br[ea]k||The ay sound is spelt ea.|ai,ay
st[ea]k||The ay sound is spelt ea.|ai,ay
pr[e]tty|pret-ty|The e says i here, and the t is doubled.|i,u
b[eau]ti[ful]|beau-ti-ful|beau says byoo. The end is ful, with one l.|bew,bu
[a]fter|af-ter|The a says ar here, but we write just a.|ar,ah
f[a]st||The a says ar here, but we write just a.|ar,ah
l[a]st||The a says ar here, but we write just a.|ar,ah
p[a]st||The a says ar here, but we write just a.|ar,ah
f[a]ther|fa-ther|The a says ar.|ar,ah
cl[a][ss]||The a says ar, and the s is doubled at the end.|ar,ah
gr[a][ss]||The a says ar, and the s is doubled at the end.|ar,ah
p[a][ss]||The a says ar, and the s is doubled at the end.|ar,ah
pl[a]nt||The a says ar here, but we write just a.|ar,ah
p[a]th||The a says ar here, but we write just a.|ar,ah
b[a]th||The a says ar here, but we write just a.|ar,ah
[h]our||The h is silent. It sounds just like our.|ow,au
m[o]v[e]||The o says oo, and an e goes on the end.|oo,ew
pr[o]v[e]||The o says oo, and an e goes on the end.|oo,ew
impr[o]v[e]|im-prove|im and prove. The o says oo.|oo,ew
[s]ugar|su-gar|The sh sound is spelt s.|sh,ch
[eye]||The eye sound is spelt e, y, e.|i,igh
sh[oul]d||The oo sound is spelt oul. The l is silent.|oo,u
w[oul]d||The oo sound is spelt oul. The l is silent.|oo,u
[w]hole||The w is silent. Whole means all of it.|h,o
cl[o]th[es]||The o says oh, then th and es.|oa,ow
b[u]sy|bu-sy|The u says i, and the s says z.|i,e
h[al]f||The l is silent, and the a says ar.|ar,arl
m[o]n[ey]|mon-ey|The o says u, and ey says ee.|u,a
p[ar]ents|par-ents|The air sound is spelt ar.|air,are
[Ch]ris[t]mas|Christ-mas|Capital C. The k sound is spelt Ch, and the t is silent.|K,C
a[cc]ident|ac-ci-dent|Double c: the first c says k and the second says s.
a[cc]ident[ally]|ac-ci-dent-al-ly|Double c, then accidental and ly, so there is a double l.
act[ual]|ac-tu-al|act, then ual. The t sounds like ch.
actua[ll]y|ac-tu-al-ly|actual and ly, so there is a double l.
a[dd]re[ss]|ad-dress|Double d and double s.
ans[w]er|an-swer|The w is silent.
a[pp]ear|ap-pear|Double p, then ear.
a[rr]ive|ar-rive|Double r.
bel[ie]ve|be-lieve|i before e: the ee sound is spelt ie.
bi[cy]cle|bi-cy-cle|bi means two, and bi says eye. Then cy: the c says s and the y says i.
br[ea]th||The eh sound is spelt ea. Breath is the noun.
br[ea]th[e]||The ee sound is spelt ea, with an e on the end. Breathe is the verb.
b[ui]ld||The i sound is spelt ui.
bus[i]ness|bus-i-ness|busy and ness: the y changes to i.
calend[ar]|cal-en-dar|It ends in ar, not er.
c[augh]t||The or sound is spelt augh.
[c]ent[re]|cen-tre|The c says s, and it ends in re, the British way.
[c]entury|cen-tu-ry|The c says s. Cent means a hundred.
[c]ert[ai]n|cer-tain|The c says s, and it ends in ain.
[c]ir[c]le|cir-cle|The first c says s, the second says k. It ends in le.
compl[e]t[e]|com-plete|e, then t, then e: the first e says ee.
consid[er]|con-sid-er|Say every part: con-sid-er.
contin[ue]|con-tin-ue|It ends in ue.
de[c]ide|de-cide|The c says s because i comes after it.
de[sc]ribe|de-scribe|de and scribe: s and c sit together.
di[ff][er]ent|dif-fer-ent|Double f, and don't miss the er in the middle.
di[ff]i[c]ult|dif-fi-cult|Double f, and the k sound is spelt c.
di[s]a[pp]ear|dis-ap-pear|dis and appear: one s, double p.
[ear]ly|ear-ly|The er sound is spelt ear.
[ear]th||The er sound is spelt ear.
[eigh]t||The ay sound is spelt eigh.
eight[h]||eight, then add h. Keep the t.
en[ough]|e-nough|ough says uff here.
exer[c]i[se]|ex-er-cise|The c says s, and it ends in ise.
experi[ence]|ex-pe-ri-ence|It ends in ence.
experi[ment]|ex-pe-ri-ment|It ends in ment.
extr[e]m[e]|ex-treme|e, then m, then e: the first e says ee.
fam[ous]|fa-mous|fame loses its e, then add ous.
fav[ou]r[ite]|fa-vour-ite|favour and ite. The British spelling keeps the u.
[F]eb[r]uary|Feb-ru-ar-y|Capital F, and don't forget the first r: Feb-ru.
forw[ar]d|for-ward|After w, the or sound is spelt ar.
forw[ar]ds|for-wards|forward and s. After w, the or sound is spelt ar.
fr[ui]t||The oo sound is spelt ui.
gra[mm][ar]|gram-mar|Double m, and it ends in ar.
gr[ou]p||The oo sound is spelt ou.
g[u]ard||A silent u comes after the g.
g[u]ide||A silent u comes after the g.
h[ear]d||The er sound is spelt ear. Heard comes from hear.
h[ear]t||The ar sound is spelt ear.
h[eigh]t||The eye sound is spelt eigh.
hist[o]ry|his-to-ry|Say it in three parts, his-to-ry, so you don't miss the o.
ima[g]ine|im-ag-ine|The g says j, and it ends in ine.
impor[tant]|im-por-tant|It ends in ant.
incr[ea][se]|in-crease|ea says ee, and se at the end.
int[er]est|in-ter-est|Say all three parts: in-ter-est.
i[s]land|is-land|The s is silent.
[k]now[ledge]|know-ledge|know and ledge: the k is silent, and dge says j.
l[ear]n||The er sound is spelt ear.
len[g]th||long becomes length: ng, then th.
li[br]ary|li-brar-y|Don't forget the first r: li-brar-y.
mater[ial]|ma-ter-i-al|It ends in ial.
medi[c]ine|med-i-cine|The c says s.
men[tion]|men-tion|tion says shun.
min[ute]|min-ute|It ends in ute.
nat[u]ral|nat-u-ral|nature becomes natural. The t says ch.
n[augh]ty|naugh-ty|The or sound is spelt augh.
not[ice]|no-tice|It ends in ice. The c says s.
o[cc]a[s]ion|oc-ca-sion|Double c, but only one s.
o[cc]a[s]ion[all]y|oc-ca-sion-al-ly|Double c, one s, and a double l.
of[t]en|of-ten|The t is often silent.
o[pp]osite|op-po-site|Double p.
ordin[ary]|or-din-ar-y|It ends in ary.
particul[ar]|par-tic-u-lar|It ends in ar.
pecul[iar]|pe-cu-li-ar|It ends in iar.
per[h]aps|per-haps|per and haps. Don't miss the h.
popul[ar]|pop-u-lar|It ends in ar.
po[s]i[tion]|po-si-tion|The s says z, then tion.
po[ss]e[ss]|pos-sess|Two double s's.
po[ss]e[ss]ion|pos-ses-sion|possess and ion: two double s's.
potato[es]|po-ta-toes|potato and es. Many words ending in o add es.
pre[ss][ure]|pres-sure|press and ure.
po[ss]i[ble]|pos-si-ble|Double s, and it ends in ible.
prob[ably]|prob-ab-ly|probable becomes probably: le changes to ly.
prom[ise]|prom-ise|It ends in ise.
purp[ose]|pur-pose|It ends in ose.
qu[ar]ter|quar-ter|After qu, the or sound is spelt ar.
ques[tion]|ques-tion|After s, tion says chun.
re[c]ent|re-cent|The c says s.
regul[ar]|reg-u-lar|It ends in ar.
r[ei][g]n||ei says ay, and the g is silent.
remem[ber]|re-mem-ber|Three parts: re-mem-ber.
sent[ence]|sen-tence|It ends in ence.
sep[a]rate|sep-a-rate|There is a rat in separate: sep-a-rat-e.
spe[cial]|spe-cial|cial says shul.
str[aigh]t||The ay sound is spelt aigh.
stran[ge]||It ends in ge: the g says j.
stren[g]th||strong becomes strength: ng, then th.
su[pp]ose|sup-pose|Double p.
su[r]prise|sur-prise|Don't forget the first r: sur-prise.
there[fore]|there-fore|there and fore.
th[ough]||ough says oh here.
[al]though|al-though|al and though: just one l.
var[i]ous|var-i-ous|vary becomes various: the y changes to i.
w[eigh]t||The ay sound is spelt eigh.
w[o]man|wom-an|One woman: the o says the short oo, and it ends in an.
w[o]m[e]n|wom-en|Two women: the o says i, and it ends in en.
a[cc]o[mm]odate|ac-com-mo-date|Double c AND double m.
a[cc]o[m]pany|ac-com-pa-ny|Double c, but just one m.
a[cc]ording|ac-cord-ing|Double c.
ach[ie]ve|a-chieve|i before e: the ee sound is spelt ie.
a[gg]re[ss]ive|ag-gres-sive|Double g and double s.
amat[eur]|am-a-teur|It ends in eur.
an[ci]ent|an-cient|ci says sh.
a[pp]a[r]ent|ap-par-ent|Double p, one r, and it ends in ent.
a[pp]re[ci]ate|ap-pre-ci-ate|Double p, and ci says sh.
a[tt]a[ch]ed|at-tached|Double t, then ch. No t before the ch.
avail[able]|a-vail-a-ble|avail and able.
av[er]age|av-er-age|Say av-er-age, so you don't miss the er.
a[w]k[w]ard|awk-ward|aw, then k, then ward: two w's.
barg[ain]|bar-gain|It ends in ain.
br[ui][se]||The oo sound is spelt ui, and se says z.
cat[e]gory|cat-e-go-ry|The middle letter is e: cat-e-go-ry.
c[e]m[e]t[e]ry|cem-e-ter-y|The first three vowels are all e: cem-e-ter-y.
co[mm]i[tt][ee]|com-mit-tee|Double m, double t, double e.
co[mm]unicate|com-mu-ni-cate|Double m.
co[mm]unity|com-mu-ni-ty|Double m.
compe[t]ition|com-pe-ti-tion|compete becomes competition: one t.
con[sc]ience|con-science|con and science: s and c sit together.
con[sci]ous|con-scious|sci says sh, then ous.
contr[o]v[e]rsy|con-tro-ver-sy|Say every part: con-tro-ver-sy.
conven[ience]|con-ven-i-ence|It ends in ience.
co[rr]espond|cor-re-spond|Double r.
criti[cise]|crit-i-cise|critic and ise: keep the c.
curi[os]ity|cu-ri-os-i-ty|curious becomes curiosity: the u goes.
def[i]n[i]te|def-i-nite|There is finite inside: de-finite.
desp[er]ate|des-per-ate|The middle is er: des-per-ate.
determin[ed]|de-ter-mined|determine and d.
devel[op]|de-vel-op|No e on the end.
di[ction]ary|dic-tion-ar-y|diction and ary.
disas[tr]ous|dis-as-trous|disaster loses its e: dis-as-trous.
emba[rr]a[ss]|em-bar-rass|Double r AND double s.
enviro[n]ment|en-vi-ron-ment|Don't forget the n before ment.
equi[p]ment|e-quip-ment|equip and ment: one p.
espe[cial][l]y|es-pe-cial-ly|especial and ly, so a double l.
exa[gg]erate|ex-ag-ger-ate|Double g.
ex[c]e[ll]ent|ex-cel-lent|A c after the x, and a double l.
exist[ence]|ex-is-tence|It ends in ence.
expl[a]nation|ex-pla-na-tion|explain loses its i: ex-pla-na-tion.
famil[iar]|fa-mil-i-ar|It ends in iar.
for[eign]|for-eign|eign at the end, with a silent g.
f[or]ty|for-ty|four loses its u: just or.
fre[qu]ently|fre-quent-ly|frequent and ly.
gover[n]ment|gov-ern-ment|govern and ment: don't miss the n.
g[u]arant[ee]|guar-an-tee|A silent u after the g, and it ends in ee.
ha[r]a[ss]|har-ass|One r, double s.
hind[r]ance|hin-drance|hinder loses its e: hin-drance.
iden[t]ity|i-den-ti-ty|Four parts: i-den-ti-ty.
i[mm]edi[ate]ly|im-me-di-ate-ly|Double m, and immediate keeps its e before ly.
individ[ual]|in-di-vid-u-al|It ends in ual.
interf[ere]|in-ter-fere|inter and fere: it ends in ere.
inte[rr]upt|in-ter-rupt|inter and rupt: a double r.
lan[gu]age|lan-guage|The letter u comes after the g, then age.
l[ei][sure]|lei-sure|ei says eh, then sure says zhuh.
light[n]ing|light-ning|No e: light-ning, not lightening.
marve[ll]ous|mar-vel-lous|marvel and ous: a double l in British English.
mischi[ev]ous|mis-chie-vous|mischief becomes mischievous: only three parts, no extra i.
mus[c]le|mus-cle|The c is silent.
ne[c]e[ss]ary|nec-es-sar-y|One c, double s.
n[eigh]b[our]|neigh-bour|eigh says ay, and it ends in our.
n[ui]sance|nui-sance|ui says yoo.
o[cc]upy|oc-cu-py|Double c.
o[cc]u[r]|oc-cur|Double c, one r.
o[pp]ortunity|op-por-tu-ni-ty|Double p.
parl[ia]ment|par-lia-ment|The letter a comes after the i: par-li-a-ment.
pers[ua]de|per-suade|ua says way.
[ph]ys[i]cal|phys-i-cal|ph says f, and y says i.
pre[j]udice|prej-u-dice|pre and judice: it ends in ice.
privil[e]ge|priv-i-lege|No d: priv-i-lege.
pro[f]e[ss]ion|pro-fes-sion|One f, double s.
progra[mme]|pro-gramme|The British spelling ends in mme.
pronun[ci]ation|pro-nun-ci-a-tion|pronounce loses its o: pro-nun-ci-a-tion.
q[ueue]||After the q, four letters, ueue, say yoo.
reco[g]nise|rec-og-nise|Don't forget the g.
re[c]o[mm]end|rec-om-mend|One c, double m.
relev[ant]|rel-e-vant|It ends in ant.
resta[u]rant|res-tau-rant|au in the middle: res-tau-rant.
r[h][y]me||A silent h after the r, and the y says eye.
r[hy]th[m]|rhy-thm|No a, e, i, o or u at all.
sacri[fice]|sac-ri-fice|It ends in ice.
secr[e]tary|sec-re-tar-y|secret and ary: don't miss the e.
sh[ou]lder|shoul-der|ou says oh.
si[g]nature|sig-na-ture|sign and ature: here you hear the g.
sin[c]ere|sin-cere|The c says s.
sol[di]er|sol-dier|di says j.
stom[ach]|stom-ach|ch says k.
su[ff]i[ci]ent|suf-fi-cient|Double f, and ci says sh.
su[gg]est|sug-gest|Double g.
s[y]mbol|sym-bol|The y says i.
s[y]stem|sys-tem|The y says i.
temper[a]ture|tem-per-a-ture|Don't miss the a: tem-per-a-ture.
thor[ough]|thor-ough|thor and ough, which says uh.
twel[f]th||twelve becomes twelfth: f, then th.
var[ie]ty|va-ri-e-ty|vary becomes variety: va-ri-e-ty.
veg[e]table|veg-e-ta-ble|Four parts: veg-e-ta-ble.
ve[h]icle|ve-hi-cle|The h is silent.
ya[ch]t||The ch is silent: it sounds like yot.`.split('\n').forEach(l=>{const [mk,sy,note,alts]=l.split('|');const p=parseMk(mk);TK[p.w]={w:p.w,m:p.m,sy:sy?sy.split('-'):null,note,alts:alts?alts.split(','):null}});
T.trick=TK;   /* shared with teach-read.js (reading tricky words) */

/* ---------- the spelling walk ---------- */
/* o: {sy:[syllables], morph:[root,ending], pre:true if the morph is beginning+root, m:[[s,e]], note, alts, more:[beats], firstTap} */
const spellWalk=(it,o,y)=>{const w=it.word,out=[];const sy=o.sy||SYL[w];
 if(o.morph)out.push(b(`Split it: ${o.comp?'the first word, then the second word':o.pre?'the beginning, then the root word':'the root word, then the ending'}.`,V.chips([esc(o.morph[0]),'+',esc(o.morph[1])]),{say:`${o.morph[0]}, and ${o.morph[1]}.`}));
 else if(sy&&sy.length>1)out.push(b(`Say it slowly and clap the beats: ${sy.length} claps.`,claps(sy.length),{say:`Say it slowly and clap: ${sy.join(', ')}. ${sy.length} claps.`}));
 else if(y>=3||o.noCount)out.push(b('Say it slowly, in your spelling voice. Listen to every part.',null,{say:`Say it slowly, in your spelling voice: ${w}.`}));
 else{const s=sounds(w);out.push(b(`Say it slowly. Count the sounds: ${s.length}.`,soundDots(s.length),{say:`Say it slowly: ${PHA.from(w,s).filter(Boolean).join(', ')}. ${s.length} sounds.`}))}
 if(o.firstTap){const f=w[0],pool=sh('bcdfghjklmnprstvwz'.split('').filter(c=>c!==f.toLowerCase())).slice(0,2),op=sh([f,...pool]);
  out.push({text:'Which letter makes the first sound?',say:`Which letter makes the first sound, ${PHA.from(w,sounds(w))[0]}?`,html:tiles(w,[[0,1]],true),tap:{opts:op,ans:op.indexOf(f),no:'Listen to the first sound again.'}})}
 if(o.note)out.push(b(o.note,tiles(w,o.m||[],true)));
 const ch=chunkOf(w,o.m);
 if(y<=2&&o.alts&&ch&&!o.firstTap){const op=sh([ch,...o.alts.filter(x=>x!==ch).slice(0,2)]);out.push({text:'Which letters go in the gap?',say:'Which letters go in the gold gap? You choose!',html:tiles(w,o.m,true),tap:{opts:op.map(esc),ans:op.indexOf(ch),no:'Not that one. Think about the rule.'}})}
 (o.more||[]).forEach(x=>out.push(typeof x==='string'?b(x):x));
 out.push(rv(`So we spell it ${spelt(w)}: ${w}.`,tiles(w,o.m||[],false),{say:`${w}. ${[...w].join(', ')}. ${w}.`}));
 return out};
const trickInfo=w=>{const d=TK[w];return d?{sy:d.sy,m:d.m,note:'The tricky bit: '+d.note,alts:d.alts,noCount:true}:{note:'Say each part slowly. Find the part that is not spelt the way it sounds. That is the tricky bit to learn.'}};
T.spellWalk=spellWalk;

/* ---------- registering ---------- */
const S={};
const reg=(w,Sx)=>{for(const [name,s] of Object.entries(Sx)){const key=`L:${w}:${name}`;const st=LADS[w].find(x=>x.name===name);if(!st)throw new Error('teach '+w+': no step '+name);
 T.add(key,Object.assign({y:st.y,lesson:T.les(s.i,s.w,s.lo||{}),walk:s.w,cue:s.cue,why:T.mcs(s.q)},s.x||{}))}};
/* a build-spelling step: info(word) -> o */
const SP=(y,i,info,q,cue)=>({i,w:it=>spellWalk(it,info(it.word),y),q,cue});

/* ---------- spelling rules for one word ---------- */
const first=(w,list)=>{for(const c of list.slice().sort((a,b)=>b.length-a.length)){const i=w.indexOf(c);if(i>=0)return{c,m:[[i,i+c.length]]}}return{c:'',m:[]}};
const DIG={sh:['Two letters, one sound: s and h together make sh.',['s','ch']],ch:['c and h together make ch.',['c','sh']],th:['t and h together make th.',['t','f']],ng:['n and g together make ng.',['n','nk']],ck:['After a short sound, the k sound at the end is spelt ck.',['k','c']]};
const LONG={igh:['The eye sound is spelt igh: three letters, one sound.',['i','ie']],ai:['The ay sound in the middle of a word is spelt ai.',['ay','a']],ee:['Two e\'s together make the ee sound.',['e','ea']],oa:['The oh sound in the middle of a word is spelt oa.',['o','ow']],oo:['Two o\'s together make the oo sound.',['o','u']],ar:['a and r together make the ar sound.',['a','or']],or:['o and r together make the or sound.',['o','ar']]};
const PH5={ay:['The ay sound at the END of a word is spelt ay.',['ai','a']],ou:['The ow sound here is spelt ou.',['ow','o']],ie:['The eye sound at the end here is spelt ie.',['y','igh']],ea:['The ee sound here is spelt ea.',['ee','e']],oy:['The oy sound at the end of a word is spelt oy.',['oi','o']],ir:['The er sound here is spelt ir.',['ur','er']],ue:['The oo sound at the end here is spelt ue.',['oo','ew']],ew:['The yoo sound here is spelt ew.',['ue','oo']],aw:['The or sound at the end here is spelt aw.',['or','au']],wh:['The w sound at the start is spelt wh.',['w','h']]};
const FLOSS={ff:'f',ll:'l',ss:'s',zz:'z'};
const VN={a:'ay',e:'ee',i:'eye',o:'oh',u:'yoo'};
const VD={a:'ai',e:'ee',i:'igh',o:'oa',u:'ue'};
const DAYS={Monday:['M[o]nday','Mon comes from moon. The o says u, then day.',['u','oo']],Tuesday:['T[ue]sday','The oo sound is spelt ue: Tues, then day.',['oo','ew']],Wednesday:['We[dnes]day','Say it in a spelling voice: Wed-nes-day. We don\'t hear the d or the e.',['ns','nes']],Thursday:['Th[ur]sday','The er sound is spelt ur: Thurs, then day.',['er','ir']],Friday:['Fr[i]day','The i says its name, eye: Fri, then day.',['igh','y']],Saturday:['Sat[ur]day','Sat, then ur, then day.',['er','a']],Sunday:['[S]unday','Sun and day: easy! Just remember the capital S.',['s']]};
const COMPW=[['foot','ball'],['play','ground'],['farm','yard'],['bed','room'],['black','berry'],['sun','flower'],['rain','bow'],['snow','man'],['tooth','brush'],['butter','fly'],['class','room'],['bath','room'],['cup','cake'],['star','fish'],['lady','bird'],['tea','pot'],['white','board'],['super','man']];
const compOf=w=>COMPW.find(([a,c])=>a+c===w)||[w.slice(0,Math.ceil(w.length/2)),w.slice(Math.ceil(w.length/2))];
const EDS=r=>/[td]$/.test(r)?'id':/(p|k|s|sh|ch|f|x|ck)$/.test(r)?'t':'d';
const SUFF5={ment:'ment means the thing or action: enjoy becomes enjoyment.',ness:'ness turns a describing word into a thing: sad becomes sadness.',ful:'ful means full of. It has only one l.',less:'less means without.',ly:'ly means in that way.'};
const UNO={dis:'not, or the opposite',mis:'wrongly',in:'not',im:'not',il:'not',ir:'not',re:'again, or back',sub:'under',super:'above, or very great',anti:'against, or the opposite',auto:'self, or by itself',inter:'between'};
const CHN=[[['chef','machine','brochure','chalet','parachute','moustache'],'ch','Here ch says sh. Words like this came to English from French.'],[['scheme','chorus','chemist','echo','character','school'],'ch','Here ch says k. Words like this came to English from Greek.'],[['league','tongue','plague'],'gue','The g sound at the end is spelt gue. This spelling came from French.'],[['antique','unique','cheque'],'que','The k sound at the end is spelt que. This spelling came from French.'],[['science','scene','discipline','fascinate','crescent','scissors'],'sc','Here sc says s. These words came from Latin.']];
const CIOUS={vicious:'vice becomes vicious: a root ending in ce gives cious.',precious:'precious takes cious. Learn it: pre-cious.',conscious:'The sh sound is spelt sci in conscious.',delicious:'delicious takes cious, with ci saying sh.',suspicious:'suspicion becomes suspicious: keep the c.',gracious:'grace becomes gracious: a root ending in ce gives cious.',spacious:'space becomes spacious: a root ending in ce gives cious.',ambitious:'ambition becomes ambitious: a root with tion gives tious.',cautious:'caution becomes cautious: a root with tion gives tious.',fictitious:'fiction becomes fictitious: a root with tion gives tious.',nutritious:'nutrition becomes nutritious: a root with tion gives tious.',infectious:'infection becomes infectious: a root with tion gives tious.'};
const OUGH={ought:'or',bought:'or',thought:'or',nought:'or',brought:'or',fought:'or',rough:'uff',tough:'uff',enough:'uff',cough:'off',though:'oh',although:'oh',dough:'oh',through:'oo',thorough:'uh',borough:'uh',plough:'ow',bough:'ow'};
const SIL={doubt:['dou[b]t','The b is silent.'],island:['i[s]land','The s is silent.'],lamb:['lam[b]','The b after m is silent.'],solemn:['solem[n]','The n after m is silent.'],thistle:['this[t]le','The t is silent.'],knight:['[k]n[igh]t','The k is silent, and igh says eye.'],wrestle:['[w]res[t]le','The w and the t are silent.'],gnome:['[g]nome','The g is silent.'],knuckle:['[k]nuckle','The k is silent.'],honest:['[h]onest','The h is silent.'],whistle:['whis[t]le','The t is silent.'],rhyme:['r[h]yme','The h is silent.'],autumn:['autum[n]','The n after m is silent.'],debt:['de[b]t','The b is silent.']};
const mk=s=>parseMk(s).m;

/* ---------- meanings for homophones ---------- */
const HM={see:'to look with your eyes',sea:'the big salty water',here:'in this place',hear:'to listen with your ears',one:'the number 1',won:'came first, from win',sun:'the star that lights up the sky',son:'a boy in a family',bear:'a big furry animal',bare:'with nothing on',blew:'what the wind did, from blow',blue:'a colour',knight:'a soldier in armour',night:'when it is dark',two:'the number 2',to:'towards somewhere',their:'belonging to them',there:'that place',bee:'an insect that buzzes',be:'to exist, as in I will be good',
 accept:'to take something you are offered',except:'apart from',brake:'the thing that stops a bike',break:'to smash',fare:'the price of a ride',fair:'right and equal',great:'very good, or very big',grate:'to shred food',grown:'got bigger',groan:'a sad moaning sound',mail:'letters and parcels',male:'a boy or a man',mane:'the long hair on a horse\'s neck',main:'the most important',meet:'to get together',meat:'food from animals',medal:'a prize for winning',meddle:'to interfere',missed:'did not catch',mist:'thin cloud near the ground',piece:'a part of something',peace:'calm, with no fighting',plane:'an aeroplane',plain:'simple and ordinary',reign:'the time a king or queen rules',rain:'water falling from clouds',seen:'looked at, from see',scene:'a place where something happens',weather:'rain, sun, wind and so on',whether:'if',whose:'belonging to which person',"who's":'short for who is',bury:'to put under the ground',berry:'a small fruit',
 affect:'to change something (a verb)',effect:'the result of a change (a noun)',rein:'the strap used to steer a horse',heal:'to get better',heel:'the back of your foot',aisle:'a path between rows of seats',isle:'an island',allowed:'let, given permission',aloud:'out loud',advice:'help you give (a noun)',advise:'to give help (a verb)',threw:'sent through the air, from throw',through:'in one side and out the other',moral:'the lesson of a story',morale:'how cheerful a team feels',proceed:'to go forward',precede:'to come before',herd:'a group of animals',heard:'listened, from hear'};
const meaning=w=>HM[w.toLowerCase()]||HM[w]||'';
const homWalk=it=>{const a=A(it),o=others(it)[0]||'';const s=strip(it.right||'');return[
 b(`${a} and ${o} sound alike, but they mean different things.`,V.chips([esc(a),esc(o)])),
 b(`${a} means ${meaning(a)}. ${o} means ${meaning(o)}.`,V.table([[esc(a),meaning(a)],[esc(o),meaning(o)]])),
 b('Read the sentence. Which meaning fits?',q(esc(big(it)))),
 rv(`${s} Here it means ${meaning(a)}, so it is ${a}.`,q(hl(s,a)))]};

/* ---------- spelling steps ---------- */
const ABCs='abcdefghijklmnopqrstuvwxyz';
const abcRow=(from,to,hiL)=>V.chips(ABCs.slice(Math.max(0,from),Math.min(26,to)).split('').map(c=>c===hiL?`<b>${c}</b>`:c));
S['Three-letter words']=SP(0,['To spell a word, say it slowly and listen for each sound.',b('c-a-t. Three sounds, three letters: c, a, t.',V.chips(['c','a','t']),{say:'⟦k⟧, ⟦a⟧, ⟦t⟧. Three sounds, three letters.'})],
 w=>({firstTap:true,more:[b(`Now the other sounds: ${sounds(w).slice(1).length} more. One letter for each sound.`,soundDots(sounds(w).length),{say:`Now listen for the rest: ${PHA.from(w,sounds(w)).slice(1).filter(Boolean).join(', ')}. One letter for each sound.`})]}),
 [['How do we spell a short word like sat?','Say each sound and write a letter for each one',['Guess the letters','Write the first letter only'],'Each sound gets its own letter: s, a, t.'],['How many letters does cat have?','3, one for each sound',['2','5'],'c, a, t: three sounds, three letters.']]);
S['sh, ch, th, ng, ck']=SP(0,['Some sounds need two letters. Two letters, one sound!',b('ship: sh, i, p. The sh sound is s and h together.',tiles('ship',[[0,2]]))],
 w=>{const f=first(w,['sh','ch','th','ng','ck']),d=DIG[f.c]||['Listen for the sound made by two letters.',[]];return{m:f.m,note:d[0],alts:d[1]}},
 [['How many sounds does sh make?','One sound, from two letters',['Two sounds','No sound'],'s and h together make one sound: sh.'],['Duck ends with the k sound. How do we spell it?','ck, because it comes after a short sound',['k on its own','c on its own'],'After a short vowel like u in duck, the k sound at the end is spelt ck.']]);
S['ai, ee, igh, oa, oo, ar, or']=SP(0,['Long sounds often need two or three letters.',b('rain: r, ai, n. The ay sound is spelt ai.',tiles('rain',[[1,3]]))],
 w=>{const f=first(w,Object.keys(LONG)),d=LONG[f.c];return{m:f.m,note:d[0],alts:d[1]}},
 [['In night, which letters make the eye sound?','igh',['i','n'],'igh: three letters, one sound, like in light and night.'],['Why is boat spelt with oa?','oa makes the oh sound in the middle of a word',['Because it is a long word','Because of the t'],'oa spells the oh sound in the middle, like boat and coat.']]);
S['Reception tricky words']=SP(0,['Tricky words have a part that is not spelt the way it sounds.',b('the: t and h make th, then the e says uh. That e is the tricky bit.',tiles('the',[[2,3]]))],trickInfo,
 [['What is a tricky word?','A word with a part that does not sound the way it looks',['A very long word','A word with no vowels'],'In the, the e says uh. We learn the tricky bit by heart.'],['How do we learn a tricky word?','Find the tricky bit and practise it',['Skip it','Only say the first letter'],'Spot the tricky bit, like the o in to, and remember it.']]);
S['Alphabet order']={i:['The alphabet has 26 letters, always in the same order. Sing it to find your place.',b('a, b, c, d… After c comes d.',abcRow(0,6,'d'))],
 w:it=>{const B=big(it),a=A(it);
  if(B==='ABC order'){const ws=opts(it);return[b('Look at the first letter of each word.',V.table(ws.map(w=>[esc(w),`<b>${w[0]}</b>`]))),b('Sing the alphabet. Which of those first letters comes first?',abcRow(0,26,a[0])),rv(`${a} comes first, because ${a[0]} comes before ${ws.filter(x=>x!==a).map(x=>x[0]).join(' and ')}.`)]}
  if(B.startsWith('…')){const x=B.replace('…','').trim();const i=ABCs.indexOf(x);return[b(`Sing the alphabet slowly and stop at ${x}.`,abcRow(i-4,i+1,x)),b(`Which letter did you sing just before ${x}?`),rv(`${a} comes before ${x}.`,abcRow(i-4,i+1,a))]}
  const s=B.replace('…','').split(',').map(x=>x.trim()).filter(Boolean),l=s[s.length-1],i=ABCs.indexOf(l);
  return[b(`Sing the alphabet up to ${l}.`,abcRow(i-3,i+1,l)),b(`What comes straight after ${l}?`),rv(`${s.join(', ')}, ${a}!`,abcRow(i-3,i+2,a))]},
 q:[['How do you put words in alphabetical order?','Look at the first letter of each word',['Look at the last letter','Count the letters'],'The word whose first letter comes earliest in the alphabet goes first.'],['Which letter comes just after m?','n',['l','o'],'Sing it: k, l, m, n. After m comes n.']]};
S['Longer words: frog, jump']=SP(1,['Some words have two consonants side by side. Say both!',b('frog: f, r, o, g. Don\'t lose the r.',tiles('frog',[[0,2]]))],
 w=>{const m0=w.match(/^[^aeiou]{2,}/),m1=w.match(/[^aeiou]{2,}$/);const c=m0?m0[0]:m1?m1[0]:'';const m=c?(m0?[[0,c.length]]:[[w.length-c.length,w.length]]):[];
  return{m,note:c?`Two sounds sit together here: ${[...c].join(' and ')}. Say both, and write both.`:'Say every sound.',alts:c?[c[0]===c[1]?c[0]:(m0?c.slice(0,1):c.slice(-1)),c.slice(m0?1:0,m0?undefined:-1)]:null}},
 [['Why is frog harder than fog?','It has two consonants together, f and r',['It has more vowels','It ends in g'],'In frog, f and r sit together. Say both sounds so you write both letters.'],['How many sounds are in jump?','4: j, u, m, p',['3','2'],'Listen carefully at the end: m and p are both there.']]);
S['ff, ll, ss, zz, ck']=SP(1,['In short words, after a short vowel, f, l, s and z at the end are doubled.',b('bell: b, e, ll. The l is doubled.',tiles('bell',[[2,4]]))],
 w=>{const c=['ff','ll','ss','zz','ck'].find(x=>w.endsWith(x));return c==='ck'?{m:endMk(w,'ck'),note:'After a short vowel, the k sound at the end is spelt ck.',alts:['k','c']}:{m:endMk(w,c),note:`After a short vowel, a short word ending in ${FLOSS[c]} doubles it: ${c}.`,alts:[FLOSS[c]]}},
 [['Why does bell end in ll?','After a short vowel, f, l, s and z are doubled at the end',['Because it is a sound word','Because b is first'],'Short vowel, then f, l, s or z at the end: double it. bell, kiss, off, buzz.'],['Which word follows the doubling rule?','hill',['hil','hilll'],'hill: short i, then ll.']]);
S['ay, ou, ie, ea, oy, ir, ue, ew, aw, wh']=SP(1,['Some sounds have more than one spelling. Where the sound sits helps you choose.',b('play: the ay sound comes at the end, so it is spelt ay.',tiles('play',[[2,4]]))],
 w=>{const f=first(w,Object.keys(PH5)),d=PH5[f.c];return{m:f.m,note:d[0],alts:d[1]}},
 [['Why is day spelt with ay, not ai?','The ay sound is at the end of the word',['It is a short word','ai is never used'],'ay comes at the end of a word (day, play). ai sits in the middle (rain).'],['Which word spells the oy sound at the end?','boy',['boi','bou'],'At the end of a word, the oy sound is spelt oy.']]);
S['Magic e: make, like, home']=SP(1,['A magic e at the end jumps over one letter and makes the vowel say its name.',b('cak… add e: cake. The a now says ay.',tiles('cake',[[1,2],[3,4]]))],
 w=>{const m=w.match(/([aeiou])([^aeiou])e$/);if(!m)return{note:'Listen for the long vowel sound.'};const i=w.length-3;return{m:[[i,i+1],[w.length-1,w.length]],note:`The ${m[1]} says its name, ${VN[m[1]]}, because of the e at the end.`,alts:null,
  more:[{text:'Which spelling makes the long sound here?',say:`Which spelling makes the ${VN[m[1]]} sound here?`,html:tiles(w,[[i,i+1],[w.length-1,w.length]],true),tap:(()=>{const op=sh([`${m[1]}-e`,VD[m[1]]]);return{opts:op,ans:op.indexOf(`${m[1]}-e`),no:'Look: the e sits at the end, after one letter.'}})()}]}},
 [['What does the magic e do?','It makes the vowel say its name',['It says e out loud','It makes the word plural'],'In cake, the e is silent, but it makes the a say ay.'],['Which word has a magic e?','bike',['bit','bed'],'bike: i, k, e. The e makes the i say eye.']]);
S['tch, ve, nk, k and y']=SP(1,['Some endings follow a rule. tch after a short vowel. No word ends in v. y says ee at the end.',b('catch: short a, so the ch sound is spelt tch.',tiles('catch',[[2,5]]))],
 w=>{if(/tch/.test(w))return{m:findMk(w,'tch'),note:'After a short vowel, the ch sound is spelt tch.',alts:['ch','sh']};
  if(/ve$/.test(w))return{m:endMk(w,'ve'),note:'No English word ends in v, so we add e: ve.',alts:['v','f']};
  if(/nk/.test(w))return{m:findMk(w,'nk'),note:'The ngk sound at the end is spelt nk.',alts:['ngk','nck']};
  if(/y$/.test(w))return{m:endMk(w,'y'),note:'The ee sound at the end of a longer word is spelt y.',alts:['ee','ey']};
  return{m:findMk(w,'k'),note:'Before i or e, the k sound is spelt k, not c.',alts:['c','ck']}},
 [['Why does have end in e?','No English word ends in v',['The a says ay','It is a long word'],'have, give, live: the e is there because words do not end in v.'],['Why is catch spelt with tch?','It comes after a short vowel',['It is at the start','It is a long word'],'Short vowel then the ch sound: tch, like catch and fetch.']]);
S['Adding s and es']={i:['To make more than one, most words just add s. Words ending in s, x, sh or ch add es.',b('One fox, two foxes: you can hear an extra beat, fox-es.',V.chips(['fox','+','es']))],
 w:it=>{const a=(big(it).match(/One (\w+)/)||[])[1]||'',p=A(it),es=p.endsWith('es')&&/(s|x|sh|ch|z)$/.test(a);return[b(`Look at the end of ${a}.`,tiles(a,[[a.length-(/(sh|ch|ss)$/.test(a)?2:1),a.length]])),
  b(es?`${a} ends in ${a.match(/(sh|ch|ss|s|x|z)$/)[0]}, so we add es. Listen for the extra beat.`:`${a} does not end in s, x, sh or ch, so we just add s.`),rv(`One ${a}, two ${p}.`,V.chips([esc(a),'+',es?'es':'s']))]},
 q:[['Why is it foxes, not foxs?','Words ending in x add es',['Fox is a long word','All animals add es'],'After s, x, sh or ch we add es, and you can hear the extra beat.'],['Which plural just adds s?','cats',['boxes','dishes'],'cat does not end in s, x, sh or ch, so it just adds s.']]};
S['Adding ing, ed, er']=SP(1,['Find the root word, then add the ending. For these words the root does not change.',b('jump + ing = jumping.',V.chips(['jump','+','ing']))],
 w=>{const m=w.match(/^(.*?)(ing|ed|er)$/),r=m[1],s=m[2];return{morph:[r,s],m:endMk(w,s),note:`The root word stays the same. Just add ${s}.`+(s==='ed'?` Here ed sounds like ${EDS(r)}, but we always write ed.`:''),alts:{ing:['in','eng'],ed:['t','d'],er:['a','ur']}[s]}},
 [['Why is helped spelt with ed, not t?','The past ending is always written ed',['Because help ends in p','Because it is a tricky word'],'ed can sound like t, d or id, but we always write ed.'],['What is the root word in jumping?','jump',['ing','jumpi'],'jumping = jump + ing.']]);
S['Adding er and est']=SP(1,['er means more. est means the most. Add them to the root word.',b('tall, taller, tallest.',V.chips(['tall','taller','tallest']))],
 w=>{const m=w.match(/^(.*?)(er|est)$/);return{morph:[m[1],m[2]],m:endMk(w,m[2]),note:`${m[2]} means ${m[2]==='er'?'more':'the most'}. The root word ${m[1]} stays the same.`,alts:m[2]==='er'?['est','a']:['er','ist']}},
 [['What does est mean in tallest?','the most',['more','not'],'tall, taller (more tall), tallest (the most tall).'],['Which is spelt right?','quicker',['quickker','quikker'],'quick + er: the root word does not change.']]);
S['un- words']=SP(1,['un at the front means not, or undo. The root word does not change.',b('un + happy = unhappy: not happy.',V.chips(['un','+','happy']))],
 w=>({morph:['un',w.slice(2)],pre:true,m:[[0,2]],note:`un means not, or undo. Add un to the front of ${w.slice(2)}.`,alts:['on','an']}),
 [['What does un mean in unhappy?','not',['very','again'],'unhappy means not happy.'],['What does unlock mean?','to undo the lock',['to lock again','to lock very tight'],'un can mean undo: unlock, untie, unzip.']]);
S['Compound words']={i:['A compound word is two whole words joined. Spell each part the way you always do.',b('foot + ball = football.',V.chips(['foot','+','ball']))],
 w:it=>{if(it.build){const [a,c]=compOf(it.word);const wrong=a.slice(0,-1)+' + '+a.slice(-1)+c;const op=sh([`${a} + ${c}`,wrong]);return spellWalk(it,{morph:[a,c],comp:true,note:'Spell the first word, then the second. Nothing changes where they join.',
   more:[{text:'Which two words make it?',say:'Which two words join to make it?',tap:{opts:op,ans:op.indexOf(`${a} + ${c}`),no:'Both parts must be real words.'}}]},1)}
  const w=(LN(it).match(/make (\w+)\?/)||[])[1]||big(it);const a=A(it);const [x,y]=a.split(' + ');return[b(`Look for a whole word at the start of ${w}.`,tiles(w,[[0,x.length]])),b(`What is left over? ${y}. Is it a real word?`,tiles(w,[[x.length,w.length]])),rv(`${x} + ${y} = ${w}. Both parts are real words.`,V.chips([x,'+',y]))]},
 q:[['What is a compound word?','Two whole words joined together',['A word with a capital letter','A word that rhymes'],'football = foot + ball. Each part is a real word.'],['Which is a compound word?','rainbow',['rabbit','robin'],'rain + bow. Both parts are real words.']]};
S['Days of the week']=SP(1,['Every day of the week starts with a capital letter and ends in day.',b('Monday: Mon, then day.',tiles('Monday',[[0,1],[3,6]]))],
 w=>{const d=DAYS[w];return{m:mk(d[0]),note:`Days have a capital letter. ${d[1]}`,alts:d[2]}},
 [['Why does Monday start with a capital M?','Days of the week are names',['It is a long word','It is the first day'],'Days of the week are names, so they always have a capital letter.'],['What do all the days end with?','day',['week','dy'],'Monday, Tuesday… Sunday: they all end in day.']]);
S['Year 1 tricky words']=SP(1,['Most of a tricky word sounds out. One part is tricky: learn that part.',b('said: s, then ai says eh, then d. ai is the tricky bit.',tiles('said',[[1,3]]))],trickInfo,
 [['How should you learn a tricky word like said?','Sound out the easy parts and remember the tricky bit',['Guess','Learn only the first letter'],'In said, s and d are easy. The tricky bit is ai, which says eh.'],['In was, what is tricky?','The a says o and the s says z',['The w','Nothing'],'w-a-s: the a says o and the s says z.']]);
S['dge and ge']=SP(2,['The j sound at the end: dge after a short vowel, ge after a long vowel or a consonant.',b('badge: short a, so dge. page: long a, so ge.',V.chips(['ba<b>dge</b>','pa<b>ge</b>']))],
 w=>w.endsWith('dge')?{m:endMk(w,'dge'),note:`After a short vowel, the j sound at the end is spelt dge.`,alts:['ge','j']}:{m:endMk(w,'ge'),note:`After a long vowel or a consonant, the j sound at the end is spelt ge.`,alts:['dge','j']},
 [['Why is it badge, not bage?','After a short vowel, the j sound is spelt dge',['Because b is first','Because it is a long word'],'Short a, then dge: badge, edge, bridge.'],['Why is huge spelt with ge?','The u says its long name, so ge',['Because it is big','Because of the h'],'After a long vowel or a consonant, we use ge: huge, page, large.']]);
S['Soft c: ice, city']=SP(2,['c usually says k, but before e, i or y it says s.',b('city: c before i says s.',tiles('city',[[0,2]]))],
 w=>{const i=w.search(/c[eiy]/),n=w[i+1];return{m:[[i,i+2]],note:`The c comes before ${n}, so it says s.`,alts:['s'+n,'k'+n]}},
 [['Why does the c in city say s?','It comes before i',['It is at the start','It is a capital'],'c before e, i or y says s: city, ice, fancy.'],['Which c says k?','cat',['cell','city'],'In cat, the c comes before a, so it says k.']]);
S['kn, gn and wr']=SP(2,['Some old words keep a silent letter at the start.',b('knee: the k is silent. kn says n.',tiles('knee',[[0,2]]))],
 w=>{const c=w.slice(0,2);return{m:[[0,2]],note:{kn:'The k is silent: kn says n.',gn:'The g is silent: gn says n.',wr:'The w is silent: wr says r.'}[c],alts:[c[1],c==='wr'?'rr':'nn']}},
 [['Why is there a k in knee?','It is a silent letter, from long ago',['It says k loudly','It is a mistake'],'Long ago people said the k. Now it is silent, but we still write it.'],['Which word has a silent w?','write',['wet','web'],'In write, wr says r.']]);
S['After w: want, word, war']=SP(2,['After w, some vowels change their sound.',b('want: after w, the a says o.',tiles('want',[[1,2]]))],
 w=>{if(/wor/.test(w))return{m:findMk(w,'or'),note:'After w, the er sound is spelt or.',alts:['er','ur']};if(/war/.test(w))return{m:findMk(w,'ar'),note:'After w, the or sound is spelt ar.',alts:['or','aw']};
  const i=w.search(/(w|qu)a/);const j=i+(w[i]==='q'?2:1);return{m:[[j,j+1]],note:`After ${w[i]==='q'?'qu':'w'}, the o sound is spelt a.`,alts:['o','u']}},
 [['In want, what does the a say?','o',['ay','ar'],'After w, the a often says o: want, watch, swan.'],['Why is word spelt with or?','After w, the er sound is spelt or',['Because it rhymes with door','Because it is short'],'word, work, worm, world: after w, er is spelt or.']]);
S['mother, key, ball, treasure']=SP(2,['Some sounds have a surprising spelling.',b('mother: the o says u.',tiles('mother',[[1,2]]))],
 w=>{if(/ey$/.test(w))return{m:endMk(w,'ey'),note:'The ee sound at the end is spelt ey.',alts:['y','ee']};
  if(/(treasure|usual|television)/.test(w)){const i=w.search(/s(ure|ual|ion)/);return{m:[[i,i+1]],note:'Here the s says zh.',alts:['z','j']}}
  if(/^(all|ball|call|walk|talk|always)$/.test(w)){const i=w.indexOf('al');return{m:[[i,i+2]],note:'Before l, the a says or: al.',alts:['or','aw']}}
  return{m:findMk(w,'o'),note:'The o says u here.',alts:['u','a']}},
 [['In key, how is the ee sound spelt?','ey',['ee','y'],'key, donkey, monkey: the ee sound at the end is spelt ey.'],['In ball and walk, what does the a say?','or',['a','ay'],'Before l, a often says or: all, ball, walk, talk.']]);
S['le, el, al, il']=SP(2,['The ul sound at the end has four spellings. le is the most common.',b('table, camel, metal, pencil.',V.chips(['tab<b>le</b>','cam<b>el</b>','met<b>al</b>','penc<b>il</b>']))],
 w=>{const c=w.slice(-2),dbl=w.length>3&&w[w.length-3]===w[w.length-4];const n={le:'The ul sound at the end is most often spelt le.'+(dbl?` The short vowel before it means a double letter: ${w.slice(-4,-2)}.`:''),el:'After m, n, r, s, v or w, the ul sound is often spelt el.',al:'This word ends in al. Learn it.',il:'Only a few words end in il. This is one of them.'}[c];
  return{m:endMk(w,c),note:n,alts:['le','el','al','il'].filter(x=>x!==c)}},
 [['Which is the most common way to spell the ul sound at the end?','le',['il','al'],'Most words use le: table, apple, little.'],['Why is it camel, not camle?','After m, the ul sound is often spelt el',['Camels are animals','It is a short word'],'After m, n, r, s, v or w we often use el: camel, tunnel, travel.']]);
S['Words with ies']={i:['If a word ends in a consonant and y, change the y to i, then add es.',b('baby → babies.',V.chips(['bab<b>y</b>','→','bab<b>ies</b>']))],
 w:it=>{const a=(big(it).match(/One (\w+)/)||[])[1]||'',p=A(it);return[b(`${a} ends in ${a.slice(-2,-1)} then y: a consonant then y.`,tiles(a,[[a.length-1,a.length]])),b('So change the y to i, then add es.',V.chips([esc(a.slice(0,-1))+'<b>i</b>','+','es'])),rv(`One ${a}, two ${p}.`)]},
 q:[['Why is it babies, not babys?','A consonant then y: change y to i and add es',['Babies are small','All words add ies'],'baby ends in b then y, so y becomes i, then es.'],['Which plural is right?','ponies',['ponys','poneys'],'pony: n then y, so change the y to i and add es.']]};
S['Changing words: hiking, hopped']={i:['When we add an ending, the root word sometimes changes. Three rules: drop the e, double the last letter, or change y to i.',b('hike → hiking (drop e). hop → hopped (double p). cry → cried (y to i).',V.chips(['hik<s>e</s>ing','ho<b>pp</b>ed','cr<b>i</b>ed']))],
 w:it=>{const r=big(it).split('→')[0].trim(),a=A(it);let rule,how;
  if(/e$/.test(r)){rule='drop';how=a.endsWith('y')?`${r} ends in e. The ending y works like a vowel, so drop the e.`:`${r} ends in e. The ending starts with a vowel, so drop the e.`}
  else if(/[^aeiou]y$/.test(r)&&a.startsWith(r.slice(0,-1)+'i')){rule='y';how=`${r} ends in a consonant and y. Change the y to i.`}
  else{rule='dbl';how=`${r} has a short vowel and ends in one consonant. Double the last letter: ${r.slice(-1)}${r.slice(-1)}.`}
  const root=rule==='drop'?r.slice(0,-1):rule==='y'?r.slice(0,-1)+'i':r+r.slice(-1);
  return[b(`Look at the end of ${r}.`,tiles(r,[[r.length-1,r.length]])),b(how),rv(`${root} + ${a.slice(root.length)} = ${a}.`,V.chips([esc(root),'+',esc(a.slice(root.length))]))]},
 q:[['Why does hop become hopping?','Short vowel and one consonant at the end: double it',['Drop the e','Change y to i'],'hop has a short o, so the p doubles: hopping. Otherwise it would read hoping.'],['Why does bake become baking?','Drop the e before an ending that starts with a vowel',['Double the k','Change y to i'],'bake ends in e, and ing starts with a vowel, so the e goes.'],['Why does carry become carried?','Consonant then y: change the y to i',['Double the r','Drop the e'],'carry ends in r then y, so y becomes i before ed.']]};
S['ment, ness, ful, less, ly']=SP(2,['These endings go straight onto the root word. Remember: ful has only one l.',b('care + ful = careful.',V.chips(['care','+','ful']))],
 w=>{const s=['ment','ness','ful','less','ly'].find(x=>w.endsWith(x));const r=w.slice(0,-s.length);return{morph:[r,s],m:endMk(w,s),note:`${SUFF5[s]} The root word ${r} stays the same.`,alts:{ment:['mint','mant'],ness:['nes','nis'],ful:['full','fool'],less:['les','lis'],ly:['lee','ley']}[s]}},
 [['How many l\'s are in the ending of careful?','One: ful',['Two: full','None'],'The word full has two l\'s, but the ending ful has only one.'],['What does less mean in hopeless?','without',['more','very'],'hopeless means without hope.']]);
S["Contractions: can't, don't"]={i:['A contraction squashes two words together. The apostrophe sits where letters were taken out.',b("do not → don't. The o in not is gone, and the apostrophe takes its place.",V.chips(['do not','→',"don<b>'</b>t"]))],
 w:it=>{const full=big(it).split('=')[0].trim(),a=A(it);const f=full.replace(/ /g,''),s=a.replace("'",'');let i=0;while(i<s.length&&f[i]===s[i])i++;let j=0;while(j<s.length-i&&f[f.length-1-j]===s[s.length-1-j])j++;const gone=f.slice(i,f.length-j);
  return[b(`Push the two words together: ${full} → ${f}.`),b(`Take out the letters we don't say: ${gone}.`,q(esc(f.slice(0,i))+`<s>${esc(gone)}</s>`+esc(f.slice(f.length-j)))),rv(`Put the apostrophe where ${gone} was: ${a}.`,q(esc(a)))]},
 q:[["In don't, why is the apostrophe between n and t?",'It shows where the o of not was',['It goes at the end of words','It means more than one'],"do not → don't: the apostrophe replaces the missing o."],["What does can't stand for?",'cannot',['can it','can to'],"can't is short for cannot. The apostrophe replaces n and o."]]};
S['tion']=SP(2,['The shun sound at the end of a word is usually spelt tion.',b('station: sta-tion.',tiles('station',[[3,7]]))],
 w=>({m:endMk(w,'tion'),note:'The shun sound at the end is spelt tion.',alts:['shun','sion']}),
 [['How is the shun sound at the end of station spelt?','tion',['shun','son'],'tion says shun: station, action, motion.'],['Which word is spelt right?','motion',['moshun','motian'],'mo-tion: tion says shun.']]);
S['Homophones']={i:['Homophones sound the same but have different spellings and meanings. Use the sentence to choose.',b('I can see the sea. see is looking. sea is salty water.',V.chips(['see 👀','sea 🌊']))],w:homWalk,
 q:[['What is a homophone?','A word that sounds the same as another but means something different',['A word that rhymes','A very long word'],'see and sea sound the same, but mean different things.'],['How do you choose the right homophone?','Think about what the sentence means',['Pick the shorter one','Pick the first one'],'The meaning of the sentence tells you which spelling to use.']]};
S['Year 2 tricky words']=SP(2,['Year 2 tricky words: sound out what you can, then learn the tricky bit.',b('could: c, then oul says the short oo, then d. The l is silent.',tiles('could',[[1,4]]))],trickInfo,
 [['In could, would and should, which letter is silent?','l',['d','c'],'oul says the short oo, and the l is silent.'],['Why is find spelt with just i?','Before nd, the i says its name',['It is a mistake','Because of the f'],'Before nd and ld, the i often says eye: find, kind, child.']]);
for(const nm of ['Year 3 and 4 words: accident to February','Year 3 and 4 words: forward to occasion','Year 3 and 4 words: occasionally to women'])
 S[nm]=SP(3,['To learn a long word: say it in beats, spot the tricky part, then write it.',b('accident: ac-ci-dent. The tricky part is the double c.',tiles('accident',[[1,3]]))],trickInfo,
 [['What is the best way to learn a long tricky word?','Break it into beats and learn the tricky part',['Copy it once','Guess it each time'],'Say it in syllables, find the tricky part, then practise it.'],['In separate, which letter is often wrong?','The a in the middle: sep-a-rate',['The s','The t'],'Remember: there is a rat in separate.']]);
const PRE3E={in:'Before most letters, not is in.',im:'Before m or p, use im.',il:'Before l, use il.',ir:'Before r, use ir.'};
S['Prefixes: dis, mis, in, im, il, ir, re, sub']={y:3,i:['A prefix goes on the front of a word and changes its meaning. The root word does not change.',b('dis + appear = disappear.',V.chips(['dis','+','appear']))],
 w:it=>{const w=(LN(it).match(/word (\w+)\?/)||[])[1]||'',p=A(it),r=w.slice(p.length);return[b(`Find the root word inside ${w}: ${r}.`,tiles(w,[[p.length,w.length]])),b(`What goes on the front? It means ${UNO[p]}.${PRE3E[p]?' '+PRE3E[p]:''}`),rv(`${p} + ${r} = ${w}.`,tiles(w,[[0,p.length]]))]},
 q:[['Why does misspell have a double s?','mis ends in s and spell starts with s, and nothing changes',['It is a mistake','Double letters look nice'],'mis + spell: the prefix and the root both keep their letters.'],['Why is it illegal, not inlegal?','Before l, the not prefix is il',['It sounds ill','Legal starts with i'],'il goes before l, im before m or p, ir before r.']]};
const SUFN={famous:'fame loses its e, then add ous.',nervous:'nerve loses its e, then add ous.',dangerous:'danger + ous.',enormous:'There is no root word, but the us sound at the end is still spelt ous.',information:'inform + ation.',preparation:'prepare loses its e, then add ation.',sadly:'sad + ly.',happily:'happy: change the y to i, then add ly.',gently:'gentle: the le changes to ly.',musician:'music + ian. cian is for a person who does a job.',magician:'magic + ian. cian is for a person who does a job.',television:'televise becomes television: sion says zhun.',division:'divide becomes division: sion says zhun.',permission:'permit becomes permission: ssion says shun.',treasure:'The zhuh sound at the end is spelt sure.',adventure:'The chuh sound at the end is spelt ture.',picture:'The chuh sound at the end is spelt ture.',measure:'The zhuh sound at the end is spelt sure.'};
S['Endings: ous, ation, ly, cian, sion, ture, sure']={i:['Endings have spelling rules. Find the root word, then think about the ending.',b('magic + ian = magician. cian is for a person who does a job.',V.chips(['magic','+','ian']))],
 w:it=>{const a=A(it),e=(a.match(/(ous|ation|ly|cian|ssion|sion|ture|sure)$/)||['',''])[0];return[b(`Listen to the end of the word: ${e}.`,tiles(a,endMk(a,e),true)),b(SUFN[a]||`The ending is spelt ${e}.`),rv(`So it is ${a}.`,tiles(a,endMk(a,e)))]},
 q:[['Why is musician spelt with cian, not tion?','It is a person, and the root music ends in c',['It is a job in a shop','Because of the m'],'cian is used for people: musician, magician, electrician.'],['How do you add ly to happy?','Change the y to i: happily',['Just add ly: happyly','Drop the y: haply'],'happy ends in a consonant and y, so y becomes i.']]};
S['Year 3 homophones']={i:['Homophones sound the same. The meaning of the sentence tells you the spelling.',b('Put on the brake to stop. Do not break the cup.',V.chips(['brake 🚲','break 💥']))],w:homWalk,
 q:[['How do you choose between piece and peace?','Think about the meaning: a part, or calm',['Pick the shorter one','They mean the same'],'piece is a part of something. peace is calm, with no fighting.'],['Which sentence is right?','I have seen that film.',['I have scene that film.','I have sean that film.'],'seen comes from see. A scene is a place where something happens.']]};
S['Not words: in, il, im, ir']={i:['To make a word mean not, add a prefix. Look at the first letter of the root word to choose.',b('possible → impossible. legal → illegal. regular → irregular.',V.chips(['<b>im</b>possible','<b>il</b>legal','<b>ir</b>regular']))],
 w:it=>{const w=(LN(it).match(/not (\w+)\?/)||[])[1]||'',a=A(it),p=a.slice(0,2);const why={il:`${w} starts with l, so we use il.`,im:`${w} starts with ${w[0]}, so we use im.`,ir:`${w} starts with r, so we use ir.`,in:`${w} starts with ${w[0]}. That is not l, m, p or r, so we use in.`}[p];
  return[b(`Look at the first letter of ${w}.`,tiles(w,[[0,1]])),b(why),rv(`${p} + ${w} = ${a}.`,tiles(a,[[0,2]]))]},
 q:[['Why is it impossible, not inpossible?','Before p, the prefix is im',['It sounds nicer','Possible starts with i'],'im goes before m or p.'],['Why does irregular have a double r?','ir + regular: the prefix ends in r and the root starts with r',['It is a mistake','All long words have double r'],'Nothing is dropped, so both r\'s stay.']]};
const PRE2=[['sub','way'],['sub','marine'],['sub','heading'],['inter','national'],['inter','city'],['inter','act'],['super','market'],['super','star'],['super','hero'],['anti','septic'],['anti','clockwise'],['auto','biography'],['auto','graph']];
S['Prefixes: sub, inter, super, anti, auto']={i:['A prefix has a meaning. sub means under, inter means between, super means above, anti means against, auto means self.',b('sub + marine = submarine: a boat that goes under the sea.',V.chips(['sub','+','marine']))],
 w:it=>{if(it.build){const pr=PRE2.find(x=>x[0]+x[1]===it.word)||['',it.word];return spellWalk(it,{morph:pr,pre:true,m:[[0,pr[0].length]],note:`${pr[0]} means ${UNO[pr[0]]}. Add it to the front; the root word does not change.`},4)}
  const w=(LN(it).match(/part of (\w+) is/)||[])[1]||'',p=A(it),r=w.slice(p.length);return[b(`Find the root word at the end of ${w}: ${r}.`,tiles(w,[[p.length,w.length]])),b('The part added to the front is the prefix.',tiles(w,[[0,p.length]])),rv(`${p} is the prefix. It means ${UNO[p]}.`)]},
 q:[['What does inter mean in international?','between',['under','against'],'international means between nations.'],['What does auto mean in autograph?','self',['car','above'],'An autograph is your name written by yourself.']]};
S['ch, gue, que and sc words']=SP(4,['Some spellings came from other languages. ch can say sh (French) or k (Greek). sc can say s.',b('chef: ch says sh. chorus: ch says k.',V.chips(['<b>ch</b>ef','<b>ch</b>orus']))],
 w=>{const g=CHN.find(x=>x[0].includes(w))||[[],'ch',''];return{m:g[1]==='gue'||g[1]==='que'?endMk(w,g[1]):findMk(w,g[1]),note:g[2]}},
 [['Why does ch say sh in chef?','The word came from French',['It is a mistake','Because it is short'],'French words like chef, machine and parachute use ch for sh.'],['What does sc say in science?','s',['sk','sh'],'In science and scene, sc says s.']]);
S['ei, eigh and ey words']=SP(4,['The ay sound can be spelt ei, eigh or ey.',b('vein, eight, they.',V.chips(['v<b>ei</b>n','<b>eigh</b>t','th<b>ey</b>']))],
 w=>{const f=first(w,['eigh','ei','ey']);return{m:f.m,note:`The ay sound here is spelt ${f.c}.`+(w==='reign'?' The g is silent too.':'')}},
 [['Which spelling of the ay sound is in eight?','eigh',['ai','ay'],'eight, weigh, sleigh: the ay sound is spelt eigh.'],['Which word uses ey for the ay sound?','grey',['gray','grai'],'In British English it is grey, with ey.']]);
S['Apostrophes with plurals']={i:['To show something belongs to more than one, write the plural first. If it ends in s, just add an apostrophe.',b("one girl's coat. Two girls' coats. The children's toys.",V.chips(["girl<b>'s</b>","girls<b>'</b>","children<b>'s</b>"]))],
 w:it=>{const a=A(it),own=a.split(' ')[1]||'',pl=own.replace(/'s?$/,''),ends=own.endsWith("s'");return[b(`Who do they belong to? Write the plural first: ${pl}.`,tiles(pl)),
  b(ends?`${pl} already ends in s, so just add an apostrophe after the s.`:`${pl} does not end in s, so add an apostrophe and s.`),rv(`${a}.`,q(esc(a)))]},
 q:[["Why is it the girls' coats, not the girl's coats?",'More than one girl, and girls ends in s',['There is one girl','Coats is plural'],"girl's is one girl. girls' is more than one girl."],["Why is it the children's toys?",'children does not end in s, so add apostrophe s',['There is one child','It is a mistake'],"children is already plural without s, so we add 's."]]};
S['Year 4 homophones']={i:['Homophones sound the same. Check the meaning: is it a doing word or a thing?',b('affect is a verb (to change). effect is a noun (the result).',V.chips(['affect','effect']))],w:homWalk,
 q:[["Who's or whose: which means who is?","who's",['whose','whos'],"The apostrophe in who's shows the missing i of is."],['Which is a noun: affect or effect?','effect',['affect','both'],'An effect is a result. To affect is to change something.']]};
const ANTR={observant:'observe → observation, so ant.',hesitant:'hesitate → hesitation, so ant.',tolerant:'tolerate → toleration, so ant.',innocent:'innocent goes with innocence, so ent.',decent:'After a c that says s, use ent.',frequent:'After qu, use ent.',confident:'confident goes with confidence, so ent.',obedient:'obedient goes with obedience, so ent.',independent:'independent goes with independence, so ent.',relevant:'relevant goes with relevance, so ant.',elegant:'elegant goes with elegance, so ant.',subsequent:'After qu, use ent.'};
S['ant or ent']={i:['ant or ent? Think of a related word. If there is an ation word, it is usually ant.',b('hesitate → hesitation, so hesitant.',V.chips(['hesit<b>ation</b>','→','hesit<b>ant</b>']))],
 w:it=>{const w=A(it);return[b('Is there a related word you know? It can tell you the ending.'),b(ANTR[w]||'Learn this one.'),rv(`So it is ${w}.`,tiles(w,endMk(w,w.slice(-3))))]},
 q:[['Why is it hesitant, not hesitent?','There is the word hesitation, so ant',['It sounds like ant','All words end in ant'],'An ation word nearby usually means ant.'],['Which spelling is right?','innocent',['innocant','innosent'],'innocence has ence, so innocent has ent.']]};
const ABLR={adorable:'adore is a word: drop the e, then add able.',reliable:'rely is a word: change y to i, then add able.',comfortable:'comfort is a whole word, so able.',understandable:'understand is a whole word, so able.',possible:'poss is not a word, so ible.',horrible:'horr is not a word, so ible.',terrible:'terr is not a word, so ible.',visible:'vis is not a word, so ible.',incredible:'incred is not a word, so ible.',sensible:'This one breaks the rule: sense is a word, but it takes ible. Learn it.',enjoyable:'enjoy is a whole word, so able.',valuable:'value is a word: drop the e, then add able.',noticeable:'notice is a word. Keep the e so the c still says s, then add able.'};
S['able and ible']={i:['Take off the ending. If a whole word is left, it is usually able. If not, usually ible.',b('enjoy + able = enjoyable. poss + ible: poss is not a word.',V.chips(['enjoy<b>able</b>','poss<b>ible</b>']))],
 w:it=>{const w=A(it),e=w.slice(-4);return[b(`Take off the ending. What is left: ${w.slice(0,-4)}…`,tiles(w,[[0,w.length-4]])),b(ABLR[w]||`So it ends in ${e}.`),rv(`So it is ${w}.`,tiles(w,endMk(w,e)))]},
 q:[['Why is enjoyable spelt with able?','enjoy is a whole word',['It sounds like able','All words use able'],'A whole root word usually takes able.'],['Why does noticeable keep its e?','So the c still says s',['To make it longer','It is a mistake'],'Without the e, the c before a would say k.']]};
S['ie and ei']={i:['i before e, except after c, when the sound is ee.',b('believe (ie). receive: after c, so ei.',V.chips(['bel<b>ie</b>ve','re<b>cei</b>ve']))],
 w:it=>{const w=A(it),afterC=/cei/.test(w),exc=['protein','seize'].includes(w);const i=w.search(/ie|ei/);return[b('Find the ee sound. Is there a c just before it?',tiles(w,[[i,i+2]],true)),
  b(exc?`${w} breaks the rule: it has ei with no c. Learn it.`:afterC?'Yes, a c comes just before, so it is ei.':'No c before it, so it is i before e: ie.'),rv(`So it is ${w}.`,tiles(w,[[i,i+2]]))]},
 q:[['Why is it receive, not recieve?','After c, the ee sound is spelt ei',['Because of the v','It is a mistake'],'i before e, except after c: receive, ceiling.'],['Which word breaks the rule?','protein',['field','ceiling'],'protein has ei with no c before it.']]};
const OUGHS={or:'or, like in ought',uff:'uff, like in tough',off:'off, like in cough',oh:'oh, like in dough',oo:'oo, like in through',uh:'uh, like in thorough',ow:'ow, like in plough'};
S['ough words']=SP(5,['ough can make at least seven different sounds. Learn words in families.',b('bought, thought, fought: here ough says or.',V.chips(['b<b>ough</b>t','th<b>ough</b>t','f<b>ough</b>t']))],
 w=>({m:findMk(w,'ough'),note:`Here ough says ${OUGHS[OUGH[w]]||'its own sound'}.`}),
 [['What does ough say in tough?','uff',['or','oh'],'rough, tough, enough: ough says uff.'],['Which word has ough saying or?','bought',['dough','plough'],'bought, thought, ought: ough says or.']]);
S['Silent letters']=SP(5,['Some letters are written but not said. Many are left over from how words were said long ago.',b('lamb: the b is silent.',tiles('lamb',[[3,4]]))],
 w=>{const d=SIL[w];return d?{m:mk(d[0]),note:d[1]}:{note:'Listen and look: one letter is silent.'}},
 [['Which letter is silent in knight?','k (and the gh)',['n','t'],'kn says n, and igh says eye.'],['Why does doubt have a b?','It came from an old Latin word with b',['It says b','It is a mistake'],'doubt comes from the Latin word dubitare. Writers added the b to match it, but it was never said.']]);
S['Adding endings to fer words']={i:['Say the word. If fer is still the stressed part, double the r. If the stress moves, keep one r.',b('re-FER-ring: double r. REF-er-ence: one r.',V.chips(['refe<b>rr</b>ing','refe<b>r</b>ence']))],
 w:it=>{const [r,e]=big(it).split('+').map(x=>x.trim()),a=A(it),dbl=/rr/.test(a);return[b(`Say ${a} out loud. Which part is strong?`),b(dbl?`The fer stays strong, so double the r.`:`The strong part moves off fer, so keep one r.`),rv(`${r} + ${e} = ${a}.`,tiles(a,dbl?findMk(a,'rr'):findMk(a,'r',a.indexOf('fer'))))]},
 q:[['Why is it preferring with double r?','The fer is still stressed',['Because of ing','All fer words double'],'pre-FER-ring: the stress stays on fer, so double the r.'],['Why is it reference with one r?','The stress moves to the start: REF-er-ence',['It is a noun','It is short'],'When the stress moves off fer, keep one r.']]};
for(const nm of ['Year 5 and 6 word list 1','Year 5 and 6 word list 2','Year 5 and 6 word list 3','Tricky Year 6 spellings'])
 S[nm]=SP(5,['Learn statutory words by breaking them into syllables and spotting the trap.',b('embarrass: em-bar-rass. Double r AND double s.',tiles('embarrass',[[3,5],[7,9]]))],trickInfo,
 [['A helpful way to learn necessary?','One collar (c) and two sleeves (s)',['Two c and one s','Just learn the first half'],'necessary: one c, double s.'],['Why is it definite, not definate?','It has finite inside it',['It sounds like ate','It is a mistake'],'de-finite: think of finite.']]);
S['Year 5 and 6 homophones']={i:['Some homophones are a noun and a verb. advice is the noun, advise is the verb.',b('Take my advice. I advise you to rest.',V.chips(['advi<b>c</b>e (noun)','advi<b>s</b>e (verb)']))],w:homWalk,
 q:[['Which is the verb: advice or advise?','advise',['advice','both'],'I advise you (verb). Good advice (noun).'],['Read the poem aloud or allowed?','aloud',['allowed','alowed'],'aloud means out loud. allowed means let.']]};
const ANCR={appearance:'appear has no ant word, so learn it: appear + ance.',tolerance:'tolerant has ant, so tolerance has ance.',assistance:'assistant has ant, so assistance has ance.',hesitancy:'hesitant has ant, so hesitancy has ancy.',expectancy:'expectant has ant, so expectancy has ancy.',innocence:'innocent has ent, so innocence has ence.',confidence:'confident has ent, so confidence has ence.',obedience:'obedient has ent, so obedience has ence.',frequency:'frequent has ent, so frequency has ency.',emergency:'emergent has ent, so emergency has ency.',independence:'independent has ent, so independence has ence.',substance:'No ant word helps here. Learn it: sub-stance.',urgency:'urgent has ent, so urgency has ency.'};
S['ance, ancy, ence and ency']={i:['Look for a related word ending in ant or ent. It tells you the ending.',b('confident → confidence. hesitant → hesitancy.',V.chips(['confid<b>ent</b> → confid<b>ence</b>','hesit<b>ant</b> → hesit<b>ancy</b>']))],
 w:it=>{const w=A(it),e=(w.match(/(ancy|ency|ance|ence)$/)||[''])[0];return[b('Is there a related word that ends in ant or ent?'),b(ANCR[w]||`The ending is ${e}.`),rv(`So it is ${w}.`,tiles(w,endMk(w,e)))]},
 q:[['Why is it confidence, not confidance?','confident ends in ent',['It sounds like dance','All words use ence'],'ent words become ence or ency.'],['Which matches hesitant?','hesitancy',['hesitency','hesitence'],'ant words become ance or ancy.']]};
const TPL={child:'child adds ren: children.',mouse:'mouse changes inside: mice.',tooth:'oo changes to ee: teeth.',foot:'oo changes to ee: feet.',goose:'oo changes to ee: geese.',woman:'a changes to e: women.',wolf:'f changes to ves: wolves.',knife:'fe changes to ves: knives.',leaf:'f changes to ves: leaves.',potato:'Ends in o: add es.',tomato:'Ends in o: add es.',half:'f changes to ves: halves.',loaf:'f changes to ves: loaves.',crisis:'is changes to es: crises.'};
S['Tricky plurals']={i:['Some plurals do not just add s. Some change inside, some change f to ves, some add es after o.',b('mouse → mice. leaf → leaves. potato → potatoes.',V.chips(['mice','leaves','potatoes']))],
 w:it=>{const w=big(it),a=A(it);return[b(`Does ${w} just add s? Say ${w}${/s$/.test(w)?'es':'s'} out loud. It sounds wrong.`),b(TPL[w]||'This plural changes. Learn it.'),rv(`One ${w}, two ${a}.`)]},
 q:[['What is the plural of leaf?','leaves',['leafs','leafes'],'Many words ending in f change to ves.'],['Why is it potatoes, not potatos?','Many words ending in o add es',['Potatoes are vegetables','It is a mistake'],'potato → potatoes, tomato → tomatoes.']]};
const ROOTX={tele:'television, telephone',graph:'paragraph, photograph',bio:'biography, biology',aqua:'aquarium, aquatic',micro:'microphone, microscope',phone:'telephone, headphones',port:'export, portable',manu:'manual, manufacture',dict:'dictionary, predict',vis:'vision, invisible',aud:'audience, audio',geo:'geography, geology',chron:'chronological, chronicle'};
S['Word roots from Greek and Latin']={i:['A root is a word part from Greek or Latin. Knowing it helps you spell and understand many words.',b('tele means far: a telescope sees far away.',V.chips(['<b>tele</b>scope','<b>tele</b>vision','<b>tele</b>phone']))],
 w:it=>{const m=LN(it).match(/root (\w+) is in (\w+)/)||[],r=m[1]||'',w=m[2]||'',a=A(it);return[b(`Think of other words with ${r}: ${ROOTX[r]||w}.`),b(`What do they all share? Think about ${w}.`),rv(`${r} means ${a}.`)]},
 q:[['What does aqua mean in aquarium?','water',['fish','glass'],'aqua is Latin for water.'],['How do roots help with spelling?','The root is spelt the same in every word it is in',['They make words shorter','They do not help'],'tele is always t-e-l-e: telescope, television.']]};
const HYM={'re-sign':'sign again',resign:'leave a job','re-form':'form again',reform:'change to make better','re-sort':'sort again',resort:'a holiday place','re-mark':'mark again',remark:'say something','re-press':'press again',repress:'hold back','re-lay':'lay again',relay:'pass on','re-enter':'enter again',reenter:'enter again','co-own':'own together',coown:'own together','re-collect':'collect again',recollect:'remember','re-treat':'treat again',retreat:'move back','re-present':'present again',represent:'stand for','re-fuse':'fuse again',refuse:'say no'};
S['Hyphens after co- and re-']={i:['A hyphen after re or co can change the meaning, or stop two vowels bumping together.',b('re-cover the sofa (cover again). recover from a cold (get better).',V.chips(['re-cover','recover']))],
 w:it=>{const a=A(it),o=others(it).filter(x=>!/ /.test(x)).find(x=>x.replace(/[- ]/g,'')===a.replace(/[- ]/g,''))||others(it)[0];const vowel=/^(re-e|co-o)/.test(a);return[
  b(vowel?`${a}: without the hyphen, two vowels would bump together.`:`${a} means ${HYM[a]||'something different'}. ${o} means ${HYM[o.replace(' ','-')]||HYM[o]||'something else'}.`),b('Which meaning fits the sentence?',q(esc(big(it)))),rv(`${strip(it.right)} So it is ${a}.`)]},
 q:[['Why is re-enter spelt with a hyphen?','It stops two e\'s bumping together',['It means enter badly','All re words have one'],'re + enter would put two e\'s side by side.'],['What does re-sign mean?','sign again',['leave a job','write in pencil'],'re-sign is sign again. resign means leave a job.']]};
S['cious and tious']=SP(5,['The shus sound at the end is spelt cious or tious. Look at the root word.',b('space → spacious (ce, so cious). caution → cautious (tion, so tious).',V.chips(['spa<b>cious</b>','cau<b>tious</b>']))],
 w=>{const e=w.endsWith('tious')?'tious':'cious';return{m:endMk(w,w.endsWith('scious')?'scious':e),note:CIOUS[w]||`It ends in ${e}.`}},
 [['Why is it gracious, with cious?','The root grace ends in ce',['It sounds like shus','It is a long word'],'A root ending in ce gives cious: grace, gracious.'],['Why is it cautious, with tious?','The root caution has tion',['It is a feeling','Because of the au'],'A root with tion gives tious: caution, cautious.']]);
S['cial and tial']=SP(5,['cial or tial? Look at the letter before the shul sound. A vowel: usually cial. A consonant: usually tial.',b('offi + cial (vowel i). par + tial (consonant r).',V.chips(['offi<b>cial</b>','par<b>tial</b>']))],
 w=>{const e=w.endsWith('tial')?'tial':'cial',p=w[w.length-5],vow=/[aeiou]/.test(p);return{m:endMk(w,e),note:w==='initial'?'initial breaks the rule: a vowel comes before, but it is tial. Learn it.':`The letter before is ${p}, ${vow?'a vowel, so cial':'a consonant, so tial'}.`}},
 [['Why is special spelt with cial?','A vowel, e, comes just before the ending',['It is a feeling','Because of sp'],'After a vowel we usually write cial.'],['Which word breaks the cial and tial rule?','initial',['partial','social'],'initial has a vowel before tial, so it breaks the rule.']]);
reg('f-sp',S);

/* ---------- sentences and grammar (f-sn): the rule applied to THIS sentence ---------- */
const G={};
const sent=it=>{const s=(it.seq||[]).join(' ').replace(/ ([.?!,])/g,'$1');return s};
const wordsOf=it=>(it.seq||[]).filter(x=>!/^[.?!,]$/.test(x));
const tapOf=(say,right,wrong,no)=>{const op=sh([right,...wrong.filter((x,i,a)=>x!==right&&a.indexOf(x)===i)].slice(0,3));return{text:say,say,tap:{opts:op.map(esc),ans:op.indexOf(right),no:no||'Not that one. Look again.'}}};
const buildWalk=(it,extra)=>{const ws=wordsOf(it),s=sent(it);return[
 b(`Say the sentence out loud. Count the words: ${ws.length}.`,V.emo('⬜',ws.length,{size:34}),{say:`Say it out loud: ${s} That is ${ws.length} words.`}),
 tapOf('Which word comes first? It has the capital letter.',ws[0],ws.slice(1)),
 ...(extra||[]),
 b('Now put the words in order, one at a time. The full stop goes at the very end.',V.chips(it.seq.map(esc))),
 rv(`${s}`,q(esc(s)))]};
G['Build a short sentence']={i:['A sentence is a group of words that makes sense. It starts with a capital letter and ends with a full stop.',b('I can hop. Three words, then a full stop.',V.chips(['I','can','hop','.']))],w:it=>buildWalk(it),
 q:[['What goes at the end of a sentence?','A full stop',['A capital letter','A comma'],'A sentence ends with a full stop, like this.'],['How does a sentence start?','With a capital letter',['With a full stop','With a small letter'],'The first word gets a capital letter.']]};
G['Build a sentence about a picture']={i:['Look at the picture. Say the sentence first, then build it word by word.',b('The unicorn can fly. Say it, then build it.',V.chips(['The','unicorn','can','fly','.']))],w:it=>buildWalk(it),
 q:[['What should you do before you build a sentence?','Say it out loud first',['Pick any word','Start with the full stop'],'Saying it first helps you hear the order of the words.'],['Which word gets a capital letter?','The first word',['The last word','Every word'],'Only the first word (and names, and I) get a capital letter.']]};
G['Build a longer sentence with because']={i:['because joins two parts: what happened, and why it happened.',b('I wore my hat because it was sunny.',V.chips(['I wore my hat','<b>because</b>','it was sunny']))],
 w:it=>{const s=sent(it),[p1,p2]=s.replace(/\.$/,'').split(' because ');return buildWalk(it,[b(`What happened? ${p1}. Why? ${p2}.`,V.chips([esc(p1),'<b>because</b>',esc(p2)])),tapOf('Which word joins the two parts?','because',['but','or','and'],'Which word gives a reason?')])},
 q:[['What does because tell you?','Why something happened',['When it happened','Where it happened'],'because gives a reason.'],['Which sentence uses because correctly?','I had a nap because I was tired.',['I had a nap because.','Because I nap tired was.'],'The part after because gives the reason.']]};
G['Describing words']={i:['Describing words (adjectives) tell you what something is like. They go before the thing they describe.',b('a big pink cake: big and pink describe the cake.',V.chips(['a','<b>big</b>','<b>pink</b>','cake']))],
 w:it=>{const ws=it.seq,n=ws[ws.length-1],adj=ws.slice(1,-1);return[b(`What is the thing? ${n}. That goes last.`),tapOf('Which word is the thing?',n,adj.concat(ws[0])),b(`The describing words, ${adj.join(' and ')}, go before ${n}.`,V.chips(ws.map((x,i)=>i>0&&i<ws.length-1?`<b>${esc(x)}</b>`:esc(x)))),rv(`${ws.join(' ')}`,q(esc(ws.join(' '))))]},
 q:[['Where do describing words go?','Before the thing they describe',['After the full stop','At the very end'],'a fluffy white bunny: fluffy and white come before bunny.'],['Which word is a describing word?','sparkly',['unicorn','the'],'sparkly tells you what something is like.']]};
G['Capital letter and full stop']={i:['Every sentence needs two things: a capital letter at the start and a full stop at the end.',b('The sun is hot. Capital T at the start, full stop at the end.',q('<b>T</b>he sun is hot<b>.</b>'))],
 w:it=>{const r=A(it);return[b('Check two things: the start and the end.'),b(`The first letter must be a capital: ${r[0]}, not ${r[0].toLowerCase()}.`,q(`<b>${esc(r[0])}</b>${esc(r.slice(1))}`)),b('The end needs a full stop.',q(`${esc(r.slice(0,-1))}<b>.</b>`)),rv(r,q(esc(r)))]},
 q:[['Why is "the sun is hot." wrong?','It needs a capital T at the start',['It needs a comma','It is too short'],'Every sentence starts with a capital letter.'],['What is missing from "My hat is red"?','A full stop',['A capital letter','A question mark'],'It has a capital, but no full stop at the end.']]};
G['Capitals for names and I']={i:['Capital letters go at the start of a sentence, on names of people and places, on days and months, and on the word I.',b('On Monday I saw Ben in London.',q('<b>O</b>n <b>M</b>onday <b>I</b> saw <b>B</b>en in <b>L</b>ondon.'))],
 w:it=>{const r=A(it),ws=r.replace(/[.?!,]/g,'').split(' ');const names=ws.slice(1).filter(x=>/^[A-Z]/.test(x)&&x!=='I');const hasI=ws.includes('I');return[b('Look for three things: the first word, names, and the word I.'),
  b(`First word: ${ws[0]}. Names: ${names.join(', ')||'none'}.${hasI?' And the word I.':''}`,q(r.split(' ').map(x=>/^[A-Z]/.test(x)?`<b>${esc(x)}</b>`:esc(x)).join(' '))),rv(r)]},
 q:[['Why does Paris have a capital P?','It is the name of a place',['It is a long word','It is at the end'],'Names of people and places always have capital letters.'],['Which needs a capital letter?','the word I',['the word cat','the word and'],'I is always a capital letter.']]};
const PUNC={'.':'full stop','?':'question mark','!':'exclamation mark'};
G['Full stop, question mark, exclamation mark']={i:['A question asks something: ?. An exclamation shows surprise or strong feeling: !. Telling sentences end with a full stop.',b('Can you swim? What a big cake! I like apples.',V.chips(['?','!','.']))],
 w:it=>{const s=big(it).replace('…','').trim(),a=it.ans;const w0=s.split(' ')[0];const why=a==='?'?(/^(who|what|where|when|why|how|which|whose)$/i.test(w0)?`It asks something. It starts with ${w0}, a question word.`:`It asks something. It starts with ${w0}, so it is a question.`):a==='!'?`It starts with ${s.split(' ').slice(0,2).join(' ')}: it shows surprise or strong feeling.`:'It just tells you something. It is not asking, and it is not surprised.';
  return[b('Read it. Is it asking, telling, or showing surprise?',q(esc(s)+' …')),b(why),rv(`${s}${a} It needs ${an(PUNC[a])} ${PUNC[a]}.`,q(esc(s)+`<b>${a}</b>`))]},
 q:[['Why does "Where is my hat" need a question mark?','It is asking something',['It is short','It is about a hat'],'Where starts a question, so it ends with a question mark.'],['Which ends with an exclamation mark?','What a lovely day',['I had a picnic','Can you swim'],'What a… shows strong feeling.']]};
G['Join with and']={i:['To join two sentences with and: take away the full stop in the middle and put and there.',b('I have a cat. I have a dog. → I have a cat and a dog.',V.chips(['I have a cat','<b>and</b>','a dog']))],
 w:it=>{const l=LN(it).replace(' Which joins them with and?',''),i=l.indexOf('. ')+1,s1=l.slice(0,i),s2=l.slice(i+1),r=A(it);const nw=x=>x.split(/\s+/).filter(Boolean).length,short=nw(r)<nw(s1)+nw(s2)+1;return[b('Two sentences.',V.chips([esc(s1),esc(s2)])),
  b('Take away the full stop in the middle and put and there.'),...(short?[b('Words that are the same in both sentences only need to be said once.')]:[b('The second part keeps its capital letter only if it starts with a name or I.')]),rv(r,q(hl(r,' and ')))]},
 q:[['What happens to the full stop in the middle when you join with and?','It goes, and and takes its place',['It stays','It moves to the start'],'There is only one full stop, at the very end.'],['Which is right?','We ran and jumped.',['We ran. and jumped.','We ran and. jumped'],'One sentence, one full stop at the end.']]};
const MEANJ={because:'gives a reason',or:'gives a choice',but:'shows a difference or a surprise',when:'tells you the time it happens',if:'means it only happens if something else does',that:'joins on what someone knows, says or thinks',before:'tells you it happens earlier',after:'tells you it happens later',while:'means at the same time',so:'tells you what happened as a result',
 Next:'tells you the next step',although:'means even though',Therefore:'means because of that',However:'shows a surprise or a change of direction','As a result':'tells you what happened because of it','In contrast':'shows a difference',Eventually:'means in the end, after a long time',Afterwards:'means later',Instead:'means in place of that',Otherwise:'means if not',Nevertheless:'means even though that happened',Meanwhile:'means at the same time, somewhere else','Even so':'means even though that is true',Then:'tells you what happened next',Firstly:'starts a list of points'};
const joinWalk=it=>{const a=A(it),o=others(it);return[b('Read the sentence with each word in the gap.',q(esc(big(it)))),b(a==='that'&&/\bso \w+ …/.test(big(it))?'so … that: that tells you what happened because of it. That fits here.':`${a} ${MEANJ[a]||''}. That fits here.`),b(o.map(x=>`${x} ${MEANJ[x]||MEANJ[x.toLowerCase()]||'does not fit'}`).join('. ')+'. Those do not make sense here.'),rv(strip(it.right),q(hl(strip(it.right),a)))]};
G['Joining words: but, or, because, when']={i:['Joining words link ideas. because gives a reason, but shows a difference, or gives a choice, when tells you the time.',b('I wore my coat because it was cold.',q('I wore my coat <b>because</b> it was cold.'))],w:joinWalk,
 q:[['Which word gives a choice?','or',['because','when'],'Milk or juice? or gives a choice.'],['Which word gives a reason?','because',['or','but'],'I wore my coat because it was cold.']]};
G['Joining words: if and that']={i:['if means it only happens when something else does. that joins on what someone knows, says or thinks.',b('You can play if you finish. I know that you are kind.',V.chips(['<b>if</b>: only when','<b>that</b>: what someone knows']))],w:joinWalk,
 q:[['Which word fits: Wear a coat ___ it is cold.','if',['that','but'],'You only wear it when it is cold: if.'],['Which word fits: I hope ___ you feel better.','that',['if','or'],'that joins on what you hope.']]};
G['Time and cause words: before, after, while, so']={i:['before and after tell you the order. while means at the same time. so tells you what happened as a result.',b('I was tired, so I had a nap.',q('I was tired, <b>so</b> I had a nap.'))],w:joinWalk,
 q:[['Which word means at the same time?','while',['so','before'],'Dad read while I played: both at once.'],['Which word tells you a result?','so',['while','after'],'It was sunny, so we went to the beach.']]};
G['Linking ideas across paragraphs']={i:['Linking adverbials join ideas: however shows a change, as a result shows a result, meanwhile means at the same time.',b('It was raining. However, we went out.',q('It was raining. <b>However</b>, we went out.'))],w:joinWalk,
 q:[['Which shows a contrast?','However',['As a result','Firstly'],'However signals a change of direction.'],['Which shows a result?','As a result',['Meanwhile','In contrast'],'She trained hard. As a result, she won.']]};
const IRR={go:'went',see:'saw',make:'made',swim:'swam',sing:'sang',have:'had',eat:'ate',write:'wrote',ride:'rode'};
G['Past tense']={i:['Time words like yesterday tell you it already happened. Then the verb must be in the past.',b('Yesterday I walked. walk + ed. Some verbs change: go → went.',V.chips(['walk → walk<b>ed</b>','go → <b>went</b>']))],
 w:it=>{const s=big(it),a=A(it),base=others(it).sort((x,y)=>x.length-y.length)[0]||'';const tc=(s.match(/^(Yesterday|Last \w+|This morning|On \w+)/)||[s.split(' ').slice(0,2).join(' ')])[0];
  const reg0=a===base+'ed'||a===base+'d'||a===base.slice(0,-1)+'ied';return[b(`Find the time clue: ${tc}. It already happened.`,q(hl(s,tc))),b(`So the verb ${base} must go into the past.`+(reg0?(a.endsWith('ied')?` ${base} ends in y, so change y to i and add ed: ${a}.`:` Add ed: ${a}.`):` ${base} is irregular: it changes to ${a}.`)),rv(strip(it.right),q(hl(strip(it.right),a)))]},
 q:[['Why is "Yesterday I goed" wrong?','go is irregular: the past is went',['It should be go','Yesterday needs a capital'],'Some verbs change instead of adding ed: go → went.'],['Which word tells you it is in the past?','Yesterday',['I','park'],'Yesterday is a time clue for the past.']]};
G['Is running, was running']={i:['is and are say it is happening now. was and were say it was happening before. Then add ing.',b('Look! The baby is sleeping. Last night it was raining.',V.chips(['<b>is</b> sleeping (now)','<b>was</b> raining (before)']))],
 w:it=>{const s=big(it),a=A(it),aux=a.split(' ')[0],now=/^(am|is|are)$/.test(aux);const tc=s.split(/[,!]/)[0];const subj=s.split('…')[0].replace(tc,'').replace(/^[,!]\s*/,'').trim();
  const who=/^(I)$/.test(subj)?'I goes with am':/^(we|they|you)$/i.test(subj)?`${subj} takes ${now?'are':'were'}`:/[^su]s$/.test(subj.split(' ').pop())?`${subj}: more than one, so ${now?'are':'were'}`:`${subj}: just one, so ${now?'is':'was'}`;
  return[b(`Time clue: ${tc}. ${now?'It is happening now.':'It was happening before.'}`,q(hl(s,tc))),b(`Who is doing it? ${who}.`),rv(strip(it.right),q(hl(strip(it.right),a)))]},
 q:[['Which shows it is happening right now?','is singing',['was singing','sang'],'is plus ing: happening now.'],['Yesterday, they ___ playing. Which fits?','were',['are','is'],'Yesterday means the past, and they takes were.']]};
G['Commas in a list']={i:['Put a comma between things in a list. Use and before the last thing, with no comma before and.',b('I like red, pink and purple.',q('I like red<b>,</b> pink <b>and</b> purple.'))],
 w:it=>{const r=A(it),n=(r.match(/,/g)||[]).length+2;return[b('Find the list in the sentence.'),b(`There are ${n} things in the list. Put a comma between them, and use and before the last one.`),rv(r,q(esc(r).replace(/,/g,'<b>,</b>').replace(' and ',' <b>and</b> ')))]},
 q:[['Is there a comma before and in a list?','No, and does the job',['Yes, always','Only in long lists'],'red, pink and purple: no comma before and.'],['How many commas in: eggs, milk and flour?','1',['2','3'],'Three things: one comma, then and.']]};
G["Whose is it? (the cat's bowl)"]={i:["To show something belongs to someone, add an apostrophe and s to the owner.",b("The bowl belongs to the cat: the cat's bowl.",q("the cat<b>'s</b> bowl"))],
 w:it=>{const r=A(it),i=r.indexOf("'s"),own=r.slice(0,i),th=r.slice(i+3);return[b(`What is it? ${th}. Who does it belong to? ${own}.`),b(`Write the owner, then an apostrophe and s, then the thing.`,V.chips([esc(own),"<b>'s</b>",esc(th)])),rv(r,q(esc(r)))]},
 q:[["What does the apostrophe in the dog's ball show?",'The ball belongs to the dog',['There are lots of dogs','A letter is missing'],"dog's = belonging to the dog."],["Which is right?","Mum's car",['Mums car',"Mum,s car"],"Apostrophe and s shows the car belongs to Mum."]]};
const WCT={noun:(a,s)=>`Which word names a person, place or thing? Try the in front: the ${a}. That works.`,verb:(a,s)=>`Which word is the doing word? Ask what happened: ${a}.`,adjective:(a,s)=>`Which word describes a noun? Ask what is it like: ${a}.`,adverb:(a,s)=>`Which word tells you how it was done? ${a}${/ly$/.test(a)?', ending in ly':''}.`,pronoun:(a,s)=>`Which word stands in for a noun? ${a}.`,preposition:(a,s)=>`Which word tells you where or when? ${a}.`};
G['Nouns, verbs, adjectives, adverbs']={i:['A noun names a thing. A verb is a doing word. An adjective describes a noun. An adverb tells you how something is done.',b('The fluffy cat slept soundly.',V.table([['fluffy','adjective'],['cat','noun'],['slept','verb'],['soundly','adverb']]))],
 w:it=>{const cls=big(it).replace('Find the ',''),s=before(LN(it),' Which'),a=A(it);return[b(`Read the sentence. We need the ${cls}.`,q(esc(s))),b(WCT[cls](a,s)),rv(`${a} is the ${cls}.`,q(hl(s,a)))]},
 q:[['Which word is a verb in "The dog barked"?','barked',['dog','The'],'barked is what the dog did.'],['What does an adverb tell you?','How something is done',['What a thing is called','Who is doing it'],'quickly, softly, happily: how.']]};
G['Word classes']={i:['Every word has a job. Nouns name, verbs do, adjectives describe nouns, adverbs describe verbs, pronouns replace nouns, prepositions show where or when.',b('She ran quickly under the bridge.',V.table([['She','pronoun'],['ran','verb'],['quickly','adverb'],['under','preposition']]))],
 w:it=>{const m=LN(it).match(/In "(.*)", what kind of word is (\w+)\?/)||[],s=m[1]||'',w=m[2]||'',a=A(it);return[b(`Look at how ${w} is used.`,q(hl(s,w))),b(WCT[a]?WCT[a](w,s):''),rv(`${w} is ${an(a)} ${a}.`)]},
 q:[['What is a pronoun?','A word that stands in for a noun',['A describing word','A doing word'],'she, they, it: pronouns replace nouns.'],['In "The cat hid under the bed", what is under?','a preposition',['a verb','a noun'],'under tells you where.']]};
const STYPE={question:'It ends with a question mark and asks something.',command:'It tells you to do something. It starts with a bossy verb.',exclamation:'It starts with What or How and ends with an exclamation mark.',statement:'It tells you something and ends with a full stop.'};
G['Statement, question, command or exclamation']={i:['Four kinds of sentence. A statement tells. A question asks. A command tells you to do something. An exclamation starts with What or How and shows feeling.',b('Shut the door. That starts with a bossy verb: a command.',q('<b>Shut</b> the door.'))],
 w:it=>{const s=big(it),a=A(it);return[b('Look at the start and the end of the sentence.',q(esc(s))),b(STYPE[a]),rv(`It's ${an(a)} ${a}.`)]},
 q:[['What kind of sentence is "Brush your teeth."?','command',['question','statement'],'It starts with a bossy verb, brush.'],['What kind of sentence is "What a tall tree!"?','exclamation',['question','command'],'It starts with What a and ends with !.']]};
const speechWalk=it=>{const r=A(it),m=r.match(/"([^"]+)"/)||['',''];const said=m[1].replace(/[,.!?]$/,''),end=m[1].slice(-1);return[b('Which words are actually said out loud?',q(hl(r,m[1]))),b(`${said} is what is said. Speech marks go round it, and the ${end===','?'comma':PUNC[end]||'mark'} at the end goes inside the speech marks.`),rv(r,q(esc(r).replace(/"/g,'<b>"</b>')))]};
G['Speech marks']={i:['Speech marks go round the words someone says. The punctuation at the end of those words goes inside.',b('"Come here," said Mum.',q('<b>"</b>Come here,<b>"</b> said Mum.'))],w:speechWalk,
 q:[['What goes inside the speech marks?','The words that are said, and their punctuation',['The name of the speaker','Only the first word'],'"Come here," said Mum: Come here and the comma go inside.'],['Where does the question mark go in: "Can I play?" asked Ben.','Inside the speech marks',['After asked','After Ben'],'The question mark belongs to the spoken words.']]};
G['Punctuating speech']={i:['Spoken words go inside speech marks. Their end punctuation goes inside too. Use a comma between the speech and the speaker.',b('Tom shouted, "Look out!"',q('Tom shouted<b>,</b> <b>"</b>Look out!<b>"</b>'))],w:speechWalk,
 q:[['In "We won," said the team, why is there a comma, not a full stop?','The sentence carries on after the speech',['Commas look nicer','It is a question'],'The sentence is not finished: said the team comes next.'],['Which is right?','The teacher said, "Sit down."',['The teacher said "Sit down".','The teacher said, Sit down."'],'Comma before the speech, and the full stop inside.']]};
const paraSent=it=>{const m=[...String(it.scene||'').matchAll(/<span>\d+\. (.*?)<\/span>/g)].map(x=>x[1]);return m};
G['New paragraph']={i:['Start a new paragraph when the time, the place, or the topic changes.',b('The next morning, the pony had escaped! The next morning is a time change.',q('<b>The next morning</b>, the pony had escaped!'))],
 w:it=>{const ss=paraSent(it),k=+it.ans,s=ss[k-1]||'';const tw=s.match(/^(The next \w+|That night|At last|Three weeks later|When [^,]+|After school|On the moon|One winter|Meanwhile[^,]*|The next day)/);
  return[b('Read each sentence. Look for a change of time, place or topic.'),b(tw?`Sentence ${k} starts with ${tw[0]}: the time or place changes.`:`Sentence ${k} starts a new topic: ${s}`,q(esc(s))),rv(`Start at sentence ${k}.`)]},
 q:[['When do you start a new paragraph?','When the time, place or topic changes',['After every sentence','When the page is full'],'A paragraph holds one idea, time or place.'],['Which words often start a new paragraph?','The next morning',['and','because'],'A time change like The next morning starts a new paragraph.']]};
const ANS={hour:'The h is silent, so it starts with the vowel sound ow.','honest girl':'The h is silent, so it starts with a vowel sound.',unicorn:'It starts with a you sound. That is not a vowel sound.',uniform:'It starts with a you sound. That is not a vowel sound.','useful tool':'It starts with a you sound. That is not a vowel sound.'};
G['a or an']={i:['Use an before a vowel SOUND. Use a before other sounds. Listen, don\'t just look.',b('an apple, an hour (silent h). a unicorn (it starts with a you sound).',V.chips(['<b>an</b> apple','<b>an</b> hour','<b>a</b> unicorn']))],
 w:it=>{const w=big(it).replace('…','').trim(),a=it.ans;return[b(`Say ${w}. What sound does it start with?`),b(ANS[w]||(a==='an'?`It starts with a vowel sound, ${w[0]}.`:`It starts with ${w[0]}, which is not a vowel sound.`)),rv(`${a} ${w}.`,q(`<b>${a}</b> ${esc(w)}`))]},
 q:[['Why is it an hour?','The h is silent, so it starts with a vowel sound',['Hour starts with h','It is a time word'],'We go by the sound, not the letter.'],['Why is it a unicorn, not an unicorn?','unicorn starts with a you sound',['It is a magic animal','It starts with u'],'u here says you, which is not a vowel sound.']]};
G['Has and have (present perfect)']={i:['has goes with one person or thing (he, she, it, Mum). have goes with I, you, we and they.',b('She has finished. They have finished.',V.chips(['she <b>has</b>','they <b>have</b>']))],
 w:it=>{const s=big(it),subj=s.split('…')[0].trim(),a=A(it),aux=a.split(' ')[0];return[b(`Who is doing it? ${subj}.`,q(hl(s,subj))),b(aux==='has'?`${subj} is one person or thing, so has.`:`${subj} goes with have.`),...(a.includes(' ')?[b(`Then the right verb form: ${a.split(' ').slice(1).join(' ')}.`)]:[]),rv(strip(it.right),q(hl(strip(it.right),a)))]},
 q:[['Which goes with I?','have',['has','haves'],'I have, you have, we have, they have.'],['Which is right?','He has eaten.',['He have eaten.','He has ate.'],'One person: has. And eaten, not ate, goes after has.']]};
G['Headings']={i:['A heading tells you what the writing is all about. Read it, then ask: what is every sentence about?',b('Lions live in Africa. They hunt in groups. Heading: Lions.',q('<b>Lions</b>'))],
 w:it=>{const a=A(it),o=others(it);return[b('Read it. What is it mostly about?',q(esc(strip(it.scene)))),b(`The other headings, ${o.join(' and ')}, are not what this writing is about.`),rv(`The best heading is ${a}.`)]},
 q:[['What does a heading do?','Tells you what the writing is about',['Lists the hard words','Says who wrote it'],'A heading sums up the topic.'],['Why is "My holiday" a bad heading for writing about lions?','It is not about lions',['It is too short','It has a capital'],'A heading must match the writing.']]};
const FAK=f=>/^(Later|After|Before|Early|Once|All of a sudden|During)/.test(f)?'when':/^(In |Under|Across)/.test(f)?'where':'how';
G['Fronted adverbials']={i:['A fronted adverbial comes at the start of a sentence and tells you when, where or how. Put a comma after it.',b('Before breakfast, I fed the ponies.',q('<b>Before breakfast</b>, I fed the ponies.'))],
 w:it=>{const s=it.big==='Where does the comma go?'||big(it)==='Where does the comma go?'?A(it):big(it);const f=s.split(', ')[0],m=s.slice(f.length+2).replace(/\.$/,'');return[b(`Find the main part that makes sense on its own: ${m}.`),b(`The words at the front, ${f}, tell you ${FAK(f)}. That is the fronted adverbial, and a comma goes after it.`),rv(big(it)==='Where does the comma go?'?s:`${f} is the fronted adverbial.`,q(`<b>${esc(f)}</b>, ${esc(m)}.`))]},
 q:[['Where does the comma go with a fronted adverbial?','Straight after the fronted adverbial',['At the end','Before the first word'],'Before breakfast, I fed the ponies.'],['What does "Under the bridge" tell you?','where',['when','who'],'It tells you the place.']]};
G['Expanded noun phrases']={i:['An expanded noun phrase adds detail: adjectives before the noun and extra information after it.',b('the fluffy dog with a red collar',q('the <b>fluffy</b> dog <b>with a red collar</b>'))],
 w:it=>{const n=big(it),a=A(it),noun=n.split(' ').pop(),ws=a.split(' '),i=ws.indexOf(noun),bf=ws.slice(1,i),af=ws.slice(i+1);return[b(`The noun is ${noun}.`),b(`Before it: ${bf.join(' ')||'nothing'}. After it: ${af.join(' ')||'nothing'}.`,q(ws.map((x,j)=>j===i?esc(x):`<b>${esc(x)}</b>`).join(' '))),rv(a)]},
 q:[['What makes a noun phrase expanded?','Extra detail before and after the noun',['It is in capitals','It has a full stop'],'the old wooden ship with torn sails.'],['Which is an expanded noun phrase?','a tall stone castle on the hill',['a castle','castle on'],'It adds adjectives and detail.']]};
const diffW=(r,w)=>{const A0=r.split(' '),B0=w.split(' ');let i=0;while(i<A0.length&&A0[i]===B0[i])i++;let j=0;while(j<A0.length-i&&A0[A0.length-1-j]===B0[B0.length-1-j])j++;const c=x=>x.replace(/[.,!?]+$/,'');return[c(A0.slice(i,A0.length-j).join(' ')),c(B0.slice(i,B0.length-j).join(' '))]};
G['Standard English']={i:['Standard English is the way we write formally. We were (not we was). I did (not I done). I saw (not I seen).',b('We were late. Not: we was late.',V.chips(['we <b>were</b>','<s>we was</s>']))],
 w:it=>{const r=A(it),w=others(it)[0]||'';const [x,y]=diffW(r,w);return[b('Read both. Find the words that are different.',V.table([[esc(r)],[esc(w)]])),b(`In Standard English we write ${x}, not ${y}.`),rv(r)]},
 q:[['Which is Standard English?','I did it.',['I done it.','I does it.'],'did is the past of do. done needs have: I have done it.'],['Which is Standard English?','They were playing.',['They was playing.','They be playing.'],'They goes with were.']]};
G['Pronouns to avoid repeating']={i:['Instead of saying a name again, use a pronoun: he, she, it, they, his, her, its, their.',b('Tom fed Tom\'s puppy → Tom fed his puppy.',V.chips(["<s>Tom's</s>",'→','<b>his</b>']))],
 w:it=>{const w=big(it),r=A(it),[x,y]=diffW(r,w);return[b(`${y} repeats words we have already used. That sounds clunky.`,q(hl(w,y))),b(`Swap it for a pronoun: ${x}.`),rv(r,q(hl(r,x)))]},
 q:[['Why use a pronoun?','So we do not repeat the same noun',['To make it longer','To add a capital letter'],'Lily said she liked horses sounds better than Lily said Lily liked horses.'],['Which pronoun replaces "the dog\'s"?','its',['it\'s','their'],'its means belonging to it, with no apostrophe.']]};
const DETR=(a,nx)=>({an:`${nx} starts with a vowel sound, so an.`,a:`${nx} starts with a consonant sound, so a.`,this:'One thing, close by: this.',This:'One thing, close by: this.',These:'More than one thing, close by: these.',Those:'More than one thing, further away: those.',some:'We cannot count water one by one, so some.',three:'More than one: a number tells you how many.',two:'More than one: a number tells you how many.'}[a]||'');
G['Determiners']={i:['A determiner comes before a noun: a, an, the, this, these, those, some, or a number.',b('an owl, those cats, some water.',V.chips(['<b>an</b> owl','<b>those</b> cats','<b>some</b> water']))],
 w:it=>{const s=big(it),a=A(it),nx=(s.split('…')[1]||'').trim().split(' ')[0].replace(/[.!?,;:]/g,'');return[b(`Look at the noun after the gap: ${nx}.`,q(esc(s))),b(DETR(a,nx)),rv(strip(it.right),q(hl(strip(it.right),a)))]},
 q:[['Which goes with eggs: this or these?','these',['this','an'],'eggs is more than one, so these.'],['Why an owl?','owl starts with a vowel sound',['owls are birds','it is short'],'an goes before a vowel sound.']]};
const RELR={who:'a person',which:'a thing',where:'a place',when:'a time',whose:'who something belongs to',that:'a person or a thing'};
G['Relative clauses']={i:['A relative clause adds information about a noun. who for people, which for things, where for places, when for times, whose for belonging.',b('The girl, who won the race, is my cousin.',q('The girl, <b>who</b> won the race, is my cousin.'))],
 w:it=>{const s=big(it),a=A(it),nn=s.split('…')[0].replace(/,\s*$/,'').trim().split(' ').pop();return[b(`What does the clause tell us more about? ${nn}.`,q(esc(s))),b(`It tells us about ${RELR[a]}, so we use ${a}.`),rv(strip(it.right),q(hl(strip(it.right),a)))]},
 q:[['Which relative pronoun is for places?','where',['who','which'],'This is the house where I was born.'],['Which relative pronoun shows belonging?','whose',['who','which'],'The dog, whose tail was wagging.']]};
G['Modal verbs and adverbs of possibility']={i:['Some words show how sure we are. might and perhaps: possible. will, must and definitely: certain.',b('It might snow (possible). It will snow (certain).',V.chips(['might','perhaps','probably','will','definitely']))],
 w:it=>{const s=big(it),a=A(it);const why=/modal verb\?$/.test(s)&&/Which word/.test(s)?`A modal verb goes before another verb: ${a} go, ${a} come.`:/certain/.test(s)&&/most certain/.test(s)?'will definitely is the strongest: certain.':/least certain/.test(s)?'might possibly is the weakest: only possible.':/"It might/.test(s)?'might shows it is possible, not certain.':/"It will/.test(s)?'will shows it is certain.':/high possibility/.test(s)?'probably means very likely, but not certain.':/certain\?/.test(s)?`${a} shows certainty.`:/possible\?/.test(s)?`${a} shows it is only possible.`:'';
  return[b('Put the words on a scale, from possible to certain.',V.chips(['might','may','could','perhaps','probably','will','must','definitely'])),b(why),rv(`So the answer is: ${a.replace(/[.!?]$/,'')}.`)]},
 q:[['Which is more certain: might or will?','will',['might','they are the same'],'will is certain. might is only possible.'],['Which word is a modal verb?','could',['quickly','table'],'could goes before another verb: could run.']]};
G['Parenthesis']={i:['Parenthesis is extra information in a sentence. It goes in brackets, between dashes, or between commas. Take it out and the sentence still works.',b('My uncle (who lives in Spain) is visiting.',q('My uncle <b>(who lives in Spain)</b> is visiting.'))],
 w:it=>{const s=big(it),a=A(it);let ex='';if(s.includes('('))ex=s.match(/\((.*?)\)/)[1];else if(s.includes('–'))ex=(s.match(/– (.*?) –/)||['',''])[1];else ex=(s.match(/, (.*?),/)||['',''])[1];const rest=s.replace(' ('+ex+')','').replace(' – '+ex+' –','').replace(', '+ex+',','');
  return[b(`Find the extra information: ${ex}.`,q(hl(s,ex))),b(`Take it out: ${rest} It still makes sense.`),rv(`It is marked with ${a}.`)]},
 q:[['What is parenthesis?','Extra information you could take out',['The main verb','A question'],'Take it out and the sentence still makes sense.'],['Which marks can show parenthesis?','brackets, dashes or commas',['full stops only','question marks'],'All three can hold extra information.']]};
G['Commas for clarity']={i:['A comma can change the meaning. Read both versions out loud, pausing at the comma.',b("Let's eat, Grandma! (talking to Grandma). Let's eat Grandma! (oh no!)",V.chips(["Let's eat<b>,</b> Grandma!","Let's eat Grandma!"]))],
 w:it=>{const r=A(it),w=others(it)[0]||'';return[b('Read each one out loud, pausing at each comma.',V.table([[esc(r)],[esc(w)]])),b(strip(it.help||'')),rv(r)]},
 q:[['Why put a comma in "Let\'s eat, Grandma!"?','It shows we are talking to Grandma',['It makes it longer','It is a list'],'Without it, it sounds like eating Grandma!'],['Where does the comma go?','After the opening part: After the match, the players rested.',['After the: After the, match','Nowhere'],'The comma comes after the fronted part.']]};
G['Active and passive']={i:['Active: the doer comes first. Passive: the thing the action happens to comes first, then is, was or were, then by.',b('The cat chased the mouse. → The mouse was chased by the cat.',V.chips(['<b>The cat</b> chased the mouse','The mouse was chased <b>by the cat</b>']))],
 w:it=>{const a=A(it);if(/passive version/.test(LN(it))){const m=a.match(/^(.*?) (was|were|is) (.*?) by (.*)\.$/)||[];return[b(`Who does the action? ${m[4]}. What is it done to? ${m[1]}.`),b(`Passive: start with ${m[1]}, then ${m[2]} ${m[3]}, then by ${m[4]}.`),rv(a,q(esc(a)))]}
  const s=before(LN(it).replace(/^Is this sentence active or passive\? /,''),'§');const pas=/ (was|were|is) .* by /.test(s);return[b('What comes first: the doer, or the thing it happens to?',q(esc(s))),b(pas?'The thing it happens to comes first, then is, was or were, and the doer comes after by.':'The doer comes first, then the action.'),rv(`It's ${a}.`)]},
 q:[['In "The cake was eaten by the dog", who did the eating?','the dog',['the cake','nobody'],'In the passive, the doer comes after by.'],['Which is passive?','The window was broken by Tom.',['Tom broke the window.','Tom is breaking it.'],'The window comes first, then was broken, then by Tom.']]};
G['The subjunctive']={i:['The formal subjunctive uses were after if and wish, and the plain verb after words like insist and demand.',b('If I were you… I insist that he leave.',V.chips(['If I <b>were</b>','that he <b>leave</b>']))],
 w:it=>{const r=A(it),w=others(it)[0]||'',[x,y]=diffW(r,w);const why=/were|Were/.test(x)?'After if or wish, the formal subjunctive uses were, even with I, he, she or it.':'After words like insist, demand, suggest, require and vital, the subjunctive uses the plain verb.';return[b(`Spot the difference: ${x} or ${y}.`),b(why),rv(r)]},
 q:[['Which is the formal subjunctive?','If I were you…',['If I was you…','If I am you…'],'The subjunctive uses were after if.'],['Which is right?','I insist that he leave now.',['I insist that he leaves now.','I insist that he left now.'],'After insist, the plain verb: leave.']]};
const FORMW=[['ask for','request'],['get','obtain'],['find out','discover'],['help','assist'],['tell','inform'],['go in','enter'],['need','require'],['buy','purchase'],['enough','sufficient'],['start','commence'],['about','approximately'],['try','attempt'],['say sorry','apologise']];
G['Formal and informal']={i:['Formal words are for letters and reports. Informal words are for chatting with friends. They mean the same thing.',b('buy (informal) = purchase (formal).',V.chips(['buy','=','purchase']))],
 w:it=>{const m=LN(it).match(/the (formal|informal) word for "(.*)"\?/)||[],k=m[1],w=m[2],a=A(it);return[b(`${w} and ${a} mean the same thing.`),b(k==='formal'?`${a} is the formal word: you would use it in a letter to a headteacher.`:`${a} is the everyday word you would say to a friend.`),rv(`The ${k} word for ${w} is ${a}.`)]},
 q:[['Which is more formal?','request',['ask for','grab'],'request is formal. ask for is informal.'],['When should you use formal words?','In a letter to a headteacher',['In a text to a friend','When playing'],'Formal writing suits serious readers.']]};
G['Semicolons, colons and dashes']={i:['A semicolon joins two linked sentences. A colon introduces a list or an explanation. A dash marks a pause.',b('It was raining; we stayed in.',q('It was raining<b>;</b> we stayed in.'))],
 w:it=>{const r=A(it),mk0=r.includes(';')?';':r.includes(':')?':':'–';const why=mk0===';'?(r.split(';').length>2?'Semicolons separate list items that already have commas inside them.':'Both halves are full sentences that are linked, so a semicolon joins them.'):mk0===':'?'The colon comes before a list or an explanation.':'The dash marks a pause between two linked parts.';return[b(`Look at the mark: ${mk0}. What comes before and after it?`,q(esc(r))),b(why),rv(r)]},
 q:[['What does a colon often introduce?','A list or an explanation',['A question','A name'],'We packed: tents, torches and food.'],['Why "It was raining; we stayed in."?','Two full linked sentences are joined',['It is a list','It is a question'],'A comma alone cannot join two full sentences.']]};
G['Hyphens to avoid confusion']={i:['A hyphen joins words that work together, so the meaning is clear.',b('a man-eating shark (a shark that eats people) vs a man eating shark (a man eating a shark!).',V.chips(['man-eating shark','man eating shark']))],
 w:it=>{const m=(LN(it).match(/means "(.*)"\?/)||[])[1]||'',a=A(it),o=others(it)[0]||'';const hy=(a.match(/\S+-\S+(-\S+)?/)||[''])[0];return[b(`Which words work together here? ${hy}.`,q(hl(a,hy))),b(`Without the hyphen, ${o} could mean something different.`),rv(`${a} means ${m}.`)]},
 q:[['What does a hyphen do in a man-eating shark?','Joins man and eating so they describe the shark together',['Shows a pause','Shows a list'],'man-eating describes the shark.'],['What does re-cover the sofa mean?','put a new cover on it',['get better','find it again'],'re-cover means cover again.']]};
G['Synonyms and antonyms']={i:['A synonym means the same. An antonym means the opposite.',b('enormous: synonym huge, antonym tiny.',V.chips(['huge =','enormous','≠ tiny']))],
 w:it=>{const m=LN(it).match(/an? (synonym|antonym) of "(.*)"\?/)||[],k=m[1],w=m[2],a=A(it);return[b(`${an(k)==='an'?'An':'A'} ${k} means ${k==='synonym'?'the same':'the opposite'}.`),b(`Try it: ${w}… ${a}. ${k==='synonym'?'They mean the same.':'They are opposites.'}`),rv(`${a} is ${an(k)} ${k} of ${w}.`)]},
 q:[['What is a synonym of fast?','swift',['slow','tiny'],'swift means fast.'],['What is an antonym of bold?','timid',['brave','loud'],'timid is the opposite of bold.']]};
G['Subject and object']={i:['The subject does the action. The object has the action done to it.',b('The dog (subject) chased (verb) the ball (object).',V.chips(['<b>The dog</b>','chased','the ball']))],
 w:it=>{const m=LN(it).match(/In "(.*)", what is the (subject|object)\?/)||[],s=(m[1]||'').replace(/\.$/,''),k=m[2],a=A(it);let subj,vb,obj;
  if(k==='subject'){subj=a;const rest=s.slice(a.length).trim().split(' ');vb=rest[0];obj=rest.slice(1).join(' ')}else{obj=a;const pre=s.slice(0,s.lastIndexOf(a)).trim().split(' ');vb=pre.pop();subj=pre.join(' ')}
  return[b(`Find the verb: ${vb}.`,q(hl(s+'.',vb))),b(`Who does it? ${subj}: the subject. What is it done to? ${obj}: the object.`),rv(`The ${k} is ${a.replace(/^The /,'the ')}.`)]},
 q:[['In "Ben read the book", what is the object?','the book',['Ben','read'],'The book is what was read.'],['What does the subject do?','The action',['Nothing','It describes'],'The subject is the doer.']]};
const BULR={'Each bullet point starts with a capital letter and ends with a full stop when it is a full sentence.':'Full sentences in bullet points keep their capital letter and full stop.','Bullet points help organise a list clearly.':'Bullets split a list into neat, separate points.','Bullet points must all be in the same style.':'Keep every bullet the same style, so the list is easy to read.','Bullet points are only for stories.':'Bullet points are used in instructions, notes and reports, not just stories, and rarely in stories at all.','You should mix full sentences and single words in one list.':'Mixing styles is confusing. Keep one style in a list.','A colon often comes before a bulleted list.':'A colon introduces the list, like: You will need:','Bullet points make text harder to read.':'Bullets make text easier to scan.','Bullet points are useful in instructions and notes.':'Instructions and notes are perfect for bullets.','Every bullet point must be a whole paragraph.':'Bullets are usually short: a word, a phrase or a sentence.','Bullet points can be words, phrases or sentences, used consistently.':'Any of these work, as long as you keep to one style.','You never need bullet points in non-fiction.':'Non-fiction often uses bullet points.','An ellipsis (…) shows words are missing or a pause.':'Three dots show a pause or missing words.'};
G['Bullet points and ellipsis']={i:['Bullet points organise a list. Keep them in the same style. A colon often introduces them. An ellipsis (…) shows a pause or missing words.',b('You will need: • a pen • a ruler • a rubber',q('You will need<b>:</b><br>• a pen<br>• a ruler<br>• a rubber'))],
 w:it=>{const s=LN(it),a=A(it);return[b('Read the statement carefully.',q(esc(s))),b(BULR[s]||'Think about how bullet points are used.'),rv(`It is ${a}.`)]},
 q:[['Why keep bullet points in one style?','It makes the list easy to read',['It looks longer','It is a law'],'Consistent bullets are clearer.'],['What does an ellipsis show?','A pause or missing words',['A question','The end of a list'],'Three dots: a pause, or words left out.']]};
reg('f-sn',G);

/* ---------- Word Wizards (f-rw) ---------- */
const gs=w=>typeof gsplit==='function'?gsplit(w):[...w];
const RW={};
const pscWalk=it=>{const w=big(it),g=gs(w),a=A(it),alien=it.ans==='alien';return[
 b('Say each sound.',V.chips(g.map(esc)),{say:`Say each sound: ${PHA.from(w,g).filter(Boolean).join(', ')}.`}),
 b(`Now push the sounds together: ${w}.`,q(`<b>${esc(w)}</b>`),{say:`Now push them together. ${PHA.from(w,g).filter(Boolean).join(', ')}. ${w}.`}),
 b(alien?`Is ${w} a word you know? No. It is made up: an alien word.`:`Is ${w} a word you know? Yes! It is a real word.`),
 rv(`${w} is ${alien?'an':'a'} ${a}.`,q(alien?'👽':'🏆'))]};
RW['Real or alien? (Phase 2 and 3 sounds)']={i:['Alien words are made-up words. Read them the same way: say each sound, then blend.',b('v-a-p: vap. Not a word we know, so it is an alien word!',V.chips(['v','a','p']),{say:'⟦v⟧, ⟦a⟧, ⟦p⟧. vap! Not a word we know: an alien word.'})],w:pscWalk,
 q:[['How do you read an alien word?','Say each sound, then blend them',['Guess from the first letter','Skip it'],'Alien words follow the same sound rules as real words.'],['Is shug a real word?','No, it is an alien word',['Yes','It is a tricky word'],'sh-u-g blends to shug, which is not a real word.']]};
RW['Real or alien? (Phase 4 and 5 sounds)']={i:['Longer alien words have blends and special sounds. Find the sounds first, then blend.',b('s-t-r-oa-m. stroam? Not a word: alien!',V.chips(['s','t','r','oa','m']),{say:'⟦s⟧, ⟦t⟧, ⟦r⟧, ⟦oa⟧, ⟦m⟧. stroam! An alien word.'})],w:pscWalk,
 q:[['In "sploid", which letters make one sound?','oi',['sp','ld'],'oi is one sound, like in coin.'],['Why read every sound in a word like blurst?','So you do not miss the blend at the start or end',['Because it is short','So it rhymes'],'b-l-ur-s-t: every sound matters.']]};
const ROOTW={gently:'gentle',happily:'happy',sadly:'sad',quickly:'quick',admiration:'admire',preparation:'prepare',invitation:'invite',information:'inform',nervous:'nerve',famous:'fame',joyous:'joy',poisonous:'poison',dangerous:'danger',electrician:'electric',musician:'music',magician:'magic'};
const partsWalk=pre=>it=>{const w=LN(it).split('.')[0],P=big(it).split('·').map(x=>x.trim()),a=A(it);const root=pre?P[1]:(ROOTW[w]||P[0]);return[
 b(`Split ${w} into parts: ${P.join(' + ')}.`,V.chips([esc(P[0]),'+',esc(P[1])])),
 b(strip(it.help||'')+` The root word is ${root}.`+(pre||root===P[0]?'':root.endsWith('c')&&P[1]==='cian'?` It keeps its c: ${root} + ian.`:/le$/.test(root)?` The le changes to ly.`:/e$/.test(root)?` ${root} drops its e first.`:/y$/.test(root)?` The y changes to i.`:'')),
 rv(`${w} means ${a}.`)]};
RW['Word parts: beginnings (dis, mis, re, sub…)']={i:['A beginning (prefix) changes the meaning of a word. Find the prefix, then the root word.',b('re + heat: re means again. reheat means heat again.',V.chips(['re','+','heat']))],w:partsWalk(true),
 q:[['What does re mean in rewrite?','again',['not','under'],'rewrite means write again.'],['What does sub mean in submarine?','under',['above','again'],'A submarine goes under the sea.']]};
RW['Word parts: endings (ly, ous, cian, ation)']={i:['An ending (suffix) changes a word too. ly means in that way. ous means full of. cian is a person who does it.',b('danger + ous = full of danger.',V.chips(['danger','+','ous']))],w:partsWalk(false),
 q:[['What does ous mean in joyous?','full of',['without','again'],'joyous means full of joy.'],['What does cian tell you in magician?','It is a person who does it',['It is a place','It is in the past'],'A magician is a person who does magic.']]};
reg('f-rw',RW);

/* ---------- Poetry Corner (f-po) ---------- */
const PO={};
const onset=w=>(w.match(/^[^aeiou]*/)||[''])[0];
const rime=w=>w.slice(onset(w).length);
const lastW=l=>strip(l).replace(/[^A-Za-z' -]+$/,'').split(' ').pop().replace(/[^A-Za-z']/g,'');
const RHP=['you|through','i|by','tree|sea','star|are','high|sky','boat|note','way|day','river|ever','men|again','light|night','candlelight|night'];
const rhymes=(x,y)=>{x=x.toLowerCase();y=y.toLowerCase();return x!==y&&(x.slice(-2)===y.slice(-2)||RHP.includes(x+'|'+y)||RHP.includes(y+'|'+x))};
const poemLines=it=>[...String(it.scene||'').matchAll(/<span>(.*?)<\/span>/g)].map(m=>m[1]);
PO['Rhyme time']={i:['Words rhyme when they sound the same at the end. Take off the start and listen to what is left.',b('cat: c… at. hat: h… at. Same ending: they rhyme!',V.chips(['c|<b>at</b>','h|<b>at</b>']),{say:'cat, at. hat, at. They sound the same at the end. They rhyme!'})],
 w:it=>{const w=(big(it).match(/with (\w+)/)||[])[1]||'',a=A(it);return[
  b(`Say ${w}. Take off the start. Listen to the end.`,q(`${esc(onset(w))}|<b>${esc(rime(w))}</b>`),{say:`${w}. Take off the start. What is left?`}),
  b('Now try each word. Which one sounds the same at the end?',V.chips(opts(it).map(x=>`${esc(onset(x))}|<b>${esc(rime(x))}</b>`)),{say:`Try each one: ${opts(it).map(x=>w+', '+x).join('. ')}.`}),
  rv(`${w} and ${a} rhyme!`,V.chips([esc(w),esc(a)]))]},
 q:[['What makes two words rhyme?','They sound the same at the end',['They start with the same letter','They are both long'],'cat and hat both end with at.'],['Which pair rhymes?','moon and spoon',['moon and star','moon and sun'],'moon and spoon both end with oon.']]};
PO['Learn a poem by heart']={i:['To learn a poem by heart, say it out loud lots of times. Rhymes help you remember the missing words.',b('Twinkle, twinkle, little star, how I wonder what you… are! star and are rhyme.',q('Twinkle, twinkle, little <b>star</b>,<br>How I wonder what you <b>are</b>!'))],
 w:it=>{const L=poemLines(it),li=L.findIndex(x=>x.includes('<u>?</u>')),w=A(it);const pr=L.filter((x,i)=>i!==li&&rhymes(lastW(x),w)).map(lastW)[0];return[
  b('Say the poem from the start of the line, out loud.',String(it.scene||'')),
  b(pr?`Listen: the missing word rhymes with ${pr}.`:'Say the whole line. Which word sounds right and makes sense?'),
  rv(`${strip(it.right)} The missing word is ${w}.`,q(hl(strip(it.right),w)))]},
 q:[['What helps you remember the next word in a poem?','The rhyme and the rhythm',['The title','The page number'],'Rhyming words and the beat help your memory.'],['How do people learn poems by heart?','Say them out loud again and again',['Read them once','Only read the title'],'Saying a poem many times fixes it in your memory.']]};
PO['Which line comes next?']={i:['Say the poem in your head from the start. Rhymes and the beat help you find the next line.',b('Humpty Dumpty sat on a wall, Humpty Dumpty had a great… fall. wall and fall rhyme!',q('…sat on a <b>wall</b>,<br>…had a great <b>fall</b>.'))],
 w:it=>{const L=poemLines(it).filter(x=>!x.includes('<u>')),a=A(it);const pr=L.find(x=>rhymes(lastW(x),lastW(a)));return[
  b('Say the poem from the start, in your head.',String(it.scene||'')),
  b(pr?`The next line ends with a word that rhymes with ${lastW(pr)}.`:'Which line sounds like the poem, and keeps the story going?'),
  rv(a,q(esc(a)))]},
 q:[['Why do rhymes help you remember a poem?','The rhyming word is easy to predict',['They make it longer','They change the title'],'When you know the rhyme is coming, the word pops into your head.'],['What should you do first to find the next line?','Say the poem from the start',['Guess','Read the last line only'],'Starting from the beginning keeps the rhythm going.']]};
PO['Poem detective']={i:['Poem detectives look closely: which words rhyme? Which lines come back? Who wrote it?',b('Who has seen the wind? appears at the start of both verses. It comes back, like a chorus.',q('<b>Who has seen the wind?</b> …<br><b>Who has seen the wind?</b> …'))],
 w:it=>{const B=big(it),a=A(it);
  if(B==='Find the rhyme'){const L=poemLines(it);return[b('Look at the last word of each line.',V.chips(L.map(x=>esc(lastW(x))))),b('Which two sound the same at the end?'),rv(`${a} rhyme!`)]}
  if(B==='Which line comes back?')return[b('Look at how each verse starts.'),b(`Both verses start with the same words.`),rv(`${a} It comes back, like a chorus.`)];
  return[b(`Think back: we learned ${B}.`),b('Who wrote it? Poems have the poet\'s name under the title.'),rv(/traditional/i.test(a)?`${B} is ${a}. Nobody knows who first wrote it.`:`${B} is by ${a}.`)]},
 q:[['Where do rhyming words usually sit in a poem?','At the ends of lines',['At the start of lines','In the title'],'Look at the last word of each line.'],['What is a chorus in a poem?','A line or verse that comes back again',['The first word','The poet\'s name'],'Repeated lines make a poem easy to join in with.']]};
reg('f-po',PO);
})();
