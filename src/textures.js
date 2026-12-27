// Surface textures, painted on a canvas at run time so there are no image files to ship or cache.
// Each is a light, low-contrast pattern: the shape's own colour is multiplied into it.

export const TEXTURE_SIZE = 128
// How many centimetres one repeat of the pattern covers.
export const TEXTURE_TILE_CM = { metal: 40, laminate: 16, grille: 5, grain: 40, weave: 6, speckle: 5, matt: 8 }
// Which ones also stand out from the surface: their light parts are higher than their dark ones. Only
// cloth, because it takes time to draw and doesn't show on the others.
export const TEXTURE_RELIEF = { weave: 1.6 }
// A small seeded generator, so the same texture is painted every time.
export function seeded(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const grey = (value, alpha = 1) => `rgba(${value},${value},${value},${alpha})`

export function paintTexture(ctx, kind, size = TEXTURE_SIZE) {
  const random = seeded(kind.split('').reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7))
  if (kind === 'metal') {
    ctx.fillStyle = grey(235)
    ctx.fillRect(0, 0, size, size)
    for (let x = 0; x < size; x += 1) {
      ctx.fillStyle = grey(205 + Math.floor(random() * 50), 0.5)
      ctx.fillRect(x, 0, 1, size)
    }
  } else if (kind === 'laminate') {
    // The hexagon-embossed board flight cases are made of.
    ctx.fillStyle = grey(190)
    ctx.fillRect(0, 0, size, size)
    const across = size / 4
    const down = size / 4
    for (let row = -1; row <= 4; row += 1) {
      for (let column = -1; column <= 4; column += 1) {
        const cx = (column + (row % 2 ? 0.5 : 0)) * across
        const cy = row * down
        const shade = 232 + Math.floor(random() * 6)
        ctx.fillStyle = grey(shade)
        ctx.beginPath()
        for (const [dx, dy] of [[0, -0.6], [0.44, -0.3], [0.44, 0.3], [0, 0.6], [-0.44, 0.3], [-0.44, -0.3]]) ctx.lineTo(cx + dx * across, cy + dy * down)
        ctx.closePath()
        ctx.fill()
      }
    }
  } else if (kind === 'grille') {
    // Perforated steel, as on the front of a speaker.
    ctx.fillStyle = grey(235)
    ctx.fillRect(0, 0, size, size)
    ctx.fillStyle = grey(60)
    for (let row = 0; row <= 4; row += 1) {
      for (let column = -1; column <= 4; column += 1) {
        ctx.beginPath()
        ctx.arc((column + (row % 2 ? 0.5 : 0)) * (size / 4), row * (size / 4), size / 11, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  } else if (kind === 'grain') {
    // Wood, with its grain along the texture's width. Each line starts and ends at the same height, so it repeats.
    ctx.fillStyle = grey(232)
    ctx.fillRect(0, 0, size, size)
    ctx.lineWidth = 1
    for (let y = 0; y < size; y += 2) {
      const bend = 0.5 + random() * 1.5
      const start = random() * Math.PI * 2
      ctx.strokeStyle = grey(140 + Math.floor(random() * 90), 0.35 + random() * 0.3)
      ctx.beginPath()
      for (let x = 0; x <= size; x += 8) ctx.lineTo(x, y + Math.sin(start + (x / size) * Math.PI * 2) * bend)
      ctx.stroke()
    }
  } else if (kind === 'weave') {
    // Cloth: threads that go over and under each other.
    const thread = size / 16
    for (let row = 0; row < 16; row += 1) {
      for (let column = 0; column < 16; column += 1) {
        const over = (row + column) % 2 === 0
        const shade = (over ? 238 : 196) + Math.floor(random() * 14)
        ctx.fillStyle = grey(shade)
        ctx.fillRect(column * thread, row * thread, thread, thread)
        ctx.fillStyle = grey(120, 0.45) // the shadow beside the thread on top
        if (over) ctx.fillRect(column * thread, (row + 1) * thread - 1, thread, 1)
        else ctx.fillRect((column + 1) * thread - 1, row * thread, 1, thread)
      }
    }
  } else if (kind === 'speckle') {
    // The rough paint of speakers and boxes.
    ctx.fillStyle = grey(214)
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 2600; i += 1) {
      ctx.fillStyle = random() < 0.5 ? grey(255, 0.55) : grey(150, 0.5)
      ctx.fillRect(Math.floor(random() * size), Math.floor(random() * size), 1 + Math.round(random()), 1 + Math.round(random()))
    }
  } else if (kind === 'matt') {
    // Rubber: almost even, a little worn.
    ctx.fillStyle = grey(236)
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 500; i += 1) {
      ctx.fillStyle = grey(random() < 0.5 ? 255 : 200, 0.22)
      ctx.fillRect(random() * (size - 6), random() * (size - 6), 2 + random() * 4, 2 + random() * 4)
    }
  }
}

// Repeats a box's texture by size instead of once per face, so a long board shows the same
// grain scale as a short one. `uv` is a BufferAttribute of a three.js BoxGeometry(sx, sy, sz),
// where sy is the vertical size (its y axis points up).
// With `along` the texture's width follows the longest side of each face, as the grain of a board does.
export function scaleBoxUVs(uv, sx, sy, sz, tile, along = false) {
  // Faces come in the order +x, -x, +y, -y, +z, -z, four vertices each.
  const faces = [[sz, sy], [sz, sy], [sx, sz], [sx, sz], [sx, sy], [sx, sy]]
  for (let face = 0; face < 6; face += 1) {
    const [across, up] = faces[face]
    for (let vertex = 0; vertex < 4; vertex += 1) {
      const i = face * 4 + vertex
      const [u, v] = [(uv.getX(i) * across) / tile, (uv.getY(i) * up) / tile]
      if (along && up > across) uv.setXY(i, v, u)
      else uv.setXY(i, u, v)
    }
  }
  uv.needsUpdate = true
}

// Gives `textureFor` for a model library: each texture is painted the first time it is needed.
// `paint` can be the app's own, for patterns that are not here.
export function createTextures(THREE, paint = paintTexture) {
  const textures = new Map()
  function textureFor(kind) {
    if (!kind) return null
    if (!textures.has(kind)) {
      const canvas = document.createElement('canvas')
      canvas.width = TEXTURE_SIZE
      canvas.height = TEXTURE_SIZE
      const ctx = canvas.getContext('2d')
      if (!ctx) { textures.set(kind, null); return null }
      paint(ctx, kind)
      const texture = new THREE.CanvasTexture(canvas)
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 4
      textures.set(kind, texture)
    }
    return textures.get(kind)
  }
  return {
    textureFor,
    dispose() {
      for (const texture of textures.values()) texture?.dispose()
      textures.clear()
    },
  }
}

// What the models mirror: a dim hall with soft lamps in its ceiling. Painted as a view all the way
// round, and small, because it is only ever seen blurred.
export function createReflections(THREE) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const hall = ctx.createLinearGradient(0, 0, 0, 128)
  for (const [at, value] of [[0, 74], [0.35, 60], [0.5, 48], [0.54, 26], [1, 14]]) hall.addColorStop(at, grey(value))
  ctx.fillStyle = hall
  ctx.fillRect(0, 0, 256, 128)
  ctx.fillStyle = grey(255)
  for (const [x, y, wide, tall] of [[18, 22, 40, 16], [92, 30, 26, 18], [150, 20, 44, 16], [222, 32, 22, 18]]) ctx.fillRect(x, y, wide, tall)
  const texture = new THREE.CanvasTexture(canvas)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}
