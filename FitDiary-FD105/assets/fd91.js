(function(){'use strict';
var O,body,head,foot,cur,data,timer,reply,edit,q='';
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function B(x,f,c){var b=el('button','btn '+(c||''),x);b.type='button';b.onclick=f;return b}
function I(p){var i=el('input','fld');i.placeholder=p;return i}
function me(){var m=window.fdMe&&fdMe();return m&&m.uid?m:null}
function api(m,p,v){return fdCloud(m,p,v)}
function fail(){toast('Не получилось. Проверьте интернет и попробуйте ещё раз.')}
function toast(t){var n=el('div','g91t',t);O.append(n);setTimeout(function(){n.remove()},2500)}
function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,10)}
function name(){return String(me().name||'Без имени').slice(0,60)}
function time(t){return new Date(t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
function screen(title,back){clearInterval(timer);head.textContent=body.textContent=foot.textContent='';head.append(B('‹',back),el('b','',title))}
function close(){clearInterval(timer);O.remove();O=null}
window.FDGroups=open;
function open(){if(O)return;O=el('div','g91');var s=getComputedStyle(document.body),bg=s.backgroundColor;O.style.background=/, 0\)$|transparent/.test(bg)?'var(--bg,#14120f)':bg;O.style.color=s.color;
 head=el('header');body=el('main');foot=el('footer');O.append(head,body,foot);document.body.append(O);list()}
function list(){screen('Группы',close);cur=null;
 if(!me()){body.append(el('p','','Войдите в аккаунт в настройках, чтобы пользоваться группами.'));return}
 foot.append(B('Новая группа',create,'primary'),B('Вступить по коду',join));
 api('GET','ug/'+me().uid).then(function(r){if(cur||!O)return;var k=Object.keys(r||{});if(!k.length)body.append(el('p','','Пока нет групп. Создайте первую или вступите по коду от друга.'));
  k.forEach(function(g){var row=B('',function(){chat(g)},'g91row'),txt=el('span'),last=el('small');txt.append(el('b','',r[g]),last);row.append(el('i','',String(r[g]).slice(0,1).toUpperCase()),txt);body.append(row);
   page('gr/'+g+'/x','limitToLast=1').then(function(x){var v=Object.values(x||{}).pop();last.textContent=v?v.n+': '+v.t:'Нет сообщений'},function(){last.textContent='Нет доступа'})})},fail)}
function create(){screen('Новая группа',list);var n=I('Название группы'),boxes=[];n.maxLength=40;body.append(n);
 var f=[];try{f=JSON.parse(localStorage.getItem('wd-follow'))||[]}catch(e){}
 if(f.length)body.append(el('p','','Добавить друзей'));
 f.forEach(function(u,i){var l=el('label','g91f'),c=el('input'),s=el('span','','Друг '+(i+1));c.type='checkbox';l.append(c,s);body.append(l);var o={c:c,u:u,n:s};boxes.push(o);
  api('GET','feed/'+u+'/name').then(function(v){if(typeof v==='string')s.textContent=v},function(){})});
 var go=B('Создать',function(){var t=n.value.trim();if(!t)return n.focus();go.disabled=true;var g=id(),u=me().uid,p='gr/'+g+'/';
  api('PUT',p+'o',u).then(function(){return api('PUT',p+'n',t)}).then(function(){return api('PUT',p+'m/'+u,name())}).then(function(){return api('PUT','ug/'+u+'/'+g,t)}).then(function(){
   return Promise.all(boxes.filter(function(b){return b.c.checked}).map(function(b){return api('PUT',p+'m/'+b.u,b.n.textContent.slice(0,60)).then(function(){return api('PUT','ug/'+b.u+'/'+g,t)})}))}).then(function(){chat(g)},function(){go.disabled=false;fail()})},'primary');
 foot.append(go)}
function join(){screen('Вступить по коду',list);var c=I('Код группы');body.append(c);
 foot.append(B('Вступить',function(){var g=c.value.trim(),u=me().uid;if(!/^[a-z0-9]{10,30}$/.test(g))return toast('Проверьте код');
  api('PUT','gr/'+g+'/m/'+u,name()).then(function(){return api('GET','gr/'+g+'/n')}).then(function(t){if(!t)throw 0;return api('PUT','ug/'+u+'/'+g,t)}).then(function(){chat(g)},function(){toast('Не получилось вступить. Проверьте код.')})},'primary'))}
function lg(w,e){if(window.fdLog)fdLog(w,e)}
function page(path,params){return api('GET',path+'?orderBy=%22%24key%22&'+params)}
function key(k){return encodeURIComponent('"'+k+'"')}
function chat(g){cur=g;reply=edit=null;q='';screen('…',list);
 var title=head.lastChild,pin=el('div','g91pin'),log=el('div'),bar=el('div','g91bar'),inp=el('textarea','fld'),p='gr/'+g+'/',tick=0,busy=false,more=false,sig='',first=true;
 data={o:null,n:'',m:{},p:'',b:{},x:{},r:{}};
 function live(){return cur===g&&O}
 var find=I('Поиск по загруженным сообщениям');find.hidden=true;find.oninput=function(){q=find.value.toLowerCase();draw()};
 head.append(B('🔍',function(){find.hidden=!find.hidden;find.value=q='';draw()}),B('ⓘ',info));body.append(find,pin,log);inp.placeholder='Сообщение';inp.maxLength=2000;inp.rows=1;
 var send=B('➤',function(){var t=inp.value.trim(),u=me().uid,n=data.m[u];if(!t)return;if(!n)return toast('Группа ещё загружается');send.disabled=true;
  var k=edit||id(),m=edit?Object.assign({},data.x[edit],{t:t,n:n,e:1}):{f:u,n:n,t:t,ts:Date.now()};if(!edit&&reply)m.r=reply;
  api('PUT',p+'x/'+k,m).then(function(){data.x[k]=m;inp.value='';reply=edit=null;bar.textContent='';send.disabled=false;draw(true)},function(e){lg('группа: отправка',e);send.disabled=false;fail()})},'primary');
 foot.append(bar,inp,send);
 function mode(label,text){bar.textContent='';bar.append(el('span','',label+': '+text.slice(0,60)),B('✕',function(){reply=edit=null;inp.value='';bar.textContent=''}));inp.focus()}
 function menu(k,m){var d=el('div','g91menu'),mine=m.f===me().uid,own=data.o===me().uid;d.onclick=function(){d.remove()};
  ['👍','❤️','🔥','💪','😂'].forEach(function(r){d.append(B(r,function(){var u=me().uid,v=((data.r[k]||{})[u])===r?null:r;api('PUT',p+'r/'+k+'/'+u,v).then(function(){(data.r[k]=data.r[k]||{})[u]=v;draw()},fail)}))});
  d.append(B('Ответить',function(){edit=null;reply=(m.n+': '+m.t).slice(0,100);mode('Ответ',reply)}),B('Копировать',function(){navigator.clipboard.writeText(m.t).catch(fail)}),B('Закрепить',function(){var t=m.t.slice(0,200);api('PUT',p+'p',t).then(function(){data.p=t;draw()},fail)}));
  if(mine)d.append(B('Изменить',function(){reply=null;edit=k;inp.value=m.t;mode('Изменение',m.t)}));
  if(mine||own)d.append(B('Удалить',function(){api('PUT',p+'x/'+k,null).then(function(){delete data.x[k];draw()},fail)}));O.append(d)}
 function draw(toEnd){if(!live())return;var s=JSON.stringify([data.x,data.r,data.p,q,more]);if(s===sig&&!toEnd)return;sig=s;
  var down=toEnd||body.scrollHeight-body.scrollTop-body.clientHeight<80,day='';log.textContent='';pin.textContent=data.p?'📌 '+data.p:'';pin.onclick=function(){api('PUT',p+'p',null).then(function(){data.p='';draw()},fail)};
  if(more)log.append(B('Показать раньше',older));
  Object.keys(data.x).sort().forEach(function(k){var m=data.x[k];if(q&&m.t.toLowerCase().indexOf(q)<0)return;
   var d=new Date(m.ts).toLocaleDateString('ru',{day:'numeric',month:'long'});if(d!==day)log.append(el('div','g91day',day=d));
   var b=el('div','g91m'+(m.f===me().uid?' my':''));if(m.f!==me().uid)b.append(el('b','',m.n));if(m.r)b.append(el('em','',m.r));b.append(el('span','',m.t));
   var rx=Object.values(data.r[k]||{}).join('');b.append(el('small','',(rx?rx+'  ':'')+(m.e?'изменено ':'')+time(m.ts)));b.onclick=function(){menu(k,m)};log.append(b)});
  if(down)body.scrollTop=body.scrollHeight}
 function older(){var k=Object.keys(data.x).sort()[0];page(p+'x','endAt='+key(k)+'&limitToLast=51').then(function(x){x=x||{};more=Object.keys(x).length>=51;Object.assign(data.x,x);draw();reactions()},fail)}
 function reactions(){var k=Object.keys(data.x).sort()[0];if(!k)return Promise.resolve();return page(p+'r','startAt='+key(k)).then(function(r){if(!live())return;data.r=r||{};draw()})}
 /* полное обновление: участники, закреп и последние 50 сообщений (правки и удаления) */
 function refresh(){return Promise.all([api('GET',p+'o'),api('GET',p+'n'),api('GET',p+'m'),api('GET',p+'p'),api('GET',p+'b'),page(p+'x','limitToLast=50')]).then(function(a){
   if(!live())return;if(!a[1])throw {status:403};data.o=a[0];data.n=title.textContent=a[1];data.m=a[2]||{};data.p=a[3]||'';data.b=a[4]||{};
   var x=a[5]||{},k=Object.keys(x).sort();
   Object.keys(data.x).forEach(function(i){if(k.length<50||i>=k[0])delete data.x[i]});Object.assign(data.x,x);
   if(first)more=k.length>=50;draw(first);first=false;return reactions()})}
 /* каждые 4 секунды качаем только то, что новее последнего сообщения */
 function poll(){var k=Object.keys(data.x).sort().pop();return page(p+'x',k?'startAt='+key(k)+'&limitToFirst=50':'limitToLast=50').then(function(x){if(!live())return;Object.assign(data.x,x||{});draw()})}
 function load(){if(!live()||busy)return;busy=true;(first||tick%8===0?refresh():poll()).then(function(){tick++;busy=false},function(e){busy=false;if(e&&(e.status===401||e.status===403)){clearInterval(timer);toast('Нет доступа к группе')}else lg('группа: загрузка',e)})}
 function info(){if(!data.o)return;screen(data.n,function(){chat(g)});var own=data.o===me().uid;body.append(el('p','','Код для приглашения: '+g),B('Скопировать код',function(){navigator.clipboard.writeText(g).then(function(){toast('Код скопирован')},fail)}),el('p','','Участники: '+Object.keys(data.m).length));
  Object.keys(data.m).forEach(function(u){var r=el('div','g91f');r.append(el('span','',data.m[u]+(u===data.o?' · админ':'')));if(own&&u!==data.o)r.append(B('Убрать',function(){var banned=true;
    api('PUT',p+'b/'+u,data.m[u]).catch(function(e){banned=false;lg('группа: блокировка',e)}).then(function(){return api('PUT',p+'m/'+u,null)}).then(function(){return api('PUT','ug/'+u+'/'+g,null)}).then(function(){r.remove();toast(banned?'Убран и заблокирован':'Убран, но блокировка не включилась')},fail)}));body.append(r)});
  if(own&&Object.keys(data.b).length){body.append(el('p','','Заблокированные'));Object.keys(data.b).forEach(function(u){var r=el('div','g91f');r.append(el('span','',data.b[u]),B('Разблокировать',function(){api('PUT',p+'b/'+u,null).then(function(){delete data.b[u];r.remove()},fail)}));body.append(r)})}
  if(!own)foot.append(B('Выйти из группы',function(){var u=me().uid;api('PUT','ug/'+u+'/'+g,null).then(function(){return api('PUT',p+'m/'+u,null)}).then(list,fail)}))}
 load();timer=setInterval(function(){if(!document.hidden)load()},4000)}
var st=el('style');st.textContent='.g91{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}.g91 header,.g91 footer{display:flex;gap:8px;padding:10px;align-items:center;flex-wrap:wrap}.g91 header b{flex:1;font-size:20px}.g91 main{flex:1;overflow:auto;padding:10px}.g91 .btn{width:auto;margin:0}.g91 footer textarea{flex:1;width:auto;margin:0}.g91 .g91row{display:flex;width:100%;gap:12px;text-align:left;margin-bottom:8px}.g91row i{width:44px;height:44px;border-radius:50%;background:var(--accent,#d8a84e);color:#171717;display:grid;place-items:center;font-style:normal;flex:none}.g91row span{min-width:0}.g91 small{display:block;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g91m{width:fit-content;max-width:85%;margin:4px 0;padding:8px 12px;border-radius:14px;background:var(--panel2,#8883);white-space:pre-wrap;overflow-wrap:anywhere}.g91m.my{margin-left:auto;background:var(--accent,#d8a84e);color:#171717}.g91m b,.g91m em{display:block;font-size:12px}.g91m em{border-left:3px solid;padding-left:6px}.g91day{text-align:center;opacity:.6;font-size:12px}.g91pin{position:sticky;top:0;background:#333;color:#fff;border-radius:8px;padding:0 8px}.g91bar{width:100%;display:flex;justify-content:space-between}.g91bar:empty{display:none}.g91f{display:flex;gap:10px;justify-content:space-between;align-items:center;padding:8px 0}.g91menu{position:absolute;inset:auto 0 0;display:flex;flex-wrap:wrap;gap:8px;padding:16px;background:#222;color:#fff}.g91t{position:absolute;top:60px;left:16px;right:16px;background:#333;color:#fff;padding:10px;border-radius:10px}#state51,#diag,[data-act=diag]{display:none!important}';
document.head.append(st);
setInterval(function(){['#chat header','#studentChatPanel','#students header','.c77'].forEach(function(s){var h=document.querySelector(s);if(h&&!h.querySelector('.g91b'))h.append(B('👥 Группы',open,'g91b'))})},1000);
})();
