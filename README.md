# etali 的游戏

这个仓库是 etali 所有游戏的公开主页和下载站：[etali.github.io/niuma_card_releases](https://etali.github.io/niuma_card_releases/)。

**[看动画短片《牛马反击！》](https://etali.github.io/niuma_card_releases/#niuma-film)** 卷王们填满一座金库，工资只有一枚硬币。三口黑锅，一张办公桌，找总裁讨回来！

| 游戏 | 一句话 | 主页 |
| --- | --- | --- |
| 牛马打转 | 俯视角割草闯关。掀桌破盾，抢回奖金，打趴总裁！ | [游戏主页](https://etali.github.io/niuma_card_releases/niuma-battle.html) |
| 牛马牌 | 卡牌对战。克隆卷王赶工，开动芯片工厂。 | [游戏主页](https://etali.github.io/niuma_card_releases/niuma-card.html) |

安装包都在 [Releases](https://github.com/etali/niuma_card_releases/releases)。牛马打转用 `niuma-battle-v1.0` 这样的标签，牛马牌用 `v3.8` 这样的标签。

# 牛马打转

[![牛马打转，卷王闪开，红章砸向审批经理。](docs/img/battle/og.jpg)](https://etali.github.io/niuma_card_releases/niuma-battle.html)

**经理要盖章？让经理盖自己！** 拖动走位，武器自动开火。把章引到经理脚下，红圈锁定就闪。闯进集团总部，交辞职信，拿回执，准时下班！

[看 58 秒无声实机预告](https://etali.github.io/niuma_card_releases/niuma-battle.html#play) · [看八场首领战截图](https://etali.github.io/niuma_card_releases/niuma-battle.html#shots) · [下载安卓或 macOS 版](https://etali.github.io/niuma_card_releases/niuma-battle.html) · [TapTap 主页](https://www.taptap.cn/app/1177992)

四周 20 关为新版预告，内容以[已发布版本](https://github.com/etali/niuma_card_releases/releases)为准。

横版封面用游戏里的卷王、审批经理和红章模型排版。竖版[实机预告](docs/img/battle/play.mp4)收录 12 场首领战。[八张截图](docs/img/battle/)按审批长廊、收发室、总裁办、法务走廊、安检闸门、会签室、改稿室、集团总部的顺序展示。

# 牛马牌

[![牛马牌](docs/img/og.jpg)](https://etali.github.io/niuma_card_releases/niuma-card.html)

**谁先清空待办，谁先下班。** 拖员工到工作上开工，喝咖啡升级。让 HR 挖人，派领导把工作甩给对手。

[下载或在线试玩](https://etali.github.io/niuma_card_releases/niuma-card.html) · [看 22 秒玩法演示](https://etali.github.io/niuma_card_releases/niuma-card.html#play) · [翻翻 30 张牌](https://etali.github.io/niuma_card_releases/niuma-card.html#catalog-title)

支持单人闯关、人机对战和局域网对战。

## 下载游玩

- **[下载 macOS 版](https://etali.github.io/niuma_card_releases/niuma-card.html)**：打开 DMG，双击「安装牛马牌.pkg」，按提示安装。
- **[下载 Windows 版](https://etali.github.io/niuma_card_releases/niuma-card.html)**：完整解压 ZIP，双击「牛马牌.exe」。
- **[iOS TestFlight](https://testflight.apple.com/join/zaMY8xNg)**：在 iPhone 或 iPad 上打开邀请，按提示安装测试版。
- 安卓普通版安装后可直接开玩。[下载安卓普通版](https://etali.github.io/niuma_card_releases/niuma-card.html)
- 安卓 TapTap 版需登录 TapTap 并完成防沉迷核验。[下载安卓 TapTap 版](https://etali.github.io/niuma_card_releases/niuma-card.html)

在安卓手机上打开下载的 APK 安装。若系统提示，允许安装此来源的应用。

第一次玩，可以点击「怎么玩」，跟着教程试一局。

[所有版本与更新说明](https://github.com/etali/niuma_card_releases/releases)

## 宣传素材

新版玩法演示 · [电脑横屏](docs/img/play.mp4) · [手机竖屏](docs/img/android.mp4) · 22 秒，无声

[往期宣传片](https://github.com/user-attachments/assets/ea93fb72-7b90-4ec4-81bd-3d9b167d06b0) · [宣传素材](https://github.com/etali/niuma_card_releases/releases/tag/promo-materials) · [下载视频原片（MOV，约 73 MiB）](https://github.com/etali/niuma_card_releases/releases/download/promo-materials/niuma.mov)

主页的横竖屏插画和标题沿用游戏主视觉，基于项目角色和构图经 OpenAI ImageGen 重绘。卡牌和演示取自游戏画面。

# 主页发布

主页的美术、网页和演示资源保存在本仓库 `main` 的 [docs](docs/) 目录，组装脚本保存在 [scripts](scripts/)。更新主页时，发布流程按平台选取最新的公开稳定版附件，生成下载入口和 `play/` 网页版。缺少附件时隐藏对应入口。

`docs/index.html` 使用 `games.css` 和 `hub.js`。主页发布时，工作流将 `<header class="hub-head">` 替换为播放器，在紧随其后的 `<main class="wrap">` 内插入游戏区标题。保留这两处标记及 `<div class="games">`。没有短片时，页面只显示游戏入口。视频和海报由发布工作流配套管理，首页无需手动上传视频。

更新动画时，先让新动画工程进入工作流读取的主分支，再选 `film=publish` 渲染并发布。`film=keep` 会沿用最近发布的短片和首帧。旧的附件链接保留。播放器、静音起播和全屏来自发布模板，首页只补充片名、文字说明和回看片段。

《牛马反击！》全长 39.25 秒。牛马打转的「暴打总裁」从抢红包开始（24.5–35 秒），牛马牌的「克隆赶工」从复制卷王到金库吞钱（4.25–11.5 秒）。重新剪辑后，同步更新 `data-cut` 总时长、`.scene` 的 `data-start` 和 `data-end`、时间标签及无障碍说明。首页只在影片时长与分镜吻合后显示回看按钮，避免切换期间跳到旧片的错误位置。`#niuma-film` 和 `#games` 分别直达动画和游戏列表。

`niuma-battle.html` 使用 `battle.css` 和 `battle.js`，`niuma-card.html` 使用 `home.css` 和 `home.js`。安装包版本跟随发布清单。

1. 在 `docs/index.html` 的游戏列表里复制一个 `<article>`，换链接、封面（16:9）和文字。
2. 照 `docs/niuma-battle.html` 新建一页游戏主页，下载按钮写 `data-asset="安装包文件名"`，对应的包还没发布时按钮自动隐藏。
3. 把安装包文件名加进 `scripts/select-assets.py` 的 `PACKAGES`。

`scripts/` 下两个脚本的 SHA-256 固定在签名仓库的主页发布工作流里，改了脚本要同步更新那里的摘要，否则主页更新会被拦下。

更新站点：在签名仓库运行「游戏主页 · 发布」工作流，运行位置可选 Mac 本机或 GitHub 托管。它将生成的静态文件推送到 `gh-pages` 分支，GitHub Pages 从分支根目录发布。各游戏的发布工作流只管安装包，不会顺带更新主页。请在 `main` 上修改源文件。
