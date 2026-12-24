"use strict";
/* ---------- three NEON games, beside the old ones (2026-12-24) ----------
   Orbs, Neon lines and Neon search were built whole by ChatGPT (Astra 6.3) and
   live in neon/ - no picture files, everything is drawn live. They do NOT
   replace Ball drop, Lines and Shoresh search: he wants to try them side by
   side first. The journey still plays the old ones. To take these out: drop
   this file, neon/, their script lines in index.html, and the N2 bits in
   mine.js and arcade.js. */
const N2={
  n2orbs:{yi:"קוילן",en:"Orbs",icon:P_STAR,ratio:480/714,make:()=>createFruitDrop,
    bg:"radial-gradient(circle at 30% 20%,#23306e,#090d22 70%)",
    syi:"צוויי וואָס געהערן צוזאַמען\nווערן איין גרעסערע.",sen:"Two that belong together\nbecome one bigger orb."},
  n2lines:{yi:"נעאָן־ליניעס",en:"Neon lines",icon:P_LINK,ratio:540/744,make:()=>createWaterLines,
    bg:"radial-gradient(circle at 30% 20%,#0d4a5c,#070f1e 70%)",
    syi:"פארבינד די ווערטער\nאון פיל אויס דאָס גאַנצע ברעט.",sen:"Connect the pairs and\nfill the whole board."},
  n2search:{yi:"נעאָן־זוכער",en:"Neon search",icon:P_SPROUT,ratio:540/776,make:()=>createRootSearch,
    bg:"radial-gradient(circle at 30% 20%,#46206e,#0d0920 70%)",
    syi:"געפין דעם שורש\nאין די אותיות.",sen:"Find the shoresh\nin the letters."}
};
const n2Lv={};                       /* the level picked by hand, per game */
function n2Name(k){return N2[k]?(lang==="yi"?N2[k].yi:N2[k].en):"";}
function n2Count(){return Math.min(48,lvxBuild().length);}
function n2Level(k){return n2Lv[k]||Math.max(1,Math.min(n2Count(),lvxSt().at+1));}

/* one journey item, as {a:[Hebrew...], b:answer} */
function n2Item(id){
  const yi=lang==="yi",kind=lvxKind(id);let a=[],b="",k="w";
  if(kind==="w"){const w=lvxWord(id.slice(2));if(!w)return null;a=[w.t];b=teitch(w);}
  else if(kind==="r"){k="s";a=shuffle(lvxRootWords(id.slice(2)).slice()).slice(0,4).map(w=>w.t);b=shTxt(id.slice(2));}
  else{const x=AFFIX.filter(z=>z.id===id)[0];if(!x)return null;k=x.g==="pre"?"p":"e";
    const ex=typeof AFXEX!=="undefined"&&AFXEX[x.k]&&AFXEX[x.k].length?AFXEX[x.k]:(x.cx||x.ex||[]);
    a=shuffle(ex.slice()).slice(0,4);b=yi?x.yi:x.en;}
  a=a.filter((t,i)=>t&&a.indexOf(t)===i);
  if(!a.length||!b)return null;
  return {id:id,kind:k,a:a,b:String(b),sk:[id],mastered:lvxM(id)};
}
/* this level's own items first, then the ones he met before it. No text may
   belong to two items, or a right answer would be counted wrong. */
function n2Items(n,max,test){
  let own=lvxItems(n-1).slice(),before=[];
  for(let j=n-2;j>=0&&before.length<(test?1e4:60);j--)before=before.concat(lvxItems(j));
  let after=[];for(let j=n;j<Math.min(n+3,lvxBuild().length);j++)after=after.concat(lvxItems(j));
  const out=[],used={};
  for(const id of shuffle(own).concat(shuffle(before),after)){
    if(out.length>=max)break;
    if(out.some(o=>o.id===id))continue;
    const it=n2Item(id);if(!it||(test&&!test(it)))continue;
    if(used[it.b]||sayClash(out,it.b))continue;
    it.a=it.a.filter(t=>!used[t]);if(!it.a.length)continue;
    used[it.b]=1;it.a.forEach(t=>used[t]=1);out.push(it);
  }
  return out;
}
function sayClash(out,b){
  if(typeof sayParts!=="function")return false;
  const p=sayParts(b);return out.some(o=>sayParts(o.b).some(x=>p.indexOf(x)>=0));
}
function n2Open(t){return splitLetters(String(t)).map(NG_OPEN).filter(c=>/[א-ת]/.test(c)).join("");}
function n2Words(n,max){
  if(n<=3)return n2Items(n,max*3,it=>it.kind==="w").map(it=>({clue:it.b,answer:n2Open(it.a[0]),reveal:it.a[0],id:it.id,kind:"w",sk:it.sk}))
    .filter(x=>x.answer.length>=2&&x.answer.length<=6).filter((x,i,l)=>l.findIndex(y=>y.answer===x.answer)===i).slice(0,max);
  return n2Items(n,max,it=>it.kind==="s"&&ngRootLetters(it.id.slice(2)).length===3)
    .map(it=>({clue:it.a[0],answer:ngRootLetters(it.id.slice(2)).join(""),reveal:it.b,id:it.id,kind:"s",sk:it.sk}));
}
function n2Miss(q,right,others){
  rememberMiss({q:q,right:right,opts:shuffle([right].concat(others.filter((x,i)=>x!==right&&others.indexOf(x)===i).slice(0,3)))});
}
function n2Game(key){
  const D=N2[key],yi=lang==="yi",n=n2Level(key);
  host.appendChild(gameHead(n2Name(key)));
  /* any level can be opened here, so the games can be looked over */
  const bar=el("label","n2lvl",yi?"לעוועל ":"Level "),sel=document.createElement("select");
  for(let i=1;i<=n2Count();i++)sel.appendChild(new Option(String(i),i));
  sel.value=n;sel.onchange=()=>{n2Lv[key]=+sel.value;gStop();render();};
  bar.appendChild(sel);host.appendChild(bar);
  const box=el("div","n2box");box.style.setProperty("--ratio",D.ratio);host.appendChild(box);
  const thin=()=>{box.appendChild(el("div","note",tr().sThin));};
  if(typeof D.make!=="function"||n2Items(n,6).length<4)return thin();
  G={score:0,done:0,arcRight:0,arcTotal:0,n2:true};
  let last=[];
  const right=sk=>{G.done++;mark(sk,true);arcHit(true,box);};
  const wrong=sk=>{mark(sk,false);arcHit(false,box);};
  const live=()=>G&&!G.over&&G.n2;
  const over=(r,note)=>{if(!live())return;G.score=r.score;G.n2stars=r.win===false?0:r.stars;
    setTimeout(()=>{if(live())gameOver(key,r.score,note);},1300);};
  const eng=D.make()(box,Object.assign({lang:lang,level:{n:n,stage:jStageOf(n-1)+1},
    sound:k=>{if(k==="step")beep(520,.04,"sine",.03);else if(k==="drop")beep(330,.07,"triangle",.06);
      else if(k==="merge")sGood();
      else if(k==="combo")[660,880,1100].forEach((f,i)=>setTimeout(()=>beep(f,.12,"triangle",.09),i*60));
      else if(k==="danger")beep(220,.25,"sawtooth",.05);else ngSound(k);},
    /* Orbs: only a merge he aimed, between two different texts, shows he knew it */
    getItems:()=>last=n2Items(n,14),
    onMerge:e=>{if(!live())return;
      if(!e.ok){wrong(e.item.sk);n2Miss(e.item.a[0],e.item.b,last.map(x=>x.b));}
      else if(e.aimed&&e.learned)right(e.item.sk);},
    getPairs:k=>last=n2Items(n,k).map(it=>({a:it.a[0],b:it.b,sk:it.sk,id:it.id})),
    onConnect:(p,ok)=>{if(!live())return;if(ok)right(p.sk);else{wrong(p.sk);n2Miss(p.a,p.b,last.map(x=>x.b));}},
    getWords:k=>last=n2Words(n,k),
    onFind:(it,ok)=>{if(!live())return;if(ok)right(it.sk);else{wrong(it.sk);n2Miss(it.clue,it.reveal,last.map(x=>x.reveal));}},
    onGameOver:r=>over(r,(yi?"לעוועל ":"Level ")+n)
  },ngEngineFonts()));
  G.destroy=()=>eng.destroy();
  let was=false;
  G.tick=setInterval(()=>{if(!G)return;const p=!!G.paused;if(p!==was){was=p;p?eng.pause():eng.resume();}},120);
  sStart();
}
