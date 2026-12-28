/* Сцены финала, нарисованы кодом: идущий по хребту, рассвет, рождение звезды */
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=x=>1-Math.pow(1-cl(x),4),bk=x=>{x=cl(x);const c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
function rnd(i){const v=Math.sin(i*127.1)*43758.5;return v-Math.floor(v)}
const PAL={myth:{s:['#080a18','#2a1c2e','#8a4a2a'],disc:'#ffdf9a',far:'#4a2c30',mid:'#26181e',ink:'#070505',star:'#ffeec8',glow:'255,196,110',hot:'255,120,50',scarf:'#efc478'},
stk:{s:['#f5eddb','#f5eddb','#ead9b8'],disc:'#b2202b',far:'#cdbb98',mid:'#6b5b49',ink:'#17130f',star:'#17130f',glow:'255,236,200',hot:'226,50,50',scarf:'#b2202b',flat:1},
dark:{s:['#050a0c','#0c2024','#2c5a4c'],disc:'#dff3b4',far:'#1b3a38',mid:'#0f2325',ink:'#030606',star:'#e6fff0',glow:'188,222,130',hot:'255,170,90',scarf:'#bcde82'}};
function sky(x,W,H,c){const g=x.createLinearGradient(0,0,0,H*.8);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));x.fillStyle=g;x.fillRect(0,0,W,H)}
function stars(x,W,H,P,t,a){for(let i=0;i<150;i++){x.globalAlpha=a*(.25+.75*rnd(i+3))*(.65+.35*Math.sin(t*2.2+i*1.7));x.fillStyle=P.star;x.beginPath();x.arc(rnd(i+5)*W,rnd(i+11)*H*.68,.7+rnd(i+7)*1.9,0,7);x.fill()}x.globalAlpha=1}
function glow(x,X,Y,r,c,a){const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.35,`rgba(${c},${a*.35})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)}
function ridge(x,W,H,c,base,amp,off,sh){x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=6){const u=(i+off)*.004*sh;x.lineTo(i,base-amp*(.5*Math.sin(u)+.3*Math.sin(u*2.3+1.7)+.22*Math.abs(Math.sin(u*3.7+.6))+.05*Math.sin(u*13)))}x.lineTo(W,H);x.fill()}
function man(x,X,Y,s,P,p,walk){ /* Y: земля под ногами, s: рост */
 const T=.25*s,L=.25*s,A=.17*s,lean=walk?.13:.02,q=(a,l)=>[Math.sin(a)*l,Math.cos(a)*l];
 function leg(ph){const th=walk?.48*Math.sin(ph)+.08:(ph>1?.1:-.08),kn=walk?.15+.75*Math.max(0,Math.sin(ph+1.9)):.03,a=q(th,T),b=q(th-kn,L);return[a,[a[0]+b[0],a[1]+b[1]]]}
 const l1=leg(p),l2=leg(p+Math.PI),low=Math.max(l1[1][1],l2[1][1]),hx=X,hy=Y-low-.02*s,sx=hx+Math.sin(lean)*.29*s,sy=hy-.29*s;
 x.strokeStyle=x.fillStyle=P.ink;x.lineCap=x.lineJoin='round';
 function limb(o,a,b,w){x.lineWidth=w;x.beginPath();x.moveTo(o[0],o[1]);x.lineTo(o[0]+a[0],o[1]+a[1]);x.lineWidth=w;x.stroke();x.lineWidth=w*.76;x.beginPath();x.moveTo(o[0]+a[0],o[1]+a[1]);x.lineTo(o[0]+b[0],o[1]+b[1]);x.stroke()}
 function arm(ph){const u=walk?.55*Math.sin(ph):(ph>1?.12:-.14),a=q(u,A),b=q(u+(walk?.45:.08),A*.95);limb([sx,sy+.035*s],a,[a[0]+b[0],a[1]+b[1]],.062*s)}
 arm(p+Math.PI);[l2,l1].forEach(l=>{limb([hx,hy],l[0],l[1],.092*s);x.lineWidth=.055*s;x.beginPath();x.moveTo(hx+l[1][0],hy+l[1][1]);x.lineTo(hx+l[1][0]+.06*s,hy+l[1][1]+.005*s);x.stroke()});
 x.beginPath();x.moveTo(hx-.062*s,hy+.03*s);x.lineTo(sx-.095*s,sy+.02*s);x.quadraticCurveTo(sx,sy-.05*s,sx+.085*s,sy+.03*s);x.lineTo(hx+.066*s,hy+.03*s);x.closePath();x.fill();
 const kx=sx+Math.sin(lean)*.12*s,ky=sy-.105*s;x.lineWidth=.055*s;x.beginPath();x.moveTo(sx,sy);x.lineTo(kx,ky);x.stroke();x.beginPath();x.ellipse(kx+.008*s,ky-.01*s,.054*s,.066*s,.1,0,7);x.fill();arm(p);
 x.strokeStyle=P.scarf;x.lineWidth=.038*s;x.beginPath();x.moveTo(sx+.035*s,sy-.03*s);for(let i=0;i<=14;i++)x.lineTo(sx-i*.024*s,sy-.03*s+Math.sin(i*.55-p*1.25)*.0045*s*i-(walk?.004:.001)*i*s);x.stroke();return[sx,sy]}
function dots(x,W,H,c,f){x.fillStyle=c;for(let j=0;j*18<H;j++)for(let i=0;i*18<W+18;i++){const X=i*18+(j%2)*9,Y=j*18,r=f(X,Y);if(r>.4){x.beginPath();x.arc(X,Y,Math.min(r,9),0,7);x.fill()}}}
function embers(x,W,H,P,t,n){for(let i=0;i<n;i++){const y=H-((t*(26+rnd(i)*60)+rnd(i+2)*H)%H);x.globalAlpha=.6*rnd(i+4)*(y/H);x.fillStyle=`rgb(${P.glow})`;x.beginPath();x.arc(rnd(i+6)*W+Math.sin(t*.8+i)*24,y,1+rnd(i+8)*2.4,0,7);x.fill()}x.globalAlpha=1}
/* путь: t секунды сцены, rise 0..1 солнце */
function road(x,W,H,P,t,o={}){
 const r=o.rise||0,dy=H*(.44+.06*(1-cl(t/5)))-(o.rise!=null?(r-1)*H*.34:0),R=W*.27;
 if(o.rise!=null){const m=(a,b)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-r)+parseInt(b.substr(i,2),16)*r).toString(16).padStart(2,'0')).join('');sky(x,W,H,[m('#050a0c','#17434a'),m('#0c2024','#5d8f7a'),m('#1b3a38','#f3d58c')])}else sky(x,W,H,P.s);
 if(!P.flat)stars(x,W,H,P,t,1-r*.85);
 if(P.flat)dots(x,W,H,'#b2202b',(X,Y)=>(1-Math.hypot(X-W/2,Y-dy)/(W*.95))*7-1.6);
 else glow(x,W/2,dy,W*(.95+.25*r),P.glow,.55+.35*r);
 if(r>.2){x.save();x.translate(W/2,dy);x.fillStyle='rgba(255,240,190,'+.09*r+')';for(let i=0;i<14;i++){x.rotate(6.283/14);x.beginPath();x.moveTo(0,0);x.lineTo(-46,-H);x.lineTo(46,-H);x.fill()}x.restore()}
 x.fillStyle=o.rise!=null?'#fff0b8':P.disc;x.beginPath();x.arc(W/2,dy,R*(1-.25*(o.rise!=null)),0,7);x.fill();
 ridge(x,W,H,P.far,H*.66,H*.10,300+t*14,1.1);ridge(x,W,H,P.mid,H*.75,H*.085,900+t*34,1.35);
 const sp=o.stand?0:t*92,gy=X=>H*.80-(X-W/2)*(o.stand?-Math.abs(X-W/2)*.00135*Math.sign(X-W/2):.15)+Math.sin((X+sp)*.021)*5+Math.sin((X+sp)*.053)*3;
 x.fillStyle=P.ink;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=5)x.lineTo(i,gy(i));x.lineTo(W,H);x.fill();
 for(let i=0;i<9;i++){const X=((i*173+rnd(i)*90-sp)%1500+1500)%1500-200;if(!o.stand){x.beginPath();x.moveTo(X-30,gy(X)+12);x.lineTo(X-8,gy(X)-14-rnd(i+1)*18);x.lineTo(X+16,gy(X)-4);x.lineTo(X+32,gy(X)+14);x.fill()}}
 man(x,W*.5,gy(W*.5)+3,H*.185,P,o.stand?0:t*6.1,!o.stand);if(!P.flat)embers(x,W,H,P,t,46)}
/* звезда: до b уголёк горит, в b рождается */
function star(x,W,H,P,t,b){
 const Q=P.flat?{...P,ink:'#050403',star:'#fff3dc'}:P,X=W/2,Y=H*.30,k=cl(t/b),u=t-b;sky(x,W,H,P.flat?['#17130f','#2a1512','#5a1a1c']:[P.s[0],P.s[0],P.s[1]]);stars(x,W,H,Q,t,.25+.75*cl(u/1.2));
 const sh=u<0?k*k*k*7:Math.max(0,1-u*2.2)*16;x.save();x.translate((rnd(Math.floor(t*30))-.5)*sh*2,(rnd(Math.floor(t*30)+9)-.5)*sh*2);
 if(P.flat)dots(x,W,H,'#b2202b',(A,B)=>(1-Math.hypot(A-X,B-Y)/(W*(.35+.75*(u>0?1:k))))*9-1);
 if(u<0){const sq=1-.75*cl((t-b+.35)/.35);glow(x,X,Y,(90+k*330)*sq,Q.hot,.5+.4*k);glow(x,X,Y,(40+k*130)*sq,Q.glow,.9);
  const n=Math.floor(30+k*170);x.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const l=.7+rnd(i)*.7,q=((t+rnd(i+1)*l)%l)/l,w=(12+k*46)*sq;x.globalAlpha=(1-q)*.55;x.fillStyle=q<.35?`rgb(${Q.glow})`:`rgb(${Q.hot})`;x.beginPath();x.arc(X+(rnd(i+2)-.5)*2*w*(1-q*.6)+Math.sin(t*7+i)*7*q,Y+w*.3-q*(70+k*240)*sq*(.5+rnd(i+4)*.6),(3+k*17)*(1-q)*sq+1,0,7);x.fill()}x.globalAlpha=1;x.globalCompositeOperation='source-over'}
 else{const p=1+.06*Math.sin(u*4),e=eo(u/.9);glow(x,X,Y,W*(1.1-.25*cl(u/2))*e*p,Q.glow,.75);glow(x,X,Y,W*.32*p,'255,255,255',.95);
  x.save();x.translate(X,Y);x.rotate(u*.06);for(let i=0;i<8;i++){x.rotate(Math.PI/4);const L=(i%2?150:330)*e*p,g=x.createLinearGradient(0,0,0,-L);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,`rgba(${Q.glow},0)`);x.fillStyle=g;x.beginPath();x.moveTo(-(i%2?7:12),0);x.lineTo(0,-L);x.lineTo(i%2?7:12,0);x.fill()}x.restore();
  x.fillStyle='#fff';x.beginPath();x.arc(X,Y,24*p,0,7);x.fill();
  [0,.18].forEach(d=>{const r=eo((u-d)/2.2)*W*.95;x.globalAlpha=cl(1-(u-d)/1.8)*.8;x.lineWidth=5;x.strokeStyle=`rgb(${Q.glow})`;x.beginPath();x.arc(X,Y,Math.max(0,r),0,7);x.stroke()});
  for(let i=0;i<190;i++){const a=rnd(i)*6.283,d=eo(u/(2.5+rnd(i+1)*2))*(120+rnd(i+2)*W*.8);x.globalAlpha=cl(1.15-u/(2+rnd(i+3)*3.5));x.fillStyle=i%3?`rgb(${Q.glow})`:'#fff';x.beginPath();x.arc(X+Math.cos(a)*d,Y+Math.sin(a)*d+u*u*7,1+rnd(i+4)*3,0,7);x.fill()}x.globalAlpha=1}
 const gy=q=>H*.88+Math.abs(q-X)*.26+Math.sin(q*.03)*7+Math.sin(q*.071)*4;x.fillStyle=Q.ink;x.beginPath();x.moveTo(-30,H+40);for(let i=-30;i<=W+30;i+=5)x.lineTo(i,gy(i));x.lineTo(W+30,H+40);x.fill();man(x,X,gy(X)+4,H*.125,Q,0,false);x.restore();
 if(u>=0&&u<.5){x.globalAlpha=Math.pow(1-u/.5,2);x.fillStyle='#fff';x.fillRect(0,0,W,H);x.globalAlpha=1}}
