import { METAL, DARK, CABINET, LENS, WARM, box, bar, wedge, plate } from '../parts.js'

const wheel = (x, y, r, wide, color = DARK) => [
  bar([x - wide / 2, y, r], [x + wide / 2, y, r], r, color, 'rubber'),
  bar([x - wide * 0.52, y, r], [x + wide * 0.52, y, r], r * 0.5, METAL, 'metal'),
]

// Two wheels, a nose plate at the front and a tall frame to tip it with.
function handTruck(w, d, h) {
  const r = Math.min(w, d) * 0.03
  const tyre = Math.min(d * 0.24, h * 0.12)
  const wide = w * 0.12
  const y = -d / 2 + tyre
  const x = w * 0.5 - wide * 1.1 - r
  const steel = '#c23b34'
  return [
    ...[-1, 1].flatMap(side => [
      ...wheel(side * (w / 2 - wide * 0.52), y, tyre, wide),
      bar([side * x, y + tyre, r], [side * x, y + tyre * 0.8, h * 0.86], r, steel),
      bar([side * x, y + tyre * 0.8, h * 0.86], [side * x, -d / 2 + r * 1.3, h - r * 1.3], r, steel),
      bar([side * x, -d / 2 + r * 1.3, h - r * 1.3], [side * x * 0.5, -d / 2 + r * 1.3, h - r * 1.3], r * 1.3, DARK),
    ]),
    bar([-x, y, tyre], [x, y, tyre], r * 0.8, METAL, 'metal'),
    ...[0.24, 0.42, 0.6, 0.78].map(z => bar([-x, y + tyre * 0.9, h * z], [x, y + tyre * 0.9, h * z], r * 0.8, steel)),
    bar([-x * 0.5, -d / 2 + r * 1.3, h - r * 1.3], [x * 0.5, -d / 2 + r * 1.3, h - r * 1.3], r, steel),
    box(0, (y + tyre + d / 2) / 2, h * 0.008, 2 * x, d / 2 - y - tyre, h * 0.016, '#8b9097', 'metal'),
  ]
}

// A flat trolley with a push handle at the back.
function trolley(w, d, h) {
  const tyre = Math.min(h * 0.08, Math.min(w, d) * 0.1)
  const deck = h > Math.min(w, d) * 0.4 ? tyre * 2 + h * 0.05 : h
  const r = Math.min(w, d) * 0.022
  const long = d >= w // pushed along its longest side
  const at = (across, along, z) => (long ? [across * w, along * d, z] : [along * w, across * d, z])
  const thick = deck - tyre * 2
  const wheels = [-1, 1].flatMap(a => [-1, 1].flatMap(b => wheel(...at(a * 0.38, b * 0.38, 0).slice(0, 2), Math.min(tyre, deck * 0.4), Math.min(w, d) * 0.05)))
  return [
    ...wheels,
    box(0, 0, deck - Math.min(thick, deck * 0.2) / 2, w, d, Math.min(thick, deck * 0.2), '#2f5f9e'),
    box(0, 0, deck - Math.min(thick, deck * 0.2) * 0.04, w * 0.94, d * 0.94, Math.min(thick, deck * 0.2) * 0.08, '#4a4d52'),
    ...(deck < h ? [
      ...[-0.4, 0.4].map(a => bar(at(a, -0.46, deck), at(a, -0.46, h - r), r, METAL, 'metal')),
      ...[0.5, 1].map(t => bar(at(-0.4, -0.46, deck + (h - r - deck) * t), at(0.4, -0.46, deck + (h - r - deck) * t), r, METAL, 'metal')),
    ] : []),
  ]
}

function pallet(w, d, h) {
  const board = h * 0.15
  const wood = '#b99c74'
  const long = w >= d
  const piece = (t, u, z, st, su, tall, color) => (long ? box(t * w, u * d, z, st * w, su * d, tall, color) : box(u * w, t * d, z, su * w, st * d, tall, color))
  return [
    ...[-0.41, -0.205, 0, 0.205, 0.41].map((u, i) => piece(0, u, h - board / 2, 1, i % 2 ? 0.12 : 0.18, board, wood)),
    ...[-0.44, 0, 0.44].map(t => piece(t, 0, h - board * 1.5, 0.12, 1, board, '#a48860')),
    ...[-0.44, 0, 0.44].flatMap(t => [-0.42, 0, 0.42].map(u => piece(t, u, (h - board) / 2, 0.12, 0.16, h - 3 * board, '#8f744d'))),
    ...[-0.42, 0, 0.42].map(u => piece(0, u, board / 2, 1, 0.16, board, wood)),
  ]
}

// Driving to the front.
function van(w, d, h) {
  const tyre = Math.min(h * 0.14, d * 0.07)
  const floor = tyre * 0.9
  const wide = w * 0.94
  const side = [[-0.496, 0], [0.49, 0], [0.5, 0.36], [0.33, 0.46], [0.2, 0.95], [0.15, 1], [-0.48, 1], [-0.496, 0.94]].map(([y, z]) => [y * d, floor + z * (h - floor)])
  const at = z => floor + z * (h - floor)
  const paint = '#e3e7eb'
  const axles = [-0.32, 0.31].map(y => y * d)
  const glass = '#31506e'
  const pane = [[0.33 * d, at(0.47)], [0.2 * d, at(0.94)]]
  const out = pane.map(([y, z]) => [y + d * 0.006, z + h * 0.004])
  return [
    plate(0, side, -wide / 2, wide / 2, paint, 'gloss'),
    wedge(0, wide * 0.86, [pane[0], out[0], out[1], pane[1]], glass, 'screen'),
    ...[-1, 1].flatMap(sx => [
      ...axles.flatMap(y => wheel(sx * (w * 0.5 - w * 0.06), y, tyre, w * 0.115)),
      plate(0, [[0.13, 0.52], [0.29, 0.52], [0.19, 0.9], [0.13, 0.9]].map(([y, z]) => [y * d, at(z)]), ...(sx > 0 ? [wide / 2, wide / 2 + w * 0.005] : [-wide / 2 - w * 0.005, -wide / 2]), glass, 'screen'),
      box(sx * (wide / 2 + w * 0.0025), -d * 0.2, at(0.3), w * 0.005, d * 0.58, h * 0.02, '#8b9097'),
      box(sx * (wide / 2 + w * 0.0025), d * 0.11, at(0.5), w * 0.005, d * 0.004, at(0.9) - at(0.1), '#8b9097'),
      box(sx * w * 0.36, d * 0.496, at(0.26), w * 0.14, d * 0.008, h * 0.07, WARM, 'screen'),
      box(sx * w * 0.43, -d * 0.4985, at(0.4), w * 0.05, d * 0.003, h * 0.14, '#e0564a', 'screen'),
      box(sx * (w * 0.485), d * 0.24, at(0.56), w * 0.03, d * 0.02, h * 0.08, DARK),
    ]),
    box(0, d * 0.495, at(0.24), w * 0.4, d * 0.008, h * 0.08, DARK),
    box(0, d * 0.485, floor * 1.15, wide, d * 0.03, floor * 0.6, CABINET),
    box(0, -d * 0.4985, at(0.5), w * 0.006, d * 0.003, at(0.9) - at(0.1), '#8b9097'),
    box(0, -d * 0.49, floor * 1.1, wide, d * 0.02, floor * 0.5, CABINET),
    box(0, -d * 0.4985, at(0.76), w * 0.6, d * 0.003, h * 0.14, LENS, 'screen'),
  ]
}

export const transport = { hand_truck: handTruck, trolley, pallet, van }
