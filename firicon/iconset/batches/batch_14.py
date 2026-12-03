"""Icon drawings: security, editor, interface, media, commerce, health."""
from .batch_06 import SHIELD_BODY, SLASH, SPEAKER
from .batch_10 import BAG, CART
from .batch_11 import BRACKETS, HEART_BODY, STAR_BODY
from .batch_12 import HEX, QMARK, TRUCK, mini_heart
from .batch_13 import BOX
from ..registry import ICONS
from ..shapes import STAR, circle, poly, rr


# ---- security (batch 14) ----
ICONS.update({
    "shield-plus": {"tone": SHIELD_BODY, "soft": 2, "line": ["M12 8.5 v6", "M9 11.5 h6"]},
    "shield-x": {"tone": SHIELD_BODY, "soft": 2, "line": ["M9.8 9.3 l4.4 4.4", "M14.2 9.3 l-4.4 4.4"]},
    "shield-lock": {"tone": SHIELD_BODY, "soft": 2, "fill": [rr(9, 10.6, 6, 4.8)], "line": ["M10.3 10.6 v-1 a1.7 1.7 0 0 1 3.4 0 v1"]},
    "shield-user": {"tone": SHIELD_BODY, "soft": 2, "fill": [circle(12, 9.6, 1.8)], "line": ["M9 15 a3 2.6 0 0 1 6 0"]},
    "shield-question": {"tone": SHIELD_BODY, "soft": 2, "fill": [circle(12, 15, 1.05)], "line": ["M10.3 9.6 " + QMARK]},
    "key-square": {"tone": BOX, "line": [circle(9.5, 14.5, 2.2), "M11.2 12.8 L16 8", "M14.3 9.7 l1.5 1.5"]},
    "lock-check": {"tone": rr(4, 10, 16, 11), "line": ["M8 10 V7.5 a4 4 0 0 1 8 0 V10", "M9.3 15.4 l2 2 l3.6 -3.8"]},
    "incognito": {"tone": "M8 5.5 h8 l1.2 5 H6.8 Z", "soft": 2, "fill": [circle(8, 17.5, 2.5), circle(16, 17.5, 2.5)],
                  "line": ["M3.5 12.5 h17", "M10.5 17.5 h3"]},
    "face-id": {"tone": rr(6.5, 6.5, 11, 11), "fill": [circle(10, 10.5, 1), circle(14, 10.5, 1)],
                "line": BRACKETS + ["M10 13.8 a2.8 2.8 0 0 0 4 0"]},
    "certificate": {"tone": rr(3, 4, 18, 13), "fill": [circle(16, 15.5, 2.8)],
                    "line": ["M7 8.5 h6", "M7 12 h3.5", "M14.5 18 v3 l1.5 -1 l1.5 1 v-3"]},
    "skull": {"tone": "M5 11 a7 7 0 0 1 14 0 v3.5 l-2.5 2.5 v2.5 h-9 V17 L5 14.5 Z", "soft": 2,
              "fill": [circle(9.3, 11.5, 1.8), circle(14.7, 11.5, 1.8)], "line": ["M12 16.5 v2.5"]},
})

# ---- editor (batch 14) ----
LINK = ICONS["link"]

ICONS.update({
    "list-ordered": {"tone_line": ["M11 8 h9", "M11 16 h9"],
                     "line": ["M5.8 5.5 v5", "M4.4 6.6 l1.4 -1.1", "M4.3 14.3 a1.5 1.5 0 0 1 2.9 0.6 l-2.9 3.6 h3.2"]},
    "link-off": {**LINK, "line": LINK["line"] + ["M6.3 6.3 L17.7 17.7"]},
    "table-plus": {"tone": rr(3, 3, 13, 13), "line": ["M4 7.5 h11", "M4 11.5 h11", "M8.5 4 v11", "M19 17 v4", "M17 19 h4"]},
    "image-text": {"tone": rr(3, 4, 9.5, 8), "line": ["M15.5 6 h5", "M15.5 10 h5", "M4 15.5 h16.5", "M4 19.5 h10"]},
    "signature": {"tone_line": ["M4 19.5 h16"], "line": ["M4 15 c2 -6 4 -8 5 -6 s-2 7 0 7 s3 -5 5 -5 s0 4 2 4 h3.5"]},
    "pen-line": {"tone": "M15 3.5 l3.5 3.5 L9 16.5 H5.5 V13 Z", "soft": 2, "line": ["M5 20 h14"]},
    "paint-roller": {"tone": rr(4, 3.5, 14, 6), "fill": [rr(10.5, 13.5, 3, 7)], "line": ["M18 6.5 h2.5 v4.5 h-8.5 v2.5"]},
    "ruler": {"tone": rr(2, 8.2, 20, 7.6), "rotate": -45, "line": ["M7 9.2 v2", "M10.3 9.2 v3", "M13.7 9.2 v2", "M17 9.2 v3"]},
    "page-break": {"tone": rr(5, 3, 14, 6.5) + " " + rr(5, 14.5, 14, 6.5), "line": ["M3.5 12 h3", "M10.5 12 h3", "M17.5 12 h3"]},
    "blockquote": {"tone_line": ["M9.5 7 h10.5", "M9.5 12 h10.5", "M9.5 17 h7"], "line": ["M5 5.5 v13"]},
    "pi": {"tone": BOX, "line": ["M7.5 9 h9", "M10 9 v7.5", "M14.5 9 v6 a1.5 1.5 0 0 0 1.5 1.5"]},
    "function": {"tone": BOX, "line": ["M14 7.5 h-0.5 a2 2 0 0 0 -2 2 v5.5 a2 2 0 0 1 -2 2 H9", "M9.5 11.5 h4.5"]},
    "stamp": {"tone": "M10.5 9.5 h3 l0.8 4 H17.5 v3 h-11 v-3 h3.2 Z", "soft": 2, "fill": [circle(12, 6.2, 3)], "line": ["M5 20.5 h14"]},
})

# ---- interface (batch 14) ----
FUNNEL = ICONS["filter"]

ICONS.update({
    "alert-octagon": {"tone": "M9 4 h6 l5 5 v6 l-5 5 h-6 l-5 -5 V9 Z", "soft": 2, "fill": [circle(12, 15.8, 1.2)], "line": ["M12 8 v4.5"]},
    "drag-drop": {"tone": rr(9, 9, 12, 12),
                  "line": ["M3.5 7 V5.5 a2 2 0 0 1 2 -2 H7", "M11 3.5 h2 a2 2 0 0 1 2 2 V6", "M3.5 11 v2 a2 2 0 0 0 2 2 H6"]},
    "star-half": {"tone": STAR_BODY, "soft": 2, "fill": [poly([STAR[0], STAR[5], STAR[6], STAR[7], STAR[8], STAR[9]])], "fill_soft": 2},
    "layout-list": {"tone": rr(3, 4, 18, 16), "fill": [rr(6, 7, 4, 4), rr(6, 13, 4, 4)], "line": ["M13 9 h4.5", "M13 15 h4.5"]},
    "filter-x": {**FUNNEL, "line": FUNNEL.get("line", []) + ["M16.5 16 l4 4", "M20.5 16 l-4 4"]},
    "apps": {"tone": BOX, "fill": [circle(x, y, 1.3) for y in (7.5, 12, 16.5) for x in (7.5, 12, 16.5)]},
    "select": {"tone": rr(3, 6, 18, 12), "line": ["M6.5 12 h4.5", "M14 11 l2 2 l2 -2"]},
    "infinity": {"tone_line": ["M12 12 c-1.5 -2.5 -3 -4 -5 -4 a4 4 0 0 0 0 8 c2 0 3.5 -1.5 5 -4"],
                 "line": ["M12 12 c1.5 2.5 3 4 5 4 a4 4 0 0 0 0 -8 c-2 0 -3.5 1.5 -5 4"]},
    "asterisk": {"tone": circle(12, 12, 9), "line": ["M12 7.5 v9", "M8.1 9.75 l7.8 4.5", "M15.9 9.75 l-7.8 4.5"]},
    "equal-square": {"tone": BOX, "line": ["M8 10 h8", "M8 14 h8"]},
    "divide-square": {"tone": BOX, "fill": [circle(12, 8.3, 1.1), circle(12, 15.7, 1.1)], "line": ["M8 12 h8"]},
    "diamond": {"tone": "M12 4.5 l7.5 7.5 l-7.5 7.5 L4.5 12 Z", "soft": 2, "fill": [circle(12, 12, 2)]},
    "dots-horizontal": {"tone": rr(3, 7.5, 18, 9, 4.5), "fill": [circle(7.5, 12, 1.4), circle(12, 12, 1.4), circle(16.5, 12, 1.4)]},
    "app-badge": {"tone": rr(3, 6, 15, 15), "fill": [circle(17.5, 6.5, 3.5), circle(7.5, 17, 1.1), circle(10.5, 17, 1.1), circle(13.5, 17, 1.1)]},
})

# ---- media (batch 15) ----
SCREEN = rr(2.5, 6, 19, 12)

NOTE = ICONS["music-2"]

ICONS.update({
    "drum": {"tone": "M4.5 9.5 a7.5 3 0 0 1 15 0 v7 c0 1.7 -3.4 3 -7.5 3 s-7.5 -1.3 -7.5 -3 Z",
             "line": ["M5.5 10.4 c0 1.5 2.9 2.6 6.5 2.6 s6.5 -1.1 6.5 -2.6", "M6 3.5 l4 4.5", "M18 3.5 l-4 4.5"]},
    "volume-plus": {"tone": SPEAKER, "line": ["M18 9.5 v5", "M15.5 12 h5"]},
    "volume-minus": {"tone": SPEAKER, "line": ["M15.5 12 h5"]},
    "film-reel": {"tone": circle(12, 12, 9),
                  "fill": [circle(12, 7.3, 1.6), circle(7.3, 12, 1.6), circle(16.7, 12, 1.6), circle(12, 16.7, 1.6), circle(12, 12, 1.1)]},
    "gif": {"tone": SCREEN, "line": ["M9 10 h-1.5 a1.5 1.5 0 0 0 -1.5 1.5 v1 a1.5 1.5 0 0 0 1.5 1.5 H9 v-2", "M12 10 v4", "M15 14 v-4 h2.5", "M15 12 h2"]},
    "music-off": {**NOTE, "line": NOTE["line"] + [SLASH]},
    "video-plus": {"tone": rr(2.5, 8.5, 12.5, 11), "fill": ["M17 12.5 l3 -2 a0.6 0.6 0 0 1 1 0.5 v6 a0.6 0.6 0 0 1 -1 0.5 l-3 -2 Z", circle(6.5, 12, 1.1)],
                   "line": ["M18.5 3 v5", "M16 5.5 h5"]},
    "cassette": {"tone": rr(2.5, 5, 19, 14), "line": [circle(8.5, 11.5, 1.8), circle(15.5, 11.5, 1.8), "M10.3 11.5 h3.4", "M8 18 l1 -2.5 h6 l1 2.5"]},
    "waveform": {"tone_line": ["M8 7 v10", "M16 8 v8"], "line": ["M4 10 v4", "M12 4.5 v15", "M20 10.5 v3"]},
    "hd": {"tone": SCREEN, "line": ["M7 9.5 v5", "M10.5 9.5 v5", "M7 12 h3.5", "M13.5 9.5 v5 h1 a2.5 2.5 0 0 0 0 -5 Z"]},
    "aspect-ratio": {"tone": rr(2.5, 5, 19, 14), "line": ["M6.5 11.5 V9 H9", "M17.5 12.5 V15 H15"]},
    "screen-record": {"tone": rr(2.5, 4, 19, 13), "fill": [circle(12, 10.5, 3)], "line": ["M12 17 v3.5", "M8 20.5 h8"]},
    "boombox": {"tone": rr(2.5, 8, 19, 12), "fill": [circle(8, 14, 2.5), circle(16, 14, 2.5)],
                "line": ["M7 8 V6 a1.5 1.5 0 0 1 1.5 -1.5 h7 a1.5 1.5 0 0 1 1.5 1.5 v2"]},
    "play-pause": {"tone": "M4.5 7 v10 l7.5 -5 Z", "soft": 2, "line": ["M15.5 7.5 v9", "M19.5 7.5 v9"]},
})

# ---- commerce (batch 15) ----
TAG = ICONS["tag"]["tone"]

ICONS.update({
    "truck-check": {**TRUCK, "line": ["M5.3 10.6 l1.7 1.7 l3 -3.2"]},
    "cart-off": {**CART, "line": CART["line"] + [SLASH]},
    "tag-percent": {"tone": TAG, "fill": [circle(9.6, 9.8, 1.1), circle(13.4, 13.6, 1.1)], "line": ["M13.6 9.4 l-4.2 4.6"]},
    "tag-plus": {"tone": TAG, "line": ["M11.5 9 v5", "M9 11.5 h5"]},
    "warehouse": {"tone": "M4.5 10 L12 5.5 L19.5 10 V19 H4.5 Z", "soft": 2, "line": ["M8.5 12.5 h7", "M8.5 16 h7"]},
    "cart-heart": {**CART, "fill": CART["fill"] + [mini_heart(13.6, 10.4, 0.8)]},
    "bag-x": {**BAG, "line": BAG["line"] + ["M10 13 l4 4", "M14 13 l-4 4"]},
    "sign-hanging": {"tone": rr(6.5, 9.5, 13, 8.5), "line": ["M4 3.5 v17", "M4 6 h14.5", "M9.5 6.5 v3", "M16.5 6.5 v3", "M10 13.75 h6"]},
    "boxes": {"tone": rr(3, 12, 8.5, 8.5) + " " + rr(12.5, 12, 8.5, 8.5), "fill": [rr(7.75, 3, 8.5, 8.5)]},
    "hand-truck": {"tone": rr(10.5, 9.5, 8, 7) + " " + rr(11.5, 3.5, 6, 5), "fill": [circle(8, 19.8, 2)],
                   "line": ["M5 3.5 h2 a1 1 0 0 1 1 1 V17.5 h11.5"]},
    "package-search": {"tone": HEX, "soft": 2, "line": [circle(11.3, 11.3, 2.6), "M13.3 13.3 l2 2"]},
    "package-clock": {"tone": HEX, "soft": 2, "line": [circle(12, 12, 3.3), "M12 10.6 v1.6 l1 0.8"]},
})

# ---- health (batch 15) ----
ICONS.update({
    "pills": {"tone": circle(8, 8.5, 4.5) + " " + rr(10.5, 13, 10, 6, 3), "fill": ["M15.5 13 h2 a3 3 0 0 1 0 6 h-2 Z"], "line": ["M5.5 8.5 h5"]},
    "heart-check": {"tone": HEART_BODY, "soft": 2, "line": ["M9 11.5 l2 2 l4 -4"]},
    "heart-minus": {"tone": HEART_BODY, "soft": 2, "line": ["M9.5 12 h5"]},
    "glass-water": {"tone": "M7.5 5 h9 l-1 14.5 h-7 Z", "soft": 2, "line": ["M8.8 10 h6.4"]},
    "bowl": {"tone": "M4.5 11.5 h15 a7.5 7.5 0 0 1 -15 0 Z", "soft": 2, "line": ["M9 4 v3.5", "M12 3.5 v4", "M15 4 v3.5"]},
    "carrot": {"tone": "M8.5 9 h7 L12 20.5 Z", "soft": 2, "rotate": 35, "line": ["M12 8 V4", "M12 8 l-3 -3", "M12 8 l3 -3", "M10.8 12.5 h2"]},
    "prescription": {"tone": BOX, "line": ["M8 16.5 v-9 h2.5 a2.5 2.5 0 0 1 0 5 H8", "M10.5 12.5 l5.5 5", "M16 13 l-3.5 4.5"]},
    "clipboard-pulse": {"tone": rr(5, 4.5, 14, 16.5), "fill": [rr(8.5, 2.5, 7, 4, 1.6)], "line": ["M8 14 h1.8 l1.2 -2.5 l1.6 4.5 l1.1 -2 h1.3"]},
})
