"""Icon drawings: travel, users, devices, arrows, time, nature."""
from .batch_01 import gear
from .batch_02 import DIRS
from .batch_03 import CORNER
from .batch_06 import SLASH
from .batch_09 import HEAD, TORSO
from .batch_10 import CAL, RINGS
from .batch_11 import BRACKETS
from .batch_12 import QMARK, mini_heart
from .batch_13 import BOX
from ..registry import ICONS
from ..shapes import circle, rr


# ---- travel (batch 16) ----
MAP_PIN = ICONS["map-pin"]["tone"]

ICONS.update({
    "tram": {"tone": rr(5, 5.5, 14, 13), "fill": [rr(7.5, 8, 9, 4.5), circle(8.8, 15.3, 1.1), circle(15.2, 15.3, 1.1)],
             "line": ["M8.5 3 h7", "M12 3 v2.5", "M8 19 l-1.5 2", "M16 19 l1.5 2"]},
    "scooter": {"tone": circle(6, 17.5, 2.5) + " " + circle(18, 17.5, 2.5), "line": ["M8.5 17.5 h7", "M15.5 17.5 L13 5.5 h-3"]},
    "map-pin-plus": {"tone": MAP_PIN, "soft": 2, "line": ["M12 7.4 v5", "M9.5 9.9 h5"]},
    "map-pin-check": {"tone": MAP_PIN, "soft": 2, "line": ["M9.2 9.9 l2 2 l3.6 -3.8"]},
    "map-pin-off": {"tone": MAP_PIN, "soft": 2, "line": [SLASH]},
    "traffic-cone": {"tone": "M10.3 5 h3.4 l3 11.5 h-9.4 Z", "soft": 2, "line": ["M10 9.5 h4", "M9 13.5 h6", "M4.5 20.5 h15"]},
    "campfire": {"tone": "M12 4.5 c2 2.5 3.5 4 3.5 6.5 a3.5 3.5 0 0 1 -7 0 c0 -2.5 1.5 -4 3.5 -6.5 Z", "soft": 2,
                 "line": ["M6.5 17.5 l11 3.5", "M17.5 17.5 l-11 3.5"]},
    "key-card": {"tone": rr(3, 6, 18, 12), "fill": [circle(8, 12, 2)], "line": ["M10 12 h6.5", "M14.5 12 v2.5"]},
    "cocktail": {"tone": "M5.5 6 h13 L12 13.5 Z", "soft": 2, "fill": [circle(15.5, 4.2, 1.3)], "line": ["M12 14 v6", "M8.5 20.5 h7"]},
    "elevator": {"tone": BOX, "line": ["M12 4.5 v15", "M6.3 10.5 L8 8.5 l1.7 2", "M14.3 13.5 l1.7 2 l1.7 -2"]},
    "stairs": {"tone": BOX, "line": ["M7 16.5 h3 v-3 h3 v-3 h3.5"]},
})

# ---- users (batch 16) ----
FACE = circle(12, 12, 9)

EYES = [circle(9, 10, 1.3), circle(15, 10, 1.3)]

ICONS.update({
    "user-cog": {"tone": TORSO, "fill": [HEAD, gear(18.5, 9, 3.4, 2.4, 6)]},
    "user-off": {"tone": ICONS["user"]["tone"], "fill": [circle(12, 7.5, 4)], "line": ["M4.5 4.5 L18.5 18.5"]},
    "user-key": {"tone": TORSO, "fill": [HEAD], "line": [circle(18.5, 7.5, 2), "M18.5 9.5 v4", "M18.5 12 h1.5"]},
    "user-arrow": {"tone": TORSO, "fill": [HEAD], "line": ["M15.5 9 h5.5", "M18.8 6.8 L21 9 l-2.2 2.2"]},
    "user-bolt": {"tone": TORSO, "fill": [HEAD], "line": ["M19 5.5 l-2 3.2 h3 l-2 3.2"]},
    "user-chat": {"tone": TORSO, "fill": [HEAD, "M16 5 h4.5 a1.5 1.5 0 0 1 1.5 1.5 v2 a1.5 1.5 0 0 1 -1.5 1.5 H18.5 l-1.5 1.5 V10 H16 "
                                                "a1.5 1.5 0 0 1 -1.5 -1.5 v-2 A1.5 1.5 0 0 1 16 5 Z"]},
    "graduation-cap": {"tone": "M12 6 l8 3.7 l-8 3.7 l-8 -3.7 Z", "soft": 2,
                       "line": ["M7 12.5 v3.5 c0 1.5 2.5 2.5 5 2.5 s5 -1 5 -2.5 v-3.5", "M20 10 v5"]},
    "frown": {"tone": FACE, "fill": EYES, "line": ["M8.5 15.5 a4 4 0 0 1 7 0"]},
    "meh": {"tone": FACE, "fill": EYES, "line": ["M8.5 14.8 h7"]},
    "laugh": {"tone": FACE, "fill": EYES + ["M8 13 h8 a4 4 0 0 1 -8 0 Z"]},
    "wink": {"tone": FACE, "fill": [circle(9, 10, 1.3)], "line": ["M13.8 10 h2.4", "M8.5 14 a4 4 0 0 0 7 0"]},
    "user-scan": {"tone": rr(6.5, 6.5, 11, 11), "fill": [circle(12, 10.3, 1.9)], "line": BRACKETS + ["M9 15.5 a3 2.6 0 0 1 6 0"]},
})

# ---- devices (batch 16) ----
ICONS.update({
    "fan": {"tone": circle(12, 12, 9), "fill": [circle(12, 12, 1.6)],
            "line": ["M12 10.5 c0 -2.5 1 -4 3 -4.5", "M13.5 12 c2.5 0 4 1 4.5 3", "M12 13.5 c0 2.5 -1 4 -3 4.5", "M10.5 12 c-2.5 0 -4 -1 -4.5 -3"]},
    "flashlight": {"tone": "M4 10.5 h9 l3 -2.5 h3.5 v8 H16 l-3 -2.5 H4 Z", "soft": 2, "line": ["M7 12 h3"]},
    "walkie-talkie": {"tone": rr(7, 8, 10, 13), "fill": [rr(9.5, 10.5, 5, 3.5)], "line": ["M9.5 8 V3.5", "M10.5 17.5 h3"]},
    "phone-charging": {"tone": rr(6, 2.5, 12, 19), "line": ["M12.8 8 l-2.2 3.4 h3 l-2.2 3.4"]},
    "devices": {"tone": rr(2.5, 4, 16, 11), "fill": [rr(15, 9, 6.5, 11.5)], "line": ["M9.5 15 v4.5", "M6.5 19.5 h5.5"]},
    "satellite-dish": {"tone": "M5 8 a9.9 9.9 0 0 0 11 11 Z", "soft": 2, "fill": [circle(15.5, 8.5, 1.5)],
                       "line": ["M10.5 13.5 l4 -4", "M15 3.5 a5.5 5.5 0 0 1 5.5 5.5"]},
    "radiator": {"tone": rr(3, 6, 18, 11), "line": ["M7.5 9 v5", "M12 9 v5", "M16.5 9 v5", "M6.5 17.5 v2.5", "M17.5 17.5 v2.5"]},
    "toaster": {"tone": rr(3, 9, 18, 10.5), "fill": [rr(6, 4.5, 5, 6.5), rr(13, 4.5, 5, 6.5)], "line": ["M17.5 14 v2.5"]},
    "oven": {"tone": rr(3.5, 3, 17, 18), "fill": [rr(6.5, 10, 11, 7), circle(7.5, 6.5, 1), circle(10.7, 6.5, 1)], "line": ["M14 6.5 h3"]},
    "nfc": {"tone": BOX, "line": ["M8.5 8.5 a5 5 0 0 1 0 7", "M12 7 a8 8 0 0 1 0 10", "M15.5 5.5 a10.5 10.5 0 0 1 0 13"]},
    "monitor-check": {"tone": rr(2.5, 3.5, 19, 13), "line": ["M9 10 l2 2 l4 -4", "M12 17 v3.5", "M8 20.5 h8"]},
})

# ---- arrows (batch 17) ----
SQUARE_CHEVRON = {"tone": rr(3, 3, 18, 18, 4.5), "line": ["M10.5 8 L14.5 12 L10.5 16"]}

for name, deg in DIRS.items():
    ICONS[f"square-chevron-{name}"] = {**SQUARE_CHEVRON, "rotate": deg}

ICONS.update({
    "arrow-up-from-line": {"tone": rr(4, 18, 16, 3, 1.5), "line": ["M12 14 V4", "M7.5 8.5 L12 4 l4.5 4.5"]},
    "arrow-down-from-line": {"tone": rr(4, 3, 16, 3, 1.5), "line": ["M12 10 v10", "M7.5 15.5 L12 20 l4.5 -4.5"]},
    "corner-left-up": {**CORNER, "transform": "matrix(0 -1 1 0 0 24)"},
    "corner-right-down": {**CORNER, "transform": "matrix(0 1 -1 0 24 0)"},
    "corner-right-up": {**CORNER, "transform": "matrix(0 -1 -1 0 24 24)"},
    "corner-left-down": {**CORNER, "transform": "matrix(0 1 1 0 0 0)"},
    "square-arrow-up-right": {"tone": rr(3, 3, 18, 18, 4.5), "line": ["M9 15 L15 9", "M10 9 h5 v5"]},
    "circle-arrow-up-right": {"tone": circle(12, 12, 9), "line": ["M9 15 L15 9", "M10 9 h5 v5"]},
    "trending-flat": {"tone": "M4 15 h16 v4 H4 Z", "soft": 2, "line": ["M3.5 10 h16", "M16.5 7 l3 3 l-3 3"]},
})

# ---- time (batch 17) ----
ALARM = circle(12, 13, 7.5)

BELLS = ["M4 6.2 l3 -2.6", "M20 6.2 l-3 -2.6"]

ICONS.update({
    "calendar-heart": {"tone": CAL, "line": RINGS, "fill": [mini_heart(12, 13.8)]},
    "calendar-clock": {"tone": CAL, "line": RINGS + [circle(12, 13.8, 3), "M12 12.5 v1.4 l0.9 0.7"]},
    "calendar-off": {"tone": CAL, "line": RINGS + ["M6.5 9 L17.5 19"]},
    "calendar-today": {"tone": CAL, "line": RINGS, "fill": [circle(12, 13.8, 2.3)]},
    "calendar-question": {"tone": CAL, "line": RINGS + ["M10.3 12 " + QMARK], "fill": [circle(12, 17.4, 1.05)]},
    "calendar-alert": {"tone": CAL, "line": RINGS + ["M12 11 v3.2"], "fill": [circle(12, 17.2, 1.1)]},
    "clock-plus": {"tone": circle(10.5, 13.5, 7), "line": ["M10.5 10 V13.5 l2.5 1.5", "M18.5 3.5 v5", "M16 6 h5"]},
    "clock-check": {"tone": circle(10.5, 13.5, 7), "line": ["M10.5 10 V13.5 l2.5 1.5", "M15.8 5.5 l1.8 1.8 l3.2 -3.4"]},
    "alarm-off": {"tone": ALARM, "line": BELLS + ["M7.5 8.5 L16.5 17.5"]},
    "alarm-plus": {"tone": ALARM, "line": BELLS + ["M12 10.5 v5", "M9.5 13 h5"]},
    "alarm-check": {"tone": ALARM, "line": BELLS + ["M9 13 l2 2 l4 -4"]},
    "timeline": {"tone_line": ["M12 3.5 v17"], "fill": [circle(12, 7, 2.6), circle(12, 17, 2.6)], "line": ["M16.5 7 h3.5", "M4 17 h3.5"]},
    "metronome": {"tone": "M10 5 h4 l2.8 14 H7.2 Z", "soft": 2, "line": ["M12 16.5 L16.5 6", "M9.5 16.5 h5"]},
})

# ---- nature (batch 17) ----
ICONS.update({
    "comet": {"tone": "M5.5 13.5 L19.5 4.5 L10.5 18.5 Z", "soft": 2, "fill": [circle(8, 16, 3.2)]},
    "acorn": {"tone": "M7 11 h10 c0 5 -2.5 8.5 -5 9.5 c-2.5 -1 -5 -4.5 -5 -9.5 Z", "soft": 2,
              "fill": ["M5.5 10.5 a6.5 5.5 0 0 1 13 0 a0.5 0.5 0 0 1 -0.5 0.5 h-12 a0.5 0.5 0 0 1 -0.5 -0.5 Z"], "line": ["M12 5 V3.5"]},
    "clover": {"tone": " ".join([circle(12, 7.5, 3.8), circle(7.8, 13, 3.8), circle(16.2, 13, 3.8), circle(12, 11.5, 2.5)]),
               "line": ["M12 12 V17 c0 1.8 0.8 3 2.5 3.5"]},
    "dog": {"tone": "M7 6 h10 a2 2 0 0 1 2 2 v6 a7 7 0 0 1 -14 0 V8 a2 2 0 0 1 2 -2 Z",
            "fill": [rr(3.5, 5, 4, 8, 2), rr(16.5, 5, 4, 8, 2), circle(9.8, 11.5, 1.1), circle(14.2, 11.5, 1.1)], "line": ["M11 15.5 h2"]},
    "rabbit": {"tone": rr(6, 8.5, 12, 12, 6) + " " + rr(8, 2.5, 3.2, 8.5, 1.6) + " " + rr(12.8, 2.5, 3.2, 8.5, 1.6),
               "fill": [circle(10, 13.5, 1.1), circle(14, 13.5, 1.1)], "line": ["M11.3 16.5 l0.7 0.7 l0.7 -0.7"]},
    "snowman": {"tone": circle(12, 15.5, 5.5) + " " + circle(12, 7.5, 3.5),
                "fill": [rr(9.5, 2.5, 5, 2.5), circle(12, 13.5, 1), circle(12, 17, 1)]},
    "droplets": {"tone": "M9 4.5 c2 2.5 4 4.6 4 7.2 a4 4 0 0 1 -8 0 c0 -2.6 2 -4.7 4 -7.2 Z", "soft": 2,
                 "fill": ["M16.5 11.5 c1.4 1.9 2.5 3.2 2.5 4.8 a2.5 2.5 0 0 1 -5 0 c0 -1.6 1.1 -2.9 2.5 -4.8 Z"], "fill_soft": 2},
})
