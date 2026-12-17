"""Build numbered contact sheets so photos can be reviewed at a glance.
usage: python -I contact_sheet.py <img_dir> <out_dir>
"""
import os
import sys
from PIL import Image, ImageDraw, ImageOps

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
files = sorted(f for f in os.listdir(src) if f.lower().endswith((".jpg", ".jpeg", ".png")))
T, COLS, PER = 300, 4, 12
for s in range(0, len(files), PER):
    chunk = files[s:s + PER]
    rows = (len(chunk) + COLS - 1) // COLS
    sheet = Image.new("RGB", (COLS * T, rows * (T + 20)), "white")
    d = ImageDraw.Draw(sheet)
    for i, f in enumerate(chunk):
        try:
            im = ImageOps.exif_transpose(Image.open(os.path.join(src, f))).convert("RGB")
            w, h = im.size
            im.thumbnail((T, T))
            sheet.paste(im, ((i % COLS) * T, (i // COLS) * (T + 20)))
            d.text(((i % COLS) * T + 4, (i // COLS) * (T + 20) + T + 3), f"{f} {w}x{h}", fill="black")
        except Exception as e:
            print("skip", f, e)
    sheet.save(os.path.join(out, f"sheet_{s // PER + 1}.jpg"), quality=80)
print(len(files), "files")
