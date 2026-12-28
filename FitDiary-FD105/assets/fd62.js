/* FD62: герои и аватар в стиле приложения. Фото обрабатывается на устройстве. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},NEUTRAL="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2a1f1a"/><circle cx="50" cy="38" r="18" fill="#e2b354"/><path d="M18 92c4-42 60-42 64 0z" fill="#e2b354"/></svg>');
/* id, имя, мир, задание, номер счётчика FD61, арт, кадр */
var H=[["mori","Мори Бунтаро","Горы","4 недели подряд",4,window.FDART.mori,"50% 50%"],
["barrett","Джордан Барретт","Подиум","9 разных упражнений",1,window.FDART.barrett,"50% 50%"],
["lade","Дэвид Лейд","Зал","Присед, жим и тяга",8,window.FDART.lade,"50% 50%"],
["phelps","Майкл Фелпс","Бассейн","Первое кардио или заплыв",2,window.FDART.phelps,"50% 50%"],
["lucifer","Люцифер","Небеса","Вернуться после пропуска",11,window.FDART.lucifer,"50% 50%"],
["me","Свой аватар","Свиток","Первая тренировка",0,"",""]];
function game(){try{return JSON.parse(localStorage.getItem("wd-game"))||{}}catch(e){return {}}}
function hero(){var id=game().hero;return H.filter(function(h){return h[0]===id})[0]||H[5]}
function mine(){return localStorage.getItem("wd-avatar")||NEUTRAL}
function face(h){return '<img class="av" alt="" src="'+(h[5]||mine())+'" style="object-position:'+(h[6]||"50% 50%")+'">'}
function overlay(title,body,back){var o=document.createElement("div");o.id="fd62";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");
 o.innerHTML='<div class="h-top"><button class="h-back" aria-label="Назад">←</button><h2>'+title+'</h2></div>'+body;
 var old=$("#fd62");if(old)old.remove();document.body.append(o);$(".h-back",o).onclick=back||function(){o.remove()};return o}
function refresh(){var p=$("#fd61");if(p){var c=$(".h-card",p);if(c)c.remove()}sync()}
function choose(){var cur=hero()[0];
 var o=overlay("Кто идёт с вами?",'<p>Прогресс общий: героя можно сменить когда угодно.</p><div class="h-grid">'+H.map(function(h){return '<button data-h="'+h[0]+'" aria-pressed="'+(h[0]===cur)+'">'+face(h)+'<b>'+h[1]+'</b><small>'+h[2]+' · '+h[3]+'</small></button>'}).join("")+'</div><button class="h-main">Редактор аватара</button>');
 o.querySelectorAll("[data-h]").forEach(function(b){b.onclick=function(){var g=game();g.hero=b.dataset.h;localStorage.setItem("wd-game",JSON.stringify(g));refresh();if(g.hero==="me"&&!localStorage.getItem("wd-avatar"))editor();else choose()}});
 $(".h-main",o).onclick=editor}
/* стиль: тень, полутон, свет, сила тонировки */
var ST={"Оригинал":null,"Фреска":[[28,14,8],[160,104,58],[255,232,180],.38],"Горы":[[10,18,32],[92,116,140],[232,240,248],.5],"Зал":[[10,6,6],[128,40,32],[240,214,196],.42],"Бассейн":[[4,30,42],[38,126,140],[224,248,244],.42],"Подиум":[[6,6,6],[112,112,112],[250,250,250],1],"Манга":1};
function oil(d,W){var s=new Uint8ClampedArray(d),r=3;
 for(var y=0;y<W;y++)for(var x=0;x<W;x++){var best=1e12,R,G,B;
  for(var q=0;q<4;q++){var x0=x-(q&1?0:r),y0=y-(q&2?0:r),n=0,a=0,b=0,c=0,l=0,l2=0;
   for(var j=Math.max(0,y0);j<=Math.min(W-1,y0+r);j++)for(var i=Math.max(0,x0);i<=Math.min(W-1,x0+r);i++){var p=(j*W+i)*4,v=s[p]+s[p+1]+s[p+2];a+=s[p];b+=s[p+1];c+=s[p+2];l+=v;l2+=v*v;n++}
   var vr=l2/n-(l/n)*(l/n);if(vr<best){best=vr;R=a/n;G=b/n;B=c/n}}
  var k=(y*W+x)*4;d[k]=R;d[k+1]=G;d[k+2]=B}}
function paint(cv,img,style,zoom,up){var W=cv.width,t=cv.getContext("2d",{willReadFrequently:true});
 var k=Math.max(W/img.width,W/img.height)*zoom,w=img.width*k,h=img.height*k;
 t.drawImage(img,(W-w)/2,(W-h)*up,w,h);var s=ST[style];if(!s)return;
 var im=t.getImageData(0,0,W,W),d=im.data,i,L;
 if(style==="Манга"){var g=new Float32Array(W*W);for(i=0;i<W*W;i++)g[i]=.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2];
  for(i=0;i<W*W;i++){var x=i%W,y=i/W|0,e=Math.abs(g[i]-(g[i+2]||g[i]))+Math.abs(g[i]-(g[i+2*W]||g[i]));L=g[i];
   var v=e>34||L<60?18:L<125?(((x+y)%6<3&&(x-y+W)%6<3)?30:215):L<180?(((x%6<2)&&(y%6<2))?90:236):248;d[i*4]=d[i*4+1]=d[i*4+2]=v}}
 else{oil(d,W);for(i=0;i<d.length;i+=4){L=(.3*d[i]+.59*d[i+1]+.11*d[i+2])/255;L=Math.min(1,Math.max(0,(L-.5)*1.15+.5));
   var lo=L<.5?s[0]:s[1],hi=L<.5?s[1]:s[2],f=L<.5?L*2:L*2-1;
   for(var c=0;c<3;c++)d[i+c]=d[i+c]*(1-s[3])+(lo[c]+(hi[c]-lo[c])*f)*s[3]+(Math.random()-.5)*10}}
 t.putImageData(im,0,0);
 if(style!=="Манга"){var q=t.createRadialGradient(W*.5,W*.42,W*.24,W*.5,W*.5,W*.72);q.addColorStop(0,"rgba(0,0,0,0)");q.addColorStop(1,"rgb("+s[0]+")");t.fillStyle=q;t.fillRect(0,0,W,W);
  q=t.createLinearGradient(0,0,W,W*.7);q.addColorStop(0,"rgba("+s[2]+",.35)");q.addColorStop(.5,"rgba("+s[2]+",0)");t.globalCompositeOperation="screen";t.fillStyle=q;t.fillRect(0,0,W,W);t.globalCompositeOperation="source-over"}}
function key(){var k=localStorage.getItem("wd-gkey")||"";try{var j=JSON.parse(k);if(typeof j==="string")k=j}catch(e){}return k}
function gemini(text,photo,done){
 var parts=[{text:text}];if(photo)parts.push({inline_data:{mime_type:"image/jpeg",data:photo.split(",")[1]}});
 var urls=["https://us-central1-fit-dairy-cce31.cloudfunctions.net/gemini/v1beta/models","https://generativelanguage.googleapis.com/v1beta/models"];
 (function go(n){fetch(urls[n]+"/gemini-3.1-flash-image:generateContent?key="+encodeURIComponent(key()),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:parts}],generationConfig:{responseModalities:["IMAGE"]}})})
  .then(function(r){return r.json().then(function(j){var p=((((j.candidates||[])[0]||{}).content||{}).parts||[]).filter(function(x){return x.inlineData})[0];
   if(p)return done(null,"data:"+p.inlineData.mimeType+";base64,"+p.inlineData.data);
   if(!n)return go(1);done("Не получилось (код "+r.status+"). Картинки в Gemini платные: нужен ключ с включённой оплатой.")})})
  .catch(function(){if(!n)return go(1);done("Нет связи с Gemini. Используйте «Скопировать запрос».")})})(0)}
function sel(id,label,opts){return '<label>'+label+'<select id="h-'+id+'">'+opts.split("|").map(function(x){return '<option>'+x+'</option>'}).join("")+'</select></label>'}
function editor(){var img=null,style="Фреска",timer;
 var o=overlay("Редактор аватара",'<canvas width="640" height="640" role="img" aria-label="Предпросмотр аватара"></canvas><label class="h-file">Загрузить фото или готовую картинку<input type="file" accept="image/*" hidden></label>'+
 '<div class="h-chips">'+Object.keys(ST).map(function(n){return '<button data-s="'+n+'" aria-pressed="'+(n===style)+'">'+n+'</button>'}).join("")+'</div>'+
 '<label>Приблизить<input type="range" id="h-zoom" min="1" max="2.5" step=".05" value="1"></label><label>Сдвиг по высоте<input type="range" id="h-up" min="0" max="1" step=".02" value=".4"></label>'+
 '<button class="h-main" id="h-save" disabled>Сохранить аватар</button>'+
 '<details><summary>Собрать реалистичного героя</summary>'+sel("who","Кто","мужчина|женщина|человек")+sel("hair","Причёска","короткая|средней длины|длинные волосы|пучок|бритая голова")+sel("body","Фигура","стройная|спортивная|крепкая|плотная")+sel("wear","Одежда","майка|футболка|худи|альпинистская куртка|античная туника|чёрное пальто")+sel("world","Мир","горы|подиум|спортзал|бассейн|небеса, классическая живопись|чёрно-белая манга")+
 '<button id="h-copy">Скопировать запрос</button><textarea id="h-text" rows="4" readonly hidden></textarea>'+
 '<label class="h-ok"><input type="checkbox" id="h-agree"> Разрешаю отправить запрос и фото (если загружено) в Google Gemini</label><button id="h-gen" disabled>Нарисовать в Gemini (платно)</button></details><p id="h-msg" role="status">Без Gemini фото не покидает устройство.</p>',choose);
 var cv=$("canvas",o),msg=$("#h-msg",o),t=cv.getContext("2d");
 var ph=new Image();ph.onload=function(){t.drawImage(ph,0,0,640,640)};ph.src=mine();
 function draw(){if(!img)return;clearTimeout(timer);msg.textContent="Рисую…";timer=setTimeout(function(){paint(cv,img,style,+$("#h-zoom",o).value,+$("#h-up",o).value);msg.textContent="Готово";$("#h-save",o).disabled=false},60)}
 function load(src){var i=new Image();i.onload=function(){img=i;draw()};i.onerror=function(){msg.textContent="Этот файл не открылся. Выберите JPG или PNG."};i.src=src}
 $("input[type=file]",o).onchange=function(){if(this.files[0])load(URL.createObjectURL(this.files[0]))};
 o.querySelectorAll("[data-s]").forEach(function(b){b.onclick=function(){style=b.dataset.s;o.querySelectorAll("[data-s]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});draw()}});
 $("#h-zoom",o).onchange=$("#h-up",o).onchange=draw;
 $("#h-save",o).onclick=function(){var c=document.createElement("canvas");c.width=c.height=512;c.getContext("2d").drawImage(cv,0,0,512,512);
  try{localStorage.setItem("wd-avatar",c.toDataURL("image/jpeg",.86));var g=game();g.hero="me";localStorage.setItem("wd-game",JSON.stringify(g));refresh();choose()}catch(e){msg.textContent="Не хватило места, аватар не сохранён."}};
 function prompt(){var v=function(i){return $("#h-"+i,o).value};return "Реалистичный живописный портрет для аватара, квадрат, по плечи, не мультяшный и не упрощённый. "+v("who")+", причёска: "+v("hair")+", фигура "+v("body")+", одежда: "+v("wear")+". Окружение: "+v("world")+". Кинематографичный свет, тёмный фон с золотыми бликами, без текста."+(img?" Сохрани черты лица с приложенного фото.":"")}
 $("#h-copy",o).onclick=function(){var a=$("#h-text",o);a.value=prompt();a.hidden=false;a.select();try{document.execCommand("copy");msg.textContent="Запрос скопирован. Вставьте его в нейросеть с картинками, затем загрузите результат сюда."}catch(e){msg.textContent="Скопируйте текст из поля."}};
 var agree=$("#h-agree",o),gen=$("#h-gen",o);agree.onchange=function(){gen.disabled=!agree.checked;if(!key())msg.textContent="Нужен ключ: Настройки → Нейросеть Gemini."};
 gen.onclick=function(){if(!key()){msg.textContent="Нет ключа Gemini. Вставьте его в Настройках.";return}var photo=null;
  if(img){var c=document.createElement("canvas");c.width=c.height=768;c.getContext("2d").drawImage(img,0,0,img.width,img.height,0,0,768,768*img.height/img.width);photo=c.toDataURL("image/jpeg",.85)}
  gen.disabled=true;msg.textContent="Gemini рисует, это может занять минуту…";
  gemini(prompt(),photo,function(err,src){gen.disabled=false;if(err){msg.textContent=err;return}style="Оригинал";o.querySelectorAll("[data-s]").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.s===style)});load(src)})}}
function sync(){var h=hero(),ic=$("#fd61Open .g-ic img"),src=h[0]==="me"&&!localStorage.getItem("wd-avatar")?null:(h[5]||mine());
 if(ic&&src&&ic.getAttribute("src")!==src){ic.src=src;ic.className="av";ic.style.objectPosition=h[6]||"50% 50%"}
 var p=$("#fd61");if(p&&!$(".h-card",p)&&window.FD61state){var pr=window.FD61state().prog[h[4]],n=Math.min(pr[0],pr[1]);
  var c=document.createElement("section");c.className="h-card";c.innerHTML=face(h)+'<div><b>'+h[1]+'</b><small>Задание: '+h[3]+' · '+Math.floor(n)+' из '+pr[1]+'</small><u><i style="width:'+n/pr[1]*100+'%"></i></u></div><button>Сменить</button>';
  $(".g-hero",p).after(c);$("button",c).onclick=choose}}
window.FD62={hero:hero,src:function(){return hero()[5]||mine()},pos:function(){return hero()[6]||"50% 50%"},choose:choose,game:game};
new MutationObserver(sync).observe(document.body,{childList:true,subtree:true});sync();
var s=document.createElement("style");s.textContent='.av{border-radius:50%;object-fit:cover;border:2px solid #e2b354;box-shadow:0 0 0 2px #0d0a09,0 0 0 3px #8a6a2e;background:#2a1f1a}#fd61Open .g-ic img.av{width:54px;height:54px}.h-card{display:flex;align-items:center;gap:12px;margin:0 0 12px;padding:12px;border:1px solid #e2b354;border-radius:20px;background:#1f1715}.h-card .av{width:72px;height:72px;flex:none}.h-card div{flex:1;min-width:0;display:grid;gap:4px}.h-card b{font:700 17px "Noto Serif",serif;color:#e2b354}.h-card small{font-size:14px}.h-card u{height:5px;border-radius:3px;background:#46352a}.h-card u i{display:block;height:100%;background:#e2b354;border-radius:3px}.h-card button{min-height:44px;padding:0 10px;border-radius:12px;border:1px solid #e2b354;background:none;color:#e2b354}'+
'#fd62{position:fixed;inset:0;z-index:1002;overflow:auto;display:flex;flex-direction:column;gap:12px;padding:calc(12px + env(safe-area-inset-top,0px)) 16px calc(24px + env(safe-area-inset-bottom,0px));background:#0d0a09;color:#f3ecda;font:15px/1.4 system-ui}#fd62>*{flex:none}#fd62 p{margin:0;color:#cfc3aa}.h-top{display:flex;align-items:center;gap:10px}.h-top h2{margin:0;font:700 23px "Noto Serif",serif}#fd62 button,.h-file,#fd62 select{min-height:44px;border-radius:12px;border:1px solid #4a3b30;background:#1f1715;color:#f3ecda;font:inherit;padding:0 12px}.h-back{width:44px}.h-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}#fd62 .h-grid button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;text-align:center}#fd62 .h-grid [aria-pressed=true]{border:2px solid #e2b354}.h-grid .av{width:112px;height:112px}.h-grid b{font:700 15px "Noto Serif",serif;color:#e2b354}.h-grid small{font-size:14px;color:#d8ceb8}#fd62 .h-main{min-height:52px;background:#e2b354;color:#14100a;border:0;font:700 17px "Noto Serif",serif}#fd62 .h-main:disabled{opacity:.4}#fd62 canvas{width:min(100%,320px);height:auto;align-self:center;border-radius:50%;border:4px solid #e2b354;box-shadow:0 0 0 3px #0d0a09,0 0 0 5px #8a6a2e;margin:6px 0}.h-file{display:grid;place-items:center;border-color:#e2b354!important;color:#e2b354!important}.h-chips{display:flex;flex-wrap:wrap;gap:8px}#fd62 .h-chips [aria-pressed=true]{background:#e2b354;color:#14100a}#fd62 label{display:grid;gap:4px}#fd62 input[type=range]{width:100%;accent-color:#e2b354;min-height:32px}#fd62 details{display:grid;gap:10px;border:1px solid #4a3b30;border-radius:16px;padding:12px}#fd62 details>*{margin-bottom:10px}#fd62 summary{min-height:32px;font:700 16px "Noto Serif",serif;color:#e2b354}#fd62 textarea{width:100%;box-sizing:border-box;background:#1f1715;color:#f3ecda;border-radius:12px}#fd62 .h-ok{display:flex;gap:10px;align-items:flex-start}#fd62 .h-ok input{width:22px;height:22px;flex:none}';
document.head.append(s);
})();
