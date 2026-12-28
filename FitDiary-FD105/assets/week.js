/* Недельный итог: неделя с понедельника, один следующий шаг. Тест: week.test.js */
(function(g){
function iso(t){return new Date(t).toISOString().slice(0,10)}
function compute(days,bw,today,goals){
 var t=Date.parse(today+'T00:00:00Z'),n=(new Date(t).getUTCDay()+6)%7+1,tr=0,vol=0,food=0,k=0,p=0,w=[];
 for(var i=n-1;i>=0;i--){var d=iso(t-i*864e5),x=(days||{})[d]||{},did=0;
  (x.exercises||[]).forEach(function(e){(e.sets||[]).forEach(function(s){if(!s||s.wu||!(s.done||s.r!=null&&s.r!==''))return;did=1;vol+=(+s.w||0)*(+s.r||0)})});
  tr+=did;
  var dk=0,dp=0;(x.meals||[]).forEach(function(m){dk+=+m.k||0;dp+=+m.p||0});
  if(dk>=800){food++;k+=dk;p+=dp}
  if(bw&&bw[d]>0)w.push(+bw[d])}
 var prot=food?Math.round(p/food):null,goal=+(goals||{}).p||0;
 var next=food<n-1?'food':!tr?'train':goal&&prot!=null&&prot<goal*0.8?'protein':'keep';
 return {passed:n,full:n===7,trainings:tr,volume:Math.round(vol),foodDays:food,kcal:food?Math.round(k/food):null,protein:prot,
  weight:w.length>1?Math.round((w[w.length-1]-w[0])*10)/10:null,next:next}}
g.FDWeek={compute:compute};
if(typeof module!=='undefined')module.exports=g.FDWeek;
if(!g.document)return;
var STEP={food:['Записывайте еду каждый день.','Log your food every day.'],train:['Запланируйте тренировку на этой неделе.','Plan a workout this week.'],
 protein:['Добавьте белок в один из приёмов пищи.','Add protein to one of your meals.'],keep:['Продолжайте в том же темпе.','Keep the same pace.']};
function put(){var A=g.FD77,root=document.getElementById('secWork');if(!A||!root)return;
 var c=root.querySelector('.fdweek');if(!c){c=document.createElement('section');c.className='fdweek';root.append(c)}
 var en=g.FDL==='en',now=new Date(),r=compute(A.days,A.bw,iso(now-now.getTimezoneOffset()*6e4),A.goals);
 function t(a,b){return en?b:a}
 function num(v,u){return v==null?t('нет данных','no data'):v.toLocaleString(en?'en':'ru')+' '+u}
 c.textContent='';
 function line(tag,x){var e=document.createElement(tag);e.textContent=x;c.append(e)}
 line('b',t('Итог недели','Week summary'));
 if(!r.full)line('small',t('Неделя неполная: день '+r.passed+' из 7.','Incomplete week: day '+r.passed+' of 7.'));
 line('p',t('Тренировок: ','Workouts: ')+r.trainings+t(', объём ',', volume ')+num(r.volume,t('кг','kg')));
 line('p',t('Калории в среднем: ','Average calories: ')+num(r.kcal,t('ккал','kcal')));
 line('p',t('Белок в среднем: ','Average protein: ')+num(r.protein,t('г','g')));
 line('p',t('Изменение веса: ','Weight change: ')+num(r.weight,t('кг','kg')));
 line('p',t('Дальше: ','Next: ')+STEP[r.next][en?1:0])}
var st=document.createElement('style');st.textContent='.fdweek{order:5;border:1px solid var(--line,#8884);border-radius:14px;padding:14px;margin:12px 0;display:flex;flex-direction:column;gap:8px}.fdweek p{margin:0}.fdweek small{opacity:.7}';
document.head.append(st);
document.addEventListener('DOMContentLoaded',function(){var b=document.getElementById('body');if(b){new MutationObserver(put).observe(b,{childList:true});put()}});
})(typeof window!=='undefined'?window:globalThis);
