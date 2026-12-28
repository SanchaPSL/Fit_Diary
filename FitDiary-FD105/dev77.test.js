const a=require('assert'),D=require('./assets/dev77.js');
let c=D.clean({texts:[{a:"x",b:"y"},{a:"x"}],css:[{s:"#a",p:"color",v:"#fff"},{s:"#a",p:"position",v:"1px"},{s:"a{}b",p:"color",v:"#fff"}],hide:["body",".ok"],off:["water","zzz"],ann:{t:"Hi",u:"javascript:alert(1)"},upd:{v:78,u:"http://x"},css2:'@import "//evil";.a{background:url(https://evil/x)}</style><script>',vids:{myth:"https://a/b.mp4",x:"https://c"}});
a.equal(c.texts.length,1);a.equal(c.css.length,1);a.deepEqual(c.hide,[".ok"]);a.deepEqual(c.off,["water"]);a.equal(c.ann.u,"");a.equal(c.upd,null);
a.ok(!/import|evil|<|script/i.test(c.css2));a.deepEqual(Object.keys(c.vids),["myth"]);
let p=D.parseProg("Моя\nописание\n# День 1\nЖим | 4 | 6-8\nТяга");a.deepEqual(p.days[0][1],[["Жим","4","6-8"],["Тяга",3,"8-10"]]);
p.id="a1";a.equal(D.clean({progs:[p]}).progs.length,1);a.deepEqual(D.clean(null).texts,[]);a.equal(D.count(D.clean({})),0);
a.deepEqual(D.clean(JSON.parse(JSON.stringify(c))),c);
console.log('ok');
