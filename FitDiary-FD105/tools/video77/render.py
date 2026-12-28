import sys,os,subprocess,threading,functools,http.server
from playwright.sync_api import sync_playwright
th,mode=sys.argv[1],sys.argv[2];R='/workspace/fitdiary'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome-stable',args=['--no-sandbox']);ad=th=='ad';g=b.new_page(viewport={'width':720,'height':1280 if ad else 1560},device_scale_factor=1.5 if ad else 1);g.on('console',lambda m:print(m.text));g.on('pageerror',lambda e:print('ERR',e))
    g.goto(f'http://127.0.0.1:{s.server_port}/video/{"ad" if ad else "v"}.html?t={th}');g.wait_for_function('window.ok===1');g.wait_for_timeout(300)
    if mode=='test':
        os.makedirs(R+'/video/t',exist_ok=True)
        for t in [float(x) for x in sys.argv[3].split(',')]: g.evaluate('t=>render(t)',t);g.screenshot(path=f'{R}/video/t/{th}_{t}.png')
    else:
        a,z=int(sys.argv[3]),int(sys.argv[4]);f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p',f'{R}/video/{th}_{a:04d}.mp4'],stdin=subprocess.PIPE)
        for i in range(a,z): g.evaluate('t=>render(t)',i/30);f.stdin.write(g.screenshot(type='jpeg',quality=95))
        f.stdin.close();f.wait()
    b.close()
