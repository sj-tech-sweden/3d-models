// Which model a thing on a stage plan is drawn with, by what kind of thing it is: `speaker_main`,
// `drum_kit` and so on. The kinds are those that Stagewire's plan has, and are saved in its database:
// never remove or rename one. To draw another kind as a model, add it here, and Stagewire needs only
// the new version.
//
// `turn` is how the model is turned from the way the thing faces. 180 is for what someone stands behind
// and plays or operates (the model's front is the player's side), and for instruments, which face the
// audience when they are not turned, as a performer does. `hangs` is for a model that stands on its
// foot, and hangs from it when it is high up.
import { typicalSize } from './sizes.js'

const item = (base, turn = 0, more = {}) => Object.freeze({ base, turn, ...more })

const ITEMS = {
  // furniture and the stage
  table: item('table'),
  chair: item('chair'),
  bench: item('bench'),
  riser: item('stage_deck'),
  dais: item('stage_deck'),
  drum_riser: item('stage_deck'),
  lectern: item('lectern'),
  // instruments and playback
  drum_kit: item('drum_kit', 180),
  electric_guitar: item('electric_guitar', 180),
  acoustic_guitar: item('acoustic_guitar', 180),
  bass_guitar: item('bass_guitar', 180),
  upright_bass: item('double_bass', 180),
  bowed_string: item('cello', 180),
  horn_brass: item('trumpet', 180),
  guitar_amp: item('guitar_amp'),
  keyboard: item('keyboard', 180),
  grand_piano: item('grand_piano', 270), // the keys to the left, as on the plan's icon
  percussion_pad: item('sample_pad', 180),
  dj_rig: item('dj_controller', 180),
  laptop_tracks: item('laptop', 180),
  // microphones: on a plan, a microphone is where its stand is
  microphone: item('mic_stand'),
  mic_condenser: item('mic_stand'),
  vocal_mic_stand: item('mic_stand'),
  mic_lavalier: item('headset_mic'),
  mic_boundary: item('boundary_mic'),
  mic_clip: item('microphone'),
  wireless_handheld: item('microphone'),
  // speakers
  speaker: item('speaker'),
  speaker_main: item('speaker'),
  speaker_delay: item('speaker'),
  speaker_side: item('speaker'),
  speaker_sub: item('subwoofer'),
  speaker_column: item('column_speaker'),
  pa_speaker: item('speaker'),
  monitor: item('stage_monitor'),
  floor_wedge: item('stage_monitor'),
  // stage boxes, racks and power
  stagebox: item('stage_box'),
  stagebox_digital: item('stage_box'),
  stagebox_drop: item('stage_box'),
  split: item('stage_box'),
  di: item('di_box'),
  wireless_receiver: item('wireless_receiver'),
  iem_transmitter: item('wireless_receiver'),
  iem_station: item('wireless_receiver'),
  amp_rack: item('rack_case'),
  power_drop: item('power_drop'),
  power_distro: item('power_distro'),
  network_switch: item('network_switch'),
  mixer: item('mixer', 180),
  // video and lighting
  camera: item('camera'),
  camera_position: item('camera'),
  projector: item('projector'),
  switcher: item('video_switcher', 180),
  movingLight: item('moving_head', 0, { hangs: true }),
  staticLight: item('par_light'),
  ledFixture: item('led_bar'),
  hazer: item('hazer'),
}

export const ITEM_KINDS = Object.keys(ITEMS)

// { base, turn, hangs? }, or null when it has no model: draw a box.
export const modelOfItem = kind => (Object.hasOwn(ITEMS, kind) ? ITEMS[kind] : null)

// How high such a thing usually is in cm, or null when it has no model.
export const heightOfItem = kind => (Object.hasOwn(ITEMS, kind) ? typicalSize(ITEMS[kind].base).h : null)
