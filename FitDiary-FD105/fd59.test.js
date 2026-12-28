const a=require('assert'),F=require('./assets/fd59.js');
const days={'2026-12-01':{exercises:[{name:'Жим',sets:[{w:40,r:10,done:true,wu:true},{w:80,r:8,done:true}]}]},'2026-12-05':{exercises:[{name:'Присед',sets:[{w:100,r:5,done:true}]}]}};
const p=F.prev(days,'2026-12-10',' жим ');a.equal(p.date,'2026-12-01');
a.equal(F.match(p,[{wu:true},{}],1).w,80);a.equal(F.match(p,[{}],0).w,80);
a.equal(F.prev(days,'2026-12-01','Жим'),null);
a.equal(F.orm(80,8),101.3);a.equal(F.orm('82,5',1),82.5);a.equal(F.orm(50,20),null);
a.deepEqual(F.plates(100,20),{plates:[25,15],left:0});a.equal(F.plates(10,20),null);
console.log('ok');
