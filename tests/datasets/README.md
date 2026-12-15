# Patch 8 Save Regression Dataset

`tests/datasets/` stores sanitized ground-truth fixtures (`*.expected.json`) and manifests (`manifest.json`) for automated regression verification across parser and frontend BD logic.

- **Tracked in Git**: Sanitized `*.expected.json` truth expectations and `manifest.json` (zero binary `.lsv` bloat, zero local user paths).
- **Local Full Binary Verification (Optional / Gitignored)**: Place corresponding `.lsv` saves under `tests/local_saves/<localFile>` (gitignored via `*.lsv` and `tests/local_saves/`) and run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File tests/run_dataset.ps1
```

## Cases

| ID | Version | Scenario | Notes |
| --- | --- | --- | --- |
| `patch8_solo_epilogue_honour` | `4.1.1.7631656` | Solo Dark Urge Honour Epilogue (`EPI_Main_A`, `冷`) | Verifies Epilogue level/Act 3 mapping, cleared camp queue, Mirror of Loss (`+2 CHA` + `+1 Patriar CHA`), Araj `+2 STR` potion, Crèche `Awakened`, 11 equipped items, and `9 Warlock / 3 Fighter` base/feat/stat audit. |
