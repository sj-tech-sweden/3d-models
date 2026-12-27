import { METAL, DARK, LAMINATE, clamp, box, ball, bar, arc } from '../parts.js'

// A recessed butterfly lock on the front or back of a case: a dish across the lid seam with the
// two wings of the twist latch in it. `out` is where the dish's face is, `side` which way it looks.
function butterflyLock(x, out, side, z, size) {
  const at = depth => side * (out - depth)
  return [
    box(x, at(0.35), z, size, 0.3, size * 0.9, METAL, 'metal'),
    box(x, at(0.25), z, size * 0.8, 0.3, size * 0.7, DARK),
    ball(x - size * 0.17, at(0.2), z, size * 0.32, 0.4, size * 0.46, METAL, 'metal'),
    ball(x + size * 0.17, at(0.2), z, size * 0.32, 0.4, size * 0.46, METAL, 'metal'),
    box(x, at(0.2), z, size * 0.1, 0.4, size * 0.56, METAL, 'metal'),
  ]
}

// The aluminium of a case between z0 and z1: an angle along every edge and a ball corner at each end.
function caseFrame(w, d, z0, z1, inset) {
  const small = Math.min(w, d, z1 - z0)
  const edge = clamp(small / 12, 0.3, 3)
  const corner = clamp(small / 7, 0.6, 6)
  const x = w / 2 - inset - edge / 2
  const y = d / 2 - inset - edge / 2
  const lo = z0 + inset + edge / 2
  const hi = z1 - inset - edge / 2
  const out = []
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) out.push(box(sx * x, sy * y, (lo + hi) / 2, edge, edge, hi - lo, METAL, 'metal'))
    for (const z of [lo, hi]) out.push(box(sx * x, 0, z, edge, 2 * y, edge, METAL, 'metal'))
  }
  for (const sy of [-1, 1]) for (const z of [lo, hi]) out.push(box(0, sy * y, z, 2 * x, edge, edge, METAL, 'metal'))
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const z of [z0 + corner / 2, z1 - corner / 2]) {
        out.push(ball(sx * (w - corner) / 2, sy * (d - corner) / 2, z, corner, corner, corner, METAL, 'metal'))
      }
    }
  }
  return out
}

const CASTOR_CM = 11

// How high a case stands on its wheels; only a case big enough to need them has any.
export const caseLift = (w, d, h) => (h < 60 || Math.min(w, d) < 40 ? 0 : CASTOR_CM)

function castors(w, d, h) {
  const lift = caseLift(w, d, h)
  if (!lift) return { lift, parts: [] }
  const parts = []
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const x = sx * (w / 2 - 12)
      const y = sy * (d / 2 - 12)
      parts.push(box(x, y, lift - 0.6, 9, 9, 1.2, METAL, 'metal'), bar([x - 1.8, y, 4.8], [x + 1.8, y, 4.8], 4.8, '#2563a8'))
    }
  }
  return { lift, parts }
}

const caseInset = (w, d, h) => clamp(Math.min(w, d, h) / 40, 0.1, 0.8)

function endHandles(w, d, z, height, inset) {
  const width = Math.min(16, d * 0.5)
  const tall = Math.min(11, height * 0.4)
  return [-1, 1].flatMap(side => [
    box(side * (w / 2 - inset * 0.6), 0, z, inset * 0.6, width, tall, METAL, 'metal'),
    box(side * (w / 2 - inset * 0.45), 0, z, inset * 0.6, width * 0.82, tall * 0.74, DARK),
    box(side * (w / 2 - inset * 0.3), 0, z, inset * 0.6, width * 0.62, tall * 0.26, '#3a3d42'),
  ])
}

function flightCase(w, d, h) {
  const { lift, parts } = castors(w, d, h)
  const body = h - lift
  const inset = caseInset(w, d, body)
  const lid = Math.min(body * 0.38, 45)
  const seam = h - lid
  const out = [
    ...parts,
    box(0, 0, lift + body / 2, w - 2.6 * inset, d - 2.6 * inset, body - 2.6 * inset, LAMINATE, 'laminate'),
    ...caseFrame(w, d, lift, h, inset),
    // The lid's tongue and groove: an aluminium band all the way round with a dark gap in it.
    box(0, 0, seam, w - 1.6 * inset, d - 1.6 * inset, clamp(body / 18, 0.5, 2.6), METAL, 'metal'),
    box(0, 0, seam, w - 1.4 * inset, d - 1.4 * inset, clamp(body / 110, 0.1, 0.4), DARK),
  ]
  const size = Math.min(11, w / 5, body * 0.3)
  const places = w >= 110 ? [-0.32, 0, 0.32] : (w >= 30 ? [-0.27, 0.27] : [0])
  for (const side of [-1, 1]) for (const at of places) out.push(...butterflyLock(at * w, d / 2, side, seam, size))
  out.push(...endHandles(w, d, lift + (body - lid) * 0.55, body - lid, inset))
  return out
}

// An opened case: only its metal frame, so what is in it shows.
export function flightCaseFrame(w, d, h) {
  const { lift, parts } = castors(w, d, h)
  return [...parts, ...caseFrame(w, d, lift, h, caseInset(w, d, h - lift))]
}

function rackCase(w, d, h) {
  const { lift, parts } = castors(w, d, h)
  const body = h - lift
  const inset = caseInset(w, d, body)
  const out = [
    ...parts,
    box(0, -inset, lift + body / 2, w - 2.6 * inset, d - 4.6 * inset, body - 2.6 * inset, LAMINATE, 'laminate'),
    ...caseFrame(w, d, lift, h, inset),
    ...endHandles(w, d, lift + body * 0.6, body, inset),
  ]
  // What is mounted in it: panels of one to three rack units (4.45 cm) with knobs.
  const front = d / 2 - 2 * inset
  const room = body - 2 * Math.max(body * 0.08, 0.5)
  const count = clamp(Math.round(room / 8.9), 1, 10)
  const unit = room / count
  for (let i = 0; i < count; i += 1) {
    const z = lift + (body - room) / 2 + unit * (i + 0.5)
    out.push(box(0, front, z, w * 0.84, inset, unit * 0.92, i % 3 === 1 ? '#8b9097' : DARK, i % 3 === 1 ? 'metal' : 'plain'))
    for (const at of [-0.28, -0.14, 0.2]) out.push(box(at * w, front + inset * 0.6, z, w * 0.05, inset * 0.4, Math.min(unit * 0.4, w * 0.05), i % 3 === 1 ? DARK : METAL))
  }
  return out
}

export function rackUnit(w, d, h) {
  const face = clamp(d / 40, 0.2, 1)
  return [
    box(0, -face, h / 2, w * 0.91, d - 2 * face, h * 0.96, '#3a3d42', 'metal'),
    box(0, d / 2 - 1.5 * face, h / 2, w, face, h, DARK),
    box(-w * 0.1, d / 2 - 0.8 * face, h / 2, w * 0.22, face * 0.5, h * 0.5, '#5b8fc7', 'screen'),
    ...[0.12, 0.2, 0.28, 0.36].map(at => bar([at * w, d / 2 - face, h / 2], [at * w, d / 2, h / 2], Math.min(h * 0.25, w * 0.028), METAL, 'metal')),
    ...[-1, 1].map(side => box(side * w * 0.44, d / 2 - face / 2, h / 2, w * 0.02, face, h * 0.7, METAL, 'metal')),
  ]
}

// On wheels and without its lid, so that the coiled black cables in it show.
function cableTrunk(w, d, h) {
  const { lift, parts } = castors(w, d, h)
  const body = h - lift
  const inset = caseInset(w, d, body)
  const wall = Math.min(w, d) * 0.04
  const floor = lift + body * 0.84
  const r = Math.min(w * 0.11, d * 0.2)
  const thick = Math.min(r * 0.22, body * 0.05)
  const colors = ['#33363b', '#26282c', '#2b2d31', '#2b2d31', '#33363b', '#26282c']
  return [
    ...parts,
    box(0, 0, lift + (floor - lift) / 2 + inset, w - 2.6 * inset, d - 2.6 * inset, floor - lift - 2 * inset, LAMINATE, 'laminate'),
    ...[-1, 1].flatMap(side => [
      box(side * (w / 2 - 1.3 * inset - wall / 2), 0, (floor + h) / 2 - inset, wall, d - 2.6 * inset, h - floor, LAMINATE, 'laminate'),
      box(0, side * (d / 2 - 1.3 * inset - wall / 2), (floor + h) / 2 - inset, w - 2.6 * inset, wall, h - floor, LAMINATE, 'laminate'),
    ]),
    ...caseFrame(w, d, lift, h, inset),
    ...endHandles(w, d, lift + body * 0.55, body, inset),
    ...colors.flatMap((color, i) => {
      const [x, y] = [w * (-0.27 + 0.27 * (i % 3)), d * (i < 3 ? -0.2 : 0.2)]
      return arc(2, [x, y, floor + thick * 1.5], [r, r], thick, color, { pieces: 12, finish: 'rubber' })
    }),
  ]
}

export const cases = { flight_case: flightCase, rack_case: rackCase, rack_unit: rackUnit, cable_trunk: cableTrunk }
