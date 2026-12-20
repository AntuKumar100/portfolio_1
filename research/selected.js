(() => {
'use strict';
const $ = (s, root = document) => root.querySelector(s);
const ink = '#123263', paper = '#ffe5af', red = '#e33718', tau = 2 * Math.PI;
const {sin,cos,abs} = Math;
const clamp = (n, lo=0, hi=1) => Math.max(lo,Math.min(n,hi));
const smooth = t => (t=clamp(t),t*t*(3-2*t));
const media = matchMedia('(prefers-reduced-motion: reduce)');
const art = new Map();
let raf = 0, last = null;
function schedule(){
  if(!raf && !document.hidden && !$('#detail').open &&
    [...art.values()].some(a=>a.visible && (a.playing || a.dirty))) raf=requestAnimationFrame(frame);
}
function frame(now){
  raf=0;
  if(document.hidden || $('#detail').open){ last=null; return; }
  const dt = last===null ? 0 : Math.min(.064,(now-last)/1000);
  last=now;
  for(const a of art.values()){
    if(!a.visible || (!a.playing && !a.dirty)) continue;
    if(a.playing) a.time+=dt;
    a.dirty=false;
    const {g,canvas}=a;
    g.setTransform(1,0,0,1,0,0);
    g.clearRect(0,0,canvas.width,canvas.height);
    g.save(); a.paint(a,dt); g.restore();
  }
  schedule();
  if(!raf) last=null;
}
const view = new IntersectionObserver(entries=>{
  for(const e of entries){
    const a=art.get(e.target);
    a.visible=e.isIntersecting;
    if(a.visible) a.dirty=true;
  }
  schedule();
});
document.addEventListener('visibilitychange',schedule);
new MutationObserver(schedule).observe($('#detail'),{attributes:true,attributeFilter:['open']});
const sizes = new ResizeObserver(entries=>{
  for(const {target,contentRect} of entries){
    const a=art.get(target), dpr=Math.min(devicePixelRatio||1,2);
    target.width=Math.round(contentRect.width*dpr);
    target.height=Math.round(contentRect.height*dpr);
    a.dirty=true;
  }
  schedule();
});
function register(root,label,paint){
  const canvas=$('canvas',root),play=$('.playScene',root);
  const a={canvas,g:canvas.getContext('2d'),paint,dirty:true,time:0,visible:false};
  a.refresh=()=>{a.dirty=true;schedule()};
  a.setPlay=on=>{
    a.playing=on;
    play.classList.toggle('playing',on);
    play.setAttribute('aria-label',(on?'Pause ':'Play ')+label+' animation');
    a.refresh();
  };
  play.addEventListener('click',()=>a.setPlay(!a.playing));
  media.addEventListener('change',()=>a.setPlay(!media.matches));
  art.set(canvas,a);
  view.observe(canvas);sizes.observe(canvas);
  a.setPlay(!media.matches);
  return a;
}
function dot(g,x,y,r,color){
  g.fillStyle=color; g.beginPath();g.arc(x,y,r,0,tau);g.fill();
}
function stroke(g,color,width,alpha=1){
  g.globalAlpha=clamp(alpha);g.lineWidth=width;g.strokeStyle=color;g.stroke();g.globalAlpha=1;
}
function river(g,t){
  g.lineCap='round';
  for(let i=0;i<38;i++){
    const phase=t*(1.1+i%4*.23)+i*15.2;
    const x=40+((i*359)%1393)+21*sin(phase*.63), y=660+i*97%188+4*sin(phase);
    g.beginPath();g.moveTo(x,y);
    g.quadraticCurveTo(x+27,y-7,x+62+13*cos(phase),y-1);
    stroke(g,i%7===0?'#ee6b34':paper,2+(i%3),.46+.4*sin(phase));
  }
  for(let i=0;i<3;i++){
    const x=1610-((t*44+i*60+280)%1850), y=105+26*i+14*sin(.6*t+i);
    const wing=11*cos(3.35*t+i*.93)-5;
    g.beginPath();g.moveTo(x-19,y+wing);g.quadraticCurveTo(x-7,y-7,x,y);
    g.quadraticCurveTo(x+6,y-6,x+19,y+wing-3);stroke(g,ink,4,.9);
  }
}
function setupLens(){
  const root=$('.lensFigure'),print=$('.diseasePrint',root),original=$('img',print);
  const bg=new Image();
  bg.src='assets/buriganga.webp';
  Promise.all([original.decode(),bg.decode()]).then(()=>{
    $('.lensControls',root).hidden=false;
    const hand = new Path2D('M0 714 Q24 678 65 633 Q95 608 144 606 Q208 572 248 578 L292 593 L306 562 L382 620 L348 657 Q380 688 374 721 Q368 750 327 779 Q329 806 305 820 Q317 853 269 885 L244 901 L-3 901 Z');
    let x=498,y=386,tx=x,ty=y,rest=true,down=null,drag=false;
    function fit(w,h){
      const scale=Math.max(w/1480,h/898);
      return {scale,left:(w-scale*1480)*.37,top:(h-scale*898)*.45};
    }
    const a=register(root,'river',({g,canvas,time:t,playing},dt)=>{
      const {scale,left,top}=fit(canvas.width,canvas.height);
      if(!scale) return;
      g.translate(left,top);g.scale(scale,scale);
      g.drawImage(bg,0,0,1480,898);river(g,t);
      const ease=playing ? 1-Math.exp(-dt/(rest ? .19 : .083)) : 1;
      x+=(tx+(rest?9*sin(t*.86):0)-x)*ease;
      y+=(ty+(rest?6*sin(t*1.12):0)-y)*ease;
      const distance=Math.hypot(x-498,y-386);
      // The handle telescopes behind the rim. The cut edge of the wrist stays below the print.
      const turn=-.55+.065*sin(t*.57)-.08*(x-498)/1000;
      const edge=Math.min(-498*sin(turn)+310*cos(turn),-224*sin(turn)+512*cos(turn));
      const reach=Math.max(0,(918-y-edge)/cos(turn+.62));
      g.save();g.translate(x,y);g.rotate(turn);
      g.save();g.rotate(.62);
      g.fillStyle=ink;g.fillRect(-39,251,78,reach+84);
      for(let i=0;i<6;i++){
        g.fillStyle=i===0?paper:'#c7b68f';
        g.fillRect(-32+i*4,260,1.7,reach+61);
      }
      g.restore();
      g.save();g.translate(-498-sin(.62)*reach,-386+cos(.62)*reach);
      g.clip(hand);g.drawImage(original,0,0);g.restore();
      g.beginPath();g.ellipse(0,0,271.5,278,0,0,tau);g.clip();
      g.drawImage(original,-498,-386);
      g.beginPath();g.ellipse(0,0,241,246,0,0,tau);g.clip();
      g.rotate(-turn);
      g.save();g.scale(1.54,1.54);g.translate(-x,-y);
      g.drawImage(bg,0,0,1480,898);river(g,t);g.restore();
      // Blend the specimen out as the view passes from the plate to the river.
      g.globalAlpha=1-smooth((distance-14)/202);
      if(g.globalAlpha>0) g.drawImage(original,-498,-386);
      g.globalAlpha=1;
      const glint=3.58+.22*sin(.85*t);
      for(let i=0;i<3;i++){
        g.beginPath();g.arc(0,0,223-i*9,glint+.05*i,glint+.68-.09*i);
        stroke(g,'#fff7d6',7-i*2,.72-i*.14);
      }
      g.restore();
    });
    function moveTo(px,py){
      tx=clamp(px,172,1308);ty=clamp(py,172,726);rest=false;a.refresh();
    }
    function reset(){rest=true;tx=498;ty=386;a.refresh()}
    function follow(e){
      const box=print.getBoundingClientRect(),{left,top,scale}=fit(box.width,box.height);
      moveTo((e.clientX-box.left-left)/scale,(e.clientY-box.top-top)/scale);
    }
    print.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || e.button!==0) return;
      down=[e.clientX,e.clientY];drag=false;
      print.setPointerCapture(e.pointerId);
    });
    print.addEventListener('pointermove',e=>{
      if(!e.isPrimary) return;
      if(down && Math.hypot(e.clientX-down[0],e.clientY-down[1])>7) drag=true;
      if(e.pointerType==='mouse' || (down && drag)) follow(e);
    });
    print.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch' && !down) reset()});
    print.addEventListener('pointerup',()=>{down=null});
    print.addEventListener('pointercancel',()=>{down=null;drag=false;reset()});
    print.addEventListener('click',e=>{
      if(drag && e.detail){e.preventDefault();e.stopPropagation()}
      drag=false;
    });
    print.addEventListener('keydown',e=>{
      const arrows={ArrowLeft:[-90,0],ArrowRight:[90,0],ArrowUp:[0,-75],ArrowDown:[0,75]};
      if(e.key==='Home' || e.key==='Escape'){e.preventDefault();reset()}
      else if(arrows[e.key]){e.preventDefault();const [dx,dy]=arrows[e.key];moveTo(tx+dx,ty+dy)}
    });
    $('.lensReset',root).addEventListener('click',reset);
  }).catch(()=>{ /* The original, linked print remains available if the second image cannot load. */ });
}
setupLens();

// A separate ink layer keeps the printed contours still while details move.
function atmosphere(g,t,step,progress){
  const wet=[0,1,.24][step], previous=[.24,0,1][step];
  const rain=previous+(wet-previous)*smooth(progress*6);
  const alpha=1-rain;
  for(let i=0;i<16;i++){
    const angle=i*tau/16+.04*sin(t*.5);
    const outer=58+8*sin(1.5*t+angle*3);
    g.beginPath();g.moveTo(149+46*cos(angle),310+46*sin(angle));
    g.lineTo(149+outer*cos(angle),310+outer*sin(angle));stroke(g,red,3,.7*alpha);
  }
  for(const [x,y,extent] of [[562,322,220],[138,400,329],[435,393,155]]){
    for(let i=0;i<32;i++){
      const p=(t*.148+i/32)%1;
      const drift=p*extent+10*sin(17*p+2*t+i)*p, rise=p*extent*.76+10*sin(p*13);
      g.globalAlpha=(.32+alpha*.58)*sin(p*Math.PI);
      dot(g,x+drift,y-rise+sin(i*9)*p*55,1.8+3*(i%5)/4,i%4?ink:paper);
    }
  }
  g.globalAlpha=1;
  for(let i=0;i<6;i++){
    g.beginPath();
    const y=153+i*17;
    g.moveTo(115,y+40);g.bezierCurveTo(290,y+73,340,y-111,472,y-81);
    g.bezierCurveTo(541,y-68,554,y-63,703,y-132);
    g.setLineDash([45+i*7,235+i*3]);g.lineDashOffset=-t*(43+6*i)-i*57;
    stroke(g,paper,2.8,.44+.46*alpha);
  }
  g.setLineDash([]);
  if(rain<=0) return;
  g.fillStyle='rgba(39,72,101,'+(.14*rain)+')';g.fillRect(0,0,724,724);
  for(let i=0;i<103;i++){
    const y=(i*147+t*(176+33*(i%6)))%740, x=(i*353+780-y*.23)%770;
    g.beginPath();g.moveTo(x,y);g.lineTo(x-5,y+23);
    stroke(g,i%4?paper:ink,2.6,rain*(.33+(i%5)*.14));
  }
}
const heart = new Path2D('M0 24 C-7 15 -35 -1 -25 -19 Q-15 -33 0 -16 Q15 -33 25 -19 C35 -1 7 15 0 24Z');
function care(g,t,step,p){
  const b=t*3.4;
  const pulse=Math.pow(Math.max(0,sin(b)),6)+.55*Math.pow(Math.max(0,sin(b-1)),12);
  g.save();g.translate(605,251+5*sin(t));g.rotate(-.14);
  const k=1.05+.16*pulse;g.scale(k,k);g.fillStyle=paper;g.fill(heart);
  for(let j=0;j<2;j++){
    const r=(t*.47+j*.5)%1;
    g.save();g.scale(1.2+r*1.55,1.2+r*1.55);
    g.strokeStyle=paper;g.globalAlpha=.85*(1-r);g.lineWidth=1.7;g.stroke(heart);g.restore();
  }
  g.restore();
  // Three short curved stitches link the heart to the care story.
  for(let j=0;j<=step;j++){
    const k=13*j;
    g.beginPath();g.moveTo(602+k,302);
    g.bezierCurveTo(584+k,365,490+k,334,471+k,386);
    g.setLineDash([4,13]);g.lineDashOffset=-t*19+k;
    stroke(g,paper,3.4,j===step ? .98 : .55);g.setLineDash([]);
  }
  for(let j=0;j<7;j++){
    const v=(j/7+t*.049)%1;
    g.save();g.translate(669+26*sin(10*v+3*j),425-v*320);
    g.rotate(5*v+sin(t+j)*.5);
    g.globalAlpha=sin(v*Math.PI)*.9;
    g.fillStyle=paper;g.beginPath();g.moveTo(0,0);
    g.quadraticCurveTo(-17,-6,-10,-25);g.quadraticCurveTo(4,-14,0,0);g.fill();g.restore();
  }
  const y=535+7*cos(t),x=200;
  g.beginPath();g.moveTo(x-119,y+2);g.bezierCurveTo(107,y-15,134,y-19,153,y-17);
  g.lineTo(163,y-34);g.lineTo(174,y+3);g.lineTo(190,y-60);g.lineTo(201,y-11);
  g.quadraticCurveTo(228,y-12,269,y+13);
  g.setLineDash([220,365]);g.lineDashOffset=220-((t*.23)%1)*585;
  stroke(g,paper,4,.88);g.setLineDash([]);
}
const threads=[
  [[364,283],[478,373],[490,182],[552,215]],
  [[364,283],[482,442],[498,248],[661,325]],
  [[364,283],[482,364],[458,110],[619,66]]
];
function thought(g,t,step,p){
  for(const [i,points] of threads.entries()){
    const [a,b,c,d]=points,chosen=i===step;
    g.beginPath();g.moveTo(...a);g.bezierCurveTo(...b,...c,...d);
    g.setLineDash([4,10]);g.lineDashOffset=-t*21;
    stroke(g,chosen?'#ff8a47':paper,chosen?4.5:3,chosen ? .98 : .36);g.setLineDash([]);
    const u=(t*.25+i*.34)%1,v=1-u;
    const point=j=>v*v*v*a[j]+3*v*v*u*b[j]+3*v*u*u*c[j]+u*u*u*d[j];
    dot(g,point(0),point(1),chosen?8:4,chosen?'#ff6b2c':paper);
  }
  const r=(t*.57)%1;
  g.beginPath();g.arc(364,283,24+r*33,0,tau);stroke(g,'#ff6636',5,(1-r)*.9);
  for(const [i,[x,y]] of [[552,215],[661,325],[619,66],[558,396],[691,127],[499,226],[649,165],[578,118]].entries()){
    const shine=.5+.5*sin(2.2*t+i*1.83),size=6+13*shine+(i===step?9:0);
    g.save();g.translate(x,y);g.rotate(.25*sin(t+i));g.beginPath();
    for(let j=0;j<8;j++){
      const rad=j%2?size*.21:size;
      g.lineTo(cos(j*tau/8)*rad,sin(j*tau/8)*rad);
    }
    g.closePath();g.globalAlpha=.45+.55*shine;g.fillStyle='#fff5c7';g.fill();g.restore();
  }
}
const scenes=[
  ['air','Air quality','Where does the monsoon clear the air?',atmosphere,[
    ['Winter','In Dhaka, my model estimates a winter PM₂.₅ level of 79.3 µg/m³.'],
    ['Monsoon','With the monsoon, the estimate for Dhaka falls to 23.7 µg/m³.'],
    ['Compare','I used a Bayesian model to compare seasons across all 64 districts from 2023 to 2025.']
  ]],
  ['postnatal-care','Maternal health','Who gets care after giving birth?',care,[
    ['Survey','We used Bangladesh’s 2022 health survey to study gaps in care after childbirth.'],
    ['Model','We compared six classifiers with logistic regression. Random forest led with a test AUC of 0.905.'],
    ['Explain','SHAP pointed to where a mother gave birth and her household’s wealth as important predictors.']
  ]],
  ['explanations','Explainable AI','What makes a prediction useful?',thought,[
    ['Predict','I trained a model on 405 survey responses to predict stress. How would people read its reasoning?'],
    ['Explain','One explanation showed what influenced the prediction. The other described what could change it.'],
    ['Decide','Across 2,000 decisions, 100 people tested which wording helped them identify the change the model favored.']
  ]]
];
for(const [index,[id,topic,title,draw,steps]] of scenes.entries()){
  const root=document.createElement('article');
  root.className='feature';
  root.innerHTML='<button class="print print'+index+'" type="button" data-paper="'+id+'" aria-label="Open study on '+topic+'"><div></div><canvas aria-hidden="true"></canvas></button>'+
    '<div class="artControls"><button class="playScene" type="button"><span></span></button>'+
    '<div class="artSteps" role="group" aria-label="'+topic+' scenes">'+steps.map(([label])=>'<button type="button"><i aria-hidden="true"></i>'+label+'</button>').join('')+'</div></div>'+
    '<div class="caption"><span>'+topic+'</span><span>0'+(index+2)+'</span></div>'+
    '<h3><button type="button" data-paper="'+id+'">'+title+' <span aria-hidden="true">↗</span></button></h3>'+
    '<p class="researchNote">'+steps.map(([,line])=>'<span>'+line+'</span>').join('')+'</p>';
  $('#featured').append(root);
  const buttons=[...root.querySelectorAll('.artSteps button')],notes=[...root.querySelectorAll('.researchNote span')];
  const interval=[8,8.8,9.6][index];
  let current=-1,elapsed=0;
  function select(i){
    if(i===current) return;
    current=i;
    buttons.forEach((button,j)=>{
      button.setAttribute('aria-pressed',String(j===i));
      button.style.setProperty('--progress',j<i?1:0);
      notes[j].setAttribute('aria-hidden',String(j!==i));
    });
  }
  select(0);
  const a=register(root,topic==='Explainable AI'?topic:topic.toLowerCase(),({canvas,g,time,playing},dt)=>{
    if(playing) elapsed=(elapsed+dt)%(steps.length*interval);
    const idx=Math.floor(elapsed/interval), progress=elapsed/interval-idx;
    select(idx);
    buttons[idx].style.setProperty('--progress',playing?progress:1);
    const w=canvas.width*3.02/3;
    g.translate((canvas.width-w)*index/2,(canvas.height-w)*[.61,.49,.46][index]);
    g.scale(w/724,w/724);g.lineCap='round';g.lineJoin='round';
    draw(g,time,idx,playing?progress:1);
  });
  buttons.forEach((button,j)=>button.addEventListener('click',()=>{
    elapsed=j*interval;select(j);a.setPlay(false);
  }));
}


// Technical skills are tied to the same studies and projects as the library.
const skillSets = [
  {
    title:'Bayesian analysis',tools:'Spatio-temporal models · MCMC · Stan',
    details:'Disease mapping, multilevel models and Gibbs sampling',
    icon:'M4 23C0 13 9 7 17 5S35 10 31 19 18 35 9 30 5 25 4 23ZM9 23C5 16 15 7 23 10S29 20 23 24 12 28 9 23ZM14 21C12 18 16 13 20 14S24 19 21 21 15 24 14 21Z',
    example:'What changes with the monsoon?',
    story:'I wrote a Gibbs sampler to separate seasonal shifts in fine particle pollution from differences between districts. Darker districts had higher estimated PM₂.₅ levels in 2023–2025.',
    links:[['paper','air','Air quality study'],['project','air-app','Explore the atlas']]
  },
  {
    title:'Machine learning & deep learning',tools:'XGBoost · Random forests · Neural networks',
    details:'LightGBM, CatBoost, recurrent neural networks and ensemble forecasting',
    icon:'M6 9L18 5 30 18 18 31 6 27 18 18 6 9M6 27L18 5M6 9L18 31M18 18L30 18M6 6a3 3 0 1 0 .1 0M6 24a3 3 0 1 0 .1 0M18 15a3 3 0 1 0 .1 0M30 15a3 3 0 1 0 .1 0',
    example:'Three forecasts, one estimate',
    story:'We combined forecasts of COVID-19 cases in Bangladesh. The weights show how much each model contributed to the final prediction.',
    links:[['paper','covid-19','Forecasting study'],['project','image-classification','Image classification']]
  },
  {
    title:'Explainable AI',tools:'SHAP · LIME · Counterfactual explanations',
    details:'Feature attribution and human decision experiments',
    icon:'M2 18Q18 -3 34 18Q18 39 2 18ZM25 18A7 7 0 1 1 11 18A7 7 0 1 1 25 18M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 2v4M6 5l3 4M30 5l-3 4',
    example:'Can a change in wording help?',
    story:'I tested two ways to explain the same prediction. With counterfactual wording, participants had about twice the odds of spotting the change the model favored.',
    links:[['paper','explanations','Read the study'],['project','experiment','See the experiment']]
  },
  {
    title:'Statistical modelling',tools:'Time series · Survival analysis · Survey weights',
    details:'Structural equation models and multilevel regression',
    icon:'M3 29H33M3 25C13 25 9 7 18 7S23 25 33 25M5 25C17 25 17 13 23 13S27 24 33 24M18 6V29M14 17V28M10 24v4M22 16v12M26 23v5',
    example:'Diabetes across communities',
    story:'We used a multilevel model to account for households sharing a local area. Age had the strongest association with diabetes in the survey.',
    links:[['paper','diabetes','Diabetes study'],['project','bigm','Governance project']]
  },
  {
    title:'Programming & visualization',tools:'Python · R · SQL · Stata · JavaScript · Git',
    details:'Streamlit, Plotly, Power BI, QGIS and LaTeX',
    icon:'M4 5H32V28H4ZM4 11H32M8 8H9M12 8H13M13 16L9 20 13 24M23 16L27 20 23 24M20 14L16 26M13 32H23',
    example:'From sales records to a dashboard',
    story:'I used Python to organize retail transactions, Plotly to draw the charts and Streamlit to let readers explore sales patterns for themselves.',
    links:[['project','sales','Sales dashboard'],['project','emissions','Emissions in R']]
  },
  {
    title:'Data collection & quality',tools:'SurveyCTO · KoboToolbox · SPSS · SmartPLS',
    details:'Questionnaire design, field monitoring and automated checks',
    icon:'M11 7H5V32H31V7H25M12 5H15A3 3 0 0 1 21 5H24V10H12ZM10 17l2 2 4-5M19 17H26M10 25l2 2 4-5M19 25H26',
    example:'When the numbers don’t add up',
    story:'I automated checks in Stata so field teams could verify unusual responses. In this example, six interviews in a four-person household trigger a review.',
    links:[['project','fieldwork','Try the survey check'],['project','gov','Public services survey']]
  }
];
function chart(label,body){
  return '<svg viewBox="0 0 406 148" role="img" aria-label="'+label+'">'+body+'</svg>';
}
const txt=(x,y,line,anchor='middle',cls='')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" class="'+cls+'">'+line+'</text>';
const rule=(x,y,end,cls='')=>'<path class="'+cls+'" d="M'+x+' '+y+'H'+end+'"/>';
const rows=id=>window.RESEARCH.find(p=>p.id===id).visual.rows;
function figure(i){
  if(i===0){
    const districts=window.DISTRICTS.data, dhaka=districts.find(d=>d[0]==='Dhaka');
    const maps=['Winter','Monsoon'].map((name,k)=>{
      const left=4+205*k;
      const marks=districts.map(d=>'<path d="'+d[1]+'" fill="var(--blue)" fill-opacity="'+clamp(d[k+3][0]/96,.12,1).toFixed(2)+'" stroke="var(--base)" stroke-width="2.25"/>').join('');
      const [x,y]=dhaka[2];
      return '<g transform="translate('+left+' 4)"><g transform="scale(.21)">'+marks+
        '<circle cx="'+x+'" cy="'+y+'" r="18" fill="var(--action)" stroke="var(--solid)" stroke-width="6"/></g>'+
        rule(56,63,106,'leader')+txt(113,37,name,'start','emphasis')+txt(113,67,'Dhaka','start')+
        txt(113,96,dhaka[k+3][0],'start','value')+txt(113,114,'µg/m³','start')+'</g>';
    }).join('');
    return chart('Seasonal PM₂.₅ estimates. In Dhaka, 79.3 in winter and 23.7 in the monsoon, in micrograms per cubic metre. Darker districts have higher estimates.',maps);
  }
  if(i===1){
    const weights=rows('covid-19').slice(0,3);
    return chart('Model weights. '+weights.map(([n,p])=>n+' '+p+'%').join(', '),
      weights.map(([name,weight],j)=>{
        const y=30+j*43;
        return txt(4,y+5,name,'start')+rule(150,y,328,'track')+
          rule(150,y,150+weight*3.56,'bar bar'+j)+txt(401,y+5,weight.toFixed(2)+'%','end','emphasis');
      }).join(''));
  }
  if(i===2){
    const people=Array.from({length:100},(_,j)=>'<circle fill="var(--blue)" cx="'+(14+j%10*12)+'" cy="'+(14+Math.floor(j/10)*12)+'" r="3.7"/>').join('');
    return chart('100 participants made 20 decisions each, giving 2,000 decisions.',people+txt(68,144,'100 participants')+
      txt(170,75,'×','middle','value')+txt(220,75,'20','middle','value')+txt(220,102,'per person')+
      txt(274,75,'=','middle','value')+txt(349,75,'2,000','middle','value')+txt(349,102,'decisions'));
  }
  if(i===3){
    const at=value=>155+(value-1)*63;
    const r=rows('diabetes');
    return chart('Adjusted odds ratios with 95% credible intervals. '+r.map(([name,value,lo,hi])=>name+' '+value+', '+lo+' to '+hi).join('. '),
      '<path class="leader" d="M155 4V115"/>'+r.map(([name,val,lo,hi],j)=>{
        const y=15+j*30;
        return txt(3,y+5,name,'start')+rule(at(lo),y,at(hi),'interval')+'<circle fill="var(--cyan)" cx="'+at(val)+'" cy="'+y+'" r="5"/>'+txt(402,y+5,val.toFixed(2),'end','emphasis');
      }).join('')+txt(203,140,'Adjusted odds ratios · 95% credible intervals'));
  }
  if(i===4) return chart('Retail records flow through Python, Plotly and Streamlit.',
    '<g class="diagram"><path d="M20 33h79v62H20zM20 49h79M20 64h79M20 80h79M44 33v62M75 33v62M113 63h32l-6-6m6 6-6 6M257 63h32l-6-6m6 6-6 6M164 31v64h78M175 84V74h11V84M197 84V56h11V84M219 84V40h11V84M304 33h83v62h-83zM304 48h83M317 83V59h12v24zM339 78l12-13 9 5 14-13"/></g>'+
    txt(59,125,'Python')+txt(203,125,'Plotly')+txt(346,125,'Streamlit'));
  return chart('Example survey check. Four household members, six interviews flagged. Three after verification.',
    ['Members','Reported','Verified'].map((label,j)=>{
      const v=[4,6,3][j],y=20+j*37;
      return txt(6,y+5,label,'start')+Array.from({length:v},(_,k)=>'<circle cx="'+(121+k*30)+'" cy="'+y+'" r="9" fill="var(--'+(k>=4?'cyan':'blue')+')"/>').join('')+
        txt(399,y+5,['4 people','6 · Flag','3 · Pass'][j],'end','emphasis');
    }).join('')+txt(203,138,'Illustrative household record'));
}
const indexRoot=$('.skillIndex');
const buttons=[],panels=[];
const narrow=matchMedia('(max-width: 760px)');
let active=0;
function activate(next,manual=false){
  const wasOpen=active===next;
  active=(wasOpen && manual && narrow.matches)?-1:next;
  for(const [j,button] of buttons.entries()){
    const on=j===active;
    button.setAttribute('aria-expanded',String(on));
    panels[j].hidden=!on;
    if(on && !$('.sampleFigure',panels[j]).hasChildNodes()){
      $('.sampleFigure',panels[j]).innerHTML=figure(j);
    }
  }
  if(manual && narrow.matches && active>=0){
    const box=buttons[active].getBoundingClientRect();
    if(box.top<$('.mast').offsetHeight || panels[active].getBoundingClientRect().bottom>innerHeight)
      buttons[active].scrollIntoView({block:'start',behavior:media.matches?'instant':'smooth'});
  }
}
skillSets.forEach((item,j)=>{
  const button=document.createElement('button');
  button.type='button';button.className='skillChoice';button.id='method'+j;
  button.setAttribute('aria-controls','example'+j);
  button.innerHTML='<svg viewBox="0 0 36 36" aria-hidden="true"><path d="'+item.icon+'"/></svg>'+
    '<span>'+item.title+'<small>'+item.tools+'</small></span><i aria-hidden="true"></i>';
  const panel=document.createElement('div');
  panel.id='example'+j;panel.className='skillExample';panel.setAttribute('role','region');
  panel.setAttribute('aria-labelledby',button.id);
  panel.innerHTML='<div class="sampleFigure"></div><h3>'+item.example+'</h3><p>'+item.story+'</p>'+
    '<p class="moreSkills">'+item.details+'</p><div class="skillLinks">'+item.links.map(([kind,id,label])=>
      '<button class="under" type="button" data-'+kind+'="'+id+'">'+label+' <span aria-hidden="true">↗</span></button>').join('')+'</div>';
  indexRoot.append(button,panel);buttons.push(button);panels.push(panel);
  button.addEventListener('click',()=>activate(j,true));
  button.addEventListener('keydown',e=>{
    let n=({ArrowDown:(j+1)%buttons.length,ArrowUp:(j+buttons.length-1)%buttons.length,Home:0,End:buttons.length-1})[e.key];
    if(n===undefined) return;
    e.preventDefault();buttons[n].focus();activate(n);
  });
});
activate(narrow.matches ? -1 : 0);
narrow.addEventListener('change',()=>{if(!narrow.matches && active<0)activate(0)});
})();
