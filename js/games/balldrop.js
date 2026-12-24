"use strict";
/* Ball drop engine - built by ChatGPT for this site (2026-12-24), plugged in
   through createBallDrop(container, opts). gameDrop in newgames.js feeds it. */
function createBallDrop(container, opts) {
  const c=document.createElement("canvas"), g=c.getContext("2d"),
    ui=opts.uiFont||"system-ui", heb=opts.hebFont||"Arial, sans-serif",
    yi=opts.lang==="yi", labels=yi?["פונקטן","לעוועל","דער קומענדיגער","קאָמבאָ","די שפיל איז אויס","געענדיקט"]:["Score","Level","Next","Combo","Game over","Complete"],
    R=41,D=82,L=67,H=333,F=491,Y=137,line=203,dt=1/180,
    rand=Math.random, clamp=x=>Math.max(L,Math.min(H,x)),
    hues=[174,34,279,347,207,85,15,316,235,53,144,193,261,0,110,330,222,66,160,295],
    board=[], pops=[], keys=new Set(), events=new AbortController();
  c.style.cssText="display:block;width:100%;max-width:520px;aspect-ratio:5/7;margin:auto;touch-action:none;user-select:none;border-radius:6%;cursor:crosshair";
  c.tabIndex=0;
  c.setAttribute("aria-label",yi?"ווערטער שפיל":"Word drop. Arrow keys to aim, space to drop.");
  container.append(c);
  let now=0,score=0,shown=0,count=0,combo=0,best=0,last=-10,shake=0,
    aim=200,ready=0,current,next,recent,pointer=null,alarm=0,ended=false,
    paused=false,dead=false,frame,prev,acc=0,audio,index=0;
  const level=()=>1+Math.floor(count/6);
  function sound(k){
    if(opts.sound)return opts.sound(k);
    if(!audio)return;
    const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime,
      f={drop:320,merge:970,combo:1350,danger:230,over:420}[k],
      d=k==="drop"?.1:.35;
    o.frequency.value=f;
    o.frequency.exponentialRampToValueAtTime(f*(k==="merge"||k==="combo"?1.08:.32),t+d);
    v.gain.setValueAtTime(0,t);
    v.gain.linearRampToValueAtTime(.09,t+.008);
    v.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(v).connect(audio.destination);
    o.start();o.stop(t+d);
  }
  function unlock(){
    if(!opts.sound && window.AudioContext){
      audio ||= new AudioContext();
      if(audio.state==="suspended")audio.resume();
    }
  }
  function pick(seed=false){
    const all=current?[...board,current]:board,
      singles=all.filter(b=>!all.some(a=>a!==b&&a.p===b.p));
    function partner(){
      const b=singles[Math.floor(rand()*singles.length)];
      return {p:b.p,h:b.h,s:b.s===b.p.a?b.p.b:b.p.a};
    }
    if(!seed&&singles.length&&(singles.length>=Math.min(9,5+Math.floor(level()/2))||
      rand()<Math.max(.42,.73-level()*.036)))return partner();
    const p=opts.getPair();
    if(!p)return !seed&&singles.length?partner():null;
    let h;
    do h=hues[index++%hues.length];while(all.some(b=>b.h===h)&&all.length<hues.length);
    return {p,h,s:rand()<.5?p.a:p.b};
  }
  function put(b,x,y,target){
    board.push(Object.assign(b,{x,y,u:0,v:0,age:0,high:0,rest:0,miss:target&&Math.abs(target.x-x)>1.5*D}));
  }
  for(const x of [200,82,318]){
    const b=pick(true);
    if(!b)break;
    put(b,x,F);
  }
  current=pick();next=current&&pick();
  function drop(){
    if(dead||paused||ended||!current||now<ready)return;
    if(board.some(b=>Math.hypot(b.x-aim,b.y-Y)<D-1&&b.p!==current.p))return;
    unlock();
    recent=current;
    put(current,aim,Y,board.find(b=>b.p===current.p));
    current=next;next=current&&pick();
    ready=now+Math.max(.29,.46-.014*level());
    sound("drop");
  }
  function merge(a,b){
    const aimed=(recent===a||recent===b)&&recent.age<=1.5;
    combo=(now-last<2.25?combo:0)+(aimed?1:2);
    best=Math.max(best,combo);
    last=now;count++;
    score+=100*combo;
    if(combo>=3)shake=4;
    pops.push({a,b,x:(a.x+b.x)/2,y:(a.y+b.y)/2,t:now,n:combo});
    board.splice(board.indexOf(a),1);board.splice(board.indexOf(b),1);
    sound(combo>1?"combo":"merge");
    opts.onMerge?.(a.p,aimed);
  }
  function finish(over){
    ended=over?labels[4]:labels[5];
    shown=score;
    sound("over");
    opts.onGameOver?.({score,merges:count,bestCombo:best});
  }
  function step(){
    now+=dt;
    aim=clamp(aim+dt*260*(keys.has("ArrowRight")-keys.has("ArrowLeft")));
    shown+=(score-shown)*dt*13;
    shake*=.91;
    while(pops.length&&now-pops[0].t>1)pops.shift();
    for(const b of board){
      b.age+=dt;
      b.v=Math.min(900,b.v+dt*Math.min(2350,1440+level()*65));
      b.x+=b.u*dt;b.y+=b.v*dt;
    }
    for(let pass=0;pass<8;pass++){
      for(let i=board.length-1;i>=0;i--){
        const a=board[i];
        for(let j=i-1;j>=0;j--){
          const b=board[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
          if(d>D)continue;
          if(a.p===b.p){
            merge(a,b);
            if(dead||paused)return;
            i--;break;
          }
          const x=d?dx/d:1,y=d?dy/d:0,m=(D-d)*.5,
            u=a.u-b.u,v=a.v-b.v,q=u*x+v*y,
            impulse=Math.max(0,-q)*(q<-85?.59:.5),
            drag=Math.max(-impulse*.14,Math.min(impulse*.14,(v*x-u*y)*.08)),
            ix=x*impulse+y*drag,iy=y*impulse-x*drag;
          a.x+=x*m;a.y+=y*m;b.x-=x*m;b.y-=y*m;
          a.u+=ix;a.v+=iy;b.u-=ix;b.v-=iy;
        }
      }
      for(const b of board){
        if(b.x<L||b.x>H){b.x=clamp(b.x);b.u*=-.23}
        if(b.y>=F){
          b.y=F;
          if(b.v>0){b.v=b.v>75?-.21*b.v:0;b.u*=.976}
        }
      }
    }
    let risk=0;
    for(const b of board){
      b.rest=Math.hypot(b.u,b.v)<10?b.rest+dt:0;
      if(b.miss&&b.rest>.26){
        b.miss=false;opts.onMiss?.(b.p);
        if(dead||paused)return;
      }
      b.high=b.y-R<line?b.high+dt:0;
      risk=Math.max(risk,b.high);
    }
    if(risk>.55&&alarm<=.55)sound("danger");
    alarm=risk;
    if(risk>=2||(!current&&!pops.length&&board.every(b=>b.rest>.6)))finish(board.length>0);
  }
  function fill(color){g.fillStyle=color;g.fill()}
  function dot(x,y,r,color){
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);fill(color);
  }
  function box(x,y,w,h,r,color,stroke){
    g.beginPath();g.roundRect(x,y,w,h,r);fill(color);
    if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.stroke()}
  }
  function gradient(v,...colors){
    colors.forEach((s,i)=>v.addColorStop(i/(colors.length-1),s));return v;
  }
  function text(s,x,y,size,color="white",width=350){
    g.direction=/[א-ת]/.test(s)?"rtl":"ltr";
    g.font="bold "+size+"px "+ui;
    g.fillStyle=color;g.fillText(s,x,y,width);
  }
  function ball(b,x,y,k=1){
    if(!b||k<=0)return;
    g.save();g.translate(x,y);g.scale(k,k);
    const col=(l)=>"hsl("+b.h+",93%,"+l+"%)";
    dot(0,3,R,"#07113655");
    dot(0,0,R,col(85));
    dot(0,0,R-1,gradient(g.createRadialGradient(-9,-15,1,0,0,R),
      col(93),col(78),col(65),col(44),col(68)));
    g.beginPath();g.ellipse(-13,-28,14,4,-.44,0,7);fill("#ffffffad");
    dot(6,-32,2.6,"#fff9");
    const s=b.s,rtl=/[א-ת]/.test(s),font=rtl?heb:ui;
    g.direction=rtl?"rtl":"ltr";
    g.font="bold 26px "+font;
    const w=t=>g.measureText(t).width;
    let lines=[s],size=Math.min(26,26*69/w(s));
    for(let i=1;i<s.length-1;i++)if(s[i]===" "){
      const parts=[s.slice(0,i),s.slice(i+1)],z=Math.min(19,26*59/Math.max(...parts.map(w)));
      if(z>size){size=z;lines=parts}
    }
    g.font="bold "+size+"px "+font;
    g.textBaseline="alphabetic";
    lines.forEach((t,i)=>{
      const m=g.measureText(t),y=(i-(lines.length-1)/2)*size*1.2+
        (m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
      g.lineWidth=2.5;g.strokeStyle="#ffffff96";g.strokeText(t,0,y,69);
      g.fillStyle="#131d45";g.fillText(t,0,y,69);
    });
    g.restore();
  }
  function draw(){
    g.setTransform(c.width/400,0,0,c.height/560,0,0);
    g.textAlign="center";g.textBaseline="middle";
    box(0,0,400,560,0,gradient(g.createLinearGradient(0,0,0,560),"#121841","#46459a","#e58492","#ffc489"));
    for(let i=1;i<55;i++)dot(i*137%400,90+i*79%348+6*Math.sin(i+now),.6+i%3*.45,"#fff9");
    dot(313,375,46,"#ffdf9b");
    for(let j=0;j<3;j++){
      g.beginPath();g.moveTo(0,560);
      for(let x=0;x<=400;x+=4)g.lineTo(x,414+j*46+34*Math.sin(x*.015+j*4)+9*Math.cos(x*.037+j));
      g.lineTo(400,560);fill(["#a35989","#603f81","#302863"][j]);
    }
    box(10,9,380,70,23,"#0e153b99","#ffffff24");
    text(labels[0],75,29,15,"#c4d8ff");
    text(String(Math.round(shown)),75,55,29+Math.min(4,(score-shown)/35),"#ffe285",112);
    text(labels[1]+" "+level(),192,33,17);
    for(let i=0;i<6;i++)box(149+i*15,53,12,7,4,i<count%6?"#ffd071":"#ffffff36");
    text(labels[2],276,44,15,"white",64);ball(next,347,44,.73);
    g.save();
    g.translate(shake*Math.sin(110*now),shake*Math.cos(90*now));
    box(19,105,362,435,30,"#16276961","#d3ffffa8");
    box(24,113,6,387,3,"#fff3");box(365,110,9,384,5,"#fff2");
    box(10,98,380,15,8,"#aecfff55","#ffffff91");
    box(34,101,89,3,2,"#fffd");
    box(49,531,302,5,3,"#ebffff80");
    const hot=alarm>.55;
    if(hot)box(20,114,360,line-114,8,"rgba(255,40,64,"+(.23+.14*Math.sin(now*19))+")");
    for(let x=27;x<374;x+=16)box(x,line,9,3,2,hot?"#ff3553":"#ffc59c");
    if(current&&!ended){
      let y=F;
      for(const b of board)if(Math.abs(b.x-aim)<D)
        y=Math.min(y,b.y-Math.sqrt(D*D-(b.x-aim)**2));
      if(y>Y+D){
        for(let p=Y+R+7+now*42%14;p<y-R;p+=14)dot(aim,p,2,"#fffd");
        g.globalAlpha=.26;ball(current,aim,y);g.globalAlpha=1;
      }
      ball(current,aim,Y,Math.min(1,1+(now-ready)*4));
    }
    for(const b of board)ball(b,b.x,b.y);
    for(const {a,b,x,y,t,n} of pops){
      const u=now-t,q=u-.12;
      if(q<0){
        const k=-q/.12;
        for(const z of [a,b])ball(z,x+(z.x-x)*k,y+(z.y-y)*k,.4+.6*k);
        continue;
      }
      g.globalAlpha=Math.max(0,1-q*1.7);
      dot(x,y,90,gradient(g.createRadialGradient(x,y,0,x,y,90),"#ffffffe0","#fff0"));
      for(let i=0;i<22;i++){
        const r=(1-Math.exp(-6*q))*(38+i%5*14);
        dot(x+r*Math.sin(i*2.4),y+r*Math.cos(i*2.4)+100*q*q,2+i%4,
          i%2?"#fff6bc":"hsl("+a.h+",95%,68%)");
      }
      g.globalAlpha=Math.min(1,(1-u)*4);
      text("+"+n*100,x,y-65*q+2,26,"#291755");
      text("+"+n*100,x,y-65*q,26,"#fff6be");
      g.globalAlpha=1;
    }
    if(combo>1&&now-last<1.1){
      box(127,215,146,38,19,"#472378","#ffdf82");
      text(labels[3]+" ×"+combo,200,234,21,"#ffe481",135);
    }
    g.restore();
    if(ended){
      box(0,0,400,560,0,"#0b1032b8");
      box(43,215,314,130,25,"#242154","#ffe6a4");
      text(ended,200,255,29);
      text(labels[0]+" "+score,200,303,25,"#ffe481");
    }
  }
  function resize(){
    const w=Math.max(1,Math.round(c.clientWidth*devicePixelRatio));
    if(c.width!==w){c.width=w;c.height=Math.round(w*1.4)}
    draw();
  }
  function tick(t){
    acc+=Math.min(.08,(t-(prev??t))/1000);prev=t;
    while(acc>=dt&&!ended&&!paused&&!dead){acc-=dt;step()}
    if(dead)return;
    draw();
    if(!paused&&!ended)frame=requestAnimationFrame(tick);
  }
  const watch=new ResizeObserver(resize);
  watch.observe(c);
  const on=(type,fn,el=c)=>el.addEventListener(type,fn,{signal:events.signal}),
    move=e=>{const r=c.getBoundingClientRect();aim=clamp((e.clientX-r.left)*400/r.width)};
  on("resize",resize,window);
  on("pointerdown",e=>{
    if(paused||ended||pointer!==null||e.button!==0)return;
    c.focus({preventScroll:true});unlock();pointer=e.pointerId;c.setPointerCapture(pointer);move(e);
  });
  on("pointermove",e=>{
    if(!paused&&!ended&&(pointer===e.pointerId||pointer===null&&e.pointerType==="mouse"))move(e);
  });
  on("pointerup",e=>{if(pointer===e.pointerId){pointer=null;move(e);drop()}});
  on("lostpointercapture",e=>{if(pointer===e.pointerId)pointer=null});
  on("keydown",e=>{
    if(paused||ended||!["ArrowLeft","ArrowRight","Space"].includes(e.code))return;
    e.preventDefault();
    if(e.code==="Space"){if(!e.repeat)drop()}
    else {if(!e.repeat)aim=clamp(aim+(e.code==="ArrowLeft"?-9:9));keys.add(e.code)}
  });
  on("keyup",e=>keys.delete(e.code));
  on("blur",()=>keys.clear());
  resize();frame=requestAnimationFrame(tick);
  return {
    pause(){
      if(dead||paused||ended)return;
      paused=true;keys.clear();pointer=null;cancelAnimationFrame(frame);audio?.suspend();
    },
    resume(){
      if(dead||!paused||ended)return;
      paused=false;prev=null;audio?.resume();frame=requestAnimationFrame(tick);
    },
    destroy(){
      if(dead)return;
      dead=true;cancelAnimationFrame(frame);events.abort();watch.disconnect();audio?.close();c.remove();
    }
  };
}
