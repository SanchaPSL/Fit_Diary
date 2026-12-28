const assert=require('assert'),s=require('fs').readFileSync(__dirname+'/assets/index.html','utf8');
const code=s.slice(s.indexOf('var PEND_KEY'),s.indexOf('function scheduleSave'));
const store={};let online=false,sent=[];
function app(){return new Function('load','save','rem','auth','cfg','setTimeout','clearTimeout','setStatus','errText','syncText51',
 'var dirty={},tm={},lastCloud51;'+code+';return {queue,replayPending,dirty}')(
 (k,d)=>k in store?JSON.parse(store[k]):d,(k,v)=>{store[k]=JSON.stringify(v)},
 (m,p,v)=>online?(sent.push([p,v]),Promise.resolve()):Promise.reject({}),{uid:'A'},{},(f,t)=>{if(t===600)f()},()=>{},()=>{},String,()=>{});}
(async()=>{
 app().queue('u/A/me/days/2026-12-24',{note:'офлайн'});
 app().queue('u/B/bw',{x:1});await 0;await 0;
 online=true;sent=[];const a=app();a.replayPending();
 assert(a.dirty['u/A/me/days/2026-12-24']);
 await new Promise(r=>setImmediate(r));
 assert.deepStrictEqual(sent,[['u/A/me/days/2026-12-24',{note:'офлайн'}]]);
 assert.deepStrictEqual(Object.keys(JSON.parse(store['wd-pend'])),['u/B/bw']);
 console.log('ok');
})();
