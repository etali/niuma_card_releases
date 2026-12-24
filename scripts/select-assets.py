import json
import re
import sys

# 每个附件独立跟踪，只使用已发布的稳定版本。
# 山海册只公开安卓版。旧版本留下的 H5 和 Windows 附件不再选用。
OLD_CARDS = {"old-cards.apk"}
PACKAGES = {"niuma.dmg", "niuma.zip", "niuma.apk", "niuma-taptap.apk", "niuma-web.zip",
            "niuma-battle.apk", "niuma-battle.dmg"} | OLD_CARDS


def select_assets(pages):
    releases = [r for page in pages for r in page if not r["draft"] and not r["prerelease"]]
    selected = {}
    for release in sorted(releases, key=lambda r: (r["published_at"], r["id"])):
        for asset in release["assets"]:
            # 同名的测试附件、手动上传到其他游戏的文件都不能覆盖正式站点。
            if asset["name"] in OLD_CARDS and not re.fullmatch(r"old-cards-v[0-9]+(?:\.[0-9]+){1,2}", release["tag_name"]):
                continue
            if asset["state"] == "uploaded" and asset["name"] in PACKAGES:
                selected[asset["name"]] = dict(tag=release["tag_name"], id=asset["id"],
                                               url=asset["browser_download_url"])
    return selected


if __name__ == "__main__":
    json.dump(select_assets(json.load(sys.stdin)), sys.stdout)
