#!/usr/bin/env python3
"""Build a shareable zip containing the skill and standalone web tool."""

from __future__ import annotations

import argparse
import shutil
from pathlib import Path


INSTALL_SCRIPT = """$ErrorActionPreference = "Stop"

$packageRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$source = Join-Path $packageRoot "skill\\acoustic-particle-contact-simulation"
$target = Join-Path $env:USERPROFILE ".codex\\skills\\acoustic-particle-contact-simulation"

if (-not (Test-Path -LiteralPath $source)) {
  throw "Skill source folder not found: $source"
}

New-Item -ItemType Directory -Force -Path (Split-Path -Parent $target) | Out-Null
Copy-Item -LiteralPath $source -Destination (Split-Path -Parent $target) -Recurse -Force

Write-Host "Installed Codex skill to:"
Write-Host $target
Write-Host "Restart Codex to reload the skill list."
"""


def copytree_clean(src: Path, dst: Path) -> None:
    if dst.exists():
        shutil.rmtree(dst)
    shutil.copytree(src, dst)


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    workspace = root.parents[2]
    default_viewer = workspace / "output" / "acoustic-particle-contact-simulation-demo" / "viewer.html"
    default_output = workspace / "output" / "acoustic-particle-contact-simulation-share"

    parser = argparse.ArgumentParser()
    parser.add_argument("--skill-dir", default=str(root))
    parser.add_argument("--viewer", default=str(default_viewer))
    parser.add_argument("--output-dir", default=str(default_output))
    parser.add_argument("--name", default="acoustic-particle-contact-simulation-share")
    args = parser.parse_args()

    skill_dir = Path(args.skill_dir).resolve()
    viewer = Path(args.viewer).resolve()
    output_dir = Path(args.output_dir).resolve()
    share_dir = output_dir / args.name
    zip_base = output_dir / args.name

    if not skill_dir.exists():
        raise SystemExit(f"missing skill dir: {skill_dir}")
    if not viewer.exists():
        raise SystemExit(f"missing viewer: {viewer}")

    if share_dir.exists():
        shutil.rmtree(share_dir)
    (share_dir / "skill").mkdir(parents=True)
    (share_dir / "web-tool").mkdir(parents=True)

    copytree_clean(skill_dir, share_dir / "skill" / skill_dir.name)
    shutil.copy2(viewer, share_dir / "web-tool" / "viewer.html")
    verify_viewer = viewer.parent / "verify-viewer.js"
    if verify_viewer.exists():
        shutil.copy2(verify_viewer, share_dir / "web-tool" / "verify-viewer.js")

    template = skill_dir / "assets" / "share_README_template.md"
    readme = template.read_text(encoding="utf-8") if template.exists() else "# acoustic-particle-contact-simulation\n"
    (share_dir / "README.md").write_text(readme, encoding="utf-8")
    (share_dir / "install_personal_skill.ps1").write_text(INSTALL_SCRIPT, encoding="utf-8")

    zip_path = shutil.make_archive(str(zip_base), "zip", share_dir)
    print(f"OK: wrote {zip_path}")


if __name__ == "__main__":
    main()
