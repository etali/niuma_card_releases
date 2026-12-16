"""从公开主页源码、各平台附件清单和可选的 Web 包生成静态站点。"""

import argparse
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
import shutil
import zipfile


def extract_web(archive, destination):
    with zipfile.ZipFile(archive) as web:
        for name in ("index.html", "index.js", "index.wasm", "index.pck"):
            if name not in web.namelist() or not web.getinfo(name).file_size:
                raise ValueError(f"缺少有效的 {name}")
        destination.mkdir()
        for entry in web.infolist():
            if not re.fullmatch(r"[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\.(?:html|js|wasm|pck|png|webmanifest|ico|svg|css)", entry.filename):
                raise ValueError(f"无效的 Web 导出文件 {entry.filename}")
            if entry.file_size > 100 * 1024**2:
                raise ValueError(f"{entry.filename} 超过 GitHub 单文件上限")
            with web.open(entry) as source, (destination / entry.filename).open("xb") as target:
                shutil.copyfileobj(source, target)


def build(destination, assets, web_zip):
    web = assets.get("niuma-web.zip")
    if bool(web) != bool(web_zip):
        raise ValueError("Web 包与附件清单不匹配")

    shutil.copytree(Path(__file__).resolve().parent.parent / "docs", destination)
    page = destination / "index.html"
    html = page.read_bytes().decode("utf-8")
    for name in (
        "home.css", "home.js", "img/hero.webp", "img/hero_s.webp", "img/title.webp",
        "img/play.mp4", "img/poster.webp", "img/android.mp4", "img/android_poster.webp",
    ):
        version = sha256((destination / name).read_bytes()).hexdigest()[:12].upper()
        html = html.replace(name, f"{name}?v={version}")

    def download(match):
        asset = assets.get(match[1])
        if not asset:
            return ""
        url, tag = escape(asset["url"]), escape(asset["tag"])
        return f'<a href="{url}" data-version="{tag}" aria-description="{tag}"' + match[0][2:]

    html = re.sub(r'<a\b[^>]* data-asset="([^"]+)"[^>]*>.*?</a>', download, html, flags=re.S)
    link = ""
    if web:
        extract_web(web_zip, destination / "play")
        tag = escape(web["tag"])
        link = (f'<a class="btn alt" href="./play/" data-version="{tag}" aria-description="{tag}">'
                '&#27983;&#35272;&#22120;&#35797;&#29609;</a>')
    page.write_bytes(html.replace("<!-- browser-play -->", link).encode("utf-8"))
    (destination / ".nojekyll").touch()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    parser.add_argument("manifest", type=Path)
    parser.add_argument("web_zip", nargs="?", type=Path)
    args = parser.parse_args()
    build(args.destination, json.loads(args.manifest.read_text(encoding="utf-8")), args.web_zip)
