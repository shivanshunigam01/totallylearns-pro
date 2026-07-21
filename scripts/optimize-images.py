"""Compress site images for PageSpeed (mobile + desktop)."""
from pathlib import Path
from PIL import Image

ROOT = Path(r"c:\Users\Shivanshu\Desktop\new\edj\edj\totallylearns-pro")


def save_webp_and_jpeg(src: Path, dest_stem: Path, max_side: int, quality: int = 78):
    img = Image.open(src).convert("RGB")
    img.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)
    webp = dest_stem.with_suffix(".webp")
    jpg = dest_stem.with_suffix(".jpg")
    img.save(webp, "WEBP", quality=quality, method=6)
    img.save(jpg, "JPEG", quality=quality, optimize=True)
    return webp.stat().st_size, jpg.stat().st_size


def save_png_transparent(src: Path, dest: Path, max_h: int):
    img = Image.open(src).convert("RGBA")
    w, h = img.size
    if h > max_h:
        nw = int(w * (max_h / h))
        img = img.resize((nw, max_h), Image.Resampling.LANCZOS)
    # Flatten near-empty alpha edges already transparent
    img.save(dest, "PNG", optimize=True)
    webp = dest.with_suffix(".webp")
    img.save(webp, "WEBP", quality=85, method=6)
    return dest.stat().st_size, webp.stat().st_size


# 1) Logo — display ~110px, keep 2x/3x
logo_src = ROOT / "src/assets/totallylearns-logo.png"
logo_png = ROOT / "src/assets/totallylearns-logo.png"
logo_public = ROOT / "public/images/logo.webp"
sizes = save_png_transparent(logo_src, logo_png, max_h=280)
logo_img = Image.open(logo_src).convert("RGBA")
logo_img.thumbnail((480, 280), Image.Resampling.LANCZOS)
logo_img.save(logo_public, "WEBP", quality=85, method=6)
print(f"logo png/webp: {sizes}, public webp={logo_public.stat().st_size}")

# 2) Favicon / apple touch — tiny
fav = Image.open(ROOT / "public/favicon.png").convert("RGBA")
for name, size in [("favicon.png", 64), ("apple-touch-icon.png", 180)]:
    out = ROOT / "public" / name
    f = fav.copy()
    f.thumbnail((size, size), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ox = (size - f.size[0]) // 2
    oy = (size - f.size[1]) // 2
    canvas.paste(f, (ox, oy), f)
    canvas.save(out, "PNG", optimize=True)
    print(f"{name}: {out.stat().st_size}")

# Also write small ico-compatible png overwrite favicon.ico as png copy is fine for modern browsers
fav64 = Image.open(ROOT / "public/favicon.png")
fav64.save(ROOT / "public/favicon.ico")

# 3) Hero + section jpgs
public_imgs = ROOT / "public/images"
hero = ROOT / "public/hero.jpg"
if hero.exists():
    w, j = save_webp_and_jpeg(hero, ROOT / "public/hero", 1200, 76)
    print(f"hero: webp={w} jpg={j}")

for path in sorted(public_imgs.glob("*.jpg")):
    w, j = save_webp_and_jpeg(path, path.with_suffix(""), 1000, 76)
    print(f"{path.name}: webp={w} jpg={j}")

# avatars smaller
for path in sorted(public_imgs.glob("avatar-*.jpg")):
    w, j = save_webp_and_jpeg(path, path.with_suffix(""), 256, 75)
    print(f"avatar {path.name}: webp={w} jpg={j}")

# certificate sample if huge
cert = public_imgs / "certificate-sample.png"
if cert.exists() and cert.stat().st_size > 200_000:
    img = Image.open(cert).convert("RGB")
    img.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
    img.save(cert.with_suffix(".jpg"), "JPEG", quality=78, optimize=True)
    img.save(cert.with_suffix(".webp"), "WEBP", quality=78, method=6)
    print(f"certificate compressed jpg={cert.with_suffix('.jpg').stat().st_size}")

print("DONE")
