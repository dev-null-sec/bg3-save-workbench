<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo.en.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/logo.en.light.png" />
  <img src="docs/logo.en.png" alt="BG3 Save Companion" width="560" />
</picture>

<p><strong>Zero-database, 100% offline &amp; read-only save inspector, interactive map, camp-queue predictor, and 4-hero Honour Mode planner for <em>Baldur's Gate 3</em> (Patch 8).</strong></p>

<p>
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest">
    <img src="https://img.shields.io/badge/Release-v3.0.4-C9A45C?style=flat-square" alt="Release v3.0.4" />
  </a>
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175">
    <img src="https://img.shields.io/badge/Nexus%20Mods-%2327175-D98F40?style=flat-square" alt="Nexus Mods #27175" />
  </a>
  <img src="https://img.shields.io/badge/Platforms-Mac%20%C2%B7%20Linux%20%C2%B7%20Steam%20Deck%20%C2%B7%20Win-0EA5E9?style=flat-square" alt="Cross-Platform Support" />
  <img src="https://img.shields.io/badge/Baldur's%20Gate%203-Patch%208%20Ready-6B46C1?style=flat-square" alt="Patch 8 Ready" />
  <img src="https://img.shields.io/badge/Save%20Safety-100%25%20Read--Only%20%C2%B7%20Honour%20Safe-2F855A?style=flat-square" alt="100% Read-Only & Honour Safe" />
  <img src="https://img.shields.io/badge/i18n-English%20%2F%20%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-D97706?style=flat-square" alt="Bilingual EN/ZH" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-4B5563?style=flat-square" alt="MIT License" />
  </a>
</p>

<p>
  <a href="README.md">简体中文</a> &nbsp;|&nbsp; <strong>English</strong>
</p>

<p>
  <a href="https://dev-null-sec.github.io/bg3-save-workbench/"><strong>🌐 Online Web App</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest"><strong>💻 GitHub Releases</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases"><strong>🇨🇳 CNB Mirror (CN)</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175"><strong>🧩 Nexus Mods</strong></a>
</p>
<p>
  <a href="#-screenshots">📸 Screenshots</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-quick-start">🚀 Quick Start</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-faq">❓ FAQ</a>
</p>

</div>

---

> [!IMPORTANT]
> **Achievement & Honour Mode Safe**: Strictly offline and read-only inspection of local `.lsv` saves. Never hooks into the game process, never writes to save files, and never flips `Modded=True`. Your personal checkmarks, party builds, and spoiler settings auto-sync locally to `data/user_profile.json` so clearing your browser cache will not wipe your progress.

---

## 📊 At a Glance

<div align="center">

| **563** | **47** | **37** | **24** | **158** | **116** |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Obtainable Items<br>(Official Icons) | Interactive Maps<br>(`382` Unpacked Pins) | Key Merchants<br>Grouped by Act | Patch 8 Builds<br>(`0` Gear Conflicts) | Quest Guides &<br>Cutoff Red-Lines | Long-Rest Events<br>Queue Predictor |

</div>

---

## ✨ Built to Bridge Guides with Your Live Save

Wikis and community guides are invaluable for looking up full game mechanics; during an active playthrough—especially Honour Mode—**BG3 Save Companion** pairs structured reference data directly with your local `.lsv` save so you can see what applies to *this* run at a glance:

| Common Playthrough Challenge | How BG3 Save Companion Helps |
| :--- | :--- |
| 🔍 **Tracking equipped gear, camp storage & missing quests** | Shows equipped slot gear cleanly on party cards, groups bag & Traveller's Chest items in **Backpack & Camp**, and highlights uncollected BiS gear and missable side quests |
| 🗺️ **Locating exact spots from coordinates alone** | Renders **47 unpacked official full-color Act 1–3 maps** (`382` pins for gear, Infernal Iron, Mithral Ore, Adamantine Moulds, and Parasites) — click any `(X, Y)` coordinate badge anywhere in the app to jump straight to the pin |
| 💕 **Managing camp scene priority & approval thresholds** | Natively parses Patch 8 `StorySave.bin` (`LSLib v1.20.4` / Osiris `v1.15`) for exact `-50 to +100` approval across all 10 companions, romance lock-ins, and the live **1–8 Long Rest queue** |
| 🛡️ **Avoiding spoilers on a first playthrough** | Built-in **Spoiler-Safe Mode** locks future acts, hides unrecruited companions, and masks pending camp scene titles while keeping missables tracking intact |

---

## 🧩 Core Modules

### 1. 💻 Cross-Platform Browser `.lsv` Reader · Co-op Support · `F5` Auto-Follow
- **Zero-Backend Client-Side Save Reader (Mac / Linux / Steam Deck / Windows)**: Open the web app, click **Open .lsv Save** or drag & drop any `.lsv` file onto the page, and parse everything inside a local browser worker with zero uploads. Drop multiple saves sequentially to switch or diff them in memory.
- **Multiplayer Co-op Support**: Extracts custom character names for Co-op custom Tav heroes (automatically numbering `#1 / #2` on duplicates), labels multiple Camp Traveller's Chests separately (`Traveller's Chest #1 / #2 (Camp)`), and tracks equipped items per character entity.
- **Full Party & Camp Audit + `F5` Silent Sync**: Inspect active classes, daily elixirs, Longstrider / Aid / Heroes' Feast camp buffs, unconsumed Illithid tadpoles, camp companions, Camp Chest inventory, and save-to-save incremental diffs; the Windows launcher adds background `1.2s` file-watching for instant `F5` updates.
- **Portable Backup & HTML Export**: Export a sanitized bilingual HTML run report, or explore the built-in anonymized Honour Mode sample save & blank planning mode anytime on desktop or mobile.

### 2. ⚔️ 563-Item Catalog · 47 Official Maps · 37 Merchants
- **563 Obtainable Items**: Cut content pruned and calibrated against game data for exact weapon/armour/shield AC and Honour Mode rarities, paired with official sprite-sheet icons, strict **16 color-coded build tags** (with Gold/Purple/Blue/Green/White rarity filters), **160+ item-granted spell tooltips** (dice, range, saves), **340** unpacked coordinates, and custom build-tag JSON import/export.
- **Vanilla Mechanics Compendium & 38 Condition Popups**: Click/hover any highlighted gear keyword (**Reverberation, Arcane Acuity, Arcane Synergy, Radiating Orb, Heat, Lightning Charges**, etc.) for exact BG3 rules, or open the two-pane **Mechanics Compendium** (`3` comparison matrices, `41` glossary entries, and `7` common myths).
- **47 Interactive Act 1–3 Maps**: Pan & zoom (including mobile two-finger pinch-zoom) across all 47 official maps (**382 pins**: 340 gear + 8 Infernal Iron + 2 Mithral Ore + 6 Adamantine Moulds + 26 Parasite Specimens), with clustering, auto-hide owned gear, and a live party position pin.
- **37 Key Merchants**: Syncs with the Region filter, presenting scannable dual-column vendor cards (*Araj Oblodra*, *Roah Moonglow*, *Dammon*, *Quartermaster Talli*, *Sorcerous Sundries*, etc.) with remaining `gp` totals.

### 3. 💖 Story Approvals & Long-Rest Queue Predictor
- **Native Patch 8 `StorySave.bin` Decoding**: Reads live Osiris `v1.15` story state without any in-game mods.
- **Companion Thresholds & Romance Safety**: Tracks `-50 to +100` approval for all **10 companions**, dating/partnered lock-in states, double-dating warnings, and exact points needed for the next story threshold.
- **Camp Night Queue**: Predicts the next **1–8 queued camp nights** (including recommended consecutive Partial Rests), logs already-triggered scenes, and tracks **116** missable camp events.

### 4. 🏆 Achievements · Permanent Buffs · 158 Quest Guides
- **High-Risk Achievement Monitors**:
  - **Leave No One Behind**: Live survival scan of all **15** tracked Tieflings (`Alive` / `Knocked Out` / `Dead`) + **11** key rescue milestones;
  - **She Cannot Be Caged!**: Sazza 3-rescue route tracker (including Minthara coexistence);
  - **BOOOAL's Benediction** (companion-free sickle steal route), **Foehammer** gold dice eligibility, **Jack-of-all-Trades**, Shovel permanent summon, Karlach's engine, and 12 unpacked Boss/cumulative checks.
- **158 Step-Aware Quest Guides, 21 Encounter Dossiers & 11 Fatal Redlines**: Tracks multi-act quest stage steps cleanly, links reward gear chips directly, highlights **20 curated high-value story nodes**, **11 instant Game Over dialogue traps**, **21 structured Honour Boss Encounter Dossiers** (master-detail index, numbered prep/tactics steps, Legendary Actions & Weaknesses), and Act-split permanent stat buffs.

### 5. 🧠 24 Patch 8 Honour Builds & `2x HD` Poster Export (`0`-Conflict Full Party)
- Covers Patch 8 subclasses (*Bladesinging Wizard*, *Hexblade*, *Giant Barbarian*, *Arcane Archer*, *Death Cleric*, *Oathbreaker*, etc.) with armour proficiency & two-handed weapon checks.
- Supports **editable 6-stat & feat customization**, Act / Act 1.5–capped visual slot picker, **one-click owned-inventory fill** from your live save, automatic unique-item conflict resolution, save-class matching, and **12 dynamic permanent-stat calculations**.
- **`2x HD` Build Poster PNG Export & Clipboard Copy**: Export single-build or 4-hero party cheat-sheets in **`2160 px` portrait** or **`3200 px` desktop landscape** directly as sharp PNG downloads or clipboard images (responsive across desktop & mobile).

---

## 🚀 Quick Start

### Option 1: Web Edition (Zero Install — Mac / Linux / Steam Deck / Windows)
1. Open the **[Online Companion](https://dev-null-sec.github.io/bg3-save-workbench/)**.
2. **Drag & Drop Any Local `.lsv` Save**: Click **Open .lsv Save** or drop your `.lsv` file directly onto the browser window for full local inspection with zero server uploads (click **"Where are my saves?"** in-app for 1-click path copy):
   - **macOS**: `~/Library/Application Support/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story` (since `~/Library` is hidden by default, press `⌘ + Shift + G` in Finder or inside the browser file-picker dialog and paste to jump straight there; older/migrated installs may use `~/Documents/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`)
   - **Steam Deck / Linux**: `~/.local/share/Steam/steamapps/compatdata/1086940/pfx/drive_c/users/steamuser/AppData/Local/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`
   - **Windows**: `%LOCALAPPDATA%\Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story`
3. **Multi-Save Diffing & Blank Mode**: Drop multiple `.lsv` saves in the same session to switch or compare diffs, or use the built-in sample Honour Mode save / Blank Catalog Mode with the **EN / 中文** switcher.
   > Note: Opening local HTML directly via `file://` restricts browser background workers — use the hosted GitHub Pages link or a local HTTP server to inspect `.lsv` saves.

### Option 2: Windows Local Save Reader (Live `.lsv` Inspection + In-App Auto-Updates)
1. **Prerequisite**: Install the **[.NET 8 Runtime](https://dotnet.microsoft.com/download/dotnet/8.0)** (or run in PowerShell):
   ```powershell
   winget install Microsoft.DotNet.Runtime.8
   ```
2. **Download & Launch (Standalone Tool — Do NOT install via Vortex / BG3MM)**:
   - Download `bg3-save-workbench-vX.Y.Z-win.zip` via **[GitHub Latest Release](https://github.com/dev-null-sec/bg3-save-workbench/releases/latest)**, **[Nexus Mods (#27175 · Manual Download)](https://www.nexusmods.com/baldursgate3/mods/27175)**, or **[CNB Releases (Mainland China Mirror)](https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases)**.
   - Extract anywhere outside BG3's `Mods` folder, and double-click **`Launch_BG3_Save_Companion.bat`** (or `启动存档工作台.bat` for Chinese console messages).
3. **In-App Auto-Updater (`v2.4.1+`, CNB & GitHub Dual-Mirror in `v3.0.1+`)**: No more manually re-downloading ZIPs on every release — click the update button in the web UI for a live streaming progress bar, automatic SHA-256 verified fallback across GitHub Pages, `raw.githubusercontent.com`, and **CNB** (prioritized on Chinese systems), full-ZIP self-upgrades preserving `cache/` & `data/user_profile.json`, and automatic backend restart.
4. **Custom Save Path**: If your saves live outside the default `%LocalAppData%\Larian Studios\Baldur's Gate 3\PlayerProfiles` folder, set `BG3_SAVE_DIR` before launching:
   ```cmd
   set BG3_SAVE_DIR=D:\Your\Custom\SaveFolder
   ```

---

## 📸 Screenshots

| Save Overview & `F5` Auto-Follow | 47 Official Interactive Maps |
| :---: | :---: |
| ![Save Overview](docs/screenshots/en/overview.png) | ![Interactive Maps](docs/screenshots/en/map.png) |

| Story Approvals & Long-Rest Queue | 563-Item Gear Catalog |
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

## ❓ FAQ

<details>
<summary><strong>1. Can inspecting my saves affect Steam/GOG achievements or void Honour Mode?</strong></summary>

**Never.** BG3 Save Companion performs strictly read-only unpacking of `.lsv` files on disk, never injects anything into the game process, never edits `modsettings.lsx`, and never writes back to your saves — `Modded` remains `False`.

</details>

<details>
<summary><strong>2. Will clearing my browser cache or auto-updating erase my checkmarks and builds?</strong></summary>

**No.** When running the Windows local server, your manual checkmarks, achievement verification states, 4-hero loadouts, custom tags, and spoiler preferences automatically sync to `data/user_profile.json` and `data/user_tags.json` on disk. You can also export/import full JSON backups anytime from Save Overview.

</details>

<details>
<summary><strong>3. I pressed F5 in-game, why didn't the page switch automatically?</strong></summary>

Make sure the top badge says `Local Server Connected` and you have the **newest** save selected. By design, `F5` auto-follow stays silent when you're inspecting an older historical save so it never interrupts your comparison — switch back to the latest save or click **`Reparse`** to refresh manually.

</details>

<details>
<summary><strong>4. Can I view the companion in-game without Alt-Tabbing?</strong></summary>

Yes — for Steam players, press **`Shift + Tab`** in-game, open Steam's built-in **Web Browser**, enter the local URL printed in the launcher console (e.g., `http://127.0.0.1:18333/` or the online demo), click the **Pin** icon in the top-right corner, and adjust the opacity slider. Closing `Shift + Tab` keeps the live interactive workbench pinned semi-transparently over BG3 (even on Vulkan / fullscreen, with zero game-process injection and live `F5` auto-refresh). Non-Steam players can use **Windowed** mode side-by-side or a second monitor.

</details>

<details>
<summary><strong>5. Can Mac, Linux, or Steam Deck players inspect their own `.lsv` saves?</strong></summary>

**Yes — completely zero-install in the browser.** Open the **[Online Companion](https://dev-null-sec.github.io/bg3-save-workbench/)** and click **Open .lsv Save** or drag & drop any `.lsv` file onto the page. All unpacking and analysis run 100% locally in your browser's memory with zero uploads, and an in-app **Where are my saves?** helper lets Mac (`⌘ + Shift + G`) and Steam Deck players copy default save paths in one click. Because browsers cannot auto-watch disk folders, web users drag in new saves manually instead of automatic `F5` sync.

</details>

<details>
<summary><strong>6. Does it support multiplayer Co-op saves?</strong></summary>

**Yes.** The parser extracts custom names for Co-op custom characters (automatically disambiguating duplicate or unnamed heroes as `#1 / #2`), labels multiple Camp Traveller's Chests cleanly as `Traveller's Chest #1 / #2 (Camp)`, and matches equipped slots per character entity.

</details>

---

<details>
<summary>📁 Project Layout (For Contributors)</summary>

```text
BG3存档工作台/
├── Launch_BG3_Save_Companion.bat  # Windows English launcher & exit-42 auto-restart wrapper
├── 启动存档工作台.bat          # Windows Chinese launcher & exit-42 auto-restart wrapper
├── index.html                   # Single-page app (Vue 3 + Naive UI + Lucide + pinyin-pro)
├── vendor/                      # Offline frontend bundles (no CDN dependency required)
├── wasm/                        # Zero-backend client-side WebAssembly parser & Web Worker
├── docs/screenshots/            # ZH & EN README showcase screenshots
├── bin/
│   ├── Bg3SaveCore/             # Unified .lsv / LSMF / Osiris parser core (shared by Windows & Web)
│   ├── Bg3SaveTool.src/         # Windows desktop CLI built on .NET 8 + LSLib
│   ├── Bg3SaveWasm.src/         # Browser WebAssembly JS interop bridge
│   ├── parse_save.ps1           # Save discovery, cache coordination & CLI wrapper
│   └── server.ps1               # Local HTTP API, F5 watcher & streaming auto-updater
└── data/
    ├── items_sprite.jpg         # 563 official item icons sprite sheet (~890 KB)
    ├── maps/                    # 47 unpacked Act 1–3 mini-maps (~8.6 MB)
    ├── maps_meta.json / .js     # World-to-map projection bounds for all 47 maps
    ├── item_catalog.json / .js  # 563 obtainable gear items catalog
    ├── builds_db.json / .js     # 24 Honour Mode builds, alternatives & 0-conflict teams
    ├── quest_guides.json / .js  # 158 quest guides linked with reward gear
    ├── achievements.json / .js  # Tiefling tracker, Sazza, Foehammer & Boss checks
    ├── story_romance.json / .js # Companion thresholds, 17 camps & 116 camp events
    ├── guide_checklist.json/.js # Permanent buffs, cutoff warnings & Boss checklists
    ├── i18n_en.json / .js       # Complete English UI & game-data localization pack
    ├── demo_snapshot.js         # Anonymized Honour Mode snapshot for GitHub Pages demo
    └── game_dict.json           # Localized item/character/quest dictionary
```

</details>

## 🙏 Credits & License

- Save & story unpacking powered by **[Norbyte/lslib](https://github.com/Norbyte/lslib)**; item stats, quest scripts, and English localization cross-referenced directly with unpacked game files and **[bg3.wiki](https://bg3.wiki/)**.
- Act 1–3 gear collection and archetype tag curation partially cross-referenced community creator **Gatorix**'s (Tieba / Bilibili) *BG3 Full Gear Collection Guide* (used as a verification reference only; the original spreadsheet is not redistributed).
- Released under the **[MIT License](LICENSE)** — stars ⭐, issues, and PRs are always welcome.
