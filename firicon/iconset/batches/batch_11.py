"""Icon drawings: editor, arrows, interface basics, media."""
from .batch_02 import DIRS
from .batch_03 import CORNER, MIRROR
from .batch_07 import BOOKMARK_BODY, LENS
from .batch_10 import CAL, RINGS
from ..registry import ICONS
from ..shapes import circle, rr


ICONS.update({
    "calendar-plus": {"tone": CAL, "line": RINGS + ["M12 11 v5", "M9.5 13.5 h5"]},
    "calendar-x": {"tone": CAL, "line": RINGS + ["M10 11.5 l4 4", "M14 11.5 l-4 4"]},
    "calendar-minus": {"tone": CAL, "line": RINGS + ["M9.5 13.5 h5"]},
    "calendar-days": {"tone": CAL, "line": RINGS,
                      "fill": [circle(8.5, 12, 1.1), circle(12, 12, 1.1), circle(15.5, 12, 1.1), circle(8.5, 16, 1.1), circle(12, 16, 1.1)]},
    "calendar-range": {"tone": CAL, "line": RINGS, "fill": [rr(7, 11.5, 10, 4, 2)]},
    "sunset": {"tone": "M5.5 16 a6.5 6.5 0 0 1 13 0 Z",
               "line": ["M3.5 16 h17", "M7.5 19.5 h9", "M12 3.5 v4", "M10 5.8 l2 2 l2 -2"]},
    "snooze": {"tone": circle(12, 12, 9), "line": ["M9 8.5 h6 l-6 7 h6"]},
    "timer-off": {"tone": circle(12, 13.5, 7.5), "line": ["M10 3 h4", "M7.5 9 L16.5 18"]},
})

# ---- editor (batch 8) ----
ICONS.update({
    "heading": {"tone": rr(3, 3, 18, 18), "line": ["M8.5 7.5 v9", "M15.5 7.5 v9", "M8.5 12 h7"]},
    "text-size": {"line": ["M4 18 L8.5 6 L13 18", "M5.7 14 h5.6"], "tone_line": ["M14.5 18 l3 -7.5 l3 7.5", "M15.7 15.5 h3.6"]},
    "superscript": {"line": ["M5 8 l8 10", "M13 8 L5 18"], "tone_line": ["M16.5 5.5 a1.8 1.8 0 0 1 3.4 0.9 L16.5 10 h3.6"]},
    "subscript": {"line": ["M5 6 l8 10", "M13 6 L5 16"], "tone_line": ["M16.5 13.5 a1.8 1.8 0 0 1 3.4 0.9 L16.5 18 h3.6"]},
    "text-cursor": {"tone": rr(3, 7, 18, 10), "line": ["M10 4 h4", "M10 20 h4", "M12 4 v16"]},
    "font-case": {"tone": circle(16.5, 14.5, 3),
                  "line": ["M3.5 17.5 L7.5 6.5 l4 11", "M5 14 h5", circle(16.5, 14.5, 3), "M19.5 11.5 v6"]},
    "text-color": {"tone": rr(4, 17.5, 16, 3.5, 1.75), "line": ["M6.5 14.5 L12 4 l5.5 10.5", "M8.4 11 h7.2"]},
    "divider": {"tone": rr(4, 3.5, 16, 5) + " " + rr(4, 15.5, 16, 5), "line": ["M3.5 12 h17"]},
    "line-height": {"tone_line": ["M11.5 6 h8.5", "M11.5 12 h8.5", "M11.5 18 h8.5"],
                    "line": ["M6 5 v14", "M3.8 7.2 L6 5 l2.2 2.2", "M3.8 16.8 L6 19 l2.2 -2.2"]},
    "letter-spacing": {"line": ["M4 5 v14", "M20 5 v14"], "tone_line": ["M8.5 16.5 L12 7.5 l3.5 9", "M9.8 13.5 h4.4"]},
    "clear-format": {"tone_line": ["M5 5.5 h12", "M11 5.5 V18"], "line": ["M14.5 15 l5 5", "M19.5 15 l-5 5"]},
    "spell-check": {"tone_line": ["M4 15 L8 5 l4 10", "M5.5 11.5 h5"], "line": ["M11.5 17 l2.5 2.5 l5.5 -6"]},
    "text-wrap": {"tone_line": ["M4 6 h16", "M4 18 h6.5"], "line": ["M4 12 h13 a3 3 0 0 1 0 6 h-2.5", "M16.2 16 l-2 2 l2 2"]},
    "text-columns": {"tone": rr(3, 4, 7.5, 16) + " " + rr(13.5, 4, 7.5, 16),
                     "line": ["M5.8 8.5 h2", "M5.8 12 h2", "M5.8 15.5 h2", "M16.2 8.5 h2", "M16.2 12 h2"]},
})

# ---- arrows (batch 9) ----
BIG_ARROW = {"tone": "M4.5 9.5 h7.5 V6 l7 6 l-7 6 v-3.5 H4.5 Z", "soft": 2, "line": ["M6.5 12 h6"]}

FLIP_V = "matrix(1 0 0 -1 0 24)"

for name, deg in DIRS.items():
    ICONS[f"chevron-{name}"] = {"line": ["M8.5 5 l7 7 l-7 7"], "rotate": deg}
    ICONS[f"arrow-big-{name}"] = {**BIG_ARROW, "rotate": deg}

ICONS.update({
    "refresh-ccw": {**ICONS["refresh"], "transform": MIRROR},
    "merge": {"tone_line": ["M18 4 v3.5 c0 4 -6 3.5 -6 7.5"], "line": ["M6 4 v3.5 c0 4 6 3.5 6 7.5 V20", "M9.5 17.5 L12 20 l2.5 -2.5"]},
    "split": {"tone_line": ["M12 15.5 c0 -4 6 -3.5 6 -7.5 V4.5", "M15.5 7 L18 4.5 l2.5 2.5"],
              "line": ["M12 20 v-4.5 c0 -4 -6 -3.5 -6 -7.5 V4.5", "M3.5 7 L6 4.5 L8.5 7"]},
    "u-turn": {"tone": "M12.5 14 h7 l-3.5 4 Z", "soft": 2, "line": ["M7 20 V9 a4.5 4.5 0 0 1 9 0 v5"]},
    "fold-vertical": {"line": ["M4 12 h16"], "tone_line": ["M8.5 4.5 l3.5 3.5 l3.5 -3.5", "M8.5 19.5 l3.5 -3.5 l3.5 3.5"]},
    "unfold-vertical": {"line": ["M4 12 h16"], "tone_line": ["M8.5 7.5 L12 4 l3.5 3.5", "M8.5 16.5 L12 20 l3.5 -3.5"]},
    "chevrons-up-down": {"line": ["M7.5 9.5 L12 5 l4.5 4.5"], "tone_line": ["M7.5 14.5 L12 19 l4.5 -4.5"]},
    "corner-down-right": {**CORNER, "transform": FLIP_V},
    "corner-down-left": {**CORNER, "rotate": 180},
})

# ---- interface basics (batch 9) ----
HEART_BODY = ICONS["heart"]["tone"]

STAR_BODY = ICONS["star"]["tone"]

ICONS.update({
    "x": {"line": ["M5 5 l14 14"], "tone_line": ["M19 5 L5 19"]},
    "plus": {"line": ["M12 5 v14"], "tone_line": ["M5 12 h14"]},
    "check": {"line": ["M4.5 12.5 l4.5 4.5 L19.5 6.5"]},
    "minus": {"line": ["M4.5 12 h15"]},
    "pencil": {"tone": "M15.5 4.5 l4 4 L8.5 19.5 H4.5 v-4 Z", "soft": 2, "line": ["M13 7 l4 4"]},
    "check-check": {"tone_line": ["M2.5 12.5 l4 4 l8 -8.5"], "line": ["M10 15 l1.5 1.5 l9 -9.5"]},
    "dots-vertical": {"tone": rr(7.5, 3, 9, 18, 4.5), "fill": [circle(12, 7.5, 1.4), circle(12, 12, 1.4), circle(12, 16.5, 1.4)]},
    "tabs": {"tone": rr(3, 8.5, 18, 11.5) + " " + rr(11, 4.5, 4.5, 6) + " " + rr(16.5, 4.5, 4.5, 6),
             "fill": ["M3 10 V7 a2.5 2.5 0 0 1 2.5 -2.5 h2 a2.5 2.5 0 0 1 2.5 2.5 v3 Z"]},
    "tooltip": {"tone": "M6 4 h12 a3 3 0 0 1 3 3 v6 a3 3 0 0 1 -3 3 h-3.5 L12 19 l-2.5 -3 H6 a3 3 0 0 1 -3 -3 V7 a3 3 0 0 1 3 -3 Z",
                "line": ["M8 10 h8"]},
    "slider": {"tone_line": ["M4 12 h16"], "fill": [circle(14, 12, 3.5)]},
    "progress": {"tone": rr(3, 9, 18, 6, 3), "fill": [rr(3, 9, 11, 6, 3)]},
    "copy-check": {"tone": rr(8, 8, 13, 13),
                   "line": ["M16 5.2 V5 a2 2 0 0 0 -2 -2 H6 a3 3 0 0 0 -3 3 v8 a2 2 0 0 0 2 2 h0.2", "M11.5 14.5 l2 2 l4 -4"]},
    "bookmark-check": {"tone": BOOKMARK_BODY, "soft": 2, "line": ["M9.5 9 l1.8 1.8 l3.4 -3.6"]},
    "bookmark-x": {"tone": BOOKMARK_BODY, "soft": 2, "line": ["M10 7 l4 4", "M14 7 l-4 4"]},
    "bookmark-minus": {"tone": BOOKMARK_BODY, "soft": 2, "line": ["M9.5 9 h5"]},
    "heart-plus": {"tone": HEART_BODY, "soft": 2, "line": ["M12 9.5 v5", "M9.5 12 h5"]},
    "heart-off": {"tone": HEART_BODY, "soft": 2, "line": ["M4.5 4.5 L19.5 19.5"]},
    "star-off": {"tone": STAR_BODY, "soft": 2, "line": ["M4.5 4.5 L19.5 19.5"]},
    "search-check": {"tone": LENS, "line": ["M16.9 16.9 L20.5 20.5", "M7.8 10.6 l1.9 1.9 l3.6 -3.8"]},
    "list-plus": {"tone_line": ["M4 6.5 h12", "M4 12 h8", "M4 17.5 h8"], "line": ["M18 12.5 v6", "M15 15.5 h6"]},
    "list-x": {"tone_line": ["M4 6.5 h12", "M4 12 h8", "M4 17.5 h8"], "line": ["M15.5 13 l5 5", "M20.5 13 l-5 5"]},
    "list-filter": {"tone_line": ["M4 6.5 h16"], "line": ["M7 12 h10", "M10 17.5 h4"]},
})

# ---- media (batch 10) ----
BRACKETS = ["M3.5 8 V5.5 a2 2 0 0 1 2 -2 H8", "M16 3.5 h2.5 a2 2 0 0 1 2 2 V8",
            "M20.5 16 v2.5 a2 2 0 0 1 -2 2 H16", "M8 20.5 H5.5 a2 2 0 0 1 -2 -2 V16"]

PLAY_TRI = "M10.2 9 v6 l5 -3 Z"

ICONS.update({
    "repeat-one": {**ICONS["repeat"], "line": ICONS["repeat"]["line"] + ["M12 10.2 v3.6"]},
    "tv-play": {"tone": rr(2.5, 4.5, 19, 13), "fill": [PLAY_TRI.replace("9 v6", "8 v6")], "fill_soft": 2, "line": ["M8 20.5 h8"]},
    "piano": {"tone": rr(3, 5, 18, 14), "fill": [rr(6.5, 5, 3, 7.5), rr(10.5, 5, 3, 7.5), rr(14.5, 5, 3, 7.5)]},
    "album": {"tone": rr(3, 3, 18, 18), "fill": [circle(12, 12, 1.2)], "line": [circle(12, 12, 4)]},
    "music-2": {"tone": circle(8.5, 16.5, 3.5), "line": ["M12 16.5 V4.5 l6 2"]},
    "play-square": {"tone": rr(3, 3, 18, 18), "fill": [PLAY_TRI], "fill_soft": 2},
    "pause-square": {"tone": rr(3, 3, 18, 18), "line": ["M10 9 v6", "M14 9 v6"]},
    "live": {"tone": rr(2.5, 7, 19, 10, 5), "fill": [circle(7.5, 12, 2)], "line": ["M13.5 10 v4 l3.5 -2 Z"]},
    "subtitles": {"tone": rr(3, 5, 18, 14), "line": ["M7 11.5 h3", "M13.5 11.5 h3.5", "M7 15 h5.5", "M16 15 h1"]},
    "closed-caption": {"tone": rr(3, 5, 18, 14), "line": ["M10.5 10.5 a2.2 2.2 0 1 0 0 3", "M16.5 10.5 a2.2 2.2 0 1 0 0 3"]},
    "airplay": {"tone": rr(3, 4, 18, 12), "fill": ["M12 15.5 l3 3.5 h-6 Z"], "fill_soft": 2},
    "mic-stage": {"tone": circle(17.5, 12, 5), "rotate": -45, "fill": ["M12.5 10.8 L3.5 11.4 v1.2 L12.5 13.2 Z"], "fill_soft": 2,
                  "line": ["M13.2 8.8 v6.4"]},
    "focus": {"tone": circle(12, 12, 4.5), "fill": [circle(12, 12, 1.6)], "line": BRACKETS},
    "eject": {"tone": "M12 5 l7 8 H5 Z", "soft": 2, "line": ["M5 18.5 h14"]},
    "screen-share": {"tone": rr(2.5, 4, 19, 13), "line": ["M12 13.5 V8", "M9.5 10.5 L12 8 l2.5 2.5", "M12 17 v3.5", "M8 20.5 h8"]},
    "image-off": {"tone": rr(3, 4, 18, 16), "fill": [circle(15.5, 9, 1.7)], "line": ["M5.8 6.4 L18.2 17.6", "M6.5 17 l2.5 -2.5 l2.5 2.5"]},
})
