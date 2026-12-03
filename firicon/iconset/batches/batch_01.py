"""Icon drawings: the first icons."""
import math

from ..registry import ICONS
from ..shapes import STAR, circle, poly, rr


ICONS.update({
    "home": {"tone": "M5 10.4 L12 4.6 L19 10.4 V17.5 a2 2 0 0 1 -2 2 H7 a2 2 0 0 1 -2 -2 Z", "soft": 2,
             "line": ["M10 19.5 V16 a2 2 0 0 1 4 0 V19.5"]},
    "search": {"tone": circle(10.5, 10.5, 7.5),
               "line": ["M17.2 17.2 L20.2 20.2"], "line_width": 3},
    "bell": {"tone": "M6.5 10 a5.5 5.5 0 0 1 11 0 v3.6 l1.8 2.4 H4.7 l1.8 -2.4 Z", "soft": 2,
             "fill": ["M9.5 18.8 a2.5 2.5 0 0 0 5 0 Z"]},
    "user": {"tone": "M4 19.5 a5 5 0 0 1 5 -5 h6 a5 5 0 0 1 5 5 a1.5 1.5 0 0 1 -1.5 1.5 h-13 a1.5 1.5 0 0 1 -1.5 -1.5 Z",
             "fill": [circle(12, 7.5, 4)]},
    "heart": {"tone": "M12 19.5 C12 19.5 4 15 4 9.5 A4.1 4.1 0 0 1 12 7.6 "
                      "A4.1 4.1 0 0 1 20 9.5 C20 15 12 19.5 12 19.5 Z", "soft": 2,
              "line": ["M7.5 12 h2 l1.5 -2.5 l2 4.5 l1.5 -2 h2"]},
    "star": {"tone": poly(STAR), "soft": 2,
             "fill": [poly([(12 + (x - 12) * 0.42, 12.7 + (y - 12.7) * 0.42) for x, y in STAR])], "fill_soft": 1},
    "calendar": {"tone": rr(3.5, 5, 17, 15.5, 3.5),
                 "line": ["M8 3 v4", "M16 3 v4"],
                 "fill": [rr(13.5, 13, 4, 4, 1.2)]},
    "mail": {"tone": rr(3, 5, 18, 14, 3.5),
             "line": ["M7 9.5 l5 3.5 l5 -3.5"]},
    "chat": {"tone": "M6 4 h12 a3 3 0 0 1 3 3 v7 a3 3 0 0 1 -3 3 h-5.5 l-4.5 3.4 a0.6 0.6 0 0 1 -1 -0.5 "
                     "V17 H6 a3 3 0 0 1 -3 -3 V7 a3 3 0 0 1 3 -3 Z",
             "fill": [circle(8, 10.5, 1.2), circle(12, 10.5, 1.2), circle(16, 10.5, 1.2)]},
    "folder": {"tone": "M3 7.5 a3 3 0 0 1 3 -3 h3.2 a2 2 0 0 1 1.4 0.6 l0.8 0.8 a2 2 0 0 0 1.4 0.6 h5.2 a3 3 0 0 1 3 3 v8 a3 3 0 0 1 -3 3 H6 a3 3 0 0 1 -3 -3 Z",
               "line": ["M7 16.5 h4.5"]},
    "file": {"tone": "M8 3 H11.6 a1 1 0 0 1 1 1 V7 a2.2 2.2 0 0 0 2.2 2.2 H18 a1 1 0 0 1 1 1 V18 a3 3 0 0 1 -3 3 H8 a3 3 0 0 1 -3 -3 V6 a3 3 0 0 1 3 -3 Z M14.8 4.564 V6 a1 1 0 0 0 1 1 H17.344 A0.5 0.5 0 0 0 17.688 6.136 L15.645 4.201 A0.5 0.5 0 0 0 14.8 4.564 Z",
             "line": ["M8.5 13.2 h7", "M8.5 16.8 h4.5"]},
    "camera": {"tone": "M3 10 a3 3 0 0 1 3 -3 h1.4 l1.2 -1.8 a1.5 1.5 0 0 1 1.2 -0.7 h4.4 "
                       "a1.5 1.5 0 0 1 1.2 0.7 L16.6 7 H18 a3 3 0 0 1 3 3 v7 a3 3 0 0 1 -3 3 "
                       "H6 a3 3 0 0 1 -3 -3 Z",
               "line": [circle(12, 13.5, 3)],
               "fill": [circle(17.6, 10.3, 0.9)]},
    "image": {"tone": rr(3, 4, 18, 16, 3.5),
              "fill": [circle(8.5, 9, 1.8)],
              "line": ["M6.5 17 l4.5 -4.5 l2.5 2.5 l1.5 -1.5 l2.5 2.5"]},
    "lock": {"tone": rr(4, 10, 16, 11, 3.5),
             "line": ["M8 10 V7.5 a4 4 0 0 1 8 0 V10", "M12 15 v2.5"],
             "fill": [circle(12, 14.6, 1.6)]},
    "cloud-check": {"tone": "M7.8 18.2 a3.9 3.9 0 0 1 -0.5 -7.77 A5 5 0 0 1 16.8 8.9 A4.7 4.7 0 0 1 16.5 18.2 Z", "soft": 2,
                    "line": ["M9.5 14 l2 2 l3.5 -3.5"]},
    "trash": {"tone": "M6 8.5 h12 l-0.9 10.6 a2 2 0 0 1 -2 1.9 h-6.2 a2 2 0 0 1 -2 -1.9 Z",
              "soft": 2,
              "line": ["M4 6 h16", "M9.5 6 V4.5 a1 1 0 0 1 1 -1 h3 a1 1 0 0 1 1 1 V6",
                       "M10 11.8 v5.4", "M14 11.8 v5.4"]},
    "bookmark": {"tone": "M6 5 a2 2 0 0 1 2 -2 h8 a2 2 0 0 1 2 2 v14.6 a0.8 0.8 0 0 1 -1.3 0.6 "
                         "L12 16.5 l-4.7 3.7 A0.8 0.8 0 0 1 6 19.6 Z", "soft": 2,
                 "line": ["M9.5 7.5 h5"]},
    "clock": {"tone": circle(12, 12, 9),
              "line": ["M12 7.5 V12 l3 2"]},
    "map-pin": {"tone": "M12 20.4 S5.4 15 5.4 9.9 a6.6 6.6 0 0 1 13.2 0 C18.6 15 12 20.4 12 20.4 Z", "soft": 2,
                "fill": [circle(12, 9.9, 2.7)]},
    "play": {"tone": circle(12, 12, 9),
             "fill": ["M10.2 9 v6 l5 -3 Z"], "fill_soft": 2},
    "download": {"tone": rr(3, 14.5, 18, 6.5, 2.5),
                 "line": ["M12 3 v9.5", "M8 9 l4 4 l4 -4"]},
    "shield-check": {"tone": "M12 3.2 l6.8 2.8 v5.4 c0 4.4 -2.9 7.8 -6.8 9.4 "
                             "c-3.9 -1.6 -6.8 -5 -6.8 -9.4 V6 Z", "soft": 2,
                     "line": ["M9 12 l2 2 l4 -4"]},
    "bolt": {"tone": "M13.2 3 L5 13.6 h6.4 l-0.8 7.4 l8.4 -11 h-6.6 Z", "soft": 2,
             "fill": ["M11.4 13.6 L10.6 21 L19 10 H12.4 Z"], "fill_soft": 2},
    "globe": {"tone": circle(12, 12, 9),
              "line": ["M12 4.6 a3.4 7.4 0 0 1 0 14.8 a3.4 7.4 0 0 1 0 -14.8 Z", "M5.5 9 h13", "M5.5 15 h13"]},
    "chart": {"tone": rr(3, 3, 18, 18, 3.5),
              "line": ["M8 16.5 v-3", "M12 16.5 v-8", "M16 16.5 v-5.5"]},
    "wallet": {"tone": rr(3, 6.5, 18, 14) + " M6 4.9 a1.9 1.9 0 0 1 1.9 -1.9 h8.2 a1.9 1.9 0 0 1 1.9 1.9 a0.6 0.6 0 0 1 -0.6 0.6 H6.6 a0.6 0.6 0 0 1 -0.6 -0.6 Z",
               "fill": [rr(14.5, 11.3, 6.5, 4.6, 2.3)]},
    "gift": {"tone": rr(3, 8, 18, 4, 1.5) + " " + rr(4.5, 13, 15, 8, 2),
             "line": ["M12 8 V20",
                      "M12 8 C10 8 7.8 7.4 7.8 5.6 C7.8 3.8 10.2 4 12 8 Z",
                      "M12 8 C14 8 16.2 7.4 16.2 5.6 C16.2 3.8 13.8 4 12 8 Z"]},
    "flag": {"tone": "M6.5 4 h11 l-2.6 4.5 l2.6 4.5 h-11 Z", "soft": 2,
             "line": ["M5 3 V21"]},
    "sliders": {"tone_line": ["M4 7 H10.5", "M18.5 7 H20", "M4 17 H5.5", "M13.5 17 H20"],
                "fill": [circle(14.5, 7, 3), circle(9.5, 17, 3)]},
    "cart": {"tone": "M6.8 7.5 H20 a0.8 0.8 0 0 1 0.8 1 l-1.2 4.4 a2 2 0 0 1 -1.9 1.5 H8.3 Z",
             "soft": 2,
             "line": ["M3 3.8 h1.6 a1 1 0 0 1 1 0.8 l2.1 10.4 a1.5 1.5 0 0 0 1.5 1.2 h8.3"],
             "fill": [circle(9.5, 20, 1.5), circle(16.5, 20, 1.5)]},
})

def gear(cx=12, cy=12, ro=8, ri=6.2, teeth=8):
    pts = []
    for k in range(teeth):
        a = k * 2 * math.pi / teeth
        for da, r in ((-20, ri), (-10, ro), (10, ro), (20, ri)):
            t = a + math.radians(da)
            pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    return poly(pts)

def flake_ticks(r1=5.5, r2=7.8, spread=18):
    """The six small V ticks of a snowflake, one on each arm."""
    out = []
    for k in range(6):
        a = math.radians(90 + 60 * k)
        pt = lambda r, da: (12 + r * math.cos(a + math.radians(da)), 12 - r * math.sin(a + math.radians(da)))
        (x1, y1), (vx, vy), (x2, y2) = pt(r2, spread), pt(r1, 0), pt(r2, -spread)
        out.append(f"M{x1:.2f} {y1:.2f} L{vx:.2f} {vy:.2f} L{x2:.2f} {y2:.2f}")
    return out

def rays(cx=12, cy=12, r1=7.2, r2=8.6, n=8):
    out = []
    for k in range(n):
        t = k * 2 * math.pi / n
        c, s = math.cos(t), math.sin(t)
        out.append(f"M{cx + r1 * c:.2f} {cy + r1 * s:.2f} L{cx + r2 * c:.2f} {cy + r2 * s:.2f}")
    return out
