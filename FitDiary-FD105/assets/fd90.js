/* FD90: вкладка «Главное» (Мори, цели, звёзды), программы атлетов, нутрициология */
(function(){
var K='fd90',ROM='I II III IV V VI VII VIII IX X XI XII'.split(' ');
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var S=load(K,{stars:0,goals:[],paid:{},f:0,p:0,stk:false});
function el(t,c,x,kids){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;(kids||[]).forEach(function(k){if(k)e.append(k)});if(t==='button')e.type='button';return e}
function btn(x,f,c){var b=el('button',c,x);b.onclick=f;return b}
function pic(n,c){var i=el('img',c);i.src='mori-'+n+'.jpg';i.alt='';return i}
function today(){return fd90api.iso(new Date())}
function pay(id,n){if(S.paid[id])return;S.paid[id]=1;S.stars+=n;save(K,S)}
var STEPS={'Пересмотреть питание':['Записать всё съеденное за 3 дня','Посчитать норму КБЖУ','Составить рацион в конструкторе'],
'Взвешивать еду':['Купить кухонные весы','Взвесить 3 приёма пищи','Взвешивать всю еду 7 дней'],
'Наладить тренировки':['Выбрать программу','Сделать первую тренировку','Не пропустить ни одной 2 недели'],
'Вести учёт всего':['Записать вес тела','Заполнить дневник 7 дней','Сравнить с первой неделей'],
'Высыпаться':['Лечь до 23:00','7–9 часов сна 3 ночи подряд','Держать режим неделю'],
'Больше двигаться':['Пройти 6000 шагов','8000 шагов 3 дня','8000 шагов 7 дней']};

var st=el('style');st.textContent=
'#fd90{position:fixed;inset:0;z-index:900;overflow:auto;background:#0b0908;color:#f1e8d6;padding:env(safe-area-inset-top) 14px calc(100px + env(safe-area-inset-bottom));font-family:inherit}body.fd90on #tabs{z-index:901!important}body.fd90on #sheet51,body.fd90on #fd61{z-index:1000!important}'
+'#fd90 .prog{display:flex;gap:14px;align-items:center;margin:10px 0}#fd90 .info{flex:1;min-width:0}#fd90 .ring{width:92px;height:92px;border-radius:50%;display:grid;place-items:center;flex:none}#fd90 .ring span{width:70px;height:70px;border-radius:50%;background:#17110e;display:grid;place-items:center;font-weight:700;font-size:20px}#fd90 .gold100{box-shadow:0 0 22px #e8b84aaa}#fd90 .bar{height:8px;border-radius:4px;background:#ffffff1f;overflow:hidden;margin-top:6px}#fd90 .bar i{display:block;height:100%;background:#d8ab55}'
+'#fd90 h2,#fd90 h3,#fd90done h2{font-family:"Playfair Display",serif;margin:0;color:#f1e8d6!important;background:none;-webkit-text-fill-color:currentColor}'
+'#fd90 .hero{position:relative;margin:0 -14px}#fd90 .hero img{display:block;width:100%;height:270px;object-fit:cover}#fd90 .hero>div{position:absolute;inset:auto 0 0;padding:40px 16px 12px;background:linear-gradient(#0b090800,#0b0908)}#fd90 .hero h2{font-size:34px;color:#fff!important;-webkit-text-fill-color:#fff!important;opacity:1!important;text-shadow:0 2px 12px #000}'
+'#fd90 .card{border:1px solid #d8ab5540;border-radius:20px;background:#17110e;padding:14px;margin:12px 0;overflow:hidden}#fd90 .gold{color:#d8ab55}'
+'#fd90 button,#fd90 input{font:inherit;color:#f1e8d6;background:#0000;border:1px solid #d8ab5566;border-radius:12px;min-height:44px;padding:0 12px;max-width:100%}#fd90 input{box-sizing:border-box;width:100%;margin:4px 0;color-scheme:dark}'
+'#fd90 .go{background:#d8ab55;color:#17120b;font-weight:700;width:100%;margin-top:8px}#fd90 .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:6px 0}'
+'#fd90 .path{position:relative;padding:8px 0;background:linear-gradient(#17110e99,#17110eb8),url(mori-3.jpg) center/cover;border-radius:16px}#fd90 .step{width:78%;margin:6px 0;padding:0 8px}#fd90 .step:nth-child(even){margin-left:22%}'
+'#fd90 .dot{width:58px;height:58px;border-radius:50%;padding:0;font:700 18px "Playfair Display",serif;background:#0b0908;flex:none}#fd90 .done>.row .dot{background:#d8ab55;color:#17120b;box-shadow:0 0 18px #d8ab5599}'
+'#fd90 .step .row{justify-content:flex-start;flex-wrap:nowrap}#fd90 label{display:flex;gap:10px;align-items:center;min-height:40px}#fd90 label input{width:22px;min-height:22px;flex:none;accent-color:#d8ab55}'
+'#fd90done{position:fixed;inset:0;z-index:1100;background:#000;color:#f1e8d6;text-align:center;display:flex;flex-direction:column}#fd90done img{flex:1;min-height:0;object-fit:cover;width:100%}#fd90done div{padding:14px 16px calc(16px + env(safe-area-inset-bottom))}#fd90done button{font:700 16px inherit;min-height:48px;width:100%;border:0;border-radius:14px;background:#d8ab55;color:#17120b}'
+'.fd90stk{display:flex;gap:6px;overflow-x:auto;padding:4px 0}.fd90stk button{flex:none;min-height:44px;border-radius:12px;border:1px solid #8886;background:none;color:inherit}'
+'#fd89.nt>:not(header):not(.nt-tabs):not(.nt-pane){display:none}.nt-tabs{display:flex;gap:8px}.nt-tabs button{flex:1}.nt-pane textarea{width:100%;box-sizing:border-box;font:inherit;background:none;color:inherit}';
document.head.append(st);

var page,form=false;
function done(g){var d=el('div');d.id='fd90done';d.append(pic(6),el('div','',null,[el('h2','','Вершина взята'),el('p','',g.t+' · +100 ★'),btn('Дальше',function(){d.remove()})]));document.body.append(d)}
function toggle(g,s,i,v){
 s.ok[i]=v;var mid=g.id+'/'+s.n+'/'+i,d=today();
 if(v&&!S.paid[mid]&&(S.paid['day'+d]||0)<10){S.paid['day'+d]=(S.paid['day'+d]||0)+1;pay(mid,5)}
 if(s.m.every(function(_,j){return s.ok[j]}))pay(g.id+'/'+s.n,20);
 var all=g.steps.every(function(x){return x.m.every(function(_,j){return x.ok[j]})});
 if(all&&!S.paid[g.id]){pay(g.id,100);done(g)}
 save(K,S);draw()}
function newForm(){
 var c=el('div','card'),t=el('input'),dt=el('input'),own=el('input'),picks={};t.placeholder='Цель: привести себя в форму';t.maxLength=80;dt.type='date';dt.min=today();own.placeholder='Свой шаг (необязательно)';own.maxLength=60;
 var mini=el('input');mini.placeholder='Его мини-цели через запятую';
 c.append(el('h3','','Новая цель'),t,el('small','','Срок'),dt);
 Object.keys(STEPS).forEach(function(n){var x=el('input');x.type='checkbox';picks[n]=x;c.append(el('label','',null,[x,el('span','',n)]))});
 c.append(own,mini,btn('Мори, подбери шаги',function(){var q=t.value.toLowerCase(),a=/вес|худ|пит|ед/.test(q)?[0,1,3]:/мыш|сил|трен|кач/.test(q)?[2,0,4]:[0,2,3];Object.keys(picks).forEach(function(n,i){picks[n].checked=a.indexOf(i)>=0})}),
 btn('Начать путь',function(){
  var steps=Object.keys(picks).filter(function(n){return picks[n].checked}).map(function(n){return{n:n,m:STEPS[n],ok:{}}});
  var o=own.value.trim();if(o){var m=mini.value.split(',').map(function(x){return x.trim()}).filter(Boolean);steps.push({n:o,m:m.length?m:[o],ok:{}})}
  if(!t.value.trim()){t.focus();return}if(!steps.length){own.focus();return}
  S.goals.unshift({id:'g'+Date.now(),t:t.value.trim(),from:today(),to:dt.value,steps:steps,open:0});form=false;save(K,S);draw()},'go'));
 return c}
function days(a,b){return Math.round((new Date(b)-new Date(a))/864e5)}
function progress(g){
 var m=0,d=0;g.steps.forEach(function(s){s.m.forEach(function(_,j){m++;if(s.ok[j])d++})});
 var pct=m?Math.floor(d/m*100):0,col=pct>=100?'#e8b84a':pct>=67?'#e0483f':pct>=34?'#4a8fe0':'#4caf6d';
 var ring=el('div','ring'+(pct>=100?' gold100':''),null,[el('span','',pct+'%')]),info=el('div','info',null,[el('b','','Выполнено '+d+' из '+m+' задач')]);
 ring.style.background='conic-gradient('+col+' '+pct+'%,#ffffff1f 0)';ring.setAttribute('role','img');ring.setAttribute('aria-label','Выполнено '+pct+'%');
 if(g.to){var from=g.from||(+g.id.slice(1)>1e12?fd90api.iso(new Date(+g.id.slice(1))):today()),total=Math.max(1,days(from,g.to)),left=days(today(),g.to),i=el('i');
  i.style.width=Math.max(0,Math.min(100,(total-left)/total*100))+'%';
  info.append(el('div','',left<0?'Срок прошёл, дней назад: '+(-left):'Осталось дней: '+left+' из '+total),el('div','bar',null,[i]))}
 else{var x=el('input');x.type='date';x.min=today();x.setAttribute('aria-label','Срок цели');x.onchange=function(){g.to=x.value;g.from=today();save(K,S);draw()};info.append(el('small','','Задать срок:'),x)}
 return el('div','prog',null,[ring,info])}
function goal(g){
 var n=g.steps.filter(function(s){return s.m.every(function(_,j){return s.ok[j]})}).length;
 var c=el('div','card',null,[el('h3','',g.t),el('div','gold',n+' из '+g.steps.length+' шагов')]),path=el('div','path');c.append(progress(g));
 g.steps.forEach(function(s,i){
  var full=s.m.every(function(_,j){return s.ok[j]}),box=el('div','step'+(full?' done':''));
  box.append(el('div','row',null,[btn(full?'✓':ROM[i]||i+1,function(){g.open=g.open===i?-1:i;draw()},'dot'),el('b','',s.n)]));
  if(g.open===i)s.m.forEach(function(m,j){var x=el('input');x.type='checkbox';x.checked=!!s.ok[j];x.onchange=function(){toggle(g,s,j,x.checked)};box.append(el('label','',null,[x,el('span','',m)]))});
  path.append(box)});
 var del=btn('Удалить цель',function(){if(del.textContent!=='Точно удалить?'){del.textContent='Точно удалить?';return}S.goals.splice(S.goals.indexOf(g),1);save(K,S);draw()});
 c.append(path,del);return c}
function shop(){
 var c=el('div','card',null,[pic(2),el('h3','','Лавка'),el('small','','Заморозок: '+S.f+' · приоритетов: '+S.p)]);c.firstChild.style.cssText='width:100%;height:120px;object-fit:cover;border-radius:12px';
 [['Заморозка серии, 1 день',50,function(){S.f++}],['Заморозка серии, 2 дня',90,function(){S.f+=2}],['Стикеры для чатов',40,function(){S.stk=true},S.stk],['Приоритет в предложке',60,function(){S.p++}]].forEach(function(q){
  var b=btn(q[3]?'Куплено':q[1]+' ★',function(){S.stars-=q[1];q[2]();save(K,S);draw()});b.disabled=q[3]||S.stars<q[1];b.style.opacity=b.disabled?.4:1;c.append(el('div','row',null,[el('span','',q[0]),b]))});
 return c}
function draw(){
 if(!page)return;var y=page.scrollTop,sr=fd90api.streak(),over=fd90api.overall();
 if(sr.n&&sr.n%7===0)pay('s'+today(),30);
 var g=S.goals[0],tip=!g?'Выбери вершину. Шаги найдём вместе.':S.paid[g.id]?'Эта высота твоя. Какая следующая?':'Не смотри на всю гору. Сделай один маленький шаг.';
 page.textContent='';over.style.display='block';over.hidden=false;
 page.append(el('div','hero',null,[pic(5),el('div','',null,[el('h2','','Главное'),el('div','gold','★ '+S.stars+' · серия: '+sr.n)])]),el('div','card',null,[el('h3','',window.FD77&&FD77.sel!==today()?'День '+FD77.sel.split('-').reverse().join('.'):'Сегодняшний день'),over]),el('div','card',null,[el('b','gold','Мори'),el('div','',tip)]));
 S.goals.forEach(function(x){page.append(goal(x))});
 page.append(form?newForm():btn('+ Поставить цель',function(){form=true;draw()},'go'),shop());
 page.scrollTop=y}
function open(){if(page)return;page=el('div');page.id='fd90';(document.querySelector('main')||document.body).append(page);document.body.classList.add('fd90on');draw();mark()}
function close(){if(!page)return;var o=document.getElementById('secOverall');if(o){o.style.display='';o.hidden=true;document.querySelector('#secHabits').before(o)}page.remove();page=null;document.body.classList.remove('fd90on');mark()}
function mark(){var h=document.getElementById('fd90tab');if(!h)return;h.classList.toggle('on',!!page);[].forEach.call(h.parentNode.children,function(b){if(b!==h&&b.hasAttribute('aria-current'))b.style.opacity=page?.55:''})}
document.addEventListener('click',function(e){if(!page)return;var t=e.target.closest('#tabs button,#fd90 [data-act],#fd90 [data-h=work],#fd90 [data-h=act],#fd90 [data-h=food],#fd90 [data-h=journal],#fd90 [data-h=prog]');if(t&&t.id!=='fd90tab')close()},true);

var first=true;
function tabs(){var n=document.getElementById('tabs');if(!n||n.hidden||!n.children.length)return;
 if(document.getElementById('fd90tab')){start();return}
 var h=btn('',open,'tb');h.id='fd90tab';h.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 20L9 7l4 7 3-4 6 10z"/></svg><span>Главное</span>';
 var all=[].slice.call(n.children),k=Math.floor(all.length/2);n.style.display='flex';
 all.forEach(function(b,i){b.style.flex=(1/(i<k?k:all.length-k))+' 1 0';b.style.minWidth=0});h.style.flex='0 0 68px';n.insertBefore(h,all[k]);mark();start()}
function start(){if(first&&!document.getElementById('fdOv')&&!document.querySelector('.pick51')){first=false;freeze();open()}}
function freeze(){if(!fd90api.me()||!S.f)return;var fr=load('fd90-frozen',{}),miss=[],d=new Date();
 for(var i=0;i<=S.f;i++){d.setDate(d.getDate()-1);var k=fd90api.iso(d);if(fd90api.active(k)||fr[k]){if(miss.length){miss.forEach(function(m){fr[m]=1});S.f-=miss.length;save('fd90-frozen',fr);save(K,S)}return}miss.push(k)}}
window.fd90Prio=function(t){if(!S.p)return t;S.p--;save(K,S);return '⭐ '+t};

/* программы: «день:упражнение подходы×повторы» */
var PR=[
['Фуллбоди, новичок','1:Присед 3x8,Жим лёжа 3x8,Тяга блока 3x10,Планка 3x40с|3:Румынская тяга 3x8,Жим стоя 3x8,Подтягивания 3x6,Выпады 3x10|5:Жим ногами 3x10,Жим гантелей 3x10,Тяга в наклоне 3x10,Гиперэкстензия 3x12'],
['Верх / низ, 4 дня','1:Жим лёжа 4x6,Тяга в наклоне 4x8,Жим стоя 3x8,Подтягивания 3x8|2:Присед 4x6,Румынская тяга 3x8,Выпады 3x10,Икры 4x12|4:Жим гантелей под углом 4x10,Тяга блока 4x10,Махи в стороны 4x15,Бицепс 3x12|5:Становая тяга 3x5,Жим ногами 4x10,Сгибания ног 3x12,Пресс 3x15'],
['Дома без инвентаря','1:Отжимания 4x12,Приседания 4x20,Планка 3x40с|3:Выпады 4x12,Отжимания узкие 3x10,Ягодичный мост 4x15|5:Бёрпи 4x10,Отжимания 4x12,Скручивания 3x20'],
['Крис Бамстед (классик)','1:Тяга в наклоне 4x8,Подтягивания 4x10,Тяга блока 3x12|2:Жим под углом 4x8,Жим гантелей 3x10,Разведения 3x12,Французский жим 3x12|3:Присед 4x8,Жим ногами 3x12,Сгибания ног 4x12|5:Жим стоя 4x8,Махи 4x15,Бицепс 4x10|6:Румынская тяга 4x8,Гакк-присед 3x10,Икры 4x15'],
['Сэм Сулек (объём)','1:Жим под углом 4x10,Сведения 4x12,Махи 4x15|2:Тяга блока 4x10,Горизонтальная тяга 4x10,Пуловер 3x12|3:Бицепс 5x12,Трицепс на блоке 5x12,Молотки 3x12|4:Разгибания ног 4x15,Жим ногами 4x12,Сгибания ног 4x12'],
['Дэвид Лейд (сила+масса)','1:Присед 5x5,Жим лёжа 4x6,Бицепс 3x10|2:Становая тяга 4x4,Жим стоя 4x8,Подтягивания 4x8|4:Жим лёжа 5x3,Присед 3x8,Махи 4x15|5:Тяга в наклоне 4x8,Жим под углом 4x10,Трицепс 3x12'],
['Арнольд Шварценеггер','1:Жим лёжа 5x8,Жим под углом 4x10,Подтягивания 5x10|2:Жим Арнольда 4x10,Махи 4x12,Бицепс 5x8|3:Присед 5x8,Выпады 4x10,Становая тяга 3x6|4:Жим лёжа 4x8,Тяга Т-грифа 4x10,Пуловер 3x12'],
['Майкл Фелпс (плавание)','1:Плавание вольным 1x3000м,Подтягивания 4x8|2:Комплексное плавание 1x2500м,Планка 3x60с|3:Приседания 4x10,Броски медбола 4x12,Плавание 1x2000м|5:Спринты в бассейне 16x50м,Отжимания 4x15|6:Лёгкое плавание 1x3000м'],
['Кэти Ледеки (дистанция)','1:Вольный стиль 6x400м,Планка 3x60с|3:Вольный стиль 30x100м,Подтягивания 4x8|5:Колобашка 4x500м,Выпады 3x12'],
['Адам Пити (брасс)','1:Брасс 12x50м,Жим лёжа 4x6,Подтягивания 4x8|3:Ноги брассом 10x100м,Присед 4x6|5:Спринт брассом 16x25м,Становая тяга 3x5,Прыжки на тумбу 4x6'],
['Усэйн Болт (спринт)','1:Спринт 6x60м,Присед 4x5,Прыжки на тумбу 4x6|3:Бег 4x200м,Румынская тяга 3x8,Пресс 4x20|5:Старты 8x30м,Выпады 3x10']];
function programs(){var o=el('div');o.id='fd90';o.style.zIndex=1100;
 o.append(el('h2','','Программы'),el('p','','Версии «по мотивам» известного стиля атлетов, не официальные. Объём у профи большой: начинайте с половины. Выбранная программа заменит текущий план.'),btn('✕ Закрыть',function(){o.remove()}));
 PR.forEach(function(p){o.append(btn(p[0],function(){var plan={};p[1].split('|').forEach(function(d){var a=d.split(':');plan['d'+a[0]]=a[1].split(',').map(function(x){var m=x.match(/^(.*) (\d+)x(\S+)$/);return{n:m[1],ps:+m[2],pr:m[3]}})});fdPlan.set(plan);o.remove()},'go'))});
 document.body.append(o)}

var CHAT=['💪 Жму!','🔥 Серия горит','🏔️ Иду к вершине','🥗 Ем по плану','🏊 Поплыли','⭐ Красавчик'];
function extras(){
 var pb=document.getElementById('planBox');
 if(pb&&!document.getElementById('fd90pr')&&window.fdPlan&&fdPlan.get().edit){var b=btn('📚 Готовые программы',programs);b.id='fd90pr';b.style.cssText='width:100%;min-height:48px;border-radius:14px;border:1px solid #d8ab55;background:none;color:inherit';pb.append(b)}
 var ta=document.querySelector('#chat textarea,#chat input[type=text]');
 if(S.stk&&ta&&!document.querySelector('#chat .fd90stk')){var r=el('div','fd90stk');CHAT.forEach(function(s){r.append(btn(s,function(){ta.value+=s;ta.dispatchEvent(new Event('input',{bubbles:true}));ta.focus()}))});ta.before(r)}
 var m=document.getElementById('fd89');
 if(m&&!m.querySelector('.nt-tabs')){var h=m.querySelector('header');if(h){
  var a=btn('КБЖУ',function(){m.classList.remove('nt');var p=m.querySelector('.nt-pane');if(p)p.remove()}),z=btn('Нутрициология',nutri);h.after(el('div','nt-tabs',null,[a,z]));if(m.classList.contains('nt'))nutri()}}}
function nutri(){var m=document.getElementById('fd89');if(!m||!window.FDN)return;m.classList.add('nt');var old=m.querySelector('.nt-pane');if(old)old.remove();
 var db=load('wd-nutri',{}),items=[].concat.apply([],load('fd89-plan',[])),t=FDN.total(items.map(function(i){return{name:i.n+', '+i.g+' г'}}),db).t,p=el('div','nt-pane');
 Object.keys(t).forEach(function(k){var x=t[k];p.append(el('p','',k+': '+(+x.v.toFixed(2))+' '+x.u+(x.n?' · '+Math.round(x.v/x.n*100)+'% нормы':'')))});
 var miss=items.filter(function(i){return !db[FDN.key(i.n)]});
 if(!items.length)p.append(el('p','','Добавьте продукты на вкладке «КБЖУ».'));
 miss.forEach(function(i){var a=el('textarea'),msg=el('small');a.rows=3;a.placeholder='Вставьте таблицу нутриентов на 100 г';
  p.append(el('p','','Нет данных: '+i.n),a,btn('Сохранить',function(){var r=FDN.parse(a.value);if(!Object.keys(r).length){msg.textContent=' Не удалось распознать таблицу';return}db[FDN.key(i.n)]=r;save('wd-nutri',db);nutri()}),msg)});
 m.append(p)}

var busy=false;function tick(){busy=false;tabs();extras();var o=document.getElementById('secOverall');if(page&&o&&page.contains(o)&&o.hidden)o.hidden=false;}
new MutationObserver(function(){if(!busy){busy=true;setTimeout(tick,60)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
tick();
})();
