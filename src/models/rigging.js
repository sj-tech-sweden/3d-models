// What holds trusses and lamps up.
import { METAL, DARK, CABINET, clamp, box, ball, bar, wedge, lengthwise, shift } from '../parts.js'
import { truss } from './stage.js'

// A stand that is wound up: a heavy tube in three, a crank on it, and a fork on top. All black.
export function lightingStand(w, d, h) {
  const r = Math.min(w, d) * 0.028
  const hub = h * 0.24
  const reach = [w / 2 - r * 1.6, d / 2 - r * 1.6]
  const feet = [90, 210, 330].map(angle => (angle * Math.PI) / 180).map(angle => [Math.cos(angle) * reach[0], Math.sin(angle) * reach[1]])
  return [
    ...feet.flatMap(([x, y]) => [
      bar([0, 0, hub], [x, y, r * 1.6], r * 0.8, CABINET),
      bar([0, 0, hub * 0.35], [x * 0.5, y * 0.5, (hub + r * 1.6) / 2], r * 0.6, CABINET),
      ball(x, y, r * 1.6, r * 3.2, r * 3.2, r * 3.2, DARK),
    ]),
    bar([0, 0, hub * 0.25], [0, 0, h * 0.45], r * 1.6, CABINET),
    bar([0, 0, h * 0.45], [0, 0, h * 0.7], r * 1.25, '#34373c'),
    bar([0, 0, h * 0.7], [0, 0, h * 0.97], r * 0.95, CABINET),
    ...[0.44, 0.69].map(z => bar([0, 0, z * h], [0, 0, (z + 0.025) * h], r * 2.2, DARK)),
    box(0, r * 2.6, h * 0.36, r * 3, r * 3.4, h * 0.06, DARK), // the winch and its crank
    bar([r * 1.4, r * 3, h * 0.36], [r * 3, r * 3, h * 0.36], r * 0.4, CABINET),
    bar([r * 3, r * 3, h * 0.36], [r * 3, r * 3, h * 0.31], r * 0.5, CABINET),
    bar([r * 2.8, r * 3, h * 0.31], [r * 5, r * 3, h * 0.31], r * 0.6, DARK),
    bar([0, 0, h * 0.96], [0, 0, h], r * 1.7, DARK),
  ]
}

// A bar for lamps with the socket that goes on a stand in its middle, and the bolts the lamps hang in.
export function tBar(w, d, h) {
  const along = w >= d ? 0 : 1
  const length = Math.max(w, d)
  const r = Math.min(w, d, h * 0.6) * 0.3
  const z = h - r * 1.4
  const at = (t, up) => (along ? [0, t * length, up] : [t * length, 0, up])
  return [
    bar(at(-0.495, z), at(0.495, z), r, CABINET),
    ...[-1, 1].map(side => bar(at(side * 0.48, z), at(side * 0.5, z), r * 1.2, DARK)),
    bar([0, 0, 0], [0, 0, z], r * 1.2, CABINET),
    bar([0, 0, h * 0.2], [0, 0, h * 0.3], r * 1.5, DARK),
    ...[-0.42, -0.21, 0.21, 0.42].flatMap(t => [
      bar(at(t, Math.max(z - r * 1.6, 0)), at(t, h), Math.min(r * 0.4, length * 0.01), METAL, 'metal'),
      bar(at(t, z + r * 0.9), at(t, z + r * 1.3), Math.min(r * 0.8, length * 0.02), METAL, 'metal'),
    ]),
  ]
}

// A steel plate with the four cones a truss is pinned to.
function trussBase(w, d, h) {
  const thick = Math.min(h * 0.4, Math.min(w, d) * 0.04)
  const reach = Math.min(w, d) * 0.2
  const r = Math.min(w, d) * 0.035
  return [
    box(0, 0, thick / 2, w, d, thick, '#8b9097', 'metal'),
    ...[-1, 1].flatMap(sx => [-1, 1].flatMap(sy => [
      bar([sx * reach, sy * reach, thick], [sx * reach, sy * reach, thick + (h - thick) * 0.4], r, METAL, 'metal'),
      bar([sx * reach, sy * reach, thick + (h - thick) * 0.4], [sx * reach, sy * reach, h], r * 0.8, METAL, 'metal', r * 0.55),
      bar([sx * w * 0.42, sy * d * 0.42, thick * 0.5], [sx * w * 0.42, sy * d * 0.42, thick * 1.05], r * 0.5, DARK),
    ])),
  ]
}

// Four tubes in a ring with a zigzag between them.
function trussCircle(w, d, h) {
  const size = [w, d, h]
  const flat = size.lastIndexOf(Math.min(...size))
  const [a, b] = [0, 1, 2].filter(axis => axis !== flat)
  const thick = Math.min(size[flat], Math.min(size[a], size[b]) * 0.2)
  const r = thick * 0.085
  const point = (turn, inward, level) => {
    const p = [0, 0, h / 2]
    const angle = turn * 2 * Math.PI
    p[a] += Math.cos(angle) * (size[a] / 2 - r - inward * (thick - 2 * r))
    p[b] += Math.sin(angle) * (size[b] / 2 - r - inward * (thick - 2 * r))
    p[flat] += level * (thick / 2 - r)
    return p
  }
  const pieces = 32
  const corners = [[0, -1], [1, -1], [1, 1], [0, 1]]
  return corners.flatMap((from, i) => {
    const to = corners[(i + 1) % 4]
    return Array.from({ length: pieces }, (_, s) => {
      const [p, q] = s % 2 ? [to, from] : [from, to]
      return [
        bar(point(s / pieces, ...from), point((s + 1) / pieces, ...from), r, METAL, 'metal'),
        bar(point(s / pieces, ...p), point((s + 1) / pieces, ...q), r * 0.45, METAL, 'metal'),
        ...(s % 8 ? [] : [bar(point(s / pieces, ...from), point(s / pieces, ...to), r * 0.9, METAL, 'metal')]),
      ]
    }).flat()
  })
}

// A piece of truss that stands on a base plate, with a plate for a lamp on top.
function trussTotem(w, d, h) {
  const plate = Math.min(h * 0.03, 2)
  const wide = Math.min(w, d) * 0.5
  const tall = h - 2 * plate
  const tower = truss(wide, wide, tall)
  return [
    box(0, 0, plate / 2, w, d, plate, '#8b9097', 'metal'),
    ...shift(tower, [0, 0, plate]),
    box(0, 0, h - plate / 2, wide * 1.1, wide * 1.1, plate, '#8b9097', 'metal'),
  ]
}

// The pole between a subwoofer and a speaker. All black.
export function speakerPole(w, d, h) {
  const { part } = lengthwise(w, d, h)
  return [part(0, 0.12, 0.6, 0.6, CABINET), part(0.12, 0.14, 1, 1, DARK), part(0.14, 0.55, 0.8, 0.8, CABINET), part(0.53, 0.58, 1, 1, DARK), part(0.58, 0.9, 0.62, 0.62, '#34373c'), part(0.89, 0.91, 0.95, 0.95, DARK), part(0.91, 1, 0.6, 0.6, CABINET)]
}

// Four towers with a sloping roof on them, higher at the front.
export function stageRoof(w, d, h) {
  const side = Math.min(w, d) * 0.05
  const low = h * 0.8
  const x = (w - side) / 2
  const y = (d - side) / 2
  const r = side * 0.12
  const thick = Math.min(h * 0.02, side * 0.4)
  const cloth = '#3a3d42'
  const top = at => h * 0.88 + ((h - thick) - h * 0.88) * (at / d + 0.5) // of the roof, at a depth
  const beams = clamp(Math.round(w / 200), 2, 6)
  return [
    ...[-1, 1].flatMap(sx => [-1, 1].flatMap(sy => [
      ...shift(truss(side, side, low), [sx * x, sy * y, 0]),
      box(sx * x, sy * y, low / 100, side, side, low / 50, DARK),
      bar([sx * x, sy * y, low], [sx * x, sy * y, top(sy * y) - r], r * 2, METAL, 'metal'),
    ])),
    ...Array.from({ length: beams }, (_, i) => (i / (beams - 1) - 0.5) * 2 * x).map(at => bar([at, -y, top(-y) - r], [at, y, top(y) - r], r * 1.4, METAL, 'metal')),
    ...[-1, 1].map(sy => bar([-x, sy * y, top(sy * y) - r], [x, sy * y, top(sy * y) - r], r * 1.4, METAL, 'metal')),
    wedge(0, w, [[-d / 2, h * 0.88], [d / 2, h - thick], [d / 2, h], [-d / 2, h * 0.88 + thick]], cloth, 'fabric'),
    box(0, -d / 2 + r, low * 0.55, w - 2 * side, r, low * 0.86, cloth, 'fabric'), // the cloth at the back
  ]
}

export const rigging = { truss_base: trussBase, truss_circle: trussCircle, truss_totem: trussTotem, stage_roof: stageRoof }
