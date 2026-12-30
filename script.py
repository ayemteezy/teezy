#!/usr/bin/env python3
"""
animate_conveyor.py

Takes the static AnimatedConveyor.jsx and writes a version where, while the
parent `.group` is hovered:
  * the belt slats scroll,
  * the boxes travel along the belt (fade in on the left, out on the right),
  * a box gets a blue-500 outer outline + icon while it passes the scanner.

Usage:
    python animate_conveyor.py AnimatedConveyor.jsx
    python animate_conveyor.py in.jsx -o out.jsx
"""
import argparse
import re
import sys

# ---- geometry of the drawing -------------------------------------------------
START_X = 28.0        # box centre x where a box fades in
TRAVEL = 259.2        # x distance a box travels per loop
SLAT_PITCH = 13.2     # x distance between belt slats
FIRST_BOX_X = 83.2    # centre x of the first box in the static drawing
FIRST_BOX_SIL_X = 56.30  # first number of the first box's silhouette path

DEFAULT_BELT_TOP = (
    "M290.80 141.82L294.11 144.30L295.27 147.22L294.11 150.14L290.80 152.62L274.00 161.02"
    "L269.04 162.68L263.20 163.26L257.36 162.68L252.40 161.02L14.80 42.22L11.49 39.74"
    "L10.33 36.82L11.49 33.90L14.80 31.42L31.60 23.02L36.56 21.36L42.40 20.78L48.24 21.36"
    "L53.20 23.02Z"
)

# ---- JS helper block injected above the component ----------------------------
HELPER = r'''
/* ---- added by animate_conveyor.py ---------------------------------------- */
const BLUE = 'var(--color-blue-500, #3b82f6)'
const TRAVEL = __TRAVEL__
const SLAT_PITCH = __SLAT_PITCH__

const BELT_TOP = '__BELT_TOP__'

// shape of one box (coordinates of the first box in the static drawing)
const BOX = {
  sil: 'M56.30 36.70L56.43 36.38L56.80 36.10L82.00 23.50L82.55 23.32L83.20 23.25L83.85 23.32L84.40 23.50L109.60 36.10L109.97 36.38L110.10 36.70L110.10 57.22L109.97 57.54L109.60 57.82L84.40 70.42L83.85 70.60L83.20 70.67L82.55 70.60L82.00 70.42L56.80 57.82L56.43 57.54L56.30 57.22Z',
  shade: 'M55.60 57.22L83.20 71.02L83.20 50.50L55.60 36.70Z',
  top: 'M109.60 36.10L109.97 36.38L110.10 36.70L109.97 37.02L109.60 37.30L84.40 49.90L83.85 50.08L83.20 50.15L82.55 50.08L82.00 49.90L56.80 37.30L56.43 37.02L56.30 36.70L56.43 36.38L56.80 36.10L82.00 23.50L82.55 23.32L83.20 23.25L83.85 23.32L84.40 23.50Z',
  tape: 'M71.56 28.72L99.16 42.52L99.16 50.73M67.24 30.88L94.84 44.68L94.84 52.89M99.16 50.73L94.84 52.89',
  edge: 'M83.20 71.02L83.20 50.50',
  label: 'M60.40 54.87L71.44 60.39L71.44 53.04L60.40 47.52Z',
}

// one entry per box: icon path (in first-box coordinates) + animation phase 0..1
const BOXES = __BOXES__

const css = `
.conv-anim {
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.conv-slats { animation-name: conv-slats; animation-duration: calc(var(--conv-t) * ${(SLAT_PITCH / TRAVEL).toFixed(6)}); }
.conv-box   { animation-name: conv-box;   animation-duration: var(--conv-t); }
.conv-scan  { animation-name: conv-scan;  animation-duration: var(--conv-t); animation-delay: inherit; opacity: 0; }

@keyframes conv-slats {
  from { transform: translate(0px, 0px); }
  to   { transform: translate(${SLAT_PITCH}px, ${SLAT_PITCH / 2}px); }
}
@keyframes conv-box {
  0%   { transform: translate(0px, 0px); opacity: 0; }
  8%   { opacity: 1; }
  92%  { opacity: 1; }
  100% { transform: translate(${TRAVEL}px, ${TRAVEL / 2}px); opacity: 0; }
}
@keyframes conv-scan {
  0%, 38.5% { opacity: 0; }
  41.5%, 57% { opacity: 1; }
  61%, 100% { opacity: 0; }
}
`

const Box = ({ glyph, phase }__BOX_TYPE__) => {
  // negative delay: the paused pose equals the original static drawing
  const delay = { animationDelay: `calc(var(--conv-t) * -${phase.toFixed(4)})` }
  return (
    <g className="conv-anim conv-box [animation-play-state:paused] group-hover:[animation-play-state:running]" style={delay}>
      <g transform="translate(__BOX_TX__ __BOX_TY__)">
        <path d={BOX.sil} data-part="sil"></path>
        <path
          className="lo fill-[url(#ship-shade-light)]! stroke-none! dark:fill-[url(#ship-shade-dark)]!"
          d={BOX.shade}
          data-part="shade"
        ></path>
        <path className="lo" d={BOX.top} data-part="top"></path>
        <path className="lo" d={BOX.tape} data-part="tape"></path>
        <path className="lo" d={BOX.edge} data-part="edge"></path>
        <path className="lo" d={BOX.label} data-part="label"></path>
        <path
          className="fill-none! stroke-foreground/40"
          d={glyph}
          data-part="glyph"
          strokeLinecap="round"
        ></path>
        <g className="conv-anim conv-scan [animation-play-state:paused] group-hover:[animation-play-state:running]" style={delay}>
          <path d={BOX.sil} style={{ fill: 'none', stroke: BLUE, strokeWidth: 1 }}></path>
          <path d={glyph} strokeLinecap="round" style={{ fill: 'none', stroke: BLUE, strokeWidth: 1 }}></path>
        </g>
      </g>
    </g>
  )
}
/* -------------------------------------------------------------------------- */

'''

DEFS_EXTRA = '''
        <clipPath id="conv-belt-clip">
          <path d={BELT_TOP}></path>
        </clipPath>
        <clipPath id="conv-far-post-clip">
          <polygon points="150,0 190,0 190,91.42 150,71.42"></polygon>
        </clipPath>
      '''


# ---- helpers -----------------------------------------------------------------
def fail(msg):
    sys.exit(f"error: {msg}")


def shift_path(d, dx, dy):
    """Shift an absolute M/L/Z path by (dx, dy)."""
    out, idx, prev_num = [], 0, False
    for tok in re.findall(r"[A-Za-z]|-?\d+(?:\.\d+)?", d):
        if tok.isalpha():
            out.append(tok)
            idx, prev_num = 0, False
        else:
            v = float(tok) + (dx if idx % 2 == 0 else dy)
            out.append((" " if prev_num else "") + f"{v:.2f}")
            idx += 1
            prev_num = True
    return "".join(out)


def sub_once(pattern, repl, text, what, flags=re.DOTALL):
    new, n = re.subn(pattern, repl, text, count=1, flags=flags)
    if n == 0:
        fail(f"could not find {what}")
    return new


def to_jsx(src):
    src = src.replace("&amp;", "&")
    for a, b in {
        "stroke-linejoin": "strokeLinejoin",
        "stroke-linecap": "strokeLinecap",
        "stroke-width": "strokeWidth",
        "stop-color": "stopColor",
        "stop-opacity": "stopOpacity",
        "clip-path": "clipPath",
    }.items():
        src = re.sub(rf"\b{a}=", f"{b}=", src)
    return src


# ---- main transform ----------------------------------------------------------
def transform(src, ts=False):
    if "conv-box" in src:
        fail("this file already looks animated")

    # 1. drop the circle + blurred shadow + their defs, if still present
    src = re.sub(r"\s*<ellipse\b.*?</ellipse>", "", src, flags=re.DOTALL)
    src = re.sub(r'\s*<path\b[^>]*filter="url\(#ship-shadow-blur\)"[^>]*>\s*</path>', "", src, flags=re.DOTALL)
    src = re.sub(r"\s*<radialGradient\b.*?</radialGradient>", "", src, flags=re.DOTALL)
    src = re.sub(r"\s*<filter\b.*?</filter>", "", src, flags=re.DOTALL)

    # 2. pull the box groups out (every <g> that contains data-part="sil")
    g_blocks = re.findall(r"<g\b[^>]*>(?:(?!<g\b|</g>).)*</g>", src, flags=re.DOTALL)
    boxes = [b for b in g_blocks if 'data-part="sil"' in b]
    if not boxes:
        fail('no box groups found (looking for <g> blocks with data-part="sil")')

    box_defs = []
    for block in boxes:
        sil = re.search(r'd="(M[\d.]+)[^"]*"\s*data-part="sil"', block, flags=re.DOTALL)
        glyph = re.search(r'd="([^"]*)"\s*data-part="glyph"', block, flags=re.DOTALL)
        if not sil or not glyph:
            fail("a box is missing its silhouette or glyph path")
        sil_x = float(sil.group(1)[1:])
        dx = sil_x - FIRST_BOX_SIL_X          # offset from the first box
        centre_x = FIRST_BOX_X + dx
        box_defs.append(
            {
                "glyph": shift_path(glyph.group(1), -dx, -dx / 2),
                "phase": round((centre_x - START_X) / TRAVEL, 4),
            }
        )
        src = src.replace(block, "", 1)

    # 3. slats: wrap in clip + animated group, add one extra slat at the start
    m = re.search(r'<path\s+className="lo"\s+d="(M86\.44[^"]*)"\s*>\s*</path>', src, flags=re.DOTALL)
    if not m:
        fail("could not find the belt slat path (starts with M86.44)")
    slat_d = m.group(1)
    segs = re.findall(r"M[\d.]+ [\d.]+L[\d.]+ [\d.]+", slat_d)
    first = min(segs, key=lambda s: float(s[1:].split()[0]))
    extra = shift_path(first, -SLAT_PITCH, -SLAT_PITCH / 2)
    slats = (
        '<g clipPath="url(#conv-belt-clip)">\n'
        '          <g className="conv-anim conv-slats [animation-play-state:paused] group-hover:[animation-play-state:running]">\n'
        f'            <path className="lo" d="{extra}{slat_d}"></path>\n'
        "          </g>\n"
        "        </g>"
    )
    src = src.replace(m.group(0), slats, 1)

    # 4. far gantry post: clip where it goes behind the belt, then add boxes after it
    boxes_jsx = (
        "\n\n        {/* boxes (all animated, drawn above the far post, below the scanner head) */}\n"
        "        {BOXES.map((b, i) => (\n"
        "          <Box key={i} glyph={b.glyph} phase={b.phase} />\n"
        "        ))}\n"
    )
    src = sub_once(
        r'<path d="M162\.86 36\.22[^"]*"\s*>\s*</path>',
        lambda mm: f'<g clipPath="url(#conv-far-post-clip)">\n          {mm.group(0)}\n        </g>{boxes_jsx}',
        src,
        "the far gantry post (starts with M162.86 36.22)",
    )

    # 5. defs: clip paths
    src = sub_once(r"</defs>", DEFS_EXTRA + "</defs>", src, "</defs>")

    # 6. <svg>: duration css var + <style>
    src = sub_once(
        r"<svg\b([^>]*)>",
        lambda mm: f"<svg{mm.group(1)}\n      style={{{{ '--conv-t': `${{duration}}s` }}{' as CSSProperties' if ts else ''}}}\n    >\n      <style>{{css}}</style>",
        src,
        "<svg> tag",
    )

    # 7. component signature
    src = sub_once(
        r"export const AnimatedConveyor = \(\) =>",
        "export const AnimatedConveyor = ({ duration = 8 }" + (": { duration?: number }" if ts else "") + ") =>",
        src,
        "`export const AnimatedConveyor = () =>`",
    )

    # 8. inject helper block above the component
    belt = re.search(r'd="(M290\.80 141\.82[^"]*)"', src)
    boxes_js = (
        "[\n"
        + "".join(f"  {{ glyph: '{b['glyph']}', phase: {b['phase']} }},\n" for b in box_defs)
        + "]"
    )
    helper = (
        HELPER.replace("__TRAVEL__", str(TRAVEL))
        .replace("__SLAT_PITCH__", str(SLAT_PITCH))
        .replace("__BELT_TOP__", belt.group(1) if belt else DEFAULT_BELT_TOP)
        .replace("__BOXES__", boxes_js)
        .replace("__BOX_TYPE__", ": { glyph: string; phase: number }" if ts else "")
        .replace("__BOX_TX__", f"{START_X - FIRST_BOX_X:g}")
        .replace("__BOX_TY__", f"{(START_X - FIRST_BOX_X) / 2:g}")
    )
    src = sub_once(
        r"(export const AnimatedConveyor)",
        lambda mm: helper + mm.group(1),
        src,
        "the component export",
    )

    src = to_jsx(src)
    if ts and "CSSProperties" in src and "import type { CSSProperties }" not in src:
        src = "import type { CSSProperties } from 'react'\n\n" + src
    return src


def main():
    ap = argparse.ArgumentParser(description="Add hover animation to the conveyor SVG component.")
    ap.add_argument("input", help="static AnimatedConveyor.jsx")
    ap.add_argument("-o", "--output", help="output path (default: <input>.animated.jsx)")
    args = ap.parse_args()

    with open(args.input, encoding="utf-8") as f:
        src = f.read()

    out = transform(src, ts=args.input.endswith((".ts", ".tsx")))
    out_path = args.output or re.sub(r"(\.jsx)?$", ".animated.jsx", args.input, count=1)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(out)
    print(f"wrote {out_path}")


if __name__ == "__main__":
    main()
