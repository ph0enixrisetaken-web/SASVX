/* ARASAKA STUDY // VOICE INPUT
   Lets the user say a number out loud instead of typing it into the score field.
   Uses the browser's built-in Web Speech API (SpeechRecognition). Not every browser
   supports it (notably Firefox / iOS Safari as of writing) — in that case the mic
   button quietly disables itself instead of breaking anything else on the page. */
(function(){
  const RU_NUMBER_WORDS={
    'ноль':0,'один':1,'одна':1,'два':2,'две':2,'три':3,'четыре':4,'пять':5,
    'шесть':6,'семь':7,'восемь':8,'девять':9,'десять':10,
    'одиннадцать':11,'двенадцать':12,'тринадцать':13,'четырнадцать':14,'пятнадцать':15,
    'шестнадцать':16,'семнадцать':17,'восемнадцать':18,'девятнадцать':19,'двадцать':20,
    'тридцать':30,'сорок':40,'пятьдесят':50,'шестьдесят':60,'семьдесят':70,'восемьдесят':80,
    'девяносто':90,'сто':100
  };
  function parseSpokenNumber(text){
    if(!text)return null;
    const clean=text.toLowerCase().trim();
    const digitMatch=clean.match(/\d+/);
    if(digitMatch)return parseInt(digitMatch[0],10);
    const words=clean.replace(/[^а-яё\s]/g,'').split(/\s+/).filter(Boolean);
    let total=null;
    for(const w of words){
      if(w in RU_NUMBER_WORDS){
        const v=RU_NUMBER_WORDS[w];
        total=(total===null)?v:(v>=20&&total<20?total+v:total+v);
      }
    }
    return total;
  }
  function supported(){return !!(window.SpeechRecognition||window.webkitSpeechRecognition)}
  function initVoiceInput(){
    const btn=document.getElementById('voiceScoreBtn'),scoreInput=document.getElementById('score');
    if(!btn||!scoreInput)return;
    if(!supported()){
      btn.disabled=true;btn.title='Голосовой ввод не поддерживается этим браузером';btn.classList.add('voice-unsupported');
      return;
    }
    const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
    let recognizing=false,recognition=null;
    function stop(){recognizing=false;btn.classList.remove('listening');try{recognition&&recognition.stop()}catch(e){}}
    btn.addEventListener('click',()=>{
      if(recognizing){stop();return}
      recognition=new Recognition();
      recognition.lang='ru-RU';recognition.continuous=false;recognition.interimResults=false;recognition.maxAlternatives=5;
      recognition.onstart=()=>{recognizing=true;btn.classList.add('listening');if(typeof toast==='function')toast('Слушаю... назовите балл');};
      recognition.onerror=(e)=>{
        stop();
        if(typeof toast!=='function')return;
        if(e.error==='not-allowed'||e.error==='service-not-allowed')toast('Нет доступа к микрофону — разреши его в настройках браузера');
        else if(e.error==='no-speech')toast('Не расслышал — попробуй ещё раз');
        else toast('Не удалось распознать голос');
      };
      recognition.onresult=(e)=>{
        const isExam=typeof isExamType==='function'&&isExamType($('type').value);
        const lo=isExam?0:1,hi=isExam?100:10;
        let value=null;
        for(let i=0;i<e.results[0].length;i++){
          const n=parseSpokenNumber(e.results[0][i].transcript);
          if(n!==null&&n>=lo&&n<=hi){value=n;break}
        }
        if(value===null){
          const n=parseSpokenNumber(e.results[0][0].transcript);
          if(n!==null)value=Math.max(lo,Math.min(hi,n));
        }
        if(value===null){if(typeof toast==='function')toast('Не удалось распознать число — введи вручную');return}
        scoreInput.value=value;
        scoreInput.dispatchEvent(new Event('input',{bubbles:true}));
        if(typeof toast==='function')toast('Распознано: '+value);
      };
      recognition.onend=stop;
      try{recognition.start()}catch(e){stop()}
    });
  }
  window.initVoiceInput=initVoiceInput;
})();
