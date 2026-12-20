// Objects in the scene are drawn in print coordinates, independently of the background.
(() => {
  'use strict';
  const home = document.getElementById('home');
  const scene = home.querySelector('.scene');
  const change = document.getElementById('viewChange');
  const motion = document.getElementById('motion');
  const windowButton = scene.querySelector('.window');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desk = layer('.desk', 'deskLife', 760);
  const delta = layer('.outside', 'river', 425);
  const roomShade = scene.querySelector('.roomShade');
  const room = scene.querySelector('.room');
  const aperture = scene.querySelector('.aperture');
  const vista = scene.querySelector('.vista');
  const ink = '#112c4a', deep = '#0d223f', paper = '#ffdfa0', red = '#d9471b';
  const {sin,cos,PI} = Math, turn = PI * 2;
  let seed = 5125, paused = reduced.matches, outside = false, visible = true;
  let time = 0, frame = 0, last = null, rings = [], lastRipple = -2;
  let travel = 0, cameraTime = null, composition, crossing = 0;
  const enterMs=2240,returnMs=2080;
  const glassHeight=.71,sunOffset=glassHeight*290-158;
  let velocity=0;
  const rand = () => (seed = seed*16807 % 2147483647) / 2147483647;
  const clamp = a => Math.max(0,Math.min(1,a));
  const flecks = Array.from({length:115},()=>[rand(),rand(),rand()*turn,rand(),rand()]);
  const scratches = Array.from({length:74},()=>[rand(),rand(),rand()]);
  const dust = Array.from({length:31},()=>[rand(),rand(),rand(),rand()]);

  function layer(selector,id,left) {
    const image = scene.querySelector(selector);
    const canvas = document.getElementById(id);
    return {image,canvas,left,ctx:canvas.getContext('2d')};
  }
  // Only allocate the animated portion, keeping the large typographic margin clear.
  function sizeLayer({image,canvas,ctx,left}) {
    // Layout sizes stay constant while the two prints move towards the viewer.
    const bounds = {width:image.offsetWidth,height:image.offsetHeight};
    const dpr = Math.min(2,window.devicePixelRatio || 1);
    const width = bounds.width*(1860-left)/1860;
    canvas.style.width = width+'px';
    canvas.style.height = bounds.height+'px';
    canvas.width = Math.max(1,Math.round(width*dpr));
    canvas.height = Math.max(1,Math.round(bounds.height*dpr));
    const sx = canvas.width/(1860-left);
    ctx.setTransform(sx,0,0,canvas.height/845,-left*sx,0);
    ctx.lineJoin = ctx.lineCap = 'round';
  }
  function resize() {
    sizeLayer(desk);sizeLayer(delta);
    const dw=desk.image.offsetWidth/scene.clientWidth;
    const rw=delta.image.offsetWidth/scene.clientWidth;
    const rh=delta.image.offsetHeight/scene.clientHeight;
    // Both suns are fixed landmarks in the original prints.
    const nearSun=1-dw*(1-1722/1862),farSun=1-rw*(1-1363/1860);
    composition={dw,rw,rh,nearSun,farSun};
    if(inTransit())project();
    paint(desk);paint(delta)
  }
  const smooth=x=>{const p=clamp(x);return p*p*(3-2*p)};
  const inTransit=()=>travel!==Number(outside);
  const cameraPosition=()=>.5-.5*cos(PI*travel);
  // One reversible timeline keeps the frame, distant landscape and canvas
  // aligned even when someone changes direction before the move is over.
  function project() {
    const {dw,rh,nearSun,farSun}=composition;
    const p=cameraPosition();
    const mobile=dw>1;
    // A slow move towards the glass becomes a faster sweep of the near
    // frame. The far bank continues to drift as the frame passes the viewer.
    const zoom=1+(mobile?2.48:4.32)*p*(.20+.80*p);
    const dx=(mobile ? .971 : .971+.005*p)*(1-zoom),dy=(.215+.025*p)*(1-zoom);
    room.style.transform='translate3d('+dx*100+'%,'+dy*100+'%,0) scale('+zoom+')';
    if(!mobile)roomShade.style.setProperty('--shade',smooth((p-.09)/.23));
    roomShade.style.opacity=mobile?1:1-smooth((p-.71)/.27);
    // Project the actual five-sided opening, including the shoulder at the sill.
    const edge=mobile?0:.27*smooth((p-.74)/.26);
    function corner(x,y) {
      const u=dx+zoom*(1-dw*(1-x/1862))-(x<1800?edge:0);
      return (100*u)+'% '+(100*(dy+zoom*y/845))+'%'
    }
    aperture.style.clipPath='polygon('+[corner(1493,58),corner(1841,58),
      corner(1841,544),corner(1657,544),corner(1493,462)].join(',')+')';
    aperture.style.opacity=smooth(p/.083);
    // The far bank moves less than the frame. Fill the opening vertically
    // before the sill leaves the picture, then ease the sun into its final spot.
    const approach=1-smooth(p/(mobile ? .52 : .396));
    const height=glassHeight+(rh-1)*p+(1-glassHeight)*(1-approach);
    const scale=height/rh;
    const x=nearSun+(farSun-nearSun)*p-scale*farSun;
    // Match the two painted suns before revealing the extra sky.
    const y=(rh-1)*(scale-p)-sunOffset/845*approach;
    vista.style.transform='translate3d('+x*100+'%,'+y*100+'%,0) scale('+scale+')';
  }
  function arrive() {
    travel=Number(outside);cameraTime=null;velocity=0;
    home.classList.toggle('travelling',false);
    room.style.transform=vista.style.transform=aperture.style.clipPath='';
    roomShade.style.opacity=aperture.style.opacity='';
    roomShade.style.removeProperty('--shade');
    paint(outside?delta:desk)
  }
  function advance(now) {
    if(cameraTime!==null){
      const dt=Math.min(65,now-cameraTime);
      const target=outside?1/enterMs:-1/returnMs;
      // A second click brakes the camera before it changes direction.
      velocity+=(target-velocity)*(1-Math.exp(-dt/58));
      travel=clamp(travel+dt*velocity)
    }
    cameraTime=now;
    if(inTransit())project();else arrive()
  }
  function line(g,x,y,a,b,w,col) {
    g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineWidth=w;g.strokeStyle=col;g.stroke();
  }
  function fill(g,path,col) {g.fillStyle=col;g.fill(path)}
  function dot(g,x,y,r,col) {
    g.beginPath();g.arc(x,y,r,0,turn);g.fillStyle=col;g.fill()
  }
  function flare(g,x,y,r,center) {
    const glow=g.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,center);glow.addColorStop(1,'rgba(255,198,77,0)');
    g.fillStyle=glow;g.fillRect(x-r,y-r,2*r,2*r)
  }

  // A single curved hull, a woven shelter and a standing oarsman.
  const hull=new Path2D('M-169 -49 Q-106 -13 -21 -16 Q103 -16 154 -43 L148 -31 Q112 -6 69 -1 Q-24 7 -109 -7 Q-143 -16 -169 -49Z');
  const canopy=new Path2D('M-104 -19 Q-101 -68 -69 -70 L12 -70 Q45 -66 48 -16Z');
  const opening=new Path2D('M-101 -20 Q-99 -66 -70 -67 Q-46 -66 -43 -18Z');
  const torso=new Path2D('M-9 1 Q-16 -12 -13 -28 Q-14 -42 -6 -45 L2 -47 Q14 -43 11 -26 L8 -6 L14 10 L-14 9Z');
  const head=new Path2D('M-7 -45 L-8 -50 L-13 -53 L-10 -57 Q-11 -68 0 -68 Q11 -67 8 -55 L3 -48 L4 -42Z');
  function boat(g,x,y,s) {
    const stroke=turn*time/3.85, strokeX=sin(stroke), strokeY=cos(stroke);
    const bob=2.3*sin(time*2.4)+.9*sin(time*3.7);
    g.save();g.translate(x,y+bob*s);g.scale(s,s);
    // Broken ink strokes beneath the hull catch and scatter its reflection.
    for(const [u,v,w] of scratches) {
      const a=time*2.6+u*11;
      const px=(u-.5)*(225+30*sin(v*13))+sin(a)*6;
      const py=5+v*38+1.8*cos(a);
      g.globalAlpha=(1-v*.83)*(.58+.35*w);
      line(g,px-12*w,py,px+9*w,py+.8*sin(a),.9+3.5*w,deep);
    }
    g.globalAlpha=1;
    for(let i=0;i<6;i++){
      const f=(time*.37+i/6)%1;
      g.globalAlpha=(1-f)*.85;
      line(g,88+79*f,4+f*10,157+94*f,f*7,2+i%2,paper);
      line(g,-143-18*f,4+f*4,-80+22*f,2+f*4,1.6,deep);
    }
    g.globalAlpha=1;g.rotate(.012*sin(time*1.83)+.005*strokeX);
    fill(g,canopy,deep);
    for(let j=0;j<11;j++) {
      const k=-64+j*8;
      g.beginPath();g.moveTo(k,-67);g.quadraticCurveTo(k+23,-62,k+26,-19);
      g.lineWidth=j%3===0?2:1;g.strokeStyle=j%3===0?paper:'#aa8757';g.stroke()
    }
    for(let j=0;j<8;j++) {
      const yy=-62+j*5.3, offset=23*Math.sqrt((yy+67)/50);
      line(g,-67+offset,yy,9+offset,yy+.7,1.2,j%2===0?paper:'#c5804e')
    }
    fill(g,opening,deep);g.strokeStyle=paper;g.lineWidth=1.8;g.stroke(opening);
    line(g,-69,-64,-67,-19,2.3,'#8a633b');
    fill(g,hull,deep);
    g.beginPath();g.moveTo(-154,-40);g.bezierCurveTo(-95,-6,74,-9,145,-37);
    g.lineWidth=2.1;g.strokeStyle=paper;g.stroke();
    line(g,-113,-15,-41,-9,1.1,'#b95b30');line(g,34,-7,95,-13,1.25,'#c98758');
    line(g,-118,-30,-123,-47,2.1,ink);line(g,-123,-47,-108,-43,3.2,red);
    // Hips are planted. The torso leans with the stroke, hands stay on the shaft.
    const hx=87+strokeX*2,hy=-59,lean=strokeX*.17-.115;
    line(g,hx-6,hy+3,65,-22,7,deep);line(g,hx+5,hy+3,112,-25,6.7,deep);
    g.save();g.translate(hx,hy);g.rotate(lean);
    fill(g,torso,deep);fill(g,head,deep);
    line(g,-15,-62,10,-60,4,deep);line(g,-10,-64,5,-63,1.9,paper);
    line(g,-7,-39,-4,-29,1.6,'#dd713d');line(g,-10,-2,8,-1,2.3,red);
    g.restore();
    const shaft=[96+strokeX*13,-105+6*strokeY,145+strokeX*38,-3+10*strokeY];
    const [x1,y1,x2,y2]=shaft;
    const along=f=>[x1+(x2-x1)*f,y1+(y2-y1)*f];
    const high=along(.10),low=along(.33);
    const shoulder=hx+36*sin(lean);
    line(g,shoulder,-96,shoulder-12,-82,5.2,deep);
    line(g,shoulder-12,-82,...high,4.5,deep);
    line(g,shoulder+5,-96,shoulder+15,-82,5.3,deep);
    line(g,shoulder+15,-82,...low,4.7,deep);
    line(g,...shaft,3.2,ink);line(g,...along(.86),x2,y2,7,deep);
    if(strokeY>-.25) {
      g.globalAlpha=clamp(strokeY+.25);
      g.beginPath();g.ellipse(x2,5,18+4*strokeX,3,0,0,turn);
      g.strokeStyle=paper;g.lineWidth=2;g.stroke()
    }
    g.restore()
  }
  function flight(g,indoor) {
    const from=indoor?1898:1640, distance=indoor?535:920;
    const speed=indoor?11.2:27;
    for(let i=0;i<(indoor?3:5);i++){
      const f=(time/speed+.46-i*.061)%1;
      const x=from-distance*f;
      const y=(indoor?180:225)-(indoor?66:115)*f+sin(f*turn*1.1+i*.19)*13+[0,-20,9,-9,30][i];
      const a=clamp(f*10)*clamp((1-f)*10);
      const phase=turn*(time*(.94+i*.024)+.21*i);
      const glide=.5+.5*sin(time*1.6+i);
      const tip=-4.5-(9.8-5*glide)*sin(phase);
      const wrist=-4-4*sin(phase-.52);
      const sz=(indoor?.95:1.2)*[1,.77,.89,.71,.65][i];
      g.save();g.globalAlpha=.94*a;g.translate(x,y);g.scale(sz,sz);
      g.rotate(-.08+.12*sin(f*turn+i));
      g.beginPath();g.moveTo(-17,tip);
      g.quadraticCurveTo(-8,wrist-2,0,-1.3);g.quadraticCurveTo(8,wrist-3,17,tip-2);
      g.quadraticCurveTo(8,wrist+1,1,2.2);g.lineTo(-1,2.2);g.quadraticCurveTo(-9,wrist+.5,-17,tip);
      g.fillStyle=ink;g.fill();g.restore()
    }
  }
  function water(g,indoor) {
    const count=indoor?60:flecks.length;
    for(let i=0;i<count;i++){
      const [u,v,p,w,q]=flecks[i], a=p+time*(1.3+q*1.75);
      const dx=sin(a*.55);
      const x=indoor?1502+u*314+9*dx:790+u*823+22*dx;
      const y=indoor?305+v*133:497+v*234;
      if(!indoor&&((y<552&&x<1100)||(y>648&&x<1030)||(y>697&&x<1220)))continue;
      const len=(indoor?26:45)*(.27+w)*(.68+.32*sin(a));
      g.globalAlpha=.16+.76*Math.pow(.5+.5*sin(a),2);
      line(g,x,y,x+len,y+.8*cos(a),.9+q*2.1,i%7===0?'#d45323':'#fff4cd');
    }
    g.globalAlpha=1
  }
  function studio(g) {
    // The window frame clips the crossing boat and flock at the architectural edges.
    g.save();g.beginPath();g.rect(1493,58,346,395);g.clip();
    flare(g,1723,157,125,'rgba(255,178,70,'+(.23+.09*sin(.83*time))+')');
    flight(g,true);water(g,true);
    const journey=(time/31+.413)%1;
    boat(g,1950-564*journey+1.6*sin(time*1.63),391-8*journey,.525);
    g.restore();
    // Dust rises through the warm light under the shelf.
    g.save();g.beginPath();g.moveTo(954,199);g.lineTo(1290,196);g.lineTo(1204,442);
    g.lineTo(843,427);g.closePath();g.clip();
    flare(g,1076,220,216,'rgba(255,224,132,'+(.24+.075*sin(time*1.42))+')');
    for(const [u,v,w,s] of dust) {
      const f=(time*(.043+.049*s)+u)%1;
      const x=888+v*339+12*sin(f*8+w*8);
      const y=435-246*f;
      g.globalAlpha=sin(PI*f)*(.35+.62*w);
      dot(g,x,y,1.25+1.6*w,'#fff2bd')
    }
    g.restore();
    // The marker follows the line etched into the laptop display.
    const points=[[1155,512],[1165,507],[1175,496],[1184,495],[1197,502],[1208,498],[1218,492],[1229,494],[1241,487]];
    const progress=((time*.19+.32)%1)*(points.length-1),n=Math.floor(progress),q=progress-n;
    const [ax,ay]=points[n],[bx,by]=points[n+1],x=ax+(bx-ax)*q,y=ay+(by-ay)*q;
    g.save();g.globalAlpha=clamp(progress*2)*clamp((8-progress)*1.6);
    g.beginPath();g.moveTo(...points[0]);
    for(let j=1;j<=n;j++)g.lineTo(...points[j]);
    g.lineTo(x,y);g.strokeStyle=red;g.lineWidth=2.6;g.stroke();
    dot(g,x,y,5.2,paper);dot(g,x,y,3.5,red);g.restore()
  }
  function landscape(g) {
    flight(g,false);water(g,false);
    // Start at the vessel's position inside the window, then track it in
    // the wide shot. Keep the same crossing even if its 31s loop wraps.
    let x=1302+136*cos(time*.137+1.12)+3*sin(time*1.63),y=629+8*sin(time*.21),size=1.03;
    if(inTransit()){
      const {dw,rw,rh}=composition,ratio=dw*rh/(rw*glassHeight);
      const phase=time/31+.413-crossing;
      const near=1-cameraPosition();
      x+=(1363+(1950-564*phase+1.6*sin(time*1.63)-1722)*ratio-x)*near;
      y+=((391-8*phase+sunOffset)/glassHeight-y)*near;
      size+=(.525*ratio-size)*near;
    }
    boat(g,x,y,size);
    rings=rings.filter(r=>time-r.birth<2.25);
    for(const r of rings){
      const age=time-r.birth;
      g.strokeStyle='rgba(255,244,206,'+(.85*(1-age/2.25))+')';g.lineWidth=1.8;
      for(const delay of [0,.32,.67])if(age>delay){
        g.beginPath();g.ellipse(r.x,r.y,56*(age-delay),9*(age-delay),0,0,turn);g.stroke()
      }
    }
  }
  function wave(e) {
    if(!outside||inTransit()||paused||time-lastRipple<.16)return;
    const rect=delta.image.getBoundingClientRect();
    const x=1860*(e.clientX-rect.left)/rect.width,y=845*(e.clientY-rect.top)/rect.height;
    if(x>846&&x<1645&&y>507&&y<725){
      rings.push({x,y,birth:time});lastRipple=time
    }
  }
  function paint(layer) {
    const {left,ctx:g}=layer;
    g.clearRect(left,0,1860-left,845);
    if(layer===desk)studio(g);else landscape(g);
  }
  function tick(now) {
    if(inTransit())advance(now);
    if(last===null||now-last>=(inTransit()?1000/65:1000/32)){
      if(last!==null)time+=Math.min(.075,(now-last)/1000);
      last=now;
      if(inTransit()){paint(desk);paint(delta)}
      else paint(outside?delta:desk)
    }
    frame=requestAnimationFrame(tick)
  }
  function schedule() {
    cancelAnimationFrame(frame);last=cameraTime=null;
    if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick)
  }
  function switchView() {
    if(!inTransit()){
      crossing=Math.floor((time+(outside?returnMs/1000:0))/31+.413);
      velocity=outside?-1/returnMs:1/enterMs;
    }
    outside=!outside;rings=[];
    home.classList.toggle('outdoors',outside);
    desk.image.setAttribute('aria-hidden',String(outside));
    delta.image.setAttribute('aria-hidden',String(!outside));
    change.querySelector('span').textContent=outside?'Back to desk':'Look outside';
    if(paused||reduced.matches||!visible||document.hidden||!inTransit())arrive();
    else{
      home.classList.toggle('travelling',true);
      project();paint(desk);paint(delta)
    }
  }
  function setPaused(value) {
    paused=value;
    if(paused&&inTransit())arrive();
    motion.setAttribute('aria-label',(paused?'Play':'Pause')+' banner animation');
    motion.innerHTML='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="'+(paused?'M5 3 15 9 5 15Z':'M5 3h2.5v12H5zM10.5 3H13v12h-2.5z')+'"/></svg>';
    schedule()
  }
  change.onclick=switchView;
  windowButton.onclick=()=>{switchView();change.focus({preventScroll:true})};
  motion.onclick=()=>setPaused(!paused);
  reduced.addEventListener('change',e=>setPaused(e.matches));
  scene.addEventListener('pointermove',wave);
  scene.addEventListener('pointerdown',wave);
  document.addEventListener('visibilitychange',schedule);
  const observer=new ResizeObserver(resize);
  observer.observe(desk.image);observer.observe(delta.image);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(scene);
  resize();setPaused(paused)
})();
