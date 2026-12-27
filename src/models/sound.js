import { METAL, DARK, CABINET, TOUCH, clamp, box, ball, bar, wedge, slope, lengthwise, arc, plate, shift } from '../parts.js'
import { rackUnit } from './cases.js'
import { microphones } from './microphones.js'
import { speakerPole } from './rigging.js'

function speaker(w, d, h) {
  const skin = clamp(d / 30, 0.2, 1.5)
  return [
    box(0, -skin / 2, h / 2, w, d - skin, h, CABINET),
    box(0, d / 2 - skin / 2, h / 2, w * 0.92, skin, h * 0.95, '#4a4d52', 'grille'),
    box(0, d / 2 - skin * 0.45, h * 0.07, w * 0.16, skin * 0.9, h * 0.025, METAL, 'metal'),
  ]
}

function subwoofer(w, d, h) {
  const skin = clamp(d / 30, 0.2, 1.5)
  const r = Math.min(w, h) * 0.38
  return [
    box(0, -skin, h / 2, w, d - 2 * skin, h, CABINET),
    bar([0, d / 2 - 2 * skin, h / 2], [0, d / 2 - skin, h / 2], r, '#6a6e74', 'grille'),
    bar([0, d / 2 - skin, h / 2], [0, d / 2, h / 2], r * 0.35, DARK),
    ...[-1, 1].map(side => box(side * w * 0.44, d / 2 - skin, h / 2, w * 0.04, 2 * skin, h * 0.5, METAL, 'metal')),
  ]
}

function mixer(w, d, h) {
  const deck = h * 0.55
  const out = [
    box(0, 0, deck / 2, w, d, deck, CABINET),
    box(0, -d * 0.36, (deck + h * 0.98) / 2, w, d * 0.28, h * 0.98 - deck, '#34373c'),
    box(0, -d * 0.215, deck + (h - deck) * 0.5, w * 0.5, d * 0.02, (h - deck) * 0.75, '#5b8fc7', 'screen'),
  ]
  const strips = clamp(Math.round(w / 6), 4, 24)
  for (let i = 0; i < strips; i += 1) {
    const x = -w / 2 + (w * (i + 0.5)) / strips
    out.push(
      box(x, d * 0.22, deck + h * 0.005, (w / strips) * 0.14, d * 0.34, h * 0.01, DARK),
      box(x, d * (0.12 + 0.2 * ((i * 7) % 5) / 5), deck + h * 0.03, (w / strips) * 0.5, d * 0.05, h * 0.05, METAL),
      box(x, -d * 0.08, deck + h * 0.015, (w / strips) * 0.5, d * 0.06, h * 0.03, i % 4 ? '#6a6e74' : '#c0564a'),
    )
  }
  return out
}

function djController(w, d, h) {
  const deck = h * 0.72
  const jog = Math.min(w * 0.15, d * 0.27)
  const out = [box(0, 0, deck / 2, w, d, deck, CABINET), box(0, 0, deck + h * 0.01, w * 0.98, d * 0.97, h * 0.02, '#34373c')]
  for (const side of [-1, 1]) {
    const x = side * w * 0.31
    out.push(
      bar([x, -d * 0.1, deck], [x, -d * 0.1, h * 0.86], jog, DARK),
      bar([x, -d * 0.1, h * 0.86], [x, -d * 0.1, h * 0.92], jog * 0.88, METAL, 'metal'),
      bar([x, -d * 0.1, h * 0.92], [x, -d * 0.1, h * 0.94], jog * 0.4, TOUCH, 'screen'),
      box(x, -d * 0.43, deck + h * 0.04, w * 0.2, d * 0.07, h * 0.06, '#31506e', 'screen'),
      box(side * w * 0.475, d * 0.05, deck + h * 0.03, w * 0.012, d * 0.4, h * 0.03, DARK),
      box(side * w * 0.475, d * 0.08, deck + h * 0.12, w * 0.03, d * 0.05, h * 0.2, METAL, 'metal'),
    )
    for (let i = 0; i < 8; i += 1) {
      const pad = ['#e0564a', '#d9822b', '#58b36b', '#4f86d9'][i % 4]
      out.push(box(x + ((i % 4) - 1.5) * w * 0.055, d * (i < 4 ? 0.29 : 0.4), deck + h * 0.05, w * 0.045, d * 0.08, h * 0.08, pad, 'screen'))
    }
  }
  for (const at of [-0.09, -0.03, 0.03, 0.09]) {
    out.push(
      ...[-0.38, -0.27, -0.16, -0.05].map(y => bar([at * w, y * d, deck], [at * w, y * d, deck + h * 0.2], Math.min(w, d) * 0.017, METAL, 'metal')),
      box(at * w, d * 0.16, deck + h * 0.03, w * 0.008, d * 0.22, h * 0.03, DARK),
      box(at * w, d * (0.1 + 0.04 * Math.abs(at * 30 % 3)), deck + h * 0.1, w * 0.03, d * 0.04, h * 0.16, '#d5d9de'),
    )
  }
  out.push(box(0, d * 0.4, deck + h * 0.03, w * 0.16, d * 0.02, h * 0.03, DARK), box(-w * 0.02, d * 0.4, deck + h * 0.1, w * 0.025, d * 0.09, h * 0.16, '#d5d9de'))
  return out
}

// From the cable end to the grille.
function microphone(w, d, h) {
  const { length, r, part, round } = lengthwise(w, d, h)
  const head = Math.min(2 * r, length * 0.4) / length
  return [
    part(0, 0.03, 0.42, 0.42, METAL, 'metal'),
    part(0.03, 1 - head * 0.72, 0.5, 0.72, '#2b2d31'),
    part(0.46, 0.52, 0.68, 0.7, '#6a6e74', 'metal'),
    part(1 - head * 0.72, 1 - head * 0.62, 0.74, 0.86, DARK),
    part(1 - head * 0.6, 1 - head * 0.4, 1, 1, METAL, 'metal'),
    round(1 - head, 1, '#a4a9af', 'grille'),
  ]
}

// A half rack receiver, with its two antennas up when the height has room for them.
function wirelessReceiver(w, d, h) {
  if (h <= d * 0.6) return rackUnit(w, d, h)
  const r = Math.min(w, d, h) * 0.02
  return [
    ...rackUnit(w, d, h * 0.45),
    ...[-1, 1].map(side => bar([side * w * 0.4, -d * 0.46, h * 0.3], [side * w * 0.46, -d * 0.46, h * 0.98], r, DARK)),
  ]
}

function audioInterface(w, d, h) {
  const foot = h * 0.06
  const body = h - foot
  const z = foot + body * 0.5
  const r = Math.min(w * 0.08, body * 0.3)
  const knob = (x, size, color) => bar([x * w, d * 0.44, z], [x * w, d / 2, z], r * size, color, color === METAL ? 'metal' : 'plain')
  return [
    box(0, -d * 0.04, z, w, d * 0.92, body, '#a33a33', 'metal'),
    box(0, d * 0.43, z, w * 0.97, d * 0.03, body * 0.92, DARK),
    ...[-1, 1].flatMap(sx => [-1, 1].map(sy => box(sx * w * 0.4, sy * d * 0.36, foot / 2, w * 0.06, d * 0.06, foot, DARK))),
    ...[-0.38, -0.12].map(x => bar([x * w, d * 0.44, z], [x * w, d * 0.47, z], r * 1.2, METAL, 'metal')),
    ...[-0.38, -0.12].map(x => bar([x * w, d * 0.46, z], [x * w, d * 0.48, z], r * 0.8, '#26282c')),
    ...[-0.25, 0.01].map(x => knob(x, 0.45, METAL)),
    knob(0.2, 1.1, METAL),
    knob(0.4, 0.5, '#6a6e74'),
  ]
}

function headphones(w, d, h) {
  const r = Math.min(w, h) * 0.035
  const thick = Math.min(d, h * 0.42)
  return [
    ...arc(1, [0, 0, h * 0.4], [w * 0.4, h * 0.6 - r], r, '#2b2d31', { from: 0, to: 180, pieces: 12 }),
    ...arc(1, [0, 0, h * 0.4], [w * 0.36, h * 0.55 - r], r * 0.9, '#4a4d52', { from: 35, to: 145, pieces: 8 }),
    ...[-1, 1].flatMap(side => [
      box(side * w * 0.42, 0, h * 0.36, w * 0.03, thick * 0.2, h * 0.2, METAL, 'metal'),
      ball(side * w * 0.38, 0, h * 0.25, w * 0.22, thick, h * 0.48, '#34373c'),
      ball(side * w * 0.3, 0, h * 0.25, w * 0.14, thick * 0.9, h * 0.42, DARK),
    ]),
  ]
}

function twoWayRadio(w, d, h) {
  const body = h * 0.62
  const r = Math.min(w * 0.12, d * 0.3)
  return [
    box(0, 0, body / 2, w * 0.92, d * 0.86, body, '#2b2d31'),
    box(0, d * 0.44, body * 0.3, w * 0.7, d * 0.03, body * 0.42, '#4a4d52', 'grille'),
    box(0, d * 0.44, body * 0.72, w * 0.62, d * 0.03, body * 0.22, TOUCH, 'screen'),
    box(-w * 0.48, 0, body * 0.66, w * 0.04, d * 0.4, body * 0.26, '#d9822b'), // push to talk
    bar([-w * 0.28, 0, body], [-w * 0.28, 0, h], r, DARK, 'plain', r * 0.7),
    bar([w * 0.24, 0, body], [w * 0.24, 0, body + h * 0.06], r, '#6a6e74'),
  ]
}

// A floor monitor: its grille leans back towards whoever stands in front of it.
function stageMonitor(w, d, h) {
  const face = [[d * 0.5, h * 0.2], [-d * 0.2, h]]
  const skin = Math.min(d, h) * 0.03
  const lay = slope(...face)
  const inner = ([y, z]) => [y, z - skin * 1.5]
  return [
    wedge(0, w, [[-d * 0.42, 0], [d * 0.5, 0], inner(face[0]), inner(face[1])], CABINET),
    ...[-1, 1].map(side => wedge(side * w * 0.485, w * 0.03, [[-d * 0.42, 0], [d * 0.5, 0], ...face], CABINET)),
    lay(0, w * 0.93, 0.03, 0.97, skin * 0.4, skin, '#4a4d52', 'grille'),
    lay(0, w * 0.14, 0.06, 0.11, 0, skin, METAL, 'metal'),
  ]
}

// One element of a line array: narrower at the back, with the rigging on its sides.
function lineArray(w, d, h) {
  const skin = clamp(d / 30, 0.2, 1.5)
  const face = d / 2 - skin
  const wide = w * 0.94
  return [
    wedge(0, wide, [[-d / 2, h * 0.16], [face, 0], [face, h], [-d / 2, h * 0.84]], CABINET),
    ...[-1, 1].map(side => box(side * wide * 0.33, d / 2 - skin / 2, h / 2, wide * 0.31, skin, h * 0.9, '#4a4d52', 'grille')),
    box(0, d / 2 - skin * 0.6, h / 2, wide * 0.3, skin * 0.8, h * 0.94, DARK), // the horn
    ...[-0.1, 0, 0.1].map(at => box(at * wide, d / 2 - skin * 0.5, h / 2, wide * 0.02, skin, h * 0.94, '#5a5e64')),
    ...[-1, 1].flatMap(side => [
      box(side * (w - w * 0.03) / 2, d * 0.32, h / 2, w * 0.03, d * 0.12, h, METAL, 'metal'),
      box(side * (w - w * 0.03) / 2, -d * 0.3, h / 2, w * 0.03, d * 0.1, h * 0.76, METAL, 'metal'),
      box(side * (w - w * 0.03) / 2, 0, h / 2, w * 0.03, d * 0.6, h * 0.14, METAL, 'metal'),
    ]),
  ]
}

function stageBox(w, d, h) {
  const skin = clamp(d / 40, 0.1, 0.6)
  const bumper = Math.min(w * 0.05, 3)
  const face = d * 0.46
  const out = [
    box(0, -d * 0.02, h / 2, w - 2 * bumper, d * 0.96 - 2 * skin, h * 0.94, '#3a3d42', 'metal'),
    ...[-1, 1].map(side => box(side * (w - bumper) / 2, 0, h / 2, bumper, d, h, DARK)),
  ]
  const across = clamp(Math.round((w * 0.88) / 4.2), 3, 12)
  const rows = clamp(Math.round((h * 0.9) / 4.6), 1, 4)
  const step = [(w * 0.88) / across, (h * 0.88) / rows]
  const r = Math.min(...step) * 0.4
  const front = d * 0.46 - skin
  for (let i = 0; i < across; i += 1) {
    for (let j = 0; j < rows; j += 1) {
      const x = -w * 0.44 + step[0] * (i + 0.5)
      const z = h * 0.06 + step[1] * (j + 0.5)
      out.push(bar([x, front, z], [x, front + skin * 0.6, z], r, METAL, 'metal'), bar([x, front + skin * 0.6, z], [x, face + skin * 0.2, z], r * 0.72, j === 0 && rows > 1 ? '#2563a8' : DARK))
    }
  }
  return out
}

// The foot of a microphone stand, round or with three legs, and its pole up to `top`. All black.
function micStandPole(w, d, h, legs, top) {
  const r = Math.min(w, d) / 2
  const pole = clamp(r * 0.05, 0.2, 1.1)
  const hub = h * 0.15
  const foot = legs
    ? [90, 210, 330].map(angle => (angle * Math.PI) / 180).flatMap((angle) => {
        const at = reach => [Math.cos(angle) * reach, Math.sin(angle) * reach]
        return [bar([0, 0, hub], [...at(r - pole * 1.5), pole * 1.5], pole * 0.8, CABINET), bar([...at((r - pole * 1.5) * 0.86), pole * 1.5 + (hub - pole * 1.5) * 0.14], [...at(r - pole * 1.5), pole * 1.5], pole * 1.4, DARK)]
      })
    : [bar([0, 0, 0], [0, 0, h * 0.02], r, DARK, 'plain', r * 0.92)]
  return {
    pole,
    parts: [
      ...foot,
      ...(legs ? [bar([0, 0, hub * 0.8], [0, 0, hub * 1.2], pole * 2, DARK)] : []),
      bar([0, 0, legs ? hub * 0.6 : h * 0.02], [0, 0, top * 0.6], pole * 1.25, CABINET),
      bar([0, 0, top * 0.56], [0, 0, top * 0.63], pole * 2, DARK), // the grip that locks the height
      bar([0, 0, top * 0.6], [0, 0, top], pole * 0.85, CABINET),
    ],
  }
}

function straightMicStand(w, d, h, legs) {
  const { pole, parts } = micStandPole(w, d, h, legs, h * 0.96)
  return [...parts, bar([0, 0, h * 0.95], [0, 0, h], pole * 1.3, DARK, 'plain', pole * 0.9)]
}

// With a boom that points forward and up, and a weight at its short end. The pole is behind the middle,
// so that the foot and the boom together are as deep as the stand is.
function boomMicStand(w, d, h, legs) {
  const joint = h * 0.76
  const { pole, parts } = micStandPole(w, d, h, legs, joint)
  const thin = pole * 0.7
  const r = Math.min(w, d) / 2
  const y = r - d / 2
  const tip = [d / 2 - thin * 2, h - thin * 2]
  const front = tip[0] - y
  const back = Math.min(r - pole * 2, front * 0.5)
  const at = reach => [0, y + reach, joint + (reach / front) * (tip[1] - joint)]
  return [
    ...shift(parts, [0, y, 0]),
    bar([0, y - pole * 1.6, joint], [0, y + pole * 1.6, joint], pole * 2, DARK),
    bar(at(-back), at(front), thin, CABINET),
    bar(at(-back), at(-back * 0.7), pole * 1.6, DARK),
    bar(at(front * 0.93), at(front), thin * 1.6, DARK),
  ]
}

// A slim cabinet with a row of small drivers. With room for it at the floor it stands on its subwoofer.
function columnSpeaker(w, d, h) {
  const onSub = Math.min(w, d) > h * 0.16
  const sub = onSub ? h * 0.24 : 0
  const [cw, cd] = onSub ? [Math.min(w * 0.4, h * 0.07), Math.min(d * 0.4, h * 0.08)] : [w, d]
  const low = onSub ? h * 0.42 : 0
  const tall = h - low
  const skin = clamp(cd / 20, 0.05, 0.8)
  const drivers = 8
  const r = Math.min(cw * 0.4, (tall / drivers) * 0.38)
  return [
    ...(onSub ? [...speaker(w, d, sub), bar([0, 0, sub], [0, 0, low], Math.min(cw, cd) * 0.32, DARK)] : []),
    box(0, -skin, low + tall / 2, cw, cd - 2 * skin, tall, CABINET),
    box(0, cd / 2 - skin * 1.5, low + tall / 2, cw * 0.9, skin, tall * 0.97, '#4a4d52', 'grille'),
    ...Array.from({ length: drivers }, (_, i) => bar([0, cd / 2 - skin, low + (tall * (i + 0.5)) / drivers], [0, cd / 2 - skin * 0.5, low + (tall * (i + 0.5)) / drivers], r, '#34373c', undefined, r * 0.9)),
    box(0, cd / 2 - skin * 0.5, low + tall * 0.02, cw * 0.4, skin, tall * 0.01, METAL, 'metal'),
  ]
}

// A steel box with rubber ends: jacks and a button towards the front, and the XLR at the back.
function diBox(w, d, h) {
  const r = Math.min(w * 0.13, h * 0.27)
  const z = h * 0.5
  const jack = x => [
    bar([x * w, d * 0.43, z], [x * w, d * 0.48, z], r, METAL, 'metal'),
    bar([x * w, d * 0.47, z], [x * w, d * 0.49, z], r * 0.6, DARK),
  ]
  return [
    box(0, 0, z, w * 0.94, d * 0.88, h * 0.9, '#2f6b4f', 'metal'),
    ...[-1, 1].map(end => box(0, end * d * 0.47, h * 0.96, w * 0.96, d * 0.06, h * 0.08, DARK, 'rubber')),
    ...[-1, 1].map(end => box(0, end * d * 0.47, h * 0.04, w * 0.96, d * 0.06, h * 0.08, DARK, 'rubber')),
    ...[-1, 1].map(side => box(side * w * 0.485, 0, z, w * 0.03, d, h, DARK, 'rubber')),
    ...jack(-0.28), ...jack(0.05),
    box(w * 0.32, d * 0.45, z, w * 0.09, d * 0.03, h * 0.2, '#d5d9de'),
    bar([0, -d * 0.43, z], [0, -d * 0.48, z], Math.min(w * 0.2, h * 0.36), METAL, 'metal'),
    bar([0, -d * 0.48, z], [0, -d * 0.495, z], Math.min(w * 0.15, h * 0.28), DARK),
    box(0, d * 0.05, h * 0.955, w * 0.6, d * 0.45, h * 0.01, '#e9edf2'),
  ]
}

// A large studio microphone in the ring that holds it, from the cable end to the grille.
function condenserMic(w, d, h) {
  const { part, round } = lengthwise(w, d, h)
  return [
    part(0, 0.07, 0.4, 0.4, METAL, 'metal'),
    part(0.07, 0.12, 0.55, 0.82, '#8b9097', 'metal'),
    part(0.12, 0.56, 0.82, 0.82, '#8b9097', 'metal'),
    part(0.26, 0.3, 0.98, 0.98, DARK),
    part(0.42, 0.46, 0.98, 0.98, DARK),
    part(0.56, 0.6, 0.9, 0.9, METAL, 'metal'),
    part(0.6, 0.9, 0.84, 0.84, '#a4a9af', 'grille'),
    round(0.8, 1, '#a4a9af', 'grille'),
  ]
}

// Worn on the head: a band behind the neck, a hook over each ear and the microphone at the mouth.
function headsetMic(w, d, h) {
  const r = Math.min(w, d, h) * 0.045
  const side = w / 2 - r
  const ear = [-d * 0.08, h * 0.62]
  return [
    ...arc(2, [0, ear[0], h * 0.3], [side, d * 0.42 - r], r, '#34373c', { from: 180, to: 360, pieces: 14 }),
    ...[-1, 1].flatMap(sx => [
      bar([sx * side, ear[0], h * 0.3], [sx * side, ear[0], ear[1]], r, '#34373c'),
      ...arc(0, [sx * side, ear[0] + d * 0.08, ear[1]], [d * 0.08, h * 0.38 - r], r, '#34373c', { from: 180, to: 0, pieces: 8 }),
    ]),
    bar([side, ear[0] + d * 0.16, ear[1]], [side, d * 0.12, h * 0.34], r * 0.8, '#34373c'),
    bar([side, d * 0.12, h * 0.34], [w * 0.2, d * 0.44, h * 0.16], r * 0.7, '#34373c'),
    ball(w * 0.18, d * 0.45, h * 0.16, r * 3, Math.min(r * 3, d * 0.1), r * 3, DARK, 'grille'),
  ]
}

// A flat microphone that lies on the floor or a table, with its grille towards the front.
function boundaryMic(w, d, h) {
  const plate = h * 0.2
  const lay = slope([d * 0.36, plate], [-d * 0.1, h * 0.94])
  const thin = Math.min(d * 0.03, h * 0.08)
  return [
    box(0, 0, plate / 2, w, d, plate, CABINET),
    wedge(0, w * 0.86, [[-d * 0.36, plate], [d * 0.36, plate], [-d * 0.1, h * 0.9], [-d * 0.36, h * 0.9]], '#34373c'),
    ...[0.2, 0.36, 0.52, 0.68, 0.84].map(at => lay(0, w * 0.7, at, at + 0.09, 0, thin, '#8b9097', 'metal')),
    bar([0, -d / 2, h * 0.5], [0, -d * 0.36, h * 0.5], Math.min(w * 0.08, h * 0.3), DARK),
    box(w * 0.34, -d * 0.24, h * 0.92, w * 0.05, d * 0.05, h * 0.04, '#58b36b', 'screen'),
  ]
}

// What a DI box has on its short sides: jacks on one, an XLR and small switches on the other.
const jackAt = (x, z, y, out, r) => [
  bar([x, y, z], [x, y + out, z], r, METAL, 'metal'),
  bar([x, y + out * 0.9, z], [x, y + out * 1.1, z], r * 0.55, DARK),
]

// Radial's DI boxes: a steel sleeve that reaches past the panels at both ends, like book ends. `jacks` and
// `outputs` are where the sockets are, as shares of the width.
function radialDi(w, d, h, { color, jacks, outputs, switches, active }) {
  const steel = Math.min(w * 0.04, h * 0.06)
  const inside = [w - 2 * steel, h - 2 * steel]
  const panel = d * 0.42 // from the middle to each panel
  const deep = d * 0.05
  const r = Math.min(inside[0] * (jacks.length > 2 ? 0.09 : 0.13), inside[1] * 0.24)
  const xlr = Math.min(w * (outputs.length > 1 ? 0.14 : 0.17), inside[1] * 0.4)
  const z = h / 2
  const small = Math.min(w, h) * 0.05
  return [
    ...[steel / 2, h - steel * 0.6].map(at => box(0, 0, at, w, d, steel, color)),
    ...[-1, 1].map(side => box(side * (w - steel) / 2, 0, z, steel, d, inside[1], color)),
    box(0, 0, z, inside[0], panel * 2, inside[1], '#22252a'),
    ...jacks.flatMap(x => jackAt(x * w, h * 0.42, panel, deep, r)),
    ...(active ? [
      box(w * 0.38, panel + deep * 0.3, h * 0.36, small, deep * 0.6, small * 2, '#d5d9de'), // the pad
      ball(w * 0.38, panel, h * 0.68, small, small, small, '#58b36b', 'screen'),
    ] : []),
    ...outputs.flatMap(x => [
      bar([x * w, -panel, z], [x * w, -panel - deep, z], xlr, METAL, 'metal'),
      bar([x * w, -panel - deep * 0.9, z], [x * w, -panel - deep * 1.1, z], xlr * 0.76, DARK),
    ]),
    ...switches.map(x => box(x * w, -panel - deep * 0.3, z, small, deep * 0.6, small * 2, '#d5d9de')),
    box(0, d * 0.02, h - steel * 0.05, w * 0.6, d * 0.2, steel * 0.1, '#e9edf2'),
  ]
}

const radialJ48 = (w, d, h) => radialDi(w, d, h, { color: '#1d4f9c', jacks: [-0.24, 0.16], outputs: [-0.2], switches: [0.1, 0.23, 0.36], active: true })
// The stereo one: two inputs and two outputs to an amplifier.
const radialProd2 = (w, d, h) => radialDi(w, d, h, { color: '#2e7d4f', jacks: [-0.36, -0.12, 0.12, 0.36], outputs: [-0.28, 0.28], switches: [-0.05, 0.05], active: false })

// Behringer DI100: a silver box between four big rubber corners, which carry it above the floor.
function behringerDi100(w, d, h) {
  const corner = [w * 0.16, d * 0.17]
  const [low, high] = [h * 0.14, h * 0.88]
  const z = (low + high) / 2
  const face = d * 0.44
  const deep = d * 0.03
  const r = Math.min(w * 0.075, (high - low) * 0.26)
  const xlr = Math.min(w * 0.1, (high - low) * 0.36)
  const small = Math.min(w, h) * 0.05
  const xlrAt = (x, side) => [
    bar([x * w, side * face, z], [x * w, side * (face + deep), z], xlr, METAL, 'metal'),
    bar([x * w, side * (face + deep * 0.9), z], [x * w, side * (face + deep * 1.1), z], xlr * 0.76, DARK),
  ]
  return [
    box(0, 0, z, w * 0.94, face * 2, high - low, '#b4b9bf', 'metal'),
    ...[-1, 1].flatMap(sx => [-1, 1].map(sy => box(sx * (w - corner[0]) / 2, sy * (d - corner[1]) / 2, h / 2, ...corner, h, DARK, 'rubber'))),
    ...xlrAt(-0.18, 1), ...jackAt(w * 0.03, z, face, deep, r), ...jackAt(w * 0.2, z, face, deep, r),
    ...xlrAt(-0.18, -1),
    ...[0, 0.1, 0.2].map(x => box(x * w, -face - deep * 0.4, z, small, deep * 0.8, small * 1.8, '#22252a')),
    box(0, 0, high + h * 0.005, w * 0.5, d * 0.5, h * 0.01, '#34373c'),
  ]
}

// Worn on the belt: a transmitter for a headset or a guitar, or a receiver for in-ear monitors.
// Makers give the size without the antenna, so it is only drawn when the height has room for it.
function bodypack(w, d, h) {
  const antenna = h > w * 1.9
  const body = h * (antenna ? 0.62 : 0.95)
  const r = Math.min(w * 0.07, d * 0.18)
  return [
    box(0, d * 0.08, body / 2, w, d * 0.78, body, '#2b2d31'),
    box(0, d * 0.475, body * 0.68, w * 0.62, d * 0.03, body * 0.3, TOUCH, 'screen'),
    box(0, d * 0.475, body * 0.24, w * 0.8, d * 0.02, body * 0.03, '#6a6e74'),
    ...(antenna ? [bar([-w * 0.3, d * 0.08, body], [-w * 0.3, d * 0.08, h], r, DARK, 'plain', r * 0.7)] : [bar([-w * 0.3, d * 0.08, body], [-w * 0.3, d * 0.08, h], r * 1.3, DARK)]),
    bar([w * 0.05, d * 0.08, body], [w * 0.05, d * 0.08, body + h * 0.05], r * 1.5, METAL, 'metal'),
    ball(w * 0.32, d * 0.08, body, r * 1.6, r * 1.6, h * 0.03, '#58b36b', 'screen'),
    box(0, -d * 0.45, body * 0.55, w * 0.4, d * 0.1, body * 0.6, METAL, 'metal'), // belt clip
    box(0, -d * 0.35, body * 0.82, w * 0.4, d * 0.1, body * 0.06, METAL, 'metal'),
  ]
}

// All black: three legs, a tube to push up, and the pin that a speaker is put on.
function speakerStand(w, d, h) {
  const r = Math.min(w, d) * 0.018
  const [hub, collar, slide] = [h * 0.3, h * 0.1, h * 0.52]
  const reach = [w / 2 - r * 1.5, d / 2 - r * 1.5]
  const feet = [90, 210, 330].map(angle => (angle * Math.PI) / 180).map(angle => [Math.cos(angle) * reach[0], Math.sin(angle) * reach[1]])
  return [
    ...feet.flatMap(([x, y]) => [
      bar([0, 0, hub], [x, y, r * 1.5], r, CABINET),
      bar([0, 0, collar], [x * 0.5, y * 0.5, (hub + r * 1.5) / 2], r * 0.7, CABINET),
      ball(x, y, r * 1.5, r * 3, r * 3, r * 3, DARK),
    ]),
    bar([0, 0, collar * 0.8], [0, 0, slide], r * 1.5, CABINET),
    bar([0, 0, slide * 0.94], [0, 0, slide], r * 2.4, DARK),
    bar([0, 0, slide], [0, 0, h * 0.93], r * 1.15, CABINET),
    bar([0, 0, h * 0.92], [0, 0, h * 0.94], r * 2.6, DARK),
    bar([0, 0, h * 0.94], [0, 0, h], r * 1.1, CABINET),
  ]
}

// Yamaha DXR10 and DXR12: a black box that is narrower at the back, with steel over its whole front
// and a handle on top.
function yamahaDxr(w, d, h) {
  const skin = d * 0.04
  const front = d / 2 - skin
  const foot = h * 0.015
  const top = h * 0.985
  return [
    plate(2, [[-w / 2, front], [-w / 2, d * 0.16], [-w * 0.3, -d / 2], [w * 0.3, -d / 2], [w / 2, d * 0.16], [w / 2, front]], foot, top, '#1f2124'),
    box(0, d / 2 - skin * 0.55, h / 2, w * 0.94, skin * 0.9, h * 0.94, '#3c3f44', 'grille'),
    box(0, d / 2 - skin * 0.4, h * 0.08, w * 0.2, skin * 0.8, h * 0.022, '#d5d9de', 'metal'),
    ...[-1, 1].map(side => box(side * w * 0.36, d * 0.3, foot / 2, w * 0.1, d * 0.1, foot, DARK)),
    box(0, -d * 0.38, foot / 2, w * 0.3, d * 0.08, foot, DARK),
    box(0, -d * 0.02, top + h * 0.0025, w * 0.5, d * 0.24, h * 0.005, DARK), // the hollow under the handle
    box(0, -d * 0.02, top + h * 0.0075, w * 0.42, d * 0.09, h * 0.015, '#4a4d52'),
    box(0, -d * 0.495, h * 0.5, w * 0.4, d * 0.01, h * 0.6, '#4a4d52', 'metal'), // the panel with the sockets
  ]
}

// Electro-Voice ZxA1: a small plastic box with rounded steel over the whole front and a grip on top.
function evZxa1(w, d, h) {
  const front = d * 0.4
  const bow = Array.from({ length: 9 }, (_, i) => (i / 8 - 0.5) * 2).map(t => [t * w * 0.46, d * 0.49 - t * t * (d * 0.49 - front)])
  return [
    plate(2, [[-w / 2, front], [-w / 2, d * 0.1], [-w * 0.28, -d / 2], [w * 0.28, -d / 2], [w / 2, d * 0.1], [w / 2, front]], 0, h * 0.985, '#1f2124'),
    plate(2, [[-w * 0.46, front - d * 0.02], ...bow, [w * 0.46, front - d * 0.02]], h * 0.05, h * 0.95, '#3c3f44', 'grille'),
    box(0, d * 0.49, h * 0.12, w * 0.12, d * 0.02, h * 0.03, '#d5d9de', 'metal'),
    box(0, -d * 0.1, h * 0.9875, w * 0.46, d * 0.26, h * 0.005, DARK),
    box(0, -d * 0.1, h * 0.9925, w * 0.4, d * 0.1, h * 0.015, '#4a4d52'),
    box(0, -d * 0.495, h * 0.45, w * 0.36, d * 0.01, h * 0.5, '#4a4d52', 'metal'),
  ]
}

// Allen & Heath's stage boxes: rows of XLR sockets, the inputs first and the outputs last. `rack` gives
// them ears, and the others have rubber ends and a handle.
function xlrBox(w, d, h, { columns, inputs, outputs, rack }) {
  const skin = Math.min(d * 0.03, 1)
  const wide = rack ? w * 0.9 : w * 0.88
  const low = rack ? 0 : h * 0.06
  const tall = rack ? h : h * 0.8
  const rows = Math.ceil((inputs + outputs) / columns)
  const [stepX, stepZ] = [(wide * 0.86) / columns, (tall * 0.94) / rows]
  const r = Math.min(stepX, stepZ) * 0.4
  const face = d / 2 - 2 * skin
  return [
    box(0, -skin, low + tall / 2, wide, d - 2 * skin, tall, '#2b2d31', 'metal'),
    ...(rack
      ? [box(0, face, h / 2, w, skin, h, '#22252a'), ...[-1, 1].flatMap(side => [0.2, 0.8].map(z => bar([side * w * 0.48, face, z * h], [side * w * 0.48, d / 2 - skin * 0.8, z * h], Math.min(w * 0.008, h * 0.1), METAL, 'metal')))]
      : [
          ...[-1, 1].map(side => box(side * (w - w * 0.06) / 2, 0, h * 0.46, w * 0.06, d, h * 0.92, '#4a4d52')),
          ...[-1, 1].map(side => box(side * w * 0.2, 0, h * 0.91, w * 0.03, d * 0.12, h * 0.12, DARK)),
          box(0, 0, h * 0.975, w * 0.43, d * 0.14, h * 0.05, DARK),
        ]),
    ...Array.from({ length: inputs + outputs }, (_, i) => {
      const x = -wide * 0.35 + stepX * ((i % columns) + 0.5) - wide * 0.08
      const z = low + tall * 0.97 - stepZ * (Math.floor(i / columns) + 0.5)
      return [
        bar([x, face, z], [x, d / 2 - skin * 0.4, z], r, i < inputs ? '#8b9097' : METAL, 'metal'),
        bar([x, face + skin, z], [x, d / 2, z], r * 0.7, i < inputs ? DARK : '#3f6fb0'),
      ]
    }).flat(),
    box(wide * 0.46, d / 2 - skin * 0.8, low + tall * 0.5, wide * 0.04, skin * 0.6, tall * 0.3, '#17181b'), // the network sockets
    box(wide * 0.46, d / 2 - skin * 0.8, low + tall * 0.8, wide * 0.02, skin * 0.6, tall * 0.08, '#58b36b', 'screen'),
  ]
}

// Yamaha DXS12 and DXS15: a deep black box with steel over the front, a handle on each side and a
// socket for a pole on top.
function yamahaDxs(w, d, h) {
  const skin = d * 0.025
  const foot = h * 0.03
  const top = h * 0.985
  const side = w * 0.02
  const r = Math.min(w, d) * 0.05
  return [
    box(0, -skin / 2, (foot + top) / 2, w - 2 * side, d - skin, top - foot, '#1f2124'),
    box(0, d / 2 - skin * 0.55, (foot + top) / 2, w * 0.92, skin * 0.9, (top - foot) * 0.95, '#3c3f44', 'grille'),
    box(0, d / 2 - skin * 0.4, h * 0.1, w * 0.18, skin * 0.8, h * 0.022, '#d5d9de', 'metal'),
    ...[-1, 1].flatMap(sx => [
      ...[-1, 1].map(sy => box(sx * w * 0.38, sy * d * 0.36, foot / 2, w * 0.1, d * 0.08, foot, DARK)),
      box(sx * (w / 2 - side * 0.75), 0, h * 0.62, side / 2, d * 0.26, h * 0.16, DARK),
      box(sx * (w / 2 - side * 0.5), 0, h * 0.67, side, d * 0.2, h * 0.035, '#4a4d52'),
    ]),
    bar([0, 0, top], [0, 0, h], r, METAL, 'metal'),
    bar([0, 0, top], [0, 0, h], r * 0.7, DARK),
    box(0, -d * 0.495, h * 0.5, w * 0.5, d * 0.01, h * 0.5, '#4a4d52', 'metal'),
  ]
}

// The faders of a digital mixer, laid out with `lay` (see slope), each with a key and its little display.
function faderBank(lay, thin, from, to, count) {
  const step = (to - from) / count
  return Array.from({ length: count }, (_, i) => {
    const x = from + step * (i + 0.5)
    const at = 0.22 + 0.22 * (((i * 5) % 7) / 7)
    return [
      lay(x, step * 0.12, 0.12, 0.62, thin * 1.6, thin, '#050506'),
      lay(x, step * 0.55, at, at + 0.09, 0, thin * 2.4, '#4a4d52'),
      lay(x, step * 0.6, 0.67, 0.73, thin, thin * 1.6, i % 4 ? '#6a6e74' : '#c0564a'),
      lay(x, step * 0.8, 0.84, 0.94, thin * 1.4, thin, ['#58b36b', '#4f86d9', '#d9822b'][Math.floor(i / 4) % 3], 'screen'),
    ]
  }).flat()
}

// The knobs above the faders: `rows` of them between two sides, at a share of the slope.
const knobField = (lay, thin, from, to, count, rows, size) => rows.flatMap((at, row) => Array.from({ length: count }, (_, i) => (
  lay(from + ((to - from) * (i + 0.5)) / count, size[0], at, at + size[1], 0, thin * 2.4, (i + row) % 3 ? '#6a6e74' : '#c3c8ce', 'metal'))))

// A desk in two slopes: a low one with the faders and a steeper one behind it.
function digitalDesk(w, d, h, front, fold, back) {
  const thin = Math.min(d * 0.014, h * 0.02)
  const lower = ([y, z]) => [y, z - thin * 3]
  const [low, high] = [slope(front, fold), slope(fold, back)]
  const parts = [
    wedge(0, w * 0.97, [[fold[0], 0], [d / 2, 0], lower(front), lower(fold)], CABINET),
    wedge(0, w * 0.97, [[-d / 2, 0], [fold[0], 0], lower(fold), lower(back)], CABINET),
    ...[-1, 1].flatMap(side => [
      wedge(side * w * 0.485, w * 0.03, [[fold[0], 0], [d / 2, 0], front, fold], '#4a4d52'),
      wedge(side * w * 0.485, w * 0.03, [[-d / 2, 0], [fold[0], 0], fold, back], '#4a4d52'),
    ]),
    low(0, w * 0.94, 0.01, 0.99, thin * 2.2, thin, '#26282c'),
    high(0, w * 0.94, 0.01, 0.99, thin * 2.2, thin, '#26282c'),
  ]
  return { parts, low, high, thin }
}

// Allen & Heath GLD-80: twelve faders on the left and eight on the right with keys between them, the
// knobs of the chosen channel above on the left and a big touch screen on the right.
function allenHeathGld80(w, d, h) {
  const { parts, low, high, thin } = digitalDesk(w, d, h, [d / 2, h * 0.3], [-d * 0.05, h * 0.62], [-d * 0.45, h])
  return [
    ...parts,
    ...faderBank(low, thin, -w * 0.46, w * 0.04, 12),
    ...faderBank(low, thin, w * 0.13, w * 0.42, 8),
    ...[0.1, 0.24, 0.38, 0.52, 0.66, 0.8].flatMap((at, i) => [0.065, 0.105].map(x => low(x * w, w * 0.028, at, at + 0.08, thin, thin * 1.6, i < 2 ? TOUCH : '#6a6e74'))),
    ...[0.1, 0.24, 0.38, 0.52, 0.66, 0.8].map(at => low(w * 0.447, w * 0.03, at, at + 0.08, thin, thin * 1.6, '#6a6e74')),
    ...knobField(high, thin, -w * 0.45, w * 0.03, 9, [0.18, 0.44, 0.7], [w * 0.024, 0.12]),
    high(w * 0.24, w * 0.34, 0.06, 0.94, thin, thin * 1.4, DARK),
    high(w * 0.24, w * 0.3, 0.12, 0.88, thin * 0.6, thin, '#31506e', 'screen'),
    ...[-0.1, 0, 0.1].map((x, i) => high(w * (0.24 + x), w * 0.08, 0.2, 0.42, thin * 0.4, thin, ['#58b36b', '#d9822b', '#8a63c9'][i], 'screen')),
  ]
}

// Allen & Heath Qu-16: sixteen faders and the main one, and above them the knobs of the chosen channel
// and a small touch screen on the right.
function allenHeathQu16(w, d, h) {
  const { parts, low, high, thin } = digitalDesk(w, d, h, [d / 2, h * 0.24], [-d * 0.02, h * 0.5], [-d * 0.45, h])
  return [
    ...parts,
    ...faderBank(low, thin, -w * 0.46, w * 0.38, 16),
    ...faderBank(low, thin, w * 0.4, w * 0.46, 1),
    ...knobField(high, thin, -w * 0.45, w * 0.08, 7, [0.1, 0.29, 0.48], [w * 0.034, 0.09]),
    ...[-0.4, -0.3, -0.2, -0.1, 0].map(x => high(x * w, w * 0.06, 0.7, 0.76, thin, thin * 1.6, '#6a6e74')),
    high(w * 0.28, w * 0.33, 0.3, 0.92, thin, thin * 1.4, DARK),
    high(w * 0.28, w * 0.28, 0.38, 0.86, thin * 0.6, thin, '#31506e', 'screen'),
    ...[-0.09, 0, 0.09].map((x, i) => high(w * (0.28 + x), w * 0.07, 0.44, 0.58, thin * 0.4, thin, ['#58b36b', '#d9822b', '#8a63c9'][i], 'screen')),
    ...[0.18, 0.25, 0.32, 0.39].map(x => high(x * w, w * 0.05, 0.12, 0.2, thin, thin * 1.6, TOUCH)),
  ]
}

// Allen & Heath CQ-18T: a small box with the sockets on top, a touch screen in the middle with knobs
// beside it, and a raised wing on each side.
function allenHeathCq18t(w, d, h) {
  const deck = h * 0.74
  const wing = w * 0.03
  const r = Math.min(w * 0.034, d * 0.05)
  const socket = (x, y, size, middle) => [
    bar([x * w, y * d, deck], [x * w, y * d, deck + h * 0.05], r * size, METAL, 'metal'),
    bar([x * w, y * d, deck + h * 0.045], [x * w, y * d, deck + h * 0.06], r * size * 0.76, middle),
  ]
  const knob = (x, y, size) => [
    bar([x * w, y * d, deck], [x * w, y * d, deck + h * 0.05], r * size * 1.25, '#58b36b', 'screen'),
    bar([x * w, y * d, deck], [x * w, y * d, deck + h * 0.2], r * size, '#4a4d52', undefined, r * size * 0.85),
  ]
  const columns = [-0.41, -0.315, -0.22, -0.125, -0.03, 0.065, 0.16, 0.255]
  return [
    box(0, 0, (deck + h * 0.04) / 2, w - 2 * wing, d * 0.98, deck - h * 0.04, CABINET, 'metal'),
    ...[-1, 1].map(side => wedge(side * (w - wing) / 2, wing, [[-d / 2, 0], [d / 2, 0], [d / 2, h * 0.86], [-d / 2, h]], '#4a4d52')),
    ...columns.flatMap(x => [...socket(x, -0.4, 1, DARK), ...socket(x, -0.24, 1, '#3a3d42')]),
    ...[0.36, 0.435].flatMap(x => [...socket(x, -0.4, 0.9, '#d5d9de'), ...[-0.27, -0.19, -0.11].flatMap(y => socket(x, y, 0.5, DARK))]),
    box(0, d * 0.16, deck + h * 0.015, w * 0.56, d * 0.5, h * 0.03, DARK),
    box(0, d * 0.16, deck + h * 0.03, w * 0.5, d * 0.42, h * 0.03, '#31506e', 'screen'),
    ...[-0.16, -0.055, 0.055, 0.16].map((x, i) => box(x * w, d * 0.13, deck + h * 0.045, w * 0.07, d * 0.26, h * 0.02, ['#58b36b', '#d9822b', '#8a63c9', '#4f86d9'][i], 'screen')),
    ...[-0.2, -0.1, 0, 0.1, 0.2].map(x => box(x * w, d * 0.445, deck + h * 0.02, w * 0.08, d * 0.04, h * 0.04, '#6a6e74')),
    ...[-0.02, 0.16, 0.34].flatMap(y => knob(-0.375, y, 0.8)),
    ...knob(0.375, 0.02, 1.2),
    ...[0.18, 0.28, 0.38].map(y => box(w * 0.375, y * d, deck + h * 0.02, w * 0.08, d * 0.06, h * 0.04, '#6a6e74')),
  ]
}

export const sound = {
  speaker, subwoofer, line_array: lineArray, stage_monitor: stageMonitor, mixer, dj_controller: djController,
  stage_box: stageBox, microphone, mic_stand: (w, d, h) => boomMicStand(w, d, h, false), wireless_receiver: wirelessReceiver, audio_interface: audioInterface,
  headphones, two_way_radio: twoWayRadio,
  column_speaker: columnSpeaker, di_box: diBox, condenser_mic: condenserMic, headset_mic: headsetMic, boundary_mic: boundaryMic,
  mic_stand_straight: (w, d, h) => straightMicStand(w, d, h, false),
  mic_stand_tripod: (w, d, h) => straightMicStand(w, d, h, true),
  mic_stand_tripod_boom: (w, d, h) => boomMicStand(w, d, h, true),
  radial_j48: radialJ48, behringer_di100: behringerDi100, bodypack, speaker_stand: speakerStand,
  yamaha_dxr10: yamahaDxr, yamaha_dxr12: yamahaDxr, yamaha_dxs12: yamahaDxs, yamaha_dxs15: yamahaDxs,
  ev_zxa1: evZxa1, radial_prod2: radialProd2, speaker_pole: speakerPole,
  allen_heath_ar2412: (w, d, h) => xlrBox(w, d, h, { columns: 12, inputs: 24, outputs: 12, rack: true }),
  allen_heath_ar84: (w, d, h) => xlrBox(w, d, h, { columns: 12, inputs: 8, outputs: 4, rack: true }),
  allen_heath_ab168: (w, d, h) => xlrBox(w, d, h, { columns: 8, inputs: 16, outputs: 8, rack: false }),
  shure_slxd_bodypack: bodypack, ...microphones,
  allen_heath_gld80: allenHeathGld80, allen_heath_cq18t: allenHeathCq18t, allen_heath_qu16: allenHeathQu16,
}
