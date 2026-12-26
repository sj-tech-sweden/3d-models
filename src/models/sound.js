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
    ...Array.from({ length: drivers }, (_, i) => bar([0, cd / 2 - skin, low + (tall * (i + 0.5)) / drivers], [0, cd / 2 - skin * 0.5, low + (tall * (i + 0.5)) / drivers], r, '#34373c', 'plain', r * 0.9)),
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
    ...[-1, 1].map(end => box(0, end * d * 0.47, h * 0.96, w * 0.96, d * 0.06, h * 0.08, DARK)),
    ...[-1, 1].map(end => box(0, end * d * 0.47, h * 0.04, w * 0.96, d * 0.06, h * 0.08, DARK)),
    ...[-1, 1].map(side => box(side * w * 0.485, 0, z, w * 0.03, d, h, DARK)),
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

export const sound = {
  speaker, subwoofer, line_array: lineArray, stage_monitor: stageMonitor, mixer, dj_controller: djController,
  stage_box: stageBox, microphone, mic_stand: micStand, wireless_receiver: wirelessReceiver, audio_interface: audioInterface,
  headphones, two_way_radio: twoWayRadio,
  column_speaker: columnSpeaker, di_box: diBox, condenser_mic: condenserMic, headset_mic: headsetMic, boundary_mic: boundaryMic,
}
