import sys; from banda import *
DOR=[0,2,3,5,7,9,10]; MEN=[0,2,3,5,7,8,10]; ARM=[0,2,3,5,7,8,11]; MIX=[0,2,4,5,7,9,10]
def baja(r,base): return base+((r-base)%12)
def n0(): # barrio: cumbia-rock
    s=Cancion(120,32,.08); A=['7.7..9.8.7..4...','4.5..7..5.4..2..','9.9..8.7.9..8...','8.6..8.6.9......','b..9..7.9..8.7..','7..4..5..7......','a.9.7..5.7.9....','8..8.9.8.6..4...']
    B=['9..9..7..9..7.5.','8..8..6..8..6.8.','b...9...7.8.9.7.','4...........4.6.','7..7..9..7..5.7.','8..8..a..8..6.8.','9...b...9.8.6.4.','8...8.9.8...4...']
    cA='Em Em G D Em Em A7 Bm'.split(); cB='C D Em Em C D G B7'.split(); cC='Em7 Em7 A7 A7 Em7 G A B7'.split(); C=cA+cA+cB+cC
    s.melodia('voz',voz,A,0,64,DOR,maxd=5); s.melodia('metal',metal,A,8,64,DOR,maxd=5); s.melodia('voz',voz,A,8,64,DOR,.7,maxd=5); s.melodia('metal2',metal,A,8,64,DOR,.8,mas=-2,maxd=5)
    s.melodia('metal',metal,B,16,64,MEN,maxd=7); s.melodia('voz',voz,B,16,76,MEN,.45,maxd=7)
    s.melodia('marimba',marimba,['7.b.e.b.9.b.e.b.','7.b.e.b.9.b.7...','a.c.e.c.a.c.e.c.','a.c.e.c.b...9...']*1,24,64,DOR); s.melodia('voz',voz,['7...9...b...9...','9...b...d...b...','a...c...e...c...','b...............'],28,64,DOR,.8)
    for b,c in enumerate(C):
        r,q=ac(c); R0=baja(r,28)
        for a,i,d in [(0,0,3),(4,7,2),(6,12,2),(8,0,3),(12,7,2),(14,5 if b%4==3 else 12,2)]:
            if 24<=b<26 and a>7: continue
            s.nota('bajo',bajo,R0+i,b,a,d*.95)
        for a in(2,6,10,14):
            for m in cerca(r,q,64): s.nota('organo',organo,m,b,a,1.4)
        if b>=8 and b<24:
            for a in(3,11):
                for m in cerca(r,q,71): s.nota('limpia',limpia,m,b,a,2)
        if b>=16 and b<24:
            for m in cerca(r,q,60): s.nota('colchon',colchon,m,b,0,16)
        if 28<=b: 
            for a in(0,3,6): 
                for m in cerca(r,q,67): s.nota('metal2',metal,m,b,a,1.6,.8)
    T=range(32); lleno=[b for b in T if b not in(24,25,31)]
    s.ritmo('bombo',bombo,'x...x...x...x.o.',lleno); s.ritmo('tarola',tarola,'....x.......x..o',[b for b in lleno if b%8!=7]); s.ritmo('tarola',tarola,'....x...x.x.xxxx',[7,15,23]); s.ritmo('tarola',tarola,'x.o.x.o.x.x.xxxx',[31])
    s.ritmo('guiro',lambda:guiro(1),'x...x...x...x...',T); s.ritmo('guiro',lambda:guiro(0),'..xo..xo..xo..xo',T,.8); s.ritmo('platillo',platillo,'..x...x...x...x.',lleno); s.ritmo('conga',lambda:conga(1),'...x..x....x..x.',T); s.ritmo('conga',lambda:conga(0),'x.......x.o.....',T); s.ritmo('campana',campana,'x...x...x...x...',range(16,24)); s.ritmo('remate',remate,'x...............',[0,8,16,24,28])
    return s,dict(voz=(1,.05,.16,.22),metal=(1.05,-.12,.22,.12),metal2=(.62,.35,.25,.1),marimba=(.9,.25,.3,.25),bajo=(1.35,0,.02,0),organo=(.52,-.35,.14,0),limpia=(.5,.5,.2,.1),colchon=(.4,0,.4,0),bombo=(1.7,0,.03,0),tarola=(1.25,.05,.16,0),guiro=(.42,.4,.08,0),platillo=(.4,-.4,.05,0),conga=(.7,-.3,.14,0),campana=(.32,.3,.1,0),remate=(.5,.1,.2,0)),dict(sala=.7),(C,[(0,A,64,DOR),(8,A,64,DOR),(16,B,64,MEN)])
def n6(): # carretera: surf-rock
    s=Cancion(152,40); A=['0.2.4.4.5.4.2...','3.5.7.7.8.7.5...','4.6.8.8.9.8.6.4.','5.4.3.5.4...2...','0.2.4.4.5.4.7...','a.9.7.7.8.7.5...','4.6.8.8.9.8.b...','a.7.5.7.7.......']
    B=['8...a...8...5...','7...5...7...a...','9.......7...4...','4.5.7.9.7...4...','8...6...8...a...','a...7...5...7...','8.......6.8.9.8.','8...............']
    cA='E A Bm A E A Bm A'.split(); cB='F#m A E E D A Bsus Bsus'.split(); cC='E E D D A A Bsus Bsus'.split(); C=cA+cA+cB+cC+cA
    G=['7.7.7.7.6.6.6.6.','4.4.4.4.6.6.7...','6.6.6.6.4.4.4.4.','3.3.3.3.4.4.6...','5.5.5.5.7.7.7.7.','9.9.9.9.7.7.5.5.','8.8.8.8.8.8.8.8.','b...............']
    s.melodia('surf',surf,A,0,64,MIX); s.melodia('surf',surf,A,8,64,MIX); s.melodia('metal',metal,A,8,64,MIX,.7,mas=2,maxd=4)
    s.melodia('metal',metal,B,16,64,MIX,maxd=8); s.melodia('surf',surf,B,16,64,MIX,.8,maxd=8,trem=20); s.melodia('surf',surf,G,24,52,MIX); s.melodia('surf',surf,A,32,64,MIX); s.melodia('organo2',organo,A,32,76,MIX,.8)
    for b,c in enumerate(C):
        r,q=ac(c); r0=baja(r,28)
        for a in range(0,16,2): s.nota('bajo',bajo,r0+[0,0,7,0,12,0,7,5 if b%4==3 else 7][a//2],b,a,1.8)
        if not 24<=b<28:
            for a in(4,12):
                for m in cerca(r,q,62): s.nota('limpia',limpia,m,b,a,3)
            for a in(6,14):
                for m in cerca(r,q,67): s.nota('organo',organo,m,b,a,1.5)
        if 16<=b<24 or b>=32: s.nota('guit',guitarra,baja(r,40),b,0,7.6,dist=6); s.nota('guit',guitarra,baja(r,40),b,8,7.6,dist=6)
    T=range(40); s.ritmo('bombo',bombo,'x.....x.x.......',[b for b in T if not 24<=b<28]); s.ritmo('tom',lambda:tom(110),'x..x..x.x..x..x.',range(24,28)); s.ritmo('tom',lambda:tom(165),'..x..x..........',range(24,28)); s.ritmo('tarola',tarola,'....x.x.....x...',[b for b in T if not 24<=b<28 and b%8!=7]); s.ritmo('tarola',tarola,'x.x.x.x.xxxxxxxx',[7,15,23,31,39])
    s.ritmo('platillo',platillo,'x.x.x.x.x.x.x.x.',T); s.ritmo('platillo',lambda:platillo(1),'..............x.',T); s.ritmo('palmas',palmas,'....x.......x...',list(range(16,24))+list(range(32,40))); s.ritmo('remate',remate,'x...............',[0,8,16,20,24,32,36])
    return s,dict(surf=(1.25,.08,.38,.16),metal=(.8,-.2,.25,.1),organo=(.45,-.4,.15,0),organo2=(.45,.3,.25,.1),bajo=(1.3,0,.02,0),limpia=(.55,.45,.22,0),guit=(.6,-.5,.12,0),bombo=(1.55,0,.03,0),tom=(1.2,0,.2,0),tarola=(1.2,0,.2,0),platillo=(.42,.35,.05,0),palmas=(.5,-.2,.2,0),remate=(.5,-.1,.2,0)),dict(sala=1.),(C,[(0,A,64,MIX),(16,B,64,MIX)])
def jefe(): # jefe: metal
    s=Cancion(160,40); A=['7.6.7.4.7.6.7.9.','7.6.7.4.2.4.7...','9.7.9.5.7.5.7.9.','8.9.b..8.6.4.6..']; A=A+['7.6.7.4.7.6.7.9.','b.9.7.9.b.9.7...','c.b.9.7.9.7.5.7.','8.6.8.b.8.......']
    B=['a.......9.a.7...','b.......9...7...','9.......7...5...','8...6...4...6...','a...9.a.....7...','b...9...7.8.9...','c.......9...b...','b.......8.9.8.6.']
    cA='Dm Dm Bb A'.split()*2; cB='Gm Dm Bb A Gm Dm Bb A'.split(); cC='Dm Dm Dm Dm Bb C Dm A'.split(); C=cA+cA+cB+cC+cA
    s.melodia('voz',voz,A,0,62,ARM,tipo='sierra',maxd=4); s.melodia('voz',voz,A,8,62,ARM,tipo='sierra',maxd=4); s.melodia('metal',metal,A,8,62,ARM,.8,maxd=4); s.melodia('metal',metal,B,16,62,ARM,maxd=8); s.melodia('voz',voz,B,16,74,ARM,.4,tipo='sierra',maxd=8)
    s.melodia('voz',voz,A,32,74,ARM,.8,tipo='sierra',maxd=4); s.melodia('metal',metal,A,32,62,ARM,maxd=4); s.melodia('metal',metal,['5...7...9.......','6...8...a.......','7...9...b.......','8...............'],28,62,MEN,maxd=14)
    for b,c in enumerate(C):
        r,q=ac(c); g=baja(r,38)-(12 if r==9 or r==10 else 0); g=g if g>=33 else g+12
        for lado,k in(('gI',0),('gD',1)):
            if 24<=b<28:
                for a,i in [(0,0),(2,0),(3,0),(6,3),(8,0),(10,0),(11,0),(13,1 if b%2 else 5),(14,0)]: s.nota(lado,guitarra,38+i,b,a,1.4 if i==0 else 2,palm=i==0,dist=9+k)
            elif 16<=b<24:
                for a in(0,8): s.nota(lado,guitarra,g,b,a,7.5,dist=9+k)
            else:
                for a in range(16):
                    if a%4!=1: s.nota(lado,guitarra,g,b,a,.95 if a%8 else 1.8,1.15 if a%8==0 else .85,palm=bool(a%8),dist=9+k)
        for a in range(0,16,1 if b<16 or b>=32 else 2):
            if b<16 or b>=32:
                if a%4==1: continue
            s.nota('bajo',bajo,(g if g<40 else g-12),b,a,.95 if b<16 or b>=32 else 1.8,duro=.6)
        if 16<=b<24 or b>=28:
            for m in cerca(r,q,62): s.nota('colchon',colchon,m,b,0,16)
    s.ritmo('bombo',bombo,'x.xxx.xxx.xxx.xx',[b for b in range(40) if b<16 or b>=32]); s.ritmo('bombo',bombo,'x.....x.x.x.....',range(16,24)); s.ritmo('bombo',bombo,'x.xx..x.x.xx.x..',range(24,28)); s.ritmo('bombo',bombo,'x...x...x...x...',range(28,32))
    s.ritmo('tarola',tarola,'....x.......x...',[b for b in range(40) if b%8!=7 and not 28<=b<32]); s.ritmo('tarola',tarola,'....x...x.x.xxxx',[7,15,23,39]); s.ritmo('tarola',tarola,'x...x...x...x...',[28,29]); s.ritmo('tarola',tarola,'x.x.x.x.x.x.x.x.',[30]); s.ritmo('tarola',tarola,'xxxxxxxxxxxxxxxx',[31])
    s.ritmo('platillo',platillo,'x.x.x.x.x.x.x.x.',[b for b in range(40) if not 16<=b<24]); s.ritmo('platillo',lambda:platillo(1),'x...x...x...x...',range(16,24)); s.ritmo('remate',remate,'x...............',[0,4,8,12,16,20,24,28,32,36]); s.ritmo('tom',lambda:tom(120),'........x.x.....',[7,15,23,39]); 
    return s,dict(voz=(.95,.05,.2,.2),metal=(.95,-.08,.28,.1),gI=(.72,-.85,.06,0),gD=(.72,.85,.06,0),bajo=(1.25,0,0,0),colchon=(.42,0,.35,0),bombo=(1.55,0,.02,0),tarola=(1.4,0,.18,0),platillo=(.36,.35,.04,0),remate=(.6,-.1,.2,0),tom=(1.1,.2,.2,0)),dict(sala=.8,ducha=.15),(C,[(0,A,62,ARM),(16,B,62,ARM)])
MAY=[0,2,4,5,7,9,11]; FRI=[0,1,3,5,7,8,10]
INT={'R':0,'5':7,'8':12,'3':4,'4':5,'6':9,'7':10}
def arma(bpm,raiz,eA,A,cA,eB,B,cB,cC,riff,b,cfg,mx,swing=0.,forma='A2BCA'):
    """Forma: A (tema) · A con más banda · B (estribillo) · C (baja y sube) · A final"""
    s=Cancion(bpm,40,swing); cA,cB,cC=cA.split(),cB.split(),cC.split(); C=cA+cA+cB+cC+cA; mel=[(0,A,raiz,eA),(16,B,raiz,eB)]; L=b['lead']; L2=b['lead2']; K=b.get('k',{}); K2=b.get('k2',{}); md=b.get('md',5)
    s.melodia('lead',L,A,0,raiz,eA,maxd=md,**K); s.melodia('lead',L,A,8,raiz,eA,maxd=md,**K); s.melodia('lead2',L2,A,8,raiz+b.get('o2',0),eA,.8,maxd=md,**K2)
    s.melodia('lead2',L2,B,16,raiz,eB,1.15,maxd=8,**K2); s.melodia('lead',L,B,16,raiz+12,eB,.4,maxd=8,**K)
    s.melodia('riff',b.get('ri',marimba),riff*2,24,b.get('rr',raiz),eA); s.melodia('lead',L,A,32,raiz,eA,maxd=md,**K); s.melodia('lead2',L2,A,32,raiz+b.get('o2',0),eA,.9,maxd=md,**K2)
    for i,c in enumerate(C):
        r,q=ac(c); men=q[1]==3; r0=baja(r,28); calma=24<=i<28; ps=b['bajo']; p=ps[i%len(ps)]
        for a,x in enumerate(p):
            if x=='.' or calma and a>=8 and b.get('hueco',1): continue
            z=next((k for k in range(a+1,16) if p[k]!='.'),16); v=INT[x]-(1 if x=='3' and men else 0); s.nota('bajo',bajo,r0+v,i,a,min(z-a,6)*.92)
        for pista,ins,pat,centro,dur,sec,*kw in b['comp']:
            se='A2BCC A'[0]; sec_=['A','2','B','C','F'][i//8]
            if sec_ not in sec: continue
            if ins is guitarra:
                for a,x in enumerate(pat):
                    if x!='.': s.nota(pista,guitarra,baja(r,33 if centro<40 else 40),i,a,dur if x!='p' else 1,1.,palm=x=='p',dist=7)
                continue
            for a,x in enumerate(pat):
                if x=='.': continue
                if x in '0123': s.nota(pista,ins,sorted(cerca(r,q[:3],centro))[int(x)%3]+12*(x=='3'),i,a,dur)
                else:
                    for m in cerca(r,q,centro): s.nota(pista,ins,m,i,a,dur)
    G=dict(bombo=bombo,tarola=tarola,platillo=platillo,abierto=lambda:platillo(1),conga=lambda:conga(1),congab=lambda:conga(0),guiro=lambda:guiro(1),guiroc=lambda:guiro(0),campana=campana,palmas=palmas,tom=lambda:tom(115),tomb=lambda:tom(160))
    for k,(pat,sec) in b['bat'].items():
        gl=k.rstrip('0123456789'); com=[i for i in range(40) if ['A','2','B','C','F'][i//8] in sec and not(gl in('tarola','palmas') and i%8==7) and not(gl=='bombo' and 24<=i<26)]
        s.ritmo(gl,G[gl],pat,com)
    s.ritmo('tarola',tarola,b.get('fill','....x...x.x.xxxx'),[7,15,23,31,39]); s.ritmo('tom',lambda:tom(130),'......x..x......',[7,15,23,31,39]); s.ritmo('remate',remate,'x...............',[0,8,16,24,28,32])
    base=dict(lead=(1.05,.06,.2,.2),lead2=(1,-.12,.26,.12),riff=(.85,.2,.3,.25),bajo=(1.3,0,.02,0),bombo=(1.6,0,.03,0),tarola=(1.2,.04,.18,0),platillo=(.38,-.35,.05,0),abierto=(.38,-.3,.05,0),conga=(.62,-.3,.14,0),congab=(.62,-.2,.14,0),guiro=(.4,.4,.08,0),guiroc=(.34,.4,.08,0),campana=(.3,.3,.1,0),palmas=(.5,-.15,.2,0),tom=(.9,.2,.2,0),tomb=(.9,-.2,.2,0),remate=(.5,.1,.2,0)); base.update(cfg)
    return s,base,mx,(C,mel)
T='A2BCF'; N_='A2BF'
def titulo(): return arma(100,69-12,DOR,['7..5..4.7..8..9.','9..8..5.8...7...','8..6..4.8..9..8.','7...4.5.4.......','7..5..4.7..8..9.','a..9..8.7...5...','8..6..8.b..a..8.','7...........4.5.'],'Am D Em Am Am D Em Am',DOR,
    ['9...9.a.b...9...','8...8.9.a...8...','a..9..7.5...7...','7...4...2...4...','b...b.c.b...9...','a...a.b.d...a...','b...8...6...8...','7...............'],'C G D Am C G Em Am','Am7 Am7 D D Am7 Am7 D Em',['7.b.9.b.7.b.9.b.','7.b.9.b.e.b.9.b.','a.c.a.7.a.c.a.7.','a.c.a.7.b...8...'],
    dict(lead=surf,lead2=metal,o2=0,md=6,bajo=['R..5..8.R..5..8.','R..5..8.R..3.5..'],comp=[('org',organo,'..x...x...x...x.',64,1.4,T),('lim',limpia,'...x...x...x...x',69,1.2,'2BF'),('col',colchon,'x...............',62,16,'BC')],
    bat=dict(bombo=('x...x...x...x...',N_),bombo2=('x.......x.......','C'),tarola=('....x.......x...',N_),platillo=('..x...x...x...x.',T),guiro=('x...x...x...x...',T),guiroc=('..xo..xo..xo..xo',T),conga=('...x..x....x..x.',T),congab=('x.......x.o.....',T),campana=('x...x...x...x...','BF'))),dict(org=(.5,-.4,.15,0),lim=(.4,.5,.2,.1),col=(.35,0,.4,0)),dict(sala=.8),.1)
def n1(): return arma(138,53+0,MIX,['7..9..b..9.7.9..','4..7..9..7..4...','8..b..8..6..8...','8.9.8.6.4.......','a..9.a..c..a..9.','7..9..a....9....','8..9..8..6..5.4.','7...4...7.......'],'F F Cm Cm Bb Bb Cm F',MAY,
    ['a...a...c...a...','b...b...8...b...','9...b...9...6...','c.......9...7...','a...8...a...c...','b...8...6...8...','7...9...b...9...','7...............'],'Bb C Am Dm Gm C F F','F F Bb Bb F F Bb C',['7.9.b.9.7.9.b.9.','7.9.b.e.b.9.7...','a.c.e.c.a.c.e.c.','a.c.e.c.b...9...'],
    dict(lead=metal,lead2=organo,o2=12,bajo=['R...5...8...5...','R...3...5...6.5.'],comp=[('lim',limpia,'..x...x...x...x.',67,1.1,T),('org',organo,'..x...x...x...x.',62,1,'2BF')],
    bat=dict(bombo=('x...x...x...x...',N_),tarola=('....x.......x...',N_),platillo=('x.x.x.x.x.x.x.x.',T),abierto=('..x...x...x...x.',N_),palmas=('....x.......x...','CF'),tomb=('x..x..x.....x...','C'),campana=('x.x.x.x.x.x.x.x.','B'))),dict(lim=(.75,.45,.18,0),org=(.5,-.45,.16,0),lead2=(.75,-.2,.25,.1)),dict(sala=.8),.04)
def n2(): return arma(112,62,MIX,['4..4.5.7....4.2.','4..4.5.7..9.....','8..8.6.4....6.8.','7..5.3.5....3...','4..4.5.7....4.2.','4..4.5.7..9.b...','8..8.6.8..b..8..','7..5.7.a....7...'],'D D C G D D C G',MAY,
    ['8...8.9.b...8...','8...6...4...6...','7.......9...b...','a...9.a.....8...','8...8.9.b...a...','b...8...6...8...','7...9...7...4...','7...............'],'Em A D G Em A D D','D7 D7 G G D7 D7 C A',['0..0.0.2.0..4.2.','0..0.0.2.0..7.4.','3..3.3.5.3..7.5.','3..3.3.5.4...6..'],
    dict(lead=voz,lead2=metal,ri=voz,rr=50,bajo=['R..R..8.R.7.5.8.','R..R..8.R.R.7.8.'],comp=[('lim',limpia,'x..x..x..x.x..x.',64,.8,T),('org',organo,'....x.......x...',62,2,'2BF'),('mar',marimba,'0.1.2.1.0.1.2.1.',76,1,'BF')],
    bat=dict(bombo=('x...x...x...x.x.',N_),bombo2=('x.........x.....','C'),tarola=('....x..o....x..o',N_),platillo=('x.xxx.xxx.xxx.xx',T),campana=('x..x..x...x.x...',T),palmas=('....x.......x...','BF'),tomb=('..........x..x..','2C'))),dict(lim=(.65,.45,.12,0),org=(.4,-.4,.15,0),mar=(.55,.3,.2,.15),campana=(.36,-.3,.15,.1)),dict(sala=.7),.06)
def n3(): return arma(100,55,MIX,['4.7..9..7..4.5..','5.7..a...9..7...','8.8..6..8..9.b..','a...9..7........','4.7..9..b..9.7..','5.7..a..c...a...','8.6..8..b..a.8..','7...............'],'G C Dm C G C Dm G',MAY,
    ['c...c.b.9...7...','a...a.9.7...5...','9.......b...9...','8.......6...4...','9...9.a.c...9...','a...c...a...7...','8...b...a.8.6...','7...............'],'Em C G D Em C D G','G G C C G G C D',['7.9.b.9.e.b.9.b.','7.9.b.9.e...b...','a.c.e.c.a.c.e.c.','a.c.e.c.b...9...'],
    dict(lead=marimba,lead2=metal,o2=0,md=6,ri=surf,bajo=['R.....5.8..5.3..','R.....R.5..3.5..'],comp=[('lim',limpia,'....x.......x...',67,1.6,T),('org',organo,'..xx..xx..xx..xx',64,.8,T),('col',colchon,'x...............',62,16,'BC')],
    bat=dict(bombo=('........x.......',N_),bombo2=('x...x...x...x...','F'),tarola=('........x.......',N_),platillo=('x.xox.xox.xox.xo',T),conga=('...x..x....x..xx',T),congab=('x.......x.......',T),campana=('......x.......x.','2F'),guiroc=('..x...x...x...x.',T))),dict(lead=(1.15,.08,.28,.3),lim=(.75,.4,.25,.2),org=(.42,-.4,.15,0),col=(.35,0,.4,0)),dict(sala=1.),.1)
def n4(): return arma(118,60,ARM,['4...4.7...4.2...','4...4.7..9..7...','5..7..9...7.5...','6..8..b...9.8...','4...4.7...4.2...','7...9...b...9...','c...9...7...5...','8...6...8.......'],'Cm Cm Ab G Cm Cm Ab G',MEN,
    ['9.......7...5...','8.......6...8...','9...b...9...7...','4...........7...','9...c...9...7...','a...8...a...d...','b.......8...4...','b...............'],'Ab Bb Cm Cm Ab Bb G G','Cm Cm Cm Cm Ab Ab G G',['0.0.7.0.0.4.0.2.','0.0.7.0.0.9.7.4.','0.0.7.0.0.4.0.2.','0.0.7.0.6.4.6.8.'],
    dict(lead=voz,lead2=metal,k=dict(tipo='sierra'),ri=voz,rr=48,bajo=['R.RRR.RRR.RRR.R8','R.RRR.RRR.RRR.75'],comp=[('gui',guitarra,'x..pp.x.p..pp.x.',36,2.4,'A2F'),('gui',guitarra,'x.......x.......',36,7.4,'B'),('col',colchon,'x...............',60,16,'BC')],
    bat=dict(bombo=('x..xx..xx..xx.x.',N_),bombo2=('x...x...x...x...','C'),tarola=('....x.......x...',N_),platillo=('x.x.x.x.x.x.x.x.',T),campana=('....x.......x.x.','A2F'),tomb=('..x..x....x..x..','C'),palmas=('....x.......x...','BF'))),dict(gui=(.75,-.35,.1,0),col=(.4,0,.35,0)),dict(sala=.8,ducha=.3))
def n5(): return arma(134,57,MIX,['4..7..9.b...9.7.','8..6..4.6...8...','9..7..5.7..9.b..','a...9..7.5..7...','b..9..7.9...b...','b..8..6.8...b...','c..9..7.9...c...','a...9...8...7...'],'A Em F#m D A Em F#m D',MAY,
    ['a...a.9.a...c...','b.......8...6...','c...9...7...9...','b...........9...','a...c...e...c...','d...b...8...b...','9...b...9...7...','7...............'],'D E F#m A D E A A','D D E E F#m F#m D E',['7.a.c.a.7.a.c.a.','7.a.c.a.e.c.a.7.','8.b.d.b.8.b.d.b.','8.b.d.b.8.b.f.b.'],
    dict(lead=voz,lead2=voz,o2=12,k=dict(tipo='sierra'),k2=dict(tipo='cuadro'),ri=limpia,rr=57,bajo=['..R...R...R...R.','..R...R...R...8.'],comp=[('col',colchon,'x..x..x...x..x..',64,2,'A2F'),('col',colchon,'x...............',64,16,'BC'),('arp',limpia,'012301230123012.',76,1,'2BF')],
    bat=dict(bombo=('x...x...x...x...','A2BCF'),tarola=('....x.......x...','2BF'),palmas=('....x.......x...',T),platillo=('x.x.x.x.x.x.x.x.',N_),abierto=('..x...x...x...x.',N_))),dict(col=(.65,0,.3,0),arp=(.5,.4,.25,.3),lead2=(.8,-.15,.28,.2),riff=(.8,.2,.3,.3)),dict(sala=1.1,ducha=.45))
def n7(): return arma(108,57,ARM,['0...0.2.4...2...','0...0.2.7...4...','3...5...7.5.3...','4...6.8.9.8.6.4.','7...7.9.b...9...','7...7.9.b...7...','a...c...a...7...','8...6...4.......'],'Am Am Dm E Am Am Dm E',MEN,
    ['5...7...9...7...','6...8...a...8...','9.......b...9...','7.......4.......','c...b...a...9...','d...b...a...8...','b.......8...4...','b...............'],'F G Am Am F G E E','Am Am Dm Dm Am Am E E',['0..0..0.0..0..2.','0..0..0.4...2...','3..3..3.3..3..5.','3..3..3.7...5...'],
    dict(lead=metal,lead2=metal,o2=-12,md=6,ri=metal,rr=45,bajo=['R...R...R.5.8.5.','R...R...R...5.3.'],comp=[('gui',guitarra,'x...x...x...x.x.',36,3,'2BF'),('org',organo,'..x...x...x...x.',64,1.2,T),('col',colchon,'x...............',57,16,'BC')],
    bat=dict(bombo=('x...x...x...x.x.',N_),tarola=('....x.......x...',N_),tom=('x..x..x.x..x..x.',T),tomb=('..x..x......x...',T),platillo=('x...x...x...x...',N_),campana=('x.xx.x.xx.xx.x.x','2BF'),conga=('..x..x....x..xx.',N_))),dict(lead2=(.95,-.2,.24,0),gui=(.6,.4,.1,0),org=(.35,-.45,.15,0),col=(.4,0,.35,0),tom=(1.2,.2,.2,0)),dict(sala=1.1))
def n8(): return arma(100,62,ARM,['7...4.....9...7.','9...7.....5...4.','7...5...3.....5.','8...6...4.....6.','7...9.....b...9.','c...9.....7...5.','a...7.....5...7.','8...........6...'],'Dm Bb Gm A Dm Bb Gm A',MEN,
    ['9.......b.......','8.......d...8...','a.......c...a...','b.......9.......','9.......c.......','d.......b...8...','b.......8.......','b...............'],'F C Gm Dm Bb C A A','Dm Dm Bb Bb Gm Gm A A',['0.4.7.4.9.4.7.4.','0.4.7.4.b.9.7.4.','0.5.7.5.9.5.7.5.','0.5.7.5.c.9.7.5.'],
    dict(lead=voz,lead2=colchon,o2=12,md=6,ri=limpia,rr=62,hueco=0,bajo=['R.R.R.R.R.R.R.R.','R.R.R.R.R.R.8.R.'],comp=[('arp',limpia,'0123012301230123',74,1,T),('col',colchon,'x...............',60,16,T)],
    bat=dict(bombo=('x...x...x...x...',N_),tarola=('....x.......x...',N_),platillo=('x.x.x.x.x.x.x.x.',N_),abierto=('..x...x...x...x.','BF'),tomb=('..............x.','2B')),fill='....x.......x.xx'),dict(arp=(.6,.35,.3,.35),col=(.6,0,.45,0),lead=(1,.05,.35,.4),lead2=(.6,-.1,.45,.2)),dict(sala=1.5,ducha=.4))
def n9(): return arma(160,55,MIX,['4.4.7.9.7.4.2.4.','4.4.7.9.b...9.7.','5.5.7.a...9.7.5.','6.8.9.8.6.4.6.8.','b.b.9.7.9.7.4.7.','9.9.b.9.7.4.7.9.','a.a.c.a.9.a.7.5.','8.6.4.6.8...b...'],'G G C Dm G G C Dm',MAY,
    ['c...9...7...9...','a...7...5...7...','9...b...9...7...','8.......6...8...','c...c.b.9...c...','e...c...a...c...','d...b...8...b...','8...............'],'Em C G D Em C D D','G G F F C C D D',['7.7.b.7.9.7.b.7.','7.7.b.7.e.b.9.7.','6.6.a.6.8.6.a.6.','6.6.a.6.d.a.8.6.'],
    dict(lead=metal,lead2=surf,o2=0,ri=surf,rr=55,bajo=['R.3.5.6.8.6.5.3.','R.3.5.6.8.6.5.5.'],comp=[('lim',limpia,'..x...x...x...x.',67,.9,'A2CF'),('gui',guitarra,'x.x.x.x.x.x.x.x.',40,1.7,'B'),('org',organo,'..x...x...x...x.',64,.9,'2F')],
    bat=dict(bombo=('x.....x.x.....x.',N_),bombo2=('x...x...x...x...','C'),tarola=('....x.......x...',N_),platillo=('x.x.x.x.x.x.x.x.',T),abierto=('..x...x...x...x.','2F'),tomb=('x.xx.x.xx.xx.x.x','C'))),dict(lim=(.8,.45,.16,0),gui=(.75,-.4,.1,0),org=(.42,-.4,.15,0)),dict(sala=.75))
def fin(): return arma(112,60,MAY,['4..7..9.7...4...','5..7..a..9.7....','8..6..8.a...8...','7...9...7.......','b..9..7.9...b...','c..a..7.a...c...','d..b..8.b...d...','e...............'],'C F G C C F G C',MAY,
    ['c...b...9...7...','a...9...7...5...','9.......b.......','8.......6...8...','9...c...b...9...','a...c...e...c...','d...b...8...b...','d...............'],'Am F C G Am F G G','C C F F C C F G',['7.9.b.9.7.9.b.e.','7.9.b.9.7.9.b.e.','a.c.e.c.a.c.e.c.','a.c.e.c.b...9...'],
    dict(lead=metal,lead2=metal,o2=0,md=6,bajo=['R..5..8.R..5..8.','R..5..8.R..3.5..'],comp=[('mar',marimba,'0.12.1.20.12.1.2',72,1.3,T),('org',organo,'..x...x...x...x.',64,1.3,T),('col',colchon,'x...............',62,16,'BC')],
    bat=dict(bombo=('x...x...x...x...',N_),tarola=('....x.......x...','2BF'),platillo=('..x...x...x...x.',T),conga=('...x..x....x..x.',T),congab=('x.......x.o.....',T),guiro=('x...x...x...x...',T),guiroc=('..xo..xo..xo..xo',T),campana=('x...x...x...x...','BF'),palmas=('....x.......x...','CF'))),dict(mar=(.6,.35,.22,.1),org=(.45,-.4,.15,0),col=(.38,0,.4,0),lead2=(.6,-.3,.25,.1)),dict(sala=.9),.08)
def furia(): # jefe berserker: metal al límite
    s=Cancion(188,48); A=['7.7.6.7.9.7.6.4.','9.9.8.9.b...9.8.','7.6.4.6.7.9.b...','b...d...9..8.6..','b.b.9.b.c.b.9.7.','c.c.9.c.b.9.7.5.','b.9.8.9.7.6.7.9.','8.6.4.6.8.b.d...']; B=['7.......9...7...','8.......a...8...','b.......9...7...','8.......c...a...','a...c...a...7...','9...c...9...7...','b.......b...b...','b...............']
    cA='Dm Bb Dm A Dm Bb Dm A'.split(); cB='Dm Eb Dm Eb Gm Bb A A'.split(); cC='Dm Dm Eb Eb Dm Dm Eb A'.split(); C=cA+cA+cB+cC+cA+cB
    for b0,o,v in((0,0,1),(8,0,1),(32,12,.8)): s.melodia('voz',voz,A,b0,62+o,ARM,v,tipo='sierra',maxd=4)
    for b0 in(8,32): s.melodia('metal',metal,A,b0,62,ARM,maxd=4)
    for b0 in(16,40): s.melodia('metal',metal,B,b0,62,FRI,1.1,maxd=8); s.melodia('metal',metal,B,b0,50,FRI,.9,maxd=8); s.melodia('voz',voz,B,b0,74,FRI,.5,tipo='sierra',maxd=8)
    s.melodia('voz',voz,['7.8.7.6.7.8.7.6.','7.8.a.8.7.6.4...','8.9.8.7.8.9.8.7.','8.9.b.9.8.7.8...']*2,24,62,FRI,.8,tipo='sierra')
    for b,c in enumerate(C):
        r,q=ac(c); g=baja(r,33); rap=b<16 or 32<=b<40; est=16<=b<24 or b>=40
        for lado,k in(('gI',0),('gD',1)):
            if est:
                for a in range(0,16,4): s.nota(lado,guitarra,g,b,a,3.7,dist=11+k)
            elif 24<=b<32:
                for a,i in [(0,0),(1,0),(3,1),(4,0),(6,6),(8,0),(9,0),(11,1),(12,3),(14,1)]: s.nota(lado,guitarra,g+i,b,a,1.2 if i==0 else 1.7,palm=i==0,dist=11+k)
            else:
                for a in range(16): s.nota(lado,guitarra,g,b,a,1.7 if a%8==0 else .9,1.15 if a%8==0 else .85,palm=bool(a%8),dist=11+k)
        for a in range(0,16,2): s.nota('bajo',bajo,g if g<40 else g-12,b,a,1.8,duro=.6)
        if est:
            for m in cerca(r,q,62): s.nota('colchon',colchon,m,b,0,16)
    R_=[b for b in range(48) if b<16 or 32<=b<40]; E_=[b for b in range(48) if 16<=b<24 or b>=40]
    s.ritmo('bombo',bombo,'xxxxxxxxxxxxxxxx',R_,.8); s.ritmo('bombo',bombo,'x.xxx.x.x.xxx.x.',E_); s.ritmo('bombo',bombo,'xx.xx.x.xx.xx.x.',range(24,32)); s.ritmo('tarola',tarola,'..x...x...x...x.',[b for b in R_ if b%8!=7]); s.ritmo('tarola',tarola,'....x.......x...',[b for b in list(E_)+list(range(24,32)) if b%8!=7]); s.ritmo('tarola',tarola,'x.x.x.xxxxxxxxxx',[7,15,23,31,39,47]); s.ritmo('tom',lambda:tom(110),'x..x..x.........',[7,15,23,31,39,47])
    s.ritmo('platillo',platillo,'x.x.x.x.x.x.x.x.',range(48)); s.ritmo('platillo',lambda:platillo(1),'x...x...x...x...',E_); s.ritmo('remate',remate,'x.......x.......',E_,.7); s.ritmo('remate',remate,'x...............',[0,2,4,6,8,10,12,14,24,28,32,34,36,38])
    return s,dict(voz=(.95,.05,.2,.15),metal=(1,-.08,.28,.06),gI=(.8,-.85,.06,0),gD=(.8,.85,.06,0),bajo=(1.2,0,0,0),colchon=(.42,0,.35,0),bombo=(1.4,0,.02,0),tarola=(1.4,0,.16,0),platillo=(.34,.35,.04,0),remate=(.6,-.1,.2,0),tom=(1.1,.2,.2,0)),dict(sala=.8,ducha=.1,volumen=-14.3),(C,[(0,A,62,ARM),(16,B,62,FRI)])
def victoria(): # fanfarria corta: suena una vez al vencer al jefe
    s=Cancion(150,5); V=['4.4.5.4.7...9...','a.a.9.8.7...8.9.','b...8.a.9_......']; s.melodia('metal',metal,V,0,72,MAY,maxd=6); s.melodia('metal2',metal,['2.2.3.2.4...7...','7.7.7.6.5...6.7.','8...6.8.7_......'],0,72,MAY,.8,maxd=6)
    for b,q0,c,d in [(0,0,'C',6),(0,8,'C',6),(1,0,'F',6),(1,8,'F',3),(1,12,'G',3),(2,0,'G',6),(2,8,'C',1.5)]:
        r,q=ac(c); s.nota('bajo',bajo,baja(r,31),b,q0,d); [s.nota('organo',organo,m,b,q0,d) for m in cerca(r,q,64)]
    for i,g in enumerate([7,9,11,14,16,18,21]): s.nota('marimba',marimba,60+MAY[g%7]+12*(g//7),2,9+i*.5,3)
    for q0 in(13,14.5): 
        for m,p,ins in((48,'bajo',bajo),(76,'metal2',metal),(84,'metal',metal)): s.nota(p,ins,m,2,q0,1.2 if q0<14 else 7,1.1)
    s.ritmo('bombo',bombo,'x.....x.x...x...',[0,1]); s.ritmo('tarola',tarola,'x.x.x.x.x...x.x.',[0]); s.ritmo('tarola',tarola,'x.x.x.x.x.x.xxxx',[1]); s.ritmo('bombo',bombo,'x.......x.......',[2]); s.ritmo('remate',remate,'x...............',[0,2]); s.pon('remate',remate(),s.t(2,14.5)); s.pon('tarola',tarola(),s.t(2,13)); s.pon('tarola',tarola(),s.t(2,14.5)); s.pon('bombo',bombo(),s.t(2,14.5))
    return s,dict(metal=(1.15,-.1,.25,.05),metal2=(.8,.25,.25,.05),organo=(.5,-.3,.15,0),marimba=(.8,.3,.3,.1),bajo=(1.2,0,.02,0),bombo=(1.4,0,.03,0),tarola=(.95,.05,.2,0),remate=(.6,.1,.2,0)),dict(sala=.8,volumen=-12.5),(['C','F','G'],[(0,V,72,MAY)])
def revisa(n,inf): # notas de tiempo fuerte que chocan con su acorde
    C,ms=inf; mal=[]; tot=0
    for b0,bars,raiz,esc in ms:
        for i,l in enumerate(bars):
            r,q=ac(C[b0+i]); tonos={(r+x)%12 for x in q}
            for p in(0,8):
                if l[p] in '._': continue
                tot+=1; g='0123456789abcdefgh'.index(l[p]); m=(raiz+esc[g%7])%12
                if m not in tonos: ch=min(min((m-x)%12,(x-m)%12) for x in tonos); mal.append(f'{b0+i+1}.{p//4+1}:{ch}')
    print(n,'tiempos fuertes',tot,'fuera del acorde',mal)
if __name__=='__main__':
    for k in sys.argv[2:]:
        s,cfg,mx,inf=globals()[k](); revisa(k,inf); L=s.mezcla(cfg,**mx); print(k,'seg',round(s.n/SR,2),'pico',round(float(np.abs(L).max()),2)); guarda(L,f'{sys.argv[1]}/{k}.mp3',80)
