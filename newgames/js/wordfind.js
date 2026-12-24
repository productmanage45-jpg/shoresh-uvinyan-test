function createRootSearch(container,opts){
  "use strict";
  // Level, stage, width, clues, directions, similar letters %, earth, gold, cross, hidden, decoys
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
    en:["Roots","Board","Hint","Choose a clue and trace the letters.","Find a root beside the soil to brush it away.","The golden root scores double.","Two finds uncover the hidden clue.","Try again","Beautiful!","Next field","All three fields complete!","Play again","Opening the garden…","Check the image folder","No usable words","Score","Words","Trace the Hebrew word for each meaning.","This clue opens after two finds.","Find a nearby root first.","The first letter is glowing.","Gold"],
    yi:["שרשים","ברעט","הילף","קלייב אַ וואָרט און צייכן אָן דעם שורש.","געפין אַ שורש לעבן דער ערד זי אוועקצורוקן.","דער גאָלדענער שורש גיט טאָפלטע פונקטן.","נאָך צוויי שרשים זעט מען דאָס באַהאַלטענע וואָרט.","פרוּו ווידער","זייער גוט!","ווייטער","אַלע דריי פעלדער זענען גרייט!","נאָכאַמאָל","דער גאָרטן עפנט זיך…","קוק איבער די בילדער","עס פעלן ווערטער","פונקטן","ווערטער","געפין דאָס לשון קודש וואָרט לויטן טייטש.","נאָך צוויי שרשים עפנט זיך דאָס וואָרט.","געפין קודם אַ שורש דערנעבן.","דער ערשטער אות שיינט.","גאָלד"]
  };
  const [level,zone,n,amount,dirs,similar,earth,golden,cross,hide,decoys]=levels[(opts.level?.n||1)-1],
    stage=opts.level?.stage||zone, S=strings[opts.lang==="yi"?"yi":"en"],
    c=document.createElement("canvas"),g=c.getContext("2d"),events=new AbortController(),
    reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    W=540,H=776,X=18,Y=252,size=504/n,alpha="אבגדהוזחטיכלמנסעפצקרשת",
    norm=s=>String(s).replace(/[^א-ת]/g,"").replace(/[ךםןףץ]/g,x=>"כמנפצ"["ךםןףץ".indexOf(x)]),
    rev=s=>[...s].reverse().join(""),pick=a=>a[Math.floor(Math.random()*a.length)],
    seq=k=>Array.from({length:k},(_,i)=>i),clamp=x=>Math.min(1,Math.max(0,x)),
    col=i=>i%n,row=i=>Math.floor(i/n),cx=i=>X+size*(col(i)+.5),cy=i=>Y+size*(row(i)+.5),
    near=(a,b)=>Math.abs(col(a)-col(b))+Math.abs(row(a)-row(b))===1,
    colors=["#168786","#8c4735","#4d70a3","#8661a3","#d59438","#c9374e","#4b833b","#a25680"],
    names=["normal","selected","found","soil","root","tip","mound","dust","sprout","sapling","young","tree"+stage,"chip","chosen","solved","seed","hint","star","paper","ribbon","crate","land"+stage],art={};
  c.style.cssText="display:block;margin:auto;width:100%;max-width:min(540px,69svh);aspect-ratio:540/776;touch-action:none;user-select:none;background:#372116;cursor:pointer;border-radius:20px";
  c.tabIndex=0;c.setAttribute("aria-label",S[level<4?17:3]);container.appendChild(c);
  let items=[],answers,tiles,paths,covered,stamp,chosen,hidden,gold,solved,wrong,
    board=0,score=0,found=0,penalties=0,stars=0,win=null,done=false,time=0,
    tap=-1,pointer=null,trace=[],flash=null,review=null,notice="",until=0,hint=null,
    lastGrowth=-2,paused=false,dead=false,raf,prev,audio,error="",loaded=0,ratio=1;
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
    hidden=hide&&items.length>=3?items.length-1:-1;gold=golden?Math.min(1,items.length-1):-1;
    const used=new Set(paths.flat());
    for(const v of shuffle(seq(n*n))){
      if(covered.size>=earth)break;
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
    solved[i]={t:time,p:paths[i]};lastGrowth=time;found++;score+=i===gold?200:100;
    for(const v of covered)if(paths[i].some(w=>near(v,w))){covered.delete(v);stamp[v]=time}
    hint=flash=null;review=i;until=time+1.66;sound("good");
    if(solved[chosen])chosen=chooseOpen();
    if(count()===items.length){win=time;stars=penalties===0?3:penalties<=2?2:1;sound("win")}
    opts.onFind?.(items[i],true);
  }
  function img(key,x,y,w,h=w){
    if(art[key]?.naturalWidth)g.drawImage(art[key],x-w/2,y-h/2,w,h);
  }
  function type(s,x,y,px,width,color="#40200d",he=false){
    s=String(s);const rtl=/[א-ת]/.test(s),font=(rtl&&he?opts.hebFont:opts.uiFont)||"Arial, sans-serif";
    g.textAlign="center";g.direction=rtl?"rtl":"ltr";g.textBaseline="alphabetic";
    g.font="bold "+px+"px "+font;
    g.font="bold "+Math.min(px,px*width/Math.max(1,g.measureText(s).width))+"px "+font;
    g.fillStyle=color;const m=g.measureText(s);
    const base=y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    if(color==="#fffdec"){
      g.lineJoin="round";g.lineWidth=px*.125;g.strokeStyle="#48230f";g.strokeText(s,x,base,width);
    }
    g.fillText(s,x,base,width);
  }
  // Keep vowels attached to their base. Only mark a complete ordered
  // match, never a guessed partial root when a letter is missing.
  function explanation(i){
    const s=items[i].clue,a=answers[i],units=s.match(/[א-ת][\u0591-\u05c7]*/gu)||[];
    const marks=[];let j=a.length-1;
    for(let k=units.length-1;k>=0&&j>=0;k--)if(norm(units[k])===a[j]){marks.push(k);j--}
    if(j>=0||level<4||norm(s).length!==units.length||/\s/.test(s))type(s,364,105,29,210,undefined,true);
    else{
      const z=Math.min(32,210/units.length),gap=z*.75;
      units.forEach((u,k)=>type(u,364+((units.length-1)/2-k)*gap,105,z,gap*1.18,marks.includes(k)?"#04704d":"#895f43",true));
    }
    type("↔",243,105,21,30);type(a,145,105,28,150,"#056342",true);
  }
  function chip(i){
    const cols=Math.ceil(items.length/2),row=+(i>=cols),num=row?items.length-cols:cols;
    const pitch=Math.min(185,518/num);
    return {x:270+((num-1)/2-(i%cols))*pitch,y:158+row*57,w:pitch-4};
  }
  function root(p,i,u){
    const first=p[0],last=p.at(-1),x=cx(first),y=cy(first),dx=cx(last)-x,dy=cy(last)-y,
      length=Math.hypot(dx,dy)*u;
    g.save();g.translate(x,y);g.rotate(Math.atan2(dy,dx));
    g.beginPath();g.moveTo(0,0);g.lineTo(length,0);g.lineCap="round";g.lineWidth=size*.37;
    g.strokeStyle="#633619";g.stroke();g.lineWidth=size*.295;g.strokeStyle=i===gold?"#df9809":colors[i];g.stroke();
    if(!reduced){g.shadowColor="#ffcf39";g.shadowBlur=6}
    if(length>0)img("root",length*.5,0,length,size*.67);
    if(u<1)img("tip",length,0,size*.78);
    g.restore();
  }
  function draw(){
    if(dead)return;
    g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,W,H);
    img("land"+stage,270,388,W,H);
    if(error||!solved){
      img("paper",270,380,470,91);type(error||S[12]+" "+Math.floor(100*loaded/names.length)+"%",270,380,22,395,art.paper?.naturalWidth?"#40200d":"white");return;
    }
    const progress=count(),all=progress===items.length,age=win===null?-1:time-win,
      pop=reduced?0:Math.sin(clamp((time-lastGrowth)*2.5)*Math.PI),pulse=reduced?.5:(1+Math.sin(6*time))/2;
    img("paper",96,44,178,72);
    type(S[1]+" "+(board+1)+"/3",96,30,17,140);
    type(S[level<4?16:0]+" "+progress+"/"+items.length,96,56,20,142,"#17583e");
    img("paper",444,44,174,72);img("hint",394,44,56);
    type(S[2],469,44,20,94);
    const plant=all?"tree"+stage:progress===0?"sprout":progress/items.length<.5?"sapling":"young",
      w=(all?116:70+progress/items.length*46)*(1+.12*pop);
    img(plant,270,89-Math.min(80,w*.81)*.5,w,Math.min(80,w*.81));
    img("paper",270,105,518,54);
    if(review!==null&&time<until)explanation(review);
    else type(time<until?notice:all?S[8]:S[level<4?17:3],270,105,20,455);
    items.forEach((a,i)=>{
      const {x,y,w}=chip(i),ok=solved[i];
      img(ok?"solved":chosen===i?"chosen":"chip",x,y,w,77);
      type(locked(i)?"?":ok?a.reveal||answers[i]:a.clue,x,y,27,w*.78,"#362011",true);
      if(i===gold)img("star",x-w*.39,y-15,25);
      if(ok)img("seed",x+w*.39,y-13,18);
    });
    g.fillStyle="#422311";g.fillRect(12,Y-6,516,516);
    img("crate",270,Y+255,540,527);
    const lit=new Set();
    solved.forEach(a=>{if(a)for(const v of a.p)lit.add(v)});
    for(let v=0;v<n*n;v++){
      const x=cx(v),y=cy(v);
      img("soil",x,y,size*1.09);
      const key=trace.includes(v)?"selected":lit.has(v)?"found":"normal";
      img(key,x,y,size*.945);
    }
    solved.forEach((a,i)=>{if(a)root(a.p,i,reduced?1:clamp((time-a.t)*2.3))});
    if(trace.length>1){
      g.beginPath();trace.forEach((v,i)=>i?g.lineTo(cx(v),cy(v)):g.moveTo(cx(v),cy(v)));
      g.lineWidth=size*.30;g.lineCap="round";g.strokeStyle="#0094c566";g.stroke();
    }
    for(let v=0;v<n*n;v++){
      const x=cx(v),y=cy(v);
      if(covered.has(v)){img("mound",x,y,size*.86);continue}
      if(stamp[v]>0&&time-stamp[v]<.44&&!reduced)img("dust",x,y,size);
      if(flash&&time-flash.t<.44&&flash.p.includes(v)){
        g.fillStyle="rgba(215,42,31,"+(.52*(1-(time-flash.t)/.44))+")";g.fillRect(x-size*.4,y-size*.4,size*.8,size*.8);
      }
      if(hint&&time<hint.t+2.8&&hint.v===v)img("dust",x,y,size*(.92+pulse*.23));
      if(lit.has(v)){g.shadowBlur=2;g.shadowColor="#321500"}
      type(tiles[v],x,y,Math.min(46,size*.62),size*.71,lit.has(v)?"#fffdec":"#321c0d",true);
      g.shadowBlur=0;
    }
    if(!reduced)solved.forEach(a=>{
      if(!a||time-a.t>.85)return;
      const u=(time-a.t)/.85;
      g.globalAlpha=1-u;
      for(const v of a.p)img("dust",cx(v),cy(v)-size*u*.56,size*.87);
      g.globalAlpha=1;
    });
    if(age>=1.85){
      g.fillStyle="#25180ea8";g.fillRect(0,0,W,H);
      img("paper",270,388,454,358);img("ribbon",270,245,489,87);
      type(S[board===2?10:8],270,245,28,339,"white");
      img("tree"+stage,270,348,174,146);
      for(let i=0;i<stars;i++)img("star",270+(i-(stars-1)/2)*57,427,57);
      type(S[15]+" "+score,270,473,23,220);
      img("ribbon",270,531,332,68);type(S[board===2?11:9],270,531,22,210,"white");
    }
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
    if(x>=357&&y<81){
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
  for(const name of names){
    const a=art[name]=new Image();
    a.onload=()=>{if(dead)return;if(++loaded===names.length){setup();if(!paused)raf=requestAnimationFrame(loop)}draw()};
    a.onerror=()=>{error=S[13];draw()};
    a.src=(name.startsWith("land")?(opts.worldBase??"img/world/"):(opts.assetBase??"img/find/")).replace(/\/?$/,"/")+name+".webp";
  }
  return {
    pause(){if(dead||paused)return;paused=true;cancelAnimationFrame(raf);cancel();audio?.suspend()},
    resume(){if(dead||!paused)return;paused=false;prev=null;audio?.resume();if(solved&&!done)raf=requestAnimationFrame(loop)},
    destroy(){if(dead)return;dead=true;events.abort();observer.disconnect();cancelAnimationFrame(raf);audio?.close();for(const a of Object.values(art))a.onload=a.onerror=null;c.remove()}
  };
}
