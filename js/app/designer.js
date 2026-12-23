"use strict";
/* ---------- the designer (admin only) ----------
   His call, 2026-12-23: a designer where he alone can change the colours,
   move things around and hide them, set the size and the corners, and pick a
   ready-made look. It is a panel over the live site, so every change shows at
   once on the real screens.
   Who may open it: on the real site, the admin and nobody else. On a copy
   with no database (the test copy) there is no admin to check, so it opens
   for a browser that was given the ?designer link once.
   Where it is kept: on this computer always; and in the database as
   design/site when there is one and he is the admin, so the site can use it. */
const DZ_DEF={
  light:{paper:"#F1F3E2",panel:"#FFFFFF",ink:"#161D3A",muted:"#606983",line:"#E1E5F0",accent:"#5046DB",
    hero1:"#3731BD",hero2:"#5546DE",hero3:"#7865EC"},
  dark:{paper:"#14122B",panel:"#1E1B3C",ink:"#EDEAFF",muted:"#A49DCC",line:"#383263",accent:"#A78BFA",
    hero1:"#4A33B8",hero2:"#5F3BC4",hero3:"#7A35A8"}
};
const DZ_SECS=[[1,"ווערטער","Words"],[2,"שורש","Shoresh"],[8,"תחיליות און סופיות","Prefixes & suffixes"],
  [3,"גוף און זמן","Person & Tense"],[4,"בנינים","Binyanim"],[9,"טעמים מפסיקים","Stop signs"],
  [0,"דער פסוק","The Posuk"],[5,"שפּילן","Games"],[6,"וואָס איך קען","Mastery"],[7,"כללים","Rules"]];
const DZ_LOOKS=[
  {k:"studio",he:"סטודיאָ",en:"Studio",d:null},
  {k:"olive",he:"אָליוו",en:"Olive",d:{light:{paper:"#E8F0E0",accent:"#4F7A28",hero1:"#3F6B1F",hero2:"#557F2A",hero3:"#7AA33F"}}},
  {k:"ocean",he:"ים",en:"Ocean",d:{light:{paper:"#E8F1FB",accent:"#1F6FB2",hero1:"#164E8A",hero2:"#1F6FB2",hero3:"#2E8BD6"}}},
  {k:"purple",he:"לילאַ",en:"Classic purple",d:{light:{paper:"#F1EEFB",accent:"#5B3DF5",hero1:"#5B3DF5",hero2:"#7C3AED",hero3:"#A638D4"}}},
  {k:"sunset",he:"זונען־אונטערגאַנג",en:"Sunset",d:{light:{paper:"#FFF3EA",accent:"#D9480F",hero1:"#C2410C",hero2:"#E8622B",hero3:"#F59F00"}}},
  {k:"night",he:"נאַכט",en:"Night sky",d:{light:{paper:"#E9ECF5",accent:"#2C3A6B",hero1:"#1B2446",hero2:"#2C3A6B",hero3:"#44548F"}}}
];
let DZ=dzLoad(), dzOpen=false, dzTab="looks";
const DZ_BAND0={};
function dzLoad(){const d=lsGet("design");return (d&&typeof d==="object")?d:{};}
function dzOK(){
  try{if(/[?&]designer\b/.test(location.search))lsSet("designer",true);}catch(e){}
  const A=window.SHORESH_AUTH;
  if(typeof AUTH!=="undefined"&&AUTH.configured)return !!(A&&A.isAdmin);
  return lsGet("designer")===true;
}
function dzSave(){lsSet("design",DZ);dzApply();render();
  if(typeof store!=="undefined"&&store.db&&window.SHORESH_AUTH&&SHORESH_AUTH.isAdmin){
    try{store.db.doc("design/site").set(DZ);}catch(e){}}}
/* the shared design, read once the database is up (admin's copy wins on
   his own computer, so what he is working on is never overwritten) */
async function dzPull(){
  if(typeof store==="undefined"||!store.db||lsGet("designmine"))return;
  try{const d=await store.db.doc("design/site").get();if(d&&d.exists){const x=d.data();
    if(x&&typeof x==="object"){DZ=x;lsSet("design",DZ);dzApply();render();}}}catch(e){}
}
function dzCss(){
  const o=[],vars=p=>{const m={paper:"--paper",panel:"--panel",ink:"--ink",muted:"--muted",line:"--line",
    accent:"--accent",hero1:"--hero1",hero2:"--hero2",hero3:"--hero3"};
    return Object.keys(p||{}).filter(k=>m[k]&&/^#[0-9a-fA-F]{6}$/.test(p[k])).map(k=>{
      let s=m[k]+":"+p[k];
      if(k==="accent")s+=";--accent-deep:"+p[k]+";--accent-soft:"+p[k]+"1F;--accent-glow:"+p[k]+"33";
      if(k==="panel")s+=";--panel2:"+p[k];
      return s;}).join(";");};
  const hero=p=>p&&(p.hero1||p.hero2||p.hero3)?"html .unit.d1{background:radial-gradient(ellipse at 73% 140%,#ffffff22,transparent 65%),linear-gradient(112deg,var(--hero1),var(--hero2) 53%,var(--hero3))}":"";
  const L=vars(DZ.light),D=vars(DZ.dark);
  /* html:root:not(...) outweighs every rule in the stylesheet, wherever the
     stylesheet sits in the page */
  if(L)o.push("@media (prefers-color-scheme:light){html:root:not([data-theme=\"dark\"]){"+L+"}}html:root[data-theme=\"light\"]:not(.x){"+L+"}");
  if(D)o.push("@media (prefers-color-scheme:dark){html:root:not([data-theme=\"light\"]){"+D+"}}html:root[data-theme=\"dark\"]:not(.x){"+D+"}");
  const h=hero(DZ.light)||hero(DZ.dark);if(h)o.push(h);
  if(DZ.radius)o.push("html:root:not(.x){--r:"+(+DZ.radius)+"px;--r-sm:"+Math.round(DZ.radius*.66)+"px}"+
    ".card,.fold,.door,.unit,.mcase,.homePaths,.hpTile,.pcard,.gtile{border-radius:"+(+DZ.radius)+"px!important}");
  if(DZ.font&&DZ.font!==100)o.push("html{font-size:"+(17*DZ.font/100).toFixed(2)+"px}");
  return o.join("\n");
}
function dzApply(){
  let s=document.getElementById("designcss");
  if(!s){s=document.createElement("style");s.id="designcss";document.head.appendChild(s);}
  s.textContent=dzCss();
  /* section colours: the band is rebuilt from the colour he picked */
  if(typeof BANDS!=="undefined"){
    BANDS.forEach((b,i)=>{if(!b)return;if(DZ_BAND0[i]===undefined)DZ_BAND0[i]=b.g;
      const c=DZ.sec&&DZ.sec[i];
      b.g=(c&&/^#[0-9a-fA-F]{6}$/.test(c))?"linear-gradient(135deg,"+c+","+dzLight(c)+")":DZ_BAND0[i];});
    if(typeof BANDC!=="undefined")Object.keys(BANDC).forEach(k=>delete BANDC[k]);
  }
}
function dzLight(h){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=x=>Math.min(255,Math.round(x+(255-x)*.25));
  return "#"+[f(r),f(g),f(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}
function dzBandHex(i){const m=/#([0-9A-Fa-f]{6})/.exec(DZ_BAND0[i]!==undefined?DZ_BAND0[i]:(BANDS[i]?BANDS[i].g:""));return m?"#"+m[1]:"#5B3DF5";}

/* ---- the home screen: order and hidden blocks ---- */
const DZ_HOME=[["prog","פאָרשריט־שטרייף","Progress bar"],["doors","הויפּט־קאַרטלעך","The main cards"],["paths","מיינע וועגן","My paths"],
  ["summary","ווערטער־סך־הכל","Words summary"],["medals","מעדאַלן","Medals"]];
const DZ_CARDS=[["dw","מיינע ווערטער","My words"],["d4","מיינע שרשים","My shoroshim"],
  ["d5","תחיליות און סופיות","Prefixes & endings"],["d2","חזר אויף וואָס איז שוואַך","Go over what is shaky"],["dpl","וואו האַלט איך","Where am I holding"]];
const DZ_TABS=[["learn","לערנען","Learn"],["5","שפּילן","Games"],["6","וואָס איך קען","Mastery"],["7","כללים","Rules"]];
/* an order saved before a block existed: the old big card "d1" is My words
   now ("dw"), and a block he has never placed goes where it normally sits
   (after the block it normally follows), not to the bottom */
function dzOrd(list,saved){const keys=list.map(x=>x[0]);
  const o=[];(saved||[]).forEach(k=>{if(k==="d1")k="dw";if(keys.indexOf(k)>=0&&o.indexOf(k)<0)o.push(k);});
  keys.forEach((k,i)=>{if(o.indexOf(k)>=0)return;
    let at=0;for(let j=i-1;j>=0;j--){const p=o.indexOf(keys[j]);if(p>=0){at=p+1;break;}}
    o.splice(at,0,k);});
  return o;}
function dzHome(){
  const H=DZ.home||{};
  const tag={prog:host.querySelector(".homeProg"),doors:host.querySelector(".doors"),paths:host.querySelector(".homePaths"),
    summary:host.querySelector(".wordSummary"),medals:host.querySelector(".mcase")};
  const ord=dzOrd(DZ_HOME,H.order),hide=H.hide||[];
  let anchor=tag.prog||tag.doors||tag.paths;if(!anchor)return;
  const parent=anchor.parentNode,marker=document.createComment("dz");parent.insertBefore(marker,anchor);
  ord.forEach(k=>{const n=tag[k];if(!n)return;parent.insertBefore(n,marker);n.style.display=hide.indexOf(k)>=0?"none":"";});
  marker.remove();
  const C=H.cards||{},cord=dzOrd(DZ_CARDS,C.order),chide=C.hide||[];
  if(tag.doors)Array.prototype.slice.call(tag.doors.children).forEach(n=>{
    const k=DZ_CARDS.map(x=>x[0]).filter(c=>n.classList.contains(c))[0];if(!k)return;
    n.style.order=String(cord.indexOf(k));if(chide.indexOf(k)>=0)n.style.display="none";});
  const T=DZ.text||{},t=lang==="yi"?T.titleYi:T.titleEn;
  if(t){const h1=host.querySelector(".dashHeading h1");if(h1)h1.textContent=t;}
}
function dzTabs(){
  const T=DZ.tabs||{},ord=dzOrd(DZ_TABS,T.order),hide=T.hide||[];
  Array.prototype.slice.call(tabsEl.children).forEach(b=>{
    const k=b.dataset.learn?"learn":b.dataset.v;const i=ord.indexOf(k);
    if(i>=0)b.style.order=String(i);
    b.style.display=hide.indexOf(k)>=0?"none":"";});
}

/* ---- the button and the panel ---- */
function dzButton(){
  let b=document.getElementById("designbtn");
  if(!dzOK()){if(b)b.remove();return;}
  if(!b){b=document.createElement("button");b.type="button";b.id="designbtn";b.className="sndbtn";
    b.appendChild(svg("M12 3a9 9 0 000 18c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7h2A5 5 0 0021.5 11 9 9 0 0012 3zM6.5 12a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm3-4a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm5 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm3 4a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"));
    b.onclick=()=>{dzOpen=!dzOpen;dzPanel();};
    const s=document.getElementById("setbtn");if(s&&s.parentNode)s.parentNode.insertBefore(b,s);else document.body.appendChild(b);}
  const yi=lang==="yi";b.title=yi?"דיזיין":"Design";b.setAttribute("aria-label",b.title);
}
function dzPanel(){
  let p=document.getElementById("dzpanel");
  if(!dzOpen||!dzOK()){if(p)p.remove();document.body.classList.remove("dzon");return;}
  const yi=lang==="yi",keepScroll=p?p.querySelector(".dzbody").scrollTop:0;
  if(p)p.remove();
  document.body.classList.add("dzon");
  p=el("div","dzpanel");p.id="dzpanel";p.setAttribute("dir",yi?"rtl":"ltr");
  const hd=el("div","dzhead");hd.appendChild(el("b",null,yi?"דער דיזיינער":"Designer"));
  hd.appendChild(el("span","dzonly",yi?"נאָר פאַר דיר":"Only you see this"));
  const x=el("button","dzx","×");x.type="button";x.setAttribute("aria-label",yi?"פאַרמאַך":"Close");
  x.onclick=()=>{dzOpen=false;dzPanel();};hd.appendChild(x);p.appendChild(hd);
  const tabs=el("div","dztabs");
  [["looks",yi?"מוסטערן":"Looks"],["colors",yi?"קאָלירן":"Colors"],["layout",yi?"אָרדענען":"Move & hide"],["text",yi?"טעקסט און גרייס":"Text & size"]].forEach(t=>{
    const b=el("button",null,t[1]);b.type="button";b.setAttribute("aria-pressed",dzTab===t[0]?"true":"false");
    b.onclick=()=>{dzTab=t[0];dzPanel();};tabs.appendChild(b);});
  p.appendChild(tabs);
  const body=el("div","dzbody");p.appendChild(body);
  const sect=t=>{body.appendChild(el("div","dzsec",t));};
  const set=(path,val)=>{lsSet("designmine",true);let o=DZ;for(let i=0;i<path.length-1;i++){o[path[i]]=o[path[i]]||{};o=o[path[i]];}
    if(val===null||val===undefined||val==="")delete o[path[path.length-1]];else o[path[path.length-1]]=val;dzSave();dzPanel();};
  const colorRow=(lab,path,def)=>{
    const r=el("label","dzrow");r.appendChild(el("span",null,lab));
    let cur=DZ;path.forEach(k=>{cur=cur&&cur[k];});
    const inp=document.createElement("input");inp.type="color";inp.value=(cur||def||"#000000").toLowerCase();
    inp.oninput=()=>{let o=DZ;for(let i=0;i<path.length-1;i++){o[path[i]]=o[path[i]]||{};o=o[path[i]];}
      o[path[path.length-1]]=inp.value.toUpperCase();lsSet("designmine",true);lsSet("design",DZ);dzApply();};
    inp.onchange=()=>{dzSave();dzPanel();};
    r.appendChild(inp);
    if(cur){const z=el("button","dzreset","↺");z.type="button";z.title=yi?"צוריק ווי געווען":"Back to how it was";
      z.onclick=(e)=>{e.preventDefault();set(path,null);};r.appendChild(z);}
    body.appendChild(r);};
  if(dzTab==="looks"){
    sect(yi?"קלייב אַ מוסטער":"Pick a ready-made look");
    const g=el("div","dzlooks");
    DZ_LOOKS.forEach(L=>{const b=el("button","dzlook");b.type="button";
      const c=L.d&&L.d.light||{},sw=el("span","dzsw");
      [c.paper||DZ_DEF.light.paper,c.hero1||DZ_DEF.light.hero1,c.accent||DZ_DEF.light.accent].forEach(h=>{const i=el("i");i.style.background=h;sw.appendChild(i);});
      b.appendChild(sw);b.appendChild(el("span",null,yi?L.he:L.en));
      if(DZ.look===L.k||(!DZ.look&&L.k==="studio"))b.classList.add("on");
      b.onclick=()=>{const keep={home:DZ.home,tabs:DZ.tabs,text:DZ.text,font:DZ.font,radius:DZ.radius};
        DZ=Object.assign({},keep,L.d?JSON.parse(JSON.stringify(L.d)):{});DZ.look=L.k;
        Object.keys(DZ).forEach(k=>{if(DZ[k]===undefined)delete DZ[k];});lsSet("designmine",true);dzSave();dzPanel();};
      g.appendChild(b);});
    body.appendChild(g);
    sect(yi?"אַלעס צוריק":"Start over");
    const rs=el("button","btn ghost dzwide",yi?"צוריק צום אָריגינאַל":"Reset everything to the original");rs.type="button";
    rs.onclick=()=>{if(rs.dataset.sure){DZ={};lsSet("designmine",true);dzSave();dzPanel();}
      else{rs.dataset.sure="1";rs.textContent=yi?"דריק נאָכאַמאָל צו באַשטעטיגן":"Tap again to confirm";}};
    body.appendChild(rs);
  }
  if(dzTab==="colors"){
    const mode=document.documentElement.getAttribute("data-theme")==="dark"||
      (!document.documentElement.getAttribute("data-theme")&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light";
    const mk=mode;
    const tg=el("div","dzseg");
    [["light",yi?"ליכטיג":"Light"],["dark",yi?"טונקל":"Dark"]].forEach(o=>{const b=el("button",null,o[1]);b.type="button";
      b.setAttribute("aria-pressed",mk===o[0]?"true":"false");b.onclick=()=>{themeSet(o[0]);dzPanel();};tg.appendChild(b);});
    body.appendChild(tg);
    body.appendChild(el("div","dznote",yi?"די קאָלירן ווערן געטוישט פאַר "+(mk==="dark"?"טונקל":"ליכטיג")+".":"You are changing the "+mk+" colors."));
    sect(yi?"די זייט":"The page");
    const D=DZ_DEF[mk];
    colorRow(yi?"הינטערגרונט":"Background",[mk,"paper"],D.paper);
    colorRow(yi?"קעסטלעך":"Boxes",[mk,"panel"],D.panel);
    colorRow(yi?"ליניעס":"Lines",[mk,"line"],D.line);
    colorRow(yi?"שריפט":"Text",[mk,"ink"],D.ink);
    colorRow(yi?"קליינע שריפט":"Small text",[mk,"muted"],D.muted);
    colorRow(yi?"הויפּט־קאָליר (קנעפּלעך)":"Main color (buttons)",[mk,"accent"],D.accent);
    sect(yi?"דער גרויסער קאַרטל":"The big card");
    colorRow(yi?"אָנהייב":"Start",[mk,"hero1"],D.hero1);
    colorRow(yi?"מיטן":"Middle",[mk,"hero2"],D.hero2);
    colorRow(yi?"סוף":"End",[mk,"hero3"],D.hero3);
    sect(yi?"יעדער טייל":"Each section");
    DZ_SECS.forEach(s=>{if(typeof BANDS==="undefined"||!BANDS[s[0]])return;colorRow(yi?s[1]:s[2],["sec",String(s[0])],dzBandHex(s[0]));});
  }
  if(dzTab==="layout"){
    const listEd=(title,list,path)=>{
      sect(title);
      let o=DZ;path.forEach(k=>{o=o&&o[k];});const cfg=o||{};
      const ord=dzOrd(list,cfg.order),hide=cfg.hide||[];
      const ul=el("div","dzlist");
      ord.forEach((k,i)=>{const it=list.filter(x=>x[0]===k)[0];
        const r=el("div","dzitem"+(hide.indexOf(k)>=0?" off":""));r.draggable=true;r.dataset.k=k;
        r.appendChild(el("span","dzgrip","⋮⋮"));r.appendChild(el("span","dzname",yi?it[1]:it[2]));
        const mv=(d)=>{const a=ord.slice();const j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];set(path.concat(["order"]),a);};
        const up=el("button","dzmini","▲");up.type="button";up.disabled=i===0;up.onclick=()=>mv(-1);
        const dn=el("button","dzmini","▼");dn.type="button";dn.disabled=i===ord.length-1;dn.onclick=()=>mv(1);
        const eye=el("button","dzmini",hide.indexOf(k)>=0?(yi?"באַהאַלטן":"Hidden"):(yi?"געוויזן":"Shown"));eye.type="button";
        eye.onclick=()=>{const h=hide.slice(),j=h.indexOf(k);if(j>=0)h.splice(j,1);else h.push(k);set(path.concat(["hide"]),h.length?h:null);};
        r.appendChild(up);r.appendChild(dn);r.appendChild(eye);
        r.ondragstart=e=>{e.dataTransfer.setData("text/plain",k);r.classList.add("drag");};
        r.ondragend=()=>r.classList.remove("drag");
        r.ondragover=e=>{e.preventDefault();r.classList.add("over");};
        r.ondragleave=()=>r.classList.remove("over");
        r.ondrop=e=>{e.preventDefault();const from=e.dataTransfer.getData("text/plain");if(!from||from===k)return;
          const a=ord.filter(x=>x!==from);a.splice(a.indexOf(k),0,from);set(path.concat(["order"]),a);};
        ul.appendChild(r);});
      body.appendChild(ul);};
    body.appendChild(el("div","dznote",yi?"שלעפּ צו טוישן דעם סדר, אָדער ניץ ▲ ▼.":"Drag to change the order, or use ▲ ▼."));
    listEd(yi?"די היים־זייט":"The home screen",DZ_HOME,["home"]);
    listEd(yi?"די קאַרטלעך אויף דער היים־זייט":"The cards on the home screen",DZ_CARDS,["home","cards"]);
    listEd(yi?"די קנעפּלעך אויבן":"The buttons along the top",DZ_TABS,["tabs"]);
    const go=el("button","btn ghost dzwide",yi?"גיי צו דער היים־זייט צו זען":"Go to the home screen to see it");go.type="button";
    go.onclick=()=>{goHome();};body.appendChild(go);
  }
  if(dzTab==="text"){
    sect(yi?"גרייס פון שריפט":"Text size");
    const fr=el("div","dzrange");const f=document.createElement("input");f.type="range";f.min="85";f.max="125";f.step="5";
    f.value=String(DZ.font||100);const fv=el("b",null,(DZ.font||100)+"%");
    f.oninput=()=>{fv.textContent=f.value+"%";DZ.font=+f.value===100?undefined:+f.value;if(DZ.font===undefined)delete DZ.font;lsSet("design",DZ);dzApply();};
    f.onchange=()=>{lsSet("designmine",true);dzSave();};fr.appendChild(f);fr.appendChild(fv);body.appendChild(fr);
    sect(yi?"ווי רונד די עקן":"How round the corners are");
    const rr=el("div","dzrange");const r=document.createElement("input");r.type="range";r.min="4";r.max="32";r.step="2";
    r.value=String(DZ.radius||18);const rv=el("b",null,(DZ.radius||18)+"px");
    r.oninput=()=>{rv.textContent=r.value+"px";DZ.radius=+r.value;lsSet("design",DZ);dzApply();};
    r.onchange=()=>{lsSet("designmine",true);dzSave();};rr.appendChild(r);rr.appendChild(rv);body.appendChild(rr);
    sect(yi?"דער קעפּל אויף דער היים־זייט":"The title on the home screen");
    const tx=(lab,key,ph)=>{const w=el("label","dzrow dztext");w.appendChild(el("span",null,lab));
      const i=document.createElement("input");i.type="text";i.value=(DZ.text&&DZ.text[key])||"";i.placeholder=ph;
      i.dir=key==="titleYi"?"rtl":"ltr";
      i.onchange=()=>set(["text",key],i.value.trim()||null);w.appendChild(i);body.appendChild(w);};
    tx("אידיש","titleYi","וואָס לערנען מיר היינט?");
    tx("English","titleEn","What shall we learn today?");
    const rs=el("button","btn ghost dzwide",yi?"גרייס און עקן צוריק":"Size and corners back to normal");rs.type="button";
    rs.onclick=()=>{delete DZ.font;delete DZ.radius;lsSet("designmine",true);dzSave();dzPanel();};body.appendChild(rs);
  }
  const ft=el("div","dzfoot",(typeof store!=="undefined"&&store.db&&window.SHORESH_AUTH&&SHORESH_AUTH.isAdmin)
    ?(yi?"געהיט פאַר דעם גאַנצן זייטל":"Saved for the whole site")
    :(yi?"געהיט אויף דעם קאָמפּיוטער":"Saved on this computer"));
  p.appendChild(ft);
  document.body.appendChild(p);
  try{p.querySelector(".dzbody").scrollTop=keepScroll;}catch(e){}
}
dzApply();
