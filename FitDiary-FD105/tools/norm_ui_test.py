# Карточка «Живая норма» в настоящем приложении. Нужен playwright.
import pathlib,json,datetime as D
from playwright.sync_api import sync_playwright
t=D.date.today();day=lambda i:str(t-D.timedelta(i))
seed={'wd-cfg':{'role':'student','mode':'solo','profSkip':True,'profile':{'a':25,'s':'m','w':80}},'wd-nintro':1,
 'wd-me':{day(i):{'meals':[{'id':'m%d'%i,'name':'Еда','k':2000}]} for i in range(1,27)},
 'wd-bw':{day(i):80-(21-i)*0.05 for i in (21,14,7,0)},'wd-goals':{'k':2500}}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':740});errs=[];g.on('pageerror',lambda e:errs.append(str(e)[:200]))
    g.route('http**',lambda r:r.abort())
    g.goto((pathlib.Path(__file__).resolve().parent.parent/'assets/index.html').as_uri())
    g.evaluate("s=>{for(const k in s)localStorage.setItem(k,JSON.stringify(s[k]))}",seed);g.reload();g.wait_for_timeout(3000)
    g.wait_for_selector('.fdnorm',state='attached',timeout=10000)
    js=lambda t:g.evaluate("t=>[...document.querySelectorAll('.fdnorm button')].find(b=>b.textContent.startsWith(t)).click()",t)
    js('Снижать');js('Поставить цель')
    assert g.evaluate("JSON.parse(localStorage.getItem('wd-goals')).k")==2350
    g.reload();g.wait_for_timeout(3000);assert g.evaluate("FD77.goals.k")==2350
    assert not g.evaluate("[...document.querySelectorAll('.fdnorm button')].some(b=>b.textContent.startsWith('Поставить'))"),'предложил повторно'
    def click(t):
        g.evaluate("t=>{const e=[...document.querySelectorAll('button,b')].filter(e=>e.getClientRects().length).find(e=>e.innerText.trim()===t);e&&e.click()}",t);g.wait_for_timeout(1500)
    for x in ['Позже','Мифология','Позже','Пропустить','Позже']: click(x)
    for name in ('Питание',):
        g.evaluate("n=>{const b=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&e.innerText.trim()===n).pop();b&&b.click()}",name)
    g.wait_for_timeout(1000);g.evaluate("document.querySelector('.fdnorm').scrollIntoView({block:'center'})");g.wait_for_timeout(500)
    g.screenshot(path='/tmp/norm.png');print('ok',errs[:5]);b.close()
