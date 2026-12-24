"use strict";
/* ---------- My levels: one ladder that mixes the skills ----------
   His call, 2026-12-24. Words, shoresh and prefixes/endings were three
   ladders, each with its own all-or-nothing test: 23 right out of 24 and he
   took the whole thing again. Now there is one ladder of levels, and a level
   is a mix:
     levels 1-3   the most common 3-letter words (meaning)
     levels 4-6   new words + shoresh
     levels 7-9   new words + prefixes
     levels 10-12 new words + endings
     13 and on    new words + one more shoresh and one more piece each level
   An item is mastered the way it always is on this site - four right in a
   row - and it is the SAME skill the sections use, so practice anywhere
   counts here and the other way round. Nothing he has mastered is asked
   again as new work.
   Passing a level does not wait for every item: at 75% of the level he moves
   up, and whatever he has not mastered goes WITH him into the next level. So
   two boys on the same level can have different things in it.
   After the 3-letter words come the 4-letter ones, then the 2-letter ones,
   then the longer ones. */
const LVX_WORDS=["asherw", "eretzw", "hayahw", "yomw", "bayis", "davar", "isha", "tzivah", "shanah", "eved", "ohel", "ayin", "zos", "kesef", "mayimw", "eleh", "echad", "hinei", "nefesh", "kumw", "tachas", "kodesh", "meah", "yada", "ir", "shemen", "zahav", "atahyou", "rosh", "beinw", "derech", "sadeh", "chatzer", "melech", "bokerw", "shor", "eidah", "regel", "adam", "atah", "basar", "pesach", "erevw", "tovw", "beged", "tzon", "zera", "aniw", "atem", "bakar", "even", "odw", "chutz", "shaar", "meod", "lechem", "orech", "elef", "naar", "meat", "orw", "kolw", "ayil", "eser", "pri", "sheini", "keves", "chodesh", "cherev", "chalav", "amah", "raav", "eisev", "mosw", "osw", "parah", "ruachw", "zavas", "afar", "kaved", "roeh", "terem", "choshechw", "matar", "anan", "ochel", "machar", "malei", "chadash", "maher", "beer", "cheit", "negef", "chitah", "eimek", "tzava", "bni", "veim", "ish", "lamah", "katon", "sus", "kelev", "shemesh", "rov", "ani2", "mateh", "aten", "hu", "hiw", "imcha", "imo", "ito", "imah", "meeis", "elai", "osam", "osah", "dvash", "zecher", "kahal", "lanu", "lachem", "lahem", "mimcha", "shalem", "itcha", "imahm", "hataf", "kerem", "nachash", "iver", "lases", "gamal", "chayim", "acharei", "makomw", "adamah", "nechoshes", "baruch", "shamayimw", "amud", "anochi", "gadol", "saviv", "lemaan", "bris", "olam", "oznei", "laylaw", "gvul", "ulai", "chamor", "oyev", "bechor", "shalom", "tamid", "chazakah", "karov", "bilti", "madua", "reikam", "yachdav", "achiha", "adon", "lifnei", "hayom", "vehayah", "imadi", "imanu", "imachem", "alken", "elecha", "elav", "eleha", "mimeni", "leimor", "vayhiw", "besochw", "vayaasw", "vayarw", "machaneh", "levado", "vayikach", "vayelech", "vayashov", "vayarotz", "vayetzei", "vayiten", "vayavo", "vayalen", "rachok", "yabashahw", "mitoch", "hayeor", "vayakom", "vayisa", "vayeshev", "leechol", "kamohu", "hineni", "reieihu", "naarah", "einai", "yumas", "yeshalem", "vayiven", "mimenu", "kulanu", "aviv", "banos", "avos", "panav", "ishto", "elto", "kol", "al", "lo", "ben", "ki", "kach", "av", "min", "am", "yad", "imif", "zeh", "ad", "ach2", "sham", "im", "o", "etz", "dam", "gam", "shem", "har", "mah", "ken", "na", "hem", "esh", "rav", "lev", "eis", "ra", "ger", "eim", "hen", "mi", "ach", "rak", "koh", "seh", "az", "par", "poh", "bas", "mes", "at", "bo", "bah", "koach", "peh", "liw", "lecha", "low", "lahw", "dag", "melachah", "anachnu", "reishis", "gmalim", "mishpachah", "lefanav", "lefanecha", "gdi", "aleichem", "aleihem", "vayomerw", "vayikraw", "vayishma", "vaydaber", "leolam", "anashim", "vayishlach", "vayimtza", "baavur", "avodah", "vayaamod", "vayisu", "vayachanu", "liros", "lishtos", "lishmor", "einav", "vayitzak", "vayivku", "shneihem", "lezikaron"];   /* 3-letter words first, then 4-letter, then 2-letter, then longer - each group most common in the Chumash first */
const LVX_PRE=["s_vav_hib","s_hey_yed","s_bet","s_lamed","s_mem","s_kaf"];
const LVX_SUF=["af_sy_vav","af_sy_kaf","af_sr_mem","af_sr_nun","af_sy_yud","af_sy_hey","af_sr_vav","af_sr_kaf"];
const LVX_PASS=.75, LVX_Q=12, LVX_CARRY=6;
let LVX=null,lxQ=null,lxIdx=0,lxSel=null,lxShown=false,lxRight=0,lxLevel=0,lxPassed=false;
function lvxBuild(){
  if(LVX)return LVX;
  const wk={};VSETS.forEach(s=>s.words.forEach(w=>{wk[w.k]=w;}));
  const words=LVX_WORDS.filter(k=>wk[k]);
  /* roots that have a real question: a word whose shoresh is not simply
     its own letters */
  const roots=[];SHSETS.forEach(s=>s.roots.forEach(r=>{if(roots.indexOf(r)<0&&lvxRootWords(r).length)roots.push(r);}));
  const afx=id=>AFFIX.filter(a=>a.id===id)[0];
  const pre=LVX_PRE.filter(afx),suf=LVX_SUF.filter(afx);
  const L=[];let wi=0,ri=0,pi=0,si=0;
  const nm=(he,en)=>({he:he,en:en});
  const take=(arr,i,n)=>arr.slice(i,i+n);
  for(let n=1;n<=3;n++){L.push(Object.assign({items:take(words,wi,8).map(k=>"w_"+k)},nm("ווערטער","Words")));wi+=8;}
  for(let n=0;n<3;n++){L.push(Object.assign({items:take(words,wi,6).map(k=>"w_"+k).concat(take(roots,ri,2).map(r=>"r_"+r))},nm("ווערטער און שורש","Words and shoresh")));wi+=6;ri+=2;}
  for(let n=0;n<3;n++){L.push(Object.assign({items:take(words,wi,6).map(k=>"w_"+k).concat(take(pre,pi,2))},nm("ווערטער און תחיליות","Words and prefixes")));wi+=6;pi+=2;}
  for(let n=0;n<3;n++){L.push(Object.assign({items:take(words,wi,6).map(k=>"w_"+k).concat(take(suf,si,2))},nm("ווערטער און סופיות","Words and endings")));wi+=6;si+=2;}
  /* from here every level has new words and ONE more shoresh, and while
     any are left, one more ending - until the words run out */
  while(wi<words.length){
    const it=take(words,wi,6).map(k=>"w_"+k);wi+=6;
    if(ri<roots.length){it.push("r_"+roots[ri]);ri++;}
    if(si<suf.length){it.push(suf[si]);si++;}
    L.push(Object.assign({items:it},nm("אַלעס צוזאַמען","All together")));
  }
  /* any shoroshim still left share the last levels, four at a time */
  while(ri<roots.length){const it=[];for(let k=0;k<4&&ri<roots.length;k++){it.push("r_"+roots[ri]);ri++;}
    L.push(Object.assign({items:it},nm("שרשים","Shoroshim")));}
  L.forEach((s,i)=>{s.n=i+1;});
  LVX=L;return L;
}
function lvxRootWords(r){
  if(!lvxRootWords.c){lvxRootWords.c={};
    Object.keys(W).forEach(k=>{const w=W[k];if(!w||!w.sh||!w.t)return;
      try{if(typeof rootIsPlain==="function"&&rootIsPlain(w))return;}catch(e){}
      (lvxRootWords.c[w.sh]=lvxRootWords.c[w.sh]||[]).push(w);});}
  return lvxRootWords.c[r]||[];
}
function lvxSt(){if(!rec)return {at:0,carry:[]};
  if(!rec.lvx||typeof rec.lvx!=="object")rec.lvx={at:0,carry:[]};
  if(!Array.isArray(rec.lvx.carry))rec.lvx.carry=[];return rec.lvx;}
function lvxM(id){const s=rec&&rec.skills[id];return !!(s&&s.m);}
/* what is in level i for this boy: the level's own items, plus (on the level
   he is on) what he carried up from the one before */
function lvxItems(i){const L=lvxBuild(),st=lvxSt();const own=(L[i]?L[i].items:[]).slice();
  if(i===st.at)st.carry.forEach(id=>{if(own.indexOf(id)<0)own.push(id);});return own;}
function lvxState(i){const st=lvxSt(),it=lvxItems(i),m=it.filter(lvxM).length;
  return {n:it.length,m:m,done:i<st.at};}
/* move up when 75% of the level is mastered; what is left goes along */
function lvxCheck(){const L=lvxBuild(),st=lvxSt();let moved=false;
  while(st.at<L.length){const it=lvxItems(st.at);if(!it.length)break;
    const m=it.filter(lvxM).length;if(m/it.length<LVX_PASS)break;
    st.carry=it.filter(id=>!lvxM(id)).slice(-LVX_CARRY);st.at++;moved=true;}
  if(moved&&typeof queueSave==="function")queueSave();return moved;}
function lvxName(id){
  if(id.indexOf("w_")===0){const k=id.slice(2);let w=null;VSETS.forEach(s=>s.words.forEach(x=>{if(x.k===k)w=x;}));return w?w.t:k;}
  if(id.indexOf("r_")===0)return id.slice(2);
  const a=AFFIX.filter(x=>x.id===id)[0];return a?a.t:id;}
function lvxKind(id){return id.indexOf("w_")===0?"w":id.indexOf("r_")===0?"r":"a";}

/* ---- the questions ---- */
function lvxWord(k){let w=null;VSETS.forEach(s=>s.words.forEach(x=>{if(x.k===k)w=x;}));return w;}
function lvxQuestion(id){
  const yi=lang==="yi",kind=lvxKind(id);
  if(kind==="w"){const w=lvxWord(id.slice(2));if(!w)return null;
    const mean=x=>yi?x.yi:x.en;
    const pool=shuffle(allWords().filter(x=>x.k!==w.k&&mean(x)&&mean(x)!==mean(w)));
    const flip=Math.random()<.4;
    if(flip){const f=[];pool.forEach(x=>{if(f.length<3&&f.every(y=>y.t!==x.t)&&x.t!==w.t)f.push(x);});
      return {id:id,kind:"wf",q:yi?"וועלכעס וואָרט מיינט":"Which word means",big:mean(w),bigHe:false,
        opts:shuffle([w].concat(f)).map(x=>({t:x.t,he:true,ok:x.k===w.k}))};}
    const f=[];pool.forEach(x=>{if(f.length<3&&f.every(y=>mean(y)!==mean(x)))f.push(x);});
    return {id:id,kind:"w",q:yi?"וואָס מיינט דאָס וואָרט?":"What does the word mean?",big:w.t,bigHe:true,
      opts:shuffle([w].concat(f)).map(x=>({t:mean(x),he:false,ok:x.k===w.k}))};}
  if(kind==="r"){const r=id.slice(2),ws=lvxRootWords(r);if(!ws.length)return null;const w=ws[(Math.random()*ws.length)|0];
    const all=[];SHSETS.forEach(s=>s.roots.forEach(x=>{if(x!==r&&all.indexOf(x)<0)all.push(x);}));
    return {id:id,kind:"r",q:yi?"וואָס איז דער שורש?":"What is the shoresh?",big:w.t,bigHe:true,
      opts:shuffle([r].concat(shuffle(all).slice(0,3))).map(x=>({t:x.replace(/-/g," - "),he:true,ok:x===r}))};}
  const a=AFFIX.filter(x=>x.id===id)[0];if(!a)return null;
  const ex=(typeof AFXEX!=="undefined"&&AFXEX[a.k]&&AFXEX[a.k].length?AFXEX[a.k]:(a.cx||a.ex||[]));if(!ex.length)return null;
  const word=ex[(Math.random()*ex.length)|0];
  const say=x=>yi?x.yi:x.en;
  const keys=x=>(typeof sayKeys==="function"?sayKeys(say(x)):[say(x)]);
  const mine=keys(a);
  const foils=[];shuffle(AFFIX.filter(x=>x.id!==a.id&&!x.nd&&say(x))).forEach(x=>{
    if(foils.length>=3)return;const k=keys(x);
    if(k.some(y=>mine.indexOf(y)>=0))return;if(foils.some(f=>keys(f).some(y=>k.indexOf(y)>=0)))return;foils.push(x);});
  return {id:id,kind:"a",q:a.g==="pre"?(yi?"וואָס מיינט די קאָלירטע אות פאָרנט?":"What does the colored letter in front mean?")
      :(yi?"וואָס מיינט דער קאָלירטער סוף?":"What does the colored ending mean?"),
    word:word,afx:a,opts:shuffle([a].concat(foils)).map(x=>({t:say(x),he:false,ok:x.id===a.id}))};
}
function lvxBuildLesson(i){
  const L=lvxBuild(),it=lvxItems(i),todo=it.filter(id=>!lvxM(id));
  const known=[];for(let j=0;j<=Math.min(i,L.length-1);j++)lvxItems(j).forEach(id=>{if(lvxM(id)&&known.indexOf(id)<0)known.push(id);});
  const nNew=todo.length?Math.round(LVX_Q*(known.length?2/3:1)):0;
  const ids=[];
  /* the not-yet-mastered items in turns, never the same one twice running */
  let pool=shuffle(todo.slice());
  for(let k=0;k<nNew;k++){if(!pool.length)pool=shuffle(todo.slice());let id=pool.shift();
    if(ids.length&&ids[ids.length-1]===id&&pool.length){pool.push(id);id=pool.shift();}ids.push(id);}
  const rv=shuffle(known.slice());while(ids.length<LVX_Q&&rv.length)ids.splice((Math.random()*(ids.length+1))|0,0,rv.shift());
  while(ids.length<LVX_Q&&it.length)ids.push(it[(Math.random()*it.length)|0]);
  return ids.map(lvxQuestion).filter(Boolean);
}
function lvxPrep(i){lxLevel=i;lxQ=lvxBuildLesson(i);lxIdx=0;lxSel=null;lxShown=false;lxRight=0;lxPassed=false;
  subView="lvx";return lxQ.length;}
function lvxStart(i){
  lvxPrep(i);atHome=false;fromHome=true;pathFrom="levels";lessonOn=true;render();
  try{window.scrollTo({top:0});}catch(e){}
}
function viewLvLesson(){
  const yi=lang==="yi";
  if(!lxQ||!lxQ.length){subView=null;openPath("levels");return;}
  if(lxIdx>=lxQ.length){
    const was=lvxSt().at,moved=lvxCheck();
    const c=el("div","card lxdone");
    c.appendChild(el("div","lxbig",lxRight+" / "+lxQ.length));
    c.appendChild(el("div","lxmsg",moved?(yi?"🎉 נייער לעוועל! לעוועל "+(lvxSt().at+1)+" איז אָפן.":"🎉 New level! Level "+(lvxSt().at+1)+" is open.")
      :(yi?"שיין! דאָס וואָס דו קענסט שוין בלייבט.":"Nice! What you know stays known.")));
    const st=lvxState(Math.min(lxLevel,lvxBuild().length-1));
    c.appendChild(el("div","lxsub",(yi?"אין לעוועל "+(lxLevel+1)+": ":"In level "+(lxLevel+1)+": ")+st.m+" / "+st.n+(yi?" געקענט":" mastered")));
    const row=el("div","row");
    const a=el("button","btn",yi?"נאָך אַ לעקציע":"Another lesson");a.type="button";
    a.onclick=()=>lvxStart(Math.min(lvxSt().at,lvxBuild().length-1));
    const b=el("button","btn ghost",yi?"צוריק צום וועג":"Back to the path");b.type="button";
    b.onclick=()=>{lessonOn=false;subView=null;pathFrom=null;openPath("levels");};
    row.appendChild(a);row.appendChild(b);c.appendChild(row);host.appendChild(c);return;}
  const q=lxQ[lxIdx],c=el("div","card lxcard");
  const tag=el("div","lxtag",q.kind==="r"?(yi?"שורש":"Shoresh"):q.kind==="a"?(q.afx.g==="pre"?(yi?"תחילה":"Prefix"):(yi?"סוף":"Ending")):(yi?"וואָרט":"Word"));
  tag.classList.add("k"+q.kind[0]);c.appendChild(tag);
  c.appendChild(el("div","q",q.q));
  const big=el("div","bigword");
  if(q.kind==="a"){big.appendChild(affixSpans(q.word,q.afx));}
  else{big.textContent=q.big;if(!q.bigHe){big.style.cssText="font-family:var(--f-ui);direction:"+(yi?"rtl":"ltr")+";font-size:clamp(1.5rem,5vw,2.2rem)";}}
  c.appendChild(big);
  const box=el("div","opts col");
  q.opts.forEach((o,k)=>{const b=el("button","optbtn",o.t);b.type="button";
    if(o.he)b.style.cssText="font-family:var(--f-heb);font-size:1.35rem;direction:rtl";
    if(lxShown){b.disabled=true;if(o.ok)b.classList.add("ok");else if(lxSel===k)b.classList.add("bad");}
    else{if(lxSel===k)b.classList.add("on");b.onclick=()=>{lxSel=k;render();};}
    box.appendChild(b);});
  c.appendChild(box);
  if(!lxShown){const ck=el("button","btn",tr().check);ck.type="button";ck.disabled=lxSel===null;
    ck.onclick=()=>{const ok=!!q.opts[lxSel].ok;lxShown=true;if(ok)lxRight++;mark([q.id],ok);render();};c.appendChild(ck);}
  else{const nx=el("button","btn",tr().next);nx.type="button";nx.style.marginTop="12px";
    nx.onclick=()=>{lxIdx++;lxSel=null;lxShown=false;render();};c.appendChild(nx);}
  host.appendChild(c);
}
