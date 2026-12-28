/* Журнал ошибок: последние 50 записей только на этом устройстве. Смотреть: пульт разработчика → «Ошибки». */
(function(){var K='fd-errlog';
function read(){try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return[]}}
window.fdLog=function(where,err){try{
 var m=String(err&&(err.stack||err.message)||(err&&err.status?'HTTP '+err.status:err)).replace(/(auth|key)=[^&\s"')]+/g,'$1=…').slice(0,400);
 var a=read(),last=a[a.length-1];if(last&&last.w===where&&last.m===m)last.c=(last.c||1)+1;else a.push({t:new Date().toISOString(),w:where,m:m});
 localStorage.setItem(K,JSON.stringify(a.slice(-50)))}catch(e){/* журнал не должен ронять приложение */}};
window.fdLogText=function(){return read().map(function(x){return x.t+' ['+x.w+'] '+x.m+(x.c?' ×'+x.c:'')}).join('\n')||'Ошибок нет'};
window.addEventListener('error',function(e){fdLog('скрипт',e.error||e.message+' '+e.filename+':'+e.lineno)});
window.addEventListener('unhandledrejection',function(e){if(e.reason&&e.reason.message==='noauth')return;fdLog('promise',e.reason)});
})();
