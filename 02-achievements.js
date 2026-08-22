/* ARASAKA STUDY // ACHIEVEMENTS */
const ACH_KEY='studyAnalyticsAchievementsV1';
const ACH_BOOTSTRAP_KEY='studyAnalyticsAchievementsBootstrappedV1';
const achievementDefs=[
 {id:'first-contract',icon:'target',name:'ПЕРВЫЙ КОНТРАКТ',desc:'Получи первую оценку и запусти свою репутацию.',rarity:'COMMON',code:'ACH-001',need:1,progress:()=>Math.min(allData.filter(x=>!isExamType(x.type)).length,1),check:()=>allData.some(x=>!isExamType(x.type))},
 {id:'street-cred',icon:'star',name:'STREET CRED',desc:'Собери 5 обычных оценок. Репутация оператора начинает расти.',rarity:'COMMON',code:'ACH-002',need:5,progress:()=>Math.min(coreGradeCount(),5),check:()=>coreGradeCount()>=5},
 {id:'night-city-veteran',icon:'medal',name:'ВЕТЕРАН NIGHT CITY',desc:'Накопи 25 обычных оценок. Система уже знает твой стиль.',rarity:'UNCOMMON',code:'ACH-003',need:25,progress:()=>Math.min(coreGradeCount(),25),check:()=>coreGradeCount()>=25},
 {id:'chrome-runner',icon:'bolt',name:'CHROME RUNNER',desc:'Получи 10 оценок 8 или выше. Хром проверен на практике.',rarity:'UNCOMMON',code:'ACH-004',need:10,progress:()=>Math.min(highGradeCount(),10),check:()=>highGradeCount()>=10},
 {id:'legendary-build',icon:'crown',name:'ЛЕГЕНДАРНЫЙ БИЛД',desc:'Собери пять десяток. Максимальный результат без компромиссов.',rarity:'EPIC',code:'ACH-005',need:5,progress:()=>Math.min(perfectGradeCount(),5),check:()=>perfectGradeCount()>=5},
 {id:'netrunner',icon:'terminal',name:'NETRUNNER',desc:'Получи 5 оценок по информатике. Доступ к системе подтверждён.',rarity:'RARE',code:'ACH-006',need:5,progress:()=>Math.min(allData.filter(x=>x.subject==='Информатика'&&!isExamType(x.type)).length,5),check:()=>allData.filter(x=>x.subject==='Информатика'&&!isExamType(x.type)).length>=5},
 {id:'multi-class',icon:'map',name:'WALKER',desc:'Получи оценки минимум по 8 разным предметам. Маршрут больше не локальный.',rarity:'RARE',code:'ACH-007',need:8,progress:()=>Math.min(new Set(allData.filter(x=>!isExamType(x.type)).map(x=>x.subject)).size,8),check:()=>new Set(allData.filter(x=>!isExamType(x.type)).map(x=>x.subject)).size>=8},
 {id:'corpo-grade',icon:'briefcase',name:'CORPO GRADE',desc:'Держи средний балл 8.5+ минимум на десяти обычных оценках.',rarity:'EPIC',code:'ACH-008',need:10,progress:()=>Math.min(coreGradeCount(),10),check:()=>coreGradeCount()>=10&&average(allData.filter(x=>!isExamType(x.type)))>=8.5},
 {id:'clean-run',icon:'shield',name:'CLEAN RUN',desc:'Сделай серию из 7 обычных оценок подряд на 7+ без провалов.',rarity:'EPIC',code:'ACH-009',need:7,progress:()=>Math.min(currentStreak(),7),check:()=>currentStreak()>=7},
 {id:'data-heist',icon:'database',name:'DATA HEIST',desc:'Собери 50 обычных оценок. Объём данных выходит на уровень корп-сводки.',rarity:'EPIC',code:'ACH-010',need:50,progress:()=>Math.min(coreGradeCount(),50),check:()=>coreGradeCount()>=50},
 {id:'night-city-legend',icon:'hex',name:'ЛЕГЕНДА NIGHT CITY',desc:'100 обычных оценок. Система фиксирует полноценную карьеру оператора.',rarity:'LEGENDARY',code:'ACH-011',need:100,progress:()=>Math.min(coreGradeCount(),100),check:()=>coreGradeCount()>=100},
 {id:'perfect-signal',icon:'signal',name:'PERFECT SIGNAL',desc:'Получи средний 9.0+ минимум на двадцати обычных оценках.',rarity:'LEGENDARY',code:'ACH-012',need:20,progress:()=>Math.min(coreGradeCount(),20),check:()=>coreGradeCount()>=20&&average(allData.filter(x=>!isExamType(x.type)))>=9},
 {id:'day-zero',icon:'bolt',name:'ДЕНЬ НУЛЕВОЙ',desc:'Закрой учебный день тремя оценками 8+ — быстрый контракт выполнен.',rarity:'UNCOMMON',code:'ACH-013',need:3,progress:()=>Math.min(dayHighCount(),3),check:()=>dayHighCount()>=3},
 {id:'mastermind',icon:'crown',name:'MASTER BRAIN',desc:'Получи минимум по одной оценке 9+ сразу по пяти предметам.',rarity:'RARE',code:'ACH-014',need:5,progress:()=>Math.min(subjectHigh9Count(),5),check:()=>subjectHigh9Count()>=5},
 {id:'zero-lag',icon:'signal',name:'ZERO LAG',desc:'Сохрани средний балл 8+ на последних пятнадцати обычных оценках.',rarity:'EPIC',code:'ACH-015',need:15,progress:()=>Math.min(recentCoreCount(),15),check:()=>recentCoreCount()>=15&&average(recentCore())>=8},
 {id:'exam-operational',icon:'target',name:'ОПЕРАЦИЯ EXAM',desc:'Получи результат 90+ на РТ, ЦЭ или ЦТ. Система фиксирует боевой результат.',rarity:'LEGENDARY',code:'ACH-016',need:1,progress:()=>allData.some(x=>isExamType(x.type)&&x.score>=90)?1:0,check:()=>allData.some(x=>isExamType(x.type)&&x.score>=90)}
];

/* V3 achievement tree branches + classified unlocks. Existing IDs remain unchanged. */
achievementDefs.forEach(d=>{d.branch=d.branch||({
 'first-contract':'STREET CRED','street-cred':'STREET CRED','night-city-veteran':'STREET CRED','chrome-runner':'STREET CRED','day-zero':'STREET CRED',
 'netrunner':'NETRUNNER','zero-lag':'NETRUNNER','multi-class':'NETRUNNER','mastermind':'NETRUNNER',
 'corpo-grade':'CORP OPERATIVE','clean-run':'CORP OPERATIVE','legendary-build':'CORP OPERATIVE','perfect-signal':'CORP OPERATIVE',
 'data-heist':'BLACK OPS','night-city-legend':'BLACK OPS','exam-operational':'BLACK OPS'
}[d.id]||'STREET CRED'); d.hidden=!!d.hidden;});
achievementDefs.push(
 {id:'classified-blackwall',icon:'terminal',name:'BLACKWALL CONTACT',desc:'Скрытое достижение. Условие засекречено до момента выполнения.',rarity:'LEGENDARY',code:'HID-017',need:1,progress:()=>0,check:()=>coreGradeCount()>=30&&currentStreak()>=10,branch:'BLACK OPS',hidden:true},
 {id:'classified-comeback',icon:'signal',name:'SECOND CHANCE',desc:'Скрытое достижение. Возвращение после провала фиксируется системой как отдельный подвиг.',rarity:'EPIC',code:'HID-018',need:1,progress:()=>0,check:()=>coreGradeCount()>=12&&recentCore().some(x=>x.score<=4)&&average(recentCore())>=8,branch:'BLACK OPS',hidden:true},
 {id:'classified-ghost',icon:'hex',name:'DATA GHOST',desc:'Скрытое достижение. Тебя не должно было быть в системе.',rarity:'LEGENDARY',code:'HID-019',need:1,progress:()=>0,check:()=>new Set(coreGrades().map(x=>x.subject)).size>=12&&perfectGradeCount()>=10,branch:'NETRUNNER',hidden:true},
 {id:'classified-apex',icon:'crown',name:'APEX STUDENT',desc:'Скрытая вершина карьерной ветки.',rarity:'LEGENDARY',code:'HID-020',need:1,progress:()=>0,check:()=>coreGradeCount()>=60&&average(coreGrades())>=9,branch:'CORP OPERATIVE',hidden:true},
 {id:'classified-zero',icon:'bolt',name:'ZERO FAILURE',desc:'Система скрывает условие. Оператор не должен допустить ни одного базового провала после старта.',rarity:'EPIC',code:'HID-021',need:1,progress:()=>0,check:()=>coreGradeCount()>=20&&Math.min(...coreGrades().map(x=>x.score))>=7,branch:'STREET CRED',hidden:true}
);
const achievementPrerequisites={
 'street-cred':['first-contract'], 'night-city-veteran':['street-cred'], 'chrome-runner':['street-cred'], 'legendary-build':['chrome-runner'],
 'netrunner':['first-contract'], 'multi-class':['street-cred'], 'corpo-grade':['chrome-runner'], 'clean-run':['street-cred'],
 'data-heist':['night-city-veteran'], 'night-city-legend':['data-heist'], 'perfect-signal':['legendary-build'], 'day-zero':['street-cred'],
 'mastermind':['multi-class'], 'zero-lag':['chrome-runner'], 'exam-operational':['first-contract'],
 'classified-blackwall':['clean-run','data-heist'], 'classified-comeback':['street-cred','zero-lag'], 'classified-ghost':['netrunner','multi-class'],
 'classified-apex':['corpo-grade','perfect-signal'], 'classified-zero':['clean-run','night-city-veteran']
};
achievementDefs.forEach(d=>d.prereq=achievementPrerequisites[d.id]||[]);
function achievementPrereqsMet(d){return !d.prereq||d.prereq.every(id=>achievementEarned(id))}
let achievementState=readJSON(ACH_KEY,{earned:[],seen:{},revoked:{}});
function coreGrades(){return allData.filter(x=>!isExamType(x.type))}
function coreGradeCount(){return coreGrades().length}
function highGradeCount(){return coreGrades().filter(x=>x.score>=8).length}
function perfectGradeCount(){return coreGrades().filter(x=>x.score===10).length}
function recentCore(){return sortedData().slice(-15)}
function recentCoreCount(){return recentCore().length}
function dayHighCount(){const byDate={};coreGrades().filter(x=>x.score>=8).forEach(x=>(byDate[x.date]??=[]).push(x));const latest=Object.keys(byDate).sort().pop();return latest?(byDate[latest]||[]).length:0}
function subjectHigh9Count(){return new Set(coreGrades().filter(x=>x.score>=9).map(x=>x.subject)).size}
function achievementEarned(id){return Array.isArray(achievementState.earned)&&achievementState.earned.includes(id)}
function saveAchievements(){localStorage.setItem(ACH_KEY,JSON.stringify(achievementState))}
function achievementDataSignature(){return JSON.stringify(allData.slice().sort((a,b)=>String(a.id).localeCompare(String(b.id))).map(x=>[x.id,x.date,x.subject,x.type,x.score]))}
function revokeAchievement(id){const idx=achievementState.earned.indexOf(id);if(idx===-1)return;achievementState.earned.splice(idx,1);achievementState.revoked=achievementState.revoked||{};achievementState.revoked[id]=achievementDataSignature();delete achievementState.seen[id];saveAchievements();renderAchievements();if(typeof renderAll==='function')renderAll();closeAchievement();toast('Получение достижения отменено — оно не появится снова, пока данные не изменятся.')}
function achievementProgress(def){let p=Number(def.progress?def.progress():0);return Math.max(0,Math.min(def.need,p))}

function achievementIconSvg(type){const p={target:'<circle cx="12" cy="12" r="8"/><path d="m12 8 1.3 2.7L16 12l-2.7 1.3L12 16l-1.3-2.7L8 12l2.7-1.3L12 8Z"/>',star:'<path d="m12 3 2.7 5.5 6 .9-4.3 4.3 1 6-5.4-2.9L6.6 20l1-6L3.3 9.4l6-.9L12 3Z"/>',medal:'<circle cx="12" cy="13" r="6"/><path d="M8 7 6 3h3l3 4 3-4h3l-2 4"/><path d="m10 13 1.4 1.4L14 12"/>',bolt:'<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/>',crown:'<path d="m3 8 3 3 3-6 3 6 3-6 3 6 2-3v10H4L3 8Z"/><path d="M5 21h14"/>',terminal:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12 15h5"/>',map:'<path d="M4 6 9 4l6 2 5-2v14l-5 2-6-2-5 2V6Z"/><path d="M9 4v14M15 6v14"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18M10 12v2h4v-2"/>',shield:'<path d="M12 3 19 6v5c0 4.8-2.8 8-7 10-4.2-2-7-5.2-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',database:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',hex:'<path d="M12 2 20 6.5v11L12 22 4 17.5v-11L12 2Z"/><path d="M8.5 12 11 14.5 15.5 9"/>',signal:'<path d="M3 18h2M7 15h2M11 12h2M15 9h2M19 6h2"/><path d="M5 18 19 5"/>'};return `<svg viewBox="0 0 24 24" aria-hidden="true">${p[type]||p.target}</svg>`}
function renderAchievements(){
 const tree=$('achievementTree'),sum=$('achievementTreeLegend');if(!tree)return;
 const unlocked=achievementDefs.filter(d=>achievementEarned(d.id)).length;
 const pct=achievementDefs.length?Math.round(unlocked/achievementDefs.length*100):0;
 const ring=$('achTreePct');if(ring)ring.textContent=pct+'%';const core=$('achTreeCore');if(core)core.textContent='';
 const ringEl=document.querySelector('.ach-tree-core-ring');if(ringEl)ringEl.style.setProperty('--tree-angle',(pct*3.6)+'deg');
 const countEl=$('achTreeCount');if(countEl)countEl.textContent=`${unlocked} / ${achievementDefs.length}`;
 const branches=['STREET CRED','NETRUNNER','CORP OPERATIVE','BLACK OPS','CLASSIFIED'];
 const colors=['#ff5b68','#00e5ff','#d4af37','#a855f7','#7c5cff'];
 sum.innerHTML=branches.map((b,i)=>`<span class="ach-branch-chip" style="--branch:${colors[i]}"><i></i>${b}</span>`).join('');
 const grouped={};achievementDefs.forEach(d=>{const b=d.hidden?'CLASSIFIED':d.branch||'STREET CRED';(grouped[b]??=[]).push(d)});
 const branchSub={
  'STREET CRED':'REPUTATION / CONSISTENCY',
  'NETRUNNER':'INTEL / PERFORMANCE',
  'CORP OPERATIVE':'RANK / PRECISION',
  'BLACK OPS':'HIGH-RISK OPERATIONS',
  'CLASSIFIED':'UNKNOWN / SEALED'
 };
 const branchColor={};branches.forEach((b,i)=>branchColor[b]=colors[i]);
 tree.innerHTML=branches.map(branch=>{
  const defs=grouped[branch]||[];
  return `<div class="ach-branch" style="--branch:${branchColor[branch]}"><div class="ach-branch-title">${branch}</div><div class="ach-branch-sub">${branchSub[branch]}</div>${defs.map(d=>{
   const u=achievementEarned(d.id),available=achievementPrereqsMet(d),p=achievementProgress(d),pct2=d.hidden&&u?100:(d.need?Math.min(100,p/d.need*100):u?100:0);
   const label=d.hidden&&!u?'CLASSIFIED':d.name;
   const desc=d.hidden&&!u?'Условие выполнения засекречено.':'Click node to inspect';
   return `<article class="ach-node ${u?'unlocked':'locked'} ${d.hidden?'hidden-node':''}" data-ach-node="${d.id}">
     <div class="ach-node-row"><div class="ach-node-icon">${u||!d.hidden?achievementIconSvg(d.icon):'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/><path d="M9 9h6v6H9z"/></svg>'}</div><div class="ach-node-rarity">${u?'UNLOCKED':!available?'CHAIN LOCK':d.hidden?'CLASSIFIED':d.rarity}</div></div>
     <div class="ach-node-name">${label}</div><div class="ach-node-code">${d.code}</div><div class="ach-node-bar"><i style="width:${pct2}%"></i></div><div class="ach-node-meta"><span>${u?'COMPLETE':desc}</span><span>${u?'100%':Math.floor(pct2)+'%'}</span></div>
   </article>`
  }).join('')}</div>`;
 }).join('');
 tree.querySelectorAll('[data-ach-node]').forEach(node=>node.addEventListener('click',()=>showAchievementDetail(node.dataset.achNode)));
}
function showAchievementDetail(id){
 const d=achievementDefs.find(x=>x.id===id),box=$('achievementDetail');if(!d||!box)return;
 const u=achievementEarned(id),p=achievementProgress(d),pct2=d.hidden&&!u?0:(d.need?Math.min(100,p/d.need*100):u?100:0),branch=d.hidden?'CLASSIFIED':d.branch||'STREET CRED';
 const colors={'STREET CRED':'#ff5b68','NETRUNNER':'#00e5ff','CORP OPERATIVE':'#d4af37','BLACK OPS':'#a855f7','CLASSIFIED':'#7c5cff'};const col=colors[branch]||'var(--accent)';
 box.style.setProperty('--branch',col);
 box.innerHTML=`<div class="panel-head"><div><div class="panel-title">${d.hidden&&!u?'CLASSIFIED NODE // SEALED':d.name}</div><div class="panel-sub">${branch} · ${d.rarity} · ${d.code}</div></div><span class="corp-tag">${u?'UNLOCKED':'LOCKED'}</span></div>
  <div class="ach-detail-grid"><div class="ach-detail-icon">${u||!d.hidden?achievementIconSvg(d.icon):'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/><path d="M9 9h6v6H9z"/></svg>'}</div><div><div class="ach-detail-title">${d.hidden&&!u?'???':d.name}</div><div class="ach-detail-desc">${d.hidden&&!u?'Система скрывает условие. Продолжай развивать профиль, чтобы раскрыть этот узел.':d.desc}</div></div><div class="ach-detail-meta"><span>STATUS <strong>${u?'COMPLETE':'IN PROGRESS'}</strong></span><span>PROGRESS <strong>${u?'100%':Math.floor(pct2)+'%'}</strong></span>${u?`<button class="achievement-revoke detail-revoke" data-detail-revoke="${id}" title="Отменить получение" aria-label="Отменить получение"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`:''}</div></div>`;
 const revoke=box.querySelector('[data-detail-revoke]');if(revoke)revoke.onclick=()=>revokeAchievement(id);
}
function applyAchievementFilter(filter){document.querySelectorAll('.achievement-card').forEach(c=>{const show=filter==='all'||(filter==='unlocked'&&c.classList.contains('unlocked'))||(filter==='locked'&&c.classList.contains('locked'));c.classList.toggle('hidden-ach',!show)});document.querySelectorAll('.ach-filter').forEach(b=>b.classList.toggle('active',b.dataset.achFilter===filter))}
let achievementQueue=[];let achievementPlaying=false;let achievementAudio=null;
function playAchievementSound(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;achievementAudio=achievementAudio||new C();const ctx=achievementAudio,now=ctx.currentTime;[659.25,987.77,1318.51].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=i===2?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,now+i*.09);g.gain.exponentialRampToValueAtTime(.055,now+i*.09+.018);g.gain.exponentialRampToValueAtTime(.0001,now+i*.09+.42);o.connect(g).connect(ctx.destination);o.start(now+i*.09);o.stop(now+i*.09+.45)})}catch(e){}}
function corpStreamTheme(){const name=localStorage.getItem('studyTheme')||'Arasaka';const map={Arasaka:['ARASAKA','ARASAKA HEAVY INDUSTRIES','ARASAKA SECURE NET','ARASAKA NIGHT DIVISION'],Militech:['MILITECH','MILITECH DEFENSE SYSTEMS','MILITECH TACNET','MILITECH BLACK OPS'],KangTao:['KANG TAO','KANG TAO SECURITY','KANG TAO LOGISTICS','KANG TAO TECH'],Biotechnica:['BIOTECHNICA','BIOTECHNICA R&D','BIOTECHNICA MEDICAL','BIOTECHNICA AGRI'],Netwatch:['NETWATCH','NETWATCH NODE','NETWATCH SECURITY','NETWATCH PROTOCOL']};return map[name]||map.Arasaka}
function corpEmblemSvg(name){
 const p={
  Arasaka:'<path d="M6 16c1-3 3-4 6-5 3 1 5 2 6 5"/><path d="M12 7v11"/><circle cx="8" cy="7" r="2.2"/><circle cx="16" cy="7" r="2.2"/><circle cx="12" cy="5" r="2.2"/>',
  Militech:'<path d="M4 16V8l4 3 4-6 4 6 4-3v8"/><path d="M7 18h10"/>',
  KangTao:'<path d="M4 7h6l2 2 2-2h6l-3 5 3 5h-6l-2-2-2 2H4l3-5-3-5Z"/><path d="M12 9v6"/>',
  Biotechnica:'<path d="M12 21c0-7 1-11 7-15"/><path d="M12 14c-4-1-6-3-6-7 4 0 7 2 7 6"/><path d="M12 18c3-1 5-3 5-6-4 0-6 2-6 5"/>',
  Netwatch:'<path d="M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6Z"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>'
 };
 return `<svg viewBox="0 0 24 24" aria-hidden="true">${p[name]||p.Arasaka}</svg>`;
}
function corpJapanese(name){
 const jp={Arasaka:'荒坂産業',Militech:'軍事技術',KangTao:'康陶科技',Biotechnica:'生物技術',Netwatch:'ネット監視'};
 return jp[name]||jp.Arasaka;
}
function corpAdMarkup(name, idx){
 const adCopy={
  Arasaka:['SMART CITY / SECURE FUTURE','ARASAKA CITY SYSTEMS // TRUST IS CONTROL'],
  Militech:['DEFENSE GRID / READY','MILITECH SECURITY HARDWARE // DEPLOYMENT AUTHORIZED'],
  KangTao:['SMART TECH / CONNECTED LIFE','KANG TAO DEVICE NETWORK // USER LINK STABLE'],
  Biotechnica:['BIO-DATA / NEXT GENERATION','BIOTECHNICA RESEARCH NETWORK // SAMPLE FLOW NOMINAL'],
  Netwatch:['BLACKWALL / MONITORING','NETWATCH CYBERSPACE OVERSIGHT // NODE WATCH ACTIVE']
 };
 const copy=(adCopy[name]||adCopy.Arasaka)[idx%2];
 return `<div class="corp-adcard"><div class="ad-emblem">${corpEmblemSvg(name)}</div><div class="ad-jp">${corpJapanese(name)}</div><div class="ad-brand">${name.toUpperCase()} // CORPORATE BROADCAST</div><div class="ad-code">NC // AD-${String(idx+11).padStart(2,'0')} · CHANNEL ${idx%2?'B':'A'}</div><div class="ad-line"></div><div class="ad-copy">${copy}<br>DEVICE_OVERVIEW // SECURE_LINK<br>STATUS: ONLINE · FEED: LIVE</div><div class="ad-meta">ADVISORY // ${idx%2?'SYNC':'STREAM'}</div><span class="ad-scan"></span></div>`;
}
function renderCorpStreams(){
 const name=localStorage.getItem('studyTheme')||'Arasaka';
 const data={
  Arasaka:['ARASAKA','SECURE NET','NIGHT CITY // FINANCE','TACTICAL SYSTEMS'],
  Militech:['MILITECH','DEFENSE SYSTEMS','NIGHT CITY // CONTRACT','BLACK OPS CHANNEL'],
  KangTao:['KANG TAO','SMART WEAPON DIVISION','LOGISTICS GRID','SECURITY MARKET'],
  Biotechnica:['BIOTECHNICA','R&D NETWORK','BIO-MEDICAL INDEX','AGRI-TECH CHANNEL'],
  Netwatch:['NETWATCH','ICE RESPONSE','BLACKWALL MONITOR','NODE SECURITY']
 };
 const body={
  Arasaka:['CORPO INDEX +2.8%','SECURITY CONTRACTS ACTIVE','NIGHT CITY DIVISION ONLINE','DATA VAULT STATUS: NOMINAL'],
  Militech:['DEFENSE INDEX +4.1%','FIELD CONTRACTS ACTIVE','TACTICAL GRID ONLINE','ARMAMENT NETWORK: NOMINAL'],
  KangTao:['SMARTTECH INDEX +3.6%','LOGISTICS ROUTES ACTIVE','WEAPON CLOUD ONLINE','DISTRIBUTION NODE: NOMINAL'],
  Biotechnica:['BIO-INDEX +1.9%','R&D CHANNEL ACTIVE','MEDICAL GRID ONLINE','RESEARCH NODE: NOMINAL'],
  Netwatch:['NET-INDEX +0.8%','ICE RESPONSE ACTIVE','BLACKWALL MONITOR ONLINE','NODE INTEGRITY: NOMINAL']
 };
 const names=data[name]||data.Arasaka,lines=body[name]||body.Arasaka;
 ['corpStreamLeft','corpStreamRight'].forEach((id,side)=>{
  const el=$(id); if(!el)return; el.innerHTML='';
  for(let i=0;i<5;i++){
   const n=document.createElement('div');
   if(i===2){
    n.className='corp-adcard';
    n.innerHTML=corpAdMarkup(name,i).replace(/^<div class="corp-adcard">|<\\\/div>$/g,'');
   } else {
    const j=i>2?i-1:i;
    n.className='corp-news';
    n.innerHTML=`<div class="corp-brand-glyph">${corpEmblemSvg(name)}</div><div class="corp-brand-code">NC // ${String(7+j).padStart(2,'0')}</div><div class="corp-news-head"><div class="corp-news-brand"><span>${names[(j+side)%names.length]}</span></div><span class="corp-news-tag">LIVE</span></div><div class="corp-news-line"></div><div class="corp-news-body"><strong>${lines[(j+side)%lines.length]}</strong><br>DEVICE_OVERVIEW // SECURE_LINK<br>STATUS: ONLINE · CHANNEL: ${j%2?'SYNC':'STREAM'}</div><div class="corp-news-meta"><span><i class="corp-dot"></i>NC // ${String(7+j).padStart(2,'0')}</span><span>${j%2?'SYNC':'STREAM'}</span></div><div class="corp-news-ghost">${name==='KangTao'?'KANG':name.toUpperCase().slice(0,4)}</div>`;
   }
   n.style.animationDelay=(-i*8.4-side*4.2)+'s';
   el.appendChild(n);
  }
  for(let i=0;i<3;i++){const p=document.createElement('div');p.className='corp-pulse';p.style.animationDelay=(-i*2.7-side*1.2)+'s';el.appendChild(p)}
 });
}

function showAchievement(def){
 window.__activeAchievement=def;
 const ov=$('achievement-overlay');if(!ov)return;
 const prog=$('achRewardProgress'),pct=$('achRewardPercent'),hint=$('achRewardHint');
 $('achRewardIcon').innerHTML=achievementIconSvg(def.icon);
 $('achRewardName').textContent=def.name;$('achRewardDesc').textContent=def.desc;
 $('achRewardRarity').textContent=def.rarity;$('achRewardCode').textContent=def.code;
 ov.classList.remove('show','complete');
 if(prog)prog.style.width='0%';if(pct)pct.textContent='0%';
 if(hint)hint.textContent='СИНХРОНИЗАЦИЯ НАГРАДЫ...';
 void ov.offsetWidth;ov.classList.add('show');ov.setAttribute('aria-hidden','false');achievementPlaying=true;
 renderCorpStreams();playAchievementSound();
 requestAnimationFrame(()=>{
  requestAnimationFrame(()=>{
   if(prog)prog.style.width='100%';
   const started=performance.now();
   const tick=now=>{
    const q=Math.min(1,(now-started)/1750),eased=1-Math.pow(1-q,3);
    if(pct)pct.textContent=Math.round(eased*100)+'%';
    if(q<1)requestAnimationFrame(tick);
   };
   requestAnimationFrame(tick);
   setTimeout(()=>{ov.classList.add('complete');if(hint)hint.textContent='НАЖМИТЕ КЛАВИШУ ИЛИ КЛИКНИТЕ ДЛЯ ПРОДОЛЖЕНИЯ'},1780);
  });
 });
}
function closeAchievement(){const ov=$('achievement-overlay');if(!ov)return;ov.classList.remove('show');ov.setAttribute('aria-hidden','true');achievementPlaying=false;window.__activeAchievement=null;setTimeout(playNextAchievement,80)}
function playNextAchievement(){if(achievementPlaying||!achievementQueue.length)return;showAchievement(achievementQueue.shift())}
function checkAchievements({animate=true,bootstrap=false}={}){const fresh=[],sig=achievementDataSignature();achievementState.revoked=achievementState.revoked||{};achievementDefs.forEach(d=>{if(achievementEarned(d.id))return;if(achievementState.revoked[d.id]===sig)return;if(!achievementPrereqsMet(d))return;if(d.check()){achievementState.earned.push(d.id);achievementState.seen[d.id]=new Date().toISOString();delete achievementState.revoked[d.id];fresh.push(d)}});if(fresh.length){saveAchievements();if(animate&&!bootstrap){achievementQueue.push(...fresh);playNextAchievement()}}}
function initAchievementState(){achievementState=readJSON(ACH_KEY,{earned:[],seen:{},revoked:{}});if(!Array.isArray(achievementState.earned))achievementState.earned=[];if(!achievementState.seen||typeof achievementState.seen!=='object')achievementState.seen={};if(!achievementState.revoked||typeof achievementState.revoked!=='object')achievementState.revoked={};if(!localStorage.getItem(ACH_BOOTSTRAP_KEY)){checkAchievements({animate:false,bootstrap:true});localStorage.setItem(ACH_BOOTSTRAP_KEY,'1')}else{checkAchievements({animate:false})}}


