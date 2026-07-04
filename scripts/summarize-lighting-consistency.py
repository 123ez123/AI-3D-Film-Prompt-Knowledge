#!/usr/bin/env python3
"""Summarize grouped lighting consistency CSV files.

Input CSV should come from evaluate-lighting-consistency.py and include a
`group` column. Rows with label=target are ignored.
"""

from __future__ import annotations

import argparse
import csv
from collections import defaultdict
from pathlib import Path
from statistics import mean, pstdev


METRICS = [
    "rgb_distance",
    "coverage_distance",
    "value_distance",
    "luma_profile_distance",
    "region_value_distance",
    "dark_pct",
    "warm_pct",
    "cool_pct",
    "luma_shadow_pct",
    "luma_midtone_pct",
    "luma_highlight_pct",
]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--output", type=Path)
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    groups: dict[str, list[dict[str, str]]] = defaultdict(list)

    with args.input.open(encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        if "group" not in reader.fieldnames:
            raise SystemExit("input CSV must contain a group column")
        for row in reader:
            if row.get("label") == "target":
                continue
            groups[row["group"]].append(row)

    rows = []
    for group, items in groups.items():
        summary = {"group": group, "n": len(items)}
        for metric in METRICS:
            values = [float(item[metric]) for item in items]
            summary[f"{metric}_mean"] = round(mean(values), 4)
            summary[f"{metric}_std"] = round(pstdev(values), 4) if len(values) > 1 else 0
        rows.append(summary)

    rows.sort(key=lambda row: (row["rgb_distance_mean"], row["coverage_distance_mean"]))

    fieldnames = ["group", "n"]
    for metric in METRICS:
        fieldnames.extend([f"{metric}_mean", f"{metric}_std"])

    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        with args.output.open("w", newline="", encoding="utf-8") as handle:
            writer = csv.DictWriter(handle, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)
    else:
        writer = csv.DictWriter(__import__("sys").stdout, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


if __name__ == "__main__":
    main()
