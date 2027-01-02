#!/usr/bin/env python3
"""Build WebP gallery thumbnails and update galleryData paths safely.

Run from repository root:
  python -m pip install Pillow
  python scripts/make-thumbs.py

Only local raster images are processed. For each gallery item, use its existing
thumbnail when that file exists; otherwise fall back to src. PDFs, videos,
remote URLs, missing files and unsupported formats are left unchanged.
Never overwrites an existing file in assets/thumbs. A duplicate output name
stops the run before that image is written.
"""
from pathlib import Path
import re
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
MAIN = ROOT / "main.js"
OUT = ROOT / "assets" / "thumbs"
OUT.mkdir(parents=True, exist_ok=True)
text = MAIN.read_text(encoding="utf-8")
item_pattern = re.compile(r"\{(?=[^{}]*\bsrc\s*:)(?=[^{}]*\bthumbnail\s*:)[^{}]*\}", re.S)
field_pattern = re.compile(r"\b(src|thumbnail)\s*:\s*(['\"])(.*?)\2")
seen = set()
replacements = {}
created = skipped = 0

for match in item_pattern.finditer(text):
    fields = {m.group(1): m.group(3) for m in field_pattern.finditer(match.group(0))}
    if "src" not in fields or "thumbnail" not in fields:
        continue
    candidates = [fields["thumbnail"], fields["src"]]
    source = None
    for raw in candidates:
        if re.match(r"^(?:https?:)?//", raw):
            continue
        candidate = (ROOT / raw.removeprefix("./")).resolve()
        if candidate.is_relative_to(ROOT) and candidate.is_file() and candidate.suffix.lower() in {
            ".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tif", ".tiff"
        }:
            source = candidate
            break
    if source is None:
        skipped += 1
        continue

    name = re.sub(r"[^A-Za-z0-9_-]+", "-", source.stem).strip("-") or "image"
    target_name = name + ".webp"
    target = OUT / target_name
    if target_name in seen or target.exists():
        raise SystemExit(f"Duplicate or existing thumbnail output; stopped safely: {target}")
    seen.add(target_name)

    try:
        with Image.open(source) as image:
            image = ImageOps.exif_transpose(image).convert("RGB")
            image.thumbnail((600, 600), Image.Resampling.LANCZOS)
            image.save(target, "WEBP", quality=80, method=6, optimize=True)
        replacements[fields["thumbnail"]] = "./assets/thumbs/" + target_name
        created += 1
    except Exception as exc:
        skipped += 1
        print(f"Skipped {source.relative_to(ROOT)}: {exc}")

for old, new in replacements.items():
    text = text.replace("thumbnail: '" + old + "'", "thumbnail: '" + new + "'")
    text = text.replace('thumbnail: "' + old + '"', 'thumbnail: "' + new + '"')

MAIN.write_text(text, encoding="utf-8")
print(f"Created: {created}; skipped: {skipped}; updated thumbnail paths: {len(replacements)}")
