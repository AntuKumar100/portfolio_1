/* Particle surfaces in parametric coordinates. Project each point after rotation. */
(()=>{
const canvas=document.getElementById('sculpture'),ctx=canvas.getContext('2d'),pause=document.getElementById('motion'),dots=Array.from(document.querySelectorAll('.shapes button')),label=document.getElementById('shapeName');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),PI=Math.PI,TAU=2*PI,{sin,cos,sqrt}=Math;
let seed=763921;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
const size=innerWidth<650?128:182,N=size*84;
const coords=[0,1,2].map(()=>new Float32Array(N*3)),from=new Float32Array(N*3);
const hues=['#5af7de','#51efd9','#43e5e9','#32d7f8','#43bafa','#529dff','#677eff','#8472fb','#a581ff','#bea3ff'];
const shades=['#008e82','#008c91','#0094af','#047eab','#1b79c2','#315ec4','#454fc3','#6641bf','#7746c0','#7f4cb3'];
const info=[],stars=[],aura=[];let w=1,h=1,pixel=1,block=true,shape=0,progress=1,phase=0,yaw=-.18,pitch=.21,tx=0,ty=0,xx=0,yy=0,drag=null,paused=reduced.matches,last=0,raf=0;
const norm=([x,y,z])=>{let s=Math.hypot(x,y,z)||1;return [x/s,y/s,z/s]};
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
function point(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.06*sin(3*t)]}
for(let i=0;i<size*2;i++){
 const t=TAU*i/(size*2),p=point(t),tangent=norm([cos(t)+4*cos(2*t),-sin(t)+4*sin(2*t),-3.18*cos(3*t)]),a=norm(cross(tangent,[0,0,1])),b=cross(tangent,a);
 for(let j=0;j<42;j++){
 const k=i*42+j,u=TAU*j/42,v=u+2*t+.17*sin(4*t),tube=.66+.12*sin(3*t+.3)+.048*cos(5*u+6*t);
 const r=tube*(1+.018*(rand()-.5));
 for(let l=0;l<3;l++)coords[0][3*k+l]=p[l]+r*(cos(v)*a[l]+sin(v)*b[l]);
 const x=6.8*(i/(size*2)-.5),z=5.2*(j/41-.5),y=1.15-3.4*Math.exp(-.63*((x-1.05)**2+(z-.4)**2))-2.15*Math.exp(-1.3*((x+1.23)**2+(z+.5)**2))+.13*sin(x*4+z);
 coords[1].set([x,y+.46*z,.78*z],3*k);
 const phi=Math.acos(1-2*(i+.5)/(size*2)),th=TAU*j/42+phi*3.5,rad=2.95+.22*sin(5*th-7*phi)*sin(phi);
 coords[2].set([rad*sin(phi)*cos(th),rad*cos(phi),rad*sin(phi)*sin(th)],3*k);
 info.push([.42+rand()*.58,rand(),i,j]);
 }}
from.set(coords[0]);
for(let i=0;i<310;i++)stars.push([rand(),rand(),.35+rand()*.9,rand()*TAU]);
for(let i=0;i<660;i++)aura.push([Math.floor(rand()*N),rand()*1.25+.2,rand()*TAU,rand()*.85+1.01]);
function resize(){const box=canvas.getBoundingClientRect();w=box.width;h=box.height;pixel=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(w*pixel);canvas.height=Math.round(h*pixel);ctx.setTransform(pixel,0,0,pixel,0,0);render(0)}
function render(dt){
 if(w<1||h<1)return;
 if(!paused&&!drag)phase+=dt*.00021;
 progress=Math.min(1,progress+dt/1100);let f=progress*progress*(3-2*progress);
 ctx.clearRect(0,0,w,h);
 const light=document.documentElement.dataset.theme==='light',palette=light?shades:hues,scale=Math.min(w/8.1,h/8.22),cx=w*.505,cy=h*.475;
 xx+=(tx-xx)*.07;yy+=(ty-yy)*.07;
 const a=yaw+phase*.64+xx,b=pitch+sin(phase*1.6)*.18+yy,c=.14+sin(phase)*.16,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
 ctx.globalCompositeOperation='source-over';
 for(const [x,y,r,p] of stars){ctx.fillStyle=palette[4];ctx.globalAlpha=.18+.12*sin(p+phase*5);ctx.fillRect(x*w,y*h,r,r)}
 ctx.globalAlpha=1;
 const pts=coords[shape],dst=screenPoints;const cl=light?0.83:1;
 for(let k=0;k<N;k++){
 const o=3*k,x=from[o]*(1-f)+pts[o]*f,y=from[o+1]*(1-f)+pts[o+1]*f,z=from[o+2]*(1-f)+pts[o+2]*f,
 X=x*ca+z*sa,Z=-x*sa+z*ca,Y=y*cb-Z*sb,d=y*sb+Z*cb,m=scale*(1+.045*d);
 dst[o]=cx+(X*cc-Y*sc)*m;dst[o+1]=cy+(X*sc+Y*cc)*m;dst[o+2]=d;
 }
 ctx.globalCompositeOperation=light?'source-over':'lighter';
 for(let j=0;j<42;j+=2){ctx.beginPath();for(let i=0;i<size*2;i++){
 let o=(i*42+j)*3; if(i===0)ctx.moveTo(dst[o],dst[o+1]);else ctx.lineTo(dst[o],dst[o+1])}
 ctx.strokeStyle=palette[Math.floor(5+3.95*sin(.15*j+phase))];ctx.globalAlpha=light?.09:.13;ctx.lineWidth=.6;ctx.stroke()}
 for(let k=0;k<N;k++){
 const o=k*3,x=dst[o],y=dst[o+1],dep=dst[o+2],s=info[k],p=s[2]/(2*size)*TAU,beam=sin(p*3-3*phase+s[3]*.055);
 const color=Math.min(9,Math.max(0,Math.floor(4.8+3.65*(x-cx)/(scale*3)+2*sin(p*2+phase*.7)+s[1])));
 const r=(.62+s[0]*.9+dep*.11+(beam>.95?.34:0))*Math.max(.68,Math.min(1.16,scale/65));
 ctx.globalAlpha=Math.min(1,Math.max(.1,(.56+dep*.125+.16*beam)*s[0]*cl+(s[3]%7===0?.2:0)));
 ctx.fillStyle=palette[color];ctx.fillRect(x,y,r,r)
 }
 for(const [k,r,p,m] of aura){
 const o=k*3,x=cx+(dst[o]-cx)*m+3*cos(p+phase),y=cy+(dst[o+1]-cy)*m+3*sin(p+phase);
 ctx.globalAlpha=.22+.17*sin(p+phase*4);ctx.fillStyle=palette[k%10];ctx.fillRect(x,y,r,r)
 }
 for(let k=3;k<24;k++){
 let index=Math.floor(N*k/24)*3,px=dst[index],py=dst[index+1],z=dst[index+2];if(z<-.2)continue;
 let r=1.35+sin(k+phase*5)*.55;
 let color=palette[px<cx?1:8];const gl=ctx.createRadialGradient(px,py,0,px,py,11*r);gl.addColorStop(0,color);gl.addColorStop(1,color+'00');
 ctx.globalAlpha=.32;ctx.fillStyle=gl;ctx.fillRect(px-11*r,py-11*r,22*r,22*r);
 ctx.globalAlpha=.95;ctx.fillStyle=light?color:'#edffff';ctx.beginPath();ctx.arc(px,py,r,0,TAU);ctx.fill()
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
const screenPoints=new Float32Array(3*N);
function frame(ts){raf=0;if(block||document.hidden)return;const dt=last?Math.min(55,ts-last):30;if(dt>=30){last=ts;render(dt)}
 if(!paused||progress<1||drag||Math.abs(tx-xx)>.002||Math.abs(ty-yy)>.002)wake()}
function wake(){if(!raf&&!block&&!document.hidden)raf=requestAnimationFrame(frame)}
function motion(){pause.setAttribute('aria-label',paused?'Play motion':'Pause motion');pause.innerHTML=paused?'<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M7 4v16l13-8Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>';wake()}
dots.forEach((d,i)=>d.onclick=()=>{const f=progress**2*(3-2*progress);for(let j=0;j<from.length;j++)from[j]=from[j]*(1-f)+coords[shape][j]*f;shape=i;progress=reduced.matches?1:0;label.textContent=d.getAttribute('aria-label');dots.forEach(x=>x.setAttribute('aria-pressed',String(d===x)));if(paused&&progress===1)render(0);wake()});
pause.onclick=()=>{paused=!paused;motion()};reduced.onchange=()=>{paused=reduced.matches;motion()};
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);wake()};
canvas.onpointermove=e=>{if(drag){yaw+=(e.clientX-drag[0])*.012;pitch-=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY];if(paused)render(0)}else if(!paused){const box=canvas.getBoundingClientRect();tx=((e.clientX-box.x)/w-.5)*.45;ty=((e.clientY-box.y)/h-.5)*.38}wake()};
canvas.onpointerleave=()=>{tx=0;ty=0;wake()};canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{drag=null};
document.addEventListener('visibilitychange',wake);window.addEventListener('themechange',()=>render(0));new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(e=>{block=!e[0].isIntersecting;wake()}).observe(canvas);resize();motion()
})();
