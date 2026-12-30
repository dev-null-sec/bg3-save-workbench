<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo.en.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/logo.en.light.png" />
  <img src="docs/logo.en.png" alt="BG3 Save Companion" width="560" />
</picture>

<p><strong>An offline save companion and build checker for <em>Baldur's Gate 3</em> (Patch 8).</strong><br/>
Drop in a local <code>.lsv</code> save to see what gear you missed in the current Act, where it is on the map, which camp scenes are queued next, what becomes missable before Act cutoffs, and how your party's stats line up with a build.<br/>
Strictly read-only—never touches game files or saves, never flags Honour Mode saves as modded, and ships with a built-in example save so you can try it right away.</p>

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
  <a href="https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases"><strong>🇨🇳 CNB Mirror</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://www.nexusmods.com/baldursgate3/mods/27175"><strong>🧩 Nexus Mods</strong></a>
</p>
<p>
  <a href="#-walkthrough-demos">🎬 Demos</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-what-it-does">🧭 What It Does</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-how-to-use">🚀 How to Use</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-screenshots">📸 Screenshots</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-faq">❓ FAQ</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-contributors--credits">🤝 Contributors</a>
</p>

</div>

---

## 🎬 Walkthrough Demos

### 1. From Save Audit to Map Pin
Pick an Act from the overview to filter missing gear, then click any coordinate badge to jump straight to its pin and pickup notes on the in-game map.

<p align="center">
  <img src="docs/screenshots/demos/overview_to_map_en.gif" alt="Jump from Save Overview missing gear to interactive map pin" width="840" />
</p>

### 2. 4-Hero Build Planner & Live Save Comparison
Match builds to your party's classes, compare actual stats, feats, and equipped gear against the plan, and pick conflict-free alternatives.

<p align="center">
  <img src="docs/screenshots/demos/bd_live_audit_en.gif" alt="Auto-match party builds, audit live stats, and pick conflict-free gear" width="840" />
</p>

### 3. Spoiler-Safe Mode, Camp Queue & Mechanics Reference
Turn on Spoiler-Safe mode to hide later acts and unrecruited companions, inspect queued camp scenes, and look up Patch 8 conditions such as *Reverberation*, *Arcane Acuity*, and *Heat*.

<p align="center">
  <img src="docs/screenshots/demos/spoiler_story_mech_en.gif" alt="Spoiler-Safe mode, camp queue check, and BG3 Mechanics Compendium" width="840" />
</p>

---

## 🧭 What It Does

### 1. Save-Synced Gear Audit & Auto-Hiding Interactive Maps
- Covers 564 obtainable items and 38 merchants across Acts 1–3, showing whether each item is equipped, in party backpacks, inside Camp Traveller's Chests, held by camp companions, or still uncollected.
- Groups merchant stock by region with total `gp` needed for missing core gear, and lets you manually check off items fed to Gale or skipped.
- Includes 47 unpacked mini-maps plotting gear, Infernal Iron, Mithral Ore, Adamantine Moulds, and Mind Flayer Parasites. Owned items hide automatically in the Missing filter, and clicking any `(X, Y)` coordinate jumps straight to that pin.

### 2. Camp Queue Forecast, Approvals & Point-of-No-Return Cutoffs
- Reads live companion approval scores, romance status, and concurrent dating limits, then lists the next 1–8 queued camp rest scenes so you know when to clear the queue with Partial Rests.
- Flags quests, items, and permanent bonuses that become missable before Mountain Pass, Shadowfell, and Brainstem cutoffs, alongside live checks for *Leave No One Behind* (15 Tieflings), *She Cannot Be Caged!* (Sazza), *BOOOAL's Benediction*, and Honour Mode Foehammer eligibility.

### 3. Live Save Audit & Conflict-Free Build Planner
- Compares each character's actual level, creation stats, feats, and worn gear against a build plan, highlighting overwritten stats, odd-number waste, and duplicate unique-item conflicts across the party.
- Supports 4-hero squads (plus expanded party mods), calculates Hag's Hair, Potion of Everlasting Vigour, Mirror of Loss, and capped-gear stacking, and exports single-hero or full-party PNG cheat sheets.

### 4. Built-In Reference & Multi-Platform Compatibility
- Ships with 26 Patch 8 Honour/Tactician reference builds, 21 Boss encounter summaries, and a searchable vanilla mechanics glossary.
- **First-Playthrough Spoiler Shield**: Locks future acts, maps, and queued camp spoilers to your current save progress, and resets temporary peeks when switching saves.
- **Co-op, Mod & Mobile Friendly**: Expands beyond 4 party members, labels non-vanilla Mod items safely, separates Co-op custom Tav names and multiple Traveller's Chests, and adapts to phones with a bottom navigation bar.
- **AI Save Briefing & Local MCP Server**: Copy a sanitized Markdown briefing of your save from either the Web App or Desktop App to share with any AI assistant; on Windows Desktop, connect Codex CLI, Claude Code, Cursor, or Cherry Studio to the built-in read-only MCP server to inspect saves, plan routes, and sync conflict-free loadouts straight into the Build Planner (with 1-click Undo; `.lsv` saves remain strictly untouched).

---

## 🚀 How to Use

### Option A: 🌐 Online Web App (Mac / Linux / Steam Deck / Windows)
1. Open the **[Online Web App](https://dev-null-sec.github.io/bg3-save-workbench/)**.
2. Click **Open .lsv Save** or drag a `.lsv` file onto the page.
   - **Tip**: Open the **save subfolder** inside `Story` and select the `.lsv` file itself (not the parent folder or `meta.lsf`).

<details>
<summary>📂 Default save paths (also one-click copyable inside the app)</summary>

- **Windows**: `%LOCALAPPDATA%\Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story`
- **macOS**: `~/Library/Application Support/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story` (Press `⌘ + Shift + G` in Finder or the file picker to paste and jump directly)
- **Steam Deck / Linux**: `~/.local/share/Steam/steamapps/compatdata/1086940/pfx/drive_c/users/steamuser/AppData/Local/Larian Studios/Baldur's Gate 3/PlayerProfiles/Public/Savegames/Story`

</details>

### Option B: 💻 Windows Desktop App (Auto-Refresh on `F5`)
1. Download the archive from **[GitHub Releases](https://github.com/dev-null-sec/bg3-save-workbench/releases/latest)** or **[Nexus Mods](https://www.nexusmods.com/baldursgate3/mods/27175)** and **extract it to a normal folder first** (do not launch directly from inside the ZIP preview).
2. Double-click **`Launch_BG3_Save_Companion.bat`** (or **`启动存档工作台.bat`** for Chinese). If Windows SmartScreen prompts on first launch, click **More info → Run anyway**—or simply use the zero-install Web App above.
3. **Optional Speedup (.NET 8 Runtime Recommended)**: The desktop app still reads local saves automatically without `.NET 8` via its built-in browser engine, but installing `.NET 8` makes large saves parse much faster and unlocks local caching & the local MCP server. Grab the **[Microsoft .NET 8.0 Runtime (x64) Direct Installer](https://aka.ms/dotnet/8.0/dotnet-runtime-win-x64.exe)** (or [Microsoft Download Page](https://dotnet.microsoft.com/en-us/download/dotnet/8.0) / `winget install Microsoft.DotNet.Runtime.8`) and relaunch the console window. The launcher script will also offer a one-key download/install prompt if `.NET 8` is missing.
4. Keep the small console window open while playing so pressing `F5` refreshes the page automatically. You can also open `http://127.0.0.1:18333/` inside Steam's `Shift + Tab` overlay and pin it in-game.
5. Supports one-click in-app updates plus **Verify & Repair Files** in the Update modal if any local file goes missing or gets modified.
6. Want to plan routes or builds with an AI assistant? Open **Tools → AI / MCP Setup Guide** in the header for ready-to-copy Codex CLI, Claude Code, and Cursor configs (or one-click Copy AI Save Briefing).

---

## 📸 Screenshots

<div align="center">

| Save Overview & Party Status | 47 Interactive Maps |
| :---: | :---: |
| ![Save Overview](docs/screenshots/en/overview.png) | ![Interactive Maps](docs/screenshots/en/map.png) |
| **564-Item Gear Catalog** | **By-Merchant Shopping List** |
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

**No.** Both the Web App and Windows Desktop App read `.lsv` files only and never alter game files or saves on disk.

</details>

<details>
<summary><strong>2. What if I fed an item to Gale, sold it, or skipped it?</strong></summary>

Check **Mark as Owned** on any item card to hide it from Missing filters and build checks. In the Windows Desktop App, manual marks and build setups are saved locally so clearing browser storage will not wipe them.

</details>

<details>
<summary><strong>3. Does it support expanded party mods, Co-op saves, or modded gear?</strong></summary>

**Yes.** You can expand the Build Planner past 4 party members, modded gear is labeled safely, and Co-op custom character names and multiple Camp Traveller's Chests are distinguished automatically.

</details>

<details>
<summary><strong>4. Can I browse gear, maps, and plan builds without loading a save?</strong></summary>

**Yes.** The page opens with a sample Honour Mode save ready to explore, and you can switch to **Blank Catalog / Planner Mode** anytime on desktop or mobile.

</details>

---

## 🤝 Contributors & Credits

Thanks to everyone who has contributed bug fixes, data verification, and product reviews—Issues and Pull Requests are always welcome:

<table>
  <tr>
    <td align="center" width="240" valign="top">
      <a href="https://github.com/dev-null-sec">
        <img src="https://avatars.githubusercontent.com/u/62527393?v=4&s=144" width="76" height="76" alt="dev-null-sec" /><br />
        <sub><b>@dev-null-sec</b></sub>
      </a><br />
      <sub>Creator &amp; Maintainer</sub><br />
      <sub>Architecture · Parser · Data &amp; Bilingual Maintenance</sub>
    </td>
    <td align="center" width="240" valign="top">
      <a href="https://github.com/luo-5">
        <img src="https://avatars.githubusercontent.com/u/174707270?v=4&s=144" width="76" height="76" alt="luo-5" /><br />
        <sub><b>@luo-5</b></sub>
      </a><br />
      <sub>Core Contributor</sub><br />
      <sub>Security Hardening · Save/BD Audit Fixes · UX Review (<a href="https://github.com/dev-null-sec/bg3-save-workbench/pull/15">#15</a> <a href="https://github.com/dev-null-sec/bg3-save-workbench/pull/16">#16</a> <a href="https://github.com/dev-null-sec/bg3-save-workbench/issues/17">#17</a> <a href="https://github.com/dev-null-sec/bg3-save-workbench/pull/18">#18</a>)</sub>
    </td>
    <td align="center" width="240" valign="top">
      <a href="https://github.com/attack-delete">
        <img src="https://avatars.githubusercontent.com/u/225828020?v=4&s=144" width="76" height="76" alt="attack-delete" /><br />
        <sub><b>@attack-delete</b></sub>
      </a><br />
      <sub>Code &amp; Data Contributor</sub><br />
      <sub>2H Weapons · Bilingual Map Routing &amp; Disambiguation (<a href="https://github.com/dev-null-sec/bg3-save-workbench/pull/13">#13</a>)</sub>
    </td>
  </tr>
</table>

- Save & script unpacking built on **[Norbyte/lslib](https://github.com/Norbyte/lslib)**; mechanics, item data, and quest conditions cross-referenced with unpacked game data and **[bg3.wiki](https://bg3.wiki/)**.
- Act 1–3 gear collection and archetype tagging partially cross-checked against community creator **Gatorix**'s (Tieba / Bilibili) collection sheet (verification reference only; original files are not redistributed).
- Released under the **[MIT License](LICENSE)**—forks and derivative projects are welcome as long as original attribution and license notice are preserved.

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
├── data/                          # 564 items, 47 maps, quests, story, builds & EN pack
├── docs/screenshots/              # Bilingual screenshots & walkthrough GIFs
└── tests/                         # Regression tests & dataset verification
```

</details>
