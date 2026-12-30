import os,random
random.seed(7)
pal=['#6d2e46','#e8a020','#2f5d62','#a4506c','#3b2c59','#c8643c','#4a6b3a']
def svg(p,t,w,h):
    a,b=random.sample(pal,2)
    c=''.join(f'<circle cx="{random.randint(0,w)}" cy="{random.randint(0,h)}" r="{random.randint(40,220)}" fill="#fff" opacity="0.{random.randint(6,16):02d}"/>' for _ in range(9))
    open(p,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><linearGradient id="g" x2="1" y2="1"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient><rect width="{w}" height="{h}" fill="url(#g)"/>{c}<text x="50%" y="52%" fill="#fff" font-family="serif" font-size="42" text-anchor="middle">{t}</text></svg>')
os.makedirs('public/images/hero',exist_ok=True)
svg('public/images/hero/hero.svg','Hero photo',1920,1080)
for d in ['wedding','birthday','pre-wedding','baby-shoot']:
    os.makedirs(f'public/images/{d}',exist_ok=True)
    for i in range(1,10):
        svg(f'public/images/{d}/{i}.svg',f'{d} {i}',800,[1000,600,800][i%3])
