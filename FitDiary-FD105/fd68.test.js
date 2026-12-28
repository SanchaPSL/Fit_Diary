require('./assets/fd59.js');var F=require('./assets/fd68.js'),a=require('assert');
var days={'2026-01-01':{exercises:[{name:'Жим',sets:[{w:60,r:8,done:true}]}]}},e={name:'жим ',sets:[{}]};
F.fill(days,'2026-01-02',e,0);a.strictEqual(e.sets[0].w,60);a.strictEqual(e.sets[0].r,8);
e.sets[0]={w:70,r:8,done:true};a.ok(F.record(days,'2026-01-02',e,e.sets[0]));
e.sets[0].w=50;a.strictEqual(F.record(days,'2026-01-02',e,e.sets[0]),null);console.log('ok');
