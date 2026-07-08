---
name: acoustic-particle-contact-simulation
description: Use when the user asks about acoustic standing-wave or magnetic particle/cell simulations, Fig. 2e-style cells-with-neighbors analysis, A-around-B contact rate, search radius/contact factor, density sweeps, chamber geometry, particle shape/size, browser 3D previews, Prism/Origin tables, ParaView VTP, or publication-ready scientific figures for these simulations.
---

# Acoustic Particle Contact Simulation

This skill supports acoustic and magnetic particle/cell distribution simulations, contact-rate statistics, browser-based 3D review, and publication-grade export. Keep this file short: load only the reference files needed for the user's current task.

## Fast Routing

| User intent | Read next |
| --- | --- |
| Acoustic nodes, chamber geometry, four control groups, particle shapes, magnetic alignment | `references/modeling.md` |
| Fig. 2e, A positive by B, contact factor/search radius, center vs surface distance, nearest-neighbor distance | `references/contact_metrics.md` |
| Modify or rebuild the single-file web simulator, 3D preview, history cards, export buttons | `references/web_viewer.md` |
| Manuscript figures, figure editor, SVG/PNG/TIFF/PDF, Prism/Origin-ready charts | `references/publication_figures.md` |
| JSON/CSV/VTP/history/publication package schemas | `references/export_formats.md` |
| Validation, static checks, browser checks, common failure modes | `references/validation.md` |

Use `assets/default_config.json` for default parameters, `assets/result_schema.json` for stable result fields, and `assets/figure_style_presets.json` for figure styling defaults.

Use scripts rather than retyping deterministic checks:

- `scripts/validate_skill_package.py`
- `scripts/check_viewer_contract.py`
- `scripts/make_share_package.py`

## Core Defaults

- Default chamber: box, `400 x 400 x 600 um`; cylinder mode uses bottom diameter and height.
- Default acoustic model: `lambda_um = sound_speed_m_s / (frequency_MHz * 1e6) * 1e6`; nodes are `lambda_um/4 : lambda_um/2 : height_um`.
- Required calibration: `5 MHz`, `1500 m/s`, `600 um` gives nodes `[75, 225, 375, 525]`.
- Default conditions: `control`, `magnetic_only`, `acoustic_only`, `magnetic_acoustic`.
- Default contact threshold: `threshold_um = contact_factor * contact_size_um`; Fig. 2e defaults to `1.5 x 15 um`.
- Default distance summary: nearest-neighbor mean. Treat all-pair mean as a secondary global scale check.
- Default implementation target: a self-contained browser `viewer.html` unless the user explicitly asks for MATLAB-only or Python-only output.

## Standard Workflow

1. Identify the task type and read only the relevant reference files.
2. Preserve the scientific definitions before making UI or export changes.
3. Keep Random/Acoustic aliases backward compatible: `Random -> control`, `Acoustic -> magnetic_acoustic`.
4. For browser work, update the single-file viewer and keep exports consistent with the checked result groups.
5. For publication output, separate raw data/statistics from style edits; style controls must not change simulation results.
6. Run the validation checks listed in `references/validation.md` before claiming completion.

## Non-Negotiables

- Do not change contact-rate definitions silently. If a metric changes, update labels, formulas, exports, and figure captions.
- Do not use display downsampling for statistical curves; display caps affect 3D rendering only.
- Do not present all-pair mean distance as the main clustering metric.
- Do not let magnetic field affect contact rate unless the active metric/model actually uses orientation-sensitive geometry.
- Do not export unexplained 3D boxes as publication snapshots; include scale bar, legend, node layers, and condition label.
- Do not bury new behavior only in the UI; mirror it in JSON/CSV exports and validation checks.

## Companion Skills

- Use `frontend-design` for web UI layout, controls, and interaction polish.
- Use `scientific-visualization` for manuscript-facing figures and graphing conventions.
- Use `skill-creator` or `writing-skills` when changing this skill's structure, evals, or share package.
