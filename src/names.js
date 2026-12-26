// What users see: the name of every model and group in the languages of the apps. They are here and
// not in the apps, so that a new model needs nothing but a new version of this package.
const MODELS = {
  box: { en: 'Plain box', sv: 'Enkel låda' },

  // cases
  flight_case: { en: 'Flight case', sv: 'Flightcase' },
  rack_case: { en: 'Rack case', sv: 'Rackcase' },
  rack_unit: { en: 'Rack unit', sv: 'Rackenhet' },

  // sound
  speaker: { en: 'Speaker', sv: 'Högtalare' },
  subwoofer: { en: 'Subwoofer', sv: 'Subwoofer' },
  line_array: { en: 'Line array speaker', sv: 'Line array-högtalare' },
  stage_monitor: { en: 'Stage monitor', sv: 'Scenmonitor' },
  mixer: { en: 'Mixing desk', sv: 'Mixerbord' },
  dj_controller: { en: 'DJ controller', sv: 'DJ-kontroller' },
  stage_box: { en: 'Stage box', sv: 'Stagebox' },
  microphone: { en: 'Microphone', sv: 'Mikrofon' },
  mic_stand: { en: 'Microphone stand, round base with boom', sv: 'Mikrofonstativ, rund fot med bom' },
  mic_stand_straight: { en: 'Microphone stand, round base, no boom', sv: 'Mikrofonstativ, rund fot, utan bom' },
  mic_stand_tripod: { en: 'Microphone stand, tripod, no boom', sv: 'Mikrofonstativ, trefot, utan bom' },
  mic_stand_tripod_boom: { en: 'Microphone stand, tripod with boom', sv: 'Mikrofonstativ, trefot med bom' },
  wireless_receiver: { en: 'Wireless receiver', sv: 'Trådlös mottagare' },
  audio_interface: { en: 'Audio interface', sv: 'Ljudkort' },
  headphones: { en: 'Headphones', sv: 'Hörlurar' },
  two_way_radio: { en: 'Two-way radio', sv: 'Komradio' },
  column_speaker: { en: 'Column speaker', sv: 'Kolumnhögtalare' },
  di_box: { en: 'DI box', sv: 'DI-box' },
  condenser_mic: { en: 'Condenser microphone', sv: 'Kondensatormikrofon' },
  headset_mic: { en: 'Headset microphone', sv: 'Headsetmikrofon' },
  boundary_mic: { en: 'Boundary microphone', sv: 'Gränsskiktsmikrofon' },
  bodypack: { en: 'Bodypack', sv: 'Bältessändare eller -mottagare' },
  speaker_stand: { en: 'Speaker stand', sv: 'Högtalarstativ' },
  radial_j48: { en: 'Radial J48', sv: 'Radial J48' },
  behringer_di100: { en: 'Behringer DI100', sv: 'Behringer DI100' },
  yamaha_dxr10: { en: 'Yamaha DXR10', sv: 'Yamaha DXR10' },
  yamaha_dxr12: { en: 'Yamaha DXR12', sv: 'Yamaha DXR12' },
  yamaha_dxs12: { en: 'Yamaha DXS12', sv: 'Yamaha DXS12' },
  yamaha_dxs15: { en: 'Yamaha DXS15', sv: 'Yamaha DXS15' },
  allen_heath_gld80: { en: 'Allen & Heath GLD-80', sv: 'Allen & Heath GLD-80' },
  allen_heath_cq18t: { en: 'Allen & Heath CQ-18T', sv: 'Allen & Heath CQ-18T' },
  allen_heath_qu16: { en: 'Allen & Heath Qu-16', sv: 'Allen & Heath Qu-16' },

  // instruments
  electric_guitar: { en: 'Electric guitar', sv: 'Elgitarr' },
  acoustic_guitar: { en: 'Acoustic guitar', sv: 'Akustisk gitarr' },
  bass_guitar: { en: 'Bass guitar', sv: 'Elbas' },
  guitar_amp: { en: 'Guitar amplifier', sv: 'Gitarrförstärkare' },
  drum_kit: { en: 'Drum kit', sv: 'Trumset' },
  keyboard: { en: 'Keyboard instrument', sv: 'Keyboard' },
  grand_piano: { en: 'Grand piano', sv: 'Flygel' },
  violin: { en: 'Violin', sv: 'Fiol' },
  cello: { en: 'Cello', sv: 'Cello' },
  double_bass: { en: 'Double bass', sv: 'Kontrabas' },
  trumpet: { en: 'Trumpet', sv: 'Trumpet' },
  congas: { en: 'Congas', sv: 'Congas' },
  sample_pad: { en: 'Sample pad', sv: 'Samplingspad' },
  keyboard_stand: { en: 'Keyboard stand', sv: 'Keyboardstativ' },

  // lighting
  lighting_desk: { en: 'Lighting desk', sv: 'Ljusbord' },
  moving_head: { en: 'Moving head', sv: 'Moving head' },
  moving_wash: { en: 'Moving head wash', sv: 'Moving head wash' },
  par_light: { en: 'PAR light', sv: 'PAR-lampa' },
  profile_spot: { en: 'Profile spot', sv: 'Profilstrålkastare' },
  fresnel: { en: 'Fresnel', sv: 'Fresnellampa' },
  panel_light: { en: 'Soft light panel', sv: 'Mjukljuspanel' },
  led_bar: { en: 'LED bar', sv: 'LED-ramp' },
  blinder: { en: 'Blinder', sv: 'Blinder' },
  strobe: { en: 'Strobe', sv: 'Stroboskop' },
  follow_spot: { en: 'Follow spot', sv: 'Följespot' },
  laser: { en: 'Laser', sv: 'Laser' },
  mirror_ball: { en: 'Mirror ball', sv: 'Spegelboll' },
  lamp_bulb: { en: 'Lamp bulb', sv: 'Glödlampa' },
  adj_mega_tripar: { en: 'ADJ Mega Tripar', sv: 'ADJ Mega Tripar' },
  adj_mega_tri_60: { en: 'ADJ Mega Tri 60', sv: 'ADJ Mega Tri 60' },

  // effects
  hazer: { en: 'Haze or smoke machine', sv: 'Haze- eller rökmaskin' },
  confetti_cannon: { en: 'Confetti cannon', sv: 'Konfettikanon' },
  fan: { en: 'Fan', sv: 'Fläkt' },
  fluid_can: { en: 'Fluid can', sv: 'Vätskedunk' },

  // video
  screen: { en: 'Screen', sv: 'Skärm' },
  led_panel: { en: 'LED wall panel', sv: 'LED-väggspanel' },
  projector: { en: 'Projector', sv: 'Projektor' },
  camera: { en: 'Camera', sv: 'Kamera' },
  ptz_camera: { en: 'PTZ camera', sv: 'PTZ-kamera' },
  video_switcher: { en: 'Video switcher', sv: 'Bildmixer' },
  converter: { en: 'Converter', sv: 'Konverterare' },
  laptop: { en: 'Laptop', sv: 'Bärbar dator' },

  // stage
  truss: { en: 'Truss', sv: 'Tross' },
  chain_hoist: { en: 'Chain hoist', sv: 'Kättingtelfer' },
  clamp: { en: 'Clamp', sv: 'Klämma' },
  shackle: { en: 'Shackle', sv: 'Schackel' },
  stage_deck: { en: 'Stage deck', sv: 'Scenpodium' },
  stage_leg: { en: 'Stage leg or tube', sv: 'Scenben eller rör' },
  drape: { en: 'Drape', sv: 'Draperi' },
  barrier: { en: 'Crowd barrier', sv: 'Kravallstaket' },
  tripod: { en: 'Tripod', sv: 'Stativ' },
  truss_triangle: { en: 'Triangular truss', sv: 'Trekantstross' },
  truss_corner: { en: 'Truss corner', sv: 'Trosshörn' },
  table: { en: 'Table', sv: 'Bord' },
  chair: { en: 'Chair', sv: 'Stol' },
  bench: { en: 'Bench', sv: 'Bänk' },
  lectern: { en: 'Lectern', sv: 'Talarstol' },
  stool: { en: 'Stool', sv: 'Pall' },
  music_stand: { en: 'Music stand', sv: 'Notställ' },
  stage_stairs: { en: 'Stage stairs', sv: 'Scentrappa' },

  // power
  power_distro: { en: 'Power distribution box', sv: 'Eldistributionslåda' },
  generator: { en: 'Generator', sv: 'Elverk' },
  battery: { en: 'Battery', sv: 'Batteri' },
  cable_reel: { en: 'Cable reel', sv: 'Kabelvinda' },
  cable_coil: { en: 'Coiled cable', sv: 'Upprullad kabel' },
  cable_ramp: { en: 'Cable ramp', sv: 'Kabelbrygga' },
  power_strip: { en: 'Power strip', sv: 'Grenuttag' },

  // network
  network_switch: { en: 'Network switch', sv: 'Nätverksswitch' },
  access_point: { en: 'Wireless access point', sv: 'Trådlös accesspunkt' },

  // tools
  toolbox: { en: 'Toolbox', sv: 'Verktygslåda' },
  ladder: { en: 'Ladder', sv: 'Stege' },
  tape_roll: { en: 'Roll of tape', sv: 'Tejprulle' },
  roll: { en: 'Roll of floor or fabric', sv: 'Rulle med golv eller tyg' },
}

const GROUPS = {
  cases: { en: 'Cases and racks', sv: 'Case och rack' },
  sound: { en: 'Sound', sv: 'Ljud' },
  instruments: { en: 'Instruments', sv: 'Instrument' },
  lighting: { en: 'Lighting', sv: 'Ljus' },
  effects: { en: 'Effects', sv: 'Effekter' },
  video: { en: 'Video and computers', sv: 'Video och datorer' },
  stage: { en: 'Stage and rigging', sv: 'Scen och rigg' },
  power: { en: 'Power and cables', sv: 'El och kablar' },
  network: { en: 'Network', sv: 'Nätverk' },
  tools: { en: 'Tools and supplies', sv: 'Verktyg och förbrukning' },
}

export const LANGUAGES = ['en', 'sv']

// The name in `language`, such as 'sv' or 'sv-SE'. English when it isn't one of LANGUAGES, and the key
// itself for one that this version doesn't know.
function nameIn(names, key, language) {
  if (!Object.hasOwn(names, key)) return String(key ?? '')
  return names[key][String(language).slice(0, 2).toLowerCase()] || names[key].en
}
export const modelName = (key, language) => nameIn(MODELS, key, language)
export const groupName = (key, language) => nameIn(GROUPS, key, language)
