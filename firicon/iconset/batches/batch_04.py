"""Icon drawings: users & social, finance & charts, interface essentials, weather."""
from .batch_01 import flake_ticks, gear
from ..registry import ICONS
from ..shapes import circle, rr


# ---- users & social ----
ICONS.update({
    "users": {"tone": "M2 19 a4.5 4.5 0 0 1 4.5 -4.5 h2.5 a4.5 4.5 0 0 1 4.5 4.5 a1.5 1.5 0 0 1 -1.5 1.5 h-8.5 a1.5 1.5 0 0 1 -1.5 -1.5 Z "
                      + circle(18, 8.5, 3) +
                      " M16 14.5 h1 a4 4 0 0 1 4 4 v0.5 a1.5 1.5 0 0 1 -1.5 1.5 h-3.5 a1 1 0 0 1 -1 -1 v-4 a1 1 0 0 1 1 -1 Z",
              "fill": [circle(7.75, 8, 3.7)]},
    "user-plus": {"tone": "M2.5 19.5 a5 5 0 0 1 5 -5 h4 a5 5 0 0 1 5 5 a1.5 1.5 0 0 1 -1.5 1.5 h-11 a1.5 1.5 0 0 1 -1.5 -1.5 Z",
                  "fill": [circle(9.5, 8, 4)], "line": ["M18.5 6.5 v5", "M16 9 h5"]},
    "user-check": {"tone": "M2.5 19.5 a5 5 0 0 1 5 -5 h4 a5 5 0 0 1 5 5 a1.5 1.5 0 0 1 -1.5 1.5 h-11 a1.5 1.5 0 0 1 -1.5 -1.5 Z",
                   "fill": [circle(9.5, 8, 4)], "line": ["M15.5 9 l2 2 l3.5 -3.5"]},
    "thumbs-up": {"tone": "M9 10 l3.4 -5.8 a1.6 1.6 0 0 1 3 0.8 V9 h3.6 a2 2 0 0 1 2 2.4 l-1.3 6.5 "
                          "A2.5 2.5 0 0 1 17.2 20 H9 Z", "soft": 2,
                  "fill": [rr(3, 10, 4.5, 10, 1.6)]},
    "comment": {"tone": "M12 3.5 a8.5 8.5 0 0 1 0 17 c-1.5 0 -2.9 -0.4 -4.1 -1 L4 20.5 l1 -3.8 A8.5 8.5 0 0 1 12 3.5 Z",
                "soft": 2, "line": ["M8.5 10.5 h7", "M8.5 14 h4.5"]},
    "at-sign": {"tone": circle(12, 12, 3.6), "tone_line": ["M20 12 a8 8 0 1 0 -3.2 6.4"],
                "line": [circle(12, 12, 3.6), "M15.6 9 v4.2 a2.2 2.2 0 0 0 4.4 0 V12"]},
    "smile": {"tone": circle(12, 12, 9), "fill": [circle(9, 10, 1.3), circle(15, 10, 1.3)],
              "line": ["M8.5 14 a4 4 0 0 0 7 0"]},
    "verified": {"tone": gear(ro=8.6, ri=7.2, teeth=10), "soft": 2, "line": ["M8.8 12 l2.2 2.2 l4.2 -4.4"]},
    "user-circle": {"tone": circle(12, 12, 9), "fill": [circle(12, 9.5, 3.2)],
                    "line": ["M7 17.6 a6 4.6 0 0 1 10 0"]},
    "id-card": {"tone": rr(2.5, 5, 19, 14, 3), "fill": [circle(8, 10.5, 2.2)],
                "line": ["M5.3 15.5 a2.9 2.6 0 0 1 5.4 0", "M13.5 10 h5", "M13.5 14 h3.5"]},
})

# ---- finance & charts ----
ICONS.update({
    "dollar": {"tone": circle(12, 12, 9),
               "line": ["M14.6 9.3 A2.6 2 0 0 0 12 7.8 h-0.6 a2 2 0 0 0 0 4 h1.2 a2 2 0 0 1 0 4 H12 a2.6 2 0 0 1 -2.6 -1.5",
                        "M12 6 v1.8", "M12 15.8 V18"]},
    "euro": {"tone": circle(12, 12, 9),
             "line": ["M15.3 8.4 a4.6 4.6 0 1 0 0 7.2", "M7.6 10.8 h5", "M7.6 13.2 h5"]},
    "receipt": {"tone": "M5 5 a2 2 0 0 1 2 -2 h10 a2 2 0 0 1 2 2 v15.2 a0.5 0.5 0 0 1 -0.8 0.4 l-1.7 -1.2 "
                        "l-1.7 1.2 a0.5 0.5 0 0 1 -0.6 0 L12 19.4 l-1.7 1.2 a0.5 0.5 0 0 1 -0.6 0 L8 19.4 "
                        "l-1.7 1.2 a0.5 0.5 0 0 1 -0.8 -0.4 Z", "soft": 2,
                "line": ["M8.5 8 h7", "M8.5 11.5 h7", "M8.5 15 h4"]},
    "bank": {"tone": "M3.5 8.5 L12 3.5 l8.5 5 v1 H3.5 Z " + rr(3, 18, 18, 3, 1.2), "soft": 2,
             "line": ["M6.5 12.5 v3", "M10.5 12.5 v3", "M13.5 12.5 v3", "M17.5 12.5 v3"]},
    "pie-chart": {"tone": "M11 5 A8 8 0 1 0 19 13 H11 Z", "soft": 2,
                  "fill": ["M13.5 3 A7.5 7.5 0 0 1 21 10.5 H13.5 Z"], "fill_soft": 2},
    "bar-chart": {"tone": rr(3.5, 11, 4.5, 9.5, 1.6) + " " + rr(9.75, 6.5, 4.5, 14, 1.6),
                  "fill": [rr(16, 3.5, 4.5, 17, 1.6)]},
    "coins": {"tone": circle(9.5, 9.5, 6.5), "line": [circle(9.5, 9.5, 3)],
              "fill": ["M17.47 10.09 A5.5 5.5 0 1 1 10.09 17.47 A8 8 0 0 0 17.47 10.09 Z"], "fill_soft": 1},
    "percent": {"tone": circle(12, 12, 9), "fill": [circle(9, 9, 1.6), circle(15, 15, 1.6)],
                "line": ["M15.5 8.5 l-7 7"]},
    "calculator": {"tone": rr(5, 2.5, 14, 19, 3.5), "fill": [rr(8, 5.5, 8, 4, 1.2)] +
                   [circle(x, y, 1.1) for y in (13.5, 17) for x in (9, 12, 15)]},
    "safe": {"tone": rr(3, 3.5, 18, 17, 3.5),
             "line": [circle(12.5, 12, 3.6), "M6.5 8 v2", "M6.5 14 v2"],
             "fill": [circle(12.5, 12, 1.2)]},
})

# ---- interface essentials ----
SMALL_CLOUD = "M8 14.5 a3.3 3.3 0 0 1 -0.4 -6.57 A4.3 4.3 0 0 1 16.2 6.9 A4 4 0 0 1 16 14.5 Z"

EYE = "M3.2 12 C5 7.6 8.3 5.2 12 5.2 s7 2.4 8.8 6.8 c-1.8 4.4 -5.1 6.8 -8.8 6.8 S5 16.4 3.2 12 Z"

BELL_BODY = "M6.5 10 a5.5 5.5 0 0 1 11 0 v3.6 l1.8 2.4 H4.7 l1.8 -2.4 Z"

ICONS.update({
    "plus-circle": {"tone": circle(12, 12, 9), "line": ["M12 8 v8", "M8 12 h8"]},
    "minus-circle": {"tone": circle(12, 12, 9), "line": ["M8 12 h8"]},
    "x-circle": {"tone": circle(12, 12, 9), "line": ["M9.2 9.2 l5.6 5.6", "M14.8 9.2 l-5.6 5.6"]},
    "check-circle": {"tone": circle(12, 12, 9), "line": ["M8.5 12.2 l2.4 2.4 l4.6 -4.8"]},
    "info": {"tone": circle(12, 12, 9), "fill": [circle(12, 8, 1.3)], "line": ["M12 11.5 v5"]},
    "alert-circle": {"tone": circle(12, 12, 9), "fill": [circle(12, 16, 1.3)], "line": ["M12 7.5 v5"]},
    "help-circle": {"tone": circle(12, 12, 9), "fill": [circle(12, 16.6, 1.25)],
                    "line": ["M9.6 9.6 a2.5 2.5 0 1 1 3.4 2.3 c-0.6 0.3 -1 0.8 -1 1.5 v0.3"]},
    "alert-triangle": {"tone": "M10.3 4.4 a2 2 0 0 1 3.4 0 l6.8 11.9 a2 2 0 0 1 -1.7 3 H5.2 a2 2 0 0 1 -1.7 -3 Z",
                       "soft": 2, "fill": [circle(12, 16.2, 1.25)], "line": ["M12 9.3 v3.9"]},
    "menu": {"tone": rr(3, 3, 18, 18), "line": ["M7.5 8.5 h9", "M7.5 12 h9", "M7.5 15.5 h9"]},
    "more": {"tone": circle(12, 12, 9), "fill": [circle(7.8, 12, 1.3), circle(12, 12, 1.3), circle(16.2, 12, 1.3)]},
    "grid": {"tone": rr(3, 3, 8, 8) + " " + rr(13, 13, 8, 8), "fill": [rr(13, 3, 8, 8), rr(3, 13, 8, 8)]},
    "list": {"tone": rr(3, 4, 18, 16), "fill": [circle(7.5, 9, 1.15), circle(7.5, 12, 1.15), circle(7.5, 15, 1.15)],
             "line": ["M11 9 h6", "M11 12 h6", "M11 15 h6"]},
    "filter": {"tone": "M4.6 4 h14.8 a1 1 0 0 1 0.8 1.6 L14 13.6 V19 l-4 2 V13.6 L3.8 5.6 A1 1 0 0 1 4.6 4 Z",
               "soft": 2, "line": ["M8 7.6 h8"]},
    "toggle": {"tone": rr(2.5, 6.5, 19, 11, 5.5), "fill": [circle(16, 12, 3.5)]},
    "eye-off": {"tone": EYE, "soft": 2, "fill": [circle(12, 12, 3.2)], "line": ["M4.5 4.5 L19.5 19.5"]},
    "unlock": {"tone": rr(4, 10, 16, 11), "fill": [circle(12, 14.6, 1.6)],
               "line": ["M8 10 V7.5 a4 4 0 0 1 7.6 -1.7", "M12 15 v2.5"]},
    "bell-off": {"tone": BELL_BODY, "soft": 2, "fill": ["M9.5 18.8 a2.5 2.5 0 0 0 5 0 Z"],
                 "line": ["M4.5 4.5 L19.5 19.5"]},
    "power": {"tone": circle(12, 12, 9), "line": ["M12 6.5 v5", "M8.4 8.7 a5 5 0 1 0 7.2 0"]},
    "plus-square": {"tone": rr(3, 3, 18, 18), "line": ["M12 8 v8", "M8 12 h8"]},
    "layers": {"tone": "M12 3.6 l8.4 4.3 l-8.4 4.3 l-8.4 -4.3 Z", "soft": 2,
               "line": ["M3.6 12.2 l8.4 4.3 l8.4 -4.3", "M3.6 16.2 l8.4 4.3 l8.4 -4.3"]},
})

# ---- weather ----
ICONS.update({
    "cloud-rain": {"tone": SMALL_CLOUD, "soft": 2, "line": ["M8.5 17.6 l-1 2.6", "M12.5 17.6 l-1 2.6", "M16.5 17.6 l-1 2.6"]},
    "cloud-lightning": {"tone": SMALL_CLOUD, "soft": 2, "line": ["M12.8 14.8 l-2.2 3.1 h3 l-2 3"]},
    "snowflake": {"tone_line": flake_ticks(),
                  "line": ["M12 3 v18", "M4.2 7.5 l15.6 9", "M4.2 16.5 l15.6 -9"]},
    "thermometer": {"tone": "M9.6 5 a2.4 2.4 0 0 1 4.8 0 v7.4 a4.2 4.2 0 1 1 -4.8 0 Z", "soft": 2,
                    "fill": [circle(12, 15.85, 2)], "line": ["M12 8 v7"]},
    "wind": {"tone_line": ["M3.5 12 h16"],
             "line": ["M3.5 8.5 h9.5 a2.5 2.5 0 1 0 -2.5 -2.5", "M3.5 15.5 h12.5 a2.5 2.5 0 1 1 -2.5 2.5"]},
    "flame": {"tone": "M12 21 a7 7 0 0 1 -7 -7 c0 -4 3 -6.5 4.5 -10.5 c1.8 2 2.6 3.4 2.9 5.4 c1 -0.8 1.6 -1.9 1.8 -3.3 "
                      "C17.5 8 19 11 19 14 a7 7 0 0 1 -7 7 Z", "soft": 2,
              "fill": ["M12 21 a3 3 0 0 1 -3 -3 c0 -1.8 1.4 -2.8 3 -4.8 c1.6 2 3 3 3 4.8 a3 3 0 0 1 -3 3 Z"]},
})
