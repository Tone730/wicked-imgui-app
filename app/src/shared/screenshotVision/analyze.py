#!/usr/bin/env python3
"""
Offline screenshot -> UI layout analyzer for Wicked-Builder.

Uses only Pillow + numpy (both already shipping in this environment). No
OpenCV, no tesseract, no network. Detects UI regions from a screenshot/mockup
by clustering similar colors into connected regions, then classifies each
region as a Wicked widget type:

  panel    - large filled rectangle (window/panel background)
  button   - medium solid-color rectangle
  slider   - thin horizontal bar (progress/slider)
  separator- thin 1-2px line
  text     - small high-contrast region (label)
  input    - light/hollow rectangle (text box)
  switch   - small square/toggle-shaped region
  combo    - rectangle like a button (dropdown)

Text content is NOT read (no OCR). Text-like regions are emitted as
'text' widgets with a '[text]' placeholder so the user can fill in the real
copy. OpenCV + tesseract is the documented upgrade path for real OCR.

Usage:
    python analyze.py <image_path> [--out <json_path>]
    # prints JSON to stdout if --out omitted
"""

import sys
import json
import argparse
from pathlib import Path

try:
    from PIL import Image
    import numpy as np
except ImportError as exc:
    print(json.dumps({"ok": False, "error": f"missing dependency: {exc}"}))
    sys.exit(1)


# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
MIN_REGION_AREA = 200          # ignore noise smaller than this (px^2)
MIN_TEXT_AREA = 40             # minimum area for a text-like region
COLOR_TOLERANCE = 30           # max per-channel difference to cluster colors
MAX_COLORS = 24                # max dominant colors to track
BORDER_RATIO = 0.10            # border thickness fraction of region size
SLIDER_MAX_HEIGHT_RATIO = 0.22 # h/w below this -> slider candidate
TEXT_MAX_HEIGHT_RATIO = 0.45   # h/w below this and small area -> text
PANEL_MIN_SIZE_RATIO = 0.15    # region bigger than this fraction of image -> panel
MERGE_GAP = 6                  # px gap to merge nearby regions


def load_image(path):
    img = Image.open(path).convert("RGB")
    return img


def quantize_colors(arr, max_colors=MAX_COLORS):
    """Reduce image to dominant colors using a color histogram (deterministic)."""
    h, w, _ = arr.shape
    pixels = arr.reshape(-1, 3)

    # Unique colors with counts (exact matches, deterministic)
    unique, counts = np.unique(pixels, axis=0, return_counts=True)

    # Sort by count descending
    order = np.argsort(-counts)
    unique = unique[order]
    counts = counts[order]

    # Merge nearby colors within tolerance (greedy clustering)
    merged_colors = []
    merged_counts = []
    used = np.zeros(len(unique), dtype=bool)
    for i in range(len(unique)):
        if used[i]:
            continue
        # Find all colors similar to this one
        diff = np.abs(unique[i:].astype(np.float32) - unique[i][None, :].astype(np.float32)).sum(axis=1)
        similar = diff <= COLOR_TOLERANCE * 3
        similar_idx = np.where(similar)[0] + i
        used[similar_idx] = True
        # Weighted average color
        total = counts[similar_idx].sum()
        avg_color = (unique[similar_idx].astype(np.float32) * counts[similar_idx][:, None]).sum(axis=0) / total
        merged_colors.append(avg_color)
        merged_counts.append(total)
        if len(merged_colors) >= max_colors:
            break

    merged_colors = np.array(merged_colors)
    merged_counts = np.array(merged_counts)
    # Re-sort by count descending
    order = np.argsort(-merged_counts)
    return merged_colors[order], merged_counts[order]


def find_color_regions(arr, target_color, tolerance=COLOR_TOLERANCE, min_area=MIN_REGION_AREA):
    """Find connected regions matching a target color (BFS flood fill)."""
    h, w, _ = arr.shape
    target = np.array(target_color, dtype=np.float32)
    diff = np.abs(arr.astype(np.float32) - target[None, None, :]).sum(axis=2)
    mask = diff <= tolerance * 3

    visited = np.zeros((h, w), dtype=bool)
    regions = []

    for y in range(h):
        for x in range(w):
            if mask[y, x] and not visited[y, x]:
                # BFS flood fill
                stack = [(x, y)]
                visited[y, x] = True
                pixels = []
                while stack:
                    cx, cy = stack.pop()
                    pixels.append((cx, cy))
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < w and 0 <= ny < h and mask[ny, nx] and not visited[ny, nx]:
                            visited[ny, nx] = True
                            stack.append((nx, ny))

                if len(pixels) < min_area:
                    continue

                xs = [p[0] for p in pixels]
                ys = [p[1] for p in pixels]
                x0, x1 = min(xs), max(xs)
                y0, y1 = min(ys), max(ys)
                regions.append({
                    "x": int(x0), "y": int(y0),
                    "w": int(x1 - x0 + 1), "h": int(y1 - y0 + 1),
                    "area": int(len(pixels)),
                    "color": [int(c) for c in target_color],
                })
    return regions


def region_stats(arr, region):
    """Mean color, brightness, and variance for a region."""
    x, y, w, h = region["x"], region["y"], region["w"], region["h"]
    x1 = min(x + w, arr.shape[1])
    y1 = min(y + h, arr.shape[0])
    crop = arr[y:y1, x:x1]
    if crop.size == 0:
        return {"color": "#808080", "variance": 0.0, "brightness": 0.5}
    flat = crop.reshape(-1, 3)
    mean_color = flat.mean(axis=0)
    color = "#{:02x}{:02x}{:02x}".format(*[int(c) for c in mean_color])
    variance = float(flat.std(axis=0).mean())
    brightness = float(mean_color.mean()) / 255.0
    return {"color": color, "variance": variance, "brightness": brightness}


def classify(region, img_shape, stats):
    """Classify a detected region into a Wicked widget type."""
    h_img, w_img = img_shape[:2]
    rw, rh = region["w"], region["h"]
    area = region["area"]
    ratio = rh / rw if rw else 0
    fill = area / (rw * rh) if (rw and rh) else 0
    size_ratio = (rw * rh) / (h_img * w_img) if (h_img and w_img) else 0

    variance = stats["variance"]
    brightness = stats["brightness"]

    # Separator: very thin line
    if min(rw, rh) <= 3 and max(rw, rh) >= 15:
        return "separator"

    # Slider / progress: thin horizontal bar
    if ratio < SLIDER_MAX_HEIGHT_RATIO and rw > 50 and fill > 0.4:
        return "slider"

    # Switch: small square-ish
    if 18 <= rw <= 70 and 18 <= rh <= 45 and 0.35 < ratio < 1.8 and area < 3000:
        return "switch"

    # Panel: large region (border or filled) — take up a significant share
    if size_ratio > PANEL_MIN_SIZE_RATIO:
        return "panel"

    # Text: small, high-contrast, low height ratio
    if area < MIN_TEXT_AREA * 6 and ratio < TEXT_MAX_HEIGHT_RATIO and variance > 12:
        return "text"

    # Input: light fill, rectangle (high brightness, medium variance)
    if brightness > 0.7 and 0.3 < ratio < 1.5 and 40 <= rw <= 500:
        return "input"

    # Button: solid fill, medium size, not too large
    if fill > 0.55 and 25 <= rw <= 400 and 18 <= rh <= 90 and size_ratio < 0.15:
        return "button"

    # Combo: like button
    if fill > 0.5 and 35 <= rw <= 300 and 22 <= rh <= 60:
        return "combo"

    return "button"


def deduplicate(regions):
    """Remove near-duplicate regions (same widget detected by different colors).
    Only removes when boxes are nearly identical AND sizes are similar — a
    panel containing a button is NOT a duplicate."""
    if not regions:
        return regions
    regions = sorted(regions, key=lambda r: (r["y"], r["x"]))
    kept = [dict(regions[0])]
    for cur in regions[1:]:
        is_dup = False
        for prev in kept:
            overlap_x = max(0, min(cur["x"] + cur["w"], prev["x"] + prev["w"]) - max(cur["x"], prev["x"]))
            overlap_y = max(0, min(cur["y"] + cur["h"], prev["y"] + prev["h"]) - max(cur["y"], prev["y"]))
            overlap_area = overlap_x * overlap_y
            cur_area = cur["w"] * cur["h"]
            prev_area = prev["w"] * prev["h"]
            min_area = min(cur_area, prev_area)
            if min_area == 0:
                continue
            overlap_ratio = overlap_area / min_area
            size_ratio = min(cur_area, prev_area) / max(cur_area, prev_area)
            # Near-duplicate: almost same box AND similar size
            if overlap_ratio > 0.85 and size_ratio > 0.7:
                if cur_area > prev_area:
                    kept.remove(prev)
                    kept.append(dict(cur))
                is_dup = True
                break
        if not is_dup:
            kept.append(dict(cur))
    return kept


def analyze(path):
    img = load_image(path)
    arr = np.array(img)
    h, w = arr.shape[:2]
    img_area = h * w

    # Quantize to dominant colors
    centroids, counts = quantize_colors(arr)

    # Find regions for each dominant color
    all_regions = []
    for color, count in zip(centroids, counts):
        if count < MIN_REGION_AREA / 4:  # skip very rare colors
            continue
        regions = find_color_regions(arr, color, tolerance=COLOR_TOLERANCE, min_area=MIN_REGION_AREA)
        for r in regions:
            r["color"] = [int(c) for c in color]
        all_regions.extend(regions)

    # Deduplicate overlapping regions of the same color
    all_regions = deduplicate(all_regions)

    # Filter out border-touching regions (likely the image frame)
    filtered = []
    for r in all_regions:
        if r["x"] < 2 or r["y"] < 2 or r["x"] + r["w"] >= w - 2 or r["y"] + r["h"] >= h - 2:
            continue
        filtered.append(r)

    # Sort top-to-bottom, left-to-right
    filtered.sort(key=lambda r: (r["y"], r["x"]))

    # Classify each region
    results = []
    for r in filtered:
        stats = region_stats(arr, r)
        kind = classify(r, arr.shape, stats)
        results.append({
            "type": kind,
            "x": r["x"], "y": r["y"],
            "w": r["w"], "h": r["h"],
            "color": stats["color"],
            "brightness": round(stats["brightness"], 3),
            "confidence": 0.75,
            "text": "[text]" if kind == "text" else "",
        })

    # Heuristic: largest panel = window; everything else = content widgets
    window = None
    widgets = []
    for item in results:
        if item["type"] == "panel" and (window is None or item["w"] * item["h"] > window["w"] * window["h"]):
            if window is not None:
                widgets.append(window)
            window = item
        else:
            widgets.append(item)

    # If no panel found, use the whole image as implicit window
    if window is None and results:
        first = results[0]
        window = {
            "type": "panel",
            "x": 0, "y": 0, "w": w, "h": h,
            "color": first["color"],
            "brightness": 0.5,
            "confidence": 0.5,
            "text": "",
        }

    return {
        "ok": True,
        "image": {"width": w, "height": h},
        "window": window,
        "widgets": widgets,
        "count": len(widgets),
        "note": "Detected with Pillow+numpy color clustering (no OCR). Text regions use [text] placeholder.",
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description="Offline screenshot -> Wicked layout")
    parser.add_argument("image", help="Path to screenshot/mockup image")
    parser.add_argument("--out", help="Write JSON to this file instead of stdout")
    args = parser.parse_args(argv)

    result = analyze(args.image)
    if args.out:
        Path(args.out).write_text(json.dumps(result, indent=2), encoding="utf-8")
    else:
        print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
