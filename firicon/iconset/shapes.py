"""Shared shape helpers."""
import math



TONE_OPACITY = 0.4

def circle(cx, cy, r):
    return f"M{cx - r} {cy} a{r} {r} 0 1 0 {2 * r} 0 a{r} {r} 0 1 0 {-2 * r} 0 Z"

R_LG, R_MD, R_SM = 3, 2, 1.5   # corner radius by the shape's short side: >=11, >=6, smaller

def rr(x, y, w, h, r=None):
    """Rounded rectangle on the set's radius scale; a pill (r = half the short side) stays a pill."""
    m = min(w, h)
    if r is None or abs(r - m / 2) > 0.01:
        r = R_LG if m >= 11 else R_MD if m >= 6 else R_SM
    return (f"M{x + r} {y} h{w - 2 * r} a{r} {r} 0 0 1 {r} {r} v{h - 2 * r} "
            f"a{r} {r} 0 0 1 {-r} {r} h{-(w - 2 * r)} a{r} {r} 0 0 1 {-r} {-r} "
            f"v{-(h - 2 * r)} a{r} {r} 0 0 1 {r} {-r} Z")

def star_points(cx=12, cy=12.7, ro=8.6, ri=3.9, n=5):
    pts = []
    for i in range(n * 2):
        r = ro if i % 2 == 0 else ri
        a = -math.pi / 2 + i * math.pi / n
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts

def poly(pts):
    return "M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in pts) + " Z"

STAR = star_points()
