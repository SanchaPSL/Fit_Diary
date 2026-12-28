const assert=require('assert'),R=require('./assets/rest.js');
const day={exercises:[{sets:[{},{}]},{sets:[{done:true},{wu:true},{}]}]};
assert.strictEqual(R.mark(day,2),2);
assert(day.exercises[1].sets[2].done);assert(day.exercises[0].sets[0].done);assert(!day.exercises[0].sets[1].done);assert(!day.exercises[1].sets[1].done);
assert.strictEqual(R.mark(day,5),1);assert.strictEqual(R.mark({},1),0);
console.log('ok');
