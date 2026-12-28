/* Живая норма калорий: расход по факту = средняя еда − тренд веса × 7700. Тест: norm.test.js */
(function(g){
var DAY=864e5;
function num(d){return Math.round(Date.parse(d+'T00:00:00Z')/DAY)}
function median(a){a=a.slice().sort(function(x,y){return x-y});var m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2}
function compute(days,bw,today){
 var t=num(today),w=Object.keys(bw||{}).filter(function(d){var n=num(d);return n<=t&&n>t-28&&bw[d]>0}).sort();
 var span=w.length?num(w[w.length-1])-num(w[0]):0,food=[];
 Object.keys(days||{}).forEach(function(d){var n=num(d);if(!w.length||n<num(w[0])||n>=num(w[w.length-1])||n>=t)return;
  var k=((days[d]||{}).meals||[]).reduce(function(s,m){return s+(+m.k||0)},0);if(k>=800)food.push(k)}); /* меньше 800 ккал считаем незаполненным днём */
 if(w.length<4||span<13||food.length<10)return {ok:false,weigh:Math.max(0,4-w.length),span:Math.max(0,13-span),food:Math.max(0,10-food.length)};
 var s=[];w.forEach(function(a,i){w.slice(i+1).forEach(function(b){s.push((bw[b]-bw[a])/(num(b)-num(a)))})});
 var slope=median(s),avg=food.reduce(function(a,b){return a+b},0)/food.length,tdee=avg-slope*7700; /* Тейл–Сен: один скачок веса не ломает тренд */
 if(tdee<1000||tdee>6000)return {ok:false,odd:true};
 return {ok:true,tdee:Math.round(tdee/10)*10,avg:Math.round(avg),week:slope*7,weight:median(w.slice(-3).map(function(d){return bw[d]})),logged:food.length}}
function propose(r,mode,cur,sex){
 var rate={lose:-0.005,keep:0,gain:0.0025}[mode]*r.weight,x=r.tdee+rate*7700/7;
 if(cur>0)x=Math.max(cur-150,Math.min(cur+150,x));
 return Math.max(sex==='f'?1200:1500,Math.round(x/10)*10)}
g.FDNorm={compute:compute,propose:propose};
if(typeof module!=='undefined')module.exports=g.FDNorm;
if(!g.document)return;

function t(ru,en){return g.FDL==='en'?en:ru}
function el(tag,cls,x){var e=document.createElement(tag);if(cls)e.className=cls;if(x!=null)e.textContent=x;return e}
function today(){var d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
function card(A){
 var cfg=A.cfg,p=cfg.profile||{},c=el('div','fdnorm'),s=cfg.norm||{};
 c.append(el('b','',t('Живая норма','Adaptive target')));
 if(!(p.a>=18)){if(p.a)return null;c.append(el('p','',t('Укажите дату рождения в настройках: расчёт доступен с 18 лет.','Add your birth date in Settings: available from age 18.')));return c}
 var r=compute(A.days,A.bw,today());
 if(!r.ok){c.append(el('p','',r.odd?t('Записи пока противоречат друг другу. Проверьте вес и еду.','Your entries do not add up yet. Check weight and food.'):
   t('Для расчёта осталось: взвешиваний '+r.weigh+', дней с едой '+r.food+(r.span?', дней наблюдения '+r.span:'')+'.','Still needed: '+r.weigh+' weigh-ins, '+r.food+' days with food'+(r.span?', '+r.span+' more days':'')+'.')));return c}
 var w=(r.week>0?'+':'−')+Math.abs(r.week).toFixed(1);if(g.FDL!=='en')w=w.replace('.',',');
 c.append(el('p','',t('Ваш расход: около '+r.tdee+' ккал в день. Ели в среднем '+r.avg+', вес '+w+' кг в неделю.','You burn about '+r.tdee+' kcal a day. Average intake '+r.avg+', weight '+w+' kg per week.')));
 var row=el('div','fdnorm-row');
 [['lose','Снижать','Lose'],['keep','Держать','Keep'],['gain','Набирать','Gain']].forEach(function(m){var b=el('button','chip',t(m[1],m[2]));b.type='button';b.setAttribute('aria-pressed',s.mode===m[0]);
  b.onclick=function(){cfg.norm={mode:m[0],at:s.at||null};A.save('wd-cfg',cfg);c.replaceWith(card(A))};row.append(b)});
 c.append(row);
 if(A.cfg.role==='student'&&A.cfg.code&&A.cfg.mode!=='solo')c.append(el('p','',t('Цель задаёт тренер.','Your coach sets the target.')));
 else if(s.mode){var cur=+A.goals.k||0,next=propose(r,s.mode,cur,p.s),wait=s.at?7-(num(today())-num(s.at)):0;
  if(wait>0)c.append(el('p','',t('Следующий пересмотр через '+wait+' дн.','Next review in '+wait+' days.')));
  else if(Math.abs(next-cur)<50)c.append(el('p','',t('Текущая цель подходит.','Your current target fits.')));
  else{var go=el('button','btn',t('Поставить цель '+next+' ккал','Set target to '+next+' kcal'));go.type='button';go.onclick=function(){cfg.norm={mode:s.mode,at:today()};A.save('wd-cfg',cfg);A.setGoalK(next)};c.append(go)}}
 c.append(el('small','',t('Оценка по дневнику, не медицинская рекомендация.','An estimate from your diary, not medical advice.')));
 return c}
function put(){var A=g.FD77,box=document.getElementById('meals');if(!A||!box||box.querySelector('.fdnorm')||A.kind()==='stu')return;
 var c=card(A);if(!c)return;var m=box.querySelector('.mw-card');if(m)m.after(c);else box.append(c)}
var st=el('style');st.textContent='.fdnorm{border:1px solid var(--line,#8884);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px}.fdnorm p{margin:0}.fdnorm small{opacity:.7}.fdnorm-row{display:flex;gap:8px;flex-wrap:wrap}.fdnorm .chip{min-height:48px}.fdnorm .chip[aria-pressed=true]{outline:2px solid var(--accent,#d8ab55)}';
document.head.append(st);
document.addEventListener('DOMContentLoaded',function(){var box=document.getElementById('meals');if(box){new MutationObserver(put).observe(box,{childList:true});put()}});
})(typeof window!=='undefined'?window:globalThis);
