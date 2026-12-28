# Группы в настоящем браузере с поддельным сервером. Нужен playwright.
import pathlib
from playwright.sync_api import sync_playwright
A=pathlib.Path(__file__).resolve().parent.parent/'assets'
FAKE="""
const DB={'ug/me':{g1234567890:'Зал'},'gr/g1234567890':{o:'me',n:'Зал',m:{me:'Я',bob:'Боб'},x:{}}};
for(let i=0;i<120;i++)DB['gr/g1234567890'].x['k'+String(1000+i)]={f:'bob',n:'Боб',t:'сообщение '+i+' '.repeat(100),ts:1e12+i};
window.LOG=[];window.fdMe=()=>({uid:'me',name:'Другое имя'});
function node(path,make){const s=path.split('/');let k=s.shift();if(k!=='ug'){k+='/'+s.shift()}else{k+='/'+s.shift()}let o=DB,keys=[k,...s];
 const last=keys.pop();for(const p of keys){if(!o[p]){if(!make)return [{},last];o[p]={}}o=o[p]}return [o,last]}
window.fdCloud=(m,u,v)=>{const [path,q]=u.split('?');const [o,k]=node(path,m==='PUT');
 if(m==='PUT'){if(v===null)delete o[k];else o[k]=JSON.parse(JSON.stringify(v));return Promise.resolve(v)}
 let r=o[k]===undefined?null:JSON.parse(JSON.stringify(o[k]));
 if(q&&r){const P=new URLSearchParams(q);let ks=Object.keys(r).sort();const g=n=>P.get(n)&&JSON.parse(P.get(n));
  if(g('startAt'))ks=ks.filter(x=>x>=g('startAt'));if(g('endAt'))ks=ks.filter(x=>x<=g('endAt'));
  if(P.get('limitToLast'))ks=ks.slice(-P.get('limitToLast'));if(P.get('limitToFirst'))ks=ks.slice(0,+P.get('limitToFirst'));r=Object.fromEntries(ks.map(x=>[x,r[x]]))}
 LOG.push([u,JSON.stringify(r).length]);return Promise.resolve(r)};window.DB=DB;
"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
    g.route('http://test.local/',lambda r:r.fulfill(content_type='text/html',body='<meta charset=utf-8><div class="c77"></div>'));g.goto('http://test.local/');g.add_script_tag(content=FAKE)
    for f in ('errlog.js','fd91.js'): g.add_script_tag(content=(A/f).read_text(encoding='utf-8'))
    g.click('.g91b');g.click('.g91row');g.wait_for_function("document.querySelectorAll('.g91m').length==50")
    g.get_by_text('Показать раньше').click();g.wait_for_function("document.querySelectorAll('.g91m').length==100")
    g.evaluate("LOG.length=0;DB['gr/g1234567890'].x['k2000']={f:'bob',n:'Боб',t:'новое',ts:2e12}")
    g.get_by_text('новое').wait_for(timeout=9000)
    polled=g.evaluate("LOG.filter(l=>l[0].includes('/x?')).map(l=>l[1])");assert max(polled)<1000,polled
    g.fill('textarea','привет');g.click('text=➤');g.get_by_text('привет').wait_for()
    assert g.evaluate("Object.values(DB['gr/g1234567890'].x).pop().n")=='Я'
    g.click('text=ⓘ');g.click('text=Убрать');g.get_by_text('Убран и заблокирован').wait_for()
    assert g.evaluate("DB['gr/g1234567890'].b.bob==='Боб' && !DB['gr/g1234567890'].m.bob")
    g.evaluate("fdLog('тест',new Error('u?auth=SECRET&x=1'))");t=g.evaluate('fdLogText()');assert 'SECRET' not in t and 'тест' in t,t
    assert not errs,errs
    print('ok, опрос новых сообщений, байт:',polled);b.close()
