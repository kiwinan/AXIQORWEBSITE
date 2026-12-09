"""Generates the three AXIQOR logo concepts (SVG). Geometry is hand-built: no fonts are embedded,
so every file reproduces identically anywhere. Run: python3 brand/make-logo-concepts.py"""
import math, os
OUT = os.path.join(os.path.dirname(__file__), 'concepts')
os.makedirs(OUT, exist_ok=True)
INK_DARK, INK_LIGHT, CYAN, CYAN_ON_LIGHT = '#F5F8FC', '#0A1020', '#39D6FF', '#0A7FA6'

# ---------- Wordmark letters (cap height 32, monoline) ----------
H, W = 32.0, 4.6
def letter(ch, x, variant):
    """Returns (svg_paths, advance). variant: 'plain' or 'custom' (concept C modifications)."""
    h = W / 2
    if ch == 'A':
        p = f'<path d="M{x},{H+4} L{x+13},{-6} L{x+26},{H+4}"/>'
        bar = f'<path d="M{x+6.2},{21} H{x+19.8}"/>' if variant == 'plain' else f'<path d="M{x+8.4},{21} H{x+17.6}"/>'
        return p + bar, 26
    if ch == 'X':
        a = f'<path d="M{x},{-2} L{x+26},{H+2}"/>'
        if variant == 'custom':  # the second diagonal is interrupted at the crossing: two records, one verified intersection
            g = 4.2
            dx, dy = 26/ math.hypot(26, H+4), (H+4)/math.hypot(26, H+4)
            cx, cy = x+13, H/2
            b = f'<path d="M{x+26},{-2} L{cx+dx*g*1.6},{cy-dy*g*1.6}"/><path d="M{cx-dx*g*1.6},{cy+dy*g*1.6} L{x},{H+2}"/>'
        else:
            b = f'<path d="M{x+26},{-2} L{x},{H+2}"/>'
        return a + b, 26
    if ch == 'I':
        return f'<path d="M{x+h},{-2} V{H+2}"/>', W
    if ch in 'OQ':
        r = (H - W) / 2
        s = f'<circle cx="{x+16}" cy="{H/2}" r="{r}"/>'
        if ch == 'Q':
            if variant == 'custom':  # tail as a precise horizontal datum line through the baseline
                s += f'<path d="M{x+19},{H-h} H{x+35}"/>'
                return s, 35
            s += f'<path d="M{x+19},{19} L{x+33},{H+2}"/>'
        return s, 32
    if ch == 'R':
        bowl_b = 17.4
        s = f'<path d="M{x+h},{H+2} V{h} H{x+14.5} A{(bowl_b-h)/2},{(bowl_b-h)/2} 0 0 1 {x+14.5},{bowl_b} H{x+h}"/>'
        s += f'<path d="M{x+12.5},{bowl_b} L{x+24},{H+2}"/>'
        return s, 24
    raise ValueError(ch)

def wordmark(variant, track=8.0):
    x, parts = 0.0, []
    for i, ch in enumerate('AXIQOR'):
        p, adv = letter(ch, x, variant)
        parts.append(p)
        nxt = 'AXIQOR'[i+1] if i < 5 else ''
        x += adv + (track - (2.2 if ch in 'OQ' or nxt in 'OQ' else 0) + (1.2 if ch == 'I' or nxt == 'I' else 0))
    width = x - track
    return ''.join(parts), width

def wm_group(variant, color, accent=None, tx=0, ty=0, scale=1.0, cid='c'):
    body, width = wordmark(variant)
    clip = f'<clipPath id="{cid}"><rect x="-2" y="0" width="{width+6}" height="{H}"/></clipPath>'
    return clip, f'<g transform="translate({tx} {ty}) scale({scale})" clip-path="url(#{cid})" fill="none" stroke="{color}" stroke-width="{W}" stroke-linejoin="miter" stroke-linecap="butt">{body}</g>', width

# ---------- Marks (64 x 64 grid) ----------
def mark_a(color, accent):
    # AX ligature: one diagonal is shared. It is the right leg of the A and the backslash of the X.
    st = 7.4
    A = f'<path d="M5,62 L22.5,2"/><path d="M22.5,2 L60,62"/><path d="M14.4,40.5 H32"/>'
    X = f'<path d="M33,62 L59,2"/>'
    clip = '<clipPath id="ma"><rect x="0" y="6" width="64" height="52"/></clipPath>'
    return clip + (f'<g clip-path="url(#ma)" fill="none" stroke-width="{st}" stroke-linejoin="miter">'
                   f'<g stroke="{color}">{A}</g><g stroke="{accent or color}">{X}</g></g>')

def mark_b(color, accent):
    # Q drawn as a machined, rounded-square ring (the asset record) with a square identity point at its centre.
    # The tail starts inside the ring and cuts through it, as a Q does, ending on the grid edge.
    st = 7
    ring = f'<rect x="7.5" y="7.5" width="45" height="45" rx="15"/>'
    tail = f'<path d="M38,38 L60,60"/>'
    dot = f'<rect x="25.5" y="25.5" width="9" height="9" fill="{accent or color}"/>'
    clip = '<clipPath id="mb"><rect x="0" y="0" width="60" height="60"/></clipPath>'
    return clip + f'<g clip-path="url(#mb)" fill="none" stroke="{color}" stroke-width="{st}" stroke-linecap="butt">{ring}{tail}</g>' + dot

def mark_c(color, accent):
    # Favicon for concept C: the interrupted X from the wordmark, with the gap marked.
    body, _ = letter('X', 0, 'custom')
    clip = '<clipPath id="mc"><rect x="0" y="0" width="26" height="32"/></clipPath>'
    g = f'<g transform="translate(12 8) scale(1.5)"><g clip-path="url(#mc)" fill="none" stroke="{color}" stroke-width="{W*1.15}">{body}</g>' + \
        (f'<rect x="11.3" y="14.3" width="3.4" height="3.4" fill="{accent}"/>' if accent else '') + '</g>'
    return g

MARKS = {'A': mark_a, 'B': mark_b, 'C': mark_c}

def svg(w, h, inner, bg=None, title='AXIQOR'):
    bgr = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{title}"><title>{title}</title>{bgr}{inner}</svg>\n'

def lockup(concept, ink, accent, bg=None):
    variant = 'custom' if concept == 'C' else 'plain'
    if concept == 'C':
        clip, g, wd = wm_group(variant, ink, tx=0, ty=0, cid='wc')
        dot = f'<rect x="{0}" y="0" width="0" height="0"/>'
        # accent: a small square datum in the X gap
        xg = 26 + 8 - 0  # X starts after A advance + tracking
        inner = f'<defs>{clip}</defs>{g}' + (f'<rect x="{34+13-1.7}" y="{16-1.7}" width="3.4" height="3.4" fill="{accent}"/>' if accent else '')
        return svg(round(wd + 4, 1), H, inner, bg, 'AXIQOR wordmark, concept C')
    clip, g, wd = wm_group(variant, ink, tx=84, ty=16, scale=1.0, cid='w' + concept)
    m = MARKS[concept](ink, accent)
    inner = f'<defs>{clip}</defs>{m}{g}'
    return svg(round(84 + wd + 4, 1), 64, inner, bg, f'AXIQOR logo, concept {concept}')

def mark_only(concept, ink, accent, bg=None):
    return svg(64, 64, MARKS[concept](ink, accent), bg, f'AXIQOR mark, concept {concept}')

for c in 'ABC':
    for tone, ink, acc in (('dark', INK_DARK, CYAN), ('light', INK_LIGHT, CYAN_ON_LIGHT), ('mono-black', '#000000', None), ('mono-white', '#FFFFFF', None)):
        open(f'{OUT}/concept-{c}-lockup-{tone}.svg', 'w').write(lockup(c, ink, acc))
        open(f'{OUT}/concept-{c}-mark-{tone}.svg', 'w').write(mark_only(c, ink, acc))
print('written', len(os.listdir(OUT)), 'files to', OUT)
