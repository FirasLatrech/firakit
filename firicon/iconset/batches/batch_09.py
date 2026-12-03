"""Icon drawings: users, communication, charts."""
from .batch_08 import DOLLAR_S, RECEIPT, WALLET
from ..registry import ICONS
from ..shapes import circle, rr


ICONS.update({
    "invoice": {"tone": rr(4.5, 3, 15, 18), "line": ["M8 7.5 h4", "M8 11 h8", "M8 14.5 h8", "M12.5 18 h3.5"]},
    "bitcoin": {"tone": circle(12, 12, 9),
                "line": ["M9.5 7.5 h3.5 a2.2 2.2 0 0 1 0 4.5 H9.5 V7.5", "M9.5 12 h4.2 a2.25 2.25 0 0 1 0 4.5 H9.5 V12",
                         "M11 5.8 v1.7", "M11 16.5 v1.7"]},
    "pound": {"tone": circle(12, 12, 9), "line": ["M15 8.6 a3 3 0 0 0 -5.5 1.6 V15.6 a2.2 2.2 0 0 1 -1 1.8 H15.5", "M8 12.6 h5"]},
    "yen": {"tone": circle(12, 12, 9), "line": ["M8.6 7 L12 12 L15.4 7", "M12 12 v5.6", "M9 12.6 h6", "M9 15.2 h6"]},
    "rupee": {"tone": circle(12, 12, 9), "line": ["M8.6 7.5 h6.8", "M8.6 10.4 h6.8", "M10 7.5 h1.4 a3 3 0 0 1 0 6 H8.6 l5.4 4.5"]},
    "piggy-bank": {"tone": "M5 11 a7 6 0 0 1 12.5 -2.5 L20 8 v4 l-1.5 0.5 a6.5 6 0 0 1 -2.5 3.8 V18.5 h-2.5 v-1.6 "
                           "a7 7 0 0 1 -3 0 v1.6 H8 v-2.5 A6.5 6 0 0 1 5 11 Z", "soft": 2,
                   "fill": [circle(15.8, 10.2, 1), circle(11.2, 3.6, 1.4)], "line": ["M9.6 7.8 h3.2"]},
    "scale": {"tone": "M2.5 13 h6 a3 3 0 0 1 -6 0 Z M15.5 13 h6 a3 3 0 0 1 -6 0 Z",
              "line": ["M12 4 v15.5", "M8 20.5 h8", "M5 7 h14", "M5.5 7.5 V12", "M18.5 7.5 V12"]},
    "banknote": {"tone": rr(2.5, 6, 19, 12), "fill": [circle(12, 12, 2.4), circle(6.2, 12, 1), circle(17.8, 12, 1)]},
    "wallet-plus": {"tone": WALLET, "line": ["M12 10.6 v6", "M9 13.6 h6"]},
    "card-plus": {"tone": rr(2.5, 5, 19, 14), "line": ["M3.5 9.5 h17", "M16 12.8 v4", "M14 14.8 h4"]},
    "receipt-percent": {"tone": RECEIPT, "soft": 2, "fill": [circle(9.6, 8.8, 1.1), circle(14.4, 13.6, 1.1)],
                        "line": ["M9 14.2 l6 -6"]},
    "exchange": {"tone": circle(12, 12, 9),
                 "line": ["M7.6 10.2 a4.8 4.8 0 0 1 8.4 -2.4", "M16.4 5.4 v2.8 h-2.8",
                          "M16.4 13.8 a4.8 4.8 0 0 1 -8.4 2.4", "M7.6 18.6 v-2.8 h2.8"]},
    "gem": {"tone": "M7 3.5 h10 l4 5.5 L12 20.5 L3 9 Z", "soft": 2, "line": ["M3.6 9 h16.8", "M9.2 9 L12 19.4 L14.8 9"]},
    "gold": {"tone": "M4 19.5 L5.2 15.5 h4.1 l1.2 4 Z M13.5 19.5 L14.7 15.5 h4.1 l1.2 4 Z", "soft": 2,
             "fill": ["M8.5 12.5 L9.7 8.5 h4.6 l1.2 4 Z"], "fill_soft": 2},
    "candlestick": {"tone": rr(4.5, 7, 5, 9), "fill": [rr(14.5, 9.5, 5, 6)],
                    "line": ["M7 3.8 v3.2", "M7 16 v4.2", "M17 5.6 v3.9", "M17 15.5 v3.7"]},
    "atm": {"tone": rr(4, 3, 16, 13) + " " + rr(8.5, 17.5, 7, 4), "fill": [rr(7, 5.5, 10, 4.5), circle(12, 19.5, 1)], "line": ["M7.5 13 h9"]},
    "money-bag": {"tone": "M9 7.4 h6 l1 1.3 c3 1.5 4.5 4.5 4.5 7.5 a4.3 4.3 0 0 1 -4.3 4.3 H7.8 a4.3 4.3 0 0 1 -4.3 -4.3 "
                          "c0 -3 1.5 -6 4.5 -7.5 Z", "soft": 2,
                  "line": ["M9 7.4 L7.6 3.6 h8.8 L15 7.4", "M14 12.4 a2 1.6 0 0 0 -2 -1.3 a1.5 1.5 0 0 0 0 3 a1.5 1.5 0 0 1 0 3 a2 1.6 0 0 1 -2 -1.3"]},
    "transfer": {"tone": rr(3, 3, 18, 18), "line": ["M7 9.5 h10", "M14 6.5 l3 3 l-3 3", "M17 14.5 H7", "M10 11.5 l-3 3 l3 3"]},
    "dollar-square": {"tone": rr(3, 3, 18, 18), "line": [DOLLAR_S, "M12 6 v1.8", "M12 15.8 V18"]},
    "coin-stack": {"tone": rr(3.5, 11, 8, 3.5, 1.75) + " " + rr(3.5, 15.5, 8, 3.5, 1.75) + " " + rr(12.5, 15.5, 8, 3.5, 1.75),
                   "fill": [rr(3.5, 6.5, 8, 3.5, 1.75), rr(12.5, 11, 8, 3.5, 1.75)]},
})

# ---- users (batch 6) ----
TORSO = "M2.5 19.5 a5 5 0 0 1 5 -5 h4 a5 5 0 0 1 5 5 a1.5 1.5 0 0 1 -1.5 1.5 h-11 a1.5 1.5 0 0 1 -1.5 -1.5 Z"

HEAD = circle(9.5, 8, 4)

ICONS.update({
    "user-minus": {"tone": TORSO, "fill": [HEAD], "line": ["M16 9 h5"]},
    "user-x": {"tone": TORSO, "fill": [HEAD], "line": ["M16.5 7 l4 4", "M20.5 7 l-4 4"]},
    "user-search": {"tone": TORSO, "fill": [HEAD], "line": [circle(18, 8.5, 2.5), "M19.9 10.4 l1.6 1.6"]},
    "user-lock": {"tone": TORSO, "fill": [HEAD, rr(15.5, 9, 6, 4.6)], "line": ["M16.8 9 v-1 a1.7 1.7 0 0 1 3.4 0 v1"]},
    "user-heart": {"tone": TORSO, "fill": [HEAD, "M18.5 12 c-1.6 -1 -2.8 -2 -2.8 -3.3 a1.5 1.5 0 0 1 2.8 -0.7 "
                                                 "a1.5 1.5 0 0 1 2.8 0.7 c0 1.3 -1.2 2.3 -2.8 3.3 Z"]},
    "user-edit": {"tone": TORSO, "fill": [HEAD], "line": ["M16.5 11.5 l4 -4"]},
    "user-square": {"tone": rr(3, 3, 18, 18), "fill": [circle(12, 9.5, 2.8)], "line": ["M7.5 17 a4.5 4 0 0 1 9 0"]},
    "contact": {"tone": rr(5, 3, 14, 18), "fill": [circle(12, 10, 2.4)],
                "line": ["M8.5 16.5 a3.5 3 0 0 1 7 0", "M3.5 8 h1", "M3.5 12 h1", "M3.5 16 h1"]},
    "team": {"tone": circle(5.5, 9.5, 2.3) + " " + circle(18.5, 9.5, 2.3) +
                     " M7 19.5 a5 5 0 0 1 10 0 a1.5 1.5 0 0 1 -1.5 1.5 h-7 a1.5 1.5 0 0 1 -1.5 -1.5 Z",
             "fill": [circle(12, 8, 3.5)]},
    "id-badge": {"tone": rr(5, 5, 14, 16), "fill": [circle(12, 11.5, 2.4), rr(9.5, 2.5, 5, 4.5)],
                 "line": ["M8.8 17.5 a3.2 2.8 0 0 1 6.4 0"]},
    "thumbs-down": {**ICONS["thumbs-up"], "transform": "matrix(1 0 0 -1 0 24)"},
})

# ---- communication (batch 6) ----
PHONE = ICONS["phone"]["tone"]

MAIL = rr(3, 5, 18, 14)

BUBBLE = ICONS["chat"]["tone"]

ICONS.update({
    "phone-off": {"tone": PHONE, "line": ["M5.6 5.6 L18.4 18.4"]},
    "phone-incoming": {"tone": PHONE, "line": ["M20.5 3.5 l-5 5", "M15.5 4.5 v4 h4"]},
    "phone-outgoing": {"tone": PHONE, "line": ["M15.5 8.5 l5 -5", "M16.5 3.5 h4 v4"]},
    "voicemail": {"tone": circle(7, 12, 4) + " " + circle(17, 12, 4), "fill": [circle(7, 12, 1.3), circle(17, 12, 1.3)],
                  "line": ["M7 16 h10"]},
    "mail-plus": {"tone": MAIL, "line": ["M12 9 v6", "M9 12 h6"]},
    "mail-check": {"tone": MAIL, "line": ["M9 12 l2 2 l4 -4"]},
    "mail-x": {"tone": MAIL, "line": ["M9.8 9.8 l4.4 4.4", "M14.2 9.8 l-4.4 4.4"]},
    "chat-plus": {"tone": BUBBLE, "line": ["M12 7.5 v6", "M9 10.5 h6"]},
    "chat-check": {"tone": BUBBLE, "line": ["M9 10.5 l2 2 l4 -4"]},
    "chat-x": {"tone": BUBBLE, "line": ["M9.8 8.3 l4.4 4.4", "M14.2 8.3 l-4.4 4.4"]},
    "chats": {"tone": "M5 3.5 h9 a2.5 2.5 0 0 1 2.5 2.5 v5 a2.5 2.5 0 0 1 -2.5 2.5 H8 l-3 2.5 V13.4 A2.5 2.5 0 0 1 2.5 11 V6 A2.5 2.5 0 0 1 5 3.5 Z",
              "fill": ["M12.5 11 h6.5 a2.5 2.5 0 0 1 2.5 2.5 v3.5 a2.5 2.5 0 0 1 -2.5 2.5 v1.8 l-2.6 -1.8 h-3.9 a2.5 2.5 0 0 1 -2.5 -2.5 v-3.5 a2.5 2.5 0 0 1 2.5 -2.5 Z"]},
    "broadcast": {"tone": circle(12, 12, 9), "fill": [circle(12, 12, 2)],
                  "line": ["M8.5 8.5 a5 5 0 0 0 0 7", "M15.5 8.5 a5 5 0 0 1 0 7"]},
    "video-call": {"tone": rr(2.5, 6, 13, 12),
                   "fill": ["M17.5 10.2 l3 -2 a0.6 0.6 0 0 1 1 0.5 v6.6 a0.6 0.6 0 0 1 -1 0.5 l-3 -2 Z"],
                   "line": ["M9 9.5 v5", "M6.5 12 h5"]},
})

# ---- charts (batch 6) ----
ICONS.update({
    "line-chart": {"tone": rr(3, 3, 18, 18), "line": ["M7 14.5 l3 -3.5 l3 2.5 l4 -5"]},
    "area-chart": {"tone": "M4.5 19 v-4 l4.5 -5 l4 3.5 l6.5 -7 V19 Z", "soft": 2, "line": ["M4.5 9.5 l4.5 -5 l4 3.5 l2.5 -2.7"]},
    "bar-chart-horizontal": {"tone": rr(4, 4.5, 9, 4, 2) + " " + rr(4, 15.5, 12, 4, 2), "fill": [rr(4, 10, 16, 4, 2)]},
    "scatter": {"tone": rr(3, 3, 18, 18),
                "fill": [circle(8, 15, 1.4), circle(11, 10.5, 1.4), circle(15, 13, 1.4), circle(16, 8, 1.4)]},
    "funnel-chart": {"tone": rr(3, 4, 18, 4, 2) + " " + rr(6, 10, 12, 4, 2), "fill": [rr(9, 16, 6, 4, 2)]},
    "gauge": {"tone": "M3 16 a9 9 0 0 1 18 0 a1.5 1.5 0 0 1 -1.5 1.5 h-15 a1.5 1.5 0 0 1 -1.5 -1.5 Z",
              "fill": [circle(12, 15, 1.6)], "line": ["M12 15 l3.5 -4.5"]},
    "kanban": {"tone": rr(3, 3, 18, 18), "fill": [rr(6.5, 6.5, 4.5, 11), rr(13, 6.5, 4.5, 6.5)]},
    "table": {"tone": rr(3, 4, 18, 16), "line": ["M4 9.5 h16", "M4 14.5 h16", "M10 5 v14"]},
    "gantt": {"tone": rr(3, 3, 18, 18), "line": ["M7 8.5 h5", "M10 12 h7", "M8 15.5 h5"]},
    "presentation": {"tone": rr(3, 4, 18, 12), "line": ["M8 11.5 l2.5 -2.5 l2 1.5 l3 -3", "M12 16.5 v1.5", "M8.5 20.5 l3.5 -2.5 l3.5 2.5"]},
    "sigma": {"tone": rr(3, 3, 18, 18), "line": ["M15.5 8 H8.5 l4 4 l-4 4 h7"]},
    "heatmap": {"tone": rr(3, 3, 18, 18), "fill": [rr(6.5, 6.5, 4.5, 4.5), rr(13, 13, 4.5, 4.5), circle(15.25, 8.75, 1.3), circle(8.75, 15.25, 1.3)]},
    "percent-square": {"tone": rr(3, 3, 18, 18), "fill": [circle(9, 9, 1.5), circle(15, 15, 1.5)], "line": ["M15 8.5 l-6 7"]},
})
