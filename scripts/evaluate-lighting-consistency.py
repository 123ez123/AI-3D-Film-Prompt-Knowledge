#!/usr/bin/env python3
"""Evaluate lighting/color consistency between generated images.

This script is intentionally simple and transparent. It does not claim to
replace human art direction; it gives a repeatable numeric check for whether a
new image drifted in exposure, warm-light area, cool-light area, and color.
"""

from __future__ import annotations

import argparse
import colorsys
import csv
import math
from pathlib import Path
from statistics import mean, median

from PIL import Image


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--target", required=True, type=Path)
    parser.add_argument("--images", nargs="+", required=True, type=Path)
    parser.add_argument("--output", type=Path)
    return parser.parse_args()


def load_pixels(path: Path, size: tuple[int, int] = (300, 200)) -> list[tuple[int, int, int]]:
    image = Image.open(path).convert("RGB").resize(size)
    return list(image.getdata())


def metrics(path: Path) -> dict[str, float | str]:
    width, height = (300, 200)
    pixels = load_pixels(path, (width, height))
    hsv = [colorsys.rgb_to_hsv(r / 255, g / 255, b / 255) for r, g, b in pixels]

    avg_rgb = tuple(round(mean([pixel[i] for pixel in pixels])) for i in range(3))
    median_rgb = tuple(round(median([pixel[i] for pixel in pixels])) for i in range(3))
    avg_v = mean([v for _, _, v in hsv])
    avg_s = mean([s for _, s, _ in hsv])

    dark = sum(1 for r, g, b in pixels if (r + g + b) / 3 <= 80) / len(pixels)
    warm = sum(
        1
        for r, g, b in pixels
        if r > b + 20 and (r + g + b) / 3 > 70
    ) / len(pixels)
    cool = sum(
        1
        for r, g, b in pixels
        if b > r + 10 and (r + g + b) / 3 > 30
    ) / len(pixels)
    lumas = [0.2126 * r + 0.7152 * g + 0.0722 * b for r, g, b in pixels]
    luma_shadow = sum(1 for value in lumas if value <= 50) / len(lumas)
    luma_midtone = sum(1 for value in lumas if 50 < value <= 140) / len(lumas)
    luma_highlight = sum(1 for value in lumas if value > 140) / len(lumas)

    def region_avg_v(x0: int, x1: int, y0: int, y1: int) -> float:
        values = []
        for y in range(y0, y1):
            for x in range(x0, x1):
                r, g, b = pixels[y * width + x]
                values.append(colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)[2])
        return mean(values)

    left_v = region_avg_v(0, width // 3, 0, height)
    center_v = region_avg_v(width // 3, 2 * width // 3, 0, height)
    right_v = region_avg_v(2 * width // 3, width, 0, height)
    top_v = region_avg_v(0, width, 0, height // 2)
    bottom_v = region_avg_v(0, width, height // 2, height)

    return {
        "file": str(path),
        "avg_r": avg_rgb[0],
        "avg_g": avg_rgb[1],
        "avg_b": avg_rgb[2],
        "median_r": median_rgb[0],
        "median_g": median_rgb[1],
        "median_b": median_rgb[2],
        "avg_v": round(avg_v, 4),
        "avg_s": round(avg_s, 4),
        "dark_pct": round(dark, 4),
        "warm_pct": round(warm, 4),
        "cool_pct": round(cool, 4),
        "luma_shadow_pct": round(luma_shadow, 4),
        "luma_midtone_pct": round(luma_midtone, 4),
        "luma_highlight_pct": round(luma_highlight, 4),
        "left_v": round(left_v, 4),
        "center_v": round(center_v, 4),
        "right_v": round(right_v, 4),
        "top_v": round(top_v, 4),
        "bottom_v": round(bottom_v, 4),
    }


def add_distance(row: dict[str, float | str], target: dict[str, float | str]) -> None:
    rgb_distance = math.sqrt(
        sum((float(row[key]) - float(target[key])) ** 2 for key in ["avg_r", "avg_g", "avg_b"])
    )
    coverage_distance = math.sqrt(
        sum(
            (float(row[key]) - float(target[key])) ** 2
            for key in ["dark_pct", "warm_pct", "cool_pct"]
        )
    )
    value_distance = abs(float(row["avg_v"]) - float(target["avg_v"]))
    luma_profile_distance = math.sqrt(
        sum(
            (float(row[key]) - float(target[key])) ** 2
            for key in ["luma_shadow_pct", "luma_midtone_pct", "luma_highlight_pct"]
        )
    )
    region_value_distance = math.sqrt(
        sum(
            (float(row[key]) - float(target[key])) ** 2
            for key in ["left_v", "center_v", "right_v", "top_v", "bottom_v"]
        )
    )
    row["rgb_distance"] = round(rgb_distance, 4)
    row["coverage_distance"] = round(coverage_distance, 4)
    row["value_distance"] = round(value_distance, 4)
    row["luma_profile_distance"] = round(luma_profile_distance, 4)
    row["region_value_distance"] = round(region_value_distance, 4)


def main() -> None:
    args = parse_args()
    target = metrics(args.target)
    rows = []

    target_row = dict(target)
    target_row["label"] = "target"
    target_row["rgb_distance"] = 0
    target_row["coverage_distance"] = 0
    target_row["value_distance"] = 0
    target_row["luma_profile_distance"] = 0
    target_row["region_value_distance"] = 0
    rows.append(target_row)

    for image in args.images:
        row = metrics(image)
        row["label"] = image.stem
        add_distance(row, target)
        rows.append(row)

    fieldnames = [
        "label",
        "file",
        "avg_r",
        "avg_g",
        "avg_b",
        "median_r",
        "median_g",
        "median_b",
        "avg_v",
        "avg_s",
        "dark_pct",
        "warm_pct",
        "cool_pct",
        "luma_shadow_pct",
        "luma_midtone_pct",
        "luma_highlight_pct",
        "left_v",
        "center_v",
        "right_v",
        "top_v",
        "bottom_v",
        "rgb_distance",
        "coverage_distance",
        "value_distance",
        "luma_profile_distance",
        "region_value_distance",
    ]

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
