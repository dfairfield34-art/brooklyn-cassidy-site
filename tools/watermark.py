"""Add the small Brooklyn watermark to site photos.

Reads clean images from tools/originals/ (a backup also lives in
Drive/project files at website/image-originals/) and writes marked
copies to public/img/. Always run from the clean originals so a
mark is never stamped twice.

Mark: vertical credit along the right edge, vertically centred,
in IBM Plex Mono caps with a sunset dot, white at ~60% with a soft
shadow. Usage: python3 tools/watermark.py  (needs Pillow, fonttools, brotli)
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "tools/originals", ROOT / "public/img"
TEXT = "AI CREATOR  ·  BROOKLYNCASSIDY.ONLINE"
SKIP = {"portrait-cutout.webp", "ring-sky.webp", "rates-backdrop.webp", "icon.png"}
SUNSET = (255, 107, 87)

ttf = Path("/tmp/plex-mono.ttf")
if not ttf.exists():
    f = TTFont(ROOT / "src/assets/fonts/ibm-plex-mono-400.woff2"); f.flavor = None; f.save(ttf)

def mark(im: Image.Image) -> Image.Image:
    W, H = im.size
    size = max(11, round(min(W, H) * 0.017))
    font = ImageFont.truetype(str(ttf), size)
    track = size * 0.22
    widths = [font.getlength(c) + track for c in TEXT]
    dot = size * 0.62
    tw = int(sum(widths) + dot + size * 0.9)
    th = int(size * 1.8)
    strip = Image.new("RGBA", (tw, th), (0, 0, 0, 0))
    d = ImageDraw.Draw(strip)
    y = (th - size) / 2 - size * 0.1
    cy = th / 2
    d.ellipse((0, cy - dot / 2, dot, cy + dot / 2), fill=SUNSET + (235,))
    x = dot + size * 0.9
    for c, w in zip(TEXT, widths):
        d.text((x, y), c, font=font, fill=(255, 255, 255, 165))
        x += w
    # soft shadow so it reads on light sky and dark sand alike
    sh = Image.new("RGBA", strip.size, (0, 0, 0, 0))
    sh.putalpha(strip.getchannel("A").point(lambda a: int(a * 0.45)).filter(ImageFilter.GaussianBlur(size * 0.35)))
    combo = Image.alpha_composite(sh, strip).rotate(90, expand=True)
    out = im.convert("RGBA")
    margin = round(W * 0.035)
    out.alpha_composite(combo, (W - margin - combo.width, (H - combo.height) // 2))
    return out.convert("RGB")

for p in sorted(SRC.iterdir()):
    if p.name in SKIP or p.suffix not in {".webp", ".jpg"}:
        continue
    m = mark(Image.open(p))
    if p.suffix == ".jpg":
        m.save(OUT / p.name, quality=88)
    else:
        m.save(OUT / p.name, quality=82, method=6)
    print("marked", p.name)
