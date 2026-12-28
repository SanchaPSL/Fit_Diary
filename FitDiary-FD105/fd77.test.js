global.FD59=require('./assets/fd59.js');const a=require('assert'),L=require('./assets/fd77.js');
let s=(w,r,x)=>Object.assign({w,r,done:true},x);
let u=L.next([s(80,8),s(80,8)],"6-8");a.deepEqual([u.w,u.r],[82.5,6]);
let q=L.next([s(80,8),s(80,7)],"6-8");a.deepEqual([q.w,q.r],[80,8]);
a.equal(L.next([s(80,10,{wu:true})],"6-8"),null);a.equal(L.next([],""),null);
a.equal(L.next([s("7,5",12)],"10-12").w,8.5);
a.equal(L.sum({exercises:[{sets:[s(100,5),s(50,5,{wu:1}),{w:1,r:1}]}]}).vol,500);
a.equal(L.records({"2026-01-01":{exercises:[{name:"Жим",sets:[s(80,5)]}]},"2026-01-02":{exercises:[{name:"жим",sets:[s(85,5)]}]}},"2026-01-02").length,1);
console.log('ok');
