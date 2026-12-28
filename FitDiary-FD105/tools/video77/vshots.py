from h import *
O='/workspace/fitdiary/video/s/';os.makedirs(O,exist_ok=True)
HID="#fd61Flash,#tabs,#cBub,#notice51,#fdGuideBox,#status{visibility:hidden!important}*{animation:none!important;transition:none!important}"
def grab(a,n,h=1500):
    a.pg.evaluate("scrollTo(0,0)");a.pg.wait_for_timeout(250);a.pg.screenshot(path=O+n+'.png',full_page=True,clip={'x':0,'y':0,'width':390,'height':h})
with sync_playwright() as p:
    for ui in ("myth","stk","dark"):
        a=App(p,ui);g=a.pg;g.screenshot(path=O+ui+'_x.png');b=g.locator('#tabs').bounding_box();g.locator('#tabs').screenshot(path=O+ui+'_tabs.png')
        g.add_style_tag(content=HID)
        for i in range(4):
            g.evaluate("""i=>{var A=FD77,d=A.ensure(A.sel),n=0;d.exercises.forEach(function(e){e.sets.forEach(function(s){s.done=n<i*3;n++})});
              var M=[["Омлет с сыром",410,28,30,6,0],["Курица с рисом",620,48,12,74,1],["Паста с тунцом",560,38,14,68,2],["Творог и ягоды",310,34,9,22,3]];d.meals=M.slice(0,i+1).map(function(m,j){return{id:'v'+j,name:m[0],k:m[1],p:m[2],f:m[3],c:m[4],t:m[5]}});d.water=[500,1000,1500,2000][i];A.save('wd-me',A.days);A.save('fd77-prog',{id:'full',i:0});A.render()}""",i)
            a.tab("diary");a.sec("overall");grab(a,f"{ui}_home{i}");a.tab("food");grab(a,f"{ui}_food{i}")
        a.tab("diary")
        for i in range(4):
            g.evaluate("""i=>{var A=FD77,d=A.ensure(A.sel),e=d.exercises;d.exercises=[e.filter(x=>/Жим/.test(x.name))[0]].concat(e.filter(x=>!/Жим/.test(x.name)));e=d.exercises[0];e.sets.forEach(function(s,j){s.done=j<i;s.w=i?87.5:s.w;s.r=8});A.render()}""",i);a.sec("work");grab(a,f"{ui}_work{i}")
        g.evaluate("FD77UI.progs()");g.wait_for_timeout(300);g.screenshot(path=O+ui+'_prog.png')
        g.evaluate("FD77.hide()");a.tab("journal");grab(a,ui+"_jour",900)
        g.evaluate("()=>{var b=document.querySelector('#tabs [data-t=diary]');b.click()}");a.sec("overall");g.evaluate("document.querySelector('#fd61Open').click()");g.wait_for_timeout(1500);g.screenshot(path=O+ui+'_path.png')
        print(ui,b,a.err);a.close()
