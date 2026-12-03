"""Icon drawings: files, interface."""
from .batch_03 import FOLDER, PAGE
from .batch_06 import CAMERA, SLASH, SPEAKER
from ..registry import ICONS
from ..shapes import circle, rr


ICONS.update({
    "stop": {"tone": circle(12, 12, 9), "fill": [rr(9, 9, 6, 6)]},
    "skip-forward": {"tone": "M5 5.5 v13 l10 -6.5 Z", "soft": 2, "line": ["M19 6 v12"]},
    "skip-back": {"tone": "M19 5.5 v13 l-10 -6.5 Z", "soft": 2, "line": ["M5 6 v12"]},
    "fast-forward": {"tone": "M3.5 6.8 v10.4 l7.8 -5.2 Z", "soft": 2,
                     "fill": ["M12.2 6.8 v10.4 l7.8 -5.2 Z"], "fill_soft": 2},
    "rewind": {"tone": "M20.5 6.8 v10.4 l-7.8 -5.2 Z", "soft": 2,
               "fill": ["M11.8 6.8 v10.4 l-7.8 -5.2 Z"], "fill_soft": 2},
    "film": {"tone": rr(3, 4, 18, 16),
             "line": ["M7.5 5 v14", "M16.5 5 v14", "M4 9 h3.5", "M4 15 h3.5", "M16.5 9 h3.5", "M16.5 15 h3.5"]},
    "clapperboard": {"tone": rr(3, 10, 18, 10.5),
                     "fill": ["M3.6 6.9 l14.6 -3.3 a1.5 1.5 0 0 1 1.8 1.1 l0.4 1.9 L4.2 10.3 Z"], "fill_soft": 2,
                     "line": ["M8 14 h8"]},
    "radio": {"tone": rr(3, 8, 18, 12), "fill": [circle(15.5, 14, 2.4)],
              "line": ["M7 8 l9 -4.5", "M6.5 12.5 h4", "M6.5 15.5 h4"]},
    "podcast": {"tone": circle(12, 11, 8.5), "fill": [circle(12, 10.5, 2), rr(10.5, 14, 3, 5, 1.5)],
                "line": ["M8.2 14 a5 5 0 1 1 7.6 0"]},
    "disc": {"tone": circle(12, 12, 9), "line": [circle(12, 12, 3), "M7.2 9.2 a5.5 5.5 0 0 1 2.2 -2.2"]},
    "mic-off": {"tone": rr(8.5, 3, 7, 11, 3.5), "line": ["M5.5 11 a6.5 6.5 0 0 0 13 0", "M12 17.5 V21", SLASH]},
    "volume-x": {"tone": SPEAKER, "line": ["M16 9.5 l4.5 5", "M20.5 9.5 l-4.5 5"]},
    "volume-low": {"tone": SPEAKER, "line": ["M16 9.5 a3.5 3.5 0 0 1 0 5"]},
    "camera-off": {"tone": CAMERA, "line": [circle(12, 13.5, 3), "M4.5 4.5 L18.7 18.7"]},
    "video-off": {"tone": rr(2.5, 6, 13, 12),
                  "fill": ["M17.5 10.2 l3 -2 a0.6 0.6 0 0 1 1 0.5 v6.6 a0.6 0.6 0 0 1 -1 0.5 l-3 -2 Z"], "line": [SLASH]},
    "image-plus": {"tone": rr(3, 6.5, 14, 14), "fill": [circle(7.4, 11, 1.5)],
                   "line": ["M5.5 18 l3.4 -3.4 l2 2 l2.4 -2.4 l1.8 1.8", "M19 3 v5", "M16.5 5.5 h5"]},
    "images": {"tone": rr(7, 3, 14, 12), "line": [rr(3, 8, 13, 13), "M5.5 18 l3 -3 l2 2 l2 -2 l1.2 1.2"]},
    "playlist": {"tone_line": ["M4 6 h11", "M4 11 h11", "M4 16 h6"], "fill": [circle(15.8, 17.4, 2.4)],
                 "line": ["M18.2 17.4 V9.4 l2.6 -0.9"]},
    "cast": {"tone": rr(3, 4, 18, 14), "fill": [circle(5.1, 19.4, 1.3)],
             "line": ["M4 15.5 a5 5 0 0 1 5 5", "M4 11.5 a9 9 0 0 1 9 9"]},
    "equalizer": {"tone_line": ["M6 4 v16", "M12 4 v16", "M18 4 v16"],
                  "fill": [rr(3.5, 13, 5, 3.2, 1.6), rr(9.5, 7, 5, 3.2, 1.6), rr(15.5, 11, 5, 3.2, 1.6)]},
})

# ---- files (batch 3) ----
ICONS.update({
    "file-text": {"tone": PAGE, "line": ["M8.5 11.5 h3", "M8.5 14.6 h7", "M8.5 17.6 h7"]},
    "file-image": {"tone": PAGE, "fill": [circle(9.6, 12.4, 1.4)], "line": ["M8 18.2 l2.6 -2.6 l1.6 1.6 l2 -2 l2 2"]},
    "file-video": {"tone": PAGE, "fill": ["M10.4 11.8 v5.2 l4 -2.6 Z"], "fill_soft": 2},
    "file-audio": {"tone": PAGE, "fill": [circle(10.2, 17, 1.8)], "line": ["M12 17 V11.6 l2.8 -0.8 v1.8"]},
    "file-zip": {"tone": PAGE, "fill": [rr(8.6, 13.5, 3, 4.5, 1.5)], "line": ["M9.4 4.5 h1.6", "M9.4 7.5 h1.6", "M9.4 10.5 h1.6"]},
    "file-chart": {"tone": PAGE, "line": ["M9 17.8 v-2", "M12 17.8 v-5", "M15 17.8 v-3"]},
    "file-x": {"tone": PAGE, "line": ["M10 12.5 l4 4", "M14 12.5 l-4 4"]},
    "file-minus": {"tone": PAGE, "line": ["M9.5 14.5 h5"]},
    "file-search": {"tone": PAGE, "line": [circle(11, 14, 2.4), "M12.8 15.8 l2 2"]},
    "file-lock": {"tone": PAGE, "fill": [rr(9, 13.6, 6, 4.8)], "line": ["M10.3 13.6 v-1 a1.7 1.7 0 0 1 3.4 0 v1"]},
    "file-download": {"tone": PAGE, "line": ["M12 11 v6", "M9.5 14.5 l2.5 2.5 l2.5 -2.5"]},
    "file-upload": {"tone": PAGE, "line": ["M12 17.2 v-6", "M9.5 13.7 l2.5 -2.5 l2.5 2.5"]},
    "files": {"tone": rr(8, 7, 12, 14), "line": ["M16 4.6 V4.5 a1.5 1.5 0 0 0 -1.5 -1.5 H6 a2 2 0 0 0 -2 2 v10.5 a1.5 1.5 0 0 0 1.5 1.5 h0.2",
                                                   "M11 12 h6", "M11 15.5 h4"]},
    "folder-open": {"tone": FOLDER, "line": ["M4.6 18.4 l2.4 -5.6 h12.6 l-2.4 5.6 Z"]},
    "folder-lock": {"tone": FOLDER, "fill": [rr(9.5, 12.8, 5, 4.4)], "line": ["M10.5 12.8 v-0.8 a1.5 1.5 0 0 1 3 0 v0.8"]},
    "folder-minus": {"tone": FOLDER, "line": ["M9.5 13 h5"]},
    "folder-search": {"tone": FOLDER, "line": [circle(11.4, 12.6, 2.3), "M13.1 14.3 l2 2"]},
    "save": {"tone": "M6.5 3.5 h9.7 a2 2 0 0 1 1.4 0.6 l2.3 2.3 a2 2 0 0 1 0.6 1.4 V17.5 a3 3 0 0 1 -3 3 h-11 "
                     "a3 3 0 0 1 -3 -3 v-11 a3 3 0 0 1 3 -3 Z",
             "fill": ["M7 20.5 V15.5 a1.5 1.5 0 0 1 1.5 -1.5 h7 a1.5 1.5 0 0 1 1.5 1.5 v5 Z"], "line": ["M8 4.5 V7 h6.5 V4.5"]},
    "clipboard-check": {"tone": rr(5, 4.5, 14, 16.5), "fill": [rr(8.5, 2.5, 7, 4, 1.6)], "line": ["M9 13.5 l2 2 l4 -4"]},
    "clipboard-list": {"tone": rr(5, 4.5, 14, 16.5), "fill": [rr(8.5, 2.5, 7, 4, 1.6), circle(8.6, 11.5, 1), circle(8.6, 15.5, 1)],
                       "line": ["M11 11.5 h4.5", "M11 15.5 h4.5"]},
})

# ---- interface (batch 4) ----
BOOKMARK_BODY = "M6 5 a2 2 0 0 1 2 -2 h8 a2 2 0 0 1 2 2 v14.6 a0.8 0.8 0 0 1 -1.3 0.6 L12 16.5 l-4.7 3.7 A0.8 0.8 0 0 1 6 19.6 Z"

PIN_HEAD = ("M9 3.5 h6 a1 1 0 0 1 0.9 1.4 L14.5 8 v3 l2.6 2.4 a1 1 0 0 1 -0.7 1.7 H7.6 a1 1 0 0 1 -0.7 -1.7 "
            "L9.5 11 V8 L8.1 4.9 A1 1 0 0 1 9 3.5 Z")

LENS = circle(10.5, 10.5, 7.5)
