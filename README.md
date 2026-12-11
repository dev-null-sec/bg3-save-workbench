<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/logo.light.png" />
  <img src="docs/logo.png" alt="BG3读档查漏助手 · BG3 Save Companion" width="560" />
</picture>

<p><strong>零数据库 · 100% 离线只读的《博德之门3》（Baldur's Gate 3）存档体检、互动大地图、剧情好感推演与 4 人荣誉 BD 规划台</strong></p>

<p>
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest">
    <img src="https://img.shields.io/badge/Release-v3.0.1-C9A45C?style=flat-square" alt="Release v3.0.1" />
  </a>
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175">
    <img src="https://img.shields.io/badge/Nexus%20Mods-%2327175-D98F40?style=flat-square" alt="Nexus Mods #27175" />
  </a>
  <img src="https://img.shields.io/badge/Platforms-Mac%20%C2%B7%20Linux%20%C2%B7%20Steam%20Deck%20%C2%B7%20Win-0EA5E9?style=flat-square" alt="Cross-Platform Support" />
  <img src="https://img.shields.io/badge/Baldur's%20Gate%203-Patch%208%20Ready-6B46C1?style=flat-square" alt="Patch 8 Ready" />
  <img src="https://img.shields.io/badge/Save%20Safety-100%25%20Read--Only%20%C2%B7%20Honour%20Safe-2F855A?style=flat-square" alt="100% Read-Only & Honour Safe" />
  <img src="https://img.shields.io/badge/i18n-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87%20%2F%20English-D97706?style=flat-square" alt="Bilingual ZH/EN" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-4B5563?style=flat-square" alt="MIT License" />
  </a>
</p>

<p>
  <strong>简体中文</strong> &nbsp;|&nbsp; <a href="README.en.md">English</a>
</p>

<p>
  <a href="https://dev-null-sec.github.io/bg3-save-workbench/"><strong>🌐 在线网页版（免安装）</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases"><strong>🇨🇳 国内高速下载（CNB）</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest"><strong>💻 GitHub Releases</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175"><strong>🧩 Nexus Mods</strong></a>
</p>
<p>
  <a href="#-界面预览">📸 界面预览</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-快速开始">🚀 快速上手</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-常见问题faq">❓ 常见问题</a>
</p>

</div>

---

> [!IMPORTANT]
> **荣誉模式与成就 100% 安全**：本工具对本机 `.lsv` 存档与游戏目录执行**严格离线只读解析**——绝不注入游戏进程、绝不修改任何游戏文件或写回存档、绝不触发 `Modded=True` 标记；Windows 版自动将手动勾选、配装方案与防剧透设置同步备份至本地 `data/user_profile.json`，清理浏览器缓存也不丢记录。

---

## 📊 核心规模一览

<div align="center">

| **563 件** | **47 张** | **37 位** | **24 套** | **158 条** | **116 项** |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 原版图标实装装备 | 高清原版大地图<br>(`382` 处解包标点) | 全幕关键商人<br>聚合采购清单 | Patch 8 流派 BD<br>全队 `0` 装备冲突 | 主支线任务攻略<br>与绝版红线预警 | 营地长休防顶替<br>队列推演事件 |

</div>

---

## ✨ 设计初衷：把查漏信息直接对齐到你的当前存档

静态百科与图文攻略非常适合查阅完整资料；在实际推进周目或挑战荣誉模式时，本工具致力于把攻略数据直接与你的本地实时存档对齐，减少来回核对的繁琐：

| 常见游玩困扰 | 本工具的协助方式 |
| :--- | :--- |
| 🔍 **不知当前这幕还差哪些装备或支线** | 直接解析 `.lsv` 身上穿戴装备、背包闲置、旅人箱与营地待命队友，总览卡片聚焦已穿戴配装，「背包 & 营地汇总」按存放位置分组一目了然，自动标示未获取核心装备与高价值支线 |
| 🗺️ **纯文字或坐标信息需要反复对照找点** | 解包第 1～3 幕 **47 张官方原版小地图**，382 处装备/地狱铁/秘银矿/模具/蝌蚪直接落点地图，点击站内任意 `(X, Y)` 坐标徽章即刻定位 |
| 💕 **长休事件先后顺序与好感阈值难以把握** | 原生解析 Patch 8 `StorySave.bin`（`LSLib v1.20.4` / Osiris `v1.15`），实时计算 10 名队友精确好感度、下一剧情门槛差值及未来 1～8 次长休排队序列 |
| 🛡️ **一周目既想查漏防绝版，又担心被剧透** | 内置**一周目防剧透模式**：按当前存档幕数与已入队队友自动锁幕遮罩，待播营地剧情隐藏标题，查漏照样精准、主线悬念不穿帮 |

---

## 🧩 核心功能矩阵

### 1. 💻 全平台 `.lsv` 存档直读 · 多人联机识别 · `F5` 无感跟进
- **纯前端跨平台读档（Mac / Linux / Steam Deck / Windows）**：打开网页版即可点击**「导入 .lsv 存档」**或把存档文件直接拖进页面；引擎按需懒加载且全程只在你自己的浏览器本地运行，存档绝不上传任何服务器，连续拖入多份存档还能当场切换与对比变化。
- **联机多人存档支持**：自动从存档内提取并还原 2～4 号位联机自建角色的自定义名字（重名或未命名自动编号 `#1 / #2`），营地存在多口旅人箱时自动标注 `营地旅人箱 #1 / #2`，穿戴槽位按角色实体精准归属不串队。
- **全维度开档/行军体检 & `F5` 无感追踪**：自动提取出战英雄职业等级、每日灵药、营地常驻 Buff（大步奔行/援助术/英雄盛宴）、未消耗灵吸怪标本、营地同伴及全库存对照；Windows 本地端还支持 `1.2s` 写入防抖监听与历史档对比。
- **双语战报 & 多端演示**：一键导出脱敏纯净 HTML 战报；线上页面亦内置荣誉模式示例快照，随时切回「空白规划模式」在手机/平板浏览器使用。

### 2. ⚔️ 563 件原版图鉴 · 47 张互动大地图 · 37 位商人
- **563 件实装可获取装备**：全面剔除游戏删减废案、按本体与荣誉模式实测校准全部武器/防具/盾牌 AC 与稀有度，采用官方原版雪碧图图标、严格分层 **16 类彩色流派定位标签**（支持金/紫/蓝/绿/白品阶直选）、**160+ 装备自带法术精准骰数/射程/豁免参数**，支持中英文及全拼首字母检索、自定义标签 JSON 导入导出。
- **原版机制速查百科 & 38 项状态浮窗**：点击装备描述中标亮的**残响、奥术敏锐、奥术协同、光耀法球、灼热、闪电充能**等 38 项原版词条即可弹出机制详解；另内置双栏「原版机制速查」百科弹窗（含 **3 张机制对比矩阵、41 条词典与 7 大常见误区**）。
- **47 张官方高清大地图**：覆盖第 1 / 1.5 / 2 / 3 幕共 **382 个标点**（340 装备 + 8 地狱铁 + 2 秘银矿 + 6 精金模具 + 26 灵吸怪标本），支持缩放平移（含手机双指捏合）、标点聚合、「未获取」自动隐去已拿物品、实时显示小队当前位置。
- **37 位商人采购清单**：支持随地区筛选联动，双列图标卡片汇总阿拉吉、罗阿、戴摩、塔利军需官、巫术杂货铺等全幕商人货单，实时结算核心待购 `gp` 总预算。

### 3. 💖 剧情好感与长休排队预测
- **原生解码 `StorySave.bin`**：无需任何游戏内 Mod，直读 Patch 8 Osiris 剧情数据库。
- **队友关系精算**：实时显示 10 位队友精确好感度（`-50 ~ 100`）、暧昧/挚爱锁恋状态、双人暧昧上限警示与距下一浪漫/剧情阈值的精确点数差。
- **长休队列推演**：现场推演接下来 **1～8 次长休** 待播剧情队列（含建议连续「部分休息」次数），汇总已触发长休日志与 **116 条**全幕防顶替事件清单。

### 4. 🏆 成就防漏 · 永久增益 · 158 条智能任务
- **高危成就专精监控**：
  - **「无人掉队」**：实时扫描 **15 名**监听提夫林存活状态（存活 / 击晕 / 死亡）与 **11 处**关键剧情节点；
  - **「放了她！」**：追踪萨扎 3 次营救（含与明萨拉共存路线）；
  - **「波尔的恩惠」**：标注无牺牲队友窃取镰刀路线，同步校验 **荣誉模式金骰子资格**、万金油 12 职业、小趴铲永久契约、卡菈克引擎及 12 项解包核验的 Boss/累计成就。
- **158 条主支线（支持跨幕阶段识别）、21 场 Boss 战术档案与 11 处必死红线**：关联带图标的奖励装备芯片，精准跟踪跨幕任务当前阶段，提示本幕未触发的 **20 处高价值节点**、**11 处直接团灭对话陷阱**、鬼婆头皮 / 力量药 / 失落之镜 / 塞尔死灵书等永久增益，并以左右分栏 + 分步时间轴呈现 **21 场荣誉高危 Boss 战术档案**（传奇动作 / 弱点 / 战前准备 / 战时打法）。

### 5. 🧠 24 套 Patch 8 智能 BD 规划 & 2x 高清一图流海报（全队 `0` 冲突）
- 覆盖吟游诗人/剑咏法师/咒剑士/巨人野蛮人/奥术射手/死亡牧师/破誓者等 Patch 8 新子职与经典荣誉强力流派，对照游戏本体完成**护甲熟练度与双手武器校验**。
- 支持自由定制 4 人 6 维属性与专长、可视化分幕选装弹窗（严格按当前幕 / 第 1.5 幕封顶）、一键**按当前存档已有库存配装**、自动消解唯一装备撞车、按存档职业智能匹配及 **12 项永久增益动态属性算点**。
- **一键导出 `2x HD` 高清一图流海报**：支持单人配装长图与 4 人全队配装总览，提供 **2160 px 竖版长图**与 **3200 px 桌面横屏**两种画幅，一键下载高清 PNG 或直接复制图片（适配电脑与手机排版）。

---

## 🚀 快速开始

### 方式一：纯网页版（零安装 · Mac / Linux / Steam Deck / Windows 直读 `.lsv`）
1. 直接访问 **[在线工作台](https://dev-null-sec.github.io/bg3-save-workbench/)**。
2. **直接拖入本机存档**：点击顶部**「导入 .lsv 存档」**或将 `.lsv` 文件拖进页面，纯本地浏览器原地解析并生成全套体检报告（网页端内点击**「存档文件在哪里？」**可一键复制各平台路径）：
   - **macOS**：`~/Library/Application Support/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`（由于 `~/Library` 默认隐藏，可在访达或网页选文件窗口中按 `⌘ + Shift + G` 粘贴直达；极少数早期迁移存档可能在 `~/Documents/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`）
   - **Steam Deck / Linux**：`~/.local/share/Steam/steamapps/compatdata/1086940/pfx/drive_c/users/steamuser/AppData/Local/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`
   - **Windows**：`%LOCALAPPDATA%\Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story`
3. **支持多档对比与空白规划**：同一会话内先后拖入多份 `.lsv` 可在顶部下拉框随时切换或对比差异；也可只看内置示例存档或切换「空白图鉴规划模式」与右上角 `🌐 语言下拉菜单`（简体中文 / English）。
   > 注：浏览器安全策略禁止在本地 `file://` 协议下启动后台解析引擎，Mac / Linux 读档请直接访问上述在线网址或通过本地 HTTP 服务打开。

### 方式二：Windows 本地读档版（解析本机 `.lsv` 存档 + 一键在线热更新）
1. **准备环境**：确保系统已安装 **[.NET 8 Runtime](https://dotnet.microsoft.com/download/dotnet/8.0)**（或直接在终端运行）：
   ```powershell
   winget install Microsoft.DotNet.Runtime.8
   ```
2. **下载启动（独立工具，勿使用 Vortex / BG3MM 导入游戏 `Mods` 目录）**：
   - **🇨🇳 国内高速下载（推荐，免登录直连）**：前往 **[CNB Releases](https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases)** 下载最新版 `bg3-save-workbench-vX.Y.Z-win.zip`；
   - **🌐 海外 / 备用渠道**：前往 **[GitHub Latest Release](https://github.com/dev-null-sec/bg3-save-workbench/releases/latest)** 或 **[Nexus Mods (#27175 · Manual Download)](https://www.nexusmods.com/baldursgate3/mods/27175)**。
   - 解压到任意独立目录：中文系统双击 **`启动存档工作台.bat`**，英文系统双击 **`Launch_BG3_Save_Companion.bat`**，即可自动扫描本地存档并打开工作台。
3. **自动更新（`v2.4.1+`，`v3.0.1+` 起优先走 CNB 国内高速通道）**：后续版本无需再手动回 GitHub 覆盖压缩包——点击网页内更新按钮即可自动显示流式进度条，在 **CNB（国内优先）**、GitHub Pages 与 `raw.githubusercontent.com` 之间自动切换校验，并支持**保留 `cache/` 与个人配置**的增量或整包原地自升级与服务自动重启。
4. **自定义存档路径**：若你的存档不在 `%LocalAppData%\Larian Studios\Baldur's Gate 3\PlayerProfiles` 默认路径下，可在启动前设置环境变量：
   ```cmd
   set BG3_SAVE_DIR=D:\Your\Custom\SaveFolder
   ```

---

## 📸 界面预览

| 存档总览 & `F5` 无感跟进 | 47 张原版高清互动大地图 |
| :---: | :---: |
| ![存档总览与F5无感跟进](docs/screenshots/overview.png) | ![47张原版高清互动大地图](docs/screenshots/map.png) |

| 💖 剧情好感与长休队列预测 | 563 原版图标全装备图鉴 |
| :---: | :---: |
| ![剧情好感与长休队列预测](docs/screenshots/story.png) | ![全装备图鉴与地区查漏](docs/screenshots/catalog.png) |

<details>
<summary>📷 展开查看全部模块截图（防剧透模式 / 成就追踪 / 任务防漏 / 商人清单 / 4 人 BD / 选装弹窗 / 永久增益）</summary>

| 🛡️ 一周目防剧透模式（锁幕与遮罩） | 🏆 成就防漏（15 提夫林实时存活监测） |
| :---: | :---: |
| ![一周目防剧透模式](docs/screenshots/spoiler_mode.png) | ![成就防漏与15提夫林监测](docs/screenshots/achievements.png) |

| 智能任务进度 & 奖励装备芯片 | 按商人采购清单 | 可视化选装面板 |
| :---: | :---: | :---: |
| ![智能任务进度与奖励装备芯片](docs/screenshots/quests.png) | ![按商人采购清单](docs/screenshots/vendors.png) | ![可视化装备挑选面板](docs/screenshots/loadout_picker.png) |

| 4 人智能 BD 规划（0 冲突预设） | 永久增益防漏 & 跨幕阶段校验 |
| :---: | :---: |
| ![4人智能BD规划与冲突消解](docs/screenshots/loadout.png) | ![永久增益与死灵书部分完成校验](docs/screenshots/milestones.png) |

</details>

---

## ❓ 常见问题（FAQ）

<details>
<summary><strong>1. 会不会影响 Steam / GOG 成就或破坏荣誉模式金骰子资格？</strong></summary>

**完全不会。** 工具不向游戏注入任何 DLL，不改动 `modsettings.lsx`，也绝不会写入或重打包你的 `.lsv` 存档文件；所有分析都在内存中或本地临时只读解包后展示，游戏端 `Modded` 标记始终保持 `False`。

</details>

<details>
<summary><strong>2. 清理浏览器缓存或升级新版本会丢失我手动勾选的装备/配装吗？</strong></summary>

**不会。** 在 Windows 本地服务模式下，你的手动勾选、成就核验、4 人 BD 方案、自定义标签和防剧透设置都会自动双写到磁盘 `data/user_profile.json` 与 `data/user_tags.json`。即便清空浏览器缓存或执行应用内自动更新，个人记录也会自动保留并恢复；你也可以随时在「存档总览」手动导出/导入完整 JSON 备份。

</details>

<details>
<summary><strong>3. 游戏内按了 F5 快速保存，但是页面没刷新？</strong></summary>

请先确认顶部状态栏显示绿色 `本地服务已连接`（Local Server Connected），且当前选中的是列表里**最新的一份存档**。为了避免你在查看历史旧档对比差异时被打断，当选中的不是最新档时，`F5 自动跟进` 会暂停切换，你可切回最新档或点击 `⚡ 重解析`。

</details>

<details>
<summary><strong>4. 不想来回切屏，如何在游戏内直接悬浮查看？</strong></summary>

Steam 玩家无需安装任何第三方注入工具：进游戏后按 **`Shift + Tab`** 打开 Steam 内置网页浏览器，直接访问工作台地址（如本地启动黑框里显示的 `http://127.0.0.1:18333/` 或线上演示版），点击浏览器窗口右上角的 **图钉（Pin）** 并拖动透明度滑块，再按 `Shift + Tab` 关掉覆盖层即可半透明钉在游戏画面里边打边看（按 `F5` 保存同样实时刷新）。非 Steam 玩家建议游戏内开启「窗口化」并留出侧边栏，或搭配副屏对照。

</details>

<details>
<summary><strong>5. Mac、Linux 或 Steam Deck 玩家也能检查自己的存档吗？</strong></summary>

**可以，零安装直接在浏览器完成。** 打开 **[在线工作台](https://dev-null-sec.github.io/bg3-save-workbench/)** 后，把本地 `.lsv` 存档文件直接拖进页面（或在页面内点「导入 .lsv 存档」选择文件），所有解包、剧情推演与装备归属全部在你的浏览器本地内存中完成，绝不上传至任何服务器。界面内还提供了 Mac 访达（`⌘ + Shift + G`）与 Steam Deck 默认存档路径的一键复制按钮；不过网页端受浏览器沙盒限制，无法像 Windows 桌面版那样在游戏按 `F5` 后自动后台监听刷新，需要手动拖入新存档。

</details>

<details>
<summary><strong>6. 支持多人联机存档吗？</strong></summary>

**支持。** 工具会自动从联机存档中读取每位玩家自建角色的自定义名字（遇到重名或未命名角色自动追加 `#1 / #2`），多人营地里的多口旅人箱也会自动标号为 `营地旅人箱 #1 / #2`，穿戴装备槽位按角色实体独立识别，不会与好友的背包混淆。

</details>

---

<details>
<summary>📁 项目目录结构（开发者参考）</summary>

```text
BG3存档工作台/
├── 启动存档工作台.bat             # Windows 中文一键启动与自更新自动重启入口
├── Launch_BG3_Save_Companion.bat  # Windows 纯英文一键启动入口（国际版 / Nexus Mods）
├── index.html                   # Vue 3 + Naive UI + Lucide + pinyin-pro 单页工作台
├── vendor/                      # 本地离线前端依赖（零外部 CDN 强依赖）
├── wasm/                        # 浏览器端零后端解析 Worker 与纯前端 WASM 运行时
├── docs/screenshots/            # 中英文 README 界面预览截图（zh & en/）
├── bin/
│   ├── Bg3SaveCore/             # Windows 与浏览器端共享的统一 .lsv / LSMF / Osiris 解析核心
│   ├── Bg3SaveTool.src/         # Windows 桌面端解析 CLI（.NET 8 + LSLib）
│   ├── Bg3SaveWasm.src/         # 浏览器端 WebAssembly 导出桥接层
│   ├── parse_save.ps1           # 存档列表扫描、缓存协调与调用入口
│   └── server.ps1               # 本地静态资源、F5 监听与流式自更新服务
└── data/
    ├── items_sprite.jpg         # 563 件官方装备原版图标雪碧图 (~890 KB)
    ├── maps/                    # 47 张官方解包第 1~3 幕小地图底图 (~8.6 MB)
    ├── maps_meta.json / .js     # 47 张地图世界坐标投影边界元数据
    ├── item_catalog.json / .js  # 563 件实装装备全量图鉴数据
    ├── builds_db.json / .js     # 24 套实机校验 BD、顺位替补与整队组合库
    ├── quest_guides.json / .js  # 158 条全量主支线攻略与奖励装备关联库
    ├── achievements.json / .js  # 成就防漏库（无人掉队 / 萨扎三救 / 金骰子体检 / Boss 挑战）
    ├── story_romance.json / .js # 队友恋爱阈值、17 处营地与 116 条长休事件防漏库
    ├── guide_checklist.json/.js # 永久增益、绝版关口与高危 Boss 提醒
    ├── i18n_en.json / .js       # 完整英文前端及全量图鉴/任务/剧情术语本地化包
    ├── demo_snapshot.js         # 在线演示用脱敏示例荣誉存档快照
    └── game_dict.json           # 中文本地化物品/角色/任务映射词典
```

</details>

## 🙏 致谢 & 开源协议

- 存档与剧情脚本解析基于开源项目 **[Norbyte/lslib](https://github.com/Norbyte/lslib)**；装备词条、任务分支与机制核对参考游戏解包数据及 **[bg3.wiki](https://bg3.wiki/)**。
- 全三幕装备流派定位与收集核对部分参考了社区作者 **Gatorix（贴吧 / B站）** 整理的《博德之门3 全装备收集图鉴》表格（仅作检索核对参考，未二传/二改原表文件）。
- 本项目基于 **[MIT License](LICENSE)** 开源，欢迎 Star ⭐、Issue 反馈与 PR 贡献。
