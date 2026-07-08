# Contact Metrics Reference

Use this file for contact-rate definitions, search radius/contact factor, and distance metrics.

## Search Radius Coefficient

The search radius coefficient is `contact_factor`, a unitless multiplier:

```text
threshold_um = contact_factor * contact_size_um
```

In the original MATLAB code:

```matlab
neighbor_dist = 1.5 * cell_dia;
```

The coefficient is `1.5`. If `cell_dia = 15 um`, the threshold is `22.5 um`.

Interpretation:

- `1.0`: strict, closer to physical touching.
- `1.5`: recommended default for Fig. 2e-style neighbor analysis.
- `2.0`: permissive neighborhood/contact-positive rule.

This coefficient changes the classification threshold, not the simulated particle positions.

## Fig. 2e: Cells With Neighbors

Definition:

```text
cells_with_neighbors_percent = neighbor_positive_cells / total_cells * 100
```

A cell is neighbor-positive when any other cell center is within:

```text
contact_factor * weighted_mean_contact_size
```

For the paper-like default, use `1.5 x 15 um`.

Important distinction:

- A-A, B-B, and A-B adjacency all count in Fig. 2e mode.
- This metric answers: "what percentage of all cells have at least one neighbor?"

## A Positive by B

Definition:

```text
A_by_B = count(A particles with at least one B in A search radius) / total_A * 100
```

Use this when the biological question is "how often does an A particle/cell have a B particle/cell nearby?"

For shape-aware mode, the A search radius may be tested against B's body/surface approximation instead of only B's center. Labels and exports must state which model is active.

## Other Contact Metrics

- `B_by_A`: B particles with at least one A nearby, divided by total B.
- `either_cross`: bidirectional A-B positive fraction.
- `pairs_inside_A_radius_per_A`: average number of B hits inside each A search radius.

When showing or exporting a metric, keep its formula visible in UI help, JSON metadata, or table documentation.

## Center vs Surface Distance

Center-distance model:

- Uses Euclidean center-to-center distance.
- Reproduces the original MATLAB approach.
- Does not care about cylinder or box orientation.

Surface-gap model:

- Uses non-negative distance between approximate particle surfaces.
- Overlap/intersection is reported as `0 um`, not negative.
- Cylinder/SNF orientation can affect surface gap when the model includes cylinder-axis geometry.

Do not mix these models under one label.

## Average Distance Metrics

Recommended default: nearest-neighbor mean.

- `A-A`: each A to nearest other A, then mean.
- `A-B`: each A to nearest B, then mean.
- `B-B`: each B to nearest other B, then mean.

Why nearest-neighbor mean is preferred:

- It reflects local clustering and acoustic layering.
- It is sensitive to local approach/contact probability.

All-pair mean:

- Mean over all pairs in a class.
- Useful as a global spatial-scale sanity check.
- Usually diluted by far-away particles, lateral spread, and cross-layer distances.
- Do not present it as the main aggregation metric.

## Statistical Treatment

For every density and condition:

- Store raw trial metrics.
- Compute mean, SD, and SEM when possible.
- Use pairwise tests against the selected reference condition, defaulting to `control`.
- Export p-values and significance stars with enough metadata to reconstruct the comparison.
