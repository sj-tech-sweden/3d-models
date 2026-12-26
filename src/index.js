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
// with a thickness, see parts.js). x, y, z is the centre. `finish` picks the surface: laminate,
// metal, grille, screen or plain.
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

export { caseLift } from './models/cases.js'

// Every model that can be chosen, by group and in the order they are listed.
const GROUPS = { cases, sound, instruments, lighting, effects, video, stage, power, network, tools }

export const PLAIN_BOX = 'box' // chosen on purpose: a box, even when the category or type has a model
export const DEFAULT_CASE = 'flight_case'
export const CASE_FRAME = 'flight_case_frame' // not a choice: how an opened flight case is drawn

const BUILDERS = { ...Object.assign({}, ...Object.values(GROUPS)), [CASE_FRAME]: flightCaseFrame }
const GROUP_OF = new Map(Object.entries(GROUPS).flatMap(([group, models]) => Object.keys(models).map(key => [key, group])))
export const BASE_MODELS = [PLAIN_BOX, ...GROUP_OF.keys()]
export const groupOfModel = key => GROUP_OF.get(key) || null

// A usual size (width, depth, height) to show a model at when the product has none of its own.
const TYPICAL_CM = {
  flight_case: [100, 60, 70], rack_case: [55, 60, 70], rack_unit: [48, 35, 9], speaker: [36, 35, 60], subwoofer: [60, 60, 55], mixer: [80, 60, 20],
  screen: [120, 20, 75], moving_head: [35, 30, 55], par_light: [25, 30, 32], truss: [200, 29, 29], mic_stand: [30, 60, 130], tripod: [100, 100, 150],
  line_array: [75, 45, 25], stage_monitor: [60, 45, 36], dj_controller: [70, 40, 8], stage_box: [48, 25, 14], microphone: [5, 17, 5],
  lighting_desk: [85, 60, 32], moving_wash: [35, 30, 45], profile_spot: [32, 70, 45], fresnel: [32, 38, 42], led_bar: [100, 11, 14], blinder: [45, 20, 28],
  strobe: [45, 18, 28], follow_spot: [90, 120, 150], mirror_ball: [50, 50, 58], hazer: [35, 55, 32],
  led_panel: [50, 8, 50], projector: [50, 45, 20], camera: [24, 50, 32], laptop: [35, 27, 23],
  chain_hoist: [50, 26, 70], stage_deck: [200, 100, 40], barrier: [200, 60, 110],
  wireless_receiver: [22, 18, 14], audio_interface: [21, 16, 5], headphones: [18, 9, 20], two_way_radio: [6, 4, 20],
  keyboard: [125, 35, 12], guitar_amp: [60, 28, 50], drum_kit: [170, 150, 120],
  panel_light: [70, 16, 48], laser: [38, 34, 26], lamp_bulb: [6, 6, 11],
  confetti_cannon: [5, 5, 40], fan: [55, 24, 60], fluid_can: [28, 16, 32], video_switcher: [55, 32, 16], converter: [10, 12, 4],
  clamp: [12, 5, 14], shackle: [10, 3.5, 12], stage_leg: [5, 5, 60], drape: [300, 45, 300], table: [180, 75, 74], chair: [48, 50, 85],
  generator: [70, 50, 52], battery: [1.5, 1.5, 5], network_switch: [48, 25, 4.5], access_point: [20, 20, 4],
  toolbox: [45, 22, 24], ladder: [50, 100, 160], tape_roll: [11, 11, 5], roll: [150, 22, 22],
  column_speaker: [35, 45, 200], di_box: [11, 13, 5], condenser_mic: [6, 6, 19], headset_mic: [15, 19, 9], boundary_mic: [9, 12, 2.5],
  electric_guitar: [45, 40, 105], acoustic_guitar: [45, 45, 110], bass_guitar: [45, 40, 120], violin: [21, 9, 60], cello: [44, 28, 122],
  double_bass: [66, 50, 182], trumpet: [16, 13, 48], grand_piano: [150, 170, 102],
  bench: [180, 40, 46], lectern: [60, 48, 118], truss_triangle: [200, 29, 26], truss_corner: [60, 60, 29], ptz_camera: [17, 17, 18],
  power_distro: [45, 30, 45], cable_reel: [34, 30, 42], cable_coil: [36, 36, 8], cable_ramp: [90, 50, 7],
}
export function typicalSize(key) {
  const [w, d, h] = TYPICAL_CM[key] || [50, 50, 50]
  return { w, d, h }
}

export const hasBaseModel = key => Object.hasOwn(BUILDERS, key)

export function baseModelShapes(key, { w, d, h }) {
  return hasBaseModel(key) ? BUILDERS[key](w, d, h) : []
}
