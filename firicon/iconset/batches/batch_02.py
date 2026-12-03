"""Icon drawings: arrows."""
from .batch_01 import gear, rays
from ..registry import ICONS
from ..shapes import circle, rr


ICONS.update({
    "settings": {"tone": gear(), "soft": 2, "fill": [circle(12, 12, 2.6)]},
    "phone": {"tone": "M7 3 h2 a1.5 1.5 0 0 1 1.45 1.1 l0.8 3 a1.5 1.5 0 0 1 -0.5 1.55 L9.4 9.8 "
                      "a12 12 0 0 0 4.8 4.8 l1.15 -1.35 a1.5 1.5 0 0 1 1.55 -0.5 l3 0.8 "
                      "A1.5 1.5 0 0 1 21 15 v2 a4 4 0 0 1 -4 4 C9.3 21 3 14.7 3 7 a4 4 0 0 1 4 -4 Z",
              "line": ["M14.5 3.5 a6 6 0 0 1 6 6", "M14.5 7 a2.5 2.5 0 0 1 2.5 2.5"]},
    "send": {"tone": "M3.5 10.6 L19.6 3.6 a0.6 0.6 0 0 1 0.8 0.8 L13.4 20.5 "
                     "a0.6 0.6 0 0 1 -1.1 0 L10 14 Z", "soft": 2,
             "line": ["M10 14 l4.5 -4.5"]},
    "video": {"tone": rr(2.5, 6, 13, 12, 3),
              "fill": ["M17.5 10.2 l3 -2 a0.6 0.6 0 0 1 1 0.5 v6.6 a0.6 0.6 0 0 1 -1 0.5 l-3 -2 Z",
                       circle(6.5, 10, 1.1)]},
    "music": {"tone": circle(7, 17.5, 3) + " " + circle(17, 15.5, 3),
              "line": ["M10 17.5 V6 l10 -2 V15.5", "M10 9.5 l10 -2"]},
    "pause": {"tone": circle(12, 12, 9), "line": ["M10 9 v6", "M14 9 v6"]},
    "mic": {"tone": rr(8.5, 3, 7, 11, 3.5),
            "line": ["M5.5 11 a6.5 6.5 0 0 0 13 0", "M12 17.5 V21"]},
    "headphones": {"tone": rr(3, 13, 5, 8, 2) + " " + rr(16, 13, 5, 8, 2),
                   "line": ["M4 14 v-2 a8 8 0 0 1 16 0 v2"]},
    "volume": {"tone": "M4.5 9 h2.5 l4.2 -3.7 a1 1 0 0 1 1.8 0.75 v11.9 a1 1 0 0 1 -1.8 0.75 "
                       "L7 15 H4.5 a1.5 1.5 0 0 1 -1.5 -1.5 v-3 A1.5 1.5 0 0 1 4.5 9 Z",
               "line": ["M16 9.5 a3.5 3.5 0 0 1 0 5", "M18.8 6.8 a7.3 7.3 0 0 1 0 10.4"]},
    "edit": {"tone": rr(3, 5, 15, 16, 3.5), "line": ["M11.5 12.5 L19 5"], "line_width": 3},
    "link": {"tone": circle(12, 12, 9),
             "line": ["M10.8 12.6 a3 3 0 0 0 4.52 0.32 l1.8 -1.8 a3 3 0 0 0 -4.24 -4.24 l-1.03 1.03",
                      "M13.2 11.4 a3 3 0 0 0 -4.52 -0.32 l-1.8 1.8 a3 3 0 0 0 4.24 4.24 l1.03 -1.03"]},
    "share": {"tone": circle(17.5, 5.5, 3) + " " + circle(17.5, 18.5, 3),
              "fill": [circle(6, 12, 3)],
              "line": ["M8.6 10.5 l6.3 -3.5", "M8.6 13.5 l6.3 3.5"]},
    "tag": {"tone": "M3 5 a2 2 0 0 1 2 -2 h6.2 a2 2 0 0 1 1.4 0.6 l8.2 8.2 a2 2 0 0 1 0 2.8 "
                    "l-6.2 6.2 a2 2 0 0 1 -2.8 0 L3.6 12.6 A2 2 0 0 1 3 11.2 Z",
            "fill": [circle(7.5, 7.5, 1.7)]},
    "compass": {"tone": circle(12, 12, 9),
                "fill": ["M15.5 8.5 l-2 5 l-5 2 l2 -5 Z"], "fill_soft": 2},
    "sun": {"tone": circle(12, 12, 4.6), "line": rays()},
    "moon": {"tone": "M20 14.5 A8.5 8.5 0 1 1 9.5 4 a6.8 6.8 0 0 0 10.5 10.5 Z", "soft": 2,
             "fill": [circle(17.5, 5.5, 1.3), circle(20.2, 9.2, 0.8)]},
    "umbrella": {"tone": "M3 12 a9 9 0 0 1 18 0 Z", "soft": 2,
                 "line": ["M12 12.5 v5.5 a2 2 0 0 1 -4 0"]},
    "leaf": {"tone": "M5 19 C5 10 10 4.5 19.5 4.5 C19.5 14 14 19 5 19 Z", "soft": 2,
             "line": ["M4 20 L13 11"]},
    "key": {"tone": circle(8, 16, 5),
            "fill": [circle(7.4, 16.6, 1.5)],
            "line": ["M11.6 12.4 L20 4", "M17.2 6.8 l2 2", "M14.6 9.4 l1.6 1.6"]},
    "eye": {"tone": "M3.2 12 C5 7.6 8.3 5.2 12 5.2 s7 2.4 8.8 6.8 c-1.8 4.4 -5.1 6.8 -8.8 6.8 "
                    "S5 16.4 3.2 12 Z", "soft": 2,
            "fill": [circle(12, 12, 3.2)]},
    "credit-card": {"tone": rr(2.5, 5, 19, 14, 3),
                    "line": ["M3.5 9.5 h17", "M6.5 15 h3"]},
    "shopping-bag": {"tone": "M5.2 8 h13.6 a1 1 0 0 1 1 0.9 l0.8 8.8 a3 3 0 0 1 -3 3.3 "
                             "H6.4 a3 3 0 0 1 -3 -3.3 l0.8 -8.8 a1 1 0 0 1 1 -0.9 Z",
                     "line": ["M8.5 10.5 V7 a3.5 3.5 0 0 1 7 0 v3.5"]},
    "trophy": {"tone": "M7.5 3.5 h9 v6 a4.5 4.5 0 0 1 -9 0 Z", "soft": 2,
               "line": ["M6 5.5 H5 a1.5 1.5 0 0 0 -1.5 1.5 v0.5 a3 3 0 0 0 3 3", "M18 5.5 h1 a1.5 1.5 0 0 1 1.5 1.5 v0.5 a3 3 0 0 1 -3 3",
                        "M12 15.5 v3.5", "M8.5 20.5 h7"]},
    "wifi": {"tone": "M3.87 10.87 A11.5 11.5 0 0 1 20.13 10.87 L17.66 13.34 "
                     "A8 8 0 0 0 6.34 13.34 Z", "soft": 2,
             "fill": [circle(12, 19, 1.7)],
             "line": ["M8.89 15.89 A4.4 4.4 0 0 1 15.11 15.89"]},
    "battery": {"tone": rr(2.5, 7, 16, 10, 3),
                "fill": [rr(19.5, 10, 2, 4, 1), rr(5, 9.5, 6, 5, 1.5)]},
    "laptop": {"tone": rr(4.5, 4.5, 15, 11, 2.5), "line": ["M3 19 h18"]},
    "smartphone": {"tone": rr(6, 2.5, 12, 19, 3.5), "line": ["M10.5 18 h3"]},
    "monitor": {"tone": rr(2.5, 3.5, 19, 13, 3), "line": ["M12 17 v3.5", "M8 20.5 h8"]},
    "code": {"tone": rr(3, 4, 18, 16, 3.5),
             "line": ["M9.5 9.5 L7 12 l2.5 2.5", "M14.5 9.5 L17 12 l-2.5 2.5"]},
    "terminal": {"tone": rr(3, 4, 18, 16, 3.5),
                 "line": ["M7 9.5 l2.5 2.5 L7 14.5", "M12.5 14.5 h4.5"]},
    "database": {"tone": "M4.5 6 a7.5 3 0 0 1 15 0 v12 c0 1.7 -3.4 3 -7.5 3 "
                         "s-7.5 -1.3 -7.5 -3 Z",
                 "line": ["M5.5 6.9 c0 1.5 2.9 2.6 6.5 2.6 s6.5 -1.1 6.5 -2.6",
                          "M5.5 12.9 c0 1.5 2.9 2.6 6.5 2.6 s6.5 -1.1 6.5 -2.6"]},
    "package": {"tone": "M12 3 l7.8 4.3 v9.4 L12 21 l-7.8 -4.3 V7.3 Z", "soft": 2,
                "line": ["M4.8 7.6 L12 11.8 L19.2 7.6", "M12 11.8 V20.4"]},
    "truck": {"tone": rr(2.5, 5, 11.5, 11, 2.5) + " M16 9 h1.8 a1.5 1.5 0 0 1 1.15 0.55 "
                      "l1.8 2.2 a1.5 1.5 0 0 1 0.35 0.95 V14.5 a1.5 1.5 0 0 1 -1.5 1.5 H16 a1 1 0 0 1 -1 -1 V10 a1 1 0 0 1 1 -1 Z",
              "fill": [circle(7, 17.6, 2.2), circle(17.3, 17.6, 2.2)]},
})

# ---- arrows ----
ARROW = {"tone": "M13.5 6.5 L19.5 12 L13.5 17.5 Z", "soft": 2, "line": ["M4 12 H13"]}

ARROW_DIAG = {"tone": "M14 6 L20.6 12 L14 18 Z", "soft": 2, "line": ["M2.2 12 H13.5"]}

CIRCLE_ARROW = {"tone": circle(12, 12, 9), "line": ["M7.5 12 h9", "M12.5 8 L16.5 12 L12.5 16"]}

CIRCLE_CHEVRON = {"tone": circle(12, 12, 9), "line": ["M10.5 8 L14.5 12 L10.5 16"]}

SWAP = {"tone": "M15.5 4 L20.5 8 L15.5 12 Z M8.5 12 L3.5 16 L8.5 20 Z", "soft": 2,
        "line": ["M3.5 8 H15", "M20.5 16 H9"]}

UNDO = {"tone": "M3.5 9.5 L8.5 5 V14 Z", "soft": 2,
        "line": ["M8 9.5 h6.5 a5 5 0 0 1 0 10 H10"]}

DIRS = {"right": 0, "down": 90, "left": 180, "up": -90}

DIAG = {"up-right": -45, "down-right": 45, "down-left": 135, "up-left": -135}

for name, deg in DIRS.items():
    ICONS[f"arrow-{name}"] = {**ARROW, "rotate": deg}

for name, deg in DIAG.items():
    ICONS[f"arrow-{name}"] = {**ARROW_DIAG, "rotate": deg}

for name, deg in DIRS.items():
    ICONS[f"circle-arrow-{name}"] = {**CIRCLE_ARROW, "rotate": deg}

for name, deg in DIRS.items():
    ICONS[f"circle-chevron-{name}"] = {**CIRCLE_CHEVRON, "rotate": deg}
