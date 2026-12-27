import { METAL, DARK, CABINET, LENS, WARM, TOUCH, clamp, box, ball, bar, wedge, slope, yoke, lengthwise } from '../parts.js'
import { lightingStand, tBar } from './rigging.js'
import { tripod } from './stage.js'

// The base and the two arms of a moving light. `middle` is how high its head turns.
function movingBase(w, d, h) {
  const base = h * 0.22
  const arm = w * 0.14
  const head = Math.min(d, (h - base) * 0.72)
  const middle = h - head / 2
  const parts = [
    box(0, 0, base / 2, w * 0.9, d * 0.8, base, CABINET),
    box(0, d * 0.4, base * 0.55, w * 0.4, d * 0.02, base * 0.5, '#3f6fb0', 'screen'),
    box(0, 0, base + h * 0.02, w, d * 0.36, h * 0.04, CABINET),
    ...[-1, 1].map(side => box(side * (w - arm) / 2, 0, (base + middle) / 2 + head * 0.12, arm, d * 0.34, middle - base + head * 0.24, '#34373c')),
  ]
  return { parts, head, middle }
}

function movingHead(w, d, h) {
  const { parts, head, middle } = movingBase(w, d, h)
  return [
    ...parts,
    ball(0, 0, middle, w * 0.7, head * 0.92, head, '#3b3e44'),
    bar([0, head * 0.3, middle], [0, head / 2, middle], Math.min(w * 0.28, head * 0.36), LENS, 'screen'),
  ]
}

// The points of a lamp with many lenses: one in the middle and rings of six and twelve around it.
function lensRings(r) {
  const out = [[0, 0]]
  for (const [count, reach] of [[6, 0.4], [12, 0.78]]) {
    for (let i = 0; i < count; i += 1) {
      const angle = (i * 2 * Math.PI) / count
      out.push([Math.cos(angle) * r * reach, Math.sin(angle) * r * reach])
    }
  }
  return out
}

function movingWash(w, d, h) {
  const { parts, head, middle } = movingBase(w, d, h)
  const r = Math.min(w * 0.35, head * 0.5)
  return [
    ...parts,
    bar([0, -head * 0.4, middle], [0, head * 0.12, middle], r * 0.7, '#3b3e44', undefined, r),
    bar([0, head * 0.12, middle], [0, head * 0.42, middle], r, '#3b3e44'),
    bar([0, head * 0.42, middle], [0, head * 0.44, middle], r * 0.96, DARK),
    ...lensRings(r).map(([x, z], i) => bar([x, head * 0.44, middle + z], [x, head * 0.47, middle + z], r * 0.17, ['#e58fc0', LENS, '#b79bea'][i % 3], 'screen')),
  ]
}

function parLight(w, d, h) {
  const r = Math.min(w * 0.42, h * 0.38)
  const z = r + (h - 2 * r) * 0.2
  return [
    bar([0, -d / 2, z], [0, d * 0.42, z], r * 0.8, CABINET, undefined, r),
    bar([0, d * 0.42, z], [0, d / 2, z], r * 0.92, WARM, 'screen'),
    ...yoke(w, d, h, z),
  ]
}

function profileSpot(w, d, h) {
  const r = Math.min(w * 0.4, h * 0.34)
  const z = r + (h - 2 * r) * 0.2
  const tube = (from, to, size, color, finish, end = size) => bar([0, from * d, z], [0, to * d, z], size * r, color, finish, end * r)
  return [
    tube(-0.5, -0.44, 0.7, DARK, 'plain', 0.95),
    tube(-0.44, -0.12, 0.95, CABINET),
    ...[-0.4, -0.33, -0.26].map(at => tube(at, at + 0.025, 1, '#4a4d52')), // cooling fins
    tube(-0.12, -0.02, 0.95, CABINET, undefined, 0.7),
    ...[-1, 1].map(side => box(side * r * 0.72, -d * 0.03, z, r * 0.5, d * 0.012, r * 0.3, METAL, 'metal')), // shutters
    box(0, -d * 0.03, z + r * 0.72, r * 0.3, d * 0.012, r * 0.5, METAL, 'metal'),
    tube(-0.02, 0.42, 0.62, '#34373c'),
    tube(0.12, 0.2, 0.7, DARK),
    box(0, d * 0.44, z, r * 1.6, d * 0.03, r * 1.6, DARK), // the frame for a colour filter
    tube(0.455, 0.5, 0.62, LENS, 'screen'),
    ...yoke(w, d, h, z),
  ]
}

function fresnel(w, d, h) {
  const half = Math.min(w * 0.38, h * 0.34)
  const z = half + (h - 2 * half) * 0.2
  const lid = Math.min(half * 0.06, d * 0.02)
  const door = [[d * 0.2, z + half * 0.72], [d * 0.5, z + half]]
  const flip = ([y, at]) => [y, 2 * z - at]
  return [
    box(0, -d * 0.16, z, half * 1.7, d * 0.68, half * 1.7, CABINET),
    ...[-0.4, -0.3, -0.2, -0.1].map(at => box(0, at * d, z + half * 0.86, half * 1.3, d * 0.04, half * 0.06, DARK)), // vents
    bar([0, d * 0.18, z], [0, d * 0.21, z], half * 0.82, METAL, 'metal'),
    ball(0, d * 0.21, z, half * 1.4, d * 0.1, half * 1.4, WARM, 'screen'),
    // Barn doors: the upper and lower one opened a little, the ones at the sides straight ahead.
    wedge(0, half * 1.4, [[door[0][0], door[0][1] - lid], [door[1][0], door[1][1] - lid], door[1], door[0]], DARK),
    wedge(0, half * 1.4, [flip(door[0]), flip(door[1]), flip([door[1][0], door[1][1] - lid]), flip([door[0][0], door[0][1] - lid])], DARK),
    ...[-1, 1].map(side => box(side * half * 0.82, d * 0.33, z, lid, d * 0.26, half * 1.2, DARK)),
    ...yoke(w, d, h, z),
  ]
}

function ledBar(w, d, h) {
  const count = clamp(Math.round(w / h), 3, 18)
  const step = (w * 0.96) / count
  const r = Math.min(step, h * 0.7) * 0.44
  const z = h * 0.6
  const lamps = ['#e0564a', '#58b36b', '#4f86d9', WARM]
  const out = [
    box(0, 0, z, w, d * 0.84, h * 0.8, CABINET),
    box(0, d * 0.43, z, w * 0.98, d * 0.02, h * 0.72, DARK),
    ...[-1, 1].map(side => box(side * w * 0.36, 0, h * 0.1, Math.min(w * 0.05, 6), d, h * 0.2, METAL, 'metal')),
  ]
  for (let i = 0; i < count; i += 1) {
    const x = -w * 0.48 + step * (i + 0.5)
    out.push(bar([x, d * 0.44, z], [x, d * 0.48, z], r, lamps[i % lamps.length], 'screen'))
  }
  return out
}

function blinder(w, d, h) {
  const wide = w * 0.86
  const tall = h * 0.84
  const across = clamp(Math.round(wide / tall), 1, 4)
  const rows = clamp(Math.round(tall / wide), 1, 4)
  const step = [wide / across, tall / rows]
  const r = Math.min(...step) * 0.42
  const out = [box(0, -d * 0.05, tall / 2, wide, d * 0.7, tall, CABINET)]
  for (let i = 0; i < across; i += 1) {
    for (let j = 0; j < rows; j += 1) {
      const x = -wide / 2 + step[0] * (i + 0.5)
      const z = step[1] * (j + 0.5)
      out.push(
        bar([x, d * 0.3, z], [x, d * 0.42, z], r, METAL, 'metal'),
        bar([x, d * 0.42, z], [x, d * 0.44, z], r * 0.9, WARM, 'screen'),
        ball(x, d * 0.44, z, r * 0.7, d * 0.1, r * 0.7, '#fff3cf', 'screen'),
      )
    }
  }
  return [...out, ...yoke(w, d, h, tall / 2)]
}

function strobe(w, d, h) {
  const wide = w * 0.86
  const tall = h * 0.84
  const plate = tall * 0.32
  const out = [
    box(0, -d * 0.05, tall / 2, wide, d * 0.7, tall, CABINET),
    bar([-wide * 0.44, d * 0.34, tall / 2], [wide * 0.44, d * 0.34, tall / 2], Math.min(tall * 0.07, d * 0.1), '#ffffff', 'screen'),
  ]
  const cells = clamp(Math.round((wide / plate) * 1.5), 2, 10)
  for (const row of [0.23, 0.77]) {
    for (let i = 0; i < cells; i += 1) {
      out.push(box(-wide * 0.46 + (wide * 0.92 * (i + 0.5)) / cells, d * 0.31, tall * row, (wide * 0.84) / cells, d * 0.02, plate, '#dfe6ee', 'screen'))
    }
  }
  return [...out, ...yoke(w, d, h, tall / 2)]
}

function followSpot(w, d, h) {
  const r = Math.min(w * 0.22, d * 0.14, h * 0.1)
  const z = h - r * 1.2
  const tube = (from, to, size, color, finish, end = size) => bar([0, from * d, z], [0, to * d, z], size * r, color, finish, end * r)
  return [
    ...tripod(w, d, z - r * 0.6),
    box(0, -d * 0.28, z, r * 2.2, d * 0.32, r * 2.2, CABINET),
    box(0, -d * 0.445, z, r * 1.8, d * 0.01, r * 1.8, DARK, 'grille'),
    ...[-1, 1].map(side => bar([side * r * 0.8, -d * 0.5 + r * 0.1, z - r * 0.7], [side * r * 0.8, -d * 0.43, z - r * 0.7], r * 0.1, METAL, 'metal')),
    tube(-0.12, 0.3, 0.8, '#34373c'),
    box(0, d * 0.02, z + r * 0.85, r * 0.8, d * 0.12, r * 0.5, DARK), // colour changer
    tube(0.3, 0.48, 1, CABINET),
    tube(0.48, 0.5, 0.9, LENS, 'screen'),
  ]
}

// A soft panel: one even surface of light in a flat housing.
function panelLight(w, d, h) {
  const wide = w * 0.88
  const tall = h * 0.86
  return [
    box(0, -d * 0.06, tall / 2, wide, d * 0.72, tall, CABINET),
    box(0, d * 0.31, tall / 2, wide * 0.94, d * 0.04, tall * 0.9, '#fff3cf', 'screen'),
    ...[-1, 1].map(side => box(side * wide * 0.485, d * 0.36, tall / 2, wide * 0.02, d * 0.14, tall * 0.96, DARK)),
    ...[0.02, 0.98].map(z => box(0, d * 0.36, tall * z, wide * 0.98, d * 0.14, tall * 0.03, DARK)),
    ...[-0.24, 0, 0.24].map(x => box(x * wide, -d * 0.44, tall / 2, wide * 0.12, d * 0.06, tall * 0.7, '#4a4d52')), // cooling
    ...yoke(w, d, h, tall / 2),
  ]
}

function laser(w, d, h) {
  const wide = w * 0.88
  const tall = h * 0.8
  return [
    box(0, -d * 0.02, tall / 2, wide, d * 0.92, tall, CABINET),
    box(0, d * 0.445, tall / 2, wide * 0.96, d * 0.02, tall * 0.9, '#3a3d42', 'metal'),
    box(0, d * 0.46, tall * 0.56, wide * 0.3, d * 0.02, tall * 0.4, DARK),
    box(0, d * 0.475, tall * 0.56, wide * 0.24, d * 0.02, tall * 0.3, '#5fe08a', 'screen'),
    box(-wide * 0.33, d * 0.46, tall * 0.3, wide * 0.16, d * 0.01, tall * 0.2, '#e0b020'), // warning label
    ...[-0.32, -0.22, -0.12, -0.02, 0.08].map(at => box(0, at * d, tall * 1.005, wide * 0.7, d * 0.04, tall * 0.02, DARK)),
    ...yoke(w, d, h, tall / 2),
  ]
}

function lampBulb(w, d, h) {
  const { part, round } = lengthwise(w, d, h)
  return [
    part(0, 0.04, 0.2, 0.3, DARK),
    ...[0.04, 0.1, 0.16, 0.22].flatMap(at => [part(at, at + 0.04, 0.46, 0.46, METAL, 'metal'), part(at + 0.04, at + 0.06, 0.42, 0.42, METAL, 'metal')]),
    part(0.28, 0.56, 0.46, 0.86, WARM, 'screen'),
    round(0.38, 1, WARM, 'screen'),
  ]
}

// Rows of small mirrors around a dark ball, under the motor it hangs from.
function mirrorBall(w, d, h) {
  const size = Math.min(w, d, h * 0.86)
  const r = size / 2
  const out = [
    ball(0, 0, r, size * 0.95, size * 0.95, size * 0.95, '#7d848c', 'metal'),
    bar([0, 0, size * 0.96], [0, 0, h * 0.93], size * 0.025, METAL, 'metal'),
    bar([0, 0, h * 0.92], [0, 0, h], size * 0.13, DARK),
  ]
  const shades = ['#eef3f8', '#b9c4d0', '#d5dee8', '#98a6b5', '#c9d8ea']
  const tile = r * 0.2
  for (let row = 1; row < 10; row += 1) {
    const up = Math.PI * (row / 10 - 0.5)
    const around = Math.max(4, Math.round(18 * Math.cos(up)))
    for (let i = 0; i < around; i += 1) {
      const turn = (2 * Math.PI * i) / around
      const out3 = [Math.cos(up) * Math.cos(turn), Math.cos(up) * Math.sin(turn), Math.sin(up)]
      const at = reach => [out3[0] * r * reach, out3[1] * r * reach, r + out3[2] * r * reach]
      out.push(bar(at(0.9), at(0.97), tile * 0.6, shades[(i * 3 + row * 2) % shades.length], 'screen'))
    }
  }
  return out
}

// Two big tilted touch screens behind a sloping deck with playback faders, keys and encoders.
function lightingDesk(w, d, h) {
  const deck = [[d * 0.5, h * 0.16], [-d * 0.16, h * 0.42]]
  const back = [deck[1], [-d * 0.38, h]]
  const thin = Math.min(d, h) * 0.02
  const onDeck = slope(...deck)
  const onBack = slope(...back)
  const deep = d * 0.66
  const under = 2.5 * thin
  const lower = ([y, z]) => [y, z - under * 1.2]
  const out = [
    wedge(0, w * 0.96, [[-d * 0.16, 0], [d * 0.5, 0], lower(deck[0]), lower(deck[1])], CABINET),
    onDeck(0, w * 0.96, 0, 1, under, thin, '#34373c'),
    wedge(0, w * 0.96, [[-d * 0.5, 0], [-d * 0.16, 0], [-d * 0.16, h * 0.4], [-d * 0.4, h * 0.97]], CABINET),
    ...[-1, 1].map(side => wedge(side * w * 0.485, w * 0.03, [[-d * 0.16, 0], [d * 0.5, 0], ...deck], '#4a4d52')),
  ]
  const screens = clamp(Math.round(w / (h * 1.6)), 1, 3)
  for (let i = 0; i < screens; i += 1) {
    const x = -w * 0.47 + (w * 0.94 * (i + 0.5)) / screens
    out.push(onBack(x, (w * 0.9) / screens, 0.1, 0.96, thin, thin, '#31506e', 'screen'))
    for (const [at, color] of [[-0.3, '#d9822b'], [0, '#58b36b'], [0.3, '#8a63c9']]) {
      out.push(onBack(x + (at * w * 0.9) / screens, (w * 0.22) / screens, 0.58, 0.84, thin * 0.5, thin, color, 'screen'))
    }
  }
  // Encoders under the screens.
  for (const at of [-0.4, -0.31, -0.22, -0.13]) out.push(onDeck(at * w, Math.min(w * 0.05, deep * 0.1), 0.84, 0.94, 0, under, METAL, 'metal'))
  // Playback faders on the left, keys on the right.
  const faders = clamp(Math.round(w / 9), 4, 12)
  const step = (w * 0.5) / faders
  for (let i = 0; i < faders; i += 1) {
    const x = -w * 0.44 + step * (i + 0.5)
    const at = 0.24 + 0.18 * (((i * 5) % 7) / 7)
    out.push(
      onDeck(x, step * 0.12, 0.2, 0.56, under * 0.8, thin, DARK),
      onDeck(x, step * 0.5, at, at + 0.07, 0, under, '#d5d9de'),
      onDeck(x, step * 0.6, 0.62, 0.7, under * 0.5, under, i % 3 ? '#6a6e74' : '#d9822b'),
      onDeck(x, step * 0.6, 0.06, 0.14, under * 0.5, under, '#6a6e74'),
    )
  }
  for (let row = 0; row < 5; row += 1) {
    for (let i = 0; i < 6; i += 1) {
      const color = row === 0 && i > 3 ? '#58b36b' : (i === 0 ? TOUCH : '#6a6e74')
      out.push(onDeck(w * (0.14 + i * 0.056), w * 0.042, 0.08 + row * 0.155, 0.19 + row * 0.155, under * 0.4, under, color))
    }
  }
  return out
}

// ADJ Mega Tripar: a flat black lamp with five lenses, one in the middle, in a double bracket that
// also makes it stand.
function adjMegaTripar(w, d, h) {
  const arm = Math.min(w * 0.03, h * 0.03)
  const r = Math.min(w / 2 - 2.2 * arm, h * 0.44)
  const z = h * 0.02 + r
  const lens = (x, up) => [
    bar([x, d * 0.3, up], [x, d * 0.39, up], r * 0.25, METAL, 'metal'),
    bar([x, d * 0.36, up], [x, d * 0.4, up], r * 0.21, LENS, 'screen'),
  ]
  return [
    bar([0, -d * 0.36, z], [0, d * 0.34, z], r * 0.9, '#1f2124', undefined, r),
    bar([0, d * 0.34, z], [0, d * 0.36, z], r * 0.93, DARK),
    ...[[0, 0], [0.58, 0], [-0.58, 0], [0, 0.58], [0, -0.58]].flatMap(([x, up]) => lens(x * r, z + up * r)),
    box(0, -d * 0.38, z, r * 1.1, d * 0.06, r * 0.6, '#4a4d52', 'metal'), // the display and the sockets
    ...[-1, 1].flatMap(side => [
      bar([side * r * 0.9, 0, z], [side * (w / 2 - arm * 0.1), 0, z], arm * 1.4, DARK),
      ...[-1, 1].map(lean => bar([side * (w / 2 - arm), 0, z], [side * (w / 2 - arm), lean * (d / 2 - arm), h - arm], arm * 0.8, '#34373c')),
    ]),
    ...[-1, 1].map(lean => bar([-w / 2 + arm, lean * (d / 2 - arm), h - arm], [w / 2 - arm, lean * (d / 2 - arm), h - arm], arm * 0.8, '#34373c')),
  ]
}

// ADJ Mega Tri 60: a short bar with nine lenses in a row, on two small brackets.
function adjMegaTri60(w, d, h) {
  const foot = h * 0.18
  const z = (foot + h) / 2
  const tall = h - foot
  const step = (w * 0.92) / 9
  const r = Math.min(step, tall * 0.8) * 0.44
  return [
    box(0, -d * 0.05, z, w * 0.97, d * 0.8, tall, '#1f2124', 'metal'),
    ...[-1, 1].map(side => box(side * w * 0.49, -d * 0.05, z, w * 0.02, d * 0.84, tall * 0.98, '#4a4d52')),
    box(0, d * 0.37, z, w * 0.95, d * 0.04, tall * 0.86, DARK),
    ...Array.from({ length: 9 }, (_, i) => -w * 0.46 + step * (i + 0.5)).flatMap((x, i) => [
      bar([x, d * 0.38, z], [x, d * 0.44, z], r, METAL, 'metal'),
      bar([x, d * 0.42, z], [x, d * 0.46, z], r * 0.84, ['#e0564a', '#58b36b', '#4f86d9'][i % 3], 'screen'),
    ]),
    ...[-1, 1].flatMap(side => [
      box(side * w * 0.36, 0, foot * 0.15, w * 0.05, d, foot * 0.3, METAL, 'metal'),
      box(side * w * 0.36, 0, foot * 0.6, w * 0.04, d * 0.3, foot * 0.8, METAL, 'metal'),
    ]),
  ]
}

export const lighting = {
  lighting_desk: lightingDesk, moving_head: movingHead, moving_wash: movingWash, par_light: parLight, profile_spot: profileSpot,
  fresnel, panel_light: panelLight, led_bar: ledBar, blinder, strobe, follow_spot: followSpot, laser, mirror_ball: mirrorBall,
  lamp_bulb: lampBulb, lighting_stand: lightingStand, t_bar: tBar, adj_mega_tripar: adjMegaTripar, adj_mega_tri_60: adjMegaTri60,
}
