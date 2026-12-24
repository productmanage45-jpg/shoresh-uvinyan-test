"use strict";
/* Ball drop 2 - built by ChatGPT (Astra 6.3) for this site, 2026-12-24. Fed by newgames.js. */
function createBallDrop2(container, opts) {
  "use strict";
  const c=document.createElement("canvas"),g=c.getContext("2d"),events=new AbortController();
  const yi=opts.lang==="yi",T=(a,b)=>yi?b:a, W=460,H=660,left=23,right=437,floor=632,spawn=147,line=212;
  const stages=opts.stages, balls=[],fx=[],keys=new Set(),rand=Math.random,
    stage=()=>stages[index],active=k=>stage().kinds.includes(k),
    word=b=>b.type==="word", clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),
    radius=b=>word(b)?34:[37,40,46,53,60,69][b.count],
    names={t:{avar:"עָבָר",hove:"הֹוֶה",asid:"עָתִיד"},g:{1:"גּוּף רִאשׁוֹן",2:"גּוּף שֵׁנִי",3:"גּוּף שְׁלִישִׁי"}};
  c.style.cssText="display:block;width:100%;max-width:520px;aspect-ratio:460/660;margin:auto;touch-action:none;user-select:none;cursor:crosshair;border-radius:26px";
  c.tabIndex=0;c.setAttribute("aria-label",T("Word drop. Arrows to aim, space to drop","ווערטער שפיל"));
  container.append(c);
  let index=0,time=0,progress=0,score=0,shown=0,best=0,combo=0,completed=0,
    lastHit=-10,shake=0,risk=0,aim=W/2,ready=0,current,next,recent,pointer=null,
    pool=[],intro=-10,hint="",ending=null,ended=false,paused=false,dead=false,
    raf,prev,acc=0,audio;
  function sound(kind){
    if(opts.sound)return opts.sound(kind);
    if(!audio)return;
    const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime,
      [a,b,d]={drop:[290,110,.085],merge:[680,1120,.2],combo:[820,1510,.26],
        danger:[285,135,.18],over:[480,105,.45]}[kind];
    o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d*.7);
    v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.08,t+.008);
    v.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(v).connect(audio.destination);o.start();o.stop(t+d);
  }
  function unlock(){
    if(!opts.sound&&window.AudioContext){
      audio ||= new AudioContext();
      if(audio.state==="suspended")audio.resume();
    }
  }
  function category(kind,value){
    return opts.getCat?.(kind,value)||{type:"cat",kind,value,
      label:names[kind]?.[value]||String(value).replaceAll("-","")};
  }
  function make(data,x=0,y=spawn){
    const b={...data,data,x,y,count:0,u:0,v:0,high:0,lock:0,hit:-9,wrong:false};
    b.r=radius(b);return b;
  }
  // A shared root takes precedence when several tags match.
  function match(a,b){
    if(!word(a))return word(b)&&active(a.kind)&&b.tags[a.kind]===a.value?a.kind:null;
    if(!word(b))return match(b,a);
    return stage().kinds.find(k=>a.tags[k]!=null&&a.tags[k]===b.tags[k]);
  }
  function choose(){
    const live=balls.filter(b=>b.count<5),cats=live.filter(b=>!word(b)),words=live.filter(word);
    const cap=index?4:3,prefer=rand()<.61||live.length>8;
    const duplicate=b=>cats.some(a=>a.kind===b.kind&&a.value===b.value);
    const open=new Set(live.map(b=>word(b)?b.tags.sh:b.kind==="sh"?b.value:null).filter(Boolean));
    if(words.length>=4&&cats.length<cap){
      for(const k of stage().kinds)for(const w of words){
        const v=w.tags[k];
        if(v!=null&&words.filter(a=>a.tags[k]===v).length>=2&&!duplicate({kind:k,value:v}))
          return make(category(k,v));
      }
    }
    // Bounded lookahead. Keep unused candidates for later turns.
    let bestAt=-1,rank=-Infinity;
    for(let j=0;j<12;j++){
      if(j>=pool.length){
        if(j>0&&!live.length)break;
        const data=opts.getBall(index);
        if(!data)break;
        pool.push(data);
      }
      const b=pool[j];
      if(!word(b)&&!active(b.kind))continue;
      const compatible=live.some(a=>match(a,b)),sh=word(b)?b.tags.sh:b.kind==="sh"?b.value:null;
      const penalty=(!word(b)&&(duplicate(b)||cats.length>=cap)?9:0)+
        (sh&&open.size>=cap&&!open.has(sh)&&!compatible?6:0);
      const quality=(compatible===prefer?3:0)-penalty;
      if(quality>rank){rank=quality;bestAt=j}
      if(quality===3)break;
    }
    if(bestAt<0)return null;
    if(rank<0&&pool.length>=10&&words.length&&cats.length<cap){
      for(const k of stage().kinds)for(const w of words)if(w.tags[k]!=null&&!duplicate({kind:k,value:w.tags[k]}))return make(category(k,w.tags[k]));
    }
    const data=pool.splice(bestAt,1)[0];
    
    return make(data);
  }
  function drop(){
    if(paused||dead||ended||ending||!current||time<ready)return;
    if(balls.some(b=>Math.hypot(aim-b.x,spawn-b.y)<b.r+current.r-1))return;
    unlock();recent=current;recent.x=aim;recent.born=time;recent.v=58;balls.push(recent);
    current=next;next=current&&choose();ready=time+Math.max(.29,.43-index*.045);sound("drop");
  }
  function advance(){
    if(++progress<stage().goal)return;
    if(index===stages.length-1){ending={t:time,win:true};return}
    const old=stage().kinds;index++;progress=0;intro=time;
    const added=stage().kinds.find(k=>!old.includes(k));
    hint=stage().hint||({t:T("New! Tense • past, present, future","ניי! צייט • עבר, הוה, עתיד"),
      g:T("New! Person • first, second, third","ניי! גוף • ראשון, שני, שלישי")})[added]||stage().name;
    const addedCat=added&&balls.find(b=>word(b)&&b.tags[added]!=null);
    if(addedCat&&!balls.some(b=>b.kind===added&&b.value===addedCat.tags[added])){
      if(next)pool.unshift(next.data);
      next=make(category(added,addedCat.tags[added]));
    }else if(!next)next=choose();
    if(!current){current=next;next=current&&choose()}
  }
  function aimed(b){return b===recent&&time-b.born<=1.5}
  function merge(a,b,kind){
    const both=word(a)&&word(b),w=word(a)?a:b,other=w===a?b:a,value=w.tags[kind];
    const target=both?make(category(kind,value),(a.x+b.x)/2,(a.y+b.y)/2):other;
    const words=both?[w,other]:[w],direct=aimed(a)||aimed(b);
    const reports=words.map(z=>({word:z.data,kind,value,ok:true,aimed:both?aimed(z):direct}));
    for(const z of words){
      balls.splice(balls.indexOf(z),1);
      fx.push({type:"pull",t:time,z,target});
    }
    if(both)balls.push(target);
    if(direct)recent=null;
    target.count+=words.length;target.hit=time;target.lock=time+.21;
    target.last=words.find(z=>z===a)?.text||w.text;
    target.u=(a.u+b.u)*.26;target.v=-255-12*target.count;
    combo=time-lastHit<=2?combo+1:1;lastHit=time;best=Math.max(best,combo);
    const full=target.count===5,points=50*target.count*combo+(full?750:0);
    score+=points;
    if(full){completed++;target.pop=time+.31}
    if(full||combo>=3)shake=full?6:3;
    fx.push({type:"burst",t:time+.1,x:target.x,y:target.y,points,full,hue:hue(target)});
    advance();sound(full||combo>1?"combo":"merge");
    for(const r of reports)if(!dead)opts.onMerge?.(r);
  }
  function finish(win){
    if(ended||dead)return;
    ended=win?"win":"over";shown=score;draw();sound("over");
    opts.onGameOver?.({score,stage:index+1,completed,bestCombo:best});
  }
  function step(dt){
    time+=dt;shake*=.92;shown+=(score-shown)*dt*12;
    while(fx.length&&time-fx[0].t>=1.03)fx.shift();
    if(ending&&time-ending.t>1.45)return finish(ending.win);
    aim=clamp(aim+270*dt*(keys.has("ArrowRight")-keys.has("ArrowLeft")),left+37,right-37);
    for(const b of [...balls]){
      if(b.pop&&time>=b.pop){balls.splice(balls.indexOf(b),1);continue}
      b.r+=(radius(b)-b.r)*dt*18;
      b.v=Math.min(960,b.v+(1540+index*115)*dt);b.x+=b.u*dt;b.y+=b.v*dt;
    }
    let bad=null;
    for(let pass=0;pass<7;pass++){
      for(let i=balls.length-1;i>=0;i--){
        const a=balls[i];
        for(let j=i-1;j>=0;j--){
          const b=balls[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy),depth=a.r+b.r-d;
          if(depth<0)continue;
          if(!ending&&!a.pop&&!b.pop&&time>=a.lock&&time>=b.lock){
            const k=match(a,b);
            if(k){merge(a,b,k);return}
            if(word(a)!==word(b)&&(aimed(a)||aimed(b))){
              const w=word(a)?a:b,cat=w===a?b:a;
              if(!w.wrong&&active(cat.kind)&&w.tags[cat.kind]!=null)bad={w,cat};
            }
          }
          const x=d?dx/d:1,y=d?dy/d:0,f=b.r**2/(a.r**2+b.r**2),
            u=a.u-b.u,v=a.v-b.v,q=u*x+v*y,p=Math.max(0,-q)*(q<-80?1.19:1),
            friction=clamp((v*x-u*y)*.14,-p*.16,p*.16),ix=p*x+friction*y,iy=p*y-friction*x;
          a.x+=x*depth*f;a.y+=y*depth*f;b.x-=x*depth*(1-f);b.y-=y*depth*(1-f);
          a.u+=ix*f;a.v+=iy*f;b.u-=ix*(1-f);b.v-=iy*(1-f);
        }
      }
      for(const b of balls){
        const x=clamp(b.x,left+b.r,right-b.r);
        if(x!==b.x){b.x=x;b.u*=-.22}
        if(b.y+b.r>=floor){
          b.y=floor-b.r;
          if(b.v>0){b.u*=.975;b.v=b.v>75?-b.v*.21:0}
        }
      }
    }
    if(bad){
      const {w,cat}=bad;w.wrong=true;
      recent.v=-245;recent.u+=recent.x>=(recent===w?cat:w).x?85:-85;
      fx.push({type:"bad",x:w.x,y:w.y,t:time});recent=null;
      opts.onMerge?.({word:w.data,kind:cat.kind,value:cat.value,ok:false,aimed:true});
    }
    let danger=0;
    for(const b of balls){b.high=b.y-b.r<line?b.high+dt:0;danger=Math.max(danger,b.high)}
    if(danger>.58&&risk<=.58)sound("danger");
    risk=danger;
    if(!ending&&risk>=2)finish(false);
    if(!ending&&!current&&!fx.length&&balls.every(b=>Math.hypot(b.u,b.v)<10))finish(false);
  }
  const ink="#202043",cream="#fff4d6",gold="#ffdc82";
  function hue(b){
    return word(b)?40:b.kind==="sh"?151:b.kind==="g"?273:b.value==="avar"?26:b.value==="hove"?187:214;
  }
  function grad(v,...stops){stops.forEach((s,i)=>v.addColorStop(i/(stops.length-1),s));return v}
  function rect(x,y,w,h,r,color,border){
    g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill();
    if(border){g.strokeStyle=border;g.lineWidth=1.6;g.stroke()}
  }
  function dot(x,y,r,color){
    g.beginPath();g.arc(x,y,r,0,6.284);g.fillStyle=color;g.fill();
  }
  function label(s,x,y,z,width,color=cream,heb=false){
    s=String(s);g.direction=/[א-ת]/.test(s)?"rtl":"ltr";
    const family=(heb?opts.hebFont:opts.uiFont)||"Arial, sans-serif";
    g.font="bold "+z+"px "+family;
    const fit=Math.min(z,z*width/Math.max(1,g.measureText(s).width));
    g.font="bold "+fit+"px "+family;
    const m=g.measureText(s);g.fillStyle=color;
    g.fillText(s,x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,width);
  }
  function orb(b,x,y,scale=1){
    if(!b||scale<=0)return;
    const age=time-b.hit,r=b.r,is=word(b),h=hue(b),
      color=l=>"hsl("+h+",90%,"+l+"%)",pulse=Math.max(0,1-age*2.7);
    g.save();g.translate(x,y);scale*=1+.115*pulse*Math.sin(age*24);g.scale(scale,scale);
    if(pulse)dot(0,0,r*1.48,grad(g.createRadialGradient(0,0,r*.65,0,0,r*1.48),color(80),"#ffffff00"));
    dot(0,4,r,"#0e123c66");dot(0,0,r,cream);
    dot(0,0,r-1,grad(g.createRadialGradient(-r*.23,-r*.4,0,0,0,r),
      "#fffffb",color(is?94:78+b.count*2),color(is?86:61+b.count*2),color(is?66:43),color(is?95:76)));
    g.beginPath();g.ellipse(-r*.31,-r*.71,r*.29,r*.077,-.43,0,6.29);
    g.fillStyle="#ffffffbc";g.fill();
    dot(r*.09,-r*.79,r*.056,"#fffc");
    if(is)label(b.text,0,1,25,r*1.76,ink,true);
    else{
      g.save();g.translate(r*.51,-r*.61);
      if(b.kind==="sh"){g.rotate(-.65);rect(-r*.12,-r*.06,r*.24,r*.12,r*.06,"#167251")}
      else if(b.kind==="t"){dot(0,0,r*.11,ink);dot(0,0,r*.067,cream)}
      else{g.rotate(.785);rect(-r*.09,-r*.09,r*.18,r*.18,1,"#542a89")}
      g.restore();
      const parts=b.label.split(" "),two=parts.length===2;
      if(two){
        label(parts[0],0,-r*.32,r*.39,r*1.34,ink,true);
        label(parts[1],0,r*.06,r*.39,r*1.63,ink,true);
      }else label(b.label,0,-r*.105,r*.64,r*1.72,ink,true);
      rect(-r*.395,r*.30,r*.79,r*.36,r*.17,"#191942db");
      label("×"+b.count,0,r*.48,r*.29,r*.62);
      for(let j=-2;j<=2;j++)dot(j*r*.265,r*(.84-.044*j*j),r*.068,j+2<b.count?"#fff6a4":"#21184589");
    }
    g.restore();
  }
  function banner(y,title,sub){
    rect(48,y,364,sub?76:44,22,"#181739f5",gold);
    label(title,230,y+23,23,330,gold);
    if(sub)label(sub,230,y+53,18,335);
  }
  function draw(){
    if(dead)return;
    g.setTransform(c.width/W,0,0,c.height/H,0,0);g.textAlign="center";g.textBaseline="alphabetic";
    rect(0,0,W,H,0,grad(g.createLinearGradient(0,0,0,H),"#151634","#363474","#aa5b90","#ffb279","#ffcf81"));
    for(let j=0;j<56;j++)dot(j*137%460,98+j*71%337+5*Math.sin(time+j),.7+j%3*.5,"#ffedc877");
    dot(336,444,66,"#ffe6a9");
    for(let j=0;j<4;j++){
      g.beginPath();g.moveTo(0,H);
      for(let x=0;x<=W;x+=4)g.lineTo(x,465+45*j+37*Math.sin(x*.013+j*2)+12*Math.cos(x*.03+j));
      g.lineTo(W,H);g.fillStyle=["#ce767d","#a05278","#603d76","#2c295f"][j];g.fill();
    }
    rect(10,10,440,78,24,"#0e123caa","#ffffff29");
    label(T("Score","פונקטן"),76,31,16,110,"#c2c9ff");
    label(Math.round(shown),76,59,28+Math.min(5,(score-shown)/50),112,gold);
    label(stage().name,221,32,21,157);
    label(progress+" / "+stage().goal,221,55,15,130,gold);
    rect(153,70,136,6,3,"#ffffff35");
    if(progress)rect(153,70,136*progress/stage().goal,6,3,"#65edc6");
    label(T("Next","דער קומענדיגער"),333,49,15,73);
    orb(next,409,49,.87);
    g.save();g.translate(shake*Math.sin(time*99),shake*Math.cos(time*83));
    rect(15,112,430,530,32,"#191b4966","#d5fcffbc");
    rect(20,128,7,462,4,"#ffffff26");rect(432,128,8,462,4,"#ffffff2e");
    rect(9,105,442,16,8,"#cff3ff55","#e3ffffbe");
    rect(33,108,103,3,2,"#ffffffbf");rect(55,631,350,5,3,"#dfffff99");
    if(risk>.58)rect(left,122,414,90,10,"rgba(255,43,72,"+(.21+.14*Math.sin(time*19))+")");
    for(let x=27;x<435;x+=17)rect(x,line,10,3,2,risk>.58?"#ff465d":"#ffce97");
    if(current&&!ending&&!ended){
      let y=floor-current.r;
      for(const b of balls){
        const d=current.r+b.r,dx=aim-b.x;
        if(Math.abs(dx)<d)y=Math.min(y,b.y-Math.sqrt(d*d-dx*dx));
      }
      if(y>spawn+2*current.r){
        for(let t=spawn+current.r+5+time*45%14;t<y-current.r;t+=14)dot(aim,t,2.3,"#fff9");
        g.globalAlpha=.29;orb(current,aim,y);g.globalAlpha=1;
      }
      orb(current,aim,spawn,Math.min(1,1+(time-ready)*5));
    }
    for(const b of balls)orb(b,b.x,b.y,b.pop?clamp((b.pop-time)*13,0,1):1);
    for(const f of fx){
      const t=time-f.t;if(t<0)continue;
      g.save();
      if(f.type==="pull"){
        const k=Math.min(1,(t/.19)**2);
        orb(f.z,f.z.x*(1-k)+k*f.target.x,f.z.y*(1-k)+k*f.target.y,1-k);
      }else if(f.type==="bad"){
        g.globalAlpha=Math.max(0,1-t*1.7);
        dot(f.x,f.y,30+20*t,"#e62546dd");label("✕",f.x,f.y,38,55,"white");
      }else{
        g.globalAlpha=clamp((1-t)*2,0,1);
        const col="hsl("+f.hue+",100%,77%)";
        for(let i=0;i<(f.full?54:21);i++){
          const r=(1-Math.exp(-5*t))*(45+i%7*9)*(f.full?1.65:1);
          dot(f.x+Math.cos(i*2.4)*r,f.y+Math.sin(i*2.4)*r+145*t*t,2+i%4,i%2?gold:col);
        }
        const x=clamp(f.x,69,391),y=f.y-50-t*75;
        rect(x-59,y-17,118,34,17,"#18163ccb");
        label("+"+f.points,x,y,23,105,gold);
      }
      g.restore();
    }
    for(const b of balls)if(b.last&&time-b.hit<.86){
      const x=clamp(b.x,64,396),y=b.y-b.r-18;
      rect(x-43,y-15,86,30,15,cream);label(b.last,x,y,19,75,ink,true);
    }
    g.restore();
    if(time-intro<2.15)banner(235,stage().name,hint);
    else if(combo>1&&time-lastHit<2){
      banner(231,T("Super combo","סופער קאָמבאָ")+" ×"+combo);
      rect(87,269,286*(1-(time-lastHit)/2),4,2,gold);
    }
    if(ended){
      rect(0,0,W,H,0,"#0d103998");
      banner(275,ended==="win"?T("All stages clear!","אַלע שטאפלען געענדיקט!"):T("Game over","די שפיל איז אויס"),
        T("Score ","פונקטן ")+score+"   •   "+T("Completed ","געענדיקט ")+completed);
    }
  }
  function resize(){
    c.width=Math.max(1,Math.round(c.clientWidth*window.devicePixelRatio));
    c.height=Math.round(c.width*H/W);draw();
  }
  function loop(t){
    if(paused||dead||ended)return;
    acc+=Math.min(.085,(t-(prev??t))/1000);prev=t;
    while(acc>=1/180&&!ended&&!dead&&!paused){acc-=1/180;step(1/180)}
    if(!dead&&!ended&&!paused){draw();raf=requestAnimationFrame(loop)}
  }
  function on(name,fn,el=c){el.addEventListener(name,fn,{signal:events.signal})}
  function move(e){
    const r=c.getBoundingClientRect();
    aim=clamp((e.clientX-r.left)*W/r.width,left+37,right-37);
  }
  on("pointerdown",e=>{
    if(paused||ended||ending||pointer!==null||e.button!==0)return;
    c.focus({preventScroll:true});unlock();pointer=e.pointerId;c.setPointerCapture(pointer);move(e);
  });
  on("pointermove",e=>{
    if(!paused&&!ended&&(pointer===e.pointerId||pointer===null&&e.pointerType==="mouse"))move(e);
  });
  on("pointerup",e=>{if(e.pointerId===pointer){pointer=null;move(e);drop()}});
  for(const name of ["pointercancel","lostpointercapture"])on(name,e=>{if(pointer===e.pointerId)pointer=null});
  on("keydown",e=>{
    if(paused||ended||!["ArrowLeft","ArrowRight","Space"].includes(e.code))return;
    e.preventDefault();
    if(e.code==="Space"){if(!e.repeat)drop()}
    else{keys.add(e.code);if(!e.repeat)aim=clamp(aim+(e.code==="ArrowLeft"?-9:9),60,400)}
  });
  on("keyup",e=>keys.delete(e.code));on("blur",()=>keys.clear());
  const observer=new ResizeObserver(resize);
  current=choose();next=current&&choose();observer.observe(c);on("resize",resize,window);
  resize();raf=requestAnimationFrame(loop);
  return {
    pause(){if(dead||ended||paused)return;paused=true;pointer=null;keys.clear();cancelAnimationFrame(raf);audio?.suspend()},
    resume(){if(dead||ended||!paused)return;paused=false;prev=null;audio?.resume();raf=requestAnimationFrame(loop)},
    destroy(){if(dead)return;dead=true;events.abort();observer.disconnect();cancelAnimationFrame(raf);audio?.close();c.remove()}
  };
}
