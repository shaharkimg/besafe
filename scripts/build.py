"""Build the static site in public/ from the single-file export in source/.

Every base64 data: URI (images, fonts, favicon) is written to public/assets/
under a content-hash name, and the HTML is rewritten to point at it. Identical
images are stored once, and the browser can cache and lazy-load them.

Usage: python3 scripts/build.py [source/bis-safe.html]
"""
import base64
import hashlib
import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "source" / "bis-safe.html"
OUT = ROOT / "public"
EXT = {
    "image/webp": "webp",
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/svg+xml": "svg",
    "font/woff2": "woff2",
}

html = SRC.read_text(encoding="utf-8")
shutil.rmtree(OUT, ignore_errors=True)
(OUT / "assets").mkdir(parents=True)

seen = {}


def extract(m):
    mime, b64 = m.group(1), m.group(2)
    data = base64.b64decode(b64)
    name = f"{hashlib.sha256(data).hexdigest()[:16]}.{EXT[mime]}"
    if name not in seen:
        (OUT / "assets" / name).write_bytes(data)
        seen[name] = len(data)
    return f"/assets/{name}"


html = re.sub(r"data:([a-z]+/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=]+)", extract, html)
(OUT / "index.html").write_text(html, encoding="utf-8")
print(f"index.html: {len(html.encode()):,} bytes; assets: {len(seen)} files, {sum(seen.values()):,} bytes")
