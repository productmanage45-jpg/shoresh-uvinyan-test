"use strict";
/* ---------- the path (Duolingo-style) ----------
   His call, 2026-12-23: the home screen keeps the Studio cards, and each card
   opens that section as a path - round level buttons winding down the page,
   gold when done, the one he is on glowing with a big Start, the rest locked.
   The path owns nothing: every level is the same level the section page has,
   and Start runs exactly what the home door ran, for that level. */
let pathSec=null;          /* which section the path screen shows */
let pathFrom=null;         /* the section a lesson was opened from, for the way back */
const PATHS={
  levels:{v:0,he:"מיינע לעוועלס",en:"My levels",mixed:true,sets:()=>lvxBuild(),ids:st=>st.items,
    state:i=>lvxState(i),cap:()=>lvxSt().at,start:i=>lvxPrep(i)},
  words:{v:1,he:"ווערטער",en:"Words",sets:()=>VSETS,ids:st=>st.words.map(w=>"w_"+w.k),
    start:i=>{view=1;vwMode="quiz";vwReview=false;vsSel=[i];buildMq(true);return mq&&mq.length;}},
  shoresh:{v:2,he:"שרשים",en:"Shoroshim",sets:()=>SHSETS,ids:st=>st.roots.map(r=>"r_"+r),
    start:i=>{view=2;shSel=[i];dScope="r:all";buildQueue();fitShQueue(i);return dq&&dq.length;}},
  affix:{v:V_AFFIX,he:"תחיליות און סופיות",en:"Prefixes & endings",sets:()=>ASETS,ids:st=>aIdsOf(st),
    start:i=>{view=V_AFFIX;aLvl=[i];lsSet("asel",aLvl);syncAfx();aMode="afd";buildAq();return aq&&aq.length;}},
  verb:{v:3,he:"גוף און זמן",en:"Person & Tense",sets:()=>GSETS,ids:st=>gIdsOf(st),
    start:i=>{view=3;gLvl=[i];lsSet("gsel",gLvl);syncVg();vMode="drill";buildVq();return vq&&vq.length;}},
  binyan:{v:4,he:"בנינים",en:"Binyanim",sets:()=>BSETS,ids:st=>bIdsOf(st),
    start:i=>{view=4;bLvl=[i];lsSet("bsel",bLvl);syncBinPick();bMode="drill";buildBq();return bq&&bq.length;}},
  trop:{v:(typeof V_TROP!=="undefined"?V_TROP:9),he:"טעמים מפסיקים",en:"Stop signs",
    sets:()=>(typeof TSETS!=="undefined"?TSETS:[]),ids:st=>tIdsOf(st),
    start:i=>{view=V_TROP;tpLvl=[i];lsSet("tsel",tpLvl);tpMode="drill";tpBuild();return tpQ&&tpQ.length;}}
};
function openPath(sec){pathSec=sec;atHome=false;fromHome=true;subView="path";lessonOn=false;render();
  try{window.scrollTo({top:0});}catch(e){}}
function pathStart(sec,i){
  const P=PATHS[sec];if(!P)return;
  atHome=false;fromHome=true;subView=null;pathFrom=sec;
  const ok=P.start(i);lessonOn=!!ok;if(!ok)subView=null;render();
  try{window.scrollTo({top:0});}catch(e){}
}
/* the way back out of a lesson that the path opened */
function pathBack(){if(!pathFrom)return false;const s=pathFrom;pathFrom=null;openPath(s);return true;}
/* the section's colour, darkened until white writing on it is easy to read
   (the words band is a light blue that white text all but disappears on) */
function pathColor(v){
  let c=bandHex(v).slice();
  const lum=a=>{const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4);};
    return .2126*f(a[0])+.7152*f(a[1])+.0722*f(a[2]);};
  for(let k=0;k<12&&1.05/(lum(c)+.05)<3.4;k++)c=c.map(x=>Math.round(x*.88));
  return c;
}
function pathLevelState(P,sets,i){
  if(P.state)return P.state(i);
  const ids=P.ids(sets[i])||[];
  const m=ids.filter(id=>rec&&rec.skills[id]&&rec.skills[id].m).length;
  return {n:ids.length,m:m,done:ids.length>0&&m===ids.length};
}
function viewPath(){
  const P=PATHS[pathSec];if(!P||!rec){subView=null;atHome=true;viewHome();return;}
  const yi=lang==="yi",sets=P.sets();
  if(P.mixed)lvxCheck();
  const cap=P.cap?Math.min(P.cap(),sets.length-1):unlockedUpTo(sets,P.ids);
  const st=sets.map((s,i)=>pathLevelState(P,sets,i));
  /* the one he is on: the first open level not yet done */
  let cur=-1;
  if(P.mixed)cur=cap;
  else for(let i=0;i<=Math.min(cap,sets.length-1);i++)if(!st[i].done){cur=i;break;}
  const nDone=st.filter(x=>x.done).length;
  const c=pathColor(P.v),col="rgb("+c.join(",")+")";
  const wrap=el("div","pathView");wrap.style.setProperty("--pc",col);
  wrap.style.setProperty("--pcs","rgba("+c.join(",")+",.16)");

  /* the header: back, the name, how far along */
  const hd=el("div","pathHead");
  const bk=el("button","pathBackBtn");bk.type="button";bk.setAttribute("aria-label",yi?"צוריק":"Back");
  bk.appendChild(svg(yi?"M8.6 5.4L10 4l8 8-8 8-1.4-1.4L15.2 12z":"M15.4 5.4L14 4l-8 8 8 8 1.4-1.4L8.8 12z"));
  bk.onclick=()=>{subView=null;goHome();};hd.appendChild(bk);
  const ht=el("div","pathTitle");
  ht.appendChild(el("h1",null,yi?P.he:P.en));
  ht.appendChild(el("div","pathSub",(yi?"לעוועלס ":"Levels ")+nDone+" / "+sets.length+(yi?" געענדיגט":" done")));
  const bar=el("div","pathBar"),bf=el("i");bf.style.width=Math.round(100*nDone/Math.max(1,sets.length))+"%";
  bar.appendChild(bf);ht.appendChild(bar);hd.appendChild(ht);
  wrap.appendChild(hd);

  const body=el("div","pathBody");
  const road=el("div","pathRoad");
  const UNIT=P.mixed?3:5,SW=[0,1,1.4,1,0,-1,-1.4,-1];
  let curNode=null;
  sets.forEach((s,i)=>{
    if(i%UNIT===0){
      const u=Math.floor(i/UNIT)+1,last=Math.min(sets.length,i+UNIT);
      const ub=el("div","pathUnit");
      const ud=st.slice(i,last).filter(x=>x.done).length;
      ub.appendChild(el("b",null,(yi?"טייל ":"Unit ")+u));
      ub.appendChild(el("span",null,(yi?"לעוועלס ":"Levels ")+sets[i].n+"–"+sets[last-1].n+" · "+ud+"/"+(last-i)));
      road.appendChild(ub);
    }
    const x=st[i],locked=i>cap,isCur=i===cur;
    const row=el("div","pathRow");
    row.style.setProperty("--sx",SW[i%SW.length]);
    const b=el("button","pnode"+(x.done?" done":"")+(isCur?" cur":"")+(locked?" lock":""));b.type="button";
    const nm=(yi?s.he:s.en)||"";
    b.setAttribute("aria-label",(yi?"לעוועל ":"Level ")+s.n+(nm?" · "+nm:"")+(locked?(yi?" · פאַרשלאָסן":" · locked"):""));
    if(locked)b.appendChild(svg("M12 2a5 5 0 015 5v3h1a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2h1V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v3h6V7a3 3 0 00-3-3z"));
    else if(x.done)b.appendChild(svg("M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-.9z"));
    b.appendChild(el("span","pnum",String(s.n)));
    if(!locked&&!x.done&&x.m){b.style.setProperty("--pp",Math.round(100*x.m/x.n)+"%");b.classList.add("part");}
    if(isCur){
      const tip=el("span","pstart",yi?"הויב אָן":"START");row.appendChild(tip);curNode=row;
    }
    b.onclick=()=>{
      if(locked){pathToast(row,yi?("ענדיג קודם לעוועל "+sets[Math.max(0,i-1)].n):("Finish level "+sets[Math.max(0,i-1)].n+" first"));return;}
      pathStart(pathSec,i);};
    row.appendChild(b);
    if(nm&&!/^\d+$|^level\b|^לעוועל/i.test(nm.trim()))row.appendChild(el("span","pname",nm));
    road.appendChild(row);
  });
  body.appendChild(road);

  /* the side: what this section is, and the other ways in */
  const side=el("div","pathSide");
  const sc=el("div","pcard");
  sc.appendChild(el("div","pcardT",yi?"דיין שטאַנד":"Your progress"));
  const big=el("div","pcardBig",nDone+"<small>/"+sets.length+"</small>");big.innerHTML=nDone+"<small> / "+sets.length+"</small>";
  sc.appendChild(big);
  sc.appendChild(el("div","pcardS",yi?"לעוועלס געענדיגט":"levels finished"));
  if(cur>=0){const go=el("button","btn pgo",(yi?"לעוועל ":"Level ")+sets[cur].n+" · "+(yi?"הויב אָן":"Start"));go.type="button";
    go.onclick=()=>pathStart(pathSec,cur);sc.appendChild(go);}
  side.appendChild(sc);
  /* My levels: what is in HIS level - the level's own things, and what he
     carried up from the one before */
  if(P.mixed&&cur>=0){
    const ic=el("div","pcard");
    ic.appendChild(el("div","pcardT",(yi?"אין לעוועל ":"In level ")+sets[cur].n));
    const own=sets[cur].items,carry=lvxSt().carry||[];
    const list=el("div","lxlist");
    lvxItems(cur).forEach(id=>{const r=el("div","lxit"+(lvxM(id)?" ok":""));
      r.appendChild(el("span","lxk k"+lvxKind(id),lvxKind(id)==="w"?(yi?"וואָרט":"word"):lvxKind(id)==="r"?(yi?"שורש":"shoresh"):(yi?"שטיקל":"piece")));
      const t=el("span","lxt",lvxName(id));t.dir="rtl";r.appendChild(t);
      if(own.indexOf(id)<0)r.appendChild(el("span","lxcar",yi?"פון פריער":"carried"));
      if(lvxM(id))r.appendChild(el("span","lxck","✓"));
      list.appendChild(r);});
    ic.appendChild(list);
    ic.appendChild(el("div","pcardS",yi?"ביי 75% גייסטו ווייטער; וואָס בלייבט גייט מיט.":"At 75% you move up; what is left comes along."));
    side.appendChild(ic);
  }
  if(P.mixed){body.appendChild(side);wrap.appendChild(body);host.appendChild(wrap);
    if(curNode)setTimeout(()=>{try{const r=curNode.getBoundingClientRect();
      if(r.top>window.innerHeight*.7)window.scrollTo({top:window.scrollY+r.top-window.innerHeight*.4,behavior:"smooth"});}catch(e){}},60);
    return;}
  const oc=el("div","pcard");
  oc.appendChild(el("div","pcardT",yi?"נאָך וועגן":"More ways in"));
  const lk=(t,fn)=>{const a=el("button","plink",t);a.type="button";a.onclick=fn;oc.appendChild(a);};
  lk(yi?"זע אַלעס אין דעם טייל":"See the whole section",()=>{subView=null;atHome=false;fromHome=true;view=P.v;lessonOn=false;render();});
  lk(yi?"שפּיל מיט דעם":"Play a game with it",()=>{subView=null;atHome=false;fromHome=true;
    const T={words:"words",shoresh:"shoresh",affix:"affix",verb:"verb",binyan:"binyan",trop:"trop"}[pathSec];
    if(T){gTopic=T;lsSet("gtopic",T);}gSel=null;view=V_GAMES;lessonOn=false;render();});
  side.appendChild(oc);
  body.appendChild(side);
  wrap.appendChild(body);
  host.appendChild(wrap);
  if(curNode)setTimeout(()=>{try{const r=curNode.getBoundingClientRect();
    if(r.top>window.innerHeight*.7)window.scrollTo({top:window.scrollY+r.top-window.innerHeight*.4,behavior:"smooth"});}catch(e){}},60);
}
function pathToast(row,t){
  const o=row.querySelector(".ptoast");if(o)o.remove();
  const d=el("span","ptoast",t);row.appendChild(d);setTimeout(()=>{d.remove();},2200);
}
