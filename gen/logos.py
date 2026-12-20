#!/usr/bin/env python3
"""Regenerate the BSVI, PVM and Lina logo SVGs from the shipped font files.

Run from the repository root: python3 gen/logos.py
Requires fontTools and brotli. Writes into assets/brand/.
"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

OUT = "assets/brand"
os.makedirs(OUT, exist_ok=True)

FONT_SANS = "assets/fonts/IBMPlexSansArabic-600-latin.woff2"
FONT_SANS_B = "assets/fonts/IBMPlexSansArabic-700-latin.woff2"
FONT_MONO = "assets/fonts/IBMPlexMono-500-latin.woff2"

sans = TTFont(FONT_SANS)
sansb = TTFont(FONT_SANS_B)
mono = TTFont(FONT_MONO)


def text_path(font, text, size, x, baseline, tracking=0.0):
    """Return (svg path d, advance width) for text at size px, tracking in px between letters."""
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    upm = font["head"].unitsPerEm
    s = size / upm
    parts = []
    cx = x
    for i, ch in enumerate(text):
        gname = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        tpen = TransformPen(pen, (s, 0, 0, -s, cx, baseline))
        gs[gname].draw(tpen)
        d = pen.getCommands()
        if d:
            parts.append(d)
        cx += gs[gname].width * s
        if i < len(text) - 1:
            cx += tracking
    return " ".join(parts), cx - x


# ---------------------------------------------------------------- marks
def mark_bsvi(frame_color="#EDEEF0", accent=("url(#bsviBrass)",)):
    """Open frame with three rising bars; the tallest leaves the frame (governed signal)."""
    return f'''<g>
  <path d="M20.6 4.2H9.6C6.5 4.2 4.2 6.5 4.2 9.6v20.8c0 3.1 2.3 5.4 5.4 5.4h20.8c3.1 0 5.4-2.3 5.4-5.4V20.6"
        fill="none" stroke="{frame_color}" stroke-width="2.7" stroke-linecap="round"/>
  <rect x="10.4" y="24.4" width="3.8" height="7.4" rx="1.3" fill="{accent[0]}"/>
  <rect x="17.3" y="18.6" width="3.8" height="13.2" rx="1.3" fill="{accent[0]}" opacity=".82"/>
  <rect x="24.2" y="3.2" width="3.8" height="28.6" rx="1.3" fill="{accent[0]}"/>
</g>'''


def mark_pvm(color="#57C99B"):
    """Three branches converging into one figure."""
    return f'''<g stroke="{color}" stroke-width="2.5" fill="none" stroke-linecap="round">
  <path d="M11.6 9.4 28.4 19.8" opacity=".45"/>
  <path d="M11.6 20h16.8" opacity=".72"/>
  <path d="M11.6 30.6 28.4 20.2"/>
</g>
<g fill="{color}">
  <rect x="4.6" y="5.6" width="7.4" height="7.4" rx="2"/>
  <rect x="4.6" y="16.3" width="7.4" height="7.4" rx="2"/>
  <rect x="4.6" y="27" width="7.4" height="7.4" rx="2"/>
  <rect x="28" y="16.3" width="7.4" height="7.4" rx="2.4"/>
</g>'''


def mark_lina(color="#E2919F"):
    """A list card with its check stepping out of the frame."""
    return f'''<g fill="none" stroke="{color}" stroke-linecap="round" stroke-linejoin="round">
  <rect x="6.6" y="6.6" width="24.4" height="26.8" rx="7" stroke-width="2.5"/>
  <path d="M13.4 15h11.2M13.4 20.4h6.4" stroke-width="2.4" opacity=".5"/>
  <path d="M19.2 25.4l3.2 3.4 6.6-7.8" stroke-width="2.9"/>
</g>'''


GRAD = '''<defs>
  <linearGradient id="bsviBrass" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#C08A2E"/>
    <stop offset=".55" stop-color="#E3B66B"/>
    <stop offset="1" stop-color="#F0D49A"/>
  </linearGradient>
</defs>'''


def svg(w, h, body, defs=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'role="img">{defs}{body}</svg>\n')


def write(name, content):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(content)
    print("wrote", name, len(content), "bytes")


# ---------------------------------------------------------------- BSVI lockup
def bsvi_lockup(light=True):
    ink = "#EDEEF0" if light else "#101318"
    dim = "#9BA3AE" if light else "#5A6270"
    m = mark_bsvi(frame_color=ink)
    d, w1 = text_path(sansb, "BSVI", 30.5, 50.5, 29.8, tracking=0.4)
    rule_x = 50.5 + w1 + 10
    tag_x = rule_x + 12
    d2, w2 = text_path(mono, "TECHNOLOGY", 9.6, tag_x, 28.4, tracking=2.35)
    width = tag_x + w2 + 1
    body = f'''<g transform="translate(1.4,1.6) scale(.92)">{m}</g>
  <path d="{d}" fill="{ink}"/>
  <path d="M{rule_x:.2f} 9.5v22" stroke="{dim}" stroke-width="1.1"/>
  <path d="{d2}" fill="{dim}"/>'''
    return svg(round(width, 2), 40, body, GRAD)


write("bsvi-logo.svg", bsvi_lockup(True))
write("bsvi-logo-ink.svg", bsvi_lockup(False))

# mark only
body = f'<g>{mark_bsvi()}</g>'
write("bsvi-mark.svg", svg(40, 40, body, GRAD))
body_ink = f'<g>{mark_bsvi(frame_color="#101318")}</g>'
write("bsvi-mark-ink.svg", svg(40, 40, body_ink, GRAD))

# favicon: mark on a dark rounded tile
fav = f'''<rect width="64" height="64" rx="15" fill="#0B0D11"/>
  <g transform="translate(11,11) scale(1.05)">{mark_bsvi(frame_color="#EDEEF0")}</g>'''
write("favicon.svg", svg(64, 64, fav, GRAD))


# ---------------------------------------------------------------- PVM lockup
def pvm_lockup(light=True):
    ink = "#EDEEF0" if light else "#101318"
    dim = "#8FA6A0" if light else "#5F736E"
    m = mark_pvm("#57C99B" if light else "#0E6B57")
    d, w1 = text_path(sansb, "PVM", 28, 52, 29.6, tracking=1.2)
    rule_x = 52 + w1 + 10
    tag_x = rule_x + 11
    d2, w2 = text_path(mono, "BUSINESS INTELLIGENCE", 8.2, tag_x, 28.6, tracking=2.1)
    width = tag_x + w2 + 1
    body = f'''<g>{m}</g>
  <path d="{d}" fill="{ink}"/>
  <path d="M{rule_x:.2f} 10v20.5" stroke="{dim}" stroke-width="1.1"/>
  <path d="{d2}" fill="{dim}"/>'''
    return svg(round(width, 2), 40, body)


write("pvm-logo.svg", pvm_lockup(True))
write("pvm-logo-ink.svg", pvm_lockup(False))
write("pvm-mark.svg", svg(40, 40, mark_pvm()))
write("pvm-mark-ink.svg", svg(40, 40, mark_pvm("#0E6B57")))


# ---------------------------------------------------------------- Lina lockup
def lina_lockup(light=True):
    ink = "#EDEEF0" if light else "#101318"
    dim = "#B58F95" if light else "#8A6B70"
    m = mark_lina("#E2919F" if light else "#9C3F63")
    d, w1 = text_path(sansb, "Lina", 30, 52, 29.6, tracking=0.6)
    rule_x = 52 + w1 + 10
    tag_x = rule_x + 11
    d2, w2 = text_path(mono, "WEDDING LIST", 8.6, tag_x, 28.6, tracking=2.2)
    width = tag_x + w2 + 1
    body = f'''<g>{m}</g>
  <path d="{d}" fill="{ink}"/>
  <path d="M{rule_x:.2f} 10v20.5" stroke="{dim}" stroke-width="1.1"/>
  <path d="{d2}" fill="{dim}"/>'''
    return svg(round(width, 2), 40, body)


write("lina-logo.svg", lina_lockup(True))
write("lina-logo-ink.svg", lina_lockup(False))
write("lina-mark.svg", svg(40, 40, mark_lina()))
write("lina-mark-ink.svg", svg(40, 40, mark_lina("#9C3F63")))
