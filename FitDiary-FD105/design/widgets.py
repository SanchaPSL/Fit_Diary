# Макеты новых виджетов (пример данных). Запуск: python3 design/widgets.py
import os,pathlib
from muscle_map import figure,FRONT,BACK
from playwright.sync_api import sync_playwright
here=pathlib.Path(__file__).parent.resolve()
F=(here/'../assets/fonts').resolve().as_uri()
css=''.join(f"@font-face{{font-family:{n};src:url({F}/{f}-{s}.woff2);unicode-range:{u}}}" for n,f in (('M','Manrope'),('P','PlayfairDisplay')) for s,u in (('cyrillic','U+0400-052F,U+2116'),('latin','U+0000-03FF,U+2000-22FF')))
css+="""body{margin:0;background:#2a2424;font-family:M,sans-serif;color:#EFE7D6}
#b{width:720px;padding:20px;display:flex;flex-wrap:wrap;gap:20px;box-sizing:border-box}
figure{margin:0}figcaption{font-size:14px;margin-top:6px}
.w{height:220px;box-sizing:border-box;background:#171010;border:2px solid #D8AB55;outline:1px solid #D8AB5566;outline-offset:-6px;border-radius:26px;padding:18px 20px;overflow:hidden}
.s{width:220px}.l{width:460px}h3{margin:0 0 8px;font:700 18px P,serif}
.big{font:700 40px P,serif}.g{color:#D8AB55}small{font-size:13px;color:#bdb3a3}
.btn{display:inline-block;background:#D8AB55;color:#171010;border-radius:12px;padding:9px 16px;font-weight:700;font-size:14px}
.row{display:flex;justify-content:space-between;font-size:14px;padding:5px 0;border-bottom:1px solid #EFE7D622}"""
def w(cls,name,body): return f'<figure><div class="w {cls}">{body}</div><figcaption>{name}</figcaption></figure>'
def body(parts):
    return f'<svg width="80" height="150" viewBox="18 5 164 410">{figure(parts)}</svg>'
R,Y,G='#C0353D','#D8AB55','#7A8A4A'
bars=''.join(f'<rect x="{i*34}" y="{60-h}" width="22" height="{h}" rx="5" fill="{"#D8AB55" if h>8 else "#EFE7D633"}"/>' for i,h in enumerate([50,6,56,6,44,6,6]))
W=[w('l','1. Тренировка сегодня, 4×2','<h3>Сегодня: грудь и трицепс</h3><div class="row"><span>Жим лёжа</span><span class="g">4×8, 62,5 кг</span></div><div class="row"><span>Жим гантелей под углом</span><span class="g">3×10, 22 кг</span></div><div class="row"><span>Разгибания на блоке</span><span class="g">3×12, 30 кг</span></div><div style="margin-top:12px"><span class="btn">Начать тренировку</span></div>'),
 w('s','2. Живая норма, 2×2','<h3>Норма</h3><div class="big g">2 340</div><small>ккал в день</small><svg width="180" height="46"><path d="M2 8 C40 14 60 18 90 22 S150 34 176 38" fill="none" stroke="#5F7F8C" stroke-width="3"/></svg><small>Тренд веса: −0,3 кг в неделю</small>'),
 w('s','3. Восстановление, 2×2','<h3>Мышцы</h3><div style="display:flex;justify-content:space-between">'+body(FRONT)+body(BACK)+'</div>'),
 w('l','4. Неделя, 4×2',f'<h3>Неделя</h3><div style="display:flex;justify-content:space-between"><div><div class="big g">3 из 4</div><small>тренировки</small><div style="margin-top:14px;font-size:14px">Калории: в среднем 2 310<br>Белок: 128 г в день</div></div><svg width="230" height="64">{bars}</svg></div><div style="margin-top:12px;font-size:14px" class="g">Дальше: ноги в пятницу</div>'),
 w('s','5. Вода, 2×2','<h3>Вода</h3><div class="big" style="color:#8fb4c2">1 250</div><small>из 2 000 мл</small><div style="height:10px;background:#EFE7D622;border-radius:5px;margin:16px 0"><div style="width:62%;height:10px;background:#5F7F8C;border-radius:5px"></div></div><span class="btn">+ 250 мл</span>'),
 w('l','6. Отдых на экране блокировки (уведомление)','<small>FitDiary, идёт тренировка</small><h3 style="margin-top:6px">Жим лёжа: подход 3 из 4</h3><div class="big g">1:24</div><div style="height:8px;background:#EFE7D622;border-radius:4px;margin:8px 0 16px"><div style="width:55%;height:8px;background:#D8AB55;border-radius:4px"></div></div><span class="btn">Подход сделан</span> <span class="btn" style="background:#3a2a2a;color:#EFE7D6">+30 с</span>')]
(here/'widgets.html').write_text(f'<meta charset="utf-8"><style>{css}</style><div id="b">{"".join(W)}</div>',encoding='utf-8')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':720,'height':900},device_scale_factor=2)
    g.goto((here/'widgets.html').as_uri());g.evaluate('document.fonts.ready');g.locator('#b').screenshot(path=str(here/'widgets.png'));b.close()
