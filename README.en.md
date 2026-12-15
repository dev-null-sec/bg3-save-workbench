<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo.en.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/logo.en.light.png" />
  <img src="docs/logo.en.png" alt="BG3 Save Companion" width="560" />
</picture>

<p><strong>An offline, read-only save companion and completion checklist for <em>Baldur's Gate 3</em> (Patch 8).</strong><br/>
Open any <code>.lsv</code> save file (or auto-refresh on <code>F5</code> in-game on Windows) to review act gear collection, map coordinates, quest cutoffs, queued camp scenes, achievement conditions, and 4-hero build setups.</p>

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
  <img src="https://img.shields.io/badge/i18n-English%20%2F%20%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-D97706?style=flat-square" alt="Bilingual EN/ZH" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-4B5563?style=flat-square" alt="MIT License" />
  </a>
</p>

<p>
  <a href="README.md">简体中文</a> &nbsp;|&nbsp; <strong>English</strong>
</p>

<p>
  <a href="https://dev-null-sec.github.io/bg3-save-workbench/"><strong>🌐 Online Web App (Zero-Install · Mac / Linux / Deck / Win)</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://github.com/dev-null-sec/bg3-save-workbench/releases/latest"><strong>💻 GitHub Releases</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases"><strong>🇨🇳 CNB Mirror</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175"><strong>🧩 Nexus Mods</strong></a>
</p>
<p>
  <a href="#-walkthrough-demos">🎬 Demos</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-features">🧩 Features</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-how-to-use">🚀 How to Use</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-screenshots">📸 Screenshots</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-faq">❓ FAQ</a>
</p>

</div>

---

> [!IMPORTANT]
> **Save Safety**: Every mode is strictly read-only. It never injects into the game process, modifies game files, or writes back to your `.lsv` saves, keeping unmodded Honour Mode and achievement eligibility intact.

---

## 🎬 Walkthrough Demos

### 1. From Save Audit to Map Pin
Select an Act from the overview to inspect missing gear, then click any item's coordinate badge to jump directly to its pin and pickup notes on the in-game map.

<p align="center">
  <img src="docs/screenshots/demos/overview_to_map_en.gif" alt="Jump from Save Overview missing gear to interactive map pin" width="840" />
</p>

### 2. 4-Hero Build Planner & Live Save Stat Comparison
Match builds to your current party classes, check whether level-up stats or feats differ from the guide, and choose conflict-free alternatives based on items already owned or worn.

<p align="center">
  <img src="docs/screenshots/demos/bd_live_audit_en.gif" alt="Auto-match party builds, audit live stats, and pick conflict-free gear" width="840" />
</p>

### 3. Spoiler-Safe Mode, Camp Queue & Mechanics Reference
Enable Spoiler-Safe mode to hide unvisited acts and unrecruited companions, inspect queued camp rest scenes, and look up exact Patch 8 mechanics such as *Reverberation*, *Arcane Acuity*, or *Heat*.

<p align="center">
  <img src="docs/screenshots/demos/spoiler_story_mech_en.gif" alt="Spoiler-Safe mode, camp queue check, and BG3 Mechanics Compendium" width="840" />
</p>

---

## 🧩 Features

All reference data aligns directly to your loaded `.lsv` save so you do not have to cross-check static guides manually:

- **⚔️ 563 Obtainable Items & 37 Merchants Across Acts 1–3**
  Detects whether each item is equipped, in party backpacks, inside Camp Traveller's Chests, carried by reserve companions, or still present in the world; groups merchant inventories by region with `gp` totals and supports manual checkmarks.
- **🗺️ 47 Interactive Maps with 382 Pins**
  Plots gear, Infernal Iron, Mithral Ore, Adamantine Moulds, and Mind Flayer Parasites on unpacked mini-maps. Owned items hide automatically in the Missing filter, and clicking any `(X, Y)` coordinate focuses the map pin.
- **🏆 158 Quest Guides, Cutoff Warnings & Achievement Tracking**
  Tracks quest stages with reward item links and highlights point-of-no-return cutoffs (Mountain Pass, Shadowfell, Brainstem). Includes dedicated checks for *Leave No One Behind* (15 Tieflings), *She Cannot Be Caged!* (Sazza), *BOOOAL's Benediction*, Honour Mode Foehammer eligibility, and 21 Boss encounter summaries.
- **💖 Companion Approvals & Long Rest Queue Prediction**
  Reads live approval values (`-50` to `100`), romance flags, and concurrent partner caps, and predicts the next 1–8 queued camp rest scenes alongside a 116-event checklist.
- **🧠 24 Patch 8 Honour Builds & Zero-Conflict Planner**
  Supports 4-hero squads (and expanded party mods), dynamic Hag's Hair / Araj's Potion / Mirror of Loss stat math, Withers respec comparison against your save, and build image exports.
- **🛡️ Spoiler-Safe Mode & Steam `Shift+Tab` Overlay**
  Locks future acts based on current progress; the Windows desktop version also auto-refreshes when you press `F5` in-game and works inside Steam's `Shift+Tab` overlay (`http://127.0.0.1:18899/`).

---

## 🚀 How to Use

### Option A: 🌐 Online Web App (Zero-Install · Mac / Linux / Steam Deck / Windows)
1. Open the **[Online Web App](https://dev-null-sec.github.io/bg3-save-workbench/)**.
2. Click **Open .lsv Save** or drag a `.lsv` file onto the page. Parsing runs locally inside your browser with no file uploads.

<details>
<summary>📂 Default `.lsv` save locations (also one-click copyable inside the app)</summary>

- **Windows**: `%LOCALAPPDATA%\Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story`
- **macOS**: `~/Library/Application Support/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story` (Press `⌘ + Shift + G` in Finder or the file picker to paste and jump directly)
- **Steam Deck / Linux**: `~/.local/share/Steam/steamapps/compatdata/1086940/pfx/drive_c/users/steamuser/AppData/Local/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`

</details>

### Option B: 💻 Windows Desktop App (Automatic `F5` Sync & Steam Overlay)
1. Download the latest archive from **[GitHub Releases](https://github.com/dev-null-sec/bg3-save-workbench/releases/latest)** or **[Nexus Mods](https://www.nexusmods.com/baldursgate3/mods/27175)** and extract it into a regular folder.
2. Double-click **`Launch_BG3_Save_Companion.bat`** (or **`启动存档工作台.bat`** for Chinese) to scan your saves and open the dashboard.
3. Keep the small console window open while playing: pressing `F5` in-game refreshes the dashboard automatically, or open `http://127.0.0.1:18899/` inside Steam's `Shift+Tab` overlay and pin it.

---

## 📸 Screenshots

<div align="center">

| Save Overview & Party Status | 47 Interactive Maps |
| :---: | :---: |
| ![Save Overview](docs/screenshots/en/overview.png) | ![Interactive Maps](docs/screenshots/en/map.png) |
| **563-Item Gear Catalog** | **By-Merchant Shopping List** |
| ![Gear Catalog](docs/screenshots/en/catalog.png) | ![Merchants](docs/screenshots/en/vendors.png) |
| **4-Hero Build Planner & Live Audit** | **Slot Picker & Alternatives** |
| ![Build Planner](docs/screenshots/en/loadout.png) | ![Slot Picker](docs/screenshots/en/loadout_picker.png) |
| **Quest Stages & Cutoffs** | **Approvals & Camp Queue** |
| ![Quests](docs/screenshots/en/quests.png) | ![Story & Camp Queue](docs/screenshots/en/story.png) |
| **Spoiler-Safe Mode** | **Tiefling & Achievement Tracker** |
| ![Spoiler-Safe Mode](docs/screenshots/en/spoiler_mode.png) | ![Achievements Monitor](docs/screenshots/en/achievements.png) |

</div>

<details>
<summary>📱 Additional Screenshots (Permanent Buffs & Mobile Layout)</summary>

<div align="center">

| Permanent Buffs & Necromancy Check | Mobile Responsive View |
| :---: | :---: |
| ![Permanent Buffs](docs/screenshots/en/milestones.png) | <img src="docs/screenshots/en/mobile.png" alt="Mobile View" width="320" /> |

</div>

</details>

---

## ❓ FAQ

<details>
<summary><strong>1. Does this mark Honour Mode saves as Modded or disable achievements?</strong></summary>

**No.** Both the Web App and Windows Desktop App read `.lsv` files only and never alter game binaries, memory, or save files on disk.

</details>

<details>
<summary><strong>2. What if I fed an item to Gale, sold it, or skipped it?</strong></summary>

Check **Mark as Owned** on any item card to exclude it from Missing filters and build warnings. In the Windows Desktop App, manual marks, build assignments, and spoiler settings persist on disk outside browser storage.

</details>

<details>
<summary><strong>3. Does it support expanded party mods, Co-op saves, or modded gear?</strong></summary>

**Yes.** You can expand the Build Planner beyond 4 party members, custom modded gear is labeled safely without breaking vanilla checks, and Co-op custom character names and multiple Camp Traveller's Chests are distinguished automatically.

</details>

<details>
<summary><strong>4. Can I browse gear, maps, and plan builds without loading a save first?</strong></summary>

**Yes.** The online page includes an example Honour Mode save out of the box and lets you toggle **Blank Catalog / Planner Mode** anytime on desktop or mobile.

</details>

---

<details>
<summary>📁 Project Layout (For Contributors)</summary>

```text
bg3-save-workbench/
├── Launch_BG3_Save_Companion.bat  # Windows English launcher
├── 启动存档工作台.bat              # Windows Chinese launcher
├── index.html                     # Single-page UI (Vue 3 + Naive UI)
├── wasm/                          # Client-side WebAssembly parser & Worker
├── bin/
│   ├── Bg3SaveCore/               # Shared .lsv / LSMF / Osiris parser core
│   ├── Bg3SaveTool.src/           # Windows CLI parser
│   ├── Bg3SaveWasm.src/           # Browser WebAssembly bridge
│   ├── parse_save.ps1             # Save scan & cache coordinator
│   └── server.ps1                 # Local server, F5 watcher & online updater
├── data/                          # 563 items, 47 maps, quests, story, builds & EN pack
├── docs/screenshots/              # Bilingual screenshots & walkthrough GIFs
└── tests/                         # Regression tests & dataset verification
```

</details>

## 🙏 Credits & License

- Save & script unpacking built on **[Norbyte/lslib](https://github.com/Norbyte/lslib)**; mechanics, item data, and quest conditions cross-referenced with unpacked game data and **[bg3.wiki](https://bg3.wiki/)**.
- Act 1–3 gear collection and archetype tagging partially cross-checked against community creator **Gatorix**'s (Tieba / Bilibili) collection sheet (verification reference only; original files are not redistributed).
- Licensed under the **[MIT License](LICENSE)**.
