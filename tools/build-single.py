# 打成一个能直接发的文件：pip install fonttools brotli && python3 tools/build-single.py → dist/红楼梦正册十二幕.html
import re,base64,subprocess,pathlib,sys,urllib.request
D=pathlib.Path(__file__).resolve().parent.parent;S=D;F=D/'tools/cache';F.mkdir(parents=True,exist_ok=True)
h=(S/'index.html').read_text('utf8');css=(S/'css/style.css').read_text('utf8')
src=re.findall(r'<script src="(js/[^"]+)"></script>',h)
alltext=h+css+''.join((S/x).read_text('utf8') for x in src)
chars=''.join(sorted({c for c in alltext if ord(c)>31}|set(map(chr,range(32,127)))))
(F/'chars.txt').write_text(chars,'utf8')
face=''
# 字体原文件约 35 MB，不进仓库，第一次跑时下载
URL='https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@400;600'
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'curl/8'})).read()
if not all((F/x).exists() for x in('ma.ttf','n4.ttf','n6.ttf')):
    for name,u in zip(('ma','n4','n6'),re.findall(r'url\((.*?\.ttf)\)',get(URL).decode())):(F/(name+'.ttf')).write_bytes(get(u))
for f,fam,w in(('ma','Ma Shan Zheng',400),('n4','Noto Serif SC',400),('n6','Noto Serif SC',600)):
    o=F/(f+'.woff2');subprocess.run([sys.executable,'-m','fontTools.subset',str(F/(f+'.ttf')),'--text-file='+str(F/'chars.txt'),'--flavor=woff2','--layout-features=*','--name-IDs=*','--output-file='+str(o)],check=True)
    face+="@font-face{font-family:'%s';font-weight:%d;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}\n"%(fam,w,base64.b64encode(o.read_bytes()).decode())
    print(f,o.stat().st_size)
from fontTools.ttLib import TTFont
cm=TTFont(F/'ma.ttf').getBestCmap();print('毛笔字体里没有的字：',''.join(c for c in chars if ord(c)>0x3400 and ord(c) not in cm))
def js(t):assert '</script' not in t.lower();return '<script>'+t+'\n</script>'
h=re.sub(r'<link rel="preconnect"[^>]*>\n?','',h);h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n?','',h);h=re.sub(r'<meta name="claude:search"[^>]*>\n?','<meta name="description" content="《红楼梦》主题的互动花瓣动画，正册十二幕。">\n',h)
h=h.replace('<link rel="stylesheet" href="css/style.css">','<style>\n'+face+css+'</style>')
three=(D/'vendor/three.min.js').read_text('utf8')
h=re.sub(r'<script src="https://cdnjs[^>]*></script>',lambda m:js(three),h)
h=re.sub(r'<script src="(js/[^"]+)"></script>',lambda m:js((S/m[1]).read_text('utf8')),h)
assert not re.search(r'<script src|<link',h)
out=D/'dist/红楼梦正册十二幕.html';out.write_text(h,'utf8');print(out,out.stat().st_size)
