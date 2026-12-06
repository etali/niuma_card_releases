# 牛马牌

谁先清空待办，谁先下班。

**[游戏主页 →](https://etali.github.io/niuma_card_releases/)**

https://github.com/user-attachments/assets/ea93fb72-7b90-4ec4-81bd-3d9b167d06b0

[宣传素材](https://github.com/etali/niuma_card_releases/releases/tag/promo-materials) · [下载视频原片（MOV，约 73 MiB）](https://github.com/etali/niuma_card_releases/releases/download/promo-materials/niuma.mov)

安排员工、采购工具，也可以给对手添点麻烦。游戏支持人机对战和局域网对战。

## 下载游玩

- **[下载 macOS 版](https://github.com/etali/niuma_card_releases/releases/latest/download/niuma.dmg)**：打开 DMG，双击「安装牛马牌.pkg」，按提示安装。
- **[下载 Windows 版](https://github.com/etali/niuma_card_releases/releases/latest/download/niuma.zip)**：完整解压 ZIP，双击「牛马牌.exe」。
- 安卓普通版安装后可直接开玩。[下载安卓普通版](https://github.com/etali/niuma_card_releases/releases/latest/download/niuma.apk)
- 安卓 TapTap 版需登录 TapTap 并完成防沉迷核验。[下载安卓 TapTap 版](https://github.com/etali/niuma_card_releases/releases/latest/download/niuma-taptap.apk)

在安卓手机上打开下载的 APK 安装。若系统提示，允许安装此来源的应用。

第一次玩，可以点击「怎么玩」，跟着教程试一局。

[所有版本与更新说明](https://github.com/etali/niuma_card_releases/releases)

### 主页发布

合并主页工作流后，在本公开仓库 Settings → Pages → Source 一次性选择 GitHub Actions，再从 main 手动运行 Publish homepage。首次可先部署纯下载主页。上游将扁平的 niuma-web.zip 上传到最新公开 Release 后，向本仓库发送 web-release-ready repository_dispatch（使用有权限的跨仓库凭据），或手动重跑主页工作流。仅上传或替换附件不会可靠触发部署，使用 GITHUB_TOKEN 产生的发布事件也可能不触发后续工作流。每次部署都读取本仓库 main 和当前 latest Release，缺包时隐藏试玩入口，有包时从主页进入 play/。重发后同样需要触发部署。