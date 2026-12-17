"""Generate the online WebP gallery and a small set of first-paint textures."""
import base64
import json
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent
WEB = ROOT / "web"


def generate():
    previews = {}
    size = 0
    for source in sorted((ROOT / "zones").rglob("*")):
        if source.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue
        key = source.relative_to(ROOT).as_posix()
        target = WEB / (key + ".webp")
        target.parent.mkdir(exist_ok=True, parents=True)
        with Image.open(source) as original:
            image = ImageOps.exif_transpose(original).convert("RGB")
            image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
            image.save(target, quality=78, method=4)
            size += target.stat().st_size
            image.thumbnail((512, 512), Image.Resampling.LANCZOS)
            buffer = BytesIO()
            image.save(buffer, "WEBP", quality=60)
            previews[key] = "data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode()
    manifest = WEB / "previews.js"
    manifest.write_text("window.EXHIBIT_PREVIEWS=" + json.dumps(previews, indent=1) + ";\n", encoding="utf-8")
    print(f"{len(previews)} works, {size:,} WebP bytes, {manifest.stat().st_size:,} preview bytes")


if __name__ == "__main__":
    generate()
