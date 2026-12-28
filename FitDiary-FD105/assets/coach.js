/* Тренер-помощник с лицом выбранного героя. Советы считаются на устройстве. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},F=window.FD62;
var tabs=document.getElementById("tabs");if(!F||!tabs)return;
function get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}}
function set(k,v){var g=get("wd-game");g[k]=v;localStorage.setItem("wd-game",JSON.stringify(g))}
function off(){return !!get("wd-game").coachOff}
function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function tab(){var b=$("#tabs .tb.on");return b?b.dataset.t:""}
/* Фразы: настоящие цитаты только с источником, остальное пишет приложение */
var Q={phelps:["«Ничему нельзя ставить предел».","Майкл Фелпс, перевод; olympics.com"],
lucifer:["«Ум — сам себе место: он может сделать из Ада Небо».","Мильтон, «Потерянный рай», пересказ строки Сатаны"],
mori:["«Мне нравятся горы».","надпись на арте о Мори Бунтаро"]};
var OWN={mori:"Один шаг, потом следующий. Вершина подождёт.",barrett:"Ровная неделя красивее одного рывка.",lade:"Сначала чистая техника, потом блины.",phelps:"Ровный темп держит дольше, чем рывок.",lucifer:"Вернуться после паузы тоже сила.",me:"Ваш путь, ваш темп."};
function phrase(){var id=F.hero()[0],q=Q[id];return q&&Math.random()<.6?q[0]+" — "+q[1]:OWN[id]}
function data(){var d=get("wd-me"),t=d[iso(new Date())]||{},ex=t.exercises||[],meals=t.meals||[],o={d:d,ex:ex,meals:meals,sets:0,done:0,vol:0,k:0,p:0};
 ex.forEach(function(e){(e.sets||[]).forEach(function(s){o.sets++;if(s.done){o.done++;o.vol+=(+s.w||0)*(+s.r||0)}})});
 meals.forEach(function(m){o.k+=+m.k||0;o.p+=+m.p||0});return o}
function train(){var x=data();
 if(!x.ex.length){var back=0,i=new Date();for(var n=1;n<=3;n++){i.setDate(i.getDate()-1);if(((x.d[iso(i)]||{}).exercises||[]).length)back++}
  return back===3?"Три дня подряд в деле. Сегодня можно отдохнуть или пройтись.":"Тренировки на сегодня ещё нет. Начните с разминки и одного упражнения."}
 if(x.done<x.sets)return "Осталось подходов: "+(x.sets-x.done)+". Отдохните минуту-две и держите технику.";
 var up="";x.ex.some(function(e){var cur=Math.max.apply(0,(e.sets||[]).map(function(s){return +s.w||0}));
  var k=Object.keys(x.d).filter(function(k){return k<iso(new Date())&&(x.d[k].exercises||[]).some(function(o){return o.name===e.name})}).sort().pop();if(!k)return false;
  var old=Math.max.apply(0,x.d[k].exercises.filter(function(o){return o.name===e.name})[0].sets.map(function(s){return +s.w||0}));
  if(cur>old){up=" «"+e.name+"»: +"+String(Math.round((cur-old)*10)/10).replace(".",",")+" кг к прошлому разу.";return true}});
 return "Все подходы закрыты, объём "+Math.round(x.vol)+" кг."+up+" Теперь еда и сон."}
function food(){var x=data();
 if(!x.meals.length)return "Еда за сегодня пока не записана. Запишите хоть один приём, и я подскажу.";
 var t="Приёмов пищи: "+x.meals.length+", "+Math.round(x.k)+" ккал, белка "+Math.round(x.p)+" г. ";
 return t+(x.p<60?"Добавьте белок: творог, яйца, рыбу, курицу или бобовые.":"С белком хорошо. Не забудьте овощи и воду.")}
function advice(){var t=tab();return t==="food"?food():t==="journal"?"Запишите одной строкой, что сегодня получилось. Через месяц это поможет увидеть путь.":train()}
function face(cls){return '<img class="av '+(cls||"")+'" alt="" src="'+F.src()+'" style="object-position:'+F.pos()+'">'}
var btn=document.createElement("button");btn.type="button";btn.className="fd-media-shortcut c-fab";btn.id="fdCoachFab";btn.setAttribute("aria-label","Тренер");
btn.onclick=function(e){e.stopPropagation();menu()};
var bub,last=0,count=0,timer,seen={};
function hide(){if(bub){bub.remove();bub=null}}
function say(text,force){if(!force&&(off()||!get("wd-game").hero))return;if($("#fd61,#fd62,#coach")||tabs.hidden)return;hide();
 bub=document.createElement("div");bub.id="cBub";bub.setAttribute("role","status");bub.innerHTML=face()+'<p>'+esc(text)+'</p><button aria-label="Закрыть">✕</button>';
 $("button",bub).onclick=hide;document.body.append(bub);clearTimeout(timer);timer=setTimeout(hide,force?12000:5000)}
/* новый раздел: один комментарий, дальше не чаще раза в 3 минуты; всего до 6 за запуск */
function auto(){var t=tab();if(Date.now()-last<(seen[t]?18e4:15e3)||count>=0||$("#fd61,#fd62,#coach"))return;seen[t]=1;last=Date.now();count++;say(count%3===0?phrase():advice())}
function sheet(html){close();var s=document.createElement("div");s.id="coach";s.setAttribute("role","dialog");s.setAttribute("aria-modal","true");s.innerHTML='<div class="c-sheet">'+html+'</div>';
 s.onclick=function(e){if(e.target===s)close()};document.body.append(s);return s}
function close(){var c=$("#coach");if(c)c.remove()}
function head(){return '<div class="c-head">'+face()+'<div><b>'+F.hero()[1]+'</b><small>ваш тренер в FitDiary</small></div><button class="c-x" aria-label="Закрыть">✕</button></div>'}
function menu(){hide();var s=sheet(head()+'<button data-a="tip" class="c-main">Дать совет</button><button data-a="chat">Открыть чат</button><button data-a="hero">Сменить героя</button><button data-a="off">Скрыть помощника</button>');
 $(".c-x",s).onclick=close;s.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){var a=b.dataset.a;close();
  if(a==="tip")say(advice(),true);if(a==="chat")chat();if(a==="hero")F.choose();
  if(a==="off"){set("coachOff",true);sync();say("Скрываюсь. Вернуть меня можно в разделе «Ещё».",true)}}})}
var log=[];
function answer(q,done){var g=get("wd-game"),key=localStorage.getItem("wd-gkey")||"";try{var j=JSON.parse(key);if(typeof j==="string")key=j}catch(e){}
 function local(){done(/болит|боль|травм|кружится/i.test(q)?"При боли остановите упражнение и покажитесь врачу. Я не ставлю диагнозы.":/ед[аыуеой]|поел|белк|пит|калор/i.test(q)?food():/отдых|сон|устал/i.test(q)?"Сон и дни отдыха тоже часть тренировки. Если устали, снизьте вес или сделайте прогулку.":train())}
 if(!g.coachAI||!key)return local();
 var x=data(),sys="Ты тренер-помощник приложения FitDiary. Отвечай по-русски, коротко, дружелюбно. Ты не реальный человек и не персонаж: не выдавай себя за них и не выдумывай цитаты. Не ставь диагнозы, не советуй жёсткие диеты. Сегодня: "+x.ex.map(function(e){return e.name}).join(", ")+"; подходов "+x.done+" из "+x.sets+"; "+Math.round(x.k)+" ккал, белка "+Math.round(x.p)+" г.";
 var urls=["https://us-central1-fit-dairy-cce31.cloudfunctions.net/gemini/v1beta/models","https://generativelanguage.googleapis.com/v1beta/models"];
 (function go(n){fetch(urls[n]+"/gemini-3.8-flash:generateContent?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:sys}]},contents:log.slice(-8).map(function(m){return {role:m[0]?"user":"model",parts:[{text:m[1]}]}})})})
  .then(function(r){return r.json()}).then(function(j){done(j.candidates[0].content.parts.map(function(p){return p.text||""}).join(""))})
  .catch(function(){if(!n)return go(1);local()})})(0)}
function chat(){var g=get("wd-game");if(!log.length)log.push([0,"Привет! Спросите про тренировку, еду или отдых."]);
 var s=sheet(head()+'<div class="c-log"></div><label class="c-ai"><input type="checkbox"'+(g.coachAI?" checked":"")+'> Умные ответы через Gemini: вопрос и сводка дня уйдут в Google</label><div class="c-send"><input type="text" aria-label="Сообщение" placeholder="Напишите тренеру"><button class="c-main">Отправить</button></div>');
 s.firstChild.classList.add("c-full");var box=$(".c-log",s),inp=$(".c-send input",s);
 function draw(){box.innerHTML=log.map(function(m){return '<p class="'+(m[0]?"me":"")+'">'+esc(m[1])+'</p>'}).join("");box.scrollTop=box.scrollHeight}
 function send(){var q=inp.value.trim();if(!q)return;inp.value="";log.push([1,q]);draw();answer(q,function(a){log.push([0,a]);if(box.isConnected)draw()})}
 $(".c-x",s).onclick=close;$(".c-ai input",s).onchange=function(){set("coachAI",this.checked)};$(".c-send button",s).onclick=send;inp.onkeydown=function(e){if(e.key==="Enter")send()};draw()}
var prev="";
function place(){var h=bub&&bub.isConnected?bub.offsetHeight:0;
  document.documentElement.style.setProperty("--fdlift",(h?Math.max(0,h-2):0)+"px");
  btn.style.setProperty("--fdbase",document.getElementById("fdMediaShortcut")?"140px":"86px")}
function sync(){
 if(off()){if(btn.isConnected)btn.remove()}else{if(!btn.isConnected)document.body.append(btn);if(btn.hidden!==tabs.hidden)btn.hidden=tabs.hidden;var k=F.src();if(btn.dataset.k!==k){btn.dataset.k=k;btn.innerHTML=face()}}
  place();
 var t=tab(),main=$("main"),b=$("#coachBack");
 if(off()&&t==="settings"&&main&&!b){b=document.createElement("button");b.id="coachBack";b.textContent="Вернуть тренера-помощника";b.onclick=function(){set("coachOff",false);b.remove();sync()};var h=[].filter.call(main.querySelectorAll("header.top"),function(x){return x.offsetParent})[0];if(h)h.after(b);else main.prepend(b)}
 else if(b&&(t!=="settings"||!off()))b.remove();
 if(t&&t!==prev&&!tabs.hidden){prev=t;if(!off())hide();if(t!=="settings"&&t!=="media")setTimeout(auto,1500)}}
window.FDCoach={advice:advice,say:say,menu:menu};
new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden"]});sync();
var st=document.createElement("style");st.textContent='.fd-media-shortcut{bottom:calc(env(safe-area-inset-bottom,0px) + 86px + var(--fdlift,0px))!important;transition:bottom .2s}#fdCoachFab{bottom:calc(env(safe-area-inset-bottom,0px) + var(--fdbase,140px) + var(--fdlift,0px))!important}#fdCoachFab[hidden]{display:none!important}#fdCoachFab .av{width:40px;height:40px}#fdCoachFab{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}#fdCoachFab .av{width:28px;height:28px}#cBub{position:fixed;z-index:990;right:8px;left:8px;bottom:calc(76px + env(safe-area-inset-bottom,0px));display:flex;gap:10px;align-items:center;padding:10px;border:1px solid #e2b354;border-radius:18px;background:#1f1715;color:#f3ecda;box-shadow:0 6px 24px #000a;font:15px/1.35 system-ui}#cBub .av{width:52px;height:52px;flex:none}#cBub p{flex:1;margin:0}#cBub button,.c-x{width:44px;height:44px;flex:none;border:0;background:none;color:#cfc3aa;font-size:16px}#coach{position:fixed;inset:0;z-index:1001;background:#0009;display:flex;align-items:flex-end;font:15px/1.4 system-ui}.c-sheet{width:100%;display:flex;flex-direction:column;gap:8px;padding:14px 16px calc(18px + env(safe-area-inset-bottom,0px));border-radius:22px 22px 0 0;border-top:1px solid #e2b354;background:#140f0d;color:#f3ecda}.c-full{height:88%}.c-head{display:flex;align-items:center;gap:12px}.c-head .av{width:56px;height:56px}.c-head div{flex:1;display:grid}.c-head b{font:700 18px "Noto Serif",serif;color:#e2b354}#coach button:not(.c-x),#coachBack{min-height:48px;border-radius:14px;border:1px solid #4a3b30;background:#1f1715;color:#f3ecda;font:inherit;padding:0 14px}#coach button.c-main{background:#e2b354;color:#14100a;border:0;font-weight:700}.c-log{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px}.c-log p{margin:0;max-width:85%;padding:10px 12px;border-radius:14px;background:#2a1f1a;white-space:pre-wrap}.c-log p.me{align-self:flex-end;background:#e2b354;color:#14100a}.c-ai{display:flex;gap:8px;font-size:14px;color:#cfc3aa}.c-send{display:flex;gap:8px}.c-send input{flex:1;min-width:0;min-height:48px;border-radius:14px;border:1px solid #4a3b30;background:#1f1715;color:#f3ecda;font:inherit;padding:0 12px}#coachBack{width:100%;margin-bottom:12px}';
document.head.append(st);
})();
