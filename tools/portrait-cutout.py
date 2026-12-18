import numpy as np
from PIL import Image
from scipy import ndimage as ndi
W,H=900,1125
I=np.array(Image.open('src22.png').convert('RGB').resize((W,H),Image.LANCZOS)).astype(np.float32)
a=np.array(Image.open('mask-bi.png').resize((W,H),Image.LANCZOS)).astype(np.float32)/255.
# background estimate from clear-bg pixels, spread by nearest neighbour then blurred
bgm=a<0.03
_,(iy,ix)=ndi.distance_transform_edt(~bgm,return_indices=True)
B=I[iy,ix]; B=np.stack([ndi.gaussian_filter(B[:,:,c],6) for c in range(3)],-1)
# foreground estimate F=(I-(1-a)B)/a ; also pull toward nearest solid hair colour
ac=np.clip(a,0.15,1)[...,None]
F=np.clip((I-(1-a[...,None])*B)/ac,0,255)
core=a>0.97
_,(jy,jx)=ndi.distance_transform_edt(~core,return_indices=True)
N=I[jy,jx]
w=np.clip((0.97-a)/0.97,0,1)[...,None]   # how much edge
out=I*(1-w)+ (0.6*F+0.4*N)*w
low=(a<0.6)[...,None]
out=np.where(low, N*0.85+F*0.15, out)
# bottom fade borrowed from the old cut-out (rounded bottom edge)
old=np.array(Image.open('/tmp/portrait-cutout.bak.webp'))[:,:,3].astype(np.float32)/255.
a=np.clip((a-0.12)/0.88,0,1)
y0=int(H*0.88); a2=a.copy(); a2[y0:]=np.minimum(a[y0:],old[y0:]*0+np.clip(old[y0:]*1.0,0,1)) if False else a[y0:]*np.clip(old[y0:]/np.maximum(ndi.maximum_filter(old,9)[y0:],1e-3),0,1)
fade=np.ones(H,np.float32); fade[y0:]=np.linspace(1,0,H-y0)**1.6
a2=a*fade[:,None]
xs=np.minimum(np.arange(W),W-1-np.arange(W)).astype(np.float32)
side=np.clip(xs/60.,0,1)**1.2
ys=np.clip((np.arange(H)-H*0.55)/(H*0.2),0,1)
a2=a2*(1-(1-side[None,:])*ys[:,None])
img=Image.fromarray(np.dstack([out,a2*255]).clip(0,255).astype(np.uint8),'RGBA')
img.save('pc-new.webp',quality=74,method=6)
for name,col in [('dark',(20,34,44,255)),('coral',(255,107,87,255)),('sand',(245,236,223,255))]:
    bg=Image.new('RGBA',img.size,col); bg.alpha_composite(img); bg.convert('RGB').resize((300,375)).save(f'n-{name}.png')
c=Image.new('RGB',(900,375))
for i,n in enumerate(['dark','coral','sand']): c.paste(Image.open(f'n-{n}.png'),(300*i,0))
c.save('cmp3.png')
