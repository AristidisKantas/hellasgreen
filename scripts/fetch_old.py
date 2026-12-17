"""Download the photos from the old Webnode site into an isolated folder.
usage: python -I fetch_old.py <snapshot.yml> <out_dir>
"""
import os
import re
import sys
import urllib.parse
import urllib.request

snap, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
text = open(snap, encoding="utf-8").read()
urls = []
for u in re.findall(r"https://\S+?\.(?:jpg|jpeg|png|JPG)", text):
    if u not in urls:
        urls.append(u)
print(len(urls), "urls")
for i, u in enumerate(urls, 1):
    ext = os.path.splitext(urllib.parse.urlparse(u).path)[1].lower()
    dest = os.path.join(out, f"old_{i:02d}{ext}")
    try:
        req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r, open(dest, "wb") as f:
            f.write(r.read())
        print(i, os.path.getsize(dest), u[-60:])
    except Exception as e:
        print(i, "FAIL", e)
