// Flecks of reflected light and small, independent wing beats over the printed river.
(()=>{
 const c=document.querySelector('#river'),ctx=c.getContext('2d'),scene=c.parentElement,motion=document.querySelector('#motion');
 const pref=matchMedia('(prefers-reduced-motion: reduce)');
 let seed=7865,t=0,frame=0,prev=0,visible=true,paused=pref.matches;
 const rng=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 const light=Array.from({length:104},()=>{const a=rng();return {x:770+rng()*860,y:494+a*260,w:5+rng()*38,p:rng()*6.28,s:.7+rng()*1.9}});
 let rings=[],last=0,outside=false;
 const hero=document.querySelector('#home'),change=document.querySelector('#viewChange'),panes=scene.querySelectorAll('img');
 const glints=Array.from({length:41},()=>({x:1508+rng()*296,y:302+rng()*153,w:4+rng()*21,s:.8+rng()*2,p:rng()*6.28}));
 const motes=Array.from({length:29},()=>({x:907+rng()*317,y:215+rng()*205,w:.7+rng()*1.6,p:rng()*6.28}));
 function changeView(){
  outside=!outside;rings=[];hero.classList.toggle('outdoors',outside);
  panes[0].setAttribute('aria-hidden',String(outside));panes[1].setAttribute('aria-hidden',String(!outside));
  change.querySelector('span').textContent=outside?'Back to desk':'Look outside';
  resize()
 }
 change.onclick=changeView;
 scene.querySelector('.window').onclick=()=>{changeView();change.focus({preventScroll:true})};
 function deskScene(){
  ctx.lineCap='round';
  for(const {x,y,w,p,s} of glints){
   if(y>350&&y<403&&x>1625)continue;
   const a=t*s+p,dx=9*Math.sin(a*.55),len=w*(1+Math.cos(a)*.66);
   ctx.strokeStyle='rgba(255,250,215,'+(.18+.6*Math.max(0,Math.sin(a)))+')';ctx.lineWidth=1.4;
   ctx.beginPath();ctx.moveTo(x+dx,y);ctx.lineTo(x+dx+len,y+.5);ctx.stroke()
  }
  for(const {x,y,w,p} of motes){
   const f=((t*.031+p)%1),a=Math.sin(f*Math.PI);
   ctx.fillStyle='rgba(255,253,203,'+(.68*a)+')';
   ctx.beginPath();ctx.arc(x+7*Math.sin(t*.63+p),y+17*Math.sin(t*.36+p),w*a,0,Math.PI*2);ctx.fill()
  }
 }
 function resize(){const box=c.getBoundingClientRect();const scale=Math.min(2,devicePixelRatio||1);c.width=Math.round(box.width*scale);c.height=Math.round(box.height*scale);ctx.setTransform(c.width/1860,0,0,c.height/845,0,0);draw()}
 function draw(){
  ctx.clearRect(0,0,1860,845);if(paused)return;if(!outside){deskScene();return}
  ctx.lineCap='round';for(let {x,y,w,p,s} of light){
   if(y<551&&x<1110||y>667&&x<1040||y>706&&x<1190||y>553&&y<644&&x>1190&&x<1540)continue;
   const a=t*s+p,dx=24*Math.sin(.6*a),l=w*(.6+.4*Math.sin(a));
   ctx.strokeStyle='rgba(255,247,202,'+(.09+.63*Math.pow(Math.max(0,Math.sin(a)),2))+')';ctx.lineWidth=1.3+Math.cos(a)*.6;
   ctx.beginPath();ctx.moveTo(x+dx,y);ctx.quadraticCurveTo(x+l*.6+dx,y+1.4*Math.sin(a),x+dx+l,y);ctx.stroke()
  }
  for(let i=0;i<5;i++){
   const f=(t/43+i*.003)%1,x=1720-880*f+i*32,y=282-120*f+Math.sin(t*.38+i)*8+[0,-17,11,-3,21][i];
   const wing=Math.sin(t*4.2+i*.32),a=Math.min(1,f*8,(1-f)*7);
   ctx.save();ctx.translate(x,y);ctx.rotate(-.09);ctx.scale(.85+i*.055,.8);
   ctx.strokeStyle='rgba(18,43,72,'+(.85*a)+')';ctx.lineWidth=1.9;ctx.beginPath();ctx.moveTo(-10,-3-wing*5);ctx.quadraticCurveTo(-4,-4-wing*3,0,.5);ctx.quadraticCurveTo(5,-4-wing*3,11,-3-wing*5);ctx.stroke();ctx.restore()
  }
  rings=rings.filter(q=>t-q.t<2.2);
  for(const q of rings){const dt=t-q.t;ctx.strokeStyle='rgba(255,242,203,'+(.8*(1-dt/2.2))+')';ctx.lineWidth=1.45;for(const d of [0,.32,.67])if(dt>d){ctx.beginPath();ctx.ellipse(q.x,q.y,55*(dt-d),9*(dt-d),0,0,Math.PI*2);ctx.stroke()}}
 }
 function wave(e){if(!outside)return;const b=c.getBoundingClientRect(),x=(e.clientX-b.left)*1860/b.width,y=(e.clientY-b.top)*845/b.height;
  if(x>820&&x<1660&&y>509&&y<730&&!(x>1190&&x<1555&&y<634)&&!paused&&t-last>.16){rings.push({x,y,t});last=t}}
 scene.addEventListener('pointerdown',wave);scene.addEventListener('pointermove',wave);
 function run(now){frame=0;if(paused||!visible||document.hidden)return;
 if(now-prev>32){t+=Math.min(.06,(now-prev)/1000);draw();prev=now}frame=requestAnimationFrame(run)}
 function start(){if(frame)cancelAnimationFrame(frame);frame=0;if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(run)}
 function toggle(value){paused=value;motion.setAttribute('aria-label',(paused?'Play':'Pause')+' banner animation');motion.innerHTML=paused?'<svg viewBox="0 0 18 18"><path d="M5 3 15 9 5 15Z"/></svg>':'<svg viewBox="0 0 18 18"><path d="M5 3h2.5v12H5zM10.5 3H13v12h-2.5z"/></svg>';draw();start()}
 motion.onclick=()=>toggle(!paused);pref.addEventListener('change',e=>toggle(e.matches));new ResizeObserver(resize).observe(c);new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(scene);document.addEventListener('visibilitychange',start);resize();toggle(paused)
})();
