"""
Renders crisp high-DPI transparent PNG brand logo assets, favicon.ico,
apple-touch-icon.png, social-avatar.png (1080x1080), and og-image.png (1200x630)
for OUAZZI SURF CLUB using Pillow vector geometry + Georgia/Segoe typography.
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(r"c:\Users\user\Documents\Project\TITRIT-SURF-CLUB")
BRAND_DIR = ROOT / "public" / "branding"
APP_DIR = ROOT / "src" / "app"
BRAND_DIR.mkdir(parents=True, exist_ok=True)

ATLANTIC = (18, 63, 73, 255)
SAND = (245, 239, 228, 255)
TERRACOTTA = (198, 107, 67, 255)
GOLD = (233, 182, 92, 255)
MIDNIGHT = (23, 37, 43, 255)
OFFWHITE = (250, 248, 243, 255)

def font(paths, size):
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

SERIF = [r"C:\Windows\Fonts\georgia.ttf", r"C:\Windows\Fonts\times.ttf"]
SANS = [r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"]
SANS_BOLD = [r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"]

def draw_star(draw, cx, cy, R, r, fill):
    pts = [
        (cx, cy - R), (cx + r, cy - r), (cx + R, cy), (cx + r, cy + r),
        (cx, cy + R), (cx - r, cy + r), (cx - R, cy), (cx - r, cy - r),
    ]
    draw.polygon(pts, fill=fill)

def draw_diamond(draw, cx, cy, r, fill):
    draw.polygon([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], fill=fill)

def draw_wave(draw, x0, x1, y, amp, phase, width, color):
    pts = []
    steps = 60
    for i in range(steps + 1):
        t = i / steps
        x = x0 + (x1 - x0) * t
        yy = y + math.sin(t * math.pi * 2.1 + phase) * amp
        pts.append((x, yy))
    draw.line(pts, fill=color, width=width, joint="curve")

def draw_emblem(draw, ox, oy, s, palette):
    """Draws the OUAZZI emblem at origin (ox, oy) scaled by s (base 120x120)."""
    arch_col, dia_col, star_col, dot_col, wave1_col, wave2_col, base_col = palette
    # Amazigh arch facets
    draw.line([(ox + 22 * s, oy + 60 * s), (ox + 50 * s, oy + 32 * s)], fill=arch_col, width=max(2, int(2.2 * s)))
    draw.line([(ox + 98 * s, oy + 60 * s), (ox + 70 * s, oy + 32 * s)], fill=arch_col, width=max(2, int(2.2 * s)))
    # Flanking diamonds
    draw_diamond(draw, ox + 26 * s, oy + 44 * s, 4.2 * s, dia_col)
    draw_diamond(draw, ox + 94 * s, oy + 44 * s, 4.2 * s, dia_col)
    # 4-point Ouazzi star
    draw_star(draw, ox + 60 * s, oy + 44 * s, 30 * s, 6.2 * s, star_col)
    r_dot = 3 * s
    draw.ellipse([ox + 60 * s - r_dot, oy + 44 * s - r_dot, ox + 60 * s + r_dot, oy + 44 * s + r_dot], fill=dot_col)
    # Twin Atlantic waves
    draw_wave(draw, ox + 16 * s, ox + 104 * s, oy + 81 * s, 7 * s, 0.3, max(3, int(4.2 * s)), wave1_col)
    draw_wave(draw, ox + 26 * s, ox + 98 * s, oy + 95 * s, 5.5 * s, 0.6, max(2, int(3.2 * s)), wave2_col)
    # Base diamond
    draw_diamond(draw, ox + 60 * s, oy + 107 * s, 3.8 * s, base_col)

PAL_COLOR = ((18, 63, 73, 120), TERRACOTTA, GOLD, OFFWHITE, ATLANTIC, TERRACOTTA, ATLANTIC)
PAL_LIGHT = ((250, 248, 243, 120), GOLD, GOLD, MIDNIGHT, OFFWHITE, GOLD, OFFWHITE)
PAL_DARK = ((23, 37, 43, 120), TERRACOTTA, MIDNIGHT, GOLD, ATLANTIC, TERRACOTTA, MIDNIGHT)
PAL_MONO_DARK = ((23, 37, 43, 130), MIDNIGHT, MIDNIGHT, (0, 0, 0, 0), MIDNIGHT, MIDNIGHT, MIDNIGHT)
PAL_MONO_LIGHT = ((250, 248, 243, 130), OFFWHITE, OFFWHITE, (0, 0, 0, 0), OFFWHITE, OFFWHITE, OFFWHITE)

def render_primary_lockup(filename, palette, text_col, sub_col):
    W, H = 1200, 320
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    draw_emblem(d, 26, 26, 2.2, palette)
    d.line([(326, 68), (326, 252)], fill=(text_col[0], text_col[1], text_col[2], 65), width=2)
    f_main = font(SERIF, 114)
    f_sub = font(SANS_BOLD, 30)
    d.text((374, 62), "O U A Z Z I", fill=text_col, font=f_main)
    d.text((380, 206), "S U R F   C L U B   ·   T A G H A Z O U T", fill=sub_col, font=f_sub)
    img.save(BRAND_DIR / filename, "PNG")

def render_horizontal(filename):
    W, H = 1120, 220
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    draw_emblem(d, 16, 16, 1.56, PAL_COLOR)
    f_main = font(SERIF, 84)
    f_sub = font(SANS_BOLD, 24)
    d.text((236, 36), "O U A Z Z I", fill=MIDNIGHT, font=f_main)
    d.text((240, 140), "S U R F   C L U B   ·   M O R O C C O", fill=ATLANTIC, font=f_sub)
    img.save(BRAND_DIR / filename, "PNG")

def render_vertical(filename):
    W, H = 800, 680
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    draw_emblem(d, 250, 28, 2.5, PAL_COLOR)
    f_main = font(SERIF, 108)
    f_sub = font(SANS_BOLD, 28)
    t1 = "O U A Z Z I"
    b1 = d.textbbox((0, 0), t1, font=f_main)
    d.text(((W - (b1[2] - b1[0])) / 2, 365), t1, fill=MIDNIGHT, font=f_main)
    t2 = "S U R F   C L U B"
    b2 = d.textbbox((0, 0), t2, font=f_sub)
    d.text(((W - (b2[2] - b2[0])) / 2, 505), t2, fill=ATLANTIC, font=f_sub)
    d.line([(230, 560), (570, 560)], fill=(198, 107, 67, 130), width=2)
    t3 = "T A G H A Z O U T ,   M O R O C C O"
    f_sm = font(SANS, 21)
    b3 = d.textbbox((0, 0), t3, font=f_sm)
    d.text(((W - (b3[2] - b3[0])) / 2, 584), t3, fill=TERRACOTTA, font=f_sm)
    img.save(BRAND_DIR / filename, "PNG")

def render_icon(filename, palette, size=512):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    draw_emblem(d, size * 0.05, size * 0.05, (size * 0.9) / 120.0, palette)
    img.save(BRAND_DIR / filename, "PNG")
    return img

def render_social_avatar():
    S = 1080
    img = Image.new("RGBA", (S, S), MIDNIGHT)
    d = ImageDraw.Draw(img)
    # Subtle concentric starlight border
    d.rectangle([48, 48, S - 48, S - 48], outline=(233, 182, 92, 95), width=3)
    draw_emblem(d, 210, 125, 5.5, PAL_LIGHT)
    f_main = font(SERIF, 104)
    f_sub = font(SANS_BOLD, 28)
    t1 = "O U A Z Z I"
    b1 = d.textbbox((0, 0), t1, font=f_main)
    d.text(((S - (b1[2] - b1[0])) / 2, 795), t1, fill=OFFWHITE, font=f_main)
    t2 = "S U R F   C L U B"
    b2 = d.textbbox((0, 0), t2, font=f_sub)
    d.text(((S - (b2[2] - b2[0])) / 2, 926), t2, fill=GOLD, font=f_sub)
    img.convert("RGB").save(BRAND_DIR / "social-avatar.png", "PNG", optimize=True)

def render_favicon_and_touch():
    # Apple touch icon 180x180
    img = Image.new("RGBA", (180, 180), MIDNIGHT)
    d = ImageDraw.Draw(img)
    draw_emblem(d, 15, 15, 1.25, PAL_LIGHT)
    img.save(BRAND_DIR / "apple-touch-icon.png", "PNG")
    # Multi-size favicon.ico
    ico_base = Image.new("RGBA", (256, 256), MIDNIGHT)
    idraw = ImageDraw.Draw(ico_base)
    draw_emblem(idraw, 18, 18, 1.83, PAL_LIGHT)
    ico_base.save(BRAND_DIR / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    # Also put favicon.ico in public/
    ico_base.save(ROOT / "public" / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])

def render_og_image():
    W, H = 1200, 630
    img = Image.new("RGBA", (W, H), MIDNIGHT)
    d = ImageDraw.Draw(img)
    # Atlantic to Midnight smooth diagonal gradient band
    for y in range(H):
        t = y / H
        r = int(18 * (1 - t) + 23 * t)
        g = int(63 * (1 - t) + 37 * t)
        b = int(73 * (1 - t) + 43 * t)
        d.line([(0, y), (W, y)], fill=(r, g, b, 255))
    # Subtle outer frame + Amazigh corner diamonds
    d.rectangle([36, 36, W - 36, H - 36], outline=(233, 182, 92, 110), width=2)
    for cx, cy in [(36, 36), (W - 36, 36), (36, H - 36), (W - 36, H - 36)]:
        draw_diamond(d, cx, cy, 8, GOLD)

    # Large emblem left side
    draw_emblem(d, 96, 138, 2.95, PAL_LIGHT)

    # Editorial typography right side
    f_eyebrow = font(SANS_BOLD, 20)
    f_title = font(SERIF, 82)
    f_slogan = font(SERIF, 36)
    f_sub = font(SANS, 22)

    d.text((500, 152), "T A G H A Z O U T ,   M O R O C C O", fill=GOLD, font=f_eyebrow)
    d.text((496, 198), "OUAZZI", fill=OFFWHITE, font=f_title)
    d.text((500, 294), "S U R F   C L U B", fill=SAND, font=font(SANS_BOLD, 26))
    d.line([(500, 348), (640, 348)], fill=TERRACOTTA, width=3)
    d.text((500, 376), "Follow your star. Ride your wave.", fill=OFFWHITE, font=f_slogan)
    d.text((500, 444), "An Atlantic escape with an Amazigh soul.", fill=(245, 239, 228, 210), font=f_sub)

    img.convert("RGB").save(BRAND_DIR / "og-image.png", "PNG", optimize=True)

if __name__ == "__main__":
    render_primary_lockup("ouazzi-logo-primary.png", PAL_COLOR, MIDNIGHT, ATLANTIC)
    render_primary_lockup("ouazzi-logo-light.png", PAL_LIGHT, OFFWHITE, SAND)
    render_primary_lockup("ouazzi-logo-dark.png", PAL_DARK, MIDNIGHT, MIDNIGHT)
    render_primary_lockup("ouazzi-logo-monochrome-dark.png", PAL_MONO_DARK, MIDNIGHT, MIDNIGHT)
    render_primary_lockup("ouazzi-logo-monochrome-light.png", PAL_MONO_LIGHT, OFFWHITE, OFFWHITE)
    render_horizontal("ouazzi-logo-horizontal.png")
    render_vertical("ouazzi-logo-vertical.png")
    render_icon("ouazzi-icon.png", PAL_COLOR, 512)
    render_icon("ouazzi-icon-light.png", PAL_LIGHT, 512)
    render_social_avatar()
    render_favicon_and_touch()
    render_og_image()
    print("OK rendered complete OUAZZI PNG brand suite, favicon.ico, social-avatar.png, and og-image.png")
