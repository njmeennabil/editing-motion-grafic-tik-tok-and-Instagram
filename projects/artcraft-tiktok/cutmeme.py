"""Pecah klip meme -> jujukan frame; yang 'cut' dibuang latar + outline sticker putih."""
import sys,os,subprocess,json,glob
import numpy as np
from PIL import Image,ImageFilter
src,part=sys.argv[1],sys.argv[2]
C={'squid':('squid-game-celebration_0',12,0),'mind':('mind-blown_0',12,0),'thanos':('thanos-snap_4',10,0),'jack':('jack-sparrow-pirate_0',10,0),'squidcut':('squid-game-celebration_0',12,1),
'wallet':('empty-wallet-meme_3',10,1),'leo':('leonardo-dicaprio-pointing_6',12,1),'pika':('surprised-pikachu_0',8,1),'point':('leonardo-dicaprio-pointing_3',12,0)}
import onnxruntime as ort
from rembg import new_session,remove
o=ort.SessionOptions();o.intra_op_num_threads=2
se=None
for k in part.split(','):
    f,fps,cut=C[k];d=f'assets/meme/{k}';os.makedirs(d,exist_ok=True)
    for q in glob.glob(d+'/*'):os.remove(q)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{src}/{f}.mp4','-t','3','-vf',f'fps={fps},scale=800:-2:flags=lanczos,unsharp=5:5:0.6','-q:v','2',d+'/%03d.jpg'],check=True)
    fs=sorted(glob.glob(d+'/*.jpg'))
    if cut:
        se=se or new_session('isnet-general-use',sess_opts=o)
        for p in fs:
            im=Image.open(p).convert('RGB');a=remove(im,session=se,only_mask=True)
            pad=26;W,H=im.width+2*pad,im.height+2*pad
            A=Image.new('L',(W,H));A.paste(a,(pad,pad));C2=Image.new('RGB',(W,H),'white');C2.paste(im,(pad,pad))
            s=np.asarray(A.filter(ImageFilter.GaussianBlur(9))).astype(float);ol=Image.fromarray(np.clip((s-14)*12,0,255).astype('uint8'))
            out=Image.new('RGBA',(W,H),(255,255,255,0));out.paste(Image.new('RGB',(W,H),'white'),(0,0));out.putalpha(ol)
            C2=C2.convert('RGBA');C2.putalpha(A);out=Image.alpha_composite(out,C2);out.save(p[:-4]+'.webp',quality=88);os.remove(p)
    json.dump(dict(n=8 if k=='wallet' else len(fs),fps=fps,ext='webp' if cut else 'jpg'),open(d+'/m.json','w'));print(k,len(fs),flush=True)
