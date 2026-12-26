import { METAL, DARK, CABINET, TOUCH, clamp, box, ball, bar, wedge, slope, lengthwise, arc } from '../parts.js'
import { rackUnit } from './cases.js'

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

// A half rack receiver with its two antennas up.
function wirelessReceiver(w, d, h) {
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

function keyboard(w, d, h) {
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
    bar([x * w, y * d, z0 * h], [x * w, y * d, z1 * h], r * size, '#a33a33'),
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
    across(-0.02, 0.4, 0.95, '#a33a33'),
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

function micStand(w, d, h) {
  const r = Math.min(w, d) / 2
  const pole = clamp(r * 0.08, 0.2, 1.3)
  const clutch = h * 0.8
  return [
    bar([0, 0, 0], [0, 0, h * 0.02], r, DARK, 'plain', r * 0.92),
    bar([0, 0, h * 0.02], [0, 0, clutch], pole, METAL, 'metal'),
    bar([0, 0, h * 0.45], [0, 0, h * 0.5], pole * 1.8, DARK),
    ball(0, 0, clutch, pole * 4, pole * 4, pole * 4, DARK),
    bar([0, -d / 2 + pole * 2, h * 0.7], [0, d / 2 - pole * 2, h - pole * 2], pole * 0.75, DARK),
  ]
}

export const sound = {
  speaker, subwoofer, line_array: lineArray, stage_monitor: stageMonitor, mixer, dj_controller: djController,
  stage_box: stageBox, microphone, mic_stand: micStand, wireless_receiver: wirelessReceiver, audio_interface: audioInterface,
  headphones, two_way_radio: twoWayRadio, keyboard, guitar_amp: guitarAmp, drum_kit: drumKit,
}
