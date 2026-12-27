"use strict";
/* ---------- My level: one level that keeps growing ----------
   His call, 2026-12-24. Words, shoresh and prefixes/endings were three
   ladders, each with its own all-or-nothing test: 23 right out of 24 and he
   took the whole thing again. Now there is ONE level, the big card on the
   home screen, and it only grows: words; then words and shoresh; then words,
   shoresh and prefixes; then all four. A new skill comes in strong and then
   settles to an even share; the older ones never leave (lvxWeights).
   An item is mastered the way it always is on this site - four right in a
   row - and it is the SAME skill the sections use, so practice anywhere
   counts here and the other way round.
   He moves up at 75% of a level; what he has not mastered comes WITH him into
   the next one, so two boys on the same level can have different things in it.
   Order: the commonest 3-letter words first, then 4-letter, then 2-letter,
   then longer; shoroshim in the order of the shoresh section. */
const LVX_WORDS=["asherw", "elto", "kol", "al", "lo", "ben", "ki", "eretzw", "hayahw", "yomw", "kach", "av", "min", "am", "yad", "imif", "zeh", "bayis", "davar", "ad", "ach2", "isha", "tzivah", "sham", "shanah", "eved", "im", "ohel", "ayin", "zos", "kesef", "mayimw", "eleh", "echad", "o", "hinei", "nefesh", "kumw", "tachas", "etz", "kodesh", "meah", "dam", "yada", "ir", "gam", "shem", "har", "shemen", "zahav", "atahyou", "rosh", "mah", "ken", "na", "beinw", "derech", "sadeh", "hem", "chatzer", "melech", "bokerw", "shor", "eidah", "regel", "esh", "rav", "adam", "atah", "basar", "pesach", "erevw", "tovw", "beged", "tzon", "zera", "aniw", "atem", "bakar", "lev", "even", "odw", "chutz", "shaar", "eis", "meod", "lechem", "orech", "ra", "elef", "naar", "meat", "orw", "kolw", "ger", "ayil", "eser", "pri", "sheini", "eim", "keves", "chodesh", "cherev", "chalav", "hen", "amah", "raav", "eisev", "mosw", "osw", "parah", "ruachw", "zavas", "afar", "mi", "ach", "rak", "kaved", "roeh", "koh", "terem", "choshechw", "matar", "anan", "ochel", "seh", "machar", "malei", "chadash", "maher", "beer", "az", "cheit", "negef", "chitah", "eimek", "tzava", "par", "bni", "veim", "ish", "lamah", "katon", "sus", "kelev", "shemesh", "rov", "ani2", "mateh", "aten", "hu", "hiw", "imcha", "imo", "ito", "imah", "meeis", "elai", "osam", "osah", "dvash", "zecher", "kahal", "lanu", "lachem", "lahem", "mimcha", "shalem", "itcha", "imahm", "hataf", "kerem", "nachash", "iver", "lases", "gamal", "poh", "bas", "mes", "at", "bo", "bah", "koach", "peh", "liw", "lecha", "low", "lahw", "dag", "chayim", "acharei", "makomw", "adamah", "nechoshes", "baruch", "shamayimw", "amud", "anochi", "gadol", "saviv", "lemaan", "bris", "olam", "oznei", "laylaw", "gvul", "ulai", "chamor", "oyev", "bechor", "shalom", "tamid", "chazakah", "karov", "bilti", "madua", "reikam", "yachdav", "achiha", "adon", "lifnei", "hayom", "vehayah", "imadi", "imanu", "imachem", "alken", "elecha", "elav", "eleha", "mimeni", "leimor", "vayhiw", "besochw", "vayaasw", "vayarw", "machaneh", "levado", "vayikach", "vayelech", "vayashov", "vayarotz", "vayetzei", "vayiten", "vayavo", "vayalen", "rachok", "yabashahw", "mitoch", "hayeor", "vayakom", "vayisa", "vayeshev", "leechol", "kamohu", "hineni", "reieihu", "naarah", "einai", "yumas", "yeshalem", "vayiven", "mimenu", "kulanu", "aviv", "banos", "avos", "panav", "ishto", "melachah", "anachnu", "reishis", "gmalim", "mishpachah", "lefanav", "lefanecha", "gdi", "aleichem", "aleihem", "vayomerw", "vayikraw", "vayishma", "vaydaber", "leolam", "anashim", "vayishlach", "vayimtza", "baavur", "avodah", "vayaamod", "vayisu", "vayachanu", "liros", "lishtos", "lishmor", "einav", "vayitzak", "vayivku", "shneihem", "lezikaron"];   /* his call, 2026-12-27: 2- and 3-letter words first (together, most common in the Chumash first), then 4-letter, then longer */
const LVX_PRE=["s_vav_hib","s_hey_yed","s_bet","s_lamed","s_mem","s_kaf"];
const LVX_SUF=["af_sy_vav","af_sy_kaf","af_sr_mem","af_sr_nun","af_sy_yud","af_sy_hey","af_sr_vav","af_sr_kaf"];
const LVX_PASS=.75, LVX_Q=12, LVX_CARRY=6;
let LVX=null,lxQ=null,lxIdx=0,lxSel=null,lxShown=false,lxRight=0,lxLevel=0,lxPassed=false;
/* How much of each skill a level carries - his call, 2026-12-24: it only
   ever GROWS. Words alone first; then words and shoresh, for a good while;
   then prefixes come in strong (about two thirds) and settle to an even
   share; then endings the same way. The older skills never leave - they
   only take a smaller share. */
function lvxWeights(n){
  const W1={w:1};
  if(n<=3)return W1;
  if(n<=9)return n<=5?{w:.5,s:.5}:{w:.5,s:.5};
  if(n===10)return {p:2/3,w:1/6,s:1/6};
  if(n===11)return {p:.5,w:.25,s:.25};
  if(n<=14)return {w:1/3,s:1/3,p:1/3};
  if(n===15)return {e:2/3,w:1/9,s:1/9,p:1/9};
  if(n===16)return {e:.5,w:1/6,s:1/6,p:1/6};
  return {w:.25,s:.25,p:.25,e:.25};
}
const LVX_NEW=8;
function lvxBuild(){
  if(LVX)return LVX;
  const wk={};VSETS.forEach(s=>s.words.forEach(w=>{wk[w.k]=w;}));
  /* each skill's things in the order a boy should meet them: words and
     shoroshim by how common they are, prefixes and endings from the
     commonest down */
  const pools={w:LVX_WORDS.filter(k=>wk[k]).map(k=>"w_"+k),s:[],p:LVX_PRE.filter(id=>AFFIX.some(a=>a.id===id)),
    e:LVX_SUF.filter(id=>AFFIX.some(a=>a.id===id))};
  SHSETS.forEach(st=>st.roots.forEach(r=>{if(pools.s.indexOf("r_"+r)<0&&lvxRootWords(r).length)pools.s.push("r_"+r);}));
  const at={w:0,s:0,p:0,e:0},L=[];
  for(let n=1;at.w<pools.w.length||at.s<pools.s.length;n++){
    const wt=lvxWeights(n),items=[];
    /* new things for this level, shared out by the weights; a skill with
       nothing new left gives its places to words, then shoresh */
    const ks=Object.keys(wt),cnt={};let used=0;
    ks.forEach(k=>{cnt[k]=Math.floor(LVX_NEW*wt[k]);used+=cnt[k];});
    ks.slice().sort((a,b)=>(LVX_NEW*wt[b]%1)-(LVX_NEW*wt[a]%1)).forEach(k=>{if(used<LVX_NEW){cnt[k]++;used++;}});
    let spare=0;
    ks.forEach(k=>{const left=pools[k].length-at[k];if(cnt[k]>left){spare+=cnt[k]-left;cnt[k]=left;}});
    ["w","s"].forEach(k=>{if(!spare||!(k in wt||k==="w"))return;const left=pools[k].length-at[k]-(cnt[k]||0);
      const t=Math.min(spare,Math.max(0,left));cnt[k]=(cnt[k]||0)+t;spare-=t;});
    Object.keys(cnt).forEach(k=>{for(let j=0;j<cnt[k];j++)items.push(pools[k][at[k]++]);});
    if(!items.length)break;
    const has=k=>k in wt;
    const he=["ווערטער"].concat(has("s")?["שורש"]:[],has("p")?["תחיליות"]:[],has("e")?["סופיות"]:[]).join(" · ");
    const en=["Words"].concat(has("s")?["shoresh"]:[],has("p")?["prefixes"]:[],has("e")?["endings"]:[]).join(" · ");
    L.push({n:n,items:items,wt:wt,he:he,en:en});
  }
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
  const L=lvxBuild(),lv=L[Math.min(i,L.length-1)],it=lvxItems(i),wt=lv.wt;
  const skill=id=>id[0]==="w"?"w":id[0]==="r"?"s":(LVX_PRE.indexOf(id)>=0?"p":"e");
  /* everything he has met so far, by skill, for review */
  const seen={w:[],s:[],p:[],e:[]};
  for(let j=0;j<=Math.min(i,L.length-1);j++)lvxItems(j).forEach(id=>{const k=skill(id);if(seen[k].indexOf(id)<0)seen[k].push(id);});
  const ks=Object.keys(wt),want={};let used=0;
  ks.forEach(k=>{want[k]=Math.floor(LVX_Q*wt[k]);used+=want[k];});
  ks.slice().sort((a,b)=>(LVX_Q*wt[b]%1)-(LVX_Q*wt[a]%1)).forEach(k=>{if(used<LVX_Q){want[k]++;used++;}});
  const ids=[];
  ks.forEach(k=>{
    const todo=shuffle(it.filter(id=>skill(id)===k&&!lvxM(id)));
    const rev=shuffle(seen[k].filter(id=>lvxM(id)||it.indexOf(id)<0));
    for(let q=0;q<want[k];q++){
      /* new work first, in turns; then review of the same skill */
      let id=todo.length?todo[q%todo.length]:(rev.length?rev[q%rev.length]:null);
      if(!id){const any=it.filter(x=>skill(x)===k);id=any.length?any[q%any.length]:null;}
      if(id)ids.push(id);}
  });
  /* mixed, and never the same thing twice in a row */
  const out=shuffle(ids);
  for(let j=1;j<out.length;j++)if(out[j]===out[j-1]){const s2=out.findIndex((x,m)=>m>j&&x!==out[j]);if(s2>0){const t=out[j];out[j]=out[s2];out[s2]=t;}}
  return out.map(lvxQuestion).filter(Boolean);
}
function lvxPrep(i){lxLevel=i;lxQ=lvxBuildLesson(i);lxIdx=0;lxSel=null;lxShown=false;lxRight=0;lxPassed=false;
  subView="lvx";return lxQ.length;}
function lvxStart(i){
  lvxPrep(i);atHome=false;fromHome=true;pathFrom=null;lessonOn=true;render();
  try{window.scrollTo({top:0});}catch(e){}
}
function viewLvLesson(){
  const yi=lang==="yi";
  if(!lxQ||!lxQ.length){subView=null;goHome();return;}
  if(lxIdx>=lxQ.length&&typeof JRN!=="undefined"&&JRN){jQuizDone();return;}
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
    const b=el("button","btn ghost",yi?"צוריק אַהיים":"Back home");b.type="button";
    b.onclick=()=>{lessonOn=false;subView=null;goHome();};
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
    ck.onclick=()=>{const ok=!!q.opts[lxSel].ok;lxShown=true;if(ok)lxRight++;mark([q.id],ok);
      if(!ok&&typeof JRN!=="undefined"&&JRN&&JRN.miss)JRN.miss.push(q.id);render();};c.appendChild(ck);}
  else{const nx=el("button","btn",tr().next);nx.type="button";nx.style.marginTop="12px";
    nx.onclick=()=>{lxIdx++;lxSel=null;lxShown=false;render();};c.appendChild(nx);}
  host.appendChild(c);
}
