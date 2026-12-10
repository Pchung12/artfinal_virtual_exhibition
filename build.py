"""把整個展覽打包成「一個 HTML 檔」，方便離線展示、繳交或放隨身碟。

用法（在這個資料夾裡執行）：
    python build.py
產出：dist/線上展覽.html（圖片、樣式、程式都包在裡面，雙擊就能開；3D 函式庫與字型仍需連網）
"""
import base64, json, mimetypes, pathlib, re

ROOT = pathlib.Path(__file__).parent
html = (ROOT / "index.html").read_text(encoding="utf-8")

# 1. 把本機的 <link rel="stylesheet" href="..."> 換成 <style>
def inline_css(m):
    href = m.group(1)
    if href.startswith("http"):
        return m.group(0)
    return "<style>\n" + (ROOT / href).read_text(encoding="utf-8") + "\n</style>"
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_css, html)

# 2. 把本機的 <script src="..."></script> 換成內嵌程式
def inline_js(m):
    src = m.group(1)
    if src.startswith("http"):
        return m.group(0)
    code = (ROOT / src).read_text(encoding="utf-8").replace("</script", "<\\/script")
    return "<script>\n" + code + "\n</script>"
html = re.sub(r'<script src="([^"]+)"></script>', inline_js, html)

# 3. 所有展區的圖片轉成內嵌資料，交給 Exhibit.asset() 使用
assets = {}
for p in sorted((ROOT / "zones").rglob("*")):
    if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp", ".gif"):
        rel = p.relative_to(ROOT).as_posix()
        mime = mimetypes.guess_type(p.name)[0] or "image/jpeg"
        assets[rel] = f"data:{mime};base64," + base64.b64encode(p.read_bytes()).decode()
html = html.replace("<script>\n/* ===", "<script>window.EXHIBIT_ASSETS=" + json.dumps(assets) + ";</script>\n<script>\n/* ===", 1)

out = ROOT / "dist" / "線上展覽.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding="utf-8")
print(f"完成：{out.relative_to(ROOT)}（{len(html) // 1024} KB，內含 {len(assets)} 張圖）")
