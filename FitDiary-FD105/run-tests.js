const {execFileSync}=require('child_process'),fs=require('fs');let bad=0;
for(const f of fs.readdirSync(__dirname).filter(f=>f.endsWith('.test.js')).sort()){
 try{execFileSync('node',[f],{cwd:__dirname,stdio:'pipe',timeout:60000});console.log('ok   '+f)}catch(e){bad++;console.log('FAIL '+f+'\n'+String(e.stderr).slice(0,600))}}
console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
