"""Regenerate every logo-derived image from the two source logos.

Usage (from the project folder; needs Python 3 with Pillow):
    python scripts/make-brand-assets.py path/to/logo-dark.png path/to/logo-light.png

The dark logo must sit on #12161f and the light one on #f7f5f0 (the page
backgrounds), so they blend into the home page. Writes:
    public/brand/logo-dark.png, logo-light.png   home page (by color mode)
    public/brand/logo-white.png                  transparent white version
    public/icons/*.png                           home-screen icons
    public/favicon.ico, public/icons/icon-32.png browser tab (NINI lettering only)
If the logo's size changes, update width/height in src/app/[locale]/page.tsx.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
brand, icons = root / "public/brand", root / "public/icons"
brand.mkdir(parents=True, exist_ok=True)
icons.mkdir(parents=True, exist_ok=True)
NAVY = (31, 58, 104, 255)  # header color in light mode

dark = Image.open(sys.argv[1]).convert("RGB")
light = Image.open(sys.argv[2]).convert("RGB")
dark.save(brand / "logo-dark.png", optimize=True)
light.save(brand / "logo-light.png", optimize=True)

# Transparent white logo: alpha is how much brighter a pixel is than #12161f.
bg = 0.2126 * 18 + 0.7152 * 22 + 0.0722 * 31
alpha = ImageOps.grayscale(dark).point(lambda v: max(0, min(255, round((v - bg) / (255 - bg) * 255))))
white = Image.new("RGBA", dark.size, (255, 255, 255, 0))
white.putalpha(alpha)
x0, y0, x1, y1 = alpha.getbbox()
pad = 6
white = white.crop((max(0, x0 - pad), max(0, y0 - pad), min(dark.width, x1 + pad), min(dark.height, y1 + pad)))
white.save(brand / "logo-white.png", optimize=True)


def square(size, width_frac, src):
    canvas = Image.new("RGBA", (size, size), NAVY)
    w = round(size * width_frac)
    h = round(src.height * w / src.width)
    canvas.alpha_composite(src.resize((w, h), Image.LANCZOS), ((size - w) // 2, (size - h) // 2))
    return canvas


square(512, 0.84, white).convert("RGB").save(icons / "icon-512.png", optimize=True)
square(192, 0.84, white).convert("RGB").save(icons / "icon-192.png", optimize=True)
square(180, 0.84, white).convert("RGB").save(icons / "apple-touch-icon.png", optimize=True)
square(512, 0.66, white).convert("RGB").save(icons / "icon-maskable-512.png", optimize=True)  # Android circle-safe

# Favicon: the full logo is unreadable at 16-32px, so use just "NINI",
# found as the solid block in the middle band (clear of the map outline).
a = white.getchannel("A")
W, H = white.size
bx0, by0 = int(W * 0.15), int(H * 0.33)
bx = a.crop((bx0, by0, int(W * 0.72), int(H * 0.70))).getbbox()
nini = white.crop((bx0 + bx[0], by0 + bx[1], bx0 + bx[2], by0 + bx[3]))
square(256, 0.9, nini).save(root / "public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
square(32, 0.9, nini).save(icons / "icon-32.png")
print(f"Done. Logo is {dark.width}x{dark.height}; check width/height in src/app/[locale]/page.tsx.")
