# Publication Figures Reference

Use this file for manuscript-facing figures, figure editor behavior, and Prism/Origin outputs.

## Figure Sets

Default `All results` should include:

- Contact curves for every metric.
- Selected-density bar + scatter plot.
- Distance curves for A-A, A-B, and B-B.
- Density/count curves.
- Acoustic node diagram.
- Parameter summary.
- Clear 3D model snapshot.

Do not limit publication output to A-by-B only; include every core result the webpage can compute.

## Figure Styles

Provide presets:

- `journal`
- `graphpad`
- `nature`
- `science`
- `cell`
- `contrast`
- `dark3d` for inspection snapshots only

Default manuscript plots:

- White background.
- Black/gray reference or control.
- Red/orange acoustic or treatment.
- Colorblind-safe multi-condition palette.
- Clear axis labels with units.
- Light grid only if it improves readability.
- No decorative webpage theme backgrounds.

## Editable Figure Controls

In-browser style edits may include:

- Title override.
- X/Y axis label override.
- Font size.
- Line width.
- Point size.
- Condition colors.
- Legend position.
- Error-bar type.
- P-value and significance-star display.
- Gridline display.
- Y-axis min/max.
- 3D snapshot style and view.

These controls must not change raw data, trial values, contact definitions, distance definitions, or exported metrics.

## 3D Snapshot Requirements

A publication snapshot should include:

- Scale bar.
- A/B legend.
- Condition label.
- Acoustic node layers when enabled.
- Magnetic field arrow when enabled.
- Particle count note.
- View mode label.

Supported styles:

- `Paper white`: white background and light chamber.
- `Dark inspection`: dark background for structure checking.
- `Transparent`: transparent background for PPT/Illustrator layout.

Do not export a bare chamber box without explanation.

## Data for Graphing Software

Prism-ready tables:

- Contact curves with condition columns.
- Distance curves with condition columns.
- Selected-density summary.

Origin-ready table:

- Long-form table with `result_family`, `density`, `condition`, `metric`, `mean`, `SD`, `SEM`, `p_value`, `significance`, and units.

For multi-condition plots, compare each checked condition against the selected reference condition, defaulting to `control`.

## Raster and Vector Exports

Prefer:

- SVG/PDF for editable plots.
- 600 dpi PNG/TIFF for raster images.
- CSV/JSON alongside all figures.

For figure packages, use deterministic filenames based on record name, figure type, and timestamp.
