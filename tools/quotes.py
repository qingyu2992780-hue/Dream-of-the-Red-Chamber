# 注解里的引文逐句对原文：python3 tools/quotes.py js/*.js 。原文要自己放到 原文/红楼梦.txt（有版权，不进仓库）
import re
t=open('原文/红楼梦.txt',encoding='utf8').read();t=re.sub(r'\[\d+\]|〔.{1,3}〕','',t);t=re.sub(r'\s+','',t)
import sys
for f in sys.argv[1:]:
    s=open(f,encoding='utf8').read();n=0
    for m in re.finditer(r'note:(.*?)\n (?:red|enter)',s,re.S):
        for q in re.findall(r'“([^”<]{2,})”',m.group(1)):
            k=q.rstrip('。，；');n+=1
            if k not in t: print(f[-9:],'未对上:',q)
    print(f[-12:],'核对',n,'句')
