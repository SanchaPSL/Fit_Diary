// Запуск: npm i -D @firebase/rules-unit-testing firebase
// npx firebase emulators:exec --only database --project demo-fd "node rules.emulator.js"
const {initializeTestEnvironment:init,assertFails:no,assertSucceeds:yes}=require('@firebase/rules-unit-testing');
const {ref,get,set,remove}=require('firebase/database');
(async()=>{
 const env=await init({projectId:'demo-fd',database:{rules:require('fs').readFileSync(__dirname+'/firebase-rules.json','utf8'),host:'127.0.0.1',port:9000}});
 await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'v2'),{u:{a:{bw:{x:1}}},c:{CODE1:{owner:'coach',acc:{a:1},s:{a:{name:'A'}},chat:{a:{messages:{m1:{from:'coach',name:'T',text:'hi',ts:1}}}}}}}));
 const db=u=>env.authenticatedContext(u).database(),r=(u,p)=>ref(db(u),'v2/'+p);
 await yes(get(r('a','u/a')));await no(get(r('evil','u/a')));await no(set(r('evil','u/a/bw'),{x:2}));
 await yes(get(r('coach','c/CODE1/s')));await no(get(r('evil','c/CODE1/s/a')));await no(set(r('evil','c/CODE1/s/a/days/d'),{note:'x'}));
 await no(set(r('evil','c/CODE1/owner'),'evil'));
 await no(set(r('a','c/CODE1/chat/a/messages/m1'),{from:'a',name:'A',text:'подмена',ts:2}));
 await yes(set(r('a','foodrep/soup/a'),{ts:1}));await no(set(r('a','foodrep/soup/b'),{ts:1}));await no(get(r('a','foodrep')));
 await yes(set(r('a','foods/soup'),{n:'суп',k:50,t:1}));await no(remove(r('evil','foods/soup')));
 await yes(set(r('a','feed/a/posts/d'),{n:'A',t:'x'}));await no(get(r('b','feed/a/posts')));
 await no(set(r('b','feed/a/friends/b'),true));await yes(set(r('a','feed/a/friends/b'),true));await yes(get(r('b','feed/a/posts')));
 const m={k:'n',t:'x',n:'A',ts:{'.sv':'timestamp'}};await no(set(r('b','inbox/a/b/m0'),{...m,from:1}));await yes(set(r('b','inbox/a/b/m1'),m));await no(set(r('evil','inbox/a/evil/m1'),m));await no(get(r('evil','inbox/a/b')));
 const gr=(u,p)=>r(u,'gr/g1234567890/'+p),msg=(f,n)=>({f,n,t:'x',ts:1});
 await yes(set(gr('own','o'),'own'));await yes(set(gr('own','m/own'),'Админ'));await yes(set(gr('bob','m/bob'),'Боб'));
 await yes(set(gr('bob','x/k1'),msg('bob','Боб')));await no(set(gr('bob','x/k2'),msg('bob','Админ')));await no(get(gr('evil','x')));
 await no(set(gr('bob','b/own'),'x'));await yes(set(gr('own','b/bob'),'Боб'));await yes(remove(gr('own','m/bob')));
 await no(set(gr('bob','m/bob'),'Боб'));await no(remove(gr('bob','b/bob')));await yes(remove(gr('own','b/bob')));await yes(set(gr('bob','m/bob'),'Боб'));
 console.log('rules ok');await env.cleanup();
})().catch(e=>{console.error(e);process.exit(1)});
