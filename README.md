<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/logo.light.png" />
  <img src="docs/logo.png" alt="BG3读档查漏助手 · BG3 Save Companion" width="560" />
</picture>

<p><strong>《博德之门3》（Patch 8）离线存档查漏与配装辅助工具</strong><br/>
拖入本地 <code>.lsv</code> 存档即可查看当前幕次漏了哪些装备、地图标点在哪、长休队列还压着几段剧情、跨幕前会绝版什么，以及队伍加点和配装对照。<br/>
全程只读本地存档，不改游戏和原档，不影响荣誉模式与成就；手头没存档也能直接用网页自带的示例档先试。</p>

<p>
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest">
    <img src="https://img.shields.io/badge/Release-v3.7.3-C9A45C?style=flat-square" alt="Release v3.7.3" />
  </a>
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175">
    <img src="https://img.shields.io/badge/Nexus%20Mods-%2327175-D98F40?style=flat-square" alt="Nexus Mods #27175" />
  </a>
  <img src="https://img.shields.io/badge/Platforms-Mac%20%C2%B7%20Linux%20%C2%B7%20Steam%20Deck%20%C2%B7%20Win-0EA5E9?style=flat-square" alt="Cross-Platform Support" />
  <img src="https://img.shields.io/badge/Baldur's%20Gate%203-Patch%208-6B46C1?style=flat-square" alt="Patch 8 Ready" />
  <img src="https://img.shields.io/badge/Save%20Safety-Read--Only%20%C2%B7%20Honour%20Safe-2F855A?style=flat-square" alt="Read-Only & Honour Safe" />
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
  <a href="https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases"><strong>🇨🇳 国内镜像（CNB）</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest"><strong>💻 GitHub Releases</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175"><strong>🧩 Nexus Mods</strong></a>
</p>
<p>
  <a href="#-操作演示">🎬 操作演示</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-能用来做什么">🧭 能用来做什么</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-怎么用">🚀 怎么用</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-界面截图">📸 界面截图</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-常见问题">❓ 常见问题</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-贡献者与致谢">🤝 贡献者与致谢</a>
</p>

</div>

---

## 🎬 操作演示

### 1. 读档查漏与地图定位
在总览页点开当前幕次就能筛出还没拿的装备，点坐标直接跳到对应的原版小地图位置并查看获取条件。

<p align="center">
  <img src="docs/screenshots/demos/overview_to_map_zh.gif" alt="从存档总览跳转到图鉴与互动地图定位" width="840" />
</p>

### 2. 配装规划与存档加点对照
按队里实际职业匹配参考配装，直接对照存档里当前的等级、属性、专长和持装状态，冲突装备可以直接挑替补。

<p align="center">
  <img src="docs/screenshots/demos/bd_live_audit_zh.gif" alt="四人配装、存档洗点对照与替补选装演示" width="840" />
</p>

### 3. 防剧透锁幕、长休队列与机制速查
开荒周目可以打开防剧透，按当前进度隐藏后面幕次的地图、任务和队友；同时查看近期长休待播剧情和残响、奥术敏锐、灼热等原版机制说明。

<p align="center">
  <img src="docs/screenshots/demos/spoiler_story_mech_zh.gif" alt="防剧透模式、长休队列与原版机制说明演示" width="840" />
</p>

---

## 🧭 能用来做什么

### 1. 读档查装备与自动隐藏已拿地图标点
- 覆盖全三幕 564 件可获取装备与 38 位商人，直接读出每件装备现在穿在谁身上、在谁背包、在旅人箱、在营地队友手里，还是还没捡。
- 商人页按地区和商人归类货单，统计未买核心装和所需金币；已经喂给盖尔或卖掉的装备可以手动勾掉。
- 内置 47 张原版小地图，标出装备、地狱铁、秘银矿、精金模具和灵吸怪标本位置。切到「未获取」后已拿标点会自动隐藏，站内任意 `(X, Y)` 坐标点一下就能直接定位。

### 2. 长休队列、好感进度与跨幕绝版检查
- 直接读取存档里的队友好感数值、暧昧/挚爱状态和双暧昧上限，列出接下来 1～8 次长休待播的营地事件队列，方便决定要不要用部分休息清队列。
- 推进山隘、暗影界水池、变形池等关键节点前，集中列出即将绝版的装备、永久增益和支线任务；内置「无人掉队」15 名提夫林存活状态、萨扎三救、「波尔的恩惠」与荣誉模式金骰子资格检查。

### 3. 存档实况对照与配装沙盘
- 按当前角色等级把存档里的真实开卡加点、已选专长和穿戴装备跟配装方案做对照，提醒覆盖属性、奇数点数浪费和唯一装备撞车。
- 支持四人（及扩编多人 Mod）队伍规划，联动计算鬼婆头皮、永恒活力药水、失落之镜和带上限装备的叠加结果，并可导出单人或整队高清配装图。

### 4. 顺带整合的参考与多端兼容
- 内置 26 套 Patch 8 参考配装、21 场高危 Boss 应对要点，以及原版状态词条速查，当作翻手可查的参考。
- **一周目防剧透**：按当前存档幕次遮蔽后续内容和待播长休剧透，切换不同存档时会自动清空临时偷看记录。
- **联机与 Mod 兼容**：支持扩编超 4 人小队、非原版装备标记，联机存档会区分各玩家自建角色名和多口旅人箱；手机浏览器自带底部导航栏，躺着查图鉴和地图也顺手。
- **AI 存档简报与本地 MCP 接入**：网页版与本地版均可一键复制脱敏的 Markdown 存档简报直接粘贴给任意 AI 讨论路线与配装；Windows 本地版内置只读 MCP 服务，可接入 Codex CLI / Claude Code / Cursor / Cherry Studio，让 AI 直接查档规划并把配装方案同步回工作台 BD 沙盘（支持一键撤销，绝不修改游戏存档）。

---

## 🚀 怎么用

### 方式一：🌐 在线网页版（Mac / Linux / Steam Deck / Windows 通用）
1. 直接打开 **[在线网页版](https://dev-null-sec.github.io/bg3-save-workbench/)**。
2. 点顶部 **「导入 .lsv 存档」**，或把存档文件直接拖进页面。
   - **选文件提醒**：请进入 `Story` 目录下对应存档名称的**子文件夹**，选中里面的 `.lsv` 文件（不要选外层文件夹，也不要选 `meta.lsf`）。

<details>
<summary>📂 各系统默认存档目录（网页内也可一键复制）</summary>

- **Windows**：`%LOCALAPPDATA%\Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story`
- **macOS**：`~/Library/Application Support/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`（在访达或选文件窗口按 `⌘ + Shift + G` 粘贴回车直达）
- **Steam Deck / Linux**：`~/.local/share/Steam/steamapps/compatdata/1086940/pfx/drive_c/users/steamuser/AppData/Local/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`

</details>

### 方式二：💻 Windows 本地版（游戏内按 `F5` 自动同步）
1. 从 **[CNB 国内镜像](https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases)** 或 **[GitHub Releases](https://github.com/dev-null-sec/bg3-save-workbench/releases/latest)** 下载压缩包，**先完整解压到普通文件夹**（别在压缩包预览里直接双击）。
2. 双击 **`启动存档工作台.bat`**（英文界面用 **`Launch_BG3_Save_Companion.bat`**），会自动扫描本地存档并打开页面。第一次打开如果 Windows 弹安全提示，点「更多信息 → 仍要运行」即可；介意的话直接用上面的在线网页版，核心功能一致。
3. **可选提速（推荐安装 .NET 8 运行时）**：未安装 `.NET 8` 也能直接启动，工具会自动改用内置浏览器引擎读取本地存档；安装后大存档解析速度快很多，并支持本地缓存对比与本地 MCP。点击直达 **[微软官方 .NET 8.0 (x64) 安装包](https://aka.ms/dotnet/8.0/dotnet-runtime-win-x64.exe)**（备用：[微软官方下载页](https://dotnet.microsoft.com/zh-cn/download/dotnet/8.0) 或终端运行 `winget install Microsoft.DotNet.Runtime.8`），装完关闭黑框重开即可生效；启动脚本未检测到 `.NET 8` 时也会提供一键下载/安装提示。
4. 游玩时保持小黑框开着，游戏里按 `F5` 保存后页面会自动刷新；也可以在游戏里按 `Shift + Tab` 打开 Steam 内置浏览器访问 `http://127.0.0.1:18333/`，钉在画面上边玩边看。
5. 本地版支持页面内一键在线更新，更新弹窗里也带了「校验并修复文件」，误删或文件损坏时可以一键补回。
6. 如需搭配 AI 工具规划路线或配装，在页面顶部「更多工具 → AI / MCP 接入指南」里可直接复制 Codex CLI / Claude Code / Cursor 的配置文件与常用提问模板，也支持一键复制当前存档简报。

---

## 📸 界面截图

<div align="center">

| 存档总览与全队状态 | 47 张互动大地图与标点详情 |
| :---: | :---: |
| ![存档总览](docs/screenshots/overview.png) | ![互动大地图](docs/screenshots/map.png) |
| **564 件装备图鉴与获取状态** | **按商人分组采购清单** |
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
<summary><strong>1. 会影响荣誉模式或成就解锁吗？</strong></summary>

**不会。** 工具只读取 `.lsv` 存档，不会改游戏文件和原存档，也不会给存档打 Mod 标记。

</details>

<details>
<summary><strong>2. 已经喂给盖尔、卖掉或打算跳过的装备怎么标？</strong></summary>

点装备卡片右下角的 **「手动标记已拿」**，后续在未获取列表和配装选装里就会自动跳过。Windows 本地版会把勾选和配装存在本地配置文件里，清浏览器缓存也不会丢。

</details>

<details>
<summary><strong>3. 网页版第一次导档加载慢或超时怎么办？</strong></summary>

网页端首次读档会下载一次约 10 MB 的本地解析组件（之后走缓存）。访问 GitHub 慢的话可以换网络重试，或者直接去 **CNB 国内镜像** 下 Windows 本地版。

</details>

<details>
<summary><strong>4. 装了多人扩编 Mod、联机档或自定义装备 Mod 能用吗？</strong></summary>

**可以。** 配装页支持展开超 4 人队伍，非原版装备会标为 Mod 装备，联机档也能自动区分不同玩家和营地多口旅人箱。

</details>

<details>
<summary><strong>5. 手头没存档，只想查装备、看地图或排配装可以吗？</strong></summary>

**可以。** 打开网页默认带了一份示例荣誉档，也可以切到「空白图鉴规划模式」当普通图鉴和配装器用。

</details>

---

## 🤝 贡献者与致谢

感谢每一位提交修复、补充数据与参与体验测评的贡献者，欢迎继续提 Issue 或 PR：

<table>
  <tr>
    <td align="center" width="240" valign="top">
      <a href="https://github.com/dev-null-sec">
        <img src="https://avatars.githubusercontent.com/u/62527393?v=4&s=144" width="76" height="76" alt="dev-null-sec" /><br />
        <sub><b>@dev-null-sec</b></sub>
      </a><br />
      <sub>项目作者与主维护</sub><br />
      <sub>架构设计 · 解析器 · 数据与双语维护</sub>
    </td>
    <td align="center" width="240" valign="top">
      <a href="https://github.com/luo-5">
        <img src="https://avatars.githubusercontent.com/u/174707270?v=4&s=144" width="76" height="76" alt="luo-5" /><br />
        <sub><b>@luo-5</b></sub>
      </a><br />
      <sub>核心贡献者</sub><br />
      <sub>安全加固 · 存档/BD 审计修复 · 体验测评 (<a href="https://github.com/dev-null-sec/bg3-save-workbench/pull/15">#15</a> <a href="https://github.com/dev-null-sec/bg3-save-workbench/pull/16">#16</a> <a href="https://github.com/dev-null-sec/bg3-save-workbench/issues/17">#17</a> <a href="https://github.com/dev-null-sec/bg3-save-workbench/pull/18">#18</a>)</sub>
    </td>
    <td align="center" width="240" valign="top">
      <a href="https://github.com/attack-delete">
        <img src="https://avatars.githubusercontent.com/u/225828020?v=4&s=144" width="76" height="76" alt="attack-delete" /><br />
        <sub><b>@attack-delete</b></sub>
      </a><br />
      <sub>代码与数据贡献者</sub><br />
      <sub>双手武器 · 双语地图定位与重名消歧 (<a href="https://github.com/dev-null-sec/bg3-save-workbench/pull/13">#13</a>)</sub>
    </td>
  </tr>
</table>

- 存档解包基于开源项目 **[Norbyte/lslib](https://github.com/Norbyte/lslib)**；装备词条、游戏机制与任务条件对照自解包数据与 **[bg3.wiki](https://bg3.wiki/)**。
- 全三幕装备流派分类与收集核对部分参考了社区作者 **Gatorix（贴吧 / B站）** 整理的《博德之门3 全装备收集图鉴》（仅作核对参考，未附带或分发原表文件）。
- 本项目使用 **[MIT License](LICENSE)** 开源协议，允许转载与二次开发，请保留原作者署名与协议声明。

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
├── data/                          # 564 件装备数据、47 张地图、任务/剧情/配装与英文词库
├── docs/screenshots/              # README 界面截图与操作演示动图
└── tests/                         # 回归测试与校验脚本
```

</details>
