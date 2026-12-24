"use strict";
/* ---------- three new games (2026-12-24): ליניעס (flow), באַלעך (ball drop),
   שורש־זוכער (word find). All three take their words from the same level
   picker the other games use, so a boy plays with what he is up to.
   Yiddish here is written with a plain פ, as the rest of his new material. */

const NG_COLORS=["#E84855","#2E86DE","#20BF6B","#F7B731","#8854D0","#FA8231","#0FB9B1","#EB3B5A"];
const ngT=(yi,en)=>lang==="yi"?yi:en;
function ngLbl(node,text){
  /* long teitchen get a smaller face so they still fit inside one cell */
  node.textContent=text;node.dir="auto";
  /* size by the whole length and by the longest single word, so a long
     English word like "because" shrinks rather than breaking in half */
  const n=String(text).length,lw=Math.max.apply(null,String(text).split(/[\s\/]+/).map(x=>x.length));
  const f=Math.min(n>18?.55:n>12?.65:n>8?.78:1, lw>9?.55:lw>7?.66:lw>5?.8:1);
  node.style.fontSize=f+"em";
}

/* ======================= ליניעס (flow) ======================= */
/* A random path through every cell, cut into pieces: each piece is one pair,
   so every board has a solution that fills it completely. */
function ngHamPath(R,C){
  const N=R*C,nb=i=>{const r=(i/C)|0,c=i%C,o=[];
    if(r>0)o.push(i-C);if(r<R-1)o.push(i+C);if(c>0)o.push(i-1);if(c<C-1)o.push(i+1);return o;};
  for(let tries=0;tries<200;tries++){
    const seen=new Array(N).fill(false),path=[(Math.random()*N)|0];seen[path[0]]=true;
    let ok=true;
    while(path.length<N){
      const cur=path[path.length-1];
      const opts=nb(cur).filter(j=>!seen[j]);
      if(!opts.length){ok=false;break;}
      /* Warnsdorff: go where there are fewest ways out, ties broken at random */
      const deg=j=>nb(j).filter(x=>!seen[x]).length;
      shuffle(opts).sort((a,b)=>deg(a)-deg(b));
      const nx=Math.random()<.85?opts[0]:opts[(Math.random()*opts.length)|0];
      seen[nx]=true;path.push(nx);
    }
    if(ok)return path;
  }
  return null;
}
function ngFlowBoard(R,C,k){
  const path=ngHamPath(R,C);if(!path)return null;
  const N=R*C,lens=new Array(k).fill(3);let left=N-3*k;
  while(left>0){lens[(Math.random()*k)|0]++;left--;}
  const segs=[];let at=0;
  lens.forEach(L=>{segs.push(path.slice(at,at+L));at+=L;});
  return segs;
}
function gameFlow(){
  host.appendChild(gameHead(gameName("flow")));
  if(makePairs(3).length<3){host.appendChild(el("div","note",tr().sThin));return;}
  const BOARDS=[[5,5,4],[5,5,5],[6,6,5],[6,6,6]];
  const hud=el("div","hud");
  const pScore=el("span","pill"),pBoard=el("span","pill"),pBest=el("span","pill",tr().gBest+": "+gBest("flow"));
  hud.append(pScore,pBoard,pBest);host.appendChild(hud);
  host.appendChild(el("div","note",ngT("ציי אַ ליניע פון יעדן וואָרט צו זיין פאָר. די ליניעס טאָרן זיך נישט קרייצן. פילסטו אָן די גאַנצע ברעט — באָנוס!",
    "Draw a line from each word to its partner. Lines may not cross. Fill the whole board for a bonus!")));
  const wrap=el("div","ngFlowWrap");host.appendChild(wrap);
  G={score:0,board:0,done:0,arcRight:0,arcTotal:0};
  const paint=()=>{pScore.innerHTML="<b>"+G.score+"</b> "+ngT("פונקטן","points");
    pBoard.textContent=(G.board+1)+" / "+BOARDS.length;pBoard.dir="ltr";};

  function deal(){
    if(!G||G.over)return;
    if(G.board>=BOARDS.length){
      gameOver("flow",G.score,G.done+" "+tr().gPairs);return;}
    const [R,C,K]=BOARDS[G.board];
    const pairs=makePairs(K);
    const k=Math.min(K,pairs.length);
    const segs=ngFlowBoard(R,C,k);
    paint();wrap.innerHTML="";
    if(!segs||k<3){wrap.appendChild(el("div","note",tr().sThin));return;}
    const N=R*C,dot=new Array(N).fill(-1),side=new Array(N).fill("");
    window.__ngSegs=segs;   /* lets the test robot solve a board */
    segs.forEach((s,i)=>{const flip=Math.random()<.5;
      const a=flip?s[s.length-1]:s[0],b=flip?s[0]:s[s.length-1];
      dot[a]=i;side[a]="a";dot[b]=i;side[b]="b";});
    const owner=new Array(N).fill(-1);       /* which path sits on each cell */
    const paths={};                          /* key: start cell -> [cells] */
    const solved={},tried={};
    const board=el("div","ngFlow");board.style.setProperty("--c",C);
    const lines=document.createElementNS("http://www.w3.org/2000/svg","svg");
    lines.setAttribute("class","ngLines");lines.setAttribute("viewBox","0 0 "+C+" "+R);
    lines.setAttribute("preserveAspectRatio","none");
    board.appendChild(lines);
    const cells=[];
    for(let i=0;i<N;i++){
      const c=el("div","ngCell");c.dataset.i=i;
      if(dot[i]>=0){const d=el("div","ngDot");const p=pairs[dot[i]];
        const t=el("span");ngLbl(t,side[i]==="a"?p.a:p.b);d.appendChild(t);c.appendChild(d);c.classList.add("hasDot");}
      board.appendChild(c);cells.push(c);
    }
    wrap.appendChild(board);
    const center=i=>[(i%C)+.5,((i/C)|0)+.5];
    function draw(){
      lines.innerHTML="";
      Object.keys(paths).forEach(st=>{
        const p=paths[st];if(p.length<2)return;
        const pl=document.createElementNS("http://www.w3.org/2000/svg","polyline");
        const col=solved[st]!==undefined?NG_COLORS[solved[st]%NG_COLORS.length]:"var(--accent)";
        pl.setAttribute("points",p.map(i=>center(i).map(x=>lang==="yi"?x:x).join(",")).join(" "));
        pl.setAttribute("stroke",col);pl.setAttribute("class","ngLine"+(solved[st]!==undefined?" ok":""));
        lines.appendChild(pl);});
      cells.forEach((c,i)=>{c.style.background=owner[i]>=0&&solved[owner[i]]!==undefined?
        NG_COLORS[solved[owner[i]]%NG_COLORS.length]+"26":"";
        const d=c.querySelector(".ngDot");
        if(d){const st=Object.keys(paths).find(s=>solved[s]!==undefined&&paths[s].indexOf(i)>=0);
          d.style.borderColor=st!==undefined?NG_COLORS[solved[st]%NG_COLORS.length]:"";
          d.classList.toggle("ok",st!==undefined);}});
    }
    function clearPath(st){
      const p=paths[st];if(!p)return;
      p.forEach(i=>{if(owner[i]==+st)owner[i]=-1;});
      delete paths[st];delete solved[st];
    }
    const adj=(a,b)=>{const ra=(a/C)|0,rb=(b/C)|0;return (ra===rb&&Math.abs(a-b)===1)||Math.abs(a-b)===C;};
    let live=null;                     /* the start cell of the line being drawn */
    const cellAt=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);
      const c=t&&t.closest&&t.closest(".ngCell");return c&&board.contains(c)?+c.dataset.i:-1;};
    board.addEventListener("pointerdown",e=>{
      if(G.over||G.paused)return;
      const i=cellAt(e);if(i<0||dot[i]<0)return;
      e.preventDefault();
      /* starting on a dot that already has a line wipes that line */
      Object.keys(paths).forEach(st=>{if(paths[st].indexOf(i)>=0)clearPath(st);});
      live=i;paths[i]=[i];owner[i]=i;draw();
      try{board.setPointerCapture(e.pointerId);}catch(x){}
    });
    board.addEventListener("pointermove",e=>{
      if(live===null)return;
      const i=cellAt(e);const p=paths[live];if(i<0||!p)return;
      const last=p[p.length-1];if(i===last)return;
      const back=p.indexOf(i);
      if(back>=0){p.splice(back+1).forEach(j=>{owner[j]=-1;});draw();return;}
      if(!adj(last,i))return;
      if(dot[i]>=0){                   /* reached another word: end the line here */
        if(i===live)return;
        p.push(i);owner[i]=live;draw();finish(live,i);live=null;return;}
      if(owner[i]>=0)clearPath(owner[i]);   /* cutting through another line wipes it */
      p.push(i);owner[i]=live;draw();
    });
    const up=()=>{if(live===null)return;const st=live;live=null;
      /* a line that ends nowhere is lifted off */
      clearPath(st);draw();};
    board.addEventListener("pointerup",up);board.addEventListener("pointercancel",up);
    function finish(st,end){
      const pa=pairs[dot[st]],ok=dot[st]===dot[end];
      const key=dot[st];
      if(!tried[key]){tried[key]=1;mark(pa.sk,ok);arcHit(ok,cells[end]);}
      if(!ok){
        rememberMiss({q:side[st]==="a"?pa.a:pa.b,right:side[st]==="a"?pa.b:pa.a,
          opts:pairs.slice(0,k).map(p=>side[st]==="a"?p.b:p.a)});
        sBad();cells[end].classList.add("ngBad");
        setTimeout(()=>{cells[end].classList.remove("ngBad");clearPath(st);draw();},420);return;}
      solved[st]=key;sGood();draw();
      if(Object.keys(solved).length===k){
        const full=owner.every(x=>x>=0);
        const got=Object.keys(tried).length;
        G.score+=k*10+(full?20:0);G.done+=k;
        arcadeToast(full?ngT("די גאַנצע ברעט! +20","Whole board! +20"):ngT("פאַרטיק!","Solved!"));
        arcadeBurst(board,full?24:12);
        G.board++;paint();setTimeout(deal,full?1100:800);
      }
    }
  }
  paint();sStart();deal();
}

/* ======================= באַלעך (ball drop) ======================= */
/* The game itself is js/games/balldrop.js (made with ChatGPT). This feeds it
   pairs from the boy's own levels and turns its merges into mastery: a merge
   from the ball he just aimed is a right answer; dropping far from a partner
   that was sitting right there is a wrong one. Bumps and chains score but do
   not count either way - he did not choose them. */
function gameDrop(){
  host.appendChild(gameHead(gameName("drop")));
  if(makePairs(4).length<4){host.appendChild(el("div","note",tr().sThin));return;}
  const box=el("div","ngDropBox");host.appendChild(box);
  G={score:0,done:0,arcRight:0,arcTotal:0,best:0};
  const out={};                        /* texts of pairs now in the jar */
  let sinceReset=0;
  const getPair=()=>{
    for(let t=0;t<40;t++){
      const p=makePairs(1)[0];if(!p)return null;
      if(out[p.a]||out[p.b])continue;
      const cl=Object.keys(out).some(k=>sayParts(k).some(x=>sayParts(p.b).indexOf(x)>=0));
      if(cl)continue;
      out[p.a]=1;out[p.b]=1;return p;}
    return null;};
  const heb=getComputedStyle(document.documentElement).getPropertyValue("--f-heb")||"serif";
  const ui=getComputedStyle(document.documentElement).getPropertyValue("--f-ui")||"system-ui";
  const eng=createBallDrop(box,{
    lang:lang,hebFont:heb,uiFont:ui,getPair:getPair,
    sound:k=>{if(k==="drop")beep(330,.07,"triangle",.06);
      else if(k==="merge")sGood();
      else if(k==="combo"){[660,880,1100].forEach((f,i)=>setTimeout(()=>beep(f,.12,"triangle",.09),i*60));}
      else if(k==="danger")beep(220,.25,"sawtooth",.05);
      else if(k==="over")beep(392,.3,"triangle",.08);},
    onMerge:(p,aimed)=>{delete out[p.a];delete out[p.b];
      if(!G||G.over)return;G.done++;
      if(aimed){mark(p.sk,true);arcHit(true,box);}},
    onMiss:p=>{if(!G||G.over)return;mark(p.sk,false);arcHit(false,box);
      rememberMiss({q:p.a,right:p.b,opts:[p.b].concat(shuffle(Object.keys(out).filter(k=>k!==p.a&&k!==p.b)).slice(0,3))});},
    onGameOver:r=>{if(!G||G.over)return;G.score=r.score;G.best=r.bestCombo;
      setTimeout(()=>{if(G&&!G.over)gameOver("drop",r.score,r.merges+" "+tr().gPairs+" · "+tr().gChain+" ×"+r.bestCombo);},1400);}
  });
  G.destroy=()=>eng.destroy();
  /* the arcade's pause button and tab-hiding set G.paused; follow it */
  let was=false;
  G.tick=setInterval(()=>{if(!G)return;const p=!!G.paused;if(p!==was){was=p;p?eng.pause():eng.resume();}},120);
  sStart();
}

/* ======================= שורש־זוכער (word find) ======================= */
const NG_OPEN=t=>{const c=String(t).charAt(0);return SH_OPN[c]||c;};
function ngRootLetters(sh){return String(sh||"").split("-").filter(x=>x).map(NG_OPEN);}
function gameFind(){
  host.appendChild(gameHead(gameName("find")));
  const live={};shSel.forEach(i=>SHSETS[i].roots.forEach(r=>live[r]=1));
  const okW=k=>{const w=W[k];return w&&w.sh&&ngRootLetters(w.sh).length===3;};
  let keys=SHKEYS.filter(k=>live[W[k].sh]&&okW(k)&&!rootIsPlain(W[k]));
  if(keys.length<5)keys=SHKEYS.filter(k=>live[W[k].sh]&&okW(k));
  if(new Set(keys.map(k=>W[k].sh)).size<4){host.appendChild(el("div","note",tr().sThin));return;}
  const BOARDS=3,SIZE=7,PER=5;
  const hud=el("div","hud");
  const pScore=el("span","pill"),pBoard=el("span","pill"),pBest=el("span","pill",tr().gBest+": "+gBest("find"));
  hud.append(pScore,pBoard,pBest);host.appendChild(hud);
  host.appendChild(el("div","note",ngT("קלאַפּ אויף אַ וואָרט, דערנאָך געפין זיין שורש אין די אותיות: קלאַפּ אויפן ערשטן אות און אויפן לעצטן.",
    "Tap a word, then find its shoresh in the letters: tap the first letter and the last.")));
  const area=el("div","ngFind");host.appendChild(area);
  G={score:0,board:0,done:0,arcRight:0,arcTotal:0};
  const paint=()=>{pScore.innerHTML="<b>"+G.score+"</b> "+ngT("פונקטן","points");pBoard.textContent=(G.board+1)+" / "+BOARDS;pBoard.dir="ltr";};
  const DIRS=[[0,1],[1,0],[1,1],[1,-1]];       /* along the row (reading way), down, two diagonals */
  function build(words){
    const g=new Array(SIZE*SIZE).fill(""),spots=[];
    for(const w of words){
      const L=ngRootLetters(w.sh);let put=null;
      for(let t=0;t<300&&!put;t++){
        const [dr,dc]=DIRS[(Math.random()*DIRS.length)|0];
        const r0=(Math.random()*SIZE)|0,c0=(Math.random()*SIZE)|0;
        const cells=L.map((_,i)=>[r0+dr*i,c0+dc*i]);
        if(cells.some(([r,c])=>r<0||c<0||r>=SIZE||c>=SIZE))continue;
        if(cells.some(([r,c],i)=>g[r*SIZE+c]&&g[r*SIZE+c]!==L[i]))continue;
        put=cells.map(([r,c])=>r*SIZE+c);}
      if(!put)return null;
      put.forEach((i,j)=>g[i]=L[j]);spots.push(put);
    }
    /* filler leans on the letters of the words themselves, so the shoresh
       does not stand out by being the only familiar letters on the board */
    const bag=[];words.forEach(w=>splitLetters(w.t).forEach(ch=>{const b=NG_OPEN(ch);if(/[\u05d0-\u05ea]/.test(b))bag.push(b);}));
    const ABC="אבגדהוזחטיכלמנסעפצקרשת";
    for(let i=0;i<g.length;i++)if(!g[i])g[i]=Math.random()<.6&&bag.length?bag[(Math.random()*bag.length)|0]:ABC[(Math.random()*ABC.length)|0];
    return {g:g,spots:spots};
  }
  function deal(){
    if(!G||G.over)return;
    if(G.board>=BOARDS){gameOver("find",G.score,G.done+" "+ngT("שרשים","shoroshim"));return;}
    paint();area.innerHTML="";
    let words=null,bd=null;
    for(let t=0;t<40&&!bd;t++){
      const bySh={};shuffle(keys.slice()).forEach(k=>{if(!bySh[W[k].sh])bySh[W[k].sh]=W[k];});
      words=Object.values(bySh).slice(0,PER);bd=build(words);}
    if(!bd){area.appendChild(el("div","note",tr().sThin));return;}
    const found={},tried={};let active=0,first=-1;
    const list=el("div","ngClues"),grid=el("div","ngGrid");grid.style.setProperty("--n",SIZE);grid.dir="rtl";
    const clueEls=words.map((w,i)=>{const b=el("button","ngClue",w.t);b.type="button";b.dir="rtl";
      b.onclick=()=>{if(found[i])return;active=i;paintClues();};list.appendChild(b);return b;});
    const cellEls=bd.g.map((ch,i)=>{const c=el("button","ngLetter",ch);c.type="button";
      c.onclick=()=>tap(i);grid.appendChild(c);return c;});
    area.append(list,grid);
    function paintClues(){clueEls.forEach((b,i)=>{b.classList.toggle("on",i===active&&!found[i]);
      b.classList.toggle("done",!!found[i]);
      if(found[i]){b.innerHTML="";b.appendChild(el("span",null,words[i].t));
        b.appendChild(el("b",null," · "+shTxt(words[i].sh)));}});}
    function line(a,b){
      const ra=(a/SIZE)|0,ca=a%SIZE,rb=(b/SIZE)|0,cb=b%SIZE;
      const dr=Math.sign(rb-ra),dc=Math.sign(cb-ca),n=Math.max(Math.abs(rb-ra),Math.abs(cb-ca));
      if(!(ra===rb||ca===cb||Math.abs(rb-ra)===Math.abs(cb-ca)))return null;
      const o=[];for(let i=0;i<=n;i++)o.push((ra+dr*i)*SIZE+ca+dc*i);return o;
    }
    function tap(i){
      if(G.over||G.paused)return;
      if(first<0){first=i;cellEls[i].classList.add("sel");return;}
      const a=first;first=-1;cellEls[a].classList.remove("sel");
      if(a===i)return;
      const ln=line(a,i);
      if(!ln){sBad();return;}
      const word=ln.map(j=>bd.g[j]).join("");
      const same=(s,cells)=>s.length===cells.length&&(s.every((x,j)=>x===cells[j])||s.every((x,j)=>x===cells[cells.length-1-j]));
      /* the line he drew is right if it is the hidden shoresh of the chosen
         word - or of another word still on the list, which he gets too */
      let hit=-1;
      const want=ngRootLetters(words[active].sh).join("");
      if(!found[active]&&(want===word||want===word.split("").reverse().join("")||same(bd.spots[active],ln)))hit=active;
      if(hit<0)words.forEach((w,j)=>{if(hit<0&&!found[j]&&(same(bd.spots[j],ln)))hit=j;});
      const w=words[hit<0?active:hit];
      const sk=skillsForShoresh(w).concat(SHLEVEL[w.sh]?["r_"+w.sh]:[]);
      const k=hit<0?active:hit;
      if(!tried[k]){tried[k]=1;mark(sk,hit>=0);arcHit(hit>=0,cellEls[i]);}
      if(hit<0){
        rememberMiss({q:w.t,right:shTxt(w.sh),opts:shuffle([w.sh].concat(optionsFor(w.sh,w).filter(x=>shTxt(x)!==shTxt(w.sh)).slice(0,3))).map(shTxt)});
        ln.forEach(j=>cellEls[j].classList.add("ngBad"));sBad();
        setTimeout(()=>ln.forEach(j=>cellEls[j].classList.remove("ngBad")),450);return;}
      found[hit]=1;G.done++;G.score+=10;sGood();
      const col=NG_COLORS[hit%NG_COLORS.length];
      ln.forEach(j=>{cellEls[j].classList.add("got");cellEls[j].style.background=col+"40";cellEls[j].style.borderColor=col;});
      arcadeBurst(cellEls[i],10);
      const nx=words.findIndex((_,j)=>!found[j]);
      if(nx<0){G.score+=15;arcadeToast(ngT("אַלע שרשים! +15","All found! +15"));G.board++;paint();setTimeout(deal,1000);}
      else{active=found[active]?nx:active;}
      paint();paintClues();
    }
    paintClues();
  }
  paint();sStart();deal();
}

/* ---- ChatGPT-built Lines and Shoresh search (2026-12-24) ----
   When js/games/flow.js / wordfind.js are loaded, these take over from the
   two games above. They only feed words in and turn answers into mastery. */
function ngEngineFonts(){
  const cs=getComputedStyle(document.documentElement);
  return {hebFont:cs.getPropertyValue("--f-heb")||"serif",uiFont:cs.getPropertyValue("--f-ui")||"system-ui"};
}
function ngSound(k){
  if(k==="good")sGood();else if(k==="bad")sBad();
  else if(k==="win"){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.15,"triangle",.09),i*70));}
  else if(k==="over")beep(392,.3,"triangle",.08);
}
function ngMount(key,make){
  host.appendChild(gameHead(gameName(key)));
  const box=el("div","ngEngineBox");host.appendChild(box);
  G={score:0,done:0,arcRight:0,arcTotal:0};
  const eng=make(box);
  if(!eng){box.appendChild(el("div","note",tr().sThin));return;}
  G.destroy=()=>eng.destroy();
  let was=false;
  G.tick=setInterval(()=>{if(!G)return;const p=!!G.paused;if(p!==was){was=p;p?eng.pause():eng.resume();}},120);
  sStart();
}
if(typeof gameFlow==="function"){const ngOldFlow=gameFlow;
gameFlow=function(){
  if(typeof createFlowGame!=="function")return ngOldFlow();
  if(makePairs(3).length<3){host.appendChild(gameHead(gameName("flow")));host.appendChild(el("div","note",tr().sThin));return;}
  ngMount("flow",box=>createFlowGame(box,Object.assign({lang:lang,sound:ngSound,
    getPairs:k=>makePairs(k),
    onConnect:(p,ok)=>{if(!G||G.over)return;if(ok)G.done++;mark(p.sk,ok);arcHit(ok,box);
      if(!ok)rememberMiss({q:p.a,right:p.b,opts:[p.b].concat(makePairs(3).map(x=>x.b).filter(x=>x!==p.b)).slice(0,4)});},
    onGameOver:r=>{if(!G||G.over)return;G.score=r.score;
      setTimeout(()=>{if(G&&!G.over)gameOver("flow",r.score,G.done+" "+tr().gPairs+(r.perfect?" · ★ "+r.perfect:""));},1200);}
  },ngEngineFonts())));
};}
if(typeof gameFind==="function"){const ngOldFind=gameFind;
gameFind=function(){
  if(typeof createWordFind!=="function")return ngOldFind();
  /* the shoroshim he is up to: from his journey, or else the shoresh levels */
  const pool=()=>{
    const sc=typeof jScope==="function"?jScope():null;let roots=[];
    if(sc&&sc.length)roots=sc.filter(id=>id.indexOf("r_")===0).map(id=>id.slice(2));
    if(roots.length<5){const live={};shSel.forEach(i=>SHSETS[i].roots.forEach(r=>live[r]=1));roots=roots.concat(Object.keys(live));}
    if(roots.length<5)SHSETS.forEach(st=>st.roots.forEach(r=>{if(roots.indexOf(r)<0)roots.push(r);}));
    return roots.filter(r=>ngRootLetters(r).length===3&&lvxRootWords(r).length);
  };
  if(pool().length<4){host.appendChild(gameHead(gameName("find")));host.appendChild(el("div","note",tr().sThin));return;}
  ngMount("find",box=>createWordFind(box,Object.assign({lang:lang,sound:ngSound,
    getWords:n=>{const rs=shuffle(pool().slice()),out=[],seen={};
      for(const r of rs){if(out.length>=n)break;const ans=ngRootLetters(r).join("");if(seen[ans])continue;seen[ans]=1;
        const ws=lvxRootWords(r),w=ws[(Math.random()*ws.length)|0];
        out.push({clue:w.t,answer:ans,reveal:w.t+" · "+shTxt(r),sk:SHLEVEL[r]?["r_"+r]:[],w:w,r:r});}
      return out;},
    onFind:(it,ok)=>{if(!G||G.over)return;if(ok)G.done++;if(it.sk.length)mark(it.sk,ok);arcHit(ok,box);
      if(!ok)rememberMiss({q:it.clue,right:shTxt(it.r),opts:shuffle([it.r].concat(optionsFor(it.r,it.w).filter(x=>shTxt(x)!==shTxt(it.r)).slice(0,3))).map(shTxt)});},
    onGameOver:r=>{if(!G||G.over)return;G.score=r.score;
      setTimeout(()=>{if(G&&!G.over)gameOver("find",r.score,G.done+" "+ngT("שרשים","shoroshim"));},1200);}
  },ngEngineFonts())));
};}

/* ---- Ball drop 2 (ChatGPT, 2026-12-24): words feed growing category balls.
   Stage 1 shoresh, stage 2 adds tense, stage 3 adds who (guf). A word can go
   into any active category it belongs to, so it is no longer 1-to-1. ---- */
function bd2Words(){
  /* every verb form whose tense and person are unambiguous, with its shoresh */
  const out=[],seen={};
  VERBS.forEach(v=>GROUPS.forEach(g=>TENSES.forEach((t,ti)=>v.f[g.id][t.id].forEach(f=>{
    if(seen[f])return;const ms=matchesFor(v,f);
    const ts={},ps={};ms.forEach(m=>{ts[m[1]]=1;ps[m[2]]=1;});
    if(Object.keys(ts).length!==1)return;seen[f]=1;
    const tags={sh:v.sh,t:TENSES[+Object.keys(ts)[0]].id};
    if(Object.keys(ps).length===1)tags.g=String(+Object.keys(ps)[0]+1);
    out.push({text:f,tags:tags});}))));
  /* and the words he knows from his journey that have a shoresh */
  const sc=typeof jScope==="function"?(jScope()||jFreeItems()):[];
  (sc||[]).filter(id=>id.indexOf("r_")===0).forEach(id=>{const r=id.slice(2);
    lvxRootWords(r).slice(0,4).forEach(w=>{if(!seen[w.t]){seen[w.t]=1;out.push({text:w.t,tags:{sh:r}});}});});
  return out;
}
function bd2Label(kind,value){
  if(kind==="sh")return shTxt(value);
  if(kind==="t"){const t=TENSES.filter(x=>x.id===value)[0];return t?t.he:value;}
  if(kind==="g")return PERSONS[(+value||1)-1]||value;
  return value;
}
function bd2Skill(kind,value){
  if(kind==="sh")return SHLEVEL[value]?["r_"+value]:[];
  if(kind==="t")return ["zman"];
  if(kind==="g")return ["guf"];
  return [];
}
if(typeof gameDrop==="function"){const bdOld=gameDrop;
gameDrop=function(){
  if(typeof createBallDrop2!=="function")return bdOld();
  const all=bd2Words();
  if(all.length<12){host.appendChild(gameHead(gameName("drop")));host.appendChild(el("div","note",tr().sThin));return;}
  const yi=lang==="yi";
  const stages=[{name:yi?"שורש":"Shoresh",kinds:["sh"],goal:5},
                {name:yi?"זמן":"Tense",kinds:["sh","t"],goal:6},
                {name:yi?"גוף":"Who",kinds:["sh","t","g"],goal:7}];
  /* a small rotating set of shoroshim on screen at a time, so the jar never floods */
  const roots=shuffle([...new Set(all.map(w=>w.tags.sh))]);
  let open=roots.slice(0,3),served=0;
  const pickWord=st=>{
    if(++served%10===0&&roots.length>open.length){open.shift();open.push(roots.find(r=>open.indexOf(r)<0));}
    let pool=all.filter(w=>open.indexOf(w.tags.sh)>=0);
    if(st>=1)pool=pool.filter(w=>w.tags.t).concat(all.filter(w=>w.tags.t&&open.indexOf(w.tags.sh)<0).slice(0,6));
    if(st>=2)pool=pool.filter(w=>w.tags.g);
    if(!pool.length)pool=all;
    const w=pool[(Math.random()*pool.length)|0];
    return {type:"word",text:w.text,tags:Object.assign({},w.tags)};
  };
  ngMount("drop",box=>createBallDrop2(box,Object.assign({lang:lang,stages:stages,
    sound:k=>{if(k==="drop")beep(330,.07,"triangle",.06);else if(k==="merge"||k==="good")sGood();
      else if(k==="combo"||k==="win"){[660,880,1100].forEach((f,i)=>setTimeout(()=>beep(f,.12,"triangle",.09),i*60));}
      else if(k==="bad")sBad();else if(k==="danger")beep(220,.25,"sawtooth",.05);else if(k==="over")beep(392,.3,"triangle",.08);},
    getBall:st=>{const S=stages[Math.min(st,stages.length-1)];
      if(Math.random()<.22){const kind=S.kinds[(Math.random()*S.kinds.length)|0];
        const w=pickWord(st);if(w.tags[kind])return {type:"cat",kind:kind,value:w.tags[kind],label:bd2Label(kind,w.tags[kind])};}
      return pickWord(st);},
    getCat:(kind,value)=>({type:"cat",kind:kind,value:value,label:bd2Label(kind,value)}),
    onMerge:e=>{if(!G||G.over)return;
      if(e.ok)G.done++;
      if(e.aimed||!e.ok){const sk=bd2Skill(e.kind,e.ok?e.value:(e.word&&e.word.tags?e.word.tags[e.kind]:e.value));
        if(sk.length)mark(sk,!!e.ok);arcHit(!!e.ok,box);
        if(!e.ok&&e.word)rememberMiss({q:e.word.text,right:bd2Label(e.kind,e.word.tags[e.kind]),
          opts:[bd2Label(e.kind,e.word.tags[e.kind]),bd2Label(e.kind,e.value)]});}},
    onGameOver:r=>{if(!G||G.over)return;G.score=r.score;
      setTimeout(()=>{if(G&&!G.over)gameOver("drop",r.score,(r.completed||0)+" ★ · "+tr().gChain+" ×"+(r.bestCombo||0));},1400);}
  },ngEngineFonts())));
};}
