#!/usr/bin/env python3
"""Render the four judge screenshots from the real game.

Headless Chromium loads game/index.html?shot=... at exactly
1024x640, so the sheet the judge reads is the game itself:
1 cover LV163, 2 almanac product page, 3 rain LV236,
4 festival LV311. Distinct levels, distinct states.
Run: python3 tools/render-screenshots.py
"""
import glob
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = [
    ("1-the-lantern-quay.jpg", "cover"),
    ("2-quay-almanac.jpg", "almanac"),
    ("3-night-ferry-rain.jpg", "rain"),
    ("4-dawn-market-festival.jpg", "festival"),
]


def chrome():
    for pat in ("~/.cache/ms-playwright/chromium_headless_shell-*/"
                "chrome-linux/headless_shell",
                "~/.cache/ms-playwright/chromium-*/chrome-linux/chrome"):
        hits = sorted(glob.glob(os.path.expanduser(pat)))
        if hits:
            return hits[-1]
    return None


def main():
    exe = chrome()
    if not exe:
        print("no headless chromium found", file=sys.stderr)
        return 1
    out = os.path.join(HERE, "screenshots")
    os.makedirs(out, exist_ok=True)
    for name, shot in SHOTS:
        png = os.path.join(out, name.replace(".jpg", ".png"))
        url = "file://" + os.path.join(HERE, "game", "index.html") \
            + "?shot=" + shot
        subprocess.run(
            [exe, "--headless", "--no-sandbox", "--disable-gpu",
             "--hide-scrollbars", "--window-size=1024,640",
             "--virtual-time-budget=3000",
             "--screenshot=" + png, url],
            check=True, capture_output=True, timeout=60)
        # Judge caps: JPEG keeps each shot well under 256 KiB.
        from PIL import Image
        img = Image.open(png).convert("RGB")
        assert img.size == (1024, 640), (name, img.size)
        img.save(os.path.join(out, name), quality=88)
        os.remove(png)
        print(name, os.path.getsize(os.path.join(out, name)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
