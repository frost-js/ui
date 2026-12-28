# Contributing to Frost UI

Use Node.js 24.15 or later in the 24.x line, or Node.js 26 or later. From the repository root, install the dependencies and run the checks.

```sh
npm ci
npx playwright install --with-deps
npm run lint
npm test
```

`npm run lint` checks JavaScript, SCSS and unused Sass variables. Run `npm run lint:sass:unused` to check only for unused variables.

## Testing changes

`npm test` builds the bundles and runs the Playwright suite in Chromium, Firefox and WebKit.

The following commands use the existing bundles. Rebuild with `npm run build` after changing the source.

- `npm run test:browser` runs the browser tests.
- `npm run test:headed` opens the browsers during the tests.
- `npm run test:ui` opens the Playwright UI.
- `npm run test:coverage` writes Chromium coverage reports to `coverage/`.

The test server uses port `3001` by default. Set `PORT` to use another port.

## Component events

Use `this.listen(target, events, callback, options)` on the original element and on shared targets such as a form, document or window. Each registration is removed separately on disposal so that application listeners and other components stay registered.

Keep callbacks inline unless the component needs to reuse or cancel them. For generated elements, use fQuery event bindings and remove the elements through fQuery so their listeners can be released immediately. Shared managers such as Popper and FocusTrap keep their own callback references.

## Browser targets

When upgrading Vite, compare its `baseline-widely-available` JavaScript target with the Browserslist versions used by Autoprefixer. Check the other packages for consistency. Playwright runs its bundled browser versions, so passing tests alone do not establish support for the oldest targeted versions. Check fallbacks for newer browser APIs.
