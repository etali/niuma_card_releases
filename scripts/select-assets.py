import json
import sys

# 牛马牌的五个包，加上牛马打转的两个。新游戏的安装包文件名加在这里。
PACKAGES = {"niuma.dmg", "niuma.zip", "niuma.apk", "niuma-taptap.apk", "niuma-web.zip",
            "niuma-battle.apk", "niuma-battle.dmg"}


def select_assets(pages):
    releases = [r for page in pages for r in page if not r["draft"] and not r["prerelease"]]
    selected = {}
    for release in sorted(releases, key=lambda r: (r["published_at"], r["id"])):
        for asset in release["assets"]:
            if asset["state"] == "uploaded" and asset["name"] in PACKAGES:
                selected[asset["name"]] = dict(tag=release["tag_name"], id=asset["id"],
                                               url=asset["browser_download_url"])
    return selected


if __name__ == "__main__":
    json.dump(select_assets(json.load(sys.stdin)), sys.stdout)
