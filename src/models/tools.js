import { METAL, DARK, clamp, box, bar, wedge, lengthwise, flatRound } from '../parts.js'

function ladder(w, d, h) {
  const r = Math.min(w, d, h) * 0.035
  const rail = (side, front, t) => [side * (w * 0.5 - r - t * w * 0.08), front * (d * 0.5 - r - t * (d * 0.44 - r)), r + t * (h * 0.95 - 2 * r)]
  const steps = clamp(Math.round(h / 28), 3, 10)
  const out = [box(0, 0, h * 0.97, w * 0.84, Math.min(d, w) * 0.24, h * 0.06, '#c23b34')]
  for (const front of [1, -1]) {
    for (const side of [-1, 1]) out.push(bar(rail(side, front, 0), rail(side, front, 1), r, METAL, 'metal'))
    for (let i = 1; i < steps; i += front > 0 ? 1 : 2) {
      const [left, right] = [-1, 1].map(side => rail(side, front, i / steps))
      if (front > 0) out.push(box(0, left[1], left[2], right[0] - left[0], Math.min(d * 0.1, r * 4), r, '#8b9097', 'metal'))
      else out.push(bar(left, right, r * 0.7, METAL, 'metal'))
    }
  }
  return out
}

function toolbox(w, d, h) {
  const body = h * 0.8
  const red = '#c23b34'
  return [
    box(0, 0, body * 0.35, w, d * 0.94, body * 0.7, red),
    box(0, 0, body * 0.7, w * 0.99, d * 0.92, body * 0.04, DARK),
    wedge(0, w, [[-d * 0.47, body * 0.72], [d * 0.47, body * 0.72], [d * 0.36, body], [-d * 0.36, body]], red),
    ...[-0.3, 0.3].flatMap(x => [
      box(x * w, d * 0.48, body * 0.66, w * 0.08, d * 0.04, body * 0.2, METAL, 'metal'),
      box(x * w * 0.7, 0, (body + h) / 2, w * 0.04, d * 0.1, h - body, METAL, 'metal'),
    ]),
    bar([-w * 0.25, 0, h * 0.955], [w * 0.25, 0, h * 0.955], Math.min(d * 0.1, h * 0.045), DARK),
  ]
}

// A roll of tape lies on its side, across its thinnest direction.
function tapeRoll(w, d, h) {
  const { disc } = flatRound(w, d, h)
  return [disc(0.02, 0.98, 1, '#34373c'), disc(0.01, 0.99, 0.66, '#c9a26a'), disc(0, 1, 0.58, DARK)]
}

// Dance floor, carpet, foil or colour filter on a tube.
function roll(w, d, h) {
  const { part } = lengthwise(w, d, h)
  return [
    part(0.01, 0.99, 0.95, 0.95, '#4a4e55'),
    part(0, 1, 0.32, 0.32, '#c9a26a'),
    ...[0.2, 0.77].map(at => part(at, at + 0.03, 1, 1, '#d9822b')),
  ]
}

export const tools = { toolbox, ladder, tape_roll: tapeRoll, roll }
