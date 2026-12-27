import { METAL, DARK, TOUCH, clamp, box, bar, wedge, slope, lengthwise, arc } from '../parts.js'

// A coiled cable, lying across its thinnest side and tied together in two places.
function cableCoil(w, d, h) {
  const size = [w, d, h]
  const flat = size.lastIndexOf(Math.min(...size))
  const [a, b] = [0, 1, 2].filter(axis => axis !== flat)
  const layers = 3
  const r = Math.min(size[flat] / (2 * layers), Math.min(size[a], size[b]) * 0.06)
  const step = (size[flat] - 2 * r) / (layers - 1)
  const out = []
  for (let layer = 0; layer < layers; layer += 1) {
    const middle = [0, 0, h / 2]
    middle[flat] += -size[flat] / 2 + r + step * layer
    // Each turn lies a little differently, as they do.
    for (const inward of [layer % 2 ? 0.7 : 0, 2.3 + layer * 0.3]) {
      out.push(...arc(flat, middle, [size[a] / 2 - r * (1 + inward), size[b] / 2 - r * (1 + inward)], r, inward > 1 ? '#26282c' : '#33363b', { finish: 'rubber' }))
    }
  }
  for (const side of [-1, 1]) {
    const at = [0, 0, h / 2]
    at[a] = side * (size[a] / 2 - r * 2.4)
    const across = [0, 0, 0]
    across[a] = r * 4.7
    across[b] = Math.min(size[b] * 0.08, r * 3)
    across[flat] = size[flat]
    out.push(box(...at, ...across, '#d9822b'))
  }
  return out
}

// A plain drum like the Schill GT 310: all black plastic, and held by a frame on one side only. The frame's
// feet go in under the drum and its grip over it. `sockets` are what is on the open side.
function plainDrum(w, d, h, sockets) {
  const r = Math.min(d / 2, h * 0.43)
  const z = h * 0.03 + r
  const tube = Math.min(w, d, h) * 0.03
  const top = h - tube * 1.4
  const foot = Math.min(d * 0.42, r * 0.85) - tube
  const disc = (from, to, size, color) => bar([from * w, 0, z], [to * w, 0, z], size * r, color)
  const frame = -w / 2 + tube
  const bend = z + r * 0.8
  return [
    disc(-0.36, -0.28, 1, '#26282c'), disc(0.3, 0.38, 1, '#26282c'),
    disc(0.38, 0.39, 0.9, '#1c1d20'), disc(0.39, 0.41, 0.55, '#34373c'),
    disc(-0.28, 0.3, 0.8, '#1c1d20'),
    ...[-0.22, -0.13, -0.04, 0.05, 0.14, 0.23].map((at, i) => disc(at - 0.042, at + 0.042, i % 2 ? 0.88 : 0.86, '#2b2d31', 'rubber')),
    bar([frame, 0, z], [-w * 0.36, 0, z], r * 0.24, DARK), // what it turns on
    bar([frame, -foot, z], [frame, foot, z], tube, '#34373c'),
    ...[-1, 1].flatMap(side => [
      bar([frame, side * foot, tube], [w * 0.4, side * foot, tube], tube, '#34373c'),
      bar([frame, side * foot, tube], [frame, side * foot, z], tube, '#34373c'),
      bar([frame, side * foot, z], [frame, side * foot * 0.62, bend], tube, '#34373c'),
      bar([frame, side * foot * 0.62, bend], [0, side * foot * 0.5, top], tube, '#34373c'),
    ]),
    bar([0, -foot * 0.5, top], [0, foot * 0.5, top], tube * 1.35, DARK),
    bar([w * 0.38, 0, z + r * 0.75], [w * 0.5, 0, z + r * 0.75], tube * 1.2, DARK), // the knob to wind with
    ...sockets.map(([size, from, to, color, finish, y = 0, up = 0]) => bar([w * from, y * r, z + up * r], [w * to, y * r, z + up * r], r * size, color, finish)),
  ]
}
// With three power sockets, a small round BNC socket for video, or a network socket in a metal shell.
const cableReel = (w, d, h) => plainDrum(w, d, h, [[0, 0.3], [-0.26, -0.16], [0.26, -0.16]].map(([y, up]) => [0.15, 0.41, 0.43, TOUCH, undefined, y, up]))
const sdiDrum = (w, d, h) => plainDrum(w, d, h, [[0.12, 0.41, 0.42, '#6a6e74'], [0.07, 0.42, 0.47, METAL, 'metal'], [0.03, 0.47, 0.475, '#e9d9a0', 'metal']])
const networkDrum = (w, d, h) => plainDrum(w, d, h, [[0.17, 0.41, 0.44, METAL, 'metal'], [0.12, 0.44, 0.445, DARK], [0.05, 0.445, 0.45, TOUCH]])

// Where the venue's power comes out on the floor: a rubber box with sockets and the end of its cable.
function powerDrop(w, d, h) {
  const rim = h * 0.12
  const r = Math.min(w * 0.12, d * 0.16, h * 0.3)
  const thin = Math.min(w, d, h) * 0.05
  const front = d * 0.3
  return [
    box(0, d * 0.08, h * 0.46, w * 0.94, d * 0.72, h * 0.84, '#26282c', 'rubber'),
    ...[rim / 2, h * 0.88].map(z => box(0, d * 0.08, z, w, d * 0.78, rim, DARK, 'rubber')),
    ...[-0.3, 0, 0.3].flatMap((x, i) => [
      bar([x * w, front, h * 0.46], [x * w, d * 0.485, h * 0.46], r, i === 1 ? '#c23b34' : '#2f6fb5'),
      bar([x * w, d * 0.48, h * 0.46], [x * w, d / 2, h * 0.46], r * 0.72, DARK),
    ]),
    wedge(0, w * 0.2, [[-d * 0.06, h * 0.94], [d * 0.22, h * 0.94], [d * 0.22, h * 0.95], [-d * 0.06, h]], '#e0b020'),
    ...arc(2, [0, -d * 0.36, thin], [w * 0.3, d * 0.14 - thin], thin, '#33363b', { pieces: 14, finish: 'rubber' }),
    bar([w * 0.3, -d * 0.36, thin], [w * 0.3, -d * 0.2, h * 0.3], thin, '#33363b', 'rubber'),
  ]
}

// An engine in a tube frame, with its tank on top and the sockets in front.
function generator(w, d, h) {
  const r = Math.min(w, d, h) * 0.03
  const x = w * 0.5 - r
  const y = d * 0.5 - r
  const low = h * 0.08
  const out = [
    box(-w * 0.1, -d * 0.04, h * 0.36, w * 0.62, d * 0.62, h * 0.46, '#34373c'),
    ...[-0.34, -0.26, -0.18, -0.1].map(at => box(at * w, d * 0.275, h * 0.36, w * 0.03, d * 0.03, h * 0.36, '#6a6e74', 'metal')),
    bar([w * 0.22, 0, h * 0.34], [w * 0.42, 0, h * 0.34], Math.min(d * 0.26, h * 0.2), '#8b9097', 'metal'),
    box(0, 0, h * 0.78, w * 0.84, d * 0.78, h * 0.24, '#c23b34'),
    bar([-w * 0.2, 0, h * 0.9], [-w * 0.2, 0, h * 0.94], Math.min(w, d) * 0.08, DARK), // fuel cap
    box(w * 0.14, d * 0.36, h * 0.44, w * 0.42, d * 0.1, h * 0.34, '#d5d9de'),
    ...[0.04, 0.16, 0.28].map(at => bar([at * w, d * 0.4, h * 0.38], [at * w, d * 0.44, h * 0.38], Math.min(w * 0.045, h * 0.07), '#2f6fb5')),
    box(w * 0.14, d * 0.415, h * 0.54, w * 0.2, d * 0.02, h * 0.08, TOUCH, 'screen'),
  ]
  for (const sy of [-1, 1]) {
    for (const z of [low, h - r]) out.push(bar([-x, sy * y, z], [x, sy * y, z], r, DARK))
    for (const sx of [-1, 1]) out.push(bar([sx * x, sy * y, 0], [sx * x, sy * y, h - r], r, DARK))
  }
  for (const sx of [-1, 1]) for (const z of [low, h - r]) out.push(bar([sx * x, -y, z], [sx * x, y, z], r, DARK))
  return out
}

function battery(w, d, h) {
  const { part } = lengthwise(w, d, h)
  return [
    part(0, 0.03, 0.9, 0.9, METAL, 'metal'),
    part(0.03, 0.66, 1, 1, '#2b2d31'),
    part(0.66, 0.93, 1, 1, '#c07a3a', 'metal'),
    part(0.93, 0.95, 0.9, 0.9, METAL, 'metal'),
    part(0.95, 1, 0.35, 0.35, METAL, 'metal'),
  ]
}

// A rubber power box: breakers behind a window, and CEE and ordinary sockets under them.
function powerDistro(w, d, h) {
  const rim = Math.min(w, h) * 0.05
  const body = h * 0.88
  const front = d * 0.44
  const out = [
    box(0, -d * 0.04, body / 2, w * 0.96, d * 0.92, body, '#26282c', 'rubber'),
    ...[rim / 2, body - rim / 2].map(z => box(0, 0, z, w, d * 0.96, rim, DARK, 'rubber')),
    ...[-1, 1].map(side => bar([side * w * 0.36, 0, body], [side * w * 0.36, 0, h - rim * 0.6], rim * 0.4, METAL, 'metal')),
    bar([-w * 0.38, 0, h - rim * 0.6], [w * 0.38, 0, h - rim * 0.6], rim * 0.6, DARK),
    box(0, front - d * 0.005, body * 0.8, w * 0.8, d * 0.03, body * 0.2, '#8b9097'),
  ]
  const breakers = clamp(Math.round(w / 4), 4, 12)
  for (let i = 0; i < breakers; i += 1) {
    const x = -w * 0.38 + (w * 0.76 * (i + 0.5)) / breakers
    out.push(box(x, front + d * 0.015, body * 0.8, ((w * 0.76) / breakers) * 0.8, d * 0.02, body * 0.15, '#e3e7eb'), box(x, front + d * 0.028, body * 0.79, ((w * 0.76) / breakers) * 0.4, d * 0.012, body * 0.05, i ? DARK : TOUCH))
  }
  const socket = (x, z, r, color) => [bar([x, front - d * 0.02, z], [x, d * 0.485, z], r, color), bar([x, d * 0.48, z], [x, d / 2, z], r * 0.72, DARK)]
  const big = Math.min(w * 0.13, body * 0.13)
  for (const at of [-0.28, 0.28]) out.push(...socket(at * w, body * 0.5, big, '#c23b34'))
  out.push(...socket(0, body * 0.5, big * 0.8, '#c23b34'))
  for (const at of [-0.36, -0.12, 0.12, 0.36]) out.push(...socket(at * w, body * 0.2, big * 0.72, '#2f6fb5'))
  return out
}

function cableRamp(w, d, h) {
  const top = d * 0.24
  const end = w * 0.98
  const lay = slope([d / 2, h * 0.08], [top, h * 0.92])
  const thick = Math.min(h * 0.16, d * 0.05)
  const out = [
    wedge(0, end, [[-d / 2, 0], [d / 2, 0], [top, h * 0.86], [-top, h * 0.86]], '#26282c', 'rubber'),
    box(0, 0, h * 0.93, end, 2 * top, h * 0.14, '#e0b020'),
    ...[-0.6, -0.2, 0.2, 0.6].map(at => box(0, at * top, h * 0.985, end * 0.96, top * 0.12, h * 0.03, '#b98a14')),
    ...[-1, 1].map(side => box(side * w * 0.495, side * top * 0.4, h * 0.4, w * 0.01, top * 0.5, h * 0.4, '#e0b020')), // connectors
  ]
  const count = clamp(Math.round(w / 9), 4, 14)
  for (let i = 0; i < count; i += 1) {
    const rib = lay(-end / 2 + (end * (i + 0.5)) / count, (end / count) * 0.5, 0.15, 0.85, 0, thick, '#3a3d42', 'rubber')
    const [lowBack, lowFront, highFront, highBack] = rib.side.map(([y, z]) => [-y, z])
    out.push(rib, { ...rib, side: [lowFront, lowBack, highBack, highFront] }) // the same on the other slope
  }
  return out
}

// Six sockets in a row and a switch with a light, lying along its longest side.
function powerStrip(w, d, h) {
  const along = w >= d ? 0 : 1
  const [length, across] = along ? [d, w] : [w, d]
  const at = (t, side = 0) => (along ? [side * across, t * length] : [t * length, side * across])
  const piece = (t, z, long, wide, tall, color, finish) => box(...at(t), z, ...(along ? [wide * across, long * length] : [long * length, wide * across]), tall, color, finish)
  const top = h * 0.88
  const r = Math.min(length * 0.055, across * 0.36)
  return [
    piece(0, top / 2, 0.94, 1, top, '#2b2d31'),
    ...[-0.485, 0.485].map(t => piece(t, top / 2, 0.03, 0.9, top * 0.9, DARK)),
    ...Array.from({ length: 6 }, (_, i) => -0.3 + i * 0.135).flatMap(t => [
      bar([...at(t), top], [...at(t), h * 0.95], r, '#6a6e74'),
      bar([...at(t), h * 0.94], [...at(t), h * 0.96], r * 0.84, '#17181b'),
      ...[-0.1, 0.1].map(side => bar([...at(t, side), h * 0.95], [...at(t, side), h * 0.97], r * 0.12, METAL, 'metal')),
    ]),
    piece(-0.42, h * 0.93, 0.05, 0.4, h * 0.1, '#e0564a', 'screen'),
  ]
}

export const power = {
  power_distro: powerDistro, generator, battery, cable_reel: cableReel, cable_coil: cableCoil, cable_ramp: cableRamp, power_strip: powerStrip,
  power_drop: powerDrop, sdi_drum: sdiDrum, network_drum: networkDrum,
}
