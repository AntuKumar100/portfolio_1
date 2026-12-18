'use strict';
(()=>{
const $=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>Array.from(root.querySelectorAll(s)),papers=window.RESEARCH,projects=window.PROJECTS,bd=window.DISTRICTS;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 moon:'<path d="M20 15a9 9 0 0 1-11-11A9 9 0 1 0 20 15Z"/>',
 doc:'<path d="M6 2h8l5 5v15H5V2ZM14 2v6h5M9 12h6m-6 4h6"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>',
 book:'<path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
 code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 1a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.49-.28-5.11-1.24-5.11-5.54 0-1.22.44-2.23 1.16-3.01-.12-.28-.5-1.43.11-2.97 0 0 .94-.3 3.08 1.15A10.7 10.7 0 0 1 12 6.36c.95 0 1.9.13 2.8.38 2.13-1.45 3.07-1.15 3.07-1.15.61 1.54.23 2.69.11 2.97a4.3 4.3 0 0 1 1.15 3.01c0 4.31-2.62 5.25-5.13 5.53.4.35.76 1.04.76 2.1v3.09c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 1Z"/>',
 linkedin:'<rect x="2" y="2" width="20" height="20" rx="3"/><path stroke-width="2.3" d="M7 10v7m4-7v7m0-4c0-4.6 6-4.5 6 0v4M7 6.8v.2"/>',
 orcid:'<circle cx="12" cy="12" r="10"/><path d="M8 10v7M8 7v.1M11.3 7.5h2a4.7 4.7 0 0 1 0 9.4h-2Z"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>',search:'<circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 5 5"/>',
 download:'<path d="M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
 map:'<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/>',chart:'<path d="M3 3v18h19M8 16v-5m5 5V5m5 11V8"/>',
 brain:'<path d="M12 6a4 4 0 0 0-8 0 5 5 0 0 0 0 9 4 4 0 0 0 8 3 4 4 0 0 0 8-3 5 5 0 0 0 0-9 4 4 0 0 0-8 0v12M4 6q4 0 4 4m12 5q-4 0-4-4m-8 3q0 3-4 2m16-9q-3 0-3 2"/>',
 waves:'<path d="M2 6q3-4 10 0t10 0M2 12q3-4 10 0t10 0M2 18q3-4 10 0t10 0"/>',
 droplet:'<path d="M12 2C8 8 4 11 4 15a8 8 0 0 0 16 0c0-4-4-7-8-13ZM8 15q0 3 3 3"/>',
 eye:'<path d="M1 12q11-16 22 0-11 16-22 0Z"/><circle cx="12" cy="12" r="3"/>',
 network:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 7-4 8m8-8 4 8M8 18h8"/>'
};
function icon(k){return '<span data-icon="'+k+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+(paths[k]||paths.chart)+'</svg></span>'}
all('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon).replace(/^<span[^>]*>|<\/span>$/g,'')});
const theme=$('#theme');function setTheme(light){document.documentElement.dataset.theme=light?'light':'dark';theme.innerHTML=icon(light?'moon':'sun');theme.setAttribute('aria-label','Switch to '+(light?'dark':'light')+' theme');dispatchEvent(new Event('themechange'));try{localStorage.setItem('akd-theme',light?'light':'dark')}catch{}}
try{setTheme(localStorage.getItem('akd-theme')==='light')}catch{}
theme.onclick=()=>setTheme(document.documentElement.dataset.theme!=='light');
function nav(open){$('#menu').classList.toggle('open',open);$('#hamb').innerHTML=icon(open?'close':'menu');$('#hamb').setAttribute('aria-expanded',open);$('#hamb').setAttribute('aria-label',(open?'Close':'Open')+' navigation')}
$('#hamb').onclick=()=>nav(!$('#menu').classList.contains('open'));$('#menu').onclick=()=>nav(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
const navs=all('#menu a');function navState(){let el=navs.filter(a=>$(a.hash).getBoundingClientRect().top<=140).pop()||navs[0];if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)el=navs.at(-1);navs.forEach(a=>a.classList.toggle('active',a===el))}
addEventListener('scroll',navState,{passive:true});navState();
const tag=s=>'<span class="tag '+(s==='Under review'?'review':s.toLowerCase())+'">'+s+'</span>';
const pal=['#a0efd3','#38c6b7','#358bd0','#5857c4','#8749ab'];
function paint(v){let k=Math.min(3.999,Math.max(0,v/25)),i=Math.floor(k);return 'color-mix(in srgb,'+pal[i]+' '+(100*(1-k+i))+'%,'+pal[i+1]+')'}
function featureArt(id){
 let g='',bg=id==='air'?'#0d2a34':id==='arsenic'?'#0c203c':'#1b153b';
 if(id==='air'){for(let j=0;j<38;j++){let p='';for(let i=-10;i<=415;i+=5)p+=(i===-10?'M':'L')+i+' '+(j*7+10*Math.cos(j*.29+i*.018)+7*Math.sin(i*.058+j*.16));g+='<path d="'+p+'" stroke="#67dfc8" opacity=".14" stroke-width=".7" fill="none"/>'}
 g+='<g transform="translate(124 11) scale(.335)">'+bd.data.map(d=>'<path d="'+d[1]+'" fill="'+paint(d[5][0]*1.1-13)+'" stroke="#0c3546" stroke-width="1.7"/>').join('')+'</g>';const p=bd.data.find(d=>d[0]==='Dhaka')[2];g+='<circle cx="'+(124+p[0]*.335)+'" cy="'+(11+p[1]*.335)+'" r="4.5" fill="#ffca82" stroke="#103b4a" stroke-width="2"/>'
 }else if(id==='arsenic'){
 for(let i=0;i<10;i++)g+='<path d="M40 '+(23+i*21)+'H360" stroke="#6493c2" opacity=".15" stroke-dasharray="3 4"/>';
 for(let i=0;i<5;i++){let x=53+i*74;g+='<path d="M'+x+' 20v192" stroke="#6493c2" opacity=".15"/>'}
 for(const [j,list] of [[.848,.830,.659,.584,.578],[.666,.672,.613,.635,.583]].entries()){
 let c=j?'#60eed1':'#83afff',pts=list.map((v,i)=>[53+i*74,201-(v-.5)*455]);g+='<path d="M'+pts.map(p=>p.join(' ')).join(' L')+'" stroke="'+c+'" stroke-width="2.5" stroke-linecap="round" fill="none"/>';
 for(const [x,y] of pts)g+='<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+c+'" opacity=".1"/><circle cx="'+x+'" cy="'+y+'" r="4.7" fill="'+c+'" stroke="#102442" stroke-width="1.5"/>'}
 }else{
 for(let i=0;i<70;i++){let t=i/70;g+='<path d="M-5 '+(30+182*t)+' C 85 '+(244-95*t)+' 128 '+(-78+248*t)+' 200 118 S 320 '+(247-250*t)+' 411 '+(35+181*t)+'" fill="none" stroke="hsl('+(194+83*t)+' 94% 75%)" opacity=".47" stroke-width=".85"/>'}
 for(let i=0;i<11;i++){let y=24+i*19;g+='<circle cx="200" cy="'+y+'" r="'+(i===5?6:2)+'" fill="#e1caff" opacity="'+(1-Math.abs(i-5)*.14)+'"/>'}
 }
 return '<div class="art" style="background:'+bg+'"><svg viewBox="0 0 400 238" aria-hidden="true" preserveAspectRatio="xMidYMid slice">'+g+'</svg></div>'
}
const featured=[['air','Air pollution, district by district','Explore a map of Bangladesh and compare seasonal PM₂.₅ estimates across 64 districts.','Explore the map'],['arsenic','When location misleads','Change the test set and see why screening accuracy drops in unfamiliar districts.','Try the comparison'],['explanations','The words behind a prediction','Read two explanations of the same AI prediction and decide which one helps you act.','Compare explanations']];
$('#featured').innerHTML=featured.map(([id,title,summary,go])=>'<button class="feature" data-paper="'+id+'">'+featureArt(id)+'<div class="featureBody"><span class="kicker">'+papers.find(p=>p.id===id).topic+'</span><h3>'+title+'</h3><p>'+summary+'</p><span class="textLink">'+icon(id==='air'?'map':id==='arsenic'?'chart':'brain')+go+'</span></div></button>').join('');
let status='All',category='All',cap=8,projectCap=6;const statuses=['All','Published','Under review','Ongoing','Conference'];
const counts=statuses.map(s=>papers.filter(p=>s==='All'||p.status===s).length);
$('#pubCount').textContent=counts[1];$('#revCount').textContent=counts[2];$('#projectCount').textContent=projects.length;
function tabs(target,list,value,choose,nums){const el=$(target);el.innerHTML=list.map((v,i)=>'<button type="button" aria-pressed="'+(v===value)+'">'+v+(nums?'<sup>'+nums[i]+'</sup>':'')+'</button>').join('');all('button',el).forEach((b,i)=>b.onclick=()=>{all('button',el).forEach(c=>c.setAttribute('aria-pressed',c===b));choose(list[i])})}
$('#topic').innerHTML+=[...new Set(papers.map(p=>p.topic))].sort().map(t=>'<option>'+t+'</option>').join('');
function filterPapers(){let q=$('#search').value.trim().toLowerCase().replaceAll('₂','2').replaceAll('₅','5'),topic=$('#topic').value;
 const filtered=papers.filter(p=>(status==='All'||p.status===status)&&(!topic||p.topic===topic)&&[p.title,p.topic,p.short,p.method,p.venue,p.year,p.authors,p.summary,p.doi].join(' ').toLowerCase().replaceAll('₂','2').replaceAll('₅','5').includes(q));
 $('#total').textContent=filtered.length+' '+(filtered.length===1?'study':'studies');
 $('#paperList').innerHTML=filtered.slice(0,cap).map(p=>'<button data-paper="'+p.id+'" class="paper"><span class="pMeta">'+tag(p.status)+'</span><span class="pBody"><span class="pTitle">'+esc(p.title)+'</span><span class="pSub">'+esc([p.venue||p.topic,p.year||p.method].join(' · '))+'</span></span><span class="plus" aria-hidden="true">+</span></button>').join('')||'<div class="empty">No matching studies. <button class="btn compact outline" id="clear">Clear filters</button></div>';
 $('#more').hidden=filtered.length<=8;$('#more').textContent=cap>=filtered.length?'Show fewer':'Show all '+filtered.length+' studies';if($('#clear'))$('#clear').onclick=()=>selectStatus('All')
}
function selectStatus(v){status=v;cap=8;$('#topic').value='';$('#search').value='';all('#paperTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',statuses[i]===v));filterPapers()}
tabs('#paperTabs',statuses,status,selectStatus,counts);$('#search').oninput=$('#topic').onchange=()=>{cap=8;filterPapers()};$('#more').onclick=()=>{cap=cap===8?papers.length:8;filterPapers();if(cap===8)$('#library').scrollIntoView()};filterPapers();
function drawProjects(){let shown=projects.filter(p=>category==='All'||p[2]===category);$('#projectList').innerHTML=shown.slice(0,projectCap).map(p=>'<button class="project" data-project="'+p[0]+'"><span class="projectTop">'+icon(p[3])+'<span class="kicker">'+esc(p[2])+'</span></span><h3>'+esc(p[1])+'</h3><p>'+esc(p[5])+'</p><span class="stack">'+esc(p[4])+'</span></button>').join('');
 $('#moreProjects').hidden=shown.length<=6;$('#moreProjects').textContent=projectCap===6?'Show all '+shown.length+' projects':'Show fewer'}
tabs('#projectTabs',['All',...new Set(projects.map(p=>p[2]))],category,v=>{category=v;projectCap=6;drawProjects()});$('#moreProjects').onclick=()=>{projectCap=projectCap===6?projects.length:6;drawProjects();if(projectCap===6)$('#projects').scrollIntoView()};drawProjects();
function positions(list){return list.map(([date,role,org,desc])=>'<div class="position"><small>'+date+'</small><h4>'+role+'</h4><div class="org">'+org+'</div><p>'+desc+'</p></div>').join('')}
$('#jobs').innerHTML=positions(window.JOBS);$('#degrees').innerHTML=positions([['2024 – 2025','M.Sc. in Statistics and Data Science','Jahangirnagar University, Bangladesh',''],['2019 – 2024','B.Sc. (Honours) in Statistics and Data Science','Jahangirnagar University, Bangladesh','']]);
$('#skills').innerHTML=[['Statistical modeling','Bayesian inference, MCMC, Stan, multilevel models, survey weights, survival analysis, SEM and forecasting'],['Machine learning','XGBoost, LightGBM, CatBoost, random forests, neural networks, SHAP, LIME and counterfactual explanations'],['Programming & visualization','Python, R, SQL, Stata, JavaScript, Git, Streamlit, Plotly, Power BI, QGIS and LaTeX'],['Data collection & quality','SurveyCTO, KoboToolbox, SPSS, SmartPLS, field monitoring and automated checks']].map(([a,b])=>'<div><b>'+a+'</b>'+b+'</div>').join('');
$('#achievements').innerHTML=window.ACHIEVEMENTS.map(([title,list],i)=>'<details '+(i===0?'open':'')+'><summary>'+esc(title)+'</summary><ul>'+list.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details>').join('');
const dialog=$('#detail'),body=$('#detailBody');let before=null;
const external=(url,name,ico='')=>'<a class="btn compact outline" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+(ico?icon(ico):'')+esc(name)+'</a>';
function copyButton(id,text){return '<button class="btn compact outline" id="'+id+'">'+icon('copy')+text+'</button>'}
async function copy(el,str){const old=el.innerHTML;try{await navigator.clipboard.writeText(str);el.textContent='Copied';setTimeout(()=>el.innerHTML=old,1400)}catch{const range=document.createElement('textarea');range.value=str;range.setAttribute('aria-label','Select and copy');el.after(range);range.focus();range.select();range.onblur=()=>range.remove()}}
$('#copyMail').onclick=e=>copy(e.currentTarget,$('#email').textContent);
function barChart(rows,note='',unit='',hi,interval=false){
 const max=hi||Math.max(...rows.map(r=>r[1]))*1.08;
 return '<div class="bars">'+rows.map(([name,val,lo,up],i)=>'<button type="button" class="barSelect" aria-pressed="false" data-val="'+val+'" data-metric="'+esc(name)+'" data-unit="'+esc(unit)+'" data-range="'+(interval?lo+'–'+up:'')+'"><span class="rowLabel"><span>'+esc(name)+'</span><b>'+val.toLocaleString('en-US',{maximumFractionDigits:4})+unit+(interval?' ('+lo+'–'+up+')':'')+'</b></span><span class="track '+(interval?'interval':'')+'"><i class="'+(i%2?'altBar':'')+'" style="animation-delay:'+i*55+'ms;left:'+(interval?lo/max*100:0)+'%;width:'+((interval?up-lo:val)/max*100)+'%"></i>'+(interval?'<em style="left:'+val/max*100+'%"></em>':'')+'</span></button>').join('')+'</div><div class="chartHelp" aria-live="polite">'+(interval?'Select an estimate to read its interval.':'Select a bar to compare its value with the others.')+'</div>'+(note?'<p class="note">'+esc(note)+'</p>':'')
}
body.addEventListener('click',e=>{
 const b=e.target.closest('.barSelect');if(!b)return;
 const group=b.closest('.bars'),others=all('.barSelect',group),result=group.nextElementSibling,active=b.getAttribute('aria-pressed')==='true';
 others.forEach(x=>x.setAttribute('aria-pressed',x===b&&!active));
 group.classList.toggle('selected',!active);
 if(active){result.textContent='Select a bar to inspect its value.';return}
 const d=b.dataset;const sorted=others.slice().sort((x,y)=>Math.abs(+x.dataset.val-d.val)-Math.abs(+y.dataset.val-d.val)).filter(x=>x!==b);
 const alt=sorted[0].dataset,delta=+d.val-alt.val;
 const fmt=n=>(+n).toLocaleString('en-US',{maximumFractionDigits:4});
 result.textContent=d.range?d.metric+' · Odds ratio '+d.val+' with a 95% credible interval of '+d.range+'.':d.metric+' · '+fmt(d.val)+d.unit+' · '+(delta===0?'Equal to ':fmt(Math.abs(delta))+(d.unit==='%'?' percentage points':d.unit)+(delta>0?' above ':' below '))+alt.metric;
 if(group.closest('#figure')?.querySelector('h4')?.textContent==='Random forest performance'){
 result.textContent=[ 'AUC measures how well the model ranks the two groups. The reported cross-validation estimate is 0.789.', 'Accuracy is the share of correctly classified patients. Here that share is 72.9%.', 'The F1 score combines precision and recall into one measure. The reported value is 0.735.' ][others.indexOf(b)]
 }
});
function switcher(options,render){const buttons=$('.modes',body);buttons.innerHTML=options.map(s=>'<button>'+esc(s)+'</button>').join('');const bs=all('button',buttons);function paintChoice(i){bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));render(i)}bs.forEach((b,i)=>b.onclick=()=>paintChoice(i));paintChoice(0)}
function mountVisual(p){let v=p.visual,host=$('#figure');host.innerHTML='<h4>'+esc(v.label)+'</h4><div class="modes" hidden></div><div class="plot" aria-live="polite"></div>';const out=$('.plot',host),mode=$('.modes',host);mode.hidden=!['map','xai','forecast','arsenic'].includes(v.kind);
 if(v.kind==='map'){
 out.innerHTML='<div class="geoLayout"><div><svg viewBox="-8 -8 '+(bd.w+16)+' 660" aria-label="Bangladesh district map">'+bd.data.map((d,i)=>'<path data-idx="'+i+'" d="'+d[1]+'" fill-rule="evenodd"><title></title></path>').join('')+'</svg><div class="legend">0 <i></i> 100 µg/m³</div></div><div><div class="selectRow"><label for="district">District</label><select id="district">'+bd.data.map((d,i)=>'<option value="'+i+'" '+(d[0]==='Dhaka'?'selected':'')+'>'+esc(d[0])+'</option>').join('')+'</select></div><div class="readout"></div><p class="note">Fitted mean · 2023–2025<br>Boundaries · BBS / OCHA, 2020</p></div></div>';
 const select=$('#district'),shapes=all('path',out);let season=3;
 function map(){const i=Number(select.value),r=bd.data[i][season];shapes.forEach((m,k)=>{const d=bd.data[k];m.style.fill=paint(d[season][0]);m.classList.toggle('picked',i===k);$('title',m).textContent=d[0]+' · '+d[season][0]+' µg/m³'});$('svg',out).append(shapes[i]);$('.readout',out).innerHTML='<strong>'+r[0].toFixed(1)+'</strong> µg/m³<small>95% credible interval<br>'+r[1].toFixed(1)+' – '+r[2].toFixed(1)+' µg/m³</small>'}
 shapes.forEach((m,i)=>m.onclick=()=>{select.value=i;map()});select.onchange=map;switcher(['Winter','Monsoon','All seasons'],k=>{season=k+3;map()});
 }else if(v.kind==='arsenic'){
 const rows=[['Random household',.666,.848],['Survey cluster',.672,.830],['Field measurer',.613,.659],['District / domain',.635,.584],['Division',.583,.578]];
 switcher(['With geography','Without geography'],i=>{out.innerHTML=barChart(rows.map(d=>[d[0],d[i?1:2]]),i?'Removing geography narrows the gap between a random test and an unseen district.':'AUC falls from 0.848 to 0.584 when entire districts are held out. Higher AUC means better ranking.',' AUC',1)})
 }else if(v.kind==='xai'){
 switcher(['Attribution','Counterfactual'],i=>{out.innerHTML='<div class="example mChange"><b>Illustrative student profile</b><p>'+(i?'“If the reported workload were lower, the model would assign a lower stress score.”':'“The reported workload contributed to a higher predicted stress score.”')+'</p></div><p class="note">'+(i?'This form describes a hypothetical change in the model’s output. It makes no promise about a person’s health.':'This form identifies a feature that contributed to the score. The fictional example illustrates the format of the experiment.')+'</p><h4 style="margin-top:20px">When the top reason could not change</h4>'+barChart([['Attribution',9.2],['Counterfactual',.6]],'Drop in identifying the model-favored action when its strongest reason was fixed. Smaller drops indicate less difficulty.',' pp',10)})
 }else if(v.kind==='forecast'){switcher(['Model weights','RMSE','MAE'],i=>{out.innerHTML=barChart(v.rows.slice(0,i?4:3).map(d=>[d[0],d[i+1]]),['The three shares add to 100% of the ensemble forecast.','Root mean square error gives more weight to large misses. Lower is better.','Mean absolute error measures a typical miss in case counts. Lower is better.'][i],i?' cases':'%',i?undefined:100)})}
 else if(v.kind==='steps'){
 out.innerHTML='<div class="stepGraph">'+v.steps.map(([k],i)=>'<button><span class="node">'+icon(['list','network','chart'][i])+'</span>'+esc(k)+'</button>').join('')+'</div><div class="stepText"></div>';const bs=all('button',out);bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((m,k)=>m.setAttribute('aria-pressed',k===i));$('.stepText',out).innerHTML='<p class="mChange">'+esc(v.steps[i][1])+'</p>'});bs[0].click()
 }else{out.innerHTML=barChart(v.rows,v.note,v.unit||'',v.kind==='interval'?4.2:v.hi,v.kind==='interval')}
}
function showPaper(p){
 $('#detailLabel').textContent=p.status+' / '+p.topic;
 const authors=p.authors?.join(' · '),line=[p.venue,p.year,p.method].filter(Boolean).join(' · ');
 body.innerHTML='<h2 id="detailTitle">'+esc(p.title)+'</h2>'+(authors?'<div class="byline">'+esc(authors)+'</div>':'')+'<div class="byline">'+esc(line)+'</div><h3 class="question">'+esc(p.question)+'</h3><p>'+esc(p.summary)+'</p><div class="viz" id="figure"></div><h3 class="question">'+(p.status==='Ongoing'?'Next step':'Interpretation')+'</h3><p>'+esc(p.insight)+'</p>'+(p.status==='Under review'?'<p class="nonfinal">Submitted manuscript · Findings are provisional and may change during review.</p>':'')+'<div class="copyTools">'+(p.doi?external('https://doi.org/'+p.doi,'Read paper','book')+copyButton('cite','Copy citation'):'')+(p.code?external(p.code,'Code','github'):'')+(p.demo?external(p.demo,'App','chart'):'')+copyButton('share','Copy link')+'</div>';
 mountVisual(p);if(p.doi)$('#cite').onclick=e=>copy(e.currentTarget,p.authors.join(', ')+' ('+p.year+'). '+p.title+'. '+p.venue+'. https://doi.org/'+p.doi)
}
function showProject(p){
 $('#detailLabel').textContent=p[2]+' / Project';
 const repos=p[7],url='https://github.com/AntuKumar100/';
 body.innerHTML='<h2 id="detailTitle">'+esc(p[1])+'</h2><div class="byline">'+esc(p[4])+'</div><h3 class="question">'+esc(p[5])+'</h3><p>'+esc(p[6])+'</p>'+(p[0]==='fieldwork'?'<div class="viz"><h4>Test a survey check</h4><div class="modes"></div><div class="plot" aria-live="polite"></div></div>':'')+'<div class="copyTools">'+(p[8]?external(p[8],'Open app','chart'):'')+(p[9]?'<button class="btn bright compact" data-paper="'+p[9]+'">Explore study</button>':'')+(repos.length===1?external(url+repos[0],'View code','github'):'')+copyButton('share','Copy link')+'</div>'+(repos.length>1?'<h3 class="question">Repositories</h3><div class="projActions">'+repos.map(r=>'<a target="_blank" rel="noopener" href="'+url+r+'">'+esc(r)+'</a>').join('')+'</div>':'');
 if(p[0]==='fieldwork')switcher(['Original record','Corrected record'],i=>{$('.plot',body).innerHTML='<p class="example">Household members · 4<br>Interviews completed · '+(i?'3':'6')+'<br><b>'+(i?'Pass · Within the household count':'Flag · More interviews than members')+'</b></p><p class="note">Synthetic example. A flag prompts verification with the field team before any correction.</p>'})
}
function route(){
 const hash=location.hash.slice(1);const [type,id]=hash.split('/');const p=type==='paper'?papers.find(p=>p.id===id):type==='project'?projects.find(p=>p[0]===id):null;
 if(p){if(!dialog.open){before=document.activeElement;dialog.showModal()}if(type==='paper')showPaper(p);else showProject(p);dialog.scrollTop=history.state?.modalY||0;$('#close').focus({preventScroll:true});$('#share').onclick=e=>copy(e.currentTarget,location.href);document.title=(p.short||p[1])+' · Amartay Kumar Dhar';return}
 const closing=dialog.open;
 if(closing){dialog.close();before?.focus?.({preventScroll:true})}
 document.title='Amartay Kumar Dhar — Statistics & Data Science';
 if(closing&&Number.isFinite(history.state?.returnY)){window.scrollTo({top:history.state.returnY,behavior:'instant'});return}
 if(['published','review','ongoing','conference'].includes(hash)){selectStatus(({published:'Published',review:'Under review',ongoing:'Ongoing',conference:'Conference'})[hash]);$('#library').scrollIntoView()}
 else if(hash&&document.getElementById(hash))document.getElementById(hash).scrollIntoView()
}
function openDetail(hash){
 const prev={...history.state,returnY:window.scrollY,modalY:dialog.open?dialog.scrollTop:0};
 history.replaceState(prev,'',location.href);history.pushState({akd:true},'',hash);route()
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-paper],[data-project]');if(el){openDetail(el.dataset.paper?'#paper/'+el.dataset.paper:'#project/'+el.dataset.project);return}const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash)route()});
function dismiss(){if(history.state?.akd){history.back()}else{history.replaceState(null,'',location.pathname+location.search+(location.hash.startsWith('#project/')?'#projects':'#library'));route()}}
dialog.oncancel=e=>{e.preventDefault();dismiss()};dialog.onclick=e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()};$('#close').onclick=dismiss;
addEventListener('hashchange',route);route();
})();
