"""Convert XO Rivals circular icon into a square app icon + regenerate layout assets."""
from __future__ import annotations

import math
from importlib.machinery import SourceFileLoader
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "public" / "games"
g = SourceFileLoader(
    "generate_game_images",
    str(ROOT / "scripts" / "generate-game-images.py"),
).load_module()


def make_square_icon(src_path: Path) -> tuple[Image.Image, Image.Image]:
    src = Image.open(src_path).convert("RGBA")
    w, h = src.size
    px = src.load()

    navy = src.getpixel((w // 2, max(0, h // 2 - 180)))[:3]
    cx, cy = (w - 1) / 2, (h - 1) / 2

    max_r = 0.0
    for y in range(h):
        for x in range(w):
            r, gcol, b, _a = px[x, y]
            if r + gcol + b > 40:
                dist = math.hypot(x - cx, y - cy)
                if dist > max_r:
                    max_r = dist

    target_r = min(w, h) / 2 - 2
    scale = (target_r / max_r) if max_r else 1.0

    zoomed = src.resize((max(1, int(w * scale)), max(1, int(h * scale))), Image.Resampling.LANCZOS)
    zw, zh = zoomed.size
    left = (zw - w) // 2
    top = (zh - h) // 2
    cropped = zoomed.crop((left, top, left + w, top + h))
    cpx = cropped.load()

    master = Image.new("RGBA", (w, h))
    mpx = master.load()
    for y in range(h):
        for x in range(w):
            r, gcol, b, _a = cpx[x, y]
            if r + gcol + b < 35:
                mpx[x, y] = (*navy, 255)
            else:
                mpx[x, y] = (r, gcol, b, 255)

    icon = master.copy()
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, w - 1, h - 1), radius=int(w * 0.22), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(0.6))
    r, gcol, b, _a = icon.split()
    icon = Image.merge("RGBA", (r, gcol, b, mask))
    return icon, master


def main() -> None:
    circular = BASE / "xo-rivals-source.png"
    current = BASE / "xo-rivals.png"
    sample = Image.open(current).convert("RGBA").getpixel((0, 0))

    if sample[0] + sample[1] + sample[2] < 30:
        Image.open(current).save(circular)
        source = circular
    elif circular.exists():
        source = circular
    else:
        source = current

    icon, master = make_square_icon(source)
    icon_path = BASE / "xo-rivals-icon.png"
    master_path = BASE / "xo-rivals.png"
    master.convert("RGB").save(master_path, "PNG", optimize=True)

    g.OUT_DIR = BASE
    preset = g.PRESETS["xo-rivals"]
    g.generate_all(
        "xo-rivals",
        master_path,
        preset["bg_top"],
        preset["bg_bottom"],
        preset["glow"],
    )

    # Keep the rounded transparent icon (generator overwrites with opaque square)
    icon.save(icon_path, "PNG", optimize=True)
    print(f"Saved {icon_path} {icon.size} {icon.mode}")

    for name in [
        "xo-rivals-icon.png",
        "xo-rivals-hero.jpg",
        "xo-rivals-card.jpg",
        "xo-rivals-tile.jpg",
        "xo-rivals-panel.jpg",
    ]:
        im = Image.open(BASE / name)
        print(name, im.size, im.mode, "corner", im.convert("RGBA").getpixel((0, 0)))


if __name__ == "__main__":
    main()
