"""验证首页使用各平台自己的稳定版，不拾取旧试玩版。"""
from pathlib import Path
import runpy
import unittest


select_assets = runpy.run_path(str(Path(__file__).with_name("select-assets.py")))["select_assets"]
APK, WIN, MAC = "old-cards.apk", "old-cards-win64.zip", "old-cards-macos.zip"


def release(i, tag, *names, draft=False, prerelease=False, state="uploaded"):
    return dict(id=i, published_at=i, tag_name=tag, draft=draft, prerelease=prerelease,
                assets=[dict(name=name, state=state, id=i, browser_download_url=f"{tag}/{name}")
                        for name in names])


class Selection(unittest.TestCase):
    def test_independent_platforms(self):
        latest = [release(4, "old-cards-desktop-v0.1.3", MAC),
                  release(3, "old-cards-v0.2.11", APK, WIN, MAC)]
        earlier = [release(1, "old-cards-v0.2.10", APK),
                   release(2, "old-cards-desktop-v0.1.2", WIN, MAC)]
        assets = select_assets([latest, earlier])
        self.assertEqual({n: a["id"] for n, a in assets.items()}, {APK: 3, WIN: 2, MAC: 4})

    def test_unavailable_and_wrong_tags(self):
        tag = "old-cards-desktop-v0.1.2"
        assets = select_assets([[release(1, tag, APK, "old-cards-web.zip"),
                                 release(2, tag, MAC, draft=True),
                                 release(3, tag, WIN, prerelease=True),
                                 release(4, tag, WIN, state="starter"),
                                 release(5, tag + "-test", WIN, MAC),
                                 release(6, "v3.8", WIN, MAC, "niuma.zip")]])
        self.assertEqual(set(assets), {"niuma.zip"})
