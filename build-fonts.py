# rebuilds css/fonts.css (embedded fonts, subset icon font) — run after build-icons.js
import json,base64
from fontTools import subset
from fontTools.ttLib import TTFont
src=open('js/icons.js').read();ic=json.loads(src[src.index('{'):src.rindex('}')+1])
opt=subset.Options();opt.layout_features=['*'];opt.notdef_outline=True
f=TTFont('fonts/mdi.ttf');s=subset.Subsetter(opt);s.populate(unicodes=[int(v,16) for v in ic.values()]);s.subset(f)
# centre every glyph's ink in the em box (source font is left/top aligned)
g=f['glyf'];hm=f['hmtx'];mid=(f['hhea'].ascent+f['hhea'].descent)/2
for gn in g.keys():
    gl=g[gn]
    if gl.numberOfContours<=0:continue
    gl.recalcBounds(g);adv=hm[gn][0]
    dx=round(adv/2-(gl.xMin+gl.xMax)/2);dy=round(mid-(gl.yMin+gl.yMax)/2)
    gl.coordinates.translate((dx,dy));gl.recalcBounds(g);hm[gn]=(adv,gl.xMin)
f.save('fonts/mdi-sub.ttf')
b=lambda p:base64.b64encode(open('fonts/'+p,'rb').read()).decode()
R=[('Bricolage',800,'normal','bricolage-800.ttf'),('Bricolage',700,'normal','bricolage-700.ttf'),('Space',500,'normal','space-500.ttf'),('Space',700,'normal','space-700.ttf'),('Unbounded',700,'normal','unbounded-700.ttf'),('Serif',400,'italic','instrument-serif-italic.ttf'),('MDI',400,'normal','mdi-sub.ttf')]
open('css/fonts.css','w').write(''.join(f"@font-face{{font-family:{n};font-weight:{w};font-style:{st};src:url(data:font/ttf;base64,{b(p)})}}\n" for n,w,st,p in R))
