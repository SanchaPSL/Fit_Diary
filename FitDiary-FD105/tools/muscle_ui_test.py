# Карта мышц в настоящем приложении. Нужен playwright.
import pathlib,json,datetime as D
from playwright.sync_api import sync_playwright
t=D.date.today();day=lambda i:str(t-D.timedelta(i))
seed={'wd-cfg':{'role':'student','mode':'solo','profSkip':True,'profile':{'a':25,'s':'m','w':80}},'wd-nintro':1,
 'wd-me':{day(0):{'exercises':[{'id':'e1','name':'Жим лёжа','sets':[{'w':60,'r':8,'done':True}]*4}]}},
 'wd-bw':{day(i):80-(21-i)*0.05 for i in (21,14,7,0)},'wd-goals':{'k':2500}}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':740});errs=[];g.on('pageerror',lambda e:errs.append(str(e)[:200]))
    g.route('http**',lambda r:r.abort())
    g.goto((pathlib.Path(__file__).resolve().parent.parent/'assets/index.html').as_uri())
    g.evaluate("s=>{for(const k in s)localStorage.setItem(k,JSON.stringify(s[k]))}",seed);g.reload();g.wait_for_timeout(3000)
    def click(t):
        g.evaluate("t=>{const e=[...document.querySelectorAll('button,b')].filter(e=>e.getClientRects().length).find(e=>e.innerText.trim()===t);e&&e.click()}",t);g.wait_for_timeout(1500)
    for x in ['Позже','Мифология','Позже','Пропустить','Позже']: click(x)
    click('Спорт');click('Тренировка')
    g.wait_for_selector('.fdmus svg',state='attached')
    g.evaluate("document.querySelector('.fdmus [data-m=chest]').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
    assert 'Грудь: устали' in g.evaluate("document.querySelector('.fdmus').textContent")
    g.evaluate("document.querySelector('.fdmus').scrollIntoView()");g.wait_for_timeout(500);g.screenshot(path='/tmp/mus.png');print('ok',errs[:5],g.evaluate("[...document.getElementById('secWork').children].map(e=>(e.id||e.className)+':'+getComputedStyle(e).order+':'+Math.round(e.getBoundingClientRect().top))+' '+getComputedStyle(document.getElementById('secWork')).display"));b.close()
