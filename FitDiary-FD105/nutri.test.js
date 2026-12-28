const a=require('assert'),{parse,total}=require('./assets/fd83.js');
const t='Нутриент\tКоличество\tНорма\nКалорийность\t110 кКал\t1684 кКал\t6.5%\nБелки\t4.2 г\t76 г\nВитамин А, РЭ\t100 мкг\t900 мкг\nВитамин В1, тиамин\t0.2 мг\t1.5 мг\nВитамин В12, кобаламин\t1 мкг\t3 мкг\nКальций, Ca\n20 мг\n1000 мг\nЖелезо, Fe\t2 мг\t18 мг';
const r=parse(t);a.deepStrictEqual(Object.keys(r),['Калорийность','Белки','A','B1','B12','Кальций','Железо']);a.strictEqual(r.B1.v,0.2);a.strictEqual(r['Кальций'].n,1000);
a.strictEqual(total([{name:'Гречка, 200 г'}],{'гречка':r}).t['Белки'].v,8.4);console.log('ok');
