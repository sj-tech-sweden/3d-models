# AGENTS.md

- This is the home of the 3D models that Stockwire Rental and Stagewire draw equipment with. Add and change models
  here, never in the apps.
- `src/index.js` and `src/models/` hold the models and don't use three.js. `src/library.js` makes meshes of them and gets
  three.js passed in. Keep out anything that knows about one app, calls an API or holds translations.
- The names of the models are saved in the apps' databases. Never remove or rename one. Removing or renaming an export
  is a breaking change (`!` in the commit).
- A model must stay inside its width, depth and height at every size. `tests/models.test.js` checks that.
- Nothing may load from the internet: the apps run offline and on closed networks.
- Run `npm run check` and `npm run check:browser` before a change is done, and look at the model in `npm run demo`.
- After a release, update both apps, so that they know the same models.
- Conventional Commits (`feat(lighting): add a pixel tube`). Deliver changes as pull requests.
