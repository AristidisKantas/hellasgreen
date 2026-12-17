import sys
from collections import Counter
from PIL import Image

im = Image.open(sys.argv[1]).convert("RGBA")
c = Counter(p[:3] for p in im.getdata() if p[3] > 250)
print(c.most_common(3))
print("alpha bbox", im.split()[3].getbbox(), "size", im.size)
