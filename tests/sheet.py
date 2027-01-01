"""Paste pictures side by side: python3 sheet.py 'out/w_*jpg'  ->  sheet.png"""
import sys,glob
from PIL import Image
fs=sorted(sum([glob.glob(g) for g in sys.argv[1:]],[]));w=Image.open(fs[0]);W,H=w.size;k=min(1,1950/len(fs)/W) ;W2,H2=int(W*k),int(H*k)
s=Image.new('RGB',(W2*len(fs),H2))
for i,f in enumerate(fs): s.paste(Image.open(f).convert('RGB').resize((W2,H2)),(W2*i,0))
s.save('sheet.png');print(fs)
