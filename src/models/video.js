import { METAL, DARK, CABINET, LENS, TOUCH, clamp, box, ball, bar, wedge, slope } from '../parts.js'

function screen(w, d, h) {
  const thick = Math.min(d, w * 0.08)
  const stand = d > thick * 1.8 ? h * 0.12 : 0
  const panel = h - stand
  const out = [
    box(0, 0, stand + panel / 2, w, thick * 0.96, panel, DARK),
    box(0, thick * 0.47, stand + panel / 2, w * 0.96, thick * 0.06, panel * 0.93, '#31506e', 'screen'),
  ]
  if (stand) out.push(box(0, 0, h * 0.01, w * 0.45, d, h * 0.02, DARK), box(0, 0, stand / 2, w * 0.08, thick * 0.5, stand, DARK))
  return out
}

function projector(w, d, h) {
  const foot = h * 0.06
  const body = h * 0.9
  const r = Math.min(w * 0.16, body * 0.38)
  const x = w * 0.16
  const z = foot + body * 0.5
  return [
    box(0, -d * 0.05, foot + body / 2, w, d * 0.9, body, '#d5d9de'),
    ...[-1, 1].flatMap(sx => [-1, 1].map(sy => box(sx * w * 0.4, sy * d * 0.36, foot / 2, w * 0.06, d * 0.06, foot, DARK))),
    bar([x, d * 0.38, z], [x, d * 0.46, z], r * 1.15, '#3a3d42'),
    bar([x, d * 0.46, z], [x, d * 0.49, z], r, DARK),
    bar([x, d * 0.49, z], [x, d * 0.5, z], r * 0.8, LENS, 'screen'),
    ...[0.28, 0.42, 0.56, 0.7].map(at => box(-w * 0.25, d * 0.402, foot + body * at, w * 0.36, d * 0.01, body * 0.06, '#6a6e74')),
    box(-w * 0.2, -d * 0.25, foot + body + h * 0.01, w * 0.3, d * 0.16, h * 0.02, '#3a3d42'),
  ]
}

// A sloping panel with rows of lit keys and a T-bar.
function videoSwitcher(w, d, h) {
  const face = [[d * 0.5, h * 0.3], [-d * 0.44, h * 0.7]]
  const lay = slope(...face)
  const thin = Math.min(d, h) * 0.03
  const lower = ([y, z]) => [y, z - thin * 2]
  const out = [
    wedge(0, w * 0.96, [[-d * 0.5, 0], [d * 0.5, 0], lower(face[0]), lower(face[1])], CABINET),
    lay(0, w * 0.96, 0.03, 0.96, thin * 1.5, thin, '#34373c'),
    ...[-1, 1].map(side => wedge(side * w * 0.49, w * 0.02, [[-d * 0.5, 0], [d * 0.5, 0], ...face], '#4a4d52')),
    lay(-w * 0.14, w * 0.6, 0.8, 0.94, thin, thin, '#31506e', 'screen'),
    lay(w * 0.36, w * 0.03, 0.16, 0.74, thin, thin, DARK),
    bar([w * 0.36, 0, h * 0.44], [w * 0.36, 0, h * 0.94], Math.min(w * 0.01, h * 0.05), METAL, 'metal'),
    bar([w * 0.29, 0, h * 0.95], [w * 0.43, 0, h * 0.95], Math.min(d, h) * 0.05, DARK),
  ]
  const keys = clamp(Math.round((w * 0.66) / 3), 6, 16)
  const step = (w * 0.66) / keys
  for (const [from, lit, color] of [[0.1, 1, '#58b36b'], [0.32, 3, '#e0564a'], [0.54, 5, TOUCH]]) {
    for (let i = 0; i < keys; i += 1) out.push(lay(-w * 0.44 + step * (i + 0.5), step * 0.76, from, from + 0.16, thin * 0.2, thin * 1.4, i === lit ? color : '#8b9097', i === lit ? 'screen' : 'plain'))
  }
  return out
}

// A small metal box with sockets: a video converter, a DI box or an adapter.
function converter(w, d, h) {
  const r = Math.min(w * 0.14, h * 0.28)
  const z = h * 0.52
  const socket = (x, side) => [
    bar([x * w, side * d * 0.4, z], [x * w, side * d * 0.485, z], r, METAL, 'metal'),
    bar([x * w, side * d * 0.48, z], [x * w, side * d * 0.5, z], r * 0.6, DARK),
  ]
  return [
    box(0, 0, h * 0.5, w * 0.94, d * 0.8, h * 0.94, '#3f6fb0', 'metal'),
    ...[-1, 1].map(side => box(side * w * 0.47, 0, h * 0.5, w * 0.06, d * 0.88, h, DARK)),
    ...socket(-0.24, 1), ...socket(0.1, 1), ...socket(-0.2, -1), ...socket(0.2, -1),
    box(w * 0.32, d * 0.405, z, w * 0.06, d * 0.02, h * 0.12, '#58b36b', 'screen'),
    box(0, 0, h * 0.975, w * 0.6, d * 0.4, h * 0.02, '#d5d9de'),
  ]
}

function camera(w, d, h) {
  const z = h * 0.42
  const r = Math.min(w * 0.36, h * 0.24)
  const tube = (from, to, size, color, finish, end = size) => bar([0, from * d, z], [0, to * d, z], size * r, color, finish, end * r)
  return [
    box(0, -d * 0.12, h * 0.4, w * 0.62, d * 0.46, h * 0.52, CABINET),
    box(0, -d * 0.4, h * 0.4, w * 0.5, d * 0.14, h * 0.4, '#4a4d52'), // battery
    box(0, -d * 0.05, h * 0.09, w * 0.5, d * 0.4, h * 0.1, DARK), // shoulder rest
    tube(0.1, 0.32, 0.8, '#34373c'),
    tube(0.15, 0.19, 0.9, METAL, 'metal'),
    tube(0.25, 0.29, 0.9, '#6a6e74'),
    tube(0.32, 0.46, 0.85, DARK, 'plain', 1),
    tube(0.46, 0.465, 0.8, LENS, 'screen'),
    ...[-0.24, 0.04].map(at => box(0, at * d, h * 0.76, w * 0.1, d * 0.05, h * 0.22, DARK)),
    box(0, -d * 0.08, h * 0.88, w * 0.14, d * 0.46, h * 0.08, DARK), // handle
    bar([0, d * 0.16, h * 0.96], [0, d * 0.34, h * 0.96], Math.min(w * 0.06, h * 0.04), '#6a6e74', 'grille'), // microphone
    box(0, d * 0.13, h * 0.94, w * 0.08, d * 0.06, h * 0.06, DARK),
    box(-w * 0.38, d * 0.02, h * 0.66, w * 0.24, d * 0.14, h * 0.16, DARK), // viewfinder
    box(-w * 0.38, -d * 0.055, h * 0.66, w * 0.2, d * 0.01, h * 0.12, TOUCH, 'screen'),
    box(w * 0.312, -d * 0.12, h * 0.44, w * 0.01, d * 0.2, h * 0.2, TOUCH, 'screen'),
  ]
}

// A camera that turns by remote control: a head in a fork on a round foot.
function ptzCamera(w, d, h) {
  const r = Math.min(w, d) / 2
  const z = h * 0.64
  const head = Math.min(h * 0.72, w * 0.72, d * 0.86) / 2
  const inner = Math.min(w * 0.36, head * 1.05)
  const tube = (from, to, size, color, finish, end = size) => bar([0, from * head, z], [0, to * head, z], size * head, color, finish, end * head)
  return [
    bar([0, 0, 0], [0, 0, h * 0.16], r * 0.94, '#34373c', 'plain', r * 0.88),
    bar([0, 0, h * 0.16], [0, 0, h * 0.22], r * 0.8, DARK),
    box(0, 0, h * 0.25, w * 0.94, r * 0.9, h * 0.06, '#3a3d42'),
    ...[-1, 1].flatMap(side => [
      box(side * w * 0.43, 0, h * 0.45, w * 0.1, r * 0.8, h * 0.42, '#3a3d42'),
      bar([side * w * 0.36, 0, z], [side * w * 0.48, 0, z], Math.min(r * 0.4, h * 0.2), '#3a3d42'),
    ]),
    ball(0, 0, z, inner * 2, head * 2, head * 2, '#34373c'),
    tube(0.5, 0.94, 0.62, CABINET),
    tube(0.94, 1.02, 0.6, METAL, 'metal'),
    tube(1.02, 1.05, 0.5, LENS, 'screen'),
    box(0, r * 0.91, h * 0.08, w * 0.06, r * 0.06, h * 0.03, '#e0564a', 'screen'),
  ]
}

// One cabinet of an LED wall: square modules with a picture on them, and a frame behind.
function ledPanel(w, d, h) {
  const skin = clamp(d * 0.25, 0.2, 2)
  const edge = Math.min(w, h) * 0.06
  const out = [
    box(0, d / 2 - skin, h / 2, w, skin, h, DARK),
    ...[-1, 1].map(side => box(side * (w - edge) / 2, -skin, h / 2, edge, d - 2 * skin, h, '#3a3d42', 'metal')),
    ...[edge / 2, h - edge / 2].map(z => box(0, -skin, z, w, d - 2 * skin, edge, '#3a3d42', 'metal')),
    box(0, -skin / 2, h / 2, w * 0.4, d - 3 * skin, h * 0.4, '#4a4d52'),
    box(0, -d / 2 + skin * 0.6, h / 2, w * 0.12, skin * 0.4, h * 0.2, METAL, 'metal'),
  ]
  const across = clamp(Math.round((w / Math.min(w, h)) * 2), 2, 6)
  const rows = clamp(Math.round((h / Math.min(w, h)) * 2), 2, 6)
  const colors = ['#2f5f9e', '#3f7fc0', '#5a5fb8', '#7f56b0', '#b0559a', '#d0637a']
  for (let i = 0; i < across; i += 1) {
    for (let j = 0; j < rows; j += 1) {
      out.push(box(-w / 2 + (w * (i + 0.5)) / across, d / 2 - skin * 0.3, (h * (j + 0.5)) / rows, (w / across) * 0.98, skin * 0.4, (h / rows) * 0.98, colors[(i + j) % colors.length], 'screen'))
    }
  }
  return out
}

// Drawn open when its height leaves room for the screen, and closed when it is flat.
function laptop(w, d, h) {
  if (h < d * 0.3) {
    return [
      box(0, 0, h * 0.24, w, d, h * 0.48, '#8b9097', 'metal'),
      box(0, 0, h * 0.5, w * 0.99, d * 0.98, h * 0.05, DARK),
      box(0, 0, h * 0.76, w, d, h * 0.48, '#a4a9af', 'metal'),
      box(0, 0, h * 0.99, w * 0.12, d * 0.12, h * 0.02, '#e3e7eb'),
    ]
  }
  const thick = Math.min(h * 0.07, d * 0.07)
  const lid = slope([-d * 0.36, thick], [-d * 0.5 + thick, h])
  const out = [
    box(0, 0, thick * 0.45, w, d, thick * 0.9, '#a4a9af', 'metal'),
    box(0, d * 0.3, thick * 0.92, w * 0.32, d * 0.24, thick * 0.1, '#8b9097'),
    wedge(0, w, [[-d * 0.5, thick * 0.9], [-d * 0.36 - thick * 0.4, thick * 0.9], [-d * 0.5 + thick * 0.6, h], [-d * 0.5, h]], '#8b9097', 'metal'),
    lid(0, w * 0.94, 0.06, 0.95, thick * 0.3, thick * 0.3, '#31506e', 'screen'),
  ]
  for (let row = 0; row < 4; row += 1) for (let i = 0; i < 10; i += 1) out.push(box(w * (-0.405 + i * 0.09), d * (-0.24 + row * 0.11), thick * 0.95, w * 0.075, d * 0.085, thick * 0.1, DARK))
  return out
}

export const video = { screen, led_panel: ledPanel, projector, camera, ptz_camera: ptzCamera, video_switcher: videoSwitcher, converter, laptop }
