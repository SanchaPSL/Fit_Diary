const assert=require('assert'),W=require('./assets/week.js');
const days={'2026-12-21':{exercises:[{sets:[{w:50,r:10,done:true},{w:20,r:10,wu:true,done:true}]}],meals:[{k:2000,p:100}]}};days['2026-12-22']={meals:[{k:2000,p:100}]};
let r=W.compute(days,{'2026-12-21':80,'2026-12-23':79.5},'2026-12-23',{p:150});
assert.deepStrictEqual([r.passed,r.full,r.trainings,r.volume,r.kcal,r.protein,r.weight,r.next],[3,false,1,500,2000,100,-0.5,'protein']);
assert.strictEqual(r.foodDays,2);
r=W.compute({},{},'2026-12-27');assert(r.full);assert.strictEqual(r.next,'food');assert.strictEqual(r.kcal,null);
console.log('ok');
