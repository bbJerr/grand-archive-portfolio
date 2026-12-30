/**
 * Draws the estate artwork and writes it to src/assets/images as SVG.
 * Run with `npm run art`. Output is deterministic (seeded randomness).
 *
 * World coordinates: x 0..1600, y -1000..900, ground meets the palace at y=640.
 * Each layer is exported twice: a landscape crop and a portrait crop.
 */
import { writeFileSync } from 'node:fs'

const OUT = new URL('../src/assets/images/', import.meta.url)
const VIEWS = { wide: '0 0 1600 900', tall: '690 -962 860 1862' }
const PALACE = { x: 1120, y: 640, scale: 1.1 }

// ---------------------------------------------------------------- helpers
function seeded(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
let rand = seeded(7)
const between = (a, b) => a + (b - a) * rand()
const n = (v) => Number(v.toFixed(1))
const times = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('')
const rect = (x, y, w, h, fill, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${extra}/>`
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`
const line = (d, stroke, width, extra = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" ${extra}/>`
const circle = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`
const ellipse = (x, y, rx, ry, fill, extra = '') =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" ${extra}/>`
const gradient = (id, stops, vertical = true) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops
    .map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`)
    .join('')}</linearGradient>`
const blur = (id, amount) =>
  `<filter id="${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${amount}"/></filter>`
const rough = (id, frequency, scale) =>
  `<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="2" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`

function save(name, viewBox, defs, body) {
  const [, , w, h] = viewBox.split(' ')
  writeFileSync(
    new URL(`${name}.svg`, OUT),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${w}" height="${h}"><defs>${defs}</defs>${body}</svg>`,
  )
}

// ---------------------------------------------------------------- botany
const ROSES = {
  blush: ['#8d6069', '#b9949c', '#d3b1b4', '#ecd6d3'],
  cream: ['#c4a98c', '#e6d5bd', '#f4e9d6', '#fffaf0'],
  wine: ['#5e3a45', '#8b5a66', '#a87680', '#c99ca2'],
}
const LEAVES = ['#4c6157', '#667b66', '#8b9b78']

/** A garden rose about 20 units across, seen three-quarters on. */
function roseShape([deep, mid, light, pale]) {
  const ring = (count, dist, rx, ry, fill, turn) =>
    times(count, (i) => {
      const a = (i / count) * 360 + turn
      return `<g transform="rotate(${n(a)})">${ellipse(0, -dist, rx, ry, fill, `stroke="${deep}" stroke-opacity=".38" stroke-width=".35"`)}${line(`M${n(-rx * 0.75)} ${n(-dist - ry * 0.45)}Q0 ${n(-dist - ry * 1.05)} ${n(rx * 0.75)} ${n(-dist - ry * 0.45)}`, pale, 0.55, 'stroke-opacity=".75" stroke-linecap="round"')}</g>`
    })
  return (
    ring(6, 5.6, 4.9, 4.3, mid, 10) +
    ring(5, 3.7, 4, 3.5, light, 40) +
    circle(0, 0, 4.1, mid) +
    ring(4, 1.9, 2.8, 2.2, light, 15) +
    circle(0, 0, 2, deep, 'fill-opacity=".55"') +
    line('M-1.9 .3C-1.8-2.1 1.6-2.3 1.8-.1 1.9 1.6-.6 1.8-.7.3-.7-.6.6-.7.7.1', pale, 0.6, 'stroke-linecap="round"') +
    line('M-3.1 .8C-2.6 3.4 2.4 3.6 3.1.6', deep, 0.5, 'stroke-opacity=".5"')
  )
}
const botanyDefs =
  Object.entries(ROSES)
    .map(([name, tones]) => `<g id="${name}">${roseShape(tones)}</g>`)
    .join('') +
  LEAVES.map(
    (c, i) =>
      `<g id="leaf${i}">${path('M0 0C3-5 9-6 15 0 9 5 3 4 0 0Z', c)}${line('M0 0Q8-1 14 0M4-.4L7-3M4-.3L7 2.4M8-.5L10.500-2.600M8-.4L10.500 2', '#dfe0bd', 0.4, 'stroke-opacity=".55"')}</g>`,
  ).join('')

const use = (id, x, y, scale, turn = 0) =>
  `<use href="#${id}" transform="translate(${n(x)} ${n(y)}) rotate(${n(turn)}) scale(${scale.toFixed(2)})"/>`

/** A mound of leaves and roses within an ellipse. */
function roseMound(cx, cy, rx, ry, roses, size) {
  const spot = (reach) => {
    const a = between(0, Math.PI * 2)
    const d = Math.sqrt(rand()) * reach
    return [cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, (a * 180) / Math.PI]
  }
  const names = ['blush', 'blush', 'cream', 'wine']
  return (
    times(roses * 5, (i) => {
      const [x, y, a] = spot(1.12)
      return use(`leaf${i % 3}`, x, y, size * between(0.75, 1.25), a + between(-45, 45))
    }) +
    times(roses, (i) => {
      const [x, y] = spot(0.92)
      return use(names[i % 4], x, y, size * between(0.7, 1.2), between(0, 360))
    })
  )
}

function tree(cx, base, r, tones) {
  const clump = (count, spread, size, fill, dx, dy) =>
    times(count, () => {
      const a = between(0, Math.PI * 2)
      const d = Math.sqrt(rand()) * spread
      return circle(cx + dx + Math.cos(a) * r * d, base - r * 1.35 + dy + Math.sin(a) * r * d * 0.85, r * between(size * 0.7, size * 1.2), fill)
    })
  return (
    path(`M${n(cx - r * 0.09)} ${base}L${n(cx - r * 0.05)} ${n(base - r)}H${n(cx + r * 0.05)}L${n(cx + r * 0.1)} ${base}Z`, '#75695c') +
    clump(16, 0.72, 0.4, tones[0], 0, 0) +
    clump(16, 0.68, 0.27, tones[1], r * 0.1, -r * 0.1) +
    clump(18, 0.62, 0.15, tones[2], r * 0.2, -r * 0.22)
  )
}
function cypress(cx, base, w, h, tones) {
  const shape = (dx, s) =>
    `M${n(cx + dx - w * s)} ${base}C${n(cx + dx - w * s * 1.3)} ${n(base - h * 0.55)} ${n(cx + dx - w * 0.2 * s)} ${n(base - h * 0.85)} ${n(cx + dx * 0.4)} ${n(base - h * s)}C${n(cx + dx + w * 0.3 * s)} ${n(base - h * 0.8)} ${n(cx + dx + w * s * 1.3)} ${n(base - h * 0.5)} ${n(cx + dx + w * s)} ${base}Z`
  return path(shape(0, 1), tones[0]) + path(shape(w * 0.28, 0.72), tones[1]) + path(shape(w * 0.5, 0.42), tones[2])
}

// ---------------------------------------------------------------- masonry
const ROOF_LINE = '#1d2e42'
const GOLD = '#b49a68'

const archPath = (cx, base, w, h) =>
  `M${n(cx - w / 2)} ${n(base)}V${n(base - h + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(cx + w / 2)} ${n(base - h + w / 2)}V${n(base)}Z`

function windowAt(cx, base, w, h, { arched = true, lit = false, bars = 3 } = {}) {
  const shape = (g) =>
    arched
      ? archPath(cx, base + (g ? 1 : 0), w + g * 2, h + g + (g ? 1 : 0))
      : `M${n(cx - w / 2 - g)} ${n(base + (g ? 1 : 0))}V${n(base - h - g)}H${n(cx + w / 2 + g)}V${n(base + (g ? 1 : 0))}Z`
  const top = base - h + (arched ? w / 2 : 0)
  return (
    path(shape(2.6), '#fffaf0', 'stroke="#bfa984" stroke-width=".7"') +
    path(shape(0), lit ? 'url(#lit)' : 'url(#glass)', 'stroke="#806f5c" stroke-width=".5"') +
    path(`M${n(cx - w / 2 + 1)} ${n(base - h * 0.2)}L${n(cx + w / 2 - 1)} ${n(base - h * 0.62)}V${n(base - h * 0.42)}L${n(cx - w / 2 + 1)} ${n(base)}Z`, '#fff', 'fill-opacity=".16"') +
    line(`M${n(cx)} ${n(base)}V${n(base - h)}${times(bars, (i) => `M${n(cx - w / 2)} ${n(top + ((base - top) * i) / bars)}h${n(w)}`)}`, '#fff6e4', 0.8) +
    rect(cx - w / 2 - 4, base, w + 8, 2.2, '#f7eedb', 'stroke="#bfa984" stroke-width=".4"') +
    (arched
      ? path(`M${n(cx - 2)} ${n(base - h - 4)}h4l-1 5h-2z`, '#e9dcc2', 'stroke="#bfa984" stroke-width=".4"')
      : path(`M${n(cx - w / 2 - 5)} ${n(base - h - 3)}L${n(cx)} ${n(base - h - 9)}L${n(cx + w / 2 + 5)} ${n(base - h - 3)}Z`, '#fbf3e2', 'stroke="#bfa984" stroke-width=".5"'))
  )
}

function railing(x1, x2, base, h, step) {
  const count = Math.floor((x2 - x1) / step)
  return (
    rect(x1, base - h, x2 - x1, h, '#7a6a58', 'fill-opacity=".22"') +
    times(count, (i) => {
      const x = x1 + ((i + 0.5) * (x2 - x1)) / count
      return ellipse(x, base - h * 0.42, step * 0.24, h * 0.34, '#fbf4e5')
    }) +
    rect(x1 - 1, base - h, x2 - x1 + 2, h * 0.2, '#fffaf0', 'stroke="#c7b48f" stroke-width=".4"') +
    rect(x1 - 1, base - h * 0.14, x2 - x1 + 2, h * 0.16, '#efe4cd')
  )
}

function cornice(x, w, y, size = 1) {
  return (
    rect(x, y, w, 7 * size, 'url(#under)') +
    times(Math.floor(w / 5), (i) => rect(x + 1 + i * 5, y - 1.5 * size, 2.4, 2.6 * size, '#d6c6a7')) +
    rect(x - 3 * size, y - 5 * size, w + 6 * size, 3.6 * size, '#fffaf0', 'stroke="#c7b48f" stroke-width=".4"') +
    rect(x - 5 * size, y - 8 * size, w + 10 * size, 3.2 * size, '#f3e8d2', 'stroke="#c7b48f" stroke-width=".4"')
  )
}

function wall(x, w, h) {
  return (
    rect(x, -h, w, h, 'url(#stone)') +
    times(Math.floor(h / 7), (i) => `<path d="M${x} ${-i * 7}h${w}" stroke="#cbb994" stroke-width=".35" stroke-opacity=".38"/>`) +
    rect(x, -h, w, h, 'url(#sideLight)') +
    times(Math.floor(h / 14), (i) => rect(x, -i * 14 - 8, 6, 7, '#f8efdc', 'stroke="#cbb994" stroke-width=".35"') + rect(x + w - 6, -i * 14 - 8, 6, 7, '#fff8ea', 'stroke="#cbb994" stroke-width=".35"')) +
    rect(x, -9, w, 9, '#d9cbb0')
  )
}

function finial(x, y, h) {
  return (
    line(`M${n(x)} ${n(y)}V${n(y - h)}`, GOLD, 1.3) +
    circle(x, y - h * 0.3, h * 0.13, '#cdb482') +
    circle(x, y - h * 0.62, h * 0.08, '#cdb482') +
    path(`M${n(x)} ${n(y - h * 1.22)}l${n(h * 0.09)} ${n(h * 0.24)}h${n(-h * 0.18)}z`, '#dcc697')
  )
}

function mansard(x, w, base, h, inset) {
  const d = `M${n(x - 3)} ${n(base)}Q${n(x + inset * 0.55)} ${n(base - h * 0.45)} ${n(x + inset)} ${n(base - h)}H${n(x + w - inset)}Q${n(x + w - inset * 0.55)} ${n(base - h * 0.45)} ${n(x + w + 3)} ${n(base)}Z`
  return (
    path(d, 'url(#roof)') +
    times(Math.floor(h / 5), (i) => {
      const t = i / Math.floor(h / 5)
      return line(`M${n(x + inset * t)} ${n(base - h * t)}H${n(x + w - inset * t)}`, ROOF_LINE, 0.5, 'stroke-opacity=".4"')
    }) +
    path(d, 'url(#roofLight)') +
    rect(x + inset - 2, base - h - 2, w - inset * 2 + 4, 2.6, '#c3a974') +
    times(Math.floor((w - inset * 2) / 7), (i) => path(`M${n(x + inset + 3 + i * 7)} ${n(base - h - 2)}l1.700-5 1.700 5z`, GOLD))
  )
}

function dormer(cx, base, w, h) {
  return (
    rect(cx - w / 2 - 3, base - h, w + 6, h, '#f3e8d2', 'stroke="#c7b48f" stroke-width=".4"') +
    windowAt(cx, base - 2, w - 2, h - 4, { lit: true, bars: 2 }) +
    path(`M${n(cx - w / 2 - 5)} ${n(base - h + 1)}Q${n(cx)} ${n(base - h - w)} ${n(cx + w / 2 + 5)} ${n(base - h + 1)}Z`, '#fbf3e2', 'stroke="#bfa984" stroke-width=".5"') +
    circle(cx, base - h - 2.4, 1.6, GOLD)
  )
}

function tower(cx, w, h, cone, flag) {
  const l = cx - w / 2
  const top = -h
  const skirt = w / 2 + 6
  return (
    rect(l, top, w, h, 'url(#round)') +
    times(Math.floor(h / 9), (i) => line(`M${l} ${-i * 9}q${w / 2} 3 ${w} 0`, '#bfa984', 0.35, 'stroke-opacity=".4"')) +
    [0.1, 0.32, 0.54].map((t) => windowAt(cx, top + h * t + 24, w * 0.26, 22, { bars: 2, lit: t === 0.1 })).join('') +
    rect(l - 3, top - 1, w + 6, 5, '#f7eedb', 'stroke="#c7b48f" stroke-width=".4"') +
    rect(l, top + 4, w, 7, 'url(#under)') +
    path(`M${n(cx - skirt)} ${n(top)}Q${n(cx - w * 0.28)} ${n(top - cone * 0.3)} ${n(cx)} ${n(top - cone)}Q${n(cx + w * 0.28)} ${n(top - cone * 0.3)} ${n(cx + skirt)} ${n(top)}Q${n(cx)} ${n(top + 7)} ${n(cx - skirt)} ${n(top)}Z`, 'url(#cone)') +
    times(5, (i) => {
      const t = 0.1 + i * 0.13
      const half = skirt * (1 - t) ** 1.7
      return line(`M${n(cx - half)} ${n(top - cone * t)}q${n(half)} 4 ${n(half * 2)} 0`, ROOF_LINE, 0.6, 'stroke-opacity=".45"')
    }) +
    finial(cx, top - cone + 3, 20) +
    (flag ? path(`M${n(cx + 0.6)} ${n(top - cone - 12)}q8-5 14 0t13-1l-4 5 4 5q-7 3-13 0t-14 1z`, '#b9949c') : '')
  )
}

// ---------------------------------------------------------------- palace
function palace() {
  const wing = () => {
    const x = 98
    const w = 196
    return (
      [140, 246].map((c) => rect(c - 7, -232, 14, 44, 'url(#stone)') + rect(c - 9, -235, 18, 5, '#f3e8d2') + rect(c - 5, -241, 4, 6, '#a77f6c') + rect(c + 1, -241, 4, 6, '#a77f6c')).join('') +
      mansard(x, w, -158, 48, 20) +
      times(5, (i) => dormer(x + 22 + i * 38, -160, 13, 24)) +
      wall(x, w, 152) +
      cornice(x, w, -152) +
      rect(x, -79, w, 4, '#fbf3e2', 'stroke="#c7b48f" stroke-width=".4"') +
      times(5, (i) => {
        const c = x + 22 + i * 38
        return (
          windowAt(c, -92, 17, 41, { arched: false, lit: i % 3 === 1 }) +
          railing(c - 13, c + 13, -84, 9, 4) +
          windowAt(c, -20, 18, 45, { lit: i % 2 === 0 })
        )
      })
    )
  }
  const endPavilion = () => {
    const x = 288
    const w = 82
    return (
      mansard(x, w, -186, 78, 25) +
      finial(x + 28, -264, 22) +
      finial(x + w - 28, -264, 22) +
      wall(x, w, 180) +
      cornice(x, w, -180, 1.15) +
      dormer(x + w / 2, -190, 19, 33) +
      rect(x, -84, w, 4, '#fbf3e2', 'stroke="#c7b48f" stroke-width=".4"') +
      windowAt(x + w / 2, -100, 27, 58, { lit: true, bars: 4 }) +
      railing(x + w / 2 - 24, x + w / 2 + 24, -87, 12, 5) +
      [14, w - 14].map((d) => windowAt(x + d, -100, 9, 44, { arched: false })).join('') +
      windowAt(x + w / 2, -18, 27, 53, { bars: 3 }) +
      [14, w - 14].map((d) => windowAt(x + d, -20, 9, 40)).join('')
    )
  }
  const mirrored = (s) => `<g>${s}</g><g transform="scale(-1 1)">${s}</g>`

  const domeBase = -262
  const dome =
    rect(-74, domeBase - 4, 148, 34, 'url(#stone)') +
    path(`M-76 ${domeBase}C-82 ${domeBase - 62} -48 ${domeBase - 92} -15 ${domeBase - 100}H15C48 ${domeBase - 92} 82 ${domeBase - 62} 76 ${domeBase}Z`, 'url(#roof)') +
    [-50, -25, 0, 25, 50].map((x) => line(`M${x} ${domeBase}C${n(x * 1.15)} ${domeBase - 58} ${n(x * 0.62)} ${domeBase - 88} ${n(x * 0.22)} ${domeBase - 100}`, x % 50 ? '#5d7690' : GOLD, x % 50 ? 0.9 : 1.2)).join('') +
    path(`M-76 ${domeBase}C-82 ${domeBase - 62} -48 ${domeBase - 92} -15 ${domeBase - 100}H15C48 ${domeBase - 92} 82 ${domeBase - 62} 76 ${domeBase}Z`, 'url(#roofLight)') +
    rect(-80, domeBase - 3, 160, 6, '#d3bb8b', 'stroke="#96804f" stroke-width=".4"') +
    [-38, 38].map((x) => circle(x, domeBase - 32, 10, '#f3e8d2', `stroke="${GOLD}" stroke-width="1.4"`) + circle(x, domeBase - 32, 6.4, 'url(#lit)') + line(`M${x} ${domeBase - 38.4}v12.800M${x - 6.4} ${domeBase - 32}h12.800`, '#fff6e4', 0.8)).join('') +
    rect(-19, domeBase - 106, 38, 7, '#f3e8d2', 'stroke="#c7b48f" stroke-width=".4"') +
    rect(-14, domeBase - 134, 28, 28, 'url(#round)') +
    [-7, 7].map((x) => windowAt(x, domeBase - 108, 7, 20, { lit: true, bars: 2 })).join('') +
    path(`M-18 ${domeBase - 134}C-17 ${domeBase - 152} -5 ${domeBase - 154} 0 ${domeBase - 168}C5 ${domeBase - 154} 17 ${domeBase - 152} 18 ${domeBase - 134}Z`, 'url(#cone)') +
    rect(-19, domeBase - 136, 38, 3, '#d3bb8b') +
    finial(0, domeBase - 164, 28)

  const column = (x) =>
    rect(x - 4, -200, 8, 122, 'url(#round)') +
    line(`M${x - 1.5} -194V-82M${x + 1.5} -194V-82`, '#cbb994', 0.4) +
    rect(x - 6, -82, 12, 5, '#f7eedb', 'stroke="#c7b48f" stroke-width=".4"') +
    path(`M${x - 4} -194L${x - 7} -203H${x + 7}L${x + 4} -194Z`, '#dcc697', 'stroke="#96804f" stroke-width=".4"')

  const centre =
    dome +
    wall(-104, 208, 206) +
    rect(-60, -200, 120, 200, '#fffaf0', 'fill-opacity=".55"') +
    [-82, -27, 27, 82].map((c, i) => (i === 0 || i === 3 ? windowAt(c, -92, 19, 46, { lit: true }) + windowAt(c, -157, 16, 28, { arched: false, bars: 2 }) : '')).join('') +
    [-32, 0, 32].map((c) => windowAt(c, -86, 20, 70, { lit: c === 0, bars: 5 }) + ellipse(c, -174, 8, 6.4, 'url(#lit)', `stroke="${GOLD}" stroke-width="1.3"`)).join('') +
    [-98, -66, -49, -16, 16, 49, 66, 98].map(column).join('') +
    cornice(-104, 208, -206, 1.3) +
    // pediment with the house arms
    path('M-68 -217L0 -258L68 -217Z', '#f6ecd8', 'stroke="#c7b48f" stroke-width=".6"') +
    path('M-56 -220L0 -253L56 -220Z', '#dccdaf') +
    path('M-74 -216L0 -261L74 -216L68 -216L0 -256L-68 -216Z', '#fffaf0', 'stroke="#c7b48f" stroke-width=".5"') +
    line('M-40 -222Q-22 -224 -9 -236M40 -222Q22 -224 9 -236', GOLD, 1.6) +
    path('M-8 -243H8V-231Q7 -224 0 -221Q-7 -224 -8 -231Z', '#263b52', `stroke="${GOLD}" stroke-width="1.2"`) +
    use('blush', 0, -234, 0.42) +
    // terrace over the doors
    rect(-112, -78, 224, 5, '#fffaf0', 'stroke="#c7b48f" stroke-width=".5"') +
    rect(-104, -73, 208, 8, 'url(#under)') +
    railing(-110, 110, -78, 13, 5.5) +
    [-32, 0, 32].map((c) => windowAt(c, -12, 22, c ? 50 : 54, { lit: true, bars: 4 })).join('') +
    [-82, 82].map((c) => windowAt(c, -18, 19, 42)).join('') +
    [-49, -16, 16, 49].map((x) => rect(x - 4, -72, 8, 62, 'url(#round)') + rect(x - 6, -13, 12, 6, '#efe4cd') + rect(x - 6, -73, 12, 4, '#fffaf0')).join('') +
    // stairs
    times(6, (i) => rect(-62 - i * 6, -12 + i * 3.4, 124 + i * 12, 3.6, i % 2 ? '#e2d5bb' : '#fbf3e2', 'stroke="#c7b48f" stroke-width=".3"')) +
    [-1, 1].map((s) => rect(s * 99 - 8, -14, 16, 22, '#f3e8d2', 'stroke="#c7b48f" stroke-width=".5"') + roseMound(s * 99, -20, 9, 7, 5, 0.42)).join('')

  return (
    `<ellipse cx="0" cy="6" rx="420" ry="12" fill="#3e4a3f" fill-opacity=".35" filter="url(#soft)"/>` +
    mirrored(tower(136, 38, 262, 104, true) + tower(262, 32, 226, 84, false)) +
    mirrored(wing() + endPavilion()) +
    centre +
    // climbing roses
    [-1, 1].map((s) => [292, 366, 110].map((x) => roseMound(s * x, -14, 9, 14, 6, 0.36) + roseMound(s * (x + 2), -44, 5, 18, 4, 0.3)).join('')).join('')
  )
}

// ---------------------------------------------------------------- garden
function hedgeRow(side) {
  // Clipped box hedges receding along the drive, drawn far to near.
  const at = (t) => {
    const e = t * t
    return { x: 1120 + side * (62 + 285 * e), y: 664 + 236 * e, s: 0.32 + 0.95 * e }
  }
  return times(6, (i) => {
    const a = at(0.12 + i * 0.145)
    const b = at(0.12 + i * 0.145 + 0.115)
    const d = side * 1
    const wa = 44 * a.s
    const wb = 44 * b.s
    const ha = 26 * a.s
    const hb = 26 * b.s
    const cone = at(0.12 + i * 0.145 + 0.128)
    return (
      `<g filter="url(#leafy)">` +
      path(`M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}V${n(b.y - hb)}L${n(a.x)} ${n(a.y - ha)}Z`, side > 0 ? '#5a6f5c' : '#7c9073') +
      path(`M${n(b.x)} ${n(b.y)}h${n(d * wb)}v${n(-hb)}h${n(-d * wb)}Z`, '#667b66') +
      path(`M${n(a.x)} ${n(a.y - ha)}L${n(b.x)} ${n(b.y - hb)}h${n(d * wb)}L${n(a.x + d * wa)} ${n(a.y - ha)}Z`, '#a3b189') +
      `</g>` +
      times(7, (k) => {
        const t = (k + 0.5) / 7
        return use(k % 3 ? 'blush' : 'cream', a.x + (b.x - a.x) * t + d * wa * 0.5, a.y - ha + (b.y - hb - a.y + ha) * t, (0.22 + 0.5 * a.s) * 0.8, k * 50)
      }) +
      `<g filter="url(#leafy)">${cypress(cone.x + d * 22 * cone.s, n(cone.y), 14 * cone.s, 78 * cone.s, ['#4c6157', '#6d8269', '#a3b189'])}</g>`
    )
  })
}

function fountain(x, y, s) {
  const basin = (cy, rx, ry, h) =>
    path(`M${-rx} ${cy}Q${-rx * 0.9} ${cy + h} ${-rx * 0.35} ${cy + h + ry * 0.7}H${rx * 0.35}Q${rx * 0.9} ${cy + h} ${rx} ${cy}Z`, 'url(#round)') +
    ellipse(0, cy, rx, ry, '#fffaf0', 'stroke="#c7b48f" stroke-width=".6"') +
    ellipse(0, cy, rx * 0.88, ry * 0.74, '#9db0ba')
  const jet = (dx, top, end) => line(`M0 ${top}Q${dx * 0.7} ${top - 14} ${dx} ${end}`, '#fff', 1.1, 'stroke-opacity=".85" stroke-linecap="round"')
  return `<g transform="translate(${x} ${y}) scale(${s})">${ellipse(0, 9, 88, 17, '#5b4f43', 'fill-opacity=".25"')}${basin(0, 78, 14, 11)}${rect(-5, -44, 10, 46, 'url(#round)')}${basin(-38, 34, 6.5, 6)}${rect(-3, -66, 6, 26, 'url(#round)')}${basin(-62, 16, 3.2, 4)}${[-1, 1].map((d) => jet(d * 9, -70, -62) + jet(d * 14, -72, -60) + jet(d * 27, -64, -38) + jet(d * 34, -60, -36) + jet(d * 52, -40, 0) + jet(d * 64, -38, 1)).join('')}${line('M0 -66V-88', '#fff', 1.6, 'stroke-opacity=".9" stroke-linecap="round"')}</g>`
}

function garden() {
  return (
    path('M-60 652Q520 622 1120 640T1700 648V960H-60Z', 'url(#lawn)') +
    `<g filter="url(#soft)">${ellipse(330, 706, 260, 10, '#d6d6a8', 'fill-opacity=".5"')}${ellipse(1470, 742, 170, 12, '#d6d6a8', 'fill-opacity=".45"')}${ellipse(620, 806, 220, 14, '#667b66', 'fill-opacity=".35"')}</g>` +
    path('M1080 648H1160C1172 700 1290 770 1420 960H820C950 770 1068 700 1080 648Z', 'url(#gravel)') +
    ellipse(1120, 742, 176, 30, 'url(#gravel)') +
    line('M1080 648C1068 700 950 770 820 960M1160 648C1172 700 1290 770 1420 960', '#fffaf0', 3, 'stroke-opacity=".7"') +
    hedgeRow(-1) +
    hedgeRow(1) +
    fountain(1120, 738, 0.92) +
    // rose beds on the lawn
    [[640, 690, 46, 7], [500, 716, 60, 9], [300, 702, 44, 7], [140, 730, 70, 11], [1530, 700, 50, 8]]
      .map(([x, y, rx, ry]) => `<g filter="url(#leafy)">${ellipse(x, y + 2, rx, ry, '#667b66')}</g>` + roseMound(x, y - 2, rx * 0.9, ry * 0.8, 15, 0.42))
      .join('')
  )
}

// ---------------------------------------------------------------- layers
const lightDefs =
  gradient('stone', [[0, '#fff8ea'], [0.6, '#f4e8d2'], [1, '#e0d0b4']]) +
  gradient('sideLight', [[0, '#8d8290', 0.24], [0.35, '#8d8290', 0.04], [0.75, '#fff', 0], [1, '#ffe9bf', 0.35]], false) +
  gradient('round', [[0, '#cbbca3'], [0.35, '#efe3cd'], [0.72, '#fffaf0'], [1, '#dfceb0']], false) +
  gradient('under', [[0, '#77645a', 0.42], [1, '#77645a', 0]]) +
  gradient('roof', [[0, '#526b86'], [1, '#2d445e']]) +
  gradient('roofLight', [[0, '#17273a', 0.34], [0.5, '#17273a', 0], [1, '#f1cfae', 0.3]], false) +
  gradient('cone', [[0, '#263b52'], [0.45, '#3d5672'], [0.78, '#7489a0'], [1, '#48617c']], false) +
  gradient('glass', [[0, '#415a74'], [1, '#8fa2b0']]) +
  gradient('lit', [[0, '#d7a868'], [0.6, '#f3cf94'], [1, '#fde9bf']])

function skyLayer() {
  rand = seeded(21)
  const cloud = (cx, cy, w, tone, shade) =>
    `<g filter="url(#cloudy)">${times(11, (i) => ellipse(cx + (i / 10 - 0.5) * w, cy + between(-5, 5), w * between(0.08, 0.13), w * between(0.025, 0.05), shade))}${times(13, (i) => {
      const t = i / 12 - 0.5
      return circle(cx + t * w * 0.86, cy - w * 0.045 * (1 - (t * 2) ** 2) - between(0, w * 0.02), w * between(0.035, 0.075) * (1.15 - Math.abs(t)), tone)
    })}</g>`
  const ridge = (y, amp, step) => {
    let d = `M-60 ${y}`
    for (let x = -60; x <= 1660; x += step) d += `L${x} ${n(y - between(0.15, 1) * amp)}`
    return `${d}L1720 ${y}V760H-60Z`
  }
  const defs =
    `<linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="-1000" x2="0" y2="660"><stop offset="0" stop-color="#8fa3b5"/><stop offset=".42" stop-color="#b4c0c8"/><stop offset=".64" stop-color="#d6d6d0"/><stop offset=".82" stop-color="#f3e7d6"/><stop offset=".93" stop-color="#f3d9c6"/><stop offset="1" stop-color="#e6c0b2"/></linearGradient>` +
    `<radialGradient id="sun"><stop offset="0" stop-color="#fffaf0"/><stop offset=".18" stop-color="#fff0d2" stop-opacity=".9"/><stop offset=".55" stop-color="#fbdfb9" stop-opacity=".4"/><stop offset="1" stop-color="#fbdfb9" stop-opacity="0"/></radialGradient>` +
    `<filter id="cloudy" x="-20%" y="-60%" width="140%" height="220%"><feTurbulence type="fractalNoise" baseFrequency=".014 .022" numOctaves="3" seed="8" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="34" result="d"/><feGaussianBlur in="d" stdDeviation="3.200"/></filter>` +
    blur('haze', 3)
  const rays = times(7, (i) => path(`M1390 250L${n(560 + i * 170)} 960h${n(40 + i * 9)}Z`, '#fff3d8', 'fill-opacity=".13"'))
  return [
    defs,
    `<rect x="-60" y="-1000" width="1760" height="1960" fill="url(#sky)"/>` +
      circle(1390, 250, 520, 'url(#sun)') +
      cloud(1010, 150, 460, '#fffaf0', '#e4cfc8') +
      cloud(1480, 372, 420, '#fff4e2', '#e9c9bb') +
      cloud(800, 330, 430, '#fff8ea', '#e6cfc6') +
      cloud(260, 120, 520, '#fbf5e9', '#d5d0cd') +
      cloud(180, 480, 520, '#fff4e4', '#eacdc0') +
      cloud(1250, -90, 420, '#f6f1e8', '#c5c8cb') +
      cloud(860, -270, 380, '#eceae4', '#b3bec6') +
      cloud(1370, -430, 340, '#dfe1de', '#a6b3be') +
      `<g filter="url(#haze)">${path(ridge(590, 150, 118), '#a9b3bb', 'fill-opacity=".55"')}${path(ridge(620, 96, 86), '#93a2a6', 'fill-opacity=".6"')}${rays}</g>`,
  ]
}

function palaceLayer() {
  rand = seeded(33)
  const far = ['#8c9c8f', '#a5b19b', '#c6c8a8']
  const mid = ['#6a7f6d', '#8b9c7d', '#b9bf95']
  const near = ['#4f6558', '#73886c', '#a9b487']
  const defs =
    lightDefs +
    botanyDefs +
    gradient('lawn', [[0, '#b7bf95'], [0.35, '#94a67f'], [1, '#61775f']]) +
    gradient('gravel', [[0, '#f6e8d0'], [1, '#e3d1b4']]) +
    gradient('mist', [[0, '#f8e5d0', 0], [0.6, '#f8e5d0', 0.55], [1, '#f8e5d0', 0]]) +
    blur('soft', 6) +
    blur('fog', 14) +
    rough('leafy', 0.09, 9) +
    rough('canopy', 0.055, 22)
  const treeline = times(24, (i) => tree(-30 + i * 74 + between(-16, 16), 652, between(38, 62), far))
  return [
    defs,
    `<g filter="url(#canopy)">${treeline}</g>` +
      `<g filter="url(#canopy)">${tree(690, 656, 66, mid)}${tree(1562, 660, 82, mid)}${tree(60, 668, 84, mid)}${tree(250, 662, 56, mid)}</g>` +
      `<g filter="url(#leafy)">${[640, 604, 1590].map((x, i) => cypress(x, 662, 15, 150 - i * 22, mid)).join('')}</g>` +
      `<rect x="-60" y="560" width="1760" height="120" fill="url(#mist)" filter="url(#fog)"/>` +
      `<g transform="translate(${PALACE.x} ${PALACE.y}) scale(${PALACE.scale})">${palace()}</g>` +
      garden() +
      `<g filter="url(#canopy)">${tree(-10, 742, 104, near)}</g>`,
  ]
}

function foregroundLayer(tall) {
  rand = seeded(58)
  const baluster = (x) =>
    path(`M${x - 6} 884h12v-6c-1-4 5-8 5-17 0-10-8-14-7-24h-8c1 10-7 14-7 24 0 9 6 13 5 17z`, 'url(#round)', 'stroke="#b9a37c" stroke-width=".7"')
  const pedestal = (x) =>
    rect(x - 34, 806, 68, 100, 'url(#stone)', 'stroke="#c7b48f"') +
    rect(x - 34, 806, 68, 100, 'url(#sideLight)') +
    rect(x - 24, 834, 48, 46, 'none', 'stroke="#c7b48f" stroke-width="1.200"') +
    use('cream', x, 857, 1.35) +
    rect(x - 40, 800, 80, 12, '#fffaf0', 'stroke="#c7b48f"') +
    rect(x - 38, 812, 76, 8, 'url(#under)')
  const urn = (x) =>
    path(`M${x - 13} 800h26l-5-8q-3-7 6-13 24-14 26-45h-80q2 31 26 45 9 6 6 13z`, 'url(#round)', 'stroke="#b9a37c"') +
    line(`M${x - 34} 752q34 9 68 0M${x - 26} 766q26 8 52 0`, GOLD, 1.4) +
    rect(x - 45, 728, 90, 9, '#fffaf0', 'stroke="#b9a37c"') +
    roseMound(x, 710, 52, 28, 22, 1.35) +
    roseMound(x - 30, 748, 15, 22, 5, 0.95) +
    roseMound(x + 32, 744, 13, 18, 4, 0.95)
  const posts = tall ? [746, 1494] : [96, 636, 1504]
  const urns = tall ? [746, 1494] : [96, 1504]
  const count = 58
  return [
    lightDefs + botanyDefs + rough('leafy', 0.09, 9),
    rect(-60, 832, 1760, 60, '#5c4f45', 'fill-opacity=".16"') +
      times(count, (i) => baluster(-22 + i * 29)) +
      rect(-60, 884, 1760, 26, '#efe4cd', 'stroke="#c7b48f"') +
      rect(-60, 812, 1760, 20, 'url(#stone)', 'stroke="#c7b48f"') +
      rect(-60, 806, 1760, 9, '#fffaf0', 'stroke="#c7b48f" stroke-width=".7"') +
      rect(-60, 832, 1760, 7, 'url(#under)') +
      posts.map(pedestal).join('') +
      urns.map(urn).join('') +
      (tall
        ? roseMound(1530, 862, 40, 34, 12, 1.5)
        : roseMound(14, 850, 66, 46, 22, 1.6) + roseMound(1588, 846, 58, 52, 20, 1.6) + roseMound(1390, 818, 46, 13, 9, 1.05) + roseMound(212, 818, 42, 12, 8, 1.05)),
  ]
}

function boughLayer() {
  rand = seeded(91)
  const stem = (d, w) => line(d, '#75695c', w, 'stroke-linecap="round"')
  const along = (pts, size) =>
    pts.map(([x, y, a], i) => times(4, (k) => use(`leaf${(i + k) % 3}`, x, y, size * between(1.3, 1.9), a + (k % 2 ? 1 : -1) * between(20, 70))) ).join('')
  return [
    botanyDefs,
    stem('M420 -6C340 22 250 24 158 62 110 82 72 96 38 132', 5) +
      stem('M300 22C262 62 244 98 240 150', 3.4) +
      stem('M400 0C392 70 372 130 380 214', 3.8) +
      stem('M158 62C130 58 104 46 82 52', 2.4) +
      along([[360, 14, 160], [290, 24, 170], [225, 38, 160], [170, 58, 150], [120, 78, 150], [78, 98, 140], [48, 122, 130], [270, 54, 110], [250, 92, 100], [242, 134, 95], [394, 60, 100], [380, 120, 95], [376, 170, 90], [380, 206, 90], [92, 50, 180]], 1) +
      roseMound(356, 26, 56, 30, 13, 1.9) +
      roseMound(240, 36, 34, 18, 6, 1.6) +
      roseMound(388, 98, 20, 40, 7, 1.6) +
      [[150, 66, 1.7, 'cream'], [96, 88, 1.45, 'blush'], [240, 150, 1.4, 'blush'], [380, 210, 1.5, 'cream'], [42, 128, 1, 'wine'], [84, 52, 0.95, 'blush']]
        .map(([x, y, s, r]) => use(r, x, y, s, between(0, 360)))
        .join(''),
  ]
}

/** A spray of roses for the foot of a frame. */
function sprayLayer() {
  rand = seeded(140)
  const side = (s) =>
    line(`M200 74Q${200 + s * 90} 92 ${200 + s * 178} 34`, '#75695c', 3, 'stroke-linecap="round"') +
    [30, 62, 94, 124, 150, 172].map((d, i) => {
      const y = 76 + d * 0.1 - (d / 172) ** 2 * 54
      return use(`leaf${i % 3}`, 200 + s * d, y, 1.7 - i * 0.12, s > 0 ? -38 : 218) + use(`leaf${(i + 1) % 3}`, 200 + s * d, y, 1.6 - i * 0.12, s > 0 ? 34 : 146)
    }).join('') +
    use('cream', 200 + s * 112, 72, 1.25, 40) + use('blush', 200 + s * 150, 53, 0.95, 80) + use('wine', 200 + s * 176, 36, 0.7, 10)
  return [
    botanyDefs,
    side(-1) + side(1) + roseMound(200, 72, 66, 26, 9, 1.7) +
      use('blush', 200, 70, 3, 12) + use('cream', 158, 78, 2.2, 50) + use('wine', 242, 78, 2.2, 90),
  ]
}

/** The library interior: a tall window of evening light between walls of books. */
function libraryLayer() {
  rand = seeded(404)
  const CLOTHS = ['#566b5e', '#7f515d', '#d9cbb0', '#77645a', '#5f7890', '#a87680', '#8b9b78', '#49617b', '#c9b489']
  const pick = (list) => list[Math.floor(rand() * list.length)]
  const WOOD = '#1d2e42'

  const shelfRow = (x, base, w, h) => {
    let out = rect(x, base - h, w, h, '#14212f') + rect(x, base - h, w, 9, 'url(#shade)')
    let at = x + 3
    const end = x + w - 4
    while (at < end - 8) {
      if (rand() < 0.05 && end - at > 46) {
        // a short pile lying flat
        out += times(3, (i) => rect(at + i * 2, base - 8 - i * 8, 40 - i * 4, 7.4, pick(CLOTHS), 'rx="1"') + rect(at + i * 2 + 5, base - 8 - i * 8, 1.6, 7.4, '#dcc697'))
        at += 46
        continue
      }
      const bw = Math.min(between(7, 15), end - at)
      const bh = h * between(0.64, 0.86)
      const cloth = pick(CLOTHS)
      out += rect(at, base - bh, bw, bh, cloth) + rect(at, base - bh, bw, bh, 'url(#spine)')
      if (bw > 8) {
        out += [0.14, 0.2, 0.8].map((t) => rect(at + 1, base - bh + bh * t, bw - 2, 1.1, '#dcc697', 'fill-opacity=".85"')).join('')
        if (rand() < 0.4) out += rect(at + 2, base - bh * 0.68, bw - 4, bh * 0.2, '#dcc697', 'fill-opacity=".55"')
      }
      at += bw + 0.6
    }
    return out + rect(x - 2, base, w + 4, 6, '#34506b') + rect(x - 2, base, w + 4, 1.4, GOLD)
  }
  const bay = (x, w) => {
    const top = [66, 124, 182].map((y) => shelfRow(x, y + 28, w, 50)).join('')
    const low = [330, 396, 462].map((y) => shelfRow(x, y, w, 58)).join('')
    return rect(x - 6, 0, w + 12, 520, WOOD) + top + low + rect(x - 6, 470, w + 12, 50, '#263b52') + rect(x + 8, 479, w - 16, 31, 'none', `stroke="${GOLD}" stroke-width="1.2"`)
  }
  const pillar = (x) =>
    rect(x - 13, 0, 26, 520, 'url(#round)') +
    line(`M${x - 5} 22V500M${x} 22V500M${x + 5} 22V500`, '#cbb994', 0.8) +
    path(`M${x - 13} 26L${x - 20} 6H${x + 20}L${x + 13} 26Z`, '#dcc697', 'stroke="#96804f" stroke-width=".6"') +
    rect(x - 19, 500, 38, 20, '#efe4cd', 'stroke="#c7b48f" stroke-width=".6"')
  const side = (dir) => {
    const inner =
      bay(26, 220) + bay(284, 214) + pillar(4) + pillar(265) +
      // gallery floor and railing
      rect(-10, 226, 540, 9, '#fffaf0', 'stroke="#c7b48f" stroke-width=".6"') + rect(-10, 235, 540, 7, '#dcc697') + rect(-10, 242, 540, 12, 'url(#under)') +
      railing(-6, 526, 226, 40, 11) +
      pillar(520)
    return dir > 0 ? inner : `<g transform="translate(1600 0) scale(-1 1)">${inner}</g>`
  }
  const left = 545
  const right = 1055
  const mid = 800
  const arch = `M${left} 520V250A255 232 0 0 1 ${right} 250V520Z`
  const curtain =
    path('M540 -4H700C672 90 612 170 584 300 604 380 596 470 606 520H540Z', '#a87680') +
    times(6, (i) => line(`M${556 + i * 22} 0C${552 + i * 14} 120 ${552 + i * 5} 220 ${553 + i * 5} 306C${556 + i * 8} 400 ${551 + i * 8} 470 ${551 + i * 9} 520`, i % 2 ? '#7f515d' : '#cfa6ab', 2.6, 'stroke-opacity=".55"')) +
    rect(536, 294, 54, 13, '#c3a974', 'rx="6"') + circle(590, 301, 7, '#dcc697')
  return [
    botanyDefs +
      gradient('round', [[0, '#cbbca3'], [0.35, '#efe3cd'], [0.72, '#fffaf0'], [1, '#dfceb0']], false) +
      gradient('under', [[0, '#0f1b28', 0.6], [1, '#0f1b28', 0]]) +
      gradient('shade', [[0, '#000', 0.5], [1, '#000', 0]]) +
      gradient('spine', [[0, '#000', 0.34], [0.35, '#fff', 0.22], [0.7, '#fff', 0], [1, '#000', 0.3]], false) +
      gradient('pane', [[0, '#e9e6de'], [0.5, '#fdf8ec'], [0.85, '#f9e8cf'], [1, '#efd3bf']]) +
      gradient('floor', [[0, '#5d4b40'], [1, '#3f332d']]) +
      '<radialGradient id="glow"><stop offset="0" stop-color="#fff3d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d8" stop-opacity="0"/></radialGradient>' +
      blur('soft', 12) + rough('leafy', 0.09, 9),
    rect(0, 0, 1600, 600, WOOD) +
      path(arch, 'url(#pane)') +
      `<g filter="url(#leafy)" opacity=".5">${times(26, (i) => circle(560 + i * 20, 520 - between(0, 34), between(16, 34), i % 2 ? '#a5b19b' : '#c6c8a8'))}</g>` +
      line(`M${mid} 18V520M672 46V520M928 46V520M${left} 250H${right}M${left} 386H${right}`, '#e3d6bb', 3, 'stroke-opacity=".5"') +
      line(arch, '#f3e8d2', 14) + line(arch, GOLD, 2) +
      side(1) + side(-1) +
      curtain + `<g transform="translate(1600 0) scale(-1 1)">${curtain}</g>` +
      // library ladder
      line('M196 246L150 522M244 246L198 522', '#c3a974', 6, 'stroke-linecap="round"') +
      times(9, (i) => line(`M${n(191 - i * 5)} ${270 + i * 29}h48`, '#dcc697', 4)) +
      rect(0, 520, 1600, 80, 'url(#floor)') +
      times(20, (i) => line(`M${i * 84} 520L${(i * 84 - 800) * 1.35 + 800} 600`, '#2f2621', 1.2, 'stroke-opacity=".5"')) +
      `<g filter="url(#soft)">${path('M600 520H1000L1090 600H510Z', '#f3d9b6', 'fill-opacity=".5"')}</g>` +
      ellipse(mid, 280, 640, 330, 'url(#glow)') +
      [[556, 505], [1044, 505]].map(([x, y]) => roseMound(x, y - 40, 44, 26, 13, 1.25) + path(`M${x - 22} ${y - 26}h44l-6 40h-32z`, 'url(#round)', 'stroke="#b9a37c"') + rect(x - 26, y - 30, 52, 7, '#fffaf0', 'stroke="#b9a37c"')).join(''),
  ]
}

/** The academy observatory: a gilt star chart over a terrace at dusk. */
function observatoryLayer() {
  rand = seeded(1204)
  const CX = 800
  const CY = 265
  const polar = (r, deg) => [CX + Math.cos((deg * Math.PI) / 180) * r, CY + Math.sin((deg * Math.PI) / 180) * r]
  const ring = (r, w, o) => circle(CX, CY, r, 'none', `stroke="#dcc697" stroke-width="${w}" stroke-opacity="${o}"`)
  const ticks = (r1, r2, count, w, o) =>
    line(times(count, (i) => {
      const [x1, y1] = polar(r1, (i / count) * 360)
      const [x2, y2] = polar(r2, (i / count) * 360)
      return `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`
    }), '#dcc697', w, `stroke-opacity="${o}"`)
  const star = (x, y, r) => path(`M${n(x)} ${n(y - r)}Q${n(x)} ${n(y)} ${n(x + r)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y + r)}Q${n(x)} ${n(y)} ${n(x - r)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y - r)}Z`, '#fbf1d8')
  const constellation = (points) =>
    line('M' + points.map((p) => p.join(' ')).join('L'), '#dcc697', 1.2, 'stroke-opacity=".6"') + points.map(([x, y], i) => star(x, y, i % 3 ? 7 : 11)).join('')
  const telescope =
    line('M330 468L286 566M330 468L372 566M330 468V566', '#8f7747', 8, 'stroke-linecap="round"') +
    line('M328 468L284 566M328 468L370 566', '#dcc697', 2) +
    `<g transform="translate(330 456) rotate(-32)">${
      rect(-96, -9, 60, 18, 'url(#brass)', 'rx="3"') + rect(-108, -12, 14, 24, '#7f515d', 'rx="3"') + rect(-40, -14, 92, 28, 'url(#brass)', 'rx="3"') +
      rect(46, -19, 76, 38, 'url(#brass)', 'rx="3"') + rect(116, -23, 12, 46, '#dcc697', 'rx="3"') + rect(-46, -16, 9, 32, '#8f7747') + rect(43, -21, 9, 42, '#8f7747')
    }</g>` + circle(330, 462, 10, '#dcc697', 'stroke="#8f7747" stroke-width="2"')
  const armillary = (x, y, r) =>
    line(`M${x} ${y + r}V566M${x - 34} 566Q${x} 540 ${x + 34} 566Z`, '#a38853', 9) +
    circle(x, y, r * 0.3, '#5f7a94', 'stroke="#dcc697" stroke-width="1.5"') +
    path(`M${x - 9} ${y - 12}q12-6 16 4-2 10-12 10-9-4-4-14Z`, '#b9949c') +
    [0, 60, 120].map((a) => `<g transform="rotate(${a} ${x} ${y})">${ellipse(x, y, r, r * 0.32, 'none', 'stroke="#c3a974" stroke-width="4"') + ellipse(x, y, r, r * 0.32, 'none', 'stroke="#f0dcae" stroke-width="1"')}</g>`).join('') +
    circle(x, y, r, 'none', 'stroke="#c3a974" stroke-width="7"') + circle(x, y, r, 'none', 'stroke="#f0dcae" stroke-width="1.5"') +
    line(`M${x - r * 0.75} ${y + r * 0.9}L${x + r * 0.75} ${y - r * 0.9}`, '#dcc697', 3)
  return [
    botanyDefs +
      gradient('dusk', [[0, '#1b2b3d'], [0.5, '#2c4560'], [0.8, '#6d7389'], [1, '#c7a6a4']]) +
      gradient('brass', [[0, '#f0dcae'], [0.4, '#c3a974'], [1, '#7d6740']]) +
      blur('haze', 26),
    rect(0, 0, 1600, 600, 'url(#dusk)') +
      ellipse(300, 470, 420, 34, '#d3b1b4', 'fill-opacity=".28" filter="url(#haze)"') + ellipse(1330, 440, 420, 30, '#ecd6d3', 'fill-opacity=".24" filter="url(#haze)"') +
      times(190, () => circle(between(0, 1600), between(0, 1) ** 1.5 * 440, between(0.5, 1.7), '#fbf1d8', `fill-opacity="${n(between(0.35, 0.95))}"`)) +
      ring(214, 1.6, 0.9) + ring(226, 1, 0.5) + ticks(214, 226, 72, 1, 0.7) +
      ring(338, 1.2, 0.55) + ring(352, 1, 0.35) + ticks(338, 352, 120, 0.8, 0.45) + ring(520, 1, 0.35) + ring(720, 1, 0.25) +
      line(times(12, (i) => { const [a, b] = polar(226, i * 30 + 15); const [c, d] = polar(720, i * 30 + 15); return `M${n(a)} ${n(b)}L${n(c)} ${n(d)}` }), '#dcc697', 0.8, 'stroke-opacity=".22"') +
      ellipse(CX, CY, 520, 190, 'none', `stroke="#dcc697" stroke-width="1" stroke-opacity=".35" transform="rotate(-14 ${CX} ${CY})"`) +
      constellation([[120, 90], [196, 60], [262, 112], [344, 96], [392, 168], [330, 232], [262, 112]]) +
      constellation([[1180, 70], [1244, 128], [1330, 110], [1408, 164], [1500, 130]]) +
      constellation([[1222, 236], [1290, 268], [1368, 250], [1290, 268], [1302, 338]]) +
      constellation([[96, 300], [168, 276], [214, 330], [290, 318]]) +
      // moon
      path('M1088 49A30 30 0 1 0 1109 88 25 25 0 1 1 1088 49Z', '#f7ead0') +
      cypress(64, 560, 26, 210, ['#2a3f4d', '#334b56', '#3f5a60']) + cypress(140, 560, 20, 150, ['#2a3f4d', '#334b56', '#3f5a60']) +
      cypress(1540, 560, 26, 220, ['#2a3f4d', '#334b56', '#3f5a60']) + cypress(1468, 560, 20, 150, ['#2a3f4d', '#334b56', '#3f5a60']) +
      railing(-10, 1610, 560, 52, 17) +
      rect(0, 560, 1600, 40, '#e6dcc8') + rect(0, 560, 1600, 3, '#fffaf0') + rect(0, 586, 1600, 14, '#c9bba2') +
      telescope + armillary(1262, 420, 76) +
      roseMound(520, 562, 54, 24, 14, 1.35) + roseMound(1090, 562, 54, 24, 14, 1.35),
  ]
}

/** A quill resting in its inkwell, seen from above. */
function quillLayer() {
  rand = seeded(55)
  const P = [[84, 560], [96, 300], [268, 34]]
  const at = (t) => [0, 1].map((k) => (1 - t) ** 2 * P[0][k] + 2 * t * (1 - t) * P[1][k] + t * t * P[2][k])
  const normal = (t) => {
    const [dx, dy] = [0, 1].map((k) => 2 * (1 - t) * (P[1][k] - P[0][k]) + 2 * t * (P[2][k] - P[1][k]))
    const l = Math.hypot(dx, dy)
    return [-dy / l, dx / l, dx / l, dy / l]
  }
  const width = (t) => 46 * Math.sin(Math.min(1, (t - 0.26) / 0.74) ** 0.7 * Math.PI) ** 0.62
  const vane = (s, scale) => {
    const edge = Array.from({ length: 41 }, (_, i) => {
      const t = 0.27 + (i / 40) * 0.73
      const [x, y] = at(t)
      const [nx, ny, tx, ty] = normal(t)
      const w = width(t) * scale * (i % 9 === 5 ? 0.72 : 1)
      return `${n(x + nx * w * s + tx * w * 0.55)} ${n(y + ny * w * s + ty * w * 0.55)}`
    })
    const spine = Array.from({ length: 21 }, (_, i) => at(1 - (i / 20) * 0.73).map(n).join(' '))
    return `M${edge.join('L')}L${spine.join('L')}Z`
  }
  const barbs = (s, scale) => line(times(58, (i) => {
    const t = 0.29 + (i / 58) * 0.69
    const [x, y] = at(t)
    const [nx, ny, tx, ty] = normal(t)
    const w = width(t) * scale * 0.94
    return `M${n(x)} ${n(y)}L${n(x + nx * w * s + tx * w * 0.5)} ${n(y + ny * w * s + ty * w * 0.5)}`
  }), '#a98f86', 0.7, 'stroke-opacity=".55"')
  const shaft = `M${P[0].join(' ')}Q${P[1].join(' ')} ${P[2].join(' ')}`
  return [
    blur('cast', 7) + '<radialGradient id="glass" cx=".35" cy=".3"><stop offset="0" stop-color="#8fa5ba"/><stop offset=".45" stop-color="#3f5b77"/><stop offset="1" stop-color="#14212f"/></radialGradient>' + gradient('plume', [[0, '#fffaf0'], [0.6, '#f1e2d4'], [1, '#cfa6ab']]),
    `<g transform="translate(14 18)" filter="url(#cast)" opacity=".5">${path(vane(1, 1), '#0b141e') + path(vane(-1, 0.72), '#0b141e') + circle(84, 566, 56, '#0b141e')}</g>` +
      circle(84, 566, 56, 'url(#glass)', 'stroke="#c3a974" stroke-width="4"') + circle(84, 566, 47, 'none', 'stroke="#dcc697" stroke-width="1" stroke-opacity=".7"') +
      circle(84, 566, 27, '#c3a974') + circle(84, 566, 21, '#0b141e') + ellipse(78, 560, 9, 5, '#3f5b77', 'fill-opacity=".7"') +
      path(vane(1, 1), 'url(#plume)') + path(vane(-1, 0.72), 'url(#plume)') + barbs(1, 1) + barbs(-1, 0.72) +
      line(shaft, '#8f7747', 4.5, 'stroke-linecap="round"') + line(shaft, '#f0dcae', 2, 'stroke-linecap="round"'),
  ]
}

/** Sealed letters, a stick of wax and a cut rose. */
function lettersLayer() {
  rand = seeded(71)
  const seal = (x, y) =>
    path(`M${x} ${y - 25}q16-3 21 10 9 12 0 23-6 16-22 16-17 3-24-12-8-14 2-24 7-14 23-13Z`, '#8b5a66') + circle(x, y, 16, '#7f515d', 'stroke="#5e3a45" stroke-width="1.5"') +
    `<g transform="translate(${x} ${y}) scale(1.150)">${roseShape(ROSES.wine)}</g>`
  const envelope = (x, y, turn, paper) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})">${
      rect(-104, -62, 220, 140, '#0b141e', 'fill-opacity=".45" filter="url(#cast)"') + rect(-110, -70, 220, 140, paper) +
      line('M-110 70L-14-2M110 70L14-2', '#cbb994', 1.4) + path('M-110-70H110L10 14Q0 21-10 14Z', '#f6ecda', 'stroke="#cbb994" stroke-width="1.4"') + rect(-104, -64, 208, 128, 'none', 'stroke="#b49a68" stroke-width=".8" stroke-opacity=".7"') + seal(0, 14)
    }</g>`
  return [
    botanyDefs + blur('cast', 7) + gradient('wax', [[0, '#c99ca2'], [0.4, '#8b5a66'], [1, '#5e3a45']]),
    envelope(158, 118, -14, '#efe3cd') + envelope(170, 262, 9, '#fbf4e6') +
      `<g transform="translate(66 440) rotate(-24)">${rect(-10, -66, 28, 150, '#0b141e', 'fill-opacity=".45" filter="url(#cast)"') + rect(-13, -72, 26, 148, 'url(#wax)', 'rx="3"') + rect(-13, -30, 26, 34, '#dcc697') + line('M-13-25H13M-13-1H13', '#8f7747', 1.2)}</g>` +
      line('M170 634C196 560 200 520 214 440', '#0b141e', 9, 'stroke-opacity=".4" filter="url(#cast)"') + line('M166 628C192 556 196 516 212 436', '#4c6157', 5, 'stroke-linecap="round"') +
      [[178, 596, 200], [186, 572, 20], [194, 540, 215], [200, 510, 25], [205, 480, 200]].map(([x, y, a], i) => use(`leaf${i % 3}`, x, y, 3, a)).join('') +
      times(5, (i) => use('leaf0', 214, 432, 2.2, 30 + i * 30)) + use('blush', 216, 414, 4.6, 20),
  ]
}

for (const [view, viewBox] of Object.entries(VIEWS)) {
  save(`estate-sky-${view}`, viewBox, ...skyLayer())
  save(`estate-palace-${view}`, viewBox, ...palaceLayer())
  save(`estate-terrace-${view}`, viewBox, ...foregroundLayer(view === 'tall'))
}
save('rose-bough', '0 0 420 240', ...boughLayer())
save('rose-spray', '0 0 400 130', ...sprayLayer())
save('library', '0 0 1600 600', ...libraryLayer())
save('observatory', '0 0 1600 600', ...observatoryLayer())
save('quill', '0 0 340 670', ...quillLayer())
save('letters', '0 0 320 650', ...lettersLayer())
console.log('Estate artwork written to src/assets/images')
