# μ-Programming Simulation System

An open-source simulation workspace for acoustic standing-wave layering, magnetic alignment, and particle or cell contact analysis. The repository includes an installable Codex skill and a standalone browser application that runs without a backend.

## Features

- Four experimental groups: control, magnetic only, acoustic only, and magnetic plus acoustic
- Configurable chamber geometry, particle shape and size, acoustic frequency, sound speed, and nodal-layer width
- Density sweeps, contact-rate analysis, nearest-neighbor distance metrics, and statistical comparisons
- Interactive 3D preview, experiment history, and publication-figure export
- Prism- and Origin-ready tables plus ParaView VTP output
- Fully local browser execution with no server-side data processing

## Live Demo

Open the hosted simulator:

<https://wangxin457652777-creator.github.io/mu-programming-simulation-system/>

You can also download the repository and open `index.html` directly, or serve it locally:

```powershell
python -m http.server 8765
```

Then visit <http://127.0.0.1:8765/>.

## Install the Codex Skill

On Windows PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\install_personal_skill.ps1
```

Restart Codex after installation. The skill source is located at `skill/acoustic-particle-contact-simulation/`.

## Repository Structure

```text
.
├── index.html
├── web-tool/
├── skill/acoustic-particle-contact-simulation/
│   ├── SKILL.md
│   ├── references/
│   ├── scripts/
│   └── evals/
└── install_personal_skill.ps1
```

## Validation

```powershell
python skill/acoustic-particle-contact-simulation/scripts/validate_skill_package.py `
  skill/acoustic-particle-contact-simulation

python skill/acoustic-particle-contact-simulation/scripts/check_viewer_contract.py `
  index.html

node web-tool/verify-viewer.js
```

## Research Use

This project is intended for research modeling, parameter exploration, and result visualization. Model outputs should be interpreted alongside experimental data, boundary conditions, and independent validation. They should not be treated as clinical conclusions or engineering safety determinations.

## License

Released under the [MIT License](LICENSE).
