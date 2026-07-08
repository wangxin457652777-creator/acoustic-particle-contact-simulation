# Validation Reference

Use this file before claiming the skill package or web viewer is complete.

## Skill Package Checks

Run:

```powershell
python robin-agent-pro\skills\acoustic-particle-contact-simulation\scripts\validate_skill_package.py robin-agent-pro\skills\acoustic-particle-contact-simulation
```

The script should confirm:

- `SKILL.md` exists and has valid frontmatter.
- `name` is `acoustic-particle-contact-simulation`.
- `description` starts with `Use when`.
- Required references exist.
- Required assets exist and parse as JSON when applicable.
- Required scripts exist.
- `evals/evals.json` parses and includes realistic prompts.

## Viewer Contract Checks

Run:

```powershell
python robin-agent-pro\skills\acoustic-particle-contact-simulation\scripts\check_viewer_contract.py output\acoustic-particle-contact-simulation-demo\viewer.html
```

Check for:

- Four condition ids: `control`, `magnetic_only`, `acoustic_only`, `magnetic_acoustic`.
- Result condition checkboxes.
- Density sweep controls.
- Contact metric selector.
- Distance model and distance summary controls.
- Publication figure editor.
- Export folder support.
- Prism/Origin/JSON/VTP/video hooks.
- History comparison drawer/cards.

## Browser Checks

For `viewer.html`:

- Page loads without console errors.
- `Update 3D model` refreshes preview.
- `Run density sweep` updates chart and tables.
- Four group checkboxes change preview/exported data.
- Clicking chart points updates selected density.
- Publication preview/editor updates live.
- Large figure preview opens and updates.
- Export buttons produce non-empty files.

## Core Scientific Checks

- 5 MHz, 1500 m/s, 600 um gives nodes `[75, 225, 375, 525]`.
- Increasing density increases Fig. 2e cells-with-neighbors for reasonable default settings.
- Acoustic-enabled conditions should show stronger local clustering than non-acoustic controls when layer sigma is small.
- Magnetic-only should not change center-distance contact rates unless shape-aware orientation-sensitive distance is active.
- Nearest-neighbor distance should be the default clustering distance summary.

## Common Failure Modes

- Using display-sampled particles for statistical curves.
- Mixing Fig. 2e and A-by-B definitions under one label.
- Forgetting to update CSV/JSON after adding a UI metric.
- Treating all-pair mean as local clustering.
- Applying magnetic effects to spheres or center-only metrics.
- Exporting current main-page settings instead of saved history-card settings.
- Letting style editor controls mutate raw data.
