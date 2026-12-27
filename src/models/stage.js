import { METAL, DARK, CABINET, clamp, box, ball, bar, wedge, lengthwise, arc, shift } from '../parts.js'

// Box truss along its longest side: four chords and a zigzag of braces on each face.
export function truss(w, d, h) {
  const size = [w, d, h]
  const along = size.indexOf(Math.max(...size))
  const [a, b] = [0, 1, 2].filter(axis => axis !== along)
  const r = Math.min(size[a], size[b]) * 0.085
  const reach = [size[a] / 2 - r, size[b] / 2 - r]
  const length = size[along]
  const point = (t, u, v) => {
    const p = [0, 0, 0]
    p[along] = t
    p[a] = u * reach[0]
    p[b] = v * reach[1]
    return [p[0], p[1], p[2] + h / 2]
  }
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  const out = corners.map(([u, v]) => bar(point(-length / 2, u, v), point(length / 2, u, v), r, METAL, 'metal'))
  const bays = clamp(Math.round(length / Math.max(size[a], size[b])), 1, 8)
  const end = length / 2 - r
  const stepLength = (2 * end) / bays
  corners.forEach((from, i) => {
    const to = corners[(i + 1) % 4]
    for (const t of [-end, end]) out.push(bar(point(t, ...from), point(t, ...to), r * 0.5, METAL, 'metal'))
    for (let bay = 0; bay < bays; bay += 1) {
      const [p, q] = bay % 2 ? [to, from] : [from, to]
      out.push(bar(point(-end + bay * stepLength, ...p), point(-end + (bay + 1) * stepLength, ...q), r * 0.45, METAL, 'metal'))
    }
  })
  return out
}

// Triangular truss along its longest side: two chords low and one high, with a zigzag between them.
function triangularTruss(w, d, h) {
  const along = h > Math.max(w, d) ? 2 : w >= d ? 0 : 1
  const length = [w, d, h][along]
  const [a, b] = [[1, 2], [0, 2], [0, 1]][along]
  const size = [w, d, h]
  const r = Math.min(size[a], size[b]) * 0.085
  const point = (t, u, v) => {
    const p = [0, 0, h / 2]
    p[along] += t
    p[a] += u * (size[a] / 2 - r)
    p[b] += v * (size[b] / 2 - r)
    return p
  }
  const corners = [[-1, -1], [1, -1], [0, 1]]
  const bays = clamp(Math.round(length / Math.max(size[a], size[b])), 1, 8)
  const end = length / 2 - r
  const step = (2 * end) / bays
  return corners.flatMap((from, i) => {
    const to = corners[(i + 1) % 3]
    return [
      bar(point(-length / 2, ...from), point(length / 2, ...from), r, METAL, 'metal'),
      ...[-end, end].map(t => bar(point(t, ...from), point(t, ...to), r * 0.5, METAL, 'metal')),
      ...Array.from({ length: bays }, (_, bay) => {
        const [p, q] = bay % 2 ? [to, from] : [from, to]
        return bar(point(-end + bay * step, ...p), point(-end + (bay + 1) * step, ...q), r * 0.45, METAL, 'metal')
      }),
    ]
  })
}

// Box truss that turns 90 degrees. It is as thick as its shortest side, and its corner is at the back
// to the left when it lies down.
function trussCorner(w, d, h) {
  const size = [w, d, h]
  const flat = size.lastIndexOf(Math.min(...size))
  const [a, b] = [0, 1, 2].filter(axis => axis !== flat)
  const thick = Math.min(size[flat], Math.min(size[a], size[b]) * 0.6)
  const r = thick * 0.07
  const [ha, hb] = [size[a] / 2 - r, size[b] / 2 - r]
  const inner = thick - 2 * r
  const point = (u, v, level) => {
    const p = [0, 0, h / 2]
    p[a] += u
    p[b] += v
    p[flat] += level * (thick / 2 - r)
    return p
  }
  const tube = (from, to, share = 1) => bar(point(...from), point(...to), r * share, METAL, 'metal')
  const [ia, ib] = [-ha + inner, -hb + inner] // the inside of the turn
  const ends = [size[a] / 2, size[b] / 2]
  const out = []
  for (const level of [-1, 1]) {
    out.push(
      tube([-ha, -hb, level], [ends[0], -hb, level]), tube([-ha, -hb, level], [-ha, ends[1], level]),
      tube([ia, ib, level], [ends[0], ib, level]), tube([ia, ib, level], [ia, ends[1], level]),
      tube([-ha, ib, level], [ia, ib, level], 0.6), tube([ia, -hb, level], [ia, ib, level], 0.6), // the corner's own frame
      tube([-ha, -hb, level], [ia, ib, level], 0.5),
      tube([ha, -hb, level], [ha, ib, level], 0.6), tube([-ha, hb, level], [ia, hb, level], 0.6),
      tube([ia, -hb, level], [ha, ib, level], 0.45), tube([-ha, ib, level], [ia, hb, level], 0.45),
    )
  }
  for (const [u, v] of [[-ha, -hb], [ia, ib], [ia, -hb], [-ha, ib], [ha, -hb], [ha, ib], [-ha, hb], [ia, hb]]) out.push(tube([u, v, -1], [u, v, 1], 0.6))
  for (const [from, to] of [[[ia, -hb], [ha, -hb]], [[-ha, ib], [-ha, hb]], [[ia, ib], [ha, ib]], [[ia, ib], [ia, hb]]]) out.push(tube([...from, -1], [...to, 1], 0.45))
  return out
}

// A stage deck: plywood in an aluminium frame, on legs when it is higher than a deck is thick.
function stageDeck(w, d, h) {
  const frame = Math.min(h, clamp(Math.min(w, d) * 0.1, 0.5, 9))
  const top = frame * 0.2
  const rail = Math.min(w, d) * 0.04
  const legs = h - frame
  const out = [
    box(0, 0, h - top / 2, w - rail, d - rail, top, '#6f5a45', 'laminate'),
    ...[-1, 1].map(side => box(0, side * (d - rail) / 2, h - frame / 2, w, rail, frame, METAL, 'metal')),
    ...[-1, 1].map(side => box(side * (w - rail) / 2, 0, h - frame / 2, rail, d, frame, METAL, 'metal')),
    ...[-0.25, 0, 0.25].map(at => box(at * w, 0, h - frame * 0.6, rail * 0.6, d - rail, frame * 0.6, METAL, 'metal')),
  ]
  if (legs > frame * 0.5) {
    const r = Math.min(rail * 0.7, 3)
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) out.push(bar([sx * (w / 2 - rail - r), sy * (d / 2 - rail - r), 0], [sx * (w / 2 - rail - r), sy * (d / 2 - rail - r), h - top], r, METAL, 'metal'))
  }
  return out
}

function barrier(w, d, h) {
  const r = Math.min(w * 0.03, h * 0.03, d * 0.4, 2.2)
  const x = w / 2 - r
  const low = h * 0.14
  const out = [
    bar([-w / 2, 0, h - r], [w / 2, 0, h - r], r, METAL, 'metal'),
    bar([-w / 2, 0, low], [w / 2, 0, low], r, METAL, 'metal'),
  ]
  for (const side of [-1, 1]) out.push(bar([side * x, 0, r], [side * x, 0, h - r], r, METAL, 'metal'))
  for (const side of [-1, 1]) out.push(bar([side * w * 0.36, -d / 2, r], [side * w * 0.36, d / 2, r], r, METAL, 'metal'), bar([side * w * 0.36, 0, r], [side * w * 0.36, 0, low], r, METAL, 'metal'))
  const count = clamp(Math.round(w / 12), 3, 20)
  for (let i = 1; i < count; i += 1) out.push(bar([-x + (2 * x * i) / count, 0, low], [-x + (2 * x * i) / count, 0, h - r], r * 0.45, METAL, 'metal'))
  return out
}

function chainHoist(w, d, h) {
  const r = Math.min(d * 0.42, h * 0.2)
  const z = h * 0.62
  const link = Math.min(w, d) * 0.02
  const hook = (from, to) => [
    bar([0, 0, from], [0, 0, to], link * 2.5, METAL, 'metal'),
    ball(0, 0, (from + to) / 2, link * 9, link * 5, Math.abs(to - from) * 0.5, '#d9822b'),
  ]
  return [
    bar([-w * 0.5, 0, z], [-w * 0.44, 0, z], r * 0.8, DARK, 'plain', r * 0.95),
    bar([-w * 0.44, 0, z], [-w * 0.08, 0, z], r * 0.95, '#d9a21b'),
    ...[-0.38, -0.3, -0.22, -0.14].map(at => bar([at * w, 0, z], [(at + 0.02) * w, 0, z], r, '#b98a14')), // cooling fins
    box(w * 0.05, 0, z, w * 0.26, r * 2, r * 2, '#3a3d42'),
    bar([w * 0.18, 0, z], [w * 0.5, 0, z], r * 0.8, '#d9a21b'),
    ...hook(z + r, h),
    ...[-0.03, 0.03].map(at => bar([at * w, 0, h * 0.12], [at * w, 0, z - r * 0.9], link, METAL, 'metal')),
    ...hook(0, h * 0.14),
    bar([w * 0.24, 0, h * 0.14], [w * 0.24, 0, z - r * 0.7], Math.min(w * 0.12, d * 0.3), DARK, 'plain', Math.min(w * 0.16, d * 0.4)), // chain bag
  ]
}

// Around a tube: two half rings with the bolt that closes them and the one that holds the lamp.
function pipeClamp(w, d, h) {
  const r = Math.min(w, h) * 0.06
  const wide = Math.min(d * 0.5 - r, r * 2)
  const thick = Math.min(d, w * 0.3)
  const z = h * 0.64
  return [
    ...[-1, 0, 1].flatMap(y => arc(1, [0, y * Math.max(wide, d * 0.05), z], [w * 0.32, h * 0.29], Math.min(r, d * 0.3), METAL, { finish: 'metal' })),
    box(w * 0.42, 0, z, w * 0.12, thick * 0.9, h * 0.16, METAL, 'metal'),
    box(-w * 0.42, 0, z, w * 0.12, thick * 0.9, h * 0.16, METAL, 'metal'),
    bar([w * 0.42, 0, h * 0.42], [w * 0.42, 0, h * 0.82], Math.min(w * 0.03, thick * 0.3), DARK),
    box(w * 0.42, 0, h * 0.84, w * 0.14, thick * 0.3, h * 0.08, DARK),
    box(0, 0, h * 0.26, w * 0.3, thick, h * 0.12, METAL, 'metal'),
    bar([0, 0, 0], [0, 0, h * 0.24], Math.min(w * 0.05, thick * 0.4), '#8b9097', 'metal'),
    bar([0, 0, h * 0.05], [0, 0, h * 0.11], Math.min(w * 0.11, d * 0.5), DARK),
  ]
}

function shackle(w, d, h) {
  const r = Math.min(w * 0.08, d * 0.35, h * 0.08)
  const pin = h * 0.02 + Math.min(d * 0.5, h * 0.14, w * 0.14)
  const eye = pin - h * 0.02
  const legs = w * 0.3
  const middle = h * 0.58
  return [
    ...arc(1, [0, 0, middle], [w * 0.4, h * 0.42 - r], r, METAL, { from: -35, to: 215, pieces: 14, finish: 'metal' }),
    ...[-1, 1].flatMap(side => [
      bar([side * w * 0.4 * Math.cos(35 * Math.PI / 180), 0, middle - (h * 0.42 - r) * Math.sin(35 * Math.PI / 180)], [side * legs, 0, pin], r, METAL, 'metal'),
      bar([side * (legs - w * 0.05), 0, pin], [side * (legs + w * 0.05), 0, pin], eye, METAL, 'metal'),
    ]),
    bar([-w * 0.42, 0, pin], [w * 0.42, 0, pin], eye * 0.55, '#d9822b'),
    bar([w * 0.42, 0, pin], [w * 0.5, 0, pin], eye * 0.9, '#d9822b'),
  ]
}

// A leg for a deck, with its foot, or any loose tube.
function stageLeg(w, d, h) {
  const { part } = lengthwise(w, d, h)
  return [
    part(0, 0.03, 1, 1, DARK),
    part(0.03, 0.97, 0.8, 0.8, METAL, 'metal'),
    ...[0.2, 0.8].map(at => part(at, at + 0.03, 0.92, 0.92, '#8b9097', 'metal')),
    part(0.97, 1, 0.7, 0.7, DARK),
  ]
}

function drape(w, d, h) {
  const pipe = Math.min(w, d, h) * 0.05
  const folds = clamp(Math.round(w / 12), 6, 26)
  const step = (w * 0.92) / folds
  const r = Math.min(step * 0.62, d * 0.22)
  const cloth = '#7a2633'
  const out = [
    ...[-1, 1].flatMap(side => [
      box(side * w * 0.45, 0, h * 0.01, w * 0.1, d, h * 0.02, DARK),
      bar([side * (w / 2 - pipe), 0, h * 0.02], [side * (w / 2 - pipe), 0, h], pipe, METAL, 'metal'),
    ]),
    bar([-w / 2 + pipe, 0, h - 2 * pipe], [w / 2 - pipe, 0, h - 2 * pipe], pipe, METAL, 'metal'),
    box(0, 0, h * 0.5, w * 0.92, d * 0.06, h * 0.92, cloth, 'fabric'),
  ]
  for (let i = 0; i < folds; i += 1) out.push(bar([-w * 0.46 + step * (i + 0.5), 0, h * 0.03], [-w * 0.46 + step * (i + 0.5), 0, h * 0.95], r, i % 2 ? cloth : '#672030', 'fabric', r * 0.8))
  return out
}

function table(w, d, h) {
  const top = Math.min(h * 0.08, 4)
  const r = Math.min(w, d) * 0.02
  const x = w * 0.42
  const y = d * 0.4
  return [
    box(0, 0, h - top / 2, w, d, top, '#b99c74'),
    box(0, 0, h - top * 1.2, w * 0.94, d * 0.9, top * 0.4, '#4a4d52'),
    ...[-1, 1].flatMap(sx => [
      ...[-1, 1].map(sy => bar([sx * x, sy * y, 0], [sx * x, sy * y, h - top], r, METAL, 'metal')),
      bar([sx * x, -y, h * 0.2], [sx * x, y, h * 0.2], r * 0.8, METAL, 'metal'),
      bar([sx * x, 0, h * 0.2], [sx * w * 0.16, 0, h - top * 1.2], r * 0.7, METAL, 'metal'),
    ]),
  ]
}

// It faces the front, so its back is behind.
function chair(w, d, h) {
  const r = Math.min(w, d) * 0.03
  const seat = h * 0.52
  const x = w * 0.5 - r
  const y = d * 0.5 - r
  return [
    box(0, d * 0.03, seat, w * 0.9, d * 0.9, h * 0.06, '#34506e', 'fabric'),
    box(0, -d * 0.44, h * 0.8, w * 0.86, d * 0.06, h * 0.34, '#34506e', 'fabric'),
    ...[-1, 1].flatMap(side => [
      bar([side * x, -y, 0], [side * x, -y, h], r, METAL, 'metal'),
      bar([side * x, y, 0], [side * x, y, seat], r, METAL, 'metal'),
      bar([side * x, -y, seat - h * 0.04], [side * x, y, seat - h * 0.04], r, METAL, 'metal'),
    ]),
    bar([-x, -y, h * 0.2], [x, -y, h * 0.2], r * 0.7, METAL, 'metal'),
    bar([-x, y, h * 0.2], [x, y, h * 0.2], r * 0.7, METAL, 'metal'),
  ]
}

export function tripod(w, d, h) {
  const pole = clamp(Math.min(w, d) * 0.03, 0.3, 2.5)
  const out = [bar([0, 0, h * 0.12], [0, 0, h], pole, DARK), bar([0, 0, h * 0.4], [0, 0, h * 0.46], pole * 1.7, CABINET)]
  for (const angle of [90, 210, 330]) {
    const x = Math.cos((angle * Math.PI) / 180) * (w / 2 - pole)
    const y = Math.sin((angle * Math.PI) / 180) * (d / 2 - pole)
    out.push(bar([x, y, pole], [0, 0, h * 0.42], pole * 0.7, DARK), bar([x * 0.5, y * 0.5, h * 0.21 + pole * 0.5], [0, 0, h * 0.14], pole * 0.5, CABINET))
  }
  return out
}

// Boards on two trestles, with a back when it is higher than a seat.
function bench(w, d, h) {
  const seat = h > d * 1.6 ? h * 0.5 : h
  const thick = Math.min(seat * 0.1, 5)
  const leg = Math.min(w * 0.05, 6)
  const deep = seat < h ? d * 0.9 : d // the back stands behind the seat
  const front = (d - deep) / 2
  const color = '#a9794a'
  return [
    ...[-1, 0, 1].map(i => box(0, front + i * deep * 0.34, seat - thick / 2, w, deep * 0.32, thick, color)),
    ...[-1, 1].flatMap(side => [
      box(side * w * 0.4, front, seat - thick * 1.4, leg, deep * 0.94, thick * 0.8, '#6b4a2c'),
      ...[-1, 1].map(end => box(side * w * 0.4, front + end * deep * 0.38, (seat - thick) / 2, leg, deep * 0.14, seat - thick, '#6b4a2c')),
    ]),
    box(0, front, seat * 0.35, w * 0.8, deep * 0.08, thick, '#6b4a2c'),
    ...(seat < h ? [
      ...[-1, 1].map(side => box(side * w * 0.4, -d * 0.47, (h + seat * 0.8) / 2, leg, d * 0.06, h - seat * 0.8, '#6b4a2c')),
      ...[0.62, 0.9].map(share => box(0, -d * 0.42, seat + (h - seat) * share, w, d * 0.04, (h - seat) * 0.2, color)),
    ] : []),
  ]
}

// Its front is towards the audience: whoever speaks stands behind it, where the top slopes down.
function lectern(w, d, h) {
  const foot = h * 0.04
  const low = h * 0.8
  const high = h * 0.9
  const thick = h * 0.025
  const r = Math.min(w, d) * 0.012
  return [
    box(0, 0, foot / 2, w * 0.86, d * 0.9, foot, '#3a3d42'),
    box(0, 0, (foot + low) / 2, w * 0.6, d * 0.5, low - foot, '#7a5434'),
    box(0, d * 0.26, (foot + low) / 2, w * 0.72, d * 0.03, low - foot, '#8f6540'),
    wedge(0, w * 0.96, [[-d * 0.48, low - thick], [d * 0.48, low - thick], [d * 0.48, high], [-d * 0.48, low]], '#7a5434'),
    wedge(0, w * 0.6, [[-d * 0.36, low + (high - low) * 0.125], [d * 0.24, low + (high - low) * 0.75], [d * 0.24, low + (high - low) * 0.75 + thick * 0.3], [-d * 0.36, low + (high - low) * 0.125 + thick * 0.3]], '#e9edf2'), // the speech
    box(0, -d * 0.485, low + thick * 0.2, w, d * 0.03, thick * 1.6, '#5e3f26'),
    ...[-1, 1].flatMap(side => [
      bar([side * w * 0.38, d * 0.36, high - thick], [side * w * 0.34, d * 0.3, h * 0.97], r, DARK),
      bar([side * w * 0.34, d * 0.3, h * 0.97], [side * w * 0.3, d * 0.12, h - r * 2.4], r, DARK),
      bar([side * w * 0.3, d * 0.12, h - r * 2.4], [side * w * 0.28, d * 0.02, h - r * 2.4], r * 2.2, '#34373c', 'grille'),
    ]),
  ]
}

// The sheets lean back towards the audience: the musician sits behind it, as at a lectern.
function musicStand(w, d, h) {
  const r = Math.min(w, d) * 0.02
  const low = h * 0.74
  const thin = h * 0.012
  const desk = [[-d * 0.12, low], [d * 0.12, h - thin]]
  const sheet = (x, wide, from, to, before, color) => {
    const at = t => [desk[0][0] + (desk[1][0] - desk[0][0]) * t - before, desk[0][1] + (desk[1][1] - desk[0][1]) * t]
    const [a, b] = [at(from), at(to)]
    return wedge(x, wide, [a, [a[0] + thin, a[1]], [b[0] + thin, b[1]], b], color)
  }
  return [
    ...[90, 210, 330].map(angle => (angle * Math.PI) / 180).map(angle => bar([0, 0, h * 0.16], [Math.cos(angle) * (w * 0.42 - r), Math.sin(angle) * (d * 0.48 - r), r], r, CABINET)),
    bar([0, 0, h * 0.1], [0, 0, h * 0.5], r * 1.3, CABINET),
    bar([0, 0, h * 0.5], [0, 0, h * 0.86], r, METAL, 'metal'),
    sheet(0, w, 0, 1, 0, '#22252a'),
    ...[-1, 1].map(side => sheet(side * w * 0.22, w * 0.4, 0.06, 0.92, thin * 0.6, '#f2f4f6')),
    box(0, -d * 0.16, low + thin / 2, w, d * 0.1, thin, '#22252a'), // the ledge
  ]
}

// A round seat on three legs, for a drummer or a pianist.
function stool(w, d, h) {
  const seat = Math.min(w, d) / 2
  const r = seat * 0.07
  const thick = Math.min(h * 0.16, seat * 0.5)
  return [
    ...[90, 210, 330].map(angle => (angle * Math.PI) / 180).flatMap(angle => [
      bar([0, 0, h * 0.42], [Math.cos(angle) * (seat - r * 2), Math.sin(angle) * (seat - r * 2), r * 1.4], r, METAL, 'metal'),
      ball(Math.cos(angle) * (seat - r * 2), Math.sin(angle) * (seat - r * 2), r * 1.4, r * 2.8, r * 2.8, r * 2.8, DARK),
    ]),
    bar([0, 0, h * 0.2], [0, 0, h - thick], r * 1.5, METAL, 'metal'),
    bar([0, 0, h - thick], [0, 0, h - thick * 0.3], seat * 0.94, DARK, 'plain', seat),
    bar([0, 0, h - thick * 0.3], [0, 0, h], seat, '#2b2d31', 'fabric', seat * 0.86),
  ]
}

// Up to a stage: the lowest step is at the front, and a rail follows each side when there is room for it
// above the highest step.
function stageStairs(w, d, h) {
  const rail = h > d * 1.25
  const top = rail ? h * 0.55 : h
  const steps = clamp(Math.round(top / 19), 2, 8)
  const [rise, run] = [top / steps, d / steps]
  const thick = Math.min(rise * 0.2, 4)
  const side = Math.min(w * 0.03, 4)
  const r = Math.min(side * 0.5, d * 0.03)
  return [
    ...Array.from({ length: steps }, (_, i) => box(0, d / 2 - run * (i + 0.53), rise * (i + 1) - thick / 2, w - 2 * side, run * 0.94, thick, '#6f5a45', 'laminate')),
    ...Array.from({ length: steps }, (_, i) => box(0, d / 2 - run * i - run * 0.03, rise * (i + 1) - thick / 2, w - 2 * side, run * 0.06, thick, '#d9a21b')), // the edge
    ...[-1, 1].flatMap(sx => [
      wedge(sx * (w - side) / 2, side, [[-d / 2 + run * 0.1, 0], [d / 2, 0], [d / 2, rise], [-d / 2 + run * 0.1, top]], METAL, 'metal'),
      box(sx * (w - side) / 2, -d / 2 + run * 0.1, top / 2, side, run * 0.2, top, METAL, 'metal'),
      ...(rail ? [
        bar([sx * (w - side) / 2, d / 2 - r, rise * 0.9], [sx * (w - side) / 2, d / 2 - r, h - top + rise * 0.5], r, METAL, 'metal'),
        bar([sx * (w - side) / 2, -d / 2 + r, top * 0.9], [sx * (w - side) / 2, -d / 2 + r, h - r], r, METAL, 'metal'),
        bar([sx * (w - side) / 2, d / 2 - r, h - top + rise * 0.5], [sx * (w - side) / 2, -d / 2 + r, h - r], r, METAL, 'metal'),
      ] : []),
    ]),
  ]
}

// Chairs in a row for the audience, as many as there is room for.
function seatingRow(w, d, h) {
  const seats = clamp(Math.round(w / Math.min(55, d * 1.1)), 1, 12)
  const step = w / seats
  return Array.from({ length: seats }, (_, i) => shift(chair(step * 0.94, d, h), [-w / 2 + step * (i + 0.5), 0, 0])).flat()
}

function sofa(w, d, h) {
  const arm = Math.min(w * 0.1, 18)
  const leg = h * 0.1
  const seat = h * 0.5
  const color = '#4f6272'
  const cushions = clamp(Math.round((w - 2 * arm) / 80), 1, 4)
  const step = (w - 2 * arm) / cushions
  return [
    ...[-1, 1].flatMap(sx => [-1, 1].map(sy => bar([sx * w * 0.46, sy * d * 0.4, 0], [sx * w * 0.46, sy * d * 0.4, leg], Math.min(w, d) * 0.025, '#6b4a2c'))),
    box(0, 0, (leg + seat * 0.7) / 2, w, d * 0.96, seat * 0.7 - leg, color, 'fabric'),
    box(0, -d * 0.38, (leg + h * 0.96) / 2, w, d * 0.24, h * 0.96 - leg, color, 'fabric'),
    ...[-1, 1].map(side => box(side * (w - arm) / 2, 0, (leg + h * 0.68) / 2, arm, d, h * 0.68 - leg, '#445664', 'fabric')),
    ...Array.from({ length: cushions }, (_, i) => -w / 2 + arm + step * (i + 0.5)).flatMap(x => [
      box(x, d * 0.1, seat * 0.85, step * 0.97, d * 0.74, seat * 0.3, '#5d7284', 'fabric'),
      box(x, -d * 0.2, seat + (h - seat) * 0.5, step * 0.95, d * 0.16, (h - seat) * 0.98, '#5d7284', 'fabric'),
    ]),
  ]
}

// A high round table to stand at.
function barTable(w, d, h) {
  const r = Math.min(w, d) / 2
  const top = Math.min(h * 0.04, 3)
  return [
    bar([0, 0, 0], [0, 0, h * 0.02], r * 0.66, '#8b9097', 'metal', r * 0.6),
    bar([0, 0, h * 0.02], [0, 0, h - top], r * 0.09, METAL, 'metal'),
    bar([0, 0, h - top * 2], [0, 0, h - top], r * 0.4, '#4a4d52'),
    bar([0, 0, h - top], [0, 0, h], r, '#e3e7eb'),
  ]
}

// A deck for the desk with a rail on three sides, open towards the stage at the front of the room.
function fohRiser(w, d, h) {
  const floor = h * 0.28
  const r = Math.min(w, d) * 0.012
  const [x, y] = [w / 2 - r, d / 2 - r]
  const rail = (from, to) => [0.55, 1].map(t => floor + (h - r - floor) * t).map(z => bar([...from, z], [...to, z], r, METAL, 'metal'))
  return [
    ...stageDeck(w, d, floor),
    ...[-1, 1].flatMap(sx => [-1, 0, 1].map(sy => bar([sx * x, sy * y, floor * 0.6], [sx * x, sy * y, h - r], r, METAL, 'metal'))),
    ...[-1, 1].flatMap(sx => rail([sx * x, -y], [sx * x, y])),
    ...rail([-x, -y], [x, -y]),
  ]
}

export const stage = {
  truss, chain_hoist: chainHoist, clamp: pipeClamp, shackle, stage_deck: stageDeck, stage_leg: stageLeg, drape, barrier, tripod,
  truss_triangle: triangularTruss, truss_corner: trussCorner, table, chair, stool, bench, lectern,
  seating_row: seatingRow, sofa, bar_table: barTable, foh_riser: fohRiser,
  music_stand: musicStand, stage_stairs: stageStairs,
}
