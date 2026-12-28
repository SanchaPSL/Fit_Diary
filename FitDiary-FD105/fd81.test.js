const a=require('assert'),{move,clean}=require('./assets/fd81.js');
const d={d0:[],d1:[{n:'A'},{n:'B'},{n:''}],d2:[],d3:[],d4:[],d5:[],d6:[]};
move(d,1,0,1,1);a.strictEqual(d.d1[1].n,'A');move(d,1,0,2);a.strictEqual(d.d2[0].n,'B');
a.deepStrictEqual(Object.keys(clean(d)),['d1','d2']);a.strictEqual(clean(d).d1.length,1);console.log('ok');
