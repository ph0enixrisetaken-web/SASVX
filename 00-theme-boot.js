
(function(){
  const THEME_BOOT={
    Arasaka:{a:'#ff0033',b:'#d4af37',bg:'#09080a',bg2:'#0d0a0b',label:'ARASAKA // SECURE STUDY DIVISION',corp:'ARASAKA CORP // SECURE NETWORK'},
    Militech:{a:'#0f6bff',b:'#c7cdd6',bg:'#04070d',bg2:'#080d16',label:'MILITECH // MILITARY DATA DIVISION',corp:'MILITECH // TACTICAL NETWORK'},
    KangTao:{a:'#ff2e2e',b:'#ffd166',bg:'#0a0403',bg2:'#140807',label:'KANG TAO // ADVANCED SYSTEMS',corp:'KANG TAO // ENCRYPTED NETWORK'},
    Biotechnica:{a:'#39ff6a',b:'#0fd6c8',bg:'#030806',bg2:'#07120e',label:'BIOTECHNICA // BIO-DATA CORE',corp:'BIOTECHNICA // RESEARCH NETWORK'},
    Netwatch:{a:'#00e5ff',b:'#7cffb2',bg:'#020a0c',bg2:'#061418',label:'NETWATCH // CYBERSPACE MONITORING',corp:'NETWATCH // SECURE MATRIX'},
    Zetatech:{a:'#a855f7',b:'#ff5fd1',bg:'#08040c',bg2:'#100816',label:'ZETATECH // DIGITAL SYSTEMS',corp:'ZETATECH // PRIVATE NETWORK'},
    SixthStreet:{a:'#ff7a00',b:'#ffd166',bg:'#0a0603',bg2:'#150c06',label:'SIXTH STREET // LOCAL SYSTEM',corp:'SIXTH STREET // ENCRYPTED CHANNEL'},
    Nightcorp:{a:'#8a94a6',b:'#00e5ff',bg:'#05070a',bg2:'#0a0f16',label:'NIGHT CORP // CLASSIFIED SYSTEM',corp:'NIGHT CORP // BLACK CHANNEL'}
  };
  const name=localStorage.getItem('studyTheme')||'Arasaka';
  const t=THEME_BOOT[name]||THEME_BOOT.Arasaka;
  const root=document.documentElement;
  const perf=(()=>{try{return JSON.parse(localStorage.getItem('studyPerformanceV1')||'{}')}catch{return{}}})();
  const seen=localStorage.getItem('studyBootSeenV1')==='1';
  if(perf.mode==='performance'){root.classList.add('visual-performance')}else if(perf.mode==='balanced'){root.classList.add('visual-balanced')}
  if(seen && perf.bootRepeat!==true){const early=document.getElementById('boot-screen');if(early){early.classList.add('boot-done')}return;}
  localStorage.setItem('studyBootSeenV1','1');
  root.style.setProperty('--accent',t.a);root.style.setProperty('--accent2',t.b);root.style.setProperty('--bg',t.bg);root.style.setProperty('--bg2',t.bg2);
  const boot=document.getElementById('boot-screen');
  document.getElementById('bootThemeLabel').textContent=t.label;document.getElementById('bootCorp').textContent=t.corp;
  const code=document.getElementById('bootCode');
  const snippets=[
    '<b>const</b> kernel = <em>await</em> system.boot();',
    'auth.<strong>handshake</strong>("secure://gateway");',
    '<b>if</b> (identity.valid) session.<strong>open</strong>();',
    'loadModule(<em>"neural.interface"</em>);',
    'cache.<strong>sync</strong>({mode:<em>"delta"</em>, secure:<b>true</b>});',
    '<b>for</b> (const node <em>of</em> network.nodes) node.connect();',
    'decrypt(stream, key).<strong>pipe</strong>(core);',
    'user.profile.status = <em>"VERIFIED"</em>;',
    'renderHUD({theme:<em>"ACTIVE"</em>});',
    'telemetry.<strong>push</strong>(packet.signature);',
    '<b>await</b> modules.<strong>initialize</strong>();',
    'security.level = <em>"MAXIMUM"</em>;',
    'channel.<strong>encrypt</strong>(session.token);',
    '<b>return</b> system.<em>status</em> === <strong>READY</strong>;',
    'process.queue.<strong>flush</strong>();',
    'memory.<strong>mount</strong>("/core/boot");',
    'protocol.<em>neural</em>.latency = 0.0004;',
    'gateway.<strong>route</strong>("STUDY-DIVISION");'
  ];
  let cols='';
  for(let c=0;c<4;c++){
    let lines=[]; for(let r=0;r<20;r++) lines.push((r%3===0?'':'    ')+snippets[(r+c*4)%snippets.length]);
    cols+='<div class="boot-col">'+lines.join('\n')+'</div>';
  }
  code.innerHTML=cols;
  const p=document.getElementById('bootProgress'), pct=document.getElementById('bootPercent'), stage=document.getElementById('bootStage'), con=document.getElementById('bootConsoleLeft'), clock=document.getElementById('bootClock');
  const stages=[
    [8,'ALLOCATING MEMORY...','> allocating secure memory blocks...'],[21,'VERIFYING IDENTITY...','> verifying operator credentials...'],[38,'MOUNTING DATA CORE...','> mounting encrypted data core...'],[56,'LOADING NEURAL MODULES...','> loading interface modules...'],[73,'SYNCHRONIZING NETWORK...','> synchronizing corporate network...'],[88,'ESTABLISHING SESSION...','> establishing secure session...'],[100,'SYSTEM READY','> session authorized // welcome back']
  ];
  const phaseData=[
    {id:1,from:0,to:34,title:'BIOS // HARDWARE HANDSHAKE',desc:'Verifying memory, kernel integrity and terminal bus.',readout:'CHECK 01 // PASSIVE SCAN',stage:'INITIALIZING SYSTEM...',console:'> bootloader online // scanning core devices'},
    {id:2,from:34,to:70,title:'CORP NETWORK // SECURE LINK',desc:'Negotiating encrypted node access and corporate routing.',readout:'CHECK 02 // LINK NEGOTIATED',stage:'ESTABLISHING CORPORATE LINK...',console:'> secure channel established // routing uplink'},
    {id:3,from:70,to:100,title:'USER LOAD // OPERATOR SESSION',desc:'Mounting profile, achievements and study telemetry.',readout:'CHECK 03 // PROFILE AUTHORIZED',stage:'LOADING USER PROFILE...',console:'> operator identity verified // preparing interface'}
  ];
  const phaseEls=[...document.querySelectorAll('#boot-screen .boot-phase')],phasePanel=document.getElementById('bootPhasePanel'),phaseTitle=document.getElementById('bootPhaseTitle'),phaseDesc=document.getElementById('bootPhaseDesc'),phaseReadout=document.getElementById('bootPhaseReadout');
  let lastPhase=0;
  function phaseFor(progress){return phaseData.find(x=>progress>=x.from&&progress<=x.to)||phaseData[2]}
  function updatePhase(progress){
    const ph=phaseFor(progress);
    if(ph.id!==lastPhase){lastPhase=ph.id;phaseEls.forEach((el,i)=>{el.classList.toggle('active',i===ph.id-1);el.classList.toggle('done',i<ph.id-1)});if(phasePanel){phasePanel.dataset.phase=String(ph.id)}if(phaseTitle)phaseTitle.textContent=ph.title;if(phaseDesc)phaseDesc.textContent=ph.desc;if(phaseReadout)phaseReadout.textContent=ph.readout}
  }
  let started=performance.now();
  function tick(now){
    const elapsed=now-started; let progress=Math.min(100,Math.floor(elapsed/42));
    let idx=stages.findIndex(x=>progress<x[0]); if(idx===-1) idx=stages.length-1; const current=stages[Math.max(0,idx)];
    const ph=phaseFor(progress);
    updatePhase(progress);
    p.style.width=progress+'%';pct.textContent=progress+'%';stage.textContent=(progress<100?ph.stage:current[1]);con.textContent=(progress<100?ph.console:current[2]);
    const d=new Date();clock.textContent=[d.getHours(),d.getMinutes(),d.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':');
    if(progress<100){requestAnimationFrame(tick)}else{stage.textContent='SYSTEM READY';con.textContent='> access granted // launch sequence complete';setTimeout(()=>{boot.classList.add('boot-exit');setTimeout(()=>boot.classList.add('boot-done'),700)},700)}
  }
  requestAnimationFrame(tick);
})();
