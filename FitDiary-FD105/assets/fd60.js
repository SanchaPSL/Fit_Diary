/* FD60: миры героев. Только вид: данные не читает и не пишет */
(function(){
var W={myth:["mifologiya-55","mifologiya-22","Мифология"],gym:["zal-43","zal-45","Зал · сила"],
food:["bassein-23","bassein-26","Бассейн · восстановление"],journal:["../embedded/ba0b822353d3","gory-18","Горы · упорство"],
media:["podium-64","podium-70","Подиум · стиль"],more:["nebesa-57","nebesa-19","Небеса · возвращение"]};
var main=document.querySelector("main"),tabs=document.getElementById("tabs"),root=document.documentElement;
var hero=document.createElement("div");hero.id="fd60Hero";hero.innerHTML="<span></span>";main.prepend(hero);
var cuts=document.createElement("div");cuts.id="fd60Cuts";cuts.setAttribute("aria-hidden","true");
cuts.innerHTML='<img src="fd60/stikery-16.jpg" alt="" loading="lazy"><img src="fd60/stikery-17.jpg" alt="" loading="lazy">';main.append(cuts);
var last="";
function url(n){return 'url("'+new URL("fd60/"+n+".jpg",document.baseURI).href+'")'}
var POOL=["fd60/bassein-23.jpg", "fd60/bassein-26.jpg", "fd60/gory-08.jpg", "fd60/gory-18.jpg", "fd60/mifologiya-10.jpg", "fd60/mifologiya-22.jpg", "fd60/mifologiya-55.jpg", "fd60/nebesa-19.jpg", "fd60/nebesa-57.jpg", "fd60/podium-64.jpg", "fd60/podium-70.jpg", "fd60/zal-43.jpg", "fd60/zal-45.jpg", "refs/r225.jpg", "refs/r226.jpg", "refs/r227.jpg", "refs/r228.jpg", "refs/r229.jpg", "refs/r230.jpg", "refs/r231.jpg", "refs/r232.jpg", "refs/r233.jpg", "refs/r234.jpg", "refs/r235.jpg", "refs/r236.jpg", "refs/r237.jpg", "refs/r238.jpg", "refs/r239.jpg", "refs/r240.jpg", "refs/r241.jpg", "refs/r242.jpg", "refs/r243.jpg", "refs/r244.jpg", "refs/r245.jpg", "refs/r246.jpg", "refs/r247.jpg", "refs/r248.jpg", "refs/r249.jpg", "refs/r250.jpg", "refs/r251.jpg", "refs/r252.jpg", "refs/r253.jpg", "refs/r254.jpg", "refs/r255.jpg", "refs/r256.jpg", "refs/r257.jpg", "refs/r258.jpg", "refs/r259.jpg"],shown="";
function banners(){try{return JSON.parse(localStorage.getItem("wd-banners"))||[]}catch(e){return []}}
function pick(){var all=POOL.concat(banners()),x;do{x=all[Math.floor(Math.random()*all.length)]}while(x===shown);shown=x;
 return x.indexOf("data:")===0?'url("'+x+'")':'url("'+new URL(x,document.baseURI).href+'")'}
/* баннеры разработчика: app/banners, читают все, пишет только разработчик (правила уже это разрешают) */
function pull(){var F=window.FD77;if(!F||!F.auth)return;F.rem("GET","app/banners").then(function(r){
 localStorage.setItem("wd-banners",JSON.stringify(Object.keys(r||{}).sort().slice(-8).map(function(k){return r[k].d})))}).catch(function(){})}
function upload(file){var im=new Image();im.onload=function(){var k=Math.min(1,1080/im.width),c=document.createElement("canvas");
  c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);
  window.FD77.rem("PUT","app/banners/b"+Date.now(),{d:c.toDataURL("image/jpeg",0.72)}).then(function(){pull();alert("Баннер добавлен")}).catch(function(){alert("Не удалось загрузить")})};
 im.src=URL.createObjectURL(file)}
function devCard(){var F=window.FD77,box=document.getElementById("settings");if(!F||!box||box.hidden||!F.isDev()||box.querySelector(".fdban"))return;
 var l=document.createElement("label");l.className="note fdban";l.textContent="Добавить баннер (разработчик)";
 var i=document.createElement("input");i.type="file";i.accept="image/*";i.onchange=function(){if(i.files[0])upload(i.files[0])};l.appendChild(i);box.appendChild(l)}
new MutationObserver(devCard).observe(document.body,{subtree:true,childList:true});
setTimeout(pull,6000);
function paint(){
 var on=tabs.querySelector(".tb.on"),t=on?on.dataset.t:"",sec=document.querySelector("#secnav .on,#secnav [aria-pressed=true]");
 var k=t==="food"?"food":t==="journal"?"journal":t==="media"?"media":t==="diary"?(sec&&/Трен/.test(sec.textContent)?"gym":"myth"):"more";
 var stk=root.classList.contains("stk"),key=k+stk+tabs.hidden;if(key===last)return;last=key;
 var w=W[k];hero.hidden=cuts.hidden=tabs.hidden;
 root.style.setProperty("--fd-hero",pick());
 root.style.setProperty("--fd-card",url(w[1]));
 hero.firstChild.textContent=(stk?"Стикеры · ":"")+w[2];
}
new MutationObserver(paint).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden","aria-pressed"]});
new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:["class"]});
paint();
})();
