/* ARASAKA STUDY // PROFILE + XP */
function currentCorpTheme(){return localStorage.getItem('studyTheme')||'Arasaka'}
const PROFILE_KEY='studyAnalyticsProfileV2';
const PROFILE_DEFAULT={nickname:'STUDENT',avatar:'',profileId:'NC-0001'};
function profileData(){const p=readJSON(PROFILE_KEY,PROFILE_DEFAULT);return {...PROFILE_DEFAULT,...p};}
function saveProfileData(p){localStorage.setItem(PROFILE_KEY,JSON.stringify({...PROFILE_DEFAULT,...p}));}
function currentProfileCorpTheme(){return localStorage.getItem('studyTheme')||'Arasaka'}
function corpProfileConfig(){
 const map={
  Arasaka:{name:'ARASAKA',tagline:'PRECISION · DISCIPLINE · CONTROL',doctrine:'ACADEMIC PRECISION',network:'NC / SECURE',signal:'RISING',rankSuffix:'OPERATIVE',brand:'ARASAKA CORP',sub:'STUDY DIVISION · 11 класс · BY-10'},
  Militech:{name:'MILITECH',tagline:'PERFORMANCE · FORCE · EXECUTION',doctrine:'PERFORMANCE PROTOCOL',network:'MIL / TACTICAL',signal:'COMBAT-READY',rankSuffix:'FIELD AGENT',brand:'MILITECH CORP',sub:'TACTICAL EDUCATION // 11 класс'},
  KangTao:{name:'KANG TAO',tagline:'TECHNOLOGY · SPEED · INNOVATION',doctrine:'NEURAL OPTIMIZATION',network:'KT / QUANTUM',signal:'OPTIMIZED',rankSuffix:'TECH OPERATIVE',brand:'KANG TAO',sub:'TECH DIVISION · 11 класс · NC'},
  Biotechnica:{name:'BIOTECHNICA',tagline:'GROWTH · BIO-SYSTEMS · ADAPTATION',doctrine:'SUSTAINED GROWTH',network:'BIO / RESEARCH',signal:'ADAPTING',rankSuffix:'RESEARCH CLASS',brand:'BIOTECHNICA',sub:'BIO-EDUCATION DIVISION · 11 класс'},
  Netwatch:{name:'NETWATCH',tagline:'INTELLIGENCE · TRACE · OVERSIGHT',doctrine:'DATA INTELLIGENCE',network:'NW / BLACKWALL',signal:'MONITORED',rankSuffix:'NET OPERATIVE',brand:'NETWATCH',sub:'NETWORK SECURITY · 11 класс'}
 };
 return map[currentCorpTheme()]||map.Arasaka;
}
function xpNeedForLevel(level){return Math.round(400+(Math.max(1,level)-1)*125)}
function levelProgressFromXp(xp){let level=1,spent=0,need=xpNeedForLevel(level);while(xp>=spent+need&&level<999){spent+=need;level++;need=xpNeedForLevel(level)}const inLevel=Math.max(0,xp-spent);return{level,spent,need,inLevel,pct:Math.min(100,inLevel/need*100),totalToNext:spent+need}}
function profileStats(){
 const core=coreGrades().slice().sort((a,b)=>String(a.date).localeCompare(String(b.date))||String(a.id).localeCompare(String(b.id)));
 const avg=average(core); const high=core.filter(x=>x.score>=8).length; const perfect=core.filter(x=>x.score===10).length; const exams=allData.filter(x=>isExamType(x.type));
 const uniqueSubjects=new Set(core.map(x=>x.subject)).size; const activeDays=new Set(core.map(x=>x.date)).size; const streak=typeof currentStreak==='function'?currentStreak():0; const earnedDefs=achievementDefs.filter(a=>achievementEarned(a.id));
 const rarityXp={COMMON:45,UNCOMMON:65,RARE:95,EPIC:140,LEGENDARY:220};
 const gradesXp=core.length*12, highXp=high*6, perfectXp=perfect*10, examXp=exams.reduce((sum,x)=>sum+25+Math.round(Math.max(0,Math.min(100,x.score))/20),0), subjectXp=uniqueSubjects*18, activityXp=Math.min(activeDays*3,90), streakXp=Math.min(streak*12,240);
 const achievementXp=earnedDefs.reduce((sum,a)=>sum+(rarityXp[a.rarity]||60),0);
 let goalXp=0;try{goalXp=subjects.reduce((sum,s)=>{const arr=core.filter(x=>x.subject===s);const target=Number(goals[s]||8);return sum+(arr.length&&average(arr)>=target?45:0)},0)}catch{}
 const qualityMilestones=(avg>=8?60:0)+(avg>=9?120:0)+(avg>=9.5?180:0);
 const missionXp=typeof missionRewardLedger==='function'?missionRewardLedger():0; const xp=gradesXp+highXp+perfectXp+examXp+subjectXp+activityXp+streakXp+achievementXp+goalXp+qualityMilestones+missionXp;
 const lp=levelProgressFromXp(xp);
 const cred=Math.max(0,Math.min(100,core.length*1.5+high*1.7+perfect*2.5+earnedDefs.length*3+uniqueSubjects*1.5+Math.min(streak,14)*1.8+(avg>=8?8:0)+(avg>=9?10:0)));
 let rank='NOVICE'; if(cred>=20)rank='TRAINEE'; if(cred>=40)rank='OPERATIVE'; if(cred>=60)rank='ELITE'; if(cred>=80)rank='CLASS-A'; if(cred>=95)rank='LEGEND';
 return {coreCount:core.length,avg,high,perfect,exams,uniqueSubjects,activeDays,streak,earned:earnedDefs.length,xp,cred,rank,gradesXp,highXp,perfectXp,examXp,subjectXp,activityXp,streakXp,achievementXp,goalXp,qualityMilestones,missionXp,...lp};
}
function applyAvatarPreview(containerId,imgId,fallbackId,data){const box=$(containerId),img=$(imgId),fallback=$(fallbackId);if(!box||!img||!fallback)return;if(data){img.src=data;box.classList.add('has-image')}else{img.removeAttribute('src');box.classList.remove('has-image')}}
function renderProfile(){
 const p=profileStats(),u=profileData(),c=corpProfileConfig();
 const sub=p.rank+' // NIGHT CITY EDUCATION NETWORK';
 $('profileLevelStat').textContent=p.level; $('profileAvgStat').textContent=p.avg?p.avg.toFixed(2):'—'; $('profileCredStat').textContent=Math.round(p.cred)+'%';
 $('profileLevel').innerHTML=`${p.level} <small>LVL</small>`; $('profileXpPct').textContent=Math.round(p.pct)+'%';
 $('profileXpValue').textContent=`XP ${p.inLevel} / ${p.need}`; $('profileXpTotal').textContent=`TOTAL ${p.xp} XP`; $('profileXpToNext').textContent=`${p.need-p.inLevel} XP TO NEXT LEVEL`;
 $('profileXpBar').style.width=p.pct+'%'; $('profileXpRing').style.setProperty('--xp-angle',(p.pct*3.6)+'deg');
 $('profileCorpName').textContent=c.name; $('profileCorpRank').textContent=`${p.rank} // ${c.rankSuffix}`; $('profileCredLabel').textContent=Math.round(p.cred)+'%'; $('profileCredBar').style.width=p.cred+'%';
 $('profileSubline').textContent=`${sub} · ${p.coreCount} CORE GRADES · ${p.earned} ACHIEVEMENTS`; $('profileIdCode').textContent=`ID // ${u.profileId}`;
 document.querySelector('.profile-name').textContent=u.nickname||'STUDENT';
 $('profileXpBreakdown').innerHTML=[['CORE GRADES',p.gradesXp],['HIGH GRADE BONUS',p.highXp],['PERFECT GRADE BONUS',p.perfectXp],['EXAM OPERATIONS',p.examXp],['UNIQUE SUBJECTS',p.subjectXp],['ACTIVITY DAYS',p.activityXp],['STREAK BONUS',p.streakXp],['ACHIEVEMENT REWARD',p.achievementXp],['GOAL COMPLETION',p.goalXp],['PERFORMANCE MILESTONE',p.qualityMilestones],['MISSION REWARDS',p.missionXp]].filter(x=>x[1]>0).map(([k,v])=>`<div class="metric-row"><span class="profile-micro">${k}</span><strong class="profile-big">+${v}</strong></div>`).join('');
 $('profileStatus').innerHTML=`<div class="metric-row"><span class="profile-micro">CORP</span><strong>${c.name}</strong></div><div class="metric-row"><span class="profile-micro">DOCTRINE</span><strong>${c.doctrine}</strong></div><div class="metric-row"><span class="profile-micro">RANK</span><strong>${p.rank}</strong></div><div class="metric-row"><span class="profile-micro">STREAK</span><strong>${p.streak} DAYS</strong></div><div class="metric-row"><span class="profile-micro">SIGNAL</span><strong>${p.avg>=8.5?'RISING':p.avg>=7?'STABLE':'RECOVERING'}</strong></div><div class="metric-row"><span class="profile-micro">ACHIEVEMENTS</span><strong>${p.earned}/${achievementDefs.length}</strong></div>`;
 applyAvatarPreview('profileAvatar','profileAvatarImg','profileAvatarFallback',u.avatar);
 const meta=readJSON(PROFILE_KEY+'_level',null); if(!meta){localStorage.setItem(PROFILE_KEY+'_level',JSON.stringify({lastLevel:p.level}));$('profileLevelup').style.display='none'} else if(p.level>Number(meta.lastLevel||1)){localStorage.setItem(PROFILE_KEY+'_level',JSON.stringify({lastLevel:p.level}));$('profileLevelup').style.display='flex';setTimeout(()=>$('profileLevelup').style.display='none',4200);playProfileLevelUp();} else {$('profileLevelup').style.display='none'}
 renderCorpIdentity(c,p);
}
function renderCorpIdentity(c,p){
 const sig=$('corpHeroSigil'); if(sig)sig.innerHTML=corpEmblemSvg(currentProfileCorpTheme());
 const pairs=[['brandCorpName',c.brand],['brandCorpSub',c.sub],['corpHeroTitle',c.name],['corpHeroTagline',c.tagline],['corpHeroDoctrine',c.doctrine],['corpHeroNetwork',c.network],['corpHeroRank',p.rank],['corpHeroSignal',c.signal],['profileCorpName',c.name]];
 pairs.forEach(([id,val])=>{const el=$(id);if(el)el.textContent=val});
}
function playProfileLevelUp(){
 const box=$('profileLevelup'); if(!box)return; box.classList.remove('level-flash'); void box.offsetWidth; box.classList.add('level-flash');
 const C=window.AudioContext||window.webkitAudioContext; if(C){try{const ctx=new C(),o=ctx.createOscillator(),g=ctx.createGain();o.type='sawtooth';o.frequency.setValueAtTime(240,ctx.currentTime);o.frequency.exponentialRampToValueAtTime(680,ctx.currentTime+.38);g.gain.setValueAtTime(.001,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.05,ctx.currentTime+.03);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.5);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.52)}catch{}}
}

function bindProfileEditor(){
 const overlay=$('profileEditOverlay'); if(!overlay)return;
 const open=()=>{const u=profileData();$('profileNicknameInput').value=u.nickname||'';$('profileIdInput').value=u.profileId||'';applyAvatarPreview('profileEditPreview','profileEditPreviewImg','profileEditPreviewFallback',u.avatar);overlay.classList.add('open');overlay.setAttribute('aria-hidden','false')};
 const close=()=>{overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true')};
 $('profileEditBtn').onclick=open; $('profileAvatarEdit').onclick=open; $('profileEditClose').onclick=close; $('profileEditCancel').onclick=close; overlay.onclick=e=>{if(e.target===overlay)close()};
 $('profileAvatarPick').onclick=()=>$('profileAvatarFile').click();
 $('profileAvatarFile').onchange=async e=>{const file=e.target.files&&e.target.files[0];if(!file)return;try{$('profileEditPreviewImg').removeAttribute('src');const data=await compressProfileImage(file);applyAvatarPreview('profileEditPreview','profileEditPreviewImg','profileEditPreviewFallback',data);overlay.__pendingAvatar=data}catch{toast('Не удалось обработать изображение')}};
 $('profileEditSave').onclick=()=>{const nickname=($('profileNicknameInput').value||'STUDENT').trim().replace(/\s+/g,' ').slice(0,24)||'STUDENT';const profileId=($('profileIdInput').value||'NC-0001').trim().toUpperCase().replace(/[^A-Z0-9_-]/g,'').slice(0,16)||'NC-0001';const old=profileData();saveProfileData({nickname,profileId,avatar:overlay.__pendingAvatar!==undefined?overlay.__pendingAvatar:old.avatar});overlay.__pendingAvatar=undefined;close();renderProfile();toast('IDENTITY UPDATED // PROFILE SYNC COMPLETE')};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))close()});
}
function compressProfileImage(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=reject;reader.onload=()=>{const img=new Image();img.onerror=reject;img.onload=()=>{const max=512,scale=Math.min(1,max/img.width,max/img.height),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));const ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height);resolve(c.toDataURL('image/webp',.82))};img.src=reader.result};reader.readAsDataURL(file)})}
function openRadialFromHover(){document.querySelector('.tabs')?.classList.add('menu-open')}
function closeRadialFromLeave(){document.querySelector('.tabs')?.classList.remove('menu-open')}

