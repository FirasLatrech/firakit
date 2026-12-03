"""Icon drawings: more arrows, files & docs."""
from .batch_02 import DIRS, SWAP, UNDO
from ..registry import ICONS
from ..shapes import circle, rr


ICONS.update({
    "refresh": {"tone": circle(12, 12, 9),
                "line": ["M17 12 A5 5 0 1 1 11.6 7"],
                "fill": ["M11.4 4.4 L15.2 7 L11.4 9.6 Z"], "fill_soft": 2},
    "undo": UNDO,
    "redo": {**UNDO, "transform": "matrix(-1 0 0 1 24 0)"},
    "upload": {"tone": rr(3, 14.5, 18, 6.5, 2.5),
               "line": ["M12 12.5 V3.5", "M8 7.5 l4 -4 l4 4"]},
    "maximize": {"tone": rr(7.5, 7.5, 9, 9, 2.5),
                 "line": ["M3.5 8 V5.5 a2 2 0 0 1 2 -2 H8", "M16 3.5 h2.5 a2 2 0 0 1 2 2 V8",
                          "M20.5 16 v2.5 a2 2 0 0 1 -2 2 H16", "M8 20.5 H5.5 a2 2 0 0 1 -2 -2 V16"]},
    "arrows-swap": SWAP,
    "arrows-sort": {**SWAP, "rotate": 90},
    "arrow-return": {"tone": "M14.5 9.5 L19.5 14 L14.5 18.5 Z", "soft": 2,
                     "line": ["M5 4 v7 a3 3 0 0 0 3 3 h6.5"]},
    "external-link": {"tone": rr(3, 6, 15, 15, 3.5),
                      "line": ["M11 13 L20 4", "M14 4 h6 v6"]},
    "logout": {"tone": rr(3, 3, 10, 18, 3),
               "line": ["M9 12 h11", "M16.5 8.5 L20 12 l-3.5 3.5"]},
    "login": {"tone": rr(11, 3, 10, 18, 3),
              "line": ["M3 12 h10.5", "M10 8.5 L13.5 12 L10 15.5"]},
    "trending-up": {"tone": "M3 19.5 V17 L9 11 l4 4 l7 -7 V19.5 a0.5 0.5 0 0 1 -0.5 0.5 "
                            "H3.5 a0.5 0.5 0 0 1 -0.5 -0.5 Z", "soft": 2,
                    "line": ["M3.5 13.5 L9 8 l4 4 l7 -7", "M15.5 5 h4.5 v4.5"]},
})

# ---- more arrows ----
MIRROR = "matrix(-1 0 0 1 24 0)"

CLOUD = "M7.8 18.2 a3.9 3.9 0 0 1 -0.5 -7.77 A5 5 0 0 1 16.8 8.9 A4.7 4.7 0 0 1 16.5 18.2 Z"

CHEVRONS = {"tone_line": ["M4.5 5.5 l6.5 6.5 l-6.5 6.5"], "line": ["M12 5.5 l6.5 6.5 l-6.5 6.5"]}

SQUARE_ARROW = {"tone": rr(3, 3, 18, 18, 4.5), "line": ["M7.5 12 h9", "M12.5 8 L16.5 12 L12.5 16"]}

TO_LINE = {"tone": rr(4, 18, 16, 3, 1.5), "line": ["M12 3.5 v10", "M7.5 9.5 L12 14 l4.5 -4.5"]}

ROTATE = {"tone": rr(4, 11, 9, 9, 2.5),
          "line": ["M8 5.5 h4.5 a5 5 0 0 1 5 5 v3", "M15 11.5 l2.5 2.5 l2.5 -2.5"]}

DOUBLE = {"tone": "M8.5 7 L3.8 12 L8.5 17 Z M15.5 7 L20.2 12 L15.5 17 Z", "soft": 2,
          "line": ["M8 12 h8"]}

CORNER = {"tone": "M14.5 4.5 L19.5 9 L14.5 13.5 Z", "soft": 2,
          "line": ["M5 20 v-7 a4 4 0 0 1 4 -4 h6"]}

REPLY = {"tone": ICONS["chat"]["tone"], "line": ["M10 7.5 L7.5 10 L10 12.5", "M8 10 h5 a2.5 2.5 0 0 1 2.5 2.5 v0.5"]}

for name, deg in DIRS.items():
    ICONS[f"chevrons-{name}"] = {**CHEVRONS, "rotate": deg}

for name, deg in DIRS.items():
    ICONS[f"square-arrow-{name}"] = {**SQUARE_ARROW, "rotate": deg}

for name, deg in {"down": 0, "up": 180, "right": -90, "left": 90}.items():
    ICONS[f"arrow-{name}-to-line"] = {**TO_LINE, "rotate": deg}

ICONS.update({
    "rotate-cw": ROTATE,
    "rotate-ccw": {**ROTATE, "transform": MIRROR},
    "move": {"tone_line": ["M12 4.5 v15", "M4.5 12 h15"],
             "line": ["M9.5 6 L12 3.5 L14.5 6", "M9.5 18 L12 20.5 L14.5 18",
                      "M6 9.5 L3.5 12 L6 14.5", "M18 9.5 L20.5 12 L18 14.5"]},
    "arrows-horizontal": DOUBLE,
    "arrows-vertical": {**DOUBLE, "rotate": 90},
    "corner-up-right": CORNER,
    "corner-up-left": {**CORNER, "transform": MIRROR},
    "reply": REPLY,
    "forward": {**REPLY, "transform": MIRROR},
    "minimize": {"tone": rr(9, 9, 6, 6, 1.8),
                 "line": ["M8.5 3.5 V7 a1.5 1.5 0 0 1 -1.5 1.5 H3.5",
                          "M15.5 3.5 V7 a1.5 1.5 0 0 0 1.5 1.5 h3.5",
                          "M20.5 15.5 H17 a1.5 1.5 0 0 0 -1.5 1.5 v3.5",
                          "M3.5 15.5 H7 a1.5 1.5 0 0 1 1.5 1.5 v3.5"]},
    "shuffle": {"tone": "M16.5 4.5 L20.5 7.5 L16.5 10.5 Z M16.5 13.5 L20.5 16.5 L16.5 19.5 Z",
                "soft": 2,
                "line": ["M3 7.5 h3 c4 0 6 9 10 9 h1", "M3 16.5 h3 c4 0 6 -9 10 -9 h1"]},
    "repeat": {"tone": "M15.5 3.5 L19.5 6.5 L15.5 9.5 Z M8.5 14.5 L4.5 17.5 L8.5 20.5 Z", "soft": 2,
               "line": ["M4 11 V9.5 a3 3 0 0 1 3 -3 h9", "M20 13 v1.5 a3 3 0 0 1 -3 3 H8"]},
    "trending-down": {"tone": "M3 9.5 L9 15 l4 -4 l7 7 v1.5 a0.5 0.5 0 0 1 -0.5 0.5 H3.5 "
                              "a0.5 0.5 0 0 1 -0.5 -0.5 Z", "soft": 2,
                      "line": ["M3.5 6 L9 11.5 l4 -4 l7 7", "M15.5 14.5 h4.5 v-4.5"]},
    "cloud-upload": {"tone": CLOUD, "soft": 2,
                     "line": ["M12 17 v-5.5", "M9.5 13.5 L12 11 l2.5 2.5"]},
    "cloud-download": {"tone": CLOUD, "soft": 2,
                       "line": ["M12 10.5 v6", "M9.5 14 L12 16.5 l2.5 -2.5"]},
})

# ---- files & docs ----
PAGE = "M8 3 H11.6 a1 1 0 0 1 1 1 V7 a2.2 2.2 0 0 0 2.2 2.2 H18 a1 1 0 0 1 1 1 V18 a3 3 0 0 1 -3 3 H8 a3 3 0 0 1 -3 -3 V6 a3 3 0 0 1 3 -3 Z M14.8 4.564 V6 a1 1 0 0 0 1 1 H17.344 A0.5 0.5 0 0 0 17.688 6.136 L15.645 4.201 A0.5 0.5 0 0 0 14.8 4.564 Z"

FOLDER = "M3 7.5 a3 3 0 0 1 3 -3 h3.2 a2 2 0 0 1 1.4 0.6 l0.8 0.8 a2 2 0 0 0 1.4 0.6 h5.2 a3 3 0 0 1 3 3 v8 a3 3 0 0 1 -3 3 H6 a3 3 0 0 1 -3 -3 Z"

ICONS.update({
    "clipboard": {"tone": rr(5, 4.5, 14, 16.5, 3), "fill": [rr(8.5, 2.5, 7, 4, 1.6)],
                  "line": ["M8.5 11.5 h7", "M8.5 15.5 h4.5"]},
    "copy": {"tone": rr(8, 8, 13, 13, 3),
             "line": ["M16 5.2 V5 a2 2 0 0 0 -2 -2 H6 a3 3 0 0 0 -3 3 v8 a2 2 0 0 0 2 2 h0.2"]},
    "folder-plus": {"tone": FOLDER, "line": ["M12 10.5 v5", "M9.5 13 h5"]},
    "archive": {"tone": rr(4, 9.5, 16, 10.5, 2.5), "fill": [rr(3, 4, 18, 4, 1.5)], "line": ["M10 13.5 h4"]},
    "file-plus": {"tone": PAGE, "line": ["M12 11.5 v5", "M9.5 14 h5"]},
    "file-check": {"tone": PAGE, "line": ["M9 14 l2 2 l4 -4"]},
    "file-code": {"tone": PAGE, "line": ["M10 12 l-2 2 l2 2", "M14 12 l2 2 l-2 2"]},
    "notebook": {"tone": rr(5, 3, 14, 18, 3), "line": ["M9 4 v16", "M12.5 8 h3", "M12.5 11.5 h3"]},
    "inbox": {"tone": rr(3, 4, 18, 16, 3.5),
              "line": ["M4 13.5 h3.5 l1.5 2.5 h6 l1.5 -2.5 h3.5", "M9 8.5 h6"]},
    "printer": {"tone": rr(3, 8, 18, 9, 3), "fill": [rr(7.5, 13.5, 9, 7, 1.5)],
                "line": ["M7 8 V4.5 a1 1 0 0 1 1 -1 h8 a1 1 0 0 1 1 1 V8"]},
})
