(function(g){
function num(v){var n=parseFloat(String(v==null?'':v).replace(',','.'));return isFinite(n)?n:null;}
var F={
 prev:function(days,date,name){var n=String(name||'').trim().toLowerCase();if(!n)return null;
  var ks=Object.keys(days).filter(function(k){return k<date;}).sort().reverse();
  for(var i=0;i<ks.length;i++){var out=[];(days[ks[i]].exercises||[]).forEach(function(e){if(String(e.name||'').trim().toLowerCase()===n)(e.sets||[]).forEach(function(s){if(s.done&&(s.w!=null||s.r!=null))out.push(s);});});
   if(out.length)return{date:ks[i],sets:out};}return null;},
 match:function(p,sets,i){if(!p)return null;var w=!!sets[i].wu,n=sets.slice(0,i).filter(function(s){return !!s.wu===w;}).length;
  var l=p.sets.filter(function(s){return !!s.wu===w;});return l[Math.min(n,l.length-1)]||null;},
 orm:function(w,r){w=num(w);r=num(r);if(!(w>0&&r>=1&&r<=12))return null;return r===1?w:Math.round(w*(1+r/30)*10)/10;},
 plates:function(total,bar){var side=(total-bar)/2,out=[];if(!(side>=0))return null;[25,20,15,10,5,2.5,1.25].forEach(function(p){while(side>=p-1e-9){out.push(p);side-=p;}});return{plates:out,left:Math.round(side*200)/100};}
};
g.FD59=F;if(typeof module!=='undefined')module.exports=F;
})(typeof window!=='undefined'?window:globalThis);
