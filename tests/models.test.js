import { describe, expect, it } from 'vitest'
import { BASE_MODELS, CASE_FRAME, DEFAULT_CASE, PLAIN_BOX, baseModelShapes, groupOfModel, hasBaseModel, typicalSize } from '../src/index.js'

const RELEASED = `
  box flight_case rack_case rack_unit speaker subwoofer line_array stage_monitor mixer dj_controller stage_box
  microphone mic_stand wireless_receiver audio_interface headphones two_way_radio keyboard guitar_amp drum_kit
  lighting_desk moving_head moving_wash par_light profile_spot fresnel panel_light led_bar blinder strobe follow_spot
  laser mirror_ball lamp_bulb hazer confetti_cannon fan fluid_can screen led_panel projector camera video_switcher
  converter laptop truss chain_hoist clamp shackle stage_deck stage_leg drape barrier tripod table chair power_distro
  generator battery cable_reel cable_coil cable_ramp network_switch access_point toolbox ladder tape_roll roll
  column_speaker di_box condenser_mic headset_mic boundary_mic electric_guitar acoustic_guitar bass_guitar violin cello
  double_bass trumpet grand_piano ptz_camera truss_triangle truss_corner bench lectern
  mic_stand_straight mic_stand_tripod mic_stand_tripod_boom radial_j48 behringer_di100 bodypack speaker_stand
  yamaha_dxr10 yamaha_dxr12 yamaha_dxs12 yamaha_dxs15 allen_heath_gld80 allen_heath_cq18t allen_heath_qu16
  adj_mega_tripar adj_mega_tri_60 sample_pad congas keyboard_stand stool music_stand stage_stairs power_strip
  cable_trunk sennheiser_xsw sennheiser_xsw_handheld sennheiser_e945 sennheiser_e906 shure_sm58
  shure_slxd_dual shure_slxd_handheld shure_slxd_bodypack ev_zxa1 allen_heath_ar2412 allen_heath_ar84
  allen_heath_ab168 radial_prod2 speaker_pole saxophone flute accordion
  cajon upright_piano pedalboard lighting_stand t_bar tv_stand
  confidence_monitor camera_crane panasonic_ac90 nikon_d610 truss_base truss_circle
  truss_totem stage_roof foh_riser seating_row sofa bar_table
  power_drop sdi_drum network_drum hand_truck trolley pallet
  van
`.trim().split(/\s+/)

// The outer box of a shape, per axis.
function extent(shape) {
  if (shape.form === 'wedge') return [[shape.x - shape.sx / 2, shape.x + shape.sx / 2], ...[0, 1].map(axis => [Math.min(...shape.side.map(c => c[axis])), Math.max(...shape.side.map(c => c[axis]))])]
  if (shape.form === 'plate') {
    const out = [0, 1].map(axis => [Math.min(...shape.outline.map(c => c[axis])), Math.max(...shape.outline.map(c => c[axis]))])
    out.splice(shape.flat, 0, [shape.from, shape.to])
    return out
  }
  if (shape.form !== 'bar') return [['x', 'sx'], ['y', 'sy'], ['z', 'sz']].map(([at, size]) => [shape[at] - shape[size] / 2, shape[at] + shape[size] / 2])
  const length = Math.hypot(...shape.to.map((v, i) => v - shape.from[i]))
  return shape.to.map((v, i) => {
    const across = Math.sqrt(Math.max(0, 1 - ((v - shape.from[i]) / length) ** 2))
    return [Math.min(shape.from[i] - shape.r * across, v - shape.r2 * across), Math.max(shape.from[i] + shape.r * across, v + shape.r2 * across)]
  })
}

// How much the side of a wedge turns at each corner: all above zero when it goes round one way and
// is not folded, so that all its faces look outwards.
function turns(side) {
  return side.map((corner, i) => {
    const [next, after] = [side[(i + 1) % 4], side[(i + 2) % 4]]
    return (next[0] - corner[0]) * (after[1] - next[1]) - (next[1] - corner[1]) * (after[0] - next[0])
  })
}

// What has to be above zero for a shape to be there at all.
function sidesOf(shape) {
  if (shape.form === 'wedge') return [shape.sx, ...turns(shape.side)]
  if (shape.form === 'bar') return [shape.r, shape.r2, Math.hypot(...shape.to.map((v, i) => v - shape.from[i]))]
  if (shape.form === 'plate') return [shape.to - shape.from, Math.abs(shape.outline.reduce((sum, [a, b], i, all) => sum + a * all[(i + 1) % all.length][1] - b * all[(i + 1) % all.length][0], 0))]
  return [shape.sx, shape.sy, shape.sz]
}

describe('base models', () => {
  const keys = [...BASE_MODELS.filter(key => key !== PLAIN_BOX), CASE_FRAME]
  const sizes = [[4, 3, 2], [30, 30, 30], [120, 60, 80], [60, 120, 40], [300, 30, 30], [30, 30, 300], [40, 200, 200]]

  it.each(keys)('%s stays inside its size and has no empty or broken shapes', (key) => {
    for (const [w, d, h] of [...sizes, Object.values(typicalSize(key))]) {
      const shapes = baseModelShapes(key, { w, d, h })
      expect(shapes.length).toBeGreaterThan(0)
      for (const shape of shapes) {
        const sides = sidesOf(shape)
        expect(sides.every(side => side > 0), `${key} ${w}x${d}x${h} ${JSON.stringify(shape)}`).toBe(true)
        extent(shape).forEach(([lo, hi], axis) => {
          const [min, max] = [[-w / 2, w / 2], [-d / 2, d / 2], [0, h]][axis]
          expect(lo, `${key} ${w}x${d}x${h} ${JSON.stringify(shape)}`).toBeGreaterThanOrEqual(min - 0.01)
          expect(hi, `${key} ${w}x${d}x${h} ${JSON.stringify(shape)}`).toBeLessThanOrEqual(max + 0.01)
        })
      }
    }
  })

  it('is in a group and has a usual size of its own', () => {
    for (const key of BASE_MODELS.filter(one => one !== PLAIN_BOX)) {
      expect(groupOfModel(key), key).toBeTruthy()
      expect(typicalSize(key), key).not.toEqual(typicalSize('no such model'))
    }
  })

  // Products in the apps are saved with these names. Add new ones; never remove or rename one.
  it('keeps every name that has been released', () => {
    expect(BASE_MODELS).toEqual(expect.arrayContaining(RELEASED))
    expect(BASE_MODELS).toContain(DEFAULT_CASE)
  })

  it('has no shapes for a plain box or a name it does not know', () => {
    for (const key of [PLAIN_BOX, 'toString', undefined]) {
      expect(hasBaseModel(key)).toBe(false)
      expect(baseModelShapes(key, { w: 1, d: 1, h: 1 })).toEqual([])
    }
  })
})
