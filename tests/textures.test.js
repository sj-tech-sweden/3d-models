import { expect, it } from 'vitest'
import { TEXTURE_TILE_CM, scaleBoxUVs, seeded } from '../src/textures.js'

it('repeats a texture by size instead of stretching it', () => {
  const store = new Float32Array(48).fill(1)
  const uv = { setXY: (i, x, y) => { store[2 * i] = x; store[2 * i + 1] = y }, getX: i => store[2 * i], getY: i => store[2 * i + 1], needsUpdate: false }
  scaleBoxUVs(uv, 80, 3, 20, TEXTURE_TILE_CM.metal)
  expect(uv.getX(8)).toBe(2) // the top face (+y) runs along x: 80 / 40
  expect(uv.getY(8)).toBe(0.5) // and across z: 20 / 40
  expect(uv.needsUpdate).toBe(true)
})

it('paints the same texture every time', () => {
  const [a, b] = [seeded(5), seeded(5)]
  expect([a(), a()]).toEqual([b(), b()])
})
