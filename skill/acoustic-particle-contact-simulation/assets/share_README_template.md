# acoustic-particle-contact-simulation share package

This package contains:

- `skill/acoustic-particle-contact-simulation/`: Codex skill folder.
- `web-tool/viewer.html`: standalone browser simulator.
- `install_personal_skill.ps1`: optional installer for `%USERPROFILE%\.codex\skills`.

## Install

```powershell
powershell -ExecutionPolicy Bypass -File .\install_personal_skill.ps1
```

Restart Codex after installation.

## Use the Web Tool

Open `web-tool/viewer.html` directly, or serve it locally for export-folder support:

```powershell
cd web-tool
python -m http.server 8765
```

Then open:

```text
http://127.0.0.1:8765/viewer.html
```

## Notes

- The web simulator runs in the browser and does not require MATLAB, FEniCS, or a backend.
- Four result groups are supported: control, magnetic only, acoustic only, magnetic + acoustic.
- Contact and distance definitions are documented in the skill references.
