/* Вступительные ролики: готовые MP4 из assets/videos, свой на каждое оформление. */
(function(){
var V={nutri:"FitDiary_nutri",nutri_stk:"FitDiary_nutri_stk",nutri_min:"FitDiary_nutri_min",myth:"FitDiary_edit_3_FORGED",stk:"FitDiary_edit_2_BURN",min:"FitDiary_edit_1_BUILT"};
var B="pointer-events:auto;min-height:44px;padding:0 18px;border-radius:22px;border:1px solid #d8ab55;background:#15100ccc;color:#fff;font:600 15px system-ui,sans-serif";
window.FDIntro=function(look){
 if(document.getElementById("fd65"))return;
 var c=document.documentElement.classList;if(look==="nutri")look=c.contains("min")?"nutri_min":c.contains("stk")?"nutri_stk":"nutri";
 var root=document.createElement("div"),v=document.createElement("video"),ui=document.createElement("div"),
  snd=document.createElement("button"),skip=document.createElement("button"),wasPlaying=false;
 root.id="fd65";root.setAttribute("role","dialog");root.setAttribute("aria-label","Вступительный ролик");
 root.style.cssText="position:fixed;inset:0;z-index:2147483000;background:#000";
 v.src=(window.FDVID||{})[look]||"videos/"+(V[look]||V.myth)+(window.FDL==="en"?"_en":"")+".mp4";v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";
 v.style.cssText="width:100%;height:100%;object-fit:cover";
 ui.style.cssText="position:absolute;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));display:flex;justify-content:space-between";
 snd.type=skip.type="button";snd.style.cssText=skip.style.cssText=B;skip.textContent="Пропустить";
 ui.appendChild(snd);ui.appendChild(skip);root.appendChild(v);root.appendChild(ui);
 function label(){snd.textContent=v.muted||v.paused?"Включить звук":"Выключить звук";}
 function close(){document.removeEventListener("visibilitychange",vis);v.pause();root.remove();}
 function vis(){if(document.hidden){wasPlaying=!v.paused;v.pause();}else if(wasPlaying){var p=v.play();if(p&&p.catch)p.catch(label);}}
 /* если телефон не даёт запустить со звуком, ролик идёт без звука до нажатия кнопки */
 function start(){var p=v.play();if(p&&p.then)p.then(label,function(){v.muted=true;var q=v.play();if(q&&q.then)q.then(label,label);});else label();}
 snd.onclick=function(){if(v.muted||v.paused){v.muted=false;start();}else{v.muted=true;label();}label();};
 skip.onclick=close;v.onended=close;v.onerror=function(){var l="videos/"+(V[look]||V.myth)+".mp4";if(v.src.indexOf(l)<0){v.src=l;start();}else close();};
 document.addEventListener("visibilitychange",vis);document.body.appendChild(root);label();start();
 return {video:v};
};
})();
