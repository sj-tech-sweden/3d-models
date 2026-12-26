# AGENTS.md

- This is the home of the 3D models that Stockwire Rental and Stagewire draw equipment with. Add and change models
  here, never in the apps.
- `src/index.js` and `src/models/` hold the models and don't use three.js. `src/library.js` makes meshes of them and gets
  three.js passed in. Keep out anything that calls an API.
- A new or changed model must reach the apps with a new version alone. So its names (`src/names.js`, English and Swedish)
  and which things on a stage plan are drawn with it (`src/items.js`) are here, not in the apps.
- The keys of the models and of the plan's things are saved in the apps' databases. Never remove or rename one. Removing or renaming an export
  is a breaking change (`!` in the commit).
- A model must stay inside its width, depth and height at every size. `tests/models.test.js` checks that.
- Nothing may load from the internet: the apps run offline and on closed networks.
- Run `npm run check` and `npm run check:browser` before a change is done, and look at the model in `npm run demo`.
- After a release, Renovate updates both apps. They should know the same models.
- Conventional Commits (`feat(lighting): add a pixel tube`). Deliver changes as pull requests.
