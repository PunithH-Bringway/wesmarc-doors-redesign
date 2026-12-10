#!/usr/bin/env python3
"""Turn Wesmarc's original renders into web-sized WebP files.

  python3 tools/web-images.py            # reads assets-inbox/originals/, writes assets-inbox/web/

Outputs (targets from docs/live-site-changes-dec-2026.md):
  web/gallery/<slug>.webp      2400 px long edge   <= 900 KB  (retina-sharp; quality 84)
  web/thumbs/<slug>.webp        600 px long edge   <=  80 KB
  web/tdf/<slug>.webp          1200 px long edge   <= 200 KB
  web/banners/<slug>-desktop.{webp,jpg}  2560x1200 centre crop (retina)
  web/banners/<slug>-mobile.webp         1080x1266 centre crop
Needs cwebp and ffmpeg (both from Homebrew). Re-running skips files that already exist.
"""
import re, subprocess, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "assets-inbox"
SRC, OUT = ROOT / "originals", ROOT / "web"
# The five banner candidates named in Wesmarc's doc.
BANNERS = {
    "wnetrze_c_Post_v2_podmiana drzwi_E1.jpg",
    "Single_Main_Entrance_Door_Design_with_stained_walnut_finish_RT.png",
    "Mini_gym_white_ash.png",
    "Kitchen_interior door_2_RT.png",
    "G4 Top panel glass.png",
}
KB = 1024


def slug(name: str) -> str:
    s = unicodedata.normalize("NFKD", Path(name).stem.replace("ł", "l").replace("Ł", "L"))
    s = s.encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def run(*cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def size(src: Path) -> tuple[int, int]:
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(src)], check=True, capture_output=True, text=True).stdout
    w, h = (int(v) for v in re.findall(r"pixel(?:Width|Height): (\d+)", out))
    assert w and h, f"no size for {src}"
    return w, h


SRGB = "/System/Library/ColorSync/Profiles/sRGB Profile.icc"


def tame(src: Path) -> Path:
    """Pre-process with sips what cwebp/ffmpeg reject: huge renders (one is 28346 px square) and CMYK JPEGs (the _E1 renders)."""
    cmyk = "CMYK" in subprocess.run(["sips", "-g", "space", str(src)], capture_output=True, text=True).stdout
    if max(size(src)) <= 8000 and not cmyk:
        return src
    tmp = OUT / f".tmp-{slug(src.name)}.png"
    if not tmp.exists():
        run("sips", "-Z", "4096", "--matchTo", SRGB, "-s", "format", "png", str(src), "--out", str(tmp))
    return tmp


def webp(src: Path, dst: Path, long_edge: int, q: int):
    """Resize so the longer side is long_edge (never upscale), encode WebP."""
    if dst.exists():
        return
    src = tame(src)
    w, h = size(src)
    scale = min(1, long_edge / max(w, h))
    run("cwebp", "-quiet", "-mt", "-q", str(q), "-resize", str(round(w * scale)), str(round(h * scale)), str(src), "-o", str(dst))


def crop(src: Path, dst: Path, w: int, h: int, q: int):
    """Centre crop to exactly w x h (cover), then encode by extension."""
    if dst.exists():
        return
    src = tame(src)
    vf = f"scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}"
    if dst.suffix == ".jpg":
        run("ffmpeg", "-loglevel", "error", "-y", "-i", str(src), "-vf", vf, "-q:v", "3", str(dst))
    else:
        tmp = dst.with_suffix(".png")
        run("ffmpeg", "-loglevel", "error", "-y", "-i", str(src), "-vf", vf, str(tmp))
        run("cwebp", "-quiet", "-mt", "-q", str(q), str(tmp), "-o", str(dst))
        tmp.unlink()


def main():
    for d in ("gallery", "thumbs", "tdf", "banners"):
        (OUT / d).mkdir(parents=True, exist_ok=True)
    jobs = []
    for f in sorted((SRC / "library").glob("*")):
        s = slug(f.name)
        jobs += [(webp, f, OUT / "gallery" / f"{s}.webp", 2400, 84, 900),
                 (webp, f, OUT / "thumbs" / f"{s}.webp", 600, 74, 80)]
        if f.name in BANNERS:
            jobs += [(crop, f, OUT / "banners" / f"{s}-desktop.webp", 2560, 1200, 86, 900),
                     (crop, f, OUT / "banners" / f"{s}-desktop.jpg", 2560, 1200, 0, 1200),
                     (crop, f, OUT / "banners" / f"{s}-mobile.webp", 1080, 1266, 84, 400)]
    for f in sorted((SRC / "tdf").glob("*")):
        jobs.append((webp, f, OUT / "tdf" / f"{slug(f.name)}.webp", 1200, 76, 200))  # tall scans: ~500 px wide; grain needs the bytes

    over = []
    for fn, src, dst, *args, budget in jobs:
        try:
            fn(src, dst, *args)
        except subprocess.CalledProcessError as e:
            over.append(f"FAILED {dst.name}: {e.stderr.decode()[:120]}")
            continue
        if dst.stat().st_size > budget * KB:
            over.append(f"OVER {dst.relative_to(OUT)}: {dst.stat().st_size // KB} KB > {budget} KB")
    for t in OUT.glob(".tmp-*.png"):
        t.unlink()
    total = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file())
    print(f"{len(jobs)} outputs, {total / 1e6:.1f} MB in {OUT}")
    print("\n".join(over) or "all within budget")
    sys.exit(1 if any(o.startswith("FAILED") for o in over) else 0)


if __name__ == "__main__":
    main()
