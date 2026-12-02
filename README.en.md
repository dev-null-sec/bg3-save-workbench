[简体中文](README.md) | **English**

# BG3 Save Companion (`bg3-save-workbench`)

**Zero-database, 100% offline & read-only** save inspector, missables tracker, interactive map, camp-queue predictor, and 4-player Honour Mode build planner for *Baldur's Gate 3* (Patch 8 ready).

> **Achievement & Honour Mode Safe**: Strictly read-only inspection of local `.lsv` saves. Never modifies game files, never writes to saves, and never flips `Modded=True`.

- 🌐 **Live Web App (No Install — PC / Tablet / Mobile)**: [https://dev-null-sec.github.io/bg3-save-workbench/](https://dev-null-sec.github.io/bg3-save-workbench/) (includes an anonymized Honour Mode preview save + blank planning mode)
- 💻 **Windows Local Save Reader**: [Download from Releases](../../releases/latest) — reads your `.lsv` saves directly on disk with real-time `F5` quicksave auto-follow and local auto-backup (`data/user_profile.json`)

---

## ✨ Key Features

| Module | What It Does |
| :--- | :--- |
| **568-Item Gear Catalog** | Covers all **568** obtainable items across Prologue–Act 3 (cut content pruned), complete with official in-game icons, verified rarities, **198** hoverable spell/skill tooltips, **307** unpacked `(X, Y)` coordinates (click to jump straight to the map), and custom build-tag JSON import/export |
| **47 Official Interactive Maps** | All **47** high-res in-game maps from Act 1 to Act 3 (**343** pins total: 307 gear + 8 Infernal Iron + 2 Mithral Ore + 26 Parasite Specimens), pan/zoom, pin clustering, auto-hide owned gear, live party position pin, and one-click jump from any coordinate badge across the site |
| **38 Key Merchants View** | Aggregates all act-specific vendor inventories (*Araj Oblodra*, *Roah Moonglow*, *Dammon*, *Quartermaster Talli*, *Sorcerous Sundries*, etc.) in scannable dual-column cards with total missing `gp` cost |
| **23 Patch 8 Builds & 4-Hero Planner** | Full Honour Mode coverage including Patch 8 subclasses (*Bladesinging Wizard*, *Hexblade*, *Giant Barbarian*, *Arcane Archer*, *Death Cleric*, *Oathbreaker*, etc.), proficiency & two-handed checks, **0-conflict** full-party presets, visual slot picker, 3-Act gear scaling, and **12 dynamic permanent-stat calculations** (*Auntie Ethel's Hair*, *Potion of Everlasting Vigour*, *Mirror of Loss*) |
| **158 Quest Guides & Missables Radar** | Covers all main/side/origin quests with linked reward item chips, cutoff red-lines, unstarted high-value side-quest radar, and a verified **First-Playthrough Spoiler-Safe Mode** (locks future acts, hides unrecruited companions, masks pending camp nights, and veils quest spoilers while preserving gear tracking) |
| **💖 Story, Approvals & Long-Rest Queue** | Native Patch 8 `StorySave.bin` (`LSLib v1.20.4` / Osiris `v1.15`) parsing: live `-50 to +100` approval scores for all **10 companions**, dating/partnered lock-ins, double-dating warnings, exact points to the next story threshold, live **1–8 Long Rest queue predictor** (with Partial Rest counts), completed camp log, and **116** missable camp-event checklist |
| **🏆 Achievements Monitor** | Dedicated tracking for **Leave No One Behind** (live survival scan of all **15** Tieflings: Alive / Knocked Out / Dead + 11 key steps), **She Cannot Be Caged!** (3 rescues + Minthara coexistence), **BOOOAL's Benediction** (companion-free sickle steal route), **Foehammer** gold dice eligibility, **Jack-of-all-Trades**, Shovel permanent summon, Karlach's engine, and 12 unpacked Boss/cumulative checks |
| **Local `.lsv` Inspector & `F5` Auto-Follow** | Offline read-only breakdown of party classes, daily elixirs, Longstrider/Aid/Heroes' Feast camp buffs, unconsumed tadpoles, Camp Chest & hireling gear, and save-to-save incremental diffs. Built-in **`F5` silent auto-follow** (only updates when you're viewing the latest save so inspecting older saves is never interrupted), local **`data/user_profile.json`** auto-persistence (clearing browser cache won't wipe your checkmarks/builds), and **EN / 中文** instant switching |

---

## 🚀 Quick Start

### 1. Web Edition (Zero Setup)
Open the [Online Companion](https://dev-null-sec.github.io/bg3-save-workbench/) (or open `index.html` locally) to browse all 568 items, 47 interactive maps, 38 merchants, 158 quest guides, and 23 builds. Toggle **EN / 中文** anytime in the top-right bar, and export/import full JSON backups from Save Overview.

### 2. Windows Local Save Reader (Live `.lsv` Analysis)
1. Install the [.NET 8 Runtime](https://dotnet.microsoft.com/download/dotnet/8.0) (or run `winget install Microsoft.DotNet.Runtime.8`).
2. Grab `bg3-save-workbench-vX.Y.Z-win.zip` from [Latest Release](../../releases/latest), extract it, and double-click **`启动存档工作台.bat`**.
   - **Auto-Updates (`v2.4.1+`)**: Built-in one-click online updater automatically falls back across GitHub Pages and `raw.githubusercontent.com`, supports both incremental SHA-256 syncs and full-ZIP self-upgrades (preserving `cache/` and `data/user_profile.json` / `user_tags.json`), and auto-restarts/reloads when local scripts update (`v2.4.0` users can upgrade to `v2.4.1` in-app directly; `v2.3.x` and older should extract the latest ZIP once).
3. Keep the tab open on a second monitor — hitting **`F5`** (or overwriting Honour Mode) refreshes your latest progress silently after ~1.5s. If your saves are outside the default folder, set `BG3_SAVE_DIR` before launching.

---

## 📸 Screenshots

| Save Overview & F5 Auto-Follow | 47 Official Interactive Maps |
| :---: | :---: |
| ![Save Overview](docs/screenshots/en/overview.png) | ![Interactive Maps](docs/screenshots/en/map.png) |

| Story Approvals & Long-Rest Queue | 568-Item Gear Catalog |
| :---: | :---: |
| ![Story & Camp Queue](docs/screenshots/en/story.png) | ![Gear Catalog](docs/screenshots/en/catalog.png) |

<details>
<summary>📷 More Previews (Spoiler-Safe Mode / Tiefling Survival Monitor / Quests / Merchants / Build Planner)</summary>

| Spoiler-Safe Mode | Leave No One Behind (15 Tieflings) |
| :---: | :---: |
| ![Spoiler-Safe Mode](docs/screenshots/en/spoiler_mode.png) | ![Achievements Monitor](docs/screenshots/en/achievements.png) |

| Smart Quest Tracker | Merchants Checklist | Visual Slot Picker |
| :---: | :---: | :---: |
| ![Quests](docs/screenshots/en/quests.png) | ![Merchants](docs/screenshots/en/vendors.png) | ![Slot Picker](docs/screenshots/en/loadout_picker.png) |

| 4-Hero Build Planner | Permanent Buffs & Tome Checks |
| :---: | :---: |
| ![Build Planner](docs/screenshots/en/loadout.png) | ![Permanent Buffs](docs/screenshots/en/milestones.png) |

</details>

---

## 🙏 Credits & License

- Save & story unpacking powered by [Norbyte/lslib](https://github.com/Norbyte/lslib); item stats, quest scripts, and English localization cross-referenced directly with unpacked game files and [bg3.wiki](https://bg3.wiki/).
- Released under the [MIT License](LICENSE).
