"use strict";
let arcadeLevelsOpen=true;   /* open at first: the levels stay in sight above the games (coworker board, 2026-12-23) */
const arcText=(yi,en)=>lang==="yi"?yi:en;
function arcadeBurst(node,n=16){
 if(!node||!node.isConnected||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 if(!node.animate)return;const r=node.getBoundingClientRect();
 for(let i=0;i<n;i++){
  const p=el("i","arcSpark"),a=i*2.4,d=24+Math.random()*58;
  p.style.cssText="left:"+(r.left+r.width/2)+"px;top:"+(r.top+r.height/2)+"px;background:"+["#ffd043","#fff7ba","#60ffdf","#ff9151"][i%4];
  document.body.appendChild(p);
  p.animate([{transform:"scale(0.5)"},{transform:"translate("+Math.cos(a)*d+"px,"+Math.sin(a)*d+"px) scale(1.2)",offset:.54},{transform:"translate("+Math.cos(a)*d*1.35+"px,"+(Math.sin(a)*d*1.35+37)+"px) scale(0)",opacity:0}],{duration:540+Math.random()*220,easing:"ease-out"}).onfinish=()=>p.remove();
 }
}
function arcadeToast(text){
 const old=host.querySelector(".arcToast");if(old)old.remove();
 const t=el("div","arcToast",text);t.setAttribute("role","status");host.appendChild(t);setTimeout(()=>t.remove(),1250);
}
/* A callback belongs to the run that scheduled it, even during a rapid replay. */
function arcDelay(callback,ms){
 const owner=G;
 const fire=()=>{if(G!==owner)return;if(owner&&owner.paused){setTimeout(fire,90);return;}callback();};
 return setTimeout(fire,ms);
}
function arcadePause(){
 const g=G;if(!g||g.over||g.paused||!gSel||gSel==="pasuk")return;
 const modal=el("dialog","arcPause");
 if(!modal.showModal)return;
 const since=Date.now();g.paused=true;g.kL=g.kR=false;g.lastT=0;
 modal.appendChild(el("h2",null,arcText("אַ פּויזע","Paused")));
 const resume=el("button","btn",arcText("שפּיל ווייטער","Resume"));
 const exit=el("button","btn ghost",tr().gBack);
 const close=()=>{
   if(!g.paused)return;
   if(g.tEnd)g.tEnd+=Date.now()-since;
   g.paused=false;modal.close();modal.remove();g.dismiss=null;
 };
 resume.onclick=close;modal.oncancel=e=>{e.preventDefault();close();};
 exit.onclick=()=>{close();gStop();gSel=gStage=null;render();};
 g.dismiss=close;modal.append(resume,exit);document.body.appendChild(modal);modal.showModal();
}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&view===5)arcadePause();});
document.addEventListener("keydown",e=>{
 if(!G||G.over||G.paused||!gSel||view!==5||e.repeat||e.altKey||e.metaKey||e.ctrlKey||document.querySelector("dialog[open]")||e.target.closest("input,textarea,select"))return;
 if(e.key.toLowerCase()==="p"){e.preventDefault();arcadePause();return;}
 if(!/^[1-4]$/.test(e.key))return;
 const sel=gSel==="mine"?".mtun":gSel==="clock"?".bcopt":null;
 if(sel){const b=host.querySelectorAll(sel)[+e.key-1];if(b&&!b.disabled){e.preventDefault();b.click();}}
});
function arcHit(ok,source){
 if(!G||G.over)return;
 G.arcRun=ok?(G.arcRun||0)+1:0;G.arcBest=Math.max(G.arcBest||0,G.arcRun);
 G.arcRight=(G.arcRight||0)+(ok?1:0);G.arcTotal=(G.arcTotal||0)+1;
 if(!ok){if(G.r)rememberMiss(G.r);return;}
 arcadeBurst(source,10);
 if(G.arcRun%4===0){
   arcadeToast("✦ "+G.arcRun+" "+tr().streak);
   [523,659,784,1047].forEach((f,i)=>arcDelay(()=>beep(f,.18,"triangle",.085),i*66));
 }
}
function arcadeResult(key,score,note){
 const old=G||{},yi=lang==="yi",sky=key==="sky";
 const previous=gBest(key),record=gSaveBest(key,score);
 const before=arcTotal(),rating=arcGrade(key,old,score);
 if(typeof JRN!=="undefined"&&JRN&&JRN.kind==="level")jFinishLevel(rating);
 gSaveBest("stars_"+key,rating);
 const unlocked=arcPaints.find(x=>x[0]>before&&x[0]<=arcTotal());
 const high=Math.max(previous,score);
 gStop();G={over:true};
 host.innerHTML="";host.appendChild(gameHead(gameName(key)));
 const box=el("div","arcResult");
 const banner=el("div","arcBanner");
 if(sky){banner.append(skyScene(),skyCraft());}
 else if(["flow","drop","find"].indexOf(key)>=0){banner.classList.add("nocov");}
 else {const im=el("img");im.src=N2[key]?"newgames/img/world/"+N2[key].cover+".webp":ART+"cover_"+(key==="clockrun"?"clock":key)+".webp";im.alt="";banner.appendChild(im);}
 const stats=el("div","arcStats");
 const stars=el("div","arcStars");stars.setAttribute("aria-label",rating+"/3");
 for(let i=0;i<3;i++){let s=el("span",i<rating?"earned":"empty");s.innerHTML=skyStar();s.style.animationDelay=i*.13+"s";stars.appendChild(s);}
 stats.appendChild(stars);
 const title=el("h2",null,record?tr().gNewBest:rating===3?arcText("אויסגעצייכנט!","Excellent!"):arcText("דיין רעזולטאַט","Your score"));
 stats.appendChild(title);
 const scoreLine=el("div","arcTotal",String(score));
 scoreLine.appendChild(el("small",null,sky||["build","sort","flow","drop","find"].indexOf(key)>=0||N2[key]?arcText("פּונקטן","points"):tr().gRight));stats.appendChild(scoreLine);
 if(unlocked)stats.appendChild(el("div","newPlane",arcText("אַ נייער פליגער! ","Plane unlocked! ")+arcText(unlocked[2],unlocked[3])));
 if(note)stats.appendChild(el("p",null,note));
 const facts=el("div","arcFacts");
 facts.appendChild(el("span",null,tr().gBest+" "+high));
 if(old.arcBest)facts.appendChild(el("span",null,"⚡ "+old.arcBest+" "+tr().streak));
 if(old.arcTotal)facts.appendChild(el("span",null,"✓ "+Math.round(100*old.arcRight/old.arcTotal)+"%"));
 stats.appendChild(facts);
 const buttons=el("div","arcButtons"),again=el("button","btn",tr().gAgain),back=el("button","btn ghost",tr().gBack);
 again.onclick=()=>{gStop();sStart();render();};back.onclick=()=>{gStop();gSel=gStage=null;render();};
 if(typeof JRN!=="undefined"&&JRN){back.textContent=arcText("צוריק צום וועג","Back to the map");back.onclick=()=>{gStop();gSel=gStage=null;jBack();};}
 buttons.append(again,back);stats.appendChild(buttons);secondChance(old.misses,stats);box.append(banner,stats);host.appendChild(box);
 window.scrollTo({top:0});
 if(record||rating===3){sWin();confetti(55);}else{beep(392,.23,"triangle",.09);setTimeout(()=>beep(523,.29,"triangle",.09),105);}
}

/* Store just the high-water mark for each game alongside other personal bests.
   Replaying an easy round never adds a second copy of its stars. */
const arcTitles=["sky","mine","clockrun","match","catch","family","sort","build","flow","drop","find"];
const arcPaints=[
 [0,"#ff5135","רויט","Red"],
 [2,"#2485f4","בלוי","Blue"],
 [5,"#03bc8d","גרין","Jade"],
 [9,"#9152ee","לילאַ","Violet"],
 [15,"#ffba18","גאָלד","Gold"]
];
function arcTotal(){return arcTitles.reduce((sum,id)=>sum+gBest("stars_"+id),0);}
function arcPaint(){
 const pick=rec&&rec.guest?rec.arcPaint:lsGet("plane_"+(rec?rec.id:""));
 return arcPaints[pick]&&arcTotal()>=arcPaints[pick][0]?pick:0;
}
function arcGrade(id,g,score){
 if(g.n2)return g.n2stars||0;
 let target={mine:12,catch:g.goal||10,clockrun:12,match:20,build:10,family:8,sort:g.left||6,sky:9,flow:1600,drop:20,find:15}[id]||10;
 const done=id==="family"||id==="build"||id==="drop"||id==="find"?g.done:id==="sort"?Object.keys(g.filled||{}).length:id==="sky"?g.score:score;
 if(id==="sky"&&done===9)return 1+Number(g.stars>=8)+Number(g.stars>=16);
 if(id==="sky")return done>=3?1:0;
 return done>=target?3:done>=Math.ceil(target*.6)?2:done>=Math.min(3,Math.ceil(target*.3))?1:0;
}
function arcBadge(key){
 const n=gBest("stars_"+key);
 const badge=el("span","arcBadge","★".repeat(n)+"☆".repeat(3-n));badge.dir="ltr";
 badge.setAttribute("aria-label",n+"/3");return badge;
}
function arcHangar(){
 const wrap=el("div","hangar"),n=arcTotal(),next=arcPaints.find(p=>n<p[0]);
 const summary=el("div","hangarText");
 const stat=el("b",null,"★ "+n+" / "+arcTitles.length*3);stat.dir="ltr";summary.appendChild(stat);
 summary.appendChild(el("span",null,next?(lang==="yi"?"נאָך "+(next[0]-n)+" שטערן ביזן קומענדיקן פליגער":(next[0]-n)+" more "+(next[0]-n===1?"star":"stars")+" to unlock "+next[3]):arcText("אַלע פליגערס זענען אָפן!","All planes unlocked!")));
 wrap.appendChild(summary);
 const row=el("div","hangarRow");
 arcPaints.forEach(([cost,tint,yi,en],i)=>{
   const b=el("button","swatch");b.type="button";b.style.background=tint;
   b.title=arcText(yi,en)+" · "+cost+" ★";b.setAttribute("aria-label",b.title);
   b.setAttribute("aria-pressed",i===arcPaint()?"true":"false");
   if(i===arcPaint())b.appendChild(studioIcon("check"));
   if(n<cost){b.disabled=true;b.appendChild(svg(P_LOCK));}
   b.onclick=()=>{
     if(rec&&rec.guest)rec.arcPaint=i;else lsSet("plane_"+(rec?rec.id:""),i);
     sStart();render();
   };
   row.appendChild(b);
 });wrap.appendChild(row);return wrap;
}

/* Second chances are unscored. They reuse the exact prompt, highlighting and
   accepted answer from the round. Nothing here calls mark() or writes mastery. */
function rememberMiss(r){
 if(!G||!r||!r.opts||!r.opts.includes(r.right))return;
 const list=G.misses||(G.misses=[]);
 if(!list.some(x=>x.q===r.q&&x.right===r.right&&x.qlabel===r.qlabel))list.push(r);
}
function secondChance(list,stats){
 if(!list||!list.length)return;
 const panel=el("div","tryBox"),start=el("button","btn ghost",arcText("פּרוביר ווידער","Try missed questions")+" · "+list.length);
 let current=0;
 start.onclick=draw;panel.appendChild(start);stats.appendChild(panel);
 function draw(){
   panel.innerHTML="";
   if(current>=list.length){panel.appendChild(el("b",null,arcText("יעצט קענסטו זיי אַלע!","You got them all!")));sWin();arcadeBurst(panel);return;}
   const r=list[current],q=el("div","tryWord");
   if(r.qnode)q.appendChild(r.qnode());else q.textContent=r.q;
   panel.appendChild(el("small",null,(current+1)+" / "+list.length+" · "+(r.qlabel||topicName(gTopic))));
   panel.appendChild(q);
   const row=el("div","tryRow");panel.appendChild(row);
   shuffle([...new Set(r.opts)]).forEach(answer=>{
     const choice=el("button",null,answer);choice.type="button";choice.dir="auto";
     choice.onclick=()=>{
       if(answer!==r.right){choice.disabled=true;choice.classList.add("missed");sBad();return;}
       for(const button of row.children)button.disabled=true;
       choice.classList.add("solved");sGood();arcadeBurst(choice);current++;
       arcDelay(draw,750);
     };
     row.appendChild(choice);
   });
 }
}
