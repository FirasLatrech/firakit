"""Icon drawings: health, travel, nature, development."""
from .batch_03 import CLOUD, PAGE
from .batch_04 import SMALL_CLOUD
from .batch_09 import BUBBLE, MAIL, PHONE
from .batch_12 import INBOX, QMARK, TRAY, TRUCK, mini_heart
from ..registry import ICONS
from ..shapes import circle, rr


ICONS.update({
    "mailbox": {"tone": "M7.5 6.5 h9 a4.5 4.5 0 0 1 4.5 4.5 V14.5 a3 3 0 0 1 -3 3 H6 a3 3 0 0 1 -3 -3 V11 a4.5 4.5 0 0 1 4.5 -4.5 Z",
                "line": ["M7.5 12 h6", "M17.5 10.5 V3.5 h-2.5", "M12 18.7 v2.3"]},
    "inbox-down": {"tone": INBOX, "line": [TRAY, "M12 6.5 v4.5", "M10 9.2 l2 2 l2 -2"]},
    "inbox-up": {"tone": INBOX, "line": [TRAY, "M12 11.5 V7", "M10 8.8 l2 -2 l2 2"]},
    "translate": {"tone": rr(3, 3, 18, 18),
                  "line": ["M6.5 8.5 h5.5", "M9.2 7 v1.5", "M11 8.5 c-0.6 2.6 -2 4.2 -4.5 5.3", "M12.8 17 l2.6 -6 l2.6 6", "M13.8 15 h3.2"]},
    "chat-heart": {"tone": BUBBLE, "fill": [mini_heart(12, 10.6)]},
    "chat-question": {"tone": BUBBLE, "fill": [circle(12, 13.6, 1.05)], "line": ["M10.3 8.2 " + QMARK]},
    "chat-alert": {"tone": BUBBLE, "fill": [circle(12, 13.6, 1.1)], "line": ["M12 7.3 v3.4"]},
    "chat-off": {"tone": BUBBLE, "line": ["M6.5 6.2 L17.5 14.8"]},
    "chat-text": {"tone": BUBBLE, "line": ["M8 8.5 h8", "M8 12.5 h5"]},
    "chat-voice": {"tone": BUBBLE, "line": ["M8 9.5 v2", "M10.7 8 v5", "M13.3 9 v3", "M16 8.5 v4"]},
    "mail-heart": {"tone": MAIL, "fill": [mini_heart(12, 12)]},
    "mail-warning": {"tone": MAIL, "fill": [circle(12, 15.3, 1.1)], "line": ["M12 8.6 v3.6"]},
    "phone-missed": {"tone": PHONE, "line": ["M15.5 4 l4.5 4.5", "M20 4 l-4.5 4.5"]},
    "phone-plus": {"tone": PHONE, "line": ["M17.5 3.5 v5.5", "M14.8 6.2 h5.5"]},
    "newspaper": {"tone": rr(3, 4, 18, 16), "fill": [rr(6, 7.5, 5, 5)], "line": ["M13.5 8.5 h4.5", "M13.5 12 h4.5", "M6.5 16 h11.5"]},
    "sticky-note": {"tone": "M7 4 h10 a2 2 0 0 1 2 2 v6.5 l-6.5 6.5 H7 a2 2 0 0 1 -2 -2 V6 a2 2 0 0 1 2 -2 Z", "soft": 2,
                    "fill": ["M14 14 H17.5 L14 17.5 Z"], "fill_soft": 2, "line": ["M8 8 h7", "M8 11.5 h3"]},
})

# ---- health (batch 12) ----
ICONS.update({
    "syringe": {"tone": rr(7, 9, 10, 6), "rotate": -45, "line": ["M3 12 h4", "M17 12 h3.5", "M20.5 9.8 v4.4", "M10.5 10 v1.6", "M13.5 10 v1.6"]},
    "brain": {"tone": " ".join([circle(9, 8.5, 4.5), circle(15, 8.5, 4.5), circle(8, 14, 4.5), circle(16, 14, 4.5), circle(12, 16, 4)]),
              "line": ["M12 7.3 V18", "M9.5 9 a2.5 2.5 0 0 1 -2.5 2.5", "M14.5 9 a2.5 2.5 0 0 0 2.5 2.5", "M9.5 16.5 a2.5 2.5 0 0 0 -2.5 -2.5", "M14.5 16.5 a2.5 2.5 0 0 1 2.5 -2.5"]},
    "bone": {"tone": "M6 10 v4 h12 v-4 Z " + " ".join([circle(5, 9.4, 2.6), circle(5, 14.6, 2.6), circle(19, 9.4, 2.6), circle(19, 14.6, 2.6)]),
             "rotate": -45, "line": ["M9.5 12 h5"]},
    "lungs": {"tone": "M10 9 C7 9.5 4 13 4 17.5 a1.8 1.8 0 0 0 1.8 1.8 C8 19.3 10 18.3 10 16 Z "
                      "M14 9 C17 9.5 20 13 20 17.5 a1.8 1.8 0 0 1 -1.8 1.8 C16 19.3 14 18.3 14 16 Z", "soft": 2,
              "line": ["M12 4.5 V9 c0 2 -1.5 3 -3 3.5", "M12 9 c0 2 1.5 3 3 3.5"]},
    "mask": {"tone": rr(5.5, 7.5, 13, 9.5),
             "line": ["M8.5 10.5 h7", "M8.5 14 h7", "M5.5 9.5 C3 9.5 3 15 5.5 15", "M18.5 9.5 C21 9.5 21 15 18.5 15"]},
    "ecg": {"tone": rr(2.5, 4, 19, 13), "line": ["M5.5 10.5 h3 l1.5 -3 l2.5 6 l1.5 -3 h4.5", "M12 17 v3.5", "M8 20.5 h8"]},
    "ambulance": {**TRUCK, "line": ["M8.2 8 v5", "M5.7 10.5 h5"]},
    "medicine-bottle": {"tone": rr(5.5, 7, 13, 14), "fill": [rr(4.5, 3, 15, 4.5)], "line": ["M12 12 v5", "M9.5 14.5 h5"]},
    "test-tube": {"tone": "M8.5 4 h7 v12.5 a3.5 3.5 0 0 1 -7 0 Z", "rotate": 30,
                  "fill": ["M8.5 12 h7 v4.5 a3.5 3.5 0 0 1 -7 0 Z"], "line": ["M7 4 h10"]},
    "blood-drop": {"tone": ICONS["droplet"]["tone"], "soft": 2, "line": ["M12 11.5 v5", "M9.5 14 h5"]},
    "file-medical": {"tone": PAGE, "line": ["M8.5 15 h1.8 l1.2 -2.5 l1.6 4.5 l1.1 -2 h1.2"]},
})

# ---- travel (batch 13) ----
CAR = ICONS["car"]

ICONS.update({
    "concierge-bell": {"tone": "M5.5 15.5 a6.5 6.5 0 0 1 13 0 Z", "soft": 2, "fill": [circle(12, 6, 1.4)], "line": ["M3.5 19.5 h17"]},
    "taxi": {**CAR, "fill": CAR["fill"] + [rr(9.5, 3, 5, 3.2)]},
    "backpack": {"tone": "M5.5 11 a6.5 5 0 0 1 13 0 v7 a3 3 0 0 1 -3 3 h-7 a3 3 0 0 1 -3 -3 Z", "fill": [rr(8.5, 13.5, 7, 4.5)],
                 "line": ["M10 6 V4.5 a1 1 0 0 1 1 -1 h2 a1 1 0 0 1 1 1 V6"]},
    "bridge": {"tone": rr(2.5, 13.5, 19, 3.5, 1.75),
               "line": ["M7.5 5.5 V19.5", "M16.5 5.5 V19.5", "M7.5 6.5 c2 5 7 5 9 0", "M7.5 6.5 L3.5 12", "M16.5 6.5 L20.5 12"]},
    "lighthouse": {"tone": "M10.2 10 h3.6 l1.2 9.5 h-6 Z", "soft": 2, "fill": [rr(9.5, 4, 5, 5)],
                   "line": ["M10.5 14.5 h3", "M17.5 6 l2.5 -1", "M6.5 6 l-2.5 -1"]},
    "sailboat": {"tone": "M11 6 V14.5 H6.5 Z M13.5 8.5 V14.5 H17 Z", "soft": 2, "fill": ["M5 18 h14 l-1.8 2 H6.8 Z"], "fill_soft": 2},
    "steering-wheel": {"tone": circle(12, 12, 9), "fill": [circle(12, 12, 2.2)], "line": ["M5 12 h4.5", "M14.5 12 h4.5", "M12 14.5 v4.5"]},
    "road": {"tone": "M9.5 5 h5 l3.5 14 H6 Z", "soft": 2, "line": ["M12 6.5 v2", "M12 11 v2", "M12 15.5 v2"]},
    "hot-air-balloon": {"tone": "M12 4 a6 6 0 0 1 6 6 c0 3 -2.5 5 -4 6.5 h-4 C8.5 15 6 13 6 10 a6 6 0 0 1 6 -6 Z", "soft": 2,
                        "fill": [rr(10, 18.5, 4, 3)], "line": ["M10.3 5.8 c-1.3 3 -1 6.5 0.5 9.5", "M13.7 5.8 c1.3 3 1 6.5 -0.5 9.5"]},
    "binoculars": {"tone": rr(3, 9, 7.5, 11.5) + " " + rr(13.5, 9, 7.5, 11.5), "fill": [rr(4.5, 4.5, 4.5, 4.5), rr(15, 4.5, 4.5, 4.5)],
                   "line": ["M10.5 13 h3"]},
    "life-buoy": {"tone": circle(12, 12, 9), "line": [circle(12, 12, 3.5), "M7 7 l2 2", "M17 7 l-2 2", "M7 17 l2 -2", "M17 17 l-2 -2"]},
    "locate": {"tone": circle(12, 12, 6.5), "fill": [circle(12, 12, 2.2)], "line": ["M12 3 v2.5", "M12 18.5 v2.5", "M3 12 h2.5", "M18.5 12 h2.5"]},
})

# ---- nature (batch 13) ----
ICONS.update({
    "mushroom": {"tone": "M5 11.5 a7 6.5 0 0 1 14 0 Z", "soft": 2, "fill": [rr(9.5, 11.5, 5, 8.5), circle(9, 8.5, 1.1), circle(14, 7.5, 1.1)]},
    "planet": {"tone": circle(12, 12, 6), "line": ["M3.35 15.15 a9.2 3 -20 0 0 17.3 -6.3"]},
    "butterfly": {"tone": " ".join([circle(7.5, 9, 4), circle(16.5, 9, 4), circle(8.5, 16, 3.2), circle(15.5, 16, 3.2)]),
                  "line": ["M12 7.5 v10", "M12 7 l-1.8 -2.5", "M12 7 l1.8 -2.5"]},
    "volcano": {"tone": "M9.5 10 h5 l4.5 9 H5 Z", "soft": 2, "fill": [circle(10, 5.5, 1.2), circle(13.6, 4, 1.4)],
                "line": ["M12 10.5 v3"]},
    "cloud-snow": {"tone": SMALL_CLOUD, "soft": 2, "fill": [circle(8.5, 18.6, 1.1), circle(12, 19.8, 1.1), circle(15.5, 18.6, 1.1)]},
    "cloud-fog": {"tone": SMALL_CLOUD, "soft": 2, "line": ["M7 18 h10", "M9 20.8 h6"]},
    "cloud-off": {"tone": CLOUD, "soft": 2, "line": ["M4.5 4.5 L19 20"]},
    "tornado": {"tone": rr(3.5, 4, 17, 3.6, 1.8) + " " + rr(8, 14, 7.5, 3.6, 1.8), "fill": [rr(7, 9, 12, 3.6, 1.8), rr(11.5, 19, 3.6, 2.6, 1.3)]},
    "eclipse": {"tone": circle(10.5, 12, 7.5), "fill": [circle(14.5, 12, 6)]},
    "tulip": {"tone": "M7 6 l2.5 2 L12 5 l2.5 3 L17 6 v4 a5 5 0 0 1 -10 0 Z", "soft": 2,
              "line": ["M12 13 v7.5", "M12 19.5 c0.3 -1.8 1.6 -2.8 3.5 -2.8"]},
    "egg": {"tone": "M12 3.5 c3.5 0 6.5 5 6.5 9.5 a6.5 6.5 0 0 1 -13 0 C5.5 8.5 8.5 3.5 12 3.5 Z",
            "line": ["M8.8 10.5 c0.2 -1.8 1 -3 2.2 -3.8"]},
    "cat": {"tone": "M5 6 l3.5 2.5 q3.5 -1.3 7 0 L19 6 v7.5 c0 3.8 -3.2 6 -7 6 s-7 -2.2 -7 -6 Z", "soft": 2,
            "fill": [circle(9.5, 12.5, 1.1), circle(14.5, 12.5, 1.1)], "line": ["M11 15.5 l1 1 l1 -1"]},
    "cherry": {"tone": circle(7.5, 16.5, 3.8) + " " + circle(16.5, 15.5, 3.8),
               "line": ["M7.5 13.7 c0.5 -4.5 3 -7.5 7 -9.2", "M16.5 12.7 c0 -3 -0.6 -5.5 -2 -8.2"]},
    "plant-pot": {"tone": "M7.5 15 h9 l-1 5 h-7 Z", "soft": 2,
                  "line": ["M12 14 V7.5", "M12 10.5 c-2.5 0 -4 -1.3 -4 -4", "M12 8.5 c0 -2 1.3 -3.5 4 -3.5"]},
})

# ---- development (batch 13) ----
BOX = rr(3, 3, 18, 18)

ICONS.update({
    "cloud-code": {"tone": CLOUD, "soft": 2, "line": ["M10 11.5 l-2 2 l2 2", "M14 11.5 l2 2 l-2 2"]},
    "git-fork": {"tone": circle(6.5, 6, 2.5) + " " + circle(17.5, 6, 2.5), "fill": [circle(12, 18, 2.5)],
                 "line": ["M6.5 8.5 v1 a3 3 0 0 0 3 3 h5 a3 3 0 0 0 3 -3 v-1", "M12 12.5 v3"]},
    "variable": {"tone": BOX, "line": ["M8 7.5 c-1.5 2.5 -1.5 6.5 0 9", "M16 7.5 c1.5 2.5 1.5 6.5 0 9", "M10.5 10.5 l3 3", "M13.5 10.5 l-3 3"]},
    "brackets": {"tone": BOX, "line": ["M9.5 7.5 H7.5 v9 h2", "M14.5 7.5 h2 v9 h-2"]},
    "code-slash": {"tone": rr(3, 4, 18, 16), "line": ["M9 9.5 L6.5 12 L9 14.5", "M15 9.5 l2.5 2.5 l-2.5 2.5", "M13 8.5 l-2 7"]},
    "robot": {"tone": rr(4, 8, 16, 12), "fill": [circle(9, 13.5, 1.4), circle(15, 13.5, 1.4), circle(12, 4.2, 1.5)],
              "line": ["M12 5.5 v2.5", "M10 17 h4"]},
    "workflow": {"tone": rr(3, 3, 7, 7) + " " + rr(14, 14, 7, 7), "line": ["M10 6.5 h4.5 a3 3 0 0 1 3 3 V14"]},
    "sitemap": {"tone": rr(8.5, 3, 7, 6), "fill": [rr(2.5, 15.5, 5.5, 5.5), rr(9.25, 15.5, 5.5, 5.5), rr(16, 15.5, 5.5, 5.5)],
                "line": ["M12 9 v6.5", "M5.25 15.5 v-1 a2 2 0 0 1 2 -2 h9.5 a2 2 0 0 1 2 2 v1"]},
    "component": {"tone": "M12 4.5 l2 2 l-2 2 l-2 -2 Z M12 15.5 l2 2 l-2 2 l-2 -2 Z", "soft": 2,
                  "fill": ["M6.5 10 l2 2 l-2 2 l-2 -2 Z", "M17.5 10 l2 2 l-2 2 l-2 -2 Z"], "fill_soft": 2},
    "cookie": {"tone": circle(12, 12, 9), "fill": [circle(9, 9, 1.3), circle(14.5, 10.5, 1.1), circle(10, 14.5, 1.2), circle(15, 15.5, 1.2)]},
    "firewall": {"tone": rr(3, 4, 18, 16), "line": ["M4 9.5 h16", "M4 14.5 h16", "M12 5 V9.5", "M8 9.5 v5", "M16 9.5 v5", "M12 14.5 V19"]},
    "flask": {"tone": "M10 4.5 h4 v5 l4.5 9.5 H5.5 l4.5 -9.5 Z", "soft": 2, "line": ["M8 4 h8", "M8.5 15.5 h7"]},
})
