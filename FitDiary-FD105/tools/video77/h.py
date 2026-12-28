import json,sys,datetime,base64,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
ROOT=os.environ.get('FD','/workspace/fitdiary/work/assets')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(root=ROOT):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=root))
    threading.Thread(target=s.serve_forever,daemon=True).start(); return 'http://127.0.0.1:%d/index.html'%s.server_port
T=datetime.date.today()
def d(n): return (T-datetime.timedelta(days=n)).isoformat()
def demo():
    days={}
    P=[("Приседания со штангой",80),("Жим лёжа",70),("Тяга штанги в наклоне",60)]
    for n in range(0,56):
        x={"exercises":[],"note":"","meals":[],"acts":[],"ed":1}
        if n%2==0:
            for j,(nm,w) in enumerate(P):
                ww=w+ (56-n)//8*2.5
                x["exercises"].append({"id":"e%d_%d"%(n,j),"name":nm,"sets":[{"w":ww,"r":8-i,"done":(n>0 or (j==0)),"c":""} for i in range(3)]})
        for k,(nm,kc,p,f,c,t) in enumerate([("Овсянка с бананом",380,12,8,64,0),("Курица с рисом",620,48,12,74,1),("Творог 5%",240,34,10,6,3)]):
            x["meals"].append({"id":"m%d_%d"%(n,k),"name":nm,"k":kc,"p":p,"f":f,"c":c,"t":t})
        x["steps"]=7000+n*50
        days[d(n)]=x
    return days
def state(ui,dev=False,data=True,cfg=None):
    prof={"s":"m","b":"1998-05-10","h":180,"w":80,"f":16}
    s={"wd-cfg":cfg or {"role":"student","mode":"solo","name":"Алекс","profile":prof,"url":"https://fit-dairy-cce31-default-rtdb.firebaseio.com","profSkip":True},
     "wd-ui":dict(ui,wipe=False),"wd-look":1,"wd-intro":1,"wd-goalpref":{"goal":["Сила"]},"fd51-question":99,"wd-skip":1,
     "wd-goals":{"k":2400,"p":160,"f":75,"c":270},"wd-bw":{d(n):round(80+n*.04,1) for n in range(0,56,4)}}
    if data: s["wd-me"]=demo()
    if dev:
        pl=base64.urlsafe_b64encode(json.dumps({"email":"kolyasasha89@gmail.com","email_verified":True}).encode()).decode().rstrip('=')
        s["wd-auth"]={"uid":"dev1","email":"kolyasasha89@gmail.com","idToken":"a."+pl+".c","refreshToken":"r","exp":4102444800000,"acct":1,"google":1}
    return s
UIS={"myth":{"min":False,"st":False,"th":"auto"},"stk":{"min":False,"st":True,"th":"auto"},"light":{"min":True,"st":False,"th":"light"},"dark":{"min":True,"st":False,"th":"dark"}}
class App:
    def __init__(s,p,ui="myth",w=390,h=844,root=ROOT,cloud=None,seed=True,**k):
        s.b=p.chromium.launch(executable_path='/usr/bin/google-chrome-stable',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        s.c=s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if w<700 else 1,has_touch=w<700,locale='ru-RU'); s.pg=s.c.new_page(); s.err=[]; s.cloud=cloud if cloud is not None else {}; s.req=[]
        s.pg.on('pageerror',lambda e:s.err.append(str(e)[:300]))
        def rt(r):
            u=r.request.url
            if u.startswith('http://127.0.0.1') or u.startswith('data:') or u.startswith('blob:'): return r.continue_()
            if 'firebaseio' in u:
                path=u.split('/v2/')[-1].split('.json')[0]; s.req.append((r.request.method,path,r.request.post_data))
                if r.request.method in('PUT','PATCH'): s.cloud[path]=json.loads(r.request.post_data or 'null'); return r.fulfill(status=200,content_type='application/json',body=r.request.post_data or 'null',headers={'Access-Control-Allow-Origin':'*'})
                if r.request.method=='DELETE': s.cloud.pop(path,None)
                def look(p):
                    if p in s.cloud: return s.cloud[p]
                    kids={k[len(p)+1:]:v for k,v in s.cloud.items() if k.startswith(p+'/')}
                    out={}
                    for k,v in kids.items():
                        o=out; ks=k.split('/')
                        for q in ks[:-1]: o=o.setdefault(q,{})
                        if v is not None: o[ks[-1]]=v
                    return out or None
                return r.fulfill(status=200,content_type='application/json',body=json.dumps(look(path)),headers={'Access-Control-Allow-Origin':'*'})
            return r.abort()
        s.c.route('**/*',rt)
        if seed:
            st=state(UIS[ui],**k)
            s.pg.add_init_script("if(!sessionStorage.x){sessionStorage.x=1;var S=%s;for(var k in S)localStorage.setItem(k,JSON.stringify(S[k]))}"%json.dumps(st))
        s.pg.goto(serve(root)); s.pg.wait_for_timeout(1800)
    def tab(s,t): s.pg.evaluate("t=>{var b=document.querySelector('#tabs [data-t=\"'+t+'\"]');b&&b.click()}",t); s.pg.wait_for_timeout(900)
    def sec(s,t): s.pg.evaluate("t=>{var b=document.querySelector('#secnav button[data-s=\"'+t+'\"]');b&&b.click()}",t); s.pg.wait_for_timeout(700)
    def shot(s,n,full=False): s.pg.screenshot(path='/workspace/fitdiary/shots/%s.png'%n,full_page=full)
    def close(s): s.b.close()
