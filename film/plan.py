BAR=69.6
P={'store':[('giris',1),('cay',1.25),('corba',.75),('carsi',1.25),('lokma',.75),('ayak',.75),('hali',1),('tespih',.75),('hat',.75),('zikir',2),('gece',1.25),('son',1.25)],
 'sosyal':[('carsi',1.25),('giris',1),('cay',1.25),('corba',.75),('koli',.75),('lokma',1),('ayak',.75),('hali',1),('tespih',.75),('hat',.75),('kandil',.75),('dugun',.75),('firtina',.75),('zikir',2.25),('gece',1.5),('kiyafet',1),('son',1.75)]}
def plan(f):
    o=[];c=0
    for ad,b in P[f]: a=round(c*BAR); c+=b; o.append((ad,a,round(c*BAR)-a))
    return o
if __name__=='__main__':
    for f in P: q=plan(f); print(f,(q[-1][1]+q[-1][2])/30,q)
