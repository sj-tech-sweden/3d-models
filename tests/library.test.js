import { describe, expect, it, vi } from 'vitest'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { acrossAndDeep, createModelLibrary, fitScale } from '../src/library.js'
import { BASE_MODELS, CASE_FRAME, PLAIN_BOX, typicalSize } from '../src/index.js'

// The smallest GLB with something to draw: one triangle, 2 across and 1 up, in a fully metallic finish.
function metalTriangle() {
  const positions = new Float32Array([0, 0, 0, 2, 0, 0, 0, 1, 0])
  let json = JSON.stringify({
    asset: { version: '2.0' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 }, material: 0 }] }],
    materials: [{ pbrMetallicRoughness: { metallicFactor: 1, roughnessFactor: 0.3 } }],
    accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: 'VEC3', min: [0, 0, 0], max: [2, 1, 0] }],
    bufferViews: [{ buffer: 0, byteLength: 36 }],
    buffers: [{ byteLength: 36 }],
  })
  json = json.padEnd(Math.ceil(json.length / 4) * 4)
  const buffer = new ArrayBuffer(12 + 8 + json.length + 8 + 36)
  const view = new DataView(buffer)
  const words = [0x46546c67, 2, buffer.byteLength, json.length, 0x4e4f534a]
  words.forEach((word, i) => view.setUint32(i * 4, word, true))
  new Uint8Array(buffer, 20, json.length).set([...json].map(c => c.charCodeAt(0)))
  view.setUint32(20 + json.length, 36, true)
  view.setUint32(24 + json.length, 0x004e4942, true)
  new Uint8Array(buffer, 28 + json.length).set(new Uint8Array(positions.buffer))
  return buffer
}

const part = { fileId: 7, base: null, sx: 60, sy: 40, sz: 90 }

function library(loadFile, more) {
  const onChange = vi.fn()
  return { onChange, models: createModelLibrary(THREE, { mergeGeometries, loadFile, onChange, ...more }) }
}

describe('uploaded models', () => {
  it('stay a box until loaded, and metal ones are not drawn fully metallic', async () => {
    const { models, onChange } = library(async () => metalTriangle())
    expect(models.templateFor(part)).toBeNull()
    await vi.waitFor(() => expect(onChange).toHaveBeenCalled())
    const template = models.templateFor(part)
    expect(template.size).toEqual([2, 1, 0])
    expect(template.pieces[0].source.metalness).toBe(1)
    expect(template.pieces[0].material('device').metalness).toBeLessThan(0.5)
  })

  it('stand on the floor of the item, fitted to its size', async () => {
    const { models, onChange } = library(async () => metalTriangle())
    models.templateFor(part)
    await vi.waitFor(() => expect(onChange).toHaveBeenCalled())
    const matrix = models.placement(models.templateFor(part), part, new THREE.Vector3(100, 45, 0))
    const corner = new THREE.Vector3(0, 0, 0).applyMatrix4(matrix)
    const opposite = new THREE.Vector3(2, 1, 0).applyMatrix4(matrix)
    expect([corner.x, corner.y]).toEqual([70, 0])
    expect([opposite.x, opposite.y]).toEqual([130, 30])
  })

  it('are reported when they fail, and loaded again on retry', async () => {
    const loadFile = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(metalTriangle())
    const { models } = library(loadFile)
    models.templateFor(part)
    await vi.waitFor(() => expect(models.failed()).toEqual([7]))
    expect(models.templateFor(part)).toBeNull()
    expect(loadFile).toHaveBeenCalledTimes(1)
    models.retry()
    models.templateFor(part)
    await vi.waitFor(() => expect(models.templateFor(part)).not.toBeNull())
    expect(models.failed()).toEqual([])
  })
})

describe('built-in models', () => {
  const speaker = { base: 'speaker', sx: 60, sy: 50, sz: 100 }
  const boundsOf = (object) => {
    object.updateMatrixWorld(true)
    const { min, max } = new THREE.Box3().setFromObject(object)
    return [min, max].map(({ x, y, z }) => [x, y, z].map(value => Math.round(value * 10) / 10 + 0))
  }

  it('fill the size of the item, around its centre', () => {
    const { models } = library()
    expect(boundsOf(models.objectFor(speaker))).toEqual([[-30, -50, -25], [30, 50, 25]])
    // turned a quarter it is built with width and depth swapped, so it still fills the item
    expect(boundsOf(models.objectFor({ ...speaker, turn: 90 }))).toEqual([[-30, -50, -25], [30, 50, 25]])
    // an item that is turned itself takes its size with it
    expect(boundsOf(models.objectFor({ ...speaker, rotation: 90 }))).toEqual([[-25, -50, -30], [25, 50, 30]])
  })

  it('all become meshes with real numbers in them', () => {
    const { models } = library()
    for (const base of [...BASE_MODELS.filter(key => key !== PLAIN_BOX), CASE_FRAME]) {
      const { w, d, h } = typicalSize(base)
      const object = models.objectFor({ base, sx: w, sy: d, sz: h })
      expect(object.children.length, base).toBeGreaterThan(0)
      for (const { geometry } of object.children) {
        for (const name of ['position', 'normal', 'uv', 'color']) expect(geometry.attributes[name].array.every(Number.isFinite), `${base} ${name}`).toBe(true)
      }
    }
  })

  // The volume that a closed surface holds is above zero only when its faces look outwards. The piano,
  // the guitar and a guitar on its back have plates that are thin along each of the axes.
  it('look outwards, also when they are cut along an outline', () => {
    const { models } = library()
    for (const [base, sx, sy, sz] of [['grand_piano', 150, 170, 102], ['electric_guitar', 45, 40, 105], ['electric_guitar', 105, 35, 8], ['electric_guitar', 35, 105, 8]]) {
      const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]
      let volume = 0
      models.objectFor({ base, sx, sy, sz }).traverse(({ geometry }) => {
        if (!geometry) return
        const { position } = geometry.attributes
        const { array } = geometry.index
        for (let i = 0; i < array.length; i += 3) {
          ;[a, b, c].forEach((corner, at) => corner.fromBufferAttribute(position, array[i + at]))
          volume += a.dot(b.clone().cross(c)) / 6
        }
      })
      expect(volume, `${base} ${sx}x${sy}x${sz}`).toBeGreaterThan(sx * sy * sz * 0.01)
    }
  })

  it('are built once for each size and shared', () => {
    const { models } = library()
    const [one, two] = [speaker, { ...speaker, sx: 60.000000000000004 }].map(part => models.objectFor(part).children[0])
    expect(two.geometry).toBe(one.geometry)
    expect(one.userData.shared).toBe(true)
    models.prune(new Set())
    expect(models.objectFor(speaker).children[0].geometry).not.toBe(one.geometry)
  })

  it('give null for a plain box, for nothing and for a name that is not known', () => {
    const { models } = library()
    for (const part of [null, { ...speaker, base: PLAIN_BOX }, { ...speaker, base: 'unknown' }]) expect(models.objectFor(part)).toBeNull()
  })

  it('take the look and the textures of the app', () => {
    const look = vi.fn((material, role) => { if (role === 'dim') material.opacity = 0.3 })
    const textureFor = vi.fn(() => null)
    const { models } = library(undefined, { look, textureFor })
    expect(models.objectFor(speaker, 'dim').children.every(mesh => mesh.material.opacity === 0.3)).toBe(true)
    expect(models.objectFor(speaker, 'solid').children.every(mesh => mesh.material.opacity === 1)).toBe(true)
    expect(new Set(textureFor.mock.calls.flat())).toEqual(new Set(['grille', 'metal']))
  })
})

describe('an uploaded model that is loading', () => {
  it('is drawn as its fallback', async () => {
    const { models, onChange } = library(async () => metalTriangle())
    const drawn = () => models.objectFor({ ...part, base: 'flight_case' }).children.length
    const fallback = drawn()
    expect(models.loading()).toBe(true)
    await vi.waitFor(() => expect(onChange).toHaveBeenCalledTimes(1))
    expect(models.loading()).toBe(false)
    expect(fallback).toBeGreaterThan(1)
    expect(drawn()).toBe(1)
  })
})

describe('fitScale', () => {
  it('keeps the shape or fills the size, also for a flat model', () => {
    expect(fitScale([1, 2, 1], [100, 100, 100], 'contain')).toEqual([50, 50, 50])
    expect(fitScale([1, 2, 1], [100, 100, 100], 'stretch')).toEqual([100, 50, 100])
    expect(fitScale([1, 0, 1], [100, 100, 50], 'stretch')).toEqual([100, 50, 50])
    expect(fitScale([0, 0, 0], [1, 1, 1], 'contain')).toEqual([1, 1, 1])
  })
})

describe('acrossAndDeep', () => {
  it('swaps width and depth for a quarter turn', () => {
    expect([0, 90, 180, 270].map(turn => acrossAndDeep(turn, 120, 60))).toEqual([[120, 60], [60, 120], [120, 60], [60, 120]])
  })
})
