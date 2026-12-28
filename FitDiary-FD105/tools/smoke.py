# Снимки вкладок: /tmp/fd-c.png. Сеть отключена.
import pathlib
import json,glob
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':360,'height':740},device_scale_factor=1)
    errs=[]; g.on('pageerror',lambda e:errs.append(str(e)[:150]))
    g.route('http**',lambda r:r.abort())
    url=(pathlib.Path(__file__).resolve().parent.parent/'assets/index.html').as_uri()
    g.goto(url); g.wait_for_timeout(2500); g.screenshot(path='/tmp/fd-1.png')
    g.evaluate("""()=>{localStorage.setItem('wd-cfg',JSON.stringify({role:'student',mode:'solo',profSkip:true}));localStorage.setItem('wd-nintro','1')}""")
    g.reload(); g.wait_for_timeout(3000); g.screenshot(path='/tmp/fd-2.png')
    for t in ['Позже','Мифология','Позже','Пропустить','Позже']:
        g.wait_for_timeout(1500)
        g.evaluate("""t=>{const e=[...document.querySelectorAll('button,b')].filter(e=>e.offsetParent!==null||e.getClientRects().length).find(e=>e.innerText.trim()===t);e&&e.click()}""",t)
    g.wait_for_timeout(2500)
    shots=[]
    for n,name in enumerate(['Главное','Спорт','Питание','Дневник','Медиа','Ещё']):
        g.evaluate("""n=>{const b=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&e.innerText.trim()===n).pop();b&&b.click()}""",name)
        g.wait_for_timeout(1200); g.screenshot(path=f'/tmp/fd-t{n}.png'); shots.append(f'/tmp/fd-t{n}.png')
    small=g.evaluate("""()=>[...document.querySelectorAll('button,a,input,select')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect()).filter(r=>r.width&&(r.height<44||r.width<44)).length""")
    print(errs[:6],small,g.evaluate("document.documentElement.scrollHeight"))
    from PIL import Image
    c=Image.new('RGB',(1100,1480),'white')
    for i,f in enumerate(shots): c.paste(Image.open(f),(i%3*370,i//3*740))
    c.save('/tmp/fd-c.png')
