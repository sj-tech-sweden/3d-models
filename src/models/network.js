import { DARK, TOUCH, clamp, box, flatRound } from '../parts.js'

// Two rows of network ports in a rack panel.
function networkSwitch(w, d, h) {
  const face = clamp(d / 40, 0.2, 1)
  const front = d / 2 - face
  const out = [
    box(0, -face, h / 2, w * 0.91, d - 2 * face, h * 0.96, '#3a3d42', 'metal'),
    box(0, front - face * 0.5, h / 2, w, face, h, '#26282c'),
    box(-w * 0.4, front + face * 0.1, h * 0.5, w * 0.05, face * 0.4, h * 0.4, TOUCH, 'screen'),
  ]
  const ports = clamp(Math.round((w * 0.74) / 1.9), 6, 24)
  const step = (w * 0.74) / ports
  for (let i = 0; i < ports; i += 1) {
    const x = -w * 0.34 + step * (i + 0.5)
    for (const z of [0.28, 0.66]) {
      out.push(box(x, front + face * 0.2, h * z, step * 0.8, face * 0.6, h * 0.28, '#8b9097', 'metal'), box(x, front + face * 0.5, h * z, step * 0.56, face * 0.3, h * 0.18, DARK))
      if ((i * 3 + (z > 0.5 ? 1 : 0)) % 4) out.push(box(x, front + face * 0.4, h * (z + 0.17), step * 0.3, face * 0.4, h * 0.04, '#58b36b', 'screen'))
    }
  }
  return out
}

function accessPoint(w, d, h) {
  const { disc } = flatRound(w, d, h)
  return [
    disc(0, 0.25, 0.8, '#8b9097'),
    disc(0.25, 0.7, 1, '#e9edf2'),
    disc(0.7, 0.92, 1, '#e9edf2', undefined, 0.86),
    disc(0.92, 0.96, 0.5, TOUCH, 'screen'),
    disc(0.96, 1, 0.42, '#e9edf2'),
  ]
}

export const network = { network_switch: networkSwitch, access_point: accessPoint }
