(() => {
'use strict';
// The artwork is printed in sets of six. Each ID keeps its own plate, motion
// and captions when visitors filter or rearrange the gallery.
const stories={
  targeting:[0,'A glucose meter beside a map of Bangladesh.',[
    ['Survey','The survey groups 14,167 adults into 674 clusters.'],
    ['Estimate','A district’s diabetes estimate depends on which clusters were sampled.'],
    ['Compare','A wide interval is a reason to be cautious about a district’s rank.']]],
  fieldwork:[1,'A village survey flows from a phone into a bar chart.',[
    ['Collect','A fieldworker records an interview on a phone.'],
    ['Check','A record with more interviews than household members needs a second look.'],
    ['Review','The field team can follow up on flagged records from the dashboard.']]],
  experiment:[2,'A woman considers two explanations of a model prediction.',[
    ['Predict','The same model and profile give the same prediction.'],
    ['Reword','One explanation names the influential features. The other suggests a change.'],
    ['Decide','The participant chooses which change the model would favor.']]],
  'air-app':[3,'A plume from a chimney crosses a district map of Bangladesh.',[
    ['Daily','The model starts with daily estimates of fine particles in the air.'],
    ['Season','A shared seasonal pattern can affect many districts at once.'],
    ['District','The atlas separates local differences from that shared pattern.']]],
  'arsenic-app':[4,'A hand holds a sample tube under a village water pump.',[
    ['Sample','A household water test supplies a measured arsenic level.'],
    ['Screen','A model helps prioritize which sources to test.'],
    ['Validate','Holding out whole districts tests whether screening works in unfamiliar places.']]],
  sales:[5,'A shopping cart and a receipt with a rising bar chart.',[
    ['Orders','Each transaction records a small part of the shop’s activity.'],
    ['Group','Grouping sales brings patterns in the transactions into view.'],
    ['Explore','Interactive charts let a reader investigate those patterns.']]],
  vocabulary:[6,'Paper birds emerge from an open vocabulary book.',[
    ['Word','Start with one of 1,110 words for GRE practice.'],
    ['Meaning','Connect the English definition with its Bangla meaning.'],
    ['Recall','A short story or a word root offers a way to remember it.']]],
  gov:[7,'A digital form with a checkmark in front of a public office.',[
    ['Survey','The study draws on responses from 224 public officials.'],
    ['Coverage','The survey covered 11 upazilas across six districts.'],
    ['Model','I examined how digital services relate to public accountability.']]],
  bigm:[8,'Two health workers review a form outside a rural clinic.',[
    ['Design','A structured questionnaire turns governance questions into survey items.'],
    ['Fieldwork','Field teams collect responses using the same instrument.'],
    ['Analysis','I modeled relationships between the measures of health service governance.']]],
  medivision:[9,'A medical image, a sound wave and a microphone.',[
    ['Listen','The prototype takes a question in the user’s own voice.'],
    ['Look','The accompanying image supplies visual context for the question.'],
    ['Reply','The prototype speaks its response. Clinical use has not been validated.']]],
  'mpox-lab':[10,'A virus beside a time series and a dashed forecast.',[
    ['History','The solid line represents the historical part of a series.'],
    ['Forecast','The dashed segment shows where a forecast begins.'],
    ['Threshold','A warning threshold gives a forecast a point of comparison.']]],
  'diab-model':[11,'A drop of blood beside a probability curve.',[
    ['Prior','A prior describes what the model assumes before the new survey.'],
    ['Survey','The model combines prior information with the observed data.'],
    ['Interval','An interval shows the uncertainty around an estimated association.']]],
  'eye-study':[12,'An eye reflecting a computer screen.',[
    ['Survey','The study used survey responses from schoolchildren in Dhaka.'],
    ['Classify','The model separates two groups of unequal size.'],
    ['Explain','SHAP and LIME help explain how features influenced a prediction.']]],
  'marriage-code':[13,'A student at a school gate beside a calendar.',[
    ['Survey','Survey weights account for how respondents entered the sample.'],
    ['Baseline','Logistic regression provides a reference for comparison.'],
    ['Compare','I compared the classifiers and examined which features shaped their predictions.']]],
  'dengue-study':[14,'An Aedes mosquito on a rain-soaked leaf.',[
    ['Season','The study asks how dengue patterns shift with the seasons.'],
    ['Place','I’m combining case reports, population and local environmental data.'],
    ['Test','The next question is how well estimates hold up in other places and periods.']]],
  'aqi-analysis':[15,'Dhaka and Beijing share a hazy skyline above a river.',[
    ['Dhaka','I followed changes in Dhaka’s historical air quality index.'],
    ['Beijing','The Beijing series provides a second view of seasonal variation.'],
    ['Compare','Placing both series on a common timeline makes their patterns easier to compare.']]],
  robust:[24,'An outlier moves as two fitted lines respond on a page of graph paper.',[
    ['Fit','Drag the red point up or down. Both lines fit the same sample of illustrative points.'],
    ['Outlier','As the point moves away, the red least-squares line follows it.'],
    ['Compare','The blue line uses the median of pairwise slopes. One extreme point has less influence.']]],
  emissions:[16,'A container ship passes industrial smokestacks.',[
    ['Sector','Power, industry and transport can contribute in different ways.'],
    ['Time','A time series traces how each sector’s contribution changes.'],
    ['Country','I compared global patterns with closer views of China and the United States.']]],
  color:[17,'A camera locates an orange using its color.',[
    ['Frame','Start with the colors in a single camera frame.'],
    ['Select','Keep pixels within the target color range.'],
    ['Track','Repeat the check in each frame to locate the object as it moves.']]],
  llm:[18,'Two speech bubbles connected by a constellation of points.',[
    ['Message','A conversation begins with a message from the user.'],
    ['Prompt','The interface prepares the text to send to the language model.'],
    ['Reply','The model’s response returns to the conversation.']]],
  iris:[19,'Two iris blooms with marks along their petals.',[
    ['Measure','The Iris dataset records the lengths and widths of petals and sepals.'],
    ['Predict','Each classifier uses those measurements to predict a species.'],
    ['Compare','The same dataset provides a shared test for the different classifiers.']]],
  'breast-cancer':[20,'A microscope and an enlarged circular view of stained cells.',[
    ['Features','The notebook starts with measurements from a diagnostic dataset.'],
    ['Classify','A classifier learns to distinguish the recorded categories.'],
    ['Evaluate','The exercise tests predictions on research data and has no clinical validation.']]],
  'image-classification':[21,'A butterfly photograph connects to a neural network.',[
    ['Image','An image supplies an array of pixel values.'],
    ['Layers','A network combines visual features across successive layers.'],
    ['Class','The output assigns a score to each possible category.']]],
  'cost-of-living':[22,'A globe, coins and a basket of groceries.',[
    ['Prices','A market basket illustrates one part of living costs.'],
    ['Index','An affordability index puts places on a common scale.'],
    ['Rank','The ranking depends on what the index measures.']]],
  'front-end':[23,'A landscape design adapts from a laptop to a phone.',[
    ['Layout','A wide screen leaves room for a full landscape.'],
    ['Reflow','The same design has to fit a much narrower phone screen.'],
    ['Motion','Small interactions can guide the eye across both layouts.']]]
};
const $=(selector,root=document)=>root.querySelector(selector);
const ink='#102956',cream='#ffe3ab',red='#e13616',light='#fff3c9',orange='#ff713a';
const tau=2*Math.PI,{sin,cos,PI}=Math;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
const wave=t=>(1-cos(t*tau))/2;
function stroke(g,color,width,alpha=1){
  g.strokeStyle=color;g.lineWidth=width;g.globalAlpha=clamp(alpha);g.stroke();g.globalAlpha=1;
}
function line(g,x,y,u,v,color,width=3,alpha=1){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);stroke(g,color,width,alpha);
}
function dot(g,x,y,r,color,alpha=1){
  g.fillStyle=color;g.globalAlpha=clamp(alpha);g.beginPath();g.arc(x,y,r,0,tau);g.fill();g.globalAlpha=1;
}
function circle(g,x,y,r,color,width=3,alpha=1){
  g.beginPath();g.arc(x,y,r,0,tau);stroke(g,color,width,alpha);
}
function signal(g,x,y,p,color=red,r=34){
  const q=p%1;
  circle(g,x,y,6+q*r,color,4*(1-q)+1,1-q);
  dot(g,x,y,6+2*sin(q*PI),color);
  dot(g,x,y,2.5,light);
}
function star(g,x,y,p,size=15,color=light){
  const r=size*(.18+wave(p)*.82);
  g.save();g.translate(x,y);g.rotate(.14*sin(tau*p));
  g.beginPath();
  for(let j=0;j<8;j++){
    const v=j%2?r*.22:r;
    g.lineTo(cos(j*PI/4)*v,sin(j*PI/4)*v);
  }
  g.closePath();g.fillStyle=color;g.fill();g.restore();
}
// Move a single stroke at constant speed along an engraved path.
function trace(g,pts,t,color=red,width=4,trail=.34){
  const lengths=[0];
  for(let j=1;j<pts.length;j++){
    lengths.push(lengths[j-1]+Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]));
  }
  const length=lengths.at(-1),end=clamp(t)*length;
  const from=Math.max(0,end-length*trail);
  g.beginPath();
  for(let j=1;j<pts.length;j++){
    if(lengths[j]<from || lengths[j-1]>end) continue;
    const [a,b]=pts[j-1],[x,y]=pts[j];
    const step=d=>clamp((d-lengths[j-1])/(lengths[j]-lengths[j-1]));
    const p=step(from),q=step(end);
    g.moveTo(a+(x-a)*p,b+(y-b)*p);g.lineTo(a+(x-a)*q,b+(y-b)*q);
  }
  stroke(g,color,width,.96);
}
function currents(g,x,y,w,dy,t,n=5,c=cream){
  for(let i=0;i<n;i++){
    const y0=y+i*11+sin(t+i)*4;
    g.beginPath();g.moveTo(x,y0);
    g.bezierCurveTo(x+w*.27,y0+dy*.75-22,x+w*.63,y0+dy*.36+16,x+w,y0+dy);
    g.setLineDash([34+i*4,112+i*8]);g.lineDashOffset=-t*(29+i*4)-i*52;
    stroke(g,c,2.4+(i%3)*.65,.52+.3*sin(t+i));
  }
  g.setLineDash([]);
}
function dots(g,x,y,w,h,t,c,n=15){
  for(let j=0;j<n;j++){
    const a=(t*.115+j*.163)%1;
    dot(g,x+w*a,y-h*a+18*sin(8*a+j*27),2+j%3,c,.78*sin(PI*a));
  }
}
function glimmer(g,items,t){
  items.forEach(([x,y,r],i)=>star(g,x,y,t*.41+i*.31,r));
}
function scan(g,x,y,w,h,q,col){
  const v=y+wave(q)*h;
  for(let j=0;j<6;j++) line(g,x,v+j*3,x+w,v+j*3,col,j===0?4:2,.94-j*.16);
}
function brackets(g,x,y,w,h,r,color=red){
  for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
    const u=x+a*w,v=y+b*h;
    line(g,u,v,u+(1-a*2)*r,v,color,5);line(g,u,v,u,v+(1-b*2)*r,color,5);
  }
}
function median(list){
  list.sort((a,b)=>a-b);const k=Math.floor(list.length/2);
  return list.length%2?list[k]:(list[k]+list[k-1])/2;
}
// A synthetic scatterplot, recomputed while the last observation moves.
function regression(g,t,s,p,record){
  const f=record.outlier ?? (s===0?0:s===1?ease(p*1.6):1-ease((p-.7)/.3));
  if(record.handle && record.outlier==null)record.handle.value=Math.round(f*100);
  const pts=[[115,321],[134,271],[165,293],[190,239],[214,266],[230,212],[257,222],[282,186],[305,215],[338,151],[372,169],[411,134],[477,88+237*f]];
  const N=pts.length,avg=j=>pts.reduce((sum,d)=>sum+d[j],0)/N,xm=avg(0),ym=avg(1);
  const m=pts.reduce((sum,[x,y])=>sum+(x-xm)*(y-ym),0)/pts.reduce((sum,[x])=>sum+(x-xm)**2,0);
  const slopes=[];
  pts.forEach(([x,y],i)=>pts.slice(i+1).forEach(([u,v])=>slopes.push((v-y)/(u-x))));
  const slope=median(slopes),offset=median(pts.map(([x,y])=>y-x*slope));
  line(g,81,68,81,355,ink,4);line(g,81,355,512,355,ink,4);
  for(let i=1;i<=6;i++)line(g,81,355-i*42,511,355-i*42,ink,1.8,.18);
  line(g,96,ym+m*(96-xm),503,ym+m*(503-xm),red,5);
  g.setLineDash([14,10]);line(g,96,offset+96*slope,503,offset+503*slope,ink,5);g.setLineDash([]);
  pts.slice(0,-1).forEach(([x,y])=>dot(g,x,y,7.5,ink));
  const [x,y]=pts.at(-1);signal(g,x,y,t*.55,red,26);dot(g,x,y,10,red);
}


// Coordinates are in the local 613 × 427 print, independent of screen size.
const paint={
  targeting(g,t,s,p){
    g.save();g.translate(148,125);g.rotate(-.21);
    const r=14+3*sin(t*2);
    if(s===0){
      for(let j=0;j<12;j++)dot(g,25+j%4*28,0+Math.floor(j/4)*26,5.8,j<=Math.floor(p*13)?red:ink);
    }else{
      for(let j=0;j<3;j++){
        const x=[48,83,66][j],y=4+j*26,w=[17,30,22][j]*(s===1?.65:1+.2*sin(t+j));
        line(g,x-w,y,x+w,y,ink,3.7);dot(g,x,y,5.6,red);
      }
    }
    g.restore();
    const [x,y]=[[392,110],[465,194],[533,135]][s];
    signal(g,x,y,t*.5,orange,38);circle(g,x,y,r,light,2.7,.78);
    star(g,302,380,.42*t,12);
  },
  fieldwork(g,t,s,p){
    for(let j=0;j<3;j++){
      const x=118+j*5,y=128+j*62;
      if(j===s)trace(g,[[x,y],[x+11,y+10],[x+33,y-21]],ease(p*3),red,6,1);
      const xx=352+j*80,top=[287,239,170][j];
      const height=350-top;
      for(let k=0;k<4;k++){
        const a=(t*.23+k*.22+j*.32)%1;
        line(g,xx+8,350-height*a,xx+54,350-height*a,cream,2.7,sin(a*PI)*(j===s ? .95 : .35));
      }
    }
    trace(g,[[269,299],[290,302],[321,292],[341,265],[375,247],[455,197],[534,139]],(t*.17)%1,ink,4.5,.2);
    signal(g,385+80*s,[277,228,159][s],t*.54,red,20);
  },
  experiment(g,t,s,p){
    for(let i=0;i<3;i++){
      const x=376,y=68+32*i,progress=clamp((p*3-i)*1.9);
      line(g,x,y,x+178*progress,y,red,5,s===0 ? .88 : .25);
    }
    for(let i=0;i<2;i++){
      const y=i?335:250,branch=[[376,294],[409,294],[430,287],[450,i?309:271],[477,y],[508,y]];
      trace(g,branch,(t*.38+i*.5)%1,ink,5,.41);
      if(s===i+1)signal(g,540,y,t*.45,ink,34);
    }
    star(g,49,184,t*.37,13);
  },
  'air-app'(g,t,s,p){
    currents(g,46,156,288,-116,t,5);dots(g,47,182,288,135,t,ink,23);
    if(s===1)for(let j=0;j<34;j++){
      const y=(t*161+j*39)%409,x=298+j*37%350-.24*y;
      line(g,x,y,x-5,y+19,cream,2.7,.75*sin(PI*p));
    }
    for(const [j,[x,y]] of [[404,102],[492,153],[456,266]].entries()){
      if(j===s || s===2)signal(g,x,y,t*.41+j*.31,orange,32);
    }
    currents(g,93,352,275,3,t*.55,4,light);
  },
  'arsenic-app'(g,t,s,p){
    const q=(t*.49)%1;
    dot(g,255,135+q*q*90,3+4*sin(PI*q),ink);
    g.beginPath();g.ellipse(253,229,6+16*q,2+3*q,0,0,tau);stroke(g,light,3,1-q);
    for(let i=0;i<9;i++){
      const u=(t*.28+i/9)%1;
      circle(g,251+10*sin(i*13+u*4),365-u*129,2+3*(i%2),s===1?red:light,2.4,sin(PI*u));
    }
    if(s===2)brackets(g,216,145,74,244,16,red);
    star(g,269,183,t*.42,11);currents(g,23,180,170,7,t*.65,3,cream);
  },
  sales(g,t,s,p){
    const bars=[[416,194],[458,172],[502,140],[544,106]];
    bars.forEach(([x,y],j)=>{
      const u=(t*.31+j*.13)%1;
      line(g,x,244,x,244-(244-y)*u,orange,18,.7*sin(u*PI));
    });
    trace(g,[[405,167],[437,150],[472,132],[503,105],[543,65]],(t*.27)%1,red,6,.28);
    glimmer(g,[[249,119,14],[304,146,12],[532,65,16]],t);
    if(s===2)signal(g,541,65,t*.6,red,22);
  },
  vocabulary(g,t,s,p){
    glimmer(g,[[127,77,15],[219,36,14],[523,141,16],[557,47,9],[61,104,13]],t);
    const paths=[[[236,228],[223,195],[200,167],[172,154],[126,167]],[[247,221],[245,180],[256,144],[296,111]],[[255,225],[268,179],[311,155],[388,148],[433,127],[471,85]]];
    trace(g,paths[s],(t*.3)%1,orange,4,.5);
    const y=217+14*s;
    trace(g,[[78,y],[113,y-8],[173,y-14],[209,y-10]],ease(p*1.7),red,4,1);
    dots(g,263,196,225,144,t,cream,12);
  },
  gov(g,t,s,p){
    const q=wave(t*.24);
    if(s===0) scan(g,134,130,115,174,t*.22,ink);
    trace(g,[[142,222],[176,267],[253,154]],(t*.29)%1,cream,5,.36);
    for(let j=0;j<6;j++){
      const x=369+36*j;
      line(g,x,335,x,335-90*wave(t*.19+j*.12),cream,3.7,.79);
    }
    if(s===2)signal(g,473,96,t*.45,red,32);
    star(g,181,269,t*.39,14+q*6);
  },
  bigm(g,t,s,p){
    for(let i=0;i<3;i++){
      const x=320-i*18,y=351+i*23;
      trace(g,[[x-17,y-2],[x-13,y+4],[x-1,y-5]],clamp(p*3),orange,4,1);
      line(g,x+8,y,x+8+66*ease((p*3-i)*1.5),y+2,cream,3.8,.87);
    }
    const x=499,y=102;
    circle(g,x,y,37+12*wave(t*.46),red,3,.65);
    if(s===2)trace(g,[[438,100],[475,100],[488,85],[499,119],[512,100],[557,100]],(t*.33)%1,ink,4,.46);
  },
  medivision(g,t,s,p){
    if(s===1)scan(g,36,76,196,236,t*.25,orange);
    for(let j=0;j<35;j++){
      const a=sin(j*.84-t*5),h=(5+57*Math.pow(sin(j*PI/34),2))*(.16+.77*Math.abs(a));
      line(g,226+5.6*j,202-h,226+5.6*j,202+h,s===1?cream:orange,3.4,.91);
    }
    for(let i=0;i<3;i++){
      const q=(t*.52+i/3)%1;
      g.beginPath();g.arc(500,148,69+58*q,3.33,4.22);stroke(g,cream,3,1-q);
    }
  },
  'mpox-lab'(g,t,s,p){
    const linePts=[[243,251],[273,246],[291,263],[309,229],[321,238],[337,214],[348,232],[367,211],[380,176],[396,203],[405,192],[420,209],[436,170],[450,185],[461,144],[473,159],[490,119],[507,166],[526,161]];
    const forecast=[[526,161],[546,168],[561,180],[584,199],[610,214]];
    trace(g,linePts,(t*.19)%1,red,6,.21);
    if(s!==0)trace(g,forecast,ease(p*1.6),ink,4,.28);
    if(s===2){g.setLineDash([8,8]);line(g,277,186,610,186,red,3,.75);g.setLineDash([]);signal(g,568,186,t*.52,red,22)}
    else signal(g,526,161,t*.5,red,22);
  },
  'diab-model'(g,t,s,p){
    const u=(t*.153)%1,x=214+357*u;
    const curve=v=>377-283*Math.exp(-(((v-396)/114)**2));
    const y=curve(x);line(g,x,378,x,y,orange,4);dot(g,x,y,7,light);
    g.beginPath();g.moveTo(217,379);
    for(let v=217;v<=577;v+=3)g.lineTo(v,curve(v));
    g.lineTo(577,379);g.clip();
    const width=[115,78,58][s]+9*sin(t);
    for(let j=-width;j<=width;j+=8)line(g,396+j,376,396+j,88,orange,3.6,.8);
  },
  'eye-study'(g,t,s,p){
    const x=327+sin(t*.7)*4,y=249+cos(t)*3;
    g.beginPath();g.arc(x,y,91,3.28,3.28+.54+wave(t*.22)*1.28);stroke(g,light,4,.82);
    scan(g,307,237,68,35,t*.31,red);
    for(let j=0;j<3;j++){
      const q=(t*.28+j*.34)%1;
      line(g,611-q*136,133+j*63+q*(67-j*43),594-q*136,140+j*63+q*(67-j*43),cream,4,.8*sin(PI*q));
    }
    if(s===2)star(g,354,204,t*.42,16);
  },
  'marriage-code'(g,t,s,p){
    const x=530+3*sin(t*.63),y=204;
    g.beginPath();g.ellipse(x,y,27,24,-.65,-1.8,-1.8+tau*ease((p+.02)*1.8));
    stroke(g,red,4.2,.9);
    for(let i=0;i<3;i++)line(g,443+i*25,277,443+i*25,277-(22+18*i)*ease(p*2),i===s?red:ink,10);
    for(let j=0;j<4;j++){
      const q=(t*.078+j*.23)%1;
      g.save();g.translate(285+j*30+12*sin(t+j),38+q*279);g.rotate(q*7+j);
      g.beginPath();g.ellipse(0,0,4,9,0,0,tau);g.fillStyle=ink;g.globalAlpha=sin(q*PI);g.fill();g.restore();
    }
  },
  'dengue-study'(g,t,s,p){
    for(let j=0;j<78;j++){
      const y=(j*153+t*(173+j%4*32))%445,x=(j*317+785-y*.39)%782;
      if(x>142 && x<440 && y>145 && y<291)continue;
      line(g,x,y,x-9,y+23,cream,2.7,.74);
    }
    glimmer(g,[[392,384,15],[542,305,11],[465,327,9],[314,360,10]],t);
    if(s===2)signal(g,380,233,t*.38,red,26);
  },
  'aqi-analysis'(g,t,s,p){
    currents(g,102,124,468,-74,t,5);dots(g,57,128,484,80,t,ink,21);
    currents(g,110,334,401,2,t*.7,6,light);
    if(s!==1)signal(g,139,164,t*.39,red,25);
    if(s!==0)signal(g,514,173,t*.39+.38,red,25);
  },
  robust:regression,
  emissions(g,t,s,p){
    for(const [j,[x,y]] of [[70,74],[154,110],[228,146]].entries()){
      dots(g,x,y,240,117,t+j*.5,ink,19);
      currents(g,x,y-14,296,-99,t+j,3);
    }
    currents(g,54,362,531,2,t*1.1,5,cream);
    if(s===1)for(let j=0;j<4;j++)star(g,225+60*j,281-j*16,t*.37+j*.16,11);
  },
  color(g,t,s,p){
    const w=201+30*wave(t*.3),h=w*.95;
    brackets(g,477-w/2,230-h/2,w,h,23,s===0?cream:orange);
    scan(g,395,148,162,151,t*.24,light);
    g.beginPath();g.ellipse(228,247,52,86,.01,t*.85,t*.85+1.45);stroke(g,light,5,.83);
    if(s===2)signal(g,480,226,t*.52,cream,18);
  },
  llm(g,t,s,p){
    for(let j=0;j<3;j++)dot(g,155+55*j,220,12*wave(t*.68-j*.16)+1,red);
    if(s!==0)for(let j=0;j<2;j++)line(g,369,121+49*j,369+117*ease(p*3-j),121+49*j,ink,6);
    trace(g,[[129,426],[196,402],[290,359],[380,338],[456,374],[518,301],[563,231]],(t*.13)%1,orange,5,.29);
    glimmer(g,[[52,393,14],[556,31,15],[35,224,11],[576,371,17]],t);
  },
  iris(g,t,s,p){
    const x=s===1?465:246,y=s===1?165:197;
    const a=wave(t*.23);
    for(let j=0;j<15;j++){
      const q=(t*.125+j*.184)%1;
      dot(g,x+76*sin(8*q+j*6.12)*q,y-152*q,2+j%3,red,sin(PI*q));
    }
    const top=s===1?63:37;
    line(g,x-8,top,x+8,top,red,3);line(g,x-8,y,x+8,y,red,3);
    g.setLineDash([6,7]);line(g,x,top,x,y,cream,3.8);g.setLineDash([]);
    dot(g,x,top+a*(y-top),6.5,orange);
    if(s===2)signal(g,458,167,t*.4,cream,23);
  },
  'breast-cancer'(g,t,s,p){
    const [x,y]=[[393,217],[484,115],[521,261]][s];
    circle(g,x,y,60+5*cos(t*2),ink,3.5,.9);
    brackets(g,x-48,y-42,96,84,14,cream);
    g.save();g.beginPath();g.arc(456,204,148,0,tau);g.clip();scan(g,293,56,330,287,t*.2,cream);g.restore();
    star(g,192,248,t*.53,13);
  },
  'image-classification'(g,t,s,p){
    const origins=[117,190,270],middle=[117,190,270],end=[158,235];
    for(let j=0;j<3;j++){
      const y=origins[j],my=middle[(j+s)%3],ey=end[(j+s)%2];
      trace(g,[[334,y],[383,y],[485,my],[575,ey]],(t*.32+j*.3)%1,orange,5,.34);
    }
    if(s===0)scan(g,57,70,255,267,t*.22,light);
    else signal(g,s===1?485:575,s===1?190:158,t*.57,red,28);
    glimmer(g,[[113,131,9],[171,288,12],[224,214,9]],t);
  },
  'cost-of-living'(g,t,s,p){
    const route=[[89,158],[110,119],[153,92],[213,89],[265,112],[303,164]];
    trace(g,route,(t*.18)%1,red,4.5,.47);
    if(s!==0)signal(g,213,89,t*.47,red,20);
    for(let j=0;j<6;j++)line(g,309,320+j*12,345,320+j*12,light,3,wave(t*.28-j*.14));
    glimmer(g,[[329,301,16],[389,329,12],[498,234,14]],t);
  },
  'front-end'(g,t,s,p){
    for(const [j,[x,y,r]] of [[229,209,68],[496,264,35]].entries()){
      for(let i=0;i<11;i++){
        const a=PI*(1.07+i*.086),d=r+7+6*sin(t*1.6+i*.5);
        line(g,x+r*cos(a),y+r*sin(a),x+d*cos(a),y+d*sin(a),red,2.9,s===j ? .93 : .53);
      }
    }
    currents(g,86,228,282,4,t,5,cream);currents(g,447,275,97,1,t,3,light);
    if(s===2)glimmer(g,[[427,95,14],[368,41,9],[545,133,12]],t);
  }
};


// One frame clock for the gallery and the open project. No time accrues
// offscreen, while a project is covered, or when the page is hidden.
const sheets=['field','tools','cities','models','notebook'];
const dialog=$('#detail'),gallery=$('#projectList'),more=$('#moreProjects'),motion=$('#projectMotion');
const media=matchMedia('(prefers-reduced-motion: reduce)');
const records=new Map(),projects=window.PROJECTS;
let playing=!media.matches,expanded=false,category='All',raf=0,previous=0,reader=null;
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function plate(id,inDialog=false){
  const [slot,description]=stories[id],sheet=sheets[Math.floor(slot/6)];
  const col=slot%3,row=Math.floor(slot%6/3);
  return '<span class="projectPlate'+(slot===24?' notebook':'')+'" data-plate="'+id+'" style="--col:'+col+';--row:'+row+'"'+
    (inDialog?' role="img" aria-label="'+escape(description)+'"':' aria-hidden="true"')+'>'+
    '<img src="assets/projects-'+sheet+'.webp" alt="" loading="'+(inDialog?'eager':'lazy')+'" decoding="async">'+
    '<canvas aria-hidden="true"></canvas></span>';
}
function isActive(r){return r.visible && (r.detail ? dialog.open : !dialog.open)}
function canPlay(r){return r.detail?r.playing:playing}
function needed(){return !document.hidden && [...records.values()].some(r=>isActive(r)&&(r.dirty||canPlay(r)))}
function request(){if(!raf && needed())raf=requestAnimationFrame(update)}
function refresh(r){r.dirty=true;request()}
function update(now){
  raf=0;
  if(!needed()){previous=0;return}
  if(previous && now-previous<30){request();return}
  const dt=previous?Math.min(80,now-previous)*.001:0;
  previous=now;
  for(const r of records.values()){
    if(!isActive(r)||(!r.dirty&&!canPlay(r)))continue;
    if(canPlay(r))r.time+=dt;
    r.dirty=false;
    const {canvas,g,id,time,period}=r;
    const scene=Math.floor(time/period)%3,position=(time/period)%1;
    if(r.detail){
      if(scene!==r.scene){
        r.scene=scene;
        r.steps.forEach((b,j)=>{
          b.setAttribute('aria-pressed',String(j===scene));
          r.notes[j].setAttribute('aria-hidden',String(j!==scene));
          b.style.setProperty('--progress',j<scene?1:0);
        });
      }
      r.steps[scene].style.setProperty('--progress',r.playing?position:1);
    }
    const sx=canvas.width/601,sy=canvas.height/417;
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);
    g.save();g.setTransform(sx,0,0,sy,-6*sx,-5*sy);
    g.lineCap='round';g.lineJoin='round';
    paint[id](g,time,scene,position,r);
    g.restore();
  }
  request();if(!raf)previous=0;
}
const view=new IntersectionObserver(entries=>{
  for(const e of entries){
    const r=records.get(e.target);if(!r)continue;
    r.visible=e.isIntersecting;
    if(r.visible)r.dirty=true;
    else if(!r.detail)r.canvas.width=r.canvas.height=1;
    if(r.visible)size(r);
  }
  request();
});
function size(r){
  const box=r.canvas.getBoundingClientRect(),scale=Math.min(devicePixelRatio||1,2);
  const width=Math.max(1,Math.round(box.width*scale)),height=Math.max(1,Math.round(box.height*scale));
  if(width!==r.canvas.width||height!==r.canvas.height){
    r.canvas.width=width;r.canvas.height=height;r.dirty=true;
  }
}
const resize=new ResizeObserver(entries=>{
  for(const e of entries){const r=records.get(e.target);if(r?.visible)size(r)}
  request();
});
function register(element,detail=false){
  const canvas=$('canvas',element),id=element.dataset.plate;
  const slot=stories[id][0];
  const r={element,canvas,id,g:canvas.getContext('2d'),detail,visible:false,dirty:true,
    period:detail?6.6:4.6+slot%5*.34,time:detail?0:1.7+(slot*2.29)%10};
  records.set(element,r);resize.observe(element);view.observe(element);
  return r;
}
function dispose(r){
  resize.unobserve(r.element);view.unobserve(r.element);records.delete(r.element);
}
function removeReader(){
  if(reader)dispose(reader);
  reader=null;
}
new MutationObserver(()=>{
  if(reader && (!reader.element.isConnected || !dialog.open))removeReader();
  previous=0;request();
}).observe(dialog,{attributeFilter:['open'],childList:true,subtree:true});
document.addEventListener('visibilitychange',()=>{previous=0;request()});
function updateGalleryControl(){
  $('.playScene',motion).classList.toggle('playing',playing);
  $('.motionLabel',motion).textContent=(playing?'Pause':'Play')+' illustrations';
  motion.setAttribute('aria-label',(playing?'Pause':'Play')+' project illustrations');
  request();
}
motion.addEventListener('click',()=>{playing=!playing;updateGalleryControl()});
function readerControl(r,on){
  if(on)r.outlier=null;
  r.playing=on;
  r.control.classList.toggle('playing',on);
  r.control.setAttribute('aria-label',(on?'Pause':'Play')+' project story');
  refresh(r);
}
media.addEventListener('change',()=>{
  playing=!media.matches;updateGalleryControl();
  if(reader)readerControl(reader,playing);
});
function card([id,title,kind,,tools,desc]){
  const print=stories[id]?plate(id):'';
  return '<article class="project">'+print+
    '<div class="projectTop"><span>'+escape(kind)+'</span><span class="projGo" aria-hidden="true">↗</span></div>'+
    '<h3><button type="button" data-project="'+id+'">'+escape(title)+'</button></h3>'+
    '<p>'+escape(desc)+'</p><span class="stack">'+escape(tools)+'</span></article>';
}
function render(){
  const matches=projects.filter(p=>category==='All'||p[2]===category);
  const limit=category==='All' && matches.length>6;
  const display=limit && !expanded ? matches.slice(0,6) : matches;
  for(const r of records.values())if(!r.detail)dispose(r);
  gallery.innerHTML=display.map(card).join('');
  for(const el of gallery.querySelectorAll('.projectPlate'))register(el);
  more.hidden=!limit;
  more.setAttribute('aria-expanded',String(expanded));
  more.textContent=expanded?'Show fewer':'Show all '+matches.length+' projects';
}
function filter(name){category=name;expanded=false;render()}
more.addEventListener('click',()=>{
  expanded=!expanded;render();
  const next=expanded?gallery.children[6]:gallery.children[0];
  if(next){
    $('h3 button',next).focus({preventScroll:true});
    (expanded?next:$('#projects')).scrollIntoView({block:'start',behavior:media.matches?'instant':'smooth'});
  }
});
function detail(id){
  removeReader();
  if(!stories[id])return;
  const body=$('#detailBody'),question=$('.question',body),description=question.nextElementSibling;
  const steps=stories[id][2];
  const spread=document.createElement('div');
  spread.className='projectSpread';
  spread.innerHTML='<figure class="projectStory">'+plate(id,true)+
    '<div class="artControls"><button class="playScene" type="button"><span></span></button>'+
    '<div class="artSteps" role="group" aria-label="Illustration steps">'+steps.map(([name])=>
      '<button type="button"><i aria-hidden="true"></i>'+escape(name)+'</button>').join('')+'</div></div>'+
    '<figcaption>'+steps.map(([,line],j)=>'<span aria-hidden="'+(j!==0)+'">'+escape(line)+'</span>').join('')+'</figcaption>'+
    '</figure><div class="projectText"></div>';
  question.before(spread);
  $('.projectText',spread).append(question,description);
  const r=reader=register($('.projectPlate',spread),true);
  r.control=$('.playScene',spread);
  r.steps=[...spread.querySelectorAll('.artSteps button')];
  r.notes=[...spread.querySelectorAll('figcaption span')];
  r.control.addEventListener('click',()=>readerControl(r,!r.playing));
  r.steps.forEach((b,j)=>b.addEventListener('click',()=>{
    r.outlier=null;r.time=(j+.66)*r.period;readerControl(r,false);
  }));
  if(id==='robust'){
    // A native vertical range places its handle directly over the plotted dot.
    const handle=document.createElement('input');
    handle.type='range';handle.className='outlierHandle';handle.min=0;handle.max=100;handle.value=0;
    handle.setAttribute('aria-label','Move the red point up or down');
    r.element.after(handle);r.handle=handle;
    handle.addEventListener('input',()=>{
      r.outlier=Number(handle.value)/100;readerControl(r,false);
    });
  }
  readerControl(r,playing);
}
updateGalleryControl();
window.ProjectPrints={filter,detail};
})();
