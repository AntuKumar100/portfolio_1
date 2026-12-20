(() => {
  'use strict';
  // Lines sit on the original print. Only the engraved accents move.
  const root=document.querySelector('#achievements');
  const motion=document.querySelector('.honourMotion');
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const frames=[...root.querySelectorAll('[data-engraving]')];
  const ivory='#fff2bf',indigo='#102e58',red='#d93416';
  const path=(d,width,color,delay=0,duration=7)=>'<path class="inkTrail" d="'+d+'" fill="none" pathLength="100" stroke="'+color+'" stroke-width="'+width+'" style="--delay:'+delay+'s;--pace:'+duration+'s"/>';
  const glint=(x,y,delay=0)=>'<path d="M0 -30 Q4 -5 24 0 Q4 4 0 30 Q-4 5 -24 0 Q-4 -5 0 -30" class="fleck" fill="'+ivory+'" transform="translate('+x+' '+y+')" style="--delay:'+delay+'s"/>';
  const ripple=(x,y,r,delay=0,color=ivory)=>'<circle class="dustRing" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+color+'" stroke-width="8" style="--delay:'+delay+'s"/>';
  const leaf=(x,delay)=>'<g transform="translate('+x+' 0)"><g class="fallingLeaf" style="--delay:'+delay+'s"><path fill="'+indigo+'" d="M-12 -19 Q17 -13 11 20 Q-18 15 -12 -19"/><path stroke="'+ivory+'" stroke-width="2" d="M-10 -16 L10 18"/></g></g>';
  const water=(x,y)=>[0,1,2].map(j=>path('M'+(x+j*22)+' '+(y+j*19)+' q86 -13 170 0 t195 0',7,ivory,-2.7*j,8)).join('');
  const prints={
    scholarship:leaf(514,-4)+leaf(676,-9)+glint(484,332,-1)+path('M521 381Q567 465 628 448Q677 436 711 466',7,ivory,-3,10),
    medal:path('M221 359 A168 168 0 0 1 499 163',10,ivory,-2,8)+glint(501,166,-4)+path('M567 191 L588 151 618 162 637 127 660 129 691 84',8,red,-.6,9),
    hackathon:ripple(560,238,30,-1)+ripple(678,304,29,-3.2)+water(26,354),
    peer:path('M240 332q15 -11 30 0t30 0t30 0t29 0',9,ivory,-1,6)+glint(403,269,-1.5)+path('M683 207L695 223 737 194',10,indigo,-4,7),
    teaching:path('M149 271L510 118',10,ivory,-2.4,8)+ripple(227,203,23,-1,'#f5753c')+ripple(443,164,22,-3.5,'#f5753c'),
    talk:[0,1,2].map(j=>'<path class="soundLine" d="M'+(203+j*29)+' 67 q42 31 42 91" stroke="'+ivory+'" stroke-width="9" style="--delay:'+(-j*.37)+'s"/>').join('')+water(296,260),
    volunteer:leaf(511,-4.1)+leaf(668,-9.6)+path('M343 357Q395 285 371 227',8,ivory,-2,8)+glint(378,267,-1),
    study:glint(321,40,-2)+glint(235,85,-4.4)+path('M242 328C272 278 218 283 253 243S233 219 252 170',9,ivory,-2,5.8)+path('M455 260l109 -4',9,red,-2,6.3)
  };
  for(const frame of frames){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','8 8 752 496');
    svg.setAttribute('aria-hidden','true');
    svg.innerHTML=prints[frame.dataset.engraving];
    frame.append(svg);
  }
  let playing=!preference.matches;
  const dialog=document.querySelector('#detail');
  function playback(){
    const run=playing && !document.hidden && !dialog.open;
    root.classList.toggle('runPrints',run);
    motion.querySelector('.playScene').classList.toggle('playing',playing);
    motion.querySelector('.motionText').textContent=(playing?'Pause':'Play')+' illustrations';
    motion.setAttribute('aria-label',(playing?'Pause':'Play')+' recognition illustrations');
  }
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries)e.target.classList.toggle('inView',e.isIntersecting);
  });
  frames.forEach(el=>observer.observe(el));
  motion.hidden=false;
  motion.addEventListener('click',()=>{playing=!playing;playback()});
  preference.addEventListener('change',()=>{playing=!preference.matches;playback()});
  document.addEventListener('visibilitychange',playback);
  new MutationObserver(playback).observe(dialog,{attributes:true,attributeFilter:['open']});
  playback();
})();
