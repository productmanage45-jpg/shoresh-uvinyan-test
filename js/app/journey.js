"use strict";
/* ---------- My journey: stages, levels and a boss ----------
   His call, 2026-12-24. The 48 levels of My level are grouped into STAGES,
   one stage per row of the My Level plan (words; then words and shoresh;
   then prefixes arrive; ... ). Every stage is a few LEVELS and a BOSS:
   - a level is a game round (a different activity each time) played with
     that level's own words / shoroshim / prefixes / endings; finishing it
     earns 1-3 stars, like Candy Crush, and opens the next level;
   - the boss is a test of the whole stage. 90% passes it and opens the next
     stage. A boy may skip straight to the boss at any time.
   When a stage brings something new (the shoresh, prefixes, endings...), a
   short card explains it before he plays.
   Mastery is the same skill as everywhere on the site (4 right in a row):
   every game here marks the items it asks about.
   Names are English for now (Stage / Level / Boss) - his call. */
const JSTAGES=[
  {a:1, b:3, en:"Words",                    yi:"ווערטער",                 intro:"w"},
  {a:4, b:9, en:"Words + shoresh",          yi:"ווערטער און שורש",         intro:"s"},
  {a:10,b:10,en:"Prefixes arrive",          yi:"תחיליות קומען",            intro:"p"},
  {a:11,b:11,en:"More prefixes",            yi:"נאָך תחיליות"},
  {a:12,b:14,en:"Words, shoresh, prefixes", yi:"ווערטער, שורש, תחיליות"},
  {a:15,b:15,en:"Endings arrive",           yi:"סופיות קומען",             intro:"e"},
  {a:16,b:16,en:"More endings",             yi:"נאָך סופיות"},
  {a:17,b:25,en:"All four together",        yi:"אַלע פיר צוזאַמען"},
  /* his call, 2026-12-27: 2- and 3-letter words come first together, so the
     4-letter words now start at level 35 and the longer ones at 45 */
  {a:26,b:34,en:"More short words",         yi:"נאָך קורצע ווערטער"},
  {a:35,b:44,en:"4-letter words",           yi:"ווערטער מיט 4 אותיות",     intro:"w4"},
  {a:45,b:48,en:"Longer words",             yi:"לענגערע ווערטער"}
];
const JBOSS_PASS=.9, JBOSS_Q=20;
/* the activity for each level, in turn - a quiz now and then, games between */
const JACTS=["quiz","match","drop","flow","mine","quiz","clock","drop","sky","flow"];
let JRN=null;                 /* while a journey level / boss is being played */
let jIntroKey=null,jIntroLevel=-1;

function jStages(){
  const L=lvxBuild();
  return JSTAGES.map((s,i)=>Object.assign({i:i},s,{b:Math.min(s.b,L.length)})).filter(s=>s.a<=L.length);
}
function jSt(){
  if(!rec)return {st:0,stars:{},boss:{},intro:{}};
  if(!rec.jrn||typeof rec.jrn!=="object")rec.jrn={};
  const j=rec.jrn;
  ["stars","boss","intro"].forEach(k=>{if(!j[k]||typeof j[k]!=="object")j[k]={};});
  if(typeof j.st!=="number"){
    /* start him at the stage that holds the level My level already has him on */
    const at=lvxSt().at+1;const S=jStages();
    let st=0;S.forEach((s,i)=>{if(at>=s.a)st=i;});j.st=st;
  }
  return j;
}
function jStageOf(lvl){const S=jStages();for(const s of S)if(lvl+1>=s.a&&lvl+1<=s.b)return s.i;return S.length-1;}
function jStars(lvl){return +jSt().stars[lvl]||0;}
function jLevelOpen(lvl){
  const j=jSt(),s=jStageOf(lvl),S=jStages()[s];
  if(s<j.st)return true;
  if(s>j.st)return false;
  return lvl+1===S.a||jStars(lvl-1)>0;
}
function jAct(lvl){return JACTS[lvl%JACTS.length];}
function jActName(a){
  const yi=lang==="yi";
  if(a==="quiz")return yi?"פרעגן":"Quiz";
  return gameName(a);
}
/* what a level plays with: its own items, plus a few he has met before, so a
   game board always has enough pairs and old things stay fresh */
function jItems(lvl){
  const own=lvxItems(lvl).slice();
  const before=[];for(let k=Math.max(0,lvl-3);k<lvl;k++)lvxItems(k).forEach(id=>{if(own.indexOf(id)<0&&before.indexOf(id)<0)before.push(id);});
  return own.concat(shuffle(before).slice(0,Math.max(4,10-own.length)));
}
function jStageItems(si){
  const S=jStages()[si],o=[];
  for(let n=S.a;n<=S.b;n++)lvxItems(n-1).forEach(id=>{if(o.indexOf(id)<0)o.push(id);});
  return o;
}

/* ---- feeding the games: pairs and rounds from the journey's items ---- */
/* the games tab's one topic: everything he has met on his journey so far */
function jFreeItems(){
  const at=Math.max(1,lvxSt().at),o=[];
  for(let k=0;k<=at&&k<lvxBuild().length;k++)lvxItems(k).forEach(id=>{if(o.indexOf(id)<0)o.push(id);});
  return o;
}
function jScope(){
  if(JRN&&JRN.items)return JRN.items;
  if(typeof gTopic!=="undefined"&&gTopic==="mix")return jFreeItems();
  return null;
}
function jPick(items){
  const it=items||JRN.items;
  /* things he has not mastered come up three times as often */
  let best=null,bk=-1;
  it.forEach(id=>{const w=lvxM(id)?1:3,k=Math.pow(Math.random(),1/w);if(k>bk){bk=k;best=id;}});
  return best;
}
function jPairMaker(items){
  const yi=lang==="yi";
  return ()=>{
    for(let t=0;t<12;t++){
      const id=jPick(items);if(!id)return null;const kind=lvxKind(id);
      if(kind==="w"){const w=lvxWord(id.slice(2));if(w&&teitch(w))return {a:w.t,b:teitch(w),w:w,sk:[id]};}
      else if(kind==="r"){const ws=lvxRootWords(id.slice(2));if(ws.length){const w=ws[(Math.random()*ws.length)|0];
        return {a:w.t,b:shTxt(id.slice(2)),w:w,sk:[id]};}}
      else{const a=AFFIX.filter(x=>x.id===id)[0];
        const ex=a?(typeof AFXEX!=="undefined"&&AFXEX[a.k]&&AFXEX[a.k].length?AFXEX[a.k]:(a.cx||a.ex||[])):[];
        if(ex.length)return {a:ex[(Math.random()*ex.length)|0],b:yi?a.yi:a.en,sk:[id]};}
    }
    return null;};
}
function jRound(n,items){
  for(let t=0;t<10;t++){
    const id=jPick(items);if(!id)return null;
    const q=lvxQuestion(id);if(!q)continue;
    const right=q.opts.filter(o=>o.ok)[0];if(!right)continue;
    const wrong=q.opts.filter(o=>!o.ok).slice(0,Math.max(1,(n||4)-1));
    const opts=shuffle([right].concat(wrong)).map(o=>o.t);
    const r={q:q.kind==="a"?q.word:q.big,qlabel:q.q,right:right.t,opts:opts,sk:[id],rtl:true};
    if(q.kind==="a")r.qnode=()=>affixSpans(q.word,q.afx);
    return r;
  }
  return null;
}

/* ---- going in and out ---- */
function openJourney(){
  if(G&&typeof gStop==="function")gStop();
  JRN=null;gSel=null;lessonOn=false;atHome=false;fromHome=true;subView="jrn";render();
  try{window.scrollTo({top:0});}catch(e){}
}
function jBack(){JRN=null;if(G&&typeof gStop==="function")gStop();gSel=null;openJourney();}
function jPlay(lvl){
  const s=jStages()[jStageOf(lvl)];
  /* the first level of a stage that brings something new opens with a card */
  if(s.intro&&lvl+1===s.a&&!jSt().intro[s.intro]){jIntroKey=s.intro;jIntroLevel=lvl;
    atHome=false;subView="jintro";render();try{window.scrollTo({top:0});}catch(e){}return;}
  jGo(lvl);
}
function jGo(lvl){
  const act=jAct(lvl);
  JRN={kind:"level",lvl:lvl,stage:jStageOf(lvl),items:jItems(lvl),act:act};
  if(act==="quiz"){
    if(G&&typeof gStop==="function")gStop();gSel=null;
    lvxPrep(lvl);atHome=false;fromHome=true;lessonOn=true;render();
    try{window.scrollTo({top:0});}catch(e){}return;}
  subView=null;atHome=false;fromHome=true;lessonOn=false;view=V_GAMES;
  gTopic="words";gSel=act;G=null;sStart();render();
  try{window.scrollTo({top:0});}catch(e){}
}
function jBoss(si){
  const items=jStageItems(si);
  /* unmastered first, then the rest, up to twenty questions */
  const todo=shuffle(items.filter(id=>!lvxM(id))),done=shuffle(items.filter(lvxM));
  let ids=todo.concat(done);
  while(ids.length<Math.min(JBOSS_Q,12)&&items.length)ids=ids.concat(shuffle(items.slice()));
  ids=ids.slice(0,JBOSS_Q);
  JRN={kind:"boss",stage:si,items:items};
  jQuiz(ids);
}
function jPractice(ids){
  JRN={kind:"practice",stage:JRN?JRN.stage:jSt().st,items:ids.slice(),missed:ids};
  jQuiz(shuffle(ids.concat(ids)));
}
function jQuiz(ids){
  if(G&&typeof gStop==="function")gStop();gSel=null;
  lxQ=ids.map(lvxQuestion).filter(Boolean);lxIdx=0;lxSel=null;lxShown=false;lxRight=0;lxPassed=false;
  lxLevel=lvxSt().at;JRN.miss=[];
  subView="lvx";atHome=false;fromHome=true;lessonOn=true;render();
  try{window.scrollTo({top:0});}catch(e){}
}
function jStarsFor(pct){return pct>=.9?3:pct>=.75?2:pct>=.5?1:0;}
/* a level is finished: keep the best stars */
function jFinishLevel(stars){
  if(!JRN||JRN.kind!=="level")return;
  const j=jSt(),k=JRN.lvl;
  /* finishing at all opens the next level - a zero still counts as played */
  const s=Math.max(1,stars|0);
  if(s>(+j.stars[k]||0))j.stars[k]=s;
  lvxCheck();queueSave();
}
/* the boss is over */
function jFinishBoss(pct){
  const j=jSt(),si=JRN.stage,S=jStages();
  j.boss[si]=Math.max(+j.boss[si]||0,Math.round(pct*100));
  const passed=pct>=JBOSS_PASS;
  if(passed&&si===j.st&&si<S.length-1){
    j.st=si+1;
    /* My level moves with him to the first level of the new stage */
    const st=lvxSt(),first=S[si+1].a-1;
    if(st.at<first){st.at=first;st.carry=(JRN.miss||[]).slice(-LVX_CARRY);}
  }
  queueSave();return passed;
}

/* ---- the map ---- */
function viewJourney(){
  if(!rec){subView=null;goHome();return;}
  const yi=lang==="yi",S=jStages(),j=jSt(),L=lvxBuild();
  lvxCheck();
  const wrap=el("div","pathView jView");
  wrap.style.setProperty("--pc","#5046DB");wrap.style.setProperty("--pcs","rgba(80,70,219,.16)");
  const hd=el("div","pathHead");
  const bk=el("button","pathBackBtn");bk.type="button";bk.setAttribute("aria-label",yi?"צוריק":"Back");
  bk.appendChild(svg(yi?"M8.6 5.4L10 4l8 8-8 8-1.4-1.4L15.2 12z":"M15.4 5.4L14 4l-8 8 8 8 1.4-1.4L8.8 12z"));
  bk.onclick=()=>{JRN=null;subView=null;goHome();};hd.appendChild(bk);
  const ht=el("div","pathTitle");
  ht.appendChild(el("h1",null,yi?"מיין וועג":"My journey"));
  ht.appendChild(el("div","pathSub","Stage "+(j.st+1)+" / "+S.length+" · "+(yi?S[j.st].yi:S[j.st].en)));
  const bar=el("div","pathBar"),bf=el("i");bf.style.width=Math.round(100*j.st/Math.max(1,S.length))+"%";
  bar.appendChild(bf);ht.appendChild(bar);hd.appendChild(ht);wrap.appendChild(hd);

  const body=el("div","pathBody"),road=el("div","pathRoad");
  const SW=[0,1,1.4,1,0,-1,-1.4,-1];let curNode=null,swi=0;
  S.forEach((s,si)=>{
    const locked=si>j.st,done=si<j.st;
    const ub=el("div","pathUnit jUnit"+(locked?" lock":"")+(done?" done":""));
    ub.appendChild(el("b",null,"Stage "+(si+1)));
    ub.appendChild(el("span",null,(yi?s.yi:s.en)+" · "+(yi?"לעוועלס ":"Levels ")+s.a+(s.b>s.a?"–"+s.b:"")));
    road.appendChild(ub);
    for(let n=s.a;n<=s.b;n++){
      const lvl=n-1,open=jLevelOpen(lvl),st=jStars(lvl),isCur=open&&!st&&si===j.st;
      const row=el("div","pathRow");row.style.setProperty("--sx",SW[swi++%SW.length]);
      const b=el("button","pnode"+(st?" done":"")+(isCur?" cur":"")+(!open?" lock":""));b.type="button";
      b.setAttribute("aria-label","Level "+n+" · "+jActName(jAct(lvl)));
      if(!open)b.appendChild(svg(P_LOCK));
      b.appendChild(el("span","pnum",String(n)));
      const stars=el("span","jStars");for(let k=0;k<3;k++)stars.appendChild(el("i",k<st?"on":"","★"));
      b.appendChild(stars);
      if(isCur&&!curNode){row.appendChild(el("span","pstart",yi?"שפיל":"PLAY"));curNode=row;}
      b.onclick=()=>{if(!open){pathToast(row,yi?"ענדיג קודם דעם לעוועל פאַר דעם":"Finish the level before this one first");return;}jPlay(lvl);};
      row.appendChild(b);
      row.appendChild(el("span","pname",jActName(jAct(lvl))));
      road.appendChild(row);
    }
    /* the boss */
    const row=el("div","pathRow jBossRow");row.style.setProperty("--sx",0);swi=0;
    const best=+j.boss[si]||0;
    const b=el("button","pnode jBoss"+(done?" done":"")+(locked?" lock":""));b.type="button";
    b.appendChild(svg(locked?P_LOCK:"M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11zm0 2h14v2H5z"));
    b.setAttribute("aria-label","Boss · Stage "+(si+1));
    b.onclick=()=>{if(locked){pathToast(row,yi?"ענדיג קודם די Stages פאַר דעם":"Finish the stages before this one first");return;}jBoss(si);};
    row.appendChild(b);
    row.appendChild(el("span","pname jBossName","Boss"+(best?" · "+best+"%":"")));
    road.appendChild(row);
  });
  body.appendChild(road);

  /* the side: where he stands, and the way straight to the boss */
  const side=el("div","pathSide"),sc=el("div","pcard");
  const cs=S[j.st];
  sc.appendChild(el("div","pcardT","Stage "+(j.st+1)+" · "+(yi?cs.yi:cs.en)));
  const items=jStageItems(j.st),m=items.filter(lvxM).length;
  const big=el("div","pcardBig");big.innerHTML=m+"<small> / "+items.length+"</small>";sc.appendChild(big);
  sc.appendChild(el("div","pcardS",yi?"געקענט אין דעם Stage":"mastered in this stage"));
  const nextLvl=(()=>{for(let n=cs.a;n<=cs.b;n++)if(jLevelOpen(n-1)&&!jStars(n-1))return n-1;return -1;})();
  if(nextLvl>=0){const go=el("button","btn pgo","Level "+(nextLvl+1)+" · "+(yi?"שפיל":"Play"));go.type="button";
    go.onclick=()=>jPlay(nextLvl);sc.appendChild(go);}
  const bo=el("button","btn pgo jSkip",yi?"גיי גלייך צום Boss":"Skip to the Boss");bo.type="button";
  bo.onclick=()=>jBoss(j.st);sc.appendChild(bo);
  sc.appendChild(el("div","pcardS",yi?"דער Boss איז אַ פרוב פון דעם גאַנצן Stage. 90% — און דו גייסט ווייטער.":"The Boss tests the whole stage. Get 90% and you move on."));
  side.appendChild(sc);
  /* what he will know when the stage is done */
  const kc=el("div","pcard");
  const cnt={w:0,s:0,p:0,e:0};
  for(let n=1;n<=cs.b;n++)(L[n-1]?L[n-1].items:[]).forEach(id=>{const k=id[0]==="w"?"w":id[0]==="r"?"s":(LVX_PRE.indexOf(id)>=0?"p":"e");cnt[k]++;});
  kc.appendChild(el("div","pcardT",yi?"ווען דער Stage איז פאַרטיק":"When this stage is done"));
  const kl=el("div","jKnow");
  [["w",yi?"ווערטער":"words"],["s",yi?"שרשים":"shoroshim"],["p",yi?"תחיליות":"prefixes"],["e",yi?"סופיות":"endings"]].forEach(([k,t])=>{
    if(!cnt[k])return;const d=el("div","jk k"+k);d.appendChild(el("b",null,String(cnt[k])));d.appendChild(el("span",null,t));kl.appendChild(d);});
  kc.appendChild(kl);side.appendChild(kc);
  body.appendChild(side);wrap.appendChild(body);host.appendChild(wrap);
  if(curNode)setTimeout(()=>{try{const r=curNode.getBoundingClientRect();
    if(r.top>window.innerHeight*.7)window.scrollTo({top:window.scrollY+r.top-window.innerHeight*.4,behavior:"smooth"});}catch(e){}},60);
}

/* ---- the card that explains something new ---- */
const JINTRO={
  w:{en:["Words","Every word in the Chumash has a teitch. Learn what each word means, then find its match in the games."],
     yi:["ווערטער","יעדער וואָרט אין חומש האָט אַ טייטש. לערן וואָס יעדער וואָרט מיינט, און דערנאָך געפין זיין פאָר אין די שפילן."]},
  s:{en:["The shoresh","Most words are built on a shoresh: usually three letters that carry the meaning. Other letters can come before or after them."],
     yi:["דער שורש","רוב ווערטער זענען געבויט אויף אַ שורש: געווענליך דריי אותיות וואָס טראָגן דעם טייטש. אַנדערע אותיות קענען קומען פאָרנט אָדער הינטן."]},
  p:{en:["Prefixes","A letter in front of a word can add a meaning, like \"and\", \"the\", \"in\", \"to\", \"from\" or \"like\"."],
     yi:["תחיליות","אַן אות פאָרן וואָרט קען צוגעבן אַ טייטש, למשל \"און\", \"דער\", \"אין\", \"צו\", \"פון\" אָדער \"ווי\"."]},
  e:{en:["Endings","Letters at the end of a word can say whose it is: his, your, their, my..."],
     yi:["סופיות","אותיות אין סוף פון אַ וואָרט קענען זאָגן וועמעס עס איז: זיין, דיין, זייער, מיין..."]},
  w4:{en:["4-letter words","Now come longer words, with four letters. Same game, a little harder."],
      yi:["ווערטער מיט 4 אותיות","יעצט קומען לענגערע ווערטער, מיט פיר אותיות. די זעלבע שפיל, אַ ביסל שווערער."]},
  w2:{en:["2-letter words","Short words like כִּי and עַד are small but very common. Here they come."],
      yi:["ווערטער מיט 2 אותיות","קורצע ווערטער ווי כִּי און עַד זענען קליין, אָבער זייער אָפט. אָט קומען זיי."]}
};
function viewJIntro(){
  const yi=lang==="yi",k=jIntroKey,I=JINTRO[k];
  if(!I||jIntroLevel<0){subView="jrn";viewJourney();return;}
  const T=yi?I.yi:I.en;
  const c=el("div","card jIntro");
  c.appendChild(el("div","jNew",yi?"עפעס נייעס!":"Something new!"));
  c.appendChild(el("h2",null,T[0]));
  c.appendChild(el("p",null,T[1]));
  /* three examples from the level he is about to play */
  const ex=el("div","jEx");
  const kindOf={w:"w",w4:"w",w2:"w",s:"r",p:"a",e:"a"}[k];
  lvxItems(jIntroLevel).filter(id=>lvxKind(id)===kindOf).slice(0,3).forEach(id=>{
    const row=el("div","jExRow");
    if(kindOf==="w"){const w=lvxWord(id.slice(2));if(!w)return;
      const h=el("b",null,w.t);h.dir="rtl";row.appendChild(h);row.appendChild(el("span",null,teitch(w)));}
    else if(kindOf==="r"){const ws=lvxRootWords(id.slice(2));if(!ws.length)return;
      const h=el("b",null,ws[0].t);h.dir="rtl";row.appendChild(h);
      const s=el("span","jRoot",shTxt(id.slice(2)));s.dir="rtl";row.appendChild(s);}
    else{const a=AFFIX.filter(x=>x.id===id)[0];if(!a)return;
      const exs=(typeof AFXEX!=="undefined"&&AFXEX[a.k]&&AFXEX[a.k].length?AFXEX[a.k]:(a.cx||a.ex||[]));if(!exs.length)return;
      const h=el("b");h.dir="rtl";h.appendChild(affixSpans(exs[0],a));row.appendChild(h);row.appendChild(el("span",null,yi?a.yi:a.en));}
    ex.appendChild(row);});
  if(ex.children.length)c.appendChild(ex);
  const go=el("button","btn",yi?"לאָמיר שפילן!":"Let's play!");go.type="button";
  go.onclick=()=>{jSt().intro[k]=1;queueSave();const l=jIntroLevel;jIntroKey=null;jIntroLevel=-1;jGo(l);};
  c.appendChild(go);
  host.appendChild(c);
}

/* ---- the end of a journey quiz (a quiz level, the boss, or practice) ---- */
function jQuizDone(){
  const yi=lang==="yi",n=lxQ.length,pct=n?lxRight/n:0;
  const c=el("div","card lxdone jDone");
  c.appendChild(el("div","lxbig",lxRight+" / "+n));
  const row=el("div","row");
  const mapB=el("button","btn ghost",yi?"צוריק צום וועג":"Back to the map");mapB.type="button";mapB.onclick=jBack;
  if(JRN.kind==="level"){
    const st=jStarsFor(pct);jFinishLevel(st);
    c.appendChild(jStarRow(Math.max(1,st)));
    c.appendChild(el("div","lxmsg",st>=3?(yi?"אויסגעצייכנט!":"Excellent!"):st>=2?(yi?"שיין געטאָן!":"Nicely done!"):(yi?"גוט! פרוביר נאָך אַ מאָל פאַר מער שטערן.":"Good! Play again for more stars.")));
    const again=el("button","btn",yi?"נאָך אַ מאָל":"Play again");again.type="button";again.onclick=()=>jGo(JRN.lvl);
    row.append(again,mapB);
  }else if(JRN.kind==="boss"){
    const passed=jFinishBoss(pct);
    c.appendChild(el("div","lxmsg",passed?(yi?"🎉 דו האָסט באַזיגט דעם Boss! דער קומענדיגער Stage איז אָפן.":"🎉 You beat the Boss! The next stage is open.")
      :(yi?"נאָך נישט — דו דאַרפסט 90%. אָט איז וואָס איז נאָך שוואַך:":"Not yet — you need 90%. Here is what is still shaky:")));
    if(passed){confetti(70);sWin();}
    if(!passed&&JRN.miss.length){
      const ls=el("div","jMiss");
      [...new Set(JRN.miss)].slice(0,12).forEach(id=>{const s=el("span","jMissI",lvxName(id));s.dir="rtl";ls.appendChild(s);});
      c.appendChild(ls);
      const pr=el("button","btn",yi?"איבונג מיט די":"Practice these");pr.type="button";
      const miss=[...new Set(JRN.miss)];pr.onclick=()=>jPractice(miss);row.appendChild(pr);
      const ag=el("button","btn ghost",yi?"פרוביר דעם Boss נאָך אַ מאָל":"Try the Boss again");ag.type="button";
      const si=JRN.stage;ag.onclick=()=>jBoss(si);row.appendChild(ag);
    }
    row.appendChild(mapB);
  }else{
    c.appendChild(el("div","lxmsg",yi?"גוט געאיבט! יעצט פרוביר דעם Boss.":"Good practice! Now try the Boss."));
    const ag=el("button","btn","Boss");ag.type="button";const si=JRN.stage;ag.onclick=()=>jBoss(si);
    row.append(ag,mapB);
  }
  c.appendChild(row);host.appendChild(c);
}
function jStarRow(n){
  const r=el("div","jBigStars");
  for(let k=0;k<3;k++){const s=el("i",k<n?"on":"","★");s.style.animationDelay=(k*.15)+"s";r.appendChild(s);}
  return r;
}
