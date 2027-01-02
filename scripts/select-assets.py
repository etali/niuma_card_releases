import json
import re
import sys

# 每个附件独立跟踪，只使用已发布的稳定版本。
# 安卓、桌面版分别使用独立标签。排除旧试玩版和其他游戏的同名附件。
DESKTOP = {"old-cards-win64.zip", "old-cards-macos.zip"}
OLD_CARDS = {"old-cards.apk"} | DESKTOP
PACKAGES = {"niuma.dmg", "niuma.zip", "niuma.apk", "niuma-taptap.apk", "niuma-web.zip",
            "niuma-battle.apk", "niuma-battle.dmg"} | OLD_CARDS


def select_assets(pages):
    releases = [r for page in pages for r in page if not r["draft"] and not r["prerelease"]]
    selected = {}
    for release in sorted(releases, key=lambda r: (r["published_at"], r["id"])):
        for asset in release["assets"]:
            # 同名的测试附件、手动上传到其他游戏的文件都不能覆盖正式站点。
            if asset["name"] == "old-cards.apk" and not re.fullmatch(r"old-cards-v[0-9]+(?:\.[0-9]+){1,2}", release["tag_name"]):
                continue
            if asset["name"] in DESKTOP and not re.fullmatch(r"old-cards-desktop-v[0-9]+(?:\.[0-9]+){2}", release["tag_name"]):
                continue
            if asset["state"] == "uploaded" and asset["name"] in PACKAGES:
                selected[asset["name"]] = dict(tag=release["tag_name"], id=asset["id"],
                                               url=asset["browser_download_url"])
    return selected


if __name__ == "__main__":
    json.dump(select_assets(json.load(sys.stdin)), sys.stdout)
