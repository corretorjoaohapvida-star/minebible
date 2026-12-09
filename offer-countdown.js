(() => {
 'use strict';
 const timer=document.querySelector('#offer-countdown');
 if(!timer)return;
 const duration=12*60*1000;
 let deadline=Date.now()+duration;
 try{localStorage.removeItem('mini-bible-us-bf-12min-v1');}catch{}
 document.querySelectorAll('[data-purchase]').forEach(a=>{a.removeAttribute('aria-disabled');a.classList.remove('offer-expired');});
 function tick(){
  let left=Math.ceil((deadline-Date.now())/1000);
  if(left<=0){deadline=Date.now()+duration;left=duration/1000;}
  timer.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
 }
 tick();setInterval(tick,1000);
})();
