# Modeling Reference

Use this file for chamber geometry, acoustic standing-wave layers, particle shapes, four control groups, and magnetic orientation.

## Configuration Surface

Expose one config object or equivalent UI state with:

- `chamber.geometry`: `box` or `cylinder`
- `chamber.width_um`, `chamber.depth_um`, `chamber.height_um`, `chamber.diameter_um`
- `acoustic.frequency_MHz`, `acoustic.sound_speed_m_s`, `acoustic.layer_sigma_um`
- `magnetic.enabled`, `magnetic.azimuth_deg`, `magnetic.elevation_deg`
- `particleA` and `particleB`: `shape`, size fields, color, magnetic response, contact size
- `simulation`: density sweep, trial count, contact factor, RNG seed
- `output`: JSON, CSV, VTP, video, publication figure options

## Acoustic Nodes

Default standing-wave model:

```matlab
lambda_um = sound_speed_m_s / (frequency_MHz * 1e6) * 1e6;
node_spacing_um = lambda_um / 2;
nodes_um = lambda_um/4 : node_spacing_um : height_um;
```

Validation anchor:

- `frequency_MHz = 5`
- `sound_speed_m_s = 1500`
- `height_um = 600`
- Expected nodes: `[75, 225, 375, 525]`

If no nodes fall inside the chamber, report the parameter conflict clearly and suggest lowering frequency, increasing height, or using custom nodes.

## Chamber Sampling

Box:

- Sample `x` uniformly in `[-width_um/2, width_um/2]`.
- Sample `y` uniformly in `[-depth_um/2, depth_um/2]`.
- Sample `zRaw` uniformly in `[0, height_um]`, and set display `z = zRaw - height_um/2`.

Cylinder:

- `radius_um = diameter_um / 2`
- `r = radius_um * sqrt(rand())`
- `theta = 2*pi*rand()`
- `x = r*cos(theta)`, `y = r*sin(theta)`
- `zRaw` in `[0, height_um]`

Volume in mL:

```matlab
box_volume_um3 = width_um * depth_um * height_um;
cylinder_volume_um3 = pi * (diameter_um/2)^2 * height_um;
volume_ml = volume_um3 * 1e-12;
```

Counts:

```text
N = round(density_x10e7_per_ml * 1e7 * volume_ml)
```

Use at least one particle only when the user wants non-empty preview behavior; statistical exports should record the true count policy.

## Particle Shapes

Supported shapes:

- `sphere`: diameter
- `cylinder`: base diameter and length/height
- `box`: width, depth, height

Default contact size:

- sphere: diameter
- cylinder: `max(diameter, height)`
- box: `max(width, depth, height)`

Volume exclusion is a center-distance approximation. Rendering may show sphere/cylinder/box shapes, but do not imply exact physical collision detection unless that model is implemented and labeled.

## Four Conditions

Generate every condition from the same base sampled particles per density/trial:

| id | Magnetic | Acoustic | Label |
| --- | --- | --- | --- |
| `control` | off | off | No magnetic + no acoustic |
| `magnetic_only` | on | off | Magnetic only |
| `acoustic_only` | off | on | Acoustic only |
| `magnetic_acoustic` | on | on | Magnetic + acoustic |

Backward-compatible aliases:

- `Random` means `control`.
- `Acoustic` means `magnetic_acoustic`.

For acoustic-enabled conditions:

1. Copy the base random positions.
2. Snap only `zRaw` to the nearest node.
3. Add Gaussian spread with `layer_sigma_um`.
4. Clamp or resolve positions back inside the chamber.

For magnetic-enabled conditions:

- Magnetic cylindrical/SNF particles align their long axis to the configured magnetic field vector.
- Spheres are visually unaffected by orientation.
- Magnetic orientation alone should not change center-distance contact metrics; it can affect surface-gap or cylinder-axis-aware metrics.

## Density Sweep Modes

Support:

- `both_sweep`: A and B densities change together.
- `A_fixed_B_sweep`: A density fixed, B density sweeps.
- `B_fixed_A_sweep`: B density fixed, A density sweeps.

For each sweep point, store `density`, `densityA`, `densityB`, `totalDensity`, `countA`, `countB`, and `totalCount`.
