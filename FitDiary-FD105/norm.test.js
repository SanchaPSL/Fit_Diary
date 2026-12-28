const assert=require('assert'),N=require('./assets/norm.js');
const iso=i=>new Date(Date.UTC(2026,11,1+i)).toISOString().slice(0,10),today=iso(27);
const days={},bw={};for(let i=0;i<27;i++)days[iso(i)]={meals:[{k:2000}]};
for(const i of [0,7,14,21])bw[iso(i)]=80-i*0.05;           // −0,35 кг в неделю
let r=N.compute(days,bw,today);assert(r.ok);assert.strictEqual(r.tdee,2390);
// пропуски и недозаполненные дни не занижают расход
const gaps={...days};delete gaps[iso(3)];delete gaps[iso(4)];gaps[iso(5)]={meals:[{k:150}]};
assert.strictEqual(N.compute(gaps,bw,today).tdee,2390);
// скачок веса на одном взвешивании
const jump={...bw,[iso(24)]:78.8,[iso(26)]:81.5};assert(Math.abs(N.compute(days,jump,today).tdee-2390)<250);
assert(!N.compute(days,{[iso(0)]:80,[iso(7)]:79},today).ok);assert(!N.compute({},bw,today).ok);
assert.strictEqual(N.propose(r,'lose',2500,'m'),2350);   // шаг не больше 150
assert.strictEqual(N.propose(r,'keep',0,'m'),2390);
assert.strictEqual(N.propose({tdee:1400,weight:55},'lose',0,'f'),1200);
console.log('ok');
