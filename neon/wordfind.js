function createRootSearch(container,opts){
  "use strict";
  // Level, stage, width, clues, directions, similar letters %, covers, bonus, cross, hidden, decoys
  const levels=[
    [1, 1, 6, 4, 2, 11, 0, 0, 0, 0, 0],
    [2, 1, 6, 4, 2, 12, 0, 0, 0, 0, 0],
    [3, 1, 6, 4, 2, 14, 0, 0, 0, 0, 0],
    [4, 2, 7, 5, 3, 15, 0, 0, 0, 0, 0],
    [5, 2, 7, 5, 3, 16, 0, 0, 0, 0, 0],
    [6, 2, 7, 5, 3, 18, 0, 0, 0, 0, 0],
    [7, 2, 7, 5, 3, 19, 0, 0, 0, 0, 0],
    [8, 2, 7, 5, 3, 20, 0, 0, 0, 0, 0],
    [9, 2, 7, 5, 3, 22, 0, 0, 0, 0, 0],
    [10, 3, 7, 5, 4, 23, 0, 0, 0, 0, 0],
    [11, 4, 7, 5, 4, 24, 2, 0, 0, 0, 0],
    [12, 5, 7, 5, 4, 26, 2, 0, 0, 0, 0],
    [13, 5, 7, 5, 4, 27, 2, 0, 0, 0, 0],
    [14, 5, 7, 6, 4, 28, 2, 0, 0, 0, 0],
    [15, 6, 7, 6, 4, 30, 2, 0, 0, 0, 0],
    [16, 7, 7, 6, 4, 31, 2, 1, 0, 0, 0],
    [17, 8, 8, 6, 4, 32, 2, 1, 0, 0, 0],
    [18, 8, 8, 6, 4, 34, 3, 1, 0, 0, 0],
    [19, 8, 8, 6, 4, 35, 3, 1, 0, 0, 0],
    [20, 8, 8, 6, 4, 37, 3, 1, 0, 0, 0],
    [21, 8, 8, 6, 4, 38, 3, 1, 0, 0, 0],
    [22, 8, 8, 6, 4, 39, 3, 1, 0, 0, 0],
    [23, 8, 8, 6, 4, 41, 3, 1, 0, 0, 0],
    [24, 8, 8, 6, 4, 42, 3, 1, 0, 0, 0],
    [25, 8, 8, 6, 4, 43, 3, 1, 0, 0, 0],
    [26, 9, 8, 6, 4, 45, 3, 1, 1, 0, 0],
    [27, 9, 8, 6, 4, 46, 3, 1, 1, 0, 0],
    [28, 9, 8, 6, 4, 47, 3, 1, 1, 0, 0],
    [29, 9, 8, 6, 4, 49, 3, 1, 1, 0, 0],
    [30, 9, 8, 6, 4, 50, 3, 1, 1, 0, 0],
    [31, 9, 8, 6, 4, 51, 3, 1, 1, 0, 0],
    [32, 9, 8, 7, 4, 53, 3, 1, 1, 0, 0],
    [33, 10, 8, 7, 4, 54, 3, 1, 1, 1, 0],
    [34, 10, 8, 7, 4, 55, 3, 1, 1, 1, 0],
    [35, 10, 8, 7, 4, 57, 3, 1, 1, 1, 0],
    [36, 10, 8, 7, 4, 58, 3, 1, 1, 1, 0],
    [37, 10, 8, 7, 4, 59, 3, 1, 1, 1, 0],
    [38, 11, 9, 7, 4, 61, 3, 1, 1, 1, 2],
    [39, 11, 9, 7, 4, 62, 3, 1, 1, 1, 2],
    [40, 11, 9, 7, 4, 64, 3, 1, 1, 1, 2],
    [41, 11, 9, 7, 4, 65, 3, 1, 1, 1, 2],
    [42, 11, 9, 7, 4, 66, 3, 1, 1, 1, 2],
    [43, 11, 9, 8, 4, 68, 3, 1, 1, 1, 2],
    [44, 11, 9, 8, 4, 69, 3, 1, 1, 1, 3],
    [45, 12, 9, 8, 4, 70, 3, 1, 1, 1, 3],
    [46, 12, 9, 8, 4, 72, 3, 1, 1, 1, 3],
    [47, 12, 9, 8, 4, 73, 3, 1, 1, 1, 3],
    [48, 12, 9, 8, 4, 74, 3, 1, 1, 1, 3]
  ];
  const strings={
    en:["Roots","Board","Hint","Select a clue and trace its answer","Find a word nearby to reveal a letter","The ×2 clue earns double points","Two finds reveal the hidden clue","Try again","Board clear","Next board","Level clear","Play again","","","No usable words","Score","Words","Trace the Hebrew word","Find two answers first","Find a word nearby","First letter highlighted"],
    yi:["שרשים","ברעט","הילף","קלייב אַ וואָרט און צייכן אָן דעם שורש","געפין אַ וואָרט דערנעבן צו זען דעם אות","דאָס וואָרט מיט ×2 גיט טאָפלטע פונקטן","געפין צוויי ווערטער צו זען דאָס באַהאַלטענע וואָרט","פרוּו ווידער","ברעט פארטיק","ווייטער","שטאפל פארטיק","נאָכאַמאָל","","","עס פעלן ווערטער","פונקטן","ווערטער","געפין דאָס לשון קודש וואָרט","געפין ערשט צוויי ווערטער","געפין אַ וואָרט דערנעבן","דער ערשטער אות שיינט"]
  };
  const [level,zone,n,amount,dirs,similar,covers,hasBonus,cross,hide,decoys]=levels[(opts.level?.n||1)-1],
    stage=opts.level?.stage||zone, S=strings[opts.lang==="yi"?"yi":"en"],
    c=document.createElement("canvas"),g=c.getContext("2d"),events=new AbortController(),
    reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    W=540,H=776,X=18,Y=252,size=504/n,alpha="אבגדהוזחטיכלמנסעפצקרשת",
    norm=s=>String(s).replace(/[^א-ת]/g,"").replace(/[ךםןףץ]/g,x=>"כמנפצ"["ךםןףץ".indexOf(x)]),
    rev=s=>[...s].reverse().join(""),pick=a=>a[Math.floor(Math.random()*a.length)],
    seq=k=>Array.from({length:k},(_,i)=>i),clamp=x=>Math.min(1,Math.max(0,x)),
    col=i=>i%n,row=i=>Math.floor(i/n),cx=i=>X+size*(col(i)+.5),cy=i=>Y+size*(row(i)+.5),
    near=(a,b)=>Math.abs(col(a)-col(b))+Math.abs(row(a)-row(b))===1;
  c.style.cssText="display:block;margin:auto;width:100%;max-width:min(540px,69svh);aspect-ratio:540/776;touch-action:none;user-select:none;background:#070b16;cursor:pointer;border-radius:20px";
  c.tabIndex=0;c.setAttribute("aria-label",S[level<4?17:3]);container.appendChild(c);
  let items=[],answers,tiles,paths,covered,stamp,chosen,hidden,bonus,solved,wrong,
    board=0,score=0,found=0,penalties=0,stars=0,win=null,done=false,time=0,
    tap=-1,pointer=null,trace=[],flash=null,review=null,notice="",until=0,hint=null,
    lastGrowth=-2,paused=false,dead=false,raf,prev,audio,error="",ratio=1;
  const cache={},axes=[[-1,0],[0,1],[-1,1],[1,1]];
  // Generate all geometry once per length. Reverse is the same physical line.
  function segments(len){
    if(cache[len])return cache[len];
    const list=[];
    for(const [d,[x,y]] of axes.entries())for(let v=0;v<n*n;v++){
      const a=col(v)+(len-1)*x,b=row(v)+(len-1)*y;
      if(a>=0&&b>=0&&a<n&&b<n)list.push({d,p:seq(len).map(j=>v+j*(x+n*y))});
    }
    return cache[len]=list;
  }
  function hits(word){
    const back=rev(word);let total=0;
    for(const {p} of segments(word.length)){
      let a=true,b=true;
      for(let i=0;i<p.length&&(a||b);i++){
        if(tiles[p[i]]!==word[i])a=false;
        if(tiles[p[i]]!==back[i])b=false;
      }
      if(a||b)total++;
    }
    return total;
  }
  function shuffle(a){
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    return a;
  }
  function generate(){
    // Place longest words first. A crossing is preferred when letters permit.
    const order=seq(answers.length).sort((i,j)=>answers[j].length-answers[i].length);
    const look=["בדכ","הח","וזי","טסמ","ארד","נגל","עשצ","פק","תחה"];
    const pool=norm(items.map(a=>a.clue).join(""))+answers.join("");
    const varied=seq(n*n),constraints=varied.map(()=>[]);
    for(const a of answers)for(const {p} of segments(a.length))for(const v of p)constraints[v].push([a,p]);
    function extraAt(v){
      return constraints[v].some(([s,p])=>p.every((w,j)=>tiles[w]===s[j])||p.every((w,j)=>tiles[w]===s[s.length-j-1]));
    }
    for(let attempt=0;attempt<100;attempt++){
      tiles=Array(n*n).fill("");paths=[];let overlaps=0,fail=false;
      for(const i of order){
        const s=answers[i];let best=-Infinity,choice;
        if(hits(s)===1){const existing=segments(s.length).find(({p,d})=>d<dirs&&p.every((x,j)=>tiles[x]===s[j]));if(existing){paths[i]=existing.p;overlaps++;continue}}
        for(const {p,d} of segments(s.length)){
          if(d>=dirs||p.some((v,j)=>tiles[v]&&tiles[v]!==s[j]))continue;
          const same=p.filter(v=>tiles[v]).length;
          if(same===s.length)continue;
          const weight=Math.random()+(cross&&same?2:0)+(d>=2?.025:0);
          if(weight>best){choice=p;best=weight}
        }
        if(!choice){fail=true;break}
        paths[i]=choice;
        choice.forEach((v,j)=>{if(tiles[v])overlaps++;tiles[v]=s[j]});
      }
      if(fail||answers.some(s=>hits(s)!==1))continue;
      if(cross&&answers.length>1&&!overlaps&&attempt<8)continue;
      // Decoys are inserted before constrained fill and rechecked against every clue.
      let planted=0;
      for(const i of shuffle(seq(answers.length))){
        const s=answers[i];if(planted>=decoys)break;if(s.length!==3)continue;
        for(const {p} of shuffle(segments(3).slice())){
          if(p.some(v=>tiles[v]))continue;
          const copy=s.split(""),j=pick([0,1,2]);copy[j]=pick(alpha.replace(copy[j],""));
          p.forEach((v,k)=>tiles[v]=copy[k]);
          if(p.some(extraAt)){p.forEach(v=>tiles[v]="");continue}
          planted++;break;
        }
      }
      for(const v of shuffle(varied)){
        if(tiles[v])continue;
        const base=pick(pool),family=look.find(a=>a.includes(base))||pool;
        const candidates=[Math.random()*100<similar?pick(family):Math.random()<.7?base:pick(alpha),...shuffle([...alpha])];
        for(const letter of candidates){tiles[v]=letter;if(!extraAt(v))break;tiles[v]=""}
        if(!tiles[v]){fail=true;break}
      }
      if(!fail&&answers.every(a=>hits(a)===1))return true;
    }
    return false;
  }
  function count(){return solved.filter(Boolean).length}
  function locked(i){return i===hidden&&count()<2}
  function chooseOpen(){return items.findIndex((_,i)=>!solved[i]&&!locked(i))}
  function message(s,d=2){notice=s;until=time+d;review=null}
  function intro(){return level<=3?17:level===11?4:level===16?5:level===33?6:3}
  function setup(){
    const source=(opts.getWords(amount)||[]).slice(0,amount);
    items=[];answers=[];
    for(const item of source){
      const a=norm(item.answer);
      if(a.length<2||a.length>6||answers.some(s=>s===a||s===rev(a)))continue;
      answers.push(a);items.push(item);
    }
    // Nested answers can force a duplicate. Keep a playable subset only if necessary.
    while(items.length&&!generate()){items.pop();answers.pop()}
    if(!items.length){error=S[14];return}
    solved=items.map(()=>null);wrong=new Set();covered=new Set();stamp=Array(n*n).fill(-1);
    hidden=hide&&items.length>=3?items.length-1:-1;bonus=hasBonus?Math.min(1,items.length-1):-1;
    const used=new Set(paths.flat());
    for(const v of shuffle(seq(n*n))){
      if(covered.size>=covers)break;
      if(!used.has(v)&&paths.some((p,i)=>!locked(i)&&p.some(w=>near(v,w))))covered.add(v);
    }
    chosen=0;win=pointer=hint=flash=review=null;trace=[];tap=-1;lastGrowth=-2;
    message(S[board===0?intro():level<4?17:3],6);
  }
  function sound(k){
    if(opts.sound)return opts.sound(k);
    if(!audio)return;
    const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime,
      f=({step:330+trace.length*48,bad:200,good:650+count()*45,win:980,over:800})[k],d=k==="step"?.085:.28;
    o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(k==="bad"?.42:1.4),t+d);
    v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.065,t+.008);v.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(v).connect(audio.destination);o.start();o.stop(t+d);
  }
  function cancel(){trace=[];tap=-1;pointer=null}
  function select(v){
    const a=trace[0],dx=col(v)-col(a),dy=row(v)-row(a),len=Math.max(Math.abs(dx),Math.abs(dy));
    if(dx&&dy&&Math.abs(dx)!==Math.abs(dy)){trace=[a];return}
    const path=seq(len+1).map(j=>a+j*(Math.sign(dx)+n*Math.sign(dy)));
    if(path.some(x=>covered.has(x))){trace=[a];return}
    if(path.length!==trace.length)sound("step");
    trace=path;
  }
  function submit(){
    if(trace.length<2){tap=trace[0];return}
    const s=trace.map(v=>tiles[v]).join(""),r=rev(s);
    const i=answers.findIndex(a=>a===s||a===r);
    if(i<0){
      flash={p:trace.slice(),t:time};cancel();message(S[7],1);sound("bad");
      penalties++;
      if(!wrong.has(chosen)){wrong.add(chosen);opts.onFind?.(items[chosen],false)}
      return;
    }
    cancel();
    if(locked(i)){message(S[18]);return}
    if(solved[i])return;
    solved[i]={t:time,p:paths[i]};lastGrowth=time;found++;score+=i===bonus?200:100;
    for(const v of covered)if(paths[i].some(w=>near(v,w))){covered.delete(v);stamp[v]=time}
    hint=flash=null;review=i;until=time+1.66;sound("good");
    if(solved[chosen])chosen=chooseOpen();
    if(count()===items.length){win=time;stars=penalties===0?3:penalties<=2?2:1;sound("win")}
    opts.onFind?.(items[i],true);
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
  function explanation(i){
    const s=items[i].clue,a=answers[i],units=s.match(/[א-ת][\u0591-\u05c7]*/gu)||[];
    const marks=[];let j=a.length-1;
    for(let k=units.length-1;k>=0&&j>=0;k--)if(norm(units[k])===a[j]){marks.push(k);j--}
    if(j>=0||level<4||norm(s).length!==units.length||/\s/.test(s))label(s,364,105,29,210,undefined,true);
    else{
      const z=Math.min(32,210/units.length),gap=z*.75;
      units.forEach((u,k)=>label(u,364+((units.length-1)/2-k)*gap,105,z,gap*1.18,marks.includes(k)?"#44e7ff":"#b5bfd4",true));
    }
    label("↔",243,105,21,30);label(a,145,105,28,150,"#44e7ff",true);
  }
  function chip(i){
    const cols=Math.ceil(items.length/2),row=+(i>=cols),num=row?items.length-cols:cols;
    const pitch=Math.min(185,518/num);
    return {x:270+((num-1)/2-(i%cols))*pitch,y:158+row*57,w:pitch-4};
  }
  function capsule(p,h,active,u=1){
    if(!p.length)return;
    const x=cx(p[0]),y=cy(p[0]),dx=cx(p.at(-1))-x,dy=cy(p.at(-1))-y,
      len=Math.hypot(dx,dy)*u,r=size*.395;
    g.save();g.translate(x,y);g.rotate(Math.atan2(dy,dx));
    g.shadowBlur=active?9:4;g.shadowColor=h+"70";
    box(len/2,0,len+2*r,r*2,r,vertical(-r,r*2,h+(active?"58":"26"),h+(active?"2c":"09")),h,active?3:2.25);
    g.restore();
  }
  function draw(){
    if(dead)return;
    backdrop();
    if(error||!solved){label(error,270,380,21,460);return}
    const progress=count(),age=win===null?-1:time-win;
    label(S[1]+"  "+(board+1)+"/3",78,38,21,133,muted);
    label(progress+"/"+items.length,202,38,24,90,cyan);
    label(S[15]+"  "+score,333,38,21,153);
    icon(2,450,38,cyan);label(S[2],496,38,18,66,muted);
    if(review!==null&&time<until)explanation(review);
    else if(time<until&&notice){
      g.globalAlpha=clamp((until-time)*2);label(notice,270,95,21,480,muted);g.globalAlpha=1;
    }
    items.forEach((a,i)=>{
      const {x,y,w}=chip(i),ok=solved[i],focus=i===chosen&&!ok,
        tint=i===bonus&& !ok?palette[4]:muted;
      box(x,y,w-6,49,16,focus?vertical(y-25,50,"#15364c","#10223b"):ok?"#101829":"#172139",focus?cyan:ok?palette[i]+"77":null,focus?1.8:1);
      label(locked(i)?"?":ok?a.reveal||answers[i]:a.clue,x,y,27,w-19,ok?muted:white,true);
      if(i===bonus&&!ok)label("×2",x+w*.34,y-17,14,24,tint);
    });
    solved.forEach((a,i)=>{
      if(!a)return;
      const u=reduced?1:clamp((time-a.t)*4);
      capsule(a.p,palette[i],false,1-(1-u)**3);
      if(!reduced)pulse(cx(a.p.at(-1)),cy(a.p.at(-1)),size*.48,(time-a.t-.14)*2.9,palette[i]);
    });
    if(trace.length)capsule(trace,cyan,true);
    if(flash&&time-flash.t<.4){
      g.globalAlpha=1-(time-flash.t)*2.5;capsule(flash.p,coral,true);g.globalAlpha=1;
    }
    for(let v=0;v<n*n;v++){
      const x=cx(v),y=cy(v);
      if(covered.has(v)){box(x,y,size*.7,size*.7,9,"#1b253b");continue}
      if(hint&&time<hint.t+2.8&&hint.v===v)disc(x,y,size*.39,"#ffc35b27",palette[4],2.2);
      if(!reduced&&stamp[v]>0&&time-stamp[v]<.3)g.globalAlpha=clamp((time-stamp[v])/.3);
      label(tiles[v],x,y,Math.min(44,size*.585),size*.78,white,true);g.globalAlpha=1;
    }
    if(age>=1.85)finishPanel(S[board===2?10:8],S[15]+"  "+score,stars,S[board===2?11:9],531);
  }
  function on(name,fn,el=c){el.addEventListener(name,fn,{signal:events.signal})}
  function point(e){
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    return {x,y,v:x<X||y<Y||x>=X+504||y>=Y+504?-1:Math.floor((y-Y)/size)*n+Math.floor((x-X)/size)};
  }
  on("pointerdown",e=>{
    if(dead||paused||error||!solved||pointer!==null||e.button!==0)return;
    const {x,y,v}=point(e);
    if(!opts.sound&&window.AudioContext){audio ||= new AudioContext();if(audio.state==="suspended")audio.resume()}
    if(win!==null){
      if(time-win<1.85||Math.abs(x-270)>168||Math.abs(y-531)>36)return;
      if(board===2){board=found=score=penalties=stars=0;done=false;prev=null;raf=requestAnimationFrame(loop)}
      else board++;
      setup();return;
    }
    if(x>=423&&y<81){
      cancel();hint={v:paths[chosen][0],t:time};penalties++;message(S[20],2.8);return;
    }
    if(v<0){
      const i=items.findIndex((_,i)=>{const a=chip(i);return Math.abs(x-a.x)<a.w/2&&Math.abs(y-a.y)<28});
      if(i<0)return;
      cancel();hint=null;
      if(locked(i))message(S[18]);
      else if(!solved[i]){chosen=i;review=null;until=0;sound("step")}
      else{review=i;until=time+1.6}
      return;
    }
    if(covered.has(v)){cancel();message(S[19]);return}
    pointer=e.pointerId;c.setPointerCapture(pointer);flash=null;
    trace=[tap>=0?tap:v];select(v);
  });
  on("pointermove",e=>{if(e.pointerId===pointer){const {v}=point(e);if(v>=0)select(v)}});
  on("pointerup",e=>{
    if(e.pointerId!==pointer)return;
    pointer=null;const {v}=point(e);
    if(v<0||covered.has(v))return cancel();
    select(v);submit();
  });
  for(const name of ["lostpointercapture","pointercancel"])on(name,e=>{if(e.pointerId===pointer)cancel()});
  function loop(ms){
    if(dead||paused||done)return;
    time+=Math.min(.09,(ms-(prev??ms))/1000);prev=ms;draw();
    if(win!==null&&board===2&&time-win>=1.85){
      done=true;sound("over");opts.onGameOver?.({win:true,stars,score,found});return;
    }
    raf=requestAnimationFrame(loop);
  }
  function resize(){
    c.width=Math.max(1,Math.round(c.clientWidth*window.devicePixelRatio));ratio=c.width/W;
    c.height=Math.round(H*ratio);draw();
  }
  const observer=new ResizeObserver(resize);observer.observe(c);on("resize",resize,window);resize();
  setup();draw();raf=requestAnimationFrame(loop);
  return {
    pause(){if(dead||paused)return;paused=true;cancelAnimationFrame(raf);cancel();audio?.suspend()},
    resume(){if(dead||!paused)return;paused=false;prev=null;audio?.resume();if(solved&&!done)raf=requestAnimationFrame(loop)},
    destroy(){if(dead)return;dead=true;events.abort();observer.disconnect();cancelAnimationFrame(raf);audio?.close();c.remove()}
  };
}
