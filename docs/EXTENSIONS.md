# BG3 Save Companion — Extension & Ecosystem Contract (v1)

BG3 Save Companion exposes **three stable, zero-runtime-dependency extension surfaces** so players, Mod authors, third-party tools, and AI agents (Codex, Claude Code, Cursor, Antigravity, local scripts) can build on top of parsed BG3 saves without patching core files.

> **Security & Safety Invariants**
> - Game `.lsv` saves are **100% read-only**. No API, CLI command, or MCP tool ever modifies any game file or savegame.
> - Community Data Packs are **pure declarative UTF-8 JSON** (`schemaVersion: 1`). Arbitrary JavaScript execution, HTML/CSS injection, or overwriting the 564 vanilla items / 24 built-in builds is strictly forbidden.
> - Public interfaces (`CLI dump`, `/api/v1/*`, `/mcp`, Markdown briefings) expose **opaque `saveId` values only** — never Windows usernames or local disk paths.
> - All local HTTP endpoints bind strictly to `127.0.0.1` and enforce same-origin checks (`Test-LocalOriginAllowed`).

---

## 1. Community Data Packs (`packs/*.json`, `schemaVersion: 1`)

One file describes one Mod (matched by BG3 Mod `uuid` + optional exact `version64`) or one standalone community build/guide pack (`mod.uuid = "__community__"` + `mod.packId`).

### Storage Locations
- **Windows Local Edition**: `<install_dir>/packs/*.json` (managed automatically via Web UI, `POST /api/v1/packs`, or CLI `packs-mutate`; preserved across online updates and ignored by git). Previous revisions are backed up to `packs/_revisions/`.
- **Web Edition (GitHub Pages)**: Browser `localStorage` (`bg3_community_packs_v1`).

### Schema (`schemaVersion: 1`)
See [`docs/examples/sample_mod_pack.json`](./examples/sample_mod_pack.json) for a ready-to-import example.

```json
{
  "schemaVersion": 1,
  "revision": 1,
  "mod": {
    "uuid": "c4f1d2e3-8b7a-4910-9c2d-5e6f7a8b9c0d",
    "name": "My BG3 Mod Name",
    "version64": "72057594037927942",
    "version": "1.2.0",
    "author": "AuthorName",
    "description": "Short summary of what this pack documents.",
    "source": "Extracted from local Mod .pak + official Nexus page"
  },
  "catalog": [
    {
      "id": "MOD_Example_Ring",
      "zh": "示例指环",
      "en": "Example Ring",
      "slot": "戒指",
      "act": "第一幕",
      "region": "第一幕 · 翠绿林地 / 废墟沙滩",
      "rarity": "Rare",
      "isCore": false,
      "gp": 320,
      "coords": "X:200 Y:500",
      "effect": "Verified item effect description.",
      "source": "Where/how to obtain it.",
      "tags": ["Mod"],
      "spoiler": false
    }
  ],
  "rules": [
    {
      "kind": "status",
      "id": "MOD_EXAMPLE_AURA",
      "zh": "示例灵光",
      "en": "Example Aura",
      "effect": "Verified rule effect.",
      "source": "Public/MyMod/Stats/Generated/Data/Status_BOOST.txt",
      "matchStatus": "MOD_EXAMPLE_AURA",
      "act": "第一幕",
      "spoiler": false
    },
    {
      "kind": "class",
      "id": "MOD_CLASS_LV6",
      "zh": "6级特性",
      "className": "Custom Subclass",
      "level": 6,
      "effect": "Verified level feature.",
      "source": "Progressions.lsx"
    }
  ],
  "builds": [
    {
      "id": "mod_sample_build",
      "tier": "T1",
      "category": "Mod Build",
      "name": "Sample Mod Build",
      "role": "Melee Striker",
      "abilityStats": "力8 敏17(+2) 体14 智10 感10 魅16(+1)",
      "feats": "4级 凶蛮打手 -> 8级 敏+2",
      "elixir": "嗜血灵药",
      "stages": {
        "Act 1": { "ring1": ["MOD_Example_Ring"] },
        "Act 2": { "ring1": ["MOD_Example_Ring"] },
        "Act 3": { "ring1": ["MOD_Example_Ring"] }
      }
    }
  ],
  "xp": {
    "thresholds": [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000],
    "source": "XPData.txt"
  }
}
```

### Matching & Safety Rules
1. **Version Pinning**: `mod.version64` MUST be a decimal string (never a JS number, which loses 64-bit precision).
   - `version_exact`: Save contains `uuid` AND exact `version64` matches -> **Active**.
   - `uuid_only`: Save contains `uuid`, pack or save omits `version64` -> **Active**.
   - `version_mismatch`: Both have `version64` and differ -> **Paused** (never merges stale rules silently).
   - `standalone`: `mod.uuid` is `"__community__"` with valid `mod.packId` -> **Always Active** unless disabled.
   - `not_in_save`: Mod UUID is not loaded in the current save -> **Inactive**.
2. **Conflict Isolation**:
   - Vanilla 564 item IDs and 24 build IDs are **never overwritten** (`vanilla_preserved`).
   - If two active packs declare the same item or build ID, both are excluded from auto-merge (`multi_pack_conflict`) and surfaced explicitly.
   - Rules with the same `(kind, id)` across multiple packs are preserved **side-by-side** in `sharedRuleGroups`.
3. **Live Character Status Verification**:
   - For any rule with `kind: "status"` or a `matchStatus` field, the workbench checks `party[].rawStatuses` in the active save and annotates `holders: [...]` with characters currently carrying that status.
4. **Limits**: Max 2 MiB per pack, 16 MiB total library, 512 pack files, 1200 items / 2000 rules / 50 builds per pack.
5. **Allowed Values**:
   - `slot`: `近战武器`, `远程武器`, `头盔/饰环`, `护甲/服装`, `手套`, `鞋子`, `披风`, `戒指`, `项链`, `盾牌`, `乐器`, `特殊/永久道具`
   - `act`: `序章`, `第一幕`, `第1.5幕`, `第二幕`, `第三幕`
   - `rarity`: `Common`, `Uncommon`, `Rare`, `VeryRare`, `Legendary`
   - `rules[].kind`: `status`, `passive`, `spell`, `feat`, `class`, `resource`, `mechanic`, `quest`, `bonus`, `note`

---

## 2. CLI Interface (`Bg3SaveTool.dll`)

Works headless (no browser or HTTP server required) on Windows / macOS / Linux with .NET 8+:

```bash
# List discovered local saves (opaque saveId, zero local paths)
dotnet exec --roll-forward LatestMajor bin/Bg3SaveTool.dll saves-list --root . --limit 20

# Export a privacy-scrubbed v1 JSON dump of the latest (or named) save + active packs
dotnet exec --roll-forward LatestMajor bin/Bg3SaveTool.dll dump --root . --save latest \
  --include-raw-statuses --include-mod-items --spoiler-safe

# Generate compact Markdown AI briefing
dotnet exec --roll-forward LatestMajor bin/Bg3SaveTool.dll ai-brief --root . --save latest --lang zh

# Inspect or mutate local packs/ library
dotnet exec --roll-forward LatestMajor bin/Bg3SaveTool.dll packs-list --root .
dotnet exec --roll-forward LatestMajor bin/Bg3SaveTool.dll packs-mutate --root . < mutation.json

# Run standard stdio MCP server (newline-delimited JSON-RPC 2.0)
dotnet exec --roll-forward LatestMajor bin/Bg3SaveTool.dll mcp --root .
```

Optional flag `--saves-dir <dir>` (or `BG3_SAVE_DIR` env var) overrides automatic BG3 save folder discovery.

---

## 3. Local HTTP API v1 (`http://127.0.0.1:18333`)

Available whenever `Launch_BG3_Save_Companion.bat` / `bin/server.ps1` is running (loopback-only, same-origin protected):

| Method & Route | Description |
| :--- | :--- |
| `GET /api/v1/info` | Returns `apiVersion`, `appVersion`, `schemaVersion` (31), endpoint map, and capabilities. |
| `GET /api/v1/saves?limit=20` | Lists discovered local saves with opaque `saveId` (zero disk paths). |
| `GET /api/v1/saves/{saveId}` | Returns full privacy-scrubbed v1 JSON dump (`?includeRawStatuses=1&includeModItems=1&spoilerSafe=1&force=1`). |
| `GET /api/v1/packs` | Lists all installed local packs in `packs/`, disabled keys, `revision`, and validation errors. |
| `POST /api/v1/packs` | Mutates `packs/` (`{"action":"put","replace":true,"pack":{...}}`, `enable`, `disable`, `delete`). |
| `GET /api/ai/brief?lang=zh&format=md` | Generates compact Markdown AI briefing for the latest or specified save. |
| `POST /mcp` | Streamable HTTP JSON-RPC 2.0 MCP endpoint. |

---

## 4. MCP Server v1 Contract (11 Tools · 3 Resources · 4 Prompts)

### Tools
1. `list_saves` *(read-only)* — List local saves with opaque `saveId`.
2. `get_save_overview` *(read-only)* — Act, location, Honour status, `mods[]` (with `uuid` & exact `version64`), `packsSummary`, party builds/stats/feats/buffs/equipped gear, optional `includeRawStatuses: true`.
3. `get_missable_and_route_plan` *(read-only)* — Upcoming missable gates, missing Core gear with coordinates, missing permanent bonuses.
4. `get_inventory_and_loadout` *(read-only)* — Owned notable gear (including active pack items), optional `includeModItems: true` for custom Mod gear, plus BD Planner workspace & unique-item conflicts.
5. `search_catalog` *(read-only)* — Search 564 vanilla items + active Community Pack items + non-unique `extraGear` with live owned/world flags.
6. `get_quests_and_story` *(read-only)* — Active/completed/unstarted quests, camp long-rest queue, companion approval & romance thresholds.
7. `get_build_templates` *(read-only)* — 24 built-in Patch 8 builds + active Community Pack builds.
8. `get_mod_reference` *(read-only, `spoilerSafe` defaults to `true`)* — Query active Community Packs (`view`: `summary | mods | catalog | rules | builds | xp | pack | all`), live party status hits, missing save mods, multi-source rules, and conflicts.
9. `compare_saves` *(read-only)* — Incremental diff between two saves.
10. `update_bd_loadout` *(BD Planner only, auto-backup)* — Write validated vanilla or active-pack build/gear plans into `data/user_profile.json` (live-synced to open browser).
11. `undo_last_bd_loadout` *(BD Planner only)* — 1-click revert to pre-AI snapshot.

### Resources
- `bg3://save/latest/brief` (`text/markdown`)
- `bg3://workbench/loadout/current` (`application/json`)
- `bg3://packs/active` (`application/json`)

### Prompts
- `plan_route`
- `optimize_party_builds`
- `camp_and_respec_audit`
- `audit_modded_save`
