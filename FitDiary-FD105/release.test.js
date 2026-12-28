const a=require('assert'),fs=require('fs'),vm=require('vm');process.chdir(__dirname);
const r=f=>fs.readFileSync(f,'utf8'),h=r('assets/index.html'),sw=r('assets/sw.js');
const src=[...h.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
for(const f of src){a(fs.existsSync('assets/'+f),'нет файла '+f);a(sw.includes('"'+f+'"'),'нет в кэше sw.js: '+f);new vm.Script(r('assets/'+f),{filename:f})}
const n=h.match(/BUILD = "FD(\d+)/)[1];a(sw.includes('"fitdiary-'+n+'"'),'имя кэша sw.js не совпадает с BUILD');a(fs.existsSync('FD'+n+'_CHANGELOG.md'),'нет списка изменений');
const rules=JSON.parse(r('firebase-rules.json')).rules;a.strictEqual(rules['.read'],false);a.strictEqual(rules['.write'],false);
for(const k of ['u','c','gr','ug','feed','inbox'])a(rules.v2[k],'в правилах нет '+k);
a(rules.v2.gr.$g['.read'].includes('auth.uid'));
a.deepStrictEqual(JSON.parse(r('firebase-rules-FD95.json')).rules,rules);
a(!h.includes('"Связь с сервером: каждые 5 секунд." :'),'вернулась техническая надпись');
console.log('ok');
