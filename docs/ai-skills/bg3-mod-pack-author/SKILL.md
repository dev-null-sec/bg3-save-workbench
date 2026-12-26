---
name: bg3-mod-pack-author
description: Author and validate BG3 Save Companion Community Data Packs (schemaVersion 1) from local Baldur's Gate 3 Mod .pak files, Stats/RootTemplates, or official Mod documentation.
---

# BG3 Mod Pack Authoring Skill (`schemaVersion: 1`)

Use this skill whenever a player or Mod author wants to create or update a Community Data Pack JSON for **BG3 Save Companion** so both the Web UI (Catalog + BD Planner) and MCP server (`get_mod_reference`, `search_catalog`, `get_build_templates`, `update_bd_loadout`) understand a third-party BG3 Mod accurately.

## Core Grounding Rules

1. **Zero Fabrication**: Every item ID, effect, drop location, status ID, class feature, and XP threshold MUST come from verified primary evidence (extracted `.pak` files such as `meta.lsx`, `Stats/Generated/Data/*.txt`, `Localization/*.xml`, `Progressions.lsx`, `TreasureTable.txt`, or the Mod author's official description). If a fact is missing, omit it or mark it honestly — never guess.
2. **Exact 64-bit `version64`**: Always read `Version64` from the save's `get_save_overview` (`mods[].version64`) or the Mod's `meta.lsx` and store it as a **decimal string** (e.g. `"72057594037927942"`), never as a JavaScript number.
3. **Never Overwrite Vanilla IDs**: Do not use vanilla BG3 Stats IDs or built-in build IDs in `catalog[]` or `builds[]`. If the Mod alters vanilla mechanics or statuses, document those changes in `rules[]` instead.
4. **Live Status Matching**: When documenting a Mod status, passive, or class feature that applies an in-save status, set `rules[].id` (for `kind: "status"`) or `rules[].matchStatus` to the exact BG3 Status ID so the workbench automatically detects which party members currently have it active.
5. **Spoiler Hygiene**: Set `"spoiler": true` on late-game secrets or boss rewards, and set accurate `"act"` (`序章`, `第一幕`, `第1.5幕`, `第二幕`, `第三幕`) so Spoiler Shield filters them cleanly.

## Authoring Workflow

1. **Identify Target Mod**:
   - If connected to `bg3-save-companion` MCP, call `get_save_overview` and `get_mod_reference(view="summary")` to inspect `missingMods` (exact `name`, `uuid`, and `version64`).
   - Otherwise, extract `UUID`, `Name`, `Version64`, and `Author` from the Mod's `Mods/<ModFolder>/meta.lsx`.
2. **Extract Facts**:
   - **Gear (`catalog[]`)**: Map Stats ID -> `id`, localized Chinese/English names -> `zh`/`en`, equipment slot -> one of the 12 supported slots (`近战武器`, `远程武器`, `头盔/饰环`, `护甲/服装`, `手套`, `鞋子`, `披风`, `戒指`, `项链`, `盾牌`, `乐器`, `特殊/永久道具`), rarity -> `Common | Uncommon | Rare | VeryRare | Legendary`, plus `act`, `effect`, and `source`.
   - **Rules (`rules[]`)**: Use `kind` in `status | passive | spell | feat | class | resource | mechanic | quest | bonus | note`. Include `className` and `level` (1..40) when `kind == "class"`.
   - **Builds (`builds[]`, optional)**: Include `id`, `name`, `role`, `abilityStats`, `feats`, `elixir`, and `stages` (`Act 1`, `Act 1.5`, `Act 2`, `Act 3`) referencing verified vanilla or pack item IDs.
   - **XP Curve (`xp`, optional)**: Monotonically non-decreasing integer array `xp.thresholds` starting at `0` (Lv 1), plus `xp.source`.
3. **Validate & Install**:
   - Ensure UTF-8 (no BOM), valid JSON, file size <= 2 MiB, and `revision` incremented if updating an existing pack.
   - To install directly into a running local workbench:
     - Send `POST http://127.0.0.1:18333/api/v1/packs` with `{"action":"put","replace":true,"pack":<JSON>}`, OR
     - Run `dotnet exec --roll-forward LatestMajor bin/Bg3SaveTool.dll packs-mutate --root <INSTALL_DIR>` with that JSON on stdin, OR
     - Save the `.json` file for the player to import via **More Tools -> Community Packs -> Import Pack (.json)**.
4. **Verify**:
   - Call `get_mod_reference(view="all", uuid="<MOD_UUID>")` and confirm `matchStatus` is `version_exact` (or `uuid_only` / `standalone`) and `errors` is empty.
