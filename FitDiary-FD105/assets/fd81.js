/* FD81: конструктор плана тренировок */
(function(){
var DAYS=[[1,'Пн','Понедельник'],[2,'Вт','Вторник'],[3,'Ср','Среда'],[4,'Чт','Четверг'],[5,'Пт','Пятница'],[6,'Сб','Суббота'],[0,'Вс','Воскресенье']];
var BASE=['Жим лёжа','Приседания со штангой','Становая тяга','Жим стоя','Подтягивания','Тяга верхнего блока','Тяга штанги в наклоне','Жим ногами','Выпады','Подъём на бицепс','Французский жим','Отжимания на брусьях','Планка','Гиперэкстензия'];
var TAGS=['На силу','Делать тяжело','Лёгкий вес','Следить за техникой','Разминка'];
function el(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;if(t==='button')e.type='button';return e;}
function vals(o){return Object.keys(o||{}).map(function(k){return o[k];}).filter(Boolean);}
function move(d,from,i,to,j){var x=d['d'+from].splice(i,1)[0];d['d'+to].splice(j==null?d['d'+to].length:j,0,x);}
function clean(d){var o={};DAYS.forEach(function(q){var l=d['d'+q[0]].filter(function(x){return (x.n||'').trim();});if(l.length)o['d'+q[0]]=l;});return o;}
if(typeof module!=='undefined'){module.exports={move:move,clean:clean};return;}
function open(){if(document.getElementById('fdB'))return;var st=fdPlan.get(),d={},day=st.day,dirty=false;
 DAYS.forEach(function(q){d['d'+q[0]]=JSON.parse(JSON.stringify(vals(st.plan['d'+q[0]])));});
 var root=el('div');root.id='fdB';var top=el('div','b-top'),close=el('button','b-x','✕'),save=el('button','b-save','Сохранить');close.setAttribute('aria-label','Закрыть');
 top.append(close,el('b','','Конструктор плана'),save);var chips=el('div','b-days'),body=el('div','b-body'),dl=el('datalist');dl.id='fdBex';
 var seen={};DAYS.forEach(function(q){d['d'+q[0]].forEach(function(x){seen[x.n]=1;});});BASE.forEach(function(n){seen[n]=1;});Object.keys(seen).forEach(function(n){var o=el('option');o.value=n;dl.append(o);});
 root.append(top,chips,body,dl);document.body.append(root);
 close.onclick=function(){if(dirty&&close.textContent==='✕'){close.textContent='Не сохранять?';return;}root.remove();};
 save.onclick=function(){fdPlan.set(clean(d));root.remove();};
 function touch(){dirty=true;close.textContent='✕';}
 function changed(){touch();draw();}
 function input(v,ph,max,on){var i=el('input');i.value=v||'';i.placeholder=ph;i.maxLength=max;i.setAttribute('aria-label',ph);i.oninput=function(){on(i.value);touch();};return i;}
 function card(x,i){var c=el('div','b-card'),h=el('div','b-row'),grip=el('button','b-grip','⠿'),del=el('button','b-x','✕');grip.setAttribute('aria-label','Перетащить. Стрелки вверх и вниз тоже двигают');del.setAttribute('aria-label','Удалить');
  del.onclick=function(){d['d'+day].splice(i,1);changed();};
  grip.onkeydown=function(e){var j=i+(e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0);if(j!==i&&j>=0&&j<d['d'+day].length){e.preventDefault();move(d,day,i,day,j);changed();body.querySelectorAll('.b-grip')[j].focus();}};
  drag(grip,c,i);var name=input(x.n,'Упражнение',80,function(v){x.n=v;});name.setAttribute('list','fdBex');name.className='b-name';h.append(grip,name,del);c.append(h);
  if(x.a||x.o){c.append(el('small','',x.a?'Активность'+(x.min?', '+x.min+' мин':''):'Заметка из программы'));return c;}
  var r=el('div','b-row'),n=el('b','b-num',x.ps),m=el('button','b-st','−'),p=el('button','b-st','+');m.setAttribute('aria-label','Меньше подходов');p.setAttribute('aria-label','Больше подходов');
  function sets(v){x.ps=Math.max(1,Math.min(20,v));n.textContent=x.ps;touch();}m.onclick=function(){sets(+x.ps-1);};p.onclick=function(){sets(+x.ps+1);};
  var reps=input(x.pr,'повторы',12,function(v){x.pr=v;});reps.className='b-reps';r.append(el('span','','Подходы'),m,n,p,reps);c.append(r);
  var note=input(x.nt,'Заметка (необязательно)',120,function(v){x.nt=v;}),tags=el('div','b-tags');
  TAGS.forEach(function(t){var b=el('button','',t);b.onclick=function(){x.nt=note.value=t;touch();};tags.append(b);});c.append(note,tags);
  var x2=el('div','b-row'),rs=el('select'),ss=el('button','',x.ss?'⛓ Суперсет ✓':'⛓ Суперсет'),cp=el('button','','Дублировать');rs.setAttribute('aria-label','Отдых');
  [['','Отдых'],[60,'60 с'],[90,'90 с'],[120,'2 мин'],[180,'3 мин']].forEach(function(o){rs.append(new Option(o[1],o[0]));});rs.value=x.rest||'';rs.onchange=function(){x.rest=+rs.value||'';changed();};
  ss.onclick=function(){x.ss=!x.ss;changed();};cp.onclick=function(){d['d'+day].splice(i+1,0,JSON.parse(JSON.stringify(x)));changed();};x2.append(rs,ss,cp);
  var v=input(x.v,'Ссылка на видео техники',300,function(t){x.v=t.trim();});v.style.width='100%';c.append(x2,v);return c;}
 function drag(grip,c,i){grip.onpointerdown=function(e){e.preventDefault();grip.setPointerCapture(e.pointerId);var y=e.clientY,to=null,chip=null;c.classList.add('b-drag');
  grip.onpointermove=function(v){c.style.transform='translateY('+(v.clientY-y)+'px)';var b=body.getBoundingClientRect();if(v.clientY>b.bottom-50)body.scrollTop+=12;if(v.clientY<b.top+50)body.scrollTop-=12;
   chip=null;chips.childNodes.forEach(function(k){var r=k.getBoundingClientRect(),hit=v.clientX>=r.left&&v.clientX<=r.right&&v.clientY>=r.top&&v.clientY<=r.bottom;k.classList.toggle('over',hit);if(hit)chip=+k.dataset.d;});
   to=0;body.querySelectorAll('.b-card').forEach(function(o){if(o===c)return;var r=o.getBoundingClientRect();if(v.clientY>r.top+r.height/2)to++;});};
  grip.onpointerup=grip.onpointercancel=function(v){grip.onpointermove=grip.onpointerup=grip.onpointercancel=null;var ok=v.type==='pointerup';
   if(ok&&chip!=null&&chip!==day){move(d,day,i,chip);changed();}else if(ok&&to!=null&&to!==i){move(d,day,i,day,to);changed();}else draw();};};}
 function draw(){var scroll=body.scrollTop;chips.textContent='';body.textContent='';
  DAYS.forEach(function(q){var k=d['d'+q[0]].length,b=el('button',q[0]===day?'on':'',q[1]);b.dataset.d=q[0];b.append(el('small','',k||'·'));b.onclick=function(){day=q[0];draw();body.scrollTop=0;};chips.append(b);});
  var list=d['d'+day],full=DAYS.filter(function(q){return q[0]===day;})[0][2];body.append(el('h2','',full));
  if(!list.length){body.append(el('p','b-empty','День отдыха: прогулка, растяжка, вода и сон.'));
   [['Грудь и трицепс',['Жим лёжа','Жим стоя','Отжимания на брусьях','Французский жим']],['Спина и бицепс',['Подтягивания','Тяга штанги в наклоне','Тяга верхнего блока','Подъём на бицепс']],['Ноги',['Приседания со штангой','Жим ногами','Выпады','Гиперэкстензия']]].forEach(function(t){var b=el('button','b-tpl',t[0]);b.onclick=function(){t[1].forEach(function(n){list.push({n:n,ps:3,pr:'10'});});changed();};body.append(b);});}
  else{var sets=0,sec=0;list.forEach(function(x){if(x.a){sec+=(+x.min||0)*60;return;}var k=+x.ps||0;sets+=k;sec+=k*(40+(+x.rest||90));});body.append(el('p','b-sum','Упражнений: '+list.length+' · подходов: '+sets+' · около '+Math.round(sec/60)+' мин'));}
  list.forEach(function(x,i){body.append(card(x,i));});
  var add=el('button','b-add','+ Добавить упражнение');add.onclick=function(){list.push({n:'',ps:3,pr:'10'});changed();var f=body.querySelectorAll('.b-name');f[f.length-1].focus();};body.append(add);
  if(list.length){var sel=el('select');sel.setAttribute('aria-label','Копировать этот день');sel.append(new Option('Копировать этот день в…',''));DAYS.forEach(function(q){if(q[0]!==day)sel.append(new Option(q[2],q[0]));});
   sel.onchange=function(){if(sel.value==='')return;var t=+sel.value;d['d'+t]=d['d'+t].concat(JSON.parse(JSON.stringify(list)));day=t;changed();};body.append(sel);}
  body.scrollTop=scroll;}
 draw();}
function button(){var box=document.getElementById('planBox');if(!box||!window.fdPlan||box.querySelector('#fdBopen')||!box.firstChild||!fdPlan.get().edit)return;
 var b=el('button','b-open','🏋️ Конструктор плана');b.id='fdBopen';b.onclick=open;box.firstChild.after(b);}
function notes(){var h=document.getElementById('body');if(!h||!window.fdPlan)return;var s=fdPlan.get(),m={};vals(s.plan['d'+s.day]).forEach(function(x){{var t=[x.nt,x.rest?'отдых '+x.rest+' с':'',x.ss?'суперсет со следующим':'',x.v].filter(Boolean).join(' · ');if(t)m[x.n]=t;}});
 h.querySelectorAll('section.ex').forEach(function(x){var i=x.querySelector('input.name'),head=x.querySelector('.ex-head');if(!i||!head)return;var t=m[i.value]?'📌 '+m[i.value]:'',e=x.querySelector('.ex-nt');
  if(!t){if(e)e.remove();return;}if(!e){e=el('p','ex-nt');head.after(e);}if(e.textContent!==t)e.textContent=t;});}
var css=el('style');css.textContent=[
'#fdB{position:fixed;inset:0;z-index:1800;display:flex;flex-direction:column;background:var(--card2,#231b17);color:var(--ink77,#f3ebdb);font:500 15px/1.4 var(--ui77,system-ui);padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}',
'#fdB *{box-sizing:border-box}#fdB button,#fdB input,#fdB select{font:inherit;color:inherit;border:1px solid var(--line77,#fff2);background:var(--card77,#191311);border-radius:12px;min-height:44px}',
'#fdB .b-top{display:flex;align-items:center;gap:10px;padding:10px 12px}#fdB .b-top b{flex:1;font:700 18px var(--h77,serif)}',
'#fdB .b-save,#fdB .b-days .on,#fdB .b-add{background:var(--a77,#efc478)!important;color:var(--on77,#17120b)!important;border-color:transparent!important;font-weight:700}#fdB .b-save{padding:0 16px}#fdB .b-x{min-width:44px;padding:0 10px}',
'#fdB .b-days{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;padding:0 12px 8px}#fdB .b-days button{padding:4px 0}#fdB .b-days small{display:block;opacity:.7}#fdB .b-days .over{outline:2px dashed var(--a77,#efc478)}',
'#fdB .b-body{flex:1;overflow:auto;padding:4px 12px 24px}#fdB h2{font:700 24px var(--h77,serif);margin:6px 0 12px;color:inherit}#fdB .b-empty{color:var(--mut77,#b9ab93);text-align:center;padding:20px}',
'#fdB .b-card{background:var(--card77,#191311);border:1px solid var(--line77,#fff2);border-left:4px solid var(--a77,#efc478);border-radius:18px;padding:10px;margin:0 0 10px}#fdB .b-drag{position:relative;z-index:2;opacity:.9;box-shadow:0 14px 34px #0008}',
'#fdB .b-row{display:flex;align-items:center;gap:6px;margin-bottom:8px}#fdB .b-row span{flex:1;color:var(--mut77,#b9ab93)}#fdB .b-grip{min-width:40px;touch-action:none;cursor:grab;font-size:20px}#fdB .b-name{flex:1;min-width:0;padding:0 10px;font-weight:700}',
'#fdB .b-st{min-width:44px;font-size:20px}#fdB .b-num{min-width:24px;text-align:center}#fdB .b-reps{width:92px;text-align:center}#fdB .b-card>input{width:100%;padding:0 10px}',
'#fdB .b-tags{display:flex;gap:6px;overflow-x:auto;margin-top:8px}#fdB .b-tags button{white-space:nowrap;min-height:36px;padding:0 12px;border-radius:18px;font-size:13px}#fdB .b-add,#fdB select{width:100%;margin-top:6px;padding:0 12px}',
'#fdB .b-row select{width:auto;margin:0;flex:1}#fdB .b-row button{padding:0 10px}#fdB .b-tpl{width:100%;margin-bottom:6px}#fdB .b-sum{color:var(--mut77,#b9ab93)}',
'#planBox .b-open{width:100%;min-height:52px;margin:8px 0;border:0;border-radius:14px;background:var(--a77,#efc478);color:var(--on77,#17120b);font:700 16px var(--ui77,system-ui)}.ex-nt{margin:6px 0;padding:6px 10px;border-radius:10px;border:1px solid var(--line77,#fff2);font-size:14px}'].join('');
document.head.append(css);
new MutationObserver(function(){button();notes();}).observe(document.body,{childList:true,subtree:true});button();notes();
})();
