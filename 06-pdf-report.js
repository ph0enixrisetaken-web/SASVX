/* ARASAKA STUDY // CORPORATE REPORT EXPORT v2
   High-fidelity ARASAKA / corp-styled PDF report. The browser renders the report first,
   then html2canvas + jsPDF captures each A4 page. Libraries stay lazy-loaded. */
(function(){
  let libsPromise=null;
  function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=resolve;s.onerror=reject;document.head.appendChild(s)})}
  function ensurePdfLibsLoaded(){
    if(window.jspdf&&window.html2canvas)return Promise.resolve();
    if(libsPromise)return libsPromise;
    const h=['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'];
    const j=['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'];
    async function loadAny(list){for(const src of list){try{await loadScript(src);return}catch(e){}}throw new Error('load failed')}
    libsPromise=(async()=>{if(!window.html2canvas)await loadAny(h);if(!window.jspdf)await loadAny(j);if(!window.html2canvas||!window.jspdf)throw new Error('PDF libraries unavailable')})();
    return libsPromise;
  }
  const esc=s=>escapeHtml(String(s==null?'':s));
  const css=(a,b,bg,bg2)=>`
    *{box-sizing:border-box}
    .ar{width:794px;min-height:1123px;background:${bg};color:#f5f2f2;font-family:Arial,"Segoe UI",sans-serif;position:relative;overflow:hidden;border:1px solid ${a}55}
    .ar:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(255,255,255,.025) 0,rgba(255,255,255,.025) 1px,transparent 1px,transparent 4px);pointer-events:none;opacity:.38}
    .ar:after{content:"";position:absolute;inset:0;background:radial-gradient(650px 320px at 0 0,${a}1c,transparent 70%),radial-gradient(520px 360px at 100% 100%,${b}12,transparent 70%);pointer-events:none}
    .frame{position:relative;margin:24px;border:1px solid ${a}55;min-height:1075px;padding:28px;overflow:hidden}
    .corner{position:absolute;width:34px;height:34px;border-color:${a};border-style:solid;opacity:.9}.c1{left:-1px;top:-1px;border-width:3px 0 0 3px}.c2{right:-1px;top:-1px;border-width:3px 3px 0 0}.c3{left:-1px;bottom:-1px;border-width:0 0 3px 3px}.c4{right:-1px;bottom:-1px;border-width:0 3px 3px 0}
    .top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;border-bottom:2px solid ${a};padding-bottom:18px;margin-bottom:20px}
    .eyebrow{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:${b};font-weight:800}.title{font-size:30px;font-weight:900;letter-spacing:.05em;text-transform:uppercase;margin-top:4px}.jp{font-size:16px;letter-spacing:.18em;color:${a};font-weight:900;margin-top:5px}.meta{font-size:10px;color:#8f8786;margin-top:8px;letter-spacing:.08em;text-transform:uppercase}
    .sigil{width:104px;height:104px;display:grid;place-items:center;border:1px solid ${a}66;background:linear-gradient(135deg,${a}10,${b}08);clip-path:polygon(9px 0,calc(100% - 9px) 0,100% 9px,100% calc(100% - 9px),calc(100% - 9px) 100%,9px 100%,0 calc(100% - 9px),0 9px);box-shadow:0 0 35px ${a}18}.sigil svg{width:76px;height:76px;stroke:${a};fill:none;stroke-width:1.7}
    .status-strip{display:grid;grid-template-columns:1.1fr 1fr 1fr 1fr;gap:8px;margin-bottom:20px}.stat{padding:12px;background:${bg2};border:1px solid ${a}38;position:relative}.stat:before{content:"";position:absolute;top:0;left:0;width:36px;height:2px;background:${a}}.sl{font-size:9px;color:#817876;text-transform:uppercase;letter-spacing:.12em}.sv{font-size:21px;font-weight:900;margin-top:5px}.ss{font-size:9px;color:${b};margin-top:4px;text-transform:uppercase}
    .section{margin-top:18px}.section-head{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;border-bottom:1px solid ${a}38;padding-bottom:7px;margin-bottom:10px}.section-title{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:#fff;font-weight:900}.section-code{font-size:9px;color:${b};font-family:monospace}
    .grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.panel{background:${bg2};border:1px solid ${a}28;padding:13px}.mono{font-family:Consolas,"Courier New",monospace}.small{font-size:10px;color:#9c9391;line-height:1.5}.bar{height:7px;background:#171316;margin-top:8px;overflow:hidden;border:1px solid ${a}22}.bar i{display:block;height:100%;background:linear-gradient(90deg,${a},${b})}.metric-row{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid ${a}16;font-size:10px}.metric-row:last-child{border-bottom:0}.metric-row span{color:#8e8684}.metric-row strong{color:#fff}
    .table{width:100%;border-collapse:collapse;font-size:10px}.table th,.table td{padding:8px 7px;border-bottom:1px solid ${a}20;text-align:left}.table th{color:${b};font-size:9px;text-transform:uppercase;letter-spacing:.1em}.badge{display:inline-flex;padding:3px 6px;border:1px solid ${a}38;color:#fff;background:${a}12;font-size:8px;text-transform:uppercase;letter-spacing:.08em}.node{display:grid;grid-template-columns:26px 1fr auto;gap:9px;align-items:center;padding:9px 0;border-bottom:1px solid ${a}18}.node:last-child{border-bottom:0}.node-icon{width:26px;height:26px;display:grid;place-items:center;border:1px solid ${a}44;color:${a};clip-path:polygon(5px 0,100% 0,100% calc(100% - 5px),calc(100% - 5px) 100%,0 100%,0 5px)}.node-icon svg{width:16px;height:16px}.footer{position:absolute;left:28px;right:28px;bottom:18px;border-top:1px solid ${a}32;padding-top:8px;display:flex;justify-content:space-between;font-size:8px;color:#625a59;text-transform:uppercase;letter-spacing:.08em}
    .watermark{position:absolute;right:18px;bottom:70px;font-size:64px;font-weight:900;color:${a};opacity:.035;transform:rotate(-18deg);letter-spacing:.05em}.class{color:${a};border:1px solid ${a}55;padding:5px 8px;font-size:8px;text-transform:uppercase;letter-spacing:.14em}.avatar{width:74px;height:74px;object-fit:cover;border:1px solid ${a}55;filter:saturate(.8) contrast(1.05)}
  `;
  function pageShell(inner,colors,idx,total){const [a,b,bg,bg2]=colors;return `<div class="ar"><div class="frame"><span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span>${inner}<div class="watermark">${esc(colors[4]||'ARASAKA')}</div><div class="footer"><span>ARASAKA CORPORATION // STUDY DIVISION // 学習管理部</span><span>NC-EDU // ${idx}/${total}</span></div></div></div>`}
  function buildPages(){
    const p=profileStats(),u=profileData(),c=corpProfileConfig(),themeName=currentCorpTheme();
    const t=themes[themeName]||themes.Arasaka; const a=t.a,b=t.b,bg=t.bg,bg2=t.bg2;
    const colors=[a,b,bg,bg2,c.name];
    const core=coreGrades(), bySubject=subjects.map(s=>{const arr=data.filter(x=>x.subject===s);return{s,arr,av:average(arr)}}).filter(x=>x.arr.length).sort((x,y)=>y.av-x.av);
    const earnedDefs=achievementDefs.filter(x=>achievementEarned(x.id));
    const goalsRows=subjects.filter(s=>goals[s]).map(s=>{const arr=data.filter(x=>x.subject===s),av=average(arr),target=Number(goals[s]);return{s,av,target,gap:target-av}});
    const best=bySubject.slice(0,3), weak=bySubject.slice().reverse().slice(0,3);
    const avatar=u.avatar?`<img class="avatar" src="${esc(u.avatar)}">`:'';
    const sigil=typeof corpEmblemSvg==='function'?corpEmblemSvg(themeName):'';
    const page1=pageShell(`
      <div class="top"><div><div class="eyebrow">${esc(c.brand)} // EDUCATION NETWORK</div><div class="title">ACADEMIC PERFORMANCE REPORT</div><div class="jp">学習成績報告書 // 学習管理部</div><div class="meta">SECURITY: INTERNAL · OPERATOR: ${esc(u.nickname||'STUDENT')} · ID: ${esc(u.profileId||'NC-0001')}</div></div><div class="sigil">${sigil}</div></div>
      <div class="status-strip">
        <div class="stat"><div class="sl">Operator Level</div><div class="sv">${p.level}</div><div class="ss">${esc(p.rank)} // ${esc(c.rankSuffix)}</div></div>
        <div class="stat"><div class="sl">Average Score</div><div class="sv">${p.avg?p.avg.toFixed(2):'—'}</div><div class="ss">ACADEMIC INDEX</div></div>
        <div class="stat"><div class="sl">Street Cred</div><div class="sv">${Math.round(p.cred)}%</div><div class="ss">CORPORATE REP</div></div>
        <div class="stat"><div class="sl">XP</div><div class="sv">${p.xp}</div><div class="ss">LVL ${p.level} PROGRESSION</div></div>
      </div>
      <div class="grid2">
        <div class="panel"><div class="section-title">Operator Identity</div><div style="display:flex;gap:12px;align-items:center;margin-top:12px">${avatar||`<div class="avatar" style="display:grid;place-items:center;color:${a};font-size:24px;font-weight:900">${esc((u.nickname||'S').slice(0,1).toUpperCase())}</div>`}<div><div style="font-size:17px;font-weight:900">${esc(u.nickname||'STUDENT')}</div><div class="small mono">${esc(u.profileId||'NC-0001')}</div><div class="small">${esc(c.tagline)}</div></div></div></div>
        <div class="panel"><div class="section-title">Corporate Directive</div><div style="font-size:18px;font-weight:900;margin-top:10px;color:${a}">${esc(c.name)}</div><div class="small" style="margin-top:4px">${esc(c.doctrine)}</div><div class="metric-row" style="margin-top:8px"><span>NETWORK</span><strong>${esc(c.network)}</strong></div><div class="metric-row"><span>SIGNAL</span><strong>${esc(c.signal)}</strong></div></div>
      </div>
      <div class="section"><div class="section-head"><div class="section-title">Progression // XP Status</div><div class="section-code mono">XP-${String(p.xp).padStart(6,'0')}</div></div><div class="panel"><div class="metric-row"><span>LEVEL</span><strong>${p.level}</strong></div><div class="metric-row"><span>CURRENT XP</span><strong>${p.inLevel} / ${p.need}</strong></div><div class="bar"><i style="width:${p.pct}%"></i></div><div class="small" style="margin-top:7px">${p.need-p.inLevel} XP TO NEXT LEVEL · ${Math.round(p.pct)}% SYNCHRONIZED</div></div></div>
      <div class="section"><div class="section-head"><div class="section-title">Performance Summary</div><div class="section-code mono">SUMMARY-A</div></div><div class="grid2"><div class="panel">${[['Core grades',p.coreCount],['High grades ≥8',p.high],['Perfect grades',p.perfect],['Active study days',p.activeDays],['Current streak',p.streak+' days']].map(x=>`<div class="metric-row"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join('')}</div><div class="panel">${[['Best subject',best[0]?best[0].s:'—'],['Lowest subject',weak[0]?weak[0].s:'—'],['Subjects covered',p.uniqueSubjects],['Achievements',p.earned+'/'+achievementDefs.length],['Exam results',p.exams.length]].map(x=>`<div class="metric-row"><span>${x[0]}</span><strong>${esc(x[1])}</strong></div>`).join('')}</div></div></div>
    `,colors,1,3);

    const page2=pageShell(`
      <div class="top"><div><div class="eyebrow">${esc(c.brand)} // ACADEMIC INTELLIGENCE</div><div class="title">SUBJECT PERFORMANCE MATRIX</div><div class="jp">教科別解析 // 成績分析</div><div class="meta">QUARTER FILTER: ${esc(activeQuarter==='all'?'FULL YEAR':activeQuarter)} · DATASET: ${core.length} CORE GRADES</div></div><div class="class">CONFIDENTIAL // INTERNAL</div></div>
      <div class="section"><div class="section-head"><div class="section-title">Subject Average Matrix</div><div class="section-code mono">MATRIX-01</div></div><table class="table"><thead><tr><th>#</th><th>SUBJECT</th><th>COUNT</th><th>AVERAGE</th><th>STATUS</th><th>PROGRESS</th></tr></thead><tbody>${bySubject.map((x,i)=>{const band=bandFor(x.av);return `<tr><td>${String(i+1).padStart(2,'0')}</td><td>${esc(x.s)}</td><td>${x.arr.length}</td><td style="font-weight:900;color:${band.color}">${x.av.toFixed(2)}</td><td><span class="badge" style="border-color:${band.color}55;color:${band.color}">${esc(band.label)}</span></td><td><div class="bar"><i style="width:${Math.max(4,Math.min(100,x.av*10))}%"></i></div></td></tr>`}).join('')}</tbody></table></div>
      <div class="grid2 section"><div class="panel"><div class="section-title">Top Performance</div>${best.map((x,i)=>`<div class="metric-row"><span>${i+1}. ${esc(x.s)}</span><strong>${x.av.toFixed(2)}</strong></div>`).join('')||'<div class="small">No data.</div>'}</div><div class="panel"><div class="section-title">Risk Watch</div>${weak.map((x,i)=>`<div class="metric-row"><span>${i+1}. ${esc(x.s)}</span><strong style="color:#ff7b86">${x.av.toFixed(2)}</strong></div>`).join('')||'<div class="small">No data.</div>'}</div></div>
      <div class="section"><div class="section-head"><div class="section-title">Goals // Strategic Targets</div><div class="section-code mono">TARGET-02</div></div><div class="panel">${goalsRows.length?goalsRows.map(g=>{const pct=g.av?Math.min(100,g.av/g.target*100):0;const done=g.gap<=0;return `<div class="metric-row"><span>${esc(g.s)}</span><strong>${g.av?g.av.toFixed(2):'—'} / ${g.target.toFixed(1)}</strong></div><div class="bar" style="margin-bottom:9px"><i style="width:${pct}%;background:linear-gradient(90deg,${done?'#1fe08a':a},${done?'#7cffb2':b})"></i></div>`}).join(''):'<div class="small">No configured goals.</div>'}</div></div>
      <div class="section"><div class="section-head"><div class="section-title">Analyst Note</div><div class="section-code mono">TRACE-03</div></div><div class="panel"><div class="small" style="font-size:11px">System assessment: ${p.avg>=8.5?'performance is trending at a high level with strong academic stability.':p.avg>=7?'performance is stable; targeted improvement of weaker subjects is recommended.':'recovery protocol advised; prioritize the weakest subjects and maintain a consistent streak.'}</div><div class="metric-row" style="margin-top:8px"><span>RECOMMENDED DIRECTIVE</span><strong>${p.avg>=8.5?'MAINTAIN PRECISION':'RAISE LOWEST INDEX'}</strong></div></div></div>
    `,colors,2,3);

    const page3=pageShell(`
      <div class="top"><div><div class="eyebrow">${esc(c.brand)} // SECURITY ARCHIVE</div><div class="title">ACHIEVEMENT & ACTIVITY DOSSIER</div><div class="jp">達成記録 // 作戦ログ</div><div class="meta">ARCHIVE STATUS: ${p.earned?'ACTIVE':'EMPTY'} · CLASSIFICATION: ${esc(p.rank)}</div></div><div class="sigil">${sigil}</div></div>
      <div class="section"><div class="section-head"><div class="section-title">Unlocked Achievements</div><div class="section-code mono">NODE-${String(p.earned).padStart(3,'0')}</div></div><div class="panel">${earnedDefs.length?earnedDefs.map(d=>`<div class="node"><div class="node-icon">${achievementIconSvg(d.icon)}</div><div><div style="font-size:10px;font-weight:900">${esc(d.name)}</div><div class="small mono">${esc(d.code)} · ${esc(d.branch||'ARCHIVE')}</div></div><span class="badge" style="border-color:${a}55;color:${a}">${esc(d.rarity)}</span></div>`).join(''):'<div class="small">No achievements unlocked.</div>'}</div></div>
      <div class="section"><div class="section-head"><div class="section-title">XP Attribution</div><div class="section-code mono">XP-TRACE</div></div><div class="panel">${[['CORE GRADES',p.gradesXp],['HIGH GRADE BONUS',p.highXp],['PERFECT GRADE BONUS',p.perfectXp],['EXAM OPERATIONS',p.examXp],['UNIQUE SUBJECTS',p.subjectXp],['ACTIVITY DAYS',p.activityXp],['STREAK BONUS',p.streakXp],['ACHIEVEMENT REWARD',p.achievementXp],['GOAL COMPLETION',p.goalXp],['PERFORMANCE MILESTONE',p.qualityMilestones]].filter(x=>x[1]>0).map(x=>`<div class="metric-row"><span>${x[0]}</span><strong>+${x[1]} XP</strong></div>`).join('')}</div></div>
      <div class="section"><div class="section-head"><div class="section-title">Activity Snapshot</div><div class="section-code mono">LOG-04</div></div><div class="panel">${sortedAllData().slice().sort((x,y)=>String(y.date).localeCompare(String(x.date))).slice(0,10).map(x=>`<div class="metric-row"><span>${esc(x.date)} · ${esc(x.subject)}</span><strong>${esc(x.type)} // ${x.score}</strong></div>`).join('')||'<div class="small">No activity recorded.</div>'}</div></div>
      <div class="section"><div class="panel" style="text-align:center;padding:18px;background:linear-gradient(135deg,${a}0e,${b}08);border-color:${a}55"><div class="jp" style="font-size:18px">未来は設計される</div><div style="font-size:20px;font-weight:900;margin-top:6px">THE FUTURE IS ENGINEERED.</div><div class="small" style="margin-top:6px">${esc(c.brand)} // STUDY DIVISION // NIGHT CITY EDUCATION NETWORK</div></div></div>
    `,colors,3,3);
    return [page1,page2,page3];
  }
  async function exportReportPdf(){
    const btn=$('pdfReportBtn');
    let host=null;
    try{
      if(btn){btn.disabled=true;btn.dataset.origHtml=btn.innerHTML;btn.innerHTML='Генерация…'}
      toast('ARASAKA CORPORATE REPORT // подготовка досье...');
      await ensurePdfLibsLoaded();
      host=document.createElement('div');host.style.cssText='position:fixed;left:-100000px;top:0;z-index:-1;background:#000;display:flex;flex-direction:column;gap:30px;';
      const pages=buildPages();
      const shell=document.createElement('div');shell.innerHTML=`<style>${css((themes[currentCorpTheme()]||themes.Arasaka).a,(themes[currentCorpTheme()]||themes.Arasaka).b,(themes[currentCorpTheme()]||themes.Arasaka).bg,(themes[currentCorpTheme()]||themes.Arasaka).bg2)}</style>`+pages.join('');
      host.appendChild(shell);document.body.appendChild(host);
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const {jsPDF}=window.jspdf; const pdf=new jsPDF({unit:'pt',format:'a4',orientation:'portrait',compress:true});
      const pageNodes=[...shell.querySelectorAll('.ar')];
      for(let i=0;i<pageNodes.length;i++){
        const canvas=await window.html2canvas(pageNodes[i],{backgroundColor:(themes[currentCorpTheme()]||themes.Arasaka).bg,scale:1.6,useCORS:true,allowTaint:false,logging:false,imageTimeout:8000});
        const img=canvas.toDataURL('image/jpeg',0.94); const pageW=pdf.internal.pageSize.getWidth(), pageH=pdf.internal.pageSize.getHeight();
        if(i>0)pdf.addPage(); pdf.addImage(img,'JPEG',0,0,pageW,pageH,undefined,'FAST');
      }
      pdf.setProperties({title:`${corpProfileConfig().brand} // Academic Performance Report`,subject:'Study performance report',author:'ARASAKA Study Division'});
      pdf.save('arasaka-study-corporate-report-'+new Date().toISOString().slice(0,10)+'.pdf');
      toast('CORPORATE REPORT // PDF готов');
    }catch(err){console.error('PDF export failed:',err);toast('Не удалось сформировать корпоративный PDF — проверь интернет-соединение и попробуй снова')}finally{
      if(host&&host.parentNode)host.parentNode.removeChild(host);if(btn){btn.disabled=false;if(btn.dataset.origHtml)btn.innerHTML=btn.dataset.origHtml}
    }
  }
  window.exportReportPdf=exportReportPdf;
})();
