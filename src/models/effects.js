import { METAL, DARK, CABINET, TOUCH, box, bar, wedge, lengthwise, arc } from '../parts.js'

function hazer(w, d, h) {
  const body = h * 0.8
  const r = Math.min(w, body) * 0.16
  return [
    box(0, -d * 0.03, h * 0.04 + (body - h * 0.04) / 2, w, d * 0.86, body - h * 0.04, CABINET),
    ...[-1, 1].flatMap(sx => [-1, 1].map(sy => box(sx * w * 0.42, sy * d * 0.36, h * 0.02, w * 0.08, d * 0.08, h * 0.04, DARK))),
    bar([-w * 0.2, d * 0.4, body * 0.55], [-w * 0.2, d * 0.5, body * 0.55], r, DARK, 'plain', r * 0.8),
    bar([-w * 0.2, d * 0.49, body * 0.55], [-w * 0.2, d * 0.498, body * 0.55], r * 0.6, '#cfd6dd'),
    box(w * 0.24, d * 0.405, body * 0.6, w * 0.34, d * 0.01, body * 0.3, TOUCH, 'screen'),
    ...[0.12, 0.24, 0.36].map(at => box(w * at, d * 0.405, body * 0.28, w * 0.07, d * 0.01, body * 0.1, METAL, 'metal')),
    ...[-0.3, -0.18, -0.06, 0.06, 0.18].map(at => box(w * 0.22, at * d, body + h * 0.004, w * 0.4, d * 0.04, h * 0.01, DARK)), // vents
    bar([-w * 0.25, -d * 0.12, body], [-w * 0.25, -d * 0.12, body + h * 0.04], Math.min(w, d) * 0.09, '#d9822b'), // fluid cap
    ...[-1, 1].map(side => box(side * w * 0.46, 0, (body + h) / 2, w * 0.04, d * 0.1, h - body, METAL, 'metal')),
    box(0, 0, h * 0.98, w * 0.96, d * 0.1, h * 0.04, DARK),
  ]
}

function confettiCannon(w, d, h) {
  const { part } = lengthwise(w, d, h)
  return [
    part(0, 0.16, 1, 1, DARK), // the part to twist
    part(0.16, 0.2, 0.86, 0.86, METAL, 'metal'),
    part(0.2, 0.96, 0.9, 0.9, '#b8327a'),
    ...[[0.3, '#e0b020'], [0.42, TOUCH], [0.54, '#58b36b'], [0.66, '#e0b020'], [0.78, TOUCH]].map(([at, color]) => part(at, at + 0.05, 0.93, 0.93, color)),
    part(0.96, 1, 1, 1, '#d5d9de'),
  ]
}

function fan(w, d, h) {
  const foot = h * 0.05
  const r = Math.min(w, h - foot) / 2
  const z = h - r
  const wire = Math.min(r * 0.03, d * 0.05)
  const blade = Math.min(r * 0.17, d * 0.22)
  const turn = angle => [Math.cos(angle), Math.sin(angle)]
  const out = [
    ...[-0.38, 0.38].flatMap(y => arc(1, [0, y * d, z], [r - wire, r - wire], wire, METAL, { finish: 'metal' })),
    ...arc(1, [0, d * 0.38, z], [r * 0.55, r * 0.55], wire * 0.6, METAL, { finish: 'metal' }),
    bar([0, -d * 0.4, z], [0, d * 0.2, z], r * 0.18, DARK),
    ...[-1, 1].map(side => box(side * r * 0.6, 0, foot / 2, r * 0.12, d, foot, DARK)),
    ...[-1, 1].map(side => box(side * r * 0.6, 0, (foot + z - r * 0.72) / 2, r * 0.08, d * 0.14, Math.max(z - r * 0.72 - foot, foot * 0.5) + foot, DARK)),
  ]
  for (let i = 0; i < 5; i += 1) {
    const [x, up] = turn((i * 2 * Math.PI) / 5 + 0.3)
    out.push(bar([x * r * 0.12, 0, z + up * r * 0.12], [x * r * 0.84, 0, z + up * r * 0.84], blade * 0.4, TOUCH, 'plain', blade))
  }
  for (let i = 0; i < 12; i += 1) {
    const [x, up] = turn((i * Math.PI) / 6)
    out.push(bar([0, d * 0.4, z], [x * (r - wire), d * 0.38, z + up * (r - wire)], wire * 0.6, METAL, 'metal'))
  }
  for (let i = 0; i < 4; i += 1) {
    const [x, up] = turn((i * Math.PI) / 2 + Math.PI / 4)
    out.push(bar([x * (r - wire), -d * 0.38, z + up * (r - wire)], [x * (r - wire), d * 0.38, z + up * (r - wire)], wire, METAL, 'metal'))
  }
  return out
}

function fluidCan(w, d, h) {
  const body = h * 0.8
  const white = '#dfe3e8'
  return [
    box(0, 0, body / 2, w, d * 0.96, body, white),
    wedge(0, w * 0.94, [[-d * 0.47, body], [d * 0.47, body], [d * 0.3, h * 0.88], [-d * 0.3, h * 0.88]], white),
    box(0, d * 0.487, body * 0.48, w * 0.76, d * 0.02, body * 0.56, TOUCH),
    box(0, d * 0.493, body * 0.6, w * 0.6, d * 0.012, body * 0.1, '#ffffff'),
    bar([w * 0.3, 0, h * 0.86], [w * 0.3, 0, h], Math.min(w * 0.13, d * 0.3), '#c23b34'),
    ...[-0.4, 0.04].map(x => box(x * w, 0, h * 0.92, w * 0.08, d * 0.24, h * 0.1, white)),
    box(-w * 0.18, 0, h * 0.97, w * 0.52, d * 0.24, h * 0.05, white),
  ]
}

export const effects = { hazer, confetti_cannon: confettiCannon, fan, fluid_can: fluidCan }
