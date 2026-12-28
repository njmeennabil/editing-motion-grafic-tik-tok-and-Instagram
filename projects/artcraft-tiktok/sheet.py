import json,sys
from PIL import Image
L=json.load(open('out/frames/list.json'));n=int(sys.argv[1]);w=int(sys.argv[2])
for p in range(0,len(L),n):
    c=L[p:p+n];s=Image.new('RGB',(w*(n//2),2*w*16//9))
    for i,x in enumerate(c):s.paste(Image.open(f"out/frames/{x['n']}.png").convert('RGB').resize((w,w*16//9)),(i%(n//2)*w,i//(n//2)*w*16//9))
    s.save(f'out/chk{p//n}.png')
