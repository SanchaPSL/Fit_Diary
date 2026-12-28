# Вертикальные ролики 90 с. python tools/make_videos.py myth|stk|min ПАПКА [музыка.mp3]
import sys,random,math,subprocess as sp,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance,ImageOps,ImageChops
W,H,FPS,DUR=720,1560,30,90
A='assets/';E=A+'embedded/';F=A+'fd60/';R=A+'refs/'
LORA='/usr/share/fonts/truetype/google-fonts/Lora-Variable.ttf';OSW=A+'fonts/oswald_bold.ttf'
T={'myth':dict(file='FitDiary_edit_3_FORGED',font=LORA,ink=(246,236,214),acc=(216,171,85),bg=(14,9,8),
 ch=['THE CALL','THE CLIMB','THE BEASTS','THE FALL','THE RISE'],
 cap='Nobody is coming.|So look up.|Answer anyway.|One step.|Then another.|The weight is yours.|Stand among lions.|Face the beast.|Wear your crown.|You will fall.|Get up again.|Begin twice.|Burn slowly.|Reach for it.|Become.',
 img=[F+'nebesa-19.jpg',E+'ba0b822353d3.jpg',E+'5b9cbb6e10de.jpg',F+'mifologiya-22.jpg',E+'a97469df4605.webp',F+'mifologiya-10.jpg',E+'11ca7d08cc38.webp',E+'1e472082892e.jpg',E+'3f9cc96f97cb.jpg',F+'nebesa-57.jpg',F+'nebesa-19.jpg',E+'ba0b822353d3.jpg',F+'mifologiya-55.jpg',E+'075ce6d8f9e9.webp',F+'mifologiya-55.jpg']),
'stk':dict(file='FitDiary_edit_2_BURN',font=OSW,ink=(250,248,242),acc=(232,52,48),bg=(12,12,12),
 ch=['START','GRIND','DOUBT','PAIN','WIN'],
 cap='Day one.|Keep walking.|No excuses.|One more.|Again.|Higher.|Silence it.|You vs you.|Stay.|Go deeper.|Carry it.|Breathe.|Stand up.|Almost there.|Your turn.',
 img=[F+'stikery-16.jpg',F+'stikery-13.jpg',R+'r258.jpg',R+'r248.jpg',R+'r250.jpg',R+'r253.jpg',R+'r245.jpg',R+'r259.jpg',R+'r256.jpg',F+'stikery-14.jpg',R+'r255.jpg',R+'r242.jpg',R+'r257.jpg',R+'r254.jpg',F+'stikery-17.jpg']),
'min':dict(file='FitDiary_edit_1_BUILT',font=OSW,ink=(242,245,243),acc=(198,242,78),bg=(12,15,14),
 ch=['MOVE','FOCUS','WATER','HEIGHT','SELF'],
 cap='push.|one more rep.|show up.|breathe.|no noise.|quiet work.|glide.|lap by lap.|stay fluid.|go higher.|thin air.|keep on.|your own way.|small steps.|be proud.',
 img=[F+'sisyphus-ink.png',F+'zal-45.jpg',F+'zal-43.jpg',R+'r243.jpg',R+'r239.jpg',F+'podium-64.jpg',F+'bassein-23.jpg',F+'bassein-26.jpg',R+'r244.jpg',F+'gory-18.jpg',R+'r242.jpg',R+'r238.jpg',F+'podium-64.jpg',F+'sisyphus-ink.png',F+'zal-45.jpg'])}
k=sys.argv[1];c=T[k];random.seed(7);INK,ACC,BG=c['ink'],c['acc'],c['bg']
def font(s):return ImageFont.truetype(c['font'],s)
def load(f):
    a=Image.open(f).convert('RGBA');b=Image.new('RGBA',a.size,(236,233,226,255));b.alpha_composite(a);a=b.convert('RGB')
    if k=='stk':a=ImageOps.grayscale(a).convert('RGB')
    if k=='min':a=ImageEnhance.Color(a).enhance(.55)
    return ImageEnhance.Contrast(a).enhance(1.15 if k=='stk' else 1.06)
def cover(a,w,h):return ImageOps.fit(a,(w,h),Image.LANCZOS,centering=(.5,.35))
def zoom(a,w,h,z,dx=0):
    cw,ch=a.width/z,a.height/z;x=(a.width-cw)*(.5+dx);y=(a.height-ch)*.4
    return a.resize((w,h),Image.BILINEAR,box=(x,y,x+cw,y+ch))
def text(s,size,fill=INK,maxw=640,stroke=0):
    f=font(size)
    while f.getlength(s)>maxw:f=font(f.size-4)
    b=f.getbbox(s,stroke_width=stroke);t=Image.new('RGBA',(b[2]-b[0]+24,int(f.size*1.45)),(0,0,0,0))
    ImageDraw.Draw(t).text((12-b[0],4),s,font=f,fill=fill+(255,) if not stroke else (0,0,0,0),stroke_width=stroke,stroke_fill=fill+(150,))
    return t
def put(fr,t,cx,y,q):
    q=max(0,min(1,q));e=1-(1-q)**3
    if q<=0:return
    a=t.getchannel('A')
    if q<1:a=a.point(lambda v:int(v*e))
    fr.paste(t,(int(cx-t.width/2),int(y+50*(1-e))),a)
grad=Image.new('L',(1,H));grad.putdata([int(235*max(0,(y/H-.52)/.4)**1.2) if y<H*.92 else 235 for y in range(H)]);grad=grad.resize((W,H))
black=Image.new('RGB',(W,H),BG)
dust=[(random.random()*W,random.random()*H,random.uniform(1,3.2),random.uniform(8,34)) for _ in range(70)]

def backdrop(a):
    b=cover(a,180,390).filter(ImageFilter.GaussianBlur(7)).resize((W,H),Image.BICUBIC)
    b=ImageEnhance.Brightness(b).enhance(.3);d=ImageDraw.Draw(b)
    if k=='stk':
        for y in range(0,H,18):
            for x in range((y//18%2)*9,W,18):d.ellipse((x,y,x+3,y+3),fill=(70,70,70))
    if k=='min':
        for x in range(60,W,120):d.line((x,0,x,H),fill=(40,48,44))
    return b
def card(a):
    """арка с золотой рамой / полароид со скотчем / мягкое окно"""
    w,h=580,860;img=cover(a,w,int(h*1.0));m=Image.new('L',(w,h),0);d=ImageDraw.Draw(m)
    if k=='myth':d.ellipse((0,0,w-1,w-1),fill=255);d.rectangle((0,w//2,w-1,h-1),fill=255)
    elif k=='min':d.rounded_rectangle((0,0,w-1,h-1),200,fill=255)
    else:d.rectangle((0,0,w,h),fill=255)
    pad=22;o=Image.new('RGBA',(w+pad*2,h+pad*2),(0,0,0,0));d=ImageDraw.Draw(o)
    if k=='stk':d.rectangle((6,6,w+38,h+38),fill=(248,246,240,255))
    elif k=='myth':d.arc((2,2,w+41,w+41),180,360,fill=ACC+(255,),width=3);d.line((2,pad+w//2,2,h+41,w+41,h+41,w+41,pad+w//2),fill=ACC+(255,),width=3)
    else:d.rounded_rectangle((2,2,w+41,h+41),220,outline=ACC+(255,),width=3)
    o.paste(img,(pad,pad),m)
    if k=='stk':
        d.rectangle((w//2-80,0,w//2+110,50),fill=(232,52,48,230));o=o.rotate(random.choice([-4,3,-2,4]),Image.BICUBIC,expand=True)
    return o

scenes=[('title',0)]
for i in range(5):
    scenes.append(('chap',i))
    for j,kind in enumerate([('full','card','strips'),('card','strips','full'),('strips','full','card')][i%3]):scenes.append((kind,i*3+j))
scenes.append(('end',0))
caps=c['cap'].split('|')
music=sys.argv[3] if len(sys.argv)>3 else A+'audio/intro.mp3'
a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',music,'-ac','1','-ar','11025','-f','f32le','-'],capture_output=True).stdout,np.float32)
en=np.array([np.abs(a[i:i+256]).mean() for i in range(0,len(a)-256,256)]);on=np.maximum(np.diff(en,prepend=en[0]),0);on-=on.mean()
beat=max(range(17,37),key=lambda L:(on[L:]*on[:-L]).mean())*256/11025
weights=[1.1 if s=='title' else .6 if s=='chap' else 1.5 if s=='end' else 1 for s,_ in scenes]
tt=np.cumsum([0]+weights)*DUR/sum(weights)
tt=[0]+[round(t/beat)*beat for t in tt[1:-1]]+[DUR]

def build(kind,n):
    if kind=='title':return dict(bg=backdrop(load(c['img'][0])),a=text('FitDiary',170),b=text('a story in five chapters',40,ACC))
    if kind=='end':return dict(bg=backdrop(load(c['img'][-1])),card=card(load(c['img'][-1])),a=text('FitDiary',140),b=text('write your next page',44,ACC))
    if kind=='chap':
        w=c['ch'][n];o=text(w+'  '+w+'  '+w,190,INK,99999,2)
        return dict(bg=backdrop(load(c['img'][n*3])),o=o,a=text(w,150),b=text('chapter %d'%(n+1),40,ACC))
    a_=load(c['img'][n]);s=dict(a=text(caps[n],92 if k=='myth' else 108))
    if kind=='full':s['im']=cover(a_,828,1794) if a_.width/a_.height<1 else None;s['wide']=a_
    if kind!='full' or s['im'] is None:s['bg']=backdrop(a_)
    if kind=='card':s['card']=card(a_)
    if kind=='strips':s['st']=[cover(load(c['img'][(n+d)%15]),W+80,h) for d,h in ((0,620),(4,360),(8,360))]
    return s

def draw(kind,s,u,age,t):
    pulse=max(0,1-(t%beat)/.18)
    if kind=='full':
        if s['im'] is not None:fr=zoom(s['im'],W,H,1+.13*u+.012*pulse,(u-.5)*.5)
        else:
            a=s['wide'];fr=s['bg'].copy();h=min(900,int(W*1.25));fr.paste(zoom(a,W,h,1+.05*u,(u-.5)*1.0) if a.width/a.height<W/h else zoom(cover(a,int(h*a.width/a.height),h),W,h,1,(u-.5)*.9),(0,(H-h)//2-90))
        fr.paste(BG,(0,0),grad);put(fr,s['a'],W/2,1180,(age-.35)/.6)
    else:
        fr=s['bg'].copy()
    if kind=='card':
        o=s['card'];y=int(230+90*(1-min(1,age/.9))**3+10*math.sin(t*1.3))
        fr.paste(o,((W-o.width)//2,y),o);put(fr,s['a'],W/2,1210,(age-.45)/.6)
    if kind=='strips':
        y=170
        for i,im in enumerate(s['st']):
            e=(1-min(1,max(0,age-i*.18)/.7))**3;x=int(-40+(-1)**i*(e*W*1.2+(u-.5)*60))
            if i==1:put(fr,s['a'],W/2,y,(age-.5)/.6);y+=170
            fr.paste(im,(x,y));y+=im.height+14
            if y>H:break
    if kind=='chap':
        o=s['o']
        for i,y in enumerate((230,450,1040,1260)):
            x=int(-((t*(90+i*25))%(o.width/3)) if i%2==0 else -o.width/3*1.6+((t*(90+i*25))%(o.width/3)))
            fr.paste(o,(x,y),o)
        put(fr,s['b'],W/2,690,(age-.1)/.5);put(fr,s['a'],W/2,750,(age-.2)/.5)
        ImageDraw.Draw(fr).rectangle((W/2-150*min(1,age),960,W/2+150*min(1,age),966),fill=ACC)
    if kind in('title','end'):
        if kind=='end':
            o=s['card'].resize((int(s['card'].width*.72),int(s['card'].height*.72)),Image.BILINEAR);fr.paste(o,((W-o.width)//2,230),o)
        y=620 if kind=='title' else 990
        put(fr,s['a'],W/2,y,(age-.2)/.9);put(fr,s['b'],W/2,y+240 if kind=='title' else y+220,(age-1)/.8)
    d=ImageDraw.Draw(fr)
    if k=='myth':
        for x,y,r,v in dust:
            yy=(y-t*v)%H;xx=x+14*math.sin(t*.6+y);d.ellipse((xx,yy,xx+r,yy+r),fill=(235,200,130))
    if k=='min':d.rectangle((48,205,48+624*t/DUR,209),fill=ACC)
    return fr

def reveal(new,old,p,i):
    e=p*p*(3-2*p)
    if k=='min':
        f=old.copy();f.paste(new,(0,int(H*(1-e))));ImageDraw.Draw(f).rectangle((0,H*(1-e)-8,W,H*(1-e)),fill=ACC);return f
    m=Image.new('L',(180,390),0);d=ImageDraw.Draw(m)
    if k=='myth':r=e*230;d.ellipse((90-r,195-r,90+r,195+r),fill=255);m=m.filter(ImageFilter.GaussianBlur(5))
    else:x=e*330-70;d.polygon([(-200,0),(x+70,0),(x,390),(-200,390)],fill=255)
    m=m.resize((W,H),Image.BILINEAR);f=Image.composite(new,old,m)
    if k=='stk':f.paste(ACC,(0,0),ImageChops.difference(m,ImageChops.offset(m,26,0)))
    return f

out=f"{sys.argv[2]}/{c['file']}.mp4"
inp=sum((['-i',music] for _ in range(4)),[])
p=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',*inp,
 '-filter_complex',f'[1][2]acrossfade=d=1.5[x];[x][3]acrossfade=d=1.5[y];[y][4]acrossfade=d=1.5,afade=t=out:st={DUR-3}:d=3[au]',
 '-map','0:v','-map','[au]','-c:v','libx264','-preset','veryfast','-crf','23','-maxrate','2600k','-bufsize','5200k','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-t',str(DUR),'-movflags','+faststart',out],stdin=sp.PIPE)
cur=-1;prev=last=black
for n in range(DUR*FPS):
    t=n/FPS;i=max(j for j in range(len(scenes)) if tt[j]<=t)
    if i!=cur:cur=i;prev=last;S=build(*scenes[i])
    age=t-tt[i];fr=draw(scenes[i][0],S,age/(tt[i+1]-tt[i]),age,t);last=fr
    if age<.5:fr=reveal(fr,prev,age/.5,i)
    if t>DUR-1.5:fr=Image.blend(fr,black,(t-DUR+1.5)/1.5)
    p.stdin.write(fr.tobytes())
p.stdin.close();p.wait();print(out,beat)
