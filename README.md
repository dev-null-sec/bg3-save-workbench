<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/logo.light.png" />
  <img src="docs/logo.png" alt="BG3读档查漏助手 · BG3 Save Companion" width="560" />
</picture>

<p><strong>离线只读的《博德之门3》存档检查与攻略辅助工具</strong><br/>
导入本地 <code>.lsv</code> 存档（Windows 版支持游戏内按 <code>F5</code> 自动刷新），用于查看当前幕次的装备收集进度、地图位置、任务红线、长休剧情队列、成就条件与四人配装方案。</p>

<p>
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest">
    <img src="https://img.shields.io/badge/Release-v3.3.2-C9A45C?style=flat-square" alt="Release v3.3.2" />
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
  <a href="https://dev-null-sec.github.io/bg3-save-workbench/"><strong>🌐 在线网页版（免安装，Mac / Linux / Steam Deck / Windows）</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases"><strong>🇨🇳 国内镜像下载（CNB）</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest"><strong>💻 GitHub Releases</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175"><strong>🧩 Nexus Mods</strong></a>
</p>
<p>
  <a href="#-操作演示">🎬 操作演示</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-主要功能">🧩 主要功能</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-使用方式">🚀 使用方式</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-界面截图">📸 界面截图</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-常见问题">❓ 常见问题</a>
</p>

</div>

---

> [!IMPORTANT]
> **存档安全性说明**：本工具全程只读取 `.lsv` 存档文件内容，不修改游戏程序、不写入游戏目录或原存档，也不会触发 `Modded` 标记，荣誉模式与原版成就均可正常使用。Windows 本地版会将手动勾选、配装方案和防剧透设置备份在本地 `data/user_profile.json` 中，不依赖浏览器缓存。

---

## 🎬 操作演示

### 1. 存档查漏与地图定位
在总览页点选对应幕次即可筛选该幕未获取装备，点击条目中的坐标徽章可直接跳转到互动大地图并显示具体获取点位与前置条件。

<p align="center">
  <img src="docs/screenshots/demos/overview_to_map_zh.gif" alt="从存档总览跳转到图鉴与互动地图定位" width="840" />
</p>

### 2. 四人配装与存档加点对照
按当前队伍职业匹配流派配置，自动对比存档内角色等级对应的属性、专长与装备持有状态（已穿、已有或未获取），并支持在不撞车的前提下挑选替补装备。

<p align="center">
  <img src="docs/screenshots/demos/bd_live_audit_zh.gif" alt="四人配装、存档洗点对照与替补选装演示" width="840" />
</p>

### 3. 防剧透模式、长休队列与机制速查
开启防剧透后，会依据当前存档进度隐藏后续幕次的装备、地图、任务及未入队同伴；同时可查看近期长休剧情排队情况，以及残响、奥术敏锐、灼热等原版状态说明。

<p align="center">
  <img src="docs/screenshots/demos/spoiler_story_mech_zh.gif" alt="防剧透模式、长休队列与原版机制说明演示" width="840" />
</p>

---

## 🧩 主要功能

工具围绕当前读入的 `.lsv` 存档状态组织资料，减少玩家自行对照图文攻略的繁琐：

- **⚔️ 全三幕 563 件可获取装备与 37 位商人**
  自动识别装备当前处于穿戴中、角色背包、营地旅人箱、营地待命同伴还是尚未拾取的地图实体；按地区和商人汇总货单并统计核心装备花费。支持按流派标签筛选、拼音/名称搜索及手动勾选已处理装备。
- **🗺️ 47 张原版高清互动地图（382 处标点）**
  包含第 1 至 3 幕小地图底图及装备、地狱铁、秘银矿、精金模具、灵吸怪标本位置。点击「未获取」时已拿标点自动隐藏；点击站内任意 `(X, Y)` 坐标可直接定位到对应位置。
- **🏆 主支线进度、红线预警与成就检查**
  覆盖 158 条主支线进度及奖励装备关联，在进入山隘、莎尔神殿等剧情节点前标注会错过的任务与物品；内置「无人掉队」（15 名提夫林存活追踪）、「放了她！」（萨扎三救）、「波尔的恩惠」、荣誉模式金骰子资格与 21 场高危 Boss 应对参考。
- **💖 队友精确好感与长休事件预测**
  读取存档中的队友关系数值（`-50 ~ 100`）、暧昧/挚爱状态和恋爱人数上限提示，并列出接下来 1～8 次长休的待播剧情队列与 116 条全幕营地事件清单。
- **🧠 24 套 Patch 8 流派配装与冲突检测**
  支持四人（及扩编多人 Mod）队伍规划、鬼婆头皮 / 力量药水 / 失落之镜联动算点、与存档实穿加点对照，以及导出单人或整队配装图片。
- **🛡️ 一周目防剧透与游戏内查看**
  可按存档推进到的幕次遮蔽后续内容与待播长休剧透；Windows 版支持在游戏中按 `Shift + Tab` 打开 Steam 内置浏览器访问本地地址并钉选画面，配合 `F5` 快速保存自动刷新页面。

---

## 🚀 使用方式

### 方式一：🌐 在线网页版（Mac / Linux / Steam Deck / Windows 通用，免安装）
1. 打开 **[在线网页版](https://dev-null-sec.github.io/bg3-save-workbench/)**。
2. 点击页面顶部的 **「导入 .lsv 存档」** 或直接把 `.lsv` 文件拖进页面。所有解析均在浏览器本地完成，不会上传任何存档数据。

<details>
<summary>📂 各平台默认存档路径（网页内也可一键复制）</summary>

- **Windows**：`%LOCALAPPDATA%\Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story`
- **macOS**：`~/Library/Application Support/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`（在访达或文件选择框按 `⌘ + Shift + G` 粘贴即可前往）
- **Steam Deck / Linux**：`~/.local/share/Steam/steamapps/compatdata/1086940/pfx/drive_c/users/steamuser/AppData/Local/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`

</details>

### 方式二：💻 Windows 本地版（支持 `F5` 自动同步与 Steam 游戏内浮窗）
1. 从 **[CNB 镜像](https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases)** 或 **[GitHub Releases](https://github.com/dev-null-sec/bg3-save-workbench/releases/latest)** 下载压缩包并解压到本地普通目录。
2. 双击运行 **`启动存档工作台.bat`**（英文界面可运行 **`Launch_BG3_Save_Companion.bat`**），程序会自动扫描本机存档并打开网页。
3. 游玩期间保持启动后的黑色控制台窗口开启，游戏内按 `F5` 保存后网页会自动同步最新状态；也可在游戏中按 `Shift + Tab` 打开 Steam 浏览器访问 `http://127.0.0.1:18899/` 并固定在屏幕上。

---

## 📸 界面截图

<div align="center">

| 存档总览与全队状态 | 47 张互动大地图与标点详情 |
| :---: | :---: |
| ![存档总览](docs/screenshots/overview.png) | ![互动大地图](docs/screenshots/map.png) |
| **563 件装备图鉴与获取状态** | **按商人分组采购清单** |
| ![装备图鉴](docs/screenshots/catalog.png) | ![商人采购清单](docs/screenshots/vendors.png) |
| **四人配装规划与存档洗点对照** | **分幕挑装与替补查询** |
| ![智能配装](docs/screenshots/loadout.png) | ![槽位挑选](docs/screenshots/loadout_picker.png) |
| **任务进度与剧情关口提示** | **队友精确好感与长休队列** |
| ![任务进度](docs/screenshots/quests.png) | ![剧情与好感](docs/screenshots/story.png) |
| **一周目防剧透锁幕保护** | **无人掉队 15 提夫林与成就检查** |
| ![防剧透模式](docs/screenshots/spoiler_mode.png) | ![成就防漏](docs/screenshots/achievements.png) |

</div>

<details>
<summary>📱 查看更多截图（永久增益页与手机端浏览）</summary>

<div align="center">

| 永久增益与死灵书校验 | 手机端竖屏浏览 |
| :---: | :---: |
| ![永久增益](docs/screenshots/milestones.png) | <img src="docs/screenshots/mobile.png" alt="手机端竖屏浏览" width="320" /> |

</div>

</details>

---

## ❓ 常见问题

<details>
<summary><strong>1. 会不会影响荣誉模式或导致存档变成 Modded（无法解锁成就）？</strong></summary>

**不会。** 工具仅以只读方式读取 `.lsv` 存档文件，不写入存档也不改动游戏文件或内存，不会影响原版纯净存档的成就解锁资格。

</details>

<details>
<summary><strong>2. 已经喂给盖尔、卖掉或刻意跳过的装备怎么处理？</strong></summary>

可以在对应装备卡片右下角勾选 **「手动标记已拿」**，后续在未获取列表与配装选装中会自动记住状态。使用 Windows 本地版时，手动标记与配装记录会额外保存到本地配置文件，清除浏览器缓存也不会丢失。

</details>

<details>
<summary><strong>3. 网页版首次拖入存档加载较慢或超时怎么办？</strong></summary>

网页端首次解析 `.lsv` 需要下载约 10 MB 的本地解析组件（仅首次打开需要）。如果网络环境访问 GitHub 较慢，可切换网络后重试，或直接使用 **CNB 国内镜像** 下载 Windows 本地版本。

</details>

<details>
<summary><strong>4. 装了扩编多人 Mod（超过 4 人）、联机或非原版装备 Mod 能正常使用吗？</strong></summary>

**可以。** 配装页支持展开超 4 人队伍查看加点与穿戴情况；遇到非原版装备时会标为 Mod 装备而不报错中断；联机存档也能区分各玩家自建角色名字与营地内多口旅人箱。

</details>

<details>
<summary><strong>5. 手头没有存档文件，只想查装备、看地图或排配装能用吗？</strong></summary>

**可以。** 网页打开后内置了一份示例存档数据，也可以在顶部栏随时切换为「空白图鉴规划模式」，直接在电脑或手机浏览器中查装备、看地图标点和配装。

</details>

---

<details>
<summary>📁 项目目录结构（开发与贡献参考）</summary>

```text
bg3-save-workbench/
├── 启动存档工作台.bat             # Windows 中文启动入口
├── Launch_BG3_Save_Companion.bat  # Windows 英文启动入口
├── index.html                     # 前端页面主体（Vue 3 + Naive UI）
├── wasm/                          # 纯网页端解析 Worker 与 WebAssembly 运行时
├── bin/
│   ├── Bg3SaveCore/               # 共用 .lsv / LSMF / Osiris 解析核心
│   ├── Bg3SaveTool.src/           # Windows 桌面端命令行解析器
│   ├── Bg3SaveWasm.src/           # 浏览器 WebAssembly 桥接层
│   ├── parse_save.ps1             # 存档扫描与缓存控制
│   └── server.ps1                 # 本地静态服务、F5 监听与在线更新
├── data/                          # 563 件装备数据、47 张地图、任务/剧情/配装与英文词库
├── docs/screenshots/              # README 界面截图与操作演示动图
└── tests/                         # 回归测试与校验脚本
```

</details>

## 🙏 致谢与协议

- 存档解包基于开源项目 **[Norbyte/lslib](https://github.com/Norbyte/lslib)**；装备词条、游戏机制与任务条件对照自解包数据与 **[bg3.wiki](https://bg3.wiki/)**。
- 全三幕装备流派分类与收集核对部分参考了社区作者 **Gatorix（贴吧 / B站）** 整理的《博德之门3 全装备收集图鉴》（仅作核对参考，未附带或分发原表文件）。
- 本项目使用 **[MIT License](LICENSE)** 开源协议。
