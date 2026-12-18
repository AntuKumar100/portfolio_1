// The six relief prints share a 613 × 427 drawing space. Only the drawn
// annotations move, so the figures and the carved paper stay in register.
(() => {
  'use strict';
  const ink = '#102844', blue = '#164572', paper = '#ffebbb', scarlet = '#b63417', chalk = '#fff0bf';
  const {sin,cos,PI} = Math, tau = PI*2;
  const clamp = x => Math.max(0,Math.min(1,x));
  const ease = x => 1-(1-clamp(x))**3;
  const stepTime=6600;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function circle(g,x,y,r,fill,border,width=2) {
    g.beginPath();g.arc(x,y,r,0,tau);
    if(fill){g.fillStyle=fill;g.fill()}
    if(border){g.lineWidth=width;g.strokeStyle=border;g.stroke()}
  }
  function line(g,x,y,u,v,color,width=2){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=color;g.lineWidth=width;g.stroke()
  }
  function label(g,s,x,y,sz,color=ink,face='Manrope',weight=700){
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;
    g.font=weight+' '+sz+'px '+face+', sans-serif';g.fillText(s,x,y)
  }
  function plate(g,x,y,w,h,bg=paper,edge=ink){
    g.beginPath();g.moveTo(x+1,y+1);g.lineTo(x+w-2,y);g.lineTo(x+w,y+h-2);g.lineTo(x,y+h);
    g.closePath();g.fillStyle=bg;g.fill();g.lineWidth=2.1;g.strokeStyle=edge;g.stroke()
  }
  function badge(g,s,x,y,r,active=true,sz=19){
    circle(g,x+1,y+2,r+1,ink);
    circle(g,x,y,r,active?scarlet:ink,paper,2.8);
    label(g,s,x,y+1,sz,paper)
  }
  function trace(g,pts,p,color,w=3){
    const pathLength=pts.slice(1).reduce((t,[x,y],i)=>t+Math.hypot(x-pts[i][0],y-pts[i][1]),0);
    let left=pathLength*clamp(p);
    g.beginPath();g.moveTo(...pts[0]);
    for(let i=1;i<pts.length&&left>0;i++){
      const [a,b]=pts[i-1],[x,y]=pts[i],d=Math.hypot(x-a,y-b);
      const f=Math.min(1,left/d);
      g.lineTo(a+(x-a)*f,b+(y-b)*f);left-=d;
    }
    g.strokeStyle=color;g.lineWidth=w;g.stroke()
  }
  function flash(g,x,y,r,p,color=paper){
    g.save();g.globalAlpha*=.76*(1-p);
    circle(g,x,y,r+18*p,null,color,2.2);g.restore()
  }
  function birds(g,t,start,end,y){
    for(let i=0;i<3;i++){
      const p=(t*.087+i*.093+.31)%1;
      const x=start+p*(end-start),sy=y+sin(p*6+i)*9+i*8;
      const tip=9*sin(t*5+i*.73);
      g.save();g.globalAlpha=clamp(p*12)*clamp((1-p)*12);g.translate(x,sy);
      g.beginPath();g.moveTo(-12,tip-4);g.quadraticCurveTo(-5,-5,0,0);g.quadraticCurveTo(5,-6,12,tip-5);
      g.strokeStyle=ink;g.lineWidth=2.5;g.stroke();g.restore()
    }
  }
  // Four members, a flagged count, and the field team's verified response.
  function dri(g,k,q,t){
    birds(g,t,353,583,55);
    g.save();g.transform(1,-.019,-.036,1,171,106);
    g.fillStyle='#ffe5b3';g.fillRect(0,0,150,226);
    label(g,'HOUSEHOLD',74,22,18,ink,'Plex',500);
    line(g,13,40,135,40,ink,1.4);
    for(let i=0;i<4;i++){
      const x=27+i*31;
      const f=k?1:ease(q*5-i*.46);
      g.save();g.translate(x,99);g.scale(f,f);
      circle(g,0,-33,8,ink);
      g.fillStyle=ink;g.beginPath();g.moveTo(-12,0);g.quadraticCurveTo(-13,-43,12,-19);g.lineTo(13,0);g.fill();
      g.restore()
    }
    label(g,'4 members',74,121,19);
    line(g,13,141,135,141,ink,1.3);
    label(g,k===0?'Listed':k===1?'Reported':'Verified',74,165,18,k===1?scarlet:ink);
    if(!k)trace(g,[[53,194],[68,208],[95,180]],(q-.35)*4,blue,6);
    else{
      const count=k===1?6:3;
      for(let j=0;j<count;j++){
        const p=ease(q*6-j*.35);
        circle(g,74+(j-(count-1)*.5)*21,198,7.5*p,j>3?scarlet:blue)
      }
    }
    g.restore();
    if(k){
      const x=333,y=111;flash(g,x,y,24,(t*.7)%1,ink);
      badge(g,k===1?'!':'',x,y,24,k===1,31);
      if(k===2)trace(g,[[320,111],[330,120],[345,102]],ease(q*6),chalk,4)
    }
  }
  function decisions(g,k,q,t){
    const centers=[[375,176,32],[485,349,35],[506,60,49]];
    const nodes=[[350,267],[409,91],[539,252],[570,150]];
    for(const [i,[x,y]] of nodes.entries()){
      const rad=i===2?32:16;
      const l=(t*.18+i*.16)%1;
      g.save();g.translate(x,y);g.rotate(l*tau);
      for(let j=0;j<4;j++){line(g,0,-rad*.85,0,-rad*.37,scarlet,2);g.rotate(PI/2)}g.restore();
      circle(g,x,y,3.4,ink)
    }
    // Follow the forks of the tree from the base up to the selected leaf.
    const runs=[
      [[304,418],[311,377],[333,348],[400,312],[429,290],[443,248],[437,212],[416,189],[375,176]],
      [[304,418],[311,377],[333,348],[364,329],[391,327],[419,333],[451,345],[485,349]],
      [[304,418],[311,377],[333,348],[400,312],[429,290],[443,248],[451,220],[475,173],[491,123],[506,60]]
    ];
    trace(g,runs[k],ease(q*1.8),'#ffaf4e',4);
    for(let i=0;i<centers.length;i++){
      const [x,y,r]=centers[i];
      if(k===i)flash(g,x,y,r+2,(t*.62)%1);
      if(k>=i)badge(g,['405','100','2,000'][i],x,y,r-2,k===i,i===2?26:24)
    }
    for(let i=0;i<6;i++){
      const [x,y]=[[362,36],[582,74],[323,109],[391,365],[554,348],[406,394]][i];
      const s=5+4*sin(t*2.8+i*3);line(g,x-s,y,x+s,y,chalk,1.6);line(g,x,y-s,x,y+s,chalk,1.6)
    }
  }
  function environment(g,k,q,t){
    // Ripples on the engraved water and miniature sampled neighbourhoods.
    for(let i=0;i<3;i++){
      const f=(t*.62+i/3)%1;
      g.save();g.globalAlpha=(1-f)*.89;
      g.beginPath();g.ellipse(297,370,15+f*108,3+f*22,0,0,tau);
      g.strokeStyle=i===1?ink:paper;g.lineWidth=3;g.stroke();g.restore()
    }
    const d=(t*.62)%1;
    circle(g,297,333+37*d*d,4.6*(1-d),scarlet);
    const zones=[[382,121],[529,105],[475,257]];
    for(const [j,[x,y]] of zones.entries()){
      const p=ease(q*4-j*.34);
      g.save();g.translate(x,y);g.scale(.8+.2*p,.8+.2*p);
      g.globalAlpha=p;
      circle(g,0,0,44,paper,ink,2.8);
      const held=k===2&&j===2;
      if(held){flash(g,0,0,46,t%1,scarlet);circle(g,0,0,41,null,scarlet,4)}
      for(let h=0;h<4;h++){
        const xx=(h%2)*29-14.5,yy=(h>1?14:-14);
        const test=held||k===1&&h===(j+1)%4;
        circle(g,xx,yy,10,test?scarlet:ink);
        if(test)label(g,'?',xx,yy+1,15,paper)
      }
      g.restore()
    }
  }
  function field(g,k,q,t){
    // A conversation, then two strokes in the notebook.
    const fromLeft=k!==2,x=fromLeft?328:344,y=fromLeft?74:86;
    const w=[198,202,108][k],h=k===1?88:68;
    g.save();g.translate(x,y+2*sin(t*1.4));const f=ease(q*6);g.scale(.65+.35*f,.65+.35*f);g.globalAlpha=f;
    const tail=fromLeft?-1:1;
    plate(g,-w/2,-h/2,w,h);
    g.beginPath();g.moveTo(tail*23,h/2-2);g.lineTo(tail*58,h/2+19);g.lineTo(tail*45,h/2-2);
    g.fillStyle=paper;g.fill();g.strokeStyle=ink;g.lineWidth=2;g.stroke();
    if(!k)label(g,'Often?',0,2,33,scarlet,'News',500);
    if(k===1){label(g,'How many',0,-16,25,ink,'News',500);label(g,'last month?',0,15,25,ink,'News',500)}
    if(k===2)label(g,'Two.',0,2,34,ink,'News',500);
    g.restore();
    if(k===2){
      const p=ease((q-.16)*5);g.save();g.translate(225,342);g.rotate(-.29);
      trace(g,[[0,0],[0,14]],p,blue,3);trace(g,[[9,0],[9,14]],(q-.34)*5,blue,3);g.restore();
      if(q>.4)flash(g,232,344,13,(q-.4)/.60,scarlet)
    }
  }
  function cde(g,k,q,t){
    const houses=[[235,219],[440,145],[308,285]];
    for(let i=0;i<3;i++){
      const [x,y]=houses[i],f=ease(q*5-i*.43);
      g.save();g.globalAlpha=f;
      const top=y-45-3*sin(t*1.9+i);
      line(g,x,y,x,top,paper,6);line(g,x,y,x,top,ink,2);
      badge(g,k===0?(i===2?'✓':'–'):(i===2?'×3':'×1'),x,top,24,i===2,21);
      g.restore()
    }
    if(k===2){
      plate(g,155,20,296,66,ink,paper);
      for(let i=0;i<5;i++)circle(g,186+i*31,53,10*ease(q*6-i*.43),i<3?'#fb8759':paper);
      if(q>.32)label(g,'60%',391,54,32,paper,'News',500)
    }
    const p=(t*.048+.3)%1;
    for(let i=0;i<5;i++){
      const x=254+i*38+12*sin(p*12+i),y=99+4*sin(t*1.5+i);
      line(g,x,y,x+11,y-1,blue,1.4)
    }
  }
  function teaching(g,k,q,t){
    const a=[54,167],b=[116,71],c=[170,167],d=[116,167];
    const x=clamp(q*2.5);
    if(k>0){
      const p=k===1?x:1;
      g.save();g.setLineDash([6,5]);
      trace(g,[a,[54,71],b,[170,71],c],p,paper,2.2);
      trace(g,[b,d],p,chalk,2.6);
      g.restore()
    }
    if(k===2){
      g.save();g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.closePath();g.clip();
      for(let i=0;i<27;i++)trace(g,[[i*8-35,172],[i*8+63,68]],ease(q*6-i*.08),'#ff9068',2.5);
      g.restore();label(g,'12',111,137,31,chalk,'News',500)
    }
    trace(g,[a,c],k?1:x,'#ff9466',4);
    if(!k)trace(g,[b,d],(q-.35)*3,'#ff9466',2.5);
    if(!k&&q<.42){circle(g,54+116*x,166,4,chalk);flash(g,54+116*x,166,6,(q*7)%1)}
    label(g,'6',111,190,24,chalk,'News',500);
    if(k||q>.52)label(g,'4',k===2?39:97,114,24,chalk,'News',500)
  }
  const draw={dri,decisions,environment,field,cde,teaching};
  const sheets=new Map();
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      const s=sheets.get(entry.target);
      s.onScreen=entry.isIntersecting&&entry.intersectionRatio>=.12;
      s.schedule()
    })
  },{threshold:[0,.12]});
  for(const job of document.querySelectorAll('details[data-work]')){
    const figure=job.querySelector('.workArt');
    const board=figure.querySelector('.artBoard');
    const canvas=figure.querySelector('canvas');
    const g=canvas.getContext('2d');
    const play=figure.querySelector('.playScene');
    const tabs=[...figure.querySelectorAll('.artSteps button')];
    const captions=[...figure.querySelectorAll('.sceneNote')];
    const summary=figure.querySelector('.sceneSummary');
    const render=draw[job.dataset.work];
    const state={onScreen:false,schedule};
    let paused=reduce.matches,frame=0,previous=null,step=-1,clock=paused?.82*stepTime:0;
    const name=[...job.querySelector('.jobRole').childNodes]
      .map(node=>node.textContent.trim()).filter(Boolean).join(', ');
    g.setTransform(canvas.width/605,0,0,canvas.height/419,-4*canvas.width/605,-4*canvas.height/419);
    g.lineCap=g.lineJoin='round';
    function paint(){
      const k=Math.floor(clock/stepTime)%tabs.length;
      const q=(clock%stepTime)/stepTime;
      if(k!==step){
        step=k;
        tabs.forEach((tab,i)=>{
          tab.setAttribute('aria-pressed',String(k===i));
          captions[i].hidden=k!==i;
          tab.style.setProperty('--progress',i<k?1:0);
        })
      }
      tabs[k].style.setProperty('--progress',paused?1:q.toFixed(3));
      g.clearRect(0,0,614,428);
      g.save();render(g,k,q,clock/1000);g.restore()
    }
    function tick(now){
      if(previous===null||now-previous>=1000/26){
        if(previous!==null)clock=(clock+Math.min(100,now-previous))%(stepTime*tabs.length);
        previous=now;paint()
      }
      frame=requestAnimationFrame(tick)
    }
    function schedule(){
      cancelAnimationFrame(frame);previous=null;
      const run=!paused&&state.onScreen&&job.open&&!document.hidden;
      play.classList.toggle('playing',!paused);
      play.setAttribute('aria-label',(paused?'Play':'Pause')+' illustration for '+name);
      if(job.open)paint();
      if(run)frame=requestAnimationFrame(tick)
    }
    play.addEventListener('click',()=>{
      paused=!paused;
      if(!paused&&clock%stepTime>stepTime*.79)clock=Math.floor(clock/stepTime)*stepTime;
      summary.setAttribute('aria-live',paused?'polite':'off');schedule()
    });
    tabs.forEach((b,i)=>{
      b.addEventListener('click',()=>{
        paused=true;
        summary.setAttribute('aria-live','polite');
        clock=stepTime*(i+.82);schedule()
      })
    });
    job.querySelector('summary').addEventListener('click',()=>{
      if(job.open)return;
      requestAnimationFrame(()=>{
        if(job.open&&job.getBoundingClientRect().top>innerHeight*.28){
          job.scrollIntoView({block:'start'})
        }
      })
    });
    job.addEventListener('toggle',schedule);
    reduce.addEventListener('change',e=>{
      paused=e.matches;
      if(paused)clock=stepTime*(Math.max(0,step)+.82);
      schedule()
    });
    sheets.set(board,state);
    observer.observe(board);schedule()
  }
  document.addEventListener('visibilitychange',()=>sheets.forEach(s=>s.schedule()));
  document.fonts.ready.then(()=>sheets.forEach(s=>s.schedule()));
})();
