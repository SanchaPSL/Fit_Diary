/* FD87: вид «Нутрициологии» и реплики героя строкой снизу */
(function(){
var css='body #fd83n{background:none;border:0;padding:0}body #fd83n>h3{font:700 24px "Playfair Display",serif;margin:18px 0 10px}body #fd83n .n-sec,body #fd83n .n-kna{border:0;border-radius:22px;padding:14px;background:linear-gradient(160deg,#2a201a,#171210);color:#f3ecda;--tone:#efc478}body #fd83n .n-s1{--tone:#b5cf82}body #fd83n .n-s2{--tone:#8fc7d8}body #fd83n .n-sec h3{font:600 18px "Playfair Display",serif;color:var(--tone);margin:0 0 10px}body #fd83n .n-grid{gap:8px}body #fd83n .n-one,body #fd83n .n-big{border:0;border-radius:14px;background:#ffffff0d;padding:4px 10px}body #fd83n .n-one.main{box-shadow:inset 3px 0 var(--tone)}body #fd83n .n-one em,body #fd83n .n-r em{display:block;height:5px;border-radius:5px;background:#ffffff1a;overflow:hidden;margin-top:5px}body #fd83n .n-one em i,body #fd83n .n-r em i{display:block;height:100%;background:var(--tone,#efc478)}body #fd83n summary b{font-size:15px}body.fd87 #cBub{display:none}#fd87{position:fixed;z-index:980;left:8px;right:8px;bottom:calc(76px + env(safe-area-inset-bottom,0px));display:flex;gap:8px;align-items:center;padding:6px 6px 6px 10px;border-radius:16px 16px 16px 4px;background:#241b17f5;border:1px solid #efc47866;color:#f3ecda;font:13px/1.3 system-ui}#fd87 .av{width:30px;height:30px;flex:none}#fd87 p{flex:1;margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#fd87.open p{display:block}#fd87 button{border:0;background:none;color:#cfc3aa;width:32px;height:32px}#fd87t{width:100%;min-height:48px;margin:8px 0;border-radius:14px;border:1px solid #efc478;background:none;color:inherit;font:inherit}';
var st=document.createElement('style');st.textContent=css;document.head.append(st);
var TIP={food:['Смотрите на недобор за неделю, один день мало что решает.','Железо из круп и бобовых усваивается лучше вместе с витамином C.','Вес порции обязателен: без него блюдо не попадёт в нутрициологию.','Чай и кофе лучше пить не вместе с едой, богатой железом.'],
sport:['Записывайте вес и повторы сразу после подхода.','Перед рабочим весом сделайте 1–2 разминочных подхода.','Боль в суставе — повод остановить упражнение.'],
journal:['Одна строка о сне и самочувствии объяснит цифры через месяц.','Отметьте, что сегодня получилось.'],
media:['Сверяйте технику по разбору, начиная с лёгкого веса.'],settings:['Здесь можно выключить мои реплики.']};
/* свои слова в духе героя; у реальных людей это не цитаты */
var P={mori:['…Иду дальше.','Тихо. Только следующий шаг.','Гора не торопит. И я не буду.'],
barrett:['Спина ровно. Даже на кухне.','Без суеты: стиль любит регулярность.','Выглядит легко, когда сделано много раз.'],
lade:['Техника. Потом ещё техника. Потом блины.','Сними подход на видео, не спорь с зеркалом.','Маленький плюс на штанге тоже плюс.'],
phelps:['Дорожка одна: твоя.','Разминка — это уже заплыв.','Темп! Ровный темп.'],
lucifer:['Ну что, смертный, снова кефир? Одобряю.','Искушение дня: пропустить тренировку. Скучно.','Падал. Поднимался. Рекомендую второе.'],
me:['Ваш путь, ваш темп.','Сегодня против вас только вчерашний вы.']};
var EGG={mori:['🥚 Мори — герой манги «Kokou no Hito» (The Climber) о скалолазе-одиночке.','🥚 …Верёвка? Сегодня без неё. В приложении.'],
barrett:['🥚 Джордан Барретт родом из австралийского Байрон-Бея.'],lade:['🥚 Три кита зала: присед, жим, тяга. Этот герой открывается за них.'],
phelps:['🥚 У Майкла Фелпса 23 олимпийских золота.'],lucifer:['🥚 У Мильтона он и в аду не жаловался на день ног.','🥚 Имя значит «несущий свет». Выключать экран всё равно можно.'],me:['🥚 Секретный герой этого приложения — тот, кто вернулся после паузы.']};
if(window.FDL==='en'){TIP={food:['Judge shortfalls over a week, not one day.','Iron from grains and legumes absorbs better with vitamin C.','Add the portion weight, or the dish is left out of nutrition.'],sport:['Log weight and reps right after each set.','Do 1–2 warm-up sets first.','Joint pain means stop the exercise.'],journal:['One line about sleep explains the numbers later.'],media:['Check technique starting with light weight.'],settings:['You can switch my lines off here.']};
P={mori:['…I keep going.','Quiet. Just the next step.'],barrett:['Back straight. Even in the kitchen.','Style loves consistency.'],lade:['Technique. More technique. Then plates.','Film your set.'],phelps:['One lane: yours.','Steady pace!'],lucifer:['Kefir again, mortal? I approve.','Fell. Got up. Try the second.'],me:['Your path, your pace.']};
EGG={mori:['🥚 Mori is the lone climber from the manga “The Climber”.'],barrett:['🥚 Jordan Barrett comes from Byron Bay, Australia.'],lade:['🥚 Squat, bench, deadlift unlock this hero.'],phelps:['🥚 Michael Phelps has 23 Olympic golds.'],lucifer:['🥚 The name means “light-bringer”.'],me:['🥚 The secret hero is whoever came back after a break.']}}
function on(){return localStorage.getItem('fd87-say')!=='0'}
function pick(a){return a[Math.random()*a.length|0]}
function tab(){var b=document.querySelector('#tabs .tb.on');return b?b.dataset.t:''}
function hero(){try{return window.FD62.hero()[0]}catch(e){return 'me'}}
var box,prev;
function hide(){if(box){box.remove();box=null}}
function show(){hide();var t=tab();if(!on()||!t||document.getElementById('tabs').hidden)return;var r=Math.random(),h=P[hero()]?hero():'me',text=r<.07?pick(EGG[h]):r<.35?pick(P[h]):(r>.65&&(t==='food'||t==='diary')&&window.FDCoach)?FDCoach.advice():pick(TIP[t]||TIP.sport);
 box=document.createElement('div');box.id='fd87';var f=document.querySelector('#fdCoachFab .av');if(f)box.append(f.cloneNode(true));
 var p=document.createElement('p');p.textContent=text;var x=document.createElement('button');x.textContent='✕';x.setAttribute('aria-label',window.FDL==='en'?'Hide':'Скрыть');x.onclick=hide;p.onclick=function(){box.classList.toggle('open')};box.append(p,x);document.body.append(box)}
function toggle(){var main=document.querySelector('main'),b=document.getElementById('fd87t');if(tab()!=='settings'){if(b)b.remove();return}if(b||!main)return;
 b=document.createElement('button');b.id='fd87t';function l(){b.textContent=window.FDL==='en'?'Hero lines: '+(on()?'on':'off'):'Реплики героя: '+(on()?'включены':'выключены')}l();
 b.onclick=function(){localStorage.setItem('fd87-say',on()?'0':'1');l();show()};main.prepend(b)}
document.body.classList.add('fd87');
function sync(){var t=tab();var k=t+document.getElementById('tabs').hidden;if(k!==prev){prev=k;show()}toggle()}
new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});sync();
})();
/* значки вместо эмодзи; в минимализме (html.min) остаются эмодзи */
(function(){
var K={'🧬':'M12 21C5 19 3 13 4 6M12 21c7-2 9-8 8-15M4 9q4 0 4 4q-4 0-4-4M20 9q-4 0-4 4q4 0 4-4M6 15q4-1 5 3q-4 1-5-3M18 15q-4-1-5 3q4 1 5-3','💧':'M12 3C8 9 6 12 6 15a6 6 0 0012 0c0-3-2-6-6-12z','🍊':'M12 8a4 4 0 100 8 4 4 0 100-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2','🪨':'M7 4h10l4 6-9 11-9-11zM3 10h18M9 10l3 11 3-11','🍽':'M9 3h6M10 3v3C5 9 6 15 10 21h4c4-6 5-12 0-15V3M10 7C5 5 4 9 7 11M14 7c5-2 6 2 3 4','🎬':'M12 3a9 9 0 100 18 9 9 0 100-18M10 8l6 4-6 4z'};
var css='html.stk body #fd83n .n-sec,html.stk body #fd83n .n-kna,html.min:not(.dk) body #fd83n .n-sec,html.min:not(.dk) body #fd83n .n-kna{background:#fffaf0;color:#1c1512;border:1px solid #1c151233}html.stk body #fd83n,html.min:not(.dk) body #fd83n{--tone:#8a1c24}html.stk body #fd83n .n-sec,html.min:not(.dk) body #fd83n .n-sec{--tone:#8a1c24}html.stk body #fd83n .n-one,html.stk body #fd83n .n-big,html.min:not(.dk) body #fd83n .n-one,html.min:not(.dk) body #fd83n .n-big{background:#1c15120a}html.stk #fd83n em,html.min:not(.dk) #fd83n em{background:#1c15121f!important}html:not(.min) fd-i.fi{font-size:0;font-style:normal;display:inline-block!important;width:20px!important;height:20px!important;margin:0!important;padding:0!important;position:static!important;vertical-align:middle;line-height:0;background:#efc478;-webkit-mask:var(--i) center/contain no-repeat}html.stk:not(.min) fd-i.fi{background:#b0202a}fd-i.fi{font-style:normal}';
css+='html.stk body #fd83n{background:#f4ecdc;color:#1c1512;border-radius:22px;padding:12px}html.stk #fd83n h3,html.stk #fd83n p{color:inherit}';
Object.keys(K).forEach(function(e){css+='fd-i.fi[data-e="'+e+'"]{--i:url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+K[e]+'"/></svg>')+'")}'});
var st=document.createElement('style');st.textContent=css;document.head.append(st);
var re=/(🧬|💧|🍊|🪨|🍽️?|🎬)/u;
function run(){var box=document.getElementById('fd83n');if(!box)return;var w=document.createTreeWalker(box,4),a=[],n;while(n=w.nextNode())if(re.test(n.data)&&n.parentNode.className!=='fi')a.push(n);
 a.forEach(function(n){var f=document.createDocumentFragment();n.data.split(re).forEach(function(s,i){if(!s)return;if(i%2){var x=document.createElement('fd-i');x.className='fi';x.dataset.e=s.replace('\uFE0F','');x.textContent=s;f.append(x)}else f.append(s)});n.replaceWith(f)})}
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run();
})();
