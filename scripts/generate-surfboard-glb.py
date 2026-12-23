"""
Generates an authentic, hydrodynamically sculpted 3D TITRIT SURF CLUB mid-length surfboard
as a spec-compliant binary glTF 2.0 (.glb) model with an embedded bespoke PBR deck/bottom
texture featuring Cream/Warm Sand resin, Atlantic Blue details, Terracotta Amazigh geometry,
a Starlight Gold four-point Titrit star, cedar stringer, and 3 sculpted thruster fins.

Also outputs a matching studio-lit static fallback image (public/images/surfboard-static.webp)
for low-power devices, non-WebGL browsers, and reduced-motion preferences.
"""
import io
import json
import math
import struct
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(r"c:\Users\user\Documents\Project\TITRIT-SURF-CLUB")
MODEL_DIR = ROOT / "public" / "models"
TEX_DIR = ROOT / "public" / "textures"
IMG_DIR = ROOT / "public" / "images"
MODEL_DIR.mkdir(parents=True, exist_ok=True)
TEX_DIR.mkdir(parents=True, exist_ok=True)
IMG_DIR.mkdir(parents=True, exist_ok=True)

def load_font(candidates, size):
    for p in candidates:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

SERIF_FONTS = [
    r"C:\Windows\Fonts\georgia.ttf",
    r"C:\Windows\Fonts\times.ttf",
]
SANS_FONTS = [
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\arial.ttf",
]

# ---------------------------------------------------------------------------
# 1. Generate bespoke 1024x1024 UV texture (left half = Deck, right half = Bottom)
# ---------------------------------------------------------------------------
def build_surfboard_texture():
    W, H = 1024, 1024
    # Cream warm sand base
    img = Image.new("RGB", (W, H), (245, 239, 228))
    draw = ImageDraw.Draw(img)

    # Subtle fiberglass weave texture grain
    for y in range(0, H, 6):
        draw.line([(0, y), (W, y)], fill=(241, 234, 222), width=1)

    # Left half: DECK (x in [0, 512]), Right half: BOTTOM (x in [512, 1024])
    # V coordinate: 0 = tail (top of image y=0), 1 = nose (bottom of image y=1024)
    # Wait: in glTF, UV (0,0) is top-left of PNG. Let's make v=0 = nose (y=0), v=1 = tail (y=H).

    for half_idx, cx in enumerate([256, 768]):
        x0 = half_idx * 512
        x1 = x0 + 512

        # Atlantic Blue lower tail resin dip (v from 0.72 to 1.0 -> y from 737 to 1024)
        draw.rectangle([x0, 738, x1, H], fill=(18, 63, 73))

        # Diagonal/arched Terracotta accent band above Atlantic tail dip
        draw.rectangle([x0, 686, x1, 738], fill=(198, 107, 67))
        # Fine Starlight Gold pinline separating cream and terracotta
        draw.rectangle([x0, 680, x1, 686], fill=(233, 182, 92))
        # Fine Warm Sand pinline between terracotta and Atlantic Blue
        draw.rectangle([x0, 736, x1, 742], fill=(245, 239, 228))

        # Minimal Amazigh geometric diamond band across the terracotta zone
        for dx in range(x0 + 32, x1 - 16, 48):
            my = 712
            draw.polygon([(dx, my - 13), (dx + 14, my), (dx, my + 13), (dx - 14, my)],
                         outline=(245, 239, 228), width=2)
            draw.polygon([(dx, my - 5), (dx + 5, my), (dx, my + 5), (dx - 5, my)],
                         fill=(233, 182, 92))

        # Subtle Atlantic Blue twin outer rail pinlines along the cream body
        draw.rectangle([x0 + 58, 0, x0 + 66, 680], fill=(18, 63, 73))
        draw.rectangle([x1 - 66, 0, x1 - 58, 680], fill=(18, 63, 73))
        # Delicate Terracotta inner pinline
        draw.rectangle([x0 + 72, 0, x0 + 76, 680], fill=(198, 107, 67))
        draw.rectangle([x1 - 76, 0, x1 - 72, 680], fill=(198, 107, 67))

        # Natural Moroccan Cedar central wood stringer
        draw.rectangle([cx - 5, 0, cx + 5, H], fill=(138, 92, 56))
        draw.rectangle([cx - 1, 0, cx + 1, H], fill=(168, 120, 78))

        # Upper nose Atlantic chevron crown (v ~ 0.14)
        draw.line([(cx - 95, 195), (cx, 120), (cx + 95, 195)], fill=(18, 63, 73), width=4)
        draw.line([(cx - 75, 206), (cx, 144), (cx + 75, 206)], fill=(198, 107, 67), width=2)

        # Signature Four-Point Titrit Star + Atlantic waves centered on upper-mid deck/bottom
        sy = 335 if half_idx == 0 else 415
        # Soft Atlantic halo circle on deck
        if half_idx == 0:
            draw.ellipse([cx - 88, sy - 88, cx + 88, sy + 88], fill=(23, 37, 43))
            draw.ellipse([cx - 82, sy - 82, cx + 82, sy + 82], outline=(233, 182, 92), width=2)
            star_fill = (233, 182, 92)
            center_dot = (23, 37, 43)
            wave_col = (245, 239, 228)
        else:
            draw.ellipse([cx - 66, sy - 66, cx + 66, sy + 66], outline=(18, 63, 73), width=3)
            star_fill = (233, 182, 92)
            center_dot = (245, 239, 228)
            wave_col = (18, 63, 73)

        # Sculpted 4-point star polygon
        R = 54 if half_idx == 0 else 42
        r = 12 if half_idx == 0 else 9
        pts = [
            (cx, sy - R),
            (cx + r, sy - r),
            (cx + R, sy),
            (cx + r, sy + r),
            (cx, sy + R),
            (cx - r, sy + r),
            (cx - R, sy),
            (cx - r, sy - r),
        ]
        draw.polygon(pts, fill=star_fill)
        draw.ellipse([cx - 4, sy - 4, cx + 4, sy + 4], fill=center_dot)

        # Stylized twin Atlantic waves under star
        wy = sy + (56 if half_idx == 0 else 48)
        wpts1 = [(cx - 46 + i * 2, wy + int(6 * math.sin(i * 0.22))) for i in range(47)]
        draw.line(wpts1, fill=wave_col, width=4)
        wpts2 = [(cx - 34 + i * 2, wy + 13 + int(5 * math.sin(i * 0.24 + 0.6))) for i in range(35)]
        draw.line(wpts2, fill=(198, 107, 67), width=3)

        # Clean TITRIT SURF CLUB typography on deck
        if half_idx == 0:
            f_title = load_font(SERIF_FONTS, 38)
            f_sub = load_font(SANS_FONTS, 15)
            title = "T I T R I T"
            bbox = draw.textbbox((0, 0), title, font=f_title)
            tw = bbox[2] - bbox[0]
            draw.text((cx - tw / 2, 476), title, fill=(23, 37, 43), font=f_title)

            sub = "S U R F   C L U B   ·   T A G H A Z O U T"
            sbbox = draw.textbbox((0, 0), sub, font=f_sub)
            sw = sbbox[2] - sbbox[0]
            draw.text((cx - sw / 2, 532), sub, fill=(18, 63, 73), font=f_sub)

            # Small golden diamond below wordmark
            draw.polygon([(cx, 566), (cx + 8, 574), (cx, 582), (cx - 8, 574)], fill=(233, 182, 92))

    # Save reference texture to public/textures and return compressed PNG bytes for GLB embedding
    tex_webp = TEX_DIR / "titrit-surfboard-albedo.webp"
    img.save(tex_webp, "WEBP", quality=88, method=6)
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    return buf.getvalue()

# ---------------------------------------------------------------------------
# 2. Parametric 3D Surfboard Mesh (Length 2.24m, Width 0.54m, Thickness 0.068m)
# ---------------------------------------------------------------------------
def board_half_width(t: float) -> float:
    """t=0 is nose (+Y), t=1 is tail (-Y). Smooth mid-length egg outline."""
    if t <= 0.0001 or t >= 0.9999:
        return 0.0
    # Smooth teardrop / classic single-to-thruster mid-length outline
    # Peak width around t = 0.44
    nose_shape = math.sin(math.pi * (t ** 0.78))
    tail_taper = 1.0 - 0.16 * (t ** 2.6)
    return 0.275 * (nose_shape ** 0.82) * tail_taper

def board_thickness(t: float) -> float:
    """Foil thickness profile along length."""
    if t <= 0.0001 or t >= 0.9999:
        return 0.002
    base = math.sin(math.pi * (t ** 0.85))
    return 0.036 * (base ** 0.65) + 0.003

def board_rocker(t: float) -> float:
    """Subtle nose & tail rocker curve (+Z is toward deck)."""
    nose_rocker = 0.095 * ((max(0.0, 0.55 - t) / 0.55) ** 2.6)
    tail_rocker = 0.042 * ((max(0.0, t - 0.52) / 0.48) ** 2.4)
    return nose_rocker + tail_rocker

def build_surfboard_mesh():
    positions = []
    normals = []
    uvs = []
    indices = []

    LENGTH = 2.26
    N_LEN = 56
    N_RAD = 28  # Around cross-section: 0..14 = deck (right->top->left), 14..28 = bottom (left->bottom->right)

    def eval_point(t: float, theta: float):
        y = (0.5 - t) * LENGTH
        hw = board_half_width(t)
        ht = board_thickness(t)
        rk = board_rocker(t)
        c = math.cos(theta)
        s = math.sin(theta)
        x = hw * c
        # Slight domed deck (s > 0) and gentle flat/subtle vee bottom (s < 0)
        if s >= 0:
            z = rk + ht * (s ** 0.78)
        else:
            z = rk - ht * 0.72 * ((-s) ** 0.86)
        return (x, y, z)

    # Create vertices cleanly for deck half and bottom half so UVs never seam-stretch
    for side in range(2):  # 0 = Deck (theta 0..pi), 1 = Bottom (theta pi..2pi)
        base_idx = len(positions)
        half_steps = N_RAD // 2
        for i in range(N_LEN + 1):
            t = i / N_LEN
            for j in range(half_steps + 1):
                frac = j / half_steps
                theta = frac * math.pi if side == 0 else math.pi + frac * math.pi
                p = eval_point(t, theta)
                positions.append(p)

                # Finite-difference normal
                eps_t = 0.004
                eps_a = 0.02
                t1 = min(1.0, t + eps_t)
                t0 = max(0.0, t - eps_t)
                pt = eval_point(t1, theta)
                pb = eval_point(t0, theta)
                pa = eval_point(t, theta + eps_a)
                pm = eval_point(t, theta - eps_a)

                # Tangent along length (decreasing y as t increases) and along theta
                dt = (pt[0] - pb[0], pt[1] - pb[1], pt[2] - pb[2])
                da = (pa[0] - pm[0], pa[1] - pm[1], pa[2] - pm[2])
                # Cross product da x dt -> outward normal
                nx = da[1] * dt[2] - da[2] * dt[1]
                ny = da[2] * dt[0] - da[0] * dt[2]
                nz = da[0] * dt[1] - da[1] * dt[0]
                ln = math.sqrt(nx * nx + ny * ny + nz * nz) or 1.0
                # Ensure outward orientation (deck points +Z, bottom points -Z)
                nx, ny, nz = nx / ln, ny / ln, nz / ln
                if side == 0 and nz < -0.2:
                    nx, ny, nz = -nx, -ny, -nz
                if side == 1 and nz > 0.2:
                    nx, ny, nz = -nx, -ny, -nz
                normals.append((nx, ny, nz))

                # Planar UV projection into left (deck) or right (bottom) half of texture
                x_norm = (p[0] / 0.275) * 0.5 + 0.5  # 0..1 across width
                if side == 0:
                    u = 0.03 + x_norm * 0.44
                else:
                    u = 0.53 + (1.0 - x_norm) * 0.44
                v = t
                uvs.append((u, v))

        stride = half_steps + 1
        for i in range(N_LEN):
            for j in range(half_steps):
                a = base_idx + i * stride + j
                b = a + 1
                c = a + stride
                d = c + 1
                indices.extend([a, c, b, b, c, d])

    # Add 3 sculpted thruster fins on the bottom (-Z) near tail
    def add_fin(cx_off, y_pos, cant_rad, scale=1.0):
        fin_base = len(positions)
        # Airfoil-like curved swept fin profile (4x2 extruded fin with thickness)
        # Profile points in (local_y along board, local_z sticking out -Z)
        profile = [
            (0.065 * scale, 0.0),
            (0.025 * scale, -0.065 * scale),
            (-0.045 * scale, -0.115 * scale),
            (-0.072 * scale, -0.105 * scale),
            (-0.042 * scale, -0.042 * scale),
            (-0.055 * scale, 0.0),
        ]
        rk = board_rocker(0.5 - y_pos / LENGTH)
        z_root = rk - 0.015
        thick = 0.0045 * scale
        cos_c = math.cos(cant_rad)
        sin_c = math.sin(cant_rad)

        # Build two side faces of fin + edge strip
        for side_sign in (-1, 1):
            for k, (ly, lz) in enumerate(profile):
                # Tapering thickness toward tip
                t_fac = 0.25 if k in (2, 3) else 1.0
                lx = side_sign * thick * t_fac
                # Apply cant rotation around Y
                rx = cx_off + lx * cos_c - lz * sin_c
                rz = z_root + lx * sin_c + lz * cos_c
                positions.append((rx, y_pos + ly, rz))
                normals.append((side_sign * cos_c, 0.0, side_sign * sin_c))
                # Map UVs onto Atlantic Blue tail area of texture so fins match!
                uvs.append((0.75, 0.88))

        n_p = len(profile)
        # Left face triangles (fan from 0)
        for k in range(1, n_p - 1):
            indices.extend([fin_base, fin_base + k, fin_base + k + 1])
        # Right face triangles (reversed winding)
        rb = fin_base + n_p
        for k in range(1, n_p - 1):
            indices.extend([rb, rb + k + 1, rb + k])
        # Stitch perimeter rim
        for k in range(n_p):
            kn = (k + 1) % n_p
            a, b = fin_base + k, fin_base + kn
            c, d = rb + k, rb + kn
            indices.extend([a, c, b, b, c, d])

    # Center rear fin + left/right canted thruster side fins
    add_fin(0.0, -0.92, 0.0, scale=1.0)
    add_fin(-0.115, -0.78, -0.12, scale=0.92)
    add_fin(0.115, -0.78, 0.12, scale=0.92)

    return positions, normals, uvs, indices

# ---------------------------------------------------------------------------
# 3. Pack into spec-compliant glTF 2.0 binary (.glb)
# ---------------------------------------------------------------------------
def write_glb(path: Path, positions, normals, uvs, indices, png_bytes: bytes):
    pos_bytes = b"".join(struct.pack("<3f", *p) for p in positions)
    nrm_bytes = b"".join(struct.pack("<3f", *n) for n in normals)
    uv_bytes = b"".join(struct.pack("<2f", *u) for u in uvs)
    idx_bytes = b"".join(struct.pack("<I", i) for i in indices)

    def pad4(b: bytes, fill=b"\x00") -> bytes:
        rem = len(b) % 4
        return b if rem == 0 else b + fill * (4 - rem)

    pos_p = pad4(pos_bytes)
    nrm_p = pad4(nrm_bytes)
    uv_p = pad4(uv_bytes)
    idx_p = pad4(idx_bytes)
    img_p = pad4(png_bytes)

    off_pos = 0
    off_nrm = off_pos + len(pos_p)
    off_uv = off_nrm + len(nrm_p)
    off_idx = off_uv + len(uv_p)
    off_img = off_idx + len(idx_p)
    bin_blob = pos_p + nrm_p + uv_p + idx_p + img_p

    xs = [p[0] for p in positions]
    ys = [p[1] for p in positions]
    zs = [p[2] for p in positions]

    gltf = {
        "asset": {
            "version": "2.0",
            "generator": "TITRIT SURF CLUB Parametric Surfboard Builder",
            "copyright": "TITRIT SURF CLUB — Original 3D Asset",
        },
        "scene": 0,
        "scenes": [{"name": "TitritSurfboardScene", "nodes": [0]}],
        "nodes": [{"name": "TitritSurfboard", "mesh": 0}],
        "meshes": [
            {
                "name": "TitritMidLengthSurfboard",
                "primitives": [
                    {
                        "attributes": {"POSITION": 0, "NORMAL": 1, "TEXCOORD_0": 2},
                        "indices": 3,
                        "material": 0,
                    }
                ],
            }
        ],
        "materials": [
            {
                "name": "TitritResinGloss",
                "pbrMetallicRoughness": {
                    "baseColorTexture": {"index": 0},
                    "metallicFactor": 0.04,
                    "roughnessFactor": 0.22,
                },
                "doubleSided": True,
            }
        ],
        "textures": [{"sampler": 0, "source": 0}],
        "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 33071, "wrapT": 33071}],
        "images": [{"bufferView": 4, "mimeType": "image/png", "name": "TitritBoardArtwork"}],
        "buffers": [{"byteLength": len(bin_blob)}],
        "bufferViews": [
            {"buffer": 0, "byteOffset": off_pos, "byteLength": len(pos_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": off_nrm, "byteLength": len(nrm_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": off_uv, "byteLength": len(uv_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": off_idx, "byteLength": len(idx_bytes), "target": 34963},
            {"buffer": 0, "byteOffset": off_img, "byteLength": len(png_bytes)},
        ],
        "accessors": [
            {
                "bufferView": 0,
                "componentType": 5126,
                "count": len(positions),
                "type": "VEC3",
                "min": [min(xs), min(ys), min(zs)],
                "max": [max(xs), max(ys), max(zs)],
            },
            {
                "bufferView": 1,
                "componentType": 5126,
                "count": len(normals),
                "type": "VEC3",
            },
            {
                "bufferView": 2,
                "componentType": 5126,
                "count": len(uvs),
                "type": "VEC2",
            },
            {
                "bufferView": 3,
                "componentType": 5125,
                "count": len(indices),
                "type": "SCALAR",
            },
        ],
    }

    json_bytes = pad4(json.dumps(gltf, separators=(",", ":")).encode("utf-8"), b" ")
    total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_blob)

    glb = bytearray()
    glb.extend(struct.pack("<4sII", b"glTF", 2, total_len))
    glb.extend(struct.pack("<I4s", len(json_bytes), b"JSON"))
    glb.extend(json_bytes)
    glb.extend(struct.pack("<I4s", len(bin_blob), b"BIN\x00"))
    glb.extend(bin_blob)

    path.write_bytes(bytes(glb))
    print(f"OK {path.name}: {len(positions)} verts, {len(indices)//3} tris, {len(glb)//1024} KB")

# ---------------------------------------------------------------------------
# 4. Generate matching studio static fallback render (public/images/surfboard-static.webp)
# ---------------------------------------------------------------------------
def build_static_fallback(png_bytes: bytes):
    W, H = 960, 1200
    bg = Image.new("RGBA", (W, H), (23, 37, 43, 255))
    bdraw = ImageDraw.Draw(bg)
    # Soft radial Atlantic studio spotlight
    for r in range(460, 20, -12):
        alpha = int(14 * (1 - r / 460))
        bdraw.ellipse([W // 2 - r, H // 2 - r, W // 2 + r, H // 2 + r],
                      fill=(18, 63, 73, 180 + alpha))

    # Render clean angled surfboard silhouette masked with exact deck texture
    tex = Image.open(io.BytesIO(png_bytes)).convert("RGBA")
    deck_crop = tex.crop((0, 0, 512, 1024))

    bw, bh = 300, 960
    board_canvas = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    mask = Image.new("L", (bw, bh), 0)
    mdraw = ImageDraw.Draw(mask)
    poly_l = []
    poly_r = []
    for step in range(81):
        t = step / 80
        hw = board_half_width(t) / 0.275 * (bw * 0.48)
        y = int(t * (bh - 1))
        poly_l.append((bw / 2 - hw, y))
        poly_r.append((bw / 2 + hw, y))
    outline_poly = poly_l + list(reversed(poly_r))
    mdraw.polygon(outline_poly, fill=255)

    deck_resized = deck_crop.resize((bw, bh), Image.Resampling.LANCZOS)
    board_canvas.paste(deck_resized, (0, 0), mask)

    # Subtle glossy studio specular highlight along left rail
    gloss = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(gloss)
    gdraw.ellipse([36, 90, 118, bh - 120], fill=(255, 255, 255, 42))
    gloss = gloss.filter(ImageFilter.GaussianBlur(18))
    board_canvas = Image.alpha_composite(board_canvas, Image.composite(gloss, Image.new("RGBA", (bw, bh), (0, 0, 0, 0)), mask))

    # Drop shadow and subtle 11-degree heroic tilt
    rot_board = board_canvas.rotate(-11, resample=Image.Resampling.BICUBIC, expand=True)
    shadow = Image.new("RGBA", rot_board.size, (0, 0, 0, 0))
    s_alpha = rot_board.split()[3].point(lambda a: int(a * 0.42))
    shadow.paste((8, 16, 20, 255), (0, 0), s_alpha)
    shadow = shadow.filter(ImageFilter.GaussianBlur(24))

    px = (W - rot_board.width) // 2
    py = (H - rot_board.height) // 2
    bg.alpha_composite(shadow, (px + 26, py + 34))
    bg.alpha_composite(rot_board, (px, py))

    out = IMG_DIR / "surfboard-static.webp"
    bg.convert("RGB").save(out, "WEBP", quality=88, method=6)
    print(f"OK surfboard-static.webp: {W}x{H} ({out.stat().st_size // 1024} KB)")

if __name__ == "__main__":
    png_bytes = build_surfboard_texture()
    mesh = build_surfboard_mesh()
    write_glb(MODEL_DIR / "titrit-surfboard.glb", *mesh, png_bytes)
    build_static_fallback(png_bytes)
