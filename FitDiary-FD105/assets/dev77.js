/* FD77: пульт разработчика и удалённые настройки. Публикует только аккаунт разработчика: это проверяют правила Firebase (v2/app).
   Из облака приходят данные по схеме, а не код: clean() отбрасывает всё лишнее. Тест: dev77.test.js */
(function(g){
var VER=77;
var FL={water:"Счётчик воды",path:"«Мой путь» и подвиги",next:"Подсказка веса на сегодня",tips:"Совет дня на главном",wk:"График объёма за 7 дней",done:"«Сделано за день»",coach:"Кнопка «Тренер» в меню",media:"Раздел «Медиа» в меню",year:"Вкладка «Год»",act:"Вкладка «Активность»",photo:"Распознавание еды по фото",barcode:"Поиск по штрихкоду",guide:"Ссылка на руководство"};
var HB=[["day77","Кольца дня и кнопка тренировки"],["wat77","Быстрые кнопки и вода"],["wk77","График объёма"],["tip77","Совет дня"],["fd61Open","Мой путь"]];
var PROPS={color:1,"background-color":1,"font-size":1,"border-radius":1};
function str(v,m){return typeof v==="string"?v.trim().slice(0,m):"";}
function link(v){v=str(v,500);return /^https:\/\/[^\s"'<>]+$/i.test(v)?v:"";}
function css(v){return str(v,8000).replace(/<[\s\S]*?>|<|@import[^;]*;?|@charset[^;]*;?/gi,"").replace(/url\(\s*(['"]?)(?!(?:fd60|refs|embedded)\/)[^)]*\)/gi,"none").replace(/expression\s*\(|javascript:|behavior\s*:|-moz-binding/gi,"");}
function sel(v){v=str(v,300);return v&&!/[{}<;@]/.test(v)&&!/^\s*(\*|html|body|main)\s*$/i.test(v)?v:"";}
function list(v,n){return Array.isArray(v)?v.slice(0,n):[];}
function clean(r){
 r=r&&typeof r==="object"?r:{};var o={v:VER,texts:[],css:[],hide:[],off:[],home:[],progs:[],tips:[],css2:css(r.css2),ann:null,upd:null,vids:{}};
 list(r.texts,300).forEach(function(x){var a=str(x&&x.a,300),b=typeof(x&&x.b)==="string"?x.b.slice(0,300):null;if(a&&b!=null&&a!==b)o.texts.push({a:a,b:b});});
 list(r.css,300).forEach(function(x){var s=sel(x&&x.s),v=str(x&&x.v,30);if(s&&PROPS[x.p]&&/^(#[0-9a-f]{3,8}|\d{1,3}px)$/i.test(v))o.css.push({s:s,p:x.p,v:v});});
 list(r.hide,100).forEach(function(x){x=sel(x);if(x)o.hide.push(x);});
 list(r.off,40).forEach(function(x){if(FL[x])o.off.push(x);});
 list(r.home,10).forEach(function(x){if(HB.some(function(h){return h[0]===x;})&&o.home.indexOf(x)<0)o.home.push(x);});
 list(r.tips,60).forEach(function(x){x=str(x,220);if(x)o.tips.push(x);});
 list(r.progs,30).forEach(function(p){if(!p)return;var d=list(p.days,7).map(function(y){return Array.isArray(y)?[str(y[0],40),list(y[1],15).map(function(e){return Array.isArray(e)&&str(e[0],70)?[str(e[0],70),Math.max(1,Math.min(10,parseInt(e[1],10)||3)),str(String(e[2]||"8-10"),12)]:null;}).filter(Boolean)]:null;}).filter(function(y){return y&&y[0]&&y[1].length;});if(str(p.n,60)&&d.length&&/^[\w-]{1,30}$/.test(p.id))o.progs.push({id:p.id,n:str(p.n,60),d:str(p.d,200),days:d});});
 var a=r.ann;if(a&&str(a.t,90))o.ann={id:str(String(a.id||1),20),t:str(a.t,90),b:str(a.b,600),u:link(a.u),l:str(a.l,30),w:["all","solo","student","coach"].indexOf(a.w)>=0?a.w:"all",to:/^\d{4}-\d\d-\d\d$/.test(a.to)?a.to:""};
 var u=r.upd;if(u&&parseInt(u.v,10)>0&&link(u.u))o.upd={v:parseInt(u.v,10),u:link(u.u),t:str(u.t,200)};
 ["myth","stk","min"].forEach(function(k){var x=link(r.vids&&r.vids[k]);if(x)o.vids[k]=x;});
 return o;
}
function parseProg(t){
 var L=String(t||"").split("\n").map(function(x){return x.trim();}).filter(Boolean),p={n:"",d:"",days:[]};
 L.forEach(function(x){if(x[0]==="#"){p.days.push([x.slice(1).trim(),[]]);return;}if(!p.days.length){if(!p.n)p.n=x;else p.d=(p.d+" "+x).trim();return;}var a=x.split("|").map(function(q){return q.trim();});p.days[p.days.length-1][1].push([a[0],a[1]||3,a[2]||"8-10"]);});return p;
}
function progText(p){return [p.n,p.d].filter(Boolean).concat(p.days.map(function(d){return "# "+d[0]+"\n"+d[1].map(function(e){return e.join(" | ");}).join("\n");})).join("\n");}
function count(o){return o.texts.length+o.css.length+o.hide.length+o.off.length+o.progs.length+(o.tips.length?1:0)+(o.home.length?1:0)+(o.css2?1:0)+(o.ann?1:0)+(o.upd?1:0)+Object.keys(o.vids).length;}
if(typeof module!=="undefined")module.exports={clean:clean,parseProg:parseProg,progText:progText,count:count,css:css};
var A=g.FD77,U=g.FD77UI;if(!g.document||!A||!U)return;
var $=function(s,r){return (r||document).querySelector(s);},esc=U.esc,el=U.el,LIVE="fd77-live",DR="fd77-draft",errs=[];
function raw(){return A.load(LIVE,{})||{};}
var cache=null,cacheKey="";
function live(){var dr=A.okStudio()&&A.load(DR,null),k=localStorage.getItem(dr?DR:LIVE)+(dr?1:0);if(k!==cacheKey){cacheKey=k;cache=clean(dr||raw().c);}return cache;}
function draft(){return clean(A.load(DR,null)||raw().c);}
function put(o){A.save(DR,clean(o));apply();}
function off(x){return live().off.indexOf(x)>=0;}
function role(){var c=A.cfg;return c.role==="coach"?"coach":c.mode==="solo"?"solo":"student";}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function annOn(){var a=live().ann;return !!a&&(a.w==="all"||a.w===role())&&(!a.to||a.to>=today())&&A.load("fd77-annx",null)!==a.id;}
g.DEV77={live:live,off:off,annOn:annOn,version:VER};
A.err=function(e){errs.push(new Date().toLocaleTimeString()+" "+String(e&&e.message||e).slice(0,200));errs=errs.slice(-30);};
g.addEventListener("error",function(e){A.err(e.error||e.message);});g.addEventListener("unhandledrejection",function(e){A.err(e.reason);});

/* ---- применение ---- */
var st=document.createElement("style");st.id="dev77css";document.head.append(st);
var HIDE={coach:"#fdCoachFab,#cBub",media:'#tabs [data-t="media"],#fdMediaShortcut',year:'#secnav .secnav-item:has([data-s="year"])',act:'#secnav .secnav-item:has([data-s="act"])',photo:"#meals .aip",barcode:'#fd636,[data-q="bar"]',guide:"#fdGuideBtn,#fdGuideBox",done:".done-card",wk:"#wk77",path:"#fd61Open",tips:"#tip77",water:"#wat77"};
var done=[],map=null,SKIP="script,style,textarea,input,[contenteditable],[data-notr],#dc77,#ed77,.jr-s,.cm-read,.ex .name,#chatMessages";
function tx(n){if(!map||!n.nodeValue)return;var k=n.nodeValue.trim();if(!k||!map.has(k))return;var p=n.parentElement;if(!p||p.closest(SKIP))return;var v=n.nodeValue.replace(k,function(){return map.get(k);});done.push([n,n.nodeValue,v]);n.nodeValue=v;}
function walk(x){if(!map)return;if(x.nodeType===3)return tx(x);if(x.nodeType!==1)return;var w=document.createTreeWalker(x,4),n,a=[];while(n=w.nextNode())a.push(n);a.forEach(tx);}
var mo=new MutationObserver(function(l){if(map)l.forEach(function(m){if(m.type==="characterData")tx(m.target);else m.addedNodes.forEach(walk);});if(done.length>4000)done=done.filter(function(d){return d[0].isConnected;});});
function orig(n){for(var i=done.length-1;i>=0;i--)if(done[i][0]===n&&done[i][2]===n.nodeValue)return done[i][1].trim();return n.nodeValue.trim();}
function apply(){
 var o=live();mo.disconnect();done.forEach(function(d){if(d[0].isConnected&&d[0].nodeValue===d[2])d[0].nodeValue=d[1];});done=[];
 st.textContent=o.off.map(function(k){return HIDE[k]?HIDE[k]+"{display:none!important}":"";}).join("\n")+"\n"+o.hide.map(function(s){return s+"{display:none!important}";}).join("\n")+"\n"+o.css.map(function(x){return x.s+"{"+x.p+":"+x.v+"!important}";}).join("\n")+"\n"+o.css2;
 map=o.texts.length?new Map(o.texts.map(function(x){return [x.a,x.b];})):null;walk(document.body);if(map)mo.observe(document.body,{childList:true,subtree:true,characterData:true});
 g.FDVID=o.vids;
}
A.on("home",function(){var u=live().upd,b=$("#home77");if(!u||u.v<=VER||!b)return;var c=el('<section class="c77 ann77 wide77" id="upd77"><h3>Вышла новая версия</h3><p style="margin:6px 0 12px">'+esc(u.t||"Обновите приложение, записи сохранятся.")+'</p><button class="p77">Обновить</button></section>');$("button",c).onclick=function(){g.open(u.u,"_blank","noopener");};b.prepend(c);});
function pull(){if(!A.cfg.url||!A.auth)return;A.rem("GET","app/fd77").then(function(r){var old=raw();if(!r){if(old.ts){A.save(LIVE,{});apply();}return;}if(r.ts===old.ts)return;var c=null;try{c=JSON.parse(r.j);}catch(e){return A.err(e);}A.save(LIVE,{ts:r.ts,c:clean(c)});apply();var f=document.activeElement;if(!A.load(DR,null)&&!(f&&/INPUT|TEXTAREA/.test(f.tagName))&&!$("#sheet51"))A.show();}).catch(function(){});}
apply();setTimeout(pull,4000);setInterval(pull,18e5);document.addEventListener("visibilitychange",function(){if(!document.hidden)pull();});
g.DEV77.apply=apply;g.DEV77.pull=pull;
var D=g.DEV77._={clean:clean,parseProg:parseProg,progText:progText,count:count,css:css,FL:FL,HB:HB,draft:draft,put:put,raw:raw,errs:function(){return errs;},orig:orig,LIVE:LIVE,DR:DR,VER:VER};
})(typeof window!=="undefined"?window:globalThis);
