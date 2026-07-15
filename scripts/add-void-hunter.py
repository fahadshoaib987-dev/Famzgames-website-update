from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(r"C:\Users\zarno\Downloads\Famzgames-website-1-main\Famzgames-website-1-main")
OUT = ROOT / "public" / "games"
SRC_WEBP = Path(r"D:\VoidHunter\app\src\main\res\mipmap-xxxhdpi\ic_launcher.webp")
SLUG = "void-hunter"

FORMATS = {
    "hero": (1280, 800, 0.58, -20),
    "card": (960, 600, 0.62, -10),
    "tile": (720, 960, 0.72, 0),
    "panel": (1200, 750, 0.55, -15),
}


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def make_gradient(size, bg_top, bg_bottom):
    w, h = size
    img = Image.new("RGB", size)
    draw = ImageDraw.Draw(img)
    for y in range(h):
        t = y / max(h - 1, 1)
        draw.line([(0, y), (w, y)], fill=lerp(bg_top, bg_bottom, t))
    return img


def add_glow(base, cx, cy, radius, glow_rgba):
    glow = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(glow)
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=glow_rgba)
    glow = glow.filter(ImageFilter.GaussianBlur(radius // 2))
    return Image.alpha_composite(base.convert("RGBA"), glow).convert("RGB")


def make_brand_icon(size=512):
    """Purple/cyan Void Hunter mark if launcher is too small."""
    img = Image.new("RGBA", (size, size), (2, 4, 8, 255))
    draw = ImageDraw.Draw(img)
    # outer glow ring
    for i, alpha in ((0.92, 40), (0.78, 70), (0.62, 110)):
        r = int(size * i / 2)
        draw.ellipse(
            (size // 2 - r, size // 2 - r, size // 2 + r, size // 2 + r),
            outline=(139, 92, 246, alpha),
            width=max(2, size // 128),
        )
    # ship body
    cx, cy = size // 2, size // 2 + size // 28
    ship = [
        (cx, cy - size // 4),
        (cx + size // 5, cy + size // 6),
        (cx, cy + size // 14),
        (cx - size // 5, cy + size // 6),
    ]
    draw.polygon(ship, fill=(167, 139, 250, 255))
    # cockpit
    draw.ellipse(
        (cx - size // 18, cy - size // 12, cx + size // 18, cy + size // 36),
        fill=(6, 182, 212, 255),
    )
    # thruster
    draw.polygon(
        [
            (cx - size // 22, cy + size // 7),
            (cx + size // 22, cy + size // 7),
            (cx, cy + size // 3),
        ],
        fill=(245, 158, 11, 220),
    )
    return img


def composite_icon(canvas, icon, scale=0.62, y_offset=0):
    w, h = canvas.size
    target = int(min(w, h) * scale)
    icon_scaled = icon.resize((target, target), Image.Resampling.LANCZOS)
    x = (w - target) // 2
    y = (h - target) // 2 + y_offset
    canvas.paste(icon_scaled, (x, y), icon_scaled)
    return canvas


def main():
    OUT.mkdir(parents=True, exist_ok=True)

    launcher = Image.open(SRC_WEBP).convert("RGBA")
    # Upscale launcher onto purple padded canvas for crisp source
    icon = Image.new("RGBA", (512, 512), (2, 4, 8, 255))
    scaled = launcher.resize((420, 420), Image.Resampling.LANCZOS)
    icon.paste(scaled, ((512 - 420) // 2, (512 - 420) // 2), scaled)

    # Blend a subtle brand treatment if launcher looks empty/plain
    if sum(launcher.convert("L").getextrema()) < 40:
        icon = make_brand_icon(512)

    src = OUT / f"{SLUG}.png"
    icon.save(src, "PNG", optimize=True)
    icon_out = OUT / f"{SLUG}-icon.png"
    icon.save(icon_out, "PNG", optimize=True)
    print(f"Created {src}")
    print(f"Created {icon_out}")

    bg_top = (8, 6, 24)
    bg_bottom = (18, 8, 40)
    glow = (139, 92, 246, 95)

    for name, (width, height, scale, y_off) in FORMATS.items():
        canvas = make_gradient((width, height), bg_top, bg_bottom)
        glow_y = height // 2 + y_off
        canvas = add_glow(canvas, width // 2, glow_y, int(min(width, height) * 0.45), glow)
        canvas = composite_icon(canvas, icon, scale=scale, y_offset=y_off)
        out = OUT / f"{SLUG}-{name}.jpg"
        canvas.save(out, "JPEG", quality=90, optimize=True)
        print(f"Created {out}")


if __name__ == "__main__":
    main()
