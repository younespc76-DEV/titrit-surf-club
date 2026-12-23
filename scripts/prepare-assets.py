import json
import math
import os
import random
import subprocess
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

ROOT = Path(r"c:\Users\user\Documents\Project\TITRIT-SURF-CLUB")
ARTIFACT_DIR = Path(r"C:\Users\user\.gemini\antigravity\brain\8f6e4824-335c-4249-b388-aeecae796540")
IMG_DIR = ROOT / "public" / "images"
VID_DIR = ROOT / "public" / "videos"
IMG_DIR.mkdir(parents=True, exist_ok=True)
VID_DIR.mkdir(parents=True, exist_ok=True)

GENERATED_MAP = [
    ("hero_atlantic_surf_1798043129030.jpg", "hero-atlantic-surf.webp", 1600, True),
    ("hero_coastline_sunset_1798043130029.jpg", "hero-coastline-sunset.webp", 1600, True),
    ("brand_amazigh_coast_1798043131390.jpg", "brand-amazigh-coast.webp", 1100, False),
    ("stay_dormitory_concept_1798043129289.jpg", "stay-dormitory-concept.webp", 1200, False),
    ("stay_private_double_concept_1798043129940.jpg", "stay-private-double-concept.webp", 1200, False),
    ("stay_twin_room_concept_1798043233759.jpg", "stay-twin-room-concept.webp", 1200, False),
    ("stay_premium_suite_concept_1798043233049.jpg", "stay-premium-suite-concept.webp", 1200, False),
    ("stay_communal_lounge_concept_1798043235249.jpg", "stay-communal-lounge-concept.webp", 1400, False),
    ("stay_rooftop_terrace_concept_1798043131572.jpg", "stay-rooftop-terrace-concept.webp", 1400, False),
    ("surf_beginner_lessons_1798043241511.jpg", "surf-beginner-lessons.webp", 1100, False),
    ("surf_intermediate_coaching_1798043247983.jpg", "surf-intermediate-coaching.webp", 1100, False),
    ("surf_advanced_guiding_1798043262922.jpg", "surf-advanced-guiding.webp", 1500, False),
    ("surf_board_quiver_1798043244718.jpg", "surf-board-quiver.webp", 1200, False),
]

def convert_image(src: Path, dst: Path, max_w: int, quality: int = 84):
    with Image.open(src) as img:
        img = img.convert("RGB")
        w, h = img.size
        if w > max_w:
            nh = int(h * (max_w / w))
            img = img.resize((max_w, nh), Image.Resampling.LANCZOS)
        img.save(dst, "WEBP", quality=quality, method=6)
        return img.size, dst.stat().st_size

print("=== Converting generated original brand/concept assets ===")
for src_name, dst_name, max_w, _ in GENERATED_MAP:
    src = ARTIFACT_DIR / src_name
    dst = IMG_DIR / dst_name
    if not src.exists():
        print(f"MISSING: {src}")
        continue
    size, fsize = convert_image(src, dst, max_w)
    print(f"OK {dst_name}: {size[0]}x{size[1]} ({fsize // 1024} KB)")

# Create Midnight Starry Atlantic CTA image graded from our original coastline sunset
print("=== Creating Sunset-to-Midnight Atlantic CTA artwork ===")
coast_src = ARTIFACT_DIR / "hero_coastline_sunset_1798043130029.jpg"
with Image.open(coast_src) as base:
    base = base.convert("RGB")
    w, h = base.size
    if w > 1600:
        h = int(h * (1600 / w))
        w = 1600
        base = base.resize((w, h), Image.Resampling.LANCZOS)
    # Darken and shift tone toward Midnight Blue (#17252B) with warm horizon dusk glow
    base = ImageEnhance.Brightness(base).enhance(0.42)
    base = ImageEnhance.Color(base).enhance(0.75)
    base = ImageEnhance.Contrast(base).enhance(1.15)
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    for y in range(h):
        t = y / max(1, h - 1)
        if t < 0.55:
            # Midnight sky gradient
            alpha = int(215 - t * 140)
            odraw.line([(0, y), (w, y)], fill=(18, 32, 40, alpha))
        elif t < 0.72:
            # Subtle warm terracotta horizon trace
            band = 1.0 - abs((t - 0.63) / 0.09)
            odraw.line([(0, y), (w, y)], fill=(168, 86, 52, int(48 * max(0, band))))
        else:
            # Deep Atlantic midnight sea
            alpha = int(125 + (t - 0.72) * 260)
            odraw.line([(0, y), (w, y)], fill=(14, 30, 38, min(215, alpha)))
    # Crisp subtle stars in upper sky
    rng = random.Random(42)
    for _ in range(130):
        sx = rng.randint(12, w - 12)
        sy = rng.randint(10, int(h * 0.50))
        r = rng.choice([1, 1, 1, 2])
        bright = rng.randint(135, 245)
        star_col = (248, 232, 194, bright) if rng.random() > 0.35 else (233, 182, 92, bright)
        odraw.ellipse((sx - r, sy - r, sx + r, sy + r), fill=star_col)
    # One brighter four-point Ouazzi guiding star high right-of-center
    tx, ty = int(w * 0.72), int(h * 0.22)
    odraw.polygon(
        [(tx, ty - 14), (tx + 3, ty - 3), (tx + 14, ty), (tx + 3, ty + 3),
         (tx, ty + 14), (tx - 3, ty + 3), (tx - 14, ty), (tx - 3, ty - 3)],
        fill=(233, 182, 92, 235),
    )
    composed = Image.alpha_composite(base.convert("RGBA"), overlay).convert("RGB")
    cta_path = IMG_DIR / "cta-night-atlantic.webp"
    composed.save(cta_path, "WEBP", quality=85, method=6)
    print(f"OK cta-night-atlantic.webp: {w}x{h} ({cta_path.stat().st_size // 1024} KB)")

# Fetch verified Wikimedia Commons real Morocco photographs
WIKI_TARGETS = [
    ("File:Paradise_valley.JPG", "explore-paradise-valley.webp"),
    ("File:Imsouane_bay_Morocco_5.jpg", "explore-imsouane-bay.webp"),
    ("File:Moroccan_Mint_Tea_-_1.jpg", "lifestyle-tea-culture.webp"),
    ("File:Moroccan_Breakfast.jpg", "lifestyle-moroccan-breakfast.webp"),
    ("File:Taghazout_beach_sunset.jpg", "explore-taghazout-sunset.webp"),
]

HEADERS = {"User-Agent": "OuazziSurfClubWebProject/1.0 (https://ouazzi.local; asset-audit)"}
wiki_manifest = []

print("=== Fetching verified Wikimedia Commons photographs ===")
for title, out_name in WIKI_TARGETS:
    try:
        q = urllib.parse.urlencode({
            "action": "query",
            "titles": title,
            "prop": "imageinfo",
            "iiprop": "url|extmetadata",
            "iiurlwidth": "1400",
            "format": "json",
        })
        api_url = f"https://commons.wikimedia.org/w/api.php?{q}"
        req = urllib.request.Request(api_url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        pages = data.get("query", {}).get("pages", {})
        page = next(iter(pages.values()))
        ii = page.get("imageinfo", [{}])[0]
        meta = ii.get("extmetadata", {})
        lic = meta.get("LicenseShortName", {}).get("value", "Unknown")
        lic_url = meta.get("LicenseUrl", {}).get("value", "")
        artist = meta.get("Artist", {}).get("value", "Wikimedia Commons contributor")
        # Strip simple HTML tags from artist
        import re
        artist_clean = re.sub(r"<[^>]+>", "", artist).strip()
        img_url = ii.get("thumburl") or ii.get("url")
        page_url = ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title)}"
        if not img_url:
            print(f"SKIP {title}: no image url")
            continue
        # Ensure commercially permitted license
        allowed = any(k in lic.upper() for k in ["CC BY", "CC0", "PUBLIC DOMAIN", "PD", "GFDL"]) and "NC" not in lic.upper()
        if not allowed:
            print(f"REJECT {title}: license '{lic}' not verified commercial")
            continue
        tmp_path = ROOT / "public" / "images" / f"_tmp_{out_name}.jpg"
        ireq = urllib.request.Request(img_url, headers=HEADERS)
        with urllib.request.urlopen(ireq, timeout=25) as iresp:
            tmp_path.write_bytes(iresp.read())
        dst = IMG_DIR / out_name
        size, fsize = convert_image(tmp_path, dst, 1400, quality=83)
        tmp_path.unlink(missing_ok=True)
        print(f"OK {out_name}: {size[0]}x{size[1]} ({fsize // 1024} KB) | {lic} | {artist_clean}")
        wiki_manifest.append({
            "file": f"public/images/{out_name}",
            "title": title,
            "source_url": page_url,
            "artist": artist_clean,
            "license": lic,
            "license_url": lic_url,
        })
    except Exception as exc:
        print(f"ERROR {title}: {exc}")

(ROOT / "scripts" / "wikimedia_manifest.json").write_text(json.dumps(wiki_manifest, indent=2), encoding="utf-8")

# Create lightweight looping muted Atlantic hero video via FFmpeg (MP4 + WebM + Poster)
print("=== Building optimized muted Atlantic hero video reel ===")
f1 = str(IMG_DIR / "hero-atlantic-surf.webp")
f2 = str(IMG_DIR / "hero-coastline-sunset.webp")
mp4_out = str(VID_DIR / "hero-atlantic.mp4")
webm_out = str(VID_DIR / "hero-atlantic.webm")

# 10-second gentle cinematic Ken Burns two-shot crossfade loop (1280x720, 24fps, muted)
filter_complex = (
    "[0:v]scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,"
    "zoompan=z='min(zoom+0.00055,1.10)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=144:s=1280x720:fps=24,format=yuv420p[v0];"
    "[1:v]scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,"
    "zoompan=z='if(lte(zoom,1.0),1.10,max(1.0,zoom-0.00055))':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=144:s=1280x720:fps=24,format=yuv420p[v1];"
    "[v0][v1]xfade=transition=fade:duration=1.2:offset=4.8[vout]"
)

subprocess.run([
    "ffmpeg", "-y", "-i", f1, "-i", f2,
    "-filter_complex", filter_complex,
    "-map", "[vout]", "-an",
    "-c:v", "libx264", "-preset", "medium", "-crf", "26",
    "-movflags", "+faststart", "-pix_fmt", "yuv420p",
    mp4_out
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

subprocess.run([
    "ffmpeg", "-y", "-i", mp4_out, "-an",
    "-c:v", "libvpx-vp9", "-crf", "34", "-b:v", "0", "-deadline", "good", "-cpu-used", "4",
    webm_out
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

print(f"OK hero-atlantic.mp4 ({Path(mp4_out).stat().st_size // 1024} KB)")
print(f"OK hero-atlantic.webm ({Path(webm_out).stat().st_size // 1024} KB)")
