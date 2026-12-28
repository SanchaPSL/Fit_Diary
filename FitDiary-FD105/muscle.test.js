const assert=require('assert'),M=require('./assets/muscle.js'),fs=require('fs');
// все встроенные упражнения конструктора и программ имеют мышцы
const t81=fs.readFileSync(__dirname+'/assets/fd81.js','utf8'),t90=fs.readFileSync(__dirname+'/assets/fd90.js','utf8'),t77=fs.readFileSync(__dirname+'/assets/fd77.js','utf8');
const names=[...t81.match(/var BASE=\[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
 .concat([...t77.matchAll(/\["([А-ЯЁ][^"]{2,50})",\d+,"\d/g)].map(m=>m[1]))
 .concat([...t90.matchAll(/[:,]([А-ЯЁ][^,|:'"]{2,40}?) \d+x\d+/g)].map(m=>m[1]));
assert(names.length>50);assert.deepStrictEqual([...new Set(names.filter(n=>!M.muscles(n).length))],[]);
const main=n=>M.muscles(n)[0][0];
for(const [n,m] of [['Жим лёжа','chest'],['Жим стоя','shoulders'],['Жим ногами','quads'],['Сгибания ног','hamstrings'],['Тяга верхнего блока','back'],['Разгибания рук на блоке','triceps'],['Боковая планка','obliques']])assert.strictEqual(main(n),m,n);
const days={'2026-12-28':{exercises:[{name:'Жим лёжа',sets:[1,2,3,4].map(()=>({r:8}))},{name:'Приседания со штангой',sets:[{r:null,done:false},{r:5,wu:true}]},{name:'Моё движение',sets:[{done:true}]}]}};
let r=M.compute(days,'2026-12-28');assert.strictEqual(r.status.chest,'tired');assert.strictEqual(r.status.triceps,'almost');assert.strictEqual(r.status.quads,'ready');assert.deepStrictEqual(r.unknown,['Моё движение']);
assert.strictEqual(M.compute(days,'2026-12-31').status.chest,'ready');
assert.strictEqual(M.compute(days,'2026-12-28',{'мое движение':'calves'}).last.calves,'2026-12-28');
console.log('ok');
