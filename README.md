# 《博德之门3》通用 Web 可视化存档工作台与全装备图鉴

一个**零后端数据库、纯本地只读运行**的《博德之门3》（Baldur's Gate 3）Web 可视化存档分析、不可逆剧情防漏与 4 人配装沙盘工作台。

> 🌐 **在线纯网页体验（GitHub Pages）**：[https://dev-null-sec.github.io/bg3-save-workbench/](https://dev-null-sec.github.io/bg3-save-workbench/)（无需安装，支持全图鉴、按商人清单与 4 人配装沙盘）

既可当作**通用全装备图鉴 + 按商人清单 + 4 人配装规划网页**直接使用（支持 GitHub Pages 静态部署），也可在 Windows 本机**一键读取 `.lsv` 存档**，自动识别全队 Buff/灵药/蝌蚪/营地同行角色、全队背包与旅人箱持有装备、以及不可逆剧情关口防绝版查漏。

---

## 📸 界面预览

### 1. 存档总览、小队深度体检（灵药/Buff/蝌蚪）与「绝版预警雷达」
![存档总览与绝版预警雷达](docs/screenshots/overview.png)

### 2. 「按商人采购清单」视图 · 底价(gp) / 小地图(X, Y)精确坐标 / bg3.wiki 直达
![按商人采购清单](docs/screenshots/vendors.png)

### 3. 全游戏 572 件装备分地区图鉴（中英双语 / 拼音首字母检索 / 跨幕复得标注）
![全装备图鉴与地区查漏](docs/screenshots/catalog.png)

### 4. 「4 人 11 槽位配装沙盘」与唯一装备撞车冲突检测
![4人配装沙盘与冲突检测](docs/screenshots/loadout.png)

### 5. 永久增益防漏清单、高危 Boss 机制提醒与流派参考预设
![永久增益与流派预设](docs/screenshots/milestones.png)

---

## ✨ 核心功能

1. **全游戏 572 件可收集装备图鉴（572/572 官方英文名 & 原价 gp + 298 处实测 `(X, Y)` 坐标）**
   - 剔除普通商店白装、NPC 专属及游戏内不可获取废案，保留 **572 件实际可收集装备**（含 **105 件预设核心必拿**）。
   - **游戏包原生提取数据**：每件装备附带官方英文原名、`bg3.wiki ↗` 一键直达链接、实测基础价格 `gp` 及定点宝箱/商人小地图 `(X, Y)` 坐标。
   - **全能筛选与搜索**：支持中文、**英文原名**、**全拼/首字母缩写检索**（如 `byzs`、`xjyj`、`Titanstring`），以及跨幕/赖皮获取路线双标注（如第1幕偷拿星界银剑/黯狱护甲与第2幕罗阿补买）。
   - **自由自定义标注**：点击 `★` 切换核心必拿、编辑或新增流派标签、补充备注与出处，支持 JSON 导出/导入。

2. **按商人采购清单视图（28 位主要商人聚合）**
   - 一键切换 **「按商人采购清单」**，按第 1 幕 → 第 1.5 幕 → 第 2 幕 → 第 3 幕聚合 **28 位关键商人**（艾隆、葛拉、勃姆、布尔格、奥米伦、埃斯特女士、吉拉军需官、塔利、兰恩·塔夫、阿拉吉、罗阿、戴摩、丹瑟隆、巫术杂货铺、魔鬼的小费、谋杀裁判所回响商人等）。
   - 实时统计每位商人的「核心已拿 / 待购总底价 gp」，进城扫货不遗漏。

3. **不可逆剧情关口 · 绝版预警雷达（Point-of-No-Return Guard）**
   - 自动识别当前存档所处剧情关卡（第 1 幕庆功宴/地精营地、第 1.5 幕山隘前、第 2 幕暗影界水池前、第 3 幕弗格/铸造厂/谋杀裁判所、终局变形池前）。
   - 提前标红高危关口与待收清单，点击任意未拿装备直接跳转图鉴定位与坐标。

4. **4 人 11 槽位配装沙盘与撞车冲突检测**
   - 覆盖 4 名队友 × 11 装备栏位，选装框支持拼音/中英文实时过滤，一键载入「Act 1 / Act 2 / 毕业 Act 3」荣誉预设或同步当前存档小队成员名称。
   - 自动高亮**多角色重复分配同一件唯一装备**的撞车冲突，并实时对照当前存档持有状态。

5. **实机 `.lsv` 存档全自动只读解析与深度体检（Windows）**
   - 自动扫描本机 `PlayerProfiles/*/Savegames/Story` 目录全部存档（手动/快速/自动/荣誉模式）。
   - 解析出战小队职业/专长级数、**每日灵药（山丘/云巨人/嗜血等）**、**营地每日 Buff（大步奔行/援助术/识破隐形/咒剑绑定）**、**未消耗灵吸怪蝌蚪数量**、**营地备选同伴**，以及全队/旅人箱持有列表与历史存档 Diff 对比。

6. **一键导出脱敏纯净战报 HTML & 便携版 CI 构建**
   - 顶部 **「导出纯净战报」** 可导出单文件静态战报 `.html`（自动剔除本机磁盘路径等敏感信息，适合分享或留档）。
   - 内置 GitHub Actions 自动构建工作流（`.github/workflows/release.yml`），发布 Release Tag 时自动打包附带独立运行时的 `bg3-save-workbench-portable-win-x64.zip`。

---

## 🔒 安全与只读声明

- **100% 离线本地解析，绝对只读**：所有脚本仅读取 `.lsv` 压缩包并提取 XML 到工作台自身的 `cache/` 目录，**绝不写入、修改或删除任何游戏本体与游戏存档文件**。
- **荣誉模式安全**：仅解析只读数据，不会影响游戏 `Modded` 标记或 Steam/Larian 成就获取。

---

## 🚀 普通玩家如何部署 / 使用

### 方式 A：直接从 Releases 下载整合包（Windows 推荐）

1. 前往仓库右侧 **[Releases](../../releases)** 下载最新 `bg3-save-workbench-v1.0.0-win.zip`（如启用自动便携打包则是 `portable-win-x64.zip`）。
2. 解压到任意目录后，确保已安装 [.NET 8 Runtime](https://dotnet.microsoft.com/download/dotnet/8.0)（未安装可在终端运行 `winget install Microsoft.DotNet.Runtime.8`），直接双击 **`启动存档工作台.bat`** 即可启动。

### 方式 B：源码部署本地完整工作台（Windows）

1. **前置条件**（大多数装过 BG3MM / LSLib Mod 管理器的玩家电脑上已有）：
   - Windows 10 / 11（自带 PowerShell 5.1）
   - [.NET 8 Runtime](https://dotnet.microsoft.com/download/dotnet/8.0)（未安装可在终端执行 `winget install Microsoft.DotNet.Runtime.8`）
2. **启动**：
   - 下载本仓库 ZIP 解压（或 `git clone`）后双击 **`启动存档工作台.bat`**，自动打开 `http://127.0.0.1:18333/`。
3. **增量刷新 / 自定义目录**：
   - 游戏内新保存存档后，点击网页顶部 **`⚡ 重解析`** 即可增量刷新；
   - 若存档不在默认 `%LOCALAPPDATA%\Larian Studios\Baldur's Gate 3\PlayerProfiles\*\Savegames\Story`，可先 `set BG3_SAVE_DIR=你的Story存档路径` 后再启动。

### 方式 C：纯网页图鉴 & 演示存档模式（GitHub Pages 零依赖托管，适配手机/平板/PC）

- 将本仓库开启 **Settings → Pages → Deploy from branch (`main` / `/root`)**，或直接在浏览器打开本地 `index.html`。
- 线上页面**内置脱敏示例荣誉存档**（第 1 幕 · 散塔林会地下室），支持完整体验小队体检、绝版预警雷达与进度匹配；也可一键切换回「纯图鉴空白模式」手动勾选自己的周目，自定义标注与 4 人配装沙盘自动保存在浏览器 `localStorage` 中，并已全面适配移动端竖屏阅读。

---

## 📁 目录结构

```text
BG3存档工作台/
├── 启动存档工作台.bat         # Windows 一键启动入口（支持便携版 Bg3SaveTool.exe 与 .NET 8 检测）
├── index.html                  # 基于 Vue 3 + Naive UI + Lucide + pinyin-pro 的单页工作台
├── vendor/                     # 本地离线依赖（vue / naive-ui / lucide / pinyin-pro）
├── docs/screenshots/           # README 实机界面预览截图
├── .github/workflows/          # GitHub Actions 便携版自动打包工作流 (release.yml)
├── bin/
│   ├── Bg3SaveTool.src/        # C# .NET 8 解包器源码（供 CI 打包自包含便携版）
│   ├── Bg3SaveTool.il / .dll   # 轻量 .NET 8 存档解包器（基于 LSLib）
│   ├── LSLib*.dll              # LSLib 只读解包运行库
│   ├── parse_save.ps1          # .lsv 存档解析、Buff/蝌蚪体检与关口评估引擎
│   └── server.ps1              # 本地 HTTP 静态资源与 API 服务
└── data/
    ├── item_catalog.json       # 572 件可收集装备全量图鉴（含英文名/底价/坐标/商人列表）
    ├── catalog.js              # 前端零构建直读版图鉴脚本
    ├── demo_snapshot.js        # GitHub Pages 在线演示用脱敏示例存档快照（不含隐私路径）
    ├── guide_checklist.json    # 永久增益、绝版关口、Boss 提醒与 4 人流派预设
    ├── guide_checklist.js      # 纯静态模式预设脚本
    └── game_dict.json          # 中文本地化物品/角色/任务映射词典
```

---

## 🙏 致谢

- 存档与游戏数据解包基于开源项目 [Norbyte/lslib](https://github.com/Norbyte/lslib)。
- 装备出处与百科链接核对参考了游戏内解包数据与 [bg3.wiki](https://bg3.wiki/) 社区百科。

## 📄 License

[MIT License](LICENSE)
