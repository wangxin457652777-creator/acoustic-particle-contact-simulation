#!/usr/bin/env python3
"""Check that viewer.html exposes the expected simulation UI/contract."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path


REQUIRED_TOKENS = {
    "condition control": "control",
    "condition magnetic_only": "magnetic_only",
    "condition acoustic_only": "acoustic_only",
    "condition magnetic_acoustic": "magnetic_acoustic",
    "result condition checkboxes": "result-condition-toggle",
    "3D preview condition selector": "previewCondition",
    "density sweep": "densitySweepMode",
    "contact metric selector": "contactMetric",
    "distance model selector": "distanceMetricModel",
    "distance summary selector": "distanceSummaryModel",
    "publication panel": "publicationFigurePanel",
    "figure editor": "figureEditorPanel",
    "large figure preview": "figurePreviewModal",
    "export folder": "chooseExportFolder",
    "File System Access API": "showDirectoryPicker",
    "Prism CSV": "buildPrismCsv",
    "Origin CSV": "buildOriginAllResultsCsv",
    "JSON export": "buildResultsJson",
    "ParaView VTP": "buildParaviewVtp",
    "3D video": "exportSceneVideo",
    "history drawer": "comparisonDrawer",
    "history cards": "comparisonCards",
}


def fail(message: str) -> None:
    print(f"FAIL: {message}", file=sys.stderr)
    raise SystemExit(1)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("viewer_html")
    args = parser.parse_args()
    path = Path(args.viewer_html)
    if not path.exists():
        fail(f"viewer not found: {path}")
    text = path.read_text(encoding="utf-8", errors="replace")
    missing = [name for name, token in REQUIRED_TOKENS.items() if token not in text]
    if missing:
        fail("missing viewer contract tokens: " + ", ".join(missing))
    if len(text) < 100_000:
        fail("viewer.html is unexpectedly small; wrong file may have been checked")
    print(f"OK: viewer contract satisfied for {path}")


if __name__ == "__main__":
    main()
