"""把整個展覽打包成「一個 HTML 檔」，方便離線展示、繳交或放隨身碟。

用法（在這個資料夾裡執行）：
    python build.py
產出：dist/線上展覽.html（可獨立開啟）及 dist/assets.js（供本機 index.html 使用）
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
    src = m.group(1).split("?")[0]
    if src == "web/previews.js":
        return ""  # 離線版直接內嵌原始圖版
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
marker = "<!-- EXHIBIT_ASSETS -->"
if html.count(marker) != 1 or not assets:
    raise ValueError("找不到唯一的圖版插入位置或展區圖片，停止打包。")
asset_js = "window.EXHIBIT_ASSETS=" + json.dumps(assets).replace("<", r"\u003c") + ";"
html = html.replace(marker, "<script>" + asset_js + "</script>")

out = ROOT / "dist" / "線上展覽.html"
out.parent.mkdir(exist_ok=True)
# file:// 下 WebGL 無法直接使用相鄰圖片。獨立圖版檔讓本機入口仍能載入最新程式。
out.with_name("assets.js").write_text(asset_js, encoding="utf-8")
out.write_text(html, encoding="utf-8")
print(f"完成：{out.relative_to(ROOT)}（{len(html) // 1024} KB，內含 {len(assets)} 張圖）")
