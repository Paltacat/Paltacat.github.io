"""
Genera versiones web (livianas) de las imágenes del portafolio.

  assets/images/thumbs/<nombre>.webp  -> miniaturas para la grilla (alto ~640 px)
  assets/images/large/<nombre>.webp   -> versión grande para el visor (lado mayor 2560 px)

Los originales en assets/images/ NO se modifican (se siguen usando para
"Ver en resolución completa").

Uso (desde la raíz del repo):
    pip install pillow
    python scripts/generate_thumbs.py          # solo imágenes nuevas o modificadas
    python scripts/generate_thumbs.py --force  # regenera todo
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None  # algunas láminas son enormes (p. ej. 11811 px)

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "assets" / "images"
THUMB_DIR = IMG_DIR / "thumbs"
LARGE_DIR = IMG_DIR / "large"

THUMB_HEIGHT = 640       # alto objetivo de la miniatura
THUMB_MAX_WIDTH = 1800   # tope para láminas muy anchas
LARGE_MAX_SIDE = 2560
THUMB_QUALITY = 80
LARGE_QUALITY = 86

SOURCE_EXT = {".png", ".jpg", ".jpeg", ".webp"}
# Archivos de interfaz que no son obras
SKIP_NAMES = {
    "close", "next", "prev", "loading", "logo", "logo-160", "og-image",
    "about-me", "about-me-still", "favicon-32", "icon-192", "apple-touch-icon",
}


def is_stale(src: Path, out: Path) -> bool:
    return not out.exists() or out.stat().st_mtime < src.stat().st_mtime


def to_rgb(im: Image.Image) -> Image.Image:
    if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        return bg
    return im.convert("RGB")


def make_thumb(im: Image.Image) -> Image.Image:
    w, h = im.size
    scale = min(THUMB_HEIGHT / h, THUMB_MAX_WIDTH / w, 1.0)
    if scale < 1.0:
        im = im.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.Resampling.LANCZOS)
    return im


def make_large(im: Image.Image) -> Image.Image:
    w, h = im.size
    scale = min(LARGE_MAX_SIDE / max(w, h), 1.0)
    if scale < 1.0:
        im = im.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS)
    return im


def main() -> int:
    force = "--force" in sys.argv
    if not IMG_DIR.is_dir():
        print("Falta assets/images", file=sys.stderr)
        return 1
    THUMB_DIR.mkdir(parents=True, exist_ok=True)
    LARGE_DIR.mkdir(parents=True, exist_ok=True)

    count = 0
    for path in sorted(IMG_DIR.iterdir()):
        if not path.is_file() or path.suffix.lower() not in SOURCE_EXT:
            continue
        if path.stem in SKIP_NAMES:
            continue
        thumb_out = THUMB_DIR / f"{path.stem}.webp"
        large_out = LARGE_DIR / f"{path.stem}.webp"
        if not force and not is_stale(path, thumb_out) and not is_stale(path, large_out):
            continue
        try:
            with Image.open(path) as src:
                rgb = to_rgb(src)
            make_thumb(rgb).save(thumb_out, "WEBP", quality=THUMB_QUALITY, method=6)
            make_large(rgb).save(large_out, "WEBP", quality=LARGE_QUALITY, method=6)
            count += 1
            print(f"{path.name}  ->  thumbs/{thumb_out.name}, large/{large_out.name}  ({rgb.width}x{rgb.height})")
        except Exception as e:  # noqa: BLE001
            print(f"Omitido {path.name}: {e}", file=sys.stderr)

    print(f"Listo: {count} imagen(es) procesada(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
