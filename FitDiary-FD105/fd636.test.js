const s=require('fs').readFileSync(__dirname+'/assets/index.html','utf8');
const trend=eval('('+s.slice(s.indexOf('function trend636'),s.indexOf('function draw636'))+')');
const assert=require('assert'),d=i=>new Date(Date.UTC(2026,10,25+i)).toISOString().slice(0,10),days={},w={};
for(let i=0;i<22;i++)days[d(i)]={meals:[{k:2000}]};
[0,7,14,21].forEach((i,n)=>w[d(i)]=80-n*0.5);
assert.strictEqual(trend(days,w,'2026-12-23').m,2550);
assert.strictEqual(trend({},w,'2026-12-23'),null);
console.log('ok');
