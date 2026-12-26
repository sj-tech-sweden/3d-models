export const METAL = '#c3c8ce'
export const DARK = '#17181b'
export const LAMINATE = '#4a4e55'
export const CABINET = '#2b2d31'
export const clamp = (value, lo, hi) => Math.min(Math.max(value, lo), hi)
export const box = (x, y, z, sx, sy, sz, color, finish = 'plain') => ({ form: 'box', x, y, z, sx, sy, sz, color, finish })
export const ball = (x, y, z, sx, sy, sz, color, finish = 'plain') => ({ form: 'ball', x, y, z, sx, sy, sz, color, finish })
export const bar = (from, to, r, color, finish = 'plain', r2 = r) => ({ form: 'bar', from, to, r, r2, color, finish })
export const wedge = (x, sx, side, color, finish = 'plain') => ({ form: 'wedge', x, sx, side, color, finish })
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
export function arc(flat, middle, reach, r, color, { from = 0, to = 360, pieces = 18, finish = 'plain' } = {}) {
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
