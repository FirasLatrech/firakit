"""Per-icon adjustments applied after every batch is drawn."""
from .registry import ICONS


# per-icon rules for the generated styles: a half-fill reads as a cut in solid and as clutter in outline
for _n in ("star", "bolt"):
    ICONS[_n].update({"solid": "union", "outline_fill": False})

ICONS["coins"]["solid"] = "union"

ICONS["at-sign"]["solid"] = "union"

for _n in ("trending-up", "trending-down"):
    ICONS[_n].update({"outline_tone": False, "solid": "union"})

for _n in ("plane", "rocket"):
    ICONS[_n]["transform"] = "translate(12 12) scale(0.95) translate(-12 -12)"
