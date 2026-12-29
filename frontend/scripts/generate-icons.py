"""Draw every PNG icon of Mytko Tasks from the one master drawing, assets/icon-master.svg.

Run from frontend/ (needs Pillow and Google Chrome, which draws the SVG):  python3 scripts/generate-icons.py
The drawing: the tile of mytko.dev ("M.") and Mytko Workflow ("W.") with the letter T for Tasks. Outputs, all in icons/:
  icon-192.png, icon-512.png       purpose "any": the rounded tile, transparent corners
  icon-maskable-512.png            purpose "maskable": full-bleed, the mark inside the 80% safe zone
  apple-touch-icon.png (180)       full-bleed opaque (iOS applies its own corner mask)
  favicon-32.png, favicon-48.png   the tile with a larger mark, for browsers without SVG icons
icons/favicon.svg is the same mark without the tile, drawn by hand: it follows the light or dark browser by itself.
After a change of the drawing bump ?v= in index.html and the manifest.
"""
import re
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

SIDE = 1024
SQUARE = "M-500 -500H500V500H-500Z"
FAVICON_MARK = 1.6  # at 16 px the mark needs more of the tile


def draw(svg):
    with tempfile.TemporaryDirectory() as folder:
        page, shot = Path(folder, "icon.html"), Path(folder, "icon.png")
        page.write_text(f"<style>*{{margin:0}}svg{{display:block;width:{SIDE}px;height:{SIDE}px}}</style>{svg}")
        subprocess.run(["google-chrome", "--headless", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                        "--default-background-color=00000000", f"--user-data-dir={folder}/profile",
                        f"--window-size={SIDE},{SIDE}", f"--screenshot={shot}", page.as_uri()], check=True, capture_output=True)
        return Image.open(shot).convert("RGBA").crop((0, 0, SIDE, SIDE))


def save(image, size, name):
    image.resize((size, size), Image.LANCZOS).save(f"icons/{name}", optimize=True)


master = Path("assets/icon-master.svg").read_text()
square, found = re.subn(r'(<path id="tile" d=")[^"]+', rf"\g<1>{SQUARE}", master)
assert found == 1, "the master has no tile"
tile, bleed = draw(master), draw(square).convert("RGB")
save(tile, 192, "icon-192.png")
save(tile, 512, "icon-512.png")
save(bleed, 512, "icon-maskable-512.png")
save(bleed, 180, "apple-touch-icon.png")
small = draw(master.replace('<g id="mark">', f'<g id="mark" transform="scale({FAVICON_MARK})">'))
save(small, 32, "favicon-32.png")
save(small, 48, "favicon-48.png")
