#!/usr/bin/env python3
"""Create non-destructive WebP gallery thumbnails for local image thumbnails.

Run from the repository root: python scripts/make-thumbs.py
Requires Pillow: python -m pip install Pillow
Only local raster image thumbnails are processed. PDFs, videos, external URLs,
missing files and unsupported formats are skipped. Existing outputs are never
overwritten. galleryData is read from main.js without executing JavaScript.
"""
from pathlib import Path
import re
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "main.js"
OUTPUT = ROOT / "assets" / "thumbs"
OUTPUT.mkdir(parents=True, exist_ok=True)

text = SOURCE.read_text(encoding="utf-8")
paths = re.findall(r"thumbnail\s*:\s*['\"]([^'\"]+)['\"]", text)
seen = set()
created = skipped = 0

for raw in paths:
    if re.match(r"^(?:https?:)?//", raw):
        skipped += 1
        continue
    rel = raw.removeprefix("./")
    source = (ROOT / rel).resolve()
    if not source.is_relative_to(ROOT) or not source.is_file():
        skipped += 1
        continue
    if source.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tif", ".tiff"}:
        skipped += 1
        continue

    stem = re.sub(r"[^A-Za-z0-9_-]+", "-", source.stem).strip("-") or "image"
    name = f"{stem}.webp"
    if name in seen or (OUTPUT / name).exists():
        raise SystemExit(f"Duplicate or existing thumbnail output; stopped safely: {name}")
    seen.add(name)

    try:
        with Image.open(source) as image:
            image = ImageOps.exif_transpose(image).convert("RGB")
            image.thumbnail((600, 600), Image.Resampling.LANCZOS)
            target = OUTPUT / name
            image.save(target, "WEBP", quality=80, method=6, optimize=True)
            created += 1
    except Exception as exc:
        skipped += 1
        print(f"Skipped {rel}: {exc}")

print(f"Created: {created}; skipped: {skipped}")
