import sys, os
from PIL import Image, ImageOps
src, dst = sys.argv[1], sys.argv[2]
for f in os.listdir(src):
    im = Image.open(os.path.join(src,f)); im = ImageOps.exif_transpose(im)
    print(f, im.size, im.mode)
    im.thumbnail((1000,1000)); im.convert("RGB").save(os.path.join(dst, os.path.splitext(f)[0]+".jpg"), quality=80)
