"use strict";
/* ===================== NEW GAME: די חושן־מינע =====================
   The cart rides through a mine. At each junction three tunnels carry three
   answers; the right tunnel brings up the next stone of the Choshen. Twelve
   stones = the Choshen is whole. A wrong tunnel is a dead end and one of the
   three lanterns goes out. Stones and shevatim in the order of Bamidbar Rabbah
   2:7, with the colours it gives for each shevet's flag. */
const CHOSHEN=[
  ["אֹדֶם","ראובן","linear-gradient(135deg,#FF8A8A,#C8102E 55%,#7A0A1C)"],
  ["פִּטְדָה","שמעון","linear-gradient(135deg,#8FE0A8,#2E8B57 55%,#145233)"],
  ["בָּרֶקֶת","לוי","linear-gradient(135deg,#ffffff 0 33%,#1a1a1a 33% 66%,#C8102E 66%)"],
  ["נֹפֶךְ","יהודה","linear-gradient(135deg,#D6F1FF,#6EC6FF 55%,#2B8BC9)"],
  ["סַפִּיר","יששכר","linear-gradient(135deg,#6A7DA8,#1B2A4A 60%,#0B1222)"],
  ["יַהֲלֹם","זבולון","linear-gradient(135deg,#ffffff,#EEF3F8 55%,#C9D3DE)"],
  ["לֶשֶׁם","דן","linear-gradient(135deg,#9DB8FF,#2457C5 55%,#122F73)"],
  ["שְׁבוֹ","נפתלי","linear-gradient(135deg,#E79AB1,#8B1E3F 60%,#4D0E22)"],
  ["אַחְלָמָה","גד","linear-gradient(135deg,#ffffff 0 25%,#222 25% 50%,#ffffff 50% 75%,#222 75%)"],
  ["תַּרְשִׁישׁ","אשר","linear-gradient(135deg,#FFFDF7,#EADBC4 55%,#C7B08E)"],
  ["שֹׁהַם","יוסף","linear-gradient(135deg,#555,#111 55%,#000)"],
  ["יָשְׁפֵה","בנימין","linear-gradient(135deg,#ff5a5a,#ffb13b,#ffe14d,#4fd18b,#4fa3ff,#b06cff)"]
];
function gemEl(i,small){
  const g=el("div","cgem"+(small?" sm":""));g.style.background=CHOSHEN[i][2];return g;
}
function gameMine(){
  const yi=lang==="yi";
  host.appendChild(gameHead(yi?"די חושן־מינע":"The Choshen mine"));
  if(!rec)host.appendChild(el("div","note",tr().nolearner));
  G={score:0,run:0,stones:0,lights:3,over:false,locked:false,r:null,wrong:0,bestRun:0};
  const myG=G;
  const hud=el("div","hud mhud");
  const pScore=el("span","pill");
  const pRun=el("span","pill run");pRun.style.display="none";
  const lamps=el("span","mlamps");
  hud.appendChild(lamps);hud.appendChild(pScore);hud.appendChild(pRun);
  host.appendChild(hud);
  /* the question */
  const qc=el("div","card mq");
  const q=el("div","bigq");qc.appendChild(q);
  const qlab=el("div","note mqlab");qc.appendChild(qlab);
  host.appendChild(qc);
  /* the mine: three tunnels, the track, the cart */
  const stage=el("div","mstage");
  const tun=el("div","mtuns");stage.appendChild(tun);
  const track=el("div","mtrack");stage.appendChild(track);
  const cart=document.createElement("img");cart.className="mcart";cart.src=ART+"sp_cart.webp";cart.alt="";
  stage.appendChild(cart);
  const cavern=el("div","cavern");cavern.appendChild(stage);host.appendChild(cavern);
  for(let k=0;k<17;k++){const spark=el("i","mineDust");spark.style.cssText="left:"+(k*47%100)+"%;animation-delay:-"+k*.84+"s;animation-duration:"+(3+k%5)+"s";stage.appendChild(spark);}
  /* the Choshen */
  const ch=el("div","choshen");
  ch.appendChild(el("div","chtitle",yi?"דער חושן":"The Choshen"));
  const grid=el("div","chgrid");const sockets=[];
  for(let i=0;i<12;i++){const s=el("div","chsock");s.appendChild(el("span","chn",CHOSHEN[i][1]));grid.appendChild(s);sockets.push(s);}
  ch.appendChild(grid);
  const chcount=el("div","chcount");ch.appendChild(chcount);
  cavern.appendChild(ch);
  function paint(){
    lamps.innerHTML="";
    for(let i=0;i<3;i++){const im=document.createElement("img");im.alt="";
      im.src=ART+(i<G.lights?"sp_lantern_on.webp":"sp_lantern_off.webp");im.className=i<G.lights?"on":"";lamps.appendChild(im);}
    pScore.innerHTML="<b>"+G.score+"</b> "+tr().gRight;
    if(G.run>=3){pRun.style.display="";pRun.textContent=G.run+" "+tr().streak;}else pRun.style.display="none";
    sockets.forEach((s,i)=>{s.classList.toggle("next",i===G.stones);});
    chcount.textContent=G.stones+" / 12";
    stage.dataset.depth=Math.floor(G.stones/3);
    stage.classList.toggle("gold",G.run>=3&&G.run<6);
    stage.classList.toggle("rainbow",G.run>=6);
  }
  function next(){
    if(G!==myG||G.over)return;
    const prev=G.r&&G.r.q;
    for(let n=0;n<9;n++){G.r=makeRound(3);if(G.r.q!==prev)break;}
    G.r.opts=shuffle([G.r.right,...shuffle([...new Set(G.r.opts)].filter(x=>x!==G.r.right)).slice(0,2)]);
    G.locked=false;
    if(G.r.qnode){q.innerHTML="";q.appendChild(G.r.qnode());}else q.textContent=G.r.q;
    qlab.textContent=G.r.qlabel||(yi?"וועלכער טונעל איז ריכטיג?":"Which tunnel is right?");
    tun.innerHTML="";cart.className="mcart";cart.style.transform="";
    G.r.opts.slice(0,3).forEach((o,i)=>{
      const t=el("button","mtun");t.type="button";
      const im=document.createElement("img");im.src=ART+"sp_tunnel.webp";im.alt="";t.appendChild(im);
      t.appendChild(el("div","msign",o));
      t.dataset.key=i+1;t.onclick=()=>pick(i,t);
      tun.appendChild(t);
    });
    stage.classList.add("arrive");arcDelay(()=>stage.classList.remove("arrive"),500);
  }
  function flyGem(fromEl,toEl,idx,done){
    try{
      const a=fromEl.getBoundingClientRect(),b=toEl.getBoundingClientRect();
      const g=gemEl(idx);g.classList.add("fly");
      g.style.left=(a.left+a.width/2-20)+"px";g.style.top=(a.top+a.height/3)+"px";
      document.body.appendChild(g);
      requestAnimationFrame(()=>{g.style.transform="translate("+(b.left+b.width/2-20-(a.left+a.width/2-20))+"px,"+(b.top+b.height/2-20-(a.top+a.height/3))+"px) rotate(360deg) scale(.9)";});
      setTimeout(()=>{g.remove();if(G===myG)arcDelay(done,0);},560);
    }catch(e){done();}
  }
  function pick(i,t){
    if(G!==myG||G.over||G.locked)return;
    G.locked=true;
    const btns=[...tun.children];
    const ok=G.r.opts[i]===G.r.right;
    mark(G.r.sk||[],ok);arcHit(ok,t);
    /* the cart rolls to the tunnel he chose */
    const sr=stage.getBoundingClientRect(),tr2=t.getBoundingClientRect(),cr=cart.getBoundingClientRect();
    const dx=(tr2.left+tr2.width/2)-(cr.left+cr.width/2);
    cart.style.transform="translateX("+dx+"px) translateY(-"+Math.round(sr.height*0.34)+"px) scale(.55)";
    btns.forEach(b=>b.disabled=true);
    if(ok){
      t.classList.add("right");
      G.score++;G.run++;G.bestRun=Math.max(G.bestRun,G.run);
      const idx=G.stones;
      arcDelay(()=>flyGem(t,sockets[idx],idx,()=>{
        sockets[idx].classList.add("got");sockets[idx].insertBefore(gemEl(idx),sockets[idx].firstChild);
        const toast=el("div","mtoast",CHOSHEN[idx][0]+" · "+CHOSHEN[idx][1]);ch.appendChild(toast);
        arcDelay(()=>toast.remove(),1300);
        G.stones++;
        if(G.run===3)confetti(30);
        if(G.run%4===0&&G.lights<3){G.lights++;arcadeToast(arcText("אַ לאַמטערן איז ווידער אָנגעצונדן!","Lantern restored!"));}
        arcadeBurst(sockets[idx]);
        paint();
        if(G.stones>=12){G.over=true;win();return;}
        arcDelay(next,250);
      }),420);
    }else{
      t.classList.add("wrong");G.run=0;G.wrong++;G.lights--;
      btns.forEach((b,j)=>{if(G.r.opts[j]===G.r.right)b.classList.add("right");});
      cart.classList.add("bump");
      paint();
      if(G.lights<=0){arcDelay(()=>{G.over=true;lose();},1100);return;}
      arcDelay(next,1500);
    }
  }
  function win(){
    sockets.forEach((s,i)=>arcDelay(()=>s.classList.add("shine"),i*90));
    arcDelay(()=>{confetti(120);
      gameOver("mine",G.score,yi?"אַ גאַנצער חושן!"
                               :"A whole Choshen!");
      showBoard(12);},1300);
  }
  function lose(){
    const n=G.stones;
    gameOver("mine",G.score,yi?("די ליכט זענען אויס — "+n+" פון 12 שטיינער")
                             :("The lanterns are out - "+n+" of 12 stones"));
    showBoard(n);
  }
  /* the Choshen he built stays on the screen at the end */
  function showBoard(n){try{
    const c=el("div","choshen end");
    c.appendChild(el("div","chtitle",yi?"דער חושן":"The Choshen"));
    const g=el("div","chgrid");
    for(let i=0;i<12;i++){const s2=el("div","chsock"+(i<n?" got shine":""));
      if(i<n)s2.appendChild(gemEl(i));
      s2.appendChild(el("span","chn",i<n?(CHOSHEN[i][0]+" · "+CHOSHEN[i][1]):CHOSHEN[i][1]));g.appendChild(s2);}
    c.appendChild(g);host.appendChild(c);
  }catch(e){}}
  paint();sStart();next();
}

function viewGames(){
  if(gSel&&G)gStop();
  if(gSel)window.scrollTo({top:0});
  if(gSel==="sky")return gameSky();
  if(gSel==="mine")return gameMine();
  if(gSel==="catch")return (cstHasLadder()&&gStage===null)?viewCatchStages():gameCatch();
  if(gSel==="clock")return gameClock();
  if(gSel==="match")return gameMatch();
  if(gSel==="build")return gameBuild();
  if(gSel==="family")return gameFamily();
  if(gSel==="sort")return gameSort();
  if(gSel==="flow")return gameFlow();
  if(gSel==="drop")return gameDrop();
  if(gSel==="find")return gameFind();
  if(gSel&&N2[gSel])return n2Game(gSel);          /* the new three, beside the old */
  if(gSel==="climb")return (gSel=null,viewGames());   /* game removed - see below */
  /* i27: the game moved to דער פסוק. If gSel is still on it - he launched it
     there and then tapped over to this tab - drop it and draw the shelf, so
     the game is never running in two rooms at once. */
  if(gSel==="pasuk")return (gSel=null,viewGames());
  gStop();
  if(typeof JRN!=="undefined")JRN=null;   /* the shelf is not part of the journey */
  const hd=el("div","arcHeading");hd.appendChild(el("h1",null,tr().tabs[5]));
  const best=el("span","arcRecord","⚡ "+(rec&&rec.bestStreak||0)+" "+tr().stBest);hd.appendChild(best);host.appendChild(hd);
  const tp=el("div","chiprow");
  /* same names, same order as the strip across the top */
  if(["words","shoresh","affix"].indexOf(gTopic)>=0)gTopic="mix";
  const TOPICS=[["mix",lang==="yi"?"מיין וועג":"My journey"],
                ["verb",tr().tpVerb],["binyan",tr().tpBin]];
  if(typeof V_TROP!=="undefined")TOPICS.push(["trop",tr().tabs[V_TROP]]);
  TOPICS.forEach(o=>{
    const b=el("button","pbtn",o[1]);b.type="button";
    b.setAttribute("aria-pressed",gTopic===o[0]?"true":"false");
    b.onclick=()=>{gTopic=o[0];lsSet("gtopic",o[0]);render();};
    tp.appendChild(b);});
  host.appendChild(tp);
  const leveled=gTopic!=="verb"&&gTopic!=="affix"&&gTopic!=="mix";
  const panel=el("details","arcScope");panel.open=arcadeLevelsOpen;
  const summary=el("summary");
  summary.appendChild(gameNow((TOPICS.filter(o=>o[0]===gTopic)[0]||TOPICS[0])[1]));
  summary.appendChild(el("span","scopeEdit",leveled?tr().gLvlStep:tr().gPartStep));
  panel.appendChild(summary);host.appendChild(panel);
  panel.ontoggle=()=>{if(panel.isConnected)arcadeLevelsOpen=panel.open;};
  const startAt=host.children.length;
  const chips=gameScope();
  while(host.children.length>startAt)panel.appendChild(host.children[startAt]);
  host.appendChild(skyFeature());host.appendChild(arcHangar());
  const fits=(GFITS[gTopic]||GFITS.words);
  const grid=el("div","gpick");
  /* one hue per game, so no two tiles read the same across the room:
     blue, orange, violet, pink, green */
  [["mine",P_STAR,lang==="yi"?"די חושן־מינע":"The Choshen mine",
     lang==="yi"?"קלייב דעם ריכטיגן טונעל\nאון זאַמל די שטיינער פונעם חושן.":"Pick the right tunnel.\nCollect the stones of the Choshen.","linear-gradient(145deg,#8E44AD,#2457C5)"],
   ["catch",P_BASKET,tr().gCatch,tr().gCatchT,"linear-gradient(145deg,var(--sky),#1478C9)"],
   ["clock",P_CLOCK, tr().gClock,tr().gClockT,"linear-gradient(145deg,var(--sun),var(--shimush))"],
   ["match",P_LINK,  tr().gMatch,tr().gMatchT,"linear-gradient(145deg,#7C5CFF,var(--accent))"],
   ["build",P_BRICK, tr().gBuild,tr().gBuildT,"linear-gradient(145deg,#FF5A9C,var(--berry))"],
   ["family",P_SPROUT,tr().gFamily,tr().gFamilyT,"linear-gradient(145deg,#22C77F,var(--root))"],
   /* warm red, his call 2026-12-11: this was violet-to-blue and sat on the
      verb row beside פאַרבינד (also violet-to-blue) and כאַפּ (cyan) - three
      of the four tiles cool. Not green, gold or orange: those three mean
      shoresh, eisan and shimush, and a boy reads letters by them. */
   ["sort",P_BRICK,tr().gSort,tr().gSortT,"linear-gradient(145deg,#FF7A6B,#D2323C)"],
   ["flow",P_LINK,gameName("flow"),ngT("ציי אַ ליניע פון יעדן וואָרט\nצו זיין פאָר.","Draw a line from each word\nto its partner."),"linear-gradient(145deg,#2E86DE,#20BF6B)",1],
   ["drop",P_STAR,gameName("drop"),ngT("לאָז דעם באַל פאַלן\nלעבן זיין פאָר.","Drop each ball\nnext to its partner."),"linear-gradient(145deg,#F7B731,#E84855)",1],
   ["find",P_SPROUT,gameName("find"),ngT("געפין דעם שורש\nאין די אותיות.","Find the shoresh\nin the letters."),"linear-gradient(145deg,#0FB9B1,#8854D0)",1],
   ...Object.keys(N2).map(k=>[k,P_STAR,n2Name(k),lang==="yi"?N2[k].syi:N2[k].sen,"",0,"newgames/img/world/"+N2[k].cover+".webp"]),
   ["pasuk",P_SCROLL,tr().gPasuk,tr().gPasukT,"linear-gradient(145deg,#FFB03A,#E0553B)"]
  ].forEach(g=>{
    if(fits.indexOf(g[0])<0)return;
    /* the last game stays in sight while it is still shut, with what it takes
       to open it written underneath - a boy works toward what he can see */
    const shut=(g[0]==="pasuk"&&!pasukOpen());
    const b=el("button","gtile"+(shut?" locked":""));b.type="button";
    const ic=el("div","gi");ic.style.background=g[4];
    const sv=svg(shut?P_LOCK:g[1]);sv.setAttribute("fill","#fff");ic.appendChild(sv);
    /* GAME ART: each game has its own painted cover */
    /* the three new games have no painted cover yet (art comes from ChatGPT /
       Pixabay, not drawn here) - they show their colored icon until it does */
    const cw=el("div","gcovw"+(g[5]?" nocov":""));
    if(g[5]){cw.style.background=g[4];cw.appendChild(ic);}
    else{const cov=document.createElement("img");cov.className="gcov";cov.alt="";cov.loading="lazy";
      cov.src=g[6]||ART+"cover_"+g[0]+".webp";if(g[6])cw.appendChild(el("span","n2new",lang==="yi"?"ניי":"New"));cw.appendChild(cov);if(shut)cw.appendChild(ic);}
    b.classList.add("hascov");b.appendChild(cw);
    b.appendChild(el("div","gt",g[2]));
    b.appendChild(el("div","gs",splitLines(shut?tr().gLock:g[3])));
    if(shut){
      const c=pCount();
      const need=el("div","gneed");
      need.innerHTML=tr().gLockHow
        .replace("{w}","<b>"+PGATE.words+"</b>")
        .replace("{r}","<b>"+PGATE.roots+"</b>")
        .replace("{a}","<b>"+PGATE.affix+"</b>");
      b.appendChild(need);
      const now=el("div","gneed");
      now.textContent=tr().gLockNow
        .replace("{w}",c.words).replace("{r}",c.roots).replace("{a}",c.affix);
      b.appendChild(now);
      b.onclick=()=>{sBad();};
      grid.appendChild(b);return;
    }
    cw.appendChild(el("span","arcPlay","▶"));cw.appendChild(arcBadge(g[0]==="clock"?"clockrun":g[0]));
    const best=gBest(g[0]==="clock"?"clockrun":g[0]);
    if(best)b.appendChild(el("div","gb",tr().gBest+": "+best));
    b.onclick=()=>{gSel=g[0];G=null;sStart();render();};
    grid.appendChild(b);
  });
  host.appendChild(grid);
  /* the list of what is inside the chosen levels is only for looking at, and
     it can be long, so it stays under the games */
  if(chips&&chips.length)itemChips(chips);
}
/* 0,1,2,5 -> "1-3, 6" */
function lvRanges(sets,sel){
  const s=sel.slice().sort((a,b)=>a-b),out=[];
  for(let i=0;i<s.length;i++){
    let j=i;while(j+1<s.length&&s[j+1]===s[j]+1)j++;
    out.push(i===j?String(sets[s[i]].n):sets[s[i]].n+"\u2013"+sets[s[j]].n);i=j;}
  return out.join(", ");
}
/* the last line before the games: exactly what they will play with */
function gameNow(topic){
  const box=el("div","gnow");
  box.appendChild(el("span","gnowl",tr().gNow));
  const add=t=>{box.appendChild(el("b",null,t));};
  const addLv=(sets,sel)=>{const b=el("b","gnowlv",(sel.length===1?tr().lvl:tr().lvls)+" ");
    const n=el("bdi",null,lvRanges(sets,sel));n.dir="ltr";b.appendChild(n);box.appendChild(b);};
  add(topic);
  if(gTopic==="mix"){add(jFreeItems().length+(lang==="yi"?" זאַכן":" items"));}
  else if(gTopic==="words"){
    if(gMode==="hard")add(tr().gmHard);
    else if(gMode==="pick")addLv(VSETS,vsSel);
    else addLv(VSETS,VSETS.map((x,i)=>i).slice(0,topLevel()+1));
    add(gPool().length+" "+tr().tpWords.toLowerCase());
  }
  else if(gTopic==="shoresh")addLv(SHSETS,shSel);
  else if(gTopic==="binyan")addLv(BSETS,bLvl);
  else if(gTopic==="trop"&&typeof TSETS!=="undefined")addLv(TSETS,tpLvl);
  else if(gTopic==="verb")add(vgSel.slice().sort((a,b)=>a-b).map(i=>GROUPS[i].he).join(", "));
  else if(gTopic==="affix")add(AGROUPS.filter(g=>afxPick.indexOf(g.id)>=0).map(g=>lang==="yi"?g.he:g.en).join(", "));
  return box;
}
/* every game can take any topic except these two, which are built around one.
   קלעטער אַרויף is gone - his call, 2026-12-10: "we should get rid of the game
   קלעטער אַרויף as it is on its own as a standalone game". It was the only
   thing in the program opened by POINTS rather than by what a boy knows, and
   he does not want a game tied to a prize at all. The climbing feeling is
   worth keeping and belongs inside the other games, not in a game of its own;
   that is for him and the Prizes chat to shape. `gameClimb` and its strings
   are left in the file as dead code for the sweep - nothing reaches them. */
const GFITS={
  /* pasuk came off this list at i27 - it lives in דער פסוק now, not here */
  mix:    ["sky","mine","clock","match","flow","drop","find","n2fruit","n2water","n2roots"],
  words:  ["sky","mine","catch","clock","match","flow","drop"],
  shoresh:["sky","mine","catch","clock","match","family","flow","drop","find"],
  verb:   ["sky","mine","catch","clock","match","sort"],
  affix:  ["sky","mine","catch","clock","match","build","flow","drop"],
  binyan: ["sky","mine","catch","clock","match","sort"],
  trop:   ["sky","mine","catch","clock","match","sort"]
};
/* Which section is shakiest, and a game that actually drills it. The games
   door used to drop him on the shelf, where he picked the same tile every
   time; now it opens the one game aimed at what he keeps getting wrong. */
const GTOPV={words:1,shoresh:2,affix:V_AFFIX,verb:3,binyan:4};
function weakTopic(){
  let best=null,n=0;
  Object.keys(GTOPV).forEach(t=>{
    let c=0;try{c=revWeakIds(GTOPV[t]).length;}catch(e){}
    if(c>n){n=c;best=t;}});
  return best;
}
function pickGame(t){
  const fits=(GFITS[t]||GFITS.words)
    .filter(g=>(g!=="pasuk"||pasukOpen()));
  return fits.length?fits[(Math.random()*fits.length)|0]:"catch";
}
function gameName(g){
  if(N2[g])return n2Name(g);
  return ({sky:skyName(),clockrun:tr().gClock,mine:(lang==="yi"?"די חושן־מינע":"The Choshen mine"),catch:tr().gCatch,clock:tr().gClock,match:tr().gMatch,
           build:tr().gBuild,family:tr().gFamily,sort:tr().gSort,pasuk:tr().gPasuk,
           climb:tr().gClimb,
           flow:(lang==="yi"?"ליניעס":"Lines"),drop:(lang==="yi"?"באַלעך":"Ball drop"),
           find:(lang==="yi"?"שורש־זוכער":"Shoresh search")})[g]||"";
}
function topicName(t){
  return ({mix:(lang==="yi"?"מיין וועג":"My journey"),words:tr().tpWords,shoresh:tr().tpShoresh,affix:tr().tpAffix,
           verb:tr().tpVerb,binyan:tr().tpBin,trop:(typeof V_TROP!=="undefined"?tr().tabs[V_TROP]:"")})[t]||"";
}
/* what the chosen topic plays with; gives back the items to list, if any */
function gameScope(){
  if(gTopic==="shoresh"){
    levelPicker(SHSETS,shSel,st=>st.roots.map(r=>"r_"+r),()=>{});
    const pk=[];shSel.forEach(i=>SHSETS[i].roots.forEach(r=>pk.push({t:shTxt(r),id:"r_"+r})));
    return pk;}
  if(gTopic==="verb"){
    /* the same four named charts the section itself offers - numbering them
       1-4 and adding three range buttons was a lot of machinery for four */
    const cr=el("div","chiprow");cr.style.marginTop="12px";
    cr.appendChild(el("span","chiplab",lang==="yi"?"וועלכע קאַרטלעך?":"Which charts?"));
    GROUPS.forEach((g,i)=>{
      const b=el("button","pbtn",g.he);b.type="button";
      b.setAttribute("aria-pressed",vgSel.indexOf(i)>=0?"true":"false");
      b.onclick=()=>{const j=vgSel.indexOf(i);
        if(j>=0){if(vgSel.length>1)vgSel.splice(j,1);}else vgSel.push(i);
        render();};
      cr.appendChild(b);});
    const allc=el("button","btn ghost",lang==="yi"?"אַלע פיר":"All four");allc.type="button";
    allc.onclick=()=>{vgSel=GROUPS.map((x,i)=>i);render();};
    cr.appendChild(allc);
    host.appendChild(cr);
    const ids=[];vgSel.forEach(gi=>TENSES.forEach(t=>[0,1,2].forEach(pi=>
      ids.push(cellKey(GROUPS[gi].id,t.id,pi)))));
    if(rec){
      const sr=el("div","chiprow");
      sr.appendChild(starRow(pickedStars(ids),3));
      const dn=ids.filter(id=>rec.skills[id]&&rec.skills[id].m).length;
      const n2=el("span",null,dn+" / "+ids.length+" "+tr().mastered);
      n2.style.cssText="font-size:.86rem;color:var(--muted);font-variant-numeric:tabular-nums";
      sr.appendChild(n2);host.appendChild(sr);
    }
    return;}
  if(gTopic==="binyan"){
    levelPicker(BSETS,bLvl,bIdsOf,()=>{lsSet("bsel",bLvl);syncBinPick();});
    syncBinPick();
    return BINYANIM.filter(b=>binPick.indexOf(b.id)>=0)
      .map(b=>({t:b.he,id:"b_"+b.id,tip:b.formula}));}
  if(gTopic==="trop"&&typeof TSETS!=="undefined"){
    loadChumash();loadTrop();
    levelPicker(TSETS,tpLvl,tIdsOf,()=>{lsSet("tsel",tpLvl);});
    if(!trGameReady())host.appendChild(el("div","note",tpw().noData));
    else return trOpen().signs.map(s=>({t:TSBY[s].he,id:"t_"+s}));
    return;}
  if(gTopic==="affix"){
    host.appendChild(pickRow(lang==="yi"?"וועלכע טיילן?":"Which parts?",
      AGROUPS.map(g=>g.id),AGROUPS.map(g=>lang==="yi"?g.he:g.en),afxPick,
      v=>lsSet("afxpick",v)));return;}
  if(gTopic==="mix"){
    const it=jFreeItems(),c={w:0,r:0,a:0};it.forEach(id=>c[lvxKind(id)]++);
    const yi=lang==="yi";
    const n=el("div","note",(yi?"אַלץ פון דיין וועג ביז יעצט: ":"Everything from your journey so far: ")+
      c.w+(yi?" ווערטער":" words")+(c.r?" · "+c.r+(yi?" שרשים":" shoroshim"):"")+(c.a?" · "+c.a+(yi?" תחיליות און סופיות":" prefixes & endings"):""));
    n.style.marginTop="8px";host.appendChild(n);return;}
  if(gTopic!=="words")return;

  const nHard=hardPool().length;
  const mr=el("div","chiprow");
  const modes=[["upto",tr().gmUpto],["pick",tr().gmPick]];
  if(nHard>=4)modes.push(["hard",tr().gmHard+" ("+nHard+")"]);
  else if(gMode==="hard")gMode="upto";
  modes.forEach(o=>{
    const b=el("button","pbtn",o[1]);b.type="button";
    b.setAttribute("aria-pressed",gMode===o[0]?"true":"false");
    b.onclick=()=>{gMode=o[0];lsSet("gmode",o[0]);render();};
    mr.appendChild(b);});
  /* an on/off extra, not a third choice beside the two above - drawn as a box
     to tick, so only one pill ever looks chosen */
  const wn=el("button","btn ghost",(gWeightNew?"\u2611 ":"\u2610 ")+tr().gwNew);wn.type="button";
  wn.style.cssText="padding:6px 12px;font-size:.9rem";
  wn.setAttribute("aria-pressed",gWeightNew?"true":"false");
  wn.onclick=()=>{gWeightNew=!gWeightNew;lsSet("gwnew",gWeightNew);render();};
  if(gMode!=="hard")mr.appendChild(wn);
  host.appendChild(mr);

  if(gMode!=="hard"){
    /* "up to here" sets the range from the one he taps; "chosen levels"
       toggles them one by one */
    const gcap=unlockedUpTo(VSETS,st=>st.words.map(w=>"w_"+w.k));
    clampSel(vsSel,gcap);
    const hint=el("div","note",gMode==="pick"?tr().gPickHint:tr().gUptoHint);
    hint.style.marginTop="8px";host.appendChild(hint);
    const upto=[];VSETS.forEach((x,i)=>{if(i<=Math.min(topLevel(),gcap))upto.push(i);});
    host.appendChild(levelPath(VSETS,(gMode==="pick")?vsSel:upto,
      st=>[rec?st.words.filter(w=>{const d=rec.skills["w_"+w.k];return d&&d.m;}).length:0,
           st.words.length],
      ()=>render(),
      (gMode==="pick")?null:(i)=>{vsSel=[];for(let k=0;k<=i;k++)vsSel.push(k);render();},
      gcap));
  }
}

