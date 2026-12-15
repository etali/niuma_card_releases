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

更新主页素材时，保留 `docs/home.js` 手选的 5 组 30 张牌。发布脚本只把网页版解压到 `play/`，不从游戏包同步图鉴。

合并主页工作流后，在本公开仓库 Settings → Pages → Source 一次性选择 GitHub Actions，再从 main 手动运行 Publish homepage。首次可先部署纯下载主页。上游发布或更新任一平台的正式包后，向本仓库发送 web-release-ready repository_dispatch（使用有权限的跨仓库凭据），或手动重跑主页工作流。仅上传或替换附件不会可靠触发部署，使用 GITHUB_TOKEN 产生的发布事件也可能不触发后续工作流。每次部署都读取本仓库 main 和公开稳定 Release，按平台选择最近一次含对应附件的版本。缺少附件时隐藏对应下载入口，网页版解压到 play/。iOS TestFlight 入口直接使用 Apple 公开邀请链接。重发后同样需要触发部署。
