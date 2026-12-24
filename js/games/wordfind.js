"use strict";
/* wordfind - built by ChatGPT (Astra 6.3) for this site, 2026-12-24. Fed by newgames.js. */
function createWordFind(container, opts) {
  "use strict";
  const word=true, total=word?3:4, yi=opts.lang==="yi",
    c=document.createElement("canvas"), g=c.getContext("2d"),
    colors=["#49eac6","#ffba55","#ff8099","#70caff","#c698ff","#d2ed67"],
    navy="#172044", cream="#fff5da", events=new AbortController(),
    pick=a=>a[Math.floor(Math.random()*a.length)],
    seq=n=>Array.from({length:n},(_,i)=>i),
    T=(en,y)=>yi?y:en, top=word?158:110, height=top+522,
    X=i=>i%n,Y=i=>Math.floor(i/n),cx=i=>21+(X(i)+.5)*size,cy=i=>top+(Y(i)+.5)*size,
    valid=(x,y)=>x>=0&&x<n&&y>=0&&y<n;
  let n,size,items=[],paths=[],tiles=[],tried,earned,solution,selected=0,drag=[],tap=-1,
    score=0,shown=0,boards=0,perfect=0,found=0,clock=0,born=0,won=null,end=false,
    particles=[],flash=[],failed=-1,latest=-1,success=-1,bonus=false,owner=null,
    paused=false,dead=false,raf,last,audio;
  c.style.cssText="display:block;width:100%;max-width:540px;margin:auto;touch-action:none;user-select:none;cursor:pointer;aspect-ratio:504/"+height;
  c.setAttribute("aria-label",word?T("Shoresh search","זוך דעם שורש"):T("Lines","ליניעס"));
  container.appendChild(c);

  function sound(kind){
    if(opts.sound)return opts.sound(kind);
    if(!audio)return;
    const osc=audio.createOscillator(),vol=audio.createGain(),t=audio.currentTime,
      [a,b,d]={good:[510,1080,.16],bad:[220,85,.19],win:[540,1650,.39],over:[900,440,.32]}[kind];
    osc.type=kind==="bad"?"triangle":"sine";
    osc.frequency.setValueAtTime(a,t);
    osc.frequency.exponentialRampToValueAtTime(b,t+d*.74);
    vol.gain.setValueAtTime(0,t);vol.gain.linearRampToValueAtTime(.085,t+.009);
    vol.gain.exponentialRampToValueAtTime(.0001,t+d);
    osc.connect(vol).connect(audio.destination);osc.start();osc.stop(t+d);
  }

  function finish(){
    if(end||dead)return;
    end=true;shown=score;draw();sound("over");
    opts.onGameOver?.(word?{score,found}:{score,boards,perfect});
  }

  function setup(){
    born=clock;won=null;bonus=false;owner=null;drag=[];tap=-1;selected=0;
    tried=new Set();earned=new Set();particles=[];flash=[];latest=-1;success=-1;
    const k=word?5:[4,5,5,6][boards];
    items=(opts.getWords(k)||[]).slice(0,k);
    paths=items.map(()=>[]);
    if(!items.length)return finish();
    generate(k);size=462/n;
  }

  function burst(x,y,color,num){
    for(let i=0;i<num;i++){
      const a=Math.random()*6.283,v=65+Math.random()*230;
      particles.push({x,y,u:Math.cos(a)*v,v:Math.sin(a)*v-96,
        color:i%3?color:cream,t:clock,r:2+Math.random()*4});
    }
  }

  function judge(i,ok,p){
    const first=!tried.has(i);
    tried.add(i);
    if(ok){
      success=clock;latest=i;paths[i]=p.slice();flash=[];
      if(!earned.has(i)){score+=100;earned.add(i)}
      if(word)found++;
      burst(cx(p.at(-1)),cy(p.at(-1)),colors[i],26);
      if(paths.every(a=>a.length)){
        boards++;won=clock;
        bonus=!word&&paths.flat().length===n*n;
        if(bonus){perfect++;score+=250}
        for(let j=0;j<6;j++)burst(52+j*80,top+188,colors[j],17);
      }
    }else{flash=p.slice();failed=clock}
    drag=[];tap=-1;owner=null;
    sound(ok?won!==null?"win":"good":"bad");
    if(ok||first)opts.onFind?.(items[i],ok);
  }

  
  
  function generate(){
    n=7;tiles=Array(49).fill("");solution=[];
    const dirs=[[-1,0],[0,1],[-1,1],[1,1]];
    items.forEach(({answer})=>{
      const options=[];
      for(const a of seq(49))for(const [dx,dy] of dirs){
        if(!valid(X(a)+2*dx,Y(a)+2*dy))continue;
        const p=[a,a+dx+n*dy,a+2*(dx+n*dy)];
        if(p.every((v,j)=>!tiles[v]||tiles[v]===answer[j]))options.push(p);
      }
      const p=pick(options);solution.push(p);
      p.forEach((v,j)=>tiles[v]=answer[j]);
    });
    const alpha="אבגדהוזחטיכלמנסעפצקרשת",pool=items.map(a=>a.clue).join("")
      .replace(/[^א-ת]/g,"").replace(/[ךםןףץ]/g,a=>"כמנפצ"["ךםןףץ".indexOf(a)]);
    tiles=tiles.map(a=>a||pick(pool&&Math.random()<.78?pool:alpha));
  }
  function chip(i){return 483-(i+.5)*462/items.length}
  function start({x,y,id}){
    if(y>=80&&y<=144){
      const i=Math.floor((483-x)*items.length/462);
      if(items[i]&&!paths[i].length){selected=i;cancel();flash=[]}
      return false;
    }
    if(id<0)return false;
    flash=[];drag=[tap>=0?tap:id];move(id);return true;
  }
  function move(id){
    if(id<0)return;
    const a=drag[0],dx=X(id)-X(a),dy=Y(id)-Y(a),l=Math.max(Math.abs(dx),Math.abs(dy));
    drag=dx&&dy&&Math.abs(dx)!==Math.abs(dy)?[a,id]:
      seq(l+1).map(j=>a+j*(Math.sign(dx)+n*Math.sign(dy)));
  }
  function release(id){
    if(id<0)return cancel();
    if(drag.length===1){tap=id;return}
    const s=drag.map(a=>tiles[a]).join(""),rev=[...s].reverse().join("");
    const i=[selected,...seq(items.length)].find(j=>!paths[j].length&&
      (items[j].answer===s||items[j].answer===rev));
    if(i===undefined)return judge(selected,false,drag);
    judge(i,true,drag);
    if(paths[selected].length)selected=Math.max(0,paths.findIndex(p=>!p.length));
  }


  function eventPoint(e){
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*504/r.width,y=(e.clientY-r.top)*height/r.height,
      u=Math.floor((x-21)/size),v=Math.floor((y-top)/size);
    return {x,y,id:valid(u,v)?u+v*n:-1};
  }
  function on(name,fn,el=c){el.addEventListener(name,fn,{signal:events.signal})}
  function cancel(){owner=null;drag=[];tap=-1}
  on("pointerdown",e=>{
    if(dead||paused||end||won!==null||owner!==null||e.button!==0)return;
    if(!opts.sound&&window.AudioContext){
      audio ||= new AudioContext();
      if(audio.state==="suspended")audio.resume();
    }
    const pt=eventPoint(e);
    if(!start(pt))return;
    owner=e.pointerId;c.setPointerCapture(owner);
  });
  on("pointermove",e=>{
    if(paused||owner!==e.pointerId)return;
    for(const sample of e.getCoalescedEvents?.()||[]){
      if(owner===null)break;
      move(eventPoint(sample).id);
    }
    if(owner!==null)move(eventPoint(e).id);
  });
  on("pointerup",e=>{
    if(paused||owner!==e.pointerId)return;
    const id=eventPoint(e).id;
    move(id);if(owner!==null){owner=null;release(id)}
  });
  for(const name of ["pointercancel","lostpointercapture"])
    on(name,e=>{if(!paused&&e.pointerId===owner)cancel()});

  function grad(y,h,...stops){
    const v=g.createLinearGradient(0,y,0,y+h);
    stops.forEach((s,i)=>v.addColorStop(i/(stops.length-1),s));return v;
  }
  function rect(x,y,w,h,r,color,border){
    g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill();
    if(border){g.strokeStyle=border;g.lineWidth=1.5;g.stroke()}
  }
  function label(s,x,y,max,w,color=cream,hebrew=false,wrap=false){
    s=String(s);const rtl=/[א-ת]/.test(s),
      font=(hebrew&&rtl?opts.hebFont:opts.uiFont)||"Arial, sans-serif";
    g.direction=rtl?"rtl":"ltr";g.textAlign="center";g.textBaseline="alphabetic";
    g.font="bold "+max+"px "+font;
    const fit=t=>max*Math.min(1,w/Math.max(1,g.measureText(t).width));
    let lines=[s],z=fit(s);
    if(wrap&&z<max*.8)for(let i=1;i<s.length-1;i++)if(s[i]===" "){
      const a=[s.slice(0,i),s.slice(i+1)],f=Math.min(max*.7,...a.map(fit));
      if(f>z){lines=a;z=f}
    }
    g.fillStyle=color;g.font="bold "+z+"px "+font;
    lines.forEach((t,j)=>{
      const m=g.measureText(t);
      g.fillText(t,x,y+(j-(lines.length-1)/2)*z*1.18+
        (m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,w);
    });
  }
  function stroke(p,color,width,progress=1){
    if(!p.length)return;
    g.beginPath();g.moveTo(cx(p[0]),cy(p[0]));
    if(p.length===1)g.lineTo(cx(p[0])+.01,cy(p[0]));
    for(let j=1;j<p.length;j++){
      const a=p[j-1],b=p[j],f=Math.min(1,progress*(p.length-1)-j+1);
      if(f<0)break;
      g.lineTo(cx(a)+(cx(b)-cx(a))*f,cy(a)+(cy(b)-cy(a))*f);
    }
    g.strokeStyle=color;g.lineWidth=width;g.lineCap=g.lineJoin="round";g.stroke();
  }
  function tile(x,y,w,h,color,pulse=0){
    w*=1+pulse;h*=1+pulse;
    const r=Math.min(w,h)*.28;
    rect(x-w/2,y-h/2+4,w,h,r,"#080e2966");
    rect(x-w/2,y-h/2,w,h,r,grad(y-h/2,h,"#ffffff",color,color), "#ffffff99");
    rect(x-w*.33,y-h*.43,w*.54,3,2,"#ffffffb0");
  }
  function draw(){
    if(dead)return;
    g.setTransform(c.width/504,0,0,c.height/height,0,0);
    g.clearRect(0,0,504,height);
    g.save();rect(0,0,504,height,32,grad(0,height,"#232552","#443473","#ad506f","#ffa15e"));g.clip();
    for(let i=0;i<35;i++)rect(i*119%504,i*83%height+8*Math.sin(i+clock),3,3,2,"#fff4");
    const done=paths.filter(a=>a.length).length;
    label(T("SCORE","פונקטן"),77,23,15,115,"#f5c1af");
    label(Math.round(shown),77,54,32+Math.min(4,(score-shown)*.03),126,"#ffdc81");
    label(word?T("Shoresh search","זוך דעם שורש"):T("Lines","ליניעס"),252,34,26,193);
    label(T("BOARD","ברעט"),425,23,15,110,"#f5c1af");
    label(Math.min(total,boards+(won===null?1:0))+" / "+total,425,54,25,106);
    for(let j=0;j<total;j++)rect(169+j*168/total,60,168/total-5,6,3,j<boards?"#68ecd1":j===boards?"#ffd587":"#ffffff38");
    const fail=Math.max(0,1-(clock-failed)/.42),pop=Math.max(0,1-(clock-success)/.36);
    g.save();g.translate(5*fail*Math.sin(clock*90),10*Math.max(0,1-(clock-born)*5)**2);
    rect(12,top-9,480,484,23,"#150f36aa");
    rect(12,top-10,480,480,23,grad(top,462,"#303663","#1a2149"),"#ffffff63");
    for(let i=0;i<n*n;i++){
      const x=cx(i),y=cy(i);
      rect(x-size/2+2,y-size/2+2,size-4,size-4,12,(X(i)+Y(i))%2?"#ffffff0b":"#ffffff13");
      if(!word)rect(x-3,y-3,6,6,3,"#ffffff32");
    }
    paths.forEach((p,i)=>{
      if(!p.length)return;
      g.save();g.shadowColor=colors[i];g.shadowBlur=latest===i?14*pop:0;
      g.globalAlpha=word?.78:1;
      stroke(p,colors[i],size*(word?.75:.31));
      g.restore();
      if(!word)stroke(p,"#ffffff55",size*.075);
    });
    stroke(drag,word?colors[selected]+"aa":"#ffecd4aa",size*(word?.76:.27));
    if(fail){
      g.globalAlpha=fail;stroke(flash,"#ff425c",size*(word?.8:.4),Math.min(1,fail*2));g.globalAlpha=1;
    }
    
    items.forEach((a,i)=>{
      const x=chip(i),w=462/items.length-7,ok=paths[i].length,sel=i===selected&&!ok;
      if(sel)rect(x-w/2-3,80,w+6,63,19,"#ffe08a");
      tile(x,110,w,53,ok||sel?colors[i]:cream,latest===i?.08*pop:0);
      label(ok?a.reveal:a.clue,x,110,25,w-8,navy,true,true);
      if(sel)rect(x-12,138,24,4,2,"#ffffff");
    });
    tiles.forEach((s,i)=>label(s,cx(i),cy(i),35,52,
      drag.includes(i)||paths.some(p=>p.includes(i))?navy:cream,true));

    g.restore();
    label(done+" / "+items.length+"     ·     "+T("Find the three root letters","זוך די דריי אותיות פון שורש"),252,height-25,18,440,navy);
    for(const p of particles){
      const t=clock-p.t;
      g.save();g.globalAlpha=Math.max(0,1-t/.9);
      g.translate(p.x+p.u*t,p.y+p.v*t+260*t*t);g.rotate(t*9+p.r);
      rect(-p.r,-p.r*.6,p.r*2,p.r*1.2,2,p.color);g.restore();
    }
    if(won!==null||end){
      const y=top+231-16*Math.exp(-9*(clock-won));
      rect(56,y-57,392,114,29,"#16183bf5","#ffcf83");
      label(end?T("Game over","די שפיל איז אויס"):bonus?T("Perfect!","שלימות!"):T("Well done!","זייער גוט!"),252,y-20,32,350);
      label(end?T("Score  ","פונקטן  ")+score:bonus?"+250":done+" / "+items.length,252,y+22,27,350,"#ffda77");
    }
    g.restore();
  }
  function resize(){
    c.width=Math.max(1,Math.round(c.clientWidth*window.devicePixelRatio));
    c.height=Math.round(c.width*height/504);draw();
  }
  function loop(t){
    if(paused||end||dead)return;
    const dt=Math.min(.08,(t-(last??t))/1000);last=t;clock+=dt;
    shown+=(score-shown)*(1-Math.exp(-12*dt));
    particles=particles.filter(p=>clock-p.t<.9);
    if(won!==null&&clock-won>1.65){
      if(boards===total)return finish();
      setup();
    }
    if(!end&&!dead){draw();raf=requestAnimationFrame(loop)}
  }
  const ro=new ResizeObserver(resize);
  ro.observe(c);on("resize",resize,window);
  setup();resize();if(!end)raf=requestAnimationFrame(loop);
  return {
    pause(){if(dead||paused||end)return;paused=true;cancelAnimationFrame(raf);audio?.suspend()},
    resume(){if(dead||!paused||end)return;if(owner!==null&&!c.hasPointerCapture(owner))cancel();paused=false;last=null;audio?.resume();raf=requestAnimationFrame(loop)},
    destroy(){if(dead)return;dead=true;cancelAnimationFrame(raf);events.abort();ro.disconnect();audio?.close();c.remove()}
  };
}
