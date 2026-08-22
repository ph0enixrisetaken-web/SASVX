/* ARASAKA STUDY // LAZY CHART LOADER */
(function(){
  let promise=null;
  const sources=[
    'https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.3/chart.umd.min.js'
  ];
  function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=()=>resolve();s.onerror=reject;document.head.appendChild(s)})}
  window.ensureChartsLoaded=function(){
    if(window.Chart)return Promise.resolve(window.Chart);
    if(promise)return promise;
    promise=(async()=>{
      for(const src of sources){try{await loadScript(src);if(window.Chart)return window.Chart}catch(e){}}
      throw new Error('Chart.js unavailable');
    })();
    return promise;
  };
})();
