#!/usr/bin/env python3
"""Convert live-site screenshots in /tmp/shots into card/gallery WebP and update
the image manifest so screenshots REPLACE the GitHub social cards.

For each <slug>.png:
  - trim uniform (blank) rows from the bottom of short pages
  - cap the aspect ratio so very short captures don't become letterbox slivers
  - export to public/images/<slug>/01.webp and rewrite images.json[slug]
"""
import json
import os
import glob
from PIL import Image

HERE = os.path.dirname(__file__)
SHOTS = "/tmp/shots"
OUT = os.path.abspath(os.path.join(HERE, "..", "public", "images"))
MANIFEST = os.path.abspath(os.path.join(HERE, "..", "src", "data", "images.json"))
QUALITY = 82
MAX_EDGE = 1600


def bottom_trim(im: Image.Image) -> Image.Image:
    """Remove uniform blank rows from the bottom (short SPA pages), max 45%."""
    w, h = im.size
    px = im.load()
    bg = px[w - 2, h - 2]

    def row_uniform(y: int) -> bool:
        step = max(1, w // 64)
        for x in range(0, w, step):
            r, g, b = px[x, y][:3]
            if abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2]) > 24:
                return False
        return True

    y = h - 1
    floor = int(h * 0.55)  # never trim below 55% of original height
    while y > floor and row_uniform(y):
        y -= 1
    # add a little breathing room back
    y = min(h - 1, y + 12)
    if y < h - 1:
        im = im.crop((0, 0, w, y + 1))
    return im


def main() -> None:
    manifest = json.load(open(MANIFEST))
    applied = []
    for path in sorted(glob.glob(f"{SHOTS}/*.png")):
        slug = os.path.splitext(os.path.basename(path))[0]
        if slug.startswith("_"):
            continue
        if os.path.getsize(path) < 8000:
            print(f"  skip (too small): {slug}")
            continue
        im = Image.open(path).convert("RGB")
        im = bottom_trim(im)
        if max(im.size) > MAX_EDGE:
            im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
        dest_dir = os.path.join(OUT, slug)
        os.makedirs(dest_dir, exist_ok=True)
        dest = os.path.join(dest_dir, "01.webp")
        im.save(dest, "WEBP", quality=QUALITY, method=6)
        manifest[slug] = [{"src": f"images/{slug}/01.webp", "w": im.width, "h": im.height}]
        applied.append(slug)
        print(f"  {slug}: {im.width}x{im.height}")

    json.dump(manifest, open(MANIFEST, "w"), indent=1)
    print(f"\nApplied {len(applied)} screenshots.")


if __name__ == "__main__":
    main()
