"""Turns an icon description into SVG."""
import json
import re

from .registry import ROOT
from .shapes import TONE_OPACITY


# Centering nudges (dx, dy), measured from the rendered icons; refresh after any geometry change.
_SHIFT_FILE = ROOT / "icons" / "shift.json"

SHIFT = {k: tuple(v) for k, v in json.loads(_SHIFT_FILE.read_text()).items()} if _SHIFT_FILE.exists() else {}

def _tidy(d):
    """Round long floats (1.9000000000000004 -> 1.9) in path data."""
    return re.sub(r"-?\d+\.\d{4,}", lambda m: f"{float(m.group()):.3f}".rstrip("0").rstrip("."), d)

# outline and solid can still be generated (add them back here); the set ships two-tone only for now
STYLES = ("two-tone",)

_DOT = re.compile(r"^M-?[\d.]+ -?[\d.]+ a([\d.]+) [\d.]+ 0 1 0")

def _is_dot(d):
    """A small round detail (r <= 2) stays a filled dot in every style."""
    m = _DOT.match(d)
    return bool(m) and float(m.group(1)) <= 2

def _lines(icon, colour="currentColor", width=None, opacity=None):
    out = ""
    if icon.get("line"):
        w = width or icon.get("line_width", 2)
        lines = "".join(f'<path d="{d}"/>' for d in icon["line"])
        op = f' opacity="{opacity}"' if opacity else ""
        out += (f'<g fill="none" stroke="{colour}" stroke-width="{w}" stroke-linecap="round" '
                f'stroke-linejoin="round"{op}>{lines}</g>')
    return out

def _tone_line(icon, colour="currentColor", opacity=None):
    if not icon.get("tone_line"):
        return ""
    tl = "".join(f'<path d="{d}"/>' for d in icon["tone_line"])
    op = f' opacity="{opacity}"' if opacity else ""
    return (f'<g fill="none" stroke="{colour}" stroke-width="2" stroke-linecap="round" '
            f'stroke-linejoin="round"{op}>{tl}</g>')

def _fills(icon, colour="currentColor"):
    fsoft = icon.get("fill_soft")
    attr = f' stroke="{colour}" stroke-width="{fsoft}" stroke-linejoin="round"' if fsoft else ""
    return "".join(f'<path d="{d}" fill="{colour}"{attr}/>' for d in icon.get("fill", []))

def _tone(icon, colour="currentColor", opacity=None):
    if not icon.get("tone"):
        return ""
    soft = icon.get("soft")
    attr = f' stroke="{colour}" stroke-width="{soft}" stroke-linejoin="round"' if soft else ""
    op = f' opacity="{opacity}"' if opacity else ""
    return f'<path d="{icon["tone"]}" fill="{colour}"{op}{attr}/>'

def body_of(icon, style, name):
    if style == "two-tone":
        return (_tone(icon, opacity=TONE_OPACITY) + _tone_line(icon, opacity=TONE_OPACITY)
                + _fills(icon) + _lines(icon))

    if style == "outline":
        # every shape becomes a 2px line that sits INSIDE the same silhouette as two-tone and solid:
        # soft shapes (silhouette = path + 1) take a centred 2px stroke; plain shapes an inner stroke
        # (a 4px stroke clipped to the shape). Small round details stay dots.
        defs, parts = "", ""
        stroke = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"'

        def ring(d, soft, key):
            nonlocal defs
            if soft:
                return f'<path d="{d}" {stroke} stroke-width="2"/>'
            cid = f"{name}-{key}"
            defs += f'<clipPath id="{cid}"><path d="{d}"/></clipPath>'
            return f'<path d="{d}" {stroke} stroke-width="4" clip-path="url(#{cid})"/>'

        if icon.get("tone") and icon.get("outline_tone") is not False:
            parts += ring(icon["tone"], icon.get("soft"), "ol")
        if icon.get("outline_fill") is not False:
            for k, d in enumerate(icon.get("fill", [])):
                parts += (f'<path d="{d}" fill="currentColor"/>' if _is_dot(d)
                          else ring(d, icon.get("fill_soft"), f"of{k}"))
        out = parts + _tone_line(icon) + _lines(icon)
        return (f"<defs>{defs}</defs>" if defs else "") + out

    # solid: the body at full strength with the details cut out of it (2px gaps);
    # details that sit outside the body stay solid. (tone - details) + (details - tone)
    if not icon.get("tone") or icon.get("solid") == "union":
        return _tone(icon) + _tone_line(icon) + _fills(icon) + _lines(icon)
    a, b = f"{name}-cut", f"{name}-out"
    box = 'maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32"'
    white = '<rect x="-4" y="-4" width="32" height="32" fill="#fff"/>'
    details_black = _tone_line(icon, "#000") + _fills(icon, "#000") + _lines(icon, "#000")
    tone_black = _tone(icon, "#000")
    details = _tone_line(icon) + _fills(icon) + _lines(icon)
    return (f'<defs><mask id="{a}" {box}>{white}{details_black}</mask>'
            f'<mask id="{b}" {box}>{white}{tone_black}</mask></defs>'
            f'<g mask="url(#{a})">{_tone(icon)}</g><g mask="url(#{b})">{details}</g>')

def svg(icon, size=24, name=None, style="two-tone"):
    body = body_of(icon, style, name or "i")
    defs = ""
    if body.startswith("<defs>"):
        cut = body.index("</defs>") + len("</defs>")
        defs, body = body[:cut], body[cut:]
    if icon.get("rotate"):
        body = f'<g transform="rotate({icon["rotate"]} 12 12)">{body}</g>'
    if icon.get("transform"):
        body = f'<g transform="{icon["transform"]}">{body}</g>'
    if name in SHIFT:
        body = f'<g transform="translate({SHIFT[name][0]} {SHIFT[name][1]})">{body}</g>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" '
            f'viewBox="0 0 24 24" fill="currentColor">{_tidy(defs + body)}</svg>')
