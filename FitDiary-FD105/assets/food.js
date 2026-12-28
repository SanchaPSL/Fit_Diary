(function(g){
/* на 100 г готового продукта, усреднённо: название|ккал|Б|Ж|У|порция, г */
var T=`Гречка отварная|110|4|1|21|200;Рис белый отварной|130|2.7|.3|28|180;Рис бурый отварной|112|2.6|.9|23|180;Овсянка на воде|71|2.5|1.5|12|250;Овсянка на молоке|102|3.2|4|14|250;Овсяные хлопья сухие|366|12|6|62|50;Манная каша на молоке|98|3|3|15|250;Пшённая каша|90|3|1|17|220;Перловка отварная|110|3|.4|23|200;Булгур отварной|83|3|.2|19|180;Киноа отварная|120|4.4|1.9|21|180;Макароны отварные|158|5.8|.9|31|200;Картофель отварной|82|2|.4|17|200;Картофельное пюре|106|2.5|4|15|200;Картофель жареный|192|2.8|10|23|200;Картофель фри|312|3.4|15|41|120;Куриная грудка отварная|165|31|3.6|0|150;Куриное бедро запечённое|209|26|11|0|150;Индейка филе|135|29|2|0|150;Говядина отварная|250|26|16|0|120;Свинина жареная|300|24|23|0|120;Фарш говяжий жареный|254|26|17|0|120;Котлета мясная|260|15|18|10|90;Котлета куриная|220|18|12|10|90;Тефтели в соусе|180|11|11|9|180;Пельмени отварные|250|11|12|25|220;Вареники с картофелем|160|4.5|3|29|220;Сосиски молочные|260|11|24|1|100;Колбаса варёная|250|12|22|1.5|50;Колбаса копчёная|470|20|42|0|40;Ветчина|145|21|6|1.5|50;Лосось запечённый|208|22|13|0|150;Минтай отварной|82|18|1|0|150;Тунец консервированный|116|26|1|0|100;Сельдь солёная|220|18|16|0|60;Креветки отварные|99|24|.3|.2|100;Яйцо куриное|155|13|11|1.1|55;Омлет|154|11|12|2|150;Яичница глазунья|196|14|15|1|110;Творог 0%|71|16|.2|2|180;Творог 5%|121|17|5|2|180;Творог 9%|159|16|9|2|180;Сырники|220|14|10|18|150;Молоко 2.5%|52|2.8|2.5|4.7|250;Кефир 1%|40|3|1|4|250;Йогурт натуральный|60|4|3|5|150;Греческий йогурт|97|9|5|4|150;Сметана 15%|158|2.6|15|3|30;Сыр твёрдый|364|24|30|0|30;Моцарелла|280|22|22|2|50;Масло сливочное|748|.5|82|.8|10;Масло растительное|899|0|99.9|0|10;Хлеб белый|265|9|3|49|40;Хлеб ржаной|210|6.6|1.2|41|40;Хлеб цельнозерновой|247|13|3.4|41|40;Лаваш|275|9|1|56|60;Блины|227|6|10|28|150;Оладьи|230|6.5|9|31|150;Борщ|49|1.6|2.2|6|300;Щи|32|1|1.6|3.5|300;Суп куриный с лапшой|48|3|1.5|5.5|300;Солянка|70|4.5|4.5|3|300;Гороховый суп|66|4.4|2.4|7|300;Окрошка на кефире|60|3|3|5|300;Плов с курицей|170|9|7|18|250;Плов со свининой|230|8|12|22|250;Голубцы|120|6|7|9|250;Гуляш говяжий|170|14|11|4|200;Макароны по-флотски|220|11|10|22|250;Рагу овощное|80|2|4|9|250;Салат Оливье|198|5|16|8|200;Винегрет|92|1.6|5|10|200;Салат овощной с маслом|90|1|7|5|200;Салат Цезарь с курицей|190|11|13|8|220;Селёдка под шубой|193|6|14|10|200;Огурец|15|.7|.1|3.6|100;Помидор|18|.9|.2|3.9|120;Капуста белокочанная|27|1.8|.1|4.7|150;Морковь|35|1.3|.1|7|80;Брокколи отварная|35|2.4|.4|7|150;Авокадо|160|2|15|9|100;Яблоко|52|.3|.2|14|180;Банан|89|1.1|.3|23|120;Апельсин|47|.9|.1|12|180;Груша|57|.4|.1|15|170;Виноград|69|.7|.2|18|150;Клубника|32|.7|.3|7.7|150;Арбуз|30|.6|.2|7.6|300;Мандарин|53|.8|.3|13|90;Грецкий орех|654|15|65|14|30;Миндаль|579|21|50|22|30;Арахис|567|26|49|16|30;Арахисовая паста|588|25|50|20|20;Изюм|299|3|.5|79|30;Мёд|304|.3|0|82|20;Сахар|399|0|0|100|8;Шоколад молочный|535|7.6|30|59|25;Шоколад горький|546|5|31|61|25;Печенье овсяное|437|6.5|14|71|40;Мороженое пломбир|232|3.7|15|21|80;Пицца маргарита|250|11|9|32|250;Бургер|254|13|11|27|200;Шаурма с курицей|200|10|10|18|300;Роллы с лососем|170|7|5|24|200;Протеин сывороточный|380|75|5|8|30;Протеиновый батончик|360|30|11|35|60;Кофе без сахара|2|.1|0|0|250;Капучино|45|2.5|2|4|300;Чай без сахара|1|0|0|.2|250;Сок апельсиновый|45|.7|.2|10|250;Кола|42|0|0|10.6|330`;
var DB=T.split(';').map(function(l){var a=l.split('|');return{n:a[0],k:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5]};});
function norm(s){return String(s).toLowerCase().replace(/ё/g,'е').trim();}
function ls(k,d){try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function key(n){return norm(n).replace(/[.#$\[\]\/?%\x00-\x1f\x7f]/g,' ').replace(/\s+/g,' ').slice(0,60).trim();}
/* в общую базу идут только название и ккал на 100 г, без автора */
function entry(n,kcal,portion,bju){n=String(n||'').trim().slice(0,60);var m=String(portion||'').trim().match(/^(\d+(?:[.,]\d+)?)\s*г?$/i),gr=m?parseFloat(m[1].replace(',','.')):0;
 if(key(n).length<2||kcal==null||!(kcal>=0)||!(gr>0&&gr<=5000))return null;var k=Math.round(kcal*100/gr);if(!(k<=900))return null;var e={n:n,k:k};if(bju&&bju.every(function(v){return v!=null;})){var a=bju.map(function(v){return Math.round(v*1000/gr)/10;});if(a[0]+a[1]+a[2]<=100){e.p=a[0];e.f=a[1];e.c=a[2];}}return e;}
var shared=[],busy=false,last=0;
function all(){var seen={};return DB.concat(shared).filter(function(x){var k=key(x.n);if(seen[k])return false;return seen[k]=true;});}
function load(d){shared=Object.keys(d||{}).map(function(i){var x=d[i]||{};return typeof x.n==='string'&&isFinite(x.k)&&{n:x.n,k:+x.k,p:x.p==null?null:+x.p,f:x.f==null?null:+x.f,c:x.c==null?null:+x.c,g:100,u:1};}).filter(Boolean);}
/* FD78: база читается частями и только новое; раз в неделю полностью, чтобы убрать удалённое */
function pages(since,acc,n){return g.fdCloud('GET','foods?orderBy=%22t%22&startAt='+since+'&limitToFirst=200').then(function(d){
 var ids=Object.keys(d||{}),max=since;ids.forEach(function(i){acc[i]=d[i];max=Math.max(max,+d[i].t||0);});
 return ids.length<200||max===since||n>50?acc:pages(max,acc,n+1);});}
function fetchFoods(){var full=Date.now()-ls('fd-foodfull',0)>6048e5,c=full?{}:ls('fd-foodshared',{}),since=0;
 Object.keys(c).forEach(function(i){since=Math.max(since,+c[i].t||0);});
 return pages(since,c,0).catch(function(e){if(!e||e.status!==400)throw e;return g.fdCloud('GET','foods');}).then(function(d){if(full)put('fd-foodfull',Date.now());return d||{};});}
function allowed(){return !!ls('fd-foodok',0);}
function sync(force){if(!g.fdCloud||busy||(!force&&Date.now()-last<6e5))return;busy=true;
 fetchFoods().then(function(d){last=Date.now();load(d);put('fd-foodshared',d);
  if(!allowed())return;
  return ls('fd-foodq',[]).reduce(function(chain,e){return chain.then(function(){if(!allowed())return;var k=key(e.n),path='foods/'+encodeURIComponent(k),
   done=function(){put('fd-foodq',ls('fd-foodq',[]).filter(function(x){return key(x.n)!==k;}));};
   if(d[k])return done();var v=Object.assign({},e,{t:{'.sv':'timestamp'}});
   return g.fdCloud('PUT',path,v).then(function(){d[k]=Object.assign({},e,{t:Date.now()});load(d);put('fd-foodshared',d);done();},
    function(err){return g.fdCloud('GET',path).then(function(x){if(x)return done();throw err;});});});},Promise.resolve());
 }).catch(function(){}).then(function(){busy=false;});}
function share(n,kcal,portion,bju){var e=entry(n,kcal,portion,bju);if(!e||!allowed())return;put('fd-foodq',ls('fd-foodq',[]).concat([e]).slice(-50));sync(true);}
function report(name){return g.fdCloud('PUT','foodrep/'+encodeURIComponent(key(name))+'/'+g.fdUid(),{ts:Date.now()});}
function review(box){box.textContent='Загружаю жалобы…';g.fdCloud('GET','foodrep').then(function(r){box.textContent='';var ids=Object.keys(r||{});if(!ids.length)box.textContent='Жалоб нет.';
 ids.forEach(function(k){var x=ls('fd-foodshared',{})[k],row=el('p','',(x?x.n+', '+x.k+' ккал / 100 г':k)+'. Жалоб: '+Object.keys(r[k]).length+' ');
  [['Удалить блюдо',true],['Оставить',false]].forEach(function(a){var b=el('button','btn',a[0]);b.type='button';b.onclick=function(){b.disabled=true;
   (a[1]?g.fdCloud('PUT','foods/'+encodeURIComponent(k),null):Promise.resolve()).then(function(){return g.fdCloud('PUT','foodrep/'+encodeURIComponent(k),null);}).then(function(){
    if(a[1]){var c=ls('fd-foodshared',{});delete c[k];put('fd-foodshared',c);load(c);}row.remove();}).catch(function(){b.disabled=false;});};row.append(b);});
  box.append(row);});}).catch(function(){box.textContent='Не удалось загрузить жалобы.';});}
function search(q){var w=norm(q).split(/\s+/);if(!w[0])return[];return all().filter(function(x){var n=norm(x.n);return w.every(function(t){return n.indexOf(t)>-1;});}).sort(function(a,b){return (norm(b.n).indexOf(w[0])===0)-(norm(a.n).indexOf(w[0])===0);}).slice(0,8);}
function meal(x,gr){var r=function(v){return v==null?null:Math.round(v*gr/10)/10;};return{name:x.n+', '+gr+' г',grams:gr,k:Math.round(x.k*gr/100),p:r(x.p),f:r(x.f),c:r(x.c)};}
g.FDFood={db:DB,search:search,meal:meal,share:share,entry:entry,key:key,load:load};load(ls('fd-foodshared',{}));if(typeof module!=='undefined')module.exports=g.FDFood;
if(!g.document)return;
var q='',list=[],pick=null,note='';
function el(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e;}
function recent(){try{return JSON.parse(localStorage.getItem('fd-foodrec'))||[];}catch(e){return[];}}
function draw(box){var out=box.lastChild;out.textContent='';
 if(pick){var lab=el('label','',pick.n+' — граммы '),i=el('input'),sum=el('p'),add=el('button','btn primary','Добавить в дневник'),back=el('button','btn','Назад');
  i.inputMode='decimal';i.value=pick.g;add.type=back.type='button';
  var calc=function(){var gr=parseFloat(i.value.replace(',','.')),ok=gr>0&&gr<=5000,m=ok&&meal(pick,gr);add.disabled=!ok;sum.textContent=ok?m.k+' ккал. '+(m.p==null?'БЖУ не указаны.':'Белки '+m.p+', жиры '+m.f+', углеводы '+m.c+' г'):'Введите вес от 1 до 5000 г';return m;};
  i.oninput=calc;back.onclick=function(){pick=null;draw(box);};
  add.onclick=function(){var m=calc();if(!m||!g.fdAddMeal)return;var r=[pick].concat(recent().filter(function(x){return x.n!==pick.n;})).slice(0,6);try{localStorage.setItem('fd-foodrec',JSON.stringify(r));}catch(e){}pick=null;q='';list=[];g.fdAddMeal(m);};
  lab.append(i);out.append(lab,sum,add,back);calc();
  if(pick.u&&g.fdCloud){var bad=el('button','btn','Сообщить об ошибке в блюде'),nm=pick.n;bad.type='button';bad.onclick=function(){bad.disabled=true;report(nm).then(function(){bad.textContent='Жалоба отправлена';},function(){bad.disabled=false;bad.textContent='Не отправлено. Нужны вход и сеть';});};out.append(bad);}
  return;}
 var rows=q?list:recent();if(!q&&rows.length)out.append(el('p','','Недавние'));
 rows.forEach(function(x){var b=el('button','fdf-row');b.type='button';b.append(el('span','',x.n),el('small','',Math.round(x.k)+' ккал / 100 г'+(x.u?', от людей':'')));b.onclick=function(){pick=x;draw(box);};out.append(b);});
 if(q&&!rows.length)out.append(el('p','',note||'В базе нет такого блюда.'));
 if(q.length>2){var o=el('button','btn','Искать в Open Food Facts');o.type='button';o.onclick=function(){online(box,o);};out.append(o);}}
function online(box,o){var asked=q;o.disabled=true;o.textContent='Ищу…';
 fetch('https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=10&app_name=FitDiary&fields=product_name,product_name_ru,brands,nutriments&search_terms='+encodeURIComponent(asked))
 .then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){if(asked!==q)return;
  list=(d.products||[]).map(function(p){var u=p.nutriments||{},n=p.product_name_ru||p.product_name;return n&&u['energy-kcal_100g']!=null&&{n:(n+(p.brands?' ('+p.brands.split(',')[0]+')':'')).slice(0,90),k:+u['energy-kcal_100g'],p:+u.proteins_100g||0,f:+u.fat_100g||0,c:+u.carbohydrates_100g||0,g:100};}).filter(Boolean);
  note='В Open Food Facts ничего не найдено.';draw(box);})
 .catch(function(){o.disabled=false;o.textContent='Нет связи. Повторить';});}
function mount(){var f=document.getElementById('mealForm');if(!f||document.getElementById('fdf'))return;
 var box=el('div');box.id='fdf';var i=el('input');i.type='search';i.placeholder='Поиск блюда: гречка, борщ…';i.setAttribute('aria-label','Поиск в базе блюд');i.value=q;
 i.oninput=function(){q=i.value.trim();pick=null;note='';list=search(q);draw(box);};
 var lab=el('label','fdf-share'),cb=el('input');cb.type='checkbox';cb.checked=allowed();cb.onchange=function(){put('fd-foodok',cb.checked?1:0);if(!cb.checked)put('fd-foodq',[]);};
 lab.append(cb,el('span','','Делиться блюдами, введёнными вручную: все пользователи увидят название, калории и БЖУ. Нужны вход, ккал и порция в граммах.'));
 var pol=el('a','','Политика конфиденциальности');pol.href='privacy.html';box.append(el('h3','','База блюд'),lab,pol);
 if(g.fdIsDev&&g.fdIsDev()){var rb=el('button','btn','Проверить жалобы'),rl=el('div');rb.type='button';rb.onclick=function(){review(rl);};box.append(rb,rl);}
 box.append(i,el('div'));sync();f.parentNode.insertBefore(box,f);draw(box);}
new MutationObserver(mount).observe(document.documentElement,{childList:true,subtree:true});
})(typeof window!=='undefined'?window:globalThis);
