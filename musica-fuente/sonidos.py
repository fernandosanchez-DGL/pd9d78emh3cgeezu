"""Efectos del juego: una sola tira de audio con marca de inicio, más su mapa para audio.js"""
import sys, json; from banda import *; from banda import _r
def T_(d): return np.arange(int(d*SR))/SR
def barre(f,forma='sin'):
    p=np.cumsum(f)/SR; return {'sin':np.sin(2*np.pi*p),'tri':2/np.pi*np.arcsin(np.sin(2*np.pi*p)),'cua':np.tanh(4*np.sin(2*np.pi*p)),'sie':sum(np.sin(2*np.pi*h*p)/h for h in range(1,12))*.6}[forma]
def cae(t,k,a=.003): return np.minimum(1,t/a)*np.exp(-t*k)
def rui(t,lo,hi): return fft_filtro(_r(len(t)),lo,hi,3)/ (0.02+np.abs(fft_filtro(_r(len(t)),lo,hi,3)).max())
def suma(*xs):
    n=max(int(d*SR)+len(x) for d,x in xs); o=np.zeros(n)
    for d,x in xs: i=int(d*SR); o[i:i+len(x)]+=x
    return o
def boca(d,f0,vocales,soplo=.04): # vocecita: tono + formantes que cambian (a, i, u, o, e)
    F=dict(a=(800,1250,2700),i=(320,2300,3000),u=(350,800,2400),o=(500,900,2500),e=(480,1900,2600),w=(280,620,2200)); t=T_(d); x=np.linspace(0,1,len(t)); f=np.interp(x,*zip(*f0)); k=np.linspace(0,1,len(vocales)); fm=[np.interp(x,k,[F[v][j] for v in vocales]) for j in range(3)]
    ph=2*np.pi*np.cumsum(f)/SR; o=np.zeros(len(t))
    for h in range(1,40):
        fh=h*f; 
        if fh.min()>5000: break
        g=sum(a/(1+((fh-c)/w)**2) for c,a,w in zip(fm,(1,.6,.25),(110,140,220))); o+=g*np.sin(h*ph)/h**.5*(fh<9000)
    o+=soplo*rui(t,1000,6000)*np.abs(o).max(); return o*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.05).clip(0)
def boing(d,f,k=5,prof=.35,vel=14): t=T_(d); return barre(f*(1+prof*np.sin(2*np.pi*vel*t*(1-.35*t/d))*np.exp(-t*3)),'tri')*cae(t,k)
def acorde(ms,d,ins=limpia,rasg=.012): return suma(*[(i*rasg,ins(m,int(d*SR))) for i,m in enumerate(ms)])
def madera(f=900,k=60): t=T_(.09); return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.7*t))*np.exp(-t*k)+.3*_r(len(t))*np.exp(-t*400)
S={}
def mas(a,b): return suma((0,a),(0,b))
def pon(k,x,v): S.setdefault(k,[]).append((x/np.abs(x).max()*v))
# --- brincos
t=T_(.2); pon('salto_dana',suma((0,madera(620,70)*1.1),(.012,rui(t,700,5200)*np.sin(np.pi*t/.2)**2*.45),(.02,barre(np.linspace(300,620,int(.13*SR)),'tri')*cae(T_(.13),16)*.45)),.42) # tabla de patineta
for a in(1,1.12): t=T_(.15); pon('salto_pug',(barre(900*a+700*np.sin(np.pi*t/.15),'cua')*.4+barre(1800*a+1400*np.sin(np.pi*t/.15))*.4+rui(t,2500,8000)*.12)*np.sin(np.pi*t/.15)**.7,.3) # juguete chillón
for a in(1,1.15): pon('salto_gomini',boing(.34,210*a,8,.4,15)+.4*boing(.34,420*a,11,.4,15),.5) # gelatina
t=T_(.24); pon('salto_copi',barre(420*2**(t/.24*1.25),'sin')*np.sin(np.pi*np.minimum(1,t/.24))**.6+.12*rui(t,900,5000)*np.exp(-t*12),.36) # silbato de émbolo
t=T_(.15); pon('salto',barre(230+260*t/.15,'tri')*cae(t,14)+.2*rui(t,800,4000)*np.exp(-t*30),.36)
# --- disparos de cada personaje
for a in(1,1.1,.92): t=T_(.1); pon('goma',barre(a*(380+900*np.minimum(1,t/.03)-600*np.clip((t-.03)/.07,0,1)))*cae(t,30)+.5*rui(t,1500,9000)*np.exp(-t*260),.3) # chicle que truena
for a in(1,1.1): t=T_(.16); pon('pelota',barre(a*(240+300*np.exp(-t*60)))*cae(t,24)+.7*rui(t,1200,5000)*np.exp(-t*130)+.25*barre(a*620*(1+.1*np.sin(70*t)))*cae(t,34),.42) # raquetazo
for r in(0,2): pon('estrella',suma(*[(i*.022,marimba(88+r+q,int(.22*SR))+.35*marimba(100+r+q,int(.22*SR))) for i,q in enumerate((0,4,7))]),.28)
for a in(1,1.08): t=T_(.2); pon('luna',(barre(a*(820-260*t/.2+60*np.sin(2*np.pi*38*t)),'cua')*.4+.7*rui(t,700,2600))*np.exp(-t*20)+.8*boing(.2,150*a,11,.4,16),.34) # rechinido de llanta
# --- armas
for a in(1,1.2,.86): t=T_(.06); pon('rafaga',suma((0,madera(780*a,85)),(0,rui(t,1500,9000)*np.exp(-t*95)*.8)),.3) # palomitas de maíz
for a in(0,1): t=T_(.16); pon('chile',(rui(t,350,2600)*(.7+.3*np.sin(2*np.pi*(38+a*7)*t))+.25*rui(t,4000,11000))*np.sin(np.pi*t/.16)**.6,.3)
for m in(45,48,50): pon('rockola',guitarra(m,int(.34*SR),dist=8)*np.linspace(1,.2,int(.34*SR)),.42) # guitarrazo
t=T_(.45); pon('cohete',barre(500+2300*(t/.45)**1.4)*.45*np.minimum(1,t/.03)*np.linspace(1,.1,len(t))+rui(t,900,7000)*.6*np.exp(-t*4),.38)
# --- brócoli
for a in(1,1.1): t=T_(.42); pon('lanza',barre(a*(1250-820*t/.42)*(1+.02*np.sin(2*np.pi*9*t)))*np.minimum(1,t/.03)*np.linspace(1,.25,len(t))+.15*rui(t,1000,5000)*np.exp(-t*20),.27) # fiuuu
pon('bota',boing(.16,300,16,.25,20),.3); t=T_(.3); pon('vacio',suma((0,barre(300-60*T_(.12)/.12,'cua')*cae(T_(.12),6)),(.14,barre(225-70*T_(.2)/.2,'cua')*cae(T_(.2),7))),.24)
def pedo(d,f): t=T_(d); w=f*(1-.35*t/d)*(1+.12*np.sin(2*np.pi*6*t)+.06*np.sin(2*np.pi*17*t)); p=np.cumsum(w)/SR%1; return fft_filtro(np.exp(-p*7)-.14+.05*_r(len(t)),110,1500)*np.minimum(1,t/.01)*np.linspace(1,.15,len(t))
def estallido(d,f,k=6): t=T_(d); return np.tanh(2.2*(barre(f*(.35+.9*np.exp(-t*16)))*np.exp(-t*k)+.8*fft_filtro(_r(len(t)),40,2600)*np.exp(-t*k*1.25)+.25*rui(t,2000,9000)*np.exp(-t*22)))
crujido=suma(*[(i*.021+R.uniform(0,.01),rui(T_(.03),1200,7000)*np.exp(-T_(.03)*110)*R.uniform(.4,1)) for i in range(9)])
for d,f in((.5,115),(.36,150)): pon('broco',suma((0,estallido(.6,120)),(.0,crujido*.8),(.16,pedo(d,f)*.75/np.abs(pedo(d,f)).max())),.72)
# --- golpes, bajas y explosiones
for a in(1,1.12,.9): pon('golpe',madera(330*a,75)+.35*madera(700*a,110),.2)
for a in(1,1.25,.85): t=T_(.14); pon('pop',barre(a*(300+900*(t/.14)**2))*cae(t,17)+.6*rui(t,900,6000)*np.exp(-t*90),.4)
def pato(f=1): return boca(.17,[(0,330*f),(.3,400*f),(1,290*f)],'aea',.12)
t=T_(.17); pon('risa_pop',np.tanh(3*pato()/np.abs(pato()).max()),.34) # cuac
t=T_(.2); pon('risa_pop',barre(1500-900*np.abs(np.sin(np.pi*t/.2*1.5)),'cua')*np.sin(np.pi*t/.2)**.6,.24) # chillido
pon('risa_pop',suma((0,boing(.4,170,6,.45,11))),.42); pon('risa_pop',boca(.34,[(0,300),(.25,480),(1,130)],'uaow'),.38); pon('risa_pop',boca(.26,[(0,520),(.5,760),(1,480)],'uiu'),.3); pon('risa_pop',pedo(.24,190),.36)
for a in(1,.88): pon('boom',estallido(.65,130*a,5.5),.68)
pon('bajo',estallido(.42,84,8),.6); t=T_(.3)
for a in(1,.9): pon('sello',np.tanh(2*(barre(a*(60+110*np.exp(-t*40)))*cae(t,13)+.7*rui(t,150,1800)*np.exp(-t*26))),.58)
for a in(1,.9): t=T_(.13); pon('disparo',barre(a*(520-330*t/.13),'tri')*cae(t,17)+.3*rui(t,800,3000)*np.exp(-t*70),.26)
# --- dolor
pon('dolor_dana',boca(.24,[(0,430),(.25,540),(1,340)],'aai'),.45); pon('dolor_dana',boca(.2,[(0,480),(.3,560),(1,400)],'uui'),.42)
t=T_(.16); pon('dolor_pug',suma((0,boca(.13,[(0,620),(.3,980),(1,560)],'aea',.15)),(.02,rui(T_(.06),500,3000)*.15)),.42); pon('dolor_pug',suma((0,boca(.1,[(0,600),(.4,900),(1,600)],'ae',.15)),(.12,boca(.13,[(0,640),(.3,840),(1,430)],'aeu',.15))),.4)
pon('dolor_gomini',mas(boca(.26,[(0,210),(.25,270),(1,140)],'uao'),.5*boing(.26,180,8,.4,18)),.48); pon('dolor_gomini',boca(.22,[(0,190),(.3,240),(1,150)],'aoi'),.46)
pon('dolor_copi',boca(.24,[(0,330),(.2,430),(1,230)],'oiu'),.45); pon('dolor_copi',boca(.26,[(0,280),(.3,390),(1,210)],'aua'),.45)
t=T_(.26); pon('dolor',barre(230-80*t/.26,'cua')*cae(t,7),.26)
# --- premios, menús y avisos
pon('toma',suma((0,madera(1500,120)*.8),(.03,rui(T_(.32),2500,12000)*np.exp(-T_(.32)*9)*.7),(.1,marimba(84,int(.25*SR))*.5),(.17,marimba(91,int(.3*SR))*.5)),.36) # lata que se abre
pon('vida',suma(*[(i*.075,limpia(m,int(.5*SR))) for i,m in enumerate((72,76,79,84))]),.45) # ukulele
t=T_(.3); pon('moneda',suma((0,(np.sin(2*np.pi*1568*T_(.09))+.4*np.sin(2*np.pi*4200*T_(.09)))*cae(T_(.09),26)),(.06,(np.sin(2*np.pi*2093*t)+.35*np.sin(2*np.pi*5600*t))*cae(t,13))),.24)
pon('sel',madera(1150,80),.26); pon('ok',acorde((67,71,74,79),.42),.42)
def claxon(d,fs): t=T_(d); return np.tanh(1.5*sum(barre(np.full(len(t),f),'sie') for f in fs))*np.minimum(1,t/.015)*np.minimum(1,(d-t)/.04).clip(0)
pon('alerta',suma((0,claxon(.16,(370,466))),(.22,claxon(.16,(370,466))),(.44,claxon(.42,(494,622)))),.32) # claxon de lowrider
pon('esp',suma((0,rui(T_(.2),700,6000)*np.sin(2*np.pi*9*T_(.2))**2*.5),(.12,acorde((52,59,64,68,71,76),.8,surf,.022))),.55) # rasgueo surf
pon('logro',suma((0,acorde((67,71,74),.3,metal,0)),(.16,acorde((67,71,74),.2,metal,0)),(.28,acorde((72,76,79,84),.55,metal,0)),(.28,remate()[:int(.6*SR)]*.3)),.42)
pon('muerte',suma(*[(i*.27,metal(m,int(.25*SR))) for i,m in enumerate((62,61,60))],(.81,metal(59,int(.75*SR))*(1+.35*np.sin(2*np.pi*6*T_(.75))[:int(.75*SR)]))),.46) # trombón triste
t=T_(.4); pon('carga',barre(130*2**(t/.4*2.6),'sie')*np.linspace(.2,1,len(t))*np.minimum(1,(.4-t)/.02),.28)
t=T_(1.); pon('rayo',np.tanh(2*(barre(240+640*np.exp(-t*5)+40*np.sin(2*np.pi*31*t),'sie')*.7+.5*rui(t,700,5000)))*np.minimum(1,t/.02)*np.linspace(1,.1,len(t)),.38)
t=T_(.6); pon('portal',(barre(180+330*t/.6+70*np.sin(2*np.pi*7*t))+.5*barre(360+660*t/.6+140*np.sin(2*np.pi*7*t+1)))*np.sin(np.pi*t/.6)**.7,.36)
t=T_(.55); f=48+75*np.minimum(1,t/.2)+30*np.sin(2*np.pi*2*t); p=np.cumsum(f)/SR%1; pon('motor',fft_filtro(np.exp(-p*5)-.2+.12*_r(len(t)),60,1500)*np.sin(np.pi*t/.55)**.5,.45)
pon('resorte',boing(.42,190,5,.5,13)+.3*boing(.42,570,8,.5,13),.5); t=T_(.07); pon('riel',(np.sin(2*np.pi*1900*t)+.6*np.sin(2*np.pi*3170*t))*np.exp(-t*70)+.5*rui(t,1500,6000)*np.exp(-t*120),.16)
t=T_(1.4); pon('ola',rui(t,120,3800)*np.sin(np.pi*(t/1.4)**.7)**1.5*(.8+.2*np.sin(2*np.pi*3*t)),.5)
if __name__=='__main__':
    sil=np.zeros(int(.06*SR)); marca=np.zeros(int(.2*SR)); marca[int(.1*SR):int(.1*SR)+30]=.9; tira=[marca]; pos=len(marca); mapa={}
    for k,l in S.items():
        for x in l:
            x=x.copy(); n=min(len(x),int(.012*SR)); x[-n:]*=np.linspace(1,0,n); mapa.setdefault(k,[]).append([round(pos/SR,4),round(len(x)/SR,3)]); tira+=[x,sil]; pos+=len(x)+len(sil)
    x=np.concatenate(tira); assert np.isfinite(x).all(); d=sys.argv[1]
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','96k',f'{d}/efectos.mp3'],input=(np.clip(x,-1,1)*32767).astype('<i2').tobytes(),check=True)
    json.dump(mapa,open(f'{d}/efectos.json','w'),separators=(',',':')); print(len(S),'efectos',sum(map(len,S.values())),'clips',round(pos/SR,1),'s'); print({k:[round(float(np.sqrt((x**2).mean())),3) for x in l] for k,l in S.items()})
