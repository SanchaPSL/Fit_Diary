/* FD77: главный экран, вода, подсказка нагрузки, программы, итог тренировки. Чистая логика в FD77L, тест fd77.test.js */
(function(g){
function n(v){var x=parseFloat(String(v==null?"":v).replace(",","."));return isFinite(x)?x:null;}
function k(s){return String(s||"").trim().toLowerCase().replace(/ё/g,"е");}
var L={
 /* двойная прогрессия: добрали верх диапазона во всех рабочих подходах, значит прибавляем вес, иначе повтор */
 next:function(sets,range){
  var w=(sets||[]).filter(function(s){return s.done!==false&&!s.wu&&n(s.w)>0&&n(s.r)>0;});if(!w.length)return null;
  var top=Math.max.apply(0,w.map(function(s){return n(s.w);})),at=w.filter(function(s){return n(s.w)===top;}),
   m=String(range||"").match(/\d+/g)||[],lo=+m[0]||6,hi=+m[1]||+m[0]||10,min=Math.min.apply(0,at.map(function(s){return n(s.r);}));
  if(min>=hi)return{w:top+(top<20?1:2.5),r:lo,up:true,why:"прошлый раз взяли "+hi+" и больше во всех подходах"};
  return{w:top,r:Math.min(hi,min+1),up:false,why:"прибавьте повтор, до "+hi+" ещё не дошли"};
 },
 sum:function(day){var o={sets:0,all:0,vol:0,ex:0};(day&&day.exercises||[]).forEach(function(e){var d=0;(e.sets||[]).forEach(function(s){o.all++;if(s.done){d++;o.sets++;if(!s.wu)o.vol+=(n(s.w)||0)*(n(s.r)||0);}});if(d)o.ex++;});return o;},
 macro:function(day){var o={k:0,p:0,f:0,c:0};(day&&day.meals||[]).forEach(function(m){["k","p","f","c"].forEach(function(q){o[q]+=+m[q]||0;});});return o;},
 best:function(days,date,name){var b=0;Object.keys(days).forEach(function(d){if(d<date)(days[d].exercises||[]).forEach(function(e){if(k(e.name)===k(name))(e.sets||[]).forEach(function(s){if(s.done&&!s.wu)b=Math.max(b,g.FD59.orm(s.w,s.r)||0);});});});return b;},
 records:function(days,date){var out=[];((days[date]||{}).exercises||[]).forEach(function(e){var b=0,x=null;(e.sets||[]).forEach(function(s){var o=s.done&&!s.wu&&g.FD59.orm(s.w,s.r);if(o>b){b=o;x=s;}});var old=L.best(days,date,e.name);if(b&&old&&b>old)out.push({n:e.name,w:x.w,r:x.r,d:Math.round((b-old)*10)/10});});return out;},
 key:k,num:n};
g.FD77L=L;if(typeof module!=="undefined")module.exports=L;
var A=g.FD77;if(!g.document||!A)return;
var $=function(s,r){return (r||document).querySelector(s);},en=g.FDL==="en";
function t(r,e){return en?e:r;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";";});}
function f(v){return (Math.round(v*10)/10).toLocaleString(g.LOC||"ru-RU");}
function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function pl(q,a,b,c){q=Math.abs(q)%100;var z=q%10;return en?a:q>10&&q<20?c:z===1?a:z>1&&z<5?b:c;}
function add(d,x){var q=new Date(d+"T12:00");q.setDate(q.getDate()+x);return iso(q);}
function el(h){var d=document.createElement("div");d.innerHTML=h;return d.firstElementChild;}
function flag(x){return !(g.DEV77&&g.DEV77.off(x));}
var P={gym:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',food:'<path d="M5 3v7a3 3 0 006 0V3M8 3v18M18 3c-3 2-3 9 0 9v9M18 3v9"/>',step:'<path d="M4 15l5 1 4-7 7 6v4H4zM13 9l-3-3"/>',hab:'<path d="M4 12l5 5L20 6"/>',find:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>',bar:'<path d="M4 6v12M8 6v12M11 6v12M15 6v12M20 6v12"/>',cal:'<path d="M5 20V11M10 20V6M15 20v-7M20 20V9"/>',rep:'<path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5"/>',pen:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/>'};
function ic(x){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+P[x]+'</svg>';}
function ring(r,v,c){var C=2*Math.PI*r,p=Math.max(0,Math.min(1,v||0));return '<circle class="bg" cx="69" cy="69" r="'+r+'"/>'+(p?'<circle class="fg" cx="69" cy="69" r="'+r+'" stroke="var('+c+')" stroke-dasharray="'+(C*p)+' '+C+'" transform="rotate(-90 69 69)"/>':'');}
function water(){var c=A.load("fd77-water",{});return{goal:c.goal||2000,cup:c.cup||250};}

/* ---- программы ---- */
var BUILT=[
 {id:"full",n:"Всё тело, 3 дня",d:"Для начала. Каждая мышца три раза в неделю.",days:[["День A",[["Приседания со штангой",3,"6-8"],["Жим лёжа",3,"6-8"],["Тяга штанги в наклоне",3,"8-10"],["Планка",3,"40"]]],["День B",[["Румынская тяга",3,"8-10"],["Жим стоя",3,"6-8"],["Подтягивания",3,"6-10"],["Выпады",3,"10-12"]]],["День C",[["Жим ногами",3,"10-12"],["Жим гантелей на наклонной",3,"8-10"],["Тяга верхнего блока",3,"10-12"],["Махи гантелями в стороны",3,"12-15"]]]]},
 {id:"ul",n:"Верх и низ, 4 дня",d:"Больше подходов, если тренируетесь от полугода.",days:[["Верх A",[["Жим лёжа",4,"5-7"],["Тяга штанги в наклоне",4,"6-8"],["Жим стоя",3,"8-10"],["Сгибания рук",3,"10-12"]]],["Низ A",[["Приседания со штангой",4,"5-7"],["Румынская тяга",3,"8-10"],["Подъём на носки",4,"10-15"]]],["Верх B",[["Подтягивания",4,"6-10"],["Жим гантелей на наклонной",4,"8-10"],["Тяга горизонтального блока",3,"10-12"],["Разгибания рук на блоке",3,"10-12"]]],["Низ B",[["Становая тяга",3,"4-6"],["Жим ногами",3,"10-12"],["Сгибания ног",3,"10-12"]]]]},
 {id:"ppl",n:"Жим, тяга, ноги",d:"3 или 6 дней в неделю, для опытных.",days:[["Жим",[["Жим лёжа",4,"6-8"],["Жим стоя",3,"8-10"],["Отжимания на брусьях",3,"8-12"],["Махи гантелями в стороны",3,"12-15"]]],["Тяга",[["Становая тяга",3,"4-6"],["Подтягивания",4,"6-10"],["Тяга гантели одной рукой",3,"8-10"],["Сгибания рук",3,"10-12"]]],["Ноги",[["Приседания со штангой",4,"6-8"],["Румынская тяга",3,"8-10"],["Жим ногами",3,"10-12"],["Подъём на носки",4,"10-15"]]]]},
 {id:"home",n:"Дома без железа",d:"20-30 минут, нужен только коврик.",days:[["Круг A",[["Отжимания",4,"8-15"],["Приседания без веса",4,"15-25"],["Планка",3,"40"],["Ягодичный мост",3,"12-20"]]],["Круг B",[["Выпады",4,"10-15"],["Отжимания узким хватом",3,"6-12"],["Боковая планка",3,"30"],["Скалолаз",3,"20-30"]]]]}
];
function progs(){return (g.DEV77?g.DEV77.live().progs:[]).concat(BUILT);}
function cur(){var c=A.load("fd77-prog",null);if(!c)return null;var p=progs().filter(function(x){return x.id===c.id;})[0];return p?{p:p,i:(c.i||0)%p.days.length}:null;}
function startDay(p,i){
 var d=A.ensure(A.sel);p.days[i][1].forEach(function(e){var tm=/планк/i.test(e[0]),prev=g.FD59.prev(A.days,A.sel,e[0]),nx=prev&&L.next(prev.sets,e[2]),s=[];
  for(var j=0;j<e[1];j++)s.push({w:nx?nx.w:null,r:null,done:false});
  d.exercises.push({id:A.uid(),name:e[0],ps:e[1],pr:e[2],pu:tm?"сек":"",sets:s});});
 d.ed=1;A.scheduleSave(A.sel);A.save("fd77-prog",{id:p.id,i:(i+1)%p.days.length});A.hide();A.go("work");A.render();A.toast("«"+p.days[i][0]+"»: "+t("упражнения добавлены","exercises added"));
}
function pickProg(){
 var c=cur(),h=progs().map(function(p){var on=c&&c.p.id===p.id;return '<div class="c77" style="margin:0"><h3>'+esc(p.n)+(on?' ✓':'')+'</h3><p style="margin:4px 0 0">'+esc(p.d||"")+'</p><details style="margin:8px 0 12px"><summary>'+t("Что внутри","What is inside")+'</summary>'+p.days.map(function(d){return '<p><b>'+esc(d[0])+'</b><br>'+d[1].map(function(e){return esc(e[0])+' '+e[1]+'×'+esc(e[2]);}).join("<br>")+'</p>';}).join("")+'</details><button class="p77" data-p77="'+esc(p.id)+'">'+(on?t("Начать заново","Restart"):t("Выбрать","Choose"))+'</button></div>';}).join("");
 var r=A.sheet(t("Программы","Programs"),h+(c?'<button class="b77" data-p77="">'+t("Отключить программу","Stop program")+'</button>':''));
 r.addEventListener("click",function(e){var b=e.target.closest("[data-p77]");if(!b)return;A.save("fd77-prog",b.dataset.p77?{id:b.dataset.p77,i:0}:null);A.hide();A.render();});
}

/* ---- главный экран ---- */
/* перерисовка обзора стирает содержимое, поэтому кнопку «Мой путь» держим по ссылке */
var pathEl=null;
function home(){
 var h=$("#secOverall");if(!h)return;var old=$("#home77"),path=pathEl=$("#fd61Open")||pathEl;if(old)old.remove();
 var kind=A.kind(),d=A.dayOf(A.sel),s=L.sum(d),m=L.macro(d),G=A.goals||{},W=water(),wt=+d.water||0,c=cur(),stu=kind==="stu",today=A.sel===iso(new Date());
 var kg=G.k||0,pg=G.p||0,box=el('<div id="home77"></div>'),R=g.DEV77?g.DEV77.live():{},cta,i;
 if(R.ann&&g.DEV77.annOn())box.append(el('<section class="c77 ann77 wide77" id="ann77"><h3>'+esc(R.ann.t)+'</h3>'+(R.ann.b?'<p style="margin:6px 0 0">'+esc(R.ann.b)+'</p>':'')+(R.ann.u?'<button class="p77" data-h="annurl" style="margin-top:12px">'+esc(R.ann.l||"Подробнее")+'</button>':'')+'<button class="x77" data-h="annx" aria-label="Скрыть">✕</button></section>'));
 if(s.all&&s.sets<s.all)cta=[s.sets?t("Продолжить тренировку","Continue workout"):t("Открыть тренировку","Open workout"),"work"];else if(s.all)cta=[t("Итог тренировки","Workout summary"),"fin"];else if(c&&!stu)cta=[t("Начать: ","Start: ")+c.p.days[c.i][0],"prog"];else cta=[A.design.jump||t("Начать тренировку","Start workout"),"work"];
 box.append(el('<section class="c77" id="day77"><div class="h77"><svg viewBox="0 0 138 138" role="img" aria-label="'+t("Прогресс дня","Day progress")+'">'+ring(62,s.all?s.sets/s.all:0,"--c1")+ring(47,kg?m.k/kg:0,"--c2")+ring(32,pg?m.p/pg:0,"--c3")+'</svg><div class="lg77">'+
  [["--c1",t("Подходы","Sets"),s.sets,s.all||"0"],["--c2",t("Калории","Calories"),f(Math.round(m.k)),kg?f(kg):""],["--c3",t("Белок, г","Protein, g"),f(Math.round(m.p)),pg?f(pg):""]].map(function(x){return '<div><i style="background:var('+x[0]+')"></i><small>'+x[1]+'</small><b>'+x[2]+(x[3]?' <em>'+t("из","of")+' '+x[3]+'</em>':'')+'</b></div>';}).join("")+
  '</div></div><div class="cta77"><button class="p77" data-h="'+cta[1]+'">'+esc(cta[0])+'</button>'+(!s.all&&!stu?'<button data-h="progs">'+(c?t("Другая программа","Other program"):t("Выбрать готовую программу","Pick a program"))+'</button>':'')+'</div></section>'));
 var side=el('<div></div>');
 if(!stu)side.append(el('<div class="q77">'+[["act","step",t("Шаги, кардио","Steps, cardio")],["journal","hab",t("Привычки","Habits")],["week","cal",t("Неделя","Week")]].map(function(x){return '<button data-h="'+x[0]+'">'+ic(x[1])+'<span>'+x[2]+'</span></button>';}).join("")+'</div>'));
 if(!stu&&flag("water")){var N=Math.min(12,Math.ceil(W.goal/W.cup)),cups="";for(i=0;i<N;i++)cups+='<i style="--f:'+Math.max(0,Math.min(1,wt/W.cup-i))*100+'%"></i>';
  side.append(el('<section class="c77" id="wat77"><div class="r77"><div class="g"><h3>'+t("Вода","Water")+'</h3><small>'+f(wt/1000)+' '+t("из","of")+' '+f(W.goal/1000)+' '+t("л","l")+'</small></div><button data-h="w-" aria-label="'+t("Убрать стакан","Remove a glass")+'">−</button><button class="p77" data-h="w+">+ '+W.cup+' '+t("мл","ml")+'</button></div><div class="w77" data-h="wset" role="button" tabindex="0" aria-label="'+t("Настроить цель воды","Set water goal")+'">'+cups+'</div></section>'));}
 box.append(side);
 var v=[],mx=0;for(i=-6;i<=0;i++){var dd=add(A.sel,i),x=L.sum(A.days[dd]).vol;mx=Math.max(mx,x);v.push([dd,x]);}
 var tot=v.reduce(function(a,x){return a+x[1];},0),pv=0;for(i=-13;i<=-7;i++)pv+=L.sum(A.days[add(A.sel,i)]).vol;
 box.append(el('<section class="c77" id="wk77"><div class="r77"><div class="g"><h3>'+t("Объём за 7 дней","7-day volume")+'</h3><small>'+(tot?f(Math.round(tot))+' '+t("кг","kg")+(pv?', '+(tot>=pv?'+':'−')+f(Math.abs(Math.round((tot-pv)/pv*100)))+'% '+t("к прошлой неделе","vs last week"):''):t("Отметьте первый подход, и здесь появится график.","Log a set to see the chart."))+'</small></div><button data-h="week">'+t("Итоги","Summary")+'</button></div><div class="bars77">'+v.map(function(x){var w=new Date(x[0]+"T12:00");return '<div class="'+(x[1]?"on ":"")+(x[0]===A.sel?"now":"")+'"><u style="--v:'+(mx?Math.round(x[1]/mx*58):0)+'px"></u>'+["Вс","Пн","Вт","Ср","Чт","Пт","Сб"][w.getDay()]+'</div>';}).join("")+'</div></section>'));
 if(flag("tips")&&today&&!stu){var tips=R.tips||[],tx=tips.length?tips[Math.floor(Date.now()/864e5)%tips.length]:g.FDCoach?g.FDCoach.advice():"";if(tx)box.append(el('<section class="c77 tip77" id="tip77">'+(g.FD62?'<img src="'+esc(g.FD62.src())+'" alt="" style="object-position:'+esc(g.FD62.pos())+'">':'')+'<span>'+esc(tx)+'</span></section>'));}
 h.prepend(box);
 if(path&&flag("path"))box.append(path);
 (R.home||[]).forEach(function(id){var x=document.getElementById(id);while(x&&x.parentNode!==box)x=x.parentNode;if(x)box.append(x);});
 box.onclick=function(e){var b=e.target.closest("[data-h]");if(!b)return;var a=b.dataset.h;
  if(a==="work"||a==="act"||a==="food"||a==="journal")return A.go(a);if(a==="week")return A.week();if(a==="fin")return finish();if(a==="progs")return pickProg();
  if(a==="prog")return startDay(c.p,c.i);if(a==="annx"){A.save("fd77-annx",R.ann.id);return $("#ann77").remove();}if(a==="annurl")return g.open(R.ann.u,"_blank","noopener");
  if(a==="wset")return waterSet();
  var q=A.ensure(A.sel);q.water=Math.max(0,Math.min(10000,(+q.water||0)+(a==="w+"?W.cup:-W.cup)));q.ed=1;A.scheduleSave(A.sel);if(navigator.vibrate)navigator.vibrate(10);home();};
}
function waterSet(){var W=water(),r=A.sheet(t("Вода","Water"),'<label>'+t("Цель, мл в день","Goal, ml a day")+'<input id="wg77" inputmode="numeric" value="'+W.goal+'"></label><label>'+t("Один стакан, мл","One glass, ml")+'<input id="wc77" inputmode="numeric" value="'+W.cup+'"></label><button class="b77 p77" id="ws77">'+t("Сохранить","Save")+'</button>');
 $("#ws77",r).onclick=function(){var a=parseInt($("#wg77").value,10),b=parseInt($("#wc77").value,10);if(!(a>=250&&a<=8000&&b>=50&&b<=1500))return A.toast(t("Цель от 250 до 8000 мл, стакан от 50 до 1500 мл","Goal 250-8000 ml, glass 50-1500 ml"));A.save("fd77-water",{goal:a,cup:b});A.hide();home();};}

/* ---- тренировка ---- */
function work(){
 var b=$("#body"),d=A.dayOf(A.sel),stu=A.kind()==="stu";if(!b)return;
 b.querySelectorAll(".setwrap").forEach(function(w){var p=$(".fd59-prev",w),q=$(".tg",w);if(!p||!q||q.textContent.trim()!=="—")return;var m=p.textContent.match(/:\s*(\S+)\s*\S+\s*×\s*(.+)$/);if(!m)return;q.textContent=m[1].replace(".",",")+"×"+m[2];q.classList.add("prev77");q.title=t("Подставить прошлый раз","Use last time");q.onclick=function(){p.click();};w.classList.add("has77");});
 b.querySelectorAll(".list>.ex").forEach(function(c){var e=d.exercises[+c.dataset.n],hd=$(".set-head span:nth-child(2)",c);if(!e)return;if(hd&&!e.ps)hd.textContent=t("Прошлый","Last");
  if(stu||!flag("next"))return;var p=g.FD59.prev(A.days,A.sel,e.name),nx=p&&L.next(p.sets,e.pr);if(!nx||!e.sets.length||e.sets.some(function(s){return s.done&&!s.wu;}))return;
  var x=el('<div class="pr77"><span><b>'+f(nx.w)+' '+t("кг","kg")+' × '+nx.r+(nx.up?" ↑":"")+'</b><br>'+esc(en?(nx.up?"you reached the top of the range last time":"add one rep first"):nx.why)+'</span><button type="button">'+t("Подставить","Use")+'</button></div>');
  $("button",x).onclick=function(){var q=A.ensure(A.sel),y=q.exercises.filter(function(z){return z.id===e.id;})[0];y.sets.forEach(function(s){if(!s.done&&!s.wu){s.w=nx.w;s.r=nx.r;}});q.ed=1;A.scheduleSave(A.sel);A.render();};
  $(".sets",c).before(x);});
 var o=$("#fin77");if(o)o.remove();o=$("#pg77");if(o)o.remove();if(stu)return;
 if(L.sum(d).sets){o=el('<button id="fin77" class="b77 p77" type="button">'+t("Завершить тренировку","Finish workout")+'</button>');o.onclick=finish;b.append(o);}
 if(!d.exercises.length){var c=cur();o=el('<section class="c77" id="pg77"><h3>'+(c?esc(c.p.n):t("Готовые программы","Programs"))+'</h3><p style="margin:4px 0 12px"><small>'+(c?t("Следующий день: ","Next: ")+esc(c.p.days[c.i][0])+". "+t("Веса подставятся с прошлого раза.","Weights carry over."):t("Выберите план, и упражнения добавятся одной кнопкой.","Pick a plan and add exercises in one tap."))+'</small></p><div class="g77">'+(c?'<button class="p77" data-a="go">'+t("Начать","Start")+'</button><button data-a="all">'+t("Сменить","Change")+'</button>':'<button class="p77" data-a="all" style="grid-column:1/-1">'+t("Посмотреть программы","See programs")+'</button>')+'</div></section>');
  o.onclick=function(e){var a=e.target.dataset.a;if(a==="go")startDay(c.p,c.i);if(a==="all")pickProg();};b.prepend(o);}
}
function finish(){
 var d=A.dayOf(A.sel),s=L.sum(d),rec=L.records(A.days,A.sel),pv=null;Object.keys(A.days).sort().forEach(function(x){if(x<A.sel&&L.sum(A.days[x]).sets)pv=x;});var pvv=pv?L.sum(A.days[pv]).vol:0;
 var r=A.sheet(t("Тренировка записана","Workout saved"),'<div class="g77">'+[[s.sets+" / "+s.all,t(pl(s.all,"подход","подхода","подходов"),"sets")],[f(Math.round(s.vol)),t("кг объёма","kg volume")],[s.ex,t(pl(s.ex,"упражнение","упражнения","упражнений"),"exercises")],[rec.length,t(pl(rec.length,"рекорд","рекорда","рекордов"),"records")]].map(function(x){return '<div class="c77" style="margin:0"><b style="font-size:24px">'+x[0]+'</b><br><small>'+x[1]+'</small></div>';}).join("")+'</div>'+
  (pvv?'<p>'+t("К прошлой тренировке: ","Vs previous workout: ")+(s.vol>=pvv?"+":"−")+f(Math.abs(Math.round(s.vol-pvv)))+' '+t("кг","kg")+'</p>':'')+(rec.length?'<div class="c77" style="margin:0"><h3>'+t("Новые рекорды","New records")+'</h3>'+rec.map(function(x){return '<p style="margin:8px 0 0"><b>'+esc(x.n)+'</b><br><small>'+f(L.num(x.w))+' '+t("кг","kg")+' × '+x.r+', '+t("расчётный максимум","est. 1RM")+' +'+f(x.d)+' '+t("кг","kg")+'</small></p>';}).join("")+'</div>':'')+(s.sets<s.all?'<small>'+t("Не отмечено подходов: ","Sets left: ")+(s.all-s.sets)+'</small>':'')+'<button class="b77 p77" id="card77">'+t("Поделиться карточкой","Share card")+'</button>');
 $("#card77",r).onclick=function(){card(s,rec);};
}
function card(s,rec){
 var c=document.createElement("canvas"),x=c.getContext("2d"),cs=getComputedStyle(document.documentElement),v=function(q){return cs.getPropertyValue(q).trim();},H=v("--h77");c.width=1080;c.height=1350;
 x.fillStyle=v("--card77");x.fillRect(0,0,1080,1350);x.fillStyle=v("--c1");x.fillRect(80,96,120,10);
 function tx(q,X,Y,sz,col,fam,w){function s1(){x.font=(w||800)+" "+sz+"px "+(fam||'Manrope,sans-serif');}s1();x.fillStyle=v(col||"--ink77");while(x.measureText(q).width>1080-X-80&&sz>20){sz-=2;s1();}x.fillText(q,X,Y);}
 tx(A.design.brand,80,180,46,"--mut77");tx(t("Тренировка закрыта","Workout done"),80,290,76,"--ink77",H);tx(new Date(A.sel+"T12:00").toLocaleDateString(g.LOC,{day:"numeric",month:"long",year:"numeric"}),80,356,38,"--mut77",null,500);
 tx(f(Math.round(s.vol))+" "+t("кг","kg"),80,590,170,"--c1");tx(t("общий объём","total volume"),80,650,40,"--mut77",null,500);
 tx(String(s.sets),80,840,110);tx(t(pl(s.sets,"подход","подхода","подходов"),"sets"),80,896,38,"--mut77",null,500);tx(String(s.ex),560,840,110);tx(t(pl(s.ex,"упражнение","упражнения","упражнений"),"exercises"),560,896,38,"--mut77",null,500);
 var y=1030;rec.slice(0,3).forEach(function(z){tx("↑ "+z.n+", "+f(L.num(z.w))+" "+t("кг","kg")+" × "+z.r,80,y,44);y+=72;});
 c.toBlob(function(b){var file=new File([b],"FitDiary-"+A.sel+".png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file]}).catch(function(){});else{var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=file.name;document.body.append(a);a.click();a.remove();A.toast(t("Карточка сохранена","Card saved"));}},"image/png");
}

/* ---- питание ---- */
function meals(){
 var box=$("#meals");if(!box)return;var o=$("#fa77");if(o)o.remove();if(A.kind()==="stu")return;var m=L.macro(A.dayOf(A.sel)),G=A.goals||{};
 o=el('<div id="fa77"><section class="c77"><div class="mc77">'+[["p",t("Белки","Protein"),"--c3"],["f",t("Жиры","Fat"),"--c4"],["c",t("Углеводы","Carbs"),"--c2"]].map(function(x){return '<div><small>'+x[1]+'</small><b>'+f(Math.round(m[x[0]]))+' <em>'+(G[x[0]]?t("из","of")+" "+f(G[x[0]])+" ":"")+t("г","g")+'</em></b><u><i style="--c:var('+x[2]+');--v:'+(G[x[0]]?Math.min(100,m[x[0]]/G[x[0]]*100):0)+'%"></i></u></div>';}).join("")+'</div></section><div class="q77" style="margin:0">'+[["find","find",t("Найти","Search")],["bar","bar",t("Штрихкод","Barcode")],["rep","rep",t("Повторить","Repeat")],["pen","pen",t("Вручную","Manual")]].map(function(x){return '<button type="button" data-q="'+x[0]+'">'+ic(x[1])+'<span>'+x[2]+'</span></button>';}).join("")+'</div></div>');
 o.onclick=function(e){var b=e.target.closest("[data-q]");if(!b)return;var q=b.dataset.q;if(q==="rep")return A.repeat("meals");var y=q==="find"?$("#fdf input[type=search]"):q==="bar"?$("#bcCode"):$("#newMeal");if(!y)return A.toast(t("Этот способ сейчас недоступен","Not available now"));var de=y.closest("details");if(de)de.open=true;y.scrollIntoView({block:"center"});y.focus({preventScroll:true});};
 box.append(o);
}
/* закрепить раздел: долгое нажатие */
var hold;document.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest("#secnav .secnav-item>button");if(!b)return;hold=setTimeout(function(){var p=b.parentNode.querySelector(".sec-pin");if(p){p.click();A.toast(t("Закрепление раздела изменено","Section pin changed"));}},650);});
["pointerup","pointercancel","pointermove"].forEach(function(x){document.addEventListener(x,function(e){if(x!=="pointermove"||Math.abs(e.movementX)+Math.abs(e.movementY)>6)clearTimeout(hold);});});
A.on("home",home);A.on("render",work);A.on("meals",meals);
g.FD77UI={home:home,progs:pickProg,built:BUILT,finish:finish,esc:esc,el:el};
if("serviceWorker" in navigator&&location.protocol==="https:"&&!g.Capacitor&&!g.AndroidWidget)navigator.serviceWorker.register("sw.js").catch(function(){});
setTimeout(function(){A.show();},0);
})(typeof window!=="undefined"?window:globalThis);
