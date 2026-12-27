import sys,io,base64,os; from gcek import *; from PIL import Image,ImageDraw
A=[['mufettis',1010,1.5],['sihirbaz',1330,1.55,-10],['zengin',800,1.62,10],['pehlivan',1660,1.6],['teyze',-800,1.6,10],['simitci',-1080,1.5],['ruya',-1360,1.62],['hemsire',-1660,1.5]]
ISTE={'ust':dict(w=3840,h=1646,masa=1172,k=.93,oy=760,mk=1.36,my=446,gx=300,gy=270,arka=A),
 'ara':dict(w=3840,h=2560,masa=1435,k=1.0,oy=1020,mk=1.36,my=446,gx=440,gy=330,arka=A,z=330,en=2060,zy=1752)}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); os.environ.setdefault('DIL','TR')
    g,_=ac(br,'g'); g.add_script_tag(path='gorsel.js'); g.add_script_tag(path='ust.js')
    g.evaluate("Promise.all(['ortak','gece','carsi'].map(yukle))")
    for ad,f,y in (('ust','Murit-Ust',None),('ara','Murit-Arama-TR','Kazana mı, cebe mi?'),('ara','Murit-Arama-EN','Pot or pocket?')):
        o=dict(ISTE[ad]); 
        if y:o['yazi']=y; o['z']=300 if 'TR' in f else 262
        i=Image.open(io.BytesIO(base64.b64decode(g.evaluate("o=>ustGorsel(o)",o)))).convert('RGB'); i.save(f'magaza/{f}.png'); print(f,i.size,os.path.getsize(f'magaza/{f}.png')//1024)
a=[Image.open(f'magaza/{f}.png') for f in('Murit-Ust','Murit-Arama-TR')]
for i,s in zip(a,((1097,493,2743,1154),(836,765,3004,1795))): ImageDraw.Draw(i).rectangle(s,outline='#0f0',width=8)
o=Image.new('RGB',(1500,643+6+1000)); o.paste(a[0].resize((1500,643)),(0,0)); o.paste(a[1].resize((1500,1000)),(0,649)); o.save('/tmp/ust.png')
