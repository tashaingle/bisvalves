"""Converts the Blender PNG frames to WebP for the site. Frames keep their full size so they line up.

  python blender/to_webp.py <png dir> public/images/bis/spin
"""

import sys
from pathlib import Path

from PIL import Image

src, dst = Path(sys.argv[1]), Path(sys.argv[2])
dst.mkdir(parents=True, exist_ok=True)
frames = sorted(src.glob("f*.png"))

for f in frames:
    im = Image.open(f).convert("RGBA")
    im.save(dst / (f.stem + ".webp"), "WEBP", quality=78, method=4)

total = sum(p.stat().st_size for p in dst.glob("*.webp"))
print(f"{len(frames)} frames, {total / 1024:.0f} KB total")
