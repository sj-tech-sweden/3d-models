import { METAL, DARK, CABINET, TOUCH, clamp, box, ball, bar, wedge, arc, plate, smooth, mirrored, standOrLie, shift, lengthwise } from '../parts.js'

const WOOD = '#8a4b2a'
const EBONY = '#1d1a19'
const BRASS = '#d0a544'

// Two crossed frames that something flat lies on, seen from the player.
function crossStand(w, d, h) {
  const r = Math.min(w * 0.012, d * 0.05, h * 0.025)
  const foot = d / 2 - r
  return [
    ...[-1, 1].flatMap(lean => [
      bar([lean * r * 1.2, -lean * foot * 0.8, r * 3], [lean * r * 1.2, lean * foot * 0.8, h - r * 3], r * 1.2, CABINET),
      ...[[r, -0.8], [h - r * 2, 0.8]].map(([z, y]) => bar([-w / 2 + r, lean * y * foot, z + r * 0.5], [w / 2 - r, lean * y * foot, z + r * 0.5], r, z === r ? DARK : CABINET)),
      bar([lean * r * 1.2, -lean * foot * 0.8, r], [lean * r * 1.2, -lean * foot * 0.8, r * 3.1], r, CABINET),
      bar([lean * r * 1.2, lean * foot * 0.8, h - r * 3.1], [lean * r * 1.2, lean * foot * 0.8, h - r], r, CABINET),
    ]),
    bar([-r * 4, 0, h / 2], [r * 4, 0, h / 2], r * 2, METAL, 'metal'),
  ]
}

// With a height that is too much for the keys alone, it is on its stand.
function keyboard(w, d, h) {
  if (h <= Math.max(w * 0.4, d)) return keys(w, d, h)
  const top = Math.min(w * 0.1, h * 0.14)
  return [...crossStand(w * 0.7, d, h - top), ...shift(keys(w, d, top), [0, 0, h - top])]
}

function keys(w, d, h) {
  const deck = h * 0.7
  const white = clamp(Math.round(w / 2.4), 14, 52)
  const step = (w * 0.94) / white
  const out = [
    box(0, 0, deck / 2, w, d, deck, CABINET),
    box(0, -d * 0.26, (deck + h * 0.96) / 2, w, d * 0.46, h * 0.96 - deck, '#34373c'),
    box(0, d * 0.22, deck + h * 0.05, w * 0.94, d * 0.46, h * 0.1, '#e9edf2'),
    box(0, -d * 0.3, h * 0.97, w * 0.16, d * 0.2, h * 0.02, TOUCH, 'screen'),
    ...[-0.4, -0.34, -0.28, -0.22, 0.16, 0.22, 0.28].map(x => bar([x * w, -d * 0.3, h * 0.95], [x * w, -d * 0.3, h], Math.min(w * 0.012, d * 0.06), METAL, 'metal')),
  ]
  for (let i = 1; i < white; i += 1) {
    const x = -w * 0.47 + step * i
    out.push(box(x, d * 0.22, deck + h * 0.101, step * 0.08, d * 0.46, h * 0.006, '#6a6e74'))
    if (![0, 3].includes(i % 7)) out.push(box(x, d * 0.13, deck + h * 0.15, step * 0.55, d * 0.28, h * 0.12, DARK))
  }
  return out
}

function guitarAmp(w, d, h) {
  const top = h * 0.95
  const skin = clamp(d / 30, 0.2, 1.5)
  const corner = Math.min(w, d, h) * 0.09
  const knobs = [-0.36, -0.26, -0.16, -0.06, 0.04, 0.14, 0.24]
  return [
    box(0, -skin, top / 2, w * 0.99, d - 2 * skin, top * 0.99, CABINET),
    box(0, d / 2 - 1.5 * skin, top * 0.4, w * 0.9, skin, top * 0.7, '#6f6a5c', 'grille'),
    box(0, d / 2 - 1.5 * skin, top * 0.86, w * 0.9, skin, top * 0.14, '#c9b27a', 'metal'),
    ...knobs.map(x => bar([x * w, d / 2 - skin, top * 0.86], [x * w, d / 2, top * 0.86], Math.min(w * 0.03, top * 0.045), DARK)),
    box(w * 0.36, d / 2 - 0.7 * skin, top * 0.86, w * 0.03, skin * 0.8, top * 0.05, '#e0564a', 'screen'),
    ...[-1, 1].flatMap(sx => [-1, 1].flatMap(sy => [corner / 2, top - corner / 2].map(z => ball(sx * (w - corner) / 2, sy * (d - corner) / 2, z, corner, corner, corner, METAL, 'metal')))),
    ...[-1, 1].map(side => box(side * w * 0.15, 0, (top + h) / 2, w * 0.03, d * 0.1, h - top, METAL, 'metal')),
    box(0, 0, h * 0.99, w * 0.33, d * 0.1, h * 0.02, DARK),
  ]
}

// Seen from the audience: the bass drum in front, and the stool behind it.
function drumKit(w, d, h) {
  const size = Math.min(w, d)
  const tube = Math.min(size, h) * 0.008
  const drum = (x, y, z0, z1, r) => [
    bar([x * w, y * d, z0 * h], [x * w, y * d, z1 * h], r * size, '#a33a33', 'gloss'),
    ...[z0, z1].map(z => bar([x * w, y * d, (z - 0.012) * h], [x * w, y * d, (z + 0.012) * h], r * size * 1.04, METAL, 'metal')),
    bar([x * w, y * d, (z1 + 0.012) * h], [x * w, y * d, (z1 + 0.018) * h], r * size * 0.97, '#e9edf2'),
  ]
  const cymbal = (x, y, z, r) => [
    bar([x * w, y * d, 0], [x * w, y * d, (z + 0.03) * h], tube, METAL, 'metal'),
    bar([x * w, y * d, z * h], [x * w, y * d, (z + 0.02) * h], r * size, '#c9a23a', 'metal', r * size * 0.2),
    ...[90, 210, 330].map(angle => bar([x * w + Math.cos(angle * Math.PI / 180) * size * 0.08, y * d + Math.sin(angle * Math.PI / 180) * size * 0.08, tube], [x * w, y * d, h * 0.14], tube, METAL, 'metal')),
  ]
  const kick = Math.min(w * 0.17, h * 0.24)
  const across = (from, to, r, color, finish) => bar([0, from * d, kick], [0, to * d, kick], r * kick, color, finish)
  return [
    across(-0.02, 0.4, 0.95, '#a33a33', 'gloss'),
    ...[-0.02, 0.4].map(y => across(y - 0.015, y + 0.015, 1, METAL, 'metal')),
    across(0.415, 0.42, 0.93, '#e9edf2'),
    across(0.42, 0.425, 0.3, DARK),
    ...[-0.12, 0.12].flatMap(x => drum(x, 0.08, 0.55, 0.7, 0.1)),
    bar([0, d * 0.08, 2 * kick * 0.95], [0, d * 0.08, h * 0.62], tube * 2, METAL, 'metal'),
    bar([-w * 0.12, d * 0.08, h * 0.6], [w * 0.12, d * 0.08, h * 0.6], tube * 1.5, METAL, 'metal'),
    ...drum(0.3, -0.16, 0.16, 0.46, 0.13),
    ...[60, 180, 300].map(angle => [w * 0.3 + Math.cos(angle * Math.PI / 180) * size * 0.13, -d * 0.16 + Math.sin(angle * Math.PI / 180) * size * 0.13]).map(([x, y]) => bar([x, y, 0], [x, y, h * 0.3], tube, METAL, 'metal')),
    ...drum(-0.26, -0.18, 0.4, 0.5, 0.11),
    bar([-w * 0.26, -d * 0.18, 0], [-w * 0.26, -d * 0.18, h * 0.4], tube * 2, METAL, 'metal'),
    ...cymbal(-0.34, 0.12, 0.9, 0.14), ...cymbal(0.34, 0.12, 0.95, 0.15), ...cymbal(-0.38, -0.3, 0.62, 0.11),
    bar([0, -d * 0.38, 0], [0, -d * 0.38, h * 0.36], tube * 2.5, METAL, 'metal'),
    bar([0, -d * 0.38, h * 0.36], [0, -d * 0.38, h * 0.42], size * 0.1, DARK),
  ]
}

// The right half of a body seen from the front, from its bottom to its top: half its width is 1.
const BODIES = {
  electric: [[0, 0], [0.55, 0.02], [0.95, 0.16], [1, 0.34], [0.8, 0.52], [0.74, 0.64], [0.84, 0.82], [0.78, 0.98], [0.6, 1], [0.44, 0.86], [0.26, 0.76], [0, 0.74]],
  acoustic: [[0, 0], [0.55, 0.02], [0.95, 0.17], [1, 0.32], [0.78, 0.52], [0.66, 0.62], [0.72, 0.76], [0.74, 0.86], [0.58, 0.97], [0.3, 1], [0, 1]],
  bowed: [[0, 0], [0.5, 0.02], [0.9, 0.12], [1, 0.25], [0.86, 0.36], [0.92, 0.4], [0.64, 0.47], [0.62, 0.55], [0.84, 0.64], [0.78, 0.69], [0.78, 0.82], [0.5, 0.96], [0.16, 1], [0, 1]],
}

// A guitar or a bowed instrument. `body` is how much of its length the body is, `thick` its depth as
// a share of that length, and `pin` the spike it stands on. With floor around it, it has a stand.
function stringed(w, d, h, { shape, body, thick, color, front, strings, pin = 0, dress }) {
  return standOrLie(w, d, h, (across, deep, tall, stands) => {
    const onStand = stands && deep > tall * 0.3
    const low = onStand ? tall * 0.06 : 0
    const length = tall - low
    const t = onStand ? length * thick : deep
    const wide = Math.min(across, length * 0.46)
    const start = low + length * pin
    const end = low + length * body
    const at = share => low + length * share // up from its lower end
    const inBody = share => start + (end - start) * share
    const face = t * 0.22 // the front of the body; the bridge and the strings are before it
    const neck = wide * (shape === 'electric' ? 0.15 : 0.17)
    const gauge = Math.min(neck, t) * 0.04
    const nut = 0.88
    const outline = (size, from, to) => smooth(mirrored(BODIES[shape]), [-(wide / 2) * size, from], [(wide / 2) * size, to])
    const string = i => ((i + 0.5) / strings - 0.5) * neck * 0.8
    const bridge = inBody(shape === 'electric' ? 0.24 : shape === 'acoustic' ? 0.26 : 0.4)
    return [
      plate(1, outline(1, start, end), -t * 0.5, face - t * 0.06, color, shape === 'electric' ? 'gloss' : 'wood'),
      plate(1, outline(0.95, start + (end - start) * 0.02, end - (end - start) * 0.02), face - t * 0.06, face, front, shape === 'electric' ? 'gloss' : 'wood'),
      ...(pin ? [bar([0, -t * 0.1, low], [0, -t * 0.1, start + length * 0.01], Math.min(wide * 0.015, t * 0.1), METAL, 'metal')] : []),
      box(0, face - t * 0.12, (inBody(0.75) + at(nut)) / 2, neck * 0.9, t * 0.2, at(nut) - inBody(0.75), shape === 'electric' ? '#a9794a' : color),
      box(0, face + t * 0.05, (inBody(0.6) + at(nut)) / 2, neck, t * 0.08, at(nut) - inBody(0.6), EBONY),
      box(0, face + t * 0.02, at(nut + 0.055), neck * (shape === 'bowed' ? 0.8 : 1.5), t * 0.12, length * 0.11, color, shape === 'electric' ? 'gloss' : 'wood'),
      ...Array.from({ length: strings }, (_, i) => bar([string(i), face + t * 0.17, bridge], [string(i), face + t * 0.12, at(nut)], gauge, '#d5d9de', 'metal')),
      ...Array.from({ length: strings }, (_, i) => {
        const side = i % 2 ? 1 : -1
        const z = at(nut + 0.02 + (0.075 * Math.floor(i / 2)) / Math.max(1, strings / 2 - 1))
        return bar([side * neck * 0.4, face, z], [side * neck * 1.1, face, z], Math.min(length * 0.006, t * 0.1), shape === 'bowed' ? EBONY : METAL)
      }),
      ...(shape === 'bowed' ? [ball(0, face - t * 0.05, at(0.98), neck * 0.9, t * 0.3, length * 0.04, color)] : []),
      ...dress({ wide, t, face, inBody, bridge, neck }),
      ...(onStand ? guitarStand(across, deep, tall, inBody(0.12), t) : []),
    ]
  })
}

// Two legs to the front, one to the back, a post behind the instrument and two arms under it.
function guitarStand(w, d, h, arms, t) {
  const r = Math.min(w, d, h) * 0.014
  const back = -t / 2 - r * 1.5
  const top = h * 0.4
  return [
    ...[-1, 1].map(side => bar([0, back, arms], [side * (w * 0.42), d / 2 - r, r], r, DARK)),
    bar([0, back, arms], [0, -d / 2 + r, r], r, DARK),
    bar([0, back, arms], [0, back, top], r, METAL, 'metal'),
    ...[-1, 1].map(side => bar([side * w * 0.18, back, arms], [side * w * 0.18, t / 2, arms * 0.55], r, DARK)),
    bar([-w * 0.18, back, arms], [w * 0.18, back, arms], r, DARK),
  ]
}

const pickups = (at, size = 1) => ({ wide, t, face, inBody, bridge, neck }) => [
  ...at.map(share => box(0, face + t * 0.05, inBody(share), neck * 1.5 * size, t * 0.1, wide * 0.09, DARK)),
  box(0, face + t * 0.09, bridge, neck * 1.4, t * 0.18, wide * 0.08, METAL, 'metal'),
  ...[0.14, 0.24, 0.34].map((share, i) => bar([wide * (0.36 - i * 0.03), face, inBody(share)], [wide * (0.36 - i * 0.03), face + t * 0.14, inBody(share)], wide * 0.03, '#d5d9de')),
]

const electricGuitar = (w, d, h) => stringed(w, d, h, { shape: 'electric', body: 0.44, thick: 0.05, color: '#a33a33', front: '#b8433a', strings: 6, dress: pickups([0.36, 0.52]) })
const bassGuitar = (w, d, h) => stringed(w, d, h, { shape: 'electric', body: 0.4, thick: 0.045, color: '#1f4f7a', front: '#2a6496', strings: 4, dress: pickups([0.42], 1.15) })

const acousticGuitar = (w, d, h) => stringed(w, d, h, {
  shape: 'acoustic', body: 0.47, thick: 0.1, color: WOOD, front: '#d6a868', strings: 6,
  dress: ({ wide, t, face, inBody, bridge, neck }) => [
    bar([0, face, inBody(0.56)], [0, face + t * 0.015, inBody(0.56)], wide * 0.15, WOOD),
    bar([0, face + t * 0.01, inBody(0.56)], [0, face + t * 0.025, inBody(0.56)], wide * 0.13, DARK),
    box(0, face + t * 0.08, bridge, neck * 2.4, t * 0.16, wide * 0.06, EBONY),
  ],
})

const bowed = ({ wide, t, face, inBody, bridge, neck }) => [
  box(0, face + t * 0.1, bridge, neck * 1.7, t * 0.2, wide * 0.035, '#d6a868'),
  box(0, face + t * 0.08, inBody(0.2), neck * 0.9, t * 0.08, (bridge - inBody(0)) * 0.55, EBONY), // tailpiece
  ...[-1, 1].flatMap(side => [
    box(side * wide * 0.22, face + t * 0.005, inBody(0.42), wide * 0.025, t * 0.02, (bridge - inBody(0)) * 0.42, DARK), // f holes
    ...[0.33, 0.51].map((share, i) => bar([side * wide * (0.235 - i * 0.035), face, inBody(share)], [side * wide * (0.235 - i * 0.035), face + t * 0.015, inBody(share)], wide * 0.025, DARK)),
  ]),
]
const violin = (w, d, h) => stringed(w, d, h, { shape: 'bowed', body: 0.6, thick: 0.1, color: '#7d3d1c', front: '#a65a2a', strings: 4, dress: bowed })
const cello = (w, d, h) => stringed(w, d, h, { shape: 'bowed', body: 0.67, thick: 0.13, pin: 0.08, color: '#7d3d1c', front: '#a65a2a', strings: 4, dress: bowed })
const doubleBass = (w, d, h) => stringed(w, d, h, { shape: 'bowed', body: 0.67, thick: 0.13, pin: 0.06, color: '#5f3018', front: '#8a4b2a', strings: 4, dress: bowed })

// Standing on its bell, or lying down.
function trumpet(w, d, h) {
  return standOrLie(w, d, h, (across, deep, tall) => {
    const bell = Math.min(across / 2, deep / 2, tall * 0.13)
    const r = bell * 0.1
    const gap = Math.min(across - 2 * r, tall * 0.2) / 2 // between the two long tubes
    const x = -Math.max(0, Math.min(across / 2 - bell, gap)) // the tube that ends in the bell
    const other = Math.min(x + 2 * gap, across / 2 - r)
    const tube = (from, to, size = r, end = size) => bar(from, to, size, BRASS, 'metal', end)
    const bend = (from, to, z, up) => arc(1, [(from + to) / 2, 0, z], [(to - from) / 2, tall * 0.06 * up], r, BRASS, { from: 0, to: 180, pieces: 8, finish: 'metal' })
    const valves = [-1, 0, 1].map(i => i * bell * 0.62)
    return [
      tube([x, 0, 0], [x, 0, tall * 0.03], bell, bell * 0.8),
      tube([x, 0, tall * 0.03], [x, 0, tall * 0.1], bell * 0.8, bell * 0.4),
      tube([x, 0, tall * 0.1], [x, 0, tall * 0.26], bell * 0.4, r * 1.4),
      tube([x, 0, tall * 0.26], [x, 0, tall * 0.78], r * 1.4, r),
      ...bend(x, other, tall * 0.78, 1),
      tube([other, 0, tall * 0.2], [other, 0, tall * 0.78]),
      ...bend(x + (other - x) * 0.6, other, tall * 0.2, -1),
      tube([x + (other - x) * 0.6, 0, tall * 0.2], [x + (other - x) * 0.6, 0, tall * 0.94]),
      tube([x + (other - x) * 0.6, 0, tall * 0.94], [x + (other - x) * 0.6, 0, tall], r * 1.2, r * 2.2),
      ...valves.flatMap(z => [
        bar([x + (other - x) * 0.04, 0, tall * 0.5 + z], [x + (other - x) * 0.9, 0, tall * 0.5 + z], bell * 0.24, BRASS, 'metal'),
        bar([other - (other - x) * 0.1, 0, tall * 0.5 + z], [other, 0, tall * 0.5 + z], bell * 0.2, METAL, 'metal'),
      ]),
    ]
  })
}

// Seen from the player: the keys at the front and the long bass side to the left. The lid is closed.
function grandPiano(w, d, h) {
  const body = [h * 0.56, h * 0.86]
  const lid = h * 0.03
  const rim = d * 0.3 // how deep the part with the keys is, where the right side is still straight
  // down the right side in a bow, round the tail and back up on the left, from 0 to 1
  const quarter = (i, from) => ((from + i / 8) * Math.PI) / 2
  const curve = [
    ...Array.from({ length: 13 }, (_, i) => [1 - 0.16 * (1 - Math.cos((i / 12) * Math.PI)), 0.3 + 0.46 * (i / 12)]),
    ...Array.from({ length: 8 }, (_, i) => [0.34 + 0.34 * Math.cos(quarter(i + 1, 0)), 0.76 + 0.24 * Math.sin(quarter(i + 1, 0))]),
    ...Array.from({ length: 8 }, (_, i) => [0.34 + 0.34 * Math.cos(quarter(i + 1, 1)), 0.76 + 0.24 * Math.sin(quarter(i + 1, 1))]),
  ]
  // the shape from above: inset by `edge`, and from the front or from behind the keys
  const outline = (edge, front) => {
    const place = ([x, y]) => [clamp(-w / 2 + x * w, -w / 2 + edge, w / 2 - edge), clamp(d / 2 - y * d, -d / 2 + edge, d / 2 - edge)]
    return [[0, front], [1, front], ...curve].map(place)
  }
  const edge = Math.min(w, d) * 0.012
  const deck = body[0] + (body[1] - body[0]) * 0.36
  const keys = clamp(Math.round(w / 2.8), 14, 52)
  const step = (w * 0.86) / keys
  const leg = Math.min(w, d) * 0.028
  const y = d / 2 - rim * 0.27
  const out = [
    plate(2, outline(edge, 0.24), body[0], body[1], '#22252a', 'gloss'),
    plate(2, outline(0, 0.22), body[1], body[1] + lid, CABINET, 'gloss'),
    box(0, y, body[0] + (deck - body[0]) / 2, w - 2 * edge, rim * 0.54, deck - body[0], '#22252a', 'gloss'),
    ...[-1, 1].map(side => box(side * (w * 0.465 - edge), y, (body[0] + body[1]) / 2, w * 0.07, rim * 0.54, body[1] - body[0], '#22252a', 'gloss')),
    box(0, y + rim * 0.04, deck + h * 0.008, w * 0.86, rim * 0.42, h * 0.016, '#e9edf2'),
    box(0, d / 2 - d * 0.235, body[1] + lid + (h - body[1] - lid) / 2, w * 0.5, d * 0.012, h - body[1] - lid, '#34373c'), // music desk
    ...[[-0.42, 0.36], [0.42, 0.36], [-0.22, -0.36]].flatMap(([x, at]) => [
      bar([x * w, at * d, h * 0.05], [x * w, at * d, body[0]], leg * 0.8, '#22252a', 'gloss', leg * 1.3),
      bar([x * w - leg * 0.4, at * d, h * 0.025], [x * w + leg * 0.4, at * d, h * 0.025], Math.min(h * 0.025, leg * 1.2), BRASS, 'metal'),
    ]),
    box(0, d * 0.3, h * 0.31, w * 0.1, d * 0.02, h * 0.5, '#22252a', 'gloss'), // pedals
    ...[-0.03, 0, 0.03].map(x => box(x * w, d * 0.335, h * 0.07, w * 0.014, d * 0.07, h * 0.015, BRASS, 'metal')),
  ]
  for (let i = 1; i < keys; i += 1) {
    const x = -w * 0.43 + step * i
    out.push(box(x, y + rim * 0.04, deck + h * 0.0165, step * 0.08, rim * 0.42, h * 0.001, '#6a6e74'))
    if (![2, 5].includes(i % 7)) out.push(box(x, y - rim * 0.03, deck + h * 0.022, step * 0.55, rim * 0.26, h * 0.012, DARK))
  }
  return out
}

// Eight pads to hit, on a stand when it is higher than the pads alone.
function samplePad(w, d, h) {
  const onStand = h > Math.max(w, d)
  const top = onStand ? Math.min(h * 0.12, Math.min(w, d) * 0.3) : h
  const z = h - top
  const body = top * 0.8
  const r = Math.min(w, d) * 0.03
  return [
    ...(onStand ? [
      bar([0, 0, h * 0.18], [0, 0, z], r, METAL, 'metal'),
      ...[90, 210, 330].map(angle => (angle * Math.PI) / 180).map(angle => bar([0, 0, h * 0.2], [Math.cos(angle) * (w * 0.46 - r), Math.sin(angle) * (d * 0.46 - r), r], r * 0.8, METAL, 'metal')),
    ] : []),
    box(0, 0, z + body / 2, w, d, body, CABINET),
    box(0, -d * 0.4, z + body + top * 0.03, w * 0.3, d * 0.12, top * 0.06, TOUCH, 'screen'),
    ...[-0.38, -0.26, 0.26, 0.38].map(x => bar([x * w, -d * 0.4, z + body], [x * w, -d * 0.4, z + top * 0.95], Math.min(w * 0.025, d * 0.04), METAL, 'metal')),
    ...[0, 1].flatMap(row => [0, 1, 2, 3].map(i => box(w * (-0.36 + i * 0.24), d * (-0.12 + row * 0.38), z + body + top * 0.05, w * 0.21, d * 0.33, top * 0.1, '#4a4d52'))),
    ...[0, 1].flatMap(row => [0, 1, 2, 3].map(i => box(w * (-0.36 + i * 0.24), d * (-0.265 + row * 0.38), z + body + top * 0.105, w * 0.17, d * 0.02, top * 0.02, row ? '#e0564a' : '#d9822b', 'screen'))),
  ]
}

// Two drums side by side, each in a basket with legs.
function congas(w, d, h) {
  const r = Math.min(w * 0.22, d * 0.44)
  const drum = (x, size, shell) => {
    const at = z => [x, 0, z * h]
    const wide = r * size
    return [
      bar(at(0.16), at(0.5), wide * 0.6, shell, undefined, wide * 0.95),
      bar(at(0.5), at(0.92), wide * 0.95, shell, undefined, wide * 0.8),
      bar(at(0.92), at(0.97), wide * 0.86, METAL, 'metal'),
      bar(at(0.97), at(1), wide * 0.8, '#e6d9bd'),
      bar(at(0.5), at(0.53), wide, METAL, 'metal'),
      ...[45, 135, 225, 315].map(angle => (angle * Math.PI) / 180).flatMap(angle => [
        bar([x + Math.cos(angle) * wide * 0.95, Math.sin(angle) * wide * 0.95, wide * 0.05], [x + Math.cos(angle) * wide * 0.95, Math.sin(angle) * wide * 0.95, h * 0.52], wide * 0.05, METAL, 'metal'),
        bar([x + Math.cos(angle) * wide * 0.84, Math.sin(angle) * wide * 0.84, h * 0.78], [x + Math.cos(angle) * wide * 0.84, Math.sin(angle) * wide * 0.84, h * 0.94], wide * 0.035, METAL, 'metal'),
      ]),
    ]
  }
  return [...drum(-w / 2 + r, 1, '#a65a2a'), ...drum(w / 2 - r, 0.92, '#a65a2a')]
}

// Standing on its bow with the bell up beside it, or lying down.
function saxophone(w, d, h) {
  return standOrLie(w, d, h, (across, deep, tall) => {
    const bell = Math.min(across * 0.3, deep * 0.5, tall * 0.13)
    const r = bell * 0.22
    const x = -across / 2 + bell * 0.5 + r // the long tube
    const mouth = across / 2 - bell // the bell
    const low = tall * 0.12
    const tube = (from, to, size, end = size) => bar(from, to, size, BRASS, 'metal', end)
    return [
      ...arc(1, [(x + mouth) / 2, 0, low], [(mouth - x) / 2, low - bell * 0.5], bell * 0.5, BRASS, { from: 180, to: 360, pieces: 10, finish: 'metal' }),
      tube([x, 0, low], [x, 0, tall * 0.86], bell * 0.5, r),
      tube([mouth, 0, low], [mouth, 0, tall * 0.36], bell * 0.5, bell * 0.66),
      tube([mouth, 0, tall * 0.36], [mouth, 0, tall * 0.44], bell * 0.66, bell),
      bar([mouth, 0, tall * 0.4401], [mouth, 0, tall * 0.445], bell * 0.86, '#7d5f1e'),
      tube([x, 0, tall * 0.86], [x + across * 0.08, 0, tall * 0.94], r, r * 0.9),
      tube([x + across * 0.08, 0, tall * 0.94], [x + across * 0.3, 0, tall - r * 1.1], r * 0.9, r * 0.8),
      bar([x + across * 0.3, 0, tall - r * 1.1], [x + across * 0.42, 0, tall - r * 1.4], r, DARK, 'plain', r * 0.6),
      ...[0.3, 0.38, 0.46, 0.56, 0.64, 0.72].map(z => bar([x, 0, z * tall], [x + bell * 0.8, 0, z * tall], bell * 0.26, METAL, 'metal')),
      bar([x + bell * 0.62, 0, tall * 0.26], [x + bell * 0.5, 0, tall * 0.78], r * 0.3, METAL, 'metal'),
    ]
  })
}

function flute(w, d, h) {
  const { part } = lengthwise(w, d, h)
  return [
    part(0, 0.02, 0.7, 0.7, '#8b9097', 'metal'), part(0.02, 1, 0.62, 0.62, METAL, 'metal'),
    part(0.09, 0.14, 0.9, 0.9, '#a4a9af', 'metal'), // the lip plate
    ...[0.3, 0.86].map(at => part(at, at + 0.02, 0.8, 0.8, '#8b9097', 'metal')),
    ...Array.from({ length: 11 }, (_, i) => 0.36 + i * 0.045).map(at => part(at, at + 0.03, 1, 1, '#a4a9af', 'metal')),
    ...[0.9, 0.94].map(at => part(at, at + 0.025, 1, 1, '#a4a9af', 'metal')),
  ]
}

// Seen by the audience: the piano keys to the left, the bellows and the bass buttons to the right.
function accordion(w, d, h) {
  const red = '#8f2a2a'
  const folds = 7
  const step = (w * 0.34) / folds
  const keys = 14
  return [
    box(-w * 0.27, 0, h / 2, w * 0.2, d * 0.9, h * 0.94, red, 'gloss'),
    box(w * 0.36, 0, h / 2, w * 0.24, d * 0.9, h * 0.94, red, 'gloss'),
    ...Array.from({ length: folds }, (_, i) => box(-w * 0.17 + step * (i + 0.5), 0, h / 2, step * (i % 2 ? 0.98 : 0.6), d * (i % 2 ? 0.86 : 0.78), h * (i % 2 ? 0.92 : 0.86), i % 2 ? '#26282c' : '#4a4d52')),
    box(-w * 0.43, d * 0.1, h / 2, w * 0.12, d * 0.5, h, '#22252a'),
    ...Array.from({ length: keys }, (_, i) => box(-w * 0.435, d * 0.37, h * (0.03 + (0.94 * (i + 0.5)) / keys), w * 0.12, d * 0.05, ((h * 0.94) / keys) * 0.9, '#e9edf2')),
    ...Array.from({ length: keys - 1 }, (_, i) => i).filter(i => ![2, 6, 9].includes(i)).map(i => box(-w * 0.405, d * 0.41, h * (0.03 + (0.94 * (i + 1)) / keys), w * 0.06, d * 0.05, ((h * 0.94) / keys) * 0.5, DARK)),
    box(-w * 0.27, d * 0.455, h / 2, w * 0.12, d * 0.02, h * 0.7, METAL, 'grille'),
    ...[0, 1, 2].flatMap(column => Array.from({ length: 9 }, (_, i) => bar([w * (0.3 + column * 0.06), d * 0.44, h * (0.14 + i * 0.09)], [w * (0.3 + column * 0.06), d * 0.475, h * (0.14 + i * 0.09)], Math.min(w * 0.018, h * 0.026), '#e9edf2'))),
  ]
}

// The box a player sits on, with its hole at the back.
function cajon(w, d, h) {
  const foot = h * 0.03
  const skin = d * 0.02
  return [
    ...[-1, 1].flatMap(sx => [-1, 1].map(sy => box(sx * w * 0.4, sy * d * 0.4, foot / 2, w * 0.1, d * 0.1, foot, DARK))),
    box(0, 0, (foot + h) / 2, w, d - 2 * skin, h - foot, '#a9794a'),
    box(0, d / 2 - skin / 2, (foot + h) / 2, w * 0.99, skin, (h - foot) * 0.99, '#c99a5f'),
    ...[-1, 1].flatMap(sx => [0.1, 0.5, 0.93].map(z => bar([sx * w * 0.44, d / 2 - skin, z * h], [sx * w * 0.44, d / 2, z * h], Math.min(w, h) * 0.014, METAL, 'metal'))),
    bar([0, -d / 2 + skin, h * 0.55], [0, -d / 2, h * 0.55], Math.min(w, h) * 0.2, DARK),
  ]
}

// Seen from the player: the keys at the front.
function uprightPiano(w, d, h) {
  const black = '#22252a'
  const shelf = h * 0.6
  const side = w * 0.03
  const keys = clamp(Math.round(w / 2.8), 14, 52)
  const step = (w - 2 * side) / keys
  const out = [
    box(0, -d * 0.2, h * 0.49, w, d * 0.6, h * 0.98, black, 'gloss'),
    box(0, -d * 0.19, h * 0.99, w, d * 0.62, h * 0.02, CABINET, 'gloss'),
    box(0, d * 0.3, shelf - h * 0.05, w, d * 0.4, h * 0.06, black, 'gloss'),
    ...[-1, 1].flatMap(sx => [
      box(sx * (w - side) / 2, d * 0.3, shelf + h * 0.01, side, d * 0.4, h * 0.08, black, 'gloss'),
      box(sx * (w / 2 - side), d * 0.42, h * 0.275, side, d * 0.08, h * 0.55, black, 'gloss'),
    ]),
    box(0, d * 0.33, shelf - h * 0.01, w - 2 * side, d * 0.28, h * 0.02, '#e9edf2'),
    box(0, d * 0.12, h * 0.78, w * 0.5, d * 0.03, h * 0.14, '#34373c'), // music desk
    ...[-0.04, 0, 0.04].map(x => box(x * w, d * 0.16, h * 0.05, w * 0.02, d * 0.12, h * 0.012, BRASS, 'metal')),
  ]
  for (let i = 1; i < keys; i += 1) {
    const x = -w / 2 + side + step * i
    out.push(box(x, d * 0.33, shelf + h * 0.0005, step * 0.08, d * 0.28, h * 0.001, '#6a6e74'))
    if (![2, 5].includes(i % 7)) out.push(box(x, d * 0.27, shelf + h * 0.006, step * 0.55, d * 0.17, h * 0.012, DARK))
  }
  return out
}

// Effects for a guitar on a sloping board.
function pedalboard(w, d, h) {
  const face = [[d / 2, h * 0.2], [-d / 2, h * 0.62]]
  const thin = Math.min(d, h) * 0.06
  const across = clamp(Math.round(w / (d * 0.36)), 2, 7)
  const step = (w * 0.94) / across
  const colors = ['#d9822b', '#2f6fb5', '#58b36b', '#c23b34', '#e0b020', '#8a63c9', '#d5d9de']
  const onBoard = ([y, z], up) => [y, z + up]
  const pedal = (x, from, to, color) => {
    const at = t => [face[0][0] + (face[1][0] - face[0][0]) * t, face[0][1] + (face[1][1] - face[0][1]) * t]
    const [a, b] = [at(from), at(to)]
    const tall = h * 0.26
    const knob = at(from + (to - from) * 0.75)
    const foot = at(from + (to - from) * 0.25)
    return [
      wedge(x, step * 0.8, [b, a, onBoard(a, tall), onBoard(b, tall)], color),
      ...[-0.2, 0.2].map(s => bar([x + s * step, ...onBoard(knob, tall)], [x + s * step, ...onBoard(knob, tall * 1.4)], Math.min(step * 0.09, d * 0.03), DARK)),
      bar([x, ...onBoard(foot, tall)], [x, ...onBoard(foot, tall * 1.3)], Math.min(step * 0.11, d * 0.035), METAL, 'metal'),
    ]
  }
  return [
    wedge(0, w, [onBoard(face[1], -thin), onBoard(face[0], -thin), face[0], face[1]], '#34373c'),
    ...[-1, 1].map(side => wedge(side * w * 0.485, w * 0.03, [[-d / 2, 0], [d / 2, 0], onBoard(face[0], -thin), onBoard(face[1], -thin)], CABINET)),
    ...Array.from({ length: across }, (_, i) => -w * 0.47 + step * (i + 0.5)).flatMap((x, i) => [...pedal(x, 0.06, 0.46, colors[i % 7]), ...pedal(x, 0.54, 0.94, colors[(i + 3) % 7])]),
  ]
}

export const instruments = {
  electric_guitar: electricGuitar, acoustic_guitar: acousticGuitar, bass_guitar: bassGuitar, guitar_amp: guitarAmp,
  drum_kit: drumKit, keyboard, grand_piano: grandPiano, violin, cello, double_bass: doubleBass, trumpet, congas,
  saxophone, flute, accordion, cajon, upright_piano: uprightPiano, pedalboard,
  sample_pad: samplePad, keyboard_stand: crossStand,
}
