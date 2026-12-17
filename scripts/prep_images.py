"""Prepare site images.

usage: python -I prep_images.py <zip_photos_dir> <old_photos_dir> <site_dir>

- DSLR photos from the zip are resized (they are ~14 MB each) and cropped where noted.
- The best photos from the old Webnode site are copied under meaningful names.
- The logo is trimmed and a square favicon / OG image is derived.
Everything lands in <site>/src/assets/photos (processed by Astro at build time)
and <site>/public (favicons, OG image).
"""
import os
import shutil
import sys

from PIL import Image, ImageOps

zip_dir, old_dir, site = sys.argv[1:4]
photos = os.path.join(site, "src", "assets", "photos")
pub = os.path.join(site, "public")
os.makedirs(photos, exist_ok=True)
os.makedirs(pub, exist_ok=True)


def load(path):
    return ImageOps.exif_transpose(Image.open(path)).convert("RGB")


def save(im, name, longest=None, q=82):
    if longest:
        im.thumbnail((longest, longest), Image.LANCZOS)
    im.save(os.path.join(photos, name), quality=q, optimize=True, progressive=True)
    print(name, im.size)


# ---- DSLR (zip) -----------------------------------------------------------
tractor = load(os.path.join(zip_dir, "terzis_trakter.JPG"))  # 4000x6000
save(tractor.crop((0, 700, 4000, 5700)), "hero-tractor-mowing.jpg", 2000)  # 4:5
save(load(os.path.join(zip_dir, "stavros_koutsoukos_happy.JPG")), "stavros-in-cab.jpg", 2000)
save(load(os.path.join(zip_dir, "stavros_koutskoukos.JPG")), "stavros-portrait.jpg", 2000)
save(load(os.path.join(zip_dir, "DSC_6852.JPG")), "volvo-loader-operator.jpg", 2000)

# ---- Old site photos (temporary until the DSLR set arrives) ---------------
OLD = {
    "old_25.jpg": "tmp-basket-truck-pruning.jpg",
    "old_47.jpg": "tmp-eucalyptus-pruning-road.jpg",
    "old_45.jpg": "tmp-eucalyptus-pruning-trunks.jpg",
    "old_39.jpg": "tmp-tractor-mowing-field.jpg",
    "old_38.jpg": "tmp-tractor-tall-grass.jpg",
    "old_01.jpg": "tmp-hillside-clearing.jpg",
    "old_02.jpg": "tmp-cleared-trail.jpeg",
    "old_18.jpg": "tmp-fleet-landscape.jpg",
    "old_19.jpg": "tmp-fleet-evening.jpg",
    "old_05.jpg": "tmp-jcb-and-chipper-site.jpg",
    "old_24.jpg": "tmp-rubble-cleanup.jpg",
    "old_40.jpg": "tmp-chipper-loading.jpg",
    "old_31.jpg": "tmp-basket-and-dump-truck.jpg",
    "old_32.jpg": "tmp-two-trucks.jpg",
    "old_14.jpg": "tmp-tractor-mulcher.jpg",
    "old_34.jpg": "tmp-tractor-closeup.jpg",
    "old_16.jpg": "tmp-church-pruning.jpg",
    "old_06.jpeg": "tmp-pruning-and-chipper.jpeg",
    "old_09.jpeg": "tmp-crane-truck.jpeg",
    "old_13.jpg": "tmp-crane-street.jpg",
    "old_36.jpg": "tmp-pruning-behind-jcb.jpg",
    "old_20.jpg": "tmp-jcb-basket-eucalyptus.jpg",
    "old_41.jpg": "tmp-fleet-dusk.jpg",
}
for fname in sorted(os.listdir(old_dir)):
    pass
for src_name, dst in OLD.items():
    stem = os.path.splitext(src_name)[0]
    cand = [f for f in os.listdir(old_dir) if os.path.splitext(f)[0] == stem]
    if not cand:
        print("MISSING", src_name)
        continue
    im = load(os.path.join(old_dir, cand[0]))
    save(im, os.path.splitext(dst)[0] + ".jpg", 1800, q=84)

# ---- Logo, favicon, OG ----------------------------------------------------
logo = Image.open(os.path.join(zip_dir, "hellasgreen_logo.PNG")).convert("RGBA")
bbox = (303, 306, 1188, 668)
tight = logo.crop((bbox[0] - 8, bbox[1] - 8, bbox[2] + 8, bbox[3] + 8))
tight.save(os.path.join(photos, "logo.png"), optimize=True)
print("logo", tight.size)

leaf = logo.crop((295, 295, 665, 690))
side = max(leaf.size)
sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
sq.paste(leaf, ((side - leaf.width) // 2, (side - leaf.height) // 2))
for size, name in ((512, "icon-512.png"), (192, "icon-192.png"), (180, "apple-touch-icon.png"), (48, "favicon-48.png")):
    im = sq.resize((size, size), Image.LANCZOS)
    if name == "apple-touch-icon.png":  # iOS wants an opaque background
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
        bg.alpha_composite(im)
        im = bg
    im.save(os.path.join(pub, name), optimize=True)
sq.resize((64, 64), Image.LANCZOS).save(os.path.join(pub, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

# Open Graph card 1200x630: tractor photo on the left, logo on white on the right
og = Image.new("RGB", (1200, 630), "white")
t = tractor.crop((0, 1500, 4000, 4300))  # wide crop around the tractor
t = ImageOps.fit(t, (760, 630), Image.LANCZOS, centering=(0.5, 0.5))
og.paste(t, (440, 0))
lg = tight.copy()
lg.thumbnail((380, 380), Image.LANCZOS)
og.paste(lg, (30, (630 - lg.height) // 2), lg)
og.save(os.path.join(pub, "og-image.jpg"), quality=85, optimize=True)
print("done")
