# Web Viewer Reference

Use this file when creating or modifying the browser simulator.

## Implementation Target

Default to a single-file offline `viewer.html` unless the user explicitly requests a framework or backend.

The browser tool should support:

- Chamber geometry and units.
- Acoustic frequency/node preview.
- Magnetic field controls.
- A/B particle shape, size, color, density, and magnetic response.
- Four conditions with result checkboxes.
- Density sweep and selected-density 3D preview.
- Contact metrics and distance metrics.
- History cards and selected-card export.
- Publication figure preview/editor.
- Prism/Origin CSV, JSON, VTP, PNG, video, and PDF/print exports.

## Four Condition UI

Expose checkboxes in the result area:

- `control`: No magnetic + no acoustic.
- `magnetic_only`: Magnetic only.
- `acoustic_only`: Acoustic only.
- `magnetic_acoustic`: Magnetic + acoustic.

Only checked groups should appear in:

- Main result chart.
- Statistics table.
- Prism/Origin tables.
- JSON metadata.
- Publication figure exports.

If no checkbox is checked, fall back to all groups rather than creating a blank export.

## 3D Preview

The preview condition selector should allow:

- Each individual condition.
- All four conditions together.

3D display caps are allowed, but they must not alter statistics. Show when display is sampled from a larger modeled count.

Required 3D cues:

- Chamber outline.
- Acoustic node layers.
- Magnetic field arrow when relevant.
- A/B particle colors and shapes.
- Count and volume readouts.

## History Drawer

Saved runs should behave as independent comparison cards:

- User manually saves the current run.
- Each card stores config, selected metric, selected density point, sweep rows, nodes, volume, and counts.
- Each card has its own clickable mini-curve.
- History exports must first require selected cards.

Do not let history-card point selection mutate the main page's current model.

## Export Destination

Prefer File System Access API when available:

```js
showDirectoryPicker()
```

Fallback to browser downloads with a visible compatibility note.

Use one save function for all exports so behavior is consistent.

## Video and VTP

3D video:

- Rotate current or reconstructed model one full turn.
- Prefer MP4 when browser supports it.
- Fall back to WebM.
- Restore view after recording.

VTP:

- Export point cloud with coordinates in `um`.
- Include type, condition, shape, size fields, magnetic flag, and orientation vector.
- If sampled, include source/exported point counts in metadata.

## UI Labels

Keep scientific labels explicit and beginner-friendly:

- Search radius coefficient/contact factor.
- Fig. 2e cells-with-neighbors.
- A positive by B.
- Center distance vs surface gap.
- Nearest-neighbor mean vs all-pair mean.

Do not show unexplained "total contact rate" labels.
