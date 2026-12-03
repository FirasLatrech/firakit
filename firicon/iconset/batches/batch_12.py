"""Icon drawings: devices, files, users, finance, commerce, communication."""
from .batch_03 import FOLDER, PAGE
from .batch_08 import WALLET
from .batch_09 import HEAD, TORSO
from .batch_10 import BAG, CART
from ..registry import ICONS
from ..shapes import circle, rr


# ---- devices (batch 10) ----
ICONS.update({
    "drone": {"tone": rr(8.5, 9.5, 7, 5),
              "fill": [circle(5, 7, 1.8), circle(19, 7, 1.8), circle(5, 17, 1.8), circle(19, 17, 1.8)],
              "line": ["M9 10 L5 7", "M15 10 l4 -3", "M9 14 l-4 3", "M15 14 l4 3"]},
    "thermostat": {"tone": circle(12, 12, 9), "fill": [circle(12, 12, 1.5)], "line": ["M8 15.5 a5.5 5.5 0 1 1 8 0", "M12 12 l2.3 -2.8"]},
    "earbuds": {"tone": circle(7.5, 8, 3.5) + " " + circle(16.5, 8, 3.5), "fill": [circle(7.5, 8, 1.2), circle(16.5, 8, 1.2)],
                "line": ["M7.5 11.5 V19", "M16.5 11.5 V19"]},
    "vr-headset": {"tone": "M5 8.5 h14 a1 1 0 0 1 1 1 v5 a1 1 0 0 1 -1 1 h-3 l-2 -2.5 h-4 l-2 2.5 H5 a1 1 0 0 1 -1 -1 v-5 a1 1 0 0 1 1 -1 Z",
                   "soft": 2, "line": ["M7.5 11 h9"]},
    "pc-tower": {"tone": rr(6, 2.5, 12, 19), "fill": [circle(12, 16.5, 1.4)], "line": ["M9.5 6.5 h5", "M9.5 9.5 h5"]},
    "wifi-off": {**ICONS["wifi"], "line": ICONS["wifi"]["line"] + ["M5 4 L19 20"]},
    "signal": {"tone": rr(12.9, 8, 3.5, 12.5, 1.75) + " " + rr(17.6, 4, 3.5, 16.5, 1.75),
               "fill": [rr(3.5, 15, 3.5, 5.5, 1.75), rr(8.2, 11.5, 3.5, 9, 1.75)]},
    "sim-card": {"tone": "M9 4 h7.5 a1.5 1.5 0 0 1 1.5 1.5 v13 a1.5 1.5 0 0 1 -1.5 1.5 h-9 a1.5 1.5 0 0 1 -1.5 -1.5 V7 Z", "soft": 2,
                 "fill": [rr(8.5, 11, 7, 6)]},
    "ethernet": {"tone": rr(4, 6, 16, 12), "line": ["M8.5 17 v-4 h2 v-2 h3 v2 h2 v4"]},
    "trackpad": {"tone": rr(3, 4, 18, 16), "fill": ["M8 7.5 l5.5 2.5 l-2.3 0.9 l-0.9 2.3 Z"], "fill_soft": 1, "line": ["M4 15.5 h16"]},
    "scanner": {"tone": rr(6, 3, 12, 12.5), "fill": [rr(3, 14, 18, 6)], "line": ["M9 7 h6", "M9 10.5 h3.5"]},
    "smart-speaker": {"tone": rr(6, 3, 12, 18, 6), "fill": [circle(12, 14.5, 2.6)], "line": ["M10.5 7 h3"]},
    "microwave": {"tone": rr(2.5, 5, 19, 13), "fill": [rr(5, 7.5, 9.5, 8), circle(17.8, 9.5, 1.1), circle(17.8, 13.5, 1.1)]},
    "washing-machine": {"tone": rr(4, 3, 16, 18), "fill": [circle(7.6, 6.4, 1), circle(10.6, 6.4, 1)], "line": [circle(12, 13.5, 3.8)]},
    "fridge": {"tone": rr(5.5, 2.5, 13, 19), "line": ["M6.5 9.5 h11", "M9 5.2 v1.6", "M9 12.5 v3"]},
    "air-conditioner": {"tone": rr(2.5, 5, 19, 8), "line": ["M6.5 10 h11", "M8 16 v2.5", "M12 16 v3.5", "M16 16 v2.5"]},
    "battery-full": {"tone": rr(2.5, 7, 16, 10), "fill": [rr(19.5, 10, 2, 4, 1), rr(5, 9.5, 11, 5, 1.5)]},
})

# ---- files (batch 11) ----
def mini_heart(cx, cy, k=1.0):
    """A small solid heart centred near (cx, cy)."""
    return (f"M{cx} {cy + 2.6 * k:.2f} c{-1.8 * k:.2f} {-1.1 * k:.2f} {-3 * k:.2f} {-2.2 * k:.2f} {-3 * k:.2f} {-3.6 * k:.2f} "
            f"a{1.6 * k:.2f} {1.6 * k:.2f} 0 0 1 {3 * k:.2f} {-0.8 * k:.2f} a{1.6 * k:.2f} {1.6 * k:.2f} 0 0 1 {3 * k:.2f} {0.8 * k:.2f} "
            f"c0 {1.4 * k:.2f} {-1.2 * k:.2f} {2.5 * k:.2f} {-3 * k:.2f} {3.6 * k:.2f} Z")

ICONS.update({
    "file-heart": {"tone": PAGE, "fill": [mini_heart(12, 14.6)]},
    "file-clock": {"tone": PAGE, "line": [circle(12, 14.5, 3), "M12 13.2 v1.4 l0.9 0.7"]},
    "file-warning": {"tone": PAGE, "fill": [circle(12, 17.6, 1.1)], "line": ["M12 11.5 v3.4"]},
    "file-question": {"tone": PAGE, "fill": [circle(12, 17.8, 1.05)],
                      "line": ["M10.3 12.4 a1.8 1.8 0 1 1 2.5 1.7 c-0.5 0.2 -0.8 0.6 -0.8 1.1"]},
    "file-user": {"tone": PAGE, "fill": [circle(12, 12.6, 1.7)], "line": ["M9.2 17.6 a2.8 2.4 0 0 1 5.6 0"]},
    "file-pen": {"tone": PAGE, "line": ["M9.5 17.5 l5 -5"]},
    "file-symlink": {"tone": PAGE, "line": ["M9 17.5 v-2 a2 2 0 0 1 2 -2 h4", "M13 11.5 l2 2 l-2 2"]},
    "folder-check": {"tone": FOLDER, "line": ["M9.3 13 l2 2 l3.6 -3.8"]},
    "folder-x": {"tone": FOLDER, "line": ["M10 11 l4 4", "M14 11 l-4 4"]},
    "folder-heart": {"tone": FOLDER, "fill": [mini_heart(12, 13.2)]},
    "folder-up": {"tone": FOLDER, "line": ["M12 16 v-5", "M9.5 13.2 L12 10.8 l2.5 2.4"]},
    "folder-down": {"tone": FOLDER, "line": ["M12 10.5 v5", "M9.5 13.3 L12 15.7 l2.5 -2.4"]},
    "folder-user": {"tone": FOLDER, "fill": [circle(12, 11.6, 1.6)], "line": ["M9.4 16.2 a2.6 2.2 0 0 1 5.2 0"]},
})

# ---- users (batch 11) ----
ICONS.update({
    "user-star": {"tone": TORSO, "fill": [HEAD, "M18.5 5.5 l0.9 2.1 l2.1 0.9 l-2.1 0.9 l-0.9 2.1 l-0.9 -2.1 l-2.1 -0.9 l2.1 -0.9 Z"]},
    "user-up": {"tone": TORSO, "fill": [HEAD], "line": ["M18.5 12 V6.5", "M16 9 l2.5 -2.5 L21 9"]},
    "user-down": {"tone": TORSO, "fill": [HEAD], "line": ["M18.5 6.5 V12", "M16 9.5 l2.5 2.5 l2.5 -2.5"]},
    "user-shield": {"tone": TORSO, "fill": [HEAD, "M18.5 5.5 l3 1.2 v2.3 c0 2 -1.3 3.4 -3 4 c-1.7 -0.6 -3 -2 -3 -4 V6.7 Z"]},
    "user-voice": {"tone": TORSO, "fill": [HEAD], "line": ["M16.5 6.5 a3 3 0 0 1 0 3.5", "M19 4.8 a6 6 0 0 1 0 7"]},
    "user-pin": {"tone": TORSO, "fill": [HEAD, "M18.5 13 s-3 -2.6 -3 -5 a3 3 0 0 1 6 0 c0 2.4 -3 5 -3 5 Z"]},
    "user-question": {"tone": TORSO, "fill": [HEAD, circle(18.7, 13, 1.05)],
                      "line": ["M17 7.6 a1.8 1.8 0 1 1 2.5 1.7 c-0.5 0.2 -0.8 0.6 -0.8 1.1"]},
    "accessibility": {"tone": circle(12, 12, 9), "fill": [circle(12, 7.3, 1.5)],
                      "line": ["M7.8 10.5 h8.4", "M12 10.5 v4", "M12 14.5 l-2.3 3.6", "M12 14.5 l2.3 3.6"]},
    "user-list": {"tone": rr(3, 4, 18, 16), "fill": [circle(8.5, 10, 2)],
                  "line": ["M5.9 15.8 a2.7 2.3 0 0 1 5.2 0", "M14 9.5 h4", "M14 13.5 h4"]},
})

# ---- finance (batch 11) ----
ICONS.update({
    "cash": {"tone": rr(2.5, 8, 16, 10.5), "fill": [circle(10.5, 13.25, 2.3)], "line": ["M7 5 h11.5 a2.5 2.5 0 0 1 2.5 2.5 V14.5"]},
    "invoice-check": {"tone": rr(4.5, 3, 15, 18), "line": ["M8 7.5 h4", "M8 11 h8", "M9.3 15.5 l1.8 1.8 l3.4 -3.6"]},
    "stocks-up": {"tone": rr(3, 3, 18, 18), "line": ["M7 15 l3.5 -3.5 l2.5 2.5 l4 -4.5", "M14 9.5 h3 v3"]},
    "stocks-down": {"tone": rr(3, 3, 18, 18), "line": ["M7 9 l3.5 3.5 l2.5 -2.5 l4 4.5", "M14 14.5 h3 v-3"]},
    "ethereum": {"tone": circle(12, 12, 9), "line": ["M12 5.5 l4 6.5 l-4 2.3 l-4 -2.3 Z", "M8.5 14.6 l3.5 4 l3.5 -4"]},
    "refund": {"tone": circle(12, 12, 9), "line": ["M8.2 13 a4 4 0 1 0 1 -3.8", "M8 7 v2.6 h2.6", "M12 10.5 v3"]},
    "wallet-check": {"tone": WALLET, "line": ["M9.3 13.8 l2 2 l3.6 -3.8"]},
    "wallet-minus": {"tone": WALLET, "line": ["M9 13.6 h6"]},
    "card-check": {"tone": rr(2.5, 5, 19, 14), "line": ["M3.5 9.5 h17", "M13.5 14.8 l1.5 1.5 l3 -3.2"]},
    "card-x": {"tone": rr(2.5, 5, 19, 14), "line": ["M3.5 9.5 h17", "M14.5 13 l3.2 3.2", "M17.7 13 l-3.2 3.2"]},
    "cash-register": {"tone": rr(3, 14, 18, 6.5) + " " + rr(5.5, 8, 13, 7), "fill": [rr(12.5, 3, 7, 4.5), circle(8.5, 11, 1), circle(11.5, 11, 1)],
                      "line": ["M10 17.2 h4"]},
    "donate": {"tone": circle(12, 12, 9), "fill": [mini_heart(12, 12.6, 1.35)]},
})

# ---- commerce (batch 12) ----
HEX = ICONS["package"]["tone"]

TRUCK = ICONS["truck"]

ICONS.update({
    "box-open": {"tone": rr(4.5, 9.5, 15, 11), "fill": ["M5.6 9.8 L4 7.2 h5.4 l1.6 2.6 Z", "M18.4 9.8 L20 7.2 h-5.4 l-1.6 2.6 Z"], "fill_soft": 2,
                 "line": ["M10 15.5 h4"]},
    "wishlist": {"tone": rr(3, 4, 18, 16), "fill": [mini_heart(15.2, 14.2)], "line": ["M7 9 h7", "M7 13 h3.5"]},
    "cart-minus": {**CART, "line": CART["line"] + ["M11.8 11 h3.6"]},
    "cart-x": {**CART, "line": CART["line"] + ["M12.3 9.7 l2.6 2.6", "M14.9 9.7 l-2.6 2.6"]},
    "bag-minus": {**BAG, "line": BAG["line"] + ["M9.5 15 h5"]},
    "bag-heart": {**BAG, "fill": [mini_heart(12, 15)]},
    "package-check": {"tone": HEX, "soft": 2, "line": ["M9.3 12.2 l2 2 l3.6 -3.8"]},
    "package-x": {"tone": HEX, "soft": 2, "line": ["M10 10 l4 4", "M14 10 l-4 4"]},
    "package-plus": {"tone": HEX, "soft": 2, "line": ["M12 9.5 v5", "M9.5 12 h5"]},
    "package-return": {"tone": HEX, "soft": 2, "line": ["M10.4 8.6 L8.4 10.6 l2 2", "M8.6 10.6 h4.6 a2.3 2.3 0 0 1 0 4.6 h-1.4"]},
    "label": {"tone": "M4 7 H14.5 L19.5 12 L14.5 17 H4 Z", "soft": 2, "fill": [circle(15, 12, 1.4)], "line": ["M6.5 10.5 h4.5", "M6.5 13.5 h3"]},
    "hanger": {"tone": "M12 11.5 L20 17.5 H4 Z", "soft": 2, "line": ["M12 10.5 V6.5 a1.75 1.75 0 0 1 3.5 0 v0.5"]},
    "card-reader": {"tone": rr(6, 3, 12, 18), "fill": [rr(8.5, 5.5, 7, 4.5), circle(10, 13.5, 1), circle(14, 13.5, 1), circle(10, 17, 1), circle(14, 17, 1)]},
    "parcel": {"tone": rr(3.5, 5.5, 17, 14.5), "fill": [rr(10.75, 5.5, 2.5, 6, 1.25)], "line": ["M13.5 16.5 h4"]},
})

# ---- communication (batch 12) ----
QMARK = "a1.8 1.8 0 1 1 2.5 1.7 c-0.5 0.2 -0.8 0.6 -0.8 1.1"

INBOX = rr(3, 4, 18, 16, 3.5)

TRAY = "M4 13.5 h3.5 l1.5 2.5 h6 l1.5 -2.5 h3.5"
