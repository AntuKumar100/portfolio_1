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
const theme=$('#theme');function setTheme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light';theme.innerHTML=icon(dark?'sun':'moon');
 $('meta[name="theme-color"]').content=dark?'#102138':'#fbf6e9';
 theme.setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' theme');
 try{localStorage.setItem('dhar-ink',dark?'dark':'light')}catch{}
}
try{setTheme(localStorage.getItem('dhar-ink')==='dark')}catch{setTheme(false)}
theme.onclick=()=>setTheme(document.documentElement.dataset.theme!=='dark');
function nav(open){$('#menu').classList.toggle('open',open);$('#hamb').innerHTML=icon(open?'close':'menu');$('#hamb').setAttribute('aria-expanded',open);$('#hamb').setAttribute('aria-label',(open?'Close':'Open')+' navigation')}
$('#hamb').onclick=()=>nav(!$('#menu').classList.contains('open'));$('#menu').onclick=()=>nav(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
const navs=all('#menu a');function navState(){let el=navs.filter(a=>$(a.hash).getBoundingClientRect().top<=140).pop();if(el?.hash==='#mics'&&$('#library').getBoundingClientRect().top<=140)el=navs[0];if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)el=navs.at(-1);navs.forEach(a=>a.classList.toggle('active',a===el))}
addEventListener('scroll',navState,{passive:true});addEventListener('resize',navState);navState();
const tag=s=>'<span class="tag '+(s==='Under review'?'review':s.toLowerCase())+'">'+s+'</span>';
const pal=['#e3dcba','#85b0b8','#316b92','#1a385c','#0a1936'];
function paint(v){let k=Math.min(3.999,Math.max(0,v/25)),i=Math.floor(k);return 'color-mix(in srgb,'+pal[i]+' '+(100*(1-k+i))+'%,'+pal[i+1]+')'}
// Place a thin, non-interactive line above the selected district on both maps.
// The district beneath it keeps its measured color, title and click target.
function markDistrict(district){
 const svg=district.ownerSVGElement;
 let edge=svg.querySelector('.districtEdge');
 if(!edge){
  edge=document.createElementNS('http://www.w3.org/2000/svg','path');
  edge.setAttribute('class','districtEdge');
  edge.setAttribute('aria-hidden','true');
 }
 edge.setAttribute('d',district.getAttribute('d'));
 svg.append(district,edge);
}
// The opening woodcut and the topic filter share one list of studies.
const outbreakStudies=new Map([
 ['covid-19','COVID-19 in Bangladesh'],
 ['mpox-global','Mpox across six continents'],
 ['mpox-north-america','Mpox in North America'],
 ['dengue','Dengue in Bangladesh']
]);
$('#diseaseStudies').innerHTML=[...outbreakStudies].map(([id,label])=>{
 const p=papers.find(study=>study.id===id);
 return '<button type="button" data-paper="'+p.id+'"><span>'+label+'</span><small>'+esc(p.status)+'</small><span aria-hidden="true">↗</span></button>';
}).join('');
const stories=[
 ['air','Air quality','Where does the monsoon clear the air?','Explore a Bayesian spatio-temporal model of air pollution across 64 districts, one season at a time.'],
 ['postnatal-care','Maternal health','Who gets care after giving birth?','See how I used machine learning and SHAP to study gaps in postnatal care in Bangladesh.'],
 ['explanations','Explainable AI','What makes a prediction useful?','Compare two explanations of the same prediction and see how 100 people responded across 2,000 decisions.']
];
$('#featured').innerHTML=stories.map(([id,topic,title,summary],i)=>'<button class="feature" data-paper="'+id+'"><div class="print print'+i+'"><div></div></div><span class="caption"><span>'+topic+'</span><span>0'+(i+2)+'</span></span><h3>'+title+' <span>↗</span></h3><p>'+summary+'</p></button>').join('');

$('#studyCount').textContent=papers.length;
// Each section uses the same aggregate data in the atlas and in its study window.
const chapters=[
 ['antenatal-travel','Antenatal care','What counts as care?','Of 3,980 women who reported at least four visits, 369 still missed a basic service. See how blood pressure checks and sample collection varied with the number of visits.'],
 ['metals','Pregnancy','What changes from coast to city?','We looked at four blood metals in 1,932 pregnant women. Select a metal to compare the estimates across five regions.'],
 ['lead','Water & lead','Two hazards, two maps','Where water arsenic was most common, was maternal blood lead highest too? Switch measures to compare the same groups of districts.'],
 ['arsenic','Arsenic','Can a model travel?','Using 6,042 households, I tested what happens when an arsenic screening model encounters a new place. Let the model see the location, then take that information away.'],
 ['hazards','Climate','Who asks the question?','A family’s account of a flood becomes a point in a survey. What else shapes that point? Follow the answer from a household to its place in an analysis.']
];
const studyViews=new Map();
const chapterButtons=$('#micsTabs');
chapterButtons.innerHTML=chapters.map(([id,label],i)=>'<button type="button" aria-controls="spread"><span>0'+(i+1)+'</span> '+label+'</button>').join('');
function chapter(k){
 const [id,label,heading,story]=chapters[k],p=papers.find(d=>d.id===id);
 all('button',chapterButtons).forEach((el,i)=>el.setAttribute('aria-pressed',i===k));
 $('#spread').innerHTML='<div class="editorial"><div class="folio">'+tag(p.status)+'</div><h3>'+heading+'</h3><p>'+story+'</p><button class="under" data-paper="'+id+'">Read the study <span aria-hidden="true">↗</span></button></div><div class="plate"><h4>'+esc(p.visual.label)+'</h4><div class="atlas"></div></div>';
 studyFigure($('.atlas',$('#spread')),p)
}
all('button',chapterButtons).forEach((b,i)=>b.onclick=()=>{
 chapter(i);
 if(chapterButtons.getBoundingClientRect().top>innerHeight*.25)chapterButtons.scrollIntoView({block:'start'})
});
function studyFigure(el,p){
 const kind=p.visual.kind;
 const view=studyViews.get(p.id)||{mode:0};studyViews.set(p.id,view);
 el.innerHTML='<div class="choices"></div><div class="reading" aria-live="polite"></div>';
 const controls=$('.choices',el),out=$('.reading',el);
 function choices(names,fn){
   controls.innerHTML=names.map(s=>'<button type="button">'+s+'</button>').join('');
   const buttons=all('button',controls);
   function set(k){view.mode=k;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));fn(k)}
   buttons.forEach((b,i)=>b.onclick=()=>set(i));set(view.mode)
 }
 function plum(rows,max,unit,precision=1){
  return '<div class="lollis">'+rows.map(([label,value],i)=>'<div class="lolli"><span>'+label+'</span><div><i style="width:'+Math.min(100,value/max*100)+'%;animation-delay:'+i*39+'ms"></i></div><b>'+value.toFixed(precision)+unit+'</b></div>').join('')+'</div>'
 }
 const note=s=>'<p class="cap">'+s+'</p>';
 if(kind==='anc'){
  // Table 2, survey-weighted percentages. Counts are unweighted.
  const a=[[4790,90,79.3,78.6,27.2,1281],[3464,97.6,94.3,94.3,9.2,341],[516,98.6,96.6,96.7,5.1,28],[3980,97.7,94.6,94.6,8.7,369]];
  choices(['4+ visits','1–3 visits','4–7 visits','8+ visits','Travel time'],k=>{
    if(k===4){out.innerHTML=plum([['10 minutes',44.15],['20 minutes',41.26]],50,'%',2)+note('Adjusted probability of four or more visits. The difference was −2.89 percentage points (95% credible interval −4.37 to −1.33). The estimate was sensitive to the model used. Travel times are estimates from 2019.');return}
    const [n,bp,u,b,miss,count]=a[[3,0,1,2][k]];
    out.innerHTML='<div class="resultline"><strong>'+miss+'%</strong><span>missed at least one service<br><small>'+count.toLocaleString('en-US')+' of '+n.toLocaleString('en-US')+' women</small></span></div>'+plum([['Blood pressure',bp],['Urine sample',u],['Blood sample',b]],100,'%')+note('Each line shows the share receiving that service. Percentages use survey weights. Counts are unweighted. The 4+ group combines 4–7 and 8+ visits.')
  })
 }else if(kind==='metals'){
  // Geometric means and 95% confidence intervals, revised manuscript, Table 2.
  const regions=['Inland plains','Dhaka metro','Coastal zone','Haor basin','Hill Tracts'];
  const m=[[[1.91,1.82,2],[4.65,4.05,5.34],[1.86,1.76,1.96],[2.08,1.92,2.25],[1.79,1.48,2.17]],[[2.09,1.98,2.21],[1.67,1.44,1.94],[2.15,2.01,2.30],[2.43,2.17,2.73],[2.31,2.03,2.63]],[[.61,.58,.64],[.87,.75,1.02],[.55,.52,.58],[.83,.76,.90],[.76,.64,.91]],[[1.27,1.21,1.35],[1.10,.96,1.25],[1.60,1.52,1.69],[2.18,2.02,2.35],[2.25,1.84,2.74]]];
  choices(['Lead','Arsenic','Cadmium','Mercury'],k=>{
    const upper=[5.6,3,1.1,3][k],unit=k?'µg/L':'µg/dL';
    out.innerHTML='<div class="intervalRows">'+m[k].map(([v,l,h],i)=>'<button class="lolli" type="button"><span>'+regions[i]+'</span><div><u style="left:'+l/upper*100+'%;width:'+(h-l)/upper*100+'%"></u><em style="left:'+v/upper*100+'%"></em></div><b>'+v.toFixed(2)+'</b></button>').join('')+'</div><div class="ciText"></div>'+note('Survey-weighted geometric means in '+unit+'. Select a region to read its 95% confidence interval.'+(k?' These estimates are provisional. The survey report withheld them over concerns about laboratory detection and precision.':' The Dhaka metro group includes 74 women.'))
    const rows=all('.lolli',out);
    function pick(j){view['region'+k]=j;rows.forEach((b,i)=>b.setAttribute('aria-pressed',j===i));const [v,l,h]=m[k][j];$('.ciText',out).textContent=regions[j]+' · '+v.toFixed(2)+' '+unit+' (95% CI '+l.toFixed(2)+'–'+h.toFixed(2)+')'}
    rows.forEach((b,i)=>b.onclick=()=>pick(i));pick(view['region'+k]??[1,3,1,4][k])
  })
 }else if(kind==='cluster'){
  let selected=view.place||'Dhaka';
  const zones=['Higher contamination','Intermediate','Metropolitan'],values=[[26.2,8.7,3.3],[11.5,11.4,46.2]];
  choices(['Water arsenic','Maternal blood lead'],k=>{
   const rows=values[k],col=k?['#9bb8c4','#a0bdca','#c33d1a']:['#c33d1a','#789ead','#bfd0d3'];
   out.innerHTML='<div class="pair"><svg viewBox="-8 -8 '+(bd.w+16)+' 659" aria-label="Environmental profiles across 64 districts">'+bd.data.map(([name,d])=>'<path data-place="'+name+'" d="'+d+'" fill="'+col[window.CLUSTERS[name]-1]+'"><title>'+name+'</title></path>').join('')+'</svg><div class="mapKey"><select aria-label="Select a district">'+bd.data.map(d=>'<option>'+d[0]+'</option>').join('')+'</select><div class="groupRead"></div>'+zones.map((z,i)=>'<div class="keyItem"><i style="background:'+col[i]+'"></i><span>'+z+'</span><b>'+rows[i].toFixed(1)+'%</b></div>').join('')+'</div></div>'+note((k?'Share of pregnant women with blood lead ≥3.5 µg/dL.':'Share of tested water sources with arsenic above 10 µg/L.')+' Values describe each group of districts. Select a district to find its group.')
   const select=$('select',out),paths=all('path[data-place]',out);
   function pick(name){view.place=selected=select.value=name;const zone=window.CLUSTERS[name]-1;for(let path of paths){const on=path.dataset.place===name;path.classList.toggle('picked',on);if(on)markDistrict(path)}$('.groupRead',out).textContent=zones[zone]+' · '+rows[zone].toFixed(1)+'%';all('.keyItem',out).forEach((row,i)=>row.classList.toggle('picked',i===zone))}
   select.onchange=()=>pick(select.value);paths.forEach(path=>path.onclick=()=>pick(path.dataset.place));pick(selected)
  })
 }else if(kind==='arsenic'){
  choices(['With geography','Without geography'],k=>{
  const vals=k?[.666,.672,.613,.635,.583]:[.848,.830,.659,.584,.578];
  out.innerHTML=plum(['Household','Survey cluster','Field measurer','District','Division'].map((s,i)=>[s,vals[i]]),1,'',3)+note('AUC by unit held out for testing. Higher values mean better ranking. '+(k?'Without location codes, the gap between a random test and an unseen district shrinks.':'A random household split gives 0.848. Holding out entire districts drops the score to 0.584.'))
  })
 }else {
  const stages=p.visual.steps;
  choices(stages.map(s=>s[0]),k=>{
    out.innerHTML='<div class="sequence">'+['waves','mail','chart'].map((ic,i)=>'<span class="'+(i===k?'current':'')+'">'+icon(ic)+'</span>').join('')+'</div><p class="example">'+esc(stages[k][1])+'</p>'+note('An illustration of the study design. Choose a step to follow the measurement process.')
  })
 }
}
chapter(0);
let status='All',category='All',cap=8,projectCap=6;const statuses=['All','Published','Under review','Ongoing','Conference'];
const counts=statuses.map(s=>papers.filter(p=>s==='All'||p.status===s).length);
function tabs(target,list,value,choose,nums){const el=$(target);el.innerHTML=list.map((v,i)=>'<button type="button" aria-pressed="'+(v===value)+'">'+v+(nums?'<sup>'+nums[i]+'</sup>':'')+'</button>').join('');all('button',el).forEach((b,i)=>b.onclick=()=>{all('button',el).forEach(c=>c.setAttribute('aria-pressed',c===b));choose(list[i])})}
$('#topic').innerHTML+=[...new Set([...papers.map(p=>p.topic),'Infectious disease'])].sort().map(t=>'<option>'+t+'</option>').join('');
function studyTerms(p){
 const terms=[p.title,p.topic,p.short,p.method,p.venue,p.year,p.authors,p.summary,p.doi,p.collection];
 if(outbreakStudies.has(p.id))terms.push('infectious disease');
 if(p.id==='covid-19')terms.push('deep learning RNN');
 if(p.id==='air'||p.id==='dengue')terms.push('spatio-temporal analysis','spatiotemporal');
 if(p.id==='explanations'||/SHAP|LIME|XAI|Explainable/i.test(p.method))terms.push('explainable AI XAI');
 if(/Bayesian/.test(p.method)&&!p.method.includes('optimization'))terms.push('Bayesian analysis');
 if(/forest|boost|SHAP|neural|ensemble|hybrid|explainable|XAI/i.test(p.method))terms.push('machine learning');
 return terms.join(' ')
}
const normalizeStudy=s=>s.toLowerCase().replaceAll('₂','2').replaceAll('₅','5').replace(/[‐‑–-]/g,' ');
function filterPapers(){
 const query=normalizeStudy($('#search').value.trim()),topic=$('#topic').value;
 const q=({ml:'machine learning',dl:'deep learning',xai:'explainable ai'})[query]||query;
 const filtered=papers.filter(p=>(status==='All'||p.status===status)&&
   (!topic||p.topic===topic||(topic==='Infectious disease'&&outbreakStudies.has(p.id)))&&
   normalizeStudy(studyTerms(p)).includes(q));
 $('#total').textContent=filtered.length+' '+(filtered.length===1?'study':'studies');
 $('#paperList').innerHTML=filtered.slice(0,cap).map(p=>'<button data-paper="'+p.id+'" class="paper"><span class="pMeta">'+tag(p.status)+'</span><span class="pBody"><span class="pTitle">'+esc(p.title)+'</span><span class="pSub">'+esc([p.venue||p.topic,p.year||p.method].join(' · '))+'</span></span><span class="plus" aria-hidden="true">↗</span></button>').join('')||'<div class="empty">No matching studies. <button class="btn compact outline" id="clear">Clear filters</button></div>';
 $('#more').hidden=filtered.length<=8;$('#more').textContent=cap>=filtered.length?'Show fewer':'Show all '+filtered.length+' studies';if($('#clear'))$('#clear').onclick=()=>selectStatus('All')
}
function selectStatus(v){status=v;cap=8;$('#topic').value='';$('#search').value='';all('#paperTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',statuses[i]===v));filterPapers()}
tabs('#paperTabs',statuses,status,selectStatus,counts);$('#search').oninput=$('#topic').onchange=()=>{cap=8;filterPapers()};$('#more').onclick=()=>{cap=cap===8?papers.length:8;filterPapers();if(cap===8)$('#library').scrollIntoView()};filterPapers();
function drawProjects(){let shown=projects.filter(p=>category==='All'||p[2]===category);$('#projectList').innerHTML=shown.slice(0,projectCap).map((p,i)=>'<button class="project" data-project="'+p[0]+'"><span class="projectTop">'+icon(p[3])+'<span class="kicker">'+esc(p[2])+'</span></span><h3>'+esc(p[1])+'</h3><p>'+esc(p[5])+'</p><span class="stack">'+esc(p[4])+'</span><span class="projGo" aria-hidden="true">↗</span></button>').join('');
 $('#moreProjects').hidden=shown.length<=6;$('#moreProjects').textContent=projectCap===6?'Show all '+shown.length+' projects':'Show fewer'}
tabs('#projectTabs',['All',...new Set(projects.map(p=>p[2]))],category,v=>{category=v;projectCap=6;drawProjects()});$('#moreProjects').onclick=()=>{projectCap=projectCap===6?projects.length:6;drawProjects();if(projectCap===6)$('#projects').scrollIntoView()};drawProjects();
function positions(list){return list.map(([date,role,org,desc])=>'<div class="position"><small>'+date+'</small><h4>'+role+'</h4><div class="org">'+org+'</div><p>'+desc+'</p></div>').join('')}
$('#degrees').innerHTML=positions([['2024 – 2025','M.Sc. in Statistics and Data Science','Jahangirnagar University, Bangladesh',''],['2019 – 2024','B.Sc. (Honours) in Statistics and Data Science','Jahangirnagar University, Bangladesh','']]);
$('#skills').innerHTML=[['Bayesian analysis','Spatio-temporal models, multilevel models, disease mapping, MCMC, Gibbs sampling and Stan'],['Machine learning & deep learning','XGBoost, LightGBM, CatBoost, random forests, recurrent neural networks and ensemble forecasting'],['Explainable AI','SHAP, LIME, counterfactual explanations and experiments on human decision-making'],['Statistical modelling','Time series, survival analysis, survey weighting and structural equation models'],['Programming & visualization','Python, R, SQL, Stata, JavaScript, Git, Streamlit, Plotly, Power BI, QGIS and LaTeX'],['Data collection & quality','SurveyCTO, KoboToolbox, SPSS, SmartPLS, field monitoring and automated checks']].map(([a,b])=>'<div><b>'+a+'</b>'+b+'</div>').join('');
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
function switcher(options,render,initial=0){const buttons=$('.modes',body);buttons.innerHTML=options.map(s=>'<button>'+esc(s)+'</button>').join('');const bs=all('button',buttons);function paintChoice(i){bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));render(i)}bs.forEach((b,i)=>b.onclick=()=>paintChoice(i));paintChoice(initial)}
function mountVisual(p){let v=p.visual,host=$('#figure');host.innerHTML='<h4>'+esc(v.label)+'</h4><div class="modes" hidden></div><div class="plot" aria-live="polite"></div>';const out=$('.plot',host),mode=$('.modes',host);mode.hidden=!['map','xai','forecast','arsenic'].includes(v.kind);
 if(['metals','anc','cluster'].includes(v.kind)){studyFigure(out,p)}else if(v.kind==='map'){
 out.innerHTML='<div class="geoLayout"><div><svg viewBox="-8 -8 '+(bd.w+16)+' 660" aria-label="Bangladesh district map">'+bd.data.map((d,i)=>'<path data-idx="'+i+'" d="'+d[1]+'" fill-rule="evenodd"><title></title></path>').join('')+'</svg><div class="legend">0 <i></i> 100 µg/m³</div></div><div><div class="selectRow"><label for="district">District</label><select id="district">'+bd.data.map((d,i)=>'<option value="'+i+'" '+(d[0]==='Dhaka'?'selected':'')+'>'+esc(d[0])+'</option>').join('')+'</select></div><div class="readout"></div><p class="note">Fitted mean · 2023–2025<br>Boundaries · BBS / OCHA, 2020</p></div></div>';
 const select=$('#district'),shapes=all('path',out);let season=3;
 function map(){const i=Number(select.value),r=bd.data[i][season];shapes.forEach((m,k)=>{const d=bd.data[k];m.style.fill=paint(d[season][0]);m.classList.toggle('picked',i===k);$('title',m).textContent=d[0]+' · '+d[season][0]+' µg/m³'});markDistrict(shapes[i]);$('.readout',out).innerHTML='<strong>'+r[0].toFixed(1)+'</strong> µg/m³<small>95% credible interval<br>'+r[1].toFixed(1)+' – '+r[2].toFixed(1)+' µg/m³</small>'}
 shapes.forEach((m,i)=>m.onclick=()=>{select.value=i;map()});select.onchange=map;switcher(['Winter','Monsoon','All seasons'],k=>{season=k+3;map()});
 }else if(v.kind==='arsenic'){
 const rows=[['Random household',.666,.848],['Survey cluster',.672,.830],['Field measurer',.613,.659],['District / domain',.635,.584],['Division',.583,.578]];
 switcher(['With geography','Without geography'],i=>{studyViews.set(p.id,{mode:i});out.innerHTML=barChart(rows.map(d=>[d[0],d[i?1:2]]),i?'Removing geography narrows the gap between a random test and an unseen district.':'AUC falls from 0.848 to 0.584 when entire districts are held out. Higher AUC means better ranking.',' AUC',1)},studyViews.get(p.id)?.mode||0)
 }else if(v.kind==='xai'){
 switcher(['Attribution','Counterfactual'],i=>{out.innerHTML='<div class="example mChange"><b>Illustrative student profile</b><p>'+(i?'“If the reported workload were lower, the model would assign a lower stress score.”':'“The reported workload contributed to a higher predicted stress score.”')+'</p></div><p class="note">'+(i?'This form describes a hypothetical change in the model’s output. It makes no promise about a person’s health.':'This form identifies a feature that contributed to the score. The fictional example illustrates the format of the experiment.')+'</p><h4 style="margin-top:20px">When the top reason could not change</h4>'+barChart([['Attribution',9.2],['Counterfactual',.6]],'Drop in identifying the model-favored action when its strongest reason was fixed. Smaller drops indicate less difficulty.',' pp',10)})
 }else if(v.kind==='forecast'){switcher(['Model weights','RMSE','MAE'],i=>{out.innerHTML=barChart(v.rows.slice(0,i?4:3).map(d=>[d[0],d[i+1]]),['The three shares add to 100% of the ensemble forecast.','Root mean square error gives more weight to large misses. Lower is better.','Mean absolute error measures a typical miss in case counts. Lower is better.'][i],i?' cases':'%',i?undefined:100)})}
 else if(v.kind==='steps'){
 out.innerHTML='<div class="stepGraph">'+v.steps.map(([k],i)=>'<button><span class="node">'+icon(['list','network','chart'][i])+'</span>'+esc(k)+'</button>').join('')+'</div><div class="stepText"></div>';const bs=all('button',out);bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((m,k)=>m.setAttribute('aria-pressed',k===i));$('.stepText',out).innerHTML='<p class="mChange">'+esc(v.steps[i][1])+'</p>'});bs[studyViews.get(p.id)?.mode||0].click()
 }else{out.innerHTML=barChart(v.rows,v.note,v.unit||'',v.kind==='interval'?4.2:v.hi,v.kind==='interval')}
}
function showPaper(p){
 $('#detailLabel').textContent=p.status+' / '+p.topic;
 const authors=p.authors?.join(' · '),line=[p.venue,p.year,p.method].filter(Boolean).join(' · ');
 body.innerHTML='<h2 id="detailTitle">'+esc(p.title)+'</h2>'+(authors?'<div class="byline">'+esc(authors)+'</div>':'')+'<div class="byline">'+esc(line)+'</div><h3 class="question">'+esc(p.question)+'</h3><p>'+esc(p.summary)+'</p><div class="viz" id="figure"></div><h3 class="question">'+(p.status==='Ongoing'?'Where the work stands':'How to read this result')+'</h3><p>'+esc(p.insight)+'</p>'+(p.status==='Under review'?'<p class="nonfinal">This manuscript is under review. Findings may change.</p>':'')+'<div class="copyTools">'+(p.doi?external('https://doi.org/'+p.doi,'Read paper','book')+copyButton('cite','Copy citation'):'')+(p.code?external(p.code,'Code','github'):'')+(p.demo?external(p.demo,'App','chart'):'')+copyButton('share','Copy link')+'</div>';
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
 const work=document.getElementById(hash);if(work?.matches('details.job'))work.open=true;
 if(hash==='home'){window.scrollTo({top:0});return}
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
