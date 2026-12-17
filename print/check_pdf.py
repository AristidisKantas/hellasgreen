"""Quick sanity check of the business-card PDFs: pages, size in mm, embedded fonts.
usage: python -I print/check_pdf.py <pdf> [<pdf> ...]
"""
import re
import sys

for path in sys.argv[1:]:
    data = open(path, "rb").read()
    pages = len(re.findall(rb"/Type\s*/Page[^s]", data))
    boxes = set(re.findall(rb"/MediaBox\s*\[\s*([\d.\s]+)\]", data))
    sizes = []
    for b in boxes:
        v = [float(x) for x in b.split()]
        sizes.append(f"{(v[2]-v[0])/72*25.4:.1f} x {(v[3]-v[1])/72*25.4:.1f} mm")
    fonts = sorted(set(re.findall(rb"/FontName\s*/[A-Z]{6}\+([A-Za-z0-9-]+)", data)))
    print(path.split("/")[-1], "| pages:", pages, "| size:", sizes, "| fonts:", [f.decode() for f in fonts], "|", len(data) // 1024, "KB")
