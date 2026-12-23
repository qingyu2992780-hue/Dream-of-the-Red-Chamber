# 在仓库根目录跑：python3 tools/sheet.py tools/out/拼图.png 列数 每张宽 标签_0 标签_1 …
import sys
from PIL import Image
out,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);ims=[Image.open('tools/out/v_%s.png'%f).convert('RGB') for f in sys.argv[4:]]
ims=[i.resize((w,i.height*w//i.width)) for i in ims];h=max(i.height for i in ims);n=-(-len(ims)//c);S=Image.new('RGB',(c*w+(c-1)*8,n*h+(n-1)*8))
for k,i in enumerate(ims):S.paste(i,((k%c)*(w+8),(k//c)*(h+8)))
S.save(out)
