const a=require('assert'),{done,summary}=require('./assets/fd82.js');
const today=new Date(2026,11,24),ex={name:'Жим',sets:[{done:true,w:60},{done:true,w:65},{done:false,w:70}]};
a.deepStrictEqual(done({d4:[{n:'Жим',ps:3}]},{'2026-12-24':{exercises:[ex]}},today,7),[{date:'2026-12-24',did:2,need:3}]);
a.strictEqual(summary({exercises:[ex]}),'Жим: 2 подх., до 65 кг');a.strictEqual(summary({}),'');console.log('ok');
