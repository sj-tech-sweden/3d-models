export const METAL = '#c3c8ce'
export const DARK = '#17181b'
export const LAMINATE = '#4a4e55'
export const CABINET = '#2b2d31'
export const clamp = (value, lo, hi) => Math.min(Math.max(value, lo), hi)
// What a colour is made of, so that a model only says it when a thing is made of something else.
const COATED = [CABINET, '#1f2124', '#26282c', '#33363b', '#34373c', '#3a3d42'] // rough paint or plastic
const WOODEN = ['#5e3f26', '#5f3018', '#6b4a2c', '#7a5434', '#7d3d1c', '#8a4b2a', '#8f6540', '#8f744d', '#a48860', '#a65a2a', '#a9794a', '#b99c74', '#c99a5f', '#d6a868']
const MADE_OF = new Map([...COATED.map(color => [color, 'coated']), ...WOODEN.map(color => [color, 'wood'])])
const finishOf = color => MADE_OF.get(color) || 'plain'
export const box = (x, y, z, sx, sy, sz, color, finish = finishOf(color)) => ({ form: 'box', x, y, z, sx, sy, sz, color, finish })
export const ball = (x, y, z, sx, sy, sz, color, finish = finishOf(color)) => ({ form: 'ball', x, y, z, sx, sy, sz, color, finish })
export const bar = (from, to, r, color, finish = finishOf(color), r2 = r) => ({ form: 'bar', from, to, r, r2, color, finish })
export const wedge = (x, sx, side, color, finish = finishOf(color)) => ({ form: 'wedge', x, sx, side, color, finish })
export const LENS = '#9fc4e8'
export const WARM = '#f2d58a'
export const TOUCH = '#5b8fc7'

// A sloping surface seen from the side, from its lower front `a` to its upper back `b`. Gives a
// function that lays a flat piece on it: from and to are how far up the slope it reaches (0 to 1),
// `under` how far its face lies below the line, so that nothing sticks out of it.
export function slope(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1])
  const up = [(b[0] - a[0]) / length, (b[1] - a[1]) / length]
  const at = (t, under) => [a[0] + up[0] * t * length - up[1] * under, a[1] + up[1] * t * length + up[0] * under]
  return (x, sx, from, to, under, thick, color, finish) => wedge(x, sx, [at(from, under + thick), at(from, under), at(to, under), at(to, under + thick)], color, finish)
}

// The bracket a lamp hangs in: an arm on each side from its middle at z up to the top.
export function yoke(w, d, h, z) {
  const arm = Math.min(w * 0.06, (h - z) * 0.5)
  return [
    ...[-1, 1].map(side => box(side * (w - arm) / 2, 0, (z + h) / 2, arm, d * 0.12, h - z, METAL, 'metal')),
    box(0, 0, h - arm / 2, w, d * 0.12, arm, METAL, 'metal'),
  ]
}

// Something round that lies on its floor along its longest side, or stands when that is its height.
// `part` is a piece of it from one share of the length to another, with radii as shares of its own.
export function lengthwise(w, d, h) {
  const size = [w, d, h]
  const along = size.indexOf(Math.max(...size))
  const length = size[along]
  const r = Math.min(...size.filter((_, axis) => axis !== along)) / 2
  const at = t => (along === 2 ? [0, 0, t * length] : [0, 1].map(axis => (axis === along ? (t - 0.5) * length : 0)).concat(r))
  const part = (from, to, size1, size2, color, finish) => bar(at(from), at(to), r * size1, color, finish, r * size2)
  const round = (from, to, color, finish) => ball(...at((from + to) / 2), ...[0, 1, 2].map(axis => (axis === along ? (to - from) * length : 2 * r)), color, finish)
  return { length, r, part, round }
}

// Short bars along a circle or a part of it. `flat` is the axis it lies across, reach its radius
// along the two others, and from and to are in degrees.
export function arc(flat, middle, reach, r, color, { from = 0, to = 360, pieces = 18, finish } = {}) {
  const [a, b] = [0, 1, 2].filter(axis => axis !== flat)
  const at = (i) => {
    const angle = ((from + ((to - from) * i) / pieces) * Math.PI) / 180
    const p = [...middle]
    p[a] += Math.cos(angle) * reach[0]
    p[b] += Math.sin(angle) * reach[1]
    return p
  }
  return Array.from({ length: pieces }, (_, i) => bar(at(i), at(i + 1), r, color, finish))
}

export function flatRound(w, d, h) {
  const size = [w, d, h]
  const flat = size.lastIndexOf(Math.min(...size))
  const r = Math.min(...size.filter((_, axis) => axis !== flat)) / 2
  const at = t => [0, 0, h / 2].map((v, axis) => (axis === flat ? v + (t - 0.5) * size[flat] : v))
  return { r, disc: (from, to, share, color, finish, end = share) => bar(at(from), at(to), r * share, color, finish, r * end) }
}

// A flat piece cut along an outline, for what isn't square: the body of a guitar or the lid of a
// piano. `flat` is the axis it is thin along, `outline` its corners along the two other axes (in the
// order x, y, z), and from and to are where it starts and ends along `flat`.
export const plate = (flat, outline, from, to, color, finish = finishOf(color)) => ({ form: 'plate', flat, outline, from, to, color, finish })

// A round outline through the given corners, moved and stretched to reach exactly from `low` to `high`.
export function smooth(corners, low, high, steps = 4) {
  const n = corners.length
  const points = corners.flatMap((p1, i) => {
    const [p0, p2, p3] = [corners[(i + n - 1) % n], corners[(i + 1) % n], corners[(i + 2) % n]]
    return Array.from({ length: steps }, (_, s) => {
      const t = s / steps
      return [0, 1].map(a => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t ** 3))
    })
  })
  const reach = [0, 1].map(a => [Math.min(...points.map(p => p[a])), Math.max(...points.map(p => p[a]))])
  return points.map(p => p.map((v, a) => low[a] + ((v - reach[a][0]) / (reach[a][1] - reach[a][0])) * (high[a] - low[a])))
}

// The whole outline of something with two equal sides, from its right half (from the bottom to the top).
export const mirrored = half => [...half, ...half.filter(([x]) => x > 0).reverse().map(([x, z]) => [-x, z])]

// Something long that stands when its height is its longest side, and otherwise lies on its back.
// `build` gets the size it has when it stands, and whether it does. Not for wedges.
export function standOrLie(w, d, h, build) {
  const size = [w, d, h]
  if (h >= Math.max(w, d)) return build(w, d, h, true)
  const along = w > d ? 0 : 1
  const length = size[along]
  const to = [1 - along, 2, along] // where its own width, depth and height go
  const move = [0, h / 2, -length / 2]
  const point = (p) => {
    const out = [0, 0, 0]
    p.forEach((v, axis) => { out[to[axis]] = v + move[axis] })
    return out
  }
  return build(size[1 - along], h, length, false).map((shape) => {
    if (shape.form === 'bar') return { ...shape, from: point(shape.from), to: point(shape.to) }
    if (shape.form === 'plate') {
      const [a, b] = [0, 1, 2].filter(axis => axis !== shape.flat)
      const outline = shape.outline.map(([u, v]) => (to[a] < to[b] ? [u + move[a], v + move[b]] : [v + move[b], u + move[a]]))
      return { ...shape, flat: to[shape.flat], outline, from: shape.from + move[shape.flat], to: shape.to + move[shape.flat] }
    }
    const [x, y, z] = point([shape.x, shape.y, shape.z])
    const sides = [0, 0, 0]
    ;[shape.sx, shape.sy, shape.sz].forEach((v, axis) => { sides[to[axis]] = v })
    return { ...shape, x, y, z, sx: sides[0], sy: sides[1], sz: sides[2] }
  })
}

// The same shapes in another place, to build one model out of others.
export const shift = (shapes, [dx, dy, dz]) => shapes.map((shape) => {
  const move = ([x, y, z]) => [x + dx, y + dy, z + dz]
  if (shape.form === 'bar') return { ...shape, from: move(shape.from), to: move(shape.to) }
  if (shape.form === 'wedge') return { ...shape, x: shape.x + dx, side: shape.side.map(([y, z]) => [y + dy, z + dz]) }
  if (shape.form === 'plate') {
    const by = [dx, dy, dz]
    const [a, b] = [0, 1, 2].filter(axis => axis !== shape.flat)
    return { ...shape, outline: shape.outline.map(([u, v]) => [u + by[a], v + by[b]]), from: shape.from + by[shape.flat], to: shape.to + by[shape.flat] }
  }
  return { ...shape, x: shape.x + dx, y: shape.y + dy, z: shape.z + dz }
})
