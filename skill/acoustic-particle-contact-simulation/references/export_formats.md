# Export Formats Reference

Use this file when changing JSON, CSV, Prism/Origin tables, VTP, history records, or share packages.

## JSON Result Shape

The JSON export should include:

- `selected_metric`
- `selected_metric_label`
- `selected_conditions`
- `condition_definitions`
- `contact_geometry_model`
- `distance_display_model`
- `distance_summary_model`
- `formulas`
- `config`
- `nodes_um`
- `selected_index`
- `preview.particles`
- `sweep`

Each sweep row should include:

- `density`, `densityA`, `densityB`, `totalDensity`
- `countA`, `countB`, `totalCount`
- `conditions.{condition_id}`
- `condition_trials.{condition_id}`
- legacy aliases: `random`, `acoustic`, `random_trials`, `acoustic_trials`

## CSV Exports

Prism CSV:

- Wide format.
- Include base density/count columns.
- Include one group of metric columns for every checked condition.
- Include `selected_conditions`.

Publication contact long CSV:

- `record_name`
- density columns
- `condition`, `condition_id`
- `metric`
- `mean`, `SD`, `SEM`
- `p_value_vs_reference`
- `reference_condition`
- `significance`
- counts and sweep mode

Publication distance long CSV:

- Same as contact long CSV.
- Add `pair`, `distance_summary`, and `distance_model`.

Origin CSV:

- One long table combining contact and distance results.
- Include `result_family`, `unit`, and graphing metadata.

## VTP Export

Use VTK PolyData point cloud:

- Coordinates in `um`.
- Point attributes:
  - type and type code
  - condition and condition code
  - shape and shape code
  - diameter, height, width, depth, contact size
  - magnetic flag
  - orientation vector

If exported points are sampled, include source and exported counts in an XML comment.

## History Records

Saved comparison records should include:

- `id`, `name`, `created_at`
- `selected_card_index`, `export_checked`
- `metric`, `metric_label`
- `selected_conditions`, `reference_condition`, `primary_condition`
- distance model and summary model
- `config_snapshot`
- `nodes_um`, `volume_ml`, `counts`
- `selected_point`
- `summary_metrics`
- `sweep_rows`

History exports must use each card's selected density point and saved config, not the current main page state.

## Share Package

A share package should contain:

- `skill/acoustic-particle-contact-simulation/`
- `web-tool/viewer.html`
- `web-tool/verify-viewer.js` when available
- `README.md`
- `install_personal_skill.ps1`

Use `scripts/make_share_package.py` when possible.
