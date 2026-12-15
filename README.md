# 牛马牌

[![牛马牌](docs/img/og.jpg)](https://etali.github.io/niuma_card_releases/)

**谁先清空待办，谁先下班。** 拖员工到工作上开工，喝咖啡升级。让 HR 挖人，派领导把工作甩给对手。

[下载或在线试玩](https://etali.github.io/niuma_card_releases/) · [看 22 秒玩法演示](https://etali.github.io/niuma_card_releases/#play) · [翻翻 30 张牌](https://etali.github.io/niuma_card_releases/#catalog-title)

支持单人闯关、人机对战和局域网对战。

## 下载游玩

- **[下载 macOS 版](https://etali.github.io/niuma_card_releases/)**：打开 DMG，双击「安装牛马牌.pkg」，按提示安装。
- **[下载 Windows 版](https://etali.github.io/niuma_card_releases/)**：完整解压 ZIP，双击「牛马牌.exe」。
- **[iOS TestFlight](https://testflight.apple.com/join/zaMY8xNg)**：在 iPhone 或 iPad 上打开邀请，按提示安装测试版。
- 安卓普通版安装后可直接开玩。[下载安卓普通版](https://etali.github.io/niuma_card_releases/)
- 安卓 TapTap 版需登录 TapTap 并完成防沉迷核验。[下载安卓 TapTap 版](https://etali.github.io/niuma_card_releases/)

在安卓手机上打开下载的 APK 安装。若系统提示，允许安装此来源的应用。

第一次玩，可以点击「怎么玩」，跟着教程试一局。

[所有版本与更新说明](https://github.com/etali/niuma_card_releases/releases)

## 宣传素材

新版玩法演示 · [电脑横屏](docs/img/play.mp4) · [手机竖屏](docs/img/android.mp4) · 22 秒，无声

[往期宣传片](https://github.com/user-attachments/assets/ea93fb72-7b90-4ec4-81bd-3d9b167d06b0) · [宣传素材](https://github.com/etali/niuma_card_releases/releases/tag/promo-materials) · [下载视频原片（MOV，约 73 MiB）](https://github.com/etali/niuma_card_releases/releases/download/promo-materials/niuma.mov)

主页的横竖屏插画和标题沿用游戏主视觉，基于项目角色和构图经 OpenAI ImageGen 重绘。卡牌和演示取自游戏画面。

### 主页发布

主页的美术、网页和演示资源保存在本仓库 `main` 的 [docs](docs/) 目录，组装脚本保存在 [scripts](scripts/)。更新主页时，发布流程按平台选取最新的公开稳定版附件，生成下载入口和 `play/` 网页版。缺少附件时隐藏对应入口。

在签名与发布工作流中勾选「更新主页」（`homepage`）即可更新站点，运行位置可选 Mac 本机或 GitHub 托管。`verify`、`draft` 和 `publish` 都会执行已勾选的主页更新。只改主页时选择 `main`，取消其他平台的勾选，无需填写标签或构建编号。该流程将生成的静态文件推送到 `gh-pages` 分支，GitHub Pages 从分支根目录发布。请在 `main` 上修改源文件。
