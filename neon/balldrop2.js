function createFruitDrop(container,opts){
  "use strict";
  // level, stage, target tier, quantity, three-star drops, inset, small-tier items,
  // blockers, double, extra tier 7, initial orb, large-orb matching probability
  const levels=[
    [1, 1, 5, 1, 23, 12, 2, 0, 0, 0, 0, 0.63],
    [2, 1, 5, 1, 22, 12, 2, 0, 0, 0, 0, 0.63],
    [3, 1, 5, 1, 21, 12, 2, 0, 0, 0, 0, 0.63],
    [4, 2, 6, 1, 26, 21, 2, 1, 0, 0, 0, 0.63],
    [5, 2, 6, 1, 25, 21, 2, 1, 0, 0, 0, 0.63],
    [6, 2, 6, 1, 24, 21, 2, 1, 0, 0, 0, 0.63],
    [7, 2, 6, 1, 23, 21, 2, 1, 0, 0, 0, 0.63],
    [8, 2, 6, 2, 49, 21, 2, 1, 0, 0, 0, 0.63],
    [9, 2, 6, 2, 48, 21, 2, 1, 0, 0, 0, 0.63],
    [10, 3, 6, 2, 47, 21, 2, 1, 0, 0, 0, 0.63],
    [11, 4, 6, 2, 46, 21, 2, 1, 0, 0, 0, 0.63],
    [12, 5, 6, 2, 45, 21, 2, 1, 0, 0, 0, 0.63],
    [13, 5, 6, 2, 44, 21, 2, 1, 0, 0, 0, 0.63],
    [14, 5, 6, 2, 43, 21, 2, 1, 0, 0, 0, 0.63],
    [15, 6, 7, 1, 54, 21, 3, 1, 0, 0, 0, 0.63],
    [16, 7, 7, 1, 53, 21, 3, 1, 0, 0, 0, 0.63],
    [17, 8, 7, 1, 52, 21, 3, 1, 1, 0, 0, 0.63],
    [18, 8, 7, 1, 51, 21, 3, 1, 1, 0, 0, 0.63],
    [19, 8, 7, 1, 50, 21, 3, 1, 1, 0, 0, 0.63],
    [20, 8, 7, 1, 49, 21, 3, 1, 1, 0, 0, 0.63],
    [21, 8, 7, 1, 48, 21, 3, 1, 1, 0, 0, 0.63],
    [22, 8, 7, 1, 47, 21, 3, 1, 1, 0, 0, 0.63],
    [23, 8, 7, 2, 77, 21, 3, 1, 1, 0, 0, 0.63],
    [24, 8, 7, 2, 76, 21, 3, 1, 1, 0, 0, 0.63],
    [25, 8, 7, 2, 75, 21, 3, 1, 1, 0, 0, 0.63],
    [26, 9, 8, 1, 90, 22, 3, 1, 1, 0, 7, 0.99],
    [27, 9, 8, 1, 89, 22, 3, 1, 1, 0, 7, 0.99],
    [28, 9, 8, 1, 88, 22, 3, 1, 1, 0, 7, 0.99],
    [29, 9, 8, 1, 87, 22, 3, 1, 1, 0, 7, 0.99],
    [30, 9, 8, 1, 86, 22, 3, 1, 1, 0, 7, 0.99],
    [31, 9, 8, 1, 85, 22, 3, 1, 1, 0, 7, 0.99],
    [32, 9, 8, 1, 84, 22, 3, 1, 1, 0, 7, 0.99],
    [33, 10, 8, 1, 83, 25, 3, 2, 1, 0, 7, 0.92],
    [34, 10, 8, 1, 82, 25, 3, 2, 1, 0, 7, 0.92],
    [35, 10, 8, 1, 81, 25, 3, 2, 1, 0, 7, 0.92],
    [36, 10, 8, 1, 80, 25, 3, 2, 1, 0, 7, 0.92],
    [37, 10, 8, 1, 79, 25, 3, 2, 1, 0, 7, 0.92],
    [38, 11, 8, 1, 78, 27, 3, 2, 1, 0, 6, 0.91],
    [39, 11, 8, 1, 77, 27, 3, 2, 1, 0, 6, 0.91],
    [40, 11, 8, 1, 76, 27, 3, 2, 1, 0, 6, 0.91],
    [41, 11, 8, 1, 75, 27, 3, 2, 1, 0, 6, 0.91],
    [42, 11, 8, 1, 74, 27, 3, 2, 1, 0, 6, 0.91],
    [43, 11, 8, 1, 73, 27, 3, 2, 1, 0, 6, 0.91],
    [44, 11, 8, 1, 72, 27, 3, 2, 1, 0, 6, 0.91],
    [45, 12, 8, 1, 126, 29, 3, 2, 1, 3, 7, 0.948],
    [46, 12, 8, 1, 125, 29, 3, 2, 1, 3, 7, 0.948],
    [47, 12, 8, 1, 124, 29, 3, 2, 1, 4, 7, 0.948],
    [48, 12, 8, 1, 123, 29, 3, 2, 1, 4, 7, 0.948]
  ];
  const strings={
    en:["Score","Next","Game over","Level clear","Retry","Play again","Shake","Lift","Tap an orb to remove it","Goal","Core","No items","Level","Drops","Match equal sizes and related words","Merge nearby to break a blocker","Double rim earns 2×","Try again","Tier"],
    yi:["פונקטן","דער קומענדיגער","די שפיל איז אויס","שטאפל פארטיק","נאָכאַמאָל","שפיל ווידער","שאָקל","הייב אויף","דריק אויף אַ קויל","ציל","קערן","עס פעלן ווערטער","שטאפל","ווארפן","פארבינד פאַסיקע ווערטער פון דער זעלבער גרייס","פארבינד נאָענט צום שטער צו צעברעכן אים","צוויי רינגען געבן טאָפלטע פונקטן","פרוּו ווידער","גרייס"]
  };
  const S=strings[opts.lang==="yi"?"yi":"en"],cfg=levels[(opts.level?.n||1)-1],
    [level,zone,goal,need,par,inset,num,blocks,double,extra,seedTier,assist]=cfg,
    stage=opts.level?.stage||zone, W=480,H=714, floor=614,line=212,spawn=146,
    L=inset+13,R=W-L,radii=[32,33,38,44,51,59,65,74],dt=1/144,
    c=document.createElement("canvas"),g=c.getContext("2d"),
    events=new AbortController(),reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),
    rnd=Math.random,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
    keys=new Set();
  c.style.cssText="display:block;margin:auto;width:100%;max-width:min(520px,66svh);aspect-ratio:480/714;border-radius:22px;touch-action:none;user-select:none;cursor:crosshair;background:#070b16";
  c.tabIndex=0;c.setAttribute("aria-label",S[14]);container.append(c);
  let field,decks,made,drops,score,shown,combo,best,last,charge,risk,shake,aim,current,next,recent,
    fx,queue,ribbonTime,lift,ready,freeze,t,ending,result,stars,pointer=null,raf,lastFrame,acc=0,
    paused=false,dead=false,error="",audio,started=false,partners;
  function sound(k){
    if(opts.sound)return opts.sound(k);
    if(!audio)return;
    const o=audio.createOscillator(),v=audio.createGain(),at=audio.currentTime,
      [a,b,d]={drop:[340,108,.1],merge:[580,1040,.18],combo:[620,1170,.22],danger:[250,120,.2],bad:[150,83,.15],win:[490,1690,.46],over:[390,95,.42]}[k],
      mult=k==="combo"?1+Math.min(6,combo-1)*.145:1;
    o.frequency.setValueAtTime(a*mult,at);o.frequency.exponentialRampToValueAtTime(b*mult,at+d*.78);
    v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(.085,at+.008);
    v.gain.exponentialRampToValueAtTime(.0001,at+d);
    o.connect(v).connect(audio.destination);o.start();o.stop(at+d);
  }
  function orbDeal(k,partner){
    const item=partner?.item||pick(decks[k]),side=partner?!partner.side:rnd()<.52;
    const alt=item.a.filter(a=>a!==partner?.text);
    const text=partner&&item.kind==="s"&&partner.side&&alt.length&&rnd()<.38?pick(alt):side?pick(item.a):item.b;
    return {k,item,text,side:item.a.includes(text),r:radii[k],x:aim,y:spawn,u:0,v:0,angle:0,high:0,hit:-1,birth:-1,double:double&&rnd()<.115};
  }
  function target(k){
    const live=field.filter(b=>b.k===k);
    return orbDeal(k,live.length&&(rnd()<(k>=6?.96:k===5?Math.max(.77,assist):assist)||live.length>=2)?pick(live):null);
  }
  function landing(x,r){
    let y=floor-r,obj=null;
    for(const b of field){
      const dx=x-b.x,d=r+b.r;
      if(Math.abs(dx)>=d)continue;
      const top=b.y-Math.sqrt(d*d-dx*dx);
      if(top<y){y=top;obj=b}
    }
    return {y,obj};
  }
  function reachable(b){
    for(const offset of [0,-.45,.45,-.88,.88]){
      const h=landing(clamp(b.x+b.r*offset,L+b.r,R-b.r),b.r);
      if(h.obj===b&&h.y>=spawn-1)return true;
    }
    return false;
  }
  function deal(preview=false){
    // Allow for the in-flight piece and the known next turn, keeping the preview stable.
    const incoming=preview&&recent?.possible?.length;
    const reserved=b=>preview&&current&&b.k===current.k&&b.item.id===current.item.id;
    let candidates=field.filter(b=>b.k>0&&b.k<=3&&
      !(incoming&&(b===recent||recent.possible.includes(b)))&&reachable(b));
    if(preview&&current){
      if(!candidates.some(reserved)&&!(incoming&&reserved(recent)))candidates.push(current);
      else candidates=candidates.filter(b=>!reserved(b));
    }
    if(candidates.length&&(partners<=drops*.7||rnd()<.8)){
      const b=pick(candidates);return orbDeal(b.k,b);
    }
    if(incoming&&recent.k<3&&!candidates.length){
      recent.future=target(recent.k+1);
      return orbDeal(recent.k+1,recent.future);
    }
    const p=rnd(),k=p<(level<4?.64:.42)?1:p<.81?2:3;
    const b=orbDeal(k);
    const same=field.find(a=>a.k===k&&a.item.id===b.item.id);
    return same?orbDeal(k,same):b;
  }
  function put(b,x,y){b.x=x;b.y=y;field.push(b);return b}
  function reset(){
    const items=opts.getItems().slice().sort((a,b)=>Number(!!a.mastered)-Number(!!b.mastered));
    if(!items.length){error=S[11];draw();return}
    field=[];fx=[];queue=[];made=Array(9).fill(0);decks=[[]];aim=240;
    score=shown=drops=combo=best=charge=risk=shake=ready=freeze=t=stars=partners=acc=0;
    last=-10;ending=result=recent=pointer=null;lift=false;keys.clear();lastFrame=null;
    let j=0;
    for(let k=1;k<=7;k++){
      const deck=[];
      for(let i=0;i<Math.min(items.length,k<=3?num:2);i++)deck.push(items[j++%items.length]);
      decks.push(deck);
    }
    function blocker(x){put({k:0,r:31,u:0,v:0,angle:0,high:0,hit:-1},x,floor-31)}
    if(blocks)blocker(L+32);
    if(blocks>1)blocker(R-32);
    const starter=put(orbDeal(1),229,floor-33);
    if(seedTier)put(orbDeal(seedTier),L+92,floor-181);
    if(level<11)put(orbDeal(2),325,floor-38);
    current=orbDeal(1,starter);next=deal(true);started=true;
    secureDeal();if(!paused)raf=requestAnimationFrame(loop);
  }
  // Revalidate at deal time, and again just before release if the pile moved.
  // A partner is counted only by the physical landing test in drop().
  function secureDeal(){
    if(5*partners>=3*(drops+1)||!current||ending||result)return true;
    const candidates=field.filter(a=>a.k&&a.k<=3&&reachable(a));
    if(candidates.some(a=>a.k===current.k&&a.item.id===current.item.id))return true;
    if(candidates.length){
      const b=pick(candidates);current=orbDeal(b.k,b);return false;
    }
    // The pile has no accessible small orbDeal. Deal a fresh starter in an open lane.
    let x=0,y=-Infinity;
    for(let u=L+33;u<=R-33;u+=5){
      const h=landing(u,33).y;
      if(h>y){x=u;y=h}
    }
    if(y>=spawn+66){
      const b=put(orbDeal(1),x,y);current=orbDeal(1,b);
    }
    return false;
  }
  function drop(){
    if(!current||ending||result||t<ready||paused||dead||lift)return;
    if(!secureDeal())return;
    const b=current;b.x=clamp(aim,L+b.r,R-b.r);
    if(landing(b.x,b.r).y<spawn-1)return;
    b.possible=field.filter(a=>a.k===b.k&&a.item.id===b.item.id&&reachable(a));
    if(b.possible.length)partners++;
    recent=put(b,b.x,spawn);b.born=t;b.v=54;drops++;ready=t+.38;
    current=next;next=deal(true);sound("drop");
  }
  function puff(x,y,big=false){fx.push({type:"burst",t,x,y,big})}
  function clear(b){field.splice(field.indexOf(b),1)}
  function qualifies(){return made[goal]>=need&&made[7]>=extra}
  function merge(a,b){
    const x=(a.x+b.x)/2,y=(a.y+b.y)/2,k=a.k+1,aimed=(a===recent||b===recent)&&t-recent.born<=1.5;
    clear(a);clear(b);freeze=reduce?0:.047;
    combo=t-last<1.95?combo+1:1;best=Math.max(best,combo);last=t;
    if(combo%3===0)charge=Math.min(3,charge+1);
    const points=25*k*combo*(a.double||b.double?2:1);score+=points;made[k]++;
    fx.push({type:"pull",a,b,x,y,t,points,k});puff(x,y,k===8);
    if(!queue.length)ribbonTime=t;
    queue.push({a:a.text,b:a.text===b.text?(a.side?a.item.b:a.item.a[0]):b.text,points,combo});
    shake=reduce?0:k===8?7:Math.min(5,combo*1.15);
    for(const q of [...field]){
      const dx=q.x-x,dy=q.y-y,d=Math.hypot(dx,dy)||1;
      if(d>q.r+a.r*2.7+20)continue;
      q.u+=dx/d*118;q.v+=dy/d*110-52;
      if(!q.k){clear(q);puff(q.x,q.y)}
    }
    if(k<=7&&!(k===goal&&goal<8)){
      const h=put(a.future||b.future||target(k),x,y);h.birth=t;h.v=-190;h.u=(a.u+b.u)*.18;
    }
    if(qualifies())ending={win:true,time:t+Math.max(1.5,queue.length*.84)};
    sound(combo>1||k===8?"combo":"merge");
    opts.onMerge?.({item:a.item,ok:true,aimed,learned:a.text!==b.text});
  }
  function finish(win){
    if(result||dead)return;
    stars=win?drops<=par?3:drops<=par*1.38?2:1:0;
    result={win,stars,score,made:made.slice(),bestCombo:best};shown=score;
    draw();sound(win?"win":"over");opts.onGameOver?.(result);
  }
  function step(){
    if(freeze>0){freeze-=dt;return}
    t+=dt;shown+=(score-shown)*dt*13;shake*=.92;
    if(queue.length&&t-ribbonTime>.83){queue.shift();ribbonTime=t}
    while(fx.length&&t-fx[0].t>1.18)fx.shift();
    if(t>=ready&&!secureDeal())ready=t+.14;
    if(ending&&t>=ending.time)return finish(ending.win);
    aim=clamp(aim+dt*285*(keys.has("ArrowRight")-keys.has("ArrowLeft")),L+current.r,R-current.r);
    for(const a of field){
      a.v=Math.min(945,a.v+dt*1590);a.x+=a.u*dt;a.y+=a.v*dt;
      a.angle=clamp(a.angle*.977+a.u*dt/a.r,-.36,.36);
    }
    for(let p=0;p<6;p++){
      for(let i=field.length-1;i>=0;i--){
        const a=field[i];
        for(let j=i-1;j>=0;j--){
          const b=field[j],dx=a.x-b.x,dy=a.y-b.y,rr=a.r+b.r;
          if(dx*dx+dy*dy>rr*rr)continue;
          if(!ending&&a.k&&a.k===b.k&&a.item.id===b.item.id&&t-Math.max(a.birth,b.birth)>.21)return merge(a,b);
          const d=Math.sqrt(dx*dx+dy*dy),x=d?dx/d:1,y=d?dy/d:0,
            m=rr-d,f=b.r*b.r/(a.r*a.r+b.r*b.r),
            u=a.u-b.u,v=a.v-b.v,q=x*u+y*v,h=Math.max(0,-q)*(q<-85?1.18:1),
            z=clamp((v*x-u*y)*.15,-h*.18,h*.18),ix=h*x+z*y,iy=h*y-z*x;
          a.x+=x*m*f;a.y+=y*m*f;b.x-=x*m*(1-f);b.y-=y*m*(1-f);
          a.u+=ix*f;a.v+=iy*f;b.u-=ix*(1-f);b.v-=iy*(1-f);
          if(q<-180)a.hit=b.hit=t;
        }
      }
      for(const a of field){
        const x=clamp(a.x,L+a.r,R-a.r);
        if(x!==a.x){a.x=x;a.u*=-.18}
        if(a.y+a.r>=floor){
          a.y=floor-a.r;
          if(a.v>175)a.hit=t;
          if(a.v>0){a.v=a.v>85?-a.v*.19:0;a.u*=.98}
        }
      }
    }
    let alarm=0;
    for(const a of field){
      a.high=a.y-a.r<line?a.high+dt:0;alarm=Math.max(alarm,a.high);
      if(a.possible&&!a.missed&&!ending&&a.possible.length){
        const b=field.find(b=>a!==b&&b.k===a.k&&a.item.id!==b.item.id&&dist(a,b)<a.r+b.r+1);
        if(!b||Math.hypot(a.u,a.v)>12||Math.hypot(b.u,b.v)>12){a.rest=0;continue}
        if(a.contact!==b){a.contact=b;a.rest=0}
        a.rest+=dt;
        if(a.rest>.31&&t-a.born<1.5&&a.possible.some(m=>field.includes(m))&&!field.some(m=>a!==m&&m.k===a.k&&m.item.id===a.item.id&&dist(a,m)<=a.r+m.r+1)){
          a.missed=true;fx.push({type:"miss",x:a.x,y:a.y,t});sound("bad");
          opts.onMerge?.({item:a.item,other:b.item,ok:false,aimed:true});
        }
      }
    }
    if(alarm>.55&&risk<=.55&&!ending)sound("danger");
    risk=alarm;
    if(!ending&&risk>=2)finish(false);
  }
  const cyan="#44e7ff",white="#f5f9ff",muted="#a1b2ce",coral="#ff726e",
    palette=[cyan,"#b491ff","#ff6cc9","#b4f454","#ffbd54","#548cff",coral,"#66ffdb","#f09aff","#a1bfff"];
  function ramp(gradient,...colors){
    colors.forEach((a,i)=>gradient.addColorStop(i/(colors.length-1),a));return gradient;
  }
  function vertical(y,h,...colors){return ramp(g.createLinearGradient(0,y,0,y+h),...colors)}
  function backdrop(){
    g.setTransform(c.width/W,0,0,c.height/H,0,0);
    g.fillStyle=vertical(0,H,"#101932","#0a1022","#050811");g.fillRect(0,0,W,H);
    g.lineJoin=g.lineCap="round";
  }
  function shape(fill,border,width=1){
    if(fill){g.fillStyle=fill;g.fill()}
    if(border){g.strokeStyle=border;g.lineWidth=width;g.stroke()}
  }
  function box(x,y,w,h,r,fill,border,width){
    g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);shape(fill,border,width);
  }
  function disc(x,y,r,fill,border,width){
    g.beginPath();g.arc(x,y,r,0,2*Math.PI);shape(fill,border,width);
  }
  function label(value,x,y,max,w,color=white,he=false,wrap=false){
    const s=String(value),rtl=/[א-ת]/.test(s),family=(he&&rtl?opts.hebFont:opts.uiFont)||"Arial, sans-serif";
    g.direction=rtl?"rtl":"ltr";g.textAlign="center";g.textBaseline="alphabetic";
    const font=px=>"600 "+px+"px "+family;
    g.font=font(max);
    const fit=t=>max*Math.min(1,w/Math.max(1,g.measureText(t).width));
    let lines=[s],z=fit(s);
    if(wrap&&z<max*.8)for(let j=1;j<s.length-1;j++)if(s[j]===" "){
      const a=[s.slice(0,j),s.slice(j+1)],u=Math.min(max*.72,...a.map(fit));
      if(u>z){z=u;lines=a}
    }
    g.fillStyle=color;g.font=font(z);
    lines.forEach((a,i)=>{
      const m=g.measureText(a);
      g.fillText(a,x,y+(i-(lines.length-1)/2)*z*1.16+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,w);
    });
  }
  function icon(kind,x,y,tint=muted){
    g.save();g.translate(x,y);g.beginPath();
    if(kind===0){
      g.moveTo(-5,-11);g.lineTo(-14,-3);g.lineTo(-5,5);g.moveTo(-13,-3);g.lineTo(5,-3);
      g.bezierCurveTo(17,-3,17,13,5,13);g.lineTo(-3,13);
    }else if(kind===1){
      g.arc(0,0,12,-2.4,2.85);g.moveTo(-10,-14);g.lineTo(-10,-6);g.lineTo(-2,-6);
    }else{
      g.arc(0,-4,10,2.1,Math.PI*2+.99);g.lineTo(4,8);g.lineTo(-4,8);g.lineTo(-5,5);g.moveTo(-3,13);g.lineTo(3,13);
    }
    shape(null,tint,2.45);g.restore();
  }
  function pulse(x,y,r,u,color){
    if(u<0||u>=1)return;
    g.save();g.globalAlpha*=1-u;disc(x,y,r*(.45+.85*u),null,color,2.5*(1-u)+.5);
    for(let j=0;j<5;j++){
      const a=j*1.256+.4,d=r*(.61+u);
      disc(x+d*Math.cos(a),y+d*Math.sin(a),1.9*(1-u),white);
    }
    g.restore();
  }
  function finishPanel(title,points,stars,action,y){
    g.fillStyle="#050913ec";g.fillRect(0,0,W,H);
    label(title,W/2,y-175,35,W-60);
    label(points,W/2,y-112,31,W-50,cyan);
    for(let i=0;i<3&&stars;i++){
      const x=W/2+(i-1)*38;
      g.beginPath();
      for(let j=0;j<10;j++){
        const a=j*Math.PI/5-Math.PI/2,r=j%2?6:13;
        g.lineTo(x+r*Math.cos(a),y-65+r*Math.sin(a));
      }
      g.closePath();shape(i<stars?palette[4]:null,i<stars?palette[4]:"#54617a",1.6);
    }
    box(W/2,y,248,54,27,"#162c41",cyan,1.6);label(action,W/2,y,23,212);
  }
  function orb(b,x,y,m=1){
    if(!b||m<=0)return;
    const r=b.r,h=palette[b.k-1]||"#657188",age=t-b.birth;
    if(!reduce&&age<.35)m*=clamp((age-.08)*9,0,1)+.12*Math.sin(clamp((age-.19)*20,0,Math.PI));
    if(m<=0)return;
    const z=reduce?0:.14*Math.max(0,1-5*(t-b.hit));
    g.save();g.translate(x,y);g.scale(m*(1+z),m*(1-z));
    g.save();g.rotate(b.angle*.38);
    disc(0,4,r,"#01040dc9");
    const lens=g.createRadialGradient(-.32*r,-.42*r,.01*r,0,0,r);
    for(const [v,color] of [[0,h+"79"],[.32,h+"4a"],[.67,h+"18"],[.84,h+"35"],[.95,h+"9c"],[1,h+"e0"]])lens.addColorStop(v,color);
    g.shadowColor=h+"85";g.shadowBlur=7;
    disc(0,0,r,"#071128");g.shadowBlur=0;disc(0,0,r,lens,vertical(-r,2*r,white,h,h+"88",h),1.55);
    g.beginPath();g.ellipse(-.31*r,-.63*r,.36*r,.115*r,-.46,0,Math.PI*2);
    shape(vertical(-.9*r,.42*r,"#ffffffdc","#ffffff04"));
    g.beginPath();g.arc(0,0,r*.88,.6,1.8);shape(null,h+"94",1.4);
    if(b.double)disc(0,0,r-4,null,white,1.5);
    g.restore();
    if(!b.k){
      g.beginPath();g.moveTo(-7,-13);g.lineTo(2,-5);g.lineTo(-3,1);g.lineTo(9,13);shape(null,"#8996ac",2.6);
    }else{
      g.shadowColor="#01061b";g.shadowBlur=4;
      label(b.text,0,1,Math.min(34,r*.73),r*1.72,white,true,true);
      if(b.double)label("×2",0,r*.59,16,r*.77);
    }
    g.restore();
  }
  function draw(){
    if(dead)return;
    backdrop();
    if(error){label(error,240,340,25,430);return}
    if(!started)return;
    const goalText=goal===8?S[10]:S[18]+" "+goal;
    label(S[0]+"  "+Math.round(shown),80,35,21,141);
    label(goalText+"   "+made[goal]+"/"+need,234,35,21,149,palette[goal-1]);
    if(opts.lang==="yi")S[1].split(" ").forEach((s,i)=>label(s,353,24+i*23,19,88,muted));else label(S[1],353,35,19,80,muted);orb(next,432,39,31/next.r);
    if(extra)label(S[18]+" 7   "+made[7]+"/"+extra,234,65,18,140,palette[6]);
    g.save();g.translate(shake*Math.sin(t*120),shake*Math.cos(t*94));
    g.beginPath();g.moveTo(L,spawn+23);g.arcTo(L,floor,240,floor,22);
    g.arcTo(R,floor,R,spawn,22);g.lineTo(R,spawn+23);
    shape(null,vertical(spawn,470,"#2f5477","#477895","#569cc2"),2);
    const hot=risk>.55;
    g.beginPath();g.moveTo(L,line);g.lineTo(R,line);
    shape(null,hot?coral:"#303e5a",hot?2:1);
    if(hot&&!reduce){g.globalAlpha=.35+.25*Math.sin(t*7);box(240,line,R-L,6,2,coral);g.globalAlpha=1}
    if(!ending&&!result&&!lift){
      const x=clamp(aim,L+current.r,R-current.r),y=landing(x,current.r).y;
      if(y>spawn+current.r*2){
        g.beginPath();g.moveTo(x,spawn+current.r);g.lineTo(x,y-current.r);
        shape(null,palette[current.k-1]+"60",1.4);
        disc(x,y,current.r,palette[current.k-1]+"0a",palette[current.k-1]+"5e",1.4);
      }
      orb(current,x,spawn,reduce?1:clamp(1-(ready-t)*4,0,1));
    }
    for(const b of field)orb(b,b.x,b.y);
    for(const f of fx){
      const u=t-f.t;
      if(f.type==="pull"&&u<.16&&!reduce){
        const a=u/.16;
        for(const b of [f.a,f.b])orb(b,b.x+(f.x-b.x)*a,b.y+(f.y-b.y)*a,1-a*.95);
      }else if(f.type==="burst"&&u>.1){
        if(f.big&&u<.48)disc(f.x,f.y,70,ramp(g.createRadialGradient(f.x,f.y,0,f.x,f.y,70),white,cyan+"cc",cyan+"00"));
        if(!reduce)pulse(f.x,f.y,f.big?128:49,(u-.1)/(f.big?.86:.43),f.big?white:cyan);
      }else if(f.type==="miss"&&u<.5)disc(f.x,f.y,41,null,coral,2);
    }
    g.restore();
    if(queue.length){
      const a=queue[0];label(a.a,146,650,25,142,white,true,true);label("=",229,650,20,22,muted);
      label(a.b,310,650,25,128,white,true,true);if(a.combo>1)label("×"+a.combo,412,650,22,57,cyan);
    }else if(lift||(!drops&&t<4)){
      g.globalAlpha=lift?1:clamp(4-t,0,1);
      label(S[lift?8:level===4?15:level===17?16:14],240,649,20,440,muted);g.globalAlpha=1;
    }
    label(S[13]+"  "+drops+"/"+par,240,689,19,210,muted);
    if(charge){label(S[6]+" "+charge,72,689,20,128,cyan);label(S[7]+" "+charge,410,689,20,128,cyan)}
    if(result){
      finishPanel(S[result.win?3:2],S[0]+"  "+score,stars,S[result.win?5:4],469);
      if(!result.win)label(goalText+"   "+made[goal]+"/"+need,240,406,23,320,muted);
    }
  }

  function loop(ms){
    if(dead||paused||result)return;
    acc+=Math.min(.085,(ms-(lastFrame??ms))/1000);lastFrame=ms;
    while(acc>=dt&&!paused&&!result&&!dead){acc-=dt;step()}
    if(!result&&!dead&&!paused){draw();raf=requestAnimationFrame(loop)}
  }
  function resize(){
    const w=Math.max(1,Math.round(c.clientWidth*window.devicePixelRatio));
    c.width=w;c.height=Math.round(w*H/W);draw();
  }
  const observer=new ResizeObserver(resize);
  observer.observe(c);
  const on=(name,fn,el=c)=>el.addEventListener(name,fn,{signal:events.signal});
  on("resize",resize,window);
  function point(e){const r=c.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
  function unlock(){
    if(!opts.sound&&window.AudioContext){
      audio ||= new AudioContext();if(audio.state==="suspended")audio.resume();
    }
  }
  on("pointerdown",e=>{
    if(paused||!started||pointer!==null||e.button!==0)return;
    unlock();c.focus({preventScroll:true});const p=point(e);
    if(result){if(Math.abs(p.x-240)<145&&Math.abs(p.y-469)<37)reset();return}
    if(ending)return;
    if(p.y>=647){
      if(charge&&p.x>350)lift=!lift;
      else if(charge&&p.x<130){
        lift=false;charge--;shake=reduce?0:7;
        for(const b of field){b.u=(240-b.x)*1.45+rnd()*188-94;b.v=-240-rnd()*160}
      }
      return;
    }
    if(lift){
      const b=field.find(a=>a.k&&dist(a,p)<=a.r);
      if(b){clear(b);puff(b.x,b.y);charge--;lift=false}
      return;
    }
    pointer=e.pointerId;c.setPointerCapture(pointer);aim=p.x;
  });
  on("pointermove",e=>{
    if(!paused&&started&&!result&&(pointer===e.pointerId||pointer===null&&e.pointerType==="mouse"))aim=point(e).x;
  });
  on("pointerup",e=>{if(e.pointerId===pointer){pointer=null;aim=point(e).x;drop()}});
  for(const name of ["lostpointercapture","pointercancel"])on(name,e=>{if(e.pointerId===pointer)pointer=null});
  on("keydown",e=>{
    if(paused||!started||!["ArrowLeft","ArrowRight","Space"].includes(e.code))return;
    e.preventDefault();unlock();
    if(e.code==="Space"){if(!e.repeat){if(result)reset();else drop()}}
    else{keys.add(e.code);if(!e.repeat)aim+=e.code==="ArrowLeft"?-10:10}
  });
  on("keyup",e=>keys.delete(e.code));on("blur",()=>keys.clear());
  resize();
  reset();draw();
  return {
    pause(){if(dead||paused)return;paused=true;cancelAnimationFrame(raf);pointer=null;keys.clear();audio?.suspend()},
    resume(){if(!paused||dead)return;paused=false;lastFrame=null;audio?.resume();if(started&&!result)raf=requestAnimationFrame(loop)},
    destroy(){if(dead)return;dead=true;cancelAnimationFrame(raf);events.abort();observer.disconnect();audio?.close();c.remove();}
  };
}
