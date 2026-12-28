/* FD79: рецепты, повтор приёма пищи, живой сканер штрихкода, единые размеры */
(function(){
function el(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;if(t==='button')e.type='button';return e;}
function list(){try{return JSON.parse(localStorage.getItem('wd-recipes'))||[];}catch(e){return[];}}
function store(a){try{localStorage.setItem('wd-recipes',JSON.stringify(a));return true;}catch(e){return false;}}
var F=['k','p','f','c','grams'];
function sum(ms){var o={};F.forEach(function(f){var all=ms.every(function(m){return m[f]!=null;});o[f]=all?Math.round(ms.reduce(function(a,m){return a+ +m[f];},0)*10)/10:null;});return o;}
function copy(m){var o=Object.assign({},m);delete o.id;delete o.photo;return o;}
function mount(){var host=document.getElementById('meals');if(!host||!window.fdDay||document.getElementById('fd79'))return;
 if(!document.getElementById('mealForm'))return;var day=fdDay();if(!day)return;
 var box=el('div','c77');box.id='fd79';box.append(el('b','','Повтор и рецепты'));
 if(day.prev){var old=Object.values(day.days[day.prev].meals).filter(Boolean);
  var rep=el('button','btn','Повторить еду за '+day.prev.split('-').reverse().slice(0,2).join('.'));
  var pickBox=el('div');rep.onclick=function(){pickBox.textContent='';checks(pickBox,old,'Добавить выбранное',function(ms){ms.forEach(function(m){fdAddMeal(copy(m));});});};box.append(rep,pickBox);}
 if(day.meals.length){var mk=el('button','btn','Собрать рецепт из сегодняшней еды'),mb=el('div');
  mk.onclick=function(){mb.textContent='';var name=el('input','fld');name.placeholder='Название рецепта';name.maxLength=60;mb.append(name);
   checks(mb,day.meals,'Сохранить рецепт',function(ms){var n=name.value.trim();if(!n){name.focus();return;}var r=sum(ms);r.name=n;if(store(list().filter(function(x){return x.name!==n;}).concat([r]))){box.remove();mount();}});};box.append(mk,mb);}
 list().forEach(function(r){var row=el('div'),q=el('input','fld');q.inputMode='decimal';q.value='1';q.setAttribute('aria-label','Сколько порций: '+r.name);
  var add=el('button','btn primary','Добавить «'+r.name+'»'+(r.k==null?'':', '+Math.round(r.k)+' ккал')),del=el('button','link','Удалить рецепт');
  add.onclick=function(){var x=parseFloat(q.value.replace(',','.'));if(!(x>0&&x<=20)){q.focus();return;}var m={name:r.name+(x===1?'':' × '+x)};F.forEach(function(f){m[f]=r[f]==null?null:Math.round(r[f]*x*10)/10;});fdAddMeal(m);};
  del.onclick=function(){if(del.textContent!=='Точно удалить?'){del.textContent='Точно удалить?';return;}store(list().filter(function(y){return y.name!==r.name;}));row.remove();};
  row.append(add,q,del);box.append(row);});
 if(box.children.length>1)host.append(box);
 scanButton();}
function checks(into,ms,label,done){var cbs=ms.map(function(m){var l=el('label','fd79-row'),c=el('input');c.type='checkbox';c.checked=true;l.append(c,el('span','',m.name));into.append(l);return c;});
 var ok=el('button','btn primary',label);ok.onclick=function(){var s=ms.filter(function(m,i){return cbs[i].checked;});if(s.length)done(s);};into.append(ok);}
function scanButton(){var code=document.getElementById('bcCode');if(!code||document.getElementById('fd79scan')||!window.BarcodeDetector||!navigator.mediaDevices)return;
 var b=el('button','btn','Сканировать камерой');b.id='fd79scan';b.onclick=scan;code.after(b);}
function scan(){var o=el('div');o.id='fd79cam';var v=el('video'),x=el('button','btn','Закрыть'),stream,dead=false;v.muted=true;v.playsInline=true;o.append(v,x);document.body.append(o);
 function stop(){dead=true;if(stream)stream.getTracks().forEach(function(t){t.stop();});o.remove();document.removeEventListener('visibilitychange',stop);}
 x.onclick=stop;document.addEventListener('visibilitychange',stop);
 navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}).then(function(s){stream=s;if(dead)return stop();v.srcObject=s;v.play();var d=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});
  (function tick(){if(dead)return;if(!o.isConnected)return stop();d.detect(v).catch(function(){return[];}).then(function(r){if(dead)return;if(r[0]){var c=document.getElementById('bcCode'),f=document.querySelector('[data-bc="find"]');stop();if(c&&f){c.value=r[0].rawValue;f.click();}}else setTimeout(tick,250);});})();
 }).catch(function(){x.textContent='Камера недоступна. Закрыть';});}
var st=document.createElement('style');
st.textContent='#fd79 .btn,#fd83 .btn{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;height:auto!important;width:100%;padding:10px 12px;line-height:1.3}main .btn,main .fld,#mealForm input{min-height:48px;font-size:16px}main .link{min-height:44px;font-size:15px}#fd79 .btn{width:100%;margin-top:8px}.fd79-row{display:flex;gap:10px;align-items:center;min-height:44px}.fd79-row input{width:22px;height:22px}#mealForm{flex-wrap:wrap}#fd79cam{position:fixed;inset:0;z-index:2000;background:#000;display:flex;flex-direction:column;padding:env(safe-area-inset-top,0px) 12px calc(12px + env(safe-area-inset-bottom,0px))}#fd79cam video{flex:1;min-height:0;width:100%;object-fit:cover}';
document.head.append(st);
new MutationObserver(function(){mount();scanButton();}).observe(document.body,{childList:true,subtree:true});mount();
})();
