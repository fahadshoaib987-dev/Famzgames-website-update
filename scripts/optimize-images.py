from PIL import Image
from pathlib import Path

games = Path(r"C:\Users\zarno\Downloads\Famzgames-website-1-main\Famzgames-website-1-main\public\games")
logo = Path(r"C:\Users\zarno\Downloads\Famzgames-website-1-main\Famzgames-website-1-main\public\logo.png")


def optimize_png(path, max_size=320):
    before = path.stat().st_size
    im = Image.open(path).convert("RGBA")
    im.thumbnail((max_size, max_size), Image.Resampling.LANCZOS)
    tmp = path.with_suffix(".tmp.png")
    im.save(tmp, format="PNG", optimize=True)
    after = tmp.stat().st_size
    if after < before:
        tmp.replace(path)
        print(f"{path.name}: {before/1024:.1f}KB -> {after/1024:.1f}KB")
    else:
        tmp.unlink(missing_ok=True)
        print(f"{path.name}: kept {before/1024:.1f}KB")


for p in games.glob("*-icon.png"):
    optimize_png(p, max_size=320)

before = logo.stat().st_size
im = Image.open(logo).convert("RGBA")
im.thumbnail((360, 120), Image.Resampling.LANCZOS)
im.save(logo, format="PNG", optimize=True)
print(f"logo.png: {before/1024:.1f}KB -> {logo.stat().st_size/1024:.1f}KB")
