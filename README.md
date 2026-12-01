# 《博德之门3》通用 Web 可视化存档工作台与智能 BD / 查漏图鉴

**零数据库、100% 离线只读**的《博德之门3》（Baldur's Gate 3）Web 存档分析、防绝版查漏与 4 人智能 BD 规划工具。

- 🌐 **在线体验（手机/平板/PC 免安装）**：[https://dev-null-sec.github.io/bg3-save-workbench/](https://dev-null-sec.github.io/bg3-save-workbench/)（内置脱敏示例荣誉存档，可一键切空白图鉴）
- 💻 **Windows 完整读档版**：[前往 Releases 下载整合包](../../releases)（读取本机 `.lsv` 存档，绝对只读，不改存档、不触发 Modded，**荣誉模式金骰子与成就安全**）

---

## ✨ 核心功能一览

| 模块 | 核心能力 |
| :--- | :--- |
| **568 件原版图标图鉴** | 568/568 实装可获取装备（已全面剔除删减废案）、官方原版图标雪碧图、按继承链校对品阶、**198 件附带法术悬停详情**、307 处解包 `(X, Y)` 坐标（点击直达大地图定位）、中英/全拼首字母检索与 JSON 导入导出 |
| **47 张原版高清互动大地图** | 解包第 1 / 1.5 / 2 / 3 幕 **47 张官方原版全彩小地图**（共 **343 个标点**：307 处装备 + 8 处地狱铁 + 2 处秘银矿 + 26 处灵吸怪标本），支持滚轮缩放平移、标点聚合与详情卡、已拿物品在「未获取」视图自动隐藏、实时定位当前小队坐标；全站坐标标签组件化点击弹窗直跳对应位置 |
| **38 位商人采购清单** | 按第 1 / 1.5 / 2 / 3 幕聚合全部关键商人（含阿拉吉风险戒指、军械库敏捷之铠等），双列图标卡片展示，实时汇总核心已拿与待购总底价 `gp` |
| **18 套智能 BD 规划** | 覆盖 Patch 8 新子职与主流荣誉流派，对照游戏本体完成**护甲熟练度与双手武器校验**，4 套整队组合全幕 **0 冲突**；带可视化选装弹窗、一键消解唯一装备撞车、按存档职业匹配、三幕切换与图鉴缺口联动 |
| **62 条智能任务防漏** | 关联 **145 处带图标奖励装备芯片**；内置「本幕未触发高价值支线雷达」与按幕分级的绝版预警红线，默认折叠英文 QuestID 噪音 |
| **永久增益 & 绝版雷达** | 覆盖鬼婆头皮 / 力量药 / 失落之镜 / 死灵书等全周目增益与高危 Boss 避坑，实时评估 5 大不可逆剧情关口 |
| **🏆 成就防漏追踪** | 独立专题追踪**「无人掉队」15 名监听提夫林存活状态实时监测与 11 处关键节点**、**「放了她！」萨扎三救（含共存路线）**；读档自动核验荣誉模式金骰子资格、万金油 12 职业进度、小趴铲永久契约与卡菈克引擎状态，附 12 项已按解包代码核验的 Boss / 累计成就追踪 |
| **`.lsv` 实机存档体检** | Windows 本地离线只读解析出战小队职业、每日灵药、营地 Buff、未消耗蝌蚪、营地同伴、带图标/中文品阶的全队与旅人箱库存及历史存档增量 Diff，支持一键导出纯净 HTML 战报 |

---

## 🚀 快速开始

### 1. 纯网页版（推荐直接体验）
直接打开 [在线工作台](https://dev-null-sec.github.io/bg3-save-workbench/)（或本地双击 `index.html`），即可使用全图鉴、商人清单、158 条全量任务攻略与 18 套 BD 规划；自定义勾选与配装自动保存在浏览器本地。

### 2. Windows 本地读档版（解析本机 `.lsv` 存档）
1. 确保已安装 [.NET 8 Runtime](https://dotnet.microsoft.com/download/dotnet/8.0)（或终端执行 `winget install Microsoft.DotNet.Runtime.8`）。
2. 在 [Latest Release](../../releases/latest) 下载最新桌面整合包 `bg3-save-workbench-vX.Y.Z-win.zip` 解压，双击 **`启动存档工作台.bat`** 即可自动扫描存档并打开工作台（**v2.1.2 起支持页面内自动检测新版本与在线增量更新**，后续升级无需手动重新下载压缩包）。
3. 游戏内新存档后点击网页顶部 **`⚡ 重解析`** 增量刷新；若存档不在默认目录，可先设置环境变量 `BG3_SAVE_DIR` 再启动。

---

## 📸 界面预览

| 存档总览 & 绝版预警雷达 | 568 原版图标全装备图鉴 |
| :---: | :---: |
| ![存档总览与绝版预警雷达](docs/screenshots/overview.png) | ![全装备图鉴与地区查漏](docs/screenshots/catalog.png) |

| 智能任务进度 & 未触发支线雷达 | 可视化选装面板 & BD 替补提示 |
| :---: | :---: |
| ![智能任务进度与未触发支线雷达](docs/screenshots/quests.png) | ![可视化装备挑选面板](docs/screenshots/loadout_picker.png) |

<details>
<summary>📷 展开查看更多界面截图（按商人采购清单 / 4 人 BD 总览 / 永久增益与避坑）</summary>

| 按商人采购清单 | 4 人智能 BD 规划（0 冲突预设） | 永久增益防漏 & 高危 Boss 避坑 |
| :---: | :---: | :---: |
| ![按商人采购清单](docs/screenshots/vendors.png) | ![4人智能BD规划与冲突消解](docs/screenshots/loadout.png) | ![永久增益与高危Boss避坑](docs/screenshots/milestones.png) |

</details>

---

<details>
<summary>📁 项目目录结构（开发者参考）</summary>

```text
BG3存档工作台/
├── 启动存档工作台.bat          # Windows 一键启动入口（含 .NET 8 检测）
├── index.html                   # Vue 3 + Naive UI + Lucide + pinyin-pro 单页工作台
├── vendor/                      # 本地离线前端依赖
├── docs/screenshots/            # README 界面预览截图
├── bin/
│   ├── Bg3SaveTool.* / LSLib*   # 基于 LSLib 的只读 .NET 8 存档解包器与源码
│   ├── parse_save.ps1           # .lsv 存档解析、Buff/蝌蚪体检与关口评估引擎
│   └── server.ps1               # 本地静态资源与解析 API 服务
└── data/
    ├── items_sprite.jpg         # 568 件官方装备原版图标雪碧图 (~890 KB)
    ├── maps/                    # 47 张官方解包第 1~3 幕小地图底图 (~8.6 MB)
    ├── maps_meta.json / .js     # 47 张地图世界坐标投影边界元数据
    ├── item_catalog.json / .js  # 568 件实装装备全量图鉴数据
    ├── builds_db.json / .js     # 18 套实机校验 BD、顺位替补与整队组合库
    ├── quest_guides.json / .js  # 62 条主支线攻略与 145 处奖励装备关联库
    ├── achievements.json / .js  # 成就防漏库（无人掉队 / 萨扎三救 / 金骰子体检 / Boss 挑战）
    ├── guide_checklist.json/.js # 永久增益、绝版关口与高危 Boss 提醒
    ├── demo_snapshot.js         # 在线演示用脱敏示例荣誉存档快照
    └── game_dict.json           # 中文本地化物品/角色/任务映射词典
```

</details>

## 🙏 致谢 & License

- 存档解包基于 [Norbyte/lslib](https://github.com/Norbyte/lslib)，装备与百科数据核对参考游戏解包资源及 [bg3.wiki](https://bg3.wiki/)。
- 本项目采用 [MIT License](LICENSE) 开源。
