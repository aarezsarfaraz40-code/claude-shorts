# Original synth track for the BazaarRetail Travel Backpacks Sale 3D ad (24 s, 120 BPM, bright major). Run, then:
# ffmpeg -i bp_music_raw.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 remotion/public/bazaarbp/music.wav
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
# chord progression (bars of 2s): Cmaj9, Am9, Fmaj7, G6 — bright/premium
chords=[[36,48,52,55,59,62],[45,48,52,55,59,64],[41,48,53,57,60,64],[43,50,55,59,62,67]]
# pads: detuned saws lowpassed (simple one-pole)
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); s=0.0
    for k in range(len(x)): s=(1-a)*x[k]+a*s; y[k]=s
    return y
def saw(f,n,ph=0): return 2*((f*np.arange(n)/SR+ph)%1)-1
padL=np.zeros(N);padR=np.zeros(N)
for b in range(12):
    st=b*2.0; ch=chords[b%4]; n=int(2.6*SR)
    e=env_adsr(n,0.6,0.5,0.8,0.6,2.0)
    for m in ch[1:]:
        f=midi(m+12 if m<50 else m)
        padL[int(st*SR):int(st*SR)+n][:N-int(st*SR)]+= (saw(f*0.997,n,rng.random())*e)[:N-int(st*SR)]*0.05
        padR[int(st*SR):int(st*SR)+n][:N-int(st*SR)]+= (saw(f*1.003,n,rng.random())*e)[:N-int(st*SR)]*0.05
padL=lp(padL,900); padR=lp(padR,900)
# sidechain envelope from kick times
kicks=[k*beat for k in range(int(D/beat)) if 3.95<=k*beat<15.0 or 17.0<=k*beat<21.4]
sc=np.ones(N)
for k in kicks:
    i=int(k*SR); n=int(0.35*SR); j=min(N,i+n); sc[i:j]=np.minimum(sc[i:j],0.35+0.65*np.linspace(0,1,n)[:j-i]**0.6)
# intro swell & ending
gain=np.interp(t,[0,1.0,15,17,21.5,24],[0.35,1,1,1.1,1.1,0.9])
L+=padL*sc*gain; R+=padR*sc*gain
# bass
for b in range(12):
    st=b*2.0
    if st<4 or st>=21.4: continue
    root=chords[b%4][0]
    for q in range(4):
        tt=st+q*0.5+0.25
        if tt>=15.0 and tt<17.0: continue
        if tt>=21.4: continue
        n=int(0.22*SR); e=env_adsr(n,0.005,0.08,0.5,0.1,0.12)
        f=midi(root); s=np.sin(2*np.pi*f*np.arange(n)/SR)+0.3*np.sin(4*np.pi*f*np.arange(n)/SR)
        add(L,tt,s*e*0.32); add(R,tt,s*e*0.32)
# kick
def kick():
    n=int(0.4*SR); tt=np.arange(n)/SR; f=48+90*np.exp(-tt*30); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-tt*9)*0.75
K=kick()
for k in kicks: add(L,k,K); add(R,k,K)
# hats (16ths) from 7s
def hat(v):
    n=int(0.05*SR); x=rng.standard_normal(n); x=x-lp(x,7000); return x*np.exp(-np.arange(n)/SR*90)*v
for q in range(int(D/(beat/4))):
    tt=q*beat/4
    if 4.0<=tt<15.0 or 17.0<=tt<21.4:
        v=0.16 if q%4==2 else 0.05
        h=hat(v); add(L,tt,h*0.9); add(R,tt,h*1.1)
# clap on 2 & 4 from 9s
def clap():
    n=int(0.25*SR); x=rng.standard_normal(n); x=lp(x,2500)-lp(x,600)
    e=np.exp(-np.arange(n)/SR*18); return x*e*0.5
for k in range(int(D/beat)):
    tt=k*beat
    if k%2==1 and (8.0<=tt<15.0 or 17.0<=tt<21.4): c=clap(); add(L,tt,c); add(R,tt,c)
# pluck arp (8ths) from 3s
for q in range(int(D/(beat/2))):
    tt=q*beat/2
    if not (0.6<=tt<15.6 or 17.0<=tt<21.4): continue
    ch=chords[int(tt//2)%4]; notes=[ch[2]+12,ch[3]+12,ch[4]+12,ch[5]+12,ch[4]+12,ch[3]+12,ch[5]+12,ch[4]+12]
    f=midi(notes[q%8]); n=int(0.5*SR); tt2=np.arange(n)/SR
    s=(np.sin(2*np.pi*f*tt2)+0.4*np.sin(2*np.pi*2*f*tt2)*np.exp(-tt2*20))*np.exp(-tt2*7)*0.09
    pan=0.5+0.35*np.sin(q*0.9)
    add(L,tt,s*(1-pan)*1.6); add(R,tt,s*pan*1.6)
    # echo
    add(L,tt+0.375,s*0.35*pan); add(R,tt+0.375,s*0.35*(1-pan))
# riser 11.0 -> 12.95 (filtered noise up)
n=int(1.95*SR); x=rng.standard_normal(n); tt2=np.arange(n)/SR
x=x-lp(x,300+tt2.mean()*0+0); ramp=(tt2/1.95)**2
add(L,15.05,x*ramp*0.12); add(R,15.05,x*ramp*0.12)
# impact at 13.0 and 16.5: low boom + noise burst
def boom(v):
    n=int(1.6*SR); tt2=np.arange(n)/SR; f=40+60*np.exp(-tt2*8)
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt2*2.5); nz=lp(rng.standard_normal(n),1800)*np.exp(-tt2*6)*0.6
    return (s+nz)*v
for bt,v in [(0.9,0.4),(4.0,0.45),(17.0,0.5),(21.5,0.45)]: add(L,bt,boom(v)); add(R,bt,boom(v))
# ending shimmer chord 16.5 -> 20
n=int(3.5*SR); tt2=np.arange(n)/SR; e=np.minimum(1,tt2/0.05)*np.exp(-tt2*0.8)
for m in [60,64,67,71,74,79]:
    f=midi(m); s=np.sin(2*np.pi*f*tt2)*e*0.045
    add(L,21.5,s*(1.1 if m%2 else 0.9)); add(R,21.5,s*(0.9 if m%2 else 1.1))
# simple reverb-ish: comb delays
def verb(x):
    y=x.copy()
    for d,g in [(0.031,0.3),(0.047,0.25),(0.071,0.2),(0.113,0.15)]:
        k=int(d*SR); y[k:]+=x[:-k]*g
    return y
L=verb(L); R=verb(R)
# fade out
fo=np.interp(t,[0,0.05,23.2,24],[0,1,1,0]); L*=fo; R*=fo
m=max(np.abs(L).max(),np.abs(R).max()); L/=m*1.12; R/=m*1.12
st=np.stack([L,R],1); st=(np.clip(st,-1,1)*32767).astype(np.int16)
w=wave.open('bp_music_raw.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
