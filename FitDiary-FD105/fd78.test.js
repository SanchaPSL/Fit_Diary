const assert=require('assert'),st={};
global.localStorage={getItem:k=>k in st?st[k]:null,setItem:(k,v)=>{st[k]=String(v)}};
const puts=[],db={};for(let i=1;i<=450;i++)db['d'+i]={n:'блюдо '+i,k:100,t:i};
global.fdCloud=(m,p,v)=>{if(m==='PUT'){puts.push(p);return Promise.resolve()}const s=+/startAt=(\d+)/.exec(p)[1];
 return Promise.resolve(Object.fromEntries(Object.entries(db).filter(e=>e[1].t>=s).slice(0,200)))};
const F=require('./assets/food.js');
F.share('Пирог',300,'150 г');assert(!st['fd-foodq']);
st['fd-foodok']='1';F.share('Пирог',300,'150 г');
setTimeout(()=>{assert.strictEqual(Object.keys(JSON.parse(st['fd-foodshared'])).length,451);assert.deepStrictEqual(puts,['foods/'+encodeURIComponent('пирог')]);console.log('ok')},50);
