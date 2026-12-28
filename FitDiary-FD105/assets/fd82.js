/* FD82: выполнение программы учеником (у тренера). FD83: лента друзей */
(function(){
function el(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;if(t==='button')e.type='button';return e;}
function vals(o){return Object.keys(o||{}).map(function(k){return o[k];}).filter(Boolean);}
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function done(plan,days,today,n){var out=[];for(var i=0;i<n;i++){var d=new Date(today);d.setDate(d.getDate()-i);var want=vals((plan||{})['d'+d.getDay()]).filter(function(x){return !x.a&&!x.o;});
 if(!want.length)continue;var have=vals(((days||{})[iso(d)]||{}).exercises),need=0,did=0;
 want.forEach(function(w){var s=0;have.forEach(function(e){if(e.name===w.n)s+=vals(e.sets).filter(function(q){return q.done;}).length;});need+=+w.ps||0;did+=Math.min(s,+w.ps||0);});
 if(need)out.push({date:iso(d),did:did,need:need});}return out;}
function summary(day){return vals((day||{}).exercises).map(function(e){var s=vals(e.sets).filter(function(q){return q.done;});if(!s.length)return null;
 var w=Math.max.apply(0,s.map(function(q){return +q.w||0;}));return e.name+': '+s.length+' подх.'+(w?', до '+w+' кг':'');}).filter(Boolean).join('; ').slice(0,600);}
if(typeof module!=='undefined'){module.exports={done:done,summary:summary};return;}
function follow(){try{return JSON.parse(localStorage.getItem('wd-follow'))||[];}catch(e){return[];}}
function progress(){var s=window.fdStudent&&fdStudent(),main=document.querySelector('main'),box=document.getElementById('fd82');
 if(!s){if(box)box.remove();return;}var r=done(s.plan,s.days,new Date(),14),sig=JSON.stringify(r);if(box&&box.dataset.s===sig)return;if(box)box.remove();
 box=el('div','c77');box.id='fd82';box.dataset.s=sig;box.append(el('b','','Выполнение программы за 14 дней'));
 if(!r.length)box.append(el('p','','Программа по дням недели ещё не назначена.'));
 r.forEach(function(x){box.append(el('p','',x.date.split('-').reverse().slice(0,2).join('.')+': '+x.did+' из '+x.need+' подходов'));});
 if(r.length)box.append(el('small','','Считается по текущей программе.'));main.append(box);}
window.FDFriends=friends;
function friends(){var host=document.getElementById('fdch-friends')||document.getElementById('settings');if(!host||host.hidden||!window.fdMe||host.querySelector('#fd83'))return;
 var me=fdMe(),box=el('div','c77'),msg=el('p'),feed=el('div');box.id='fd83';box.append(el('b','','Друзья'));host.append(box);
 if(!me.uid){box.append(el('p','','Войдите в аккаунт, чтобы делиться тренировками с друзьями.'));return;}
 function say(t){msg.textContent=t;}function fail(){say('Не получилось. Проверьте сеть и код.');}
 var code=el('input','fld');code.readOnly=true;code.value=me.uid;code.setAttribute('aria-label','Ваш код');box.append(el('p','','Ваш код для друзей:'),code);
 var inp=el('input','fld');inp.placeholder='Код друга';var add=el('button','btn','Добавить друга');
 add.onclick=function(){var id=inp.value.trim();if(!/^[A-Za-z0-9]{10,128}$/.test(id)||id===me.uid)return say('Неверный код.');
  fdCloud('PUT','feed/'+me.uid+'/friends/'+id,true).then(function(){localStorage.setItem('wd-follow',JSON.stringify(follow().filter(function(x){return x!==id;}).concat(id)));inp.value='';say('Добавлен. Чтобы видеть друг друга, он должен добавить ваш код.');rows();list();},fail);};
 var share=el('button','btn primary','Поделиться сегодняшней тренировкой');
 share.onclick=function(){var m=fdMe(),t=m.own&&summary(m.day);if(!t)return say('Сегодня нет выполненных подходов.');
  fdCloud('PUT','feed/'+m.uid+'/posts/'+m.date,{n:m.name.slice(0,60),t:t}).then(function(){say('Опубликовано.');list();},fail);};
 var show=el('button','btn','Показать ленту');show.onclick=list;box.append(inp,add,share,show,msg,feed);
 function list(){feed.textContent='';var all=[];Promise.all([me.uid].concat(follow()).map(function(id){return fdCloud('GET','feed/'+id+'/posts?orderBy=%22%24key%22&limitToLast=10').then(function(p){Object.keys(p||{}).forEach(function(d){all.push({d:d,n:p[d].n,t:p[d].t});});},function(){});})).then(function(){
   all.sort(function(a,b){return b.d.localeCompare(a.d);});feed.textContent='';if(!all.length)feed.append(el('p','','Пока пусто.'));
   all.slice(0,20).forEach(function(x){feed.append(el('p','',x.d.split('-').reverse().slice(0,2).join('.')+', '+x.n+': '+x.t));});});}
 var people=el('div');feed.before(people);
 function rows(){people.textContent='';follow().forEach(function(id){var row=el('div'),talk=el('div'),name=el('b','',nameOf(id)),open=el('button','btn','Чат'),poke=el('button','btn primary','Подначить 👊'),del=el('button','link','Убрать из друзей');
  open.onclick=function(){if(talk.firstChild){talk.textContent='';return;}chat(id,talk,name);};
  poke.onclick=function(){var k='wd-poke-'+id;if(Date.now()-(+localStorage.getItem(k)||0)<36e5)return say('Подначить можно раз в час.');poke.disabled=true;
   send(id,'n','Хватит отдыхать, пора на тренировку! 💪').then(function(){localStorage.setItem(k,Date.now());say('Подначка отправлена.');},fail).then(function(){poke.disabled=false;});};
  del.onclick=function(){fdCloud('PUT','feed/'+me.uid+'/friends/'+id,null).then(function(){localStorage.setItem('wd-follow',JSON.stringify(follow().filter(function(x){return x!==id;})));rows();},fail);};
  row.append(name,open,poke,del,talk);people.append(row);});}
 rows();
 function send(id,kind,text){return fdCloud('PUT','inbox/'+id+'/'+me.uid+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),{k:kind,t:text,n:fdMe().name.slice(0,60),ts:{'.sv':'timestamp'}});}
 function chat(id,talk,name){var log=el('div','fd83-log'),inp=el('input','fld'),go=el('button','btn','Отправить');inp.placeholder='Сообщение';inp.maxLength=500;talk.append(log,inp,go);
  var last='';function load(){if(!log.isConnected)return clearInterval(timer);if(document.hidden||!log.offsetParent)return;
   Promise.all([last5(me.uid,id),last5(id,me.uid)]).then(function(r){var all=vals(r[0]).map(function(m){if(m.n){names(id,m.n);name.textContent=m.n;}return{m:m,who:m.n};}).concat(vals(r[1]).map(function(m){return{m:m,who:'Вы'};}));
    all.sort(function(a,b){return a.m.ts-b.m.ts;});var sig=JSON.stringify(all);if(sig===last)return;last=sig;log.textContent='';all.slice(-30).forEach(function(x){log.append(el('p','',x.who+': '+x.m.t));});log.scrollTop=log.scrollHeight;
    var inc=vals(r[0]);if(inc.length)localStorage.setItem('wd-seen-'+id,Math.max.apply(0,inc.map(function(m){return m.ts;})));},function(){log.textContent='Не удалось загрузить чат. Проверьте сеть.';last='';});}
  go.onclick=function(){var t=inp.value.trim();if(!t)return;go.disabled=true;send(id,'m',t).then(function(){inp.value='';load();},fail).then(function(){go.disabled=false;});};
  var timer=setInterval(load,15000);load();}}
function last5(to,from){return fdCloud('GET','inbox/'+to+'/'+from+'?orderBy=%22%24key%22&limitToLast=30');}
function names(id,n){var o={};try{o=JSON.parse(localStorage.getItem('wd-names'))||{};}catch(e){}if(n){o[id]=n;localStorage.setItem('wd-names',JSON.stringify(o));}return o;}
function nameOf(id){return names()[id]||'Друг '+id.slice(0,6);}
/* подначку показываем, когда приложение открыто */
function banner(){var me=window.fdMe&&fdMe();if(!me||!me.uid||document.hidden||document.getElementById('fdPoke'))return;
 follow().forEach(function(id){last5(me.uid,id).then(function(r){var m=vals(r).filter(function(x){return x.k==='n';}).pop(),k='wd-poked-'+id;if(!m||m.ts<=(+localStorage.getItem(k)||0)||document.getElementById('fdPoke'))return;
  var b=el('button','btn primary',m.n+': '+m.t);b.id='fdPoke';b.onclick=function(){localStorage.setItem(k,m.ts);b.remove();};document.body.append(b);},function(){});});}
setTimeout(banner,5000);setInterval(banner,60000);
var st=el('style','','#fd83 .btn{width:100%;margin-top:8px;white-space:normal;height:auto}.fd83-log{max-height:240px;overflow:auto;overflow-wrap:anywhere}#fdPoke{position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:1500;white-space:normal;height:auto;padding:14px}');document.head.append(st);
new MutationObserver(function(){progress();friends();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});friends();
})();
