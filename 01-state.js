/* ARASAKA STUDY // CORE STATE & SHARED UTILITIES */
const KEY='studyAnalyticsRB11V4';
const GOAL_KEY='studyAnalyticsGoalsV4';
const QUARTER_KEY='studyAnalyticsQuartersV4';
const BANDS_KEY='studyAnalyticsBandsV7';
const $=id=>document.getElementById(id);
function readJSON(k,fb){try{const raw=localStorage.getItem(k);return raw?JSON.parse(raw):fb}catch{return fb}}
/* Escapes text before it is inserted into innerHTML. Any value that came from user input
   (imported files, band labels, work-type names, nicknames, etc.) must pass through this
   before being placed inside template strings that use innerHTML. */
function escapeHtml(str){return String(str==null?'':str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const WORK_TYPES=['Обычная','Контрольная','Самостоятельная','Лабораторная','Практическая','РТ','ЦЭ','ЦТ','Домашняя'];

const subjects=[
 'Беларуская мова','Беларуская літаратура','Русский язык','Русская литература','Иностранный язык','Алгебра','Геометрия','Информатика','История Беларуси','Всемирная история','Обществоведение','География','Физика','Химия','Биология','Астрономия','Физическая культура','Допризывная и медицинская подготовка'
];
const subjectIcons={
 'Беларуская мова':'Б','Беларуская літаратура':'Л','Русский язык':'РУ','Русская литература':'РЛ','Иностранный язык':'EN','Алгебра':'∑','Геометрия':'△','Информатика':'⌘','История Беларуси':'BY','Всемирная история':'И','Обществоведение':'◎','География':'◈','Физика':'Φ','Химия':'⚗','Биология':'DNA','Астрономия':'☼','Физическая культура':'↗','Допризывная и медицинская подготовка':'+'};
const themes={
 Arasaka:{a:'#ff0033',b:'#d4af37',bg:'#09080a',bg2:'#0d0a0b',preview:'linear-gradient(135deg,#ff0033,#d4af37)',desc:'корпоративный красный + золото'},
 Militech:{a:'#0f6bff',b:'#c7cdd6',bg:'#04070d',bg2:'#080d16',preview:'linear-gradient(135deg,#0f6bff,#c7cdd6)',desc:'военный синий + сталь'},
 KangTao:{a:'#ff2e2e',b:'#ffd166',bg:'#0a0403',bg2:'#140807',preview:'linear-gradient(135deg,#ff2e2e,#ffd166)',desc:'алый + императорский жёлтый'},
 Biotechnica:{a:'#39ff6a',b:'#0fd6c8',bg:'#030806',bg2:'#07120e',preview:'linear-gradient(135deg,#39ff6a,#0fd6c8)',desc:'био-зелёный + бирюза'},
 Netwatch:{a:'#00e5ff',b:'#7cffb2',bg:'#020a0c',bg2:'#061418',preview:'linear-gradient(135deg,#00e5ff,#7cffb2)',desc:'сетевой циан'},
 Zetatech:{a:'#a855f7',b:'#ff5fd1',bg:'#08040c',bg2:'#100816',preview:'linear-gradient(135deg,#a855f7,#ff5fd1)',desc:'фиолетовый + магента'},
 SixthStreet:{a:'#ff7a00',b:'#ffd166',bg:'#0a0603',bg2:'#150c06',preview:'linear-gradient(135deg,#ff7a00,#ffd166)',desc:'оранжевый + песочный'},
 Nightcorp:{a:'#8a94a6',b:'#00e5ff',bg:'#05070a',bg2:'#0a0f16',preview:'linear-gradient(135deg,#475569,#00e5ff)',desc:'графит + неон'}
};
const graphThemes={Arasaka:{main:'#ff0033',second:'#d4af37',good:'#1fe08a',mid:'#ffb100',bad:'#ff0033',preview:'linear-gradient(135deg,#ff0033,#d4af37)',desc:'красный и золото'},Militech:{main:'#0f6bff',second:'#c7cdd6',good:'#34d399',mid:'#fbbf24',bad:'#fb7185',preview:'linear-gradient(135deg,#0f6bff,#c7cdd6)',desc:'военный синий'},Kang:{main:'#ff2e2e',second:'#ffd166',good:'#86efac',mid:'#facc15',bad:'#f43f5e',preview:'linear-gradient(135deg,#ff2e2e,#ffd166)',desc:'алый спектр'},Netwatch:{main:'#00e5ff',second:'#7cffb2',good:'#2dd4bf',mid:'#fbbf24',bad:'#fb7185',preview:'linear-gradient(135deg,#00e5ff,#7cffb2)',desc:'сетевой циан'},Mono:{main:'#f8fafc',second:'#94a3b8',good:'#cbd5e1',mid:'#94a3b8',bad:'#64748b',preview:'linear-gradient(135deg,#111827,#64748b)',desc:'монохром'},Zetatech:{main:'#a855f7',second:'#ff5fd1',good:'#4ade80',mid:'#fbbf24',bad:'#fb7185',preview:'linear-gradient(135deg,#a855f7,#ff5fd1)',desc:'ягодный'}};
function academicYearStart(){const now=new Date();return now.getMonth()>=8?now.getFullYear():now.getFullYear()-1}
function defaultQuarters(){const y=academicYearStart();const p=n=>String(n).padStart(2,'0');const d=(yy,m,day)=>`${yy}-${p(m)}-${p(day)}`;return{1:{from:d(y,9,1),to:d(y,10,27)},2:{from:d(y,11,5),to:d(y,12,28)},3:{from:d(y+1,1,9),to:d(y+1,3,24)},4:{from:d(y+1,4,2),to:d(y+1,5,31)}}}
const EXAM_TYPES=['РТ','ЦЭ','ЦТ'];
function isExamType(t){return EXAM_TYPES.includes(t)}
let allData=readJSON(KEY,[]); let goals=readJSON(GOAL_KEY,{}); let quarters=readJSON(QUARTER_KEY,defaultQuarters()); let activeQuarter=localStorage.getItem('studyActiveQuarter')||'all'; let data=allData.filter(x=>!isExamType(x.type)); let dataAll=allData.slice(); let editingId=null; let lastDeleted=null; let lineChart,barChart,distChart,volatilityChart,monthlyChart;let chartFlags={smooth:true,target:true,points:false};let subjectRangeFilter=null;
function defaultBands(){return [
 {id:'b1',label:'Идеально',min:10,color:'#a855f7'},
 {id:'b2',label:'Хорошо',min:8,color:'#25d695'},
 {id:'b3',label:'Средне',min:6,color:'#f7b83a'},
 {id:'b4',label:'Слабо',min:1,color:'#ff5b68'}
]}
function loadBands(){const b=readJSON(BANDS_KEY,null);if(!Array.isArray(b)||!b.length)return defaultBands();return b.map((x,i)=>({id:x.id||('b'+i),label:x.label||'Диапазон',min:Number.isFinite(Number(x.min))?Number(x.min):1,color:/^#[0-9a-fA-F]{3,8}$/.test(x.color||'')?x.color:'#7c5cff'}))}
let gradeBands=loadBands();
function saveBands(){localStorage.setItem(BANDS_KEY,JSON.stringify(gradeBands))}
function sortedBands(){return gradeBands.slice().sort((a,b)=>b.min-a.min)}
function bandFor(v){const bands=sortedBands();for(const b of bands){if(v>=b.min)return b}return bands[bands.length-1]||{id:'none',label:'—',min:0,color:'#94a3b8'}}
function bandBg(color,alpha){return color+alpha}
function bandChipStyle(color){return `color:${color};background:${color}22;border:1px solid ${color}44`}
function save(){localStorage.setItem(KEY,JSON.stringify(allData));applyQuarterFilter()}
function saveGoals(){localStorage.setItem(GOAL_KEY,JSON.stringify(goals))}
function applyQuarterFilter(){let base;if(activeQuarter==='all'||!quarters[activeQuarter]){base=allData.slice()}else{const q=quarters[activeQuarter];base=allData.filter(x=>x.date>=q.from&&x.date<=q.to)}dataAll=base;data=base.filter(x=>!isExamType(x.type))}
function toast(msg,action){const t=$('toast');t.innerHTML=action?`<span>${msg}</span><button class="btn" id="toastAction" style="height:28px;padding:0 10px;flex:none">${action.label}</button>`:`<span>${msg}</span>`;t.classList.add('show');clearTimeout(window.__toast);if(action){$('toastAction').onclick=()=>{t.classList.remove('show');action.onClick()}}window.__toast=setTimeout(()=>t.classList.remove('show'),action?6000:2200)}
function fmtDate(v){return new Date(v+'T00:00:00').toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit',year:'numeric'})}
function average(arr){return arr.length?arr.reduce((s,x)=>s+x.score,0)/arr.length:0}
function stddev(arr){if(arr.length<2)return 0;const a=average(arr);return Math.sqrt(arr.reduce((s,x)=>s+(x.score-a)**2,0)/arr.length)}
function gradeState(v){return v>=7?'good':v>=5?'mid':'bad'}
function iconSvg(letter){return `<div class="subject-icon">${letter}</div>`}
function sortedData(){return data.slice().sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id)}
function sortedAllData(){return dataAll.slice().sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id)}
function examRecords(){return dataAll.filter(x=>isExamType(x.type))}
function theme(name){const t=themes[name]||themes.Arasaka;const r=document.documentElement;r.style.setProperty('--accent',t.a);r.style.setProperty('--accent2',t.b);r.style.setProperty('--bg',t.bg);r.style.setProperty('--bg2',t.bg2);localStorage.setItem('studyTheme',name);if(typeof renderCorpStreams==='function')renderCorpStreams();document.querySelectorAll('.theme-preset').forEach(b=>b.classList.toggle('active',b.dataset.theme===name));if($('charts')?.classList.contains('active')&&typeof ensureChartsLoaded==='function'){ensureChartsLoaded().then(()=>renderCharts()).catch(()=>renderCharts())}}
function buildThemes(){const g=$('themeGrid');g.innerHTML='';Object.entries(themes).forEach(([name,t])=>{const b=document.createElement('button');b.className='theme-preset';b.dataset.theme=name;b.style.setProperty('--preview',t.preview);b.innerHTML=`<b>${name}</b><span>${t.desc}</span>`;b.onclick=()=>{theme(name);$('themeModal').classList.remove('open');toast('Тема «'+name+'» применена');};g.appendChild(b)})}
function subjectOptions(select,allText='Все предметы'){select.innerHTML=(allText?`<option value="all">${allText}</option>`:'')+subjects.map(s=>`<option>${s}</option>`).join('')}
function buildQuarterSelect(){$('quarterSelect').innerHTML=['<option value="all">Весь год</option>','<option value="1">I четверть</option>','<option value="2">II четверть</option>','<option value="3">III четверть</option>','<option value="4">IV четверть</option>'].join('');$('quarterSelect').value=activeQuarter}
function buildQuarterFields(){const names=['I','II','III','IV'];$('quarterFields').innerHTML=[1,2,3,4].map(n=>`<div class="field"><label>${names[n-1]} четверть</label><div style="display:flex;gap:8px"><input type="date" data-qfrom="${n}" value="${quarters[n].from}" style="flex:1;height:44px;border-radius:12px;border:1px solid var(--border);background:#070b11;color:#fff;padding:0 10px"><input type="date" data-qto="${n}" value="${quarters[n].to}" style="flex:1;height:44px;border-radius:12px;border:1px solid var(--border);background:#070b11;color:#fff;padding:0 10px"></div></div>`).join('')}

/* Chart.js is lazy-loaded by js/00-chart-loader.js. */
