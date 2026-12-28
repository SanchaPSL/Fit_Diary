/* FD89: конструктор рациона и круглая аватарка в меню */
(function(){
var en=window.FDL==='en',L=function(r,e){return en?e:r},K='fd89-plan',TK='fd89-tpl';
var MEALS=[L('Завтрак','Breakfast'),L('Обед','Lunch'),L('Ужин','Dinner'),L('Перекус','Snack')];
var st=document.createElement('style');st.textContent=
'#fdCoachFab .av{width:30px!important;height:30px!important;border-radius:50%!important;overflow:hidden;object-fit:cover;box-sizing:border-box;border:1.5px solid #d8ab55;flex:none}#fdCoachFab .av *{border-radius:50%}'
+'#fd89b{width:100%;min-height:48px;margin:8px 0;border:1px solid var(--a77,#d8ab55);border-radius:14px;background:none;color:inherit;font:600 16px inherit;cursor:pointer}'
+'#fd89{position:fixed;inset:0;z-index:1000;overflow:auto;background:var(--card77,#0e0908);color:var(--ink77,#f6ecd6);padding:env(safe-area-inset-top) 14px calc(96px + env(safe-area-inset-bottom))}'
+'#fd89 h2{font:700 24px "Playfair Display",serif;margin:0;color:inherit!important;background:none!important;-webkit-text-fill-color:currentColor}#fd89 button,#fd89 input{font:inherit;color:inherit;min-height:44px;border:1px solid var(--line77,#ffffff24);border-radius:12px;background:none;padding:0 12px}'
+'#fd89 header,#fd89 .r{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0}'
+'#fd89 .sum,#fd89 section{background:var(--card77,#1b1411);border:1px solid var(--line77,#ffffff1f);border-radius:18px;padding:12px;margin:10px 0}#fd89 .sum{position:sticky;top:0;z-index:2}'
+'#fd89 .big{font:700 28px "Playfair Display",serif}#fd89 .bar{height:6px;border-radius:3px;background:#8884;overflow:hidden}#fd89 .bar i{display:block;height:100%;background:var(--a77,#d8ab55)}#fd89 .over i{background:#c0453f}'
+'#fd89 .m{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px;font-size:13px}#fd89 small{opacity:.7}#fd89 .r span{flex:1;min-width:0}#fd89 .r input{width:84px;padding:0 6px;text-align:center}'
+'#fd89 input.q{width:100%;box-sizing:border-box}#fd89 .hit{display:block;width:100%;text-align:left;margin-top:4px}'
+'#fd89 footer{position:fixed;left:0;right:0;bottom:0;display:flex;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:var(--card77,#0e0908)}#fd89 footer button{flex:1}#fd89 .go{background:var(--a77,#d8ab55);color:var(--on77,#17120b);font-weight:700}';
document.head.appendChild(st);
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var plan=load(K,[[],[],[],[]]),open=-1,box,msg='';
function el(t,a,kids){var e=document.createElement(t);for(var k in a||{})e[k]=a[k];[].concat(kids||[]).forEach(function(c){e.append(c)});return e}
function btn(t,f,c){return el('button',{type:'button',textContent:t,onclick:f,className:c||''})}
function val(i,k){return (i[k]||0)*i.g/100}
function sum(k){return plan.reduce(function(s,m){return s+m.reduce(function(a,i){return a+val(i,k)},0)},0)}
function goals(){return (window.FD77&&FD77.goals)||{}}
function draw(){
 var y=box.scrollTop,g=goals();store(K,plan);box.textContent='';
 box.append(el('header',{},[el('h2',{textContent:L('Конструктор рациона','Meal builder')}),btn('✕',function(){box.remove();box=null})]));
 function meter(k,name,goal,unit){var v=Math.round(sum(k)),i=el('i');i.style.width=Math.min(100,goal?v/goal*100:0)+'%';
  return el('div',{},[el('div',{className:k==='k'?'big':'',textContent:name+' '+v+(goal?' / '+goal:'')+unit}),el('div',{className:'bar'+(goal&&v>goal*1.05?' over':'')},i)])}
 box.append(el('div',{className:'sum'},[meter('k','',g.k,L(' ккал',' kcal')),el('div',{className:'m'},[meter('p',L('Б','P'),g.p,''),meter('f',L('Ж','F'),g.f,''),meter('c',L('У','C'),g.c,'')])]));
 plan.forEach(function(m,t){
  var s=el('section',{},el('div',{className:'r'},[el('b',{textContent:MEALS[t]}),el('small',{textContent:Math.round(m.reduce(function(a,i){return a+val(i,'k')},0))+L(' ккал',' kcal')})]));
  m.forEach(function(i,n){s.append(el('div',{className:'r'},[el('span',{},[i.n,el('br'),el('small',{textContent:Math.round(val(i,'k'))+L(' ккал, белок ',' kcal, protein ')+Math.round(val(i,'p'))})]),
   el('input',{type:'number',inputMode:'numeric',min:0,value:i.g,ariaLabel:L('Граммы: ','Grams: ')+i.n,onchange:function(){i.g=Math.max(0,Math.min(3000,+this.value||0));draw()}}),btn('−',function(){m.splice(n,1);draw()})]))});
  if(open===t){var hits=el('div'),q=el('input',{className:'q',placeholder:L('Название продукта','Food name (in Russian)'),oninput:function(){hits.textContent='';var r=window.FDFood?FDFood.search(q.value):[];
     r.forEach(function(x){hits.append(btn(x.n+', '+x.k+L(' ккал на 100 г',' kcal per 100 g'),function(){m.push({n:x.n,k:x.k,p:x.p,f:x.f,c:x.c,g:100});open=-1;draw()},'hit'))});
     if(!r.length&&q.value.length>1)hits.textContent=L('Нет в базе. Добавьте продукт на вкладке «Питание».','Not found.')}});
   s.append(q,hits);setTimeout(function(){q.focus()})}
  else s.append(btn(L('+ Продукт','+ Add food'),function(){open=t;draw()}));
  box.append(s)});
 var tpl=load(TK,[]);
 box.append(el('div',{className:'r'},[btn(L('Подогнать под калории','Fit to calories'),function(){var v=sum('k');if(!g.k||!v){msg=L('Нужны продукты и цель по калориям.','Add foods and set a calorie goal.')}else{var z=g.k/v;plan.forEach(function(m){m.forEach(function(i){i.g=Math.round(i.g*z/5)*5})});msg=L('Порции изменены пропорционально.','Portions scaled.')}draw()}),
  btn(L('Сохранить шаблон','Save template'),function(){if(!sum('k'))return;tpl.push(JSON.parse(JSON.stringify(plan)));store(TK,tpl.slice(-6));msg=L('Шаблон сохранён.','Template saved.');draw()})]));
 tpl.forEach(function(p,n){var k=Math.round(p.reduce(function(s,m){return s+m.reduce(function(a,i){return a+val(i,'k')},0)},0));
  box.append(el('div',{className:'r'},[btn(L('Шаблон ','Template ')+(n+1)+', '+k+L(' ккал',' kcal'),function(){plan=JSON.parse(JSON.stringify(p));draw()},'hit'),btn('−',function(){tpl.splice(n,1);store(TK,tpl);draw()})]))});
 box.append(el('p',{textContent:msg,role:'status'}),el('footer',{},[btn(L('Покупки на неделю','Week shopping list'),function(){var a={};plan.forEach(function(m){m.forEach(function(i){a[i.n]=(a[i.n]||0)+i.g*7})});
   var t=Object.keys(a).map(function(n){return n+': '+a[n]+L(' г',' g')}).join('\n');if(!t)return;
   (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){msg=L('Список скопирован.','List copied.');draw()},function(){msg=t;draw()})}),
  btn(L('В дневник','Add to diary'),function(){var F=window.FD77;if(!F||!sum('k'))return;var d=F.ensure(F.sel);d.meals=d.meals||[];
   plan.forEach(function(m,t){m.forEach(function(i,n){if(i.g)d.meals.push({id:'c'+Date.now()+t+n,name:i.n+', '+i.g+L(' г',' g'),grams:i.g,k:Math.round(val(i,'k')),p:Math.round(val(i,'p')),f:Math.round(val(i,'f')),c:Math.round(val(i,'c')),t:t})})});
   F.save('wd-me',F.days);F.render();box.remove();box=null},'go')]));
 box.scrollTop=y}
function show(){if(box)return;box=el('div',{id:'fd89',role:'dialog'});document.body.append(box);msg='';draw()}
function mount(){var on=document.querySelector('#tabs .tb.on'),main=document.querySelector('main'),b=document.getElementById('fd89b');
 if(!on||on.dataset.t!=='food'){if(b)b.remove();return}
 if(!b&&main){var f=document.getElementById('mealForm'),n=btn(L('Конструктор рациона','Meal builder'),show);n.id='fd89b';f?f.before(n):main.append(n)}}
new MutationObserver(mount).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});mount();
})();
