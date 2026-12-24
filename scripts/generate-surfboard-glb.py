"""
Generates Concept A's custom sculpted 3D TITRIT SURF CLUB mid-length twin/thruster surfboard
as a spec-compliant binary glTF 2.0 (.glb) model matching Concept A's exact visual identity:
- Cream / Off-White body (#FAF8F3)
- Deep Atlantic Blue nose dip (#123F49)
- Terracotta twin vertical racing stripes (#C66B43)
- Midnight Blue Amazigh geometric diamond waist band (#17252B) with Starlight Gold diamonds (#E9B65C)
- Sculpted Starlight Gold four-point Titrit star (#E9B65C)
- Bold Space-Grotesk-style TITRIT wordmark
- Matching Warm Sand studio static fallback (public/images/surfboard-static.webp)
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

SANS_BOLD = [
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
]

def build_surfboard_texture():
    W, H = 1024, 1024
    # Crisp Concept A Off-White (#FAF8F3) resin body
    img = Image.new("RGB", (W, H), (250, 248, 243))
    draw = ImageDraw.Draw(img)

    # Subtle woven fiberglass sheen lines
    for y in range(0, H, 8):
        draw.line([(0, y), (W, y)], fill=(246, 243, 236), width=1)

    # Left half: DECK (0..512), Right half: BOTTOM (512..1024)
    # v=0 is nose (y=0), v=1 is tail (y=1024)
    for half_idx, cx in enumerate([256, 768]):
        x0 = half_idx * 512
        x1 = x0 + 512

        # 1. Atlantic Blue Nose Dip (#123F49) matching Concept A SVG (top ~24% of length)
        draw.rectangle([x0, 0, x1, 248], fill=(18, 63, 73))
        # Fine Starlight Gold separator hairline at bottom of nose dip
        draw.rectangle([x0, 246, x1, 252], fill=(233, 182, 92))

        # 2. Terracotta Twin Racing Stripes (#C66B43) running nose-dip to tail
        draw.rectangle([cx - 28, 252, cx - 10, H], fill=(198, 107, 67))
        draw.rectangle([cx + 10, 252, cx + 28, H], fill=(198, 107, 67))

        # 3. Midnight Blue Amazigh Geometric Diamond Waist Band (#17252B)
        band_y0, band_y1 = 492, 548
        draw.rectangle([x0, band_y0, x1, band_y1], fill=(23, 37, 43))
        my = (band_y0 + band_y1) // 2
        for dx in range(x0 + 36, x1 - 24, 56):
            draw.polygon(
                [(dx, my - 15), (dx + 18, my), (dx, my + 15), (dx - 18, my)],
                fill=(233, 182, 92),
            )
            draw.polygon(
                [(dx, my - 6), (dx + 7, my), (dx, my + 6), (dx - 7, my)],
                fill=(23, 37, 43),
            )

        # 4. Sculpted Starlight Gold Four-Point Titrit Star centered above waist band (y ~ 372)
        sy = 374
        R = 64 if half_idx == 0 else 50
        r = 14 if half_idx == 0 else 11
        star_pts = [
            (cx, sy - R), (cx + r, sy - r), (cx + R, sy), (cx + r, sy + r),
            (cx, sy + R), (cx - r, sy + r), (cx - R, sy), (cx - r, sy - r),
        ]
        # Subtle dark halo outline behind gold star so it pops cleanly over the terracotta stripes
        draw.polygon(star_pts, fill=(233, 182, 92), outline=(23, 37, 43))
        # Crisp interior fill
        r_in = 5
        draw.ellipse([cx - r_in, sy - r_in, cx + r_in, sy + r_in], fill=(250, 248, 243))

        # 5. Bold TITRIT Wordmark below waist band (y ~ 668) on Deck
        if half_idx == 0:
            # Clean cream nameplate clearing the terracotta stripes right behind the wordmark
            draw.rectangle([cx - 118, 646, cx + 118, 718], fill=(250, 248, 243))
            f_title = load_font(SANS_BOLD, 48)
            title = "T I T R I T"
            bbox = draw.textbbox((0, 0), title, font=f_title)
            tw = bbox[2] - bbox[0]
            draw.text((cx - tw / 2, 654), title, fill=(18, 63, 73), font=f_title)

        # Subtle Midnight Blue outer rail pinline for crisp editorial contour
        draw.rectangle([x0 + 22, 0, x0 + 30, H], fill=(23, 37, 43))
        draw.rectangle([x1 - 30, 0, x1 - 22, H], fill=(23, 37, 43))

    tex_webp = TEX_DIR / "titrit-surfboard-albedo.webp"
    img.save(tex_webp, "WEBP", quality=90, method=6)
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    return buf.getvalue()

def board_half_width(t: float) -> float:
    if t <= 0.0001 or t >= 0.9999:
        return 0.0
    nose_shape = math.sin(math.pi * (t ** 0.78))
    tail_taper = 1.0 - 0.16 * (t ** 2.6)
    return 0.275 * (nose_shape ** 0.82) * tail_taper

def board_thickness(t: float) -> float:
    if t <= 0.0001 or t >= 0.9999:
        return 0.002
    base = math.sin(math.pi * (t ** 0.85))
    return 0.036 * (base ** 0.65) + 0.003

def board_rocker(t: float) -> float:
    nose_rocker = 0.092 * ((max(0.0, 0.55 - t) / 0.55) ** 2.6)
    tail_rocker = 0.040 * ((max(0.0, t - 0.52) / 0.48) ** 2.4)
    return nose_rocker + tail_rocker

def build_surfboard_mesh():
    positions, normals, uvs, indices = [], [], [], []
    LENGTH = 2.24
    N_LEN = 56
    N_RAD = 28

    def eval_point(t: float, theta: float):
        y = (0.5 - t) * LENGTH
        hw = board_half_width(t)
        ht = board_thickness(t)
        rk = board_rocker(t)
        c, s = math.cos(theta), math.sin(theta)
        x = hw * c
        z = rk + ht * (s ** 0.78) if s >= 0 else rk - ht * 0.72 * ((-s) ** 0.86)
        return (x, y, z)

    for side in range(2):
        base_idx = len(positions)
        half_steps = N_RAD // 2
        for i in range(N_LEN + 1):
            t = i / N_LEN
            for j in range(half_steps + 1):
                frac = j / half_steps
                theta = frac * math.pi if side == 0 else math.pi + frac * math.pi
                p = eval_point(t, theta)
                positions.append(p)

                eps_t, eps_a = 0.004, 0.02
                pt = eval_point(min(1.0, t + eps_t), theta)
                pb = eval_point(max(0.0, t - eps_t), theta)
                pa = eval_point(t, theta + eps_a)
                pm = eval_point(t, theta - eps_a)
                dt = (pt[0] - pb[0], pt[1] - pb[1], pt[2] - pb[2])
                da = (pa[0] - pm[0], pa[1] - pm[1], pa[2] - pm[2])
                nx = da[1] * dt[2] - da[2] * dt[1]
                ny = da[2] * dt[0] - da[0] * dt[2]
                nz = da[0] * dt[1] - da[1] * dt[0]
                ln = math.sqrt(nx * nx + ny * ny + nz * nz) or 1.0
                nx, ny, nz = nx / ln, ny / ln, nz / ln
                if side == 0 and nz < -0.2:
                    nx, ny, nz = -nx, -ny, -nz
                if side == 1 and nz > 0.2:
                    nx, ny, nz = -nx, -ny, -nz
                normals.append((nx, ny, nz))

                x_norm = (p[0] / 0.275) * 0.5 + 0.5
                u = 0.03 + x_norm * 0.44 if side == 0 else 0.53 + (1.0 - x_norm) * 0.44
                uvs.append((u, t))

        stride = half_steps + 1
        for i in range(N_LEN):
            for j in range(half_steps):
                a = base_idx + i * stride + j
                b, c, d = a + 1, a + stride, a + stride + 1
                indices.extend([a, c, b, b, c, d])

    # Sculpted Atlantic Blue twin + stabilizer fins
    def add_fin(cx_off, y_pos, cant_rad, scale=1.0):
        fin_base = len(positions)
        profile = [
            (0.068 * scale, 0.0), (0.026 * scale, -0.068 * scale),
            (-0.048 * scale, -0.118 * scale), (-0.074 * scale, -0.106 * scale),
            (-0.042 * scale, -0.042 * scale), (-0.056 * scale, 0.0),
        ]
        rk = board_rocker(0.5 - y_pos / LENGTH)
        z_root = rk - 0.014
        thick = 0.0046 * scale
        cos_c, sin_c = math.cos(cant_rad), math.sin(cant_rad)
        for side_sign in (-1, 1):
            for k, (ly, lz) in enumerate(profile):
                lx = side_sign * thick * (0.25 if k in (2, 3) else 1.0)
                rx = cx_off + lx * cos_c - lz * sin_c
                rz = z_root + lx * sin_c + lz * cos_c
                positions.append((rx, y_pos + ly, rz))
                normals.append((side_sign * cos_c, 0.0, side_sign * sin_c))
                # Map UVs onto Atlantic Blue nose dip color
                uvs.append((0.75, 0.12))
        n_p = len(profile)
        rb = fin_base + n_p
        for k in range(1, n_p - 1):
            indices.extend([fin_base, fin_base + k, fin_base + k + 1])
            indices.extend([rb, rb + k + 1, rb + k])
        for k in range(n_p):
            kn = (k + 1) % n_p
            indices.extend([fin_base + k, rb + k, fin_base + kn, fin_base + kn, rb + k, rb + kn])

    add_fin(0.0, -0.92, 0.0, scale=0.82)
    add_fin(-0.118, -0.78, -0.12, scale=1.0)
    add_fin(0.118, -0.78, 0.12, scale=1.0)
    return positions, normals, uvs, indices

def write_glb(path: Path, positions, normals, uvs, indices, png_bytes: bytes):
    pos_bytes = b"".join(struct.pack("<3f", *p) for p in positions)
    nrm_bytes = b"".join(struct.pack("<3f", *n) for n in normals)
    uv_bytes = b"".join(struct.pack("<2f", *u) for u in uvs)
    idx_bytes = b"".join(struct.pack("<I", i) for i in indices)

    def pad4(b: bytes, fill=b"\x00") -> bytes:
        rem = len(b) % 4
        return b if rem == 0 else b + fill * (4 - rem)

    pos_p, nrm_p, uv_p, idx_p, img_p = map(pad4, (pos_bytes, nrm_bytes, uv_bytes, idx_bytes, png_bytes))
    off_pos = 0
    off_nrm = len(pos_p)
    off_uv = off_nrm + len(nrm_p)
    off_idx = off_uv + len(uv_p)
    off_img = off_idx + len(idx_p)
    bin_blob = pos_p + nrm_p + uv_p + idx_p + img_p
    xs, ys, zs = [p[0] for p in positions], [p[1] for p in positions], [p[2] for p in positions]

    gltf = {
        "asset": {"version": "2.0", "generator": "TITRIT Concept A Surfboard Builder"},
        "scene": 0,
        "scenes": [{"name": "TitritSurfboardScene", "nodes": [0]}],
        "nodes": [{"name": "TitritSurfboard", "mesh": 0}],
        "meshes": [{
            "name": "TitritConceptASurfboard",
            "primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1, "TEXCOORD_0": 2}, "indices": 3, "material": 0}],
        }],
        "materials": [{
            "name": "TitritResinGloss",
            "pbrMetallicRoughness": {"baseColorTexture": {"index": 0}, "metallicFactor": 0.04, "roughnessFactor": 0.2},
            "doubleSided": True,
        }],
        "textures": [{"sampler": 0, "source": 0}],
        "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 33071, "wrapT": 33071}],
        "images": [{"bufferView": 4, "mimeType": "image/png", "name": "TitritBoardConceptA"}],
        "buffers": [{"byteLength": len(bin_blob)}],
        "bufferViews": [
            {"buffer": 0, "byteOffset": off_pos, "byteLength": len(pos_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": off_nrm, "byteLength": len(nrm_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": off_uv, "byteLength": len(uv_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": off_idx, "byteLength": len(idx_bytes), "target": 34963},
            {"buffer": 0, "byteOffset": off_img, "byteLength": len(png_bytes)},
        ],
        "accessors": [
            {"bufferView": 0, "componentType": 5126, "count": len(positions), "type": "VEC3",
             "min": [min(xs), min(ys), min(zs)], "max": [max(xs), max(ys), max(zs)]},
            {"bufferView": 1, "componentType": 5126, "count": len(normals), "type": "VEC3"},
            {"bufferView": 2, "componentType": 5126, "count": len(uvs), "type": "VEC2"},
            {"bufferView": 3, "componentType": 5125, "count": len(indices), "type": "SCALAR"},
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

def build_static_fallback(png_bytes: bytes):
    W, H = 760, 1080
    # Midnight Blue (#17252B) seamless Concept B nocturnal studio backdrop with subtle Atlantic radial glow
    bg = Image.new("RGBA", (W, H), (23, 37, 43, 255))
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    for r in range(360, 20, -14):
        alpha = int(28 * (1 - r / 360))
        gdraw.ellipse((W // 2 - r, H // 2 - int(r * 1.25), W // 2 + r, H // 2 + int(r * 1.25)), fill=(18, 63, 73, alpha))
    bg = Image.alpha_composite(bg, glow)
    tex = Image.open(io.BytesIO(png_bytes)).convert("RGBA")
    deck_crop = tex.crop((0, 0, 512, 1024))

    bw, bh = 290, 920
    board_canvas = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    mask = Image.new("L", (bw, bh), 0)
    mdraw = ImageDraw.Draw(mask)
    poly_l, poly_r = [], []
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
    bdraw = ImageDraw.Draw(board_canvas)
    bdraw.line(outline_poly + [outline_poly[0]], fill=(233, 182, 92, 190), width=3)

    rot_board = board_canvas.rotate(-6, resample=Image.Resampling.BICUBIC, expand=True)
    shadow = Image.new("RGBA", rot_board.size, (0, 0, 0, 0))
    s_alpha = rot_board.split()[3].point(lambda a: int(a * 0.45))
    shadow.paste((7, 13, 16, 255), (0, 0), s_alpha)
    shadow = shadow.filter(ImageFilter.GaussianBlur(26))

    px = (W - rot_board.width) // 2
    py = (H - rot_board.height) // 2
    bg.alpha_composite(shadow, (px + 18, py + 24))
    bg.alpha_composite(rot_board, (px, py))

    out = IMG_DIR / "surfboard-static.webp"
    bg.convert("RGB").save(out, "WEBP", quality=90, method=6)
    print(f"OK surfboard-static.webp (Concept B Midnight Atlantic): {W}x{H} ({out.stat().st_size // 1024} KB)")

if __name__ == "__main__":
    png_bytes = build_surfboard_texture()
    mesh = build_surfboard_mesh()
    write_glb(MODEL_DIR / "titrit-surfboard.glb", *mesh, png_bytes)
    build_static_fallback(png_bytes)
