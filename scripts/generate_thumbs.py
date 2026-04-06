"""
Resize raster gallery images into assets/images/thumbs/*.jpg for faster grid loading.
Run from repo root: python scripts/generate_thumbs.py
Requires: pip install pillow
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "assets" / "images"
THUMB_DIR = IMG_DIR / "thumbs"
MAX_WIDTH = 900
JPEG_QUALITY = 85
SKIP = {".gif", ".webm", ".mp4", ".mov"}


def main() -> int:
    if not IMG_DIR.is_dir():
        print("Missing assets/images", file=sys.stderr)
        return 1
    THUMB_DIR.mkdir(parents=True, exist_ok=True)
    count = 0
    for path in sorted(IMG_DIR.iterdir()):
        if not path.is_file():
            continue
        if path.suffix.lower() in SKIP:
            continue
        if path.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
            continue
        out = THUMB_DIR / (path.stem + ".jpg")
        try:
            im = Image.open(path)
            im = im.convert("RGB")
            w, h = im.size
            if w > MAX_WIDTH:
                nh = int(round(h * (MAX_WIDTH / w)))
                im = im.resize((MAX_WIDTH, nh), Image.Resampling.LANCZOS)
            im.save(out, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
            count += 1
            print(out.relative_to(ROOT))
        except Exception as e:
            print(f"Skip {path.name}: {e}", file=sys.stderr)
    print(f"Done: {count} thumbnails in {THUMB_DIR.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
