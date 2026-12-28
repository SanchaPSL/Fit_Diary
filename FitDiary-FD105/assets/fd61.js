/* FD61: мифология как игра. Всё считается из сохранённой истории, записи дневника не меняются */
(function(){
var num=function(v){var n=parseFloat(String(v==null?"":v).replace(",","."));return n>0?n:0};
var iso=function(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
var monday=function(s){var d=new Date(s+"T12:00");d.setDate(d.getDate()-(d.getDay()+6)%7);return d};
var A=['cb5075ccda79','226003921ae8','7e12cad42991','1e472082892e','af845ddaeb21','e2dd40122fd4','0d12a48ee2b9','3f9cc96f97cb','r230','f8499e05bbe8','f2a03440c145','12796c5a96f2'].map(function(n){return n==="r230"?"refs/r230.jpg":"embedded/"+n+".jpg"});
var F=["Немейский лев|первая тренировка","Гидра|9 разных упражнений","Керинейская лань|первое кардио","Эриманфский вепрь|первый рекорд","Авгиевы конюшни|4 недели подряд","Стимфалийские птицы|100 подходов","Критский бык|10 тонн объёма","Кони Диомеда|рекорды в 4 упражнениях","Пояс Ипполиты|присед, жим лёжа, тяга","Стада Гериона|50 тонн объёма","Яблоки Гесперид|12 недель подряд","Цербер|возвращение после 14 дней"];
function calc(days,goal,today){
 var g={vol:0,sets:0,recs:[],step:1,week:0,best:0,w:{n:0,vol:0,recs:0,days:[],dv:[0,0,0,0,0,0,0],top:null}},topE=0,best={},names={},weeks={},prev=null,cardio=0,back=0,n=0,now=iso(monday(today));
 Object.keys(days||{}).sort().forEach(function(k){
  if(k>today)return;var d=days[k]||{},wk=iso(monday(k)),done=0,day={};
  (d.exercises||[]).forEach(function(e){var name=String(e.name||"").trim().toLowerCase().replace(/ё/g,"е");
   (e.sets||[]).forEach(function(s){if(!s.done||s.wu)return;done++;g.sets++;names[name]=1;var w=num(s.w),r=num(s.r);g.vol+=w*r;if(wk===now){g.w.vol+=w*r;g.w.dv[(new Date(k+"T12:00").getDay()+6)%7]+=w*r;var est=w*(1+Math.min(r,12)/30);if(w&&r&&est>topE){topE=est;g.w.top={name:String(e.name||"").trim(),w:w,r:r};}}
    if(w&&r&&r<=12)day[name]=Math.max(day[name]||0,r>1?w*(1+r/30):w);});});
  Object.keys(day).forEach(function(x){if(best[x]&&day[x]>best[x]+1e-9){g.recs.push(k+"|"+x);if(wk===now)g.w.recs++;}best[x]=Math.max(best[x]||0,day[x]);});
  var c=(d.acts||[]).length;if(c)cardio=1;if(!done&&!c)return;
  if(prev&&(new Date(k)-new Date(prev))/864e5>=14)back=1;prev=k;n++;if(wk===now)g.w.days.push((new Date(k+"T12:00").getDay()+6)%7);weeks[wk]=(weeks[wk]||0)+1;if(wk===now)g.w.n++;
 });
 var first=Object.keys(weeks).sort()[0],run=0;
 if(first)for(var m=new Date(first+"T12:00");iso(m)<=now;m.setDate(m.getDate()+7)){var key=iso(m);
  if((weeks[key]||0)>=goal){g.step++;run++;g.best=Math.max(g.best,run);}else if(key<now){g.step=Math.max(1,g.step-2);run=0;}}
 g.week=weeks[now]||0;
 var has=function(re){return Object.keys(names).some(function(x){return re.test(x)})};
 var rx={};g.recs.forEach(function(x){rx[x.split("|")[1]]=1});
 var lifts=[/присед/,/жим.*лежа/,/тяга/].filter(has).length,rk=Object.keys(rx).length,nm=Object.keys(names).length;
 g.prog=[[n,1],[nm,9],[cardio,1],[g.recs.length,1],[g.best,4],[g.sets,100],[g.vol,1e4],[rk,4],[lifts,3],[g.vol,5e4],[g.best,12],[back,1]];
 g.feats=g.prog.map(function(p){return p[0]>=p[1]});
 return g;
}
if(typeof module!=="undefined"){module.exports={calc:calc};return;}
var get=function(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}};
var cfg=function(){var c=get("wd-game");return {goal:c.goal||2}};
function state(){var d=get("wd-me");if(!Object.keys(d).length)d=get("wd-coach");return calc(d,cfg().goal,iso(new Date()))}
var fmt=function(n){return Math.round(n).toLocaleString("ru-RU")};
var el=function(h){var d=document.createElement("div");d.innerHTML=h;return d.firstChild};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})};
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
/* склон: подъём 0.424, как на самом рисунке */
var R=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],DN=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
function pos(step){var x=14+Math.min(step-1,11)/11*202;return {x:x,y:262-.424*x}}
function at(step){var p=pos(step);return "translate("+(p.x-9.7).toFixed(1)+"px,"+(p.y-135.2).toFixed(1)+"px)"}
var shown=null;
function hill(step){
 var m="",i,p;for(i=1;i<=12;i++){p=pos(i);m+='<path class="'+(i<=step?"on":"")+'" d="M'+p.x.toFixed(1)+' '+(p.y+8).toFixed(1)+'l5 6-5 6-5-6z"/>';if(i===1||i%4===0)m+='<text x="'+p.x.toFixed(1)+'" y="'+(p.y+34).toFixed(1)+'">'+R[i-1]+'</text>'}
 var stars="";[[40,96],[120,30],[168,74],[205,24],[92,140],[250,12],[20,160],[150,122]].forEach(function(s,i){stars+='<circle cx="'+s[0]+'" cy="'+s[1]+'" r="'+(i%3?1:1.6)+'"/>'});
 return '<svg viewBox="0 0 348 290" role="img" aria-label="Сизиф катит камень в гору, ступень '+step+' из 12"><defs><radialGradient id="gSun"><stop offset="0" stop-color="#f4d28a" stop-opacity=".55"/><stop offset="1" stop-color="#f4d28a" stop-opacity="0"/></radialGradient><linearGradient id="gRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a271d"/><stop offset="1" stop-color="#140e0c"/></linearGradient></defs>'+
 '<circle cx="292" cy="64" r="120" fill="url(#gSun)"/><g class="g-stars">'+stars+'</g><path fill="#4a3550" opacity=".35" d="M0 214L58 160 96 188 170 104 214 150 268 92 348 170V290H0Z"/><path fill="url(#gRock)" d="M0 262L348 114.4V290H0Z"/><path class="g-slope" d="M0 262L348 114.4"/><g class="g-st">'+m+'</g>'+
 '<image class="g-rock" href="'+window.FD61GOLD+'" width="135.7" height="139.4" style="transform:'+at(shown||step)+'"/></svg>';
}
var btn=el('<button id="fd61Open" class="g-open"></button>');
document.getElementById("fd60Hero").after(btn);
var box;btn.onclick=open;
function close(){if(box)box.remove();box=null}
var url=function(i){return new URL(A[i],document.baseURI).href};
function feat(i,g){var f=F[i].split("|"),p=g.prog[i],on=g.feats[i],o=document.createElement("div");o.id="fdFeat";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");
 o.innerHTML='<div><i class="g-big'+(on?' on':'')+'" style="--a:url('+url(i)+')"></i><small>Подвиг '+R[i]+'</small><h3>'+f[0]+'</h3><p>'+f[1]+'</p><u><i style="width:'+Math.min(p[0]/p[1],1)*100+'%"></i></u><b>'+(on?'✓ Получен':fmt(Math.floor(p[0]))+' из '+fmt(p[1]))+'</b><button>Закрыть</button></div>';
 o.onclick=function(e){if(e.target===o||e.target.tagName==="BUTTON")o.remove()};box.append(o);o.querySelector("button").focus()}
function open(){
 var g=state(),c=cfg(),top=box?box.scrollTop:0,got=g.feats.filter(Boolean).length,next=-1,best=-1,i;
 g.prog.forEach(function(p,i){var r=p[0]/p[1];if(!g.feats[i]&&r>best){best=r;next=i}});
 var week=DN.map(function(n,i){var on=g.w.days.indexOf(i)>=0;return '<span class="'+(on?"on":"")+'"><i>'+(on?"✓":"")+'</i>'+n+'</span>'}).join("");
 if(box)box.remove();
 box=el('<div id="fd61" role="dialog" aria-modal="true" aria-label="Мой путь"><div class="g-hero"><button class="g-x" aria-label="Закрыть">✕</button><h2>Мой путь</h2></div>'+
 '<section class="g-sis"><div class="g-scene">'+hill(g.step)+'<div class="g-cap"><h3>Камень Сизифа</h3><strong>'+(g.step<=12?R[g.step-1]:g.step)+'</strong><small>'+(g.step<=12?'ступень из XII':'ступень, вершина пройдена')+'</small></div></div>'+
 '<div class="g-week" aria-label="Эта неделя: '+g.week+' из '+c.goal+'">'+week+'</div>'+
 '<div class="g-goal"><span><b>'+g.week+' из '+c.goal+'</b> за эту неделю</span><button data-g="-1" aria-label="Цель меньше"'+(c.goal<=1?" disabled":"")+'>−</button><button data-g="1" aria-label="Цель больше"'+(c.goal>=7?" disabled":"")+'>+</button></div>'+
 '<p class="g-note">Пропущенная неделя откатывает камень на 2 ступени, но не обнуляет.</p></section>'+
 '<button class="g-share">Открыть свиток недели</button>'+
 '<div class="g-sh"><h3>12 подвигов</h3><p><b>'+got+'</b> из 12</p></div>'+
 (next<0?'':'<button class="g-next" data-f="'+next+'"><i style="--a:url('+url(next)+')"></i><span><small>Ближайший подвиг</small><b>'+F[next].split("|")[0]+'</b><u><em style="width:'+best*100+'%"></em></u><small>'+F[next].split("|")[1]+'</small></span></button>')+
 '<div class="g-grid">'+F.map(function(f,i){var p=g.prog[i],on=g.feats[i];return '<button class="g-medal'+(on?" on":"")+'" data-f="'+i+'" aria-label="'+f.split("|")[0]+(on?", получен":", не получен")+'"><span class="g-ring" style="--p:'+Math.min(p[0]/p[1],1)*100+'%;--a:url('+url(i)+')"></span><em>'+R[i]+'</em><b>'+f.split("|")[0]+'</b></button>'}).join("")+'</div>'+
 '<section class="g-atlas"><h3>Атлас держит</h3><strong>'+fmt(g.vol)+' кг</strong></section></div>');
 document.body.append(box);box.scrollTop=top;
 box.querySelector(".g-x").onclick=close;
 box.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){var o=get("wd-game");o.goal=Math.max(1,Math.min(7,cfg().goal+ +b.dataset.g));localStorage.setItem("wd-game",JSON.stringify(o));open();label()}});
 box.querySelectorAll("[data-f]").forEach(function(b){b.onclick=function(){feat(+b.dataset.f,g)}});
 box.querySelector(".g-share").onclick=function(){scroll(state())};
 var rock=box.querySelector(".g-rock");shown=g.step;setTimeout(function(){rock.style.transform=at(g.step)},60);
}
/* Свиток недели: картинка 1080×1920. Все картинки встроены, поэтому холст сохраняется и в APK */
function load(src,done){var i=new Image();i.onload=function(){done(i)};i.onerror=function(){done(null)};i.src=src}
function paintScroll(g,img,cb){
 var F62=window.FD62,who=F62?F62.hero():null,list=[window.FDART.sky,F62?F62.src():""],pics=[],left=2;
 list.forEach(function(s,n){load(s,function(i){pics[n]=i;if(!--left)cb(draw())})});
 function draw(){
 var v=document.createElement("canvas");v.width=1080;v.height=1920;var t=v.getContext("2d"),i,x,y,seed=7;
 var rnd=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
 var INK="#2b1a0c",RED="#8c2420",BROWN="#7a5524",GOLD="#e2b354";
 var lin=function(x0,y0,x1,y1,st){var q=t.createLinearGradient(x0,y0,x1,y1);st.forEach(function(s){q.addColorStop(s[0],s[1])});return q};
 var rad=function(x,y,r0,r1,a,b){var q=t.createRadialGradient(x,y,r0,x,y,r1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
 var text=function(s,x,y,size,color,style,max){do{t.font=(style||"")+" "+size+"px 'Noto Serif',Georgia,serif";size-=2}while(max&&t.measureText(s).width>max&&size>20);t.fillStyle=color||INK;t.textAlign="center";t.fillText(s,x,y)};
 var circle=function(x,y,r,fill,stroke,w){t.beginPath();t.arc(x,y,r,0,7);if(fill){t.fillStyle=fill;t.fill()}if(stroke){t.strokeStyle=stroke;t.lineWidth=w;t.stroke()}};
 var cover=function(p,x,y,w,h){var k=Math.max(w/p.width,h/p.height);t.drawImage(p,x+(w-p.width*k)/2,y+(h-p.height*k)/2,p.width*k,p.height*k)};
 var rule=function(y){t.fillStyle=lin(150,0,930,0,[[0,"rgba(122,85,36,0)"],[.5,BROWN],[1,"rgba(122,85,36,0)"]]);t.fillRect(150,y,780,2);t.save();t.translate(540,y+1);t.rotate(.785);t.fillStyle=RED;t.fillRect(-9,-9,18,18);t.restore()};
 t.fillStyle=rad(540,900,100,1200,"#35201a","#0b0706");t.fillRect(0,0,1080,1920);
 var sheet=new Path2D();sheet.moveTo(70,110);sheet.lineTo(1010,110);for(y=140;y<1810;y+=30)sheet.lineTo(1010+(rnd()-.5)*14,y);sheet.lineTo(70,1810);for(y=1780;y>120;y-=30)sheet.lineTo(70+(rnd()-.5)*14,y);sheet.closePath();
 t.save();t.shadowColor="#000c";t.shadowBlur=60;t.shadowOffsetY=20;t.fillStyle="#e7d09c";t.fill(sheet);t.restore();
 t.save();t.clip(sheet);t.fillStyle=rad(540,900,100,1100,"#f8ecc8","#d2ad6c");t.fillRect(50,90,980,1750);
 for(i=0;i<7000;i++){t.fillStyle="rgba(105,70,28,"+(.04+rnd()*.12)+")";t.fillRect(70+rnd()*940,110+rnd()*1700,1+rnd()*(rnd()<.1?14:2),1.4)}
 t.strokeStyle="rgba(105,60,18,.22)";t.lineWidth=60;t.stroke(sheet);t.restore();
 /* арка с росписью и медальон героя */
 var arch=new Path2D();arch.moveTo(150,560);arch.lineTo(150,350);arch.bezierCurveTo(150,90,930,90,930,350);arch.lineTo(930,560);arch.closePath();
 t.save();t.clip(arch);if(pics[0])cover(pics[0],150,150,780,410);t.fillStyle=lin(0,370,0,560,[[0,"rgba(20,10,5,0)"],[1,"rgba(20,10,5,.7)"]]);t.fillRect(150,150,780,410);t.restore();
 t.strokeStyle=BROWN;t.lineWidth=12;t.stroke(arch);t.strokeStyle="#f1d593";t.lineWidth=4;t.stroke(arch);
 circle(540,560,126,"#2b1a0c");t.save();t.beginPath();t.arc(540,560,116,0,7);t.clip();if(pics[1])cover(pics[1],424,444,232,232);t.restore();circle(540,560,118,null,GOLD,9);circle(540,560,132,null,BROWN,3);
 /* заголовок */
 var d=new Date(),m=new Date(d);m.setDate(d.getDate()-(d.getDay()+6)%7);var e=new Date(m);e.setDate(m.getDate()+6);
 var f=function(q){return q.toLocaleDateString("ru-RU",{day:"numeric",month:"long"})};
 text("Свиток недели",540,768,82,INK,"bold",760);text(f(m)+" — "+f(e)+(who?"  ·  "+who[1]:""),540,820,32,RED,"italic",780);
 /* главные числа */
 text(fmt(g.w.vol),540,952,112,RED,"bold",440);text("килограммов поднято",540,996,28,BROWN);
 [[g.w.n,"тренировки",215],[g.w.recs,"рекорды",865]].forEach(function(r){circle(r[2],935,68,"rgba(255,248,220,.6)",BROWN,3);text(String(r[0]),r[2],958,66,INK,"bold");text(r[1],r[2],1040,28,BROWN)});
 /* объём по дням */
 var max=Math.max.apply(0,g.w.dv)||1;
 DN.forEach(function(n,i){var cx=219+i*107,on=g.w.days.indexOf(i)>=0,h=on?30+80*g.w.dv[i]/max:10;
  t.fillStyle=on?lin(0,1160-h,0,1160,[[0,"#b33a30"],[1,"#6e1512"]]):"rgba(122,85,36,.28)";t.beginPath();if(t.roundRect)t.roundRect(cx-30,1160-h,60,h,[h>14?16:4,h>14?16:4,3,3]);else t.rect(cx-30,1160-h,60,h);t.fill();
  text(n,cx,1196,28,on?RED:BROWN,on?"bold":"")});
 rule(1222);
 /* гора */
 var sx=function(n){return 190+Math.min(n-1,11)/11*430},sy=function(x){return 1640-.424*(x-150)};
 t.beginPath();t.moveTo(150,1640);t.lineTo(930,sy(930));t.lineTo(930,1640);t.closePath();t.fillStyle=lin(0,1300,0,1640,[[0,"rgba(90,55,25,.55)"],[1,"rgba(90,55,25,.08)"]]);t.fill();
 t.beginPath();t.moveTo(150,1640);t.lineTo(930,sy(930));t.strokeStyle=INK;t.lineWidth=4;t.stroke();
 if(img){var k=.7;x=sx(g.step);t.drawImage(img,x-21*k,sy(x)-294*k,img.width*k,img.height*k)}
 for(i=1;i<=12;i++){x=sx(i);circle(x,sy(x)+18,i<=g.step?8:5,i<=g.step?RED:"rgba(90,60,25,.4)")}
 text(g.step<=12?R[g.step-1]:String(g.step),290,1350,100,INK,"bold");text("ступень",290,1392,30,BROWN,"italic");
 /* подвиги */
 var got=g.feats.filter(Boolean).length;
 for(i=0;i<12;i++){x=205+i*61;var on=g.feats[i];circle(x,1682,24,on?rad(x-8,1673,2,32,"#f4d28a","#a87826"):null,on?"#7a5524":"rgba(122,85,36,.5)",2.5);text(R[i],x,1689,i===7||i===11?17:20,on?INK:BROWN,"bold")}
 text("Подвиги Геракла: "+got+" из 12"+(g.w.top?"  ·  "+g.w.top.name+" "+String(g.w.top.w).replace(".",",")+" × "+g.w.top.r:""),540,1742,30,INK,"italic",820);
 [110,1810].forEach(function(cy){
  [[30,-1],[1050,1]].forEach(function(e){circle(e[0],cy,34,rad(e[0]-11,cy-13,2,42,"#f0d089","#4a2c10"));circle(e[0],cy,12,"#8a6330")});
  t.save();t.shadowColor="#0008";t.shadowBlur=20;t.shadowOffsetY=10;t.fillStyle=lin(0,cy-48,0,cy+48,[[0,"#8d6a37"],[.16,"#d9b977"],[.36,"#fbeec6"],[.64,"#d6b16f"],[1,"#4c3013"]]);t.beginPath();if(t.roundRect)t.roundRect(52,cy-48,976,96,24);else t.rect(52,cy-48,976,96);t.fill();t.restore()});
 return v;
 }
}
function scroll(g){
 var img=new Image();img.onload=img.onerror=function(){
  var ov=el('<div id="fdScroll" role="dialog" aria-modal="true" aria-label="Свиток недели"><button class="g-x" aria-label="Закрыть">✕</button><div class="g-paper"></div><div class="g-acts"><button class="g-send">Поделиться</button><a class="g-save" download="svitok.png">Сохранить</a></div></div>');
  document.body.append(ov);ov.querySelector(".g-x").onclick=function(){ov.remove()};
  var paper=ov.querySelector(".g-paper"),send=ov.querySelector(".g-send"),save=ov.querySelector(".g-save");
  try{paintScroll(g,img,function(v){v.toBlob(function(b){var u=URL.createObjectURL(b),file=new File([b],"svitok.png",{type:"image/png"});
   var pic=new Image();pic.alt="Свиток недели: тренировок "+g.w.n+", объём "+fmt(g.w.vol)+" кг";pic.src=u;paper.append(pic);save.href=u;
   var can=navigator.canShare&&navigator.canShare({files:[file]});send.hidden=!can;
   send.onclick=function(){navigator.share({files:[file]}).catch(function(){})};});});}
  catch(err){paper.textContent="Картинку не удалось создать на этом устройстве."}
 };img.src=window.FD61ART;
}
window.FD61state=function(){return state()};
function label(){var g=state(),bars="";for(var i=1;i<=12;i++)bars+='<i'+(i<=g.step?' class="on"':'')+'></i>';
 btn.innerHTML='<span class="g-ic"><img alt="" src="'+window.FD61ART+'"></span><span class="g-tx"><b>Мой путь</b><small>Ступень '+g.step+' · подвиги '+g.feats.filter(Boolean).length+' из 12</small><span class="g-bar" aria-hidden="true">'+bars+'</span></span>'}
var seen=state().recs.join();
function check(){setTimeout(function(){var g=state(),old=seen.split(",");label();
 var fresh=g.recs.some(function(r){return r.indexOf(iso(new Date()))===0&&old.indexOf(r)<0});seen=g.recs.join();
 if(!fresh)return;var f=el('<div id="fd61Flash" role="status"><b>Новый рекорд</b></div>');document.body.append(f);if(navigator.vibrate)navigator.vibrate([60,40,120]);setTimeout(function(){f.remove()},1800);},700)}
document.addEventListener("click",check);document.addEventListener("change",check);
function show(){var s=document.querySelector("#secnav .on,#secnav [aria-pressed=true]");
 var h=!btn.closest("#fd90")&&(document.getElementById("tabs").hidden||!document.querySelector('#tabs .tb.on[data-t=diary]')||!document.getElementById("backBtn").hidden||!!(s&&!/Обзор/.test(s.textContent)));
 if(btn.hidden!==h)btn.hidden=h}
new MutationObserver(show).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden","aria-pressed"]});show();label();
})();
