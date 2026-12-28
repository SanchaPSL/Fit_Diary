(function(g){
function empty(v){return v==null||v==='';}
function key(n){return String(n||'').trim().toLowerCase();}
var F={
 fill:function(days,date,e,i){var s=e.sets[i],m=g.FD59.match(g.FD59.prev(days,date,e.name),e.sets,i);if(!m)return;
  if(empty(s.w)&&!empty(m.w))s.w=m.w;if(empty(s.r)&&!empty(m.r))s.r=m.r;},
 record:function(days,date,e,s){var n=key(e.name),cur=g.FD59.orm(s.w,s.r),best=0;if(!n||s.wu||!cur)return null;
  function see(x){if(x!==s&&x.done&&!x.wu)best=Math.max(best,g.FD59.orm(x.w,x.r)||0);}
  Object.keys(days).forEach(function(k){if(k<date)(days[k].exercises||[]).forEach(function(q){if(key(q.name)===n)(q.sets||[]).forEach(see);});});
  e.sets.forEach(see);return best&&cur>best?cur:null;},
 done:function(days,date,e,i){var s=e.sets[i],v=s.done&&F.record(days,date,e,s),t=v&&g.document&&document.getElementById('sToast');if(!t)return;
  var en=false;try{en=localStorage.getItem('fd-lang')==='en';}catch(x){}
  t.textContent=(en?'New record: ':'Новый рекорд: ')+e.name+', '+(en?'est. 1RM ':'расчётный 1ПМ ')+v+(en?' kg':' кг');t.hidden=false;
  clearTimeout(F.t);F.t=setTimeout(function(){t.hidden=true;},3500);if(navigator.vibrate)navigator.vibrate([80,60,160]);}
};
g.FD68=F;if(typeof module!=='undefined')module.exports=F;
if(g.document){var lock,off;document.addEventListener('click',function(ev){
 if(!navigator.wakeLock||!ev.target.closest('[data-act="toggle"],[data-fdrest],[data-fdex]'))return;
 clearTimeout(off);if(!lock||lock.released)navigator.wakeLock.request('screen').then(function(l){lock=l;}).catch(function(){});
 off=setTimeout(function(){if(lock)lock.release();},600000);},true);}
})(typeof window!=='undefined'?window:globalThis);
if(typeof document!=='undefined')document.addEventListener('click',function(e){if(e.target.closest('#tabs [data-act="tab"]'))setTimeout(function(){scrollTo(0,0);},0);},true);
if(typeof document!=='undefined')new MutationObserver(function(){var b=document.getElementById('cBub');if(b&&/Тренировки на сегодня ещё нет/.test(b.textContent)&&document.querySelector('section.ex'))b.remove();}).observe(document.documentElement,{childList:true,subtree:true});
