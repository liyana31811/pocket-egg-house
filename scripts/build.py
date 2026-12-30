"""Build the Aru packages from the published standalone page, without network access."""
from pathlib import Path
import subprocess, hashlib, json, re, zipfile, sys, io, os
os.chdir(Path(__file__).resolve().parent.parent)
series=version='b46.48'
game=Path("index.html").read_bytes()
spec=subprocess.check_output(['node','scripts/tools.mjs'])
tag=rb'<script id="aru-miniapp" type="application/json">(.*?)</script>'
if re.findall(tag,game,re.S)!=[spec]:
    raise ValueError("Regenerate the game declaration from scripts/tools.mjs")
assert b'<meta name="egg-house" content="1">' in game and b'eggStudio38' not in game
assert version.encode() in game
# The embedded declaration uses a resource map. The ZIP manifest uses a list.
declaration=json.loads(spec)
if not isinstance(declaration.get('resources'),dict):
    raise ValueError("aru-miniapp.resources must be a JSON object")
ids=[a['id'] for a in declaration['actions']]
assert ids==['house_'+k for k in ['look','wishes','note','gift','stage']]
data={'index.html':game}
def manifest(cloud):
    obj=dict(resources=[],iconSymbol='house.fill',iconMaterial='transparent',style='glass',
             name='口袋蛋小屋'+(' · 云端版' if cloud else ''),format='aru.miniapp',iconScale=1,
             note='Pocket Egg House · '+('自动更新' if cloud else version),iconShowsNote=True,version=1,iconShowsTitle=True)
    return json.dumps(obj,ensure_ascii=False,separators=(',',':')).encode()
template=Path('shell/template.html').read_bytes()
peek=Path('shell/peek.html').read_bytes()
style=re.search(rb'<style id="egg-peek-style">.*?</style>',peek,re.S)[0]
markup=peek[peek.index(b'<div id="msg"'):peek.index(b'</body>')].strip()
markup,code=markup.split(b'<script id="egg-peek-script">')
code=code.split(b'</script>')[0]
for token,value in [(b'__PEEK_SCRIPT__',code),(b'__TOOL_JSON__',spec),(b'__PEEK_MARKUP__',markup),(b'__PEEK_STYLE__',style)]:
    assert template.count(token)==1
    if value not in game:
        raise ValueError("Game and shell differ: "+token.decode())
    template=template.replace(token,value)
assert template.count(b'aru-miniapp')==1 and template.count(b'<script')==2
assert re.findall(tag,template,re.S)==[spec]
data['shell/index.html']=template
for root,tag in [('',series),('shell/','cloud')]:
    data[root+'manifest.json']=manifest(bool(root))
    buf=io.BytesIO()
    with zipfile.ZipFile(buf,'w') as f:
        for name in ['manifest.json','index.html']:
            entry=zipfile.ZipInfo(name,(2026,1,1,0,0,0))
            entry.external_attr=0o100644<<16
            f.writestr(entry,data[root+name],zipfile.ZIP_DEFLATED,compresslevel=9)
    with zipfile.ZipFile(buf) as packed:
        assert isinstance(json.loads(packed.read('manifest.json'))['resources'], list)
        assert packed.read('index.html') == data[root+'index.html']
    data['pocket-egg-house-'+tag+'.zip']=buf.getvalue()
data['SHA256SUMS']=''.join(hashlib.sha256(v).hexdigest()+'  '+k+'\n' for k,v in sorted(data.items())).encode()
for name,raw in data.items():
    if '--check' in sys.argv:
        assert Path(name).read_bytes()==raw,name
    elif name!='index.html':
        Path(name).write_bytes(raw)
print('OK',version,ids)
