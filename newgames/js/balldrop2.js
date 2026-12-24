function createFruitDrop(container,opts){
  "use strict";
  // level, stage, target tier, quantity, three-star drops, inset, small-tier items,
  // stones, leaf, jug, gold, chain lamps, extra pomegranates, starting fruit, large-fruit matching probability
  const levels=[
    [1,1,5,1,23,12,2,0,0,0,0,0,0,0,0.63],
    [2,1,5,1,22,12,2,0,0,0,0,0,0,0,0.63],
    [3,1,5,1,21,12,2,0,0,0,0,0,0,0,0.63],
    [4,2,6,1,26,21,2,1,0,0,0,0,0,0,0.63],
    [5,2,6,1,25,21,2,1,0,0,0,0,0,0,0.63],
    [6,2,6,1,24,21,2,1,0,0,0,0,0,0,0.63],
    [7,2,6,1,23,21,2,1,0,0,0,0,0,0,0.63],
    [8,2,6,2,49,21,2,1,0,0,0,0,0,0,0.63],
    [9,2,6,2,48,21,2,1,0,0,0,0,0,0,0.63],
    [10,3,6,2,47,21,2,1,0,0,0,0,0,0,0.63],
    [11,4,6,2,46,21,2,1,1,0,0,0,0,0,0.63],
    [12,5,6,2,45,21,2,1,1,0,0,0,0,0,0.63],
    [13,5,6,2,44,21,2,1,1,0,0,0,0,0,0.63],
    [14,5,6,2,43,21,2,1,1,0,0,0,0,0,0.63],
    [15,6,7,1,54,21,3,1,1,1,0,0,0,0,0.63],
    [16,7,7,1,53,21,3,1,1,1,0,0,0,0,0.63],
    [17,8,7,1,52,21,3,1,1,1,1,0,0,0,0.63],
    [18,8,7,1,51,21,3,1,1,1,1,0,0,0,0.63],
    [19,8,7,1,50,21,3,1,1,1,1,0,0,0,0.63],
    [20,8,7,1,49,21,3,1,1,1,1,0,0,0,0.63],
    [21,8,7,1,48,21,3,1,1,1,1,0,0,0,0.63],
    [22,8,7,1,47,21,3,1,1,1,1,0,0,0,0.63],
    [23,8,7,2,77,21,3,1,1,1,1,0,0,0,0.63],
    [24,8,7,2,76,21,3,1,1,1,1,0,0,0,0.63],
    [25,8,7,2,75,21,3,1,1,1,1,0,0,0,0.63],
    [26,9,8,1,90,22,3,1,1,1,1,0,0,7,0.99],
    [27,9,8,1,89,22,3,1,1,1,1,0,0,7,0.99],
    [28,9,8,1,88,22,3,1,1,1,1,0,0,7,0.99],
    [29,9,8,1,87,22,3,1,1,1,1,0,0,7,0.99],
    [30,9,8,1,86,22,3,1,1,1,1,0,0,7,0.99],
    [31,9,8,1,85,22,3,1,1,1,1,0,0,7,0.99],
    [32,9,8,1,84,22,3,1,1,1,1,0,0,7,0.99],
    [33,10,8,1,83,25,3,2,1,1,1,0,0,7,0.92],
    [34,10,8,1,82,25,3,2,1,1,1,0,0,7,0.92],
    [35,10,8,1,81,25,3,2,1,1,1,0,0,7,0.92],
    [36,10,8,1,80,25,3,2,1,1,1,0,0,7,0.92],
    [37,10,8,1,79,25,3,2,1,1,1,0,0,7,0.92],
    [38,11,8,1,78,27,3,2,1,1,1,1,0,6,0.91],
    [39,11,8,1,77,27,3,2,1,1,1,1,0,6,0.91],
    [40,11,8,1,76,27,3,2,1,1,1,1,0,6,0.91],
    [41,11,8,1,75,27,3,2,1,1,1,1,0,6,0.91],
    [42,11,8,1,74,27,3,2,1,1,1,1,0,6,0.91],
    [43,11,8,1,73,27,3,2,1,1,1,2,0,6,0.91],
    [44,11,8,1,72,27,3,2,1,1,1,2,0,6,0.91],
    [45,12,8,1,126,29,3,2,1,1,1,2,3,7,0.948],
    [46,12,8,1,125,29,3,2,1,1,1,2,3,7,0.948],
    [47,12,8,1,124,29,3,2,1,1,1,2,4,7,0.948],
    [48,12,8,1,123,29,3,2,1,1,1,3,4,7,0.948]
  ];
  const strings={
    en:["Score","Next","Game over","Harvest complete!","Retry","Play again","Shake","Lift","Tap a fruit to lift it","Loading the orchard…","Check the image folder","No items available","Level","Drops","Chain","Make","Merge beside a stone to crack it.","Merge beside the leaf to uncover its word.","Two nearby merges open the jug.","Golden fruit doubles the points.","The basket is narrower. Aim carefully.","Chain merges light the lamps.","Match a word with its answer on the same fruit.","Also collect extra pomegranates.","Lamps","Mistake","Three stars","Fruit collected"],
    yi:["פונקטן","דער קומענדיגער","די שפיל איז אויס","זייער גוט!","נאָכאַמאָל","שפיל ווידער","שאָקל","הייב אויף","דריק אויף אַ פרוכט","מען גרייט צו דעם גאָרטן…","קוק איבער דעם בילדער אָרט","עס פעלן ווערטער","שטאפל","ווארפן","קאָמבאָ","מאַך","פארבינד נעבן אַ שטיין אים צו צעברעכן.","פארבינד נעבן דעם בלאַט צו זען דאָס וואָרט.","צוויי מאָל נעבן דעם קרוג און ער עפנט זיך.","גאָלדענע פרוכט גיט טאָפלטע פונקטן.","דער קאָרב איז שמאָלער. ציל גוט.","אַ קאָמבאָ צינדט אָן די לעמפ.","פארבינד אַ וואָרט מיטן טייטש אויף דער זעלבער פרוכט.","זאַמל נאָך מילגרוימען.","לעמפ","טעות","דריי שטערן","געזאַמלטע פרוכט"]
  };
  const S=strings[opts.lang==="yi"?"yi":"en"],cfg=levels[(opts.level?.n||1)-1],
    [level,zone,goal,need,par,inset,num,stones,leaf,jug,gold,lamps,extra,seedTier,assist]=cfg,
    stage=opts.level?.stage||zone, W=480,H=714, floor=614,line=212,spawn=146,
    L=inset+13,R=W-L,radii=[32,33,38,44,51,59,65,74],dt=1/144,
    images={},c=document.createElement("canvas"),g=c.getContext("2d"),
    events=new AbortController(),reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),
    rnd=Math.random,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
    keys=new Set(),art=["wheat","barley","grape","olive","date","fig","pomegranate","basket","stone","leaf","jug","lamp","star","seed","juice","crack","crate","ribbon","paper","land"+stage];
  c.style.cssText="display:block;margin:auto;width:100%;max-width:min(520px,66svh);aspect-ratio:480/714;border-radius:22px;touch-action:none;user-select:none;cursor:crosshair;background:#33251f";
  c.tabIndex=0;c.setAttribute("aria-label",S[22]);container.append(c);
  let field,decks,made,drops,score,shown,combo,best,last,charge,lit,risk,shake,aim,current,next,recent,
    fx,queue,ribbonTime,lift,ready,freeze,t,ending,result,stars,pointer=null,raf,lastFrame,acc=0,
    paused=false,dead=false,loaded=0,error="",audio,started=false,partners;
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
  function fruit(k,partner){
    const item=partner?.item||pick(decks[k]),side=partner?!partner.side:rnd()<.52;
    const alt=item.a.filter(a=>a!==partner?.text);
    const text=partner&&item.kind==="s"&&partner.side&&alt.length&&rnd()<.38?pick(alt):side?pick(item.a):item.b;
    return {k,item,text,side:item.a.includes(text),r:radii[k],x:aim,y:spawn,u:0,v:0,angle:0,high:0,hit:-1,birth:-1,gold:gold&&rnd()<.115};
  }
  function target(k){
    const live=field.filter(b=>b.k===k&&!b.hidden);
    return fruit(k,live.length&&(rnd()<(k>=6?.96:k===5?Math.max(.77,assist):assist)||live.length>=2)?pick(live):null);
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
    let candidates=field.filter(b=>b.k>0&&b.k<=3&&!b.hidden&&
      !(incoming&&(b===recent||recent.possible.includes(b)))&&reachable(b));
    if(preview&&current){
      if(!candidates.some(reserved)&&!(incoming&&reserved(recent)))candidates.push(current);
      else candidates=candidates.filter(b=>!reserved(b));
    }
    if(candidates.length&&(partners<=drops*.7||rnd()<.8)){
      const b=pick(candidates);return fruit(b.k,b);
    }
    if(incoming&&recent.k<3&&!candidates.length){
      recent.future=target(recent.k+1);
      return fruit(recent.k+1,recent.future);
    }
    const p=rnd(),k=p<(level<4?.64:.42)?1:p<.81?2:3;
    const b=fruit(k);
    const same=field.find(a=>!a.hidden&&a.k===k&&a.item.id===b.item.id);
    return same?fruit(k,same):b;
  }
  function put(b,x,y){b.x=x;b.y=y;field.push(b);return b}
  function reset(){
    const items=opts.getItems().slice().sort((a,b)=>Number(!!a.mastered)-Number(!!b.mastered));
    if(!items.length){error=S[11];draw();return}
    field=[];fx=[];queue=[];made=Array(9).fill(0);decks=[[]];aim=240;
    score=shown=drops=combo=best=charge=lit=risk=shake=ready=freeze=t=stars=partners=acc=0;
    last=-10;ending=result=recent=pointer=null;lift=false;keys.clear();lastFrame=null;
    let j=0;
    for(let k=1;k<=7;k++){
      const deck=[];
      for(let i=0;i<Math.min(items.length,k<=3?num:2);i++)deck.push(items[j++%items.length]);
      decks.push(deck);
    }
    function obstacle(type,x){put({type,k:0,r:31,life:type==="jug"?2:1,u:0,v:0,angle:0,high:0,hit:-1},x,floor-31)}
    if(stones)obstacle("stone",L+32);
    if(stones>1)obstacle("stone",R-32);
    if(jug)obstacle("jug",R-(stones>1?96:33));
    if(leaf)put({...fruit(2),hidden:true},L+100,floor-38);
    const starter=put(fruit(1),229,floor-33);
    if(seedTier)put(fruit(seedTier),L+92,floor-181);
    if(!leaf)put(fruit(2),325,floor-38);
    current=fruit(1,starter);next=deal(true);started=true;
    secureDeal();if(!paused)raf=requestAnimationFrame(loop);
  }
  // Revalidate at deal time, and again just before release if the pile moved.
  // A partner is counted only by the physical landing test in drop().
  function secureDeal(){
    if(5*partners>=3*(drops+1)||!current||ending||result)return true;
    const candidates=field.filter(a=>a.k&&a.k<=3&&!a.hidden&&reachable(a));
    if(candidates.some(a=>a.k===current.k&&a.item.id===current.item.id))return true;
    if(candidates.length){
      const b=pick(candidates);current=fruit(b.k,b);return false;
    }
    // The pile has no accessible small fruit. Deal a fresh starter in an open lane.
    let x=0,y=-Infinity;
    for(let u=L+33;u<=R-33;u+=5){
      const h=landing(u,33).y;
      if(h>y){x=u;y=h}
    }
    if(y>=spawn+66){
      const b=put(fruit(1),x,y);current=fruit(1,b);
    }
    return false;
  }
  function drop(){
    if(!current||ending||result||t<ready||paused||dead||lift)return;
    if(!secureDeal())return;
    const b=current;b.x=clamp(aim,L+b.r,R-b.r);
    if(landing(b.x,b.r).y<spawn-1)return;
    b.possible=field.filter(a=>a.k===b.k&&!a.hidden&&a.item.id===b.item.id&&reachable(a));
    if(b.possible.length)partners++;
    recent=put(b,b.x,spawn);b.born=t;b.v=54;drops++;ready=t+.38;
    current=next;next=deal(true);sound("drop");
  }
  function puff(x,y,big=false){fx.push({type:"burst",t,x,y,big})}
  function clear(b){field.splice(field.indexOf(b),1)}
  function qualifies(){return made[goal]>=need&&lit>=lamps&&made[7]>=extra}
  function merge(a,b){
    const x=(a.x+b.x)/2,y=(a.y+b.y)/2,k=a.k+1,aimed=(a===recent||b===recent)&&t-recent.born<=1.5;
    clear(a);clear(b);freeze=reduce?0:.047;
    combo=t-last<1.95?combo+1:1;best=Math.max(best,combo);last=t;
    if(combo%3===0)charge=Math.min(3,charge+1);
    if(combo>=2&&lamps)lit=Math.min(lamps,lit+1);
    const points=25*k*combo*(a.gold||b.gold?2:1);score+=points;made[k]++;
    fx.push({type:"pull",a,b,x,y,t,points,k});puff(x,y,k===8);
    if(!queue.length)ribbonTime=t;
    queue.push({a:a.text,b:a.text===b.text?(a.side?a.item.b:a.item.a[0]):b.text,points,combo});
    shake=reduce?0:k===8?7:Math.min(5,combo*1.15);
    for(const q of [...field]){
      const dx=q.x-x,dy=q.y-y,d=Math.hypot(dx,dy)||1;
      if(d>q.r+a.r*2.7+20)continue;
      q.u+=dx/d*118;q.v+=dy/d*110-52;
      if(q.hidden){q.hidden=false;puff(q.x,q.y)}
      if(!q.k&&--q.life===0){
        clear(q);puff(q.x,q.y);
        if(q.type==='stone')fx.push({type:'crack',x:q.x,y:q.y,t});
        if(q.type==="jug"){
          const h=deal();put(h,q.x,q.y);h.v=-250;h.birth=t;
        }
      }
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
          if(!ending&&a.k&&a.k===b.k&&!a.hidden&&!b.hidden&&a.item.id===b.item.id&&t-Math.max(a.birth,b.birth)>.21)return merge(a,b);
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
        const b=field.find(b=>a!==b&&!b.hidden&&b.k===a.k&&a.item.id!==b.item.id&&dist(a,b)<a.r+b.r+1);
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
  function img(key,x,y,w,h=w){
    const a=images[key];if(a?.naturalWidth)g.drawImage(a,x-w/2,y-h/2,w,h);
  }
  function text(str,x,y,max,width,color="#42230f",he=false,wrap=false){
    str=String(str);const rtl=/[א-ת]/.test(str);
    g.direction=rtl?"rtl":"ltr";g.textAlign="center";g.textBaseline="alphabetic";
    const font=(he&&rtl?opts.hebFont:opts.uiFont)||"Arial, sans-serif";
    g.font="bold "+max+"px "+font;
    const fit=s=>Math.min(max,max*width/Math.max(1,g.measureText(s).width));
    let size=fit(str),lines=[str];
    if(wrap&&size<max*.78)for(let i=1;i<str.length-1;i++)if(str[i]===" "){
      const pair=[str.slice(0,i),str.slice(i+1)],z=Math.min(max*.63,...pair.map(fit));
      if(z>size){size=z;lines=pair}
    }
    g.font="bold "+size+"px "+font;g.fillStyle=color;
    lines.forEach((s,i)=>{
      const m=g.measureText(s);
      g.fillText(s,x,y+(i-(lines.length-1)*.5)*size*1.15+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,width);
    });
  }
  function object(b,x,y,scale=1){
    if(!b||scale<=0)return;
    const r=b.r,age=t-b.birth,z=reduce?0:Math.max(0,1-(t-b.hit)*5)*.15;
    if(!reduce&&age<.34)scale*=clamp((age-.09)*9,0,1)+.13*Math.sin(clamp((age-.18)*20,0,Math.PI));
    if(scale<=0)return;
    g.save();g.translate(x,y);g.scale(scale,scale);
    g.save();g.rotate(reduce?0:b.angle);g.scale(1+z,1-z);
    if(b.gold){g.shadowColor="#ffce00";g.shadowBlur=15}
    img(b.k?art[b.k-1]:b.life===1&&b.type==="jug"?"jug":b.type,0,0,2.06*r);
    g.restore();
    if(b.k&&!b.hidden){
      const w=r*1.97,h=Math.min(r*1.08,48);
      img("paper",0,3,w,h);
      text(b.text,0,3,Math.min(26,r*.68),w*.86,"#361d10",true,true);
      if(b.gold)img("star",r*.5,-r*.64,r*.64);
    }
    if(b.hidden)img("leaf",0,0,2*r);
    if(b.type==="jug")text(b.life,0,7,20,30,"white");
    g.restore();
  }
  function progress(y){
    const list=[[art[goal-1],made[goal],need]];
    if(extra)list.push(["pomegranate",made[7],extra]);
    if(lamps)list.push(["lamp",lit,lamps]);
    const width=205/list.length;
    list.forEach(([key,val,max],i)=>{
      const x=240+(i-(list.length-1)/2)*width;
      if(key==="lamp"&&val===0)g.globalAlpha=.46;
      img(key,x-width*.24,y,Math.min(40,width*.5));g.globalAlpha=1;
      text(val+"/"+max,x+width*.15,y,22,width*.52);
    });
  }
  function draw(){
    if(dead)return;
    g.setTransform(c.width/W,0,0,c.height/H,0,0);g.clearRect(0,0,W,H);
    img("land"+stage,240,357,480,714);
    if(!started||error){
      img("paper",240,357,394,80);
      text(error||S[9]+" "+Math.floor(loaded/art.length*100)+"%",240,357,21,345,images.paper?.naturalWidth?"#392011":"white");return;
    }
    const now=reduce?0:t;
    img("paper",65,47,126,81);text(S[0],65,32,17,90);
    text(Math.round(shown),65,61,26,100);
    img("paper",240,47,227,84);
    text(S[12]+" "+level+"   ·   "+S[15],240,30,16,184);progress(59);
    img("paper",415,47,126,82);text(S[1],415,29,15,100);object(next,415,59,24/next.r);
    g.save();
    g.translate(shake*Math.sin(now*92),shake*Math.cos(now*78));
    g.fillStyle="rgba(56,29,16,.22)";g.fillRect(L,190,R-L,floor-190);
    img("crate",240,412,480-2*inset,468);
    const hot=risk>.55;
    g.save();g.lineWidth=hot?5:2.5;g.strokeStyle=hot?"#ff3730":"#fff1ad";
    g.setLineDash([10,7]);g.globalAlpha=hot?.76+.23*Math.sin(now*8):.83;
    g.beginPath();g.moveTo(L,line);g.lineTo(R,line);g.stroke();g.restore();
    if(!ending&&!result&&!lift){
      const x=clamp(aim,L+current.r,R-current.r),y=landing(x,current.r).y;
      if(y>spawn+current.r*2){
        g.globalAlpha=.78;
        for(let i=spawn+current.r+9+now*38%19;i<y-current.r;i+=19)img("seed",x,i,6,9);
        g.globalAlpha=.42;object(current,x,y);g.globalAlpha=1;
      }
      object(current,x,spawn,reduce?1:clamp(1-(ready-t)*4,0,1));
    }
    for(const b of field)object(b,b.x,b.y);
    for(const f of fx){
      const u=t-f.t;
      g.save();
      if(f.type==="pull"){
        const p=clamp(u*6,0,1);
        if(!reduce&&p<1)for(const b of [f.a,f.b])object(b,b.x+(f.x-b.x)*p,b.y+(f.y-b.y)*p,1-p*.92);
        if(f.k===8){
          const size=reduce?144:176*Math.min(1,u*5);
          img("basket",clamp(f.x,90,390),f.y-80*u,size);
        }
        g.globalAlpha=clamp((1-u)*3,0,1);
        text("+"+f.points,f.x,f.y-54-54*u,26,92,"#fff9be");
      }else if(f.type==="crack"){g.globalAlpha=clamp(1-u*3,0,1);img("crack",f.x,f.y,64);
      }else if(f.type==="miss"){
        g.globalAlpha=clamp((.8-u)*3,0,1);img("ribbon",f.x,f.y-42,112,35);text(S[25],f.x,f.y-42,14,76,"white");
      }else if(!reduce){
        g.globalAlpha=clamp((1-u)*2,0,1);
        for(let i=0;i<(f.big?56:16);i++){
          const d=(f.big?2:1)*(1-Math.exp(-5*u))*(36+i%6*11);
          g.save();g.translate(f.x+d*Math.sin(i*2.4),f.y+d*Math.cos(i*2.4)+115*u*u);g.rotate(u*6+i);
          img(["leaf","seed","juice","star"][i%4],0,0,9+i%5*2);g.restore();
        }
      }
      g.restore();
    }
    g.restore();
    if(!drops&&!lift&&!queue.length&&t<6){
      img("paper",240,325,goal*41+48,60);
      for(let i=0;i<goal;i++)img(art[i],240+(i-(goal-1)/2)*41,325,32+i);
    }
    const tip=({4:16,11:17,15:18,17:19,26:20,38:21,45:23})[level]||22;
    if(queue.length){
      const q=queue[0],y=260;
      img("ribbon",240,y,438,62);
      text(q.a,166,y,23,123,"#fffbe5",true,true);text("↔",240,y,20,21,"#ffdc79");text(q.b,314,y,23,122,"#fffbe5",true,true);
      if(q.combo>1){
        img("paper",240,y+47,150+Math.min(q.combo,6)*10,46);
        text(S[14]+" ×"+q.combo,240,y+47,22,145);
      }
    }else if(lift||(!drops&&t<6)){
      img("paper",240,270,425,63);text(lift?S[8]:S[tip],240,270,19,355,undefined,false,true);
    }
    img("paper",240,679,215,59);
    text(S[13]+" "+drops+" / "+par,240,673,17,180);
    text(S[26],240,689,14,169);
    for(const i of [0,1]){
      const x=i?414:66;
      g.globalAlpha=charge?1:.78;img("paper",x,679,126,58);
      text(S[6+i]+" "+charge,x,679,18,100);g.globalAlpha=1;
    }
    if(result){
      g.fillStyle="#251304aa";g.fillRect(0,0,W,H);
      img("paper",240,346,419,330);
      img("ribbon",240,223,446,86);text(result.win?S[3]:S[2],240,223,28,295,"#fff9dc");
      if(result.win)for(let i=0;i<stars;i++)img("star",240+(i-(stars-1)/2)*75,297,70);
      else text(S[27],240,303,22,288);
      progress(357);text(S[0]+" "+score,240,405,23,265);
      img("ribbon",240,469,290,66);text(result.win?S[5]:S[4],240,469,22,177,"white");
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
  for(const key of art){
    const a=images[key]=new Image();
    a.onload=()=>{if(dead)return;if(++loaded===art.length)reset();draw()};
    a.onerror=()=>{error=S[10];draw()};
    a.src=(key.startsWith("land")?(opts.worldBase??"img/world/"):(opts.assetBase??"img/drop/")).replace(/\/?$/,"/")+key+".webp";
  }
  return {
    pause(){if(dead||paused)return;paused=true;cancelAnimationFrame(raf);pointer=null;keys.clear();audio?.suspend()},
    resume(){if(!paused||dead)return;paused=false;lastFrame=null;audio?.resume();if(started&&!result)raf=requestAnimationFrame(loop)},
    destroy(){if(dead)return;dead=true;cancelAnimationFrame(raf);events.abort();observer.disconnect();audio?.close();c.remove();for(const a of Object.values(images))a.onload=a.onerror=null}
  };
}
