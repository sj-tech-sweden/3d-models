// The models, built from simple shapes at the real size of the thing they stand for: no files to
// ship, license or cache, and a metal edge stays three centimetres wide on a small case and on a
// big one. No three.js here; library.js turns the shapes into meshes.
//
// Coordinates are centimetres from the middle of the item's floor: x to the right, y to the front,
// z up from 0. Nothing may stick out of the item's width, depth and height.
//
// Shapes: box { x, y, z, sx, sy, sz }, ball { x, y, z, sx, sy, sz } (an ellipsoid with those
// outer sizes), bar { from, to, r, r2 } (a round bar, or a cone when r2 differs), wedge
// { x, sx, side } (four corners [y, z] seen from the side, from the lower back by the lower front
// and the upper front to the upper back, sx wide) and plate { flat, outline, from, to } (any outline
// with a thickness, see parts.js). x, y, z is the centre. `finish` picks the surface: metal,
// laminate, grille, screen, wood, fabric, coated (rough paint), gloss (lacquer), rubber or plain. Without
// one it follows from the colour, see parts.js.
import { cases, flightCaseFrame } from './models/cases.js'
import { sound } from './models/sound.js'
import { instruments } from './models/instruments.js'
import { lighting } from './models/lighting.js'
import { effects } from './models/effects.js'
import { video } from './models/video.js'
import { stage } from './models/stage.js'
import { power } from './models/power.js'
import { network } from './models/network.js'
import { tools } from './models/tools.js'
import { rigging } from './models/rigging.js'
import { transport } from './models/transport.js'

export { caseLift } from './models/cases.js'
import { typicalSize } from './sizes.js'

export { typicalSize }

// Every model that can be chosen, by group and in the order they are listed.
const GROUPS = { cases, sound, instruments, lighting, effects, video, stage: { ...stage, ...rigging }, power, network, transport, tools }

export const PLAIN_BOX = 'box' // chosen on purpose: a box, even when the category or type has a model
export const DEFAULT_CASE = 'flight_case'
export const CASE_FRAME = 'flight_case_frame' // not a choice: how an opened flight case is drawn

const BUILDERS = { ...Object.assign({}, ...Object.values(GROUPS)), [CASE_FRAME]: flightCaseFrame }
const GROUP_OF = new Map(Object.entries(GROUPS).flatMap(([group, models]) => Object.keys(models).map(key => [key, group])))
export const BASE_MODELS = [PLAIN_BOX, ...GROUP_OF.keys()]
export const groupOfModel = key => GROUP_OF.get(key) || null

export const hasBaseModel = key => Object.hasOwn(BUILDERS, key)

export function baseModelShapes(key, { w, d, h }) {
  return hasBaseModel(key) ? BUILDERS[key](w, d, h) : []
}

// What a colour that is chosen for a model paints: its cloth, or else its lacquer. Everything else
// keeps the colour it has in real life.
const PAINTED = ['fabric', 'gloss']
export function paintedFinish(shapes) {
  return PAINTED.find(finish => shapes.some(shape => shape.finish === finish)) || null
}

// Whether a colour can be chosen for a model, and the one it has when none is: '#7a2633' or null.
export function modelColor(key) {
  const shapes = baseModelShapes(key, typicalSize(key))
  const finish = paintedFinish(shapes)
  return finish && shapes.find(shape => shape.finish === finish).color
}
