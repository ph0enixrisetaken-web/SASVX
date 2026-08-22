/* ARASAKA STUDY // REMINDER WIDGET
   Two independent layers, both optional and both safe if unsupported:
   1) An always-visible dashboard widget ("N days since your last grade") — no permissions needed.
   2) An opt-in browser Notification, checked on load and every few minutes while a tab stays open.
   Important honesty note: this is a static site with no server, so there is no true background
   push when the site is fully closed — the notification only fires while a tab is open (or was
   opened recently in that browser session). The in-page widget always works regardless. */
const REMINDER_KEY='studyReminderV1';
function reminderState(){return readJSON(REMINDER_KEY,{enabled:false,threshold:2,lastNotified:null})}
function saveReminderState(s){localStorage.setItem(REMINDER_KEY,JSON.stringify(s))}
function daysSinceLastGrade(){
  const arr=typeof sortedAllData==='function'?sortedAllData():[];
  if(!arr.length)return null;
  const last=new Date(arr[arr.length-1].date+'T00:00:00');
  const today=new Date();today.setHours(0,0,0,0);
  return Math.max(0,Math.round((today-last)/86400000));
}
function renderReminderWidget(){
  const box=$('reminderWidget'),title=$('reminderTitle'),text=$('reminderText'),btn=$('reminderEnableBtn');
  if(!box)return;
  const days=daysSinceLastGrade();
  if(days===null){box.style.display='none';return}
  box.style.display='';
  const s=reminderState();
  if(days===0){title.textContent='// STREAK ACTIVE';text.textContent='Сегодня уже есть новая оценка — протокол синхронизации в норме.'}
  else if(days<Number(s.threshold||2)){title.textContent='// STREAK MEMO';text.textContent=`${days} ${plural(days,'день','дня','дней')} без новой оценки — пока в пределах нормы.`}
  else{title.textContent='// SIGNAL LOST';text.textContent=`${days} ${plural(days,'день','дня','дней')} без новой оценки. Оператор, пора обновить данные.`}
  if(btn){
    const supported='Notification' in window;
    if(!supported){btn.style.display='none'}
    else if(s.enabled&&Notification.permission==='granted'){btn.textContent='🔔 Напоминания включены';btn.disabled=true}
    else{btn.style.display='';btn.disabled=false;btn.textContent='🔔 Включить напоминания'}
  }
}
function plural(n,one,few,many){const n10=n%10,n100=n%100;if(n10===1&&n100!==11)return one;if(n10>=2&&n10<=4&&(n100<10||n100>=20))return few;return many}
async function enableReminders(){
  if(!('Notification' in window)){toast('Браузер не поддерживает уведомления');return}
  let perm=Notification.permission;
  if(perm==='default')perm=await Notification.requestPermission();
  const s=reminderState();
  if(perm==='granted'){s.enabled=true;saveReminderState(s);toast('Напоминания включены — работают, пока вкладка открыта');checkReminderNotify(true)}
  else{s.enabled=false;saveReminderState(s);toast('Доступ к уведомлениям не дан — можно включить его в настройках браузера')}
  applyReminderToggleUI();renderReminderWidget();
}
function applyReminderToggleUI(){
  const t=$('reminderToggle');if(!t)return;
  const s=reminderState();const on=!!s.enabled&&'Notification' in window&&Notification.permission==='granted';
  t.dataset.on=String(on);t.setAttribute('aria-pressed',String(on));t.querySelector('span').textContent=on?'ACTIVATED':'DEACTIVATED';
  const th=$('reminderThreshold');if(th)th.value=s.threshold||2;
}
function checkReminderNotify(force){
  const s=reminderState();
  if(!s.enabled||!('Notification' in window)||Notification.permission!=='granted')return;
  const days=daysSinceLastGrade();if(days===null||days<Number(s.threshold||2))return;
  const today=new Date().toISOString().slice(0,10);
  if(!force&&s.lastNotified===today)return;
  try{
    new Notification('ARASAKA // STUDY DIVISION',{body:`${days} ${plural(days,'день','дня','дней')} без новой оценки. Пора обновить данные.`,tag:'arasaka-reminder'});
    s.lastNotified=today;saveReminderState(s);
  }catch(e){}
}
function bindReminders(){
  const btn=$('reminderEnableBtn');if(btn)btn.onclick=enableReminders;
  const toggle=$('reminderToggle');
  if(toggle)toggle.onclick=()=>{
    const s=reminderState();
    if(!s.enabled||Notification.permission!=='granted'){enableReminders();return}
    s.enabled=false;saveReminderState(s);applyReminderToggleUI();renderReminderWidget();toast('Напоминания выключены');
  };
  const th=$('reminderThreshold');
  if(th)th.onchange=()=>{const s=reminderState();s.threshold=Math.max(1,Math.min(14,Number(th.value)||2));saveReminderState(s);renderReminderWidget()};
  applyReminderToggleUI();
  checkReminderNotify(false);
  setInterval(()=>checkReminderNotify(false),30*60*1000);
}
