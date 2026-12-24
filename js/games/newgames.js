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
function gameDrop(){
  host.appendChild(gameHead(gameName("drop")));
  if(makePairs(4).length<4){host.appendChild(el("div","note",tr().sThin));return;}
  const COLS=5,ROWS=7,GOAL=20;
  const hud=el("div","hud");
  const pScore=el("span","pill"),pGoal=el("span","pill"),pBest=el("span","pill",tr().gBest+": "+gBest("drop"));
  const chain=el("span","chain");chain.hidden=true;
  hud.append(pScore,pGoal,chain,pBest);host.appendChild(hud);
  host.appendChild(el("div","note",ngT("קלאַפּ אויף אַ זייל. לאָז דעם באַל פאַלן לעבן זיין פאָר, און ביידע פאַרשווינדן.",
    "Tap a column. Drop the ball next to its partner and both vanish.")));
  const next=el("div","ngNext");host.appendChild(next);
  const pit=el("div","ngPit");pit.style.setProperty("--c",COLS);host.appendChild(pit);
  G={score:0,done:0,run:0,best:0,drops:0,grid:[],cur:null,busy:false,arcRight:0,arcTotal:0};
  for(let c=0;c<COLS;c++)G.grid.push([]);          /* each column, bottom first */
  const pool=[];                                   /* pairs still in play */
  const paint=()=>{pScore.innerHTML="<b>"+G.score+"</b> "+ngT("פונקטן","points");
    pGoal.textContent=G.done+" / "+GOAL;pGoal.dir="ltr";
    chain.hidden=G.run<2;chain.textContent="×"+G.run;};
  const onBoard=()=>{const o=[];G.grid.forEach(col=>col.forEach(b=>o.push(b)));return o;};
  function newBall(){
    const here=onBoard();
    /* singles on the board whose partner has not come yet */
    const waiting=here.filter(b=>!here.some(x=>x!==b&&x.pid===b.pid));
    const pPartner=Math.max(.38,.62-G.drops*.008);
    if(waiting.length&&Math.random()<pPartner){
      const b=waiting[(Math.random()*waiting.length)|0];
      return {pid:b.pid,side:b.side==="a"?"b":"a",p:b.p};}
    const used={};here.forEach(b=>{used[b.p.a]=1;used[b.p.b]=1;});
    const fresh=makePairs(6).filter(p=>!used[p.a]&&!used[p.b]&&
      !here.some(b=>sayParts(b.side==="a"?b.p.b:b.p.a).some(x=>sayParts(p.b).indexOf(x)>=0)));
    const p=fresh.length?fresh[0]:makePairs(1)[0];
    const pid=pool.length;pool.push(p);
    return {pid:pid,side:Math.random()<.5?"a":"b",p:p};
  }
  const txt=b=>b.side==="a"?b.p.a:b.p.b;
  function ballEl(b,cls){const d=el("div","ngBall"+(cls?" "+cls:""));
    const t=el("span");ngLbl(t,txt(b));d.appendChild(t);
    d.style.setProperty("--h",(b.pid*67)%360);return d;}
  function draw(fresh){
    next.innerHTML="";next.appendChild(el("span","ngNextL",ngT("דער קומענדיגער:","Next:")));
    if(G.cur)next.appendChild(ballEl(G.cur,"big"));
    pit.innerHTML="";
    for(let c=0;c<COLS;c++){
      const col=el("button","ngCol");col.type="button";
      col.setAttribute("aria-label",String(c+1));
      for(let r=ROWS-1;r>=0;r--){
        const b=G.grid[c][r];const s=el("div","ngSlot");
        if(b)s.appendChild(ballEl(b,b===fresh?"fall":""));
        col.appendChild(s);}
      if(G.grid[c].length>=ROWS)col.disabled=true;
      col.onclick=()=>drop(c);
      pit.appendChild(col);}
  }
  const nbrs=(c,r)=>[[c-1,r],[c+1,r],[c,r-1],[c,r+1]].filter(([x,y])=>x>=0&&x<COLS&&y>=0&&G.grid[x][y]);
  function findPartner(b){
    for(let c=0;c<COLS;c++)for(let r=0;r<G.grid[c].length;r++){
      const x=G.grid[c][r];if(x!==b&&x.pid===b.pid)return [c,r];}
    return null;
  }
  function reachable(pc,pr){
    /* could he have landed right beside the partner this turn? */
    for(let c=0;c<COLS;c++){const r=G.grid[c].length;if(r>=ROWS)continue;
      if((Math.abs(c-pc)===1&&r===pr)||(c===pc&&r===pr+1))return true;}
    return false;
  }
  function drop(c){
    if(G.over||G.paused||G.busy||!G.cur)return;
    if(G.grid[c].length>=ROWS)return;
    const b=G.cur,part=findPartner(b),couldHave=part?reachable(part[0],part[1]):false;
    const r=G.grid[c].length;G.grid[c].push(b);G.drops++;G.cur=null;
    const hit=nbrs(c,r).find(([x,y])=>G.grid[x][y].pid===b.pid);
    draw(b);
    if(hit){
      mark(b.p.sk,true);arcHit(true,pit);
      G.run++;G.best=Math.max(G.best,G.run);G.busy=true;
      setTimeout(()=>{
        G.grid[c].splice(G.grid[c].indexOf(b),1);
        const [hx,hy]=hit;G.grid[hx].splice(hy,1);
        G.done++;G.score+=10*Math.min(G.run,5);sGood();paint();
        if(G.done>=GOAL){G.busy=false;arcadeBurst(pit,26);
          gameOver("drop",G.score,G.done+" "+tr().gPairs+" · "+tr().gChain+" ×"+G.best);return;}
        G.busy=false;G.cur=newBall();draw();
      },380);
      return;
    }
    if(part&&couldHave){
      /* the partner was there and he could have reached it - that is a miss */
      mark(b.p.sk,false);arcHit(false,pit);
      rememberMiss({q:txt(b),right:b.side==="a"?b.p.b:b.p.a,
        opts:[...new Set(onBoard().filter(x=>x!==b).map(x=>txt(x)).concat([b.side==="a"?b.p.b:b.p.a]))].slice(0,4)});
      G.run=0;sBad();
    }else beep(330,.08,"triangle",.05);
    paint();
    if(G.grid.every(col=>col.length>=ROWS)){
      gameOver("drop",G.score,G.done+" "+tr().gPairs+" · "+tr().gChain+" ×"+G.best);return;}
    G.cur=newBall();draw();
  }
  /* start with a few singles on the floor so the first drop can match */
  for(let i=0;i<4;i++){const b=newBall();G.grid[(Math.random()*COLS)|0].push(b);}
  G.cur=newBall();paint();sStart();draw();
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
