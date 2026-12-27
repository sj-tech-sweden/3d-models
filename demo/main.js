import '@sj-tech-sweden/ui/fonts.css'
import '@sj-tech-sweden/ui/tokens.css'
import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { BASE_MODELS, CASE_FRAME, PLAIN_BOX, groupOfModel, modelColor, typicalSize } from '../src/index.js'
import { createModelLibrary } from '../src/library.js'
import { groupName, modelName } from '../src/names.js'

// ?theme=light or ?theme=dark opens the page in that theme.
const theme = new URLSearchParams(location.search).get('theme')
  || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
document.body.classList.add(`body--${theme}`)

const textured = createModelLibrary(THREE, { mergeGeometries })
const plain = createModelLibrary(THREE, { mergeGeometries, textureFor: null })
// ?lang=sv shows the Swedish names.
const language = new URLSearchParams(location.search).get('lang') || 'en'
const readable = (key, name) => (name === key ? key.replaceAll('_', ' ').replace(/^./, letter => letter.toUpperCase()) : name)
const nameOf = key => readable(key, modelName(key, language))

// A scene with one model in it, and a camera that sees all of it from the front right.
function stage(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  const scene = new THREE.Scene()
  const sun = new THREE.DirectionalLight('#ffffff', 2.4)
  sun.position.set(2, 4, 3)
  scene.add(new THREE.HemisphereLight('#ffffff', '#8a8f98', 1.8), sun)
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20000)
  let shown = null
  return {
    renderer,
    camera,
    render: () => renderer.render(scene, camera),
    show(library, base, { w, d, h }, paint) {
      if (shown) scene.remove(shown)
      shown = library.objectFor({ base, sx: w, sy: d, sz: h, paint })
      scene.add(shown)
    },
    lookAt({ w, d, h }) {
      const away = (Math.hypot(w, d, h) / 2 / Math.sin((camera.fov * Math.PI) / 360)) * Math.max(1, 1 / camera.aspect)
      camera.position.set(0.55, 0.45, 1).setLength(away)
      camera.lookAt(0, 0, 0)
    },
  }
}

// One renderer draws all the small pictures: a browser allows only a few at a time.
const SMALL = 300
const small = stage(document.createElement('canvas'))
small.renderer.setSize(SMALL, SMALL, false)
function picture(key) {
  const canvas = document.createElement('canvas')
  canvas.width = SMALL
  canvas.height = SMALL
  small.show(textured, key, typicalSize(key))
  small.lookAt(typicalSize(key))
  small.render()
  canvas.getContext('2d').drawImage(small.renderer.domElement, 0, 0)
  return canvas
}

function card(key) {
  const { w, d, h } = typicalSize(key)
  const button = document.createElement('button')
  button.type = 'button'
  button.dataset.model = key
  const size = document.createElement('small')
  size.textContent = `${w} × ${d} × ${h} cm`
  button.append(picture(key), nameOf(key), size)
  button.addEventListener('click', () => open(key))
  return button
}

const groups = new Map()
for (const key of [...BASE_MODELS.filter(one => one !== PLAIN_BOX), CASE_FRAME]) {
  const group = groupOfModel(key) || 'not a choice'
  if (!groups.has(group)) groups.set(group, [])
  groups.get(group).push(key)
}
for (const [group, keys] of groups) {
  const section = document.createElement('section')
  const title = document.createElement('h2')
  title.textContent = readable(group, groupName(group, language))
  const models = document.createElement('div')
  models.className = 'models'
  models.append(...keys.map(card))
  section.append(title, models)
  document.getElementById('groups').append(section)
}

const viewer = document.getElementById('viewer')
const fields = document.getElementById('size')
let large = null // made the first time it is needed
let current = null

function open(key) {
  current = key
  document.getElementById('name').textContent = nameOf(key)
  for (const [name, value] of Object.entries(typicalSize(key))) fields.elements[name].value = value
  // Only cloth and lacquer can have another colour.
  fields.elements.color.parentElement.hidden = !modelColor(key)
  fields.elements.color.value = modelColor(key) || '#000000'
  viewer.showModal()
  if (!large) {
    large = stage(document.getElementById('view'))
    large.controls = new OrbitControls(large.camera, large.renderer.domElement)
    large.controls.addEventListener('change', large.render)
    new ResizeObserver(resize).observe(large.renderer.domElement)
  }
  update()
}

function resize() {
  const { clientWidth, clientHeight } = large.renderer.domElement
  if (!clientWidth) return
  large.renderer.setPixelRatio(devicePixelRatio)
  large.renderer.setSize(clientWidth, clientHeight, false)
  large.camera.aspect = clientWidth / clientHeight
  large.camera.updateProjectionMatrix()
  large.render()
}

function update() {
  if (!fields.checkValidity()) return
  const size = Object.fromEntries(['w', 'd', 'h'].map(name => [name, fields.elements[name].valueAsNumber]))
  const chosen = modelColor(current) ? fields.elements.color.value : null
  resize()
  large.show(fields.elements.textures.checked ? textured : plain, current, size, chosen === modelColor(current) ? undefined : chosen)
  large.lookAt(size)
  large.controls.update()
  large.render()
}
fields.addEventListener('input', update)
fields.addEventListener('submit', event => event.preventDefault())
