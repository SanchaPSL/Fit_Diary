const a=require("assert"),{calc}=require("./assets/fd61.js");
const s=(w,r,o)=>({w,r,done:true,...o}),d=(...x)=>({exercises:[{name:"Жим лёжа",sets:x}],acts:[]});
let g=calc({"2026-11-02":d(s(80,8),s(100,5,{wu:true})),"2026-11-04":d(s(85,8))},2,"2026-11-05");
a.strictEqual(g.vol,80*8+85*8);a.strictEqual(g.recs.length,1);a.strictEqual(g.step,2);
g=calc({"2026-11-02":d(s(80,8)),"2026-11-04":d(s(80,8))},2,"2026-11-25");
a.strictEqual(g.step,1);a.strictEqual(g.recs.length,0);a.strictEqual(calc({},2,"2026-11-05").feats.filter(Boolean).length,0);
console.log("ok");
