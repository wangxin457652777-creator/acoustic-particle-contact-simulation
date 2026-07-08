#!/usr/bin/env python3
"""Validate the acoustic-particle-contact-simulation skill package."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path


REQUIRED_REFERENCES = [
    "modeling.md",
    "contact_metrics.md",
    "web_viewer.md",
    "publication_figures.md",
    "export_formats.md",
    "validation.md",
]

REQUIRED_ASSETS = [
    "default_config.json",
    "result_schema.json",
    "figure_style_presets.json",
    "share_README_template.md",
]

REQUIRED_SCRIPTS = [
    "validate_skill_package.py",
    "check_viewer_contract.py",
    "make_share_package.py",
]


def fail(message: str) -> None:
    print(f"FAIL: {message}", file=sys.stderr)
    raise SystemExit(1)


def load_json(path: Path) -> object:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001 - report validation failure clearly
        fail(f"{path} is not valid JSON: {exc}")


def parse_frontmatter(text: str) -> dict[str, str]:
    match = re.match(r"^---\n(.*?)\n---\n", text, re.DOTALL)
    if not match:
        fail("SKILL.md must start with YAML frontmatter")
    data: dict[str, str] = {}
    for line in match.group(1).splitlines():
        if ":" not in line:
            continue
        key, value = line.split(":", 1)
        data[key.strip()] = value.strip().strip('"').strip("'")
    return data


def validate(skill_dir: Path) -> None:
    skill_dir = skill_dir.resolve()
    skill_md = skill_dir / "SKILL.md"
    if not skill_md.exists():
        fail(f"missing {skill_md}")

    text = skill_md.read_text(encoding="utf-8")
    frontmatter = parse_frontmatter(text)
    if frontmatter.get("name") != "acoustic-particle-contact-simulation":
        fail("frontmatter name must be acoustic-particle-contact-simulation")
    description = frontmatter.get("description", "")
    if not description.startswith("Use when"):
        fail("description must start with 'Use when'")
    if len(description) > 700:
        fail("description is too long for routing; keep it concise")
    if len(text.splitlines()) > 220:
        fail("SKILL.md is no longer a short hub; move details into references")

    for rel in REQUIRED_REFERENCES:
        path = skill_dir / "references" / rel
        if not path.exists():
            fail(f"missing reference: {rel}")
        if path.stat().st_size < 400:
            fail(f"reference looks too thin: {rel}")

    for rel in REQUIRED_ASSETS:
        path = skill_dir / "assets" / rel
        if not path.exists():
            fail(f"missing asset: {rel}")
        if path.suffix == ".json":
            load_json(path)

    for rel in REQUIRED_SCRIPTS:
        path = skill_dir / "scripts" / rel
        if not path.exists():
            fail(f"missing script: {rel}")

    evals_path = skill_dir / "evals" / "evals.json"
    evals = load_json(evals_path)
    prompts = evals.get("evals", []) if isinstance(evals, dict) else []
    if len(prompts) < 6:
        fail("evals/evals.json should contain at least 6 eval prompts")
    joined = "\n".join(str(item.get("prompt", "")) for item in prompts if isinstance(item, dict))
    for token in ["four", "search radius", "publication", "history"]:
        if token.lower() not in joined.lower():
            fail(f"eval prompts should cover: {token}")

    print(f"OK: validated skill package at {skill_dir}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("skill_dir", nargs="?", default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    validate(Path(args.skill_dir))


if __name__ == "__main__":
    main()
