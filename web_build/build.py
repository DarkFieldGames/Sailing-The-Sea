#!/usr/bin/env python3
"""Put the browser version together in web/. Needs only Python.

The page in web_build/page is combined with the game's own scripts and art and
the copy of PixiJS in node_modules.
"""
import os
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = ROOT / "web"
PIXI = ROOT / "node_modules/pixi.js"


def publish(source, target):
    """Copy a file so that an interrupted build never leaves half of one."""
    target.parent.mkdir(parents=True, exist_ok=True)
    partial = target.with_name(target.name + ".partial")
    shutil.copyfile(source, partial)
    os.replace(partial, target)


def publish_folder(source, target):
    for path in sorted(source.rglob("*")):
        if path.is_file():
            publish(path, target / path.relative_to(source))


def main():
    needed = (ROOT / "js", ROOT / "assets", PIXI / "bin/pixi.min.js", PIXI / "LICENSE")
    missing = [str(path.relative_to(ROOT)) for path in needed if not path.exists()]
    if missing:
        sys.exit("Missing from this checkout: " + ", ".join(missing))
    publish_folder(HERE / "page", OUT)
    publish(PIXI / "LICENSE", OUT / "vendor/PIXI-LICENSE.txt")
    publish(PIXI / "bin/pixi.min.js", OUT / "vendor/pixi-4.0.0.min.js")
    publish_folder(ROOT / "assets", OUT / "assets")
    publish_folder(ROOT / "js", OUT / "js")
    print("Built web/")


if __name__ == "__main__":
    main()
