// Microphones and wireless systems of certain makes. The general ones are in sound.js.
import { METAL, DARK, TOUCH, box, bar, lengthwise, plate, standOrLie } from '../parts.js'

// A vocal microphone from the cable end to the grille. `flat` is how much of the grille's top is cut off.
function vocalMic(w, d, h, { body, grille, ring, flat = 0, tail = 0.45, shoulder = 0.76 }) {
  const { length, r, part, round } = lengthwise(w, d, h)
  const head = Math.min(2 * r, length * 0.42) / length
  const at = share => 1 - head * share
  return [
    part(0, 0.04, tail * 0.9, tail * 0.9, METAL, 'metal'),
    part(0.04, at(0.78), tail, shoulder, body),
    part(at(0.78), at(0.66), shoulder, 0.9, body),
    part(at(0.62), at(0.46), 1, 1, ring, 'metal'),
    ...(flat
      ? [part(at(0.46), at(flat), 0.97, 0.9, grille, 'grille'), part(at(flat), 1, 0.9, 0.6, grille, 'grille')]
      : [round(at(1), 1, grille, 'grille')]),
  ]
}

const shureSm58 = (w, d, h) => vocalMic(w, d, h, { body: '#3b3e44', grille: '#b4b9bf', ring: '#a4a9af' })
const sennheiserE945 = (w, d, h) => vocalMic(w, d, h, { body: '#26282c', grille: '#7d838b', ring: '#4a4d52', flat: 0.22, tail: 0.55, shoulder: 0.72 })

// With a transmitter in the handle, which is thicker and has a display.
function wirelessMic(w, d, h, { body, grille, ring, flat = 0, end }) {
  const { length, r, part, round } = lengthwise(w, d, h)
  const head = Math.min(2 * r, length * 0.42) / length
  const at = share => 1 - head * share
  const neck = at(0.72)
  return [
    part(0, 0.12, 0.6, 0.68, end),
    part(0.12, neck * 0.52, 0.7, 0.72, body),
    part(neck * 0.52, neck * 0.55, 0.74, 0.74, METAL, 'metal'),
    part(neck * 0.55, neck * 0.7, 0.73, 0.74, '#31506e', 'screen'),
    part(neck * 0.7, neck, 0.74, 0.86, body),
    part(at(0.66), at(0.5), 1, 1, ring, 'metal'),
    ...(flat
      ? [part(at(0.5), at(flat), 0.97, 0.9, grille, 'grille'), part(at(flat), 1, 0.9, 0.6, grille, 'grille')]
      : [round(at(1), 1, grille, 'grille')]),
  ]
}

const xswHandheld = (w, d, h) => wirelessMic(w, d, h, { body: '#26282c', grille: '#7d838b', ring: '#4a4d52', end: DARK })
// With the capsule of a Beta 58A, known by its blue band.
const slxdHandheld = (w, d, h) => wirelessMic(w, d, h, { body: '#34373c', grille: '#b4b9bf', ring: '#2f62b5', flat: 0.24, end: '#4a4d52' })

// Sennheiser e906: flat, so that it can hang in front of a guitar amplifier. The grille is on its side.
function sennheiserE906(w, d, h) {
  return standOrLie(w, d, h, (across, deep, tall) => {
    const r = Math.min(across * 0.2, deep * 0.3)
    const low = tall * 0.42
    return [
      bar([0, 0, 0], [0, 0, tall * 0.12], r, METAL, 'metal'),
      bar([0, 0, tall * 0.12], [0, 0, tall * 0.4], r, '#26282c', undefined, Math.min(across, deep) * 0.46),
      plate(1, [[-0.3, low], [0.3, low], [0.5, low + tall * 0.07], [0.5, tall * 0.9], [0.3, tall], [-0.3, tall], [-0.5, tall * 0.9], [-0.5, low + tall * 0.07]].map(([x, z]) => [x * across, z]), -deep * 0.31, deep * 0.31, '#34373c'),
      box(0, deep * 0.36, (low + tall * 0.9) / 2 + tall * 0.02, across * 0.84, deep * 0.26, (tall * 0.9 - low) * 0.86, '#a4a9af', 'grille'),
      box(0, -deep * 0.36, (low + tall * 0.9) / 2 + tall * 0.02, across * 0.84, deep * 0.26, (tall * 0.9 - low) * 0.86, '#6a6e74', 'grille'),
    ]
  })
}

// A receiver with a display for each channel, and its antennas up when its height leaves room for them.
function receiver(w, d, h, { channels, color, face }) {
  const up = h > d * 0.6
  const body = up ? h * 0.28 : h
  const z = body / 2
  const skin = d * 0.03
  const part = w / channels
  const r = Math.min(w, d) * 0.012
  const small = Math.min(body * 0.18, part * 0.05)
  return [
    box(0, -skin, z, w * 0.98, d - 2 * skin, body, color, 'metal'),
    box(0, d / 2 - 1.5 * skin, z, w, skin, body, face),
    ...Array.from({ length: channels }, (_, i) => -w / 2 + part * (i + 0.5)).flatMap(x => [
      box(x - part * 0.06, d / 2 - skin * 0.8, z, part * 0.36, skin * 0.6, body * 0.56, TOUCH, 'screen'),
      bar([x + part * 0.32, d / 2 - skin, z], [x + part * 0.32, d / 2, z], small * 1.5, '#8b9097', 'metal'),
      box(x + part * 0.2, d / 2 - skin * 0.8, z, small * 1.6, skin * 0.6, small, '#8b9097'),
      box(x - part * 0.36, d / 2 - skin * 0.8, z + body * 0.16, small, skin * 0.6, small, '#58b36b', 'screen'),
      box(x - part * 0.36, d / 2 - skin * 0.8, z - body * 0.16, small, skin * 0.6, small, '#e0564a', 'screen'),
    ]),
    ...(up ? [-1, 1].flatMap(side => [
      bar([side * w * 0.42, -d / 2 + r * 2, z], [side * w * 0.42, -d / 2 + r * 2, body + r * 2], r * 1.6, METAL, 'metal'),
      bar([side * w * 0.42, -d / 2 + r * 2, body], [side * w * 0.47, -d / 2 + r * 2, h - r], r * 1.4, DARK, 'plain', r),
    ]) : []),
  ]
}

const xswReceiver = (w, d, h) => receiver(w, d, h, { channels: 1, color: '#2b2d31', face: '#1f2124' })
const slxdReceiver = (w, d, h) => receiver(w, d, h, { channels: 2, color: '#4a4d52', face: '#26282c' })

export const microphones = {
  sennheiser_xsw: xswReceiver, sennheiser_xsw_handheld: xswHandheld, sennheiser_e945: sennheiserE945, sennheiser_e906: sennheiserE906,
  shure_sm58: shureSm58, shure_slxd_dual: slxdReceiver, shure_slxd_handheld: slxdHandheld,
}
