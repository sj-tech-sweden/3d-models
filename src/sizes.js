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
  radial_j48: [8.4, 12.7, 4.8], behringer_di100: [15, 13, 6], bodypack: [6.5, 2.5, 18], speaker_stand: [110, 110, 140],
  mic_stand_straight: [26, 26, 150], mic_stand_tripod: [60, 60, 150], mic_stand_tripod_boom: [60, 110, 170],
  yamaha_dxr10: [30.5, 31, 50.2], yamaha_dxr12: [36.2, 35, 60.1], yamaha_dxs12: [40, 57, 56.7], yamaha_dxs15: [48, 61.4, 61.1],
  allen_heath_gld80: [73, 57.7, 15.9], allen_heath_cq18t: [34.6, 24.2, 8.8], allen_heath_qu16: [44, 50, 18.6],
  adj_mega_tripar: [22.5, 8.5, 22], adj_mega_tri_60: [60, 7, 9.6],
  sample_pad: [42, 28, 110], congas: [75, 40, 92], keyboard_stand: [95, 40, 95], stool: [36, 36, 52], music_stand: [50, 45, 120],
  stage_stairs: [100, 90, 140], power_strip: [45, 6, 4.5],
}
export function typicalSize(key) {
  const [w, d, h] = TYPICAL_CM[key] || [50, 50, 50]
  return { w, d, h }
}
