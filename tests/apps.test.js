import { describe, expect, it } from 'vitest'
import { BASE_MODELS, PLAIN_BOX, groupOfModel, modelColor, typicalSize } from '../src/index.js'
import { ITEM_KINDS, heightOfItem, modelOfItem } from '../src/items.js'
import { LANGUAGES, groupName, modelName } from '../src/names.js'

// What makes a new version enough for the apps: they get names and plan items from here.
describe('names', () => {
  it('are there for every model and group in every language, and tell the models apart', () => {
    for (const language of LANGUAGES) {
      for (const key of BASE_MODELS) expect(modelName(key, language), `${key} ${language}`).not.toBe(key)
      for (const key of BASE_MODELS.filter(one => one !== PLAIN_BOX)) expect(groupName(groupOfModel(key), language), key).not.toBe(groupOfModel(key))
      expect(new Set(BASE_MODELS.map(key => modelName(key, language))).size).toBe(BASE_MODELS.length)
    }
  })

  it('follow the language, and fall back to English and to the key', () => {
    expect(modelName('grand_piano', 'sv')).toBe('Flygel')
    expect(modelName('grand_piano', 'sv-SE')).toBe('Flygel')
    expect(modelName('grand_piano', 'de')).toBe('Grand piano')
    expect(modelName('grand_piano')).toBe('Grand piano')
    expect(modelName('not_here', 'sv')).toBe('not_here')
    expect(groupName('toString', 'en')).toBe('toString')
  })
})

describe('things on a plan', () => {
  it('are drawn with a model that exists, at its usual height', () => {
    for (const kind of ITEM_KINDS) {
      const { base, turn } = modelOfItem(kind)
      expect(BASE_MODELS, kind).toContain(base)
      expect([0, 90, 180, 270], kind).toContain(turn)
      expect(heightOfItem(kind), kind).toBe(typicalSize(base).h)
    }
    expect(modelOfItem('custom')).toBeNull()
    expect(modelOfItem('toString')).toBeNull()
    expect(heightOfItem(undefined)).toBeNull()
  })

  // Saved on Stagewire's plans. Add new ones; never remove or rename one.
  it('keep every kind that has been released', () => {
    expect(ITEM_KINDS).toEqual(expect.arrayContaining(`
      table chair bench riser dais drum_riser lectern drum_kit electric_guitar acoustic_guitar bass_guitar upright_bass
      bowed_string horn_brass guitar_amp keyboard grand_piano dj_rig laptop_tracks microphone mic_condenser vocal_mic_stand
      mic_lavalier mic_boundary mic_clip wireless_handheld speaker speaker_main speaker_delay speaker_side speaker_sub
      speaker_column pa_speaker monitor floor_wedge stagebox stagebox_digital stagebox_drop split di wireless_receiver
      iem_transmitter iem_station amp_rack power_distro network_switch mixer camera camera_position projector switcher
      movingLight staticLight ledFixture hazer percussion_pad power_drop
    `.trim().split(/\s+/)))
  })
})

describe('the colour of a model', () => {
  it('can be chosen for cloth and lacquer only', () => {
    for (const key of ['drape', 'chair', 'sofa', 'stage_roof', 'stool', 'electric_guitar', 'drum_kit', 'grand_piano', 'van']) expect(modelColor(key), key).toMatch(/^#[0-9a-f]{6}$/)
    for (const key of ['speaker', 'truss', 'flight_case', 'mic_stand', 'cable_coil', 'cajon', PLAIN_BOX, 'not_here']) expect(modelColor(key), key).toBeNull()
  })
})
