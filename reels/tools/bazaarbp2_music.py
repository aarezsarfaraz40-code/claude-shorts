# Original energetic synth track for the BazaarRetail Travel Backpacks Sale v2 kinetic ad (24 s, 120 BPM). Run, then:
# ffmpeg -i bp2_music_raw.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 remotion/public/bazaarbp/music.wav
import numpy as np, wave
SR=48000; D=24.0; N=int(SR*D); t=np.arange(N)/SR
L=np.zeros(N); R=np.zeros(N)
BPM=120; beat=60/BPM
rng=np.random.default_rng(21)
def midi(n): return 440*2**((n-69)/12)
def env_adsr(n,a,d,s,r,hold):
    A=int(a*SR);Dd=int(d*SR);H=max(int(hold*SR)-A-Dd,0);Rr=int(r*SR)
    return np.concatenate([np.linspace(0,1,A,False),np.linspace(1,s,Dd,False),np.full(H,s),np.linspace(s,0,Rr)])[:n]
def add(buf,start,sig):
    i=int(start*SR); j=min(N,i+len(sig)); buf[i:j]+=sig[:j-i]

chords=[[36,48,52,55,59,62],[45,48,52,55,59,64],[41,48,53,57,60,64],[43,50,55,59,62,67]]
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); s=0.0
    for k in range(len(x)): s=(1-a)*x[k]+a*s; y[k]=s
    return y
def saw(f,n,ph=0): return 2*((f*np.arange(n)/SR+ph)%1)-1
def on(tt): return (0<=tt<1.5) or (2.0<=tt<18.5) or (19.0<=tt<20.75)
GROOVE=lambda tt: (2.0<=tt<18.5) or (19.0<=tt<20.75)
# pads (stabs on offbeats in groove, sustained elsewhere)
padL=np.zeros(N);padR=np.zeros(N)
for b in range(12):
    st=b*2.0; ch=chords[b%4]
    if st>=21.0: ch=[36,48,52,55,59,62]
    n=int(2.4*SR); e=env_adsr(n,0.03,0.4,0.6,0.5,2.0)
    for m in ch[1:]:
        f=midi(m+12 if m<50 else m); i=int(st*SR); j=min(N,i+n)
        padL[i:j]+=(saw(f*0.996,n,rng.random())*e)[:j-i]*0.045
        padR[i:j]+=(saw(f*1.004,n,rng.random())*e)[:j-i]*0.045
padL=lp(padL,1400); padR=lp(padR,1400)
kicks=[k*beat for k in range(int(D/beat)) if on(k*beat)]
sc=np.ones(N)
for k in kicks:
    i=int(k*SR); n=int(0.3*SR); j=min(N,i+n); sc[i:j]=np.minimum(sc[i:j],0.25+0.75*np.linspace(0,1,n)[:j-i]**0.5)
gain=np.interp(t,[0,1.5,1.6,2.0,21.4,24],[0.6,0.8,0.2,1,1,1])
L+=padL*sc*gain; R+=padR*sc*gain
def kick():
    n=int(0.35*SR); tt=np.arange(n)/SR; f=50+120*np.exp(-tt*35); ph=2*np.pi*np.cumsum(f)/SR
    return np.tanh(np.sin(ph)*np.exp(-tt*10)*1.6)*0.8
K=kick()
for k in kicks: add(L,k,K); add(R,k,K)
# offbeat pumping bass
for q in range(int(D/(beat/2))):
    tt=q*beat/2
    if not GROOVE(tt) or q%2==0: continue
    root=chords[int(tt//2)%4][0]; n=int(0.2*SR); e=env_adsr(n,0.004,0.06,0.6,0.08,0.12)
    f=midi(root+12); x=np.arange(n)/SR; s=np.tanh((saw(f,n)*0.8+np.sin(2*np.pi*f/2*x))*1.5)
    s=lp(s,700)*e*0.3; add(L,tt,s); add(R,tt,s)
def hat(v,dec=90):
    n=int(0.12*SR); x=rng.standard_normal(n); x=x-lp(x,7000); return x*np.exp(-np.arange(n)/SR*dec)*v
for q in range(int(D/(beat/4))):
    tt=q*beat/4
    if GROOVE(tt):
        if q%4==2: h=hat(0.22,25)
        else: h=hat(0.06)
        add(L,tt,h*0.9); add(R,tt,h*1.1)
def clap(v=0.55):
    n=int(0.25*SR); x=rng.standard_normal(n); x=lp(x,3000)-lp(x,700)
    return x*np.exp(-np.arange(n)/SR*16)*v
for k in range(int(D/beat)):
    tt=k*beat
    if k%2==1 and GROOVE(tt): c=clap(); add(L,tt,c); add(R,tt,c)
# snare fills
for tt in list(np.arange(18.5,19.0,0.0625))+list(np.arange(20.25,20.75,0.0625)):
    c=clap(0.25+0.4*((tt%0.5)/0.5)); add(L,tt,c); add(R,tt,c)
# lead pluck arp 8ths
for q in range(int(D/(beat/2))):
    tt=q*beat/2
    if not ((0<=tt<1.5) or GROOVE(tt)): continue
    ch=chords[int(tt//2)%4]; notes=[ch[2]+24,ch[4]+12,ch[3]+24,ch[5]+12,ch[2]+24,ch[5]+12,ch[4]+12,ch[3]+24]
    f=midi(notes[q%8]); n=int(0.4*SR); x=np.arange(n)/SR
    s=(np.sin(2*np.pi*f*x)+0.5*saw(f,n)*np.exp(-x*25))*np.exp(-x*9)*0.07
    pan=0.5+0.4*np.sin(q*1.3)
    add(L,tt,s*(1-pan)*1.6); add(R,tt,s*pan*1.6); add(L,tt+0.375,s*0.3*pan); add(R,tt+0.375,s*0.3*(1-pan))
# risers
def riser(st,dur,v):
    n=int(dur*SR); x=rng.standard_normal(n); x2=x-lp(x,2000); r=(np.arange(n)/n)**2.2
    add(L,st,x2*r*v); add(R,st,x2*r*v)
riser(0.3,1.7,0.2); riser(17.5,1.5,0.14)
def boom(v):
    n=int(1.6*SR); x=np.arange(n)/SR; f=38+70*np.exp(-x*9)
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*2.3); nz=lp(rng.standard_normal(n),2200)*np.exp(-x*7)*0.7
    return (s+nz)*v
for bt,v in [(2.0,0.6),(7.0,0.3),(19.0,0.4),(20.75,0.5),(21.4,0.45)]: add(L,bt,boom(v)); add(R,bt,boom(v))
n=int(2.8*SR); x=np.arange(n)/SR; e=np.minimum(1,x/0.03)*np.exp(-x*1.0)
for m in [72,76,79,83,86,91]:
    s=np.sin(2*np.pi*midi(m)*x)*e*0.04; add(L,21.4,s); add(R,21.4,s)
for tt in [21.9,22.4,22.9]: add(L,tt,K*0.5); add(R,tt,K*0.5)
def verb(x):
    y=x.copy()
    for d,g in [(0.029,0.28),(0.043,0.22),(0.067,0.18),(0.101,0.14)]:
        k=int(d*SR); y[k:]+=x[:-k]*g
    return y
L=verb(L); R=verb(R)
fo=np.interp(t,[0,0.02,23.3,24],[0,1,1,0]); L*=fo; R*=fo
m=max(np.abs(L).max(),np.abs(R).max()); L/=m*1.12; R/=m*1.12
st=np.stack([L,R],1); st=(np.clip(st,-1,1)*32767).astype(np.int16)
w=wave.open('bp2_music_raw.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
