# Раскладка треков по монтажу: 120 ударов в минуту, стыки на долях. (место, начало куска, конец куска)
import numpy as np,json,re,wave,sys
S=44100;P={'myth':[(0,12,16),(4,16,32),(20,8,16),(28,16,22),(34,32,34)],'stk':[(0,0,20),(20,0,4),(24,2,4),(26,18,20),(28,20,26),(34,34,36)],
'dark':[(0,0,4),(4,16,32),(20,8,16),(28,16,20),(32,30,34)],'ad':[(0,0,36),(36,44,52),(44,36,44),(52,52,60)]}
ed=json.loads(re.search(r'EDT=(.*?);\n',open('edit.js',encoding='utf8').read())[1]);rng=np.random.default_rng(3)
def hp(x,f):X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X*(q/f)**4/(1+(q/f)**4),len(x))
for th,pl in P.items():
    D=60 if th=='ad' else 36;B=52 if th=='ad' else 28;x=np.fromfile(f'gen/{th}.raw','<f4').reshape(-1,2).astype(float);o=np.zeros((D*S,2));F=int(.008*S)
    for at,a,b in pl: # кусок начинается на 8 мс раньше доли и заходит плавно
        i,j=int(a*S)-F,int(b*S);c=x[max(0,i):j].copy();q=int(at*S)-(F if i>=0 and at else 0)
        if at==0 and i>=0:c=c[F:]
        r=np.linspace(0,1,F)[:,None]
        if at==20 and th in('myth','dark'):c*=2.4 if th=='dark' else 1.35
        if at:c[:F]*=r
        c[-F:]*=r[::-1];o[q:q+len(c)]+=c[:D*S-q]
    def add(s,t,g):i=int(t*S);s=s[:D*S-i];o[i:i+len(s)]+=(s*g)[:,None]
    pk=np.abs(o).max()
    n=int(1.8*S);add(hp(rng.normal(size=n),1800)*np.linspace(0,1,n)**2.6,B-1.95,.10*pk)
    a,b=int((B-.12)*S),int((B-.008)*S);o[a:b]*=np.linspace(1,0,b-a)[:,None]**4
    t=np.arange(int(2.2*S))/S
    for q,g in((4,.35),(B,.6)):add(np.sin(2*np.pi*(36*t+80*(1-np.exp(-t*9))/9))*np.exp(-t*2),q,g*pk);add(hp(rng.normal(size=len(t)),1500)*np.exp(-t*2.4),q,.07*g*pk)
    for e in ed[th][1:]:
        if e[1]<B-.3:add(np.sin(2*np.pi*(50*t+90*(1-np.exp(-t*22))/22))*np.exp(-t*5)+.12*hp(rng.normal(size=len(t)),900)*np.exp(-t*22),e[1],(.3 if th!='ad' else .22)*pk)
        n=int(.14*S);add(hp(rng.normal(size=n),3500)*np.linspace(0,1,n)**2,e[1]-.14,.035*pk)
    o=np.tanh(o/pk*1.15);n=int((2.2 if th!='stk' else 1.2)*S);o[-n:]*=np.linspace(1,0,n)[:,None];o*=.85/np.abs(o).max()
    w=wave.open(th+'.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((o*32767).astype('<i2').tobytes())
    m=o.mean(1);print(th,' '.join(f'{20*np.log10(np.sqrt((m[i*S:(i+1)*S]**2).mean())+1e-9):.0f}' for i in range(D)),'| скачки',[round(float(np.abs(np.diff(m[int(q*S)-600:int(q*S)+300])).max()),2) for q,_,_ in pl[1:]],'фон',round(float(np.percentile(np.abs(np.diff(m)),99.9)),2))
