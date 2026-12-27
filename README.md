# SJ Tech 3D models

3D models of event equipment for [Stockwire Rental](https://github.com/sj-tech-sweden/stockwire-rental) and
[Stagewire](https://github.com/sj-tech-sweden/stagewire): flight cases, speakers, lights, truss and more. They are
built from simple shapes at the real size of the thing, so there are no model files to load.

```bash
npm install @sj-tech-sweden/3d-models three
```

## What is in it

| Import | What it is |
| --- | --- |
| `@sj-tech-sweden/3d-models` | The models: their names, groups, usual sizes and shapes. Doesn't need three.js |
| `@sj-tech-sweden/3d-models/library` | Turns the models and uploaded `.glb` files into three.js meshes |
| `@sj-tech-sweden/3d-models/names` | The names of the models and groups in English and Swedish: `modelName('grand_piano', 'sv')` |
| `@sj-tech-sweden/3d-models/items` | Which model and height a thing on a stage plan gets: `modelOfItem('drum_kit')` |
| `@sj-tech-sweden/3d-models/textures` | Paints the surfaces, such as laminate, metal, grille, wood and cloth, and what they mirror |

Run `npm run demo` to see every model.

## Use it

```js
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { createModelLibrary } from '@sj-tech-sweden/3d-models/library'

const library = createModelLibrary(THREE, {
  mergeGeometries,
  loadFile: id => fetchTheFile(id), // for uploaded .glb files, as an ArrayBuffer
  onChange: () => drawAgain(), // a file has loaded
})

const speaker = library.objectFor({ base: 'speaker', sx: 36, sy: 35, sz: 60 })
if (speaker) scene.add(speaker) // null means: draw a box
```

- Sizes are centimetres: `sx` is the width, `sy` the depth and `sz` the height.
- The object has its centre at its origin and its front towards +z. Scale and turn it in the app if the app uses
  metres or another front.
- `turn` (0, 90, 180 or 270) turns the model inside the item. `fileId` draws an uploaded file, with `fit` as `contain` or
  `stretch`. Until the file has loaded, `base` is drawn.
- To draw many of the same thing, use `templateFor` and `placement` with an `InstancedMesh`.
- `look(material, role)` lets the app make things see-through or highlighted.
- `color` on an item gives its cloth or lacquer another colour: `{ base: 'sofa', color: '#7a2633', … }`. `modelColor(base)` is
  the colour it has otherwise, or null for a model that keeps its own colours, such as a speaker.
- The library paints the textures and what shiny things mirror by itself. `textureFor` replaces the textures, and null gives
  plain colours. Turn the reflections down with the lights: `library.setReflections(0.2)`.
- Call `library.dispose()` when the view closes. Don't dispose of the meshes yourself: they are
  shared, and have `userData.shared`.

An app takes a new version without any change of its own: it lists `BASE_MODELS`, and gets the names and the plan's models
from here. The rules for which product gets which model belong in the apps.

## Add a model

1. Write a function in the file of its group in `src/models/`, and add it to the list at the bottom of the file. It gets
   the width, depth and height, and gives a list of shapes from `src/parts.js`. The top of `src/index.js` explains the
   coordinates and the surfaces.
2. Give it a usual size in `src/sizes.js` and a name in English and Swedish in `src/names.js`, and add its key to
   `RELEASED` in `tests/models.test.js`.
3. If it is something on a stage plan, choose it in `src/items.js`.
4. Look at it in `npm run demo`, also in odd sizes.
5. Run `npm run check` and `npm run check:browser`. The first time, run `npx playwright install chromium`.

After the release, Renovate opens a pull request in both apps. Merge both: an app with an older version draws a box for a
model it doesn't know.

## Release

release-please keeps a release pull request open. Merging it creates the release and publishes the package to npm.

Publishing uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers), so there is no npm token to store.
It is set up once, after 0.1.0 has been published by hand and before the first release pull request (0.2.0) is merged:
on npmjs.com, open the package settings and add `sj-tech-sweden/3d-models` with the workflow `release.yml`.
