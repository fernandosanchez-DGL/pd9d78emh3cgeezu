"""Banda sintetizada (numpy) para la música original del juego."""
import numpy as np, subprocess, re
SR=44100; R=np.random.default_rng(7)
hz=lambda m:440*2**((m-69)/12)
def env(n,a,r,s=1.,d=0.):
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4)); 
    if d: e=e*(s+(1-s)*np.exp(-t/d))
    k=min(n,int(r*SR)); e[-k:]*=np.linspace(1,0,k)**1.5; return e
def fft_filtro(x,lo=0,hi=20000,orden=2):
    n=len(x); f=np.fft.rfftfreq(n,1/SR); H=1/np.sqrt(1+(f/hi)**(2*orden))
    if lo: H=H*1/np.sqrt(1+(lo/np.maximum(f,1e-3))**(2*orden))
    return np.fft.irfft(np.fft.rfft(x)*H,n)
def armon(f,n,amps,dec=None,vib=0.,vr=5.5,vd=.18,det=0.):
    t=np.arange(n)/SR; v=1+vib*np.sin(2*np.pi*vr*t)*np.clip((t-vd)/.2,0,1); ph=2*np.pi*np.cumsum(f*(1+det)*v)/SR; o=np.zeros(n)
    for h,a in enumerate(amps,1):
        if h*f>15000: break
        o+=a*np.sin(h*ph+h*.3)*(np.exp(-t*dec*h) if dec else 1)
    return o
def cuerda(f,n,brillo=.5,dura=.996,sem=0):
    r=np.random.default_rng(int(f*10)+sem); per=SR/f-.5; N=int(per); M=int(n*N/per)+N+4; y=np.zeros(M+N+2); b=r.uniform(-1,1,N)
    b=np.convolve(np.r_[b,b,b],np.ones(int(1+(1-brillo)*8))/int(1+(1-brillo)*8),'same')[N:2*N]; b-=b.mean(); b-=.7*np.roll(b,N//7+1); y[1:N+1]=b
    i=N+1
    while i<M: j=min(i+N,M); k=j-i; y[i:j]=dura*.5*(y[i-N:i-N+k]+y[i-N-1:i-N-1+k]); i=j
    return np.interp(np.arange(n)*N/per,np.arange(M),y[1:M+1])
def bajo(m,n,duro=1):
    f=hz(m); t=np.arange(n)/SR; o=armon(f,n,[1,.55,.34,.22,.15,.1,.07,.05],dec=3.2*duro); o+=.25*np.exp(-t*60)*np.sin(2*np.pi*f*3*t); return np.tanh(1.5*o*env(n,.004,.03))*.8
def metal(m,n): # trompeta con ataque que abre
    f=hz(m); t=np.arange(n)/SR; o=0
    for d in(-.0035,0,.004): a=armon(f*(1-.03*np.exp(-t*45)) if 0 else f,n,[1,.8,.7,.5,.36,.25,.17,.11,.07],vib=.006,det=d); o=o+a
    osc=armon(f,n,[1,.4,.1]); w=np.clip(t/.05,0,1)*np.exp(-t*1.2)+.12; return (o/3*w+osc*(1-w)*.5)*env(n,.012,.06)*.6
def voz(m,n,tipo='cuadro'): # sintetizador principal
    f=hz(m); A={'cuadro':[1,0,.42,0,.25,0,.17,0,.1,0,.07],'sierra':[1,.5,.33,.25,.2,.16,.13,.1,.08,.06]}[tipo]; return (armon(f,n,A,vib=.007,det=-.002)+armon(f,n,A,vib=.007,det=.002))*.5*env(n,.006,.05,.6,.18)
def organo(m,n): return armon(hz(m),n,[1,.7,.45,.3,0,.18,0,.12],vib=.004,vr=6.4,vd=0)*env(n,.008,.04)*.45
def marimba(m,n):
    t=np.arange(n)/SR; f=hz(m); return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22)+.1*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))*env(n,.002,.02)
def colchon(m,n):
    f=hz(m); return sum(armon(f,n,[1,.45,.28,.16,.1,.06],det=d) for d in(-.004,-.0015,.0015,.004))/4*env(n,.12,.25)
def guitarra(m,n,palm=False,dist=9):
    nn=n+int(.02*SR); o=0
    for k,(q,a) in enumerate([(0,1),(7,.8),(12,.55)]): o=o+a*cuerda(hz(m+q),nn,.75,.93 if palm else .9985,k)
    o=o[:n]*env(n,.002,.025); return fft_filtro(np.tanh(dist*o),85,2600 if palm else 4200,3)*.42
def surf(m,n,trem=0):
    o=cuerda(hz(m),n,.95,.9985); 
    if trem: t=np.arange(n)/SR; o*=.55+.45*np.sign(np.sin(2*np.pi*trem*t+.1))
    return fft_filtro(np.tanh(2.2*o),180,6500)*env(n,.002,.04)*.75
def limpia(m,n): return fft_filtro(cuerda(hz(m),n,.8,.99),200,6000)*env(n,.002,.03)*.8
# percusión
def _r(n): return R.uniform(-1,1,n)
def bombo(duro=1):
    n=int(.32*SR); t=np.arange(n)/SR; f=48+130*np.exp(-t*38); return np.tanh(1.8*(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*(9+3*duro))+.35*duro*fft_filtro(_r(n),1500,6000)*np.exp(-t*220)))
def tarola():
    n=int(.28*SR); t=np.arange(n)/SR; return np.tanh(1.6*(.6*np.sin(2*np.pi*np.cumsum(185+90*np.exp(-t*50))/SR)*np.exp(-t*24)+.75*fft_filtro(_r(n),900,9000)*np.exp(-t*17)))
def platillo(ab=0):
    n=int((.3 if ab else .06)*SR); t=np.arange(n)/SR; return fft_filtro(_r(n),7000,16000,3)*np.exp(-t*(12 if ab else 75))
def remate():
    n=int(1.6*SR); t=np.arange(n)/SR; return fft_filtro(_r(n),3000,14000)*np.exp(-t*2.8)
def tom(f):
    n=int(.35*SR); t=np.arange(n)/SR; return np.tanh(1.5*np.sin(2*np.pi*np.cumsum(f*(1+.6*np.exp(-t*30)))/SR)*np.exp(-t*9)+.2*_r(n)*np.exp(-t*90))
def conga(ag=1):
    n=int(.22*SR); t=np.arange(n)/SR; f=330 if ag else 215; return np.sin(2*np.pi*np.cumsum(f*(1+.12*np.exp(-t*60)))/SR)*np.exp(-t*(20 if ag else 14))+.15*_r(n)*np.exp(-t*150)
def guiro(largo=1):
    n=int((.15 if largo else .05)*SR); t=np.arange(n)/SR; return fft_filtro(_r(n),2500,9000)*(.35+.65*(np.sin(2*np.pi*70*t)>0))*env(n,.01,.03)
def campana():
    n=int(.2*SR); t=np.arange(n)/SR; return (np.sign(np.sin(2*np.pi*562*t))+np.sign(np.sin(2*np.pi*845*t)))*.5*np.exp(-t*20)
def palmas():
    n=int(.2*SR); t=np.arange(n)/SR; e=sum(np.where(t>=d,np.exp(-(t-d)*(130 if d<.02 else 24)),0) for d in(0,.01,.021)); return fft_filtro(_r(n),900,6000)*e
class Cancion:
    def __init__(s,bpm,comp,swing=0.):
        s.d=60/bpm/4; s.comp=comp; s.n=int(round(comp*16*s.d*SR)); s.sw=swing; s.p={}; s.cache={}
    def t(s,b,q): return (b*16+q+(s.sw if q%2==1 else 0))*s.d
    def pon(s,pista,x,t,vol=1.):
        o=s.p.setdefault(pista,np.zeros(s.n)); i=int(t*SR)%s.n; x=x*vol
        while len(x): k=min(len(x),s.n-i); o[i:i+k]+=x[:k]; x=x[k:]; i=0
    def nota(s,pista,ins,m,b,q,dur,vol=1.,**k):
        n=int(dur*s.d*SR); c=(ins.__name__,m,n,tuple(k.items()))
        if c not in s.cache: s.cache[c]=ins(m,n,**k)
        s.pon(pista,s.cache[c],s.t(b,q)+R.uniform(0,.004),vol*R.uniform(.92,1.04))
    def ritmo(s,pista,golpe,pat,compases,vol=1.):
        xs=[golpe() for _ in range(3)]
        for b in compases:
            for q,c in enumerate(pat):
                if c!='.': s.pon(pista,xs[(b+q)%3],s.t(b,q),vol*{'x':1,'o':.45,'X':1.2}[c])
    def melodia(s,pista,ins,bars,b0,raiz,esc,vol=1.,mas=0,corta=.92,maxd=8,**k):
        ev=[]
        for i,l in enumerate(bars):
            assert len(l)==16,(l,len(l))
            for q,c in enumerate(l):
                if c!='.': ev.append((i*16+q,c))
        fin=len(bars)*16; ev.append((fin,'_'))
        for (a,c),(z,_) in zip(ev,ev[1:]):
            if c=='_': continue
            g='0123456789abcdefgh'.index(c)+mas; m=raiz+esc[g%7]+12*(g//7); s.nota(pista,ins,m,b0+a//16,a%16,min(z-a,maxd)*corta,vol*(1.08 if a%4==0 else .95),**k)
    def mezcla(s,cfg,sala=.9,ducha=.25,nombre='x',volumen=-15):
        n=s.n; I=int(1.8*SR); t=np.arange(I)/SR; ir=np.stack([fft_filtro(_r(I),250,6500)*np.exp(-t*(5.5/sala))*(t>.012) for _ in(0,1)]); ir/=np.sqrt((ir**2).sum(1,keepdims=True)); L=np.zeros((2,n)); S=np.zeros(n); E=np.zeros(n)
        duck=np.ones(n)
        if 'bombo' in s.p: e=np.abs(s.p['bombo']); w=int(.05*SR); f=np.fft.rfft(e); k=np.exp(-np.arange(n)/(.06*SR)); k/=k.sum(); e=np.fft.irfft(f*np.fft.rfft(k),n); duck=1-ducha*np.clip(e/(e.max()+1e-9),0,1)
        for k,x in s.p.items():
            v,pan,rev,eco=cfg[k]; r=np.sqrt((x**2)[np.abs(x)>1e-4].mean()); x=x/r*v*.1
            if k not in('bombo','tarola'): x=x*duck
            a=(pan+1)*np.pi/4; L[0]+=x*np.cos(a)*1.41; L[1]+=x*np.sin(a)*1.41; S+=x*rev; E+=x*eco
        d=int(3*s.d*SR); W=np.stack([.5*np.roll(E,d)+.18*np.roll(E,3*d),.5*np.roll(E,2*d)+.12*np.roll(E,4*d)]); L+=W; S+=W.mean(0)*.4
        for c in(0,1): h=np.zeros(n); h[:I]=ir[c]; L[c]+=np.fft.irfft(np.fft.rfft(S)*np.fft.rfft(h),n)
        L=np.stack([fft_filtro(c,32,17000) for c in L]); L=L/np.sqrt((L**2).mean())*.16; L=np.tanh(1.25*L)/1.25; L*=10**((volumen+15)/20)
        pico=np.abs(L).max(); L=L/max(1,pico/.93); return L
def guarda(L,nombre,kb=80,pre=.25,pos=.25,vueltas=1):
    a,b=int(pre*SR),int(pos*SR); x=np.concatenate([L[:,-a:]]+[L]*vueltas+[L[:,:b]],1); raw=(np.clip(x.T,-1,1)*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a',f'{kb}k',nombre],input=raw,check=True)
AC={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'m7':[0,3,7,10],'sus':[0,5,7],'maj7':[0,4,7,11],'9':[0,4,10,14]}
def ac(n):
    m=re.match(r'([A-G][#b]?)(.*)',n); r={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[m[1][0]]+m[1].count('#')-m[1].count('b'); return r%12,AC[m[2]]
def cerca(r,q,centro): # acorde alrededor de una altura
    return [centro-6+((r+i-centro+6)%12) for i in q]
