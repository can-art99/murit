import json,sys,io,base64,os; sys.path.insert(0,'/home/claude/film')
from gcek import *
LAC=('#1b2a78','#24379a'); KIR=('#b3202c','#c93642'); TUR=('#11736f','#1b8b85'); MOR=('#5b2a86','#7038a3'); YES=('#2f6b33','#3f8342'); TUN=('#b4530f','#ca6a1f')
SA='#ffd257'; KR='#fff6df'
A=[ # sahne:kare, başlık, renk, zemin, kedi süsü
 ('1',[('gece',24)],['Para kazana mı,','cebe mi?'],[KR,SA],MOR,['tac'],950),
 ('2',[('zikir',60)],['Akşam olunca','halkaya katıl'],[KR,SA],LAC,['takke'],130),
 ('3',[('carsi',20)],['Rica mı edersin,','ısrar mı?'],[KR,SA],KIR,['atki'],950),
 ('4',[('cay',30)],['Güne herkesin','çayıyla başla'],[KR,SA],TUR,['tasma'],130),
 ('5',[('hali',40),('lokma',25),('hat',30),('ayak',25),('tespih',30),('koli',30)],['Her işe koş:','18 mini oyun'],[KR,SA],TUN,['gozluk'],950),
 ('6',[('corba',40)],['Sofradan kimse','aç kalkmasın'],[KR,SA],YES,['fiyonk'],130),
 ('7',[('sohbet',5)],['Dert dinle,','akıl ver'],[KR,SA],MOR,['kgozluk'],950),
 ('8',[('dugun',40)],['Avluda düğün,','gecede kandil'],[KR,SA],LAC,['cingirak'],130),
 ('9',[('mm',1)],['Müritmetre','her şeyi görür'],[KR,SA],KIR,['takke','tasma'],950),
 ('10',[('kiyafet',40)],['Biraz da','kendine harca'],[KR,SA],TUR,['minder'],130)]
DIL=os.environ.get('DIL','TR'); EN={'1': ['For the pot,', 'or your pocket?'], '2': ['Join the evening', 'rhythm circle'], '3': ['Ask kindly,', 'or push hard?'], '4': ['Start the day', 'with perfect tea'], '5': ['Lend a hand:', '18 mini games'], '6': ['Nobody leaves', 'the table hungry'], '7': ['Hear troubles,', 'give advice'], '8': ['Weddings and', 'candle nights'], '9': ['The mürit-meter', 'sees everything'], '10': ['Now and then,', 'treat yourself']}
if DIL=='EN': A=[(a[0],a[1],EN[a[0]],*a[3:]) for a in A]
def main(sec):
    from PIL import Image
    os.makedirs('magaza',exist_ok=True)
    with sync_playwright() as p:
        br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for no,sh,s,ren,z,sus,kx in A:
            if sec and no not in sec: continue
            R=[]
            for ad,k in sh:
                y=f'magaza/ham-{DIL}-{ad}{k}.png'
                if not os.path.exists(y):
                    g,_=ac(br,'g'); g.add_script_tag(path='/home/claude/film/gorsel.js'); open(y,'wb').write(base64.b64decode(g.evaluate("([a,k])=>gorsel(a,k)",[ad,k]))); g.close()
                R.append(base64.b64encode(open(y,'rb').read()).decode())
            g,_=ac(br,'g'); g.add_script_tag(path='/home/claude/film/gorsel.js')
            im=Image.open(io.BytesIO(base64.b64decode(g.evaluate("([o,r])=>afis(o,r)",[dict(s=s,c=ren,z=z,sus=sus,kx=kx,kes=[585,600,560,560,400,700]),R])))).convert('RGB'); g.close()
            assert im.size==(1320,2868); im.save(f'magaza/Murit-{DIL}-{no}-69.jpg',quality=94,subsampling=0); im.resize((1206,2622),Image.LANCZOS).save(f'magaza/Murit-{DIL}-{no}-63.jpg',quality=94,subsampling=0)
    w=390; S=Image.new('RGB',(5*(w+8),2*(848+8)),'#eee')
    for j,a in enumerate(A):
        f=f'magaza/Murit-{DIL}-{a[0]}-69.jpg'
        if os.path.exists(f): S.paste(Image.open(f).resize((w,848)),(j%5*(w+8),j//5*856))
    S.save(f'magaza/hepsi-{DIL}.png')
main(sys.argv[1:])
