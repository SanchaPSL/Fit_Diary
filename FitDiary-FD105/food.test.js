var F=require('./assets/food.js'),a=require('assert');
a.ok(F.db.every(function(x){return x.n&&[x.k,x.p,x.f,x.c,x.g].every(isFinite)&&x.p+x.f+x.c<=101;}));
a.strictEqual(F.search('греч')[0].n,'Гречка отварная');a.strictEqual(F.meal(F.search('греч')[0],200).k,220);console.log('ok',F.db.length);
a.deepStrictEqual(F.entry('Мой пирог',300,'150 г'),{n:'Мой пирог',k:200});a.strictEqual(F.entry('Пирог',300,''),null);a.strictEqual(F.key('Суп. №1/2?'),'суп №1 2');
F.load({x:{n:'Мой пирог',k:200}});a.strictEqual(F.meal(F.search('пирог')[0],50).k,100);console.log('shared ok');
