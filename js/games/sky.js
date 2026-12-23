"use strict";
/* A flight is three legs. Only a deliberate answer can affect mastery.
   The reflex rounds are optional bonus points, never wrong answers. */
function skyName(){return lang==="yi"?"פליג צווישן די שטערן":"Sky Riders";}
function skyCraft(){
 const craft=el("div","skyCraft paint"+arcPaint());craft.setAttribute("aria-hidden","true");
 craft.innerHTML=`<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="enamel" x2="0" y2="1"><stop stop-color="#ffb08b"/><stop offset=".23" stop-color="#ff563d"/><stop offset=".67" stop-color="#ef3421"/><stop offset="1" stop-color="#9e1424"/></linearGradient>
 <linearGradient id="brass" x2=".1" y2="1"><stop stop-color="#fff6a6"/><stop offset=".45" stop-color="#ffca32"/><stop offset="1" stop-color="#e07511"/></linearGradient>
 <linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#defcff"/><stop offset=".5" stop-color="#4cbcee"/><stop offset="1" stop-color="#16467d"/></linearGradient>
 </defs>
 <g stroke="#482948" stroke-width="2" stroke-linejoin="round">
 <path d="M80 61 55 16Q54 10 63 10L78 10 121 52Z" fill="url(#brass)"/>
 <path d="M90 70 111 94 123 73" stroke-width="5" fill="none"/>
 <circle cx="111" cy="95" r="10" fill="#203051"/><circle cx="111" cy="95" r="4" fill="#ccd4e6"/>
 <path d="M73 52Q82 13 111 30Q121 35 126 51Z" fill="url(#glass)"/>
 <path d="M94 28Q103 30 107 49" stroke="#184673" stroke-width="4" fill="none"/>
 <path d="M79 44Q83 35 91 33" stroke="#fff" stroke-width="3" fill="none"/>
 <path d="M16 59 9 28Q9 23 19 24L29 26 44 53Q102 36 137 45Q154 48 154 64Q153 90 94 82L26 69Q17 68 16 59Z" fill="url(#enamel)"/>
 <path d="M15 41 12 32 31 33 36 41Z" fill="#ffd455" stroke="none"/>
 <path d="M22 58Q63 54 136 67L136 74Q84 62 22 62Z" fill="#fff9dc" stroke="none"/>
 <path d="M135 45Q129 61 135 79L146 76Q153 60 146 48Z" fill="url(#brass)"/>
 <path d="M74 65 39 96Q35 101 44 102L64 101 117 69Q121 62 110 62Z" fill="url(#brass)"/>
 <path d="M55 82 79 90 88 85 64 75Z" fill="#ee4023" stroke="none"/>
 <path d="M37 58 14 72 4 71Q0 69 6 65L18 58Z" fill="url(#brass)"/>
 <path d="M120 51v7m5-6v7" stroke="#782127" stroke-width="3"/>
 <ellipse cx="156" cy="61" rx="6" ry="39" fill="#fff" opacity=".28" stroke="white"/>
 <path class="propeller" d="M155 62Q146 22 156 23Q162 24 157 62Q166 100 156 99Q150 96 155 62" fill="#364c69"/>
 <path d="M153 53Q178 61 153 70Z" fill="url(#brass)"/>
 </g></svg>`;return craft;
}
function skyStar(){
 return '<svg viewBox="0 0 50 50"><path d="M25 3 32 17 47 19 36 30 39 46 25 38 11 46 14 30 3 19 18 17Z" fill="#ffcd32" stroke="#fc8a17" stroke-width="3" stroke-linejoin="round"/><path fill="#fff6ab" d="M25 5 25 26 6 20 19 19Z"/><path fill="#ffac05" d="M25 26 45 20 35 30 38 44Z"/></svg>';
}
function skyScene(){
 const stage=el("div","skyWorld");
 stage.innerHTML='<div class="skySun"></div><div class="skyRange far"></div><div class="skyRange near"></div><div class="vapour"></div><div class="vapour close"></div>';
 return stage;
}
function skyFeature(){
 const yi=lang==="yi",b=el("button","skyFeature");b.type="button";
 b.appendChild(skyScene());b.appendChild(skyCraft());
 const title=el("span","skyName",skyName());b.appendChild(title);
 b.appendChild(el("span","skyIntro",yi?"פליג דורכן ריכטיגן רינג און כאַפּ די שטערן!":"Fly through the right rings and chase the stars!"));
 const go=el("span","skyLaunch",yi?"פליג!":"Take off");go.appendChild(studioIcon("arrow"));b.appendChild(go);
 b.appendChild(arcBadge("sky"));
 b.onclick=()=>{gSel="sky";sStart();render();};
 return b;
}
function gameSky(){
 const yi=lang==="yi",say=(a,b)=>yi?a:b;
 const leg=[say("אינדערפרי","Sunrise"),say("ביי דער שקיעה","Sunset"),say("ביינאַכט","Starlight")];
 const g=G={score:0,run:0,best:0,stars:0,lives:3,over:false,paused:false};
 host.appendChild(gameHead(skyName()));
 const frame=el("div","flight");
 const hud=el("div","skyHud"),level=el("b"),progress=el("div","skyRoute"),count=el("span","skyCoins"),lives=el("span","skyHearts");
 hud.append(level,progress,count,lives);
 const prompt=el("div","skyPrompt"),question=el("div","skyWord"),hint=el("div","skyHint");
 prompt.append(question,hint);prompt.setAttribute("aria-live","polite");
 const world=skyScene(),plane=skyCraft(),paths=el("div","skyPaths"),actions=el("div","skyAnswers"),notice=el("div","skyNotice");
 const trail=el("div","skyTrail");world.append(paths,trail,plane,notice,actions);
 frame.append(hud,prompt,world);host.appendChild(frame);
 const help=el("div","skyHelp",say("דריק אויף אַן ענטפער אָדער ניץ די נומערן 1, 2, 3.","Tap an answer or press 1, 2 or 3. Take your time."));
 host.appendChild(help);
 let round,last="",pending=null,phase="ask",y=.5,aim=.5,t=0,stamp=0,choice=0,coins=[],captured=0,section=0;
 const waves=[[1,0,0,1,2,2,1],[2,1,0,1,2,1,0],[0,2,1,2,0,1,2]];
 const labels=[say("אויבן","High"),say("אין מיטן","Middle"),say("אונטן","Low")];
 function refresh(){
   level.textContent=leg[section]+" · "+g.score+"/9";
   progress.innerHTML=Array.from({length:9},(_,i)=>'<i class="'+(i<g.score?'filled':'')+'"></i>').join('');
   count.innerHTML=skyStar()+' '+g.stars;
   lives.textContent="♥".repeat(g.lives)+"♡".repeat(3-g.lives);
   lives.setAttribute("aria-label",g.lives+say(" לעבנס"," lives"));
   world.dataset.leg=section;
 }
 function setMode(name){phase=name;t=0;world.dataset.phase=name;}
 function paintQuestion(){
   section=Math.min(2,Math.floor(g.score/3));refresh();
   if(pending&&g.score>=pending.after){round=pending.r;pending=null;}
   else for(let i=0;i<12;i++){round=makeRound(3);if(round.q!==last)break;}
   last=round.q;
   round.opts=shuffle([round.right,...shuffle([...new Set(round.opts)].filter(o=>o!==round.right)).slice(0,2)]);
   question.textContent="";if(round.qnode)question.appendChild(round.qnode());else question.textContent=round.q;
   hint.textContent=round.qlabel||topicName(gTopic);
   setMode("ask");notice.textContent="";aim=.5;
   help.textContent=say("קלייב אַ רינג. דריק אויף אים אָדער אויף זיין נומער.","Pick a ring. Tap it or press its number.");
   lanes(round.opts,false);
 }
 function lanes(opts,bonus){
   actions.innerHTML="";paths.innerHTML="";
   opts.forEach((opt,i)=>{
     const b=el("button","skyGate");b.type="button";b.dir="ltr";
     const ring=el("span","ring",String(i+1));
     const label=el("b",null,opt);label.dir="auto";
     b.append(ring,label);b.onclick=()=>choose(i);
     actions.appendChild(b);paths.appendChild(el("i"));
   });
   actions.classList.toggle("steering",bonus);
 }
 function choose(i){
   if(G!==g||g.over||g.paused||!actions.children[i])return;
   if(phase==="bonus"){
     aim=(i+.5)/3;
     [...actions.children].forEach((b,j)=>b.classList.toggle("aimed",i===j));return;
   }
   if(phase!=="ask")return;
   choice=i;aim=(i+.5)/round.opts.length;setMode("fly");
   [...actions.children].forEach((b,j)=>{b.disabled=true;b.classList.toggle("aimed",i===j);});
   beep(365,.18,"triangle",.07);
 }
 function resolve(){
   const ok=round.opts[choice]===round.right;
   mark(round.sk||[],ok);arcHit(ok);if(!ok)rememberMiss(round);setMode("feedback");
   [...actions.children].forEach((b,j)=>b.classList.add(round.opts[j]===round.right?"right":j===choice?"miss":"dim"));
   if(ok){
     g.score++;g.run++;g.best=Math.max(g.best,g.run);
     notice.textContent=g.run>=3?"×"+g.run+" !":say("ריכטיג!","Great!");
     arcadeBurst(plane);if(g.run%3===0)sWin();
   }else{
     g.run=0;g.lives--;pending={r:round,after:g.score+1};
     notice.textContent="✓ "+round.right;
   }
   refresh();
 }
 function bonus(){
   setMode("bonus");captured=0;notice.textContent="";
   question.textContent=say("כאַפּ די שטערן!","Star chase!");
   hint.textContent=say("פליג אַרויף און אַראָפּ","Steer up and down");
   help.textContent=say("דריק אויף אַ רייע אָדער ניץ די פיילן. 5 שטערן געבן אַ לעבן.","Tap a lane or use ↑ ↓. Catch 5 stars to restore a heart.");
   lanes(labels,true);choose(1);
   const flip=Math.random()<.5;
   coins=waves[section].map((row,i)=>{
     const e=el("span","skyStar");e.innerHTML=skyStar();
     const pos=((flip?2-row:row)+.5)/3;
     e.style.top=pos*100+"%";world.appendChild(e);
     return {e,pos,at:1.6+i*(.77-section*.075),done:false};
   });
 }
 function finish(){
   g.over=true;
   const pts=g.score*10+g.stars;
   gameOver("sky",pts,(g.score===9?say("געפלויגן ביזן סוף!","Flight complete!"):say("פּרוביר נאָך אַ מאָל","Try another flight"))+" · "+g.score+"/9 · ★ "+g.stars);
 }
 function flyStep(now){
   if(G!==g||g.over||!frame.isConnected)return;
   const dt=stamp?Math.min(.15,(now-stamp)/1000):0;stamp=now;
   if(!g.paused){
     t+=dt;
     const dy=aim-y;y+=dy*(1-Math.exp(-dt*12));
     const lift=phase==="fly"?Math.min(1,t/.52):phase==="feedback"?Math.max(0,1-t/.45):0;
     const x=17+lift*(world.clientWidth<580?28:45);
     plane.style.left=x+"%";plane.style.top=y*100+"%";
     plane.style.transform="translate(-50%,-50%) rotate("+Math.max(-24,Math.min(24,dy*105))+"deg)";
     trail.style.top=y*100+"%";trail.style.width=x+"%";
     if(phase==="fly"&&t>=.52)resolve();
     else if(phase==="feedback"&&t>(g.run ? .63:1.65)){
       if(!g.lives)return finish();
       if(g.run&&g.score%3===0)bonus();else paintQuestion();
     }else if(phase==="bonus"){
       for(const c of coins){
         if(c.done)continue;
         const cx=17+(c.at-t)*42;
         c.e.style.left=cx+"%";
         if(cx<=19){
           c.done=true;c.e.remove();
           if(Math.abs(c.pos-y)<.149){
             captured++;g.stars++;beep(520+captured*93,.17,"triangle",.12);
             arcadeBurst(plane,7);refresh();
           }
         }
       }
       if(coins.every(c=>c.done)){
         const extra=captured>=5&&g.lives<3;
         if(extra)g.lives++;
         refresh();notice.textContent="★ "+captured+" / 7"+(extra?"   +1 ♥":"");
         setMode("arrival");if(captured>=5)sWin();
       }
     }else if(phase==="arrival"&&t>1.2){if(g.score>=9)return finish();paintQuestion();}
   }
   g.raf=requestAnimationFrame(flyStep);
 }
 function key(e){
   if(G!==g||g.paused||g.over||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
   if(/^[123]$/.test(e.key)){e.preventDefault();choose(+e.key-1);}
   if(phase==="bonus"&&["ArrowUp","ArrowDown"].includes(e.key)){
     e.preventDefault();choose(Math.min(2,Math.max(0,Math.floor(aim*3)+(e.key==="ArrowUp"?-1:1))));
   }
 }
 document.addEventListener("keydown",key);g.put=()=>document.removeEventListener("keydown",key);
 paintQuestion();g.raf=requestAnimationFrame(flyStep);
}
