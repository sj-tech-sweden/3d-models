// What users see: the name of every model and group in the languages of the apps. They are here and
// not in the apps, so that a new model needs nothing but a new version of this package.
const MODELS = {
  box: { en: 'Plain box', sv: 'Enkel låda' },

  // cases
  flight_case: { en: 'Flight case', sv: 'Flightcase' },
  rack_case: { en: 'Rack case', sv: 'Rackcase' },
  rack_unit: { en: 'Rack unit', sv: 'Rackenhet' },
  cable_trunk: { en: 'Cable trunk', sv: 'Kabelcase' },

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
  sennheiser_xsw: { en: 'Sennheiser XSW receiver', sv: 'Sennheiser XSW-mottagare' },
  sennheiser_xsw_handheld: { en: 'Sennheiser XSW handheld', sv: 'Sennheiser XSW-handmikrofon' },
  sennheiser_e945: { en: 'Sennheiser e945', sv: 'Sennheiser e945' },
  sennheiser_e906: { en: 'Sennheiser e906', sv: 'Sennheiser e906' },
  shure_sm58: { en: 'Shure SM58', sv: 'Shure SM58' },
  shure_slxd_dual: { en: 'Shure SLX-D dual receiver', sv: 'Shure SLX-D dubbelmottagare' },
  shure_slxd_handheld: { en: 'Shure SLX-D handheld with Beta 58A', sv: 'Shure SLX-D-handmikrofon med Beta 58A' },
  shure_slxd_bodypack: { en: 'Shure SLX-D bodypack', sv: 'Shure SLX-D-bältessändare' },
  ev_zxa1: { en: 'Electro-Voice ZxA1', sv: 'Electro-Voice ZxA1' },
  allen_heath_ar2412: { en: 'Allen & Heath AR2412', sv: 'Allen & Heath AR2412' },
  allen_heath_ar84: { en: 'Allen & Heath AR84', sv: 'Allen & Heath AR84' },
  allen_heath_ab168: { en: 'Allen & Heath AB168', sv: 'Allen & Heath AB168' },
  radial_prod2: { en: 'Radial ProD2', sv: 'Radial ProD2' },
  speaker_pole: { en: 'Speaker pole', sv: 'Distansrör för högtalare' },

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
  saxophone: { en: 'Saxophone', sv: 'Saxofon' },
  flute: { en: 'Flute', sv: 'Tvärflöjt' },
  accordion: { en: 'Accordion', sv: 'Dragspel' },
  cajon: { en: 'Cajón', sv: 'Cajón' },
  upright_piano: { en: 'Upright piano', sv: 'Piano' },
  pedalboard: { en: 'Pedalboard', sv: 'Pedalbräda' },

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
  lighting_stand: { en: 'Wind-up lighting stand', sv: 'Vevstativ för ljus' },
  t_bar: { en: 'T-bar', sv: 'T-bom' },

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
  tv_stand: { en: 'TV on a floor stand', sv: 'TV på golvstativ' },
  confidence_monitor: { en: 'Confidence monitor', sv: 'Medhörningsskärm' },
  camera_crane: { en: 'Camera crane', sv: 'Kamerakran' },
  panasonic_ac90: { en: 'Panasonic AG-AC90', sv: 'Panasonic AG-AC90' },
  nikon_d610: { en: 'Nikon D610', sv: 'Nikon D610' },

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
  truss_base: { en: 'Truss base plate', sv: 'Bottenplatta för tross' },
  truss_circle: { en: 'Truss circle', sv: 'Trosscirkel' },
  truss_totem: { en: 'Truss totem', sv: 'Trosstotem' },
  stage_roof: { en: 'Stage roof', sv: 'Scentak' },
  foh_riser: { en: 'FOH riser', sv: 'FOH-podie' },
  seating_row: { en: 'Row of chairs', sv: 'Stolsrad' },
  sofa: { en: 'Sofa', sv: 'Soffa' },
  bar_table: { en: 'Bar table', sv: 'Ståbord' },

  // power
  power_distro: { en: 'Power distribution box', sv: 'Eldistributionslåda' },
  generator: { en: 'Generator', sv: 'Elverk' },
  battery: { en: 'Battery', sv: 'Batteri' },
  cable_reel: { en: 'Cable reel', sv: 'Kabelvinda' },
  cable_coil: { en: 'Coiled cable', sv: 'Upprullad kabel' },
  cable_ramp: { en: 'Cable ramp', sv: 'Kabelbrygga' },
  power_strip: { en: 'Power strip', sv: 'Grenuttag' },
  power_drop: { en: 'Power drop', sv: 'Eluttag på golvet' },
  sdi_drum: { en: 'SDI cable drum, 50 m', sv: 'Kabeltrumma SDI, 50 m' },
  network_drum: { en: 'Cat5e cable drum, 50 m', sv: 'Kabeltrumma Cat5e, 50 m' },

  // network
  network_switch: { en: 'Network switch', sv: 'Nätverksswitch' },
  access_point: { en: 'Wireless access point', sv: 'Trådlös accesspunkt' },

  // transport
  hand_truck: { en: 'Hand truck', sv: 'Säckkärra' },
  trolley: { en: 'Trolley', sv: 'Plattformsvagn' },
  pallet: { en: 'Pallet', sv: 'Lastpall' },
  van: { en: 'Van', sv: 'Skåpbil' },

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
  transport: { en: 'Transport', sv: 'Transport' },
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
