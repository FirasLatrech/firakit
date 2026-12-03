"""Icon drawings: devices, finance."""
from .batch_04 import BELL_BODY
from .batch_07 import BOOKMARK_BODY, LENS, PIN_HEAD
from ..registry import ICONS
from ..shapes import circle, rr


ICONS.update({
    "sidebar": {"tone": rr(3, 4, 18, 16), "fill": ["M6 4 h3 V20 H6 a3 3 0 0 1 -3 -3 V7 a3 3 0 0 1 3 -3 Z"]},
    "panel-right": {"tone": rr(3, 4, 18, 16), "fill": ["M15 4 h3 a3 3 0 0 1 3 3 v10 a3 3 0 0 1 -3 3 h-3 Z"]},
    "panel-bottom": {"tone": rr(3, 4, 18, 16), "fill": ["M3 14.5 h18 V17 a3 3 0 0 1 -3 3 H6 a3 3 0 0 1 -3 -3 Z"]},
    "window": {"tone": rr(3, 4, 18, 16), "fill": [circle(6.4, 6.6, 0.9), circle(9, 6.6, 0.9)], "line": ["M4 9.2 h16"]},
    "layout-dashboard": {"tone": rr(3, 3, 8, 10) + " " + rr(13, 11, 8, 10), "fill": [rr(13, 3, 8, 6), rr(3, 15, 8, 6)]},
    "columns": {"tone": rr(3, 4, 18, 16), "line": ["M12 5 v14"]},
    "rows": {"tone": rr(3, 4, 18, 16), "line": ["M4 12 h16"]},
    "pin": {"tone": PIN_HEAD, "soft": 2, "line": ["M12 15.5 v5.5"]},
    "pin-off": {"tone": PIN_HEAD, "soft": 2, "line": ["M12 15.5 v5.5", "M4.5 4.5 L19.5 19.5"]},
    "zoom-in": {"tone": LENS, "line": ["M16.9 16.9 L20.5 20.5", "M10.5 7.5 v6", "M7.5 10.5 h6"]},
    "zoom-out": {"tone": LENS, "line": ["M16.9 16.9 L20.5 20.5", "M7.5 10.5 h6"]},
    "search-x": {"tone": LENS, "line": ["M16.9 16.9 L20.5 20.5", "M8.4 8.4 l4.2 4.2", "M12.6 8.4 l-4.2 4.2"]},
    "sort-asc": {"tone_line": ["M4 6 h3", "M4 12 h5", "M4 18 h7"], "line": ["M17 20 V4", "M13.5 7.5 L17 4 l3.5 3.5"]},
    "sort-desc": {"tone_line": ["M4 6 h7", "M4 12 h5", "M4 18 h3"], "line": ["M17 4 v16", "M13.5 16.5 L17 20 l3.5 -3.5"]},
    "grip": {"tone": rr(6, 3, 12, 18),
             "fill": [circle(x, y, 1.35) for y in (7, 12, 17) for x in (9.6, 14.4)]},
    "toggle-off": {"tone": rr(2.5, 6.5, 19, 11, 5.5), "fill": [circle(8, 12, 3.5)]},
    "maximize-2": {"tone": rr(8, 8, 8, 8), "line": ["M14 4 h6 v6", "M20 4 l-5 5", "M10 20 H4 v-6", "M4 20 l5 -5"]},
    "minimize-2": {"tone": rr(8, 8, 8, 8), "line": ["M3.5 9.5 h6 v-6", "M9.5 9.5 l-5.5 -5.5", "M20.5 14.5 h-6 v6", "M14.5 14.5 l5.5 5.5"]},
    "pipette": {"tone": "M15.6 3.8 a2.7 2.7 0 0 1 3.8 3.8 l-2.4 2.4 l1 1 a1 1 0 0 1 0 1.4 l-0.6 0.6 a1 1 0 0 1 -1.4 0 "
                        "L10.7 7.7 a1 1 0 0 1 0 -1.4 l0.6 -0.6 a1 1 0 0 1 1.4 0 l1 1 Z", "soft": 2,
                "line": ["M11.6 9.6 L5 16.2 v2.8 h2.8 l6.6 -6.6"]},
    "crop": {"tone": rr(7.5, 7.5, 9, 9), "line": ["M6.5 3 v13.5 a1 1 0 0 0 1 1 H21", "M3 6.5 h13.5 a1 1 0 0 1 1 1 V21"]},
    "scissors": {"tone": circle(6.5, 17.5, 3) + " " + circle(17.5, 17.5, 3),
                 "line": [circle(6.5, 17.5, 3), circle(17.5, 17.5, 3), "M8.7 15.3 L19 5", "M15.3 15.3 L5 5"]},
    "magic-wand": {"tone": "M8 3.5 l0.7 1.6 l1.6 0.7 l-1.6 0.7 L8 8.1 l-0.7 -1.6 l-1.6 -0.7 l1.6 -0.7 Z", "soft": 2,
                   "fill": ["M17 3 l0.9 2.1 L20 6 l-2.1 0.9 L17 9 l-0.9 -2.1 L14 6 l2.1 -0.9 Z"], "fill_soft": 2,
                   "line": ["M4 20 L14.5 9.5"]},
    "cursor": {"tone": "M5.5 3.5 L18.5 10.5 L12.6 12.6 L10.5 18.5 Z", "soft": 2, "line": ["M13 13 L19.5 19.5"]},
    "loader": {"tone_line": [circle(12, 12, 7.5)], "line": ["M12 4.5 a7.5 7.5 0 0 1 7.5 7.5"]},
    "check-square": {"tone": rr(3, 3, 18, 18), "line": ["M8.5 12.2 l2.4 2.4 l4.6 -4.8"]},
    "x-square": {"tone": rr(3, 3, 18, 18), "line": ["M9.2 9.2 l5.6 5.6", "M14.8 9.2 l-5.6 5.6"]},
    "minus-square": {"tone": rr(3, 3, 18, 18), "line": ["M8 12 h8"]},
    "circle-dot": {"tone": circle(12, 12, 9), "fill": [circle(12, 12, 4)]},
    "bookmark-plus": {"tone": BOOKMARK_BODY, "soft": 2, "line": ["M12 6.5 v5", "M9.5 9 h5"]},
    "bell-ring": {"tone": BELL_BODY, "soft": 2, "fill": ["M9.5 18.8 a2.5 2.5 0 0 0 5 0 Z"],
                  "line": ["M3.4 6.6 a8.5 8.5 0 0 1 2.4 -3.2", "M20.6 6.6 a8.5 8.5 0 0 0 -2.4 -3.2"]},
    "bell-plus": {"tone": BELL_BODY, "soft": 2, "fill": ["M9.5 18.8 a2.5 2.5 0 0 0 5 0 Z"],
                  "line": ["M12 8 v4.5", "M9.75 10.25 h4.5"]},
    "bell-dot": {"tone": BELL_BODY, "soft": 2, "fill": ["M9.5 18.8 a2.5 2.5 0 0 0 5 0 Z", circle(18, 5.5, 2.4)]},
    "ban": {"tone": circle(12, 12, 9), "line": ["M6.3 17.7 L17.7 6.3"]},
    "share-2": {"tone": rr(4.5, 9, 15, 12), "line": ["M12 14 V3.5", "M8.5 7 L12 3.5 L15.5 7"]},
    "contrast": {"tone": circle(12, 12, 9), "fill": ["M12 3 a9 9 0 0 1 0 18 Z"]},
    "palette": {"tone": "M12 3 a9 9 0 0 0 0 18 c1.4 0 2 -0.9 2 -1.9 c0 -1.4 -1.4 -1.7 -1.4 -3 c0 -1.1 0.9 -2 2 -2 H17 "
                        "a4 4 0 0 0 4 -4 C21 6.4 17 3 12 3 Z", "soft": 2,
                "fill": [circle(7.4, 11.4, 1.3), circle(9.4, 7.4, 1.3), circle(14.4, 7.2, 1.3)]},
    "brush": {"tone": "M20.5 3.5 c-3 1 -7.5 5 -9.5 8 l1.5 1.5 c3 -2 7 -6.5 8 -9.5 Z", "soft": 2,
              "fill": ["M9.6 13.2 a2.6 2.6 0 0 0 -3.6 0 c-1 1 -1 3 -2.5 4 c2 1.5 5.3 0.9 6.6 -0.4 a2.6 2.6 0 0 0 0 -3.6 Z"]},
    "shapes": {"tone": circle(8.5, 8.5, 5.5), "fill": [rr(11.5, 11.5, 9.5, 9.5)]},
    "picture-in-picture": {"tone": rr(3, 4, 18, 16), "fill": [rr(11.5, 11.5, 7, 6)]},
    "badge": {"tone": rr(3, 6, 15, 15), "fill": [circle(18, 6, 3)]},
})

# ---- devices (batch 5) ----
ICONS.update({
    "tv": {"tone": rr(2.5, 6.5, 19, 11.5), "line": ["M8.5 3.4 l3.5 2.6 l3.5 -2.6", "M8 20.5 h8"]},
    "speaker": {"tone": rr(5, 2.5, 14, 19), "fill": [circle(12, 15, 3), circle(12, 7.4, 1.3)]},
    "router": {"tone": rr(3, 12, 18, 8), "fill": [circle(7, 16, 1.1), circle(10.2, 16, 1.1)],
               "line": ["M7 12 V5.5", "M17 12 V5.5", "M14 16 h3"]},
    "usb": {"tone": rr(6.5, 9, 11, 12), "fill": [circle(10.5, 6, 0.9), circle(13.5, 6, 0.9)],
            "line": ["M8.5 9 V4 a1 1 0 0 1 1 -1 h5 a1 1 0 0 1 1 1 V9"]},
    "plug": {"tone": "M8 9 h8 a1 1 0 0 1 1 1 v2 a5 5 0 0 1 -10 0 v-2 a1 1 0 0 1 1 -1 Z", "line": ["M9.5 9 V4", "M14.5 9 V4", "M12 17 v4"]},
    "outlet": {"tone": rr(3, 3, 18, 18), "fill": [circle(12, 15.4, 1.3)], "line": ["M9.5 8.6 v3", "M14.5 8.6 v3"]},
    "battery-charging": {"tone": rr(2.5, 7, 16, 10), "fill": [rr(19.5, 10, 2, 4, 1)], "line": ["M11.2 9.2 l-2 2.8 h3 l-2 2.8"]},
    "battery-low": {"tone": rr(2.5, 7, 16, 10), "fill": [rr(19.5, 10, 2, 4, 1), rr(5, 9.5, 3, 5, 1.5)]},
    "bluetooth": {"tone": circle(12, 12, 9), "line": ["M8.4 8.6 l7.2 6.4 l-3.6 3.2 V5.8 l3.6 3.2 l-7.2 6.4"]},
    "projector": {"tone": rr(2.5, 8, 19, 9), "fill": [circle(8.5, 12.5, 1.1)],
                  "line": [circle(8.5, 12.5, 2.9), "M15 11 h3.5", "M15 14 h3.5", "M6.5 17 v2", "M17.5 17 v2"]},
    "webcam": {"tone": circle(12, 10, 7), "fill": [circle(12, 10, 2.6)], "line": ["M12 17 v3.5", "M8 20.5 h8"]},
    "headset": {"tone": rr(3, 12, 5, 7, 2) + " " + rr(16, 12, 5, 7, 2),
                "line": ["M4 13 v-1 a8 8 0 0 1 16 0 v1", "M18.5 19 a3.5 3.5 0 0 1 -3.5 2 h-2"]},
    "phone-vibrate": {"tone": rr(7, 3, 10, 18), "line": ["M11 17.5 h2", "M3.5 9 v6", "M20.5 9 v6"]},
    "sd-card": {"tone": "M9 3 h8 a2 2 0 0 1 2 2 v14 a2 2 0 0 1 -2 2 H7 a2 2 0 0 1 -2 -2 V7 Z", "soft": 2,
                "line": ["M10 5.6 v3", "M13 5.6 v3", "M16 5.6 v3"]},
    "memory": {"tone": rr(2.5, 6, 19, 10),
               "fill": [rr(5.25, 8.5, 3.5, 5, 1.5), rr(10.25, 8.5, 3.5, 5, 1.5), rr(15.25, 8.5, 3.5, 5, 1.5)],
               "line": ["M6 16 v3", "M10 16 v3", "M14 16 v3", "M18 16 v3"]},
    "joystick": {"tone": rr(4, 15, 16, 6), "fill": [circle(12, 6, 3), circle(16.6, 18, 1.1)], "line": ["M12 9 v6"]},
    "lamp": {"tone": "M8 3 h8 l3 8 H5 Z", "soft": 2, "line": ["M12 11 v8.5", "M8 20.5 h8"]},
    "power-bank": {"tone": rr(6, 3, 12, 18), "fill": [rr(9, 6, 6, 3)], "line": ["M12.6 11.6 l-2 3 h3 l-2 3"]},
    "remote": {"tone": rr(7.5, 2.5, 9, 19), "fill": [circle(12, 7, 1.8), circle(10.4, 12.2, 0.9), circle(13.6, 12.2, 0.9),
                                                       circle(10.4, 14.8, 0.9), circle(13.6, 14.8, 0.9)],
               "line": ["M10.2 18.4 h3.6"]},
    "cctv": {"tone": rr(3.5, 5.5, 14, 7, 3.5), "fill": [circle(13.5, 9, 2)],
             "line": ["M8 12.5 v3 a2 2 0 0 0 2 2 h9.5", "M20 14 v7"]},
})

# ---- finance (batch 5) ----
RECEIPT = ("M5 5 a2 2 0 0 1 2 -2 h10 a2 2 0 0 1 2 2 v15.2 a0.5 0.5 0 0 1 -0.8 0.4 l-1.7 -1.2 l-1.7 1.2 a0.5 0.5 0 0 1 -0.6 0 "
           "L12 19.4 l-1.7 1.2 a0.5 0.5 0 0 1 -0.6 0 L8 19.4 l-1.7 1.2 a0.5 0.5 0 0 1 -0.8 -0.4 Z")

WALLET = rr(3, 6.5, 18, 14) + " M6 4.9 a1.9 1.9 0 0 1 1.9 -1.9 h8.2 a1.9 1.9 0 0 1 1.9 1.9 a0.6 0.6 0 0 1 -0.6 0.6 H6.6 a0.6 0.6 0 0 1 -0.6 -0.6 Z"

DOLLAR_S = "M14.6 9.3 A2.6 2 0 0 0 12 7.8 h-0.6 a2 2 0 0 0 0 4 h1.2 a2 2 0 0 1 0 4 H12 a2.6 2 0 0 1 -2.6 -1.5"
